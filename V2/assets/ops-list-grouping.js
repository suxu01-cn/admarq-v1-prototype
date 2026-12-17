/* 统一名单与按投放对象分配的表单草稿；保存名单时才持久化。 */
(()=>{
'use strict';
const S=window.TrafficListStore,$=id=>document.getElementById(id);if(!S)return;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const values=items=>[...new Set((Array.isArray(items)?items:String(items??'').split(/\r?\n/)).map(value=>String(value).trim()).filter(Boolean))];
const key=(scope,id)=>scope+':'+id;
const same=(a,b)=>JSON.stringify(values(a).slice().sort())===JSON.stringify(values(b).slice().sort());
let state=null,editing=null,modeContext=null;
function current(){return !!state&&state.owner===S.ownerId()&&$('blEditor')===state.form&&state.form.isConnected&&state.form.closest('dialog')?.open===true;}
function targets(row){return [...(row.campaignIds||[]).map(id=>({scope:'campaign',id})),...(row.groupIds||[]).map(id=>({scope:'group',id}))];}
function normalize(items){const seen=new Set();return (Array.isArray(items)?items:[]).filter(item=>item&&['campaign','group'].includes(item.scope)&&typeof item.id==='string'&&item.id&&!seen.has(key(item.scope,item.id))&&seen.add(key(item.scope,item.id))).map(item=>({scope:item.scope,id:item.id,items:values(item.items)}));}
function entity(item){return (item.scope==='campaign'?S.campaignPool():S.groupPool()).find(row=>row.id===item.id);}
function available(item){return (item.scope==='campaign'?S.eligibleCampaigns():S.eligibleGroups()).some(row=>row.id===item.id);}
function title(item){return entity(item)?.name||'已不可用';}
function scopeName(item){return item.scope==='campaign'?'广告计划':'广告组';}
function uniform(){return values($('blItems')?.value);}
function sectionHTML(){return `<section class="bl-grouped-section bl-wide" id="blGroupedSection" hidden><header class="bl-grouped-heading"><div><h3>分组分配</h3><p>默认展示广告计划，展开后可查看和配置已选广告组。</p></div><button type="button" class="btn btn-ghost btn-sm" id="blGroupedAdd" onclick="ListGrouping.openTargets()">添加广告计划 / 广告组</button></header><p class="bl-grouped-note">计划配置适用于下属广告组；广告组独立配置后，优先使用该组的项目。每个对象均支持手动填写或上传 CSV。</p><div id="blAllocationList"></div></section>`;}
function mount(row){
  const allocations=Array.isArray(row.allocations)?normalize(row.allocations):row.groupByCampaign===true?targets(row).map(item=>({...item,items:values(row.items)})):[];
  state={form:$('blEditor'),owner:S.ownerId(),mode:row.groupByCampaign===true,allocations,cache:new Map(),expanded:new Set(),category:$('blEditorCategory').value};
  allocations.forEach(item=>state.cache.set(key(item.scope,item.id),item));
  if(Array.isArray(row.uniformItems))$('blItems').value=values(row.uniformItems).join('\n');
  App.countTrafficListItems();applyMode(state.mode);render();
}
function applyMode(grouped){
  state.mode=grouped;$('blGroupByCampaign').checked=grouped;
  $('blUnifiedItemsSection').hidden=grouped;$('blUnifiedAssociation').hidden=grouped;$('blGroupedSection').hidden=!grouped;
  $('blItems').required=!grouped;$('blItems').disabled=grouped;
  if($('blEditorError'))$('blEditorError').textContent='';
}
function selected(){return {campaignIds:state.allocations.filter(item=>item.scope==='campaign').map(item=>item.id),groupIds:state.allocations.filter(item=>item.scope==='group').map(item=>item.id)};}
function syncAssociation(){if(!current())return;$('blAssociationValue').value=JSON.stringify(selected());window.ListAssociationPicker?.renderField();}
function toggle(checked){
  if(!current())return;
  if(checked){
    const linked=window.ListAssociationPicker?.read()||{campaignIds:[],groupIds:[]},draft=uniform();
    state.allocations=targets(linked).map(item=>state.cache.get(key(item.scope,item.id))||{...item,items:[...draft]});
    state.allocations.forEach(item=>state.cache.set(key(item.scope,item.id),item));applyMode(true);render();return;
  }
  const populated=state.allocations.filter(item=>item.items.length);
  if(!populated.length||populated.every(item=>same(item.items,uniform()))){syncAssociation();applyMode(false);return;}
  $('blGroupByCampaign').checked=true;openModeDialog();
}
function modeDialog(){let node=$('blGroupingModeDialog');if(node)return node;node=document.createElement('dialog');node.id='blGroupingModeDialog';node.className='bl-dialog bl-mode-dialog';node.setAttribute('aria-labelledby','blModeTitle');node.addEventListener('cancel',event=>{event.preventDefault();cancelMode();});node.addEventListener('close',()=>{modeContext=null;});document.body.appendChild(node);return node;}
function openModeDialog(){
  const options=[];if(uniform().length)options.push({label:'保留之前的统一名单',items:uniform()});
  state.allocations.filter(item=>item.items.length).forEach(item=>options.push({label:scopeName(item)+' · '+title(item),id:item.id,items:[...item.items]}));
  if(state.allocations.filter(item=>item.items.length).length>1)options.push({label:'合并所有分组项目',items:values(state.allocations.flatMap(item=>item.items))});
  modeContext={state,options};const dialog=modeDialog();
  dialog.innerHTML=`<header class="bl-dialog-head"><div><h2 id="blModeTitle">切换为统一名单</h2><p>不同对象的项目可能不同，请选择统一使用的内容。原分组草稿会保留。</p></div></header><div class="bl-dialog-body"><div class="bl-mode-options" role="radiogroup" aria-label="选择统一名单内容">${options.map((option,index)=>`<label><input type="radio" name="blModeSource" value="${index}"${index===0?' checked':''}><span><b>${esc(option.label)}</b><small>${option.items.length} 个项目${option.id?' · '+esc(option.id):''}</small></span></label>`).join('')}</div></div><footer class="bl-dialog-foot"><button type="button" class="btn btn-ghost" onclick="ListGrouping.cancelMode()">取消</button><button type="button" class="btn btn-primary" onclick="ListGrouping.confirmMode()">使用所选内容并切换</button></footer>`;
  if(!dialog.open)dialog.showModal();
}
function cancelMode(){if($('blGroupingModeDialog')?.open)$('blGroupingModeDialog').close();modeContext=null;if(current())$('blGroupByCampaign').focus();}
function confirmMode(){
  if(!current()||modeContext?.state!==state)return cancelMode();
  const index=Number(document.querySelector('input[name="blModeSource"]:checked')?.value),option=modeContext.options[index];if(!option)return;
  $('blItems').value=option.items.join('\n');App.countTrafficListItems();syncAssociation();applyMode(false);cancelMode();
}
function hierarchy(){
  const plans=new Map();
  const ensure=id=>{if(!plans.has(id))plans.set(id,{id,plan:S.campaignPool().find(item=>item.id===id),allocation:null,children:[]});return plans.get(id);};
  state.allocations.filter(item=>item.scope==='campaign').forEach(item=>{ensure(item.id).allocation=item;});
  state.allocations.filter(item=>item.scope==='group').forEach(item=>{const parentId=entity(item)?.camp||'unavailable:'+item.id;ensure(parentId).children.push(item);});
  return [...plans.values()];
}
function allocationActions(item){return `<div class="bl-allocation-actions"><button type="button" class="btn btn-ghost btn-sm" data-scope="${item.scope}" data-id="${esc(item.id)}" onclick="ListGrouping.edit(this.dataset.scope,this.dataset.id)"${available(item)?'':' disabled'}>${item.items.length?'编辑项目':'配置项目'}</button><button type="button" class="btn btn-ghost btn-sm" data-scope="${item.scope}" data-id="${esc(item.id)}" onclick="ListGrouping.remove(this.dataset.scope,this.dataset.id)">移除</button></div>`;}
function allocationStatus(item){return `<span class="badge ${!available(item)?'red':item.items.length?'green':'gray'}">${!available(item)?'已不可用':item.items.length?'已配置':'待配置'}</span>`;}
function renderPlan(plan,index){
  const expanded=state.expanded.has(plan.id),name=plan.plan?.name||'所属计划已不可用',childId='blPlanChildren-'+index,item=plan.allocation,count=plan.children.length;
  const toggle=`data-plan-id="${esc(plan.id)}" onclick="ListGrouping.togglePlan(this.dataset.planId)"`;
  const disclosure=count?`<button type="button" class="bl-plan-expand" ${toggle} aria-expanded="${expanded}" aria-controls="${childId}" aria-label="${expanded?'收起':'展开'} ${esc(name)} 的已选广告组（${count}）"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`:'<span class="bl-plan-spacer" aria-hidden="true"></span>';
  return `<tbody><tr class="bl-allocation-plan" data-plan-id="${esc(plan.id)}"><td><div class="bl-plan-cell">${disclosure}<div class="bl-plan-copy"><span class="badge blue">广告计划</span><b>${esc(name)}</b><small>${esc(plan.plan?.id||item?.id||'所属计划无法识别')}</small>${count?`<button type="button" class="bl-plan-groups" ${toggle} aria-expanded="${expanded}" aria-controls="${childId}">已选 ${count} 个广告组</button>`:''}${!item?'<small class="bl-plan-context">仅关联广告组，未关联整个计划</small>':''}</div></div></td><td>${item?item.items.length+' 个':'<span class="cell-sub">—</span>'}</td><td>${item?allocationStatus(item):'<span class="badge gray">仅关联广告组</span>'}</td><td>${item?allocationActions(item):`<button type="button" class="btn btn-ghost btn-sm" ${toggle} aria-expanded="${expanded}" aria-controls="${childId}">${expanded?'收起广告组':'查看广告组'}</button>`}</td></tr></tbody>${count?`<tbody id="${childId}"${expanded?'':' hidden'}>${plan.children.map(child=>`<tr class="bl-allocation-child" data-parent-plan="${esc(plan.id)}" data-group-id="${esc(child.id)}"><td><div class="bl-group-cell"><div><span class="badge gray">广告组</span><b>${esc(title(child))}</b><small>${esc(child.id)}</small></div></div></td><td>${child.items.length} 个</td><td>${allocationStatus(child)}</td><td>${allocationActions(child)}</td></tr>`).join('')}</tbody>`:''}`;
}
function render(){
  if(!current()||!$('blAllocationList'))return;
  $('blAllocationList').innerHTML=state.allocations.length?`<div class="bl-allocation-scroll" tabindex="0" role="region" aria-label="按广告计划分层的名单分配"><table class="bl-allocation-table"><colgroup><col style="width:42%"><col style="width:18%"><col style="width:16%"><col style="width:24%"></colgroup><thead><tr><th>广告计划 / 广告组</th><th>名单项目</th><th>状态</th><th>配置</th></tr></thead>${hierarchy().map(renderPlan).join('')}</table></div>`:'<div class="bl-allocation-empty">先添加广告计划或广告组，再分别填写或上传名单项目。</div>';
}
function togglePlan(id){
  if(!current()||!hierarchy().some(plan=>plan.id===id&&plan.children.length))return;
  state.expanded.has(id)?state.expanded.delete(id):state.expanded.add(id);render();
  Array.from($('blAllocationList').querySelectorAll?.('.bl-plan-expand')||[]).find(button=>button.dataset.planId===id)?.focus();
}
function reveal(item){if(item.scope==='group'){state.expanded.add(entity(item)?.camp||'unavailable:'+item.id);render();}}
function openTargets(){
  if(!current()||!state.mode)return;const draft=state;
  window.ListAssociationPicker?.openTargets(selected(),{isValid:()=>current()&&state===draft&&state.mode,onConfirm:value=>{
    if(!current()||state!==draft)return;
    state.allocations.forEach(item=>state.cache.set(key(item.scope,item.id),item));
    state.allocations=targets(value).map(item=>state.cache.get(key(item.scope,item.id))||{...item,items:[...uniform()]});
    state.allocations.forEach(item=>state.cache.set(key(item.scope,item.id),item));syncAssociation();render();
  }});
}
function allocationDialog(){let node=$('blAllocationDialog');if(node)return node;node=document.createElement('dialog');node.id='blAllocationDialog';node.className='bl-dialog bl-allocation-dialog';node.setAttribute('aria-labelledby','blAllocationTitle');node.addEventListener('cancel',event=>{event.preventDefault();cancelItems();});node.addEventListener('close',()=>{if(node.open)return;editing=null;});document.body.appendChild(node);return node;}
function edit(scope,id){
  if(!current()||!state.mode)return;const item=state.allocations.find(item=>key(item.scope,item.id)===key(scope,id));if(!item||!available(item))return;
  editing={state,item,category:$('blEditorCategory').value};const node=allocationDialog();
  node.innerHTML=`<form id="blAllocationEditor" data-owner="${esc(state.owner)}" data-category="${esc(editing.category)}" data-target="${esc(key(scope,id))}" data-target-label="${esc(scopeName(item)+' · '+title(item)+' · '+id)}" onsubmit="event.preventDefault();ListGrouping.saveItems()"><header class="bl-dialog-head"><div><h2 id="blAllocationTitle">配置名单项目</h2><p>为当前${scopeName(item)}单独配置；保存名单后生效。</p></div></header><div class="bl-dialog-body"><div class="bl-allocation-target"><span class="badge ${scope==='campaign'?'blue':'gray'}">${scopeName(item)}</span><b>${esc(title(item))}</b><small>${esc(id)}</small></div><div class="field">${window.ListItemImport?.toolbarHTML({prefix:'blAllocation',label:'名单项目'})||'<label for="blAllocationItems">名单项目<span class="req">*</span></label>'}<textarea class="input bl-items" id="blAllocationItems" required rows="8" oninput="ListGrouping.countItems()" placeholder="${esc(S.categoryExamples[editing.category]||'')}">${esc(item.items.join('\n'))}</textarea><small class="bl-item-count" id="blAllocationItemCount"></small><p class="bl-allocation-hint">每行一个项目，也可上传 CSV 或 Excel。导入支持预览、去重、追加和替换。</p><p class="bl-import-status" id="blAllocationImportStatus" role="status" aria-live="polite"></p></div><p class="bl-editor-error" id="blAllocationError" role="alert"></p></div><footer class="bl-dialog-foot"><button type="button" class="btn btn-ghost" onclick="ListGrouping.cancelItems()">取消</button><button type="submit" class="btn btn-primary">确认项目</button></footer></form>`;
  countItems();if(!node.open)node.showModal();
}
function countItems(){if($('blAllocationItemCount'))$('blAllocationItemCount').textContent=`${values($('blAllocationItems').value).length} 个项目 · 每行填写一个，重复项目将自动合并`;}
function cancelItems(){if($('blAllocationDialog')?.open)$('blAllocationDialog').close();editing=null;if(current())$('blGroupedAdd')?.focus();}
function saveItems(){
  if(!current()||editing?.state!==state||!state.mode||$('blEditorCategory').value!==editing.category)return cancelItems();
  const item=editing.item,items=values($('blAllocationItems').value);
  if(!items.length){$('blAllocationError').textContent='请填写或导入至少一个名单项目。';return;}
  if(!state.allocations.includes(item)||!available(item)){$('blAllocationError').textContent='该分配对象已不可用，请取消后重新选择。';return;}
  item.items=items;state.cache.set(key(item.scope,item.id),item);cancelItems();render();
}
function remove(scope,id){if(!current())return;state.allocations=state.allocations.filter(item=>key(item.scope,item.id)!==key(scope,id));syncAssociation();render();}
function categoryChanged(){if(current()){state.category=$('blEditorCategory').value;}}
function read(){
  if(!current())return {error:'名单表单已变更，请重新打开。'};
  const allocations=normalize(state.allocations),uniformItems=uniform();
  if(state.mode){
    if(!allocations.length)return {error:'请添加至少一个广告计划或广告组，并配置名单项目。'};
    const invalid=allocations.find(item=>!available(item));if(invalid){reveal(invalid);return {error:'部分分配对象已归档或不可用，请移除后保存。'};}
    const empty=allocations.find(item=>!item.items.length);if(empty){reveal(empty);return {error:`请先为「${title(empty)}」配置名单项目。`};}
    return {groupByCampaign:true,allocations,uniformItems,items:values(allocations.flatMap(item=>item.items)),...selected()};
  }
  return {groupByCampaign:false,allocations,uniformItems,items:uniformItems,...window.ListAssociationPicker.read()};
}
function detailsHTML(row){
  const allocations=Array.isArray(row.allocations)?normalize(row.allocations):targets(row).map(item=>({...item,items:values(row.items)}));
  return `<section><h3>分组名单项目</h3><p class="bl-grouped-note">广告组独立配置优先于所属计划；未独立配置的广告组继承计划配置。</p><div class="bl-allocation-details">${allocations.map(item=>`<section><div class="bl-allocation-target"><span class="badge ${item.scope==='campaign'?'blue':'gray'}">${scopeName(item)}</span><b>${esc(title(item))}</b><small>${esc(item.id)} · ${item.items.length} 个项目</small></div><pre class="bl-entry-list">${esc(item.items.join('\n'))}</pre></section>`).join('')||'<p class="cell-sub">暂无分组配置，请编辑名单后分配。</p>'}</div></section>`;
}
window.ListGrouping={sectionHTML,mount,toggle,togglePlan,openTargets,edit,remove,countItems,saveItems,cancelItems,cancelMode,confirmMode,read,categoryChanged,detailsHTML};
})();
