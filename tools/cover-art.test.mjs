import assert from 'node:assert/strict'
import test from 'node:test'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import * as editions from '../src/catalog/locales.js'
import JSZip from 'jszip'
import { artThemes, issues, normalize, parseFile } from '../skills/lino-slides/lib/deck.mjs'
import { makeHtml } from '../skills/lino-slides/lib/html.mjs'
import { makePptx } from '../skills/lino-slides/lib/pptx.mjs'

// A solid 16 × 9 PNG, independent of the website's example assets.
const data = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAJCAYAAAA7KqwyAAAAJ0lEQVR4AeyQMQ0AAAjDmkngQQ7+VYGIfWRN+vaoumYdhUkC8ODBAQAA//+l7vqRAAAABklEQVQDAHGDFoPuu24DAAAAAElFTkSuQmCC'
const cover = { layout:'cover', title:'云栈物流', body:'城配合单计划' }
const deck = { theme:'midnight', coverArt:{ theme:'midnight', data }, slides:[cover, cover] }
const slide = (zip, n) => zip.file('ppt/slides/slide' + n + '.xml').async('string')

const catalog = [
  ['light', 'spectrum', 20], ['intro', 'lemon', 20], ['report', 'mint', 20],
  ['pitch', 'midnight', 20], ['research', 'atlas', 20], ['launch', 'amber', 20],
  ['annual', 'garnet', 30], ['company', 'steel', 24], ['operations', 'jade', 100],
  ['appraisal', 'periwinkle', 25], ['gala', 'champagne', 30], ['plan', 'sunrise', 25],
  ['franchise', 'matcha', 30], ['funding', 'volt', 25], ['tender', 'blueprint', 50],
  ['onboarding', 'marigold', 40], ['defense', 'claret', 20],
  ['catalog', 'bronze', 30], ['sales', 'berry', 25],
]

test('all 19 examples have 574 slides per language with matching layouts and speaker notes', () => {
  assert.deepEqual(Object.keys(editions).sort(), catalog.map(([name]) => name).sort())
  assert.equal(new Set(catalog.map(([, theme]) => theme)).size, 19)
  let total = 0
  for (const [name, theme, count] of catalog) {
    const texts = editions[name]
    const source = readFileSync('skills/lino-slides/examples/'+name+'.md','utf8').replaceAll('\r\n','\n')
    if (texts['zh-CN']) assert.equal(texts['zh-CN'], source)
    const layouts = parseFile(source, name+'.md').slides.map(s => s.layout)
    total += layouts.length
    assert.equal(layouts[0], 'cover', name)
    for (const lang of ['zh-CN', 'zh-Hant', 'en', 'ja']) {
      const id = name + ' / ' + lang
      const md = lang === 'zh-CN' ? source : texts[lang]
      assert.ok(md, id)
      const doc = parseFile(md, name+'.md', theme)
      assert.equal(doc.slides.length, count, id)
      assert.equal(new Set(doc.slides.map(s=>s.title)).size, count, id)
      assert.deepEqual(issues(doc), [], id)
      assert.deepEqual(doc.slides.map(s=>s.layout), layouts, id)
      assert.ok(doc.slides.every(s=>s.notes.trim()), id)
    }
  }
  assert.equal(total, 574)
})

test('the CLI, HTML and PPTX render each complete example with its own theme', async () => {
  for (const [example, theme, count] of catalog) {
    const dir = 'skills/lino-slides/'
    const path = dir+'examples/'+example+'.md'
    const info = execFileSync(process.execPath, [dir+'scripts/slides.mjs',path,'--theme',theme,'--check'])
    assert.deepEqual(JSON.parse(info), { theme, pages:count, issues:[] })
    const { bg } = artThemes[theme]
    const input = parseFile(readFileSync(path, 'utf8'), path, theme)
    const html = makeHtml(input)
    assert.ok(html.includes('<body class="'+theme+'">'))
    assert.ok(html.includes('.'+theme+' .page{--bg:#'+bg))
    assert.equal(html.match(/<section class="page"/g).length, count, example)
    const zip = await JSZip.loadAsync(await makePptx(input))
    assert.equal(zip.file(/^ppt\/slides\/slide\d+\.xml$/).length, count, example)
    assert.equal(zip.file(/^ppt\/notesSlides\/notesSlide\d+\.xml$/).length, count, example)
    assert.equal(zip.file(/^ppt\/charts\/chart\d+\.xml$/).length,
      input.slides.filter(s => s.layout === 'chart').length, example)
    for (const n of [1, 2, count]) assert.ok((await slide(zip,n)).includes('<a:srgbClr val="'+bg+'"'), example)
  }
})

test('cover art survives JSON round trips and only decorates a matching first cover', async () => {
  const input = parseFile(JSON.stringify(deck), 'deck.json')
  assert.deepEqual(input.coverArt, deck.coverArt)
  const html = makeHtml(input)
  assert.equal(html.split(data).length, 2)
  assert.ok(html.includes('<h1>'+cover.title+'</h1><p>'+cover.body+'</p>'))
  assert.ok(!makeHtml(input,{preview:true,index:1}).includes(data))
  const zip = await JSZip.loadAsync(await makePptx(input))
  const xml = await slide(zip,1)
  assert.match(xml, /<p:bg><p:bgPr><a:blipFill/)
  assert.match(xml, /<a:t>云栈物流<\/a:t>/)
  assert.match(xml, /<a:t>城配合单计划<\/a:t>/)
  assert.doesNotMatch(await slide(zip,2), /<a:blipFill/)
  for (const changed of [{theme:'amber'}, {slides:[{...cover,layout:'bullets'},cover]}]) {
    const inactive = normalize({...input,...changed})
    assert.deepEqual(inactive.coverArt, deck.coverArt)
    assert.ok(!makeHtml(inactive).includes(data))
    const off = await JSZip.loadAsync(await makePptx(inactive))
    assert.equal(off.file(/^ppt\/media\/.+$/).length, 0)
  }
})

test('projects reject unsafe artwork and direct exports never interpolate untrusted themes or images', async () => {
  const attack = '"><script>throw 42</script>'
  for (const invalid of ['https://example.org/a.png','data:image/svg+xml;base64,PHN2Zz4=',data+attack]) {
    const input = {...deck,coverArt:{theme:deck.theme,data:invalid}}
    assert.throws(()=>normalize(input), /inline PNG or JPEG/)
    assert.ok(!makeHtml(input).includes(invalid))
    const zip = await JSZip.loadAsync(await makePptx(input))
    assert.equal(zip.file(/^ppt\/media\/.+$/).length, 0)
  }
  const input = {...deck,theme:attack,coverArt:{theme:attack,data}}
  assert.throws(()=>normalize(input), /cover theme/)
  const html = makeHtml(input)
  assert.ok(!html.includes(attack) && !html.includes(data))
  assert.match(html, /<body class="iris">/)
})
