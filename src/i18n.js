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
sampleCount|{n} 套示例|{n} 套範例|{n} examples|{n} 件の作例
byUse|按场景筛选|依情境篩選|Filter examples|用途で絞り込み
periwinkle|雾霭蓝|霧藍|Periwinkle|藤色
champagne|香槟金|香檳金|Champagne|シャンパン
sunrise|朝霞红|朝霞紅|Sunrise|朝焼け
matcha|抹茶绿|抹茶綠|Matcha|抹茶
volt|极光绿|極光綠|Aurora|オーロラ
blueprint|蓝图|藍圖|Blueprint|青写真
marigold|向日葵|向日葵|Sunflower|向日葵
claret|勃艮第红|勃艮第紅|Burgundy|ボルドー
bronze|古铜棕|古銅棕|Bronze|ブロンズ
berry|莓果紫|莓果紫|Berry|ベリー
spectrum|光谱紫|光譜紫|Spectrum|スペクトル
lemon|柠檬黄|檸檬黃|Lemon|レモン
mint|薄荷青|薄荷青|Mint|ミント
article|产品介绍|產品介紹|Product demo|製品紹介
report|季度复盘|季度回顧|Quarterly review|四半期報告
reportTitle|本季度的产品进展|本季產品進度|Product highlights|今期の進捗
slide|页|頁|slides|枚
jump|跳转到指定页|跳至指定頁|Go to slide|スライドへ移動
targetCount|目标页数|目標頁數|Target length|目標枚数
autoCount|自动|自動|Auto|自動
batchInfo|先生成大纲再分批写作，共请求 {n} 次。每次都会发送原稿，可能产生费用。|先產生大綱再分批撰寫，共請求 {n} 次。每次都會傳送原稿，可能產生費用。|Outline and batches take {n} requests. Each sends the source and may incur charges.|構成と本文の作成で計 {n} 回原稿を送信し、利用料がかかる場合があります。
replaceSource|用导入的文件替换输入框中的内容？|用匯入的檔案取代輸入框內容？|Replace the current input with this file?|入力内容をファイルの内容に置き換えますか？
planning|正在梳理大纲…|正在整理大綱…|Planning the outline…|構成を作成中…
written|已完成|已完成|Completed|作成済み
formatError|模型返回的页数或格式不符。原稿已保留，可调整要求后重试。|模型回傳的頁數或格式不符。已保留原稿，可調整要求後重試。|The model returned an unexpected format or length. Your draft is unchanged.|生成結果の形式または枚数が異なります。元の原稿は保持されています。
restartInfo|重新生成会从大纲开始，可能再次计费。|重新產生會從大綱開始，可能再次計費。|Retrying starts with a new outline and may incur more charges.|再生成は構成からやり直すため、再度料金がかかる場合があります。
atCapacity|已达到 100 页上限，可先删除不需要的页面。|已達到 100 頁上限，可先刪除不需要的頁面。|100-slide limit reached. Remove a slide to add another.|上限の 100 枚です。追加の前に不要なスライドを削除してください。
sponsor|赞助商|贊助商|Sponsors|スポンサー
shop|AI 会员代充|AI 會員代儲|AI Memberships|AI サブスク代行
apiPitch|用一个接口调用 GPT、Claude、Gemini 等模型。|透過單一介面呼叫 GPT、Claude、Gemini 等模型。|Use GPT, Claude and Gemini through one API.|ひとつの API から GPT、Claude、Gemini を利用できます。
shopPitch|开通或续费 ChatGPT、Claude、Gemini 会员。|開通或續訂 ChatGPT、Claude、Gemini 會員。|Start or renew a ChatGPT, Claude or Gemini subscription.|ChatGPT、Claude、Gemini の新規契約や更新をサポート。
apiCTA|查看接入方式|查看串接方式|Explore the API|接続方法を見る
shopCTA|查看会员套餐|查看會員方案|View plans|プランを見る
apiSponsor|AI API 中转站|AI API 中轉站|AI API Gateway|AI API ゲートウェイ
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
api|配置 API|設定 API|Set up API|API 設定
apiTitle|AI 接口配置|AI 介面設定|AI API settings|AI API 設定
configured|API 已配置|API 已設定|API set|API 設定済み
apiInfo|本地排版无需密钥。AI 生成和重写按所选服务商的规则计费。|本機排版無需金鑰。AI 產生和改寫依所選服務商的規則計費。|Local formatting needs no key. Your provider may charge for generation and rewrites.|ローカル整形にはキーは不要です。AI 生成や書き換えには各サービスの料金が適用されます。
apiMemory|密钥仅在当前页面内存中使用，刷新即清除。|金鑰僅在目前頁面的記憶體中使用，重新整理即清除。|Your key stays in memory for this page and clears on reload.|キーはこのページのメモリだけに保持し、再読み込み時に消去します。
apiHint|支持 OpenAI 兼容的 Base URL 或完整的 /chat/completions 地址。|支援 OpenAI 相容的 Base URL 或完整的 /chat/completions 網址。|Enter an OpenAI-compatible base URL or a full /chat/completions URL.|OpenAI 互換のベース URL または /chat/completions を含む URL を入力してください。
apiSave|保存配置|儲存設定|Save settings|設定を保存
apiSaved|配置已保存，可选择「AI 生成」制作 PPT。|已儲存設定，可選擇「AI 產生」製作 PPT。|Settings saved. Choose AI writer to create slides.|設定を保存しました。AI 生成を選択してスライドを作成できます。
apiSavedAI|配置已保存，点击「生成 PPT」开始制作。|已儲存設定，按「產生 PPT」開始製作。|Settings saved. Select Create slides to start.|設定を保存しました。「作成」を押すと生成が始まります。
apiClear|清除配置|清除設定|Clear settings|設定を消去
apiCleared|已清除 API 配置|已清除 API 設定|API settings cleared|設定を消去しました
provider|服务商|服務商|Provider|サービス
aliyun|阿里云百炼|阿里雲百煉|Alibaba Cloud Model Studio|Alibaba Cloud Model Studio
silicon|硅基流动|矽基流動|SiliconFlow|SiliconFlow
customApi|自定义（OpenAI 兼容）|自訂（OpenAI 相容）|Custom (OpenAI compatible)|カスタム（OpenAI 互換）
apiRoute|由 Lino PPT 作者运营，可用同一把密钥切换多个模型。|由 Lino PPT 作者營運，可用同一把金鑰切換多個模型。|Run by the creator of Lino PPT. One key works across models.|Lino PPT の作者が運営しています。1 つのキーで複数のモデルを利用できます。
address|接口地址|介面網址|Base URL|接続先 URL
keyLink|获取密钥|取得金鑰|Get API key|キーを取得
pasteKey|粘贴当前服务商的 API Key|貼上目前服務商的 API Key|Paste the provider’s API key|サービスの API キーを貼り付け
optionalKey|无鉴权的接口可留空|無需驗證的介面可留空|Optional for endpoints without authentication|認証が不要な場合は空欄
showKey|显示密钥|顯示金鑰|Show key|キーを表示
hideKey|隐藏密钥|隱藏金鑰|Hide key|キーを隠す
apiInvalid|请检查接口地址，使用 HTTPS 或本地服务地址，不含参数。|請檢查介面網址，使用 HTTPS 或本機服務網址，不含參數。|Use an HTTPS or localhost API URL without query parameters.|クエリを含まない HTTPS または localhost の URL を入力してください。
apiFields|请检查模型 ID 和密钥。密钥只填在 API Key 栏。|請檢查模型 ID 和金鑰。金鑰只填在 API Key 欄。|Check the model ID and key. Enter the key only in the API Key field.|モデル ID とキーを確認してください。キーは API Key 欄にのみ入力します。
apiTarget|内容将发送至|內容將傳送至|Content will be sent to|送信先
apiAuth|服务商拒绝了请求，请检查密钥和模型权限。|服務商拒絕了請求，請檢查金鑰和模型權限。|Access denied. Check your API key and model permissions.|API キーとモデルの利用権限を確認してください。
apiLimit|请求受限，请检查额度或稍后重试。|請求受限，請檢查額度或稍後再試。|Check your quota or try again later.|利用枠を確認するか、時間をおいて再試行してください。
apiModel|请核对服务商提供的接口地址和模型 ID。|請核對服務商提供的介面網址和模型 ID。|Check your provider’s endpoint and model ID.|接続先とモデル ID を確認してください。
rewriteHint|改写要求|改寫要求|Rewrite instructions|書き換えの指示
midnight|星夜紫|星夜紫|Midnight|ミッドナイト
garnet|绛红金|緋紅金|Garnet|ガーネット
steel|钛银蓝|鈦銀藍|Steel|スチール
jade|翡翠绿|翡翠綠|Jade|翡翠
atlas|图谱蓝|圖譜藍|Atlas|アトラス
amber|琥珀橙|琥珀橙|Amber|アンバー
model|模型 ID|模型 ID|Model ID|モデル ID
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
