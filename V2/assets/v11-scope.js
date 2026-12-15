/* Keep the existing business pages and defer January's reporting and settings. */
(() => {
  const ops = location.pathname.endsWith('/ops.html');
  const excluded = new Set(['dash', 'report', 'help', 'account']);
  const hiddenNav = new Set([...excluded, ops ? 'assets' : 'creatives']);
  const landing = ops ? 'dsp' : 'settings';
  for (const group of NAV) {
    group.items = group.items.filter(item => !hiddenNav.has(item.id));
  }
  for (let index = NAV.length - 1; index >= 0; index--) {
    if (!NAV[index].items.length) NAV.splice(index, 1);
  }

  for (const controller of [App, window.CampaignApp].filter(Boolean)) {
    const go = controller.go;
    controller.go = function (page, ...args) {
      if (page === 'dash') page = landing;
      if (excluded.has(page)) return;
      return go.call(this, page, ...args);
    };
  }

  document.addEventListener('DOMContentLoaded', () => App.renderNav());

})();

/* The sample account starts at the December workflows on its first login. */
if (location.pathname.endsWith('/dsp.html')) {
  const ensureProfile = App.ensureDashboardTodoDemos;
  App.ensureDashboardTodoDemos = function (...args) {
    if (DB.dashboardTodoDemoSeeded) return;
    const login=localStorage.getItem('54ads_session_dsp');
    if (login !== 'review@admarq.example') {
      const result=ensureProfile.apply(this,args);
      const ops=window.V1Workflow.read('ht-admin');
      const tenant=ops?.tenants?.find(item=>item.type==='dsp'&&[item.user,item.email].some(value=>String(value||'').toLowerCase()===login));
      if(tenant?.tempPwd){
        const account=DB.profile.account;
        const id=tenant.advertiserSubjectId||'ADV-'+tenant.id;
        Object.assign(account,{email:tenant.email,tenantId:tenant.id,companyName:tenant.org,advertiserSubjectId:id});
        DB.advertiserMemberships=[{id,name:tenant.org,status:'pending_verification',role:'管理员'}];
        DB.activeAdvertiserId=id;
        this.save();
      }
      return result;
    }
    const name = 'Admarq 评审广告主';
    const subjectId = 'ADV-V11-REVIEW';
    Object.assign(DB.profile.account, {
      email: 'review@admarq.example',
      companyName: name,
      advertiserSubjectId: subjectId,
      identityVerified: true,
      verificationStatus: 'verified',
      verificationType: 'company',
      clientClass: 'A1',
      companyWhitelist: { status: 'passed' },
      companySanctions: { status: 'clear' },
      accessAgreement: { provider: 'email', status: 'signed', version: 'A1' }
    });
    DB.advertiserMemberships = [{ id: subjectId, name, status: 'active', role: '管理员' }];
    DB.activeAdvertiserId = subjectId;
    DB.dashboardTodoDemoSeeded = 'v1';
    this.save();
  };
}
