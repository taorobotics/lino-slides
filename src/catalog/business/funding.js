export const funding = {
  'zh-Hant': `# 晴格商業計畫書
連鎖門市用電分析 · 模擬融資提案
> 晴格是一家虛構的軟體公司，客戶、試驗和人民幣金額均為示例。

## [bullets] 凌晨兩點誰在用電
一家門市晚上十點關門
空調定時器仍按夏季排程執行
次月收到電費單才發現
> 門市已經有分時電錶，缺的是及時跟進異常的人。

## [compare] 誰最先需要晴格
區域經理
同時管理多家店
每天需要處理清單
財務負責人
核對月度費用
需要可追溯的記錄
> 區域經理負責執行，財務核對結果後決定續訂。

## [table] 訪談裡最常見的阻力
問題|提及人數
發現太晚|14
沒人跟進|11
難核對成效|8
> 示例訪談共十六人，可以多選，提及次數不能相加當作人數。

## [steps] 從電錶到工單
匯入每小時讀數
與同店同星期對比
異常分派給值班店長
> 晴格只做分析，不遠端控制店內設備。

## [table] 一張告警卡的資訊
欄位|示例
門市|A12
閉店用電|42 kWh
參照用電|30 kWh
差異|12 kWh
> 高於基線四成，先讓店長檢查加班、盤點等例外情況。

## [compare] 與現有辦法相比
人工月報
月底歸集賬單
逐店詢問原因
晴格日報
次日列出異常
複查處理記錄
> 已有系統能派單的客戶可只接入異常列表。

## [steps] 八週試點如何設計
前四周記錄基線
十家干預店接收提醒
另十家維持原流程
> 後四周比較閉店用電，排除裝修門市。

## [chart] 平均每店每晚用電量（kWh）
干預前|40
干預後|32
對照前|40
對照後|38
> 兩組降幅相差六度電，仍要排查天氣和營業時間差異。

## [table] 訂閱費是否划算
每店每月|示例
差額電量|180 kWh
假定電價|1
訂閱費（元）|120
差額扣費後（元）|60
> 每晚六度乘以三十天。這一算例沒有扣除額外人工，也不能保證未來節省。

## [bullets] 首批客戶的篩選條件
至少管理 20 家門市
已有小時級讀數
區域負責人願意複驗
> 需要重灌電錶的客戶暫不進入首批名單。

## [chart] 當前目標名單的門市數
便利零售|1800
餐飲|1200
社區超市|1000
> 四千家門市來自模擬名單，尚未核驗許可權，也不代表行業規模。

## [table] 十二個月的簽約路徑
階段|企業數|門市數
初篩|80|4000
許可權確認|40|2000
小範圍試驗|20|1000
付費目標|10|500
> 每家按五十店估算，試驗階段只選部分站點上線。

## [compare] 直銷與夥伴合作
直銷
區域經理試用日報
總部統一採購
服務商推薦
沿用既有交付團隊
按驗收門市結算
> 渠道費用按站點記錄，防止直銷和推薦重複計入。

## [chart] 已付費門市的季度變化
Q1|20
Q2|40
Q3|70
Q4|100
> 這是季度末的在訂門市數，不能把四季相加。

## [table] 單店每月的服務成本
項目|元
資料處理|12
接入維護|8
客戶支援|10
合計|30
> 每店每月收一百二十元，直接服務成本三十元，毛利率為百分之七十五。

## [bullets] 一家客戶的獲客成本
銷售與試點花費 18000 元
首批上線 50 家店
每月貢獻毛利 4500 元
> 按全部門市持續付費測算，四個月毛利覆蓋獲客成本。

## [compare] 為什麼客戶會續費
可核實的價值
異常有對應處理人
賬單可以逐項核對
需要警惕的訊號
店長連續忽略提醒
財務不再開啟月報
> 把續訂訪談安排在到期前六十天。

## [steps] 如何減少無效提醒
同步節假日排班
標註盤點等特殊活動
由店長反饋誤報原因
> 過多誤報會讓真實異常也被跳過。

## [table] 一年後的收入情景
情景|付費店數|月訂閱收入（元）
保守|300|36000
目標|600|72000
加速|900|108000
> 基準包括現有一百家門市全部留存和新增五百家。

## [chart] 本輪擬籌資金用途（萬元）
產品開發|90
門市接入|60
渠道驗證|45
營運儲備|45
> 計劃募集二百四十萬元，按階段審批，未達成條件的渠道費用暫緩。

## [table] 誰為里程碑負責
角色|交付內容
產品負責人|異常複核流程
技術負責人|讀數接入
交付負責人|門市驗收
商務負責人|年度續訂
> 每月用已驗收結果核對進度。

## [bullets] 現金儲備能支撐多久
擬籌 240 萬元
假設每月淨支出 20 萬元
對應 12 個月試驗期
> 若月淨支出升至二十四萬元，資金只夠十個月。

## [steps] 接下來四個季度
Q1 驗證讀數完整性
Q2 完成首批渠道試驗
Q3 核驗續費和誤報
Q4 對照 600 店目標
> 下一階段擴張取決於存量客戶能否持續使用。

## [bullets] 下一次會面核實什麼
匿名化的逐店用電記錄
首批付費合約和續訂情況
未來十二個月現金收支表
> 先複核試驗與成本假設，再討論本輪合作條款。
`,
  en: `# Qinggrid
Store energy analytics · Fictional pitch
> All customers, trials and CNY figures in this software pitch are fictional.

## [bullets] Power at 2 am
The shop closes at 10 pm
Cooling still follows summer hours
The next bill reveals the problem
> The shop already has a meter. What it lacks is timely follow-up.

## [compare] Our first customers
Regional lead
Runs many stores
Needs a daily task list
Finance lead
Checks monthly bills
Needs an audit trail
> Operations acts on alerts. Finance checks the outcome at renewal.

## [table] Interview findings
Issue|Mentions
Late detection|14
No owner|11
Unclear impact|8
> Sixteen interviewees could name several issues.

## [steps] From meter to task
Import hourly readings
Compare like weekdays
Assign exceptions to managers
> The product analyzes readings without controlling equipment.

## [table] An alert card
Field|Example
Store|A12
After-hours use|42 kWh
Reference|30 kWh
Gap|12 kWh
> Usage is 40% above baseline. Check for overtime or stock counts first.

## [compare] Two operating routines
Monthly review
Consolidate bills
Call stores one at a time
Daily review
Flag outliers next day
Review task history
> Teams with ticketing software can import the exception list alone.

## [steps] Eight-week pilot
Four weeks of baseline data
Ten sites receive alerts
Ten keep existing routines
> Compare closed-hour usage in the final four weeks, excluding renovations.

## [chart] Nightly kWh per store
Pilot before|40
Pilot after|32
Control before|40
Control after|38
> The declines differ by 6 kWh. Weather and opening hours may also matter.

## [table] Is the fee justified?
Monthly per store|Case
Usage gap|180 kWh
CNY per kWh|1
Fee in CNY|120
Net gap CNY|60
> Multiply six by 30 nights. Labor is excluded and savings are uncertain.

## [bullets] Qualifying an account
At least 20 sites
Hourly meter data
A regional lead for validation
> Exclude accounts requiring new meters for now.

## [chart] Sites on our prospect list
Convenience|1800
Dining|1200
Grocers|1000
> The 4,000 sites form a fictional prospect list, not a market estimate.

## [table] Twelve-month sales path
Stage|Accounts|Sites
Listed|80|4000
Data ready|40|2000
Pilot group|20|1000
Paid target|10|500
> Assume 50 sites per account. Pilot only a subset of those locations.

## [compare] Direct and partner sales
Direct
Managers test daily reports
Head office buys centrally
Partner
Use existing field teams
Pay per accepted site
> Track fees by site to prevent double counting.

## [chart] Paying locations by quarter
Q1|20
Q2|40
Q3|70
Q4|100
> These are quarter-end counts. Do not sum the four quarters.

## [table] Monthly cost per site
Item|CNY
Processing|12
Connector upkeep|8
Support|10
Total|30
> At CNY 120 in fees and 30 in direct costs, gross margin is 75%.

## [bullets] Acquisition cost per account
CNY 18,000 in sales and trial costs
50 stores go live
CNY 4,500 monthly gross profit
> Four months of gross profit cover acquisition if all 50 sites stay paid.

## [compare] A reason to renew
Evidence
Every alert has an owner
Bills can be reconciled
Warning signs
Managers dismiss alerts
Finance ignores reports
> Schedule a renewal review 60 days before expiry.

## [steps] Reducing false alarms
Sync holiday hours
Tag inventory nights
Collect reasons for false alarms
> Frequent false alarms can bury real exceptions.

## [table] Revenue scenarios in a year
Case|Sites|MRR in CNY
Low|300|36000
Base|600|72000
High|900|108000
> The base case retains all 100 locations and adds 500.

## [chart] Funding uses in CNY 10k
Product|90
Integration|60
Sales tests|45
Reserve|45
> The CNY 2.4m request is staged. Defer channel spending until milestones are met.

## [table] Milestone owners
Lead|Deliverable
Product|Review flow
Engineering|Meter feed
Operations|Site acceptance
Sales|Renewal
> Review accepted deliverables each month.

## [bullets] Cash runway
Proposed CNY 2.4m
Assume net burn of CNY 200k a month
12 months for the trial
> At a net burn of CNY 240k per month, runway falls to ten months.

## [steps] Four delivery milestones
Q1 validate data coverage
Q2 test first partners
Q3 check renewals and false alarms
Q4 review the 600-site target
> Further expansion depends on sustained use by current customers.

## [bullets] What to verify next
Anonymized meter records
Contracts and renewals
Twelve-month cash plan
> Review the pilot and cost assumptions before discussing terms.
`,
  ja: `# 晴格の事業計画
店舗の電力分析・架空の提案
> 顧客、試験、人民元の金額はすべて仮定です。

## [bullets] 午前2時の電力消費
閉店は22時
空調は夏の設定のまま
翌月の請求で判明
> 計測器はあっても異常に気付く担当者がいませんでした。

## [compare] 最初の顧客
地域責任者
複数店舗を管理
毎日対応一覧が必要
財務担当
毎月の請求を照合
対応履歴が必要
> 地域担当が対応し、更新時に財務が効果を確認します。

## [table] 聞き取りの結果
問題|人数
発見が遅い|14
担当不明|11
効果不明|8
> 16人が複数の問題を回答できる設定です。

## [steps] 電力計から対応依頼へ
毎時の値を取込
同じ曜日と比較
店長に対応を依頼
> サービスは分析に限定し、機器を遠隔操作しません。

## [table] 通知の内容
項目|例
店舗|A12
閉店後|42 kWh
基準|30 kWh
差|12 kWh
> 基準を4割上回ります。残業や棚卸しを先に確認します。

## [compare] 業務の流れを比較
月次集計
月末に請求を集約
個別に問い合わせ
毎日の確認
翌日に異常を抽出
対応履歴を確認
> 既存の管理システムがあれば一覧のみ連携できます。

## [steps] 8週間の試験
最初の4週間は基準測定
10店に通知
10店は従来通り
> 後半4週間を比較し、改装中の店は除きます。

## [chart] 1店1晩の消費量（kWh）
試験前|40
試験後|32
比較前|40
比較後|38
> 減少幅の差は6kWhです。天候と営業時間も確認します。

## [table] 月額料金と効果
月額／店|例
消費量の差|180 kWh
元／kWh|1
料金（元）|120
差額（元）|60
> 6kWhを30日で試算しました。人件費は別で効果は未確定です。

## [bullets] 対象企業の条件
20店舗以上を運営
時間別データがある
検証できる地域担当がいる
> メーター交換が必要な顧客は後回しにします。

## [chart] 候補先の店舗数
コンビニ|1800
飲食店|1200
食品店|1000
> 4,000店は候補リスト上の仮定で、市場全体の数ではありません。

## [table] 12か月の営業見通し
段階|社数|店舗数
候補|80|4000
データ可|40|2000
試験候補|20|1000
有料目標|10|500
> 1社50店の想定で、実際の試験は一部で行います。

## [compare] 直販と提携
直販
地域責任者が日報を試用
本部が一括契約
提携
既存の現場チームを活用
検収済み店舗ごとに精算
> 店舗別に記録し重複計上を防ぎます。

## [chart] 四半期末の有料店舗
Q1|20
Q2|40
Q3|70
Q4|100
> 期末の契約数なので四半期を合計しません。

## [table] 店舗当たりの月間費用
項目|元
処理|12
連携保守|8
サポート|10
合計|30
> 月額120元に対して直接費30元で粗利率は75%です。

## [bullets] 1社の獲得費用
営業と試験で18,000元
50店で利用開始
月間粗利4,500元
> 50店が継続すれば粗利4か月分で獲得費を賄えます。

## [compare] 更新の判断材料
検証可能な価値
通知ごとに担当者
請求を個別照合
注意信号
店長が通知を無視
財務が月報を見ない
> 満了60日前に更新面談を設定します。

## [steps] 不要な通知を減らす
休日の勤務を反映
棚卸日を登録
誤検出の理由を収集
> 誤報が多いと実際の異常も見逃されます。

## [table] 1年後の売上試算
想定|店舗数|月額売上（元）
低位|300|36000
基準|600|72000
高位|900|108000
> 既存100店の継続と新規500店が基準です。

## [chart] 資金使途（万元）
開発|90
店舗連携|60
販路検証|45
予備費|45
> 240万元を段階的に使い、未達なら販路費を保留します。

## [table] 責任分担
役割|担当成果
企画|確認手順
開発|計測連携
導入|店舗検収
営業|更新
> 検収済みの成果で毎月進捗を確認します。

## [bullets] 資金が続く期間
調達案240万元
毎月の純支出20万元
試験期間は12か月
> 純支出が月24万元なら10か月です。

## [steps] 次の4四半期
Q1 データの完全性を確認
Q2 提携先を検証
Q3 更新と誤報を確認
Q4 600店の目標を検証
> 既存顧客の継続を確認してから拡大します。

## [bullets] 次回の確認資料
匿名化した店舗データ
契約と更新の状況
12か月の資金計画
> 試験と費用の前提を確認した後で条件を協議します。
`,
}
