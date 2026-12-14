/* 纯本地联调引擎：只更新传入草稿，由页面保存；不会发送网络请求。 */
(()=>{
'use strict';
const MAX_LOGS=500,MAX_CLICKS=5000,DAY=24*60*60*1000;
const id=prefix=>prefix+crypto.randomUUID();
const text=(value,max=256)=>String(value??'').trim().slice(0,max);
const clone=value=>JSON.parse(JSON.stringify(value));
const deviceKeys=['idfa','gaid','oaid','ip','ua'];
const fieldNames={idfa:'IDFA',gaid:'GAID',oaid:'OAID',ip:'用户 IP',ua:'用户 UA'};
function trafficFrom(record){return window.ConversionTraffic?.from(record)||(record?.traffic?clone(record.traffic):null);}
function callbackFields(payload){
 const result={},nested=payload.device&&typeof payload.device==='object'&&!Array.isArray(payload.device)?payload.device:{};
 for(const name of deviceKeys){
  const parent=Object.prototype.hasOwnProperty.call(nested,name)?nested:Object.prototype.hasOwnProperty.call(payload,name)?payload:null;if(!parent)continue;
  const raw=parent[name],object=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:null;
  const value=text(object?object.value:raw,name==='ua'?1024:name==='ip'?80:256);
  const status=object&&['provided','not_provided','not_applicable','restricted'].includes(object.status)?object.status:value?'provided':'not_provided';
  result[name]={value:status==='provided'?value:'',status:status==='provided'&&!value?'not_provided':status,reason:text(object?.reason||(!value?'回传未提供此字段。':''),300),source:'callback'};
 }
 return result;
}
function deviceNotes(traffic,callbackDevice,matched=true){
 const notes=[];
 if(!traffic&&matched)notes.push({field:'traffic',code:'MISSING_CLICK_TRAFFIC',message:'历史点击未保存媒体与设备快照，按未提供展示。'});
 for(const name of deviceKeys){
  const original=traffic?.device?.[name],extra=callbackDevice[name],label=fieldNames[name];
  if(traffic&&(!original||['not_provided','restricted'].includes(original.status)))notes.push({field:name,code:'CLICK_DEVICE_UNAVAILABLE',message:`点击侧${original?.status==='restricted'?'受限，未获取':'未提供'} ${label}，不影响按有效 Token 关联。`});
  if(!extra)continue;
  if(extra.status!=='provided'){notes.push({field:name,code:'CALLBACK_DEVICE_UNAVAILABLE',message:`回传补充的 ${label} ${extra.status==='restricted'?'受限':extra.status==='not_applicable'?'不适用':'未提供'}，未覆盖点击侧信息。`});continue;}
  if(original?.status==='provided'&&String(original.value)!==extra.value)notes.push({field:name,code:'CALLBACK_DEVICE_CONFLICT',message:`回传补充的 ${label} 与点击侧记录不同；已保留点击侧信息。`});
  else if(original?.status==='not_applicable'||original?.status==='restricted')notes.push({field:name,code:'CALLBACK_DEVICE_NOT_APPLICABLE',message:`点击侧 ${label} ${original.status==='restricted'?'受限':'不适用'}；回传补充值作为独立信息保存。`});
  else if(!original||original.status!=='provided')notes.push({field:name,code:'CALLBACK_DEVICE_SUPPLEMENT',message:`点击侧未提供 ${label}；回传补充值作为独立信息保存。`});
 }
 return notes;
}
function checkState(s){
 if(!s||typeof s.owner!=='string'||!s.owner||!s.config||!['events','clicks','conversions','logs'].every(key=>Array.isArray(s[key])))throw new Error('联调数据无法读取，请刷新后重试。');
}
function timestamp(value,fallback){
 if(value===undefined)return fallback;
 if(typeof value==='number')return value;
 if(typeof value==='string'&&value.trim())return Date.parse(value);
 return NaN;
}
function createClick(s,options={}){
 checkState(s);
 const now=timestamp(options.now,Date.now());if(!Number.isFinite(now)||now<0)throw new Error('测试点击时间无效。');
 const T=window.ConversionTraffic,selected=T?.sample(options.sampleId||T.samples[0]?.id);
 if(options.sampleId&&!selected)throw new Error('所选媒体样例已变化，请重新选择。');
 const traffic=selected?.traffic?clone(selected.traffic):null;
 const token=id('clk_'),click={id:token,token,owner:s.owner,at:now,source:text(options.source||traffic?.ssp?.name||'联调媒体',80),app:text(options.app||traffic?.media?.name||'联调演示应用',120),...(traffic?{traffic}:{} )};
 s.clicks.unshift(click);s.clicks=s.clicks.slice(0,MAX_CLICKS);return click;
}
function process(s,payload={},context={}){
 checkState(s);
 const receivedAt=timestamp(context.receivedAt,Date.now());if(!Number.isFinite(receivedAt)||receivedAt<0)throw new Error('请求接收时间无效。');
 const rawToken=String(payload.token??'').trim(),rawEvent=String(payload.event??'').trim();
 const token=text(rawToken),eventValue=text(rawEvent,80),conversionId=text(context.conversionId,128),eventAt=timestamp(context.eventAt,receivedAt);
 const event=s.events.find(item=>item.code===rawEvent||item.alias===rawEvent);
 const click=s.clicks.find(item=>(item.id===rawToken||item.token===rawToken)&&(!item.owner||item.owner===s.owner));
 const traffic=trafficFrom(click),callbackDevice=callbackFields(payload),notes=deviceNotes(traffic,callbackDevice,!!click);
 const server=context.serverRequest&&typeof context.serverRequest==='object'?context.serverRequest:null;
 const days=Number(s.config.windowDays),windowDays=Number.isFinite(days)&&days>0?days:7;
 const hasPrice=payload.price!==undefined&&payload.price!==null&&payload.price!=='';
 const rawPrice=hasPrice?String(payload.price).trim():'';
 const params={token:rawToken?'••••••••':'',event:eventValue};if(hasPrice)params.price=rawPrice.slice(0,80);
 const log={id:id('log_'),owner:s.owner,receivedAt,status:'rejected',http:400,code:'INVALID_REQUEST',counted:false,
  clickId:token,conversionId,event:event?.code||eventValue,eventName:event?.name||'',message:'请求参数无效，本次未计入。',params,
  source:s.config.source==='mmp'?'mmp':'direct',provider:s.config.provider||'',windowDays,eventAt,
  ...(click?{click:clone(click)}:{}),...(traffic?{traffic:clone(traffic)}:{}),
  ...(Object.keys(callbackDevice).length?{callbackDevice}:{}),...(server?{serverRequest:{ip:text(server.ip,80),ua:text(server.ua,1024)}}:{}),deviceNotes:notes,
  localContext:{conversionId,eventAt:Number.isFinite(eventAt)?eventAt:null,receivedAt}};
 function finish(status,http,code,message){
  Object.assign(log,{status,http,code,message,counted:status==='accepted'});s.logs.unshift(log);s.logs=s.logs.slice(0,MAX_LOGS);return log;
 }
 const reject=(http,code,message)=>finish('rejected',http,code,message);
 if(!rawToken)return reject(400,'MISSING_TOKEN','缺少追踪 Token，请先准备测试点击。');
 if(rawToken.length>256)return reject(400,'INVALID_TOKEN','追踪 Token 格式无效，本次未计入。');
 if(!click)return reject(404,'UNKNOWN_CLICK','追踪 Token 未找到对应点击，本次未计入。');
 if(!rawEvent)return reject(400,'MISSING_EVENT','缺少转化事件，请选择需要测试的事件。');
 if(rawEvent.length>80||!event)return reject(400,'UNKNOWN_EVENT','转化事件未配置，请到「事件管理」核对事件代码或外部事件名称。');
 if(event.enabled!==true)return reject(403,'EVENT_DISABLED','该转化事件已停用，请启用后重新测试。');
 if(!conversionId||String(context.conversionId??'').trim().length>128)return reject(400,'INVALID_CONVERSION_ID','本轮联调标识无效，请开始新一轮联调。');
 if(!Number.isFinite(eventAt)||eventAt<0)return reject(400,'INVALID_EVENT_TIME','转化发生时间无效，本次未计入。');
 if(!Number.isFinite(click.at)||click.at<0)return reject(400,'INVALID_CLICK_TIME','测试点击时间无效，请开始新一轮联调。');
 if(eventAt<click.at)return reject(400,'BEFORE_CLICK','转化发生时间早于广告点击，本次未计入。');
 if(eventAt>receivedAt)return reject(400,'FUTURE_EVENT','转化发生时间晚于当前接收时间，本次未计入。');
 if(eventAt-click.at>windowDays*DAY)return reject(400,'OUTSIDE_WINDOW','转化超出点击归因有效期，本次未计入。');
 let price;
 if(hasPrice){
  if(!/^\d+(?:\.\d{1,2})?$/.test(rawPrice)||!Number.isFinite(Number(rawPrice))||!Number.isSafeInteger(Math.round(Number(rawPrice)*100)))return reject(400,'INVALID_PRICE','转化金额需为非负数字，最多保留两位小数。');
  price=Number(rawPrice);params.price=price.toFixed(2);
 }
 if(s.conversions.some(item=>item.conversionId===conversionId&&(!item.owner||item.owner===s.owner)))return finish('duplicate',200,'DUPLICATE_CONVERSION','本轮转化已计入，重复回传不会再次增加转化数。');
 s.conversions.push({id:id('conv_'),owner:s.owner,conversionId,clickId:click.id,event:event.code,eventName:event.name,eventAt,receivedAt,source:log.source,...(hasPrice?{price}:{}),click:clone(click),...(traffic?{traffic:clone(traffic)}:{})});
 return finish('accepted',200,'OK','已匹配广告点击并计入转化，可在转化事件和回传日志中查看。');
}
window.ConversionSimulation={createClick,process};
})();
