/* T1 广告投放模块：封装业务控制器，接入 Admarq 广告计划。 */
((HostApp, HostDB) => {
/* ===================================================================
   HilltopAds · DSP 广告主平台  交互逻辑
   纯前端模拟数据
   =================================================================== */

const I = {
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
  banner:{name:'横幅 Banner', ico:I.banner, color:'#d99a00'},
  link:  {name:'直链 Direct Link', ico:I.link, color:'#64748b'},
  // —— App / H5 专属广告格式（与 SSP 端保持一致）——
  mbanner:{name:'移动标准横幅 320×50 · 300×50 · 300×100 · 320×100', ico:I.banner, color:'#d99a00'},
  bbanner:{name:'大图横幅 700×300 · 720×150 · 720×90', ico:I.bbanner, color:'#2f6fed'},
  rect:   {name:'矩形广告 300×250 · 336×280', ico:I.rect, color:'#1f9d76'},
  micon:  {name:'图标广告 200×200 · 150×150 · 110×110', ico:I.micon, color:'#8b5cf6'},
  feed:   {name:'图片信息流 700×300 · 512×512 · 240×320 · 720×150', ico:I.feed, color:'#e0584b'},
  splashimg:{name:'开屏图片 750×1624 · 750×1334 · 720×1280 · 1080×1920', ico:I.splash, color:'#0ea5a3'},
  text:   {name:'文字广告 最多 300 字', ico:I.text, color:'#64748b'},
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
I.x = '<path d="M18 6 6 18M6 6l12 12"/>';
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
  return (ORG.children || []).map(parent => `
    <optgroup label="${parent.name}">
      ${(parent.children || []).map(child => `<option value="${child.name}" ${child.name===selected?'selected':''}>└─ ${child.name}</option>`).join('')}
    </optgroup>`).join('');
}
const fmtNum = n => n.toLocaleString('en-US');
const fmtK = n => n>=1e6 ? (n/1e6).toFixed(2)+'M' : n>=1e3 ? (n/1e3).toFixed(1)+'K' : n;
function cssVar(v){ return getComputedStyle(document.body).getPropertyValue(v).trim(); }
function creativeThumb(a){
  if(a.fmt==='text'||a.kind==='text')return `<span class="creative-thumb" role="img" aria-label="文字创意" style="display:inline-grid;place-items:center;background:var(--surface-2);color:var(--text-2)">${svg(I.text)}</span>`;
  const preview=DB.assetFiles.find(f=>f.id===a.assetId)?.preview;if(preview)return `<img class="creative-thumb" src="${preview}" alt="创意素材预览">`;
  const byCampaign={'C-1002':'automotive.jpg','C-1003':'gaming.jpg','C-1004':'shopping.jpg','C-1005':'gaming.jpg'};
  const byFormat={splashimg:'automotive.jpg',reward:'gaming.jpg',native:'shopping.jpg',feed:'shopping.jpg',video:'brand.jpg'};
  const f=DB.assetFiles.find(x=>x.id===a.assetId);const file=(f?(f.dim==='1080×1920'?'automotive.jpg':'shopping.jpg'):null)||byCampaign[a.camp]||byFormat[a.fmt]||'brand.jpg';
  return `<img class="creative-thumb" src="assets/creative-images/${file}" alt="${a.name}创意图片">`;
}

const DB = {
  "balance": 8420.5,
  "meta": {
    "schemaVersion": 14,
    "scenario": "T1 P0 全状态评审场景",
    "seededAt": "2026-08-26"
  },
  "uiState": {
    "lastPage": "dash",
    "updatedAt": null,
    "planListView": "rtb"
  },
  "auditLogs": [
    {
      "id": "LOG-1",
      "time": "2026-08-14 09:15",
      "actor": "Amy Chen",
      "action": "提交充值凭证",
      "target": "RC-4002",
      "result": "待审核"
    }
  ],
  "profile": {
    "company": "T1 Ads",
    "lang": "zh-CN",
    "logo": "",
    "accent": "#5b5bf0"
  },
  "campaigns": [
    {
      "id": "C-1001",
      "scenario": "standard",
      "name": "T1 夏季增长｜欧洲信息流获客",
      "alias": "欧洲信息流获客",
      "mode": "rtb",
      "placement": "Web / H5 信息流",
      "period": "2026-08-01 至 2026-08-31",
      "duration": "fixed",
      "start": "2026-08-01",
      "end": "2026-08-31",
      "fmt": "feed",
      "model": "CPM",
      "bid": 2.4,
      "status": "active",
      "spend": 1560.8,
      "imps": 680000,
      "clicks": 5440,
      "conv": 420,
      "geo": [
        "🇩🇪 德国",
        "🇫🇷 法国"
      ],
      "inv": [
        "web",
        "h5"
      ],
      "budget": 5000,
      "totalBudget": 5000,
      "owner": "Amy Chen"
    },
    {
      "id": "C-1011",
      "scenario": "state-case",
      "name": "巴西市场拉新｜待补充创意",
      "alias": "巴西拉新",
      "mode": "rtb",
      "placement": "App / H5 图片信息流",
      "period": "2026-08-18 至 2026-09-18",
      "duration": "fixed",
      "start": "2026-08-18",
      "end": "2026-09-18",
      "fmt": "feed",
      "model": "CPM",
      "status": "active",
      "spend": 0,
      "imps": 0,
      "clicks": 0,
      "budget": 3000,
      "totalBudget": 3000,
      "owner": "Amy Chen"
    }
  ],
  "adGroups": [
    {
      "id": "G-2001",
      "scenario": "standard",
      "camp": "C-1001",
      "name": "德国与法国｜Web/H5 信息流",
      "periodType": "fixed",
      "start": "2026-08-01",
      "end": "2026-08-31",
      "pace": "even",
      "budget": 5000,
      "spend": 1560.8,
      "dailyCap": 200,
      "bidType": "CPM",
      "bid": 2.4,
      "geo": "德国、法国",
      "device": "不限",
      "format": "feed",
      "inventory": "Web / H5 优质信息流",
      "status": "active"
    },
    {
      "id": "G-2011",
      "scenario": "state-case",
      "camp": "C-1011",
      "name": "巴西｜App/H5 信息流",
      "start": "2026-08-18",
      "end": "2026-09-18",
      "format": "feed",
      "inventory": "App / H5 图片信息流",
      "status": "active",
      "budget": 3000,
      "bidType": "CPM",
      "bid": 1.8,
      "geo": "巴西",
      "device": "不限"
    }
  ],
  "creatives": [
    {
      "id": "CR-3001",
      "scenario": "standard",
      "name": "欧洲信息流主图 A",
      "group": "德国与法国｜Web/H5 信息流",
      "groupId": "G-2001",
      "assetId": "F-1",
      "fmt": "feed",
      "kind": "image",
      "size": "1200×628",
      "camp": "C-1001",
      "headline": "让增长触达更多用户",
      "description": "面向欧洲市场的高质量流量",
      "landing": "https://www.t1t1.com/growth",
      "imps": 410000,
      "clicks": 3280,
      "ctr": 0.8,
      "status": "active",
      "version": 2,
      "created": "2026-08-01"
    },
    {
      "id": "CR-3002",
      "scenario": "standard",
      "name": "欧洲信息流主图 B",
      "group": "德国与法国｜Web/H5 信息流",
      "groupId": "G-2001",
      "assetId": "F-2",
      "fmt": "feed",
      "kind": "image",
      "size": "1200×628",
      "camp": "C-1001",
      "headline": "开启全球增长",
      "description": "覆盖 Web 与 H5 优质资源",
      "landing": "https://www.t1t1.com/global",
      "imps": 270000,
      "clicks": 2160,
      "ctr": 0.8,
      "status": "active",
      "version": 1,
      "created": "2026-08-02"
    }
  ],
  "txns": [
    {
      "id": "TX-4001",
      "date": "2026-08-01",
      "type": "充值",
      "method": "USDT · TRC20",
      "amount": 10000,
      "scenario": "standard"
    },
    {
      "id": "TX-4002",
      "date": "2026-08-01 至 2026-08-14",
      "type": "消耗",
      "method": "C-1001 · 欧洲信息流获客",
      "amount": -1560.8,
      "scenario": "standard"
    }
  ],
  "recharges": [
    {
      "id": "RC-4001",
      "date": "2026-08-01 10:20",
      "amount": 10000,
      "method": "USDT",
      "network": "TRC20",
      "status": "approved",
      "shot": "rc4001.png",
      "reviewOpinion": "链上交易确认完成，充值金额已到账",
      "reviewTime": "2026-08-01 10:36",
      "scenario": "standard"
    },
    {
      "id": "RC-4002",
      "date": "2026-08-14 09:15",
      "amount": 2000,
      "method": "USDT",
      "network": "TRC20",
      "status": "pending",
      "shot": "rc4002.png",
      "reviewOpinion": "付款凭证已提交，等待平台审核",
      "reviewTime": "—",
      "scenario": "standard"
    }
  ],
  "assetTree": [
    {
      "id": "root",
      "name": "素材库",
      "parent": null
    },
    {
      "id": "growth",
      "name": "欧洲增长",
      "parent": "root"
    },
    {
      "id": "brand",
      "name": "品牌升级",
      "parent": "root"
    },
    {
      "id": "drafts",
      "name": "待使用素材",
      "parent": "root"
    }
  ],
  "assetFiles": [
    {
      "id": "F-1",
      "folder": "growth",
      "name": "europe_growth_a_1200x628.png",
      "type": "image",
      "size": "184 KB",
      "dim": "1200×628",
      "updated": "2026-08-01",
      "impressions": 410000,
      "ctr": 0.8,
      "createdAt": "2026-08-01"
    },
    {
      "id": "F-2",
      "folder": "growth",
      "name": "europe_growth_b_1200x628.png",
      "type": "image",
      "size": "176 KB",
      "dim": "1200×628",
      "updated": "2026-08-02",
      "impressions": 270000,
      "ctr": 0.8,
      "createdAt": "2026-08-02"
    },
    {
      "id": "F-5",
      "folder": "drafts",
      "name": "brazil_market_feed_1200x628.png",
      "type": "image",
      "size": "192 KB",
      "dim": "1200×628",
      "updated": "2026-08-14",
      "impressions": 0,
      "ctr": 0,
      "createdAt": "2026-08-14"
    }
  ],
  "roles": [
    {
      "id": "owner",
      "name": "管理员",
      "desc": "管理广告主空间、成员及全部业务能力",
      "perms": [
        "查看全部业务数据",
        "管理投放与创意",
        "管理资金与账单",
        "邀请及管理成员",
        "交接管理员"
      ]
    },
    {
      "id": "operator",
      "name": "投放成员",
      "desc": "负责日常投放、创意修改和效果查看",
      "perms": [
        "查看投放数据",
        "管理投放与创意",
        "提交审核"
      ],
      "limits": [
        "不能管理成员",
        "不能查看充值凭证与退款资料"
      ]
    },
    {
      "id": "finance",
      "name": "财务成员",
      "desc": "负责充值、账单和财务对账",
      "perms": [
        "查看余额与汇总消耗",
        "查看充值记录和账单",
        "发起充值"
      ],
      "limits": [
        "不能创建或修改广告",
        "不能管理成员"
      ]
    },
    {
      "id": "viewer",
      "name": "只读成员",
      "desc": "查看广告与效果，不执行修改操作",
      "perms": [
        "查看广告与效果数据"
      ],
      "limits": [
        "不能修改投放",
        "不能查看敏感财务资料",
        "不能管理成员"
      ]
    }
  ],
  "accounts": [
    {
      "user": "victor@mail.com",
      "name": "Victor Wang",
      "role": "管理员",
      "status": "active",
      "joined": "2025-11-08",
      "source": "业务核验",
      "lastSeen": "刚刚",
      "current": true
    },
    {
      "user": "amy@starwave.com",
      "name": "Amy Chen",
      "role": "投放成员",
      "status": "active",
      "joined": "2026-01-12",
      "source": "管理员邀请",
      "lastSeen": "今天 09:42"
    },
    {
      "user": "ken@starwave.com",
      "name": "Ken Guo",
      "role": "投放成员",
      "status": "active",
      "joined": "2026-02-20",
      "source": "管理员邀请",
      "lastSeen": "昨天 18:21"
    },
    {
      "user": "finance@starwave.com",
      "name": "Mia Li",
      "role": "财务成员",
      "status": "active",
      "joined": "2026-03-05",
      "source": "管理员邀请",
      "lastSeen": "8 月 22 日"
    },
    {
      "user": "observer@starwave.com",
      "name": "Rex Zhou",
      "role": "只读成员",
      "status": "pending",
      "joined": "—",
      "source": "管理员邀请",
      "lastSeen": "尚未加入"
    },
    {
      "user": "former@starwave.com",
      "name": "Sun Yu",
      "role": "投放成员",
      "status": "paused",
      "joined": "2026-05-02",
      "source": "管理员邀请",
      "lastSeen": "8 月 12 日"
    }
  ],
  "notifications": [
    {
      "id": 2,
      "type": "finance",
      "title": "充值凭证待审核",
      "desc": "$2,000.00 USDT 充值凭证已提交，预计 1 个工作日内完成审核。",
      "time": "1 小时前",
      "read": false
    }
  ]
};

/* 三层投放对象字段口径。
   ssp: 与 SSP 对齐并持久化；t1: 仅 T1 产品/业务使用；derived: T1 聚合计算，不回写 SSP。 */
const OBJECT_MODEL = [
  {level:'01', name:'广告计划 Campaign', role:'定义一次投放的业务目标与全局边界', relation:'1 个 Campaign 包含多个广告组', fields:[
    ['计划名称','ssp','SSP 广告活动名称'],['广告目标','t1','品牌认知 / 流量访问 / 转化行动 / 应用推广'],
    ['投放期限类型','t1','固定周期 / 长期投放'],['开始时间、结束时间','ssp','长期投放结束时间为空'],['广告主 / 品牌','ssp','使用 SSP 广告主映射'],
    ['预算方式','t1','固定周期总预算；长期每日预算'],['总预算 / 每日上限','ssp','按期限类型写入 SSP 可执行字段'],['币种','ssp','与账户币种一致'],
    
    ['主状态与风险原因','derived','由启停、时间、预算、余额及下层可投状态聚合']
  ]},
  {level:'02', name:'广告组 Ad Group', role:'一套可独立执行、控制和比较的交付策略', relation:'1 个广告组包含多个广告创意', fields:[
    ['广告组名称','ssp','创建时写入 SSP'],['开始时间、结束时间','ssp','创建时复制 Campaign；保存后独立，不持续联动'],['投放节奏','ssp','均匀 / 加速，取决于 SSP 实际能力'],
    ['分配预算 / 每日预算','ssp','固定周期分配预算；长期每日预算'],['每日上限','ssp','可选；同时受 Campaign 硬上限约束'],['竞价方式与出价','ssp','手动 CPM / CPC'],
    ['地域、设备定向','ssp','第一版保持 SSP 支持范围'],['广告形式','ssp','开屏 / 信息流 / 横幅 / 矩形 / 图标 / 文字'],['App / 广告位范围','ssp','与广告形式联动筛选'],
    ['频控','ssp','后台写入和控制，客户前台不开放'],['预算已分配 / 剩余可分配','derived','根据 Campaign 与各广告组预算计算'],['主状态与受限原因','derived','保留自身状态，同时受 Campaign 父级边界限制']
  ]},
  {level:'03', name:'广告创意 Ad Creative', role:'可投放、可审核、可统计的创意绑定对象', relation:'绑定 1 个广告组和 1 个主素材；素材可复用', fields:[
    ['广告创意名称','ssp','创建时写入 SSP'],['所属广告组','ssp','绑定 SSP 广告组 ID'],['主素材资产 ID','ssp','从 SSP 素材库选择'],
    ['标题 / 文案','ssp','按广告形式动态出现'],['跳转类型、落地页 URL','ssp','第一版仅开放 SSP 真实支持项'],['启用 / 暂停','ssp','广告主可操作'],
    ['素材规格兼容结果','derived','继承广告组形式与广告位规格自动校验'],['审核状态、驳回原因','ssp','展示 SSP 审核结果'],['创意版本与生效版本','t1','修改生成新版本；旧版在新版通过前继续投放'],
    ['版本提交人、变更记录','t1','T1 审批与审计信息'],['曝光、点击、CTR','derived','同步明细后在 T1 聚合展示']
  ]}
];

function fieldSourceBadge(source){
  const meta={ssp:['SSP 对齐并入库','blue'],t1:['仅 T1 使用','purple'],derived:['T1 计算展示','gray']}[source];
  return `<span class="badge ${meta[1]}">${meta[0]}</span>`;
}

/* ---------- 通知类型元数据 ---------- */
const NOTIF = {
  campaign:{label:'投放', ico:I.camp,    color:'#5b5bf0', bg:'#ecedfe'},
  finance: {label:'财务', ico:I.wallet,  color:'#1f9d76', bg:'#e6f6f0'},
  audit:   {label:'审核', ico:I.check,   color:'#2f6fed', bg:'#e8f0fe'},
  system:  {label:'系统', ico:I.cog,     color:'#64748b', bg:'#eef1f5'},
};

const NAV = [
  {group:'总览', items:[
    {id:'dash', label:'首页', ico:I.dash, sub:'投放表现、异常与待处理事项'},
  ]},
  {group:'投放管理', items:[
    {id:'plans', label:'广告投放', ico:I.camp, sub:'管理 RTB 自助投放'},
  ]},
  {group:'资产与分析', items:[
    {id:'creatives', label:'创意中心', ico:I.creative, sub:'统一素材、审核状态与使用关系'},
    {id:'report', label:'数据报表', ico:I.report, sub:'RTB 投放的多维分析'},
  ]},
  {group:'学习与支持', items:[
    {id:'help', label:'帮助中心', ico:I.report, sub:'快速入门、使用手册与常见问题'},
  ]},
  {group:'组织与财务', items:[
    {id:'billing', label:'财务与账单', ico:I.wallet, sub:'RTB 余额、充值与交易流水'},
    {id:'settings', label:'账户与组织', ico:I.cog, sub:'广告主主体、成员、权限与安全'},
  ]},
];

const ROLE_EXPERIENCE = {
  owner:{name:'管理员',desc:'管理广告主空间、投放、资金和成员',nav:['dash','plans','creatives','report','help','billing','settings'],mutate:true},
  operator:{name:'投放成员',desc:'管理投放与创意，查看效果数据',nav:['dash','plans','creatives','report','help','settings'],mutate:true},
  finance:{name:'财务成员',desc:'处理充值、账单和财务对账',nav:['dash','report','help','billing','settings'],mutate:false},
  viewer:{name:'只读成员',desc:'查看广告与效果，不执行修改操作',nav:['dash','plans','creatives','report','help','settings'],mutate:false},
};

// 非导航的独立页面（顶栏标题 + 高亮的归属导航项）
const PAGES = {
  campdetail: { label:'广告计划详情', sub:'广告计划概览与下属广告组', nav:'plans' },
  groupdetail:{ label:'广告组详情', sub:'广告组设置摘要与广告创意管理', nav:'plans' },
  newplan:    { label:'新建 RTB 广告计划', sub:'第一层：目标、周期与预算总控', nav:'plans' },
  newgroup:   { label:'新建广告组', sub:'第二层：执行策略、预算分配、定向与库存', nav:'plans' },
  newad:      { label:'新建广告创意', sub:'第三层：素材、文案与跳转', nav:'plans' },
  adsources:  { label:'添加广告源', sub:'第四层：选择 SSP Endpoint 并提交审核', nav:'plans' },
  assetpicker: { label:'创意素材', sub:'为当前广告创意选择主素材', nav:'plans' },
};
// 投放地区列表（GEO）
const GEO_LIST = [['US','🇺🇸 美国'],['IN','🇮🇳 印度'],['BR','🇧🇷 巴西'],['DE','🇩🇪 德国'],['GB','🇬🇧 英国'],['ID','🇮🇩 印尼']];
// 投放范围 → 可选广告格式；全部 / Web / H5 / APP 使用同一套移动端广告格式
const SCOPE_FMT = {
  all:      ['mbanner','bbanner','rect','micon','feed','splashimg','text'],
  all_web:  ['mbanner','bbanner','rect','micon','feed','splashimg','text'],
  all_h5:   ['mbanner','bbanner','rect','micon','feed','splashimg','text'],
  all_app2: ['mbanner','bbanner','rect','micon','feed','splashimg','text'],
  spec_app: ['mbanner','bbanner','rect','micon','feed','splashimg','text'],
};

const groupGoalLabels={awareness:'品牌认知',traffic:'网站访问',conversion:'转化'};
const groupGoalType=goal=>goal?.type||(goal?.eventCode?'conversion':'');

const CampaignApp = {
  cur:'dash', charts:{}, wizStep:1, wiz:{}, PER_PAGE:8, pages:{}, demoRole:'owner',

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
    const b = (p,lbl,dis,act) => `<button class="page-btn${act?' active':''}" ${dis?'disabled':''} onclick="CampaignApp.setPage('${key}',${p})">${lbl}</button>`;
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
    else if(key==='unifiedPlan') this.renderUnifiedPlans();
  },

  init(){
    this.load();this.demoRole=localStorage.getItem('t1-demo-role')||'owner';if(window.Branding) Branding.apply(DB.profile); this.renderNav();
    const previewState=new URLSearchParams(location.search).get('state'); if(previewState)this.homeState=previewState;
    if(this.isPreviewMode()&&previewState==='rejected'){if(!this.advertiserApplication()){localStorage.setItem('t1_advertiser_application',JSON.stringify(this.rejectedApplicationExample()));const p=this.profile()||{};p.advertiserBound=false;localStorage.setItem('t1_demo_profile',JSON.stringify(p));}this.homeState=this.advertiserApplication()?.status==='pending'?'pending':this.advertiserApplication()?.status==='rejected'?'rejected':'';}
    this.syncAccountContext();this.syncRoleSimulator();
    const query=new URLSearchParams(location.search),requestedNew=query.get('new')==='rtb',welcome=query.get('welcome')==='1';
    if(this.isDemoMode()) DB.uiState.planListView='all';
    this.go(requestedNew?'newplan':((welcome||this.isDemoMode()||this.isPreviewMode())?'dash':(DB.uiState?.lastPage||'dash')));
    document.getElementById('balTop').textContent = fmtMoney(DB.balance); this.syncBell();
  },

  profile(){ try{return JSON.parse(localStorage.getItem('t1_demo_profile')||'null');}catch(e){return null;} },
  isDemoMode(){ return new URLSearchParams(location.search).get('demo')==='1'; },
  isPreviewMode(){ return new URLSearchParams(location.search).get('preview')==='1'; },
  isAdvertiserBound(){ const p=this.profile(); return p ? p.advertiserBound===true : true; },
  advertiserApplication(){try{return JSON.parse(localStorage.getItem('t1_advertiser_application')||'null')}catch(e){return null}},
  syncAccountContext(){
    const bound=this.isAdvertiserBound(), chip=document.getElementById('workspaceChip'), finance=document.getElementById('financeBox');
    if(chip) chip.innerHTML=bound||this.isDemoMode()?'<span class="workspace-dot"></span>演示广告主':'<span class="workspace-dot" style="background:#94a3b8"></span>尚未绑定广告主';
    if(finance) finance.style.display=(bound||this.isDemoMode())&&['owner','finance'].includes(this.demoRole)?'':'none';
  },
  role(){return ROLE_EXPERIENCE[this.demoRole]||ROLE_EXPERIENCE.owner;},
  syncRoleSimulator(){const box=document.getElementById('roleSimulator'),sel=document.getElementById('demoRole');if(box)box.style.display=this.isDemoMode()?'flex':'none';if(sel)sel.value=this.demoRole;},
  switchDemoRole(role){this.demoRole=ROLE_EXPERIENCE[role]?role:'owner';localStorage.setItem('t1-demo-role',this.demoRole);this.renderNav();this.syncAccountContext();this.syncRoleSimulator();this.go('dash');this.toast(`已切换为${this.role().name}`);},
  canOpen(id){const base=(PAGES[id]?.nav)||id;return this.role().nav.includes(base);},
  isMutationPage(id){return ['newplan','newgroup','newad','adsources','assetpicker'].includes(id);},
  showPermissionDenied(action='访问该页面'){const r=this.role();this.modal(`<div class="modal-head"><div><h3>当前角色没有此权限</h3><p>${r.name} · ${r.desc}</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="notice warning">你不能${action}。这不是页面故障，而是当前广告主空间的权限限制。</div><div style="margin-top:16px"><b>如何处理</b><p class="cell-sub" style="margin-top:6px;line-height:1.7">如工作职责发生变化，请联系广告主管理员调整权限模板。系统不会仅凭前端隐藏按钮，提交操作时仍会再次鉴权。</p></div></div><div class="modal-foot"><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.closeModal()">我知道了</button></div>`,true);},

  load(){
    try{ const s=JSON.parse(localStorage.getItem('t1-p0-demo-store')); if(s && s.__v===15) Object.assign(DB, s.data); }catch(e){}
    DB.uiState=DB.uiState||{lastPage:'dash',updatedAt:null};
    DB.auditLogs=DB.auditLogs||[];
    this.save();
  },
  migrateAccountPosts(){
    DB.accounts.forEach(account => {
      if(account.post !== '管理岗' && account.post !== '普通岗'){
        account.post = account.role === '超级管理员' ? '管理岗' : '普通岗';
      }
    });
  },
  save(){
    try{
      DB.uiState=DB.uiState||{};
      DB.uiState.updatedAt=new Date().toISOString();
      localStorage.setItem('t1-p0-demo-store', JSON.stringify({__v:15,savedAt:DB.uiState.updatedAt,data:DB}));
    }catch(e){ this.toast?.('演示数据保存失败，请检查浏览器存储空间','warn'); }
  },
  resetData(){
    localStorage.removeItem('t1-p0-demo-store');
    localStorage.removeItem('ht-dsp');
    this.toast('已恢复标准演示数据');
    setTimeout(()=>location.href='dsp.html?demo=1',600);
  },

  renderNav(){
    document.getElementById('nav').innerHTML = NAV.map(g=>{const items=g.items.filter(it=>this.role().nav.includes(it.id));return items.length?`
      <div class="nav-group-label">${g.group}</div>
      ${items.map(it=>`<button class="nav-item" data-id="${it.id}" onclick="CampaignApp.go('${it.id}')">${svg(it.ico)}<span>${it.label}</span>${it.badge?`<span class="badge-dot">${it.badge}</span>`:''}</button>`).join('')}
    `:''}).join('');
  },

  go(id){
    if(this.isDemoMode()&&!this.canOpen(id)){this.showPermissionDenied('访问该能力');return;}
    if(this.isDemoMode()&&this.isMutationPage(id)&&!this.role().mutate){this.showPermissionDenied('创建或修改投放');return;}
    if(id==='newplan' && !this.isAdvertiserBound() && !this.isDemoMode()){
      this.pendingAction='newplan';
      const app=this.advertiserApplication();
      if(app?.status==='pending'){this.go('dash');this.toast('申请正在审核中，暂时不能再次创建或绑定','warn');return;}
      this.openAdvertiserGate(); return;
    }
    if(['newplan','newad','adsources','assetpicker'].includes(this.cur)&&!['newplan','newad','adsources','assetpicker'].includes(id)&&!this.editFlow&&(this.ufWorking||this.ufInitialDirty||this.pendingSourceSubmission||this.assetPickerDraft)){this.requestUfExit(id);return;}
    if(this.cur!==id)this.stopUfTracking();
    if(!['newplan','newad','adsources','assetpicker'].includes(id)){this.resumeCampId=null;this.editFlow=null;}
    this.cur=id;
    if(DB.uiState && NAV.flatMap(group=>group.items).some(item=>item.id===id)){
      DB.uiState.lastPage=id;
      this.save();
    }
    const meta = NAV.flatMap(g=>g.items).find(i=>i.id===id) || PAGES[id] || {label:'',sub:''};
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.id===(meta.nav||id)));
    document.getElementById('topTitle').textContent = meta.label;
    document.getElementById('topSub').textContent = meta.sub;
    document.getElementById('content').innerHTML = `<div class="view active">${this['view_'+id]()}</div>`;
    if(this['after_'+id]) this['after_'+id]();
    this.applyRoleGuards(id);
    window.scrollTo(0,0);
  },
  applyRoleGuards(id){
    if(!this.isDemoMode()||this.role().mutate||id==='billing')return;
    const pattern=/(beginNew|openNew|open.*Edit|toggle|pause|resume|submit|saveCampaign|saveGroup|saveRtb|editRejected)/i;
    document.querySelectorAll('#content button[onclick]').forEach(btn=>{if(pattern.test(btn.getAttribute('onclick')||'')){btn.disabled=true;btn.title=`${this.role().name}仅可查看，不能执行此操作`;}});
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
    mask.onclick = e => { if(e.target===mask && !CampaignApp._uploading) CampaignApp.closeModal(); };
  },
  closeModal(){ document.getElementById('modalMask').classList.remove('open'); },
  openAdvertiserGate(){
    this.modal(`<div class="modal-head"><div><h3>开始投放前，请先关联广告主</h3><p>T1 账号已注册完成；广告主用于承载真实投放、数据和资金权限</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div>
      <div class="modal-body"><div class="notice info" style="margin-bottom:16px">你可以继续浏览平台能力和帮助文档。开始真实投放前，需要完成广告主关联。</div>
      <div class="choice-grid" style="grid-template-columns:repeat(3,1fr)">
        <button class="choice" data-gate="new" style="text-align:left" onclick="CampaignApp.pickAdvertiserGate(this,'new')"><div class="c-body"><b>新创建广告主</b><small>首次使用 T1，由商务协助完成 SSP 建档</small></div></button>
        <button class="choice" data-gate="invite" style="text-align:left" onclick="CampaignApp.pickAdvertiserGate(this,'invite')"><div class="c-body"><b>使用邀请码</b><small>输入邀请码，确认对应广告主后完成绑定</small></div></button>
        <button class="choice" data-gate="bind" style="text-align:left" onclick="CampaignApp.pickAdvertiserGate(this,'bind')"><div class="c-body"><b>绑定已有广告主</b><small>申请关联尚未绑定 T1 的 SSP 广告主</small></div></button>
      </div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">暂不投放，继续浏览</button><div class="spacer"></div><button class="btn btn-primary" id="gateNext" disabled onclick="CampaignApp.continueAdvertiserGate()">下一步</button></div>`,true);
  },
  pickAdvertiserGate(btn,type){this.advertiserGateType=type;document.querySelectorAll('[data-gate]').forEach(x=>x.classList.toggle('sel',x===btn));const next=document.getElementById('gateNext');if(next)next.disabled=false;},
  continueAdvertiserGate(){if(this.advertiserGateType==='new')this.openAdvertiserApplication('new');else if(this.advertiserGateType==='invite')this.openJoinAdvertiser();else if(this.advertiserGateType==='bind')this.openAdvertiserApplication('bind');},
  openAdvertiserApplication(type='new'){
    const p=this.profile()||{};
    this.advertiserContactMethod='tg';
    const binding=type==='bind';
    this.modal(`<div class="modal-head"><div><h3>${binding?'绑定已有广告主':'新创建广告主'}</h3><p>${binding?'请留下您的基本信息，商务核验后将为您关联已有 SSP 广告主':'请留下您的基本信息，商务核验后将协助您完成 SSP 建档'}</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body">
      <input type="hidden" id="gateApplicationType" value="${type}">
      <div class="field"><label>${binding?'已有广告主名称':'广告主名称'}<span class="req">*</span></label><input class="input" id="gateAdvertiserName" placeholder="${binding?'请输入需要绑定的广告主名称':'请输入要创建的广告主名称'}"></div>
      <div class="input-row"><div class="field"><label>怎么称呼您？<span class="req">*</span></label><input class="input" id="gateApplicant" value="${this.accountEsc(p.name||'')}" placeholder="请输入您的姓名或常用称呼"></div><div class="field"><label>您常用的邮箱地址？<span class="optional">（选填）</span></label><input class="input" id="gateEmail" type="email" value="${this.accountEsc(p.email||'')}" placeholder="例如 name@example.com"></div></div>
      <div class="field"><label>怎么联系您？<span class="req">*</span></label><div class="segment" id="gateContactMethods" style="width:max-content;margin-bottom:10px"><button class="active" data-contact-method="tg" onclick="CampaignApp.pickAdvertiserContactMethod(this,'tg')">Telegram</button><button data-contact-method="other" onclick="CampaignApp.pickAdvertiserContactMethod(this,'other')">其他联系方式</button></div><div class="input-row"><div class="field" id="gateContactAppField" style="display:none;margin-bottom:0"><input class="input" id="gateContactApp" placeholder="请输入联系方式，如 WhatsApp"></div><div class="field" style="margin-bottom:0"><input class="input" id="gateContactNumber" placeholder="请输入您的 Telegram 账号"></div></div></div>
      <div class="input-row"><div class="field"><label>您的产品叫什么？<span class="optional">（选填）</span></label><input class="input" id="gateProduct" placeholder="请输入产品或应用名称"></div><div class="field"><label>产品或官网网址<span class="optional">（选填）</span></label><input class="input" id="gateSite" type="url" placeholder="例如 https://example.com"></div></div>
      <div class="input-row advertiser-meta-row"><div class="field industry-field"><label>您的产品属于哪个行业？<span class="optional">（选填）</span></label><select class="select" id="gateIndustry"><option value="">请选择行业</option><option>游戏</option><option>电商零售</option><option>互联网服务</option><option>金融</option><option>教育</option><option>其他</option></select></div>
      <div class="field sales-field"><label>您有对接的商务吗？<span class="optional">（选填）</span></label><input class="input" id="gateSales" placeholder="如有，请填写商务姓名或工号"></div></div>
      </div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.openAdvertiserGate()">上一步</button><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.submitAdvertiserApplication()">提交申请</button></div>`,true);
  },
  viewAdvertiserRejection(){
    const a=this.advertiserApplication();
    if(!a||a.status!=='rejected'){this.toast('申请状态已更新，请查看最新状态','info');this.homeState='';this.go('dash');return;}
    this.modal(`<div class="modal-head"><div><h3>驳回原因</h3><p>${a.type==='bind'?'绑定已有广告主':'新创建广告主'} · ${this.accountEsc(a.advertiser||'—')}</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><span class="badge red">审核未通过</span><p class="muted" style="margin:12px 0">${a.rejectedAt?'审核时间：'+this.accountEsc(new Date(a.rejectedAt).toLocaleString('zh-CN')):'审核时间：暂未提供'}</p><div class="notice warning" style="white-space:pre-wrap;overflow-wrap:anywhere;max-height:320px;overflow:auto">${this.accountEsc(a.rejectReason||'暂未获取到驳回原因，请稍后重试或联系对接商务。')}</div><p class="muted" style="margin-top:12px">本次申请已结束。修改后将重新发起申请，从一审开始。</p></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">关闭</button><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.reapplyAdvertiser()">修改并重新申请</button></div>`);
  },
  reapplyAdvertiser(){
    const a=this.advertiserApplication();
    if(!a||a.status!=='rejected'){this.toast('申请状态已更新，请查看最新状态','info');this.closeModal();this.homeState='';this.go('dash');return;}
    this.openAdvertiserApplication(a.type==='bind'?'bind':'new');
    const fields={gateAdvertiserName:a.advertiser,gateApplicant:a.applicant,gateEmail:a.email,gateContactApp:a.contactApp,gateContactNumber:a.contactNumber,gateProduct:a.product,gateSite:a.site,gateIndustry:a.industry,gateSales:a.sales==='待商务确认'?'':a.sales};
    for(const [id,value] of Object.entries(fields))if(value!=null)document.getElementById(id).value=value;
    const method=a.contactMethod==='other'?'other':'tg';
    this.pickAdvertiserContactMethod(document.querySelector(`[data-contact-method="${method}"]`),method);
    const note=document.createElement('div');note.className='notice warning';note.style.cssText='margin-bottom:16px;white-space:pre-wrap;overflow-wrap:anywhere;max-height:180px;overflow:auto';note.textContent='上次驳回原因：'+(a.rejectReason||'暂未获取，请联系对接商务。');document.querySelector('#modalMask .modal-body').prepend(note);
    document.querySelector('#modalMask .modal-foot .btn-ghost').textContent='取消修改';
    document.querySelector('#modalMask .modal-foot .btn-ghost').onclick=()=>this.closeModal();
  },
  rejectedApplicationExample(){return {id:'T1-DEMO-REJECTED',type:'bind',advertiser:'星海互动',applicant:'陈晓',email:'demo@example.com',contactMethod:'tg',contactApp:'Telegram',contactNumber:'@demo_contact',product:'StarWave',site:'https://example.com',industry:'游戏',sales:'',status:'rejected',rejectReason:'您填写的 Telegram 账号无法联系。请核对账号拼写，并确认可通过该账号联系到您，再重新提交申请。',rejectedAt:new Date().toISOString()};},
  pickAdvertiserContactMethod(btn,method){
    this.advertiserContactMethod=method;
    document.querySelectorAll('[data-contact-method]').forEach(x=>x.classList.toggle('active',x===btn));
    const appField=document.getElementById('gateContactAppField'),number=document.getElementById('gateContactNumber');
    if(appField)appField.style.display=method==='other'?'':'none';
    if(number)number.placeholder=method==='other'?'请输入对应账号或号码':'请输入您的 Telegram 账号';
  },
  submitAdvertiserApplication(){
    const previous=this.advertiserApplication();
    if(previous?.status==='pending'){this.toast('已有审核中的申请，请勿重复提交','warn');return;}
    const type=document.getElementById('gateApplicationType').value,advertiserName=document.getElementById('gateAdvertiserName'),applicant=document.getElementById('gateApplicant'),number=document.getElementById('gateContactNumber'),method=this.advertiserContactMethod||'tg',app=document.getElementById('gateContactApp');
    const required=[[advertiserName,'广告主名称'],[applicant,'您的姓名或常用称呼'],[number,'您的联系方式']]; if(method==='other')required.splice(2,0,[app,'联系方式类型']);
    if(!this.validateRequired(required)) return;
    const product=document.getElementById('gateProduct').value.trim(),site=document.getElementById('gateSite').value.trim();
    localStorage.setItem('t1_advertiser_application',JSON.stringify({id:'T1-'+crypto.randomUUID(),previousApplicationId:previous?.status==='rejected'?previous.id||null:null,type,advertiser:advertiserName.value.trim(),applicant:applicant.value.trim(),contactMethod:method,contactApp:method==='tg'?'Telegram':app.value.trim(),contactNumber:number.value.trim(),email:document.getElementById('gateEmail').value.trim(),product,site,industry:document.getElementById('gateIndustry').value,sales:document.getElementById('gateSales').value.trim()||'待商务确认',status:'pending',submittedAt:new Date().toISOString()}));
    if(previous?.status==='rejected'){let history;try{history=JSON.parse(localStorage.getItem('t1_advertiser_application_history')||'[]')}catch{history=[]}history.push(previous);localStorage.setItem('t1_advertiser_application_history',JSON.stringify(history));}
    this.homeState='';this.advertiserContactMethod='tg';
    this.showApplicationSubmitted(type==='bind'?'已有广告主绑定申请已提交':'新广告主创建申请已提交',type==='bind'?'商务将核验您提交的信息，并完成已有 SSP 广告主关联。':'商务将核验您提交的信息，并完成 SSP 广告主建档。');
  },
  openJoinAdvertiser(){
    this.modal(`<div class="modal-head"><div><h3>使用邀请码</h3><p>输入商务提供的邀请码，查询对应的广告主信息</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="field"><label>邀请码<span class="req">*</span></label><input class="input" id="gateInviteCode" placeholder="请输入邀请码，例如 T1-SSP-2026"></div><div class="hint">提交后将先展示邀请码对应的广告主信息，由你确认后才会绑定。</div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.openAdvertiserGate()">上一步</button><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.joinAdvertiser()">查询广告主</button></div>`);
  },
  joinAdvertiser(){
    const code=document.getElementById('gateInviteCode'); if(!this.validateRequired([[code,'邀请码']])) return;
    this.pendingInviteCode=code.value.trim();
    this.modal(`<div class="modal-head"><div><h3>确认绑定广告主</h3><p>请确认邀请码对应的广告主是否正确</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="notice warning" style="margin-bottom:16px">确认绑定后，你将进入该广告主的投放空间并获得相应数据权限。</div><div class="summary-list"><div><span>广告主名称</span><b>星海互动</b></div><div><span>SSP 广告主 ID</span><b class="mono">ADV-70285</b></div><div><span>产品应用 / 官网</span><b>StarWave · starwave.example</b></div><div><span>所属行业</span><b>游戏</b></div><div><span>对接商务</span><b>Victor Chen</b></div></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.openJoinAdvertiser()">返回修改</button><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.confirmInviteBinding()">确认绑定</button></div>`,true);
  },
  confirmInviteBinding(){
    const p=this.profile()||{};p.advertiserBound=true;p.advertiserName='星海互动';localStorage.setItem('t1_demo_profile',JSON.stringify(p));
    localStorage.removeItem('t1_advertiser_application');this.pendingInviteCode='';this.syncAccountContext();this.closeModal();this.toast('已绑定广告主「星海互动」');this.go('dash');
  },
  showApplicationSubmitted(title,desc){this.modal(`<div class="modal-body" style="text-align:center;padding:42px"><div style="width:58px;height:58px;border-radius:50%;background:#eef0ff;color:var(--accent);display:grid;place-items:center;margin:0 auto 18px;font-size:26px">✓</div><h3>${title}</h3><p class="muted" style="margin-top:8px">${desc}</p><div class="notice info" style="margin-top:20px;text-align:left">当前状态：<b>审核中</b><br>审核完成前不能再次创建或绑定广告主。</div></div><div class="modal-foot"><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.closeModal();CampaignApp.go('dash')">返回首页</button></div>`);},
  cancelAdvertiserApplication(){const app=this.advertiserApplication();if(!app||app.status!=='pending'||app.type!=='new')return;this.modal(`<div class="modal-head"><div><h3>撤销开户申请？</h3><p>撤销后商务将不再处理本次申请，你可以重新提交。</p></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">暂不撤销</button><div class="spacer"></div><button class="btn btn-danger" onclick="CampaignApp.confirmCancelAdvertiserApplication()">确认撤销</button></div>`);},
  confirmCancelAdvertiserApplication(){localStorage.removeItem('t1_advertiser_application');this.closeModal();this.toast('开户申请已撤销');this.go('dash');},
  demoReviewApplication(result){const app=this.advertiserApplication();if(!app)return;if(result==='approved'){const p=this.profile()||{};p.advertiserBound=true;p.advertiserName=app.advertiser||'演示广告主';localStorage.setItem('t1_demo_profile',JSON.stringify(p));localStorage.removeItem('t1_advertiser_application');this.syncAccountContext();this.toast('商务核验通过，已进入投放');this.go('dash');return;}app.status='rejected';app.rejectReason=this.rejectedApplicationExample().rejectReason;app.rejectedAt=new Date().toISOString();this.homeState='';localStorage.setItem('t1_advertiser_application',JSON.stringify(app));this.go('dash');},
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
    return `<div class="notif-item ${n.read?'':'unread'}" onclick="CampaignApp.readNotif(${n.id})">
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
        <button class="link-btn" onclick="CampaignApp.markAllRead()">全部已读</button>
      </div>
      <div class="notif-list">${recent.map(n=>this.notifItem(n)).join('')}</div>
      <div class="notif-foot"><button class="btn btn-subtle btn-sm" style="width:100%;justify-content:center" onclick="CampaignApp.openNotifCenter()">查看全部通知</button></div>`;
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
        <button class="btn btn-ghost btn-sm" onclick="CampaignApp.markAllRead()">${svg(I.check)}全部已读</button>
        <button class="icon-btn" onclick="CampaignApp.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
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
    const m={active:['green','投放中'],review:['amber','审核中'],paused:['gray','已暂停'],archived:['gray','已归档'],rejected:['red','审核驳回'],ended:['gray','已结束'],draft:['gray','草稿']};
    const [c,t]=m[s]||['gray',s];
    return `<span class="badge ${c}"><span class="dot-status ${c}"></span>${t}</span>`;
  },
  deliveryImpact(level,title,description){
    const icons={info:I.pause,warning:'<path d="M12 3 3 20h18L12 3z"/><path d="M12 9v4M12 17h.01"/>',danger:'<path d="M12 3 3 20h18L12 3z"/><path d="M12 9v4M12 17h.01"/>'};
    return `<div class="delivery-impact ${level}"><div class="delivery-impact-icon">${svg(icons[level])}</div><div class="delivery-impact-copy"><b>${title}</b><p>${description}</p></div></div>`;
  },
  deliveryMoreMenu(type,id){
    return `<button class="plan-row-action action-more-trigger" aria-haspopup="menu" aria-expanded="false" onclick="event.stopPropagation();CampaignApp.toggleDeliveryMoreMenu(this,'${type}','${id}')">更多<span aria-hidden="true">⌄</span></button>`;
  },
  styleDeliveryActionButtons(root=document){
    root.querySelectorAll('.plan-row-actions,td.act > .cell-flex,td.act > .t-actions').forEach(actions=>{
      if(!actions.querySelector('button'))return;
      actions.classList.add('t-actions','delivery-table-actions');
      actions.querySelectorAll('button').forEach(button=>{
        button.classList.remove('plan-row-action','icon-btn','btn-ghost','btn-primary');
        button.classList.add('btn','btn-subtle','btn-sm');
      });
    });
  },
  closeDeliveryMoreMenu(){
    document.querySelectorAll('.action-more-trigger[aria-expanded="true"]').forEach(btn=>btn.setAttribute('aria-expanded','false'));
    document.getElementById('deliveryMorePopover')?.remove();
  },
  toggleDeliveryMoreMenu(trigger,type,id){
    const wasOpen=trigger.getAttribute('aria-expanded')==='true';
    this.closeDeliveryMoreMenu();
    if(wasOpen)return;
    const rect=trigger.getBoundingClientRect(),menu=document.createElement('div');
    menu.id='deliveryMorePopover';
    menu.className='action-more-menu action-more-popover';
    menu.setAttribute('role','menu');
    menu.innerHTML=`<button role="menuitem" onclick="CampaignApp.closeDeliveryMoreMenu();CampaignApp.confirmArchiveDeliveryObject('${type}','${id}')">归档</button><button role="menuitem" class="danger" onclick="CampaignApp.closeDeliveryMoreMenu();CampaignApp.confirmDeleteDeliveryObject('${type}','${id}')">删除</button>`;
    document.body.appendChild(menu);
    const menuRect=menu.getBoundingClientRect(),gap=6;
    let left=Math.min(rect.right-menuRect.width,window.innerWidth-menuRect.width-8);
    left=Math.max(8,left);
    let top=rect.bottom+gap;
    if(top+menuRect.height>window.innerHeight-8)top=Math.max(8,rect.top-menuRect.height-gap);
    menu.style.left=`${left}px`;
    menu.style.top=`${top}px`;
    trigger.setAttribute('aria-expanded','true');
    setTimeout(()=>{
      const close=e=>{if(!menu.contains(e.target)&&e.target!==trigger){this.closeDeliveryMoreMenu();document.removeEventListener('click',close,true)}};
      document.addEventListener('click',close,true);
    });
  },
  mkChart(id,type,data,opts){
    const ctx=document.getElementById(id); if(!ctx) return;
    if(this.charts[id]) this.charts[id].destroy();
    this.charts[id]=new Chart(ctx,{type,data,options:Object.assign({responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{padding:10,cornerRadius:8,backgroundColor:'#0f1b2d'}}},opts||{})});
  },

  /* ============ 仪表盘 ============ */
  
  
  
  
  
  
  
  
  
  
  
  
  

  /* =============================================================
     广告计划（照搬 SSP 广告管理流程）
     ============================================================= */
  
  
  view_plans(){
    return `<section class="delivery-workspace" aria-label="广告投放管理"><div class="page-head delivery-page-head"><div><div class="delivery-title-line"><h1>广告投放</h1><span class="delivery-mode">RTB 自助投放</span></div><p>管理投放计划、预算与创意，随时掌握投放进展。</p></div><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.startRtbCreate()">${svg(I.plus)}新建投放</button></div>
      <div class="card plan-list-card"><div class="delivery-list-heading"><div class="delivery-list-title"><h2>投放列表</h2><span class="delivery-count" id="deliveryResultCount" role="status" aria-live="polite">${DB.campaigns.length} 个计划</span></div><span class="delivery-currency">预算与花费单位：USD</span></div><div class="card-head plan-list-tools" role="search" aria-label="筛选广告投放"><div class="delivery-filter delivery-search"><label for="unifiedSearch">搜索计划</label><div class="delivery-search-control"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input class="input" id="unifiedSearch" style="width:270px" placeholder="搜索计划名称 / ID" oninput="CampaignApp.resetUnifiedPage()"></div></div><div class="delivery-filter"><label for="unifiedStatusFilter">计划状态</label><select class="select" id="unifiedStatusFilter" style="width:130px" onchange="CampaignApp.resetUnifiedPage()"><option value="">全部状态</option><option value="active">投放中</option><option value="paused">已暂停</option><option value="ended">已结束</option><option value="archived">已归档</option></select></div><div class="delivery-filter"><label for="unifiedIssueFilter">投放情况</label><select class="select" id="unifiedIssueFilter" style="width:150px" onchange="CampaignApp.resetUnifiedPage()"><option value="">全部投放情况</option><option value="ready">正常投放</option><option value="upcoming">即将开始</option><option value="paused">计划已暂停</option><option value="review">创意审核中</option><option value="rejected">创意已驳回</option><option value="no-creative">暂无可投创意</option><option value="error">投放异常</option><option value="ended">投放已结束</option></select></div><div class="delivery-filter"><label for="unifiedScheduleFilter">投放时间</label><select class="select" id="unifiedScheduleFilter" style="width:138px" onchange="CampaignApp.resetUnifiedPage()"><option value="">全部投放时间</option><option value="running">当前排期中</option><option value="upcoming">即将开始</option><option value="ended">已结束</option></select></div><button class="btn btn-ghost delivery-reset" onclick="CampaignApp.resetUnifiedFilters()">重置筛选</button></div>
      <div class="plan-bulk-bar" id="unifiedBulkBar"><b id="unifiedBulkCount">已选择 0 条</b><span>批量管理已选广告计划</span><div class="spacer"></div><button class="btn btn-ghost btn-sm" onclick="CampaignApp.clearUnifiedSelection()">取消选择</button><button class="btn btn-ghost btn-sm" onclick="CampaignApp.confirmBulkPlanStatus('paused')">批量暂停投放</button><button class="btn btn-primary btn-sm" onclick="CampaignApp.confirmBulkPlanStatus('active')">批量恢复投放</button></div>
      <div class="table-wrap" tabindex="0" role="region" aria-label="投放计划表格，可横向滚动"><table class="plan-list-table" aria-label="广告投放计划列表"><thead><tr id="unifiedPlanHead"></tr></thead><tbody id="unifiedPlanBody"></tbody></table></div><div id="unifiedPlanPager"></div></div></section>`;
  },
  after_plans(){this.pages.unifiedPlan=1;this.unifiedSelected=new Set();this.unifiedType='rtb';DB.uiState.planListView='rtb';this.renderUnifiedPlans();},
  
  resetUnifiedPage(){this.pages.unifiedPlan=1;this.unifiedSelected=new Set();this.renderUnifiedPlans();},
  resetUnifiedFilters(){['unifiedStatusFilter','unifiedIssueFilter','unifiedScheduleFilter','unifiedSearch'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});this.resetUnifiedPage();},
  unifiedPlanIssue(cp,creatives){
    const today=new Date().toISOString().slice(0,10);
    const scheduleState=window.CreativeDeliveryDiagnostics?.scheduleState;
    const schedule=scheduleState?.(cp);
    if(cp.syncStatus==='failed')return {key:'error',label:'投放异常',cls:'red'};
    if(cp.status==='paused')return {key:'paused',label:'计划已暂停',cls:'gray'};
    if(scheduleState&&cp.status==='archived')return {key:'archived',label:'计划归档',cls:'gray'};
    if(cp.status==='ended'||(scheduleState?schedule==='ended':cp.end&&cp.end<today))return {key:'ended',label:'投放已结束',cls:'gray'};
    if(scheduleState?schedule==='upcoming':cp.start&&cp.start>today)return {key:'upcoming',label:'即将开始',cls:'blue'};
    if(creatives.some(a=>a.status==='review'||a.pendingVersion?.status==='review')&&!creatives.some(a=>a.status==='active'))return {key:'review',label:'创意审核中',cls:'amber'};
    if(creatives.length&&creatives.every(a=>a.status==='rejected'))return {key:'rejected',label:'创意已驳回',cls:'red'};
    if(!creatives.some(a=>a.status==='active'))return {key:'no-creative',label:'暂无可投创意',cls:'amber'};
    return {key:'ready',label:('正常投放'),cls:'green'};
  },
  groupDeliveryIssue(group,cp,creatives){
    const planIssue=this.unifiedPlanIssue(cp,DB.creatives.filter(a=>a.camp===cp.id));
    if(['error','paused','ended','upcoming','archived'].includes(planIssue.key))return planIssue;
    const scheduleState=window.CreativeDeliveryDiagnostics?.scheduleState;
    const schedule=scheduleState?.(group);
    if(scheduleState&&group.syncStatus==='failed')return {key:'error',label:'广告组投放异常',cls:'red'};
    if(group.status==='paused')return {key:'group-paused',label:'广告组已暂停',cls:'gray'};
    if(scheduleState&&group.status==='archived')return {key:'group-archived',label:'广告组归档',cls:'gray'};
    if(group.status==='ended'||schedule==='ended')return {key:'group-ended',label:'广告组已结束',cls:'gray'};
    if(schedule==='upcoming')return {key:'group-upcoming',label:'广告组即将开始',cls:'blue'};
    if(creatives.some(a=>a.status==='review'||a.pendingVersion?.status==='review')&&!creatives.some(a=>a.status==='active'))return {key:'review',label:'创意审核中',cls:'amber'};
    if(creatives.length&&creatives.every(a=>a.status==='rejected'))return {key:'rejected',label:'创意已驳回',cls:'red'};
    if(!creatives.some(a=>a.status==='active'))return {key:'no-creative',label:'暂无可投创意',cls:'amber'};
    return {key:'ready',label:('正常投放'),cls:'green'};
  },
  creativeDeliveryIssue(creative,group,cp){
    const parent=this.groupDeliveryIssue(group||{},cp||{},[creative]);
    if(['error','paused','ended','upcoming','archived','group-paused','group-ended','group-upcoming','group-archived'].includes(parent.key))return parent;
    const scheduleState=window.CreativeDeliveryDiagnostics?.scheduleState;
    if(scheduleState&&creative.status==='archived')return {key:'creative-archived',label:'创意已归档',cls:'gray'};
    if(creative.status==='review')return {key:'review',label:'审核中，暂未投放',cls:'amber'};
    if(creative.status==='rejected')return {key:'rejected',label:'审核未通过',cls:'red'};
    if(creative.status==='paused')return {key:'creative-paused',label:'创意已暂停',cls:'gray'};
    const schedule=scheduleState?.(creative);
    if(creative.status==='ended'||schedule==='ended')return {key:'creative-ended',label:'创意已结束',cls:'gray'};
    if(schedule==='upcoming')return {key:'creative-upcoming',label:'创意即将开始',cls:'blue'};
    if(scheduleState&&creative.status==='draft')return {key:'creative-draft',label:'创意未提交',cls:'gray'};
    return {key:'ready',label:'当前版本投放中',cls:'green'};
  },
  creativeDiagnostic(creative,group,plan){
    const diagnostics=window.CreativeDeliveryDiagnostics;
    if(!diagnostics)return null;
    const advertiserId=plan.advertiserId||group.advertiserId;
    const balance=Number.isFinite(HostDB.balance)&&(!advertiserId||advertiserId===HostDB.activeAdvertiserId)
      ?HostApp.availableDeliveryBalance?.():undefined;
    return diagnostics.evaluate({creative,group,plan,balance});
  },
  creativeDiagnosticStatus(id,issue,diagnosis){
    const esc=value=>this.sourceEsc(value);
    if(!diagnosis)return `<span class="badge ${esc(issue.cls)}">${esc(issue.label)}</span>`;
    const {tone,label,causes}=diagnosis;
    return `<div class="creative-diagnosis-status ${esc(tone)}">
      <span class="badge ${esc(tone)}">${esc(label)}</span>
      <button class="creative-diagnosis-trigger" type="button" data-id="${esc(id)}" aria-haspopup="dialog"
        aria-label="查看投放诊断：${esc(causes[0].title)}" onclick="CampaignApp.openCreativeDiagnosis(this)">
        <span>${esc(causes[0].title)}</span><span class="creative-diagnosis-chevron" aria-hidden="true">${svg('<path d="m9 6 6 6-6 6"/>')}</span>
      </button>
    </div>`;
  },
  openCreativeDiagnosis(trigger){
    if(!window.CreativeDeliveryDiagnostics)return;
    const id=trigger.dataset.id;
    const group=(DB.adGroups||[]).find(row=>row.id===this.curGroup)||{name:this.curGroupName||'默认广告组',camp:this.curCamp,status:'active'};
    const plan=DB.campaigns.find(row=>row.id===group.camp);
    const creative=plan&&DB.creatives.find(row=>row.id===id&&row.camp===plan.id&&(row.groupId===group.id||(!row.groupId&&row.group===group.name)));
    if(!creative)return;
    const diagnosis=this.creativeDiagnostic(creative,group,plan);
    if(!diagnosis){this.toast('该提示已更新，请重新打开广告组查看。','info');return;}
    const esc=value=>this.sourceEsc(value);
    const actions={
      CREATIVE_REJECTED:['查看审核结果','openCreativePreview',creative.id],
      CREATIVE_REVIEW:['查看创意详情','openCreativePreview',creative.id],
      BALANCE_EXHAUSTED:['查看账户账单','go','billing'],
      PLAN_BUDGET_EXHAUSTED:['查看计划设置','openCampaignEdit',plan.id],
      GROUP_BUDGET_EXHAUSTED:group.id&&['查看广告组设置','openGroupEdit',group.id],
      BID_BELOW_FLOOR:group.id&&['查看出价设置','openGroupEdit',group.id],
      TARGETING_NARROW:group.id&&['查看定向设置','openGroupEdit',group.id],
      WAITING_CONVERSION:window.ConversionTracking&&['查看转化追踪','go','conversions']
    };
    const icon=diagnosis.tone==='red'?'<circle cx="12" cy="12" r="9"/><path d="M12 8v4m0 4h.01"/>':
      diagnosis.tone==='amber'?'<path d="m12 4 9 16H3zM12 10v4m0 3h.01"/>':'<circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/>';
    const [primary,...otherCauses]=diagnosis.causes.map(({code,title,scope,evidence,action},index)=>{
      const entry=actions[code];
      const isPrimary=index===0;
      return `<section class="creative-diagnosis-cause${isPrimary?' is-primary':''}">
        <div class="creative-diagnosis-cause-head">
          ${isPrimary?`<span class="creative-diagnosis-severity-icon" aria-hidden="true">${svg(icon)}</span>`:''}
          <div class="creative-diagnosis-cause-title">
            <div class="creative-diagnosis-cause-meta">
              ${isPrimary?`<span class="badge ${esc(diagnosis.tone)}">${esc(diagnosis.label)}</span>`:''}
              <span class="creative-diagnosis-scope">${esc(scope)}</span>
            </div>
            <h4>${esc(title)}</h4>
          </div>
        </div>
        <div class="creative-diagnosis-cause-content">
          <dl>
            <div class="creative-diagnosis-evidence"><dt>判断依据</dt><dd>${esc(evidence)}</dd></div>
            <div><dt>处理建议</dt><dd>${esc(action)}</dd></div>
          </dl>
          ${entry?`<div class="creative-diagnosis-action"><button type="button" class="btn btn-ghost btn-sm" data-id="${esc(entry[2])}" onclick="CampaignApp.closeModal();CampaignApp.${entry[1]}(this.dataset.id)">${entry[0]}<span aria-hidden="true">${svg('<path d="M5 12h14m-6-6 6 6-6 6"/>')}</span></button></div>`:''}
        </div>
      </section>`;
    });
    this.modal(`<div class="modal-head creative-diagnosis-head">
        <span class="creative-diagnosis-report-icon" aria-hidden="true">${svg(I.report)}</span>
        <div class="creative-diagnosis-heading"><h3 id="creativeDiagnosisTitle">投放诊断</h3><p>${esc(creative.name)}</p></div>
        <button class="icon-btn" type="button" aria-label="关闭投放诊断" data-diagnosis-close>${svg(I.x)}</button>
      </div>
      <div class="modal-body creative-diagnosis-detail">
        ${primary}
        ${otherCauses.length?`<section class="creative-diagnosis-others" aria-labelledby="creativeDiagnosisOtherTitle">
          <h4 id="creativeDiagnosisOtherTitle">其他已识别原因</h4>${otherCauses.join('')}
        </section>`:''}
      </div>
      <div class="modal-foot creative-diagnosis-foot"><button class="btn btn-ghost" type="button" data-diagnosis-close>关闭</button></div>`);
    const mask=document.getElementById('modalMask');
    const modal=mask.querySelector('.modal');
    const buttons=[...modal.querySelectorAll('button')];
    const first=buttons[0],last=buttons[buttons.length-1];
    const close=()=>{this.closeModal();trigger.focus();};
    modal.classList.add('creative-diagnosis-modal',diagnosis.tone);
    modal.setAttribute('role','dialog');
    modal.setAttribute('aria-modal','true');
    modal.setAttribute('aria-labelledby','creativeDiagnosisTitle');
    modal.querySelectorAll('[data-diagnosis-close]').forEach(button=>{button.onclick=close;});
    mask.onclick=event=>{if(event.target===mask)close();};
    modal.onkeydown=event=>{
      if(event.key==='Escape'){event.preventDefault();close();return;}
      if(event.key!=='Tab')return;
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    first.focus();
  },
  deliveryIssueDescription(issue,cp){
    const groupDescriptions={'group-paused':'广告组已暂停，下属创意暂时停止投放。','group-ended':'广告组的投放周期已结束。','group-upcoming':'尚未到广告组开始时间。','group-archived':'广告组归档后已停止投放。'};
    if(groupDescriptions[issue.key])return groupDescriptions[issue.key];
    const descriptions={ready:('计划当前具备投放条件，正在正常投放。'),upcoming:'尚未到计划开始时间。',paused:'计划已暂停，因此下属广告组和创意均不能投放。',ended:'计划已结束，因此下属广告组和创意均不能继续投放。',review:'当前没有可投的新版本，创意仍在审核中。',rejected:'当前没有可投创意，提交内容未通过审核。','no-creative':'计划和广告组已开启，但当前没有满足投放条件的创意。',error:cp.issueReason||'当前存在异常，暂时无法正常投放。'};
    return descriptions[issue.key]||'请查看下属广告组和创意的投放情况。';
  },
  showDeliveryIssue(level,name,issue,cp){
    this.modal(`<div class="modal-head"><div><h3>投放情况说明</h3><p>${level}：${name}</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="notice ${issue.cls==='red'?'warning':'info'}"><span class="badge ${issue.cls}">${issue.label}</span><div style="margin-top:10px;line-height:1.7">${this.deliveryIssueDescription(issue,cp)}</div></div>${cp.issueReason?`<div class="card card-pad" style="margin-top:14px"><b>异常详情</b><div style="margin-top:8px;line-height:1.7">${cp.issueReason}</div></div>`:''}</div><div class="modal-foot"><button class="btn btn-primary" onclick="CampaignApp.closeModal()">我知道了</button></div>`);
  },
  renderUnifiedPlans(){
    const type='rtb',status=document.getElementById('unifiedStatusFilter')?.value||'',issueFilter=document.getElementById('unifiedIssueFilter')?.value||'',scheduleFilter=document.getElementById('unifiedScheduleFilter')?.value||'',kw=(document.getElementById('unifiedSearch')?.value||'').trim().toLowerCase(),today=new Date().toISOString().slice(0,10);
    const all=DB.campaigns.filter(c=>{const creatives=DB.creatives.filter(a=>a.camp===c.id),issue=this.unifiedPlanIssue(c,creatives),running=(!c.start||c.start<=today)&&(!c.end||c.end>=today),upcoming=!!c.start&&c.start>today,ended=!!c.end&&c.end<today,scheduleMatch=!scheduleFilter||(scheduleFilter==='running'&&running)||(scheduleFilter==='upcoming'&&upcoming)||(scheduleFilter==='ended'&&ended);return (!this.opsPlanVisible||this.opsPlanVisible(c))&&(status==='archived'||c.status!=='archived')&&(type==='all'||c.mode===type)&&(!status||c.status===status)&&(!issueFilter||issue.key===issueFilter)&&scheduleMatch&&(!kw||[c.name,c.id,c.alias].some(v=>(v||'').toLowerCase().includes(kw)));});
    const resultCount=document.getElementById('deliveryResultCount');if(resultCount)resultCount.textContent=`${all.length} 个计划`;
    const list=this.pageSlice(all,'unifiedPlan');
    this.visibleUnifiedIds=list.filter(c=>true).map(c=>c.id);
    const selectable=this.visibleUnifiedIds.length>0&&this.visibleUnifiedIds.every(id=>this.unifiedSelected?.has(id));
    const showType=false,table=document.querySelector('.plan-list-table');
    table?.classList.toggle('show-type',showType);table?.classList.toggle('type-hidden',!showType);
    
    const heads=[['选择','select-col'],...(([])),['广告计划','plan-name-col'],['状态','status-col'],['投放情况','issue-col'],['预算','money-col'],['花费','money-col'],['剩余预算','money-col wide'],['曝光','num metric-col'],['点击','num metric-col'],['CTR','num metric-col'],['CPC','num metric-col'],['CPM','num metric-col'],['开始日期','date-col'],['结束日期','date-col'],...(([])),['操作','act']];
    document.getElementById('unifiedPlanHead').innerHTML=heads.map(([h,cls],i)=>i===0?`<th class="select-col"><input type="checkbox" aria-label="选择本页 RTB 计划" ${selectable?'checked':''} onchange="CampaignApp.toggleAllUnified(this.checked)"></th>`:`<th class="${cls}">${h}</th>`).join('');
    document.getElementById('unifiedPlanBody').innerHTML=list.map(cp=>{
      const creatives=DB.creatives.filter(a=>a.camp===cp.id),imps=creatives.reduce((s,a)=>s+(a.imps||0),0),clicks=creatives.reduce((s,a)=>s+(a.clicks||0),0),ctr=imps?(clicks/imps*100).toFixed(2)+'%':'—',spend=cp.spend||0,budget=cp.budget||cp.totalBudget||cp.dailyBudget||0,remaining=Math.max(0,budget-spend),cpc=clicks?spend/clicks:null,cpm=imps?spend/imps*1000:null,issue=this.unifiedPlanIssue(cp,creatives);
      const statusAction=cp.status==='active'?'暂停投放':'恢复投放',nextStatus=cp.status==='active'?'paused':'active';
      const action=(cp.status==='archived'?'<span class="cell-sub">仅供查看</span>':`<div class="plan-row-actions"><button class="plan-row-action" onclick="CampaignApp.openCampaignEdit('${cp.id}',true)">编辑</button><button class="plan-row-action" onclick="CampaignApp.confirmPlanStatus('${cp.id}','${nextStatus}')">${statusAction.replace('投放','')}</button>${this.deliveryMoreMenu('plan',cp.id)}</div>`);
      
      const typeCell=('');

      return `<tr class="${this.unifiedSelected?.has(cp.id)?'is-selected':''}"><td class="select-col"><input type="checkbox" aria-label="选择 ${cp.name}" ${this.unifiedSelected?.has(cp.id)?'checked':''} onchange="CampaignApp.toggleUnifiedSelection('${cp.id}',this.checked)"></td>${typeCell}<td class="plan-name-col"><button class="link-btn" title="进入广告计划详情" onclick="CampaignApp.openPlan('${cp.id}')"><b>${cp.name}</b></button><div class="cell-sub">${cp.alias&&cp.alias.trim()!==cp.name.trim()?cp.alias+' · ':''}${cp.id}</div></td><td class="status-col">${this.statusBadge(cp.status)}</td><td class="issue-col"><span class="badge ${issue.cls}">${issue.label}</span></td><td class="money-col">${(fmtMoney(budget))}</td><td class="money-col">${(fmtMoney(spend))}</td><td class="money-col wide">${(fmtMoney(remaining))}</td><td class="num metric-col">${fmtK(imps)}</td><td class="num metric-col">${fmtK(clicks)}</td><td class="num metric-col">${ctr}</td><td class="num metric-col">${cpc===null?'—':fmtMoney(cpc)}</td><td class="num metric-col">${cpm===null?'—':fmtMoney(cpm)}</td><td class="date-col">${cp.start||'—'}</td><td class="date-col">${cp.end||'长期投放'}</td><td class="act">${action}</td></tr>`;
    }).join('')||`<tr><td colspan="${heads.length}"><div class="empty">暂无符合条件的广告计划</div></td></tr>`;
    this.styleDeliveryActionButtons();
    document.getElementById('unifiedPlanPager').innerHTML=this.pagerHTML('unifiedPlan',all.length);
    this.renderUnifiedBulkBar();
  },
  toggleUnifiedSelection(id,checked){this.unifiedSelected=this.unifiedSelected||new Set();checked?this.unifiedSelected.add(id):this.unifiedSelected.delete(id);this.renderUnifiedPlans();},
  toggleAllUnified(checked){this.unifiedSelected=this.unifiedSelected||new Set();(this.visibleUnifiedIds||[]).forEach(id=>checked?this.unifiedSelected.add(id):this.unifiedSelected.delete(id));this.renderUnifiedPlans();},
  clearUnifiedSelection(){this.unifiedSelected=new Set();this.renderUnifiedPlans();},
  renderUnifiedBulkBar(){const bar=document.getElementById('unifiedBulkBar'),count=this.unifiedSelected?.size||0;if(!bar)return;bar.classList.toggle('show',count>0);document.getElementById('unifiedBulkCount').textContent=`已选择 ${count} 条 RTB 计划`;},
  openPlanActions(id){
    const cp=DB.campaigns.find(c=>c.id===id);if(!cp||false)return;
    const next=cp.status==='active'?'paused':'active',verb=next==='paused'?'暂停投放':'恢复投放';
    this.modal(`<div class="modal-head"><div><h3>管理广告计划</h3><p>${cp.alias||cp.name} · ${cp.id}</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body plan-action-list"><button onclick="CampaignApp.closeModal();CampaignApp.openCampaignEdit('${cp.id}',true)">${svg(I.edit)}<span><b>编辑广告计划</b><small>修改计划名称、投放周期和预算</small></span></button><button onclick="CampaignApp.closeModal();CampaignApp.confirmPlanStatus('${cp.id}','${next}')">${svg(next==='paused'?I.pause:I.play)}<span><b>${verb}</b><small>${next==='paused'?'下属广告组和创意将停止生效，但保留各自状态':'仅恢复原本启用且审核通过的下属对象'}</small></span></button></div>`,true);
  },
  confirmPlanStatus(id,status){const cp=DB.campaigns.find(c=>c.id===id);if(!cp||false||cp.status==='archived')return;const pause=status==='paused',content=pause?this.deliveryImpact('info','广告将暂时停止投放','计划下的广告组和创意会停止生效，但它们自身的启停和审核状态不会改变。之后可以恢复该计划。'):'<p>恢复后，仅原本启用、审核通过且仍在投放周期内的广告组和创意会重新生效。</p>';this.modal(`<div class="modal-head"><div><h3>${pause?'暂停':'恢复'}广告计划</h3><p>${cp.alias||cp.name}</p></div></div><div class="modal-body">${content}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.applyPlanStatus(['${id}'],'${status}')">确认${pause?'暂停':'恢复'}</button></div>`,true);},
  confirmBulkPlanStatus(status){const ids=[...(this.unifiedSelected||[])],pause=status==='paused';if(!ids.length)return;this.pendingBulkPlanIds=ids;this.modal(`<div class="modal-head"><div><h3>批量${pause?'暂停':'恢复'}投放</h3><p>将处理 ${ids.length} 条 RTB 广告计划</p></div></div><div class="modal-body"><p>${pause?'所有选中计划及其下属广告组、创意将停止生效；子对象自身状态保持不变。':'仅恢复符合投放条件的计划；子对象仍需处于启用且审核通过状态。'}</p></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.applyPlanStatus(CampaignApp.pendingBulkPlanIds,'${status}')">确认${pause?'暂停':'恢复'} ${ids.length} 条计划</button></div>`,true);},
  applyPlanStatus(ids,status){let changed=0;ids.forEach(id=>{const cp=DB.campaigns.find(c=>c.id===id);if(true&&cp.status!=='archived'&&cp.status!==status){cp.status=status;changed++;}});this.save();this.closeModal();this.unifiedSelected=new Set();if(this.cur==='campdetail')this.go('campdetail');else this.renderUnifiedPlans();this.toast(`${changed} 条广告计划已${status==='paused'?'暂停':'恢复'}`);},
  
  
  
  startRtbCreate(){ this.beginNewRtb(); },
  beginNewRtb(){ this.closeModal();this.ufWorking=null;this.ufInitialDirty=false;this.curCamp=null;this.go('newplan'); },
  
  
  
  
  
  
  
  openPlan(id){
    this.curCamp = id;
    const cp=DB.campaigns.find(c=>c.id===id);
    this.planListMode=cp?.mode||'rtb';
    PAGES.campdetail.nav='plans';
    this.go('campdetail');
  },
  togglePlan(id, e){
    if(e) e.stopPropagation();
    const cp = DB.campaigns.find(x=>x.id===id); if(!cp) return;
    
    if(!['active','paused'].includes(cp.status))return;
    this.confirmPlanStatus(id,cp.status==='active'?'paused':'active');
  },
  openCampaignEdit(id,returnToList=false){
    const cp=DB.campaigns.find(c=>c.id===id);if(!cp)return;
    
    this.editFlow={type:'campaign',id,returnPage:returnToList?'plans':'campdetail'};
    this.curCamp=id;this.go('newplan');
  },
  saveCampaignEdit(){const cp=DB.campaigns.find(c=>c.id===this.editCampId);if(!cp)return;const name=document.getElementById('editCampName').value.trim(),budget=Number(document.getElementById('editCampBudget').value||0),start=document.getElementById('editCampStart').value,end=document.getElementById('editCampEnd').value;if(!name||!budget){this.toast('请填写计划名称和预算','warn');return;}if(cp.duration!=='ongoing'&&(!start||!end||end<start)){this.toast('结束日期不能早于开始日期','warn');return;}cp.name=name;cp.start=start;cp.end=end;if(cp.duration==='ongoing'){cp.dailyBudget=budget;cp.budget=budget;cp.period='长期投放';}else{cp.totalBudget=budget;cp.budget=budget;cp.period=`${cp.start} 至 ${cp.end}`;}this.save();this.closeModal();if(this.editCampReturnToList){this.editCampReturnToList=false;this.renderUnifiedPlans();}else this.go('campdetail');this.toast('广告计划已更新');},

  /* =============================================================
     广告计划详情：计划概览 + 下属广告组
     ============================================================= */
  view_campdetail(){
    const cp = DB.campaigns.find(c=>c.id===this.curCamp)||{name:'—',id:'—'};
    const ads=DB.creatives.filter(a=>a.camp===cp.id);
    const groupObjects=(DB.adGroups||[]).filter(g=>g.camp===cp.id);
    const groups=[...groupObjects];
    const showGoal=Boolean(window.ConversionTracking);
    [...new Set(ads.map(a=>a.group||'默认广告组'))].forEach(name=>{if(!groups.some(g=>g.name===name))groups.push({id:'',camp:cp.id,name,status:'active',format:ads.find(a=>(a.group||'默认广告组')===name)?.fmt,inventory:cp.placement});});
    const spend=cp.spend||0,budget=cp.duration==='ongoing'?(cp.dailyBudget||cp.budget):(cp.totalBudget||cp.budget);
    const planIssue=this.unifiedPlanIssue(cp,ads),planIssueText=this.deliveryIssueDescription(planIssue,cp);
    return `
    <nav class="detail-breadcrumb" aria-label="面包屑"><button onclick="CampaignApp.go('plans')">广告投放</button><i>/</i><span aria-current="page">${cp.name}</span></nav>
    <div class="page-head campaign-detail-head">
      <div><div class="detail-title-line"><h1>${cp.name}</h1>${this.statusBadge(cp.status)}</div><p>${cp.id} · ${('RTB 自助投放')} · ${cp.alias||'未设置客户备注'}</p></div>
      <div class="spacer"></div>
      ${(`<button class="btn btn-ghost" onclick="CampaignApp.openCampaignEdit('${cp.id}')">${svg(I.edit)}编辑广告计划</button><button class="btn btn-ghost" onclick="CampaignApp.confirmPlanStatus('${cp.id}','${cp.status==='paused'?'active':'paused'}')">${svg(cp.status==='paused'?I.play:I.pause)}${cp.status==='paused'?'恢复广告计划':'暂停广告计划'}</button><button class="btn btn-ghost" onclick="CampaignApp.confirmDeleteDeliveryObject('plan','${cp.id}')">${svg(I.trash)}删除</button><button class="btn btn-primary" onclick="CampaignApp.startNewGroup('${cp.id}')">${svg(I.plus)}新建广告组</button>`)}
    </div>
    <div class="card group-setting-summary" aria-label="广告计划概览">
      <div class="group-summary-head">
        <div><b>投放概览</b><span class="badge ${planIssue.cls}">${planIssue.label}</span>${planIssue.key!=='ready'?`<span class="group-issue-reason">${planIssueText}</span>`:''}</div>
        ${(`<button class="text-link" onclick="CampaignApp.openCampaignEdit('${cp.id}')">查看或修改投放设置</button>`)}
      </div>
      <dl class="group-setting-grid plan-setting-grid">
        <div><dt>投放类型</dt><dd>${('RTB 自助投放')}</dd></div>
        <div class="group-setting-period"><dt>投放周期</dt><dd>${cp.period||'—'}</dd></div>
        ${(`<div><dt>花费</dt><dd>${fmtMoney(spend)}</dd></div><div><dt>预算</dt><dd>${fmtMoney(budget||0)}</dd></div><div><dt>每日上限</dt><dd>${cp.dailyCap?fmtMoney(cp.dailyCap):'未单独设置'}</dd></div>`)}
      </dl>
    </div>
    ${('')}
    ${location.pathname.endsWith('/ops.html')?window.TrafficListScopes?.summaryHTML('campaign',cp.id)||'':''}
    <div class="card group-list-card"><div class="card-head"><div><b>广告组</b><div class="cell-sub">共 <span id="visibleGroupCount">${groups.length}</span> 个广告组；点击名称进入广告组详情</div></div><div class="spacer"></div>${groups.length?`<input class="input group-search" id="campaignGroupSearch" placeholder="搜索广告组名称 / ID" oninput="CampaignApp.filterCampaignGroups()"><select class="select group-status-filter" id="campaignGroupStatus" style="box-sizing:border-box;flex:0 0 200px;width:200px;min-width:200px;max-width:200px;padding-left:16px;padding-right:44px" onchange="CampaignApp.filterCampaignGroups()"><option value="">全部状态</option><option value="active">投放中</option><option value="draft">草稿</option><option value="review">审核中</option><option value="paused">已暂停</option><option value="needs-creative">待创建创意</option></select>`:''}</div>
      <div class="table-wrap"><table class="campaign-group-table ${('')}"><thead><tr><th>广告组</th>${showGoal?'<th>投放目标</th>':''}<th>状态</th><th>投放情况</th><th>排期</th>${('<th>预算</th><th>竞价方式</th><th>出价</th>')}<th class="num">创意</th><th class="num">曝光</th><th class="num">点击</th><th class="num">CTR</th>${('<th class="act">操作</th>')}</tr></thead><tbody id="campaignGroupRows">
      ${groups.map(g=>{const ga=ads.filter(a=>a.groupId===g.id||(!a.groupId&&a.camp===g.camp&&a.group===g.name)),gi=ga.reduce((s,a)=>s+(a.imps||0),0),gc=ga.reduce((s,a)=>s+(a.clicks||0),0),gctr=gi?(gc/gi*100).toFixed(2)+'%':'—',needsCreative=ga.length===0,groupIssue=this.groupDeliveryIssue(g,cp,ga),canToggle=['active','paused'].includes(g.status),toggleLabel=g.status==='paused'?'恢复':'暂停',actions=`<div class="plan-row-actions"><button class="plan-row-action" onclick="CampaignApp.openGroupEdit('${g.id}','campdetail')">编辑</button>${canToggle?`<button class="plan-row-action" onclick="CampaignApp.confirmGroupStatus('${g.id}','campdetail')">${toggleLabel}</button>`:''}</div>`;return `<tr data-group-row data-search="${(g.name+' '+g.id).toLowerCase()}" data-status="${needsCreative?'needs-creative':g.status}"><td><button class="link-btn" onclick="CampaignApp.openGroupDetail('${g.id}','${g.name.replaceAll("'","&#39;")}')"><b>${g.name}</b></button><div class="cell-sub">${g.id}</div></td>${showGoal?`<td>${HostApp.accountEsc(this.groupGoalLabel(g.deliveryGoal))}</td>`:''}<td>${this.statusBadge(g.status)}</td><td><span class="badge ${groupIssue.cls}">${groupIssue.label}</span></td><td>${g.start||cp.start||'—'}<div class="cell-sub">${g.end?'至 '+g.end:'长期投放'}</div></td>${(`<td>${fmtMoney(g.budget||0)}</td><td>${g.bidType||'CPM'}</td><td>${fmtMoney(g.bid||0)}</td>`)}<td class="num">${needsCreative?((`<button class="text-link" onclick="CampaignApp.openNewCreativeForGroup('${g.id}')">创建创意</button>`)):ga.length}</td><td class="num">${fmtK(gi)}</td><td class="num">${fmtK(gc)}</td><td class="num">${gctr}</td>${(`<td class="act">${actions}</td>`)}</tr>`}).join('')||`<tr><td colspan="${showGoal?13:12}"><div class="empty">${svg(I.group||I.camp)}<div>当前广告计划还没有广告组</div>${(`<button class="btn btn-primary btn-sm" onclick="CampaignApp.startNewGroup('${cp.id}')">创建第一个广告组</button>`)}</div></td></tr>`}
      </tbody></table></div></div>`;
  },
  filterCampaignGroups(){
    const keyword=(document.getElementById('campaignGroupSearch')?.value||'').trim().toLowerCase();
    const status=document.getElementById('campaignGroupStatus')?.value||'';
    const rows=[...document.querySelectorAll('#campaignGroupRows [data-group-row]')];
    let visible=0;
    rows.forEach(row=>{const show=(!keyword||row.dataset.search.includes(keyword))&&(!status||row.dataset.status===status);row.style.display=show?'':'none';if(show)visible++;});
    const count=document.getElementById('visibleGroupCount');if(count)count.textContent=visible;
  },
  after_campdetail(){ this.enhanceDeliveryActionColumns(); },
  after_groupdetail(){ this.enhanceDeliveryActionColumns(); },
  enhanceDeliveryActionColumns(){
    document.querySelectorAll('tbody tr').forEach(row=>{
      if(row.textContent.includes('已归档')){ row.style.display='none'; return; }
      const actions=[...row.querySelectorAll('.plan-row-actions,.cell-flex')].find(el=>[...el.querySelectorAll('button')].some(b=>/编辑/.test(b.textContent)));if(!actions)return;
      const edit=[...actions.querySelectorAll('button')].find(b=>/编辑/.test(b.textContent));if(!edit)return;
      const call=edit.getAttribute('onclick')||'';
      const match=call.match(/open(GroupEdit|Creative)\('([^']+)'/);if(!match)return;
      const type=match[1]==='GroupEdit'?'group':'creative',id=match[2];
      [...actions.querySelectorAll('button')].filter(b=>/删除|归档/.test(b.textContent)).forEach(b=>b.remove());
      if(!actions.querySelector('.action-more'))actions.insertAdjacentHTML('beforeend',this.deliveryMoreMenu(type,id));
    });
    this.styleDeliveryActionButtons();
  },
  switchCampaignTab(btn, tab){
    if(tab==='data')return;
    document.querySelectorAll('#campaignTabs button').forEach(b=>b.classList.toggle('active',b===btn));
    const panel=document.getElementById('campaignTabPanel');
    const creativePanel=document.getElementById('campaignCreativePanel');
    if(!panel || !creativePanel) return;
    creativePanel.style.display=tab==='creatives'?'block':'none';
    panel.style.display=tab==='creatives'?'none':'block';
    if(tab==='creatives'){ this.renderAds(this.adFilter||''); return; }
    const cp=DB.campaigns.find(c=>c.id===this.curCamp)||{};
    const ads=DB.creatives.filter(a=>a.camp===cp.id);
    const groupObjects=(DB.adGroups||[]).filter(g=>g.camp===cp.id);
    const groups=[...new Set([...groupObjects.map(g=>g.name),...ads.map(a=>a.group||'默认广告组')])];
    const imps=ads.reduce((s,a)=>s+(a.imps||0),0), clicks=ads.reduce((s,a)=>s+(a.clicks||0),0);
    if(tab==='overview') panel.innerHTML=`<div class="grid cols-3 benchmark-grid">
      <div class="card"><div class="card-pad"><div class="section-kicker">PERFORMANCE</div><h3>交付表现</h3><div class="metric-pair"><div><b>${fmtK(imps)}</b><span>曝光</span></div><div><b>${fmtK(clicks)}</b><span>点击</span></div><div><b>${imps?(clicks/imps*100).toFixed(2):'—'}%</b><span>CTR</span></div></div></div></div>
      <div class="card"><div class="card-pad"><div class="section-kicker">STRUCTURE</div><h3>投放结构</h3><p class="muted-copy">${groups.length} 个广告组 · ${ads.length} 个创意</p><button class="text-link" onclick="CampaignApp.switchCampaignTab(document.querySelectorAll('#campaignTabs button')[2],'groups')">查看广告组 →</button></div></div>
      <div class="card"><div class="card-pad"><div class="section-kicker">ATTENTION</div><h3>待处理事项</h3><p class="muted-copy">1 个创意版本正在审核，当前线上版本继续生效。</p><button class="text-link" onclick="CampaignApp.switchCampaignTab(document.querySelectorAll('#campaignTabs button')[5],'changes')">查看变更 →</button></div></div>
    </div>`;
    if(tab==='model') panel.innerHTML=this.objectModelHTML();
    if(tab==='groups'){
      const showGoal=Boolean(window.ConversionTracking);
      panel.innerHTML=`<div class="card"><div class="card-head"><div><b>广告组</b><div class="cell-sub">进入广告组可查看当前创意或继续新建创意</div></div>${(`<div class="spacer"></div><button class="btn btn-primary btn-sm" onclick="CampaignApp.startNewGroup('${cp.id}')">${svg(I.plus)}新建广告组</button>`)}</div><div class="table-wrap"><table><thead><tr><th>广告组</th><th>广告位与规格</th>${showGoal?'<th>投放目标</th>':''}<th>状态</th><th class="num">创意</th><th class="num">曝光</th><th class="num">点击</th><th class="num">CTR</th><th class="act">操作</th></tr></thead><tbody>${groups.map(g=>{const ga=ads.filter(a=>(a.group||'默认广告组')===g),gi=ga.reduce((s,a)=>s+a.imps,0),gc=ga.reduce((s,a)=>s+a.clicks,0),gctr=gi?(gc/gi*100).toFixed(2)+'%':'—',obj=groupObjects.find(x=>x.name===g);return `<tr><td><div class="cell-main" style="color:var(--accent);cursor:pointer" onclick="CampaignApp.openGroupDetail('${obj?.id||''}','${g.replaceAll("'","&#39;")}')">${g}</div><div class="cell-sub">${obj?.id||'与 SSP 广告组同步'}</div></td><td>${obj?.inventory||cp.placement||'—'}<div class="cell-sub">${ga[0]?.size||FMT[obj?.format]?.name||'待添加创意'}</div></td>${showGoal?`<td>${HostApp.accountEsc(this.groupGoalLabel(obj?.deliveryGoal))}</td>`:''}<td>${this.statusBadge(obj?.status||'active')}</td><td class="num">${ga.length}</td><td class="num">${fmtK(gi)}</td><td class="num">${fmtK(gc)}</td><td class="num">${gctr}</td><td class="act"><button class="btn btn-ghost btn-sm" onclick="CampaignApp.openGroupDetail('${obj?.id||''}','${g.replaceAll("'","&#39;")}')">进入广告组</button></td></tr>`}).join('')||`<tr><td colspan="${showGoal?9:8}"><div class="empty">暂无广告组</div></td></tr>`}</tbody></table></div></div>`;
    }
    if(tab==='changes') panel.innerHTML=`<div class="card"><div class="card-pad"><div class="timeline-item"><span class="timeline-dot review"></span><div><b>创意内容变更审核中</b><p>图片、主文案与落地页已提交；当前生效版本不受影响。</p><small>今天 10:26 · Amy 提交</small></div><span class="badge amber">审核中</span></div><div class="timeline-item"><span class="timeline-dot ok"></span><div><b>Campaign 由运营同步至 T1</b><p>广告位、投放周期与 SSP 层级关系已建立。</p><small>2026-08-08 16:40 · 系统</small></div><span class="badge green">已完成</span></div></div></div>`;
  },
  objectModelHTML(){
    return `<div class="model-legend">
      <div><b>字段归属口径</b><span>蓝色字段与 SSP 对齐并入库；紫色字段只服务 T1 产品；灰色字段由 T1 计算展示，不回写 SSP。</span></div>
      <div class="legend">${fieldSourceBadge('ssp')}${fieldSourceBadge('t1')}${fieldSourceBadge('derived')}</div>
    </div>
    <div class="object-flow">${OBJECT_MODEL.map((o,i)=>`<div class="object-node"><span>${o.level}</span><div><b>${o.name}</b><small>${o.role}</small></div></div>${i<OBJECT_MODEL.length-1?'<i>→</i>':''}`).join('')}</div>
    ${OBJECT_MODEL.map(o=>`<div class="card model-card">
      <div class="card-head"><div><div class="section-kicker">LEVEL ${o.level}</div><b>${o.name}</b><div class="cell-sub">${o.role} · ${o.relation}</div></div></div>
      <div class="table-wrap"><table><thead><tr><th style="width:28%">字段</th><th style="width:18%">数据归属</th><th>设计与同步说明</th></tr></thead><tbody>
        ${o.fields.map(f=>`<tr><td><div class="cell-main">${f[0]}</div></td><td>${fieldSourceBadge(f[1])}</td><td class="cell-sub">${f[2]}</td></tr>`).join('')}
      </tbody></table></div></div>`).join('')}
    <div class="notice info"><b>父子约束：</b>Campaign 是时间和预算硬边界；广告组创建时复制 Campaign 排期但之后不持续联动；广告形式与库存联动并约束第三层素材规格；父级暂停或到期会阻止下层交付，但不覆盖下层自身的启停与审核状态。</div>`;
  },
  openGroupDetail(id,name){
    const group=(DB.adGroups||[]).find(g=>g.id===id)||(DB.adGroups||[]).find(g=>g.camp===this.curCamp&&g.name===name);
    if(group){this.curGroup=group.id;this.curCamp=group.camp;}else{this.curGroup=null;this.curGroupName=name;}
    PAGES.groupdetail.nav='plans';this.go('groupdetail');
  },
  
  view_groupdetail(){
    const group=(DB.adGroups||[]).find(g=>g.id===this.curGroup)||{name:this.curGroupName||'默认广告组',camp:this.curCamp,status:'active'};
    const cp=DB.campaigns.find(c=>c.id===group.camp)||{},ads=DB.creatives.filter(a=>a.camp===cp.id&&(a.groupId===group.id||(!a.groupId&&a.group===group.name)));
    const groupIssue=this.groupDeliveryIssue(group,cp,ads);
    const isRtb=true,groupCanToggle=['active','paused'].includes(group.status),groupToggleLabel=group.status==='paused'?'恢复广告组':'暂停广告组';
    const groupImps=ads.reduce((sum,a)=>sum+(a.imps||0),0),groupSpend=group.spend??((cp.imps||0)>0?(cp.spend||0)*groupImps/cp.imps:0);
    const deliveryText=this.deliveryIssueDescription(groupIssue,cp);
    return `<nav class="detail-breadcrumb" aria-label="面包屑"><button onclick="CampaignApp.go('plans')">广告投放</button><i>/</i><button onclick="CampaignApp.openPlan('${cp.id}')">${cp.name||'广告计划'}</button><i>/</i><span aria-current="page">${group.name}</span></nav>
    <div class="page-head"><div><div class="detail-title-line"><h1>${group.name}</h1>${this.statusBadge(group.status)}</div><p>${group.id||'SSP 同步广告组'} · 所属计划：${cp.name||'—'}</p></div><div class="spacer"></div>${(`<button class="btn btn-ghost" onclick="CampaignApp.openGroupEdit('${group.id}')">${svg(I.edit)}编辑广告组</button>${groupCanToggle?`<button class="btn btn-ghost" onclick="CampaignApp.confirmGroupStatus('${group.id}')">${svg(group.status==='paused'?I.play:I.pause)}${groupToggleLabel}</button>`:''}<button class="btn btn-ghost" onclick="CampaignApp.confirmDeleteDeliveryObject('group','${group.id}')">${svg(I.trash)}删除</button><button class="btn btn-primary" onclick="CampaignApp.openNewCreativeForGroup('${group.id}')">${svg(I.plus)}新建广告创意</button>`)}</div>
    ${(`<div class="card group-setting-summary">
      <div class="group-summary-head">
        <div><b>投放设置</b><span class="badge ${groupIssue.cls}">${groupIssue.label}</span>${groupIssue.key!=='ready'?`<span class="group-issue-reason">${deliveryText}</span>`:''}</div>
        <button class="text-link" onclick="CampaignApp.openGroupEdit('${group.id}')">查看或修改投放设置</button>
      </div>
      <dl class="group-setting-grid">
        <div class="group-setting-period"><dt>投放周期</dt><dd>${group.start||cp.start||'—'} 至 ${group.end||cp.end||'长期投放'}</dd></div>
        <div><dt>花费</dt><dd>${fmtMoney(groupSpend)}</dd></div>
        <div><dt>预算</dt><dd>${fmtMoney(group.budget||0)}</dd></div>
        <div><dt>每日上限</dt><dd>${group.dailyCap?fmtMoney(group.dailyCap):'未单独设置'}</dd></div>
        ${window.ConversionTracking?`<div><dt>投放目标</dt><dd>${HostApp.accountEsc(this.groupGoalLabel(group.deliveryGoal))}</dd></div>`:''}
        <div><dt>竞价方式</dt><dd>${group.bidType||'CPM'}</dd></div>
        <div><dt>出价</dt><dd>${fmtMoney(group.bid||0)}</dd></div>
      </dl>
    </div>`)}
    ${('')}
    ${location.pathname.endsWith('/ops.html')?window.TrafficListScopes?.summaryHTML('group',group.id)||'':''}
    <div class="card creative-priority-card"><div class="card-head"><div><b>广告创意</b><div class="cell-sub">审核状态说明内容是否可用；投放状态同时受计划、广告组和创意自身状态影响</div></div>${(`<div class="spacer"></div><button class="btn btn-primary btn-sm" onclick="CampaignApp.openNewCreativeForGroup('${group.id}')">${svg(I.plus)}新建创意</button>`)}</div><div class="table-wrap"><table><thead><tr><th>广告创意</th><th>素材规格</th><th>审核状态</th><th>投放状态</th><th class="num">曝光</th><th class="num">点击</th><th class="num">CTR</th><th>更新时间</th><th class="act">操作</th></tr></thead><tbody>${ads.map(a=>{const ctr=a.imps?((a.clicks||0)/a.imps*100).toFixed(2)+'%':'—',creativeIssue=this.creativeDeliveryIssue(a,group,cp),reviewState=a.pendingVersion?'<span class="badge green">当前版本已通过</span><div class="cell-sub" style="margin-top:4px">'+(a.pendingVersion.status==='rejected'?'新版本被驳回':'新版本审核中')+'</div>':this.statusBadge(a.status),canToggle=isRtb&&['active','paused'].includes(a.status),toggleLabel=a.status==='paused'?'恢复':'暂停',updated=a.pendingVersion?.submittedAt?new Date(a.pendingVersion.submittedAt).toLocaleDateString('zh-CN'):a.updated||a.created||'—';return `<tr><td><div class="cell-flex">${creativeThumb(a)}<div><button class="link-btn" onclick="CampaignApp.openCreativePreview('${a.id}')"><b>${a.name}</b></button><div class="cell-sub">${a.id} · V${a.version||1} · ${a.headline||'未填写标题'}</div></div></div></td><td>${a.size||'—'}</td><td>${reviewState}</td><td>${this.creativeDiagnosticStatus(a.id,creativeIssue,this.creativeDiagnostic(a,group,cp))}</td><td class="num">${fmtK(a.imps||0)}</td><td class="num">${fmtK(a.clicks||0)}</td><td class="num">${ctr}</td><td>${updated}</td><td class="act"><div class="cell-flex"><button class="plan-row-action" onclick="CampaignApp.openCreative('${a.id}')">${svg(I.edit)}编辑</button>${canToggle?`<button class="plan-row-action" onclick="CampaignApp.confirmCreativeStatus('${a.id}')">${svg(a.status==='paused'?I.play:I.pause)}${toggleLabel}</button>`:''}<button class="plan-row-action" onclick="CampaignApp.openCopyCreative('${a.id}','groupdetail')">${svg(I.copy)}复制</button><button class="plan-row-action" onclick="CampaignApp.confirmDeleteDeliveryObject('creative','${a.id}')">${svg(I.trash)}删除</button></div></td></tr>`}).join('')||`<tr><td colspan="9"><div class="empty">${svg(I.creative)}<div>当前广告组还没有广告创意</div>${(`<button class="btn btn-primary btn-sm" onclick="CampaignApp.openNewCreativeForGroup('${group.id}')">创建第一条创意</button>`)}</div></td></tr>`}</tbody></table></div></div>`;
  },
  openCreativePreview(id){
    const a=DB.creatives.find(x=>x.id===id);if(!a)return;const cp=DB.campaigns.find(c=>c.id===a.camp)||{},group=(DB.adGroups||[]).find(g=>g.id===a.groupId)||{},asset=DB.assetFiles.find(f=>f.id===a.assetId)||{},issue=this.creativeDeliveryIssue(a,group,cp),ctr=a.imps?((a.clicks||0)/a.imps*100).toFixed(2)+'%':'—';
    const showPendingNotice=a.pendingVersion&&(a.pendingVersion.status!=='rejected'||!window.CreativeDeliveryDiagnostics);
    this.modal(`<div class="modal-head"><div><h3>${a.name}</h3><p>${a.id} · 当前版本 V${a.version||1}</p></div><div class="spacer"></div><span class="badge ${issue.cls}">${issue.label}</span><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body">${showPendingNotice?`<div class="notice info" style="margin-bottom:16px"><b>${a.pendingVersion.status==='rejected'?'新版本被驳回':'新版本审核中'}</b><div style="margin-top:5px">当前展示的是已通过的 V${a.version||1}；实际投放受启停、排期和预算约束。新内容审核通过后才会替换。</div></div>`:''}<div class="creative-preview-modal"><div class="creative-preview-large">${creativeThumb(a)}<span>${asset.name||a.size||'当前素材'}</span></div><div><dl class="delivery-readonly-grid"><div class="wide"><dt>所属广告计划</dt><dd>${cp.name||'—'}</dd></div><div class="wide"><dt>所属广告组</dt><dd>${group.name||a.group||'—'}</dd></div><div><dt>素材规格</dt><dd>${a.size||asset.dim||'—'}</dd></div><div><dt>曝光</dt><dd>${fmtK(a.imps||0)}</dd></div><div><dt>点击</dt><dd>${fmtK(a.clicks||0)}</dd></div><div><dt>CTR</dt><dd>${ctr}</dd></div><div><dt>广告形式</dt><dd>${({splashimg:'开屏',feed:'信息流',bbanner:'横幅',rect:'矩形',micon:'图标',text:'文字'})[a.fmt]||FMT[a.fmt]?.name||'—'}</dd></div><div class="wide"><dt>标题</dt><dd>${a.headline||'—'}</dd></div><div class="wide"><dt>描述</dt><dd>${a.description||'—'}</dd></div><div class="wide"><dt>CTA文案</dt><dd>${a.cta||'—'}</dd></div><div><dt>跳转类型</dt><dd>外部跳转</dd></div><div class="wide"><dt>目标链接</dt><dd class="mono">${a.landing||'—'}</dd></div></dl></div></div>${this.creativeSourcePreviewHTML(a)}</div><div class="modal-foot"><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.closeModal()">关闭</button></div>`,true);
  },
  confirmGroupStatus(id,returnPage='groupdetail'){
    const group=(DB.adGroups||[]).find(g=>g.id===id);if(!group||!['active','paused'].includes(group.status))return;
    const pause=group.status==='active';
    const content=pause?this.deliveryImpact('info','广告将暂时停止投放','该广告组下的创意会停止生效，但创意自身的启停和审核状态不会改变。之后可以恢复该广告组。'):'<p>恢复后，仅审核通过、处于启用状态且满足计划约束的创意会重新投放。</p>';
    this.modal(`<div class="modal-head"><div><h3>${pause?'暂停':'恢复'}广告组</h3><p>${group.name} · ${group.id}</p></div></div><div class="modal-body">${content}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.closeModal();CampaignApp.toggleGroupStatus('${id}','${returnPage}')">确认${pause?'暂停':'恢复'}</button></div>`,true);
  },
  toggleGroupStatus(id,returnPage='groupdetail'){
    const group=(DB.adGroups||[]).find(g=>g.id===id);if(!group||!['active','paused'].includes(group.status))return;
    const cp=DB.campaigns.find(c=>c.id===group.camp);
    const next=group.status==='paused'?'active':'paused';group.status=next;
    DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:next==='paused'?'暂停广告组':'恢复广告组',target:group.id,result:'成功'});
    this.save();this.go(returnPage);this.toast(next==='paused'?'广告组已暂停；下属创意自身状态保持不变':'广告组已恢复；符合条件的创意可继续投放');
  },
  confirmCreativeStatus(id,returnPage='groupdetail'){
    const creative=DB.creatives.find(a=>a.id===id);if(!creative||!['active','paused'].includes(creative.status))return;
    const pause=creative.status==='active';
    const content=pause?this.deliveryImpact('info','创意将暂时停止参与投放','审核状态和历史数据不会改变，之后可以恢复。'):'<p>恢复后，该创意仍需满足计划、广告组状态及审核要求才会实际投放。</p>';
    this.modal(`<div class="modal-head"><div><h3>${pause?'暂停':'恢复'}广告创意</h3><p>${creative.name} · ${creative.id}</p></div></div><div class="modal-body">${content}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.closeModal();CampaignApp.toggleCreativeStatus('${id}','${returnPage}')">确认${pause?'暂停':'恢复'}</button></div>`,true);
  },
  toggleCreativeStatus(id,returnPage='groupdetail'){
    const creative=DB.creatives.find(a=>a.id===id);if(!creative||!['active','paused'].includes(creative.status))return;
    const cp=DB.campaigns.find(c=>c.id===creative.camp);
    const next=creative.status==='paused'?'active':'paused';creative.status=next;creative.updated=new Date().toISOString().slice(0,10);
    DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:next==='paused'?'暂停广告创意':'恢复广告创意',target:creative.id,result:'成功'});
    this.save();if(returnPage==='legacyAds')this.renderAds(this.adFilter||'');else this.go(returnPage);this.toast(next==='paused'?'广告创意已暂停':'广告创意已恢复；是否实际投放仍取决于上级状态');
  },
  confirmArchiveDeliveryObject(type,id){
    const labels={plan:'广告计划',group:'广告组',creative:'广告创意'},label=labels[type];if(!label)return;
    const item=type==='plan'?DB.campaigns.find(x=>x.id===id):type==='group'?(DB.adGroups||[]).find(x=>x.id===id):DB.creatives.find(x=>x.id===id);if(!item)return;
    const cp=type==='plan'?item:DB.campaigns.find(c=>c.id===item.camp);
    const impact=`对象将从默认列表移出，且不能恢复投放；详情、历史报表和审计记录仍会保留。${type!=='creative'?' 下级对象也会停止实际投放，但自身状态不变。':''}`;
    this.modal(`<div class="modal-head"><div><h3>归档${label}</h3><p>${item.name||item.alias||item.id} · ${item.id}</p></div></div><div class="modal-body">${this.deliveryImpact('warning','归档后不可恢复投放',impact)}</div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.archiveDeliveryObject('${type}','${id}')">确认归档</button></div>`,true);
  },
  archiveDeliveryObject(type,id){
    const item=type==='plan'?DB.campaigns.find(x=>x.id===id):type==='group'?(DB.adGroups||[]).find(x=>x.id===id):DB.creatives.find(x=>x.id===id);if(!item)return;
    item.status='archived';item.archivedAt=new Date().toISOString();
    DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:`归档${type==='plan'?'广告计划':type==='group'?'广告组':'广告创意'}`,target:id,result:'成功'});
    this.save();this.closeModal();this.go(type==='creative'?'groupdetail':type==='group'?'campdetail':'plans');this.toast('已归档；历史数据和审计记录继续保留');
  },
  confirmDeleteDeliveryObject(type,id){
    const labels={plan:'广告计划',group:'广告组',creative:'广告创意'},label=labels[type];if(!label)return;
    const item=type==='plan'?DB.campaigns.find(x=>x.id===id):type==='group'?(DB.adGroups||[]).find(x=>x.id===id):DB.creatives.find(x=>x.id===id);if(!item)return;
    const cp=type==='plan'?item:DB.campaigns.find(c=>c.id===(item.camp||''));
    const childGroups=type==='plan'?(DB.adGroups||[]).filter(g=>g.camp===id):[],childCreatives=type==='plan'?DB.creatives.filter(a=>a.camp===id):type==='group'?DB.creatives.filter(a=>a.groupId===id||a.group===item.name&&a.camp===item.camp):[];
    const hasDelivery=Number(item.spend||0)>0||Number(item.imps||0)>0||Number(item.clicks||0)>0;
    const blocked=hasDelivery||childGroups.length>0||childCreatives.length>0;
    const reason=hasDelivery?'该对象已产生花费或投放数据。为保证报表和审计记录完整，不能删除；如确定不再使用，可以归档。':childGroups.length||childCreatives.length?`请先处理下属的${childCreatives.length?'广告创意':'广告组'}；系统不会级联删除。`:'';
    const content=blocked?this.deliveryImpact('warning','当前对象不能删除',reason):this.deliveryImpact('danger','删除后无法恢复','该对象会被永久删除，不能恢复；仅历史审计日志会继续保留。');
    this.modal(`<div class="modal-head"><div><h3>${blocked?'无法删除':'删除'}${label}</h3><p>${item.name||item.alias||item.id} · ${item.id}</p></div></div><div class="modal-body">${content}</div><div class="modal-foot"><button class="btn ${blocked?'btn-primary':'btn-ghost'}" onclick="CampaignApp.closeModal()">${blocked?'我知道了':'取消'}</button>${blocked?'':`<button class="btn btn-danger" onclick="CampaignApp.deleteDeliveryObject('${type}','${id}')">${svg(I.trash)}确认删除</button>`}</div>`,true);
  },
  deleteDeliveryObject(type,id){
    const item=type==='plan'?DB.campaigns.find(x=>x.id===id):type==='group'?(DB.adGroups||[]).find(x=>x.id===id):DB.creatives.find(x=>x.id===id);if(!item)return;
    if(type==='plan')DB.campaigns=DB.campaigns.filter(x=>x.id!==id);else if(type==='group')DB.adGroups=DB.adGroups.filter(x=>x.id!==id);else DB.creatives=DB.creatives.filter(x=>x.id!==id);
    DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:`删除${type==='plan'?'广告计划':type==='group'?'广告组':'广告创意'}`,target:id,result:'成功'});
    this.save();this.closeModal();this.go(type==='creative'?'groupdetail':type==='group'?'campdetail':'plans');this.toast('已删除；该操作不可恢复');
  },
  openNewCreativeForGroup(id){const group=(DB.adGroups||[]).find(g=>g.id===id);if(!group)return;const cp=DB.campaigns.find(c=>c.id===group.camp);this.curGroup=id;this.curCamp=group.camp;this.editRejectedId=null;this.go('newad');},
  openGroupEdit(id,returnPage='groupdetail'){const g=(DB.adGroups||[]).find(x=>x.id===id);if(!g)return;const cp=DB.campaigns.find(c=>c.id===g.camp);this.editFlow={type:'group',id,returnPage};this.curGroup=id;this.curCamp=g.camp;this.go('newplan');},
  saveGroupEdit(){const g=(DB.adGroups||[]).find(x=>x.id===this.editGroupId);if(!g)return;const old=g.name,name=document.getElementById('editGroupName').value.trim(),bid=Number(document.getElementById('editGroupBid').value||0);if(!name||!bid){this.toast('请填写广告组名称和出价','warn');return;}g.name=name;g.bidType=document.getElementById('editGroupBidType').value;g.bid=bid;g.inventory=document.getElementById('editGroupInventory').value;DB.creatives.filter(a=>a.groupId===g.id||(!a.groupId&&a.camp===g.camp&&a.group===old)).forEach(a=>a.group=name);this.save();this.closeModal();this.go(this.editGroupReturnPage||'groupdetail');this.editGroupReturnPage=null;this.toast('广告组已更新');},
  openGroupCreatives(group){
    const btn=document.querySelectorAll('#campaignTabs button')[3];
    this.switchCampaignTab(btn,'creatives');
    const select=document.getElementById('adGroupFilter'); if(select){ select.value=group; this.renderAds(); }
  },
  filterAd(btn, f){
    btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); this.pages.ads=1; this.renderAds(f);
  },
  renderAds(f){
    if(f!==undefined) this.adFilter = f;
    f = this.adFilter || '';
    const kindEl = document.getElementById('adKindFilter');
    const searchEl = document.getElementById('adSearch');
    const groupEl = document.getElementById('adGroupFilter');
    const kindF = kindEl ? kindEl.value : '';
    const groupF = groupEl ? groupEl.value : '';
    const kw = searchEl ? searchEl.value.trim().toLowerCase() : '';
    const base = this.curCamp ? DB.creatives.filter(cr=>cr.camp===this.curCamp) : DB.creatives;
    const all = base
      .filter(a=>!f || a.status===f)
      .filter(a=>!kindF || a.kind===kindF)
      .filter(a=>!groupF || (a.group||'默认广告组')===groupF)
      .filter(a=>!kw || [a.name,a.id,a.group,a.landing].some(v=>(v||'').toLowerCase().includes(kw)));
    const list = this.pageSlice(all, 'ads');
    document.getElementById('adBody').innerHTML = list.map(a=>{
      const F = FMT[a.fmt]||{}, K = KIND[a.kind]||KIND.image;
      const cp = DB.campaigns.find(c=>c.id===a.camp)||{};
      const ctr = a.imps ? (a.clicks/a.imps*100).toFixed(2)+'%' : '—';
      return `<tr>
        <td><div class="cell-flex">${creativeThumb(a)}<div><div class="cell-main"><a href="javascript:void(0)" onclick="CampaignApp.openCreativePreview('${a.id}')" style="color:var(--primary);text-decoration:none;cursor:pointer">${a.name}</a></div><div class="cell-sub">${a.id} · ${a.headline||'未填写文案'}</div></div></div></td>
        <td><div class="cell-main">${a.group||'默认广告组'}</div><div class="cell-sub">默认折叠，可按组筛选</div></td>
        <td class="cell-sub">${K.name}</td>
        <td>${this.statusBadge(a.status)}</td>
        <td class="num">${fmtK(a.imps)}</td>
        <td class="num">${fmtK(a.clicks)}</td>
        <td class="num">${ctr}</td>
        <td class="mono cell-sub">${a.size}</td>
        <td><div class="cell-sub" style="max-width:160px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.landing||'—'}</div></td>
        <td class="act"><div class="t-actions">
          ${(`<button class="btn btn-subtle btn-sm" title="${a.status==='active'?'暂停':'恢复'}" onclick="CampaignApp.toggleAd('${a.id}')">${svg(a.status==='active'?I.pause:I.play)}${a.status==='active'?'暂停':'恢复'}</button>`)}
          <button class="btn btn-subtle btn-sm" title="编辑" onclick="CampaignApp.openCreative('${a.id}')">${svg(I.edit)}编辑</button>
          <button class="btn btn-subtle btn-sm" title="复制创意" onclick="CampaignApp.openCopyCreative('${a.id}','groupdetail')">${svg(I.copy)}复制</button>
        </div></td>
      </tr>`;
    }).join('') || `<tr><td colspan="10"><div class="empty">${svg(I.creative)}<div>该计划暂无广告创意</div></div></td></tr>`;
    this.styleDeliveryActionButtons();
    document.getElementById('adsPager').innerHTML = this.pagerHTML('ads', all.length);
  },
  toggleAd(id){
    const a = DB.creatives.find(x=>x.id===id); if(!a) return;
    const cp = DB.campaigns.find(c=>c.id===a.camp)||{};
    
    if(a.status==='review'){ this.toast('审核中的创意暂不可操作','info'); return; }
    if(a.status==='rejected'){ this.toast('请修改创意后重新提交审核','warn'); return; }
    this.confirmCreativeStatus(id,'legacyAds');
  },
  openCreative(id,returnPage){
    const a=DB.creatives.find(x=>x.id===id); if(!a) return;
    const cp=DB.campaigns.find(c=>c.id===a.camp)||{};
    
    this.openRtbCreativeEdit(id,returnPage);
  },
  copyCreativeName(sourceName){
    const base=`${sourceName||'未命名创意'} - 副本`;let name=base,index=2;
    while(DB.creatives.some(item=>item.name===name))name=`${base} ${index++}`;
    return name;
  },
  nextCreativeId(){
    const max=DB.creatives.reduce((value,item)=>Math.max(value,Number(String(item.id||'').match(/\d+/)?.[0])||0),0);
    return `CR-${Math.max(9040,max+1)}`;
  },
  openCopyCreative(id,returnPage='groupdetail'){
    const source=DB.creatives.find(item=>item.id===id);if(!source)return;
    const group=(DB.adGroups||[]).find(item=>item.id===source.groupId)||{},campaign=DB.campaigns.find(item=>item.id===source.camp)||{};
    if([source.status,group.status,campaign.status].includes('archived')){this.toast('已归档的创意不能复制','warn');return;}
    if(this.isDemoMode()&&!this.role().mutate){this.showPermissionDenied('复制广告创意');return;}
    if(typeof HostApp.requireDeliveryAccess==='function'&&!HostApp.requireDeliveryAccess('复制广告创意'))return;
    this.editFlow={type:'creativeCopy',id,returnPage};this.curGroup=group.id||source.groupId||this.curGroup;this.curCamp=source.camp;this.go('newplan');
  },
  openRtbCreativeEdit(id,returnPage){const a=DB.creatives.find(x=>x.id===id);if(!a)return;const g=(DB.adGroups||[]).find(x=>x.id===a.groupId)||{};this.pendingSourceSubmission=null;this.sourceEndpointSelection=null;this.editFlow={type:'creative',id,returnPage:returnPage||(this.curGroup?'groupdetail':'campdetail')};this.curGroup=g.id||this.curGroup;this.curCamp=a.camp;this.go('newplan');},
  saveRtbCreativeEdit(){const a=DB.creatives.find(x=>x.id===this.editCreativeId);if(!a)return;const name=document.getElementById('editCreativeName').value.trim(),landing=document.getElementById('editCreativeLanding').value.trim();if(!name||!landing){this.toast('请填写创意名称和目标链接','warn');return;}a.pendingVersion={version:(a.version||1)+1,name,headline:document.getElementById('editCreativeHeadline').value.trim(),landing,status:'review',submittedAt:new Date().toISOString()};a.changeStatus='review';this.save();this.closeModal();if(this.curGroup)this.go('groupdetail');else this.go('campdetail');this.toast('新版本已提交审核，当前线上版本保持投放');},
  
  
  
  openRejectedEdit(id){
    const a=DB.creatives.find(x=>x.id===id); if(!a || a.status!=='rejected') return;
    this.editRejectedId=id;
    this.curCamp=a.camp;
    this.go('newad');
  },
  previewCreative(id){
    const cr=DB.creatives.find(c=>c.id===id), F=FMT[cr.fmt]||{}, K=KIND[cr.kind]||KIND.image;
    this.modal(`
      <div class="modal-head"><div><h3>${cr.name}</h3><p>${cr.id} · ${F.name} · ${K.name} · ${cr.size}</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <div style="height:300px;border-radius:14px;background:linear-gradient(135deg,${F.color}26,${F.color}08);display:grid;place-items:center;color:${F.color}">
          <div style="text-align:center"><div style="width:64px;height:64px;margin:0 auto">${svg(F.ico,1.4)}</div><div style="margin-top:10px;font-weight:600">${K.name}预览 · ${cr.size}</div></div>
        </div>
        <div class="grid cols-3" style="margin-top:16px;gap:10px">
          <div class="card card-pad" style="text-align:center"><div class="cell-sub">展示</div><b style="font-size:16px">${fmtK(cr.imps)}</b></div>
          <div class="card card-pad" style="text-align:center"><div class="cell-sub">点击</div><b style="font-size:16px">${fmtNum(cr.clicks)}</b></div>
          <div class="card card-pad" style="text-align:center"><div class="cell-sub">CTR</div><b style="font-size:16px;color:var(--accent-strong)">${cr.ctr}%</b></div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">关闭</button></div>`);
  },
  /* ============ 新建广告计划：第一层 ============ */
  view_newplan(){
    return this.view_unifiednew();
    /* legacy separated flow retained below for existing draft compatibility */
    return `
      <div class="page-head">
        <div><h1>新建 RTB 广告计划</h1><p>第一层只定义业务目标、投放周期和预算总边界</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="CampaignApp.go('plans')">← 返回广告投放列表</button>
      </div>
      <div class="create-steps"><span class="active">1 广告计划</span><i>→</i><span>2 广告组</span><i>→</i><span>3 广告创意</span></div>
      <div class="addsite-layout"><div class="addsite-main">
        <div class="card" style="margin-bottom:16px"><div class="card-pad">
          <div class="form-section-title">基本信息</div>
          <div class="field"><label>计划名称<span class="req">*</span></label><input class="input" id="planName" placeholder="如：欧洲夏季拉新｜长期｜01"></div>
          <div class="field" style="margin-bottom:0"><label>广告目标<span class="req">*</span></label><div class="choice-grid" id="planObjective" style="grid-template-columns:repeat(4,1fr)">${[['awareness','品牌认知'],['traffic','流量访问'],['conversion','转化行动'],['app','应用推广']].map((x,i)=>`<label class="choice ${i===0?'sel':''}" data-value="${x[0]}" onclick="CampaignApp.pickSingle(this)"><div class="c-body"><b>${x[1]}</b></div></label>`).join('')}</div></div>
        </div></div>
        <div class="card" style="margin-bottom:16px"><div class="card-pad">
          <div class="form-section-title">投放周期</div>
          <div class="pill-group" id="planDuration"><label class="radio-pill sel" data-value="fixed" onclick="CampaignApp.pickPlanDuration(this)"><b>固定周期</b><small>从某日投放至某日</small></label><label class="radio-pill" data-value="ongoing" onclick="CampaignApp.pickPlanDuration(this)"><b>长期投放</b><small>从某日开始持续投放</small></label></div>
          <div class="input-row" style="margin-top:14px"><div class="field"><label>开始日期<span class="req">*</span></label><input class="input" type="date" id="planStart" value="2026-08-12"></div><div class="field" id="planEndField"><label>结束日期<span class="req">*</span></label><input class="input" type="date" id="planEnd" value="2026-08-31"></div></div>
        </div></div>
        <div class="card"><div class="card-pad">
          <div class="form-section-title">Campaign 预算总控</div>
          <div id="planBudgetFixed"><div class="field"><label>活动总预算（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="planTotal" value="5000"></div><div class="hint">整个固定周期的硬上限。</div></div><div class="field" style="margin-bottom:0"><label>每日上限（选填）</label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="planDailyCap" placeholder="如：300"></div></div></div>
          <div id="planBudgetOngoing" style="display:none"><div class="field" style="margin-bottom:0"><label>每日预算（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="planDaily" value="150"></div><div class="hint">长期投放不要求总预算，每日额度按自然日重置。</div></div></div>
        </div></div>
        <div class="flex" style="gap:10px;margin-top:16px">
          <button class="btn btn-primary" onclick="CampaignApp.submitPlan()">下一步${svg('<path d="M5 12h14M12 5l7 7-7 7"/>')}</button>
          <button class="btn btn-ghost" onclick="CampaignApp.go('plans')">取消</button>
        </div>
      </div></div>`;
  },
  view_unifiednew(){
    const assets=DB.assetFiles.filter(f=>f.type==='image');
    const advertiserName=this.profile()?.advertiserName||'Admarq 演示广告主';
    return `<div class="unified-create">
      <div class="page-head unified-head"><div><h1>新建广告计划</h1><p>设置当前层级，确认后继续创建广告组</p></div></div>
      <aside class="form-toc" id="unifiedToc">
        <div class="toc-title">创建进度</div>
        <button class="active" data-target="uf-campaign" onclick="CampaignApp.jumpUnified('uf-campaign')"><span>01</span><div><b>广告计划</b><small>周期与预算</small></div></button>
        <button class="locked" data-target="uf-group" disabled><span>🔒</span><div><b>广告组</b><small>确认广告计划后解锁</small></div></button>
        <button class="locked" data-target="uf-creative" disabled><span>🔒</span><div><b>广告创意</b><small>确认广告组后解锁</small></div></button>
      </aside>
      <main class="unified-main">
      <div class="unified-paper">
        <section class="paper-level" id="uf-campaign" data-level="01"><div class="level-heading"><span>01</span><div><h2>广告计划</h2><p>设置本次投放的周期、预算和计划名称</p></div><em>当前步骤</em></div>
          <div class="paper-block"><h3>投放周期与预算</h3><div class="pill-group" id="ufDuration"><label class="radio-pill sel" data-value="fixed" onclick="CampaignApp.pickUfDuration(this)"><b>固定周期</b><small>总预算，可设每日上限</small></label><label class="radio-pill" data-value="ongoing" onclick="CampaignApp.pickUfDuration(this)"><b>长期投放</b><small>只设置每日预算</small></label></div><div class="input-row" style="margin-top:14px"><div class="field"><label>开始日期<span class="req">*</span></label><input class="input" type="date" id="ufPlanStart" value="2026-08-12" onchange="CampaignApp.updateUfPlanName()"></div><div class="field" id="ufPlanEndField"><label>结束日期<span class="req">*</span></label><input class="input" type="date" id="ufPlanEnd" value="2026-08-31" onchange="CampaignApp.updateUfPlanName()"></div></div><div id="ufFixedBudget"><div class="input-row"><div class="field"><label>活动总预算（USD）<span class="req">*</span></label><input class="input" id="ufTotal" value="5000"></div><div class="field"><label>每日上限（选填）</label><input class="input" id="ufDailyCap" placeholder="如：300"></div></div></div><div id="ufOngoingBudget" style="display:none"><div class="field"><label>每日预算（USD）<span class="req">*</span></label><input class="input" id="ufDaily" value="150"></div></div></div>
          <div class="paper-block"><h3>计划名称</h3><div class="field"><label>命名方式</label><div class="pill-group compact-pill-group" id="ufNameMode"><label class="radio-pill sel" data-value="auto" onclick="CampaignApp.pickUfNameMode(this)"><b>自动生成</b><small>随投放周期同步更新</small></label><label class="radio-pill" data-value="custom" onclick="CampaignApp.pickUfNameMode(this)"><b>自定义名称</b><small>由你填写，周期变化不会影响</small></label></div></div><div class="field" style="margin-bottom:0"><label>计划名称<span class="req">*</span></label><input class="input" id="ufPlanName" data-advertiser="${advertiserName}" oninput="CampaignApp.ufCustomPlanName=this.value" readonly><div class="hint" id="ufPlanNameHint">名称由广告主、周期类型、投放日期和顺序号自动生成。</div></div></div>${this.trafficListFieldHTML('ufCampaignTrafficLists')}<div class="level-actions"><span>确认后继续设置广告组，数据将在最终提交时创建</span><button class="btn btn-ghost" onclick="CampaignApp.cancelUnified()">取消创建</button><button class="btn btn-primary" onclick="CampaignApp.saveUfCampaign()">确认广告计划并继续 →</button></div>
        </section>
        <section class="paper-level stage-hidden" id="uf-group" data-level="02"><div class="level-heading"><span>02</span><div><h2>广告组</h2><p>设置出价、定向和可投放库存</p></div><em>当前步骤</em></div>
          <div class="paper-block"><h3>基本信息与继承设置</h3><div class="field"><label>广告组名称<span class="req">*</span></label><input class="input" id="ufGroupName" placeholder="如：信息流｜德国法国｜01"></div><div class="inherit-card"><div class="inherit-card-copy"><div class="inherit-card-title"><span class="inherit-card-tag">默认继承</span><b>已沿用广告计划设置</b></div><small id="ufInheritSummary">确认广告计划后，将自动带入周期、预算与均匀投放节奏。</small></div><button class="btn btn-ghost btn-sm inherit-card-action" aria-expanded="false" onclick="CampaignApp.toggleUfGroupAdvanced(this)">调整广告组设置</button></div><div id="ufGroupAdvanced" style="display:none"><div class="notice info" style="margin-top:14px">调整后广告组排期独立存储，不持续联动，但始终受 Campaign 硬边界限制。</div><div class="input-row" style="margin-top:14px"><div class="field"><label>开始日期</label><input class="input" type="date" id="ufGroupStart" value="2026-08-12"></div><div class="field"><label>结束日期</label><input class="input" type="date" id="ufGroupEnd" value="2026-08-31"></div></div><div class="input-row"><div class="field"><label id="ufGroupBudgetLabel">广告组分配预算（USD）<span class="req">*</span></label><input class="input" id="ufGroupBudget" value="5000"></div><div class="field"><label>广告组每日上限（选填）</label><input class="input" id="ufGroupCap"></div></div><div class="field" style="margin-bottom:0"><label>投放节奏</label><div class="pill-group" id="ufPace"><label class="radio-pill sel" data-value="even" onclick="CampaignApp.pickRadio(this)"><b>均匀投放</b></label><label class="radio-pill" data-value="fast" onclick="CampaignApp.pickRadio(this)"><b>加速投放</b></label></div></div></div></div>
          <div class="paper-block"><h3>竞价、定向与库存</h3>${this.groupGoalField('ufGroupGoal')}${this.groupBidFields('uf','ufGroupGoal')}
            <div class="input-row group-targeting-row">
              ${this.groupRegionField('ufGeo')}
              <div class="field"><label>设备</label><select class="select" id="ufDevice"><option>不限</option><option>Android</option><option>iOS</option><option>HarmonyOS</option><option>PC</option></select></div>
              <div class="field"><label for="ufNetwork">网络</label><select class="select" id="ufNetwork"><option>不限</option><option>4G</option><option>5G</option><option>WiFi</option></select></div>
              <div class="field"><label for="ufFormat">广告形式<span class="req">*</span></label><select class="select" id="ufFormat" onchange="CampaignApp.updateUfFormat()"><option value="splashimg">开屏</option><option value="feed" selected>信息流</option><option value="bbanner">横幅</option><option value="rect">矩形</option><option value="micon">图标</option><option value="text">文字</option></select></div>
            </div>
            <div class="field"><label for="ufInventory">投放范围</label><select class="select" id="ufInventory"><option>全部兼容库存</option><option>指定 App</option><option>指定广告位</option></select></div>
            <div class="hint" id="ufFormatHint">库存与“信息流”联动；第三层只展示兼容素材。</div><div class="notice info" style="margin-top:14px">平台会在后台统一控制重复曝光，客户前台不开放频控阈值。</div></div>${this.trafficListFieldHTML('ufGroupTrafficLists')}<div class="level-actions"><span>确认后继续设置广告创意，数据将在最终提交时创建</span><button class="btn btn-ghost" onclick="CampaignApp.cancelUnified()">取消创建</button><button class="btn btn-primary" onclick="CampaignApp.saveUfGroup()">确认广告组并继续 →</button></div>
        </section>
        <section class="paper-level stage-hidden" id="uf-creative" data-level="03"><div class="level-heading"><span>03</span><div><h2>广告创意</h2><p>选择素材，并设置文案和目标链接</p></div><em>当前步骤</em></div>
          <div class="paper-block"><h3>创意内容</h3><div class="field"><label>广告创意名称<span class="req">*</span></label><input class="input" id="ufCreativeName" placeholder="如：欧洲夏促信息流 A"></div><div class="field"><label>主素材<span class="req">*</span></label><div class="flex between creative-material-toolbar"><span class="cell-sub">仅显示符合当前广告组规格的素材</span><div class="creative-material-actions"><button class="btn btn-ghost btn-sm" onclick="CampaignApp.openUfUpload()">${svg(I.upload)}上传新素材</button><button class="btn btn-primary btn-sm creative-library-entry" onclick="CampaignApp.openUfAssetLibrary()">${svg(I.image)}从素材库选择 →</button></div></div><div class="asset-grid" id="ufAssets">${assets.map((f,i)=>`<div class="asset-cell ${i===0?'picked':''}" data-id="${f.id}" onclick="CampaignApp.pickCompatibleAsset(this)"><div class="asset-thumb" style="height:64px">${svg(I.image)}</div><div class="asset-meta"><div class="asset-name">${f.name}</div><div class="asset-sub">${f.dim} · ${f.size}</div></div></div>`).join('')}</div></div><div class="field"><label>标题 / 文案</label><input class="input" id="ufHeadline" maxlength="100" placeholder="选填，最多100字"></div><div class="field"><label>描述</label><textarea class="input" id="ufDescription" maxlength="200" placeholder="选填，最多200字"></textarea></div><div class="field"><label>CTA文案</label><input class="input" id="ufCta" maxlength="20" placeholder="选填，最多20字"></div><div class="input-row"><div class="field"><label>跳转类型</label><select class="select" id="ufJump"><option>外部跳转</option></select></div>${this.creativeLandingField()}</div></div><div class="level-actions"><span>创建创意后继续选择本次投放使用的广告源</span><button class="btn btn-ghost" onclick="CampaignApp.cancelUnified()">取消创建</button><button class="btn btn-primary" onclick="CampaignApp.saveUfCreative()">创建创意并添加广告源 →</button></div>
        </section>
      </div></main>
    </div>`;
  },
  after_newplan(){
    this.trafficListOwnerId=window.TrafficListScopes?.ownerId()||'';
    const actionLabels=[
      ['CampaignApp.saveUfCampaign()','确认广告计划并设置广告组'],
      ['CampaignApp.saveUfGroup()','确认广告组并设置广告创意'],
      ['CampaignApp.saveUfCreative()','创建创意并添加广告源 →'],
    ];
    actionLabels.forEach(([action,label])=>{const button=document.querySelector(`.unified-paper button[onclick="${action}"]`);if(button)button.textContent=label;});
    this.stopUfTracking();
    this.ufScrollHandler=()=>{
      cancelAnimationFrame(this.ufScrollFrame);
      this.ufScrollFrame=requestAnimationFrame(()=>{
        if(this.ufJumpTarget||this.editFlow)return;
        const levels=[...document.querySelectorAll('.paper-level:not(.stage-hidden)')];
        const visible=levels.filter(el=>{const r=el.getBoundingClientRect();return r.bottom>130&&r.top<innerHeight-80;});
        const target=visible.find(el=>el.getBoundingClientRect().top<=160)||visible[0];
        if(target)this.setUfActiveStep(target.id);
      });
    };
    this.ufManualScroll=()=>{clearTimeout(this.ufJumpTimer);this.ufJumpTarget=null;this.ufScrollHandler();};
    window.addEventListener('scroll',this.ufScrollHandler,{passive:true});
    window.addEventListener('wheel',this.ufManualScroll,{passive:true});
    window.addEventListener('touchmove',this.ufManualScroll,{passive:true});
    this.setUfActiveStep('uf-campaign');
    if(this.editFlow){this.initUnifiedEditFlow();return;}
    this.ufWorking=null;this.ufInitialDirty=false;
    this.mountUfCampaignTrafficLists();this.mountUfGroupTrafficLists();
    document.querySelector('.unified-create').addEventListener('input',()=>{this.ufInitialDirty=true;});
    this.ufCustomPlanName='';
    this.updateUfPlanName();
    if(this.resumeCampId) this.initExistingPlanGroupFlow();
  },
  startNewGroup(campaignId){
    this.resumeCampId=campaignId;
    this.curCamp=campaignId;
    this.go('newplan');
  },
  cancelUnified(){
    if(this.editFlow){const page=this.editFlow.returnPage||'plans';this.editFlow=null;this.ufWorking=null;this.ufInitialDirty=false;this.pendingSourceSubmission=null;this.sourceEndpointSelection=null;this.assetPickerDraft=null;this.go(page);return;}
    this.requestUfExit(this.resumeCampId?'campdetail':'plans');
  },
  requestUfExit(page){
    this.ufExitPage=page;
    this.modal(`<div class="modal-head"><div><h3>退出创建？</h3><p>尚未提交的内容将被放弃，已保存的广告计划修改不受影响。</p></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">继续填写</button><button class="btn btn-primary" onclick="CampaignApp.discardUfCreate()">放弃未保存内容并退出</button></div>`,true);
  },
  discardUfCreate(){
    const page=this.ufExitPage||'plans';this.ufExitPage=null;this.ufWorking=null;this.ufInitialDirty=false;this.pendingSourceSubmission=null;this.sourceEndpointSelection=null;this.assetPickerDraft=null;this.resumeCampId=null;this.closeModal();this.go(page);
  },
  setUfValue(id,value){const el=document.getElementById(id);if(el)el.value=value??'';},
  canSelectTrafficLists(){return location.pathname.endsWith('/ops.html')||!!window.TrafficListScopes;},
  trafficListFieldHTML(key){
    if(!this.canSelectTrafficLists())return '';
    const html=window.TrafficListScopes?.fieldHTML(key)||'';
    return html?`<div class="paper-block delivery-traffic-lists">${html}</div>`:'';
  },
  trafficListValues(scope,record){
    const api=window.TrafficListScopes;
    const saved=(scope==='campaign'?DB.campaigns:DB.adGroups||[]).includes(record);
    if(!saved&&Array.isArray(record?.trafficListIds))return [...record.trafficListIds];
    return api&&record?.id?api.getLocal(scope,record.id):[...(record?.trafficListIds||[])];
  },
  readTrafficListField(key,scope,record){
    const api=window.TrafficListScopes,element=document.getElementById(key);
    return api&&element?.dataset.tlMounted==='true'?api.readField(key):this.trafficListValues(scope,record);
  },
  trafficListItemValues(scope,record){
    const saved=(scope==='campaign'?DB.campaigns:DB.adGroups||[]).includes(record);
    if(!saved&&record?.trafficListItems)return structuredClone(record.trafficListItems);
    return window.TrafficListScopes&&record?.id?window.TrafficListScopes.getLocalItems(scope,record.id):{};
  },
  readTrafficListItems(key,scope,record){
    const api=window.TrafficListScopes,element=document.getElementById(key);
    return api&&element?.dataset.tlMounted==='true'?api.readFieldItems(key):this.trafficListItemValues(scope,record);
  },
  mountUfCampaignTrafficLists(campaign=null,value,items){
    const api=window.TrafficListScopes;
    if(!api||!document.getElementById('ufCampaignTrafficLists'))return;
    api.mountField('ufCampaignTrafficLists',{scope:'campaign',id:campaign?.id||this.ufWorking?.existingCampaignId||'',value:value??this.trafficListValues('campaign',campaign),
      itemsByList:items??this.trafficListItemValues('campaign',campaign),
      onChange:()=>{this.ufInitialDirty=true;api.refreshFields?.();}});
  },
  mountUfGroupTrafficLists(group=null,value,items){
    const api=window.TrafficListScopes;
    if(!api||!document.getElementById('ufGroupTrafficLists'))return;
    const campaign=DB.campaigns.find(item=>item.id===(group?.camp||this.ufWorking?.existingCampaignId));
    api.mountField('ufGroupTrafficLists',{scope:'group',id:group?.id||'',parentId:group?.camp||this.ufWorking?.existingCampaignId||'',value:value??this.trafficListValues('group',group),
      itemsByList:items??this.trafficListItemValues('group',group),
      parentValue:()=>this.readTrafficListField('ufCampaignTrafficLists','campaign',this.ufWorking?.campaign||campaign),
      parentItemsByList:()=>this.readTrafficListItems('ufCampaignTrafficLists','campaign',this.ufWorking?.campaign||campaign),
      onChange:()=>{this.ufInitialDirty=true;}});
  },
  validateTrafficListValues(values,ownerId=this.trafficListOwnerId){
    const api=window.TrafficListScopes;
    if(!api)return true;
    if(ownerId!==api.ownerId()||values.some(ids=>!api.validateIds(ids||[],{ownerId}))){
      this.toast('黑白名单或广告主主体已变更，请重新检查名单配置','warn');return false;
    }
    return true;
  },
  persistTrafficListScopes(changes,ownerId=this.trafficListOwnerId){
    const api=window.TrafficListScopes;
    if(!api||!changes.length)return true;
    if(api.setMany(changes,{ownerId}))return true;
    this.toast('黑白名单关联保存失败，请检查名单配置后重试','warn');return false;
  },
  restoreDeliveryObject(target,previous){
    Object.keys(target).forEach(key=>delete target[key]);Object.assign(target,previous);
  },
  groupRegionOption({name,search}){
    const esc=value=>this.sourceEsc(value);
    return `<label class="group-region-option" data-search="${esc(search)}"><input type="checkbox" value="${esc(name)}"><span>${esc(name)}</span></label>`;
  },
  groupRegionField(id){
    const catalog=window.DspRegionCatalog;
    if(!catalog)return `<div class="field"><label for="${id}">地域</label><select class="select" id="${id}"><option>不限</option><option>指定地区</option></select></div>`;
    return `<div class="field group-region-field">
      <span class="group-region-label" id="${id}Label">地域</span>
      <input type="hidden" id="${id}" value="[]">
      <details class="group-region-picker" id="${id}Picker"
        ontoggle="if(this.open)CampaignApp.positionGroupRegionMenu(this)"
        onkeydown="if(event.key==='Escape'&&this.open){event.preventDefault();this.open=false;this.querySelector('summary').focus()}">
        <summary class="select" aria-labelledby="${id}Label ${id}Summary"><span id="${id}Summary">不限</span></summary>
        <div class="group-region-menu">
          <input class="input" type="search" aria-label="搜索国家或地区" placeholder="搜索中文、英文或代码"
            oninput="event.stopPropagation();CampaignApp.filterGroupRegions('${id}',this.value)" onkeydown="if(event.key==='Enter')event.preventDefault()">
          <button class="group-region-reset" type="button" aria-pressed="true" onclick="CampaignApp.changeGroupRegions('${id}')">不限</button>
          <div class="group-region-options" role="group" aria-labelledby="${id}Label" onchange="CampaignApp.changeGroupRegions('${id}',event.target)">
            ${catalog.options.map(option=>this.groupRegionOption(option)).join('')}
            <p class="cell-sub group-region-empty" hidden>没有匹配的国家或地区</p>
          </div>
        </div>
      </details>
    </div>`;
  },
  storedGroupRegions(group){
    const unrestricted=['不限','指定地区','全球','🌍 全球','ALL'];
    if(unrestricted.includes(group.geo)&&group.geo!=='指定地区')return [];
    const saved=Array.isArray(group.regions)&&group.regions.length
      ?group.regions:unrestricted.includes(group.geo)?[]:String(group.geo||'').split(/[、,，;；\r\n]/);
    const catalog=window.DspRegionCatalog;
    return [...new Set(saved.map(value=>{
      const name=String(value??'').trim();
      return catalog?.options.find(option=>option.code===name.toUpperCase())?.name||name;
    }).filter(name=>name&&!unrestricted.includes(name)))];
  },
  groupRegionTargeting(id){
    const field=document.getElementById(id);
    if(field?.type!=='hidden')return {geo:this.ufVal(id)||'不限'};
    const regions=JSON.parse(field.value);
    return {geo:regions===null||regions.length?'指定地区':'不限',regions:regions||[]};
  },
  filterGroupRegions(id,query){
    const picker=document.getElementById(id+'Picker');
    const terms=window.DspRegionCatalog.searchKey(query).split(/\s+/).filter(Boolean);
    const options=[...picker.querySelectorAll('.group-region-option')];
    for(const option of options)option.hidden=!terms.every(term=>option.dataset.search.includes(term));
    picker.querySelector('.group-region-empty').hidden=options.some(option=>!option.hidden);
  },
  positionGroupRegionMenu(picker){
    const trigger=picker.querySelector('summary').getBoundingClientRect();
    const menu=picker.querySelector('.group-region-menu');
    const spaceBelow=window.innerHeight-trigger.bottom;
    picker.classList.toggle('opens-up',menu.offsetHeight+6>spaceBelow&&trigger.top>spaceBelow);
    menu.querySelector('input[type=search]').focus({preventScroll:true});
  },
  setGroupRegions(id,regions){
    const picker=document.getElementById(id+'Picker');
    if(!picker)return;
    const field=document.getElementById(id);
    if(regions===undefined)regions=JSON.parse(field.value);
    field.value=JSON.stringify(regions);
    const values=regions||[];
    const selected=new Set(values);
    const summary=document.getElementById(id+'Summary');
    summary.textContent=regions===null?'指定地区（未同步）':values.length>2?`${values.slice(0,2).join('、')}等 ${values.length} 项`:values.join('、')||'不限';
    summary.title=values.join('、');
    picker.querySelector('.group-region-reset').setAttribute('aria-pressed',String(regions?.length===0));
    const inputs=[...picker.querySelectorAll('input[type=checkbox]')];
    const known=new Set(inputs.map(input=>input.value));
    const empty=picker.querySelector('.group-region-empty');
    for(const name of values.filter(value=>!known.has(value))){
      empty.insertAdjacentHTML('beforebegin',this.groupRegionOption({name,search:window.DspRegionCatalog.searchKey(name)}));
    }
    for(const input of picker.querySelectorAll('input[type=checkbox]'))input.checked=selected.has(input.value);
    this.filterGroupRegions(id,picker.querySelector('input[type=search]').value);
  },
  changeGroupRegions(id,input){
    const {regions}=this.groupRegionTargeting(id);
    const selected=new Set(input?regions:[]);
    if(input?.checked)selected.add(input.value);
    else if(input)selected.delete(input.value);
    this.setGroupRegions(id,[...selected]);
    if(id==='ufGeo')this.ufInitialDirty=true;
  },
  groupGoalLabel(goal){
    const type=groupGoalType(goal);
    if(type==='conversion'&&goal.eventCode){
      const name=window.ConversionTracking?.eventLabels?.()[goal.eventCode]||goal.eventName||goal.eventCode;
      return `转化 · ${name}`;
    }
    return Object.hasOwn(groupGoalLabels,type)?groupGoalLabels[type]:'未设置';
  },
  groupGoalField(id,goal=null){
    if(!window.ConversionTracking)return '';
    const isConversion=groupGoalType(goal)==='conversion';
    const events=window.ConversionTracking.listEvents();
    const enabled=events.filter(event=>event.enabled);
    const current=events.find(event=>event.code===goal?.eventCode);
    const previous=goal?.eventCode&&!current?.enabled
      ? `<option value="${HostApp.accountEsc(goal.eventCode)}" selected disabled>${HostApp.accountEsc(current?.name||goal.eventName||goal.eventCode)} / ${HostApp.accountEsc(goal.eventCode)}（${current?'已停用':'不可用'}）</option>`
      : '';
    return `<div class="group-goal-field" id="${id}Field">
      <label class="group-goal-toggle" for="${id}-conversion">
        <span>投放目标</span>
        <span class="switch">
          <input type="checkbox" role="switch" id="${id}-conversion" aria-controls="${id}TargetField"${isConversion?' checked':''} onchange="CampaignApp.syncGroupGoalField('${id}')">
          <span class="slider" aria-hidden="true"></span>
        </span>
      </label>
      <div class="field group-conversion-target" id="${id}TargetField"${isConversion?'':' hidden'}>
        <label for="${id}Target">转化目标<span class="req" aria-hidden="true">*</span></label>
        <select class="select" id="${id}Target" aria-describedby="${id}TargetHint ${id}Error"${isConversion?' required':' disabled'} onchange="CampaignApp.clearGroupGoalError('${id}')">
          <option value="">选择转化事件</option>${previous}
          ${enabled.map(event=>`<option value="${HostApp.accountEsc(event.code)}"${event.code===goal?.eventCode?' selected':''}>${HostApp.accountEsc(event.name)} / ${HostApp.accountEsc(event.code)}</option>`).join('')}
        </select>
        <div class="hint" id="${id}TargetHint">${enabled.length?'选项来自「转化追踪 → 事件管理」中已启用的事件。':'暂无可选事件，请先在「转化追踪 → 事件管理」中启用事件。'}</div>
      </div>
      <p class="group-goal-error" id="${id}Error" role="alert"></p>
    </div>`;
  },
  syncGroupGoalField(id){
    const target=document.getElementById(id+'Target');
    if(!target)return;
    const toggle=document.getElementById(id+'-conversion');
    const isConversion=toggle.checked;
    const readOnly=!!toggle.closest('.v21-readonly');
    document.getElementById(id+'TargetField').hidden=!isConversion;
    target.required=isConversion;
    target.disabled=!isConversion||readOnly;

    const bidMode=document.querySelector(`select[data-group-goal="${id}"]`);
    const cpaOption=bidMode?.querySelector('option[value="CPA"]');
    if(cpaOption){
      if(isConversion){
        if(['CPM','CPC'].includes(bidMode.value))bidMode.dataset.otherBidType=bidMode.value;
        cpaOption.disabled=false;
        bidMode.value='CPA';
      }else{
        if(bidMode.value==='CPA')bidMode.value=bidMode.dataset.otherBidType||'CPM';
        cpaOption.disabled=true;
      }
      cpaOption.hidden=!isConversion;
      bidMode.disabled=isConversion||readOnly;
    }
    this.clearGroupGoalError(id);
  },
  clearGroupGoalError(id){
    const error=document.getElementById(id+'Error');
    if(!error)return;
    document.getElementById(id+'Target')?.removeAttribute('aria-invalid');
    error.textContent='';
  },
  readGroupGoal(id,previous=null){
    const toggle=document.getElementById(id+'-conversion');
    if(!toggle)return previous;
    if(!toggle.checked)return groupGoalType(previous)==='conversion'?null:previous;
    const target=document.getElementById(id+'Target');
    const event=window.ConversionTracking.listEvents().find(item=>item.enabled&&item.code===target.value);
    if(!event){
      document.getElementById(id+'Error').textContent=target.value?'此转化事件已停用或不可用，请重新选择。':'请选择一个已启用的转化目标。';
      target.setAttribute('aria-invalid','true');
      target.focus();
      return false;
    }
    return {type:'conversion',eventCode:event.code,eventName:event.name};
  },
  groupBidFields(prefix,goalId){
    return `<div class="input-row">
      <div class="field"><label for="${prefix}BidType">竞价方式</label>
        <select class="select" id="${prefix}BidType" data-group-goal="${goalId}">
          <option value="CPM">按曝光竞价（CPM）</option>
          <option value="CPC">按点击竞价（CPC）</option>
          ${window.ConversionTracking?'<option value="CPA" disabled hidden>按转化竞价（CPA）</option>':''}
        </select>
      </div>
      <div class="field"><label for="${prefix}Bid">手动出价（USD）<span class="req">*</span></label><input class="input" id="${prefix}Bid" inputmode="decimal" value="2.40"></div>
    </div>`;
  },
  readGroupBid(prefix,goal){
    const isConversion=groupGoalType(goal)==='conversion';
    const bidType=isConversion&&window.ConversionTracking?'CPA':this.ufVal(prefix+'BidType');
    if(!['CPM','CPC','CPA'].includes(bidType)){
      this.toast('请选择竞价方式。','warn');
      return null;
    }
    if(bidType==='CPA'&&(!isConversion||!goal?.eventCode)){
      this.toast('CPA 竞价需要选择转化目标。','warn');
      return null;
    }
    const field=prefix+'Bid';
    const bid=Number(this.ufVal(field));
    if(!Number.isFinite(bid)||bid<=0){
      this.toast('请输入大于 0 的手动出价。','warn');
      document.getElementById(field)?.focus();
      return null;
    }
    return {bidType,bid};
  },
  setUfChoice(selector,value,key='value'){
    document.querySelectorAll(selector).forEach(el=>el.classList.toggle('sel',el.dataset[key]===value));
  },
  fillUfCampaign(cp){
    const duration=cp.duration==='ongoing'?'ongoing':'fixed';
    this.setUfChoice('#ufDuration .radio-pill',duration);
    this.setUfValue('ufPlanStart',cp.start);this.setUfValue('ufPlanEnd',cp.end);
    this.setUfValue('ufTotal',cp.totalBudget||cp.budget||0);this.setUfValue('ufDaily',cp.dailyBudget||cp.budget||0);this.setUfValue('ufDailyCap',cp.dailyCap||'');
    this.setUfChoice('#ufNameMode .radio-pill','custom');
    const name=document.getElementById('ufPlanName');if(name){name.readOnly=false;name.value=cp.name||'';}
    const hint=document.getElementById('ufPlanNameHint');if(hint)hint.textContent='编辑模式下保留当前名称，你可以直接修改。';
    document.getElementById('ufPlanEndField').style.display=duration==='ongoing'?'none':'';
    document.getElementById('ufFixedBudget').style.display=duration==='ongoing'?'none':'';
    document.getElementById('ufOngoingBudget').style.display=duration==='ongoing'?'':'none';
    this.mountUfCampaignTrafficLists(cp);
    return {name:cp.name,duration,start:cp.start||'',end:cp.end||'',period:cp.period||(duration==='ongoing'?'长期投放':`${cp.start} 至 ${cp.end}`),budget:cp.budget,totalBudget:cp.totalBudget||cp.budget,dailyBudget:cp.dailyBudget||cp.budget,dailyCap:cp.dailyCap||0,trafficListIds:this.trafficListValues('campaign',cp),trafficListItems:this.trafficListItemValues('campaign',cp)};
  },
  fillUfGroup(group){
    this.setUfValue('ufGroupName',group.name);this.setUfValue('ufGroupStart',group.start);this.setUfValue('ufGroupEnd',group.end);
    this.setUfValue('ufGroupBudget',group.budget);this.setUfValue('ufGroupCap',group.dailyCap||'');
    const mode=document.getElementById('ufBidType');
    if(group.bidType==='CPA'&&mode&&!mode.querySelector('[value="CPA"]'))mode.add(new Option('按转化竞价（CPA）','CPA'));
    if(mode)delete mode.dataset.otherBidType;
    this.setUfValue('ufBidType',group.bidType||'CPM');
    this.setUfValue('ufBid',group.bid);
    const goalField=document.getElementById('ufGroupGoalField');
    if(goalField){
      const goal=group.bidType==='CPA'&&groupGoalType(group.deliveryGoal)!=='conversion'
        ?{type:'conversion'}:group.deliveryGoal;
      goalField.outerHTML=this.groupGoalField('ufGroupGoal',goal);
      this.syncGroupGoalField('ufGroupGoal');
    }
    if(window.DspRegionCatalog){
      const regions=this.storedGroupRegions(group);
      this.setGroupRegions('ufGeo',group.geo==='指定地区'&&!regions.length?null:regions);
    }else this.setUfValue('ufGeo',group.geo||'不限');
    this.setUfValue('ufDevice',group.device||'不限');this.setUfValue('ufNetwork',group.network||'不限');this.setUfValue('ufFormat',group.format||'feed');this.setUfValue('ufInventory',group.inventory||'全部兼容库存');
    this.setUfChoice('#ufPace .radio-pill',group.pace||'even');
    const advanced=document.getElementById('ufGroupAdvanced');if(advanced)advanced.style.display='';
    this.mountUfGroupTrafficLists(group);
    this.updateUfFormat();
  },
  fillUfCreative(creative){
    const data=creative.pendingVersion||creative;
    this.setUfValue('ufCreativeName',data.name||creative.name);this.setUfValue('ufHeadline',data.headline||creative.headline||'');this.setUfValue('ufDescription',data.description||creative.description||'');this.setUfValue('ufLanding',data.landing||creative.landing||'');this.setUfValue('ufCta',data.cta??creative.cta??'');
    const assets=document.querySelectorAll('#ufAssets .asset-cell');assets.forEach(el=>el.classList.toggle('picked',el.dataset.id===creative.assetId));
    if(assets.length&&!document.querySelector('#ufAssets .picked'))assets[0].classList.add('picked');
  },
  mountUnifiedEditActions(hint,saveLabel,saveAction){
    const cancel=document.querySelector('.unified-head button');if(cancel)cancel.style.display='none';
    document.querySelector('.unified-edit-actions')?.remove();
    const create=document.querySelector('.unified-create');
    if(create)create.insertAdjacentHTML('afterend',`<div class="unified-edit-actions"><span>${hint}</span><button class="btn btn-ghost" onclick="CampaignApp.cancelUnified()">取消编辑</button><button class="btn btn-primary" onclick="${saveAction}">${saveLabel}</button></div>`);
  },
  initUnifiedEditFlow(){
    const flow=this.editFlow,cp=DB.campaigns.find(c=>c.id===this.curCamp);if(!flow||!cp){this.editFlow=null;this.toast('未找到需要编辑的投放对象','warn');this.go('plans');return;}
    
    const labels={campaign:'广告计划',group:'广告组',creative:'广告创意',creativeCopy:'广告创意'},target=labels[flow.type];
    const reviewNav=document.querySelector('#unifiedToc [data-target="uf-review"]');
    if(reviewNav){const rule=reviewNav.previousElementSibling;if(rule?.classList.contains('toc-rule'))rule.remove();reviewNav.remove();}
    document.getElementById('uf-review')?.classList.add('stage-hidden');
    const editNavCopy={
      campaign:{'uf-campaign':'当前编辑层级','uf-group':'下级广告组，本次不修改','uf-creative':'下级广告创意，本次不修改'},
      group:{'uf-campaign':'所属广告计划，仅供确认','uf-group':'当前编辑层级','uf-creative':'下级广告创意，本次不修改'},
      creative:{'uf-campaign':'所属广告计划，仅供确认','uf-group':'所属广告组，仅供确认','uf-creative':'当前编辑层级'},
      creativeCopy:{'uf-campaign':'沿用原广告计划，不可修改','uf-group':'沿用原广告组，不可修改','uf-creative':'可编辑副本内容'}
    }[flow.type];
    Object.entries(editNavCopy||{}).forEach(([level,copy])=>{const hint=document.querySelector(`#unifiedToc [data-target="${level}"] small`);if(hint)hint.textContent=copy;});
    const copying=flow.type==='creativeCopy';
    document.getElementById('topTitle').textContent=copying?'复制广告创意':`编辑${target}`;
    document.getElementById('topSub').textContent=copying?'沿用原计划和广告组，修改副本创意内容':'复用 RTB 三级投放结构，当前仅修改所在层级';
    const title=document.querySelector('.unified-head h1'),desc=document.querySelector('.unified-head p'),cancel=document.querySelector('.unified-head button');
    if(title)title.textContent=copying?'复制广告创意':`编辑${target}`;if(desc)desc.textContent=copying?'计划和广告组不可修改，可调整副本的创意内容':`已定位到${target}层；其他层级仅用于确认所属关系`;if(cancel)cancel.textContent=copying?'取消复制':'取消编辑';
    const working=this.fillUfCampaign(cp);this.ufWorking={campaign:working,existingCampaignId:cp.id};
    if(flow.type==='campaign'){
      const campaignHint=document.querySelector('#unifiedToc [data-target="uf-campaign"] small');
      if(campaignHint)campaignHint.textContent='修改周期、预算和计划名称';
      document.querySelector('#uf-campaign .level-actions')?.remove();
      this.mountUnifiedEditActions('保存后返回原页面；已有广告组仍受新的计划边界约束','保存广告计划','CampaignApp.saveUnifiedCampaignEdit()');
      this.setUfActiveStep('uf-campaign');this.focusUnifiedLevel('uf-campaign');return;
    }
    const group=(DB.adGroups||[]).find(g=>g.id===(flow.type==='group'?flow.id:this.curGroup));if(!group){this.toast('未找到所属广告组','warn');this.cancelUnified();return;}
    
    this.ufWorking={campaign:{...cp,trafficListIds:this.trafficListValues('campaign',cp),trafficListItems:this.trafficListItemValues('campaign',cp)},group:{...group,trafficListIds:this.trafficListValues('group',group),trafficListItems:this.trafficListItemValues('group',group)},existingCampaignId:cp.id};
    this.lockUfContextLevel('uf-campaign',`${cp.name} · ${cp.id}`);
    this.unlockUf('uf-group',2);this.fillUfGroup(group);
    if(flow.type==='group'){
      const groupHint=document.querySelector('#unifiedToc [data-target="uf-group"] small');
      if(groupHint)groupHint.textContent='当前仅修改广告组设置';
      const hasCreatives=DB.creatives.some(a=>a.groupId===group.id||(!a.groupId&&a.group===group.name));
      if(hasCreatives){
        const creativeNav=document.querySelector('#unifiedToc [data-target="uf-creative"]');
        const creativeHint=creativeNav?.querySelector('small');
        if(creativeHint)creativeHint.textContent='请前往广告创意中修改';
      }
      document.querySelector('#uf-group .level-actions')?.remove();
      this.mountUnifiedEditActions('本次只保存广告组；如需修改计划，请退出后在广告计划中单独编辑','保存广告组','CampaignApp.saveUnifiedGroupEdit()');
      this.setUfActiveStep('uf-group');this.focusUnifiedLevel('uf-group');return;
    }
    const creative=DB.creatives.find(c=>c.id===flow.id);if(!creative){this.toast('未找到广告创意','warn');this.cancelUnified();return;}
    this.lockUfContextLevel('uf-group',`${group.name} · ${group.id}`);this.unlockUf('uf-creative',3);this.fillUfCreative(creative);
    if(this.sourceEndpointSelection==null)this.sourceEndpointSelection=this.sourceSelectionFromPolicy((creative.pendingVersion||creative).trafficSources||creative.trafficSources);
    const creativeHint=document.querySelector('#unifiedToc [data-target="uf-creative"] small');
    if(creativeHint)creativeHint.textContent=copying?'修改副本后提交为新创意':'当前仅修改广告创意内容';
    document.querySelector('#uf-creative .level-actions')?.remove();
    if(copying){
      this.setUfValue('ufCreativeName',this.copyCreativeName(creative.name));
      this.mountUnifiedEditActions('计划和广告组已锁定；提交后生成独立创意 ID，并从 V1 开始审核','创建副本并提交审核','CampaignApp.saveUnifiedCreativeCopy()');
    }else this.mountUnifiedEditActions('修改创意后继续确认广告源，再统一提交审核','保存创意并设置广告源 →','CampaignApp.saveUnifiedCreativeEdit()');
    this.setUfActiveStep('uf-creative');this.focusUnifiedLevel('uf-creative');
  },
  finishUnifiedEdit(message){const page=this.editFlow?.returnPage||'plans';this.editFlow=null;this.ufWorking=null;this.ufInitialDirty=false;this.pendingSourceSubmission=null;this.sourceEndpointSelection=null;this.save();this.go(page);this.toast(message);},
  readUfCampaign(){
    const duration=(document.querySelector('#ufDuration .sel')||{}).dataset?.value||'fixed',name=this.ufVal('ufPlanName'),start=this.ufVal('ufPlanStart'),end=this.ufVal('ufPlanEnd'),total=Number(this.ufVal('ufTotal')||0),daily=Number(this.ufVal('ufDaily')||0);
    if(!name||!start||(duration==='fixed'&&(!end||end<start||!Number.isFinite(total)||total<=0))||(duration==='ongoing'&&(!Number.isFinite(daily)||daily<=0))||!Number.isFinite(Number(this.ufVal('ufDailyCap')||0))||Number(this.ufVal('ufDailyCap')||0)<0){this.toast('请完整、正确地填写广告计划必填项','warn');return null;}
    return {name,alias:name,duration,start,end:duration==='fixed'?end:'',period:duration==='fixed'?`${start} 至 ${end}`:'长期投放',budget:duration==='fixed'?total:daily,totalBudget:duration==='fixed'?total:0,dailyBudget:duration==='ongoing'?daily:0,dailyCap:Number(this.ufVal('ufDailyCap')||0),trafficListIds:this.readTrafficListField('ufCampaignTrafficLists','campaign',DB.campaigns.find(item=>item.id===this.ufWorking?.existingCampaignId)||this.ufWorking?.campaign),trafficListItems:this.readTrafficListItems('ufCampaignTrafficLists','campaign',DB.campaigns.find(item=>item.id===this.ufWorking?.existingCampaignId)||this.ufWorking?.campaign)};
  },
  readUfGroup(group,campaignData){
    const cp=campaignData||DB.campaigns.find(c=>c.id===group?.camp),name=this.ufVal('ufGroupName'),start=this.ufVal('ufGroupStart'),end=this.ufVal('ufGroupEnd'),budget=Number(this.ufVal('ufGroupBudget')||0),limit=cp?.duration==='ongoing'?(cp.dailyBudget||cp.budget):(cp?.totalBudget||cp?.budget);
    const dailyCap=Number(this.ufVal('ufGroupCap')||0);
    if(!name||!Number.isFinite(budget)||budget<=0||!Number.isFinite(dailyCap)||dailyCap<0){this.toast('请填写有效的广告组名称和预算','warn');return null;}if(budget>limit){this.toast('广告组预算不能超过广告计划预算','warn');return null;}
    if(!start||start<cp?.start||(end&&end<start)||(cp?.duration!=='ongoing'&&(!end||end>cp?.end))){this.toast('广告组投放周期不能超出广告计划周期','warn');return null;}
    const deliveryGoal=this.readGroupGoal('ufGroupGoal',group?.deliveryGoal);
    if(deliveryGoal===false)return null;
    const bid=this.readGroupBid('uf',deliveryGoal);
    if(!bid)return null;
    const regionalTargeting=this.groupRegionTargeting('ufGeo');
    if(regionalTargeting.geo==='指定地区'&&regionalTargeting.regions?.length===0){
      this.toast('请选择国家或地区，或选择不限。','warn');
      return null;
    }
    return {name,start,end,pace:(document.querySelector('#ufPace .sel')||{}).dataset?.value||'even',budget,dailyCap,...bid,...regionalTargeting,device:this.ufVal('ufDevice'),network:this.ufVal('ufNetwork')||'不限',format:this.ufVal('ufFormat'),inventory:this.ufVal('ufInventory'),deliveryGoal,trafficListIds:this.readTrafficListField('ufGroupTrafficLists','group',group||this.ufWorking?.group),trafficListItems:this.readTrafficListItems('ufGroupTrafficLists','group',group||this.ufWorking?.group)};
  },
  saveUnifiedParentCampaign(returnTarget){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp),data=this.readUfCampaign(),selectLists=!!document.getElementById('ufCampaignTrafficLists');if(!cp||!data||!this.validateTrafficListValues(selectLists?[data.trafficListIds]:[]))return;
    const previous={...cp};Object.assign(cp,data);
    if(selectLists&&!this.persistTrafficListScopes([{scope:'campaign',id:cp.id,ids:data.trafficListIds,itemsByList:data.trafficListItems}])){this.restoreDeliveryObject(cp,previous);return;}
    this.ufWorking.campaign={...data};this.save();
    this.completeUfLevel('uf-campaign',`${cp.name} · ${cp.period}`);this.setUfActiveStep(returnTarget);this.jumpUnified(returnTarget);this.toast('广告计划已更新，已返回当前编辑层');
  },
  saveUnifiedParentGroup(){
    const g=(DB.adGroups||[]).find(x=>x.id===this.curGroup),data=this.readUfGroup(g),selectLists=!!document.getElementById('ufGroupTrafficLists');if(!g||!data||!this.validateTrafficListValues(selectLists?[data.trafficListIds]:[]))return;
    const previous={...g},old=g.name;Object.assign(g,data);
    if(selectLists&&!this.persistTrafficListScopes([{scope:'group',id:g.id,ids:data.trafficListIds,itemsByList:data.trafficListItems}])){this.restoreDeliveryObject(g,previous);return;}
    DB.creatives.filter(a=>a.groupId===g.id||(!a.groupId&&a.camp===g.camp&&a.group===old)).forEach(a=>a.group=g.name);this.ufWorking.group={...g};this.save();
    this.completeUfLevel('uf-group',`${g.name} · ${g.id}`);this.setUfActiveStep('uf-creative');this.jumpUnified('uf-creative');this.toast('广告组已更新，已返回广告创意');
  },
  validateUfCampaignChildren(id,cp){
    const invalid=(DB.adGroups||[]).some(g=>g.camp===id&&(g.budget>cp.budget||g.start<cp.start||(cp.duration!=='ongoing'&&(!g.end||g.end>cp.end))));
    if(invalid){this.toast('修改后的计划周期或预算无法容纳已有广告组，请先调整广告组','warn');return false;}
    return true;
  },
  saveUnifiedCampaignEdit(){
    const cp=DB.campaigns.find(c=>c.id===this.editFlow?.id),data=this.readUfCampaign(),selectLists=!!document.getElementById('ufCampaignTrafficLists');if(!cp||!data||!this.validateUfCampaignChildren(cp.id,data)||!this.validateTrafficListValues(selectLists?[data.trafficListIds]:[]))return;
    const previous={...cp};Object.assign(cp,data);
    if(selectLists&&!this.persistTrafficListScopes([{scope:'campaign',id:cp.id,ids:data.trafficListIds,itemsByList:data.trafficListItems}])){this.restoreDeliveryObject(cp,previous);return;}
    DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:'编辑广告计划',target:cp.id,result:'成功'});this.finishUnifiedEdit('广告计划已更新');
  },
  saveUnifiedGroupEdit(){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp),g=(DB.adGroups||[]).find(x=>x.id===this.editFlow?.id);if(!cp||!g)return;
    const groupData=this.readUfGroup(g,cp),selectLists=!!document.getElementById('ufGroupTrafficLists');if(!groupData||!this.validateTrafficListValues(selectLists?[groupData.trafficListIds]:[]))return;
    const previous={...g},old=g.name;Object.assign(g,groupData);
    if(selectLists&&!this.persistTrafficListScopes([{scope:'group',id:g.id,ids:groupData.trafficListIds,itemsByList:groupData.trafficListItems}])){this.restoreDeliveryObject(g,previous);return;}
    DB.creatives.filter(a=>a.groupId===g.id||(!a.groupId&&a.camp===g.camp&&a.group===old)).forEach(a=>a.group=g.name);
    DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:'编辑广告组',target:g.id,result:'成功'});this.finishUnifiedEdit('广告组已更新');
  },
  saveUnifiedCreativeCopy(){
    const source=DB.creatives.find(item=>item.id===this.editFlow?.id);if(!source)return;
    const name=this.ufVal('ufCreativeName'),landing=this.ufVal('ufLanding'),assetEl=this.selectedCreativeAsset();if(!name||!landing||(!this.isTextCreative()&&!assetEl)){this.toast('请填写创意名称和目标链接，并完成创意内容','warn');return;}
    if(DB.creatives.some(item=>item.name===name)){this.toast('创意名称已存在，请换一个名称','warn');return;}
    const now=new Date(),asset=DB.assetFiles.find(file=>file.id===assetEl?.dataset.id)||{},id=this.nextCreativeId(),copy=JSON.parse(JSON.stringify(source));
    ['pendingVersion','changeStatus','rejectReason','reason','rejectionReason','auditStatus','auditOpinion','reviewer','reviewedAt','auditTaskId','archivedAt','opsDelivery','dspLinked','dspCreativeId','deliverySnapshot','deliveryStats24h'].forEach(key=>delete copy[key]);
    Object.assign(copy,{id,name,...this.creativeTextFields(),landing,assetId:this.isTextCreative()?null:asset.id,kind:this.isTextCreative()?'text':asset.type||source.kind,size:this.isTextCreative()?'文字':asset.dim||source.size,status:'review',version:1,reviewRound:1,imps:0,clicks:0,ctr:0,spend:0,created:now.toISOString().slice(0,10),updated:now.toISOString().slice(0,10),submittedAt:now.toLocaleString('sv-SE',{hour12:false}).slice(0,16),copiedFrom:source.id});
    DB.creatives.unshift(copy);DB.auditLogs=DB.auditLogs||[];DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:now.toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:'复制广告创意并提交审核',target:`${source.id} → ${id}`,result:'成功'});
    this.finishUnifiedEdit(`已创建副本「${name}」，等待审核`);
  },
  saveUnifiedCreativeEdit(){
    const a=DB.creatives.find(x=>x.id===this.editFlow?.id);if(!a)return;const cp=DB.campaigns.find(c=>c.id===a.camp),name=(this.ufVal('ufCreativeName')),landing=this.ufVal('ufLanding'),assetEl=this.selectedCreativeAsset();if(!name||!landing||(!this.isTextCreative()&&!assetEl)){this.toast(('请填写创意名称和目标链接，并完成创意内容'),'warn');return;}
    const group=(DB.adGroups||[]).find(g=>g.id===a.groupId)||{};
    const data={id:a.id,name,...this.creativeTextFields(),landing,assetId:this.isTextCreative()?null:assetEl?.dataset.id,fmt:a.fmt,kind:this.isTextCreative()?'text':a.kind,size:this.isTextCreative()?'文字':DB.assetFiles.find(f=>f.id===assetEl?.dataset.id)?.dim||a.size,camp:a.camp,group:a.group,groupId:a.groupId,status:'review',submittedAt:new Date().toISOString()};
    this.openCreativeSourceStep({origin:'edit',cp:{...cp},group:{...group},cr:data,editCreativeId:a.id,initialRejected:a.status==='rejected'&&!a.pendingVersion,returnPage:this.editFlow?.returnPage||'plans'});
  },
  initExistingPlanGroupFlow(){
    const cp=DB.campaigns.find(c=>c.id===this.resumeCampId);
    if(!cp){this.resumeCampId=null;this.toast('未找到广告计划','warn');return;}
    const duration=cp.duration==='ongoing'?'ongoing':'fixed';
    document.querySelectorAll('#ufDuration .radio-pill').forEach(el=>el.classList.toggle('sel',el.dataset.value===duration));
    document.getElementById('ufPlanStart').value=cp.start||'';
    document.getElementById('ufPlanEnd').value=cp.end||'';
    document.getElementById('ufPlanName').value=cp.name||'';
    document.getElementById('ufTotal').value=cp.totalBudget||cp.budget||0;
    document.getElementById('ufDaily').value=cp.dailyBudget||cp.budget||0;
    document.getElementById('ufDailyCap').value=cp.dailyCap||'';
    document.getElementById('ufPlanEndField').style.display=duration==='ongoing'?'none':'';
    document.getElementById('ufFixedBudget').style.display=duration==='ongoing'?'none':'';
    document.getElementById('ufOngoingBudget').style.display=duration==='ongoing'?'':'none';
    const working={name:cp.name,duration,start:cp.start||'',end:cp.end||'',period:cp.period||(duration==='ongoing'?'长期投放':`${cp.start} 至 ${cp.end}`),budget:cp.budget,totalBudget:cp.totalBudget||cp.budget,dailyBudget:cp.dailyBudget||cp.budget,dailyCap:cp.dailyCap||0};
    this.ufWorking={campaign:working,existingCampaignId:cp.id};
    document.getElementById('ufGroupStart').value=working.start;
    document.getElementById('ufGroupEnd').value=working.end;
    document.getElementById('ufGroupBudget').value=duration==='ongoing'?working.dailyBudget:working.totalBudget;
    const inherit=document.getElementById('ufInheritSummary');if(inherit)inherit.textContent=`${working.period} · ${duration==='ongoing'?fmtMoney(working.dailyBudget)+'/日':fmtMoney(working.totalBudget)} · 均匀投放`;
    this.fillUfCampaign(cp);
    this.ufWorking.campaign=this.readUfCampaign();
    const saveButton=document.querySelector('#uf-campaign .level-actions .btn-primary');if(saveButton)saveButton.textContent='保存广告计划修改';
    const hint=document.querySelector('#uf-campaign .level-actions>span');if(hint)hint.textContent='只保存广告计划修改，广告组未保存内容会保留';
    this.completeUfLevel('uf-campaign',`${cp.name} · 已有广告计划`);

    this.unlockUf('uf-group',2);
    const title=document.querySelector('.unified-head h1'),desc=document.querySelector('.unified-head p');
    if(title)title.textContent='新建广告组';
    if(desc)desc.textContent=`在广告计划「${cp.name}」下新增广告组，并继续设置广告创意`;
    this.setUfActiveStep('uf-group');
    this.focusUnifiedLevel('uf-group');
  },
  stopUfTracking(){
    this.ufObserver?.disconnect?.();
    window.removeEventListener('scroll',this.ufScrollHandler);
    window.removeEventListener('wheel',this.ufManualScroll);
    window.removeEventListener('touchmove',this.ufManualScroll);
    cancelAnimationFrame(this.ufScrollFrame);clearTimeout(this.ufJumpTimer);this.ufJumpTarget=null;
  },
  setUfActiveStep(target){
    this.ufActiveLevel=target;
    document.querySelectorAll('#unifiedToc button').forEach(btn=>{
      const active=btn.dataset.target===target;btn.classList.toggle('active',active);
      if(active)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current');
    });
    document.querySelectorAll('.paper-level').forEach(el=>{
      const active=el.id===target;el.classList.toggle('uf-current',active);
      const indicator=el.querySelector('.level-heading em');if(indicator)indicator.textContent=active?'当前区域':'已解锁';
    });
    if(!this.editFlow){
      const copy={
        'uf-campaign':['新建广告计划','设置投放周期、预算和计划名称，确认后继续创建广告组'],
        'uf-group':['新建广告组','设置出价、定向与库存，确认后继续创建广告创意'],
        'uf-creative':['新建广告创意','选择素材并设置文案和目标链接，提交时统一校验三个层级']
      }[target];
      const title=document.querySelector('.unified-head h1'),desc=document.querySelector('.unified-head p');
      if(target==='uf-campaign'&&this.ufWorking?.existingCampaignId){copy[0]='修改广告计划';copy[1]='保存当前计划修改后继续填写广告组，未保存的子级内容会保留';}
      if(document.getElementById(target)?.classList.contains('readonly-context-level')){copy[0]=target==='uf-campaign'?'查看所属广告计划':'查看所属广告组';copy[1]='所属信息仅供查看，返回广告创意后继续填写';}
      if(copy&&title)title.textContent=copy[0];if(copy&&desc)desc.textContent=copy[1];
    }
  },
  jumpUnified(id,behavior='smooth'){
    const section=document.getElementById(id);if(!section||section.classList.contains('stage-hidden'))return;

    this.setUfActiveStep(id);
    clearTimeout(this.ufJumpTimer);this.ufJumpTarget=id;
    this.ufJumpTimer=setTimeout(()=>{this.ufJumpTarget=null;},behavior==='smooth'?900:100);
    const toc=document.querySelector('.form-toc');
    /* 28px compensates the shell's content offset so the card edge, not its scroll margin, aligns with the sticky navigation. */
    const alignedTop=(toc?parseFloat(getComputedStyle(toc).top)||76:76)+28;
    const top=Math.max(0,window.scrollY+section.getBoundingClientRect().top-alignedTop);
    window.scrollTo({top,behavior});
  },
  focusUnifiedLevel(id){
    requestAnimationFrame(()=>requestAnimationFrame(()=>this.jumpUnified(id,'auto')));
  },
  ufPlanNameMode(){ return document.querySelector('#ufNameMode .sel')?.dataset?.value||'auto'; },
  formatUfPlanDate(value){ const p=(value||'').split('-');return p.length===3?`${p[1]}.${p[2]}`:'待定'; },
  generatedUfPlanName(){
    const input=document.getElementById('ufPlanName'),advertiser=input?.dataset?.advertiser||'广告主',duration=(document.querySelector('#ufDuration .sel')||{}).dataset?.value||'fixed',start=this.formatUfPlanDate(document.getElementById('ufPlanStart')?.value),end=this.formatUfPlanDate(document.getElementById('ufPlanEnd')?.value);
    const base=duration==='ongoing'?`${advertiser}｜长期投放｜${start}`:`${advertiser}｜固定周期｜${start}–${end}`;
    const seq=String(DB.campaigns.filter(c=>(c.name||'').startsWith(base+'｜')).length+1).padStart(2,'0');
    return `${base}｜${seq}`;
  },
  updateUfPlanName(){
    const input=document.getElementById('ufPlanName');if(!input||this.ufPlanNameMode()!=='auto')return;
    input.value=this.generatedUfPlanName();input.readOnly=true;
  },
  pickUfNameMode(el){
    const input=document.getElementById('ufPlanName'),current=this.ufPlanNameMode();if(!input)return;
    if(current==='custom')this.ufCustomPlanName=input.value;
    this.pickRadio(el);const custom=el.dataset.value==='custom';input.readOnly=!custom;
    const hint=document.getElementById('ufPlanNameHint');
    if(custom){input.value=this.ufCustomPlanName||'';input.placeholder='请输入便于识别的计划名称';if(hint)hint.textContent='自定义名称不会随投放周期变化。';setTimeout(()=>input.focus(),0);}
    else{this.updateUfPlanName();if(hint)hint.textContent='名称由广告主、周期类型、投放日期和顺序号自动生成。';}
  },
  pickUfDuration(el){
    this.pickRadio(el); const ongoing=el.dataset.value==='ongoing';
    document.getElementById('ufPlanEndField').style.display=ongoing?'none':''; document.getElementById('ufFixedBudget').style.display=ongoing?'none':''; document.getElementById('ufOngoingBudget').style.display=ongoing?'':'none';
    const start=document.getElementById('ufPlanStart').value, end=ongoing?'':document.getElementById('ufPlanEnd').value;
    if(!this.ufWorking?.campaign){document.getElementById('ufGroupStart').value=start; document.getElementById('ufGroupEnd').value=end;}
    document.getElementById('ufGroupBudgetLabel').innerHTML=`${ongoing?'广告组每日预算':'广告组分配预算'}（USD）<span class="req">*</span>`; if(!this.ufWorking?.campaign)document.getElementById('ufGroupBudget').value=ongoing?document.getElementById('ufDaily').value:document.getElementById('ufTotal').value;
    this.updateUfPlanName();
  },
  isTextCreative(){return (this.ufVal('ufFormat')||DB.adGroups.find(g=>g.id===this.curGroup)?.format)==='text';},
  creativeTextFields(){
    const text=this.isTextCreative();
    return {
      headline:text?this.ufVal('ufHeadline'):'',
      description:text?this.ufVal('ufDescription'):'',
      cta:text?this.ufVal('ufCta'):'',
      landingBase:document.getElementById('ufLanding')?.value.trim()||'',
      landingMacro:document.getElementById('ufLandingMacro')?.checked===true
    };
  },
  syncCreativeFormatFields(){
    const text=this.isTextCreative();
    for(const id of ['ufHeadline','ufDescription','ufCta']){
      const input=document.getElementById(id),field=input?.closest('.field');
      if(field){field.hidden=!text;field.style.display=text?'':'none';}
    }
    const subtitle=document.querySelector('#uf-creative .level-heading p');
    if(subtitle)subtitle.textContent=text?'填写标题、描述、CTA 文案和目标链接':'选择主素材，并设置目标链接';
  },
  selectedCreativeAsset(){return this.isTextCreative()?null:document.querySelector('#ufAssets .picked');},
  updateUfFormat(){ const s=document.getElementById('ufFormat'),h=document.getElementById('ufFormatHint'); if(s&&h)h.textContent=`库存与“${s.options[s.selectedIndex].text}”联动；第三层只展示兼容素材。`; },
  toggleUfGroupAdvanced(trigger){
    const box=document.getElementById('ufGroupAdvanced'); if(!box)return;
    const open=box.style.display==='none'; box.style.display=open?'block':'none';
    if(trigger){trigger.setAttribute('aria-expanded',String(open));trigger.textContent=open?'收起广告组设置':'调整广告组设置';}
    this.toast(open?'已展开广告组独立设置':'已收起设置，独立配置保持不变');
  },
  openUfUpload(){
    const fmt=document.getElementById('ufFormat'),formatName=fmt?fmt.options[fmt.selectedIndex].text:'当前广告形式';
    this.modal(`<div class="modal-head"><div><h3>上传新素材</h3><p>上传成功后自动返回当前广告创意</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div><div class="modal-body"><div class="notice info" style="margin-bottom:14px">当前广告形式：<b>${formatName}</b>。系统会校验尺寸、比例、格式和文件大小。</div><div class="upload-drop" style="min-height:150px" onclick="CampaignApp.toast('已选择文件 summer_feed_700x300.png')"><span class="up-ico">${svg(I.upload)}</span><div><b>点击选择或拖拽图片到这里</b><div class="cell-sub">支持 JPG / PNG / GIF，单文件不超过 10 MB</div><div class="cell-sub">推荐规格：700×300、512×512、720×150</div></div></div><div class="input-row" style="margin-top:14px"><div class="field"><label>素材名称</label><input class="input" id="ufUploadName" value="summer_feed_700x300.png"></div><div class="field"><label>保存到文件夹</label><select class="select"><option>素材库 / 原生素材</option><option>素材库 / 横幅素材</option></select></div></div><label class="flex" style="gap:8px"><input type="checkbox" checked> 上传完成后自动选中该素材</label></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><div class="spacer"></div><button class="btn btn-primary" onclick="CampaignApp.finishUfUpload()">${svg(I.upload)}开始上传</button></div>`,true);
  },
  finishUfUpload(){
    const id='F-'+(DB.assetFiles.length+1),name=document.getElementById('ufUploadName')?.value.trim()||'new_material.png';
    DB.assetFiles.push({id,folder:'native',name,type:'image',size:'128 KB',dim:'700×300',updated:'2026-08-11',impressions:0,ctr:0,createdAt:'2026-08-11'});this.save();this.closeModal();
    const grid=document.getElementById('ufAssets');if(grid){grid.querySelectorAll('.asset-cell').forEach(x=>x.classList.remove('picked'));grid.insertAdjacentHTML('afterbegin',`<div class="asset-cell picked" data-id="${id}" onclick="CampaignApp.pickCompatibleAsset(this)"><div class="asset-thumb" style="height:64px">${svg(I.image)}</div><div class="asset-meta"><div class="asset-name">${name}</div><div class="asset-sub">700×300 · 128 KB</div></div></div>`);}this.toast('素材上传成功，已自动选中');
  },
  normalizeLandingUrl(value){
    const url=String(value||'').trim().replace(/^(https?)：/i,'$1:');
    if(!url)return '';
    if(url.startsWith('//'))return 'https:'+url;
    const hasScheme=/^[a-z][a-z\d+.-]*:/i.test(url);
    const hostWithPort=/^[^/?#:\s]+:\d+(?:[/?#]|$)/.test(url);
    if(hasScheme&&!hostWithPort)return url;
    return 'https://'+url;
  },
  creativeLandingField(){
    const help='勾选后，访问链接会自动附加 postbackToken=$!{tid}。投放时 DSP 将 $!{tid} 替换为本次广告点击编号，目标页或追踪平台保存该编号，转化后原样回传，用于关联广告点击与转化。';
    return `<div class="field creative-landing-field">
      <div class="creative-landing-heading">
        <label for="ufLanding">目标链接<span class="req">*</span></label>
        ${window.ConversionTracking?`<div class="creative-landing-macro">
          <label for="ufLandingMacro"><input type="checkbox" id="ufLandingMacro" onchange="CampaignApp.syncLandingMacro()">带入宏参</label>
          <span class="field-tip" tabindex="0" aria-label="${this.sourceEsc(help)}" data-tip="${this.sourceEsc(help)}">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>')}</span>
        </div>`:''}
      </div>
      <input class="input mono" id="ufLanding" type="url" inputmode="url" autocomplete="url" autocapitalize="off" spellcheck="false"
        oninput="CampaignApp.syncLandingMacro()" onblur="CampaignApp.completeLandingUrl(this)" maxlength="500" placeholder="https://example.com/landing">
      <div class="hint creative-landing-effective" id="ufLandingEffective" hidden>访问链接<span id="ufLandingEffectiveUrl" class="mono"></span></div>
    </div>`;
  },
  landingWithMacro(value,enabled){
    if(!enabled||!value)return value;
    const fragmentAt=value.indexOf('#');
    const address=fragmentAt<0?value:value.slice(0,fragmentAt);
    const fragment=fragmentAt<0?'':value.slice(fragmentAt);
    const queryAt=address.indexOf('?');
    const path=queryAt<0?address:address.slice(0,queryAt);
    const parts=queryAt<0?[]:address.slice(queryAt+1).split('&');
    const params=parts.filter(part=>part&&!new URLSearchParams(part).has('postbackToken'));
    params.push('postbackToken=$!{tid}');
    return path+'?'+params.join('&')+fragment;
  },
  syncLandingMacro(){
    const input=document.getElementById('ufLanding');
    const hint=document.getElementById('ufLandingEffective');
    if(!input||!hint)return;
    const enabled=document.getElementById('ufLandingMacro')?.checked===true;
    hint.hidden=!enabled||!input.value.trim();
    document.getElementById('ufLandingEffectiveUrl').textContent=this.landingWithMacro(this.normalizeLandingUrl(input.value),enabled);
  },
  completeLandingUrl(input){
    const value=this.normalizeLandingUrl(input.value);
    if(value!==input.value){input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));}
    return value;
  },
  ufVal(id){
    const input=document.getElementById(id);
    if(id==='ufLanding'&&input){
      this.completeLandingUrl(input);
      return this.landingWithMacro(input.value.trim(),document.getElementById('ufLandingMacro')?.checked===true);
    }
    return input?.value?.trim()||'';
  },
  unlockUf(target, tocIndex, status){
    const section=document.getElementById(target); section.classList.remove('stage-hidden'); section.classList.add('stage-reveal');
    const btn=document.querySelector(`#unifiedToc button[data-target="${target}"]`); btn.disabled=false; btn.classList.remove('locked'); btn.onclick=()=>this.jumpUnified(target); btn.querySelector('span').textContent=String(tocIndex).padStart(2,'0');
    const hint=btn.querySelector('small');if(hint)hint.textContent=target==='uf-group'?'出价、定向与库存':'素材、文案与目标链接';
    this.setUfActiveStep(target);
  },
  completeUfLevel(target, summary){
    const section=document.getElementById(target); section.classList.add('completed');
    let el=section.querySelector('.level-summary'); if(!el){el=document.createElement('div');el.className='level-summary';section.appendChild(el);} el.innerHTML=`<div><span class="badge green">已确认</span><b>${summary}</b></div><button class="btn btn-ghost btn-sm" onclick="CampaignApp.editUfLevel('${target}')">编辑</button>`;
    const btn=document.querySelector(`#unifiedToc button[data-target="${target}"]`); btn.classList.add('done'); btn.classList.remove('active'); btn.querySelector('span').textContent='✓';
  },
  deliveryReadonlyField(label,value,wide=false){return `<div class="${wide?'wide':''}"><dt>${label}</dt><dd>${value??'—'}</dd></div>`;},
  renderDeliveryReadonlyLevel(target){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp)||{},group=(DB.adGroups||[]).find(g=>g.id===this.curGroup)||{};
    if(target==='uf-campaign'){
      const budget=(cp.totalBudget||cp.budget)?fmtMoney(cp.totalBudget||cp.budget):'—',daily=cp.dailyCap?fmtMoney(cp.dailyCap):'—';
      return `<div class="delivery-readonly-section"><h3>基础设置</h3><dl class="delivery-readonly-grid">${this.deliveryReadonlyField('广告计划名称',cp.name,true)}${this.deliveryReadonlyField('广告计划 ID',cp.id)}${this.deliveryReadonlyField('周期类型',cp.duration==='ongoing'?'长期投放':'固定周期')}${this.deliveryReadonlyField('开始日期',cp.start)}${this.deliveryReadonlyField('结束日期',cp.duration==='ongoing'?'—':cp.end)}</dl></div><div class="delivery-readonly-section"><h3>预算设置</h3><dl class="delivery-readonly-grid">${this.deliveryReadonlyField('活动总预算（USD）',budget)}${this.deliveryReadonlyField('每日上限',daily)}</dl></div>`;
    }
    return `<div class="delivery-readonly-section"><h3>基础设置</h3><dl class="delivery-readonly-grid">${this.deliveryReadonlyField('广告组名称',group.name,true)}${this.deliveryReadonlyField('广告组 ID',group.id)}${window.ConversionTracking?this.deliveryReadonlyField('投放目标',HostApp.accountEsc(this.groupGoalLabel(group.deliveryGoal))):''}${this.deliveryReadonlyField('投放周期',`${group.start||cp.start||'—'} 至 ${group.end||cp.end||'长期投放'}`,true)}</dl></div><div class="delivery-readonly-section"><h3>预算与出价</h3><dl class="delivery-readonly-grid">${this.deliveryReadonlyField('广告组预算',group.budget?fmtMoney(group.budget):'—')}${this.deliveryReadonlyField('竞价方式',group.bidType||'CPM')}${this.deliveryReadonlyField('手动出价',group.bid?fmtMoney(group.bid):'—')}</dl></div><div class="delivery-readonly-section"><h3>定向与投放范围</h3><dl class="delivery-readonly-grid">${this.deliveryReadonlyField('地区',this.sourceEsc(this.storedGroupRegions(group).join('、')||group.geo||'不限'))}${this.deliveryReadonlyField('设备',group.device||'不限')}${this.deliveryReadonlyField('网络',group.network||'不限')}${this.deliveryReadonlyField('广告形式',FMT[group.format]?.name||'—')}${this.deliveryReadonlyField('投放范围',group.inventory||'全部兼容库存')}</dl></div>`;
    
  },
  lockUfContextLevel(target,summary){
    const section=document.getElementById(target);if(!section)return;section.classList.remove('stage-hidden');section.classList.add('completed','readonly-context-level');
    const heading=section.querySelector('.level-heading p');if(heading)heading.textContent=target==='uf-campaign'?'所属广告计划，仅供确认':'所属广告组与投放设置，仅供确认';
    const blocks=[...section.querySelectorAll('.paper-block')];if(blocks[0]){blocks[0].classList.add('delivery-readonly-body');blocks[0].innerHTML=this.renderDeliveryReadonlyLevel(target);}blocks.slice(1).forEach(block=>block.remove());
    let el=section.querySelector('.level-summary');if(!el){el=document.createElement('div');el.className='level-summary';section.appendChild(el);}el.innerHTML=`<div><span class="badge gray">仅供查看</span><b>${summary}</b></div><button type="button" class="settings-toggle-label readonly-level-toggle" aria-expanded="false" onclick="CampaignApp.toggleDeliveryReadonlyLevel(event,'${target}',this)">展开详情</button>`;
    const btn=document.querySelector(`#unifiedToc button[data-target="${target}"]`);if(btn){btn.disabled=true;btn.onclick=null;btn.classList.add('done','locked');btn.classList.remove('active');btn.querySelector('span').textContent='✓';const hint=btn.querySelector('small');if(hint)hint.textContent='所属信息，不可修改';}
  },
  toggleDeliveryReadonlyLevel(event,target,button){
    event?.stopPropagation();const section=document.getElementById(target);if(!section)return;
    const open=section.classList.toggle('readonly-expanded');button.setAttribute('aria-expanded',String(open));button.textContent=open?'收起详情':'展开详情';
  },
  
  editUfLevel(target){ document.getElementById(target)?.classList.remove('completed'); this.jumpUnified(target); },
  refreshUfCampaignSummary(cp){
    const inherit=document.getElementById('ufInheritSummary');
    if(inherit)inherit.textContent=`计划边界：${cp.period} · ${fmtMoney(cp.budget)}${cp.duration==='ongoing'?'/日':''}；已填写的广告组设置保持不变`;
  },
  saveUfCampaign(){
    if(this.editFlow)return;
    const cp=this.readUfCampaign(),selectLists=!!document.getElementById('ufCampaignTrafficLists');if(!cp||selectLists&&!this.validateTrafficListValues([cp.trafficListIds]))return;
    const previous=this.ufWorking||{},existing=DB.campaigns.find(c=>c.id===previous.existingCampaignId);
    if(existing&&!this.validateUfCampaignChildren(existing.id,cp))return;
    if(!previous.campaign){
      this.setUfValue('ufGroupStart',cp.start);this.setUfValue('ufGroupEnd',cp.end);this.setUfValue('ufGroupBudget',cp.budget);
    }
    if(existing){
      const snapshot={...existing};Object.assign(existing,cp);
      if(selectLists&&!this.persistTrafficListScopes([{scope:'campaign',id:existing.id,ids:cp.trafficListIds,itemsByList:cp.trafficListItems}])){this.restoreDeliveryObject(existing,snapshot);return;}
      DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:'编辑广告计划',target:existing.id,result:'成功'});this.save();
    }
    this.ufWorking={...previous,campaign:cp,trafficListOwnerId:this.trafficListOwnerId};
    this.refreshUfCampaignSummary(cp);
    this.completeUfLevel('uf-campaign',`${cp.name} · ${cp.period}`);
    const button=document.querySelector('#uf-campaign .level-actions .btn-primary');
    if(button)button.textContent=existing?'保存广告计划修改':'确认广告计划修改';
    this.unlockUf('uf-group',2);this.jumpUnified('uf-group');
    window.TrafficListScopes?.refreshFields?.();
    this.toast(existing?'广告计划修改已保存，广告组未保存内容已保留':'广告计划设置已确认，广告组未保存内容已保留');
  },
  saveUfGroup(){
    if(this.editFlow)return;
    const cp=this.ufWorking?.campaign;if(!cp){this.toast('请先确认广告计划','warn');return;}
    const group=this.readUfGroup(null,cp);if(!group||document.getElementById('ufGroupTrafficLists')&&!this.validateTrafficListValues([group.trafficListIds]))return;
    this.ufWorking.group=group;
    this.completeUfLevel('uf-group',`${group.name} · ${group.bidType} ${fmtMoney(group.bid)} · ${fmtMoney(group.budget)}`);
    const button=document.querySelector('#uf-group .level-actions .btn-primary');if(button)button.textContent='确认广告组修改';
    this.unlockUf('uf-creative',3);this.jumpUnified('uf-creative');this.toast('广告组设置已确认，广告创意未保存内容已保留');
  },
  saveUfCreative(){
    const group=this.ufWorking?.group;if(!group){this.toast('请先确认广告组','warn');return;}const name=this.ufVal('ufCreativeName'),landing=this.ufVal('ufLanding'),assetEl=this.selectedCreativeAsset();if(!name||!landing||(!this.isTextCreative()&&!assetEl)){this.toast('请填写创意名称和目标链接，并完成创意内容','warn');return;}const file=DB.assetFiles.find(f=>f.id===assetEl?.dataset.id)||{};
    this.ufWorking.creative={name,assetId:this.isTextCreative()?null:file.id,...this.creativeTextFields(),landing};
    this.submitUnified();
  },
  submitUnified(){
    if(!this.ufWorking?.group||this.editFlow)return;
    const campaign=this.readUfCampaign();if(!campaign){this.jumpUnified('uf-campaign');return;}
    const existing=DB.campaigns.find(c=>c.id===this.ufWorking.existingCampaignId);
    if(existing&&Object.keys(campaign).some(key=>key==='trafficListIds'?JSON.stringify(campaign[key]||[])!==JSON.stringify(this.ufWorking.campaign[key]||[]):campaign[key]!==this.ufWorking.campaign[key])){
      this.toast('请先保存广告计划修改，再提交广告创意','warn');this.jumpUnified('uf-campaign');return;
    }
    const groupData=this.readUfGroup(null,existing||campaign);
    if(!groupData){this.jumpUnified('uf-group');return;}
    if(!/^https?:\/\/[^\s/]+/i.test(this.ufVal('ufLanding'))){this.toast('目标链接需为有效的 http:// 或 https:// 地址','warn');this.jumpUnified('uf-creative');return;}
    if(!this.isTextCreative()&&!document.querySelector('#ufAssets .picked')){this.toast('请选择主素材','warn');this.jumpUnified('uf-creative');return;}
    const val=id=>document.getElementById(id)?.value?.trim()||'', duration=(document.querySelector('#ufDuration .sel')||{}).dataset?.value||'fixed';
    const required=[['ufPlanName','计划名称'],['ufPlanStart','开始日期'],['ufGroupName','广告组名称'],['ufGroupBudget','广告组预算'],['ufCreativeName','广告创意名称'],['ufLanding','目标链接']]; if(duration==='fixed')required.push(['ufPlanEnd','结束日期'],['ufTotal','活动总预算']); else required.push(['ufDaily','每日预算']);
    const missing=required.filter(x=>!val(x[0])); if(missing.length){ this.toast(`请填写：${missing.map(x=>x[1]).join('、')}`,'warn'); this.jumpUnified(missing[0][0].startsWith('ufPlan')||missing[0][0]==='ufTotal'||missing[0][0]==='ufDaily'?'uf-campaign':missing[0][0].startsWith('ufGroup')||missing[0][0]==='ufBid'?'uf-group':'uf-creative'); return; }
    const total=Number(val('ufTotal')||0),daily=Number(val('ufDaily')||0),groupBudget=Number(val('ufGroupBudget')||0); if(duration==='fixed'&&groupBudget>total){this.toast('广告组分配预算不能超过 Campaign 总预算','warn');this.jumpUnified('uf-group');return;} if(duration==='ongoing'&&groupBudget>daily){this.toast('广告组每日预算不能超过 Campaign 每日预算','warn');this.jumpUnified('uf-group');return;}
    const existingCampaignId=this.ufWorking?.existingCampaignId||null;
    const cid=existingCampaignId||'C-'+(50330+DB.campaigns.length),gid='G-'+(8020+(DB.adGroups||[]).length),crid='CR-'+(9040+DB.creatives.length),format=val('ufFormat'),assetEl=this.selectedCreativeAsset(),file=DB.assetFiles.find(f=>f.id===assetEl?.dataset.id)||{};
    const cp={id:cid,name:val('ufPlanName'),alias:val('ufPlanName'),mode:'rtb',objective:'traffic',duration,start:val('ufPlanStart'),end:duration==='fixed'?val('ufPlanEnd'):'',period:duration==='fixed'?`${val('ufPlanStart')} 至 ${val('ufPlanEnd')}`:'长期投放',placement:val('ufInventory'),fmt:format,model:groupData.bidType,bid:groupData.bid,status:'active',spend:0,imps:0,clicks:0,conv:0,geo:['🌍 全球'],inv:['app'],budget:duration==='fixed'?total:daily,totalBudget:total,dailyBudget:daily,dailyCap:Number(val('ufDailyCap')||0),trafficListIds:campaign.trafficListIds||[],trafficListItems:campaign.trafficListItems};
    const group={id:gid,camp:cid,...groupData,status:'active'};
    const cr={id:crid,name:val('ufCreativeName'),group:group.name,groupId:gid,assetId:this.isTextCreative()?null:file.id,fmt:format,kind:this.isTextCreative()?'text':file.type||'image',size:this.isTextCreative()?'文字':file.dim||'—',camp:cid,...this.creativeTextFields(),landing:this.ufVal('ufLanding'),imps:0,clicks:0,ctr:0,status:'review',version:1,created:new Date().toISOString().slice(0,10)};
    this.openCreativeSourceStep({origin:'unified',cp,group,cr,existingCampaignId,existingGroupId:null});
  },
  openCreativeSourceStep(draft){
    this.pendingSourceSubmission={...draft,trafficListOwnerId:this.trafficListOwnerId};
    this.sourceEndpointSelection=this.sourceEndpointSelection||{};
    this.go('adsources');
  },
  sourceEndpointRows(){
    const fallback=[
      {id:'EP-1001',name:'Atlas · Banner · APAC',sspName:'Atlas Exchange',tags:['Banner','CPM'],version:'2.6',currentQps:302,status:'enabled'},
      {id:'EP-1002',name:'Northstar · Video · EU',sspName:'Northstar Media',tags:['Video','CPM'],version:'2.6',currentQps:168,status:'enabled'},
      {id:'EP-1003',name:'Horizon · Native · US',sspName:'Horizon Supply',tags:['Native'],version:'2.5',currentQps:96,status:'enabled'},
      {id:'EP-1004',name:'BluePeak · Mobile · SEA',sspName:'BluePeak Exchange',tags:['Mobile','CPC'],version:'2.6',currentQps:224,status:'enabled'},
      {id:'EP-1005',name:'Aurora · Display · LATAM',sspName:'Aurora Media',tags:['Banner','Retargeting-ready'],version:'2.6',currentQps:118,status:'enabled'},
      {id:'EP-1006',name:'Vertex · Native · Global',sspName:'Vertex Supply',tags:['Native','CPM'],version:'2.6',currentQps:185,status:'enabled'}
    ];
    let list=fallback;
    try{const stored=JSON.parse(localStorage.getItem('admarq-dsp-endpoints')||'null');if(Array.isArray(stored)&&stored.length)list=stored;}catch(e){}
    let catalog={ssps:[]};try{catalog=JSON.parse(localStorage.getItem('admarq-dsp-endpoint-catalog')||'null')||catalog;}catch(e){}
    return list.map(row=>({...row,status:row.status||(row.enabled?'enabled':'disabled'),sspName:row.sspName||catalog.ssps?.find(item=>item.id===row.sspId)?.name||row.name,tags:Array.isArray(row.tags)?row.tags:[],version:row.version||'2.6',currentQps:Number(row.currentQps||0)})).filter(row=>row.status==='enabled');
  },
  sourceEsc(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));},
  sourceSelectionFromPolicy(policy){
    const selection={};if(!policy||policy.mode!=='custom')return selection;
    (policy.include||[]).forEach(id=>selection[id]='include');(policy.exclude||[]).forEach(id=>selection[id]='exclude');return selection;
  },
  creativeSourcePreviewHTML(creative,versionLabel='当前版本'){
    const policy=creative?.trafficSources||{mode:'all',include:[],exclude:[]},rows=this.sourceEndpointRows(),byId=new Map(rows.map(row=>[row.id,row])),esc=value=>this.sourceEsc(value);
    if(policy.mode!=='custom'||(!(policy.include||[]).length&&!(policy.exclude||[]).length))return `<section class="creative-preview-sources"><div class="creative-preview-source-head"><div><h3>广告源</h3><p>${this.sourceEsc(versionLabel)}的流量选择范围</p></div><span class="badge green">全部可用广告源</span></div><div class="creative-preview-source-all"><span>${svg(I.check)}</span><div><b>使用所有 SSP Endpoints</b><p>未限定特定端点，创意可使用所有已启用的广告源。</p></div></div></section>`;
    const render=(ids,mode)=>ids.map(id=>{const row=byId.get(id)||{id,name:id,sspName:'已配置端点',version:'—'};return `<article class="creative-preview-source-row"><span class="source-mode ${mode}">${mode==='include'?'包含':'排除'}</span><div><b>${esc(row.name)}</b><p>${esc(row.sspName)} · ${esc(row.id)}${row.version&&row.version!=='—'?` · OpenRTB ${esc(row.version)}`:''}</p></div></article>`;}).join('');
    return `<section class="creative-preview-sources"><div class="creative-preview-source-head"><div><h3>广告源</h3><p>${this.sourceEsc(versionLabel)}的流量选择范围</p></div><span class="badge blue">已配置 ${(policy.include||[]).length+(policy.exclude||[]).length} 条规则</span></div><div class="creative-preview-source-list">${render(policy.include||[],'include')}${render(policy.exclude||[],'exclude')}</div></section>`;
  },
  view_adsources(){
    const draft=this.pendingSourceSubmission;if(!draft)return `<div class="card card-pad"><div class="empty"><b>没有待配置的广告创意</b><p>请返回广告投放，重新进入新建广告创意流程。</p><button class="btn btn-primary" onclick="CampaignApp.go('plans')">返回广告投放</button></div></div>`;
    const rows=this.sourceEndpointRows(),tags=[...new Set(rows.flatMap(row=>row.tags))].sort(),esc=value=>this.sourceEsc(value);
    const editing=draft.origin==='edit';
    return `<div class="creative-source-page">
      <div class="page-head creative-source-head"><div><span class="creative-source-step">${editing?'编辑广告创意 · 02 / 02':'创建进度 · 04 / 04'}</span><h1>添加广告源</h1><p>为广告创意选择可参与投放的 SSP Endpoint，并在当前页面提交审核。</p></div><div class="spacer"></div><span class="badge blue">${esc(draft.cr.name)}</span></div>
      <div class="creative-source-layout">
        <section class="card creative-source-panel"><div class="card-head"><div><h3>可用广告源</h3><p class="cell-sub">仅展示已启用的 SSP Endpoint</p></div><div class="spacer"></div><span class="badge gray">${rows.length} 个</span></div>
          <div class="creative-source-filters"><input class="input" id="creativeSourceSearch" placeholder="搜索端点名称、SSP 或 ID" oninput="CampaignApp.renderCreativeSourceEndpoints()"><select class="select" id="creativeSourceTag" onchange="CampaignApp.renderCreativeSourceEndpoints()"><option value="">全部标签</option>${tags.map(tag=>`<option value="${esc(tag)}">${esc(tag)}</option>`).join('')}</select></div>
          <div class="creative-source-list" id="creativeSourceAvailable"></div>
        </section>
        <section class="card creative-source-panel selected"><div class="card-head"><div><h3>已配置广告源 <span class="badge blue" id="creativeSourceCount">0</span></h3><p class="cell-sub">未指定时默认使用全部可用流量</p></div><div class="spacer"></div><button class="btn btn-ghost btn-sm" onclick="CampaignApp.clearCreativeSources()">清除全部</button></div><div class="creative-source-selected" id="creativeSourceSelected"></div></section>
      </div>
      <div class="card creative-source-actions"><div><b>提交前确认</b><p class="cell-sub">广告创意与广告源配置将一并进入审核；审核通过后才会开始投放。</p></div><div class="creative-source-action-buttons"><button class="btn btn-ghost" onclick="CampaignApp.cancelSourceCreation()">${editing?'取消编辑':'取消创建'}</button><button class="btn btn-subtle" onclick="CampaignApp.backToCreativeFromSources()">← 上一步</button><button class="btn btn-primary" onclick="CampaignApp.submitUnifiedWithSources()">${svg(I.check)}提交审核</button></div></div>
    </div>`;
  },
  after_adsources(){this.renderCreativeSourceEndpoints();},
  renderCreativeSourceEndpoints(){
    const available=document.getElementById('creativeSourceAvailable'),selected=document.getElementById('creativeSourceSelected');if(!available||!selected)return;
    const rows=this.sourceEndpointRows(),query=(document.getElementById('creativeSourceSearch')?.value||'').trim().toLowerCase(),tag=document.getElementById('creativeSourceTag')?.value||'',choice=this.sourceEndpointSelection||{},esc=value=>this.sourceEsc(value);
    const filtered=rows.filter(row=>(!query||[row.id,row.name,row.sspName,...row.tags].join(' ').toLowerCase().includes(query))&&(!tag||row.tags.includes(tag)));
    available.innerHTML=filtered.map(row=>{const mode=choice[row.id];return `<article class="creative-source-item ${mode?'is-'+mode:''}"><div class="creative-source-item-main"><b>${esc(row.name)}</b><span>${esc(row.sspName)} · ${esc(row.id)} · OpenRTB ${esc(row.version)}</span><div>${row.tags.map(item=>`<span class="badge purple">${esc(item)}</span>`).join('')}</div></div><div class="creative-source-item-meta"><span>约 ${row.currentQps.toLocaleString()} QPS</span><div><button class="source-choice include ${mode==='include'?'active':''}" onclick="CampaignApp.chooseCreativeSource('${esc(row.id)}','include')">${mode==='include'?'✓ 已包含':'＋ 包含'}</button><button class="source-choice exclude ${mode==='exclude'?'active':''}" onclick="CampaignApp.chooseCreativeSource('${esc(row.id)}','exclude')">${mode==='exclude'?'✓ 已排除':'⊘ 排除'}</button></div></div></article>`;}).join('')||'<div class="empty">暂无符合条件的可用端点</div>';
    const chosen=rows.filter(row=>choice[row.id]);
    document.getElementById('creativeSourceCount').textContent=chosen.length;
    selected.innerHTML=chosen.length?chosen.map(row=>`<article class="creative-source-picked"><span class="source-mode ${choice[row.id]}">${choice[row.id]==='include'?'包含':'排除'}</span><div><b>${esc(row.name)}</b><span>${esc(row.sspName)} · ${esc(row.id)}</span></div><button class="icon-btn" aria-label="移除 ${esc(row.name)}" onclick="CampaignApp.chooseCreativeSource('${esc(row.id)}','remove')">×</button></article>`).join(''):`<div class="creative-source-all"><span>${svg(I.check)}</span><b>所有 SSP Endpoints</b><p>未选择特定端点，广告创意将使用所有可用流量。</p></div>`;
  },
  chooseCreativeSource(id,mode){
    this.sourceEndpointSelection=this.sourceEndpointSelection||{};
    if(mode==='remove'||this.sourceEndpointSelection[id]===mode)delete this.sourceEndpointSelection[id];else this.sourceEndpointSelection[id]=mode;
    this.renderCreativeSourceEndpoints();
  },
  clearCreativeSources(){this.sourceEndpointSelection={};this.renderCreativeSourceEndpoints();},
  cancelSourceCreation(){
    if(this.pendingSourceSubmission?.origin==='edit'){this.pendingSourceSubmission=null;this.sourceEndpointSelection=null;this.cancelUnified();return;}
    this.requestUfExit(this.resumeCampId?'campdetail':'plans');
  },
  backToCreativeFromSources(){
    const draft=this.pendingSourceSubmission;if(!draft)return;
    this.pendingSourceSubmission=null;this.curCamp=draft.cp.id;this.curGroup=draft.group.id;
    if(draft.origin==='edit'){
      this.go('newplan');this.trafficListOwnerId=draft.trafficListOwnerId;this.fillUfCreative(draft.cr);this.updateUfFormat();this.setUfActiveStep('uf-creative');this.focusUnifiedLevel('uf-creative');return;
    }
    if(draft.origin==='standalone'){
      this.go('newad');this.trafficListOwnerId=draft.trafficListOwnerId;this.fillUfCreative(draft.cr);this.updateUfFormat();this.jumpUnified('uf-creative');return;
    }
    this.go('newplan');this.trafficListOwnerId=draft.trafficListOwnerId;
    this.fillUfCampaign(draft.cp);this.ufWorking={campaign:{...draft.cp},group:{...draft.group},existingCampaignId:draft.existingCampaignId||null};this.completeUfLevel('uf-campaign',`${draft.cp.name} · ${draft.cp.period}`);this.unlockUf('uf-group',2);this.fillUfGroup(draft.group);this.completeUfLevel('uf-group',`${draft.group.name} · ${draft.group.bidType} ${fmtMoney(draft.group.bid)}`);this.unlockUf('uf-creative',3);this.fillUfCreative(draft.cr);this.updateUfFormat();this.ufInitialDirty=true;this.jumpUnified('uf-creative');
  },
  submitUnifiedWithSources(){
    const draft=this.pendingSourceSubmission;if(!draft){this.toast('未找到待提交的广告创意','warn');return;}
    const choice=this.sourceEndpointSelection||{},include=Object.keys(choice).filter(id=>choice[id]==='include'),exclude=Object.keys(choice).filter(id=>choice[id]==='exclude');
    const policy={mode:include.length||exclude.length?'custom':'all',include,exclude};
    if(draft.origin==='edit'){
      const a=DB.creatives.find(x=>x.id===draft.editCreativeId);if(!a){this.toast('未找到待更新的广告创意','warn');return;}
      const data={...draft.cr,trafficSources:policy,status:'review',submittedAt:new Date().toISOString()};
      if(draft.initialRejected){Object.assign(a,data);a.version=(a.version||1)+1;delete a.rejectReason;delete a.reason;delete a.rejectionReason;}
      else{a.pendingVersion={version:(a.pendingVersion?.version||a.version||1)+1,...data};a.changeStatus='review';}
      DB.auditLogs=DB.auditLogs||[];DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:'编辑广告创意与广告源并提交审核',target:a.id,result:'成功'});
      const message=draft.initialRejected?'创意与广告源已重新提交审核':'新版本与广告源已提交审核，当前已通过内容保持不变';
      this.finishUnifiedEdit(message);return;
    }
    const goal=draft.group.deliveryGoal;
    if(!draft.existingGroupId&&window.ConversionTracking&&groupGoalType(goal)==='conversion'&&
       !window.ConversionTracking.listEvents().some(event=>event.enabled&&event.code===goal.eventCode)){
      this.toast('转化目标已停用或不可用，请返回广告组重新选择。','warn');
      return;
    }
    const associationChanges=[];
    if(this.canSelectTrafficLists()){
      if(!draft.existingCampaignId)associationChanges.push({scope:'campaign',id:draft.cp.id,ids:draft.cp.trafficListIds||[],itemsByList:draft.cp.trafficListItems});
      if(!draft.existingGroupId)associationChanges.push({scope:'group',id:draft.group.id,ids:draft.group.trafficListIds||[],itemsByList:draft.group.trafficListItems});
    }
    if(associationChanges.length&&!this.validateTrafficListValues(associationChanges.map(change=>change.ids),draft.trafficListOwnerId))return;
    const cr={...draft.cr,status:'review',trafficSources:policy,submittedAt:new Date().toISOString()};
    if(!draft.existingCampaignId)DB.campaigns.unshift(draft.cp);
    DB.adGroups=DB.adGroups||[];if(!draft.existingGroupId)DB.adGroups.unshift(draft.group);
    if(associationChanges.length&&!this.persistTrafficListScopes(associationChanges,draft.trafficListOwnerId)){
      if(!draft.existingCampaignId)DB.campaigns=DB.campaigns.filter(item=>item!==draft.cp);
      if(!draft.existingGroupId)DB.adGroups=DB.adGroups.filter(item=>item!==draft.group);
      return;
    }
    DB.creatives.unshift(cr);DB.auditLogs=DB.auditLogs||[];DB.auditLogs.unshift({id:'LOG-'+Date.now(),time:new Date().toLocaleString('zh-CN',{hour12:false}),actor:'演示用户',action:'创建广告创意并提交审核',target:cr.id,result:'成功'});
    const origin=draft.origin,group=draft.group,cp=draft.cp;this.pendingSourceSubmission=null;this.sourceEndpointSelection=null;this.ufWorking=null;this.ufInitialDirty=false;this.resumeCampId=null;this.save();
    if(origin==='standalone')this.openGroupDetail(group.id,group.name);else{this.curCamp=cp.id;this.openPlan(cp.id);}
    this.toast(`广告创意已提交审核，${policy.mode==='all'?'使用全部可用广告源':`已配置 ${include.length+exclude.length} 个广告源规则`}`);
  },
  submitPlan(){
    const planName = document.getElementById('planName');
    if(!this.validateRequired([[planName,'计划名称']])) return;
    const name = planName.value.trim();
    const duration=(document.querySelector('#planDuration .sel')||{}).dataset?.value||'fixed';
    const start=document.getElementById('planStart').value, end=duration==='fixed'?document.getElementById('planEnd').value:'';
    const total=Number(document.getElementById('planTotal')?.value||0), daily=Number(document.getElementById('planDaily')?.value||0), dailyCap=Number(document.getElementById('planDailyCap')?.value||0);
    if(!start || (duration==='fixed'&&!end)){ this.toast('请完整填写投放周期','warn'); return; }
    if((duration==='fixed'&&!total)||(duration==='ongoing'&&!daily)){ this.toast('请填写对应的预算','warn'); return; }
    const id = 'C-'+(50330+DB.campaigns.length);
    const objective=(document.querySelector('#planObjective .sel')||{}).dataset?.value||'awareness';
    const trafficListIds=this.readTrafficListField('planTrafficLists','campaign',null);
    const selectLists=!!document.getElementById('planTrafficLists');
    if(selectLists&&!this.validateTrafficListValues([trafficListIds]))return;
    const campaign={id,name,alias:name,mode:'rtb',objective,duration,start,end,period:duration==='fixed'?`${start} 至 ${end}`:'长期投放',placement:'待配置广告组',fmt:'feed',model:'CPM',bid:0,status:'draft',spend:0,imps:0,clicks:0,conv:0,geo:['🌍 全球'],inv:['app'],budget:duration==='fixed'?total:daily,totalBudget:total,dailyBudget:daily,dailyCap,trafficListIds,trafficListItems:this.readTrafficListItems('planTrafficLists','campaign',null)};
    DB.campaigns.unshift(campaign);
    if(selectLists&&!this.persistTrafficListScopes([{scope:'campaign',id,ids:trafficListIds,itemsByList:campaign.trafficListItems}])){DB.campaigns=DB.campaigns.filter(item=>item!==campaign);return;}
    this.save(); this.curCamp=id; this.go('newgroup');
    this.toast('广告计划已保存，继续设置广告组');
  },

  pickSingle(el){ el.parentNode.querySelectorAll('.choice').forEach(x=>x.classList.remove('sel')); el.classList.add('sel'); },
  pickPlanDuration(el){
    el.parentNode.querySelectorAll('.radio-pill').forEach(x=>x.classList.remove('sel')); el.classList.add('sel');
    const ongoing=el.dataset.value==='ongoing';
    document.getElementById('planEndField').style.display=ongoing?'none':'';
    document.getElementById('planBudgetFixed').style.display=ongoing?'none':'';
    document.getElementById('planBudgetOngoing').style.display=ongoing?'':'none';
  },

  /* ============ 新建广告组：第二层 ============ */
  view_newgroup(){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp)||{};
    const ongoing=cp.duration==='ongoing';
    return `<div class="page-head"><div><h1>新建广告组</h1><p>${cp.name||'—'} · 第二层执行策略</p></div><div class="spacer"></div><button class="btn btn-ghost" onclick="CampaignApp.go('newplan')">← 返回广告计划</button></div>
    <div class="create-steps"><span class="done">✓ 广告计划</span><i>→</i><span class="active">2 广告组</span><i>→</i><span>3 广告创意</span></div>
    <div class="addsite-layout"><div class="addsite-main">
      <div class="card" style="margin-bottom:16px"><div class="card-pad"><div class="form-section-title">基础与排期</div>
        <div class="field"><label>广告组名称<span class="req">*</span></label><input class="input" id="groupName" placeholder="如：信息流｜德国法国｜01"></div>
        <div class="notice info">已默认复制广告计划周期。保存后广告组排期独立存储，不随 Campaign 持续联动，但不得超出父级边界。</div>
        <div class="input-row" style="margin-top:14px"><div class="field"><label>开始日期</label><input class="input" type="date" id="groupStart" value="${cp.start||'2026-08-12'}"></div><div class="field"><label>结束日期</label><input class="input" type="date" id="groupEnd" value="${cp.end||''}" ${ongoing?'placeholder="长期投放，可留空"':''}></div></div>
        <div class="field" style="margin-bottom:0"><label>投放节奏</label><div class="pill-group" id="groupPace"><label class="radio-pill sel" data-value="even" onclick="CampaignApp.pickRadio(this)"><b>均匀投放</b></label><label class="radio-pill" data-value="fast" onclick="CampaignApp.pickRadio(this)"><b>加速投放</b></label></div></div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad"><div class="form-section-title">手动预算分配与出价</div>
        <div class="notice">Campaign 可用边界：${ongoing?`每日预算 ${fmtMoney(cp.dailyBudget||cp.budget||0)}`:`总预算 ${fmtMoney(cp.totalBudget||cp.budget||0)}`}</div>
        <div class="input-row" style="margin-top:14px"><div class="field"><label>${ongoing?'广告组每日预算':'广告组分配预算'}（USD）<span class="req">*</span></label><input class="input" id="groupBudget" value="${ongoing?(cp.dailyBudget||150):(cp.totalBudget||5000)}"></div><div class="field"><label>每日上限（选填）</label><input class="input" id="groupDailyCap" placeholder="固定周期可设置"></div></div>
        ${this.groupGoalField('groupGoal')}
        ${this.groupBidFields('group','groupGoal')}
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad"><div class="form-section-title">定向、广告形式与库存</div>
        <div class="input-row group-targeting-row">${this.groupRegionField('groupGeo')}<div class="field"><label>设备</label><select class="select" id="groupDevice"><option>不限</option><option>Android</option><option>iOS</option><option>HarmonyOS</option><option>PC</option></select></div><div class="field"><label for="groupNetwork">网络</label><select class="select" id="groupNetwork"><option>不限</option><option>4G</option><option>5G</option><option>WiFi</option></select></div>
          <div class="field"><label for="groupFormat">广告形式<span class="req">*</span></label><select class="select" id="groupFormat" onchange="CampaignApp.updateInventoryHint()"><option value="splashimg">开屏</option><option value="feed" selected>信息流</option><option value="bbanner">横幅</option><option value="rect">矩形</option><option value="micon">图标</option><option value="text">文字</option></select></div>
        </div>
        <div class="field" style="margin-bottom:0"><label for="groupInventory">投放范围</label><select class="select" id="groupInventory"><option>全部兼容库存</option><option>指定 App</option><option>指定广告位</option></select><div class="hint" id="inventoryHint">仅展示与“信息流”兼容的 App 和广告位；该选择会约束第三层素材规格。</div></div>
        <div class="notice info" style="margin-top:14px">频控由平台后台统一控制，客户前台不开放具体阈值。</div>
      </div></div>
      ${this.canSelectTrafficLists()?window.TrafficListScopes?.fieldHTML('groupTrafficLists')||'':''}
      <div class="flex" style="gap:10px"><button class="btn btn-primary" onclick="CampaignApp.submitGroup()">保存并添加广告创意 →</button><button class="btn btn-ghost" onclick="CampaignApp.go('campdetail')">稍后继续</button></div>
    </div></div>`;
  },
  pickRadio(el){ el.parentNode.querySelectorAll('.radio-pill').forEach(x=>x.classList.remove('sel')); el.classList.add('sel'); },
  after_newgroup(){
    const api=window.TrafficListScopes;if(!api||!document.getElementById('groupTrafficLists'))return;
    this.trafficListOwnerId=api.ownerId();
    api.mountField('groupTrafficLists',{scope:'group',parentId:this.curCamp,value:[]});
  },
  updateInventoryHint(){ const s=document.getElementById('groupFormat'); const h=document.getElementById('inventoryHint'); if(s&&h) h.textContent=`仅展示与“${s.options[s.selectedIndex].text}”兼容的 App 和广告位；该选择会约束第三层素材规格。`; },
  submitGroup(){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp); if(!cp)return;
    const name=document.getElementById('groupName').value.trim(), budget=Number(document.getElementById('groupBudget').value);
    if(!name||!Number.isFinite(budget)||budget<=0){ this.toast('请填写有效的广告组名称和预算','warn'); return; }
    const deliveryGoal=this.readGroupGoal('groupGoal');
    if(deliveryGoal===false)return;
    const bid=this.readGroupBid('group',deliveryGoal);
    if(!bid)return;
    const trafficListIds=this.readTrafficListField('groupTrafficLists','group',null);
    const selectLists=!!document.getElementById('groupTrafficLists');
    if(selectLists&&!this.validateTrafficListValues([trafficListIds]))return;
    const id='G-'+(8020+(DB.adGroups||[]).length);
    const group={id,camp:cp.id,name,deliveryGoal,start:document.getElementById('groupStart').value,end:document.getElementById('groupEnd').value,pace:(document.querySelector('#groupPace .sel')||{}).dataset?.value||'even',budget,dailyCap:Number(document.getElementById('groupDailyCap').value||0),...bid,...this.groupRegionTargeting('groupGeo'),device:document.getElementById('groupDevice').value,network:document.getElementById('groupNetwork').value,format:document.getElementById('groupFormat').value,inventory:document.getElementById('groupInventory').value,status:'draft',trafficListIds,trafficListItems:this.readTrafficListItems('groupTrafficLists','group',null)};
    DB.adGroups=DB.adGroups||[];DB.adGroups.unshift(group);
    if(selectLists&&!this.persistTrafficListScopes([{scope:'group',id,ids:trafficListIds,itemsByList:group.trafficListItems}])){DB.adGroups=DB.adGroups.filter(item=>item!==group);return;}
    this.curGroup=id;cp.placement=group.inventory;cp.fmt=group.format;cp.model=group.bidType;cp.bid=group.bid;this.save();this.go('newad');this.toast('广告组已保存，继续添加广告创意');
  },

  /* ============ 新建广告创意：第三层 ============ */
  openNewAd(){ this.editRejectedId=null; this.go('newad'); },
  after_newad(){
    const edit=DB.creatives.find(c=>c.id===this.editRejectedId && c.status==='rejected');
    if(this.curGroup&&!edit){this.after_newplan();this.initStandaloneCreativeCreate();return;}
    this.adGeo = edit && Array.isArray(edit.geo) && edit.geo[0]!=='ALL' ? edit.geo.slice() : [];
    this.adAud = edit && Array.isArray(edit.audience) && edit.audience[0]!=='ALL' ? edit.audience.slice() : [];
    this.adSource = edit?.source || 'all';
    this.adMat = edit?.material || 'upload';
    this.adLibPick = edit?.assetId || null;
    this.newAdFmt = edit?.fmt || 'pop';
    this.filterAdGeoOptions();
    this.filterAdAudOptions();
    this.renderAdGeoChips();
    this.renderAdAudChips();
    this.renderAdScopePicker();
    this.renderAdFmtGrid();
    this.renderAdMatBody();
  },
  view_newad(){
    const edit=DB.creatives.find(c=>c.id===this.editRejectedId && c.status==='rejected');
    if(this.curGroup && !edit) return this.view_unifiednew();
    const scopes = [['all','全部'],['all_web','Web'],['all_h5','H5'],['all_app2','APP'],['spec_app','指定应用']];
    const selectedCamp=edit?.camp||this.curCamp;
    const selectedScope=edit?.source||'all';
    const campOpts = DB.campaigns.map(c=>`<option value="${c.id}" ${c.id===selectedCamp?'selected':''}>${c.name}</option>`).join('')||'<option value="">（请先创建广告计划）</option>';
    return `
      <div class="page-head">
        <div><h1>${edit?'编辑广告创意':'新建广告创意'}</h1><p>${edit?`${edit.id} · 修改驳回内容后重新提交审核`:'配置投放、定向与素材'}</p></div>
        <div class="spacer"></div>
        <button class="btn btn-ghost" onclick="CampaignApp.go('campdetail')">← 返回计划详情</button>
      </div>
      <div class="addsite-layout"><div class="addsite-main">
        <div class="card" style="margin-bottom:16px"><div class="card-pad">
          <div class="form-section-title" style="margin-bottom:14px">基本信息</div>
          <div class="input-row">
            <div class="field" style="margin-bottom:0"><label>广告创意名称<span class="req">*</span></label><input class="input" id="adName" placeholder="如：夏促主图" value="${edit?.name||''}"></div>
            <div class="field" style="margin-bottom:0"><label>所属广告计划<span class="req">*</span></label><select class="select" id="adCampaign">${campOpts}</select></div>
          </div>
          <div class="field" style="margin-top:14px"><label>投放范围<span class="req">*</span></label>
            <div class="choice-grid" style="grid-template-columns:repeat(5,1fr)" id="adScopeGrid">
              ${scopes.map(s=>`<label class="choice ${selectedScope===s[0]?'sel':''}" data-scope="${s[0]}" onclick="CampaignApp.pickAdScope(this)"><div class="c-body"><b>${s[1]}</b></div></label>`).join('')}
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
        ${edit?this.adAuditOpinionSection(edit):''}
        <div class="flex" style="gap:10px;margin-top:4px">
          <button class="btn btn-primary" onclick="CampaignApp.submitAd()">${svg(edit?I.upload:I.plus)}${edit?'重新提交审核':'提交创意'}</button>
          <button class="btn btn-ghost" onclick="CampaignApp.go('campdetail')">取消</button>
        </div>
      </div></div>`;
  },
  view_newcreative_v1(){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp)||{};
    const group=(DB.adGroups||[]).find(g=>g.id===this.curGroup)||{};
    const F=FMT[group.format]||FMT.feed;
    const compatible=DB.assetFiles.filter(f=>f.type==='image').slice(0,6);
    return `<div class="page-head unified-head"><div><h1>新建广告创意</h1><p>广告计划和广告组已完成，继续设置广告创意；提交前请检查素材与跳转信息</p></div></div>
    <div class="unified-create standalone-creative-create">
      <aside class="form-toc creative-flow-toc" aria-label="创建进度">
        <div class="toc-title">创建进度</div>
        <button class="done" type="button"><span>✓</span><div><b>广告计划</b><small>${cp.name||'已完成设置'}</small></div></button>
        <div class="toc-rule"></div>
        <button class="done" type="button"><span>✓</span><div><b>广告组</b><small>${group.name||'已完成设置'}</small></div></button>
        <div class="toc-rule"></div>
        <button class="active" id="standaloneCreativeNav" type="button" aria-current="step" onclick="CampaignApp.backToNewCreativeForm()"><span>03</span><div><b>广告创意</b><small>选择素材并设置跳转</small></div></button>
        <div class="toc-rule"></div>
        <button class="locked" id="standaloneReviewNav" type="button" disabled><span>🔒</span><div><b>检查与发布</b><small>完成创意后进入</small></div></button>
      </aside>
      <div class="addsite-main unified-paper standalone-creative-paper">
      <section class="paper-level" id="standaloneCreativeForm" data-level="03">
      <div class="level-heading"><span>03</span><div><h2>广告创意</h2><p>选择素材，并设置文案和目标链接</p></div><em>当前步骤</em></div>
      <div class="paper-block"><h3>所属关系与规格</h3>
        <div class="input-row"><div class="field"><label>所属广告计划</label><div class="readonly-value"><b>${cp.name||'—'}</b><span>${cp.id||'已确认的广告计划'}</span></div></div><div class="field"><label>所属广告组</label><div class="readonly-value"><b>${group.name||'—'}</b><span>${group.id||'已确认的广告组'}</span></div></div></div>
        <div class="spec-summary"><span class="row-ico" style="color:${F.color}">${svg(F.ico)}</span><div><b>${F.name}</b><small>广告形式与库存由广告组继承；这里只能选择兼容素材。</small></div><span class="badge blue">SSP 规格约束</span></div>
      </div>
      <div class="paper-block"><h3>创意内容</h3>
        <div class="field"><label>广告创意名称<span class="req">*</span></label><input class="input" id="creativeName" placeholder="如：欧洲夏促信息流 A"></div>
        <div class="field"><label>主素材<span class="req">*</span></label><div class="cell-sub" style="margin-bottom:8px">仅显示符合当前广告组规格的素材</div><div class="asset-grid" id="compatibleAssets">${compatible.map((f,i)=>`<div class="asset-cell ${i===0?'picked':''}" data-id="${f.id}" onclick="CampaignApp.pickCompatibleAsset(this)"><div class="asset-thumb" style="height:64px">${svg(I.image)}</div><div class="asset-meta"><div class="asset-name">${f.name}</div><div class="asset-sub">${f.dim} · ${f.size}</div></div></div>`).join('')}</div><button class="btn btn-ghost btn-sm" style="margin-top:10px" onclick="CampaignApp.toast('上传成功后将自动返回当前选择流程（Demo）')">${svg(I.upload)}上传新素材</button></div>
        <div class="field"><label>标题 / 文案</label><input class="input" id="creativeHeadline" maxlength="50" placeholder="最多 50 字；是否必填由广告形式决定"></div>
      </div>
      <div class="paper-block"><h3>跳转设置</h3>
        <div class="input-row"><div class="field"><label>跳转类型</label><select class="select" id="creativeJump"><option>外部跳转</option></select></div><div class="field"><label>目标链接<span class="req">*</span></label><input class="input mono" id="creativeLanding" placeholder="https://example.com/landing"></div></div>
        <div class="notice info">提交后进入审核。修改已投放创意时会生成新版本，旧版本在新版本通过前继续生效。</div>
      </div>
      </section>
      <section class="paper-level review-level" id="standaloneCreativeReview" data-level="04" style="display:none"><div class="level-heading"><span>04</span><div><h2>检查广告创意</h2><p>确认创意设置后提交审核</p></div><em>当前步骤</em></div><div class="review-chain"><b>广告计划</b><i>→</i><b>广告组</b><i>→</i><b>广告创意</b></div><div class="paper-block"><div class="group-setting-grid" id="standaloneCreativeSummary"></div><div class="notice info" style="margin-top:16px">提交后广告创意进入审核，不影响当前广告组中的其他创意。</div></div></section>
      <div class="creative-create-actions"><span id="standaloneCreativeActionHint">确认创意内容后进入检查与发布</span><button class="btn btn-ghost" onclick="CampaignApp.cancelNewCreative()">取消创建</button><button class="btn btn-primary" id="standaloneCreativePrimary" onclick="CampaignApp.reviewNewCreative()">确认广告创意并检查</button></div>
    </div></div>`;
  },
  initStandaloneCreativeCreate(){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp),group=(DB.adGroups||[]).find(g=>g.id===this.curGroup);
    if(!cp||!group){this.toast('未找到所属广告计划或广告组','warn');this.go('plans');return;}
    const title=document.querySelector('.unified-head h1'),desc=document.querySelector('.unified-head p');
    if(title)title.textContent='新建广告创意';
    if(desc)desc.textContent='广告计划和广告组已完成，继续设置广告创意；提交前请检查素材与跳转信息';
    document.getElementById('topTitle').textContent='新建广告创意';
    document.getElementById('topSub').textContent='第三层：素材、文案与跳转';
    document.querySelector('.unified-create')?.classList.add('standalone-creative-create');
    const reviewNav=document.querySelector('#unifiedToc [data-target="uf-review"]');
    if(reviewNav){const rule=reviewNav.previousElementSibling;if(rule?.classList.contains('toc-rule'))rule.remove();reviewNav.remove();}
    document.getElementById('uf-review')?.remove();
    this.ufWorking={campaign:{...cp,trafficListIds:this.trafficListValues('campaign',cp),trafficListItems:this.trafficListItemValues('campaign',cp)},group:{...group,trafficListIds:this.trafficListValues('group',group),trafficListItems:this.trafficListItemValues('group',group)},existingCampaignId:cp.id,existingGroupId:group.id};
    this.fillUfGroup(group);
    this.lockUfContextLevel('uf-campaign',`${cp.name} · ${cp.id}`);
    this.lockUfContextLevel('uf-group',`${group.name} · ${group.id}`);
    ['uf-campaign','uf-group'].forEach(target=>{
      const btn=document.querySelector(`#unifiedToc button[data-target="${target}"]`);
      if(btn){btn.disabled=false;btn.classList.remove('locked');btn.onclick=()=>this.jumpUnified(target);}
      document.getElementById(target)?.querySelector('.level-actions')?.remove();
      document.getElementById(target)?.insertAdjacentHTML('beforeend',`<div class="level-actions"><span>所属信息仅供查看，未保存的广告创意内容会保留</span><button class="btn btn-ghost" onclick="CampaignApp.cancelNewCreative()">取消创建</button><button class="btn btn-primary" onclick="CampaignApp.jumpUnified('uf-creative')">返回广告创意</button></div>`);
    });
    this.unlockUf('uf-creative',3);
    const creativeHint=document.querySelector('#unifiedToc button[data-target="uf-creative"] small');if(creativeHint)creativeHint.textContent='选择素材并设置跳转';
    const creative=document.getElementById('uf-creative');
    creative?.querySelector('.level-actions span')?.replaceChildren(document.createTextNode('创建创意后继续选择本次投放使用的广告源'));
    const creativeButtons=creative?.querySelectorAll('.level-actions button');
    if(creativeButtons?.[0]){creativeButtons[0].textContent='取消创建';creativeButtons[0].setAttribute('onclick','CampaignApp.cancelNewCreative()');}
    if(creativeButtons?.[1]){creativeButtons[1].innerHTML=`${svg(I.check)}创建创意并添加广告源 →`;creativeButtons[1].setAttribute('onclick','CampaignApp.submitStandaloneUnifiedCreative()');}
    this.setUfActiveStep('uf-creative');
    this.focusUnifiedLevel('uf-creative');
  },
  submitStandaloneUnifiedCreative(){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp)||{},group=(DB.adGroups||[]).find(g=>g.id===this.curGroup)||{};
    const name=this.ufVal('ufCreativeName'),landing=this.ufVal('ufLanding'),asset=this.selectedCreativeAsset();
    if(!name||!landing||(!this.isTextCreative()&&!asset)){this.toast('请填写创意名称和目标链接，并完成创意内容','warn');this.jumpUnified('uf-creative');return;}
    const file=DB.assetFiles.find(f=>f.id===asset?.dataset.id)||{},id='CR-'+(9040+DB.creatives.length);
    const cr={id,name,group:group.name,groupId:group.id,assetId:this.isTextCreative()?null:file.id,fmt:group.format||'feed',kind:this.isTextCreative()?'text':file.type||'image',size:this.isTextCreative()?'文字':file.dim||'—',camp:cp.id,...this.creativeTextFields(),landing,imps:0,clicks:0,ctr:0,status:'draft',version:1,created:new Date().toISOString().slice(0,10)};
    this.openCreativeSourceStep({origin:'standalone',cp:{...cp},group:{...group},cr,existingCampaignId:cp.id,existingGroupId:group.id});
  },
  reviewNewCreative(){
    const name=document.getElementById('creativeName')?.value.trim(),landing=document.getElementById('creativeLanding')?.value.trim(),asset=document.querySelector('#compatibleAssets .picked');
    if(!name||!landing||(!this.isTextCreative()&&!asset)){this.toast('请填写创意名称和目标链接，并完成创意内容','warn');return;}
    const file=DB.assetFiles.find(f=>f.id===asset?.dataset.id)||{},headline=document.getElementById('creativeHeadline')?.value.trim()||'未填写';
    document.getElementById('standaloneCreativeSummary').innerHTML=`<div><dt>广告创意名称</dt><dd>${name}</dd></div><div><dt>主素材</dt><dd>${file.name||file.id||'—'}</dd></div><div><dt>标题 / 文案</dt><dd>${headline}</dd></div><div><dt>目标链接</dt><dd>${landing}</dd></div>`;
    document.getElementById('standaloneCreativeForm').style.display='none';
    document.getElementById('standaloneCreativeReview').style.display='';
    const creativeNav=document.getElementById('standaloneCreativeNav'),reviewNav=document.getElementById('standaloneReviewNav');
    creativeNav.className='done';creativeNav.removeAttribute('aria-current');creativeNav.querySelector('span').textContent='✓';
    reviewNav.className='active';reviewNav.disabled=false;reviewNav.setAttribute('aria-current','step');reviewNav.querySelector('span').textContent='04';
    document.getElementById('standaloneCreativeActionHint').textContent='确认设置无误后提交审核';
    const primary=document.getElementById('standaloneCreativePrimary');primary.innerHTML=`${svg(I.check)}提交审核`;primary.setAttribute('onclick','CampaignApp.submitCreativeV1()');
    window.scrollTo({top:0,behavior:'smooth'});
  },
  backToNewCreativeForm(){
    const form=document.getElementById('standaloneCreativeForm'),review=document.getElementById('standaloneCreativeReview');if(!form||!review||review.style.display==='none')return;
    form.style.display='';review.style.display='none';
    const creativeNav=document.getElementById('standaloneCreativeNav'),reviewNav=document.getElementById('standaloneReviewNav');
    creativeNav.className='active';creativeNav.setAttribute('aria-current','step');creativeNav.querySelector('span').textContent='03';
    reviewNav.className='locked';reviewNav.disabled=true;reviewNav.removeAttribute('aria-current');reviewNav.querySelector('span').textContent='🔒';
    document.getElementById('standaloneCreativeActionHint').textContent='确认创意内容后进入检查与发布';
    const primary=document.getElementById('standaloneCreativePrimary');primary.textContent='确认广告创意并检查';primary.setAttribute('onclick','CampaignApp.reviewNewCreative()');
  },
  cancelNewCreative(){
    const group=(DB.adGroups||[]).find(g=>g.id===this.curGroup);
    if(group)this.openGroupDetail(group.id,group.name);
    else this.go('plans');
  },
  pickCompatibleAsset(el){ el.parentNode.querySelectorAll('.asset-cell').forEach(x=>x.classList.remove('picked')); el.classList.add('picked'); },
  submitCreativeV1(){
    const cp=DB.campaigns.find(c=>c.id===this.curCamp)||{}, group=(DB.adGroups||[]).find(g=>g.id===this.curGroup)||{};
    const name=document.getElementById('creativeName').value.trim(), landing=document.getElementById('creativeLanding').value.trim(), asset=document.querySelector('#compatibleAssets .picked');
    if(!name||!landing||(!this.isTextCreative()&&!asset)){ this.toast('请填写创意名称和目标链接，并完成创意内容','warn'); return; }
    const file=DB.assetFiles.find(f=>f.id===asset?.dataset.id)||{}; const id='CR-'+(9040+DB.creatives.length);
    DB.creatives.unshift({id,name,group:group.name,groupId:group.id,assetId:this.isTextCreative()?null:file.id,fmt:group.format||'feed',kind:this.isTextCreative()?'text':file.type||'image',size:this.isTextCreative()?'文字':file.dim||'—',camp:cp.id,headline:document.getElementById('creativeHeadline').value.trim(),landing,imps:0,clicks:0,ctr:0,status:'review',version:1,created:new Date().toISOString().slice(0,10)});
    this.save(); this.openGroupDetail(group.id,group.name); this.toast('广告创意已提交审核');
  },
  adBillingSection(){
    const edit=DB.creatives.find(c=>c.id===this.editRejectedId && c.status==='rejected');
    const cp=DB.campaigns.find(c=>c.id===(edit?.camp||this.curCamp))||{};
    const bill=edit?.bill||cp.model||'CPM', period=edit?.periodType||'always';
    return `
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">投放与计费</div>
        <div class="field"><label>投放类型（计费方式）<span class="req">*</span></label>
          <div class="pill-group" id="adBillType">
            ${[['CPM','按千次展示'],['CPC','按点击']].map(b=>`<label class="radio-pill${bill===b[0]?' sel':''}" onclick="CampaignApp.pickAdBill(this)" data-bill="${b[0]}"><input type="radio" name="adBill" ${bill===b[0]?'checked':''} hidden><b>${b[0]}</b><small>${b[1]}</small></label>`).join('')}
          </div>
        </div>
        <div class="field"><label>出价（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="adBid" value="${edit?.bid??cp.bid??1.80}"></div></div>
        <div class="field"><label>投放周期<span class="req">*</span></label>
          <div class="pill-group" id="adPeriodType">
            ${[['always','长期投放'],['range','设置投放周期']].map(p=>`<label class="radio-pill${period===p[0]?' sel':''}" onclick="CampaignApp.pickAdPeriod(this)" data-period="${p[0]}"><input type="radio" name="adPeriod" ${period===p[0]?'checked':''} hidden><b>${p[1]}</b></label>`).join('')}
          </div>
          <div class="input-row" id="adDateRange" style="display:${period==='range'?'flex':'none'};margin-top:12px">
            <div class="field" style="margin-bottom:0"><label>开始日期<span class="req">*</span></label><input class="input" type="date" id="adStart" value="${edit?.start||'2026-06-23'}"></div>
            <div class="field" style="margin-bottom:0"><label>结束日期<span class="req">*</span></label><input class="input" type="date" id="adEnd" value="${edit?.end||'2026-07-23'}"></div>
          </div>
        </div>
        <div class="input-row" style="margin-bottom:0">
          <div class="field" style="margin-bottom:0"><label>日预算（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="adDaily" value="${edit?.daily??cp.budget??150}"></div></div>
          <div class="field" style="margin-bottom:0"><label>总预算（USD）<span class="req">*</span></label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="adTotal" value="${edit?.total??5000}"></div></div>
        </div>
      </div></div>`;
  },
  adTargetSection(){
    const edit=DB.creatives.find(c=>c.id===this.editRejectedId && c.status==='rejected');
    const option=(value,current)=>`<option ${value===current?'selected':''}>${value}</option>`;
    return `
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">用户定向</div>
        <div class="field"><label>投放国家 / 地区（多选）</label>
          <details class="ms" id="adGeoMs">
            <summary class="ms-trigger"><span id="adGeoChips">全部地区</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
            <div class="ms-panel">
              <label class="ms-opt" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="adGeoAll" checked onchange="CampaignApp.toggleAdGeoAll(this.checked)"> 全部地区</label>
              <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="adGeoSearch" placeholder="搜索国家 / 地区 / 代码" oninput="CampaignApp.filterAdGeoOptions()" onclick="event.stopPropagation()"></div>
              <div id="adGeoList">${this.adGeoOptions()}</div>
            </div>
          </details>
        </div>
        <div class="input-row">
          <div class="field" style="margin-bottom:0"><label>操作系统</label><select class="select" id="adOS">${['全部','Android','iOS','HarmonyOS','Windows'].map(v=>option(v,edit?.os||'全部')).join('')}</select></div>
          <div class="field" style="margin-bottom:0"><label>设备类型</label><select class="select" id="adDevice">${['全部','手机','平板','桌面'].map(v=>option(v,edit?.device||'全部')).join('')}</select></div>
        </div>
        <div class="field" style="margin-bottom:0"><label>目标人群</label>
          <details class="ms" id="adAudMs">
            <summary class="ms-trigger"><span id="adAudChips">全部人群</span>${svg('<polyline points="6 9 12 15 18 9"/>')}</summary>
            <div class="ms-panel">
              <label class="ms-opt" style="border-bottom:1px solid var(--border);font-weight:600"><input type="checkbox" id="adAudAll" checked onchange="CampaignApp.toggleAdAudAll(this.checked)"> 全部人群</label>
              <div style="padding:8px;border-bottom:1px solid var(--border)"><input class="input" id="adAudSearch" placeholder="搜索人群名称 / 代码" oninput="CampaignApp.filterAdAudOptions()" onclick="event.stopPropagation()"></div>
              <div id="adAudList">${this.adAudOptions()}</div>
            </div>
          </details>
          <div class="cell-sub" style="margin-top:6px">默认面向全部人群，也可指定部分人群</div>
        </div>
      </div></div>
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">频次控制</div>
        <div class="input-row" style="margin-bottom:0">
          <div class="field" style="margin-bottom:0"><label>展示上限 / 日 / 人<span class="req">*</span></label><input class="input" id="adFcDay" value="${edit?.fcDay??5}"></div>
          <div class="field" style="margin-bottom:0"><label>展示间隔（分钟）<span class="req">*</span></label><input class="input" id="adFcGap" value="${edit?.fcGap??30}"></div>
        </div>
      </div></div>`;
  },
  adMaterialSection(){
    const edit=DB.creatives.find(c=>c.id===this.editRejectedId && c.status==='rejected');
    return `
      <div class="card" style="margin-bottom:16px"><div class="card-pad">
        <div class="form-section-title" style="margin-bottom:14px">创意素材</div>
        <div class="field" id="adMatSource"><label>素材来源<span class="req">*</span></label>
          <div class="pill-group" id="adMatType">
            <label class="radio-pill sel" data-mat="upload" onclick="CampaignApp.pickAdMat(this)"><input type="radio" name="adMat" checked hidden><b>上传素材</b></label>
            <label class="radio-pill" data-mat="library" onclick="CampaignApp.pickAdMat(this)"><input type="radio" name="adMat" hidden><b>从素材库选择</b></label>
          </div>
        </div>
        <div id="adMatBody"></div>
        <div class="field" id="adLandingField" style="margin-bottom:0;margin-top:4px"><label id="adLandingLabel">落地页 URL<span class="req">*</span></label><input class="input mono" id="adLanding" placeholder="https://example.com/landing" value="${edit?.landing||''}"></div>
      </div></div>`;
  },
  adAuditOpinionSection(edit){
    return `<div class="card" style="margin-bottom:16px;border-color:rgba(224,88,75,.28)"><div class="card-pad">
      <div class="form-section-title" style="margin-bottom:14px;border-left-color:var(--negative)">审核意见</div>
      <div style="display:flex;gap:13px;padding:15px;border-radius:11px;background:rgba(224,88,75,.07)">
        <span style="width:34px;height:34px;display:grid;place-items:center;flex-shrink:0;border-radius:9px;background:rgba(224,88,75,.13);color:var(--negative)">${svg('<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>')}</span>
        <div><b style="display:block;margin-bottom:6px;color:var(--negative)">审核驳回</b><div style="line-height:1.7">${edit.rejectReason||'创意未通过平台审核，请修改后重新提交。'}</div><div class="cell-sub" style="margin-top:7px">审核轮次：第 ${edit.reviewRound||1} 次 · 创意 ID：${edit.id}</div></div>
      </div>
    </div></div>`;
  },
  pickAdFmt(el){
    el.parentNode.querySelectorAll('.choice').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); this.newAdFmt = el.dataset.fmt;
    this.renderAdMatBody();
  },
  pickAdBill(el){
    el.parentNode.querySelectorAll('.radio-pill').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); el.querySelector('input').checked = true;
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
    const fmts = SCOPE_FMT[this.adSource] || SCOPE_FMT.all;
    const grid = document.getElementById('adFmtGrid'); if(!grid) return;
    const selected=fmts.includes(this.newAdFmt)?this.newAdFmt:fmts[0];
    grid.innerHTML = fmts.map(k=>{const F=FMT[k];if(!F)return'';
      const parts = F.name.split(' ');
      const sub = parts.slice(1).join(' ') || '高 eCPM';
      return `<label class="choice ${selected===k?'sel':''}" data-fmt="${k}" onclick="CampaignApp.pickAdFmt(this)"><span class="c-ico" style="color:${F.color}">${svg(F.ico)}</span><div class="c-body"><b>${parts[0]}</b><small>${sub}</small></div></label>`;
    }).join('');
    this.newAdFmt = selected || 'pop';
    this.renderAdMatBody();
  },
  renderAdScopePicker(){
    const box = document.getElementById('adScopePicker'); if(!box) return;
    if(this.adSource==='spec_app'){
      box.innerHTML = `<select class="select" id="adScopeSelect"><option>GameBox 游戏盒子</option><option>ClipShort 短视频</option><option>FitTrack 健身</option></select>`;
    } else { box.innerHTML = ''; }
  },
  adAudList(){ return [['new','新用户'],['active','活跃用户'],['high','高价值用户'],['return','回流用户'],['lookalike','相似人群']]; },
  adGeoOptions(kw){
    kw = (kw||'').trim().toLowerCase();
    const selected = this.adGeo || [];
    const list = GEO_LIST.filter(c=>!kw || [c[0],c[1]].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(c=>`<label class="ms-opt"><input type="checkbox" class="adGeoChk" value="${c[0]}" ${selected.includes(c[0])?'checked':''} onchange="CampaignApp.toggleAdGeo('${c[0]}',this.checked)"> ${c[1]}<span class="cell-sub" style="margin-left:6px">${c[0]}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配地区</span></div>`;
  },
  filterAdGeoOptions(){
    const input = document.getElementById('adGeoSearch');
    const list = document.getElementById('adGeoList');
    if(list) list.innerHTML = this.adGeoOptions(input ? input.value : '');
    const all = document.getElementById('adGeoAll');
    if(all) all.checked = !(this.adGeo||[]).length;
  },
  toggleAdGeoAll(on){
    this.adGeo = [];
    document.querySelectorAll('.adGeoChk').forEach(c=>c.checked=false);
    if(!on){ const a=document.getElementById('adGeoAll'); if(a) a.checked=true; }
    this.filterAdGeoOptions();
    this.renderAdGeoChips();
  },
  toggleAdGeo(cc, on){
    if(on){ if(!this.adGeo.includes(cc)) this.adGeo.push(cc); }
    else this.adGeo = this.adGeo.filter(x=>x!==cc);
    const all = document.getElementById('adGeoAll');
    if(all) all.checked = this.adGeo.length===0;
    this.renderAdGeoChips();
  },
  adAudOptions(kw){
    kw = (kw||'').trim().toLowerCase();
    const selected = this.adAud || [];
    const list = this.adAudList().filter(a=>!kw || [a[0],a[1]].some(v=>String(v||'').toLowerCase().includes(kw)));
    return list.map(a=>`<label class="ms-opt"><input type="checkbox" class="adAudChk" value="${a[0]}" ${selected.includes(a[0])?'checked':''} onchange="CampaignApp.toggleAdAud('${a[0]}',this.checked)"> ${a[1]}<span class="cell-sub" style="margin-left:6px">${a[0]}</span></label>`).join('')
      || `<div class="ms-opt"><span class="cell-sub">无匹配人群</span></div>`;
  },
  filterAdAudOptions(){
    const input = document.getElementById('adAudSearch');
    const list = document.getElementById('adAudList');
    if(list) list.innerHTML = this.adAudOptions(input ? input.value : '');
    const all = document.getElementById('adAudAll');
    if(all) all.checked = !(this.adAud||[]).length;
  },
  toggleAdAudAll(on){
    this.adAud = [];
    document.querySelectorAll('.adAudChk').forEach(c=>c.checked=false);
    if(!on){ const a=document.getElementById('adAudAll'); if(a) a.checked=true; }
    this.filterAdAudOptions();
    this.renderAdAudChips();
  },
  toggleAdAud(id, on){
    const selected = new Set(this.adAud || []);
    if(on) selected.add(id); else selected.delete(id);
    this.adAud = [...selected];
    const a=document.getElementById('adAudAll'); if(a) a.checked = this.adAud.length===0;
    this.renderAdAudChips();
  },
  renderAdAudChips(){
    const el = document.getElementById('adAudChips'); if(!el) return;
    const picked = this.adAud || [];
    el.textContent = picked.length===0 ? '全部人群' : picked.map(id=>{ const a=this.adAudList().find(x=>x[0]===id); return a?a[1]:id; }).join('、');
  },
  renderAdGeoChips(){
    const el = document.getElementById('adGeoChips'); if(!el) return;
    const nm = cc => (GEO_LIST.find(g=>g[0]===cc)||[,cc])[1];
    el.textContent = this.adGeo.length ? this.adGeo.map(nm).join('、') : '全部地区';
    this.filterAdGeoOptions();
  },
  pickAdMat(el){
    if(el.dataset.mat==='library'){ this.go('creatives'); return; }
    el.parentNode.querySelectorAll('.radio-pill').forEach(c=>c.classList.remove('sel'));
    el.classList.add('sel'); el.querySelector('input').checked = true;
    this.adMat = el.dataset.mat; this.renderAdMatBody();
  },
  renderAdMatBody(){
    const box = document.getElementById('adMatBody'); if(!box) return;
    const edit=DB.creatives.find(c=>c.id===this.editRejectedId && c.status==='rejected');
    const source = document.getElementById('adMatSource');
    const landingLabel = document.getElementById('adLandingLabel');
    if(this.newAdFmt==='text'){
      if(source) source.style.display = 'none';
      if(landingLabel) landingLabel.innerHTML = '跳转链接<span class="req">*</span>';
      box.innerHTML = `
        <div class="field"><label>标题<span class="req">*</span></label><input class="input" id="adTextTitle" placeholder="请输入广告标题" value="${edit?.headline||''}"></div>
        <div class="field"><label>描述<span class="req">*</span></label><textarea class="input" id="adTextDescription" rows="4" maxlength="300" placeholder="请输入广告描述，最多 300 字">${edit?.description||''}</textarea></div>
        <div class="field"><label>CTA文案<span class="req">*</span></label><input class="input" id="adTextCta" placeholder="如：立即查看" value="${edit?.cta||''}"></div>`;
      return;
    }
    if(source) source.style.display = '';
    if(landingLabel) landingLabel.innerHTML = '落地页 URL<span class="req">*</span>';
    if(this.adMat==='upload'){
      const sizeMap = {pop:'1080×1920、720×1280',push:'192×192（图标）',ipp:'360×240、300×250',native:'1200×628、640×360',video:'1280×720、1920×1080',splash:'1080×1920',inter:'1080×1920、720×1280',reward:'1080×1920（竖）/ 1920×1080（横）'};
      const sizes = sizeMap[this.newAdFmt] || '300×250、728×90、1200×628';
      box.innerHTML = `
        <div class="upload-drop" style="min-height:128px" onclick="CampaignApp.toast('选择文件（演示）')">
          <span class="up-ico">${svg(I.upload)}</span>
          <div><b>${edit?'重新上传素材，或保留当前素材':'点击或拖拽上传素材'}</b><div class="cell-sub">支持 JPG / PNG / GIF / MP4 / HTML5，单文件 ≤ 10 MB</div><div class="cell-sub">推荐尺寸：${sizes}</div>${edit?`<div class="cell-sub" style="margin-top:5px;color:var(--accent-strong)">当前素材：${edit.name} · ${edit.size}</div>`:''}</div>
        </div>`;
    } else {
      const fileIco = {image:I.image, video:I.film, audio:I.music, doc:I.doc};
      box.innerHTML = `<div class="cell-sub" style="margin-bottom:8px">从素材库选择一个素材</div>
        <div class="asset-grid">${DB.assetFiles.map(f=>`
          <div class="asset-cell${this.adLibPick===f.id?' picked':''}" onclick="CampaignApp.pickAdLib('${f.id}')">
            <div class="asset-thumb" style="height:64px">${svg(fileIco[f.type]||I.doc)}</div>
            <div class="asset-meta"><div class="asset-name" title="${f.name}">${f.name}</div><div class="asset-sub">${f.dim} · ${f.size}</div></div>
          </div>`).join('')}</div>`;
    }
  },
  pickAdLib(id){
    this.adLibPick = id; this.renderAdMatBody();
    const f = DB.assetFiles.find(x=>x.id===id);
    if(f) this.toast(`已选择素材 ${f.name}`);
  },
  submitAd(){
    const edit=DB.creatives.find(c=>c.id===this.editRejectedId && c.status==='rejected');
    const fmt = (document.querySelector('#adFmtGrid .choice.sel')||{}).dataset?.fmt || this.newAdFmt || 'pop';
    const bill = (document.querySelector('#adBillType .radio-pill.sel')||{}).dataset?.bill || 'CPM';
    const period = (document.querySelector('#adPeriodType .radio-pill.sel')||{}).dataset?.period || 'always';
    const required = [
      [document.getElementById('adName'),'广告创意名称'],
      [document.getElementById('adCampaign'),'所属广告计划'],
      [document.getElementById('adBid'),'出价']
    ];
    if(period==='range') required.push([document.getElementById('adStart'),'开始日期'],[document.getElementById('adEnd'),'结束日期']);
    required.push(
      [document.getElementById('adDaily'),'日预算'],
      [document.getElementById('adTotal'),'总预算'],
      [document.getElementById('adFcDay'),'展示上限'],
      [document.getElementById('adFcGap'),'展示间隔']
    );
    if(fmt==='text') required.push(
      [document.getElementById('adTextTitle'),'标题'],
      [document.getElementById('adTextDescription'),'描述'],
      [document.getElementById('adTextCta'),'CTA文案']
    );
    required.push([document.getElementById('adLanding'),fmt==='text'?'跳转链接':'落地页 URL']);
    if(!this.validateRequired(required)) return;
    const name = document.getElementById('adName').value.trim();
    const camp = document.getElementById('adCampaign').value;
    const kind = (fmt==='video'||fmt==='reward') ? 'video' : 'image';
    let size = edit?.size || '自适应';
    if(this.adMat==='library' && this.adLibPick) size = (DB.assetFiles.find(x=>x.id===this.adLibPick)||{}).dim || '自适应';
    const formData={
      name, fmt, kind, size, camp,
      headline:(document.getElementById('adTextTitle')?.value||'').trim(),
      description:(document.getElementById('adTextDescription')?.value||'').trim(),
      cta:(document.getElementById('adTextCta')?.value||'').trim(),
      landing:(document.getElementById('adLanding')?.value||'').trim()||'—',
      bill, bid:parseFloat(document.getElementById('adBid').value)||0,
      periodType:period,
      start:period==='range'?document.getElementById('adStart').value:'',
      end:period==='range'?document.getElementById('adEnd').value:'',
      daily:parseFloat(document.getElementById('adDaily').value)||0,
      total:parseFloat(document.getElementById('adTotal').value)||0,
      geo:this.adGeo.length?this.adGeo.slice():['ALL'],
      audience:this.adAud.length?this.adAud.slice():['ALL'],
      os:document.getElementById('adOS')?.value||'全部',
      device:document.getElementById('adDevice')?.value||'全部',
      fcDay:parseInt(document.getElementById('adFcDay').value)||0,
      fcGap:parseInt(document.getElementById('adFcGap').value)||0,
      source:this.adSource, material:this.adMat, assetId:this.adLibPick,
      status:'review', updated:'2026-07-14'
    };
    if(edit){
      Object.assign(edit,formData,{
        reviewRound:(edit.reviewRound||1)+1,
        resubmitted:'2026-07-14'
      });
    } else {
      DB.creatives.unshift({id:'CR-'+(9050+DB.creatives.length),...formData,imps:0,clicks:0,ctr:0,created:'2026-06-23'});
    }
    this.save();
    this.curCamp = camp;
    this.editRejectedId=null;
    this.go('campdetail');
    this.toast(edit?'广告创意已修改并重新提交审核':'广告创意已提交，等待审核');
  },




  /* ============ 新建计划向导 ============ */
  openWizard(){
    this.wizStep=1;
    this.wiz={name:'',fmt:'pop',creatives:[],model:'CPM',bid:1.50,budget:100,inv:['web','app','h5'],appcat:'全部分类',geo:['美国 US'],devices:['移动','桌面'],os:['Android','iOS'],schedule:'all'};
    this.renderWizard();
  },
  WIZ:[{t:'广告格式',fn:'wizFormat'},{t:'广告创意',fn:'wizCreative'},{t:'受众定向',fn:'wizTarget'},{t:'出价预算',fn:'wizBudget'},{t:'确认提交',fn:'wizReview'}],
  renderWizard(){
    const total=this.WIZ.length;
    const stepHtml = this.WIZ.map((s,i)=>{
      const n=i+1, cls = n<this.wizStep?'done':n===this.wizStep?'active':'';
      return `<div class="step ${cls}"><div class="s-num">${n<this.wizStep?svg(I.check):n}</div><div class="s-label">${s.t}</div>${i<total-1?'<div class="s-line"></div>':''}</div>`;
    }).join('');
    this.modal(`
      <div class="modal-head"><div><h3>新建广告计划</h3><p>第 ${this.wizStep} / ${total} 步 · ${this.WIZ[this.wizStep-1].t}</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg('<path d="M18 6 6 18M6 6l12 12"/>')}</button></div>
      <div class="modal-body">
        <div class="steps">${stepHtml}</div>
        <div id="wizBody">${this[this.WIZ[this.wizStep-1].fn]()}</div>
      </div>
      <div class="modal-foot">
        ${this.wizStep>1?`<button class="btn btn-ghost" onclick="CampaignApp.wizNav(-1)">上一步</button>`:`<button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button>`}
        <div class="spacer" style="flex:1"></div>
        ${this.wizStep<total?`<button class="btn btn-primary" onclick="CampaignApp.wizNav(1)">下一步</button>`:`<button class="btn btn-primary" onclick="CampaignApp.submitWizard()">${svg(I.check)}创建计划</button>`}
      </div>`, true);
  },
  wizNav(d){
    if(d>0){
      this.saveWizStep();
      const fn=this.WIZ[this.wizStep-1].fn;
      if(fn==='wizCreative' && this.wiz.creatives.length===0){ this.toast('请至少选择或上传一个创意','info'); return; }
    }
    this.wizStep += d;
    this.renderWizard();
  },
  saveWizStep(){
    const fn=this.WIZ[this.wizStep-1].fn;
    if(fn==='wizFormat'){ const nm=document.getElementById('wName'); if(nm) this.wiz.name=nm.value; }
    if(fn==='wizBudget'){
      const b=document.getElementById('wBid'), bg=document.getElementById('wBudget');
      if(b) this.wiz.bid=parseFloat(b.value)||this.wiz.bid;
      if(bg) this.wiz.budget=parseFloat(bg.value)||this.wiz.budget;
    }
  },

  wizFormat(){
    const fmts=Object.keys(FMT);
    const HINT={pop:'高曝光 · 适合下载转化',push:'低成本 · 高互动',ipp:'原生体验 · 不打扰',native:'融合内容 · 高 CTR',video:'品牌曝光 · 高 eCPM',splash:'App 启动 · 强曝光',inter:'App 插屏 · 高点击',reward:'App 激励 · 高完播',banner:'经典横幅 · 稳定曝光',link:'直链跳转 · 简单高效',mbanner:'移动标准横幅',bbanner:'大图横幅 · 强视觉',rect:'矩形广告 · 信息流兼容',micon:'图标广告 · 小占位',feed:'图片信息流 · 原生融合',splashimg:'开屏图片 · 强曝光',text:'文字广告 · 轻量'};
    return `
      <div class="field"><label>计划名称</label><input class="input" id="wName" value="${this.wiz.name}" placeholder="如：夏季 App 推广 · 美国"></div>
      <div class="field"><label>选择广告格式</label>
        <div class="choice-grid" id="wFmt">
          ${fmts.map(k=>`<label class="choice ${this.wiz.fmt===k?'sel':''}" onclick="CampaignApp.wizPick('fmt','${k}',this,true)"><span class="c-ico" style="color:${FMT[k].color}">${svg(FMT[k].ico)}</span><div class="c-body"><b>${FMT[k].name.split(' ')[0]}</b><small>${HINT[k]||''}</small></div><span class="c-check">${svg(I.check)}</span></label>`).join('')}
        </div>
      </div>`;
  },
  wizPick(key, val, el, single){
    if(single){
      el.parentNode.querySelectorAll('.choice').forEach(c=>c.classList.remove('sel'));
      el.classList.add('sel'); this.wiz[key]=val;
      if(key==='fmt') this.wiz.creatives=[];
    } else {
      el.classList.toggle('sel');
      const arr=this.wiz[key];
      const i=arr.indexOf(val); i>=0?arr.splice(i,1):arr.push(val);
    }
  },

  wizCreative(){
    const matches = DB.creatives.filter(c=>c.fmt===this.wiz.fmt && c.status!=='paused');
    const sel = this.wiz.creatives;
    return `
      <div class="flex between" style="margin-bottom:14px">
        <div><b style="font-size:14px">为「${FMT[this.wiz.fmt].name.split(' ')[0]}」选择创意</b><div class="cell-sub">可多选用于 A/B 测试，已选 <b id="crCount" style="color:var(--accent-strong)">${sel.length}</b> 个</div></div>
        <button class="btn btn-ghost btn-sm" onclick="CampaignApp.wizUpload()">${svg(I.plus)}上传新建</button>
      </div>
      <div class="choice-grid" style="grid-template-columns:1fr 1fr" id="wizCrGrid">
        ${matches.length? matches.map(c=>this.wizCrItem(c)).join('') : `<div class="empty" style="grid-column:1/-1;padding:30px">${svg(I.creative)}<div>该格式下暂无可用创意</div><div class="cell-sub" style="margin-top:4px">点击右上角「上传新建」添加</div></div>`}
      </div>`;
  },
  wizCrItem(c){
    const F=FMT[c.fmt], K=KIND[c.kind]||KIND.image, on=this.wiz.creatives.includes(c.id);
    return `<label class="choice ${on?'sel':''}" data-cr="${c.id}" onclick="CampaignApp.wizPickCr('${c.id}',this)">
      <span class="c-ico" style="color:${F.color};background:${on?'#fff':'var(--surface-2)'}">${svg(K.ico)}</span>
      <div class="c-body"><b>${c.name}</b><small>${K.name} · ${c.size} · CTR ${c.ctr}%</small></div>
      <span class="c-check">${svg(I.check)}</span>
    </label>`;
  },
  wizPickCr(id, el){
    const arr=this.wiz.creatives, i=arr.indexOf(id);
    if(i>=0) arr.splice(i,1); else arr.push(id);
    el.classList.toggle('sel');
    const cnt=document.getElementById('crCount'); if(cnt) cnt.textContent=arr.length;
  },
  wizUpload(){
    // 行内快速上传：模拟生成一个创意并自动选中
    const n=DB.creatives.filter(c=>c.fmt===this.wiz.fmt).length+1;
    const id='CR-'+(9040+DB.creatives.length);
    DB.creatives.unshift({id, name:`${FMT[this.wiz.fmt].name.split(' ')[0]}创意 ${n}`, fmt:this.wiz.fmt, kind:this.wiz.fmt==='video'||this.wiz.fmt==='reward'?'video':'image', size:'自适应', camp:'—', imps:0, clicks:0, ctr:0, status:'review', created:'2026-06-23'});
    this.wiz.creatives.push(id);
    this.save();
    document.getElementById('wizBody').innerHTML = this.wizCreative();
    this.toast('已添加新创意并选中');
  },

  wizTarget(){
    const geos=['美国 US','英国 GB','德国 DE','法国 FR','印度 IN','印尼 ID','巴西 BR','日本 JP'];
    const devs=['移动','桌面','平板'];
    const oss=['Android','iOS','HarmonyOS','Windows','macOS'];
    const tag=(key,val)=>`<button class="choice ${this.wiz[key].includes(val)?'sel':''}" style="padding:9px 13px;display:inline-flex;width:auto" onclick="CampaignApp.wizPick('${key}','${val}',this,false)"><span style="font-weight:600;font-size:13px">${val}</span><span class="c-check" style="width:16px;height:16px;margin-left:8px">${svg(I.check)}</span></button>`;
    const hasApp = this.wiz.inv.includes('app');
    return `
      <div class="field"><label>流量类型（库存来源）</label>
        <div class="choice-grid" style="grid-template-columns:1fr 1fr 1fr">
          ${Object.keys(INV).map(k=>`<label class="choice ${this.wiz.inv.includes(k)?'sel':''}" onclick="CampaignApp.wizToggleInv('${k}')"><span class="c-ico" style="color:${INV[k].color}">${svg(INV[k].ico)}</span><div class="c-body"><b>${INV[k].name}</b><small>${INV[k].label}</small></div><span class="c-check">${svg(I.check)}</span></label>`).join('')}
        </div>
      </div>
      ${hasApp?`<div class="field"><label>App 应用分类（仅 App 流量生效）</label><select class="select" id="wAppCat" onchange="CampaignApp.wiz.appcat=this.value"><option ${this.wiz.appcat==='全部分类'?'selected':''}>全部分类</option><option ${this.wiz.appcat==='游戏'?'selected':''}>游戏</option><option ${this.wiz.appcat==='社交'?'selected':''}>社交</option><option ${this.wiz.appcat==='工具'?'selected':''}>工具</option><option ${this.wiz.appcat==='短视频'?'selected':''}>短视频</option><option ${this.wiz.appcat==='阅读'?'selected':''}>阅读</option></select></div>`:''}
      <div class="divider"></div>
      <div class="field"><label>${svg(I.geo)} 投放地区 (GEO)</label><div class="chips" style="gap:8px">${geos.map(g=>tag('geo',g)).join('')}</div><div class="hint">不选则默认投放全球</div></div>
      <div class="field"><label>${svg(I.device)} 设备类型</label><div class="chips" style="gap:8px">${devs.map(d=>tag('devices',d)).join('')}</div></div>
      <div class="field"><label>操作系统</label><div class="chips" style="gap:8px">${oss.map(o=>tag('os',o)).join('')}</div></div>
      <div class="input-row" style="margin-top:4px">
        <div class="field"><label>连接方式</label><select class="select"><option>全部</option><option>WiFi</option><option>移动网络 3G/4G/5G</option></select></div>
        <div class="field"><label>运营商</label><select class="select"><option>全部</option><option>移动 China Mobile</option><option>Verizon</option><option>Airtel</option></select></div>
      </div>`;
  },
  wizToggleInv(k){
    const arr=this.wiz.inv, i=arr.indexOf(k);
    if(i>=0){ if(arr.length>1) arr.splice(i,1); else { this.toast('至少选择一种流量类型','info'); return; } }
    else arr.push(k);
    document.getElementById('wizBody').innerHTML = this.wizTarget();
  },

  wizBudget(){
    const m=this.wiz.model;
    return `
      <div class="field"><label>计费模式</label>
        <div class="choice-grid" style="grid-template-columns:1fr 1fr 1fr">
          ${['CPM','CPC','SmartCPM'].map(x=>`<label class="choice ${m===x?'sel':''}" style="justify-content:center" onclick="CampaignApp.wizPick('model','${x}',this,true)"><div class="c-body" style="text-align:center"><b>${x}</b><small>${{CPM:'按千次展示',CPC:'按点击',SmartCPM:'智能竞价'}[x]}</small></div></label>`).join('')}
        </div>
      </div>
      <div class="input-row">
        <div class="field"><label>出价 ${this.wiz.model==='CPC'?'(每次点击)':'(每千次展示)'}</label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="wBid" value="${this.wiz.bid}" style="padding-left:24px"></div><div class="hint">该地区建议出价 $1.20 - $2.40</div></div>
        <div class="field"><label>每日预算</label><div class="inline-prefix"><span class="pfx">$</span><input class="input" id="wBudget" value="${this.wiz.budget}" style="padding-left:24px"></div><div class="hint">达到后当日自动暂停</div></div>
      </div>
      <div class="field"><label>投放时段</label>
        <div class="choice-grid" style="grid-template-columns:1fr 1fr">
          <label class="choice ${this.wiz.schedule==='all'?'sel':''}" onclick="CampaignApp.wizPick('schedule','all',this,true)"><div class="c-body"><b>全天投放</b><small>24 小时不间断</small></div><span class="c-check">${svg(I.check)}</span></label>
          <label class="choice ${this.wiz.schedule==='part'?'sel':''}" onclick="CampaignApp.wizPick('schedule','part',this,true)"><div class="c-body"><b>分时段投放</b><small>自定义时段</small></div><span class="c-check">${svg(I.check)}</span></label>
        </div>
      </div>
      <div class="field"><label>频次控制</label><select class="select"><option>每用户 3 次 / 24 小时</option><option>每用户 1 次 / 24 小时</option><option>不限制</option></select></div>`;
  },

  wizReview(){
    const w=this.wiz;
    const est = Math.round(w.budget / (w.model==='CPC'? w.bid : w.bid/1000));
    const row=(k,v)=>`<div class="flex between" style="padding:10px 0;border-bottom:1px solid var(--border)"><span class="muted">${k}</span><b>${v}</b></div>`;
    return `
      <div class="card card-pad" style="background:var(--surface-2);margin-bottom:16px">
        ${row('计划名称', w.name||'未命名计划')}
        ${row('广告格式', FMT[w.fmt].name)}
        ${row('广告创意', w.creatives.length+' 个'+(w.creatives.length>1?'（A/B 测试）':''))}
        ${row('流量类型', w.inv.map(t=>INV[t].name).join(' / ')+(w.inv.includes('app')&&w.appcat!=='全部分类'?'（App: '+w.appcat+'）':''))}
        ${row('投放地区', w.geo.join('、')||'全球')}
        ${row('设备 / 系统', (w.devices.join('/')||'全部')+' · '+(w.os.join('/')||'全部'))}
        ${row('计费模式', w.model+' · $'+w.bid+(w.model==='CPC'?'/点击':'/千次'))}
        ${row('每日预算', '$'+w.budget)}
        <div class="flex between" style="padding:10px 0 0"><span class="muted">投放时段</span><b>${w.schedule==='all'?'全天':'分时段'}</b></div>
      </div>
      <div class="card card-pad" style="background:var(--accent-soft);border-color:transparent">
        <div class="flex between"><span style="color:var(--accent-strong);font-weight:600">预计每日可获得</span><b style="font-size:20px;color:var(--accent-strong)">${w.model==='CPC'?fmtNum(est)+' 点击':fmtK(est)+' 展示'}</b></div>
      </div>`;
  },

  submitWizard(){
    const w=this.wiz;
    const id='C-'+(50330+DB.campaigns.length);
    DB.campaigns.unshift({id, name:w.name||'未命名计划', alias:w.name||'未命名计划', mode:'rtb', placement:(w.inv||[]).join(' / ')||'待选择', period:'长期投放', fmt:w.fmt, model:w.model, bid:w.bid, status:'active', spend:0, imps:0, clicks:0, conv:0, geo:w.geo.map(g=>g.split(' ')[1]?('🏳 '+g.split(' ')[1]):g), inv:w.inv.slice(), creatives:w.creatives.slice(), budget:w.budget});
    // 绑定所选创意到该计划
    w.creatives.forEach(cid=>{ const cr=DB.creatives.find(c=>c.id===cid); if(cr) cr.camp=id; });
    this.save();
    this.closeModal(); this.go('plans'); this.toast(`广告计划已创建（含 ${w.creatives.length} 个创意），等待审核`);
  },

  /* ============ 创意素材（素材库：左树 + 右矩阵）============ */
  
  
  // 渲染左侧树（递归构建层级）
  
  
  
  // 面包屑：从当前节点回溯到根
  
  // 渲染右侧矩阵：子文件夹卡片 + 文件卡片
  
  
  
  
  
  

  /* ---------- 素材管理：新建文件夹 ---------- */
  
  

  /* ---------- 素材管理：上传素材 ---------- */
  
  
  
  

  /* ============ 数据报表 ============ */
  
  
  
  
  
  
  
  
  
  
  

  /* ============ 充值账单 ============ */
  
  
  
  
  
  
  
  
  
  // 生成占位二维码（确定性图案）
  
  
  

  /* ============ 设置 ============ */
  
  
  
  
  
  
  /* ---------- 角色配置 / 账号配置 ---------- */
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  

  /* ---------- 基本信息 / 白标品牌 ---------- */
  
  
  
  
};



// Persist delivery data in the existing store so dashboard/material entry points stay consistent.
const deliveryKeys = ['campaigns','adGroups','creatives','assetFiles','assetTree','auditLogs','uiState'];
const seeds = Object.fromEntries(deliveryKeys.map(k => [k, structuredClone(DB[k])]));
for (const key of deliveryKeys) Object.defineProperty(DB, key, {
  configurable:true, enumerable:true, get:()=>HostDB[key], set:value=>{HostDB[key]=value;}
});
function normalizeDelivery() {
  for (const c of HostDB.campaigns) {
    for (const k of ['spend','imps','clicks','conv','budget','bid']) if(c[k]==null)c[k]=0;
    c.geo ||= ['🌍 全球']; c.inv ||= ['app']; c.fmt ||= 'feed';
  }
}
CampaignApp.load = function() {
  if (!HostDB.campaignModuleVersion) {
    try {
      if (!localStorage.getItem('admarq-before-t1-campaigns'))
        localStorage.setItem('admarq-before-t1-campaigns', JSON.stringify(HostDB));
    } catch(error) { console.warn('Could not retain campaign migration backup',error); }
    for (const key of deliveryKeys) HostDB[key] = structuredClone(seeds[key]);
    HostDB.campaignModuleVersion = 1;
  }

  if (HostDB.campaignModuleVersion < 2) {
    try { if(!localStorage.getItem('admarq-before-rtb-only')) localStorage.setItem('admarq-before-rtb-only',JSON.stringify(HostDB)); } catch(error) { console.warn('Could not retain migration backup',error); }
    const removedPlans=new Set(HostDB.campaigns.filter(c=>c.mode!=='rtb').map(c=>c.id));
    const removedGroups=new Set((HostDB.adGroups||[]).filter(g=>removedPlans.has(g.camp)).map(g=>g.id));
    const removedCreatives=HostDB.creatives.filter(a=>removedPlans.has(a.camp)||removedGroups.has(a.groupId));
    const removedIds=new Set([...removedPlans,...removedGroups,...removedCreatives.map(a=>a.id)]);
    const removedAssets=new Set(removedCreatives.flatMap(a=>[a.assetId,a.pendingVersion?.assetId]).filter(Boolean));
    HostDB.campaigns=HostDB.campaigns.filter(c=>!removedPlans.has(c.id));
    HostDB.adGroups=(HostDB.adGroups||[]).filter(g=>!removedGroups.has(g.id));
    HostDB.creatives=HostDB.creatives.filter(a=>!removedIds.has(a.id));
    const usedAssets=new Set(HostDB.creatives.flatMap(a=>[a.assetId,a.pendingVersion?.assetId]).filter(Boolean));
    HostDB.assetFiles=HostDB.assetFiles.filter(f=>!removedAssets.has(f.id)||usedAssets.has(f.id));
    HostDB.auditLogs=(HostDB.auditLogs||[]).filter(l=>![...removedIds].some(id=>(l.target||'').includes(id)));
    HostDB.uiState=HostDB.uiState||{};HostDB.uiState.planListView='rtb';
    HostDB.campaignModuleVersion=2;
  }

  normalizeDelivery(); this.save();
};
CampaignApp.save = function() { normalizeDelivery(); HostApp.save(); };
CampaignApp.profile = ()=>({advertiserBound:true,advertiserName:HostDB.profile.company||'Admarq 广告主'});
CampaignApp.isDemoMode = ()=>false;
CampaignApp.isAdvertiserBound = ()=>true;
CampaignApp.openDeposit = ()=>HostApp.openDeposit();
const hostGo = HostApp.go.bind(HostApp);
const deliveryPages = new Set(['plans','rtbplans','campdetail','groupdetail','newplan','newgroup','newad','adsources','assetpicker']);
const originalGo = CampaignApp.go;
CampaignApp.go = function(id) {
  if(id==='camps')id='plans';
  if(!deliveryPages.has(id)) {
    if(['newplan','newad','adsources','assetpicker'].includes(this.cur)&&!this.editFlow&&(this.ufWorking||this.ufInitialDirty||this.pendingSourceSubmission||this.assetPickerDraft)) {
      this.requestUfExit(id); return;
    }
    this.stopUfTracking(); this.closeDeliveryMoreMenu(); this.closeModal();
    this.cur=id; this.resumeCampId=null; this.editFlow=null;
    document.body.classList.remove('campaign-module','v21-editing');
    return hostGo(id);
  }
  document.body.classList.add('campaign-module');
  originalGo.call(this,id);
  HostApp.cur=this.cur==='plans'?'camps':this.cur;
  HostApp.curCamp=this.curCamp;
  document.querySelectorAll('.nav-item').forEach(el=>el.classList.toggle('active',el.dataset.id==='camps'));
  if(this.cur==='plans')document.getElementById('topTitle').textContent='广告投放';
};

/* RTB V2.1: explicit edit boundaries and complete product-field paths. */
(()=>{
const A=CampaignApp,$=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wrap=(n,f)=>{const old=A[n];A[n]=function(...args){return f.call(this,old.bind(this),...args)}};
const group=()=>DB.adGroups.find(g=>g.id===A.curGroup), campaign=()=>DB.campaigns.find(c=>c.id===A.curCamp);
const fields=s=>[...s.querySelectorAll('input,select,textarea')];
const snapshot=s=>fields(s).map(e=>({id:e.id,value:e.value,checked:e.checked,otherBidType:e.dataset.otherBidType}));
document.addEventListener('click',event=>{
 for(const picker of document.querySelectorAll('.group-region-picker[open]')){
   if(!picker.contains(event.target))picker.open=false;
 }
});
A.v21Lock=(id,locked)=>{
 const section=$(id);if(!section)return;
 if(locked)section.querySelector('.group-region-picker[open]')?.removeAttribute('open');
 section.classList.toggle('v21-readonly',locked);
 section.querySelectorAll('.paper-block').forEach(block=>block.inert=locked);
 fields(section).forEach(field=>field.disabled=locked);
 if(id==='uf-group')A.syncGroupGoalField('ufGroupGoal');
 if(id==='uf-creative')A.syncLandingMacro();
};
wrap('completeUfLevel',function(old,id,summary){this.v21Editing=null;document.body.classList.remove('v21-editing');document.querySelectorAll('.v21-cancel').forEach(e=>e.remove());old(id,summary);this.v21Lock(id,true);});
wrap('jumpUnified',function(old,id,...rest){if(this.v21Editing&&this.v21Editing!==id){this.toast('请先确认修改或取消编辑','warn');return;}return old(id,...rest)});
wrap('setUfActiveStep',function(old,id){if(this.v21Editing&&id!==this.v21Editing)return;old(id)});
A.editUfLevel=function(id){
 if(this.v21Editing&&this.v21Editing!==id)return this.toast('请先完成当前编辑','warn');
 const s=$(id),listKey=id==='uf-campaign'?'ufCampaignTrafficLists':id==='uf-group'?'ufGroupTrafficLists':'';
 this.v21TrafficListSnapshot=listKey&&$(listKey)?.dataset.tlMounted==='true'&&window.TrafficListScopes?{key:listKey,ids:[...window.TrafficListScopes.readField(listKey)],items:window.TrafficListScopes.readFieldItems(listKey)}:null;
 this.v21Snapshot=snapshot(s);this.v21Radios=[...s.querySelectorAll('.radio-pill')].map(e=>[e,e.classList.contains('sel')]);this.v21Displays=[...s.querySelectorAll('[style]')].map(e=>[e,e.style.cssText]);this.v21Readonly=fields(s).map(e=>[e,e.readOnly]);this.v21Extra=structuredClone(this.v21Selection||{slots:[],regions:[]});this.v21Editing=id;document.body.classList.add('v21-editing');this.v21Lock(id,false);s.classList.remove('completed');s.querySelector('.level-actions')?.insertAdjacentHTML('beforeend','<button class="btn btn-ghost v21-cancel" onclick="CampaignApp.cancelV21Edit()">取消编辑</button>');this.jumpUnified(id);
};
A.cancelV21Edit=function(){
 const id=this.v21Editing;if(!id)return;
 for(const x of this.v21Snapshot||[]){
   const field=$(x.id);if(!field)continue;
   field.value=x.value;field.checked=x.checked;
   if(x.id==='ufBidType'){
     if(x.otherBidType)field.dataset.otherBidType=x.otherBidType;
     else delete field.dataset.otherBidType;
   }
 }
 for(const [e,on] of this.v21Radios||[])e.classList.toggle('sel',on);for(const [e,style] of this.v21Displays||[])e.style.cssText=style;for(const [e,ro] of this.v21Readonly||[])e.readOnly=ro;
 const lists=this.v21TrafficListSnapshot;
 if(lists?.key==='ufCampaignTrafficLists')this.mountUfCampaignTrafficLists(this.ufWorking?.campaign,lists.ids,lists.items);
 if(lists?.key==='ufGroupTrafficLists')this.mountUfGroupTrafficLists(this.ufWorking?.group,lists.ids,lists.items);
 this.v21TrafficListSnapshot=null;window.TrafficListScopes?.refreshFields?.();
 this.v21Selection=this.v21Extra;const s=$(id);s.classList.add('completed');this.v21Lock(id,true);this.v21Editing=null;document.body.classList.remove('v21-editing');s.querySelector('.v21-cancel')?.remove();this.v21SyncSelection();this.updateUfFormat();
};
wrap('readUfCampaign',function(old){const c=old();if(c&&c.duration==='fixed'&&this.ufVal('ufDailyCap')&&(c.dailyCap<=0||c.dailyCap>c.budget)){this.toast('每日上限须大于0且不超过总预算','warn');return null;}return c;});
wrap('saveUfCampaign',function(old){const data=this.readUfCampaign(),g=this.ufWorking?.group;if(!data)return;if(g&&(g.budget>data.budget||(data.dailyCap&&g.dailyCap>data.dailyCap)||g.start<data.start||(data.end&&(!g.end||g.end>data.end))))return this.toast('计划设置与已确认广告组冲突，请取消本次修改并先调整广告组','warn');old();});
wrap('go',function(old,id){if(['newplan','newad','adsources','assetpicker'].includes(this.cur)&&this.editFlow&&!['newplan','newad','adsources','assetpicker'].includes(id)){this.v21Exit=id;this.modal('<div class="modal-head"><h3>放弃未保存的修改？</h3></div><div class="modal-body">离开后本次修改不会保存。</div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">继续编辑</button><button class="btn btn-primary" onclick="CampaignApp.editFlow=null;CampaignApp.ufWorking=null;CampaignApp.ufInitialDirty=false;CampaignApp.closeModal();CampaignApp.go(CampaignApp.v21Exit)">放弃并离开</button></div>');return;}
 if(this.cur==='plans')this.v21List={search:$('unifiedSearch')?.value,status:$('unifiedStatusFilter')?.value,issue:$('unifiedIssueFilter')?.value,schedule:$('unifiedScheduleFilter')?.value,page:this.pages.unifiedPlan};
 
 old(id);if(!['newplan','newad','adsources','assetpicker'].includes(id)){this.v21Editing=null;document.body.classList.remove('v21-editing');}
 if(id==='plans'&&this.v21List){if($('unifiedSearch'))$('unifiedSearch').value=this.v21List.search||'';if($('unifiedStatusFilter'))$('unifiedStatusFilter').value=this.v21List.status||'';if($('unifiedIssueFilter'))$('unifiedIssueFilter').value=this.v21List.issue||'';if($('unifiedScheduleFilter'))$('unifiedScheduleFilter').value=this.v21List.schedule||'';this.pages.unifiedPlan=this.v21List.page||1;this.renderUnifiedPlans();}
 if(['campdetail','groupdetail'].includes(id))this.v21Details();
});
const archived=id=>{const g=DB.adGroups.find(x=>x.id===id),a=DB.creatives.find(x=>x.id===id);const cp=DB.campaigns.find(x=>x.id===(g?.camp||a?.camp||id));return cp?.status==='archived'||g?.status==='archived'||a?.status==='archived'||(a&&DB.adGroups.find(x=>x.id===a.groupId)?.status==='archived');};
for(const n of ['openCampaignEdit','openGroupEdit','startNewGroup','openNewCreativeForGroup','openCreative','openRtbCreativeEdit','confirmGroupStatus','confirmCreativeStatus','confirmDeleteDeliveryObject'])wrap(n,function(old,...args){const id=n==='confirmDeleteDeliveryObject'?args[1]:args[0];if(archived(id))return this.toast('已归档对象及其下级仅供查看','warn');if(['openCreative','openRtbCreativeEdit'].includes(n)){const a=DB.creatives.find(x=>x.id===id);if(a&&(a.status==='review'||a.pendingVersion?.status==='review'))return this.toast('该创意已有待审核内容，请等待审核结果后再修改','warn');}return old(...args);});
A.v21Details=function(){const cp=campaign(),g=group();if(cp?.status==='archived'||(this.cur==='groupdetail'&&g?.status==='archived'))document.querySelectorAll('#content button[onclick]').forEach(b=>{if(/Edit|New|startNew|confirm.*Status|confirmDelete/.test(b.getAttribute('onclick'))){b.disabled=true;b.title='已归档，仅供查看';}});
 if(this.cur==='campdetail'&&true&&!$('v21PlanSummary'))document.querySelector('.plan-setting-grid')?.insertAdjacentHTML('beforeend',`<div id="v21PlanSummary"><dt>周期与预算类型</dt><dd>${cp.duration==='ongoing'?'长期投放 · 每日预算':'固定周期 · 活动总预算'}（USD）</dd></div><div><dt>曝光</dt><dd>${fmtNum(cp.imps||0)}</dd></div><div><dt>点击</dt><dd>${fmtNum(cp.clicks||0)}</dd></div><div><dt>CTR</dt><dd>${cp.imps?((cp.clicks||0)/cp.imps*100).toFixed(2)+'%':'—'}</dd></div>`);
 if(this.cur==='groupdetail'&&g&&!$('v21GroupSummary'))document.querySelector('.page-head')?.insertAdjacentHTML('afterend',`<div class="card card-pad" id="v21GroupSummary"><b>定向与投放范围</b><p>广告形式：${esc(FMT[g.format]?.name||'—')} · 投放节奏：${g.pace==='fast'?'加速投放':g.pace==='even'?'均匀投放':'—'}</p><p>地区：${esc(g.geo==='不限'?'不限':(g.regions||[]).join('、')||(g.geo!=='指定地区'?g.geo:'未同步具体地区'))} · 设备：${esc(g.device||'不限')} · 网络：${esc(g.network||'不限')}</p><p>投放范围：${esc(g.inventory||'全部兼容库存')}</p><div>${(g.slots||[]).map(x=>esc(`${x.app} / ${x.name} / ${x.id} / ${x.dim}`)).join('<br>')||'未指定广告位实例'}</div></div>`);
};
function creativeAuditHint(tone,message,title=''){
 return `<div class="creative-audit-hint ${esc(tone)}">
   <span class="creative-audit-hint-icon" aria-hidden="true">${svg(I.report)}</span>
   <div><b>投放提示</b>${title?`<span class="creative-audit-hint-title"> · ${esc(title)}</span>`:''}<p>${esc(message)}</p></div>
 </div>`;
}
function approvedCreativeDeliveryHint(app,a){
 if(!window.CreativeDeliveryDiagnostics)return '';
 const plan=DB.campaigns.find(row=>row.id===a.camp);
 const group=(DB.adGroups||[]).find(row=>row.camp===a.camp&&(a.groupId?row.id===a.groupId:row.name===a.group));
 const diagnosis=plan&&group&&app.creativeDiagnostic(a,group,plan);
 if(diagnosis){
   const primary=diagnosis.causes[0];
   return creativeAuditHint(diagnosis.tone,`${primary.evidence}${primary.action}`,primary.title);
 }
 const issue=app.creativeDeliveryIssue(a,group,plan);
 const message=issue.key==='ready'?'当前版本具备投放资格，按启停、排期和预算等投放设置执行。':issue.label+'。';
 return creativeAuditHint('gray',message);
}
function creativeApprovalSummary(a,app){
 if(location.pathname.endsWith('/ops.html'))return '';
 const approved=['active','paused','approved'].includes(a.status)||(a.auditStatus==='approved'&&!['draft','review','rejected'].includes(a.status));
 if(!approved)return '';
 // 新版本被驳回时，顶层审核字段可能属于新版本，不能用作当前版本的通过意见。
 const currentAudit=a.auditStatus==='approved'&&a.pendingVersion?.status!=='rejected';
 const opinion=currentAudit&&String(a.auditOpinion||'').trim()||'审核通过，未填写详细意见。';
 const metadata=currentAudit?[a.reviewer?'审核人：'+esc(a.reviewer):'',a.reviewedAt?'审核时间：'+esc(a.reviewedAt):''].filter(Boolean):[];
 return `<section class="notice creative-approval-summary creative-audit-result" aria-label="当前版本审核结果"><div class="creative-audit-result-head"><b>当前版本 V${esc(a.version||1)} · 审核结果</b><span class="badge green">审核通过</span></div><p class="creative-audit-opinion"><span class="cell-sub">审核意见：</span>${esc(opinion)}</p>${metadata.length?`<p class="cell-sub" style="margin:8px 0 0">${metadata.join(' · ')}</p>`:''}${approvedCreativeDeliveryHint(app,a)}</section>`;
}
function creativeRejectionSummary(a,reason,isPending=false){
 const version=isPending?a.pendingVersion.version||'—':a.version||1;
 const label=isPending?'新版本':'当前版本';
 const message=isPending&&a.status!=='rejected'
   ?'新版本无法投放，当前版本仍按原投放设置执行。请修改新版本后重新提交审核。'
   :`${label}无法投放，请按驳回原因修改并重新提交审核。`;
 return `<section class="notice creative-rejection-summary creative-audit-result" aria-label="${label}审核结果">
   <div class="creative-audit-result-head"><b>${label} V${esc(version)} · 审核结果</b><span class="badge red">审核驳回</span></div>
   <p class="creative-audit-opinion"><span class="cell-sub">驳回原因：</span>${esc(reason||'原因尚未同步，请联系商务确认')}</p>
   ${creativeAuditHint('red',message)}
 </section>`;
}
wrap('openCreativePreview',function(old,id){old(id);const a=DB.creatives.find(x=>x.id===id);if(!a)return;const body=document.querySelector('#modalMask .modal-body');body.insertAdjacentHTML('beforeend',`<p class="cell-sub">所属计划ID：${esc(a.camp)} · 广告组ID：${esc(a.groupId||'—')} · 更新时间：${esc(a.updated||a.submittedAt||a.created||'—')}</p>`);
 const pendingRejected=a.pendingVersion?.status==='rejected';
 const currentRejected=a.status==='rejected';
 const currentReason=a.rejectReason||a.reason||a.rejectionReason;
 const pendingReason=pendingRejected&&(a.pendingVersion.rejectReason||a.pendingVersion.reason);
 const approval=creativeApprovalSummary(a,this);
 if(window.CreativeDeliveryDiagnostics){
   const rejection=currentRejected?creativeRejectionSummary(a,currentReason):'';
   const pending=pendingRejected?creativeRejectionSummary(a,pendingReason||(!currentRejected&&currentReason),true):'';
   body.insertAdjacentHTML('afterbegin',approval+rejection+pending);
 }else{
   if(currentRejected||pendingRejected)body.insertAdjacentHTML('afterbegin',`<div class="notice" style="white-space:pre-wrap"><b>${pendingRejected?'新版本 V'+esc(a.pendingVersion.version||'—')+' · 驳回原因':'驳回原因'}</b><p>${esc(pendingReason||currentReason||'原因尚未同步，请联系商务确认')}</p></div>`);
   if(approval)body.insertAdjacentHTML('afterbegin',approval);
 }
 if(a.pendingVersion){const p=a.pendingVersion;body.insertAdjacentHTML('beforeend',`<div class="card card-pad"><h3>${p.status==='rejected'?'修改被驳回':'待审版本'} V${p.version}</h3><p>名称：${esc(p.name)}</p><p>素材：${esc(DB.assetFiles.find(f=>f.id===p.assetId)?.name||'—')}</p>${creativeThumb({...a,assetId:p.assetId})}<p>标题：${esc(p.headline||'—')}</p><p>描述：${esc(p.description||'—')}</p><p>CTA：${esc(p.cta||'—')}</p><p>链接：${esc(p.landing)}</p></div>${this.creativeSourcePreviewHTML(p,'待审版本')}`);}
});
// Inventory is an illustrative catalog, not live SSP inventory.
const sizes=['200×200','1200×628','700×300','720×150','300×250','1080×1920'];
A.v21Catalog=Array.from({length:48},(_,i)=>({id:'DEMO-SLOT-'+(i+1),name:['首页顶部','视频详情','个人中心','首页推荐'][i%4]+'广告位',app:['示例应用A','示例应用B','示例应用C'][Math.floor(i/4)%3],page:['首页','视频页','个人中心'][i%3],area:['顶部','中部','底部'][i%3],position:['主栏','副栏'][i%2],dim:sizes[Math.floor(i/8)%sizes.length]}));
A.v21SyncSelection=function(){const s=this.v21Selection||{slots:[],regions:[]};if(window.DspRegionCatalog)this.setGroupRegions('ufGeo');else if($('v21Regions'))$('v21Regions').value=s.regions.join('、');if($('v21ScopeSummary'))$('v21ScopeSummary').textContent=s.slots.map(x=>`${x.app} / ${x.name} (${x.dim})`).join('；')||'尚未选择广告位';if($('v21Scope'))$('v21Scope').hidden=!['指定 App','指定广告位'].includes(this.ufVal('ufInventory'));if($('v21RegionField'))$('v21RegionField').hidden=this.ufVal('ufGeo')!=='指定地区';};
A.v21OpenSlots=function(){this.v21SlotDraft=structuredClone(this.v21Selection?.slots||[]);this.v21SlotPage=1;const select=(id,label,key)=>`<select class="select" id="${id}" onchange="CampaignApp.v21SlotPage=1;CampaignApp.v21RenderSlots()"><option value="">${label}</option>${[...new Set(this.v21Catalog.map(s=>s[key]))].map(v=>`<option>${v}</option>`).join('')}</select>`;
 this.modal(`<div class="modal-head"><h3>选择广告位实例</h3><div class="spacer"></div><button class="btn" onclick="CampaignApp.closeModal()">关闭</button></div><div class="modal-body"><div class="notice info">${!$('uf-creative')?.classList.contains('stage-hidden')&&document.querySelector('#ufAssets .picked')?'已选素材：仅可选择相同尺寸的广告位。':'先选择广告位，创意步骤将筛选兼容素材。'} 库存为演示样例。</div><div class="v21-filters">${select('slotApp','请选择应用','app')}${select('slotPage','页面','page')}${select('slotArea','区域','area')}${select('slotPosition','槽位','position')}${select('slotSize','尺寸','dim')}<input class="input" id="slotSearch" placeholder="搜索广告位标识 / 广告位中文名" oninput="CampaignApp.v21SlotPage=1;CampaignApp.v21RenderSlots()"></div><div class="v21-dual"><div><h4 id="slotCount">候选广告位</h4><div id="slotCandidates"></div><div class="flex" style="gap:12px;margin-top:12px"><button class="btn" onclick="CampaignApp.v21SlotPage=Math.max(1,CampaignApp.v21SlotPage-1);CampaignApp.v21RenderSlots()">上一页</button><span id="slotPageText"></span><button class="btn" onclick="CampaignApp.v21SlotPage++;CampaignApp.v21RenderSlots()">下一页</button></div></div><div><div class="flex between"><h4 id="slotSelectedCount">已选广告位</h4><button class="btn" onclick="CampaignApp.v21SlotDraft=[];CampaignApp.v21RenderSlots()">清空</button></div><div id="slotSelected"></div></div></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.v21ConfirmSlots()">确认</button></div>`,true);document.querySelector('#modalMask .modal').classList.add('v21-slots');this.v21RenderSlots();};
A.v21RenderSlots=function(){const chosen=$('uf-creative')?.classList.contains('stage-hidden')?null:DB.assetFiles.find(f=>f.id===document.querySelector('#ufAssets .picked')?.dataset.id),q=$('slotSearch').value.trim().toLowerCase();const rows=this.v21Catalog.filter(s=>(!chosen||s.dim===chosen.dim)&&[['slotApp','app'],['slotPage','page'],['slotArea','area'],['slotPosition','position'],['slotSize','dim']].every(([id,k])=>!$(id).value||$(id).value===s[k])&&(!q||(s.id+s.name).toLowerCase().includes(q)));const max=Math.max(1,Math.ceil(rows.length/7));this.v21SlotPage=Math.min(this.v21SlotPage,max);$('slotCount').textContent=`候选广告位 (${rows.length})`;$('slotSelectedCount').textContent=`已选广告位 (${this.v21SlotDraft.length})`;$('slotPageText').textContent=`${this.v21SlotPage} / ${max}`;const row=(s,selected)=>`<div class="v21-slot">${selected?'':`<input type="checkbox" aria-label="选择 ${esc(s.name)} ${s.id}" ${this.v21SlotDraft.some(x=>x.id===s.id)?'checked':''} onchange="CampaignApp.v21ToggleSlot('${s.id}',!this.checked)">`}<div style="flex:1"><b>${esc(s.name)}</b><small>${esc(s.id)}<br>${esc(s.app)} · ${s.dim}</small></div><button class="btn btn-sm ${selected?'btn-ghost':'btn-primary'}" ${!selected&&this.v21SlotDraft.some(x=>x.id===s.id)?'disabled':''} onclick="CampaignApp.v21ToggleSlot('${s.id}',${selected})">${selected?'移除':'添加'}</button></div>`;$('slotCandidates').innerHTML=rows.slice((this.v21SlotPage-1)*7,this.v21SlotPage*7).map(s=>row(s,false)).join('')||'<p>无匹配广告位，请调整筛选条件。</p>';$('slotSelected').innerHTML=this.v21SlotDraft.map(s=>row(s,true)).join('')||'<p>尚未选择</p>';};
A.v21ToggleSlot=function(id,remove){if(remove)this.v21SlotDraft=this.v21SlotDraft.filter(x=>x.id!==id);else if(!this.v21SlotDraft.some(x=>x.id===id)){const s=this.v21Catalog.find(x=>x.id===id);if(this.v21SlotDraft.some(x=>x.dim!==s.dim))return this.toast('同一创意仅支持同尺寸广告位，请选择相同尺寸','warn');this.v21SlotDraft.push(s);}this.v21RenderSlots();};
A.v21ConfirmSlots=function(){if(!this.v21SlotDraft.length)return this.toast('请至少选择一个广告位','warn');this.v21Selection.slots=structuredClone(this.v21SlotDraft);this.closeModal();this.v21SyncSelection();this.updateUfFormat();};
wrap('readUfGroup',function(old,...args){const g=old(...args);if(!g)return null;const cp=args[1]||DB.campaigns.find(c=>c.id===args[0]?.camp)||this.ufWorking?.campaign;if(this.ufVal('ufGroupCap')&&(g.dailyCap<=0||g.dailyCap>g.budget||(cp?.dailyCap&&g.dailyCap>cp.dailyCap))){this.toast('每日上限须大于0，且不超过组预算及计划每日上限','warn');return null;}const s=this.v21Selection||{regions:[],slots:[]};if(!window.DspRegionCatalog){s.regions=($('v21Regions')?.value||'').split(/[、,，\n]/).map(x=>x.trim()).filter(Boolean);if(g.geo==='指定地区'&&!s.regions.length){this.toast('请填写指定国家或地区','warn');return null;}}if(['指定 App','指定广告位'].includes(g.inventory)&&!s.slots.length){this.toast('请选择具体广告位实例','warn');return null;}const current=DB.adGroups.find(x=>x.id===this.editFlow?.id);if(current&&this.editFlow?.type==='group'&&(current.format!==g.format||current.inventory!==g.inventory||JSON.stringify(current.slots||[])!==JSON.stringify(s.slots))){const slots=g.inventory==='全部兼容库存'?[]:s.slots;const conflict=DB.creatives.some(a=>a.groupId===current.id&&[a,a.pendingVersion].filter(Boolean).some(v=>{const f=DB.assetFiles.find(x=>x.id===v.assetId);return f&&!compatible(f,g.format,slots);}));if(conflict){this.toast('现有创意与新广告形式或广告位不兼容，请先处理创意','warn');return null;}}return {...g,regions:g.regions??(g.geo==='指定地区'?s.regions:[]),slots:g.inventory==='全部兼容库存'?[]:s.slots};});
wrap('fillUfGroup',function(old,g){for(const [id,value] of [['ufInventory',g.inventory],['ufGeo',g.geo],['ufDevice',g.device]]){const e=$(id);if(e?.options&&value&&![...e.options].some(o=>o.value===value))e.add(new Option(value,value));}this.v21Selection={regions:structuredClone(g.regions||[]),slots:structuredClone(g.slots||[])};old(g);this.v21SyncSelection();});
A.v21Enhance=function(){if(!$('ufHeadline'))return;this.v21Selection={regions:structuredClone(this.ufWorking?.group?.regions||[]),slots:structuredClone(this.ufWorking?.group?.slots||[])};
 if(!$('v21Scope')&&$('ufInventory'))$('ufInventory').closest('.field').insertAdjacentHTML('beforeend','<div id="v21Scope"><button class="btn" type="button" onclick="CampaignApp.v21OpenSlots()">选择广告位实例</button><p id="v21ScopeSummary"></p></div>');
 if(!window.DspRegionCatalog&&!$('v21Regions')&&$('ufGeo'))$('ufGeo').closest('.field').insertAdjacentHTML('beforeend','<div id="v21RegionField"><input class="input" id="v21Regions" placeholder="填写国家/地区，多个用顿号分隔"><small>演示输入；正式选项以平台地区清单为准</small></div>');
 if($('ufGeo'))$('ufGeo').onchange=()=>this.v21SyncSelection();if($('ufInventory'))$('ufInventory').onchange=()=>{this.v21SyncSelection();if(this.ufVal('ufInventory')!=='全部兼容库存')this.v21OpenSlots();};this.v21SyncSelection();
 for(const [id,max] of [['ufHeadline',100],['ufDescription',200],['ufCta',20],['ufLanding',500]]){const e=$(id);if(!e)continue;e.maxLength=max;const counter=document.createElement('small');counter.className='v21-counter';e.after(counter);const update=()=>counter.textContent=`${e.value.length} / ${max}`;e.addEventListener('input',update);update();}
 const a=DB.creatives.find(x=>x.id===this.editFlow?.id);if(a?.status==='rejected')$('uf-creative').querySelector('.paper-block').insertAdjacentHTML('afterbegin',`<div class="notice">驳回原因：${esc(a.rejectReason||a.reason||'原因尚未同步')}</div>`);
 this.updateUfFormat();
};
wrap('after_newplan',function(old){this.v21Editing=null;document.body.classList.remove('v21-editing');old();this.v21Enhance();});
wrap('after_newad',function(old){old();if($('ufHeadline')){this.v21Selection={regions:structuredClone(group()?.regions||[]),slots:structuredClone(group()?.slots||[])};this.v21SyncSelection();this.updateUfFormat();}});
const compatible=(f,format,slots)=>{if(slots?.length&&!slots.every(s=>s.dim===f.dim))return false;const [w,h]=String(f.dim).split(/[×xX]/).map(Number);if(!w||!h)return false;return format==='micon'?w===h:format==='splashimg'?h>w:format==='bbanner'?w/h>=3:format==='rect'?w/h>=1&&w/h<=1.5:format==='feed'?w/h>1.5&&w/h<3:true;};
A.ufLibraryCompatibleAssets=function(){
 const draft=this.assetPickerDraft,format=this.ufVal('ufFormat')||draft?.format||group()?.format,inventory=this.ufVal('ufInventory')||draft?.inventory||group()?.inventory,slots=inventory==='全部兼容库存'?[]:(draft?.slots||this.v21Selection?.slots);
 return DB.assetFiles.filter(file=>file.type==='image'&&compatible(file,format,slots));
};
A.openUfAssetLibrary=function(){
 if(this.v21Editing)return this.toast('请先确认或取消上级修改','warn');
 if(this.isTextCreative())return this.toast('文字广告无需选择图片素材','info');
 const root=document.querySelector('.unified-create'),current=document.querySelector('#ufAssets .picked')?.dataset.id||'';
 this.assetPickerDraft={returnPage:this.cur,curCamp:this.curCamp,curGroup:this.curGroup,format:this.ufVal('ufFormat')||group()?.format,inventory:this.ufVal('ufInventory')||group()?.inventory,slots:structuredClone(this.v21Selection?.slots||[]),values:Object.fromEntries([...root.querySelectorAll('input[id],select[id],textarea[id]')].map(input=>[input.id,input.value])),landingMacro:$('ufLandingMacro')?.checked===true,selectedAssetId:current,ufWorking:structuredClone(this.ufWorking||{}),trafficListOwnerId:this.trafficListOwnerId,v21Selection:structuredClone(this.v21Selection||{slots:[],regions:[]}),ufInitialDirty:this.ufInitialDirty};
 this.ufLibrarySelection=current;this.assetPickerFolder='';this.assetPickerQuery='';this.go('assetpicker');
};
A.view_assetpicker=function(){
 const selected=DB.assetFiles.find(file=>file.id===this.ufLibrarySelection);
 return `<div class="asset-picker-page asset-picker-library-copy">
    <div class="page-head">
      <div><h1>创意素材</h1><p>创意素材文件夹与资源库 · 共 ${DB.assetFiles.length} 个文件</p></div>
      <div class="asset-picker-head-actions">
        <button class="btn btn-ghost" onclick="CampaignApp.openUfPickerNewFolder()">${svg(I.folder)}新建文件夹</button>
        <button class="btn btn-ghost" onclick="CampaignApp.openUfPickerUpload()">${svg(I.upload)}上传素材</button>
        <button class="btn btn-ghost" onclick="CampaignApp.backFromUfAssetLibrary(false)">← 返回</button>
        <button class="btn btn-primary" id="ufLibraryConfirmTop" onclick="CampaignApp.confirmUfLibraryAsset()" ${this.ufLibrarySelection?'':'disabled'}>${svg(I.check)}确定选择</button>
      </div>
    </div>
    <div class="asset-layout">
      <aside class="card asset-tree"><div class="card-pad" id="ufAssetTree"></div></aside>
      <div class="asset-picker-main-column">
        <section class="card asset-matrix">
          <div class="card-head">
            <div id="ufAssetCrumb" class="asset-crumb"></div><div class="spacer"></div>
            <select class="select" id="ufAssetTypeFilter" style="width:120px;margin-right:8px" onchange="CampaignApp.renderUfAssetLibrary()">
              <option value="">全部类型</option><option value="image">图片</option><option value="video">视频</option>
            </select>
            <input class="input" id="ufLibrarySearch" style="width:230px;min-width:230px" value="${esc(this.assetPickerQuery||'')}" placeholder="搜索文件名 / 文件夹名" oninput="CampaignApp.assetPickerQuery=this.value;CampaignApp.renderUfAssetLibrary()">
            <span class="cell-sub" id="ufLibraryCount" style="margin-left:10px"></span>
          </div>
          <div class="card-pad" id="ufLibraryGrid"></div>
        </section>
        <div class="card asset-picker-actions"><div><b>${selected?'已选择素材':'请选择一个主素材'}</b><p id="ufLibrarySelectionText" class="cell-sub">${selected?`${esc(selected.name)} · ${esc(selected.dim)} · ${esc(selected.size)}`:'点击素材卡片选择，不会改动原创意素材页面'}</p></div><div class="asset-picker-footer-actions"><button class="btn btn-ghost" onclick="CampaignApp.backFromUfAssetLibrary(false)">返回</button><button class="btn btn-primary" id="ufLibraryConfirm" onclick="CampaignApp.confirmUfLibraryAsset()" ${this.ufLibrarySelection?'':'disabled'}>${svg(I.check)}确定选择</button></div></div>
      </div>
    </div>
  </div>`;
};
A.after_assetpicker=function(){this.assetPickerFolder=this.assetPickerFolder||'root';this.assetPickerOpen=this.assetPickerOpen||{root:true};this.renderUfAssetTree();this.renderUfAssetLibrary();};
A.renderUfAssetTree=function(){
 const root=$('ufAssetTree');if(!root)return;
 const build=(parent,depth)=>(DB.assetTree||[]).filter(node=>node.parent===parent).map(node=>{const kids=(DB.assetTree||[]).filter(child=>child.parent===node.id),open=!!this.assetPickerOpen[node.id],active=this.assetPickerFolder===node.id?' active':'',caret=kids.length?`<span class="tree-caret${open?' open':''}" onclick="event.stopPropagation();CampaignApp.toggleUfAssetNode('${esc(node.id)}')">${svg('<polyline points="9 6 15 12 9 18"/>')}</span>`:'<span class="tree-caret empty-caret"></span>',count=DB.assetFiles.filter(file=>file.folder===node.id).length;return `<div class="tree-node${active}" style="padding-left:${depth*14}px" onclick="CampaignApp.selectUfAssetFolder('${esc(node.id)}')">${caret}<span class="tree-ico">${svg(I.folder)}</span><span class="tree-name">${esc(node.name)}</span>${count?`<span class="tree-cnt">${count}</span>`:''}</div>${open?build(node.id,depth+1):''}`;}).join('');
 root.innerHTML=build(null,0);
};
A.toggleUfAssetNode=function(id){this.assetPickerOpen[id]=!this.assetPickerOpen[id];this.renderUfAssetTree();};
A.openUfPickerNewFolder=function(){const options=(DB.assetTree||[]).map(node=>`<option value="${esc(node.id)}"${node.id===(this.assetPickerFolder||'root')?' selected':''}>${esc(node.name)}</option>`).join('');this.modal(`<div class="modal-head"><div><h3>新建文件夹</h3><p>在当前素材目录下创建子文件夹</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="field"><label>文件夹名称<span class="req">*</span></label><input class="input" id="ufPickerFolderName" placeholder="请输入文件夹名称"></div><div class="field"><label>上级文件夹</label><select class="select" id="ufPickerFolderParent">${options}</select></div></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.createUfPickerFolder()">创建</button></div>`,true);};
A.createUfPickerFolder=function(){const name=$('ufPickerFolderName')?.value.trim(),parent=$('ufPickerFolderParent')?.value||'root';if(!name)return this.toast('请输入文件夹名称','warn');const id='folder-'+Date.now();DB.assetTree.push({id,name,parent});this.assetPickerFolder=parent;this.assetPickerOpen[parent]=true;this.save();this.closeModal();this.renderUfAssetTree();this.renderUfAssetLibrary();this.toast(`已创建文件夹「${name}」`);};
A.openUfPickerUpload=function(){this.modal(`<div class="modal-head"><div><h3>上传素材</h3><p>上传后可直接用于当前广告创意</p></div><div class="spacer"></div><button class="icon-btn" onclick="CampaignApp.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="field"><label>素材文件<span class="req">*</span></label><input type="file" id="ufPickerUploadFile" accept="image/png,image/jpeg,image/gif"></div><p class="cell-sub">JPG / PNG / GIF，单文件 ≤ 10 MB；将保存到当前文件夹。</p></div><div class="modal-foot"><button class="btn btn-ghost" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.finishUfPickerUpload()">${svg(I.upload)}上传素材</button></div>`,true);};
A.finishUfPickerUpload=async function(){const file=$('ufPickerUploadFile')?.files?.[0];if(!file)return this.toast('请先选择文件','warn');if(!['image/png','image/jpeg','image/gif'].includes(file.type)||file.size>10*1024*1024)return this.toast('请选择 10 MB 以内的 JPG、PNG 或 GIF','warn');const objectUrl=URL.createObjectURL(file),image=new Image();try{await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=objectUrl;});const item={id:'F-'+Date.now(),folder:this.assetPickerFolder||'root',name:file.name,type:'image',dim:`${image.naturalWidth}×${image.naturalHeight}`,size:Math.ceil(file.size/1024)+' KB',impressions:0,ctr:0,createdAt:new Date().toISOString().slice(0,10)};item.preview=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});DB.assetFiles.push(item);this.save();this.closeModal();this.renderUfAssetTree();this.renderUfAssetLibrary();this.toast('素材已上传');}catch{this.toast('无法读取图片，请更换文件重试','warn');}finally{URL.revokeObjectURL(objectUrl);}};
A.ufAssetCrumb=function(id){const path=[];let current=(DB.assetTree||[]).find(node=>node.id===id);while(current){path.unshift(current);current=(DB.assetTree||[]).find(node=>node.id===current.parent);}return path.map((node,index)=>`<span class="${index===path.length-1?'crumb-cur':'crumb-link'}" onclick="CampaignApp.selectUfAssetFolder('${esc(node.id)}')">${esc(node.name)}</span>`).join('<span class="crumb-sep">/</span>');};
A.renderUfAssetLibrary=function(){
 const grid=$('ufLibraryGrid');if(!grid)return;const current=this.assetPickerFolder||'root',query=(this.assetPickerQuery||'').trim().toLowerCase(),type=$('ufAssetTypeFilter')?.value||'',compatibleIds=new Set(this.ufLibraryCompatibleAssets().map(file=>file.id));
 const subFolders=(DB.assetTree||[]).filter(node=>node.parent===current&&(!query||node.name.toLowerCase().includes(query))),files=DB.assetFiles.filter(file=>file.folder===current&&(!type||file.type===type)&&(!query||`${file.name} ${file.dim} ${file.size}`.toLowerCase().includes(query))),fileIco={image:I.image,video:I.film,audio:I.music,doc:I.doc},fileColor={image:'#1f9d76',video:'#0ea5a3',audio:'#8b5cf6',doc:'#64748b'};
 const folderCards=subFolders.map(folder=>{const count=DB.assetFiles.filter(file=>file.folder===folder.id).length;return `<div class="asset-cell folder" onclick="CampaignApp.selectUfAssetFolder('${esc(folder.id)}')"><div class="asset-thumb folder-thumb">${svg(I.folder)}</div><div class="asset-meta"><div class="asset-name">${esc(folder.name)}</div><div class="asset-sub">${count} 个文件</div></div></div>`;}).join('');
 const fileCards=files.map(file=>{const color=fileColor[file.type]||'#64748b',canUse=compatibleIds.has(file.id),selected=file.id===this.ufLibrarySelection,impressions=file.impressions>=1000?(file.impressions/1000).toFixed(1)+'K':(file.impressions||0);return `<div class="asset-cell asset-file uf-picker-file${selected?' picked':''}${canUse?'':' incompatible'}" data-id="${esc(file.id)}" onclick="CampaignApp.selectUfLibraryAsset('${esc(file.id)}')"><div class="asset-thumb" style="color:${color};background:${color}1a">${file.preview?`<img src="${file.preview}" alt="${esc(file.name)}">`:svg(fileIco[file.type]||I.doc)}${selected?`<span class="uf-picker-check">${svg(I.check)}</span>`:''}</div><div class="asset-meta"><div class="asset-name" title="${esc(file.name)}">${esc(file.name)}</div><div class="asset-sub">${esc(file.id)} · ${esc(file.dim)} · ${esc(file.size)}</div><div class="asset-sub">曝光 ${impressions} · CTR ${file.ctr||0}%</div><div class="asset-sub">${canUse?'可用于当前广告形式':'与当前广告形式或广告位规格不兼容'}</div></div></div>`;}).join('');
 let html='';if(folderCards)html+=`<div class="asset-grid">${folderCards}</div>`;if(folderCards&&fileCards)html+='<div class="asset-divider">素材文件</div>';if(fileCards)html+=`<div class="asset-grid">${fileCards}</div>`;if(!html)html=`<div class="empty">${svg(I.folder)}<div>该文件夹为空</div></div>`;grid.innerHTML=html;
 if($('ufAssetCrumb'))$('ufAssetCrumb').innerHTML=this.ufAssetCrumb(current);if($('ufLibraryCount'))$('ufLibraryCount').textContent=`${subFolders.length} 个文件夹 · ${files.length} 个文件`;
};
A.selectUfAssetFolder=function(id){this.assetPickerFolder=id;this.assetPickerOpen[id]=true;this.renderUfAssetTree();this.renderUfAssetLibrary();};
A.selectUfLibraryAsset=function(id){const file=DB.assetFiles.find(item=>item.id===id);if(!file)return;const compatibleIds=new Set(this.ufLibraryCompatibleAssets().map(item=>item.id));if(!compatibleIds.has(id))return this.toast('该素材与当前广告形式或广告位规格不兼容','warn');this.ufLibrarySelection=id;this.renderUfAssetLibrary();for(const buttonId of ['ufLibraryConfirm','ufLibraryConfirmTop'])if($(buttonId))$(buttonId).disabled=false;const text=$('ufLibrarySelectionText');if(text){text.textContent=`${file.name} · ${file.dim} · ${file.size}`;if(text.previousElementSibling)text.previousElementSibling.textContent='已选择素材';}};
A.restoreUfAssetPickerDraft=function(draft,selectedId){
 this.curCamp=draft.curCamp;this.curGroup=draft.curGroup;this.trafficListOwnerId=draft.trafficListOwnerId;this.ufWorking=structuredClone(draft.ufWorking||this.ufWorking||{});
 if(!this.editFlow&&draft.returnPage==='newplan'&&draft.ufWorking?.campaign&&draft.ufWorking?.group){this.fillUfCampaign(draft.ufWorking.campaign);this.ufWorking=structuredClone(draft.ufWorking);this.completeUfLevel('uf-campaign',`${draft.ufWorking.campaign.name} · ${draft.ufWorking.campaign.period}`);this.unlockUf('uf-group',2);this.fillUfGroup(draft.ufWorking.group);this.completeUfLevel('uf-group',`${draft.ufWorking.group.name} · ${draft.ufWorking.group.bidType} ${fmtMoney(draft.ufWorking.group.bid)}`);this.unlockUf('uf-creative',3);}
 Object.entries(draft.values||{}).forEach(([id,value])=>{if($(id))$(id).value=value;});
 if($('ufLandingMacro'))$('ufLandingMacro').checked=draft.landingMacro===true;
 this.syncLandingMacro();
 this.syncGroupGoalField('ufGroupGoal');
 this.v21Selection=structuredClone(draft.v21Selection||{slots:[],regions:[]});this.v21SyncSelection?.();
 const cells=[...document.querySelectorAll('#ufAssets .asset-cell')];cells.forEach(cell=>cell.classList.toggle('picked',cell.dataset.id===selectedId));this.ufInitialDirty=draft.ufInitialDirty;this.updateUfFormat();this.setUfActiveStep('uf-creative');this.focusUnifiedLevel('uf-creative');
};
A.backFromUfAssetLibrary=function(useSelection){
 const draft=this.assetPickerDraft;if(!draft)return this.go('plans');const selectedId=useSelection?this.ufLibrarySelection:draft.selectedAssetId;if(useSelection&&!selectedId)return this.toast('请先选择一个素材','warn');
 this.go(draft.returnPage);this.restoreUfAssetPickerDraft(draft,selectedId);this.assetPickerDraft=null;this.assetPickerFolder='';this.assetPickerQuery='';if(useSelection){const file=DB.assetFiles.find(item=>item.id===selectedId);this.toast(`已选择主素材「${file?.name||selectedId}」`);}
};
A.confirmUfLibraryAsset=function(){
 this.backFromUfAssetLibrary(true);
};
wrap('updateUfFormat',function(old){old();this.syncCreativeFormatFields();const grid=$('ufAssets');if(!grid)return;const text=this.isTextCreative(),field=grid.closest('.field');if(field){field.hidden=text;field.style.display=text?'none':'';}if(text){grid.querySelectorAll('.picked').forEach(cell=>cell.classList.remove('picked'));$('v21NoAsset')?.remove();$('v21AssetHint')?.remove();const hint=$('ufFormatHint');if(hint)hint.textContent='文字广告无需图片素材，请在广告创意中填写文案和目标链接。';return;}const fmt=this.ufVal('ufFormat')||group()?.format,slots=(this.ufVal('ufInventory')||group()?.inventory)==='全部兼容库存'?[]:this.v21Selection?.slots;for(const cell of grid.querySelectorAll('.asset-cell')){const f=DB.assetFiles.find(x=>x.id===cell.dataset.id),ok=f&&compatible(f,fmt,slots);cell.hidden=!ok;if(!ok)cell.classList.remove('picked');}if(!grid.querySelector('.asset-cell:not([hidden])')){if(!$('v21NoAsset'))grid.insertAdjacentHTML('afterend','<p id="v21NoAsset">暂无兼容素材，请上传符合规格的图片或动图。</p>');}else $('v21NoAsset')?.remove();});
A.v21ValidateCreative=function(){let u;try{u=new URL(this.ufVal('ufLanding'));}catch{}if(!u||!['http:','https:'].includes(u.protocol)||!u.hostname||/\s/.test(this.ufVal('ufLanding'))||this.ufVal('ufLanding').length>500){this.toast('请填写有效的HTTP/HTTPS链接，最多500字','warn');return false;}for(const [id,n] of [['ufHeadline',100],['ufDescription',200],['ufCta',20]])if(this.isTextCreative()&&this.ufVal(id).length>n){this.toast('创意文案超出字数限制','warn');return false;}const a=document.querySelector('#ufAssets .picked');if(!this.isTextCreative()&&(!a||a.hidden)){this.toast('请选择兼容素材','warn');return false;}return true;};
for(const method of ['submitUnified','submitStandaloneUnifiedCreative','saveUnifiedCreativeEdit','saveUnifiedCreativeCopy'])wrap(method,function(old){if(!this.v21ValidateCreative())return;if(this.v21Editing)return this.toast('请先确认或取消上级修改','warn');const cp=campaign();if(cp?.status==='archived')return this.toast('归档计划仅供查看','warn');const cr=DB.creatives.find(x=>x.id===this.editFlow?.id);if(this.editFlow?.type!=='creativeCopy'&&cr&&(cr.status==='review'||cr.pendingVersion?.status==='review'))return this.toast('审核中不可重复修改','warn');const selection=structuredClone(this.v21Selection||{slots:[],regions:[]});const ids=new Set(DB.adGroups.map(x=>x.id));old();const g=DB.adGroups.find(x=>!ids.has(x.id));if(g){g.regions??=g.geo==='指定地区'?selection.regions:[];g.slots=g.inventory==='全部兼容库存'?[]:selection.slots;this.save();}});
// Preserve all fields for standalone group saves; readUfGroup already includes them.
A.openUfUpload=function(){this.modal('<div class="modal-head"><h3>添加素材</h3></div><div class="modal-body"><p>图片或动图，仅选一份；本地演示会读取实际尺寸，不上传服务器。</p><input type="file" id="v21File" accept="image/png,image/jpeg,image/gif"><p>JPG / PNG / GIF；演示上限10MB，正式限制以SSP素材规则为准。</p></div><div class="modal-foot"><button class="btn" onclick="CampaignApp.closeModal()">取消</button><button class="btn btn-primary" onclick="CampaignApp.finishUfUpload()">添加素材</button></div>',true);};
A.finishUfUpload=async function(){const file=$('v21File')?.files?.[0];if(!file)return this.toast('请先选择文件','warn');if(!['image/png','image/jpeg','image/gif'].includes(file.type)||file.size>10*1024*1024)return this.toast('请选择10MB以内的JPG、PNG或GIF','warn');const url=URL.createObjectURL(file),img=new Image();try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});const f={id:'F-'+Date.now(),folder:'native',name:file.name,type:'image',dim:`${img.naturalWidth}×${img.naturalHeight}`,size:Math.ceil(file.size/1024)+' KB',updated:new Date().toISOString().slice(0,10)};if(!compatible(f,this.ufVal('ufFormat')||group()?.format,(this.ufVal('ufInventory')||group()?.inventory)==='全部兼容库存'?[]:this.v21Selection?.slots))return this.toast('素材尺寸与当前广告形式或已选广告位不兼容','warn');f.preview=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});DB.assetFiles.push(f);this.closeModal();$('ufAssets').querySelectorAll('.picked').forEach(x=>x.classList.remove('picked'));$('ufAssets').insertAdjacentHTML('afterbegin',`<div class="asset-cell picked" data-id="${f.id}" onclick="CampaignApp.pickCompatibleAsset(this)"><div class="asset-thumb"><img src="${f.preview}" alt="${esc(f.name)}" style="max-width:100%;height:64px;object-fit:contain"></div><div class="asset-meta">${f.dim} · ${f.size}</div></div>`);this.save();this.updateUfFormat();this.toast('素材已加入本地演示');}catch{this.toast('无法读取图片，请更换文件重试','warn');}finally{URL.revokeObjectURL(url);}};





wrap('validateUfCampaignChildren',function(old,id,c){if(c.dailyCap&&DB.adGroups.some(g=>g.camp===id&&g.dailyCap>c.dailyCap)){this.toast('计划每日上限不能低于已有广告组每日上限','warn');return false;}return old(id,c);});
wrap('fillUfCreative',function(old,a){
 old(a);const v=a.pendingVersion||a;
 for(const [id,k] of [['ufHeadline','headline'],['ufDescription','description'],['ufCta','cta']])this.setUfValue(id,v[k]??a[k]??'');
 this.setUfValue('ufLanding',v.landingBase??v.landing??a.landingBase??a.landing??'');
 if($('ufLandingMacro'))$('ufLandingMacro').checked=(v.landingMacro??a.landingMacro)===true;
 this.syncLandingMacro();
 document.querySelectorAll('#ufAssets .asset-cell').forEach(e=>e.classList.toggle('picked',e.dataset.id===(v.assetId||a.assetId)));
});
wrap('v21Enhance',function(old){old();document.querySelectorAll('#ufAssets .asset-cell').forEach(e=>{const f=DB.assetFiles.find(x=>x.id===e.dataset.id);if(f)e.querySelector('.asset-thumb').innerHTML=creativeThumb({assetId:f.id,fmt:this.ufVal('ufFormat'),name:f.name});});});


window.addEventListener('beforeunload',e=>{if(['newplan','newad','adsources','assetpicker'].includes(A.cur)&&(A.editFlow||A.ufWorking||A.ufInitialDirty||A.pendingSourceSubmission||A.assetPickerDraft)){e.preventDefault();e.returnValue='';}});

A.v21AssetHint=function(){if(!$('ufAssets'))return;if(this.isTextCreative()){$('v21AssetHint')?.remove();return;}let h=$('v21AssetHint');if(!h){$('ufAssets').insertAdjacentHTML('afterend','<p id="v21AssetHint" class="cell-sub"></p>');h=$('v21AssetHint');}const f=DB.assetFiles.find(x=>x.id===document.querySelector('#ufAssets .picked')?.dataset.id);h.textContent=f?`已选素材：${f.dim}；图片或动图二选一。覆盖广告位数：— · 覆盖占比：— · 预估日曝光：—（待SSP返回）`:'请选择兼容素材；图片或动图二选一。';};
wrap('updateUfFormat',function(old){old();this.v21AssetHint();});wrap('pickCompatibleAsset',function(old,...args){old(...args);this.v21AssetHint();});
const css=document.createElement('style');css.textContent='.modal.v21-slots{width:min(1100px,95vw);max-width:1100px}.asset-thumb .creative-thumb{width:100%;height:64px;object-fit:contain}.paper-level.completed.uf-current.v21-readonly .paper-block{display:block}.v21-readonly .paper-block{opacity:.85}.v21-counter{display:block;text-align:right;color:#7c879a}.v21-filters{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:15px 0}.v21-filters input{grid-column:span 3}.v21-dual{display:grid;grid-template-columns:1fr 1fr;gap:24px}.v21-slot{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-bottom:1px solid #e5e7eb;gap:10px;font-size:12px}.v21-slot small{display:block;color:#7c879a}.v21-editing .paper-level:not(.uf-current){display:none!important}.asset-cell[hidden]{display:none!important}';document.head.append(css);
})();

window.CampaignApp = CampaignApp;
window.CampaignDB = DB;
const originalHostLoad = HostApp.load;
HostApp.load = function() { originalHostLoad.call(this); CampaignApp.load(); };
HostApp.go = function(id) {
  const target=id==='camps'?'plans':id;
  if(deliveryPages.has(target)||document.body.classList.contains('campaign-module')) {
    if(['campdetail','newad'].includes(target)&&this.curCamp)CampaignApp.curCamp=this.curCamp;
    return CampaignApp.go(target);
  }
  return hostGo(id);
};
for(const key of ['openPlan','togglePlan','openNewAd','openRejectedEdit','previewCreative']) {
  HostApp[key] = function(...args) {
    if(key==='openNewAd')CampaignApp.curCamp=this.curCamp;
    return CampaignApp[key](...args);
  };
}
// Route creation shortcuts through the imported three-level flow.
HostApp.openWizard = ()=>CampaignApp.beginNewRtb();

// DSP requires identity verification, available balance and a signed access agreement.
if(!window.OpsDelivery){
  const A=CampaignApp;
  A.deliveryIdentityVerified=function(){return HostApp.deliveryAccessState().identity;};
  A.deliveryBalanceAvailable=function(){return HostApp.deliveryAccessState().balance;};
  A.deliveryAgreementSigned=function(){return HostApp.deliveryAccessState().agreement;};
  A.showCreativePrerequisites=function(context='创建广告创意'){HostApp.showDeliveryPrerequisites(context);};
  A.resolveCreativePrerequisite=function(type){
    if(!['identity','balance','agreement'].includes(type))return;
    this.ufWorking=null;this.ufInitialDirty=false;this.ufExitPage=null;this.resumeCampId=null;
    HostApp.resolveDeliveryPrerequisite(type);
  };
  A.showReviewIdentityRequired=function(){
    this.showCreativePrerequisites('提交广告创意审核');
  };
  for(const name of ['saveUfCreative','submitUnified','submitStandaloneUnifiedCreative','submitCreativeV1','submitAd','saveUnifiedCreativeEdit','saveUnifiedCreativeCopy','saveRtbCreativeEdit','submitUnifiedWithSources','wizUpload']){
    const original=A[name];if(!original)continue;
    A[name]=function(...args){
      if(!HostApp.requireDeliveryAccess('提交广告创意审核'))return;
      return original.apply(this,args);
    };
  }
  for(const name of ['openNewCreativeForGroup','openNewAd','submitGroup','saveUfGroup']){
    const original=A[name];if(!original)continue;
    A[name]=function(...args){
      if(!this.editFlow&&!HostApp.requireDeliveryAccess('创建广告创意'))return;
      return original.apply(this,args);
    };
  }
  const afterNewAd=A.after_newad;
  A.after_newad=function(...args){const result=afterNewAd.apply(this,args);if(!this.editFlow&&!this.editRejectedId&&!HostApp.deliveryAccessState().ready)this.showCreativePrerequisites();return result;};
  const unlock=A.unlockUf;
  A.unlockUf=function(target,...args){
    const first=document.getElementById(target)?.classList.contains('stage-hidden');
    if(target==='uf-creative'&&first&&this.cur==='newplan'&&!this.editFlow&&!HostApp.requireDeliveryAccess('创建广告创意'))return;
    const result=unlock.call(this,target,...args);
    return result;
  };
  window.addEventListener('storage',e=>{
    if(e.key==='ht-dsp'&&document.body.classList.contains('campaign-module')&&['plans','campdetail','groupdetail'].includes(A.cur))A.go(A.cur);
  });
}

if(window.OpsDelivery)window.OpsDelivery.install(CampaignApp,HostApp,HostDB,seeds);

})(App, DB);
