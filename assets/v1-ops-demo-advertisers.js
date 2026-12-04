/* Independent local demo advertisers. Never override existing account states. */
(()=>{
  const samples=[
    {suffix:'01',name:'星海游戏（投放演示）',cat:'游戏',dept:'游戏发行部',sales:'Sales-A',balance:20000},
    {suffix:'02',name:'云帆电商（投放演示）',cat:'电商',dept:'电商业务部',sales:'Sales-B',balance:15000},
    {suffix:'03',name:'远景科技（投放演示）',cat:'工具',dept:'综合媒体部',sales:'Sales-C',balance:10000}
  ];
  function seed(){
    DB.tenants=DB.tenants||[];DB.advertisers=DB.advertisers||[];
    let changed=false;
    for(const sample of samples){
      const id='ADV-DEMO-'+sample.suffix,tenantId='T-DEMO-'+sample.suffix;
      // Preserve subsequent edits, pauses, spending and deletions after first seed.
      DB.opsDeliveryDemoSeeded=DB.opsDeliveryDemoSeeded||[];
      if(DB.opsDeliveryDemoSeeded.includes(id))continue;
      if(DB.advertisers.some(a=>a.id===id)||DB.tenants.some(t=>t.id===tenantId))continue;
      const common={status:'active',kycStatus:'verified',hasAdvertiserSubject:true,advertiserSubjectId:'SUBJECT-DEMO-'+sample.suffix,balance:sample.balance,bonusBalance:0,created:'2026-12-04',spend:0,imps:0,clicks:0,note:'本地投放测试演示数据',accessAgreement:{status:'signed',version:'A1',signedAt:'2026-12-04 10:00:00'},kycClientClass:'A1',kycWhitelist:{status:'passed'},kycSanctions:{status:'clear'}};
      DB.tenants.push({...common,id:tenantId,type:'dsp',org:sample.name,legalName:sample.name,contact:'演示联系人',email:'delivery-demo-'+sample.suffix+'@example.com',user:'delivery-demo-'+sample.suffix,plan:'标准版',items:0,spend30:0});
      DB.advertisers.push({...common,id,tenantId,name:sample.name,cat:sample.cat,dept:sample.dept,sales:sample.sales});
      DB.opsDeliveryDemoSeeded.push(id);changed=true;
    }
    if(changed)App.save();
  }
  const load=App.load;
  App.load=function(...args){const result=load.apply(this,args);seed();return result;};
  if(document.readyState!=='loading'){seed();App.go(App.cur||'dash');}
})();
