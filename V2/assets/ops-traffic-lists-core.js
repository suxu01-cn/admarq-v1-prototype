/* 从 DSP 名单管理复用：OPS 使用所选广告主上下文，按主体保存。 */
(()=>{
'use strict';
const A=App,$=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const types={block:'黑名单',allow:'白名单'};
const categories={
  domain:'站点域名 / 应用包名',tag:'标签 ID',siteApp:'站点 ID / 应用 ID',publisher:'发布商 ID',
  appName:'应用名称',ip:'用户 IP',deviceBrand:'设备品牌',placement:'广告位 ID'
};
// 停用类别不再提供选择；原记录保留用于查看历史名单。
const categoryKeys=Object.keys(categories).filter(key=>key!=='tag');
const categoryExamples={
  domain:'example.com\ncom.example.app',tag:'tag_1001\ntag_1002',siteApp:'site_1001\napp_1002',publisher:'publisher_1001\npublisher_1002',
  appName:'示例应用 A\n示例应用 B',ip:'192.0.2.1\n2001:db8::1',deviceBrand:'Apple\nSamsung',placement:'slot_1001\nslot_1002'
};
const visibility={shared:'广告主体内共享',private:'仅自己'};
const state={query:'',type:'',categories:[...categoryKeys],page:1,owner:''};
let selection=null;
const pageSize=15;
const user=()=>localStorage.getItem('54ads_session_ops')||window.SESSION?.account||DB.profile?.account?.email||'demo';
const owner=()=>window.OpsTrafficLists?.ownerId()||'';
const storageKey=id=>'admarq-traffic-lists-v1:'+encodeURIComponent(window.OpsTrafficLists?.storageOwner(id)||id);
const options=(items,current)=>items.map(([value,label])=>`<option value="${value}"${current===value?' selected':''}>${esc(label)}</option>`).join('');
const entries=text=>[...new Set(text.split(/\r?\n/).map(value=>value.trim()).filter(Boolean))];
const canSee=row=>!!owner();
const shortTime=time=>new Date(time).toLocaleString('zh-CN',{hour12:false});
const groupingLabel=row=>row.groupByCampaign===true?'分别配置':'统一配置';
const groupingHelp='不勾选时，关联对象共用一份名单；勾选后，按广告计划或广告组分别配置项目。广告组独立配置优先于计划配置。';

function seed(){
  const templates=[
    ['移动应用排除名单','block','siteApp',72],
    ['低效站点排除名单','block','siteApp',35],
    ['信息流广告位排除名单','block','placement',28],
    ['视频广告位排除名单','block','placement',12],
    ['低质域名排除名单','block','domain',28],
    ['应用拉新优选名单','allow','siteApp',76],
    ['优质站点名单','allow','siteApp',91],
    ['首页广告位优选名单','allow','placement',33],
    ['补充站点排除名单','block','siteApp',8]
  ];
  return {version:1,rows:templates.map(([name,type,category,count],i)=>({
    id:'BL-'+(1001+i),name,type,category,groupByCampaign:false,visibility:'shared',createdBy:user(),campaignIds:[],
    createdAt:'2026-12-01T08:00:00Z',updatedAt:'2026-12-01T08:00:00Z',
    items:Array.from({length:count},(_,j)=>category==='domain'?`site-${i+1}-${j+1}.example.com`:`${category==='placement'?'slot':'app_site'}_${i+1}_${String(j+1).padStart(4,'0')}`)
  }))};
}
// 演示数据仅追加一次；保留已有名单和修改，删除后不自动补回。
function addDemoRows(data,id){
 if(data.opsDemoListsVersion==='20261217-v1')return false;
 const plans=eligibleCampaigns(),first=plans[0],second=plans[1];
 const children=first?eligibleGroups().filter(group=>group.camp===first.id):[],child=children[0];
 const current=window.OpsTrafficLists?.storageOwner(id)||id;
 let hash=2166136261;for(const char of current)hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;
 const prefix='BL-DEMO-'+hash.toString(16).toUpperCase(),time='2026-12-17T02:00:00Z';
 const base=(index,name,type,category,items,extra={})=>({id:prefix+'-'+String(index).padStart(2,'0'),advertiserId:id,name,type,category,items,groupByCampaign:false,visibility:'shared',createdBy:user(),campaignIds:[],groupIds:[],createdAt:time,updatedAt:time,...extra});
 const planIds=first?[first.id]:[],groupIds=child?[child.id]:[];
 const grouped=(planItems,groupItems,secondary=[])=>{
  if(!first)return {items:planItems};
  const allocations=[{scope:'campaign',id:first.id,items:planItems}];
  if(second&&secondary.length)allocations.push({scope:'campaign',id:second.id,items:secondary});
  if(child)allocations.push({scope:'group',id:child.id,items:groupItems});
  return {groupByCampaign:true,uniformItems:[],allocations,campaignIds:second&&secondary.length?[first.id,second.id]:planIds,groupIds,items:[...new Set(allocations.flatMap(item=>item.items))]};
 };
 const rows=[
  base(1,'品牌安全站点白名单','allow','domain',['news.example.com','sports.example.com','finance.example.com'],{campaignIds:planIds}),
  base(2,'低效域名与应用排除名单','block','domain',['low-quality.example.com','com.example.lowretention','ads-test.example.com']),
  base(3,'优质发布商白名单','allow','publisher',['PUB-10001','PUB-10002','PUB-10003'],{campaignIds:planIds}),
  base(4,'低留存应用黑名单','block','appName',['演示工具箱','示例下载助手','试玩中心'],{groupIds}),
  base(5,'异常流量 IP 黑名单','block','ip',['192.0.2.18','192.0.2.66','2001:db8::20'],{campaignIds:plans.slice(0,2).map(plan=>plan.id)}),
  base(6,'重点设备品牌白名单','allow','deviceBrand',['Apple','Samsung','HUAWEI','HONOR','Xiaomi'],{visibility:'private'}),
  base(7,'分组广告位排除名单','block','placement',[],grouped(['SLOT-DEMO-FEED-LOW','SLOT-DEMO-BANNER-LOW'],['SLOT-DEMO-GROUP-LOW'])),
  base(8,'分组优选应用白名单','allow','siteApp',[],grouped(['app_demo_news','app_demo_tools'],['app_demo_business'],['app_demo_shopping']))
 ];
 const ids=new Set(data.rows.map(row=>row.id));data.rows.unshift(...rows.filter(row=>!ids.has(row.id)));
 data.opsDemoListsVersion='20261217-v1';return true;
}
function read(id){
  const raw=localStorage.getItem(storageKey(id));
  if(!raw){const data=seed();addDemoRows(data,id);localStorage.setItem(storageKey(id),JSON.stringify(data));return data;}
  const data=JSON.parse(raw);
  if(data.version!==1||!Array.isArray(data.rows))throw Error('名单数据格式无法读取');
  const migrated=migrateAccountLinks(data,id),added=addDemoRows(data,id);
  if(migrated||added)localStorage.setItem(storageKey(id),JSON.stringify(data));
  return data;
}
// 将旧的账户级统一名单关联到当前已有的计划，不再自动应用于新建计划。
function migrateAccountLinks(data,id){
  if(!id||id!==owner())return false;
  let changed=false;
  const planIds=eligibleCampaigns().map(plan=>plan.id);
  for(const row of data.rows){
    if(!row||!Object.prototype.hasOwnProperty.call(row,'accountLinked'))continue;
    const grouped=row.groupByCampaign===true&&Object.prototype.hasOwnProperty.call(row,'allocations');
    if(row.accountLinked===true&&!grouped&&Array.isArray(row.items)&&row.items.length){
      row.campaignIds=[...new Set([...(Array.isArray(row.campaignIds)?row.campaignIds:[]),...planIds])];
    }
    delete row.accountLinked;changed=true;
  }
  return changed;
}
function campaignPool(){return window.OpsTrafficLists?.campaignPool()||[];}
function eligibleCampaigns(){return campaignPool().filter(plan=>plan.status!=='archived');}
function campaigns(row){return campaignPool().filter(plan=>row.campaignIds?.includes(plan.id));}
function groupPool(){const planIds=new Set(campaignPool().map(plan=>plan.id));return (DB.adGroups||[]).filter(item=>planIds.has(item.camp));}
function eligibleGroups(){const planIds=new Set(eligibleCampaigns().map(plan=>plan.id));return groupPool().filter(item=>item.status!=='archived'&&planIds.has(item.camp));}
function groups(row){return groupPool().filter(item=>row.groupIds?.includes(item.id));}
function associationText(row){return [campaigns(row).length?`${campaigns(row).length} 个计划`:'',groups(row).length?`${groups(row).length} 个广告组`:''].filter(Boolean).join(' · ')||'未关联';}
function typeBadge(type){return `<span class="badge ${type==='block'?'red':'green'}">${types[type]}</span>`;}
function visibilityBadge(value){return `<span class="bl-visibility ${value==='shared'?'is-shared':''}"><i aria-hidden="true"></i>${visibility[value]}</span>`;}
function dialog(){return $('blDialog');}
function closeDialog(){if(dialog()?.open)dialog().close();}
function checkOwner(expected){
  if(owner()===expected)return true;
  closeDialog();A.toast('广告主主体已变更，请重新打开名单','warn');A.go('trafficlists');return false;
}
function editorError(text){$('blEditorError').textContent=text;}
function record(id){
  const current=owner();
  if(!current)return null;
  const row=read(current).rows.find(item=>item.id===id&&canSee(item));
  if(!row)A.toast('该名单已不存在或不可查看','warn');
  return row?{row,owner:current}:null;
}
function showDialog(html){
  const surface=dialog();surface.innerHTML=html;
  if(!surface.open)surface.showModal();
}
const closeButton='<form method="dialog"><button type="submit" class="btn btn-ghost btn-sm">关闭</button></form>';
function closeCategoryPicker(returnFocus=false){
  const picker=$('blCategoryPicker');
  if(!picker?.open)return;
  picker.open=false;
  if(returnFocus)picker.querySelector('summary').focus();
}
document.addEventListener('click',event=>{if(!event.target.closest?.('#blCategoryPicker'))closeCategoryPicker();});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')closeCategoryPicker($('blCategoryPicker')?.contains(document.activeElement));
});
function categoryPicker(){
  return `<div class="bl-filter"><span id="blCategoryLabel">类别</span>
    <details class="bl-category-picker" id="blCategoryPicker">
      <summary class="bl-category-trigger" aria-labelledby="blCategoryLabel blCategorySummary"><span id="blCategorySummary"></span><span aria-hidden="true" class="bl-category-chevron"></span></summary>
      <div class="bl-category-panel">
        <label class="bl-category-option bl-category-all"><input type="checkbox" id="blCategoryAll" onchange="App.toggleTrafficListCategories(this.checked)"><span>全部类别</span></label>
        <div id="blCategoryOptions" class="bl-category-options" role="group" aria-labelledby="blCategoryLabel">
          ${categoryKeys.map(key=>`<label class="bl-category-option"><input type="checkbox" value="${key}"${state.categories.includes(key)?' checked':''} onchange="App.filterTrafficLists()"><span>${categories[key]}</span></label>`).join('')}
        </div>
      </div>
    </details>
  </div>`;
}

A.view_trafficlists=function({embedded=false}={}){
  const current=owner();
  const selecting=!!selection;
  const heading=embedded?'<h2>黑白名单</h2>':'<h1>黑白名单</h1>';
  const embeddedClass=embedded?' bl-settings-page':'';
  const columnWidths=selecting?[18,8,13,9,12,6,10,24]:[18,9,15,12,13,7,12,14];
  if(state.owner!==current)Object.assign(state,{owner:current,query:'',type:'',categories:[...categoryKeys],page:1});
  if(!current)return `<div class="bl-page${embeddedClass}"><header class="page-head"><div>${heading}<p>管理不同类别的允许与排除名单</p></div><div class="spacer"></div><button type="button" class="btn btn-primary" onclick="App.editTrafficList()">${svg(I.plus)}新建名单</button></header><section class="card card-pad ops-list-empty"><p class="cell-sub">请先选择广告主，查看和管理对应的黑白名单。</p></section><dialog class="bl-dialog" id="blDialog" aria-labelledby="blDialogTitle"></dialog></div>`;
  return `<div class="bl-page${embeddedClass}${selecting?' bl-selection-page':''}">
    <header class="page-head">${selecting?'<button type="button" class="btn btn-ghost bl-selection-back" onclick="App.cancelTrafficListSelection()"><span aria-hidden="true">←</span> 返回</button>':''}<div>${heading}<p>${selecting?esc(selection.description||'选择需要应用的名单，确认后返回投放配置'):'管理不同类别的允许与排除名单'}</p></div><div class="spacer"></div>
      <button type="button" class="btn btn-primary" onclick="App.editTrafficList()">${svg(I.plus)}新建名单</button>
    </header>
    <section class="card bl-list-card" aria-label="黑白名单管理">
      <form class="bl-filters" role="search" aria-label="筛选黑白名单" onsubmit="event.preventDefault();App.filterTrafficLists()">
        <label class="bl-filter bl-query" for="blQuery"><span>搜索名单</span><input class="input" id="blQuery" type="search" placeholder="搜索名称或 ID" value="${esc(state.query)}" oninput="App.filterTrafficLists()"></label>
        <label class="bl-filter" for="blType"><span>类型</span><select class="select" id="blType" onchange="App.filterTrafficLists()">${options([['','全部类型'],...Object.entries(types)],state.type)}</select></label>
        ${categoryPicker()}
      </form>
      <div class="bl-resultbar"><span class="cell-sub" id="blResults" aria-live="polite"></span><div class="bl-result-actions">${selecting?'<button type="button" class="btn btn-ghost btn-sm" onclick="App.clearTrafficListSelection()">清空选择</button>':''}<button type="button" id="blReset" class="btn btn-ghost btn-sm" onclick="App.resetTrafficListFilters()" hidden>重置筛选</button></div></div>
      <div class="table-wrap bl-table-wrap" tabindex="0" role="region" aria-label="黑白名单列表，可左右滚动"><table class="bl-table">
        <colgroup>${selecting?'<col style="width:44px">':''}${columnWidths.map(width=>`<col style="width:${width}%">`).join('')}</colgroup>
        <thead><tr>${selecting?'<th scope="col" class="bl-select-cell"><input type="checkbox" id="blSelectAll" aria-label="选择本页名单" onchange="App.selectTrafficListPage(this.checked)"></th>':''}<th scope="col">名称</th><th scope="col">类型</th><th scope="col">类别</th><th scope="col">关联范围</th><th scope="col">名单配置方式</th><th scope="col" class="num">项目数</th><th scope="col">可见范围</th><th scope="col" class="act">操作</th></tr></thead>
        <tbody id="blRows"></tbody></table></div>
      <div class="bl-footer"><span class="cell-sub" id="blRange"></span><div class="bl-pages" id="blPages"></div></div>
    </section>
    ${selecting?'<div class="bl-selection-notice" id="blSelectionUnavailable" hidden></div><p class="bl-editor-error" id="blSelectionError" role="alert"></p><footer class="bl-selection-footer"><div class="bl-selection-total" role="status"><span>已选择 <strong id="blSelectionCount">0</strong> 个名单</span><small id="blSelectionInherited"></small></div><button type="button" class="btn btn-ghost" onclick="App.cancelTrafficListSelection()">返回</button><button type="button" class="btn btn-primary" id="blConfirmSelection" onclick="App.confirmTrafficListSelection()">确定选择</button></footer>':''}
    <dialog class="bl-dialog" id="blDialog" aria-labelledby="blDialogTitle"></dialog>
  </div>`;
};
A.after_trafficlists=function(){
  if(!owner())return;
  const selecting=!!selection,colspan=selecting?9:8;
  const all=state.categories.length===categoryKeys.length;
  $('blCategorySummary').textContent=all?'全部类别':!state.categories.length?'未选择类别':state.categories.length===1?categories[state.categories[0]]:`已选 ${state.categories.length} 类`;
  $('blCategoryAll').checked=all;
  $('blCategoryAll').indeterminate=state.categories.length>0&&!all;
  let data;
  try{data=read(owner());}catch{
    $('blRows').innerHTML=`<tr><td colspan="${colspan}" class="bl-empty">名单数据暂时无法读取，请检查浏览器存储后刷新。</td></tr>`;
    $('blResults').textContent='数据读取失败';return;
  }
  const query=state.query.toLowerCase();
  const rows=data.rows.filter(row=>canSee(row)&&(!state.type||row.type===state.type)&&(all||state.categories.includes(row.category))&&
    (!query||[row.name,row.id].some(value=>(value||'').toLowerCase().includes(query))));
  const pages=Math.max(1,Math.ceil(rows.length/pageSize));
  state.page=Math.min(Math.max(1,state.page),pages);
  const start=(state.page-1)*pageSize;
  const pageRows=rows.slice(start,start+pageSize);
  $('blRows').innerHTML=pageRows.map(row=>{
    const info=selection?.rowInfo?.(row)||{};
    return `<tr data-list-id="${esc(row.id)}"${selecting?` class="bl-selectable-row${selection.selected.has(row.id)?' is-selected':''}"`:''}>
    ${selecting?`<td class="bl-select-cell"><input type="checkbox" value="${esc(row.id)}" aria-label="选择名单 ${esc(row.name)}"${selection.selected.has(row.id)?' checked':''} onchange="App.toggleTrafficListSelection(this.value,this.checked)"></td>`:''}
    <td><button type="button" class="bl-name" data-action="detail" aria-label="查看名单 ${esc(row.name)}">${esc(row.name)}</button><small class="bl-list-id">${esc(row.id)}</small>${info.inherited?`<small class="bl-inherited-label">继承自${esc(info.inherited)}</small>`:''}</td>
    <td>${typeBadge(row.type)}</td><td>${categories[row.category]}</td>
    <td>${selecting?esc(associationText(row)):`<button type="button" class="bl-link" data-action="campaigns" aria-label="查看 ${esc(row.name)} 的关联范围">${associationText(row)} ${svg(I.eye)}</button>`}</td>
    <td><span class="bl-group-state${row.groupByCampaign===true?' is-enabled':''}">${groupingLabel(row)}</span></td><td class="num">${info.itemCount??row.items.length}${info.needsItems?'<small class="bl-list-id">待配置</small>':''}</td><td>${visibilityBadge(row.visibility)}</td>
    <td class="act">${selecting?'<span class="cell-sub">--</span>':`<div class="bl-actions"><button type="button" class="btn btn-ghost btn-sm" data-action="edit" aria-label="编辑名单 ${esc(row.name)}">编辑</button><button type="button" class="btn btn-ghost btn-sm bl-delete" data-action="delete" aria-label="删除名单 ${esc(row.name)}">删除</button></div>`}</td>
  </tr>`;}).join('')||`<tr><td colspan="${colspan}" class="bl-empty">暂无匹配的名单，请调整筛选条件或新建名单。</td></tr>`;
  $('blResults').textContent=`${rows.length} 个名单`;
  $('blReset').hidden=!state.query&&!state.type&&all;
  $('blRange').textContent=rows.length?`第 ${start+1}–${Math.min(start+pageSize,rows.length)} 条，共 ${rows.length} 条`:'共 0 条记录';
  $('blPages').innerHTML=pages>1?`<button type="button" class="btn btn-ghost btn-sm" data-page="-1"${state.page===1?' disabled':''}>上一页</button><span class="cell-sub">第 ${state.page} / ${pages} 页</span><button type="button" class="btn btn-ghost btn-sm" data-page="1"${state.page===pages?' disabled':''}>下一页</button>`:'';
  $('blRows').querySelectorAll('button').forEach(button=>button.onclick=()=>{
    if(button.disabled)return;
    const id=button.closest('tr').dataset.listId;
    if(button.dataset.action==='edit')this.editTrafficList(id);
    else if(button.dataset.action==='delete')this.deleteTrafficList(id);
    else if(button.dataset.action==='items')selection?.onEditItems?.(id);
    else if(button.dataset.action==='campaigns')window.ListAssociationPicker?.openForList(id);
    else this.showTrafficList(id);
  });
  $('blPages').querySelectorAll('button').forEach(button=>button.onclick=()=>{state.page+=Number(button.dataset.page);this.after_trafficlists();});
  if(selecting){
    $('blRows').querySelectorAll('tr[data-list-id]').forEach(row=>row.onclick=event=>{
      if(event.target.closest('button,input,a,label,.bl-actions'))return;
      this.toggleTrafficListSelection(row.dataset.listId,!selection.selected.has(row.dataset.listId));
    });
    const count=pageRows.filter(row=>selection.selected.has(row.id)).length;
    $('blSelectAll').checked=!!pageRows.length&&count===pageRows.length;
    $('blSelectAll').indeterminate=count>0&&count<pageRows.length;
    $('blSelectAll').disabled=!pageRows.length;
    $('blSelectionCount').textContent=selection.selected.size;
    const inheritedCount=typeof selection.inheritedCount==='function'?selection.inheritedCount():selection.inheritedCount;
    $('blSelectionInherited').textContent=inheritedCount?`未选择名单，将继承广告计划的 ${inheritedCount} 个名单`:'';
    const available=new Set(data.rows.filter(canSee).map(row=>row.id));
    const unavailable=[...selection.selected].filter(id=>!available.has(id));
    $('blSelectionUnavailable').hidden=!unavailable.length;
    $('blSelectionUnavailable').innerHTML=unavailable.length?`${unavailable.length} 个已选名单已删除或不可用。<button type="button" class="btn btn-ghost btn-sm" onclick="App.removeUnavailableTrafficListSelection()">移除不可用名单</button>`:'';
  }
};
A.filterTrafficLists=function(){
  const selected=[...$('blCategoryOptions').querySelectorAll('input')].filter(input=>input.checked).map(input=>input.value);
  Object.assign(state,{query:$('blQuery').value.trim(),type:$('blType').value,categories:selected,page:1});
  this.after_trafficlists();
};
A.toggleTrafficListCategories=function(checked){
  $('blCategoryOptions').querySelectorAll('input').forEach(input=>{input.checked=checked;});
  this.filterTrafficLists();
};
A.resetTrafficListFilters=function(){
  Object.assign(state,{query:'',type:'',categories:[...categoryKeys],page:1});
  $('blQuery').value='';$('blType').value='';
  $('blCategoryOptions').querySelectorAll('input').forEach(input=>{input.checked=true;});
  this.after_trafficlists();
};
// 复用名单页作为临时选择页，保留原表单节点及其事件和填写状态。
A.openTrafficListSelection=function(context){
  if(selection||!owner()||context.ownerId!==owner())return false;
  const content=$('content'),fragment=document.createDocumentFragment();
  const origin={fragment,state:{...state,categories:[...state.categories]},title:$('topTitle')?.textContent,sub:$('topSub')?.textContent,
    campaignModule:document.body.classList.contains('campaign-module'),scrollX:window.scrollX,scrollY:window.scrollY,
    contentScroll:content.scrollTop,focus:document.activeElement};
  while(content.firstChild)fragment.appendChild(content.firstChild);
  selection={...context,origin,selected:new Set(context.value||[])};
  Object.assign(state,{owner:owner(),query:'',type:'',categories:[...categoryKeys],page:1});
  try{
    document.body.classList.remove('campaign-module');
    content.innerHTML=`<div class="view active">${this.view_trafficlists()}</div>`;
    if($('topTitle'))$('topTitle').textContent='黑白名单';
    if($('topSub'))$('topSub').textContent='选择名单';
    this.after_trafficlists();window.scrollTo(0,0);content.scrollTop=0;
    document.querySelector('.bl-selection-back')?.focus({preventScroll:true});
    return true;
  }catch{
    this.endTrafficListSelection();this.toast('名单数据暂时无法读取，请重试','warn');return false;
  }
};
A.endTrafficListSelection=function(){
  if(!selection)return;
  const {origin}=selection;selection=null;
  closeDialog();const content=$('content');content.replaceChildren(origin.fragment);
  Object.assign(state,origin.state);
  document.body.classList.toggle('campaign-module',origin.campaignModule);
  if($('topTitle'))$('topTitle').textContent=origin.title||'';
  if($('topSub'))$('topSub').textContent=origin.sub||'';
  window.scrollTo(origin.scrollX||0,origin.scrollY||0);content.scrollTop=origin.contentScroll;
  if(origin.focus?.isConnected)origin.focus.focus({preventScroll:true});
};
A.cancelTrafficListSelection=function(){
  const session=selection;if(!session)return;
  this.endTrafficListSelection();session.onCancel?.();
};
A.toggleTrafficListSelection=function(id,checked){
  if(!selection)return;
  const restoreFocus=$('blRows')?.contains(document.activeElement)&&document.activeElement?.value===id;
  if(checked)selection.selected.add(id);else selection.selected.delete(id);
  $('blSelectionError').textContent='';
  selection.onChange?.([...selection.selected]);
  this.after_trafficlists();
  if(restoreFocus)[...$('blRows').querySelectorAll('input')].find(input=>input.value===id)?.focus({preventScroll:true});
};
A.selectTrafficListPage=function(checked){
  if(!selection)return;
  $('blRows').querySelectorAll('tr[data-list-id]').forEach(row=>{
    if(checked)selection.selected.add(row.dataset.listId);else selection.selected.delete(row.dataset.listId);
  });
  selection.onChange?.([...selection.selected]);this.after_trafficlists();
};
A.clearTrafficListSelection=function(){
  if(!selection)return;
  $('blSelectionError').textContent='';
  selection.selected.clear();selection.onChange?.([]);this.after_trafficlists();
};
A.removeUnavailableTrafficListSelection=function(){
  if(!selection)return;
  const available=new Set(read(owner()).rows.filter(canSee).map(row=>row.id));
  selection.selected=new Set([...selection.selected].filter(id=>available.has(id)));
  selection.onChange?.([...selection.selected]);this.after_trafficlists();
};
A.confirmTrafficListSelection=function(){
  if(!selection)return;
  if(selection.ownerId!==owner()){
    $('blSelectionError').textContent='广告主主体已变更，请返回后重新选择。';return;
  }
  selection.onConfirm?.([...selection.selected]);
};
// 从侧栏离开选择页前恢复原表单，交给既有流程处理未保存内容。
for(const app of new Set([A,window.CampaignApp].filter(Boolean))){
  const go=app.go;
  app.go=function(...args){if(selection)A.cancelTrafficListSelection();return go.apply(this,args);};
}
A.showTrafficList=function(id,relatedOnly=false){
  if(relatedOnly){window.ListAssociationPicker?.openForList(id);return;}
  const context=record(id);if(!context)return;
  const {row}=context;
  const body=`<dl class="bl-info-grid"><div><dt>名单 ID</dt><dd>${esc(row.id)}</dd></div><div><dt>类型</dt><dd>${typeBadge(row.type)}</dd></div>
      <div><dt>类别</dt><dd>${categories[row.category]}</dd></div><div><dt>名单配置方式</dt><dd>${groupingLabel(row)}</dd></div>
      <div><dt>项目数</dt><dd>${row.items.length}</dd></div><div><dt>可见范围</dt><dd>${visibilityBadge(row.visibility)}</dd></div>
      <div><dt>更新时间</dt><dd>${shortTime(row.updatedAt)}</dd></div><div><dt>直接关联范围</dt><dd>${associationText(row)}</dd></div></dl>
      ${row.groupByCampaign===true&&window.ListGrouping?window.ListGrouping.detailsHTML(row):`<section><h3>名单项目</h3><pre class="bl-entry-list">${esc(row.items.join('\n'))}</pre></section>`}`;
  showDialog(`<header class="bl-dialog-head"><div><h2 id="blDialogTitle">${esc(row.name)}</h2></div>${closeButton}</header><div class="bl-dialog-body">${body}</div>`);
};
A.deleteTrafficList=function(id){
  if(selection)return;
  const context=record(id);if(!context)return;
  showDialog(`<form id="blDeleteConfirm" data-owner="${esc(context.owner)}" data-id="${esc(id)}" onsubmit="event.preventDefault();App.confirmDeleteTrafficList()">
    <header class="bl-dialog-head"><div><h2 id="blDialogTitle">删除名单</h2></div></header>
    <div class="bl-dialog-body"><p class="bl-delete-message">确定删除「<strong>${esc(context.row.name)}</strong>」吗？</p><p class="cell-sub">删除后将解除该名单与广告计划、广告组的关联${selection?'，并从当前选择中移除':''}，且无法恢复。</p><p class="bl-editor-error" id="blDeleteError" role="alert"></p></div>
    <footer class="bl-dialog-foot"><button type="button" class="btn btn-ghost" onclick="document.getElementById('blDialog').close()">取消</button><button type="submit" class="btn btn-danger">确认删除</button></footer>
  </form>`);
};
A.confirmDeleteTrafficList=function(){
  const form=$('blDeleteConfirm');if(!form||!checkOwner(form.dataset.owner))return;
  try{
    const data=read(form.dataset.owner),index=data.rows.findIndex(row=>row.id===form.dataset.id&&canSee(row));
    if(index<0){$('blDeleteError').textContent='该名单已删除或不可操作，请关闭后刷新。';return;}
    const [deleted]=data.rows.splice(index,1);
    localStorage.setItem(storageKey(form.dataset.owner),JSON.stringify(data));
    if(selection){
      selection.selected.delete(deleted.id);
      selection.onListChanged?.(null,deleted);
      selection.onChange?.([...selection.selected]);
      $('blSelectionError').textContent='';
    }
    closeDialog();this.after_trafficlists();this.toast('名单已删除');
  }catch{$('blDeleteError').textContent='删除失败，请检查浏览器存储后重试。';}
};
A.editTrafficList=function(id){
  if(selection&&(id||selection.ownerId!==owner()))return;
  const current=owner();if(!current)return;
  const fromDelivery=!!selection;
  const context=id?record(id):null;if(id&&!context)return;
  const row=context?.row||{name:'',type:'block',category:'siteApp',groupByCampaign:false,visibility:'shared',items:[]};
  showDialog(`<form class="bl-editor" id="blEditor" data-owner="${esc(current)}" data-id="${esc(id||'')}" data-entry="${fromDelivery?'delivery':'settings'}" onsubmit="event.preventDefault();App.saveTrafficList()">
    <header class="bl-dialog-head"><div><h2 id="blDialogTitle">${id?'编辑名单':'新建名单'}</h2><p>填写名单信息和需要允许或排除的项目</p></div></header>
    <div class="bl-dialog-body"><div class="bl-editor-grid">
      <div class="field bl-wide"><label for="blName">名称<span class="req">*</span></label><input class="input" id="blName" maxlength="100" value="${esc(row.name)}" required autofocus placeholder="输入易于识别的名单名称"></div>
      <div class="field"><label for="blEditorType">类型</label><select class="select" id="blEditorType">${options(Object.entries(types),row.type)}</select></div>
      <div class="field"><label for="blEditorCategory">类别</label><select class="select" id="blEditorCategory" onchange="App.updateTrafficListCategory()">${!categoryKeys.includes(row.category)?'<option value="" selected disabled>原类别已停用，请重新选择</option>':''}${options(categoryKeys.map(key=>[key,categories[key]]),row.category)}</select></div>
      <div class="field${fromDelivery?' bl-wide':''}"><label for="blVisibility">可见范围</label><select class="select" id="blVisibility">${options(Object.entries(visibility),row.visibility)}</select></div>
      ${fromDelivery?'':`<div class="field bl-grouping-field"><span class="bl-field-label">名单配置方式</span><div class="bl-grouping-control"><label class="bl-grouping-check" for="blGroupByCampaign"><input type="checkbox" id="blGroupByCampaign" onchange="ListGrouping.toggle(this.checked)"${row.groupByCampaign===true?' checked':''} aria-describedby="blGroupingHelp"><span>按广告计划、广告组分别配置</span></label><span class="bl-grouping-info"><button type="button" class="bl-help-button" aria-label="了解按广告计划、广告组分别配置" aria-describedby="blGroupingHelp">i</button><span class="bl-grouping-tip" id="blGroupingHelp" role="tooltip">${groupingHelp}</span></span></div></div>`}
      <div class="field bl-wide" id="blUnifiedItemsSection">${window.ListItemImport?.toolbarHTML()||'<label for="blItems">名单项目<span class="req">*</span></label>'}<textarea class="input bl-items" id="blItems" required rows="7" oninput="App.countTrafficListItems()" placeholder="${esc(categoryExamples[row.category])}">${esc(row.items.join('\n'))}</textarea><small class="bl-item-count" id="blItemCount">${row.items.length} 个项目 · 每行填写一个，重复项目将自动合并</small><p class="bl-import-hint">支持 Excel（.xlsx / .xls）和 CSV，单文件不超过 10 MB，单次最多 20,000 行。编号建议设置为文本格式。</p><p class="bl-import-status" id="blImportStatus" role="status" aria-live="polite"></p></div>
      ${fromDelivery?'':`<div class="bl-wide" id="blUnifiedAssociation">${window.ListAssociationPicker?.fieldHTML(row)||'<p class="cell-sub">关联组件暂时无法加载，请刷新后重试。</p>'}</div>`}
      ${fromDelivery?'':window.ListGrouping?.sectionHTML()||''}
    </div><p class="bl-editor-error" id="blEditorError" role="alert"></p></div>
    <footer class="bl-dialog-foot"><button type="button" class="btn btn-ghost" onclick="document.getElementById('blDialog').close()">取消</button><button type="submit" class="btn btn-primary">保存名单</button></footer>
  </form>`);
  if(!fromDelivery){
    window.ListAssociationPicker?.renderField();
    window.ListGrouping?.mount(row);
  }
};
A.countTrafficListItems=function(){
  $('blItemCount').textContent=`${entries($('blItems').value).length} 个项目 · 每行填写一个，重复项目将自动合并`;
};
A.updateTrafficListCategory=function(){
  $('blItems').placeholder=categoryExamples[$('blEditorCategory').value];
  window.ListGrouping?.categoryChanged();
};
A.saveTrafficList=function(){
  const form=$('blEditor');if(!checkOwner(form.dataset.owner))return;
  const inputItems=entries($('blItems').value);
  const name=$('blName').value.trim(),configuration=form.dataset.entry==='delivery'
    ?{groupByCampaign:false,items:inputItems,uniformItems:inputItems,allocations:[],campaignIds:[],groupIds:[]}
    :window.ListGrouping?.read();
  if(!configuration||configuration.error){editorError(configuration?.error||'名单配置组件未加载，请刷新后重试。');return;}
  const {items,allocations,uniformItems,groupByCampaign,campaignIds,groupIds}=configuration;
  if(!name||!items.length){editorError('请填写名单名称和至少一个项目。');return;}
  const type=$('blEditorType').value,category=$('blEditorCategory').value,scope=$('blVisibility').value;
  if(!types[type]||!categoryKeys.includes(category)||!visibility[scope]){editorError('请检查名单类型、类别和可见范围。');return;}
  if(!Array.isArray(campaignIds)||!Array.isArray(groupIds)){editorError('请重新打开关联选择，确认广告计划和广告组。');return;}
  const eligible=new Set(eligibleCampaigns().map(plan=>plan.id));
  if(campaignIds.some(id=>!eligible.has(id))){editorError('部分关联计划已归档或不可用，请取消这些关联后再保存。');return;}
  const eligibleGroupIds=new Set(eligibleGroups().map(item=>item.id));
  if(groupIds.some(id=>!eligibleGroupIds.has(id))){editorError('部分关联广告组或其所属计划已归档或不可用，请取消这些关联后再保存。');return;}
  try{
    const data=read(form.dataset.owner),id=form.dataset.id;
    const previous=id?data.rows.find(row=>row.id===id&&canSee(row)):null;
    if(id&&!previous){editorError('该名单已不存在或不可编辑，请关闭后刷新。');return;}
    if(data.rows.some(row=>row.id!==id&&row.name.toLowerCase()===name.toLowerCase())){editorError('已存在同名名单，请使用其他名称。');return;}
    const now=new Date().toISOString();
    const value={...previous,advertiserId:form.dataset.owner,id:id||'BL-'+crypto.randomUUID().slice(0,8).toUpperCase(),name,type,category,groupByCampaign,allocations,uniformItems,visibility:scope,items,
      campaignIds,groupIds,createdBy:previous?.createdBy||user(),createdAt:previous?.createdAt||now,updatedAt:now};
    delete value.accountLinked;
    delete value.group;
    if(previous)data.rows[data.rows.indexOf(previous)]=value;else data.rows.unshift(value);
    localStorage.setItem(storageKey(form.dataset.owner),JSON.stringify(data));
    closeDialog();
    if(selection){
      selection.onListChanged?.(value,previous);
      if(!previous)selection.selected.add(value.id);
      selection.onChange?.([...selection.selected]);
      $('blSelectionError').textContent='';
    }
    if(selection&&previous)this.after_trafficlists();else this.resetTrafficListFilters();
    this.toast(selection&&!previous?'名单已新建并选中':'名单已保存');
  }catch{editorError('保存失败，请检查浏览器存储空间后重试。');}
};
window.TrafficListStore={
  ownerId:owner,canSee,types,categories,categoryExamples,campaignPool,groupPool,eligibleCampaigns,eligibleGroups,
  read:()=>read(owner()),
  write(data,expectedOwner){
    if(!expectedOwner||owner()!==expectedOwner||data.version!==1||!Array.isArray(data.rows))return false;
    migrateAccountLinks(data,expectedOwner);
    localStorage.setItem(storageKey(expectedOwner),JSON.stringify(data));return true;
  }
};
})();
