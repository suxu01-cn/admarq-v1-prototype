/* ===================================================================
   登录 / 注册 / 忘记密码  ·  SSP 与 DSP 共用
   通过 ?app=ssp|dsp 区分角色；纯前端 localStorage 演示
   =================================================================== */
(function(){
  var query = new URLSearchParams(location.search);
  var _app = query.get('app') || '';
  var role = ['ssp','dsp','ops','admin'].indexOf(_app) >= 0 ? _app : 'dsp';
  var inviteFromUrl = role==='dsp' ? (query.get('invite')||'').trim() : '';
  document.body.classList.add(role);

  var CFG = {
    ssp: {
      label:'SSP 控制台', target:'ssp.html', pill:'● SSP · 发布商',
      title:'连接流量与需求的<br>程序化广告系统',
      desc:'登录后管理你的媒体与广告位，实时查看收益、填充率与 eCPM，灵活提现。',
      list:['站点接入与广告位代码生成','实时收益 / 地区 / 格式多维报表','USDT 提现与 5% 推荐返佣']
    },
    dsp: {
      label:'DSP 控制台', target:'dsp.html', pill:'● DSP · 广告主',
      title:'让每一次广告投放<br>清晰、可控、可追踪',
      desc:'从广告计划、广告组到创意与广告源，在统一流程中完成创建、审核和效果分析。',
      list:['广告投放、广告组与创意全流程管理','创意素材、流量管理与多维数据报表','企业认证、协议签署与 Wire Transfer 财务流程']
    },
    ops: {
      label:'OPS 运营后台', target:'ops.html', pill:'● OPS · 运营管理',
      title:'统一管理广告主<br>投放与平台运营',
      desc:'集中处理广告主开户、身份认证、广告审核、资金审核和运营数据，让关键流程全程可追踪。',
      list:['直客与代理公司账号、销售分佣管理','广告创意审核、批量审核与安全检测','Wire Transfer、退款审核与平台数据报表']
    },
    admin: {
      label:'Root Console', target:'admin.html', pill:'● SuperAdmin · Root',
      title:'SaaS 平台<br>最高管理控制台',
      desc:'登录后管理全部 OPS 运营租户，配置套餐、监控系统健康、查看安全审计日志。',
      list:['OPS 租户账号开通与管理','套餐配置与计费管理','系统监控与安全审计']
    }
  };
  var cfg = CFG[role] || CFG['dsp'];
  var SKEY = '54ads_session_' + role;   // 登录态
  var UKEY = '54ads_users_' + role;     // 注册用户表
  var resetDemoEmail = "";
  var resetDemoExpires = 0;
  var resetVerified = false, resetResendAt = 0, resetCodeTimer = null;
  var pendingRegistration = null;
  var resendTimer = null;
  var resendSeconds = 0;

  // 已登录则直接进入控制台
  if(localStorage.getItem(SKEY)&&!inviteFromUrl){ location.replace(cfg.target); return; }

  /* ---------- 渲染品牌侧 ---------- */
  document.title = 'Admarq · ' + cfg.label + '登录';
  document.getElementById('rolePill').textContent = cfg.pill;
  document.getElementById('brandTitle').innerHTML = cfg.title;
  document.getElementById('brandDesc').textContent = cfg.desc;
  document.getElementById('loginScope').textContent = cfg.label;
  if(role === 'admin' || role === 'ops'){
    var registerEntry = document.getElementById('registerEntry');
    if(registerEntry) registerEntry.remove();
  }
  var check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  document.getElementById('brandList').innerHTML = cfg.list.map(function(t){ return '<li>'+check+t+'</li>'; }).join('');
  if(role!=='dsp'){
    document.getElementById('rgTermsLabel').innerHTML='<input type="checkbox" id="rg-terms"> <span>我已阅读并同意 <button type="button" class="link">《服务条款》</button>和 <button type="button" class="link">《隐私政策》</button></span>';
    document.getElementById('rgPrivacyLabel').remove();
  }
  if(role==='ssp'){
    document.getElementById('registerKicker').textContent='发布商入驻';
    document.getElementById('registerTitle').textContent='创建发布商账户';
    document.getElementById('registerDesc').textContent='填写账户与业务信息，开启媒体接入与广告变现';
  }
  if(role==='ops'){
    document.getElementById('registerKicker').textContent='运营人员注册';
    document.getElementById('registerTitle').textContent='创建 OPS 账户';
    document.getElementById('registerDesc').textContent='填写账户与主体信息，进入运营管理后台';
    var businessField=document.getElementById('rg-business');
    if(businessField&&businessField.closest('.field')) businessField.closest('.field').style.display='none';
  }

  /* ---------- 工具 ---------- */
  function val(id){ return (document.getElementById(id).value || '').trim(); }
  function setErr(id, msg, ok){ var e=document.getElementById(id); e.textContent=msg||''; e.classList.toggle('ok', !!ok); }
  function validEmail(e){ return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e); }
  function users(){ try{ return JSON.parse(localStorage.getItem(UKEY)) || {}; }catch(e){ return {}; } }
  function saveUsers(u){ localStorage.setItem(UKEY, JSON.stringify(u)); }
  function inviteRecord(code){
    if(!code)return null;
    const resolved=window.DspInvites?.resolve(code);if(resolved)return resolved;
    var normalized=code.trim().toUpperCase(),state,registry,record;
    try{state=JSON.parse(localStorage.getItem('ht-dsp')||'null');record=(state&&state.advertiserMemberships||[]).find(function(item){return String(item.inviteCode||'').toUpperCase()===normalized;});}catch(error){}
    if(record)return record;
    try{registry=JSON.parse(localStorage.getItem('admarq-dsp-invites')||'{}');record=registry[code]||registry[normalized];}catch(error){}
    if(record)return record;
    if(inviteFromUrl&&normalized===inviteFromUrl.toUpperCase()&&query.get('advertiserId'))return {id:query.get('advertiserId'),name:query.get('advertiserName')||'受邀广告主',status:'active'};
    return null;
  }
  function attachAdvertiserInvite(acct,code){
    var record=inviteRecord(code);if(!record)return false;
    if(record.ownerEmail&&String(record.ownerEmail).trim().toLowerCase()===String(acct).trim().toLowerCase())return true;
    try{
      var state=JSON.parse(localStorage.getItem('ht-dsp')||'null')||{},requests=state.memberJoinRequests=state.memberJoinRequests||[];
      var existing=requests.find(function(item){return String(item.email||item.account||'').toLowerCase()===String(acct).toLowerCase()&&item.advertiserId===record.id&&item.status!=='rejected';});
      if(!existing)requests.unshift({id:'JOIN-'+String(Date.now()).slice(-8),account:acct,email:acct,name:acct.split('@')[0],advertiserId:record.id,advertiserName:record.name||'受邀广告主',source:'邀请码 / 邀请链接',inviteCode:code,status:'pending',appliedAt:new Date().toLocaleString('sv-SE').slice(0,16)});
      localStorage.setItem('ht-dsp',JSON.stringify(Object.assign({__v:10},state)));
      var u=users(),joinStatus=existing&&existing.status==='approved'?'approved':'pending';if(u[acct]){u[acct].advertiserId=record.id;u[acct].advertiserName=record.name;u[acct].inviteCode=code;u[acct].advertiserJoinStatus=joinStatus;if(joinStatus==='pending')u[acct].advertiserJoinReason='';if(existing&&existing.status==='approved')Object.assign(u[acct],{role:existing.role,post:existing.post,dept:existing.dept,status:existing.accountStatus});saveUsers(u);}
      return true;
    }catch(error){return false;}
  }
  function enter(acct){ if(role==='dsp')attachAdvertiserInvite(acct,(document.getElementById('rg-invite-code')?.value||inviteFromUrl||'').trim()); localStorage.setItem(SKEY, acct); location.replace(cfg.target); }
  function maskEmail(email){
    var parts=email.split('@'), name=parts[0]||'', domain=parts[1]||'';
    return (name.slice(0,2)||'*')+'***'+(name.length>2?name.slice(-1):'')+'@'+domain;
  }
  function startResendCountdown(){
    clearInterval(resendTimer); resendSeconds=60;
    var btn=document.getElementById('resendCodeBtn');
    if(!btn) return;
    btn.disabled=true; btn.textContent=resendSeconds+' 秒后重新发送';
    resendTimer=setInterval(function(){
      resendSeconds-=1;
      if(resendSeconds<=0){ clearInterval(resendTimer); btn.disabled=false; btn.textContent='重新发送验证码'; }
      else btn.textContent=resendSeconds+' 秒后重新发送';
    },1000);
  }
  // 原型演示：密码强度仅按字符长度展示，不判断字符种类或真实安全性。
  function updatePasswordStrength(inputId){
    var input = document.getElementById(inputId);
    var indicator = document.getElementById(inputId + '-strength');
    if(!input || !indicator) return;
    var length = input.value.length;
    var level = 'empty', label = '';
    if(length > 0 && length < 6){ level = 'weak'; label = '强度：弱'; }
    else if(length < 10 && length > 0){ level = 'medium'; label = '强度：中'; }
    else if(length >= 10){ level = 'strong'; label = '强度：高'; }
    indicator.dataset.level = level;
    indicator.querySelector('.password-strength-text').textContent = label;
  }

  ['rg-pwd','rg-pwd2'].forEach(function(id){
    var input = document.getElementById(id);
    if(input) input.addEventListener('input', function(){ updatePasswordStrength(id); });
  });
  var dspPassword = document.getElementById('rg-dsp-pwd');
  if(dspPassword) dspPassword.addEventListener('input', function(){ updatePasswordStrength('rg-dsp-pwd'); });

  // Reflect this account's saved 2FA setting directly in the login form.
  var loginBusy=false, codeAccount='';
  function updateLoginCode(){
    var box=document.getElementById('li-google-field'), input=document.getElementById('li-google-code');
    if(!box || !input) return false;
    var a=val('li-acct'), enabled=role==='dsp' && !!window.DspSecurity && !!DspSecurity.read(a).enabled;
    if(codeAccount!==a || !enabled) input.value='';
    codeAccount=a;box.hidden=!enabled;input.disabled=!enabled;input.required=enabled;
    return enabled;
  }
  ['input','change','blur'].forEach(function(event){document.getElementById('li-acct').addEventListener(event,updateLoginCode);});
  document.getElementById('li-pwd').addEventListener('focus',updateLoginCode);
  window.addEventListener('pageshow',updateLoginCode);
  window.addEventListener('storage',updateLoginCode);
  updateLoginCode();

  /* ---------- 交互 ---------- */
  var Auth = {
    updateContactMethod: function(){
      var type=val('rg-contact-type'), input=document.getElementById('rg-contact-value');
      var placeholders={telegram:'请输入 Telegram 用户名，如 @username',skype:'请输入 Skype ID',whatsapp:'请输入含国家区号的号码，如 +357 99 123456'};
      input.disabled=!type;
      input.type=type==='whatsapp'?'tel':'text';
      input.placeholder=placeholders[type]||'请先选择通讯工具';
      input.autocomplete=type==='whatsapp'?'tel':'off';
      if(type) input.focus();
    },
    resendCode: function(){
      if(!pendingRegistration || resendSeconds>0) return;
      setErr('verify-err','新的验证码已发送，请查收邮箱',true);
      document.getElementById('rg-verify-code').value='';
      startResendCountdown();
    },
    verifyEmail: function(){
      var code=val('rg-verify-code');
      if(!pendingRegistration){ Auth.show('register'); return; }
      if(!/^\d{6}$/.test(code)){ setErr('verify-err','请输入完整的 6 位验证码'); return; }
      var u=users(), accountKey=pendingRegistration.email.toLowerCase();
      u[accountKey]=pendingRegistration; saveUsers(u);
      clearInterval(resendTimer); enter(accountKey);
    },
    show: function(v){
      if(v === 'register' && (role === 'ops' || role === 'admin')) v = 'login';
      document.querySelectorAll('.view').forEach(function(e){ e.classList.remove('on'); });
      var viewId = v === 'register' && (role === 'dsp'||role === 'ssp'||role === 'ops') ? 'v-register-dsp' : 'v-'+v;
      var el = document.getElementById(viewId); el.classList.add('on');
      var shell=document.getElementById('authShell');
      if(shell) shell.classList.toggle('register-mode', viewId==='v-register-dsp');
      var first = el.querySelector('input'); if(first) first.focus();
    },
    login: async function(){
      var a = val('li-acct'), p = val('li-pwd');
      if(!a || !p){ setErr('li-err','请输入账号和密码'); return; }
      if(role==='dsp'){
        if(loginBusy)return;
        try{
          if(!window.DspSecurity)throw Error('安全组件加载失败，请刷新后重试');
          var needsCode=updateLoginCode(), code=document.getElementById('li-google-code').value;
          if(needsCode&&!/^\d{6}$/.test(code)){setErr('li-err','请输入 6 位 Google 验证码');document.getElementById('li-google-code').focus();return;}
          loginBusy=true;setErr('li-err','');
          await DspSecurity.login(a,p,()=>enter(a),code);
        }catch(error){setErr('li-err',error.message);}finally{loginBusy=false;}
        return;
      }
      // Other consoles retain their existing prototype login behavior.
      enter(a);
    },
    register: function(){
      if(role === 'ops' || role === 'admin'){ Auth.show('login'); return; }
      if(role === 'dsp'||role === 'ssp'||role === 'ops'){
        var first=val('rg-first'), last=val('rg-last'), e=val('rg-dsp-email'), phone=val('rg-phone'), country=val('rg-country');
        var business=val('rg-business'), p=val('rg-dsp-pwd'), contactType=val('rg-contact-type'), invite=role==='dsp'?val('rg-invite-code'):'';
        var contactValue=val('rg-contact-value');
        var terms=document.getElementById('rg-terms').checked;
        if(!first || !last || !e || !phone || !country || (role!=='ops'&&!business) || !p){ setErr('rg-dsp-err','请完整填写所有必填信息'); return; }
        if(!validEmail(e)){ setErr('rg-dsp-err','请输入有效的电子邮箱'); return; }
        if(!/^\+?[0-9 ()-]{7,20}$/.test(phone)){ setErr('rg-dsp-err','请输入包含国家区号的有效联系电话'); return; }
        if(!contactType || !contactValue){ setErr('rg-dsp-err','请选择通讯工具并填写账号或号码'); return; }
        if(contactType==='telegram' && !/^@?[A-Za-z0-9_]{5,32}$/.test(contactValue)){ setErr('rg-dsp-err','Telegram 用户名格式不正确'); return; }
        if(contactType==='whatsapp' && !/^\+?[0-9 ()-]{7,20}$/.test(contactValue)){ setErr('rg-dsp-err','请输入包含国家区号的有效 WhatsApp 号码'); return; }
        if(invite&&!inviteRecord(invite)){ setErr('rg-dsp-err','邀请码无效，请检查后重新输入'); return; }
        if(!terms){ setErr('rg-dsp-err',role==='dsp'?'请阅读并同意平台服务条款、数据合规协议及广告与禁投内容政策':'请阅读并同意服务条款和隐私政策'); return; }
        if(role==='dsp'&&!document.getElementById('rg-privacy').checked){ setErr('rg-dsp-err','请确认已阅读并理解商户隐私政策'); return; }
        var u=users(), accountKey=e.toLowerCase();
        if(u[accountKey]){ setErr('rg-dsp-err','该邮箱已注册，请直接登录'); return; }
        pendingRegistration={role:role,pwd:p,email:e,phone:phone,firstName:first,lastName:last,country:country,businessType:business,contactType:contactType,contactValue:contactValue,status:'pending_kyc',emailVerified:true,inviteCode:invite,advertiserId:inviteRecord(invite)?.id||'',advertiserName:inviteRecord(invite)?.name||''};
        document.getElementById('verifyEmailText').textContent=maskEmail(e);
        setErr('verify-err',''); document.getElementById('rg-verify-code').value='';
        Auth.show('verify-email'); startResendCountdown(); return;
      }
      var a=val('rg-acct'), e=val('rg-email'), p=val('rg-pwd'), p2=val('rg-pwd2');
      if(!a || !e || !p){ setErr('rg-err','请完整填写注册信息'); return; }
      if(!validEmail(e)){ setErr('rg-err','邮箱格式不正确'); return; }
      if(p.length < 6){ setErr('rg-err','密码至少 6 位'); return; }
      if(p !== p2){ setErr('rg-err','两次输入的密码不一致'); return; }
      var u = users();
      if(u[a]){ setErr('rg-err','该账号已存在，请直接登录'); return; }
      u[a] = { pwd:p, email:e }; saveUsers(u);
      enter(a);
    },
    forgot: function(){
      var e = val('fg-email');
      if(!validEmail(e)){ setErr('fg-err','请输入有效的注册邮箱'); return; }
      resetDemoEmail=e;resetVerified=false;
      document.getElementById('reset-code-email').textContent=e;
      resetResendAt=0;Auth.resendResetCode();Auth.show('reset-code');
    },
    resendResetCode: function(){
      if(Date.now()<resetResendAt)return;
      resetVerified=false;resetDemoExpires=Date.now()+600000;resetResendAt=Date.now()+60000;
      document.getElementById('reset-code').value='';
      setErr('reset-code-err','演示验证码已发送',true);
      clearInterval(resetCodeTimer);
      function tick(){var n=Math.max(0,Math.ceil((resetResendAt-Date.now())/1000)),btn=document.getElementById('reset-resend');btn.disabled=n>0;btn.textContent=n?n+' 秒后重新发送':'重新发送验证码';if(!n)clearInterval(resetCodeTimer);}
      tick();resetCodeTimer=setInterval(tick,1000);
    },
    verifyResetCode: function(){
      if(!resetDemoExpires||Date.now()>resetDemoExpires){setErr('reset-code-err','验证码已失效，请重新获取');return;}
      if(val('reset-code')!=='123456'){setErr('reset-code-err','验证码不正确，请重新输入');return;}
      resetVerified=true;
      document.getElementById('reset-email').textContent='注册邮箱：'+resetDemoEmail;
      document.getElementById('reset-pwd').value='';document.getElementById('reset-confirm').value='';
      setErr('reset-err','');Auth.show('reset');
    },
    resetPasswordDemo: function(){
      if(!resetVerified||!resetDemoExpires||Date.now()>resetDemoExpires){setErr('reset-err','验证已失效，请返回找回密码重新获取验证码');return;}
      var p=document.getElementById('reset-pwd').value,c=document.getElementById('reset-confirm').value;
      if(!p){setErr('reset-err','请输入新密码');return;}
      if(p!==c){setErr('reset-err','两次输入的新密码不一致');return;}
      resetDemoExpires=0;resetVerified=false;clearInterval(resetCodeTimer);
      document.getElementById('reset-pwd').value='';document.getElementById('reset-confirm').value='';
      Auth.show('reset-success');
    },
    finishResetDemo: function(){
      if(resetDemoEmail!=='you@example.com')document.getElementById('li-acct').value=resetDemoEmail;
      document.getElementById('li-pwd').value='';Auth.show('login');

    }
  };
  window.Auth = Auth;

  var inviteField=document.getElementById('rg-invite-field'),inviteInput=document.getElementById('rg-invite-code');
  if(role!=='dsp'&&inviteField)inviteField.remove();
  if(role==='dsp'&&inviteFromUrl&&localStorage.getItem(SKEY)){attachAdvertiserInvite(localStorage.getItem(SKEY),inviteFromUrl);location.replace(cfg.target);return;}
  if(role==='dsp'&&inviteFromUrl&&inviteInput){inviteInput.value=inviteFromUrl;document.getElementById('registerTitle').textContent='加入广告主';document.getElementById('registerDesc').textContent='完成账户注册后提交加入申请，等待广告主管理员审核';Auth.show('register');}

  // 回车提交当前视图
  document.addEventListener('keydown', function(ev){
    if(ev.key !== 'Enter' || ev.defaultPrevented || ev.target.closest('.dsp-security-mask')) return;
    var on = document.querySelector('.view.on');
    if(!on) return;
    if(on.id === 'v-login') Auth.login();
    else if(on.id === 'v-register' || on.id === 'v-register-dsp') Auth.register();
    else if(on.id === 'v-verify-email') Auth.verifyEmail();
    else if(on.id === 'v-forgot') Auth.forgot();
    else if(on.id === 'v-reset-code') Auth.verifyResetCode();
    else if(on.id === 'v-reset') Auth.resetPasswordDemo();
    else if(on.id === 'v-reset-success') Auth.finishResetDemo();
  });
})();
