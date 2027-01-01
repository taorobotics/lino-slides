<p align="center">
  <a href="https://slides.quizwink.com/"><img src="assets/cover.svg" width="1200" alt="Lino PPT · 可编辑的 PPTX 与离线互动网页"></a>
</p>

<p align="center"><strong>简体中文</strong> · <a href="i18n/README.zh-Hant.md">繁體中文</a> · <a href="i18n/README.en.md">English</a> · <a href="i18n/README.ja.md">日本語</a></p>

<p align="center">
  <a href="https://slides.quizwink.com/"><strong>在线制作</strong></a>　·　<a href="https://slides.quizwink.com/#skill">安装 PPT 制作 Skill</a>　·　<a href="https://quizwink.com/">开源工具箱</a>
</p>

**Lino PPT** 可以把一份讲稿做成可编辑的 PPT 和离线互动网页。把 PPTX 发给同事，他们可以在 PowerPoint 里继续改字、调图表。把 HTML 带进教室，断网也能调节入射角、切换介质、现场答题。

<h3 align="center"><img src="assets/sponsors/rule-left.svg" width="58" alt="">&ensp;赞助商&ensp;<img src="assets/sponsors/rule-right.svg" width="58" alt=""></h3>

<p align="center">
  <a href="https://linoroute.com/"><img src="assets/sponsors/zh/linoroute-api.svg" width="49%" alt="LinoRoute · AI API 中转站，查看接入方式"></a>
  <a href="https://shop.linoroute.com/"><img src="assets/sponsors/zh/linoroute-shop.svg" width="49%" alt="LinoRoute · AI 会员代充，查看会员套餐"></a>
</p>

### 目录

[**01　做第一份 PPT**](#start)<br>
[**02　选对导出格式**](#export)<br>
[**03　交给 AI 助手制作**](#skill)<br>
[**04　本地开发**](#develop)<br>
[**05　许可与致谢**](#license)

<a name="start"></a>

## 01　做第一份 PPT

打开 [Lino PPT 首页](https://slides.quizwink.com/)，选择「本地排版」，粘贴下方大纲，点击「生成 PPT」。无需登录，也无需 API 密钥。也可以导入 Markdown、TXT、DOCX 或 Lino PPT 项目 JSON。导入 DOCX 时只读取文字并识别部分标题样式。

[![Lino PPT 首页，粘贴讲稿、导入文件或打开示例](assets/home.png)](https://slides.quizwink.com/)

打开[示例库](https://slides.quizwink.com/#examples)按场景筛选。**19 套 PPT 共 574 页**，每页都附演讲备注。可以从 25 页的个人述职开始，也可以打开 100 页的集团经营分析，在工作台上方输入 `91` 并按回车，直接看决策摘要。

<details>
<summary>查看 19 套示例的页数、主题和 Markdown 原稿</summary>

| 分类 | 示例 | 页数 | 主题 |
| --- | --- | ---: | --- |
| 年终与计划 | [年终工作总结](skills/lino-slides/examples/annual.md) | 30 | 绛红金 |
| 年终与计划 | [个人年终述职报告](skills/lino-slides/examples/appraisal.md) | 25 | 雾霭蓝 |
| 年终与计划 | [公司年会盛典](skills/lino-slides/examples/gala.md) | 30 | 香槟金 |
| 年终与计划 | [新年度工作计划](skills/lino-slides/examples/plan.md) | 25 | 朝霞红 |
| 商务提案 | [公司介绍](skills/lino-slides/examples/company.md) | 24 | 钛银蓝 |
| 商务提案 | [招商加盟介绍](skills/lino-slides/examples/franchise.md) | 30 | 抹茶绿 |
| 商务提案 | [融资商业计划书](skills/lino-slides/examples/funding.md) | 25 | 极光绿 |
| 商务提案 | [项目投标方案](skills/lino-slides/examples/tender.md) | 50 | 蓝图 |
| 商务提案 | [商业路演](skills/lino-slides/examples/pitch.md) | 20 | 星夜紫 |
| 经营复盘 | [销售业绩复盘](skills/lino-slides/examples/sales.md) | 25 | 莓果紫 |
| 经营复盘 | [集团经营分析](skills/lino-slides/examples/operations.md) | 100 | 翡翠绿 |
| 经营复盘 | [行业研究](skills/lino-slides/examples/research.md) | 20 | 图谱蓝 |
| 经营复盘 | [季度复盘](skills/lino-slides/examples/report.md) | 20 | 薄荷青 |
| 品牌与产品 | [企业产品宣传册](skills/lino-slides/examples/catalog.md) | 30 | 古铜棕 |
| 品牌与产品 | [品牌发布](skills/lino-slides/examples/launch.md) | 20 | 琥珀橙 |
| 品牌与产品 | [产品介绍](skills/lino-slides/examples/intro.md) | 20 | 柠檬黄 |
| 培训与教学 | [员工入职培训](skills/lino-slides/examples/onboarding.md) | 40 | 向日葵 |
| 培训与教学 | [毕业论文答辩](skills/lino-slides/examples/defense.md) | 20 | 勃艮第红 |
| 培训与教学 | [互动课堂](skills/lino-slides/examples/light.md) | 20 | 光谱紫 |

表中链接指向简体中文原稿，网页版可切换四种语言。商务案例和答辩中的模拟数据仅供演示，请替换为自己的资料。下载项目 JSON 可保留网站封面插画。

</details>

用 `#` 写封面，`##` 开新页，`>` 写演讲备注。试试这三页课件。

```markdown
# 光的折射
为什么水里的筷子看起来弯了？

## [optics] 把水换成玻璃，会发生什么？
将入射角固定在 45°，比较两种介质中的折射角。
> 先请学生猜，再切换介质。

## [quiz] 光从空气斜射入水，哪个角更小？
折射角
入射角
两个角一样大
```

点击「放映」，在第二页拖动滑块，再切换水和玻璃。选择题把正确选项写在第一行，放映时会调整顺序。完整示例见[光的折射教案](skills/lino-slides/examples/light.md)和[带图表的季度复盘](skills/lino-slides/examples/report.md)。

回到编辑器，试试切换主题，把要点换成步骤，或上传一张 PNG、JPEG 图片。选中图文页可以替换图片，定稿的页面可以锁定。

![Lino PPT 编辑器，左侧选页，中间预览和写备注，右侧改版式和正文](assets/editor.png)

<a name="export"></a>

## 02　选对导出格式

| 你想做什么 | 导出格式 | 你会得到什么 |
| --- | --- | --- |
| 交给同事改稿 | PPTX | 可编辑文本、原生柱状图和演讲备注。折射图是静态的。 |
| 现场演示 | 带备注 HTML | 单文件离线放映，支持互动实验和选择题反馈。 |
| 发给学生 | 学生版 PPTX 或 HTML | 去掉演讲备注和答案标记。发出前检查正文有没有透露答案。 |
| 打印或分享单页 | PDF 或 PNG | 在打印对话框中保存 PDF，或把当前页导出为 PNG。 |
| 继续写稿 | Markdown | 保留标题、要点和备注，图片请随项目 JSON 保存。 |

**留一份项目 JSON。** 它保留图片、页面锁定状态、备注和答案，方便下次接着改。发给学生时请选学生版。现有 PPTX 暂不支持导入，PowerPoint 中的修改也不会同步回项目。

**按需使用 AI。** 打开右上角的[配置 API](https://slides.quizwink.com/#api)，选服务商，核对模型 ID 并填入密钥。自定义接口可填 OpenAI 兼容的 Base URL 或完整的 `/chat/completions` 地址。接口须允许浏览器跨域请求。保存后选择「AI 生成」，在首页输入主题并点「生成 PPT」。编辑器里的「AI 重写本页」沿用同一份配置。仅在发起生成或重写时发送相关内容，刷新页面会清除配置。

AI 生成可选自动或 10、20、24、25、30、40、50、100 页。选定 20 页及以上时，先生成一份大纲，再每批写至多 10 页。生成 100 页会向同一个服务商发出 11 次请求，原始材料会随各批次重复发送，费用按服务商规则计算。模型返回的页数或格式不符时会停止，保留原草稿。

<a name="skill"></a>

## 03　交给 AI 助手制作

把下面两段提示词依次发给能安装 Skill、访问 GitHub 并运行 Node.js 的 AI 助手。助手负责写稿，本地脚本负责排版导出，无需另配模型密钥。[查看 Skill 说明](skills/lino-slides/SKILL.md)。

### 安装提示词

```text
请为当前 AI 助手安装 Lino PPT 技能（lino-slides）。
https://github.com/taorobotics/lino-slides/tree/main/skills/lino-slides
保留已有修改，按 SKILL.md 配置依赖，用自带示例生成 PPTX 和互动网页，验证后告诉我结果。
```

### 试用提示词

```text
用 Lino PPT 为八年级学生做一场 5 分钟的「光的折射」演示。
从一杯水里的筷子讲起，加入可切换水和玻璃的实验，最后出一道选择题。
逐页写讲稿，检查排版，交付可编辑 PPTX、离线互动 HTML 和项目 JSON。
```

<a name="develop"></a>

## 04　本地开发

在仓库根目录运行以下命令。使用 Node.js 22.12 或更高版本和 npm。网页和 Skill 各有一份依赖锁定文件。

```sh
npm ci
npm ci --prefix skills/lino-slides
npm run dev
```

打开终端显示的本地地址。另开一个终端运行测试和生产构建，静态文件写入 `dist/`。

```sh
npm test
npm run build
```

浏览器测试会启动临时本地站点，使用已安装的 Chrome 检查导入、编辑、四语菜单、离线放映和导出。AI 请求只发往本地模拟接口。运行前请安装 Python 3.10 或更高版本，并先执行上方构建命令。

```sh
python -m pip install playwright==1.63.0
python tools/check_web.py
```

<a name="license"></a>

## 05　许可与致谢

原创代码和插画采用 [MIT 许可证](LICENSE)。字体采用 SIL OFL 1.1，详见 [Manrope](public/fonts/OFL-Manrope.txt) 和 [Noto Sans](public/fonts/OFL-NotoSansSC.txt)。PowerPoint 导出使用 [PptxGenJS](https://github.com/gitbrent/PptxGenJS)，界面图标来自 [Lucide](https://lucide.dev/)。
