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

## [table] 運費賬單是怎么算出來的
參數|取值|依據
結算天數|25 天|配送日歷
單車費用|300 元|模擬合同
少跑車次|100 趟|4 × 25
> 先把計價方式說清楚。按月包車的客戶不能直接套用這個公式。

## [chart] 每天少跑幾趟才劃算
少 1 趟|1500
少 2 趟|9000
少 3 趟|16500
少 4 趟|24000
> 縱軸對應每天減少的車次，數值是扣除每月 6000 元服務費后的月節省額，尚未扣額外裝卸費。

## [compare] 第一批客戶怎么選
適合先試
固定到店時段
按車次結算
暫緩接入
隨到隨卸的急單
固定整月包車
> 請銷售先看一張真實賬單，再決定是否安排演示。

## [steps] 只取排車需要的字段
匯出訂單號和到店時段
補全重量、體積和溫層
用門市編號關聯配送路線
> 排車無需收貨人的姓名和聯系方式。示范表只用門市編號。

## [table] 早班的三張訂單
訂單|到店時段|溫層
A17|08:00–09:00|常溫
B05|08:30–09:00|常溫
C09|08:30–09:00|冷藏
> 三單送往同一家店。先找時間重疊的兩張常溫單。

## [bullets] 把候選路線交給調度員
A17 與 B05 可選 08:40 到店
C09 保留原冷藏路線
確認車輛余量后才能發車
> 時間和溫層相符只代表有機會合單，仍要檢查實際裝載條件。

## [compare] 途中臨時加單怎么辦
還有調度余量
重新核對繞行時間
經司機確認再更新順序
已逼近到店時限
保留原路線
新訂單單獨派車
> 不要讓一筆新訂單拖累已經確認的到店承諾。

## [steps] 讓門市也能核對合單
發車時同步預計到達時間
到店后按原單號分別簽收
出現差異時追到具體倉庫
> 合單只改變運輸安排，收貨記錄依然一單一條。

## [table] 試點每周看哪三項
指標|記錄人|檢查方式
日均車次|調度員|出車單
準時率|門市|簽收時間
新增費用|財務|裝卸賬單
> 準時率統一按約定時間內簽收的原始訂單占比計算。

## [chart] 裝卸加價后的月凈節省額
無加價|24000
加 4000 元|20000
加 8000 元|16000
> 三種情景都假設每天少跑四趟。請把實際月裝卸增量代入。

## [compare] 先做一次不影響配送的演練
實際派車
保留原班次
照常記錄簽收
模擬排車
用同一份訂單計算
對比線路和成本
> 演練階段不給司機發送模擬路線，避免兩個版本混用。

## [bullets] 給調度員保留退出機制
異常訂單可以拆回原路線
拒絕建議時選擇具體原因
連續遲到就暫停該條線路
> 每周把拒絕原因按載重、繞行和門市要求分組，優先修正規則。

## [table] 從東區擴到全城的順序
區域|每天預計少跑|進入條件
東區|2 趟|完成演練
南區|1 趟|東區達標
西區|1 趟|倉庫就緒
> 各區分開驗收。東區的結果不能代替南區的試點。

## [bullets] 試點啟動要備齊什么
一份去除個人資訊的歷史訂單
一位能調整線路的調度負責人
一家愿意核對簽收時刻的門市
> 當場確認誰提供訂單、誰安排司機、誰整理門市意見。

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

## [table] Rebuilding the invoice
Item|Value|Source
Days|25|Calendar
CNY per trip|300|Mock contract
Fewer runs|100|4 × 25
> A fixed monthly fleet contract needs a different calculation.

## [chart] Monthly savings in CNY by daily trips avoided
1 run|1500
2 runs|9000
3 runs|16500
4 runs|24000
> Subtract CNY 6,000 in monthly fees. Handling is still excluded.

## [compare] Who should try it first?
Start here
Fixed receiving windows
Pay per trip
Defer
Urgent orders
Monthly fleet fee
> Review an invoice before booking a demo.

## [steps] A minimal order file
Export order IDs and time slots
Add weight, volume and temperature
Join routes by store ID
> No recipient names or phone numbers are needed for this demonstration.

## [table] Three orders for the morning
ID|Window|Class
A17|08:00–09:00|Ambient
B05|08:30–09:00|Ambient
C09|08:30–09:00|Chilled
> All go to one store. Find the overlapping ambient orders.

## [bullets] The dispatcher decides
A17 and B05 could arrive at 08:40
Keep C09 on the chilled route
Verify spare capacity before dispatch
> An overlap is a candidate. The dispatcher still checks the load.

## [compare] Late additions
Time to spare
Check detour time
Confirm the new order with the driver
Window closing
Keep the existing route
Dispatch separately
> Protect promises made to existing stops.

## [steps] One van, separate receipts
Share the arrival estimate
Sign for each original order
Trace discrepancies to their depot
> Keep the original order history after consolidation.

## [table] Weekly checks
Metric|Owner|Record
Trips|Dispatch|Trip logs
On time|Store|Receipt time
New costs|Finance|Invoices
> Measure punctuality per original order within its agreed window.

## [chart] Net savings after handling in CNY
No extra cost|24000
Extra 4000|20000
Extra 8000|16000
> All three scenarios assume four fewer trips a day.

## [compare] Rehearse without changing deliveries
Live routes
Keep schedules
Log receipts
Simulation
Replay identical orders
Compare routes and costs
> Do not send simulated routes to drivers.

## [bullets] A route back to normal
Split an exception back out
Record why a route was rejected
Pause routes with recurring delays
> Group rejections by load, detour and receiving constraints.

## [table] Expansion sequence
Zone|Runs saved|Gate
East|2 per day|Rehearsal
South|1 per day|East passes
West|1 per day|Depot ready
> Evaluate each zone independently.

## [bullets] What we need to start
An anonymized order history
A dispatcher who can change routes
A store willing to verify receipt times
> Assign each responsibility before leaving the room.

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

## [table] 運賃の計算根拠
項目|数値|根拠
稼働日|25日|配送暦
便単価|300元|契約例
削減便数|100便|4 × 25
> 月額固定契約では別の計算が必要です。

## [chart] 削減便数ごとの月間節約額（元）
1日1便|1500
1日2便|9000
1日3便|16500
1日4便|24000
> 月額6千元の利用料を差し引きました。荷役費は別です。

## [compare] 最初の顧客候補
先行候補
納品枠が固定
便ごとの契約
見送り
緊急の配送
月額貸切
> 商談前に実際の請求書を確認します。

## [steps] 配車に必要な項目
注文番号と納品時間
重量と容積と温度帯
店舗番号で経路を照合
> 受取人の氏名や電話番号は使いません。

## [table] 朝便の注文例
番号|時間帯|温度帯
A17|08:00–09:00|常温
B05|08:30–09:00|常温
C09|08:30–09:00|冷蔵
> 同じ店舗へ向かう常温の2件を見つけます。

## [bullets] 配車担当が判断する
A17とB05は8時40分着が候補
C09は冷蔵便を維持
積載余力を確認して出発
> 候補が出ても積載条件の確認が必要です。

## [compare] 追加注文への対応
余裕あり
迂回時間を確認
運転手と順序を共有
余裕なし
元の経路を維持
追加便を手配
> 確定済みの納品時刻を優先します。

## [steps] 納品記録は注文別に残す
到着予定を共有
注文ごとに受領確認
差異は出荷倉庫まで追跡
> 配送をまとめても注文記録は分けます。

## [table] 毎週確認する3項目
指標|担当|記録
便数|配車|運行表
定時率|店舗|受領時刻
追加費用|経理|請求書
> 定時率は元の注文ごとに判定します。

## [chart] 追加荷役費と月間節約額（元）
追加なし|24000
4千元追加|20000
8千元追加|16000
> どの案も1日4便の削減が前提です。

## [compare] 実配送を変えずに試す
実際の便
現行の班を維持
受領を記録
模擬便
同じ注文を再計算
経路と費用を比較
> 試算経路は運転手に送りません。

## [bullets] 元の運用に戻す手順
例外は元の便に戻す
却下理由を記録
遅延が続けば中止
> 積載、迂回、店舗事情で理由を整理します。

## [table] 地区拡大の順序
地区|日次削減|条件
東|2便|演習完了
南|1便|東の達成
西|1便|倉庫準備
> 地区ごとに個別に評価します。

## [bullets] 試行に必要な準備
匿名化した受注履歴
経路を調整できる担当者
受領時刻を確認する店舗
> 会議中に役割を決めておきます。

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

## [chart] 每四人中有三人需要轉乘
直達|60
一次|120
兩次|60
> 三組合計 240 人，其中 180 人需要轉乘。

## [steps] 通勤日記如何記時
離開家門時記下出發時刻
每次上下車各記一次時間
抵達工位時結束記錄
> 同一個起止標準才能比較不同交通方式。

## [table] 一條 43 分鐘的樣本記錄
環節|起止時刻|分鐘
步行|07:32–07:40|8
首段乘車|07:40–07:55|15
站內轉乘|07:55–08:02|7
末段乘車|08:02–08:11|9
走到工位|08:11–08:15|4
> 這是虛構個案，用來演示怎么把總時間拆開。

## [chart] 這次通勤只有 24 分鐘在車里
車內|24
步行|12
轉乘|7
> 首段和末段合計 24 分鐘。只看車內時長會漏掉另外 19 分鐘。

## [compare] 典型一天和趕時間的早晨
平常出門
看同組中位數
理解一般耗時
重要會議
參考較慢行程
另留到場準備時間
> 群體分位數無法保證某個人準時到達。

## [table] 如果九點前要坐到工位
路線|按中位數出門|按 P90 出門
直達|08:29|08:15
轉乘一次|08:17|07:55
轉乘兩次|08:02|07:26
> 從九點倒推。這只是出發時刻的示算，沒有加上會前準備。

## [bullets] 不能把 27 分鐘全算給轉乘
兩次轉乘組中位數高出 27 分鐘
兩組乘客可能居住在不同距離
出發時間也可能影響擁擠程度
> 58 減 31 只是兩組的差值，不能解釋多換一趟車的代價。

## [steps] 剔除有疑問的記錄前先回訪
檢查時刻是否前后倒置
復核每段之和是否等于全程
把繞路辦事的行程單獨標記
> 異常長的通勤可能是真的，先問清楚再決定是否排除。

## [compare] 站臺排隊和班車等待要分開
站內排隊
從到達站臺開始計時
記錄錯過的班次
園區班車
從走出車站開始計時
記錄發車間隔
> 兩段時間分別由不同團隊負責改善。

## [bullets] 下一輪邀請誰參加
三組各選 15 位志愿者
優先覆蓋相近通勤距離
每組都保留早出門和晚出門的人
> 先核對三組的出發時段，避免把早晚高峰差異當成路線差異。

## [table] 連續記錄五天要收多少份
分組|人數|目標份數
直達|15|75
轉乘一次|15|75
轉乘兩次|15|75
合計|45|225
> 請假或居家辦公按缺測處理，不能寫成零分鐘。

## [steps] 把同一個人的五天放在一起
先算個人的典型時間
找出比平時更慢的那一天
核對增加的分鐘落在哪一段
> 這樣才能討論一個人每天面對的時間波動。

## [compare] 班車時刻要不要改
等待集中在園區接駁
挑選一條線路試調
觀察上下車人數
延誤集中在軌道轉乘
暫時保留班車時刻
提交站內步行記錄
> 這是一條決策規則，現有日記還不足以支持調班。

## [bullets] 向參與者交還什么結果
一張個人五日時間分布圖
一份移除個人標識的分組摘要
一份注明試調條件的改進清單
> 不收集家庭門牌號，展示路線時只用區域名稱。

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

## [chart] Three in four riders transfer
Direct|60
Once|120
Twice|60
> 180 out of 240 diaries include a transfer.

## [steps] How to log a commute
Record departure at the door
Log each boarding and exit
Stop the clock at the desk
> Use identical start and end points.

## [table] A 43-minute diary
Leg|Time|Min
Walk|07:32–07:40|8
Ride 1|07:40–07:55|15
Transfer|07:55–08:02|7
Ride 2|08:02–08:11|9
To desk|08:11–08:15|4
> This fictional diary illustrates the logging method.

## [chart] Minutes on and off the vehicle
Riding|24
Walking|12
Transfer|7
> The two rides leave 19 minutes outside the vehicle.

## [compare] Routine mornings and busy ones
Routine
Check the median
Understand usual travel time
Key meeting
Look at slower trips
Allow setup time
> Group percentiles cannot guarantee individual arrival.

## [table] Departure for a 9 am arrival
Route|Median|P90
Direct|08:29|08:15
One change|08:17|07:55
Two changes|08:02|07:26
> Subtract the trip time from nine, before any meeting preparation.

## [bullets] Why the gap is not a transfer penalty
The group medians differ by 27 minutes
Home distances may differ
Crowding varies by departure time
> The difference between 58 and 31 does not isolate transfers.

## [steps] Recheck unusual diaries
Look for reversed times
Sum the segments
Flag personal detours
> A long trip may be real. Verify before exclusion.

## [compare] Two kinds of waiting
Platform
Time from arrival
Count missed services
Office shuttle
Time from station exit
Record shuttle intervals
> Each delay belongs to a different operator.

## [bullets] Recruiting the follow-up group
Invite 15 from each route group
Match travel distances
Include early and late departures
> Check the departure mix before comparing routes.

## [table] A five-day target
Group|People|Trips
Direct|15|75
Once|15|75
Twice|15|75
Total|45|225
> A remote day is missing travel data, not a zero-minute ride.

## [steps] Compare each rider with themselves
Find the usual trip time
Pick a slower day
Locate the extra minutes
> Repeated trips reveal day-to-day variability.

## [compare] When to change the shuttle
Shuttle delays
Trial one route
Count boardings
Rail delays
Keep shuttle times
Share walking logs
> This is a future decision rule, not an observed outcome.

## [bullets] What participants receive
A personal five-day timeline
An anonymized group summary
A list of conditions for a trial
> Show districts only and omit home addresses.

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

## [chart] 4人中3人が乗り換える
直通|60
1回|120
2回|60
> 240人中180人に乗り換えがあります。

## [steps] 通勤日誌のつけ方
玄関で出発時刻を記入
乗降のたびに時刻を記録
職場の席で記録を終了
> 計測の起点と終点を統一します。

## [table] 43分の通勤例
区間|時刻|分
徒歩|07:32–07:40|8
乗車1|07:40–07:55|15
乗換|07:55–08:02|7
乗車2|08:02–08:11|9
徒歩|08:11–08:15|4
> 記録方法を示す架空の一例です。

## [chart] 車内にいたのは24分
乗車|24
徒歩|12
乗換|7
> 乗車時間だけでは19分を見落とします。

## [compare] 通常の日と会議の日
通常
中央値を見る
標準時間を把握
大事な会議
遅い例も確認
準備時間を確保
> 個人の到着を保証する数字ではありません。

## [table] 9時に着くための出発例
経路|中央値|P90
直通|08:29|08:15
乗換1回|08:17|07:55
乗換2回|08:02|07:26
> 9時から逆算し、準備時間は含めていません。

## [bullets] 27分の差をどう読むか
両群の中央値に27分の差
自宅からの距離も異なる
混雑は時間帯で変わる
> 58分と31分の差を乗換だけで説明できません。

## [steps] 気になる記録を再確認
時刻の逆転を確認
区間の合計を照合
寄り道を別に記録
> 長時間の記録も確認してから判断します。

## [compare] 待ち時間を二つに分ける
ホーム
到着から計測
見送った本数
送迎バス
駅出口から計測
運行間隔を記録
> 改善を担当する部署が異なります。

## [bullets] 追跡調査の参加者
各群から15人
通勤距離をそろえる
早発と遅発を含める
> 出発時間の偏りを確認します。

## [table] 5日間の調査目標
区分|人数|記録数
直通|15|75
1回|15|75
2回|15|75
計|45|225
> 在宅勤務日は0分とせず欠測扱いです。

## [steps] 一人ずつ5日分を比較
普段の所要時間を把握
遅かった日を選ぶ
増えた時間を区間別に確認
> 日ごとの変動を調べます。

## [compare] 送迎時刻の変更条件
送迎待ちが長い
1路線で試行
乗降人数を調査
鉄道の乗換が長い
送迎時刻は維持
徒歩記録を共有
> これは今後の判断基準です。

## [bullets] 参加者への報告
個人の5日間の分布
匿名のグループ集計
試行条件の一覧
> 住所は使わず地域名で示します。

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

## [bullets] 先從鏡腿上的一道印子說起
試戴前請來賓保持平時的眼鏡位置
標記耳墊壓到鏡腿的地方
調節頭梁后再次確認
> 用佩戴者自己的描述記錄，不替他們判斷舒適程度。

## [compare] 兩套耳墊如何輪換
平面耳墊
作為對照
先記錄貼合感
凹槽耳墊
對齊鏡腿
再記錄壓迫位置
> 讓一半體驗者先試凹槽款，降低先后順序帶來的影響。

## [steps] 一次不看說明書的按鍵測試
請來賓先找到實體鍵
嘗試聽清店員報出的顏色
恢復到原來的播放狀態
> 第一次嘗試前不演示按鈕的位置。

## [chart] 90 秒里哪一步最久
調節頭梁|30
試聽人聲|40
切換模式|20
> 時間單位為秒。中段保留 40 秒，方便比較同一段人聲的細節。

## [table] 兩家門市怎樣分配試戴機
門市|日落橙|月影灰|合計
南街|4|2|6
北岸|4|2|6
總數|8|4|12
> 每家保留兩種配色，試戴不需要跨店調貨。

## [bullets] 給每臺樣機一張卡
寫明機身編號和配色
標記耳墊版本與清潔狀態
登記借出和歸還時間
> 用機身編號關聯回饋，避免把不同版本的評價混在一起。

## [compare] 兩家門市統一演示條件
保持一致
同一段人聲
同一份操作任務
交給來賓選擇
舒適的音量
合適的頭梁檔位
> 請店員記下每位來賓的選擇，復盤時可以解釋差異。

## [steps] 從門市帶回辦公室
確認借用的是哪一副耳機
用日常工作任務試戴
按約定時間填寫體驗卡
> 允許體驗者提前停用，并記錄實際使用時長。

## [table] 一張能追蹤變化的體驗卡
時點|關注點|記錄方式
戴上時|貼合|頭梁檔位
30 分鐘|壓迫感|標記位置
4 小時|持續佩戴|實際時長
> 如果提前摘下，補記原因，缺失時點留空。

## [chart] 計畫招募的兩類體驗者
佩戴眼鏡|6
不戴眼鏡|6
> 每店各招募兩組，每組三人。這里展示招募目標，尚未進行體驗。

## [compare] 回饋該交給誰處理
結構設計
頭梁滑動
鏡腿受壓
交互設計
按鈕難找
模式提示不清
> 先請體驗者復現，再把描述交給相應團隊。

## [bullets] 提前摘下耳機也值得記錄
記下摘下前正在進行的任務
區分工作中斷和佩戴不適
經本人同意再追問細節
> 只收集完整四小時的評價會漏掉重要問題。

## [steps] 下一版只改一個細節
選取最常出現的壓迫位置
只調整該處耳墊輪廓
請同一位來賓再次試戴
> 控制其余結構，才能把改變與感受聯系起來。

## [table] 發布前必須補齊的證據
問題|驗證方式|狀態
夾耳|長時試戴|待收集
模式切換|首次操作|待觀察
誤觸|任務回放|待記錄
> 不要把設計意圖寫成已證實的效果。今天先邀請一批種子體驗者。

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

## [bullets] Where glasses meet the pad
Keep glasses in their usual position
Locate contact with the frame
Adjust the band and check again
> Record the wearer's own words.

## [compare] Two pads in rotation
Flat pad
Reference fit
Note first impressions
Grooved pad
Align the temples
Mark pressure points
> Reverse the order for half the group.

## [steps] Find the button by touch
Locate the physical switch
Repeat the color spoken by staff
Return to playback
> Do not point to the switch before the first attempt.

## [chart] Seconds per demo stage
Fit|30
Speech|40
Switch|20
> Use the same spoken recording for all listeners.

## [table] Store allocation
Store|Orange|Gray|Total
South|4|2|6
North|4|2|6
Total|8|4|12
> Both finishes are available at both locations.

## [bullets] One card per unit
Unit ID and color
Pad revision and cleaning status
Checkout and return times
> Tie feedback to the actual revision used.

## [compare] A consistent store demo
Keep fixed
Speech sample
Button task
Let visitors choose
Volume
Headband position
> Log choices to explain differences later.

## [steps] From the store to the office
Check the unit ID
Use it in routine work
Fill in a timed diary
> Allow early returns and record actual wear time.

## [table] Tracking the fit over time
Point|Question|Record
Start|Fit|Setting
30 min|Pressure|Location
4 hours|Wear|Duration
> Leave missing times blank and note early removal.

## [chart] Recruitment targets
With glasses|6
Without glasses|6
> Recruit three per group at each store. These are targets.

## [compare] Who handles the feedback?
Mechanical design
Band slipping
Frame pressure
Interaction design
Hard-to-find key
Unclear mode cue
> Ask for a demonstration before routing the issue.

## [bullets] Early removal is useful evidence
Log the task in progress
Separate interruptions from discomfort
Ask before following up
> Completed diaries alone miss early problems.

## [steps] One change for the next revision
Pick a recurring pressure point
Modify only the pad contour
Invite the same listener back
> Keep all other hardware unchanged.

## [table] Evidence needed before release
Question|Method|Status
Pressure|Long wear|Planned
Mode|First try|Planned
Misclick|Replay|Planned
> The design intent still needs validation in the field.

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

## [bullets] 眼鏡とパッドが触れる位置
普段どおりに眼鏡をかける
接触位置を探す
バンド調整後に再確認
> 本人の言葉で記録します。

## [compare] 二種類のパッドを交替
平らなパッド
比較用
密着感を確認
溝付きパッド
眼鏡に合わせる
圧迫箇所を記録
> 半数は逆順で試します。

## [steps] 手探りで操作する
物理ボタンを探す
店員が言った色を答える
再生状態に戻す
> 最初はボタンの場所を教えません。

## [chart] 試聴時間の配分（秒）
装着|30
話し声|40
切替|20
> 同じ音声で比較します。

## [table] 店舗別の試聴機
店舗|橙|灰|計
南街|4|2|6
北岸|4|2|6
合計|8|4|12
> 両店舗に2色を配置します。

## [bullets] 試聴機の管理票
機器番号と色
パッドの版と清掃状態
貸出と返却の時刻
> 評価と試用した機器を結び付けます。

## [compare] 店舗間で条件をそろえる
共通
音声素材
操作課題
来客が選ぶ
音量
バンドの位置
> 選択した条件も記録します。

## [steps] 職場での試用
番号を確認
普段の仕事で試す
時刻ごとに記録
> 途中で外した場合も時間を記録します。

## [table] 時間別の感想カード
時点|観点|記録
開始|装着感|位置
30分|圧迫感|部位
4時間|継続|実時間
> 途中で外した理由を残します。

## [chart] 募集予定人数
眼鏡あり|6
眼鏡なし|6
> 各店で各群3人を募集する計画です。

## [compare] 担当別の意見整理
構造設計
バンドのずれ
眼鏡の圧迫
操作設計
ボタンの位置
モードの通知
> 再現してから担当者に渡します。

## [bullets] 途中で外した理由も大切
作業の種類を記録
中断と不快感を区別
同意の上で追加質問
> 完了した人だけでは問題を見逃します。

## [steps] 次の試作で変えるのは一つ
多い圧迫箇所を選定
部分的に形状を調整
同じ人が再試着
> 他の構造は変えません。

## [table] 発売前の確認事項
課題|方法|状態
圧迫|長時間試用|予定
切替|初回操作|予定
誤操作|再現|予定
> 設計意図は実際の使用で確かめます。

## [steps] オフィスで一日試す
2店舗で各6人を募集
30分後と4時間後に装着感を記録
返却時に痛みのある位置を確認
> 90秒では長時間の装着感まで分かりません。12人に職場で試してもらい、眼鏡の有無で感想を分けてパッドの改良に役立てます。`,
}

export const report = {
  'zh-Hant': `# 本季度的產品進展
第一季度 · 產品復盤 · 模擬資料
> 以一款演示工具為例。先解釋完成量的變化，再選擇下一季要做的實驗。

## [steps] 本季度上線了三個改變
縮短第一次設置流程
允許從完整範例開始
合并匯出菜單
> 今天分別看每項改變解決了什么問題。

## [chart] 每月完成的演示稿數量
1 月|120
2 月|185
3 月|262
> 按專案首次成功匯出去重。三個月合計 567 份。

## [table] 各場景的使用情況
場景|1 月|2 月|3 月
課堂|60|80|110
分享|30|60|85
匯報|30|45|67
> 一個專案只選一個主要用途。每列相加與當月完成量一致。

## [compare] 兩條改進路徑
內容體驗
提供帶講稿的範例
編輯體驗
縮短更換版式的步驟
> 一條幫助使用者開始，另一條幫助使用者完成修改。

## [chart] 哪個場景貢獻了更多增量
課堂|50
分享|55
匯報|37
> 以三月減去一月。分享場景的絕對增量領先，但課堂仍有最多完成量。

## [table] 完成率也在上升嗎
月份|新建|完成|完成率
1 月|300|120|40%
2 月|370|185|50%
3 月|500|262|52.4%
> 本例只看當月新建且當月匯出的專案，不含跨月完成。

## [bullets] 三月還有 238 份專案沒有匯出
新建 500 份
成功匯出 262 份
剩余專案需要分階段看
> 沒有匯出也可能是使用者只需要在線放映，需要單獨回訪。

## [chart] 從新建到匯出的四個節點
新建|500
填入內容|420
完成預覽|340
成功匯出|262
> 同一批三月專案，按順序統計到達每一階段的數量。

## [table] 三個環節分別少了多少份
環節|減少量|核對方法
新建到輸入|80|觀察首次使用
輸入到預覽|80|檢查解析結果
預覽到匯出|78|回看匯出日志
> 三處減少量接近，不能僅按數量決定先做哪一個。

## [compare] 第一次打開如何開始
原流程
先選主題和版式
再粘貼內容
新流程
先粘貼一段文字
看到初稿后調整
> 請同事現場還原兩條路徑，數一數第一次得到預覽之前的操作。

## [steps] 一位老師如何改範例
打開光的折射課件
換成自己班級的問題
匯出一份沒有答案的學生版
> 這是流程演示，不能當作真實使用者訪談引用。

## [bullets] 範例打開后還要看什么
是否替換過標題
是否修改了資料
能不能順利匯出
> 只記錄動作結果，不收集使用者粘貼的原文。

## [compare] 匯出按鈕合并后的取舍
好處
格式集中展示
入口更容易找到
代價
選項變長
新手需要理解格式
> 把常用選項排在前面，讓第一次使用的人先看到 PPTX。

## [table] 下一輪訪談怎么分組
分組|人數|要核對的問題
未輸入|3|手頭有無材料
停在預覽|3|是否只需放映
完成匯出|3|還有哪些返工
> 這是下季度九人訪談的招募計畫，尚未執行。

## [steps] 怎樣測試新的範例入口
隨機分配新建使用者
一組看現有頁面，一組看場景分類
比較七天內首次匯出的比例
> 以使用者為單位分組，避免同一個人同時看到兩版。

## [table] 在實驗前約定判斷條件
信號|檢查方法
首次匯出率|比較兩組差異
預覽等待|檢查較慢的一成
失敗記錄|按格式分類
> 七天首次匯出率和此前的自然月專案完成率不同，不能直接比較。

## [bullets] 如果匯出率上升但投訴變多
優先復現失敗文件
暫停擴大實驗范圍
修復后重新核對版本
> 先明確失敗是否集中在某種格式，保留返回原方案的入口。

## [table] 下季度由誰推進
時間|負責人|交付物
4 月|研究員|訪談摘要
5 月|設計師|兩版原型
6 月|產品經理|實驗結論
> 工程師在五月完成指標核對，避免上線后才發現無法比較。

## [steps] 下季度的計畫
用訪談確認最需要解決的環節
請小組試用兩種入口
對照回饋決定是否全面上線
> 今天只需要確認九個訪談名額和一次原型評審的時間。`,
  en: `# Product highlights
Q1 review · Illustrative data
> A fictional presentation tool. We will look at completed decks and choose a follow-up test.

## [steps] Three changes this quarter
A shorter setup
Editable examples
One export menu
> We will review the problem behind each change.

## [chart] Decks completed by month
Jan|120
Feb|185
Mar|262
> Count the first successful export for each project. There were 567 in total.

## [table] Usage by scenario
Use|Jan|Feb|Mar
Class|60|80|110
Talk|30|60|85
Report|30|45|67
> Assign a single primary use to each project.

## [compare] Two ways to improve
Content
Examples with notes
Editing
Fewer steps to switch layouts
> One path helps people start. The other helps them finish.

## [chart] Extra completions from January to March
Class|50
Talk|55
Report|37
> Talks gained the most while classes still led by volume.

## [table] Completion rates by cohort
Month|Start|Finish|Rate
Jan|300|120|40%
Feb|370|185|50%
Mar|500|262|52.4%
> Count projects started and completed within the same month.

## [bullets] 238 March projects had no export
500 created
262 exported
Trace the remaining projects by stage
> Some users may only need online playback.

## [chart] March project funnel
Created|500
Content|420
Preview|340
Export|262
> Follow the same cohort through all four stages.

## [table] Where projects stopped
Stage|Loss|Check
Start|80|Observe
Preview|80|Parsing
Export|78|Logs
> Similar counts call for different diagnostics.

## [compare] The first minute
Before
Choose theme and layout
Paste the text
Now
Paste a paragraph
Adjust the draft
> Count actions before the first preview.

## [steps] A classroom walkthrough
Open the refraction lesson
Edit the class question
Export a student copy
> This is an illustrative workflow, not a user quote.

## [bullets] After an example opens
Was the title changed?
Were values edited?
Did the export succeed?
> Record actions without collecting source text.

## [compare] One menu has a trade-off
Benefit
Formats in one place
Easier discovery
Cost
Longer list
More names to learn
> Put common formats such as PPTX first.

## [table] Interview plan
Group|Count|Question
No input|3|Materials?
Preview|3|Play only?
Exported|3|Rework?
> Nine interviews are planned. No results have been collected.

## [steps] Test the new example entry
Randomize new users
Compare current and grouped examples
Check first export within seven days
> Assign one version per person.

## [table] Define success in advance
Signal|Check
First export|Group difference
Slow preview|Slowest tenth
Failure|By format
> Do not compare seven-day users with monthly project rates.

## [bullets] If complaints rise with exports
Reproduce broken files
Pause expansion
Check the fix on both versions
> Identify a format-specific failure and keep a rollback path.

## [table] Next quarter by owner
When|Owner|Output
Apr|Research|Findings
May|Design|Prototypes
Jun|Product|Decision
> Engineering verifies measurement before launch.

## [steps] Next quarter's plan
Identify the main obstacle
Test two entry points
Decide whether to roll out
> Confirm nine interview slots and one review date.`,
  ja: `# 今期の製品進捗
第1四半期 · 模擬データ
> 資料作成ツールの例から次の実験を選びます。

## [steps] 今期の三つの変更
初期設定の短縮
作例から編集
出力メニューの統合
> それぞれの背景を振り返ります。

## [chart] 月別の完成件数
1月|120
2月|185
3月|262
> 最初の出力で集計し、合計567件でした。

## [table] 用途別の完成件数
用途|1月|2月|3月
授業|60|80|110
講演|30|60|85
報告|30|45|67
> 主な用途を一つずつ選びます。

## [compare] 改善の二つの方向
内容
ノート付きの作例
編集
レイアウト変更を短縮
> 開始と修正の両面を見ます。

## [chart] 1月から3月の増加数
授業|50
講演|55
報告|37
> 増加数は講演、総数は授業が最多です。

## [table] 同月内の完成率
月|作成|完成|完成率
1月|300|120|40%
2月|370|185|50%
3月|500|262|52.4%
> 当月作成し当月中に出力した分です。

## [bullets] 3月の未出力は238件
作成500件
出力262件
段階ごとに残りを確認
> オンライン再生だけの利用も考えられます。

## [chart] 3月の作成工程
新規|500
入力|420
確認|340
出力|262
> 同じ案件を順番に追跡します。

## [table] 各段階の減少数
工程|減少|調査
入力前|80|観察
確認前|80|解析
出力前|78|ログ
> 件数だけで優先順位は決めません。

## [compare] 最初の1分間
変更前
配色と配置を選ぶ
本文を貼る
変更後
文章を先に貼る
下書きを調整
> 最初の確認までの操作を数えます。

## [steps] 授業での利用例
屈折の作例を開く
設問を差し替える
生徒用に出力
> 実際の利用者の発言ではなく操作例です。

## [bullets] 作例を開いた後の確認
見出しを変更したか
数値を編集したか
出力できたか
> 原文を収集せず操作結果を確認します。

## [compare] 出力メニュー統合の影響
利点
形式を一覧表示
見つけやすい
課題
項目が増える
違いの理解が必要
> 利用頻度の高い形式を上に置きます。

## [table] 次回の聞き取り計画
区分|人数|確認事項
未入力|3|原稿の有無
確認のみ|3|再生目的
出力済み|3|手直し
> 9人を募集する予定です。

## [steps] 作例の入口を検証
新規利用者を無作為に分ける
現行版と用途分類版を比較
7日以内の初回出力を確認
> 一人に一つの版を割り当てます。

## [table] 判断条件を先に決める
指標|方法
初回出力率|両群の差
待ち時間|遅い1割
失敗|形式別
> 7日間の利用者と月次案件の比率は別です。

## [bullets] 出力と苦情が共に増えたら
不具合を再現
対象拡大を保留
修正後に再確認
> 形式別に調べて旧版へ戻せるようにします。

## [table] 来期の担当と成果物
時期|担当|成果
4月|調査|要約
5月|設計|試作
6月|企画|判断
> 公開前に測定方法を確認します。

## [steps] 来期の計画
課題を聞き取る
二つの入口を試す
公開の可否を決める
> 面談9件と試作確認の日程を決めます。`,
}
