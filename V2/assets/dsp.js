/* ===================================================================
   HilltopAds · DSP 广告主平台  交互逻辑
   纯前端模拟数据
   =================================================================== */

const I = {
  trafficNetwork:'<rect x="9" y="3" width="6" height="5" rx="1.5"/><path d="M12 8v5M5 16v-3h14v3"/><rect x="2" y="16" width="6" height="5" rx="1.5"/><rect x="16" y="16" width="6" height="5" rx="1.5"/>',
  dash:'<path d="M3 13h8V3H3zM13 21h8V8h-8zM13 3v3h8V3zM3 21h8v-5H3z"/>',
  camp:'<path d="M3 11l18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  creative:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  report:'<path d="M3 3v18h18"/><path d="m7 14 3-3 3 3 5-5"/>',
  wallet:'<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h3v-4z"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9 4.6a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  click:'<path d="m9 9 5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2 8 5M5.2 5.2 7 7M2.2 7.2 5 8"/>',
  money:'<circle cx="12" cy="12" r="10"/><path d="M12 6v12M15 9.5C15 8 13.7 7 12 7s-3 1-3 2.3 1.3 1.9 3 2.2 3 .9 3 2.3-1.3 2.2-3 2.2-3-1-3-2.5"/>',
  conv:'<path d="M20 6 9 17l-5-5"/><circle cx="12" cy="12" r="11" opacity=".25"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  play:'<polygon points="5 3 19 12 5 21"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  geo:'<path d="M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  device:'<rect x="2" y="4" width="14" height="11" rx="1"/><path d="M2 18h14"/><rect x="17" y="8" width="5" height="12" rx="1"/>',
  pop:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m9 15 6-6M9 9h6v6"/>',
  push:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  native:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m4 16 4-3 3 2 4-4 5 4"/>',
  video:'<rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 15 12 10 15"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  app:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  h5:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M6 6h12"/><path d="m10 11-1.5 4M14 11l1.5 4M12 11v4"/>',
  splash:'<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="m9 10 3 3 3-3"/><path d="M5 6h14"/>',
  inter:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="7.5" y="8" width="9" height="8" rx="1"/>',
  reward:'<polygon points="12 3 14.5 8.5 20.5 9 16 13 17.5 19 12 15.8 6.5 19 8 13 3.5 9 9.5 8.5"/>',
  banner:'<rect x="3" y="6" width="18" height="6" rx="1"/><rect x="3" y="15" width="11" height="3" rx="1"/>',
  link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
  micon:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  text:'<path d="M4 7h16M4 12h16M4 17h10"/>',
  bbanner:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 11h18"/><circle cx="8" cy="8" r="1"/>',
  rect:'<rect x="4" y="6" width="16" height="12" rx="2"/>',
  feed:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M3 16l5-3 4 2 4-4 5 4"/>',
  trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',
};
function svg(p,w){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`; }

/* ---------- 数据 ---------- */
const FMT = {
  pop:   {name:'弹窗 Popunder', ico:I.pop,    color:'#5b5bf0'},
  push:  {name:'推送通知 Push', ico:I.push,   color:'#2f6fed'},
  ipp:   {name:'页内推送 In-Page Push', ico:I.push, color:'#8b5cf6'},
  native:{name:'原生 Native',   ico:I.native, color:'#e0584b'},
  video: {name:'视频 Video',    ico:I.video,  color:'#0ea5a3'},
  splash:{name:'开屏 Splash', ico:I.splash, color:'#0ea5a3'},
  inter: {name:'插屏 Interstitial', ico:I.inter, color:'#d99a00'},
  reward:{name:'激励视频 Rewarded', ico:I.reward, color:'#16a34a'},
  banner:{name:'横幅广告 IMAGE/GIF · 728×90 · 320×50 · 320×100 · 700×300 · 720×150 · 700×200', ico:I.banner, color:'#d99a00'},
  link:  {name:'直链 Direct Link', ico:I.link, color:'#64748b'},
  // —— App / H5 专属广告格式（与 SSP 端保持一致）——
  mbanner:{name:'移动标准横幅 320×50 · 300×50 · 300×100 · 320×100', ico:I.banner, color:'#d99a00'},
  bbanner:{name:'大图横幅 700×300 · 720×150 · 720×90', ico:I.bbanner, color:'#2f6fed'},
  rect:   {name:'矩形广告 IMAGE/GIF/VIDEO · 300×250', ico:I.rect, color:'#1f9d76'},
  micon:  {name:'图标位 IMAGE/GIF · 200×200', ico:I.micon, color:'#8b5cf6'},
  feed:   {name:'信息流广告 IMAGE/GIF/VIDEO · 700×300 · 512×512 · 270×480 · 200×200', ico:I.feed, color:'#e0584b'},
  splashimg:{name:'开屏 IMAGE/GIF/VIDEO · 1080×1920 · 750×1624', ico:I.splash, color:'#0ea5a3'},
  text:   {name:'文字广告 TEXT · 最大 300 字符', ico:I.text, color:'#64748b'},
};
// 流量类型（库存来源）
const INV = {
  web: {name:'网站', label:'Website 桌面/移动网页', ico:I.globe, color:'#1f9d76', bg:'#e6f6f0'},
  app: {name:'App', label:'移动应用 Android/iOS', ico:I.app, color:'#5b5bf0', bg:'#ecedfe'},
  h5:  {name:'H5', label:'移动网页 WAP/小程序', ico:I.h5, color:'#d99a00', bg:'#fdf3da'},
};
// 创意素材类型
I.code = '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>';
I.folder = '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';
I.image = '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>';
I.film = '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5"/>';
I.music = '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>';
I.doc = '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>';
I.upload = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 9l5-5 5 5M12 4v12"/>';
const KIND = {
  image: {name:'图片', ico:I.creative},
  html5: {name:'HTML5', ico:I.code},
  video: {name:'视频', ico:I.video},
};
const REJECTED_CREATIVE_DEMOS = [
  {id:'CR-9031', name:'夏促横幅旧版', fmt:'bbanner', kind:'image', size:'728×90', camp:'C-50271', imps:0, clicks:0, ctr:0, status:'rejected', rejectReason:'素材中的促销文案与落地页信息不一致', landing:'https://promo.example.com/summer', created:'2026-06-24', reviewRound:1},
  {id:'CR-9032', name:'夏促原生图 B', fmt:'feed', kind:'image', size:'1200×628', camp:'C-50271', imps:0, clicks:0, ctr:0, status:'rejected', rejectReason:'图片清晰度不足，请上传高清素材', landing:'https://promo.example.com/summer', created:'2026-06-24', reviewRound:1},
  {id:'CR-9033', name:'夏促 HTML5 动效', fmt:'bbanner', kind:'html5', size:'响应式', camp:'C-50271', imps:0, clicks:0, ctr:0, status:'rejected', rejectReason:'素材加载时间过长，请压缩资源后重新提交', landing:'https://promo.example.com/summer', created:'2026-06-25', reviewRound:1},
];
const fmtMoney = n => '$' + n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
// 公司组织树（账号配置左侧目录）
const ORG = { name:'54Ads 传媒', children:[
  { name:'广告投放中心', children:[ {name:'品牌广告部'}, {name:'效果广告部'}, {name:'游戏推广部'} ] },
  { name:'增长业务中心', children:[ {name:'电商增长部'}, {name:'金融获客部'}, {name:'应用分发部'} ] },
] };
function orgLeaves(node){
  if(!node.children) return [node.name];
  return node.children.flatMap(orgLeaves);
}
// 账号所属部门下拉：上级部门作为分组，下级部门作为可选项
function orgDeptOptions(selected){
  const root=DB.companyDirectory||ORG;
  return (root.children || []).map(parent => `
    <optgroup label="${parent.name}">
      ${(parent.children || []).map(child => `<option value="${child.name}" ${child.name===selected?'selected':''}>└─ ${child.name}</option>`).join('')}
    </optgroup>`).join('');
}
const fmtNum = n => n.toLocaleString('en-US');
const fmtK = n => n>=1e6 ? (n/1e6).toFixed(2)+'M' : n>=1e3 ? (n/1e3).toFixed(1)+'K' : n;
function cssVar(v){ return getComputedStyle(document.body).getPropertyValue(v).trim(); }

const DB = {
  balance: 8420.50,
  // 白标基本信息配置
  profile: { company:'Admarq', lang:'zh-CN', logo:'', accent:'#5b5bf0' },
  companyDirectory: JSON.parse(JSON.stringify(ORG)),
  campaigns: [
    {id:'C-50271', name:'夏季 App 推广 · 美国', fmt:'pop', model:'CPM', bid:1.80, status:'active', spend:2104.40, imps:1240000, clicks:8420, conv:312, geo:['🇺🇸 US'], inv:['app','web'], budget:150},
    {id:'C-50288', name:'游戏拉新 · 东南亚', fmt:'reward', model:'CPC', bid:0.04, status:'active', spend:980.10, imps:4200000, clicks:24500, conv:1180, geo:['🇮🇩 ID','🇵🇭 PH','🇻🇳 VN'], inv:['app'], budget:80},
    {id:'C-50301', name:'电商再营销 · 欧洲', fmt:'native', model:'CPM', bid:2.40, status:'active', spend:1560.80, imps:680000, clicks:5440, conv:420, geo:['🇩🇪 DE','🇫🇷 FR'], inv:['web','h5'], budget:120},
    {id:'C-50310', name:'品牌视频曝光 · 全球', fmt:'video', model:'CPM', bid:5.50, status:'paused', spend:3100.00, imps:560000, clicks:3360, conv:188, geo:['🌍 全球'], inv:['web','app','h5'], budget:200},
    {id:'C-50322', name:'金融线索 · 巴西', fmt:'ipp', model:'CPC', bid:0.06, status:'active', spend:0, imps:0, clicks:0, conv:0, geo:['🇧🇷 BR'], inv:['h5'], budget:100},
  ],
  creatives: [
    {id:'CR-9001', name:'夏促主图', fmt:'pop', kind:'image', size:'720×1280', camp:'C-50271', imps:842000, clicks:5730, ctr:0.68, status:'active', created:'2026-06-20'},
    {id:'CR-9008', name:'游戏激励视频', fmt:'reward', kind:'video', size:'9:16 · 15s', camp:'C-50288', imps:1240000, clicks:7192, ctr:0.58, status:'active', created:'2026-06-21'},
    {id:'CR-9015', name:'原生信息流 A', fmt:'native', kind:'image', size:'1200×628', camp:'C-50301', imps:410000, clicks:3280, ctr:0.80, status:'active', created:'2026-06-18'},
    {id:'CR-9016', name:'原生信息流 B', fmt:'native', kind:'html5', size:'1200×628', camp:'C-50301', imps:388000, clicks:2871, ctr:0.74, status:'paused', created:'2026-06-19'},
    {id:'CR-9020', name:'品牌 TVC', fmt:'video', kind:'video', size:'16:9 · 15s', camp:'C-50310', imps:560000, clicks:3360, ctr:0.60, status:'review', created:'2026-06-22'},
    {id:'CR-9026', name:'插屏大图', fmt:'inter', kind:'image', size:'1080×1920', camp:'—', imps:0, clicks:0, ctr:0, status:'review', created:'2026-06-23'},
    ...REJECTED_CREATIVE_DEMOS.map(item=>({...item})),
  ],
  txns: [
  {
    "date": "2026-06-01",
    "type": "消耗",
    "method": "广告投放",
    "amount": -3240.5
  },
  {
    "date": "2026-05-01",
    "type": "消耗",
    "method": "广告投放",
    "amount": -2880.1
  }
],
  // 充值订单与退款流水（财务账单）
  recharges: [],
  refunds: [],
  // 创意素材库：树状目录 + 文件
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
  // 角色（RBAC）
  roles: [
    {id:'admin',  name:'超级管理员', desc:'全部权限，含成员与角色管理', perms:['仪表盘','广告计划','广告创意','数据报表','财务账单','成员管理','角色配置']},
    {id:'op',     name:'投放运营',   desc:'广告计划 / 创意 / 报表管理',   perms:['广告计划','广告创意','数据报表']},
    {id:'finance',name:'财务',       desc:'财务账单与报表只读',           perms:['财务账单','数据报表(只读)']},
    {id:'viewer', name:'只读',       desc:'仅查看仪表盘与报表',           perms:['仪表盘','数据报表(只读)']},
  ],
  // 账号
  accounts: [
    {user:'victor',   role:'超级管理员', post:'管理岗', status:'active',  created:'2025-11-08', dept:'品牌广告部'},
    {user:'amy.op',   role:'投放运营',   post:'普通岗', status:'active',  created:'2026-01-12', dept:'效果广告部'},
    {user:'ken.g',    role:'投放运营',   post:'普通岗', status:'active',  created:'2026-02-20', dept:'游戏推广部'},
    {user:'mia.fin',  role:'财务',       post:'普通岗', status:'active',  created:'2026-03-05', dept:'品牌广告部'},
    {user:'rex.read', role:'只读',       post:'普通岗', status:'active',  created:'2026-04-18', dept:'电商增长部'},
    {user:'sun.op',   role:'投放运营',   post:'普通岗', status:'paused',  created:'2026-05-02', dept:'金融获客部'},
    {user:'tina.e',   role:'投放运营',   post:'普通岗', status:'active',  created:'2026-05-22', dept:'应用分发部'},
  ],
  // 消息通知
  notifications: [
  {
    "id": 1,
    "type": "campaign",
    "title": "广告计划预算即将耗尽",
    "desc": "「夏季 App 推广 · 美国」剩余预算不足 10%，建议追加预算避免投放中断。",
    "time": "15 分钟前",
    "read": false
  },
  {
    "id": 3,
    "type": "audit",
    "title": "创意审核通过",
    "desc": "「夏促主图」(CR-9001) 已通过平台审核，正在投放中。",
    "time": "今天 09:30",
    "read": false
  },
  {
    "id": 4,
    "type": "audit",
    "title": "创意审核被拒",
    "desc": "「品牌 TVC」(CR-9020) 审核未通过，原因：落地页包含禁止内容。",
    "time": "昨天 18:00",
    "read": true
  },
  {
    "id": 5,
    "type": "system",
    "title": "平台维护通知",
    "desc": "系统将于 07-05 凌晨 02:00-04:00 进行升级维护，届时报表可能延迟。",
    "time": "06-28",
    "read": true
  },
  {
    "id": 6,
    "type": "campaign",
    "title": "广告计划已自动暂停",
    "desc": "「品牌视频曝光 · 全球」日预算已达上限，明日 00:00 自动恢复投放。",
    "time": "06-27",
    "read": true
  }
],
};

/* ---------- 通知类型元数据 ---------- */
const NOTIF = {
  campaign:{label:'投放', ico:I.camp,    color:'#5b5bf0', bg:'#ecedfe'},
  finance: {label:'财务', ico:I.wallet,  color:'#1f9d76', bg:'#e6f6f0'},
  audit:   {label:'审核', ico:I.check,   color:'#2f6fed', bg:'#e8f0fe'},
  system:  {label:'系统', ico:I.cog,     color:'#64748b', bg:'#eef1f5'},
};

const NAV = [
  {group:'投放', items:[
    {id:'dash', label:'首页', ico:I.dash, sub:'账户概览与投放表现'},
    {id:'camps', label:'广告投放', ico:I.camp, sub:'广告计划与创意管理'},
    {id:'creatives', label:'创意素材', ico:I.creative, sub:'广告创意管理'},
  ]},
  {group:'对接管理', items:[{id:'endpoints',label:'流量管理',ico:I.trafficNetwork,sub:'SSP 连接与流量接入配置'}]},
  {group:'分析', items:[
    {id:'report', label:'数据报表', ico:I.report, sub:'投放表现分析'},
  ]},
  {group:'账户', items:[
    {id:'billing', label:'财务账单', ico:I.wallet, sub:'余额、充值、退款与流水'},
    {id:'settings', label:'账户设置', ico:I.cog, sub:'资料、转化追踪与安全'},
  ]},
];

// 非导航的独立页面（顶栏标题 + 高亮的归属导航项）
const PAGES = {
  endpointtags:{label:'管理标签',sub:'端点标签维护',nav:'endpoints'},
  endpointssps:{label:'管理 SSP',sub:'SSP 来源维护',nav:'endpoints'},
  campdetail: { label:'广告计划详情', sub:'计划内的广告创意', nav:'camps' },
  newplan:    { label:'新建广告计划', sub:'设置计划名称、流量与计费', nav:'camps' },
  newad:      { label:'新建广告创意', sub:'配置投放、定向与素材', nav:'camps' },
  verification:{ label:'身份验证', sub:'完成账户主体认证', nav:'settings' },
  deposit:    { label:'账户充值', sub:'通过银行电汇为广告账户充值', nav:'billing' },
  depositResult:{ label:'付款状态', sub:'查看本次充值处理结果', nav:'billing' },
};
// 投放地区列表（GEO）
const GEO_LIST = [['US','🇺🇸 美国'],['IN','🇮🇳 印度'],['BR','🇧🇷 巴西'],['DE','🇩🇪 德国'],['GB','🇬🇧 英国'],['ID','🇮🇩 印尼']];
// 投放范围 → 可选广告格式；全部 / Web / H5 / APP 使用同一套移动端广告格式
const SCOPE_FMT = {
  all:      ['micon','banner','feed','splashimg','rect','text'],
  all_web:  ['micon','banner','feed','splashimg','rect','text'],
  all_h5:   ['micon','banner','feed','splashimg','rect','text'],
  all_app2: ['micon','banner','feed','splashimg','rect','text'],
  spec_app: ['micon','banner','feed','splashimg','rect','text'],
};

const App = {
  cur:'dash', charts:{}, wizStep:1, wiz:{}, PER_PAGE:8, pages:{},

  // 分页助手
  pageSlice(arr, key){
    const per = this.PER_PAGE;
    const total = Math.max(1, Math.ceil(arr.length/per));
    let p = Math.min(this.pages[key]||1, total); this.pages[key] = p;
    return arr.slice((p-1)*per, p*per);
  },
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
    if(key==='plan') this.renderPlans(this.planFilter||'');
    else if(key==='ads') this.renderAds(this.adFilter||'');
  },

  init(){
    this.load();this.ensureAccountDemoProfile();this.syncRegistrationProfile();this.ensureDashboardTodoDemos();this.syncOpsRefunds(false);if(window.Branding)Branding.apply(DB.profile);this.renderNav();this.go('dash');document.getElementById('balTop').textContent=fmtMoney(DB.balance);this.syncBell();this.syncTodoButton();
    window.addEventListener('storage',event=>{if(!event.newValue)return;try{if(event.key==='ht-dsp')this.applyExternalDspState(JSON.parse(event.newValue),false);else if(event.key==='ht-admin'&&this.syncOpsRefunds()){if(this.cur==='billing')this.renderBilling();}}catch(error){}});
    window.addEventListener('focus',()=>{this.syncExternalDspState();if(this.syncOpsRefunds()&&this.cur==='billing')this.renderBilling();});
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')this.syncExternalDspState();});
  },
  dspAuditState(rows){return JSON.stringify((rows||[]).map(item=>[item.id,item.status,item.auditStatus,item.changeStatus,item.rejectReason,item.reviewedAt,item.pendingVersion?.status,item.pendingVersion?.rejectReason]));},
  applyExternalDspState(next,refreshCampaigns=true){
    if(!next||next.__v!==10)return false;
    const billingChanged=JSON.stringify([DB.recharges,DB.refunds,DB.txns,DB.balance,DB.bonusBalance])!==JSON.stringify([next.recharges,next.refunds,next.txns,next.balance,next.bonusBalance]),identityChanged=JSON.stringify([DB.profile?.account,DB.activeAdvertiserId,DB.advertiserMemberships])!==JSON.stringify([next.profile?.account,next.activeAdvertiserId,next.advertiserMemberships]),auditChanged=this.dspAuditState(DB.creatives)!==this.dspAuditState(next.creatives),rtaChanged=JSON.stringify([DB.rta,DB.rtaManagedByOps,DB.rtaAdvertiserId])!==JSON.stringify([next.rta,next.rtaManagedByOps,next.rtaAdvertiserId]),deliveryChanged=JSON.stringify([DB.campaigns,DB.adGroups,DB.creatives,DB.assetFiles])!==JSON.stringify([next.campaigns,next.adGroups,next.creatives,next.assetFiles]);
    if(!billingChanged&&!identityChanged&&!auditChanged&&!rtaChanged&&!deliveryChanged)return false;
    Object.assign(DB,next);this.retainWireBilling();document.getElementById('balTop').textContent=fmtMoney(DB.balance);this.syncBell();this.syncTodoButton();
    if(refreshCampaigns&&(auditChanged||rtaChanged||deliveryChanged)&&window.CampaignApp&&document.body.classList.contains('campaign-module')&&['plans','campdetail','groupdetail','newplan','newgroup'].includes(CampaignApp.cur)&&!CampaignApp.ufInitialDirty)CampaignApp.go(CampaignApp.cur);
    else if(this.cur==='billing')this.renderBilling();else if(['settings','verification','dash'].includes(this.cur))this.go(this.cur);
    if(auditChanged)this.toast('广告创意审核状态已更新');else if(billingChanged)this.toast('财务账单审核状态已更新');else if(identityChanged)this.toast(DB.profile?.account?.identityVerified?'身份认证已通过':'身份认证状态已更新');else if(rtaChanged)this.toast(DB.rta?.enabled?'RTA 接入已开启':'RTA 接入已关闭');
    return true;
  },
  syncExternalDspState(){try{return this.applyExternalDspState(JSON.parse(localStorage.getItem('ht-dsp')||'null'),true);}catch(error){return false;}},

  retainWireBilling(){
    const isWire=r=>/wire|电汇/i.test(r.method||'');
    if(!DB.wireBillingOnly){try{localStorage.setItem('admarq-before-wire-billing',JSON.stringify({recharges:DB.recharges,txns:DB.txns,notifications:DB.notifications}));}catch(e){}DB.wireBillingOnly=true;}
    DB.recharges=(DB.recharges||[]).filter(isWire);
    DB.refunds=DB.refunds||[];
    DB.txns=(DB.txns||[]).filter(t=>t.type!=='充值'||isWire(t));
    DB.notifications=(DB.notifications||[]).filter(n=>!(n.type==='finance'&&/USDT|TRC20|Paxum|INXY|加密货币|Visa/i.test(JSON.stringify(n))));
  },
  syncOpsRefunds(persist=true){
    try{
      const ops=JSON.parse(localStorage.getItem('ht-admin')||'null');if(!ops?.refunds)return false;
      const session=localStorage.getItem('54ads_session_dsp'),account=DB.profile?.account||{},company=(account.companyName||DB.profile?.company||'').trim().toLowerCase(),accounts=[...(ops.tenants||[]).filter(t=>t.type==='dsp'),...(ops.advertisers||[])],linkedIds=new Set(),currentIds=new Set((DB.refunds||[]).map(r=>r.id));
      [account.advertiserId,account.tenantId,localStorage.getItem('admarq-active-dsp-advertiser')].filter(Boolean).forEach(id=>{if(accounts.some(item=>item.id===id))linkedIds.add(id);});
      accounts.forEach(item=>{const names=[item.org,item.name,item.legalName].filter(Boolean).map(value=>String(value).trim().toLowerCase());if((session&&item.user===session)||(account.email&&item.email===account.email)||(company&&names.includes(company)))linkedIds.add(item.id);});
      if(!linkedIds.size&&!currentIds.size)return false;
      const next=ops.refunds.filter(r=>(linkedIds.has(r.advertiserId)||currentIds.has(r.id))&&(['approved','completed'].includes(r.status)||r.id==='RF-26093001')).map(r=>({id:r.id,advertiserId:r.advertiserId||'',advertiser:r.advertiser||'',date:r.time,amount:Number(r.amount)||0,currency:r.currency||'USD',method:'Wire Transfer',status:'completed',reason:r.reason||'',note:r.note||'',accountName:r.accountName||'',bankName:r.bankName||'',bankCountry:r.bankCountry||'',bankAddress:r.bankAddress||'',iban:r.iban||'',swift:r.swift||'',reviewer:r.reviewer||'Amy · 财务',reviewTime:r.reviewedAt||'2026-09-30 16:05',reviewOpinion:r.reviewOpinion||'退款审核已通过，款项已完成退回',bankReference:r.bankReference||''})).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
      if(JSON.stringify(DB.refunds||[])===JSON.stringify(next))return false;DB.refunds=next;if(persist)this.save();return true;
    }catch(error){return false;}
  },
  load(){
    try{ const s=JSON.parse(localStorage.getItem('ht-dsp')); if(s && s.__v===10) Object.assign(DB, s); }catch(e){}
    DB.companyDirectory=DB.companyDirectory||JSON.parse(JSON.stringify(ORG));
    DB.memberJoinRequests=Array.isArray(DB.memberJoinRequests)?DB.memberJoinRequests:[];
    if(!DB.memberJoinReviewDemoSeeded){
      if(!DB.memberJoinRequests.length)DB.memberJoinRequests.push({id:'JOIN-DEMO-001',account:'new.member@admarq-demo.com',email:'new.member@admarq-demo.com',name:'新成员示例',advertiserId:DB.activeAdvertiserId||'ADV-DEMO',advertiserName:DB.profile?.account?.companyName||'Admarq',source:'邀请码',inviteCode:'INV-DEMO-2026',status:'pending',appliedAt:'2026-10-16 09:30'});
      DB.memberJoinReviewDemoSeeded=true;
    }
    this.retainWireBilling();
    (DB.roles||[]).forEach(role=>{role.perms=(role.perms||[]).map(p=>p==='充值账单'?'财务账单':p);if(role.desc==='充值账单与报表只读')role.desc='财务账单与报表只读';});
    this.companyVerificationOnly();
    if (!DB.campaignModuleVersion) REJECTED_CREATIVE_DEMOS.forEach(item=>{
      const existing=DB.creatives.find(c=>c.id===item.id);
      if(!existing) DB.creatives.push({...item});
      else if(existing.status==='rejected' && ['banner','native'].includes(existing.fmt)) existing.fmt=item.fmt;
    });
    this.migrateAccountPosts();
    this.save();
  },
  ensureAccountDemoProfile(){
    const A=DB.profile.account=DB.profile.account||{};
    if(!DB.profile.company||DB.profile.company==='54Ads')DB.profile.company='Admarq';
    const demo={type:'company',firstName:'Victor',lastName:'Wang',birthDate:'1990-06-15',email:'victor@54ads.com',phone:'+357 99 123456',country:'CY',businessType:'gaming',contactType:'telegram',contactValue:'@victor_ads',taxId:'CY12345678X',buildingNo:'12',street:'Makariou III Avenue',state:'Limassol District',city:'Limassol',postalCode:'3105',companyName:'Admarq',registrationNo:'HE 456789',identityVerified:false};
    Object.keys(demo).forEach(key=>{ if(A[key]===undefined||A[key]===null||A[key]==='') A[key]=demo[key]; });
    if(A.companyName==='54Ads Cyprus Ltd')A.companyName='Admarq';
    A.type='company';
    this.save();
  },
  ensureDashboardTodoDemos(){
    if(DB.dashboardTodoDemoSeeded==='v1')return;
    const account=DB.profile.account=DB.profile.account||{},campaign=DB.campaigns.find(item=>item.id==='C-1001')||DB.campaigns[0]||{},group=(DB.adGroups||[]).find(item=>item.camp===campaign.id)||{};
    account.identityVerified=false;account.verificationStatus='unverified';account.verificationType='company';account.accessAgreement={provider:'email',status:'pending',version:account.clientClass||'A1'};
    DB.balance=0;
    const rechargeDemos=[
      {id:'RC-DEMO-REVIEW',date:'2026-10-07 10:30',amount:2000,currency:'USD',method:'Wire Transfer',network:'SWIFT',status:'pending',shot:'wire-transfer-review.png',reviewOpinion:'付款凭证已提交，等待平台审核',reviewTime:'—'},
      {id:'RC-DEMO-UPLOAD',date:'2026-10-07 09:45',amount:1500,currency:'USD',method:'Wire Transfer',network:'SWIFT',status:'pending',shot:'',reviewOpinion:'电汇付款单已生成，请上传付款截图',reviewTime:'—'},
      {id:'RC-DEMO-REJECTED',date:'2026-10-06 16:20',amount:1000,currency:'USD',method:'Wire Transfer',network:'SWIFT',status:'rejected',shot:'wire-transfer-rejected.png',reviewOpinion:'付款截图信息不完整，请重新上传清晰凭证',reviewTime:'2026-10-07 08:55'}
    ];
    rechargeDemos.slice().reverse().forEach(item=>{if(!(DB.recharges||[]).some(row=>row.id===item.id))(DB.recharges=DB.recharges||[]).unshift(item);});
    const creativeDemos=[
      {id:'CR-DEMO-REVIEW',name:'欧洲信息流待审创意',group:group.name||'德国与法国｜Web/H5 信息流',groupId:group.id||'G-2001',assetId:'F-1',fmt:'feed',kind:'image',size:'1200×628',camp:campaign.id||'C-1001',headline:'探索更多增长机会',description:'面向欧洲市场的信息流广告创意',landing:'https://example.com/growth',imps:0,clicks:0,ctr:0,status:'review',version:1,created:'2026-10-07'},
      {id:'CR-DEMO-REJECTED',name:'欧洲信息流驳回创意',group:group.name||'德国与法国｜Web/H5 信息流',groupId:group.id||'G-2001',assetId:'F-2',fmt:'feed',kind:'image',size:'1200×628',camp:campaign.id||'C-1001',headline:'秋季市场推广',description:'待修改后重新提交审核',landing:'https://example.com/autumn',imps:0,clicks:0,ctr:0,status:'rejected',rejectReason:'素材文字与目标页面信息不一致',version:1,created:'2026-10-06'}
    ];
    creativeDemos.slice().reverse().forEach(item=>{if(!DB.creatives.some(row=>row.id===item.id))DB.creatives.unshift(item);});
    DB.dashboardTodoDemoSeeded='v1';this.save();
  },
  syncRegistrationProfile(){
    try{
      const accountKey=localStorage.getItem('54ads_session_dsp');
      const users=JSON.parse(localStorage.getItem('54ads_users_dsp')||'{}');
      const registered=accountKey && users[accountKey];
      if(!registered) return;
      const current=DB.profile.account||{};
      if(current.syncedEmail===registered.email){const changed=current.advertiserJoinStatus!==registered.advertiserJoinStatus||current.pendingAdvertiserId!==registered.advertiserId||current.advertiserJoinReason!==registered.advertiserJoinReason;if(changed){current.advertiserJoinStatus=registered.advertiserJoinStatus||'';current.pendingAdvertiserId=registered.advertiserId||'';current.pendingAdvertiserName=registered.advertiserName||'';current.advertiserJoinReason=registered.advertiserJoinReason||'';this.save();}return;}
      DB.profile.account={
        ...current,
        type:'company',
        firstName:registered.firstName||current.firstName||'',
        lastName:registered.lastName||current.lastName||'',
        email:registered.email||current.email||'',
        phone:registered.phone||current.phone||'',
        country:registered.country||current.country||'',
        businessType:registered.businessType||current.businessType||'',
        contactType:registered.contactType||current.contactType||'',
        contactValue:registered.contactValue||current.contactValue||'',
        companyName:current.companyName||'',
        registrationNo:current.registrationNo||'',
        taxId:current.taxId||'',
        vatNo:current.vatNo||'',
        buildingNo:current.buildingNo||'',
        street:current.street||'',
        state:current.state||'',
        city:current.city||'',
        postalCode:current.postalCode||'',
        identityVerified:current.identityVerified===true,
        advertiserJoinStatus:registered.advertiserJoinStatus||'',
        pendingAdvertiserId:registered.advertiserId||'',
        pendingAdvertiserName:registered.advertiserName||'',
        advertiserJoinReason:registered.advertiserJoinReason||'',
        syncedEmail:registered.email||''
      };
      this.save();
    }catch(e){}
  },
  migrateAccountPosts(){
    DB.accounts.forEach(account => {
      if(account.post !== '管理岗' && account.post !== '普通岗'){
        account.post = account.role === '超级管理员' ? '管理岗' : '普通岗';
      }
    });
  },
  save(){ try{ localStorage.setItem('ht-dsp', JSON.stringify(Object.assign({__v:10}, DB))); }catch(e){} },
  confirmResetData(){
    this.modal(`
      <div class="modal-head"><div><h3>重置演示数据</h3><p>恢复 DSP 系统的初始演示状态</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body"><div class="form-section" style="margin:0;border-color:rgba(224,88,75,.28);background:rgba(224,88,75,.06)"><b style="color:var(--danger)">确认重置当前演示数据？</b><div class="cell-sub" style="margin-top:7px;line-height:1.7">充值记录、账户设置、身份认证状态、广告计划及其他本地演示修改都将恢复为初始数据。此操作无法撤销。</div></div></div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.resetData()">确认重置</button></div>`);
  },
  resetData(){ localStorage.removeItem('ht-dsp'); this.closeModal(); this.toast('演示数据已重置'); setTimeout(()=>location.reload(), 600); },

  renderNav(){
    document.getElementById('nav').innerHTML = NAV.map(g=>`
      <div class="nav-group-label">${g.group}</div>
      ${g.items.map(it=>`<button class="nav-item" data-id="${it.id}" onclick="App.go('${it.id}')">${svg(it.ico)}<span>${it.label}</span>${it.badge?`<span class="badge-dot">${it.badge}</span>`:''}</button>`).join('')}
    `).join('');
  },

  go(id){
    if(id==='verification'&&!this.advertiserAccessState().ready){
      this.openAdvertiserAccess(true);
      return;
    }
    if(id==='dash'){
      DB.uiState=DB.uiState||{};
      DB.uiState.dashboardTodosCollapsed=true;
    }
    this.cur=id;
    const meta = NAV.flatMap(g=>g.items).find(i=>i.id===id) || PAGES[id] || {label:'',sub:''};
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.id===(meta.nav||id)));
    document.getElementById('topTitle').textContent = meta.label;
    document.getElementById('topSub').textContent = meta.sub;
    document.getElementById('content').innerHTML = `<div class="view active">${this['view_'+id]()}</div>`;
    if(this['after_'+id]) this['after_'+id]();
    window.scrollTo(0,0);
  },

  toast(msg, type='ok'){
    const ico = type==='ok'? I.check : '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>';
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="t-ico">${svg(ico)}</span><span>${msg}</span>`;
    document.getElementById('toastWrap').appendChild(el);
    setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateX(40px)'; el.style.transition='.3s'; setTimeout(()=>el.remove(),300); }, 2600);
  },
  validateRequired(fields){
    fields.forEach(([el])=>el?.classList.remove('invalid'));
    const missing = fields.find(([el])=>!el || !String(el.value??'').trim());
    if(!missing) return true;
    const [el, label] = missing;
    if(el){
      el.classList.add('invalid');
      const clear = ()=>el.classList.remove('invalid');
      el.addEventListener('input', clear, {once:true});
      el.addEventListener('change', clear, {once:true});
      el.focus();
      el.scrollIntoView({behavior:'smooth', block:'center'});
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
  deliveryAccessState(){
    const account=DB.profile?.account||{};
    const advertiser=this.advertiserAccessState().hasMembership;
    const identity=account.identityVerified===true&&account.verificationType!=='individual';
    const balance=Number.isFinite(Number(DB.balance))&&Number(DB.balance)>0;
    const agreement=account.accessAgreement?.status==='signed';
    return {advertiser,identity,balance,agreement,ready:advertiser&&identity&&balance&&agreement};
  },
  requireDeliveryAccess(context='继续操作'){
    const state=this.deliveryAccessState();
    if(state.ready)return true;
    this.showDeliveryPrerequisites(context,state);
    return false;
  },
  showDeliveryPrerequisites(context='继续操作',state=this.deliveryAccessState()){
    const row=(key,title,desc,action,label)=>{const done=state[key];return `<section class="delivery-prereq-row ${done?'is-done':'is-pending'}"><span class="delivery-prereq-icon">${done?svg(I.check):'<span></span>'}</span><div class="delivery-prereq-copy"><div><b>${title}</b><span class="badge ${done?'green':'amber'}">${done?'已完成':'待完成'}</span></div><p>${desc}</p></div>${done?'':`<button type="button" class="btn btn-primary btn-sm" data-delivery-action="${key}" onclick="App.resolveDeliveryPrerequisite('${action}')">${label}</button>`}</section>`;};
    const identityLabel=state.advertiser?'去身份认证':'先关联广告主';
    const identityAction=state.advertiser?'identity':'advertiser';
    const agreementLabel=state.identity?'去签署协议':state.advertiser?'先完成身份认证':'先关联广告主';
    const agreementAction=state.identity?'agreement':state.advertiser?'identity':'advertiser';
    this.modal(`<div class="modal-head"><div><h3>完成投放前置事项</h3><p>${this.accountEsc(context)}前，需要完成以下 4 项设置</p></div><div class="spacer"></div><button type="button" class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body delivery-prereq-list">${row('advertiser','创建或加入广告主主体','创建新的广告主主体，或通过邀请码加入已有主体。','advertiser','创建或加入')}${row('identity','公司身份验证','完成公司主体资料审核，确认广告主身份及业务合规性。',identityAction,identityLabel)}${row('balance','账户余额充足',`当前可用余额为 ${fmtMoney(Number(DB.balance)||0)}；余额大于 0 后方可创建。`,'balance','去充值')}${row('agreement','签署接入协议','身份认证通过后，签署信息将自动发送至预留邮箱，请按邮件指引完成协议签署。',agreementAction,agreementLabel)}<div class="delivery-prereq-note">四项全部完成后，方可${this.accountEsc(context)}。</div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">暂不处理</button></div>`,true);
    document.querySelector('.delivery-prereq-row.is-pending button')?.focus();
  },
  resolveDeliveryPrerequisite(type){
    if(!['advertiser','identity','balance','agreement'].includes(type))return;
    this.closeModal();
    if(type==='advertiser'){this.openAdvertiserAccess(true);return;}
    if(type==='balance'){this.openDeposit();return;}
    if(type==='agreement'){
      if(!DB.profile.account?.identityVerified){this.verificationStep=1;this.go('verification');this.toast('请先完成身份认证，审核通过后再签署协议','info');return;}
      this.verificationStep=4;this.go('verification');return;
    }
    this.verificationStep=1;this.go('verification');
  },
  copy(t,b){ navigator.clipboard?.writeText(t).catch(()=>{}); this.toast('已复制'); if(b){const o=b.innerHTML;b.innerHTML=svg(I.check);setTimeout(()=>b.innerHTML=o,1200);} },

  /* ---------- 消息通知 ---------- */
  unreadCount(){ return DB.notifications.filter(n=>!n.read).length; },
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
  toggleNotif(e){
    if(e) e.stopPropagation();
    this.closeTodoPop();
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
    if(document.getElementById('notifCenter')) this.renderNotifCenter();
  },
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

  statusBadge(s){
    const m={active:['green','投放中'],review:['amber','审核中'],paused:['gray','已暂停'],rejected:['red','审核驳回'],ended:['gray','已结束'],archived:['gray','已归档']};
    const [c,t]=m[s]||['gray',s];
    return `<span class="badge ${c}"><span class="dot-status ${c}"></span>${t}</span>`;
  },
  mkChart(id,type,data,opts){
    const ctx=document.getElementById(id); if(!ctx) return;
    if(this.charts[id]) this.charts[id].destroy();
    this.charts[id]=new Chart(ctx,{type,data,options:Object.assign({responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{padding:10,cornerRadius:8,backgroundColor:'#0f1b2d'}}},opts||{})});
  },

  /* ============ 仪表盘 ============ */
  dashRangeMeta(){
    const days = this.dashRange || 7;
    const factor = days / 7;
    const imps = Math.round(5550000 * factor);
    const clicks = Math.round(36016 * factor);
    return {
      days,
      label: `近${days}天`,
      factor,
      kpis: [
        {ico:I.eye,label:`曝光量（近${days}天）`,val:fmtNum(imps),t:'up',d:days===7?'14.0%':days===14?'17.3%':'21.5%'},
        {ico:I.click,label:`点击量（近${days}天）`,val:fmtNum(clicks),t:'up',d:days===7?'6.4%':days===14?'8.9%':'13.2%'},
        {ico:I.conv,label:`CTR（近${days}天）`,val:'0.65%',t:'up',d:days===7?'0.3%':days===14?'0.5%':'0.8%'},
        {ico:I.camp,label:'投放中计划',val:'8',t:'up',d:'1'},
      ]
    };
  },
  advertiserAccessState(){
    const account=DB.profile?.account||{},memberships=DB.advertiserMemberships||[];
    const accountKey=String(account.email||localStorage.getItem('54ads_session_dsp')||'').trim().toLowerCase(),latestRequest=accountKey?(DB.memberJoinRequests||[]).find(item=>String(item.email||item.account||'').trim().toLowerCase()===accountKey):null,joinStatus=account.advertiserJoinStatus||latestRequest?.status||'';
    if(joinStatus==='pending')return {ready:false,hasMembership:false,current:null,pending:{id:account.pendingAdvertiserId||latestRequest?.advertiserId||'—',name:account.pendingAdvertiserName||latestRequest?.advertiserName||'待审核广告主',status:'review'},rejected:null};
    if(joinStatus==='rejected')return {ready:false,hasMembership:false,current:null,pending:null,rejected:{type:'join',id:account.pendingAdvertiserId||latestRequest?.advertiserId||'—',name:account.pendingAdvertiserName||latestRequest?.advertiserName||'广告主主体',reason:account.advertiserJoinReason||latestRequest?.reviewReason||'管理员未填写审核原因'}};
    const active=memberships.find(item=>item.id===DB.activeAdvertiserId&&!['review','rejected'].includes(item.status));
    const current=active||memberships.find(item=>!['review','rejected'].includes(item.status))||null;
    const pending=memberships.find(item=>item.status==='review')||null;
    const existingVerification=account.identityVerified===true||!!account.verificationSubmittedAt||['review','rejected','verified'].includes(account.verificationStatus),verificationRejected=account.verificationStatus==='rejected';
    return {ready:!!current||existingVerification,hasMembership:!!current,current,pending,rejected:verificationRejected?{type:'verification',id:current?.id||account.pendingAdvertiserId||'—',name:current?.name||account.companyName||'广告主主体',reason:account.verificationReviewReason||'运营人员未填写审核原因'}:null};
  },
  openAdvertiserAccess(required=false){
    const state=this.advertiserAccessState(),title=required?'身份认证前需关联广告主':'创建或绑定广告主',description=required?'请先创建广告主，或加入已有广告主；关联完成后才能提交该主体的身份认证。':'选择广告主接入方式，完成后即可管理对应主体的投放业务';
    this.modal(`<div class="modal-head"><div><h3>${title}</h3><p>${description}</p></div><div class="spacer"></div><button type="button" class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body">${state.pending&&!state.ready?`<div class="doc-note" style="margin:0 0 16px"><b>绑定申请待确认</b><br>广告主 ${this.accountEsc(state.pending.id)} 的绑定申请正在等待管理员确认，确认后可继续身份认证。</div>`:''}${state.rejected?.type==='join'?`<div class="notice danger" style="margin:0 0 16px"><b>上次加入申请已拒绝</b><br>审核原因：${this.accountEsc(state.rejected.reason)}</div>`:''}<div class="choice-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button type="button" class="choice" style="width:100%;text-align:left" onclick="App.openCreateAdvertiser()"><span class="c-ico">${svg(I.plus)}</span><span class="c-body"><b>创建广告主</b><small>新建广告主主体，创建者默认为管理员</small></span></button><button type="button" class="choice" style="width:100%;text-align:left" onclick="App.openBindAdvertiser()"><span class="c-ico">${svg(I.link)}</span><span class="c-body"><b>绑定已有广告主</b><small>通过邀请码申请加入</small></span></button></div><div class="doc-note" style="margin-top:16px">广告投放、余额、账单、身份认证与协议均归属于广告主主体。</div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">取消</button></div>`);
  },
  openCreateAdvertiser(){
    this.modal(`<div class="modal-head"><div><h3>创建广告主</h3><p>创建新的广告主主体，后续可完善认证与协议资料</p></div><div class="spacer"></div><button type="button" class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="field"><label>广告主名称 <span class="req">*</span></label><input class="input" id="newAdvertiserName" placeholder="请输入公司或品牌名称"></div><div class="doc-note">国家 / 地区及业务类型将直接使用账户基本信息，无需重复填写。</div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.openAdvertiserAccess()">上一步</button><div class="spacer"></div><button type="button" class="btn btn-primary" onclick="App.submitCreateAdvertiser()">${svg(I.plus)}确认创建</button></div>`);
  },
  ensureAdvertiserInvite(membership){
    if(!membership.inviteCode)membership.inviteCode='INV-'+String(membership.id||Date.now()).replace(/^ADV-/,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
    window.DspInvites?.register(membership);
    const inviteUrl=new URL('login.html',location.href);inviteUrl.searchParams.set('app','dsp');inviteUrl.searchParams.set('invite',membership.inviteCode);inviteUrl.searchParams.set('advertiserId',membership.id);inviteUrl.searchParams.set('advertiserName',membership.name);
    membership.inviteLink=inviteUrl.href;
    try{const registry=JSON.parse(localStorage.getItem('admarq-dsp-invites')||'{}');registry[membership.inviteCode]={id:membership.id,name:membership.name,country:membership.country||'',business:membership.business||'',status:membership.status,ownerEmail:membership.ownerEmail||''};localStorage.setItem('admarq-dsp-invites',JSON.stringify(registry));}catch(error){}
    return membership;
  },
  showAdvertiserInvite(membership,created=false){
    if(!membership)return;
    this.ensureAdvertiserInvite(membership);this.save();
    const e=value=>this.accountEsc(value||'—'),ready=!['review','rejected'].includes(membership.status);
    this.modal(`<div class="modal-head"><div><h3>${created?'广告主创建成功':'广告主绑定信息'}</h3><p>${ready?'可复制邀请链接或邀请码，成员提交申请后由管理员审核。':'绑定申请已提交；可保存以下邀请信息，确认后用于邀请成员。'}</p></div><div class="spacer"></div><button type="button" class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="advertiser-invite-summary"><span class="advertiser-invite-success">${svg(I.check)}</span><div><span>广告主</span><b>${e(membership.name)}</b><small class="mono">${e(membership.id)}</small></div><span class="badge ${ready?'green':'amber'}">${ready?'已创建':'待确认'}</span></div><div class="advertiser-invite-fields"><div class="field"><label>邀请链接</label><div class="advertiser-copy-field"><input class="input mono" value="${e(membership.inviteLink)}" readonly><button type="button" class="btn btn-ghost" onclick="App.copy('${membership.inviteLink}',this)">${svg(I.copy)}复制</button></div></div><div class="field"><label>邀请码</label><div class="advertiser-copy-field"><input class="input mono advertiser-invite-code" value="${e(membership.inviteCode)}" readonly><button type="button" class="btn btn-ghost" onclick="App.copy('${membership.inviteCode}',this)">${svg(I.copy)}复制</button></div></div></div><div class="doc-note">邀请链接和邀请码具有相同作用；受邀用户注册后需由广告主管理员审核通过。</div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">完成</button><div class="spacer"></div>${ready?`<button type="button" class="btn btn-primary" onclick="App.closeModal();App.go('verification')">继续身份认证${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`:''}</div>`);
  },
  showAdvertiserInviteById(id){
    const membership=(DB.advertiserMemberships||[]).find(item=>item.id===id);
    if(membership)this.showAdvertiserInvite(membership,false);
  },
  showCurrentAdvertiserInvite(){
    const state=this.advertiserAccessState(),membership=state.current||state.pending;
    if(membership)this.showAdvertiserInvite(membership,false);
  },
  submitCreateAdvertiser(){
    const name=document.getElementById('newAdvertiserName'),account=DB.profile?.account||{};
    if(!this.validateRequired([[name,'广告主名称']]))return;
    DB.advertiserMemberships=DB.advertiserMemberships||[];
    if(DB.advertiserMemberships.some(item=>item.name===name.value.trim())){this.toast('该广告主已存在','warn');return;}
    const membership=this.ensureAdvertiserInvite({id:'ADV-'+String(Date.now()).slice(-6),name:name.value.trim(),country:account.country||'',business:account.businessType||'',role:'管理员',ownerEmail:String(localStorage.getItem('54ads_session_dsp')||account.email||'').trim().toLowerCase(),status:'pending_verification',created:'2026-10-10'});
    DB.advertiserMemberships.unshift(membership);DB.activeAdvertiserId=membership.id;
    Object.assign(account,{advertiserJoinStatus:'approved',pendingAdvertiserId:membership.id,pendingAdvertiserName:membership.name,advertiserJoinReason:''});
    try{const users=JSON.parse(localStorage.getItem('54ads_users_dsp')||'{}'),key=String(account.email||localStorage.getItem('54ads_session_dsp')||'').toLowerCase();if(users[key]){Object.assign(users[key],{advertiserJoinStatus:'approved',advertiserId:membership.id,advertiserName:membership.name,advertiserJoinReason:'',advertiserOwner:true});localStorage.setItem('54ads_users_dsp',JSON.stringify(users));}}catch{}
    this.save();if(this.cur==='settings')this.renderSetTab('basic');this.showAdvertiserInvite(membership,true);
  },
  openBindAdvertiser(){
    this.modal(`<div class="modal-head"><div><h3>绑定已有广告主</h3><p>提交邀请码，由广告主管理员确认加入</p></div><div class="spacer"></div><button type="button" class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="field"><label>邀请码 <span class="req">*</span></label><input class="input mono" id="bindAdvertiserCode" placeholder="请输入邀请码"></div><div class="field"><label>申请说明</label><textarea class="input" id="bindAdvertiserNote" rows="3" placeholder="说明你的身份或需要获得的操作权限（选填）"></textarea></div><div class="doc-note">提交后状态为“待确认”；通过后才能查看该广告主的投放、财务和账户数据。</div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.openAdvertiserAccess()">上一步</button><div class="spacer"></div><button type="button" class="btn btn-primary" onclick="App.submitBindAdvertiser()">提交绑定申请</button></div>`);
  },
  submitBindAdvertiser(){
    const code=document.getElementById('bindAdvertiserCode'),note=document.getElementById('bindAdvertiserNote');
    if(!this.validateRequired([[code,'邀请码']]))return;
    DB.memberJoinRequests=DB.memberJoinRequests||[];
    const raw=code.value.trim(),normalized=raw.toUpperCase(),account=DB.profile?.account||{};
    let target=window.DspInvites?.resolve(raw,DB)||(DB.advertiserMemberships||[]).find(item=>String(item.inviteCode||'').toUpperCase()===normalized);
    if(!target){try{const registry=JSON.parse(localStorage.getItem('admarq-dsp-invites')||'{}');target=registry[raw]||registry[normalized]||Object.entries(registry).find(([invite])=>invite.toUpperCase()===normalized)?.[1]||null;}catch(error){}}
    if(!target?.id){this.toast('邀请码无效，请检查后重试','warn');code.focus();return;}
    const email=account.email||localStorage.getItem('54ads_session_dsp')||'当前账号',advertiserId=target.id,advertiserName=target.name||'待确认的广告主';
    if(DB.memberJoinRequests.some(item=>String(item.email||item.account).toLowerCase()===String(email).toLowerCase()&&item.advertiserId===advertiserId&&item.status==='pending')){this.toast('该广告主的加入申请正在审核中','info');return;}
    const request={id:'JOIN-'+String(Date.now()).slice(-8),account:email,email,name:[account.firstName,account.lastName].filter(Boolean).join(' ')||email,advertiserId,advertiserName,source:'邀请码',inviteCode:raw,note:note?.value.trim()||'',status:'pending',appliedAt:new Date().toLocaleString('sv-SE').slice(0,16)};
    DB.memberJoinRequests.unshift(request);account.advertiserJoinStatus='pending';account.pendingAdvertiserId=advertiserId;account.pendingAdvertiserName=advertiserName;account.advertiserJoinReason='';this.updateJoinUser(request,'pending');
    this.save();if(this.cur==='settings')this.renderSetTab('basic');
    this.modal(`<div class="modal-head"><div><h3>加入申请已提交</h3><p>${this.accountEsc(advertiserName)}</p></div><div class="spacer"></div><button type="button" class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="doc-note"><b>等待广告主管理员审核</b><br>审核通过并配置角色、岗位类型、部门和状态后，才能访问该广告主主体的数据。</div></div><div class="modal-foot"><button type="button" class="btn btn-primary" onclick="App.closeModal()">我知道了</button></div>`);
  },
  dashTodos(){
    const account=DB.profile?.account||{},recharges=(DB.recharges||[]).filter(item=>/wire|电汇/i.test(item.method||'')),creatives=DB.creatives||[],todos=[];
    const pendingRecharge=recharges.filter(item=>['pending','pending_review'].includes(item.status)&&!!item.shot),pendingUpload=recharges.filter(item=>['pending','pending_review'].includes(item.status)&&!item.shot),rejectedUpload=recharges.filter(item=>item.status==='rejected');
    const pendingCreative=creatives.filter(item=>item.status==='review'||item.auditStatus==='pending'||item.pendingVersion?.status==='review'),rejectedCreative=creatives.filter(item=>item.pendingVersion?.status==='rejected'||(item.status==='rejected'&&!item.pendingVersion));
    const add=(key,count,label,link,tone='amber')=>{if(count>0)todos.push({key,count,label,link,tone});};
    add('identity',account.identityVerified===true||account.verificationStatus==='review'?0:1,account.verificationStatus==='rejected'?'身份认证未通过，待重新提交':'待身份认证','去身份认证','red');
    add('agreement',account.accessAgreement?.status!=='signed'?1:0,'待协议签署','去签署协议','red');
    add('recharge-review',pendingRecharge.length,`${pendingRecharge.length} 笔充值待审核`,'查看财务账单','blue');
    add('creative-review',pendingCreative.length,`${pendingCreative.length} 条创意待审核`,'查看广告投放','blue');
    add('balance',Number(DB.balance)>0?0:1,'可用余额不足','去充值','red');
    add('payment-upload',pendingUpload.length,`${pendingUpload.length} 笔待上传付款截图`,'上传付款截图','amber');
    add('payment-rejected',rejectedUpload.length,`${rejectedUpload.length} 笔充值审核未通过`,'去查看','red');
    add('creative-rejected',rejectedCreative.length,`${rejectedCreative.length} 条广告创意审核未通过`,'查看审核结果','red');
    return todos;
  },
  syncTodoButton(){
    const badge=document.getElementById('todoTopbarCount');if(!badge)return;
    const count=this.dashTodos().reduce((sum,item)=>sum+item.count,0);
    badge.hidden=count<1;badge.textContent=count>99?'99+':String(count);
    const button=document.getElementById('todoBtn');if(button)button.setAttribute('aria-label',count?`待办事项，${count} 项待处理`:'待办事项');
  },
  todoPopItem(item){
    return `<button type="button" class="dash-todo-row is-${item.tone}" onclick="App.openTopbarTodo('${item.key}',event)"><span class="dash-todo-main"><i class="dash-todo-indicator" aria-hidden="true"></i><span><b>${item.label}</b><small>${item.link}</small></span></span><span class="todo-pop-arrow" aria-hidden="true">${svg('<path d="m9 18 6-6-6-6"/>')}</span></button>`;
  },
  toggleTodoPop(e){
    if(e)e.stopPropagation();
    const existing=document.getElementById('todoPop');if(existing){this.closeTodoPop();return;}
    this.closeNotifPop();
    const button=document.getElementById('todoBtn');if(!button)return;
    const todos=this.dashTodos(),count=todos.reduce((sum,item)=>sum+item.count,0),rect=button.getBoundingClientRect(),pop=document.createElement('div');
    pop.id='todoPop';pop.className='todo-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','待办事项');
    pop.style.top=(rect.bottom+8)+'px';pop.style.right=Math.max(12,window.innerWidth-rect.right)+'px';
    pop.innerHTML=`<div class="todo-pop-head"><div><b>待办事项</b><p>需要你处理的账户事项</p></div><span class="dash-todo-count">${count}</span></div>${todos.length?`<div class="todo-pop-list">${todos.map(item=>this.todoPopItem(item)).join('')}</div>`:`<div class="todo-pop-empty">${svg(I.check)}<b>当前没有待办事项</b><span>账户状态良好</span></div>`}`;
    document.body.appendChild(pop);button.classList.add('is-active');button.setAttribute('aria-expanded','true');
    this._todoOut=event=>{if(!pop.contains(event.target)&&event.target!==button&&!button.contains(event.target))this.closeTodoPop();};
    setTimeout(()=>document.addEventListener('click',this._todoOut,true),0);
  },
  closeTodoPop(){
    const pop=document.getElementById('todoPop');if(pop)pop.remove();
    if(this._todoOut)document.removeEventListener('click',this._todoOut,true);
    const button=document.getElementById('todoBtn');if(button){button.classList.remove('is-active');button.setAttribute('aria-expanded','false');}
  },
  openTopbarTodo(type,e){
    if(e)e.stopPropagation();this.closeTodoPop();this.openDashTodo(type);
  },
  openDashTodo(type){
    if(type==='identity'){this.verificationStep=1;this.go('verification');return;}
    if(type==='agreement'){if(DB.profile?.account?.identityVerified){this.verificationStep=4;this.go('verification');}else{this.verificationStep=1;this.go('verification');this.toast('请先完成身份认证，审核通过后再签署协议','info');}return;}
    if(type==='balance'){this.openDeposit();return;}
    if(['recharge-review','payment-upload','payment-rejected'].includes(type)){this.go('billing');return;}
    if(['creative-review','creative-rejected'].includes(type)){window.CampaignApp?CampaignApp.go('plans'):this.go('plans');}
  },
  toggleDashTodos(){
    DB.uiState=DB.uiState||{};DB.uiState.dashboardTodosCollapsed=!DB.uiState.dashboardTodosCollapsed;this.save();
    const collapsed=!!DB.uiState.dashboardTodosCollapsed,body=document.getElementById('dashTodoBody'),button=document.getElementById('dashTodoToggle');
    if(body)body.hidden=collapsed;
    if(button){button.classList.toggle('is-collapsed',collapsed);button.setAttribute('aria-expanded',String(!collapsed));const label=button.querySelector('span');if(label)label.textContent=collapsed?'展开':'收起';}
  },
  view_dash(){
    const meta = this.dashRangeMeta(), kpis = meta.kpis;
    return `
    <div class="dash-performance-head">
      <div><h2>账户表现</h2><p>近${meta.days}天 · 数据更新至今天 10:00</p></div>
      <div class="segment" aria-label="时间范围">
        ${[7,14,30].map(d=>`<button class="${meta.days===d?'active':''}" onclick="App.setDashRange(${d})">近 ${d} 天</button>`).join('')}
      </div>
    </div>
    <div class="grid cols-4" style="margin-bottom:18px">
      ${kpis.map(k=>`<div class="card kpi"><div class="kpi-top"><div class="kpi-ico">${svg(k.ico)}</div><div class="kpi-label">${k.label}</div></div><div class="kpi-val">${k.val}</div><div class="kpi-foot"><span class="trend ${k.t}">${svg(k.t==='up'?'<path d=\"m6 15 6-6 6 6\"/>':'<path d=\"m6 9 6 6 6-6\"/>')}${k.d}</span><span>较上周</span></div></div>`).join('')}
    </div>
    <div class="grid cols-3" style="margin-bottom:18px">
      <div class="card" style="grid-column:span 2">
        <div class="card-head"><h3>曝光趋势（${meta.label}）</h3><div class="spacer"></div><div class="legend"><span><i style="background:var(--accent)"></i>曝光量</span></div></div>
        <div class="card-pad"><div class="chart-box"><canvas id="exposureChart"></canvas></div></div>
      </div>
      <div class="card">
        <div class="card-head"><h3>各格式花费（${meta.label}）</h3></div>
        <div class="card-pad"><div class="chart-box" style="height:200px"><canvas id="fmtChart"></canvas></div><div class="flex-col" style="gap:9px;margin-top:14px" id="fmtLegend"></div></div>
      </div>
    </div>
    <div class="card dash-plan-performance">
      <div class="card-head"><h3>计划表现（${meta.label}）</h3><div class="spacer"></div><button class="btn btn-subtle" onclick="App.go('report')">查看统一报表</button></div>
      <div class="table-wrap"><table aria-label="计划表现">
        <thead><tr><th>广告计划</th><th class="num">曝光</th><th class="num">点击</th><th class="num">CTR</th><th class="num">花费（USD）</th><th class="num">平均CPC（USD）</th><th class="num">实际CPM（USD）</th></tr></thead>
        <tbody>${this.repReportCampaigns().slice(0,8).map(c=>{
          const imps = Math.round((c.imps||0) * meta.factor), clicks = Math.round((c.clicks||0) * meta.factor);
          const spend=Number(c.spend||0)*meta.factor,ctr=imps?(clicks/imps*100).toFixed(2)+'%':'—',cpc=clicks?spend/clicks:null,cpm=imps?spend/imps*1000:null;
          const action=DB.campaigns.some(item=>item.id===c.id)?`CampaignApp.openPlan('${c.id}')`:`App.go('report')`;
          return `<tr><td><button class="dash-plan-link" onclick="${action}">${c.name}</button><div class="dash-plan-id">${c.id}</div></td><td class="num">${fmtNum(imps)}</td><td class="num">${fmtNum(clicks)}</td><td class="num">${ctr}</td><td class="num cell-main">${fmtMoney(spend)}</td><td class="num">${cpc===null?'—':fmtMoney(cpc)}</td><td class="num">${cpm===null?'—':fmtMoney(cpm)}</td></tr>`;
        }).join('')||'<tr><td colspan="7"><div class="empty">暂无广告计划数据</div></td></tr>'}</tbody>
      </table></div>
    </div>`;
  },
  setDashRange(days){
    this.dashRange = days;
    this.go('dash');
  },
  after_dash(){
    const meta = this.dashRangeMeta();
    const base = [710000,760000,735000,815000,790000,840000,900000];
    const labels = Array.from({length:meta.days}, (_,i)=>`${i+1}日`);
    const data = Array.from({length:meta.days}, (_,i)=>base[i%base.length]);
    this.mkChart('exposureChart','line',{
      labels,
      datasets:[
        {label:'曝光量',data,borderColor:cssVar('--accent'),backgroundColor:'rgba(91,91,240,.1)',fill:true,tension:.4,borderWidth:2.5,pointRadius:0,pointHoverRadius:5,pointHitRadius:16},
      ]
    },{
      interaction:{mode:'index',intersect:false},
      plugins:{
        legend:{display:false},
        tooltip:{
          enabled:true,
          mode:'index',
          intersect:false,
          padding:10,
          cornerRadius:8,
          backgroundColor:'#0f1b2d',
          callbacks:{label:ctx=>`曝光量：${fmtNum(ctx.parsed.y)}`}
        }
      },
      scales:{y:{position:'left',grid:{color:cssVar('--grid')},ticks:{callback:v=>v>=1000000?(v/1000000).toFixed(v%1000000?1:0)+'M':v>=1000?(v/1000).toFixed(0)+'K':v}},x:{grid:{display:false}}}
    });
    const formatSpend=[
      {key:'splashimg',label:'开屏',value:2840},
      {key:'feed',label:'信息流',value:2210},
      {key:'bbanner',label:'横幅',value:1680},
      {key:'rect',label:'矩形',value:1120},
      {key:'micon',label:'图标',value:960},
      {key:'text',label:'文字',value:720},
    ];
    const fv=formatSpend.map(item=>Math.round(item.value*meta.factor)),fc=formatSpend.map(item=>FMT[item.key].color);
    this.mkChart('fmtChart','doughnut',{labels:formatSpend.map(item=>item.label),datasets:[{data:fv,backgroundColor:fc,borderWidth:0,cutout:'68%'}]});
    document.getElementById('fmtLegend').innerHTML=formatSpend.map((item,i)=>`<div class="flex between"><span class="flex" style="gap:8px"><i style="width:10px;height:10px;border-radius:3px;background:${fc[i]}"></i>${item.label}</span><b>${fmtMoney(fv[i])}</b></div>`).join('');

  },

  /* =============================================================
     广告计划（照搬 SSP 广告管理流程）
     ============================================================= */
  view_creatives(){
    return `
    <div class="page-head">
      <div><h1>创意素材</h1><p>创意素材文件夹与资源库 · 共 ${DB.assetFiles.length} 个文件</p></div>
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
          <input class="input" id="assetSearch" style="width:230px;min-width:230px" placeholder="搜索文件名 / 文件夹名" oninput="App.renderAssetGrid()">
          <span class="cell-sub" id="assetCount" style="margin-left:10px"></span>
        </div>
        <div class="card-pad" id="assetGrid"></div>
      </section>
    </div>`;
  },
  after_creatives(){ this.assetCur = this.assetCur || 'root'; this.assetOpen = this.assetOpen || {root:true}; this.renderAssetTree(); this.renderAssetGrid(); },
  // 渲染左侧树（递归构建层级）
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
  // 面包屑：从当前节点回溯到根
  assetCrumb(id){
    const path = []; let cur = DB.assetTree.find(n=>n.id===id);
    while(cur){ path.unshift(cur); cur = DB.assetTree.find(n=>n.id===cur.parent); }
    return path.map((n,i)=>`<span class="${i===path.length-1?'crumb-cur':'crumb-link'}" onclick="App.selectAssetFolder('${n.id}')">${n.name}</span>`).join('<span class="crumb-sep">/</span>');
  },
  // 渲染右侧矩阵：子文件夹卡片 + 文件卡片
  renderAssetGrid(){
    const cur = this.assetCur;
    const subFolders = DB.assetTree.filter(n=>n.parent===cur);
    const files = DB.assetFiles.filter(f=>f.folder===cur);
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

  /* ---------- 素材管理：新建文件夹 ---------- */
  openNewFolder(){
    const folderOpts = DB.assetTree.map(n=>`<option value="${n.id}"${n.id===this.assetCur?' selected':''}>${n.name}</option>`).join('');
    this.modal(`
      <div class="modal-head"><div><h3>新建文件夹</h3><p>在当前目录下创建子文件夹</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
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
    document.querySelector('.page-head p').textContent = `创意素材文件夹与资源库 · 共 ${DB.assetFiles.length} 个文件`;
    this.toast(`文件夹「${name}」已创建`);
  },

  /* ---------- 素材管理：上传素材 ---------- */
  openUploadAsset(){
    this._uploadFiles = [];
    this._uploading = false;
    const folderOpts = DB.assetTree.map(n=>`<option value="${n.id}"${n.id===this.assetCur?' selected':''}>${n.name}</option>`).join('');
    this.modal(`
      <div class="modal-head"><div><h3>上传素材</h3><p>支持图片、视频等创意文件</p></div><div class="spacer"></div><button class="icon-btn" id="uploadCloseBtn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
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
      return `<div class="upload-file-row"><span class="upload-file-name">${f.name}</span><span class="cell-sub">${sizeStr}</span><button class="icon-btn btn-sm" onclick="App.removeUploadFile(${i})">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>`;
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
    const typeMap = {'image/jpeg':'image','image/png':'image','image/gif':'image','video/mp4':'video'};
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
          const type = typeMap[f.type]||'image';
          DB.assetFiles.push({id:'F-'+Date.now()+Math.random().toString(36).slice(2,5), folder, name:f.name, type, fileId:f._previewId, mime:f.type, size:f.size>=1048576?(f.size/1048576).toFixed(1)+' MB':(f.size/1024).toFixed(0)+' KB', dim:'—', updated:'2026-07-06', impressions:0, ctr:0, createdAt:'2026-07-06'});
        });
        this._uploadFiles = [];
        this._uploading = false;
        this.save(); this.closeModal();
        this.assetCur = folder; this.assetOpen[folder] = true;
        this.renderAssetTree(); this.renderAssetGrid();
        const pageSub = document.querySelector('.page-head p');
        if(pageSub) pageSub.textContent = `创意素材文件夹与资源库 · 共 ${DB.assetFiles.length} 个文件`;
        this.toast(`${files.length} 个文件已上传至素材库`);
      }, 350);
    }, 180);
  },

  /* ============ 数据报表 ============ */
  view_report(){
    const range=this.repTableRange(),plans=this.repReportCampaigns();
    return `
    <div class="page-head"><div><h1>数据报表</h1><p>查看账户整体投放表现 · UTC</p></div></div>
    <div class="card report-plan-filters report-top-filters">
      <div class="field"><label>开始日期</label><input class="input" type="date" id="repPlanStart" value="${range.start}"></div>
      <div class="field"><label>结束日期</label><input class="input" type="date" id="repPlanEnd" value="${range.end}"></div>
      <button class="btn btn-subtle" onclick="App.applyPlanReportDates()">应用日期</button>
      <div class="field"><label>计划</label><select class="select" id="repPlanFilter" onchange="App.setPlanReportFilter('plan',this.value)"><option value="">全部计划</option>${plans.map(c=>`<option value="${c.id}">${c.name}${c.status==='archived'?'（已归档）':''}</option>`).join('')}</select></div>
      <div class="field"><label>归档范围</label><select class="select" id="repArchiveFilter" onchange="App.setPlanReportFilter('archive',this.value)"><option value="all">全部（含归档）</option><option value="current">仅未归档</option><option value="archived">仅已归档</option></select></div>
      <div class="segment" id="repRangeTabs">
        <button class="active" onclick="App.setRepRange(this,7)">近 7 天</button>
        <button onclick="App.setRepRange(this,14)">近 14 天</button>
        <button onclick="App.setRepRange(this,30)">近 30 天</button>
      </div>
    </div>
    <div class="grid cols-4" id="repKpis" style="margin-bottom:18px"></div>
    <div class="card" style="margin-bottom:18px">
      <div class="card-head"><div><h3 id="repTrendTitle">花费趋势</h3><div class="cell-sub" style="margin-top:4px">按天查看账户投放变化</div></div><div class="spacer"></div>
        <select class="select" id="repMetricSel" style="width:112px" onchange="App.setRepMetric(this.value)"><option value="spend">花费</option><option value="imps">曝光</option><option value="clicks">点击</option><option value="ctr">CTR</option></select>
        <span class="badge gray rep-range-label">近 7 天</span>
      </div>
      <div class="card-pad"><div class="chart-box" style="height:260px"><canvas id="repChart"></canvas></div></div>
    </div>
    <div class="card"><div class="card-head report-analysis-head"><div><h3 id="repAnalysisTitle">计划表现</h3><div class="cell-sub" id="repAnalysisDesc" style="margin-top:4px">比较不同广告计划的投放规模与效果</div></div><div class="spacer"></div>
      <div class="report-analysis-controls"><label><span>分析对象</span><select class="select" id="repAnalysisFilter" onchange="App.setPlanReportFilter('analysis',this.value)"><option value="campaign">计划表现</option><option value="group">广告组表现</option><option value="creative">创意表现</option><option value="placement">广告位表现</option><option value="geo">地区表现</option></select></label><label><span>时间粒度</span><select class="select" id="repGrainFilter" onchange="App.setPlanReportFilter('grain',this.value)"><option value="period">整个查询周期</option><option value="day">按天</option><option value="week">按周</option></select></label><button class="btn btn-ghost report-export-btn" onclick="App.exportSimpleReport()">${svg(I.download)}导出</button></div></div>
      <div class="table-wrap" id="repBody"></div>
    </div>`;
  },
  setRepRange(btn,days){
    btn.parentNode.querySelectorAll('button').forEach(item=>item.classList.remove('active'));
    btn.classList.add('active');
    this.repDays=days;
    const range=this.repRangeMeta();this.repTableStart=range.start;this.repTableEnd=range.end;
    this.renderReportRange();
    this.syncPlanReportFilters();
    this.toast(`已切换至近 ${days} 天`);
  },
  repFactor(){ return ({7:1,14:1.96,30:4.25})[this.repDays||7]||1; },
  repRangeMeta(){
    const days=this.repDays||7;
    return {
      7:{start:'2026-06-24',end:'2026-06-30'},
      14:{start:'2026-06-17',end:'2026-06-30'},
      30:{start:'2026-06-01',end:'2026-06-30'}
    }[days];
  },
  repTableRange(){
    const fallback=this.repRangeMeta();
    return {start:this.repTableStart||fallback.start,end:this.repTableEnd||fallback.end};
  },
  repTableFactor(){
    const range=this.repTableRange(),start=new Date(range.start+'T00:00:00Z'),end=new Date(range.end+'T00:00:00Z');
    return Math.max(1,Math.round((end-start)/86400000)+1)/7;
  },
  repReportCampaigns(){
    const demos=[
      {id:'RPT-2001',name:'品牌开屏曝光 · 北美',status:'active',spend:1288.40,imps:920000,clicks:5520,geo:['🇺🇸 US','🇨🇦 CA'],placement:'开屏广告'},
      {id:'RPT-2002',name:'应用下载增长 · 东南亚',status:'active',spend:864.72,imps:1580000,clicks:11060,geo:['🇸🇬 SG','🇮🇩 ID','🇵🇭 PH'],placement:'信息流广告'},
      {id:'RPT-2003',name:'电商品牌横幅 · 欧洲',status:'paused',spend:742.36,imps:610000,clicks:3660,geo:['🇩🇪 DE','🇫🇷 FR','🇪🇸 ES'],placement:'横幅广告'},
      {id:'RPT-2004',name:'金融获客矩形广告 · 拉美',status:'ended',spend:596.18,imps:420000,clicks:2940,geo:['🇧🇷 BR','🇲🇽 MX'],placement:'矩形广告'},
      {id:'RPT-2005',name:'新品文字推广 · 亚太',status:'archived',spend:318.64,imps:275000,clicks:2200,geo:['🇯🇵 JP','🇰🇷 KR'],placement:'文字广告'}
    ];
    const actual=DB.campaigns.filter(c=>String(c.mode||'rtb').toLowerCase()!=='cpd'&&Number(c.spend)>0),ids=new Set(actual.map(c=>c.id));
    return actual.concat(demos.filter(c=>!ids.has(c.id)));
  },
  repCampaignRows(filtered=false){
    const factor=filtered?this.repTableFactor():this.repFactor();
    const rows=this.repReportCampaigns()
      .filter(c=>!filtered||!this.repPlanFilter||c.id===this.repPlanFilter)
      .filter(c=>!filtered||(this.repArchiveFilter==='archived'?c.status==='archived':this.repArchiveFilter==='current'?c.status!=='archived':true))
      .map(c=>({
      id:c.id,name:c.name,status:c.status,spend:Number(c.spend||0)*factor,imps:Math.round(Number(c.imps||0)*factor),clicks:Math.round(Number(c.clicks||0)*factor)
    })),sort=this.repSort||'imps',direction=this.repSortDirection||'desc';
    return rows.sort((a,b)=>{
      const value=row=>sort==='ctr'?(row.imps?row.clicks/row.imps:0):Number(row[sort]||0);
      return (value(a)-value(b))*(direction==='asc'?1:-1);
    });
  },
  repAnalysisMeta(){
    return {
      campaign:{title:'计划表现',column:'广告计划',desc:'比较不同广告计划的投放规模与效果'},
      group:{title:'广告组表现',column:'广告组',desc:'比较同一计划内不同定向与投放设置的效果'},
      creative:{title:'创意表现',column:'广告创意',desc:'比较不同广告创意的曝光与点击反馈'},
      placement:{title:'广告位表现',column:'广告位',desc:'查看不同广告位和流量范围的投放表现'},
      geo:{title:'地区表现',column:'地区',desc:'比较不同国家或地区的投放表现'}
    }[this.repAnalysis||'campaign'];
  },
  repScopedCampaigns(){
    return this.repReportCampaigns()
      .filter(c=>!this.repPlanFilter||c.id===this.repPlanFilter)
      .filter(c=>this.repArchiveFilter==='archived'?c.status==='archived':this.repArchiveFilter==='current'?c.status!=='archived':true);
  },
  repGroupStats(group,campaign){
    const ads=(DB.creatives||[]).filter(a=>a.camp===campaign.id&&(a.groupId===group.id||(!a.groupId&&a.group===group.name))),adImps=ads.reduce((sum,a)=>sum+Number(a.imps||0),0),adClicks=ads.reduce((sum,a)=>sum+Number(a.clicks||0),0);
    const campaignGroups=(DB.adGroups||[]).filter(g=>g.camp===campaign.id),share=campaignGroups.length?1/campaignGroups.length:1;
    return {imps:adImps||Number(campaign.imps||0)*share,clicks:adClicks||Number(campaign.clicks||0)*share,spend:Number(group.spend||0)||Number(campaign.spend||0)*share};
  },
  repBaseAnalysisRows(){
    const dimension=this.repAnalysis||'campaign',campaigns=this.repScopedCampaigns(),campaignIds=new Set(campaigns.map(c=>c.id)),groups=(DB.adGroups||[]).filter(g=>campaignIds.has(g.camp)),creatives=(DB.creatives||[]).filter(a=>campaignIds.has(a.camp));
    if(dimension==='campaign')return campaigns.map(c=>({id:c.id,name:c.name,sub:c.id,imps:Number(c.imps||0),clicks:Number(c.clicks||0),spend:Number(c.spend||0)}));
    if(dimension==='group')return groups.map(g=>{const c=campaigns.find(x=>x.id===g.camp),stats=this.repGroupStats(g,c);return {id:g.id,name:g.name,sub:`${g.id} · ${c.name}`,...stats};});
    if(dimension==='creative')return creatives.map(a=>{const c=campaigns.find(x=>x.id===a.camp),g=groups.find(x=>x.id===a.groupId),imps=Number(a.imps||0),clicks=Number(a.clicks||0),spend=Number(c.imps||0)?Number(c.spend||0)*imps/Number(c.imps):0;return {id:a.id,name:a.name,sub:`${a.id} · ${c.name}${g?' / '+g.name:''}`,imps,clicks,spend};});
    if(dimension==='placement'){
      const map={};
      campaigns.forEach(c=>{const scoped=groups.filter(g=>g.camp===c.id);if(!scoped.length){const name=c.placement||'全部兼容库存',row=map[name]||(map[name]={id:name,name,sub:'广告位 / 流量范围',imps:0,clicks:0,spend:0});row.imps+=Number(c.imps||0);row.clicks+=Number(c.clicks||0);row.spend+=Number(c.spend||0);return;}scoped.forEach(g=>{const name=g.inventory||c.placement||'全部兼容库存',stats=this.repGroupStats(g,c),row=map[name]||(map[name]={id:name,name,sub:'广告位 / 流量范围',imps:0,clicks:0,spend:0});row.imps+=stats.imps;row.clicks+=stats.clicks;row.spend+=stats.spend;});});
      return Object.values(map);
    }
    const map={};
    campaigns.forEach(c=>{const scoped=groups.filter(g=>g.camp===c.id);if(!scoped.length){const geos=(c.geo||[]).length?c.geo:['未知地区'];geos.forEach(name=>{const row=map[name]||(map[name]={id:name,name,sub:name==='未知地区'?'未能识别的地区':'国家 / 地区',imps:0,clicks:0,spend:0}),share=1/geos.length;row.imps+=Number(c.imps||0)*share;row.clicks+=Number(c.clicks||0)*share;row.spend+=Number(c.spend||0)*share;});return;}scoped.forEach(g=>{const stats=this.repGroupStats(g,c),geos=(g.regions||[]).length?g.regions:String(g.geo||'未知地区').split(/[、,，]/).map(x=>x.trim()).filter(Boolean);geos.forEach(name=>{const row=map[name]||(map[name]={id:name,name,sub:name==='未知地区'?'未能识别的地区':'国家 / 地区',imps:0,clicks:0,spend:0}),share=1/geos.length;row.imps+=stats.imps*share;row.clicks+=stats.clicks*share;row.spend+=stats.spend*share;});});});
    return Object.values(map);
  },
  repTimeBuckets(){
    const range=this.repTableRange(),grain=this.repGrain||'period';if(grain==='period')return [{start:range.start,end:range.end}];
    const buckets=[],endDate=new Date(range.end+'T00:00:00Z');let cursor=new Date(range.start+'T00:00:00Z'),format=d=>d.toISOString().slice(0,10);
    while(cursor<=endDate){const start=new Date(cursor),finish=new Date(cursor);if(grain==='week'){const mondayIndex=(start.getUTCDay()+6)%7;finish.setUTCDate(finish.getUTCDate()+Math.min(6-mondayIndex,Math.round((endDate-finish)/86400000)));}buckets.push({start:format(start),end:format(finish)});cursor=new Date(finish);cursor.setUTCDate(cursor.getUTCDate()+1);}
    return buckets;
  },
  repAnalysisRows(){
    const factor=this.repTableFactor(),buckets=this.repTimeBuckets(),sort=this.repSort||'imps',direction=this.repSortDirection||'desc';
    const rows=this.repBaseAnalysisRows().flatMap(row=>buckets.map(bucket=>({...row,start:bucket.start,end:bucket.end,imps:row.imps*factor/buckets.length,clicks:row.clicks*factor/buckets.length,spend:row.spend*factor/buckets.length})));
    return rows.sort((a,b)=>{const value=row=>sort==='ctr'?(row.imps?row.clicks/row.imps:0):Number(row[sort]||0);return (value(a)-value(b))*(direction==='asc'?1:-1);});
  },
  repTotals(){
    return this.repCampaignRows().reduce((sum,row)=>({spend:sum.spend+row.spend,imps:sum.imps+row.imps,clicks:sum.clicks+row.clicks}),{spend:0,imps:0,clicks:0});
  },
  repTrendData(metric='spend'){
    const days=this.repDays||7, labels=[], spend=[];
    const pattern=[.82,.94,.88,1.06,.97,1.12,1.08,.91,1.03,.96,1.16,1.04,.89,1.09,.99];
    const end=new Date('2026-06-30T00:00:00');
    const totals=this.repTotals(),base=metric==='imps'?totals.imps/days:metric==='clicks'?totals.clicks/days:metric==='ctr'?(totals.imps?totals.clicks/totals.imps*100:0):totals.spend/days;
    for(let i=days-1;i>=0;i--){
      const date=new Date(end); date.setDate(end.getDate()-i);
      labels.push(`${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`);
      const index=days-1-i;
      const precision=['spend','ctr'].includes(metric)?100:1;
      spend.push(Math.round(base*pattern[index%pattern.length]*precision)/precision);
    }
    return {labels,spend};
  },
  renderReportRange(){
    const days=this.repDays||7, meta=this.repRangeMeta(), totals=this.repTotals();
    const sub=document.querySelector('.page-head p');
    if(sub) sub.textContent=`${meta.start} 至 ${meta.end} · UTC`;
    document.querySelectorAll('.rep-range-label').forEach(el=>el.textContent=`近 ${days} 天`);
    const ctr=totals.imps?(totals.clicks/totals.imps*100).toFixed(2)+'%':'—';
    const kpis=[['总花费',fmtMoney(totals.spend)],['总曝光',fmtNum(totals.imps)],['总点击',fmtNum(totals.clicks)],['平均 CTR',ctr]];
    document.getElementById('repKpis').innerHTML=kpis.map(k=>`<div class="card kpi"><div class="kpi-label">${k[0]}（近${days}天）</div><div class="kpi-val" style="margin-top:6px">${k[1]}</div></div>`).join('');
    this.renderSimpleTrend();
    this.renderSimpleReportTable();
  },
  setRepMetric(metric){
    this.repMetric=['spend','imps','clicks','ctr'].includes(metric)?metric:'spend';
    this.renderSimpleTrend();
  },
  renderSimpleTrend(){
    const metric=this.repMetric||'spend',trend=this.repTrendData(metric),days=this.repDays||7,meta={spend:['花费趋势','花费',v=>'$'+v],imps:['曝光趋势','曝光',v=>fmtK(v)],clicks:['点击趋势','点击',v=>fmtK(v)],ctr:['CTR 趋势','CTR',v=>v+'%']}[metric];
    const title=document.getElementById('repTrendTitle');if(title)title.textContent=meta[0];
    this.mkChart('repChart','line',{labels:trend.labels,datasets:[{label:meta[1],data:trend.spend,borderColor:cssVar('--accent'),backgroundColor:'rgba(91,91,240,.1)',fill:true,tension:.4,borderWidth:2.5,pointRadius:days===30?2:3,pointBackgroundColor:cssVar('--accent')}]},{plugins:{legend:{display:false},tooltip:{displayColors:false,callbacks:{label:ctx=>metric==='ctr'?`CTR: ${Number(ctx.raw).toFixed(2)}%`:`${meta[1]}: ${metric==='spend'?fmtMoney(Number(ctx.raw)):fmtNum(Math.round(Number(ctx.raw)))}`}}},scales:{y:{beginAtZero:true,grid:{color:cssVar('--grid')},ticks:{callback:meta[2]}},x:{grid:{display:false},ticks:{maxTicksLimit:days===30?10:14}}}});
  },
  repStatusBadge(status){
    const map={active:['green','投放中'],paused:['amber','已暂停'],ended:['gray','已结束'],archived:['gray','已归档'],review:['blue','审核中']},item=map[status]||['gray','—'];
    return `<span class="badge ${item[0]}">${item[1]}</span>`;
  },
  reportCreativePreview(creative,asset){
    const esc=v=>this.accountEsc(v||''),preview=asset?.preview||creative.preview||creative.image;
    if(preview)return `<img src="${esc(preview)}" alt="${esc(creative.name)}素材预览">`;
    if(creative.fmt==='text'||creative.kind==='text')return `<div class="report-creative-text-preview"><span>${svg(I.text)}</span><b>${esc(creative.headline||creative.name)}</b><p>${esc(creative.description||'文字广告创意')}</p></div>`;
    const byCampaign={'C-1002':'automotive.jpg','C-1003':'gaming.jpg','C-1004':'shopping.jpg','C-1005':'gaming.jpg'},byFormat={splashimg:'automotive.jpg',reward:'gaming.jpg',native:'shopping.jpg',feed:'shopping.jpg',video:'brand.jpg',bbanner:'brand.jpg',rect:'shopping.jpg',micon:'brand.jpg'};
    const file=(asset?(asset.dim==='1080×1920'?'automotive.jpg':'shopping.jpg'):null)||byCampaign[creative.camp]||byFormat[creative.fmt]||'brand.jpg';
    return `<img src="assets/creative-images/${file}" alt="${esc(creative.name)}素材预览">`;
  },
  openReportCreativeDetail(id,start,end){
    const creative=(DB.creatives||[]).find(item=>item.id===id);if(!creative)return;
    const campaign=(DB.campaigns||[]).find(item=>item.id===creative.camp)||{},group=(DB.adGroups||[]).find(item=>item.id===creative.groupId)||{},asset=(DB.assetFiles||[]).find(item=>item.id===creative.assetId)||{},esc=v=>this.accountEsc(v??'—');
    const buckets=this.repTimeBuckets(),factor=this.repTableFactor()/Math.max(1,buckets.length),imps=Number(creative.imps||0)*factor,clicks=Number(creative.clicks||0)*factor,ctr=imps?clicks/imps*100:0;
    const formatName=({splashimg:'开屏',feed:'信息流',bbanner:'横幅',rect:'矩形',micon:'图标',text:'文字',pop:'弹出',push:'推送通知',ipp:'页内推送',native:'原生',video:'视频',reward:'激励视频',inter:'插屏'})[creative.fmt]||creative.fmt||'—';
    const status=campaign.status==='archived'?'archived':campaign.status==='ended'?'ended':creative.status,period=start===end?start:`${start} 至 ${end}`,updated=creative.updated||creative.created||'—';
    const sourceDetail=typeof CampaignApp!=='undefined'&&CampaignApp.creativeSourcePreviewHTML?CampaignApp.creativeSourcePreviewHTML(creative):'';
    this.modal(`<div class="modal-head"><div><h3>${esc(creative.name)}</h3><p>${esc(creative.id)} · 当前版本 V${esc(creative.version||1)}</p></div><div class="spacer"></div>${this.repStatusBadge(status)}<button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body report-creative-detail"><div class="report-creative-layout"><div class="report-creative-media"><div class="report-creative-visual">${this.reportCreativePreview(creative,asset)}</div><span>${esc(asset.name||creative.size||'当前素材')}</span></div><dl class="report-creative-info"><div class="wide"><dt>所属广告计划</dt><dd>${esc(campaign.name)}</dd></div><div><dt>所属广告组</dt><dd>${esc(group.name||creative.group)}</dd></div><div><dt>素材规格</dt><dd>${esc(creative.size||asset.dim)}</dd></div><div><dt>曝光</dt><dd>${fmtK(Math.round(imps))}</dd></div><div><dt>点击</dt><dd>${fmtNum(Math.round(clicks))}</dd></div><div><dt>CTR</dt><dd>${imps?ctr.toFixed(2)+'%':'—'}</dd></div><div><dt>广告形式</dt><dd>${esc(formatName)}</dd></div><div><dt>标题</dt><dd>${esc(creative.headline)}</dd></div><div class="wide"><dt>描述</dt><dd>${esc(creative.description)}</dd></div><div><dt>CTA文案</dt><dd>${esc(creative.cta)}</dd></div><div><dt>跳转类型</dt><dd>${esc(creative.jumpType||'外部跳转')}</dd></div><div class="wide"><dt>目标链接</dt><dd class="mono">${esc(creative.landing)}</dd></div></dl></div>${sourceDetail}<div class="report-creative-meta">所属计划ID：${esc(campaign.id)} · 广告组ID：${esc(group.id)} · 数据周期：${esc(period)} · 更新时间：${esc(updated)}</div></div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`,true);
  },
  sortSimpleReport(field){
    if(!['imps','clicks','ctr','spend'].includes(field))return;
    if(this.repSort===field)this.repSortDirection=this.repSortDirection==='desc'?'asc':'desc';
    else{this.repSort=field;this.repSortDirection='desc';}
    this.renderSimpleReportTable();
  },
  syncPlanReportFilters(){
    const range=this.repTableRange(),start=document.getElementById('repPlanStart'),end=document.getElementById('repPlanEnd'),plan=document.getElementById('repPlanFilter'),archive=document.getElementById('repArchiveFilter'),analysis=document.getElementById('repAnalysisFilter'),grain=document.getElementById('repGrainFilter');
    if(start)start.value=range.start;if(end)end.value=range.end;if(plan)plan.value=this.repPlanFilter||'';if(archive)archive.value=this.repArchiveFilter||'all';if(analysis)analysis.value=this.repAnalysis||'campaign';if(grain)grain.value=this.repGrain||'period';
  },
  setPlanReportFilter(type,value){
    if(type==='plan')this.repPlanFilter=value;
    else if(type==='archive')this.repArchiveFilter=['all','current','archived'].includes(value)?value:'all';
    else if(type==='analysis')this.repAnalysis=['campaign','group','creative','placement','geo'].includes(value)?value:'campaign';
    else if(type==='grain')this.repGrain=['period','day','week'].includes(value)?value:'period';
    this.renderSimpleReportTable();
  },
  applyPlanReportDates(){
    const start=document.getElementById('repPlanStart')?.value,end=document.getElementById('repPlanEnd')?.value;
    if(!start||!end){this.toast('请选择完整的开始和结束日期','warn');return;}
    if(start>end){this.toast('开始日期不能晚于结束日期','warn');return;}
    const days=Math.round((new Date(end+'T00:00:00Z')-new Date(start+'T00:00:00Z'))/86400000)+1;
    if(days>180){this.toast('单次查询范围最多为 180 天','warn');return;}
    this.repTableStart=start;this.repTableEnd=end;this.renderSimpleReportTable();this.toast('广告计划表现日期已更新');
  },
  renderSimpleReportTable(){
    const rows=this.repAnalysisRows(),meta=this.repAnalysisMeta(),sortBtn=(field,label)=>`<button class="link-btn" style="font:inherit;color:inherit" onclick="App.sortSimpleReport('${field}')">${label}${this.repSort===field?(this.repSortDirection==='asc'?' ↑':' ↓'):''}</button>`,html=rows.map(row=>{
      const ctr=row.imps?row.clicks/row.imps*100:0,cpc=row.clicks?row.spend/row.clicks:null,cpm=row.imps?row.spend/row.imps*1000:null;
      const objectName=(this.repAnalysis||'campaign')==='creative'?`<button class="report-drill-link" onclick="App.openReportCreativeDetail('${this.accountEsc(row.id)}','${row.start}','${row.end}')">${this.accountEsc(row.name)}</button>`:`<div class="cell-main">${this.accountEsc(row.name)}</div>`;
      return `<tr><td>${objectName}<div class="cell-sub">${this.accountEsc(row.sub||row.id)}</div></td><td class="num">${fmtNum(Math.round(row.imps))}</td><td class="num">${fmtNum(Math.round(row.clicks))}</td><td class="num">${row.imps?ctr.toFixed(2)+'%':'—'}</td><td class="num cell-main">${fmtMoney(row.spend)}</td><td class="num">${cpc===null?'—':fmtMoney(cpc)}</td><td class="num">${cpm===null?'—':fmtMoney(cpm)}</td></tr>`;
    }).join('');
    const title=document.getElementById('repAnalysisTitle'),desc=document.getElementById('repAnalysisDesc');if(title)title.textContent=meta.title;if(desc)desc.textContent=meta.desc;
    document.getElementById('repBody').innerHTML=`<table><thead><tr><th>${meta.column}</th><th class="num">${sortBtn('imps','曝光')}</th><th class="num">${sortBtn('clicks','点击')}</th><th class="num">${sortBtn('ctr','CTR')}</th><th class="num">${sortBtn('spend','花费（USD）')}</th><th class="num">平均CPC（USD）</th><th class="num">实际CPM（USD）</th></tr></thead><tbody>${html||'<tr><td colspan="7"><div class="empty">当前筛选范围暂无数据</div></td></tr>'}</tbody></table>`;
  },
  exportSimpleReport(){
    const rows=this.repAnalysisRows();if(!rows.length){this.toast('当前暂无可导出的数据','warn');return;}
    const range=this.repTableRange(),meta=this.repAnalysisMeta(),esc=v=>`"${String(v??'').replace(/"/g,'""')}"`,lines=[[meta.column,'对象范围','时间范围','曝光','点击','CTR','花费（USD）','平均CPC（USD）','实际CPM（USD）'].map(esc).join(',')];
    rows.forEach(row=>lines.push([row.name,row.sub||row.id,row.start===row.end?row.start:`${row.start} 至 ${row.end}`,Math.round(row.imps),Math.round(row.clicks),row.imps?(row.clicks/row.imps*100).toFixed(2)+'%':'—',row.spend.toFixed(2),row.clicks?(row.spend/row.clicks).toFixed(2):'—',row.imps?(row.spend/row.imps*1000).toFixed(2):'—'].map(esc).join(',')));
    const blob=new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=`Admarq-DSP-${meta.title}-${range.start}-${range.end}.csv`;link.click();setTimeout(()=>URL.revokeObjectURL(url),300);this.toast('数据报表已导出');
  },
  after_report(){
    this.repDays=7;
    this.repMetric='spend';
    this.repSort='imps';
    this.repSortDirection='desc';
    const range=this.repRangeMeta();this.repTableStart=range.start;this.repTableEnd=range.end;this.repPlanFilter='';this.repArchiveFilter='all';this.repAnalysis='campaign';this.repGrain='period';
    this.renderReportRange();
    this.syncPlanReportFilters();
  },

  /* ============ 财务账单 ============ */
  view_billing(){
    return `
    <div class="page-head"><div><h1>财务账单</h1><p>统一查看充值、退款流水及财务审核状态</p></div></div>
    <div class="grid cols-3" style="margin-bottom:18px">
      <div class="card kpi" style="background:linear-gradient(135deg,var(--accent),var(--accent-strong));color:#fff;border:none">
        <div class="kpi-label" style="color:rgba(255,255,255,.8)">账户余额</div>
        <div class="kpi-val" style="margin-top:6px">${fmtMoney(DB.balance)}</div>
        <div class="kpi-foot" style="color:rgba(255,255,255,.8)"><span>可用于投放的余额</span></div>
      </div>
      <div class="card kpi"><div class="kpi-label">本月消耗</div><div class="kpi-val" style="margin-top:6px">$6,120.60</div><div class="kpi-foot"><span>预算利用率 76%</span></div></div>
      <div class="card kpi"><div class="kpi-label">日均消耗</div><div class="kpi-val" style="margin-top:6px">$1,210.30</div><div class="kpi-foot"><span>预计可投 6 天</span></div></div>
    </div>
    <div class="card"><div class="card-head"><div><h3>资金流水</h3><div class="cell-sub" style="margin-top:4px">查看 Wire Transfer 充值与退款记录</div></div><div class="spacer"></div>
        <select class="select" id="billTypeFilter" style="width:112px;margin-right:8px" onchange="App.renderBilling()">
          <option value="">全部类型</option><option value="recharge">充值</option><option value="refund">退款</option>
        </select>
        <select class="select" id="billStatusFilter" style="width:120px;margin-right:8px" onchange="App.renderBilling()">
          <option value="">全部状态</option>
          <option value="pending">处理中</option>
          <option value="approved">已完成</option>
          <option value="rejected">已驳回</option>
        </select>
        <input class="input" id="billSearch" style="width:160px" placeholder="搜索流水 ID" oninput="App.renderBilling()">
      </div>
      <div class="table-wrap"><table><thead><tr><th>流水 ID</th><th>流水类型</th><th>资金方式</th><th class="num">金额 <span class="billing-tip-icon" tabindex="0" aria-label="金额说明" data-floating-tip="充值金额包含赠送金额。">&#9432;</span></th><th>时间</th><th>状态</th><th class="act">操作</th></tr></thead>
        <tbody id="billBody"></tbody>
      </table></div>
    </div>`;
  },
  after_billing(){ this.renderBilling(); },
  renderBilling(){
    this.syncOpsRefunds();
    const typeEl = document.getElementById('billTypeFilter');
    const stEl = document.getElementById('billStatusFilter');
    const srEl = document.getElementById('billSearch');
    const typeF = typeEl ? typeEl.value : '';
    const stF = stEl ? stEl.value : '';
    const kw = srEl ? srEl.value.trim().toLowerCase() : '';
    const normStatus=s=>['approved','completed'].includes(s)?'approved':['pending','pending_review'].includes(s)?'pending':'rejected';
    const badge=s=>normStatus(s)==='approved'?'<span class="badge green">已完成</span>':normStatus(s)==='pending'?'<span class="badge amber">处理中</span>':'<span class="badge red">已驳回</span>';
    const rechargeRows=this.v1ManualRechargeRows().map(r=>({kind:'recharge',id:r.id,date:r.date,amount:Number(r.amount)||0,status:r.status,method:'手动充值',raw:r}));
    const refundRows=[];
    const rows=[...rechargeRows,...refundRows].filter(r=>!typeF||r.kind===typeF).filter(r=>!stF||normStatus(r.status)===stF).filter(r=>!kw||String(r.id).toLowerCase().includes(kw)).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).map(row=>{
      if(row.kind==='refund')return `<tr><td class="mono cell-main">${row.id}</td><td><span class="badge amber">退款</span></td><td><div class="cell-main">${row.method}</div></td><td class="num cell-main" style="color:var(--negative)">-${fmtMoney(row.amount)}</td><td class="mono cell-sub">${row.date||'—'}</td><td>${badge(row.status)}</td><td class="act"><button class="btn btn-subtle btn-sm" onclick="App.viewRefundBill('${row.id}')">${svg(I.eye)}详情</button></td></tr>`;
      if(row.raw.paymentMethod==='manual'){const r=row.raw,total=Number(r.amount||0)+Number(r.bonusAmount||0);return `<tr><td class="mono cell-main">${this.accountEsc(r.id)}</td><td><span class="badge blue">充值</span></td><td><div class="cell-main">手动充值</div></td><td class="num cell-main" style="color:var(--positive)">+${fmtMoney(total)}</td><td class="mono cell-sub">${this.accountEsc(r.date||'—')}</td><td>${badge(r.status)}</td><td class="act"><div class="t-actions"><button class="btn btn-subtle btn-sm" onclick="App.viewManualRecharge('${this.accountEsc(r.id)}')">${svg(I.eye)}详情</button></div></td></tr>`;}
      const r=row.raw,totalAmount=Number(r.creditedAmount??(Number((r.baseAmount??r.amount)||0)+Number(r.bonusAmount||0))),primary=`<button class="btn btn-subtle btn-sm" onclick="App.downloadBillingDoc('${r.id}','order')">${svg(I.download)}付款单</button>${!r.shot&&r.status!=='rejected'?`<button class="btn btn-primary btn-sm" onclick="App.uploadShot('${r.id}')">${svg(I.upload)}上传付款证明</button>`:''}`;return `<tr><td class="mono cell-main">${r.id}</td><td><span class="badge blue">充值</span></td><td><div class="cell-main">Wire Transfer</div></td><td class="num cell-main" style="color:var(--positive)">+${fmtMoney(totalAmount)}</td><td class="mono cell-sub">${r.date}</td><td>${badge(r.status)}</td><td class="act"><div class="t-actions"><button class="btn btn-subtle btn-sm" onclick="App.viewShot('${r.id}')">${svg(I.eye)}详情</button>${primary}</div></td></tr>`;
    }).join('')||`<tr><td colspan="7"><div class="empty">暂无匹配记录</div></td></tr>`;
    document.getElementById('billBody').innerHTML = rows;
  },
  viewRefundBill(id){
    const r=(DB.refunds||[]).find(x=>x.id===id);if(!r)return;const esc=v=>this.accountEsc(v||'—'),status=['completed','approved'].includes(r.status)?['green','已完成']:['pending','pending_review'].includes(r.status)?['amber','处理中']:['red','已驳回'];
    this.modal(`<div class="modal-head"><div><h3>退款流水详情</h3><p>${esc(r.id)}</p></div><div class="spacer"></div><span class="badge ${status[0]}">${status[1]}</span><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="form-section-title">退款信息</div><div class="kv-row"><span class="kv-k">流水 ID</span><span class="kv-v mono">${esc(r.id)}</span></div><div class="kv-row"><span class="kv-k">退款金额</span><span class="kv-v" style="font-weight:700;color:var(--negative)">-${fmtMoney(r.amount)} ${esc(r.currency||'USD')}</span></div><div class="kv-row"><span class="kv-k">退款方式</span><span class="kv-v">Wire Transfer</span></div><div class="kv-row"><span class="kv-k">退款原因</span><span class="kv-v">${esc(r.reason)}</span></div><div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v mono">${esc(r.date)}</span></div><div class="kv-row"><span class="kv-k">当前状态</span><span class="kv-v"><span class="badge ${status[0]}">${status[1]}</span></span></div><div class="form-section-title" style="margin-top:18px">收款账户</div><div class="kv-row"><span class="kv-k">收款方名称</span><span class="kv-v">${esc(r.accountName)}</span></div><div class="kv-row"><span class="kv-k">银行名称</span><span class="kv-v">${esc(r.bankName)}</span></div><div class="kv-row"><span class="kv-k">收款国家 / 地区</span><span class="kv-v">${esc(r.bankCountry)}</span></div><div class="kv-row"><span class="kv-k">银行地址</span><span class="kv-v">${esc(r.bankAddress)}</span></div><div class="kv-row"><span class="kv-k">IBAN / 账户号码</span><span class="kv-v mono">${esc(r.iban)}</span></div><div class="kv-row"><span class="kv-k">SWIFT / BIC</span><span class="kv-v mono">${esc(r.swift)}</span></div><div class="form-section-title" style="margin-top:18px">审核结果</div><div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v mono">${esc(r.reviewTime)}</span></div><div class="kv-row"><span class="kv-k">审核意见</span><span class="kv-v">${esc(r.reviewOpinion||'等待平台财务审核')}</span></div>${r.bankReference?`<div class="kv-row"><span class="kv-k">银行参考号</span><span class="kv-v mono">${esc(r.bankReference)}</span></div>`:''}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button></div>`,true);
  },
  downloadBillingDoc(id,type){
    const r=DB.recharges.find(x=>x.id===id); if(!r) return;
    if(type==='order') return this.downloadWirePaymentPdf(r);
    const title=type==='order'?'银行电汇付款单':'充值商业发票';
    const html=`<!doctype html><meta charset="utf-8"><title>${title} ${r.id}</title><style>body{font-family:Arial,"PingFang SC",sans-serif;color:#172033;max-width:760px;margin:48px auto;padding:0 24px}header{border-bottom:3px solid #5b5bf0;padding-bottom:22px;margin-bottom:30px}h1{margin:0 0 8px}small{color:#738096}.row{display:flex;justify-content:space-between;border-bottom:1px solid #e5e9f0;padding:14px 0}.total{font-size:24px;font-weight:800;color:#5b5bf0}.note{margin-top:30px;padding:16px;background:#f5f6ff;border-radius:10px;color:#616b7a;line-height:1.7}</style><header><h1>${title}</h1><small>54Ads DSP · 原型演示文件</small></header><div class="row"><span>流水 ID</span><b>${r.id}</b></div><div class="row"><span>付款方式</span><b>${r.method||'—'} ${r.network||''}</b></div><div class="row"><span>生成时间</span><b>${r.date}</b></div><div class="row"><span>金额</span><b class="total">${fmtMoney(r.amount)}</b></div>${type==='order'?'<div class="row"><span>收款银行</span><b>Bank of Cyprus</b></div><div class="row"><span>IBAN</span><b>CY17 0020 0195 0000 0001 2345 67</b></div><div class="row"><span>SWIFT / BIC</span><b>BCYPCY2N</b></div>':''}<div class="note">该文件仅用于产品原型演示，不可用于真实付款或税务申报。</div>`;
    const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
    const a=document.createElement('a'); a.href=url; a.download=`${r.id}-${type==='order'?'付款单':'发票'}.html`; a.click(); setTimeout(()=>URL.revokeObjectURL(url),500); this.toast(`${title}已下载`);
  },
  downloadWirePaymentPdf(r){
    if(!window.jspdf?.jsPDF){this.toast('PDF 组件加载失败，请刷新页面后重试','info');return;}
    const A=DB.profile.account||{},bank=r.bankSnapshot||this.depositChannel('wire')||{}, canvas=document.createElement('canvas'); canvas.width=1240; canvas.height=1754;
    const g=canvas.getContext('2d'), font='Arial,"PingFang SC","Microsoft YaHei",sans-serif';
    const txt=(s,x,y,size=22,bold=false,color='#172033',align='left')=>{g.fillStyle=color;g.font=`${bold?'700 ':'400 '}${size}px ${font}`;g.textAlign=align;g.fillText(String(s),x,y);};
    const line=y=>{g.strokeStyle='#e3e7ee';g.lineWidth=2;g.beginPath();g.moveTo(80,y);g.lineTo(1160,y);g.stroke();};
    const row=(label,value,y,em=false)=>{txt(label,105,y,19,false,'#758093');txt(value,1135,y,em?27:20,em,'#172033','right');line(y+25);};
    g.fillStyle='#fff';g.fillRect(0,0,1240,1754);g.fillStyle='#252b48';g.fillRect(0,0,1240,190);
    txt('54Ads',80,82,46,true,'#fff');txt('DSP ADVERTISER PLATFORM',80,130,19,false,'#d9dcf8');txt('WIRE TRANSFER PAYMENT ORDER',1160,92,20,true,'#fff','right');txt('电汇付款单',1160,132,22,false,'#d9dcf8','right');
    txt('电汇付款单',80,270,43,true);txt('PAYMENT ORDER',80,307,18,true,'#5b5bf0');
    txt('付款单编号',780,250,17,false,'#758093');txt(r.id,1160,250,22,true,'#172033','right');txt('生成日期',780,292,17,false,'#758093');txt(r.date,1160,292,19,false,'#172033','right');txt('付款状态',780,334,17,false,'#758093');txt('待付款',1160,334,19,true,'#b7791f','right');line(375);
    g.fillStyle='#f6f7fb';g.fillRect(80,420,520,220);g.fillRect(640,420,520,220);
    txt('服务提供方 / BENEFICIARY',110,462,17,true,'#5b5bf0');txt(bank.accountName||'54Ads Cyprus Ltd',110,508,25,true);txt('Digital Advertising Services',110,544,18,false,'#667085');txt('Makariou III Avenue 12',110,580,18,false,'#667085');txt('3105 Limassol, Cyprus',110,612,18,false,'#667085');
    txt('付款方 / BILL TO',670,462,17,true,'#5b5bf0');txt(A.companyName||`${A.firstName||'Victor'} ${A.lastName||'Wang'}`,670,508,25,true);txt(`账户编号：ADV-70285`,670,544,18,false,'#667085');txt(`税务识别号：${A.taxId||'CY12345678X'}`,670,580,18,false,'#667085');txt(`${A.buildingNo||'12'} ${A.street||'Makariou III Avenue'}, ${A.city||'Limassol'} ${A.postalCode||'3105'}`,670,612,17,false,'#667085');
    txt('服务及金额明细',80,710,28,true);g.fillStyle='#eff1f7';g.fillRect(80,745,1080,52);txt('项目说明',105,779,17,true);txt('数量',770,779,17,true,'#172033','center');txt('币种',900,779,17,true,'#172033','center');txt('金额',1135,779,17,true,'#172033','right');
    txt('广告账户预充值 / Digital advertising account funding',105,850,20);txt('1',770,850,19,false,'#172033','center');txt('USD',900,850,19,false,'#172033','center');txt(fmtMoney(r.amount),1135,850,20,true,'#172033','right');line(882);
    txt('小计',880,928,18,false,'#667085');txt(fmtMoney(r.amount),1135,928,19,true,'#172033','right');txt('VAT / 增值税',880,968,18,false,'#667085');txt('$0.00',1135,968,19,false,'#172033','right');line(990);txt('应付总额',880,1035,22,true);txt(`${fmtMoney(r.amount)} USD`,1135,1035,27,true,'#5b5bf0','right');
    txt('银行收款信息',80,1110,28,true);g.fillStyle='#f6f7fb';g.fillRect(80,1142,1080,250);txt('收款银行',110,1185,17,false,'#758093');txt(bank.bankName||'Bank of Cyprus Public Company Ltd',400,1185,19,true);txt('收款人名称',110,1230,17,false,'#758093');txt(bank.accountName||'54Ads Cyprus Ltd',400,1230,19,true);txt('IBAN',110,1275,17,false,'#758093');txt(bank.iban||'CY17 0020 0195 0000 0001 2345 67',400,1275,20,true);txt('SWIFT / BIC',110,1320,17,false,'#758093');txt(bank.swift||'BCYPCY2N',400,1320,20,true);txt('付款参考号',110,1365,17,false,'#758093');txt(r.id,400,1365,21,true,'#b7791f');
    g.fillStyle='#f4f3ff';g.fillRect(80,1430,1080,145);txt('汇款操作说明',110,1472,20,true,'#5146c8');txt('1. 请汇出与“应付总额”完全一致的金额，并由付款方承担银行手续费。',110,1510,17,false,'#566074');txt('2. 汇款附言必须填写付款参考号；完成后请在财务账单上传付款证明。',110,1544,17,false,'#566074');
    txt('付款单有效期：自生成之日起 7 个自然日。到账时间通常为 5–7 个工作日。',80,1625,17,false,'#667085');txt('本文件为原型演示付款单，不构成发票、收据或付款成功证明，不可用于真实付款及税务申报。',80,1660,16,false,'#98a0ae');txt('第 1 页 / 共 1 页',1160,1695,16,false,'#98a0ae','right');
    const {jsPDF}=window.jspdf, pdf=new jsPDF({unit:'px',format:[canvas.width,canvas.height]});pdf.addImage(canvas.toDataURL('image/jpeg',.94),'JPEG',0,0,canvas.width,canvas.height);pdf.save(`${r.id}-电汇付款单.pdf`);this.toast('PDF 付款单已下载');
  },
  uploadShot(id){
    const r = DB.recharges.find(x=>x.id===id); if(!r) return;
    this.pendingBillShot=null;
    this.modal(`
      <div class="modal-head"><div><h3>上传付款截图</h3><p>${r.id} · ${fmtMoney(r.amount)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <input type="file" id="billShotFile" accept="image/jpeg,image/png" style="display:none" onchange="App.previewBillingShot(this)">
        <div class="upload-drop" id="billShotDrop" onclick="document.getElementById('billShotFile').click()"><span class="up-ico">${svg(I.upload)}</span><div><b>点击选择付款截图</b><div class="cell-sub">支持 JPG / PNG，单文件 ≤ 10 MB</div></div></div>
        <div id="billShotPreview" aria-live="polite" style="display:none"></div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.confirmShot('${r.id}')">${svg(I.check)}确认上传</button></div>`);
  },
  previewBillingShot(input){
    const file=input.files?.[0]; if(!file) return;
    if(!/^image\/(jpeg|png)$/.test(file.type)){ this.toast('仅支持 JPG / PNG 图片','info'); input.value=''; return; }
    if(file.size>10*1024*1024){ this.toast('截图大小不能超过 10 MB','info'); input.value=''; return; }
    const box=document.getElementById('billShotPreview');
    const reader=new FileReader();
    reader.onload=()=>{
      if(!box?.isConnected || document.getElementById('billShotFile')!==input) return;
      this.pendingBillShot={name:file.name,data:reader.result};
      document.getElementById('billShotDrop').style.display='none';
      box.style.display='block';
      box.innerHTML=`<div class="card" style="overflow:hidden;margin:0"><div style="padding:16px;background:var(--surface-2)"><img src="${reader.result}" alt="付款截图" style="display:block;width:100%;max-height:280px;object-fit:contain;border-radius:8px"></div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:16px"><div style="flex:1;min-width:0"><div class="cell-main" style="overflow-wrap:anywhere">${this.accountEsc(file.name)}</div><div class="cell-sub" style="margin-top:4px">已选择 · ${file.size<1024*1024?Math.max(1,Math.round(file.size/1024))+' KB':(file.size/1024/1024).toFixed(1)+' MB'} · 确认后提交审核</div></div><button type="button" class="btn btn-subtle btn-sm" onclick="document.getElementById('billShotFile').click()" style="flex-shrink:0">${svg(I.upload)}重新上传</button></div></div>`;
      input.value='';
    };
    reader.onerror=()=>{ if(input.isConnected){input.value='';this.toast('图片读取失败，请重新选择','info');} };
    reader.readAsDataURL(file);
  },
  confirmShot(id){
    const r = DB.recharges.find(x=>x.id===id); if(!r) return;
    if(!this.pendingBillShot){ this.toast('请先选择付款截图','info'); return; }
    try{const latest=JSON.parse(localStorage.getItem('ht-dsp')||'null')?.recharges?.find(x=>x.id===id);if(latest?.status==='approved'||latest?.balanceCredited){this.toast('该账单已完成审核，无需再次上传','info');return;}}catch(e){}
    if(r.status==='approved'||r.balanceCredited)return;
    r.submissionId=crypto.randomUUID();
    r.shot = this.pendingBillShot.name;
    r.shotData = this.pendingBillShot.data;
    const wasRejected=r.status==='rejected';
    r.status='pending';
    r.reviewOpinion=wasRejected?'付款凭证已重新提交，等待平台审核':'付款凭证已提交，等待平台审核';
    r.reviewTime='—';
    this.pendingBillShot=null;
    this.save(); this.closeModal(); this.go('billing'); this.toast('付款截图已上传');
  },
  viewShot(id){
    const r = DB.recharges.find(x=>x.id===id); if(!r) return;
    const statusMap={pending:['amber','待审核'],approved:['green','已通过'],rejected:['red','已驳回'],cancelled:['gray','已取消']};
    const status=statusMap[r.status]||['gray',r.status||'—'];
    const esc=v=>this.accountEsc(v||'—');
    const shotLink=r.shot
      ? `<button class="btn btn-subtle" style="width:100%;justify-content:flex-start;padding:12px 14px" onclick="App.previewBillShot('${r.id}')"><span style="width:22px;height:22px">${svg(I.image)}</span><span style="flex:1;text-align:left">${esc(r.shot)}</span>${svg(I.eye)}</button>`
      : `<div style="padding:16px;border-radius:12px;background:var(--surface-2);border:1px dashed var(--border-strong);color:var(--text-3);text-align:center">暂无付款截图</div>`;
    this.modal(`
      <div class="modal-head"><div><h3>财务账单详情</h3><p>${esc(r.id)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <div class="card" style="box-shadow:none"><div class="card-pad">
          <div class="kv-row"><span class="kv-k">流水 ID</span><span class="kv-v mono">${esc(r.id)}</span></div>
          <div class="kv-row"><span class="kv-k">提交时间</span><span class="kv-v">${esc(r.date)}</span></div>
          <div class="kv-row"><span class="kv-k">充值金额</span><span class="kv-v" style="font-weight:700">${fmtMoney(r.amount)}</span></div>
          <div class="kv-row"><span class="kv-k">赠送金额</span><span class="kv-v">${fmtMoney(r.bonusAmount||0)}</span></div>
          <div class="kv-row"><span class="kv-k">支付方式</span><span class="kv-v">${esc(r.method||'USDT')}</span></div>
          <div class="kv-row"><span class="kv-k">支付网络</span><span class="kv-v">${esc(r.network||'TRC20')}</span></div>
          <div class="kv-row"><span class="kv-k">订单状态</span><span class="kv-v"><span class="badge ${status[0]}">${status[1]}</span></span></div>
          <div class="kv-row"><span class="kv-k">审核时间</span><span class="kv-v">${esc(r.reviewTime)}</span></div>
        </div></div>
        <div class="form-section-title" style="margin-top:18px">付款截图</div>
        ${shotLink}
        <div class="form-section-title" style="margin-top:18px">审核意见</div>
        <div style="padding:14px 16px;border:1px solid var(--border);border-radius:12px;background:var(--surface-2);line-height:1.7">${esc(r.reviewOpinion||'等待平台审核，暂无审核意见')}</div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button><div class="spacer"></div>${r.status==='rejected'?`<button class="btn btn-primary" onclick="App.uploadShot('${r.id}')">${svg(I.upload)}重新上传截图</button>`:''}</div>`,true);
  },
  previewBillShot(id){
    const r=DB.recharges.find(x=>x.id===id); if(!r||!r.shot) return;
    const esc=v=>this.accountEsc(v||'—');
    const preview=r.shotData
      ? `<img src="${r.shotData}" alt="${esc(r.shot)}" style="display:block;width:100%;max-height:520px;object-fit:contain;border-radius:12px;background:var(--surface-2)">`
      : `<div style="height:380px;border-radius:12px;background:linear-gradient(145deg,#f8fafc,#e9eef5);border:1px solid var(--border);display:grid;place-items:center;color:var(--text-3)"><div style="text-align:center"><div style="width:64px;height:64px;margin:0 auto">${svg(I.image,1.4)}</div><div style="margin-top:12px;font-weight:600">${esc(r.shot)}</div><div class="cell-sub">付款截图预览</div></div></div>`;
    this.modal(`
      <div class="modal-head"><div><h3>付款截图预览</h3><p>${esc(r.shot)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.viewShot('${r.id}')">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">${preview}</div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="App.viewShot('${r.id}')">返回账单详情</button></div>`,true);
  },
  openDeposit(){
    const methods=this.enabledDepositMethods();
    if(!methods.length){this.toast('当前暂无可用充值方式，请联系平台运营人员','info');return;}
    if(!this.depositMethod||!methods.includes(this.depositMethod))this.depositMethod=methods[0];
    this.go('deposit');
  },
  opsPaymentChannels(){try{return JSON.parse(localStorage.getItem('ht-admin')||'null')?.paymentChannels||null;}catch(e){return null;}},
  enabledDepositMethods(){const c=this.opsPaymentChannels();return !c||c.wire?.enabled===true?['wire']:[];},
  depositChannel(method){const c=this.opsPaymentChannels(),key=method==='crypto'?'inxy':method;return c?.[key]||null;},
  
  
  
  
  
  
  wireMoney(value,currency=this.depositChannel('wire')?.currency||'USD'){return new Intl.NumberFormat('en-US',{style:'currency',currency}).format(value);},
  view_deposit(){
    if(!this.enabledDepositMethods().length)return `<div class="page-head"><div><h1>账户充值</h1><p>通过银行电汇为广告账户充值</p></div></div><div class="card card-pad"><div class="empty"><b>银行电汇暂未开放</b><p>请联系平台运营人员确认收款渠道。</p><button class="btn btn-ghost" onclick="App.go('billing')">返回财务账单</button></div></div>`;
    this.depositMethod='wire';
    const channel=this.depositChannel('wire')||{},min=Number(channel.minAmount)||100,amount=Math.max(1000,min),arrival=this.accountEsc(channel.arrival||'5–7 个工作日'),account=DB.profile.account||{},esc=this.accountEsc;
    const payer=account.companyName||[account.firstName,account.lastName].filter(Boolean).join(' ')||'—';
    const currency=channel.currency||'USD';
    return `<section class="wire-workspace" aria-label="银行电汇充值">
      <button class="wire-back" onclick="App.go('billing')">← 返回财务账单</button>
      <div class="page-head wire-page-head"><div><div class="wire-title"><h1>账户充值</h1><span class="wire-pill">银行电汇</span></div><p>生成付款单，按照收款信息汇款并上传付款凭证。</p></div></div>
      <ol class="wire-steps" aria-label="电汇充值流程"><li class="current"><span>01</span><div><b>填写充值信息</b><small>确认金额与付款主体</small></div></li><li><span>02</span><div><b>按付款单汇款</b><small>填写订单号作为付款附言</small></div></li><li><span>03</span><div><b>上传付款凭证</b><small>到账核验后计入余额</small></div></li></ol>
      <div class="wire-layout"><div class="wire-main">
        <div class="card wire-card"><div class="wire-card-head"><div class="wire-section-icon">${svg(I.wallet)}</div><div><h2>充值金额</h2><p>通过银行电汇向广告账户充值</p></div></div><div class="wire-card-body">
          <div class="wire-amount-fields"><div class="field"><label for="depCurrency">汇款币种</label><input class="input" id="depCurrency" value="${esc(currency)}" readonly></div><div class="field"><label for="depAmt">充值金额 <span class="req">*</span></label><input class="input wire-amount" id="depAmt" value="${amount}" inputmode="decimal" aria-describedby="wireAmountHint" oninput="App.syncDepositAmount(this.value)"><div class="hint" id="wireAmountHint">最低充值 ${this.wireMoney(min)}</div></div></div>
          <div class="chips wire-amount-options" aria-label="常用充值金额">${[100,250,500,1000,5000].filter(v=>v>=min).map(v=>`<button class="choice ${v===amount?'sel':''}" aria-pressed="${v===amount}" onclick="App.pickAmt(this,${v})">${this.wireMoney(v)}</button>`).join('')}</div>
          <div class="wire-info">${svg(I.report)}<p>付款单将包含收款银行、账户、SWIFT/BIC 及付款参考号。请以付款单上的信息办理汇款。</p></div>
        </div></div>
        <div class="card wire-card"><div class="wire-card-head"><div><h2>付款方信息</h2><p>已从账户资料带入，用于生成电汇付款单</p></div><span class="wire-subtle-pill">账户资料</span></div><dl class="wire-billing" id="billingPreview"><div><dt>付款方</dt><dd>${esc(payer)}</dd></div><div><dt>税务识别号</dt><dd>${esc(account.taxId||'—')}</dd></div><div><dt>账单地址</dt><dd>${esc([account.buildingNo,account.street,account.city,account.postalCode].filter(Boolean).join(' ')||'—')}</dd></div><div><dt>国家 / 地区</dt><dd>${esc(account.country||'—')}</dd></div></dl></div>
      </div><aside class="wire-side"><div class="card wire-summary"><div class="wire-balance"><span>当前账户余额</span><b>${fmtMoney(DB.balance)}</b></div><div class="wire-summary-body"><span class="wire-label">本次汇款金额</span><div id="depSummaryAmount" class="wire-total" aria-live="polite">${this.wireMoney(amount)}</div><dl class="wire-summary-lines"><div><dt>付款方式</dt><dd>银行电汇</dd></div><div><dt>汇款币种</dt><dd>${esc(currency)}</dd></div><div><dt>预计到账</dt><dd>${arrival}</dd></div></dl><button class="btn btn-primary wire-submit" onclick="App.doDeposit()">生成电汇付款单 ${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button><p class="wire-submit-hint">生成付款单后，请完成汇款并上传凭证。</p></div></div><div class="wire-reminder"><b>汇款提示</b><p>请在汇款附言中填写付款单编号，便于核对。银行手续费由付款方承担，以实际收款金额为准。</p></div></aside></div>
    </section>`;
  },
  // 生成占位二维码（确定性图案）
  
  pickAmt(btn,value){
    btn.closest('.chips')?.querySelectorAll('.choice').forEach(x=>x.classList.remove('sel'));
    btn.classList.add('sel');
    const input=document.getElementById('depAmt'); if(input) input.value=value;
    this.syncDepositAmount(value);
  },
  syncDepositAmount(value){const amount=Number(value),summary=document.getElementById('depSummaryAmount');if(summary)summary.textContent=this.wireMoney(Number.isFinite(amount)&&amount>=0?amount:0);document.querySelectorAll('.wire-amount-options .choice').forEach(btn=>{const selected=btn.textContent===this.wireMoney(amount);btn.classList.toggle('sel',selected);btn.setAttribute('aria-pressed',String(selected));});},
  
  
  
  
  
  view_depositResult(){
    const r=this.depositResult||{title:'付款信息已提交',text:'请在财务账单中查看处理状态。',processing:true};
    return `<div class="deposit-checkout"><div class="card card-pad" style="padding:48px;text-align:center"><div class="deposit-status-icon">${svg(r.processing?'<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>':I.check)}</div><h2 style="margin:0">${r.title}</h2><p class="muted" style="max-width:520px;margin:12px auto 0;line-height:1.8">${r.text}</p><div class="flex" style="justify-content:center;gap:10px;margin-top:26px"><button class="btn btn-subtle" onclick="App.go('billing')">查看财务账单</button><button class="btn btn-primary" onclick="App.openDeposit()">继续充值</button></div></div></div>`;
  },
  
  
  
  doDeposit(){
    if(!this.enabledDepositMethods().includes('wire')){this.toast('银行电汇当前未启用','info');return;}
    const raw=document.getElementById('depAmt')?.value.trim()||'',v=Number(raw),wire=this.depositChannel('wire')||{},min=Number(wire.minAmount)||100;
    if(!/^\d+(?:\.\d{1,2})?$/.test(raw)||!Number.isFinite(v)||v<min){this.toast('请输入有效充值金额，最低 '+this.wireMoney(min)+'，最多两位小数','info');return;}
    this.depositMethod='wire';
    const id='RC-'+Date.now(),bankSnapshot={accountName:wire.accountName||'54Ads Cyprus Ltd',bankName:wire.bankName||'Bank of Cyprus Public Company Ltd',bankAddress:wire.bankAddress||'',iban:wire.iban||'CY17 0020 0195 0000 0001 2345 67',swift:wire.swift||'BCYPCY2N',bankCountry:wire.bankCountry||'Cyprus',currency:wire.currency||'USD',referenceRule:wire.referenceRule||'请填写充值订单号作为付款附言'};
    DB.recharges.unshift({id,date:new Date().toLocaleString('sv-SE').slice(0,16),amount:v,currency:bankSnapshot.currency,method:'Wire Transfer',network:'SWIFT',status:'pending',shot:'',bankSnapshot,reviewOpinion:'电汇付款单已生成，请完成汇款并上传付款凭证',reviewTime:'—'});
    this.save();this.depositResult={processing:true,title:'电汇付款单已生成',text:'付款单 '+id+' 已生成。请在财务账单中下载付款单，按收款信息汇款并上传付款凭证；到账与核验通常需要 '+(wire.arrival||'5–7 个工作日')+'。'};this.go('depositResult');
  },

  /* ============ 设置 ============ */
  companyVerificationOnly(){
    const A=DB.profile.account=DB.profile.account||{};
    if(A.verificationType==='individual'){
      A.previousIndividualVerification={status:A.verificationStatus,verified:A.identityVerified,reason:A.verificationReviewReason};
      A.identityVerified=false;A.verificationStatus='unverified';A.verificationReviewReason='请补充公司资料并提交公司认证';
    }
    A.type='company';A.verificationType='company';this.verificationType='company';
  },
  view_verification(){
    if(!DB.profile.account?.identityVerified)this.companyVerificationOnly();
    const A=DB.profile.account;if(A.identityVerified)this.ensureAccessAgreementEmail(A);
    const hasSubmitted=!!A.verificationSubmittedAt||['review','rejected','verified'].includes(A.verificationStatus),maxStep=hasSubmitted||A.identityVerified?4:3,step=Math.min(this.verificationStep||1,maxStep);
    this.verificationStep=step;
    const status=A.identityVerified?['green','已认证']:A.verificationStatus==='review'?['amber','审核中']:A.verificationStatus==='rejected'?['red','已驳回']:['gray','待认证'];
    const stepNames=hasSubmitted||A.identityVerified?['公司基本信息','认证材料','审核状态','签署接入协议']:['公司基本信息','认证材料','提交审核'];
    const steps=stepNames.map((name,i)=>{const n=i+1,done=A.identityVerified?(n<4||A.accessAgreement?.status==='signed'):hasSubmitted?n<4:n<step,waiting=n===4&&!A.identityVerified;return `<li class="${n===step?'active ':''}${done?'done ':''}${waiting?'waiting':''}"><button type="button" class="company-view-step" onclick="App.setVerificationStep(${n})" ${n===step?'aria-current="step"':''}><span>${done&&n!==step?'✓':n}</span>${name}</button></li>`;}).join('');
    const html=`<section class="company-verification"><button class="btn btn-subtle btn-sm" onclick="App.go('settings')">← 返回账户设置</button><header class="company-hero"><div><div class="company-eyebrow">账户认证</div><h1>公司认证</h1><p>完善公司主体资料，完成企业身份核验。</p></div><span class="badge ${status[0]}">${status[1]}</span></header><ol class="company-steps">${steps}</ol><div class="company-layout"><div class="company-main">${this.companyVerificationContent()}</div><aside class="company-aside"><h3>提交前，请准备</h3><ul><li><b>公司基本信息</b><p>公司名称、注册编号、税务信息及联系地址。</p></li><li><b>公司注册证书</b><p>完整、清晰的公司注册文件，支持 JPG、PNG、PDF，单文件不超过 10 MB。</p></li><li><b>董事 / 被授权人身份证明</b><p>有效护照或政府签发的身份证件，材料须完整清晰。</p></li><li><b>UBO 身份披露与证明</b><p>持股比例 ≥25% 的最终受益人信息、有效身份证明及持股证明文件。</p></li><li><b>银行账户证明</b><p>显示银行名称、账户持有人及账号或 IBAN 的银行文件，用于核验对公收款主体一致性。</p></li><li><b>法人及授权信息</b><p>法人有效证件号码；代理人操作时需提供授权委托书。</p></li></ul><div class="company-review"><b>审核反馈</b><p>${this.accountEsc(A.verificationReviewReason||'提交后通常在 1–2 个工作日内完成审核，请关注认证状态。')}</p></div></aside></div></section>`;
    if(A.identityVerified)return this.readonlyIdentityPage(html);
    return A.verificationStatus==='review'?this.submittedIdentityPage(html):html;
  },
  companyVerificationContent(){
    const P=DB.profile, A=P.account||{};
    const type='company';
    const e=v=>this.accountEsc(v||'');
    const COUNTRIES=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']];
    const BUSINESSES=[['dating','约会'],['gaming','游戏'],['utilities','工具'],['streaming','流媒体'],['nutra','营养品'],['finance','金融'],['ecommerce','电商'],['other','其他']];
    const CONTACTS=[['telegram','Telegram'],['skype','Skype'],['whatsapp','WhatsApp']];
    const select=(id,list,value)=>`<select class="select" id="${id}">${list.map(x=>`<option value="${x[0]}" ${value===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>`;
    if((this.verificationStep||1)===4) return this.pendingAccessAgreementView(A,e);
    if((this.verificationStep||1)===3) return this.companyVerificationReviewView(A,e);
    if((this.verificationStep||1)===2){
      return this.identityMaterialVersionToolbar()+this.identityMaterialAssistanceView(A);
    }
    return `    <div class="card">
      <div class="card-head"><h3>公司基本信息</h3><div class="spacer"></div><span class="cell-sub">已从账户基本信息自动带入</span></div>
      <div class="card-pad">

          <h4 class="company-group">企业主体</h4><div class="input-row"><div class="field"><label>公司名称 <span class="req">*</span></label><input class="input" id="vfCompany" value="${e(A.companyName||P.company)}"></div><div class="field"><label>国家 / 地区 <span class="req">*</span></label>${select('vfCountry',COUNTRIES,A.country)}</div></div>
          <div class="input-row"><div class="field"><label>公司注册编号</label><input class="input" id="vfRegNo" value="${e(A.registrationNo)}" placeholder="选填"></div><div class="field"><label>业务类型 <span class="req">*</span></label>${select('vfBusiness',BUSINESSES,A.businessType)}</div></div>
          <h4 class="company-group">联系人信息</h4><div class="input-row"><div class="field"><label>联系人名字</label><input class="input" id="vfFirst" value="${e(A.firstName)}" placeholder="选填"></div><div class="field"><label>联系人姓氏</label><input class="input" id="vfLast" value="${e(A.lastName)}" placeholder="选填"></div></div>
          <div class="input-row"><div class="field"><label>电子邮箱 <span class="req">*</span></label><input class="input" id="vfEmail" type="email" value="${e(A.email)}"></div><div class="field"><label>联系电话</label><input class="input" id="vfPhone" value="${e(A.phone)}" placeholder="选填"></div></div>
          <div class="input-row"><div class="field"><label>税务识别号 <span class="req">*</span></label><input class="input" id="vfTaxId" value="${e(A.taxId)}"></div><div class="field"><label>增值税号</label><input class="input" id="vfVatNo" value="${e(A.vatNo)}"></div></div>
          <h4 class="company-group">公司地址与联系方式</h4><div class="input-row"><div class="field"><label>楼号 <span class="req">*</span></label><input class="input" id="vfBuildingNo" value="${e(A.buildingNo)}"></div><div class="field"><label>街道 <span class="req">*</span></label><input class="input" id="vfStreet" value="${e(A.street)}"></div></div>
          <div class="input-row"><div class="field"><label>州 / 省 <span class="req">*</span></label><input class="input" id="vfState" value="${e(A.state)}"></div><div class="field"><label>城市 <span class="req">*</span></label><input class="input" id="vfCity" value="${e(A.city)}"></div></div>
          <div class="input-row"><div class="field"><label>邮编 <span class="req">*</span></label><input class="input" id="vfPostalCode" value="${e(A.postalCode)}"></div><div class="field"></div></div>
          <div class="input-row"><div class="field"><label>通讯工具 <span class="req">*</span></label>${select('vfContactType',CONTACTS,A.contactType)}</div><div class="field"><label>账号 / 号码 <span class="req">*</span></label><input class="input" id="vfContactValue" value="${e(A.contactValue)}"></div></div>        <div class="flex between"><span class="cell-sub">下一步将填写证件号码并补充所需认证材料</span><button class="btn btn-primary" onclick="App.saveVerificationDraft()">保存并继续</button></div>
      </div>
    </div>`;
  },
  setVerificationStep(step){
    const A=DB.profile.account||{},hasSubmitted=!!A.verificationSubmittedAt||['review','rejected','verified'].includes(A.verificationStatus),max=hasSubmitted||A.identityVerified?4:3;
    if(!Number.isInteger(step)||step<1||step>max)return;
    if((this.verificationStep||1)===1&&step!==1&&document.getElementById('vfCompany'))this.captureVerificationBasicDraft();
    this.verificationStep=step;this.go('verification');
  },
  captureVerificationBasicDraft(){
    const A=DB.profile.account=DB.profile.account||{},get=id=>document.getElementById(id)?.value?.trim();
    if(get('vfCompany')===undefined)return;
    Object.assign(A,{verificationType:'company',companyName:get('vfCompany'),registrationNo:get('vfRegNo'),firstName:get('vfFirst'),lastName:get('vfLast'),email:get('vfEmail'),phone:get('vfPhone'),country:get('vfCountry'),businessType:get('vfBusiness'),taxId:get('vfTaxId'),vatNo:get('vfVatNo'),buildingNo:get('vfBuildingNo'),street:get('vfStreet'),state:get('vfState'),city:get('vfCity'),postalCode:get('vfPostalCode'),contactType:get('vfContactType'),contactValue:get('vfContactValue')});
    this.save();
  },
  backVerificationInfo(){ this.setVerificationStep(1); },
  companyVerificationReviewView(A,e){
    const submitted=!!A.verificationSubmittedAt||['review','rejected'].includes(A.verificationStatus),reviewing=A.verificationStatus==='review',rejected=A.verificationStatus==='rejected';
    const state=reviewing?['amber','审核中','认证资料已提交，工作人员正在审核。']:rejected?['red','已驳回','本次认证未通过，请根据审核意见修改后重新提交。']:['gray','待提交','请确认公司基本信息与认证材料完整无误后提交审核。'];
    const legacyAssistanceProgress='已选择 V2 人工协助，等待运营人员补充资料并审核',reviewMessage=A.verificationReviewReason===legacyAssistanceProgress?'等待运营人员补充资料并审核':A.verificationReviewReason||state[2];
    return `<div class="card company-review-status"><div class="card-head"><div><h3>${submitted?'审核状态':'提交审核'}</h3><p class="cell-sub">${state[2]}</p></div><div class="spacer"></div><span class="badge ${state[0]}">${state[1]}</span></div><div class="card-pad"><div class="company-review-summary"><div><span>认证主体</span><b>${e(A.companyName)}</b></div><div><span>认证类型</span><b>公司认证</b></div><div><span>提交时间</span><b>${e(A.verificationSubmittedAt)}</b></div><div><span>申请编号</span><b class="mono">${e(A.verificationSubmissionId)}</b></div></div><div class="company-review-message"><b>${rejected?'审核意见':'当前进度'}</b><p>${e(reviewMessage)}</p></div><div class="company-review-compliance-list">${this.companyWhitelistContent()}${this.companySanctionsContent()}</div><div class="company-agreement-actions"><button type="button" class="btn btn-ghost" onclick="App.setVerificationStep(2)">${rejected?'返回修改材料':'查看认证材料'}</button><div class="spacer"></div>${reviewing?'':`<button type="button" class="btn btn-primary" onclick="App.submitCompanyVerification()">${rejected?'重新提交审核':'提交审核'}</button>`}</div></div></div>`;
  },
  accessAgreementClass(A){
    const value=A?.clientClass||A?.accessAgreement?.version;return value==='A2'?'A2':'A1';
  },
  accessAgreementDefinition(A){
    const version=this.accessAgreementClass(A),fallback={version:'A1',label:'A1 直签合同',badge:'Direct Execution',title:'Advertising Delivery and Traffic Promotion Services Agreement (A1 — Direct Execution)',lead:[],clauses:[],annex:null};
    return window.DspAgreements?.[version]||window.DspAgreements?.A1||fallback;
  },
  pendingAccessAgreementView(A,e){
    const definition=this.accessAgreementDefinition(A),version=definition.version;
    return `<div class="card company-agreement company-agreement-pending"><div class="company-agreement-head"><div class="company-agreement-brand"><span class="company-agreement-logo">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}</span><div><span>接入协议</span><strong>邮箱签署</strong></div></div><span class="badge amber">等待认证通过</span></div><div class="card-pad"><div class="company-agreement-intro"><span class="company-agreement-doc">${svg('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M10 13h5m-5 4h5"/>')}</span><div><button type="button" class="company-agreement-title" onclick="App.previewAccessAgreement()"><span>${e(definition.title)}</span>${svg(I.eye)}<em>预览协议</em></button><p>已根据 OPS 审核确定的客户分类绑定 ${version} 合同。公司身份认证通过后，签署信息将自动发送至预留邮箱。</p></div></div><div class="company-agreement-grid"><div><span>签署主体</span><b>${e(A.companyName)}</b></div><div><span>签署邮箱</span><b>${e(A.email)}</b></div><div><span>客户分类</span><b><span class="badge blue">${version}</span></b></div><div><span>协议版本</span><b>${version}</b></div><div><span>当前状态</span><b>等待身份认证通过</b></div></div><div class="company-agreement-actions"><button type="button" class="btn btn-ghost" onclick="App.setVerificationStep(3)">返回审核状态</button><div class="spacer"></div><span class="cell-sub">认证通过后自动发送签署邮件</span></div></div></div>`;
  },
  submittedIdentityPage(html){
    const template=document.createElement('template');template.innerHTML=html;const root=template.content;
    root.querySelector('.company-hero p').textContent='认证资料已提交审核，可切换查看本次提交内容与协议签署进度。';
    root.querySelectorAll('input,select,textarea').forEach(el=>{el.removeAttribute('oninput');el.removeAttribute('onchange');if(el.matches('select,[type="checkbox"],[type="radio"],[type="file"]'))el.disabled=true;else el.readOnly=true;});
    root.querySelectorAll('.choice,.upload-drop').forEach(el=>{el.removeAttribute('onclick');el.classList.add('company-readonly-control');});
    root.querySelectorAll('button[onclick]').forEach(button=>{const action=button.getAttribute('onclick');if(action.includes('saveVerificationDraft')){button.textContent='查看认证材料';button.setAttribute('onclick','App.setVerificationStep(2)');const hint=button.previousElementSibling;if(hint)hint.textContent='审核期间资料仅供查看';}else if(action.includes('submitCompanyVerification')){button.textContent='查看审核状态';button.setAttribute('onclick','App.setVerificationStep(3)');const hint=button.previousElementSibling;if(hint)hint.textContent='认证资料正在审核中';}else if(/addCompanyUbo|removeCompanyUbo|verifyFile-/.test(action))button.remove();});
    root.querySelectorAll('.upload-drop .badge.gray').forEach(el=>el.textContent='未提交材料');
    return template.innerHTML;
  },
  handleVerificationFile(key,input){
    const file=input.files&&input.files[0]; if(!file) return;
    if(file.size>10*1024*1024){ this.toast('单个文件不能超过 10MB','info'); input.value=''; return; }
    if(!['image/jpeg','image/png','application/pdf'].includes(file.type)){ this.toast('仅支持 JPG、PNG 或 PDF 文件','info'); input.value=''; return; }
    const A=DB.profile.account=DB.profile.account||{};
    this.verificationFileUrls=this.verificationFileUrls||{};
    if(this.verificationFileUrls[key]) URL.revokeObjectURL(this.verificationFileUrls[key]);
    this.verificationFileUrls[key]=URL.createObjectURL(file);
    A.verificationDocs=A.verificationDocs||{};
    A.verificationDocs[key]={name:file.name,size:file.size,type:file.type};
    this.save(); this.verificationStep=2; this.go('verification'); this.toast('材料已添加');
  },
  previewVerificationFile(key){
    const A=DB.profile.account||{}, meta=(A.verificationDocs||{})[key], url=(this.verificationFileUrls||{})[key];
    if(!meta||!url){ this.toast('预览文件已失效，请重新选择文件','info'); return; }
    const body=meta.type==='application/pdf'?`<iframe src="${url}" title="${this.accountEsc(meta.name)}" style="width:100%;height:620px;border:0;background:var(--surface-2)"></iframe>`:`<div style="display:grid;place-items:center;min-height:360px;max-height:620px;overflow:auto;background:var(--surface-2);padding:18px"><img src="${url}" alt="${this.accountEsc(meta.name)}" style="display:block;max-width:100%;max-height:580px;border-radius:8px;box-shadow:var(--shadow)"></div>`;
    this.modal(`<div class="modal-head"><div><h3>认证材料预览</h3><p>${this.accountEsc(meta.name)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body" style="padding:0">${body}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">关闭</button></div>`,true);
  },
  viewCompanyVerificationDocs(A,e){
    const docs=A.verificationDocs||{}, previewUrls=this.verificationFileUrls||{};
    const repDocType=A.companyRepDocType||'passport', operatorRole=A.companyOperatorRole||'legal';
    const issuingCountry=A.companyRepIssuingCountry||A.country||'CY';
    const bank=A.refundBankAccount=A.refundBankAccount||{};bank.accountName=A.companyName||bank.accountName||'';bank.bankCountry=bank.bankCountry||A.country||'';
    const countries=[['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']];
    const upload=(key,title,desc,required=true)=>`<div class="upload-drop" onclick="document.getElementById('verifyFile-${key}').click()" style="margin-bottom:12px"><span class="upload-drop-ico">${svg(I.upload)}</span><div style="min-width:0"><b style="font-size:13.5px">${title}${required?' <span class="req">*</span>':''}</b><div class="cell-sub" style="margin-top:3px">${docs[key]?`已选择：${e(docs[key].name)}`:desc}</div></div><div class="spacer"></div>${docs[key]?`<button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();App.previewVerificationFile('${key}')">${svg(I.eye)}预览</button>`:''}${docs[key]?`<button class="btn btn-subtle btn-sm" onclick="event.stopPropagation();document.getElementById('verifyFile-${key}').click()">${svg(I.upload)}重新上传</button>`:'<span class="badge gray">选择文件</span>'}<input type="file" id="verifyFile-${key}" accept="image/jpeg,image/png,application/pdf" style="display:none" onchange="App.handleVerificationFile('${key}',this)"></div>`;
    return `<button class="btn btn-subtle btn-sm" style="margin-bottom:14px" onclick="App.backVerificationInfo()">← 返回认证基本信息</button>

    <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>公司主体材料</h3></div><div class="card-pad">${upload('incorporation','公司注册证书（Certificate of Incorporation）','上传完整的公司注册证书')}</div></div>
    <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>法人代表身份证明</h3></div><div class="card-pad">
      <div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${repDocType==='passport'?'sel':''}" onclick="App.setCompanyRepDocType('passport')"><span class="c-ico">${svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 16h8"/>')}</span><div class="c-body"><b>法人护照</b><small>填写护照号码</small></div><span class="c-check">${repDocType==='passport'?svg(I.check):''}</span></div><div class="choice ${repDocType==='idcard'?'sel':''}" onclick="App.setCompanyRepDocType('idcard')"><span class="c-ico">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M13 10h5M13 14h5M6 16h4"/>')}</span><div class="c-body"><b>法人身份证</b><small>填写身份证号码</small></div><span class="c-check">${repDocType==='idcard'?svg(I.check):''}</span></div></div>
      <div class="input-row" style="margin-bottom:0"><div class="field"><label>证件签发国家 / 地区 <span class="req">*</span></label><select class="select" onchange="App.setCompanyRepIssuingCountry(this.value)">${countries.map(x=>`<option value="${x[0]}" ${issuingCountry===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div class="field"><label>${repDocType==='passport'?'法人护照号码':'法人身份证号码'} <span class="req">*</span></label><input class="input" id="companyRepDocumentNumber" value="${e(A.companyRepDocumentNumber||'')}" placeholder="请输入法人代表证件号码" oninput="App.setCompanyRepDocumentNumber(this.value)"></div></div>
    </div></div>
    <div class="card" style="margin-bottom:18px"><div class="card-head"><h3>董事 / 被授权人身份证明</h3></div><div class="card-pad">${upload('directorIdentity','董事 / 被授权人政府签发身份证件','上传有效护照或政府签发的身份证件')}<p class="cell-sub" style="line-height:1.7">证件须完整清晰，并在有效期内；包含正反面或多页的材料可合并为一个 PDF。支持 JPG、PNG、PDF，单文件不超过 10 MB。被授权人提交时，仍需提供授权委托书。</p></div></div>
    ${this.companyUboContent(A,e,upload)}
    <div class="card" style="margin-bottom:18px"><div class="card-head"><div><h3>银行账户证明</h3><p class="cell-sub">该账户审核通过后，将作为退款收款账户。</p></div></div><div class="card-pad"><div class="input-row"><div class="field"><label>账户名称 <span class="req">*</span></label><input class="input" value="${e(bank.accountName)}" readonly></div><div class="field"><label>开户银行 <span class="req">*</span></label><input class="input" value="${e(bank.bankName||'')}" placeholder="请输入开户银行名称" oninput="App.setCompanyBankField('bankName',this.value)"></div></div><div class="input-row"><div class="field"><label>银行账号 / IBAN <span class="req">*</span></label><input class="input mono" value="${e(bank.iban||'')}" placeholder="请输入银行账号或 IBAN" oninput="App.setCompanyBankField('iban',this.value)"></div><div class="field"><label>SWIFT / BIC <span class="req">*</span></label><input class="input mono" maxlength="11" value="${e(bank.swift||'')}" placeholder="8 或 11 位字母数字代码" oninput="App.setCompanyBankField('swift',this.value.toUpperCase())"></div></div><div class="input-row"><div class="field"><label>收款国家 / 地区 <span class="req">*</span></label><select class="select" onchange="App.setCompanyBankField('bankCountry',this.value)">${countries.map(x=>`<option value="${x[0]}" ${bank.bankCountry===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div class="field"><label>银行地址 <span class="req">*</span></label><input class="input" value="${e(bank.bankAddress||'')}" placeholder="请输入开户银行地址" oninput="App.setCompanyBankField('bankAddress',this.value)"></div></div>${upload('bankAccountProof','银行账户证明（用于对公收款主体一致性校验）','上传银行出具的账户证明、开户文件或银行对账单')}<p class="cell-sub" style="line-height:1.7">账户名称必须与公司认证主体一致。材料须清晰显示银行名称、账户持有人名称及账号或 IBAN；可遮盖无关的余额及交易明细。</p></div></div>
    <div class="card"><div class="card-head"><h3>操作人授权</h3></div><div class="card-pad">
      <div class="choice-grid" style="grid-template-columns:1fr 1fr;margin-bottom:16px"><div class="choice ${operatorRole==='legal'?'sel':''}" onclick="App.setCompanyOperatorRole('legal')"><div class="c-body"><b>法人本人操作</b><small>无需提交授权委托书</small></div><span class="c-check">${operatorRole==='legal'?svg(I.check):''}</span></div><div class="choice ${operatorRole==='agent'?'sel':''}" onclick="App.setCompanyOperatorRole('agent')"><div class="c-body"><b>授权代理人操作</b><small>需要提交授权委托书</small></div><span class="c-check">${operatorRole==='agent'?svg(I.check):''}</span></div></div>
      ${operatorRole==='agent'?upload('authorization','授权委托书','上传由公司签署或盖章的授权文件'):''}
      <div class="form-section" style="margin:4px 0 16px"><b style="font-size:13px">材料要求</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">公司注册证书须完整清晰、无裁切或修改痕迹；授权委托书应包含公司、法人、被授权人及授权范围等信息。法人身份仅填写有效证件号码。</div></div>
      <div class="flex between"><span class="cell-sub">提交后材料将进入人工审核</span><button class="btn btn-primary" onclick="App.submitCompanyVerification()">提交审核</button></div>
    </div></div>`;
  },
  companyComplianceCard(kind,status){
    const sanctions=kind==='sanctions';
    const states=sanctions?{pending:['neutral','待审核','后台审核人员尚未选择制裁名单筛查结果。','待审核'],clear:['success','未命中制裁名单','制裁名单筛查已通过，当前未发现名单命中。','已通过'],hit:['danger','命中制裁名单','制裁名单筛查未通过，需拒绝准入或转入增强尽调。','未通过'],edd:['warning','已转入增强尽调','等待进一步核验，暂不可通过认证。','处理中']}:{pending:['neutral','待审核','后台审核人员尚未选择业务及客户来源校验结果。','待审核'],passed:['success','已通过白名单准入规则','业务及客户来源符合白名单准入规则。','已通过'],failed:['danger','未通过白名单准入规则','业务或客户来源未满足白名单准入规则，请联系平台核实。','未通过']};
    const [tone,label,description,pill]=states[status]||states.pending;
    const icon=sanctions?'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/>':'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6m-6 5 2 2 4-4"/>';
    const resultIcon=tone==='success'?'<path d="m5 12 4 4L19 6"/>':tone==='danger'?'<path d="m7 7 10 10M17 7 7 17"/>':tone==='warning'?'<path d="M12 7v6m0 4h.01"/>':'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>';
    return `<section class="card company-compliance" aria-labelledby="${kind}-title"><header class="company-compliance-head"><span class="company-compliance-icon" aria-hidden="true">${svg(icon)}</span><div><h3 id="${kind}-title">${sanctions?'制裁名单筛查':'业务说明与客户来源说明'}</h3><p>${sanctions?'核查主体是否命中制裁名单':'核验业务及客户来源的准入资格'}</p></div></header><div class="company-compliance-body"><div class="company-compliance-scope"><span>${sanctions?'筛查范围':'校验依据'}</span><div>${(sanctions?['OFAC','EU','UN 联合国名单']:['白名单准入规则']).map(text=>`<span class="company-scope-tag">${text}</span>`).join('')}</div></div><div class="company-compliance-result is-${tone}" role="status"><span class="company-result-icon" aria-hidden="true">${svg(resultIcon)}</span><div class="company-result-copy"><span class="company-result-label">${sanctions?'筛查结果':'校验结果'}</span><strong>${label}</strong><p>${description}</p></div><span class="company-result-pill">${pill}</span></div>${sanctions?'<p class="company-compliance-note">处理规则：命中即拒绝准入或转入增强尽调。</p>':''}</div></section>`;
  },
  companySanctionsContent(){
    const A=DB.profile.account;if(!A.companySanctions||A.companySanctions.source==='demo'){A.companySanctions={status:'pending',source:'ops-review'};this.save();}
    return this.companyComplianceCard('sanctions',A.companySanctions?.status);
  },
  companyWhitelistContent(){
    const A=DB.profile.account;if(!A.companyWhitelist||A.companyWhitelist.source==='demo'){A.companyWhitelist={status:'pending',source:'ops-review'};this.save();}
    return this.companyComplianceCard('whitelist',A.companyWhitelist?.status);
  },
  companyUboContent(A,e,upload){
    if(!Array.isArray(A.companyUbos))A.companyUbos=[{id:'UBO-'+crypto.randomUUID(),name:'',country:'',holding:'',documentType:'passport',documentNumber:''}];
    const field=(u,key,title,type='text')=>`<div class="field"><label for="${u.id}-${key}">${title} <span class="req">*</span></label><input class="input" id="${u.id}-${key}" type="${type}" ${key==='holding'?'min="25" max="100" step="0.01"':''} value="${e(u[key]||'')}" oninput="App.setCompanyUbo('${u.id}','${key}',this.value)"></div>`;
    return `<div class="card company-ubo" style="margin-bottom:18px"><div class="card-head"><div><h3>UBO（最终受益人，≥25% 持股）</h3><p class="cell-sub">请披露直接或间接持股比例达到 25% 的自然人，并提供身份及持股证明。</p></div></div><div class="card-pad"><label class="company-ubo-none"><input type="checkbox" ${A.companyUboNone?'checked':''} onchange="App.setCompanyUboNone(this.checked)"> 无持股比例 ≥25% 的最终受益人</label>${A.companyUboNone?`<div class="field"><label for="uboNoneReason">情况说明 <span class="req">*</span></label><textarea class="input" id="uboNoneReason" rows="3" placeholder="请说明股权分布情况，并提供持股证明供审核" oninput="App.setCompanyUboReason(this.value)">${e(A.companyUboReason||'')}</textarea></div>`:A.companyUbos.map((u,i)=>`<section class="company-ubo-person"><div class="flex between"><b>最终受益人 ${i+1}</b>${A.companyUbos.length>1?`<button type="button" class="btn btn-ghost btn-sm" onclick="App.removeCompanyUbo('${u.id}')">移除</button>`:''}</div><div class="input-row">${field(u,'name','姓名（与证件一致）')}${field(u,'country','国籍 / 地区')}</div><div class="input-row">${field(u,'holding','持股比例（%）','number')}<div class="field"><label for="${u.id}-documentType">证件类型 <span class="req">*</span></label><select id="${u.id}-documentType" class="select" onchange="App.setCompanyUbo('${u.id}','documentType',this.value)"><option value="passport" ${u.documentType==='passport'?'selected':''}>护照</option><option value="idcard" ${u.documentType==='idcard'?'selected':''}>身份证</option></select></div></div>${field(u,'documentNumber','证件号码')}${upload('uboIdentity-'+u.id,'UBO 身份证明文件','上传有效护照或身份证明，支持 JPG、PNG、PDF，单文件不超过 10 MB')}</section>`).join('')}${!A.companyUboNone&&A.companyUbos.length<4?`<button type="button" class="btn btn-ghost" style="margin-bottom:18px" onclick="App.addCompanyUbo()">＋ 添加最终受益人</button>`:''}${upload('uboOwnership','持股证明文件','上传股东名册、股权结构图或其他可证明最终持股比例的文件')}<p class="cell-sub">支持 JPG、PNG、PDF，单文件不超过 10 MB；多页材料可合并为一个 PDF。</p></div></div>`;
  },
  setCompanyUbo(id,key,value){const A=DB.profile.account,u=(A.companyUbos||[]).find(x=>x.id===id);if(!u||!['name','country','holding','documentType','documentNumber'].includes(key))return;u[key]=value;this.save();},
  setCompanyUboNone(value){DB.profile.account.companyUboNone=value;this.save();this.verificationStep=2;this.go('verification');},
  setCompanyUboReason(value){DB.profile.account.companyUboReason=value;this.save();},
  addCompanyUbo(){const A=DB.profile.account;A.companyUbos=A.companyUbos||[];if(A.companyUbos.length>=4)return;A.companyUbos.push({id:'UBO-'+crypto.randomUUID(),name:'',country:'',holding:'',documentType:'passport',documentNumber:''});this.save();this.verificationStep=2;this.go('verification');},
  removeCompanyUbo(id){const A=DB.profile.account;if((A.companyUbos||[]).length<=1)return;A.companyUbos=A.companyUbos.filter(u=>u.id!==id);const key='uboIdentity-'+id;if(A.verificationDocs)delete A.verificationDocs[key];if(this.verificationFileUrls?.[key]){URL.revokeObjectURL(this.verificationFileUrls[key]);delete this.verificationFileUrls[key];}this.save();this.verificationStep=2;this.go('verification');},
  companyUboError(){const A=DB.profile.account,docs=A.verificationDocs||{};if(A.companyUboNone){if(!(A.companyUboReason||'').trim())return '请填写无符合条件的最终受益人的情况说明';}else{const list=A.companyUbos||[];if(!list.length)return '请添加最终受益人信息';let total=0;for(const [i,u] of list.entries()){if(!u.name?.trim()||!u.country?.trim()||!u.documentNumber?.trim()||!['passport','idcard'].includes(u.documentType))return `请补全最终受益人 ${i+1} 的身份信息`;const holding=Number(u.holding);if(!Number.isFinite(holding)||holding<25||holding>100)return `最终受益人 ${i+1} 的持股比例须为 25%–100%`;total+=holding;if(!docs['uboIdentity-'+u.id])return `请上传最终受益人 ${i+1} 的身份证明文件`;}if(total>100.000001)return '最终受益人的持股比例合计不能超过 100%';}if(!docs.uboOwnership)return '请上传持股证明文件';return '';},
  setCompanyBankField(key,value){
    if(!['bankName','iban','swift','bankCountry','bankAddress'].includes(key))return;const A=DB.profile.account=DB.profile.account||{},bank=A.refundBankAccount=A.refundBankAccount||{};bank.accountName=A.companyName||bank.accountName||'';bank[key]=key==='swift'?String(value||'').toUpperCase():value;bank.verified=false;this.save();
  },
  companyBankError(){
    const A=DB.profile.account||{},bank=A.refundBankAccount||{};bank.accountName=A.companyName||bank.accountName||'';if(!bank.accountName||!bank.bankName||!bank.iban||!bank.swift||!bank.bankCountry||!bank.bankAddress)return '请完整填写退款收款银行账户信息';if(bank.accountName!==A.companyName)return '银行账户名称必须与公司认证主体一致';if(!/^[A-Z0-9]{8}([A-Z0-9]{3})?$/.test(String(bank.swift).replace(/\s/g,'').toUpperCase()))return 'SWIFT / BIC 应为 8 或 11 位字母数字代码';bank.swift=String(bank.swift).replace(/\s/g,'').toUpperCase();return '';
  },
  setCompanyRepDocType(type){
    const A=DB.profile.account=DB.profile.account||{};
    A.companyRepDocType=type; A.companyRepDocumentNumber=''; this.save(); this.verificationStep=2; this.go('verification');
  },
  setCompanyRepIssuingCountry(country){ const A=DB.profile.account=DB.profile.account||{}; A.companyRepIssuingCountry=country; this.save(); },
  setCompanyRepDocumentNumber(number){ const A=DB.profile.account=DB.profile.account||{}; A.companyRepDocumentNumber=number; this.save(); },
  setCompanyOperatorRole(role){
    const A=DB.profile.account=DB.profile.account||{}; A.companyOperatorRole=role;
    if(role==='legal' && A.verificationDocs) delete A.verificationDocs.authorization;
    this.save(); this.verificationStep=2; this.go('verification');
  },
  submitCompanyVerification(){
    const A=DB.profile.account=DB.profile.account||{}, docs=A.verificationDocs||{}, operator=A.companyOperatorRole||'legal';
    const issuing=A.companyRepIssuingCountry||A.country;
    if(!issuing){ this.toast('请选择法人证件签发国家或地区','info'); return; }
    A.companyRepIssuingCountry=issuing;
    A.companyRepDocumentNumber=(document.getElementById('companyRepDocumentNumber')?.value||A.companyRepDocumentNumber||'').trim();
    if(!A.companyRepDocumentNumber){ this.toast('请输入法人代表证件号码','info'); return; }
    if(!docs.incorporation||(operator==='agent'&&!docs.authorization)){ this.toast('请上传完整的公司认证材料','info'); return; }
    if(!DB.profile.account.verificationDocs?.directorIdentity){this.toast('请上传董事 / 被授权人政府签发身份证件','info');return;}
    const uboError=this.companyUboError();if(uboError){this.toast(uboError,'info');return;}
    const bankError=this.companyBankError();if(bankError){this.toast(bankError,'info');return;}
    if(!DB.profile.account.verificationDocs?.bankAccountProof){this.toast('请上传银行账户证明','info');return;}
    this.save();
    this.modal(`<div class="modal-head"><div><h3>确认提交审核</h3><p>提交后将无法直接修改本次认证材料</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="form-section" style="display:flex;gap:12px;align-items:flex-start;margin:0"><span style="width:38px;height:38px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:var(--accent-soft);color:var(--accent)">${svg('<circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 2"/>')}</span><div><b>审核时间说明</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">资料提交后通常在 1–2 个工作日内完成审核；如需补充材料或进一步核验，审核时间可能延长。</div></div></div><div class="form-section" style="margin:16px 0 0"><b style="font-size:13px">后续核验与联系提醒</b><p class="cell-sub" style="margin:8px 0 0;line-height:1.8">审核过程中，可能需要您进一步补充<strong>业务说明与客户来源说明</strong>，或配合<strong>制裁名单筛查</strong>及相关核验。工作人员将通过您预留的手机号码或电子邮箱与您联系，请保持电话畅通，并留意短信及邮件通知。</p></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.confirmCompanyVerification()">确认提交</button></div>`);
  },
  confirmCompanyVerification(){
    if(!DB.profile.account.verificationDocs?.directorIdentity){this.toast('请上传董事 / 被授权人政府签发身份证件','info');return;}
    const uboError=this.companyUboError();if(uboError){this.toast(uboError,'info');return;}
    const bankError=this.companyBankError();if(bankError){this.toast(bankError,'info');return;}
    if(!DB.profile.account.verificationDocs?.bankAccountProof){this.toast('请上传银行账户证明','info');return;}
    const A=DB.profile.account=DB.profile.account||{};
    A.verificationType='company'; A.verificationStatus='review'; A.identityVerified=false; A.verificationAssistanceMode='self'; A.verificationReviewReason='公司认证资料已提交，等待平台审核'; A.verificationSubmittedAt=new Date().toLocaleString('sv-SE').slice(0,16); A.verificationSubmissionId='KYC-'+Date.now();
    A.companyWhitelist={status:'pending',source:'ops-review'};A.companySanctions={status:'pending',source:'ops-review'};
    this.save(); this.closeModal(); this.toast('公司认证资料已提交审核'); this.verificationStep=3; this.go('verification');
  },
  saveVerificationDraft(){
    const A=DB.profile.account=DB.profile.account||{}, get=id=>(document.getElementById(id)?.value||'').trim();
    const type='company';
    const required=['vfEmail','vfCountry','vfBusiness','vfTaxId','vfBuildingNo','vfStreet','vfState','vfCity','vfPostalCode','vfContactType','vfContactValue'];
    required.push('vfCompany');
    if(required.some(id=>!get(id))){ this.toast('请完整填写认证基本信息','info'); return; }
    Object.assign(A,{verificationType:type,firstName:get('vfFirst'),lastName:get('vfLast'),email:get('vfEmail'),phone:get('vfPhone'),country:get('vfCountry'),businessType:get('vfBusiness'),taxId:get('vfTaxId'),vatNo:get('vfVatNo'),buildingNo:get('vfBuildingNo'),street:get('vfStreet'),state:get('vfState'),city:get('vfCity'),postalCode:get('vfPostalCode'),contactType:get('vfContactType'),contactValue:get('vfContactValue')});
    Object.assign(A,{companyName:get('vfCompany'),registrationNo:get('vfRegNo')});
    this.save();
    this.verificationStep=2; this.go('verification');
  },
  view_settings(){
    return `
    <div class="page-head"><div><h1>账户设置</h1><p>基本信息、角色权限、部门与账号管理</p></div></div>
    <div class="segment" id="setTabs" style="margin-bottom:18px">
      ${[['basic','基本信息'],['roles','角色配置'],['directory','部门管理'],['accounts','账号配置'],['security','安全设置'],['logs','操作日志']].map((t,i)=>`<button class="${i===0?'active':''}" onclick="App.setSettingsTab(this,'${t[0]}')">${t[1]}</button>`).join('')}
    </div>
    <div id="setContent"></div>`;
  },
  after_settings(){ const tabs=['basic','roles','directory','accounts','security','logs'];this.setTab=tabs.includes(this.setTab)?this.setTab:'basic';this.renderSetTab(this.setTab); },
  setSettingsTab(btn, tab){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    this.renderSetTab(tab);
  },
  openBasicSettings(){
    this.setTab='basic';
    this.go('settings');
  },
  renderSetTab(tab){
    this.setTab = tab;
    document.getElementById('setContent').innerHTML =
      tab==='roles' ? this.setView_roles() :
      tab==='directory' ? this.setView_directory() :
      tab==='accounts' ? this.setView_accounts() :
      tab==='security' ? this.setView_security() :
      tab==='logs' ? this.setView_logs() :
      this.setView_basic();
    if(tab==='accounts'&&this.accountPanel!=='review') this.renderAccounts();
  },
  viewVerifiedIdentity(){if(!DB.profile.account?.identityVerified)return;this.identityMaterialVersion='v1';this.verificationStep=1;this.go('verification');},
  viewIdentityStep(step){if(!DB.profile.account?.identityVerified||![1,2,3,4].includes(step))return;this.verificationStep=step;this.go('verification');},
  setIdentityMaterialVersion(version){if(!DB.profile.account||!['v1','v2'].includes(version))return;this.identityMaterialVersion=version;this.verificationStep=2;this.go('verification');},
  identityMaterialVersionToolbar(){
    return `<div class="identity-material-toolbar"><div><h2>认证材料</h2><p>联系运营人员协助提交认证材料</p></div></div>`;
  },
  identityMaterialAssistanceView(A){
    const e=v=>this.accountEsc(v||'—'),telegram='@AdmarqOps',email='operations@admarq.com';
    const reviewing=A.verificationStatus==='review',verified=A.identityVerified===true,label=verified?'身份已认证':reviewing?'已提交审核':A.verificationStatus==='rejected'?'重新提交资料审核':'提交资料审核';
    return `<div class="card identity-assistance-card"><div class="identity-assistance-head"><span class="identity-assistance-icon">${svg('<path d="M4 5h16v11H8l-4 4V5Z"/><path d="M8 9h8m-8 3h5"/>')}</span><div><h3>联系运营人员协助上传</h3><p>如果不方便自行整理或上传认证资料，可通过以下方式联系运营人员。工作人员核对主体信息后，将协助完成材料上传。</p></div></div><div class="identity-assistance-contacts"><div><span>运营 Telegram（示例）</span><b class="mono">${e(telegram)}</b><button type="button" class="btn btn-ghost btn-sm" onclick="App.copy('${telegram}',this)">${svg(I.copy)}复制</button></div><div><span>运营工作邮箱（示例）</span><b>${e(email)}</b><button type="button" class="btn btn-ghost btn-sm" onclick="App.copy('${email}',this)">${svg(I.copy)}复制</button></div></div><div class="identity-assistance-prepare"><b>联系时请提供</b><ul><li>公司名称：${e(A.companyName)}</li><li>注册邮箱 / 账号：${e(A.email)}</li></ul></div><div class="identity-assistance-note">请通过平台公布的运营联系方式提交材料，不要将证件或银行文件发送给非平台工作人员。</div><div class="identity-assistance-actions"><div><b>已将资料提供给运营？</b><p>提交后将进入平台审核，运营人员可在 OPS 后台补充认证文件。</p></div><button type="button" class="btn ${reviewing||verified?'btn-ghost':'btn-primary'}" ${reviewing||verified?'disabled':'onclick="App.submitAssistedCompanyVerification()"'}>${svg(reviewing||verified?I.check:I.upload)}${label}</button></div></div>`;
  },
  submitAssistedCompanyVerification(){
    const A=DB.profile.account=DB.profile.account||{};
    if(A.identityVerified||A.verificationStatus==='review')return;
    if(!(A.companyName||'').trim()){this.toast('请先完善公司名称','info');this.verificationStep=1;this.go('verification');return;}
    if(!(A.email||'').trim()){this.toast('请先完善注册邮箱 / 账号','info');this.verificationStep=1;this.go('verification');return;}
    A.verificationType='company';A.verificationStatus='review';A.identityVerified=false;A.verificationAssistanceMode='ops';
    A.verificationReviewReason='等待运营人员补充资料并审核';
    A.verificationSubmittedAt=new Date().toLocaleString('sv-SE').slice(0,16);A.verificationSubmissionId='KYC-'+Date.now();
    A.companyWhitelist={status:'pending',source:'ops-review'};A.companySanctions={status:'pending',source:'ops-review'};
    this.save();this.verificationStep=3;this.go('verification');this.toast('资料审核已提交，请留意运营联系');
  },
  ensureAccessAgreementEmail(A){
    if(!A?.identityVerified)return;
    const definition=this.accessAgreementDefinition(A),current=A.accessAgreement||{},sameVersion=current.version===definition.version;
    if(sameVersion&&['sent','signed'].includes(current.status))return;
    A.clientClass=definition.version;
    A.accessAgreement={...(sameVersion?current:{}),provider:'email',title:definition.title,version:definition.version,status:'sent',sentAt:new Date().toLocaleString('sv-SE').slice(0,16)};
    this.save();
  },
  accessAgreementView(A){
    const e=v=>this.accountEsc(v||'—'),agreement=A.accessAgreement||{},status=agreement.status||'pending',definition=this.accessAgreementDefinition(A),version=definition.version;
    const state={pending:['amber','邮件已发送','身份认证通过后，签署信息已自动发送至预留邮箱，请查收并完成协议签署。'],sent:['amber','待签署','签署信息已自动发送至预留邮箱，请查收邮件并按指引完成签署。'],signed:['green','已签署','接入协议已完成电子签署。']}[status];
    const action=status==='pending'||status==='sent'?`<button type="button" class="btn btn-ghost" onclick="App.startAccessAgreementSigning()">重新发送签署邮件</button><button type="button" class="btn btn-primary" onclick="App.refreshAccessAgreementSigning()">刷新签署状态</button>`:'';
    return `<div class="card company-agreement"><div class="company-agreement-head"><div class="company-agreement-brand"><span class="company-agreement-logo">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}</span><div><span>接入协议</span><strong>${status==='signed'?'协议已签署':'签署邮件已发送'}</strong></div></div><span class="badge ${state[0]}">${state[1]}</span></div><div class="card-pad"><div class="company-agreement-intro"><span class="company-agreement-doc">${svg('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M10 13h5m-5 4h5"/>')}</span><div><button type="button" class="company-agreement-title" onclick="App.previewAccessAgreement()"><span>${e(definition.title)}</span>${svg(I.eye)}<em>预览协议</em></button><p>${state[2]}</p></div></div><div class="company-agreement-grid"><div><span>签署主体</span><b>${e(A.companyName)}</b></div><div><span>签署邮箱</span><b>${e(A.email)}</b></div><div><span>客户分类</span><b><span class="badge blue">${version}</span></b></div><div><span>协议版本</span><b>${version}</b></div><div><span>签署方式</span><b>邮箱签署</b></div>${agreement.sentAt?`<div><span>邮件发送时间</span><b>${e(agreement.sentAt)}</b></div>`:''}${agreement.signedAt?`<div><span>签署完成时间</span><b>${e(agreement.signedAt)}</b></div>`:''}</div>${status==='signed'?`<div class="company-agreement-success">${svg('<path d="m5 12 4 4L19 6"/>')}<div><b>${version} 接入协议已签署完成</b><p>签署记录和协议副本已发送至签署邮箱。</p></div></div>`:''}<div class="company-agreement-actions"><button type="button" class="btn btn-ghost" onclick="App.viewIdentityStep(3)">返回审核结果</button><div class="spacer"></div>${action}<button type="button" class="btn ${status==='signed'?'btn-primary':'btn-ghost'}" onclick="App.go('settings')">返回账户设置</button></div></div></div>`;
  },
  previewAccessAgreement(){
    const A=DB.profile.account||{},definition=this.accessAgreementDefinition(A),e=v=>this.accountEsc(v||'—');
    const company=e(A.companyName),version=definition.version,date=e(new Date().toLocaleDateString('zh-CN'));
    const clientAddress=e([A.buildingNo,A.street,A.city,A.state,A.postalCode,A.country].filter(Boolean).join(', ')||'______________________________');
    const clientSignatory=e(A.authorizedPersonName||A.directorName||A.legalRepresentative||'________________');
    const clientContact=e([A.contactPerson||((A.firstName||A.lastName)?`${A.firstName||''} ${A.lastName||''}`.trim():''),A.email].filter(Boolean).join(' · ')||'________________');
    const clauseHtml=definition.clauses.map((clause,index)=>`<section id="agreement-clause-${index+1}"><h4>${e(clause.title)}</h4>${clause.paragraphs.map(paragraph=>`<p>${e(paragraph)}</p>`).join('')}</section>`).join('');
    const clauseIndex=definition.clauses.map((clause,index)=>`<a href="#agreement-clause-${index+1}">${e(clause.title)}</a>`).join('');
    const leadHtml=definition.lead.map(paragraph=>`<p>${e(paragraph)}</p>`).join('');
    const annex=definition.annex,annexHtml=annex?`<section class="agreement-preview-annex"><h4>${e(annex.title)}</h4><p>${e(annex.lead)}</p><div class="agreement-annex-scroll"><table><thead><tr>${annex.headers.map(header=>`<th>${e(header)}</th>`).join('')}</tr></thead><tbody>${annex.rows.map(row=>`<tr>${row.map(cell=>`<td>${e(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="agreement-annex-confirm">${e(annex.confirmation)}</p></section>`:'';
    this.modal(`<div class="modal-head"><div><h3>${version} 协议预览</h3><p>${e(definition.label)} · 签署前请阅读并确认完整内容</p></div><div class="spacer"></div><button type="button" class="icon-btn agreement-preview-size-btn" onclick="App.toggleAgreementPreviewSize(this)" title="最大化" aria-label="最大化协议预览">${svg('<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>')}</button><button type="button" class="icon-btn" onclick="App.closeModal()" title="关闭" aria-label="关闭协议预览">${svg(I.x)}</button></div><div class="modal-body agreement-preview"><article class="agreement-preview-paper"><header class="agreement-preview-cover"><span class="agreement-preview-mark">ADMARQ</span><span class="badge blue">${version} · ${e(definition.badge)}</span><h2>${e(definition.title)}</h2><p>Agreement version ${version} · Previewed ${date}</p></header><div class="agreement-preview-parties"><section><h3>Party A (the Client)</h3><dl><div><dt>Name</dt><dd>${company}</dd></div><div><dt>Registration number</dt><dd>${e(A.registrationNo||'________________')}</dd></div><div><dt>Registered address</dt><dd>${clientAddress}</dd></div><div><dt>Legal representative / authorised signatory</dt><dd>${clientSignatory}</dd></div><div><dt>Contact person and email</dt><dd>${clientContact}</dd></div></dl></section><section><h3>Party B (the Service Provider)</h3><dl><div><dt>Name</dt><dd>Admarq Platform</dd></div><div><dt>Registration number</dt><dd>________________</dd></div><div><dt>Registered address</dt><dd>______________________________</dd></div><div><dt>Legal representative / authorised signatory</dt><dd>________________</dd></div><div><dt>Contact person and email</dt><dd>________________</dd></div></dl></section></div><div class="agreement-preview-lead">${leadHtml}</div><details class="agreement-preview-index"><summary>Clauses overview · ${definition.clauses.length} clauses</summary><nav>${clauseIndex}</nav></details>${clauseHtml}<p class="agreement-signature-follows">(Signature page follows)</p><div class="agreement-preview-sign"><div><span>Party A (the Client)</span><b>${company}</b><small>Authorised signatory: ________________________</small><small>Name and title: ____________________________</small><small>Company seal (if applicable):</small><small>Date of execution: _________________________</small><small>Method of execution: □ paper, seal/signature · □ e-signing platform · □ scan / PDF · □ facsimile</small></div><div><span>Party B (the Service Provider)</span><b>Admarq Platform</b><small>Authorised signatory: ________________________</small><small>Name and title: ____________________________</small><small>Company seal (if applicable):</small><small>Date of execution: _________________________</small><small>Method of execution: □ paper, seal/signature · □ e-signing platform · □ scan / PDF · □ facsimile</small></div></div>${annexHtml}</article></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">关闭预览</button></div>`,true);
    document.querySelector('#modalMask .modal')?.classList.add('agreement-preview-modal');
  },
  toggleAgreementPreviewSize(button){
    const modal=document.querySelector('#modalMask .agreement-preview-modal');
    if(!modal)return;
    const maximized=modal.classList.toggle('is-maximized');
    button.title=maximized?'还原':'最大化';
    button.setAttribute('aria-label',`${maximized?'还原':'最大化'}协议预览`);
    button.innerHTML=maximized?svg('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'):svg('<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>');
  },
  startAccessAgreementSigning(){
    const A=DB.profile.account;if(!A?.identityVerified)return;
    const definition=this.accessAgreementDefinition(A),current=A.accessAgreement||{},sameVersion=current.version===definition.version;
    A.clientClass=definition.version;A.accessAgreement={...(sameVersion?current:{}),provider:'email',title:definition.title,version:definition.version,status:'sent',sentAt:new Date().toLocaleString('sv-SE').slice(0,16)};
    this.save();this.verificationStep=4;this.go('verification');this.toast(`${definition.version} 合同签署邮件已发送至预留邮箱`);
  },
  refreshAccessAgreementSigning(){
    const A=DB.profile.account,agreement=A?.accessAgreement;if(!A?.identityVerified||agreement?.status!=='sent')return;
    A.accessAgreement={...agreement,status:'signed',signedAt:new Date().toLocaleString('sv-SE').slice(0,16),signer:A.companyName||''};
    this.save();this.verificationStep=4;this.go('verification');this.toast('接入协议已完成签署');
  },
  readonlyIdentityPage(html){
    const template=document.createElement('template');template.innerHTML=html;const root=template.content,A=DB.profile.account,step=this.verificationStep||1;
    root.querySelector('.company-hero h1').textContent='查看身份验证';root.querySelector('.company-hero p').textContent='查看公司认证资料、审核结果与接入协议';
    root.querySelector('.company-aside h3').textContent='认证资料说明';
    const agreementSigned=A.accessAgreement?.status==='signed';
    root.querySelector('.company-steps').innerHTML=['公司基本信息','认证材料','审核结果','签署接入协议'].map((title,i)=>`<li class="${step===i+1?'active':i<3||agreementSigned?'done':''}"><button type="button" class="company-view-step" onclick="App.viewIdentityStep(${i+1})" ${step===i+1?'aria-current="step"':''}><span>${i+1}</span>${title}</button></li>`).join('');
    root.querySelectorAll('input,select,textarea').forEach(el=>{el.removeAttribute('oninput');el.removeAttribute('onchange');if(el.matches('select,[type="checkbox"],[type="radio"],[type="file"]'))el.disabled=true;else el.readOnly=true;});
    root.querySelectorAll('.choice,.upload-drop').forEach(el=>{el.removeAttribute('onclick');el.classList.add('company-readonly-control');});
    root.querySelectorAll('button[onclick]').forEach(button=>{const action=button.getAttribute('onclick');if(action.includes('saveVerificationDraft')){button.textContent='查看认证材料';button.setAttribute('onclick','App.viewIdentityStep(2)');const hint=button.previousElementSibling;if(hint)hint.textContent='已认证资料仅供查看';}else if(action.includes('submitCompanyVerification')){button.textContent='查看审核结果';button.setAttribute('onclick','App.viewIdentityStep(3)');const hint=button.previousElementSibling;if(hint)hint.textContent='公司主体认证已完成';}else if(/addCompanyUbo|removeCompanyUbo|verifyFile-/.test(action))button.remove();});
    root.querySelectorAll('.upload-drop .badge.gray').forEach(el=>el.textContent='未提交材料');
    if(step===3){const e=v=>this.accountEsc(v||'—');root.querySelector('.company-main').innerHTML=`<div class="card"><div class="card-head"><h3>审核结果</h3><span class="badge green">身份已验证</span></div><div class="card-pad"><div class="kv-row"><span>提交时间</span><b>${e(A.verificationSubmittedAt)}</b></div><div class="kv-row"><span>审核时间</span><b>${e(A.verificationReviewedAt)}</b></div><div class="kv-row"><span>审核意见</span><span>${e(A.verificationReviewReason)}</span></div><div class="flex between"><button type="button" class="btn btn-ghost" onclick="App.viewIdentityStep(2)">返回认证材料</button><button type="button" class="btn btn-primary" onclick="App.viewIdentityStep(4)">签署接入协议</button></div></div></div>`;}
    if(step===4)root.querySelector('.company-main').innerHTML=this.accessAgreementView(A);
    return template.innerHTML;
  },
  setView_basic(){
    const P = DB.profile;
    const A = P.account || {type:'company',firstName:'Victor',lastName:'Wang',email:'victor@mail.com',phone:'',country:'CY',businessType:'',contactType:'telegram',contactValue:''};
    const advertiser = this.advertiserAccessState();
    const LANGS = [['zh-CN','简体中文'],['zh-TW','繁體中文'],['en','English'],['es','Español'],['id','Bahasa Indonesia'],['ru','Русский']];
    const SKINS = ['#5b5bf0','#1f9d76','#2f6fed','#0ea5a3','#d99a00','#e0584b','#8b5cf6','#0f1b2d'];
    const COUNTRIES = [['CN','中国'],['US','美国'],['GB','英国'],['CY','塞浦路斯'],['DE','德国'],['FR','法国'],['ES','西班牙'],['BR','巴西'],['JP','日本'],['SG','新加坡'],['AE','阿联酋'],['OTHER','其他国家 / 地区']];
    const BUSINESSES = [['dating','约会'],['gaming','游戏'],['utilities','工具'],['streaming','流媒体'],['nutra','营养品'],['finance','金融'],['ecommerce','电商'],['other','其他']];
    const CONTACTS = [['telegram','Telegram'],['skype','Skype'],['whatsapp','WhatsApp']];
    const e=v=>this.accountEsc(v||'');
    const joinRejected=advertiser.rejected?.type==='join',verificationRejected=advertiser.rejected?.type==='verification';
    return `
    <section class="card settings-advertiser-entry ${advertiser.rejected?'is-rejected':advertiser.ready?'is-ready':advertiser.pending?'is-pending':''}" aria-labelledby="settingsAdvertiserEntryTitle">
      <span class="settings-advertiser-entry-icon">${svg(I.camp)}</span>
      <div class="settings-advertiser-entry-copy">
        <button type="button" class="settings-advertiser-entry-title" id="settingsAdvertiserEntryTitle" onclick="${advertiser.rejected?"App.openAdvertiserAccess()":advertiser.ready?"App.toast('已绑定广告主体','info')":"App.openAdvertiserAccess()"}"><span>${verificationRejected?'广告主身份认证已拒绝':joinRejected?'广告主加入申请已拒绝':advertiser.ready?this.accountEsc(advertiser.current?.name||A.companyName||'已关联广告主'):advertiser.pending?'广告主绑定申请待确认':'创建或加入广告主主体'}</span>${svg('<path d="m9 18 6-6-6-6"/>')}</button>
        <p>${advertiser.rejected?`审核原因：${e(advertiser.rejected.reason)}`:advertiser.ready?'已满足身份认证前置条件，可继续完成公司主体认证。':advertiser.pending?'管理员确认绑定关系后，方可进行该广告主的身份认证。':'身份认证资料归属于广告主主体，请先完成创建或绑定。'}</p>
      </div>
      <div class="spacer"></div>
      ${advertiser.rejected?`<button type="button" class="btn btn-ghost settings-advertiser-retry-button" onclick="App.openAdvertiserAccess()">${svg(I.link)}重新创建或绑定</button>`:''}
      ${advertiser.current&&!advertiser.rejected?`<button type="button" class="btn btn-ghost advertiser-invite-button" onclick="App.showCurrentAdvertiserInvite()">${svg(I.link)}邀请信息</button>`:''}
    </section>
    <div class="card" style="margin-bottom:18px">
      <div class="card-head"><h3>账户主体信息</h3><div class="spacer"></div><span class="cell-sub">资料来源：注册信息</span></div>
      <div class="card-pad">
        <div class="field">
          <label>账户类型与身份状态</label>
          <div class="flex" style="gap:12px;flex-wrap:wrap"><span class="badge blue">公司账户</span>${verificationRejected?`<span style="display:inline-flex;align-items:center;gap:6px;color:var(--negative);font-size:12.5px;font-weight:650"><i style="width:7px;height:7px;border-radius:50%;background:var(--negative)"></i>认证未通过</span>`:A.identityVerified?`<span style="display:inline-flex;align-items:center;gap:6px;color:var(--positive);font-size:12.5px;font-weight:650"><i style="width:7px;height:7px;border-radius:50%;background:var(--positive)"></i>身份已验证</span>`:'<span style="display:inline-flex;align-items:center;gap:6px;color:var(--warning);font-size:12.5px;font-weight:650"><i style="width:7px;height:7px;border-radius:50%;background:var(--warning)"></i>待认证</span>'}</div>
          <div class="flex between" style="margin-top:12px;gap:16px"><div class="cell-sub">${joinRejected?'广告主加入申请未通过，请根据审核原因重新申请':verificationRejected?'广告主身份认证未通过，请根据审核意见修改后重新提交':A.identityVerified?'公司主体身份认证已完成，可查看认证资料':advertiser.ready?'广告主已关联，请继续完成公司主体认证':'请先创建或绑定广告主，再进行公司主体认证'}</div>${joinRejected?`<button class="btn btn-ghost" onclick="App.openAdvertiserAccess(true)">重新申请加入${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`:verificationRejected?`<button class="btn btn-ghost" onclick="App.go('verification')">重新申请身份认证${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`:A.identityVerified?`<button type="button" class="btn btn-ghost" onclick="App.viewVerifiedIdentity()">${svg(I.eye)}查看身份验证</button>`:advertiser.ready?`<button class="btn btn-primary" style="box-shadow:0 5px 14px rgba(91,91,240,.2)" onclick="App.go('verification')">立即进行身份认证${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`:`<button class="btn btn-ghost" onclick="App.openAdvertiserAccess(true)">先创建或绑定广告主${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</button>`}</div>
        </div>

          <div class="input-row"><div class="field"><label>公司名称 <span class="req">*</span></label><input class="input" id="pfCompany" value="${e(A.companyName)}" placeholder="请输入公司法定名称"></div><div class="field"><label>国家 / 地区 <span class="req">*</span></label><select class="select" id="pfCountry"><option value="">请选择</option>${COUNTRIES.map(x=>`<option value="${x[0]}" ${A.country===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div></div>
          <div class="input-row"><div class="field"><label>公司注册编号 <span class="req">*</span></label><input class="input" id="pfRegNo" value="${e(A.registrationNo)}" placeholder="请输入注册证书编号"></div><div class="field"><label>业务类型 <span class="req">*</span></label><select class="select" id="pfBusiness"><option value="">请选择</option>${BUSINESSES.map(x=>`<option value="${x[0]}" ${A.businessType===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div></div>
          <div class="input-row"><div class="field"><label>联系人名字 <span class="req">*</span></label><input class="input" id="pfFirst" value="${e(A.firstName)}"></div><div class="field"><label>联系人姓氏 <span class="req">*</span></label><input class="input" id="pfLast" value="${e(A.lastName)}"></div></div>
        <div class="input-row"><div class="field"><label>电子邮箱 <span class="req">*</span></label><input class="input" id="pfEmail" type="email" value="${e(A.email)}"></div><div class="field"><label>联系电话 <span class="req">*</span></label><input class="input" id="pfPhone" type="tel" value="${e(A.phone)}" placeholder="如 +357 99 123456"></div></div>
        <div class="input-row"><div class="field"><label>通讯工具 <span class="req">*</span></label><select class="select" id="pfContactType"><option value="">请选择</option>${CONTACTS.map(x=>`<option value="${x[0]}" ${A.contactType===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div class="field"><label>账号 / 号码 <span class="req">*</span></label><input class="input" id="pfContactValue" value="${e(A.contactValue)}"></div></div>
        <div class="divider" style="margin:6px 0 18px"></div>
        <div style="margin-bottom:14px"><b style="font-size:13.5px">税务与地址信息</b><div class="cell-sub" style="margin-top:3px">用于主体认证、账单及税务文件</div></div>
        <div class="input-row"><div class="field"><label>税务识别号 <span class="req">*</span> <span class="field-tip" tabindex="0" aria-label="税务识别号示例" data-tip="税务识别号示例&#10;美国雇主识别号码（EIN）：12-3456789&#10;巴西 CNPJ：12.345.678/0001-90&#10;中国统一社会信用代码：91310108761013272J&#10;增值税号因国家/地区而异，例如：DE123456789">&#9432;</span></label><input class="input" id="pfTaxId" value="${e(A.taxId)}" placeholder="Tax Identification Number"></div><div class="field"><label>增值税号</label><input class="input" id="pfVatNo" value="${e(A.vatNo)}" placeholder="VAT Number"></div></div>
        <div class="input-row"><div class="field"><label>楼号 <span class="req">*</span></label><input class="input" id="pfBuildingNo" value="${e(A.buildingNo)}" placeholder="楼栋或门牌号"></div><div class="field"><label>街道 <span class="req">*</span></label><input class="input" id="pfStreet" value="${e(A.street)}" placeholder="街道名称"></div></div>
        <div class="input-row"><div class="field"><label>州 / 省 <span class="req">*</span></label><input class="input" id="pfState" value="${e(A.state)}"></div><div class="field"><label>城市 <span class="req">*</span></label><input class="input" id="pfCity" value="${e(A.city)}"></div></div>
        <div class="input-row"><div class="field"><label>邮编 <span class="req">*</span></label><input class="input" id="pfPostalCode" value="${e(A.postalCode)}" autocomplete="postal-code"></div><div class="field"></div></div>
        <div class="flex"><button class="btn btn-primary" onclick="App.saveAccountProfile()">${svg(I.check)}保存主体信息</button><span class="cell-sub">关键主体信息变更后可能需要重新认证</span></div>
      </div>
    </div>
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
    </div>`;
  },
  saveAccountProfile(){
    const A=DB.profile.account=DB.profile.account||{};
    const get=id=>(document.getElementById(id)?.value||'').trim();
    const first=get('pfFirst'), last=get('pfLast'), email=get('pfEmail'), phone=get('pfPhone');
    if(!first||!last){ this.toast('请填写完整的姓名信息','info'); return; }
    if(!get('pfCompany')||!get('pfRegNo')){ this.toast('请填写公司名称和注册编号','info'); return; }
    if(!email){ this.toast('请填写电子邮箱','info'); return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ this.toast('邮箱格式不正确','info'); return; }
    if(!phone){ this.toast('请填写联系电话','info'); return; }
    if(!/^\+?[0-9 ()-]{7,20}$/.test(phone)){ this.toast('联系电话格式不正确','info'); return; }
    if(!get('pfBusiness')){ this.toast('请选择业务类型','info'); return; }
    if(!get('pfContactType')||!get('pfContactValue')){ this.toast('请选择通讯工具并填写账号或号码','info'); return; }
    if(!get('pfTaxId')){ this.toast('请填写税务识别号','info'); return; }
    if(!get('pfCountry')||!get('pfBuildingNo')||!get('pfStreet')||!get('pfState')||!get('pfCity')||!get('pfPostalCode')){ this.toast('请完整填写所有必填地址信息','info'); return; }
    Object.assign(A,{firstName:first,lastName:last,email,phone,country:get('pfCountry'),businessType:get('pfBusiness'),contactType:get('pfContactType'),contactValue:get('pfContactValue'),taxId:get('pfTaxId'),vatNo:get('pfVatNo'),buildingNo:get('pfBuildingNo'),street:get('pfStreet'),state:get('pfState'),city:get('pfCity'),postalCode:get('pfPostalCode')});
    Object.assign(A,{type:'company',companyName:get('pfCompany'),registrationNo:get('pfRegNo')});
    this.save(); this.toast('主体信息已保存');
  },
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
  setView_directory(){
    const root=DB.companyDirectory||ORG,centers=root.children||[],deptCount=orgLeaves(root).length,e=value=>this.accountEsc(value);
    return `
      <div class="page-head" style="margin-bottom:14px">
        <div><h2 style="font-size:17px">部门管理</h2><p style="font-size:13px">维护公司的部门层级，供账号归属选择</p></div>
        <div class="spacer"></div>
        <button class="btn btn-subtle btn-sm" onclick="App.editDirectoryNode('root')">${svg(I.edit)}修改公司名称</button>
        <button class="btn btn-primary btn-sm" onclick="App.addDirectoryNode('root')">${svg(I.plus)}新增部门</button>
      </div>
      <div class="card" style="margin-bottom:16px">
        <div class="card-head">
          <span class="biz-ico" style="background:var(--accent-soft);color:var(--accent-strong)">${svg(I.cog)}</span>
          <div><h3>${e(root.name)}</h3><div class="cell-sub">${centers.length} 个一级部门 · ${deptCount} 个下级部门</div></div>
        </div>
      </div>
      <div class="grid cols-2">${centers.map((center,ci)=>`
        <div class="card">
          <div class="card-head">
            <span class="biz-ico" style="background:var(--surface-2);color:var(--accent)">${svg(I.folder)}</span>
            <div><h3>${e(center.name)}</h3><div class="cell-sub">${(center.children||[]).length} 个下级部门</div></div>
            <div class="spacer"></div>
            <button class="icon-btn btn-sm" title="编辑" onclick="App.editDirectoryNode('${ci}')">${svg(I.edit)}</button>
            <button class="icon-btn btn-sm" title="删除" onclick="App.deleteDirectoryNode('${ci}')">${svg(I.trash)}</button>
          </div>
          <div class="card-pad" style="padding-top:4px">
            ${(center.children||[]).map((dept,di)=>`
              <div class="flex" style="gap:10px;padding:10px 0;border-bottom:1px solid var(--border)">
                <span class="dot-status green"></span><span class="cell-main" style="flex:1">${e(dept.name)}</span>
                <button class="icon-btn btn-sm" title="编辑" onclick="App.editDirectoryNode('${ci}.${di}')">${svg(I.edit)}</button>
                <button class="icon-btn btn-sm" title="删除" onclick="App.deleteDirectoryNode('${ci}.${di}')">${svg(I.trash)}</button>
              </div>`).join('')||`<div class="empty" style="padding:22px 0">暂无部门</div>`}
            <button class="btn btn-subtle btn-sm" style="width:100%;justify-content:center;margin-top:12px" onclick="App.addDirectoryNode('${ci}')">${svg(I.plus)}新增下级部门</button>
          </div>
        </div>`).join('')||`<div class="card card-pad"><div class="empty">暂无部门，请先新增</div></div>`}
      </div>`;
  },
  directoryNode(path){
    const root=DB.companyDirectory||ORG;
    if(path==='root')return root;
    return String(path).split('.').reduce((node,index)=>node?.children?.[Number(index)],root);
  },
  addDirectoryNode(parentPath){
    const parent=this.directoryNode(parentPath);if(!parent)return;
    const label=parentPath==='root'?'部门':'下级部门',e=value=>this.accountEsc(value);
    this.modal(`<div class="modal-head"><div><h3>新增${label}</h3><p>上级：${e(parent.name)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="field"><label>${label}名称 <span class="req">*</span></label><input class="input" id="directoryName" placeholder="请输入${label}名称"></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.saveDirectoryNode('add','${parentPath}')">${svg(I.check)}保存</button></div>`);
  },
  editDirectoryNode(path){
    const node=this.directoryNode(path);if(!node)return;
    const label=path==='root'?'公司':(String(path).includes('.')?'下级部门':'部门'),e=value=>this.accountEsc(value);
    this.modal(`<div class="modal-head"><div><h3>编辑${label}</h3><p>${e(node.name)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="field"><label>${label}名称 <span class="req">*</span></label><input class="input" id="directoryName" value="${e(node.name)}"></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.saveDirectoryNode('edit','${path}')">${svg(I.check)}保存</button></div>`);
  },
  saveDirectoryNode(mode,path){
    const input=document.getElementById('directoryName');if(!this.validateRequired([[input,'名称']]))return;
    const name=input.value.trim(),node=this.directoryNode(path);if(!node)return;
    if(mode==='add'){
      node.children=node.children||[];
      if(node.children.some(child=>child.name===name)){this.toast('同级部门名称已存在','warn');return;}
      node.children.push({name});
      this.recordOperation?.('新增部门',name);
    }else{
      const oldName=node.name;node.name=name;
      DB.accounts.forEach(account=>{if(account.dept===oldName)account.dept=name;});
      if(this.orgSel===oldName)this.orgSel=name;
      this.recordOperation?.('编辑部门',`${oldName} → ${name}`);
    }
    this.save();this.closeModal();this.renderSetTab('directory');this.toast('部门管理已保存');
  },
  deleteDirectoryNode(path){
    const node=this.directoryNode(path);if(!node)return;
    const childCount=orgLeaves(node).length,assigned=DB.accounts.filter(account=>orgLeaves(node).includes(account.dept)).length,e=value=>this.accountEsc(value);
    if(assigned){
      this.modal(`<div class="modal-head"><div><h3>无法删除部门</h3><p>${e(node.name)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="doc-note">该部门及其下级部门关联了 <b>${assigned}</b> 个账号。请先在“账号配置”中调整账号的所属部门，再执行删除。</div></div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">我知道了</button></div>`);return;
    }
    this.modal(`<div class="modal-head"><div><h3>删除部门</h3><p>${e(node.name)}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="cell-sub">删除后无法恢复${node.children?.length?`，同时会删除其下 ${childCount} 个部门`:''}。确定继续吗？</div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-danger" onclick="App.confirmDeleteDirectoryNode('${path}')">${svg(I.trash)}确认删除</button></div>`);
  },
  confirmDeleteDirectoryNode(path){
    const parts=String(path).split('.'),index=Number(parts.pop()),parent=this.directoryNode(parts.length?parts.join('.'):'root'),removed=parent?.children?.[index];if(!removed)return;
    parent.children.splice(index,1);this.recordOperation?.('删除部门',removed.name);
    this.save();this.closeModal();this.renderSetTab('directory');this.toast('部门已删除');
  },
  setView_security(){
    return `
    <div class="card set-form" style="margin-bottom:18px">
      <div class="card-head"><h3>修改密码</h3><div class="spacer"></div><span class="cell-sub">当前账号：victor</span></div>
      <div class="card-pad">
        <div class="field"><label>当前密码</label><input class="input" id="pw-old" type="password" placeholder="输入当前登录密码"></div>
        <div class="field"><label>新密码</label><input class="input" id="pw-new" type="password" placeholder="8 位以上，含字母与数字"></div>
        <div class="field"><label>确认新密码</label><input class="input" id="pw-confirm" type="password" placeholder="再次输入新密码"></div>
        <div class="cell-sub" style="margin-bottom:14px">密码须至少 8 位，包含大小写字母及数字</div>
        <div class="flex"><div class="spacer"></div><button class="btn btn-primary" onclick="App.submitChangePwd()">${svg(I.check)}确认修改</button></div>
      </div>
    </div>
    <div class="card set-form">
      <div class="card-head"><h3>演示数据管理</h3><div class="spacer"></div><span class="badge amber">仅限原型环境</span></div>
      <div class="card-pad"><div class="flex between" style="gap:24px;align-items:center"><div><b style="font-size:13.5px">重置演示数据</b><div class="cell-sub" style="margin-top:5px;line-height:1.7">清除当前 DSP 的本地演示修改，并恢复账户、充值、认证与投放数据的初始状态。</div></div><button class="btn btn-danger" style="flex-shrink:0" onclick="App.confirmResetData()">${svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')}重置演示数据</button></div></div>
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
  setAccountPanel(panel){
    this.accountPanel=panel==='review'?'review':'list';
    this.renderSetTab('accounts');
  },
  joinRequestStatusBadge(status){
    return status==='approved'?'<span class="badge green">已通过</span>':status==='rejected'?'<span class="badge red">已拒绝</span>':'<span class="badge amber">待审核</span>';
  },
  setView_accounts(){
    const requests=DB.memberJoinRequests||[],pending=requests.filter(item=>item.status==='pending').length,review=this.accountPanel==='review',e=value=>this.accountEsc(value||'—');
    const reviewRows=requests.map(item=>`<tr><td><div class="cell-main">${e(item.email||item.account)}</div><div class="cell-sub">${e(item.name)}</div></td><td>${e(item.source||'邀请码 / 邀请链接')}</td><td><div class="cell-main">${e(item.advertiserName)}</div><div class="cell-sub mono">${e(item.advertiserId)}</div></td><td class="mono cell-sub">${e(item.appliedAt)}</td><td>${this.joinRequestStatusBadge(item.status)}</td><td class="act">${item.status==='pending'?`<button class="btn btn-ghost btn-sm" onclick="App.openJoinReview('${e(item.id)}')">审核</button>`:'<span class="cell-sub">已处理</span>'}</td></tr>`).join('');
    return `
      <div class="card">
        <div class="card-head" style="flex-wrap:wrap;gap:12px"><div><div class="flex" style="gap:8px"><h3>账号配置</h3>${review?`<span class="badge amber">${pending} 项待审核</span>`:`<span class="badge gray" id="accountCount">${DB.accounts.length} 个账号</span>`}</div><div class="cell-sub" style="margin-top:4px">统一管理成员的部门归属、角色权限和账号状态</div></div><div class="spacer"></div><div class="segment" style="margin:0"><button class="${review?'':'active'}" onclick="App.setAccountPanel('list')">账号列表</button><button class="${review?'active':''}" onclick="App.setAccountPanel('review')">加入审核${pending?` · ${pending}`:''}</button></div>${review?'':`<input class="input" id="accountSearch" style="width:220px;max-width:100%" placeholder="搜索邮箱/账号、部门或角色" oninput="App.renderAccounts()"><button class="btn btn-primary btn-sm" onclick="App.openAccount()">${svg(I.plus)}新建账号</button>`}</div>
        ${review?`<div class="table-wrap"><table><thead><tr><th>申请账号</th><th>加入方式</th><th>广告主主体</th><th>申请时间</th><th>状态</th><th class="act">操作</th></tr></thead><tbody>${reviewRows||`<tr><td colspan="6"><div class="empty">暂无加入审核申请</div></td></tr>`}</tbody></table></div>`:`<div class="table-wrap"><table><thead><tr><th>邮箱/账号</th><th>所属部门</th><th>角色</th><th>岗位类型</th><th>状态</th><th>创建时间</th><th class="act">操作</th></tr></thead><tbody id="acctBody"></tbody></table></div>`}
      </div>`;
  },
  openJoinReview(id){
    const request=(DB.memberJoinRequests||[]).find(item=>item.id===id);if(!request||request.status!=='pending')return;
    const root=DB.companyDirectory||ORG,e=value=>this.accountEsc(value||'—'),role=DB.roles[1]?.name||DB.roles[0]?.name||'',dept=orgLeaves(root)[0]||root.name;
    this.modal(`<div class="modal-head"><div><h3>审核加入申请</h3><p>${e(request.email||request.account)} · ${e(request.source||'邀请码 / 邀请链接')}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="form-section" style="margin-top:0"><div class="kv-row"><span class="kv-k">申请账号</span><span class="kv-v">${e(request.email||request.account)}</span></div><div class="kv-row"><span class="kv-k">广告主主体</span><span class="kv-v">${e(request.advertiserName)}</span></div><div class="kv-row"><span class="kv-k">申请时间</span><span class="kv-v mono">${e(request.appliedAt)}</span></div></div><div class="input-row"><div class="field"><label>角色 <span class="req">*</span></label><select class="select" id="joinRole">${DB.roles.map(item=>`<option ${item.name===role?'selected':''}>${e(item.name)}</option>`).join('')}</select></div><div class="field"><label>岗位类型 <span class="req">*</span></label><select class="select" id="joinPost"><option>管理岗</option><option selected>普通岗</option></select></div></div><div class="input-row"><div class="field"><label>所属部门 <span class="req">*</span></label><select class="select" id="joinDept">${orgDeptOptions(dept)}</select></div><div class="field"><label>状态 <span class="req">*</span></label><select class="select" id="joinStatus"><option value="active">启用</option><option value="paused">禁用</option></select></div></div><div class="field"><label>审核原因 <span class="cell-sub">拒绝时必填</span></label><textarea class="input" id="joinReviewReason" rows="3" placeholder="请填写审核说明；拒绝时请说明具体原因">${e(request.reviewReason||'')}</textarea></div></div><div class="modal-foot"><button class="btn btn-danger" onclick="App.rejectJoinRequest('${e(id)}')">拒绝</button><div class="spacer"></div><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.approveJoinRequest('${e(id)}')">${svg(I.check)}通过并创建账号</button></div>`,true);
  },
  updateJoinUser(request,status,assignments={}){
    const key=String(request.email||request.account||'').toLowerCase();
    try{const users=JSON.parse(localStorage.getItem('54ads_users_dsp')||'{}');if(users[key])Object.assign(users[key],{advertiserJoinStatus:status,advertiserId:request.advertiserId,advertiserName:request.advertiserName,advertiserJoinReason:request.reviewReason||'',...assignments});localStorage.setItem('54ads_users_dsp',JSON.stringify(users));}catch(error){}
    const account=DB.profile?.account||{};if(String(account.email||'').toLowerCase()===key){account.advertiserJoinStatus=status;account.pendingAdvertiserId=request.advertiserId||'';account.pendingAdvertiserName=request.advertiserName||'';account.advertiserJoinReason=request.reviewReason||'';}
  },
  approveJoinRequest(id){
    const request=(DB.memberJoinRequests||[]).find(item=>item.id===id);if(!request||request.status!=='pending')return;
    const email=String(request.email||request.account||'').trim(),role=document.getElementById('joinRole')?.value||'',post=document.getElementById('joinPost')?.value||'',dept=document.getElementById('joinDept')?.value||'',status=document.getElementById('joinStatus')?.value||'active',reviewReason=document.getElementById('joinReviewReason')?.value.trim()||'';
    if(!role||!post||!dept){this.toast('请完整配置角色、岗位类型和部门','warn');return;}
    let account=DB.accounts.find(item=>String(item.email||item.user||'').toLowerCase()===email.toLowerCase());
    const data={name:email,user:email,email,role,post,dept,status,created:new Date().toISOString().slice(0,10)};
    if(account)Object.assign(account,data);else DB.accounts.unshift(data);
    Object.assign(request,{status:'approved',role,post,dept,accountStatus:status,reviewReason,reviewedAt:new Date().toLocaleString('sv-SE').slice(0,16),reviewer:DB.profile?.account?.email||'广告主管理员'});
    DB.advertiserMemberships=DB.advertiserMemberships||[];let membership=DB.advertiserMemberships.find(item=>item.id===request.advertiserId);if(!membership){membership={id:request.advertiserId,name:request.advertiserName||'广告主主体',role:'成员',status:'active',created:new Date().toISOString().slice(0,10),memberAccounts:[]};DB.advertiserMemberships.unshift(membership);}membership.memberAccounts=membership.memberAccounts||[];if(!membership.memberAccounts.includes(email))membership.memberAccounts.push(email);
    this.updateJoinUser(request,'approved',{role,post,dept,status});
    this.save();this.closeModal();this.accountPanel='review';this.renderSetTab('accounts');this.toast('加入申请已通过，账号配置已生效');
  },
  rejectJoinRequest(id){
    const request=(DB.memberJoinRequests||[]).find(item=>item.id===id);if(!request||request.status!=='pending')return;
    const reason=document.getElementById('joinReviewReason')?.value.trim()||'';
    if(!reason){this.toast('请填写拒绝原因','warn');document.getElementById('joinReviewReason')?.focus();return;}
    Object.assign(request,{status:'rejected',reviewReason:reason,reviewedAt:new Date().toLocaleString('sv-SE').slice(0,16),reviewer:DB.profile?.account?.email||'广告主管理员'});
    this.updateJoinUser(request,'rejected');
    this.save();this.closeModal();this.accountPanel='review';this.renderSetTab('accounts');this.toast('加入申请已拒绝');
  },
  renderAccounts(){
    const input=document.getElementById('accountSearch'),kw=(input?.value||'').trim().toLowerCase();
    const rows=DB.accounts.filter(account=>!kw||[account.email,account.user,account.dept,account.role,account.post].some(value=>String(value||'').toLowerCase().includes(kw)));
    const st = s => s==='active'
      ? '<span class="badge green"><span class="dot-status green"></span>启用</span>'
      : '<span class="badge gray"><span class="dot-status gray"></span>禁用</span>';
    const count=document.getElementById('accountCount');if(count)count.textContent=`${rows.length} 个账号`;
    document.getElementById('acctBody').innerHTML = rows.map(a=>`
      <tr><td class="cell-main">${this.accountEsc(a.email||a.user)}</td><td>${this.accountEsc(a.dept||'—')}</td><td><span class="badge blue">${this.accountEsc(a.role)}</span></td><td>${this.accountEsc(a.post)}</td><td>${st(a.status)}</td><td class="mono cell-sub">${this.accountEsc(a.created)}</td>
      <td class="act"><div class="t-actions"><button class="icon-btn btn-sm" title="编辑" onclick="App.openAccount('${a.user}')">${svg(I.edit)}</button></div></td></tr>`).join('')
      || `<tr><td colspan="7"><div class="empty">${svg(I.cog)}<div>${kw?'未找到匹配的账号':'暂无账号'}</div></div></td></tr>`;
  },
  openRole(id){
    const ALL = ['仪表盘','广告计划','广告创意','数据报表','数据报表(只读)','财务账单','成员管理','角色配置'];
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
  openAccount(user){
    const root=DB.companyDirectory||ORG;
    if(!user){
      const dept=orgLeaves(root)[0]||root.name;
      this.accountWiz={step:1,role:DB.roles[1]?.name||DB.roles[0]?.name||'',post:'普通岗',dept,status:'active',email:'',telegram:'',pwd:this.accountGenPwd(),sendMail:true};
      this.renderAccountWiz(); return;
    }
    const a = user ? DB.accounts.find(x=>x.user===user) : {user:'', role:DB.roles[1].name, post:'普通岗', status:'active', dept:orgLeaves(root)[0]||root.name};
    this.modal(`
      <div class="modal-head"><div><h3>${user?'编辑账号':'新建账号'}</h3><p>分配角色、岗位与部门</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <input type="hidden" id="aUserOld" value="${user||''}">
        <div class="input-row">
          <div class="field"><label>邮箱/账号 <span class="req">*</span></label><input class="input" type="email" id="aEmail" value="${this.accountEsc(a.email||a.user||'')}" placeholder="name@company.com"></div>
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
    if(w.step===2) return `<div class="form-section"><div class="doc-note">邮箱将同时作为登录账号。请确认邮箱和临时密码，首次登录后应及时修改密码。</div>
      <div class="field"><label>邮箱/账号 <span class="req">*</span></label><input class="input" type="email" id="awEmail" value="${esc(w.email)}" placeholder="name@company.com"></div>
      <div class="field"><label>Telegram 账号</label><input class="input" id="awTelegram" value="${esc(w.telegram)}" placeholder="如：@username"></div>
      <div class="field"><label>临时密码 <span class="req">*</span></label><div class="input-row"><input class="input mono" id="awPwd" value="${esc(w.pwd)}" readonly><button class="btn btn-subtle" onclick="App.copy(document.getElementById('awPwd').value,this)">${svg(I.copy)}复制</button><button class="btn btn-subtle" onclick="App.regenAccountPwd()">重新生成</button></div></div>
      <div class="switch-row"><div><b>发送开通邮件</b><div class="cell-sub">邮箱/账号、临时密码与安全提示将发送至该邮箱</div></div><label class="switch"><input type="checkbox" id="awMail" ${w.sendMail?'checked':''}><span></span></label></div>
    </div>`;
    return `<div class="form-section"><div style="display:flex;gap:14px;padding:16px;border:1px solid rgba(217,154,0,.28);border-radius:12px;background:rgba(217,154,0,.08)"><span style="width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:10px;background:rgba(217,154,0,.14);color:var(--warning)">${svg('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>')}</span><div><b>请确认开通信息</b><div class="cell-sub" style="margin-top:6px;line-height:1.7">确认后账号将立即创建并获得对应角色权限，请仔细核对邮箱/账号和权限信息。</div></div></div>
      <div class="card" style="box-shadow:none"><div class="card-pad"><div class="kv-row"><span class="kv-k">角色</span><span class="kv-v">${esc(w.role)}</span></div><div class="kv-row"><span class="kv-k">岗位类型</span><span class="kv-v">${esc(w.post)}</span></div><div class="kv-row"><span class="kv-k">所属部门</span><span class="kv-v">${esc(w.dept)}</span></div><div class="kv-row"><span class="kv-k">账号状态</span><span class="kv-v">${w.status==='active'?'启用':'禁用'}</span></div><div class="kv-row"><span class="kv-k">邮箱/账号</span><span class="kv-v mono">${esc(w.email)}</span></div><div class="kv-row"><span class="kv-k">Telegram 账号</span><span class="kv-v">${esc(w.telegram||'—')}</span></div><div class="kv-row"><span class="kv-k">临时密码</span><span class="kv-v mono">${esc(w.pwd)}</span></div><div class="kv-row"><span class="kv-k">开通邮件</span><span class="kv-v">${w.sendMail?'开通后发送':'不发送'}</span></div></div></div>
    </div>`;
  },
  renderAccountWiz(){
    const w=this.accountWiz, steps=['基本信息','管理员信息','开通确认'];
    this.modal(`<div class="modal-head"><div><h3>新建账号</h3><p>第 ${w.step} / 3 步 · ${steps[w.step-1]}</p></div><div class="spacer"></div><button class="icon-btn" onclick="App.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="steps" style="padding:0 24px;margin:18px 0 4px">${steps.map((s,i)=>{const n=i+1;return `<div class="step ${n<w.step?'done':''} ${n===w.step?'active':''}"><span class="s-num">${n<w.step?svg(I.check):n}</span><span class="s-label">${s}</span>${n<3?'<span class="s-line"></span>':''}</div>`;}).join('')}</div><div class="modal-body">${this.accountWizBody()}</div>
      <div class="modal-foot">${w.step===1?'<button class="btn btn-ghost" onclick="App.closeModal()">取消</button>':'<button class="btn btn-ghost" onclick="App.accountWizNav(-1)">上一步</button>'}<div class="spacer"></div>${w.step<3?`<button class="btn btn-primary" onclick="App.accountWizNav(1)">下一步</button>`:`<button class="btn btn-primary" onclick="App.saveNewAccountWiz()">${svg(I.check)}确认开通</button>`}</div>`,true);
  },
  readAccountWiz(){ const w=this.accountWiz;if(w.step===1){w.role=document.getElementById('awRole').value;w.post=document.getElementById('awPost').value;w.dept=document.getElementById('awDept').value;w.status=document.getElementById('awStatus').value;}else if(w.step===2){w.email=(document.getElementById('awEmail').value||'').trim();w.user=w.email;w.name=w.email;w.telegram=(document.getElementById('awTelegram')?.value||'').trim();w.pwd=(document.getElementById('awPwd').value||'').trim();w.sendMail=!!document.getElementById('awMail').checked;} },
  accountWizNav(d){ this.readAccountWiz();const w=this.accountWiz;if(d>0&&w.step===2){if(!w.email||!w.pwd){this.toast('请完善邮箱/账号与临时密码','info');return;}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(w.email)){this.toast('邮箱/账号格式不正确','info');return;}const account=w.email.toLowerCase();if(DB.accounts.some(a=>String(a.email||a.user||'').toLowerCase()===account)){this.toast('该邮箱/账号已存在','info');return;}}w.step=Math.max(1,Math.min(3,w.step+d));this.renderAccountWiz(); },
  regenAccountPwd(){ this.accountWiz.pwd=this.accountGenPwd();const el=document.getElementById('awPwd');if(el)el.value=this.accountWiz.pwd; },
  saveNewAccountWiz(){ const w=this.accountWiz,account=String(w.email||'').toLowerCase();if(DB.accounts.some(a=>String(a.email||a.user||'').toLowerCase()===account)){this.toast('该邮箱/账号已存在','info');return;}DB.accounts.unshift({name:w.email,user:w.email,role:w.role,post:w.post,dept:w.dept,status:w.status,email:w.email,telegram:w.telegram,tempPwd:w.pwd,mailSent:w.sendMail,created:'2026-07-15'});this.save();this.closeModal();this.renderAccounts();this.toast(w.sendMail?'账号已开通，登录信息邮件已发送':'账号已开通'); },
  saveAccount(){
    const old = document.getElementById('aUserOld').value;
    const email=(document.getElementById('aEmail')?.value||'').trim();
    const telegram=(document.getElementById('aTelegram')?.value||'').trim();
    if(!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ this.toast('请填写有效的邮箱/账号','info'); return; }
    if(DB.accounts.some(a=>a.user!==old&&String(a.email||a.user||'').toLowerCase()===email.toLowerCase())){this.toast('该邮箱/账号已存在','info');return;}
    const data = {name:email,user:email,email,telegram,role:document.getElementById('aRole').value, post:document.getElementById('aPost').value, dept:document.getElementById('aDept').value, status:document.getElementById('aStatus').value};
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
    if(this['after_'+this.cur]) this['after_'+this.cur]();
    this.toast('皮肤颜色已应用');
  },
  saveBasic(){
    const company=(document.getElementById('bCompany').value||'').trim();
    DB.profile.company = company||'54Ads';
    DB.profile.lang = document.getElementById('bLang').value;
    this.save();
    if(window.Branding) Branding.apply(DB.profile);
    this.toast('基本信息已保存');
  },
};

document.addEventListener('DOMContentLoaded', ()=>App.init());

/* ===== RTA advertiser view demo ===== */
(()=>{
  const A=App;
  A.ensureRtaDemo=function(){
    if(DB.rtaManagedByOps!==true)DB.rta={enabled:false,configs:[]};
    if(!DB.rta)DB.rta={enabled:false,configs:[]};
    DB.rta.configs=DB.rta.configs||[];
  };
  const oldLoad=A.load;
  A.load=function(){oldLoad.call(this);this.ensureRtaDemo();this.save();};
  A.setView_rta=function(){
    this.ensureRtaDemo();const rta=DB.rta||{},config=rta.configs?.[0],metrics=config?.metrics||{requests:0,hitRate:0,allowRate:0,timeoutRate:0,p95:0};
    if(!config)return `<div class="card card-pad"><div class="empty"><div>RTA 尚未开通</div><p>请联系运营人员提供国家、Endpoint 和客户参数。</p></div></div>`;
    return `<div class="rta-dsp-stack"><section class="card rta-dsp-hero"><div class="card-pad"><div class="rta-dsp-hero-main"><span class="rta-dsp-mark">RTA</span><div><div class="flex" style="gap:8px;align-items:center"><h2>Real-Time Audience</h2><span class="badge ${rta.enabled&&config.status==='active'?'green':'gray'}">${rta.enabled&&config.status==='active'?'已开通':'已停用'}</span></div><p>在广告请求进入竞价前，通过客户 RTA 判断设备是否可以参与投放。</p></div></div><button class="btn btn-ghost" onclick="App.testDspRta()">测试连接</button></div></section><div class="rta-dsp-metrics"><div class="card"><span>近 24 小时请求</span><b>${Number(metrics.requests||0).toLocaleString()}</b><small>进入 RTA 判断的请求</small></div><div class="card"><span>缓存命中率</span><b>${metrics.hitRate}%</b><small>未请求远端即完成判断</small></div><div class="card"><span>RTA 放行率</span><b>${metrics.allowRate}%</b><small><code>target = true</code> 的比例</small></div><div class="card"><span>超时率</span><b>${metrics.timeoutRate}%</b><small>超过 ${config.timeout} ms 的请求</small></div></div><section class="card"><div class="card-head"><div><h3>已开通配置</h3><p class="cell-sub">配置由 OPS 运营人员维护，密钥仅脱敏展示。</p></div><div class="spacer"></div><span class="badge green">运行中</span></div><div class="card-pad"><div class="rta-config-grid"><div><span>配置名称</span><b>${config.name}</b></div><div><span>策略名称</span><b>${config.strategyName||config.country||'—'}</b></div><div class="wide"><span>Endpoint</span><b class="mono">${config.endpoint}</b></div><div><span>package_name</span><b class="mono">${config.packageName}</b></div><div><span>user</span><b class="mono">${config.user}</b></div><div><span>token</span><b class="mono">${config.tokenMasked}</b></div><div><span>超时阈值</span><b>${config.timeout} ms</b></div><div><span>QPS 上限</span><b>${config.qps}</b></div><div><span>放行缓存</span><b>${config.positiveTtl} 秒</b></div><div><span>不放行缓存</span><b>${config.negativeTtl} 秒</b></div></div><div class="rta-flow"><div><span>1</span><b>请求进入</b><small>使用设备与应用信息生成缓存键</small></div><i>→</i><div><span>2</span><b>查询缓存</b><small>命中后直接返回放行结果</small></div><i>→</i><div><span>3</span><b>RTA 判断</b><small>未命中时请求客户 Endpoint</small></div><i>→</i><div><span>4</span><b>参与竞价</b><small>仅 <code>code=0, target=true</code> 继续</small></div></div></div></section><div class="notice info">RTA 只决定该次请求是否参与竞价，不改变广告组的预算、出价和审核状态。启用后请在广告组中选择对应 RTA 配置。</div></div>`;
  };
  A.testDspRta=function(){const config=DB.rta?.configs?.[0];if(!config){this.toast('RTA 尚未开通','warn');return;}config.lastChecked=new Date().toLocaleString('sv-SE').slice(0,16);config.status='active';this.save();this.renderSetTab('rta');this.toast('连接测试通过：47 ms');};
  const style=document.createElement('style');style.textContent=`.rta-dsp-stack{display:grid;gap:16px}.rta-dsp-hero .card-pad{display:flex;align-items:center;gap:18px}.rta-dsp-hero-main{display:flex;align-items:center;gap:14px;flex:1}.rta-dsp-mark{width:54px;height:54px;display:grid;place-items:center;border-radius:15px;background:linear-gradient(145deg,var(--accent),#7c6cf4);color:#fff;font-weight:800;letter-spacing:.08em;box-shadow:0 10px 24px rgba(91,91,240,.2)}.rta-dsp-hero h2{font-size:19px}.rta-dsp-hero p{margin-top:5px;color:var(--muted)}.rta-dsp-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.rta-dsp-metrics .card{padding:16px}.rta-dsp-metrics span,.rta-config-grid span{display:block;color:var(--muted);font-size:12px}.rta-dsp-metrics b{display:block;margin:8px 0 5px;font-size:24px}.rta-dsp-metrics small{color:var(--muted)}.rta-config-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border:1px solid var(--line);border-radius:12px;overflow:hidden}.rta-config-grid>div{padding:14px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);min-width:0}.rta-config-grid .wide{grid-column:span 2}.rta-config-grid b{display:block;margin-top:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rta-flow{display:flex;align-items:stretch;gap:10px;margin-top:16px}.rta-flow>div{flex:1;padding:13px;border-radius:12px;background:var(--soft);border:1px solid var(--line)}.rta-flow>div>span{width:24px;height:24px;display:grid;place-items:center;border-radius:8px;background:var(--accent-soft);color:var(--accent);font-weight:700}.rta-flow b,.rta-flow small{display:block;margin-top:7px}.rta-flow small{color:var(--muted);line-height:1.5}.rta-flow>i{display:grid;place-items:center;color:var(--muted)}@media(max-width:980px){.rta-dsp-metrics,.rta-config-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.rta-flow{display:grid;grid-template-columns:1fr 1fr}.rta-flow>i{display:none}}`;document.head.append(style);
})();
