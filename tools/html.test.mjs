import assert from 'node:assert/strict'
import test from 'node:test'
import { Script } from 'node:vm'
import { makeHtml } from '../skills/lino-slides/lib/html.mjs'

const deck = {
  title: '光与水',
  theme: 'ocean',
  slides: [
    { layout:'cover', title:'实验', body:'观察光路', notes:'教师笔记' },
    { layout:'bullets', title:'观察', body:'先测量\n再比较' },
    { layout:'steps', title:'过程', body:'连接\n采样\n分析' },
    { layout:'compare', title:'对照', body:'上课前\n先猜测\n上课后\n写报告' },
    { layout:'image', title:'装置', image:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=' },
    { layout:'chart', title:'温度', body:'一月|-12\n二月|12' },
    { layout:'table', title:'测量结果', body:'组别|值\nA|1\nB|2' },
    { layout:'optics', title:'动手试一试', body:'先调角度，再换介质。' },
    { layout:'quiz', title:'角度怎么变？', body:'减小\n增加\n不变', notes:'解题要点', source:'参考答案在教师手册' },
  ],
}

function checkScript(html) {
  const blocks = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g))
  assert.equal(blocks.length,1)
  assert.doesNotThrow(() => new Script(blocks[0][1]))
}

test('all layouts stay in a self-contained HTML file with speaker notes', ()=>{
  const initial = structuredClone(deck)
  const html = makeHtml(deck)
  assert.deepEqual(deck,initial)
  assert.equal(html.match(/<section /g).length,deck.slides.length)
  assert.equal(html.match(/<th>/g).length,2)
  assert.equal(html.match(/<td>/g).length,4)
  assert.equal(html.match(/class="track"/g).length,2)
  assert.match(html,/src="data:image\/png;base64,/)
  assert.match(html,/<template>教师笔记<\/template>/)
  assert.match(html,/data-match><b>.<\/b><span>减小<\/span>/)
  assert.doesNotMatch(html,/\s(?:href|src)="https?:/)
  checkScript(html)
})

test('preview keeps one page and its controls, without presentation navigation', ()=>{
  const html = makeHtml(deck, {preview:true,index:7})
  assert.equal(html.match(/<section /g).length,1)
  assert.doesNotMatch(html,/<nav |教师笔记|解题要点/)
  assert.match(html,/type="range"/)
  assert.match(html,/先调角度，再换介质。/)
  checkScript(html)
})

test('student slides serialize choices only, never teacher metadata or a grading key', ()=>{
  for (const html of [makeHtml({...deck,student:true}),makeHtml(deck,{student:true})]){
    assert.doesNotMatch(html,/data-match|教师笔记|解题要点|参考答案在教师手册|<template|<aside|回答正确/)
    for (const choice of ['减小','增加','不变']) assert.ok(html.includes(choice))
    checkScript(html)
  }
})

test('speaker controls and experiment labels honor the selected language', ()=>{
  for (const [lang,water,print] of [['zh-Hant','玻璃','列印'],['ja','ガラス','印刷'],['en','Glass','Print']]){
    const html=makeHtml(deck,{lang})
    assert.ok(html.includes('<html lang="'+lang+'">'))
    assert.ok(html.includes('>'+water+'</button>'))
    assert.ok(html.includes('>'+print+'</button>'))
    checkScript(html)
  }
})

test('document data is inert even in title, notes, sources and image fields', ()=>{
  const hostile='"></title></template><script>throw 42</script><img onerror=x>'
  const html=makeHtml({title:hostile,slides:deck.slides.map(p=>({
    ...p,title:hostile,body:hostile+'|3\nB|2',source:hostile,notes:hostile,image:'https://invalid.example/s.svg'
  }))},{lang:hostile})
  assert.doesNotMatch(html,/<img |invalid\.example|<script>throw/)
  assert.match(html,/&lt;script&gt;throw 42/)
  checkScript(html)
})
