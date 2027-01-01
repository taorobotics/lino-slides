import { quizOrder } from './quiz.mjs'
import { artThemes, coverImage, themeName } from './deck.mjs'

// Render the same self-contained document in the editor and on disk.
// User input only enters escaped HTML text nodes or a narrow raster-image URL.
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, c =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c])
const pad = i => String(i).padStart(2, '0')
const linesOf = body => String(body ?? '').split(/\r?\n/).map(s => s.trim()).filter(Boolean)
const raster = /^data:image\/(?:jpe?g|png);base64,[A-Za-z0-9+/]+={0,2}$/i

const labels = {
  'zh-CN': {
    diagram:'光从空气射入水或玻璃的折射示意图', air:'空气', water:'水', glass:'玻璃',
    normal:'法线', angle:'入射角', refracted:'折射角', controls:'演示控制', page:'第 # 页',
    previous:'上一页', next:'下一页', notes:'讲稿', full:'全屏', exit:'退出全屏', print:'打印',
    close:'关闭', thisPage:'本页讲稿', empty:'本页没有讲稿', selected:'已选择', yes:'回答正确', no:'再试一次',
  },
  'zh-Hant': {
    diagram:'光從空氣射入水或玻璃的折射示意圖', air:'空氣', water:'水', glass:'玻璃',
    normal:'法線', angle:'入射角', refracted:'折射角', controls:'展示控制', page:'第 # 頁',
    previous:'上一頁', next:'下一頁', notes:'講稿', full:'全螢幕', exit:'退出全螢幕', print:'列印',
    close:'關閉', thisPage:'本頁講稿', empty:'本頁沒有講稿', selected:'已選擇', yes:'回答正確', no:'再試一次',
  },
  en: {
    diagram:'Light passing from air into water or glass', air:'Air', water:'Water', glass:'Glass',
    normal:'Normal', angle:'Incidence', refracted:'Angle of refraction', controls:'Presentation controls', page:'Slide #',
    previous:'Back', next:'Next', notes:'Notes', full:'Full screen', exit:'Exit full screen', print:'Print',
    close:'Close', thisPage:'Speaker notes', empty:'No notes for this slide', selected:'Selected', yes:'Correct', no:'Try again',
  },
  ja: {
    diagram:'空気から水またはガラスに入る光の屈折', air:'空気', water:'水', glass:'ガラス',
    normal:'法線', angle:'入射角', refracted:'屈折角', controls:'スライド操作', page:'スライド #',
    previous:'前へ', next:'次へ', notes:'ノート', full:'全画面', exit:'全画面を終了', print:'印刷',
    close:'閉じる', thisPage:'発表者ノート', empty:'このページにノートはありません', selected:'選択済み', yes:'正解です', no:'もう一度試してください',
  },
}

function sculpture(id) {
  return `<svg class="sculpture" aria-hidden="true" viewBox="0 0 460 540">
    <defs>
      <linearGradient id="leaf${id}" x1="0" y1="0" x2="1" y2=".8">
        <stop stop-color="#c6bcff"/><stop offset=".58" stop-color="#8364ff"/><stop offset="1" stop-color="#4736d8"/>
      </linearGradient>
      <linearGradient id="base${id}" x1=".2" x2=".8" y2="1">
        <stop stop-color="#9389ff"/><stop offset=".54" stop-color="#5547e1"/><stop offset="1" stop-color="#3026a0"/>
      </linearGradient>
      <linearGradient id="ice${id}" x1=".1" x2=".9" y2=".5">
        <stop stop-color="#d0fffe"/><stop offset=".58" stop-color="#5ce6df"/><stop offset="1" stop-color="#1bb1ce"/>
      </linearGradient>
      <radialGradient id="sun${id}" cx=".28" cy=".25" r=".77">
        <stop stop-color="#fffac4"/><stop offset=".52" stop-color="#ffdb71"/><stop offset="1" stop-color="#ff9759"/>
      </radialGradient>
      <radialGradient id="shadow${id}"><stop stop-color="#39279f" stop-opacity=".32"/><stop offset="1" stop-color="#5254d9" stop-opacity="0"/></radialGradient>
      <path id="sheet${id}" d="M51 254 L192 188 Q207 181 222 188 L389 266 Q408 276 389 285 L249 351 Q234 358 219 351 L51 272 Q32 263 51 254Z"/>
    </defs>
    <circle cx="243" cy="277" r="194" fill="none" stroke="currentColor" opacity=".25" stroke-dasharray="2 6"/>
    <ellipse cx="216" cy="437" rx="189" ry="38" fill="url(#shadow${id})"/>
    <g transform="translate(0 66)">
      <use href="#sheet${id}" y="15" fill="#3e30b6"/><use href="#sheet${id}" y="8" fill="#5140c6"/>
      <use href="#sheet${id}" fill="url(#base${id})" stroke="#a399ff"/>
    </g>
    <g transform="translate(0 9)">
      <use href="#sheet${id}" fill="#1d9cb9" y="9"/><use href="#sheet${id}" fill="url(#ice${id})" stroke="#cefffb" stroke-width="1.4"/>
      <path d="M55 267L217 344Q235 351 247 344L389 277" fill="none" stroke="#c8ffff" opacity=".65"/>
    </g>
    <g class="float">
      <g transform="translate(0 -54)">
        <use href="#sheet${id}" y="11" fill="#4530b2"/><use href="#sheet${id}" y="6" fill="#6656df"/>
        <use href="#sheet${id}" fill="url(#leaf${id})" stroke="#dcd9ff" stroke-width="1.5"/>
        <path d="M141 260L213 226L233 236L179 261L243 291L224 300Z" fill="#fff"/>
        <circle cx="239" cy="269" r="13" transform="translate(0 127) scale(1 .5)" fill="#ffde7f"/>
      </g>
      <circle cx="286" cy="108" r="43" fill="url(#sun${id})"/>
    </g>
    <path d="M70 254C-58 248 62 164 203 119S492 63 396 138" fill="none" stroke="currentColor" stroke-opacity=".55"/>
    <circle cx="97" cy="164" r="8" fill="#ffc563"/><circle cx="381" cy="353" r="14" fill="url(#ice${id})"/>
    <path d="M92 69Q94 86 110 87Q94 89 92 105Q90 89 74 87Q90 86 92 69Z" fill="currentColor"/>
    <path d="M386 198Q388 223 411 223Q388 225 386 248Q384 225 361 223Q384 221 386 198Z" fill="#ffc56a"/>
  </svg>`
}

function list(lines) {
  return `<ul class="points">${lines.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`
}

function chart(lines) {
  const rows = lines.map(line => {
    const cut = line.lastIndexOf('|')
    const unit = line.slice(cut + 1).trim()
    const value = Number(unit.replace(/[,%％]/g, ''))
    return cut < 1 || !unit || !Number.isFinite(value) ? null : { label:line.slice(0,cut), value, unit }
  })
  if (!rows.length || rows.includes(null)) return list(lines)
  const min = Math.min(0, ...rows.map(r => r.value))
  const max = Math.max(0, ...rows.map(r => r.value))
  const span = max - min || 1
  return `<div class="chart">${rows.map(r => `<div class="bar">
    <span>${escape(r.label)}</span>
    <div class="track"><i style="left:${(Math.min(r.value,0)-min)/span*100}%;width:${Math.abs(r.value)/span*100}%"></i></div>
    <b>${escape(r.unit)}</b></div>`).join('')}</div>`
}

function quiz(lines, student, title) {
  const order = quizOrder(title, lines, student)
  return `<div class="answers ${order.length < 4 ? 'single':''}">${order.map((index,i) =>
    `<button type="button" aria-pressed="false" ${!student && index===0 ? 'data-match':''}><b>${String.fromCharCode(i + 65)}</b><span>${escape(lines[index])}</span></button>`
  ).join('')}</div><output class="feedback" aria-live="polite"></output>`
}

function optics(id, body, t) {
  return `<div class="experiment">
    <div class="instrument">
      <svg viewBox="-50 0 640 310" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${t.diagram}">
        <defs>
          <linearGradient id="water${id}" x2=".2" y2="1">
            <stop stop-color="#148aab"/><stop offset="1" stop-color="#0e2d52"/>
          </linearGradient>
          <pattern id="dots${id}" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r=".85" fill="#baedff" opacity=".24"/>
          </pattern>
        </defs>
        <rect x="-50" width="640" height="310" fill="#10234b"/>
        <rect x="-50" y="155" width="640" height="155" fill="url(#water${id})"/>
        <rect x="-50" width="640" height="310" fill="url(#dots${id})"/>
        <path d="M-50 155H590" stroke="#97fafa" stroke-width="1.4"/>
        <path d="M270 18V292" stroke="#ccedff" stroke-width="1.3" stroke-dasharray="6 5" opacity=".7"/>
        <g fill="#d9fcff" font-size="16">
          <text x="-23" y="137">${t.air}</text><text x="-23" y="188" class="material">${t.water}</text>
          <text x="281" y="31">${t.normal}</text>
          <text x="286" y="109" class="incoming" fill="#ffe097">45°</text>
          <text x="257" y="212" text-anchor="end" class="outgoing">32.0°</text>
        </g>
        <g stroke-linecap="round">
          <path class="ray-in" stroke-width="3" stroke="#ffd268" d="M182 67L270 155"/>
          <path class="ray-out" stroke-width="3" stroke="#affeff" d="M270 155L337 261"/>
          <path class="pulse" pathLength="100" stroke-width="3.5" stroke="#fff" stroke-dasharray="9 91" fill="none"/>
        </g>
        <circle cx="270" cy="155" r="4" fill="#fff"/>
        <circle class="source-dot" cx="182" cy="67" r="6" stroke="#ffdf7444" stroke-width="9" fill="#fff6d0"/>
      </svg>
      <div class="controls"><label>${t.angle} <input type="range" min="0" max="75" value="45" step="1"></label>
      <output>45°</output><button aria-pressed="true" data-index="0">${t.water}</button><button aria-pressed="false" data-index="1">${t.glass}</button></div>
    </div>
    <div class="reading"><small>${t.refracted}</small><strong>32.0°</strong><div>${escape(body)}</div></div>
  </div>`
}

function renderContent(slide, type, id, student, t) {
  const body = String(slide.body ?? '')
  const lines = linesOf(body)
  switch(type) {
    case 'steps': {
      const cols = lines.length === 4 ? 2 : Math.max(1, Math.min(3, lines.length))
      return `<div class="sequence" style="--cols:${cols}">${lines.map((t,i) =>
        `<div><b>${pad(i+1)}</b><div>${escape(t)}</div></div>`).join('')}</div>`
    }
    case 'chart': return chart(lines)
    case 'table': {
      const cells = lines.map(row=>row.split('|'))
      const count = Math.max(...cells.map(row=>row.length))
      if (count > 6 || cells.length > 6) return list(lines)
      return `<table>${cells.map((row,i)=>{
        const cell = i===0 ? 'th' : 'td'
        return `<tr>${Array.from({length:count},(_,n)=>`<${cell}>${escape(row[n])}</${cell}>`).join('')}</tr>`
      }).join('')}</table>`
    }
    case 'quiz': return quiz(lines,student,slide.title)
    case 'optics': return optics(id,body,t)
    case 'compare': {
      if (lines.length<2) return list(lines)
      const split = Math.ceil(lines.length/2)
      return `<div class="sides">${[lines.slice(0,split),lines.slice(split)].map(part=>
        `<div><h3>${escape(part[0])}</h3>${list(part.slice(1))}</div>`
      ).join('')}</div>`
    }
    case 'image': {
      if (typeof slide.image !== 'string' || !raster.test(slide.image)) return list(lines)
      const img = `<img alt="" src="${slide.image}">`
      return lines.length ? `<div class="media">${list(lines)}${img}</div>` : img
    }
    default: return list(lines)
  }
}

function page(slide,i,deck,student,t) {
  const type = slide.layout
  const heading = `<h1>${escape(slide.title)}</h1>`
  const art = coverImage(deck,i)
  const frame = type==='cover'
    ? `${art ? `<img class="cover-art" alt="" src="${art}">` : sculpture(i)}<div class="intro fit"><div>${heading}<p>${escape(slide.body)}</p></div></div>`
    : `<div class="headline fit">${heading}</div><div class="body fit">${renderContent(slide,type,i,student,t)}</div>`
  const source = student ? '' : escape(slide.source)
  return `<section class="page" aria-label="${t.page.replace('#',i+1)}">
    ${frame}
    <footer><span title="${source}">${source || (type==='cover' ? '' : escape(deck.title))}</span>
      <span><b>${pad(i+1)}</b> &nbsp;/&nbsp; ${pad(deck.slides.length)}</span></footer>
    ${student?'':`<template>${escape(slide.notes)}</template>`}
  </section>`
}


const styles = `
*{box-sizing:border-box}html{color-scheme:light;font:16px/1.45 "Segoe UI","Noto Sans SC","Microsoft YaHei","PingFang SC",sans-serif;background:#080e1a}
body{margin:0;display:flex;flex-direction:column;height:100vh;height:100dvh;overflow:hidden}
button,input{margin:0;font:inherit;color:inherit;accent-color:var(--accent)}
button{cursor:pointer;border:0;padding:0;background:none;transition:background-color .18s,color .18s}
button:focus-visible,input:focus-visible{outline:.25em solid #db9144;outline-offset:.15em}
button:disabled{opacity:.45;cursor:default}
main{flex:auto;min-height:0;position:relative;container-type:size;display:grid;place-items:center}
#film{width:min(100cqw,177.777778cqh);aspect-ratio:16/9;position:relative}
.page{--bg:#f8f8ff;--text:#171936;--sub:#535873;--accent:#5945da;--onaccent:#fff;--wash:#e9e7ff;--line:#d7d8ed;--panel:#fff;
  container-type:inline-size;position:absolute;inset:0;color:var(--text);background:var(--bg);visibility:hidden;pointer-events:none;overflow:hidden;
  overflow-wrap:anywhere;text-wrap:pretty;font-variant-numeric:tabular-nums}
.ocean .page{--bg:#0c2140;--text:#fff;--sub:#bed0df;--accent:#62e4cf;--onaccent:#0c2140;--wash:#1a415d;--line:#2a4765;--panel:#142f50}
${Object.entries(artThemes).map(([name,c])=>`.${name} .page{--bg:#${c.bg};--text:#${c.ink};--sub:#${c.sub};--accent:#${c.accent};--onaccent:#${c.onAccent};--wash:#${c.tint};--line:#${c.line};--panel:#${c.paper};--secondary:#${c.secondary};--cover-ink:#${c.coverInk||c.ink};--cover-sub:#${c.coverInk||c.sub};--cover-accent:#${c.coverAccent||c.accent}}`).join('\n')}
.page.active,.page:only-child{visibility:visible;pointer-events:auto}
.page.active{animation:appear .32s ease-out both}
@keyframes appear{from{opacity:.25;transform:translateY(.7%)}to{opacity:1;transform:none}}
.embed .page.active{animation:none}
.fit{position:absolute;display:flex;justify-content:center;align-items:safe center;flex-direction:column;font-size:calc(1cqw * var(--size));line-height:1.55}
.intro{--size:5.6;left:6%;top:9%;width:49%;height:76%;align-items:flex-start}
.intro>div{max-width:100%}.intro>div:before{content:"";display:block;width:6cqw;height:.65cqw;margin-bottom:3.2cqw;background:var(--accent);border-radius:1cqw;box-shadow:7cqw 0 0 var(--wash)}
h1,h3,p,ul{margin:0;padding:0}h1{font-size:1em;letter-spacing:-.035em;line-height:1.25;font-weight:750;text-wrap:balance;white-space:pre-line}
.intro p{color:var(--sub);font-size:.4375em;margin-top:2.8cqw;line-height:1.64;white-space:pre-line}
.cover-art{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.cover-art+.intro{--size:6.25;width:39%;justify-content:safe center;overflow:hidden}
.cover-art+.intro>div{flex:none;width:100%}
.cover-art+.intro>div:before{box-shadow:7cqw 0 0 var(--secondary,var(--wash))}
.cover-art+.intro p{font-size:.36em;margin-top:2cqw}
.cover-art+.intro p:empty{display:none}
.cover-art+.intro{color:var(--cover-ink,var(--text))}
.cover-art+.intro p,.cover-art~footer,.cover-art~footer b{color:var(--cover-sub,var(--sub))}
.cover-art+.intro>div:before{background:var(--cover-accent,var(--accent))}
:is(.jade,.mint) .cover-art+.intro:lang(zh) h1{max-width:4.4em;text-wrap:wrap}
:is(.sunrise,.matcha,.volt,.marigold) .cover-art+.intro:lang(zh) h1{font-size:.88em}
.cover-art+.intro:lang(en) h1{font-size:.9em;overflow-wrap:normal}
.cover-art+.intro:lang(ja) h1{font-size:.8em}
:is(.jade,.matcha,.sunrise,.blueprint,.bronze,.champagne) .cover-art~footer span:last-child{color:#fff;text-shadow:0 .06em .25em #111}
.cover-art~footer b{color:inherit}
.midnight .bar:nth-child(even) i{background:var(--secondary);opacity:1}
.sculpture{position:absolute;right:1%;top:0;width:47.5%;height:100%;color:var(--accent);background:radial-gradient(ellipse at 50% 49%,var(--wash),transparent 66%)}
.float{animation:levitate 7.5s ease-in-out infinite alternate}
@keyframes levitate{from{transform:translateY(4px)}to{transform:translateY(-8px)}}
.headline{--size:4.15;left:5.7%;width:88.6%;top:5.5%;height:18%;align-items:flex-start}
.headline h1{position:relative;padding-left:2.1cqw}
.headline h1:before{content:"";position:absolute;left:0;top:.16em;bottom:.1em;background:var(--accent);width:.64cqw;border-radius:.5cqw}
.body{--size:2.8;top:26.5%;left:5.7%;width:88.6%;height:61%}
.body>*{width:100%;flex:none;min-width:0}
footer{position:absolute;left:5.7%;bottom:3%;width:88.6%;display:flex;gap:2cqw;align-items:baseline;color:var(--sub);font-size:1.42cqw;line-height:1.4}
footer span:first-child{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;flex:1}footer b{font-weight:700;color:var(--accent);font-size:1.7cqw}
.points{list-style:none}.points li{position:relative;padding:.42em 0 .42em 1.47em}
.points li:before{content:"";position:absolute;left:.18em;top:1em;width:.44em;height:.44em;background:var(--accent);border-radius:50%;box-shadow:0 0 0 .17em var(--wash)}
.points li+li{border-top:1px solid var(--line)}
.sequence,.sides,.media,.experiment,.answers{display:grid;align-items:stretch;gap:1.85cqw}
.sequence{grid-template-columns:repeat(var(--cols),minmax(0,1fr));font-size:.92em}
.sequence>div{border-top:.32cqw solid var(--accent);padding:1.05cqw 1.6cqw 1.4cqw 0}
.sequence b{display:block;color:var(--accent);font-size:1.57em;letter-spacing:-.045em;line-height:1.3;margin-bottom:.28em}
.sequence>div:only-child{max-width:95%}
.sides,.answers{grid-template-columns:repeat(2,minmax(0,1fr))}
.sides{font-size:.88em}.sides>div{border-radius:1.7cqw;background:var(--panel);border:1px solid var(--line);padding:2.8cqw;display:flex;flex-direction:column;justify-content:center}
.sides>div+div{background:var(--wash);border-color:var(--wash)}
.sides h3{line-height:1.4;color:var(--accent);font-size:1.24em}.sides h3+.points:not(:empty){margin-top:.65em}
.sides li{padding-left:0}.sides li:before{display:none}
[data-look=folio] :is(h1,h3,.sequence b),.champagne h1{font-family:Georgia,"Songti SC","Noto Serif CJK SC",SimSun,serif;letter-spacing:.015em}
[data-look=folio] .headline{border-bottom:.13cqw solid var(--secondary)}
[data-look=folio] .headline h1,[data-look=stage] .headline h1{padding-left:0}
[data-look=folio] .headline h1:before,[data-look=stage] .headline h1:before{display:none}
[data-look=folio] .intro>div:before,.champagne .intro>div:before{width:11cqw;height:.27cqw;box-shadow:none}
[data-look=folio] .points li:before{border-radius:0;transform:rotate(45deg);box-shadow:none;background:var(--secondary)}
[data-look=folio] .sides>div,[data-look=signal] .sides>div{border-radius:0;border-top:.35cqw solid var(--secondary)}
[data-look=stage] .headline{align-items:center;text-align:center}
[data-look=stage] .headline:after{content:"";position:absolute;bottom:0;width:9cqw;height:.18cqw;background:var(--accent)}
[data-look=stage] .headline{padding-bottom:.75cqw}
[data-look=stage] .sequence>div{text-align:center;padding:1.6cqw;border-top:.13cqw solid var(--line);border-bottom:.13cqw solid var(--line)}
[data-look=stage] .points li:before{background:var(--secondary)}
[data-look=studio] .sequence>div{padding:1.9cqw 2.3cqw;border:0;background:var(--wash);border-radius:1.45cqw}
[data-look=studio] .sequence>div:nth-child(even){background:var(--panel);box-shadow:inset 0 0 0 .13cqw var(--line)}
[data-look=studio] .headline h1:before{width:.95cqw;box-shadow:0 .45cqw 0 var(--secondary)}
[data-look=signal] .intro>div:before{width:1.45cqw;height:1.45cqw;border-radius:0;box-shadow:2cqw 0 var(--cover-accent),4cqw 0 var(--cover-accent)}
[data-look=signal] .headline h1:before{border-radius:0;background:linear-gradient(var(--accent) 66%,transparent 66% 75%,var(--secondary) 75%)}
[data-look=signal] .points li:before{border-radius:0;box-shadow:none}
[data-look=signal] .sequence b{display:inline-block;padding:0 .42em;background:var(--accent);color:var(--onaccent);font-size:1.28em;margin-bottom:.7em}
[data-look=signal] .bar:nth-child(even) i{background:var(--secondary);opacity:1}
.media{grid-template-columns:minmax(0,1fr) minmax(0,1.22fr);align-items:center;gap:3cqw;font-size:.86em}
.body img{max-width:100%;object-fit:contain;display:block;max-height:34cqw;margin:auto;border-radius:1.2cqw}
.media img{width:100%}
.chart{display:grid;gap:.62em;font-size:.92em}
.bar{display:grid;grid-template-columns:minmax(0,27%) minmax(0,1fr) minmax(0,18%);align-items:center;gap:2cqw}
.bar span{text-align:right}.bar b{font-weight:650}.bar .track{background:var(--wash);height:1.13em;border-radius:.4cqw;position:relative;overflow:hidden}
.bar i{position:absolute;top:0;height:100%;background:var(--accent);border-radius:.4cqw}
.bar:nth-child(even) i{opacity:.78}
.active .bar i{animation:grow .6s ease-out both;transform-origin:left}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
table{table-layout:fixed;border-collapse:separate;border-spacing:0;font-size:.88em;background:var(--panel);border:1px solid var(--line);border-radius:1cqw;overflow:hidden}
th,td{padding:.45em .8em;text-align:left}th{background:var(--accent);color:var(--onaccent)}tr:nth-child(odd) td{background:var(--wash)}
.answers{font-size:.96em}.answers.single{grid-template-columns:minmax(0,1fr)}
.answers button{background:var(--panel);border:1px solid var(--line);padding:.73em .9em;border-radius:1.3cqw;text-align:left;display:flex;align-items:center;gap:1em}
.answers b{background:var(--wash);border-radius:50%;font-size:.92em;color:var(--accent);flex:none;height:1.95em;min-width:1.95em;display:grid;place-items:center}
.answers button:hover{border-color:var(--accent)}
.answers button[aria-pressed=true]{background:var(--accent);color:var(--onaccent)}
.answers button[aria-pressed=true] b{background:var(--bg)}
.feedback{text-align:center;display:block;min-height:1.55em;margin-top:.8em;color:var(--accent);font-size:.88em;font-weight:650}
.experiment{grid-template-columns:minmax(0,1.72fr) minmax(0,1fr);color:var(--text);gap:3cqw;align-items:center}
.instrument{border-radius:1.5cqw;overflow:hidden;background:#10234b;color:#fff}
.instrument svg{display:block;width:100%;height:26.5cqw;background:#10234b}
.controls{display:flex;align-items:center;justify-content:space-between;gap:.6cqw;color:white;font-size:1.8cqw;line-height:1.55;padding:1.1cqw 1.55cqw}
.controls label{flex:auto;display:flex;gap:1.5cqw;align-items:center;white-space:nowrap}
.controls input{flex:auto;min-width:0;width:12cqw;accent-color:#ffd481;cursor:pointer;height:2.75cqw}
.controls output{width:5.2cqw;color:#ffdc88;font-weight:bold}
.controls button{background:#ffffff21;border-radius:.9cqw;min-width:6.7cqw;padding:.35cqw .9cqw}
.controls button[aria-pressed=true]{background:#fff;color:#10234b;font-weight:650}
.pulse{animation:light 2.3s linear infinite}@keyframes light{from{stroke-dashoffset:9}to{stroke-dashoffset:-91}}
.reading{font-size:.82em;white-space:pre-line}.reading small{display:block;color:var(--sub);font-size:.91em}
.reading strong{display:block;font-size:2.58em;line-height:1.36;color:var(--accent);margin-bottom:.25em;letter-spacing:-.045em}
nav{display:flex;align-items:center;justify-content:center;font-size:14px;gap:6px;background:#101826;color:#f1f4fb;flex:none;padding:8px 0 calc(8px + env(safe-area-inset-bottom))}
nav button,aside button{border-radius:8px;line-height:1.4;padding:8px 14px}
nav button:enabled:hover,aside button:hover{background:#3b495f}
nav output{min-width:7.1ch;text-align:center;font-variant-numeric:tabular-nums}
aside{position:fixed;right:2%;bottom:82px;width:min(92vw,430px);max-height:65vh;overflow:auto;border-radius:18px;padding:18px 22px;background:#141b2bf5;color:white;box-shadow:0 16px 44px #0003}
aside button{float:right;background:#ffffff15}aside p{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7;margin-top:22px}
@media(max-width:610px){nav{font-size:13px;gap:1px;flex-wrap:wrap}nav button{padding:8px 6px}.controls input{height:3.75cqw}.controls button{font-size:2.1cqw}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.pulse{display:none}}
@page{size:12in 6.75in;margin:0}
@media print{
  *{animation:none!important;transition:none!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  html,body,main,#film{display:block;width:100%;height:auto;margin:0;overflow:visible;aspect-ratio:auto;container-type:normal}
  .page{break-after:page;break-inside:avoid;visibility:visible;position:relative;aspect-ratio:16/9;width:100%}
  .page:last-child{break-after:auto}
  aside,nav,.pulse,.feedback{display:none}
  .answers button[aria-pressed=true]{background:var(--panel);color:var(--text)}
}`


const interactive = `
const pages = Array.from(document.querySelectorAll('.page'))
function fit(page) {
  for (const box of page.querySelectorAll('.fit')) {
    box.style.removeProperty('--size')
    const initial = parseFloat(getComputedStyle(box).getPropertyValue('--size'))
    if (!initial || !box.clientWidth || !box.clientHeight) continue
    const spills = () => box.scrollHeight > box.clientHeight || box.scrollWidth > box.clientWidth
    if (!spills()) continue
    let lo = .35
    let hi = initial
    for(let n=0; n<7; n++){
      const mid = (lo + hi)/2
      box.style.setProperty('--size',mid)
      if(spills()) hi=mid
      else lo=mid
    }
    box.style.setProperty('--size',lo)
  }
}
function fitAll(){pages.forEach(fit)}
function ray(panel){
  const number = Number(panel.querySelector('input').value)
  const glass = panel.querySelector('button[aria-pressed=true]').dataset.index==='1'
  const rad = Math.PI/180
  const a = number * rad
  const b = Math.asin(Math.sin(a)/(glass ? 1.5 : 4/3))
  const display = (b/rad).toFixed(1)+'°'
  const pointX = 270-124*Math.sin(a)
  const pointY = 155-124*Math.cos(a)
  const incident = 'M'+pointX+' '+pointY+' L270 155'
  const outgoing = ' L'+(270+124*Math.sin(b))+' '+(155+124*Math.cos(b))
  panel.querySelector('.material').textContent = glass ? t.glass : t.water
  panel.querySelector('.ray-in').setAttribute('d',incident)
  panel.querySelector('.ray-out').setAttribute('d','M270 155'+outgoing)
  panel.querySelector('.pulse').setAttribute('d',incident+outgoing)
  panel.querySelector('.source-dot').setAttribute('cx',pointX)
  panel.querySelector('.source-dot').setAttribute('cy',pointY)
  panel.querySelector('output').textContent = panel.querySelector('.incoming').textContent = number+'°'
  panel.querySelector('.reading strong').textContent = panel.querySelector('.outgoing').textContent = display
}
for (const panel of document.querySelectorAll('.experiment')){
  panel.querySelector('input').addEventListener('input',()=>ray(panel))
  panel.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
    panel.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
    ray(panel)
  }))
  ray(panel)
}
fitAll()
if (document.fonts) document.fonts.ready.then(fitAll)
window.addEventListener('load',fitAll)
let pending = 0
window.addEventListener('resize',()=>{
  cancelAnimationFrame(pending)
  pending = requestAnimationFrame(fitAll)
})
window.addEventListener('beforeprint',fitAll)
window.addEventListener('afterprint',fitAll)
`

const presenter = `
const statusBar = document.querySelector('nav output')
const prev = document.querySelector('#prev')
const next = document.querySelector('#next')
const memo = document.querySelector('aside')
const toggle = document.querySelector('#memo')
let current = -1
function jump(index) {
  index = Math.max(0,Math.min(index,pages.length-1))
  if (current===index) return
  if (current>=0) pages[current].classList.remove('active')
  current = index
  const el = pages[current]
  el.classList.add('active')
  statusBar.textContent = (current+1)+' / '+pages.length
  prev.disabled = current===0
  next.disabled = current===pages.length-1
  if(memo) memo.querySelector('p').textContent = el.querySelector('template')?.content.textContent || t.empty
  fit(el)
}
function toggleNotes(){
  if (!memo) return
  memo.hidden = !memo.hidden
  toggle.setAttribute('aria-expanded',String(!memo.hidden))
}
const full = document.querySelector('#screen')
async function fullscreen(){
  try {
    if(document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {full.hidden = true}
}
if(!document.fullscreenEnabled) full.hidden = true
document.addEventListener('fullscreenchange',()=>full.textContent=document.fullscreenElement?t.exit:t.full)
prev.onclick = ()=>jump(current-1)
next.onclick = ()=>jump(current+1)
full.onclick = fullscreen
document.querySelector('#print').onclick = ()=>window.print()
if(memo){
  toggle.onclick = toggleNotes
  memo.querySelector('button').onclick = toggleNotes
}
window.addEventListener('keydown',e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input,textarea,select')) return
  if (e.key===' ' && e.target.closest('button')) return
  switch (e.key.toLowerCase()){
    case 'pageup': case 'arrowleft': case 'arrowup':jump(current-1);break
    case 'pagedown': case 'arrowright': case 'arrowdown': case ' ':jump(current+1);break
    case 'home':jump(0);break
    case 'end':jump(pages.length-1);break
    case 'f':fullscreen();break
    case 's':toggleNotes();break
    case 'escape':if(memo && !memo.hidden) toggleNotes();break
    default:return
  }
  e.preventDefault()
})
let start
document.addEventListener('touchstart',e=>{
  start=e.target.closest('button, input, label, aside, nav') || e.touches.length!==1 ? null : e.touches[0]
},{passive:true})
document.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>52 && Math.abs(dx)>1.8*Math.abs(dy))jump(current+(dx<0?1:-1))
  start=null
},{passive:true})
`

function navigation(student,t) {
  const notes = student ? '' : `<button id="memo" title="${t.notes} (S)" aria-controls="notes" aria-expanded="false">${t.notes}</button>`
  const panel = student ? '' : `<aside id="notes" hidden><button>${t.close}</button><strong>${t.thisPage}</strong><p></p></aside>`
  return `<nav aria-label="${t.controls}">
    <button id="prev" aria-keyshortcuts="ArrowLeft">${t.previous}</button><output aria-live="polite"></output><button id="next" aria-keyshortcuts="ArrowRight">${t.next}</button>
    ${notes}
    <button id="screen" title="${t.full} (F)">${t.full}</button><button id="print">${t.print}</button>
  </nav>${panel}`
}

export function makeHtml(deck, options = {}) {
  if (!Array.isArray(deck?.slides) || !deck.slides.length) throw new Error('需要至少一页幻灯片')
  const { preview=false,student=deck.student===true,index=0 } = options
  const selected = Number.isInteger(index) ? Math.min(deck.slides.length-1,Math.max(0,index)) : 0
  const locale = options.lang ?? deck.lang
  const lang = typeof locale==='string' && Object.hasOwn(labels,locale) ? locale : 'zh-CN'
  const t=labels[lang]
  const pages = preview ? page(deck.slides[selected],selected,deck,student,t)
    : deck.slides.map((slide,i)=>page(slide,i,deck,student,t)).join('')
  const feedback = student ? "t.selected+' '+button.querySelector('b').textContent"
    : "button.hasAttribute('data-match') ? t.yes : t.no"
  const { water,glass,full,exit,empty,yes,no }=t
  const scriptText = student ? {water,glass,full,exit,selected:t.selected} : {water,glass,full,exit,empty,yes,no}
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<title>${escape(deck.title || 'Lino PPT')}</title><style>${styles}</style></head>
<body class="${themeName(deck.theme)}${preview?' embed':''}">
<main data-look="${artThemes[themeName(deck.theme)]?.style || ''}"><div id="film">${pages}</div></main>${preview?'':navigation(student,t)}
<script>
const t=${JSON.stringify(scriptText)}
${interactive}
for(const grid of document.querySelectorAll('.answers')){
  grid.querySelectorAll('button').forEach(button=>button.onclick=()=>{
    grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
    grid.nextElementSibling.textContent = ${feedback}
  })
}
${preview?'pages[0].classList.add("active")':presenter+'jump('+selected+')'}
</script></body></html>`
}
