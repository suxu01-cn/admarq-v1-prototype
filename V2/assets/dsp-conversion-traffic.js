/* 联调与分析共用的固定流量样例；标识和 IP 均为本地演示数据。 */
(()=>{
'use strict';
const clone=value=>JSON.parse(JSON.stringify(value));
const field=(value,status='provided',reason='',source='bid_request')=>({value,status,reason,source});
const na=reason=>field('','not_applicable',reason);
const samples=[
 {id:'ios-app',label:'iOS App',traffic:{sampleId:'ios-app',demo:true,
  media:{key:'SSP-MOB-001|app|MEDIA-IOS-001',id:'MEDIA-IOS-001',type:'app',name:'城市资讯',bundle:'com.admarq.demo.news.ios',domain:''},
  ssp:{id:'SSP-MOB-001',name:'移动流量 SSP'},placement:{id:'PLACEMENT-IOS-001',name:'首页信息流'},country:'US',
  device:{os:'iOS',osVersion:'18.1',type:'mobile',make:'Apple',model:'iPhone 16',connectionType:'WiFi',carrier:'演示无线网络',
   idfa:field('A1B2C3D4-5E6F-4789-ABCD-0123456789AB'),gaid:na('iOS 流量不适用 GAID。'),oaid:na('iOS 流量不适用 OAID。'),
   ip:field('192.0.2.10'),ua:field('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 AdmarqDemo/1.0')}}},
 {id:'android-app',label:'Android App',traffic:{sampleId:'android-app',demo:true,
  media:{key:'SSP-MOB-001|app|MEDIA-ANDROID-001',id:'MEDIA-ANDROID-001',type:'app',name:'城市资讯',bundle:'com.admarq.demo.news.android',domain:''},
  ssp:{id:'SSP-MOB-001',name:'移动流量 SSP'},placement:{id:'PLACEMENT-ANDROID-001',name:'首页信息流'},country:'BR',
  device:{os:'Android',osVersion:'15',type:'mobile',make:'Xiaomi',model:'Xiaomi 14',connectionType:'5G',carrier:'演示移动网络',
   idfa:na('Android 流量不适用 IDFA。'),gaid:field('38400000-8cf0-11bd-b23e-10b96e40000d'),oaid:field('7d3f4e98-1b25-4c60-9a32-56f780abcdef'),
   ip:field('198.51.100.27'),ua:field('Mozilla/5.0 (Linux; Android 15; Admarq Demo Device) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36')}}},
 {id:'web',label:'Web',traffic:{sampleId:'web',demo:true,
  media:{key:'SSP-WEB-002|web|MEDIA-WEB-001',id:'MEDIA-WEB-001',type:'web',name:'城市资讯网页版',bundle:'',domain:'news.admarq.example'},
  ssp:{id:'SSP-WEB-002',name:'网页流量 SSP'},placement:{id:'PLACEMENT-WEB-001',name:'文章页横幅'},country:'DE',
  device:{os:'Windows',osVersion:'11',type:'desktop',make:'Lenovo',model:'ThinkPad X1 Carbon',connectionType:'WiFi',carrier:'演示宽带网络',
   idfa:na('Web 流量不适用 IDFA。'),gaid:na('Web 流量不适用 GAID。'),oaid:na('Web 流量不适用 OAID。'),
   ip:field('203.0.113.18'),ua:field('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36')}}}
];
function freeze(value){Object.values(value).forEach(item=>{if(item&&typeof item==='object')freeze(item);});return Object.freeze(value);}
samples.forEach(freeze);Object.freeze(samples);
function sample(id){const found=samples.find(item=>item.id===id);return found?clone(found):null;}
function from(record){
 const value=record?.traffic||record?.click?.traffic||(record?.media&&record?.device?record:null);
 return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length?clone(value):null;
}
// 仅为本地日志详情补齐展示样例，不改写原始点击、媒体归属或统计数据。
function demoDevice(record){
 const traffic=from(record),original=traffic?.device||{};
 if(traffic?.demo===false)return {device:clone(original),demo:false,supplemented:false};
 const os=String(original.os||'').toLowerCase();
 const sampleId=traffic?.sampleId||(os.includes('ios')?'ios-app':os.includes('windows')?'web':'android-app');
 const base=sample(sampleId)?.traffic.device||sample('android-app').traffic.device,device=clone(original);
 let supplemented=false;
 for(const key of ['os','osVersion','type','make','model','connectionType','carrier']){
  if(device[key]===undefined||device[key]===null||device[key]===''){device[key]=base[key];supplemented=true;}
 }
 for(const key of ['idfa','gaid','oaid','ip','ua']){
  const current=device[key],missing=!current||current.status==='not_provided'||current.status==='provided'&&!current.value;
  if(missing){device[key]={...clone(base[key]),source:'demo'};supplemented=true;}
 }
 return {device,demo:true,supplemented};
}
function mask(value,kind='generic'){
 const text=String(value??'').trim();if(!text)return '—';
 if(kind==='ip'){
  if(/^\d{1,3}(?:\.\d{1,3}){3}$/.test(text))return text.split('.').slice(0,2).join('.')+'.*.*';
  if(text.includes(':'))return text.split(':').filter(Boolean).slice(0,2).join(':')+':****:****';
 }
 if(kind==='ua')return text.slice(0,text.length>24?24:Math.min(8,Math.max(0,text.length-2)))+'…';
 return text.length>12?text.slice(0,6)+'…'+text.slice(-4):text.length>4?text.slice(0,2)+'…'+text.slice(-2):'••••';
}
function statusLabel(status){return ({provided:'已提供',not_provided:'未提供',not_applicable:'不适用',restricted:'受限'})[status]||'未提供';}
function sourceLabel(source){return ({bid_request:'竞价请求',click:'广告点击',callback:'回传',demo:'模拟演示'})[source]||'来源未提供';}
function formatField(value,kind='generic',options={}){return value?.status==='provided'&&value.value?(options.reveal?String(value.value):mask(value.value,kind)):statusLabel(value?.status);}
window.ConversionTraffic={samples,sample,from,demoDevice,mask,statusLabel,sourceLabel,formatField};
})();
