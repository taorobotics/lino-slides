export const langs = { 'zh-CN': '简体中文', 'zh-Hant': '繁體中文', en: 'English', ja: '日本語' }
const param = new URL(location.href).searchParams.get('lang')
export const lang = Object.hasOwn(langs, param) ? param : 'zh-CN'
const index = Object.keys(langs).indexOf(lang)
export const pick = (...a) => a[index] || a[0]
document.documentElement.lang = lang
const table = `templates|示例|範例|Examples|作例
Language|切换语言|切換語言|Language|言語を変更
site|开源工具箱|開源工具箱|Toolbox|ツール集
open|打开项目|開啟專案|Open project|開く
studio|进入工作台|進入工作區|Open studio|編集画面
resume|继续编辑|繼續編輯|Resume|編集を再開
head|从一份讲稿，|從一份講稿，|From notes|原稿から、
headline|到一套 PPT。|到一份 PPT。|to slides.|スライドへ。
lead|自动排版，导出可编辑的 PPTX 和离线互动网页。|自動排版，匯出可編輯的 PPTX 和離線互動網頁。|Create editable PowerPoint files and interactive offline slides.|自動でレイアウト。編集可能な PPTX とオフラインで使える HTML に。
placeholder|粘贴讲稿或 Markdown 大纲，用 ## 分页…|貼上講稿或 Markdown 大綱，用 ## 分頁…|Paste notes or Markdown. Use ## to start a page…|原稿や Markdown を貼り付けてください。## で改ページ
aiPlaceholder|描述主题、听众、时长，或粘贴资料…|描述主題、聽眾、時長，或貼上資料…|Describe a topic, audience and duration, or paste material…|テーマや対象、時間または資料を入力…
import|导入文件|匯入檔案|Import|読み込み
local|本地排版|本機排版|Local|自動整形
ai|AI 生成|AI 產生|AI writer|AI 生成
generate|生成 PPT|產生 PPT|Create slides|作成
optics|光的折射|光的折射|Light refraction|光の屈折
sky|互动课堂|互動課堂|Science lesson|授業
try|打开示例|開啟範例|Try example|作例を開く
example|从示例开始|從範例開始|Start with an example|作例から始める
article|产品介绍|產品介紹|Product demo|製品紹介
report|季度复盘|季度回顧|Quarterly review|四半期報告
reportTitle|本季度的产品进展|本季產品進度|Product highlights|今期の進捗
slide|页|頁|slides|枚
sponsor|赞助商|贊助商|Sponsors|スポンサー
shop|AI 会员代充|AI 會員代儲|AI Memberships|AI サブスク代行
apiPitch|用一个接口调用 GPT、Claude、Gemini 等模型。|透過單一介面呼叫 GPT、Claude、Gemini 等模型。|Use GPT, Claude and Gemini through one API.|ひとつの API から GPT、Claude、Gemini を利用できます。
shopPitch|开通或续费 ChatGPT、Claude、Gemini 会员。|開通或續訂 ChatGPT、Claude、Gemini 會員。|Start or renew a ChatGPT, Claude or Gemini subscription.|ChatGPT、Claude、Gemini の新規契約や更新をサポート。
apiCTA|查看接入方式|查看串接方式|Explore the API|接続方法を見る
shopCTA|查看会员套餐|查看會員方案|View plans|プランを見る
api|AI API 中转站|AI API 中轉站|AI API Gateway|AI API ゲートウェイ
install|安装 PPT 制作 Skill|安裝 PPT 製作 Skill|Install Skill|Skill を導入
copy|复制提示词|複製提示詞|Copy prompt|コピー
copied|已复制|已複製|Copied|コピーしました
skillInfo|复制给能安装 Skill、运行 Node.js 的 AI 助手。|複製給能安裝 Skill、執行 Node.js 的 AI 助手。|Send this to an assistant with Skill support and Node.js access.|Skill を導入でき Node.js が使える AI に送ります。
examplePrompt|试用提示词|試用提示詞|Try it|使用例
empty|请先输入内容，或选择下方示例。|請先輸入內容，或選擇下方範例。|Add text or open an example below.|テキストを入力するか作例を開いてください。
bad|请检查文件格式和内容|請檢查檔案格式和內容|Check the file and contents|ファイル形式と内容を確認してください
large|文件过大|檔案過大|File is too large|ファイルが大きすぎます
new|新演示|新簡報|Untitled|新しい資料
back|回到首页|返回首頁|Home|ホーム
save|下载项目|下載專案|Project file|プロジェクト
play|放映|放映|Present|再生
export|导出|匯出|Export|出力
add|新增一页|新增一頁|Add slide|ページ追加
remove|删除|刪除|Delete|削除
prev|上一页|上一頁|Previous slide|前のページ
next|下一页|下一頁|Next slide|次のページ
moveup|上移|上移|Move up|上へ
movedown|下移|下移|Move down|下へ
duplicate|复制此页|複製此頁|Duplicate|複製
undo|撤销|復原|Undo|元に戻す
redo|重做|重做|Redo|やり直す
lock|锁定此页|鎖定此頁|Lock|ロック
unlock|解锁此页|解鎖此頁|Unlock|解除
theme|主题|主題|Theme|テーマ
iris|鸢尾紫|鳶尾紫|Iris|アイリス
ocean|深海蓝|深海藍|Ocean|オーシャン
layout|版式|版面|Layout|レイアウト
edit|编辑页面|編輯頁面|Edit slide|編集
title|标题|標題|Title|タイトル
body|正文|內文|Content|本文
notes|演讲备注|演講備註|Speaker notes|発表者ノート
notesHelp|写给自己看的讲稿…|寫給自己的講稿…|Notes for the presenter…|発表者向けのメモ…
bodyHelp|每行一个要点|每行一個要點|One point per line|1 行に 1 項目
chartHelp|每行写「名称｜数字」，使用半角竖线|每行填名稱和數字，半形豎線分隔|Label and number per line, pipe-separated|名前と数値を半角の縦線で区切る
tableHelp|首行为表头，用半角竖线分列|首列為表頭，半形豎線分欄|Header first, pipe-separated cells|先頭行は見出し、半角縦線区切り
quizHelp|第一行为正确答案，放映时打乱|第一行為正確答案，放映時打亂|First line is correct. Options reorder on display.|先頭行が正解。表示順は変わります
cover|封面|封面|Cover|表紙
bullets|要点|重點|Key points|要点
steps|步骤|步驟|Steps|手順
compare|对比|對比|Compare|比較
image|图文|圖文|Image|画像
chart|柱状图|長條圖|Bar chart|棒グラフ
table|表格|表格|Table|表
quiz|选择题|選擇題|Quiz|クイズ
pic|上传或替换图片|上傳或替換圖片|Choose image|画像を選択
student|学生版|學生版|Student version|生徒用
speaker|带备注|含備註|With notes|ノート付き
pdf|打印 / 保存 PDF|列印 / 儲存 PDF|Print / Save PDF|印刷 / PDF 保存
working|正在生成…|正在產生…|Working…|処理中…
localSaved|已存到本机|已存至本機|Saved locally|保存済み
saveFail|未保存，请下载项目|未儲存，請下載專案|Not saved. Download project.|未保存。ファイルを保存してください
emptyTitle|请填写标题|請填寫標題|Missing title|タイトルがありません
needImage|请先上传图片|請先上傳圖片|Add an image|画像を追加
tooLong|内容较长，建议拆页|內容較長，建議分頁|Consider splitting this page|ページの分割を推奨
badChart|请填 1–6 组名称和数字|請填 1–6 組名稱和數字|Enter 1–6 name and number pairs|名前と数値を 1–6 組入力
badTable|2–6 行，2–6 列，每行列数一致|2–6 行，2–6 欄，各行欄數一致|2–6 rows and columns, equal width|2–6 行、各行 2–6 列
badQuiz|输入 2–4 行不同选项|輸入 2–4 行不同選項|Add 2–4 distinct answers|異なる選択肢を 2–4 行入力
badCompare|至少填写两行|至少填寫兩行|Enter at least two lines|2 行以上入力
aiPrivacy|使用你指定的 AI 接口|使用你指定的 AI 介面|Uses your AI endpoint|指定の AI 接続先を使用
privacy|浏览器本地处理 · 无需登录|瀏覽器本機處理 · 無需登入|Local formatting · No sign-in|ローカル整形 · ログイン不要
apiInfo|点击生成会把输入发到你指定的接口。密钥仅在当前页面内存中使用。|按產生會將輸入傳至指定的介面。金鑰只留在此頁記憶體。|Generate sends input to this endpoint. The key stays in page memory.|生成時に入力を指定先へ送信します。キーはメモリのみで保持。
model|模型名称|模型名稱|Model name|モデル名
error|生成失败，请检查内容、接口与跨域设置。|產生失敗，請檢查內容、介面與跨域。|Generation failed. Check input, endpoint and CORS.|生成できません。入力、接続先と CORS を確認してください。
rewrite|AI 重写本页|AI 重寫本頁|Rewrite with AI|AI で書き換え
close|关闭|關閉|Close|閉じる
reset|替换当前草稿？请先下载要保留的项目。|取代目前草稿？請先下載要保留的專案。|Replace current draft? Save a project copy first.|編集中の原稿を置き換えますか？必要なら先に保存してください。
download|下载 Skill|下載 Skill|Download Skill|Skill を保存`
const map = Object.fromEntries(
  table.split('\n').map((row) => {
    let [k, ...e] = row.split('|')
    return [k, pick(...e)]
  }),
)
export const t = (k) => map[k] || k
