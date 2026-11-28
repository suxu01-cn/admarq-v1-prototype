/* Scope selection only: no field, copy, template, data, validation or business-method rewrites. */
(()=>{
const host=App,campaign=window.CampaignApp,ops=/ops\.html$/.test(location.pathname);
const pages=new Set(ops?['dsp','ads','audit','finance','settings']:['camps','endpoints','billing','settings']);
for(let i=NAV.length-1;i>=0;i--){NAV[i].items=NAV[i].items.filter(item=>pages.has(item.id));if(!NAV[i].items.length)NAV.splice(i,1);}
// The excluded home page opens an existing retained page; no new landing page is created.
for(const controller of [host,campaign].filter(Boolean)){
 const original=controller.go;
 controller.go=function(id,...args){if(id==='dash')return controller===host?original.call(this,ops?'dsp':'settings',...args):host.go(ops?'dsp':'settings');return original.call(this,id,...args);};
}
const excludedActions=/(?:openAdvRefund|openRefund|submitRefund|openBatchAudit|export[A-Z]|Export|open\w*Copy|copyPlan|copyGroup|copyCreative|duplicate|openAdvEdit|openTenantEdit|editTenant|toggleTenant|App\.openCreate\(|openNewTenant|openAccount\(|openAccountWiz|addStaff|openUfAssetLibrary|saveBrand|confirmPlanStatus|confirmGroupStatus|confirmCreativeStatus)/;
function reconcileEmptyTables(root=document){root.querySelectorAll('table').forEach(table=>{const headers=table.tHead?.rows;if(!headers?.length)return;const count=Array.from(headers[headers.length-1].cells).reduce((sum,cell)=>sum+(cell.colSpan||1),0);for(const body of table.tBodies||[])for(const row of body.rows||[])if(row.cells.length===1){const cell=row.cells[0];if(cell.hasAttribute('colspan')&&cell.querySelector('.empty')&&cell.colSpan!==count)cell.colSpan=count;}});}
window.V1ScopeUI={reconcileEmptyTables};
function prune(){
 document.querySelectorAll('button[onclick],a[onclick],[role="button"][onclick]').forEach(node=>{
  const action=node.getAttribute('onclick')||'';
  const restoredAdvertiserAction=ops&&/^App\.(?:editTenant|toggleTenant|openAdvEdit)\(/.test(action);
  const restoredAccountAction=!ops&&/^App\.(?:openAccount|openAccountWiz|saveNewAccountWiz)\(/.test(action);
  const restoredDeliveryAction=/^CampaignApp\./.test(action)&&!action.includes('openUfAssetLibrary');
  if(!restoredDeliveryAction&&!restoredAccountAction&&((excludedActions.test(action)&&!restoredAdvertiserAction)||/^(?:导出|批量审核|复制广告|复制创意|归档|开通账号)/.test(node.textContent.trim())))node.remove();
 });
 // Exclude complete later-stage sections; retained controls and fields are untouched.
 document.querySelectorAll('.card-head h3,.form-section-title').forEach(title=>{
  if(/^(?:品牌与偏好|第三方安全与合规检测)$/.test(title.textContent.trim()))title.closest('.card')?.remove();
 });
 document.querySelectorAll('.company-compliance,.audit-safety-col,.audit-check-col,.audit-origin-col,.audit-security,.rta-group-setting,.rta-static-value,.creative-library-entry,#batchAuditBtn,[data-topbar-todo],#todoBtn,#bellBtn').forEach(node=>node.remove());
 document.querySelectorAll('button[onclick*="setSettingsTab"]').forEach(node=>{if(ops||!/'(?:basic|roles|directory|accounts)'/.test(node.getAttribute('onclick')))node.remove();});
 document.querySelectorAll('button[onclick*="setFinTab"]').forEach(node=>{if(!node.getAttribute('onclick').includes("'recharge'"))node.remove();});
 // Autonomous DSP recharge is outside v1.0. OPS retains its original manual recharge entry.
 if(!ops)document.querySelectorAll('button[onclick*="openDeposit"],a[onclick*="openDeposit"]').forEach(node=>node.remove());
 document.querySelectorAll('.company-review-compliance-list').forEach(node=>{if(!node.children.length&&!node.textContent.trim())node.remove();});
 reconcileEmptyTables();
}
function start(){host.renderNav();prune();new MutationObserver(prune).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
