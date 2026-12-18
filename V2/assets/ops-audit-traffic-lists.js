/* 审核中的计划、广告组各自展示只读名单配置。 */
(() => {
'use strict';
const A=App,D=DB;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ids=values=>[...new Set((Array.isArray(values)?values:[]).filter(value=>typeof value==='string'&&value))];
function configuration(task){
 const creative=task.deliverySnapshot||(D.creatives||[]).find(row=>row.id===task.adId)||(D.ads||[]).find(row=>row.id===task.adId)||{};
 const plan=task.campaignSnapshot||(D.campaigns||[]).find(row=>row.id===(task.campaignId||creative.camp||creative.campaignId))||{};
 const group=task.groupSnapshot||(D.adGroups||[]).find(row=>row.id===creative.groupId)||{};
 const planIds=ids([plan.id,plan.dspCampaignId,task.campaignId,creative.camp,creative.campaignId]);
 const groupIds=ids([group.id,group.dspGroupId,creative.groupId,A.auditGroupInfo?.(task)?.id]);
 const advertiserId=task.advId||plan.advertiserId;
 const advertiser=window.OpsTrafficLists?.advertisers().find(row=>row.id===advertiserId||row.aliases.includes(advertiserId));
 const owner=advertiser?.storageId||(D.advertisers||[]).find(row=>row.id===advertiserId)?.advertiserSubjectId||plan.advertiserSubjectId||advertiserId;
 let rows=null;
 if(owner)try{const data=JSON.parse(localStorage.getItem('admarq-traffic-lists-v1:'+encodeURIComponent(owner))||'null');if(data?.version===1&&Array.isArray(data.rows))rows=data.rows;}catch{}
 const selected=(field,aliases,fallback)=>rows?ids(rows.filter(row=>Array.isArray(row[field])&&row[field].some(id=>aliases.includes(id))).map(row=>row.id)):ids(fallback);
 return {owner,planIds,groupIds,byId:new Map((rows||[]).map(row=>[row.id,row])),planLists:selected('campaignIds',planIds,plan.trafficListIds),groupLists:selected('groupIds',groupIds,group.trafficListIds)};
}
function selection(task,scope){
 const context=configuration(task),isGroup=scope==='group';
 return {...context,selected:isGroup&&context.groupLists.length?context.groupLists:context.planLists,label:isGroup?(context.groupLists.length?'本组独立生效':'继承广告计划'):'已选择'};
}
A.auditTrafficListField=function(task,scope){
 const {selected,label}=selection(task,scope),isGroup=scope==='group';
 return `<div class="wide audit-inline-lists" data-audit-list-scope="${isGroup?'group':'campaign'}"><dt>黑白名单</dt><dd>${selected.length?`<button type="button" class="audit-level-list-status audit-list-count-link" data-task="${esc(task.taskId)}" data-scope="${isGroup?'group':'campaign'}" onclick="App.openAuditTrafficLists(this.dataset.task,this.dataset.scope)" aria-haspopup="dialog" aria-label="${esc(label)} ${selected.length} 个名单，点击查看">${label} ${selected.length} 个名单</button>`:'<p class="audit-level-list-empty">未选择黑白名单</p>'}</dd></div>`;
};
A.openAuditTrafficLists=function(taskId,scope){
 const task=(D.audits||[]).find(row=>row.taskId===taskId);
 if(!task)return;
 const {byId,selected,label}=selection(task,scope);
 const categories=window.TrafficListStore?.categories||{};
 const rows=selected.map(id=>{
  const row=byId.get(id),type=row?.type==='block'?'黑名单':row?.type==='allow'?'白名单':'—';
  return `<tr><td>${esc(row?.name||id)}</td><td>${type}</td><td>${esc(categories[row?.category]||'—')}</td><td class="num">${Array.isArray(row?.items)?row.items.length.toLocaleString('zh-CN'):'—'}</td></tr>`;
 }).join('');
 this.modal(`<div class="modal-head"><div><h3 id="auditSelectedListsTitle">${scope==='group'?'广告组':'广告计划'}黑白名单</h3><p>${esc(label)} ${selected.length} 个名单</p></div><div class="spacer"></div><button type="button" class="icon-btn" aria-label="关闭名单列表" onclick="App.closeModal()">×</button></div><div class="modal-body audit-selected-lists"><div class="audit-selected-lists-scroll"><table><thead><tr><th scope="col">名单名称</th><th scope="col">类型</th><th scope="col">类别</th><th scope="col" class="num">项目数</th></tr></thead><tbody>${rows||'<tr><td colspan="4">未选择黑白名单</td></tr>'}</tbody></table></div></div><div class="modal-foot"><button type="button" class="btn btn-primary" onclick="App.closeModal()">关闭</button></div>`,true);
 const modal=document.querySelector('#modalMask .modal');
 modal?.setAttribute('role','dialog');modal?.setAttribute('aria-modal','true');modal?.setAttribute('aria-labelledby','auditSelectedListsTitle');
};
// 已有审核演示中的单条配置补足到三条，仅迁移一次；后续增删保持用户配置。
const load=A.load;
A.load=function(...args){
 const result=load.apply(this,args);
 if(D.auditMultiListDemoVersion===1)return result;
 const templates=[
  ['优质发布商白名单','allow','publisher',['PUB-10001','PUB-10002','PUB-10003']],
  ['低效站点排除名单','block','domain',['low-quality.example.com','ads-test.example.com']],
  ['异常流量 IP 黑名单','block','ip',['192.0.2.18','192.0.2.66','2001:db8::20']]
 ];
 for(const task of D.audits||[]){
  const context=configuration(task);
  if(!context.owner)continue;
  const key='admarq-traffic-lists-v1:'+encodeURIComponent(context.owner);
  let data;
  try{data=JSON.parse(localStorage.getItem(key)||'null');}catch{continue;}
  if(data?.version!==1||!Array.isArray(data.rows))continue;
  let changed=false;
  for(const [field,aliases,chosen] of [['campaignIds',context.planIds,context.planLists],['groupIds',context.groupIds,context.groupLists]]){
   if(!aliases.length||!chosen.length||chosen.length>=3)continue;
   let remaining=3-chosen.length;
   for(let i=0;i<templates.length&&remaining;i++){
    const id='BL-AUDIT-MULTI-'+(i+1);
    if(chosen.includes(id))continue;
    let row=data.rows.find(row=>row.id===id);
    if(!row){const [name,type,category,items]=templates[i];row={id,name,type,category,items,campaignIds:[],groupIds:[],groupByCampaign:false,visibility:'shared',createdBy:'admin',createdAt:'2026-12-18T02:00:00Z',updatedAt:'2026-12-18T02:00:00Z'};data.rows.push(row);}
    row[field]=ids([...(row[field]||[]),aliases[0]]);
    remaining--;changed=true;
   }
  }
  if(changed)localStorage.setItem(key,JSON.stringify(data));
 }
 D.auditMultiListDemoVersion=1;this.save();return result;
};
})();
