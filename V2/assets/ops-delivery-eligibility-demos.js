/* OPS 可投放广告主演示数据：兼容修正上一版测试状态，不重复覆盖后续修改。 */
(() => {
'use strict';
const A=App,D=DB,load=A.load;
A.load=function(...args){
 const result=load.apply(this,args);
 if(D.opsEligibilityDemoVersion===2)return result;
 const current=window.OpsAccess?.actor().member;
 const departmentId=current?.departmentId||D.companyDirectory?.id||'';
 const department=window.OpsAccess?.departments().find(row=>row.id===departmentId)?.name||'';
 const ownerUser=current?.user||localStorage.getItem('54ads_session_ops')||'';
 // 沿用旧测试记录 ID，保留已有引用，仅将这三条演示记录修正为可投放状态。
 const scenarios=[
  {key:'SUBJECT-NOT-CREATED',name:'测试广告主｜可投放主体 A',balance:10000},
  {key:'SUBJECT-NOT-JOINED',name:'测试广告主｜可投放主体 B',balance:20000},
  {key:'SUBJECT-UNLINKED',name:'测试广告主｜可投放主体 C',balance:30000}
 ];
 const demos=[];
 for(const item of scenarios){
  const id='ADV-QA-'+item.key,tenantId='T-QA-'+item.key;
  let tenant=D.tenants.find(row=>row.id===tenantId),advertiser=D.advertisers.find(row=>row.id===id);
  const balance=Math.max(item.balance,Number(tenant?.balance||0),Number(advertiser?.balance||0));
  const note='主体已创建，身份认证已通过，账户资金充足，接入协议已签署，可新建投放并提交创意审核。';
  const accessAgreement={version:'A1',provider:'email',status:'signed',signedAt:'2026-12-17 10:00:00'};
  const shared={status:'active',balance,bonusBalance:0,departmentId,ownerUser,dept:department,customerType:'direct',commissionRate:0,
   hasAdvertiserSubject:true,advertiserSubjectId:id,advertiserSubjectName:item.name,kycStatus:'verified',kycType:'company',kycClientClass:'A1',country:'SG',opsEligibilityDemo:true,
   kycWhitelist:{status:'passed'},kycSanctions:{status:'clear'},accessAgreement,created:'2026-12-17',note,legalName:item.name};
  if(!tenant){tenant={id:tenantId,type:'dsp',user:'qa_'+item.key.toLowerCase().replace(/-/g,'_')+'.admin',email:'qa-'+item.key.toLowerCase()+'@admarq.example',contact:'演示测试联系人',plan:'标准版',geo:'新加坡',spend:0,spend30:0,imps:0,clicks:0,items:0};D.tenants.push(tenant);}
  Object.assign(tenant,shared,{org:item.name,departmentId:tenant.departmentId||departmentId,ownerUser:tenant.ownerUser||ownerUser,
   kycDocs:['公司注册证书','董事 / 被授权人政府签发身份证件','银行账户证明'],kycOpinion:'身份认证已通过'});
  if(!advertiser){advertiser={id,tenantId,cat:'投放条件测试',sales:'',telegram:'',spend:0,spend30:0,imps:0,clicks:0,items:0};D.advertisers.push(advertiser);}
  Object.assign(advertiser,shared,{name:item.name,tenantId,departmentId:advertiser.departmentId||departmentId,ownerUser:advertiser.ownerUser||ownerUser});
  demos.push(advertiser);
 }
 D.advertisers=[...demos,...D.advertisers.filter(row=>!demos.includes(row))];
 D.opsEligibilityDemoVersion=2;
 this.save();return result;
};
})();
