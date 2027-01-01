import { lang, pick } from './i18n'
import { parseMarkdown, artThemes } from '../skills/lino-slides/lib/deck.mjs'

const original = import.meta.glob('../skills/lino-slides/examples/*.md', { query: '?raw', import: 'default', eager: true })
const editions = lang === 'zh-CN' ? null : await import('./catalog/locales.js')

export const categories = {
  all: pick('全部', '全部', 'All', 'すべて'),
  year: pick('年终与计划', '年終與計畫', 'Year-end & planning', '年末・計画'),
  business: pick('商务提案', '商務提案', 'Business', 'ビジネス'),
  review: pick('经营复盘', '經營回顧', 'Performance', '業績分析'),
  product: pick('品牌与产品', '品牌與產品', 'Products', 'ブランド・製品'),
  learn: pick('培训与教学', '培訓與教學', 'Learning', '研修・教育'),
}

// IDs stay stable across display order and category changes.
export const examples = [
  [6, 'annual', 'garnet', 'year', pick('年终工作总结', '年終工作總結', 'Year in review', '年次報告')],
  [9, 'appraisal', 'periwinkle', 'year', pick('个人年终述职报告', '個人年終述職報告', 'Performance review', '個人業務報告')],
  [10, 'gala', 'champagne', 'year', pick('公司年会盛典', '公司年會盛典', 'Company gala', '社内表彰式')],
  [11, 'plan', 'sunrise', 'year', pick('新年度工作计划', '新年度工作計畫', 'Annual plan', '年度計画')],
  [7, 'company', 'steel', 'business', pick('公司介绍', '公司介紹', 'Company profile', '会社紹介')],
  [12, 'franchise', 'matcha', 'business', pick('招商加盟介绍', '招商加盟介紹', 'Franchise overview', '加盟案内')],
  [13, 'funding', 'volt', 'business', pick('融资商业计划书', '融資商業計畫書', 'Fundraising plan', '資金調達計画')],
  [14, 'tender', 'blueprint', 'business', pick('项目投标方案', '專案投標方案', 'Project proposal', '入札提案書')],
  [15, 'onboarding', 'marigold', 'learn', pick('员工入职培训', '員工入職培訓', 'Employee onboarding', '新入社員研修')],
  [16, 'defense', 'claret', 'learn', pick('毕业论文答辩', '畢業論文答辯', 'Thesis defense', '卒業研究発表')],
  [17, 'catalog', 'bronze', 'product', pick('企业产品宣传册', '企業產品型錄', 'Product catalog', '製品カタログ')],
  [18, 'sales', 'berry', 'review', pick('销售业绩复盘', '銷售業績回顧', 'Sales review', '営業実績の分析')],
  [8, 'operations', 'jade', 'review', pick('集团经营分析', '集團經營分析', 'Business review', '経営分析')],
  [3, 'pitch', 'midnight', 'business', pick('商业路演', '商業提案', 'Investor pitch', '事業提案')],
  [4, 'research', 'atlas', 'review', pick('行业研究', '產業研究', 'Field research', '調査報告')],
  [5, 'launch', 'amber', 'product', pick('品牌发布', '品牌發表', 'Brand launch', '新製品発表')],
  [0, 'light', 'spectrum', 'learn', pick('互动课堂', '互動課堂', 'Science lesson', '授業')],
  [1, 'intro', 'lemon', 'product', pick('产品介绍', '產品介紹', 'Product demo', '製品紹介')],
  [2, 'report', 'mint', 'review', pick('季度复盘', '季度回顧', 'Quarterly review', '四半期報告')],
].map(([i, name, theme, category, label]) => {
  const markdown = editions ? editions[name][lang] : original['../skills/lino-slides/examples/' + name + '.md']
  const art = name === 'light' ? 'prism' : name
  const title = markdown.split('\n', 1)[0].slice(2).trim()
  const count = markdown.match(/^#{1,2} /gm).length
  const { ink, accent, coverInk, coverAccent, style } = artThemes[theme]
  return { i, name, theme, category, label, title, count, markdown, art, style, ink: coverInk || ink, accent: coverAccent || accent }
})

// Keep the artwork offline in project JSON and exports, with editable titles above it.
export async function openSample(i) {
  const example = examples.find(item => item.i === i)
  const doc = parseMarkdown(example.markdown, example.theme)
  const image = new Image()
  image.src = './' + example.art + '.svg'
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 900
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
  doc.coverArt = { theme: doc.theme, data: canvas.toDataURL('image/jpeg', 0.95) }
  return doc
}
