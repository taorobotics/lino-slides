<p align="center">
  <a href="https://slides.quizwink.com/?lang=zh-Hant"><img src="../assets/cover.svg" width="1200" alt="Lino PPT · 可編輯的 PPTX 與離線互動網頁"></a>
</p>

<p align="center"><a href="../README.md">简体中文</a> · <strong>繁體中文</strong> · <a href="../i18n/README.en.md">English</a> · <a href="../i18n/README.ja.md">日本語</a></p>

<p align="center">
  <a href="https://slides.quizwink.com/?lang=zh-Hant"><strong>線上製作</strong></a>　·　<a href="https://slides.quizwink.com/?lang=zh-Hant#skill">安裝 PPT 製作 Skill</a>　·　<a href="https://quizwink.com/?lang=zh-Hant">開源工具箱</a>
</p>

**Lino PPT** 能把同一份講稿做成兩種簡報。將 PPTX 交給同事，他們可以在 PowerPoint 裡繼續修改文字和圖表。帶著 HTML 進教室，即使沒有網路也能調整入射角、切換介質、現場答題。

<h3 align="center"><img src="../assets/sponsors/rule-left.svg" width="58" alt="">&ensp;贊助商&ensp;<img src="../assets/sponsors/rule-right.svg" width="58" alt=""></h3>

<p align="center">
  <a href="https://linoroute.com/"><img src="../assets/sponsors/zh-Hant/linoroute-api.svg" width="49%" alt="LinoRoute · AI API 中轉站，查看串接方式"></a>
  <a href="https://shop.linoroute.com/"><img src="../assets/sponsors/zh-Hant/linoroute-shop.svg" width="49%" alt="LinoRoute · AI 會員代儲，查看會員方案"></a>
</p>

### 目錄

[**01　製作第一份簡報**](#start)<br>
[**02　選擇匯出格式**](#export)<br>
[**03　交給 AI 助手製作**](#skill)<br>
[**04　本機開發**](#develop)<br>
[**05　授權與致謝**](#license)

<a name="start"></a>

## 01　製作第一份簡報

開啟[首頁](https://slides.quizwink.com/?lang=zh-Hant)，選擇「本機排版」，貼上下方大綱，按「產生 PPT」。無須登入或提供 API 金鑰。也可以直接匯入 Markdown、TXT、DOCX 段落或 Lino PPT 專案 JSON。匯入 DOCX 時只讀取文字並辨識部分標題樣式。

[![Lino PPT 首頁，可貼上講稿、匯入檔案或開啟範例](../assets/home.png)](https://slides.quizwink.com/?lang=zh-Hant)

開啟[範例庫](https://slides.quizwink.com/?lang=zh-Hant#examples)依情境篩選。**19 套簡報共 574 頁**，每頁都有講者備註。可以先試 25 頁的個人述職，或開啟 100 頁的集團經營分析，在編輯區上方輸入 `91` 並按 Enter，直接看決策摘要。

<details>
<summary>檢視 19 套範例的頁數、主題與 Markdown 原稿</summary>

| 分類 | 範例 | 頁數 | 主題 |
| --- | --- | ---: | --- |
| 年終與計畫 | [年終工作總結](../skills/lino-slides/examples/annual.md) | 30 | 緋紅金 |
| 年終與計畫 | [個人年終述職報告](../skills/lino-slides/examples/appraisal.md) | 25 | 霧藍 |
| 年終與計畫 | [公司年會盛典](../skills/lino-slides/examples/gala.md) | 30 | 香檳金 |
| 年終與計畫 | [新年度工作計畫](../skills/lino-slides/examples/plan.md) | 25 | 朝霞紅 |
| 商務提案 | [公司介紹](../skills/lino-slides/examples/company.md) | 24 | 鈦銀藍 |
| 商務提案 | [招商加盟介紹](../skills/lino-slides/examples/franchise.md) | 30 | 抹茶綠 |
| 商務提案 | [融資商業計畫書](../skills/lino-slides/examples/funding.md) | 25 | 極光綠 |
| 商務提案 | [專案投標方案](../skills/lino-slides/examples/tender.md) | 50 | 藍圖 |
| 商務提案 | [商業提案](../skills/lino-slides/examples/pitch.md) | 20 | 星夜紫 |
| 經營回顧 | [銷售業績回顧](../skills/lino-slides/examples/sales.md) | 25 | 莓果紫 |
| 經營回顧 | [集團經營分析](../skills/lino-slides/examples/operations.md) | 100 | 翡翠綠 |
| 經營回顧 | [產業研究](../skills/lino-slides/examples/research.md) | 20 | 圖譜藍 |
| 經營回顧 | [季度回顧](../skills/lino-slides/examples/report.md) | 20 | 薄荷青 |
| 品牌與產品 | [企業產品型錄](../skills/lino-slides/examples/catalog.md) | 30 | 古銅棕 |
| 品牌與產品 | [品牌發表](../skills/lino-slides/examples/launch.md) | 20 | 琥珀橙 |
| 品牌與產品 | [產品介紹](../skills/lino-slides/examples/intro.md) | 20 | 檸檬黃 |
| 培訓與教學 | [員工入職培訓](../skills/lino-slides/examples/onboarding.md) | 40 | 向日葵 |
| 培訓與教學 | [畢業論文答辯](../skills/lino-slides/examples/defense.md) | 20 | 勃艮第紅 |
| 培訓與教學 | [互動課堂](../skills/lino-slides/examples/light.md) | 20 | 光譜紫 |

表格連結指向簡體中文原稿，網頁版可切換四種語言。商務案例和答辯中的模擬資料僅供示範，請換成自己的資料。下載專案 JSON 可保留網站封面插圖。

</details>

用 `#` 寫封面，`##` 新增一頁，`>` 寫演講備註。試試這三頁教材。

```markdown
# 光的折射
為什麼水裡的筷子看起來彎了？

## [optics] 把水換成玻璃，會發生什麼事？
將入射角固定在 45°，比較兩種介質中的折射角。
> 先請學生猜，再切換介質。

## [quiz] 光從空氣斜射入水，哪個角比較小？
折射角
入射角
兩個角一樣大
```

按「放映」，在第二頁拖曳滑桿，再切換水和玻璃。選擇題的正確選項寫在第一行，放映時會調整順序。也可以試試[完整教案](../skills/lino-slides/examples/light.md)和[附圖表的季度回顧](../skills/lino-slides/examples/report.md)。

回到編輯器，試試切換主題、將重點換成步驟，或上傳 PNG、JPEG 圖片。選取圖文頁就能替換圖片，定稿的頁面可以鎖定。

![Lino PPT 編輯器，左側選頁，中央預覽和寫備註，右側修改版面和內文](../assets/editor.png)

<a name="export"></a>

## 02　選擇匯出格式

| 使用情境 | 匯出格式 | 內容 |
| --- | --- | --- |
| 與同事改稿 | PPTX | 可編輯的文字、原生長條圖和演講備註。折射圖為靜態。 |
| 現場簡報 | 含備註 HTML | 單一檔案可離線放映，支援互動實驗與選擇題回饋。 |
| 發給學生 | 學生版 PPTX 或 HTML | 移除演講備註和答案標記。發送前請確認內文沒有透露答案。 |
| 列印或分享單頁 | PDF 或 PNG | 在列印對話框儲存 PDF，或將目前這一頁匯出為 PNG。 |
| 繼續撰稿 | Markdown | 保留標題、重點及備註，圖片請隨專案 JSON 儲存。 |

**保留一份專案 JSON。** 檔案內含圖片、頁面鎖定狀態、備註和答案，方便日後修改。請勿將專案檔當作學生版發送。目前無法匯入既有 PPTX，在 PowerPoint 中的變更也不會同步回專案。

**視需要使用 AI。** 在右上角[設定 API](https://slides.quizwink.com/?lang=zh-Hant#api)，選擇服務商，確認模型 ID 並輸入金鑰。自訂介面可填入支援 OpenAI 的 Base URL 或完整的 `/chat/completions` 網址。服務須允許瀏覽器跨來源請求。儲存後選擇「AI 產生」，輸入主題並按「產生 PPT」。單頁改寫沿用相同設定。只有產生和改寫時會傳送相關內容，重新整理頁面即清除設定。

AI 產生可選自動或 10、20、24、25、30、40、50、100 頁。選擇 20 頁以上時會先擬大綱，每批最多 10 頁。100 頁共 11 次請求，每批都會將原始資料傳送給同一服務商，依服務商規定計費。若模型回傳頁數或格式錯誤，原稿會保留。

<a name="skill"></a>

## 03　交給 AI 助手製作

將下面兩段提示詞依序傳給能安裝 Skill、存取 GitHub 並執行 Node.js 的 AI 助手。助手負責撰稿，本機程式負責排版與匯出，無須另外設定模型金鑰。[查看 Skill 說明](../skills/lino-slides/SKILL.md)。

### 安裝提示詞

```text
請為目前的 AI 助手安裝 Lino PPT 技能（lino-slides）。
https://github.com/taorobotics/lino-slides/tree/main/skills/lino-slides
保留既有修改，按 SKILL.md 設定相依套件，用內建範例產生 PPTX 和互動網頁，驗證後告訴我結果。
```

### 試用提示詞

```text
用 Lino PPT 為八年級學生製作 5 分鐘的「光的折射」簡報。
從一杯水裡的筷子講起，加入可切換水和玻璃的實驗，最後出一道選擇題。
逐頁寫講稿，檢查版面，交付可編輯的 PPTX、離線互動 HTML 和專案 JSON。
```

<a name="develop"></a>

## 04　本機開發

在儲存庫根目錄執行以下指令。使用 Node.js 22.12 以上版本和 npm。網頁和 Skill 各自鎖定套件版本。

```sh
npm ci
npm ci --prefix skills/lino-slides
npm run dev
```

開啟終端機顯示的本機網址。另開終端機執行測試和正式建置，靜態檔案會寫入 `dist/`。

```sh
npm test
npm run build
```

瀏覽器測試會啟動暫時的本機網站，在 Chrome 檢查匯入、編輯、四語選單、離線播放及匯出。AI 請求只會送到本機模擬介面。請先安裝 Python 3.10 以上版本並完成建置。

```sh
python -m pip install playwright==1.63.0
python tools/check_web.py
```

<a name="license"></a>

## 05　授權與致謝

原創程式碼和插畫採用 [MIT 授權條款](../LICENSE)。字型採用 SIL OFL 1.1，詳見 [Manrope](../public/fonts/OFL-Manrope.txt) 和 [Noto Sans](../public/fonts/OFL-NotoSansSC.txt)。PowerPoint 匯出功能使用 [PptxGenJS](https://github.com/gitbrent/PptxGenJS)，介面圖示來自 [Lucide](https://lucide.dev/)。
