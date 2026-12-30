import light from '../skills/lino-slides/examples/light.md?raw'
import demo from '../skills/lino-slides/examples/intro.md?raw'
import report from '../skills/lino-slides/examples/report.md?raw'
import { t, lang, pick } from './i18n'
import { parseMarkdown } from '../skills/lino-slides/lib/deck.mjs'
const titles = [
  ['optics', 'sky'],
  ['SVG Picker', 'article'],
  ['reportTitle', 'report'],
]
export const examples = titles.map(([title, label], i) => ({ title: t(title), label: t(label), i }))
export function sample(i) {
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
  let src = '# ' + examples[i].title + '\n' + examples[i].label + '\n## ' + a + '\n' + b + '\n' + c
  if (i === 0) src += '\n## [optics] ' + examples[0].title + '\n' + c
  if (i === 1) src += '\n## [steps] ' + a + '\nWorkBuddy\nCodex\nClaude Code'
  if (i === 2) src += '\n## [chart] ' + a + '\nJan|120\nFeb|185\nMar|262'
  const d = parseMarkdown(lang === 'zh-CN' ? [light, demo, report][i] : src, i === 0 ? 'ocean' : 'iris')
  return d
}
