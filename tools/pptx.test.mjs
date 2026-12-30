import assert from 'node:assert/strict'
import test from 'node:test'
import JSZip from 'jszip'
import { makePptx } from '../skills/lino-slides/lib/pptx.mjs'
import { makeHtml } from '../skills/lino-slides/lib/html.mjs'

const sample = {
  title: '课堂分享',
  theme: 'ocean',
  slides: [
    { layout: 'cover', title: '开始演示', body: '课堂互动', notes: '教师专用 <备课> & 讲稿' },
    { layout: 'bullets', title: '问题', body: '透明背景\n改变颜色' },
    { layout: 'steps', title: '准备活动', body: '找资料\n做实验\n比较结果' },
    { layout: 'compare', title: '两组对照', body: '甲\n先猜想\n乙\n先实验' },
    { layout: 'table', title: '数据', body: '班级|人数\n一班|23\n二班|26' },
    { layout: 'chart', title: '变化', body: 'A & B|3.5\nC|-8' },
    { layout: 'image', title: '插图', body: '观察颜色',
      image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=' },
    { layout: 'optics', title: '角度', body: '同一入射角，比较折射角。' },
    { layout: 'quiz', title: '小测', body: '减小\n不变\n增大', notes: '请同学作答', source: '来源示例' },
  ],
}

const xml = (archive, name) => archive.file('ppt/' + name + '.xml').async('string')
const slide = (archive, n) => xml(archive, 'slides/slide' + n)
const notes = (archive, n) => xml(archive, 'notesSlides/notesSlide' + n)

test('PPTX retains native objects, text, workbook, notes and static optics diagrams', async () => {
  const original = structuredClone(sample)
  const bytes = await makePptx(sample)
  assert.ok(bytes instanceof Uint8Array)
  assert.deepEqual(sample, original)
  const z = await JSZip.loadAsync(bytes)
  assert.equal(z.file(/^ppt\/slides\/slide\d+\.xml$/).length, sample.slides.length)
  for (const [index, page] of sample.slides.entries()) {
    assert.ok((await slide(z, index+1)).includes('<a:t>'+page.title+'</a:t>'))
  }
  assert.match(await notes(z, 1), /教师专用 &lt;备课&gt; &amp; 讲稿/)
  const table = await slide(z, 5)
  assert.match(table, /<a:tbl>/)
  assert.equal(table.match(/<a:tc>/g)?.length, 6)
  assert.match(await slide(z, 6), /<c:chart /)
  assert.equal(z.file(/^ppt\/embeddings\/.*\.xlsx$/).length, 1)
  const chart = await xml(z, 'charts/chart1')
  assert.match(chart, /A &amp; B/)
  assert.match(chart, /<c:v>-8<\/c:v>/)
  assert.match(await slide(z, 7), /<p:pic>/)
  const optics = await slide(z, 8)
  assert.match(optics, /32\.0°/)
  assert.match(optics, /28\.1°/)
  const question = await slide(z, 9)
  assert.doesNotMatch(question, /正确答案|请同学作答|来源示例/)
  const answer = await notes(z, 9)
  assert.match(answer, /请同学作答/)
  assert.match(answer, /来源示例/)
  const letter = answer.match(/正确答案\s+([A-C])\s+减小/)[1]
  const runs = Array.from(question.matchAll(/<a:t>([^<]*)<\/a:t>/g), m => m[1])
  assert.equal(runs[runs.indexOf(letter)+1], '减小')
})

test('student PPTX has the choices but no teacher notes or answer annotations', async () => {
  const z = await JSZip.loadAsync(await makePptx({ ...sample, theme: 'iris', student: true }))
  for (const entry of z.file(/\.xml$/)) {
    assert.doesNotMatch(await entry.async('string'), /正确答案|教师专用|请同学作答|来源示例/)
  }
  const question = await slide(z, 9)
  for (const choice of ['减小', '不变', '增大']) assert.ok(question.includes(choice))
})

test('each student and teacher deck keeps the same option order across HTML and PPTX', async () => {
  const slides = [2,3,4,4,3,2].map((size,i) => ({
    layout:'quiz', title:'课堂问题 '+(i+1), notes:'教师备忘',
    body:['苹果','梨子','桃子','橘子'].slice(0,size).join('\n')
  }))
  const deck = { ...sample, slides }
  for (const student of [true,false]) {
    const html = makeHtml(deck,{student})
    const file = await JSZip.loadAsync(await makePptx({...structuredClone(deck),student}))
    // The browser may download the two formats in either order.
    assert.equal(makeHtml(structuredClone(deck),{student}),html)
    const pages = html.split('<section class="page"').slice(1)
    assert.equal(pages.length,slides.length)
    for (const [i, item] of slides.entries()) {
      const choices = item.body.split('\n')
      const xml = await slide(file,i+1)
      const ordered = Array.from(xml.matchAll(/<a:t>([^<]+)<\/a:t>/g),m=>m[1]).filter(s=>choices.includes(s))
      const rendered = Array.from(pages[i].matchAll(/<b>[A-D]<\/b><span>([^<]+)<\/span>/g),m=>m[1])
      assert.equal(ordered.length,choices.length)
      assert.deepEqual(rendered,ordered)
      if (student) {
        assert.doesNotMatch(pages[i],/data-match|教师备忘|sessionSeed|quizOrder/)
        assert.doesNotMatch(await notes(file,i+1),/正确答案|教师备忘/)
      } else {
        const letter = String.fromCharCode(65 + ordered.indexOf(choices[0]))
        assert.ok(pages[i].includes('data-match><b>'+letter+'</b>'))
        assert.ok((await notes(file,i+1)).includes('正确答案　'+letter+'　'+choices[0]))
      }
    }
  }
})

test('PPTX images only use inline raster data', async () => {
  await assert.rejects(makePptx({ slides: [{ layout: 'image', image: 'https://example.org/image.png' }] }), /embedded PNG or JPEG/)
})

test('labels follow the deck language', async () => {
  for (const [lang, air, answer] of [['en', 'Air', 'Correct answer'], ['ja', '空気', '正解'], ['zh-Hant', '空氣', '正確答案']]) {
    const data = await makePptx({ ...sample, lang, slides: sample.slides.slice(-2) })
    const z = await JSZip.loadAsync(data)
    assert.ok((await slide(z, 1)).includes(air))
    assert.ok((await notes(z, 2)).includes(answer))
  }
})
