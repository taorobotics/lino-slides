import assert from 'node:assert/strict'
import test from 'node:test'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { annual } from '../src/annual-translations.js'
import { company } from '../src/company-translations.js'
import { operations } from '../src/operations-translations.js'
import JSZip from 'jszip'
import { issues, normalize, parseFile } from '../skills/lino-slides/lib/deck.mjs'
import { makeHtml } from '../skills/lino-slides/lib/html.mjs'
import { makePptx } from '../skills/lino-slides/lib/pptx.mjs'

// A solid 16 × 9 PNG, independent of the website's example assets.
const data = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAJCAYAAAA7KqwyAAAAJ0lEQVR4AeyQMQ0AAAjDmkngQQ7+VYGIfWRN+vaoumYdhUkC8ODBAQAA//+l7vqRAAAABklEQVQDAHGDFoPuu24DAAAAAElFTkSuQmCC'
const cover = { layout:'cover', title:'云栈物流', body:'城配合单计划' }
const deck = { theme:'midnight', coverArt:{ theme:'midnight', data }, slides:[cover, cover] }
const slide = (zip, n) => zip.file('ppt/slides/slide' + n + '.xml').async('string')

test('business decks keep the same page structure and speaker notes across locales', () => {
  for (const [name, texts, count] of [['annual',annual,30], ['company',company,24], ['operations',operations,100]]) {
    const source = readFileSync('skills/lino-slides/examples/'+name+'.md','utf8').replaceAll('\r\n','\n')
    if (texts['zh-CN']) assert.equal(texts['zh-CN'], source)
    const layouts = parseFile(source, name+'.md').slides.map(s => s.layout)
    for (const md of [source, texts['zh-Hant'], texts.en, texts.ja]) {
      const doc = parseFile(md, name+'.md')
      assert.equal(doc.slides.length, count)
      assert.equal(new Set(doc.slides.map(s=>s.title)).size,count)
      assert.deepEqual(issues(doc), [])
      assert.deepEqual(doc.slides.map(s=>s.layout),layouts)
      assert.ok(doc.slides.every(s=>s.notes.trim()))
    }
  }
})

test('the CLI and both export formats use all business themes', async () => {
  for (const [theme,example,bg,count] of [
    ['midnight','pitch','17123F',6], ['atlas','research','F3F7FA',6], ['amber','launch','FFF3E3',6],
    ['garnet','annual','FFF8F0',30], ['steel','company','F5F8FC',24], ['jade','operations','032E32',100],
  ]) {
    const dir = 'skills/lino-slides/'
    const info = execFileSync(process.execPath, [dir+'scripts/slides.mjs',dir+'examples/'+example+'.md','--theme',theme,'--check'])
    assert.deepEqual(JSON.parse(info), { theme, pages:count, issues:[] })
    const input = normalize({ theme, slides:[cover, { layout:'bullets', title:'下一步' }] })
    const html = makeHtml(input)
    assert.ok(html.includes('<body class="'+theme+'">'))
    assert.ok(html.includes('.'+theme+' .page{--bg:#'+bg))
    const zip = await JSZip.loadAsync(await makePptx(input))
    for (const n of [1,2]) assert.ok((await slide(zip,n)).includes('<a:srgbClr val="'+bg+'"'))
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
