/* OPS 本地原型：角色权限、数据归属和授权边界。 */
(() => {
'use strict';
const A=App,D=DB,C=window.CampaignApp,$=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const login=()=>String(localStorage.getItem('54ads_session_ops')||'').trim().toLowerCase();
const same=(a,b)=>!!a&&!!b&&String(a).toLowerCase()===String(b).toLowerCase();
const allIds=()=>OpsRolePermissions.leafIds();
// 演示模式：所有已登录 OPS 账户均使用 Admin 权限，不改写已保存的成员与角色配置。
const DEMO_ADMIN=true;
const fail=message=>{A.toast(message||'当前账号无此操作权限或数据不在可操作范围内','warn');return false;};
function departments(){const rows=[];const walk=(node,path=[])=>{if(!node)return;rows.push({id:node.id,name:node.name,path:[...path,node.name]});(node.children||[]).forEach(child=>walk(child,[...path,node.name]));};walk(D.companyDirectory);return rows;}
function departmentNode(id,node=D.companyDirectory){if(node?.id===id)return node;for(const child of node?.children||[]){const found=departmentNode(id,child);if(found)return found;}return null;}
function inDepartment(target,base){const n=departmentNode(base);return !!target&&!!n&&(n.id===target||(n.children||[]).some(child=>inDepartment(target,child.id)));}
function actor(){
 const user=login(),member=(D.staff||[]).find(row=>same(row.user,user)||same(row.email,user));
 if(DEMO_ADMIN&&user){
  const role=(D.staffRoles||[]).find(row=>row.id==='super')||{id:'super',name:'超级管理员'};
  const demoMember={user,name:user,departmentId:D.companyDirectory?.id,...member,role:role.name,roleId:'super',status:'active'};
  return {member:demoMember,role,root:true,ids:new Set(allIds())};
 }
 if(!member||member.status!=='active')return {member:null,role:null,root:false,ids:new Set()};
 const role=(D.staffRoles||[]).find(row=>row.id===member.roleId)||(D.staffRoles||[]).find(row=>row.name===member.role);
 return {member,role,root:role?.id==='super',ids:new Set(role?OpsRolePermissions.roleIds(role):[])};
}
function has(id){const a=actor();if(id==='advertisers.assignOwner')return !!a.member&&a.root;return allIds().includes(id)&&!!a.member&&(a.root||a.ids.has(id));}
function byId(id){return [...(D.advertisers||[]),...(D.tenants||[]),...(D.campaigns||[]),...(D.adGroups||[]),...(D.creatives||[]),...(D.ads||[]),...(D.audits||[]),...(D.recharges||[]),...(D.refunds||[])].find(row=>row.id===id||row.taskId===id);}
function entity(record,seen=new Set()){
 const row=typeof record==='string'?byId(record):record;if(!row||seen.has(row))return null;seen.add(row);
 if((D.advertisers||[]).includes(row)||(D.tenants||[]).includes(row)){
  if(row.departmentId||row.ownerUser)return row;
  const linked=(D.advertisers||[]).find(item=>item.tenantId===row.id||item.name===row.org)||(D.tenants||[]).find(item=>item.id===row.tenantId||item.org===row.name);
  return linked&&linked!==row?entity(linked,seen):row;
 }
 const advId=row.advertiserId||row.advId,cpId=row.camp||row.campaignId;
 if(advId&&byId(advId))return entity(byId(advId),seen);
 if(cpId&&byId(cpId))return entity(byId(cpId),seen);
 const name=row.advertiser||row.adv,matches=name?[...(D.advertisers||[]).filter(item=>item.name===name),...(D.tenants||[]).filter(item=>item.org===name)]:[];
 if(matches.length>1&&new Set(matches.map(item=>item.tenantId||item.id)).size>1)return null;
 return matches.length?entity(matches[0],seen):row;
}
function canRecord(record,kind='business'){
 const a=actor();if(!a.member)return false;if(a.root)return true;
 const row=typeof record==='string'?byId(record):record;if(!row)return false;
 const manager=a.member?.positionType==='manager';
 if(kind==='staff')return manager?inDepartment(row.departmentId,a.member.departmentId):same(row.user,a.member.user);
 if(kind==='log'){
  const target=(D.staff||[]).find(member=>[member.user,member.name,member.email].some(key=>same(key,row.actor)));
  return manager?!!target&&inDepartment(target.departmentId,a.member.departmentId):!!target&&same(target.user,a.member.user);
 }
 const source=entity(row);return !!source&&(manager?inDepartment(source.departmentId,a.member.departmentId):same(source.ownerUser,a.member.user));
}
function rows(kind,list){return (list||[]).filter(row=>canRecord(row,kind));}
function canGrantRole(role){const a=actor();if(!a.member||!role)return false;if(a.root)return true;if(role.id==='super')return false;return OpsRolePermissions.roleIds(role).every(id=>a.ids.has(id))&&!(role.legacyPerms||[]).length;}
function visibleRole(role){const a=actor();return a.root||role.id===a.role?.id||canGrantRole(role)&&(!role.departmentId||inDepartment(role.departmentId,a.member?.departmentId));}
function canEditRole(role){const a=actor();return has(role?'settings.roles.edit':'settings.roles.create')&&(!role||(a.root||role.id!==a.role?.id&&visibleRole(role)&&canGrantRole(role)&&D.staff.filter(member=>member.roleId===role.id||member.role===role.name).every(member=>canRecord(member,'staff'))));}
function validateRoleGrant(ids,role){if(!canEditRole(role))return fail('不能修改当前使用的角色，或该角色超出本人授权范围');if(!actor().root&&ids.some(id=>!has(id)))return fail('不能授予超出本人权限的角色');if(role?.id==='super'&&ids.length!==allIds().length)return fail('超级管理员需保留完整权限');return true;}
function canAssignPosition(position,target){const a=actor();return ['staff','manager'].includes(position)&&(a.root||(!(target&&same(target.user,a.member?.user)&&position!==target.positionType)&&(position==='staff'||a.member?.positionType==='manager')));}
function positionField(id,value){return `<div class="field ops-member-position"><label for="${id}">岗位类型 <span class="req">*</span></label><select class="select" id="${id}"><option value="staff"${value==='staff'?' selected':''}>普通岗</option><option value="manager"${value==='manager'?' selected':''}${!canAssignPosition('manager')?' disabled':''}>管理岗</option></select><div class="cell-sub">管理岗可操作本部门的数据；普通岗仅限本人负责的数据。</div></div>`;}
function bootstrap(){
 const seed=node=>{if(!node)return;node.id=node.id||'OPS-DEPT-'+crypto.randomUUID();(node.children||[]).forEach(seed);};seed(D.companyDirectory);
 const list=departments(),get=name=>list.filter(d=>d.name===name).length===1?list.find(d=>d.name===name)?.id:'';
 if(!D.opsAccess){
  D.opsAccess={version:1,ownerAccount:login()||'victor'};
  const current=(D.staff||[]).find(member=>same(member.user,login())||same(member.email,login()));
  if(!current&&login())D.staff.unshift({user:login(),email:login(),name:login(),role:'超级管理员',roleId:'super',status:'active',login:'—',departmentId:D.companyDirectory.id});
 }
 const defaults={victor:D.companyDirectory.id,'amy.ops':get('广告变现部门'),'leo.audit':get('游戏发行部'),'mia.fin':get('内容业务部门'),'rex.risk':get('综合媒体部')};
 for(const member of D.staff||[]){if(!member.roleId)member.roleId=D.staffRoles.find(role=>role.name===member.role)?.id||'';if(!member.departmentId&&defaults[member.user])member.departmentId=defaults[member.user];if(!['staff','manager'].includes(member.positionType)){const role=D.staffRoles.find(row=>row.id===member.roleId)||D.staffRoles.find(row=>row.name===member.role);member.positionType=role?.positionType==='manager'||role?.dataScope==='department'||!role?.positionType&&['super','manager'].includes(role?.id)?'manager':'staff';}delete member.dataScope;}
 for(const role of D.staffRoles||[]){delete role.positionType;delete role.dataScope;}
 for(const adv of [...(D.advertisers||[]),...(D.tenants||[]).filter(t=>t.type==='dsp')]){
  if(!adv.departmentId&&adv.dept)adv.departmentId=get(adv.dept)||'';
  if(adv.ownerUser===undefined)adv.ownerUser='';
 }
 for(const adv of D.advertisers||[]){const linked=D.tenants.find(t=>t.id===adv.tenantId||t.org===adv.name);if(linked){if(!linked.departmentId)linked.departmentId=adv.departmentId||'';if(!adv.departmentId)adv.departmentId=linked.departmentId||'';if(!linked.ownerUser)linked.ownerUser=adv.ownerUser||'';}}
}
const SETTINGS={directory:['settings.departments.view'],team:['settings.accounts.view'],roles:['settings.roles.view'],security:[],trafficlists:['settings.trafficlists.view']};
const FINANCE={recharge:'finance.recharge.view'};
function canTab(tab){return !!actor().member&&Object.hasOwn(SETTINGS,tab)&&(!SETTINGS[tab].length||SETTINGS[tab].some(has));}
function canPage(page){if(page==='settings')return !!actor().member;if(['dsp','tenantdetail'].includes(page))return has('advertisers.view');if(page==='audit')return has('adReview.view');if(page==='auditview')return has('adReview.view');if(page==='auditreview')return has('adReview.manual');if(page==='finance')return Object.values(FINANCE).some(has);if(['ads','plans','campdetail','groupdetail'].includes(page))return has('delivery.view');return false;}
window.OpsAccess={actor,has,rows,canRecord,departments,inDepartment,entity,canPage,canTab,canGrantRole,visibleRole,canEditRole,canGrantPermission:id=>has(id),validateRoleGrant,scopeInfo(record){const r=entity(record);return `${departments().find(d=>d.id===r?.departmentId)?.name||'未分配部门'} · ${(D.staff||[]).find(s=>s.user===r?.ownerUser)?.name||'未分配负责人'}`;}};
const P=window.OpsAccess;
function wrap(object,name,fn){const old=object?.[name];if(typeof old==='function')object[name]=function(...args){return fn.call(this,old.bind(this),...args);};}
wrap(A,'load',function(old,...args){const result=old(...args);bootstrap();return result;});
function allow(permission,record,kind){return has(permission)&&(record===undefined||canRecord(record,kind));}
function requirePermission(permission,record,kind){return allow(permission,record,kind)||fail();}
const adv=id=>(D.tenants||[]).find(t=>t.id===id)||(D.advertisers||[]).find(a=>a.id===id);
const task=id=>(D.audits||[]).find(t=>t.taskId===id);
const staff=user=>(D.staff||[]).find(row=>row.user===user);
const group=id=>(D.adGroups||[]).find(row=>row.id===id),creative=id=>(D.creatives||[]).find(row=>row.id===id)||(D.ads||[]).find(row=>row.id===id),plan=id=>(D.campaigns||[]).find(row=>row.id===id);
const rules=new Map();
function protect(object,name,permission,target){
 if(typeof object?.[name]!=='function')return;
 rules.set((object===C?'CampaignApp.':'App.')+name,{permission,target});
 wrap(object,name,function(old,...args){const id=typeof permission==='function'?permission.call(this,args):permission,record=target?target.call(this,args):undefined;if(!requirePermission(id,record))return false;const result=old(...args);apply();return result;});
}
for(const [permission,names] of Object.entries({
 'advertisers.detail':['openTenant','openAdvertiserMembers'],
 'advertisers.certification':['openDspKyc','openAdvKyc','previewKycDoc'],
 'advertisers.certificationReview':['reviewDspKyc','reviewAdvKyc','setKycClientClass','setKycQueryResult','startSanctionsDueDiligence'],
 'advertisers.certificationEdit':['saveOpsRepresentative','saveOpsUbo','addOpsUbo','removeOpsUbo','uploadOpsKycDocument'],
 'advertisers.bankEdit':['saveOpsBankAccount'],'advertisers.reset':['resetPwd'],'advertisers.impersonate':['impersonate'],
 'advertisers.recharge':['openAdvRecharge'],'advertisers.refund':['openAdvRefund','submitAdvRefund'],
 'advertisers.edit':['editTenant','saveTenantEdit','openAdvEdit','submitAdvEdit'],'advertisers.status':['toggleTenant','confirmDisableTenant','toggleAdv'],
 'advertisers.sales':['openChangeTenantSales','saveTenantSales'],
})){for(const name of names)protect(A,name,permission,args=>adv(args[0]||A.detailId));}
protect(A,'openCreate','advertisers.create');protect(A,'submitTenant','advertisers.create');protect(A,'submitAdvCreate','advertisers.create');protect(A,'openAdvCreate','advertisers.create');
protect(A,'saveTenantWiz','advertisers.edit',()=>adv(A.wizEdit));
protect(A,'submitAdvRecharge','advertisers.recharge',()=>adv($('advRcAdv')?.value||A.advRechargeAccount));
for(const [type,prefix] of [['recharges','recharge'],['refunds','refund']]){
 const get=id=>(D[type]||[]).find(row=>row.id===id);
 for(const name of prefix==='recharge'?['openRechargeView','openRechargeVoucher']:['openRefundDetail'])protect(A,name,`finance.${prefix}.view`,args=>get(args[0]));
 for(const name of prefix==='recharge'?['openRechargeReview','submitRechargeAct']:['openRefundReview','submitRefundReview'])protect(A,name,`finance.${prefix}.review`,args=>get(args[0]));
}
protect(A,'openPaymentConfig',args=>args[1]===true?'finance.payment.view':'finance.payment.edit');protect(A,'savePaymentConfig','finance.payment.edit');protect(A,'testPaymentChannel','finance.payment.edit');protect(A,'togglePaymentChannel','finance.payment.status');
protect(A,'openAuditView','adReview.view',args=>task(args[0]));protect(A,'openAuditReview','adReview.manual',args=>task(args[0]));protect(A,'auditAct','adReview.manual',args=>task(args[0]));
for(const name of ['openBatchAudit','confirmBatchAudit'])wrap(A,name,()=>fail('批量审核不在当前版本范围内'));
protect(A,'addRole','settings.roles.create');protect(A,'editRole','settings.roles.edit');
for(const [permission,names] of Object.entries({'settings.departments.create':['addDirectoryNode'],'settings.departments.edit':['editDirectoryNode'],'settings.departments.delete':['deleteDirectoryNode','confirmDeleteDirectoryNode'],'settings.params.edit':['saveParams','saveShareRules','confirmSaveShareRules','addShareRule','delShareRule'],'settings.basic.platform.edit':['uploadLogo','removeLogo','applyAccent']}))for(const name of names)protect(A,name,permission);
protect(A,'saveDirectoryNode',args=>args[0]==='add'?'settings.departments.create':'settings.departments.edit');
for(const method of ['addDirectoryNode','editDirectoryNode','deleteDirectoryNode','confirmDeleteDirectoryNode','saveDirectoryNode'])wrap(A,method,function(old,...args){
 const path=method==='saveDirectoryNode'?args[1]:args[0],node=this.directoryNode(path),a=actor();
 if(!a.root&&(!node||!inDepartment(node.id,a.member?.departmentId)))return fail('不能维护本部门范围以外的组织');
 if(method==='confirmDeleteDirectoryNode'&&node&&[...(D.staff||[]),...(D.advertisers||[]),...(D.tenants||[])].some(row=>inDepartment(row.departmentId,node.id)))return fail('部门仍有关联成员或业务数据，请先转移归属');
 const result=old(...args);if(method==='saveDirectoryNode'){bootstrap();this.save();}return result;
});
for(const name of ['editStaff','toggleStaff','saveEditedStaff'])wrap(A,name,function(old,user,...args){
 const target=staff(user),a=actor(),permission=name==='toggleStaff'?'settings.accounts.status':'settings.accounts.edit';
 let pendingDepartment,pendingPosition;
 if(!target||!has(permission)||!canRecord(target,'staff'))return fail();
 if(!a.root&&(target.roleId==='super'||target.role===D.staffRoles.find(r=>r.id==='super')?.name))return fail('不能修改超级管理员账号');
 if(name==='toggleStaff'&&same(user,a.member?.user))return fail('不能停用当前登录账号');
 if(name==='saveEditedStaff'){
  const requested=$('edit-staff-role')?.value||target.role,role=D.staffRoles.find(r=>r.name===requested),departmentId=$('edit-staff-department')?.value||target.departmentId;
  if(requested!==target.role&&(!has('settings.accounts.assignRole')||!canGrantRole(role)||same(user,a.member?.user)))return fail('不能为当前账号提权，或所选角色超出授权范围');
  if(!departmentNode(departmentId)||!a.root&&!inDepartment(departmentId,a.member?.departmentId))return fail('请选择本人部门范围内的有效部门');
  pendingPosition=$('edit-staff-position')?.value;if(!canAssignPosition(pendingPosition,target))return fail('请选择可分配的岗位类型');
  pendingDepartment=departmentId;
 }
 const result=old(user,...args);
 if(name==='saveEditedStaff'&&!$('modalMask').classList.contains('open')){target.departmentId=pendingDepartment;target.positionType=pendingPosition;target.roleId=D.staffRoles.find(r=>r.name===target.role)?.id||'';A.save();if(this.cur==='settings'&&this.setTab==='team')this.renderSetTab('team');}
 if(name==='editStaff'){
  const field=document.createElement('div');field.className='field ops-member-department';field.innerHTML=`<label for="edit-staff-department">所属部门 <span class="req">*</span></label>${memberDepartmentTree('edit-staff-department',target.departmentId)}`;$('edit-staff-role').closest('.field').insertAdjacentHTML('afterend',positionField('edit-staff-position',target.positionType||'staff'));$('edit-staff-position').closest('.field').after(field);
  limitRoleOptions($('edit-staff-role'),target.role);if(!has('settings.accounts.assignRole')||same(user,a.member?.user))$('edit-staff-role').disabled=true;
 }
 apply();return result;
});
for(const [name,permission] of [['editStaff','settings.accounts.edit'],['saveEditedStaff','settings.accounts.edit'],['toggleStaff','settings.accounts.status'],['addStaff','settings.accounts.create'],['saveStaff','settings.accounts.create']])rules.set('App.'+name,{permission});
function memberDepartmentTree(id,value){
 const a=actor(),allowed=new Set(departments().filter(d=>a.root||inDepartment(d.id,a.member?.departmentId)).map(d=>d.id));
 const row=node=>{
  const children=(node.children||[]).map(row).join('');
  if(!allowed.has(node.id))return children;
  const childId=id+'-children-'+node.id,selected=node.id===value;
  return `<li><div class="ops-dept-row${selected?' is-selected':''}">${children?`<button type="button" class="ops-dept-toggle" aria-expanded="true" aria-controls="${esc(childId)}" aria-label="收起${esc(node.name)}" data-department-name="${esc(node.name)}" onclick="App.toggleMemberDepartment(this)">${svg('<path d="m9 5 7 7-7 7"/>')}</button>`:'<span class="ops-dept-spacer"></span>'}<label class="ops-dept-option"><input type="radio" name="${id}-choice" value="${esc(node.id)}" ${selected?'checked':''} data-department-input="${id}" onchange="App.selectMemberDepartment(this.value,this.dataset.departmentInput)">${svg('<path d="M3 7h6l2 2h10v10H3z"/>')}<span>${esc(node.name)}</span></label></div>${children?`<ul id="${esc(childId)}">${children}</ul>`:''}</li>`;
 };
 const selected=departments().find(d=>d.id===value);
 return `<input type="hidden" id="${id}" value="${esc(value||'')}"><div class="ops-department-tree"><div class="ops-department-path" id="${id}-path">${esc(selected?.path.join(' / ')||'请选择所属部门')}</div><fieldset class="ops-department-scroll" aria-label="选择所属部门"><ul>${row(D.companyDirectory)}</ul></fieldset></div>`;
}
A.toggleMemberDepartment=function(button){const list=$(button.getAttribute('aria-controls'));if(!list)return;const expanded=button.getAttribute('aria-expanded')==='true';list.hidden=expanded;button.setAttribute('aria-expanded',String(!expanded));button.setAttribute('aria-label',(expanded?'展开':'收起')+button.dataset.departmentName);};
A.selectMemberDepartment=function(id,fieldId='st-department'){
 const node=departments().find(d=>d.id===id),a=actor();if(!node||!a.root&&!inDepartment(id,a.member?.departmentId))return fail();
 const input=$(fieldId),field=input?.closest('.ops-member-department');if(!input||!field)return;
 input.value=id;if(fieldId==='st-department'&&this.staffWiz)this.staffWiz.departmentId=id;
 const path=$(fieldId+'-path');if(path)path.textContent=node.path.join(' / ');
 field.querySelectorAll('.ops-dept-option input[type="radio"]').forEach(option=>{option.checked=option.value===id;option.closest('.ops-dept-row').classList.toggle('is-selected',option.checked);});
};
function departmentSelect(id,value){const a=actor();return `<select class="select" id="${id}"><option value="">请选择所属部门</option>${departments().filter(d=>a.root||inDepartment(d.id,a.member?.departmentId)).map(d=>`<option value="${esc(d.id)}"${d.id===value?' selected':''}>${esc(d.path.join(' / '))}</option>`).join('')}</select>`;}
function limitRoleOptions(select,current){if(!select)return;for(const option of [...select.options]){const role=D.staffRoles.find(r=>r.name===option.value);if(option.value!==current&&!canGrantRole(role))option.remove();}}
wrap(A,'addStaff',function(old,...args){if(!has('settings.accounts.create')||!has('settings.accounts.assignRole'))return fail();const result=old(...args);if(this.staffWiz){this.staffWiz.departmentId=actor().member?.departmentId||'';this.staffWiz.positionType='staff';const roles=D.staffRoles.filter(canGrantRole);if(!canGrantRole(D.staffRoles.find(r=>r.name===this.staffWiz.role)))this.staffWiz.role=roles[0]?.name||'';this.renderStaffWiz();}return result;});
wrap(A,'staffWizBody',function(old,...args){let html=old(...args),w=this.staffWiz;if(w.step===1)html+=positionField('st-position',w.positionType||'staff')+`<div class="field ops-member-department"><label for="st-department">所属部门 <span class="req">*</span></label>${memberDepartmentTree('st-department',w.departmentId||actor().member?.departmentId)}</div>`;if(w.step===3)html+=`<div class="doc-note">岗位类型：${w.positionType==='manager'?'管理岗':'普通岗'} · 所属部门：${esc(departments().find(d=>d.id===w.departmentId)?.path.join(' / ')||'未选择')}</div>`;return html;});
wrap(A,'renderStaffWiz',function(old,...args){const result=old(...args);limitRoleOptions($('st-role'));return result;});
wrap(A,'readStaffWizStep',function(old,...args){const result=old(...args);if(this.staffWiz?.step===1){this.staffWiz.departmentId=$('st-department')?.value||'';this.staffWiz.positionType=$('st-position')?.value||'';}return result;});
wrap(A,'validateStaffWizStep',function(old,...args){if(this.staffWiz?.step===1&&(!departmentNode(this.staffWiz.departmentId)||!canAssignPosition(this.staffWiz.positionType)||!canGrantRole(D.staffRoles.find(r=>r.name===this.staffWiz.role))))return fail('请选择有效部门、岗位类型和本人可分配的角色');return old(...args);});
wrap(A,'saveStaff',function(old,...args){const w=this.staffWiz,a=actor();if(!has('settings.accounts.create')||!has('settings.accounts.assignRole')||!w||!canGrantRole(D.staffRoles.find(r=>r.name===w.role))||!departmentNode(w.departmentId)||!canAssignPosition(w.positionType)||!a.root&&!inDepartment(w.departmentId,a.member?.departmentId))return fail();const result=old(...args),row=staff(w.user);if(row){row.departmentId=w.departmentId;row.positionType=w.positionType;row.roleId=D.staffRoles.find(r=>r.name===w.role)?.id||'';row.createdBy=a.member.user;A.save();if(this.cur==='settings'&&this.setTab==='team')this.renderSetTab('team');}return result;});

A.openOpsOwnership=function(id){
 const record=adv(id);if(!requirePermission('advertisers.assignOwner',record))return;
 this._opsOwnershipId=id;
 this.modal(`<div class="modal-head"><div><h3>分配数据归属</h3><p>${esc(record.org||record.name)}</p></div><div class="spacer"></div><button type="button" class="icon-btn" onclick="App.closeModal()">${svg(I.x)}</button></div><div class="modal-body"><div class="field"><label for="opsOwnerDepartment">所属部门 <span class="req">*</span></label>${departmentSelect('opsOwnerDepartment',record.departmentId)}</div><div class="field"><label for="opsOwnerUser">负责人</label><select class="select" id="opsOwnerUser"></select><div class="cell-sub">未分配负责人时，普通岗不可访问该数据。</div></div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">取消</button><button type="button" class="btn btn-primary" onclick="App.saveOpsOwnership()">保存归属</button></div>`);
 $('opsOwnerDepartment').onchange=()=>this.updateOpsOwnerOptions();this.updateOpsOwnerOptions(record.ownerUser);
};
A.updateOpsOwnerOptions=function(selected=''){const dept=$('opsOwnerDepartment').value;$('opsOwnerUser').innerHTML='<option value="">暂不分配</option>'+D.staff.filter(member=>member.status==='active'&&inDepartment(member.departmentId,dept)).map(member=>`<option value="${esc(member.user)}"${member.user===selected?' selected':''}>${esc(member.name)} · ${esc(member.user)}</option>`).join('');};
A.saveOpsOwnership=function(){
 const record=adv(this._opsOwnershipId),a=actor();if(!requirePermission('advertisers.assignOwner',record))return;
 const departmentId=$('opsOwnerDepartment').value,ownerUser=$('opsOwnerUser').value,member=staff(ownerUser);
 if(!departmentNode(departmentId)||!a.root&&!inDepartment(departmentId,a.member.departmentId)||ownerUser&&(!member||!inDepartment(member.departmentId,departmentId)))return fail('请选择授权范围内的部门和负责人');
 Object.assign(record,{departmentId,ownerUser});const other=(D.advertisers||[]).find(row=>row.tenantId===record.id||row.name===record.org)||(D.tenants||[]).find(row=>row.id===record.tenantId||row.org===record.name);if(other)Object.assign(other,{departmentId,ownerUser});
 D.logs.unshift({time:new Date().toLocaleString('sv-SE'),actor:a.member.user,action:'分配数据归属',target:record.org||record.name,ip:'本地原型'});this.save();this.closeModal();this.go('dsp');this.toast('数据归属已更新');
};
wrap(A,'submitTenant',function(old,...args){const before=new Set(D.tenants.map(row=>row.id)),a=actor(),result=old(...args);for(const row of D.tenants)if(!before.has(row.id))Object.assign(row,{departmentId:a.member?.departmentId||'',ownerUser:a.member?.user||''});A.save();return result;});
for(const method of ['submitAdvRecharge','submitAdvRefund'])wrap(A,method,function(old,...args){const collection=method==='submitAdvRecharge'?D.recharges:D.refunds,before=new Set(collection.map(row=>row.id)),result=old(...args);for(const row of collection)if(!before.has(row.id))row.requesterUser=actor().member?.user||'';A.save();return result;});
for(const method of ['submitRechargeAct','submitRefundReview'])wrap(A,method,function(old,id,...args){const row=(method==='submitRechargeAct'?D.recharges:D.refunds).find(row=>row.id===id);if(row?.requesterUser&&same(row.requesterUser,actor().member?.user))return fail('发起人不能审核本人提交的申请');return old(id,...args);});
for(const method of ['openRechargeReview','openRefundReview'])wrap(A,method,function(old,id,...args){const row=(method==='openRechargeReview'?D.recharges:D.refunds).find(row=>row.id===id);if(row?.requesterUser&&same(row.requesterUser,actor().member?.user))return fail('发起人不能审核本人提交的申请');return old(id,...args);});
wrap(A,'saveBrand',function(old,...args){
 const platform=has('settings.basic.platform.edit'),subject=has('settings.basic.subject.edit');if(!platform&&!subject)return fail();
 const snapshot=structuredClone(D.profile);
 for(const [id,key,allowed] of [['bd-company','company',platform],['bd-lang','lang',platform],['bd-entity','entity',subject],['bd-supmail','supportEmail',subject]])if(!allowed&&$(id))$(id).value=snapshot[key]||'';
 const result=old(...args);
 if(!platform)for(const key of ['company','lang','logo','accent'])D.profile[key]=snapshot[key];
 if(!subject)for(const key of ['entity','supportEmail'])D.profile[key]=snapshot[key];
 this.save();this._applyPlatformCfg?.();return result;
});

const cContext=()=>plan(C?.curCamp)||adv(C?.opsSelectedOwnerId?.()||C?.opsAdvertiserId);
const cItem=(type,id)=>type==='group'?group(id):type==='creative'?creative(id):plan(id);
if(C){
 for(const [permission,names] of Object.entries({
  'delivery.view':['openPlan','openGroupDetail','openCreativePreview','previewCreative'],
  'delivery.create':['startRtbCreate','beginNewRtb','startNewGroup','openNewCreativeForGroup','openNewAd','openCopyCreative'],
  'delivery.edit':['openCampaignEdit','openGroupEdit','openCreative','openRtbCreativeEdit','saveUnifiedCreativeEdit','saveRtbCreativeEdit'],
  'delivery.submit':['submitUnifiedWithSources','submitCreativeV1','submitAd','submitUnified','submitStandaloneUnifiedCreative'],
 }))for(const name of names)protect(C,name,permission,args=>args[0]?(plan(args[0])||group(args[0])||creative(args[0])||cContext()):undefined);
 for(const name of ['saveUfCampaign','saveUfGroup','saveUfCreative','saveRtbDraft','saveUnifiedCreativeCopy'])protect(C,name,()=>C.editFlow&&C.editFlow.type!=='creativeCopy'?'delivery.edit':'delivery.create',()=>cContext()||undefined);
 for(const [name,permission] of [['confirmArchiveDeliveryObject','delivery.archive'],['archiveDeliveryObject','delivery.archive'],['confirmDeleteDeliveryObject','delivery.delete'],['deleteDeliveryObject','delivery.delete']])protect(C,name,permission,args=>cItem(args[0],args[1]));
 for(const [name,get] of [['confirmGroupStatus',group],['confirmCreativeStatus',creative]])protect(C,name,args=>get(args[0])?.status==='paused'?'delivery.resume':'delivery.pause',args=>get(args[0]));
 protect(C,'confirmPlanStatus',args=>args[1]==='active'?'delivery.resume':'delivery.pause',args=>plan(args[0]));
 for(const name of ['applyPlanStatus','confirmBulkPlanStatus'])wrap(C,name,function(old,...args){const ids=name==='applyPlanStatus'?args[0]:[...(this.unifiedSelected||[])],status=name==='applyPlanStatus'?args[1]:args[0];if(!has(status==='active'?'delivery.resume':'delivery.pause')||!ids.length||ids.some(id=>!canRecord(plan(id))))return fail();return old(...args);});
 for(const name of ['applyGroupStatus','applyCreativeStatus','toggleGroupStatus','toggleCreativeStatus','togglePlan','toggleGroup','toggleCreative'])if(typeof C[name]==='function')wrap(C,name,function(old,id,...args){const item=plan(id)||group(id)||creative(id);if(!item||!requirePermission(item.status==='paused'?'delivery.resume':'delivery.pause',item))return false;return old(id,...args);});
 rules.set('CampaignApp.confirmBulkPlanStatus',{permission:args=>args[0]==='active'?'delivery.resume':'delivery.pause'});
}

function fallback(){return ['dsp','ads','audit','finance','settings'].find(canPage)||'settings';}
wrap(A,'go',function(old,page,...args){
 if(page==='dash')page=fallback();
 if(!canPage(page))return fail('当前账号无权访问该页面');
 if(page==='tenantdetail'&&!canRecord(adv(this.detailId)))return fail();
 if(['auditview','auditreview'].includes(page)&&!canRecord(task(this.curAudit)))return fail();
 const result=old(page,...args);apply();return result;
});
if(C)wrap(C,'go',function(old,page,...args){
 const business=['plans','campdetail','groupdetail','newplan','newad','adsources','assetpicker','creatives','assets'];
 if(!business.includes(page)&&!canPage(page))return fail('当前账号无权访问该页面');
 if(business.includes(page)){
  if(!has('delivery.view'))return fail();
  if(['campdetail','groupdetail'].includes(page)&&!canRecord(cContext()))return fail();
  if(['newplan','newad','adsources','assetpicker'].includes(page)&&!has(this.editFlow&&this.editFlow.type!=='creativeCopy'?'delivery.edit':'delivery.create'))return fail();
 }
 const result=old(page,...args);apply();return result;
});
wrap(A,'after_settings',function(old,...args){if(!canTab(this.setTab))this.setTab=Object.keys(SETTINGS).find(canTab)||'security';const result=old(...args);document.querySelectorAll('#setTabs button').forEach(button=>button.classList.toggle('active',button.getAttribute('onclick')?.includes("'"+this.setTab+"'")));return result;});
wrap(A,'set_security',function(old,...args){return old(...args).replace('ops@admarq.com',esc(actor().member?.email||actor().member?.user||''));});
wrap(A,'renderSetTab',function(old,tab){if(!canTab(tab))return fail('当前账号无权访问该设置');const result=old(tab);apply();return result;});
wrap(A,'after_finance',function(){const allowed=Object.keys(FINANCE).filter(tab=>has(FINANCE[tab]));this.finTab=allowed.includes(this.finTab)?this.finTab:allowed[0];if(this.finTab)this.renderFinTab(this.finTab);});
wrap(A,'renderFinTab',function(old,tab){if(!has(FINANCE[tab]))return fail();const result=old(tab);document.querySelectorAll('#finTabs button').forEach(button=>button.classList.toggle('active',button.getAttribute('onclick')?.includes("'"+tab+"'")));apply();return result;});
wrap(A,'set_log',function(old,...args){const logs=D.logs;try{D.logs=rows('log',logs);return old(...args);}finally{D.logs=logs;}});
wrap(A,'renderNav',function(old,...args){const result=old(...args);apply();return result;});
function visibility(el,allowed){if(allowed)el.removeAttribute('data-ops-denied');else el.setAttribute('data-ops-denied','');}
function apply(){
 if(!actor().member)return;
 document.querySelectorAll('#nav [data-id]').forEach(button=>visibility(button,canPage(button.dataset.id)));
 document.querySelectorAll('#nav .nav-group-label').forEach(label=>{let node=label.nextElementSibling,found=false;while(node&&!node.classList.contains('nav-group-label')){if(node.matches('[data-id]')&&!node.hasAttribute('data-ops-denied'))found=true;node=node.nextElementSibling;}visibility(label,found);});
 document.querySelectorAll('#setTabs button').forEach(button=>{const tab=button.getAttribute('onclick')?.match(/,'([^']+)'/);if(tab)visibility(button,canTab(tab[1]));});
 document.querySelectorAll('#finTabs button').forEach(button=>{const tab=button.getAttribute('onclick')?.match(/,'([^']+)'/);if(tab)visibility(button,has(FINANCE[tab[1]]));});
 document.querySelectorAll('#content [onclick],#modalMask [onclick],#deliveryMoreMenu [onclick]').forEach(el=>{
  const code=el.getAttribute('onclick')||'';let allowed=true,checked=false;const matches=[...code.matchAll(/(App|CampaignApp)\.([A-Za-z0-9_]+)\(([^)]*)\)/g)];
  for(const [,object,name,raw] of matches){
   if(['openBatchAudit','confirmBatchAudit'].includes(name)){allowed=false;checked=true;continue;}
   const rule=rules.get(object+'.'+name);if(!rule)continue;checked=true;
   const args=raw.split(',').map(value=>{const v=value.trim();return /^['"]/.test(v)?v.slice(1,-1):v==='true'?true:v==='false'?false:v;});
   const permission=typeof rule.permission==='function'?rule.permission.call(object==='CampaignApp'?C:A,args):rule.permission;
   if(!has(permission))allowed=false;
   if(object==='App'&&['openRechargeReview','submitRechargeAct','openRefundReview','submitRefundReview'].includes(name)){const row=(name.includes('Refund')?D.refunds:D.recharges).find(row=>row.id===args[0]);if(row?.requesterUser&&same(row.requesterUser,actor().member?.user))allowed=false;}
   if(object==='App'&&['addDirectoryNode','editDirectoryNode','deleteDirectoryNode','confirmDeleteDirectoryNode','saveDirectoryNode'].includes(name)&&!actor().root){const node=A.directoryNode(name==='saveDirectoryNode'?args[1]:args[0]);if(!node||!inDepartment(node.id,actor().member?.departmentId))allowed=false;}
  }
  if(checked)visibility(el,allowed);
 });
 for(const [id,permission] of [['auditApprove','adReview.manual'],['auditReject','adReview.manual'],['auditViewReview','adReview.manual']])if($(id))visibility($(id),has(permission));
 document.querySelectorAll('.audit-check-col').forEach(el=>visibility(el,false));
 if(A.cur==='settings'&&A.setTab==='basic')document.querySelectorAll('#setContent > .card').forEach(card=>{const subject=card.querySelector('h3')?.textContent==='平台主体',prefix=subject?'settings.basic.subject':'settings.basic.platform';visibility(card,has(prefix+'.view'));if(!has(prefix+'.edit')){card.querySelectorAll('input,select,textarea').forEach(input=>input.disabled=true);card.querySelectorAll('button').forEach(button=>visibility(button,false));}});
 if(A.cur==='settings'&&A.setTab==='params'&&!has('settings.params.edit'))document.querySelectorAll('#setContent input,#setContent select').forEach(input=>input.disabled=true);
 if(!actor().root){document.querySelectorAll('[onclick*="resetData"],[onclick*="openNotifCenter"],[onclick*="toggleNotif"]').forEach(el=>visibility(el,false));}
}
let queued=false;const observer=new MutationObserver(()=>{if(!queued){queued=true;queueMicrotask(()=>{queued=false;apply();});}});
document.addEventListener('DOMContentLoaded',()=>{observer.observe(document.body,{subtree:true,childList:true});apply();});
P.refresh=()=>{A.renderNav();A.closeModal();A.go(canPage(A.cur)?A.cur:fallback());};
P.apply=apply;
})();
