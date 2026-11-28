/* ===================================================================
   HilltopAds · SSP 发布商平台  交互逻辑
   纯前端模拟数据，无后端依赖
   =================================================================== */

/* ---------- 图标库 ---------- */
const I = {
  dash:'<path d="M3 13h8V3H3zM13 21h8V8h-8zM13 3v3h8V3zM3 21h8v-5H3z"/>',
  site:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  zone:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  report:'<path d="M3 3v18h18"/><path d="m7 14 3-3 3 3 5-5"/>',
  cash:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M2 10h2M20 10h2"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M12 8C12 5 9 3 7.5 4.5S8 8 12 8M12 8c0-3 3-5 4.5-3.5S16 8 12 8"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9 4.6a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  click:'<path d="m9 9 5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2 8 5M5.2 5.2 7 7M2.2 7.2 5 8"/>',
  money:'<circle cx="12" cy="12" r="10"/><path d="M12 6v12M15 9.5C15 8 13.7 7 12 7s-3 1-3 2.3 1.3 1.9 3 2.2 3 .9 3 2.3-1.3 2.2-3 2.2-3-1-3-2.5"/>',
  fill:'<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="5" width="3" height="13"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  play:'<polygon points="5 3 19 12 5 21"/>',
  arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/>',
  pop:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6v6"/><path d="m9 15 6-6"/>',
  push:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  banner:'<rect x="3" y="6" width="18" height="6" rx="1"/><rect x="3" y="15" width="11" height="3" rx="1"/>',
  native:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m4 16 4-3 3 2 4-4 5 4"/>',
  video:'<rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 15 12 10 15"/>',
  link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  app:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  h5:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M6 6h12"/><path d="m10 11-1.5 4M14 11l1.5 4M12 11v4"/>',
  splash:'<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="m9 10 3 3 3-3"/><path d="M5 6h14"/>',
  inter:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="7.5" y="8" width="9" height="8" rx="1"/>',
  reward:'<polygon points="12 3 14.5 8.5 20.5 9 16 13 17.5 19 12 15.8 6.5 19 8 13 3.5 9 9.5 8.5"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 9l5-5 5 5M12 4v12"/>',
  micon:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  text:'<path d="M4 7h16M4 12h16M4 17h10"/>',
  bbanner:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 11h18"/><circle cx="8" cy="8" r="1"/>',
  rect:'<rect x="4" y="6" width="16" height="12" rx="2"/>',
  feed:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M3 16l5-3 4 2 4-4 5 4"/>',
};
function svg(p, w){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`; }

/* ---------- 模拟数据 ---------- */
const FMT = {
  pop:   {name:'弹窗 Popunder', ico:I.pop,    color:'#1f9d76', bg:'#e6f6f0'},
  push:  {name:'推送通知 Push', ico:I.push,   color:'#2f6fed', bg:'#e8f0fe'},
  ipp:   {name:'页内推送 In-Page Push', ico:I.push, color:'#8b5cf6', bg:'#efeafe'},
  banner:{name:'横幅广告 IMAGE/GIF · 728×90 · 320×50 · 320×100 · 700×300 · 720×150 · 700×200', ico:I.banner, color:'#d99a00', bg:'#fdf3da'},
  native:{name:'原生 Native',   ico:I.native, color:'#e0584b', bg:'#fdeceb'},
  video: {name:'视频 Video (VAST)', ico:I.video, color:'#0ea5a3', bg:'#defafa'},
  link:  {name:'直链 Direct Link', ico:I.link, color:'#64748b', bg:cssVar('--grid')},
  splash:{name:'开屏 Splash', ico:I.splash, color:'#0ea5a3', bg:'#defafa'},
  inter: {name:'插屏 Interstitial', ico:I.inter, color:'#8b5cf6', bg:'#efeafe'},
  reward:{name:'激励视频 Rewarded', ico:I.reward, color:'#e0584b', bg:'#fdeceb'},
  // —— App / H5 专属广告格式（名称后段为可选尺寸，用于创建广告位时的尺寸提示）——
  mbanner:{name:'移动标准横幅 320×50 · 300×50 · 300×100 · 320×100', ico:I.banner, color:'#d99a00', bg:'#fdf3da'},
  bbanner:{name:'大图横幅 700×300 · 720×150 · 720×90', ico:I.bbanner, color:'#2f6fed', bg:'#e8f0fe'},
  rect:   {name:'矩形广告 IMAGE/GIF/VIDEO · 300×250', ico:I.rect, color:'#1f9d76', bg:'#e6f6f0'},
  micon:  {name:'图标位 IMAGE/GIF · 200×200', ico:I.micon, color:'#8b5cf6', bg:'#efeafe'},
  feed:   {name:'信息流广告 IMAGE/GIF/VIDEO · 700×300 · 512×512 · 270×480 · 200×200', ico:I.feed, color:'#e0584b', bg:'#fdeceb'},
  splashimg:{name:'开屏 IMAGE/GIF/VIDEO · 1080×1920 · 750×1624', ico:I.splash, color:'#0ea5a3', bg:'#defafa'},
  text:   {name:'文字广告 TEXT · 最大 300 字符', ico:I.text, color:'#64748b', bg:'#eef1f5'},
};

/* ---------- 流量来源类型 ---------- */
const SRC = {
  web: {name:'网站', label:'Website · 桌面/移动网页', ico:I.site, color:'#1f9d76', bg:'#e6f6f0'},
  app: {name:'App', label:'移动应用 · Android/iOS SDK', ico:I.app, color:'#5b5bf0', bg:'#ecedfe'},
  h5:  {name:'H5', label:'移动网页 · WAP/小程序', ico:I.h5, color:'#d99a00', bg:'#fdf3da'},
};
// 各来源支持的广告格式；与 DSP 系统保持一致
const SRC_FMT = {
  web: ['micon','banner','feed','splashimg','rect','text'],
  h5:  ['micon','banner','feed','splashimg','rect','text'],
  app: ['micon','banner','feed','splashimg','rect','text'],
};
const srcOf = host => (DB.sites.find(s=>s.host===host)||{}).type || 'web';

/* ---------- 通知类型元数据 ---------- */
const WARN_ICO = '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>';
const NOTIF = {
  payout:  {label:'财务', ico:I.cash,  color:'#1f9d76', bg:'#e6f6f0'},
  alert:   {label:'预警', ico:WARN_ICO, color:'#e0584b', bg:'#fdeceb'},
  revenue: {label:'收益', ico:I.money, color:'#2f6fed', bg:'#e8f0fe'},
  referral:{label:'推荐', ico:I.gift,  color:'#d99a00', bg:'#fdf3da'},
  system:  {label:'系统', ico:I.cog,   color:'#64748b', bg:'#eef1f5'},
};
// 目标人群列表 [代码, 名称]
const AUD_LIST = [
  ['new', '新用户'],
  ['active', '活跃用户'],
  ['high', '高价值用户'],
  ['return', '回流用户'],
  ['lookalike', '相似人群'],
];
// 接入媒体定向 / 定价用的国家列表 [代码, 名称, 默认计费价, 默认底价]
const GEO_LIST = [
  ['US','🇺🇸 美国', 3.50, 2.00],
  ['IN','🇮🇳 印度', 0.45, 0.25],
  ['BR','🇧🇷 巴西', 0.70, 0.40],
  ['DE','🇩🇪 德国', 2.40, 1.50],
  ['GB','🇬🇧 英国', 2.30, 1.40],
  ['ID','🇮🇩 印尼', 0.38, 0.20],
];
// 公司组织树（账号配置左侧目录）
const ORG = { name:'54Ads 传媒', children:[
  { name:'广告变现中心', children:[ {name:'综合媒体部'}, {name:'游戏发行部'}, {name:'短视频运营部'} ] },
  { name:'内容业务中心', children:[ {name:'阅读业务部'}, {name:'健康业务部'}, {name:'电商业务部'} ] },
] };
// 收集某节点下所有叶子部门名
function orgLeaves(node){
  if(!node.children) return [node.name];
  return node.children.flatMap(orgLeaves);
}
// 账号所属部门下拉：上级部门作为分组，下级部门作为可选项
function orgDeptOptions(selected){
  return (ORG.children || []).map(parent => `
    <optgroup label="${parent.name}">
      ${(parent.children || []).map(child => `<option value="${child.name}" ${child.name===selected?'selected':''}>└─ ${child.name}</option>`).join('')}
    </optgroup>`).join('');
}

const DB = {
  sites: [
    {id:'S-1042', host:'techreview.io', code:'WEB-TRV01', dept:'综合媒体部', created:'2025-11-08', type:'web', cat:'科技/数码', status:'active', zones:5, today:128.44, ecpm:2.18, traffic:'桌面+移动'},
    {id:'S-1048', host:'streamflix-hub.com', code:'WEB-SFX02', dept:'综合媒体部', created:'2025-12-15', type:'web', cat:'流媒体/影视', status:'active', zones:7, today:341.90, ecpm:3.64, traffic:'移动为主'},
    {id:'A-2031', host:'GameBox 游戏盒子', code:'APP-GMB01', dept:'游戏发行部', created:'2026-01-20', type:'app', platform:'Android', bundle:'com.gamebox.android', cat:'游戏', status:'active', zones:3, today:512.30, ecpm:5.12, traffic:'Android'},
    {id:'A-2044', host:'ClipShort 短视频', code:'APP-CLP01', dept:'短视频运营部', created:'2026-02-11', type:'app', platform:'iOS', bundle:'com.clipshort.ios', cat:'短视频', status:'active', zones:1, today:288.60, ecpm:4.30, traffic:'iOS'},
    {id:'H-3012', host:'m.novelhub.net', code:'H5-NVL01', dept:'阅读业务部', created:'2026-03-03', type:'h5', cat:'小说/阅读', status:'active', zones:1, today:142.10, ecpm:1.95, traffic:'移动 H5'},
    {id:'S-1051', host:'dailygamenews.net', code:'WEB-DGN03', dept:'游戏发行部', created:'2026-03-27', type:'web', cat:'游戏', status:'active', zones:4, today:96.12, ecpm:1.87, traffic:'桌面为主'},
    {id:'A-2050', host:'FitTrack 健身', code:'APP-FIT01', dept:'健康业务部', created:'2026-05-09', type:'app', platform:'Android', bundle:'com.fittrack.app', cat:'健康', status:'paused', zones:0, today:0, ecpm:0, traffic:'Android'},
    {id:'H-3020', host:'m.dealfinder.shop', code:'H5-DLF02', dept:'电商业务部', created:'2026-05-22', type:'h5', cat:'电商', status:'paused', zones:0, today:0, ecpm:2.40, traffic:'移动 H5'},
  ],
  zones: [
    {id:'Z-88301', name:'首页横幅广告', site:'streamflix-hub.com', src:'web', fmt:'banner', size:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200', status:'active', imps:842910, rev:1842.30, ecpm:2.19, fill:96.4},
    {id:'Z-88302', name:'播放页横幅广告', site:'streamflix-hub.com', src:'web', fmt:'banner', size:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200', status:'active', imps:421044, rev:1203.10, ecpm:2.86, fill:99.1},
    {id:'Z-88210', name:'文章页矩形广告', site:'techreview.io', src:'web', fmt:'rect', size:'300×250 / 336×280', status:'active', imps:188220, rev:512.66, ecpm:2.72, fill:91.7},
    {id:'Z-88211', name:'侧栏图标位', site:'techreview.io', src:'web', fmt:'micon', size:'200×200', status:'active', imps:301880, rev:298.40, ecpm:0.99, fill:88.2},
    {id:'Z-90011', name:'启动开屏', site:'GameBox 游戏盒子', src:'app', fmt:'splashimg', size:'1080×1920 / 750×1624', status:'active', imps:120400, rev:616.45, ecpm:5.12, fill:97.8},
    {id:'Z-90012', name:'关卡信息流广告', site:'GameBox 游戏盒子', src:'app', fmt:'feed', size:'700×300 / 512×512 / 270×480 / 200×200', status:'active', imps:240800, rev:842.20, ecpm:3.50, fill:95.0},
    {id:'Z-90013', name:'复活文字广告', site:'GameBox 游戏盒子', src:'app', fmt:'text', size:'最多 300 字', status:'active', imps:88200, rev:1102.50, ecpm:12.50, fill:88.4},
    {id:'Z-91020', name:'短视频信息流广告', site:'ClipShort 短视频', src:'app', fmt:'feed', size:'700×300 / 512×512 / 270×480 / 200×200', status:'active', imps:310500, rev:744.80, ecpm:2.40, fill:93.1},
    {id:'Z-92005', name:'阅读页横幅广告', site:'m.novelhub.net', src:'h5', fmt:'banner', size:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200', status:'active', imps:165300, rev:312.40, ecpm:1.89, fill:96.0},
    {id:'Z-88150', name:'攻略页矩形广告', site:'dailygamenews.net', src:'web', fmt:'rect', size:'300×250 / 336×280', status:'active', imps:255300, rev:441.20, ecpm:1.73, fill:94.0},
    {id:'Z-88410', name:'播放页开屏', site:'streamflix-hub.com', src:'web', fmt:'splashimg', size:'1080×1920 / 750×1624', status:'active', imps:96440, rev:610.50, ecpm:6.33, fill:82.5},
  ],
  geo: [
    {c:'美国 US', flag:'🇺🇸', imps:1240000, rev:3120.5, ecpm:2.52},
    {c:'印度 IN', flag:'🇮🇳', imps:2890000, rev:1180.2, ecpm:0.41},
    {c:'巴西 BR', flag:'🇧🇷', imps:980000, rev:640.8, ecpm:0.65},
    {c:'德国 DE', flag:'🇩🇪', imps:420000, rev:910.4, ecpm:2.17},
    {c:'印尼 ID', flag:'🇮🇩', imps:1520000, rev:520.3, ecpm:0.34},
    {c:'英国 GB', flag:'🇬🇧', imps:360000, rev:788.0, ecpm:2.19},
  ],
  payments: [
    {date:'2026-06-01', method:'USDT', amount:2840.55, status:'paid'},
    {date:'2026-05-01', method:'USDT', amount:3120.10, status:'paid'},
    {date:'2026-04-01', method:'USDT', amount:2410.88, status:'paid'},
    {date:'2026-03-01', method:'USDT', amount:5012.40, status:'paid'},
    {date:'2026-02-01', method:'USDT', amount:1980.20, status:'paid'},
    {date:'2026-01-01', method:'USDT', amount:2240.66, status:'paid'},
    {date:'2025-12-01', method:'USDT', amount:1760.30, status:'paid'},
    {date:'2025-11-01', method:'USDT', amount:2890.15, status:'paid'},
    {date:'2025-10-01', method:'USDT', amount:1520.00, status:'paid'},
    {date:'2025-09-01', method:'USDT', amount:2105.48, status:'paid'},
  ],
  earnings: [
    {id:'ER-26061801',date:'2026-06-18 23:59',source:'广告收益',detail:'streamflix-hub.com · 播放页横幅广告',amount:1284.36,status:'settled'},
    {id:'ER-26061701',date:'2026-06-17 23:59',source:'广告收益',detail:'GameBox 游戏盒子 · 启动开屏',amount:962.80,status:'settled'},
    {id:'ER-26061601',date:'2026-06-16 23:59',source:'广告收益',detail:'techreview.io · 文章页矩形广告',amount:746.42,status:'settled'},
    {id:'ER-26061501',date:'2026-06-15 23:59',source:'广告收益',detail:'m.novelhub.net · 阅读页横幅广告',amount:1108.64,status:'settled'},
    {id:'ER-26061301',date:'2026-06-13 23:59',source:'广告收益',detail:'ClipShort 短视频 · 信息流广告',amount:1450.10,status:'settled'},
    {id:'ER-26061201',date:'2026-06-12 23:59',source:'广告收益',detail:'dailygamenews.net · 攻略页矩形广告',amount:990.00,status:'settled'}
  ],
  // 收款配置：仅支持 USDT 单一币种
  payout: { coin:'USDT', network:'TRC20', addr:'TQ1a7b9f2x8c4d6e2g9h1k3m5n7p0q2x', walletType:'company', label:'公司财务钱包', bound:false, min:20, eta:'1-24 小时' },
  balance: 4218.66,
  pending: 1842.30,
  refEarn: 312.40,
  refCount: 8,
  // 近 7 日收益趋势（按来源拆分；rev=收益 USD，imp=展示 M）web+app+h5 ≈ all
  trend: {
    days: ['06-12','06-13','06-14','06-15','06-16','06-17','06-18'],
    all: { rev:[410,468,392,540,505,612,566], imp:[1.9,2.1,1.8,2.3,2.2,2.6,2.4] },
    web: { rev:[182,201,170,233,210,250,228], imp:[0.90,1.00,0.85,1.10,1.00,1.20,1.05] },
    app: { rev:[176,201,162,228,225,278,265], imp:[0.70,0.80,0.70,0.85,0.90,1.00,0.95] },
    h5:  { rev:[52,66,60,79,70,84,73],        imp:[0.30,0.30,0.25,0.35,0.30,0.40,0.40] },
  },
  // Top 广告主近 7 日消耗排名
  topAds: [
    {name:'Nova Casino',     cat:'iGaming',   spend:4820.50, t:'up',   d:'18%'},
    {name:'SwiftVPN',        cat:'工具 / VPN', spend:3120.80, t:'up',   d:'9%'},
    {name:'CryptoTrade Pro', cat:'金融',       spend:2640.20, t:'down', d:'4%'},
    {name:'MegaWin Slots',   cat:'iGaming',   spend:1980.60, t:'up',   d:'22%'},
    {name:'ShopDeal',        cat:'电商',       spend:1450.10, t:'down', d:'7%'},
  ],
  // 余额预警：广告主账户余额偏低（按预计可用天数升序）level: high/mid/low
  balanceAlerts: [
    {name:'MegaWin Slots',   bal:182.40,  daily:280, level:'high'},
    {name:'SwiftVPN',        bal:430.90,  daily:445, level:'high'},
    {name:'ShopDeal',        bal:760.20,  daily:207, level:'mid'},
    {name:'CryptoTrade Pro', bal:1240.50, daily:377, level:'mid'},
    {name:'Nova Casino',     bal:3120.00, daily:688, level:'low'},
  ],
  // 消息通知
  notifications: [
    {id:1, type:'payout',   title:'提现已到账',         desc:'$2,840.55 已通过 USDT (TRC20) 成功到账。', time:'10 分钟前',  read:false},
    {id:2, type:'alert',    title:'广告位填充率异常',   desc:'「首页横幅广告」近 1 小时填充率跌至 61%，建议检查广告源。', time:'1 小时前', read:false},
    {id:3, type:'revenue',  title:'昨日收益日报',       desc:'昨日总收益 $612.00，环比 +21.2%，平均 eCPM $2.41。', time:'今天 08:00', read:false},
    {id:5, type:'system',   title:'新增广告格式上线',   desc:'图标位、横幅广告、信息流广告、开屏、矩形广告和文字广告已支持。', time:'06-16',     read:true},
    {id:6, type:'system',   title:'结算周期提醒',       desc:'本月结算将于 07-01 自动出款，请确认 USDT 收款地址。', time:'06-15',  read:true},
  ],
  // 推荐返佣下线明细
  referrals: [
    {user:'pub_marco', role:'发布商', date:'2026-02-11', rev:1280.4},
    {user:'adv_orion', role:'广告商', date:'2026-03-02', rev:840.2},
    {user:'pub_dev99', role:'发布商', date:'2026-04-18', rev:410.0},
    {user:'adv_lumen', role:'广告商', date:'2026-05-21', rev:96.5},
    {user:'pub_sora',  role:'发布商', date:'2026-05-29', rev:612.8},
    {user:'adv_nova',  role:'广告商', date:'2026-06-03', rev:248.1},
    {user:'pub_kira',  role:'发布商', date:'2026-06-09', rev:178.6},
    {user:'adv_zen',   role:'广告商', date:'2026-06-14', rev:54.2},
    {user:'pub_mira',  role:'发布商', date:'2026-06-18', rev:322.9},
  ],
  // 白标基本信息配置
  profile: { company:'54Ads', lang:'zh-CN', logo:'', accent:'#1f9d76' },
  // RBAC 角色
  roles: [
    {id:'admin',  name:'超级管理员', desc:'全部权限，含成员与角色管理', perms:['媒体管理','广告位管理','数据报表','财务收款','成员管理','角色配置']},
    {id:'op',     name:'运营',       desc:'媒体 / 广告位 / 报表管理',     perms:['媒体管理','广告位管理','数据报表']},
    {id:'finance',name:'财务',       desc:'财务收款与提现、报表只读',     perms:['财务收款','数据报表(只读)']},
    {id:'viewer', name:'只读',       desc:'仅查看仪表盘与报表',           perms:['仪表盘','数据报表(只读)']},
  ],
  // 账号
  accounts: [
    {user:'victor',   role:'超级管理员', post:'管理岗', status:'active',  created:'2025-11-08', dept:'综合媒体部'},
    {user:'lily.op',  role:'运营',       post:'普通岗', status:'active',  created:'2026-01-12', dept:'游戏发行部'},
    {user:'kenny.g',  role:'运营',       post:'普通岗', status:'active',  created:'2026-02-20', dept:'短视频运营部'},
    {user:'mia.fin',  role:'财务',       post:'普通岗', status:'active',  created:'2026-03-05', dept:'综合媒体部'},
    {user:'rex.read', role:'只读',       post:'普通岗', status:'active',  created:'2026-04-18', dept:'阅读业务部'},
    {user:'sun.op',   role:'运营',       post:'普通岗', status:'paused',  created:'2026-05-02', dept:'健康业务部'},
    {user:'tina.e',   role:'运营',       post:'普通岗', status:'active',  created:'2026-05-22', dept:'电商业务部'},
    {user:'leo.fin',  role:'财务',       post:'普通岗', status:'paused',  created:'2026-06-09', dept:'游戏发行部'},
  ],
  // 广告主（新建广告时选择）
  advertisers: [
    {id:'ADV-01', name:'Nova Casino',     cat:'iGaming',   dept:'游戏发行部', sales:'Sales-A', telegram:'nova_ads',   note:'重点客户', status:'active',  balance:4687.60, spend:12840.50, imps:1284000, clicks:34200, created:'2026-01-12'},
    {id:'ADV-02', name:'SwiftVPN',        cat:'工具 / VPN', dept:'综合媒体部', sales:'Sales-B', telegram:'swiftvpn_biz', note:'按月结算', status:'active',  balance:2811.80, spend:6320.80,  imps:842000,  clicks:18800, created:'2026-02-08'},
    {id:'ADV-03', name:'CryptoTrade Pro', cat:'金融',       dept:'综合媒体部', sales:'Sales-A', telegram:'ct_pro',     note:'', status:'active',  balance:7460.00, spend:9640.20,  imps:964000,  clicks:21400, created:'2026-02-20'},
    {id:'ADV-04', name:'MegaWin Slots',   cat:'iGaming',   dept:'游戏发行部', sales:'Sales-C', telegram:'megawin',    note:'余额预警', status:'disabled',balance:1903.50, spend:3980.60,  imps:398000,  clicks:9800,  created:'2026-03-15'},
    {id:'ADV-05', name:'ShopDeal',        cat:'电商',       dept:'电商业务部', sales:'Sales-B', telegram:'shopdeal_cn',note:'', status:'active',  balance:1425.90, spend:2450.10,  imps:245000,  clicks:5400,  created:'2026-04-02'},
  ],
};

/* ---------- 工具函数 ---------- */
const fmtMoney = n => '$' + n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtNum = n => n.toLocaleString('en-US');
const fmtK = n => n>=1e6 ? (n/1e6).toFixed(2)+'M' : n>=1e3 ? (n/1e3).toFixed(1)+'K' : n;
function cssVar(v){ return getComputedStyle(document.body).getPropertyValue(v).trim(); }

/* ---------- 数据报表：App × 部门 × 日期 明细 ---------- */
// 报表列定义（顺序即展示/导出顺序）；fmt 用于表格与 CSV 格式化
const REPORT_COLS = [
  {key:'app',    label:'应用名称',    align:'left'},
  {key:'dept',   label:'部门',   align:'left'},
  {key:'date',   label:'日期',   align:'left'},
  {key:'req',    label:'请求数', num:true, fmt:fmtNum},
  {key:'imps',   label:'展示量', num:true, fmt:fmtNum},
  {key:'clicks', label:'点击量', num:true, fmt:fmtNum},
  {key:'resp',   label:'响应数', num:true, fmt:fmtNum},
  {key:'fill',   label:'填充率', num:true, fmt:v=>v.toFixed(1)+'%'},
  {key:'ctr',    label:'CTR',    num:true, fmt:v=>v.toFixed(2)+'%'},
  {key:'ecpm',   label:'eCPM',   num:true, fmt:v=>'$'+v.toFixed(2)},
];
// 由 App 基线 × 7 日波动因子，确定性生成明细行（无随机，避免重绘抖动）
DB.reportRows = (function(){
  const apps = [
    {app:'GameBox 游戏盒子',     dept:'游戏发行部',   req:520000, fill:0.96, ctr:0.0120, ecpm:5.12},
    {app:'ClipShort 短视频',     dept:'短视频运营部', req:410000, fill:0.93, ctr:0.0090, ecpm:4.30},
    {app:'FitTrack 健身',        dept:'健康业务部',   req:88000,  fill:0.90, ctr:0.0080, ecpm:3.10},
    {app:'techreview.io',        dept:'综合媒体部',   req:240000, fill:0.91, ctr:0.0060, ecpm:2.18},
    {app:'streamflix-hub.com',   dept:'综合媒体部',   req:980000, fill:0.95, ctr:0.0070, ecpm:3.64},
    {app:'m.novelhub.net',       dept:'阅读业务部',   req:165000, fill:0.96, ctr:0.0100, ecpm:1.95},
  ];
  const factor = [0.88, 0.95, 0.86, 1.05, 1.00, 1.12, 1.04]; // 06-12 ~ 06-18
  const rows = [];
  apps.forEach(a=>{
    DB.trend.days.forEach((d,i)=>{
      const f = factor[i];
      const req  = Math.round(a.req * f);
      const resp = Math.round(req * 0.98);
      const imps = Math.round(req * a.fill);
      const clicks = Math.round(imps * a.ctr);
      rows.push({
        app:a.app, dept:a.dept, date:'2026-'+d,
        req, resp, imps, clicks,
        fill: imps/req*100,
        ctr:  clicks/imps*100,
        ecpm: +(a.ecpm + (i-3)*0.05).toFixed(2),
      });
    });
  });
  return rows;
})();

/* ---------- 工具函数（续） ---------- */

const NAV = [
  {group:'数据', items:[
    {id:'dash', label:'仪表盘', ico:I.dash, sub:'实时收益与流量概览'},
    {id:'report', label:'数据报表', ico:I.report, sub:'多维度收益分析'},
  ]},
  {group:'变现', items:[
    {id:'sites', label:'我的媒体', ico:I.site, sub:'网站 / App / H5 流量源'},
    {id:'zones', label:'广告位', ico:I.zone, sub:'广告位与代码标签'},
  ]},
  {group:'账户', items:[
    {id:'settings', label:'账户设置', ico:I.cog, sub:'资料、USDT 收款地址与安全'},
  ]},
];

// 非导航的独立页面（顶栏标题 + 高亮的归属导航项）
const PAGES = {
  addsite: { label:'接入媒体', sub:'配置流量源、定向、出价与限制', nav:'sites' },
  newzone: { label:'创建广告位', sub:'绑定媒体并配置定向、出价与限制', nav:'zones' },
  devdocs: { label:'接入开发文档', sub:'App / Web / H5 广告位接入指南', nav:'sites' },
  verification: { label:'身份验证', sub:'完成个人或公司主体认证', nav:'settings' },
  earnings: { label:'收益账单', sub:'账户余额、收益与提现记录', nav:'settings' },
};

/* =================================================================
   App 主控制器
   ================================================================= */
const App = {
  cur: 'dash',
  charts: {},
  PER_PAGE: 8,
  pages: {},

  /* ---------- 通用分页 ---------- */
  // 返回当前页切片（并修正越界页码）
  pageSlice(arr, key){
    const per = this.PER_PAGE;
    const total = Math.max(1, Math.ceil(arr.length/per));
    let p = Math.min(this.pages[key]||1, total); this.pages[key] = p;
    return arr.slice((p-1)*per, p*per);
  },
  // 分页条 HTML
  pagerHTML(key, total){
    const per = this.PER_PAGE;
    const pages = Math.max(1, Math.ceil(total/per));
    let cur = Math.min(this.pages[key]||1, pages); this.pages[key] = cur;
    const b = (p,lbl,dis,act) => `<button class="page-btn${act?' active':''}" ${dis?'disabled':''} onclick="App.setPage('${key}',${p})">${lbl}</button>`;
    let nums = '';
    for(let i=1;i<=pages;i++) nums += b(i,i,false,i===cur);
    return `<div class="pager">
      <span class="pager-info">共 ${total} 条 · 每页 ${per} 条 · 第 ${cur}/${pages} 页</span>
      <div class="pager-btns">${b(Math.max(1,cur-1),'‹',cur===1,false)}${nums}${b(Math.min(pages,cur+1),'›',cur===pages,false)}</div>
    </div>`;
  },
  setPage(key, p){
    this.pages[key] = p;
    const fn = {
      sites:    () => this.renderSites(this.siteFilter||''),
      zones:    () => this.renderZones(this.zoneFilter||''),
      report:   () => this.renderReportRows(this.repFiltered()),
      payments: () => this.renderPayments(),
      referral: () => this.renderReferral(),
    }[key];
    if(fn) fn();
  },

  init(){
    this.load();
    this.ensureAccountDemoProfile();
    this.syncRegistrationProfile();
    if(window.Branding) Branding.apply(DB.profile);
    this.renderNav();
    this.go('dash');
    const balTop=document.getElementById('balTop');if(balTop)balTop.textContent=fmtMoney(DB.balance);
    this.syncBell();
  },

  /* ---------- 数据持久化 ---------- */
  load(){
    try{
      const s=JSON.parse(localStorage.getItem('ht-ssp'));
      if(s && (s.__v===11 || s.__v===12)) Object.assign(DB, s);
      this.migrateZoneSamples();
      this.migrateZoneFormats();
      this.migrateAccountPosts();
      this.ensureFinanceDemos();
      this.save();
    }catch(e){}
  },
  save(){ try{ localStorage.setItem('ht-ssp', JSON.stringify(Object.assign({__v:12}, DB))); }catch(e){} },
  ensureFinanceDemos(){
    const demos=[
      {id:'WD-26061803',date:'2026-06-18 16:45',method:'USDT',amount:780.00,status:'pending'},
      {id:'WD-26061601',date:'2026-06-16 09:35',method:'USDT',amount:640.00,status:'rejected',reason:'收款钱包地址与认证资料不一致，请核对后重新提交'},
      {id:'WD-26060101',date:'2026-06-01 14:08',method:'USDT',amount:2840.55,status:'paid'}
    ];
    DB.earnings=(DB.earnings||[]).filter(r=>r.source!=='推荐返佣');DB.notifs=(DB.notifs||[]).filter(r=>r.type!=='referral');
    DB.payments=(DB.payments||[]).filter(r=>r.id!=='WD-26061702').map(r=>r.status==='processing'?{...r,status:'pending'}:r);demos.forEach(d=>{const old=DB.payments.find(r=>r.id===d.id)||DB.payments.find(r=>String(r.date||'').startsWith(d.date.slice(0,10))&&Number(r.amount)===d.amount&&r.status===d.status);old?Object.assign(old,d):DB.payments.unshift(d);});
  },
  ensureAccountDemoProfile(){
    const A=DB.profile.account=DB.profile.account||{}, demo={type:'company',firstName:'Victor',lastName:'Wang',email:'victor@54ads.com',phone:'+357 99 123456',country:'CY',businessType:'streaming',contactType:'telegram',contactValue:'@victor_publisher',companyName:'54Ads Publishing Cyprus Ltd',registrationNo:'HE 458821',taxId:'CY12345678X',vatNo:'CY12345678X',buildingNo:'12',street:'Makariou III Avenue',state:'Limassol District',city:'Limassol',postalCode:'3105',identityVerified:false};
    Object.keys(demo).forEach(k=>{if(A[k]===undefined||A[k]===null||A[k]==='')A[k]=demo[k];});this.save();
  },
  syncRegistrationProfile(){
    try{
      const accountKey=localStorage.getItem('54ads_session_ssp'), users=JSON.parse(localStorage.getItem('54ads_users_ssp')||'{}'), registered=accountKey&&users[accountKey];
      if(!registered)return;
      const A=DB.profile.account=DB.profile.account||{};
      Object.assign(A,{firstName:registered.firstName||A.firstName||'',lastName:registered.lastName||A.lastName||'',email:registered.email||A.email||'',phone:registered.phone||A.phone||'',country:registered.country||A.country||'',businessType:registered.businessType||A.businessType||'',contactType:registered.contactType||A.contactType||'',contactValue:registered.contactValue||A.contactValue||'',emailVerified:registered.emailVerified===true,syncedEmail:registered.email||''});
      this.save();
    }catch(e){}
  },
  migrateZoneSamples(){
    const next = {
      'Z-88301': {name:'首页横幅广告', fmt:'banner', size:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200', created:'2026-01-08'},
      'Z-88302': {name:'播放页横幅广告', fmt:'banner', size:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200', created:'2026-01-12'},
      'Z-88210': {name:'文章页矩形广告', fmt:'rect', size:'300×250', created:'2026-02-03'},
      'Z-88211': {name:'侧栏图标位', fmt:'micon', size:'200×200', created:'2026-02-05'},
      'Z-90011': {name:'启动开屏', fmt:'splashimg', size:'1080×1920 / 750×1624', created:'2026-02-18'},
      'Z-90012': {name:'关卡信息流广告', fmt:'feed', size:'700×300 / 512×512 / 270×480 / 200×200', created:'2026-02-20'},
      'Z-90013': {name:'复活文字广告', fmt:'text', size:'最大 300 字符', created:'2026-03-01'},
      'Z-91020': {name:'短视频信息流广告', fmt:'feed', size:'700×300 / 512×512 / 270×480 / 200×200', created:'2026-03-16'},
      'Z-92005': {name:'阅读页横幅广告', fmt:'banner', size:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200', created:'2026-04-02'},
      'Z-88150': {name:'攻略页矩形广告', fmt:'rect', size:'300×250', created:'2026-04-18'},
      'Z-88410': {name:'播放页开屏', fmt:'splashimg', size:'1080×1920 / 750×1624', created:'2026-05-06'},
    };
    DB.zones.forEach(z=>{ if(next[z.id]) Object.assign(z, next[z.id]); });
    const n = DB.notifications.find(x=>x.id===2);
    if(n) n.desc = '「首页横幅广告」近 1 小时填充率跌至 61%，建议检查广告源。';
    const f = DB.notifications.find(x=>x.id===5);
    if(f) f.desc = '图标位、横幅广告、信息流广告、开屏、矩形广告和文字广告已支持。';
  },
  migrateZoneFormats(){
    const sizes={
      micon:'200×200',
      banner:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200',
      feed:'700×300 / 512×512 / 270×480 / 200×200',
      splashimg:'1080×1920 / 750×1624',
      rect:'300×250',
      text:'最大 300 字符'
    };
    DB.zones.forEach(zone=>{
      if(zone.fmt==='mbanner' || zone.fmt==='bbanner') zone.fmt='banner';
      if(sizes[zone.fmt]) zone.size=sizes[zone.fmt];
    });
  },
  migrateAccountPosts(){
    DB.accounts.forEach(account => {
      if(account.post !== '管理岗' && account.post !== '普通岗'){
        account.post = account.role === '超级管理员' ? '管理岗' : '普通岗';
      }
    });
  },
  resetData(){ localStorage.removeItem('ht-ssp'); this.toast('演示数据已重置'); setTimeout(()=>location.reload(), 600); },


  renderNav(){
    const nav = document.getElementById('nav');
    const navBtn = it => `
        <button class="nav-item" data-id="${it.id}" onclick="App.go('${it.id}')">
          ${svg(it.ico)} <span>${it.label}</span>
          ${it.badge?`<span class="badge-dot">${it.badge}</span>`:''}
        </button>`;
    nav.innerHTML = NAV.map(g => `
      <div class="nav-group-label">${g.group}</div>
      ${g.items.map(it => it.children ? `
        <button class="nav-item nav-parent" data-parent="${it.id}" onclick="App.toggleNavGroup('${it.id}')">
          ${svg(it.ico)} <span>${it.label}</span>
          <span class="nav-caret">${svg('<polyline points="6 9 12 15 18 9"/>')}</span>
        </button>
        <div class="nav-sub" data-sub="${it.id}">${it.children.map(navBtn).join('')}</div>`
        : navBtn(it)).join('')}
    `).join('');
    // 默认展开含当前页的父组
    NAV.flatMap(g=>g.items).filter(it=>it.children).forEach(it=>{
      if(it.children.some(c=>c.id===this.cur)) this.openNavGroups = {...(this.openNavGroups||{}), [it.id]:true};
    });
    this.syncNavGroups();
  },
  toggleNavGroup(id){
    this.openNavGroups = this.openNavGroups || {};
    this.openNavGroups[id] = !this.openNavGroups[id];
    this.syncNavGroups();
  },
  syncNavGroups(){
    const open = this.openNavGroups || {};
    document.querySelectorAll('.nav-sub').forEach(el=>el.classList.toggle('open', !!open[el.dataset.sub]));
    document.querySelectorAll('.nav-parent').forEach(el=>el.classList.toggle('expanded', !!open[el.dataset.parent]));
  },

  go(id){
    this.cur = id;
    document.body.classList.toggle('ssp-verification-page',id==='verification');
    const meta = NAV.flatMap(g=>g.items.flatMap(it=>it.children?[it,...it.children]:[it])).find(i=>i.id===id) || PAGES[id] || {label:'',sub:''};
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.id===(meta.nav||id)));
    // 展开当前页所属父组
    NAV.flatMap(g=>g.items).filter(it=>it.children).forEach(it=>{
      if(it.children.some(c=>c.id===(meta.nav||id))){ this.openNavGroups = {...(this.openNavGroups||{}), [it.id]:true}; }
    });
    this.syncNavGroups();
    document.getElementById('topTitle').textContent = meta.label;
    document.getElementById('topSub').textContent = meta.sub;
    const c = document.getElementById('content');
    c.innerHTML = `<div class="view active">${this['view_'+id]()}</div>`;
    if(this['after_'+id]) this['after_'+id]();
    window.scrollTo(0,0);
  },

  /* ---------- Toast ---------- */
  toast(msg, type='ok'){
    const ico = type==='ok'? I.check : '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>';
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="t-ico">${svg(ico)}</span><span>${msg}</span>`;
    document.getElementById('toastWrap').appendChild(el);
    setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateX(40px)'; el.style.transition='.3s'; setTimeout(()=>el.remove(),300); }, 2600);
  },

  /* ---------- Modal ---------- */
  modal(html, wide){
    const mask = document.getElementById('modalMask');
    mask.innerHTML = `<div class="modal ${wide?'wide':''}">${html}</div>`;
    mask.classList.add('open');
    mask.onclick = e => { if(e.target===mask) App.closeModal(); };
  },
  closeModal(){ document.getElementById('modalMask').classList.remove('open'); },

  /* ---------- 消息通知 ---------- */
  unreadCount(){ return DB.notifications.filter(n=>!n.read).length; },
  // 同步铃铛未读红点 / 角标
  syncBell(){
    const btn = document.getElementById('bellBtn');
    if(!btn) return;
    const n = this.unreadCount();
    let dot = btn.querySelector('.dot');
    if(n>0){
      if(!dot){ dot = document.createElement('span'); dot.className='dot'; btn.appendChild(dot); }
      dot.classList.add('count'); dot.textContent = n>9?'9+':n;
    } else if(dot){ dot.remove(); }
  },
  // 单条通知（列表项）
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
  // 铃铛下拉面板（最近通知）
  toggleNotif(e){
    if(e) e.stopPropagation();
    const exist = document.getElementById('notifPop');
    if(exist){ exist.remove(); document.removeEventListener('click', this._notifOut, true); return; }
    const btn = document.getElementById('bellBtn');
    const r = btn.getBoundingClientRect();
    const pop = document.createElement('div');
    pop.id = 'notifPop'; pop.className = 'notif-pop';
    pop.style.top = (r.bottom + 8) + 'px';
    pop.style.right = Math.max(12, window.innerWidth - r.right) + 'px';
    const recent = DB.notifications.slice(0,5);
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
    // 点击外部关闭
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
  // 重绘当前打开的下拉面板与通知中心
  refreshNotifViews(){
    if(document.getElementById('notifPop')){ this.closeNotifPop(); this.toggleNotif(); }
    if(document.getElementById('notifCenter')) this.renderNotifCenter(this._notifFilter||'all');
  },
  // 通知中心（全部通知）
  openNotifCenter(){
    this.closeNotifPop();
    this.modal(`
      <div class="modal-head"><div><h3>通知中心</h3><p>共 ${DB.notifications.length} 条 · ${this.unreadCount()} 条未读</p></div><div class="spacer"></div>
        <button class="btn btn-ghost btn-sm" onclick="App.markAllRead()">${svg(I.check)}全部已读</button>
        <button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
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

  copy(text, btn){
    navigator.clipboard?.writeText(text).catch(()=>{});
    this.toast('已复制到剪贴板');
    if(btn){ const o=btn.innerHTML; btn.innerHTML=svg(I.check); setTimeout(()=>btn.innerHTML=o,1200); }
  },

  statusBadge(s){
    const map = {active:['green','投放中'], review:['amber','审核中'], paused:['gray','已暂停'], paid:['green','已支付'], pending:['amber','处理中'], approved:['green','已通过'], rejected:['red','已拒绝'], disabled:['gray','已禁用']};
    const [cls,txt] = map[s]||['gray','未知'];
    return `<span class="badge ${cls}"><span class="dot-status ${cls}"></span>${txt}</span>`;
  },
  // 广告位列表专用状态徽章（不含"审核中"）
  zoneStatusBadge(s){
    const map = {active:['green','投放中'], paused:['gray','已暂停'], disabled:['gray','已禁用']};
    const [cls,txt] = map[s]||['gray','已暂停'];
    return `<span class="badge ${cls}"><span class="dot-status ${cls}"></span>${txt}</span>`;
  },

  /* =============================================================
     视图：仪表盘
     ============================================================= */
  dashRangeMeta(){
    const days = this.dashRange || 7;
    const factor = days / 7;
    const label = `近 ${days} 日`;
    return {
      days,
      factor,
      label,
      trendLabel: `${DB.trend.days[0]} ~ ${DB.trend.days[6]}`,
      trendDelta: days===7 ? '12.4%' : days===14 ? '16.8%' : '22.5%',
      impDelta: days===7 ? '8.1%' : days===14 ? '11.6%' : '18.2%',
      ecpmDelta: days===7 ? '3.6%' : days===14 ? '4.2%' : '5.8%',
      fillDelta: days===7 ? '0.8%' : days===14 ? '0.5%' : '0.3%',
    };
  },
  view_dash(){
    const meta = this.dashRangeMeta();
    const t7 = DB.trend.all;
    const rev7 = t7.rev.reduce((a,b)=>a+b,0) * meta.factor;
    const imp7 = t7.imp.reduce((a,b)=>a+b,0) * meta.factor;
    const kpis = [
      {ico:I.money, label:`${meta.label}收益`,    val:fmtMoney(rev7),        t:'up',   d:meta.trendDelta},
      {ico:I.eye,   label:`${meta.label}展示`,    val:imp7.toFixed(1)+'M',   t:'up',   d:meta.impDelta},
      {ico:I.fill,  label:`${meta.label}平均 eCPM`, val:'$2.28',             t:'up',   d:meta.ecpmDelta},
      {ico:I.click, label:`${meta.label}平均填充率 <span class="tip-icon" title="平均填充率 = Σ(各广告位展示次数) ÷ Σ(各广告位竞价请求数) × 100%">&#9432;</span>`, val:'94.2%',            t:'down', d:meta.fillDelta},
    ];
    return `
    <div class="page-head">
      <div>
        <h1>晚上好，Victor 👋</h1>
        <p>这是你${meta.label}的变现概览 · 数据每 5 分钟刷新</p>
      </div>
      <div class="spacer"></div>
      <div class="segment">
        ${[7,14,30].map(d=>`<button class="${meta.days===d?'active':''}" onclick="App.setDashRange(${d})">近 ${d} 天</button>`).join('')}
      </div>
    </div>

    <div class="grid cols-4" style="margin-bottom:18px">
      ${kpis.map(k=>`
        <div class="card kpi">
          <div class="kpi-top">
            <div class="kpi-ico">${svg(k.ico)}</div>
            <div class="kpi-label">${k.label}</div>
          </div>
          <div class="kpi-val">${k.val}</div>
          <div class="kpi-foot"><span class="trend ${k.t}">${svg(k.t==='up'?'<path d=\"m6 15 6-6 6 6\"/>':'<path d=\"m6 9 6 6 6-6\"/>')}${k.d}</span><span>较上一周期</span></div>
        </div>`).join('')}
    </div>

    <div class="grid cols-3" style="margin-bottom:18px">
      <div class="card" style="grid-column: span 2">
        <div class="card-head">
          <h3>收益趋势（${meta.label}）</h3>
          <div class="segment" id="trendSeg" style="margin-left:14px">
            ${[['all','全部'],['web','Web'],['app','App'],['h5','H5']].map((s,i)=>`<button class="${i===0?'active':''}" onclick="App.setTrendSrc(this,'${s[0]}')">${s[1]}</button>`).join('')}
          </div>
          <div class="spacer"></div>
          <div class="legend">
            <span><i style="background:var(--accent)"></i>收益 (USD)</span>
            <span><i style="background:#cbd5e1"></i>展示量</span>
          </div>
        </div>
        <div class="card-pad"><div class="chart-box"><canvas id="revChart"></canvas></div></div>
      </div>
      <div class="card">
        <div class="card-head"><h3>广告格式占比</h3><div class="spacer"></div><span class="cell-sub">${meta.label}</span></div>
        <div class="card-pad">
          <div class="chart-box" style="height:200px"><canvas id="fmtChart"></canvas></div>
          <div class="flex-col" style="gap:9px;margin-top:14px" id="fmtLegend"></div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px">
      <div class="card-head"><h3>流量来源表现</h3><div class="spacer"></div><span class="muted" style="font-size:12.5px">${meta.label} · 网站 · App · H5</span></div>
      <div class="card-pad" id="srcPerf"></div>
    </div>

    <div class="grid cols-3" style="margin-bottom:18px">
      <div class="card">
        <div class="card-head"><h3>Top 媒体 今日收入</h3><div class="spacer"></div><span class="cell-sub">今日</span></div>
        <div class="card-pad" id="topAppList"></div>
      </div>
      <div class="card">
        <div class="card-head"><h3>Top 广告主消耗</h3><div class="spacer"></div><span class="cell-sub">${meta.label}</span></div>
        <div class="card-pad" id="topAdsList"></div>
      </div>
      <div class="card">
        <div class="card-head"><h3>余额预警</h3><div class="spacer"></div><span class="cell-sub">广告主账户</span></div>
        <div class="card-pad" id="balAlertList"></div>
      </div>
    </div>

    <div class="grid cols-2">
      <div class="card">
        <div class="card-head"><h3>收益最高的广告位</h3><div class="spacer"></div><span class="cell-sub" style="margin-right:10px">${meta.label}</span><button class="btn btn-subtle btn-sm" onclick="App.go('zones')">查看全部</button></div>
        <div class="table-wrap"><table><thead><tr><th>广告位</th><th>格式</th><th class="num">eCPM</th><th class="num">收益</th></tr></thead><tbody>
          ${DB.zones.slice().sort((a,b)=>b.rev-a.rev).slice(0,5).map(z=>`
            <tr><td><div class="cell-main">${z.name}</div><div class="cell-sub">${z.site}</div></td>
            <td><span class="badge" style="color:${FMT[z.fmt].color}">${FMT[z.fmt].name.split(' ')[0]}</span></td>
            <td class="num">$${z.ecpm.toFixed(2)}</td><td class="num cell-main">${fmtMoney(z.rev*meta.factor)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="card">
        <div class="card-head"><h3>地区收益 Top 6</h3><div class="spacer"></div><span class="cell-sub" style="margin-right:10px">${meta.label}</span><button class="btn btn-subtle btn-sm" onclick="App.go('report')">报表</button></div>
        <div class="card-pad" id="geoList"></div>
      </div>
      </div>`;
  },

  setDashRange(days){
    this.dashRange = days;
    this.go('dash');
  },

  after_dash(){
    const meta = this.dashRangeMeta();
    // 流量来源表现
    const agg = {};
    DB.zones.forEach(z=>{ const t=z.src||srcOf(z.site); (agg[t]=agg[t]||{imps:0,rev:0,n:0}); agg[t].imps+=z.imps*meta.factor; agg[t].rev+=z.rev*meta.factor; agg[t].n++; });
    const maxR = Math.max(1, ...Object.values(agg).map(a=>a.rev));
    document.getElementById('srcPerf').innerHTML = Object.keys(SRC).map(t=>{
      const a = agg[t]||{imps:0,rev:0,n:0}, S=SRC[t];
      return `<div style="margin-bottom:16px">
        <div class="flex between" style="margin-bottom:7px">
          <span class="flex" style="gap:9px"><span class="row-ico" style="background:${S.bg};color:${S.color}">${svg(S.ico)}</span><span><b style="font-size:13.5px">${S.name}</b><div class="cell-sub">${a.n} 个广告位 · ${fmtK(a.imps)} 展示</div></span></span>
          <b style="font-size:14px">${fmtMoney(a.rev)}</b>
        </div>
        <div class="bar"><i style="width:${(a.rev/maxR*100).toFixed(0)}%;background:${S.color}"></i></div>
      </div>`;
    }).join('');

    // 地区列表
    const maxRev = Math.max(...DB.geo.map(g=>g.rev*meta.factor));
    document.getElementById('geoList').innerHTML = DB.geo.sort((a,b)=>b.rev-a.rev).map(g=>`
      <div style="margin-bottom:14px">
        <div class="flex between" style="margin-bottom:6px">
          <span class="flex" style="gap:8px"><span style="font-size:18px">${g.flag}</span><b style="font-size:13px">${g.c}</b><span class="cell-sub">${fmtK(g.imps*meta.factor)} 展示</span></span>
          <b style="font-size:13.5px">${fmtMoney(g.rev*meta.factor)}</b>
        </div>
        <div class="bar"><i style="width:${(g.rev*meta.factor/maxRev*100).toFixed(0)}%"></i></div>
      </div>`).join('');

    // 收益趋势（按来源筛选）
    this.drawTrend(this.trendSrc || 'all');

    // 格式占比
    const fk = ['pop','push','video','native','ipp','banner'];
    const fv = [1842,1203,610,512,441,298].map(v=>Math.round(v*meta.factor));
    const fc = fk.map(k=>FMT[k].color);
    this.mkChart('fmtChart','doughnut',{labels:fk.map(k=>FMT[k].name.split(' ')[0]), datasets:[{data:fv, backgroundColor:fc, borderWidth:0, cutout:'68%'}]}, {plugins:{legend:{display:false}}});
    document.getElementById('fmtLegend').innerHTML = fk.map((k,i)=>`
      <div class="flex between"><span class="flex" style="gap:8px"><i style="width:10px;height:10px;border-radius:3px;background:${fc[i]}"></i>${FMT[k].name.split(' ')[0]}</span><b>${fmtMoney(fv[i])}</b></div>`).join('');

    // Top App 今日收入排名
    const rankBadge = i => `<span class="rank-no ${i<3?'top':''}">${i+1}</span>`;
    const apps = DB.sites.filter(s=>s.type==='app').slice().sort((a,b)=>b.today-a.today);
    document.getElementById('topAppList').innerHTML = apps.map((s,i)=>`
      <div class="rank-row">
        ${rankBadge(i)}
        <div class="c-body"><b style="font-size:13px">${s.host}</b><div class="cell-sub">${s.platform||'—'} · eCPM $${s.ecpm.toFixed(2)}</div></div>
        <b style="font-size:13.5px">${fmtMoney(s.today)}</b>
      </div>`).join('');

    // Top 广告主近 7 日消耗排名
    document.getElementById('topAdsList').innerHTML = DB.topAds.slice().sort((a,b)=>b.spend-a.spend).map((a,i)=>`
      <div class="rank-row">
        ${rankBadge(i)}
        <div class="c-body"><b style="font-size:13px">${a.name}</b><div class="cell-sub">${a.cat}</div></div>
        <div style="text-align:right"><b style="font-size:13.5px">${fmtMoney(a.spend*meta.factor)}</b><div class="cell-sub trend ${a.t}" style="justify-content:flex-end">${a.t==='up'?'▲':'▼'} ${a.d}</div></div>
      </div>`).join('');

    // 余额预警排名（按预计可用天数升序）
    const lv = {high:['red','紧急'], mid:['amber','偏低'], low:['green','充足']};
    document.getElementById('balAlertList').innerHTML = DB.balanceAlerts.slice()
      .map(a=>Object.assign({days:Math.floor(a.bal/a.daily)},a))
      .sort((a,b)=>a.days-b.days).map(a=>{
        const [cls,txt]=lv[a.level];
        return `<div class="rank-row">
          <span class="row-ico" style="background:var(--surface-2);color:var(--${cls==='red'?'negative':cls==='amber'?'warning':'positive'})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg></span>
          <div class="c-body"><b style="font-size:13px">${a.name}</b><div class="cell-sub">余额 ${fmtMoney(a.bal)} · 日耗 ${fmtMoney(a.daily)}</div></div>
          <div style="text-align:right"><span class="badge ${cls}">${txt}</span><div class="cell-sub">约 ${a.days} 天</div></div>
        </div>`;
      }).join('');
  },

  // 收益趋势按来源绘制（all / web / app / h5）
  drawTrend(src){
    this.trendSrc = src;
    const meta = this.dashRangeMeta();
    const d = DB.trend[src] || DB.trend.all;
    const labels = Array.from({length:meta.days}, (_,i)=>`${i+1}日`);
    const rev = Array.from({length:meta.days}, (_,i)=>Math.round(d.rev[i%d.rev.length] * (0.92 + (i%5)*0.04)));
    const imp = Array.from({length:meta.days}, (_,i)=>Number((d.imp[i%d.imp.length] * (0.95 + (i%4)*0.03)).toFixed(2)));
    this.mkChart('revChart','bar',{
      labels,
      datasets:[
        {type:'line', label:'收益', data:rev, borderColor:cssVar('--accent'), backgroundColor:'rgba(31,157,118,.08)', fill:true, tension:.4, yAxisID:'y', borderWidth:2.5, pointRadius:0, pointHoverRadius:5},
        {type:'bar', label:'展示', data:imp, backgroundColor:cssVar('--bar'), borderRadius:6, yAxisID:'y1', barThickness:meta.days>14?10:18},
      ]
    }, {scales:{y:{position:'left',grid:{color:cssVar('--grid')},ticks:{callback:v=>'$'+v}}, y1:{position:'right',grid:{display:false},ticks:{callback:v=>v+'M'}}, x:{grid:{display:false}}}});
  },
  setTrendSrc(btn, src){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    this.drawTrend(src);
  },

  mkChart(id, type, data, opts){
    const ctx = document.getElementById(id);
    if(!ctx) return;
    if(this.charts[id]) this.charts[id].destroy();
    this.charts[id] = new Chart(ctx, {type, data, options:Object.assign({
      responsive:true, maintainAspectRatio:false,
      plugins:{legend:{display:false}, tooltip:{padding:10,cornerRadius:8,backgroundColor:'#0f1b2d'}},
    }, opts||{})});
  },

  /* =============================================================
     视图：我的站点
     ============================================================= */
  view_sites(){
    const c = t => DB.sites.filter(s=>(s.type||'web')===t).length;
    return `
    <div class="page-head">
      <div><h1>我的媒体</h1><p>共 ${DB.sites.length} 个流量源 · 网站 ${c('web')} · App ${c('app')} · H5 ${c('h5')}</p></div>
      <div class="spacer"></div>
      <button class="btn btn-ghost" onclick="App.go('devdocs')">${svg(I.doc)}接入开发文档</button>
      <button class="btn btn-ghost" onclick="App.toast('已刷新媒体状态')">${svg(I.report)}刷新</button>
      <button class="btn btn-primary" onclick="App.openAddSite()">${svg(I.plus)}接入媒体</button>
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="srcFilter">
          ${[['','全部'],['web','网站'],['app','App'],['h5','H5']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterSite(this,'${t[0]}')">${t[1]}</button>`).join('')}
        </div>
        <select class="select" id="siteStatusFilter" style="width:110px;margin-left:12px" onchange="App.renderSites()">
          <option value="">全部状态</option>
          <option value="active">启用</option>
          <option value="paused">暂停</option>
        </select>
        <div class="spacer"></div>
        <input class="input" id="siteSearch" style="width:190px" placeholder="搜索媒体名称 / ID" oninput="App.renderSites()">
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>ID</th><th>媒体</th><th>应用 Code</th><th>所属部门</th><th>库存类型</th><th>状态</th><th class="num">广告位</th><th class="num">今日收益</th><th>创建日期</th><th class="act">操作</th></tr></thead>
        <tbody id="siteBody"></tbody>
      </table></div>
      <div id="sitesPager"></div>
    </div>`;
  },
  after_sites(){ this.pages.sites=1; this.renderSites(''); },
  filterSite(btn, f){ btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); this.pages.sites=1; this.renderSites(f); },
  renderSites(f){
    if(f!==undefined) this.siteFilter = f;
    f = this.siteFilter || '';
    const statusEl = document.getElementById('siteStatusFilter');
    const searchEl = document.getElementById('siteSearch');
    const statusF = statusEl ? statusEl.value : '';
    const kw = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const all = DB.sites
      .filter(s=>!f || (s.type||'web')===f)
      .filter(s=>!statusF || s.status===statusF)
      .filter(s=>!kw || s.host.toLowerCase().includes(kw) || s.id.toLowerCase().includes(kw));
    const list = this.pageSlice(all, 'sites');
    const enBadge = on => on
      ? `<span class="badge green"><span class="dot-status green"></span>启用</span>`
      : `<span class="badge gray"><span class="dot-status gray"></span>暂停</span>`;
    document.getElementById('siteBody').innerHTML = list.map(s=>{
      const t = s.type||'web', S = SRC[t];
      const sub = t==='app' ? `${s.platform} · <span class="mono">${s.bundle}</span>` : s.traffic;
      return `<tr>
        <td class="mono cell-sub">${s.id}</td>
        <td><div class="cell-flex"><span class="row-ico" style="background:${S.bg};color:${S.color}">${svg(S.ico)}</span><div><div class="cell-main" style="cursor:pointer;color:var(--accent)" onclick="App.go('addsite')">${s.host}</div><div class="cell-sub">${sub}</div></div></div></td>
        <td class="mono">${s.code||'—'}</td>
        <td>${s.dept||'—'}</td>
        <td><span class="badge" style="color:${S.color};background:${S.bg};border-color:transparent">${S.name}</span></td>
        <td>${enBadge(s.status==='active')}</td>
        <td class="num"><a href="javascript:void(0)" style="color:var(--accent);cursor:pointer" onclick="App.go('zones')">${s.zones}</a></td>
        <td class="num cell-main">${s.today?fmtMoney(s.today):'—'}</td>
        <td class="mono cell-sub">${s.created||'—'}</td>
        <td class="act"><div class="t-actions">
          <button class="icon-btn btn-sm" title="创建广告位" onclick="App.openNewZone('${s.id}')">${svg(I.zone)}</button>
          <button class="icon-btn btn-sm" title="编辑" onclick="App.go('addsite')">${svg(I.edit)}</button>
          <button class="icon-btn btn-sm" title="${s.status==='active'?'暂停':'启动'}" aria-label="${s.status==='active'?'暂停':'启动'}媒体" onclick="App.toggleSiteStatus('${s.id}')">${svg(s.status==='active'?I.pause:I.play)}</button>
        </div></td>
      </tr>`;
    }).join('') || `<tr><td colspan="10"><div class="empty">${svg(I.site)}<div>该来源下暂无媒体</div></div></td></tr>`;
    document.getElementById('sitesPager').innerHTML = this.pagerHTML('sites', all.length);
  },
  toggleSiteStatus(id){
    const site=DB.sites.find(s=>s.id===id); if(!site) return;
    site.status=site.status==='active'?'paused':'active';
    this.save();
    this.renderSites();
    this.toast(site.status==='active'?'媒体已启动':'媒体已暂停',site.status==='active'?'ok':'info');
  },
  // 编辑媒体
  openEditSite(id){
    const s = DB.sites.find(x=>x.id===id); if(!s) return;
    const DEPTS = ['综合媒体部','游戏发行部','短视频运营部','阅读业务部','健康业务部','电商业务部'];
    if(s.dept && !DEPTS.includes(s.dept)) DEPTS.unshift(s.dept);
    this.modal(`
      <div class="modal-head"><div><h3>编辑媒体</h3><p>${s.id} · 创建于 ${s.created||'—'}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <input type="hidden" id="eId" value="${s.id}">
        <div class="field"><label>媒体名称</label><input class="input" id="eHost" value="${s.host}"></div>
        <div class="input-row">
          <div class="field"><label>应用 Code</label><input class="input mono" id="eCode" value="${s.code||''}"></div>
          <div class="field"><label>所属部门</label><select class="select" id="eDept">${DEPTS.map(d=>`<option ${d===s.dept?'selected':''}>${d}</option>`).join('')}</select></div>
        </div>
        <div class="input-row">
          <div class="field"><label>分类</label><input class="input" id="eCat" value="${s.cat||''}"></div>
          <div class="field"><label>状态</label><select class="select" id="eStatus"><option value="active" ${s.status==='active'?'selected':''}>启用</option><option value="paused" ${s.status!=='active'?'selected':''}>暂停</option></select></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.submitEditSite()">${svg(I.check)}保存</button></div>`, true);
  },
  submitEditSite(){
    const s = DB.sites.find(x=>x.id===document.getElementById('eId').value); if(!s) return;
    const host = (document.getElementById('eHost').value||'').trim();
    if(!host){ this.toast('请填写媒体名称','info'); return; }
    s.host = host;
    s.code = (document.getElementById('eCode').value||'').trim();
    s.dept = document.getElementById('eDept').value;
    s.cat  = (document.getElementById('eCat').value||'').trim();
    s.status = document.getElementById('eStatus').value;
    this.save();
    this.closeModal();
    this.renderSites(this.siteFilter||'');
    this.toast('媒体已更新');
  },

  openAddSite(){ this.go('addsite'); },
  after_addsite(){
    this.newType = 'web';
    this.initCfgState();
  },
  // 初始化定向/定价配置区状态并渲染
  initCfgState(){
    this.addGeo = [];
    this.addPrice = {DEF:1.00}; this.addFloor = {DEF:0.50};
    GEO_LIST.forEach(c=>{ this.addPrice[c[0]]=c[2]; this.addFloor[c[0]]=c[3]; });
    this.filterGeoOptions();
    this.renderGeoChips();
    this.renderPriceRows();
  },
  view_addsite(){
    this.newType = 'web';
    return `
      <div class="page-head">
        <div><h1>接入媒体</h1><p>配置流量源、定向、出价与限制</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="App.go('sites')">← 返回媒体列表</button>
      </div>
      <div class="addsite-layout">
        <div class="addsite-main">
          <div class="card" style="margin-bottom:16px"><div class="card-pad">
            <div class="field"><label>流量源类型<span class="field-tip compliance-tip" tabindex="0" aria-label="流量源合规要求" data-tip="• 网站须包含 DMCA/DSA 版权投诉政策及有效联系方式&#10;• 不得使用侵犯知识产权的内容（含 OnlyFans 盗录、未授权直播翻录等）&#10;• 成人网站须全程符合 18 U.S.C. 2257 合规声明&#10;• 禁止激励点击（PTC / PTR）&#10;• 禁止使用人工流量工具">合规要求 &#9432;</span></label>
              <div class="choice-grid" style="grid-template-columns:1fr 1fr 1fr">
                ${Object.keys(SRC).map((k,i)=>`<label class="choice ${i===0?'sel':''}" data-src="${k}" onclick="App.pickType(this)"><span class="c-ico" style="color:${SRC[k].color}">${svg(SRC[k].ico)}</span><div class="c-body"><b>${SRC[k].name}</b></div></label>`).join('')}
              </div>
            </div>
            <div id="srcFields">${this.srcFields('web')}</div>
            <div class="input-row" style="margin-bottom:0">
              <div class="field" style="margin-bottom:0"><label>内容分类</label><select class="select" id="newCat"><option>科技/数码</option><option>影视/流媒体</option><option>游戏</option><option>短视频</option><option>小说/阅读</option><option>金融/加密</option><option>电商</option><option>工具</option></select></div>
              <div class="field" style="margin-bottom:0"><label>月活规模</label><select class="select"><option>< 5 万</option><option>5-50 万</option><option>50-200 万</option><option>> 200 万</option></select></div>
            </div>
          </div></div>
          ${this.cfgSections()}
          <div class="flex" style="gap:10px;margin-top:18px">
            <button class="btn btn-primary" onclick="App.submitSite()">${svg(I.plus)}提交</button>
            <button class="btn btn-ghost" onclick="App.go('sites')">取消</button>
          </div>
        </div>
        ${this.cfgPanel()}
      </div>`;
  },
  // 复用配置区：定向 / 出价定价 / 出价底价 / 投放限制
  cfgSections(){
    return `
          <div class="form-section" id="sec-geo">
            <div class="form-section-title">定向</div>
            <div class="section-body" id="body-geo">
              <div class="field"><label>投放国家 / 地区（多选）</label>
                <details class="ms" id="geoMs">
                  <summary class="ms-trigger"><span id="geoChips">全部地区</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
                  <div class="ms-panel">
                    <label class="ms-opt" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="geoAll" checked onchange="App.toggleGeoAll(this.checked)"> 全部地区</label>
                    <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="geoSearch" placeholder="搜索国家 / 地区 / 代码" oninput="App.filterGeoOptions()" onclick="event.stopPropagation()"></div>
                    <div id="geoList">${this.geoOptions()}</div>
                  </div>
                </details>
                <div class="cell-sub" style="margin-top:6px">所选地区将同步到下方「出价/定价」与「出价底价」</div>
              </div>
            </div>
          </div>
          <div class="form-section" id="sec-price">
            <div class="form-section-title">出价 / 定价（按国家维度）</div>
            <div class="section-body" id="body-price">
              <div class="field"><label>计费模式</label>
                <div class="segment" id="newModel">
                  ${['CPM','CPC'].map((m,i)=>`<button type="button" class="${i===0?'active':''}" onclick="App.pickModel(this)">${m}</button>`).join('')}
                </div>
              </div>
              <div class="table-wrap"><table class="mini-table">
                <thead><tr><th>国家 / 地区</th><th class="num">计费价 (USD)</th><th class="act">操作</th></tr></thead>
                <tbody id="priceBody"></tbody>
              </table></div>
            </div>
          </div>
          <div class="form-section" id="sec-floor">
            <div class="form-section-title">出价底价（按国家维度）</div>
            <div class="section-body" id="body-floor">
              <div class="table-wrap"><table class="mini-table">
                <thead><tr><th>国家 / 地区</th><th class="num">出价底价 (USD)</th><th class="act">操作</th></tr></thead>
                <tbody id="floorBody"></tbody>
              </table></div>
            </div>
          </div>
          <div class="form-section" id="sec-limit">
            <div class="form-section-title">投放限制</div>
            <div class="section-body" id="body-limit">
              ${[['totalReq','总请求上限'],['totalImp','总展示上限'],['dailyImp','每日展示上限'],['totalClk','总点击上限'],['dailyClk','每日点击上限']].map(l=>`
                <div class="limit-row">
                  <label class="switch"><input type="checkbox" id="lim-${l[0]}-on" onchange="App.toggleLimit('${l[0]}')"><span class="slider"></span></label>
                  <span class="limit-name">${l[1]}</span>
                  <input class="input input-sm num" id="lim-${l[0]}-val" type="number" placeholder="不限" disabled>
                </div>`).join('')}
            </div>
          </div>`;
  },
  cfgPanel(){
    return `
        <aside class="addsite-side">
          <div class="card"><div class="card-head"><h3>基本信息</h3></div><div class="card-pad">
            <div class="cell-sub" style="margin-bottom:12px">开关控制下方各配置项是否生效</div>
            ${[['geo','定向'],['price','定价'],['floor','出价底价'],['limit','投放限制']].map(s=>`
              <div class="flex between switch-row"><span>${s[1]}</span><label class="switch"><input type="checkbox" id="en-${s[0]}" checked onchange="App.toggleSection('${s[0]}')"><span class="slider"></span></label></div>`).join('')}
          </div></div>
        </aside>`;
  },
  srcFields(t){
    if(t==='app') return `
      <div class="field"><label>应用名称</label><input class="input" id="newHost" placeholder="如：GameBox 游戏盒子"></div>
      <div class="input-row">
        <div class="field"><label>平台</label><select class="select" id="newPlat"><option>Android</option><option>iOS</option><option>Android + iOS</option></select></div>
        <div class="field"><label>包名 / Bundle ID</label><input class="input mono" id="newBundle" placeholder="com.example.app"></div>
      </div>`;
    const ph = t==='h5' ? 'm.example.com' : 'example.com';
    return `<div class="field"><label>${t==='h5'?'H5 站点域名':'网站域名'}</label><div class="inline-prefix"><span class="pfx">https://</span><input class="input" id="newHost" placeholder="${ph}" style="padding-left:62px"></div></div>`;
  },
  pickType(el){
    el.parentNode.querySelectorAll('.choice').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel');
    this.newType = el.dataset.src;
    document.getElementById('srcFields').innerHTML = this.srcFields(this.newType);
  },
  // 国家名（含国旗）
  geoName(cc){ const g=GEO_LIST.find(x=>x[0]===cc); return g?g[1]:cc; },
  geoOptions(kw){
    kw = (kw||'').trim().toLowerCase();
    const selected = this.addGeo || [];
    const list = GEO_LIST.filter(c=>!kw || [c[0],c[1]].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(c=>`<label class="ms-opt"><input type="checkbox" class="geoChk" value="${c[0]}" ${selected.includes(c[0])?'checked':''} onchange="App.toggleGeo('${c[0]}',this.checked)"> ${c[1]}<span class="cell-sub" style="margin-left:6px">${c[0]}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配地区</span></div>`;
  },
  filterGeoOptions(){
    const input = document.getElementById('geoSearch');
    const list = document.getElementById('geoList');
    if(list) list.innerHTML = this.geoOptions(input ? input.value : '');
    const all = document.getElementById('geoAll');
    if(all) all.checked = !(this.addGeo||[]).length;
  },
  // 多选下拉：勾选/取消国家 → 同步出价/底价表
  toggleGeoAll(on){
    this.addGeo = [];
    document.querySelectorAll('.geoChk').forEach(c=>c.checked=false);
    if(!on) document.getElementById('geoAll').checked = true;
    this.renderGeoChips();
    this.renderPriceRows();
  },
  toggleGeo(cc, on){
    if(on){ if(!this.addGeo.includes(cc)) this.addGeo.push(cc); }
    else this.addGeo = this.addGeo.filter(x=>x!==cc);
    const all = document.getElementById('geoAll');
    if(all) all.checked = this.addGeo.length===0;
    this.renderGeoChips();
    this.renderPriceRows();
  },
  renderGeoChips(){
    const el = document.getElementById('geoChips');
    if(!el) return;
    el.textContent = this.addGeo.length ? this.addGeo.map(c=>this.geoName(c)).join('、') : '全部地区';
  },
  // 渲染出价/定价 与 出价底价表（默认行 + 每个所选国家一行，可删除）
  renderPriceRows(){
    const mk = (store, name, cc, del) => `<tr>
      <td>${name}</td>
      <td class="num"><input class="input input-sm num" value="${(this[store][cc]??0).toFixed(2)}" oninput="App.${store}['${cc}']=parseFloat(this.value)||0"></td>
      <td class="act">${del?`<button class="icon-btn btn-sm" title="删除" onclick="App.delGeoRow('${cc}')">${svg(I.trash)}</button>`:''}</td>
    </tr>`;
    const codes = this.addGeo;
    const pb = document.getElementById('priceBody');
    const fb = document.getElementById('floorBody');
    if(pb) pb.innerHTML = mk('addPrice','默认（全部）','DEF',false) + codes.map(cc=>mk('addPrice',this.geoName(cc),cc,true)).join('');
    if(fb) fb.innerHTML = mk('addFloor','默认（全部）','DEF',false) + codes.map(cc=>mk('addFloor',this.geoName(cc),cc,true)).join('');
  },
  // 删除某国家行 → 同步取消定向勾选
  delGeoRow(cc){
    this.addGeo = this.addGeo.filter(x=>x!==cc);
    this.filterGeoOptions();
    this.renderGeoChips();
    this.renderPriceRows();
  },
  // 投放限制：开关启用对应数值输入
  toggleLimit(key){
    const on = document.getElementById('lim-'+key+'-on').checked;
    document.getElementById('lim-'+key+'-val').disabled = !on;
  },
  pickModel(btn){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  },
  // 基本信息开关：关闭则隐藏对应配置区
  toggleSection(key){
    const on = document.getElementById('en-'+key).checked;
    const sec = document.getElementById('sec-'+key);
    if(sec) sec.style.display = on ? '' : 'none';
  },
  submitSite(){
    const account=DB.profile.account||{};
    if(account.identityVerified!==true){
      const reviewing=account.verificationStatus==='review';
      this.modal(`<div class="modal-head"><div><h3>${reviewing?'身份认证正在审核中':'请先完成身份认证'}</h3><p>接入媒体前需要完成账户主体认证</p></div></div><div class="modal-body"><div class="form-section" style="margin:0"><b>${reviewing?'当前认证资料尚未审核通过':'当前账户尚未完成身份认证'}</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">${reviewing?'请等待平台完成审核。身份认证通过后，才可以提交媒体进入审核流程。':'完成身份认证并通过平台审核后，才可以提交媒体进入审核流程。'}</div></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.closeModal();App.verificationStep=1;App.go('verification')">${reviewing?'查看认证状态':'前往身份认证'}</button></div>`);
      return;
    }
    const host = (document.getElementById('newHost').value||'').trim();
    if(!host){ this.toast('请填写媒体名称/域名','info'); return; }
    const t = this.newType||'web';
    const prefix = {web:'S-1', app:'A-2', h5:'H-3'}[t];
    const codePfx = {web:'WEB', app:'APP', h5:'H5'}[t];
    const seq = String(DB.sites.length+1).padStart(2,'0');
    const num = id => { const v=parseFloat((document.getElementById(id)||{}).value); return isNaN(v)?null:v; };
    const on  = key => { const el=document.getElementById('en-'+key); return !el || el.checked; };
    // 定向（多选国家 + 人群）
    let targeting = null;
    if(on('geo')){
      const geo = this.addGeo.length ? this.addGeo.slice() : ['ALL'];
      targeting = {geo, audience:[...document.querySelectorAll('.audChk:checked')].map(c=>c.value)};
    }
    // 出价 / 定价（默认 + 所选国家）
    let pricing = null;
    if(on('price')){
      const byCountry = {DEF:this.addPrice.DEF};
      this.addGeo.forEach(cc=>{ byCountry[cc] = this.addPrice[cc]; });
      pricing = {model: document.querySelector('#newModel button.active').textContent, byCountry};
    }
    // 出价底价
    let floor = null;
    if(on('floor')){
      floor = {DEF:this.addFloor.DEF};
      this.addGeo.forEach(cc=>{ floor[cc] = this.addFloor[cc]; });
    }
    // 投放限制
    let limits = null;
    if(on('limit')){
      limits = {};
      ['totalReq','totalImp','dailyImp','totalClk','dailyClk','totalConv','dailyConv'].forEach(k=>{
        const limOn = document.getElementById('lim-'+k+'-on');
        if(limOn && limOn.checked) limits[k] = num('lim-'+k+'-val');
      });
      limits.even = document.getElementById('lim-even')?.checked || false;
    }
    const rec = {id:prefix+(80+DB.sites.length), host, code:`${codePfx}-NEW${seq}`, dept:document.getElementById('newDept')?.value||'综合媒体部', created:'2026-06-22', type:t, cat:document.getElementById('newCat').value, status:'review', zones:0, today:0, ecpm:0, traffic:{web:'桌面+移动',app:'移动应用',h5:'移动 H5'}[t],
      targeting, pricing, floor, limits };
    if(t==='app'){ rec.platform=document.getElementById('newPlat').value; rec.bundle=(document.getElementById('newBundle').value||'com.example.app'); }
    DB.sites.unshift(rec);
    this.save();
    this.go('sites'); this.toast(`${SRC[t].name}媒体已提交（${pricing?pricing.model:'未配置定价'} · ${targeting?(targeting.geo[0]==='ALL'?'全球':targeting.geo.length+' 个地区'):'全部'}），等待审核`);
  },

  /* =============================================================
     视图：广告位
     ============================================================= */
  view_zones(){
    return `
    <div class="page-head">
      <div><h1>广告位</h1><p>创建广告位并获取投放代码 · 当前 ${DB.zones.length} 个</p></div>
      <div class="spacer"></div>
      <button class="btn btn-primary" onclick="App.openNewZone()">${svg(I.plus)}创建广告位</button>
    </div>
    <div class="card">
      <div class="card-head">
        <div class="segment" id="zoneFilter">
          ${['全部','网站','App','H5'].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.filterZone(this,'${['','web','app','h5'][i]}')">${t}</button>`).join('')}
        </div>
        <select class="select" id="zoneStatusFilter" style="width:110px;margin-left:12px" onchange="App.renderZones()">
          <option value="">全部状态</option>
          <option value="active">投放中</option>
          <option value="paused">已暂停</option>
        </select>
        <select class="select" id="zoneFmtFilter" style="width:130px;margin-left:8px" onchange="App.renderZones()">
          <option value="">全部格式</option>
          <option value="micon">图标位</option>
          <option value="banner">横幅广告</option>
          <option value="feed">信息流广告</option>
          <option value="splashimg">开屏</option>
          <option value="rect">矩形广告</option>
          <option value="text">文字广告</option>
        </select>
        <div class="spacer"></div>
        <span class="muted" style="font-size:12.5px">本月累计收益 <b style="color:var(--text)">$8,526.51</b></span>
        <input class="input" id="zoneSearch" style="width:180px;margin-left:12px" placeholder="搜索广告位名称 / ID" oninput="App.renderZones()">
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>广告位</th><th>来源</th><th>格式</th><th>尺寸</th><th>状态</th><th class="num">展示</th><th class="num">填充率</th><th class="num">收益</th><th>创建日期</th><th class="act">操作</th></tr></thead>
        <tbody id="zoneBody"></tbody>
      </table></div>
      <div id="zonesPager"></div>
    </div>`;
  },
  after_zones(){ this.pages.zones=1; this.renderZones(''); },
  filterZone(btn, f){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); this.pages.zones=1; this.renderZones(f);
  },
  renderZones(f){
    if(f!==undefined) this.zoneFilter = f;
    f = this.zoneFilter || '';
    const statusEl = document.getElementById('zoneStatusFilter');
    const fmtEl = document.getElementById('zoneFmtFilter');
    const searchEl = document.getElementById('zoneSearch');
    const statusF = statusEl ? statusEl.value : '';
    const fmtF = fmtEl ? fmtEl.value : '';
    const kw = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const all = DB.zones
      .filter(z=>!f || (z.src||srcOf(z.site))===f)
      .filter(z=>!statusF || z.status===statusF)
      .filter(z=>!fmtF || z.fmt===fmtF)
      .filter(z=>!kw || z.name.toLowerCase().includes(kw) || z.id.toLowerCase().includes(kw));
    const list = this.pageSlice(all, 'zones');
    document.getElementById('zoneBody').innerHTML = list.map(z=>{
      const F = FMT[z.fmt], t = z.src||srcOf(z.site), S = SRC[t];
      return `<tr>
        <td><div class="cell-flex"><span class="fmt-ico" style="background:${F.bg};color:${F.color};width:34px;height:34px">${svg(F.ico)}</span><div><div class="cell-main"><a href="javascript:void(0)" onclick="App.go('newzone')" style="color:var(--primary);text-decoration:none;cursor:pointer">${z.name}</a></div><div class="cell-sub">${z.id} · ${z.site}</div></div></div></td>
        <td><span class="badge" style="color:${S.color};background:${S.bg};border-color:transparent">${S.name}</span></td>
        <td><span class="badge" style="color:${F.color};border-color:${F.bg};background:${F.bg}">${F.name.split(' ')[0]}</span></td>
        <td class="mono">${z.size||'—'}</td>
        <td>${this.zoneStatusBadge(z.status)}</td>
        <td class="num">${fmtK(z.imps)}</td>
        <td class="num">${z.fill}%</td>
        <td class="num cell-main">${fmtMoney(z.rev)}</td>
        <td class="mono cell-sub">${z.created||'—'}</td>
        <td class="act"><div class="t-actions">
          <button class="icon-btn btn-sm" title="${z.status==='active'?'暂停':'启用'}" onclick="App.toggleZone('${z.id}',this)">${svg(z.status==='active'?'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>':'<polygon points="5 3 19 12 5 21"/>')}</button>
          <button class="icon-btn btn-sm" title="编辑" onclick="App.go('newzone')">${svg(I.edit)}</button>
        </div></td>
      </tr>`;
    }).join('') || `<tr><td colspan="10"><div class="empty">${svg(I.zone)}<div>该来源下暂无广告位</div></div></td></tr>`;
    document.getElementById('zonesPager').innerHTML = this.pagerHTML('zones', all.length);
  },
  toggleZone(id, btn){
    const z = DB.zones.find(x=>x.id===id);
    z.status = z.status==='active'?'paused':'active';
    this.save();
    this.renderZones(this.zoneFilter||''); this.toast(z.status==='active'?'广告位已启用':'广告位已暂停');
  },

  openNewZone(siteId){ const s = DB.sites.find(x=>x.id===siteId && x.status==='active'); this.zoneSiteSelected = s ? [siteId] : []; this.zoneAdvSelected = []; this.go('newzone'); },
  after_newzone(){ this.initCfgState(); if(!Array.isArray(this.zoneSiteSelected)) this.zoneSiteSelected = []; this.zoneAdvSelected = []; this.filterZoneSiteOptions(); this.renderZoneSiteChips(); this.filterZoneAdvOptions(); this.renderZoneAdvChips(); },
  view_newzone(){
    const actives = DB.sites.filter(s=>s.status==='active');
    const picked = actives.find(s=>(this.zoneSiteSelected||[]).includes(s.id));
    const first = picked || actives[0];
    const ft = first?(first.type||'web'):'web';
    return `
      <div class="page-head">
        <div><h1>创建广告位</h1><p>绑定媒体并配置定向、出价与限制</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="App.go('zones')">← 返回广告位列表</button>
      </div>
      <div class="addsite-layout">
        <div class="addsite-main">
          <div class="card" style="margin-bottom:16px"><div class="card-pad">
            <div class="field"><label>广告位名称</label><input class="input" id="zName" placeholder="如：启动开屏"></div>
            <div class="field"><label>所属媒体</label>
              <details class="ms" id="zSiteMs">
                <summary class="ms-trigger"><span id="zSiteChips">全部媒体</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
                <div class="ms-panel">
                  <label class="ms-opt" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="zSiteAll" checked onchange="App.toggleZoneSiteAll(this.checked)"> 全部媒体</label>
                  <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="zSiteSearch" placeholder="搜索媒体名称 / ID / Code" oninput="App.filterZoneSiteOptions()" onclick="event.stopPropagation()"></div>
                  <div id="zSiteList">${this.zoneSiteOptions()}</div>
                </div>
              </details>
            </div>
            <div class="field" style="margin-bottom:0"><label>广告格式 <span class="muted" id="zFmtHint">（${SRC[ft].name}）</span></label>
              <div class="choice-grid" style="grid-template-columns:repeat(3,1fr)" id="zFmtGrid">${this.zoneFmtOptions(ft)}</div>
            </div>
            <div class="field" style="margin-bottom:0;margin-top:14px"><label>开放广告主</label>
              <details class="ms" id="zAdvMs">
                <summary class="ms-trigger"><span id="zAdvChips">全部广告主</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
                <div class="ms-panel">
                  <label class="ms-opt" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="zAdvAll" checked onchange="App.toggleZoneAdvAll(this.checked)"> 全部广告主</label>
                  <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="zAdvSearch" placeholder="搜索广告主名称 / ID / 分类" oninput="App.filterZoneAdvOptions()" onclick="event.stopPropagation()"></div>
                  <div id="zAdvList">${this.zoneAdvOptions()}</div>
                </div>
              </details>
              <div class="cell-sub" style="margin-top:6px">默认对全部广告主开放，也可指定仅对部分广告主开放</div>
            </div>
          </div></div>
          ${this.cfgSections()}
          <div class="flex" style="gap:10px;margin-top:18px">
            <button type="button" class="btn btn-primary" onclick="App.submitZone()">${svg(I.plus)}创建广告位</button>
            <button type="button" class="btn btn-ghost" onclick="App.go('zones')">取消</button>
          </div>
        </div>
        ${this.cfgPanel()}
      </div>`;
  },
  zoneFmtOptions(type){
    return (SRC_FMT[type]||SRC_FMT.web).map((k,i)=>`<label class="choice ${i===0?'sel':''}" data-fmt="${k}" onclick="App.pickFmt(this)"><span class="c-ico" style="color:${FMT[k].color}">${svg(FMT[k].ico)}</span><div class="c-body"><b>${FMT[k].name.split(' ')[0]}</b><small>${FMT[k].name.split(' ').slice(1).join(' ')||'高 eCPM'}</small></div><span class="c-check">${svg(I.check)}</span></label>`).join('');
  },
  refreshZoneFmts(){
    const s = this.currentZoneSite();
    const type = s ? (s.type||'web') : 'web';
    document.getElementById('zFmtGrid').innerHTML = this.zoneFmtOptions(type);
    document.getElementById('zFmtHint').textContent = `（${SRC[type].name}）`;
  },
  currentZoneSites(){
    const selected = this.zoneSiteSelected || [];
    const active = DB.sites.filter(s=>s.status==='active');
    return selected.length ? active.filter(s=>selected.includes(s.id)) : active;
  },
  currentZoneSite(){
    return this.currentZoneSites()[0] || null;
  },
  zoneSiteLabel(s){ return `${SRC[s.type||'web'].name} · ${s.host}`; },
  zoneSiteOptions(kw){
    kw = (kw||'').trim().toLowerCase();
    const selected = this.zoneSiteSelected || [];
    const list = DB.sites.filter(s=>s.status==='active').filter(s=>{
      const t = s.type || 'web';
      return !kw || [s.host, s.id, s.code, s.dept, s.cat, SRC[t].name, SRC[t].label].some(v=>String(v||'').toLowerCase().includes(kw));
    });
    return list.map(s=>{
      const t = s.type || 'web', S = SRC[t];
      return `<label class="ms-opt"><input type="checkbox" class="zSiteChk" value="${s.id}" ${selected.includes(s.id)?'checked':''} onchange="App.toggleZoneSite('${s.id}',this.checked)"> <span class="badge" style="color:${S.color};background:${S.bg};border-color:transparent;margin-right:8px">${S.name}</span><b>${s.host}</b><div class="cell-sub">${s.id} · ${s.code} · ${s.dept}</div></label>`;
    }).join('') || `<div class="ms-opt"><span class="cell-sub">无匹配媒体</span></div>`;
  },
  filterZoneSiteOptions(){
    const input = document.getElementById('zSiteSearch');
    const list = document.getElementById('zSiteList');
    if(list) list.innerHTML = this.zoneSiteOptions(input ? input.value : '');
    const all = document.getElementById('zSiteAll');
    if(all) all.checked = !(this.zoneSiteSelected||[]).length;
  },
  toggleZoneSiteAll(on){
    this.zoneSiteSelected = [];
    document.querySelectorAll('.zSiteChk').forEach(c=>c.checked=false);
    if(!on) document.getElementById('zSiteAll').checked = true;
    this.renderZoneSiteChips();
    this.refreshZoneFmts();
  },
  toggleZoneSite(id, on){
    const selected = new Set(this.zoneSiteSelected || []);
    if(on) selected.add(id); else selected.delete(id);
    this.zoneSiteSelected = [...selected];
    const all = document.getElementById('zSiteAll');
    if(all) all.checked = this.zoneSiteSelected.length===0;
    this.renderZoneSiteChips();
    this.refreshZoneFmts();
  },
  renderZoneSiteChips(){
    const el = document.getElementById('zSiteChips'); if(!el) return;
    const selected = this.zoneSiteSelected || [];
    el.textContent = selected.length ? selected.map(id=>{ const s=DB.sites.find(x=>x.id===id); return s?s.host:id; }).join('、') : '全部媒体';
  },
  selectZoneSite(id){
    this.zoneSiteSelected = id ? [id] : [];
    this.filterZoneSiteOptions();
    this.renderZoneSiteChips();
    this.refreshZoneFmts();
  },
  pickFmt(el){
    el.parentNode.querySelectorAll('.choice').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel');
  },
  submitZone(){
    const name = (document.getElementById('zName').value||'').trim() || '新建广告位';
    const selectedSites = this.currentZoneSites();
    if(!selectedSites.length){ this.toast('请选择所属媒体','info'); return; }
    const site = (this.zoneSiteSelected||[]).length ? selectedSites.map(s=>s.host).join('、') : '全部媒体';
    const src = selectedSites[0].type || 'web';
    const fmt = document.querySelector('#zFmtGrid .choice.sel').dataset.fmt;
    const id = (src==='app'?'Z-90':src==='h5'?'Z-92':'Z-88')+(500+DB.zones.length);
    const SIZE = {pop:'全屏弹窗', push:'360×120', ipp:'300×100', native:'响应式', video:'640×360', link:'直链', splash:'1080×1920', inter:'720×1280', reward:'全屏视频',
      micon:'200×200', banner:'728×90 / 320×50 / 320×100 / 700×300 / 720×150 / 700×200', feed:'700×300 / 512×512 / 270×480 / 200×200',
      splashimg:'1080×1920 / 750×1624', rect:'300×250', text:'最大 300 字符'};
    const on = key => { const el=document.getElementById('en-'+key); return !el || el.checked; };
    // 定向 / 出价定价 / 出价底价 / 投放限制
    let targeting = null;
    if(on('geo')) targeting = {geo: this.addGeo.length?this.addGeo.slice():['ALL'], audience:[...document.querySelectorAll('.audChk:checked')].map(c=>c.value)};
    let pricing = null;
    if(on('price')){ const byCountry={DEF:this.addPrice.DEF}; this.addGeo.forEach(cc=>byCountry[cc]=this.addPrice[cc]); pricing={model:document.querySelector('#newModel button.active').textContent, byCountry}; }
    let floor = null;
    if(on('floor')){ floor={DEF:this.addFloor.DEF}; this.addGeo.forEach(cc=>floor[cc]=this.addFloor[cc]); }
    let limits = null;
    if(on('limit')){
      limits = {};
      ['totalReq','totalImp','dailyImp','totalClk','dailyClk','totalConv','dailyConv'].forEach(k=>{
        const limOn = document.getElementById('lim-'+k+'-on');
        if(limOn && limOn.checked){ const v=parseFloat(document.getElementById('lim-'+k+'-val').value); limits[k]=isNaN(v)?null:v; }
      });
      limits.even = document.getElementById('lim-even')?.checked || false;
    }
    const advAll = document.getElementById('zAdvAll')?.checked;
    const advs = advAll ? ['ALL'] : (this.zoneAdvSelected||[]);
    DB.zones.unshift({id, name, site, src, fmt, size:SIZE[fmt]||'响应式', status:'active', created:'2026-07-16', imps:0, rev:0, ecpm:0, fill:0, mediaIds:(this.zoneSiteSelected||[]).length?this.zoneSiteSelected.slice():['ALL'], advertisers:advs.length?advs:['ALL'], targeting, pricing, floor, limits});
    this.save();
    this.go('zones');
    this.toast('广告位已创建');
  },
  // 开放广告主多选：全选与单选互斥联动
  zoneAdvOptions(kw){
    kw = (kw||'').trim().toLowerCase();
    const selected = this.zoneAdvSelected || [];
    const list = DB.advertisers.filter(a=>!kw || [a.id,a.name,a.cat,a.dept,a.sales,a.telegram].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(a=>`<label class="ms-opt"><input type="checkbox" class="zAdvChk" value="${a.id}" ${selected.includes(a.id)?'checked':''} onchange="App.toggleZoneAdv('${a.id}',this.checked)"> ${a.name}<span class="cell-sub" style="margin-left:6px">${a.id} · ${a.cat}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配广告主</span></div>`;
  },
  filterZoneAdvOptions(){
    const input = document.getElementById('zAdvSearch');
    const list = document.getElementById('zAdvList');
    if(list) list.innerHTML = this.zoneAdvOptions(input ? input.value : '');
  },
  toggleZoneAdvAll(on){
    this.zoneAdvSelected = [];
    document.querySelectorAll('.zAdvChk').forEach(c=>c.checked=false);
    if(!on) document.getElementById('zAdvAll').checked = true; // 不允许全部取消，回退为全部
    this.renderZoneAdvChips();
  },
  toggleZoneAdv(id, on){
    const selected = new Set(this.zoneAdvSelected || []);
    if(on) selected.add(id); else selected.delete(id);
    this.zoneAdvSelected = [...selected];
    document.getElementById('zAdvAll').checked = this.zoneAdvSelected.length===0;
    this.renderZoneAdvChips();
  },
  renderZoneAdvChips(){
    const el = document.getElementById('zAdvChips'); if(!el) return;
    const picked = this.zoneAdvSelected || [];
    el.textContent = picked.length===0 ? '全部广告主'
      : picked.map(id=>{const a=DB.advertisers.find(x=>x.id===id);return a?a.name:id;}).join('、');
  },

  /* =============================================================
     视图：接入开发文档
     ============================================================= */
  view_devdocs(){
    return `
    <div class="page-head">
      <div><h1>接入开发文档</h1><p>HilltopAds SDK 广告位接入指南 · v3.2.0</p></div>
      <div class="spacer"></div>
      <button class="btn btn-ghost" onclick="App.go('sites')">← 返回我的媒体</button>
    </div>
    <div class="doc-layout">
      <aside class="doc-toc">
        <div class="doc-toc-title">目录</div>
        <a class="doc-toc-link active" href="#doc-overview" onclick="App.docNav(event,'doc-overview')">概述</a>
        <a class="doc-toc-link" href="#doc-flow" onclick="App.docNav(event,'doc-flow')">接入流程</a>
        <a class="doc-toc-link" href="#doc-app" onclick="App.docNav(event,'doc-app')">App 接入（SDK）</a>
        <a class="doc-toc-sub" href="#doc-app-android" onclick="App.docNav(event,'doc-app-android')">Android</a>
        <a class="doc-toc-sub" href="#doc-app-ios" onclick="App.docNav(event,'doc-app-ios')">iOS</a>
        <a class="doc-toc-link" href="#doc-web" onclick="App.docNav(event,'doc-web')">Web / H5 接入（JS）</a>
        <a class="doc-toc-link" href="#doc-faq" onclick="App.docNav(event,'doc-faq')">常见问题</a>
      </aside>
      <article class="doc-main">
        ${this.docOverview()}
        ${this.docApp()}
        ${this.docWeb()}
        ${this.docFaq()}
      </article>
    </div>`;
  },
  docNav(e, id){
    e.preventDefault();
    document.querySelectorAll('.doc-toc-link,.doc-toc-sub').forEach(a=>a.classList.toggle('active', a.getAttribute('href')==='#'+id));
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  },
  codeBlock(lang, code){
    const safe = code.replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const raw = code.replace(/`/g,'').replace(/'/g,"\\'").replace(/\n/g,'\\n');
    return `<div class="code-card">
      <div class="code-bar"><span class="code-lang">${lang}</span><button class="code-copy" onclick="App.copy('${raw}',this)">${svg(I.copy)}复制</button></div>
      <pre class="code-body"><code>${safe}</code></pre>
    </div>`;
  },
  docOverview(){
    return `
    <section id="doc-overview" class="doc-section">
      <h2 class="doc-h2">概述</h2>
      <p class="doc-p">HilltopAds 提供统一的广告变现接入方案。根据流量类型选择对应接入方式：移动应用通过下载 SDK 引入，网站与 H5 通过引入 JS 代码引入。完成接入后即可按广告位 ID 加载并展示广告。</p>
      <table class="doc-table">
        <thead><tr><th>流量类型</th><th>接入方式</th><th>适用场景</th></tr></thead>
        <tbody>
          <tr><td><span class="badge" style="color:${SRC.app.color};background:${SRC.app.bg};border-color:transparent">App</span></td><td>下载 SDK 引入</td><td>Android / iOS 原生应用</td></tr>
          <tr><td><span class="badge" style="color:${SRC.web.color};background:${SRC.web.bg};border-color:transparent">Web</span></td><td>引入 JS 代码</td><td>桌面 / 移动网页</td></tr>
          <tr><td><span class="badge" style="color:${SRC.h5.color};background:${SRC.h5.bg};border-color:transparent">H5</span></td><td>引入 JS 代码</td><td>WAP / 小程序 H5</td></tr>
        </tbody>
      </table>
    </section>
    <section id="doc-flow" class="doc-section">
      <h2 class="doc-h2">接入流程</h2>
      <ol class="doc-steps">
        <li><b>创建媒体与广告位</b><span>在「我的媒体」接入站点 / 应用，并在「广告位」创建广告位，获取应用 Code 与广告位 ID。</span></li>
        <li><b>集成 SDK 或 JS</b><span>App 下载并集成 SDK；Web / H5 引入 JS 标签。</span></li>
        <li><b>初始化并加载广告</b><span>用应用 Code 初始化，按广告位 ID 加载对应格式广告。</span></li>
        <li><b>测试与上线</b><span>使用测试模式验证展示与回调，确认无误后关闭测试模式上线。</span></li>
      </ol>
    </section>`;
  },
  docApp(){
    const android = `// 1. settings.gradle 添加仓库\ndependencyResolutionManagement {\n  repositories { maven { url 'https://sdk.hilltopads.net/android' } }\n}\n\n// 2. build.gradle (:app) 添加依赖\ndependencies {\n  implementation 'net.hilltopads:sdk:3.2.0'\n}\n\n// 3. Application.onCreate() 初始化\nimport net.hilltopads.HilltopAds;\nHilltopAds.start(this, "APP-XXXX"); // 应用 Code 见广告位详情\n\n// 4. 加载并展示广告位（以激励视频为例）\nHilltopAds.loadRewarded("ZONE-10001", new RewardListener() {\n  @Override public void onLoaded()  { /* 加载成功 */ }\n  @Override public void onReward()  { /* 发放奖励 */ }\n  @Override public void onError(int code) { /* 错误处理 */ }\n});`;
    const ios = `// 1. Podfile 添加依赖\npod 'HilltopAdsSDK', '~> 3.2.0'\n\n// 2. AppDelegate.swift 初始化\nimport HilltopAdsSDK\nHilltopAds.start(appCode: "APP-XXXX") // 应用 Code 见广告位详情\n\n// 3. 加载并展示广告位（以开屏为例）\nHilltopAds.loadSplash(zoneId: "ZONE-10002") { result in\n  switch result {\n  case .loaded:  break // 加载成功\n  case .shown:   break // 展示完成\n  case .failed(let err): print(err)\n  }\n}`;
    return `
    <section id="doc-app" class="doc-section">
      <h2 class="doc-h2">App 接入（下载 SDK）</h2>
      <p class="doc-p">移动应用通过集成 HilltopAds SDK 接入。先下载对应平台 SDK，使用应用 Code 初始化，再按广告位 ID 加载对应格式广告。</p>
      <div class="doc-dl">
        <button class="btn btn-subtle btn-sm" onclick="App.toast('开始下载 Android SDK（演示）')">${svg(I.download)}Android SDK v3.2.0</button>
        <button class="btn btn-subtle btn-sm" onclick="App.toast('开始下载 iOS SDK（演示）')">${svg(I.download)}iOS SDK v3.2.0</button>
      </div>
      <h3 class="doc-h3" id="doc-app-android">Android</h3>
      <p class="doc-p">最低支持 Android 5.0 (API 21)，需 <code>INTERNET</code> 权限。</p>
      ${this.codeBlock('Gradle / Java', android)}
      <h3 class="doc-h3" id="doc-app-ios">iOS</h3>
      <p class="doc-p">最低支持 iOS 12，使用 CocoaPods 集成。</p>
      ${this.codeBlock('Swift', ios)}
    </section>`;
  },
  docWeb(){
    const js = `<!-- 1. 在每个页面的 </head> 之前引入 SDK -->\n<script src="https://cdn.hilltopads.net/sdk/v3/ht.js" async></script>\n\n<!-- 2. 在展示位置放置广告位容器 -->\n<div id="ht-zone-88500"></div>\n\n<!-- 3. 按广告位 ID 渲染（ZONE-ID 见广告位详情） -->\n<script>\n  window.HilltopAds = window.HilltopAds || [];\n  HilltopAds.push({ zone: "88500", target: "ht-zone-88500" });\n</script>`;
    return `
    <section id="doc-web" class="doc-section">
      <h2 class="doc-h2">Web / H5 接入（引入 JS）</h2>
      <p class="doc-p">网站与 H5 接入方式一致：将 JS 代码粘贴到页面 <code>&lt;/head&gt;</code> 之前，并在展示位置放置广告位容器，约 10 分钟开始计数。</p>
      ${this.codeBlock('HTML', js)}
      <div class="doc-note">H5 / WAP 页面使用同一套 JS 标签，广告位会自适应移动端尺寸，无需单独适配。</div>
    </section>`;
  },
  docFaq(){
    const faqs = [
      ['接入后多久开始有数据？','正确接入后约 10 分钟开始计数，收益数据通常 T+1 结算。'],
      ['应用 Code 和广告位 ID 在哪里获取？','应用 Code 在「我的媒体」对应媒体详情；广告位 ID 在「广告位」列表创建后获取。'],
      ['如何进行联调测试？','初始化时开启测试模式（test: true），可稳定返回测试广告，上线前请关闭。'],
      ['一个页面可以放多个广告位吗？','可以，为每个广告位放置独立容器并分别调用渲染即可。'],
    ];
    return `
    <section id="doc-faq" class="doc-section">
      <h2 class="doc-h2">常见问题</h2>
      ${faqs.map(f=>`<div class="doc-faq"><div class="doc-faq-q">${f[0]}</div><div class="doc-faq-a">${f[1]}</div></div>`).join('')}
    </section>`;
  },
  showMediaTag(id){
    const s = DB.sites.find(x=>x.id===id); if(!s) return;
    const t = s.type||'web';
    let tag, hint, method;
    if(t==='app'){
      method = 'SDK 接入';
      const isIos = (s.platform||'').toLowerCase().includes('ios');
      hint = '在 App 工程中集成 HilltopAds SDK，用应用 Code 初始化后即可加载广告位。';
      tag = isIos
        ? `// HilltopAds iOS SDK · ${s.host}\n// Podfile\npod 'HilltopAdsSDK', '~> 3.2.0'\n\n// AppDelegate.swift\nimport HilltopAdsSDK\nHilltopAds.start(appCode: "${s.code}")`
        : `// HilltopAds Android SDK · ${s.host}\n// build.gradle\nimplementation 'net.hilltopads:sdk:3.2.0'\n\n// Application.onCreate()\nHilltopAds.start(this, "${s.code}");`;
    } else {
      method = 'JS 接入';
      hint = `将以下 JS 代码粘贴到${t==='h5'?'H5 ':''}站点每个页面的 </head> 之前，约 10 分钟开始计数。`;
      tag = `<!-- HilltopAds JS · ${s.host} -->\n<script src="//cdn.hilltopads.net/sdk.js"\n  data-pub="${s.code}" data-type="${t}" async><\/script>`;
    }
    this.modal(`
      <div class="modal-head"><div><h3>接入代码 · ${s.host}</h3><p>${s.id} · ${SRC[t].name} · ${method}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <p class="muted" style="margin-bottom:12px;font-size:13px">${hint}</p>
        <div class="code-box">${tag.replace(/</g,'&lt;')}<button class="btn btn-sm" style="position:absolute;top:10px;right:10px;background:rgba(255,255,255,.12);color:#fff" onclick="App.copy(\`${tag.replace(/`/g,'')}\`,this)">${svg(I.copy)}</button></div>
        <div class="grid cols-3" style="margin-top:16px;gap:10px">
          <div class="card card-pad" style="text-align:center"><div class="cell-sub">接入方式</div><b style="font-size:17px;color:var(--positive)">${t==='app'?'SDK':'JS'}</b></div>
          <div class="card card-pad" style="text-align:center"><div class="cell-sub">应用 Code</div><b style="font-size:15px" class="mono">${s.code||'—'}</b></div>
          <div class="card card-pad" style="text-align:center"><div class="cell-sub">已建广告位</div><b style="font-size:17px">${s.zones}</b></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">完成</button><button class="btn btn-primary" onclick="App.copy(\`${tag.replace(/`/g,'')}\`);App.closeModal()">${svg(I.copy)}复制代码</button></div>`, true);
  },

  /* =============================================================
     视图：数据报表
     ============================================================= */
  view_report(){
    return `
    <div class="page-head">
      <div><h1>数据报表</h1><p>App × 部门 × 日期 多维明细 · 2026-06-12 至 2026-06-18 · UTC</p></div>
    </div>

    <div class="card" style="margin-bottom:18px">
      <div class="card-pad filter-bar">
        <div class="field" style="margin:0"><label>部门</label><select class="select" id="fDept" onchange="App.repDeptChange()"></select></div>
        <div class="field" style="margin:0;min-width:220px"><label>App</label>
          <details class="ms report-app-ms" id="fAppMs">
            <summary class="ms-trigger"><span id="fAppLabel">全部 App</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
            <div class="ms-panel">
              <label class="ms-opt" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="fAppAll" checked onchange="App.repToggleAppAll(this.checked)"> 全部 App</label>
              <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="fAppSearch" placeholder="搜索 App 名称" oninput="App.repFilterAppOptions()" onclick="event.stopPropagation()"></div>
              <div id="fAppList"></div>
            </div>
          </details>
        </div>
        <div class="field" style="margin:0"><label>开始日期</label><select class="select" id="fFrom"></select></div>
        <div class="field" style="margin:0"><label>结束日期</label><select class="select" id="fTo"></select></div>
        <div class="filter-actions">
          <button class="btn btn-primary" onclick="App.applyReportFilter()">${svg(I.report)}查询</button>
          <button class="btn btn-ghost" onclick="App.repResetFilter()">重置</button>
        </div>
      </div>
    </div>

    <div class="grid cols-4" id="repKpis" style="margin-bottom:18px"></div>

    <div class="grid cols-3" style="margin-bottom:18px">
      <div class="card" style="grid-column:span 2">
        <div class="card-head"><h3>每日收益与展示</h3><div class="spacer"></div><span class="cell-sub">近 7 日</span></div>
        <div class="card-pad"><div class="chart-box"><canvas id="repChart"></canvas></div></div>
      </div>
      <div class="card">
        <div class="card-head"><h3>流量来源占比</h3></div>
        <div class="card-pad"><div class="chart-box" style="height:200px"><canvas id="repSrcChart"></canvas></div><div class="flex-col" style="gap:9px;margin-top:14px" id="repSrcLegend"></div></div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3 id="repTitle">明细数据</h3><div class="spacer"></div>
        <input class="input" id="repSearch" style="width:170px;margin-right:10px" placeholder="搜索应用名称" oninput="App.applyReportFilter()">
        <span class="cell-sub" id="repCount" style="margin-right:12px"></span>
        <button class="btn btn-primary btn-sm" onclick="App.repExportOpen()">${svg(I.download)}自定义导出</button>
      </div>
      <div class="table-wrap" id="repBody"></div>
      <div id="reportPager"></div>
    </div>`;
  },
  srcAgg(){
    const a={};
    DB.zones.forEach(z=>{ const t=z.src||srcOf(z.site); (a[t]=a[t]||{imps:0,rev:0,n:0}); a[t].imps+=z.imps; a[t].rev+=z.rev; a[t].n++; });
    return a;
  },
  // 唯一部门 / App 列表
  repDepts(){ return [...new Set(DB.reportRows.map(r=>r.dept))]; },
  repApps(dept){ return [...new Set(DB.reportRows.filter(r=>!dept||dept==='__all'||r.dept===dept).map(r=>r.app))]; },
  repAppOptions(kw){
    const apps=this.repApps(this.val('fDept'));
    const selected=this.repAppSelected||[];
    const keyword=(kw||'').trim().toLowerCase();
    const list=apps.filter(app=>!keyword||app.toLowerCase().includes(keyword));
    return list.map(app=>`<label class="ms-opt"><input type="checkbox" class="fAppChk" value="${this.accountEsc(app)}" ${selected.includes(app)?'checked':''} onchange="App.repToggleApp('${this.accountEsc(app)}',this.checked)"> <span>${this.accountEsc(app)}</span></label>`).join('')
      || '<div class="ms-opt"><span class="cell-sub">无匹配 App</span></div>';
  },
  repRenderAppOptions(){
    const list=document.getElementById('fAppList');
    const search=document.getElementById('fAppSearch');
    if(list) list.innerHTML=this.repAppOptions(search?.value||'');
    const all=document.getElementById('fAppAll');
    if(all) all.checked=!(this.repAppSelected||[]).length;
    this.repRenderAppLabel();
  },
  repRenderAppLabel(){
    const label=document.getElementById('fAppLabel'); if(!label) return;
    const selected=this.repAppSelected||[];
    label.textContent=!selected.length?'全部 App':selected.length===1?selected[0]:`已选择 ${selected.length} 个 App`;
    label.title=!selected.length?'全部 App':selected.join('、');
  },
  repFilterAppOptions(){ this.repRenderAppOptions(); },
  repToggleAppAll(on){
    this.repAppSelected=[];
    if(!on){ const all=document.getElementById('fAppAll'); if(all) all.checked=true; }
    this.repRenderAppOptions();
  },
  repToggleApp(app,on){
    const selected=this.repAppSelected||[];
    this.repAppSelected=on?[...new Set([...selected,app])]:selected.filter(v=>v!==app);
    this.repRenderAppOptions();
  },
  // 当前筛选条件下的明细行
  repFiltered(){
    const dept = this.val('fDept'), apps = this.repAppSelected||[];
    const kw = (document.getElementById('repSearch')||{value:''}).value.trim().toLowerCase();
    const days = DB.trend.days.map(d=>'2026-'+d);
    let from = this.val('fFrom') || days[0], to = this.val('fTo') || days[days.length-1];
    if(from>to){ const t=from; from=to; to=t; }
    return DB.reportRows.filter(r=>
      (!dept || dept==='__all' || r.dept===dept) &&
      (!apps.length || apps.includes(r.app)) &&
      r.date>=from && r.date<=to &&
      (!kw || r.app.toLowerCase().includes(kw)));
  },
  val(id){ const el=document.getElementById(id); return el ? el.value : ''; },
  // 部门切换 → 联动 App 下拉
  repDeptChange(){
    const dept = this.val('fDept');
    const available=this.repApps(dept);
    this.repAppSelected=(this.repAppSelected||[]).filter(app=>available.includes(app));
    const search=document.getElementById('fAppSearch'); if(search) search.value='';
    this.repRenderAppOptions();
    this.applyReportFilter();
  },
  repResetFilter(){
    document.getElementById('fDept').value='__all';
    this.repAppSelected=[];
    this.repDeptChange();
    const days = DB.trend.days.map(d=>'2026-'+d);
    document.getElementById('fFrom').value=days[0];
    document.getElementById('fTo').value=days[days.length-1];
    this.applyReportFilter();
  },
  // 渲染 KPI 汇总（按全量筛选结果）+ 明细表首页
  applyReportFilter(){
    const rows = this.repFiltered();
    const sum = rows.reduce((s,r)=>{ s.req+=r.req; s.imps+=r.imps; s.clicks+=r.clicks; s.resp+=r.resp; return s; },
      {req:0,imps:0,clicks:0,resp:0});
    const fill = sum.req? sum.imps/sum.req*100 : 0;
    const kpis = [['总请求数',fmtNum(sum.req)],['总展示量',fmtNum(sum.imps)],['总点击量',fmtNum(sum.clicks)],['平均填充率 <span class="tip-icon" title="平均填充率 = Σ(各广告位展示次数) ÷ Σ(各广告位竞价请求数) × 100%">&#9432;</span>',fill.toFixed(1)+'%']];
    document.getElementById('repKpis').innerHTML = kpis.map(k=>`<div class="card kpi"><div class="kpi-label">${k[0]}</div><div class="kpi-val" style="margin-top:6px">${k[1]}</div></div>`).join('');
    this.pages.report = 1;          // 筛选变化回到第 1 页
    this.renderReportRows(rows);
  },
  // 渲染明细表（按当前页切片）+ 分页条
  renderReportRows(rows){
    const page = this.pageSlice(rows, 'report');
    const th = REPORT_COLS.map(c=>`<th class="${c.num?'num':''}">${c.label}</th>`).join('');
    const body = page.map(r=>'<tr>'+REPORT_COLS.map(c=>{
      const v = c.fmt ? c.fmt(r[c.key]) : r[c.key];
      const cls = c.num?'num':(c.key==='app'?'cell-main':'');
      return `<td class="${cls}">${v}</td>`;
    }).join('')+'</tr>').join('');
    document.getElementById('repCount').textContent = `共 ${rows.length} 行`;
    document.getElementById('repBody').innerHTML = rows.length
      ? `<table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table>`
      : `<div class="card-pad muted" style="text-align:center;padding:36px">当前筛选条件下暂无数据</div>`;
    document.getElementById('reportPager').innerHTML = rows.length ? this.pagerHTML('report', rows.length) : '';
  },
  after_report(){
    this.mkChart('repChart','line',{
      labels:['06-12','06-13','06-14','06-15','06-16','06-17','06-18'],
      datasets:[{label:'收益',data:[1020,1155,998,1312,1188,1404,1242],borderColor:cssVar('--accent'),backgroundColor:'rgba(31,157,118,.1)',fill:true,tension:.4,borderWidth:2.5,pointRadius:3,pointBackgroundColor:cssVar('--accent')}]
    },{scales:{y:{grid:{color:cssVar('--grid')},ticks:{callback:v=>'$'+v}},x:{grid:{display:false}}}});
    const a=this.srcAgg(), keys=Object.keys(SRC), fc=keys.map(t=>SRC[t].color);
    this.mkChart('repSrcChart','doughnut',{labels:keys.map(t=>SRC[t].name),datasets:[{data:keys.map(t=>(a[t]||{rev:0}).rev),backgroundColor:fc,borderWidth:0,cutout:'66%'}]});
    document.getElementById('repSrcLegend').innerHTML=keys.map((t,i)=>`<div class="flex between"><span class="flex" style="gap:8px"><i style="width:10px;height:10px;border-radius:3px;background:${fc[i]}"></i>${SRC[t].name}</span><b>${fmtMoney((a[t]||{rev:0}).rev)}</b></div>`).join('');

    // 初始化筛选下拉
    const days = DB.trend.days.map(d=>'2026-'+d);
    document.getElementById('fDept').innerHTML = `<option value="__all">全部部门</option>` + this.repDepts().map(d=>`<option value="${d}">${d}</option>`).join('');
    this.repAppSelected=[];
    this.repRenderAppOptions();
    document.getElementById('fFrom').innerHTML = days.map(d=>`<option value="${d}">${d}</option>`).join('');
    document.getElementById('fTo').innerHTML = days.map((d,i)=>`<option value="${d}" ${i===days.length-1?'selected':''}>${d}</option>`).join('');
    this.applyReportFilter();
  },

  /* ---------- 自定义导出 ---------- */
  repExportOpen(){
    const n = this.repFiltered().length;
    this.modal(`
      <div class="modal-head"><div><h3>自定义导出</h3><p>勾选需要导出的字段 · 按当前筛选导出 ${n} 行</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <div class="field" style="margin-bottom:10px"><label>导出字段</label>
          <div class="export-cols">
            ${REPORT_COLS.map(c=>`<label class="check-pill"><input type="checkbox" class="expCol" value="${c.key}" checked> ${c.label}</label>`).join('')}
          </div>
        </div>
        <div class="field" style="margin:0"><label>导出格式</label>
          <select class="select" id="expFmt"><option value="csv">CSV（Excel 兼容，UTF-8）</option></select>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" onclick="App.repToggleCols(this)" data-all="1">全不选</button>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="App.closeModal()">取消</button>
        <button class="btn btn-primary" onclick="App.repDoExport()">${svg(I.download)}导出</button>
      </div>`);
  },
  repToggleCols(btn){
    const on = btn.dataset.all==='1';
    document.querySelectorAll('.expCol').forEach(c=>c.checked=!on);
    btn.dataset.all = on?'0':'1';
    btn.textContent = on?'全选':'全不选';
  },
  repDoExport(){
    const keys = [...document.querySelectorAll('.expCol:checked')].map(c=>c.value);
    if(!keys.length){ this.toast('请至少选择一个字段','warn'); return; }
    const cols = REPORT_COLS.filter(c=>keys.includes(c.key));
    const rows = this.repFiltered();
    const esc = v => /[",\n]/.test(v) ? `"${String(v).replace(/"/g,'""')}"` : v;
    const head = cols.map(c=>esc(c.label)).join(',');
    const lines = rows.map(r=>cols.map(c=>{
      // 数值导出原始值（百分比保留小数、金额带 2 位），文本原样
      if(c.key==='fill') return r.fill.toFixed(1)+'%';
      if(c.key==='ctr')  return r.ctr.toFixed(2)+'%';
      if(c.key==='ecpm') return r.ecpm.toFixed(2);
      return esc(r[c.key]);
    }).join(',')).join('\n');
    const csv = '﻿' + head + '\n' + lines;
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const from = this.val('fFrom'), to = this.val('fTo');
    link.href = url; link.download = `SSP报表_${from}_${to}.csv`;
    document.body.appendChild(link); link.click(); link.remove();
    URL.revokeObjectURL(url);
    this.closeModal();
    this.toast(`已导出 ${rows.length} 行 · ${cols.length} 个字段`);
  },
  financeLedger(){
    const income=(DB.earnings||[]).map(r=>({...r,type:'income',method:'平台结算'}));
    const withdrawals=(DB.payments||[]).map((r,i)=>({id:r.id||`WD-${String(260601-i).padStart(6,'0')}`,date:r.date+(r.date.length===10?' 10:00':''),type:'withdraw',source:'提现',detail:`${r.method||'USDT'} · ${DB.payout?.network||'TRC20'} · ${(DB.payout?.addr||'').slice(0,6)}••••${(DB.payout?.addr||'').slice(-4)}`,method:r.method||'USDT',amount:r.amount,status:r.status||'pending',reason:r.reason||'',reviewedAt:r.reviewedAt||'',paidAt:r.paidAt||'',txHash:r.txHash||''}));
    return [...income,...withdrawals].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  },
  financeStatusBadge(status){
    const m={settled:['green','已入账'],paid:['green','已到账'],pending:['amber','待审核'],rejected:['red','已拒绝']},v=m[status]||['gray',status||'—'];return `<span class="badge ${v[0]}">${v[1]}</span>`;
  },
  view_earnings(){
    const rows=this.financeLedger(),month='2026-06',monthIncome=rows.filter(r=>r.type==='income'&&r.date.startsWith(month)).reduce((s,r)=>s+r.amount,0),monthWithdraw=rows.filter(r=>r.type==='withdraw'&&r.status!=='rejected'&&r.date.startsWith(month)).reduce((s,r)=>s+r.amount,0);
    return `<div class="page-head"><div><h1>收益账单</h1><p>统一查看账户余额、收益结算与提现审核记录</p></div><div class="spacer"></div><button class="btn btn-primary" onclick="App.openWithdraw()">${svg('<path d="M12 19V5M5 12l7-7 7 7"/>')}申请提现</button></div>
    <div class="grid cols-3" style="margin-bottom:18px">
      <div class="card kpi" style="border-color:color-mix(in srgb,var(--accent) 24%,var(--border));background:linear-gradient(135deg,var(--accent-soft),var(--surface))"><div class="kpi-label">账户余额</div><div class="kpi-val" style="margin-top:9px">${fmtMoney(DB.balance)}</div><div class="cell-sub" style="margin-top:8px">当前可用于申请提现的账户金额</div></div>
      <div class="card kpi"><div class="kpi-label">本月收益</div><div class="kpi-val" style="margin-top:9px;color:var(--positive)">${fmtMoney(monthIncome)}</div><div class="cell-sub" style="margin-top:8px">2026 年 6 月已入账收益</div></div>
      <div class="card kpi"><div class="kpi-label">本月提现</div><div class="kpi-val" style="margin-top:9px">${fmtMoney(monthWithdraw)}</div><div class="cell-sub" style="margin-top:8px">包含待审核及已到账提现</div></div>
    </div>
    <div class="card"><div class="card-head"><div><h3>提现与收益记录</h3><div class="cell-sub" style="margin-top:4px">提现申请提交后由 OPS 财务审核</div></div><div class="spacer"></div><select class="select" id="finType" style="width:130px" onchange="App.renderFinanceLedger()"><option value="">全部类型</option><option value="income">收益</option><option value="withdraw">提现</option></select><select class="select" id="finStatus" style="width:145px" onchange="App.renderFinanceLedger()"><option value="">全部状态</option><option value="settled">已入账</option><option value="pending">待审核</option><option value="paid">已到账</option><option value="rejected">已拒绝</option></select><input class="input" id="finSearch" style="width:210px" placeholder="搜索流水号 / 说明" oninput="App.renderFinanceLedger()"></div>
      <div class="table-wrap"><table class="roomy"><thead><tr><th>流水号</th><th>时间</th><th>类型</th><th>来源</th><th class="num">金额</th><th>状态</th><th class="act">操作</th></tr></thead><tbody id="financeLedgerBody"></tbody></table></div><div id="financeLedgerEmpty"></div></div>`;
  },
  after_earnings(){this.renderFinanceLedger();},
  renderFinanceLedger(){
    const type=document.getElementById('finType')?.value||'',status=document.getElementById('finStatus')?.value||'',kw=(document.getElementById('finSearch')?.value||'').trim().toLowerCase();
    const rows=this.financeLedger().filter(r=>(!type||r.type===type)&&(!status||r.status===status)&&(!kw||[r.id,r.source,r.detail,r.method].some(v=>String(v||'').toLowerCase().includes(kw))));
    const body=document.getElementById('financeLedgerBody');if(!body)return;
    body.innerHTML=rows.map(r=>`<tr><td class="mono cell-main">${r.id}</td><td class="mono cell-sub">${r.date}</td><td><span class="badge ${r.type==='income'?'green':'blue'}">${r.type==='income'?'收益':'提现'}</span></td><td class="cell-main">${r.source}</td><td class="num cell-main" style="color:${r.type==='income'?'var(--positive)':'var(--text)'}">${r.type==='income'?'+':'-'}${fmtMoney(r.amount)}</td><td>${this.financeStatusBadge(r.status)}</td><td class="act"><button class="btn btn-ghost btn-sm" onclick="App.openFinanceDetail('${r.id}')">查看详情</button></td></tr>`).join('')||`<tr><td colspan="7"><div class="empty">${svg(I.cash)}<div>没有符合条件的记录</div></div></td></tr>`;
  },
  openFinanceDetail(id){
    const r=this.financeLedger().find(x=>x.id===id);if(!r)return;const e=v=>this.accountEsc(String(v??'—'));
    if(r.type==='income'){
      const seed=parseInt(String(r.id).replace(/\D/g,'').slice(-4),10)||101,requests=1284000+seed*31,imps=Math.round(requests*.946),clicks=Math.round(imps*.0084),fill=(imps/requests*100).toFixed(1),ecpm=(r.amount/imps*1000).toFixed(2),day=r.date.slice(0,10);
      this.modal(`<div class="modal-head"><div><h3>收益记录详情</h3><p>${e(r.id)} · ${e(r.date)}</p></div><div class="spacer"></div>${this.financeStatusBadge(r.status)}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">
        <div class="card card-pad" style="margin-bottom:16px;background:linear-gradient(135deg,var(--accent-soft),var(--surface))"><div class="flex between"><div><div class="cell-sub">最终入账金额</div><b style="display:block;margin-top:6px;font-size:28px;color:var(--positive)">+${fmtMoney(r.amount)}</b></div><span class="badge green">广告收益</span></div></div>
        <div class="grid cols-2" style="gap:16px"><div class="form-section" style="margin:0"><div class="form-section-title">结算批次</div><div class="kv-row"><span class="kv-k">批次编号</span><span class="kv-v mono">ST-${day.replace(/-/g,'')}-01</span></div><div class="kv-row"><span class="kv-k">统计周期</span><span class="kv-v mono">${day} 00:00–23:59</span></div><div class="kv-row"><span class="kv-k">入账时间</span><span class="kv-v mono">${e(r.date)}</span></div><div class="kv-row"><span class="kv-k">结算范围</span><span class="kv-v">账户下全部有效媒体与广告位</span></div><div class="kv-row"><span class="kv-k">结算币种</span><span class="kv-v">USD</span></div><div class="kv-row"><span class="kv-k">数据时区</span><span class="kv-v">UTC</span></div></div>
        <div class="form-section" style="margin:0"><div class="form-section-title">账户汇总数据</div><div class="kv-row"><span class="kv-k">广告请求量</span><span class="kv-v mono">${fmtNum(requests)}</span></div><div class="kv-row"><span class="kv-k">有效展示</span><span class="kv-v mono">${fmtNum(imps)}</span></div><div class="kv-row"><span class="kv-k">点击量</span><span class="kv-v mono">${fmtNum(clicks)}</span></div><div class="kv-row"><span class="kv-k">综合填充率</span><span class="kv-v">${fill}%</span></div><div class="kv-row"><span class="kv-k">综合 eCPM</span><span class="kv-v">$${ecpm}</span></div><div class="kv-row"><span class="kv-k">结算方式</span><span class="kv-v">每日批量结算</span></div></div></div>
      </div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`,true);return;
    }
    const p=DB.payout||{},pending=r.status==='pending',paid=r.status==='paid',rejected=r.status==='rejected',tx=r.txHash||'8f3a91c42d6e7b5a02f14d82c05e91a78d3b6e90921c84e1';
    this.modal(`<div class="modal-head"><div><h3>提现记录详情</h3><p>${e(r.id)} · ${e(r.date)}</p></div><div class="spacer"></div>${this.financeStatusBadge(r.status)}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">
      <div class="card card-pad" style="margin-bottom:16px;background:var(--surface-2)"><div class="flex between"><div><div class="cell-sub">提现金额</div><b style="display:block;margin-top:6px;font-size:28px">${fmtMoney(r.amount)}</b></div><div style="text-align:right"><div class="cell-sub">实际到账</div><b style="display:block;margin-top:6px;font-size:18px">${fmtMoney(r.amount)} USDT</b></div></div></div>
      <div class="grid cols-2" style="gap:16px"><div class="form-section" style="margin:0"><div class="form-section-title">申请信息</div><div class="kv-row"><span class="kv-k">申请时间</span><span class="kv-v mono">${e(r.date)}</span></div><div class="kv-row"><span class="kv-k">申请人</span><span class="kv-v">${e((DB.profile.account?.firstName||'')+' '+(DB.profile.account?.lastName||''))}</span></div><div class="kv-row"><span class="kv-k">认证主体</span><span class="kv-v">${e(DB.profile.account?.companyName||'Victor Wang')}</span></div><div class="kv-row"><span class="kv-k">提现金额</span><span class="kv-v">${fmtMoney(r.amount)}</span></div><div class="kv-row"><span class="kv-k">手续费</span><span class="kv-v">$0.00</span></div><div class="kv-row"><span class="kv-k">安全验证</span><span class="kv-v">认证邮箱验证码</span></div></div>
      <div class="form-section" style="margin:0"><div class="form-section-title">收款信息</div><div class="kv-row"><span class="kv-k">币种</span><span class="kv-v">USDT</span></div><div class="kv-row"><span class="kv-k">网络</span><span class="kv-v">${e(p.network||'TRC20')}</span></div><div class="kv-row"><span class="kv-k">钱包地址</span><span class="kv-v mono">${e((p.addr||'').slice(0,8)+'••••'+(p.addr||'').slice(-6))}</span></div><div class="kv-row"><span class="kv-k">钱包类型</span><span class="kv-v">${p.walletType==='exchange'?'交易所钱包':p.walletType==='individual'?'个人钱包':'公司钱包'}</span></div><div class="kv-row"><span class="kv-k">地址备注</span><span class="kv-v">${e(p.label||'公司财务钱包')}</span></div></div></div>
      <div class="form-section" style="margin:16px 0 0"><div class="form-section-title">审核与付款记录</div><div class="kv-row"><span class="kv-k">提交审核</span><span class="kv-v mono">${e(r.date)}</span></div><div class="kv-row"><span class="kv-k">审核人</span><span class="kv-v">${pending?'待分配':'Mia · OPS 财务'}</span></div><div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${pending?'—':e(r.reviewedAt||r.date)}</span></div>${rejected?`<div class="kv-row"><span class="kv-k">拒绝原因</span><span class="kv-v" style="color:var(--danger)">${e(r.reason||'收款信息未通过安全核验')}</span></div>`:''}${paid?`<div class="kv-row"><span class="kv-k">付款时间</span><span class="kv-v mono">${e(r.paidAt||r.date)}</span></div><div class="kv-row"><span class="kv-k">链上 TxID</span><span class="kv-v mono" style="word-break:break-all">${tx}</span></div><div class="kv-row"><span class="kv-k">区块确认</span><span class="kv-v"><span class="badge green">已确认</span></span></div>`:''}</div>
    </div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button>${paid?`<button class="btn btn-subtle" onclick="App.copy('${tx}',this)">${svg(I.copy)}复制 TxID</button>`:''}${rejected?`<button class="btn btn-primary" onclick="App.closeModal();App.openWithdraw()">重新申请提现</button>`:''}</div>`,true);
  },

  openWithdraw(){
    const p = DB.payout, A=DB.profile.account||{};
    if(A.identityVerified!==true){
      const reviewing=A.verificationStatus==='review';
      this.modal(`<div class="modal-head"><div><h3>${reviewing?'身份认证正在审核中':'请先完成身份认证'}</h3><p>提现前需要完成账户主体认证</p></div></div><div class="modal-body"><div class="form-section" style="margin:0"><b>${reviewing?'认证资料尚未审核通过':'当前账户尚未完成认证'}</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">${reviewing?'请等待平台审核通过后再绑定收款钱包并发起提现。':'身份认证通过后，才可以绑定收款钱包并发起提现。'}</div></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.closeModal();App.verificationStep=1;App.go('verification')">${reviewing?'查看认证状态':'前往身份认证'}</button></div>`);
      return;
    }
    if(!p.bound){this.openBindPayout();return;}
    this.modal(`
      <div class="modal-head"><div><h3>申请提现</h3><p>可提现余额 ${fmtMoney(DB.balance)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <div class="field"><label>收款币种</label>
          <div class="card card-pad flex between" style="background:var(--surface-2);align-items:center">
            <div class="flex" style="align-items:center;gap:10px"><span style="font-size:20px">💲</span><div><b>${p.coin}</b><br><small class="muted">${p.network} 网络</small></div></div>
            <span class="badge green">唯一币种</span>
          </div>
        </div>
        <div class="field"><label>收款地址（${p.network}）</label>
          <input class="input mono" value="${p.addr}" readonly style="font-size:12.5px">
          <div class="hint">最低提现 ${fmtMoney(p.min)} · 0 手续费 · 预计 ${p.eta}到账</div>
        </div>
        <div class="field"><label>提现金额</label>
          <div class="inline-prefix"><span class="pfx">$</span><input class="input" id="wAmt" value="${DB.balance.toFixed(2)}" oninput="App.calcWithdraw()"></div>
          <div class="flex between" style="margin-top:6px"><span class="hint" id="wAmtHint"></span><button class="btn btn-subtle btn-sm" onclick="App.maxWithdraw()">全部提现</button></div>
        </div>
        <div class="card card-pad" style="background:var(--surface-2)">
          <div class="flex between"><span class="muted">实际到账</span><b style="font-size:18px" id="wNet">${fmtMoney(DB.balance)} USDT</b></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" id="wSubmit" onclick="App.doWithdraw()">${svg(I.check)}确认提现</button></div>`);
    this.calcWithdraw();
  },
  openBindPayout(){
    const p=DB.payout||{},A=DB.profile.account||{},e=v=>this.accountEsc(v||'');
    this.modal(`<div class="modal-head"><div><h3>绑定加密货币收款地址</h3><p>首次提现前，请先验证并保存您的 USDT 收款钱包</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body">
      <div class="form-section" style="margin-top:0"><b style="font-size:13px">收款网络</b><div class="input-row" style="margin-top:12px"><div class="field"><label>收款币种 <span class="req">*</span></label><input class="input" value="USDT" readonly></div><div class="field"><label>区块链网络 <span class="req">*</span></label><select class="select" id="payoutNetwork"><option value="TRC20" selected>TRC20</option></select></div></div><div class="field"><label>钱包地址 <span class="req">*</span></label><input class="input mono" id="payoutAddr" value="${e(p.addr)}" placeholder="请输入 TRC20 钱包地址"><div class="hint">请确认钱包支持 USDT-TRC20；网络或地址填写错误可能导致资产无法找回。</div></div><div class="input-row"><div class="field"><label>钱包归属类型 <span class="req">*</span></label><select class="select" id="payoutWalletType"><option value="company" ${p.walletType==='company'?'selected':''}>公司钱包</option><option value="individual" ${p.walletType==='individual'?'selected':''}>个人钱包</option><option value="exchange" ${p.walletType==='exchange'?'selected':''}>交易所钱包</option></select></div><div class="field"><label>地址备注 <span class="req">*</span></label><input class="input" id="payoutLabel" value="${e(p.label||'公司财务钱包')}"></div></div></div>
      <div class="form-section"><b style="font-size:13px">安全验证</b><div class="cell-sub" style="margin-top:5px">验证码将发送至认证邮箱 ${e(A.email)}</div><div class="flex" style="gap:8px;margin-top:12px"><input class="input" id="payoutCode" value="682941" maxlength="6" placeholder="输入 6 位验证码"><button class="btn btn-subtle" onclick="App.toast('验证码已重新发送至认证邮箱')">发送验证码</button></div></div>
      <div class="doc-note">平台不会要求您提供钱包私钥、助记词或钱包密码。修改收款地址后，提现可能进入安全审核。</div>
    </div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.savePayoutBinding()">验证并绑定</button></div>`,true);
  },
  savePayoutBinding(){
    const addr=(document.getElementById('payoutAddr')?.value||'').trim(),code=(document.getElementById('payoutCode')?.value||'').trim();
    if(!addr){this.toast('请填写钱包地址','warn');return;}if(!code){this.toast('请输入邮箱验证码','warn');return;}
    Object.assign(DB.payout,{addr,network:document.getElementById('payoutNetwork')?.value||'TRC20',walletType:document.getElementById('payoutWalletType')?.value||'company',label:(document.getElementById('payoutLabel')?.value||'收款钱包').trim(),bound:true,verifiedAt:'2026-08-18 17:20'});
    this.save();this.closeModal();this.toast('USDT 收款地址已绑定');setTimeout(()=>this.openWithdraw(),250);
  },
  // 实时计算到账金额 / 校验最低额与余额（USDT 0 手续费，到账=提现额）
  calcWithdraw(){
    const p=DB.payout;
    const amt=parseFloat(document.getElementById('wAmt').value)||0;
    document.getElementById('wNet').textContent=fmtMoney(Math.max(0,amt))+' USDT';
    const btn=document.getElementById('wSubmit');
    const hint=document.getElementById('wAmtHint');
    let err='';
    if(amt>DB.balance) err='超出可提现余额';
    else if(amt<p.min) err=`低于最低提现额 ${fmtMoney(p.min)}`;
    hint.textContent=err; hint.style.color=err?'var(--danger,#e5484d)':'';
    btn.disabled=!!err; btn.style.opacity=err?'.5':''; btn.style.pointerEvents=err?'none':'';
  },
  maxWithdraw(){ document.getElementById('wAmt').value=DB.balance.toFixed(2); this.calcWithdraw(); },
  doWithdraw(){
    const p=DB.payout;
    if(!p.bound){this.openBindPayout();return;}
    const amt=parseFloat(document.getElementById('wAmt').value)||0;
    if(amt>DB.balance || amt<p.min) return;
    DB.balance=+(DB.balance-amt).toFixed(2);
    DB.payments.unshift({id:'WD-'+Date.now(),date:'2026-08-18 17:30', method:p.coin, amount:+amt.toFixed(2), status:'pending'});
    const balTop=document.getElementById('balTop');if(balTop)balTop.textContent=fmtMoney(DB.balance);
    this.closeModal(); this.go(this.cur);
    this.toast(`提现申请已提交，${fmtMoney(amt)} USDT 将于 ${p.eta}内到账`);
  },

  /* =============================================================
     视图：推荐计划
     ============================================================= */
  view_referral(){
    const link = 'https://hilltopads.com/r/victor30412';
    return `
    <div class="page-head"><div><h1>推荐计划</h1><p>邀请发布商或广告商，均享对方收益 5% 终身返佣</p></div></div>
    <div class="grid cols-3" style="margin-bottom:18px">
      <div class="card kpi"><div class="kpi-label">累计返佣</div><div class="kpi-val" style="margin-top:6px">${fmtMoney(DB.refEarn)}</div></div>
      <div class="card kpi"><div class="kpi-label">已邀请</div><div class="kpi-val" style="margin-top:6px">${DB.refCount} 人</div></div>
      <div class="card kpi"><div class="kpi-label">活跃下线</div><div class="kpi-val" style="margin-top:6px">5 人</div></div>
    </div>
    <div class="card" style="margin-bottom:18px">
      <div class="card-head"><h3>我的专属邀请链接</h3></div>
      <div class="card-pad flex" style="gap:10px">
        <input class="input mono" value="${link}" readonly>
        <button class="btn btn-primary" onclick="App.copy('${link}',this)">${svg(I.copy)}复制</button>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h3>返佣明细</h3></div>
      <div class="table-wrap"><table><thead><tr><th>ID</th><th>角色</th><th>加入时间</th><th class="num">本月贡献收益</th><th class="num">我的返佣</th></tr></thead>
        <tbody id="refBody"></tbody>
      </table></div>
      <div id="referralPager"></div>
    </div>`;
  },
  after_referral(){ this.pages.referral=1; this.renderReferral(); },
  renderReferral(){
    const all = DB.referrals;
    const list = this.pageSlice(all, 'referral');
    document.getElementById('refBody').innerHTML = list.map(r=>`<tr><td class="cell-main mono">${r.user}</td><td><span class="badge ${r.role==='发布商'?'green':'blue'}">${r.role}</span></td><td class="mono">${r.date}</td><td class="num">${fmtMoney(r.rev)}</td><td class="num cell-main" style="color:var(--positive)">+${fmtMoney(r.rev*0.05)}</td></tr>`).join('');
    document.getElementById('referralPager').innerHTML = this.pagerHTML('referral', all.length);
  },

  /* =============================================================
     视图：账户设置
     ============================================================= */
  view_settings(){
    return `
    <div class="page-head"><div><h1>账户设置</h1><p>基本信息、角色配置与账号管理</p></div></div>
    <div class="segment" id="setTabs" style="margin-bottom:18px">
      ${[['basic','基本信息'],['roles','角色配置'],['accounts','账号配置'],['security','安全设置']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.setSettingsTab(this,'${t[0]}')">${t[1]}</button>`).join('')}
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
    document.getElementById('setContent').innerHTML =
      tab==='roles' ? this.setView_roles() :
      tab==='accounts' ? this.setView_accounts() :
      tab==='security' ? this.setView_security() :
      this.setView_basic();
    if(tab==='accounts') this.renderAccounts();
  },
  setView_basic(){
    const P = DB.profile;
    const A = P.account||{firstName:'Victor',lastName:'Wang',email:'victor@mail.com',phone:'+357 99 123456',country:'CY',businessType:'gaming',contactType:'telegram',contactValue:'@victor_ads'};
    const LANGS = [['zh-CN','简体中文'],['zh-TW','繁體中文'],['en','English'],['es','Español'],['id','Bahasa Indonesia'],['ru','Русский']];
    const SKINS = ['#1f9d76','#5b5bf0','#2f6fed','#0ea5a3','#d99a00','#e0584b','#8b5cf6','#0f1b2d'];
    const COUNTRIES=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']];
    const BUSINESSES=[['dating','约会'],['gaming','游戏'],['utilities','工具'],['streaming','流媒体'],['nutra','营养品'],['finance','金融']], CONTACTS=[['telegram','Telegram'],['skype','Skype'],['whatsapp','WhatsApp']], e=v=>this.accountEsc(v||'');
    return `
    <div class="card" style="margin-bottom:18px">
      <div class="card-head"><h3>账户主体信息</h3><div class="spacer"></div><span class="cell-sub">资料来源：注册信息</span></div><div class="card-pad">
        <div class="field"><label>账户类型与身份状态</label><div class="flex" style="gap:12px;flex-wrap:wrap">${A.identityVerified?`<span class="badge ${A.type==='company'?'blue':'gray'}">${A.type==='company'?'公司账户':'个人账户'}</span><span style="display:inline-flex;align-items:center;gap:6px;color:var(--positive);font-size:12.5px;font-weight:650"><i style="width:7px;height:7px;border-radius:50%;background:var(--positive)"></i>身份已验证</span>`:'<span style="display:inline-flex;align-items:center;gap:6px;color:var(--warning);font-size:12.5px;font-weight:650"><i style="width:7px;height:7px;border-radius:50%;background:var(--warning)"></i>待认证</span>'}</div><div class="flex between" style="margin-top:12px;gap:16px"><div class="cell-sub">账户类型由主体认证结果确定，不支持在此修改</div>${A.identityVerified?'':`<button class="btn btn-primary" style="box-shadow:0 5px 14px rgba(31,157,118,.2)" onclick="App.verificationStep=1;App.go('verification')">立即进行身份认证${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`}</div></div>
        ${A.type==='company'?`<div class="input-row"><div class="field"><label>公司名称 <span class="req">*</span></label><input class="input" id="pfCompany" value="${e(A.companyName)}"></div><div class="field"><label>公司注册编号 <span class="req">*</span></label><input class="input" id="pfRegNo" value="${e(A.registrationNo)}"></div></div>`:''}
        <div class="input-row"><div class="field"><label>${A.type==='company'?'联系人名字':'名字'} <span class="req">*</span></label><input class="input" id="pfFirst" value="${e(A.firstName)}"></div><div class="field"><label>${A.type==='company'?'联系人姓氏':'姓氏'} <span class="req">*</span></label><input class="input" id="pfLast" value="${e(A.lastName)}"></div></div>
        <div class="input-row"><div class="field"><label>电子邮箱 <span class="req">*</span></label><input class="input" id="pfEmail" type="email" value="${e(A.email)}"></div><div class="field"><label>联系电话 <span class="req">*</span></label><input class="input" id="pfPhone" type="tel" value="${e(A.phone)}" placeholder="如 +357 99 123456"></div></div>
        <div class="input-row"><div class="field"><label>国家 / 地区 <span class="req">*</span></label><select class="select" id="pfCountry"><option value="">请选择</option>${COUNTRIES.map(x=>`<option value="${x[0]}" ${A.country===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div class="field"><label>业务类型 <span class="req">*</span></label><select class="select" id="pfBusiness"><option value="">请选择</option>${BUSINESSES.map(x=>`<option value="${x[0]}" ${A.businessType===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div></div>
        <div class="input-row"><div class="field"><label>通讯工具 <span class="req">*</span></label><select class="select" id="pfContactType"><option value="">请选择</option>${CONTACTS.map(x=>`<option value="${x[0]}" ${A.contactType===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div class="field"><label>账号 / 号码 <span class="req">*</span></label><input class="input" id="pfContactValue" value="${e(A.contactValue)}"></div></div>
        <div class="divider" style="margin:6px 0 18px"></div><div style="margin-bottom:14px"><b style="font-size:13.5px">税务与地址信息</b><div class="cell-sub" style="margin-top:3px">用于主体认证、结算及税务文件</div></div>
        <div class="input-row"><div class="field"><label>税务识别号 <span class="req">*</span></label><input class="input" id="pfTaxId" value="${e(A.taxId)}"></div><div class="field"><label>增值税号</label><input class="input" id="pfVatNo" value="${e(A.vatNo)}"></div></div>
        <div class="input-row"><div class="field"><label>楼号 <span class="req">*</span></label><input class="input" id="pfBuildingNo" value="${e(A.buildingNo)}"></div><div class="field"><label>街道 <span class="req">*</span></label><input class="input" id="pfStreet" value="${e(A.street)}"></div></div>
        <div class="input-row"><div class="field"><label>州 / 省 <span class="req">*</span></label><input class="input" id="pfState" value="${e(A.state)}"></div><div class="field"><label>城市 <span class="req">*</span></label><input class="input" id="pfCity" value="${e(A.city)}"></div></div>
        <div class="input-row"><div class="field"><label>邮编 <span class="req">*</span></label><input class="input" id="pfPostalCode" value="${e(A.postalCode)}"></div><div class="field"></div></div>
        <div class="flex"><button class="btn btn-primary" onclick="App.saveAccountProfile()">${svg(I.check)}保存主体信息</button><span class="cell-sub">关键主体信息变更后可能需要重新认证</span></div>
      </div></div>
    <div class="card" style="margin-bottom:18px"><div class="card-head"><div><h3>收款钱包</h3><div class="cell-sub" style="margin-top:3px">用于接收 SSP 广告收益提现</div></div><div class="spacer"></div>${DB.payout.bound?'<span class="badge green">已绑定</span>':'<span class="badge amber">未绑定</span>'}</div><div class="card-pad"><div class="flex between" style="gap:18px;align-items:center"><div><b>${DB.payout.coin} · ${DB.payout.network}</b><div class="cell-sub mono" style="margin-top:6px">${DB.payout.bound?`${DB.payout.addr.slice(0,8)}••••${DB.payout.addr.slice(-6)}`:'完成身份认证后绑定收款地址，首次提现前必须完成验证'}</div>${DB.payout.bound?`<div class="cell-sub" style="margin-top:5px">${DB.payout.label||'收款钱包'} · 已通过邮箱验证</div>`:''}</div><button class="btn ${DB.payout.bound?'btn-ghost':'btn-primary'}" onclick="${A.identityVerified?'App.openBindPayout()':"App.verificationStep=1;App.go('verification')"}">${DB.payout.bound?'更换收款地址':'绑定收款地址'}</button></div></div></div>
    <div class="card" style="margin-bottom:18px">
      <div class="card-head"><h3>品牌与偏好</h3><div class="spacer"></div><span class="cell-sub">白标品牌配置</span></div>
      <div class="card-pad">
        <div class="input-row">
          <div class="field"><label>公司名称</label><input class="input" id="bCompany" value="${P.company}"></div>
          <div class="field"><label>语言</label><select class="select" id="bLang">${LANGS.map(l=>`<option value="${l[0]}" ${P.lang===l[0]?'selected':''}>${l[1]}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label>Logo 上传</label>
          <div class="logo-up">
            <div class="logo-preview" id="bLogoPrev">${P.logo?`<img src="${P.logo}" alt="logo">`:'54'}</div>
            <div>
              <input type="file" id="bLogoFile" accept="image/*" style="display:none" onchange="App.uploadLogo(this)"><button type="button" class="btn btn-ghost btn-sm" onclick="App.previewLogo()">预览 Logo</button>
              <button class="btn btn-ghost btn-sm" onclick="document.getElementById('bLogoFile').click()">${svg(I.plus)}上传图片</button>
              <button class="btn btn-subtle btn-sm" onclick="App.removeLogo()">移除</button>
              <div class="cell-sub" style="margin-top:7px">建议 1:1 方形 PNG / JPG，小于 1MB</div>
            </div>
          </div>
        </div>
        <div class="field"><label>系统皮肤颜色</label>
          <div class="skin-row" id="bSkins">
            ${SKINS.map(c=>`<button class="skin-dot ${c.toLowerCase()===(P.accent||'').toLowerCase()?'sel':''}" style="background:${c}" title="${c}" onclick="App.pickSkin('${c}',this)"></button>`).join('')}
            <label class="skin-custom" title="自定义颜色">${svg(I.edit)}<input type="color" value="${P.accent}" onchange="App.pickSkin(this.value)"></label>
          </div>
          <div class="cell-sub" style="margin-top:8px">主色将应用于按钮、图表、导航等全局元素</div>
        </div>
        <button class="btn btn-primary" onclick="App.saveBasic()">${svg(I.check)}保存基本信息</button>
      </div>
    </div>
    <div class="card"><div class="card-pad"><div class="flex between"><div><b>重置演示数据</b><div class="cell-sub">清除当前 SSP 的本地演示修改并恢复初始数据</div></div><button class="btn btn-danger btn-sm" onclick="App.resetData()">${svg(I.trash)}重置</button></div></div></div>`;
  },

  saveAccountProfile(){
    const A=DB.profile.account=DB.profile.account||{},get=id=>(document.getElementById(id)?.value||'').trim();
    const required=['pfFirst','pfLast','pfEmail','pfPhone','pfCountry','pfBusiness','pfContactType','pfContactValue','pfTaxId','pfBuildingNo','pfStreet','pfState','pfCity','pfPostalCode'];
    if(A.type==='company')required.push('pfCompany','pfRegNo');
    if(required.some(id=>!get(id))){this.toast('请完整填写所有必填主体信息','info');return;}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(get('pfEmail'))){this.toast('邮箱格式不正确','info');return;}
    if(!/^\+?[0-9 ()-]{7,20}$/.test(get('pfPhone'))){this.toast('联系电话格式不正确','info');return;}
    Object.assign(A,{firstName:get('pfFirst'),lastName:get('pfLast'),email:get('pfEmail'),phone:get('pfPhone'),country:get('pfCountry'),businessType:get('pfBusiness'),contactType:get('pfContactType'),contactValue:get('pfContactValue'),taxId:get('pfTaxId'),vatNo:get('pfVatNo'),buildingNo:get('pfBuildingNo'),street:get('pfStreet'),state:get('pfState'),city:get('pfCity'),postalCode:get('pfPostalCode')});
    if(A.type==='company')Object.assign(A,{companyName:get('pfCompany'),registrationNo:get('pfRegNo')});this.save();this.toast('主体信息已保存');
  },

  view_verification(){
    const A=DB.profile.account||{},type=this.verificationType||A.verificationType||A.type||'individual',e=v=>this.accountEsc(v||'');
    if((this.verificationStep||1)===2)return this.viewVerificationDocs(A,type,e);
    const countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']],businesses=[['dating','约会'],['gaming','游戏'],['utilities','工具'],['streaming','流媒体'],['nutra','营养品'],['finance','金融']],contacts=[['telegram','Telegram'],['skype','Skype'],['whatsapp','WhatsApp']],sel=(id,arr,val)=>`<select class="select" id="${id}"><option value="">请选择</option>${arr.map(x=>`<option value="${x[0]}" ${val===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>`;
    return `<button class="btn btn-subtle btn-sm" style="margin-bottom:14px" onclick="App.go('settings')">← 返回账户设置</button><div class="page-head"><div><h1>身份验证</h1><p>选择认证主体，并确认从基本信息带入的资料</p></div></div>
    <div class="card" style="margin-bottom:16px"><div class="card-head"><h3>选择认证类型</h3><div class="spacer"></div><span class="badge amber">${A.verificationStatus==='review'?'审核中':'待认证'}</span></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr"><div class="choice ${type==='individual'?'sel':''}" onclick="App.setVerificationType('individual')"><span class="c-ico">${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')}</span><div class="c-body"><b>个人认证</b><small>以个人身份提交证件与身份资料</small></div><span class="c-check">${type==='individual'?svg(I.check):''}</span></div><div class="choice ${type==='company'?'sel':''}" onclick="App.setVerificationType('company')"><span class="c-ico">${svg('<path d="M3 21h18M5 21V5h10v16M15 9h4v12M8 9h4M8 13h4M8 17h4"/>')}</span><div class="c-body"><b>公司认证</b><small>以公司主体提交注册及授权资料</small></div><span class="c-check">${type==='company'?svg(I.check):''}</span></div></div><div class="form-section" style="margin:16px 0 0;display:flex;gap:12px;align-items:flex-start"><span style="width:34px;height:34px;display:grid;place-items:center;flex-shrink:0;border-radius:9px;background:rgba(217,154,0,.12);color:var(--warning)">${svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>')}</span><div><b style="font-size:13px">审核原因</b><div class="cell-sub" style="margin-top:4px;line-height:1.6">${e(A.verificationReviewReason||'尚未提交认证资料，暂无审核意见')}</div></div></div></div></div>
    <div class="card"><div class="card-head"><h3>${type==='company'?'公司':'个人'}认证基本信息</h3><div class="spacer"></div><span class="cell-sub">已从账户基本信息自动带入</span></div><div class="card-pad">
      ${type==='company'?`<div class="input-row"><div class="field"><label>公司名称 <span class="req">*</span></label><input class="input" id="vfCompany" value="${e(A.companyName)}"></div><div class="field"><label>公司注册编号 <span class="req">*</span></label><input class="input" id="vfRegNo" value="${e(A.registrationNo)}"></div></div>`:''}
      <div class="input-row"><div class="field"><label>${type==='company'?'联系人名字':'名字'} <span class="req">*</span></label><input class="input" id="vfFirst" value="${e(A.firstName)}"></div><div class="field"><label>${type==='company'?'联系人姓氏':'姓氏'} <span class="req">*</span></label><input class="input" id="vfLast" value="${e(A.lastName)}"></div></div>
      ${type==='individual'?`<div class="input-row"><div class="field"><label>生日 <span class="req">*</span></label><input class="input" type="date" id="vfBirthDate" value="${e(A.birthDate||'1990-06-15')}"></div><div class="field"><label>电子邮箱 <span class="req">*</span></label><input class="input" id="vfEmail" value="${e(A.email)}"></div></div>`:`<div class="input-row"><div class="field"><label>电子邮箱 <span class="req">*</span></label><input class="input" id="vfEmail" value="${e(A.email)}"></div><div class="field"><label>联系电话 <span class="req">*</span></label><input class="input" id="vfPhone" value="${e(A.phone)}"></div></div>`}
      ${type==='individual'?`<div class="input-row"><div class="field"><label>联系电话 <span class="req">*</span></label><input class="input" id="vfPhone" value="${e(A.phone)}"></div><div class="field"><label>国家 / 地区 <span class="req">*</span></label>${sel('vfCountry',countries,A.country)}</div></div>`:`<div class="input-row"><div class="field"><label>国家 / 地区 <span class="req">*</span></label>${sel('vfCountry',countries,A.country)}</div><div class="field"><label>业务类型 <span class="req">*</span></label>${sel('vfBusiness',businesses,A.businessType)}</div></div>`}
      ${type==='individual'?`<div class="input-row"><div class="field"><label>业务类型 <span class="req">*</span></label>${sel('vfBusiness',businesses,A.businessType)}</div><div class="field"><label>税务识别号 <span class="req">*</span></label><input class="input" id="vfTaxId" value="${e(A.taxId)}"></div></div>`:`<div class="input-row"><div class="field"><label>税务识别号 <span class="req">*</span></label><input class="input" id="vfTaxId" value="${e(A.taxId)}"></div><div class="field"><label>增值税号</label><input class="input" id="vfVatNo" value="${e(A.vatNo)}"></div></div>`}
      <div class="input-row"><div class="field"><label>楼号 <span class="req">*</span></label><input class="input" id="vfBuildingNo" value="${e(A.buildingNo)}"></div><div class="field"><label>街道 <span class="req">*</span></label><input class="input" id="vfStreet" value="${e(A.street)}"></div></div><div class="input-row"><div class="field"><label>州 / 省 <span class="req">*</span></label><input class="input" id="vfState" value="${e(A.state)}"></div><div class="field"><label>城市 <span class="req">*</span></label><input class="input" id="vfCity" value="${e(A.city)}"></div></div><div class="input-row"><div class="field"><label>邮编 <span class="req">*</span></label><input class="input" id="vfPostalCode" value="${e(A.postalCode)}"></div><div class="field"><label>通讯工具 <span class="req">*</span></label>${sel('vfContactType',contacts,A.contactType)}</div></div><div class="input-row"><div class="field"><label>账号 / 号码 <span class="req">*</span></label><input class="input" id="vfContactValue" value="${e(A.contactValue)}"></div><div class="field"></div></div><div class="flex between"><span class="cell-sub">下一步将填写证件号码并补充所需认证材料</span><button class="btn btn-primary" onclick="App.saveVerificationDraft()">保存并继续</button></div>
    </div></div>`;
  },
  setVerificationType(type){this.verificationType=type;this.verificationStep=1;this.go('verification');},
  saveVerificationDraft(){const A=DB.profile.account=DB.profile.account||{},g=id=>(document.getElementById(id)?.value||'').trim(),type=this.verificationType||A.verificationType||'individual',ids=['vfFirst','vfLast','vfEmail','vfPhone','vfCountry','vfBusiness','vfTaxId','vfBuildingNo','vfStreet','vfState','vfCity','vfPostalCode','vfContactType','vfContactValue'];if(type==='company')ids.push('vfCompany','vfRegNo');else ids.push('vfBirthDate');if(ids.some(id=>!g(id))){this.toast('请完整填写认证基本信息','info');return;}Object.assign(A,{verificationType:type,type,firstName:g('vfFirst'),lastName:g('vfLast'),birthDate:type==='individual'?g('vfBirthDate'):A.birthDate,email:g('vfEmail'),phone:g('vfPhone'),country:g('vfCountry'),businessType:g('vfBusiness'),taxId:g('vfTaxId'),vatNo:g('vfVatNo'),buildingNo:g('vfBuildingNo'),street:g('vfStreet'),state:g('vfState'),city:g('vfCity'),postalCode:g('vfPostalCode'),contactType:g('vfContactType'),contactValue:g('vfContactValue')});if(type==='company')Object.assign(A,{companyName:g('vfCompany'),registrationNo:g('vfRegNo')});this.save();this.verificationStep=2;this.go('verification');},
  viewVerificationDocs(A,type,e){
    if(type==='company')return this.viewSSPCompanyVerificationDocs(A,e);
    {
      const dt=A.verificationDocType||'passport',country=A.verificationIssuingCountry||A.country||'CY';
      const countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']];
      return `<button class="btn btn-subtle btn-sm" style="margin-bottom:14px" onclick="App.verificationStep=1;App.go('verification')">← 返回认证基本信息</button>
      <div class="page-head"><div><h1>填写证件信息</h1><p>个人认证 · 填写本人真实、有效的证件号码</p></div></div>
      <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>选择证件类型</h3></div><div class="card-pad">
        <div class="choice-grid" style="grid-template-columns:1fr 1fr"><div class="choice ${dt==='passport'?'sel':''}" onclick="App.setVerificationDocType('passport')"><span class="c-ico">${svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 16h8"/>')}</span><div class="c-body"><b>护照</b><small>填写护照号码</small></div><span class="c-check">${dt==='passport'?svg(I.check):''}</span></div><div class="choice ${dt==='idcard'?'sel':''}" onclick="App.setVerificationDocType('idcard')"><span class="c-ico">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M13 10h5M13 14h5M6 16h4"/>')}</span><div class="c-body"><b>身份证</b><small>填写身份证号码</small></div><span class="c-check">${dt==='idcard'?svg(I.check):''}</span></div></div>
        <div class="divider" style="margin:18px 0"></div><div class="input-row" style="margin-bottom:0"><div class="field"><label>${dt==='passport'?'护照':'身份证'}签发国家 / 地区 <span class="req">*</span></label><select class="select" onchange="App.setVerificationIssuingCountry(this.value)">${countries.map(x=>`<option value="${x[0]}" ${country===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select><div class="hint">请选择签发该证件的国家或地区</div></div><div class="field"><label>${dt==='passport'?'护照号码':'身份证号码'} <span class="req">*</span></label><input class="input" id="verificationDocumentNumber" value="${e(A.verificationDocumentNumber||(dt==='passport'?'K12345678':'110101199001011234'))}" placeholder="请输入证件号码" oninput="App.setVerificationDocumentNumber(this.value)"><div class="hint">请与证件原件上的号码保持一致</div></div></div>
      </div></div>
      <div class="card"><div class="card-head"><h3>信息确认</h3></div><div class="card-pad"><div class="form-section" style="margin:0 0 16px"><b style="font-size:13px">填写要求</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">请填写本人真实、有效且未过期的证件号码。平台将结合基本信息对证件号码进行核验。</div></div><div class="flex between"><span class="cell-sub">提交后证件信息将进入人工审核</span><button class="btn btn-primary" onclick="App.submitVerificationReview('individual')">提交审核</button></div></div></div>`;
    }
    const docs=A.verificationDocs||{},previewUrls=this.verificationFileUrls||{},country=A.verificationIssuingCountry||A.country||'CY',countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']],upload=(key,title,desc='上传清晰、完整的认证材料',required=true)=>`<div class="upload-drop" onclick="document.getElementById('sspVerify-${key}').click()" style="margin-bottom:12px"><span class="upload-drop-ico">${svg(I.upload)}</span><div style="min-width:0"><b style="font-size:13.5px">${title}${required?' <span class="req">*</span>':''}</b><div class="cell-sub" style="margin-top:3px">${docs[key]?`已选择：${e(docs[key].name)}`:desc}</div></div><div class="spacer"></div>${docs[key]?`<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();App.previewVerificationFile('${key}')">${svg(I.eye)}预览</button>`:''}${docs[key]?`<button class="btn btn-subtle btn-sm" onclick="event.stopPropagation();document.getElementById('sspVerify-${key}').click()">${svg(I.upload)}重新上传</button>`:'<span class="badge gray">选择文件</span>'}<input type="file" id="sspVerify-${key}" accept="image/jpeg,image/png,application/pdf" style="display:none" onchange="App.handleVerificationFile('${key}',this)"></div>`;
    if(type==='individual'){const dt=A.verificationDocType||'passport';return `<button class="btn btn-subtle btn-sm" style="margin-bottom:14px" onclick="App.verificationStep=1;App.go('verification')">← 返回认证基本信息</button><div class="page-head"><div><h1>上传认证材料</h1><p>个人认证 · 请上传清晰、完整且在有效期内的证件材料</p></div></div><div class="card" style="margin-bottom:18px"><div class="card-head"><h3>选择证件类型</h3></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr"><div class="choice ${dt==='passport'?'sel':''}" onclick="App.setVerificationDocType('passport')"><span class="c-ico">${svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 16h8"/>')}</span><div class="c-body"><b>护照</b><small>上传护照个人信息页</small></div><span class="c-check">${dt==='passport'?svg(I.check):''}</span></div><div class="choice ${dt==='idcard'?'sel':''}" onclick="App.setVerificationDocType('idcard')"><span class="c-ico">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M13 10h5M13 14h5M6 16h4"/>')}</span><div class="c-body"><b>身份证</b><small>上传身份证正面与反面</small></div><span class="c-check">${dt==='idcard'?svg(I.check):''}</span></div></div><div class="divider" style="margin:18px 0"></div><div class="field" style="max-width:420px;margin-bottom:0"><label>${dt==='passport'?'护照':'身份证'}签发国家 / 地区 <span class="req">*</span></label><select class="select" onchange="App.setVerificationIssuingCountry(this.value)">${countries.map(x=>`<option value="${x[0]}" ${country===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select><div class="hint">请选择签发该证件的国家或地区</div></div></div></div><div class="card"><div class="card-head"><h3>证件材料</h3><div class="spacer"></div><span class="cell-sub">支持 JPG、PNG、PDF，单个文件不超过 10MB</span></div><div class="card-pad">${dt==='passport'?upload('passport','护照个人信息页','上传包含照片和身份信息的完整页面'):upload('idFront','身份证正面','上传包含姓名和证件号码的一面')+upload('idBack','身份证反面','上传包含签发机关和有效期的一面')}${upload('selfie','手持证件自拍照','面部与证件信息须清晰可辨，不得遮挡')}<div class="form-section" style="margin:4px 0 16px"><b style="font-size:13px">材料要求</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">证件四角完整、文字清晰且无反光；自拍照须同时清楚展示本人面部和证件信息；不得使用截图、翻拍复印件或经过修改的图片。</div></div><div class="flex between"><span class="cell-sub">提交后材料将进入人工审核</span><button class="btn btn-primary" onclick="App.submitVerificationReview('individual')">提交审核</button></div></div></div>`;}
    const dt=A.companyRepDocType||'passport',role=A.companyOperatorRole||'legal';return `<button class="btn btn-subtle btn-sm" style="margin-bottom:14px" onclick="App.verificationStep=1;App.go('verification')">← 返回认证基本信息</button><div class="page-head"><div><h1>上传认证材料</h1><p>公司认证 · 上传企业及法人认证材料</p></div></div><div class="card" style="margin-bottom:16px"><div class="card-head"><h3>公司主体材料</h3></div><div class="card-pad">${upload('incorporation','公司注册证书（Certificate of Incorporation）')}</div></div><div class="card" style="margin-bottom:16px"><div class="card-head"><h3>法人代表身份证明</h3></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${dt==='passport'?'sel':''}" onclick="App.setCompanyRepDocType('passport')"><div class="c-body"><b>法人护照</b></div></div><div class="choice ${dt==='idcard'?'sel':''}" onclick="App.setCompanyRepDocType('idcard')"><div class="c-body"><b>法人身份证</b></div></div></div><div class="field" style="max-width:420px"><label>证件签发国家 / 地区 <span class="req">*</span></label><select class="select" onchange="App.setVerificationIssuingCountry(this.value)">${countries.map(x=>`<option value="${x[0]}" ${country===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div>${dt==='passport'?upload('repPassport','法人代表护照个人信息页'):upload('repIdFront','法人身份证正面')+upload('repIdBack','法人身份证反面')}</div></div><div class="card"><div class="card-head"><h3>操作人授权</h3></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${role==='legal'?'sel':''}" onclick="App.setCompanyOperatorRole('legal')"><div class="c-body"><b>法人本人操作</b><small>无需授权书</small></div></div><div class="choice ${role==='agent'?'sel':''}" onclick="App.setCompanyOperatorRole('agent')"><div class="c-body"><b>非法人本人操作</b><small>必须上传授权书</small></div></div></div>${role==='agent'?upload('authorization','授权委托书'):''}<div class="flex between"><span class="cell-sub">已上传材料支持预览和重新上传</span><button class="btn btn-primary" onclick="App.submitVerificationReview('company')">提交审核</button></div></div></div>`;
  },
  viewSSPCompanyVerificationDocs(A,e){
    {
      const docs=A.verificationDocs||{},previewUrls=this.verificationFileUrls||{},dt=A.companyRepDocType||'passport',role=A.companyOperatorRole||'legal',country=A.verificationIssuingCountry||A.country||'CY';
      const countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']];
      const upload=(key,title,desc)=>`<div class="upload-drop" onclick="document.getElementById('sspVerify-${key}').click()" style="margin-bottom:12px"><span class="upload-drop-ico">${svg(I.upload)}</span><div style="min-width:0"><b style="font-size:13.5px">${title} <span class="req">*</span></b><div class="cell-sub" style="margin-top:3px">${docs[key]?`已选择：${e(docs[key].name)}`:desc}</div></div><div class="spacer"></div>${docs[key]?`<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();App.previewVerificationFile('${key}')">${svg(I.eye)}预览</button>`:''}${docs[key]?`<button class="btn btn-subtle btn-sm" onclick="event.stopPropagation();document.getElementById('sspVerify-${key}').click()">${svg(I.upload)}重新上传</button>`:'<span class="badge gray">选择文件</span>'}<input type="file" id="sspVerify-${key}" accept="image/jpeg,image/png,application/pdf" style="display:none" onchange="App.handleVerificationFile('${key}',this)"></div>`;
      const passportIcon='<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 16h8"/>',idIcon='<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M13 10h5M13 14h5M6 16h4"/>';
      return `<button class="btn btn-subtle btn-sm" style="margin-bottom:14px" onclick="App.verificationStep=1;App.go('verification')">← 返回认证基本信息</button><div class="page-head"><div><h1>补充认证信息</h1><p>公司认证 · 上传企业文件并填写法人代表证件号码</p></div></div>
      <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>公司主体材料</h3></div><div class="card-pad">${upload('incorporation','公司注册证书（Certificate of Incorporation）','上传完整的公司注册证书')}</div></div>
      <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>法人代表身份证明</h3></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${dt==='passport'?'sel':''}" onclick="App.setCompanyRepDocType('passport')"><span class="c-ico">${svg(passportIcon)}</span><div class="c-body"><b>法人护照</b><small>填写护照号码</small></div><span class="c-check">${dt==='passport'?svg(I.check):''}</span></div><div class="choice ${dt==='idcard'?'sel':''}" onclick="App.setCompanyRepDocType('idcard')"><span class="c-ico">${svg(idIcon)}</span><div class="c-body"><b>法人身份证</b><small>填写身份证号码</small></div><span class="c-check">${dt==='idcard'?svg(I.check):''}</span></div></div><div class="input-row" style="margin-bottom:0"><div class="field"><label>证件签发国家 / 地区 <span class="req">*</span></label><select class="select" onchange="App.setVerificationIssuingCountry(this.value)">${countries.map(x=>`<option value="${x[0]}" ${country===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select><div class="hint">请选择签发该证件的国家或地区</div></div><div class="field"><label>${dt==='passport'?'法人护照号码':'法人身份证号码'} <span class="req">*</span></label><input class="input" id="companyRepDocumentNumber" value="${e(A.companyRepDocumentNumber||(dt==='passport'?'K87654321':'110101198506152345'))}" placeholder="请输入法人代表证件号码" oninput="App.setCompanyRepDocumentNumber(this.value)"></div></div></div></div>
      <div class="card"><div class="card-head"><h3>操作人授权</h3></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${role==='legal'?'sel':''}" onclick="App.setCompanyOperatorRole('legal')"><div class="c-body"><b>法人本人操作</b><small>无需提交授权委托书</small></div><span class="c-check">${role==='legal'?svg(I.check):''}</span></div><div class="choice ${role==='agent'?'sel':''}" onclick="App.setCompanyOperatorRole('agent')"><div class="c-body"><b>授权代理人操作</b><small>需要提交授权委托书</small></div><span class="c-check">${role==='agent'?svg(I.check):''}</span></div></div>${role==='agent'?upload('authorization','授权委托书','上传由公司签署或盖章的授权文件'):''}<div class="form-section" style="margin:4px 0 16px"><b style="font-size:13px">材料要求</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">公司注册证书须完整清晰、无裁切或修改痕迹；授权委托书应包含公司、法人、被授权人及授权范围等信息。法人身份仅填写有效证件号码。</div></div><div class="flex between"><span class="cell-sub">提交后材料将进入人工审核</span><button class="btn btn-primary" onclick="App.submitVerificationReview('company')">提交审核</button></div></div></div>`;
    }
    const docs=A.verificationDocs||{},previewUrls=this.verificationFileUrls||{},dt=A.companyRepDocType||'passport',role=A.companyOperatorRole||'legal',country=A.verificationIssuingCountry||A.country||'CY',countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']],upload=(key,title,desc,required=true)=>`<div class="upload-drop" onclick="document.getElementById('sspVerify-${key}').click()" style="margin-bottom:12px"><span class="upload-drop-ico">${svg(I.upload)}</span><div style="min-width:0"><b style="font-size:13.5px">${title}${required?' <span class="req">*</span>':''}</b><div class="cell-sub" style="margin-top:3px">${docs[key]?`已选择：${e(docs[key].name)}`:desc}</div></div><div class="spacer"></div>${docs[key]?`<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();App.previewVerificationFile('${key}')">${svg(I.eye)}预览</button>`:''}${docs[key]?`<button class="btn btn-subtle btn-sm" onclick="event.stopPropagation();document.getElementById('sspVerify-${key}').click()">${svg(I.upload)}重新上传</button>`:'<span class="badge gray">选择文件</span>'}<input type="file" id="sspVerify-${key}" accept="image/jpeg,image/png,application/pdf" style="display:none" onchange="App.handleVerificationFile('${key}',this)"></div>`;
    const passportIcon='<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 16h8"/>',idIcon='<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M13 10h5M13 14h5M6 16h4"/>';
    return `<button class="btn btn-subtle btn-sm" style="margin-bottom:14px" onclick="App.verificationStep=1;App.go('verification')">← 返回认证基本信息</button><div class="page-head"><div><h1>上传认证材料</h1><p>公司认证 · 请上传真实、完整且清晰可辨的企业及法人材料</p></div></div>
    <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>公司主体材料</h3></div><div class="card-pad">${upload('incorporation','公司注册证书（Certificate of Incorporation）','上传完整的公司注册证书')}</div></div>
    <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>法人代表身份证明</h3><div class="spacer"></div><span class="cell-sub">支持 JPG、PNG、PDF，单个文件不超过 10MB</span></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${dt==='passport'?'sel':''}" onclick="App.setCompanyRepDocType('passport')"><span class="c-ico">${svg(passportIcon)}</span><div class="c-body"><b>法人护照</b><small>上传护照个人信息页</small></div><span class="c-check">${dt==='passport'?svg(I.check):''}</span></div><div class="choice ${dt==='idcard'?'sel':''}" onclick="App.setCompanyRepDocType('idcard')"><span class="c-ico">${svg(idIcon)}</span><div class="c-body"><b>法人身份证</b><small>上传身份证正面与反面</small></div><span class="c-check">${dt==='idcard'?svg(I.check):''}</span></div></div><div class="field" style="max-width:420px"><label>证件签发国家 / 地区 <span class="req">*</span></label><select class="select" onchange="App.setVerificationIssuingCountry(this.value)">${countries.map(x=>`<option value="${x[0]}" ${country===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select><div class="hint">请选择签发该证件的国家或地区</div></div>${dt==='passport'?upload('repPassport','法人代表护照个人信息页','上传包含照片和身份信息的完整页面'):upload('repIdFront','法人代表身份证正面','上传包含姓名和证件号码的一面')+upload('repIdBack','法人代表身份证反面','上传包含签发机关和有效期的一面')}</div></div>
    <div class="card"><div class="card-head"><h3>操作人授权</h3></div><div class="card-pad"><div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${role==='legal'?'sel':''}" onclick="App.setCompanyOperatorRole('legal')"><div class="c-body"><b>法人本人操作</b><small>无需提交授权委托书</small></div><span class="c-check">${role==='legal'?svg(I.check):''}</span></div><div class="choice ${role==='agent'?'sel':''}" onclick="App.setCompanyOperatorRole('agent')"><div class="c-body"><b>授权代理人操作</b><small>需要提交授权委托书</small></div><span class="c-check">${role==='agent'?svg(I.check):''}</span></div></div>${role==='agent'?upload('authorization','授权委托书','上传由公司签署或盖章的授权文件'):''}<div class="form-section" style="margin:4px 0 16px"><b style="font-size:13px">材料要求</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">证书及证件内容须完整清晰、无裁切或修改痕迹；授权委托书应包含公司、法人、被授权人及授权范围等信息。</div></div><div class="flex between"><span class="cell-sub">提交后材料将进入人工审核</span><button class="btn btn-primary" onclick="App.submitVerificationReview('company')">提交审核</button></div></div></div>`;
  },
  setVerificationDocType(v){const A=DB.profile.account;A.verificationDocType=v;A.verificationDocumentNumber='';this.save();this.go('verification');},setCompanyRepDocType(v){const A=DB.profile.account;A.companyRepDocType=v;A.companyRepDocumentNumber='';this.save();this.go('verification');},setCompanyOperatorRole(v){const A=DB.profile.account;A.companyOperatorRole=v;if(v==='legal'&&A.verificationDocs)delete A.verificationDocs.authorization;this.save();this.go('verification');},setVerificationIssuingCountry(v){DB.profile.account.verificationIssuingCountry=v;this.save();},
  setVerificationDocumentNumber(v){DB.profile.account.verificationDocumentNumber=v;this.save();},setCompanyRepDocumentNumber(v){DB.profile.account.companyRepDocumentNumber=v;this.save();},
  handleVerificationFile(key,input){const file=input.files&&input.files[0];if(!file)return;if(file.size>10*1024*1024){this.toast('单个文件不能超过 10MB','info');return;}const A=DB.profile.account;A.verificationDocs=A.verificationDocs||{};A.verificationDocs[key]={name:file.name,size:file.size,type:file.type};this.verificationFileUrls=this.verificationFileUrls||{};this.verificationFileUrls[key]=URL.createObjectURL(file);this.save();this.go('verification');},
  previewVerificationFile(key){const A=DB.profile.account,meta=(A.verificationDocs||{})[key],url=(this.verificationFileUrls||{})[key];if(!meta||!url){this.toast('预览文件已失效，请重新上传','info');return;}const body=meta.type==='application/pdf'?`<iframe src="${url}" style="width:100%;height:600px;border:0"></iframe>`:`<div style="display:grid;place-items:center;min-height:360px;background:var(--surface-2);padding:18px"><img src="${url}" style="max-width:100%;max-height:560px"></div>`;this.modal(`<div class="modal-head"><h3>${this.accountEsc(meta.name)}</h3><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body" style="padding:0">${body}</div>`,true);},
  submitVerificationReview(type){const A=DB.profile.account,docs=A.verificationDocs||{},role=A.companyOperatorRole||'legal';if(type==='individual'){A.verificationDocumentNumber=(document.getElementById('verificationDocumentNumber')?.value||A.verificationDocumentNumber||'').trim();if(!A.verificationDocumentNumber){this.toast('请输入证件号码','info');return;}}else{A.companyRepDocumentNumber=(document.getElementById('companyRepDocumentNumber')?.value||A.companyRepDocumentNumber||'').trim();if(!A.companyRepDocumentNumber){this.toast('请输入法人代表证件号码','info');return;}if(!docs.incorporation||(role==='agent'&&!docs.authorization)){this.toast('请上传完整的公司认证材料','info');return;}}this.save();this.modal(`<div class="modal-head"><h3>确认提交审核</h3></div><div class="modal-body">资料提交后平台在 1-2 个工作日内完成审核，请关注审核状态。</div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.confirmVerificationReview()">确认提交</button></div>`);},
  confirmVerificationReview(){const A=DB.profile.account;A.verificationStatus='review';A.identityVerified=false;A.verificationReviewReason='认证资料已提交，等待平台审核';A.verificationSubmittedAt='2026-08-18 16:20';A.verificationSubmissionId='SSP-KYC-'+Date.now();this.save();this.closeModal();this.verificationStep=1;this.go('settings');this.toast('认证资料已提交审核');},

  /* ---------- 角色配置 / 账号配置 ---------- */
  setView_roles(){
    const count = id => { const r=DB.roles.find(x=>x.id===id); return DB.accounts.filter(a=>a.role===(r&&r.name)).length; };
    return `
    <div class="card">
      <div class="card-head"><h3>角色配置（RBAC）</h3><div class="spacer"></div><button class="btn btn-primary btn-sm" onclick="App.openRole()">${svg(I.plus)}新建角色</button></div>
      <div class="card-pad flex-col" style="gap:12px">
        ${DB.roles.map(r=>`
          <div class="role-card">
            <div class="flex between">
              <div><b style="font-size:14px">${r.name}</b> <span class="badge gray">${count(r.id)} 名成员</span><div class="cell-sub" style="margin-top:3px">${r.desc}</div></div>
              <button class="icon-btn btn-sm" title="编辑" onclick="App.openRole('${r.id}')">${svg(I.edit)}</button>
            </div>
            <div class="perm-tags">${r.perms.map(p=>`<span class="badge blue">${p}</span>`).join('')}</div>
          </div>`).join('')}
      </div>
    </div>`;
  },
  setView_security(){
    return `
    <div class="card set-form">
      <div class="card-head"><h3>修改密码</h3><div class="spacer"></div><span class="cell-sub">当前账号：victor</span></div>
      <div class="card-pad">
        <div class="field"><label>当前密码</label><input class="input" id="pw-old" type="password" placeholder="输入当前登录密码"></div>
        <div class="field"><label>新密码</label><input class="input" id="pw-new" type="password" placeholder="8 位以上，含字母与数字"></div>
        <div class="field"><label>确认新密码</label><input class="input" id="pw-confirm" type="password" placeholder="再次输入新密码"></div>
        <div class="cell-sub" style="margin-bottom:14px">密码须至少 8 位，包含大小写字母及数字</div>
        <div class="flex"><div class="spacer"></div><button class="btn btn-primary" onclick="App.submitChangePwd()">${svg(I.check)}确认修改</button></div>
      </div>
    </div>`;
  },
  submitChangePwd(){
    const oldPw = document.getElementById('pw-old').value;
    const newPw = document.getElementById('pw-new').value;
    const confirm = document.getElementById('pw-confirm').value;
    if(!oldPw){ this.toast('请输入当前密码'); return; }
    if(newPw.length < 8){ this.toast('新密码至少 8 位'); return; }
    if(!/[a-zA-Z]/.test(newPw) || !/[0-9]/.test(newPw)){ this.toast('新密码须同时包含字母与数字'); return; }
    if(newPw !== confirm){ this.toast('两次输入的新密码不一致'); return; }
    document.getElementById('pw-old').value = '';
    document.getElementById('pw-new').value = '';
    document.getElementById('pw-confirm').value = '';
    this.toast('密码已修改成功');
  },
  setView_accounts(){
    this.orgSel = this.orgSel || ORG.name;
    return `
    <div class="org-layout">
      <aside class="card org-tree"><div class="card-head"><h3>公司目录</h3></div>
        <div class="card-pad">${this.renderOrgNode(ORG)}</div>
      </aside>
      <div class="card">
        <div class="card-head"><h3 id="acctScope">${this.orgSel}</h3><div class="spacer"></div><button class="btn btn-primary btn-sm" onclick="App.openAccount()">${svg(I.plus)}新建账号</button></div>
        <div class="table-wrap"><table>
          <thead><tr><th>用户名</th><th>角色</th><th>岗位类型</th><th>状态</th><th>创建时间</th><th class="act">操作</th></tr></thead>
          <tbody id="acctBody"></tbody>
        </table></div>
      </div>
    </div>`;
  },
  renderOrgNode(node, depth=0){
    const leaf = !node.children;
    const sel = node.name===this.orgSel ? ' sel' : '';
    const row = `<div class="org-node${sel}" style="padding-left:${depth*16+10}px" onclick="App.orgPick('${node.name}')">${svg(leaf?'<circle cx="12" cy="12" r="3"/>':'<path d="M3 7h6l2 2h10v9a2 2 0 0 1-2 2H3z"/>')}<span>${node.name}</span></div>`;
    const kids = node.children ? node.children.map(c=>this.renderOrgNode(c, depth+1)).join('') : '';
    return row + kids;
  },
  orgPick(name){
    this.orgSel = name;
    document.querySelectorAll('.org-node').forEach(n=>n.classList.toggle('sel', n.textContent.trim()===name));
    const sc = document.getElementById('acctScope'); if(sc) sc.textContent = name;
    this.renderAccounts();
  },
  findOrg(node, name){
    if(node.name===name) return node;
    if(!node.children) return null;
    for(const c of node.children){ const f=this.findOrg(c,name); if(f) return f; }
    return null;
  },
  renderAccounts(){
    const node = this.findOrg(ORG, this.orgSel) || ORG;
    const leaves = orgLeaves(node);
    const rows = DB.accounts.filter(a=>leaves.includes(a.dept));
    const st = s => s==='active'
      ? '<span class="badge green"><span class="dot-status green"></span>启用</span>'
      : '<span class="badge gray"><span class="dot-status gray"></span>禁用</span>';
    document.getElementById('acctBody').innerHTML = rows.map(a=>`
      <tr><td class="cell-main">${a.user}</td><td><span class="badge blue">${a.role}</span></td><td>${a.post}</td><td>${st(a.status)}</td><td class="mono cell-sub">${a.created}</td>
      <td class="act"><div class="t-actions"><button class="icon-btn btn-sm" title="编辑" onclick="App.openAccount('${a.user}')">${svg(I.edit)}</button></div></td></tr>`).join('')
      || `<tr><td colspan="6"><div class="empty">${svg(I.cog)}<div>该部门下暂无账号</div></div></td></tr>`;
  },
  // 角色编辑 / 新建
  openRole(id){
    const ALL = ['仪表盘','媒体管理','广告位管理','数据报表','数据报表(只读)','财务收款','成员管理','角色配置'];
    const r = id ? DB.roles.find(x=>x.id===id) : {id:'', name:'', desc:'', perms:[]};
    this.modal(`
      <div class="modal-head"><div><h3>${id?'编辑角色':'新建角色'}</h3><p>RBAC 权限分配</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <input type="hidden" id="rId" value="${r.id}">
        <div class="field"><label>角色名称</label><input class="input" id="rName" value="${r.name}"></div>
        <div class="field"><label>角色说明</label><input class="input" id="rDesc" value="${r.desc}"></div>
        <div class="field" style="margin-bottom:0"><label>权限</label>
          <div class="export-cols">${ALL.map(p=>`<label class="check-pill"><input type="checkbox" class="permChk" value="${p}" ${r.perms.includes(p)?'checked':''}> ${p}</label>`).join('')}</div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.saveRole()">${svg(I.check)}保存</button></div>`, true);
  },
  saveRole(){
    const id = document.getElementById('rId').value;
    const name = (document.getElementById('rName').value||'').trim(); if(!name){ this.toast('请填写角色名称','info'); return; }
    const desc = (document.getElementById('rDesc').value||'').trim();
    const perms = [...document.querySelectorAll('.permChk:checked')].map(c=>c.value);
    if(id){ const r=DB.roles.find(x=>x.id===id); Object.assign(r,{name,desc,perms}); }
    else DB.roles.push({id:'r'+Date.now(), name, desc, perms});
    this.save(); this.closeModal(); this.renderSetTab('roles'); this.toast('角色已保存');
  },
  // 账号编辑 / 新建
  openAccount(user){
    if(!user){
      const dept=(this.orgSel&&this.findOrg(ORG,this.orgSel)&&!this.findOrg(ORG,this.orgSel).children)?this.orgSel:'综合媒体部';
      this.accountWiz={step:1,role:DB.roles[1]?.name||DB.roles[0]?.name||'',post:'普通岗',dept,status:'active',name:'',user:`ssp.user${DB.accounts.length+1}`,email:'',telegram:'',pwd:this.accountGenPwd(),sendMail:true};
      this.renderAccountWiz(); return;
    }
    const a = user ? DB.accounts.find(x=>x.user===user) : {user:'', role:DB.roles[1].name, post:'普通岗', status:'active', dept:(this.orgSel&&this.findOrg(ORG,this.orgSel)&&!this.findOrg(ORG,this.orgSel).children)?this.orgSel:'综合媒体部'};
    this.modal(`
      <div class="modal-head"><div><h3>${user?'编辑账号':'新建账号'}</h3><p>分配角色、岗位与部门</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <input type="hidden" id="aUserOld" value="${user||''}">
        <div class="field"><label>用户名</label><input class="input" id="aUser" value="${a.user}" ${user?'readonly':''}></div>
        <div class="input-row">
          <div class="field"><label>邮箱 <span class="req">*</span></label><input class="input" type="email" id="aEmail" value="${this.accountEsc(a.email||'')}" placeholder="name@company.com"></div>
          <div class="field"><label>Telegram 账号</label><input class="input" id="aTelegram" value="${this.accountEsc(a.telegram||'')}" placeholder="如：@username"></div>
        </div>
        <div class="input-row">
          <div class="field"><label>角色</label><select class="select" id="aRole">${DB.roles.map(r=>`<option ${r.name===a.role?'selected':''}>${r.name}</option>`).join('')}</select></div>
          <div class="field"><label>岗位类型</label><select class="select" id="aPost">${['管理岗','普通岗'].map(p=>`<option ${p===a.post?'selected':''}>${p}</option>`).join('')}</select></div>
        </div>
        <div class="input-row">
          <div class="field"><label>所属部门</label><select class="select" id="aDept">${orgDeptOptions(a.dept)}</select></div>
          <div class="field"><label>状态</label><select class="select" id="aStatus"><option value="active" ${a.status==='active'?'selected':''}>启用</option><option value="paused" ${a.status!=='active'?'selected':''}>禁用</option></select></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.saveAccount()">${svg(I.check)}保存</button></div>`, true);
  },
  accountGenPwd(){ const chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'; return Array.from({length:10},()=>chars[Math.floor(Math.random()*chars.length)]).join(''); },
  accountEsc(v){ return String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); },
  accountWizBody(){
    const w=this.accountWiz, esc=v=>this.accountEsc(v);
    if(w.step===1) return `<div class="form-section"><div class="doc-note">配置账号的角色、岗位、部门和初始状态。</div>
      <div class="input-row"><div class="field"><label>角色 <span class="req">*</span></label><select class="select" id="awRole">${DB.roles.map(r=>`<option ${r.name===w.role?'selected':''}>${r.name}</option>`).join('')}</select></div><div class="field"><label>岗位类型 <span class="req">*</span></label><select class="select" id="awPost">${['管理岗','普通岗'].map(p=>`<option ${p===w.post?'selected':''}>${p}</option>`).join('')}</select></div></div>
      <div class="input-row"><div class="field"><label>所属部门 <span class="req">*</span></label><select class="select" id="awDept">${orgDeptOptions(w.dept)}</select></div><div class="field"><label>状态</label><select class="select" id="awStatus"><option value="active" ${w.status==='active'?'selected':''}>启用</option><option value="paused" ${w.status!=='active'?'selected':''}>禁用</option></select></div></div>
    </div>`;
    if(w.step===2) return `<div class="form-section"><div class="doc-note">系统已生成管理员登录信息。请确认账号和临时密码，首次登录后应及时修改密码。</div>
      <div class="field"><label>用户名 <span class="req">*</span></label><input class="input" id="awName" value="${esc(w.name)}" placeholder="请输入管理员用户名"></div>
      <div class="field"><label>登录账号 <span class="req">*</span></label><div class="input-row"><input class="input mono" id="awUser" value="${esc(w.user)}"><button class="btn btn-subtle" onclick="App.regenAccountUser()">重新生成</button></div></div>
      <div class="field"><label>邮箱 <span class="req">*</span></label><input class="input" id="awEmail" value="${esc(w.email)}" placeholder="name@company.com"></div>
      <div class="field"><label>Telegram 账号</label><input class="input" id="awTelegram" value="${esc(w.telegram)}" placeholder="如：@username"></div>
      <div class="field"><label>临时密码 <span class="req">*</span></label><div class="input-row"><input class="input mono" id="awPwd" value="${esc(w.pwd)}" readonly><button class="btn btn-subtle" onclick="App.copy(document.getElementById('awPwd').value,this)">${svg(I.copy)}复制</button><button class="btn btn-subtle" onclick="App.regenAccountPwd()">重新生成</button></div></div>
      <div class="switch-row"><div><b>发送开通邮件</b><div class="cell-sub">账号、临时密码与安全提示将发送至邮箱</div></div><label class="switch"><input type="checkbox" id="awMail" ${w.sendMail?'checked':''}><span></span></label></div>
    </div>`;
    return `<div class="form-section"><div style="display:flex;gap:14px;padding:16px;border:1px solid rgba(217,154,0,.28);border-radius:12px;background:rgba(217,154,0,.08)"><span style="width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:rgba(217,154,0,.14);color:var(--warning)">${svg('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>')}</span><div><b>请确认开通信息</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">确认后账号将立即创建并获得对应角色权限，请仔细核对登录账号、邮箱和权限信息。</div></div></div>
      <div class="card" style="box-shadow:none"><div class="card-pad"><div class="kv-row"><span class="kv-k">角色</span><span class="kv-v">${esc(w.role)}</span></div><div class="kv-row"><span class="kv-k">岗位类型</span><span class="kv-v">${esc(w.post)}</span></div><div class="kv-row"><span class="kv-k">所属部门</span><span class="kv-v">${esc(w.dept)}</span></div><div class="kv-row"><span class="kv-k">账号状态</span><span class="kv-v">${w.status==='active'?'启用':'禁用'}</span></div><div class="kv-row"><span class="kv-k">用户名</span><span class="kv-v">${esc(w.name)}</span></div><div class="kv-row"><span class="kv-k">登录账号</span><span class="kv-v mono">${esc(w.user)}</span></div><div class="kv-row"><span class="kv-k">邮箱</span><span class="kv-v">${esc(w.email)}</span></div><div class="kv-row"><span class="kv-k">Telegram 账号</span><span class="kv-v">${esc(w.telegram||'—')}</span></div><div class="kv-row"><span class="kv-k">临时密码</span><span class="kv-v mono">${esc(w.pwd)}</span></div><div class="kv-row"><span class="kv-k">开通邮件</span><span class="kv-v">${w.sendMail?'开通后发送':'不发送'}</span></div></div></div>
    </div>`;
  },
  renderAccountWiz(){
    const w=this.accountWiz, steps=['基本信息','管理员信息','开通确认'];
    this.modal(`<div class="modal-head"><div><h3>新建账号</h3><p>第 ${w.step} / 3 步 · ${steps[w.step-1]}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="steps" style="padding:0 24px;margin:18px 0 4px">${steps.map((s,i)=>{const n=i+1;return `<div class="step ${n<w.step?'done':''} ${n===w.step?'active':''}"><span class="s-num">${n<w.step?svg(I.check):n}</span><span class="s-label">${s}</span>${n<3?'<span class="s-line"></span>':''}</div>`;}).join('')}</div><div class="modal-body">${this.accountWizBody()}</div>
      <div class="modal-foot">${w.step===1?'<button class="btn btn-ghost" onclick="App.closeModal()">取消</button>':'<button class="btn btn-ghost" onclick="App.accountWizNav(-1)">上一步</button>'}<div class="spacer"></div>${w.step<3?`<button class="btn btn-primary" onclick="App.accountWizNav(1)">下一步</button>`:`<button class="btn btn-primary" onclick="App.saveNewAccountWiz()">${svg(I.check)}确认开通</button>`}</div>`,true);
  },
  readAccountWiz(){ const w=this.accountWiz;if(w.step===1){w.role=document.getElementById('awRole').value;w.post=document.getElementById('awPost').value;w.dept=document.getElementById('awDept').value;w.status=document.getElementById('awStatus').value;}else if(w.step===2){w.name=(document.getElementById('awName')?.value||'').trim();w.user=(document.getElementById('awUser').value||'').trim();w.email=(document.getElementById('awEmail').value||'').trim();w.telegram=(document.getElementById('awTelegram')?.value||'').trim();w.pwd=(document.getElementById('awPwd').value||'').trim();w.sendMail=!!document.getElementById('awMail').checked;} },
  accountWizNav(d){ this.readAccountWiz();const w=this.accountWiz;if(d>0&&w.step===2){if(!w.name||!w.user||!w.email||!w.pwd){this.toast('请完善管理员登录信息','info');return;}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(w.email)){this.toast('邮箱格式不正确','info');return;}if(DB.accounts.some(a=>a.user===w.user)){this.toast('该登录账号已存在','info');return;}}w.step=Math.max(1,Math.min(3,w.step+d));this.renderAccountWiz(); },
  regenAccountUser(){ this.accountWiz.user=`ssp.user${DB.accounts.length+1}`;const el=document.getElementById('awUser');if(el)el.value=this.accountWiz.user; },
  regenAccountPwd(){ this.accountWiz.pwd=this.accountGenPwd();const el=document.getElementById('awPwd');if(el)el.value=this.accountWiz.pwd; },
  saveNewAccountWiz(){ const w=this.accountWiz;if(DB.accounts.some(a=>a.user===w.user)){this.toast('该登录账号已存在','info');return;}DB.accounts.unshift({name:w.name,user:w.user,role:w.role,post:w.post,dept:w.dept,status:w.status,email:w.email,telegram:w.telegram,tempPwd:w.pwd,mailSent:w.sendMail,created:'2026-07-15'});this.save();this.closeModal();this.renderAccounts();this.toast(w.sendMail?'账号已开通，登录信息邮件已发送':'账号已开通'); },
  saveAccount(){
    const old = document.getElementById('aUserOld').value;
    const user = (document.getElementById('aUser').value||'').trim(); if(!user){ this.toast('请填写用户名','info'); return; }
    const email=(document.getElementById('aEmail')?.value||'').trim();
    const telegram=(document.getElementById('aTelegram')?.value||'').trim();
    if(!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ this.toast('请填写有效邮箱','info'); return; }
    const data = {user,email,telegram,role:document.getElementById('aRole').value, post:document.getElementById('aPost').value, dept:document.getElementById('aDept').value, status:document.getElementById('aStatus').value};
    if(old){ const a=DB.accounts.find(x=>x.user===old); Object.assign(a, data); }
    else DB.accounts.unshift(Object.assign({created:'2026-06-22'}, data));
    this.save(); this.closeModal(); this.renderAccounts(); this.toast('账号已保存');
  },

  /* ---------- 基本信息 / 白标品牌 ---------- */
  uploadLogo(input){
    const f = input.files && input.files[0]; if(!f) return;
    if(f.size > 1024*1024){ this.toast('图片过大，请小于 1MB','info'); input.value=''; return; }
    const rd = new FileReader();
    rd.onload = e => {
      DB.profile.logo = e.target.result; this.save();
      if(window.Branding) Branding.apply(DB.profile);
      const prev = document.getElementById('bLogoPrev'); if(prev) prev.innerHTML = `<img src="${DB.profile.logo}" alt="logo">`;
      this.toast('Logo 已更新');
    };
    rd.readAsDataURL(f);
  },
  removeLogo(){
    DB.profile.logo = ''; this.save();
    if(window.Branding) Branding.apply(DB.profile);
    const prev = document.getElementById('bLogoPrev'); if(prev) prev.textContent = '54';
    this.toast('已移除 Logo');
  },
  pickSkin(color, el){
    DB.profile.accent = color; this.save();
    if(window.Branding) Branding.apply(DB.profile);
    document.querySelectorAll('#bSkins .skin-dot').forEach(d=>d.classList.toggle('sel', d.title.toLowerCase()===color.toLowerCase()));
    if(this['after_'+this.cur]) this['after_'+this.cur]();   // 用新主色重绘当前页图表
    this.toast('皮肤颜色已应用');
  },
  saveBasic(){
    DB.profile.company = (document.getElementById('bCompany').value||'').trim() || '54Ads';
    DB.profile.lang = document.getElementById('bLang').value;
    this.save();
    if(window.Branding) Branding.apply(DB.profile);
    this.toast('基本信息已保存');
  },
};

document.addEventListener('DOMContentLoaded', ()=>App.init());
