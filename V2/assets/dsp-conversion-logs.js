/* 转化日志与媒体、设备快照联动；旧记录保持可查，缺失字段明确标识。 */
(()=>{
'use strict';
const C=window.ConversionTracking,A=App,H=C?.simulationHooks,T=window.ConversionTraffic,$=id=>document.getElementById(id);if(!H||!T)return;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const statusLabels={accepted:'已计入',duplicate:'重复回传',rejected:'校验失败'},tones={accepted:'green',duplicate:'amber',rejected:'red'};
const fieldStatuses={not_provided:'未提供',not_applicable:'不适用',restricted:'受限'},sourceLabels={bid_request:'竞价请求',click:'点击记录',callback:'回传',server_request:'回传服务器',demo:'模拟演示'};
const time=value=>value!==undefined&&value!==null&&Number.isFinite(new Date(value).getTime())?new Date(value).toLocaleString('zh-CN',{hour12:false}):'—';
const options=(rows,current)=>rows.map(([value,label])=>`<option value="${esc(value)}"${value===current?' selected':''}>${esc(label)}</option>`).join('');
const pill=row=>`<span class="badge ${tones[row.status]||'gray'}">${statusLabels[row.status]||'未处理'}</span>`;
const traffic=row=>T.from(row),known=row=>!!traffic(row)?.media?.key,typeName=type=>type==='app'?'App':type==='web'?'网站':'未记录';
let detail=null;
function records(s){return (s.logs||[]).filter(row=>!row.owner||row.owner===s.owner);}
function filtered(s){
 const f=C.filter,q=(f.query||'').toLowerCase();
 return records(s).filter(row=>{
  const t=traffic(row),m=t?.media||{};
  return (!f.status||row.status===f.status)&&(!f.event||row.event===f.event)&&(!f.mediaType||(f.mediaType==='unlinked'?!m.key:m.type===f.mediaType))&&
   (!q||[row.clickId,row.conversionId,row.event,row.eventName,row.params?.event,row.code,row.message,m.name,m.id,m.bundle,m.domain,t?.ssp?.name,t?.ssp?.id,t?.placement?.name,t?.placement?.id].some(value=>String(value??'').toLowerCase().includes(q)));
 }).sort((a,b)=>b.receivedAt-a.receivedAt);
}
function mediaCell(row){
 const t=traffic(row),m=t?.media;
 if(!m?.key)return `<div class="ct-log-media"><b>${esc(row.click?.app||'未关联媒体')}</b><small>${row.click?'历史记录未采集媒体 ID':'Token 未关联到点击记录'}</small></div>`;
 return `<div class="ct-log-media"><div class="ct-media-line"><span class="badge blue">${typeName(m.type)}</span><b>${esc(m.name||'未提供名称')}</b></div><small>${esc(m.id)} · ${esc(t.ssp?.name||'SSP 未提供')}</small></div>`;
}
C.renderLogs=function(s){
 const rows=filtered(s),pages=Math.max(1,Math.ceil(rows.length/10));C.page=Math.max(1,Math.min(C.page,pages));
 return `<section class="card"><div class="card-head"><div><h3>回传日志</h3><p>按接收时间排序，查看每笔转化的来源媒体与处理结果</p></div><div class="spacer"></div><button type="button" class="btn btn-ghost" onclick="ConversionTracking.exportLogs()">${svg(I.download)}导出 CSV</button></div><form id="ctLogFilters" class="ct-filters ct-log-filters" data-owner="${esc(s.owner)}" onsubmit="event.preventDefault();ConversionTracking.filterLogs()"><div class="field"><label for="ctLogStatus">处理结果</label><select class="select" id="ctLogStatus">${options([['','全部结果'],...Object.entries(statusLabels)],C.filter.status||'')}</select></div><div class="field"><label for="ctLogEvent">转化事件</label><select class="select" id="ctLogEvent">${options([['','全部事件'],...C.logEventOptions(s)],C.filter.event||'')}</select></div><div class="field"><label for="ctLogMediaType">媒体类型</label><select class="select" id="ctLogMediaType">${options([['','全部类型'],['app','App'],['web','网站'],['unlinked','来源未完整记录']],C.filter.mediaType||'')}</select></div><div class="field ct-log-search"><label for="ctLogQuery">搜索</label><input class="input" id="ctLogQuery" value="${esc(C.filter.query||'')}" placeholder="媒体名称、ID、Token 或错误原因"></div><div class="ct-log-filter-actions"><button type="submit" class="btn btn-primary">查询</button><button type="button" class="btn btn-ghost" onclick="ConversionTracking.resetFilters()">重置</button></div></form><div class="table-wrap" tabindex="0" role="region" aria-label="回传日志，可横向滚动"><table class="ct-logs"><colgroup>${[150,185,135,210,110,245,70].map(width=>`<col style="width:${width}px">`).join('')}</colgroup><thead><tr><th>接收时间</th><th>转化 ID / 追踪 Token</th><th>转化事件</th><th>来源媒体</th><th>处理结果</th><th>处理说明</th><th>操作</th></tr></thead><tbody>${rows.slice((C.page-1)*10,C.page*10).map(row=>`<tr><td>${time(row.receivedAt)}</td><td><code class="ct-id" title="${esc(row.conversionId||'')}">${esc(row.conversionId||'基础请求')}</code><code class="ct-id cell-sub" title="${esc(row.clickId||'')}">${esc(row.clickId||'未提供 Token')}</code></td><td><b>${esc(row.eventName||s.events.find(event=>event.code===row.event)?.name||row.event||'—')}</b><code class="cell-sub ct-log-event">${esc(row.event||'')}</code></td><td>${mediaCell(row)}</td><td>${pill(row)}<small class="cell-sub ct-log-event">HTTP ${row.http}</small></td><td class="ct-log-message">${esc(row.message)}</td><td><button type="button" class="btn btn-ghost btn-sm" data-ct-log="${esc(row.id)}">详情</button></td></tr>`).join('')||'<tr><td colspan="7"><div class="ct-empty"><b>没有匹配的回传记录</b><p>可调整筛选条件，或到「联调测试」完成一次模拟回传。</p></div></td></tr>'}</tbody></table></div><div class="ct-pagination"><span>共 ${rows.length} 条 · 第 ${C.page} / ${pages} 页</span><button class="btn btn-ghost btn-sm" onclick="ConversionTracking.changePage(-1)"${C.page===1?' disabled':''}>上一页</button><button class="btn btn-ghost btn-sm" onclick="ConversionTracking.changePage(1)"${C.page===pages?' disabled':''}>下一页</button></div></section>`;
};
C.filterLogs=function(){
 const form=$('ctLogFilters');if(!form||!H.guard(form.dataset.owner))return;
 C.filter={status:$('ctLogStatus').value,event:$('ctLogEvent').value,mediaType:$('ctLogMediaType').value,query:$('ctLogQuery').value.trim()};C.page=1;H.redraw();
};
C.resetFilters=function(){C.filter={status:'',event:'',mediaType:'',query:''};C.page=1;H.redraw();};
function info(label,value,wide=false){return `<div${wide?' class="wide"':''}><dt>${esc(label)}</dt><dd>${value}</dd></div>`;}
function textInfo(label,value){return info(label,esc(value||'未提供'));}
function entry(value,source='callback'){return value&&typeof value==='object'?value:{value:String(value??''),status:value?'provided':'not_provided',reason:value?'':'未提供此字段',source};}
function mask(value,kind){
 if(T.mask)return T.mask(value,kind);
 const text=String(value??'');if(kind==='ip')return text.includes(':')?text.split(':').slice(0,2).join(':')+':••••':text.split('.').slice(0,2).join('.')+'.•••.•••';
 return text.length>8?text.slice(0,4)+'••••••'+text.slice(-4):'••••';
}
function deviceInfo(label,raw,key,allowReveal){
 const field=entry(raw),provided=field.status==='provided'&&field.value!==undefined&&field.value!==null&&String(field.value)!=='';
 const source=sourceLabels[field.source]||'未记录来源';
 if(!provided)return info(label,`<span class="ct-log-data-status">${fieldStatuses[field.status]||'未提供'}</span>${field.reason?`<small class="cell-sub">${esc(field.reason)}</small>`:''}<small class="ct-field-source">${source}</small>`);
 if(key.endsWith('-ua'))return info(label,`<details class="ct-log-ua"><summary>查看 User-Agent</summary><pre>${esc(field.value)}</pre></details><small class="ct-field-source">${source}</small>`,true);
 const value=String(field.value),kind=key.endsWith('-ip')?'ip':'identifier';detail.fields.set(key,{value,kind,allowReveal,shown:false});
 return info(label,`<div class="ct-device-value"><code id="ctDeviceValue-${key}">${esc(mask(value,kind))}</code>${allowReveal?`<button type="button" class="ct-value-toggle" data-key="${key}" onclick="ConversionTracking.toggleLogValue(this.dataset.key)">查看样例原值</button>`:''}</div><small class="ct-field-source">${source}${allowReveal?' · 本地样例':''}</small>`);
}
function deviceSection(device,prefix,allowReveal){return [['IDFA','idfa'],['GAID','gaid'],['OAID','oaid'],['用户设备 IP','ip'],['User-Agent','ua']].map(([label,key])=>deviceInfo(label,device?.[key],prefix+'-'+key,allowReveal)).join('');}
function serverInfo(row){
 const server=row.serverRequest||{};return `<dl class="ct-log-info-grid">${deviceInfo('回传服务器 IP',entry(server.ip,'server_request'),'server-ip',server.demo===true)}${info('回传服务器 User-Agent',server.ua?`<details class="ct-log-ua"><summary>查看服务器 User-Agent</summary><pre>${esc(server.ua)}</pre></details>`:'<span class="ct-log-data-status">未提供</span>',true)}</dl>`;
}
function callbackNotes(row,t){
 const differences=['idfa','gaid','oaid','ip','ua'].filter(key=>{const a=entry(t?.device?.[key]),b=entry(row.callbackDevice?.[key]);return a.status==='provided'&&b.status==='provided'&&String(a.value)!==String(b.value);});
 return differences.length?`<p class="ct-log-note">回传补充的 ${differences.map(key=>({idfa:'IDFA',gaid:'GAID',oaid:'OAID',ip:'IP',ua:'User-Agent'}[key])).join('、')} 与投放记录不同，已分别保留，供辅助核对。</p>`:'';
}
C.logDetail=function(id){
 const s=H.state(),row=s&&records(s).find(item=>item.id===id);if(!row)return;
 const t=traffic(row),m=t?.media,display=T.demoDevice(row),device=display.device,hasMedia=!!m?.key;detail={owner:s.owner,id,fields:new Map()};
 const source=`<section class="ct-log-section"><header><h4>流量来源</h4><p>${t?.demo?'来自竞价与点击记录 · 本地样例':'来自已关联的点击记录'}</p></header>${hasMedia?`<dl class="ct-log-info-grid">${textInfo('SSP',(t.ssp?.name||'未提供')+(t.ssp?.id?' · '+t.ssp.id:''))}${textInfo('媒体类型',typeName(m.type))}${textInfo('媒体名称',m.name)}${textInfo('媒体 ID',m.id)}${textInfo(m.type==='app'?'App 包名 / 商店 ID':'网站域名',m.type==='app'?m.bundle:m.domain)}${textInfo('广告位',(t.placement?.name||'未提供')+(t.placement?.id?' · '+t.placement.id:''))}${textInfo('点击时间',row.click?time(row.click.at):'未提供')}${textInfo('追踪 Token',row.clickId)}</dl>`:`<p class="ct-log-data-status">${row.click?'这条历史记录未采集完整媒体信息。':'Token 尚未关联到点击记录，无法确定来源媒体。'}</p>`}</section>`;
 const devices=`<section class="ct-log-section"><header><h4>设备与网络</h4><p>${display.demo?'模拟演示数据':'投放时的设备快照'} · 标识与 IP 默认脱敏</p></header><dl class="ct-log-info-grid">${textInfo('操作系统',[device.os,device.osVersion].filter(Boolean).join(' '))}${textInfo('设备类型',({mobile:'移动设备',desktop:'桌面设备',tablet:'平板设备',tv:'联网电视'})[device.type]||device.type)}${textInfo('设备品牌',device.make)}${textInfo('设备型号',device.model)}${textInfo('网络类型',device.connectionType)}${textInfo('运营商 / 网络服务商',device.carrier)}${deviceSection(device,'traffic',display.demo)}</dl>${display.demo?'<p class="ct-log-note">设备与网络信息为本地模拟演示；广告标识按对应平台展示。</p>':'<p class="ct-log-note">设备字段的缺失原因单独展示；转化结果以 Token 和事件校验为准。</p>'}</section>`;
 const callback=Object.keys(row.callbackDevice||{}).length?`<section class="ct-log-section"><header><h4>转化端补充信息</h4><p>来自本次回传，独立保留</p></header><dl class="ct-log-info-grid">${deviceSection(row.callbackDevice,'callback',row.localContext?.demo===true)}</dl>${callbackNotes(row,t)}</section>`:'';
 A.modal(`<div class="modal-head"><div><h3>回传处理详情</h3><p>${time(row.receivedAt)} · ${esc(row.eventName||row.event||'未识别事件')}</p></div><div class="spacer"></div><button class="icon-btn" aria-label="关闭回传详情" onclick="App.closeModal()">×</button></div><div class="modal-body ct-log-detail-stack"><section class="ct-log-section"><header class="ct-log-result-summary"><div>${pill(row)}<h4>${row.counted?'本次增加 1 笔转化':'本次增加 0 笔转化'}</h4><p>${esc(row.message)}</p></div>${hasMedia?`<button type="button" class="btn btn-ghost btn-sm" data-log-id="${esc(row.id)}" onclick="ConversionTracking.analyseLogMedia(this.dataset.logId)">按该媒体分析</button>`:''}</header><dl class="ct-log-info-grid">${textInfo('响应状态','HTTP '+row.http+' · '+row.code)}${textInfo('接收时间',time(row.receivedAt))}${textInfo('转化事件',(row.eventName||row.event||'未识别')+' · '+(row.event||'—'))}${textInfo('转化发生时间',time(row.eventAt))}${textInfo('接入方式',row.source==='mmp'?'第三方 MMP / 追踪平台':'广告主服务器直连')}${textInfo('转化 ID',row.conversionId||'基础请求')}</dl></section>${source}${devices}${callback}<section class="ct-log-section"><header><h4>本次回传请求</h4><p>回传服务器信息与用户设备信息分别记录</p></header>${serverInfo(row)}<details class="ct-log-raw"><summary>查看接收参数</summary><pre class="ct-code">${esc(JSON.stringify(row.params||{},null,2))}</pre></details></section></div><div class="modal-foot"><button type="button" class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`,true);
};
C.toggleLogValue=function(key){
 const s=H.state();if(!detail||!s||detail.owner!==s.owner||!records(s).some(row=>row.id===detail.id))return;
 const field=detail.fields.get(key),node=$('ctDeviceValue-'+key);if(!field?.allowReveal||!node)return;field.shown=!field.shown;node.textContent=field.shown?field.value:mask(field.value,field.kind);
 const button=node.parentElement?.querySelector('button');if(button)button.textContent=field.shown?'隐藏原值':'查看样例原值';
};
C.analyseLogMedia=function(id){
 const s=H.state(),row=s&&records(s).find(item=>item.id===id),t=row&&traffic(row);if(!t?.media?.key)return;
 if(typeof A.openConversionMediaAnalysis!=='function')return A.toast('分析模块暂时未加载，请刷新后重试','warn');
 A.closeModal();A.openConversionMediaAnalysis({mediaKey:t.media.key,event:row.event||'',start:row.click?new Date(row.click.at).toISOString().slice(0,10):undefined});
};
C.exportLogs=function(){
 const s=H.state();if(!s)return;const rows=filtered(s);if(!rows.length)return A.toast('当前没有可导出的记录','warn');
 const quote=value=>{let text=String(value??'');if(/^\s*[=+@-]/.test(text)||/^[\t\r]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';};
 const data=[['接收时间','广告主主体','转化 ID','追踪 Token','事件名称','标准代码','媒体类型','媒体名称','媒体 ID','媒体唯一标识','SSP','处理结果','HTTP 状态','处理说明'],...rows.map(row=>{const t=traffic(row),m=t?.media||{};return [time(row.receivedAt),s.owner,row.conversionId,row.clickId,row.eventName,row.event,typeName(m.type),m.name||'',m.id||'',m.key||'',t?.ssp?.name||'',statusLabels[row.status],row.http,row.message];})];
 const url=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'})),a=document.createElement('a');a.href=url;a.download='Admarq-回传日志.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);A.toast('已导出当前筛选结果');
};
})();
