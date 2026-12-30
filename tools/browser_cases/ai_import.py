"""Browser regressions for the optional chat endpoint and Word import."""

import json
from io import BytesIO
from zipfile import ZIP_DEFLATED, ZipFile

from playwright.sync_api import expect


DECK = """# 社团开放日
七年级招新
> 请大家想想自己想尝试的活动。

## 三个社团
广播社
自然观察社
动画社

## 报名时要准备什么
班级
姓名
> 请同桌互相提醒。

## [quiz] 周三去哪儿集合？
花园南门
美术教室

## [steps] 出发前
看时间
确认地点"""

REWRITE = """## [steps] 在摊位填写报名表
填班级
写姓名
> 请两人模拟一次报名。"""


def _draft(page):
    return page.evaluate("JSON.parse(localStorage.getItem('lino:slides:draft:v1'))")


def _word_document():
    """Build a minimal Word package with headings and a paragraph split across runs."""
    buffer = BytesIO()
    with ZipFile(buffer, 'w', ZIP_DEFLATED) as doc:
        doc.writestr('[Content_Types].xml', """
            <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
              <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
              <Override PartName="/word/document.xml"
                ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
            </Types>""")
        doc.writestr('_rels/.rels', """
            <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
              <Relationship Id="rId1" Target="word/document.xml"
                Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument"/>
            </Relationships>""")
        doc.writestr('word/document.xml', """
            <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
              <w:body>
                <w:p><w:pPr><w:pStyle w:val="Title"/></w:pPr><w:r><w:t>体验课安排</w:t></w:r></w:p>
                <w:p><w:r><w:t>七年级试用</w:t></w:r></w:p>
                <w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>集合地点</w:t></w:r></w:p>
                <w:p><w:r><w:t>花园</w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>南门</w:t></w:r></w:p>
                <w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr><w:r><w:t>带什么</w:t></w:r></w:p>
                <w:p><w:r><w:t>纸和笔</w:t></w:r></w:p>
              </w:body>
            </w:document>""")
    return buffer.getvalue()


class AiImportCases:
    def test_mock_ai(self):
        page = self.page
        endpoint = self.url + 'mock/v1/chat/completions'
        marker = 'TEST-ONLY-NOT-A-KEY'
        prompt = '为七年级社团招新制作 5 页说明。'
        instruction = '把这一页改成两个步骤。'
        calls, unexpected = [], []

        def local_only(route):
            if route.request.url.startswith(self.url):
                route.fallback()
            else:
                unexpected.append(route.request.url)
                route.abort()

        def respond(route):
            request = route.request
            calls.append((request.post_data_json, request.headers.get('authorization')))
            # Reject a multi-slide rewrite before retrying with a valid single slide.
            content = DECK if len(calls) <= 2 else REWRITE
            message = {'role': 'assistant', 'content': f'```markdown\n{content}\n```'}
            route.fulfill(json={'choices': [{'message': message}]})

        def action(name):
            return page.locator(f'[data-do="{name}"]')

        page.route('**/*', local_only)
        page.route(endpoint, respond)
        # Record transient writes too, even if a value is deleted before reload.
        page.evaluate("""() => {
            window.storageWrites = []
            const save = Storage.prototype.setItem
            Storage.prototype.setItem = function(key, value) {
                window.storageWrites.push([String(key), String(value)])
                return save.call(this, key, value)
            }
        }""")
        page.locator('#raw').fill(prompt)
        page.locator('details.engine summary').click()
        action('engine:ai').click()
        action('create').click()
        page.locator('#endpoint').fill(endpoint)
        page.locator('#model').fill('local-simulation')
        expect(page.locator('#instructions')).to_have_value(prompt)
        expect(page.locator('#secret')).to_have_value('')
        submit = page.locator('#aiForm button')
        submit.click()
        expect(page.locator('.thumb')).to_have_count(5)
        payload, auth = calls[0]
        self.assertIsNone(auth)
        self.assertEqual(payload['model'], 'local-simulation')
        self.assertEqual(payload['messages'][-1], {'role': 'user', 'content': prompt})
        self.assertEqual([p['layout'] for p in _draft(page)['deck']['slides']],
                         ['cover', 'bullets', 'bullets', 'quiz', 'steps'])

        action('select:2').click()
        action('lock').click()
        expect(action('rewrite')).to_be_disabled()
        action('lock').click()
        before = _draft(page)
        selected = before['deck']['slides'][2]
        action('rewrite').click()
        page.locator('#instructions').fill(instruction)
        page.locator('#secret').fill(marker)
        submit.click()
        expect(submit).to_be_enabled()
        expect(page.locator('#aiMessage')).not_to_be_empty()
        self.assertEqual(_draft(page), before)
        submit.click()
        expect(page.locator('#popup')).to_be_hidden()
        self.assertEqual(len(calls), 3)
        self.assertEqual(calls[1], calls[2])
        payload, auth = calls[2]
        self.assertEqual(auth, 'Bearer ' + marker)
        self.assertNotIn(marker, json.dumps(payload))
        expected_input = '\n'.join([instruction, selected['title'], selected['body'], selected['notes']])
        self.assertEqual(payload['messages'][-1], {'role': 'user', 'content': expected_input})
        after = _draft(page)
        self.assertEqual(after['index'], 2)
        expected = before['deck']['slides'].copy()
        expected[2] = dict(selected, title='在摊位填写报名表', body='填班级\n写姓名',
                           notes='请两人模拟一次报名。', layout='steps')
        self.assertEqual(after['deck'], dict(before['deck'], slides=expected))
        action('undo').click()
        self.assertEqual(_draft(page), before)
        action('redo').click()
        self.assertEqual(_draft(page), after)

        # Switching origins must not send a previously supplied credential.
        action('rewrite').click()
        expect(page.locator('#secret')).to_have_value(marker)
        page.locator('#endpoint').fill(endpoint.replace('127.0.0.1', 'localhost'))
        page.locator('#instructions').fill(instruction)
        submit.click()
        expect(page.locator('#secret')).to_have_value('')
        storage = page.evaluate("""() => ({
            local: {...localStorage}, session: {...sessionStorage}, writes: window.storageWrites
        })""")
        self.assertTrue(storage['writes'])
        self.assertNotIn(marker, json.dumps(storage))
        page.reload()
        action('resume').click()
        self.assertEqual(_draft(page), after)
        action('rewrite').click()
        expect(page.locator('#secret')).to_have_value('')
        self.assertNotIn(marker, page.evaluate('JSON.stringify([localStorage, sessionStorage])'))
        self.assertEqual(len(calls), 3)
        self.assertEqual(unexpected, [])

    def test_docx(self):
        self.page.locator('#file').set_input_files({
            'name': '社团体验.docx',
            'mimeType': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'buffer': _word_document(),
        })
        expect(self.page.locator('.thumb')).to_have_count(3)
        slides = _draft(self.page)['deck']['slides']
        self.assertEqual([(s['layout'], s['title'], s['body']) for s in slides], [
            ('cover', '体验课安排', '七年级试用'),
            ('bullets', '集合地点', '花园南门'),
            ('bullets', '带什么', '纸和笔'),
        ])
