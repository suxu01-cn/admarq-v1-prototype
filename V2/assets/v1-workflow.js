/* v1.0 business completion. Reuse original views, fields, classes and dialogs. */
(()=>{
'use strict';
const A=App,D=DB,C=window.CampaignApp,ops=/ops\.html$/.test(location.pathname),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}},write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const wrap=(o,name,fn)=>{if(typeof o?.[name]!=='function')return;const old=o[name];o[name]=function(...args){return fn.call(this,old.bind(this),...args);};};
const time=()=>new Date().toLocaleString('sv-SE').slice(0,19);
const keyMatch=(row,dsp)=>{if(!row||!dsp)return false;const a=dsp.profile?.account||{},subject=dsp.activeAdvertiserId||a.advertiserSubjectId;if(subject&&row.advertiserSubjectId)return row.advertiserSubjectId===subject;const ids=[a.tenantId,a.advertiserId,subject].filter(Boolean);return ids.includes(row.id)||ids.includes(row.tenantId)||!!a.email&&[row.email,row.user,row.kycEmail].includes(a.email);};
const tenantFor=entity=>(D.tenants||[]).find(t=>t.type==='dsp'&&(t.id===entity?.tenantId||t.id===entity?.id))||null;
const accountFor=entity=>{const t=tenantFor(entity)||entity,dsp=read('ht-dsp');if(keyMatch(t,dsp)||keyMatch(entity,dsp))return dsp.profile.account;return {...t,companyName:t?.legalName||t?.org||entity?.name,email:t?.kycEmail||t?.email,clientClass:t?.kycClientClass||entity?.kycClientClass,accessAgreement:t?.accessAgreement||entity?.accessAgreement};};
const record=(action,target)=>{if(ops){D.logs=D.logs||[];D.logs.unshift({time:time(),actor:localStorage.getItem('54ads_session_ops')||'运营人员',action,target:String(target||''),ip:'本地原型'});A.save();}else A.recordOperation?.(action,String(target||''));};
window.V1Workflow={read,keyMatch,accountFor};
if(!ops){
 A.v1ManualRechargeRows=function(){const admin=read('ht-admin')||{},ids=new Set([D.activeAdvertiserId,D.profile.account?.tenantId,D.profile.account?.advertiserId,...(admin.tenants||[]).filter(t=>keyMatch(t,D)).map(t=>t.id)].filter(Boolean));(admin.advertisers||[]).filter(a=>ids.has(a.tenantId)||keyMatch(a,D)).forEach(a=>ids.add(a.id));const orders=(admin.recharges||[]).filter(r=>r.paymentMethod==='manual'&&ids.has(r.advertiserId)).map(r=>({...r,date:r.time,status:r.status==='completed'?'approved':r.status==='pending_review'?'pending':'rejected'}));for(const t of D.txns||[]){if(t.method!=='手动充值'||orders.some(r=>r.id===t.rechargeId))continue;orders.push({id:t.rechargeId,date:t.date,amount:Number(t.baseAmount??(Number(t.amount||0)-Number(t.bonusAmount||0))),bonusAmount:Number(t.bonusAmount||0),creditedAmount:Number(t.amount||0),paymentMethod:'manual',status:'approved',completedAt:t.date});}return orders;};
 A.viewManualRecharge=function(id){const row=this.v1ManualRechargeRows().find(r=>r.id===id);if(!row)return;return window.V1OriginalRecharge({...row,time:row.time||row.date,status:row.status==='approved'?'completed':row.status==='pending'?'pending_review':row.status,adv:row.adv||D.profile.account?.companyName||'—'},this);};
 A.openRechargeVoucher=function(id){const row=this.v1ManualRechargeRows().find(r=>r.id===id);if(row)return window.V1OriginalRecharge({...row,time:row.time||row.date},this,'voucher');};
 const subjectAdmin=()=>['管理员','主体管理员','owner'].includes(A.advertiserAccessState()?.current?.role);
 for(const name of ['approveJoinRequest','rejectJoinRequest'])wrap(A,name,function(old,...args){if(!subjectAdmin())return this.toast('仅主体管理员可审核加入申请','warn');const request=(D.memberJoinRequests||[]).find(row=>row.id===args[0]);if(request&&request.advertiserId!==this.advertiserAccessState().current?.id)return this.toast('该申请不属于当前广告主主体','warn');return old(...args);});
 const readonlyMember=()=>{const email=localStorage.getItem('54ads_session_dsp'),member=(D.accounts||[]).find(a=>a.email===email||a.user===email);return ['只读','只读成员','viewer','财务','财务成员'].includes(member?.role);};
 if(C)for(const name of Object.keys(C).filter(name=>/^(submit|saveUf|saveRtb|saveUnified|togglePlan|toggleGroup|toggleCreative|delete)/.test(name)))wrap(C,name,function(old,...args){if(readonlyMember())return A.toast('当前角色无投放修改权限','warn');return old(...args);});
 const syncBills=()=>{if(A.cur==='billing'){A.syncExternalDspState();A.renderBilling();}};
 window.addEventListener('storage',event=>{if(event.key==='ht-admin')syncBills();});window.addEventListener('focus',syncBills);
}else{
 // Manual review requires the submitted document set, using the original upload controls.
 wrap(A,'reviewDspKyc',function(old,id,status,...args){const t=D.tenants.find(t=>t.id===id);if(status==='verified'&&t?.type==='dsp'&&t.verificationAssistanceMode==='ops'){const names=(t.kycDocs||[]).join(' '),required=[['公司注册证书',/公司注册|营业执照/],['董事 / 被授权人身份证明',/董事|被授权人|法人.*(身份证|护照|证件)/],['银行账户证明',/银行账户证明/]];if(t.kycOperatorRole==='agent')required.push(['授权委托书',/授权委托书/]);if(!t.kycUboNone)required.push(['UBO 持股证明',/UBO.*持股|持股证明/]);const missing=required.find(([,pattern])=>!pattern.test(names));if(missing)return this.toast('请先补充'+missing[0],'warn');}return old(id,status,...args);});
 // Persist the agreement generated by a successful company review for the selected tenant.
 wrap(A,'reviewDspKyc',function(old,id,status,...args){const result=old(id,status,...args),t=D.tenants.find(t=>t.id===id);if(t?.kycStatus===status&&status==='verified'){const account=accountFor(t),version=t.kycClientClass||account.clientClass||'A1',definition=window.DspAgreements?.[version];t.accessAgreement={...(account.accessAgreement||{}),version,title:definition?.title||'',provider:'email',status:account.accessAgreement?.version===version&&account.accessAgreement?.status==='signed'?'signed':'sent',sentAt:account.accessAgreement?.sentAt||time()};for(const advertiser of D.advertisers||[])if(advertiser.tenantId===id){advertiser.accessAgreement={...t.accessAgreement};advertiser.kycStatus='verified';}this.save();}return result;});
 wrap(A,'advertiserSubjectForTenant',function(old,entity){const result=old(entity),account=accountFor(entity);return {...result,agreementStatus:account.accessAgreement?.status||(account.identityVerified?'pending':'waiting')};});
 // Gate the selected advertiser against all four prerequisites, independently of the current DSP session.
 if(C){C.checkOpsAdvertiserEligibility=function(id){const advertiser=(D.advertisers||[]).find(a=>a.id===id),t=tenantFor(advertiser)||advertiser,account=accountFor(advertiser),dsp=read('ht-dsp'),linked=keyMatch(t,dsp)||keyMatch(advertiser,dsp);const membership=linked?((dsp.advertiserMemberships||[]).find(m=>m.id===dsp.activeAdvertiserId&&!['review','rejected'].includes(m.status))||(dsp.advertiserMemberships||[]).find(m=>!['review','rejected'].includes(m.status))):null;const subject=linked?!!membership&&!['pending','rejected'].includes(account.advertiserJoinStatus):!!t&&t.hasAdvertiserSubject!==false&&!!(t.advertiserSubjectId||advertiser?.advertiserSubjectId||t.subjectId);const identity=linked?account.identityVerified===true:advertiser?.kycStatus==='verified';const balance=linked?Number(dsp.balance):Number(advertiser?.balance);const problems=[];if(!advertiser)problems.push('请选择有效的广告主。');else{if(!subject)problems.push('尚未创建或加入广告主主体。');if(!identity)problems.push('身份认证尚未通过，暂不可新建投放或提交创意审核。');if(account.accessAgreement?.status!=='signed')problems.push('接入协议尚未签署，暂不可新建投放或提交创意审核。');if(!Number.isFinite(balance)||balance<=0)problems.push('可用余额不足，暂不可新建投放或提交创意审核。');if(advertiser.status!=='active')problems.push('广告主账户未启用。');}if(!problems.length)return true;this.modal(`<div class="modal-head"><h3>广告主暂不满足投放条件</h3></div><div class="modal-body" id="opsAdvertiserEligibility"><p><b>${esc(advertiser?.name||'未选择广告主')}</b></p>${problems.map(p=>`<p>${p}</p>`).join('')}</div><div class="modal-foot"><button type="button" class="btn btn-primary" onclick="CampaignApp.closeModal()">知道了</button></div>`,true);return false;};}
 // Signed-in OPS accounts can exercise every action in the local prototype.
 const permitted=()=>Boolean(localStorage.getItem('54ads_session_ops')?.trim());
 const protectedMethods=[
  'reviewDspKyc', 'reviewAdvKyc', 'setKycClientClass', 'submitTenant',
  'saveTenantWiz', 'setKycQueryResult', 'startSanctionsDueDiligence', 'saveTenantEdit',
  'toggleTenant', 'saveTenantSales', 'saveOpsRepresentative', 'saveOpsUbo',
  'saveOpsBankAccount', 'addOpsUbo', 'removeOpsUbo', 'uploadOpsKycDocument',
  'resendAccessAgreement', 'submitAdvRecharge', 'submitRechargeAct', 'submitRefundReview',
  'submitAdvRefund', 'savePaymentConfig', 'togglePaymentChannel', 'auditAct',
  'confirmBatchAudit',
  'saveStaff', 'saveEditedStaff', 'saveRole', 'saveDirectoryNode',
  'confirmDeleteDirectoryNode', 'toggleStaff',
 ];
 for(const name of protectedMethods)wrap(A,name,function(old,...args){if(!permitted())return this.toast('当前角色无此操作权限','warn');return old(...args);});
 if(C)for(const name of Object.keys(C).filter(name=>/^(beginNewRtb|submit|saveUf|saveRtb|saveUnified|togglePlan|toggleGroup|toggleCreative|delete)/.test(name)))wrap(C,name,function(old,...args){if(!permitted())return A.toast('当前角色无此操作权限','warn');return old(...args);});
 window.V1Workflow.permitted=permitted;
}
// Only record successful state changes; preserve the existing log table and fields.
const actions={submitCreateAdvertiser:'创建广告主主体',submitBindAdvertiser:'申请加入广告主',approveJoinRequest:'通过成员加入',rejectJoinRequest:'拒绝成员加入',submitAssistedCompanyVerification:'提交公司认证',reviewDspKyc:'公司认证审核',submitAdvRecharge:'发起手动充值',submitRechargeAct:'充值审核',auditAct:'广告审核',confirmBatchAudit:'批量广告审核',confirmShot:'提交电汇凭证',submitAdvRefund:'发起退款',submitRefundReview:'退款审核',savePaymentConfig:'保存收款配置',togglePaymentChannel:'切换收款配置',submitTenant:'开通广告主',saveTenantWiz:'维护广告主',setKycQueryResult:'记录合规核验',startSanctionsDueDiligence:'转入增强尽调',saveTenantSales:'维护销售关系',saveEndpoint:'保存流量端点',saveEndpointCatalog:'保存 SSP / 标签',toggleEndpoint:'切换端点状态',refreshAccessAgreementSigning:'同步协议签署'};
for(const [name,label] of Object.entries(actions))wrap(A,name,function(old,...args){const state=()=>JSON.stringify([D,read('admarq-dsp-endpoints'),read('admarq-dsp-endpoint-catalog')]),before=state(),result=old(...args);const finish=()=>{if(before!==state())record(label,args[0]||D.profile?.account?.companyName||'');};if(result?.then)return result.then(value=>{finish();return value;});finish();return result;});
if(C)for(const name of ['saveUfCampaign','saveUfGroup','saveUfCreative','submitUnifiedWithSources'])wrap(C,name,function(old,...args){const before=JSON.stringify(D),result=old(...args);if(before!==JSON.stringify(D))record('创建 / 提交投放',this.curCamp||'');return result;});
})();

/* Flow/data integrity only. This block contains no view markup or style changes. */
(()=>{
'use strict';
const A=App,D=DB,C=window.CampaignApp,W=window.V1Workflow,ops=/ops\.html$/.test(location.pathname);
const read=W.read,clone=value=>JSON.parse(JSON.stringify(value)),write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const wrap=(o,name,fn)=>{if(typeof o?.[name]!=='function')return;const old=o[name];o[name]=function(...args){return fn.call(this,old.bind(this),...args);};};
// Use the exact original endpoint defaults in both endpoint management and source selection.
const endpointDefaults=[{id:'EP-1001',name:'Atlas · Banner · APAC',sspId:'SSP-01',sspName:'Atlas Exchange',tags:['Banner','CPM'],billing:'PIXEL',enabled:true,status:'enabled',currentQps:302,version:'2.5'},{id:'EP-1002',name:'Northstar · Video · EU',sspId:'SSP-02',sspName:'Northstar Media',tags:['Video','CPM'],billing:'NURL',enabled:true,status:'enabled',currentQps:68,version:'2.5'},{id:'EP-1003',name:'Horizon · Native · US',sspId:'SSP-03',sspName:'Horizon Supply',tags:['Native'],billing:'PIXEL',enabled:false,status:'disabled',currentQps:0,version:'2.5'}];
function endpoints(){let rows;const raw=localStorage.getItem('admarq-dsp-endpoints');if(raw===null)rows=clone(endpointDefaults);else{try{rows=JSON.parse(raw);}catch{return [];}}if(!Array.isArray(rows))return [];const catalog=read('admarq-dsp-endpoint-catalog')||{};return rows.map(row=>({...row,status:row.status||(row.enabled?'enabled':'disabled'),sspName:catalog.ssps?.find(s=>s.id===row.sspId)?.name||row.sspName||row.name,tags:Array.isArray(row.tags)?row.tags:[],version:row.version||'2.5',currentQps:Number(row.currentQps||0)}));}
W.endpointRows=endpoints;
W.nextId=(prefix,rows,minimum=0)=>{const values=(rows||[]).map(row=>{const match=String(row.id||'').match(new RegExp('^'+prefix+'-(\\d+)$'));return match?Number(match[1]):0;}).filter(Number.isFinite);let number=Math.max(minimum,...values)+1;while((rows||[]).some(row=>row.id===prefix+'-'+number))number++;return prefix+'-'+number;};

if(C){
 C.sourceEndpointRows=()=>endpoints().filter(row=>row.status==='enabled');
 // Reuse the original full-width green preview when explicit inclusions cover
 // every currently enabled endpoint. Keep the stored targeting policy intact.
 wrap(C,'creativeSourcePreviewHTML',function(old,creative,versionLabel='当前版本'){
  const policy=creative?.trafficSources,available=this.sourceEndpointRows();
  const included=new Set(policy?.include||[]);
  if(policy?.mode==='custom'&&!(policy.exclude||[]).length&&available.length&&available.every(row=>included.has(row.id))&&included.size===available.length){
   return old({...creative,trafficSources:{mode:'all',include:[],exclude:[]}},versionLabel);
  }
  return old(creative,versionLabel);
 });

 wrap(C,'openCreativeSourceStep',function(old,draft,...args){if(draft&&!ops){const state=A.advertiserAccessState();draft.v1Owner={subjectId:state.current?.id||'',email:D.profile?.account?.email||''};}return old(draft,...args);});
 // Recheck the final draft's owner, live admission state, and live traffic configuration.
 wrap(C,'submitUnifiedWithSources',function(old,...args){const draft=this.pendingSourceSubmission;if(!draft)return old(...args);
  if(ops){const selected=draft.cp?.advertiserId||(D.campaigns||[]).find(cp=>cp.id===draft.existingCampaignId)?.advertiserId||this.opsSelectedOwnerId();if(!this.checkOpsAdvertiserEligibility(selected))return;}
  else{A.syncExternalDspState?.();if(!A.requireDeliveryAccess('提交广告创意审核'))return;const subject=A.advertiserAccessState().current?.id||'';if(draft.v1Owner&&(draft.v1Owner.subjectId!==subject||draft.v1Owner.email!==(D.profile?.account?.email||'')))return A.toast('广告主主体已变更，请返回重新创建投放','warn');}
  const available=this.sourceEndpointRows(),ids=new Set(available.map(row=>row.id)),selection=this.sourceEndpointSelection||{};
  if(!available.length)return A.toast('暂无可用流量端点，请先配置并启用端点','warn');
  if(Object.entries(selection).some(([id,mode])=>['include','exclude'].includes(mode)&&!ids.has(id)))return A.toast('所选广告源已禁用或不存在，请重新选择','warn');
  const include=new Set(Object.keys(selection).filter(id=>selection[id]==='include')),exclude=new Set(Object.keys(selection).filter(id=>selection[id]==='exclude'));
  if(!available.some(row=>(!include.size||include.has(row.id))&&!exclude.has(row.id)))return A.toast('当前广告源规则没有可用流量，请调整后提交','warn');
  // Preserve other-tab creations before committing; avoid reused row identifiers.
  const latest=read(ops?'ht-admin':'ht-dsp');if(latest){for(const key of ['campaigns','adGroups','creatives','assetFiles']){D[key]=D[key]||[];for(const row of latest[key]||[])if(!D[key].some(item=>item.id===row.id))D[key].push(clone(row));}}
  if(draft.origin!=='edit'){
   if(!draft.existingCampaignId&&(D.campaigns||[]).some(row=>row.id===draft.cp.id)){const id=W.nextId('C',D.campaigns,50329);draft.cp.id=id;draft.group.camp=id;draft.cr.camp=id;}
   if(!draft.existingGroupId&&(D.adGroups||[]).some(row=>row.id===draft.group.id)){const id=W.nextId('G',D.adGroups,8019);draft.group.id=id;draft.cr.groupId=id;}
   if((D.creatives||[]).some(row=>row.id===draft.cr.id))draft.cr.id=W.nextId('CR',D.creatives,9039);
  }
  return old(...args);
 });
}
if(!ops){
 wrap(A,'submitAssistedCompanyVerification',function(old,...args){if(!this.advertiserAccessState().hasMembership)return this.toast('请先创建或加入广告主主体','warn');return old(...args);});
}else{
 // Persist subject/verification projections even when there is no pending creative yet.
 for(const name of ['syncDspVerificationSubmission','syncDspCreativeAudits'])wrap(A,name,function(old,...args){const before=JSON.stringify(D),result=old(...args);if(before!==JSON.stringify(D))this.save();return result;});
 wrap(A,'syncDspAuditResult',function(old,task,...args){if(task?.dspLinked){const dsp=read('ht-dsp'),advertiser=(D.advertisers||[]).find(row=>row.id===task.advId),tenant=(D.tenants||[]).find(row=>row.id===advertiser?.tenantId);if((tenant||advertiser)&&!W.keyMatch(tenant||advertiser,dsp))return false;}return old(task,...args);});
 // A failed DSP write must not leave an approved/rejected OPS task behind.
 wrap(A,'applyAuditDecision',function(old,task,...args){const beforeTask=clone(task),ad=(D.ads||[]).find(row=>row.id===task.adId),beforeAd=ad?clone(ad):null,result=old(task,...args);if(result===false){for(const key of Object.keys(task))delete task[key];Object.assign(task,beforeTask);if(ad){for(const key of Object.keys(ad))delete ad[key];Object.assign(ad,beforeAd);}}return result;});
 // Keep newer manual orders and balances when two OPS windows act on the same local ledger.
 function refreshFinance(){const latest=read('ht-admin');if(!latest)return;const current=new Map((D.recharges||[]).map(row=>[row.id,row]));for(const row of latest.recharges||[])current.set(row.id,clone(row));D.recharges=[...current.values()];for(const key of ['tenants','advertisers'])for(const row of D[key]||[]){const stored=(latest[key]||[]).find(item=>item.id===row.id);if(stored){if(stored.balance!==undefined)row.balance=stored.balance;if(stored.bonusBalance!==undefined)row.bonusBalance=stored.bonusBalance;}}}
 wrap(A,'submitAdvRecharge',function(old,...args){refreshFinance();return old(...args);});
 wrap(A,'submitRechargeAct',function(old,id,...args){refreshFinance();const before=(D.recharges||[]).find(r=>r.id===id)?.status,result=old(id,...args),order=(D.recharges||[]).find(r=>r.id===id);if(order?.paymentMethod==='manual'&&order.status!==before){order.reviewer=localStorage.getItem('54ads_session_ops')||'运营人员';if(order.status==='completed'){const account=(D.tenants||[]).find(t=>t.id===order.advertiserId)||(D.advertisers||[]).find(a=>a.id===order.advertiserId),tenant=(D.tenants||[]).find(t=>t.id===account?.tenantId)||((account?.type==='dsp')?account:null);if(account&&tenant){tenant.balance=account.balance;tenant.bonusBalance=account.bonusBalance;for(const advertiser of D.advertisers||[])if(advertiser.tenantId===tenant.id){advertiser.balance=account.balance;advertiser.bonusBalance=account.bonusBalance;}}}this.save();}return result;});
 // Mirror only the selected advertiser's OPS-owned delivery objects back to DSP.
 function syncOpsDelivery(){const dsp=read('ht-dsp');if(!dsp?.profile?.account)return false;const owners=new Set((D.advertisers||[]).filter(a=>{const t=(D.tenants||[]).find(t=>t.id===a.tenantId);return W.keyMatch(t||a,dsp);}).map(a=>a.id));let changed=false;
  const upsert=(key,source,link,patch)=>{dsp[key]=dsp[key]||[];let target=dsp[key].find(row=>row.opsOrigin&&row[link]===source.id);const id=target?.id||(dsp[key].some(row=>row.id===source.id)?'OPS-'+source.id:source.id),data={...clone(source),...patch,id,[link]:source.id,opsOrigin:true};if(target){if(JSON.stringify(target)!==JSON.stringify(data)){dsp[key][dsp[key].indexOf(target)]=data;changed=true;}}else{dsp[key].push(data);changed=true;}return id;};
  for(const cp of D.campaigns||[]){if(cp.dspLinked||!owners.has(cp.advertiserId))continue;const cpId=upsert('campaigns',cp,'opsCampaignId',{});for(const group of (D.adGroups||[]).filter(g=>g.camp===cp.id)){const groupId=upsert('adGroups',group,'opsGroupId',{camp:cpId});for(const cr of (D.creatives||[]).filter(cr=>cr.camp===cp.id&&cr.groupId===group.id)){let assetId=cr.assetId;const asset=(D.assetFiles||[]).find(a=>a.id===assetId);if(asset)assetId=upsert('assetFiles',asset,'opsAssetId',{});const version=Number(cr.pendingVersion?.version||cr.version||1),task=(D.audits||[]).find(t=>t.adId===cr.id&&Number(t.deliveryVersion||1)===version),audit=task&&task.status!=='pending'?{auditStatus:task.status,auditOpinion:task.note||'',reviewer:task.reviewer||'',reviewedAt:task.reviewedAt||'',auditTaskId:task.taskId}:{};const pending=cr.pendingVersion?{...clone(cr.pendingVersion),assetId}:undefined;upsert('creatives',cr,'opsCreativeId',{camp:cpId,groupId,assetId,...audit,...(pending?{pendingVersion:pending}:{})});}}}
  if(changed)write('ht-dsp',dsp);return changed;
 }
 W.syncOpsDelivery=syncOpsDelivery;
 wrap(A,'confirmBatchAudit',function(old,...args){
  const result=old(...args);
  syncOpsDelivery();
  return result;
 });
 if(C)wrap(C,'save',function(old,...args){const result=old(...args);syncOpsDelivery();return result;});
 wrap(A,'auditAct',function(old,id,...args){const before=(D.audits||[]).find(t=>t.taskId===id)?.status,result=old(id,...args);if((D.audits||[]).find(t=>t.taskId===id)?.status!==before)syncOpsDelivery();return result;});
}
})();

/* Keep restored delivery mutations usable with older local demo data. */
(()=>{
 const C=window.CampaignApp;if(!C)return;
 const ops=location.pathname.endsWith('/ops.html');
 const keys={campaigns:'Campaign',adGroups:'Group',creatives:'Creative'};
 const storageKey=ops?'ht-dsp':'ht-admin';
 function syncLifecycle(table,ids){
  const other=window.V1Workflow.read(storageKey);
  if(!other)return;
  const kind=keys[table];
  const dsp=ops?other:DB;
  const consoleData=ops?DB:other;
  let changed=false;
  for(const id of ids){
   const row=(DB[table]||[]).find(item=>item.id===id);
   if(!row)continue;
   const linked=(other[table]||[]).find(item=>ops
    ? item[`ops${kind}Id`]===row.id||row.dspLinked&&item.id===row[`dsp${kind}Id`]
    : item.dspLinked&&item[`dsp${kind}Id`]===row.id||row.opsOrigin&&item.id===row[`ops${kind}Id`]);
   if(!linked)continue;
   const opsRow=ops?row:linked;
   const campaign=table==='campaigns'?opsRow:(consoleData.campaigns||[]).find(item=>item.id===opsRow.camp);
   const advertiser=(consoleData.advertisers||[]).find(item=>item.id===campaign?.advertiserId);
   const tenant=(consoleData.tenants||[]).find(item=>item.id===advertiser?.tenantId);
   if(!window.V1Workflow.keyMatch(tenant||advertiser,dsp))continue;
   linked.status=row.status;
   if(row.archivedAt)linked.archivedAt=row.archivedAt;
   if(!ops&&table==='creatives'){
    const ad=(other.ads||[]).find(item=>item.id===linked.id);
    if(ad)ad.status=row.status;
   }
   changed=true;
  }
  if(changed)localStorage.setItem(storageKey,JSON.stringify(other));
 }
 if(ops)window.addEventListener('storage',event=>{
  if(event.key!=='ht-admin'||!event.newValue)return;
  const next=JSON.parse(event.newValue);
  for(const table of Object.keys(keys))for(const row of next[table]||[]){
   const current=(DB[table]||[]).find(item=>item.id===row.id);
   if(!current||current.status===row.status)continue;
   current.status=row.status;
   if(row.archivedAt)current.archivedAt=row.archivedAt;
  }
  if(document.body.classList.contains('campaign-module')&&['plans','campdetail','groupdetail'].includes(C.cur))C.go(C.cur);
 });
 for(const name of ['applyPlanStatus','toggleGroupStatus','toggleCreativeStatus','archiveDeliveryObject','deleteDeliveryObject']){
  const original=C[name];if(typeof original!=='function')continue;
  C[name]=function(...args){
   if(/ops\.html$/.test(location.pathname)&&!window.V1Workflow.permitted())return App.toast('当前角色无此操作权限','warn');
   DB.auditLogs=Array.isArray(DB.auditLogs)?DB.auditLogs:[];
   try{
    const result=original.apply(this,args);
    // The host save methods swallow storage failures. Verify the committed
    // lifecycle state instead of reporting success for an in-memory change.
    const key=/ops\.html$/.test(location.pathname)?'ht-admin':'ht-dsp';
    const saved=JSON.parse(localStorage.getItem(key)||'null');
    const type=name==='applyPlanStatus'?'plan':name==='toggleGroupStatus'?'group':name==='toggleCreativeStatus'?'creative':args[0];
    const table=type==='plan'?'campaigns':type==='group'?'adGroups':'creatives';
    const ids=name==='applyPlanStatus'?args[0]:[name==='archiveDeliveryObject'||name==='deleteDeliveryObject'?args[1]:args[0]];
    if(!saved||ids.some(id=>{
     const live=(DB[table]||[]).find(row=>row.id===id),stored=(saved[table]||[]).find(row=>row.id===id);
     return live?stored?.status!==live.status:!!stored;
    }))throw new Error('演示数据未能保存，请检查浏览器本地存储空间和访问权限');
    if(name!=='deleteDeliveryObject')syncLifecycle(table,ids);
    if(['plans','campdetail','groupdetail'].includes(this.cur))this.go(this.cur);
    return result;
   }catch(error){
    console.error('Delivery action failed',name,error);
    return App.toast('操作未完成：'+(error.message||'请重新打开页面后重试'),'warn');
   }
  };
 }
})();
