import light from '../skills/lino-slides/examples/light.md?raw'
import demo from '../skills/lino-slides/examples/intro.md?raw'
import report from '../skills/lino-slides/examples/report.md?raw'
import pitch from '../skills/lino-slides/examples/pitch.md?raw'
import research from '../skills/lino-slides/examples/research.md?raw'
import launch from '../skills/lino-slides/examples/launch.md?raw'
import annual from '../skills/lino-slides/examples/annual.md?raw'
import company from '../skills/lino-slides/examples/company.md?raw'
import { annual as annualLocales } from './annual-translations.js'
import { company as companyLocales } from './company-translations.js'
import { operations as operationsLocales } from './operations-translations.js'
import * as translations from './sample-translations.js'
import { t, lang, pick } from './i18n'
import { parseMarkdown } from '../skills/lino-slides/lib/deck.mjs'
const titles = [
  ['optics', 'sky'],
  ['SVG Picker', 'article'],
  ['reportTitle', 'report'],
]
const featured = [
  [pitch, translations.pitch, 'midnight', 'pitch', pick('商业路演', '商業提案', 'Investor pitch', '事業提案')],
  [research, translations.research, 'atlas', 'research', pick('行业研究', '產業研究', 'Field research', '調査報告')],
  [launch, translations.launch, 'amber', 'launch', pick('品牌发布', '品牌發表', 'Brand launch', '新製品発表')],
  [annual, annualLocales, 'garnet', 'annual', pick('年终工作总结', '年終工作總結', 'Year in review', '年次報告')],
  [company, companyLocales, 'steel', 'company', pick('公司介绍', '公司介紹', 'Company profile', '会社紹介')],
  [operationsLocales['zh-CN'], operationsLocales, 'jade', 'operations', pick('集团经营分析', '集團經營分析', 'Business review', '経営分析')],
].map(([source, localized, theme, art, label]) => {
  const markdown = localized[lang] || source
  return { markdown, theme, art, label, title: markdown.split('\n', 1)[0].slice(2).trim() }
})
export const examples = [
  ...[6, 7, 8, 3, 4, 5].map(i => ({ ...featured[i - titles.length], i })),
  ...titles.map(([title, label], i) => ({ title: t(title), label: t(label), i })),
].map(example => ({ ...example, count: sample(example.i).slides.length }))
export function sample(i) {
  const feature = featured[i - titles.length]
  if (feature) return parseMarkdown(feature.markdown, feature.theme)
  const localized = [
    [
      'A change of direction',
      'Measure the angles from the normal.',
      'Light bends toward the normal as it enters water at an angle.',
    ],
    ['Demo the icon library', 'Select multiple icons.', 'Check the original source and export together.'],
    ['Illustrative data', 'Three months of slide creation.', 'Compare the totals and plan next quarter.'],
  ]
  const ja = [
    ['光の進み方', '法線を基準に角度を測ります。', '空気から水に斜めに入ると法線側に曲がります。'],
    ['アイコンを探す', '必要なアイコンを選択します。', '出典を確認してまとめて保存します。'],
    ['サンプルデータ', '3 か月の作成件数です。', '合計を比べて来期の計画を立てます。'],
  ]
  const tw = [
    ['光的行進方向', '從法線量起，觀察角度。', '光從空氣斜射入水時向法線偏折。'],
    ['搜尋圖示', '依次選擇需要的圖示。', '檢查來源並一起下載。'],
    ['範例資料', '三個月的簡報數量。', '比較總數並安排下一季的計畫。'],
  ]
  const [a, b, c] = pick(localized, tw, localized, ja)[i]
  const [title, label] = titles[i].map(t)
  let src = '# ' + title + '\n' + label + '\n## ' + a + '\n' + b + '\n' + c
  if (i === 0) src += '\n## [optics] ' + title + '\n' + c
  if (i === 1) src += '\n## [steps] ' + a + '\nWorkBuddy\nCodex\nClaude Code'
  if (i === 2) src += '\n## [chart] ' + a + '\nJan|120\nFeb|185\nMar|262'
  const d = parseMarkdown(lang === 'zh-CN' ? [light, demo, report][i] : src, i === 0 ? 'ocean' : 'iris')
  return d
}

// Keep the artwork offline in project JSON and exports, with editable titles above it.
export async function openSample(i) {
  const doc = sample(i)
  const featuredSample = featured[i - titles.length]
  if (featuredSample) {
    const image = new Image()
    image.src = './' + featuredSample.art + '.svg'
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = 1600
    canvas.height = 900
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
    doc.coverArt = { theme: doc.theme, data: canvas.toDataURL('image/jpeg', 0.95) }
  }
  return doc
}
