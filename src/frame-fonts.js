import { lang } from './i18n'

// A sandboxed slide cannot inherit @font-face rules from its parent document.
// Reuse the same local WOFF2 files, keeping the frame's network access disabled.
async function face(file, name, weights) {
  const res = await fetch('./fonts/' + file, { cache: 'force-cache', signal: AbortSignal.timeout(3500) })
  if (!res.ok) throw new Error('Font unavailable')
  const fileData = await res.arrayBuffer()
  if (new DataView(fileData).getUint32(0) !== 0x774f4632) throw new Error('Expected a WOFF2 font')
  const uri = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(new Blob([fileData], { type: 'font/woff2' }))
  })
  return `@font-face{font-family:"${name}";src:url("${uri}") format("woff2");font-weight:${weights};font-display:swap}`
}

let fonts
export function frameFonts() {
  const region = lang === 'ja' ? 'JP' : lang === 'zh-Hant' ? 'TC' : 'SC'
  const name = 'Noto Sans ' + region
  return (fonts ??= Promise.all([
    face('manrope.woff2', 'Manrope', '200 800'),
    ...(lang === 'en' ? [] : [face('noto-' + region.toLowerCase() + '.woff2?v=2', name, '100 900')]),
  ])
    .then((faces) => faces.join(''))
    .catch(() => ''))
}

export function styleFrame(html, css) {
  const family = getComputedStyle(document.body).fontFamily
  return html
    .replace('img-src data:;', 'font-src data:; img-src data:;')
    .replace('</head>', () => `<style>${css}html{font-family:${family};font-synthesis:none}</style></head>`)
}
