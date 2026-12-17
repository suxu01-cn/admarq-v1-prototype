/* OPS 复用 DSP 名单页面；上下文和广告主选择由本适配层提供。 */
(() => {
'use strict';
const A=App,D=DB,C=window.CampaignApp,$=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state={mode:'settings',advertiser:'',selectionOwner:''};
const key=()=>`admarq-ops-list-owner:${localStorage.getItem('54ads_session_ops')||''}`;
const allowed=row=>!window.OpsAccess||OpsAccess.canRecord(row);
const has=id=>!window.OpsAccess||OpsAccess.has(id);
const warn=message=>{A.toast(message||'当前账号无此操作权限','warn');return false;};
function advertisers(){
 const tenants=(D.tenants||[]).filter(t=>t.type==='dsp'&&t.hasAdvertiserSubject!==false),rows=[];
 const linked=new Set();
 for(const item of D.advertisers||[]){
  if(!allowed(item))continue;
  const matches=tenants.filter(t=>t.id===item.tenantId||t.advertiserSubjectId===item.id||t.org===item.name);
  const tenant=matches.find(t=>t.id===item.tenantId)||matches.find(t=>t.advertiserSubjectId===item.id)||(matches.length===1?matches[0]:null);
  if(tenant&&!allowed(tenant))continue;
  if(tenant)linked.add(tenant.id);
  rows.push({id:item.id,name:item.name,status:item.status,storageId:item.advertiserSubjectId||tenant?.advertiserSubjectId||item.id,
   aliases:[item.id,item.tenantId,tenant?.id,tenant?.advertiserSubjectId].filter(Boolean)});
 }
 for(const tenant of tenants){
  if(linked.has(tenant.id)||!allowed(tenant))continue;
  const id=tenant.advertiserSubjectId||'ADV-'+tenant.id;
  if(rows.some(row=>row.aliases.includes(id)))continue;
  rows.push({id,name:tenant.org,status:tenant.status,storageId:id,aliases:[id,tenant.id]});
 }
 return rows;
}
function resolve(id){return id?advertisers().find(row=>row.id===id||row.aliases.includes(id)):null;}
function ownerId(){
 if(state.selectionOwner)return resolve(state.selectionOwner)?.id||'';
 if(state.mode==='delivery'){
  const cp=(D.campaigns||[]).find(row=>row.id===C.curCamp);
  const field=$('opsDeliveryAdvertiser');
  const fixed=['campdetail','groupdetail','newgroup','newad'].includes(C.cur)||C.editFlow||C.resumeCampId;
  return resolve(field?.value||(fixed?cp?.advertiserId:'')||C.opsAdvertiserId)?.id||'';
 }
 return resolve(state.advertiser)?.id||'';
}
function campaignPool(){
 const current=resolve(ownerId());if(!current)return [];
 return (D.campaigns||[]).filter(plan=>allowed(plan)&&current.aliases.includes(plan.advertiserId));
}
window.OpsTrafficLists={advertisers,ownerId,campaignPool,storageOwner:id=>resolve(id)?.storageId||id};
A.advertiserAccessState=()=>({current:resolve(ownerId())||null});
function picker(prefix,value,{locked=false}={}){
 const selected=resolve(value),label=selected?`${selected.name} · ${selected.id}`:'请选择广告主';
 return `<div class="ops-list-advertiser-picker"><input type="hidden" id="${prefix}" value="${esc(selected?.id||'')}">${locked?`<div class="input ops-list-owner-readonly">${esc(label)}</div>`:`<details class="ops-list-owner-menu" id="${prefix}Menu"><summary class="select"><span id="${prefix}Label">${esc(label)}</span><span aria-hidden="true">⌄</span></summary><div class="ops-list-owner-panel"><input class="input" type="search" autocomplete="off" aria-label="搜索广告主" placeholder="搜索广告主名称或 ID" oninput="OpsTrafficLists.filterAdvertisers('${prefix}',this.value)"><div id="${prefix}Options">${pickerOptions(prefix,value)}</div></div></details>`}</div>`;
}
function pickerOptions(prefix,value,query=''){
 const q=query.trim().toLowerCase(),rows=advertisers().filter(row=>!q||[row.name,row.id].some(v=>String(v).toLowerCase().includes(q)));
 return rows.map(row=>`<label class="ops-list-owner-option"><input type="radio" name="${prefix}Choice" value="${esc(row.id)}"${row.id===value?' checked':''} onchange="OpsTrafficLists.selectAdvertiser('${prefix}',this.value)"><span><b>${esc(row.name)}</b><small>${esc(row.id)}</small></span></label>`).join('')||'<p class="cell-sub ops-list-no-owner">没有匹配的广告主</p>';
}
OpsTrafficLists.filterAdvertisers=(prefix,query)=>{const host=$(prefix+'Options');if(host)host.innerHTML=pickerOptions(prefix,$(prefix)?.value,query);};
OpsTrafficLists.selectAdvertiser=(prefix,id)=>{
 const selected=resolve(id);if(!selected)return;
 if(prefix==='opsListNewOwner')return switchNewAdvertiser(selected);
 $(prefix).value=selected.id;$(prefix+'Label').textContent=`${selected.name} · ${selected.id}`;$(prefix+'Menu').open=false;
 if(prefix==='opsListsOwner'){state.advertiser=selected.id;localStorage.setItem(key(),selected.id);A.renderSetTab('trafficlists');}
};
function viewAllowed(){return has('settings.trafficlists.view')||state.mode==='delivery'&&has('delivery.view');}
function currentAllowed(){return !!ownerId()&&viewAllowed();}
function listPermission(id){return currentAllowed()&&has(id)||warn();}
function decorateEditor(){
 const form=$('blEditor');if(!form)return;
 const selected=resolve(form.dataset.owner);
 const field=document.createElement('div');field.className='field bl-wide ops-list-editor-owner';
 const editable=!form.dataset.id&&!state.selectionOwner;
 field.innerHTML=`<label>所属广告主 <span class="req">*</span></label>${form.dataset.id?`<div class="input ops-list-owner-readonly">${esc(selected?.name||'广告主已不可用')} · ${esc(selected?.id||'')}</div>`:picker('opsListNewOwner',selected?.id,{locked:!editable})}${editable?'<small class="cell-sub">切换广告主后，关联投放需重新选择。</small>':''}`;
 form.querySelector('.bl-editor-grid').prepend(field);
}
const openEditor=A.editTrafficList.bind(A);
A.editTrafficList=function(id){
 if(id){if(!listPermission('settings.trafficlists.edit'))return;openEditor(id);decorateEditor();return;}
 if(!has('settings.trafficlists.create'))return warn();
 if(!ownerId())return warn('请先选择所属广告主');
 openEditor();decorateEditor();
};
function switchNewAdvertiser(selected){
 if(!has('settings.trafficlists.create'))return warn();
 const form=$('blEditor');if(!form||form.dataset.id||state.selectionOwner)return;
 if(form.dataset.owner===selected.id){$('opsListNewOwnerMenu').open=false;return;}
 const draft=Object.fromEntries(['blName','blEditorType','blEditorCategory','blVisibility','blItems'].map(id=>[id,$(id)?.value||'']));
 $('blDialog').close();
 state.advertiser=selected.id;localStorage.setItem(key(),selected.id);A.renderSetTab('trafficlists');
 openEditor();
 for(const [id,value]of Object.entries(draft))if($(id))$(id).value=value;
 A.updateTrafficListCategory();A.countTrafficListItems();decorateEditor();
}
for(const [name,permission]of [['saveTrafficList',null],['deleteTrafficList','settings.trafficlists.delete'],['confirmDeleteTrafficList','settings.trafficlists.delete']]){
 const old=A[name];A[name]=function(...args){
  const form=$('blEditor'),required=permission||(form?.dataset.id?'settings.trafficlists.edit':'settings.trafficlists.create');
  if(name==='saveTrafficList'&&form&&!form.dataset.id&&(!resolve($('opsListNewOwner')?.value)||$('opsListNewOwner').value!==form.dataset.owner)){
   $('blEditorError').textContent='请确认所属广告主。';return false;
  }
  if(!listPermission(required)||form&&name==='saveTrafficList'&&form.dataset.owner!==ownerId())return false;
  return old.apply(this,args);
 };
}
const showList=A.showTrafficList;A.showTrafficList=function(...args){if(!currentAllowed())return warn();return showList.apply(this,args);};
const associationOpen=ListAssociationPicker.openForList;ListAssociationPicker.openForList=function(...args){if(!listPermission('settings.trafficlists.edit'))return;return associationOpen.apply(this,args);};
const associationConfirm=ListAssociationPicker.confirm;ListAssociationPicker.confirm=function(...args){if(!currentAllowed())return warn();return associationConfirm.apply(this,args);};
const afterLists=A.after_trafficlists;A.after_trafficlists=function(...args){
 if(!ownerId()||!$('blRows'))return;
 const result=afterLists.apply(this,args);
 document.querySelectorAll('.bl-page button[onclick="App.editTrafficList()"]' ).forEach(button=>button.hidden=!has('settings.trafficlists.create'));
 document.querySelectorAll('#blRows [data-action="edit"]').forEach(button=>button.hidden=!has('settings.trafficlists.edit'));
 document.querySelectorAll('#blRows [data-action="delete"]').forEach(button=>button.hidden=!has('settings.trafficlists.delete'));
 return result;
};
A.set_trafficlists=function(){
 state.mode='settings';
 const candidates=advertisers(),selected=resolve(state.advertiser||localStorage.getItem(key()))||candidates.find(row=>(D.campaigns||[]).some(plan=>row.aliases.includes(plan.advertiserId)))||candidates[0];
 state.advertiser=selected?.id||'';if(selected)localStorage.setItem(key(),selected.id);
 return `<div class="ops-list-context"><div class="field"><label>广告主</label>${picker('opsListsOwner',ownerId())}</div></div>`+this.view_trafficlists({embedded:true});
};
if(!A.SET_TABS.some(tab=>tab[0]==='trafficlists'))A.SET_TABS.push(['trafficlists','黑白名单']);
const renderSettings=A.renderSetTab;A.renderSetTab=function(tab,...args){const result=renderSettings.call(this,tab,...args);if(tab==='trafficlists'&&this.setTab===tab)this.after_trafficlists();return result;};
const openSelection=A.openTrafficListSelection;A.openTrafficListSelection=function(context){
 if(!currentAllowed()||context.ownerId!==ownerId())return false;
 state.selectionOwner=context.ownerId;const result=openSelection.call(this,context);if(!result)state.selectionOwner='';return result;
};
const endSelection=A.endTrafficListSelection;A.endTrafficListSelection=function(...args){const result=endSelection.apply(this,args);state.selectionOwner='';return result;};
const deliveryPages=new Set(['ads','plans','campdetail','groupdetail','newplan','newgroup','newad','adsources','assetpicker']);
for(const controller of new Set([A,C].filter(Boolean))){
 const go=controller.go;controller.go=function(page,...args){
  if(page==='trafficlists'){A.setTab='trafficlists';page='settings';}
  if(page==='settings')state.mode='settings';else if(deliveryPages.has(page))state.mode='delivery';
  return go.call(this,page,...args);
 };
}
if(C){
 // 新计划在名单关联之前先带上当前广告主；原流程随后才调用 save，补归属已来不及。
 const persist=C.persistTrafficListScopes;
 C.persistTrafficListScopes=function(changes,expectedOwner=this.trafficListOwnerId){
  const selected=resolve(expectedOwner);
  if(selected&&selected.id===ownerId())for(const change of changes){
   const planId=change.scope==='campaign'?change.id:(D.adGroups||[]).find(row=>row.id===change.id)?.camp;
   const plan=(D.campaigns||[]).find(row=>row.id===planId);
   if(plan&&!plan.advertiserId&&!plan.advertiser)Object.assign(plan,{advertiserId:selected.id,advertiser:selected.name});
  }
  return persist.call(this,changes,expectedOwner);
 };
 const select=C.selectOpsAdvertiser;C.selectOpsAdvertiser=function(...args){
  const previous=ownerId(),result=select.apply(this,args),current=ownerId();
  if(previous!==current){
   this.trafficListOwnerId=current;
   if(this.ufWorking?.campaign){this.ufWorking.campaign.trafficListIds=[];this.ufWorking.campaign.trafficListItems={};this.ufWorking.trafficListOwnerId=current;}
   if(this.ufWorking?.group){this.ufWorking.group.trafficListIds=[];this.ufWorking.group.trafficListItems={};}
   this.mountUfCampaignTrafficLists(null,[],{});this.mountUfGroupTrafficLists(null,[],{});
  }
  return result;
 };
}
document.addEventListener('click',event=>document.querySelectorAll('.ops-list-owner-menu[open]').forEach(menu=>{if(!menu.contains(event.target))menu.open=false;}));
})();
