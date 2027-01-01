import PptxGenJS from 'pptxgenjs'
import { quizOrder } from './quiz.mjs'
import { artThemes, coverImage, themeName } from './deck.mjs'

const W = 13 + 1 / 3, H = 7.5, X = 0.68, WIDTH = W - 2 * X
const locales = {
  'zh-CN': { font: 'Microsoft YaHei', language: 'zh-CN', air: '空气', water: '水', glass: '玻璃', answer: '正确答案', series: '数值' },
  'zh-Hant': { font: 'Microsoft JhengHei', language: 'zh-TW', air: '空氣', water: '水', glass: '玻璃', answer: '正確答案', series: '數值' },
  en: { font: 'Calibri', language: 'en-US', air: 'Air', water: 'Water', glass: 'Glass', answer: 'Correct answer', series: 'Value' },
  ja: { font: 'Yu Gothic', language: 'ja-JP', air: '空気', water: '水', glass: 'ガラス', answer: '正解', series: '数値' },
}
const palettes = {
  ...artThemes,
  iris: {
    bg: 'F8F8FF', paper: 'FFFFFF', ink: '171936', accent: '5945DA', sub: '535873',
    tint: 'E9E6FF', line: 'D6D6EF', secondary: '9387F4', onAccent: 'FFFFFF',
    water: 'D9F2FE', ray: '0E7193', glow: 'FFC44C',
  },
  ocean: {
    bg: '0C2140', paper: '142F51', ink: 'FFFFFF', accent: '62E4CF', sub: 'BED0DF',
    tint: '193F5D', line: '325174', secondary: '48A7CB', onAccent: '082A38',
    water: '114765', ray: '9EE5FF', glow: 'FFD269',
  },
}

const clean = s => String(s ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, '')
const digits = n => String(n).padStart(2, '0')
const units = s => Array.from(s).reduce((n, ch) => n + (/\s/.test(ch) ? .36 : /[\x20-\x7e]/.test(ch) ? .62 : 1), 0)

// Measure in ems. Leave room for CJK punctuation, WPS line spacing and fallback fonts.
// Keep the entire text in native text boxes so edits remain possible after download.
function sizeFor(text, w, h, maxSize) {
  const lengths = text.split('\n').map(units)
  // Avoid wrapping one or two punctuation marks to a line on their own.
  const oneLineSize = Math.floor(w * 68 / lengths[0])
  if (lengths.length === 1 && oneLineSize > maxSize * .84) maxSize = Math.min(maxSize, oneLineSize)
  for (let pt = maxSize; pt > 9; pt--) {
    const lines = lengths.reduce((n, len) => n + Math.max(1, Math.ceil(len * pt / (w * 68))), 0)
    if (lines * pt * 1.48 <= h * 72) return pt
  }
  return 9
}

function drawing(slide, colors, locale) {
  const serif = { 'zh-CN':'SimSun', 'zh-TW':'PMingLiU', 'en-US':'Georgia', 'ja-JP':'Yu Mincho' }
  const text = (value, x, y, w, h, size, opts = {}) => {
    if (!value) return
    const bookTitle = opts.objectName === 'Title' && colors.style === 'folio'
    slide.addText(value, {
      x, y, w, h, fontSize: sizeFor(value, w, h, size), fontFace: bookTitle ? serif[locale.language] : locale.font,
      lang: locale.language, color: colors.ink, align: 'left', valign: 'middle',
      margin: 0, paraSpaceBefore: 0, paraSpaceAfter: 0, wrap: true, fit: 'shrink',
      ...opts,
    })
  }
  const shape = (kind, x, y, w, h, color, extra = {}) =>
    slide.addShape(kind, { x, y, w, h, fill: { color }, line: { type: 'none' }, ...extra })
  const rect = (x, y, w, h, color) => shape('rect', x, y, w, h, color)
  const disc = (cx, cy, diameter, color) =>
    shape('ellipse', cx - diameter / 2, cy - diameter / 2, diameter, diameter, color)
  const line = (x, y, w, h, color, width = 1, dashType = 'solid') =>
    slide.addShape('line', { x, y, w, h, line: { color, width, dashType } })
  return { text, shape, rect, disc, line, c: colors, slide, locale }
}

function illustratedCover({ c, text, rect }, title, body) {
  const x = W * .06, w = W * .39
  // The illustration owns the right side. Reserve separate, editable text boxes on the left.
  const length = units(title)
  const short = length <= 8 && !title.includes('\n')
  const size = short ? Math.min(59, Math.floor(w * 66 / length)) : 59
  const height = short ? 1.25 : Math.min(3.1, Math.ceil(length / 6) * 1.25)
  const bottom = !body ? (H + height) / 2 : units(body) > 65 ? 3.5 : 4.15
  const y = Math.max(1.05, bottom - height)
  if (c.style === 'signal') {
    for (let k=0; k<3; k++) rect(x + k*.26, y - .45, .18, .18, c.accent)
  } else if (c.style === 'folio' || c.style === 'stage') {
    rect(x, y - .45, 1.42, .036, c.accent)
  } else {
    rect(x, y - .45, .8, .08, c.accent)
    rect(x + .94, y - .45, .8, .08, c.secondary)
  }
  text(title, x, y, w, bottom-y, size, { bold:true, valign:'bottom', objectName:'Title' })
  text(body, x, bottom+.26, w, H-bottom-.97, 21, { color:c.sub, valign:'top', objectName:'Subtitle' })
}

function cover({ c, text, disc, line }, title, body) {
  const cx = 10.25, cy = 3.63
  disc(cx, cy, 5.18, c.tint)
  disc(cx, cy, 4.21, c.secondary)
  disc(cx, cy, 3.45, c.accent)
  disc(cx - .30, cy + .29, 2.38, c.bg)
  disc(cx - .48, cy + .46, 1.30, c.ink)
  disc(cx + 1.66, cy - 1.60, .83, c.glow)
  disc(cx - 2.03, cy + 1.69, .39, c.accent)
  const n = units(body)
  const titleH = !body ? 4.4 : n > 78 ? 2.3 : 3.15
  const bottom = !body ? 5.8 : n > 78 ? 3.28 : 4.16
  line(X, bottom - titleH - .20, .94, 0, c.accent, 5)
  const splitAt = title.search(/[，。？！,!?]/) + 1
  if (splitAt > 0 && units(title) > 9 && !title.includes('\n') &&
      Math.max(units(title.slice(0, splitAt)), units(title.slice(splitAt))) <= 9) {
    title = title.slice(0, splitAt) + '\n' + title.slice(splitAt).trimStart()
  }
  text(title, X, bottom - titleH, 6.7, titleH, 53,
    { bold: true, valign: body ? 'bottom' : 'middle', objectName: 'Title' })
  text(body, X, bottom + .28, 6.55, H - bottom - .87, 22, { color: c.sub, valign: 'top' })
}

function header({ c, text, rect, line }, title, name, page, count) {
  let left = X
  if (c.style === 'stage') {
    line(W/2-.58, 1.7, 1.16, 0, c.accent, 1.6)
  } else if (c.style === 'folio') {
    line(X, 1.7, WIDTH, 0, c.secondary, 1.2)
  } else if (c.style === 'signal' || c.style === 'studio') {
    rect(X, .81, .11, .44, c.accent)
    rect(X, 1.3, .11, .16, c.secondary)
    left += .30
  } else rect(X, .41, .66, .07, c.accent)
  text(title, left, .61, W-X-left, 1.06, 34,
    { bold: true, objectName: 'Title', align: c.style === 'stage' ? 'center' : 'left' })
  line(X, 6.85, WIDTH, 0, c.line)
  if (c.style === 'signal') line(X, 6.85, WIDTH * page / count, 0, c.accent, 2)
  text(name, X, 6.95, WIDTH - 1.5, .32, 11, { color: c.sub })
  text(digits(page) + '   /   ' + digits(count), W-X-1.4, 6.94, 1.4, .34, 12,
    { bold: true, align: 'right', color: c.accent })
}

// Give wordier items more space before reducing type size.
function list({ c, text, line }, rows, x, y, w, h, { quiz = false, numbered = true } = {}) {
  if (!rows.length) return
  const offset = numbered ? .88 : 0
  const weights = rows.map(s => Math.max(1, Math.ceil(units(s) * 22 / ((w - offset) * 64))))
  const total = weights.reduce((a, b) => a + b)
  const sizes = weights.map(n => h * (.25 / rows.length + .75 * n / total))
  rows.forEach((row, i) => {
    if (i) line(x, y, w, 0, c.line)
    const rowH = sizes[i]
    if (numbered) {
      text(quiz ? String.fromCharCode(65 + i) : digits(i+1), x, y, .67, rowH, 22,
        { bold: true, color: c.accent, align: 'center' })
    }
    text(row, x+offset, y+.045, w-offset, rowH-.09, w > 8 ? 24 : 21)
    y += rowH
  })
}

function steps(ctx, rows) {
  if (rows.length > 6 || rows.some(row => units(row) > 75)) {
    return list(ctx, rows, X, 1.86, WIDTH, 4.72)
  }
  const { text, line, c } = ctx
  const columns = rows.length <= 3 ? rows.length : Math.ceil(rows.length / 2)
  const gap = .40, w = (WIDTH + gap) / columns - gap
  const two = rows.length > columns
  rows.forEach((row, i) => {
    const x = X + (w + gap) * (i % columns)
    const y = (two ? 1.91 : 2.25) + Math.floor(i / columns) * 2.44
    const inset = c.style === 'studio' ? .19 : 0
    const align = c.style === 'stage' ? 'center' : 'left'
    if (c.style === 'studio') {
      ctx.shape('roundRect', x, y, w, two ? 2.22 : 4, i % 2 ? c.paper : c.tint,
        { radius:.15, line:{color:c.line, width:.8} })
    } else {
      line(x, y, w, 0, c.line, 1.6)
      if (c.style === 'stage') line(x, y+(two ? 2.2 : 4), w, 0, c.line)
      else if (c.style !== 'signal') line(x, y, .50, 0, c.accent, 3.4)
    }
    if (c.style === 'signal') {
      const h = two ? .5 : .75
      ctx.rect(x, y+.12, h*1.4, h, c.accent)
      text(digits(i+1), x, y+.12, h*1.4, h, two ? 20 : 30, { color:c.onAccent, bold:true, align:'center' })
    } else {
      text(digits(i+1), x+inset, y+.09, w-inset*2, two ? .58 : 1.1, two ? 25 : 42,
        { color:c.accent, bold:true, align })
    }
    text(row, x+inset, y+(two ? .76 : 1.42), w-inset*2, two ? 1.34 : 2.46, two ? 21 : 23,
      { valign:'top', align })
  })
}

function compare(ctx, rows) {
  const { rect, text, c } = ctx
  const half = Math.ceil(rows.length / 2), w = (WIDTH - .32) / 2
  const columns = [rows.slice(0, half), rows.slice(half)]
  columns.forEach((col, i) => {
    const x = X + i*(w+.32)
    rect(x, 1.96, w, 4.52, i ? c.tint : c.paper)
    rect(x, 1.96, w, .08, i ? c.accent : c.secondary)
    const [first, ...rest] = col
    if (!first) return
    const h = rest.length ? Math.min(2.15, Math.max(.79, units(first) / Math.max(1, units(col.join(''))) * 3.7)) : 3.7
    text(first, x+.34, 2.30, w-.68, h, 25, { bold: true, color: i ? c.accent : c.ink })
    text(rest.join('\n'), x+.34, 2.47+h, w-.68, 3.71-h, 20, { color: c.sub, valign: 'top' })
  })
}

// Parse dimensions from inline bytes in Node and the browser, never fetch image URLs.
function imageRatio(url) {
  const header = /^data:image\/(png|jpeg);base64,/i.exec(url)
  if (!header) throw new Error('Image must be an embedded PNG or JPEG')
  const data = atob(url.slice(header[0].length))
  const read16 = i => data.charCodeAt(i) * 256 + data.charCodeAt(i + 1)
  if (data.startsWith('\x89PNG\r\n\x1a\n')) {
    return (read16(16) * 65536 + read16(18)) / (read16(20) * 65536 + read16(22))
  }
  if (read16(0) === 0xffd8) {
    for (let p = 2; p < data.length - 8 && data.charCodeAt(p) === 255;) {
      const marker = data.charCodeAt(++p)
      if (marker === 255) continue
      const len = read16(++p)
      if (len < 2 || marker === 0xda) break
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4,0xc8,0xcc].includes(marker)) {
        return read16(p+5) / read16(p+3)
      }
      p += len
    }
  }
  throw new Error('Invalid image data')
}

function imagePage(ctx, rows, image, title) {
  if (!image) return list(ctx, rows, X, 1.86, WIDTH, 4.72)
  const ratio = imageRatio(image)
  if (!Number.isFinite(ratio) || ratio <= 0) throw new Error('Invalid image dimensions')
  const boxW = rows.length ? 6.45 : WIDTH, boxH = 4.75
  const w = Math.min(boxW, boxH * ratio), h = w / ratio
  const x = W - X - (boxW + w) / 2
  ctx.slide.addImage({ data: image, altText: title, x, y: 1.85 + (boxH - h) / 2, w, h })
  list(ctx, rows, X, 1.86, WIDTH - boxW - .48, 4.72, { numbered: false })
}

// Keep charts native, including the embedded workbook. Never coerce missing data to zero.
function chart(ctx, rows) {
  const { c, slide, locale } = ctx
  const entries = rows.map(row => row.split('|').map(v => v.trim()))
  if (!entries.length || entries.some(([label, value, extra]) =>
    !label || !value || extra !== undefined || !Number.isFinite(Number(value)))) {
    return list(ctx, rows, X, 1.86, WIDTH, 4.72)
  }
  const labels = entries.map(row => row[0]), values = entries.map(row => Number(row[1]))
  const horizontal = labels.some(s => units(s) > 9)
  slide.addChart('bar', [{ name: locale.series, labels, values }], {
    x: X, y: 1.87, w: WIDTH, h: 4.83, barDir: horizontal ? 'bar' : 'col',
    showLegend: false, showTitle: false, showValue: true, dataLabelPosition: 'outEnd',
    dataLabelColor: c.ink, dataLabelFontFace: locale.font, dataLabelFontSize: 16, dataLabelFontBold: true,
    dataLabelFormatCode: 'General', chartColors: [c.accent], barGapWidthPct: 90,
    catAxisLabelColor: c.ink, catAxisLabelFontFace: locale.font, catAxisLabelFontSize: 14,
    catAxisLineColor: c.line, catAxisLabelPos: 'low',
    valAxisLabelColor: c.sub, valAxisLabelFontFace: locale.font, valAxisLabelFontSize: 11,
    valAxisLineShow: false, valGridLine: { color: c.line, size: .65 },
    chartArea: { fill: { color: c.bg } }, plotArea: { fill: { color: c.bg } },
  })
}

function table({ c, slide, locale }, rows) {
  if (!rows.length) return
  const matrix = rows.map(row => row.split('|').map(x => x.trim()))
  const n = Math.max(...matrix.map(row => row.length))
  const lengths = Array.from({ length: n }, (_, i) =>
    Math.max(5, ...matrix.map(row => units(row[i] || ''))))
  const total = lengths.reduce((a, b) => a + b)
  const widths = lengths.map(v => WIDTH * (.35 / n + .65 * v / total))
  const rowH = Math.min(.95, 4.45 / matrix.length)
  const fontSize = Math.min(18, ...matrix.flatMap(row =>
    row.map((cell, i) => sizeFor(cell, widths[i]-.24, rowH-.12, 18))))
  const cells = matrix.map((row, j) => widths.map((_, i) => ({
    text: row[i] || '',
    options: {
      bold: !j || !i, fill: { color: j ? (j % 2 ? c.paper : c.tint) : c.accent },
      color: j ? c.ink : c.onAccent,
    },
  })))
  slide.addTable(cells, {
    x: X, y: 2.01, w: WIDTH, h: rowH*matrix.length, rowH, colW: widths,
    autoPage: false, fontFace: locale.font, lang: locale.language, fontSize, margin: [.03,.1,.03,.1],
    align: 'left', valign: 'middle', border: { type: 'solid', color: c.line, pt: .65 },
  })
}

function optics(ctx, body) {
  const { c, rect, line, disc, text, locale } = ctx
  const w = (WIDTH - .31) / 2
  for (const [i, label, index] of [[0, locale.water, 4/3], [1, locale.glass, 1.5]]) {
    const x = X + (w+.31)*i, cx = x+w/2, cy = 3.65
    const angle = Math.asin(Math.SQRT1_2 / index)
    rect(x, 1.9, w, 1.75, c.paper)
    rect(x, cy, w, 1.75, c.water)
    line(x, cy, w, 0, c.ray)
    line(cx, cy-1.56, 0, 3.12, c.sub, 1.05, 'dash')
    line(cx-1.36, cy-1.36, 1.36, 1.36, c.accent, 3.5)
    line(cx, cy, 1.46*Math.tan(angle), 1.46, c.ray, 3.5)
    disc(cx-1.36, cy-1.36, .20, c.glow)
    disc(cx, cy, .12, c.accent)
    text(locale.air, x+.20, cy-.59, 1.04, .48, 16, { color: c.sub })
    text(label, x+.20, cy+.12, 1.04, .48, 16, { color: c.ray, bold: true })
    text('45°', cx+.18, cy-.85, 1.2, .52, 20, { color: c.accent, bold: true })
    text((angle*180/Math.PI).toFixed(1)+'°', cx-1.62, cy+.58, 1.45, .57, 20,
      { color: c.ray, align: 'right', bold: true })
  }
  text(body, X, 5.55, WIDTH, 1.15, 21, { bold: true, align: 'center' })
}

function quiz(ctx, title, rows, student) {
  if (!rows.length) return ''
  const order = quizOrder(title, rows, student)
  const answers = order.map(index => rows[index])
  list(ctx, answers, X, 1.86, WIDTH, 4.72, { quiz: true })
  if (student) return ''
  return ctx.locale.answer + '　' + String.fromCharCode(65 + order.indexOf(0)) + '　' + rows[0]
}

/** Export an editable widescreen .pptx in browsers and Node without touching the file system. */
export async function makePptx(deck) {
  if (!deck?.slides?.length) throw new Error('The presentation is empty')
  const locale = Object.hasOwn(locales, deck.lang) ? locales[deck.lang] : locales['zh-CN']
  const pptx = new PptxGenJS()
  pptx.layout = 'LAYOUT_WIDE'
  pptx.author = 'Lino PPT'
  pptx.title = clean(deck.title)
  pptx.theme = { headFontFace: locale.font, bodyFontFace: locale.font, lang: locale.language }
  const colors = palettes[themeName(deck.theme)]
  for (const [i, page] of deck.slides.entries()) {
    const slide = pptx.addSlide()
    const art = coverImage(deck, i)
    // PptxGenJS infers the background media extension from the path even for embedded data.
    slide.background = art
      ? { data:art, path:art.startsWith('data:image/jpeg;') ? 'preencoded.jpeg' : 'preencoded.png' }
      : { color: colors.bg }
    const palette = art && colors.coverInk
      ? { ...colors, ink:colors.coverInk, sub:colors.coverInk, accent:colors.coverAccent }
      : colors
    const ctx = drawing(slide, palette, locale)
    const title = clean(page.title), body = clean(page.body).trim()
    const rows = body.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
    if (page.layout !== 'cover') header(ctx, title, pptx.title, i+1, deck.slides.length)
    let answer = ''
    switch (page.layout) {
      case 'cover': (art ? illustratedCover : cover)(ctx, title || pptx.title, body); break
      case 'steps': steps(ctx, rows); break
      case 'compare': compare(ctx, rows); break
      case 'image': imagePage(ctx, rows, page.image, title); break
      case 'chart': chart(ctx, rows); break
      case 'table': table(ctx, rows); break
      case 'optics': optics(ctx, body); break
      case 'quiz': answer = quiz(ctx, title, rows, deck.student); break
      default: list(ctx, rows, X, 1.86, WIDTH, 4.72)
    }
    if (!deck.student) {
      const notes = [clean(page.notes), answer, clean(page.source)].filter(Boolean)
      if (notes.length) slide.addNotes(notes.join('\n\n'))
    }
  }
  return new Uint8Array(await pptx.write({ outputType: 'arraybuffer', compression: true }))
}
