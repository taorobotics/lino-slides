import { frameFonts, styleFrame } from './frame-fonts.js'
import './style.css'
import './api.css'
import { providers, connection, requestChat } from './api.js'
import { composeDeck, slideCounts } from './compose.js'
import './partners.css'
import { watchStrip } from './viewport.js'
import { langs, t, pick, lang } from './i18n'
import { categories, examples, openSample } from './samples'
import {
  artThemes,
  normalize,
  newSlide,
  uid,
  themes,
  layouts,
  issues,
  parseFile,
  parseMarkdown,
  toMarkdown,
  maxFile,
} from '../skills/lino-slides/lib/deck.mjs'
import { makeHtml } from '../skills/lino-slides/lib/html.mjs'
import {
  createElement,
  Play,
  Globe,
  KeyRound,
  Eye,
  EyeOff,
  ArrowRight,
  PanelTop,
  List,
  ListOrdered,
  Columns2,
  Image as ImageIcon,
  ChartColumn,
  Table2,
  CircleHelp,
  Triangle,
  FileUp,
  ChevronDown,
  Check,
  FileText,
  Plus,
  Undo2,
  Redo2,
  ArrowUp,
  ArrowDown,
  Trash2,
  Copy,
  Lock,
  LockOpen,
  Download,
  ImagePlus,
  PanelsTopLeft,
  NotebookPen,
  X,
  Sparkles,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  SquareTerminal,
} from 'lucide'
const $ = (s) => document.querySelector(s)
const app = $('#app'),
  modal = $('#popup')
const esc = (s) =>
  String(s ?? '').replace(
    /[<>&"']/g,
    (x) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[x],
  )
const icon = (n, size = 18) =>
  createElement(n, { width: size, height: size, 'stroke-width': 1.85, 'aria-hidden': true }).outerHTML
const link = (href, html, cls = '') =>
  `<a href="${esc(href)}" class="${cls}" target="_blank" rel="noopener noreferrer">${html}</a>`
const btn = (action, label, ico, cls = '', attrs = '') =>
  `<button type="button" data-do="${action}" class="${cls}" ${attrs}>${ico ? icon(ico) : ''}${label}</button>`
const tool = (act, title, ico, cls = 'icon') =>
  btn(act, '', ico, cls, `title="${t(title)}" aria-label="${t(title)}"`)
const gh = 'https://github.com/taorobotics/lino-slides'
const logo = `<button class="brand" data-do="home"><img width="40" height="40" src="./mark.svg" alt="">Lino PPT</button>`
let undo = [],
  redo = [],
  deck,
  selected = 0,
  engine = 'local',
  category = 'all',
  targetCount = 0,
  input = '',
  saveTimer,
  renderTimer,
  toastTimer,
  aiAbort
const draftKey = 'lino:slides:draft:v1'
const page = () => deck.slides[selected]
let savedIndex = 0
try {
  const stored = JSON.parse(localStorage.getItem(draftKey))
  if (stored) {
    deck = normalize(stored.deck)
    savedIndex = Math.min(deck.slides.length - 1, Math.max(0, stored.index | 0))
    selected = savedIndex
  }
} catch {}
function flash(msg) {
  clearTimeout(toastTimer)
  $('#toast').textContent = msg
  $('#toast').classList.add('on')
  toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 3600)
}
function dialog(content, cls = '') {
  modal.className = cls
  modal.innerHTML = tool('close', 'close', X, 'icon dismiss') + content
  if (!modal.open) modal.showModal()
}
modal.onclose = () => {
  if (modal.open) return
  aiAbort?.abort()
  modal.innerHTML = ''
  if (['#skill', '#api'].includes(location.hash)) history.replaceState(null, '', location.pathname + location.search)
}
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close()
  }
})
function dropdown(name, label, content, cls = '') {
  return `<details class="dropdown ${cls}"><summary aria-label="${esc(t(name))}">${label}${icon(ChevronDown, 15)}</summary><div class="glass">${content}</div></details>`
}
const locale = dropdown(
  'Language',
  icon(Globe, 16) + `<span>${langs[lang]}</span>`,
  Object.entries(langs)
    .map(
      ([key, label]) =>
        `<a lang="${key}" href="?lang=${key}" aria-current="${key === lang}">${label}${lang === key ? icon(Check, 16) : ''}</a>`,
    )
    .join(''),
  'locale',
)
function partner(id, url) {
  return `<a class="offer ${id}" href="${url}" target="_blank" rel="sponsored noopener noreferrer">
    <div class="pitch">
      <span class="lockup"><img src="./partners/${id}-logo.svg" width="22" height="22" alt="">LinoRoute</span>
      <h3>${t(id === 'api' ? 'apiSponsor' : id)}</h3><p>${t(id + 'Pitch')}</p><span class="visit">${t(id + 'CTA')}</span>
    </div>
    <img class="pitch-art" src="./partners/${id}.svg" loading="lazy" alt="">
  </a>`
}
const sponsors = `<aside class="partners" id="sponsors" aria-labelledby="partners-title">
   <h2 id="partners-title">${t('sponsor')}</h2>
   <div class="offers">${partner('api', 'https://linoroute.com/')}${partner('shop', 'https://shop.linoroute.com/')}</div>
 </aside>`
function installPrompt(id, buttonClass) {
  const install =
    pick(
      '请为当前 AI 助手安装 Lino PPT 技能（lino-slides）。',
      '請為目前 AI 助手安裝 Lino PPT 技能（lino-slides）。',
      'Install the Lino PPT Skill (lino-slides) for this assistant.',
      'この AI に Lino PPT スキル（lino-slides）を導入してください。',
    ) +
    '\n' +
    gh +
    '/tree/main/skills/lino-slides\n' +
    pick(
      '保留已有修改，按 SKILL.md 配置依赖，用自带示例生成 PPTX 和互动网页，验证后告诉我结果。',
      '保留既有修改，按 SKILL.md 設定依賴，用範例產生 PPTX 和互動網頁並驗證。',
      'Preserve local edits. Follow SKILL.md, render a sample to PPTX and HTML, and verify the files.',
      '既存の変更を保ち、SKILL.md に従ってサンプルの PPTX と HTML を生成し、結果を確認してください。',
    )
  return `<div class="prompt" id="${id}">${esc(install)}</div>${btn('copy:' + id, t('copy'), Copy, buttonClass)}`
}
function openSkill() {
  const example = pick(
    '用 Lino PPT 把我给的文章做成 5 分钟产品分享，保留引用，逐页写讲稿，交付可编辑 PPTX、离线互动网页和项目文件。',
    '請用 Lino PPT 把文章做成五分鐘的產品介紹，提供逐頁講稿、PPTX、互動網頁和專案檔。',
    'Use Lino PPT to turn my article into a five-minute product talk with notes, PPTX, offline HTML and project files.',
    'Lino PPT で記事を 5 分間の製品紹介にまとめ、ノート付き PPTX、HTML、プロジェクトを作成してください。',
  )
  dialog(
    `<h2>${t('install')}</h2><p>${t('skillInfo')}</p>${installPrompt('installation', 'primary')}<h3>${t('examplePrompt')}</h3><div class="prompt" id="example">${example}</div>${btn('copy:example', t('copy'), Copy, 'soft')}<div class="footlinks"><a href="./lino-slides.zip" download>${t('download')}</a>${link(gh + '/tree/main/skills/lino-slides', 'GitHub')}</div>`,
  )
}
function lengthPicker() {
  return `<div class="length-picker"><label>${t('targetCount')}
    <select id="targetCount">${slideCounts.map(n =>
      `<option value="${n}" ${n === targetCount ? 'selected' : ''}>${n ? n + ' ' + t('slide') : t('autoCount')}</option>`
    ).join('')}</select></label>
    <small role="status" id="batchInfo"></small></div>`
}
function gallery() {
  const filtered = examples.filter(item => category === 'all' || item.category === category)
  $('#total').textContent = t('sampleCount').replace('{n}', filtered.length)
  for (const tab of document.querySelectorAll('.filters button')) {
    tab.setAttribute('aria-pressed', String(tab.dataset.do === 'filter:' + category))
  }
  $('.cards').innerHTML = filtered.map(({ i, title, label, art, style, count, ink, accent, theme }) =>
    `<button data-do="demo:${i}" class="sample">
      <div class="tile ${theme}" data-look="${style || ''}" style="color:#${ink};--tile-accent:#${accent}">
        <img alt="" src="./${art}.svg">
        <span>${esc(title)}</span>
      </div>
      <div class="detail"><strong>${esc(label)}</strong><small>${count} ${t('slide')}</small></div>
    </button>`).join('')
}
function home() {
  watchStrip(null)
  const lead = examples[0]
  const gap = lang === 'en' ? ' ' : ''
  document.title = lang === 'zh-CN' ? 'Lino PPT - 免费在线 PPT 制作工具' : 'Lino PPT · ' + t('head') + gap + t('headline')
  document.body.className = ''
  app.innerHTML = `<header class="header"><div class="shell topbar">${logo}<nav><a href="#examples">${t('templates')}</a>${btn('skill', 'AI Skill', SquareTerminal)}<a href="#sponsors">${t('sponsor')}</a>${link('https://quizwink.com/?lang=' + lang, t('site'))}</nav><div class="right">${locale}${link(gh, '<img width="23" height="23" alt="GitHub" src="./github.svg">', 'git')}${apiButton()}${btn('resume', deck ? t('resume') : t('studio'), PanelsTopLeft, 'dark')}</div></div></header>
  <main><section class="mast"><div class="shell hero"><div class="editorStart">
  <h1>${t('head')}${gap}<br><span>${t('headline')}<svg viewBox="0 0 320 18" preserveAspectRatio="none"><path d="M4 15Q123 -3 306 8Q213 8 174 16" stroke="#a996ff" fill="none" stroke-linecap="round" stroke-width="5"/></svg></span></h1>
  <p class="lead">${t('lead')}</p>
  <div class="composer"><textarea maxlength="120000" spellcheck="false" id="raw" aria-label="Markdown" placeholder="${t(engine === 'ai' ? 'aiPlaceholder' : 'placeholder')}">${esc(input)}</textarea><div class="row">
  ${dropdown(engine, `<span id="engine">${icon(engine === 'ai' ? Sparkles : FileText, 16)}${t(engine)}</span>`, ['local', 'ai'].map((k) => btn('engine:' + k, t(k), k === 'local' ? FileText : Sparkles, '', 'aria-pressed="' + (engine === k) + '"')).join(''), 'engine')}
  ${btn('import', t('import'), FileUp, 'plain', 'title="Markdown · TXT · DOCX · JSON"')}
  ${btn('create', t('generate'), Sparkles, 'primary go')}</div>
  ${engine === 'ai' ? lengthPicker() : ''}</div>
  <section class="skill-install" aria-labelledby="install-title">
    <h2 id="install-title">${icon(SquareTerminal)}${t('install')}</h2>
    <span class="subline">${icon(ShieldCheck, 15)}${engine === 'ai' && settings ? esc(new URL(settings.url).host) : t(engine === 'ai' ? 'aiPrivacy' : 'privacy')}</span>
    ${installPrompt('inline-installation', 'soft')}
  </section></div>
  <div class="showroom"><button data-do="demo:${lead.i}" class="stack" title="${t('try')}"><span class="face"><span class="kicker"><i></i>2026　/　2027</span><strong>${esc(lead.title)}</strong><small>01　/　${lead.count}</small></span></button>
  <div class="showbar">${btn('demo:' + lead.i, t('try'), Play, 'try')}<i></i>${lead.label}　·　${lead.count} ${t('slide')}</div></div>
  </div></section>
  <section class="shell below" id="examples"><div class="sectionbar"><h2>${t('example')}</h2><small id="total" role="status"></small></div>
  <div class="filters" role="group" aria-label="${t('byUse')}">${Object.entries(categories)
    .map(([key, label]) => btn('filter:' + key, label, null, '', 'aria-controls="gallery"')).join('')}</div>
  <div class="cards" id="gallery"></div>
  ${sponsors}
  <footer>${link('https://quizwink.com/', 'Quizwink')} · Lino PPT　 ${link(gh, 'GitHub')} ${btn('skill', t('install'), SquareTerminal)}</footer></section></main>`
  gallery()
  $('#raw').oninput = (e) => (input = e.target.value)
  if (engine === 'ai') {
    const select = $('#targetCount')
    select.onchange = () => {
      targetCount = Number(select.value)
      $('#batchInfo').textContent = targetCount > 10
        ? t('batchInfo').replace('{n}', Math.ceil(targetCount / 10) + 1) : ''
    }
    select.onchange()
  }
}
function allowReplace() {
  return !deck || confirm(t('reset'))
}
function load(d, i = 0) {
  clearTimeout(saveTimer)
  clearTimeout(renderTimer)
  undo = []
  redo = []
  deck = normalize(d)
  selected = i
  studio()
  persist()
}
function persist() {
  clearTimeout(saveTimer)
  if (!deck) return
  try {
    localStorage.setItem(draftKey, JSON.stringify({ deck, index: selected }))
    if ($('#state')) {
      $('#state').classList.remove('error')
      $('#state').textContent = t('localSaved')
    }
  } catch {
    if ($('#state')) {
      $('#state').classList.add('error')
      $('#state').textContent = t('saveFail')
    }
  }
}
let editGroup = ''
function remember(group = '') {
  if (!group || group !== editGroup) {
    undo.push({ deck: structuredClone(deck), selected })
    if (undo.length > 30) undo.shift()
  }
  editGroup = group
  redo = []
  if ($('#undo')) {
    $('#undo').disabled = false
    $('#redo').disabled = true
  }
}
function step(before, after) {
  if (!before.length) return
  after.push({ deck, selected })
  const prev = before.pop()
  deck = prev.deck
  selected = prev.selected
  studio()
  persist()
}
function thumb(p, i) {
  return `<button data-do="select:${i}" class="thumb ${i === selected ? 'active' : ''}"><small>${String(i + 1).padStart(2, '0')}</small><span><b>${esc(p.title || t('new'))}</b><em>${t(p.layout)} ${p.locked ? icon(Lock, 13) : ''}</em></span></button>`
}
const layoutIcons = {
  cover: PanelTop,
  bullets: List,
  steps: ListOrdered,
  compare: Columns2,
  image: ImageIcon,
  chart: ChartColumn,
  table: Table2,
  quiz: CircleHelp,
  optics: Triangle,
}
function options(list, key, name) {
  return dropdown(
    name,
    `<span>${t(key)}</span>`,
    list
      .map((k) => {
        const mark = name === 'theme' ? `<i class="swatch ${k}" style="background:#${artThemes[k]?.accent || (k === 'iris' ? '5945DA' : '0C2140')}"></i>` : icon(layoutIcons[k], 17)
        const label = `${mark}<span>${t(k)}</span>${k === key ? icon(Check, 16) : ''}`
        return btn(name + ':' + k, label, null, '', 'aria-pressed="' + (key === k) + '"')
      })
      .join(''),
    'select',
  )
}
function studio() {
  const strip = $('.thumbs')
  const lastStrip = strip && { left: strip.scrollLeft, top: strip.scrollTop }
  clearTimeout(renderTimer)
  editGroup = ''
  const p = page(),
    locked = p.locked ? ' disabled' : ''
  if (!document.body.classList.contains('working')) window.scrollTo(0, 0)
  document.body.className = 'working'
  document.title = deck.title + ' · Lino PPT'
  app.innerHTML = `<header class="studiohead">${tool('home', 'back', ChevronLeft)}${logo}<input id="projectTitle" maxlength="100" aria-label="${t('title')}" value="${esc(deck.title)}"><span id="state" role="status"></span>
 ${btn('undo', '', Undo2, 'icon', `id="undo" aria-label="${t('undo')}" ${undo.length ? '' : 'disabled'}`)}${btn('redo', '', Redo2, 'icon', `id="redo" aria-label="${t('redo')}" ${redo.length ? '' : 'disabled'}`)}
 ${btn('play', t('play'), Play, 'soft')}${dropdown(
   'export',
   icon(Download, 16) + t('export'),
   [
     ['ppt', 'PowerPoint · PPTX'],
     ['html', t('speaker') + ' · HTML'],
     ['pdf', t('pdf')],
     ['png', 'PNG · ' + (selected + 1)],
     ['studentPpt', t('student') + ' · PPTX'],
     ['studentHtml', t('student') + ' · HTML'],
     ['json', t('save') + ' · JSON'],
     ['md', 'Markdown'],
   ]
     .map(([k, v]) => btn('export:' + k, v))
     .join(''),
   'downloads',
 )}</header>
 <div class="studio"><aside class="rail"><div class="railtools">${btn('add', t('add'), Plus, 'soft', 'id="add"')}</div><div class="thumbs">${deck.slides.map(thumb).join('')}</div></aside>
 <section class="work"><div class="toolbar">${options(themes, deck.theme, 'theme')}<div class="pager">${tool('prev', 'prev', ChevronLeft)}
    <form id="jump"><input id="pageNo" type="text" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="${t('jump')}" title="${t('jump')}" value="${selected + 1}"> / ${deck.slides.length}</form>
    ${tool('next', 'next', ChevronRight)}</div>${tool('lock', p.locked ? 'unlock' : 'lock', p.locked ? Lock : LockOpen)}</div>
 <div class="canvas"><iframe sandbox="allow-scripts" id="frame" title="${esc(t('play'))}"></iframe></div>
 <div class="status" id="warning"></div>
 <div class="notebox"><span>${icon(NotebookPen, 16)}${t('notes')}</span><textarea id="notes" rows="3" maxlength="12000" ${locked} placeholder="${t('notesHelp')}">${esc(p.notes)}</textarea></div></section>
 <aside class="inspector"><div class="tools"><strong>${t('edit')}</strong>${tool('up', 'moveup', ArrowUp)}${tool('down', 'movedown', ArrowDown)}${tool('duplicate', 'duplicate', Copy)}${tool('remove', 'remove', Trash2)}</div>
 <fieldset ${locked}><div class="field">${t('layout')}${options(layouts, p.layout, 'layout')}</div>
 <label>${t('title')}<textarea id="title" maxlength="500" rows="2">${esc(p.title)}</textarea></label>
 <label>${t('body')}<textarea id="body" maxlength="5000" rows="8">${esc(p.body)}</textarea></label>
 <div class="tip">${t(['chart', 'quiz', 'table'].includes(p.layout) ? p.layout + 'Help' : 'bodyHelp')}</div>
 ${btn('photo', t('pic'), ImagePlus, 'soft')}${btn('rewrite', t('rewrite'), Sparkles, 'secondary')}</fieldset></aside></div>`
  watchStrip($('.thumbs'), lastStrip)
  const pageNo = $('#pageNo')
  pageNo.onfocus = () => pageNo.select()
  pageNo.onblur = () => { pageNo.value = selected + 1 }
  $('#jump').onsubmit = e => {
    e.preventDefault()
    const n = Number(pageNo.value)
    if (Number.isInteger(n) && n >= 1 && n <= deck.slides.length) exec('select:' + (n - 1))
    else pageNo.select()
  }
  $('[data-do="prev"]').disabled = selected === 0
  $('[data-do="next"]').disabled = selected === deck.slides.length - 1
  $('.thumb.active').setAttribute('aria-current', 'page')
  for (const field of ['projectTitle', 'title', 'body', 'notes']) {
    $('#' + field).oninput = (e) => {
      remember(field)
      if (field === 'projectTitle') {
        deck.title = e.target.value
        document.title = deck.title + ' · Lino PPT'
      } else {
        p[field] = e.target.value
        $('.thumb.active b').textContent = p.title || t('new')
      }
      clearTimeout(saveTimer)
      saveTimer = setTimeout(persist, 400)
      if (field !== 'notes') {
        clearTimeout(renderTimer)
        renderTimer = setTimeout(preview, 220)
      }
    }
  }
  preview()
}
async function preview() {
  const frame = $('#frame')
  if (!frame) return
  const alert = issues(deck).find((x) => x.i === selected)
  $('#warning').textContent = alert ? t(alert.key) : ''
  const p = page()
  const css = await frameFonts()
  if (!frame.isConnected) return
  frame.srcdoc = styleFrame(
    makeHtml(
      alert?.error
        ? { ...deck, slides: deck.slides.map((x) => (x === p ? { ...p, layout: 'bullets' } : x)) }
        : deck,
      { preview: true, index: selected, lang },
    ),
    css,
  )
}

async function importFile(file) {
  if (!file) return
  if (file.size > maxFile) return flash(t('large'))
  const asSource = engine === 'ai' && !/\.json$/i.test(file.name)
  const raw = $('#raw')
  if (asSource ? input.trim() && !confirm(t('replaceSource')) : !allowReplace()) return
  try {
    let content
    if (/\.docx$/i.test(file.name)) {
      const { default: JSZip } = await import('jszip')
      const zip = await JSZip.loadAsync(await file.arrayBuffer())
      const doc = zip.file('word/document.xml')
      if (!doc || doc._data.uncompressedSize > maxFile) throw Error('DOCX')
      const xml = new DOMParser().parseFromString(await doc.async('string'), 'application/xml')
      const ns = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
      content = [...xml.getElementsByTagNameNS(ns, 'p')]
        .map((p) => {
          const style = p.getElementsByTagNameNS(ns, 'pStyle')[0]?.getAttributeNS(ns, 'val') || ''
          const line = [...p.getElementsByTagNameNS(ns, 't')]
            .map((x) => x.textContent)
            .join('')
            .trim()
          return (
            (line && /^(Heading[1-3]|标题[1-3]|Title)$/i.test(style)
              ? /^Title$/i.test(style)
                ? '# '
                : '## '
              : '') + line
          )
        })
        .join('\n')
    } else content = await file.text()
    if (asSource) {
      if (!raw?.isConnected) return
      if (content.length > raw.maxLength) return flash(t('large'))
      raw.value = input = content
      raw.focus()
      return
    }
    const d = parseFile(content, file.name, 'iris')
    load(d)
  } catch {
    flash(t('bad'))
  }
}
function download(blob, ext) {
  const a = document.createElement('a')
  const uri = URL.createObjectURL(blob)
  a.href = uri
  a.download =
    (deck.title
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' ')
      .trim()
      .slice(0, 90) || 'Slides') + ext
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(uri), 30000)
}
function valid() {
  const fail = issues(deck).find((x) => x.error)
  if (!fail) return true
  selected = fail.i
  studio()
  flash(t(fail.key))
  return false
}
async function pngPage() {
  const { toPng } = await import('html-to-image')
  const frame = document.createElement('iframe')
  frame.style.cssText = 'position:fixed;left:-2100px;top:0;width:1600px;height:900px;border:0'
  frame.title = 'PNG'
  frame.tabIndex = -1
  // This isolated frame runs only our bundled renderer, with all source values escaped.
  const css = await frameFonts()
  frame.srcdoc = styleFrame(makeHtml(deck, { lang, index: selected, preview: true }), css)
  const ready = new Promise((r) => (frame.onload = r))
  document.body.append(frame)
  try {
    await ready
    const doc = frame.contentDocument
    await doc.fonts.ready
    await Promise.all(Array.from(doc.images, (img) => img.decode()))
    await new Promise((r) => setTimeout(r, 220))
    const uri = await toPng(doc.body, {
      width: 1600,
      height: 900,
      pixelRatio: 1.2,
      fontEmbedCSS: css,
      skipFonts: !css,
      filter: (n) => n.tagName !== 'SCRIPT',
    })
    download(await (await fetch(uri)).blob(), '-' + (selected + 1) + '.png')
  } finally {
    frame.remove()
  }
}
async function output(kind) {
  if (!['md', 'json'].includes(kind) && !valid()) return
  const cleanDeck = normalize(deck),
    student = kind.startsWith('student')
  if (kind === 'json' || kind === 'md') {
    const text = kind === 'md' ? toMarkdown(cleanDeck) : JSON.stringify(cleanDeck, null, 2)
    return download(new Blob([text], { type: 'text/plain;charset=utf-8' }), '.' + kind)
  }
  if (kind === 'png') return pngPage()
  if (kind === 'html' || kind === 'studentHtml') {
    return download(
      new Blob([makeHtml(cleanDeck, { student, lang })], { type: 'text/html;charset=utf-8' }),
      student ? '-student.html' : '.html',
    )
  }
  if (kind === 'ppt' || kind === 'studentPpt') {
    const { makePptx } = await import('../skills/lino-slides/lib/pptx.mjs')
    const data = await makePptx({ ...cleanDeck, student, lang })
    return download(
      new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' }),
      student ? '-student.pptx' : '.pptx',
    )
  }
  dialog(
    '<iframe id="show" sandbox="allow-scripts allow-modals" allowfullscreen title="Lino PPT"></iframe>',
    'show',
  )
  const view = $('#show')
  const css = await frameFonts()
  if (!view.isConnected) return
  view.srcdoc = styleFrame(makeHtml(cleanDeck, { lang, index: selected }), css).replace(
    '</body>',
    `<script>addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage('close-lino','*')});${kind === 'pdf' ? "addEventListener('load',()=>setTimeout(()=>print(),350))" : ''}</script></body>`,
  )
  view.focus()
}
window.addEventListener('message', (e) => {
  if (modal.open && e.source === $('#show')?.contentWindow && e.data === 'close-lino') modal.close()
})
let settings
function apiButton() {
  const label = t(settings ? 'configured' : 'api')
  return btn('api', `<span>${label}</span>`, settings ? Check : KeyRound,
    'api-button soft' + (settings ? ' ready' : ''), `aria-label="${label}" title="${label}"`)
}
function apiSettings(rewriteText) {
  aiAbort?.abort()
  dialog(`<h2>${icon(KeyRound, 22)}${t('apiTitle')}</h2><p>${t('apiInfo')}</p>
    <form id="apiForm" autocomplete="off">
      <label>${t('provider')}<select id="provider">${providers.map(([id, label]) =>
        `<option value="${id}">${label}</option>`).join('')}</select></label>
      <p class="api-tip" id="providerNote"></p>
      <label>${t('address')}<input type="url" id="endpoint" required spellcheck="false" placeholder="https://api.example.com/v1"></label>
      <label>${t('model')}<input id="model" required spellcheck="false" placeholder="model-id"></label>
      <div class="key-label"><label for="secret">API Key</label><a id="keyLink" target="_blank" rel="noopener noreferrer">${t('keyLink')}${icon(ArrowRight, 15)}</a></div>
      <div class="secret"><input id="secret" type="password" spellcheck="false" autocomplete="off">
        ${tool('toggle-key', 'showKey', Eye)}</div>
      <p class="memory">${icon(ShieldCheck, 16)}${t('apiMemory')}</p>
      <p id="aiMessage" role="status"></p>
      <div class="api-actions">${settings ? btn('clear-api', t('apiClear')) : ''}
        <button type="submit" class="primary">${icon(Check)}${t('apiSave')}</button>
      </div>
    </form>`, 'api-dialog')
  const provider = $('#provider'), endpoint = $('#endpoint'), model = $('#model'), key = $('#secret')
  const note = $('#providerNote'), keyLink = $('#keyLink'), toggle = $('[data-do="toggle-key"]')
  const reveal = (show) => {
    key.type = show ? 'text' : 'password'
    toggle.title = t(show ? 'hideKey' : 'showKey')
    toggle.setAttribute('aria-label', toggle.title)
    toggle.innerHTML = icon(show ? EyeOff : Eye)
  }
  function forgetKey() {
    key.value = ''
    reveal(false)
    $('#aiMessage').textContent = ''
  }
  function choose() {
    const [id, , base, preset, help] = providers[provider.selectedIndex]
    endpoint.value = base
    endpoint.readOnly = !!base
    model.value = preset
    key.required = !!base
    key.placeholder = t(base ? 'pasteKey' : 'optionalKey')
    keyLink.hidden = !help
    if (help) keyLink.href = help
    else keyLink.removeAttribute('href')
    note.textContent = id === 'LinoRoute' ? t('apiRoute') : !base ? t('apiHint') : ''
    forgetKey()
  }
  provider.value = settings?.id || 'LinoRoute'
  choose()
  if (settings) {
    endpoint.value = settings.base
    model.value = settings.name
    key.value = settings.key
  }
  toggle.onclick = () => reveal(key.type === 'password')
  provider.onchange = choose
  endpoint.oninput = forgetKey
  $('#apiForm').onsubmit = (e) => {
    e.preventDefault()
    try {
      settings = connection(provider.value, endpoint.value.trim(), model.value.trim(), key.value.trim())
    } catch (error) {
      $('#aiMessage').textContent = t(error.message === 'key' || error.message === 'fields' ? 'apiFields' : 'apiInvalid')
      return
    }
    key.value = ''
    if (rewriteText !== undefined) return rewriteForm(rewriteText)
    modal.close()
    if ($('#raw')) home()
    flash(t(engine === 'ai' ? 'apiSavedAI' : 'apiSaved'))
  }
}
function apiTarget() {
  return `<p class="api-target">${t('apiTarget')} <strong>${esc(new URL(settings.url).host)}</strong> · ${esc(settings.name)}</p>`
}
function rewriteForm(value = '') {
  if (!settings) return apiSettings(value)
  const hint = pick(
    '例如，把语气改得更简洁',
    '例如，讓語氣更簡潔',
    'e.g. Make this slide more concise',
    '例文を短くしてください',
  )
  dialog(`<h2>${t('rewrite')}</h2>${apiTarget()}
    <form id="aiForm">
      <label>${t('rewriteHint')}<textarea id="instructions" rows="4" required placeholder="${hint}">${esc(value)}</textarea></label>
      <p id="aiMessage" role="status"></p>
      <div class="api-actions">${btn('api', t('api'), KeyRound)}
        <button class="primary" type="submit">${icon(Sparkles)}${t('rewrite')}</button>
      </div>
    </form>`)
  $('#instructions').focus()
  $('#aiForm').onsubmit = (e) => {
    e.preventDefault()
    if ($('#instructions').value.trim()) generateAI(true)
  }
}
async function generateAI(rewrite = false) {
  if (!rewrite) {
    if (!allowReplace()) return
    dialog(`<h2>${t('ai')}</h2>${apiTarget()}<p id="aiMessage" role="status"></p>
      <div class="api-actions" hidden>${btn('api', t('api'), KeyRound)}${btn('create', t('generate'), Sparkles, 'primary')}</div>`)
  }
  const status = $('#aiMessage')
  const actions = $('.api-actions')
  status.textContent = t('working')
  status.classList.add('generating')
  actions.hidden = true
  if (rewrite) $('#instructions').readOnly = true
  const cancel = new AbortController()
  aiAbort = cancel
  const ask = async (system, user) => {
    if (!modal.open || !status.isConnected || cancel.signal.aborted) throw Error()
    const timeout = setTimeout(() => cancel.abort(), 90000)
    try {
      return await requestChat(settings, [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ], cancel.signal)
    } finally {
      clearTimeout(timeout)
    }
  }
  const progress = (done, total) => {
    if (total <= 10) return
    status.textContent = done
      ? t('written') + ' ' + done + ' / ' + total + ' ' + t('slide')
      : t('planning')
  }
  try {
    if (rewrite) {
      const instruction = 'Rewrite one slide in the input language. Keep only supplied facts. Never invent numbers. ' +
        'Return one ## Markdown slide with 2-4 short lines and > speaker notes, no code fences or HTML. ' +
        'For steps, comparisons or charts you may use ## [steps], ## [compare] or ## [chart] (label|number).'
      const raw = await ask(instruction, [$('#instructions').value, page().title, page().body, page().notes].join('\n'))
      if (!modal.open || !status.isConnected || cancel.signal.aborted) return
      const doc = parseMarkdown(raw.trim().replace(/^```(?:markdown|md)?\s*|\s*```$/gi, ''), deck.theme)
      if (doc.slides.length !== 1 || page().locked || issues(doc).some(issue => issue.error)) throw Error('format')
      remember()
      const p = page(), updated = doc.slides[0]
      Object.assign(p, {
        title: updated.title, body: updated.body, notes: updated.notes,
        layout: p.layout === 'cover' ? 'cover' : p.image ? 'image' : updated.layout,
      })
      studio()
      persist()
    } else {
      const doc = await composeDeck({ input, count: targetCount, theme: deck?.theme, ask, progress })
      if (!modal.open || !status.isConnected || cancel.signal.aborted) return
      load(doc)
    }
    modal.close()
  } catch (error) {
    if (!status.isConnected) return
    const problem = {format:'formatError', 401:'apiAuth', 403:'apiAuth', 404:'apiModel', 429:'apiLimit'}
    status.classList.remove('generating')
    status.textContent = t(problem[error.message] || 'error') +
      (!rewrite && targetCount > 10 ? ' ' + t('restartInfo') : '')
    actions.hidden = false
    if (rewrite) $('#instructions').readOnly = false
  } finally {
    if (aiAbort === cancel) aiAbort = undefined
  }
}
async function exec(action) {
  const [a, v] = action.split(':')
  if (a === 'toggle-key') return
  if (a === 'close') {
    modal.close()
    return
  }
  if (a === 'api') return apiSettings($('#instructions')?.value)
  if (a === 'clear-api') {
    settings = undefined
    modal.close()
    if ($('#raw')) home()
    return flash(t('apiCleared'))
  }
  if (a === 'skill') {
    openSkill()
    return
  }
  if (a === 'copy') {
    const el = $('#' + v)
    const button = el.nextElementSibling
    button.setAttribute('aria-live', 'polite')
    button.disabled = true
    return Promise.resolve()
      .then(() => navigator.clipboard.writeText(el.textContent))
      .then(() => {
        button.innerHTML = icon(Check) + t('copied')
        setTimeout(() => {
          button.innerHTML = icon(Copy) + t('copy')
          button.disabled = false
        }, 1600)
      })
      .catch(() => {
        button.disabled = false
        const r = document.createRange()
        r.selectNodeContents(el)
        getSelection().removeAllRanges()
        getSelection().addRange(r)
        button.textContent = pick(
          '已选中，请手动复制',
          '已選取，請手動複製',
          'Selected. Copy manually.',
          '選択済み。手動でコピーしてください',
        )
      })
    return
  }
  if (a === 'home') {
    persist()
    home()
    window.scrollTo(0, 0)
    return
  }
  if (a === 'resume') {
    if (!deck) return exec('demo:0')
    else {
      studio()
      persist()
    }
    return
  }
  if (a === 'import') return $('#file').click()
  if (a === 'engine') {
    engine = v
    home()
    $('#raw').focus()
    return
  }
  if (a === 'create') {
    if (engine === 'ai' && !settings) return apiSettings()
    if (!input.trim()) {
      $('#raw').focus()
      return flash(t('empty'))
    }
    if (engine === 'ai') return generateAI()
    if (allowReplace()) load(parseMarkdown(input))
    return
  }
  if (a === 'filter') {
    category = v
    gallery()
    return
  }
  if (a === 'demo') {
    if (!allowReplace()) return
    const origin = $('#raw')
    const doc = await openSample(Number(v))
    if (origin?.isConnected && !modal.open) load(doc)
    return
  }
  if (!deck) return
  if (a === 'play' || a === 'export') return output(a === 'play' ? 'play' : v)
  if (a === 'undo') return step(undo, redo)
  if (a === 'redo') return step(redo, undo)
  const p = page(),
    arr = deck.slides
  if (p.locked && ['layout', 'photo', 'remove', 'rewrite', 'up', 'down'].includes(a))
    return flash(t('unlock'))
  if (a === 'photo') return $('#picture').click()
  if (a === 'rewrite') return rewriteForm()
  if (a === 'select' || a === 'prev' || a === 'next') {
    selected = Math.max(0, Math.min(arr.length - 1, a === 'select' ? +v : selected + (a === 'prev' ? -1 : 1)))
  } else {
    if (['add', 'duplicate'].includes(a) && arr.length >= 100) return flash(t('atCapacity'))
    if (a === 'remove' && arr.length === 1) return flash(t('add'))
    if ((a === 'up' && selected === 0) || (a === 'down' && selected === arr.length - 1)) return
    remember()
    if (a === 'add') arr.splice(++selected, 0, newSlide(t('new')))
    if (a === 'duplicate') arr.splice(++selected, 0, { ...p, id: uid(), locked: false })
    if (a === 'remove') {
      arr.splice(selected, 1)
      selected = Math.min(selected, arr.length - 1)
    }
    if (a === 'up' || a === 'down') {
      arr.splice(selected, 1)
      selected += a === 'up' ? -1 : 1
      arr.splice(selected, 0, p)
    }
    if (a === 'lock') p.locked = !p.locked
    if (a === 'theme') deck.theme = v
    if (a === 'layout') p.layout = v
  }
  studio()
  persist()
}
document.addEventListener('click', async (e) => {
  const control = e.target.closest('[data-do]')
  document.querySelectorAll('details[open]').forEach((d) => {
    if (control || !d.contains(e.target)) d.open = false
  })
  if (!control) return
  try {
    await exec(control.dataset.do)
  } catch (err) {
    console.error(err.name)
    flash(t('bad'))
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape')
    document.querySelectorAll('details[open]').forEach((d) => {
      d.open = false
      d.querySelector('summary').focus({ preventScroll: true })
    })
  if (
    !document.body.classList.contains('working') ||
    modal.open ||
    e.target.closest('input,textarea,summary,button')
  )
    return
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    exec(e.key === 'ArrowLeft' ? 'prev' : 'next')
  }
})
$('#file').onchange = (e) => {
  importFile(e.target.files[0])
  e.target.value = ''
}
$('#picture').onchange = async (e) => {
  const f = e.target.files[0],
    target = page()
  e.target.value = ''
  if (!f || target.locked) return
  if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 6 * 1024 * 1024)
    return flash(t('bad') + ' · PNG/JPEG ≤6 MB')
  try {
    const image = await new Promise((ok, fail) => {
      const r = new FileReader()
      r.onload = () => ok(r.result)
      r.onerror = fail
      r.readAsDataURL(f)
    })
    const img = new Image()
    img.src = image
    await img.decode()
    if (target !== page() || target.locked) return
    if (
      deck.slides.reduce((n, p) => n + (p === target ? 0 : p.image?.length || 0), image.length + (deck.coverArt?.data.length || 0)) >
      22 * 1024 * 1024
    )
      return flash(t('large'))
    remember()
    target.image = image
    target.layout = 'image'
    studio()
    persist()
  } catch {
    flash(t('bad'))
  }
}
window.addEventListener('pagehide', () => {
  if (document.body.classList.contains('working')) persist()
})
function openSection() {
  if (location.hash === '#skill') openSkill()
  if (location.hash === '#api') apiSettings()
}
home()
openSection()
window.addEventListener('hashchange', openSection)
