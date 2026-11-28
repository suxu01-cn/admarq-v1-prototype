/* Local DSP finance examples; original billing views and details are reused. */
(()=>{
 if(/ops\.html$/.test(location.pathname))return;
 const A=App,D=DB,originalRows=A.v1ManualRechargeRows;
 A.v1ManualRechargeRows=function(...args){
  const rows=originalRows.apply(this,args),ids=new Set(rows.map(r=>r.id));
  return rows.concat((D.v1DemoRechargeRows||[]).filter(r=>!ids.has(r.id)));
 };
 A.seedV1FinanceDemo=function(){
  if(D.v1FinanceDemoSeeded)return;
  const company=D.profile?.account?.companyName||'演示广告主';
  const seeds=[
   ['RC-DEMO-1101','2026-11-01 10:30:00',5000,250,'approved'],
   ['RC-DEMO-1102','2026-11-03 14:20:00',3000,150,'approved'],
   ['RC-DEMO-1103','2026-11-05 09:45:00',2000,100,'approved'],
   ['RC-DEMO-1104','2026-11-06 10:15:00',1500,75,'pending'],
   ['RC-DEMO-1105','2026-11-04 16:10:00',800,0,'rejected']
  ];
  D.v1DemoRechargeRows=seeds.map(([id,date,amount,bonusAmount,status])=>({
   id,date,time:date,amount,bonusAmount,status,paymentMethod:'manual',adv:company,
   orderSource:'OPS 手动充值 · 演示数据',resultSource:'财务人工核验',applicant:'演示运营人员',
   reviewer:status==='pending'?'':'演示财务人员',note:'V1.0 财务账单演示数据',
   creditedAmount:status==='approved'?amount+bonusAmount:0,
   completedAt:status==='approved'?date:'',reviewedAt:status==='pending'?'':date,
   reviewOpinion:status==='rejected'?'付款凭证金额与申请金额不一致，请核实后重新提交':status==='approved'?'已核验到账':'',
   reason:status==='rejected'?'付款凭证金额与申请金额不一致，请核实后重新提交':''
  }));
  const completed=D.v1DemoRechargeRows.filter(r=>r.status==='approved');
  D.balance=+(Number(D.balance||0)+completed.reduce((n,r)=>n+r.creditedAmount,0)).toFixed(2);
  D.bonusBalance=+(Number(D.bonusBalance||0)+completed.reduce((n,r)=>n+r.bonusAmount,0)).toFixed(2);
  D.v1FinanceDemoSeeded=true;A.save();
 };
 const init=A.init;
 A.init=function(...args){const result=init.apply(this,args);this.seedV1FinanceDemo();const balance=document.getElementById('balTop');if(balance)balance.textContent=fmtMoney(D.balance);if(this.cur==='billing')this.renderBilling();return result;};
})();
