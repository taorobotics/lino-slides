// Operations review. One scenario per team, with shared numbers across all four editions.
// Rates are percentages. Each pilot and its control use 100 observations in separate stores.
const teams = [
  {
    label:'商品|商品|Merchandising|商品部',
    metric:'货架有货率|貨架有貨率|On-shelf availability|棚在庫率',
    rates:[88,90,91,92], goal:96, trial:97, budget:16,
    site:'北站店|北站店|North Station|北駅店',
    issue:'午高峰三明治提前售罄|午間尖峰三明治提早售罄|Sandwiches sell out before lunch|昼前にサンドが売り切れる',
    evidence:'上午十点到货后只补一次|上午十點到貨後只補一次|One refill after the 10 am delivery|午前10時の入荷時に一度だけ補充',
    action:'午前增加一次小批量补货|午前增加一次小批量補貨|Add a small refill before noon|昼前に少量を追加補充',
    guard:'闭店剩货每店不超过 5 份|閉店剩貨每店不超過 5 份|At most 5 leftovers per store|閉店時の残りは店舗ごとに5個以下',
    check:'每小时记录缺货品类|每小時記錄缺貨品類|Log unavailable items hourly|毎時欠品を記録',
    unit:'货架抽检|貨架抽檢|shelf checks|棚の点検',
  },
  {
    label:'生鲜|生鮮|Fresh food|生鮮部',
    metric:'到期前售出率|到期前售出率|Sell-through before expiry|期限内販売率',
    rates:[79,82,84,85], goal:90, trial:88, budget:10,
    site:'江湾店|江灣店|Riverside|川辺店',
    issue:'临期酸奶常被新货挡住|即期優格常被新貨擋住|Fresh cartons hide older yogurt|新しい商品が古いヨーグルトを隠す',
    evidence:'冷柜后排在换班时漏检|冷櫃後排在交班時漏檢|Handover misses the rear shelf|交代時に冷蔵棚の奥を見落とす',
    action:'按到期日从前向后陈列|按到期日由前向後陳列|Stock the earliest dates in front|期限の近い商品を手前に並べる',
    guard:'到期商品必须全部撤下|到期商品必須全部下架|Remove every expired item|期限切れは全品撤去',
    check:'换班时扫描后排批次|交班時掃描後排批次|Scan rear rows at handover|交代時に奥のロットを確認',
    unit:'酸奶单品|優格單品|yogurt items|ヨーグルト',
  },
  {
    label:'物流|物流|Logistics|物流部',
    metric:'到店准时率|到店準時率|On-time deliveries|定時納品率',
    rates:[91,89,90,93], goal:96, trial:96, budget:15,
    site:'新桥店|新橋店|New Bridge|新橋店',
    issue:'早班配送车在卸货口排队|早班配送車在卸貨口排隊|Morning vans queue at the dock|朝の車両が荷降ろし場で滞留',
    evidence:'两条线路共用半小时卸货窗口|兩條路線共用半小時卸貨時段|Two routes share one half-hour slot|2路線が同じ30分の枠に集中',
    action:'给两条路线分配不同到店时段|為兩條路線安排不同到店時段|Stagger arrival slots by route|路線別に到着時間を分ける',
    guard:'不增加车辆和夜间班次|不增加車輛和夜間班次|No extra vans or night shifts|増車も夜間勤務も行わない',
    check:'比对到店与签收时间|比對到店與簽收時間|Compare arrival and sign-off|到着と受領時刻を照合',
    unit:'配送车次|配送車次|delivery trips|配送便',
  },
  {
    label:'采购|採購|Purchasing|購買部',
    metric:'供应商足量交付率|供應商足量交付率|Orders filled in full|全量納品率',
    rates:[85,86,92,91], goal:95, trial:94, budget:9,
    site:'东港店|東港店|East Harbor|東港店',
    issue:'促销前一周饮料到货不足|促銷前一週飲料到貨不足|Drink shipments fall short before promos|販促前に飲料の納品が不足',
    evidence:'锁单时间晚于工厂排产|鎖單時間晚於工廠排程|Orders close after factory scheduling|発注確定が工場の生産計画より遅い',
    action:'提前七天与供应商确认备货|提前七天與供應商確認備貨|Confirm quantities one week earlier|仕入先と7日前に数量を確定',
    guard:'不提高最低采购量|不提高最低採購量|Keep minimum order size unchanged|最低発注量を増やさない',
    check:'逐单核对实收箱数|逐單核對實收箱數|Reconcile cases received per order|発注ごとに受領箱数を照合',
    unit:'采购订单|採購訂單|purchase orders|発注書',
  },
  {
    label:'会员|會員|Membership|会員事業',
    metric:'新会员次月复购率|新會員次月回購率|Second-month repeat rate|新会員の翌月再購入率',
    rates:[24,26,27,29], goal:33, trial:35, budget:12,
    site:'文苑店|文苑店|Campus|文苑店',
    issue:'新客首单后很少再次到店|新客首單後很少再次到店|Few first-time shoppers return|初回購入の後に再来店が少ない',
    evidence:'新人券集中在注册当天失效|新人券集中在註冊當天失效|Welcome coupons expire on day one|入会特典が当日に失効',
    action:'将第二张券改为次月生效|將第二張券改為次月生效|Activate the second coupon next month|2枚目を翌月から利用可能に',
    guard:'两张券总面额保持不变|兩張券總面額保持不變|Hold total coupon value flat|クーポン総額は据え置き',
    check:'按注册月追踪第二笔订单|依註冊月追蹤第二筆訂單|Track second orders by signup month|登録月別に2回目の購入を追跡',
    unit:'新会员|新會員|new members|新会員',
  },
  {
    label:'到家业务|到家業務|Online orders|宅配事業',
    metric:'拣货一次正确率|揀貨一次正確率|Pick accuracy|初回ピッキング正確率',
    rates:[93,95,96,96], goal:99, trial:98, budget:10,
    site:'双林店|雙林店|Twin Grove|双林店',
    issue:'同款不同规格容易拿错|同款不同規格容易拿錯|Similar pack sizes cause mix-ups|同じ銘柄のサイズ違いを誤出荷',
    evidence:'拣货页面没有展示净含量|揀貨頁面沒有顯示淨重|The picking screen omits weight|一覧に内容量が表示されない',
    action:'确认商品时高亮规格和条码|確認商品時醒目顯示規格和條碼|Highlight size and barcode at confirmation|確認時に規格とバーコードを強調',
    guard:'每单新增操作不超过 5 秒|每單新增操作不超過 5 秒|Add at most 5 seconds per order|追加作業は1件5秒まで',
    check:'复核出库前的商品条码|複核出庫前的商品條碼|Check barcodes before dispatch|出荷前にバーコードを再確認',
    unit:'线上订单|線上訂單|online orders|オンライン注文',
  },
  {
    label:'人力|人力|Staffing|人事部',
    metric:'高峰岗位到岗率|尖峰崗位到崗率|Peak shift coverage|ピーク時の充足率',
    rates:[84,86,85,88], goal:94, trial:95, budget:16,
    site:'西园店|西園店|West Park|西園店',
    issue:'周五晚班收银台开不齐|週五晚班收銀台人手不足|Friday evenings lack cashiers|金曜夜にレジ担当が不足',
    evidence:'请假后没有备用排班表|請假後沒有替補班表|Leave requests have no backups|欠勤時の交代表がない',
    action:'培养跨岗替班人员|培訓跨職務替班人員|Cross-train backup cashiers|他部門のレジ応援要員を育成',
    guard:'不靠延长工时补齐岗位|不靠延長工時補齊崗位|No overtime to cover gaps|残業による穴埋めは行わない',
    check:'对照班表和打卡记录|對照班表和打卡紀錄|Match shifts to clock-ins|シフトと出勤記録を照合',
    unit:'高峰班次|尖峰班次|peak shifts|ピーク時の勤務枠',
  },
  {
    label:'客服|客服|Customer care|顧客対応',
    metric:'当日解决率|當日解決率|Same-day resolution|当日解決率',
    rates:[71,77,79,81], goal:87, trial:86, budget:8,
    site:'云岭店|雲嶺店|Hilltop|雲嶺店',
    issue:'商品破损工单反复转交|商品破損案件反覆轉交|Damaged-item tickets bounce between teams|破損の相談がたらい回しになる',
    evidence:'门店和仓库分别索要照片|門市和倉庫分別索取照片|Store and depot both ask for photos|店舗と倉庫が別々に写真を依頼',
    action:'同一张工单一次收齐凭据|同一張工單一次收齊憑據|Collect proof in one shared ticket|1件の記録に資料をまとめる',
    guard:'客户确认后才能关闭工单|客戶確認後才能結案|Close only with customer confirmation|顧客確認後にのみ完了とする',
    check:'回访已结案客户|回訪已結案客戶|Call back after resolution|解決後の顧客に再確認',
    unit:'客诉工单|客訴工單|support tickets|相談案件',
  },
  {
    label:'设备|設備|Facilities|設備部',
    metric:'冷柜点检完成率|冷櫃點檢完成率|Chiller check completion|冷蔵設備の点検率',
    rates:[87,90,92,94], goal:99, trial:100, budget:14,
    site:'长乐店|長樂店|Changle|長楽店',
    issue:'夜间温度记录有空档|夜間溫度紀錄有空檔|Night temperature logs have gaps|夜間の温度記録が途切れる',
    evidence:'巡检设备未覆盖后仓|巡檢設備未涵蓋後倉|Back-room units lack sensors|バックヤードにセンサーがない',
    action:'后仓增加探头和异常提醒|後倉增加感測器和異常提醒|Add rear sensors and alerts|倉庫にセンサーと警報を追加',
    guard:'报警后保留人工复核|警報後保留人工複核|Keep manual checks after alerts|警報後は必ず人が再確認',
    check:'对比探头与手持仪读数|比對感測器與手持儀讀數|Compare sensors to handheld meters|携帯計と測定値を比較',
    unit:'计划点检|計畫點檢|scheduled checks|予定点検',
  },
  {
    label:'财务|財務|Finance|財務部',
    metric:'次日对账完成率|次日對帳完成率|Next-day reconciliation|翌日照合率',
    rates:[88,90,93,95], goal:98, trial:99, budget:10,
    site:'中环店|中環店|Central|中央店',
    issue:'退款记录与原单难匹配|退款紀錄與原單難配對|Refunds are hard to match to sales|返金と元の取引が一致しない',
    evidence:'跨日退款缺原交易编号|跨日退款缺原交易編號|Late refunds lack original IDs|日をまたぐ返金に原取引番号がない',
    action:'退款时自动带入原单编号|退款時自動帶入原單編號|Copy the original ID into refunds|返金時に元の番号を自動入力',
    guard:'人工复核所有差异项|人工複核所有差異項|Manually verify every discrepancy|不一致はすべて人が確認',
    check:'抽查退款与原单对应关系|抽查退款與原單對應關係|Audit refund-to-sale matches|返金と売上の対応を監査',
    unit:'退款记录|退款紀錄|refund records|返金記録',
  },
]

// Extra diagnostic for each pilot, distinct from the rollout decision.
const questions = [
  '第二次补货会增加报损吗|第二次補貨會增加報損嗎|Will a second refill raise waste?|追加補充で廃棄は増えるか',
  '先到期先卖能覆盖全部批次吗|先到期先賣能涵蓋所有批次嗎|Do all lots rotate in order?|全ロットが期限順になっているか',
  '高峰路况会抵消错峰效果吗|尖峰路況會抵銷錯峰效果嗎|Does traffic erase the time savings?|渋滞で時間短縮が消えないか',
  '提前锁单会造成积压吗|提前鎖單會造成積壓嗎|Does early booking leave excess stock?|早期発注で余剰が生じないか',
  '次月买过之后还会再来吗|次月購買之後還會再來嗎|Will members come back a third time?|会員が3回目も来店するか',
  '多一步核对会耽误配送吗|多一步核對會延誤配送嗎|Is dispatch slower after the extra check?|照合で出荷が遅れないか',
  '替岗后原岗位谁来接手|替班後原崗位誰來接手|Who covers the substitute’s own post?|応援元の仕事を誰が引き継ぐか',
  '当日结案会不会隔天重开|當日結案會不會隔天重開|Do cases reopen the next day?|翌日の再対応は増えていないか',
  '断网时还能追溯读数吗|斷網時還能追溯讀數嗎|Can readings survive a network outage?|通信障害時も測定値を追跡できるか',
  '部分退款能关联同一笔交易吗|部分退款能關聯同一筆交易嗎|Can partial refunds share a sale ID?|一部返金も同じ取引に結び付くか',
]
const tests = [
  '比较有无二次补货时的剩货量|比較有無二次補貨時的剩貨量|Compare leftovers on matched days|補充の有無で残数を比較',
  '抽查最底层两排的有效期|抽查最底層兩排的有效期|Check expiry dates on bottom rows|下段2列の期限を確認',
  '分开统计工作日与周末的等待时间|分開統計平日與週末的等候時間|Split wait times by weekday and weekend|平日と週末で待機時間を分ける',
  '对照促销结束后的库存天数|對照促銷結束後的庫存天數|Compare days of stock after the promo|販促後の在庫日数を比べる',
  '追踪无券月份的回店人数|追蹤無券月份的回店人數|Count visits in a coupon-free month|特典のない月の再来店を集計',
  '对比扫码前后的平均出库时长|比較掃碼前後的平均出庫時間|Compare mean time to dispatch|導入前後の平均出荷時間を比較',
  '交叉检查理货和收银两个班表|交叉檢查理貨和收銀兩張班表|Cross-check shelf and till schedules|品出しとレジの勤務表を照合',
  '回看七天内的同单重复来电|回顧七天內同一訂單的重複來電|Check repeat calls within seven days|7日以内の同じ注文の再入電を確認',
  '做一次离线记录与联网回传测试|進行離線記錄與連網回傳測試|Test offline capture and later sync|オフライン記録と再同期を試す',
  '用分两次退款的记录做回放|用分兩次退款的紀錄重播|Replay a refund in two installments|2回に分けた返金を再現',
]
function review(locale) {
  const t = s => s.split('|')[locale]
  const pages = []
  const add = (type, title, body, note) => {
    const head = type === 'cover' ? '# ' : '## [' + type + '] '
    pages.push([head + title, ...body, '> ' + note].join('\n'))
  }
  const table = (title, rows, note) => add('table', title, rows.map(row => row.join('|')), note)
  const metric = t('指标|指標|Measure|指標')
  const team = t('部门|部門|Team|部門')
  const plan = t('目标|目標|Target|目標')
  const pilot = t('试点|試辦|Pilot|試行')
  const base = t('对照|對照|Control|比較')
  const budget = t('预算|預算|Budget|予算')
  const unit = t('万元|萬元| × CNY 10k|万元')
  const next = t('进入复验|進入複驗|Retest|再検証へ')
  const hold = t('调整方案|調整方案|Revise|見直し')
  const cost = n => n + (locale < 2 ? ' ' : '') + unit
  const stop = locale === 2 ? '. ' : '。'
  const heading = text => t(text) + ' (' + unit.trim() + ')'
  const dept = teams.map(data => Object.fromEntries(Object.entries(data).map(([k,v]) => [k,typeof v==='string'?t(v):v])))
  const total = dept.reduce((n,d) => n + d.budget, 0)
  const passed = dept.filter(d => d.trial >= d.goal)
  const pending = dept.filter(d => d.trial < d.goal)
  const first = passed.reduce((n,d) => n + d.budget, 0)
  const label = group => group.map(d => d.label).join(' / ')
  add('cover',t('年度经营分析会|年度經營分析會|Business Review|年度経営分析会'),
    [t('禾里零售 · 2026 复盘与 2027 预算|禾里零售 · 2026 回顧與 2027 預算|Heli Retail · 2026 review and 2027 budget|禾里小売 · 2026年の総括と2027年予算'),t('虚构集团 · 模拟数据|虛構集團 · 模擬資料|Fictional group · Illustrative data|架空企業・模擬データ')],
    t('本次模拟经营会围绕二十家门店展开。请用实际经营数据替换示例，金额以人民币万元计。|本次模擬經營會以二十家門市為例，金額為人民幣萬元。|This fictional review covers 20 stores. Replace all figures with real records. Currency units are CNY 10,000.|架空の20店舗が対象です。金額の単位は人民元の万元です。'))
  add('steps',t('今天要定下三件事|今天要決定三件事|Three decisions today|今日決めること'),[
    t('第 3–10 页 · 核对经营结果|第 3–10 頁 · 核對經營結果|3–10 · Confirm results|3–10 業績の確認'),
    t('第 11–90 页 · 审议十项试点|第 11–90 頁 · 審議十項試辦|11–90 · Review ten pilots|11–90 施策の審議'),
    t('第 91–100 页 · 分批批准预算|第 91–100 頁 · 分批批准預算|91–100 · Release funds in stages|91–100 予算の段階承認')],
    t('时间有限可直达第 91 页看决策摘要，讨论具体项目时再回看部门材料。|時間有限可先看第 91 頁的摘要。|For a short meeting, jump to slide 91 and call up team pages as needed.|時間がなければ91枚目の要約から始めます。'))
  const sales = t('营收|營收|Revenue|売上')
  const profit = t('营业利润|營業利潤|Operating profit|営業利益')
  const margin = t('营业利润率|營業利潤率|Margin|営業利益率')
  const results = t('实际|實際|Actual|実績')
  table(heading('营收达标但利润仍有缺口|營收達標但利潤仍有缺口|Sales met plan, profit lagged|売上は達成も利益は未達'),[
    [metric,'2025','2026 '+plan,'2026 '+results],[sales,10000,12000,12000],[profit,700,960,840],[margin,'7%','8%','7%']],
    t('销售额达到 1.2 亿元，利润比预算少 120 万元。后面先拆利润，再讨论改善预算。|營收達 1.2 億元，利潤比預算少 120 萬元。|Revenue reached CNY 120m. Profit fell CNY 1.2m short of plan.|売上1.2億元、営業利益は目標を120万元下回りました。'))
  add('chart',sales+' · 2026 ('+unit.trim()+')',['Q1|2600','Q2|2800','Q3|3100','Q4|3500'],
    t('下半年 6600 万元，占全年 55%。比较同期时需要考虑节庆备货。|下半年占全年 55%，比較時要考慮節慶備貨。|H2 contributed 55% of revenue. Compare similar holiday periods.|下期は年間売上の55%です。祝日の違いを考慮します。'))
  table(heading('20 家门店分布在两个区域|20 家門市分布在兩個區域|Two regions, 20 stores|2地域の20店舗'),[
    [t('区域|區域|Region|地域'),t('店数|店數|Stores|店舗'),sales,profit],[t('东区|東區|East|東部'),12,7800,624],[t('西区|西區|West|西部'),8,4200,216]],
    t('东区营业利润率为 8%，西区约为 5.14%。扩店前先定位区域差异。|東區營業利潤率為 8%，西區約為 5.14%。|East earned an 8% margin versus about 5.14% in the west.|東部の利益率は8%、西部は約5.14%です。'))
  add('chart',t('每百元营收的去向|每百元營收的去向|Allocation of every CNY 100|売上100元の内訳'),[
    t('货品|商品|Goods|原価')+'|68',t('人工|人力|Labor|人件費')+'|12',t('租金|租金|Rent|賃料')+'|8',t('其他成本|其他成本|Other costs|他経費')+'|5',profit+'|7'],
    t('每 100 元收入剩下 7 元营业利润。优先查明采购、损耗和排班是否有改善空间。|每 100 元收入留下 7 元營業利潤。|Seven yuan remain as operating profit. Review purchasing, waste and staffing.|営業利益は100元のうち7元です。'))
  table(heading('利润差额来自哪里|利潤差額來自哪裡|What caused the shortfall?|利益の差額の内訳'),[
    [metric,plan,results],[t('商品成本|商品成本|Cost of goods|売上原価'),8100,8160],[t('人工|人力|Labor|人件費'),1380,1440],[t('其他含租金|其他含租金|Other incl. rent|家賃等'),1560,1560]],
    t('商品成本和人工各超预算 60 万元。仅凭账面差异不能判定具体原因。|商品成本和人工各超預算 60 萬元。|Goods and payroll each ran CNY 600,000 over plan. The books alone cannot tell us why.|原価と人件費が各60万元超過しました。'))
  add('compare',t('如何读懂这十项试点|如何解讀十項試辦|Reading the pilot results|10件の試行の見方'),[
    t('季度基线|季度基準|Baseline|基準'),t('全集团季度指标|全集團季度指標|Group rate by quarter|全社の四半期実績'),t('先看历史波动|先看歷史波動|Review the trend|過去の変動を確認'),
    t('门店试验|門市試驗|Store test|店舗試行'),t('每组抽取 100 个样本|每組抽取 100 個樣本|100 observations per group|各群100件'),t('再看短期差异|再看短期差異|Inspect short-term gaps|短期の差を確認')],
    t('模拟对照组按第四季度比例构造。不同部门指标的分母不同，不能直接相加。达到目标只获得复验资格。|對照組依第四季比例模擬，指標不能直接相加。|Controls mirror Q4 rates by design. The metrics use different denominators. Passing points to a retest only.|比較群は第4四半期の比率で仮定。異なる指標は合算しません。'))
  for (let i=0; i<10; i+=5) {
    table(t('议题索引|議題索引|Agenda|議題')+' · '+ (i+1)+'–'+(i+5),[
      [team,metric,t('起始页|起始頁|Slide|開始ページ')],
      ...dept.slice(i,i+5).map((d,k)=>[d.label,d.metric,11+8*(i+k)])],
      t('每个部门用八页说明现场、数据、验证方法和预算。|每個部門用八頁說明現場、資料、驗證方法和預算。|Each team has eight pages covering the case, evidence, test and funding request.|各部門8枚で現場、数値、検証方法、予算を確認します。'))
  }
  dept.forEach((d,i)=>{
    const q4 = d.rates[3]
    const title = part => d.label + ' · ' + t(part)
    const decision = d.trial >= d.goal ? next : hold
    const change = v => (v > 0 ? '+' : '') + v + t(' 个百分点| 個百分點| pp|ポイント')
    add('bullets',d.issue,[d.site,d.evidence,d.action],
      t('先核对现场记录，再讨论动作是否可行。|先核對現場紀錄，再討論可行性。|Check the observation against store records before accepting the proposed action.|対策を決める前に現場記録と照合します。')+t('本次核对方法为|本次核對方法為|Check by doing the following. |確認項目は')+d.check+stop)
    add('chart',d.metric+' (%)',d.rates.map((rate,k) => 'Q'+(k+1)+'|'+rate),
      d.metric+' · Q1 → Q4 '+change(q4-d.rates[0])+stop+t('这里用集团口径，试点结果另列。|此處採集團口徑，試辦結果另列。|These are group rates, separate from the store pilot.|全社の比率です。店舗試行は別に示します。'))
    table(title('离目标还有多远|距目標多遠|Gap to target|目標との差'),[
      [metric,'2026 Q4',plan],[d.metric,q4+'%',d.goal+'%'],
      [t('每百件未达标|每百件未達標|Misses per 100|100件中の未達'),100-q4,100-d.goal]],
      d.metric+' · '+t('在每 100 个样本中至少要多做对|每 100 個樣本需再達標|Extra successes needed per 100|100件当たりの追加達成数')+' '+(d.goal-q4)+t(' 个。| 個。|.|件。'))
    add('compare',title('试点设计|試辦設計|Test design|試行設計'),[
      base,d.evidence,d.check,pilot,d.action,d.check],
      d.site+' · '+t('对照店沿用原流程，两店采用同一检查方法。|對照店沿用原流程，兩店採用相同檢查方法。|Keep the old process at a comparable store and use identical checks in both.|比較店舗は従来の手順を使い、同じ方法で確認します。'))
    add('chart',d.site+' · '+t('试点结果|試辦結果|Pilot result|試行結果')+' (%)',
      [base+'|'+q4,pilot+'|'+d.trial,plan+'|'+d.goal],
      d.metric+' · '+pilot+t('较|較| vs |と')+base+' '+change(d.trial-q4)+stop+t('两组各 100 个样本。|兩組各 100 個樣本。|100 in each group.|両群各100件。')+' '+t('抽样对象为|抽樣對象為|Sample units. |対象は')+d.unit+stop)
    add('steps',t(questions[i]),[t(tests[i]),d.check,d.guard],
      d.site+' · '+t('复验时同步检查副作用，触碰限制就暂停扩围。|複驗時同步檢查副作用，超限就暫停擴大。|Monitor unintended effects. Pause expansion if the limit is breached.|副作用も確認し、制約を守れなければ拡大を止めます。')+t('本次约定|本次約定|Limit. |条件は')+d.guard+stop)
    table(title('经费怎么用|經費如何運用|Funding split|費用の内訳'),[
      [t('用途|用途|Item|項目'),budget+' ('+unit.trim()+')'],
      [d.action,d.budget-3],[d.check,3],[t('合计|合計|Total|合計'),d.budget]],
      d.label+' · '+t('预算是申请上限。复验费用包含取样和记录工时。|預算是申請上限，複驗費含抽樣與記錄工時。|This is a cap. Measurement includes sampling and staff time.|予算は申請上限で、検証費には抽出と記録の工数を含みます。'))
    add('bullets',title('本轮建议|本輪建議|Recommendation|今回の提案'),[
      d.metric+' · '+pilot+' '+d.trial+'% / '+plan+' '+d.goal+'%',
      decision+' · '+cost(d.budget),d.guard],
      d.site+' · '+ (d.trial>=d.goal
        ?t('暂不推广，换一家店复验结果。|先換一家店複驗結果。|Replicate at a different store before rollout.|他店で再検証してから展開します。')
        :t('没有达到目标。先修改试验，再申请经费。|尚未達標。先修改試驗，再申請經費。|The trial missed target. Revise before requesting funds.|未達のため計画を見直して再申請します。'))+' '+t(tests[i]))
  })
  add('compare',t('先复验六项再改进四项|先複驗六項再改進四項|Six retests and four revisions|再検証6件と見直し4件'),[
    next,label(passed.slice(0,3)),label(passed.slice(3)),hold,label(pending.slice(0,2)),label(pending.slice(2))],
    t('通过线是试点值达到目标值。复验前不承诺收益，更不直接在二十家店全面推广。|通過標準為達成目標，複驗前不承諾收益。|Only pilots that met their target qualify for a retest. Savings remain unproven.|目標達成は再検証の条件です。効果はまだ確定していません。'))
  for (let i=0; i<10; i+=5) {
    table(t('试点决策清单|試辦決策清單|Decision log|試行の審議')+' · '+(i+1)+'–'+(i+5),[
      [team,pilot,plan,t('建议|建議|Decision|提案')],
      ...dept.slice(i,i+5).map(d=>[d.label,d.trial+'%',d.goal+'%',d.trial>=d.goal?next:hold])],
      t('数据来自前面的门店试点。先查未达标项目，再核实达标项目的限制条件。|先查未達標項目，再核實限制條件。|Review the misses first, then check the safeguards on qualifying pilots.|未達項目から確認し、達成した施策でも制約を点検します。'))
  }
  add('chart',t('预算分两批释放|預算分兩批釋出|Two funding pools|予算を二段階に分ける')+' ('+unit.trim()+')',
    [next+'|'+first,hold+'|'+(total-first)],
    t('申请金额合计|申請金額合計|Total request|申請総額')+' '+cost(total)+stop+t('第二批暂缓拨款。|第二批暫緩撥款。|Hold the second pool.|第2枠は保留します。'))
  table(heading('按季度检查现金支出|按季度檢查現金支出|Cash limits by quarter|四半期の支出上限'),[
    [budget,'Q1','Q2','Q3','Q4'],[next,30,first-30,0,0],[hold,0,0,20,total-first-20]],
    t('金额为万元。二季度末重新审批下半年支出，未通过复验的项目不拨款。|金額為萬元。第二季末重新審批下半年支出。|CNY 10,000 units. Reapprove H2 spending at the end of June.|単位は万元。6月末に下期予算を再審議します。'))
  add('steps',t('一季度检查日历|第一季檢查日曆|Q1 review calendar|第1四半期の予定'),[
    t('1 月 · 每个部门确定复验门店|1 月 · 確認複驗門市|Jan · Select stores|1月 検証店舗の選定'),
    t('2 月 · 错开春节重新抽样|2 月 · 避開春節重新抽樣|Feb · Resample outside the holiday|2月 連休を避け再抽出'),
    t('3 月 · 提交对照结果和支出凭据|3 月 · 提交對照結果和支出憑據|Mar · Submit results and receipts|3月 結果と支出証憑の提出')],
    t('春节的客流与日常不同，节假日单列，不能直接当作普通周比较。|春節客流單列，不和普通週直接比較。|Separate holiday traffic from regular weeks.|連休と通常週は分けて集計します。'))
  table(heading('次年经营目标|次年經營目標|Operating targets|翌年の目標'),[
    [metric,'2026','2027'],[sales,12000,13200],[profit,840,990],[margin,'7%','7.5%']],
    t('营收目标增长 10%，营业利润目标增加 150 万元，已经计入改善经费。|營收目標成長 10%，營業利潤目標增加 150 萬元。|Target revenue growth is 10%. Operating profit would rise by CNY 1.5m after the improvement budget.|売上10%増、改善予算を織り込んだ営業利益150万元増を目指します。'))
  add('compare',t('销售不及预期时怎么办|銷售不如預期怎麼辦|Downside scenario|売上未達時の対応'),[
    plan,sales+' '+cost(13200),profit+' '+cost(990),
    t('保守情景|保守情境|Downside|保守想定'),sales+' '+cost(12600),profit+' '+cost(882)],
    t('保守情景按营收增长 5%、利润率 7% 测算。预算不自动增加。|保守情境按營收成長 5%、利潤率 7% 試算。|The downside assumes 5% sales growth and a 7% margin. No automatic increase in spending.|保守案は売上5%増、利益率7%で試算します。'))
  add('bullets',t('哪些情况必须暂停|哪些情況必須暫停|When to stop a pilot|中止条件'),[
    t('对照店与试点店样本口径不同|對照與試辦門市的樣本定義不同|Inconsistent sampling|比較条件が異なる'),
    t('关键记录缺失或无法追溯|關鍵記錄缺失或無法追溯|Key records are missing|記録が追跡できない'),
    t('改善一项指标却触碰部门限制|改善指標卻違反部門限制|A safeguard is breached|部門の制約に違反した')],
    t('店长当天报告，区域负责人决定补测或结束，财务同步暂停新增支出。|店長當日通報，財務暫停新增支出。|Store managers report the issue that day. Finance freezes new spending pending review.|店長は当日報告し、財務は新規支出を保留します。'))
  add('steps',t('请经营会确认三项决议|請經營會確認三項決議|Decisions for sign-off|本日の決議事項'),[
    t('确认首批复验额度|確認首批複驗額度|Approve first pool|第1枠を承認')+' '+cost(first),
    t('保留二次审批额度|保留二次審批額度|Reserve pending review|第2枠を留保')+' '+cost(total-first),
    t('3 月 31 日复盘第一批结果|3 月 31 日檢討首批結果|Review first results on March 31|3月31日に初回結果を確認')],
    t('请当场记录通过、暂缓或否决的事项。会后由财务发放额度，各部门确认负责人和日期。|當場記錄決議，會後由財務核定額度。|Record approvals and deferrals. Finance confirms the caps and each team names its owner.|承認と保留を記録し、各部門で責任者と期日を確定します。'))
  return pages.join('\n\n') + '\n'
}

export const operations = { 'zh-CN': review(0), 'zh-Hant': review(1), en: review(2), ja: review(3) }
