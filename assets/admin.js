/* ===================================================================
   54Ads · 运营管理后台 (OPS Console)  交互逻辑
   纯前端模拟数据 · 复用 app.css 设计系统
   核心能力：给 SSP 发布商 / DSP 广告主 开通 admin 账号并统一运营
   =================================================================== */

const I = {
  dash:'<path d="M3 13h8V3H3zM13 21h8V8h-8zM13 3v3h8V3zM3 21h8v-5H3z"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  useradd:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  supply:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  demand:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  review:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  wallet:'<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h3v-4z"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  report:'<path d="M3 3v18h18"/><path d="m7 14 3-3 3 3 5-5"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9 4.6a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  money:'<circle cx="12" cy="12" r="10"/><path d="M12 6v12M15 9.5C15 8 13.7 7 12 7s-3 1-3 2.3 1.3 1.9 3 2.2 3 .9 3 2.3-1.3 2.2-3 2.2-3-1-3-2.5"/>',
  pulse:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  bid:'<path d="m14 7 6 6M3 21l4-1 11-11a2.8 2.8 0 0 0-4-4L3 16z"/>',
  fill:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 14h18"/><path d="M3 9h18"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  play:'<polygon points="5 3 19 12 5 21"/>',
  key:'<path d="M21 2l-2 2m-7.6 7.6a5 5 0 1 0-1.4 1.4l3-3L15 13l2-2 2 2 2-2-3-3z"/>',
  ban:'<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
  link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
  trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',
  // —— 由 SSP「广告中心 / 财务管理」迁移补充的图标 ——
  cash:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M2 10h2M20 10h2"/>',
  banner:'<rect x="3" y="6" width="18" height="6" rx="1"/><rect x="3" y="15" width="11" height="3" rx="1"/>',
  native:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m4 16 4-3 3 2 4-4 5 4"/>',
  video:'<rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 15 12 10 15"/>',
  pop:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6v6"/><path d="m9 15 6-6"/>',
  push:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  splash:'<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="m9 10 3 3 3-3"/><path d="M5 6h14"/>',
  inter:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="7.5" y="8" width="9" height="8" rx="1"/>',
  reward:'<polygon points="12 3 14.5 8.5 20.5 9 16 13 17.5 19 12 15.8 6.5 19 8 13 3.5 9 9.5 8.5"/>',
  bbanner:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 11h18"/><circle cx="8" cy="8" r="1"/>',
  rect:'<rect x="4" y="6" width="16" height="12" rx="2"/>',
  micon:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  feed:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M3 16l5-3 4 2 4-4 5 4"/>',
  text:'<path d="M4 7h16M4 12h16M4 17h10"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 9l5-5 5 5M12 4v12"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
};
function svg(p,w){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`; }

const fmtMoney = n => '$' + (n||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtNum = n => (n||0).toLocaleString('en-US');
const fmtK = n => n>=1e9 ? (n/1e9).toFixed(2)+'B' : n>=1e6 ? (n/1e6).toFixed(2)+'M' : n>=1e3 ? (n/1e3).toFixed(1)+'K' : ''+n;
function cssVar(v){ return getComputedStyle(document.body).getPropertyValue(v).trim(); }

/* ============ 流量类型 ============ */
const INV = {
  web: {name:'网站', ico:I.globe, color:'#1f9d76', bg:'#e6f6f0'},
  app: {name:'App', ico:I.app,   color:'#5b5bf0', bg:'#ecedfe'},
  h5:  {name:'H5',  ico:I.h5,   color:'#d99a00', bg:'#fdf3da'},
};

/* ============ 广告格式 / 定向常量（由 SSP 广告中心迁移） ============ */
const FMT = {
  pop:   {name:'弹窗 Popunder', ico:I.pop,    color:'#1f9d76', bg:'#e6f6f0'},
  push:  {name:'推送通知 Push', ico:I.push,   color:'#2f6fed', bg:'#e8f0fe'},
  ipp:   {name:'页内推送 In-Page Push', ico:I.push, color:'#8b5cf6', bg:'#efeafe'},
  banner:{name:'横幅广告 IMAGE/GIF · 728×90 · 320×50 · 320×100 · 700×300 · 720×150 · 700×200', ico:I.banner, color:'#d99a00', bg:'#fdf3da'},
  native:{name:'原生 Native',   ico:I.native, color:'#e0584b', bg:'#fdeceb'},
  video: {name:'视频 Video (VAST)', ico:I.video, color:'#0ea5a3', bg:'#defafa'},
  link:  {name:'直链 Direct Link', ico:I.link, color:'#64748b', bg:'#eef1f5'},
  splash:{name:'开屏 Splash', ico:I.splash, color:'#0ea5a3', bg:'#defafa'},
  inter: {name:'插屏 Interstitial', ico:I.inter, color:'#8b5cf6', bg:'#efeafe'},
  reward:{name:'激励视频 Rewarded', ico:I.reward, color:'#e0584b', bg:'#fdeceb'},
  mbanner:{name:'移动标准横幅 320×50 · 300×50 · 300×100 · 320×100', ico:I.banner, color:'#d99a00', bg:'#fdf3da'},
  bbanner:{name:'大图横幅 700×300 · 720×150 · 720×90', ico:I.bbanner, color:'#2f6fed', bg:'#e8f0fe'},
  rect:   {name:'矩形广告 IMAGE/GIF/VIDEO · 300×250', ico:I.rect, color:'#1f9d76', bg:'#e6f6f0'},
  micon:  {name:'图标位 IMAGE/GIF · 200×200', ico:I.micon, color:'#8b5cf6', bg:'#efeafe'},
  feed:   {name:'信息流广告 IMAGE/GIF/VIDEO · 700×300 · 512×512 · 270×480 · 200×200', ico:I.feed, color:'#e0584b', bg:'#fdeceb'},
  splashimg:{name:'开屏 IMAGE/GIF/VIDEO · 1080×1920 · 750×1624', ico:I.splash, color:'#0ea5a3', bg:'#defafa'},
  text:   {name:'文字广告 TEXT · 最大 300 字符', ico:I.text, color:'#64748b', bg:'#eef1f5'},
};
const SRC_FMT = {
  web: ['pop','push','ipp','banner','native','video','link'],
  h5:  ['micon','banner','feed','splashimg','rect','text'],
  app: ['micon','banner','feed','splashimg','rect','text'],
};
// 接入媒体定向 / 定价用的国家列表 [代码, 名称, 默认计费价, 默认底价]
const GEO_LIST = [
  ['US','🇺🇸 美国', 3.50, 2.00],
  ['IN','🇮🇳 印度', 0.45, 0.25],
  ['BR','🇧🇷 巴西', 0.70, 0.40],
  ['DE','🇩🇪 德国', 2.40, 1.50],
  ['GB','🇬🇧 英国', 2.30, 1.40],
  ['ID','🇮🇩 印尼', 0.38, 0.20],
];
// 目标人群列表 [代码, 名称]
const AUD_LIST = [
  ['new', '新用户'],
  ['active', '活跃用户'],
  ['high', '高价值用户'],
  ['return', '回流用户'],
  ['lookalike', '相似人群'],
];
// 公司组织树（广告主归属部门）
const ORG = { name:'54Ads 传媒', children:[
  { name:'广告变现部门', children:[ {name:'综合媒体部'}, {name:'游戏发行部'}, {name:'短视频运营部'} ] },
  { name:'内容业务部门', children:[ {name:'阅读业务部'}, {name:'健康业务部'}, {name:'电商业务部'} ] },
] };
function orgLeaves(node){
  if(!node.children) return [node.name];
  return node.children.flatMap(orgLeaves);
}
const OPS_REJECTED_AD_DEMOS = [
  {id:'AD-7041',campaignId:'CP-201',name:'夏季大促横幅旧版',advertiser:'Nova Casino',fmt:'bbanner',kind:'image',size:'720×90',landing:'https://promo.example.com/summer',status:'rejected',rejectReason:'素材促销文案与落地页信息不一致',imps:0,clicks:0,created:'2026-06-24',reviewRound:1,source:'all',material:'上传素材'},
  {id:'AD-7042',campaignId:'CP-201',name:'夏季大促信息流 B',advertiser:'Nova Casino',fmt:'feed',kind:'image',size:'700×300',landing:'https://promo.example.com/summer',status:'rejected',rejectReason:'图片清晰度不足，请替换高清素材',imps:0,clicks:0,created:'2026-06-24',reviewRound:1,source:'all',material:'上传素材'},
  {id:'AD-7043',campaignId:'CP-201',name:'夏季大促文字广告',advertiser:'Nova Casino',fmt:'text',kind:'image',size:'文字广告',headline:'夏季限时大促',description:'精选热门内容限时开放，立即参与领取专属好礼。',cta:'立即参与',landing:'https://promo.example.com/summer',status:'rejected',rejectReason:'CTA 文案表述不够明确，请调整后重新提交',imps:0,clicks:0,created:'2026-06-25',reviewRound:1,source:'all',material:'文字素材'},
];

/* ============ 数据 ============ */
const DB = {
  profile: { company:'Admarq', lang:'zh-CN', logo:'', accent:'#4f46e5' },
  domain: { defaultPrefix:'ops-10086', platformRoot:'54ads.com', customDomain:'', customStatus:'unbound', primary:'default' },
  companyDirectory: JSON.parse(JSON.stringify(ORG)),
  // 平台白标 / 结算参数
  config: { sspShare:70, platformFee:30, dspMinRecharge:100, currency:'USD', audit:'manual' },
  // DSP 充值收款渠道配置（OPS 租户级）
  paymentChannels: {
    wire:{id:'wire',name:'Wire Transfer',enabled:true,mode:'人工审核',accountName:'54Ads Operations Cyprus Ltd',bankName:'Bank of Cyprus Public Company Ltd',bankAddress:'51 Stassinos Street, Nicosia 2002, Cyprus',iban:'CY17 0020 0128 0000 0012 3456 7890',swift:'BCYPCY2N',routingNumber:'',bankCountry:'Cyprus',currency:'USD',intermediaryBank:'',referenceRule:'请填写充值订单号作为付款附言',minAmount:100,arrival:'1–3 个工作日',updatedAt:'2026-08-19 10:28',updatedBy:'Mia · OPS 财务',lastTestedAt:'2026-08-19 10:27'}
  },
  // 收入分成规则（从 SSP 迁移至 Admin 统一管理）
  shareRules: [
    { id:'SR-001', dim:'adv', target:'T-10021', targets:['T-10021'], pct:75, note:'重点广告主差异化分成' },
    { id:'SR-002', dim:'adv', target:'T-10027', targets:['T-10027'], pct:65, note:'大客户定向分成' },
  ],

  // 租户账号（运营给 SSP / DSP 开通的 admin 账号）—— 核心数据
  // type: ssp=发布商  dsp=广告主
  tenants: [
    {id:'T-10021', type:'dsp', org:'StarPlay 游戏发行', contact:'David Lin', email:'david@starplay.io', user:'starplay.admin', plan:'企业版', status:'active',   created:'2025-11-08', lastLogin:'2026-06-29 09:12', balance:8420.50, spend30:24800.40, items:14, geo:'🇺🇸 US / 🇮🇩 ID', note:'头部游戏客户，月消耗 2.5w+', spend:128400.00, imps:42800000, clicks:261000},
    {id:'T-10022', type:'ssp', org:'NovaMedia 媒体网络', contact:'Anna Koval', email:'anna@novamedia.com', user:'nova.admin', plan:'企业版', status:'active',   created:'2025-11-20', lastLogin:'2026-06-29 08:40', revenue30:18650.20, sites:12, fill:0.86, ecpm:2.41, geo:'🇪🇺 EU', note:'优质网页流量，填充率高'},
    {id:'T-10023', type:'dsp', org:'FinLead 金融获客', contact:'Marco Rossi', email:'marco@finlead.eu', user:'finlead.admin', plan:'标准版', status:'active',   created:'2026-01-12', lastLogin:'2026-06-28 21:30', balance:1250.00, spend30:9800.10, items:6, geo:'🇧🇷 BR / 🇲🇽 MX', note:'', spend:48600.00, imps:15200000, clicks:96800},
    {id:'T-10024', type:'ssp', org:'AppFlow 应用联盟', contact:'Kenji Sato', email:'kenji@appflow.jp', user:'appflow.admin', plan:'标准版', status:'active',   created:'2026-02-20', lastLogin:'2026-06-29 06:05', revenue30:9320.80, sites:28, fill:0.78, ecpm:1.92, geo:'🇯🇵 JP / 🇰🇷 KR', note:'移动 App 库存为主'},
    {id:'T-10025', type:'dsp', org:'ShopBoost 电商', contact:'Lucia Gomez', email:'lucia@shopboost.es', user:'shopboost.admin', plan:'标准版', status:'pending',  created:'2026-06-27', lastLogin:'—', balance:0, spend30:0, items:0, geo:'🇪🇸 ES', note:'待财务核验主体资质', spend:0, imps:0, clicks:0},
    {id:'T-10026', type:'ssp', org:'PulseAds 资讯', contact:'Omar Said', email:'omar@pulseads.ae', user:'pulse.admin', plan:'试用版', status:'suspended', created:'2026-03-15', lastLogin:'2026-06-10 14:22', revenue30:430.10, sites:4, fill:0.41, ecpm:0.88, geo:'🇦🇪 AE', note:'风控命中无效流量，已暂停结算'},
    {id:'T-10027', type:'dsp', org:'GameHub 买量', contact:'Wei Zhang', email:'wei@gamehub.cn', user:'gamehub.admin', plan:'企业版', status:'active',   created:'2026-04-02', lastLogin:'2026-06-29 10:01', balance:15600.00, spend30:41200.00, items:22, geo:'🌍 全球', note:'多 GEO 大客户', spend:214800.00, imps:68400000, clicks:452000},
  ],

  // 广告审核队列（DSP 创意 + SSP 站点/广告位）
  reviews: [
    {id:'RV-7001', kind:'creative', tenant:'StarPlay 游戏发行', type:'dsp', name:'夏日大作开屏 1080×1920', fmt:'开屏 Splash', submit:'2026-06-29 08:20', risk:'low'},
    {id:'RV-7002', kind:'creative', tenant:'FinLead 金融获客', type:'dsp', name:'信用卡审批 Banner 728×90', fmt:'横幅 Banner', submit:'2026-06-29 07:55', risk:'high'},
    {id:'RV-7003', kind:'site', tenant:'AppFlow 应用联盟', type:'ssp', name:'news-daily.app（资讯类）', fmt:'网页 Web', submit:'2026-06-28 22:10', risk:'mid'},
    {id:'RV-7004', kind:'creative', tenant:'GameHub 买量', type:'dsp', name:'激励视频 30s 9:16', fmt:'激励视频', submit:'2026-06-28 20:40', risk:'low'},
    {id:'RV-7005', kind:'site', tenant:'NovaMedia 媒体网络', type:'ssp', name:'sport-live.eu 视频贴片位', fmt:'视频 Video', submit:'2026-06-28 18:30', risk:'mid'},
  ],

  // 财务：DSP 充值订单（Paxum / USDT 自动回调，银行电汇人工审核）
  recharges: [
    {id:'RC-20614', adv:'Nova Casino',     amount:5000.00, paymentMethod:'wire',  sales:'Sales-A', applicant:'finance@nova', voucher:'nova_0614.png', time:'2026-06-22 10:24', status:'pending_review', resultSource:'财务人工核验'},
    {id:'RC-20613', adv:'SwiftVPN',        amount:3000.00, paymentMethod:'wire',  sales:'Sales-B', applicant:'billing@swift', voucher:'swift_0613.pdf', time:'2026-06-21 16:08', status:'pending_review', resultSource:'财务人工核验'},
    {id:'RC-20611', adv:'CryptoTrade Pro', amount:8000.00, paymentMethod:'usdt',  network:'TRC20', txHash:'8f3a91c42d6e7b5a02f14d82c05e91a78d3b6e90921c84e1', sales:'Sales-A', applicant:'pay@crypto', time:'2026-06-20 09:41', status:'completed', resultSource:'链上监听确认', completedAt:'2026-06-20 09:56'},
    {id:'RC-20609', adv:'MegaWin Slots',   amount:2000.00, paymentMethod:'paxum', gatewayTxn:'PAX-73492108', paxumEmail:'fin@megawin', sales:'Sales-C', applicant:'fin@megawin', time:'2026-06-18 14:30', status:'completed', resultSource:'Paxum 通道回调', completedAt:'2026-06-18 14:31'},
    {id:'RC-20605', adv:'ShopDeal',        amount:1500.00, paymentMethod:'wire',  sales:'Sales-B', applicant:'ap@shopdeal', voucher:'sd_0605.png', time:'2026-06-15 11:02', status:'rejected', resultSource:'财务人工核验', reason:'付款证明中的金额与订单金额不一致', reviewedAt:'2026-06-15 12:18'},
    {id:'RC-20604', adv:'AppNova Studio',  amount:750.00,  paymentMethod:'paxum', gatewayTxn:'PAX-73491882', paxumEmail:'pay@appnova.test', applicant:'pay@appnova.test', time:'2026-06-14 16:20', status:'processing', resultSource:'Paxum 通道回调'},
    {id:'RC-20603', adv:'BluePeak Media',  amount:2500.00, paymentMethod:'wire', applicant:'finance@bluepeak.test', time:'2026-06-14 10:08', status:'unpaid', resultSource:'财务人工核验'},
    {id:'RC-20602', adv:'PlayMatrix',      amount:600.00,  paymentMethod:'paxum', gatewayTxn:'PAX-73491704', paxumEmail:'billing@playmatrix.test', applicant:'billing@playmatrix.test', time:'2026-06-13 18:42', status:'failed', resultSource:'Paxum 通道回调'},
    {id:'RC-20601', adv:'StreamWave',      amount:500.00,  paymentMethod:'usdt', network:'TRC20', applicant:'finance@streamwave.test', time:'2026-06-13 09:15', status:'expired', resultSource:'链上监听确认'},
    {id:'RC-20600', adv:'FinRocket',       amount:1200.00, paymentMethod:'usdt', network:'TRC20', txHash:'4c98ef125b33e7814a880db2160f7d805c63b23a49be45ff', applicant:'pay@finrocket.test', time:'2026-06-12 14:26', status:'exception', resultSource:'链上监听确认', note:'实际到账金额与订单金额不一致'},
    {id:'RC-20599', adv:'DateSpark',       amount:300.00,  paymentMethod:'paxum', applicant:'pay@datespark.test', time:'2026-06-11 11:35', status:'cancelled', resultSource:'广告主主动取消'},
  ],
  // 消耗明细（由 SSP 财务管理迁移）
  consumes: [
    {time:'2026-06-22 13:20', adv:'Nova Casino',     cid:'C-50271', deduct:312.40, after:4687.60},
    {time:'2026-06-22 11:05', adv:'SwiftVPN',        cid:'C-50266', deduct:188.20, after:2811.80},
    {time:'2026-06-21 19:48', adv:'CryptoTrade Pro', cid:'C-50260', deduct:540.00, after:7460.00},
    {time:'2026-06-21 15:12', adv:'MegaWin Slots',   cid:'C-50255', deduct:96.50,  after:1903.50},
    {time:'2026-06-20 22:30', adv:'Nova Casino',     cid:'C-50271', deduct:420.80, after:5000.00},
    {time:'2026-06-20 09:15', adv:'ShopDeal',        cid:'C-50249', deduct:74.10,  after:1425.90},
    {time:'2026-06-19 18:40', adv:'SwiftVPN',        cid:'C-50266', deduct:205.30, after:3000.00},
  ],
  withdrawals: [
    {id:'WD-26061803',publisherId:'T-10024',publisher:'AppFlow 应用联盟',amount:780.00,coin:'USDT',network:'TRC20',wallet:'TQ1a7b9f••••p0q2x',walletType:'公司钱包',applicant:'Kenji Sato',time:'2026-06-18 16:45',status:'pending'},
    {id:'WD-26060101',publisherId:'T-10022',publisher:'NovaMedia 媒体网络',amount:2840.55,coin:'USDT',network:'TRC20',wallet:'TN8cR3sY••••gH9jLM',walletType:'公司钱包',applicant:'Anna Koval',time:'2026-06-01 14:08',status:'paid',reviewer:'Mia · OPS 财务',reviewedAt:'2026-06-01 14:32',paidAt:'2026-06-01 14:38',txHash:'8f3a91c42d6e7b5a02f14d82c05e91a78d3b6e90921c84e1'},
    {id:'WD-26051602',publisherId:'T-10026',publisher:'PulseAds 资讯',amount:640.00,coin:'USDT',network:'TRC20',wallet:'TX9m2K4p••••8jQ6Ls',walletType:'个人钱包',applicant:'Omar Said',time:'2026-05-16 09:35',status:'rejected',reviewer:'Elena · OPS 财务',reviewedAt:'2026-05-16 11:20',reason:'收款钱包归属与认证主体不一致，请重新绑定后提交'}
  ],
  // 财务：DSP 余额退款申请（Wire Transfer 人工审核）
  refunds: [
    {id:'RF-26093001',advertiserId:'T-10021',advertiser:'StarPlay 游戏发行',amount:600,currency:'USD',method:'Wire Transfer',reason:'投放预算调整',applicant:'OPS 客户经理',time:'2026-09-30 14:20',status:'completed',accountName:'StarPlay Interactive Ltd',bankName:'First National Bank',bankCountry:'United States',iban:'US-ACCOUNT-88201934',swift:'FNBOUS44',note:'退回暂未使用的现金充值余额',reviewer:'Amy · 财务',reviewedAt:'2026-09-30 16:05',reviewOpinion:'退款审核已通过，款项已完成退回',bankReference:'RF-BANK-26093001'}
  ],
  // —— 广告中心数据（由 SSP 迁移） ——
  // 接入媒体（广告投放范围「指定应用」选择用）
  sites: [
    {id:'S-1042', host:'techreview.io', code:'WEB-TRV01', type:'web', status:'active'},
    {id:'S-1048', host:'streamflix-hub.com', code:'WEB-SFX02', type:'web', status:'active'},
    {id:'A-2031', host:'GameBox 游戏盒子', code:'APP-GMB01', type:'app', status:'active'},
    {id:'A-2044', host:'ClipShort 短视频', code:'APP-CLP01', type:'app', status:'active'},
    {id:'H-3012', host:'m.novelhub.net', code:'H5-NVL01', type:'h5', status:'active'},
    {id:'A-2050', host:'FitTrack 健身', code:'APP-FIT01', type:'app', status:'paused'},
  ],
  // 广告主（新建广告时选择）
  advertisers: [
    {id:'ADV-01', name:'Nova Casino',     cat:'iGaming',   dept:'游戏发行部', sales:'Sales-A', telegram:'nova_ads',   note:'重点客户', status:'active',  balance:4687.60, spend:12840.50, imps:1284000, clicks:34200, created:'2026-01-12'},
    {id:'ADV-02', name:'SwiftVPN',        cat:'工具 / VPN', dept:'综合媒体部', sales:'Sales-B', telegram:'swiftvpn_biz', note:'按月结算', status:'active',  balance:2811.80, spend:6320.80,  imps:842000,  clicks:18800, created:'2026-02-08'},
    {id:'ADV-03', name:'CryptoTrade Pro', cat:'金融',       dept:'综合媒体部', sales:'Sales-A', telegram:'ct_pro',     note:'', status:'active',  balance:7460.00, spend:9640.20,  imps:964000,  clicks:21400, created:'2026-02-20'},
    {id:'ADV-04', name:'MegaWin Slots',   cat:'iGaming',   dept:'游戏发行部', sales:'Sales-C', telegram:'megawin',    note:'余额预警', status:'disabled',balance:1903.50, spend:3980.60,  imps:398000,  clicks:9800,  created:'2026-03-15'},
    {id:'ADV-05', name:'ShopDeal',        cat:'电商',       dept:'电商业务部', sales:'Sales-B', telegram:'shopdeal_cn',note:'', status:'active',  balance:1425.90, spend:2450.10,  imps:245000,  clicks:5400,  created:'2026-04-02'},
  ],
  // 广告计划
  campaigns: [
    {id:'CP-201', name:'夏季大促',       advertiser:'Nova Casino',     status:'active', created:'2026-06-18', fmt:'pop',    model:'CPM', bid:2.50, spend:3240.60, imps:1296000, clicks:8424, conv:0, inv:['web','h5']},
    {id:'CP-198', name:'新游首发推广',   advertiser:'MegaWin Slots',   status:'active', created:'2026-06-21', fmt:'reward', model:'CPC', bid:0.35, spend:1820.40, imps:860000,  clicks:5201, conv:0, inv:['app']},
    {id:'CP-195', name:'会员拉新',       advertiser:'SwiftVPN',        status:'active', created:'2026-06-15', fmt:'push',   model:'CPM', bid:1.80, spend:960.20,  imps:533000,  clicks:3090, conv:0, inv:['web']},
    {id:'CP-190', name:'电商返场',       advertiser:'ShopDeal',        status:'paused', created:'2026-06-10', fmt:'native', model:'CPC', bid:0.28, spend:580.30,  imps:420000,  clicks:2072, conv:0, inv:['web','h5']},
    {id:'CP-188', name:'品牌曝光 Q2',    advertiser:'Nova Casino',     status:'active', created:'2026-06-08', fmt:'video',  model:'CPM', bid:3.20, spend:2680.00, imps:837500,  clicks:4187, conv:0, inv:['app','h5']},
    {id:'CP-185', name:'工具类拉活',     advertiser:'SwiftVPN',        status:'active', created:'2026-06-05', fmt:'inter',  model:'CPC', bid:0.42, spend:1540.80, imps:620000,  clicks:3668, conv:0, inv:['app']},
    {id:'CP-182', name:'短剧推广投放',   advertiser:'ClipShort Media', status:'active', created:'2026-06-02', fmt:'splash', model:'CPM', bid:4.00, spend:4120.00, imps:1030000, clicks:6180, conv:0, inv:['app']},
    {id:'CP-179', name:'金融开户引导',   advertiser:'FinEdge',         status:'paused', created:'2026-05-28', fmt:'native', model:'CPC', bid:0.55, spend:890.50,  imps:310000,  clicks:1619, conv:0, inv:['web']},
    {id:'CP-176', name:'教育暑期课程',   advertiser:'EduPrime',        status:'active', created:'2026-05-25', fmt:'banner', model:'CPM', bid:1.50, spend:720.00,  imps:480000,  clicks:2400, conv:0, inv:['web','h5']},
    {id:'CP-173', name:'社交 App 拉新',  advertiser:'BuzzChat',        status:'active', created:'2026-05-20', fmt:'reward', model:'CPC', bid:0.38, spend:1960.40, imps:740000,  clicks:5159, conv:0, inv:['app']},
    {id:'CP-170', name:'电商 618 预热',  advertiser:'ShopDeal',        status:'paused', created:'2026-05-15', fmt:'pop',    model:'CPM', bid:2.00, spend:1340.00, imps:670000,  clicks:3350, conv:0, inv:['web']},
    {id:'CP-167', name:'旅游暑期专题',   advertiser:'TravelGo',        status:'active', created:'2026-05-12', fmt:'native', model:'CPC', bid:0.30, spend:660.00,  imps:380000,  clicks:2200, conv:0, inv:['h5']},
  ],
  // 广告创意
  ads: [
    ...OPS_REJECTED_AD_DEMOS.map(item=>({...item})),
    {id:'AD-7012', campaignId:'CP-201', name:'夏季大促开屏', fmt:'splash', zone:'启动开屏', size:'1080×1920', landing:'https://promo.example.com/summer', status:'active',  imps:128400, clicks:3420, created:'2026-06-20'},
    {id:'AD-7011', campaignId:'CP-201', name:'夏季大促横幅', fmt:'banner', zone:'首页顶部 Banner', size:'728×90', landing:'https://promo.example.com/summer', status:'active', imps:96200, clicks:2140, created:'2026-06-19'},
    {id:'AD-7010', campaignId:'CP-201', name:'夏季大促原生', fmt:'native', zone:'信息流原生', size:'640×360', landing:'https://promo.example.com/summer', status:'paused', imps:43100, clicks:980, created:'2026-06-19'},
    {id:'AD-7008', campaignId:'CP-198', name:'新游首发 Banner', fmt:'text', zone:'文字广告位', size:'文字广告', textTitle:'新游首发，登录即领限定好礼', textDescription:'全新冒险世界正式开启，完成新手任务即可领取限定角色与丰厚资源。', textCta:'立即体验', landing:'https://game.example.com/launch', status:'paused', imps:0, clicks:0, created:'2026-06-22'},
    {id:'AD-7007', campaignId:'CP-198', name:'新游首发视频', fmt:'video', zone:'激励视频位', size:'1280×720', landing:'https://game.example.com/launch', status:'paused', imps:0, clicks:0, created:'2026-06-22'},
    {id:'AD-7003', campaignId:'CP-195', name:'会员充值 Push', fmt:'push', zone:'系统推送位', size:'—', landing:'https://vip.example.com/recharge', status:'active', imps:54200, clicks:1880, created:'2026-06-18'},
    {id:'AD-7002', campaignId:'CP-195', name:'会员拉新弹窗', fmt:'pop', zone:'全屏弹窗位', size:'全屏', landing:'https://vip.example.com/join', status:'active', imps:38900, clicks:1210, created:'2026-06-17'},
    {id:'AD-7001', campaignId:'CP-195', name:'会员拉新原生', fmt:'native', zone:'信息流原生', size:'640×360', landing:'https://vip.example.com/join', status:'paused', imps:15600, clicks:430, created:'2026-06-16'},
    {id:'AD-6995', campaignId:'CP-190', name:'电商返场原生', fmt:'native', zone:'信息流原生', size:'640×360', landing:'https://shop.example.com/sale', status:'paused', imps:21600, clicks:540, created:'2026-06-14'},
    {id:'AD-6994', campaignId:'CP-190', name:'电商返场横幅', fmt:'banner', zone:'首页顶部 Banner', size:'300×250', landing:'https://shop.example.com/sale', status:'paused', imps:18200, clicks:360, created:'2026-06-13'},
    {id:'AD-7016', campaignId:'CP-201', name:'夏季大促弹窗', fmt:'pop', zone:'全屏弹窗位', size:'全屏', landing:'https://promo.example.com/summer', status:'paused', imps:0, clicks:0, created:'2026-06-23'},
    {id:'AD-7015', campaignId:'CP-198', name:'新游首发激励', fmt:'reward', zone:'激励视频位', size:'1080×1920', landing:'https://game.example.com/launch', status:'paused', imps:0, clicks:0, created:'2026-06-23'},
    {id:'AD-7014', campaignId:'CP-195', name:'会员拉新推送', fmt:'push', zone:'系统推送位', size:'—', landing:'https://vip.example.com/join', status:'paused', imps:0, clicks:0, created:'2026-06-23'},
    {id:'AD-7013', campaignId:'CP-190', name:'电商返场视频', fmt:'video', zone:'信息流视频位', size:'1280×720', landing:'https://shop.example.com/sale', status:'paused', imps:0, clicks:0, created:'2026-06-22'},
    {id:'AD-7020', campaignId:'CP-201', name:'夏季大促激励视频', fmt:'reward', zone:'激励视频位', size:'1080×1920', landing:'https://promo.example.com/summer', status:'active', imps:74300, clicks:2680, created:'2026-06-21'},
    {id:'AD-7019', campaignId:'CP-201', name:'夏季大促插屏', fmt:'inter', zone:'关卡插屏位', size:'720×1280', landing:'https://promo.example.com/summer', status:'active', imps:61200, clicks:1490, created:'2026-06-21'},
    {id:'AD-7018', campaignId:'CP-201', name:'夏季大促信息流', fmt:'native', zone:'信息流原生', size:'响应式', landing:'https://promo.example.com/summer', status:'active', imps:52800, clicks:1320, created:'2026-06-20'},
    {id:'AD-7024', campaignId:'CP-198', name:'新游首发开屏', fmt:'splash', zone:'启动开屏', size:'1080×1920', landing:'https://game.example.com/launch', status:'active', imps:88600, clicks:3110, created:'2026-06-21'},
    {id:'AD-7023', campaignId:'CP-198', name:'新游首发插屏', fmt:'inter', zone:'关卡插屏位', size:'720×1280', landing:'https://game.example.com/launch', status:'active', imps:45200, clicks:1080, created:'2026-06-21'},
    {id:'AD-7022', campaignId:'CP-198', name:'新游首发原生', fmt:'native', zone:'信息流原生', size:'640×360', landing:'https://game.example.com/launch', status:'paused', imps:12400, clicks:280, created:'2026-06-20'},
    {id:'AD-7030', campaignId:'CP-195', name:'会员拉新 Banner', fmt:'banner', zone:'首页顶部 Banner', size:'728×90', landing:'https://vip.example.com/join', status:'active', imps:42600, clicks:960, created:'2026-06-15'},
    {id:'AD-7029', campaignId:'CP-195', name:'会员拉新激励', fmt:'reward', zone:'激励视频位', size:'1080×1920', landing:'https://vip.example.com/recharge', status:'active', imps:33800, clicks:1420, created:'2026-06-14'},
    {id:'AD-7035', campaignId:'CP-190', name:'电商返场弹窗', fmt:'pop', zone:'全屏弹窗位', size:'全屏', landing:'https://shop.example.com/sale', status:'paused', imps:14800, clicks:320, created:'2026-06-12'},
    {id:'AD-7033', campaignId:'CP-190', name:'电商返场开屏', fmt:'splash', zone:'启动开屏', size:'1080×1920', landing:'https://shop.example.com/sale', status:'paused', imps:8400, clicks:180, created:'2026-06-11'},
  ],
  // 广告审核任务
  audits: [
    {taskId:'AU-9019', adId:'AD-7016', advId:'ADV-01', campaignId:'CP-201', source:'internal', status:'pending', created:'2026-06-23 10:12'},
    {taskId:'AU-9018', adId:'AD-7015', advId:'ADV-04', campaignId:'CP-198', source:'t1',       status:'pending', created:'2026-06-23 09:55'},
    {taskId:'AU-9017', adId:'AD-7014', advId:'ADV-02', campaignId:'CP-195', source:'internal', status:'pending', created:'2026-06-23 09:40'},
    {taskId:'AU-9016', adId:'AD-7013', advId:'ADV-05', campaignId:'CP-190', source:'t1',       status:'pending', created:'2026-06-22 20:18'},
    {taskId:'AU-9015', adId:'AD-7010', advId:'ADV-01', campaignId:'CP-201', source:'internal', status:'pending', created:'2026-06-22 15:48'},
    {taskId:'AU-9014', adId:'AD-7002', advId:'ADV-02', campaignId:'CP-195', source:'t1',       status:'pending', created:'2026-06-22 14:22'},
    {taskId:'AU-9013', adId:'AD-7001', advId:'ADV-02', campaignId:'CP-195', source:'internal', status:'pending', created:'2026-06-22 11:36'},
    {taskId:'AU-9012', adId:'AD-7008', advId:'ADV-04', campaignId:'CP-198', source:'internal', status:'pending', created:'2026-06-22 09:30'},
    {taskId:'AU-9011', adId:'AD-7007', advId:'ADV-04', campaignId:'CP-198', source:'t1',       status:'pending', created:'2026-06-22 09:28'},
    {taskId:'AU-9010', adId:'AD-6994', advId:'ADV-05', campaignId:'CP-190', source:'t1',       status:'pending', created:'2026-06-21 18:05'},
    {taskId:'AU-9008', adId:'AD-7012', advId:'ADV-01', campaignId:'CP-201', source:'internal', status:'approved', created:'2026-06-20 14:10'},
    {taskId:'AU-9007', adId:'AD-7011', advId:'ADV-01', campaignId:'CP-201', source:'t1',       status:'approved', created:'2026-06-19 16:42'},
    {taskId:'AU-9005', adId:'AD-7003', advId:'ADV-02', campaignId:'CP-195', source:'internal', status:'approved', created:'2026-06-18 11:05'},
    {taskId:'AU-9002', adId:'AD-6995', advId:'ADV-05', campaignId:'CP-190', source:'t1',       status:'rejected', created:'2026-06-14 10:20'},
  ],
  // 素材库：树状目录（parent=null 为根）+ 文件
  assetTree: [
    {id:'root',     name:'素材库',   parent:null},
    {id:'banner',   name:'横幅素材', parent:'root'},
    {id:'video',    name:'视频素材', parent:'root'},
    {id:'native',   name:'原生素材', parent:'root'},
    {id:'b-summer', name:'夏季大促', parent:'banner'},
    {id:'b-game',   name:'游戏推广', parent:'banner'},
  ],
  assetFiles: [
    {id:'F-1', folder:'b-summer', name:'summer_300x250.jpg', type:'image', size:'86 KB', dim:'300×250', updated:'2026-06-20', impressions:124500, ctr:1.82, createdAt:'2026-06-18'},
    {id:'F-2', folder:'b-summer', name:'summer_728x90.jpg',  type:'image', size:'104 KB', dim:'728×90', updated:'2026-06-20', impressions:89200, ctr:1.45, createdAt:'2026-06-18'},
    {id:'F-3', folder:'b-summer', name:'summer_banner.html', type:'doc',   size:'12 KB', dim:'响应式', updated:'2026-06-21', impressions:56800, ctr:2.10, createdAt:'2026-06-19'},
    {id:'F-4', folder:'b-game',   name:'game_launch_320x100.png', type:'image', size:'72 KB', dim:'320×100', updated:'2026-06-22', impressions:203400, ctr:3.25, createdAt:'2026-06-20'},
    {id:'F-5', folder:'video',    name:'promo_15s.mp4',  type:'video', size:'4.2 MB', dim:'1280×720', updated:'2026-06-19', impressions:312000, ctr:2.78, createdAt:'2026-06-15'},
    {id:'F-6', folder:'video',    name:'reward_30s.mp4', type:'video', size:'8.6 MB', dim:'1080×1920', updated:'2026-06-18', impressions:178600, ctr:4.12, createdAt:'2026-06-14'},
    {id:'F-7', folder:'native',   name:'native_feed.jpg', type:'image', size:'120 KB', dim:'640×360', updated:'2026-06-17', impressions:95400, ctr:1.96, createdAt:'2026-06-12'},
    {id:'F-8', folder:'native',   name:'native_copy.txt', type:'doc',   size:'2 KB', dim:'文本', updated:'2026-06-17', impressions:0, ctr:0, createdAt:'2026-06-12'},
    {id:'F-9', folder:'banner',   name:'logo_master.png', type:'image', size:'48 KB', dim:'512×512', updated:'2026-06-10', impressions:45200, ctr:1.05, createdAt:'2026-06-05'},
  ],
  // 财务：DSP 充值审核 + SSP 提现审核
  payouts: [
    {id:'PO-40012', tenant:'NovaMedia 媒体网络', amount:6200.00, method:'USDT-TRC20', submit:'2026-06-29 08:10', status:'pending'},
    {id:'PO-40011', tenant:'AppFlow 应用联盟', amount:3100.50, method:'PayPal', submit:'2026-06-28 09:30', status:'pending'},
    {id:'PO-40010', tenant:'PulseAds 资讯', amount:430.10, method:'USDT-TRC20', submit:'2026-06-12 10:00', status:'rejected'},
  ],

  // 风控告警
  risks: [
    {id:'RK-9001', level:'high', tenant:'PulseAds 资讯', type:'ssp', rule:'无效流量占比 >35%', detail:'pulse-news.ae 24h IVT 38.4%，eCPM 异常下跌', time:'2026-06-29 03:12', status:'open'},
    {id:'RK-9002', level:'mid',  tenant:'FinLead 金融获客', type:'dsp', rule:'落地页跳转异常', detail:'创意 CR-2208 落地页含多次重定向', time:'2026-06-28 22:48', status:'open'},
    {id:'RK-9003', level:'low',  tenant:'AppFlow 应用联盟', type:'ssp', rule:'点击率突增', detail:'app-zone-7 CTR 由 0.8% 升至 4.2%', time:'2026-06-28 14:05', status:'resolved'},
  ],

  // 运营团队成员（内部 RBAC）
  staff: [
    {user:'victor', name:'Victor Wang', role:'超级管理员', email:'victor@54ads.com', status:'active', login:'2026-06-29 10:10'},
    {user:'amy.ops', name:'Amy Chen', role:'运营经理', email:'amy@54ads.com', status:'active', login:'2026-06-29 09:30'},
    {user:'leo.audit', name:'Leo Park', role:'运营经理', email:'leo@54ads.com', status:'active', login:'2026-06-29 08:50'},
    {user:'mia.fin', name:'Mia Sun', role:'只读', email:'mia@54ads.com', status:'active', login:'2026-06-28 19:20'},
    {user:'rex.risk', name:'Rex Liu', role:'客户经理', email:'rex@54ads.com', status:'paused', login:'2026-06-20 11:00'},
  ],
  staffRoles: [
    {id:'super', name:'超级管理员', desc:'全部权限，含开通账号与系统设置', perms:['全部模块','账号开通','系统设置']},
    {id:'manager', name:'运营经理', desc:'负责平台运营、审核与数据管理', perms:['运营总览','客户管理','账号开通','数据报表']},
    {id:'customer', name:'客户经理', desc:'负责广告主客户管理', perms:['客户管理','数据报表']},
    {id:'finance', name:'财务', desc:'负责充值、结算与财务审核', perms:['财务管理','结算审核','数据报表']},
    {id:'viewer', name:'只读', desc:'仅查看总览与报表', perms:['运营总览','数据报表(只读)']},
  ],

  // 操作日志（审计）
  logs: [
    {time:'2026-06-29 10:05', actor:'victor', action:'开通账号', target:'ShopBoost 电商 (DSP)', ip:'203.0.113.5'},
    {time:'2026-06-29 09:40', actor:'amy.ops', action:'重置密码', target:'FinLead 金融获客', ip:'203.0.113.8'},
    {time:'2026-06-28 22:30', actor:'rex.risk', action:'处理告警', target:'RK-9003 点击率突增', ip:'203.0.113.12'},
    {time:'2026-06-28 16:00', actor:'rex.risk', action:'暂停结算', target:'PulseAds 资讯 (SSP)', ip:'203.0.113.20'},
  ],

  // 消息通知（运营后台）
  notifications: [
    {id:1, type:'risk',    title:'风控告警：无效流量',     desc:'PulseAds 资讯 24h IVT 占比 38.4%，已触发高风险规则，建议立即处理。', time:'10 分钟前', read:false},
    {id:2, type:'finance', title:'发布商提现待审核',       desc:'NovaMedia 申请提现 $6,200.00（USDT-TRC20），请前往财务管理审核。', time:'1 小时前',   read:false},
    {id:3, type:'audit',   title:'广告审核队列新增 3 条',  desc:'StarPlay、FinLead、GameHub 共提交 3 条创意待审，请及时处理。', time:'今天 09:00', read:false},
    {id:4, type:'account', title:'新账号待激活',           desc:'ShopBoost 电商（DSP）已于 2026-06-29 开通，等待客户首次登录激活。', time:'昨天 10:30', read:true},
    {id:5, type:'finance', title:'充值审核：Nova Casino',  desc:'RC-20614 充值申请 $5,000.00 已收到凭证，请前往财务管理审核确认。', time:'昨天 08:15',  read:true},
    {id:6, type:'system',  title:'系统提醒：结算日临近',   desc:'本周五（07-04）为本月 SSP 发布商自动结算日，请确认分成配置无误。', time:'06-28',      read:true},
  ],
};

const TYPE = {
  ssp: {label:'SSP 发布商', short:'SSP', tag:'tag-ssp', color:'#1f9d76', bg:'#e7f7ed', ico:I.supply, target:'ssp.html', desc:'供给端 · 媒体变现'},
  dsp: {label:'DSP 广告主', short:'DSP', tag:'tag-dsp', color:'#5b5bf0', bg:'#ecedfe', ico:I.demand, target:'dsp.html', desc:'需求端 · 广告投放'},
};
const STATUS = { active:['green','启用'], pending:['amber','待激活'], suspended:['red','禁用'] };

/* ---------- 通知类型元数据 ---------- */
const NOTIF = {
  account: {label:'账号',   ico:I.useradd, color:'#5b5bf0', bg:'#ecedfe'},
  finance: {label:'财务',   ico:I.cash,    color:'#1f9d76', bg:'#e6f6f0'},
  audit:   {label:'审核',   ico:I.review,  color:'#2f6fed', bg:'#e8f0fe'},
  risk:    {label:'风控',   ico:I.alert,   color:'#e0584b', bg:'#fdeceb'},
  system:  {label:'系统',   ico:I.cog,     color:'#64748b', bg:'#eef1f5'},
};

const NAV = [
  {group:'总览', items:[
    {id:'dash', label:'运营总览', ico:I.dash, sub:'广告业务与营收概览'},
  ]},
  {group:'客户管理', items:[
    {id:'dsp', label:'广告主', ico:I.demand, sub:'需求端客户与消耗'},
  ]},
  {group:'广告中心', items:[
    {id:'ads', label:'广告投放', ico:I.banner, sub:'广告计划与创意管理'},
    {id:'audit', label:'广告审核', ico:I.check, sub:'创意审核任务与处理'},
    {id:'assets', label:'创意素材', ico:I.image, sub:'创意素材文件夹与资源库'},
  ]},
  {group:'财务', items:[
    {id:'finance', label:'财务管理', ico:I.cash, sub:'充值、退款、消耗与收款配置'},
  ]},
  {group:'分析', items:[
    {id:'report', label:'数据报表', ico:I.report, sub:'平台与客户多维报表'},
  ]},
  {group:'系统', items:[
    {id:'settings', label:'系统设置', ico:I.cog, sub:'运营团队、参数与白标'},
  ]},
];
const PAGES = {
  tenantdetail: { label:'账号详情', sub:'租户资料、用量与操作' },
  newplan: { label:'新建广告计划', sub:'设置计划名称与投放预算', nav:'ads' },
  adplan:  { label:'广告计划详情', sub:'计划内所有广告创意', nav:'ads' },
  newad:   { label:'新建广告', sub:'选择广告主、配置投放与素材', nav:'ads' },
  auditview:   { label:'审核任务详情', sub:'查看创意投放配置与素材', nav:'audit' },
  auditreview: { label:'审核创意', sub:'查看创意详情并做出审核决定', nav:'audit' },
};
/* ============ App 框架 ============ */
const App = {
  cur:'dash', charts:{}, PER_PAGE:8, pages:{}, wizStep:1, wiz:{},

  init(){ this.load(); this.ensureOpsAccount(); this._applyPlatformCfg(); if(window.Branding) Branding.apply(DB.profile); this.renderNav(); this.go('dash'); this.syncBell(); this.syncOpsTodoButton(); },
  ensureOpsAccount(){
    DB.profile=DB.profile||{};if(!DB.profile.company||DB.profile.company==='54Ads')DB.profile.company='Admarq';const A=DB.profile.account=DB.profile.account||{},demo={type:'company',firstName:'Victor',lastName:'Wang',birthDate:'1990-06-15',email:'victor.ops@54ads.com',phone:'+357 99 123456',country:'CY',businessType:'utilities',contactType:'telegram',contactValue:'@victor_ops',companyName:'54Ads Operations Cyprus Ltd',registrationNo:'HE 459821',taxId:'CY12345678X',vatNo:'CY12345678X',buildingNo:'12',street:'Makariou III Avenue',state:'Limassol District',city:'Limassol',postalCode:'3105',identityVerified:false};Object.keys(demo).forEach(k=>{if(A[k]===undefined||A[k]===null||A[k]==='')A[k]=demo[k];});
    try{const key=localStorage.getItem('54ads_session_ops'),u=JSON.parse(localStorage.getItem('54ads_users_ops')||'{}')[key];if(u)Object.assign(A,{firstName:u.firstName,lastName:u.lastName,email:u.email,phone:u.phone,country:u.country,businessType:u.businessType,contactType:u.contactType,contactValue:u.contactValue,emailVerified:u.emailVerified===true});}catch(e){}this.save();
  },
  load(){
    const defaultWireChannel={...DB.paymentChannels.wire};
    try{ const s=JSON.parse(localStorage.getItem('ht-admin')); if(s && s.__v===2) Object.assign(DB, s); }catch(e){}
    DB.companyDirectory=DB.companyDirectory||JSON.parse(JSON.stringify(ORG));
    const normalizeDepartmentNames=node=>{if(!node)return;if(typeof node.name==='string')node.name=node.name.replace(/中心/g,'部门');(node.children||[]).forEach(normalizeDepartmentNames);};
    normalizeDepartmentNames(DB.companyDirectory);
    DB.paymentChannels={wire:{...defaultWireChannel,...(DB.paymentChannels?.wire||{})}};
    DB.refunds=Array.isArray(DB.refunds)?DB.refunds:[];
    const completedRefundDemo=DB.refunds.find(item=>item.id==='RF-26093001');
    if(completedRefundDemo&&DB.__refundCompletedOnlyV!==1)Object.assign(completedRefundDemo,{status:'completed',reviewer:'Amy · 财务',reviewedAt:'2026-09-30 16:05',reviewOpinion:'退款审核已通过，款项已完成退回',bankReference:'RF-BANK-26093001'});
    DB.__refundCompletedOnlyV=1;
    DB.shareRules=(DB.shareRules||[]).filter(rule=>rule.dim!=='pub');
    const reportDemoTenants=[
      {id:'T-10031',type:'dsp',customerType:'direct',commissionRate:0,org:'BrightWave Media',contact:'Emily Carter',email:'emily@brightwave.example',user:'brightwave.admin',plan:'企业版',status:'active',created:'2026-03-08',lastLogin:'2026-10-07 09:18',balance:6840.20,spend30:17650.80,items:9,geo:'🇬🇧 GB / 🇳🇱 NL',note:'欧洲品牌直客',spend:92640.50,imps:28400000,clicks:176300,kycStatus:'verified'},
      {id:'T-10032',type:'dsp',customerType:'agency',commissionRate:5.5,sales:'Sales-A',org:'Apex Growth Agency',contact:'Daniel Kim',email:'daniel@apexgrowth.example',user:'apexgrowth.admin',plan:'企业版',status:'active',created:'2026-03-19',lastLogin:'2026-10-07 08:46',balance:9320.00,spend30:15320.40,items:12,geo:'🇺🇸 US / 🇨🇦 CA',note:'北美代理客户',spend:87420.30,imps:26300000,clicks:168900,kycStatus:'verified'},
      {id:'T-10033',type:'dsp',customerType:'agency',commissionRate:4.5,sales:'Sales-B',org:'NorthStar Digital',contact:'Sofia Martins',email:'sofia@northstar.example',user:'northstar.admin',plan:'标准版',status:'active',created:'2026-04-02',lastLogin:'2026-10-06 22:15',balance:4160.75,spend30:12860.75,items:8,geo:'🇧🇷 BR / 🇲🇽 MX',note:'拉美市场代理',spend:63180.20,imps:19800000,clicks:121500,kycStatus:'verified'},
      {id:'T-10034',type:'dsp',customerType:'direct',commissionRate:0,org:'BluePeak Commerce',contact:'Oliver Smith',email:'oliver@bluepeak.example',user:'bluepeak.admin',plan:'标准版',status:'active',created:'2026-04-18',lastLogin:'2026-10-06 18:32',balance:2780.30,spend30:7420.30,items:5,geo:'🇦🇺 AU / 🇳🇿 NZ',note:'跨境电商直客',spend:35490.80,imps:11600000,clicks:72400,kycStatus:'verified'},
      {id:'T-10035',type:'dsp',customerType:'agency',commissionRate:6,sales:'Sales-C',org:'OrbitReach Partners',contact:'Aisha Rahman',email:'aisha@orbitreach.example',user:'orbitreach.admin',plan:'标准版',status:'active',created:'2026-05-06',lastLogin:'2026-10-07 07:58',balance:1980.90,spend30:5280.90,items:4,geo:'🇦🇪 AE / 🇸🇦 SA',note:'中东地区代理',spend:22860.40,imps:7820000,clicks:46800,kycStatus:'review'},
      {id:'T-10036',type:'dsp',customerType:'direct',commissionRate:0,org:'Vertex Apps Studio',contact:'Ken Adams',email:'ken@vertexapps.example',user:'vertexapps.admin',plan:'试用版',status:'active',created:'2026-06-11',lastLogin:'2026-10-05 16:20',balance:860.60,spend30:3180.60,items:3,geo:'🇸🇬 SG / 🇲🇾 MY',note:'App 增长直客',spend:9460.20,imps:3250000,clicks:21400,kycStatus:'verified'},
      {id:'T-10037',type:'dsp',customerType:'agency',commissionRate:3.5,sales:'Sales-A',org:'LunarAds Network',contact:'Maya Chen',email:'maya@lunarads.example',user:'lunarads.admin',plan:'企业版',status:'active',created:'2026-02-25',lastLogin:'2026-10-07 10:02',balance:11240.20,spend30:22140.20,items:15,geo:'🇯🇵 JP / 🇰🇷 KR',note:'东亚游戏广告代理',spend:118760.90,imps:37200000,clicks:241600,kycStatus:'verified'},
      {id:'T-10038',type:'dsp',customerType:'direct',commissionRate:0,org:'NovaBridge Finance',contact:'Lucas Weber',email:'lucas@novabridge.example',user:'novabridge.admin',plan:'标准版',status:'suspended',created:'2026-03-28',lastLogin:'2026-09-30 14:08',balance:1340.50,spend30:11950.50,items:7,geo:'🇩🇪 DE / 🇦🇹 AT',note:'账户暂停，保留历史消耗',spend:58720.60,imps:17400000,clicks:102800,kycStatus:'rejected'}
    ];
    const addedReportDemoTenants=[];
    reportDemoTenants.forEach(item=>{if(!(DB.tenants||[]).some(t=>t.id===item.id)){DB.tenants.push({...item});addedReportDemoTenants.push(item);}});
    const kycReviewDemoTenants=[
      {id:'T-10039',type:'dsp',customerType:'direct',commissionRate:0,org:'GreenArc Games',contact:'Sophia Lee',email:'sophia@greenarc.example',user:'greenarc.admin',plan:'标准版',status:'active',created:'2026-10-03',lastLogin:'2026-10-11 16:42',balance:0,spend30:0,items:0,geo:'🇸🇬 SG',note:'身份资料待审核',spend:0,imps:0,clicks:0,kycStatus:'review',kycType:'company',legalName:'GreenArc Games Pte. Ltd.',registrationNo:'202638491N',country:'SG',businessType:'游戏',taxId:'SG-202638491N',kycEmail:'compliance@greenarc.example',kycPhone:'+65 6123 8841',kycContact:'Telegram @greenarc_ops',kycAddress:'18 Robinson Road, Singapore 048547',kycDocumentType:'passport',kycDocumentNumber:'E9147285',kycIssuingCountry:'SG',kycOperatorRole:'legal',submittedAt:'2026-10-11 15:36',reviewer:'待分配',kycOpinion:'等待人工审核',kycClientClass:'A1',kycWhitelist:{status:'pending'},kycSanctions:{status:'pending'},kycDocs:['公司注册证书','董事 / 被授权人政府签发身份证件','银行账户证明']},
      {id:'T-10040',type:'dsp',customerType:'agency',commissionRate:5,sales:'Sales-B',org:'Atlas Commerce Agency',contact:'Noah Wilson',email:'noah@atlascommerce.example',user:'atlascommerce.admin',plan:'企业版',status:'active',created:'2026-10-05',lastLogin:'2026-10-12 09:18',balance:0,spend30:0,items:0,geo:'🇬🇧 GB / 🇫🇷 FR',note:'代理公司身份资料待审核',spend:0,imps:0,clicks:0,kycStatus:'review',kycType:'company',legalName:'Atlas Commerce Agency Ltd',registrationNo:'14820571',country:'GB',businessType:'电商',taxId:'GB-384-9217-40',kycEmail:'legal@atlascommerce.example',kycPhone:'+44 20 7946 2180',kycContact:'Skype atlas.compliance',kycAddress:'22 Bishopsgate, London EC2N 4AJ',kycDocumentType:'passport',kycDocumentNumber:'593184207',kycIssuingCountry:'GB',kycOperatorRole:'agent',submittedAt:'2026-10-12 08:45',reviewer:'待分配',kycOpinion:'等待人工审核',kycClientClass:'A2',kycWhitelist:{status:'pending'},kycSanctions:{status:'pending'},kycDocs:['公司注册证书','董事 / 被授权人政府签发身份证件','授权委托书','银行账户证明']},
      {id:'T-10041',type:'dsp',customerType:'direct',commissionRate:0,org:'Aurora Mobile Studio',contact:'Emma Davis',email:'emma@auroramobile.example',user:'auroramobile.admin',plan:'标准版',status:'active',created:'2026-10-06',lastLogin:'2026-10-12 10:06',balance:0,spend30:0,items:0,geo:'🇨🇦 CA / 🇺🇸 US',note:'身份资料待审核',spend:0,imps:0,clicks:0,kycStatus:'review',kycType:'company',legalName:'Aurora Mobile Studio Inc.',registrationNo:'BC1428096',country:'CA',businessType:'工具',taxId:'CA-742918305RT0001',kycEmail:'finance@auroramobile.example',kycPhone:'+1 604 555 0198',kycContact:'Telegram @aurora_mobile',kycAddress:'1055 Dunsmuir Street, Vancouver, BC V7X 1L2',kycDocumentType:'passport',kycDocumentNumber:'PA602841',kycIssuingCountry:'CA',kycOperatorRole:'legal',submittedAt:'2026-10-12 09:52',reviewer:'待分配',kycOpinion:'等待人工审核',kycClientClass:'A1',kycWhitelist:{status:'pending'},kycSanctions:{status:'pending'},kycDocs:['公司注册证书','董事 / 被授权人政府签发身份证件','银行账户证明']},
      {id:'T-10042',type:'dsp',customerType:'agency',commissionRate:4.5,sales:'Sales-A',org:'PulseReach Digital',contact:'Liam Martin',email:'liam@pulsereach.example',user:'pulsereach.admin',plan:'企业版',status:'active',created:'2026-10-07',lastLogin:'2026-10-12 10:34',balance:0,spend30:0,items:0,geo:'🇦🇺 AU / 🇳🇿 NZ',note:'代理公司身份资料待审核',spend:0,imps:0,clicks:0,kycStatus:'review',kycType:'company',legalName:'PulseReach Digital Pty Ltd',registrationNo:'ACN 684 291 730',country:'AU',businessType:'综合广告代理',taxId:'AU-84-291-730-605',kycEmail:'compliance@pulsereach.example',kycPhone:'+61 2 8015 6420',kycContact:'WhatsApp +61 412 880 216',kycAddress:'60 Martin Place, Sydney NSW 2000',kycDocumentType:'passport',kycDocumentNumber:'N8427193',kycIssuingCountry:'AU',kycOperatorRole:'agent',submittedAt:'2026-10-12 10:20',reviewer:'待分配',kycOpinion:'等待人工审核',kycClientClass:'A2',kycWhitelist:{status:'pending'},kycSanctions:{status:'pending'},kycDocs:['公司注册证书','董事 / 被授权人政府签发身份证件','授权委托书','银行账户证明']}
    ];
    const missingKycReviewTenants=kycReviewDemoTenants.filter(item=>!(DB.tenants||[]).some(t=>t.id===item.id)).map(item=>({...item}));
    if(missingKycReviewTenants.length)DB.tenants.unshift(...missingKycReviewTenants);
    DB.__kycReviewDemoTenantsV=1;
    const unlinkedAdvertiserAccounts=[
      {id:'T-10043',type:'dsp',hasAdvertiserSubject:false,customerType:'direct',commissionRate:0,org:'待创建广告主体',contact:'Ethan Brown',email:'ethan.brown@newaccount.example',user:'ethan.brown@newaccount.example',plan:'标准版',status:'active',created:'2026-10-10',lastLogin:'2026-10-12 11:08',balance:0,spend30:0,items:0,geo:'—',note:'已注册，尚未创建或加入广告主体',spend:0,imps:0,clicks:0,kycStatus:'pending',kycType:'company',legalName:'',country:'—',businessType:'未声明',taxId:'—',kycOpinion:'请先创建或加入广告主体',kycDocs:[]},
      {id:'T-10044',type:'dsp',hasAdvertiserSubject:false,customerType:'direct',commissionRate:0,org:'待加入广告主体',contact:'Isabella Garcia',email:'isabella.garcia@newaccount.example',user:'isabella.garcia@newaccount.example',plan:'标准版',status:'active',created:'2026-10-11',lastLogin:'2026-10-12 10:42',balance:0,spend30:0,items:0,geo:'—',note:'已注册，等待邀请码加入广告主体',spend:0,imps:0,clicks:0,kycStatus:'pending',kycType:'company',legalName:'',country:'—',businessType:'未声明',taxId:'—',kycOpinion:'请先创建或加入广告主体',kycDocs:[]},
      {id:'T-10045',type:'dsp',hasAdvertiserSubject:false,customerType:'direct',commissionRate:0,org:'未关联主体账号',contact:'Oliver Chen',email:'oliver.chen@newaccount.example',user:'oliver.chen@newaccount.example',plan:'标准版',status:'active',created:'2026-10-12',lastLogin:'2026-10-12 11:26',balance:0,spend30:0,items:0,geo:'—',note:'已注册，尚未关联广告主体',spend:0,imps:0,clicks:0,kycStatus:'pending',kycType:'company',legalName:'',country:'—',businessType:'未声明',taxId:'—',kycOpinion:'请先创建或加入广告主体',kycDocs:[]},
      {id:'T-10046',type:'dsp',hasAdvertiserSubject:false,customerType:'direct',commissionRate:0,org:'等待主体邀请',contact:'Mason Taylor',email:'mason.taylor@newaccount.example',user:'mason.taylor@newaccount.example',plan:'标准版',status:'active',created:'2026-10-12',lastLogin:'2026-10-12 12:04',balance:0,spend30:0,items:0,geo:'—',note:'已注册，等待广告主体管理员发送邀请',spend:0,imps:0,clicks:0,kycStatus:'pending',kycType:'company',legalName:'',country:'—',businessType:'未声明',taxId:'—',kycOpinion:'请先创建或加入广告主体',kycDocs:[]},
      {id:'T-10047',type:'dsp',hasAdvertiserSubject:false,customerType:'direct',commissionRate:0,org:'邀请码待填写',contact:'Ava Thompson',email:'ava.thompson@newaccount.example',user:'ava.thompson@newaccount.example',plan:'标准版',status:'active',created:'2026-10-12',lastLogin:'2026-10-12 12:16',balance:0,spend30:0,items:0,geo:'—',note:'已注册，尚未填写广告主体邀请码',spend:0,imps:0,clicks:0,kycStatus:'pending',kycType:'company',legalName:'',country:'—',businessType:'未声明',taxId:'—',kycOpinion:'请先创建或加入广告主体',kycDocs:[]},
      {id:'T-10048',type:'dsp',hasAdvertiserSubject:false,customerType:'direct',commissionRate:0,org:'新注册广告账号',contact:'Lucas Wang',email:'lucas.wang@newaccount.example',user:'lucas.wang@newaccount.example',plan:'标准版',status:'active',created:'2026-10-12',lastLogin:'2026-10-12 12:28',balance:0,spend30:0,items:0,geo:'—',note:'新注册账号，尚未开始广告主体关联',spend:0,imps:0,clicks:0,kycStatus:'pending',kycType:'company',legalName:'',country:'—',businessType:'未声明',taxId:'—',kycOpinion:'请先创建或加入广告主体',kycDocs:[]}
    ];
    const missingUnlinkedAccounts=unlinkedAdvertiserAccounts.filter(item=>!(DB.tenants||[]).some(t=>t.id===item.id)).map(item=>({...item}));
    if(missingUnlinkedAccounts.length)DB.tenants.splice(Math.min(4,DB.tenants.length),0,...missingUnlinkedAccounts);
    DB.__unlinkedAdvertiserAccountsV=1;
    if(DB.__salesCommissionRuleSyncV===1)addedReportDemoTenants.filter(t=>t.customerType==='agency'&&Number(t.commissionRate)>0).forEach(t=>{if(!(DB.shareRules||[]).some(r=>r.kind==='salesCommission'&&(r.targets||[]).includes(t.id)))DB.shareRules.push({id:`SR-COM-${t.id}`,dim:'adv',kind:'salesCommission',target:t.id,targets:[t.id],pct:Number(t.commissionRate),sales:t.sales||'',note:'代理公司销售分佣'});});
    DB.__reportAdvertiserDemoV=1;
    const tenantCommercialDefaults={
      'T-10021':{customerType:'agency',sales:'Sales-A',commissionRate:5},
      'T-10023':{customerType:'agency',sales:'Sales-B',commissionRate:4},
      'T-10025':{customerType:'direct',sales:'',commissionRate:0},
      'T-10027':{customerType:'agency',sales:'Sales-C',commissionRate:6}
    };
    (DB.tenants||[]).filter(t=>t.type==='dsp').forEach(t=>{
      const d=tenantCommercialDefaults[t.id]||{customerType:'direct',sales:'',commissionRate:0};
      if(!['direct','agency'].includes(t.customerType))t.customerType=t.sales?'agency':d.customerType;
      if(t.customerType==='agency'){
        if(!t.sales)t.sales=d.sales;
        if(t.commissionRate===undefined||t.commissionRate===null||t.commissionRate==='')t.commissionRate=d.commissionRate;
      }else{
        t.sales='';
        t.commissionRate=0;
      }
    });
    const tenantBonusBalanceDefaults={
      'T-10021':420,'T-10023':150,'T-10027':1200,
      'T-10031':380,'T-10032':620,'T-10033':260,'T-10034':180,
      'T-10035':120,'T-10036':60,'T-10037':860,'T-10038':90
    };
    (DB.tenants||[]).filter(t=>t.type==='dsp').forEach(t=>{
      if(t.bonusBalance===undefined||t.bonusBalance===null)t.bonusBalance=Number(tenantBonusBalanceDefaults[t.id]||0);
      t.bonusBalance=Math.max(0,Math.min(Number(t.balance||0),Number(t.bonusBalance||0)));
    });
    if(DB.__salesCommissionRuleSyncV!==1){
      DB.shareRules=(DB.shareRules||[]).filter(r=>r.dim!=='adv');
      (DB.tenants||[]).filter(t=>t.type==='dsp'&&t.customerType==='agency'&&Number(t.commissionRate)>0).forEach(t=>{
        DB.shareRules.push({id:`SR-COM-${t.id}`,dim:'adv',kind:'salesCommission',target:t.id,targets:[t.id],pct:Number(t.commissionRate),sales:t.sales||'',note:'代理公司销售分佣'});
      });
      DB.__salesCommissionRuleSyncV=1;
    }
    if(DB.config?.currency==='USDT')DB.config.currency='USD';
    const presetRoles=[
      {id:'super',name:'超级管理员',desc:'全部权限，含开通账号与系统设置',perms:['全部模块','账号开通','系统设置']},
      {id:'manager',name:'运营经理',desc:'负责平台运营、审核与数据管理',perms:['运营总览','客户管理','账号开通','数据报表']},
      {id:'customer',name:'客户经理',desc:'负责广告主客户管理',perms:['客户管理','数据报表']},
      {id:'finance',name:'财务',desc:'负责充值、结算与财务审核',perms:['财务管理','结算审核','数据报表']},
      {id:'viewer',name:'只读',desc:'仅查看总览与报表',perms:['运营总览','数据报表(只读)']}
    ];
    const presetIds=new Set(['super','manager','risk','customer','finance','viewer']);
    const customRoles=(DB.staffRoles||[]).filter(r=>!presetIds.has(r.id));
    DB.staffRoles=[...presetRoles,...customRoles];
    (DB.staff||[]).forEach(s=>{ if(s.role==='风控') s.role='客户经理'; });
    const textAuditAd=DB.ads.find(a=>a.id==='AD-7008');
    if(textAuditAd) Object.assign(textAuditAd,{
      fmt:'text', zone:'文字广告位', size:'文字广告',
      textTitle:'新游首发，登录即领限定好礼',
      textDescription:'全新冒险世界正式开启，完成新手任务即可领取限定角色与丰厚资源。',
      textCta:'立即体验'
    });
    OPS_REJECTED_AD_DEMOS.forEach(item=>{
      if(!DB.ads.some(ad=>ad.id===item.id)) DB.ads.push({...item});
    });
    const advertiserKycDefaults={
      'ADV-01':{kycStatus:'verified',kycType:'company',legalName:'Nova Entertainment Ltd',country:'CY',businessType:'游戏',taxId:'CY10482931X',submittedAt:'2026-01-10 10:18',reviewedAt:'2026-01-11 15:42',reviewer:'Elena · 风控',kycOpinion:'主体信息与公司注册文件一致，认证通过',kycDocs:['公司注册证书','法人身份证正反面']},
      'ADV-02':{kycStatus:'review',kycType:'company',legalName:'SwiftVPN Technologies Inc.',country:'US',businessType:'工具',taxId:'94-3128457',submittedAt:'2026-06-28 14:20',reviewer:'待分配',kycOpinion:'等待审核',kycDocs:['公司注册证书','法人护照','授权委托书']},
      'ADV-03':{kycStatus:'verified',kycType:'company',legalName:'CryptoTrade Pro GmbH',country:'DE',businessType:'金融',taxId:'DE289431765',submittedAt:'2026-02-18 09:35',reviewedAt:'2026-02-19 11:10',reviewer:'Mia · 风控',kycOpinion:'金融业务资质及企业主体核验通过',kycDocs:['公司注册证书','法人护照']},
      'ADV-04':{kycStatus:'rejected',kycType:'company',legalName:'MegaWin Digital Ltd',country:'MT',businessType:'游戏',taxId:'MT24681357',submittedAt:'2026-06-25 16:08',reviewedAt:'2026-06-26 10:24',reviewer:'Elena · 风控',kycOpinion:'法人证件已过有效期，请更新证件后重新提交',kycDocs:['公司注册证书','法人护照']},
      'ADV-05':{kycStatus:'pending',kycType:'company',legalName:'ShopDeal Commerce S.L.',country:'ES',businessType:'工具',taxId:'B72819463',kycOpinion:'尚未提交认证材料',kycDocs:[]}
    };
    const migrateAdvertiserKyc=DB.__advertiserKycV!==1;
    (DB.advertisers||[]).forEach(a=>{const d=advertiserKycDefaults[a.id]||{kycStatus:'pending',kycType:'company',legalName:a.name,country:'—',businessType:a.cat,taxId:'—',kycOpinion:'尚未提交认证材料',kycDocs:[]};Object.keys(d).forEach(k=>{if((k==='kycStatus'&&migrateAdvertiserKyc)||a[k]===undefined||a[k]===null||a[k]==='')a[k]=d[k];});});
    DB.__advertiserKycV=1;
    const tenantKycDefaults={
      'T-10021':{kycStatus:'verified',kycType:'company',legalName:'StarPlay Interactive Ltd',country:'US',businessType:'游戏',taxId:'84-7319206',submittedAt:'2025-11-06 09:20',reviewedAt:'2025-11-07 14:16',reviewer:'Elena · 风控',kycOpinion:'企业主体及游戏业务资料核验通过',kycDocs:['公司注册证书','法人护照']},
      'T-10023':{kycStatus:'review',kycType:'company',legalName:'FinLead Solutions S.r.l.',country:'IT',businessType:'金融',taxId:'IT09472831005',submittedAt:'2026-06-28 16:40',reviewer:'待分配',kycOpinion:'等待人工审核',kycDocs:['公司注册证书','法人身份证正反面','金融业务资质']},
      'T-10025':{kycStatus:'pending',kycType:'company',legalName:'ShopBoost Commerce S.L.',country:'ES',businessType:'工具',taxId:'B72819463',kycOpinion:'尚未提交认证材料',kycDocs:[]},
      'T-10027':{kycStatus:'rejected',kycType:'company',legalName:'GameHub Network Co., Ltd.',country:'CN',businessType:'游戏',taxId:'91310110MA1G8X2P7L',submittedAt:'2026-06-26 11:05',reviewedAt:'2026-06-27 09:48',reviewer:'Mia · 风控',kycOpinion:'授权委托书缺少法人签章，请补充后重新提交',kycDocs:['公司注册证书','法人身份证正反面','授权委托书']}
    };
    const migrateTenantKyc=DB.__tenantKycV!==1;
    (DB.tenants||[]).filter(t=>t.type==='dsp').forEach(t=>{const d=tenantKycDefaults[t.id]||{kycStatus:'pending',kycType:'company',legalName:t.org,country:'—',businessType:'未声明',taxId:'—',kycOpinion:'尚未提交认证材料',kycDocs:[]};Object.keys(d).forEach(k=>{if((k==='kycStatus'&&migrateTenantKyc)||t[k]===undefined||t[k]===null||t[k]==='')t[k]=d[k];});});
    DB.__tenantKycV=1;
    const publisherKycDefaults={
      'T-10022':{kycStatus:'verified',kycType:'company',legalName:'NovaMedia Network Ltd',country:'CY',businessType:'流媒体',taxId:'CY10384627P',kycEmail:'anna@novamedia.com',kycPhone:'+357 99 284610',kycContact:'Telegram @anna_nova',kycAddress:'18, Spyrou Kyprianou Avenue, Limassol, 3070',submittedAt:'2025-11-18 10:25',reviewedAt:'2025-11-19 16:12',reviewer:'Elena · 风控',kycOpinion:'企业主体、税务信息及媒体业务资料核验通过',kycDocs:['公司注册证书','法人护照']},
      'T-10024':{kycStatus:'review',kycType:'company',legalName:'AppFlow Media K.K.',country:'JP',businessType:'游戏',taxId:'JP-T7011001148293',kycEmail:'kenji@appflow.jp',kycPhone:'+81 90 2846 1180',kycContact:'Skype kenji.appflow',kycAddress:'2-8-1 Shibuya, Tokyo, 150-0002',submittedAt:'2026-08-18 16:20',reviewer:'待分配',kycOpinion:'认证资料已提交，等待平台审核',kycDocs:['公司注册证书','法人身份证正面','法人身份证反面','授权委托书']},
      'T-10026':{kycStatus:'rejected',kycType:'individual',legalName:'Omar Said',country:'AE',businessType:'流媒体',taxId:'AE-TRN-100284619700003',kycEmail:'omar@pulseads.ae',kycPhone:'+971 50 284 6108',kycContact:'WhatsApp +971 50 284 6108',kycAddress:'Office 702, Sheikh Zayed Road, Dubai, 00000',submittedAt:'2026-08-15 11:08',reviewedAt:'2026-08-16 09:36',reviewer:'Mia · 风控',kycOpinion:'手持证件自拍照信息不清晰，请重新上传',kycDocs:['护照个人信息页','手持证件自拍照']}
    };
    const migratePublisherKyc=DB.__publisherKycV!==1;
    (DB.tenants||[]).filter(t=>t.type==='ssp').forEach(t=>{const d=publisherKycDefaults[t.id]||{kycStatus:'pending',kycType:'company',legalName:t.org,country:'—',businessType:'未声明',taxId:'—',kycOpinion:'尚未提交认证材料',kycDocs:[]};Object.keys(d).forEach(k=>{if((k==='kycStatus'&&migratePublisherKyc)||t[k]===undefined||t[k]===null||t[k]==='')t[k]=d[k];});});
    [...(DB.tenants||[]),...(DB.advertisers||[])].forEach((t,i)=>{if(t.type==='dsp'&&!['A1','A2'].includes(t.kycClientClass))t.kycClientClass='A1';if(t.kycStatus==='pending')return;const isCompany=t.kycType!=='individual',isCn=t.country==='CN';if(!t.kycDocumentType)t.kycDocumentType=isCn?'idcard':'passport';if(!t.kycDocumentNumber)t.kycDocumentNumber=t.kycDocumentType==='idcard'?`11010119900${i+1}1234`:`KYC${String(82001450+i)}`;if(!t.kycIssuingCountry)t.kycIssuingCountry=t.country||'—';if(isCompany&&!t.registrationNo)t.registrationNo=`REG-${String(202600+i).padStart(6,'0')}`;if(isCompany&&!t.kycOperatorRole)t.kycOperatorRole=(t.kycDocs||[]).some(d=>/授权/.test(d))?'agent':'legal';t.kycDocs=t.kycDocFiles?.length?t.kycDocs:(t.kycDocs||[]).filter(d=>/董事 \/ 被授权人政府签发身份证件/.test(d)||!/身份证|护照|手持证件|自拍照/.test(d));});
    DB.__publisherKycV=1;
    [...(DB.tenants||[]),...(DB.advertisers||[])].filter(t=>t.type==='dsp'&&['verified','review'].includes(t.kycStatus)).forEach((t,index)=>{if(!t.refundBankAccount)t.refundBankAccount={accountName:t.legalName||t.org||t.name,bankName:'Example Commercial Bank',iban:`DE89370400440532013${String(index).padStart(2,'0')}`,swift:'COBADEFFXXX',bankCountry:t.country||'DE',bankAddress:'1 Finance Avenue, Business District',verified:t.kycStatus==='verified'};});
    this.syncDspVerificationSubmission();
    this.syncSspVerificationSubmission();
    this.syncDspCreativeAudits();
    this.applyAuditSecurityChecks();
    const rcDefaults={
      'RC-20614':{paymentMethod:'wire',resultSource:'财务人工核验'},
      'RC-20613':{paymentMethod:'wire',resultSource:'财务人工核验'},
      'RC-20611':{paymentMethod:'usdt',network:'TRC20',txHash:'8f3a91c42d6e7b5a02f14d82c05e91a78d3b6e90921c84e1',resultSource:'链上监听确认',completedAt:'2026-06-20 09:56'},
      'RC-20609':{paymentMethod:'paxum',gatewayTxn:'PAX-73492108',paxumEmail:'fin@megawin',resultSource:'Paxum 通道回调',completedAt:'2026-06-18 14:31'},
      'RC-20605':{paymentMethod:'wire',resultSource:'财务人工核验'}
    };
    (DB.recharges||[]).forEach(r=>{
      const d=rcDefaults[r.id]||{paymentMethod:r.voucher?'wire':'usdt',resultSource:r.voucher?'财务人工核验':'支付通道自动回调'};
      Object.keys(d).forEach(k=>{if(r[k]===undefined||r[k]==='')r[k]=d[k];});
      if(r.status==='approved') r.status='completed';
      else if(r.status==='pending') r.status=['wire','manual'].includes(r.paymentMethod)?'pending_review':'processing';
      if(r.paymentMethod==='paxum'&&!r.paxumEmail) r.paxumEmail=r.applicant||'';
      if(r.paymentMethod==='paxum'&&!r.callbackAt&&r.completedAt) r.callbackAt=r.completedAt;
      if(r.paymentMethod==='usdt'&&r.confirmations===undefined) r.confirmations=r.status==='completed'?20:(r.status==='processing'?8:0);
      if(['wire','manual'].includes(r.paymentMethod)&&r.voucher&&!r.paymentDate) r.paymentDate=(r.time||'').slice(0,10);
      if(['wire','manual'].includes(r.paymentMethod)&&r.voucher&&!r.bankReference) r.bankReference=`BANK-${r.id.replace('RC-','')}`;
    });
    [
      {id:'RC-20617',adv:'StarPlay 游戏发行',advertiserId:'T-10021',amount:1200,paymentMethod:'manual',orderSource:'广告主菜单 · OPS 发起充值',sales:'Sales-A',applicant:'David Lin',voucher:'starplay_manual_0818.pdf',bankReference:'BANK-MAN-081817',paymentDate:'2026-08-18',time:'2026-08-18 14:45',status:'pending_review',resultSource:'财务人工核验',note:'客户经理代广告主录入线下付款信息'},
      {id:'RC-20616',adv:'FinLead 金融获客',advertiserId:'T-10023',amount:500,paymentMethod:'manual',orderSource:'广告主菜单 · OPS 发起充值',sales:'Sales-B',applicant:'Marco Rossi',voucher:'finlead_manual_0817.png',bankReference:'BANK-MAN-081716',paymentDate:'2026-08-17',time:'2026-08-17 16:20',status:'completed',resultSource:'财务人工核验',actualAmount:500,creditedAmount:500,fee:0,balanceCredited:true,reviewedAt:'2026-08-17 17:05',completedAt:'2026-08-17 17:05',reason:'付款凭证及银行流水核验一致，已完成余额入账'},
      {id:'RC-20604',adv:'AppNova Studio',amount:750,paymentMethod:'paxum',gatewayTxn:'PAX-73491882',paxumEmail:'pay@appnova.test',applicant:'pay@appnova.test',time:'2026-06-14 16:20',status:'processing',resultSource:'Paxum 通道回调'},
      {id:'RC-20603',adv:'BluePeak Media',amount:2500,paymentMethod:'wire',applicant:'finance@bluepeak.test',time:'2026-06-14 10:08',status:'unpaid',resultSource:'财务人工核验'},
      {id:'RC-20602',adv:'PlayMatrix',amount:600,paymentMethod:'paxum',gatewayTxn:'PAX-73491704',paxumEmail:'billing@playmatrix.test',applicant:'billing@playmatrix.test',time:'2026-06-13 18:42',status:'failed',resultSource:'Paxum 通道回调'},
      {id:'RC-20601',adv:'StreamWave',amount:500,paymentMethod:'usdt',network:'TRC20',applicant:'finance@streamwave.test',time:'2026-06-13 09:15',status:'expired',resultSource:'链上监听确认'},
      {id:'RC-20600',adv:'FinRocket',amount:1200,paymentMethod:'usdt',network:'TRC20',txHash:'4c98ef125b33e7814a880db2160f7d805c63b23a49be45ff',applicant:'pay@finrocket.test',time:'2026-06-12 14:26',status:'exception',resultSource:'链上监听确认',note:'实际到账金额与订单金额不一致'},
      {id:'RC-20599',adv:'DateSpark',amount:300,paymentMethod:'paxum',applicant:'pay@datespark.test',time:'2026-06-11 11:35',status:'cancelled',resultSource:'广告主主动取消'}
    ].forEach(item=>{if(!DB.recharges.some(r=>r.id===item.id))DB.recharges.push(item);});
    DB.recharges.sort((a,b)=>String(b.time||'').localeCompare(String(a.time||'')));
  },
  applyAuditSecurityChecks(){
    const failures={
      'AU-9018':{provider:'virusTotal',detail:'VirusTotal 检测到落地页存在恶意跳转风险（3 / 96 个安全引擎标记）'},
      'AU-9016':{provider:'adSecure',detail:'AdSecure 检测到后退劫持及自动重定向至应用商店行为'}
    };
    (DB.audits||[]).forEach(t=>{
      t.virusTotal=t.virusTotal||{status:'passed',detail:'0 / 96 个安全引擎报告风险',scannedAt:'2026-06-23 10:16'};
      t.adSecure=t.adSecure||{status:'passed',detail:'未发现恶意跳转、欺骗性界面或高风险脚本',scannedAt:'2026-06-23 10:17'};
      const fail=failures[t.taskId];
      if(fail){
        t[fail.provider]={status:'failed',detail:fail.detail,scannedAt:t.created};
      }
      if(!this.auditSecurityPassed(t)){
        const failed=[t.virusTotal,t.adSecure].filter(x=>x.status==='failed').map(x=>x.detail);
        t.suggestedReviewNote=`第三方安全与合规检测未通过：${failed.join('；')}。请人工复核素材及落地页后提交最终审核结果。`;
        if(t.reviewMode==='automatic'){
          t.status='pending';t.reviewedAt='';t.reviewer='';t.note='';
          const ad=DB.ads.find(a=>a.id===t.adId);
          if(ad){ad.status='review';ad.rejectReason='';}
        }
      }
      if(t.status==='pending'){t.reviewMode='manual_pending';const pendingAd=DB.ads.find(a=>a.id===t.adId);if(pendingAd)pendingAd.status='review';}
      else if(!t.reviewMode||t.reviewMode==='automatic')t.reviewMode='manual';
    });
  },
  auditSecurityPassed(t){return t?.virusTotal?.status==='passed'&&t?.adSecure?.status==='passed';},
  auditSecurityBadge(t){
    if(!t?.virusTotal||!t?.adSecure) return '<span class="badge gray">检测中</span>';
    return this.auditSecurityPassed(t)?'<span class="badge green">检测通过</span>':'<span class="badge red">检测未通过</span>';
  },
  auditReviewTip(){
    return `<span class="field-tip" tabindex="0" aria-label="审核员检查项目" data-tip="审核员检查以下项目：&#10;• 素材内容是否符合平台广告政策&#10;• 素材与落地页内容是否一致（防止挂羊头卖狗肉）&#10;• 落地页是否存在强制下载、后退劫持、恶意弹窗等行为&#10;• 推广业务类型是否与 KYC 时声明的类型一致&#10;• 是否存在误导性元素（伪关闭按钮、伪视频播放按钮、伪通知消息、伪下拉菜单等）&#10;• 药品类广告须标注 &quot;Consult your doctor&quot;，仿制药须注明 Generic" style="margin-left:5px;color:var(--accent)">&#9432;</span>`;
  },
  syncDspAdvertiserSubject(){
    try{
      const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null'),account=dsp?.profile?.account||{};
      if(!dsp)return null;
      const memberships=Array.isArray(dsp.advertiserMemberships)?dsp.advertiserMemberships:[],activeId=dsp.activeAdvertiserId;
      const membership=memberships.find(item=>item.id===activeId&&!['review','rejected'].includes(item.status))||memberships.find(item=>!['review','rejected'].includes(item.status))||null;
      const session=localStorage.getItem('54ads_session_dsp')||'',subjectName=(membership?.name||account.companyName||'').trim();
      if(!subjectName)return null;
      const subjectId=membership?.id||account.advertiserSubjectId||account.advertiserId||`ADV-DSP-${String(account.email||session||'CURRENT').replace(/[^A-Za-z0-9]/g,'').slice(-18)||'CURRENT'}`;
      let target=DB.tenants.find(t=>t.type==='dsp'&&t.advertiserSubjectId===subjectId)||DB.tenants.find(t=>t.type==='dsp'&&account.email&&t.email===account.email);
      if(!target){
        let id=`T-DSP-${String(subjectId).replace(/[^A-Za-z0-9-]/g,'').replace(/^ADV-/,'').slice(-18)||'CURRENT'}`,suffix=1;
        while(DB.tenants.some(t=>t.id===id))id=`${id}-${suffix++}`;
        target={id,type:'dsp',customerType:'direct',commissionRate:0,org:subjectName,contact:'',email:account.email||'',user:account.email||session||'',plan:'',status:'active',created:membership?.created||new Date().toISOString().slice(0,10),lastLogin:'—',balance:0,spend30:0,items:0,geo:account.country||'—',note:'由 DSP 广告主主体同步',spend:0,imps:0,clicks:0,kycStatus:'pending'};
        DB.tenants.unshift(target);
      }
      const campaigns=Array.isArray(dsp.campaigns)?dsp.campaigns:[],creatives=Array.isArray(dsp.creatives)?dsp.creatives:[];
      const spend=campaigns.reduce((sum,item)=>sum+Number(item.spend||0),0),imps=campaigns.reduce((sum,item)=>sum+Number(item.imps||0),0),clicks=campaigns.reduce((sum,item)=>sum+Number(item.clicks||0),0);
      Object.assign(target,{dspLinked:true,hasAdvertiserSubject:!!membership,advertiserSubjectId:subjectId,advertiserSubjectName:subjectName,org:subjectName,contact:[account.firstName,account.lastName].filter(Boolean).join(' ')||target.contact||'',email:account.email||target.email||'',user:account.email||target.user||session||'',country:account.country||target.country||'—',businessType:account.businessType||target.businessType||'未声明',geo:account.country||target.geo||'—',balance:Number(dsp.balance||0),spend,spend30:spend,imps,clicks,items:creatives.length,kycStatus:account.identityVerified?'verified':account.verificationStatus==='review'?'review':account.verificationStatus==='rejected'?'rejected':'pending',legalName:account.companyName||subjectName,kycEmail:account.email||target.kycEmail||'—'});
      this.save();return target;
    }catch(e){console.warn('DSP 广告主主体同步失败',e);return null;}
  },
  syncDspVerificationSubmission(){
    try{
      const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null'), A=dsp?.profile?.account;
      const subjectTarget=this.syncDspAdvertiserSubject();
      if(!A||(!A.verificationStatus&&!A.identityVerified))return;
      const session=localStorage.getItem('54ads_session_dsp');
      const target=subjectTarget||DB.tenants.find(t=>t.type==='dsp'&&t.user===session)||DB.tenants.find(t=>t.type==='dsp'&&t.email===A.email);
      if(!target)return;
      const docs=A.verificationDocs||{}, labels={incorporation:'公司注册证书',authorization:'授权委托书',uboOwnership:'UBO 持股证明文件',directorIdentity:'董事 / 被授权人政府签发身份证件',bankAccountProof:'银行账户证明（对公收款主体一致性校验）'};
      if(!A.companyUboNone)(A.companyUbos||[]).forEach((u,i)=>labels['uboIdentity-'+u.id]='UBO '+(i+1)+' 身份证明文件');
      const signature=JSON.stringify([A.companySanctions,A.companyWhitelist,A.companyUbos,A.companyUboNone,A.companyUboReason,A.refundBankAccount,A.verificationSubmissionId,A.verificationAssistanceMode,A.verificationStatus,A.identityVerified,A.verificationType,A.companyName,A.registrationNo,A.country,A.businessType,A.firstName,A.lastName,A.email,A.phone,A.taxId,A.vatNo,A.buildingNo,A.street,A.state,A.city,A.postalCode,A.contactType,A.contactValue,A.verificationDocumentNumber,A.companyRepDocumentNumber,A.verificationIssuingCountry,A.companyRepIssuingCountry,A.companyOperatorRole,Object.keys(docs).map(k=>[docs[k]?.name,docs[k]?.fileId])]);
      if(target.dspSubmissionSignature===signature){target.dspLinked=true;return;}
      const type=A.verificationType||A.type||'individual';
      Object.assign(target,{dspLinked:true,dspSubmissionSignature:signature,verificationAssistanceMode:A.verificationAssistanceMode||"",kycClientClass:['A1','A2'].includes(A.clientClass)?A.clientClass:['A1','A2'].includes(A.accessAgreement?.version)?A.accessAgreement.version:target.kycClientClass||'A1',kycWhitelist:A.companyWhitelist||null,kycSanctions:A.companySanctions||null,kycUbos:A.companyUboNone?[]:(A.companyUbos||[]),kycUboNone:!!A.companyUboNone,kycUboReason:A.companyUboReason||'',refundBankAccount:A.refundBankAccount?{...A.refundBankAccount,verified:A.identityVerified===true}:target.refundBankAccount||null,kycStatus:A.identityVerified?'verified':A.verificationStatus==='review'?'review':A.verificationStatus==='rejected'?'rejected':'pending',kycType:type,legalName:type==='company'?(A.companyName||target.org):`${A.firstName||''} ${A.lastName||''}`.trim()||target.org,firstName:A.firstName||'',lastName:A.lastName||'',country:A.country||'—',businessType:A.businessType||'未声明',taxId:A.taxId||'—',vatNo:A.vatNo||'',registrationNo:type==='company'?A.registrationNo||'—':'—',birthDate:type==='individual'?A.birthDate||'—':'—',kycEmail:A.email||'—',kycPhone:A.phone||'—',contactType:A.contactType||'',contactValue:A.contactValue||'',buildingNo:A.buildingNo||'',street:A.street||'',state:A.state||'',city:A.city||'',postalCode:A.postalCode||'',kycContact:`${A.contactType||'—'} ${A.contactValue||''}`.trim(),kycAddress:[A.buildingNo,A.street,A.city,A.state,A.postalCode].filter(Boolean).join(', ')||'—',kycDocumentType:type==='company'?(A.companyRepDocType||'passport'):(A.verificationDocType||'passport'),kycDocumentNumber:type==='company'?(A.companyRepDocumentNumber||'—'):(A.verificationDocumentNumber||'—'),kycIssuingCountry:type==='company'?(A.companyRepIssuingCountry||A.verificationIssuingCountry||A.country||'—'):(A.verificationIssuingCountry||A.country||'—'),kycOperatorRole:type==='company'?(A.companyOperatorRole||'legal'):'—',submittedAt:A.verificationSubmittedAt||'2026-08-18 15:10',reviewedAt:A.identityVerified?A.verificationReviewedAt||'—':'—',reviewer:A.identityVerified?'OPS 审核员':'待分配',kycOpinion:A.verificationReviewReason||'等待人工审核',kycDocFiles:Object.keys(docs).filter(k=>docs[k]&&labels[k]).map(k=>({...docs[k]})),kycDocs:Object.keys(docs).filter(k=>docs[k]&&labels[k]).map(k=>`${labels[k]}${docs[k].name?' · '+docs[k].name:''}`)});
    }catch(e){}
  },
  syncDspCreativeAudits(){
    try{
      const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null');
      if(!dsp||!Array.isArray(dsp.creatives))return false;
      DB.campaigns=DB.campaigns||[];DB.adGroups=DB.adGroups||[];DB.creatives=DB.creatives||[];DB.ads=DB.ads||[];DB.audits=DB.audits||[];DB.assetFiles=DB.assetFiles||[];
      const account=dsp.profile?.account||{},session=localStorage.getItem('54ads_session_dsp');
      const tenant=this.syncDspAdvertiserSubject()||DB.tenants.find(t=>t.type==='dsp'&&t.user===session)||DB.tenants.find(t=>t.type==='dsp'&&t.email===account.email);
      if(!tenant)return false;
      tenant.dspLinked=true;
      const advertiserId=`DSP-${tenant.id}`;
      let advertiser=DB.advertisers.find(a=>a.dspLinked&&a.tenantId===tenant.id)||DB.advertisers.find(a=>a.id===advertiserId);
      const advertiserData={id:advertiserId,name:account.companyName||tenant.org||account.email||'DSP 广告主',cat:account.businessType||tenant.businessType||'未分类',dept:'DSP 广告主',sales:'—',telegram:'',note:'由 DSP 账户同步',status:tenant.status==='suspended'?'disabled':'active',balance:Number(dsp.balance||0),spend:Number(tenant.spend||0),imps:Number(tenant.imps||0),clicks:Number(tenant.clicks||0),created:tenant.created||new Date().toISOString().slice(0,10),kycStatus:account.identityVerified?'verified':account.verificationStatus==='review'?'review':account.verificationStatus==='rejected'?'rejected':tenant.kycStatus||'pending',kycType:'company',legalName:account.companyName||tenant.legalName||tenant.org,dspLinked:true,tenantId:tenant.id};
      if(!advertiser){advertiser={...advertiserData};DB.advertisers.push(advertiser);}else Object.assign(advertiser,advertiserData,{id:advertiser.id});
      let changed=false;
      const clone=value=>JSON.parse(JSON.stringify(value||{}));
      const now=()=>new Date().toLocaleString('sv-SE').slice(0,16);
      const linkedId=(rows,linkKey,sourceId,prefix)=>rows.find(row=>row.dspLinked&&row[linkKey]===sourceId)?.id||(rows.some(row=>row.id===sourceId&&!row.dspLinked)?`${prefix}-${sourceId}`:sourceId);
      for(const creative of dsp.creatives){
        const fromOps=!!creative.opsOrigin&&!!creative.opsCreativeId;
        const latestOpsVersion=fromOps?Math.max(0,...DB.audits.filter(t=>t.adId===creative.opsCreativeId).map(t=>Number(t.deliveryVersion||1))):0;
        if(fromOps&&!(creative.pendingVersion?.status==='review'&&Number(creative.pendingVersion.version||1)>latestOpsVersion)&&!(creative.status==='review'&&Number(creative.version||1)>latestOpsVersion))continue;
        const submitted=creative.pendingVersion?.status==='review'?creative.pendingVersion:(creative.status==='review'?creative:null);
        if(!submitted)continue;
        const version=Number(submitted.version||creative.version||creative.reviewRound||1);
        if(DB.audits.some(task=>task.dspLinked&&task.dspCreativeId===creative.id&&Number(task.deliveryVersion||1)===version))continue;
        const sourceCampaign=(dsp.campaigns||[]).find(cp=>cp.id===(creative.camp||submitted.camp))||{id:creative.camp||submitted.camp||`C-${creative.id}`,name:'未命名广告计划'};
        const sourceGroup=(dsp.adGroups||[]).find(group=>group.id===(creative.groupId||submitted.groupId))||{id:creative.groupId||submitted.groupId||`G-${creative.id}`,camp:sourceCampaign.id,name:creative.group||submitted.group||'未命名广告组',format:submitted.fmt||creative.fmt};
        const campaignId=fromOps&&sourceCampaign.opsCampaignId?sourceCampaign.opsCampaignId:linkedId(DB.campaigns,'dspCampaignId',sourceCampaign.id,'DSP-C');
        const groupId=fromOps&&sourceGroup.opsGroupId?sourceGroup.opsGroupId:linkedId(DB.adGroups,'dspGroupId',sourceGroup.id,'DSP-G');
        const creativeId=fromOps?creative.opsCreativeId:linkedId(DB.creatives,'dspCreativeId',creative.id,'DSP-CR');
        const campaignSnapshot={...clone(sourceCampaign),id:campaignId,dspCampaignId:sourceCampaign.id,advertiserId:advertiser.id,advertiser:advertiser.name,dspLinked:!fromOps};
        let campaign=DB.campaigns.find(cp=>cp.id===campaignId);if(campaign)Object.assign(campaign,campaignSnapshot);else DB.campaigns.unshift(campaignSnapshot);
        const groupSnapshot={...clone(sourceGroup),id:groupId,camp:campaignId,dspGroupId:sourceGroup.id,dspLinked:!fromOps};
        let group=DB.adGroups.find(item=>item.id===groupId);if(group)Object.assign(group,groupSnapshot);else DB.adGroups.unshift(groupSnapshot);
        let assetId=submitted.assetId||creative.assetId||null;
        if(assetId){
          const sourceAsset=(dsp.assetFiles||[]).find(asset=>asset.id===assetId);
          if(sourceAsset){const opsAssetId=linkedId(DB.assetFiles,'dspAssetId',sourceAsset.id,'DSP-ASSET'),assetData={...clone(sourceAsset),id:opsAssetId,dspAssetId:sourceAsset.id,dspLinked:true};let asset=DB.assetFiles.find(item=>item.id===opsAssetId);if(asset)Object.assign(asset,assetData);else DB.assetFiles.push(assetData);assetId=opsAssetId;}
        }
        const snapshot={...clone(creative),...clone(submitted),id:creativeId,camp:campaignId,groupId,group:groupSnapshot.name,assetId,dspCreativeId:creative.id,dspLinked:true,opsDelivery:true,status:'review',version};
        let opsCreative=DB.creatives.find(item=>item.id===creativeId);if(opsCreative)Object.assign(opsCreative,snapshot);else DB.creatives.unshift(clone(snapshot));
        const adData={...clone(snapshot),campaignId,advertiserId:advertiser.id,textTitle:snapshot.headline||snapshot.textTitle||'',textDescription:snapshot.description||snapshot.textDescription||'',textCta:snapshot.cta||snapshot.textCta||'',imps:Number(snapshot.imps||0),clicks:Number(snapshot.clicks||0)};
        let ad=DB.ads.find(item=>item.id===creativeId);if(ad)Object.assign(ad,adData);else DB.ads.unshift(adData);
        DB.audits.unshift({taskId:`AU-DSP-${String(creative.id).replace(/[^A-Za-z0-9-]/g,'')}-V${version}`,adId:creativeId,dspCreativeId:creative.id,advId:advertiser.id,campaignId,source:'internal',status:'pending',created:creative.resubmittedAt||creative.submittedAt||creative.updatedAt||creative.created||now(),deliveryVersion:version,opsDelivery:true,dspLinked:true,deliverySnapshot:clone(snapshot),campaignSnapshot:clone(campaignSnapshot),groupSnapshot:clone(groupSnapshot),virusTotal:{status:'passed',detail:'0 / 96 个安全引擎报告风险',scannedAt:now()},adSecure:{status:'passed',detail:'未发现恶意跳转、欺骗性界面或高风险脚本',scannedAt:now()},reviewMode:'manual_pending'});
        changed=true;
      }
      return changed;
    }catch(e){console.warn('DSP 创意审核任务同步失败',e);return false;}
  },
  dspAuditIsCurrent(task){
    try{const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null'),creative=dsp?.creatives?.find(item=>item.id===(task.dspCreativeId||task.adId));if(!creative)return false;const submitted=creative.pendingVersion?.status==='review'?creative.pendingVersion:(creative.status==='review'?creative:null);return !!submitted&&Number(submitted.version||creative.version||creative.reviewRound||1)===Number(task.deliveryVersion||1);}catch(e){return false;}
  },
  syncDspAuditResult(task,status){
    if(!task?.dspLinked)return true;
    try{
      const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null'),creative=dsp?.creatives?.find(item=>item.id===(task.dspCreativeId||task.adId));
      if(!creative)return false;
      const approved=status==='approved',reason=task.note||'创意未通过平台审核，请修改后重新提交。';
      if(creative.pendingVersion){
        if(approved){Object.assign(creative,creative.pendingVersion);delete creative.pendingVersion;delete creative.changeStatus;creative.status='active';creative.rejectReason='';}
        else{creative.pendingVersion.status='rejected';creative.pendingVersion.rejectReason=reason;creative.changeStatus='rejected';creative.rejectReason=reason;}
      }else{creative.status=approved?'active':'rejected';creative.rejectReason=approved?'':reason;}
      creative.auditStatus=approved?'approved':'rejected';creative.auditOpinion=approved?(task.note||'审核通过'):reason;creative.reviewer=task.reviewer;creative.reviewedAt=task.reviewedAt;creative.auditTaskId=task.taskId;
      const campaign=dsp.campaigns?.find(item=>item.id===creative.camp),siblings=(dsp.creatives||[]).filter(item=>item.camp===creative.camp);
      if(campaign){campaign.auditStatus=siblings.some(item=>item.status==='active')?'approved':siblings.some(item=>item.status==='review'||item.pendingVersion?.status==='review')?'review':siblings.length&&siblings.every(item=>item.status==='rejected')?'rejected':'pending';campaign.deliveryStatus=siblings.some(item=>item.status==='active')?'active':campaign.auditStatus;campaign.auditUpdatedAt=task.reviewedAt;}
      dsp.notifications=dsp.notifications||[];
      if(!dsp.notifications.some(item=>item.auditTaskId===task.taskId))dsp.notifications.unshift({id:Math.max(0,...dsp.notifications.map(item=>Number(item.id)||0))+1,type:'audit',title:approved?'创意审核通过':'创意审核被拒',desc:approved?`「${creative.name}」(${creative.id}) 已通过平台审核。`:`「${creative.name}」(${creative.id}) 审核未通过，原因：${reason}`,time:'刚刚',read:false,auditTaskId:task.taskId});
      localStorage.setItem('ht-dsp',JSON.stringify(dsp));return true;
    }catch(e){console.warn('DSP 创意审核结果回写失败',e);return false;}
  },
  syncSspVerificationSubmission(){
    try{
      const ssp=JSON.parse(localStorage.getItem('ht-ssp')||'null'), A=ssp?.profile?.account;
      if(!A||(!A.verificationStatus&&!A.identityVerified))return;
      const session=localStorage.getItem('54ads_session_ssp');
      const target=DB.tenants.find(t=>t.type==='ssp'&&t.user===session)||DB.tenants.find(t=>t.type==='ssp'&&t.email===A.email)||DB.tenants.find(t=>t.type==='ssp');
      if(!target)return;
      const docs=A.verificationDocs||{}, labels={incorporation:'公司注册证书',authorization:'授权委托书'};
      const type=A.verificationType||A.type||'individual';
      Object.assign(target,{sspLinked:true,kycStatus:A.identityVerified?'verified':A.verificationStatus==='review'?'review':A.verificationStatus==='rejected'?'rejected':'pending',kycType:type,legalName:type==='company'?(A.companyName||target.org):`${A.firstName||''} ${A.lastName||''}`.trim()||target.org,country:A.country||'—',businessType:A.businessType||'未声明',taxId:A.taxId||'—',registrationNo:type==='company'?A.registrationNo||'—':'—',birthDate:type==='individual'?A.birthDate||'—':'—',kycEmail:A.email||'—',kycPhone:A.phone||'—',kycContact:`${A.contactType||'—'} ${A.contactValue||''}`.trim(),kycAddress:[A.buildingNo,A.street,A.city,A.state,A.postalCode].filter(Boolean).join(', ')||'—',kycDocumentType:type==='company'?(A.companyRepDocType||'passport'):(A.verificationDocType||'passport'),kycDocumentNumber:type==='company'?(A.companyRepDocumentNumber||'—'):(A.verificationDocumentNumber||'—'),kycIssuingCountry:A.verificationIssuingCountry||A.country||'—',kycOperatorRole:type==='company'?(A.companyOperatorRole||'legal'):'—',submittedAt:A.verificationSubmittedAt||'—',reviewedAt:A.verificationReviewedAt||'—',reviewer:A.identityVerified?(A.verificationReviewer||'OPS 审核员'):'待分配',kycOpinion:A.verificationReviewReason||'等待人工审核',kycDocFiles:Object.keys(docs).filter(k=>docs[k]&&labels[k]).map(k=>({...docs[k]})),kycDocs:Object.keys(docs).filter(k=>docs[k]&&labels[k]).map(k=>`${labels[k]}${docs[k].name?' · '+docs[k].name:''}`)});
    }catch(e){}
  },
  save(){ try{ localStorage.setItem('ht-admin', JSON.stringify(Object.assign({__v:2}, DB))); }catch(e){} this.syncOpsTodoButton?.(); },
  formatDateTime(value, fallbackTime='10:00'){
    const raw=String(value??'').trim();
    if(!raw||raw==='—') return '—';
    if(/^\d{4}-\d{2}-\d{2}$/.test(raw)) return `${raw} ${fallbackTime}`;
    const normalized=raw.replace('T',' ');
    const match=normalized.match(/^(\d{4}-\d{2}-\d{2})\s+(\d{1,2}):(\d{2})/);
    return match?`${match[1]} ${match[2].padStart(2,'0')}:${match[3]}`:raw;
  },
  nowDateTime(){return new Date().toLocaleString('sv-SE',{hour12:false}).slice(0,16);},

  /* 读取 SuperAdmin 保存的平台外观配置并应用到 OPS 系统 */
  _applyPlatformCfg(){
    try {
      const cfg = JSON.parse(localStorage.getItem('54ads_platform_cfg'));
      if(!cfg) return;

      // 应用皮肤主题色
      const skinMap = {
        blue:   {accent:'#2563eb', soft:'rgba(37,99,235,.09)',  strong:'#1d4ed8'},
        indigo: {accent:'#4f46e5', soft:'rgba(79,70,229,.09)',  strong:'#3730a3'},
        green:  {accent:'#059669', soft:'rgba(5,150,105,.09)',   strong:'#047857'},
        orange: {accent:'#ea580c', soft:'rgba(234,88,12,.09)',   strong:'#c2410c'},
        red:    {accent:'#dc2626', soft:'rgba(220,38,38,.09)',   strong:'#b91c1c'},
      };
      const s = skinMap[cfg.skin];
      if(s){
        const root = document.documentElement;
        root.style.setProperty('--accent',        s.accent);
        root.style.setProperty('--accent-soft',   s.soft);
        root.style.setProperty('--accent-strong', s.strong);
      }

      // 应用 LOGO（DOMContentLoaded 后再操作 DOM）
      const applyLogo = () => {
        const logoEl = document.querySelector('.sidebar .logo');
        if(!logoEl) return;
        if(cfg.logoImg){
          logoEl.innerHTML = `<img src="${cfg.logoImg}" style="width:100%;height:100%;object-fit:contain;border-radius:inherit">`;
          logoEl.style.padding = '0';
        } else if(cfg.logoText){
          logoEl.textContent = cfg.logoText;
          logoEl.style.padding = '';
        }
      };
      if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyLogo);
      else applyLogo();

    } catch(e){}
  },
  resetData(){ localStorage.removeItem('ht-admin'); this.toast('演示数据已重置'); setTimeout(()=>location.reload(), 600); },

  renderNav(){
    document.getElementById('nav').innerHTML = NAV.map(g=>`
      <div class="nav-group-label">${g.group}</div>
      ${g.items.map(it=>`<button class="nav-item" data-id="${it.id}" onclick="App.go('${it.id}')">${svg(it.ico)}<span>${it.label}</span>${it.badge?`<span class="badge-dot">${it.badge}</span>`:''}</button>`).join('')}
    `).join('');
  },
  go(id){
    this.cur = id;
    const meta = NAV.flatMap(g=>g.items).find(i=>i.id===id) || PAGES[id] || {label:'',sub:''};
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.id===(meta.nav||id)));
    document.getElementById('topTitle').textContent = meta.label;
    document.getElementById('topSub').textContent = meta.sub;
    document.getElementById('content').innerHTML = `<div class="view active">${this['view_'+id]()}</div>`;
    if(this['after_'+id]) this['after_'+id]();
    window.scrollTo(0,0);
  },

  toast(msg, type='ok'){
    const ico = type==='ok'? I.check : (type==='err'? '<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>' : '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>');
    const el = document.createElement('div');
    el.className = `toast ${type==='err'?'err':type}`;
    el.innerHTML = `<span class="t-ico">${svg(ico)}</span><span>${msg}</span>`;
    document.getElementById('toastWrap').appendChild(el);
    setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateX(40px)'; el.style.transition='.3s'; setTimeout(()=>el.remove(),300); }, 2600);
  },
  validateRequired(fields){
    fields.forEach(([el,,target])=>(target||el)?.classList.remove('invalid'));
    const missing = fields.find(([el])=>!el || !String(el.value??'').trim());
    if(!missing) return true;
    const [el, label, target] = missing;
    const focusEl = target || el;
    if(focusEl){
      focusEl.classList.add('invalid');
      const clear = ()=>focusEl.classList.remove('invalid');
      el?.addEventListener('input', clear, {once:true});
      el?.addEventListener('change', clear, {once:true});
      focusEl.focus();
      focusEl.scrollIntoView({behavior:'smooth', block:'center'});
    }
    this.toast(`请${el?.tagName==='SELECT'?'选择':'填写'}${label}`,'warn');
    return false;
  },
  modal(html, wide){
    const mask = document.getElementById('modalMask');
    mask.innerHTML = `<div class="modal ${wide?'wide':''}">${html}</div>`;
    mask.classList.add('open');
    mask.onclick = e => { if(e.target===mask && !App._uploading) App.closeModal(); };
  },
  closeModal(){ document.getElementById('modalMask').classList.remove('open'); },
  copy(t,b){ navigator.clipboard?.writeText(t).catch(()=>{}); this.toast('已复制到剪贴板'); if(b){const o=b.innerHTML;b.innerHTML=svg(I.check);setTimeout(()=>b.innerHTML=o,1200);} },

  /* ---------- 运营待办 ---------- */
  opsTodoItems(){
    const items=[
      {key:'identity',label:'广告主身份审核',count:(DB.tenants||[]).filter(item=>item.type==='dsp'&&item.kycStatus==='review').length,tone:'amber',action:'进入广告主管理'},
      {key:'audit',label:'广告审核',count:(DB.audits||[]).filter(item=>item.status==='pending').length,tone:'blue',action:'进入广告审核'},
      {key:'recharge',label:'充值审核',count:(DB.recharges||[]).filter(item=>['wire','manual'].includes(item.paymentMethod)&&item.status==='pending_review').length,tone:'amber',action:'进入充值管理'},
      {key:'refund',label:'退款审核',count:(DB.refunds||[]).filter(item=>item.status==='pending_review').length,tone:'red',action:'进入退款管理'}
    ];
    return items.filter(item=>item.count>0);
  },
  syncOpsTodoButton(){
    const badge=document.getElementById('todoTopbarCount');if(!badge)return;
    const count=this.opsTodoItems().reduce((sum,item)=>sum+item.count,0);
    badge.hidden=count<1;badge.textContent=count>99?'99+':String(count);
    const button=document.getElementById('todoBtn');if(button)button.setAttribute('aria-label',count?`待办事项，${count} 项待处理`:'待办事项');
  },
  opsTodoItem(item){
    return `<button type="button" class="dash-todo-row is-${item.tone}" onclick="App.openOpsTodo('${item.key}',event)"><span class="dash-todo-main"><i class="dash-todo-indicator" aria-hidden="true"></i><span><b>${item.label}</b><small>${item.count} 项待处理 · ${item.action}</small></span></span><span class="todo-pop-arrow" aria-hidden="true">${svg('<path d="m9 18 6-6-6-6"/>')}</span></button>`;
  },
  toggleOpsTodoPop(e){
    if(e)e.stopPropagation();
    const existing=document.getElementById('todoPop');if(existing){this.closeOpsTodoPop();return;}
    this.closeNotifPop();
    const button=document.getElementById('todoBtn');if(!button)return;
    const items=this.opsTodoItems(),count=items.reduce((sum,item)=>sum+item.count,0),rect=button.getBoundingClientRect(),pop=document.createElement('div');
    pop.id='todoPop';pop.className='todo-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','待办事项');
    pop.style.top=(rect.bottom+8)+'px';pop.style.right=Math.max(12,window.innerWidth-rect.right)+'px';
    pop.innerHTML=`<div class="todo-pop-head"><div><b>待办事项</b><p>需要运营人员处理的审核任务</p></div><span class="dash-todo-count">${count}</span></div>${items.length?`<div class="todo-pop-list">${items.map(item=>this.opsTodoItem(item)).join('')}</div>`:`<div class="todo-pop-empty">${svg(I.check)}<b>当前没有待办事项</b><span>所有审核任务均已处理</span></div>`}`;
    document.body.appendChild(pop);button.classList.add('is-active');button.setAttribute('aria-expanded','true');
    this._opsTodoOut=event=>{if(!pop.contains(event.target)&&event.target!==button&&!button.contains(event.target))this.closeOpsTodoPop();};
    setTimeout(()=>document.addEventListener('click',this._opsTodoOut,true),0);
  },
  closeOpsTodoPop(){
    const pop=document.getElementById('todoPop');if(pop)pop.remove();
    if(this._opsTodoOut)document.removeEventListener('click',this._opsTodoOut,true);
    const button=document.getElementById('todoBtn');if(button){button.classList.remove('is-active');button.setAttribute('aria-expanded','false');}
  },
  openOpsTodo(type,e){
    if(e)e.stopPropagation();this.closeOpsTodoPop();
    if(type==='identity'){
      this.go('dsp');this.dspF.kyc='review';const select=document.getElementById('dspKyc');if(select)select.value='review';this.pages.dsp=1;this.renderDsp();return;
    }
    if(type==='audit'){
      this.go('audit');const button=[...document.querySelectorAll('#auditFilter button')].find(item=>item.textContent.trim()==='待审核');if(button)this.filterAudit(button,'pending');else this.renderAudit('pending');return;
    }
    if(type==='recharge'){
      this.finTab='recharge';this.go('finance');const select=document.getElementById('rcStatusFilter');if(select)select.value='pending_review';this.setRechargeStatusSelect('pending_review');return;
    }
    if(type==='refund'){
      this.finTab='refund';this.go('finance');const select=document.getElementById('refundStatusFilter');if(select)select.value='pending_review';this.pages.refund=1;this.renderRefunds();
    }
  },

  /* ---------- 消息通知 ---------- */
  unreadCount(){ return DB.notifications.filter(n=>!n.read).length; },
  // 同步铃铛未读红点 / 角标
  syncBell(){
    const btn = document.getElementById('bellBtn');
    if(!btn) return;
    const n = this.unreadCount();
    let dot = btn.querySelector('.dot');
    if(n > 0){
      if(!dot){ dot = document.createElement('span'); dot.className = 'dot'; btn.appendChild(dot); }
      dot.classList.add('count'); dot.textContent = n > 9 ? '9+' : n;
    } else if(dot){ dot.remove(); }
  },
  // 单条通知列表项
  notifItem(n){
    const M = NOTIF[n.type] || NOTIF.system;
    return `<div class="notif-item ${n.read?'':'unread'}" onclick="App.readNotif(${n.id})">
      <span class="row-ico" style="background:${M.bg};color:${M.color}">${svg(M.ico)}</span>
      <div class="notif-body">
        <div class="flex between"><b>${n.title}</b><span class="notif-time">${n.time}</span></div>
        <p>${n.desc}</p>
      </div>
      ${n.read?'':'<span class="notif-dot"></span>'}
    </div>`;
  },
  // 铃铛下拉面板（最近 5 条）
  toggleNotif(e){
    if(e) e.stopPropagation();
    this.closeOpsTodoPop();
    const exist = document.getElementById('notifPop');
    if(exist){ exist.remove(); document.removeEventListener('click', this._notifOut, true); return; }
    const btn = document.getElementById('bellBtn');
    const r = btn.getBoundingClientRect();
    const pop = document.createElement('div');
    pop.id = 'notifPop'; pop.className = 'notif-pop';
    pop.style.top = (r.bottom + 8) + 'px';
    pop.style.right = Math.max(12, window.innerWidth - r.right) + 'px';
    const recent = DB.notifications.slice(0, 5);
    pop.innerHTML = `
      <div class="notif-head">
        <b>通知</b>
        <span class="badge ${this.unreadCount()?'red':'gray'}">${this.unreadCount()} 条未读</span>
        <div class="spacer"></div>
        <button class="link-btn" onclick="App.markAllRead()">全部已读</button>
      </div>
      <div class="notif-list">${recent.map(n=>this.notifItem(n)).join('')}</div>
      <div class="notif-foot"><button class="btn btn-subtle btn-sm" style="width:100%;justify-content:center" onclick="App.openNotifCenter()">查看全部通知</button></div>`;
    document.body.appendChild(pop);
    this._notifOut = (ev)=>{ if(!pop.contains(ev.target) && ev.target!==btn && !btn.contains(ev.target)){ this.toggleNotif(); } };
    setTimeout(()=>document.addEventListener('click', this._notifOut, true), 0);
  },
  closeNotifPop(){ const p=document.getElementById('notifPop'); if(p){ p.remove(); document.removeEventListener('click', this._notifOut, true); } },
  readNotif(id){
    const n = DB.notifications.find(x=>x.id===id); if(n) n.read = true;
    this.save(); this.syncBell();
    this.refreshNotifViews();
  },
  markAllRead(){
    DB.notifications.forEach(n=>n.read=true);
    this.save(); this.syncBell();
    this.refreshNotifViews();
    this.toast('已全部标记为已读');
  },
  refreshNotifViews(){
    if(document.getElementById('notifPop')){ this.closeNotifPop(); this.toggleNotif(); }
    if(document.getElementById('notifCenter')) this.renderNotifCenter(this._notifFilter||'all');
  },
  // 通知中心弹框（全部通知）
  openNotifCenter(){
    this.closeNotifPop();
    this.modal(`
      <div class="modal-head"><div><h3>通知中心</h3><p>共 ${DB.notifications.length} 条 · ${this.unreadCount()} 条未读</p></div><div class="spacer"></div>
        <button class="btn btn-ghost btn-sm" onclick="App.markAllRead()">${svg(I.check)}全部已读</button>
        <button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body" id="notifCenter">
        <div id="notifCenterList"></div>
      </div>`, true);
    this.renderNotifCenter();
  },
  renderNotifCenter(){
    const el = document.getElementById('notifCenterList'); if(!el) return;
    el.innerHTML = DB.notifications.length
      ? `<div class="notif-list">${DB.notifications.map(n=>this.notifItem(n)).join('')}</div>`
      : `<div class="muted" style="text-align:center;padding:36px">暂无通知</div>`;
  },

  statusBadge(s){ const [c,t]=STATUS[s]||['gray',s]; return `<span class="badge ${c}"><span class="dot-status ${c}"></span>${t}</span>`; },
  typeTag(t){ const T=TYPE[t]; return `<span class="tag-type ${T.tag}">${T.short}</span>`; },
  riskBadge(r){ const m={high:['red','高风险'],mid:['amber','中风险'],low:['green','低风险']}; const [c,t]=m[r]||['gray',r]; return `<span class="badge ${c}">${t}</span>`; },

  mkChart(id,type,data,opts){
    const ctx=document.getElementById(id); if(!ctx) return;
    if(this.charts[id]) this.charts[id].destroy();
    this.charts[id]=new Chart(ctx,{type,data,options:Object.assign({responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{padding:10,cornerRadius:8,backgroundColor:'#0f1b2d'}}},opts||{})});
  },

  pageSlice(arr,key){ const per=this.PER_PAGE; const total=Math.max(1,Math.ceil(arr.length/per)); let p=Math.min(this.pages[key]||1,total); this.pages[key]=p; return arr.slice((p-1)*per,p*per); },
  pagerHTML(key,total){
    const per=this.PER_PAGE, pages=Math.max(1,Math.ceil(total/per)); let cur=Math.min(this.pages[key]||1,pages); this.pages[key]=cur;
    if(total<=per) return '';
    const b=(p,lbl,dis,act)=>`<button class="page-btn${act?' active':''}" ${dis?'disabled':''} onclick="App.setPage('${key}',${p})">${lbl}</button>`;
    let nums=''; for(let i=1;i<=pages;i++) nums+=b(i,i,false,i===cur);
    return `<div class="pager"><span class="pager-info">共 ${total} 条 · 第 ${cur}/${pages} 页</span><div class="pager-btns">${b(Math.max(1,cur-1),'‹',cur===1)}${nums}${b(Math.min(pages,cur+1),'›',cur===pages)}</div></div>`;
  },
  setPage(key,p){
    this.pages[key]=p;
    const fn = {
      plan:    () => this.renderPlans(),
      ads:     () => this.renderAds(),
      audit:   () => this.renderAudit(),
      recharge:() => this.renderRecharge(),
      refund:  () => this.renderRefunds(),
      consume: () => this.renderConsume(),
    }[key];
    if(fn) fn(); else this.go(this.cur);
  },

  /* ============ 运营总览 ============ */
  dashRangeMeta(){
    const days = this.dashRange || 30;
    const factor = days / 30;
    return {
      days,
      factor,
      label: `近 ${days} 天`,
      grossDelta: days===7?'5.6%':days===14?'8.7%':'12.4%',
      spendDelta: days===7?'4.1%':days===14?'6.8%':'9.2%',
      revDelta: days===7?'3.9%':days===14?'5.9%':'7.8%',
      bidDelta: days===7?'2.4%':days===14?'3.7%':'5.1%',
    };
  },
  salesCommissionAmount(tenant,spend){
    return tenant?.customerType==='agency'?Number(spend||0)*Number(tenant.commissionRate||0)/100:0;
  },
  platformRevenueAmount(tenant,spend){
    return Math.max(0,Number(spend||0)-this.salesCommissionAmount(tenant,spend));
  },
  platformRevenueTip(){
    return '平台收入 = 当前统计周期内广告主实际消耗 − 销售分佣。当前采购成本尚未纳入统计，因此该指标不代表平台净利润。';
  },
  view_dash(){
    const meta = this.dashRangeMeta();
    const dsp=DB.tenants.filter(t=>t.type==='dsp');
    const spend=dsp.reduce((s,t)=>s+(t.spend30||0),0)*meta.factor;
    const salesCommission=dsp.reduce((sum,t)=>sum+this.salesCommissionAmount(t,Number(t.spend30||0)*meta.factor),0);
    const platformRevenue=Math.max(0,spend-salesCommission);
    const activeCampaigns=(DB.campaigns||[]).filter(c=>c.status==='active');
    const pendingAudits=(DB.audits||[]).filter(a=>a.status==='pending');
    const kpis=[
      {ico:I.money,tone:'green',label:`平台收入（${meta.label}）`,tip:this.platformRevenueTip(),val:fmtMoney(platformRevenue),changeType:'up',change:`较上期 ${meta.grossDelta}`,sub:'广告消耗扣除销售分佣'},
      {ico:I.bid,tone:'indigo',label:`广告主消耗（${meta.label}）`,val:fmtMoney(spend),changeType:'up',change:`较上期 ${meta.spendDelta}`,sub:`${dsp.length} 个广告主账户`},
      {ico:I.banner,tone:'blue',label:'投放中广告计划',val:activeCampaigns.length,changeType:'up',change:'较上期 +2',sub:`全部 ${(DB.campaigns||[]).length} 个广告计划`},
      {ico:I.review,tone:'amber',label:'待审核广告创意',val:pendingAudits.length,changeType:'warn',change:'需处理',sub:'等待人工审核'},
    ];
    return `
    <div class="ops-dashboard">
    <div class="page-head ops-dashboard-head">
      <div><h1>运营总览</h1><p>广告主投放、创意审核与平台收入概览 · 截至 2026-10-07</p></div>
      <div class="spacer"></div>
      <div class="segment" aria-label="运营总览统计周期">
        ${[7,14,30].map(d=>`<button class="${meta.days===d?'active':''}" aria-pressed="${meta.days===d}" onclick="App.setDashRange(${d})">近 ${d} 天</button>`).join('')}
      </div>
    </div>
    <div class="grid cols-4 ops-dashboard-kpis">
      ${kpis.map(k=>`<article class="card kpi ops-dashboard-kpi tone-${k.tone}"><div class="kpi-top"><div class="kpi-ico">${svg(k.ico)}</div><div class="kpi-label">${k.label}${k.tip?` <span class="tip-icon" tabindex="0" role="button" aria-label="平台收入计算说明" data-tip="${k.tip}">&#9432;</span>`:''}</div></div><div class="kpi-val">${k.val}</div><div class="kpi-foot"><span class="ops-dashboard-change ${k.changeType}">${k.changeType==='up'?svg('<path d="m6 15 6-6 6 6"/>'):svg(I.alert)}${k.change}</span><span title="${k.sub}">${k.sub}</span></div></article>`).join('')}
    </div>
    <div class="grid cols-2 ops-dashboard-panels">
      <section class="card ops-dashboard-panel"><div class="card-head"><div><h3>广告消耗与平台收入</h3><div class="cell-sub" style="margin-top:4px">${meta.label}趋势</div></div></div><div class="card-pad"><div class="chart-box"><canvas id="dashSpendRevenue" aria-label="广告消耗与平台收入图表"></canvas></div></div></section>
      <section class="card ops-dashboard-panel"><div class="card-head"><div><h3>各广告形式消耗占比</h3><div class="cell-sub" style="margin-top:4px">${meta.label} · 查看不同广告形式的消耗结构</div></div></div><div class="card-pad"><div class="chart-box"><canvas id="dashFormatMix" aria-label="各广告形式消耗占比图表"></canvas></div></div></section>
    </div>
    <div class="grid cols-2 ops-dashboard-panels">
      <section class="card ops-dashboard-panel ops-dashboard-table-card">
        <div class="card-head"><h3>消耗 Top 广告主</h3><div class="spacer"></div><button class="btn btn-subtle btn-sm" onclick="App.go('dsp')">查看全部</button></div>
        <div class="table-wrap"><table><thead><tr><th>广告主</th><th class="num">${meta.label}消耗</th><th class="num">广告计划</th></tr></thead>
        <tbody>${dsp.slice().sort((a,b)=>b.spend30-a.spend30).slice(0,4).map(t=>`<tr><td><div class="cell-flex"><span class="biz-ico" style="background:${TYPE.dsp.bg};color:${TYPE.dsp.color}">${svg(I.demand)}</span><div><div class="cell-main">${t.org}</div><div class="cell-sub mono">${t.user}</div></div></div></td><td class="num cell-main">${fmtMoney((t.spend30||0)*meta.factor)}</td><td class="num">${t.items}</td></tr>`).join('')}</tbody></table></div>
      </section>
      <section class="card ops-dashboard-panel ops-dashboard-table-card">
        <div class="card-head"><h3>待审核广告创意</h3><div class="spacer"></div><button class="btn btn-subtle btn-sm" onclick="App.go('audit')">查看全部</button></div>
        <div class="table-wrap"><table><thead><tr><th>广告创意</th><th>广告主</th><th class="num">提交时间</th></tr></thead>
        <tbody>${pendingAudits.slice(0,4).map(task=>{const ad=(DB.ads||[]).find(item=>item.id===task.adId)||{},adv=(DB.advertisers||[]).find(item=>item.id===task.advId)||{};return `<tr><td><div class="cell-flex"><span class="biz-ico" style="background:var(--accent-soft);color:var(--accent)">${svg(I.review)}</span><div><div class="cell-main">${ad.name||task.adId}</div><div class="cell-sub mono">${task.taskId}</div></div></div></td><td>${adv.name||ad.advertiser||'—'}</td><td class="num cell-sub mono">${task.created||'—'}</td></tr>`;}).join('')||`<tr><td colspan="3"><div class="empty">暂无待审核广告创意</div></td></tr>`}</tbody></table></div>
      </section>
    </div>
    </div>`;
  },
  setDashRange(days){
    this.dashRange = days;
    this.go('dash');
  },
  after_dash(){
    const meta = this.dashRangeMeta();
    const advertisers=DB.tenants.filter(t=>t.type==='dsp'),totalSpend=advertisers.reduce((sum,t)=>sum+Number(t.spend30||0)*meta.factor,0),totalCommission=advertisers.reduce((sum,t)=>sum+this.salesCommissionAmount(t,Number(t.spend30||0)*meta.factor),0),revenueRatio=totalSpend?Math.max(0,(totalSpend-totalCommission)/totalSpend):0;
    const trendWeights=meta.days===7?[.11,.13,.12,.15,.14,.17,.18]:meta.days===14?[.47,.53]:[.19,.23,.27,.31];
    const trendLabels=meta.days===7?Array.from({length:7},(_,i)=>{const date=new Date();date.setDate(date.getDate()-(6-i));return date.toLocaleDateString('zh-CN',{month:'2-digit',day:'2-digit'});}):meta.days===14?['前 7 天','近 7 天']:['第 1 周','第 2 周','第 3 周','第 4 周'];
    const spendTrend=trendWeights.map(weight=>Math.round(totalSpend*weight*100)/100);
    this.mkChart('dashSpendRevenue','bar',{labels:trendLabels,datasets:[
      {label:'广告消耗',data:spendTrend,backgroundColor:'#5b5bf0',borderRadius:6,maxBarThickness:30},
      {label:'平台收入',data:spendTrend.map(value=>Math.round(value*revenueRatio*100)/100),backgroundColor:'#10b981',borderRadius:6,maxBarThickness:30},
    ]},{scales:{y:{grid:{color:cssVar('--grid')},ticks:{callback:v=>'$'+fmtK(v)}},x:{grid:{display:false}}}});
    const formatDefs=[
      {label:'开屏',keys:['splash','splashimg','pop','inter'],color:'#0ea5a3'},
      {label:'信息流',keys:['feed','native','reward','video'],color:'#e0584b'},
      {label:'横幅',keys:['banner','mbanner','bbanner'],color:'#d99a00'},
      {label:'矩形',keys:['rect'],color:'#1f9d76'},
      {label:'图标',keys:['micon'],color:'#8b5cf6'},
      {label:'文字',keys:['text','push'],color:'#64748b'}
    ];
    const formatRows=formatDefs.map(def=>{const campaigns=(DB.campaigns||[]).filter(c=>def.keys.includes(c.fmt)&&Number(c.spend||0)>0);return {...def,spend:campaigns.reduce((sum,c)=>sum+Number(c.spend||0)*meta.factor,0),plans:campaigns.length};});
    const formatTotal=formatRows.reduce((sum,row)=>sum+row.spend,0);
    this.mkChart('dashFormatMix','doughnut',{labels:formatRows.map(row=>row.label),datasets:[{data:formatRows.map(row=>row.spend),backgroundColor:formatRows.map(row=>row.color),borderWidth:0,cutout:'66%'}]},{plugins:{legend:{display:true,position:'bottom'},tooltip:{padding:10,cornerRadius:8,backgroundColor:'#0f1b2d',callbacks:{label:ctx=>{const row=formatRows[ctx.dataIndex],share=formatTotal?row.spend/formatTotal*100:0;return [`消耗：${fmtMoney(row.spend)}`,`占比：${share.toFixed(1)}%`,`广告计划：${row.plans} 个`];}}}}});
  },
  /* ---------- 账号详情 ---------- */
  detailId:null,
  openTenant(id){ this.detailId=id; this.go('tenantdetail'); },
  advertiserSubjectForTenant(t){
    let dsp=null;try{dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null');}catch(error){}
    const account=dsp?.profile?.account||{},memberships=dsp?.advertiserMemberships||[],session=localStorage.getItem('54ads_session_dsp');
    if(t.hasAdvertiserSubject===false)return {id:'—',name:'尚未创建或加入广告主体',relation:'未关联',status:'unlinked',members:0,memberRows:[],created:'—',kycStatus:t.kycStatus||'pending',agreementStatus:'waiting'};
    const usesCurrentDsp=t.type==='dsp'&&(t.dspLinked||t.user===session||t.email===account.email);
    const membership=usesCurrentDsp?(memberships.find(item=>item.id===dsp?.activeAdvertiserId)||memberships.find(item=>!['review','rejected'].includes(item.status))||memberships[0]):null;
    const opsAdvertiser=DB.advertisers.find(item=>item.tenantId===t.id)||DB.advertisers.find(item=>item.name===t.org);
    const kycStatus=usesCurrentDsp?(account.identityVerified?'verified':account.verificationStatus||'pending'):(t.kycStatus||'pending');
    const agreementStatus=usesCurrentDsp?(account.accessAgreement?.status||'pending'):(t.kycStatus==='verified'?'pending':'waiting');
    let registered={};try{registered=JSON.parse(localStorage.getItem('54ads_users_dsp')||'{}');}catch(error){}
    const linkedAccounts=[...(membership?.memberAccounts||[])];if(usesCurrentDsp&&session&&!linkedAccounts.includes(session))linkedAccounts.unshift(session);
    const memberRows=linkedAccounts.map((email,index)=>{const user=registered[email]||{};return {account:email,name:[user.firstName,user.lastName].filter(Boolean).join(' ')||t.contact||'广告主成员',role:index===0&&membership?.role==='管理员'?'主体管理员':'成员',source:index===0&&membership?.role==='管理员'?'创建主体':'邀请加入',joined:membership?.created||t.created||'—',lastLogin:index===0?t.lastLogin:'2026-10-09 16:20',status:'active'};});
    if(!memberRows.length)memberRows.push({account:t.email||t.user||'owner@admarq.com',name:t.contact||'主体管理员',role:'主体管理员',source:'创建主体',joined:membership?.created||t.created||'—',lastLogin:t.lastLogin||'—',status:'active'});
    const demoDomain=String(t.email||t.user||'admarq.com').includes('@')?String(t.email||t.user).split('@')[1]:'admarq.com';
    const demoMembers=[
      {account:`media@${demoDomain}`,name:'Amy Chen',role:'投放管理员',source:'邀请链接',joined:'2026-09-26',lastLogin:'2026-10-10 09:42',status:'active'},
      {account:`creative@${demoDomain}`,name:'Leo Park',role:'创意编辑',source:'邀请码',joined:'2026-09-28',lastLogin:'2026-10-09 18:16',status:'active'},
      {account:`finance@${demoDomain}`,name:'Mia Sun',role:'财务查看',source:'邀请链接',joined:'2026-10-02',lastLogin:'2026-10-08 11:35',status:'disabled'}
    ];
    demoMembers.forEach(row=>{if(memberRows.length<4&&!memberRows.some(item=>item.account===row.account))memberRows.push(row);});
    return {
      id:membership?.id||opsAdvertiser?.id||`ADV-${String(t.id).replace(/^[A-Z]+-/,'')}`,
      name:membership?.name||opsAdvertiser?.name||t.legalName||t.org,
      relation:membership?.status==='review'?'绑定申请':membership?.role==='成员'?'受邀加入':'创建主体',
      status:membership?.status==='review'?'review':membership?.status==='rejected'?'rejected':'active',
      members:memberRows.length,
      memberRows,
      created:membership?.created||opsAdvertiser?.created||t.created||'—',
      kycStatus,
      agreementStatus
    };
  },
  advertiserSubjectCard(t){
    if(t.type!=='dsp')return '';
    const s=this.advertiserSubjectForTenant(t),e=value=>this.kycFileEsc(value||'—');
    const relation={创建主体:'自主创建',受邀加入:'邀请加入',绑定申请:'绑定已有主体'}[s.relation]||s.relation;
    const status={active:['green','已关联'],review:['amber','待确认'],rejected:['red','已拒绝'],unlinked:['gray','未关联']}[s.status]||['gray','未知'];
    const kyc={verified:['green','已认证'],review:['amber','审核中'],rejected:['red','未通过'],pending:['gray','待认证'],unverified:['gray','待认证']}[s.kycStatus]||['gray','待认证'];
    const agreement={signed:['green','已签署'],sent:['amber','签署中'],pending:['gray','待签署'],waiting:['gray','待认证后签署']}[s.agreementStatus]||['gray','待签署'];
    return `<section class="card ops-advertiser-subject" aria-labelledby="opsAdvertiserSubjectTitle"><div class="card-head"><div><h3 id="opsAdvertiserSubjectTitle">广告主体信息</h3><p class="cell-sub">该账号当前关联的广告主主体及准入状态</p></div></div><div class="card-pad"><div class="ops-advertiser-subject-main"><span class="ops-advertiser-subject-icon">${svg(I.demand)}</span><div><span>主体名称</span><b>${e(s.name)}</b><small class="mono">${e(s.id)}</small></div><span class="badge ${status[0]}">${status[1]}</span></div><div class="ops-advertiser-subject-grid"><div><span>关联方式</span><b>${e(relation)}</b></div><div><span>关联成员</span>${s.members?`<button type="button" class="ops-subject-members-link" onclick="App.openAdvertiserMembers()"><b>${s.members} 个账号</b>${svg('<path d="m9 18 6-6-6-6"/>')}</button>`:'<b>0 个账号</b>'}</div><div><span>身份认证</span><b><span class="badge ${kyc[0]}">${kyc[1]}</span></b></div><div><span>接入协议</span><b><span class="badge ${agreement[0]}">${agreement[1]}</span></b></div><div><span>主体创建时间</span><b>${e(s.created)}</b></div></div>${s.status==='unlinked'?'<div class="ops-advertiser-unlinked-note">该平台注册账号尚未创建或加入广告主体，完成关联后方可提交身份认证。</div>':''}</div></section>`;
  },
  advertiserSubjectReviewContent(entity){
    const tenant=entity?.type==='dsp'?entity:DB.tenants.find(t=>t.type==='dsp'&&(t.id===entity?.tenantId||t.org===entity?.name));
    const subject=tenant?this.advertiserSubjectForTenant(tenant):{
      id:entity?.id||'—',name:entity?.legalName||entity?.name||'—',relation:entity?.relation||'创建主体',
      status:entity?.subjectStatus||'active',members:Number(entity?.members||1),created:entity?.created||'—'
    };
    const e=value=>this.kycFileEsc(value||'—');
    const relation={创建主体:'自主创建',受邀加入:'邀请加入',绑定申请:'绑定已有主体'}[subject.relation]||subject.relation||'自主创建';
    const state={active:['green','已关联'],review:['amber','待本次确认'],rejected:['red','关联未通过'],unlinked:['gray','未关联']}[subject.status]||['gray','待确认'];
    const domain=String(entity?.email||entity?.user||'admarq.example').includes('@')?String(entity.email||entity.user).split('@')[1]:'admarq.example';
    const fallbackMembers=[
      {account:entity?.email||entity?.user||`owner@${domain}`,name:entity?.contact||'主体管理员',role:'主体管理员',source:'创建主体',joined:subject.created,status:'active'},
      {account:`media@${domain}`,name:'Amy Chen',role:'投放管理员',source:'邀请链接',joined:'2026-10-08',status:'active'},
      {account:`creative@${domain}`,name:'Leo Park',role:'创意编辑',source:'邀请码',joined:'2026-10-09',status:'active'},
      {account:`finance@${domain}`,name:'Mia Sun',role:'财务查看',source:'邀请链接',joined:'2026-10-10',status:'active'}
    ];
    const members=[...(subject.memberRows||[])];if(subject.status!=='unlinked')fallbackMembers.forEach(member=>{if(members.length<4&&!members.some(item=>item.account===member.account))members.push(member);});
    const memberRows=members.map(member=>`<tr><td><div class="ops-subject-member"><span>${e(member.name).slice(0,1).toUpperCase()}</span><div><b>${e(member.name)}</b><small>${e(member.account)}</small></div></div></td><td>${e(member.role)}</td><td>${e(member.source)}</td><td class="mono">${e(member.joined)}</td><td><span class="badge ${member.status==='active'?'green':'gray'}">${member.status==='active'?'正常':'已停用'}</span></td></tr>`).join('');
    const panelId=`kycSubjectMembers-${e(entity?.id||subject.id)}`;
    return `<section class="form-section kyc-subject-review" aria-labelledby="kycSubjectReviewTitle">
      <div class="kyc-subject-review-head"><div><div class="form-section-title" id="kycSubjectReviewTitle">创建或加入广告主体信息</div><p>核对当前账号与广告主体的归属关系，主体信息纳入本次身份审核。</p></div><span class="badge ${state[0]}">${state[1]}</span></div>
      <div class="kyc-subject-review-main"><span class="ops-advertiser-subject-icon">${svg(I.demand)}</span><div><span>广告主体名称</span><b>${e(subject.name)}</b><small class="mono">${e(subject.id)}</small></div></div>
      <div class="kyc-subject-review-grid"><div><span>关联方式</span><b>${e(relation)}</b></div><div><span>关联成员</span>${members.length?`<button type="button" class="kyc-subject-member-trigger" aria-expanded="false" aria-controls="${panelId}" onclick="App.toggleKycSubjectMembers('${panelId}',this)"><b>${members.length} 个账号</b>${svg('<path d="m9 18 6-6-6-6"/>')}</button>`:'<b>0 个账号</b>'}</div><div><span>主体创建时间</span><b>${e(subject.created)}</b></div><div><span>关联状态</span><b><span class="badge ${state[0]}">${state[1]}</span></b></div></div>
      ${members.length?`<div class="kyc-subject-member-panel" id="${panelId}" hidden><div class="kyc-subject-member-panel-head"><div><b>已关联账号</b><span>这些账号共同使用当前广告主体</span></div><span class="badge blue">${members.length} 个账号</span></div><div class="table-wrap"><table><thead><tr><th>成员账号</th><th>角色</th><th>加入方式</th><th>关联时间</th><th>状态</th></tr></thead><tbody>${memberRows}</tbody></table></div></div>`:''}
      <div class="kyc-subject-review-note">${svg(subject.status==='unlinked'?I.alert:I.check)}<span>${subject.status==='unlinked'?'该账号尚未创建或加入广告主体，暂不能提交身份审核。':'审核通过后，身份认证结果将归属于该广告主体。'}</span></div>
    </section>`;
  },
  toggleKycSubjectMembers(panelId,button){
    const panel=document.getElementById(panelId);if(!panel)return;const expanded=panel.hidden;panel.hidden=!expanded;button?.setAttribute('aria-expanded',String(expanded));
  },
  openAdvertiserMembers(){
    const t=DB.tenants.find(item=>item.id===this.detailId);if(!t||t.type!=='dsp')return;
    const subject=this.advertiserSubjectForTenant(t),e=value=>this.kycFileEsc(value||'—');
    const rows=subject.memberRows.map(member=>`<tr><td><div class="ops-subject-member"><span>${e(member.name).slice(0,1).toUpperCase()}</span><div><b>${e(member.name)}</b><small>${e(member.account)}</small></div></div></td><td>${e(member.role)}</td><td>${e(member.source)}</td><td class="mono">${e(member.joined)}</td><td class="mono">${e(member.lastLogin)}</td><td><span class="badge ${member.status==='active'?'green':'gray'}">${member.status==='active'?'正常':'已停用'}</span></td></tr>`).join('');
    this.modal(`<div class="modal-head"><div><h3>关联成员</h3><p>${e(subject.name)} · ${e(subject.id)}</p></div><div class="spacer"></div><span class="badge blue">${subject.members} 个账号</span><button type="button" class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body ops-subject-members-modal"><div class="table-wrap"><table><thead><tr><th>成员账号</th><th>角色</th><th>加入方式</th><th>关联时间</th><th>最近登录</th><th>状态</th></tr></thead><tbody>${rows}</tbody></table></div></div><div class="modal-foot"><span class="cell-sub">成员通过邀请链接或邀请码加入同一广告主体。</span><div class="spacer"></div><button type="button" class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`,true);
  },
  view_tenantdetail(){
    const t=DB.tenants.find(x=>x.id===this.detailId); if(!t) return '<div class="empty">账号不存在</div>';
    const T=TYPE[t.type];
    const stats = t.type==='dsp'
      ? [['账户余额',fmtMoney(t.balance)],['近30天消耗',fmtMoney(t.spend30)],['活动数',t.items],['投放地区',t.geo]]
      : [['近30天分成',fmtMoney(t.revenue30)],['接入站点',t.sites],['填充率',(t.fill*100).toFixed(0)+'%'],['平均 eCPM',fmtMoney(t.ecpm)]];
    return `
    <div class="page-head">
      <button class="btn btn-ghost" onclick="App.go('${t.type}')">← 返回${T.label}列表</button>
      <div class="spacer"></div>
      <button class="btn btn-subtle" onclick="App.impersonate('${t.id}')">${svg(I.eye)}登录其控制台</button>
      <button class="btn btn-subtle" onclick="App.resetPwd('${t.id}')">${svg(I.key)}重置密码</button>
      <button class="btn ${t.status==='active'?'btn-danger':'btn-primary'}" onclick="App.toggleTenant('${t.id}')">${t.status==='active'?'禁用账号':'启用账号'}</button>
    </div>
    <div class="card card-pad" style="margin-bottom:16px">
      <div class="cell-flex" style="gap:14px">
        <span class="biz-ico" style="width:52px;height:52px;border-radius:14px;background:${T.bg};color:${T.color}">${svg(T.ico)}</span>
        <div style="flex:1">
          <div class="flex" style="gap:10px;align-items:center"><h2 style="font-size:20px">${t.org}</h2>${this.typeTag(t.type)}${this.statusBadge(t.status)}${this.advKycIdentityBadge(t)}</div>
          <div class="cell-sub">${T.label}${t.type==='dsp'?'':` · ${t.plan}`} · 开通于 ${t.created}</div>
        </div>
      </div>
    </div>
    <div class="grid cols-4" style="margin-bottom:16px">
      ${stats.map(s=>`<div class="card kpi"><div class="kpi-label">${s[0]}</div><div class="kpi-val" style="font-size:22px">${s[1]}</div></div>`).join('')}
    </div>
    ${this.advertiserSubjectCard(t)}
    <div class="card ops-account-info-card">
        <div class="card-head"><div><h3>账号信息</h3><p class="cell-sub">登录账号、客户归属及平台记录</p></div></div>
        <div class="card-pad ops-account-info-grid">
          ${t.type==='dsp'?'':`<div class="kv-row"><span class="kv-k">登录账号</span><span class="kv-v mono">${t.user}</span></div>`}
          <div class="kv-row"><span class="kv-k">联系人</span><span class="kv-v">${t.contact}</span></div>
          <div class="kv-row"><span class="kv-k">${t.type==='dsp'?'邮箱/账号':'邮箱'}</span><span class="kv-v">${t.email||t.user||'—'}</span></div>
          ${t.type==='dsp'?`<div class="kv-row"><span class="kv-k">客户类型</span><span class="kv-v"><span class="badge ${t.customerType==='agency'?'amber':'blue'}">${t.customerType==='agency'?'代理公司':'直客'}</span></span></div>`:''}
          ${t.type==='dsp'&&t.customerType==='agency'?`<div class="kv-row" style="align-items:center"><span class="kv-k">销售名称</span><span class="kv-v">${t.sales||'—'}</span><button class="btn btn-subtle btn-sm" style="flex-shrink:0" onclick="App.openChangeTenantSales('${t.id}')">${svg(I.edit)}更改销售</button></div><div class="kv-row"><span class="kv-k">分佣比例</span><span class="kv-v">${Number(t.commissionRate||0).toFixed(2)}%</span></div>`:''}
          <div class="kv-row"><span class="kv-k">租户 ID</span><span class="kv-v mono">${t.id}</span></div>
          <div class="kv-row"><span class="kv-k">最近登录</span><span class="kv-v">${t.lastLogin}</span></div>
          <div class="kv-row ops-account-info-note"><span class="kv-k">备注</span><span class="kv-v">${t.note||'—'}</span></div>
        </div>
    </div>
    ${this.tenantKycDetailCard(t)}`;
  },
  kycFileEsc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));},
  kycQuerySelect(t,kind){
    const status=kind==='whitelist'?t.kycWhitelist?.status:t.kycSanctions?.status;
    const value=kind==='whitelist'?(status==='passed'?'passed':status==='failed'?'failed':''):(status==='clear'?'passed':['hit','edd'].includes(status)?'failed':'');
    return `<fieldset class="kyc-query-choices" id="kycQuery-${kind}-${this.kycFileEsc(t.id)}" ${t.kycStatus==='review'?'':'disabled'}><legend>查询结果</legend><div class="kyc-query-tiles">${[['passed','查询通过'],['failed','查询不通过']].map(([option,label])=>`<label class="kyc-query-tile ${option}"><input type="radio" name="kycQuery-${kind}-${this.kycFileEsc(t.id)}" value="${option}" ${value===option?'checked':''} onchange="App.setKycQueryResult('${t.id}','${kind}',this.value)"><span class="kyc-query-mark" aria-hidden="true">${svg(option==='passed'?'<path d="m5 12 4 4L19 6"/>':'<path d="m7 7 10 10M17 7 7 17"/>')}</span><span>${label}</span></label>`).join('')}</div></fieldset>`;
  },
  kycClientClassContent(t){
    if(t.type!=='dsp')return '';
    const value=['A1','A2'].includes(t.kycClientClass)?t.kycClientClass:'A1',disabled=t.kycStatus==='review'?'':'disabled';
    return `<div class="form-section kyc-client-class" id="kycClientClass-${this.kycFileEsc(t.id)}"><div class="form-section-title">客户分类 <span class="req">*</span></div><p class="cell-sub">审核通过后，该分类将决定 DSP 签署接入协议中展示并签署的合同。</p><fieldset ${disabled}><legend class="sr-only">选择客户分类</legend><div class="kyc-client-class-tiles">${[['A1','直签客户','签署 A1 直签合同'],['A2','条件直签客户','签署 A2 条件直签合同']].map(([option,title,desc])=>`<label class="kyc-client-class-tile"><input type="radio" name="kycClientClass-${this.kycFileEsc(t.id)}" value="${option}" ${value===option?'checked':''} onchange="App.setKycClientClass('${t.id}',this.value)"><span class="kyc-client-class-code">${option}</span><span><b>${title}</b><small>${desc}</small></span><span class="kyc-client-class-check">${svg(I.check)}</span></label>`).join('')}</div></fieldset></div>`;
  },
  setKycClientClass(id,value){
    const t=DB.tenants.find(x=>x.id===id)||DB.advertisers.find(x=>x.id===id);if(!t||t.type!=='dsp'||t.kycStatus!=='review'||!['A1','A2'].includes(value))return;
    t.kycClientClass=value;this.save();
  },
  setKycQueryResult(id,kind,value){
    const t=DB.tenants.find(x=>x.id===id)||DB.advertisers.find(x=>x.id===id);if(!t||t.kycStatus!=='review'||!['whitelist','sanctions'].includes(kind)||!['','passed','failed'].includes(value))return;
    const key=kind==='whitelist'?'kycWhitelist':'kycSanctions';t[key]={status:!value?'pending':kind==='whitelist'?value:value==='passed'?'clear':'hit',source:'manual-ops',checkedAt:new Date().toISOString(),checkedBy:localStorage.getItem('54ads_session_ops')||'当前审核员'};
    if(t.dspLinked){try{const data=JSON.parse(localStorage.getItem('ht-dsp')||'null'),A=data?.profile?.account;if(A&&window.V1Workflow.keyMatch(t,data)){A[kind==='whitelist'?'companyWhitelist':'companySanctions']={...t[key]};localStorage.setItem('ht-dsp',JSON.stringify(data));}}catch{}}
    this.save();const panel=document.getElementById('kycQueryPanel-'+kind+'-'+id);if(panel){panel.outerHTML=kind==='whitelist'?this.whitelistReviewContent(t):this.sanctionsReviewContent(t);document.getElementById('kycQuery-'+kind+'-'+id)?.querySelector('input:checked')?.focus();}
  },
  kycQueriesBlockApproval(t,status){if(status!=='verified'||t.kycType!=='company'||t.type==='ssp')return false;if(t.kycWhitelist?.status!=='passed'){this.toast(t.kycWhitelist?.status==='failed'?'白名单查询不通过，不能通过认证':'请先选择白名单查询结果','warn');return true;}if(t.kycSanctions?.status!=='clear'){this.toast(['hit','edd'].includes(t.kycSanctions?.status)?'制裁名单核查未通过，不能通过认证':'请先选择制裁名单查询结果','warn');return true;}return false;},
  sanctionsReviewContent(t){
    if(t.kycType!=='company'||t.type==='ssp')return '';
    const status=t.kycSanctions?.status,display={clear:['green','未命中制裁名单'],hit:['red','命中制裁名单'],edd:['amber','已转入增强尽调']}[status]||['gray','待筛查'];
    return `<div class="form-section" id="kycQueryPanel-sanctions-${this.kycFileEsc(t.id)}"><div class="form-section-title">制裁名单筛查（OFAC / EU / UN 联合国名单）</div>${this.kycQuerySelect(t,'sanctions')}<span class="badge ${display[0]}">${display[1]}</span><p class="cell-sub" style="margin-top:10px">命中名单时，拒绝准入或转入增强尽调；不得直接通过认证。</p>${status==='hit'&&t.kycStatus==='review'?`<button type="button" class="btn btn-ghost btn-sm" onclick="App.startSanctionsDueDiligence('${t.id}')">转入增强尽调</button>`:''}</div>`;
  },
  startSanctionsDueDiligence(id){
    const t=DB.tenants.find(x=>x.id===id)||DB.advertisers.find(x=>x.id===id);if(!t||t.kycSanctions?.status!=='hit'||t.kycStatus!=='review')return;
    t.kycSanctions={...t.kycSanctions,status:'edd'};t.kycOpinion='制裁名单筛查命中，已转入增强尽调，暂不通过认证';
    if(t.dspLinked){try{const data=JSON.parse(localStorage.getItem('ht-dsp')||'null'),A=data?.profile?.account;if(A){A.companySanctions={...t.kycSanctions};A.identityVerified=false;A.verificationStatus='review';A.verificationReviewReason=t.kycOpinion;localStorage.setItem('ht-dsp',JSON.stringify(data));}}catch{}}
    this.save();this.closeModal();this.go(this.cur);this.toast('已转入增强尽调');
  },
  sanctionsBlocksApproval(t,status){if(status==='verified'&&['hit','edd'].includes(t.kycSanctions?.status)){this.toast(t.kycSanctions.status==='edd'?'增强尽调尚未完成，不能通过认证':'命中制裁名单，请拒绝认证或转入增强尽调','warn');return true;}return false;},
  whitelistReviewContent(t){if(t.kycType!=='company'||t.type==='ssp')return '';const r=t.kycWhitelist;const state=r?.status==='passed'?['green','已通过白名单准入规则']:r?.status==='failed'?['red','未通过白名单准入规则']:['gray','待校验'];return `<div class="form-section" id="kycQueryPanel-whitelist-${this.kycFileEsc(t.id)}"><div class="form-section-title">业务说明与客户来源说明</div>${this.kycQuerySelect(t,'whitelist')}<span class="badge ${state[0]}">${state[1]}</span></div>`;},
  uboReviewContent(t){
    if(t.kycType!=='company'||(!t.kycUbos?.length&&!t.kycUboNone))return '';
    const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    return `<div class="form-section"><div class="form-section-title">UBO（最终受益人，≥25% 持股）身份披露</div>${t.kycUboNone?`<p>无持股比例 ≥25% 的最终受益人</p><p>${e(t.kycUboReason)}</p>`:(t.kycUbos||[]).map((u,i)=>`<div class="form-section"><b>最终受益人 ${i+1} · ${e(u.name)}</b><div class="kv-row"><span>国籍 / 地区</span><span>${e(u.country)}</span></div><div class="kv-row"><span>持股比例</span><span>${e(u.holding)}%</span></div><div class="kv-row"><span>${u.documentType==='idcard'?'身份证':'护照'}号码</span><span>${e(u.documentNumber)}</span></div></div>`).join('')}</div>`;
  },
  tenantKycDetailCard(t){
    const docs=(t.kycDocs||[]).map((d,i)=>`<div class="kyc-doc-row"><span class="kyc-doc-icon">${svg(I.file||I.check)}</span><div><b>${this.kycFileEsc(d)}</b><div class="cell-sub">企业文件 ${String(i+1).padStart(2,'0')}</div></div><div class="spacer"></div><span class="badge green">已上传</span><button class="btn btn-ghost btn-sm" onclick="App.previewKycDoc('${t.id}',${i})">预览</button></div>`).join('')||'<div class="kyc-empty-doc">暂无额外企业文件</div>';
    const field=(label,value,wide=false,mono=false)=>`<div class="kyc-info-item${wide?' wide':''}"><span>${label}</span><b class="${mono?'mono':''}">${value||'—'}</b></div>`;
    const statusText=t.kycStatus==='verified'?'身份认证已完成':t.kycStatus==='review'?'身份资料待审核':t.kycStatus==='rejected'?'身份认证未通过':'尚未提交身份认证';
    return `<div class="kyc-detail-grid">
      <div class="card kyc-main-card"><div class="card-head"><div><h3>身份认证资料</h3><div class="cell-sub" style="margin-top:3px">${t.type==='ssp'?'发布商':'广告主'}提交的主体及联系信息</div></div><div class="spacer"></div>${this.advKycIdentityBadge(t)}</div><div class="card-pad"><div class="kyc-info-grid">
        ${field('认证类型',t.kycType==='individual'?'个人认证':'公司认证')}${field('主体名称',t.legalName||t.org)}${t.kycType==='company'?field('公司注册编号',t.registrationNo,false,true):field('生日',t.birthDate)}${field('国家 / 地区',t.country)}${field('声明业务类型',t.businessType)}${field('税务识别号',t.taxId,false,true)}${field('证件类型',t.kycDocumentType==='idcard'?'身份证':'护照')}${field('证件号码',t.kycDocumentNumber,false,true)}${field('证件签发国家 / 地区',t.kycIssuingCountry)}${t.kycType==='company'?field('操作人身份',t.kycOperatorRole==='agent'?'授权代理人':'法人本人'):''}${field('联系邮箱',t.kycEmail||t.email)}${field('联系电话',t.kycPhone)}${field('通讯工具',t.kycContact)}${field('主要地址',t.kycAddress,true)}
      </div>${this.uboReviewContent(t)}${this.whitelistReviewContent(t)}${this.sanctionsReviewContent(t)}${t.kycType==='company'?`<div class="kyc-section-head"><div><b>企业认证文件</b><span>${(t.kycDocs||[]).length} 份文件</span></div></div><div class="kyc-doc-list">${docs}</div>`:''}</div></div>
      <div class="card kyc-review-card"><div class="card-pad"><div class="kyc-review-state"><span class="kyc-review-mark ${t.kycStatus}">${svg(t.kycStatus==='verified'?I.check:t.kycStatus==='rejected'?I.x:I.review)}</span><div><div class="cell-sub">当前认证状态</div><h3>${statusText}</h3></div></div><div class="kyc-review-meta"><div><span>提交时间</span><b class="mono">${this.formatDateTime(t.submittedAt)}</b></div><div><span>审核人</span><b>${t.reviewer||'—'}</b></div><div><span>审核时间</span><b class="mono">${this.formatDateTime(t.reviewedAt)}</b></div></div>${this.kycClientClassContent(t)}<div class="field kyc-opinion"><label>审核意见</label><textarea class="input" id="tenantKycOpinion" rows="4" ${t.kycStatus==='review'?'':'readonly'}>${t.kycOpinion||''}</textarea></div>${t.kycStatus==='review'?`<div class="kyc-review-actions"><button class="btn btn-danger" onclick="App.reviewDspKyc('${t.id}','rejected','detail')">拒绝认证</button><button class="btn btn-primary" onclick="App.reviewDspKyc('${t.id}','verified','detail')">通过认证</button></div>`:''}</div></div>
    </div>`;
  },
  /* ---------- 账号操作 ---------- */
  impersonate(id){ const t=DB.tenants.find(x=>x.id===id); if(!t) return; if(t.status!=='active'){ this.toast('该账号未激活，无法登录','warn'); return; } this.toast(`正在以 ${t.user} 登录 ${TYPE[t.type].short} 控制台…`); setTimeout(()=>{ try{ localStorage.setItem('54ads_session_'+t.type, t.user); }catch(e){} window.open(TYPE[t.type].target,'_blank'); },600); },
  resetPwd(id){ const t=DB.tenants.find(x=>x.id===id); if(!t) return;
    const pwd = this.genPwd();
    this.modal(`
      <div class="modal-head"><div><h3>重置登录密码</h3><p>${t.org} · ${t.user}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div class="doc-note">已为该账号生成新的临时密码，请通过安全渠道转交客户，并要求首次登录后修改。</div>
        <div class="code-box" style="margin-top:14px"><div class="code-bar"><span class="code-lang">临时密码</span><button class="code-copy" onclick="App.copy('${pwd}',this)">${svg(I.copy)}复制</button></div><div class="code-body mono" style="font-size:16px">${pwd}</div></div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button><button class="btn btn-primary" onclick="App.toast('重置链接已发送至 ${t.email}');App.closeModal()">发送至客户邮箱</button></div>`);
  },
  toggleTenant(id){ const t=DB.tenants.find(x=>x.id===id); if(!t) return;
    if(t.status==='active'){
      const T=TYPE[t.type];
      this.modal(`
        <div class="modal-head"><div><h3 style="color:var(--negative)">确认禁用${T.label}账号？</h3><p>${t.id} · ${t.org}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
        <div class="modal-body">
          <div style="display:flex;gap:14px;padding:15px;border:1px solid rgba(224,88,75,.28);border-radius:12px;background:rgba(224,88,75,.08)">
            <span style="width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:rgba(224,88,75,.14);color:var(--negative)">${svg(I.alert)}</span>
            <div><b style="display:block;margin-bottom:7px">这是高风险操作，请再次确认</b><div class="cell-sub" style="line-height:1.75">禁用后，该账号将立即无法登录${t.type==='ssp'?'，其媒体和广告位将无法继续正常管理':'，其广告计划和创意将无法继续正常管理'}。重新启用前，请确认相关业务已妥善处理。</div></div>
          </div>
        </div>
        <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.confirmDisableTenant('${id}')">${svg(I.ban)}确认禁用账号</button></div>`);
      return;
    }
    t.status = 'active';
    this.save(); this.toast('账号已启用'); this.go(this.cur);
  },
  confirmDisableTenant(id){
    const t=DB.tenants.find(x=>x.id===id); if(!t) return;
    t.status = 'suspended';
    DB.logs.unshift({time:'2026-06-29 10:50',actor:'victor',action:'禁用账号',target:`${t.id} · ${t.org}`,ip:'203.0.113.5'});
    this.save(); this.closeModal();
    this.toast('账号已禁用','warn'); this.go(this.cur);
  },
  editTenant(id){ const t=DB.tenants.find(x=>x.id===id); if(!t) return;
    this.wizStep=1; this.wizDone=null; this.wizEdit=id;
    this.wiz={ type:t.type, customerType:t.customerType||'direct', commissionRate:t.commissionRate??'', org:t.org, contact:t.contact||'', email:t.email||'', sales:t.sales||'', telegram:t.telegram||'', geo:t.geo==='—'?'':t.geo, plan:t.plan||'标准版', note:t.note||'', user:t.user, pwd:'' };
    this.renderWiz();
  },
  saveTenantEdit(id){ const t=DB.tenants.find(x=>x.id===id); if(!t) return;
    const g=k=>(document.getElementById('ed-'+k)?.value||'').trim();
    const org=g('org'), email=g('email');
    if(!org){ this.toast('请填写机构名称','warn'); return; }
    if(email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ this.toast('邮箱格式不正确','warn'); return; }
    Object.assign(t, { org, contact:g('contact'), email, telegram:g('telegram'), geo:g('geo')||'—', plan:g('plan'), note:g('note') });
    DB.logs.unshift({time:'2026-06-29 10:40',actor:'victor',action:'编辑账号',target:`${org} (${TYPE[t.type].short})`,ip:'203.0.113.5'});
    this.save(); this.closeModal(); this.toast('账号信息已更新'); this.go(this.cur);
  },
  saveTenantWiz(){
    if(!this.wizValidate()) return;
    const w=this.wiz, id=this.wizEdit, t=DB.tenants.find(x=>x.id===id); if(!t) return;
    Object.assign(t, { customerType:w.type==='dsp'?(w.customerType||'direct'):undefined, commissionRate:w.type==='dsp'&&w.customerType==='agency'?Number(w.commissionRate):0, org:w.org, contact:w.contact, email:w.email, sales:w.type==='dsp'&&w.customerType!=='agency'?'':w.sales||'', telegram:w.telegram, geo:w.geo||'—', plan:w.plan, note:w.note, forcePwd:w.force!==false, mailSent:!!w.mail });
    if(w.user && w.user!==t.user) t.user=w.user;
    this.syncTenantCommissionRule(t);
    DB.logs.unshift({time:'2026-06-29 10:40',actor:'victor',action:'编辑账号',target:`${w.org} (${TYPE[t.type].short})`,ip:'203.0.113.5'});
    this.save(); this.closeModal(); this.toast('账号信息已更新'); this.go(this.cur);
  },
  genPwd(){ const c='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'; let s=''; for(let i=0;i<10;i++) s+=c[Math.floor(Math.random()*c.length)]; return s; },
  /* ============ 开通账号（弹框向导） ============ */
  WIZ:[{t:'基本信息',fn:'wiz2',d:'机构资料与联系人'},{t:'管理员信息',fn:'wiz3',d:'登录账号与临时密码'},{t:'开通确认',fn:'wiz4',d:'核对信息并确认开通'}],
  openCreate(type){ this.wizStep=1; this.wizDone=null; this.wizEdit=null; const tenantType=type==='ssp'?'ssp':'dsp'; this.wiz={ type:tenantType, customerType:'direct', commissionRate:'', sales:'', plan:tenantType==='ssp'?'标准版':'', geos:[] }; this.renderWiz(); },
  renderWiz(){
    const total=this.WIZ.length, s=this.wizStep, T=TYPE[this.wiz.type];
    this.modal(`
      <div class="modal-head">
        <div class="flex" style="gap:9px"><h3>${this.wizEdit?'编辑账号':'开通账号'}</h3><span class="tag-type ${T.tag}">${T.label}</span></div>
        <div class="spacer"></div>
        <button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button>
      </div>
      <div class="steps" style="padding:0 24px;margin:18px 0 4px">${this.WIZ.map((w,i)=>`<div class="step ${i+1<s?'done':''} ${i+1===s?'active':''}"><span class="s-num">${i+1<s?svg(I.check,2.4):i+1}</span><span class="s-label">${w.t}</span>${i<total-1?'<span class="s-line"></span>':''}</div>`).join('')}</div>
      <div class="modal-body" id="wizBody">${this[this.WIZ[s-1].fn]()}</div>
      <div class="modal-foot">
        ${s>1?`<button class="btn btn-ghost" onclick="App.wizNav(-1)">上一步</button>`:`<button class="btn btn-ghost" onclick="App.closeModal()">取消</button>`}
        <div class="spacer"></div>
        ${s<total?`<button class="btn btn-primary" onclick="App.wizNav(1)">下一步 ${svg('<path d=\"M5 12h14M12 5l7 7-7 7\"/>')}</button>`:`<button class="btn btn-primary" onclick="${this.wizEdit?`App.saveTenantWiz()`:`App.submitTenant()`}">${this.wizEdit?svg(I.check)+'保存':svg(I.useradd)+'确认开通'}</button>`}
      </div>`, true);
  },
  wiz2(){
    const w=this.wiz;
    const customerType=w.type==='dsp'&&w.customerType==='agency'?'agency':'direct',selectedSales=w.sales||'';
    if(!Array.isArray(w.geos)) w.geos=this.parseTenantGeos(w.geo||'');
    const geoAll = w.geos.length===GEO_LIST.length;
    const geoLabel = geoAll ? '全部地区' : (w.geos.length ? w.geos.map(c=>this.geoName(c)).join('、') : '请选择主营地区');
    return `<div class="form-section">
      ${w.type==='dsp'?`<div class="field"><label>客户类型 <span class="req">*</span></label><div class="choice-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><label class="choice ${customerType==='direct'?'sel':''}" id="wCustomerTypeDirect"><input type="radio" name="wCustomerType" value="direct" ${customerType==='direct'?'checked':''} onchange="App.setWizCustomerType(this.value)"><span class="c-ico">${svg(I.demand)}</span><span class="c-body"><b>直客</b><small>广告主直接与平台合作，无需绑定销售</small></span><span class="c-check">${customerType==='direct'?svg(I.check):''}</span></label><label class="choice ${customerType==='agency'?'sel':''}" id="wCustomerTypeAgency"><input type="radio" name="wCustomerType" value="agency" ${customerType==='agency'?'checked':''} onchange="App.setWizCustomerType(this.value)"><span class="c-ico">${svg(I.users)}</span><span class="c-body"><b>代理公司</b><small>绑定负责销售，并按约定比例计算分佣</small></span><span class="c-check">${customerType==='agency'?svg(I.check):''}</span></label></div></div>`:''}
      <div class="field"><label>机构 / 公司名称 *</label><input class="input" id="w-org" placeholder="如：NovaMedia 媒体网络" value="${w.org||''}"></div>
      <div class="cols-2">
        <div class="field"><label>联系人 *</label><input class="input" id="w-contact" placeholder="对接人姓名" value="${w.contact||''}"></div>
        <div class="field"><label>联系邮箱 *</label><input class="input" id="w-email" placeholder="用于接收账号与通知" value="${w.email||''}"></div>
      </div>
      <div class="cols-2" id="wAgencyFields" style="${w.type==='dsp'&&customerType==='agency'?'':'display:none'}">
        <div class="field"><label>销售 <span class="req">*</span></label><details class="ms" id="wSalesMs" style="width:100%"><summary class="ms-trigger"><span id="wSalesLabel">${this.opsEsc(selectedSales||'请选择销售')}</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary><div class="ms-panel" style="z-index:1002;max-height:280px"><div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="wSalesSearch" placeholder="搜索销售名称" oninput="App.filterWizSalesOptions()" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"></div><div id="wSalesList">${this.wizSalesOptions('',selectedSales)}</div></div></details><input type="hidden" id="w-sales" value="${this.opsEsc(selectedSales)}"></div>
        <div class="field"><label>分佣比例（%）<span class="req">*</span></label><input class="input" id="w-commission" type="number" min="0" max="100" step="0.01" value="${this.opsEsc(w.commissionRate??'')}" placeholder="请输入 0–100"><div class="cell-sub" style="margin-top:4px">用于记录代理公司的销售分佣比例</div></div>
      </div>
      <div class="cols-2">
        <div class="field"><label>联系 Telegram</label><input class="input" id="w-telegram" placeholder="如：@username" value="${w.telegram||''}"></div>
        <div class="field"><label>主营地区</label>
          <details class="ms" id="wGeoMs" style="width:100%">
            <summary class="ms-trigger"><span id="wGeoLabel" title="${geoLabel}">${geoLabel}</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
            <div class="ms-panel" style="z-index:1001">
              <div style="padding:4px 4px 8px;border-bottom:1px solid var(--border);margin-bottom:4px"><input class="input" id="wGeoSearch" style="width:100%" placeholder="搜索国家 / 地区 / 代码" oninput="App.filterWizGeoOptions()" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"></div>
              <label class="ms-opt" style="font-weight:600"><input type="checkbox" id="wGeoAll" ${geoAll?'checked':''} onchange="App.toggleWizGeoAll(this.checked)"> 全选</label>
              <div id="wGeoList">${this.wizGeoOptions('')}</div>
            </div>
          </details>
        </div>
      </div>
      ${w.type==='dsp'
        ? `<div class="field"><label>备注</label><input class="input" id="w-note" placeholder="客户背景、特殊约定等（选填）" value="${w.note||''}"></div>`
        : `<div class="cols-2"><div class="field"><label>套餐</label><select class="select" id="w-plan">${['试用版','标准版','企业版'].map(p=>`<option ${w.plan===p?'selected':''}>${p}</option>`).join('')}</select></div><div class="field"><label>备注</label><input class="input" id="w-note" placeholder="客户背景、特殊约定等（选填）" value="${w.note||''}"></div></div>`}
    </div>`;
  },
  setWizCustomerType(type){
    type=type==='agency'?'agency':'direct';this.wiz.customerType=type;
    const fields=document.getElementById('wAgencyFields'),direct=document.getElementById('wCustomerTypeDirect'),agency=document.getElementById('wCustomerTypeAgency');
    if(fields)fields.style.display=type==='agency'?'grid':'none';
    [[direct,'direct'],[agency,'agency']].forEach(([tile,value])=>{if(!tile)return;tile.classList.toggle('sel',type===value);const check=tile.querySelector('.c-check');if(check)check.innerHTML=type===value?svg(I.check):'';});
  },
  wizSalesList(){
    const defaults=['Sales-A','Sales-B','Sales-C'],existing=[...(DB.tenants||[]),...(DB.advertisers||[])].map(item=>item.sales).filter(Boolean);
    return [...new Set([...defaults,...existing])];
  },
  tenantSalesOptions(kw,selected){
    kw=String(kw||'').trim().toLowerCase();
    const list=this.wizSalesList().filter(sale=>!kw||sale.toLowerCase().includes(kw));
    return list.map(sale=>`<label class="ms-opt"><input type="radio" name="tenantSalesPick" value="${this.opsEsc(sale)}" ${selected===sale?'checked':''} onchange="App.pickTenantSales(this.value)"><span class="cell-main">${this.opsEsc(sale)}</span></label>`).join('')||`<div class="empty" style="padding:20px">未找到匹配的销售</div>`;
  },
  openChangeTenantSales(id){
    const tenant=DB.tenants.find(item=>item.id===id);
    if(!tenant||tenant.type!=='dsp'||tenant.customerType!=='agency')return;
    const selected=tenant.sales||'';
    this.modal(`<div class="modal-head"><div><h3>更改销售</h3><p>${this.opsEsc(tenant.org)} · ${this.opsEsc(tenant.id)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="form-section" style="margin:0"><div class="doc-note">更改后，该广告主的销售归属和自定义分成规则将同步更新。已产生的分佣仍归原销售，变更生效后产生的分佣归新销售。</div><div class="field"><label>选择销售 <span class="req">*</span></label><input class="input" id="tenantSalesSearch" placeholder="搜索销售名称" oninput="App.filterTenantSalesOptions()"></div><input type="hidden" id="tenantSalesValue" value="${this.opsEsc(selected)}"><div class="card" style="box-shadow:none;max-height:260px;overflow:auto" id="tenantSalesList">${this.tenantSalesOptions('',selected)}</div></div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><div class="spacer"></div><button class="btn btn-primary" onclick="App.saveTenantSales('${tenant.id}')">${svg(I.check)}保存更改</button></div>`,true);
  },
  filterTenantSalesOptions(){
    const input=document.getElementById('tenantSalesSearch'),selected=document.getElementById('tenantSalesValue')?.value||'',list=document.getElementById('tenantSalesList');
    if(list)list.innerHTML=this.tenantSalesOptions(input?.value||'',selected);
  },
  pickTenantSales(sale){
    if(!this.wizSalesList().includes(sale))return;
    const hidden=document.getElementById('tenantSalesValue');if(hidden)hidden.value=sale;
    this.filterTenantSalesOptions();
  },
  saveTenantSales(id){
    const tenant=DB.tenants.find(item=>item.id===id),sales=(document.getElementById('tenantSalesValue')?.value||'').trim();
    if(!tenant||tenant.type!=='dsp'||tenant.customerType!=='agency')return;
    if(!sales){this.toast('请选择销售','warn');return;}
    if(!this.wizSalesList().includes(sales)){this.toast('所选销售不存在','warn');return;}
    const previous=tenant.sales||'未分配';
    tenant.sales=sales;this.syncTenantCommissionRule(tenant);
    DB.logs.unshift({time:'2026-10-09 10:30',actor:'victor',action:'更改销售',target:`${tenant.org}：${previous} → ${sales}`,ip:'203.0.113.5'});
    this.save();this.closeModal();this.toast('销售已更改');this.go('tenantdetail');
  },
  wizSalesOptions(kw,selected){
    kw=String(kw||'').trim().toLowerCase();selected=selected??document.getElementById('w-sales')?.value??this.wiz.sales??'';
    const list=this.wizSalesList().filter(sale=>!kw||sale.toLowerCase().includes(kw));
    return list.map(sale=>`<label class="ms-opt"><input type="radio" name="wizSalesPick" value="${this.opsEsc(sale)}" ${selected===sale?'checked':''} onchange="App.pickWizSales(this.value)"><span class="cell-main">${this.opsEsc(sale)}</span></label>`).join('')||`<div class="ms-opt"><span class="cell-sub">未找到匹配的销售</span></div>`;
  },
  filterWizSalesOptions(){
    const input=document.getElementById('wSalesSearch'),list=document.getElementById('wSalesList'),selected=document.getElementById('w-sales')?.value||this.wiz.sales||'';
    if(list)list.innerHTML=this.wizSalesOptions(input?.value||'',selected);
  },
  pickWizSales(sale){
    if(!this.wizSalesList().includes(sale))return;this.wiz.sales=sale;
    const hidden=document.getElementById('w-sales'),label=document.getElementById('wSalesLabel'),details=document.getElementById('wSalesMs');if(hidden)hidden.value=sale;if(label)label.textContent=sale;if(details)details.open=false;
  },
  parseTenantGeos(geo){
    const value=String(geo||'');
    if(value.includes('全球')) return GEO_LIST.map(c=>c[0]);
    return GEO_LIST.filter(c=>new RegExp(`(^|[^A-Z])${c[0]}([^A-Z]|$)`).test(value.toUpperCase())).map(c=>c[0]);
  },
  wizGeoOptions(kw){
    kw=(kw||'').trim().toLowerCase();
    const selected=Array.isArray(this.wiz.geos)?this.wiz.geos:[];
    const list=GEO_LIST.filter(c=>!kw || `${c[0]} ${c[1]}`.toLowerCase().includes(kw));
    return list.map(c=>`<label class="ms-opt"><input type="checkbox" value="${c[0]}" ${selected.includes(c[0])?'checked':''} onchange="App.toggleWizGeo('${c[0]}',this.checked)"> ${c[1]}<span class="cell-sub" style="margin-left:6px">${c[0]}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">未找到匹配地区</span></div>`;
  },
  filterWizGeoOptions(){
    const input=document.getElementById('wGeoSearch'), list=document.getElementById('wGeoList');
    if(list) list.innerHTML=this.wizGeoOptions(input?input.value:'');
    const all=document.getElementById('wGeoAll');
    if(all) all.checked=(this.wiz.geos||[]).length===GEO_LIST.length;
  },
  toggleWizGeoAll(on){
    this.wiz.geos=on?GEO_LIST.map(c=>c[0]):[];
    this.filterWizGeoOptions();
    this.renderWizGeoLabel();
  },
  toggleWizGeo(code,on){
    const selected=Array.isArray(this.wiz.geos)?this.wiz.geos:[];
    if(on){ if(!selected.includes(code)) selected.push(code); }
    else this.wiz.geos=selected.filter(c=>c!==code);
    const all=document.getElementById('wGeoAll');
    if(all) all.checked=(this.wiz.geos||[]).length===GEO_LIST.length;
    this.renderWizGeoLabel();
  },
  renderWizGeoLabel(){
    const selected=this.wiz.geos||[], label=document.getElementById('wGeoLabel');
    if(!label) return;
    const text=selected.length===GEO_LIST.length?'全部地区':(selected.length?selected.map(c=>this.geoName(c)).join('、'):'请选择主营地区');
    label.textContent=text; label.title=text;
  },
  formatWizGeos(){
    const selected=this.wiz.geos||[];
    if(!selected.length) return '';
    if(selected.length===GEO_LIST.length) return `🌍 全球（${selected.join(' / ')}）`;
    return selected.map(code=>{const geo=GEO_LIST.find(c=>c[0]===code);return geo?`${geo[1]} ${code}`:code;}).join(' / ');
  },
  wiz3(){
    const w=this.wiz; const suggest = w.user || (w.org? this.slug(w.org)+'.admin' : '');
    return `<div class="form-section">
      <div class="doc-note" style="margin-bottom:4px">${this.wizEdit?'修改登录账号与密码设置。':'系统已生成客户侧 <b>管理员（admin）</b>登录信息。请妥善保存临时密码，客户首次登录后应及时修改。'}</div>
      <div class="field"><label>登录账号 *</label><div class="input-row"><input class="input" id="w-user" placeholder="英文/数字，建议 机构.admin" value="${suggest}" ${this.wizEdit?'readonly':''}><button class="btn btn-subtle" onclick="App.suggestUser()" ${this.wizEdit?'disabled':''}>建议</button></div></div>
      <div class="field"><label>临时密码 *</label><div class="input-row"><input class="input mono" id="w-pwd" value="${w.pwd||this.genPwd()}" readonly><button class="btn btn-subtle" onclick="App.copy(document.getElementById('w-pwd').value,this)">${svg(I.copy)}复制</button><button class="btn btn-subtle" onclick="document.getElementById('w-pwd').value=App.genPwd()">${svg(I.key)}重新生成</button></div></div>
      <div class="switch-row"><div><b>要求首次登录修改密码</b><div class="cell-sub">提升账号安全性</div></div><label class="switch"><input type="checkbox" id="w-force" ${w.force===false?'':'checked'}><span></span></label></div>
      <div class="switch-row"><div><b>发送开通邮件</b><div class="cell-sub">账号与登录提示将发送至 ${w.email||'联系邮箱'}</div></div><label class="switch"><input type="checkbox" id="w-mail" ${w.mail===false?'':'checked'}><span></span></label></div>
      <div class="cell-sub">开通邮件将包含登录账号、临时密码和安全提醒。</div>
    </div>`;
  },
  wiz4(){
    const w=this.wiz, T=TYPE[w.type], esc=v=>this.staffEsc(v||'—');
    return `<div class="form-section">
      <div style="display:flex;gap:14px;padding:16px;border:1px solid rgba(217,154,0,.28);border-radius:12px;background:rgba(217,154,0,.08)">
        <span style="width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:rgba(217,154,0,.14);color:var(--warning)">${svg(I.alert)}</span>
        <div><b style="display:block;margin-bottom:6px">${this.wizEdit?'请确认保存账号信息':'请确认开通信息'}</b><div class="cell-sub" style="line-height:1.7">${this.wizEdit?'保存后将更新该账号的机构资料与管理员配置。':`确认后将立即创建${T.label}账号并生成管理员权限。请核对邮箱、登录账号和角色信息，避免将账号发送给错误人员。`}</div></div>
      </div>
      <div class="card" style="box-shadow:none"><div class="card-pad">
        <div class="kv-row"><span class="kv-k">账号类型</span><span class="kv-v"><span class="tag-type ${T.tag}">${T.label}</span></span></div>
        ${w.type==='dsp'?`<div class="kv-row"><span class="kv-k">客户类型</span><span class="kv-v"><span class="badge ${w.customerType==='agency'?'amber':'blue'}">${w.customerType==='agency'?'代理公司':'直客'}</span></span></div>`:''}
        <div class="kv-row"><span class="kv-k">机构 / 公司</span><span class="kv-v">${esc(w.org)}</span></div>
        <div class="kv-row"><span class="kv-k">联系人</span><span class="kv-v">${esc(w.contact)}</span></div>
        <div class="kv-row"><span class="kv-k">联系邮箱</span><span class="kv-v">${esc(w.email)}</span></div>
        ${w.type!=='dsp'||w.customerType==='agency'?`<div class="kv-row"><span class="kv-k">销售</span><span class="kv-v">${esc(w.sales)}</span></div>`:''}
        ${w.type==='dsp'&&w.customerType==='agency'?`<div class="kv-row"><span class="kv-k">分佣比例</span><span class="kv-v">${Number(w.commissionRate||0).toFixed(2)}%</span></div>`:''}
        <div class="kv-row"><span class="kv-k">主营地区</span><span class="kv-v">${esc(w.geo)}</span></div>
        ${w.type==='dsp'?'':`<div class="kv-row"><span class="kv-k">套餐</span><span class="kv-v">${esc(w.plan)}</span></div>`}
        <div class="kv-row"><span class="kv-k">管理员账号</span><span class="kv-v mono">${esc(w.user)}</span></div>
        <div class="kv-row"><span class="kv-k">临时密码</span><span class="kv-v mono">${esc(w.pwd)}</span></div>
        <div class="kv-row"><span class="kv-k">开通邮件</span><span class="kv-v">${w.mail?'开通后发送':'不发送'}</span></div>
      </div></div>
    </div>`;
  },
  wizNav(d){
    if(d>0 && !this.wizValidate()) return;
    this.wizStep = Math.max(1, Math.min(this.WIZ.length, this.wizStep+d));
    this.renderWiz();
  },
  wizValidate(){
    const w=this.wiz, g=id=>{const e=document.getElementById(id);return e?e.value.trim():'';};
    if(this.wizStep===1){ w.org=g('w-org'); w.contact=g('w-contact'); w.email=g('w-email'); w.customerType=w.type==='dsp'?(document.querySelector('input[name="wCustomerType"]:checked')?.value||'direct'):'direct';w.sales=w.type==='dsp'&&w.customerType!=='agency'?'':g('w-sales');const commissionRaw=g('w-commission');w.commissionRate=w.type==='dsp'&&w.customerType==='agency'?Number(commissionRaw):0; w.telegram=g('w-telegram'); w.geo=this.formatWizGeos(); w.plan=w.type==='dsp'?(w.plan||''):g('w-plan'); w.note=g('w-note');
      if(!w.org||!w.contact||!w.email){ this.toast('请填写机构名称、联系人与邮箱','warn'); return false; }
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(w.email)){ this.toast('联系邮箱格式不正确','warn'); return false; }
      if(w.type==='dsp'&&w.customerType==='agency'&&!w.sales){this.toast('代理公司必须选择销售','warn');return false;}
      if(w.type==='dsp'&&w.customerType==='agency'&&(commissionRaw===''||!Number.isFinite(w.commissionRate)||w.commissionRate<0||w.commissionRate>100)){this.toast('请填写 0–100 之间的分佣比例','warn');return false;} }
    if(this.wizStep===2){ w.user=g('w-user'); w.pwd=g('w-pwd'); w.force=!!document.getElementById('w-force')?.checked; w.mail=!!document.getElementById('w-mail')?.checked;
      if(!w.user){ this.toast('请填写登录账号','warn'); return false; }
      if(!w.pwd || w.pwd.length<8){ this.toast('请生成至少 8 位的临时密码','warn'); return false; }
      if(DB.tenants.some(t=>t.user===w.user&&t.id!==this.wizEdit)){ this.toast('该登录账号已存在','warn'); return false; } }
    return true;
  },
  suggestUser(){ const o=document.getElementById('w-org')?.value||this.wiz.org||''; const u=document.getElementById('w-user'); if(u&&o) u.value=this.slug(o)+'.admin'; },
  slug(s){ return (s||'').toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,12)||'tenant'; },
  submitTenant(){
    const w=this.wiz, T=TYPE[w.type];
    const id='T-'+(10020+DB.tenants.length+Math.floor(Math.random()*30));
    const base={ id, type:w.type, customerType:w.type==='dsp'?(w.customerType||'direct'):undefined, commissionRate:w.type==='dsp'&&w.customerType==='agency'?Number(w.commissionRate):0, org:w.org, contact:w.contact, email:w.email, user:w.user, plan:w.plan, status:'pending', created:'2026-07-15', lastLogin:'—', geo:w.geo||'—', sales:w.type==='dsp'&&w.customerType!=='agency'?'':w.sales||'', note:w.note||'', forcePwd:w.force!==false, mailSent:!!w.mail, tempPwd:w.pwd };
    Object.assign(base, w.type==='dsp' ? {balance:0,spend30:0,items:0,kycStatus:'pending',kycType:'company',legalName:w.org,country:'—',businessType:'未声明',taxId:'—',kycOpinion:'尚未提交认证材料',kycDocs:[]} : {revenue30:0,sites:0,fill:0,ecpm:0});
    DB.tenants.unshift(base);
    this.syncTenantCommissionRule(base);
    DB.logs.unshift({time:'2026-06-29 10:30', actor:'victor', action:'开通账号', target:`${w.org} (${T.short})`, ip:'203.0.113.5'});
    this.save();
    this.wizDone = { id, ...w };
    this.toast(w.mail?'账号开通成功，登录信息邮件已发送':'账号开通成功');
    this.createDone();
  },
  createDone(){
    const d=this.wizDone, T=TYPE[d.type];
    this.modal(`
      <button class="icon-btn" onclick="App.closeModal()" style="position:absolute;top:14px;right:14px">${svg(I.x)}</button>
      <div class="modal-body" style="text-align:center;padding-top:30px">
        <div class="biz-ico" style="width:64px;height:64px;border-radius:50%;background:#e7f7ed;color:#16a34a;margin:0 auto 14px">${svg(I.check,2.4)}</div>
        <h3 style="font-size:20px;letter-spacing:-.4px">账号开通成功</h3>
        <div class="cell-sub" style="margin:6px 0 0">${T.label} · ${d.org}</div>
        <div class="doc-note" style="text-align:left;margin:18px 0 0">账号已创建，当前为<b>「待激活」</b>状态，客户首次登录后转为正常。${d.mail?'登录账号与临时密码已发送至客户邮箱。':'当前未发送开通邮件，请通过安全渠道转交登录信息。'}</div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" onclick="App.openCreate('${d.type}')">${svg(I.useradd)}再开通一个</button>
        <div class="spacer"></div>
        <button class="btn btn-primary" onclick="App.closeModal();App.openTenant('${d.id}')">查看账号详情</button>
      </div>`);
  },
  /* ============ SSP 发布商 ============ */
  view_ssp(){
    this.syncSspVerificationSubmission();
    const list=DB.tenants.filter(t=>t.type==='ssp');
    const rev=list.reduce((s,t)=>s+(t.revenue30||0),0), sites=list.reduce((s,t)=>s+(t.sites||0),0);
    return `
    <div class="page-head"><div><h1>发布商管理</h1><p>供给端媒体客户与身份认证 · ${list.length} 家 · 待审核 ${list.filter(t=>t.kycStatus==='review').length} 家</p></div>
      <div class="spacer"></div><button class="btn btn-primary" onclick="App.openCreate('ssp')">${svg(I.useradd)}开通发布商</button></div>
    <div class="grid cols-4" style="margin-bottom:16px">
      ${[['发布商数',list.length],['30天分成总额',fmtMoney(rev)],['接入站点',sites],['平均填充率 <span class="tip-icon" data-tip="平均填充率 = Σ(各广告位展示次数) ÷ Σ(各广告位竞价请求数) × 100%">&#9432;</span>',(list.reduce((s,t)=>s+t.fill,0)/list.length*100).toFixed(0)+'%']].map(k=>`<div class="card kpi"><div class="kpi-label">${k[0]}</div><div class="kpi-val" style="font-size:22px">${k[1]}</div></div>`).join('')}
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="sspStatus">
          ${[['','全部'],['active','启用'],['pending','待激活'],['suspended','禁用']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterSsp('status',this,'${t[0]}')">${t[1]}</button>`).join('')}
        </div>
        <select class="select" id="sspPlan" style="width:130px;margin-left:12px" onchange="App.filterSsp('plan',this,this.value)">
          ${[['','全部套餐'],['企业版','企业版'],['标准版','标准版'],['试用版','试用版']].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}
        </select>
        <select class="select" id="sspKyc" style="width:130px;margin-left:8px" onchange="App.filterSsp('kyc',this,this.value)">
          <option value="">全部认证</option><option value="pending">待认证</option><option value="review">审核中</option><option value="verified">已认证</option><option value="rejected">已拒绝</option>
        </select>
        <details class="ms" id="sspGeoMs" style="width:160px;margin-left:8px;display:inline-block;vertical-align:middle">
          <summary class="ms-trigger" style="padding:7px 10px;font-size:13px"><span id="sspGeoLabel">全部地区</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
          <div class="ms-panel">
            <div style="padding:4px 4px 8px;border-bottom:1px solid var(--border);margin-bottom:4px"><input class="input" id="sspGeoSearch" style="width:100%" placeholder="搜索国家 / 地区 / 代码" oninput="App.filterTenantGeoOptions('ssp')" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"></div>
            ${GEO_LIST.map(c=>`<label class="ms-opt tenant-geo-opt" data-search="${c[0]} ${c[1]}"><input type="checkbox" class="sspGeoChk" value="${c[0]}" onchange="App.toggleSspGeo()"> ${c[1]}</label>`).join('')}
            <div id="sspGeoEmpty" class="cell-sub" style="display:none;padding:12px;text-align:center">未找到匹配地区</div>
          </div>
        </details>
        <div class="spacer"></div>
        <input class="input" id="sspSearch" style="width:200px" placeholder="搜索发布商名称 / 账号" oninput="App.filterSsp('kw',this,this.value)">
      </div>
      <div class="table-wrap ops-dsp-wrap"><table class="roomy ops-dsp-table">
      <thead><tr><th>发布商</th><th>身份认证</th><th>套餐</th><th>地区</th><th class="num">30天分成</th><th class="num">站点</th><th class="num">填充率 <span class="tip-icon" data-tip="填充率 = 实际展示次数 ÷ 竞价请求数 × 100%">&#9432;</span></th><th class="num">eCPM <span class="tip-icon" data-tip="eCPM = 发布商收益 ÷ 有效展示次数 × 1,000">&#9432;</span></th><th>状态</th><th class="act">操作</th></tr></thead>
      <tbody id="sspBody"></tbody>
    </table></div><div id="sspPager"></div></div>`;
  },
  after_ssp(){ this.pages.ssp=1; this.sspF={status:'',plan:'',kyc:'',geo:[],kw:''}; this.renderSsp(); },
  toggleSspGeo(){
    const chks = document.querySelectorAll('.sspGeoChk');
    const sel = [...chks].filter(c=>c.checked).map(c=>c.value);
    this.sspF.geo = sel;
    document.getElementById('sspGeoLabel').textContent = sel.length ? sel.map(c=>this.geoName(c)).join('、') : '全部地区';
    this.pages.ssp=1; this.renderSsp();
  },
  filterTenantGeoOptions(kind){
    const root = document.getElementById(`${kind}GeoMs`);
    const input = document.getElementById(`${kind}GeoSearch`);
    if(!root || !input) return;
    const kw = input.value.trim().toLowerCase();
    let visible = 0;
    root.querySelectorAll('.tenant-geo-opt').forEach(opt=>{
      const matched = !kw || (opt.dataset.search||'').toLowerCase().includes(kw);
      opt.style.display = matched ? '' : 'none';
      if(matched) visible++;
    });
    const empty = document.getElementById(`${kind}GeoEmpty`);
    if(empty) empty.style.display = visible ? 'none' : 'block';
  },
  filterSsp(key, el, val){
    if(key==='status'){ el.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active')); el.classList.add('active'); }
    this.sspF[key] = val; this.pages.ssp=1; this.renderSsp();
  },
  renderSsp(){
    const F = this.sspF || {status:'',plan:'',geo:'',kw:''};
    const kw = (F.kw||'').trim().toLowerCase();
    const all = DB.tenants.filter(t=>t.type==='ssp')
      .filter(t=>!F.status || t.status===F.status)
      .filter(t=>!F.plan || t.plan===F.plan)
      .filter(t=>!F.kyc || t.kycStatus===F.kyc)
      .filter(t=>!F.geo.length || F.geo.some(g=>t.geo&&t.geo.includes(g)))
      .filter(t=>!kw || t.org.toLowerCase().includes(kw) || (t.user||'').toLowerCase().includes(kw));
    const list = this.pageSlice(all, 'ssp');
    document.getElementById('sspBody').innerHTML = list.map(t=>`<tr>
        <td><div class="cell-flex ops-tenant-cell"><span class="biz-ico" style="background:${TYPE.ssp.bg};color:${TYPE.ssp.color}">${svg(I.supply)}</span><div><div class="cell-main" style="cursor:pointer;color:var(--accent)" onclick="App.openTenant('${t.id}')">${t.org}</div><div class="cell-sub mono">${t.user}</div></div></div></td>
        <td>${this.advKycIdentityBadge(t)}</td>
        <td class="cell-sub">${t.plan||'—'}</td><td class="cell-sub ops-geo-cell">${t.geo||'—'}</td>
        <td class="num cell-main">${fmtMoney(t.revenue30)}</td><td class="num">${t.sites}</td><td class="num">${(t.fill*100).toFixed(0)}%</td><td class="num">${t.ecpm!=null?'$'+t.ecpm.toFixed(2):'—'}</td>
        <td>${this.statusBadge(t.status)}</td><td class="act"><div class="t-actions ops-actions">
          <button class="btn ${t.kycStatus==='review'?'btn-primary':'btn-ghost'} btn-sm" onclick="App.openDspKyc('${t.id}')">${t.kycStatus==='review'?'审核身份':'认证详情'}</button>
          <button class="btn btn-ghost btn-sm" onclick="App.openTenant('${t.id}')">详情</button>
          <button class="btn btn-ghost btn-sm" onclick="App.editTenant('${t.id}')">编辑</button>
          <button class="btn btn-ghost btn-sm" onclick="App.toggleTenant('${t.id}')">${t.status==='active'?'禁用':'启用'}</button>
        </div></td></tr>`).join('') || `<tr><td colspan="10"><div class="empty">${svg(I.supply)}<div>没有符合条件的发布商</div></div></td></tr>`;
    document.getElementById('sspPager').innerHTML = this.pagerHTML('ssp', all.length);
  },
  /* ============ DSP 广告主 ============ */
  view_dsp(){
    this.syncDspVerificationSubmission();
    const list=DB.tenants.filter(t=>t.type==='dsp');
    const spend=list.reduce((s,t)=>s+(t.spend30||0),0), bal=list.reduce((s,t)=>s+(t.balance||0),0);
    return `
    <div class="page-head"><div><h1>广告主管理</h1><p>需求端客户与身份认证 · ${list.length} 家 · 待审核 ${list.filter(t=>t.kycStatus==='review').length} 家</p></div>
      <div class="spacer"></div><button class="btn btn-primary" onclick="App.openCreate('dsp')">${svg(I.useradd)}开通广告主</button></div>
    <div class="grid cols-4" style="margin-bottom:16px">
      ${[['广告主数',list.length],['30天消耗总额',fmtMoney(spend)],['账户余额合计',fmtMoney(bal)],['在投创意',list.reduce((s,t)=>s+t.items,0)]].map(k=>`<div class="card kpi"><div class="kpi-label">${k[0]}</div><div class="kpi-val" style="font-size:22px">${k[1]}</div></div>`).join('')}
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="dspStatus">
          ${[['','全部'],['active','启用'],['pending','待激活'],['suspended','禁用']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterDsp('status',this,'${t[0]}')">${t[1]}</button>`).join('')}
        </div>
        <select class="select" id="dspKyc" style="width:130px;margin-left:12px" onchange="App.filterDsp('kyc',this,this.value)">
          <option value="">全部认证</option><option value="pending">待认证</option><option value="review">审核中</option><option value="verified">已认证</option><option value="rejected">已拒绝</option>
        </select>
        <details class="ms" id="dspGeoMs" style="width:160px;margin-left:8px;display:inline-block;vertical-align:middle">
          <summary class="ms-trigger" style="padding:7px 10px;font-size:13px"><span id="dspGeoLabel">全部地区</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
          <div class="ms-panel">
            <div style="padding:4px 4px 8px;border-bottom:1px solid var(--border);margin-bottom:4px"><input class="input" id="dspGeoSearch" style="width:100%" placeholder="搜索国家 / 地区 / 代码" oninput="App.filterTenantGeoOptions('dsp')" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"></div>
            ${GEO_LIST.map(c=>`<label class="ms-opt tenant-geo-opt" data-search="${c[0]} ${c[1]}"><input type="checkbox" class="dspGeoChk" value="${c[0]}" onchange="App.toggleDspGeo()"> ${c[1]}</label>`).join('')}
            <div id="dspGeoEmpty" class="cell-sub" style="display:none;padding:12px;text-align:center">未找到匹配地区</div>
          </div>
        </details>
        <div class="spacer"></div>
        <input class="input" id="dspSearch" style="width:200px" placeholder="搜索广告主名称 / 账号" oninput="App.filterDsp('kw',this,this.value)">
      </div>
      <div class="table-wrap ops-dsp-wrap"><table class="roomy ops-dsp-table">
      <thead><tr><th>广告主 <span class="tip-icon" tabindex="0" aria-label="广告主展示规则" data-tip="未关联广告主主体的账号，以及已创建或加入的广告主主体，均在一级列表展示；已关联主体的成员账号不重复展示，可在广告主详情的“关联成员”中查看。">&#9432;</span></th><th>身份认证</th><th class="num">余额 <span class="tip-icon" tabindex="0" aria-label="余额说明" data-tip="余额包含赠送金额和退款未审核通过金额。">&#9432;</span></th><th class="num">赠送金额</th><th class="num">支出</th><th class="num">广告创意</th><th class="num">展示</th><th class="num">点击</th><th class="num">CTR</th><th class="num">CPC</th><th>状态</th><th class="act">操作</th></tr></thead>
      <tbody id="dspBody"></tbody>
    </table></div><div id="dspPager"></div></div>`;
  },
  after_dsp(){ this.pages.dsp=1; this.dspF={status:'',kyc:'',geo:[],kw:''}; this.renderDsp(); },
  toggleDspGeo(){
    const chks = document.querySelectorAll('.dspGeoChk');
    const sel = [...chks].filter(c=>c.checked).map(c=>c.value);
    this.dspF.geo = sel;
    document.getElementById('dspGeoLabel').textContent = sel.length ? sel.map(c=>this.geoName(c)).join('、') : '全部地区';
    this.pages.dsp=1; this.renderDsp();
  },
  filterDsp(key, el, val){
    if(key==='status'){ el.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active')); el.classList.add('active'); }
    this.dspF[key] = val; this.pages.dsp=1; this.renderDsp();
  },
  renderDsp(){
    const F = this.dspF || {status:'',kyc:'',geo:[],kw:''};
    const kw = (F.kw||'').trim().toLowerCase();
    const all = DB.tenants.filter(t=>t.type==='dsp')
      .filter(t=>!F.status || t.status===F.status)
      .filter(t=>!F.kyc || t.kycStatus===F.kyc)
      .filter(t=>!F.geo.length || F.geo.some(g=>t.geo&&t.geo.includes(g)))
      .filter(t=>!kw || [t.org,t.advertiserSubjectName,t.advertiserSubjectId,t.legalName,t.user,t.email,t.contact].some(value=>String(value||'').toLowerCase().includes(kw)));
    const list = this.pageSlice(all, 'dsp');
    document.getElementById('dspBody').innerHTML = list.map(t=>{
        const ctr = t.imps ? (t.clicks/t.imps*100).toFixed(2)+'%' : '—';
        const cpc = t.clicks ? '$'+(t.spend/t.clicks).toFixed(2) : '—';
        return `<tr>
        <td><div class="cell-flex ops-tenant-cell"><span class="biz-ico" style="background:${TYPE.dsp.bg};color:${TYPE.dsp.color}">${svg(I.demand)}</span><div><div class="cell-main" style="cursor:pointer;color:var(--accent)" onclick="App.openTenant('${t.id}')">${t.org}</div><div class="cell-sub mono">${t.user}</div>${t.hasAdvertiserSubject===false?'<div class="ops-unlinked-subject-label">未关联广告主体</div>':''}</div></div></td>
        <td>${this.advKycIdentityBadge(t)}</td>
        <td class="num cell-main">${fmtMoney(t.balance)}</td><td class="num">${fmtMoney(t.bonusBalance||0)}</td><td class="num">${fmtMoney(t.spend||0)}</td><td class="num">${t.items}</td>
        <td class="num">${fmtK(t.imps||0)}</td><td class="num">${fmtK(t.clicks||0)}</td><td class="num">${ctr}</td><td class="num">${cpc}</td>
        <td>${this.statusBadge(t.status)}</td><td class="act"><div class="t-actions ops-actions">
          <button class="btn ${t.kycStatus==='review'?'btn-primary':'btn-ghost'} btn-sm" onclick="App.openDspKyc('${t.id}')">${t.kycStatus==='review'?'审核身份':'认证详情'}</button>
          <button class="btn btn-ghost btn-sm" onclick="App.openAdvRecharge('${t.id}')">发起充值</button>
          <button class="btn btn-ghost btn-sm" onclick="App.openAdvRefund('${t.id}')">发起退款</button>
          <button class="btn btn-ghost btn-sm" onclick="App.openTenant('${t.id}')">详情</button>
          <button class="btn btn-ghost btn-sm" onclick="App.editTenant('${t.id}')">编辑</button>
          <button class="btn btn-ghost btn-sm" onclick="App.toggleTenant('${t.id}')">${t.status==='active'?'禁用':'启用'}</button>
        </div></td></tr>`;
      }).join('') || `<tr><td colspan="12"><div class="empty">${svg(I.demand)}<div>没有符合条件的广告主</div></div></td></tr>`;
    document.getElementById('dspPager').innerHTML = this.pagerHTML('dsp', all.length);
  },
  bankAccountBlocksApproval(t,status){
    if(status!=='verified'||t.type!=='dsp'||t.kycType!=='company')return false;const b=t.refundBankAccount||{};if(!b.accountName||!b.bankName||!b.iban||!b.swift||!b.bankCountry||!b.bankAddress){this.toast('退款收款账户信息不完整，不能通过认证','warn');return true;}if(b.accountName!==(t.legalName||t.org)){this.toast('退款账户名称必须与公司认证主体一致','warn');return true;}return false;
  },
  bankAccountReviewContent(t){
    if(t.type!=='dsp'||t.kycType!=='company')return '';const b=t.refundBankAccount||{},e=v=>this.kycFileEsc(v||''),editable=t.kycStatus==='review',status=b.verified?'<span class="badge green">已验证</span>':editable?'<span class="badge amber">待审核</span>':'<span class="badge gray">未验证</span>';
    if(!editable)return `<div class="form-section"><div class="form-section-title">退款收款账户 ${status}</div><p class="cell-sub">由广告主在 DSP 公司认证中填写，审核通过后用于退款收款。</p><div class="kv-row"><span class="kv-k">账户名称</span><span class="kv-v">${e(b.accountName)||'—'}</span></div><div class="kv-row"><span class="kv-k">开户银行</span><span class="kv-v">${e(b.bankName)||'—'}</span></div><div class="kv-row"><span class="kv-k">银行账号 / IBAN</span><span class="kv-v mono">${e(b.iban)||'—'}</span></div><div class="kv-row"><span class="kv-k">SWIFT / BIC</span><span class="kv-v mono">${e(b.swift)||'—'}</span></div><div class="kv-row"><span class="kv-k">收款国家 / 地区</span><span class="kv-v">${e(b.bankCountry)||'—'}</span></div><div class="kv-row"><span class="kv-k">银行地址</span><span class="kv-v">${e(b.bankAddress)||'—'}</span></div></div>`;
    const countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']],current=b.bankCountry||t.country||'';
    return `<div class="form-section ops-bank-editor"><div class="form-section-title">退款收款账户 ${status} <span class="badge blue">运营可填写</span></div><p class="cell-sub">运营人员可根据客户提供的银行材料补充或修改；审核通过后，该账户用于退款收款。</p><div class="ops-bank-grid"><div class="field"><label>账户名称 <span class="req">*</span></label><input class="input" id="opsBankAccountName" value="${e(b.accountName||t.legalName||t.org)}" readonly></div><div class="field"><label>开户银行 <span class="req">*</span></label><input class="input" id="opsBankName" value="${e(b.bankName)}" placeholder="请输入开户银行名称"></div><div class="field"><label>银行账号 / IBAN <span class="req">*</span></label><input class="input mono" id="opsBankIban" value="${e(b.iban)}" placeholder="请输入银行账号或 IBAN"></div><div class="field"><label>SWIFT / BIC <span class="req">*</span></label><input class="input mono" id="opsBankSwift" maxlength="11" value="${e(b.swift)}" placeholder="8 或 11 位字母数字代码"></div><div class="field"><label>收款国家 / 地区 <span class="req">*</span></label><select class="select" id="opsBankCountry">${countries.map(([value,label])=>`<option value="${value}" ${current===value?'selected':''}>${label}</option>`).join('')}${current&&!countries.some(([value])=>value===current)?`<option value="${e(current)}" selected>${e(current)}</option>`:''}</select></div><div class="field"><label>银行地址 <span class="req">*</span></label><input class="input" id="opsBankAddress" value="${e(b.bankAddress)}" placeholder="请输入开户银行地址"></div></div><div class="ops-bank-actions"><button type="button" class="btn btn-primary" onclick="App.saveOpsBankAccount('${e(t.id)}')">${svg(I.check)}保存银行信息</button></div></div>`;
  },
  saveOpsBankAccount(id,rerender=true){
    const t=DB.tenants.find(x=>x.id===id);if(!t||t.type!=='dsp'||t.kycType!=='company'||t.kycStatus!=='review'||!document.getElementById('opsBankName'))return false;const get=key=>document.getElementById(key)?.value?.trim()||'';
    t.refundBankAccount={accountName:t.legalName||t.org,bankName:get('opsBankName'),iban:get('opsBankIban'),swift:get('opsBankSwift').replace(/\s/g,'').toUpperCase(),bankCountry:get('opsBankCountry'),bankAddress:get('opsBankAddress'),verified:false};
    this.syncOpsAssistedKycToDsp(t);this.save();if(rerender){this.openDspKyc(id);this.toast('退款收款账户已保存');}return true;
  },
  opsRepresentativeContent(t){
    if(t.kycType!=='company')return '';
    const e=v=>this.kycFileEsc(v||''),editable=t.type==='dsp'&&t.kycStatus==='review',docType=t.kycDocumentType||'passport';
    const countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']];
    if(!editable)return `<div class="form-section"><div class="form-section-title">法人代表身份证明</div><div class="kv-row"><span class="kv-k">证件类型</span><span class="kv-v">${docType==='idcard'?'法人身份证':'法人护照'}</span></div><div class="kv-row"><span class="kv-k">证件签发国家 / 地区</span><span class="kv-v">${e(t.kycIssuingCountry)||'—'}</span></div><div class="kv-row"><span class="kv-k">证件号码</span><span class="kv-v mono">${e(t.kycDocumentNumber)||'—'}</span></div></div>`;
    return `<div class="form-section ops-representative"><div class="form-section-title">法人代表身份证明 <span class="badge blue">运营可填写</span></div><p class="cell-sub">运营人员可根据客户提供的材料补充法人证件信息，并上传或替换身份证明文件。</p><div class="ops-rep-choice-grid"><label class="ops-rep-choice ${docType==='passport'?'selected':''}"><input type="radio" name="opsRepDocType" value="passport" ${docType==='passport'?'checked':''}><span>${svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 16h8"/>')}</span><span><b>法人护照</b><small>填写护照号码</small></span></label><label class="ops-rep-choice ${docType==='idcard'?'selected':''}"><input type="radio" name="opsRepDocType" value="idcard" ${docType==='idcard'?'checked':''}><span>${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M13 10h5M13 14h5M6 16h4"/>')}</span><span><b>法人身份证</b><small>填写身份证号码</small></span></label></div><div class="ops-rep-fields"><div class="field"><label>证件签发国家 / 地区 <span class="req">*</span></label><select class="select" id="opsRepIssuingCountry">${countries.map(([value,label])=>`<option value="${value}" ${String(t.kycIssuingCountry||t.country||'')===value?'selected':''}>${label}</option>`).join('')}</select></div><div class="field"><label>法人证件号码 <span class="req">*</span></label><input class="input" id="opsRepDocumentNumber" value="${String(t.kycDocumentNumber??'').trim()&&String(t.kycDocumentNumber).trim()!=='—'?e(t.kycDocumentNumber):''}" placeholder="请输入法人代表证件号码"></div></div><div class="ops-rep-actions"><button type="button" class="btn btn-primary" onclick="App.saveOpsRepresentative('${e(t.id)}')">${svg(I.check)}保存法人信息</button></div></div>`;
  },
  saveOpsRepresentative(id,rerender=true){
    const t=DB.tenants.find(x=>x.id===id);if(!t||t.type!=='dsp'||t.kycType!=='company'||t.kycStatus!=='review'||!document.getElementById('opsRepDocumentNumber'))return false;
    t.kycDocumentType=document.querySelector('input[name="opsRepDocType"]:checked')?.value||'passport';t.kycIssuingCountry=document.getElementById('opsRepIssuingCountry')?.value||'';t.kycDocumentNumber=document.getElementById('opsRepDocumentNumber')?.value?.trim()||'';
    this.syncOpsAssistedKycToDsp(t);this.save();if(rerender){this.openDspKyc(id);this.toast('法人代表信息已保存');}return true;
  },
  opsRepresentativeBlocksApproval(t,status){
    if(status!=='verified'||t.type!=='dsp'||t.kycType!=='company')return false;if(!t.kycDocumentNumber||!t.kycIssuingCountry){this.toast('请先补全法人代表身份证明信息','warn');return true;}return false;
  },
  opsUboEditContent(t){
    if(t.type!=='dsp'||t.kycType!=='company'||t.kycStatus!=='review')return this.uboReviewContent(t);
    const e=v=>this.kycFileEsc(v||''),ubos=t.kycUbos?.length?t.kycUbos:[{id:'OPS-UBO-1',name:'',country:'',holding:'',documentType:'passport',documentNumber:''}];
    const rows=ubos.map((u,index)=>`<section class="ops-ubo-person" data-ops-ubo-row><div class="ops-ubo-head"><b>最终受益人 ${index+1}</b>${ubos.length>1?`<button type="button" class="btn btn-ghost btn-sm" onclick="App.removeOpsUbo('${e(t.id)}',${index})">移除</button>`:''}</div><div class="ops-ubo-grid"><div class="field"><label>姓名（与证件一致） <span class="req">*</span></label><input class="input" id="opsUboName-${index}" value="${e(u.name)}"></div><div class="field"><label>国籍 / 地区 <span class="req">*</span></label><input class="input" id="opsUboCountry-${index}" value="${e(u.country)}"></div><div class="field"><label>持股比例（%） <span class="req">*</span></label><input class="input" id="opsUboHolding-${index}" type="number" min="25" max="100" value="${e(u.holding)}"></div><div class="field"><label>证件类型 <span class="req">*</span></label><select class="select" id="opsUboDocType-${index}"><option value="passport" ${u.documentType==='passport'?'selected':''}>护照</option><option value="idcard" ${u.documentType==='idcard'?'selected':''}>身份证</option></select></div><div class="field ops-ubo-wide"><label>证件号码 <span class="req">*</span></label><input class="input" id="opsUboDocNo-${index}" value="${e(u.documentNumber)}"></div></div></section>`).join('');
    return `<div class="form-section ops-ubo-editor"><div class="form-section-title">UBO（最终受益人，≥25% 持股）身份披露 <span class="badge blue">运营可填写</span></div><p class="cell-sub">运营人员可根据客户提供的资料补充或修改受益人信息；对应证明文件请在“企业认证文件”中上传。</p><label class="ops-ubo-none"><input type="checkbox" id="opsUboNone" ${t.kycUboNone?'checked':''} onchange="document.getElementById('opsUboPeople').hidden=this.checked;document.getElementById('opsUboReasonWrap').hidden=!this.checked"> 无持股比例 ≥25% 的最终受益人</label><div id="opsUboPeople" ${t.kycUboNone?'hidden':''}>${rows}${ubos.length<4?`<button type="button" class="btn btn-ghost btn-sm" onclick="App.addOpsUbo('${e(t.id)}')">＋ 添加最终受益人</button>`:''}</div><div class="field" id="opsUboReasonWrap" ${t.kycUboNone?'':'hidden'}><label>情况说明 <span class="req">*</span></label><textarea class="input" id="opsUboReason" rows="3" placeholder="请说明股权分布情况">${e(t.kycUboReason)}</textarea></div><div class="ops-ubo-actions"><button type="button" class="btn btn-primary" onclick="App.saveOpsUbo('${e(t.id)}')">${svg(I.check)}保存 UBO 信息</button></div></div>`;
  },
  saveOpsUbo(id,rerender=true){
    const t=DB.tenants.find(x=>x.id===id);if(!t||t.type!=='dsp'||t.kycType!=='company'||t.kycStatus!=='review'||!document.getElementById('opsUboNone'))return false;const get=key=>document.getElementById(key)?.value?.trim()||'';
    t.kycUboNone=!!document.getElementById('opsUboNone').checked;t.kycUboReason=get('opsUboReason');
    t.kycUbos=t.kycUboNone?[]:[...document.querySelectorAll('[data-ops-ubo-row]')].map((row,index)=>({id:t.kycUbos?.[index]?.id||`OPS-UBO-${Date.now()}-${index+1}`,name:get(`opsUboName-${index}`),country:get(`opsUboCountry-${index}`),holding:get(`opsUboHolding-${index}`),documentType:get(`opsUboDocType-${index}`)||'passport',documentNumber:get(`opsUboDocNo-${index}`)}));
    this.syncOpsAssistedKycToDsp(t);this.save();if(rerender){this.openDspKyc(id);this.toast('UBO 信息已保存');}return true;
  },
  addOpsUbo(id){
    const t=DB.tenants.find(x=>x.id===id);if(!t)return;this.saveOpsUbo(id,false);t.kycUboNone=false;t.kycUbos=t.kycUbos||[];if(t.kycUbos.length>=4){this.toast('最多添加 4 位最终受益人','warn');return;}t.kycUbos.push({id:`OPS-UBO-${Date.now()}`,name:'',country:'',holding:'',documentType:'passport',documentNumber:''});this.syncOpsAssistedKycToDsp(t);this.save();this.openDspKyc(id);
  },
  removeOpsUbo(id,index){
    const t=DB.tenants.find(x=>x.id===id);if(!t)return;this.saveOpsUbo(id,false);if((t.kycUbos||[]).length<=1){this.toast('至少保留 1 位最终受益人','warn');return;}t.kycUbos.splice(index,1);this.syncOpsAssistedKycToDsp(t);this.save();this.openDspKyc(id);
  },
  opsUboBlocksApproval(t,status){
    if(status!=='verified'||t.type!=='dsp'||t.kycType!=='company')return false;
    if(t.kycUboNone){if(!String(t.kycUboReason||'').trim()){this.toast('请填写无符合条件 UBO 的情况说明','warn');return true;}}
    else{const list=t.kycUbos||[];if(!list.length){this.toast('请填写至少一位最终受益人','warn');return true;}let total=0;for(const [index,u] of list.entries()){const holding=Number(u.holding);if(!u.name||!u.country||!u.documentNumber){this.toast(`请补全最终受益人 ${index+1} 的身份信息`,'warn');return true;}if(!Number.isFinite(holding)||holding<25||holding>100){this.toast(`最终受益人 ${index+1} 的持股比例须为 25%–100%`,'warn');return true;}total+=holding;}if(total>100.000001){this.toast('最终受益人的持股比例合计不能超过 100%','warn');return true;}}
    return false;
  },
  syncOpsAssistedKycToDsp(t){
    if(!t.dspLinked)return;try{
      const data=JSON.parse(localStorage.getItem('ht-dsp')||'null'),A=data?.profile?.account;if(!A||!window.V1Workflow.keyMatch(t,data))return;
      A.companyRepDocType=t.kycDocumentType||'passport';A.companyRepDocumentNumber=t.kycDocumentNumber||'';A.companyRepIssuingCountry=t.kycIssuingCountry||t.country||'';if(t.refundBankAccount)A.refundBankAccount={...t.refundBankAccount,verified:false};A.companyUboNone=!!t.kycUboNone;A.companyUboReason=t.kycUboReason||'';A.companyUbos=t.kycUboNone?[]:(t.kycUbos||[]);
      const assistedDocs={...(A.verificationDocs||{})};(t.kycDocs||[]).forEach((name,index)=>{const meta=t.kycDocFiles?.[index];if(!meta?.fileId)return;let key='';if(/公司注册|营业执照/i.test(name))key='incorporation';else if(/授权委托书/i.test(name))key='authorization';else if(/法人代表身份证明|董事|被授权人|法人.*(身份证|护照|证件)/i.test(name))key='directorIdentity';else if(/银行账户证明/i.test(name))key='bankAccountProof';else if(/UBO.*持股|持股证明/i.test(name))key='uboOwnership';else{const match=String(name).match(/UBO\s*(\d+).*身份/i),ubo=match?t.kycUbos?.[Number(match[1])-1]:null;if(ubo)key='uboIdentity-'+ubo.id;}if(key)assistedDocs[key]={...meta};});A.verificationDocs=assistedDocs;
      localStorage.setItem('ht-dsp',JSON.stringify(data));
    }catch(error){}
  },
  opsKycDocumentRows(t){
    const docs=t.kycDocs||[],files=t.kycDocFiles||[],editable=t.kycType==='company'&&t.type!=='ssp'&&t.kycStatus!=='verified';
    const rows=docs.map((name,index)=>({name,index,type:String(name).split(' · ')[0]||'企业认证文件'}));
    const required=[['公司注册证书',/公司注册|营业执照/i],['董事 / 被授权人政府签发身份证件',/董事|被授权人/i],['银行账户证明（对公收款主体一致性校验）',/银行账户证明/i]];
    if(t.kycOperatorRole==='agent')required.push(['授权委托书',/授权委托书/i]);
    if(editable&&!t.kycUboNone){(t.kycUbos?.length?t.kycUbos:[{}]).forEach((ubo,index)=>required.push([`UBO ${index+1} 身份证明文件`,new RegExp(`UBO\\s*${index+1}.*身份`,'i')]));required.push(['UBO 持股证明文件',/UBO.*持股|持股证明/i]);}
    required.forEach(([type,pattern])=>{if(!docs.some(name=>pattern.test(String(name))))rows.push({name:type,index:-1,type});});
    return rows.map((row,position)=>{
      const meta=row.index>=0?files[row.index]:null,uploaded=row.index>=0,assisted=meta?.source==='ops-assisted',inputId=`opsKycDocFile-${this.kycFileEsc(t.id)}-${position}`;
      return `<div class="kv-row ops-kyc-doc-row"><span class="kv-k">${this.kycFileEsc(row.name)}</span><span class="kv-v ops-kyc-doc-actions"><span class="badge ${uploaded?(assisted?'blue':'green'):'gray'}">${uploaded?(assisted?'运营代上传':'已上传'):'未上传'}</span><button type="button" class="btn btn-subtle btn-sm" ${uploaded?`onclick="App.previewKycDoc('${t.id}',${row.index})"`:'disabled'}>预览</button>${editable?`<input type="file" id="${inputId}" data-document-type="${this.kycFileEsc(row.type)}" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf" hidden onchange="App.uploadOpsKycDocument('${t.id}',${row.index},this)"><button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('${inputId}').click()">${svg(I.upload)}${uploaded?'重新上传':'上传'}</button>`:''}</span></div>`;
    }).join('');
  },
  async uploadOpsKycDocument(id,index,input){
    const t=DB.tenants.find(x=>x.id===id)||DB.advertisers.find(x=>x.id===id),file=input.files?.[0];
    if(!t||t.type==='ssp'||t.kycType!=='company'||t.kycStatus==='verified'||!file)return;
    if(file.size>10*1024*1024){this.toast('单个文件不能超过 10 MB','warn');input.value='';return;}
    if(!['image/jpeg','image/png','application/pdf'].includes(file.type)){this.toast('仅支持 JPG、PNG 或 PDF 文件','warn');input.value='';return;}
    const isTenant=DB.tenants.includes(t),type=input.dataset.documentType||'企业认证文件',opinion=document.getElementById(isTenant?'dspKycOpinion':'advKycOpinion')?.value;
    if(isTenant&&t.kycStatus==='review'&&(!window.V1Workflow?.permitted||window.V1Workflow.permitted('customer'))){this.saveOpsRepresentative(id,false);this.saveOpsUbo(id,false);this.saveOpsBankAccount(id,false);}
    this._uploading=true;
    try{
      if(!window.FilePreviews?.put)throw new Error('file storage unavailable');
      const fileId=await window.FilePreviews.put(file),uploadedAt=new Date().toLocaleString('sv-SE').slice(0,16);
      t.kycDocs=t.kycDocs||[];
      const files=Array.from({length:t.kycDocs.length},(_,index)=>t.kycDocFiles?.[index]||{name:t.kycDocs[index]});
      const meta={name:file.name,size:file.size,type:file.type,fileId,source:'ops-assisted',documentType:type,uploadedAt,uploadedBy:localStorage.getItem('54ads_session_ops')||'演示账号'};
      if(Number.isInteger(index)&&index>=0&&index<t.kycDocs.length){files[index]=meta;t.kycDocs[index]=`${type} · ${file.name}`;}
      else{files.push(meta);t.kycDocs.push(`${type} · ${file.name}`);}
      t.kycDocFiles=files;
      if(opinion!==undefined)t.kycOpinion=opinion;
      if(isTenant)this.syncOpsAssistedKycToDsp(t);this.save();if(isTenant)this.openDspKyc(id);else this.openAdvKyc(id);this.toast('企业认证资料已上传');
    }catch(error){this.toast('文件保存失败，请检查浏览器存储空间后重试','warn');}
    finally{this._uploading=false;input.value='';}
  },
  openDspKyc(id){
    const t=DB.tenants.find(x=>x.id===id);if(!t)return;const subject=t.type==='ssp'?'发布商':'广告主';
    const docs=this.opsKycDocumentRows(t);
    this.modal(`<div class="modal-head"><div><h3>${subject}身份认证</h3><p>${t.org} · ${t.id}</p></div><div class="spacer"></div>${this.advKycBadge(t.kycStatus)}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">
      ${t.type==='dsp'?this.advertiserSubjectReviewContent(t):''}
      <div class="form-section"><div class="form-section-title">账户与认证主体</div><div class="kv-row"><span class="kv-k">登录账号</span><span class="kv-v mono">${t.user||'—'}</span></div><div class="kv-row"><span class="kv-k">认证类型</span><span class="kv-v">${t.kycType==='individual'?'个人认证':'公司认证'}</span></div><div class="kv-row"><span class="kv-k">主体名称</span><span class="kv-v">${t.legalName||t.org}</span></div>${t.kycType==='company'?`<div class="kv-row"><span class="kv-k">公司注册编号</span><span class="kv-v mono">${t.registrationNo||'—'}</span></div>`:`<div class="kv-row"><span class="kv-k">生日</span><span class="kv-v">${t.birthDate||'—'}</span></div>`}<div class="kv-row"><span class="kv-k">国家 / 地区</span><span class="kv-v">${t.country||'—'}</span></div><div class="kv-row"><span class="kv-k">KYC 声明业务类型</span><span class="kv-v">${t.businessType||'—'}</span></div><div class="kv-row"><span class="kv-k">税务识别号</span><span class="kv-v mono">${t.taxId||'—'}</span></div><div class="kv-row"><span class="kv-k">联系邮箱</span><span class="kv-v">${t.kycEmail||t.email||'—'}</span></div><div class="kv-row"><span class="kv-k">联系电话</span><span class="kv-v">${t.kycPhone||'—'}</span></div><div class="kv-row"><span class="kv-k">通讯工具</span><span class="kv-v">${t.kycContact||'—'}</span></div><div class="kv-row"><span class="kv-k">主要地址</span><span class="kv-v">${t.kycAddress||'—'}</span></div></div>
      ${this.opsRepresentativeContent(t)}${this.opsUboEditContent(t)}${this.bankAccountReviewContent(t)}${this.whitelistReviewContent(t)}${this.sanctionsReviewContent(t)}
      ${t.kycType==='company'?`<div class="form-section"><div class="form-section-title">企业认证文件</div>${docs}<p class="ops-kyc-doc-note">运营人员可在对应资料行补充上传，或替换已有文件。支持 JPG、PNG、PDF，单个文件不超过 10 MB。</p></div>`:''}
      ${this.kycClientClassContent(t)}
      <div class="form-section"><div class="form-section-title">审核记录</div><div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v mono">${this.formatDateTime(t.submittedAt)}</span></div><div class="kv-row"><span class="kv-k">审核人</span><span class="kv-v">${t.reviewer||'—'}</span></div><div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${this.formatDateTime(t.reviewedAt)}</span></div><div class="field" style="margin:12px 0 0"><label>审核意见</label><textarea class="input" id="dspKycOpinion" rows="3" ${t.kycStatus==='review'?'':'readonly'}>${t.kycOpinion||''}</textarea></div></div>
    </div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button>${t.kycStatus==='review'?`<button class="btn btn-danger" onclick="App.reviewDspKyc('${t.id}','rejected')">拒绝</button><button class="btn btn-primary" onclick="App.reviewDspKyc('${t.id}','verified')">通过认证</button>`:''}</div>`,true);
  },
  reviewDspKyc(id,status,source='modal'){
    const t=DB.tenants.find(x=>x.id===id);if(!t)return;if(source==='modal'&&t.type==='dsp'&&t.kycType==='company'&&t.kycStatus==='review'){this.saveOpsRepresentative(id,false);this.saveOpsUbo(id,false);this.saveOpsBankAccount(id,false);}if(this.bankAccountBlocksApproval(t,status)||this.opsRepresentativeBlocksApproval(t,status)||this.opsUboBlocksApproval(t,status)||this.sanctionsBlocksApproval(t,status)||this.kycQueriesBlockApproval(t,status))return;const opinion=((source==='detail'?document.getElementById('tenantKycOpinion'):document.getElementById('dspKycOpinion'))?.value||'').trim();
    if(status==='verified'&&t.type==='dsp'&&!['A1','A2'].includes(t.kycClientClass)){this.toast('请选择客户分类 A1 或 A2','warn');return;}
    if(status==='rejected'&&!opinion){this.toast('拒绝认证时必须填写审核意见','warn');return;}
    const finalOpinion=status==='verified'&&(!opinion||opinion==='等待人工审核')?'主体及认证材料核验通过':opinion;
    t.kycStatus=status;t.kycOpinion=finalOpinion||(status==='verified'?'主体及认证材料核验通过':'');if(t.refundBankAccount)t.refundBankAccount.verified=status==='verified';t.reviewer='当前审核员';t.reviewedAt=this.nowDateTime();
    try{const side=t.type==='ssp'?'ssp':'dsp',store=`ht-${side}`,linked=t.type==='ssp'?t.sspLinked:t.dspLinked,data=JSON.parse(localStorage.getItem(store)||'null'),session=localStorage.getItem(`54ads_session_${side}`);if(data?.profile?.account&&(side!=='dsp'?(linked||!session||session===t.user||data.profile.account.email===t.email):window.V1Workflow.keyMatch(t,data))){const A=data.profile.account;A.identityVerified=status==='verified';A.verificationStatus=status==='verified'?'verified':'rejected';A.verificationReviewReason=t.kycOpinion;A.verificationReviewedAt=t.reviewedAt;A.verificationReviewer=t.reviewer;if(side==='dsp'&&t.refundBankAccount)A.refundBankAccount={...t.refundBankAccount,verified:status==='verified'};if(side==='dsp'&&status==='verified'){const clientClass=t.kycClientClass,definition=window.DspAgreements?.[clientClass],title=definition?.title||`Advertising Delivery and Traffic Promotion Services Agreement (${clientClass} — ${clientClass==='A2'?'Conditional Direct Execution':'Direct Execution'})`,current=A.accessAgreement||{},sameVersion=current.version===clientClass;A.clientClass=clientClass;A.accessAgreement={...(sameVersion?current:{}),provider:'email',title,version:clientClass,status:sameVersion&&current.status==='signed'?'signed':'sent',sentAt:sameVersion&&current.sentAt?current.sentAt:t.reviewedAt};}localStorage.setItem(store,JSON.stringify(data));}}catch(e){}
    const subject=t.type==='ssp'?'发布商':'广告主',side=t.type==='ssp'?'SSP':'DSP';
    this.save();if(source==='detail')this.go('tenantdetail');else{this.closeModal();t.type==='ssp'?this.renderSsp():this.renderDsp();}this.toast(status==='verified'?`${subject}身份认证已通过，结果已同步至 ${side}`:`${subject}身份认证已拒绝，审核原因已同步至 ${side}`);
  },

  /* ============ 数据报表 ============ */
  view_report(){
    const days=[7,14,30].includes(this.reportRange)?this.reportRange:30;
    this.reportRange=days;
    const factor={7:.28,14:.52,30:1}[days];
    const advertisers=DB.tenants.filter(t=>t.type==='dsp'&&Number(t.spend30||0)>0);
    const totalSpend=advertisers.reduce((sum,t)=>sum+Number(t.spend30||0)*factor,0);
    const platformRevenue=advertisers.reduce((sum,t)=>sum+this.platformRevenueAmount(t,Number(t.spend30||0)*factor),0);
    const spendingCampaignCount=advertisers.reduce((sum,t)=>sum+Number(t.items||0),0);
    const averageSpend=advertisers.length?totalSpend/advertisers.length:0;
    const kpis=[
      {label:'有消耗广告主',value:advertisers.length,sub:`近 ${days} 天产生消耗的广告主`},
      {label:'有消耗广告计划',value:spendingCampaignCount,sub:`近 ${days} 天产生消耗的广告计划`},
      {label:`近 ${days} 天消耗`,value:fmtMoney(totalSpend),sub:`户均消耗 ${fmtMoney(averageSpend)}`},
      {label:'平台收入',tip:this.platformRevenueTip(),value:fmtMoney(platformRevenue),sub:`近 ${days} 天 · 广告消耗扣除销售分佣`}
    ];
    return `
    <div class="page-head"><div><h1>数据报表</h1><p>广告主投放消耗、平台收入与账户表现分析</p></div>
      <div class="spacer"></div><div class="segment" aria-label="报表统计周期">${[7,14,30].map(value=>`<button class="${days===value?'active':''}" onclick="App.setReportRange(${value})">近 ${value} 天</button>`).join('')}</div></div>
    <div class="grid cols-4" style="margin-bottom:16px">
      ${kpis.map(item=>`<div class="card kpi"><div class="kpi-label">${item.label}${item.tip?` <span class="tip-icon" tabindex="0" role="button" aria-label="平台收入计算说明" data-tip="${item.tip}">&#9432;</span>`:''}</div><div class="kpi-val" style="font-size:22px">${item.value}</div><div class="cell-sub" style="margin-top:7px">${item.sub}</div></div>`).join('')}
    </div>
    <div class="card"><div class="card-head"><div><h3>广告主消耗明细</h3><div class="cell-sub" style="margin-top:4px">近 ${days} 天账户级统计</div></div>
      <div class="spacer"></div>
      <input class="input" id="rpSearch" style="width:260px" placeholder="搜索广告主 / 账号 / 销售名称" oninput="App.renderReportTable()">
      <button class="btn btn-subtle btn-sm" onclick="App.exportReportDetails()">${svg(I.download)}导出明细</button>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>广告主</th><th>登录账号</th><th class="num">近 ${days} 天消耗</th><th class="num">平台收入 <span class="tip-icon" data-tip="${this.platformRevenueTip()}">&#9432;</span></th><th class="num">广告计划</th><th>销售</th><th class="num">分佣比例</th><th class="num">销售分佣 <span class="tip-icon" data-tip="销售分佣 = 当前统计周期内的有效消耗 × 分佣比例；直客不计算分佣">&#9432;</span></th></tr></thead>
        <tbody id="rpTableBody"></tbody>
      </table></div>
    </div>`;
  },
  setReportRange(days){
    this.reportRange=[7,14,30].includes(Number(days))?Number(days):30;
    this.go('report');
  },
  after_report(){
    this.renderReportTable();
  },
  renderReportTable(){
    const rows=this.reportDetailData().map(row=>`<tr><td><div class="cell-main">${row.org}</div><div class="cell-sub mono">${row.id}</div></td><td class="mono">${row.user}</td><td class="num cell-main">${fmtMoney(row.spend)}</td><td class="num cell-main">${fmtMoney(row.revenue)}</td><td class="num">${row.items}</td><td>${row.sales}</td><td class="num">${row.commissionRate===null?'—':row.commissionRate.toFixed(2)+'%'}</td><td class="num cell-main">${row.commissionAmount===null?'—':fmtMoney(row.commissionAmount)}</td></tr>`).join('') || `<tr><td colspan="8"><div class="empty">暂无匹配的消耗数据</div></td></tr>`;
    document.getElementById('rpTableBody').innerHTML = rows;
  },
  reportDetailData(){
    const days=[7,14,30].includes(this.reportRange)?this.reportRange:30,factor={7:.28,14:.52,30:1}[days];
    const searchEl = document.getElementById('rpSearch');
    const kw = searchEl ? searchEl.value.trim().toLowerCase() : '';
    return DB.tenants
      .filter(t=>t.type==='dsp')
      .filter(t=>Number(t.spend30||0)>0)
      .filter(t=>!kw || [t.org,t.user,t.id,t.sales].some(v=>String(v||'').toLowerCase().includes(kw)))
      .map(t=>{
        const spend=Number(t.spend30||0)*factor,revenue=this.platformRevenueAmount(t,spend);
        const isAgency=t.customerType==='agency';
        const commissionRate=isAgency?Number(t.commissionRate||0):null;
        const commissionAmount=isAgency?spend*commissionRate/100:null;
        return {org:t.org||'—',id:t.id||'—',user:t.user||'—',spend,revenue,items:Number(t.items||0),customerType:isAgency?'agency':'direct',sales:isAgency?(t.sales||'—'):'—',commissionRate,commissionAmount};
      })
      .sort((a,b)=>b.spend-a.spend);
  },
  exportReportDetails(){
    const days=[7,14,30].includes(this.reportRange)?this.reportRange:30,rows=this.reportDetailData();
    if(!rows.length){this.toast('当前条件下没有可导出的消耗明细','warn');return;}
    const csvEscape=value=>`"${String(value??'').replace(/"/g,'""')}"`;
    const lines=[['广告主','广告主 ID','登录账号',`近 ${days} 天消耗（USD）`,'平台收入（USD）','广告计划','客户类型','销售','分佣比例（%）','销售分佣（USD）'].map(csvEscape).join(',')];
    rows.forEach(row=>lines.push([row.org,row.id,row.user,row.spend.toFixed(2),row.revenue.toFixed(2),row.items,row.customerType==='agency'?'代理公司':'直客',row.sales,row.commissionRate===null?'':row.commissionRate.toFixed(2),row.commissionAmount===null?'':row.commissionAmount.toFixed(2)].map(csvEscape).join(',')));
    const blob=new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=`Admarq-广告主消耗明细-近${days}天-${new Date().toISOString().slice(0,10)}.csv`;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
    this.toast(`已导出 ${rows.length} 条广告主消耗明细`);
  },

  /* ============ OPS 账户设置 ============ */
  opsEsc(v){return String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');},
  view_account(embedded=false){
    const A=DB.profile.account||{},e=v=>this.opsEsc(v),C=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']],B=[['dating','约会'],['gaming','游戏'],['utilities','工具'],['streaming','流媒体'],['nutra','营养品'],['finance','金融']],T=[['telegram','Telegram'],['skype','Skype'],['whatsapp','WhatsApp']],sel=(id,a,v)=>`<select class="select" id="${id}">${a.map(x=>`<option value="${x[0]}" ${v===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>`;
    return `${embedded?'':'<div class="page-head"><div><h1>账户设置</h1><p>基本信息与账户安全</p></div></div>'}<div class="card" style="margin-bottom:18px"><div class="card-head"><h3>账户主体信息</h3><div class="spacer"></div><span class="cell-sub">资料来源：注册信息</span></div><div class="card-pad">
    ${A.type==='company'?`<div class="input-row"><div class="field"><label>公司名称 <span class="req">*</span></label><input class="input" id="opCompany" value="${e(A.companyName)}"></div><div class="field"><label>公司注册编号 <span class="req">*</span></label><input class="input" id="opReg" value="${e(A.registrationNo)}"></div></div>`:''}
    <div class="input-row"><div class="field"><label>名字 <span class="req">*</span></label><input class="input" id="opFirst" value="${e(A.firstName)}"></div><div class="field"><label>姓氏 <span class="req">*</span></label><input class="input" id="opLast" value="${e(A.lastName)}"></div></div><div class="input-row"><div class="field"><label>电子邮箱 <span class="req">*</span></label><input class="input" id="opEmail" value="${e(A.email)}"></div><div class="field"><label>联系电话 <span class="req">*</span></label><input class="input" id="opPhone" value="${e(A.phone)}"></div></div><div class="input-row"><div class="field"><label>国家 / 地区 <span class="req">*</span></label>${sel('opCountry',C,A.country)}</div><div class="field"></div></div><div class="input-row"><div class="field"><label>通讯工具 <span class="req">*</span></label>${sel('opContactType',T,A.contactType)}</div><div class="field"><label>账号 / 号码 <span class="req">*</span></label><input class="input" id="opContact" value="${e(A.contactValue)}"></div></div><div class="divider" style="margin:6px 0 18px"></div><div class="input-row"><div class="field"><label>税务识别号 <span class="req">*</span></label><input class="input" id="opTax" value="${e(A.taxId)}"></div><div class="field"><label>增值税号</label><input class="input" id="opVat" value="${e(A.vatNo)}"></div></div><div class="input-row"><div class="field"><label>楼号 <span class="req">*</span></label><input class="input" id="opBuilding" value="${e(A.buildingNo)}"></div><div class="field"><label>街道 <span class="req">*</span></label><input class="input" id="opStreet" value="${e(A.street)}"></div></div><div class="input-row"><div class="field"><label>州 / 省 <span class="req">*</span></label><input class="input" id="opState" value="${e(A.state)}"></div><div class="field"><label>城市 <span class="req">*</span></label><input class="input" id="opCity" value="${e(A.city)}"></div></div><div class="input-row"><div class="field"><label>邮编 <span class="req">*</span></label><input class="input" id="opPostal" value="${e(A.postalCode)}"></div><div class="field"></div></div><button class="btn btn-primary" onclick="App.saveOpsAccount()">${svg(I.check)}保存主体信息</button></div></div>`;
  },
  saveOpsAccount(){const A=DB.profile.account,g=id=>(document.getElementById(id)?.value||'').trim(),ids=['opFirst','opLast','opEmail','opPhone','opCountry','opContactType','opContact','opTax','opBuilding','opStreet','opState','opCity','opPostal'];if(ids.some(id=>!g(id))){this.toast('请完整填写必填信息','warn');return;}Object.assign(A,{firstName:g('opFirst'),lastName:g('opLast'),email:g('opEmail'),phone:g('opPhone'),country:g('opCountry'),contactType:g('opContactType'),contactValue:g('opContact'),taxId:g('opTax'),vatNo:g('opVat'),buildingNo:g('opBuilding'),street:g('opStreet'),state:g('opState'),city:g('opCity'),postalCode:g('opPostal'),companyName:g('opCompany')||A.companyName,registrationNo:g('opReg')||A.registrationNo});this.save();this.toast('账户基本信息已保存');},


  /* ============ 系统设置 ============ */
  setTab:'basic',
  SET_TABS:[['basic','基本信息'],['directory','部门管理'],['team','账号配置'],['roles','角色配置'],['params','结算参数'],['security','安全设置'],['log','操作日志']],
  PERM_MODS:['运营总览','发布商管理','广告主管理','数据报表','账号开通','系统设置'],
  view_settings(){
    return `
    <div class="page-head"><div><h1>系统设置</h1><p>平台基本信息、部门管理、账号权限、结算参数与安全配置</p></div></div>
    <div class="segment set-seg" id="setTabs" style="margin-bottom:18px">
      ${this.SET_TABS.map((t,i)=>`<button class="${(this.setTab||'basic')===t[0]?'active':''}" onclick="App.setSettingsTab(this,'${t[0]}')">${t[1]}</button>`).join('')}
    </div>
    <div id="setContent"></div>`;
  },
  after_settings(){ this.setTab = this.setTab || 'basic'; this.renderSetTab(this.setTab); },
  setSettingsTab(btn, tab){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    this.renderSetTab(tab);
  },
  renderSetTab(tab){
    this.setTab = tab;
    document.getElementById('setContent').innerHTML = this['set_'+tab]();
    if(tab==='params') this.renderShareRules();
  },
  set_directory(){
    const root = DB.companyDirectory || ORG;
    const centers = root.children || [];
    const deptCount = orgLeaves(root).length;
    return `
      <div class="page-head" style="margin-bottom:14px">
        <div><h2 style="font-size:17px">部门管理</h2><p style="font-size:13px">维护公司的部门层级，供账号和广告主归属选择</p></div>
        <div class="spacer"></div>
        <button class="btn btn-subtle btn-sm" onclick="App.editDirectoryNode('root')">${svg(I.edit)}修改公司名称</button>
        <button class="btn btn-primary btn-sm" onclick="App.addDirectoryNode('root')">${svg(I.plus)}新增部门</button>
      </div>
      <div class="card" style="margin-bottom:16px">
        <div class="card-head">
          <span class="biz-ico" style="background:var(--accent-soft);color:var(--accent-strong)">${svg(I.users)}</span>
          <div><h3>${root.name}</h3><div class="cell-sub">${centers.length} 个一级部门 · ${deptCount} 个下级部门</div></div>
        </div>
      </div>
      <div class="grid cols-2">${centers.map((center,ci)=>`
        <div class="card">
          <div class="card-head">
            <span class="biz-ico" style="background:var(--surface-2);color:var(--accent)">${svg(I.folder)}</span>
            <div><h3>${center.name}</h3><div class="cell-sub">${(center.children||[]).length} 个下级部门</div></div>
            <div class="spacer"></div>
            <button class="icon-btn btn-sm" title="编辑" onclick="App.editDirectoryNode('${ci}')">${svg(I.edit)}</button>
            <button class="icon-btn btn-sm" title="删除" onclick="App.deleteDirectoryNode('${ci}')">${svg(I.trash)}</button>
          </div>
          <div class="card-pad" style="padding-top:4px">
            ${(center.children||[]).map((dept,di)=>`
              <div class="flex" style="gap:10px;padding:10px 0;border-bottom:1px solid var(--border)">
                <span class="dot-status green"></span><span class="cell-main" style="flex:1">${dept.name}</span>
                <button class="icon-btn btn-sm" title="编辑" onclick="App.editDirectoryNode('${ci}.${di}')">${svg(I.edit)}</button>
                <button class="icon-btn btn-sm" title="删除" onclick="App.deleteDirectoryNode('${ci}.${di}')">${svg(I.trash)}</button>
              </div>`).join('') || `<div class="empty" style="padding:22px 0">暂无部门</div>`}
            <button class="btn btn-subtle btn-sm" style="width:100%;justify-content:center;margin-top:12px" onclick="App.addDirectoryNode('${ci}')">${svg(I.plus)}新增下级部门</button>
          </div>
        </div>`).join('') || `<div class="card card-pad"><div class="empty">暂无部门，请先新增</div></div>`}
      </div>`;
  },
  directoryNode(path){
    const root = DB.companyDirectory || ORG;
    if(path==='root') return root;
    return String(path).split('.').reduce((node,index)=>node?.children?.[Number(index)], root);
  },
  addDirectoryNode(parentPath){
    const parent = this.directoryNode(parentPath); if(!parent) return;
    const label = parentPath==='root' ? '部门' : '下级部门';
    this.modal(`
      <div class="modal-head"><div><h3>新增${label}</h3><p>上级：${parent.name}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="field"><label>${label}名称<span class="req">*</span></label><input class="input" id="directoryName" placeholder="请输入${label}名称"></div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.saveDirectoryNode('add','${parentPath}')">${svg(I.check)}保存</button></div>`);
  },
  editDirectoryNode(path){
    const node = this.directoryNode(path); if(!node) return;
    const label = path==='root' ? '公司' : (String(path).includes('.') ? '下级部门' : '部门');
    this.modal(`
      <div class="modal-head"><div><h3>编辑${label}</h3><p>${node.name}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="field"><label>${label}名称<span class="req">*</span></label><input class="input" id="directoryName" value="${node.name}"></div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.saveDirectoryNode('edit','${path}')">${svg(I.check)}保存</button></div>`);
  },
  saveDirectoryNode(mode, path){
    const input = document.getElementById('directoryName');
    if(!this.validateRequired([[input,'名称']])) return;
    const name = input.value.trim();
    const node = this.directoryNode(path); if(!node) return;
    if(mode==='add'){
      node.children = node.children || [];
      if(node.children.some(child=>child.name===name)){ this.toast('同级目录名称已存在','warn'); return; }
      node.children.push({name});
      DB.logs.unshift({time:'2026-06-29 10:45',actor:'victor',action:'新增部门',target:name,ip:'203.0.113.5'});
    } else {
      const oldName = node.name;
      node.name = name;
      DB.advertisers.forEach(a=>{ if(a.dept===oldName) a.dept=name; });
      DB.tenants.forEach(t=>{ if(t.dept===oldName) t.dept=name; });
      DB.logs.unshift({time:'2026-06-29 10:45',actor:'victor',action:'编辑部门',target:`${oldName} → ${name}`,ip:'203.0.113.5'});
    }
    this.save(); this.closeModal(); this.renderSetTab('directory');
    this.toast('部门管理已保存');
  },
  deleteDirectoryNode(path){
    const node = this.directoryNode(path); if(!node) return;
    const childCount = orgLeaves(node).length;
    this.modal(`
      <div class="modal-head"><div><h3>删除部门</h3><p>${node.name}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="cell-sub">删除后无法恢复${node.children?.length?`，同时会删除其下 ${childCount} 个部门`:''}。确定继续吗？</div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.confirmDeleteDirectoryNode('${path}')">${svg(I.trash)}确认删除</button></div>`);
  },
  confirmDeleteDirectoryNode(path){
    const parts = String(path).split('.');
    const index = Number(parts.pop());
    const parent = this.directoryNode(parts.length ? parts.join('.') : 'root');
    const removed = parent?.children?.[index]; if(!removed) return;
    parent.children.splice(index,1);
    DB.logs.unshift({time:'2026-06-29 10:45',actor:'victor',action:'删除部门',target:removed.name,ip:'203.0.113.5'});
    this.save(); this.closeModal(); this.renderSetTab('directory');
    this.toast('部门已删除');
  },
  set_team(){
    return `<div class="card">
      <div class="card-head"><h3>账号配置</h3><span class="badge gray">${DB.staff.length} 人</span><div class="spacer"></div><button class="btn btn-primary btn-sm" onclick="App.addStaff()">${svg(I.plus)}添加成员</button></div>
      <div class="table-wrap"><table>
        <thead><tr><th>成员</th><th>角色</th><th>邮箱</th><th>状态</th><th>最近登录</th><th>操作</th></tr></thead>
        <tbody>${DB.staff.map(s=>`<tr>
          <td><div class="cell-flex"><span class="avatar" style="width:34px;height:34px;font-size:12px">${s.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</span><div><div class="cell-main">${s.name}</div><div class="cell-sub mono">${s.user}</div></div></div></td>
          <td><span class="badge blue">${s.role}</span></td>
          <td class="cell-sub">${s.email}</td>
          <td>${s.status==='active'?'<span class="badge green"><span class="dot-status green"></span>启用</span>':'<span class="badge gray"><span class="dot-status gray"></span>暂停</span>'}</td>
          <td class="cell-sub">${s.login}</td>
          <td><div class="t-actions">
            <button class="icon-btn btn-sm" title="${s.status==='active'?'暂停':'启用'}" aria-label="${s.status==='active'?'暂停':'启用'}成员" onclick="App.toggleStaff('${s.user}')">${svg(s.status==='active'?I.pause:I.play)}</button>
            <button class="icon-btn btn-sm" title="编辑" aria-label="编辑成员" onclick="App.editStaff('${s.user}')">${svg(I.edit)}</button>
          </div></td>
        </tr>`).join('')}</tbody>
      </table></div>
    </div>`;
  },
  set_roles(){
    return `
    <div class="page-head" style="margin-bottom:14px"><div><h2 style="font-size:17px">角色管理</h2><p style="font-size:13px">定义运营成员可访问的模块范围 · 共 ${DB.staffRoles.length} 个角色</p></div><div class="spacer"></div><button class="btn btn-primary btn-sm" onclick="App.addRole()">${svg(I.plus)}新建角色</button></div>
    <div class="grid cols-2">${DB.staffRoles.map(r=>{
      const used=DB.staff.filter(s=>s.role===r.name).length;
      return `<div class="card card-pad role-card">
        <div class="flex between"><div class="flex" style="gap:9px"><span class="biz-ico" style="background:var(--accent-soft);color:var(--accent-strong);width:34px;height:34px">${svg(I.shield)}</span><b style="font-size:15px">${r.name}</b></div>
        <button class="icon-btn btn-sm" title="编辑" onclick="App.toast('编辑权限（演示）')">${svg(I.edit)}</button></div>
        <div class="cell-sub" style="margin:9px 0 10px">${r.desc} · ${used} 名成员</div>
        <div class="perm-tags">${r.perms.map(p=>`<span class="chip">${svg(I.check)}${p}</span>`).join('')}</div>
      </div>`;
    }).join('')}</div>`;
  },
  set_params(){
    const c=DB.config;
    this._shareDraft = DB.shareRules.filter(r=>r.dim!=='pub').map(r=>({
      ...r,
      dim:'adv',
      targets:Array.isArray(r.targets) ? r.targets.slice() : (r.target ? [r.target] : ['ALL'])
    }));
    this._shareBaselineNumeric = {
      platformFee:Number(c.platformFee),
      rulePcts:this._shareDraft.map(r=>Number(r.pct))
    };
    return `<div class="settlement-page">
      <div class="settlement-notice"><span class="settlement-notice-icon">${svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>')}</span><div class="settlement-notice-copy"><b>适用范围</b><p>销售分佣设置仅对代理公司生效；直客不绑定销售，不存在与销售的分佣关系。</p></div></div>
      <div class="card settlement-card set-form">
        <div class="card-head"><div><h3>结算与额度</h3><p>设置平台结算币种及广告主最低充值金额</p></div></div>
        <div class="card-pad">
          <div class="grid cols-2">
            <div class="field"><label>结算币种</label><select class="select" id="cfg-cur"><option selected>USD</option></select></div>
            <div class="field"><label>DSP 最低充值（$）</label><input class="input" id="cfg-minr" value="${c.dspMinRecharge}"></div>
          </div>
          <div class="settlement-actions"><button class="btn btn-primary" onclick="App.saveParams()">${svg(I.check)}保存设置</button></div>
        </div>
      </div>
      <div class="card settlement-card set-form">
        <div class="card-head"><div><h3>DSP 收入分成</h3><p>统一管理平台与广告主的收入分成策略，自定义规则优先于默认值</p></div></div>
        <div class="card-pad">
          <div class="field" style="max-width:420px"><label>DSP 默认分成（%）</label><input class="input" id="cfg-share" type="number" min="0" max="100" value="${c.platformFee}"><div class="cell-sub" style="margin-top:5px">按广告主出价金额计算，从出价中计提对应比例</div></div>
          <div class="divider" style="margin:20px 0"></div>
          <div class="flex between" style="margin-bottom:12px"><div><b>代理公司销售分佣规则</b><div class="cell-sub" style="margin-top:4px">与广告主账号中的分佣比例同步，规则修改或删除后将回写账号资料</div></div><button class="btn btn-subtle btn-sm" onclick="App.addShareRule()">${svg(I.plus)}添加规则</button></div>
          <div class="table-wrap share-rules-wrap"><table class="mini-table"><thead><tr><th>客户类型</th><th>代理公司</th><th class="num">销售分佣比例（%）</th><th class="act">操作</th></tr></thead><tbody id="shareRuleBody"></tbody></table></div>
          <div class="cell-sub" style="margin-top:10px">删除规则并保存后，对应代理公司的分佣比例将同步清零</div>
          <div class="settlement-actions"><button class="btn btn-primary" onclick="App.saveShareRules()">${svg(I.check)}保存分成规则</button></div>
        </div>
      </div>
    </div>`;
  },
  set_basic(){
    const p=DB.profile;
    const SKINS=['#4f46e5','#1f9d76','#5b5bf0','#e0584b','#0ea5a3','#d99a00'];
    const LANGS=[['zh-CN','简体中文'],['en','English']];
    return `<div class="card set-form" style="margin-bottom:16px">
      <div class="card-head"><h3>平台基本信息</h3><div class="spacer"></div><span class="cell-sub">白标品牌配置</span></div>
      <div class="card-pad">
        <div class="input-row">
          <div class="field"><label>平台名称</label><input class="input" id="bd-company" value="${p.company}"></div>
          <div class="field"><label>默认语言</label><select class="select" id="bd-lang">${LANGS.map(l=>`<option value="${l[0]}" ${p.lang===l[0]?'selected':''}>${l[1]}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label>平台 Logo</label>
          <div class="logo-up">
            <div class="logo-preview" id="bd-logoPrev">${p.logo?`<img src="${p.logo}" alt="logo">`:'54'}</div>
            <div>
              <input type="file" id="bd-logoFile" accept="image/*" style="display:none" onchange="App.uploadLogo(this)"><button type="button" class="btn btn-ghost btn-sm" onclick="App.previewLogo()">预览 Logo</button>
              <button class="btn btn-ghost btn-sm" onclick="document.getElementById('bd-logoFile').click()">${svg(I.plus)}上传图片</button>
              <button class="btn btn-subtle btn-sm" onclick="App.removeLogo()">移除</button>
              <div class="cell-sub" style="margin-top:7px">建议 1:1 方形 PNG / JPG，小于 1MB</div>
            </div>
          </div>
        </div>
        <div class="field"><label>系统皮肤颜色</label>
          <div class="skin-row">
            ${SKINS.map(c=>`<button class="skin-dot ${c.toLowerCase()===(p.accent||'').toLowerCase()?'sel':''}" style="background:${c}" title="${c}" onclick="App.applyAccent('${c}',this)"></button>`).join('')}
            <label class="skin-custom" title="自定义颜色">${svg(I.edit)}<input type="color" value="${p.accent}" onchange="App.applyAccent(this.value)"></label>
          </div>
          <div class="cell-sub" style="margin-top:8px">主色将应用于按钮、图表、导航等全局元素</div>
        </div>
        <div class="flex"><div class="spacer"></div><button class="btn btn-primary" onclick="App.saveBrand()">${svg(I.check)}保存基本信息</button></div>
      </div>
    </div>
    <div class="card set-form"><div class="card-head"><h3>平台主体</h3></div><div class="card-pad">
      <div class="input-row"><div class="field"><label>运营主体</label><input class="input" id="bd-entity" value="${p.entity||'54Ads 传媒科技'}"></div><div class="field"><label>平台 ID</label><input class="input mono" value="OPS-10000" readonly></div></div>
      <div class="field"><label>客服邮箱</label><input class="input" id="bd-supmail" value="${p.supportEmail||'support@54ads.com'}"></div>
      <div class="flex"><div class="spacer"></div><button class="btn btn-primary" onclick="App.saveBrand()">${svg(I.check)}保存</button></div>
      <div class="divider"></div>
      <div class="flex between"><div><b>重置演示数据</b><div class="cell-sub">清除本地保存的账号 / 配置改动，恢复初始演示数据</div></div><button class="btn btn-danger btn-sm" onclick="App.resetData()">${svg('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>')}重置</button></div>
    </div></div>`;
  },
  set_security(){
    return `
    <div class="card set-form" style="margin-bottom:16px">
      <div class="card-head"><h3>修改密码</h3><div class="spacer"></div><span class="cell-sub">当前账号：ops@admarq.com</span></div>
      <div class="card-pad">
        <div class="field"><label>当前密码</label><input class="input" id="pw-old" type="password" placeholder="输入当前登录密码"></div>
        <div class="field"><label>新密码</label><input class="input" id="pw-new" type="password" placeholder="至少 8 位，含数字、大小写字母和特殊符号"></div>
        <div class="field"><label>确认新密码</label><input class="input" id="pw-confirm" type="password" placeholder="再次输入新密码"></div>
        <div class="cell-sub" style="margin-bottom:14px">密码须至少 8 位，并同时包含数字、小写字母、大写字母和特殊符号</div>
        <div class="flex"><div class="spacer"></div><button class="btn btn-primary" onclick="App.submitChangePwd()">${svg(I.check)}确认修改</button></div>
      </div>
    </div>`;
  },
  submitChangePwd(){
    const oldPw = document.getElementById('pw-old').value;
    const newPw = document.getElementById('pw-new').value;
    const confirm = document.getElementById('pw-confirm').value;
    if(!oldPw){ this.toast('请输入当前密码','warn'); return; }
    if(newPw.length < 8){ this.toast('新密码至少 8 位','warn'); return; }
    if(!/[0-9]/.test(newPw)){ this.toast('新密码须包含数字','warn'); return; }
    if(!/[a-z]/.test(newPw)){ this.toast('新密码须包含小写字母','warn'); return; }
    if(!/[A-Z]/.test(newPw)){ this.toast('新密码须包含大写字母','warn'); return; }
    if(!/[\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]/.test(newPw)){ this.toast('新密码须包含特殊符号','warn'); return; }
    if(newPw !== confirm){ this.toast('两次输入的新密码不一致','warn'); return; }
    document.getElementById('pw-old').value = '';
    document.getElementById('pw-new').value = '';
    document.getElementById('pw-confirm').value = '';
    this.toast('密码已修改成功');
  },
  set_log(){
    return `<div class="card"><div class="card-head"><h3>操作日志</h3><span class="badge gray">${DB.logs.length} 条</span></div>
      <div class="table-wrap"><table><thead><tr><th>时间</th><th>操作人</th><th>动作</th><th>对象</th><th>IP</th></tr></thead>
      <tbody>${DB.logs.map(l=>`<tr><td class="cell-sub">${l.time}</td><td class="mono">${l.actor}</td><td><span class="badge blue">${l.action}</span></td><td>${l.target}</td><td class="cell-sub mono">${l.ip}</td></tr>`).join('')}</tbody></table></div></div>`;
  },

  /* ---------- 设置：新增 / 操作流程 ---------- */
  addStaff(){
    this.staffWiz={step:1,name:'',email:'',telegram:'',role:DB.staffRoles[0]?.name||'',user:'',pwd:this.genPwd(),sendMail:true};
    this.renderStaffWiz();
  },
  staffEsc(value){ return String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); },
  staffUserSuggestion(){
    const w=this.staffWiz||{};
    const emailBase=(w.email||'').split('@')[0].toLowerCase().replace(/[^a-z0-9._-]/g,'');
    const nameBase=(w.name||'').toLowerCase().replace(/[^a-z0-9]/g,'');
    return `${emailBase||nameBase||'ops.user'}.ops`;
  },
  staffWizBody(){
    const w=this.staffWiz, esc=v=>this.staffEsc(v);
    if(w.step===1) return `<div class="form-section">
      <div class="doc-note" style="margin-bottom:2px">填写运营成员的基本资料并分配系统角色。</div>
      <div class="field"><label>用户名 <span class="req">*</span></label><input class="input" id="st-name" placeholder="如：Amy Chen" value="${esc(w.name)}"></div>
      <div class="field"><label>邮箱 <span class="req">*</span></label><input class="input" id="st-email" placeholder="name@54ads.com" value="${esc(w.email)}"></div>
      <div class="field"><label>Telegram 账号</label><input class="input" id="st-telegram" placeholder="如：@username" value="${esc(w.telegram)}"></div>
      <div class="field"><label>角色 <span class="req">*</span></label><select class="select" id="st-role">${DB.staffRoles.map(r=>`<option ${w.role===r.name?'selected':''}>${r.name}</option>`).join('')}</select></div>
    </div>`;
    if(w.step===2) return `<div class="form-section">
      <div class="doc-note" style="margin-bottom:2px">系统已生成管理员登录信息。请确认账号和临时密码，成员首次登录后应及时修改密码。</div>
      <div class="field"><label>登录账号 <span class="req">*</span></label><div class="input-row"><input class="input mono" id="st-user" value="${esc(w.user||this.staffUserSuggestion())}"><button class="btn btn-subtle" onclick="App.regenStaffUser()">重新生成</button></div></div>
      <div class="field"><label>临时密码 <span class="req">*</span></label><div class="input-row"><input class="input mono" id="st-pwd" value="${esc(w.pwd)}" readonly><button class="btn btn-subtle" onclick="App.copy(document.getElementById('st-pwd').value,this)">${svg(I.copy)}复制</button><button class="btn btn-subtle" onclick="App.regenStaffPwd()">重新生成</button></div></div>
      <div class="switch-row"><div><b>发送开通邮件</b><div class="cell-sub">账号与登录提示将发送至 ${esc(w.email)}</div></div><label class="switch"><input type="checkbox" id="st-mail" ${w.sendMail?'checked':''}><span></span></label></div>
      <div class="cell-sub">邮件不会展示永久密码，仅发送本次生成的临时登录信息和安全提醒。</div>
    </div>`;
    return `<div class="form-section">
      <div style="display:flex;gap:14px;padding:16px;border:1px solid rgba(217,154,0,.28);border-radius:12px;background:rgba(217,154,0,.08)">
        <span style="width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:rgba(217,154,0,.14);color:var(--warning)">${svg(I.alert)}</span>
        <div><b style="display:block;margin-bottom:6px">请确认开通信息</b><div class="cell-sub" style="line-height:1.7">确认后将立即创建运营成员账号并授予对应角色权限。请核对邮箱和权限配置，避免账号信息发送给错误人员。</div></div>
      </div>
      <div class="card" style="box-shadow:none"><div class="card-pad">
        <div class="kv-row"><span class="kv-k">用户名</span><span class="kv-v">${esc(w.name)}</span></div>
        <div class="kv-row"><span class="kv-k">联系邮箱</span><span class="kv-v">${esc(w.email)}</span></div>
        <div class="kv-row"><span class="kv-k">Telegram 账号</span><span class="kv-v">${esc(w.telegram||'—')}</span></div>
        <div class="kv-row"><span class="kv-k">分配角色</span><span class="kv-v"><span class="badge blue">${esc(w.role)}</span></span></div>
        <div class="kv-row"><span class="kv-k">登录账号</span><span class="kv-v mono">${esc(w.user)}</span></div>
        <div class="kv-row"><span class="kv-k">临时密码</span><span class="kv-v mono">${esc(w.pwd)}</span></div>
        <div class="kv-row"><span class="kv-k">开通邮件</span><span class="kv-v">${w.sendMail?'开通后发送':'不发送'}</span></div>
      </div></div>
    </div>`;
  },
  renderStaffWiz(){
    const w=this.staffWiz, steps=['基本信息','管理员信息','开通确认'];
    this.modal(`
      <div class="modal-head"><div><h3>添加运营成员</h3><p>第 ${w.step} / 3 步 · ${steps[w.step-1]}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="steps" style="padding:0 24px;margin:18px 0 4px">${steps.map((label,i)=>{const n=i+1;return `<div class="step ${n<w.step?'done':''} ${n===w.step?'active':''}"><span class="s-num">${n<w.step?svg(I.check,2.4):n}</span><span class="s-label">${label}</span>${n<3?'<span class="s-line"></span>':''}</div>`;}).join('')}</div>
      <div class="modal-body">${this.staffWizBody()}</div>
      <div class="modal-foot">
        ${w.step===1?'<button class="btn btn-ghost" onclick="App.closeModal()">取消</button>':'<button class="btn btn-ghost" onclick="App.staffWizNav(-1)">上一步</button>'}
        <div class="spacer"></div>
        ${w.step<3?`<button class="btn btn-primary" onclick="App.staffWizNav(1)">下一步 ${svg(I.arrowRight)}</button>`:`<button class="btn btn-primary" onclick="App.saveStaff()">${svg(I.check)}确认开通</button>`}
      </div>`, true);
  },
  readStaffWizStep(){
    const w=this.staffWiz;
    if(w.step===1){
      w.name=(document.getElementById('st-name')?.value||'').trim();
      w.email=(document.getElementById('st-email')?.value||'').trim();
      w.telegram=(document.getElementById('st-telegram')?.value||'').trim();
      w.role=(document.getElementById('st-role')?.value||'').trim();
    } else if(w.step===2){
      w.user=(document.getElementById('st-user')?.value||'').trim();
      w.pwd=(document.getElementById('st-pwd')?.value||'').trim();
      w.sendMail=!!document.getElementById('st-mail')?.checked;
    }
  },
  validateStaffWizStep(){
    const w=this.staffWiz;
    if(w.step===1){
      if(!w.name||!w.email||!w.role){ this.toast('请填写用户名、邮箱并选择角色','warn'); return false; }
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(w.email)){ this.toast('邮箱格式不正确','warn'); return false; }
    }
    if(w.step===2){
      if(!w.user||!w.pwd){ this.toast('请生成登录账号和临时密码','warn'); return false; }
      if(DB.staff.some(s=>s.user===w.user)){ this.toast('该登录账号已存在','warn'); return false; }
      if(w.pwd.length<8){ this.toast('临时密码至少需要 8 位','warn'); return false; }
    }
    return true;
  },
  staffWizNav(direction){
    this.readStaffWizStep();
    if(direction>0 && !this.validateStaffWizStep()) return;
    if(this.staffWiz.step===1 && direction>0 && !this.staffWiz.user) this.staffWiz.user=this.staffUserSuggestion();
    this.staffWiz.step=Math.max(1,Math.min(3,this.staffWiz.step+direction));
    this.renderStaffWiz();
  },
  regenStaffUser(){
    this.staffWiz.user=this.staffUserSuggestion();
    const input=document.getElementById('st-user'); if(input) input.value=this.staffWiz.user;
  },
  regenStaffPwd(){
    this.staffWiz.pwd=this.genPwd();
    const input=document.getElementById('st-pwd'); if(input) input.value=this.staffWiz.pwd;
  },
  saveStaff(){
    const w=this.staffWiz;
    if(!w || w.step!==3) return;
    if(DB.staff.some(s=>s.user===w.user)){ this.toast('该登录账号已存在','warn'); return; }
    DB.staff.unshift({user:w.user,name:w.name,role:w.role,email:w.email,telegram:w.telegram,status:'active',login:'—',mailSent:w.sendMail,tempPwd:w.pwd});
    DB.logs.unshift({time:'2026-07-15 10:35',actor:'victor',action:'添加成员',target:`${w.name} · ${w.role}`,ip:'203.0.113.5'});
    this.save(); this.closeModal(); this.toast(w.sendMail?'成员已开通，登录信息邮件已发送':'成员已开通'); this.go('settings');
  },
  toggleStaff(user){ const s=DB.staff.find(x=>x.user===user); if(!s) return; s.status=s.status==='active'?'paused':'active'; this.save(); this.toast(s.status==='active'?'成员已启用':'成员已暂停',s.status==='active'?'ok':'warn'); this.go('settings'); },
  editStaff(user){
    const s=DB.staff.find(x=>x.user===user); if(!s) return;
    const esc=v=>this.staffEsc(v||'');
    this.modal(`
      <div class="modal-head"><div><h3>编辑成员</h3><p>${esc(s.user)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="form-section">
        <div class="field"><label>用户名 <span class="req">*</span></label><input class="input" id="edit-staff-name" value="${esc(s.name)}"></div>
        <div class="field"><label>邮箱 <span class="req">*</span></label><input class="input" id="edit-staff-email" type="email" value="${esc(s.email)}"></div>
        <div class="field"><label>Telegram 账号</label><input class="input" id="edit-staff-telegram" value="${esc(s.telegram)}" placeholder="如：@username"></div>
        <div class="field"><label>角色 <span class="req">*</span></label><select class="select" id="edit-staff-role">${DB.staffRoles.map(r=>`<option ${s.role===r.name?'selected':''}>${esc(r.name)}</option>`).join('')}</select></div>
      </div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><div class="spacer"></div><button class="btn btn-primary" onclick="App.saveEditedStaff('${s.user}')">${svg(I.check)}保存</button></div>`);
  },
  saveEditedStaff(user){
    const s=DB.staff.find(x=>x.user===user); if(!s) return;
    const name=(document.getElementById('edit-staff-name')?.value||'').trim();
    const email=(document.getElementById('edit-staff-email')?.value||'').trim();
    const telegram=(document.getElementById('edit-staff-telegram')?.value||'').trim();
    const role=document.getElementById('edit-staff-role')?.value||'';
    if(!name){ this.toast('请填写用户名','warn'); return; }
    if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ this.toast('请填写有效邮箱','warn'); return; }
    if(!role){ this.toast('请选择角色','warn'); return; }
    Object.assign(s,{name,email,telegram,role});
    DB.logs.unshift({time:'2026-07-15 11:10',actor:'victor',action:'编辑成员',target:`${name} · ${role}`,ip:'203.0.113.5'});
    this.save(); this.closeModal(); this.toast('成员信息已更新'); this.go('settings');
  },
  addRole(){
    this.modal(`
      <div class="modal-head"><div><h3>新建角色</h3><p>勾选该角色可访问的模块</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="form-section">
        <div class="field"><label>角色名称 *</label><input class="input" id="rl-name" placeholder="如：商务经理"></div>
        <div class="field"><label>角色说明</label><input class="input" id="rl-desc" placeholder="一句话描述职责"></div>
        <div class="field"><label>可访问模块</label>
          <div class="perm-grid">${this.PERM_MODS.map(m=>`<label class="check-pill"><input type="checkbox" class="rl-perm" value="${m}"><span>${m}</span></label>`).join('')}</div>
        </div>
      </div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><div class="spacer"></div><button class="btn btn-primary" onclick="App.saveRole()">${svg(I.check)}创建角色</button></div>`);
  },
  saveRole(){
    const name=(document.getElementById('rl-name')?.value||'').trim();
    const desc=(document.getElementById('rl-desc')?.value||'').trim()||'自定义角色';
    const perms=[...document.querySelectorAll('.rl-perm:checked')].map(c=>c.value);
    if(!name){ this.toast('请填写角色名称','warn'); return; }
    if(DB.staffRoles.some(r=>r.name===name)){ this.toast('该角色已存在','warn'); return; }
    if(!perms.length){ this.toast('请至少勾选一个模块','warn'); return; }
    DB.staffRoles.push({id:'r'+Date.now(),name,desc,perms});
    DB.logs.unshift({time:'2026-06-29 10:36',actor:'victor',action:'新建角色',target:name,ip:'203.0.113.5'});
    this.save(); this.closeModal(); this.toast('角色已创建'); this.go('settings');
  },
  saveParams(){
    const g=id=>document.getElementById(id)?.value;
    Object.assign(DB.config,{ platformFee:+g('cfg-share')||DB.config.platformFee, dspMinRecharge:+g('cfg-minr')||0, currency:g('cfg-cur') });
    this.save(); this.toast('结算参数已保存');
  },
  // ====== 收入分成规则管理 ======
  syncTenantCommissionRule(tenant){
    if(!tenant||tenant.type!=='dsp')return;
    let existing=null;
    const next=[];
    (DB.shareRules||[]).forEach(rule=>{
      if(rule.kind!=='salesCommission'){next.push(rule);return;}
      const targets=Array.isArray(rule.targets)?rule.targets.slice():(rule.target?[rule.target]:[]);
      if(!targets.includes(tenant.id)||targets.includes('ALL')){next.push({...rule,targets});return;}
      if(targets.length===1&&!existing)existing=rule;
      const remaining=targets.filter(id=>id!==tenant.id);
      if(remaining.length)next.push({...rule,targets:remaining,target:remaining.length===1&&remaining[0]!=='ALL'?remaining[0]:''});
    });
    const rate=Number(tenant.commissionRate||0);
    if(tenant.customerType==='agency'&&rate>0){
      next.unshift({...existing,id:existing?.id||`SR-COM-${tenant.id}`,dim:'adv',kind:'salesCommission',target:tenant.id,targets:[tenant.id],pct:rate,sales:tenant.sales||'',note:'代理公司销售分佣'});
    }
    DB.shareRules=next;
  },
  syncAdvertisersFromCommissionRules(previousRules){
    const priorTargets=new Set((previousRules||[]).filter(r=>r.kind==='salesCommission').flatMap(r=>Array.isArray(r.targets)?r.targets:(r.target?[r.target]:[])).filter(id=>id!=='ALL'));
    const rules=(DB.shareRules||[]).filter(r=>r.kind==='salesCommission');
    (DB.tenants||[]).filter(t=>t.type==='dsp'&&t.customerType==='agency').forEach(t=>{
      const rule=rules.find(r=>{const targets=Array.isArray(r.targets)?r.targets:(r.target?[r.target]:[]);return targets.includes(t.id)||targets.includes('ALL');});
      if(rule)t.commissionRate=Number(rule.pct||0);
      else if(priorTargets.has(t.id))t.commissionRate=0;
    });
  },
  renderShareRules(){
    const tb=document.getElementById('shareRuleBody'); if(!tb) return;
    const rules=this._shareDraft || DB.shareRules;
    tb.innerHTML = rules.map((r,i)=>{
      r.dim='adv';
      r.targets=Array.isArray(r.targets)?r.targets:[];
      const meta=this.shareDimensionMeta(r.dim);
      return `<tr>
        <td><span class="badge amber">代理公司</span></td>
        <td style="min-width:280px">
          <details class="ms share-target-ms" id="shareTargetMs-${i}">
            <summary class="ms-trigger"><span id="shareTargetLabel-${i}">${this.shareTargetLabel(r.targets,r.dim)}</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
            <div class="ms-panel">
              <label class="ms-opt" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" ${r.targets.includes('ALL')?'checked':''} onchange="App.toggleShareTargetAll(${i},this.checked)"> 全部${meta.label}</label>
              <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="shareTargetSearch-${i}" placeholder="搜索${meta.label}名称 / ID" oninput="App.filterShareTargetOptions(${i})" onclick="event.stopPropagation()"></div>
              <div id="shareTargetList-${i}">${this.shareTargetOptions(i)}</div>
            </div>
          </details>
        </td>
        <td class="num"><input class="input input-sm share-rule-pct" style="min-width:70px" type="number" value="${r.pct}" min="0" max="100" onchange="App._shareDraft[${i}].pct=+this.value"></td>
        <td class="act"><button class="icon-btn btn-sm" style="margin-left:auto" title="删除规则" onclick="App.delShareRule(${i})">${svg(I.trash)}</button></td>
      </tr>`;
    }).join('');
  },
  shareDimensionMeta(dim){
    return {label:'代理公司',type:'dsp'};
  },
  changeShareRuleDim(index,dim){
    const rule=this._shareDraft?.[index]; if(!rule) return;
    rule.dim='adv';
    rule.targets=['ALL'];
    rule.target='';
    this.renderShareRules();
  },
  shareTargetLabel(targets,dim){
    const meta=this.shareDimensionMeta(dim);
    if((targets||[]).includes('ALL')) return `全部${meta.label}`;
    if(!(targets||[]).length) return `请选择${meta.label}`;
    return targets.map(id=>{ const a=DB.tenants.find(t=>t.type===meta.type&&t.id===id); return a?a.org:id; }).join('、');
  },
  shareTargetOptions(index, kw){
    kw=(kw||'').trim().toLowerCase();
    const rule=this._shareDraft?.[index]||{};
    const selected=rule.targets||[];
    const meta=this.shareDimensionMeta(rule.dim);
    const list=DB.tenants.filter(t=>t.type===meta.type&&t.customerType==='agency').filter(t=>!kw||[t.org,t.id,t.user,t.email].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(t=>`<label class="ms-opt"><input type="checkbox" value="${t.id}" ${selected.includes(t.id)?'checked':''} onchange="App.toggleShareTarget(${index},'${t.id}',this.checked)"> ${t.org}<span class="cell-sub" style="margin-left:6px">${t.id}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配${meta.label}</span></div>`;
  },
  filterShareTargetOptions(index){
    const input=document.getElementById(`shareTargetSearch-${index}`);
    const list=document.getElementById(`shareTargetList-${index}`);
    if(list) list.innerHTML=this.shareTargetOptions(index,input?input.value:'');
  },
  toggleShareTargetAll(index,on){
    const rule=this._shareDraft?.[index]; if(!rule) return;
    rule.targets=on?['ALL']:[];
    this.renderShareTargetSelection(index);
  },
  toggleShareTarget(index,id,on){
    const rule=this._shareDraft?.[index]; if(!rule) return;
    const selected=new Set((rule.targets||[]).filter(target=>target!=='ALL'));
    if(on) selected.add(id); else selected.delete(id);
    rule.targets=[...selected];
    this.renderShareTargetSelection(index);
  },
  renderShareTargetSelection(index){
    const rule=this._shareDraft?.[index]; if(!rule) return;
    const label=document.getElementById(`shareTargetLabel-${index}`);
    if(label) label.textContent=this.shareTargetLabel(rule.targets,rule.dim);
    this.filterShareTargetOptions(index);
    const all=document.querySelector(`#shareTargetMs-${index} .ms-panel > .ms-opt input`);
    if(all) all.checked=rule.targets.includes('ALL');
  },
  addShareRule(){
    this._shareDraft = this._shareDraft || DB.shareRules.filter(r=>r.dim!=='pub').map(r=>({...r,dim:'adv',targets:Array.isArray(r.targets)?r.targets.slice():(r.target?[r.target]:['ALL'])}));
    this._shareDraft.unshift({ id:'SR-COM-'+Date.now(), dim:'adv', kind:'salesCommission', target:'', targets:[], pct:5, note:'代理公司销售分佣' });
    this.renderShareRules();
  },
  delShareRule(i){
    this._shareDraft = this._shareDraft || DB.shareRules.filter(r=>r.dim!=='pub').map(r=>({...r,dim:'adv',targets:Array.isArray(r.targets)?r.targets.slice():(r.target?[r.target]:['ALL'])}));
    this._shareDraft.splice(i,1);
    this.renderShareRules();
    this.toast('规则已移除，保存后将同步更新广告主资料');
  },
  saveShareRules(){
    const fee=document.getElementById('cfg-share');
    const pctInputs=[...document.querySelectorAll('#shareRuleBody .share-rule-pct')];
    const pending={
      platformFee:Number(fee?.value),
      rules:(this._shareDraft||DB.shareRules).map((r,i)=>{
        const targets=Array.isArray(r.targets)?r.targets.slice():(r.target?[r.target]:['ALL']);
        return {...r,dim:'adv',kind:'salesCommission',targets,target:targets.length===1&&targets[0]!=='ALL'?targets[0]:'',pct:pctInputs[i]?Number(pctInputs[i].value):Number(r.pct)};
      })
    };
    const nums=[pending.platformFee,...pending.rules.map(r=>r.pct)];
    if(nums.some(n=>!Number.isFinite(n)||n<0||n>100)){ this.toast('分成比例须填写 0–100 之间的数值','warn'); return; }
    if(pending.rules.some(r=>!r.targets.length)){ this.toast('请为每条自定义规则至少选择一个对象','warn'); return; }
    const currentNumeric={platformFee:pending.platformFee,rulePcts:pending.rules.map(r=>r.pct)};
    const baseline=this._shareBaselineNumeric || {platformFee:DB.config.platformFee,rulePcts:DB.shareRules.filter(r=>r.dim!=='pub').map(r=>Number(r.pct))};
    const numericChanged=JSON.stringify(currentNumeric)!==JSON.stringify(baseline);
    this._pendingShareSettings=pending;
    if(!numericChanged){ this.confirmSaveShareRules(false); return; }
    const changes=[];
    if(currentNumeric.platformFee!==baseline.platformFee) changes.push(`dsp 默认分成：${baseline.platformFee}% → ${currentNumeric.platformFee}%`);
    this.modal(`
      <div class="modal-head"><div><h3 style="color:var(--negative)">确认修改结算与分佣规则？</h3><p>比例变更二次确认</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div style="display:flex;gap:14px;padding:15px;border:1px solid rgba(224,88,75,.28);border-radius:12px;background:rgba(224,88,75,.08);margin-bottom:14px">
          <span style="width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:rgba(224,88,75,.14);color:var(--negative)">${svg(I.alert)}</span>
          <div><b style="display:block;margin-bottom:7px">这是重要结算配置，请再次确认</b><div class="cell-sub" style="line-height:1.75">保存后，代理公司的销售分佣比例将同步回写到广告主账号资料。请确认比例已经过审批。</div></div>
        </div>
        ${changes.length?`<div class="card card-pad">${changes.map(item=>`<div class="flex" style="gap:8px;padding:7px 0"><span class="dot-status red"></span><span class="cell-main">${item}</span></div>`).join('')}</div>`:''}
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.confirmSaveShareRules(true)">${svg(I.check)}确认保存分成规则</button></div>`);
  },
  confirmSaveShareRules(fromConfirmation){
    const pending=this._pendingShareSettings; if(!pending) return;
    const previousRules=(DB.shareRules||[]).map(r=>({...r,targets:Array.isArray(r.targets)?r.targets.slice():[]}));
    DB.config.platformFee=pending.platformFee;
    DB.shareRules=pending.rules.map(r=>({...r,targets:r.targets.slice()}));
    this.syncAdvertisersFromCommissionRules(previousRules);
    this._shareDraft=DB.shareRules.map(r=>({...r,targets:r.targets.slice()}));
    this._shareBaselineNumeric={platformFee:pending.platformFee,rulePcts:pending.rules.map(r=>Number(r.pct))};
    this._pendingShareSettings=null;
    DB.logs.unshift({time:'2026-07-14 10:00',actor:'victor',action:'修改收入分成',target:`DSP ${pending.platformFee}%`,ip:'203.0.113.5'});
    this.save();
    if(fromConfirmation) this.closeModal();
    this.toast('分成规则已保存');
  },
  saveBrand(){
    const g=id=>document.getElementById(id);
    if(g('bd-company')) DB.profile.company=(g('bd-company').value||'').trim()||DB.profile.company;
    if(g('bd-lang')) DB.profile.lang=g('bd-lang').value;
    if(g('bd-entity')) DB.profile.entity=g('bd-entity').value.trim();
    if(g('bd-supmail')) DB.profile.supportEmail=g('bd-supmail').value.trim();
    if(window.Branding) Branding.apply(DB.profile);
    this.save(); this.toast('基本信息已保存');
  },
  uploadLogo(input){
    const f=input.files&&input.files[0]; if(!f) return;
    if(f.size>1024*1024){ this.toast('图片需小于 1MB','warn'); return; }
    const r=new FileReader();
    r.onload=e=>{ DB.profile.logo=e.target.result; if(window.Branding) Branding.apply(DB.profile); const prev=document.getElementById('bd-logoPrev'); if(prev) prev.innerHTML=`<img src="${DB.profile.logo}" alt="logo">`; this.save(); this.toast('Logo 已更新'); };
    r.readAsDataURL(f);
  },
  removeLogo(){ DB.profile.logo=''; if(window.Branding) Branding.apply(DB.profile); const prev=document.getElementById('bd-logoPrev'); if(prev) prev.innerHTML='54'; this.save(); this.toast('Logo 已移除'); },
  applyAccent(c,el){ DB.profile.accent=c; document.body.style.setProperty('--accent',c); if(window.Branding) Branding.apply(DB.profile); this.save(); if(el){ el.parentElement.querySelectorAll('.skin-dot').forEach(d=>d.classList.remove('sel')); el.classList.add('sel'); } this.toast('主题色已更新'); },

  /* =================================================================
     ↓↓↓ 由 SSP「广告中心 / 财务管理」迁移的视图与逻辑 ↓↓↓
     ================================================================= */
  zoneStatusBadge(s){
    const map = {active:['green','投放中'], paused:['gray','已暂停'], disabled:['gray','已禁用'], review:['amber','审核中'], rejected:['red','审核驳回']};
    const [cls,txt] = map[s]||['gray','已暂停'];
    return `<span class="badge ${cls}"><span class="dot-status ${cls}"></span>${txt}</span>`;
  },
  /* ====== 广告管理（广告计划列表） ====== */
  view_ads(){
    return `
    <div class="page-head">
      <div><h1>广告管理</h1><p>广告计划与创意管理 · ${DB.campaigns.length} 个计划</p></div>
      <div class="spacer"></div>
      <button class="btn btn-primary" onclick="App.go('newplan')">${svg(I.plus)}新建广告计划</button>
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="planFilter">
          ${[['','全部'],['active','投放中'],['paused','已暂停']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterPlan(this,'${t[0]}')">${t[1]}</button>`).join('')}
        </div>
        <input class="input" id="planAdv" list="planAdvList" style="width:220px;margin-left:12px" placeholder="全部广告主（可搜索）" oninput="App.filterPlanBy('adv',this.value)">
        <datalist id="planAdvList">${[...new Set(DB.campaigns.map(c=>c.advertiser))].map(a=>`<option value="${a}"></option>`).join('')}</datalist>
        <select class="select" id="planInv" style="width:120px;margin-left:8px" onchange="App.filterPlanBy('inv',this.value)">
          ${[['','全部流量'],['web','网站'],['app','App'],['h5','H5']].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}
        </select>
        <div class="spacer"></div>
        <input class="input" id="planSearch" style="width:200px" placeholder="搜索计划名称 / ID" oninput="App.filterPlanBy('kw',this.value)">
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>广告计划</th><th>流量类型</th><th>状态</th><th class="num">创意数</th><th class="num">展示</th><th class="num">点击</th><th class="num">CTR</th><th class="num">CPC</th><th class="num">CPM</th><th class="num">花费</th><th class="act">操作</th></tr></thead>
        <tbody id="planBody"></tbody>
      </table></div>
      <div id="planPager"></div>
    </div>`;
  },
  after_ads(){ this.pages.plan=1; this.planFilter=''; this.planF={adv:'',inv:'',kw:''}; this.renderPlans(''); },
  filterPlan(btn, f){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); this.pages.plan=1; this.renderPlans(f);
  },
  filterPlanBy(key, val){ this.planF = this.planF||{adv:'',inv:'',kw:''}; this.planF[key]=val; this.pages.plan=1; this.renderPlans(); },
  renderPlans(f){
    if(f!==undefined) this.planFilter = f;
    f = this.planFilter || '';
    const P = this.planF || {adv:'',inv:'',kw:''};
    const kw = (P.kw||'').trim().toLowerCase();
    const adv = (P.adv||'').trim().toLowerCase();
    const all = DB.campaigns
      .filter(c=>!f || c.status===f)
      .filter(c=>!adv || c.advertiser.toLowerCase().includes(adv))
      .filter(c=>!P.inv || (c.inv||[]).includes(P.inv))
      .filter(c=>!kw || c.name.toLowerCase().includes(kw) || c.id.toLowerCase().includes(kw));
    const list = this.pageSlice(all, 'plan');
    document.getElementById('planBody').innerHTML = list.map(cp=>{
      const creatives = DB.ads.filter(a=>a.campaignId===cp.id);
      const imps = cp.imps || creatives.reduce((s,a)=>s+a.imps,0);
      const clks = cp.clicks || creatives.reduce((s,a)=>s+a.clicks,0);
      const ctr = imps ? (clks/imps*100).toFixed(2)+'%' : '—';
      const cpc = clks ? fmtMoney((cp.spend||0)/clks) : '—';
      const cpm = imps ? fmtMoney((cp.spend||0)/imps*1000) : '—';
      const inv = (cp.inv||['web']).map(t=>`<span class="badge" style="color:${INV[t].color};background:${INV[t].bg};border-color:transparent;padding:2px 7px">${INV[t].name}</span>`).join('');
      return `<tr>
        <td><div class="cell-main" style="cursor:pointer;color:var(--accent)" onclick="App.openPlan('${cp.id}')">${cp.name}</div><div class="cell-sub">${cp.id}</div></td>
        <td><div class="chips" style="gap:5px">${inv}</div></td>
        <td>${this.zoneStatusBadge(cp.status)}</td>
        <td class="num">${creatives.length}</td>
        <td class="num">${fmtK(imps)}</td>
        <td class="num">${fmtK(clks)}</td>
        <td class="num">${ctr}</td>
        <td class="num">${cpc}</td>
        <td class="num">${cpm}</td>
        <td class="num cell-main">${fmtMoney(cp.spend||0)}</td>
        <td class="act"><div class="t-actions">
          <button class="btn btn-ghost btn-sm" onclick="App.togglePlan('${cp.id}',event)">${svg(cp.status==='active'?I.pause:I.play)}${cp.status==='active'?'暂停':'启用'}</button>
        </div></td>
      </tr>`;
    }).join('') || `<tr><td colspan="11"><div class="empty">${svg(I.banner)}<div>暂无广告计划</div></div></td></tr>`;
    document.getElementById('planPager').innerHTML = this.pagerHTML('plan', all.length);
  },
  openPlan(id){ this.curCampaign = id; this.go('adplan'); },
  togglePlan(id, e){
    if(e) e.stopPropagation();
    const cp = DB.campaigns.find(x=>x.id===id); if(!cp) return;
    cp.status = cp.status==='active'?'paused':'active';
    this.save(); this.renderPlans(this.planFilter||'');
    this.toast(cp.status==='active'?'广告计划已开始':'广告计划已暂停');
  },
  /* ====== 广告计划详情（广告创意列表） ====== */
  view_adplan(){
    const cp = DB.campaigns.find(c=>c.id===this.curCampaign)||{name:'—',advertiser:'—'};
    return `
    <div class="page-head">
      <div><h1>${cp.name}</h1><p>${cp.id} · 广告主：${cp.advertiser} · 广告创意列表</p></div>
      <div class="spacer"></div>
      <button class="btn btn-ghost" onclick="App.go('ads')">← 返回计划列表</button>
      <button class="btn btn-primary" onclick="App.openNewAd()">${svg(I.plus)}新建广告创意</button>
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="adFilter">
          ${[['','全部'],['active','投放中'],['review','审核中'],['paused','已暂停'],['rejected','审核驳回']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterAd(this,'${t[0]}')">${t[1]}</button>`).join('')}
        </div>
        <select class="select" id="adFmt" style="width:170px;margin-left:12px" onchange="App.filterAdBy('fmt',this.value)">
          <option value="">全部投放类型</option>${[...new Set(DB.ads.filter(a=>a.campaignId===this.curCampaign).map(a=>a.fmt))].map(f=>`<option value="${f}">${(FMT[f]||{name:f}).name}</option>`).join('')}
        </select>
        <div class="spacer"></div>
        <input class="input" id="adSearch" style="width:200px" placeholder="搜索创意名称 / ID" oninput="App.filterAdBy('kw',this.value)">
      </div>
      <div class="table-wrap"><table class="roomy">
        <thead><tr><th>广告创意</th><th>素材类型</th><th>状态</th><th class="num">展示</th><th class="num">点击</th><th class="num">CTR</th><th>投放类型</th><th class="num">花费</th><th>尺寸</th><th>创建时间</th><th class="act">操作</th></tr></thead>
        <tbody id="adBody"></tbody>
      </table></div>
      <div id="adsPager"></div>
    </div>`;
  },
  after_adplan(){ this.pages.ads=1; this.adFilter=''; this.adF={fmt:'',kw:''}; this.renderAds(''); },
  filterAd(btn, f){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); this.pages.ads=1; this.renderAds(f);
  },
  filterAdBy(key, val){ this.adF = this.adF||{fmt:'',kw:''}; this.adF[key]=val; this.pages.ads=1; this.renderAds(); },
  renderAds(f){
    if(f!==undefined) this.adFilter = f;
    f = this.adFilter || '';
    const A = this.adF || {fmt:'',kw:''};
    const kw = (A.kw||'').trim().toLowerCase();
    const base = this.curCampaign ? DB.ads.filter(a=>a.campaignId===this.curCampaign) : DB.ads;
    const all = base
      .filter(a=>!f || a.status===f)
      .filter(a=>!A.fmt || a.fmt===A.fmt)
      .filter(a=>!kw || a.name.toLowerCase().includes(kw) || a.id.toLowerCase().includes(kw));
    const list = this.pageSlice(all, 'ads');
    document.getElementById('adBody').innerHTML = list.map(a=>{
      const F = FMT[a.fmt] || FMT.banner;
      const K = {image:'图片',video:'视频',html5:'HTML5'}[a.kind] || '图片';
      const ctr = a.imps ? (a.clicks/a.imps*100).toFixed(2)+'%' : '—';
      const bidType = a.model || 'CPM';
      const spend = a.imps ? fmtMoney(a.imps/1000*(a.bid||1.8)) : '$0.00';
      return `<tr>
        <td><div class="cell-flex"><span class="row-ico" style="color:${F.color}">${svg(F.ico)}</span><div><div class="cell-main"><a href="javascript:void(0)" onclick="${a.status==='rejected'?`App.openRejectedAdEdit('${a.id}')`:'App.openNewAd()'}" style="color:var(--primary);text-decoration:none;cursor:pointer">${a.name}</a></div><div class="cell-sub">${a.id}</div></div></div></td>
        <td class="cell-sub">${K}</td>
        <td>${this.zoneStatusBadge(a.status)}</td>
        <td class="num">${fmtK(a.imps)}</td>
        <td class="num">${fmtK(a.clicks)}</td>
        <td class="num">${ctr}</td>
        <td><span class="badge gray">${bidType}</span></td>
        <td class="num cell-main">${spend}</td>
        <td class="mono cell-sub">${a.size||'—'}</td>
        <td class="mono cell-sub">${a.created||'—'}</td>
        <td class="act"><div class="t-actions">
          ${a.status==='rejected' ? `<button class="btn btn-ghost btn-sm" onclick="App.openRejectedAdEdit('${a.id}')">${svg(I.edit)}再次编辑</button>` : `
            <button class="btn btn-ghost btn-sm" onclick="App.toggleAd('${a.id}',this)">${svg(a.status==='active'?I.pause:I.play)}${a.status==='active'?'暂停':'启用'}</button>
            <button class="btn btn-ghost btn-sm" onclick="App.openNewAd()">${svg(I.edit)}编辑</button>`}
        </div></td>
      </tr>`;
    }).join('') || `<tr><td colspan="11"><div class="empty">${svg(I.banner)}<div>该计划暂无广告创意</div></div></td></tr>`;
    document.getElementById('adsPager').innerHTML = this.pagerHTML('ads', all.length);
  },
  toggleAd(id){
    const a = DB.ads.find(x=>x.id===id); if(!a) return;
    if(a.status==='review'){ this.toast('审核中的创意暂不可操作','info'); return; }
    if(a.status==='rejected'){ this.toast('请编辑创意后重新提交审核','warn'); return; }
    a.status = a.status==='active'?'paused':'active';
    this.save(); this.renderAds(this.adFilter||'');
    this.toast(a.status==='active'?'广告创意已启用':'广告创意已暂停');
  },
  openNewAd(){ this.editRejectedAdId=null; this.go('newad'); },
  openRejectedAdEdit(id){
    const ad=DB.ads.find(a=>a.id===id); if(!ad || ad.status!=='rejected') return;
    this.editRejectedAdId=id; this.curCampaign=ad.campaignId; this.go('newad');
  },

  /* ====== 新建广告计划 ====== */
  newPlanAdvertiserOptions(kw,selected=''){
    kw=String(kw||'').trim().toLowerCase();
    const list=(DB.advertisers||[]).filter(a=>!kw||[a.name,a.id,a.cat,a.dept,a.sales].some(value=>String(value||'').toLowerCase().includes(kw)));
    return list.map(a=>`<label class="ms-opt"><input type="radio" name="newPlanAdvertiserPick" value="${this.opsEsc(a.id)}" ${selected===a.id?'checked':''} onchange="App.pickNewPlanAdvertiser(this.value)"><span style="min-width:0"><span class="cell-main">${this.opsEsc(a.name)}</span><span class="cell-sub" style="display:block;margin-top:2px">${this.opsEsc(a.id)} · ${this.opsEsc(a.cat||'未分类')}</span></span></label>`).join('')||'<div class="ms-opt"><span class="cell-sub">未找到匹配的广告主</span></div>';
  },
  filterNewPlanAdvertisers(){
    const input=document.getElementById('newPlanAdvSearch'),selected=document.getElementById('newPlanAdv')?.value||'',list=document.getElementById('newPlanAdvList');
    if(list)list.innerHTML=this.newPlanAdvertiserOptions(input?.value||'',selected);
  },
  pickNewPlanAdvertiser(id){
    const advertiser=(DB.advertisers||[]).find(a=>a.id===id);if(!advertiser)return;
    const hidden=document.getElementById('newPlanAdv'),label=document.getElementById('newPlanAdvLabel'),details=document.getElementById('newPlanAdvMs');
    if(hidden)hidden.value=id;if(label)label.textContent=`${advertiser.name} · ${advertiser.id}`;if(details)details.open=false;
  },
  view_newplan(){
    return `
      <div class="page-head">
        <div><h1>新建广告计划</h1><p>设置计划名称</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="App.go('ads')">← 返回计划列表</button>
      </div>
      <div class="addsite-layout"><div class="addsite-main">
        <div class="card"><div class="card-pad">
          <div class="input-row">
            <div class="field"><label>广告主<span class="req">*</span></label><details class="ms" id="newPlanAdvMs"><summary class="ms-trigger"><span id="newPlanAdvLabel">请选择广告主</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary><div class="ms-panel" style="z-index:1002;max-height:320px"><div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="newPlanAdvSearch" placeholder="搜索广告主名称 / ID / 分类" oninput="App.filterNewPlanAdvertisers()" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"></div><div id="newPlanAdvList">${this.newPlanAdvertiserOptions('','')}</div></div></details><input type="hidden" id="newPlanAdv" value=""></div>
            <div class="field"><label>计划名称<span class="req">*</span></label><input class="input" id="planName" placeholder="如：夏季大促 Q3"></div>
          </div>
        </div></div>
        <div class="flex" style="gap:10px;margin-top:16px">
          <button class="btn btn-primary" onclick="App.submitPlan()">${svg(I.arrowRight)}下一步</button>
          <button class="btn btn-ghost" onclick="App.go('ads')">取消</button>
        </div>
      </div></div>`;
  },
  submitPlan(){
    const planName = document.getElementById('planName'),advertiserId=document.getElementById('newPlanAdv')?.value||'',advertiser=DB.advertisers.find(a=>a.id===advertiserId);
    if(!advertiser){this.toast('请选择广告主','warn');return;}
    if(!this.validateRequired([[planName,'计划名称']])) return;
    const name = planName.value.trim();
    const id = 'CP-'+(202+DB.campaigns.length);
    DB.campaigns.unshift({id, name, advertiserId:advertiser.id, advertiser:advertiser.name, fmt:'pop', model:'CPM', bid:1.80, status:'active', spend:0, imps:0, clicks:0, conv:0, inv:['web'], created:'2026-06-30'});
    this.save();
    this.curCampaign = id;
    this.openNewAd();
    this.toast('广告计划已创建，请添加广告创意');
  },
  /* ====== 广告主账户 ====== */
  view_advs(){
    return `
    <div class="page-head">
      <div><h1>广告主账户</h1><p>账户经营与身份认证管理 · 共 ${DB.advertisers.length} 个 · 待审核 ${DB.advertisers.filter(a=>a.kycStatus==='review').length} 个</p></div>
      <div class="spacer"></div>
      <button class="btn btn-primary" onclick="App.openAdvCreate()">${svg(I.plus)}创建广告主</button>
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="advFilter">
          ${[['','全部'],['active','启用'],['disabled','禁用']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterAdv(this,'${t[0]}')">${t[1]}</button>`).join('')}
        </div>
        <select class="select" id="advKycFilter" style="width:140px;margin-left:12px" onchange="App.filterAdvKyc(this.value)">
          <option value="">全部认证状态</option><option value="pending">待认证</option><option value="review">审核中</option><option value="verified">已认证</option><option value="rejected">已拒绝</option>
        </select>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>广告主 ID</th><th>广告主名称</th><th>账户状态</th><th>身份认证</th><th class="num">账户余额</th><th class="num">支出</th><th class="num">展示</th><th class="num">点击</th><th class="num">CTR</th><th class="num">CPC</th><th class="act">操作</th></tr></thead>
        <tbody id="advBody"></tbody>
      </table></div>
      <div id="advsPager"></div>
    </div>`;
  },
  after_advs(){ this.pages.advs=1; this.renderAdvs(''); },
  filterAdv(btn, f){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); this.pages.advs=1; this.renderAdvs(f);
  },
  filterAdvKyc(value){this.advKycFilter=value;this.pages.advs=1;this.renderAdvs();},
  advKycBadge(s){
    return s==='verified'?'<span class="badge green">已认证</span>':s==='review'?'<span class="badge amber">审核中</span>':s==='rejected'?'<span class="badge red">已拒绝</span>':'<span class="badge gray">待认证</span>';
  },
  advKycIdentityBadge(item){
    const type=item?.kycType==='individual'?'个人':'公司', status=item?.kycStatus||'pending';
    const cls=status==='verified'?'green':status==='review'?'amber':status==='rejected'?'red':'gray';
    const label=status==='verified'?'已认证':status==='review'?'审核中':status==='rejected'?'已拒绝':'待认证';
    return `<span class="badge ${cls}">${type} · ${label}</span>`;
  },
  renderAdvs(f){
    if(f!==undefined) this.advFilter = f;
    f = this.advFilter || '';
    const all = DB.advertisers.filter(a=>(!f||a.status===f)&&(!this.advKycFilter||a.kycStatus===this.advKycFilter));
    const list = this.pageSlice(all, 'advs');
    const badge = s => s==='active'
      ? '<span class="badge green"><span class="dot-status green"></span>启用</span>'
      : '<span class="badge gray"><span class="dot-status gray"></span>禁用</span>';
    document.getElementById('advBody').innerHTML = list.map(a=>{
      const ctr = a.imps ? (a.clicks/a.imps*100).toFixed(2)+'%' : '—';
      const cpc = a.clicks ? '$'+(a.spend/a.clicks).toFixed(2) : '—';
      return `<tr>
        <td class="mono cell-sub">${a.id}</td>
        <td><div class="cell-main">${a.name}</div><div class="cell-sub">${a.cat}</div></td>
        <td>${badge(a.status)}</td>
        <td>${this.advKycIdentityBadge(a)}</td>
        <td class="num cell-main">${fmtMoney(a.balance)}</td>
        <td class="num">${fmtMoney(a.spend)}</td>
        <td class="num">${fmtK(a.imps)}</td>
        <td class="num">${fmtK(a.clicks)}</td>
        <td class="num">${ctr}</td>
        <td class="num">${cpc}</td>
        <td class="act"><div class="t-actions">
          <button class="icon-btn btn-sm" title="查看身份认证" onclick="App.openAdvKyc('${a.id}')">${svg(I.eye)}</button>
          <button class="icon-btn btn-sm" title="发起充值" onclick="App.openAdvRecharge('${a.id}')">${svg(I.money)}</button>
          <button class="icon-btn btn-sm" title="发起退款" onclick="App.openAdvRefund('${a.id}')">${svg(I.cash)}</button>
          <button class="icon-btn btn-sm" title="编辑" onclick="App.openAdvEdit('${a.id}')">${svg(I.edit)}</button>
        </div></td>
      </tr>`;
    }).join('') || `<tr><td colspan="11"><div class="empty">${svg(I.money)}<div>该状态下暂无广告主</div></div></td></tr>`;
    document.getElementById('advsPager').innerHTML = this.pagerHTML('advs', all.length);
  },
  openAdvKyc(id){
    const a=DB.advertisers.find(x=>x.id===id);if(!a)return;
    const docs=this.opsKycDocumentRows(a);
    this.modal(`<div class="modal-head"><div><h3>广告主身份认证</h3><p>${a.name} · ${a.id}</p></div><div class="spacer"></div>${this.advKycBadge(a.kycStatus)}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">
      ${this.advertiserSubjectReviewContent(a)}
      <div class="form-section"><div class="form-section-title">认证主体</div><div class="kv-row"><span class="kv-k">认证类型</span><span class="kv-v">${a.kycType==='individual'?'个人认证':'公司认证'}</span></div><div class="kv-row"><span class="kv-k">主体名称</span><span class="kv-v">${a.legalName||a.name}</span></div>${a.kycType==='company'?`<div class="kv-row"><span class="kv-k">公司注册编号</span><span class="kv-v mono">${a.registrationNo||'—'}</span></div>`:`<div class="kv-row"><span class="kv-k">生日</span><span class="kv-v">${a.birthDate||'—'}</span></div>`}<div class="kv-row"><span class="kv-k">国家 / 地区</span><span class="kv-v">${a.country||'—'}</span></div><div class="kv-row"><span class="kv-k">声明业务类型</span><span class="kv-v">${a.businessType||a.cat||'—'}</span></div><div class="kv-row"><span class="kv-k">税务识别号</span><span class="kv-v mono">${a.taxId||'—'}</span></div><div class="kv-row"><span class="kv-k">证件类型</span><span class="kv-v">${a.kycDocumentType==='idcard'?'身份证':'护照'}</span></div><div class="kv-row"><span class="kv-k">证件号码</span><span class="kv-v mono">${a.kycDocumentNumber||'—'}</span></div><div class="kv-row"><span class="kv-k">证件签发国家 / 地区</span><span class="kv-v">${a.kycIssuingCountry||'—'}</span></div>${a.kycType==='company'?`<div class="kv-row"><span class="kv-k">操作人身份</span><span class="kv-v">${a.kycOperatorRole==='agent'?'授权代理人':'法人本人'}</span></div>`:''}</div>
      ${this.uboReviewContent(a)}${this.whitelistReviewContent(a)}${this.sanctionsReviewContent(a)}
      ${a.kycType==='company'?`<div class="form-section"><div class="form-section-title">企业认证文件</div>${docs}</div>`:''}
      <div class="form-section"><div class="form-section-title">审核记录</div><div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v mono">${this.formatDateTime(a.submittedAt)}</span></div><div class="kv-row"><span class="kv-k">审核人</span><span class="kv-v">${a.reviewer||'—'}</span></div><div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${this.formatDateTime(a.reviewedAt)}</span></div><div class="field" style="margin:12px 0 0"><label>审核意见</label><textarea class="input" id="advKycOpinion" rows="3" ${a.kycStatus==='review'?'':'readonly'}>${a.kycOpinion||''}</textarea></div></div>
    </div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button>${a.kycStatus==='review'?`<button class="btn btn-danger" onclick="App.reviewAdvKyc('${a.id}','rejected')">拒绝</button><button class="btn btn-primary" onclick="App.reviewAdvKyc('${a.id}','verified')">通过认证</button>`:''}</div>`,true);
  },
  reviewAdvKyc(id,status){
    const a=DB.advertisers.find(x=>x.id===id);if(!a)return;if(this.sanctionsBlocksApproval(a,status)||this.kycQueriesBlockApproval(a,status))return;const opinion=(document.getElementById('advKycOpinion')?.value||'').trim();
    if(status==='rejected'&&!opinion){this.toast('拒绝认证时必须填写审核意见','warn');return;}
    a.kycStatus=status;a.kycOpinion=opinion||(status==='verified'?'主体及认证材料核验通过':'');a.reviewer='当前审核员';a.reviewedAt='2026-08-18 14:30';this.save();this.closeModal();this.renderAdvs();this.toast(status==='verified'?'广告主身份认证已通过':'广告主身份认证已拒绝');
  },
  advRechargeAccounts(){
    const tenantRows=DB.tenants.filter(t=>t.type==='dsp').map(t=>({id:t.id,name:t.org,meta:`DSP 广告主 · ${t.user||t.email||'—'}`,search:[t.org,t.id,t.user,t.email,t.contact,t.sales]}));
    const advertiserRows=DB.advertisers.map(a=>({id:a.id,name:a.name,meta:`广告主账户 · ${a.cat||'未分类'}`,search:[a.name,a.id,a.cat,a.dept,a.sales]}));
    const seen=new Set();return [...tenantRows,...advertiserRows].filter(a=>!seen.has(a.id)&&seen.add(a.id));
  },
  advRechargeAccountOptions(kw,selectedId){
    kw=(kw||'').trim().toLowerCase();const selected=selectedId??document.getElementById('advRcAdv')?.value??this.advRechargeAccount??'';
    const list=this.advRechargeAccounts().filter(a=>!kw||a.search.some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(a=>`<label class="ms-opt"><input type="radio" name="advRechargePick" value="${this.opsEsc(a.id)}" ${selected===a.id?'checked':''} onchange="App.pickAdvRechargeAccount('${this.opsEsc(a.id)}')"><span style="min-width:0"><span class="cell-main">${this.opsEsc(a.name)}</span><span class="cell-sub" style="display:block;margin-top:2px">${this.opsEsc(a.id)} · ${this.opsEsc(a.meta)}</span></span></label>`).join('')||`<div class="ms-opt"><span class="cell-sub">未找到匹配的广告主</span></div>`;
  },
  filterAdvRechargeAccounts(){const list=document.getElementById('advRcAdvList'),input=document.getElementById('advRcAdvSearch'),selected=document.getElementById('advRcAdv')?.value||'';if(list)list.innerHTML=this.advRechargeAccountOptions(input?.value||'',selected);},
  pickAdvRechargeAccount(id){
    const account=this.advRechargeAccounts().find(a=>a.id===id);if(!account)return;this.advRechargeAccount=id;
    const hidden=document.getElementById('advRcAdv'),label=document.getElementById('advRcAdvLabel'),details=document.getElementById('advRcAdvMs');if(hidden)hidden.value=id;if(label)label.textContent=`${account.name} · ${account.id}`;if(details)details.open=false;
  },
  advRechargeSalesOptions(kw,selected=''){
    kw=String(kw||'').trim().toLowerCase();
    const sales=this.wizSalesList().filter(name=>!kw||name.toLowerCase().includes(kw));
    const clearOption=!kw?`<label class="ms-opt"><input type="radio" name="advRechargeSalesPick" value="" ${!selected?'checked':''} onchange="App.pickAdvRechargeSales(this.value)"><span><span class="cell-main">不指定收款销售</span><span class="cell-sub" style="display:block;margin-top:2px">可直接提交充值申请</span></span></label>`:'';
    const options=sales.map(name=>`<label class="ms-opt"><input type="radio" name="advRechargeSalesPick" value="${this.opsEsc(name)}" ${selected===name?'checked':''} onchange="App.pickAdvRechargeSales(this.value)"><span class="cell-main">${this.opsEsc(name)}</span></label>`).join('');
    return clearOption+options||`<div class="ms-opt"><span class="cell-sub">未找到匹配的销售</span></div>`;
  },
  filterAdvRechargeSales(){
    const input=document.getElementById('advRcSalesSearch'),selected=document.getElementById('advRcSales')?.value||'',list=document.getElementById('advRcSalesList');
    if(list)list.innerHTML=this.advRechargeSalesOptions(input?.value||'',selected);
  },
  pickAdvRechargeSales(sales){
    if(sales&&!this.wizSalesList().includes(sales))return;
    const hidden=document.getElementById('advRcSales'),label=document.getElementById('advRcSalesLabel'),details=document.getElementById('advRcSalesMs');
    if(hidden)hidden.value=sales;if(label)label.textContent=sales||'不指定收款销售';if(details)details.open=false;
  },
  openAdvRecharge(id){
    const accounts=this.advRechargeAccounts(),selected=accounts.find(a=>a.id===id)||accounts[0]||{id:'',name:'请选择广告主'};this.advRechargeAccount=selected.id;
    this.modal(`
      <div class="modal-head"><div><h3>发起手动充值</h3><p>由 OPS 代广告主创建，按银行电汇流程进入财务人工审核</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>广告主 <span class="req">*</span></label><details class="ms" id="advRcAdvMs"><summary class="ms-trigger"><span id="advRcAdvLabel">${this.opsEsc(selected.name)}${selected.id?` · ${this.opsEsc(selected.id)}`:''}</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary><div class="ms-panel" style="z-index:1002;max-height:320px"><div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="advRcAdvSearch" placeholder="搜索广告主名称 / ID / 账号" oninput="App.filterAdvRechargeAccounts()" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"></div><div id="advRcAdvList">${this.advRechargeAccountOptions('',selected.id)}</div></div></details><input type="hidden" id="advRcAdv" value="${this.opsEsc(selected.id)}"></div>
          <div class="field" style="margin-bottom:0"><label>收款销售 <span class="cell-sub">（选填）</span></label><details class="ms" id="advRcSalesMs"><summary class="ms-trigger"><span id="advRcSalesLabel">不指定收款销售</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary><div class="ms-panel" style="z-index:1002;max-height:300px"><div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="advRcSalesSearch" placeholder="搜索销售名称" oninput="App.filterAdvRechargeSales()" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"></div><div id="advRcSalesList">${this.advRechargeSalesOptions('','')}</div></div></details><input type="hidden" id="advRcSales" value=""></div>
        </div>
        <div class="input-row"><div class="field"><label>充值金额（USD） <span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="advRcAmt" type="number" min="0.01" step="0.01" value="1000"></div></div><div class="field"><label>赠送金额（USD）</label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="advRcBonus" type="number" min="0" step="0.01" value="0" placeholder="0.00"></div><div class="cell-sub" style="margin-top:5px">审核通过后与充值金额一并计入可用余额</div></div></div>
        <input type="hidden" id="advRcPayAddr" value="">
        <div class="field"><label>客户付款凭证</label>
          <div class="upload-drop" onclick="App.toast('选择凭证文件（演示）')"><span class="up-ico">${svg(I.upload)}</span><div><b>上传付款凭证</b><div class="cell-sub">支持 JPG / PNG / PDF</div></div></div>
        </div>
        <div class="field" style="margin-bottom:0"><label>备注</label><textarea class="input" id="advRcNote" rows="2" placeholder="选填"></textarea></div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.submitAdvRecharge()">${svg(I.check)}提交充值申请</button></div>`);
  },
  submitAdvRecharge(){
    const advId = document.getElementById('advRcAdv')?.value||'';
    const a = DB.advertisers.find(x=>x.id===advId), tenant=DB.tenants.find(x=>x.id===advId&&x.type==='dsp'); if(!a&&!tenant){this.toast('请选择广告主','warn');return;}
    const advName=a?.name||tenant.org;
    const amt = parseFloat(document.getElementById('advRcAmt').value)||0,bonus=parseFloat(document.getElementById('advRcBonus')?.value||0)||0;
    if(!Number.isFinite(amt)||amt<=0){ this.toast('请输入有效的充值金额','warn'); return; }if(!Number.isFinite(bonus)||bonus<0){this.toast('赠送金额不能小于 0','warn');return;}
    const sales = document.getElementById('advRcSales')?.value||'';
    const submittedAt = this.nowDateTime();
    DB.recharges.unshift({
      id:window.V1Workflow.nextId('RC',DB.recharges,20614), adv:advName, advertiserId:advId, amount:+amt.toFixed(2), bonusAmount:+bonus.toFixed(2), paymentMethod:'manual', orderSource:'广告主菜单 · OPS 发起充值', resultSource:'财务人工核验', sales,
      applicant:'me@ssp', voucher:'voucher.png',
      payAddr:document.getElementById('advRcPayAddr').value,
      note:(document.getElementById('advRcNote').value||'').trim(),
      time:submittedAt, status:'pending_review'
    });
    this.save(); this.closeModal();
    this.toast(`已为 ${advName} 创建 ${fmtMoney(amt)} 手动充值订单${bonus>0?`，赠送 ${fmtMoney(bonus)}`:''}，待财务审核`);
  },
  refundAccount(id){return DB.tenants.find(x=>x.id===id&&x.type==='dsp')||DB.advertisers.find(x=>x.id===id);},
  refundAccountName(a){return a?.org||a?.name||'—';},
  pendingRefundAmount(id){return (DB.refunds||[]).filter(r=>r.advertiserId===id&&r.status==='pending_review').reduce((sum,r)=>sum+Number(r.amount||0),0);},
  refundableBalance(a){return Math.max(0,Number(a?.balance||0)-Number(a?.bonusBalance||0)-this.pendingRefundAmount(a?.id));},
  syncRefundToDsp(r,deductBalance=false){
    try{
      const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null');if(!dsp){localStorage.setItem('admarq-active-dsp-advertiser',r.advertiserId);return false;}dsp.refunds=dsp.refunds||[];
      const profile=dsp.profile=dsp.profile||{},account=profile.account=profile.account||{},existing=dsp.refunds.find(x=>x.id===r.id);if(!account.advertiserId&&!account.tenantId)account.tenantId=r.advertiserId;localStorage.setItem('admarq-active-dsp-advertiser',r.advertiserId);
      const item={id:r.id,advertiserId:r.advertiserId||'',advertiser:r.advertiser||'',date:r.time,amount:Number(r.amount)||0,currency:r.currency||'USD',method:'Wire Transfer',status:r.status,reason:r.reason||'',note:r.note||'',accountName:r.accountName||'',bankName:r.bankName||'',bankCountry:r.bankCountry||'',bankAddress:r.bankAddress||'',iban:r.iban||'',swift:r.swift||'',reviewer:r.reviewer||'',reviewTime:r.reviewedAt||'—',reviewOpinion:r.reviewOpinion||'',bankReference:r.bankReference||''};
      existing?Object.assign(existing,item):dsp.refunds.unshift(item);if(deductBalance&&!r.dspBalanceDeducted){dsp.balance=Math.max(0,+(Number(dsp.balance||0)-Number(r.amount||0)).toFixed(2));r.dspBalanceDeducted=true;}localStorage.setItem('ht-dsp',JSON.stringify(dsp));return true;
    }catch(error){return false;}
  },
  openAdvRefund(id){
    const a=this.refundAccount(id);if(!a)return;
    if(a.kycStatus!=='verified'){this.toast('广告主身份认证通过后才能发起退款','warn');return;}
    const available=this.refundableBalance(a);if(available<=0){this.toast('当前账户没有可退款余额','warn');return;}
    const name=this.refundAccountName(a),legalName=a.legalName||name,sourceBank=a.refundBankAccount||{},bank={accountName:sourceBank.accountName||legalName,bankName:sourceBank.bankName||'Demo Commercial Bank',iban:sourceBank.iban||'DEMO-ACCOUNT-001',swift:sourceBank.swift||'DEMOBANK',bankCountry:sourceBank.bankCountry||a.country||'Demo Region',bankAddress:sourceBank.bankAddress||'Demo Banking Address'};
    this.modal(`<div class="modal-head"><div><h3>发起退款</h3><p>${this.opsEsc(name)} · 退款将进入财务管理人工审核</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div class="form-section" style="margin-top:0"><div class="form-section-title">退款账户</div><div class="kv-row"><span class="kv-k">广告主</span><span class="kv-v">${this.opsEsc(name)} · <span class="mono">${a.id}</span></span></div><div class="kv-row"><span class="kv-k">账户余额</span><span class="kv-v">${fmtMoney(a.balance||0)}</span></div><div class="kv-row"><span class="kv-k">赠送金额</span><span class="kv-v">${fmtMoney(a.bonusBalance||0)}</span></div><div class="kv-row"><span class="kv-k">退款冻结金额</span><span class="kv-v">${fmtMoney(this.pendingRefundAmount(a.id))}</span></div><div class="kv-row"><span class="kv-k">可退款余额</span><span class="kv-v"><b>${fmtMoney(available)}</b><span class="cell-sub" style="margin-left:8px">赠送金额不可退款</span></span></div></div>
        <div class="form-section"><div class="form-section-title">退款申请</div><div class="input-row"><div class="field"><label>退款金额（USD） <span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="refundAmount" type="number" min="1" max="${available}" step="0.01" value="${Math.min(500,available).toFixed(2)}"></div></div><div class="field"><label>退款原因 <span class="req">*</span></label><select class="select" id="refundReason"><option>投放预算调整</option><option>重复充值</option><option>账户停止使用</option><option>其他</option></select></div></div><div class="field" style="margin-bottom:0"><label>补充说明</label><textarea class="input" id="refundNote" rows="2" placeholder="选填，说明退款原因或资金来源"></textarea></div></div>
        <div class="form-section"><div class="form-section-title">退款收款账户 <span class="badge blue">待财务复核</span></div><div class="doc-note">以下账户来自身份认证资料，提交申请后由财务人员在审核环节复核。</div><div class="kv-row"><span class="kv-k">账户名称</span><span class="kv-v">${this.opsEsc(bank.accountName)}</span></div><div class="kv-row"><span class="kv-k">开户银行</span><span class="kv-v">${this.opsEsc(bank.bankName)}</span></div><div class="kv-row"><span class="kv-k">银行账号 / IBAN</span><span class="kv-v mono">${this.opsEsc(bank.iban)}</span></div><div class="kv-row"><span class="kv-k">SWIFT / BIC</span><span class="kv-v mono">${this.opsEsc(bank.swift)}</span></div><div class="kv-row"><span class="kv-k">收款国家 / 地区</span><span class="kv-v">${this.opsEsc(bank.bankCountry)}</span></div><div class="kv-row"><span class="kv-k">银行地址</span><span class="kv-v">${this.opsEsc(bank.bankAddress)}</span></div><input type="hidden" id="refundAccountName" value="${this.opsEsc(bank.accountName)}"><input type="hidden" id="refundBankName" value="${this.opsEsc(bank.bankName)}"><input type="hidden" id="refundIban" value="${this.opsEsc(bank.iban)}"><input type="hidden" id="refundSwift" value="${this.opsEsc(bank.swift)}"><input type="hidden" id="refundBankCountry" value="${this.opsEsc(bank.bankCountry)}"><input type="hidden" id="refundBankAddress" value="${this.opsEsc(bank.bankAddress)}"></div>
      </div><div class="modal-foot"><span class="cell-sub" style="margin-right:auto">提交后退款金额将被冻结，审核拒绝后自动释放</span><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.submitAdvRefund('${a.id}')">${svg(I.check)}提交退款申请</button></div>`,true);
  },
  submitAdvRefund(id){
    const a=this.refundAccount(id);if(!a)return;const amount=Number(document.getElementById('refundAmount')?.value||0),available=this.refundableBalance(a);
    if(amount<=0){this.toast('请输入有效的退款金额','warn');return;}if(amount>available){this.toast(`退款金额不能超过可退款余额 ${fmtMoney(available)}`,'warn');return;}
    const accountName=(document.getElementById('refundAccountName')?.value||'').trim(),bankName=(document.getElementById('refundBankName')?.value||'').trim(),iban=(document.getElementById('refundIban')?.value||'').trim(),swift=(document.getElementById('refundSwift')?.value||'').trim().toUpperCase(),bankCountry=(document.getElementById('refundBankCountry')?.value||'').trim(),bankAddress=(document.getElementById('refundBankAddress')?.value||'').trim();
    const now=new Date().toLocaleString('sv-SE').slice(0,16),name=this.refundAccountName(a),reason=document.getElementById('refundReason')?.value||'其他';
    const refund={id:`RF-${String(Date.now()).slice(-8)}`,advertiserId:a.id,advertiser:name,amount:+amount.toFixed(2),currency:'USD',method:'Wire Transfer',reason,applicant:'当前 OPS 操作员',time:now,status:'pending_review',accountName,bankName,bankCountry,bankAddress,iban,swift,note:(document.getElementById('refundNote')?.value||'').trim()};DB.refunds.unshift(refund);
    this.syncRefundToDsp(refund);this.save();this.closeModal();if(document.getElementById('dspBody'))this.renderDsp();this.toast(`已为 ${name} 发起 ${fmtMoney(amount)} 退款，待财务审核`);
  },
  openAdvEdit(id){
    const a = DB.advertisers.find(x=>x.id===id); if(!a) return;
    this.modal(`
      <div class="modal-head"><div><h3>编辑广告主</h3><p>${a.id}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div class="field"><label>广告主名称</label><input class="input" id="advEdName" value="${a.name}"></div>
        <div class="field"><label>行业分类</label><input class="input" id="advEdCat" value="${a.cat}"></div>
        <div class="field" style="margin-bottom:0"><label>账户状态</label>
          <div class="pill-group" id="advEdStatus">
            <label class="radio-pill${a.status==='active'?' sel':''}" data-st="active" onclick="App.pickAdvStatus(this)"><input type="radio" name="advSt" ${a.status==='active'?'checked':''} hidden><b>启用</b></label>
            <label class="radio-pill${a.status==='disabled'?' sel':''}" data-st="disabled" onclick="App.pickAdvStatus(this)"><input type="radio" name="advSt" ${a.status==='disabled'?'checked':''} hidden><b>禁用</b></label>
          </div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.submitAdvEdit('${a.id}')">${svg(I.check)}保存</button></div>`);
  },
  pickAdvStatus(el){
    el.parentNode.querySelectorAll('.radio-pill').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); el.querySelector('input').checked = true;
  },
  submitAdvEdit(id){
    const a = DB.advertisers.find(x=>x.id===id); if(!a) return;
    a.name = (document.getElementById('advEdName').value||'').trim() || a.name;
    a.cat = (document.getElementById('advEdCat').value||'').trim() || a.cat;
    a.status = (document.querySelector('#advEdStatus .radio-pill.sel')||{}).dataset?.st || a.status;
    this.save(); this.closeModal(); this.renderAdvs(this.advFilter||'');
    this.toast('广告主信息已更新');
  },
  openAdvCreate(){
    const depts = orgLeaves(DB.companyDirectory||ORG);
    this.modal(`
      <div class="modal-head"><div><h3>创建广告主</h3><p>手动录入广告主基础信息</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div class="field"><label>广告主名称</label><input class="input" id="advCrName" placeholder="如：Nova Casino"></div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>所属部门</label><select class="select" id="advCrDept">${depts.map(d=>`<option>${d}</option>`).join('')}</select></div>
          <div class="field" style="margin-bottom:0"><label>销售</label><select class="select" id="advCrSales"><option>Sales-A</option><option>Sales-B</option><option>Sales-C</option></select></div>
        </div>
        <div class="field"><label>联系方式（Telegram）</label><div class="inline-prefix"><span class="pfx">@</span><input class="input" id="advCrTg" placeholder="username"></div></div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>创建时间</label><input class="input" type="date" id="advCrDate" value="2026-06-23"></div>
          <div class="field" style="margin-bottom:0"><label>状态</label><select class="select" id="advCrStatus"><option value="active">启用</option><option value="disabled">禁用</option></select></div>
        </div>
        <div class="field" style="margin-bottom:0"><label>备注</label><textarea class="input" id="advCrNote" rows="2" placeholder="选填"></textarea></div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.submitAdvCreate()">${svg(I.check)}创建</button></div>`);
  },
  submitAdvCreate(){
    const name = (document.getElementById('advCrName').value||'').trim();
    if(!name){ this.toast('请输入广告主名称','warn'); return; }
    const num = String(DB.advertisers.length+1).padStart(2,'0');
    DB.advertisers.unshift({
      id:'ADV-'+num, name, cat:'未分类',
      dept: document.getElementById('advCrDept').value,
      sales: document.getElementById('advCrSales').value,
      telegram: (document.getElementById('advCrTg').value||'').trim(),
      created: document.getElementById('advCrDate').value,
      status: document.getElementById('advCrStatus').value,
      note: (document.getElementById('advCrNote').value||'').trim(),
      balance:0, spend:0, imps:0, clicks:0, kycStatus:'pending', kycType:'company', legalName:name, country:'—', businessType:'未声明', taxId:'—', kycOpinion:'尚未提交认证材料', kycDocs:[]
    });
    this.save(); this.closeModal(); this.renderAdvs(this.advFilter||'');
    this.toast(`广告主「${name}」已创建`);
  },
  /* ====== 广告审核 ====== */
  view_audit(){
    return `
    <div class="page-head">
      <div><h1>广告审核</h1><p>创意审核任务与处理 · 待审 ${DB.audits.filter(a=>a.status==='pending').length} 条</p></div>
      <div class="spacer"></div>
      <button class="btn btn-primary" id="batchAuditBtn" onclick="App.openBatchAudit()" disabled>${svg(I.check)}批量审核 <span id="batchAuditCount" class="batch-count">0</span></button>
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="auditFilter">
          ${[['','全部'],['pending','待审核'],['approved','通过'],['rejected','拒绝']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterAudit(this,'${t[0]}')">${t[1]}</button>`).join('')}
        </div>
        <select class="select" id="auditSrc" style="width:120px;margin-left:12px" onchange="App.filterAuditBy('src',this.value)">
          ${[['','全部来源'],['ops','OPS 创建'],['dsp','DSP 提交']].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}
        </select>
        <input class="input" id="auditAdv" list="auditAdvList" style="width:220px;margin-left:8px" placeholder="全部广告主（可搜索）" oninput="App.filterAuditBy('adv',this.value)">
        <datalist id="auditAdvList">${[...new Set(DB.audits.map(a=>a.advId))].map(id=>{const adv=DB.advertisers.find(x=>x.id===id)||{};return `<option value="${adv.name||id}"></option>`;}).join('')}</datalist>
        <div class="spacer"></div>
        <input class="input" id="auditSearch" style="width:220px" placeholder="搜索创意名称 / 任务ID / 创意ID" oninput="App.filterAuditBy('kw',this.value)">
      </div>
      <div class="table-wrap audit-table-wrap"><table class="audit-list-table">
        <thead><tr><th class="audit-check-col"><input class="audit-check" id="auditSelectPage" type="checkbox" aria-label="全选当前页待审任务" onchange="App.toggleAuditPage(this.checked)"></th><th>广告创意</th><th>广告主</th><th>广告计划</th><th>广告组</th><th>审核任务 ID</th><th class="audit-safety-col">安全检测</th><th class="audit-origin-col">创意来源</th><th class="audit-status-col">状态</th><th>审核人</th><th class="act audit-action-col">操作</th></tr></thead>
        <tbody id="auditBody"></tbody>
      </table></div>
      <div id="auditPager"></div>
    </div>`;
  },
  after_audit(){ this.pages.audit=1; this.auditFilter=''; this.auditF={src:'',adv:'',kw:''}; this.auditSelection=new Set(); this.renderAudit(''); },
  filterAudit(btn, f){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); this.pages.audit=1; this.renderAudit(f);
  },
  filterAuditBy(key, val){ this.auditF = this.auditF||{src:'',adv:'',kw:''}; this.auditF[key]=val; this.pages.audit=1; this.renderAudit(); },
  auditOrigin(task){return task?.dspLinked?'dsp':'ops';},
  auditOriginLabel(task){return this.auditOrigin(task)==='dsp'?'DSP 提交':'OPS 创建';},
  auditGroupInfo(task){
    const creative=task.deliverySnapshot||(DB.creatives||[]).find(c=>c.id===task.adId)||DB.ads.find(c=>c.id===task.adId)||{};
    const snapshot=task.groupSnapshot;
    if(snapshot&&(snapshot.id||snapshot.name))return {id:snapshot.id||creative.groupId||'',name:snapshot.name||creative.group||''};
    const group=(DB.adGroups||[]).find(g=>creative.groupId?g.id===creative.groupId:(g.camp===task.campaignId&&g.name===creative.group));
    return {id:group?.id||creative.groupId||'',name:group?.name||creative.group||''};
  },
  renderAudit(f){
    if(this.syncDspCreativeAudits()){this.applyAuditSecurityChecks();this.save();}
    if(f!==undefined) this.auditFilter = f;
    f = this.auditFilter || '';
    const Q = this.auditF || {src:'',adv:'',kw:''};
    const kw = (Q.kw||'').trim().toLowerCase();
    const advKw = (Q.adv||'').trim().toLowerCase();
    const all = DB.audits
      .filter(a=>!f || a.status===f)
      .filter(a=>!Q.src || this.auditOrigin(a)===Q.src)
      .filter(a=>{
        if(!advKw) return true;
        const adv = DB.advertisers.find(x=>x.id===a.advId)||{};
        return (adv.name||a.advId).toLowerCase().includes(advKw) || a.advId.toLowerCase().includes(advKw);
      })
      .filter(a=>{
        if(!kw) return true;
        const ad = DB.ads.find(x=>x.id===a.adId)||{};
        return (ad.name||'').toLowerCase().includes(kw) || a.taskId.toLowerCase().includes(kw) || a.adId.toLowerCase().includes(kw);
      });
    const list = this.pageSlice(all, 'audit');
    this.auditSelection=this.auditSelection||new Set();
    [...this.auditSelection].forEach(id=>{const task=DB.audits.find(item=>item.taskId===id);if(!task||task.status!=='pending')this.auditSelection.delete(id);});
    this.auditVisiblePendingIds=list.filter(item=>item.status==='pending').map(item=>item.taskId);
    const srcBadge = task => this.auditOrigin(task)==='dsp'
      ? '<span class="badge blue">DSP 提交</span>'
      : '<span class="badge green">OPS 创建</span>';
    const stBadge = s => s==='pending'?'<span class="badge amber">待审核</span>':s==='approved'?'<span class="badge green">通过</span>':'<span class="badge red">拒绝</span>';
    document.getElementById('auditBody').innerHTML = list.map(a=>{
      const ad = DB.ads.find(x=>x.id===a.adId)||{};
      const adv = DB.advertisers.find(x=>x.id===a.advId)||{};
      const cp = DB.campaigns.find(x=>x.id===a.campaignId)||{};
      const group=this.auditGroupInfo(a);
      return `<tr>
      <td class="audit-check-col">${a.status==='pending'?`<input class="audit-check audit-row-check" type="checkbox" aria-label="选择审核任务 ${a.taskId}" ${this.auditSelection.has(a.taskId)?'checked':''} onchange="App.toggleAuditSelection('${a.taskId}',this.checked)">`:'<span class="audit-check-placeholder">—</span>'}</td>
      <td><div class="cell-main">${ad.name||'—'}</div><div class="cell-sub mono">${a.adId}</div></td>
      <td><div class="cell-main">${adv.name||'—'}</div><div class="cell-sub mono">${a.advId}</div></td>
      <td><div class="cell-main">${cp.name||'—'}</div><div class="cell-sub mono">${a.campaignId}</div></td>
      <td><div class="cell-main">${this.opsEsc(group.name||'—')}</div>${group.id?`<div class="cell-sub mono">${this.opsEsc(group.id)}</div>`:''}</td>
      <td class="mono cell-sub">${a.taskId}</td>
      <td class="audit-pill-col audit-safety-col">${this.auditSecurityBadge(a)}</td>
      <td class="audit-pill-col audit-origin-col">${srcBadge(a)}</td>
      <td class="audit-pill-col audit-status-col">${stBadge(a.status)}</td>
      <td>${this.opsEsc(a.status==='pending'?'—':(a.reviewer||'—'))}</td>
      <td class="act"><div class="t-actions">
        <button class="btn btn-ghost btn-sm" onclick="App.openAuditView('${a.taskId}')">${svg(I.eye)}查看</button>
        ${a.status==='pending'?`<button class="btn btn-primary btn-sm" onclick="App.openAuditReview('${a.taskId}')">${svg(I.check)}人工审核</button>`:''}
      </div></td></tr>`;
    }).join('') || `<tr><td colspan="11"><div class="empty">${svg(I.check)}<div>该状态下暂无审核任务</div></div></td></tr>`;
    document.getElementById('auditPager').innerHTML = this.pagerHTML('audit', all.length);
    this.refreshAuditSelectionUI();
  },
  toggleAuditSelection(taskId,checked){
    this.auditSelection=this.auditSelection||new Set();
    checked?this.auditSelection.add(taskId):this.auditSelection.delete(taskId);
    this.refreshAuditSelectionUI();
  },
  toggleAuditPage(checked){
    this.auditSelection=this.auditSelection||new Set();
    (this.auditVisiblePendingIds||[]).forEach(id=>checked?this.auditSelection.add(id):this.auditSelection.delete(id));
    document.querySelectorAll('.audit-row-check').forEach(input=>{input.checked=checked;});
    this.refreshAuditSelectionUI();
  },
  refreshAuditSelectionUI(){
    const selected=this.auditSelection?.size||0,button=document.getElementById('batchAuditBtn'),count=document.getElementById('batchAuditCount'),page=document.getElementById('auditSelectPage'),visible=this.auditVisiblePendingIds||[];
    if(button)button.disabled=!selected;if(count)count.textContent=selected;
    if(page){const chosen=visible.filter(id=>this.auditSelection?.has(id)).length;page.checked=visible.length>0&&chosen===visible.length;page.indeterminate=chosen>0&&chosen<visible.length;page.disabled=!visible.length;}
  },
  batchAuditTasks(){
    const ids=this.auditSelection||new Set();
    return [...ids].map(id=>DB.audits.find(t=>t.taskId===id)).filter(t=>t&&t.status==='pending');
  },
  setBatchAuditDecision(status){
    const input=document.getElementById('batchAuditDecision');if(input)input.value=status;
    document.querySelectorAll('[data-batch-decision]').forEach(card=>card.classList.toggle('sel',card.dataset.batchDecision===status));
    const hint=document.getElementById('batchAuditNoteHint');if(hint)hint.textContent=status==='rejected'?'拒绝时必填，该意见将同步给所有选中的广告主。':'通过时可选填；如包含安全检测未通过的任务则必填。';
  },
  openBatchAudit(preserve=false){
    const tasks=this.batchAuditTasks();if(!tasks.length){this.toast('请先选择待审核任务','warn');return;}
    const draft=preserve&&this.batchAuditDraft?this.batchAuditDraft:{status:'approved',note:''};
    const failed=tasks.filter(t=>!this.auditSecurityPassed(t)).length;
    const rows=tasks.map(t=>{const ad=DB.ads.find(a=>a.id===t.adId)||{},adv=DB.advertisers.find(a=>a.id===t.advId)||{};return `<div class="batch-audit-row"><div><b>${this.opsEsc(ad.name||t.adId)}</b><span>${this.opsEsc(adv.name||t.advId)} · <span class="mono">${this.opsEsc(t.taskId)}</span></span></div>${this.auditSecurityBadge(t)}</div>`;}).join('');
    this.modal(`<div class="modal-head"><div><h3>批量审核广告创意</h3><p>第 1 步：核对任务范围并设置统一审核结论</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="steps batch-audit-steps"><div class="step active"><span class="s-num">1</span><span class="s-label">审核设置</span><span class="s-line"></span></div><div class="step"><span class="s-num">2</span><span class="s-label">确认提交</span></div></div>
      <div class="batch-audit-summary"><div><span>已选任务</span><b>${tasks.length}</b></div><div class="${failed?'risk':''}"><span>检测未通过</span><b>${failed}</b></div></div>
      <div class="form-section-title">已选审核任务</div><div class="batch-audit-list">${rows}</div>
      <div class="form-section-title" style="margin-top:20px">统一审核结论</div><input type="hidden" id="batchAuditDecision" value="${draft.status}"><div class="choice-grid batch-decision-grid"><div class="choice ${draft.status==='approved'?'sel':''}" data-batch-decision="approved" onclick="App.setBatchAuditDecision('approved')"><span class="c-ico">${svg(I.check)}</span><div class="c-body"><b>批量通过</b><small>选中创意进入可投放状态</small></div><span class="c-check">${svg(I.check)}</span></div><div class="choice ${draft.status==='rejected'?'sel':''}" data-batch-decision="rejected" onclick="App.setBatchAuditDecision('rejected')"><span class="c-ico batch-reject-icon">${svg(I.x)}</span><div class="c-body"><b>批量拒绝</b><small>选中创意统一返回修改</small></div><span class="c-check">${svg(I.check)}</span></div></div>
      <div class="field" style="margin:18px 0 0"><label>审核意见 ${this.auditReviewTip()}</label><textarea class="input" id="batchAuditNote" rows="3" placeholder="填写适用于所有选中创意的统一审核意见">${this.opsEsc(draft.note||'')}</textarea><div class="cell-sub" id="batchAuditNoteHint" style="margin-top:7px">${draft.status==='rejected'?'拒绝时必填，该意见将同步给所有选中的广告主。':'通过时可选填；如包含安全检测未通过的任务则必填。'}</div></div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.prepareBatchAuditConfirm()">下一步，确认提交 →</button></div>`,true);
  },
  prepareBatchAuditConfirm(){
    const tasks=this.batchAuditTasks(),status=document.getElementById('batchAuditDecision')?.value||'approved',note=(document.getElementById('batchAuditNote')?.value||'').trim(),failed=tasks.filter(t=>!this.auditSecurityPassed(t)).length;
    if(!tasks.length){this.closeModal();this.toast('已选任务状态已变化，请重新选择','warn');return;}
    if((status==='rejected'||failed>0)&&!note){this.toast(status==='rejected'?'批量拒绝时请填写审核意见':'包含安全检测未通过的任务，请填写人工审核意见','warn');return;}
    const stale=tasks.filter(t=>t.dspLinked&&!this.dspAuditIsCurrent(t)).length;this.batchAuditDraft={status,note};
    const decision=status==='approved'?'通过':'拒绝',color=status==='approved'?'green':'red';
    this.modal(`<div class="modal-head"><div><h3>确认批量审核</h3><p>第 2 步：确认审核结论及影响范围</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="steps batch-audit-steps"><div class="step done"><span class="s-num">${svg(I.check)}</span><span class="s-label">审核设置</span><span class="s-line"></span></div><div class="step active"><span class="s-num">2</span><span class="s-label">确认提交</span></div></div>
      <div class="batch-confirm-hero ${color}"><span class="batch-confirm-icon">${svg(status==='approved'?I.check:I.x)}</span><div><span>审核结论</span><h3>批量${decision} ${tasks.length}条创意</h3></div></div>
      <div class="form-section"><div class="kv-row"><span class="kv-k">待处理任务</span><span class="kv-v"><b>${tasks.length} 条</b></span></div><div class="kv-row"><span class="kv-k">第三方检测未通过</span><span class="kv-v">${failed} 条</span></div><div class="kv-row"><span class="kv-k">已更新的 DSP 创意</span><span class="kv-v">${stale} 条${stale?' · 将跳过':''}</span></div><div class="kv-row"><span class="kv-k">审核人</span><span class="kv-v">${this.opsEsc(localStorage.getItem('54ads_session_ops')||'当前审核员')}</span></div></div>
      <div class="batch-impact"><b>提交后将立即生效</b><div>审核任务会更新为“${decision}”，对应 OPS 创意状态同步变更；DSP 提交的创意会同步审核结果与审核意见。</div></div>
      <div class="form-section-title" style="margin-top:18px">统一审核意见</div><div class="batch-note-preview">${this.opsEsc(note||'未填写审核意见')}</div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.openBatchAudit(true)">← 上一步</button><button class="btn ${status==='approved'?'btn-primary':'btn-danger'}" onclick="App.confirmBatchAudit()">${svg(status==='approved'?I.check:I.x)}确认批量${decision}</button></div>`,true);
  },
  applyAuditDecision(t,status,note,reviewedAt,reviewer){
    t.status=status;t.note=note;t.reviewMode='manual';t.reviewer=reviewer;t.reviewedAt=reviewedAt;
    const ad=DB.ads.find(x=>x.id===t.adId);if(ad){ad.status=status==='approved'?'active':'rejected';if(status==='rejected'){ad.rejectReason=note||'创意未通过平台审核，请修改后重新提交。';ad.reviewRound=ad.reviewRound||1;}else ad.rejectReason='';}
    return this.syncDspAuditResult(t,status);
  },
  confirmBatchAudit(){
    const draft=this.batchAuditDraft,tasks=this.batchAuditTasks();if(!draft||!tasks.length){this.closeModal();this.toast('批量审核任务已失效，请重新选择','warn');return;}
    const reviewer=localStorage.getItem('54ads_session_ops')||'当前审核员',reviewedAt=this.nowDateTime();let done=0,synced=0,skipped=0;
    tasks.forEach(t=>{if(t.dspLinked&&!this.dspAuditIsCurrent(t)){skipped++;return;}const ok=this.applyAuditDecision(t,draft.status,draft.note,reviewedAt,reviewer);done++;if(t.dspLinked&&ok) synced++;});
    if(done){DB.logs=DB.logs||[];DB.logs.unshift({time:reviewedAt,actor:reviewer,action:draft.status==='approved'?'批量通过广告':'批量拒绝广告',target:`${done} 条审核任务`,ip:'203.0.113.5'});this.save();}
    this.auditSelection=new Set();this.batchAuditDraft=null;this.closeModal();this.renderAudit();
    const result=draft.status==='approved'?'通过':'拒绝';this.toast(`已批量${result} ${done} 条${synced?`，${synced} 条已同步至 DSP`:''}${skipped?`，跳过 ${skipped} 条已更新创意`:''}`,skipped?'warn':'info');
  },
  auditDetailRows(t){
    const ad = DB.ads.find(x=>x.id===t.adId)||{};
    const cp = DB.campaigns.find(x=>x.id===t.campaignId)||{};
    const adv = DB.advertisers.find(x=>x.id===t.advId)||{};
    const src = this.auditOriginLabel(t);
    const F = FMT[ad.fmt]||{};
    const stMap = {active:'投放中', review:'审核中', paused:'已暂停',rejected:'已拒绝'};
    const landing = ad.landing||'';
    return `
      <div class="audit-preview">
        <div class="audit-thumb" style="color:${F.color||'#64748b'};background:${(F.color||'#64748b')}1a">
          ${svg(F.ico||I.image)}
          <span class="audit-thumb-tag">${ad.size||'素材'}</span>
        </div>
        <div class="audit-pv-meta">
          <div class="audit-pv-name">${ad.name||'—'}</div>
          <div class="cell-sub">${F.name?F.name.split(' ')[0]:'—'} · ${ad.size||'—'}</div>
          <button class="btn btn-subtle btn-sm" style="margin-top:8px" onclick="App.toast('预览素材 ${ad.name||t.adId}（演示）')">${svg(I.eye)}预览素材</button>
        </div>
      </div>
      <div class="kv-row"><span class="kv-k">审核任务 ID</span><span class="kv-v mono">${t.taskId}</span></div>
      <div class="kv-row"><span class="kv-k">创意 ID</span><span class="kv-v mono">${t.adId}</span></div>
      <div class="kv-row"><span class="kv-k">创意名称</span><span class="kv-v">${ad.name||'—'}</span></div>
      <div class="kv-row"><span class="kv-k">广告格式</span><span class="kv-v">${F.name?F.name.split(' ')[0]:'—'}</span></div>
      <div class="kv-row"><span class="kv-k">素材尺寸</span><span class="kv-v">${ad.size||'—'}</span></div>
      <div class="kv-row"><span class="kv-k">投放广告位</span><span class="kv-v">${ad.zone||'—'}</span></div>
      <div class="kv-row"><span class="kv-k">广告主</span><span class="kv-v">${adv.name||'—'} · ${t.advId}</span></div>
      <div class="kv-row"><span class="kv-k">广告计划</span><span class="kv-v">${cp.name||'—'} · ${t.campaignId}</span></div>
      <div class="kv-row"><span class="kv-k">创意来源</span><span class="kv-v">${src}</span></div>
      <div class="kv-row"><span class="kv-k">创意状态</span><span class="kv-v">${stMap[ad.status]||'—'}</span></div>
      <div class="kv-row"><span class="kv-k">展示 / 点击</span><span class="kv-v">${fmtK(ad.imps||0)} / ${fmtK(ad.clicks||0)}</span></div>
      <div class="kv-row"><span class="kv-k">跳转链接</span><span class="kv-v">${landing
        ? `<a class="link-btn mono" href="${landing}" target="_blank" rel="noopener">${landing}</a> <button class="btn btn-subtle btn-sm" onclick="App.toast('预览落地页 ${landing}（演示）')">${svg(I.ext)}预览</button>`
        : '—'}</span></div>
      <div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v mono">${this.formatDateTime(t.created)}</span></div>`;
  },
  openAuditView(taskId){ this.curAudit = taskId; this.go('auditview'); },
  openAuditReview(taskId){
    const t=DB.audits.find(x=>x.taskId===taskId); if(!t) return;
    this.curAudit = taskId; this.go('auditreview');
  },
  /* 复用「新建广告创意」页面版式，渲染只读的创意投放配置 */
  auditFormCards(t){
    const ad = DB.ads.find(x=>x.id===t.adId)||{};
    const cp = DB.campaigns.find(x=>x.id===t.campaignId)||{};
    const adv = DB.advertisers.find(x=>x.id===t.advId)||{};
    const F = FMT[ad.fmt]||{};
    const fmtName = F.name ? F.name.split(' ')[0] : '—';
    const bill = ad.bill || cp.model || 'CPM';
    const bid = ad.bid!=null ? ad.bid : (cp.bid!=null ? cp.bid : '—');
    const billLabel = {CPM:'按千次展示', CPC:'按点击'}[bill] || '';
    const geoText = (ad.geo && ad.geo.length && ad.geo[0]!=='ALL') ? ad.geo.map(c=>this.geoName(c)).join('、') : '全部地区';
    const audLabelMap = Object.fromEntries(AUD_LIST);
    const audText = (ad.audience && ad.audience.length && ad.audience[0]!=='ALL') ? ad.audience.map(c=>audLabelMap[c]||c).join('、') : '全部人群';
    const period = ad.period || '长期投放';
    const scope = ad.scope || ad.zone || '—';
    const material = ad.material || '上传素材';
    const landing = ad.landing && ad.landing!=='—' ? ad.landing : '';
    const isText = ad.fmt==='text';
    const stMap = {active:'投放中', review:'审核中', paused:'已暂停',rejected:'已拒绝'};
    const ro = 'readonly disabled';
    return `
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">基本信息</div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>广告创意名称</label><input class="input" value="${ad.name||'—'}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>所属广告计划</label><input class="input" value="${cp.name||'—'} · ${t.campaignId}" ${ro}></div>
        </div>
        <div class="input-row" style="margin-top:12px">
          <div class="field" style="margin-bottom:0"><label>广告主</label><input class="input" value="${adv.name||'—'} · ${t.advId}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>创意来源</label><input class="input" value="${this.auditOriginLabel(t)}" ${ro}></div>
        </div>
        <div class="input-row" style="margin-top:12px">
          <div class="field" style="margin-bottom:0"><label>投放范围</label><input class="input" value="${scope}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>广告格式</label><input class="input" value="${fmtName}" ${ro}></div>
        </div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">投放与计费</div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>投放类型（计费方式）</label><input class="input" value="${bill}${billLabel?' · '+billLabel:''}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>出价（USD）</label><input class="input" value="${bid==='—'?'—':'$'+bid}" ${ro}></div>
        </div>
        <div class="input-row" style="margin-top:12px">
          <div class="field" style="margin-bottom:0"><label>投放周期</label><input class="input" value="${period}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>日 / 总预算（USD）</label><input class="input" value="${ad.daily!=null?'$'+ad.daily:'—'} / ${ad.total!=null?'$'+ad.total:'—'}" ${ro}></div>
        </div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">用户定向</div>
        <div class="field"><label>投放国家 / 地区</label><input class="input" value="${geoText}" ${ro}></div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>操作系统</label><input class="input" value="${ad.os||'全部'}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>设备类型</label><input class="input" value="${ad.device||'全部'}" ${ro}></div>
        </div>
        <div class="field" style="margin-bottom:0;margin-top:12px"><label>目标人群</label><input class="input" value="${audText}" ${ro}></div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">频次控制</div>
        <div class="input-row" style="margin-bottom:0">
          <div class="field" style="margin-bottom:0"><label>每用户每日展示上限</label><input class="input" value="${ad.fcDay!=null?ad.fcDay:'—'}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>展示间隔（分钟）</label><input class="input" value="${ad.fcGap!=null?ad.fcGap:'—'}" ${ro}></div>
        </div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px;display:flex;align-items:center">创意素材<span class="field-tip compliance-tip" tabindex="0" aria-label="创意素材合规提醒" data-tip="• 支持格式：图片（JPG / PNG / GIF，≤150KB）、视频（MP4，≤1.5MB）、原生广告文案&#10;• 尺寸规格按广告位要求提交（Banner 300×250 / 728×90 / 900×250 等，Pop / Push / Video 各有规格说明）&#10;• 素材中不得包含：未成年人相关内容、暴力血腥、仇恨言论、政治敏感内容、虚假品牌冒用&#10;• 素材不得模仿系统通知、病毒警告、中奖弹窗等欺骗性界面&#10;• 不得包含闪烁/高对比闪光元素，图片切换间隔须 ≥ 2 秒&#10;• 不得模仿知名品牌（Facebook / WhatsApp / Tinder 等）的 Logo、配色、界面&#10;• 不得使用 Deepfake / Faceswap / AI 换脸类内容&#10;• 不得使用名人肖像、受版权保护的角色形象">合规提醒 &#9432;</span></div>
        ${isText ? `
          <div class="field"><label>标题</label><input class="input" value="${ad.textTitle||'—'}" ${ro}></div>
          <div class="field"><label>描述</label><textarea class="input" rows="3" ${ro}>${ad.textDescription||'—'}</textarea></div>
          <div class="field" style="margin-bottom:0"><label>CTA 文案</label><input class="input" value="${ad.textCta||'—'}" ${ro}></div>
        ` : `
          <div class="audit-preview">
            <div class="audit-thumb" style="color:${F.color||'#64748b'};background:${(F.color||'#64748b')}1a">
              ${svg(F.ico||I.image)}
              <span class="audit-thumb-tag">${ad.size||'素材'}</span>
            </div>
            <div class="audit-pv-meta">
              <div class="audit-pv-name">${ad.name||'—'}</div>
              <div class="cell-sub">${fmtName} · ${ad.size||'—'} · ${material}</div>
              <button class="btn btn-subtle btn-sm" style="margin-top:8px" onclick="App.toast('预览素材 ${ad.name||t.adId}（演示）')">${svg(I.eye)}预览素材</button>
            </div>
          </div>
        `}
        <div class="field" style="margin-bottom:0;margin-top:14px"><label>${isText?'跳转链接':'落地页 URL'}</label>
          ${landing
            ? `<div class="flex" style="gap:8px"><input class="input mono" value="${landing}" ${ro} style="flex:1"><button class="btn btn-subtle btn-sm" onclick="App.toast('预览落地页（演示）')">${svg(I.ext)}预览</button></div>`
            : `<input class="input mono" value="—" ${ro}>`}
        </div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">第三方安全与合规检测</div>
        <div class="input-row">
          <div class="form-section" style="margin:0"><div class="flex between"><b>VirusTotal</b><span class="badge ${t.virusTotal?.status==='passed'?'green':'red'}">${t.virusTotal?.status==='passed'?'通过':'未通过'}</span></div><div class="cell-sub" style="margin-top:7px;line-height:1.7">${t.virusTotal?.detail||'等待检测结果'}</div><div class="cell-sub mono" style="margin-top:7px">检测时间：${t.virusTotal?.scannedAt||'—'}</div></div>
          <div class="form-section" style="margin:0"><div class="flex between"><b>AdSecure</b><span class="badge ${t.adSecure?.status==='passed'?'green':'red'}">${t.adSecure?.status==='passed'?'通过':'未通过'}</span></div><div class="cell-sub" style="margin-top:7px;line-height:1.7">${t.adSecure?.detail||'等待检测结果'}</div><div class="cell-sub mono" style="margin-top:7px">检测时间：${t.adSecure?.scannedAt||'—'}</div></div>
        </div>
        <div class="form-section" style="margin:14px 0 0;border-color:${this.auditSecurityPassed(t)?'rgba(31,157,118,.28)':'rgba(224,88,75,.3)'};background:${this.auditSecurityPassed(t)?'rgba(31,157,118,.06)':'rgba(224,88,75,.06)'}"><b style="color:${this.auditSecurityPassed(t)?'var(--positive)':'var(--negative)'}">${this.auditSecurityPassed(t)?'第三方检测通过，等待人工审核':'第三方检测未通过，等待人工复核'}</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">${this.auditSecurityPassed(t)?'检测结果仅作为审核参考，仍须由审核员提交最终审核结果。':(t.suggestedReviewNote||'系统已根据检测结果生成审核意见，审核员可修改后提交。')}</div></div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">审核信息</div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>审核任务 ID</label><input class="input mono" value="${t.taskId}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>创意 ID</label><input class="input mono" value="${t.adId}" ${ro}></div>
        </div>
        <div class="input-row" style="margin-top:12px">
          <div class="field" style="margin-bottom:0"><label>创意状态</label><input class="input" value="${stMap[ad.status]||'—'}" ${ro}></div>
          <div class="field" style="margin-bottom:0"><label>审核方式</label><input class="input" value="第三方检测后人工审核" ${ro}></div>
        </div>
        <div class="field" style="margin-bottom:0;margin-top:12px"><label>提交时间</label><input class="input mono" value="${this.formatDateTime(t.created)}" ${ro}></div>
        ${t.status!=='pending'?`<div class="field" style="margin-bottom:0;margin-top:12px"><label>审核意见 ${this.auditReviewTip()}</label><textarea class="input" rows="2" ${ro}>${t.note||'（未填写审核意见）'}</textarea></div>`:''}
      </div></div>`;
  },
  view_auditview(){
    const t = DB.audits.find(x=>x.taskId===this.curAudit);
    if(!t) return `<div class="empty">${svg(I.check)}<div>审核任务不存在</div></div>`;
    const stBadge = s => s==='pending'?'<span class="badge amber">待审核</span>':s==='approved'?'<span class="badge green">通过</span>':'<span class="badge red">拒绝</span>';
    return `
      <div class="page-head">
        <div><h1>审核任务详情</h1><p>${t.taskId} · ${t.adId} ${stBadge(t.status)}</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="App.go('audit')">← 返回审核列表</button>
      </div>
      <div class="addsite-layout"><div class="addsite-main">
        ${this.auditFormCards(t)}
        <div class="flex" style="gap:10px;margin-top:4px">
          ${t.status==='pending'?`<button class="btn btn-primary" onclick="App.openAuditReview('${t.taskId}')">${svg(I.check)}去人工审核</button>`:''}
          <button class="btn btn-ghost" onclick="App.go('audit')">返回列表</button>
        </div>
      </div></div>`;
  },
  view_auditreview(){
    const t = DB.audits.find(x=>x.taskId===this.curAudit);
    if(!t) return `<div class="empty">${svg(I.check)}<div>审核任务不存在</div></div>`;
    const presetNote=this.opsEsc(t.suggestedReviewNote||t.note||'');
    return `
      <div class="page-head">
        <div><h1>审核创意</h1><p>${t.taskId} · ${t.adId}</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="App.go('audit')">← 返回审核列表</button>
      </div>
      <div class="addsite-layout"><div class="addsite-main">
        ${this.auditFormCards(t)}
        <div class="card" style="margin-bottom:16px"><div class="card-pad">
          <div class="form-section-title" style="margin-bottom:14px">审核决定</div>
          <div class="field" style="margin-bottom:0"><label>审核意见 ${this.auditReviewTip()}</label><textarea class="input" id="auditNote" rows="4" placeholder="填写人工审核结论；第三方检测未通过时系统会自动预填风险意见">${presetNote}</textarea><div class="cell-sub" style="margin-top:7px">第三方检测意见仅作为参考，支持人工修改后提交最终审核结果。</div></div>
        </div></div>
        <div class="flex" style="gap:10px;margin-top:4px">
          <button class="btn btn-primary" onclick="App.auditAct('${t.taskId}','approved')">${svg(I.check)}通过</button>
          <button class="btn btn-danger" onclick="App.auditAct('${t.taskId}','rejected')">${svg(I.x)}拒绝</button>
          <button class="btn btn-ghost" onclick="App.go('audit')">取消</button>
        </div>
      </div></div>`;
  },
  auditAct(taskId, status){
    const t = DB.audits.find(x=>x.taskId===taskId); if(!t) return;
    if(t.dspLinked&&!this.dspAuditIsCurrent(t)){this.toast('该创意已更新，请返回审核列表处理最新版本','warn');return;}
    const note=(document.getElementById('auditNote')?.value||'').trim();
    if((status==='rejected'||!this.auditSecurityPassed(t))&&!note){this.toast('请填写人工审核意见后再提交','warn');return;}
    const reviewer=localStorage.getItem('54ads_session_ops')||'当前审核员',reviewedAt=this.nowDateTime();
    const syncOk=this.applyAuditDecision(t,status,note,reviewedAt,reviewer),synced=!!t.dspLinked&&syncOk;
    if(!syncOk){this.toast('审核结果未同步，本次决定未保存，请刷新后重试','warn');return;}
    this.save();
    this.toast(status==='approved'?(synced?'创意已通过审核，结果已同步至 DSP':'创意已通过审核'):(synced?'创意已被拒绝，结果已同步至 DSP':'创意已被拒绝'));
    this.go('audit');
  },
  /* ====== 新建广告 ====== */
  after_newad(){
    const edit=DB.ads.find(a=>a.id===this.editRejectedAdId && a.status==='rejected');
    this.newAdFmt = ['mbanner','bbanner'].includes(edit?.fmt) ? 'banner' : (edit?.fmt || 'banner');
    this.adGeo = edit && Array.isArray(edit.geo) && edit.geo[0]!=='ALL' ? edit.geo.slice() : GEO_LIST.map(c=>c[0]);
    this.adAud = edit && Array.isArray(edit.audience) && edit.audience[0]!=='ALL' ? edit.audience.slice() : AUD_LIST.map(a=>a[0]);
    this.adAdvertiser = (DB.advertisers.find(a=>a.name===edit?.advertiser)||DB.advertisers[0])?.id || '';
    this.adSource = edit?.source || 'all';
    this.adMat = edit?.material==='文字素材'?'upload':(edit?.materialType||'upload');
    this.adLibPick = edit?.assetId || null;
    this.renderAdGeoChips();
    this.renderAdAudChips();
    this.renderAdAdvertiser();
    this.renderAdScopePicker();
    this.renderAdFmtGrid();
    this.renderAdMatBody();
  },
  view_newad(){
    const edit=DB.ads.find(a=>a.id===this.editRejectedAdId && a.status==='rejected');
    const firstAdv = (DB.advertisers.find(a=>a.name===edit?.advertiser)||DB.advertisers[0]) || {};
    const scopes = [['all','全部'],['all_web','Web'],['all_h5','H5'],['all_app2','APP'],['spec_app','指定应用']];
    const selectedScope=edit?.source||'all';
    return `
      <div class="page-head">
        <div><h1>${edit?'编辑广告创意':'新建广告创意'}</h1><p>${edit?`${edit.id} · 修改驳回内容后重新提交审核`:'配置投放、定向与素材'}</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="App.go('adplan')">← 返回计划详情</button>
      </div>
      <div class="addsite-layout">
        <div class="addsite-main">
          <div class="card" style="margin-bottom:16px"><div class="card-pad">
            <div class="form-section-title" style="margin-bottom:14px">基本信息</div>
            <div class="input-row">
              <div class="field" style="margin-bottom:0"><label>广告创意名称<span class="req">*</span></label><input class="input" id="adName" placeholder="如：夏季大促开屏" value="${edit?.name||''}"></div>
              <div class="field" style="margin-bottom:0"><label>所属广告计划<span class="req">*</span></label><select class="select" id="adCampaign">${DB.campaigns.map(c=>`<option value="${c.id}"${c.id===(edit?.campaignId||this.curCampaign)?' selected':''}>${c.name}</option>`).join('')||'<option value="">（请先创建广告计划）</option>'}</select></div>
            </div>
            <div class="input-row" style="margin-top:12px">
              <div class="field" style="margin-bottom:0"><label>广告主<span class="req">*</span></label>
                <details class="ms" id="adAdvertiserMs">
                  <summary class="ms-trigger"><span id="adAdvertiserLabel">${firstAdv.name||'请选择广告主'}</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
                  <div class="ms-panel">
                    <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="adAdvertiserSearch" placeholder="搜索广告主名称 / ID / 分类" oninput="App.filterAdAdvertiserOptions()" onclick="event.stopPropagation()"></div>
                    <div id="adAdvertiserList">${this.adAdvertiserOptions('', firstAdv.id||'')}</div>
                  </div>
                </details>
                <input type="hidden" id="adAdvertiser" value="${firstAdv.id||''}">
              </div>
            </div>
            <div class="field" style="margin-top:14px"><label>投放范围<span class="req">*</span></label>
              <div class="choice-grid" style="grid-template-columns:repeat(5,1fr)" id="adScopeGrid">
                ${scopes.map(s=>`<label class="choice ${selectedScope===s[0]?'sel':''}" data-scope="${s[0]}" onclick="App.pickAdScope(this)"><div class="c-body"><b>${s[1]}</b></div></label>`).join('')}
              </div>
              <div id="adScopePicker" style="margin-top:12px"></div>
            </div>
            <div class="field" style="margin-bottom:0"><label>广告格式<span class="req">*</span></label>
              <div class="choice-grid" style="grid-template-columns:repeat(3,1fr)" id="adFmtGrid"></div>
            </div>
          </div></div>
          ${this.adBillingSection()}
          ${this.adTargetSection()}
          ${this.adMaterialSection()}
          ${edit?this.adRejectedOpinionSection(edit):''}
          <div class="flex" style="gap:10px;margin-top:4px">
            <button class="btn btn-primary" onclick="App.submitAd()">${svg(edit?I.upload:I.plus)}${edit?'重新提交审核':'提交创意'}</button>
            <button class="btn btn-ghost" onclick="App.go('adplan')">取消</button>
          </div>
        </div>
      </div>`;
  },
  adBillingSection(){
    const edit=DB.ads.find(a=>a.id===this.editRejectedAdId && a.status==='rejected');
    const cp=DB.campaigns.find(c=>c.id===(edit?.campaignId||this.curCampaign))||{};
    const bill=edit?.bill||cp.model||'CPM';
    const ranged=String(edit?.period||'').includes('~');
    const dates=ranged?edit.period.split('~').map(v=>v.trim()):[];
    return `
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">投放与计费</div>
        <div class="field"><label>投放类型（计费方式）<span class="req">*</span></label>
          <div class="pill-group" id="adBillType">
            ${[['CPM','按千次展示'],['CPC','按点击']].map(b=>`<label class="radio-pill${bill===b[0]?' sel':''}" onclick="App.pickAdBill(this)" data-bill="${b[0]}"><input type="radio" name="adBill" ${bill===b[0]?'checked':''} hidden><b>${b[0]}</b><small>${b[1]}</small></label>`).join('')}
          </div>
        </div>
        <div class="field"><label>出价（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="adBid" value="${edit?.bid??cp.bid??2.50}"></div>
          <div class="hint" id="adBidHint">CPM 出价：每千次展示价格</div></div>
        <div class="field"><label>投放周期<span class="req">*</span></label>
          <div class="pill-group" id="adPeriodType">
            ${[['always','长期投放'],['range','设置投放周期']].map(p=>`<label class="radio-pill${(ranged?'range':'always')===p[0]?' sel':''}" onclick="App.pickAdPeriod(this)" data-period="${p[0]}"><input type="radio" name="adPeriod" ${(ranged?'range':'always')===p[0]?'checked':''} hidden><b>${p[1]}</b></label>`).join('')}
          </div>
          <div class="input-row" id="adDateRange" style="display:${ranged?'flex':'none'};margin-top:12px">
            <div class="field" style="margin-bottom:0"><label>开始日期<span class="req">*</span></label><input class="input" type="date" id="adStart" value="${dates[0]||'2026-06-23'}"></div>
            <div class="field" style="margin-bottom:0"><label>结束日期<span class="req">*</span></label><input class="input" type="date" id="adEnd" value="${dates[1]||'2026-07-23'}"></div>
          </div>
        </div>
        <div class="input-row" style="margin-bottom:0">
          <div class="field" style="margin-bottom:0"><label>日预算（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="adDaily" value="${edit?.daily??200}"></div></div>
          <div class="field" style="margin-bottom:0"><label>总预算（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="adTotal" value="${edit?.total??5000}"></div></div>
        </div>
      </div></div>`;
  },
  adTargetSection(){
    const edit=DB.ads.find(a=>a.id===this.editRejectedAdId && a.status==='rejected');
    const option=(value,current)=>`<option ${value===current?'selected':''}>${value}</option>`;
    return `
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">用户定向</div>
        <div class="field"><label>投放国家 / 地区（支持全选 / 多选）</label>
          <details class="ms" id="adGeoMs">
            <summary class="ms-trigger"><span id="adGeoChips">全部地区</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
            <div class="ms-panel">
              <label class="ms-opt ms-opt-all" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="adGeoAll" checked onchange="App.toggleAdGeoAll(this.checked)"> 全部选择</label>
              <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="adGeoSearch" placeholder="搜索国家 / 地区 / 代码" oninput="App.filterAdGeoOptions()" onclick="event.stopPropagation()"></div>
              <div id="adGeoList">${this.adGeoOptions('', GEO_LIST.map(c=>c[0]))}</div>
            </div>
          </details>
          <div class="cell-sub" style="margin-top:6px">支持搜索、全部选择和多选投放地区</div>
        </div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>操作系统</label><select class="select" id="adOS">${['全部','Android','iOS','Windows'].map(v=>option(v,edit?.os||'全部')).join('')}</select></div>
          <div class="field" style="margin-bottom:0"><label>设备类型</label><select class="select" id="adDevice">${['全部','手机','平板','桌面'].map(v=>option(v,edit?.device||'全部')).join('')}</select></div>
        </div>
        <div class="field" style="margin-bottom:0"><label>目标人群（支持全选 / 多选）</label>
          <details class="ms" id="adAudMs">
            <summary class="ms-trigger"><span id="adAudChips">全部人群</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
            <div class="ms-panel">
              <label class="ms-opt ms-opt-all" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="adAudAll" checked onchange="App.toggleAdAudAll(this.checked)"> 全部选择</label>
              <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="adAudSearch" placeholder="搜索人群名称 / 代码" oninput="App.filterAdAudOptions()" onclick="event.stopPropagation()"></div>
              <div id="adAudList">${this.adAudOptions('', AUD_LIST.map(a=>a[0]))}</div>
            </div>
          </details>
          <div class="cell-sub" style="margin-top:6px">支持搜索、全部选择和多选目标人群</div>
        </div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">频次控制</div>
        <div class="input-row" style="margin-bottom:0">
          <div class="field" style="margin-bottom:0"><label>每用户每日展示上限<span class="req">*</span></label><input class="input" id="adFcDay" value="${edit?.fcDay??5}"></div>
          <div class="field" style="margin-bottom:0"><label>展示间隔（分钟）<span class="req">*</span></label><input class="input" id="adFcGap" value="${edit?.fcGap??30}"></div>
        </div>
        <div class="cell-sub" style="margin-top:8px">同一用户 24 小时内最多展示该广告的次数，及两次展示的最小间隔</div>
      </div></div>`;
  },
  adMaterialSection(){
    const edit=DB.ads.find(a=>a.id===this.editRejectedAdId && a.status==='rejected');
    return `
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px;display:flex;align-items:center">创意素材<span class="field-tip compliance-tip" tabindex="0" aria-label="创意素材合规提醒" data-tip="• 支持格式：图片（JPG / PNG / GIF，≤150KB）、视频（MP4，≤1.5MB）、原生广告文案&#10;• 尺寸规格按广告位要求提交（Banner 300×250 / 728×90 / 900×250 等，Pop / Push / Video 各有规格说明）&#10;• 素材中不得包含：未成年人相关内容、暴力血腥、仇恨言论、政治敏感内容、虚假品牌冒用&#10;• 素材不得模仿系统通知、病毒警告、中奖弹窗等欺骗性界面&#10;• 不得包含闪烁/高对比闪光元素，图片切换间隔须 ≥ 2 秒&#10;• 不得模仿知名品牌（Facebook / WhatsApp / Tinder 等）的 Logo、配色、界面&#10;• 不得使用 Deepfake / Faceswap / AI 换脸类内容&#10;• 不得使用名人肖像、受版权保护的角色形象">合规提醒 &#9432;</span></div>
        <div class="field" id="adMatSource"><label>素材来源<span class="req">*</span></label>
          <div class="pill-group" id="adMatType">
            <label class="radio-pill sel" data-mat="upload" onclick="App.pickAdMat(this)"><input type="radio" name="adMat" checked hidden><b>上传素材</b></label>
            <label class="radio-pill" data-mat="library" onclick="App.pickAdMat(this)"><input type="radio" name="adMat" hidden><b>从素材库选择</b></label>
          </div>
        </div>
        <div id="adMatBody"></div>
        <div class="field" id="adLandingField" style="margin-bottom:0;margin-top:4px"><label id="adLandingLabel">落地页 URL<span class="req">*</span>${this.landingComplianceTip()}</label><input class="input mono" id="adLanding" placeholder="https://example.com/landing" value="${edit?.landing||''}"></div>
      </div></div>`;
  },
  landingComplianceTip(){
    return `<span class="field-tip compliance-tip" tabindex="0" aria-label="落地页合规提醒" data-tip="• 必须填写最终落地页 URL（不接受纯跳转短链作为终点）&#10;• 支持追踪链接，但须在提交时同时提供最终落地页地址&#10;• 落地页必须可正常打开，内容与素材描述一致&#10;• 落地页必须为 HTTPS（SSL 证书有效）&#10;• 禁止使用高风险 TLD 域名（.xyz / .club / .loan / .bid / .download / .win 等）&#10;• 落地页不得包含：自动下载、后退劫持（Back Button Hijack）、自动重定向至应用商店、恶意弹窗、手机震动代码&#10;• 落地页中 JS exit popup 最多 1 个，entry popup 不允许&#10;• 每个落地页须在新窗口/新标签页打开（target=&quot;_blank&quot;）">合规提醒 &#9432;</span>`;
  },
  adRejectedOpinionSection(edit){
    return `<div class="card" style="margin-bottom:16px;border-color:rgba(224,88,75,.28)"><div class="card-pad">
      <div class="form-section-title" style="margin-bottom:14px;border-left-color:var(--negative)">审核意见</div>
      <div style="display:flex;gap:13px;padding:15px;border-radius:11px;background:rgba(224,88,75,.07)">
        <span style="width:34px;height:34px;display:grid;place-items:center;flex-shrink:0;border-radius:9px;background:rgba(224,88,75,.13);color:var(--negative)">${svg(I.alert)}</span>
        <div><b style="display:block;margin-bottom:6px;color:var(--negative)">审核驳回</b><div style="line-height:1.7">${edit.rejectReason||'创意未通过平台审核，请修改后重新提交。'}</div><div class="cell-sub" style="margin-top:7px">审核轮次：第 ${edit.reviewRound||1} 次 · 创意 ID：${edit.id}</div></div>
      </div>
    </div></div>`;
  },
  pickAdFmt(el){
    el.parentNode.querySelectorAll('.choice').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel');
    this.newAdFmt = el.dataset.fmt;
    this.renderAdMatBody();
  },
  pickAdBill(el){
    el.parentNode.querySelectorAll('.radio-pill').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); el.querySelector('input').checked = true;
    const b = el.dataset.bill;
    const hints = {CPM:'CPM 出价：每千次展示价格', CPC:'CPC 出价：每次点击价格'};
    const h = document.getElementById('adBidHint'); if(h) h.textContent = hints[b];
  },
  pickAdPeriod(el){
    el.parentNode.querySelectorAll('.radio-pill').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); el.querySelector('input').checked = true;
    const range = document.getElementById('adDateRange');
    if(range) range.style.display = el.dataset.period==='range' ? '' : 'none';
  },
  pickAdScope(el){
    el.parentNode.querySelectorAll('.choice').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); this.adSource = el.dataset.scope;
    this.renderAdScopePicker(); this.renderAdFmtGrid();
  },
  renderAdFmtGrid(){
    const map = {all:SRC_FMT.h5, all_web:SRC_FMT.h5, all_h5:SRC_FMT.h5, all_app2:SRC_FMT.app, spec_app:SRC_FMT.app};
    const fmts = map[this.adSource] || SRC_FMT.web;
    const grid = document.getElementById('adFmtGrid'); if(!grid) return;
    const selected=fmts.includes(this.newAdFmt)?this.newAdFmt:fmts[0];
    grid.innerHTML = fmts.map(k=>{const F=FMT[k];if(!F)return'';
      const parts = F.name.split(' ');
      const sub = parts.slice(1).join(' ') || '高 eCPM';
      return `<label class="choice ${selected===k?'sel':''}" data-fmt="${k}" onclick="App.pickAdFmt(this)"><span class="c-ico" style="color:${F.color}">${svg(F.ico)}</span><div class="c-body"><b>${parts[0]}</b><small>${sub}</small></div></label>`;
    }).join('');
    this.newAdFmt = selected || 'banner';
    this.renderAdMatBody();
  },
  renderAdScopePicker(){
    const box = document.getElementById('adScopePicker'); if(!box) return;
    if(this.adSource==='spec_app'){
      const apps = DB.sites.filter(s=>(s.type||'web')==='app');
      const opts = (apps.length?apps:DB.sites).map(s=>`<option value="${s.host}">${s.host}</option>`).join('');
      box.innerHTML = `<select class="select" id="adScopeSelect">${opts||'<option value="">（暂无 App，请先接入媒体）</option>'}</select>`;
    } else { box.innerHTML = ''; }
  },
  adAdvertiserOptions(kw, selectedId){
    kw = (kw||'').trim().toLowerCase();
    const selected = selectedId ?? this.adAdvertiser ?? '';
    const list = DB.advertisers.filter(a=>!kw || [a.name,a.id,a.cat,a.dept,a.sales].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(a=>`<label class="ms-opt"><input type="radio" name="adAdvertiserPick" value="${a.id}" ${selected===a.id?'checked':''} onchange="App.pickAdAdvertiser('${a.id}')"> ${a.name}<span class="cell-sub" style="margin-left:6px">${a.id} · ${a.cat}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配广告主</span></div>`;
  },
  filterAdAdvertiserOptions(){
    const input = document.getElementById('adAdvertiserSearch');
    const list = document.getElementById('adAdvertiserList');
    if(list) list.innerHTML = this.adAdvertiserOptions(input ? input.value : '');
  },
  pickAdAdvertiser(id){
    this.adAdvertiser = id;
    const hidden = document.getElementById('adAdvertiser');
    if(hidden) hidden.value = id;
    const details = document.getElementById('adAdvertiserMs');
    if(details){
      details.open = false;
      details.querySelector('.ms-trigger')?.classList.remove('invalid');
    }
    this.renderAdAdvertiser();
  },
  renderAdAdvertiser(){
    const adv = DB.advertisers.find(a=>a.id===this.adAdvertiser);
    const label = document.getElementById('adAdvertiserLabel');
    const hidden = document.getElementById('adAdvertiser');
    if(label) label.textContent = adv ? `${adv.name} · ${adv.cat}` : '请选择广告主';
    if(hidden) hidden.value = adv?.id || '';
    this.filterAdAdvertiserOptions();
  },
  geoName(cc){ const g=GEO_LIST.find(x=>x[0]===cc); return g?g[1]:cc; },
  adGeoOptions(kw, selectedCodes){
    kw = (kw||'').trim().toLowerCase();
    const selected = selectedCodes ?? this.adGeo ?? [];
    const list = GEO_LIST.filter(c=>!kw || [c[0],c[1]].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(c=>`<label class="ms-opt"><input type="checkbox" class="adGeoChk" value="${c[0]}" ${selected.includes(c[0])?'checked':''} onchange="App.toggleAdGeo('${c[0]}',this.checked)"> ${c[1]}<span class="cell-sub" style="margin-left:6px">${c[0]}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配国家 / 地区</span></div>`;
  },
  filterAdGeoOptions(){
    const input = document.getElementById('adGeoSearch');
    const list = document.getElementById('adGeoList');
    if(list) list.innerHTML = this.adGeoOptions(input ? input.value : '');
  },
  toggleAdGeo(cc, on){
    const selected = new Set(this.adGeo || []);
    if(on) selected.add(cc); else selected.delete(cc);
    this.adGeo = [...selected];
    this.renderAdGeoChips();
  },
  toggleAdGeoAll(on){
    this.adGeo = on ? GEO_LIST.map(c=>c[0]) : [];
    this.renderAdGeoChips();
  },
  renderAdGeoChips(){
    const el = document.getElementById('adGeoChips'); if(!el) return;
    el.textContent = this.adGeo.length===GEO_LIST.length ? '全部地区' : (this.adGeo.length ? this.adGeo.map(c=>this.geoName(c)).join('、') : '请选择投放地区');
    const all = document.getElementById('adGeoAll'); if(all) all.checked = this.adGeo.length === GEO_LIST.length;
    this.filterAdGeoOptions();
  },
  adAudOptions(kw, selectedCodes){
    kw = (kw||'').trim().toLowerCase();
    const selected = selectedCodes ?? this.adAud ?? [];
    const list = AUD_LIST.filter(a=>!kw || [a[0],a[1]].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(a=>`<label class="ms-opt"><input type="checkbox" class="adAudChk" value="${a[0]}" ${selected.includes(a[0])?'checked':''} onchange="App.toggleAdAud('${a[0]}',this.checked)"> ${a[1]}<span class="cell-sub" style="margin-left:6px">${a[0]}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配目标人群</span></div>`;
  },
  filterAdAudOptions(){
    const input = document.getElementById('adAudSearch');
    const list = document.getElementById('adAudList');
    if(list) list.innerHTML = this.adAudOptions(input ? input.value : '');
  },
  toggleAdAud(code, on){
    const selected = new Set(this.adAud || []);
    if(on) selected.add(code); else selected.delete(code);
    this.adAud = [...selected];
    this.renderAdAudChips();
  },
  toggleAdAudAll(on){
    this.adAud = on ? AUD_LIST.map(a=>a[0]) : [];
    this.renderAdAudChips();
  },
  renderAdAudChips(){
    const el = document.getElementById('adAudChips'); if(!el) return;
    const labelMap = Object.fromEntries(AUD_LIST);
    el.textContent = this.adAud.length===AUD_LIST.length ? '全部人群' : (this.adAud.length ? this.adAud.map(c=>labelMap[c]||c).join('、') : '请选择目标人群');
    const all = document.getElementById('adAudAll'); if(all) all.checked = this.adAud.length === AUD_LIST.length;
    this.filterAdAudOptions();
  },
  pickAdMat(el){
    if(el.dataset.mat==='library'){ this.go('assets'); return; }
    el.parentNode.querySelectorAll('.radio-pill').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); el.querySelector('input').checked = true;
    this.adMat = el.dataset.mat; this.renderAdMatBody();
  },
  renderAdMatBody(){
    const box = document.getElementById('adMatBody'); if(!box) return;
    const edit=DB.ads.find(a=>a.id===this.editRejectedAdId && a.status==='rejected');
    const source = document.getElementById('adMatSource');
    const landingLabel = document.getElementById('adLandingLabel');
    if(this.newAdFmt==='text'){
      if(source) source.style.display = 'none';
      if(landingLabel) landingLabel.innerHTML = `跳转链接<span class="req">*</span>${this.landingComplianceTip()}`;
      box.innerHTML = `
        <div class="field"><label>标题<span class="req">*</span></label><input class="input" id="adTextTitle" maxlength="300" oninput="App.updateAdTextCount()" placeholder="请输入广告标题" value="${edit?.headline||''}"></div>
        <div class="field"><label>描述<span class="req">*</span></label><textarea class="input" id="adTextDescription" rows="4" maxlength="300" oninput="App.updateAdTextCount()" placeholder="请输入广告描述">${edit?.description||''}</textarea></div>
        <div class="field"><label>CTA文案<span class="req">*</span></label><input class="input" id="adTextCta" maxlength="300" oninput="App.updateAdTextCount()" placeholder="如：立即查看" value="${edit?.cta||''}"></div>
        <div class="cell-sub" id="adTextCount" style="text-align:right;margin-top:-8px">已输入 0 / 300 个字符</div>`;
      this.updateAdTextCount();
      return;
    }
    if(source) source.style.display = '';
    if(landingLabel) landingLabel.innerHTML = `落地页 URL<span class="req">*</span>${this.landingComplianceTip()}`;
    if(this.adMat==='upload'){
      const uploadMeta = {
        micon:{types:'IMAGE / GIF',sizes:'200×200'},
        banner:{types:'IMAGE / GIF',sizes:'728×90、320×50、320×100、700×300、720×150、700×200'},
        feed:{types:'IMAGE / GIF / VIDEO',sizes:'700×300、512×512、270×480、200×200'},
        splashimg:{types:'IMAGE / GIF / VIDEO',sizes:'1080×1920、750×1624'},
        rect:{types:'IMAGE / GIF / VIDEO',sizes:'300×250'}
      };
      const meta = uploadMeta[this.newAdFmt] || {types:'JPG / PNG / GIF / MP4',sizes:'请先选择广告格式'};
      box.innerHTML = `
        <div class="upload-drop" onclick="App.toast('选择文件（演示）')">
          <span class="up-ico">${svg(I.upload)}</span>
          <div><b>${edit?'重新上传素材，或保留当前素材':'点击或拖拽上传素材'}</b>
            <div class="cell-sub">支持 ${meta.types}，单文件 ≤ 10 MB</div>
            <div class="cell-sub" style="margin-top:4px;color:var(--primary)">推荐尺寸：${meta.sizes}</div>
            ${edit?`<div class="cell-sub" style="margin-top:4px;color:var(--accent-strong)">当前素材：${edit.name} · ${edit.size||'—'}</div>`:''}
          </div>
        </div>`;
    } else {
      const fileIco = {image:I.image, video:I.film, audio:I.music, doc:I.doc};
      box.innerHTML = `<div class="cell-sub" style="margin-bottom:8px">从素材库选择一个素材</div>
        <div class="asset-grid">${DB.assetFiles.map(f=>`
          <div class="asset-cell${this.adLibPick===f.id?' picked':''}" data-fid="${f.id}" onclick="App.pickAdLib('${f.id}')">
            <div class="asset-thumb" style="height:64px">${svg(fileIco[f.type]||I.doc)}</div>
            <div class="asset-meta"><div class="asset-name" title="${f.name}">${f.name}</div><div class="asset-sub">${f.dim} · ${f.size}</div></div>
          </div>`).join('')}</div>`;
    }
  },
  updateAdTextCount(){
    const fields=['adTextTitle','adTextDescription','adTextCta'].map(id=>document.getElementById(id));
    const count=fields.reduce((sum,el)=>sum+(el?.value||'').length,0);
    const label=document.getElementById('adTextCount');
    if(label){
      label.textContent=`已输入 ${count} / 300 个字符`;
      label.style.color=count>300?'var(--negative)':'';
    }
    return count;
  },
  pickAdLib(id){
    this.adLibPick = id; this.renderAdMatBody();
    const f = DB.assetFiles.find(x=>x.id===id);
    if(f) this.toast(`已选择素材 ${f.name}`);
  },
  submitAd(){
    const edit=DB.ads.find(a=>a.id===this.editRejectedAdId && a.status==='rejected');
    const fmt = (document.querySelector('#adFmtGrid .choice.sel')||{}).dataset?.fmt || 'banner';
    const bill = (document.querySelector('#adBillType .radio-pill.sel')||{}).dataset?.bill || 'CPM';
    const period = (document.querySelector('#adPeriodType .radio-pill.sel')||{}).dataset?.period || 'always';
    const required = [
      [document.getElementById('adName'),'广告创意名称'],
      [document.getElementById('adCampaign'),'所属广告计划'],
      [document.getElementById('adAdvertiser'),'广告主',document.querySelector('#adAdvertiserMs .ms-trigger')],
      [document.getElementById('adBid'),'出价']
    ];
    if(period==='range') required.push([document.getElementById('adStart'),'开始日期'],[document.getElementById('adEnd'),'结束日期']);
    required.push(
      [document.getElementById('adDaily'),'日预算'],
      [document.getElementById('adTotal'),'总预算'],
      [document.getElementById('adFcDay'),'每用户每日展示上限'],
      [document.getElementById('adFcGap'),'展示间隔']
    );
    if(fmt==='text') required.push(
      [document.getElementById('adTextTitle'),'标题'],
      [document.getElementById('adTextDescription'),'描述'],
      [document.getElementById('adTextCta'),'CTA文案']
    );
    required.push([document.getElementById('adLanding'),fmt==='text'?'跳转链接':'落地页 URL']);
    if(!this.validateRequired(required)) return;
    const selectedAdvertiser=DB.advertisers.find(a=>a.id===document.getElementById('adAdvertiser')?.value);
    const dailyBudget=parseFloat(document.getElementById('adDaily')?.value)||0;
    if(!selectedAdvertiser||selectedAdvertiser.kycStatus!=='verified'){
      this.modal(`<div class="modal-head"><div><h3>广告主尚未完成身份认证</h3><p>提交创意前需要先完成广告主账户主体认证</p></div></div><div class="modal-body"><div class="form-section" style="margin:0"><b>${selectedAdvertiser?.name||'当前广告主'} · ${selectedAdvertiser?.kycStatus==='review'?'认证审核中':'待认证'}</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">认证完成后，才可以提交创意进入第三方安全检测与人工审核流程。</div></div></div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">我知道了</button></div>`);
      return;
    }
    if((selectedAdvertiser.balance||0)<dailyBudget){
      this.modal(`<div class="modal-head"><div><h3>广告主账户余额不足</h3><p>可用余额须大于或等于日预算</p></div></div><div class="modal-body"><div class="form-section" style="margin:0"><div class="flex between"><span class="cell-sub">${selectedAdvertiser.name} 当前余额</span><b>${fmtMoney(selectedAdvertiser.balance||0)}</b></div><div class="flex between" style="margin-top:10px"><span class="cell-sub">本次日预算</span><b>${fmtMoney(dailyBudget)}</b></div></div></div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">调整后再提交</button></div>`);
      return;
    }
    if(fmt==='text' && this.updateAdTextCount()>300){
      this.toast('文字广告的标题、描述和 CTA 文案合计不能超过 300 个字符','warn');
      document.getElementById('adTextDescription')?.focus();
      return;
    }
    const name = document.getElementById('adName').value.trim();
    const advId = document.getElementById('adAdvertiser').value;
    const adv = (DB.advertisers.find(a=>a.id===advId)||{}).name || '—';
    const scopeMap = {all:'全部',all_web:'全部 Web',all_h5:'全部 H5',all_app2:'全部 App',spec_app:'指定应用'};
    const scopeItems = this.adSource==='spec_app' ? [document.getElementById('adScopeSelect')?.value].filter(Boolean) : [];
    if(this.adMat==='library' && this.adLibPick){ /* size from library below */ }
    const ad = {
      id:edit?.id||'AD-'+(7013+DB.ads.length), name, campaignId: document.getElementById('adCampaign')?.value||'', advertiser:adv, fmt,
      kind:(fmt==='video'||fmt==='reward')?'video':'image',
      bill, bid:parseFloat(document.getElementById('adBid').value)||0,
      period: period==='range' ? `${document.getElementById('adStart').value} ~ ${document.getElementById('adEnd').value}` : '长期投放',
      daily:parseFloat(document.getElementById('adDaily').value)||0,
      total:parseFloat(document.getElementById('adTotal').value)||0,
      geo:(!this.adGeo.length || this.adGeo.length===GEO_LIST.length)?['ALL']:this.adGeo.slice(),
      audience:(!this.adAud.length || this.adAud.length===AUD_LIST.length)?['ALL']:this.adAud.slice(),
      os:document.getElementById('adOS')?.value||'全部', device:document.getElementById('adDevice')?.value||'全部',
      fcDay:parseInt(document.getElementById('adFcDay').value)||0,
      fcGap:parseInt(document.getElementById('adFcGap').value)||0,
      scope:scopeMap[this.adSource], source:this.adSource, scopeItems,
      material: fmt==='text' ? '文字素材' : (this.adMat==='library' ? (DB.assetFiles.find(x=>x.id===this.adLibPick)||{}).name||'素材库素材' : '上传素材'),
      materialType:this.adMat, assetId:this.adLibPick,
      size: this.adMat==='library' && this.adLibPick ? ((DB.assetFiles.find(x=>x.id===this.adLibPick)||{}).dim || '—') : (edit?.size||'—'),
      headline:(document.getElementById('adTextTitle')?.value||'').trim(),
      description:(document.getElementById('adTextDescription')?.value||'').trim(),
      cta:(document.getElementById('adTextCta')?.value||'').trim(),
      landing:(document.getElementById('adLanding').value||'').trim()||'—',
      zone:(scopeMap[this.adSource]||'—'), status:'review', imps:edit?.imps||0, clicks:edit?.clicks||0, created:edit?.created||'2026-06-23'
    };
    if(edit) Object.assign(edit,ad,{reviewRound:(edit.reviewRound||1)+1,resubmitted:'2026-07-14'});
    else DB.ads.unshift(ad);
    const scanTime='2026-08-18 10:30', highRisk=/\.(xyz|club|loan|bid|download|win)(?:\/|$)/i.test(ad.landing), riskyScript=/(back-?button|redirect|exit-?popup|auto-?download)/i.test(ad.landing);
    const auditTask={taskId:`AU-${9020+DB.audits.length}`,adId:ad.id,advId,campaignId:ad.campaignId,source:'internal',status:'pending',created:scanTime,
      virusTotal:{status:highRisk?'failed':'passed',detail:highRisk?'VirusTotal 检测到高风险域名或恶意链接特征':'0 / 96 个安全引擎报告风险',scannedAt:scanTime},
      adSecure:{status:riskyScript?'failed':'passed',detail:riskyScript?'AdSecure 检测到高风险跳转或页面脚本行为':'未发现恶意跳转、欺骗性界面或高风险脚本',scannedAt:scanTime}};
    if(!this.auditSecurityPassed(auditTask)){
      auditTask.reviewMode='manual_pending';
      auditTask.suggestedReviewNote=`第三方安全与合规检测未通过：${[auditTask.virusTotal,auditTask.adSecure].filter(x=>x.status==='failed').map(x=>x.detail).join('；')}。请人工复核素材及落地页后提交最终审核结果。`;
    }else auditTask.reviewMode='manual_pending';
    DB.audits.unshift(auditTask);
    this.save();
    this.curCampaign=ad.campaignId;
    this.editRejectedAdId=null;
    this.go(edit?'adplan':'ads');
    this.toast(this.auditSecurityPassed(auditTask)?(edit?'广告创意已修改，第三方检测完成并进入人工审核':'第三方检测完成，广告已进入人工审核'):'第三方检测发现风险，审核意见已生成并进入人工复核');
  },
  /* ====== 素材管理（左树 + 右文件夹矩阵） ====== */
  view_assets(){
    return `
    <div class="page-head">
      <div><h1>素材管理</h1><p>创意素材文件夹与资源库 · 共 ${DB.assetFiles.length} 个文件</p></div>
      <div class="spacer"></div>
      <button class="btn btn-ghost" onclick="App.openNewFolder()">${svg(I.folder)}新建文件夹</button>
      <button class="btn btn-primary" onclick="App.openUploadAsset()">${svg(I.upload)}上传素材</button>
    </div>
    <div class="asset-layout">
      <aside class="card asset-tree"><div class="card-pad" id="assetTree"></div></aside>
      <section class="card asset-matrix">
        <div class="card-head">
          <div id="assetCrumb" class="asset-crumb"></div><div class="spacer"></div>
          <select class="select" id="assetTypeFilter" style="width:120px;margin-right:8px" onchange="App.renderAssetGrid()">
            <option value="">全部类型</option>
            <option value="image">图片</option>
            <option value="video">视频</option>
          </select>
          <input class="input" id="assetSearch" style="width:160px" placeholder="搜索文件名 / 文件夹名" oninput="App.renderAssetGrid()">
          <span class="cell-sub" id="assetCount" style="margin-left:10px"></span>
        </div>
        <div class="card-pad" id="assetGrid"></div>
      </section>
    </div>`;
  },
  after_assets(){ this.assetCur = this.assetCur || 'root'; this.assetOpen = this.assetOpen || {root:true}; this.renderAssetTree(); this.renderAssetGrid(); },
  renderAssetTree(){
    const build = (parent, depth) => DB.assetTree.filter(n=>n.parent===parent).map(n=>{
      const kids = DB.assetTree.filter(c=>c.parent===n.id);
      const open = !!this.assetOpen[n.id];
      const active = this.assetCur===n.id ? ' active' : '';
      const caret = kids.length
        ? `<span class="tree-caret${open?' open':''}" onclick="event.stopPropagation();App.toggleAssetNode('${n.id}')">${svg('<polyline points="9 6 15 12 9 18"/>')}</span>`
        : '<span class="tree-caret empty-caret"></span>';
      const cnt = DB.assetFiles.filter(f=>f.folder===n.id).length;
      return `<div class="tree-node${active}" style="padding-left:${depth*14}px" onclick="App.selectAssetFolder('${n.id}')">
        ${caret}<span class="tree-ico">${svg(I.folder)}</span><span class="tree-name">${n.name}</span>${cnt?`<span class="tree-cnt">${cnt}</span>`:''}
      </div>${open?build(n.id, depth+1):''}`;
    }).join('');
    document.getElementById('assetTree').innerHTML = build(null, 0);
  },
  toggleAssetNode(id){ this.assetOpen[id] = !this.assetOpen[id]; this.renderAssetTree(); },
  selectAssetFolder(id){ this.assetCur = id; this.assetOpen[id] = true; this.renderAssetTree(); this.renderAssetGrid(); },
  assetCrumb(id){
    const path = []; let cur = DB.assetTree.find(n=>n.id===id);
    while(cur){ path.unshift(cur); cur = DB.assetTree.find(n=>n.id===cur.parent); }
    return path.map((n,i)=>`<span class="${i===path.length-1?'crumb-cur':'crumb-link'}" onclick="App.selectAssetFolder('${n.id}')">${n.name}</span>`).join('<span class="crumb-sep">/</span>');
  },
  renderAssetGrid(){
    const cur = this.assetCur;
    const typeEl = document.getElementById('assetTypeFilter');
    const searchEl = document.getElementById('assetSearch');
    const typeFilter = typeEl ? typeEl.value : '';
    const kw = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const subFolders = DB.assetTree.filter(n=>n.parent===cur)
      .filter(n=>!kw || n.name.toLowerCase().includes(kw));
    const files = DB.assetFiles.filter(f=>f.folder===cur)
      .filter(f=>!typeFilter || f.type===typeFilter)
      .filter(f=>!kw || f.name.toLowerCase().includes(kw));
    const fileIco = {image:I.image, video:I.film, audio:I.music, doc:I.doc};
    const fileColor = {image:'#1f9d76', video:'#0ea5a3', audio:'#8b5cf6', doc:'#64748b'};
    const folderCards = subFolders.map(f=>{
      const cnt = DB.assetFiles.filter(x=>x.folder===f.id).length;
      return `<div class="asset-cell folder" ondblclick="App.selectAssetFolder('${f.id}')" onclick="App.selectAssetFolder('${f.id}')">
        <div class="asset-thumb folder-thumb">${svg(I.folder)}<div class="asset-actions"><button class="icon-btn btn-sm" title="删除文件夹" onclick="event.stopPropagation();App.deleteFolder('${f.id}')">${svg(I.trash)}</button></div></div>
        <div class="asset-meta"><div class="asset-name">${f.name}</div><div class="asset-sub">${cnt} 个文件</div></div>
      </div>`;
    }).join('');
    const fileCards = files.map(f=>{
      const ico = fileIco[f.type]||I.doc, col = fileColor[f.type]||'#64748b';
      const imp = f.impressions>=1000 ? (f.impressions/1000).toFixed(1)+'K' : (f.impressions||0);
      return `<div class="asset-cell asset-file">
        <div class="asset-thumb" style="color:${col};background:${col}1a"><div class="asset-actions"><button class="icon-btn btn-sm" title="放大预览" onclick="event.stopPropagation();App.previewAsset('${f.id}')">${svg(I.eye)}</button><button class="icon-btn btn-sm" title="删除" onclick="event.stopPropagation();App.deleteAsset('${f.id}')">${svg(I.trash)}</button></div>${svg(ico)}</div>
        <div class="asset-meta">
          <div class="asset-name" title="${f.name}">${f.name}</div>
          <div class="asset-sub">${f.id} · ${f.dim} · ${f.size}</div>
          <div class="asset-sub">曝光 ${imp} · CTR ${f.ctr||0}%</div>
          <div class="asset-sub">创建 ${f.createdAt||'—'}</div>
        </div>
      </div>`;
    }).join('');
    let html = '';
    if(folderCards) html += `<div class="asset-grid">${folderCards}</div>`;
    if(folderCards && fileCards) html += `<div class="asset-divider">素材文件</div>`;
    if(fileCards) html += `<div class="asset-grid">${fileCards}</div>`;
    if(!html) html = `<div class="empty">${svg(I.folder)}<div>该文件夹为空</div></div>`;
    document.getElementById('assetGrid').innerHTML = html;
    document.getElementById('assetCrumb').innerHTML = this.assetCrumb(cur);
    document.getElementById('assetCount').textContent = `${subFolders.length} 个文件夹 · ${files.length} 个文件`;
  },
  previewAsset(id){
    const f = DB.assetFiles.find(x=>x.id===id); if(!f) return;
    const fileIco = {image:I.image, video:I.film, audio:I.music, doc:I.doc};
    const col = {image:'#1f9d76', video:'#0ea5a3', audio:'#8b5cf6', doc:'#64748b'}[f.type]||'#64748b';
    const imp = f.impressions>=1000 ? (f.impressions/1000).toFixed(1)+'K' : (f.impressions||0);
    this.modal(`
      <div class="modal-head"><div><h3>素材预览</h3><p>${f.name}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body" style="padding:20px">
        <div style="width:100%;height:200px;display:flex;align-items:center;justify-content:center;background:${col}0d;border:1px solid ${col}30;border-radius:12px;overflow:hidden;margin-bottom:20px">
          <svg viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:48px;height:48px;opacity:.7">${fileIco[f.type]||I.doc}</svg>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 20px;font-size:13px">
          <div style="display:flex;flex-direction:column;gap:2px"><span style="color:var(--text-3);font-size:11px">素材 ID</span><span style="color:var(--text);font-weight:500">${f.id}</span></div>
          <div style="display:flex;flex-direction:column;gap:2px"><span style="color:var(--text-3);font-size:11px">尺寸</span><span style="color:var(--text);font-weight:500">${f.dim}</span></div>
          <div style="display:flex;flex-direction:column;gap:2px"><span style="color:var(--text-3);font-size:11px">文件大小</span><span style="color:var(--text);font-weight:500">${f.size}</span></div>
          <div style="display:flex;flex-direction:column;gap:2px"><span style="color:var(--text-3);font-size:11px">曝光量</span><span style="color:var(--text);font-weight:500">${imp}</span></div>
          <div style="display:flex;flex-direction:column;gap:2px"><span style="color:var(--text-3);font-size:11px">CTR</span><span style="color:var(--text);font-weight:500">${f.ctr||0}%</span></div>
          <div style="display:flex;flex-direction:column;gap:2px"><span style="color:var(--text-3);font-size:11px">创建时间</span><span style="color:var(--text);font-weight:500">${f.createdAt||'—'}</span></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button></div>`);
  },
  deleteAsset(id){
    const f = DB.assetFiles.find(x=>x.id===id); if(!f) return;
    const fileIco = {image:I.image, video:I.film, audio:I.music, doc:I.doc};
    const col = {image:'#1f9d76', video:'#0ea5a3', audio:'#8b5cf6', doc:'#64748b'}[f.type]||'#64748b';
    this.modal(`
      <div class="modal-head">
        <div><h3>删除素材</h3><p>${f.name}</p></div>
        <div class="spacer"></div>
        <button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button>
      </div>
      <div class="modal-body">
        <div style="display:flex;gap:14px;align-items:flex-start;padding:4px 0">
          <div style="width:40px;height:40px;border-radius:10px;background:#fef2f2;color:#ef4444;display:grid;place-items:center;flex-shrink:0">${svg(I.trash)}</div>
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:6px">确定要删除「${f.name}」吗？</div>
            <div style="font-size:13px;color:var(--text-2);line-height:1.6">素材 ID：${f.id} · ${f.dim} · ${f.size}<br>删除后无法恢复，关联的广告创意也将失去素材引用。</div>
          </div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" onclick="App.closeModal()">取消</button>
        <button class="btn btn-danger" onclick="App.confirmDeleteAsset('${id}')">${svg(I.trash)}确认删除</button>
      </div>`);
  },
  confirmDeleteAsset(id){
    DB.assetFiles = DB.assetFiles.filter(x=>x.id!==id);
    this.closeModal();
    this.renderAssetTree(); this.renderAssetGrid();
    this.toast('素材已删除');
  },
  deleteFolder(id){
    const node = DB.assetTree.find(n=>n.id===id); if(!node) return;
    const childFolders = DB.assetTree.filter(n=>n.parent===id);
    const childFiles = DB.assetFiles.filter(f=>f.folder===id);
    const hasContent = childFolders.length || childFiles.length;
    const desc = hasContent
      ? `该文件夹包含 <b>${childFolders.length}</b> 个子文件夹和 <b>${childFiles.length}</b> 个文件，删除后内容将无法恢复。`
      : `该文件夹为空，删除后无法恢复。`;
    this.modal(`
      <div class="modal-head">
        <div><h3>删除文件夹</h3><p>${node.name}</p></div>
        <div class="spacer"></div>
        <button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button>
      </div>
      <div class="modal-body">
        <div style="display:flex;gap:14px;align-items:flex-start;padding:4px 0">
          <div style="width:40px;height:40px;border-radius:10px;background:#fef2f2;color:#ef4444;display:grid;place-items:center;flex-shrink:0">${svg(I.trash)}</div>
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:6px">确定要删除「${node.name}」吗？</div>
            <div style="font-size:13px;color:var(--text-2);line-height:1.6">${desc}</div>
          </div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" onclick="App.closeModal()">取消</button>
        <button class="btn btn-danger" onclick="App.confirmDeleteFolder('${id}')">${svg(I.trash)}确认删除</button>
      </div>`);
  },
  confirmDeleteFolder(id){
    const node = DB.assetTree.find(n=>n.id===id); if(!node) return;
    const removeTree = (pid)=>{
      DB.assetTree.filter(n=>n.parent===pid).forEach(n=>removeTree(n.id));
      DB.assetFiles = DB.assetFiles.filter(f=>f.folder!==pid);
      DB.assetTree = DB.assetTree.filter(n=>n.id!==pid);
    };
    removeTree(id);
    if(this.assetCur===id) this.assetCur = node.parent || 'root';
    this.closeModal();
    this.renderAssetTree(); this.renderAssetGrid();
    this.toast(`文件夹「${node.name}」已删除`);
  },
  openNewFolder(){
    const folderOpts = DB.assetTree.map(n=>`<option value="${n.id}"${n.id===this.assetCur?' selected':''}>${n.name}</option>`).join('');
    this.modal(`
      <div class="modal-head"><div><h3>新建文件夹</h3><p>在当前目录下创建子文件夹</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div class="field"><label>文件夹名称</label><input class="input" id="newFolderName" placeholder="如：Q3 推广素材"></div>
        <div class="field"><label>所属目录</label><select class="select" id="newFolderParent">${folderOpts}</select></div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.submitNewFolder()">${svg(I.check)}创建</button></div>`);
  },
  submitNewFolder(){
    const name = (document.getElementById('newFolderName').value||'').trim();
    if(!name){ this.toast('请输入文件夹名称'); return; }
    const parent = document.getElementById('newFolderParent').value || 'root';
    const id = 'f-'+Date.now();
    DB.assetTree.push({id, name, parent});
    this.assetOpen[parent] = true;
    this.assetCur = id;
    this.save(); this.closeModal();
    this.renderAssetTree(); this.renderAssetGrid();
    const p=document.querySelector('.page-head p'); if(p) p.textContent = `创意素材文件夹与资源库 · 共 ${DB.assetFiles.length} 个文件`;
    this.toast(`文件夹「${name}」已创建`);
  },
  openUploadAsset(){
    this._uploadFiles = [];
    this._uploading = false;
    const folderOpts = DB.assetTree.map(n=>`<option value="${n.id}"${n.id===this.assetCur?' selected':''}>${n.name}</option>`).join('');
    this.modal(`
      <div class="modal-head"><div><h3>上传素材</h3><p>支持图片、视频、HTML5 等创意文件</p></div><div class="spacer"></div><button class="icon-btn" id="uploadCloseBtn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        <div class="field"><label>上传至文件夹</label><select class="select" id="uploadFolder">${folderOpts}</select></div>
        <div class="field"><label>选择文件</label>
          <div class="upload-drop" id="uploadDrop" onclick="document.getElementById('uploadFileInput').click()">
            <div class="upload-drop-ico">${svg(I.upload)}</div>
            <div class="upload-drop-text">点击选择文件，或拖拽到此区域</div>
            <div class="upload-drop-hint">支持 JPG / PNG / GIF / MP4，单文件 ≤ 50MB</div>
            <input type="file" id="uploadFileInput" hidden multiple accept="image/*,video/*" onchange="App.handleUploadFiles(this.files)">
          </div>
          <div class="upload-progress" id="uploadProgress" hidden>
            <div class="upload-progress-head"><span id="uploadProgressStatus">正在上传素材…</span><b id="uploadProgressPercent">0%</b></div>
            <div class="upload-progress-track"><div class="upload-progress-bar" id="uploadProgressBar"></div></div>
          </div>
          <div id="uploadFileList" class="upload-file-list"></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" id="uploadCancelBtn" onclick="App.closeModal()">取消</button><button class="btn btn-primary" id="uploadSubmitBtn" onclick="App.submitUpload()">${svg(I.upload)}开始上传</button></div>`, true);
  },
  handleUploadFiles(files){
    this._uploadFiles = Array.from(files);
    const list = document.getElementById('uploadFileList');
    const progress = document.getElementById('uploadProgress');
    if(progress) progress.hidden = true;
    const bar = document.getElementById('uploadProgressBar'); if(bar) bar.style.width = '0%';
    const percent = document.getElementById('uploadProgressPercent'); if(percent) percent.textContent = '0%';
    if(!files.length){ list.innerHTML=''; return; }
    list.innerHTML = this._uploadFiles.map((f,i)=>{
      const sizeStr = f.size>=1048576 ? (f.size/1048576).toFixed(1)+' MB' : (f.size/1024).toFixed(0)+' KB';
      return `<div class="upload-file-row"><span class="upload-file-name">${f.name}</span><span class="cell-sub">${sizeStr}</span><button class="icon-btn btn-sm" onclick="App.removeUploadFile(${i})">${svg(I.x)}</button></div>`;
    }).join('');
  },
  removeUploadFile(i){
    this._uploadFiles.splice(i,1);
    this.handleUploadFiles(this._uploadFiles);
  },
  submitUpload(){
    const files = this._uploadFiles||[];
    if(!files.length){ this.toast('请选择要上传的文件'); return; }
    if(this._uploading) return;
    const folder = document.getElementById('uploadFolder').value || 'root';
    const typeMap = {'image/jpeg':'image','image/png':'image','image/gif':'image','video/mp4':'video','text/html':'doc'};
    const progress = document.getElementById('uploadProgress');
    const bar = document.getElementById('uploadProgressBar');
    const percent = document.getElementById('uploadProgressPercent');
    const status = document.getElementById('uploadProgressStatus');
    if(progress) progress.hidden = false;
    this._uploading = true;
    ['uploadSubmitBtn','uploadCancelBtn','uploadCloseBtn','uploadFileInput'].forEach(id=>{ const el=document.getElementById(id); if(el) el.disabled=true; });
    document.querySelectorAll('#uploadFileList button').forEach(btn=>btn.disabled=true);
    let value = 0;
    this._uploadTimer = setInterval(()=>{
      value = Math.min(100, value + Math.max(5, Math.round((100-value)*.22)));
      if(bar) bar.style.width = value+'%';
      if(percent) percent.textContent = value+'%';
      if(value<100) return;
      clearInterval(this._uploadTimer);
      if(status) status.textContent = '上传完成';
      setTimeout(()=>{
        files.forEach(f=>{
          const type = typeMap[f.type]|| (f.name.endsWith('.html')?'doc':'image');
          DB.assetFiles.push({id:'F-'+Date.now()+Math.random().toString(36).slice(2,5), folder, name:f.name, type, fileId:f._previewId, mime:f.type, size:f.size>=1048576?(f.size/1048576).toFixed(1)+' MB':(f.size/1024).toFixed(0)+' KB', dim:'—', updated:'2026-07-06', impressions:0, ctr:0, createdAt:'2026-07-06'});
        });
        this._uploadFiles = [];
        this._uploading = false;
        this.save(); this.closeModal();
        this.assetCur = folder; this.assetOpen[folder] = true;
        this.renderAssetTree(); this.renderAssetGrid();
        const p=document.querySelector('.page-head p'); if(p) p.textContent = `创意素材文件夹与资源库 · 共 ${DB.assetFiles.length} 个文件`;
        this.toast(`${files.length} 个文件已上传至素材库`);
      }, 350);
    }, 180);
  },
  /* ====== 财务管理（充值管理 + 退款管理 + 消耗明细 + 收款配置） ====== */
  view_finance(){
    return `
    <div class="page-head"><div><h1>财务管理</h1><p>统一管理 DSP 充值与退款、收款渠道及消耗明细</p></div></div>
    <div class="segment" id="finTabs" style="margin-bottom:18px">
      ${[['recharge','充值管理'],['refund','退款管理'],['consume','消耗明细'],['payment_config','收款配置']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.setFinTab(this,'${t[0]}')">${t[1]}</button>`).join('')}
    </div>
    <div id="finContent"></div>`;
  },
  after_finance(){ if(!['recharge','refund','consume','payment_config'].includes(this.finTab))this.finTab='recharge'; this.renderFinTab(this.finTab); },
  setFinTab(btn, tab){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    this.renderFinTab(tab);
  },
  renderFinTab(tab){
    this.finTab = tab;
    document.getElementById('finContent').innerHTML = tab==='payment_config'
      ? `<div class="card"><div class="card-head"><div><h3>DSP 收款渠道</h3><div class="cell-sub" style="margin-top:4px">当前仅支持 Wire Transfer；配置启用后，DSP 充值页面将展示银行电汇信息</div></div><div class="spacer"></div><span class="badge blue">租户级配置</span></div><div class="table-wrap"><table class="roomy"><thead><tr><th style="min-width:190px">支付渠道</th><th style="min-width:240px">收款配置</th><th style="min-width:120px">处理方式</th><th class="num" style="min-width:110px">最低充值</th><th style="min-width:100px">状态</th><th style="min-width:190px">最后更新</th><th class="act" style="min-width:250px">操作</th></tr></thead><tbody id="paymentConfigBody"></tbody></table></div></div>`
      : tab==='refund'
      ? `<div class="card"><div class="card-head"><div><h3>退款申请</h3><div class="cell-sub" style="margin-top:4px">查看并审核广告主余额退款申请</div></div><div class="spacer"></div><select class="select" id="refundStatusFilter" style="width:135px" onchange="App.pages.refund=1;App.renderRefunds()"><option value="">全部状态</option><option value="pending_review">待审核</option><option value="completed">已完成</option><option value="rejected">已拒绝</option></select><input class="input" id="refundSearch" style="width:210px" placeholder="搜索退款单号 / 广告主" oninput="App.pages.refund=1;App.renderRefunds()"><span class="cell-sub" id="refundPending"></span></div><div class="table-wrap"><table class="roomy"><thead><tr><th>退款单号</th><th>广告主</th><th class="num">退款金额</th><th>收款方式</th><th>退款原因</th><th>提交时间</th><th>状态</th><th class="act">操作</th></tr></thead><tbody id="refundBody"></tbody></table></div><div id="refundPager"></div></div>`
      : tab==='consume'
      ? `<div class="card"><div class="card-head"><h3>消耗明细</h3><div class="spacer"></div>
          <input class="input" id="consSearch" style="width:180px" placeholder="搜索广告主名称" oninput="App.renderConsume()">
          </div>
          <div class="table-wrap"><table><thead><tr><th>时间</th><th>广告主名称</th><th>广告活动 ID</th><th class="num">扣款金额</th><th class="num">扣后余额</th></tr></thead><tbody id="consBody"></tbody></table></div>
          <div id="consumePager"></div></div>`
      : `<div class="card"><div class="card-head"><h3>充值订单</h3><div class="spacer"></div>
          <select class="select" id="rcMethodFilter" style="width:140px;margin-right:8px" onchange="App.pages.recharge=1;App.renderRecharge()"><option value="">全部付款方式</option><option value="manual">手动充值</option><option value="wire">Wire Transfer</option></select>
          <select class="select" id="rcStatusFilter" style="width:180px;margin-right:8px" onchange="App.setRechargeStatusSelect(this.value)">${this.rechargeStatusOptions().map(x=>`<option value="${x[0]}" ${(this.rcFilter||'')===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>
          <input class="input" id="rcSearch" style="width:190px;margin-right:10px" placeholder="搜索流水 ID / 广告主" oninput="App.renderRecharge()">
          <span class="cell-sub" id="rcPending"></span></div>
          <div class="table-wrap"><table><thead><tr><th>流水 ID</th><th>广告主名称</th><th>付款方式</th><th class="num">充值金额</th><th>支付结果来源</th><th>提交时间</th><th>订单状态</th><th class="act">操作</th></tr></thead><tbody id="rcBody"></tbody></table></div>
          <div id="rechargePager"></div></div>`;
    if(tab==='payment_config') this.renderPaymentConfig(); else if(tab==='refund') this.renderRefunds(); else if(tab==='consume') this.renderConsume(); else this.renderRecharge();
  },
  paymentChannelComplete(c){
    if(!c)return false;
    const common=Number(c.minAmount)>=100;
    return common&&['accountName','bankName','bankAddress','iban','swift','bankCountry','currency','referenceRule'].every(k=>String(c[k]||'').trim());
  },
  paymentSecret(v){const s=String(v||'');return s?`••••••••${s.slice(-4)}`:'—';},
  paymentChannelSummary(c){
    return `<div class="cell-main">${c.bankName||'未配置'}</div><div class="cell-sub mono">${c.iban||'IBAN 未配置'} · ${c.currency||'USD'}</div>`;
  },
  renderPaymentConfig(){
    const body=document.getElementById('paymentConfigBody');if(!body)return;
    const order=['wire'];
    body.innerHTML=order.map(key=>{const c=DB.paymentChannels[key],complete=this.paymentChannelComplete(c);return `<tr>
      <td><div class="cell-main">${c.name}</div><div class="cell-sub">银行电汇</div></td>
      <td>${this.paymentChannelSummary(c)}</td>
      <td><span class="badge ${c.mode==='自动回调'?'green':'amber'}">${c.mode}</span></td>
      <td class="num cell-main">${fmtMoney(c.minAmount||0)}</td>
      <td>${c.enabled?'<span class="badge green">已启用</span>':complete?'<span class="badge gray">已停用</span>':'<span class="badge amber">配置未完成</span>'}</td>
      <td><div class="cell-main">${c.updatedAt||'—'}</div><div class="cell-sub">${c.updatedBy||'—'}</div></td>
      <td class="act"><div class="t-actions"><button class="btn btn-ghost btn-sm" onclick="App.openPaymentConfig('${key}',true)">查看</button><button class="btn btn-ghost btn-sm" onclick="App.openPaymentConfig('${key}',false)">编辑</button><button class="btn ${c.enabled?'btn-ghost':'btn-primary'} btn-sm" onclick="App.togglePaymentChannel('${key}')">${c.enabled?'停用':'启用'}</button></div></td>
    </tr>`;}).join('');
  },
  paymentConfigRows(c){
    const v=x=>x||'<span class="cell-sub">—</span>';
    const common=`<div class="kv-row"><span class="kv-k">处理方式</span><span class="kv-v">${c.mode}</span></div><div class="kv-row"><span class="kv-k">最低充值金额</span><span class="kv-v">${fmtMoney(c.minAmount)} USD</span></div><div class="kv-row"><span class="kv-k">到账时间</span><span class="kv-v">${v(c.arrival)}</span></div>`;
    return `<div class="form-section-title">银行收款账户</div><div class="kv-row"><span class="kv-k">账户名称</span><span class="kv-v">${v(c.accountName)}</span></div><div class="kv-row"><span class="kv-k">银行名称</span><span class="kv-v">${v(c.bankName)}</span></div><div class="kv-row"><span class="kv-k">银行地址</span><span class="kv-v">${v(c.bankAddress)}</span></div><div class="kv-row"><span class="kv-k">IBAN / 账户号码</span><span class="kv-v mono">${v(c.iban)}</span></div><div class="kv-row"><span class="kv-k">SWIFT / BIC</span><span class="kv-v mono">${v(c.swift)}</span></div><div class="kv-row"><span class="kv-k">Routing Number</span><span class="kv-v mono">${v(c.routingNumber)}</span></div><div class="kv-row"><span class="kv-k">收款国家 / 地区</span><span class="kv-v">${v(c.bankCountry)}</span></div><div class="kv-row"><span class="kv-k">收款币种</span><span class="kv-v">${v(c.currency)}</span></div><div class="kv-row"><span class="kv-k">中转行信息</span><span class="kv-v">${v(c.intermediaryBank)}</span></div><div class="kv-row"><span class="kv-k">付款附言规则</span><span class="kv-v">${v(c.referenceRule)}</span></div>${common}`;
  },
  openPaymentConfig(key,readonly=false){
    if(key!=='wire')return;
    const c=DB.paymentChannels.wire;if(!c)return;
    if(readonly){this.modal(`<div class="modal-head"><div><h3>${c.name} 收款配置</h3><p>敏感接口字段已脱敏展示</p></div><div class="spacer"></div>${c.enabled?'<span class="badge green">已启用</span>':'<span class="badge gray">已停用</span>'}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">${this.paymentConfigRows(c)}<div class="form-section-title" style="margin-top:18px">变更记录</div><div class="kv-row"><span class="kv-k">最后更新</span><span class="kv-v">${c.updatedAt||'—'} · ${c.updatedBy||'—'}</span></div><div class="kv-row"><span class="kv-k">最近检查</span><span class="kv-v">${c.lastTestedAt||'尚未检查'}</span></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.testPaymentChannel('${key}')">检查配置</button><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button><button class="btn btn-primary" onclick="App.openPaymentConfig('${key}',false)">编辑配置</button></div>`,true);return;}
    const e=v=>this.opsEsc(v||''),field=(id,label,value,type='text',extra='')=>`<div class="field"><label>${label} <span class="req">*</span></label><input class="input" id="${id}" type="${type}" value="${e(value)}" ${extra}></div>`,optional=(id,label,value)=>`<div class="field"><label>${label}</label><input class="input" id="${id}" value="${e(value)}"></div>`;
    const form=`<div class="form-section-title">银行收款账户</div><div class="input-row">${field('pcAccount','账户名称',c.accountName)}${field('pcBank','银行名称',c.bankName)}</div><div class="input-row">${field('pcIban','IBAN / 账户号码',c.iban)}${field('pcSwift','SWIFT / BIC',c.swift)}</div><div class="input-row">${field('pcBankCountry','收款国家 / 地区',c.bankCountry)}${field('pcCurrency','收款币种',c.currency)}</div><div class="input-row">${optional('pcRouting','Routing Number',c.routingNumber)}${field('pcMin','最低充值金额（USD）',c.minAmount,'number','min="100"')}</div>${field('pcBankAddress','银行地址',c.bankAddress)}${optional('pcIntermediary','中转行信息',c.intermediaryBank)}${field('pcReference','付款附言规则',c.referenceRule)}`;
    this.modal(`<div class="modal-head"><div><h3>编辑 ${c.name} 收款配置</h3><p>敏感字段保存后将脱敏展示</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">${form}</div><div class="modal-foot"><span class="cell-sub" style="margin-right:auto">配置保存后不会影响历史充值订单</span><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.savePaymentConfig('${key}')">保存配置</button></div>`,true);
  },
  savePaymentConfig(key){
    if(key!=='wire')return;
    const c=DB.paymentChannels.wire,g=id=>(document.getElementById(id)?.value||'').trim();if(!c)return;
    Object.assign(c,{accountName:g('pcAccount'),bankName:g('pcBank'),iban:g('pcIban'),swift:g('pcSwift'),bankCountry:g('pcBankCountry'),currency:g('pcCurrency'),routingNumber:g('pcRouting'),minAmount:Number(g('pcMin'))||0,bankAddress:g('pcBankAddress'),intermediaryBank:g('pcIntermediary'),referenceRule:g('pcReference')});
    c.updatedAt='2026-08-19 15:30';c.updatedBy='当前 OPS 财务';
    const complete=this.paymentChannelComplete(c);if(!complete)c.enabled=false;
    this.save();this.closeModal();this.renderPaymentConfig();this.toast(complete?'收款配置已保存':'配置已保存为未启用状态，请补全必填信息且最低充值金额不低于 $100','warn');
  },
  togglePaymentChannel(key){
    if(key!=='wire')return;
    const c=DB.paymentChannels.wire;if(!c)return;if(!c.enabled&&!this.paymentChannelComplete(c)){this.toast('请先补全收款配置，最低充值金额不得低于 $100','warn');return;}c.enabled=!c.enabled;c.updatedAt='2026-08-19 15:32';c.updatedBy='当前 OPS 财务';this.save();this.renderPaymentConfig();this.toast(`${c.name} 已${c.enabled?'启用，将展示在 DSP 充值页面':'停用，新充值订单将不再展示该渠道'}`);
  },
  testPaymentChannel(key){
    if(key!=='wire')return;
    const c=DB.paymentChannels.wire;if(!c)return;if(!this.paymentChannelComplete(c)){this.toast('配置不完整，暂时无法检查','warn');return;}c.lastTestedAt='2026-08-19 15:35';this.save();this.closeModal();this.renderPaymentConfig();this.toast('银行收款配置完整性检查通过');
  },
  refundText(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));},
  refundStatusBadge(status){const map={pending_review:['amber','待审核'],completed:['green','已完成'],rejected:['red','已拒绝']},item=map[status]||['gray',status||'—'];return `<span class="badge ${item[0]}">${item[1]}</span>`;},
  renderRefunds(){
    const status=document.getElementById('refundStatusFilter')?.value||'',kw=(document.getElementById('refundSearch')?.value||'').trim().toLowerCase();
    const all=(DB.refunds||[]).filter(r=>(!status||r.status===status)&&(!kw||[r.id,r.advertiser,r.advertiserId].some(v=>String(v||'').toLowerCase().includes(kw)))).sort((a,b)=>String(b.time||'').localeCompare(String(a.time||''))),list=this.pageSlice(all,'refund'),body=document.getElementById('refundBody');if(!body)return;
    body.innerHTML=list.map(r=>`<tr><td class="mono cell-main">${this.refundText(r.id)}</td><td><div class="cell-main">${this.refundText(r.advertiser)}</div><div class="cell-sub mono">${this.refundText(r.advertiserId)}</div></td><td class="num cell-main">${fmtMoney(r.amount)}</td><td><div class="cell-main">Wire Transfer</div><div class="cell-sub">${this.refundText(r.bankName||'银行电汇')}</div></td><td class="cell-sub">${this.refundText(r.reason||'—')}</td><td class="mono cell-sub">${this.refundText(this.formatDateTime(r.time))}</td><td>${this.refundStatusBadge(r.status)}</td><td class="act"><div class="t-actions"><button class="btn btn-ghost btn-sm" onclick="App.openRefundDetail('${r.id}')">查看</button>${r.status==='pending_review'?`<button class="btn btn-primary btn-sm" onclick="App.openRefundReview('${r.id}')">审核</button>`:''}</div></td></tr>`).join('')||`<tr><td colspan="8"><div class="empty">${svg(I.cash)}<div>没有符合条件的退款申请</div></div></td></tr>`;
    document.getElementById('refundPending').textContent=`待审核 ${(DB.refunds||[]).filter(r=>r.status==='pending_review').length} 笔`;document.getElementById('refundPager').innerHTML=this.pagerHTML('refund',all.length);
  },
  refundDetailRows(r){
    const v=x=>x?this.refundText(x):'<span class="cell-sub">—</span>',a=this.refundAccount(r.advertiserId);
    return `<div class="form-section-title">退款申请</div><div class="kv-row"><span class="kv-k">退款单号</span><span class="kv-v mono">${v(r.id)}</span></div><div class="kv-row"><span class="kv-k">广告主</span><span class="kv-v">${v(r.advertiser)} · <span class="mono">${v(r.advertiserId)}</span></span></div><div class="kv-row"><span class="kv-k">账户当前余额</span><span class="kv-v">${fmtMoney(a?.balance||0)}</span></div><div class="kv-row"><span class="kv-k">赠送金额</span><span class="kv-v">${fmtMoney(a?.bonusBalance||0)}</span></div><div class="kv-row"><span class="kv-k">退款金额</span><span class="kv-v"><b>${fmtMoney(r.amount)} ${v(r.currency||'USD')}</b></span></div><div class="kv-row"><span class="kv-k">退款原因</span><span class="kv-v">${v(r.reason)}</span></div><div class="kv-row"><span class="kv-k">补充说明</span><span class="kv-v">${v(r.note)}</span></div><div class="kv-row"><span class="kv-k">发起人</span><span class="kv-v">${v(r.applicant)}</span></div><div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v mono">${v(this.formatDateTime(r.time))}</span></div><div class="kv-row"><span class="kv-k">当前状态</span><span class="kv-v">${this.refundStatusBadge(r.status)}</span></div><div class="form-section-title" style="margin-top:18px">收款银行账户</div><div class="kv-row"><span class="kv-k">收款方式</span><span class="kv-v">Wire Transfer</span></div><div class="kv-row"><span class="kv-k">收款方名称</span><span class="kv-v">${v(r.accountName)}</span></div><div class="kv-row"><span class="kv-k">银行名称</span><span class="kv-v">${v(r.bankName)}</span></div><div class="kv-row"><span class="kv-k">银行国家 / 地区</span><span class="kv-v">${v(r.bankCountry)}</span></div><div class="kv-row"><span class="kv-k">银行地址</span><span class="kv-v">${v(r.bankAddress)}</span></div><div class="kv-row"><span class="kv-k">IBAN / 账户号码</span><span class="kv-v mono">${v(r.iban)}</span></div><div class="kv-row"><span class="kv-k">SWIFT / BIC</span><span class="kv-v mono">${v(r.swift)}</span></div><div class="form-section-title" style="margin-top:18px">审核记录</div><div class="kv-row"><span class="kv-k">审核人</span><span class="kv-v">${v(r.reviewer)}</span></div><div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${v(r.reviewedAt)}</span></div><div class="kv-row"><span class="kv-k">审核意见</span><span class="kv-v">${v(r.reviewOpinion)}</span></div>${r.status==='completed'?`<div class="kv-row"><span class="kv-k">银行参考号</span><span class="kv-v mono">${v(r.bankReference)}</span></div>`:''}`;
  },
  openRefundDetail(id){const r=(DB.refunds||[]).find(x=>x.id===id);if(!r)return;this.modal(`<div class="modal-head"><div><h3>退款申请详情</h3><p>${this.refundText(r.id)} · ${this.refundText(r.advertiser)}</p></div><div class="spacer"></div>${this.refundStatusBadge(r.status)}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">${this.refundDetailRows(r)}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button>${r.status==='pending_review'?`<button class="btn btn-primary" onclick="App.openRefundReview('${r.id}')">去审核</button>`:''}</div>`,true);},
  openRefundReview(id){const r=(DB.refunds||[]).find(x=>x.id===id);if(!r||r.status!=='pending_review')return;this.modal(`<div class="modal-head"><div><h3>审核退款申请</h3><p>${this.refundText(r.id)} · ${this.refundText(r.advertiser)} · ${fmtMoney(r.amount)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">${this.refundDetailRows(r)}<div class="field" style="margin-top:16px;margin-bottom:0"><label>审核意见（拒绝时必填）</label><textarea class="input" id="refundReviewOpinion" rows="3" placeholder="填写审核结论或拒绝原因"></textarea></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.submitRefundReview('${id}','rejected')">拒绝</button><button class="btn btn-primary" onclick="App.submitRefundReview('${id}','completed')">${svg(I.check)}通过并完成退款</button></div>`,true);},
  submitRefundReview(id,status){
    const r=(DB.refunds||[]).find(x=>x.id===id);if(!r||r.status!=='pending_review')return;const opinion=(document.getElementById('refundReviewOpinion')?.value||'').trim();if(status==='rejected'&&!opinion){this.toast('拒绝退款时必须填写审核意见','warn');return;}
    const a=this.refundAccount(r.advertiserId);if(status==='completed'&&(!a||Number(a.balance||0)<Number(r.amount||0))){this.toast('广告主当前余额不足，无法完成退款','warn');return;}
    const reviewedAt=new Date().toLocaleString('sv-SE').slice(0,16);r.status=status;r.reviewer='当前 OPS 财务';r.reviewedAt=reviewedAt;r.reviewOpinion=opinion||(status==='completed'?'退款信息核验通过，已完成银行电汇':'');
    if(status==='completed'){r.completedAt=reviewedAt;r.bankReference=r.bankReference||`WIRE-${r.id.replace('RF-','')}`;if(!r.balanceDeducted){a.balance=+(Number(a.balance||0)-Number(r.amount||0)).toFixed(2);r.balanceDeducted=true;}}
    this.syncRefundToDsp(r,status==='completed');this.save();this.closeModal();this.renderRefunds();this.toast(status==='completed'?'退款审核通过，账户余额已扣减':'退款申请已拒绝，冻结金额已释放');
  },
  rechargeStatusOptions(){
    return [['','全部订单状态'],['unpaid','待上传付款凭证'],['pending_review','待审核'],['completed','已完成'],['rejected','已驳回']];
  },
  setRechargeStatusSelect(value){
    this.rcFilter=value; this.pages.recharge=1;
    this.renderRecharge(value);
  },
  rechargeStatusBadge(status){
    const map={unpaid:['gray','待上传付款凭证'],pending_review:['amber','待审核'],completed:['green','已完成'],rejected:['red','已驳回']};
    const item=map[status]||['gray',status||'—']; return `<span class="badge ${item[0]}">${item[1]}</span>`;
  },
  rechargeText(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));},
  syncDspRecharges(){
    try{
      const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null'); if(!dsp?.recharges)return;
      const profile=dsp.profile?.account||{},session=localStorage.getItem('54ads_session_dsp');
      const tenant=DB.tenants.find(t=>t.type==='dsp'&&((session&&t.user===session)||(profile.email&&t.email===profile.email)));
      let changed=false;
      dsp.recharges.filter(p=>/wire|电汇/i.test(p.method||'')).forEach(p=>{
        const old=DB.recharges.find(r=>r.id===p.id&&r.dspLinked);
        // Keep the original DSP order ID; never overwrite an unrelated OPS order.
        if(!old&&DB.recharges.some(r=>r.id===p.id))return;
        const status=p.status==='approved'?'completed':p.status==='pending'?(p.shot?'pending_review':'unpaid'):p.status;
        const baseAmount=Number(p.baseAmount??p.amount)||0,bonusAmount=Number(p.bonusAmount||0),creditedAmount=Number(p.creditedAmount??(baseAmount+bonusAmount));
        const item={id:p.id,dspLinked:true,advertiserId:tenant?.id||'',adv:tenant?.org||profile.companyName||profile.email||'DSP 广告主',applicant:profile.email||session||'DSP 广告主',amount:baseAmount,baseAmount,bonusAmount,paymentMethod:'wire',orderSource:'DSP 充值账单',resultSource:'财务人工核验',time:p.date,status,voucher:p.shot||'',shotData:p.shotData||'',submissionId:p.submissionId||'',reason:p.reviewOpinion||'',reviewedAt:p.reviewTime==='—'?'':p.reviewTime||'',bankReference:p.id,payerName:profile.companyName||profile.email||'',balanceCredited:p.balanceCredited===true||p.status==='approved',actualAmount:p.status==='approved'?baseAmount:0,creditedAmount:p.status==='approved'?creditedAmount:0};
        if(!old){DB.recharges.unshift(item);changed=true;}
        else if(Object.keys(item).some(k=>old[k]!==item[k])){Object.assign(old,item);changed=true;}
      });
      if(changed){DB.recharges.sort((a,b)=>String(b.time||'').localeCompare(String(a.time||'')));this.save();}
    }catch(e){this.toast('充值账单同步失败，请刷新后重试','warn');}
  },
  renderRecharge(f){
    this.syncDspRecharges();
    if(f!==undefined) this.rcFilter = f;
    if(!this.rechargeStatusOptions().some(([value])=>value===this.rcFilter))this.rcFilter='';
    f = this.rcFilter;
    const statusEl = document.getElementById('rcStatusFilter');
    if(statusEl)statusEl.value=f;
    const searchEl = document.getElementById('rcSearch');
    const methodEl = document.getElementById('rcMethodFilter');
    const kw = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const methodF = methodEl ? methodEl.value : '';
    const methodLabel = m => ({manual:'手动充值',wire:'Wire Transfer'})[m] || '—';
    const all = DB.recharges.filter(r=>['manual','wire'].includes(r.paymentMethod)).filter(r=>!f || r.status===f).filter(r=>!methodF || r.paymentMethod===methodF).filter(r=>!kw || r.adv.toLowerCase().includes(kw) || r.id.toLowerCase().includes(kw));
    const list = this.pageSlice(all, 'recharge');
    document.getElementById('rcBody').innerHTML = list.map(r=>`<tr>
      <td class="mono cell-main">${r.id}</td><td class="cell-main">${this.rechargeText(r.adv)}</td><td><span class="badge ${r.paymentMethod==='manual'?'amber':'blue'}">${methodLabel(r.paymentMethod)}</span></td><td class="num"><div class="cell-main">${fmtMoney(r.amount)}</div>${Number(r.bonusAmount||0)>0?`<div class="cell-sub">赠送 +${fmtMoney(r.bonusAmount)}</div>`:''}</td>
      <td class="cell-sub">${r.resultSource||'—'}</td>
      <td class="mono cell-sub">${this.formatDateTime(r.time)}</td>
      <td>${this.rechargeStatusBadge(r.status)}</td>
      <td class="act"><div class="t-actions">
        <button class="btn btn-ghost btn-sm" onclick="App.openRechargeView('${r.id}')">${svg(I.eye)}查看</button>
        ${['wire','manual'].includes(r.paymentMethod)&&r.status==='pending_review'?`<button class="btn btn-primary btn-sm" onclick="App.openRechargeReview('${r.id}')">${svg(I.check)}审核</button>`:''}
      </div></td></tr>`).join('');
    const pend = DB.recharges.filter(r=>['wire','manual'].includes(r.paymentMethod)&&r.status==='pending_review').length;
    document.getElementById('rcPending').textContent = `待审核 ${pend} 笔`;
    document.getElementById('rechargePager').innerHTML = this.pagerHTML('recharge', all.length);
  },
  rcDetailRows(r){
    if(!['manual','wire'].includes(r.paymentMethod)) return '';
    const methodLabel = r.paymentMethod==='manual'?'手动充值':'Wire Transfer';
    const v = x => x?String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])):'<span class="cell-sub">—</span>';
    const advertiser=DB.advertisers.find(a=>a.name===r.adv);
    const isCompleted=r.status==='completed';
    const paymentRows=`
      <div class="form-section-title" style="margin-top:18px">${r.paymentMethod==='manual'?'手动充值信息':'银行电汇信息'}</div>
      <div class="kv-row"><span class="kv-k">付款方</span><span class="kv-v">${v(r.payerName||r.adv)}</span></div>
      <div class="kv-row"><span class="kv-k">银行参考号</span><span class="kv-v mono">${v(r.bankReference||r.recvAddr)}</span></div>
      <div class="kv-row"><span class="kv-k">银行交易日期</span><span class="kv-v mono">${v(r.paymentDate)}</span></div>
      <div class="kv-row"><span class="kv-k">付款证明</span><span class="kv-v">${r.voucher?`<a class="link-btn" onclick="App.openRechargeVoucher('${r.id}')">${v(r.voucher)}</a>`:'<span class="cell-sub">尚未上传</span>'}</span></div>
      <div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${v(r.reviewedAt)}</span></div>
      <div class="kv-row"><span class="kv-k">审核意见</span><span class="kv-v">${v(r.reason)}</span></div>`;
    return `
      <div class="form-section-title">订单信息</div>
      <div class="kv-row"><span class="kv-k">流水 ID</span><span class="kv-v mono">${r.id}</span></div>
      <div class="kv-row"><span class="kv-k">广告主</span><span class="kv-v">${this.rechargeText(r.adv)}</span></div>
      <div class="kv-row"><span class="kv-k">广告主 ID</span><span class="kv-v mono">${v(r.advertiserId||(advertiser&&advertiser.id))}</span></div>
      <div class="kv-row"><span class="kv-k">订单来源</span><span class="kv-v">${v(r.orderSource||'DSP 账户充值')}</span></div>
      <div class="kv-row"><span class="kv-k">付款方式</span><span class="kv-v">${methodLabel}</span></div>
      <div class="kv-row"><span class="kv-k">申请人</span><span class="kv-v">${v(r.applicant)}</span></div>
      <div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v mono">${this.formatDateTime(r.time)}</span></div>
      <div class="kv-row"><span class="kv-k">订单状态</span><span class="kv-v">${this.rechargeStatusBadge(r.status)}</span></div>
      <div class="form-section-title" style="margin-top:18px">资金信息</div>
      <div class="kv-row"><span class="kv-k">充值金额</span><span class="kv-v">${fmtMoney(r.amount)} USD</span></div>
      <div class="kv-row"><span class="kv-k">赠送金额</span><span class="kv-v">${fmtMoney(r.bonusAmount||0)} USD</span></div>
      <div class="kv-row"><span class="kv-k">实际到账金额</span><span class="kv-v">${isCompleted?fmtMoney(r.actualAmount||r.amount)+' USD':v(r.actualAmount)}</span></div>
      <div class="kv-row"><span class="kv-k">通道手续费</span><span class="kv-v">${fmtMoney(r.fee||0)} USD</span></div>
      <div class="kv-row"><span class="kv-k">余额入账金额</span><span class="kv-v">${isCompleted?fmtMoney(r.creditedAmount??(Number(r.amount||0)+Number(r.bonusAmount||0)))+' USD':'—'}</span></div>
      ${paymentRows}
      <div class="form-section-title" style="margin-top:18px">处理结果</div>
      <div class="kv-row"><span class="kv-k">支付结果来源</span><span class="kv-v">${v(r.resultSource)}</span></div>
      <div class="kv-row"><span class="kv-k">完成时间</span><span class="kv-v mono">${v(r.completedAt||r.reviewedAt)}</span></div>
      <div class="kv-row"><span class="kv-k">状态说明</span><span class="kv-v">${v(r.note||r.reason)}</span></div>`;
  },
  rechargeVoucherSrc(r){
    if(/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(r.shotData||'')) return r.shotData;
    const esc=value=>String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    const svgText=`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
      <rect width="960" height="640" fill="#eef2f7"/>
      <rect x="90" y="48" width="780" height="544" rx="22" fill="#fff" stroke="#dde3ea"/>
      <rect x="90" y="48" width="780" height="8" rx="4" fill="#4f46e5"/>
      <rect x="134" y="92" width="48" height="48" rx="12" fill="#4f46e5"/>
      <text x="158" y="124" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#fff">54</text>
      <text x="198" y="112" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="20" font-weight="700" fill="#0f1b2d">54Ads Payment Receipt</text>
      <text x="198" y="136" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">客户付款凭证 · ${esc(r.voucher)}</text>
      <line x1="134" y1="172" x2="826" y2="172" stroke="#e9edf2"/>
      <text x="134" y="218" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">PAYMENT AMOUNT</text>
      <text x="134" y="270" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#0f1b2d">${esc(fmtMoney(r.amount))}</text>
      <rect x="134" y="310" width="692" height="1" fill="#e9edf2"/>
      <text x="134" y="354" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">申请编号</text>
      <text x="350" y="354" font-family="Arial,sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(r.id)}</text>
      <text x="134" y="400" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">付款方</text>
      <text x="350" y="400" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(r.adv)}</text>
      <text x="134" y="446" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">提交时间</text>
      <text x="350" y="446" font-family="Arial,sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(this.formatDateTime(r.time))}</text>
      <text x="134" y="492" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="13" fill="#94a3b5">收款销售</text>
      <text x="350" y="492" font-family="Arial,sans-serif" font-size="15" font-weight="600" fill="#0f1b2d">${esc(r.sales)}</text>
      <rect x="134" y="530" width="692" height="38" rx="9" fill="#f7f8fb"/>
      <text x="154" y="555" font-family="Arial,'Microsoft YaHei',sans-serif" font-size="12" fill="#5b6b80">此图片为当前项目中的付款凭证预览 Demo</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgText)}`;
  },
  openRechargeVoucher(id){
    const r=DB.recharges.find(x=>x.id===id); if(!r) return;
    const isPdf=/\.pdf$/i.test(r.voucher||'');
    this.modal(`
      <div class="modal-head"><div><h3>付款凭证预览</h3><p>${r.id} · ${this.rechargeText(r.adv)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body" style="background:var(--surface-2);padding:18px">
        <div style="display:flex;align-items:center;justify-content:center;min-height:360px">
          <img src="${this.rechargeVoucherSrc(r)}" alt="${this.rechargeText(r.voucher)} 凭证预览" style="display:block;width:100%;max-height:65vh;object-fit:contain;border-radius:12px;box-shadow:var(--shadow)">
        </div>
      </div>
      <div class="modal-foot"><span class="cell-sub" style="margin-right:auto">${isPdf?'PDF 凭证 · 图片化预览':'图片凭证'} · ${this.rechargeText(r.voucher)}</span><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button></div>`, true);
  },
  openRechargeView(id){
    const r = DB.recharges.find(x=>x.id===id); if(!r || !['manual','wire'].includes(r.paymentMethod)) return;
    this.modal(`
      <div class="modal-head"><div><h3>充值申请详情</h3><p>${r.id} · ${this.rechargeText(r.adv)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        ${this.rcDetailRows(r)}
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button>${['wire','manual'].includes(r.paymentMethod)&&r.status==='pending_review'?`<button class="btn btn-primary" onclick="App.openRechargeReview('${r.id}')">${svg(I.check)}去审核</button>`:''}</div>`);
  },
  openRechargeReview(id){
    this.syncDspRecharges();
    const r = DB.recharges.find(x=>x.id===id); if(!r) return;
    if(r.status!=='pending_review'){this.toast('该订单当前无需审核','info');return;}
    this.reviewingRecharge={id,submissionId:r.submissionId||'',shotData:r.shotData||''};
    if(!['wire','manual'].includes(r.paymentMethod)){this.toast('仅支持审核手动充值和 Wire Transfer 订单','info');return;}
    this.modal(`
      <div class="modal-head"><div><h3>审核充值申请</h3><p>${r.id} · ${this.rechargeText(r.adv)} · ${fmtMoney(r.amount)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body">
        ${this.rcDetailRows(r)}
        ${r.paymentMethod==='wire'?`<div class="form-section-title" style="margin-top:18px">入账设置</div><div class="input-row"><div class="field"><label>充值金额（USD）</label><input class="input" value="${Number(r.amount||0).toFixed(2)}" readonly></div><div class="field"><label>赠送金额（USD）</label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="rcActBonus" type="number" min="0" step="0.01" value="${Number(r.bonusAmount||0).toFixed(2)}" oninput="document.getElementById('rcCreditTotal').textContent=fmtMoney(${Number(r.amount||0)}+Math.max(0,Number(this.value)||0))"></div><div class="cell-sub" style="margin-top:5px">审核通过后与充值金额一并计入可用余额</div></div></div><div class="notice info" style="margin-top:0">预计余额入账金额：<b id="rcCreditTotal">${fmtMoney(Number(r.amount||0)+Number(r.bonusAmount||0))}</b></div>`:''}
        <div class="field" style="margin-top:14px;margin-bottom:0"><label>审核意见（驳回时必填）</label><textarea class="input" id="rcActReason" rows="3" placeholder="如：凭证与到账金额一致，予以通过；或说明驳回原因"></textarea></div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.submitRechargeAct('${id}','rejected')">驳回</button><button class="btn btn-primary" onclick="App.submitRechargeAct('${id}','completed')">${svg(I.check)}通过</button></div>`);
  },
  submitRechargeAct(id, status){
    if(!['completed','rejected'].includes(status))return;
    const r=DB.recharges.find(x=>x.id===id); if(!r)return;
    const reason=(document.getElementById('rcActReason')?.value||'').trim();
    if(status==='rejected'&&!reason){this.toast('请填写驳回原因','warn');return;}
    const bonusInput=document.getElementById('rcActBonus');
    const reviewBonus=r.paymentMethod==='wire'?Number(bonusInput?.value||0):Number(r.bonusAmount||0);
    if(!Number.isFinite(reviewBonus)||reviewBonus<0){this.toast('请输入有效的赠送金额','warn');return;}
    const reviewedAt=new Date().toLocaleString('sv-SE').slice(0,19);
    if(r.dspLinked){
      try{
        const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null'),p=dsp?.recharges?.find(x=>x.id===id);
        const opened=this.reviewingRecharge;
        if(!p||p.status!=='pending'||!p.shot||p.balanceCredited){this.syncDspRecharges();this.toast('订单状态已更新，请刷新后查看','info');return;}
        if(!opened||opened.id!==id||opened.submissionId!==(p.submissionId||'')||opened.shotData!==(p.shotData||'')){this.syncDspRecharges();this.toast('付款凭证已更新，请重新打开审核','info');return;}
        const amount=Number(p.baseAmount??p.amount);if(!Number.isFinite(amount)||amount<=0)throw Error('invalid amount');
        p.status=status==='completed'?'approved':'rejected';p.reviewTime=reviewedAt;p.reviewOpinion=reason||(status==='completed'?'付款凭证审核通过，已完成入账':'');
        if(status==='completed'){
          const bonus=+reviewBonus.toFixed(2),credit=+(amount+bonus).toFixed(2);
          p.baseAmount=amount;p.bonusAmount=bonus;p.creditedAmount=credit;
          dsp.balance=+(Number(dsp.balance||0)+credit).toFixed(2);dsp.bonusBalance=+(Number(dsp.bonusBalance||0)+bonus).toFixed(2);p.balanceCredited=true;
          dsp.txns=dsp.txns||[];
          if(!dsp.txns.some(t=>t.rechargeId===id))dsp.txns.unshift({rechargeId:id,date:reviewedAt,type:'充值',method:'Wire Transfer',amount:credit,baseAmount:amount,bonusAmount:bonus});
        }
        localStorage.setItem('ht-dsp',JSON.stringify(dsp));
        this.syncDspRecharges();
      }catch(e){this.toast('审核结果保存失败，请重试','warn');return;}
    }else{
      // Manual OPS orders retain their existing review and crediting flow.
      try{const stored=JSON.parse(localStorage.getItem('ht-admin')||'null')?.recharges?.find(x=>x.id===id);if(stored&&stored.status!=='pending_review'){this.toast('该订单已审核，请刷新后查看','info');return;}}catch(e){}
      if(r.status!=='pending_review'||!['wire','manual'].includes(r.paymentMethod))return;
      r.status=status;r.reason=reason;r.reviewedAt=reviewedAt;if(status==='completed'&&r.paymentMethod==='wire')r.bonusAmount=+reviewBonus.toFixed(2);
      if(status==='completed'){
        r.completedAt=reviewedAt;r.actualAmount=r.amount;r.creditedAmount=+(Number(r.amount||0)+Number(r.bonusAmount||0)).toFixed(2);
        if(!r.balanceCredited){const account=DB.advertisers.find(a=>a.id===r.advertiserId)||DB.tenants.find(t=>t.id===r.advertiserId),credit=Number(r.creditedAmount||r.amount||0),bonus=Number(r.bonusAmount||0);if(account){account.balance=+(Number(account.balance||0)+credit).toFixed(2);account.bonusBalance=+(Number(account.bonusBalance||0)+bonus).toFixed(2);}if(r.paymentMethod==='manual'&&account?.dspLinked){try{const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null');if(dsp&&window.V1Workflow.keyMatch(account,dsp)){dsp.balance=+(Number(dsp.balance||0)+credit).toFixed(2);dsp.bonusBalance=+(Number(dsp.bonusBalance||0)+bonus).toFixed(2);dsp.txns=dsp.txns||[];if(!dsp.txns.some(t=>t.rechargeId===id))dsp.txns.unshift({rechargeId:id,date:reviewedAt,type:'充值',method:'手动充值',amount:credit,baseAmount:Number(r.amount||0),bonusAmount:bonus});localStorage.setItem('ht-dsp',JSON.stringify(dsp));}}catch(e){}}r.balanceCredited=true;}
      }
      this.save();
    }
    this.reviewingRecharge=null;this.closeModal();this.renderRecharge();
    this.toast(status==='completed'?'充值申请已通过并完成入账':'充值申请已驳回');
  },
  syncSspWithdrawals(){
    try{
      DB.withdrawals=DB.withdrawals||[];
      const ssp=JSON.parse(localStorage.getItem('ht-ssp')||'null');if(!ssp?.payments)return;
      const A=ssp.profile?.account||{},session=localStorage.getItem('54ads_session_ssp'),publisher=DB.tenants.find(t=>t.type==='ssp'&&t.user===session)||DB.tenants.find(t=>t.type==='ssp'&&t.email===A.email)||DB.tenants.find(t=>t.type==='ssp');
      let changed=false;ssp.payments.forEach((p,i)=>{const id=p.id||`WD-SSP-${String(i+1).padStart(5,'0')}`;if(!p.id){p.id=id;changed=true;}const old=DB.withdrawals.find(x=>x.id===id),item={id,publisherId:publisher?.id||'—',publisher:publisher?.org||A.companyName||`${A.firstName||''} ${A.lastName||''}`.trim()||'SSP 发布商',amount:Number(p.amount)||0,coin:p.method||'USDT',network:ssp.payout?.network||'TRC20',wallet:ssp.payout?.addr?`${ssp.payout.addr.slice(0,8)}••••${ssp.payout.addr.slice(-6)}`:'—',walletType:ssp.payout?.walletType==='exchange'?'交易所钱包':ssp.payout?.walletType==='individual'?'个人钱包':'公司钱包',applicant:`${A.firstName||''} ${A.lastName||''}`.trim()||publisher?.contact||'—',time:String(p.date||'').length===10?`${p.date} 10:00`:p.date,status:p.status||'pending',reason:p.reason||'',reviewer:p.reviewer||'',reviewedAt:p.reviewedAt||'',paidAt:p.paidAt||'',txHash:p.txHash||'',sspLinked:true};old?Object.assign(old,item):DB.withdrawals.unshift(item);});if(changed)localStorage.setItem('ht-ssp',JSON.stringify(ssp));
    }catch(e){}
  },
  withdrawalStatusBadge(status){const m={pending:['amber','待审核'],paid:['green','已到账'],rejected:['red','已拒绝']},v=m[status]||['gray',status||'—'];return `<span class="badge ${v[0]}">${v[1]}</span>`;},
  renderWithdrawals(){
    this.syncSspWithdrawals();const status=document.getElementById('wdStatusFilter')?.value||'',kw=(document.getElementById('wdSearch')?.value||'').trim().toLowerCase(),all=(DB.withdrawals||[]).filter(r=>(!status||r.status===status)&&(!kw||[r.id,r.publisher,r.publisherId,r.applicant].some(v=>String(v||'').toLowerCase().includes(kw)))),list=this.pageSlice(all,'withdraw');
    const body=document.getElementById('wdBody');if(!body)return;body.innerHTML=list.map(r=>`<tr><td class="mono cell-main">${r.id}</td><td><div class="cell-main">${r.publisher}</div><div class="cell-sub mono">${r.publisherId||'—'}</div></td><td><div class="cell-main">${r.coin} · ${r.network}</div><div class="cell-sub mono">${r.wallet}</div></td><td class="num cell-main">${fmtMoney(r.amount)}</td><td class="mono cell-sub">${this.formatDateTime(r.time)}</td><td>${this.withdrawalStatusBadge(r.status)}</td><td class="act"><div class="t-actions"><button class="btn btn-ghost btn-sm" onclick="App.openWithdrawalDetail('${r.id}')">查看</button>${r.status==='pending'?`<button class="btn btn-primary btn-sm" onclick="App.openWithdrawalReview('${r.id}')">审核</button>`:''}</div></td></tr>`).join('')||`<tr><td colspan="7"><div class="empty">${svg(I.cash)}<div>没有符合条件的提现申请</div></div></td></tr>`;
    document.getElementById('wdPending').textContent=`待审核 ${(DB.withdrawals||[]).filter(r=>r.status==='pending').length} 笔`;document.getElementById('withdrawPager').innerHTML=this.pagerHTML('withdraw',all.length);
  },
  withdrawalDetailRows(r){
    const v=x=>x||'<span class="cell-sub">—</span>';return `<div class="form-section-title">申请信息</div><div class="kv-row"><span class="kv-k">提现流水号</span><span class="kv-v mono">${r.id}</span></div><div class="kv-row"><span class="kv-k">发布商</span><span class="kv-v">${r.publisher} · <span class="mono">${r.publisherId}</span></span></div><div class="kv-row"><span class="kv-k">申请人</span><span class="kv-v">${v(r.applicant)}</span></div><div class="kv-row"><span class="kv-k">申请时间</span><span class="kv-v mono">${v(this.formatDateTime(r.time))}</span></div><div class="kv-row"><span class="kv-k">当前状态</span><span class="kv-v">${this.withdrawalStatusBadge(r.status)}</span></div><div class="form-section-title" style="margin-top:18px">资金与收款信息</div><div class="kv-row"><span class="kv-k">提现金额</span><span class="kv-v"><b>${fmtMoney(r.amount)}</b></span></div><div class="kv-row"><span class="kv-k">手续费</span><span class="kv-v">$0.00</span></div><div class="kv-row"><span class="kv-k">实际到账</span><span class="kv-v">${fmtMoney(r.amount)} ${r.coin}</span></div><div class="kv-row"><span class="kv-k">币种 / 网络</span><span class="kv-v">${r.coin} · ${r.network}</span></div><div class="kv-row"><span class="kv-k">钱包地址</span><span class="kv-v mono">${v(r.wallet)}</span></div><div class="kv-row"><span class="kv-k">钱包类型</span><span class="kv-v">${v(r.walletType)}</span></div><div class="form-section-title" style="margin-top:18px">审核与付款记录</div><div class="kv-row"><span class="kv-k">审核人</span><span class="kv-v">${v(r.reviewer)}</span></div><div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${v(r.reviewedAt)}</span></div>${r.status==='rejected'?`<div class="kv-row"><span class="kv-k">拒绝原因</span><span class="kv-v" style="color:var(--negative)">${v(r.reason)}</span></div>`:''}${r.status==='paid'?`<div class="kv-row"><span class="kv-k">付款时间</span><span class="kv-v mono">${v(r.paidAt)}</span></div><div class="kv-row"><span class="kv-k">链上 TxID</span><span class="kv-v mono" style="word-break:break-all">${v(r.txHash)}</span></div>`:''}`;
  },
  openWithdrawalDetail(id){const r=DB.withdrawals.find(x=>x.id===id);if(!r)return;this.modal(`<div class="modal-head"><div><h3>提现申请详情</h3><p>${r.id} · ${r.publisher}</p></div><div class="spacer"></div>${this.withdrawalStatusBadge(r.status)}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">${this.withdrawalDetailRows(r)}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button>${r.status==='pending'?`<button class="btn btn-primary" onclick="App.openWithdrawalReview('${r.id}')">去审核</button>`:''}</div>`,true);},
  openWithdrawalReview(id){const r=DB.withdrawals.find(x=>x.id===id);if(!r||r.status!=='pending')return;this.modal(`<div class="modal-head"><div><h3>审核提现申请</h3><p>${r.id} · ${r.publisher} · ${fmtMoney(r.amount)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">${this.withdrawalDetailRows(r)}<div class="field" style="margin-top:16px;margin-bottom:0"><label>审核意见（拒绝时必填）</label><textarea class="input" id="wdReviewReason" rows="3" placeholder="填写审核结论或拒绝原因"></textarea></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.submitWithdrawalReview('${id}','rejected')">拒绝</button><button class="btn btn-primary" onclick="App.submitWithdrawalReview('${id}','paid')">${svg(I.check)}通过并标记到账</button></div>`,true);},
  submitWithdrawalReview(id,status){
    const r=DB.withdrawals.find(x=>x.id===id);if(!r)return;const reason=(document.getElementById('wdReviewReason')?.value||'').trim();if(status==='rejected'&&!reason){this.toast('拒绝提现时必须填写审核意见','warn');return;}r.status=status;r.reason=reason;r.reviewer='当前审核员';r.reviewedAt='2026-08-18 17:45';if(status==='paid'){r.paidAt=r.reviewedAt;r.txHash=r.txHash||'6d2f93a74e8b51c09f32d5a10c8e49b726f4a871cf56d3b9e204718a63bf920d';}
    try{const ssp=JSON.parse(localStorage.getItem('ht-ssp')||'null'),p=ssp?.payments?.find(x=>x.id===id);if(p){p.status=status;p.reason=reason;p.reviewer=r.reviewer;p.reviewedAt=r.reviewedAt;if(status==='paid'){p.paidAt=r.paidAt;p.txHash=r.txHash;}else if(!p.refunded){ssp.balance=+(Number(ssp.balance||0)+Number(p.amount||0)).toFixed(2);p.refunded=true;}localStorage.setItem('ht-ssp',JSON.stringify(ssp));}}catch(e){}
    this.save();this.closeModal();this.renderWithdrawals();this.toast(status==='paid'?'提现审核已通过，结果已同步至 SSP':'提现申请已拒绝，金额已退回 SSP 账户余额');
  },
  renderConsume(){
    const searchEl = document.getElementById('consSearch');
    const kw = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const all = DB.consumes.filter(c=>!kw || c.adv.toLowerCase().includes(kw));
    const list = this.pageSlice(all, 'consume');
    document.getElementById('consBody').innerHTML = list.map(c=>`<tr>
      <td class="mono cell-sub">${c.time}</td><td class="cell-main">${c.adv}</td><td class="mono">${c.cid}</td>
      <td class="num" style="color:var(--negative)">-${fmtMoney(c.deduct)}</td><td class="num cell-main">${fmtMoney(c.after)}</td></tr>`).join('');
    document.getElementById('consumePager').innerHTML = this.pagerHTML('consume', all.length);
  },
};

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>App.init());
else App.init();

window.addEventListener('storage',e=>{if(e.key==='ht-dsp'){App.syncDspRecharges();const auditChanged=App.syncDspCreativeAudits();if(auditChanged){App.applyAuditSecurityChecks();App.save();}if(App.cur==='finance'&&App.finTab==='recharge'&&document.getElementById('rcBody'))App.renderRecharge();else if(App.cur==='audit'&&document.getElementById('auditBody'))App.renderAudit();}});

/* ===== RTA configuration center ===== */
(()=>{
  const A=App;
  const adCenter=NAV.find(group=>group.group==='广告中心');
  if(adCenter&&!adCenter.items.some(item=>item.id==='rta'))adCenter.items.push({id:'rta',label:'RTA 接入',ico:I.pulse,sub:'RTA 配置与广告主授权'});
  const escRta=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const clone=value=>JSON.parse(JSON.stringify(value));
  const defaultConfig=()=>({id:'RTA-PH-001',name:'Shopee 菲律宾 RTA',strategyName:'菲律宾投放策略',country:'PH',endpoint:'http://sg.aigomobi.com/rta',packageName:'shopeephall',user:'nasi',tokenMasked:'92bc********1dab',timeout:80,qps:500,positiveTtl:3600,negativeTtl:3600,fallback:'skip',status:'active',lastChecked:'2026-10-14 10:20',advertiserIds:[],metrics:{requests:128430,hitRate:68.4,allowRate:42.7,timeoutRate:0.6,p95:47}});
  A.ensureRtaConfigs=function(){
    const tenants=(DB.tenants||[]).filter(item=>item.type==='dsp');
    if(!Array.isArray(DB.rtaConfigs)){
      const configs=[];
      tenants.forEach(tenant=>(tenant.rta?.configs||[]).forEach(source=>{
        let config=configs.find(item=>item.id===source.id);
        if(!config){config={...clone(source),advertiserIds:[]};configs.push(config);}
        if(!config.advertiserIds.includes(tenant.id))config.advertiserIds.push(tenant.id);
      }));
      if(!configs.length){const demo=defaultConfig();if(tenants[0])demo.advertiserIds=[tenants[0].id];configs.push(demo);}
      DB.rtaConfigs=configs;
    }
    DB.rtaConfigs.forEach((config,index)=>{
      config.id=config.id||`RTA-${String(index+1).padStart(3,'0')}`;
      config.status=config.status==='disabled'?'disabled':'active';
      config.strategyName=config.strategyName||({PH:'菲律宾投放策略',MY:'马来西亚投放策略',SG:'新加坡投放策略'}[config.country]||config.country||'默认策略');
      config.advertiserIds=Array.isArray(config.advertiserIds)?[...new Set(config.advertiserIds.filter(id=>tenants.some(tenant=>tenant.id===id)))]:[];
      config.metrics=config.metrics||{requests:0,hitRate:0,allowRate:0,timeoutRate:0,p95:0};
    });
    this.applyRtaAuthorizations(false);
  };
  A.syncTenantRtaToDsp=function(tenant){
    try{
      const dsp=JSON.parse(localStorage.getItem('ht-dsp')||'null');if(!dsp)return;
      const account=dsp.profile?.account||{},session=localStorage.getItem('54ads_session_dsp'),active=(dsp.advertiserMemberships||[]).find(item=>item.id===dsp.activeAdvertiserId)||(dsp.advertiserMemberships||[]).find(item=>!['review','rejected'].includes(item.status));
      const matched=account.tenantId===tenant.id||account.advertiserId===tenant.id||tenant.advertiserSubjectId===dsp.activeAdvertiserId||(active?.name&&[tenant.org,tenant.advertiserSubjectName,tenant.legalName].includes(active.name))||(session&&tenant.user===session)||(account.email&&tenant.email===account.email)||(tenant.dspLinked===true&&(DB.tenants||[]).filter(item=>item.type==='dsp'&&item.dspLinked===true).length===1);
      if(!matched)return;
      dsp.rta=clone(tenant.rta||{enabled:false,configs:[]});dsp.rtaManagedByOps=true;dsp.rtaAdvertiserId=tenant.id;localStorage.setItem('ht-dsp',JSON.stringify(dsp));
    }catch(error){}
  };
  A.applyRtaAuthorizations=function(syncDsp=true){
    const configs=DB.rtaConfigs||[],tenants=(DB.tenants||[]).filter(item=>item.type==='dsp');
    tenants.forEach(tenant=>{
      const assigned=configs.filter(config=>config.status==='active'&&config.advertiserIds.includes(tenant.id));
      tenant.rta={enabled:assigned.length>0,configs:clone(assigned)};
      if(syncDsp)this.syncTenantRtaToDsp(tenant);
    });
    DB.rta=tenants.find(tenant=>tenant.rta.enabled)?.rta||{enabled:false,configs:[]};
  };
  const oldLoad=A.load;
  A.load=function(){oldLoad.call(this);this.ensureRtaConfigs();this.save();};
  const rtaTtlHours=seconds=>Number((Number(seconds)/3600).toFixed(8));
  A.rtaConfigBadge=function(config){return config.status==='active'?'<span class="badge green">运行中</span>':'<span class="badge gray">已停用</span>';};
  A.rtaAuthorizedNames=function(config){const tenants=(DB.tenants||[]).filter(item=>item.type==='dsp'&&config.advertiserIds.includes(item.id));return tenants.map(item=>item.org);};
  A.view_rta=function(){
    this.ensureRtaConfigs();
    const configs=DB.rtaConfigs||[],active=configs.filter(item=>item.status==='active').length,authorized=new Set(configs.flatMap(item=>item.advertiserIds||[])).size;
    const rows=configs.map(config=>{const names=this.rtaAuthorizedNames(config),metrics=config.metrics||{};return `<tr><td><div class="cell-main">${escRta(config.name)}</div><div class="cell-sub mono">${escRta(config.id)}</div></td><td><span class="badge blue">${escRta(config.strategyName||config.country||'—')}</span></td><td><div class="cell-main mono">${escRta(config.packageName)}</div><div class="cell-sub mono rta-endpoint-cell">${escRta(config.endpoint)}</div></td><td><div class="cell-main">${names.length} 个广告主</div><div class="cell-sub rta-auth-names">${escRta(names.slice(0,3).join('、')||'尚未授权')}${names.length>3?` 等 ${names.length} 个`:''}</div></td><td><div class="cell-main">${rtaTtlHours(config.positiveTtl)} 小时 / ${rtaTtlHours(config.negativeTtl)} 小时</div><div class="cell-sub">放行 / 不放行</div></td><td><div class="cell-main">${Number(metrics.hitRate||0)}%</div><div class="cell-sub">缓存命中率</div></td><td>${this.rtaConfigBadge(config)}</td><td><div class="ops-rta-toggle-wrap"><label class="ops-rta-switch"><input type="checkbox" ${config.status==='active'?'checked':''} onchange="App.toggleRtaConfig('${config.id}',this.checked)"><i></i></label></div></td><td class="act"><button class="btn btn-ghost btn-sm" onclick="App.testRtaConfig('${config.id}')">测试</button><button class="btn btn-ghost btn-sm" onclick="App.openRtaConfig('${config.id}')">编辑</button></td></tr>`;}).join('');
    return `<div class="page-head"><div><h1>RTA 接入</h1><p>统一维护 RTA 配置，并授权给指定广告主使用</p></div><div class="spacer"></div><button class="btn btn-primary" onclick="App.openRtaConfig()">${svg(I.plus)}新增</button></div><div class="grid cols-3 ops-rta-summary"><div class="card kpi"><div class="kpi-label">RTA 配置</div><div class="kpi-val">${configs.length}</div><div class="kpi-foot"><span>独立维护接入参数</span></div></div><div class="card kpi"><div class="kpi-label">运行中配置</div><div class="kpi-val">${active}</div><div class="kpi-foot"><span>停用后隐藏 DSP 新建配置入口</span></div></div><div class="card kpi"><div class="kpi-label">已授权广告主</div><div class="kpi-val">${authorized}</div><div class="kpi-foot"><span>可为同一配置授权多个广告主</span></div></div></div><div class="card ops-rta-list"><div class="card-head"><div><h3>RTA 配置列表</h3><p class="cell-sub">不同配置可分别授权给不同广告主使用</p></div></div><div class="table-wrap"><table><thead><tr><th>配置名称</th><th>策略名称</th><th>接入参数</th><th>授权广告主</th><th>缓存 TTL</th><th>缓存命中</th><th>状态</th><th><span class="ops-rta-th-tip">启停 <span class="tip-icon" tabindex="0" role="button" aria-label="启停说明" data-tip="开启后，被授权广告主在 DSP 新建或编辑广告组时，会显示“启用 RTA 人群判断”配置区域，区域内开关默认关闭。关闭后，该配置区域将隐藏；已创建的广告组、正在投放的任务及历史数据不受影响。">&#9432;</span></span></th><th class="act">操作</th></tr></thead><tbody>${rows||'<tr><td colspan="9"><div class="empty">暂无 RTA 配置，请点击右上角“新增”。</div></td></tr>'}</tbody></table></div></div>`;
  };
  A.rtaAdvertiserOptions=function(selected=[]){
    return (DB.tenants||[]).filter(item=>item.type==='dsp').map(tenant=>`<label class="rta-auth-option" data-search="${escRta(`${tenant.org} ${tenant.id} ${tenant.email||''}`.toLowerCase())}"><input type="checkbox" name="rtaAdvertiser" value="${tenant.id}" ${selected.includes(tenant.id)?'checked':''}><span><b>${escRta(tenant.org)}</b><small>${escRta(tenant.id)}${tenant.email?` · ${escRta(tenant.email)}`:''}</small></span></label>`).join('');
  };
  A.filterRtaAdvertisers=function(value){const keyword=String(value||'').trim().toLowerCase();document.querySelectorAll('.rta-auth-option').forEach(item=>item.style.display=!keyword||item.dataset.search.includes(keyword)?'flex':'none');};
  A.openRtaConfig=function(configId){
    const config=(DB.rtaConfigs||[]).find(item=>item.id===configId),editing=!!config,current=config||{name:'',strategyName:'',endpoint:'',packageName:'',user:'',tokenMasked:'尚未设置',timeout:80,qps:500,positiveTtl:3600,negativeTtl:3600,fallback:'skip',status:'active',advertiserIds:[]};
    this.modal(`<div class="modal-head"><div><h3>${editing?'编辑 RTA':'新增 RTA'}</h3><p>配置接入参数并授权给指定广告主</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="notice info" style="margin-bottom:16px">密钥由 OPS 统一保管；只有被授权的广告主才能在 DSP 广告组中启用该 RTA 配置。</div><div class="input-row"><div class="field"><label>配置名称<span class="req">*</span></label><input class="input" id="rtaName" value="${escRta(current.name)}" placeholder="如：Shopee 菲律宾 RTA"></div><div class="field"><label>策略名称<span class="req">*</span></label><input class="input" id="rtaStrategyName" value="${escRta(current.strategyName||current.country||'')}" placeholder="如：菲律宾投放策略" autocomplete="off"><div class="hint">用于识别该 RTA 配置对应的人群判断策略</div></div></div><div class="field"><label>RTA Endpoint<span class="req">*</span></label><input class="input mono" id="rtaEndpoint" value="${escRta(current.endpoint)}" placeholder="https://example.com/rta"></div><div class="input-row"><div class="field"><label>package_name<span class="req">*</span></label><input class="input mono" id="rtaPackage" value="${escRta(current.packageName)}"></div><div class="field"><label>user<span class="req">*</span></label><input class="input mono" id="rtaUser" value="${escRta(current.user)}"></div></div><div class="field"><label>token${editing?'':'<span class="req">*</span>'}</label><input class="input mono" id="rtaToken" type="password" placeholder="${editing?'留空表示不更换':'请输入客户提供的 token'}"><div class="hint">当前：${escRta(current.tokenMasked)}</div></div><div class="input-row"><div class="field"><label>超时阈值（ms）</label><input class="input" id="rtaTimeout" type="number" value="${current.timeout}"></div><div class="field"><label>QPS 上限</label><input class="input" id="rtaQps" type="number" value="${current.qps}"></div></div><div class="input-row"><div class="field"><label>放行缓存 TTL（小时） <span class="tip-icon" tabindex="0" data-tip="当 RTA 返回放行时，在该时长内缓存该设备的放行结果；数值越大，请求量越少，但人群结果更新会更慢。">&#9432;</span></label><input class="input" id="rtaPositive" type="number" min="0" step="any" value="${rtaTtlHours(current.positiveTtl)}"></div><div class="field"><label>不放行缓存 TTL（小时） <span class="tip-icon" tabindex="0" data-tip="当 RTA 返回不放行时，在该时长内缓存该设备的不放行结果；数值越大，请求量越少，但设备重新获得投放资格后的生效会更慢。">&#9432;</span></label><input class="input" id="rtaNegative" type="number" min="0" step="any" value="${rtaTtlHours(current.negativeTtl)}"></div></div><div class="input-row"><div class="field"><label>异常降级策略</label><select class="select" id="rtaFallback"><option value="skip" ${current.fallback==='skip'?'selected':''}>跳过竞价（推荐）</option><option value="allow" ${current.fallback==='allow'?'selected':''}>继续竞价</option></select></div><div class="field"><label>配置状态</label><select class="select" id="rtaStatus"><option value="active" ${current.status==='active'?'selected':''}>运行中</option><option value="disabled" ${current.status==='disabled'?'selected':''}>停用</option></select></div></div><div class="rta-auth-section"><div class="form-section-title">授权广告主<span class="req">*</span></div><input class="input" placeholder="搜索广告主名称、ID 或邮箱" oninput="App.filterRtaAdvertisers(this.value)"><div class="rta-auth-list">${this.rtaAdvertiserOptions(current.advertiserIds||[])||'<div class="empty">暂无可授权的广告主</div>'}</div></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><div class="spacer"></div><button class="btn btn-primary" onclick="App.saveRtaConfig('${configId||''}')">保存配置</button></div>`,true);
  };
  A.saveRtaConfig=function(configId){
    const value=id=>(document.getElementById(id)?.value||'').trim(),advertiserIds=[...document.querySelectorAll('input[name="rtaAdvertiser"]:checked')].map(input=>input.value);
    if(!value('rtaName')||!value('rtaStrategyName')||!value('rtaEndpoint')||!value('rtaPackage')||!value('rtaUser')||(!configId&&!value('rtaToken'))){this.toast('请完整填写 RTA 必填项','warn');return;}
    if(!advertiserIds.length){this.toast('请至少授权一个广告主','warn');return;}
    const positiveTtl=Math.round(Number(value('rtaPositive'))*3600),negativeTtl=Math.round(Number(value('rtaNegative'))*3600);
    if(!Number.isSafeInteger(positiveTtl)||positiveTtl<1||!Number.isSafeInteger(negativeTtl)||negativeTtl<1){this.toast('缓存时间须为有效的正数（小时），且不少于 1 秒','warn');return;}
    let config=(DB.rtaConfigs||[]).find(item=>item.id===configId);
    if(!config){config=defaultConfig();config.id='RTA-'+String(Date.now()).slice(-8);DB.rtaConfigs.unshift(config);}
    const token=value('rtaToken');Object.assign(config,{name:value('rtaName'),strategyName:value('rtaStrategyName'),endpoint:value('rtaEndpoint'),packageName:value('rtaPackage'),user:value('rtaUser'),timeout:Number(value('rtaTimeout'))||80,qps:Number(value('rtaQps'))||500,positiveTtl,negativeTtl,fallback:value('rtaFallback'),status:value('rtaStatus'),advertiserIds});if(token)config.tokenMasked=`${token.slice(0,4)}********${token.slice(-4)}`;
    this.applyRtaAuthorizations(true);this.save();this.closeModal();this.go('rta');this.toast('RTA 配置已保存');
  };
  A.toggleRtaConfig=function(configId,enabled){const config=(DB.rtaConfigs||[]).find(item=>item.id===configId);if(!config)return;config.status=enabled?'active':'disabled';this.applyRtaAuthorizations(true);this.save();this.go('rta');this.toast(enabled?'RTA 配置已启用':'RTA 配置已停用');};
  A.testRtaConfig=function(configId){const config=(DB.rtaConfigs||[]).find(item=>item.id===configId);if(!config)return;config.lastChecked=new Date().toLocaleString('sv-SE').slice(0,16);config.status='active';this.applyRtaAuthorizations(true);this.save();this.go('rta');this.toast('连接测试通过：47 ms');};
  const style=document.createElement('style');style.textContent=`.ops-rta-summary{gap:14px;margin-bottom:16px}.ops-rta-summary .kpi{min-height:122px}.ops-rta-list{overflow:hidden}.ops-rta-list .card-head{min-height:64px}.ops-rta-list td{vertical-align:middle}.ops-rta-list .ops-rta-toggle-wrap{margin-left:0}.ops-rta-th-tip{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.ops-rta-th-tip .tip-icon{display:inline-flex;color:var(--muted);font-size:13px;line-height:1;outline:none}.ops-rta-th-tip .tip-icon:hover,.ops-rta-th-tip .tip-icon:focus{color:var(--accent)}.ops-rta-list .mono{max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rta-endpoint-cell{max-width:260px}.rta-auth-names{max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ops-rta-toggle-wrap{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted)}.ops-rta-switch{position:relative;display:inline-flex}.ops-rta-switch input{position:absolute;opacity:0;pointer-events:none}.ops-rta-switch i{position:relative;width:42px;height:24px;border-radius:999px;background:#cbd5e1;cursor:pointer;transition:.2s}.ops-rta-switch i:after{content:'';position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(15,23,42,.2);transition:.2s}.ops-rta-switch input:checked+i{background:var(--accent)}.ops-rta-switch input:checked+i:after{transform:translateX(18px)}.rta-auth-section{margin-top:4px;padding-top:16px;border-top:1px solid var(--line)}.rta-auth-list{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:230px;margin-top:10px;padding:8px;border:1px solid var(--line);border-radius:10px;overflow:auto;background:var(--soft)}.rta-auth-option{display:flex;align-items:flex-start;gap:9px;padding:10px;border:1px solid transparent;border-radius:8px;background:var(--surface);cursor:pointer}.rta-auth-option:hover{border-color:rgba(79,70,229,.28)}.rta-auth-option input{margin-top:3px}.rta-auth-option span{min-width:0}.rta-auth-option b,.rta-auth-option small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rta-auth-option small{margin-top:3px;color:var(--muted);font-size:11px}@media(max-width:980px){.ops-rta-summary,.rta-auth-list{grid-template-columns:1fr}.ops-rta-list .table-wrap{overflow-x:auto}}`;document.head.append(style);
})();
