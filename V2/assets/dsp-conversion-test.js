/* 联调测试工作区：与事件配置、转化计数和回传日志共用本地主体数据。 */
(()=>{
'use strict';
const C=window.ConversionTracking,A=App,H=C?.simulationHooks,T=window.ConversionTraffic,$=id=>document.getElementById(id);if(!H)return;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uuid=()=>crypto.randomUUID(),time=value=>new Date(value).toLocaleString('zh-CN',{hour12:false});
const names={accepted:'已计入转化',duplicate:'重复回传',rejected:'校验失败'},tones={accepted:'green',duplicate:'amber',rejected:'red'};
const requestTemplate=H.endpoint+'?token=<TOKEN>&event=<EVENT_CODE>&price=<DECIMAL>';
const tokenHelp='当前原型中，点击「开始联调」或「开始新一轮联调」后，浏览器会自动生成测试 Token，格式为 clk_随机编号，用于关联本轮模拟点击和转化。正式投放时，Token 由 DSP 在广告点击时生成，通过 $!{tid} 宏传给落地页或 MMP，转化后原样回传。';
const receivedTimeHelp='接收时间是 DSP 收到回传请求的时间。当前原型中，记录的是点击「执行模拟回传」后，浏览器处理该次模拟请求的时间，按设备本地时区显示。它与广告点击时间、用户实际注册或购买时间是不同的概念。';
let draft=null;
function state(){return H.state();}
function load(s){
 const saved=s.testSession||{};
 if(!draft||draft.owner!==s.owner||draft.roundId!==(saved.roundId||'')||draft.savedLogId!==(saved.lastLogId||'')){
  const result=s.logs.find(log=>log.id===saved.lastLogId)||null;
  const lastPayload=saved.lastPayload|| (result?{token:result.clickId,event:result.params?.event||result.event,...(result.params?.price===undefined?{}:{price:result.params.price})}:null);
  draft={owner:s.owner,roundId:saved.roundId||'',clickId:saved.clickId||'',eventId:saved.eventId||'',price:saved.price||'',ids:{...(saved.ids||{})},savedLogId:saved.lastLogId||'',result,lastPayload,previewPending:!result,sampleId:saved.sampleId||s.clicks.find(item=>item.id===saved.clickId)?.traffic?.sampleId||T?.samples?.[0]?.id||'',sampleChanged:false};
 }
 const enabled=s.events.filter(event=>event.enabled);
 if(!enabled.some(event=>event.id===draft.eventId)){const next=(enabled.find(event=>event.code==='register')||enabled[0])?.id||'';if(next!==draft.eventId)draft.previewPending=true;draft.eventId=next;}
 return draft;
}
function click(s){return s.clicks.find(item=>item.id===draft?.clickId&&(!item.owner||item.owner===s.owner));}
function wireEvent(s,event){return event?(H.resolveEvent(s,event.code)===event?event.code:event.alias):'';}
function request(){
 if(draft.previewPending||!draft.result||!draft.lastPayload)return requestTemplate;
 return H.endpoint+'?'+new URLSearchParams(draft.lastPayload).toString();
}
function previewLabel(){return draft.previewPending||!draft.result?'请求预览 · 参数模板':'请求预览 · 本次模拟请求';}
function copyLabel(){return draft.previewPending||!draft.result?'复制模板':'复制请求';}
function sessionValue(){return {roundId:draft.roundId,clickId:draft.clickId,eventId:draft.eventId,price:draft.price,ids:{...draft.ids},lastLogId:draft.savedLogId,lastPayload:draft.lastPayload?{...draft.lastPayload}:null,sampleId:draft.sampleId};}

function ready(s){
 const form=$('ctTestForm'),session=$('ctTestSession');
 return !!s&&!!form&&!!session&&C.tab==='test'&&form.dataset.owner===s.owner&&session.dataset.owner===s.owner&&form.dataset.round===(s.testSession?.roundId||'')&&H.guard(s.owner);
}
function failure(message){if($('ctTestError'))$('ctTestError').textContent=message;else A.toast(message,'warn');}
function capture(){if(!draft||!$('ctTestForm'))return;draft.eventId=$('ctTestEvent').value;draft.price=$('ctTestPrice').value;if($('ctTrafficSample'))draft.sampleId=$('ctTrafficSample').value;}
function trafficPending(active){return !!active&&(draft.sampleChanged||!!active.traffic?.sampleId&&active.traffic.sampleId!==draft.sampleId);}
function trafficPicker(active){
 if(!T?.samples?.length)return '';const sample=T.sample(draft.sampleId)||T.sample(T.samples[0].id),t=sample.traffic;
 return `<div class="card-pad"><div class="ct-traffic-picker"><div class="field"><label for="ctTrafficSample">流量样例</label><select class="select" id="ctTrafficSample" onchange="ConversionTracking.chooseTestTraffic()">${T.samples.map(item=>`<option value="${esc(item.id)}"${item.id===draft.sampleId?' selected':''}>${esc(item.label)}</option>`).join('')}</select><small>开始联调时保存所选媒体与设备快照。</small></div><div class="ct-traffic-preview"><strong>${esc(t.media.name)} · ${t.media.type==='app'?'App':'网站'}</strong><small>${esc(t.media.id)} · ${esc(t.ssp.name)}</small><small>${esc(t.device.os)} ${esc(t.device.osVersion)} · ${esc(t.media.bundle||t.media.domain)}</small></div></div><p class="ct-traffic-lock-note">${trafficPending(active)?'流量样例已更改，请点击“开始新一轮联调”应用，随后再执行回传。':active&&!active.traffic?.media?.key?'当前为历史轮次，尚未采集完整媒体信息。开始新一轮可使用流量样例。':'媒体和设备信息来自本地样例竞价请求，绑定到本轮追踪 Token。'}</p></div>`;
}
function resultMedia(result){const t=T?.from(result);return t?.media?.key?`<section class="ct-test-media-summary"><header><div><h4>来源媒体：${esc(t.media.name)}</h4><p>${t.media.type==='app'?'App':'网站'} · ${esc(t.media.id)} · ${esc(t.ssp?.name||'')}</p></div><button type="button" class="btn btn-ghost btn-sm" data-log-id="${esc(result.id)}" onclick="ConversionTracking.analyseLogMedia(this.dataset.logId)">按该媒体分析</button></header><p>设备详情与字段缺失原因可在回传日志中查看。</p></section>`:'';}
function resultHTML(result){
 if(!result)return `<div class="ct-test-empty"><b>等待模拟回传</b><p>开始联调并选择事件后，点击“执行模拟回传”查看处理结果。</p></div>`;
 const symbol=result.status==='accepted'?'<path d="m7 12 3 3 7-7"/>':result.status==='duplicate'?'<path d="M8 8h8v8M16 8l-8 8"/>':'<path d="M12 7v6m0 4h.01"/>';
 return `<div class="ct-test-result is-${result.status}" role="status"><header class="ct-test-result-head"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/>${symbol}</svg><div><span class="badge ${tones[result.status]||'gray'}">${names[result.status]||'未处理'}</span><h4>${result.status==='accepted'?'本次转化已计入':result.status==='duplicate'?'本次未重复计入':'本次回传未计入'}</h4><p>${esc(result.message)}</p><small class="cell-sub">模拟响应：HTTP ${result.http} · ${esc(result.code)}</small></div></header><dl>${[['识别事件',(result.eventName||'未识别')+' · '+(result.event||'—')],['本次计入',result.counted?'增加 1 笔':'增加 0 笔'],['转化金额',result.params?.price===undefined?'未传金额':result.params.price],['接收时间',time(result.receivedAt)]].map(([label,value])=>`<div><dt${label==='接收时间'?' class="ct-token-label"':''}>${label}${label==='接收时间'?`<button type="button" class="ct-token-help" aria-label="接收时间说明" aria-describedby="ctReceivedTimeHelpText" data-floating-tip="${esc(receivedTimeHelp)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/></svg></button><span id="ctReceivedTimeHelpText" hidden>${esc(receivedTimeHelp)}</span>`:''}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>${resultMedia(result)}</div>`;
}
C.renderTest=function(s){
 load(s);const active=click(s),events=s.events.filter(event=>event.enabled),event=s.events.find(item=>item.id===draft.eventId);
 return `<section class="ct-test-workspace"><div class="ct-test-intro"><div><h3>联调测试</h3><p>使用当前转化事件验证回传流程，测试结果保存到当前浏览器的回传日志。</p></div><span class="badge blue">本地模拟</span></div><ol class="ct-test-steps" aria-label="联调测试步骤"><li>准备追踪标识</li><li>模拟事件回传</li><li>检查处理结果</li></ol>
 <section class="card" id="ctTestSession" data-owner="${esc(s.owner)}"><div class="card-head"><div><h3>1. 准备测试点击</h3><p>开始联调会自动准备追踪标识，不会提交转化。</p></div><div class="spacer"></div><button type="button" class="btn ${active?'btn-ghost':'btn-primary'}" onclick="ConversionTracking.beginTestRound()">${active?'开始新一轮联调':'开始联调'}</button></div>${trafficPicker(active)}<div class="card-pad ct-test-session"><span class="badge ${active?'green':'gray'}">${active?'追踪标识已准备':'尚未开始'}</span>${active?`<dl><div><dt class="ct-token-label">测试追踪 Token<button type="button" class="ct-token-help" aria-label="测试追踪 Token 说明" aria-describedby="ctTokenHelpText" data-floating-tip="${esc(tokenHelp)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/></svg></button><span id="ctTokenHelpText" hidden>${esc(tokenHelp)}</span></dt><dd><code id="ctTestToken">${esc(active.id)}</code><button type="button" class="btn btn-ghost btn-sm" onclick="ConversionTracking.copy('ctTestToken')">复制标识</button></dd></div><div><dt>点击时间</dt><dd>${time(active.at)}</dd></div></dl>`:'<p>点击“开始联调”，自动生成本轮测试使用的追踪标识。</p>'}</div></section>
 <section class="card"><div class="card-head"><div><h3>2. 模拟事件回传</h3><p>事件来自「事件管理」中已启用的配置。</p></div></div><form id="ctTestForm" class="card-pad" data-owner="${esc(s.owner)}" data-round="${esc(draft.roundId)}" onsubmit="event.preventDefault();ConversionTracking.executeTest()"><div class="ct-test-fields"><div class="field"><label for="ctTestEvent">转化事件<span class="req">*</span></label><select class="select" id="ctTestEvent" onchange="ConversionTracking.updateTestRequest()"${events.length?'':' disabled'}>${events.length?events.map(item=>`<option value="${esc(item.id)}"${item.id===draft.eventId?' selected':''}>${esc(item.name)} · ${esc(item.code)}</option>`).join(''):'<option value="">暂无已启用事件</option>'}</select><small id="ctTestWireEvent">${event?'回传 event = '+esc(wireEvent(s,event)):'请先到「事件管理」启用需要测试的事件。'}</small></div><div class="field"><label for="ctTestPrice">转化金额（选填）</label><input class="input" type="number" min="0" step="0.01" id="ctTestPrice" value="${esc(draft.price)}" oninput="ConversionTracking.updateTestRequest()" placeholder="不传金额时留空"><small>金额最多保留两位小数。</small></div></div>${!events.length?'<button type="button" class="btn btn-ghost btn-sm" onclick="ConversionTracking.switchTab(\'events\')">前往配置转化事件</button>':''}<div class="ct-test-request"><header><span id="ctTestRequestLabel">${previewLabel()}</span><button type="button" class="btn btn-ghost btn-sm" id="ctTestCopyRequest" onclick="ConversionTracking.copy('ctTestRequest')">${copyLabel()}</button></header><pre id="ctTestRequest" class="ct-code" tabindex="0">${esc(request())}</pre><p>仅在当前浏览器模拟处理，不会向回传域名发送请求。</p></div><p class="ct-error" id="ctTestError" role="alert"></p><div class="ct-test-actions"><button type="submit" class="btn btn-primary"${active&&events.length&&!trafficPending(active)?'':' disabled'}>执行模拟回传</button><button type="button" class="btn btn-ghost" onclick="ConversionTracking.showTestLogs()">查看回传日志</button></div><p class="ct-save-note">同一轮重复回传同一事件不会重复计入；开始新一轮后可再次验证。</p></form></section>
 <section class="card" id="ctTestResult"><div class="card-head"><div><h3>3. 最近一次处理结果</h3><p>结果同步到事件计数和回传日志。</p></div></div><div class="card-pad">${resultHTML(draft.result)}</div></section></section>`;
};
C.chooseTestTraffic=function(){const s=state();if(!ready(s))return;load(s);capture();draft.sampleChanged=!!click(s)&&click(s)?.traffic?.sampleId!==draft.sampleId;draft.previewPending=true;H.redraw();};
C.updateTestRequest=function(){
 const s=state();if(!ready(s))return;load(s);capture();draft.previewPending=true;
 $('ctTestRequest').textContent=request();$('ctTestRequestLabel').textContent=previewLabel();$('ctTestCopyRequest').textContent=copyLabel();const event=s.events.find(item=>item.id===draft.eventId);$('ctTestWireEvent').textContent=event?'回传 event = '+wireEvent(s,event):'请先启用需要测试的事件。';$('ctTestError').textContent='';
};
C.beginTestRound=function(){
 const s=state();if(!ready(s))return failure('广告主或测试轮次已变化，请重新打开联调测试。');load(s);capture();
 try{
  if(!window.ConversionSimulation)throw Error('联调组件暂时未加载，请刷新后重试。');
  const active=window.ConversionSimulation.createClick(s,{sampleId:draft.sampleId});draft={...draft,roundId:uuid(),clickId:active.id,ids:{},result:null,savedLogId:'',lastPayload:null,previewPending:true,sampleChanged:false};s.testSession=sessionValue();H.persist(s);H.redraw();A.toast('本轮追踪标识已准备，可执行模拟回传');
 }catch(error){draft=null;failure(error.message||'测试未保存，请刷新后重试。');}
};
C.executeTest=function(){
 const s=state();if(!ready(s))return failure('广告主或测试轮次已变化，请重新打开联调测试。');load(s);capture();
 const active=click(s),event=s.events.find(item=>item.id===draft.eventId);if(!active)return failure('请先开始联调，准备测试追踪标识。');if(!event)return failure('所选事件已变化，请重新选择。');if(trafficPending(active))return failure('流量样例已变化，请开始新一轮联调后再回传。');
 try{
  if(!window.ConversionSimulation)throw Error('联调组件暂时未加载，请刷新后重试。');
  const conversionId=draft.ids[event.id]||(draft.ids[event.id]='test_'+uuid()),payload={token:active.id,event:wireEvent(s,event)};if(draft.price.trim())payload.price=draft.price.trim();
  const result=window.ConversionSimulation.process(s,payload,{conversionId,serverRequest:{ip:'198.51.100.20',ua:'Admarq-Postback-Demo/1.0',demo:true}});draft.savedLogId=result.id;draft.lastPayload={...payload};draft.previewPending=false;s.testSession=sessionValue();H.persist(s);draft.result=result;H.redraw();
 }catch(error){draft=null;failure(error.message||'模拟回传未保存，请重试。');}
};
C.showTestLogs=function(){
 const s=state();if(!ready(s))return;load(s);capture();C.filter={status:'',event:'',query:draft.result?.conversionId||''};C.page=1;C.switchTab('logs');
};
})();
