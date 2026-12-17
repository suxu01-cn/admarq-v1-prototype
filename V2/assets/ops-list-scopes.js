/* 计划和广告组共用名单关联数据；创建表单只保存草稿，实体提交成功后再写关联。 */
(()=>{
'use strict';
const S=window.TrafficListStore,$=id=>document.getElementById(id);
if(!S)return;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const unique=ids=>[...new Set(Array.isArray(ids)?ids.filter(id=>typeof id==='string'&&id):[])];
const labels={campaign:'广告计划',group:'广告组'},fields=new Map();
let active=null,editingItems=null;
const rows=()=>S.ownerId()?S.read().rows.filter(S.canSee):[];
const pool=()=>S.campaignPool();
const group=id=>S.groupPool().find(item=>item.id===id);
const plan=id=>pool().find(item=>item.id===id);
const modernGrouped=row=>row.groupByCampaign===true&&Object.prototype.hasOwnProperty.call(row,'allocations');
const itemValues=values=>unique(Array.isArray(values)?values.map(value=>typeof value==='string'?value.trim():''):[]);
function resolveItems(row,scope,id,options={}){
  if(!modernGrouped(row))return {items:itemValues(row.items),itemSource:row.groupByCampaign===true?'legacy':'uniform'};
  const allocations=Array.isArray(row.allocations)?row.allocations:[];
  const parentId=options.parentId||group(id)?.camp||'';
  const ownDraft=options.itemsByList?.[row.id];
  const parentDraft=options.parentItemsByList?.[row.id];
  const own=scope==='group'?(ownDraft||allocations.find(item=>item.scope==='group'&&item.id===id)):null;
  const inherited=scope==='campaign'?(ownDraft||allocations.find(item=>item.scope==='campaign'&&item.id===id))
    :scope==='group'?(parentDraft||allocations.find(item=>item.scope==='campaign'&&item.id===parentId)):null;
  const allocation=own||inherited;
  const matchesCategory=!allocation?.category||allocation.category===row.category;
  return {items:matchesCategory?itemValues(allocation?.items):[],itemSource:own?'group':inherited?'campaign':'unconfigured',itemScopeId:allocation?.id||''};
}
function independentGroups(row,campaignId){
  if(!modernGrouped(row)||!Array.isArray(row.allocations))return [];
  const children=new Set((DB.adGroups||[]).filter(item=>item.camp===campaignId&&item.status!=='archived'&&group(item.id)).map(item=>item.id));
  return unique(row.allocations.filter(item=>item.scope==='group'&&children.has(item.id)&&itemValues(item.items).length).map(item=>item.id));
}
function validScope(scope,id){
  if(scope==='campaign')return !!plan(id)&&plan(id).status!=='archived';
  if(scope==='group'){const item=group(id);return !!item&&item.status!=='archived'&&plan(item.camp)?.status!=='archived';}
  return false;
}
function localIds(scope,id,data=rows()){
  return data.filter(row=>scope==='campaign'?row.campaignIds?.includes(id):scope==='group'?row.groupIds?.includes(id):false).map(row=>row.id);
}
function localItems(scope,id){
  const result={};
  if(!labels[scope])return result;
  for(const row of rows().filter(modernGrouped)){
    const allocation=row.allocations?.find(item=>item.scope===scope&&item.id===id);
    if(allocation)result[row.id]={category:row.category,items:itemValues(allocation.items)};
  }
  return result;
}
function effective(scope,id,options={}){
  if(!labels[scope])return {local:[],inherited:[],effective:[],independentGroups:[]};
  const data=rows(),byId=new Map(data.map(row=>[row.id,row]));
  const local=unique(options.value??localIds(scope,id,data));
  const parentId=options.parentId||group(id)?.camp||'';
  // 广告组有本层选择时独立生效；仅在未选择名单时继承计划。
  const parent=scope==='group'&&!local.length?unique(options.parentValue??localIds('campaign',parentId,data)):[];
  const sourceMap=new Map(),independent=new Map();
  for(const [ids,source,sourceScope,sourceId] of [[parent,'广告计划','campaign',parentId],[local,labels[scope],scope,id]])for(const listId of ids){
    if(!byId.has(listId))continue;
    const row=byId.get(listId),resolved=resolveItems(row,scope,id,{...options,parentId});
    if(!resolved.items.length){
      const childIds=scope==='campaign'?independentGroups(row,id):[];
      if(childIds.length&&!independent.has(listId))independent.set(listId,{...row,items:[],groupIds:childIds,sources:[source]});
      continue;
    }
    // 先确认来源层级自身有项目，再按当前目标解析；组独立配置不是父层项目。
    const sourceOptions=sourceScope==='campaign'&&scope==='group'?{itemsByList:options.parentItemsByList}:{};
    if(!(sourceScope===scope&&sourceId===id?resolved:resolveItems(row,sourceScope,sourceId,sourceOptions)).items.length)continue;
    if(!sourceMap.has(listId))sourceMap.set(listId,{...row,...resolved,sources:[]});
    const sources=sourceMap.get(listId).sources;if(!sources.includes(source))sources.push(source);
  }
  const inheritedMap=new Map();
  for(const [ids,source,sourceScope,sourceId] of [[parent,'广告计划','campaign',parentId]])for(const listId of ids){
    const row=byId.get(listId);if(!row)continue;
    const sourceOptions=sourceScope==='campaign'?{itemsByList:options.parentItemsByList}:{};
    const resolved=resolveItems(row,sourceScope,sourceId,sourceOptions);if(!resolved.items.length)continue;
    if(!inheritedMap.has(listId))inheritedMap.set(listId,{...row,...resolved,sources:[]});
    const sources=inheritedMap.get(listId).sources;if(!sources.includes(source))sources.push(source);
  }
  return {local,inherited:[...inheritedMap.values()],effective:[...sourceMap.values()],independentGroups:[...independent.values()]};
}
function validIds(ids,options={}){
  try{
    if(options.scope&&!labels[options.scope])return false;
    if(!S.ownerId()||(options.ownerId&&options.ownerId!==S.ownerId())||!Array.isArray(ids)||ids.some(id=>typeof id!=='string'||!id))return false;
    const available=new Map(rows().map(row=>[row.id,row]));
    const existing=new Set(unique(options.existingValue??(options.scope?localIds(options.scope,options.id):[])));
    return unique(ids).every(id=>{
      const row=available.get(id);if(!row)return false;
      return !options.scope||!modernGrouped(row)||existing.has(id)||resolveItems(row,options.scope,options.id,options).items.length>0;
    });
  }catch{return false;}
}
function setMany(updates,options={}){
  try{
    const expected=options.ownerId||S.ownerId();
    if(!expected||expected!==S.ownerId()||!Array.isArray(updates))return false;
    if(updates.some(item=>!validScope(item.scope,item.id)||!validIds(item.ids,{ownerId:expected})))return false;
    const data=S.read(),existing=updates.map(item=>new Set(localIds(item.scope,item.id,data.rows.filter(S.canSee)))),now=new Date().toISOString();
    for(const item of updates){
      const selected=new Set(unique(item.ids));
      for(const row of data.rows){
        if(!S.canSee(row))continue;
        const key=item.scope==='campaign'?'campaignIds':'groupIds',previousIds=unique(row[key]),ids=previousIds.filter(id=>id!==item.id);
        if(selected.has(row.id))ids.push(item.id);
        const allocation=item.itemsByList?.[row.id];
        const itemsChanged=selected.has(row.id)&&allocation!==undefined;
        if(itemsChanged&&(!modernGrouped(row)||allocation.category!==row.category||!itemValues(allocation.items).length))return false;
        if(JSON.stringify(previousIds.slice().sort())===JSON.stringify(ids.slice().sort())&&!itemsChanged)continue;
        row[key]=ids;
        if(modernGrouped(row)&&(itemsChanged||previousIds.includes(item.id)&&!selected.has(row.id))){
          row.allocations=(Array.isArray(row.allocations)?row.allocations:[]).filter(allocation=>allocation.scope!==item.scope||allocation.id!==item.id);
          if(itemsChanged)row.allocations.push({scope:item.scope,id:item.id,items:itemValues(allocation.items)});
          row.items=itemValues(row.allocations.flatMap(allocation=>Array.isArray(allocation.items)?allocation.items:[]));
        }
        row.updatedAt=now;
      }
    }
    // 批量移除上层配置后，再验证新增关联仍有项目；失败时不提交内存副本。
    const finalRows=new Map(data.rows.filter(S.canSee).map(row=>[row.id,row]));
    if(updates.some((item,index)=>unique(item.ids).some(id=>{
      const row=finalRows.get(id);return !row||modernGrouped(row)&&(!existing[index].has(id)||item.itemsByList?.[id])&&!resolveItems(row,item.scope,item.id).items.length;
    })))return false;
    return S.write(data,expected);
  }catch{return false;}
}
function tag(row,showSources=false,inherited=false){return `<span class="tl-list-tag"><span class="badge ${row.type==='block'?'red':'green'}">${esc(S.types[row.type])}</span><b>${esc(row.name)}</b><small>${row.items.length} 个项目${showSources?' · '+esc(row.sources.map(source=>(inherited?'继承自':'')+source).join(' / ')):''}${row.itemSource==='group'?' · 广告组独立项目':row.itemSource==='campaign'?' · 广告计划项目':''}</small></span>`;}
function renderInfo(info){
  return `<div class="tl-scope-counts"><span>本层关联 <b>${info.local.length}</b></span><span>上层继承 <b>${info.inherited.length}</b></span><span>有效关联 <b>${info.effective.length}</b></span></div><div class="tl-effective-list">${info.effective.map(row=>tag(row,true)).join('')||'<span class="cell-sub">当前层级暂无适用的黑白名单项目</span>'}</div>${info.independentGroups.length?`<p class="cell-sub">以下名单仅配置了子广告组独立项目，不作为计划统一项目：${info.independentGroups.map(row=>`${esc(row.name)}（${row.groupIds.length} 个广告组）`).join('、')}。</p>`:''}`;
}
function summaryHTML(scope,id){
  if(!labels[scope]||!S.ownerId())return '';
  if(scope==='campaign'&&!plan(id)||scope==='group'&&!group(id))return '<section class="card tl-scope-summary"><p class="cell-sub">该层级已不可用，或账户已变更，请重新打开配置。</p></section>';
  try{
    const info=effective(scope,id),editable=validScope(scope,id);
    return `<section class="card tl-scope-summary" data-tl-scope="${esc(scope)}" data-tl-id="${esc(id)}" aria-label="${labels[scope]}级黑白名单"><div class="tl-scope-heading"><div><h3>${labels[scope]}级黑白名单</h3><p>广告组选择名单时，仅本组所选名单生效；未选择时，继承广告计划中的名单。</p></div><button type="button" class="btn btn-ghost btn-sm" data-scope="${scope}" data-entity="${esc(id)}" onclick="TrafficListScopes.open(this.dataset.scope,this.dataset.entity)"${editable?'':' disabled'}>${editable?'配置黑白名单':'仅供查看'}</button></div>${renderInfo(info)}</section>`;
  }catch{return '<section class="card tl-scope-summary"><p>名单数据暂时无法读取，请刷新后重试。</p></section>';}
}
function fieldHTML(key){return `<section class="card tl-scope-field" id="${esc(key)}"></section>`;}
function fieldOptions(field){
  return {
    value:field.value,itemsByList:field.itemsByList,parentId:field.parentId,
    parentValue:typeof field.parentValue==='function'?field.parentValue():field.parentValue,
    parentItemsByList:typeof field.parentItemsByList==='function'?field.parentItemsByList():field.parentItemsByList
  };
}
function renderField(key){
  const field=fields.get(key),host=$(key);if(!field||!host)return;
  if(!S.ownerId()){host.innerHTML='<div class="tl-field-heading"><h3>黑白名单<span>选填</span></h3></div><p class="ops-list-waiting">请先选择所属广告主，再配置黑白名单。</p>';return;}
  if(field.ownerId!==S.ownerId()){host.innerHTML='<p>账户已变更，请重新打开此表单。</p>';return;}
  const info=effective(field.scope,field.id,fieldOptions(field));
  host.dataset.tlMounted='true';host.dataset.value=JSON.stringify(field.value);
  host.innerHTML=`<div class="tl-field-heading"><h3>黑白名单<span>选填</span></h3></div>
    <div class="tl-field-summary${info.local.length||info.inherited.length?' has-selection':''}">
      <div class="tl-field-selection">
        <span class="tl-field-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></span>
        <div class="tl-field-counts" role="status">
          <p>已选择 <strong>${info.local.length}</strong> 个名单</p>
          ${field.scope==='group'?`<span>${info.local.length?'本组名单独立生效':`继承广告计划 <b>${info.inherited.length}</b> 个名单`} <span class="field-tip" tabindex="0" aria-label="黑白名单生效规则" data-floating-tip="广告组选择黑白名单时，仅所选名单独立生效，不叠加广告计划名单；未选择时，继承广告计划中的黑白名单。">&#9432;</span></span>`:''}
        </div>
      </div>
      <button type="button" class="btn btn-ghost btn-sm" data-field="${esc(key)}" onclick="TrafficListScopes.editField(this.dataset.field)">${info.local.length?'修改选择':'选择黑白名单'}</button>
    </div>`;
}
function mountField(key,options){
  if(!$(key)||!labels[options.scope])return false;
  const value=unique(options.value??(options.id?localIds(options.scope,options.id):[]));
  const itemsByList=structuredClone(options.itemsByList??(options.id?localItems(options.scope,options.id):{}));
  fields.set(key,{...options,value,itemsByList,ownerId:S.ownerId(),host:$(key)});renderField(key);return true;
}
function readField(key){
  const field=fields.get(key);if(!field||field.ownerId!==S.ownerId())return [];
  return [...field.value];
}
function readFieldItems(key){
  const field=fields.get(key);if(!field||field.ownerId!==S.ownerId())return {};
  return structuredClone(Object.fromEntries(Object.entries(field.itemsByList).filter(([id])=>field.value.includes(id))));
}
function refreshFields(){
  const available=new Map(rows().map(row=>[row.id,row]));
  for(const field of fields.values())if(field.ownerId===S.ownerId()){
    field.value=field.value.filter(id=>available.has(id));
    field.itemsByList=Object.fromEntries(Object.entries(field.itemsByList).filter(([id,draft])=>{
      const row=available.get(id);return row&&modernGrouped(row)&&row.category===draft.category;
    }));
  }
  for(const key of fields.keys())if($(key))renderField(key);
  document.querySelectorAll('.tl-scope-summary[data-tl-scope]').forEach(node=>{node.outerHTML=summaryHTML(node.dataset.tlScope,node.dataset.tlId);});
  if($('blRows'))App.after_trafficlists();
}
function openEditor(context){
  if(!context.ownerId||context.ownerId!==S.ownerId())return App.toast('账户已变更，请重新打开配置','warn');
  try{
    active={...context,selected:new Set(unique(context.value)),itemsByList:structuredClone(context.itemsByList||{})};
    const current=active;
    const opened=App.openTrafficListSelection({
      ownerId:context.ownerId,value:context.value,inheritedCount:()=>effective(current.scope,current.id,{...current,value:[...current.selected]}).inherited.length,
      description:context.scope==='group'?'选择的名单仅在本广告组独立生效；未选择时继承广告计划，支持多选':`选择应用于${labels[context.scope]}的名单，支持多选`,
      rowInfo(row){
        const resolved=resolveItems(row,current.scope,current.id,current);
        const inherited=effective(current.scope,current.id,{...current,value:[...current.selected]}).inherited.find(item=>item.id===row.id);
        return {itemCount:resolved.items.length,configurable:modernGrouped(row),
          needsItems:modernGrouped(row)&&!resolved.items.length,inherited:inherited?.sources.join(' / ')||''};
      },
      onChange(ids){if(active===current)current.selected=new Set(ids);},
      onEditItems(id){if(active===current)editItems(id);},
      onConfirm(ids){if(active!==current)return;current.selected=new Set(ids);saveEditor();},
      onListChanged(row,previous){
        if(active!==current)return;
        if(!row||previous&&(row.category!==previous.category||modernGrouped(row)!==modernGrouped(previous))){
          const id=(row||previous).id;delete current.itemsByList[id];
          current.value=current.value.filter(value=>value!==id);
        }
      },
      onCancel(){if(active===current)active=null;refreshFields();}
    });
    if(!opened)active=null;
  }catch{active=null;App.toast('名单数据暂时无法读取，请刷新后重试','warn');}
}
function open(scope,id){
  if(!validScope(scope,id))return App.toast('该层级已不可配置，请刷新后重试','warn');
  openEditor({scope,id,ownerId:S.ownerId(),value:localIds(scope,id),parentId:group(id)?.camp});
}
function editField(key){
  const field=fields.get(key);if(!field||field.host!==$(key)||field.host.closest('[inert]'))return;
  openEditor({...field,...fieldOptions(field),key});
}
function editItems(id){
  if(!active||active.ownerId!==S.ownerId())return;
  const row=rows().find(item=>item.id===id&&modernGrouped(item));if(!row)return;
  editingItems={context:active,id,category:row.category};
  let surface=$('tlItemsDialog');
  if(!surface){
    surface=document.createElement('dialog');surface.id='tlItemsDialog';surface.className='bl-dialog tl-dialog';
    surface.setAttribute('aria-labelledby','tlItemsTitle');
    surface.addEventListener('close',()=>{if(surface.open)return;editingItems=null;});
    document.body.appendChild(surface);
  }
  const resolved=resolveItems(row,active.scope,active.id,active);
  const toolbar=window.ListItemImport?.toolbarHTML({prefix:'tlScope',formId:'tlItemsEditor',label:'名单项目'})
    ||'<label for="tlScopeItems">名单项目<span class="req">*</span></label>';
  surface.innerHTML=`<form id="tlItemsEditor" data-owner="${esc(active.ownerId)}" data-category="${esc(row.category)}" data-id="${esc(id)}" data-target="${esc(active.scope+':'+(active.id||active.key))}" onsubmit="event.preventDefault();TrafficListScopes.saveItems()">
    <header class="bl-dialog-head"><div><h2 id="tlItemsTitle">配置名单项目</h2><p>${esc(row.name)} · ${labels[active.scope]}</p></div></header>
    <div class="bl-dialog-body">
      ${resolved.itemSource==='campaign'&&active.scope==='group'?'<p class="cell-sub">当前显示计划项目，确认后将作为本广告组的独立项目。</p>':''}
      ${toolbar}<textarea id="tlScopeItems" class="input bl-items" rows="7" required oninput="TrafficListScopes.countItems()" placeholder="${esc(S.categoryExamples?.[row.category]||'每行填写一个项目')}">${esc(resolved.items.join('\n'))}</textarea>
      <small class="bl-item-count" id="tlScopeItemCount"></small><p class="bl-import-status" id="tlScopeImportStatus" role="status" aria-live="polite"></p>
      <p class="bl-editor-error" id="tlItemsError" role="alert"></p>
    </div>
    <footer class="bl-dialog-foot"><button type="button" class="btn btn-ghost" onclick="document.getElementById('tlItemsDialog').close()">取消</button><button type="submit" class="btn btn-primary">确认项目</button></footer>
  </form>`;
  countItems();surface.showModal();
}
function countItems(){
  if($('tlScopeItemCount'))$('tlScopeItemCount').textContent=`${itemValues(($('tlScopeItems')?.value||'').split(/\r?\n/)).length} 个项目 · 每行一个，重复项目会自动合并`;
}
function saveItems(){
  const session=editingItems;
  if(!session||active!==session.context||active.ownerId!==S.ownerId())return $('tlItemsDialog')?.close();
  const row=rows().find(item=>item.id===session.id&&modernGrouped(item));
  if(!row||row.category!==session.category){$('tlItemsError').textContent='名单或类别已变更，请取消后重新配置。';return;}
  const items=itemValues($('tlScopeItems').value.split(/\r?\n/));
  if(!items.length){$('tlItemsError').textContent='请填写或导入至少一个项目。';return;}
  active.itemsByList[row.id]={category:row.category,items};
  active.selected.add(row.id);
  App.toggleTrafficListSelection(row.id,true);
  $('tlItemsDialog').close();
}
function updateEditor(){if(active&&$('blRows'))App.after_trafficlists();}
function filterEditor(){if(active)App.filterTrafficLists();}
function selectVisible(checked){if(active)App.selectTrafficListPage(checked);}
function clearEditor(){if(active)App.clearTrafficListSelection();}
function closeEditor(){
  $('tlItemsDialog')?.close();App.endTrafficListSelection?.();active=null;
}
function editorError(message){
  const host=$('blSelectionError');if(host){host.textContent=message;host.scrollIntoView?.({block:'nearest'});}
}
function saveEditor(){
  if(!active)return;
  const current=active,ids=[...current.selected];
  if(!validIds(ids,{...current,existingValue:current.value})){editorError('广告主已变更、名单已不可用，或分组名单尚未配置项目，请重新选择。');return;}
  if(current.key){
    const field=fields.get(current.key);if(!field||field.ownerId!==S.ownerId()||field.host.closest('[inert]'))return;
    App.endTrafficListSelection();
    if(field.host!==$(current.key)){active=null;return;}
    field.value=ids;field.itemsByList=structuredClone(Object.fromEntries(Object.entries(current.itemsByList).filter(([id])=>ids.includes(id))));
    field.onChange?.([...ids]);closeEditor();refreshFields();
  }else {
    if(!setMany([{scope:current.scope,id:current.id,ids,itemsByList:current.itemsByList}],{ownerId:current.ownerId})){editorError('配置未保存，请检查当前层级和浏览器存储后重试。');return;}
    closeEditor();refreshFields();App.toast('黑白名单关联已保存');
  }
}
window.TrafficListScopes={ownerId:S.ownerId,getLocal:localIds,getLocalItems:localItems,getEffective:effective,validateIds:validIds,
  setMany,setLocal:(scope,id,ids,options)=>setMany([{scope,id,ids}],options),summaryHTML,fieldHTML,mountField,readField,readFieldItems,refreshFields,
  open,editField,updateEditor,filterEditor,selectVisible,clearEditor,closeEditor,saveEditor,editItems,countItems,saveItems};
})();
