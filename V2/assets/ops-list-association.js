/* 名单的统一关联选择器：表单入口确认回填草稿，列表入口确认保存关联。 */
(()=>{
'use strict';
const S=window.TrafficListStore,$=id=>document.getElementById(id);if(!S)return;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ids=values=>[...new Set(Array.isArray(values)?values.filter(value=>typeof value==='string'&&value):[])];
const labels={active:'投放中',paused:'已暂停',draft:'草稿',review:'审核中',ended:'已结束'};
const pageSize=8;let session=null;
const number=value=>Number.isFinite(Number(value))?Number(value).toLocaleString('en-US',{maximumFractionDigits:2}):'—';
const money=value=>Number.isFinite(value)?'$'+value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
const today=()=>new Date().toISOString().slice(0,10);
function fieldHTML(row){return `<section class="bl-assoc-entry bl-wide" aria-labelledby="blAssociationTitle"><div class="bl-assoc-entry-head"><h3 id="blAssociationTitle">关联投放</h3><button type="button" class="btn btn-ghost btn-sm" id="blAssociationToggle" onclick="ListAssociationPicker.open()">关联广告计划 / 广告组</button></div><input type="hidden" id="blAssociationValue" value="${esc(JSON.stringify({campaignIds:ids(row.campaignIds),groupIds:ids(row.groupIds)}))}"><p class="bl-association-note" id="blAssociationCount"></p><div class="bl-assoc-tags" id="blAssociationTags"></div></section>`;}
function read(){
  try{const data=JSON.parse($('blAssociationValue').value);if(!Array.isArray(data.campaignIds)||!Array.isArray(data.groupIds)||[...data.campaignIds,...data.groupIds].some(value=>typeof value!=='string'||!value))return null;return {campaignIds:ids(data.campaignIds),groupIds:ids(data.groupIds)};}catch{return null;}
}
function renderField(){
  const value=read();if(!value||!$('blAssociationTags'))return;
  $('blAssociationCount').textContent=`已关联 ${value.campaignIds.length} 个广告计划、${value.groupIds.length} 个广告组`;
  const tags=[];
  for(const [kind,values,pool] of [['计划',value.campaignIds,S.campaignPool()],['广告组',value.groupIds,S.groupPool()]])for(const id of values){const item=pool.find(row=>row.id===id);tags.push(`<span class="bl-assoc-tag"><span class="tiny">${kind}</span><b>${esc(item?.name||'已不可用')}</b><small>${esc(id)}</small></span>`);}
  $('blAssociationTags').innerHTML=tags.join('')||'<span class="cell-sub">暂未关联投放</span>';
}
function surface(){
  let dialog=$('blAssociationDialog');if(dialog)return dialog;
  dialog=document.createElement('dialog');dialog.id='blAssociationDialog';dialog.className='bl-association-dialog';dialog.setAttribute('aria-labelledby','blAssocTitle');
  dialog.addEventListener('cancel',event=>{event.preventDefault();cancel();});dialog.addEventListener('close',()=>{if(dialog.open)return;session=null;});document.body.appendChild(dialog);return dialog;
}
function listRecord(id){return S.read().rows.find(row=>row.id===id&&S.canSee(row));}
function isCurrent(){
  if(!session||S.ownerId()!==session.owner)return false;
  if(session.mode==='allocation')return session.isValid?.()===true;
  if(session.mode==='list'){try{return !!listRecord(session.listId);}catch{return false;}}
  return $('blEditor')===session.form&&session.form.dataset.owner===session.owner&&session.form.isConnected&&session.form.closest('dialog')?.open===true;
}
function open(){
  const value=read(),form=$('blEditor');if(!value||!form||form.dataset.owner!==S.ownerId())return App.toast('账户或名单表单已变更，请重新打开','warn');
  start(value,{mode:'form',form});
}
function openForList(id){
  if(!S.ownerId())return App.toast('请先关联广告主主体','warn');
  try{const row=listRecord(id);if(!row)return App.toast('该名单已不存在或不可查看','warn');if(row.groupByCampaign===true){App.editTrafficList(id);window.ListGrouping?.openTargets();return;}start({campaignIds:ids(row.campaignIds),groupIds:ids(row.groupIds)},{mode:'list',listId:id,listName:row.name});}
  catch{App.toast('名单数据暂时无法读取，请刷新后重试','warn');}
}
function openTargets(value,context){if(typeof context?.onConfirm!=='function'||context.isValid?.()!==true)return;start(value,{...context,mode:'allocation'});}
function start(value,context){
  if($('blAssociationDialog')?.open)return App.toast('请先完成当前关联选择','warn');
  session={...context,owner:S.ownerId(),campaigns:new Set(value.campaignIds),groups:new Set(value.groupIds),planId:'',filters:new Map(),visible:[]};
  const grouped=context.mode==='allocation';
  const dialog=surface();dialog.innerHTML=`<header class="bl-assoc-head"><div><h2 id="blAssocTitle">${grouped?'选择广告计划 / 广告组':'关联广告计划 / 广告组'}</h2>${context.mode==='list'?`<p>名单：${esc(context.listName)} · ${esc(context.listId)}</p>`:''}<p>${grouped?'分别为选定对象配置名单项目；点击计划名称可下钻选择广告组。':'关联计划后，下属广告组会继承；点击计划名称可下钻，只选择指定广告组。'}</p></div><button type="button" class="icon-btn" onclick="ListAssociationPicker.cancel()" aria-label="关闭关联选择" title="关闭">${svg(I.x)}</button></header><div class="bl-assoc-body" id="blAssocBody"></div><footer class="bl-assoc-foot"><span id="blAssocSelectionCount" role="status"></span><button type="button" class="btn btn-ghost" onclick="ListAssociationPicker.cancel()">取消</button><button type="button" class="btn btn-primary" onclick="ListAssociationPicker.confirm()">${grouped?'确认选择':'确认关联'}</button></footer>`;
  if(!dialog.open)dialog.showModal();renderView();
}
function currentFilter(){const key=session.planId||'plans';if(!session.filters.has(key))session.filters.set(key,{query:'',status:'',issue:'',schedule:'',page:1});return session.filters.get(key);}
function parent(){return S.campaignPool().find(plan=>plan.id===session?.planId);}
function getIssue(item){
  const cp=session.planId?parent():item,ads=(DB.creatives||[]).filter(ad=>session.planId?ad.groupId===item.id:ad.camp===item.id);
  try{const controller=window.CampaignApp,result=session.planId?controller?.groupDeliveryIssue?.(item,cp,ads):controller?.unifiedPlanIssue?.(item,ads);if(result)return result;}catch{}
  if(cp?.status==='paused'||item.status==='paused')return {key:'paused',label:'已暂停',cls:'gray'};
  if(item.status==='ended'||(item.end||cp?.end)&&((item.end||cp?.end)<today()))return {key:'ended',label:'投放已结束',cls:'gray'};
  if((item.start||cp?.start)>today())return {key:'upcoming',label:'即将开始',cls:'blue'};
  return {key:'ready',label:'正常投放',cls:'green'};
}
function renderView(){
  if(!isCurrent())return;
  const group=!!session.planId,filter=currentFilter(),cp=parent();
  $('blAssocBody').innerHTML=`<nav class="bl-assoc-crumb" aria-label="关联层级">${group?`<button type="button" class="btn btn-ghost btn-sm bl-assoc-back" onclick="ListAssociationPicker.back()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 5-7 7 7 7M3 12h18"/></svg>返回广告计划</button><span>/</span><span aria-current="page">${esc(cp?.name||'计划已不可用')} · ${esc(session.planId)}</span>`:'<span aria-current="page">广告计划列表</span>'}</nav><div class="bl-assoc-selectedbar"><span>${session.mode==='allocation'?'计划与广告组可分别配置；广告组独立配置优先于所属计划。':'计划与广告组可分别关联；取消计划关联不会清除已单独选择的广告组。'}</span><button type="button" class="btn btn-ghost btn-sm" onclick="ListAssociationPicker.clear()">清空选择</button></div><div class="bl-assoc-list-heading"><div><h3>${group?'广告组列表':'投放列表'}</h3><span id="blAssocResultCount" role="status"></span></div><small>预算与花费单位：USD</small></div><form class="bl-assoc-filters" role="search" aria-label="筛选关联投放" onsubmit="event.preventDefault()"><label for="blAssocQuery"><span>${group?'搜索广告组':'搜索计划'}</span><input class="input" id="blAssocQuery" type="search" value="${esc(filter.query)}" placeholder="${group?'搜索组名称 / ID':'搜索计划名称 / ID'}" oninput="ListAssociationPicker.filter()"></label><label for="blAssocStatus"><span>${group?'广告组状态':'计划状态'}</span><select class="select" id="blAssocStatus" onchange="ListAssociationPicker.filter()"><option value="">全部状态</option>${Object.entries(labels).map(([key,label])=>`<option value="${key}"${filter.status===key?' selected':''}>${label}</option>`).join('')}</select></label><label for="blAssocIssue"><span>投放情况</span><select class="select" id="blAssocIssue" onchange="ListAssociationPicker.filter()"><option value="">全部投放情况</option>${[['ready','正常投放'],['upcoming','即将开始'],['paused','计划已暂停'],['group-paused','广告组已暂停'],['review','创意审核中'],['rejected','创意已驳回'],['no-creative','暂无可投创意'],['error','投放异常'],['ended','投放已结束']].map(([key,label])=>`<option value="${key}"${filter.issue===key?' selected':''}>${label}</option>`).join('')}</select></label><label for="blAssocSchedule"><span>投放时间</span><select class="select" id="blAssocSchedule" onchange="ListAssociationPicker.filter()">${[['','全部投放时间'],['running','当前排期中'],['upcoming','即将开始'],['ended','已结束']].map(([key,label])=>`<option value="${key}"${filter.schedule===key?' selected':''}>${label}</option>`).join('')}</select></label><button type="button" class="btn btn-ghost btn-sm" onclick="ListAssociationPicker.reset()">重置筛选</button></form><div class="bl-assoc-scroll" tabindex="0" role="region" aria-label="关联投放列表，可横向滚动"><table class="bl-assoc-table"><colgroup>${[44,240,90,118,92,92,100,78,76,76,82,82,104,104].map(width=>`<col style="width:${width}px">`).join('')}</colgroup><thead><tr><th><input type="checkbox" id="blAssocAll" aria-label="选择当前页${group?'广告组':'广告计划'}" onchange="ListAssociationPicker.selectPage(this.checked)"></th><th>${group?'广告组':'广告计划'}</th><th>状态</th><th>投放情况</th>${['预算','花费','剩余预算','曝光','点击','CTR','CPC','CPM'].map(label=>`<th class="num">${label}</th>`).join('')}<th>开始日期</th><th>结束日期</th></tr></thead><tbody id="blAssocRows"></tbody></table></div><div class="bl-assoc-pager" id="blAssocPager"></div><div id="blAssocUnavailable"></div><p id="blAssocError" class="bl-editor-error" role="alert"></p>`;
  renderRows();$('blAssocBody').scrollTop=0;
}
function metrics(item){
  const ads=(DB.creatives||[]).filter(ad=>session.planId?ad.groupId===item.id:ad.camp===item.id);
  const imps=ads.length?ads.reduce((sum,ad)=>sum+Number(ad.imps||0),0):Number(item.imps||0),clicks=ads.length?ads.reduce((sum,ad)=>sum+Number(ad.clicks||0),0):Number(item.clicks||0);
  const budget=Number(item.budget??item.totalBudget??item.dailyBudget??0),spend=typeof item.spend==='number'?item.spend:ads.length&&ads.every(ad=>typeof ad.spend==='number')?ads.reduce((sum,ad)=>sum+ad.spend,0):null;
  return [money(budget),money(spend),spend===null?'—':money(Math.max(0,budget-spend)),number(imps),number(clicks),imps?(clicks/imps*100).toFixed(2)+'%':'—',spend!==null&&clicks?money(spend/clicks):'—',spend!==null&&imps?money(spend/imps*1000):'—'];
}
function renderRows(focusId){
  if(!isCurrent())return;
  const group=!!session.planId,filter=currentFilter(),cp=parent(),selection=group?session.groups:session.campaigns,query=filter.query.trim().toLowerCase();
  const pool=group?S.eligibleGroups().filter(item=>item.camp===session.planId):S.eligibleCampaigns();
  const filtered=pool.filter(item=>{
    const start=item.start||(group?cp?.start:''),end=item.end||(group?cp?.end:''),issue=getIssue(item);
    const schedule=!filter.schedule||filter.schedule==='running'&&(!start||start<=today())&&(!end||end>=today())||filter.schedule==='upcoming'&&start>today()||filter.schedule==='ended'&&(item.status==='ended'||!!end&&end<today());
    return (!query||[item.name,item.id,item.alias].some(value=>String(value||'').toLowerCase().includes(query)))&&(!filter.status||item.status===filter.status)&&(!filter.issue||issue.key===filter.issue)&&schedule;
  });
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));filter.page=Math.min(Math.max(1,filter.page),pages);const start=(filter.page-1)*pageSize;
  session.visible=filtered.slice(start,start+pageSize);
  $('blAssocResultCount').textContent=`${filtered.length} 个${group?'广告组':'计划'}`;
  $('blAssocRows').innerHTML=session.visible.map(item=>{
    const issue=getIssue(item),inherited=group&&session.campaigns.has(item.camp);
    const name=group?`<b>${esc(item.name)}</b>`:`<button type="button" class="bl-assoc-name" data-id="${esc(item.id)}" onclick="ListAssociationPicker.drill(this.dataset.id)">${esc(item.name)}</button>`;
    return `<tr${selection.has(item.id)?' class="is-selected"':''}><td><input type="checkbox" value="${esc(item.id)}" aria-label="直接关联${group?'广告组':'广告计划'} ${esc(item.name)} ${esc(item.id)}"${selection.has(item.id)?' checked':''} onchange="ListAssociationPicker.toggle(this.value,this.checked)"></td><td>${name}<small class="bl-assoc-id">${esc(item.id)}</small>${inherited?`<span class="badge blue">${session.mode==='allocation'?'计划已选':'继承自计划'}</span>`:''}</td><td><span class="badge ${item.status==='active'?'green':'gray'}">${esc(labels[item.status]||'未设置')}</span></td><td><span class="badge ${esc(issue.cls||'gray')}">${esc(issue.label)}</span></td>${metrics(item).map(value=>`<td class="num">${value}</td>`).join('')}<td>${esc(item.start||(group?cp?.start:'')||'—')}</td><td>${esc(item.end||(group?cp?.end:'')||'长期投放')}</td></tr>`;
  }).join('')||'<tr><td colspan="14" class="bl-assoc-empty">暂无符合条件的记录，请调整筛选条件。</td></tr>';
  const selectedCount=session.visible.filter(item=>selection.has(item.id)).length;
  $('blAssocAll').checked=session.visible.length>0&&selectedCount===session.visible.length;$('blAssocAll').indeterminate=selectedCount>0&&selectedCount<session.visible.length;$('blAssocAll').disabled=!session.visible.length;
  $('blAssocPager').innerHTML=`<span>共 ${filtered.length} 条 · 每页 ${pageSize} 条 · 第 ${filter.page}/${pages} 页</span><div><button type="button" class="btn btn-ghost btn-sm" onclick="ListAssociationPicker.page(-1)"${filter.page<=1?' disabled':''}>上一页</button><span>${filter.page} / ${pages}</span><button type="button" class="btn btn-ghost btn-sm" onclick="ListAssociationPicker.page(1)"${filter.page>=pages?' disabled':''}>下一页</button></div>`;
  updateSelection();
  if(focusId)Array.from($('blAssocRows').querySelectorAll('input')).find(input=>input.value===focusId)?.focus();
}
function invalidItems(){
  const result=[];for(const [kind,selected,pool] of [['campaign',session.campaigns,S.eligibleCampaigns()],['group',session.groups,S.eligibleGroups()]]){const available=new Set(pool.map(item=>item.id));for(const id of selected)if(!available.has(id))result.push({kind,id});}return result;
}
function updateSelection(){
  $('blAssocSelectionCount').textContent=`已选 ${session.campaigns.size} 个广告计划、${session.groups.size} 个广告组`;
  const invalid=invalidItems();$('blAssocUnavailable').innerHTML=invalid.length?`<section class="bl-assoc-unavailable"><b>以下关联已归档或不可用，请移除后确认。</b>${invalid.map(item=>`<div><span>${item.kind==='campaign'?'广告计划':'广告组'} · ${esc(item.id)}</span><button type="button" class="btn btn-ghost btn-sm" data-kind="${item.kind}" data-id="${esc(item.id)}" onclick="ListAssociationPicker.removeUnavailable(this.dataset.kind,this.dataset.id)">移除</button></div>`).join('')}</section>`:'';
}
function filter(){if(!isCurrent())return;Object.assign(currentFilter(),{query:$('blAssocQuery').value,status:$('blAssocStatus').value,issue:$('blAssocIssue').value,schedule:$('blAssocSchedule').value,page:1});renderRows();}
function reset(){if(!isCurrent())return;Object.assign(currentFilter(),{query:'',status:'',issue:'',schedule:'',page:1});renderView();}
function drill(id){if(!isCurrent()||!S.eligibleCampaigns().some(plan=>plan.id===id))return;session.planId=id;renderView();}
function back(){if(!isCurrent())return;session.planId='';renderView();}
function toggle(id,checked){if(!isCurrent()||!session.visible.some(item=>item.id===id))return;const selected=session.planId?session.groups:session.campaigns;checked?selected.add(id):selected.delete(id);renderRows(id);}
function selectPage(checked){if(!isCurrent())return;const selected=session.planId?session.groups:session.campaigns;session.visible.forEach(item=>checked?selected.add(item.id):selected.delete(item.id));renderRows();$('blAssocAll').focus();}
function page(direction){if(!isCurrent())return;currentFilter().page+=direction;renderRows();}
function clear(){if(!isCurrent())return;session.campaigns.clear();session.groups.clear();renderRows();}
function removeUnavailable(kind,id){if(!isCurrent())return;(kind==='campaign'?session.campaigns:session.groups).delete(id);renderRows();}
function cancel(){
  const current=session;
  if($('blAssociationDialog')?.open)$('blAssociationDialog').close();session=null;
  if(current?.mode==='list')Array.from($('blRows')?.querySelectorAll('tr')||[]).find(row=>row.dataset.listId===current.listId)?.querySelector('[data-action="campaigns"]')?.focus();
  else if(current?.mode==='allocation')$('blGroupedAdd')?.focus();
  else $('blAssociationToggle')?.focus();
}
function confirm(){
  if(!isCurrent()){if($('blAssocError'))$('blAssocError').textContent='账户或名单表单已变更，请取消后重新打开。';return;}
  if(invalidItems().length){$('blAssocError').textContent='请先移除已归档或不可用的关联。';updateSelection();return;}
  if(session.mode==='allocation'){const callback=session.onConfirm,value={campaignIds:[...session.campaigns],groupIds:[...session.groups]};callback(value);cancel();return;}
  if(session.mode==='list'){
    try{
      const data=S.read(),row=data.rows.find(item=>item.id===session.listId&&S.canSee(item));
      if(!row||session.owner!==S.ownerId()){$('blAssocError').textContent='账户或名单已变更，请取消后重新打开。';return;}
      if(row.groupByCampaign===true){$('blAssocError').textContent='名单已切换为分组分配，请取消后重新编辑名单。';return;}
      Object.assign(row,{campaignIds:[...session.campaigns],groupIds:[...session.groups],updatedAt:new Date().toISOString()});
      if(!S.write(data,session.owner))throw Error('保存未完成');
    }catch{$('blAssocError').textContent='关联范围未保存，请检查浏览器存储后重试。';return;}
    if(window.TrafficListScopes?.refreshFields)window.TrafficListScopes.refreshFields();
    else if($('blRows'))App.after_trafficlists();
    cancel();App.toast('关联范围已更新');return;
  }
  $('blAssociationValue').value=JSON.stringify({campaignIds:[...session.campaigns],groupIds:[...session.groups]});renderField();cancel();
}
window.ListAssociationPicker={fieldHTML,read,renderField,open,openForList,openTargets,cancel,confirm,filter,reset,drill,back,toggle,selectPage,page,clear,removeUnavailable};
})();
