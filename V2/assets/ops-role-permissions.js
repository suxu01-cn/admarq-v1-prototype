/* OPS 系统设置：模块、子菜单和操作权限树。 */
(() => {
'use strict';
const A=App,$=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const action=(id,label)=>({id,label});
const branch=(id,label,children)=>({id,label,children});
const TREE=[
 branch('advertisers','广告主',[
  action('advertisers.view','查看列表'),action('advertisers.certification','认证详情'),action('advertisers.certificationReview','身份认证审核'),
  action('advertisers.recharge','发起充值'),action('advertisers.detail','详情'),action('advertisers.edit','编辑'),action('advertisers.status','启用/禁用'),
  action('advertisers.reset','重置登录密码'),action('advertisers.sales','更改销售'),action('advertisers.impersonate','登录其控制台'),
  action('advertisers.certificationEdit','维护认证资料')
 ]),
 branch('delivery','广告投放',[
  action('delivery.view','查看'),action('delivery.create','新建'),action('delivery.edit','编辑'),action('delivery.pause','暂停'),
  action('delivery.resume','恢复投放'),action('delivery.archive','归档'),action('delivery.delete','删除'),action('delivery.submit','提交审核')
 ]),
 branch('adReview','广告审核',[action('adReview.view','查看'),action('adReview.manual','人工审核')]),
 branch('finance','财务管理',[
  branch('finance.recharge','充值管理',[action('finance.recharge.view','查看'),action('finance.recharge.review','审核')]),
 ]),
 branch('settings','系统配置',[
  branch('settings.departments','部门管理',[action('settings.departments.view','查看'),action('settings.departments.edit','修改'),action('settings.departments.create','新增'),action('settings.departments.delete','删除')]),
  branch('settings.accounts','账号配置',[action('settings.accounts.view','查看'),action('settings.accounts.create','新增'),action('settings.accounts.status','启用/暂停'),action('settings.accounts.edit','编辑'),action('settings.accounts.assignRole','分配角色')]),
  branch('settings.roles','角色配置',[action('settings.roles.view','查看'),action('settings.roles.create','新增'),action('settings.roles.edit','编辑 / 配置权限')]),
  branch('settings.trafficlists','黑白名单',[action('settings.trafficlists.view','查看'),action('settings.trafficlists.create','新建'),action('settings.trafficlists.edit','编辑 / 关联投放'),action('settings.trafficlists.delete','删除')]),
 ])
];
const NODES=new Map(),LEAVES=[];
function index(node,path=[]){
 const entry={...node,path:[...path,node.label]};NODES.set(node.id,entry);
 if(node.children)node.children.forEach(child=>index(child,entry.path));else LEAVES.push(entry);
}
TREE.forEach(node=>index(node));
function descendants(id){const n=NODES.get(id);return !n?[]:n.children?n.children.flatMap(child=>descendants(child.id)):[n.id];}
const ALL=LEAVES.map(node=>node.id),KNOWN=new Set(ALL);
const LEGACY={
 '全部模块':ALL,'广告主':descendants('advertisers'),'广告主管理':descendants('advertisers'),'客户管理':descendants('advertisers'),
 '广告投放':descendants('delivery'),'广告审核':descendants('adReview'),'财务管理':descendants('finance'),
 '结算审核':['finance.recharge.review','finance.refund.review'],
 '系统设置':descendants('settings'),'系统配置':descendants('settings'),'账号开通':[],'角色配置':descendants('settings.roles')
};
const DEPENDENCIES={
 'adReview.manual':['adReview.view'],
 'settings.roles.create':['settings.roles.view'],'settings.roles.edit':['settings.roles.view'],
 'settings.accounts.create':['settings.accounts.view','settings.accounts.assignRole'],'settings.accounts.assignRole':['settings.accounts.view'],
 'settings.accounts.edit':['settings.accounts.view'],'settings.accounts.status':['settings.accounts.view'],
};
for(const id of ALL){
 if(id.startsWith('advertisers.')&&id!=='advertisers.view')DEPENDENCIES[id]=['advertisers.view'];
 if(id.startsWith('delivery.')&&id!=='delivery.view')DEPENDENCIES[id]=['delivery.view'];
 if(id.startsWith('finance.')&&!id.endsWith('.view'))DEPENDENCIES[id]=[id.slice(0,id.lastIndexOf('.'))+'.view'];
 if(id.startsWith('settings.departments.')&&!id.endsWith('.view'))DEPENDENCIES[id]=['settings.departments.view'];
 if(id.startsWith('settings.trafficlists.')&&!id.endsWith('.view'))DEPENDENCIES[id]=['settings.trafficlists.view'];
}
for(const id of ['advertisers.certificationReview','advertisers.certificationEdit'])DEPENDENCIES[id].push('advertisers.certification');
function withDependencies(ids){const selected=new Set(ids);let changed;do{changed=false;for(const id of [...selected])for(const dep of DEPENDENCIES[id]||[])if(!selected.has(dep)){selected.add(dep);changed=true;}}while(changed);return [...selected];}
function idsFor(role){
 let ids;
 if(role.id==='super')return ALL.slice();
 if(Array.isArray(role.permissionIds))ids=role.permissionIds.flatMap(id=>id==='finance.view'?['finance.recharge.view','finance.refund.view','finance.payment.view']:id==='finance.review'?['finance.recharge.review','finance.refund.review']:KNOWN.has(id)?[id]:[]);
 else if(role.id==='viewer')ids=['advertisers.view','advertisers.detail','delivery.view','adReview.view','finance.recharge.view','finance.refund.view'];
 else ids=(role.perms||[]).flatMap(label=>LEGACY[label]||[]);
 return withDependencies([...new Set(ids)].filter(id=>KNOWN.has(id)));
}
function legacyFor(role){return role.permissionVersion>=1?(role.legacyPerms||[]):(role.perms||[]).filter(label=>!LEGACY[label]);}
function setError(message,id='opsRoleError'){$(id).textContent=message;if(id==='opsRoleNameError')$('rl-name').focus();}
function treeNode(node,depth=0){
 const row=`<div class="ops-perm-row"><label class="ops-perm-label" onclick="event.stopPropagation()"><input type="checkbox" data-permission="${node.id}" onchange="App.toggleOpsPermission(this.dataset.permission,this.checked)"><span>${esc(node.label)}</span></label>${node.children?`<span class="ops-perm-count" data-permission-count="${node.id}"></span>`:node.id==='settings.security'||node.id==='settings.logs'?'<span class="ops-perm-menu">菜单权限</span>':''}</div>`;
 if(!node.children)return `<li class="ops-perm-leaf">${row}</li>`;
 return `<li class="ops-perm-branch${depth===0?' ops-perm-root':''}"><details data-permission-branch="${node.id}" open><summary><span class="ops-perm-chevron" aria-hidden="true"></span>${row}</summary><ul>${node.children.map(child=>treeNode(child,depth+1)).join('')}</ul></details></li>`;
}
A.addRole=function(){this.openOpsRoleEditor();};
A.editRole=function(id){this.openOpsRoleEditor(id);};
A.openOpsRoleEditor=function(id){
 const role=id?DB.staffRoles.find(row=>row.id===id):null;if(id&&!role)return;
 if(window.OpsAccess&&!OpsAccess.canEditRole(role)){this.toast('当前账号不能配置该角色权限','warn');return;}
 this._opsRoleDraft={id:role?.id||null,selected:new Set(role?idsFor(role):[]),legacy:role?legacyFor(role):[]};
 this.modal(`<div class="modal-head"><div><h3>${role?'编辑角色':'新增角色'}</h3><p>按模块、子菜单和操作配置权限</p></div><div class="spacer"></div><button type="button" class="icon-btn" aria-label="关闭角色配置" onclick="App.closeModal()">${svg(I.x)}</button></div>
 <form id="opsRoleForm" class="ops-role-form" onsubmit="event.preventDefault();App.saveRole()"><div class="modal-body ops-role-editor">
 <div class="ops-role-fields"><div class="field"><label for="rl-name">角色名称 <span class="req">*</span></label><input class="input" id="rl-name" maxlength="40" value="${esc(role?.name)}" placeholder="如：广告审核专员" aria-describedby="opsRoleNameError" oninput="document.getElementById('opsRoleNameError').textContent=''"><p id="opsRoleNameError" class="ops-role-error" role="alert"></p></div><div class="field"><label for="rl-desc">角色说明</label><input class="input" id="rl-desc" maxlength="120" value="${esc(role?.desc)}" placeholder="描述该角色的职责"></div></div>
 <section class="ops-role-permissions" aria-labelledby="opsRolePermissionHeading"><div class="ops-perm-heading"><div><h4 id="opsRolePermissionHeading">配置权限 <span class="req">*</span></h4><p>勾选上级可选择全部下级，部分勾选显示半选状态。</p></div><span class="ops-perm-total" id="opsRoleSelectionCount"></span></div>
 <div class="ops-perm-toolbar"><label><input type="checkbox" id="opsRoleSelectAll" onchange="App.selectAllOpsPermissions(this.checked)">全选</label><div><button type="button" onclick="App.expandOpsPermissions(true)">展开全部</button><button type="button" onclick="App.expandOpsPermissions(false)">收起全部</button><button type="button" onclick="App.selectAllOpsPermissions(false)">清空</button></div></div>
 <div class="ops-perm-tree" id="opsPermissionTree"><ul>${TREE.map(node=>treeNode(node)).join('')}</ul></div>
 ${this._opsRoleDraft.legacy.length?`<div class="ops-role-retained"><span>保留原有权限</span>${this._opsRoleDraft.legacy.map(label=>`<span class="chip">${esc(label)}</span>`).join('')}</div>`:''}
 <p class="ops-perm-note">编辑、审核等操作同时需要对应查看权限；仅可授予本人已有权限。修改本人密码默认开放。</p><p class="ops-role-error" id="opsRoleError" role="alert"></p></section>
 </div><div class="modal-foot"><button type="button" class="btn btn-ghost" onclick="App.closeModal()">取消</button><div class="spacer"></div><button type="submit" class="btn btn-primary">${svg(I.check)}${role?'保存修改':'创建角色'}</button></div></form>`,true);
 document.querySelector('#modalMask .modal')?.classList.add('ops-role-modal');
 this.syncOpsPermissionTree();
};
A.syncOpsPermissionTree=function(){
 const draft=this._opsRoleDraft;if(!draft)return;
 document.querySelectorAll('#opsPermissionTree input[data-permission]').forEach(input=>{
  const ids=descendants(input.dataset.permission),count=ids.filter(id=>draft.selected.has(id)).length;
  input.checked=!!ids.length&&count===ids.length;input.indeterminate=count>0&&count<ids.length;
  input.disabled=!!window.OpsAccess&&!ids.some(id=>OpsAccess.canGrantPermission(id));
  input.setAttribute('aria-checked',input.indeterminate?'mixed':String(input.checked));
 });
 document.querySelectorAll('#opsPermissionTree [data-permission-count]').forEach(label=>{const ids=descendants(label.dataset.permissionCount);label.textContent=`${ids.filter(id=>draft.selected.has(id)).length} / ${ids.length}`;});
 const all=$('opsRoleSelectAll');all.checked=draft.selected.size===ALL.length;all.indeterminate=draft.selected.size>0&&draft.selected.size<ALL.length;all.setAttribute('aria-checked',all.indeterminate?'mixed':String(all.checked));
 $('opsRoleSelectionCount').textContent=`已选 ${draft.selected.size} / ${ALL.length} 项`;
};
A.toggleOpsPermission=function(id,on){
 const draft=this._opsRoleDraft;if(!draft||!NODES.has(id))return;
 const affected=descendants(id).filter(key=>!window.OpsAccess||OpsAccess.canGrantPermission(key));
 for(const key of affected){if(on)draft.selected.add(key);else draft.selected.delete(key);}
 if(on){draft.selected=new Set(withDependencies([...draft.selected]));}
 else{let changed;do{changed=false;for(const [operation,views] of Object.entries(DEPENDENCIES))if(draft.selected.has(operation)&&views.some(view=>!draft.selected.has(view))){draft.selected.delete(operation);changed=true;}}while(changed);}
 $('opsRoleError').textContent='';this.syncOpsPermissionTree();
};
A.selectAllOpsPermissions=function(on){if(!this._opsRoleDraft)return;this._opsRoleDraft.selected=new Set(on?ALL.filter(id=>!window.OpsAccess||OpsAccess.canGrantPermission(id)):[]);$('opsRoleError').textContent='';this.syncOpsPermissionTree();};
A.expandOpsPermissions=function(open){document.querySelectorAll('#opsPermissionTree details').forEach(details=>{details.open=open;});};
A.saveRole=function(){
 const draft=this._opsRoleDraft;if(!draft||!$('opsRoleForm'))return;
 const role=draft.id?DB.staffRoles.find(row=>row.id===draft.id):null;if(draft.id&&!role)return;
 const name=$('rl-name').value.trim(),desc=$('rl-desc').value.trim()||'自定义角色';
 if(!name)return setError('请填写角色名称','opsRoleNameError');
 if(DB.staffRoles.some(row=>row.id!==draft.id&&row.name.toLocaleLowerCase()===name.toLocaleLowerCase()))return setError('该角色名称已存在','opsRoleNameError');
 const permissionIds=withDependencies(ALL.filter(id=>draft.selected.has(id)));
 if(window.OpsAccess&&!OpsAccess.validateRoleGrant(permissionIds,role))return;
 if(!permissionIds.length&&!draft.legacy.length)return setError('请至少选择一项权限');
 const perms=[...TREE.filter(node=>descendants(node.id).some(id=>draft.selected.has(id))).map(node=>node.label),...draft.legacy];
 const data={name,desc,permissionIds,permissionVersion:1,legacyPerms:[...draft.legacy],perms:[...new Set(perms)]};
 if(!role&&window.OpsAccess)Object.assign(data,{createdBy:OpsAccess.actor().member?.user||'',departmentId:OpsAccess.actor().member?.departmentId||''});
 if(role){const previous=role.name;Object.assign(role,data);delete role.positionType;delete role.dataScope;DB.staff.forEach(member=>{if(member.role===previous)member.role=name;});}
 else DB.staffRoles.push({id:'r-'+crypto.randomUUID(),...data});
 const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
 DB.logs.unshift({time:now,actor:window.SESSION?.account||'victor',action:role?'编辑角色':'新建角色',target:name,ip:'203.0.113.5'});
 this.save();this._opsRoleDraft=null;this.closeModal();this.setTab='roles';
 if($('setContent'))this.renderSetTab('roles');else this.go('settings');
 this.toast(role?'角色已更新':'角色已创建');
};
A.set_roles=function(){
 const roles=DB.staffRoles.filter(role=>!window.OpsAccess||OpsAccess.visibleRole(role));
 return `<div class="page-head ops-roles-head"><div><h2>角色管理</h2><p>配置运营成员的模块与操作权限 · 共 ${roles.length} 个角色</p></div><div class="spacer"></div><button type="button" class="btn btn-primary btn-sm" onclick="App.addRole()">${svg(I.plus)}新增角色</button></div><div class="grid cols-2 ops-role-cards">${roles.map(role=>{
  const selected=new Set(idsFor(role)),legacy=legacyFor(role),used=(window.OpsAccess?OpsAccess.rows('staff',DB.staff):DB.staff).filter(member=>member.role===role.name).length,canEdit=!window.OpsAccess||OpsAccess.canEditRole(role);
  const modules=TREE.filter(node=>descendants(node.id).some(id=>selected.has(id)));
   return `<article class="card role-card ops-role-card"><div class="ops-role-card-head"><div><span class="biz-ico">${svg(I.shield)}</span><h3>${esc(role.name)}</h3></div>${canEdit?`<button type="button" class="icon-btn btn-sm" title="编辑角色" aria-label="编辑${esc(role.name)}" data-role-id="${esc(role.id)}" onclick="App.editRole(this.dataset.roleId)">${svg(I.edit)}</button>`: '<span class="cell-sub">—</span>'}</div><p>${esc(role.desc)}</p><div class="perm-tags">${modules.map(node=>`<span class="chip" title="${esc(descendants(node.id).filter(id=>selected.has(id)).map(id=>NODES.get(id).path.slice(1).join(' / ')).join('；'))}">${esc(node.label)}<small>${descendants(node.id).filter(id=>selected.has(id)).length}</small></span>`).join('')}${legacy.map(label=>`<span class="chip">${esc(label)}</span>`).join('')}${!modules.length&&!legacy.length?'<span class="cell-sub">暂未配置权限</span>':''}</div><footer><span>${used} 名成员</span>${role.permissionVersion===1?`<span>${selected.size} 项操作 / 菜单权限</span>`:'<span>可编辑权限配置</span>'}</footer></article>`;
 }).join('')}</div>`;
};
window.OpsRolePermissions={tree:TREE,leafIds:()=>ALL.slice(),roleIds:idsFor,withDependencies};
})();
