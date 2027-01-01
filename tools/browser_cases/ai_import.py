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
    def test_api_settings(self):
        page = self.page
        provider = page.locator('#provider')
        secret = page.locator('#secret')
        popup = page.locator('#popup')
        save = page.locator('#apiForm button[type=submit]')
        for lang, width in (('zh-CN', 320), ('zh-Hant', 390), ('en', 768), ('ja', 1440)):
            with self.subTest(lang=lang):
                page.set_viewport_size({'width': width, 'height': 800})
                page.goto(self.url + '?lang=' + lang + '#api')
                expect(page.locator('html')).to_have_attribute('lang', lang)
                expect(save).to_be_visible()
                expect(provider.locator('option:checked')).to_contain_text('LinoRoute')
                expect(secret).to_have_attribute('type', 'password')
                self.assertTrue(popup.evaluate('el => el.scrollWidth <= el.clientWidth + 1'))
                page.keyboard.press('Escape')
                expect(popup).to_be_hidden()

        self.click('api')
        secret.fill('TEST-ONLY-NOT-A-KEY')
        provider.select_option('custom')
        expect(secret).to_have_value('')
        page.locator('#model').fill('local-simulation')
        page.locator('#endpoint').fill('http://example.invalid/v1')
        save.click()
        expect(save).to_be_visible()
        page.locator('#endpoint').fill(self.url + 'mock/v1')
        secret.fill('TEST-ONLY-NOT-A-KEY')
        save.click()
        expect(popup).to_be_hidden()
        self.click('api')
        expect(provider).to_have_value('custom')
        expect(secret).to_have_value('TEST-ONLY-NOT-A-KEY')
        popup.locator('[data-do="clear-api"]').click()
        expect(popup).to_be_hidden()
        self.click('api')
        expect(secret).to_have_value('')
        expect(popup.locator('[data-do="clear-api"]')).to_be_hidden()

    def test_batched_generation(self):
        page = self.page
        calls = []

        def reply(route):
            body = route.request.post_data_json
            calls.append(body)
            if len(calls) == 1:
                content = '\n'.join(f'{n}. 议题{n}' for n in range(1, 101))
            else:
                start = (len(calls) - 2) * 10 + 1
                content = '\n'.join(('#' if n == 1 else '##') + f' 议题{n}\n正文\n> 讲稿{n}'
                                    for n in range(start, start + 10))
            route.fulfill(json={'choices': [{'message': {'role': 'assistant', 'content': content}}]})

        page.route(self.url + 'mock/chat/completions', reply)
        page.locator('details.engine summary').click()
        self.click('engine:ai')
        page.locator('#targetCount').select_option('100')
        expect(page.locator('#batchInfo')).to_contain_text('11')
        page.locator('#file').set_input_files({
            'name':'材料.txt', 'mimeType':'text/plain', 'buffer':'请做一份详细的经营分析会材料'.encode()
        })
        expect(page.locator('#raw')).to_have_value('请做一份详细的经营分析会材料')
        self.click('create')
        page.locator('#provider').select_option('custom')
        page.locator('#endpoint').fill(self.url + 'mock')
        page.locator('#model').fill('local-simulation')
        page.locator('#apiForm button[type=submit]').click()
        expect(page.locator('#targetCount')).to_have_value('100')
        self.assertFalse(calls)
        self.click('create')
        expect(page.locator('.thumb')).to_have_count(100)
        self.assertEqual(len(calls), 11)
        self.assertEqual(_draft(page)['deck']['slides'][-1]['notes'], '讲稿100')
        self.click('home')
        self.click('api')
        self.click('toggle-key')
        expect(page.locator('#secret')).to_have_attribute('type', 'text')
        page.keyboard.press('Escape')
        expect(page.locator('#raw')).to_be_visible()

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
        page.locator('#provider').select_option('custom')
        page.locator('#endpoint').fill(self.url + 'mock/v1')
        page.locator('#model').fill('local-simulation')
        expect(page.locator('#secret')).to_have_value('')
        save = page.locator('#apiForm button[type=submit]')
        save.click()
        expect(page.locator('#popup')).to_be_hidden()
        expect(page.locator('#raw')).to_have_value(prompt)
        self.assertEqual(calls, [])
        action('create').click()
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
        page.locator('#popup [data-do="api"]').click()
        page.locator('#endpoint').fill(endpoint)
        page.locator('#model').fill('local-rewrite')
        page.locator('#secret').fill(marker)
        save.click()
        expect(page.locator('#instructions')).to_have_value(instruction)
        self.assertEqual(len(calls), 1)
        submit = page.locator('#aiForm button[type=submit]')
        submit.click()
        expect(submit).to_be_enabled()
        expect(page.locator('#aiMessage')).not_to_be_empty()
        self.assertEqual(_draft(page), before)
        submit.click()
        expect(page.locator('#popup')).to_be_hidden()
        self.assertEqual(len(calls), 3)
        self.assertEqual(calls[1], calls[2])
        payload, auth = calls[2]
        self.assertEqual(payload['model'], 'local-rewrite')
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
        page.locator('#popup [data-do="api"]').click()
        expect(page.locator('#secret')).to_have_value(marker)
        page.locator('#endpoint').fill(endpoint.replace('127.0.0.1', 'localhost'))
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
        expect(page.locator('#apiForm')).to_be_visible()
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
