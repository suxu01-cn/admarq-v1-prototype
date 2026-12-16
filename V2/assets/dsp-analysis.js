/* 应用链路分析报表。字段名和定义由用户提供的表头文件驱动。 */
(()=>{
'use strict';
const S=window.AdmarqReportSchema;if(!S)return;
App.analysisInstalled=true;
const $=id=>document.getElementById(id),F=S.fields,BY=new Map(F.map(f=>[f.id,f]));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HOUR=3600000,DAY=24*HOUR,DEMO_START='2026-12-05',DEMO_END='2026-12-11';
const searchKey=window.DspRegionCatalog?.searchKey||(v=>String(v).toLowerCase().trim());
const shortDate=t=>new Date(t).toISOString().slice(0,10),fmtDate=(t,hour=false)=>new Date(t).toISOString().slice(0,hour?16:10).replace('T',' ');
const LEVELS={campaign:'广告计划',group:'广告组',creative:'广告'},LEVEL_IDS={campaign:'campaignId',group:'groupId',creative:'creativeId'};
const EVENT_NAMES={download:'应用下载',install:'应用安装',activate:'应用启用',register:'应用注册',purchase:'应用内购物',ad_impression:'应用内广告展示',ad_click:'应用内广告点击',add_to_cart:'应用内加入购物车',checkout:'应用内结账',level_complete:'应用内完成关卡',custom:'自定义事件'};
const EVENT_COUNTS={download:'downloads',install:'installs',activate:'activations',register:'registrations',purchase:'purchases',ad_click:'inAppAdClicks',add_to_cart:'addToCarts',checkout:'checkouts',level_complete:'levelsCompleted',custom:'customEvents'};
const EVENT_VALUES={activate:'activationValue',register:'registrationValue',ad_impression:'adImpressionValue',purchase:'purchaseValue',level_complete:'levelValue'};
const ALIASES={app_download:'download',download_app:'download',app_activate:'activate',activation:'activate',app_activation:'activate',launch:'activate',app_launch:'activate',checkout_initiated:'checkout',initiate_checkout:'checkout',complete_level:'level_complete',in_app_ad_click:'ad_click',in_app_ad_impression:'ad_impression'};
const PROFILES={standard:{label:'全部指标',ids:F.map(f=>f.id)},delivery:{label:'投放表现',ids:F.filter(f=>['identity','delivery'].includes(f.group)).map(f=>f.id)},acquisition:{label:'下载表现',ids:F.filter(f=>['reportStart','reportEnd','campaign','group','creative','spend'].includes(f.id)||f.group==='acquisition').map(f=>f.id)}};
const ratio=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&b>0?a/b:null;
const num=(value,field)=>{
 if(!Number.isFinite(value))return '—';
 const digits=['money','decimal','percent'].includes(field.format)?2:0;
 return new Intl.NumberFormat('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(field.format==='percent'?value*100:value)+(field.format==='percent'?'%':'');
};
const options=(items,value)=>items.map(([id,label])=>`<option value="${esc(id)}"${id===value?' selected':''}>${esc(label)}</option>`).join('');
const pick=(id,label,items,value)=>`<label class="report-field"><span>${label}</span><select class="select" id="${id}">${options(items,value)}</select></label>`;
const REPORT_HELP={
 attribution:{label:'归因周期',help:'广告点击后多久内发生的转化，可以归给这次点击。例如选择 7 天，点击后第 8 天发生的购买就不计入。\n\n报告日期（近 7 天、近 14 天）决定查看哪段时间的投放数据；归因周期决定点击后多久内的转化可以计入，两者作用不同。'},
 recordedAttribution:{label:'归因周期',help:'联调记录直接引用已计入的转化结果，不在此重新计算归因。报告日期仅用于选择查看哪段时间的记录。'}
};
const attributionField=s=>`<div class="report-field"><span>归因周期 <button type="button" class="report-info" data-report-help="${isTest(s)?'recordedAttribution':'attribution'}" aria-label="归因周期说明">i</button></span><select class="select" id="reportWindow"${isTest(s)?' disabled':''}>${isTest(s)?'<option value="7d">引用已计入转化</option>':options([['24h','24 小时'],['7d','7 天'],['14d','14 天'],['30d','30 天']],s.attribution)}</select></div>`;
const defaultState=()=>({source:'history',start:DEMO_START,end:DEMO_END,grain:'period',level:'creative',event:'',filters:{},query:'',attribution:'7d',campaign:null,group:null,metricView:'standard',visibleColumns:null,advanced:false,sort:{key:'spend',direction:'descending'}});
App.analysisState=defaultState();App.analysisPage=1;
let last=null,tooltip=null,tooltipTimer=null,tooltipAnchor=null;
const isTest=s=>s.source==='test';
const typeOf=(code,type)=>ALIASES[code]||ALIASES[type]||(Object.hasOwn(EVENT_NAMES,code)?code:Object.hasOwn(EVENT_NAMES,type)?type:type==='custom'?'custom':'');
function demoRows(){
 const data=[],countries=['中国','美国','英国','巴西','印度尼西亚'],ages=['18–24','25–34','35–44','45–54'];
 for(let p=0;p<3;p++)for(let g=0;g<2;g++)for(let c=0;c<2;c++)for(let d=0;d<7;d++)for(let slot=0;slot<3;slot++){
  const seed=p*173+g*79+c*41+d*19+slot*7,country=countries[(p+g+c+d+slot)%countries.length],gender=seed%11===0?'未知':seed%2?'女':'男',age=ages[(p+g+d+slot)%ages.length];
  const impressions=1800+seed%1900,reach=560+seed%420,linkClicks=Math.round(impressions*(.018+(seed%11)/1000)),downloads=Math.max(1,Math.round(linkClicks*.3)),installs=Math.max(1,Math.round(linkClicks*.26)),activations=Math.round(installs*.83),registrations=Math.round(activations*.65),addToCarts=Math.round(registrations*.6),checkouts=Math.round(addToCarts*.72),purchases=Math.round(checkouts*.65);
  const clickAt=Date.parse(DEMO_START+'T00:00:00Z')+d*DAY+(slot*7+1)*HOUR;
  const counts={download:downloads,install:installs,activate:activations,register:registrations,purchase:purchases,ad_impression:activations*3,ad_click:Math.round(activations*.24),add_to_cart:addToCarts,checkout:checkouts,level_complete:Math.round(activations*.4),custom:1+seed%4};
  const values={activate:50,register:300,purchase:(26+seed%58)*100,ad_impression:2,level_complete:100};
  const delays={download:.5,install:1,activate:3,register:8,purchase:32+(seed%3)*24,ad_impression:6,ad_click:7,add_to_cart:12,checkout:20,level_complete:9,custom:2};
  const callbacks=Object.entries(counts).filter(([,count])=>count>0).map(([code,count])=>({code,type:code,count,at:clickAt+delays[code]*HOUR,valueCents:values[code]===undefined?null:count*values[code],currency:'CNY'}));
  data.push({clickAt,campaign:['城市生活 · 应用拉新','星河游戏 · 新客注册','轻享商城 · 购物增长'][p],campaignId:'C-'+(61001+p),group:g?'高意向用户':'新客探索',groupId:'G-'+(8201+p*2+g),creative:c?'图片信息流 · 场景体验':'信息流 · 核心卖点',creativeId:'CR-'+(9301+p*4+g*2+c),ad:'图片',gender,age,country,url:'https://app.admarq.example/'+['life','game','shop'][p]+'?creative='+c,source:['移动流量 SSP','应用流量 SSP','网页流量 SSP'][slot],media:['城市资讯','轻游戏','生活助手'][slot],placement:['首页信息流','关卡结束页','文章页横幅'][slot],os:['Android','iOS','HarmonyOS','macOS','Windows','其它'][seed%6],impressions,linkClicks,allClicks:linkClicks,spendCents:Math.round(impressions*(1.1+p*.4+c*.3)),audienceIds:Array.from({length:reach},(_,n)=>country+'|'+gender+'|'+age+'|'+((n+(c+d)*97)%1800)),goal:['download','register','purchase'][p],callbacks});
 }
 return data;
}
const HISTORY=demoRows();
function conversionState(){
 try{const data=window.ConversionTracking?.simulationHooks?.state(),id=App.advertiserAccessState?.().current?.id;return data&&(!id||id===data.owner)?data:null;}catch{return null;}
}
function localRows(){
 const s=conversionState();if(!s)return [];
 const events=new Map();for(const event of [...(s.deletedEvents||[]),...(s.events||[])])for(const code of [event.code,event.alias].filter(Boolean))events.set(code,event);
 const callbacks=new Map(),seenConversions=new Set();
 for(const row of s.conversions||[]){
  if(row.owner&&row.owner!==s.owner)continue;
  const key=(row.conversionId||row.id)+'|'+row.event;if(seenConversions.has(key))continue;seenConversions.add(key);
  const list=callbacks.get(row.clickId)||[],currency=String(row.currency||row.priceCurrency||s.config?.currency||'').toUpperCase();
  list.push({code:row.event,type:events.get(row.event)?.type||row.event,count:1,at:row.eventAt??row.receivedAt,currency,valueCents:typeof row.price==='number'&&currency==='CNY'?Math.round(row.price*100):null});callbacks.set(row.clickId,list);
 }
 const seenClicks=new Set(),rows=[];
 for(const click of s.clicks||[]){
  const id=click.id||click.token;if(!id||seenClicks.has(id)||!Number.isFinite(click.at)||click.owner&&click.owner!==s.owner)continue;seenClicks.add(id);
  const traffic=window.ConversionTraffic?.from(click)||{},media=traffic.media||{},device=traffic.device||{};
  let country=traffic.country||'未提供';try{if(/^[A-Z]{2}$/.test(country))country=window.DspRegionCatalog.countryNames.of(country);}catch{}
  rows.push({clickAt:click.at,campaign:'未绑定广告计划',campaignId:'',group:'未绑定广告组',groupId:'',creative:'联调点击',creativeId:id,ad:'未记录',gender:traffic.gender||'未提供',age:traffic.age||'未提供',country,url:click.targetUrl||click.landingUrl||'未提供',source:traffic.ssp?.name||click.source||'未提供',media:media.key||click.app||'未提供',mediaName:media.name||click.app||'未提供',placement:traffic.placement?.name||'未提供',os:device.os||'未提供',impressions:null,allClicks:null,linkClicks:1,spendCents:null,audienceIds:null,goal:'',callbacks:callbacks.get(id)||callbacks.get(click.token)||[]});
 }
 return rows;
}
const sourceRows=s=>isTest(s)?localRows():HISTORY;
function sourceDates(source){const dates=sourceRows({source}).map(row=>shortDate(row.clickAt)).sort();return {start:dates[0]||DEMO_START,end:dates.at(-1)||DEMO_END};}
function eventChoices(){const labels={...EVENT_NAMES};for(const e of window.ConversionTracking?.listEvents?.()||[])if(e.enabled)labels[e.code]=e.name;return Object.entries(labels);}
function reportEventPicker(s){
 const choices=[['','按投放目标'],...eventChoices()],label=choices.find(([code])=>code===s.event)?.[1]||'按投放目标';
 return `<div class="report-field"><span id="reportEventLabel">成效口径</span><input type="hidden" id="analysisEvent" value="${esc(s.event)}"><details class="report-multi report-event-picker" id="reportEventPicker" ontoggle="App.toggleReportEventPicker(this)"><summary role="combobox" aria-labelledby="reportEventLabel reportEventSelected" aria-haspopup="listbox" aria-controls="reportEventOptions" aria-expanded="false"><span id="reportEventSelected">${esc(label)}</span><span class="report-chevron" aria-hidden="true"></span></summary><div class="report-multi-panel"><input type="search" class="input" id="reportEventSearch" aria-label="搜索成效口径" placeholder="搜索事件名称或代码" autocomplete="off" oninput="event.stopPropagation();App.searchReportEvents(this.value)" onkeydown="App.reportEventKeydown(event)"><div class="report-event-options" id="reportEventOptions" role="listbox" aria-label="成效口径" onkeydown="App.reportEventKeydown(event)">${choices.map(([code,name])=>`<button type="button" role="option" data-event-value="${esc(code)}" data-search="${esc(searchKey(name+' '+code))}" aria-selected="${code===s.event}" onclick="App.selectReportEvent(this)"><span>${esc(name)}</span><span class="report-event-check" aria-hidden="true">✓</span></button>`).join('')}</div><p class="report-multi-empty" id="reportEventEmpty" hidden>没有匹配的成效口径</p></div></details></div>`;
}
const facetKeys=['country','media','placement'];
function facetOptions(key,s){
 if(key==='country')return window.DspRegionCatalog.options.map(o=>({value:o.name,label:o.name,search:o.search}));
 const values=new Map();for(const row of sourceRows(s))values.set(row[key],key==='media'?(row.mediaName||row.media):row[key]);
 return [...values].map(([value,label])=>({value,label,search:searchKey(value+' '+label)})).sort((a,b)=>a.label.localeCompare(b.label,'zh-CN'));
}
function multiFacet(key,label,s){
 const selected=s.filters[key]||[],opts=facetOptions(key,s),summary=selected.length?`已选 ${selected.length} 项`:'全部';
 return `<div class="report-field"><span>${label}</span><details class="report-multi" data-facet="${key}"><summary><span id="reportFacetSummary-${key}">${summary}</span><span class="report-chevron" aria-hidden="true"></span></summary><div class="report-multi-panel"><input type="search" class="input" aria-label="搜索${label}" placeholder="搜索${label}" oninput="App.searchReportFacet('${key}',this.value)"><div class="report-multi-actions"><button type="button" onclick="App.selectReportFacet('${key}',true)">选择搜索结果</button><button type="button" onclick="App.selectReportFacet('${key}',false)">清空</button></div><div class="report-multi-options">${opts.map(o=>`<label data-search="${esc(o.search)}"><input type="checkbox" value="${esc(o.value)}"${selected.includes(o.value)?' checked':''} onchange="App.updateReportFacet('${key}')"><span>${esc(o.label)}</span></label>`).join('')}</div><p class="report-multi-empty" hidden>没有匹配结果</p></div></details></div>`;
}
function emptyAggregate(){
 return {spendCents:0,spendKnown:true,impressions:0,allClicks:0,linkClicks:0,audienceIds:new Set(),reachKnown:true,eventCounts:new Map(),typeCounts:new Map(),outcomes:new Set(),matchedResults:0,ads:new Set(),names:Object.fromEntries(['campaign','group','creative','campaignId','groupId','creativeId','ad','gender','age','country','url'].map(k=>[k,new Set()])),...Object.fromEntries([...Object.values(EVENT_COUNTS),...Object.values(EVENT_VALUES)].map(k=>[k,0]))};
}
function addAggregate(total,row,s){
 total.spendKnown&&=Number.isFinite(row.spendCents);if(Number.isFinite(row.spendCents))total.spendCents+=row.spendCents;
 for(const key of ['impressions','allClicks','linkClicks'])total[key]=total[key]===null||row[key]===null?null:total[key]+row[key];
 if(!Array.isArray(row.audienceIds))total.reachKnown=false;else for(const uid of row.audienceIds)total.audienceIds.add(uid);
 for(const [key,set] of Object.entries(total.names))if(row[key])set.add(row[key]);
 if(row.creativeId)total.ads.add(row.creativeId+' · '+row.ad);
 if(s.event||row.goal)total.outcomes.add(s.event?'event:'+s.event:'type:'+row.goal);
 const windowHours={ '24h':24,'7d':168,'14d':336,'30d':720 }[s.attribution]||168;
 for(const event of row.callbacks){
  const lag=event.at-row.clickAt;if(!isTest(s)&&(lag<0||lag>windowHours*HOUR||event.at>Date.parse(DEMO_END+'T23:59:59Z')))continue;
  const count=Math.max(0,Math.trunc(event.count||0));
  total.eventCounts.set(event.code,(total.eventCounts.get(event.code)||0)+count);
  const type=typeOf(event.code,event.type);if(type)total.typeCounts.set(type,(total.typeCounts.get(type)||0)+count);
  if(s.event?event.code===s.event:type===row.goal)total.matchedResults+=count;
  const countField=EVENT_COUNTS[type],valueField=EVENT_VALUES[type];
  if(countField)total[countField]+=count;
  if(valueField&&count>0){if(event.currency!=='CNY'||!Number.isFinite(event.valueCents))total[valueField]=null;else if(total[valueField]!==null)total[valueField]+=event.valueCents;}
 }
 return total;
}
function single(set,fallback='全部'){return set.size===1?[...set][0]:set.size?fallback:'—';}
function finish(total,reportStart,reportEnd){
 const spend=total.spendKnown?total.spendCents/100:null,reach=total.reachKnown?total.audienceIds.size:null,outcome=total.outcomes.size===1?[...total.outcomes][0]:null;
 const labels=Object.fromEntries(eventChoices()),outcomeCode=outcome?.slice(outcome.indexOf(':')+1),results=total.outcomes.size?total.matchedResults:null;
 const row={reportStart,reportEnd,spend,impressions:total.impressions,reach,linkClicks:total.linkClicks,resultType:outcome?(labels[outcomeCode]||outcomeCode):total.outcomes.size?'多种成效':'未提供',results,costPerResult:ratio(spend,results),frequency:ratio(total.impressions,reach),costPerLinkClick:ratio(spend,total.linkClicks),allCtr:ratio(total.linkClicks,total.impressions),cpm:ratio(spend===null?null:spend*1000,total.impressions),...Object.fromEntries(Object.values(EVENT_COUNTS).map(k=>[k,total[k]])),...Object.fromEntries(Object.values(EVENT_VALUES).map(k=>[k,total[k]===null?null:total[k]/100]))};
 for(const [key,set] of Object.entries(total.names))row[key]=single(set,['campaignId','groupId','creativeId'].includes(key)?'':key==='url'?'多个网址':key==='country'?'多个国家':key==='group'?'多个广告组':key==='creative'?'多个广告':'全部');
 // 保留汇总记录覆盖的完整字段值，导出时不使用页面中的多值摘要。
 row.exportValues=Object.fromEntries(Object.entries(total.names).map(([key,values])=>[key,[...values]]));
 row.exportValues.ad=[...total.ads];
 row.exportValues.resultType=[...new Set([...total.outcomes].map(value=>{const code=value.slice(value.indexOf(':')+1);return labels[code]||code;}))];
 row.costPerDownload=ratio(spend,row.downloads);row.downloadCvr=ratio(row.downloads,total.linkClicks);row.costPerActivation=ratio(spend,row.activations);row.costPerRegistration=ratio(spend,row.registrations);row.costPerInAppAdClick=ratio(spend,row.inAppAdClicks);
 return row;
}
function query(s){
 const groups=new Map(),total=emptyAggregate(),needle=searchKey(s.query||''),filters=s.filters||{},selected=[];
 for(const row of sourceRows(s)){
  const date=shortDate(row.clickAt);if(date<s.start||date>s.end||s.campaign&&row.campaignId!==s.campaign.id||s.group&&row.groupId!==s.group.id)continue;
  if(Object.entries(filters).some(([key,value])=>Array.isArray(value)?value.length&&!value.includes(row[key]):value&&row[key]!==value))continue;
  if(needle&&!['campaign','campaignId','group','groupId','creative','creativeId','country','url','media','mediaName','placement'].some(key=>searchKey(String(row[key]||'')).includes(needle)))continue;
  selected.push(row);addAggregate(total,row,s);
  const grain=s.grain==='period'?'period':s.grain==='day'?date:fmtDate(row.clickAt,true).slice(0,13);
  const entity=s.level==='campaign'?row.campaignId:s.level==='group'?row.groupId:row.creativeId;
  const groupKey=JSON.stringify([grain,entity,s.event||row.goal]);
  if(!groups.has(groupKey))groups.set(groupKey,{total:emptyAggregate(),grain});addAggregate(groups.get(groupKey).total,row,s);
 }
 let data=[...groups.values()].map(({total,grain})=>{
  const start=s.grain==='period'?s.start:s.grain==='day'?grain:grain+':00';
  const end=s.grain==='period'?s.end:s.grain==='day'?grain:fmtDate(Date.parse(grain.replace(' ','T')+':00:00Z')+HOUR,true);
  return finish(total,start,end);
 });
 const sort=s.sort||{key:'spend',direction:'descending'},direction=sort.direction==='ascending'?1:-1;
 data.sort((a,b)=>{
  const left=a[sort.key],right=b[sort.key];if(left===null||right===null||left===undefined||right===undefined){if(left!==right)return left==null?1:-1;}
  else{const delta=typeof left==='number'?left-right:String(left).localeCompare(String(right),'zh-CN');if(delta)return delta*direction;}
  return a.creative.localeCompare(b.creative,'zh-CN')||a.reportStart.localeCompare(b.reportStart);
 });
 return {data,total:finish(total,s.start,s.end),selectedCount:selected.length};
}
const columnWidth=f=>Math.max(f.width,Math.ceil([...f.label].reduce((sum,ch)=>sum+(/[^\x00-\xff]/.test(ch)?12:7),0)+76));
function currentFields(s){const ids=s.metricView==='custom'?s.visibleColumns:PROFILES[s.metricView]?.ids||PROFILES.standard.ids;return F.filter(f=>ids?.includes(f.id));}
const unitLabel=label=>esc(label).replace(/\s*(\(CNY\))$/, ' <small class="report-unit">$1</small>');
function sourceNote(s){return isTest(s)?'联调记录仅统计已记录的点击和已计入事件。未采集的曝光、花费及相关费用显示「—」。':'演示数据 · 费用与比率按当前查询范围重新计算；无有效分母时显示「—」。';}
App.view_analysis=function(){
 const s=this.analysisState;
 return `<div class="report-page"><header class="report-page-head"><div><div class="report-eyebrow">数据分析</div><h1>分析报表</h1><p>查看广告计划、广告组及广告的花费、曝光、点击和转化表现。</p></div></header>
 <form class="card report-query" id="reportQueryForm" onsubmit="event.preventDefault();App.filterAnalysis()" oninput="App.updateAnalysisDraft()" onchange="App.updateAnalysisDraft()"><div class="report-query-main"><div class="report-field report-dates"><span>报告日期 <small>UTC</small></span><div><input class="input" type="date" id="analysisStart" value="${esc(s.start)}" aria-label="报告开始日期"><span>至</span><input class="input" type="date" id="analysisEnd" value="${esc(s.end)}" aria-label="报告结束日期"></div></div>${pick('analysisGrain','时间粒度',[['period','汇总周期'],['day','按天'],['hour','按小时']],s.grain)}${reportEventPicker(s)}<label class="report-field report-search"><span>搜索广告</span><input class="input" id="analysisQuery" type="search" value="${esc(s.query)}" placeholder="广告计划、广告组、广告名称 / ID"></label></div>
 <div class="report-query-bottom"><div class="report-quick-dates"><button type="button" onclick="App.setReportRange(7)">近 7 天</button><button type="button" onclick="App.setReportRange(14)">近 14 天</button><button type="button" onclick="App.setReportRange(0)">全部日期</button><span></span><button type="button" class="report-more" id="reportAdvancedButton" aria-expanded="${s.advanced}" onclick="App.toggleReportAdvanced()">更多筛选${svg('<path d="m6 9 6 6 6-6"/>')}</button></div><div class="report-query-actions"><span id="analysisQueryStatus" role="status"></span><button type="button" class="btn btn-ghost" onclick="App.resetAnalysis()">重置</button><button type="submit" class="btn btn-primary">查询</button></div></div>
 <div class="report-advanced" id="reportAdvanced"${s.advanced?'':' hidden'}><div class="report-filter-grid">${multiFacet('country','国家',s)}${pick('reportGender','性别',[['','全部'],['男','男'],['女','女'],['未知','未知'],['未提供','未提供']],s.filters.gender||'')}${pick('reportAge','年龄',[['','全部'],...['18–24','25–34','35–44','45–54','未提供'].map(v=>[v,v])],s.filters.age||'')}${pick('reportOs','操作系统',[['','全部'],...['Android','iOS','HarmonyOS','Windows','macOS','其它','未提供'].map(v=>[v,v])],s.filters.os||'')}${multiFacet('media','App / 网站',s)}${multiFacet('placement','广告位',s)}${attributionField(s)}</div></div></form>
 <section class="card report-results"><header class="report-results-head"><div><h2>投放数据明细 <span id="reportRowCount"></span></h2><div class="report-scope" id="reportScope"></div></div><div class="report-levels" role="group" aria-label="报告层级">${Object.entries(LEVELS).map(([id,label])=>`<button type="button" data-level="${id}" onclick="App.setReportLevel('${id}')" aria-pressed="${s.level===id}">${label}</button>`).join('')}</div></header>
 <div class="report-result-toolbar"><div class="report-profiles" role="group" aria-label="字段视图">${Object.entries(PROFILES).map(([id,p])=>`<button type="button" data-profile="${id}" onclick="App.setAnalysisMetricView('${id}')" aria-pressed="${s.metricView===id}">${p.label}</button>`).join('')}</div><div class="report-table-actions"><button type="button" class="btn btn-ghost btn-sm report-columns-button" onclick="App.editReportColumns()">${svg(I.cog)}自定义字段<span id="reportCustomCount"></span></button><details class="report-export"><summary class="btn btn-ghost btn-sm" aria-label="导出当前查询的全部明细">${svg(I.download)}导出表格</summary><div><p>当前筛选结果 · 全部页 · 当前字段</p><button type="button" onclick="App.exportAnalysis('xlsx')">Excel（.xlsx）</button><button type="button" onclick="App.exportAnalysis('csv')">CSV（.csv）</button></div></details></div></div>
 <div class="report-table-scroll" id="reportTableScroll" tabindex="0" role="region" aria-label="广告投放报表，可横向滚动"><table class="report-table" id="analysisTable"><colgroup id="analysisColumns"></colgroup><thead id="analysisHeader"></thead><tbody id="analysisBody"></tbody><tfoot id="analysisTotal"></tfoot></table></div><div class="report-empty" id="analysisEmpty" hidden>${svg(I.report)}<h3>暂无符合条件的数据</h3><p>请调整报告日期、搜索内容或筛选条件。</p><button type="button" class="btn btn-ghost" onclick="App.resetAnalysis()">重置筛选</button></div>
 <footer class="report-footer"><div><span id="analysisCount"></span><p id="analysisDataNote">${sourceNote(s)}</p></div><div class="report-pagination"><button class="btn btn-ghost btn-sm" id="reportPrevious" onclick="App.changeAnalysisPage(-1)" aria-label="上一页">‹</button><span id="analysisPages"></span><button class="btn btn-ghost btn-sm" id="reportNext" onclick="App.changeAnalysisPage(1)" aria-label="下一页">›</button></div></footer></section></div>`;
};
function headerCell(field,sticky,s){
 const sort=s.sort||{},direction=sort.key===field.id?sort.direction:'none';
 return `<th scope="col" data-field="${field.id}" data-label="${esc(field.label)}"${field.numeric||field.id===sticky?` class="${field.numeric?'report-num ':''}${field.id===sticky?'report-sticky':''}"`:''}${direction!=='none'?` aria-sort="${direction}"`:''}><div class="report-column-title">${field.id==='ad'?`<span>${unitLabel(field.label)}</span>`:`<button type="button" class="report-sort" data-sort="${field.id}" data-direction="${direction}">${unitLabel(field.label)}<svg viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path class="report-up" d="m3 6 3-3 3 3"/><path class="report-down" d="m3 10 3 3 3-3"/></svg></button>`}<button type="button" class="report-info" data-report-info="${field.id}" aria-label="${esc(field.label)}：字段说明">i</button></div></th>`;
}
function safeUrl(value){try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)?url.href:'';}catch{return '';}}
function cell(field,row,index,s,total=false){
 if(field.numeric)return `<span${row[field.id]===null?' class="report-missing"':''}>${num(row[field.id],field)}</span>`;
 if(total&&field.id===s.level)return '查询合计';
 if(Object.hasOwn(LEVELS,field.id)){
  const id=row[LEVEL_IDS[field.id]];
  return `${!total&&id?`<button type="button" class="report-entity-link" data-report-entity="${field.id}" data-report-id="${esc(id)}" data-report-name="${esc(row[field.id])}">${esc(row[field.id])}</button>`:esc(total?'—':row[field.id])}${!total&&id?`<small class="report-entity-id">${esc(id)}</small>`:''}`;
 }
 if(field.id==='ad')return !total&&row.creativeId&&row.ad!=='全部'&&row.ad!=='未记录'?`<button type="button" class="report-preview-link" data-report-preview="${index}">${svg(row.ad==='视频'?I.video:I.creative)}<span>${esc(row.ad)}</span></button>`:'<span class="report-muted">—</span>';
 if(field.id==='url')return !total&&safeUrl(row.url)?`<a class="report-url" href="${esc(safeUrl(row.url))}" target="_blank" rel="noopener noreferrer" title="${esc(row.url)}">${esc(row.url)}</a>`:esc(total?'—':row.url);
 return esc(total&&!['reportStart','reportEnd','resultType'].includes(field.id)?'—':row[field.id]);
}
function hideTip(){clearTimeout(tooltipTimer);tooltip?.remove();tooltip=null;tooltipAnchor=null;document.querySelectorAll('[aria-describedby="reportFieldTip"]').forEach(el=>el.removeAttribute('aria-describedby'));}
function showTip(button){
 hideTip();const field=REPORT_HELP[button.dataset.reportHelp]||BY.get(button.dataset.reportInfo);if(!field)return;tooltipAnchor=button;
 tooltip=document.createElement('div');tooltip.className='report-tooltip';tooltip.id='reportFieldTip';tooltip.setAttribute('role','tooltip');
 const label=document.createElement('strong'),body=document.createElement('p');label.textContent=field.label;body.textContent=field.help;tooltip.append(label,body);document.body.append(tooltip);
 const rect=button.getBoundingClientRect(),width=tooltip.offsetWidth||330,height=tooltip.offsetHeight||160;
 tooltip.style.left=Math.max(12,Math.min(window.innerWidth-width-12,rect.left-width/2))+'px';
 tooltip.style.top=Math.max(12,rect.top-height-10<12?Math.min(window.innerHeight-height-12,rect.bottom+10):rect.top-height-10)+'px';
 button.setAttribute('aria-describedby','reportFieldTip');
}
App.after_analysis=function(){
 const s=this.analysisState,report=query(s),fields=currentFields(s);this.analysisPage=Math.max(1,Math.min(this.analysisPage||1,Math.max(1,Math.ceil(report.data.length/10))));
 const start=(this.analysisPage-1)*10,pageRows=report.data.slice(start,start+10),sticky=fields.some(f=>f.id===s.level)?s.level:fields.find(f=>!f.numeric)?.id;
 last={...report,fields,pageRows,sticky};
 $('reportScope').innerHTML=`<button type="button" onclick="App.clearReportScope()">全部广告计划</button>${s.campaign?`<span>›</span><span>${esc(s.campaign.name)} <small>${esc(s.campaign.id)}</small></span>`:''}${s.group?`<span>›</span><span>${esc(s.group.name)} <small>${esc(s.group.id)}</small></span>`:''}<span class="report-scope-period">${esc(s.start)} 至 ${esc(s.end)}</span>${s.filters.media?.length?`<span class="report-source-scope">联调来源：${esc(s.filters.media.join('；'))}<button type="button" onclick="App.clearReportSourceScope()" aria-label="清除联调来源筛选">×</button></span>`:''}`;
 $('reportRowCount').textContent=report.data.length+' 条';
 document.querySelectorAll('[data-level]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.level===s.level)));
 document.querySelectorAll('[data-profile]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.profile===s.metricView)));
 $('reportCustomCount').textContent=s.metricView==='custom'?`（${fields.length}）`:'';
 const visibleGroups=S.groups.map(group=>({...group,fields:fields.filter(f=>f.group===group.id)})).filter(group=>group.fields.length);
 $('analysisColumns').innerHTML=fields.map(f=>`<col style="width:${columnWidth(f)}px">`).join('');$('analysisTable').style.width=fields.reduce((sum,f)=>sum+columnWidth(f),0)+'px';
 $('analysisHeader').innerHTML=`<tr class="report-band-row">${visibleGroups.map(group=>`<th scope="colgroup" colspan="${group.fields.length}" data-report-group="${group.id}">${group.label}</th>`).join('')}</tr><tr>${fields.map(f=>headerCell(f,sticky,s)).join('')}</tr>`;
 $('analysisBody').innerHTML=pageRows.map((row,index)=>`<tr>${fields.map(f=>`<td class="${f.numeric?'report-num ':''}${f.id===sticky?'report-sticky':''}">${cell(f,row,index,s)}</td>`).join('')}</tr>`).join('');
 $('analysisTotal').innerHTML=report.data.length?`<tr>${fields.map(f=>`<${f.id===s.level?'th scope="row"':'td'} class="${f.numeric?'report-num ':''}${f.id===sticky?'report-sticky':''}">${cell(f,report.total,0,s,true)}</${f.id===s.level?'th':'td'}>`).join('')}</tr>`:'';
 $('analysisEmpty').hidden=report.data.length>0;$('reportTableScroll').hidden=!report.data.length;
 $('analysisCount').textContent=report.data.length?`显示 ${start+1}–${Math.min(start+10,report.data.length)} 条，共 ${report.data.length} 条`:'共 0 条';
 $('analysisPages').textContent=this.analysisPage+' / '+Math.max(1,Math.ceil(report.data.length/10));$('reportPrevious').disabled=this.analysisPage===1;$('reportNext').disabled=start+10>=report.data.length;
 $('analysisDataNote').textContent=sourceNote(s);
 document.querySelectorAll('[data-sort]').forEach(button=>button.onclick=()=>this.sortAnalysis(button.dataset.sort));
 document.querySelectorAll('[data-report-info],[data-report-help]').forEach(button=>{button.onmouseenter=()=>showTip(button);button.onmouseleave=()=>{if(document.activeElement!==button)hideTip();};button.onfocus=()=>showTip(button);button.onblur=hideTip;button.onclick=()=>{if(button.dataset.reportHelp){showTip(button);return;}hideTip();this.showReportDefinitions(button.dataset.reportInfo);};});
 document.querySelectorAll('[data-report-entity]').forEach(button=>button.onclick=()=>this.drillReport(button.dataset.reportEntity,button.dataset.reportId,button.dataset.reportName));
 document.querySelectorAll('[data-report-preview]').forEach(button=>button.onclick=()=>this.previewReportAd(Number(button.dataset.reportPreview)));
};
App.sortAnalysis=function(key){if(!BY.has(key))return;const current=this.analysisState.sort||{};this.analysisState.sort={key,direction:current.key===key&&current.direction==='descending'?'ascending':'descending'};this.analysisPage=1;hideTip();this.after_analysis();};
App.changeAnalysisPage=function(delta){this.analysisPage+=delta;this.after_analysis();$('reportTableScroll').scrollTop=0;};
function readFilters(){
 const filters={};for(const key of facetKeys){const values=[...document.querySelectorAll(`.report-multi[data-facet="${key}"] input[type="checkbox"]`)].filter(input=>input.checked).map(input=>input.value);if(values.length)filters[key]=values;}
 for(const [key,id] of [['gender','reportGender'],['age','reportAge'],['os','reportOs']])if($(id).value)filters[key]=$(id).value;
 return filters;
}
App.filterAnalysis=function(){
 const start=$('analysisStart').value,end=$('analysisEnd').value;
 if(!start||!end||!Number.isFinite(Date.parse(start))||!Number.isFinite(Date.parse(end))||start>end){$('analysisQueryStatus').textContent='请选择有效日期，开始日期不能晚于结束日期。';$('analysisQueryStatus').classList.add('is-error');return false;}
 Object.assign(this.analysisState,{start,end,grain:$('analysisGrain').value,event:$('analysisEvent').value,attribution:$('reportWindow').value,query:$('analysisQuery').value.trim(),filters:readFilters()});
 this.analysisPage=1;$('analysisQueryStatus').textContent='';$('analysisQueryStatus').classList.remove('is-error');hideTip();this.after_analysis();return true;
};
App.updateAnalysisDraft=function(){if($('analysisQueryStatus')){$('analysisQueryStatus').textContent='筛选已更改，点击查询应用';$('analysisQueryStatus').classList.remove('is-error');}};
App.toggleReportAdvanced=function(){const s=this.analysisState;s.advanced=!s.advanced;$('reportAdvanced').hidden=!s.advanced;$('reportAdvancedButton').setAttribute('aria-expanded',String(s.advanced));};
App.setReportRange=function(days){const dates=sourceDates(this.analysisState.source);$('analysisEnd').value=dates.end;$('analysisStart').value=days?shortDate(Date.parse(dates.end+'T00:00:00Z')-(days-1)*DAY):dates.start;this.updateAnalysisDraft();};
App.resetAnalysis=function(){const {source}=this.analysisState;this.analysisState={...defaultState(),source,...sourceDates(source)};this.analysisPage=1;hideTip();this.go('analysis');};
App.changeAnalysisDataSource=function(source){if(!['history','test'].includes(source))return;this.analysisState={...defaultState(),source,...sourceDates(source)};this.analysisPage=1;hideTip();this.go('analysis');};
App.setReportLevel=function(level){if(!Object.hasOwn(LEVELS,level))return;Object.assign(this.analysisState,{level,campaign:null,group:null});this.analysisPage=1;this.after_analysis();};
App.drillReport=function(level,id,name){
 if(level==='campaign'){Object.assign(this.analysisState,{level:'group',campaign:{id,name},group:null});}
 else if(level==='group'){Object.assign(this.analysisState,{level:'creative',group:{id,name}});}
 else{const index=last.pageRows.findIndex(row=>row.creativeId===id);if(index>=0)this.previewReportAd(index);return;}
 this.analysisPage=1;this.after_analysis();
};
App.clearReportSourceScope=function(){this.analysisState.filters={};this.analysisPage=1;this.after_analysis();};
App.clearReportScope=function(){Object.assign(this.analysisState,{campaign:null,group:null});this.analysisPage=1;this.after_analysis();};
App.setAnalysisMetricView=function(view){if(!PROFILES[view])return;this.analysisState.metricView=view;this.analysisState.visibleColumns=null;hideTip();this.after_analysis();};
App.toggleReportEventPicker=function(details){
 const trigger=details.querySelector('summary');trigger.setAttribute('aria-expanded',String(details.open));
 if(!details.open)return;
 for(const other of document.querySelectorAll('.report-multi[open]'))if(other!==details)other.removeAttribute('open');
 $('reportEventSearch').value='';this.searchReportEvents('');$('reportEventSearch').focus();
};
App.searchReportEvents=function(value){
 const terms=searchKey(value).split(/\s+/).filter(Boolean);let count=0;
 document.querySelectorAll('#reportEventOptions [role="option"]').forEach(option=>{option.hidden=!terms.every(term=>option.dataset.search.includes(term));if(!option.hidden)count++;});
 $('reportEventEmpty').hidden=count>0;
};
App.selectReportEvent=function(option){
 $('analysisEvent').value=option.dataset.eventValue;$('reportEventSelected').textContent=option.querySelector('span').textContent;
 document.querySelectorAll('#reportEventOptions [role="option"]').forEach(row=>row.setAttribute('aria-selected',String(row===option)));
 const details=$('reportEventPicker');details.open=false;details.querySelector('summary').setAttribute('aria-expanded','false');details.querySelector('summary').focus();this.updateAnalysisDraft();
};
App.reportEventKeydown=function(event){
 if(event.isComposing)return;
 const details=$('reportEventPicker'),choices=[...details.querySelectorAll('[role="option"]')].filter(option=>!option.hidden),index=choices.indexOf(document.activeElement);
 if(event.key==='Escape'){event.preventDefault();event.stopPropagation();details.open=false;details.querySelector('summary').focus();return;}
 if(event.key==='ArrowDown'||event.key==='ArrowUp'){
  event.preventDefault();if(!choices.length)return;const next=index<0?(event.key==='ArrowDown'?0:choices.length-1):(index+(event.key==='ArrowDown'?1:-1)+choices.length)%choices.length;choices[next].focus();
 }else if(event.key==='Enter'&&event.target===$('reportEventSearch')){event.preventDefault();if(choices.length)this.selectReportEvent(choices[0]);}
};
App.searchReportFacet=function(key,value){const details=document.querySelector(`.report-multi[data-facet="${key}"]`);if(!details)return;const terms=searchKey(value).split(/\s+/).filter(Boolean);let count=0;details.querySelectorAll('.report-multi-options label').forEach(label=>{label.hidden=!terms.every(term=>label.dataset.search.includes(term));if(!label.hidden)count++;});details.querySelector('.report-multi-empty').hidden=count>0;};
App.selectReportFacet=function(key,checked){const details=document.querySelector(`.report-multi[data-facet="${key}"]`);details.querySelectorAll('.report-multi-options input').forEach(input=>{if(!checked||!input.parentElement.hidden)input.checked=checked;});this.updateReportFacet(key);};
App.updateReportFacet=function(key){const count=[...document.querySelectorAll(`.report-multi[data-facet="${key}"] input[type="checkbox"]`)].filter(input=>input.checked).length;$('reportFacetSummary-'+key).textContent=count?`已选 ${count} 项`:'全部';this.updateAnalysisDraft();};
App.showReportDefinitions=function(id){
 hideTip();const fields=id&&BY.has(id)?[BY.get(id)]:F;
 this.modal(`<div class="modal-head"><div><h3>字段说明</h3><p>报表字段定义</p></div><div class="spacer"></div><button class="icon-btn" aria-label="关闭字段说明" onclick="App.closeModal()">×</button></div><div class="modal-body report-definitions">${fields.length>1?'<input class="input" type="search" aria-label="搜索字段说明" placeholder="搜索字段名称或定义" oninput="App.searchReportDefinitions(this.value)">':''}<div>${fields.map(f=>`<section data-report-definition data-search="${esc(searchKey(f.label+' '+f.help))}"><h4>${esc(f.label)}</h4><p>${esc(f.help)}</p></section>`).join('')}</div></div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`,true);
};
App.searchReportDefinitions=function(value){const terms=searchKey(value).split(/\s+/).filter(Boolean);document.querySelectorAll('[data-report-definition]').forEach(el=>{el.hidden=!terms.every(term=>el.dataset.search.includes(term));});};
App.editReportColumns=function(){
 const chosen=new Set(currentFields(this.analysisState).map(f=>f.id));
 this.modal(`<div class="modal-head"><div><h3>自定义字段</h3><p>字段始终按标准表头顺序展示</p></div><div class="spacer"></div><button class="icon-btn" aria-label="关闭字段选择" onclick="App.closeModal()">×</button></div><div class="modal-body report-column-picker"><div class="report-column-actions"><button type="button" onclick="App.selectReportColumns(true)">全选</button><button type="button" onclick="App.selectReportColumns(false)">清空</button></div>${S.groups.map(group=>`<fieldset><legend>${group.label}</legend><div>${F.filter(f=>f.group===group.id).map(f=>`<label><input type="checkbox" value="${f.id}"${chosen.has(f.id)?' checked':''}>${esc(f.label)}</label>`).join('')}</div></fieldset>`).join('')}<p class="report-column-error" id="reportColumnError" role="alert"></p></div><div class="modal-foot"><button class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" onclick="App.applyReportColumns()">应用字段</button></div>`,true);
};
App.selectReportColumns=function(checked){document.querySelectorAll('.report-column-picker input').forEach(input=>{input.checked=checked;});};
App.applyReportColumns=function(){const ids=[...document.querySelectorAll('.report-column-picker input')].filter(input=>input.checked).map(input=>input.value);if(!ids.length){$('reportColumnError').textContent='请至少选择一个字段。';return;}this.analysisState.metricView='custom';this.analysisState.visibleColumns=ids;this.closeModal();this.after_analysis();};
App.previewReportAd=function(index){
 const row=last?.pageRows[index];if(!row||!row.creativeId)return;
 const known=(DB.creatives||[]).find(ad=>ad.id===row.creativeId);if(known&&typeof this.previewCreative==='function'){this.previewCreative(known.id);return;}
 this.modal(`<div class="modal-head"><div><h3>广告预览</h3><p>${esc(row.creativeId)}</p></div><div class="spacer"></div><button class="icon-btn" aria-label="关闭广告预览" onclick="App.closeModal()">×</button></div><div class="modal-body"><div class="report-ad-art">${svg(row.ad==='视频'?I.video:I.creative)}<span>${esc(row.creative)}</span><small>演示创意 · ${esc(row.ad)}</small></div><dl class="report-preview-info"><dt>广告计划</dt><dd>${esc(row.campaign)}</dd><dt>广告组</dt><dd>${esc(row.group)}</dd><dt>目标网址</dt><dd>${esc(row.url)}</dd></dl></div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`);
};
App.exportAnalysis=function(format){
 if(!['csv','xlsx'].includes(format))return;document.querySelector('.report-export')?.removeAttribute('open');
 const s=this.analysisState,{data}=query(s),fields=currentFields(s);if(!data.length)return this.toast('当前查询没有可导出的数据','warn');
 const headers=fields.map(f=>f.label),rows=data.map(row=>fields.map(f=>{
  const values=row.exportValues?.[f.id];
  if(!f.numeric&&values?.length)return values.join('；');
  const value=row[f.id];if(value===null||value===undefined)return '';
  if(f.id==='ad')return '';
  if(!f.numeric)return value;
  if(f.format==='percent'){const percentage=Number((value*100).toFixed(2));return format==='xlsx'?{percent:percentage/100}:percentage.toFixed(2)+'%';}
  return Number(value.toFixed(['money','decimal'].includes(f.format)?2:0));
 }));
 const context=[['参数','取值'],['数据来源',isTest(s)?'联调记录':'演示数据'],['报告开始日期',s.start],['报告结束日期',s.end],['统计时区','UTC'],['报告层级',LEVELS[s.level]],['成效口径',s.event?(Object.fromEntries(eventChoices())[s.event]||s.event):'按投放目标'],['时间粒度',{period:'汇总周期',day:'按天',hour:'按小时'}[s.grain]],['关键词',s.query||'无'],['筛选',JSON.stringify(s.filters)],['统计说明',sourceNote(s)]];
 const name='Admarq-分析报表-'+s.start+'_'+s.end;
 const exporter=window.AnalysisExport;
 if(!exporter||typeof exporter[format==='xlsx'?'workbook':'csv']!=='function')return this.toast('导出组件未加载，请刷新页面后重试','warn');
 try{
  if(format==='xlsx')exporter.workbook(name,[{name:'分析报表',rows:[headers,...rows]},{name:'查询条件',rows:context}]);else exporter.csv(name,[headers,...rows]);
  this.toast('已导出当前查询的全部明细');
 }catch{this.toast('导出失败，请重试','warn');}
};
App.openTestAnalysis=function(options={}){this.analysisState={...defaultState(),source:'test',...sourceDates('test'),event:options.event||'',filters:options.mediaKey?{media:[options.mediaKey]}:{}};if(options.start)this.analysisState.start=options.start;if(options.end)this.analysisState.end=options.end;this.analysisPage=1;this.go('analysis');};
App.getAnalysisReport=function(){const result=query(this.analysisState);return {...result,columns:currentFields(this.analysisState),currency:'CNY'};};
window.AdmarqReport={fields:F,query,historyRows:()=>HISTORY};
document.addEventListener('click',event=>{for(const el of document.querySelectorAll('.report-multi[open],.report-export[open]'))if(!el.contains(event.target))el.removeAttribute('open');});
function repositionTip(event){
 if(event.target?.closest?.('.report-tooltip'))return;
 const anchor=tooltipAnchor;if(!anchor)return;
 hideTip();tooltipAnchor=anchor;
 tooltipTimer=setTimeout(()=>{if(tooltipAnchor!==anchor)return;if(anchor.isConnected&&(anchor.matches(':hover')||document.activeElement===anchor))showTip(anchor);else hideTip();},90);
}
window.addEventListener('scroll',repositionTip,true);window.addEventListener('resize',repositionTip);
})();
