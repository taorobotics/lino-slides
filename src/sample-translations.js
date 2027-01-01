export const pitch = {
  'zh-Hant': `# 雲棧物流
市區併車配送 · 模擬提案
> 雲棧物流是虛構團隊。我們用一家連鎖超市的模擬帳單，評估在準時到貨的前提下可以省下多少車次。

## [compare] 兩輛半滿的貨車開往同一條街
各倉出車
兩座倉庫各派一輛車
同一家門市分兩次收貨
依到貨時段併車
同方向、同溫層的訂單合併
門市在約定時段一次收貨
> 想像早上八點，兩批常溫貨先後抵達。兩輛車都沒裝滿，店員卻要簽收兩次。這就是我們想解決的問題。

## [steps] 哪些訂單可以併車
依收貨時段和溫層分組
核對載重、容積與繞路時間
調度員確認後才派車
> 多跑一站就會錯過收貨時段時，即使還有空位也得分車。調度員可否決建議並記錄原因。

## [chart] 三區每天可少跑 4 車次
東區現況|8
東區目標|6
南區現況|7
南區目標|6
西區現況|5
西區目標|4
> 回放模擬訂單後，三區總計從 20 車次減至 16 車次。東區單獨省下兩趟，適合優先試辦。

## [table] 每月預估淨省人民幣 2.4 萬元
項目|現況|併車目標
每日車次|20|16
月運費|15 萬元|12 萬元
月服務費|0 元|0.6 萬元
月總成本|15 萬元|12.6 萬元
> 以每月 25 天、每趟人民幣 300 元計算，每月少跑 100 趟，扣除服務費後總成本降低 16%。額外裝卸費要另外追蹤。

## [steps] 先在東區試辦四週
第一週記錄車次與準時率
第二週用相同訂單模擬併車
後兩週實際配送並逐單檢討
> 今天想爭取一區的試辦機會。東區日均不超過 6 車次、準時率不下降，而且計入裝卸費後仍有節省，才考慮擴大試辦。`,
  en: `# CloudDock
Urban delivery · Fictional pitch
> CloudDock is a fictional logistics team. We will use a simulated grocery bill to see how many trips a chain could cut while keeping its delivery promises.

## [compare] Two half-empty trucks on the same street
Dispatch by depot
Each depot sends a truck
One store receives two loads
Dispatch by time slot
Pool compatible freight
The store signs once
> Picture a grocery clerk signing for two small deliveries at eight in the morning. Both loads are dry goods, and both trucks have room to spare.

## [steps] Which orders can share a truck?
Match time slots and temperature needs
Check capacity and detour time
Ask the dispatcher to approve
> Split a load if one more stop would break a time window. Let the dispatcher reject a route and record the reason.

## [chart] Four fewer trips a day across three zones
East now|8
East goal|6
South now|7
South goal|6
West now|5
West goal|4
> Replaying simulated orders takes the daily total from 20 trips to 16. The East zone accounts for half the savings. Start there.

## [table] Projected monthly savings of CNY 24,000
Item|Today|Target
Daily trips|20|16
Freight|150,000|120,000
Service fee|0|6,000
Total CNY|150,000|126,000
> At CNY 300 per trip over 25 delivery days, 100 fewer trips save CNY 30,000. After fees the projected reduction is 16%. Track extra handling separately.

## [steps] A four-week pilot in the East
Week 1, log trips and punctuality
Week 2, replay the same orders
Weeks 3–4, test on live routes
> Approve one zone today. Expand only if daily trips average six or fewer, punctuality holds and savings survive the extra handling charges.`,
  ja: `# 雲桟物流
都市配送の共同化 · 架空の提案
> 雲桟物流は架空の会社です。スーパーの模擬データを使い、納品時間を守りながら何便減らせるかを検討します。

## [compare] 同じ通りに半積みのトラックが2台
倉庫別の配車
2つの倉庫から1台ずつ出発
同じ店舗で荷受けが2回
時間帯別の配車
同じ方面と温度帯の荷物を混載
指定時間内にまとめて納品
> 朝8時、同じ店舗に常温の商品が続けて届きます。どちらの車にも空きがあるのに、店員は2回も検品に呼ばれます。

## [steps] 混載できる注文の条件
納品時間と温度帯で分類
積載量と迂回時間を確認
配車担当者の承認後に出発
> 立ち寄り先を増やすと遅れる場合は別便にします。担当者が見送った理由も記録します。

## [chart] 3地区で1日4便を削減できる見込み
東・現状|8
東・目標|6
南・現状|7
南・目標|6
西・現状|5
西・目標|4
> 模擬注文の再現では合計20便から16便に減りました。削減分の半分を占める東地区から始めます。

## [table] 月間コストを2万4千元削減
項目|現状|目標
1日の便数|20|16
月間運賃|15万元|12万元
月額利用料|0元|6千元
月間総額|15万元|12万6千元
> 中国元で試算しました。月25日、1便300元で100便分の3万元を節約し、利用料を差し引くと16%の削減です。追加の荷役費は別途確認します。

## [steps] 東地区で4週間の試験運行
第1週は便数と定時率を記録
第2週は同じ注文で混載を試算
後半2週は実走して検証
> まず1地区での試験を提案します。1日平均6便以内で定時率を維持し、荷役費込みでも費用が下がれば他地区に広げます。`,
}

export const research = {
  'zh-Hant': `# 城市通勤觀察
240 份通勤日誌 · 模擬研究
> 這座城市與研究樣本均為虛構。請大家想一想，為了準時打卡，出門時通常會多預留幾分鐘？

## 從住家門口算到辦公桌
240 人各記錄一次平日早上通勤
計入步行、候車、轉乘和乘車時間
依轉乘次數比較單程所需時間
> 樣本來自同一座辦公園區，無法代表全市。每人只記一趟，組內差距無法說明個人每天的變化。

## [table] 轉乘兩次的典型行程接近一小時
轉乘次數|人數|中位數|第 90 百分位
直達|60|31 分鐘|45 分鐘
一次|120|43 分鐘|65 分鐘
兩次|60|58 分鐘|94 分鐘
> 轉乘一次的 120 人占樣本一半。第 90 百分位代表約九成紀錄不超過這個時間。請留意最後一列的 94 分鐘。

## [chart] 較慢行程多花幾分鐘
直達|14
轉乘一次|22
轉乘兩次|36
> 各組的第 90 百分位減去中位數，轉乘兩次組相差 36 分鐘，比直達組多 22 分鐘。仍需考慮距離等其他條件。

## [compare] 時間花在站內還是站外
站內轉乘
記錄下車到再次上車的時間
標出步行與排隊時間
站外接駁
記錄出站到園區入口的時間
標出等接駁車的時間
> 若瓶頸在站內，可以先看轉乘動線。若在站外，園區可以調整接駁車班次。目前的總時長還不足以決定做法。

## [steps] 下一輪追蹤同一批通勤者
每組邀請 15 人連續記錄 5 天
配對相近距離與出發時段
分段比較每人的時間變化
> 目標是 45 人的 225 趟紀錄。先找出等待集中的路段，再討論是否調整接駁車時刻。`,
  en: `# City Commutes
240 diaries · Simulated study
> This city and its commuters are fictional. Ask the room how much extra time they leave to arrive at work on time.

## From the front door to the desk
240 people logged one weekday morning each
The clock ran through walks, waits and rides
We grouped trips by number of transfers
> Everyone works at one office park. This sample cannot represent the city. One trip per person also tells us little about day-to-day variation for one rider.

## [table] A typical two-transfer trip takes nearly an hour
Transfers|Riders|Median|90th pct.
None|60|31 min|45 min
One|120|43 min|65 min
Two|60|58 min|94 min
> Half the sample changed once. The last column gives the time within which roughly nine in ten trips finished. Note the 94 minutes for two transfers.

## [chart] Minutes between the median and the 90th percentile
Direct|14
One change|22
Two changes|36
> Subtract the median from the last column. The gap for two transfers is 36 minutes, 22 more than for direct trips. The comparison alone cannot establish a cause.

## [compare] Where does the wait build up?
Inside the station
Time the transfer
Separate walking from queues
Outside the station
Time the trip to the park gate
Isolate the shuttle wait
> A transfer problem calls for a look at station paths. A long wait outside could justify moving the shuttle departure. The totals alone do not tell us which to try.

## [steps] Follow the same commuters for a week
Recruit 15 per group for five days
Match distance and departure time
Compare daily changes by segment
> Our target is 225 trips from 45 riders. Find where delays cluster before changing a shuttle schedule.`,
  ja: `# 都市の通勤事情
240人の通勤記録 · 模擬調査
> 架空の都市と通勤データを使います。始業に遅れないよう、普段何分早めに家を出るか聞いてください。

## 自宅の玄関から職場の席まで
240人が平日の朝に1回ずつ記録
徒歩、待ち時間、乗り換え、乗車を含む
乗り換え回数別に片道の時間を比較
> 全員が同じオフィス街に勤務しています。都市全体の傾向や個人の日ごとの変動は、この記録だけでは分かりません。

## [table] 乗り換え2回の中央値は約1時間
乗り換え|人数|中央値|90%点
直通|60|31分|45分
1回|120|43分|65分
2回|60|58分|94分
> 半数の120人が1回乗り換えています。右端は約9割の人が到着するまでの時間です。最下段の94分に注目します。

## [chart] 中央値から90%点までの差は何分か
直通|14
乗り換え1回|22
乗り換え2回|36
> 各組で90%点から中央値を引きます。2回の組は36分で、直通より22分長くなります。乗り換え自体が原因だとはまだ言えません。

## [compare] 待ち時間は駅の中か外か
駅構内
降車から次の乗車まで計測
移動と行列を分けて記録
駅の外
改札から職場の入口まで計測
送迎バスの待ち時間を記録
> 構内なら乗り換え経路を、駅の外なら送迎バスの時刻を見直します。総時間だけでは対策を選べません。

## [steps] 同じ人を5日間追跡する
各組15人に5日間の記録を依頼
移動距離と出発時刻をそろえる
区間別に個人の日々の変化を比較
> 45人から合計225回の記録を集める計画です。遅れが集中する区間を確かめてから、送迎バスの時刻を検討します。`,
}

export const launch = {
  'zh-Hant': `# 浮光聲學
H1 耳罩式耳機 · 概念發表
> 浮光聲學與 H1 均為虛構概念，問卷為模擬資料。請大家想一想，上一次戴著耳機被人叫住時做了什麼？

## [chart] 120 人試戴時最想改善的地方
久戴夾耳|54
聽不清周遭|42
操作易誤觸|24
> 每人只能選一項。夾耳占 45%，聽不清周遭占 35%，誤觸占 20%。今天的體驗依這個順序安排。

## [compare] 一副耳機的兩種日常
專心工作
加寬頭帶分散壓力
耳墊留出鏡腳凹槽
臨時交談
按實體鍵開啟通透模式
再按一次回到音樂
> 先展示鏡腳放進凹槽的樣子，再戴著耳機和同事交談。這些都是待試戴確認的設計目標。

## [steps] 安排一次 90 秒的試聽
30 秒調整頭帶與鏡腳
40 秒播放同一段人聲
20 秒摸索按鍵並與店員交談
> 讓來賓自己選擇舒適音量。最後請他們不看按鍵直接操作，觀察第一次能否找到按鈕，再聽聽他們的形容。

## [table] 兩款配色共用相同聲學設計
首發配色|耳罩|頭帶|試戴機
日落橙|暖橙|砂金|8 台
月影灰|岩灰|霧銀|4 台
> 兩款使用相同單體。12 台試戴機分給兩家門市，每家配置 4 台橙色和 2 台灰色。

## [steps] 把試聽延長到一個工作日
兩家門市各招募 6 人
記錄佩戴 30 分鐘及 4 小時的感受
收回耳機並確認壓痛位置
> 90 秒難以驗證長時間佩戴的舒適度。讓 12 位體驗者帶回辦公桌，依有無戴眼鏡整理意見，再決定如何修改耳墊。`,
  en: `# Halo Audio
H1 headphones · Concept launch
> Halo Audio and H1 are fictional. We use simulated feedback. Ask people to recall the last time someone interrupted them while they were wearing headphones.

## [chart] What 120 listeners wanted to fix first
Ear pressure|54
Missed speech|42
False taps|24
> Each person chose one issue. Pressure took 45% of votes, missed speech 35% and accidental taps 20%. That sets our demo order.

## [compare] One pair for two moments
Focused work
A wide band spreads the load
Grooves make room for glasses
A quick conversation
Press once for ambient sound
Press again to return to music
> Show where a glasses arm sits in the groove. Then talk to a teammate with the headphones on. These are design goals to test in person.

## [steps] A 90-second listening session
30 sec to adjust the band and glasses
40 sec with the same vocal track
20 sec to switch modes and talk
> Let the visitor set a comfortable volume. Can they find the switch by touch on the first try? Ask what they heard change.

## [table] Two finishes share the same acoustic design
Finish|Cups|Band|Demo units
Sunset|Orange|Gold|8
Moonlight|Slate|Silver|4
> Both finishes use the same drivers. Split the 12 demo units between two stores, with four orange and two grey pairs at each.

## [steps] Extend the trial to a working day
Recruit six visitors per store
Check fit at 30 minutes and four hours
Collect each pair and map pressure points
> A short demo cannot establish long-term comfort. Let all 12 people try H1 at their desks. Compare feedback from glasses wearers with other listeners before refining the pads.`,
  ja: `# 浮光音響
H1 ヘッドホン · コンセプト発表
> 浮光音響とH1は架空の企画です。調査には模擬データを使います。ヘッドホンを着けたまま話しかけられた場面を思い出してください。

## [chart] 試着した120人が最も改善したい点
耳の圧迫感|54
周囲の聞き取り|42
誤操作|24
> 1人1項目を選んだ設定です。圧迫感が45%、周囲の聞き取りが35%、誤操作が20%です。この順に紹介します。

## [compare] 仕事と会話をひとつのヘッドホンで
机に向かうとき
幅広のバンドで圧力を分散
パッドに眼鏡のつる用の溝
声をかけられたとき
ボタンで外音を取り込む
もう一度押して音楽に戻る
> 眼鏡のつるが収まる位置を示し、着けたまま隣の人と話します。設計上の狙いを来場者に試してもらいましょう。

## [steps] 90秒で試せる店頭デモ
30秒でバンドと眼鏡を調整
40秒間同じ歌声を試聴
20秒でボタンを探し会話を試す
> 音量は来場者に選んでもらいます。目で見ずにボタンを見つけられるか確認し、音の違いを聞いてください。

## [table] 2色に共通の音響設計
カラー|カップ|バンド|試聴機
夕焼け|オレンジ|ゴールド|8台
月影|グレー|シルバー|4台
> 両色とも同じドライバーを採用する想定です。2店舗にそれぞれオレンジを4台、グレーを2台ずつ配置します。

## [steps] オフィスで一日試す
2店舗で各6人を募集
30分後と4時間後に装着感を記録
返却時に痛みのある位置を確認
> 90秒では長時間の装着感まで分かりません。12人に職場で試してもらい、眼鏡の有無で感想を分けてパッドの改良に役立てます。`,
}
