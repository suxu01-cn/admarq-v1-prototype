/* DSP setup, event configuration, and locally stored conversion logs. */
(() => {
'use strict';
const A=App, $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ENDPOINT='https://stats.54ads.com/tracking/action.json';
const types={install:'安装',register:'注册',purchase:'购买',subscribe:'订阅',page_view:'页面浏览',search:'搜索',add_to_cart:'加入购物车',form_submit:'提交表单',call:'电话咨询',chat:'在线咨询',book:'预约'};
const tabs={events:'事件管理',test:'联调测试',logs:'回传日志'};
const statuses={accepted:['已计入','green'],duplicate:['重复回传','amber'],rejected:['校验失败','red']};
const failedSampleId='demo-rejected-unknown-click';
const uuid=()=>crypto.randomUUID();
const time=value=>new Date(value).toLocaleString('zh-CN',{hour12:false});
const field=(id,label,value='',extra='')=>`<div class="field"><label for="${id}">${label}</label><input class="input" id="${id}" value="${esc(value)}" ${extra}></div>`;
const options=(rows,current)=>rows.map(([value,label])=>`<option value="${esc(value)}"${String(current)===String(value)?' selected':''}>${esc(label)}</option>`).join('');
const pill=status=>`<span class="badge ${statuses[status]?.[1]||'gray'}">${statuses[status]?.[0]||'未处理'}</span>`;
const C=window.ConversionTracking={tab:'events',filter:{status:'',event:'',query:''},page:1,editor:null,context:null};
const group=NAV.find(g=>g.items.some(item=>item.id==='analysis'));
group.items.splice(group.items.findIndex(item=>item.id==='analysis'),0,{id:'conversions',label:'转化追踪',ico:I.link,sub:'S2S 接入、事件管理与回传排查'});

function owner(){
 const subject=A.advertiserAccessState?.().current;
 return subject?.id?{id:String(subject.id),name:subject.name||DB.profile?.account?.companyName||'当前广告主'}:null;
}
function key(subject){return 'admarq-conversions-v1:'+encodeURIComponent(subject.id);}
function deletedEvents(s){return Array.isArray(s.deletedEvents)?s.deletedEvents:[];}
function eventMatches(event,value){return event.code===value||event.alias===value;}
function read(subject){
 let s;try{s=JSON.parse(localStorage.getItem(key(subject))||'null');}catch{}
 if(!s||s.version!==1||s.owner!==subject.id){
  s={version:1,owner:subject.id,config:{enabled:true,source:'direct',provider:'',windowDays:7,clickParam:'click_id',accessKey:'demo_'+uuid().replaceAll('-','')},events:[],clicks:[],conversions:[],logs:[]};
 }
 const needsReceivingUpdate=s.config.enabled!==true;
 s.config.enabled=true;
 const removed=deletedEvents(s);
 const knownCodes=new Set([...s.events,...removed].map(event=>event.code));
 const missingTypes=Object.entries(types).filter(([code])=>!knownCodes.has(code));
 for(const [code,name] of missingTypes){
  // Preserve an older event's alias if it already uses this standard code.
  let alias=code;
  while(resolveEvent(s,alias)||removed.some(event=>eventMatches(event,alias)))alias='admarq_'+alias;
  s.events.push({id:uuid(),type:code,code,name,alias,enabled:true});
 }
 const addFailedSample=!s.logs.some(log=>log.id===failedSampleId);
 if(addFailedSample){
  s.logs.unshift({
   id:failedSampleId,owner:s.owner,receivedAt:Date.now(),status:'rejected',http:404,code:'UNKNOWN_CLICK',counted:false,
   clickId:'clk_demo_unmatched',conversionId:'',event:'register',eventName:s.events.find(event=>event.code==='register')?.name||types.register,
   message:'演示样例 · 追踪 Token 未找到对应点击，本次未计入。',params:{token:'••••••••',event:'register'},
   source:s.config.source,provider:s.config.provider,windowDays:s.config.windowDays
  });
 }
 if(missingTypes.length||needsReceivingUpdate||addFailedSample)localStorage.setItem(key(subject),JSON.stringify(s));
 return s;
}
function resolveEvent(s,value){
 return s.events.find(e=>eventMatches(e,value));
}
function state(){const subject=owner();return subject?read(subject):null;}
C.listEvents=function(){
 return (state()?.events||[]).map(({code,name,enabled})=>({code,name,enabled}));
};
C.eventLabels=function(){
 const s=state();
 return s?Object.fromEntries([...deletedEvents(s),...s.events].map(event=>[event.code,event.name])):{...types};
};
C.logEventOptions=function(s){
 const loggedCodes=new Set(s.logs.filter(log=>!log.owner||log.owner===s.owner).map(log=>log.event));
 return [...s.events.map(event=>[event.code,event.name]),
   ...deletedEvents(s).filter(event=>loggedCodes.has(event.code)).map(event=>[event.code,`${event.name}（已删除）`])];
};
function persist(s){const subject=owner();if(!subject||subject.id!==s.owner)throw new Error('广告主主体已变更');localStorage.setItem(key(subject),JSON.stringify(s));}
function guard(expected){const subject=owner();if(!subject||expected&&subject.id!==expected){A.closeModal();A.toast('广告主主体已变更，请重新打开转化追踪','warn');A.go('conversions');return false;}return true;}
function redraw(){A.go('conversions');}
function error(id,msg){const el=$(id);if(el){el.textContent=msg;el.scrollIntoView?.({block:'nearest'});}else A.toast(msg,'warn');return false;}
function postbackTemplate(){return ENDPOINT+'?token=<TOKEN>&event=<EVENT_CODE>&price=<DECIMAL>';}
A.view_conversions=function(){
 const subject=owner();
 if(!subject)return `<section class="ct-page"><div class="page-head"><h1>转化追踪</h1></div><div class="card ct-empty"><b>请先关联广告主主体</b><p>转化配置和回传记录均归属于广告主。</p><button class="btn btn-primary" onclick="App.openAdvertiserAccess()">创建或绑定广告主</button></div></section>`;
 if(C.context!==subject.id){C.context=subject.id;C.filter={status:'',event:'',query:''};C.page=1;C.editor=null;}
 if(!Object.hasOwn(tabs,C.tab))C.tab='events';
 const s=read(subject),count=s.conversions.length,repeat=s.logs.filter(l=>l.status==='duplicate').length,failed=s.logs.filter(l=>l.status==='rejected').length;
 return `<section class="ct-page"><div class="page-head"><div><h1>转化追踪</h1><div class="ct-context"><span>${esc(subject.name)}</span><span>·</span><span>${esc(subject.id)}</span></div></div></div>
 <div class="ct-banner">${svg(I.eye)}<span><b>本地原型</b> · 事件配置和历史回传记录保存在当前浏览器。</span></div>
 <div class="ct-metrics"><div class="ct-metric"><small>已启用事件</small><strong>${s.events.filter(e=>e.enabled).length}</strong><span>共 ${s.events.length} 个事件</span></div><div class="ct-metric"><small>已计入转化</small><strong>${count}</strong><span>累计模拟转化，不含重复</span></div><div class="ct-metric"><small>重复回传</small><strong>${repeat}</strong><span>同一笔转化被重复发送</span></div><div class="ct-metric"><small class="ct-token-label">校验失败<button type="button" class="ct-token-help" aria-label="校验失败说明" aria-describedby="ctValidationHelpText" data-floating-tip="回传数据不符合要求，例如缺少 Token、事件代码错误或金额格式不正确，因此没有计入转化。"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/></svg></button><span id="ctValidationHelpText" hidden>回传数据不符合要求，例如缺少 Token、事件代码错误或金额格式不正确，因此没有计入转化。</span></small><strong>${failed}</strong><span>回传数据不符合要求</span></div></div>
 <div class="ct-tabs" role="tablist" aria-label="转化追踪功能">${Object.entries(tabs).map(([id,label])=>`<button role="tab" id="ct-tab-${id}" aria-controls="ctPanel" aria-selected="${C.tab===id}" tabindex="${C.tab===id?'0':'-1'}" onclick="ConversionTracking.switchTab('${id}')">${label}</button>`).join('')}</div>
 <div id="ctPanel" role="tabpanel" aria-labelledby="ct-tab-${C.tab}" tabindex="0">${C.tab==='logs'?C.renderLogs(s):`<div class="ct-stack">${C.tab==='test'?C.renderTest(s):C.renderEvents(s)}</div>`}</div></section>`;
};
A.after_conversions=function(){
 if(!owner())return;
 document.querySelector('.ct-tabs')?.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  const ids=Object.keys(tabs),i=ids.indexOf(C.tab);
  const offset=event.key==='ArrowRight'?1:ids.length-1;
  const tab=event.key==='Home'?ids[0]:event.key==='End'?ids.at(-1):ids[(i+offset)%ids.length];
  C.switchTab(tab);$('ct-tab-'+tab)?.focus();
 });
};
C.switchTab=function(tab){if(tab==='config')tab='events';if(!Object.hasOwn(tabs,tab))return;C.tab=tab;redraw();};

C.openIntegrationHelp=function(){
 const s=state();if(!s)return;
 A.modal(`<div class="modal-head"><div><h3 id="ctIntegrationDocTitle">接入帮助</h3><p>接入步骤、Postback 示例与服务器代码</p></div><div class="spacer"></div><button type="button" class="btn btn-ghost btn-sm" id="ctHelpFullscreen" aria-pressed="false" onclick="ConversionTracking.toggleIntegrationHelpFullscreen()">${svg('<path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"/>')}全屏阅读</button><button type="button" class="icon-btn" aria-label="关闭接入帮助" onclick="ConversionTracking.closeIntegrationHelp()">×</button></div>
 <div class="modal-body ct-page ct-help-body" id="ctIntegrationDocBody" data-owner="${esc(s.owner)}">${C.renderIntegrationDoc(s)}</div>
 <div class="modal-foot"><button type="button" class="btn btn-primary" onclick="ConversionTracking.closeIntegrationHelp()">关闭文档</button></div>`,true);
 const modal=$('ctIntegrationDocBody').closest('.modal');
 modal.classList.add('ct-help-modal');modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','ctIntegrationDocTitle');
 modal.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&modal.classList.contains('ct-help-fullscreen')){
   event.preventDefault();event.stopPropagation();C.toggleIntegrationHelpFullscreen(false);$('ctHelpFullscreen')?.focus({preventScroll:true});
  }
 });
 $('ctDocTitle').focus({preventScroll:true});
};
C.closeIntegrationHelp=function(){A.closeModal();$('ctIntegrationHelpStart')?.focus({preventScroll:true});};
C.toggleIntegrationHelpFullscreen=function(expanded){
 const modal=$('ctIntegrationDocBody')?.closest('.modal'),button=$('ctHelpFullscreen');
 if(!modal||!button||!modal.closest('.modal-mask')?.classList.contains('open'))return;
 const fullscreen=typeof expanded==='boolean'?expanded:!modal.classList.contains('ct-help-fullscreen');
 modal.classList.toggle('ct-help-fullscreen',fullscreen);button.setAttribute('aria-pressed',String(fullscreen));
 button.innerHTML=svg(fullscreen?'<path d="M3 8h5V3M16 3v5h5M3 16h5v5M16 21v-5h5"/>':'<path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"/>')+(fullscreen?'退出全屏':'全屏阅读');
};
function integrationStepTitles(source){
 return ['在目标 URL 中加入追踪宏','保存广告点击编号',source==='direct'?'在广告主服务器上实现 Postback':'转化发生后发送 Postback'];
}
C.renderIntegrationDoc=function(s){
 const modes=[{source:'mmp',id:'ctDocMmp',title:'第三方 MMP / 追踪平台'},{source:'direct',id:'ctDocDirect',title:'广告主服务器直连'}];
 const contents=modes.map(mode=>`<li><a href="#${mode.id}" onclick="event.preventDefault();ConversionTracking.jumpIntegrationSection('${mode.source}')">${mode.title}</a><ol>${integrationStepTitles(mode.source).map((title,index)=>`<li><a href="#${mode.id}-ctStep${index+1}Title" onclick="event.preventDefault();ConversionTracking.jumpIntegrationSection('${mode.source}',${index+1})">${title}</a></li>`).join('')}</ol></li>`).join('');
 return `<article class="ct-doc-article" aria-labelledby="ctDocTitle"><header class="ct-doc-header"><p class="ct-doc-eyebrow">接入指南</p><h1 id="ctDocTitle" tabindex="-1">Postback 转化追踪</h1><p>本文介绍两种接入方式：通过第三方 MMP / 追踪平台发送 Postback，或由广告主服务器直接发送。根据您的接入方式阅读对应章节。</p></header>
 <nav class="ct-doc-toc" aria-label="本文目录"><h2>本文目录</h2><ol>${contents}<li><a href="#ctDocVerify" onclick="event.preventDefault();ConversionTracking.jumpIntegrationSection('verify')">验证接入</a></li></ol></nav>
 ${modes.map(mode=>renderIntegrationSection(s,mode.source)).join('')}
 <section class="ct-doc-section ct-doc-verify" id="ctDocVerify" aria-labelledby="ctDocVerifyTitle"><h2 id="ctDocVerifyTitle" tabindex="-1">验证接入</h2><p>在「联调测试」中选择事件并执行模拟回传，再到「回传日志」核对处理结果。</p></section></article>`;
};
C.jumpIntegrationSection=function(source,step){
 const body=$('ctIntegrationDocBody');if(!body||!guard(body.dataset.owner))return;
 const sectionId={direct:'ctDocDirect',mmp:'ctDocMmp',verify:'ctDocVerify'}[source];
 if(!sectionId||step!==undefined&&(!['direct','mmp'].includes(source)||!Number.isInteger(step)||step<1||step>3))return;
 const target=$(step===undefined?sectionId:sectionId+'-ctStep'+step+'Title');
 if(!target)return;
 target.scrollIntoView?.({behavior:'smooth',block:'start'});
 const heading=target.matches('h2,h3')?target:target.querySelector('h2');
 heading?.focus({preventScroll:true});
};
function renderIntegrationSection(s,source){
 const direct=source==='direct',sectionId=direct?'ctDocDirect':'ctDocMmp',stepTitles=integrationStepTitles(source);
 const example=s.events.find(e=>e.enabled&&e.code==='purchase')||s.events.find(e=>e.enabled);
 return `<section class="ct-postback-card ct-doc-section" id="${sectionId}" aria-labelledby="${sectionId}-title"><header class="ct-doc-section-head"><h2 id="${sectionId}-title" tabindex="-1">${direct?'广告主服务器直连':'第三方 MMP / 追踪平台'}</h2><p>${direct?'从创意目标 URL 获取追踪标识，并在转化发生后由广告主服务器发送 Postback。':'按顺序传递、保存追踪标识，并在转化发生后将事件回传至 DSP。'}</p></header>
 <div class="ct-doc-content"><section id="${sectionId}-ctIntegrationHelp" class="ct-integration-help" aria-label="Postback 接入说明"><div class="ct-integration-body"><section class="ct-postback-steps" aria-label="三步接入设置"><ol class="ct-step-list">
 <li class="ct-step-card" aria-labelledby="${sectionId}-ctStep1Title"><span class="ct-step-number" aria-hidden="true">01</span><div class="ct-step-content"><h3 id="${sectionId}-ctStep1Title" tabindex="-1">${stepTitles[0]}</h3>
 <p>在 Admarq DSP 的创意编辑页，将 <code>$!{tid}</code> 加入目标 URL 参数。投放时，系统会将宏替换为真实追踪标识。</p>
 <div class="ct-code-block"><div class="ct-code-toolbar"><span id="${sectionId}-ctTargetUrlExampleLabel">目标 URL 格式示例</span></div><pre id="${sectionId}-ctTargetUrlExample" class="ct-code ct-static-code" tabindex="0" aria-labelledby="${sectionId}-ctTargetUrlExampleLabel"><code>${direct?'https://advertiser.example/landing?postbackToken=$!{tid}':'https://stats.54ads.com?postbackToken=$!{tid}'}</code></pre></div>
 <p class="ct-step-note">已有查询参数时，用 <code>&amp;postbackToken=$!{tid}</code> 追加。${direct?'实际投放时请替换为广告主的落地页地址。':'实际投放使用广告主落地页或 MMP 追踪链接。'}</p>
 ${direct?'':'<p class="ct-step-note"><code>postbackToken</code> 是示例参数名；使用 MMP 时，请按其对接要求配置标识的接收与透传。</p>'}</div></li>
 <li class="ct-step-card" aria-labelledby="${sectionId}-ctStep2Title"><span class="ct-step-number" aria-hidden="true">02</span><div class="ct-step-content"><h3 id="${sectionId}-ctStep2Title" tabindex="-1">${stepTitles[1]}</h3>
 <p>${direct?'广告主服务器读取落地页 URL 中的 postbackToken，并将它与用户或订单关联保存。转化时读取同一个值。':'广告主服务器或 MMP 保存点击编号，并关联用户或订单；用户转化时，回传同一个编号。'}</p>
 <div class="ct-token-flow" aria-label="保存点击编号 ABC123，关联用户或订单，转化时回传相同编号"><code>postbackToken=ABC123</code><span aria-hidden="true">→</span><span>关联用户 / 订单</span><span aria-hidden="true">→</span><code>token=ABC123</code></div>
 <p class="ct-step-note">App 安装需通过 MMP 等机制关联，点击宏本身不能完成安装归因。</p></div></li>
 <li class="ct-step-card" id="${sectionId}-ctPostbackStep" aria-labelledby="${sectionId}-ctStep3Title"><span class="ct-step-number" aria-hidden="true">03</span><div class="ct-step-content"><h3 id="${sectionId}-ctStep3Title" tabindex="-1">${stepTitles[2]}</h3>
 ${direct?'<p>您也可以直接从服务器触发 Postback。用户点击广告后，服务器读取并保存 <code>$!{tid}</code> 替换后的追踪标识。用户完成注册、购买等转化时，服务器将同一个标识通过 <code>token</code> 发回 DSP，以便将转化关联到对应的广告点击。</p>':''}
 <p>${direct?'':'由广告主服务器或 MMP 发起请求。 '}<code>token</code> 必填，使用已保存的追踪标识；<code>event</code> 必填，填写「事件管理」中的事件代码；<code>price</code> 选填，不传金额时省略。</p>
 <p class="ct-step-note">例如，收到 <code>postbackToken=ABC123</code>，回传时使用 <code>token=ABC123</code>。</p>
 ${direct?'<p class="ct-step-note">下方代码模板演示如何调用 Postback URL。请按您的业务逻辑调整，并在确认转化成功后调用。</p>':''}
 ${direct?renderServerCodeExamples():`<div class="ct-postback-payload"><div class="ct-code-block"><div class="ct-code-toolbar"><span id="${sectionId}-ctPostbackLabel">Postback 回传 URL 模板</span><button class="btn btn-ghost btn-sm" onclick="ConversionTracking.copy('${sectionId}-ctPostback')" aria-label="复制 Postback 模板">${svg(I.copy)}复制模板</button></div><pre id="${sectionId}-ctPostback" class="ct-code ct-static-code" tabindex="0" aria-labelledby="${sectionId}-ctPostbackLabel"><code>${esc(postbackTemplate())}</code></pre></div>
 <p class="ct-code-hint">请将模板中的占位符替换为实际值。</p>
 ${example?`<section class="ct-code-block ct-reference-section" aria-labelledby="${sectionId}-ctExampleTitle"><div class="ct-code-toolbar"><h5 id="${sectionId}-ctExampleTitle">完整请求示例</h5><button class="btn btn-ghost btn-sm" onclick="ConversionTracking.copy('${sectionId}-ctPostbackExample')" aria-label="复制完整请求示例">${svg(I.copy)}复制示例</button></div><pre id="${sectionId}-ctPostbackExample" class="ct-code ct-static-code" tabindex="0" aria-labelledby="${sectionId}-ctExampleTitle"><code>${esc(ENDPOINT+'?token=ABC123&event='+encodeURIComponent(example.code)+'&price=149.95')}</code></pre></section>
 <p class="ct-example-meaning">追踪标识 <code>ABC123</code> 关联的互动发生“${esc(example.name)}”事件（<code>${esc(example.code)}</code>），转化价值为 <code>149.95</code>。ABC123 为示例值；事件含义以后台配置为准。</p>`:'<p class="ct-example-meaning">在「事件管理」启用事件后可查看完整请求示例。</p>'}</div>`} </div></li>
 </ol></section></div></section></div></section>`;
}
const serverCodeKeywords=new Set([
 'import','from','export','function','const','new','if','undefined','null',
 'def','None','is','not','try','except','pass','string','float'
]);
const serverCodeToken=/((?:\/\/|#).*)|((?:[fF](?=["']))?(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`))|(<\?php\b)|(\$[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
function highlightServerLine(line){
 let html='',cursor=0;
 for(const match of line.matchAll(serverCodeToken)){
  const [token,comment,string,tag,variable,number,name]=match;
  const end=match.index+token.length;
  let kind='';
  if(comment)kind='comment';
  else if(string)kind='string';
  else if(tag||serverCodeKeywords.has(name))kind='keyword';
  else if(variable)kind='variable';
  else if(number)kind='number';
  else if(/^\s*\(/.test(line.slice(end)))kind='function';
  html+=esc(line.slice(cursor,match.index));
  html+=kind?`<span class="ct-ide-${kind}">${esc(token)}</span>`:esc(token);
  cursor=end;
 }
 return html+esc(line.slice(cursor));
}
function renderServerCode(code){
 return code.split('\n').map(line=>`<span class="ct-ide-line">${highlightServerLine(line)}</span>`).join('\n');
}
function renderServerCodeExamples(){
 const examples=[
  {id:'ctNodePostback',filename:'postback.mjs',language:'Node.js',code:`import https from 'https'; // 导入 HTTPS 请求模块。
import { URL } from 'url'; // 导入 URL 工具，用于拼接和编码参数。

export function sendPostback({ domain, token, event, price }) { // 定义回传函数，金额可选。
  const u = new URL(\`https://\${domain}/tracking/action.json\`); // 组装 DSP 的回传地址。
  u.searchParams.set('token', token); // 带上点击后保存的追踪 Token。
  u.searchParams.set('event', String(event)); // 写入转化事件代码。
  if (price !== undefined && price !== null) { // 有金额时才添加 price。
    u.searchParams.set('price', Number(price).toFixed(2)); // 金额保留两位小数。
  } // 金额参数处理结束。
  https.get(u.toString(), () => {}).on('error', () => {}); // 发送 GET 请求，示例忽略响应和网络错误。
} // 回传函数结束。

// 调用示例
sendPostback({ // 在确认转化成功后调用。
  domain: 'stats.54ads.com', // DSP 回传域名。
  token: 'ABC123', // 示例 Token，实际使用该次点击保存的值。
  event: 'purchase', // 事件代码，表示购买。
  price: 149.95 // 本次转化金额。
}); // 完成本次调用。`},
  {id:'ctPythonPostback',filename:'postback.py',language:'Python',code:`import requests  # 导入 HTTP 请求库。


def postback(domain, token, event, price=None):  # 定义回传函数，金额可选。
    params = {'token': token, 'event': str(event)}  # 写入追踪 Token 和事件代码。
    if price is not None:  # 有金额时才添加 price。
        params['price'] = f"{float(price):.2f}"  # 金额保留两位小数。
    try:  # 尝试发送回传。
        requests.get(f"https://{domain}/tracking/action.json", params=params, timeout=3)  # 发送 GET 请求，设置 3 秒超时。
    except Exception:  # 捕获发送请求时抛出的异常。
        pass  # 示例忽略异常，不做重试。


postback('stats.54ads.com', 'ABC123', 'purchase', 149.95)  # 示例：回传一笔金额为 149.95 的购买。`},
  {id:'ctPhpPostback',filename:'postback.php',language:'PHP',code:`<?php // 开始 PHP 代码。
function postback($domain, $token, $event, $price = null) { // 定义回传函数，金额可选。
  $params = ['token' => $token, 'event' => (string) $event]; // 写入追踪 Token 和事件代码。
  if (!is_null($price)) { // 有金额时才添加 price。
    $params['price'] = number_format((float) $price, 2, '.', ''); // 金额保留两位小数，不加千分位。
  } // 金额参数处理结束。
  $url = 'https://' . $domain . '/tracking/action.json?' . http_build_query($params); // 拼接回传地址与查询参数。
  @file_get_contents($url); // 发送 GET 请求，@ 抑制请求失败时的警告。
} // 回传函数结束。

postback('stats.54ads.com', 'ABC123', 'purchase', 149.95); // 示例：回传一笔金额为 149.95 的购买。`}
 ];
 return `<section class="ct-server-code-examples" aria-labelledby="ctServerCodeTitle">
 <h5 id="ctServerCodeTitle">服务器示例代码</h5>
 ${examples.map(({id,filename,language,code})=>`<section class="ct-code-block ct-server-code-card" aria-labelledby="${id}Label">
 <div class="ct-code-toolbar"><div class="ct-ide-file"><h6 id="${id}Label">${language}</h6><span class="ct-ide-language">${filename}</span></div><button type="button" class="btn btn-ghost btn-sm" ${code?`onclick="ConversionTracking.copy('${id}')"`:'disabled'} aria-label="复制 ${language} 代码">${svg(I.copy)}复制代码</button></div>
 ${code?`<pre id="${id}" class="ct-code ct-static-code ct-server-code" tabindex="0" aria-labelledby="${id}Label"><code>${renderServerCode(code)}</code></pre>`:'<div class="ct-server-code-placeholder">示例代码待补充</div>'}
 </section>`).join('')}
 </section>`;
}
C.copy=async function(id){
 const el=$(id);if(!el)return;const value=el.value??el.textContent;let copied=false;
 try{await navigator.clipboard.writeText(value);copied=true;}catch{
  const input=document.createElement('textarea');input.value=value;input.readOnly=true;input.style.position='fixed';input.style.left='-9999px';document.body.append(input);
  try{input.select();copied=document.execCommand('copy');}catch{}finally{input.remove();el.focus?.({preventScroll:true});}
 }
 A.toast(copied?'已复制':'复制失败，请手动选择并复制内容',copied?'ok':'warn');
};

C.renderEvents=function(s){
 const example=s.events.find(event=>event.code==='register'&&event.enabled)||s.events.find(event=>event.enabled);
 return `<div class="card"><div class="card-head"><div><h3>事件管理</h3></div><div class="spacer"></div><button type="button" class="btn btn-ghost" id="ctIntegrationHelpStart" onclick="ConversionTracking.openIntegrationHelp()">${svg(I.help||I.link)}接入帮助</button><button type="button" class="btn btn-primary" onclick="ConversionTracking.editEvent()">${svg(I.plus)}新增事件</button></div><div class="table-wrap"><table class="ct-events"><thead><tr><th>事件名称 / 事件代码</th><th>事件类型</th><th>已计入</th><th>状态</th><th>操作</th></tr></thead><tbody>${s.events.map(e=>`<tr><td><b>${esc(e.name)}</b><div class="cell-sub">${esc(e.code)}</div></td><td>${esc(Object.hasOwn(types,e.type||e.code)?types[e.type||e.code]:'自定义事件')}</td><td>${s.conversions.filter(r=>r.event===e.code).length}</td><td><span class="badge ${e.enabled?'green':'gray'}">${e.enabled?'已启用':'已停用'}</span></td><td><div class="ct-row-actions"><button class="btn btn-ghost btn-sm" data-ct-edit="${esc(e.id)}">编辑</button><button class="btn btn-ghost btn-sm" data-ct-toggle="${esc(e.id)}">${e.enabled?'停用':'启用'}</button><button type="button" class="btn btn-ghost btn-sm" data-ct-delete="${esc(e.id)}">删除</button></div></td></tr>`).join('')||'<tr><td colspan="5"><div class="ct-empty">暂无事件，可点击「新增事件」添加。</div></td></tr>'}</tbody></table></div>${example?`<div class="card-pad"><p class="cell-sub">例如，<code>event=${esc(example.code)}</code> 表示${esc(example.name)}。</p></div>`:''}</div>`;
};
function bindEventRows(){
 document.querySelectorAll('[data-ct-edit]').forEach(b=>b.onclick=()=>C.editEvent(b.dataset.ctEdit));
 document.querySelectorAll('[data-ct-toggle]').forEach(b=>b.onclick=()=>C.toggleEvent(b.dataset.ctToggle));
 document.querySelectorAll('[data-ct-delete]').forEach(b=>b.onclick=()=>C.confirmDeleteEvent(b.dataset.ctDelete));
}
const after=A.after_conversions;A.after_conversions=function(){after.call(this);if(C.tab==='events')bindEventRows();if(C.tab==='logs')C.bindLogRows();};
C.editEvent=function(id){
 const s=state();if(!s)return;const e=s.events.find(r=>r.id===id);if(id&&!e)return;
 C.editor={owner:s.owner,id:id||null};
 const eventType=e?(e.type||(Object.hasOwn(types,e.code)?e.code:'custom')):'';
 A.modal(`<div class="modal-head"><div><h3>${e?'编辑转化事件':'新增事件'}</h3></div><div class="spacer"></div><button class="icon-btn" aria-label="关闭" onclick="App.closeModal()">×</button></div>
 <form class="ct-dialog" onsubmit="event.preventDefault();ConversionTracking.saveEvent()">
   <div class="modal-body">
     <div class="field"><label for="ctEventType">事件类型</label>
       <select id="ctEventType" class="select" ${e?'disabled':'required'} onchange="ConversionTracking.syncEventType()">
         ${options([['','请选择事件类型'],...Object.entries(types),['custom','自定义事件']],eventType)}
       </select>
     </div>
     ${field('ctEventName','展示名称',e?.name||'','required maxlength="40" placeholder="例如：首次购买"')}
     ${field('ctEventCode','事件代码',e?.code||'',e?'readonly':'required maxlength="80" autocomplete="off" placeholder="例如：first_purchase"')}
     <label class="ct-toggle"><input type="checkbox" id="ctEventEnabled" ${!e||e.enabled?'checked':''}>启用此事件</label>
     <p class="cell-sub" style="margin-top:14px">回传时将事件代码填入 event 参数。事件代码保存后不可更改。</p>
     <p class="ct-error" id="ctEventError" role="alert"></p>
   </div>
   <div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">取消</button><button class="btn btn-primary" type="submit">保存事件</button></div>
 </form>`);
 $(e?'ctEventName':'ctEventType').focus();
};
C.syncEventType=function(){
 const type=$('ctEventType').value;
 const name=$('ctEventName');
 if(!name.value.trim()||name.value===name.dataset.typeName)name.value=types[type]||'';
 name.dataset.typeName=types[type]||'';
 $('ctEventCode').placeholder=Object.hasOwn(types,type)?`例如：${type}_complete`:'例如：first_purchase';
 $('ctEventError').textContent='';
};
C.saveEvent=function(){
 if(!C.editor||!guard(C.editor.owner))return;
 const s=state(),old=s.events.find(e=>e.id===C.editor.id);
 if(C.editor.id&&!old)return error('ctEventError','该事件已发生变化，请关闭后重新打开。');
 const type=old?(old.type||(Object.hasOwn(types,old.code)?old.code:'custom')):$('ctEventType').value;
 if(type!=='custom'&&!Object.hasOwn(types,type))return error('ctEventError','请选择事件类型。');
 const code=old?.code||$('ctEventCode').value.trim();
 const name=$('ctEventName').value.trim();
 const alias=old?.alias||code;
 const validIdentifier=/^[a-zA-Z0-9_.:-]{1,80}$/;
 const wasDeleted=value=>deletedEvents(s).some(event=>eventMatches(event,value));
 if(!old&&!validIdentifier.test(code))return error('ctEventError','事件代码须为 1–80 位字母、数字、下划线、点、冒号或短横线。');
 if(!old&&resolveEvent(s,code))return error('ctEventError','该事件代码已被使用，请更换。');
 if(!old&&wasDeleted(code))return error('ctEventError','该事件代码已用于历史事件，请使用新的代码。');
 if(!name||name.length>40)return error('ctEventError','请输入 1–40 个字符的展示名称。');
 const item={id:old?.id||uuid(),type,code,name,alias,enabled:$('ctEventEnabled').checked};
 if(old)Object.assign(old,item);
 else s.events.push(item);
 persist(s);C.editor=null;A.closeModal();redraw();A.toast('转化事件已保存');
};
C.toggleEvent=function(id){if(!guard(C.context))return;const s=state(),e=s.events.find(x=>x.id===id);if(!e)return;e.enabled=!e.enabled;persist(s);redraw();A.toast(e.enabled?'事件已启用':'事件已停用，历史数据保留');};
C.confirmDeleteEvent=function(id){
 if(!guard(C.context))return;
 const s=state(),event=s.events.find(item=>item.id===id);
 if(!event)return;
 A.modal(`<div class="modal-head"><div><h3>删除事件</h3><p>${esc(event.name)} · ${esc(event.code)}</p></div></div>
 <form data-owner="${esc(s.owner)}" data-id="${esc(event.id)}" onsubmit="event.preventDefault();ConversionTracking.deleteEvent(this.dataset.owner,this.dataset.id)">
   <div class="modal-body"><p>删除后，新回传将无法匹配此事件。已有的转化和回传记录会保留。</p><p>使用此事件的广告组需要重新选择转化目标。</p></div>
   <div class="modal-foot"><button type="button" class="btn btn-ghost" id="ctCancelEventDeletion" onclick="App.closeModal()">取消</button><button type="submit" class="btn btn-danger">确认删除</button></div>
 </form>`);
 $('ctCancelEventDeletion').focus();
};
C.deleteEvent=function(expectedOwner,id){
 if(!guard(expectedOwner))return;
 const s=state(),event=s.events.find(item=>item.id===id);
 if(!event){A.closeModal();redraw();return;}
 s.deletedEvents=[...deletedEvents(s),{code:event.code,name:event.name,alias:event.alias}];
 s.events=s.events.filter(item=>item.id!==id);
 persist(s);C.editor=null;A.closeModal();redraw();A.toast('事件已删除');
};

function filtered(s){const f=C.filter;return s.logs.filter(r=>(!f.status||r.status===f.status)&&(!f.event||r.event===f.event)&&(!f.query||[r.clickId,r.conversionId,r.event,r.eventName,r.params?.event,r.params?.action_type,r.code,r.message].some(v=>String(v).toLowerCase().includes(f.query.toLowerCase()))));}
C.renderLogs=function(s){
 const rows=filtered(s),pages=Math.max(1,Math.ceil(rows.length/10));C.page=Math.max(1,Math.min(C.page,pages));
 return `<div class="card"><div class="card-head"><div><h3>回传日志</h3><p>本地历史记录 · 按接收时间排序 · 接入标识已隐藏</p></div><div class="spacer"></div><button class="btn btn-ghost" onclick="ConversionTracking.exportLogs()">${svg(I.download)}导出 CSV</button></div><form class="ct-filters" onsubmit="event.preventDefault();ConversionTracking.filterLogs()"><div class="field"><label for="ctLogStatus">处理结果</label><select class="select" id="ctLogStatus">${options([['','全部结果'],...Object.entries(statuses).map(([id,v])=>[id,v[0]])],C.filter.status)}</select></div><div class="field"><label for="ctLogEvent">标准事件</label><select class="select" id="ctLogEvent">${options([['','全部事件'],...C.logEventOptions(s)],C.filter.event)}</select></div><div class="field" style="flex:2"><label for="ctLogQuery">点击 ID / 转化 ID / 事件 / 错误原因</label><input class="input" id="ctLogQuery" placeholder="输入关键词" value="${esc(C.filter.query)}"></div><button type="submit" class="btn btn-primary">查询</button><button type="button" class="btn btn-ghost" onclick="ConversionTracking.resetFilters()">重置</button></form><div class="table-wrap"><table class="ct-logs"><thead><tr><th>接收时间</th><th>转化 ID / 点击 ID</th><th>事件 / 标准代码</th><th>结果</th><th>HTTP</th><th>处理说明</th><th>操作</th></tr></thead><tbody>${rows.slice((C.page-1)*10,C.page*10).map(r=>`<tr><td style="white-space:nowrap">${time(r.receivedAt)}</td><td><code class="ct-id" title="${esc(r.conversionId)}">${esc(r.conversionId||'基础请求')}</code><code class="ct-id cell-sub" title="${esc(r.clickId)}">${esc(r.clickId||'未提供点击 ID')}</code></td><td>${esc(r.eventName||s.events.find(e=>e.code===r.event)?.name||r.event||'—')}<code class="cell-sub ct-log-event">${esc(r.event||'')}</code></td><td style="white-space:nowrap">${pill(r.status)}</td><td>${r.http}</td><td style="max-width:260px;font-size:12px">${esc(r.message)}</td><td><button class="btn btn-ghost btn-sm" data-ct-log="${esc(r.id)}">详情</button></td></tr>`).join('')||`<tr><td colspan="7"><div class="ct-empty"><b>${s.logs.length?'没有匹配的回传记录':'暂无回传记录'}</b><p>${s.logs.length?'请调整筛选条件。':'当前浏览器暂无历史回传。正式接入后，可在这里确认 DSP 是否收到并计入转化。'}</p></div></td></tr>`}</tbody></table></div><div class="ct-pagination"><span>共 ${rows.length} 条 · 第 ${C.page} / ${pages} 页</span><button class="btn btn-ghost btn-sm" onclick="ConversionTracking.changePage(-1)" ${C.page===1?'disabled':''}>上一页</button><button class="btn btn-ghost btn-sm" onclick="ConversionTracking.changePage(1)" ${C.page===pages?'disabled':''}>下一页</button></div></div>`;
};
C.bindLogRows=function(){document.querySelectorAll('[data-ct-log]').forEach(b=>b.onclick=()=>C.logDetail(b.dataset.ctLog));};
C.filterLogs=function(){C.filter={status:$('ctLogStatus').value,event:$('ctLogEvent').value,query:$('ctLogQuery').value.trim()};C.page=1;redraw();};
C.resetFilters=function(){C.filter={status:'',event:'',query:''};C.page=1;redraw();};
C.changePage=function(delta){C.page+=delta;redraw();};
C.logDetail=function(id){
 const r=state()?.logs.find(l=>l.id===id);if(!r)return;
 A.modal(`<div class="modal-head"><div><h3>回传处理详情</h3><p>${time(r.receivedAt)} · 本地模拟</p></div><div class="spacer"></div><button class="icon-btn" aria-label="关闭" onclick="App.closeModal()">×</button></div><div class="modal-body"><dl class="ct-detail-grid">${[['处理结果',statuses[r.status][0]],['计入转化',r.counted?'是，本次增加 1 笔':'否，本次增加 0 笔'],['响应状态','HTTP '+r.http+' · '+r.code],['处理原因',r.message],['标准代码',r.event||'未识别'],['识别事件',r.eventName||C.eventLabels()[r.event]||r.event||'未识别'],['配置的接入方式',r.source==='mmp'?(r.provider||'第三方 MMP'):'广告主服务器直连'],['当时窗口',r.windowDays+' 天'],['点击时间',r.click?time(r.click.at):'未关联'],['转化发生时间',Number.isFinite(r.eventAt)?time(r.eventAt):'未提供或格式错误'],['关联媒体',r.click?r.click.source+' / '+r.click.app:'未关联']].map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="cell-sub" style="margin-bottom:8px">接收参数（接入标识已隐藏）</p><pre class="ct-code">${esc(JSON.stringify(r.params,null,2))}</pre>${r.localContext?'<p class="cell-sub" style="margin:18px 0 8px">本地校验信息（不属于基础 Postback 参数）</p><pre class="ct-code">'+esc(JSON.stringify(r.localContext,null,2))+'</pre>':''}</div><div class="modal-foot"><button class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`,true);
};
C.exportLogs=function(){
 const s=state();if(!s)return;const rows=filtered(s);if(!rows.length)return A.toast('当前没有可导出的记录','warn');
 const csvCell=v=>'"'+String(v??'').replace(/^[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"';
 const data=[['接收时间','广告主主体','转化 ID','追踪 Token','标准代码','事件名称','处理结果','HTTP 状态','业务代码','是否计入','处理说明'],...rows.map(r=>[time(r.receivedAt),s.owner,r.conversionId,r.clickId,r.event,r.eventName||C.eventLabels()[r.event]||'',statuses[r.status][0],r.http,r.code,r.counted?'是':'否',r.message])];
 const url=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'})),a=document.createElement('a');a.href=url;a.download='Admarq-回传日志.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);A.toast('已导出当前筛选结果');
};
C.simulationHooks={state,persist,guard,redraw,resolveEvent,endpoint:ENDPOINT};
window.addEventListener('storage',e=>{const subject=owner();if(subject&&e.key===key(subject)&&A.cur==='conversions')redraw();});
})();
