/* DSP-only local prototype. Production must enforce credentials, TOTP, throttling
   and sessions on a server; browser storage is not a security boundary. */
(()=>{
'use strict';
const KEY='admarq-dsp-security:',PROOF='admarq-dsp-auth',alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const random=n=>crypto.getRandomValues(new Uint8Array(n));
const hex=a=>Array.from(a,b=>b.toString(16).padStart(2,'0')).join('');
const enc=s=>new TextEncoder().encode(s);
const read=a=>{const key=KEY+encodeURIComponent(a),s=JSON.parse(localStorage.getItem(key)||'{}');if(Object.prototype.hasOwnProperty.call(s,'recovery')){delete s.recovery;localStorage.setItem(key,JSON.stringify(s));}return s;};
const write=(a,s)=>{const before=read(a);localStorage.setItem(KEY+encodeURIComponent(a),JSON.stringify(s));let action='';if(!before.enabled&&s.enabled)action='开启双因素认证';else if(before.enabled&&!s.enabled)action='关闭双因素认证';else if(before.enabled&&s.enabled&&before.secret!==s.secret)action='更换身份验证器';else if(before.password?.hash!==s.password?.hash&&s.password)action='修改登录密码';if(action){try{const k='admarq-dsp-operation-logs',rows=JSON.parse(localStorage.getItem(k)||'[]');rows.unshift({id:crypto.randomUUID(),time:new Date().toISOString(),actor:a,action,target:'安全设置',result:'成功'});localStorage.setItem(k,JSON.stringify(rows.slice(0,1000)));}catch(e){console.warn('Operation log storage unavailable');}}};
function base32(bytes){let bits=0,value=0,out='';for(const b of bytes){value=(value<<8)|b;bits+=8;while(bits>=5){out+=alphabet[(value>>>(bits-5))&31];bits-=5;}}if(bits)out+=alphabet[(value<<(5-bits))&31];return out;}
function decode(s){let bits=0,value=0,out=[];for(const c of s.replace(/=|\s/g,'')){const n=alphabet.indexOf(c);if(n<0)throw Error('无效的验证器密钥');value=(value<<5)|n;bits+=5;if(bits>=8){out.push((value>>>(bits-8))&255);bits-=8;}}return new Uint8Array(out);}
async function totp(secret,step=Math.floor(Date.now()/30000),digits=6){const b=new Uint8Array(8);new DataView(b.buffer).setBigUint64(0,BigInt(step));const key=await crypto.subtle.importKey('raw',decode(secret),{name:'HMAC',hash:'SHA-1'},false,['sign']);const h=new Uint8Array(await crypto.subtle.sign('HMAC',key,b)),i=h[19]&15;return String(((h[i]&127)<<24|h[i+1]<<16|h[i+2]<<8|h[i+3])%10**digits).padStart(digits,'0');}
async function match(secret,code,last=-1){if(!/^\d{6}$/.test(code))return -1;const now=Math.floor(Date.now()/30000);for(const step of [now,now-1,now+1])if(step>last&&await totp(secret,step)===code)return step;return -1;}
async function passwordHash(value,salt){const key=await crypto.subtle.importKey('raw',enc(value),'PBKDF2',false,['deriveBits']);return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc(salt),iterations:120000},key,256)));}
function legacyPassword(a){const users=JSON.parse(localStorage.getItem('54ads_users_dsp')||'{}');return users[a]?.pwd||JSON.parse(localStorage.getItem('ht-dsp')||'{}').accounts?.find(x=>x.user===a||x.email===a)?.tempPwd||null;}
async function passwordOK(a,p){const s=read(a);if(s.password)return await passwordHash(p,s.password.salt)===s.password.hash;const legacy=legacyPassword(a);return legacy!==null?p===legacy:!!p;}
function throttle(s){if(s.lockedUntil>Date.now())throw Error('尝试次数过多，请一分钟后再试');}
function fail(a){const s=read(a);s.failures=(s.failures||0)+1;if(s.failures>=5){s.lockedUntil=Date.now()+60000;s.failures=0;}write(a,s);throw Error('验证码无效、已使用或已过期，请重试');}
async function verifyCore(a,code){const s=read(a);throttle(s);if(!s.enabled)throw Error('尚未开启双因素认证');code=code.trim();const step=await match(s.secret,code,s.lastStep??-1);if(step>=0)s.lastStep=step;else return fail(a);s.failures=0;s.lockedUntil=0;write(a,s);return true;}
let verificationQueue=Promise.resolve();
function verify(a,code){if(navigator.locks?.request)return navigator.locks.request(KEY+a,()=>verifyCore(a,code));const run=verificationQueue.then(()=>verifyCore(a,code));verificationQueue=run.catch(()=>{});return run;}
function account(){return localStorage.getItem('54ads_session_dsp')||'';}
function proof(){try{return JSON.parse(sessionStorage.getItem(PROOF)||'null');}catch{return null;}}
function sessionValid(a){const s=read(a),p=proof();return !!p&&p.account===a&&p.generation===(s.generation||0)&&(s.sessions||[]).some(x=>x.id===p.id&&!x.revoked&&x.expires>Date.now());}
function establish(a){const s=read(a),id=hex(random(16)),now=Date.now();s.sessions=(s.sessions||[]).filter(x=>x.expires>now).slice(-19);s.sessions.push({id,at:now,expires:now+86400000,device:navigator.userAgent,revoked:false});s.history=[{at:now,event:'登录成功',device:navigator.userAgent},...(s.history||[])].slice(0,20);write(a,s);sessionStorage.setItem(PROOF,JSON.stringify({account:a,id,generation:s.generation||0}));}
let activeClose=null;
function dialog(title,body,action,label='确认',cancel=true,options={}){
 if(activeClose)activeClose();
 return new Promise(resolve=>{const host=document.createElement('div');host.className='dsp-security-mask';host.innerHTML=`<section class="dsp-security-dialog ${options.wizard?'security-wizard':''}" role="dialog" aria-modal="true" aria-labelledby="securityTitle"><header><div><h2 id="securityTitle">${title}</h2>${options.subtitle?`<p class="security-subtitle">${options.subtitle}</p>`:''}</div>${cancel?'<button type="button" id="securityClose" class="security-close" aria-label="关闭">×</button>':''}</header><div class="security-body">${body}<p id="securityError" class="security-error" role="alert"></p></div><footer>${cancel?`<button type="button" class="btn btn-ghost" id="securityCancel">${options.back?'← 上一步':'取消'}</button>`:''}<button type="button" class="btn btn-primary" id="securityConfirm">${label}</button></footer></section>`;document.body.append(host);const previous=document.activeElement;
 let cleanup;
 const close=(value=false)=>{cleanup?.();host.remove();document.removeEventListener('keydown',onKey);activeClose=null;previous?.focus();resolve(value);};activeClose=()=>close(false);
 const onKey=e=>{if(e.key==='Escape'&&cancel)close();if(e.key==='Tab'){const list=[...host.querySelectorAll('input,button,textarea,a')].filter(x=>!x.disabled),first=list[0],last=list.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}};document.addEventListener('keydown',onKey);
 host.querySelector('#securityCancel')?.addEventListener('click',()=>close(options.back?'back':false));host.querySelector('#securityClose')?.addEventListener('click',()=>close(false));
 const submit=async()=>{const button=host.querySelector('#securityConfirm');if(button.disabled)return;button.disabled=true;try{const result=await action(host);if(result===false)return;close(result??true);}catch(e){host.querySelector('#securityError').textContent=e.message||'操作失败，请重试';}finally{button.disabled=false;}};
 host.querySelector('#securityConfirm').onclick=submit;host.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();submit();}});(host.querySelector('input')||host.querySelector('#securityConfirm'))?.focus();cleanup=options.mount?.(host);
 });
}
const field=(id,label,type='text',extra='')=>`<div class="field"><label for="${id}">${label}</label><input class="input" id="${id}" type="${type}" ${extra}></div>`;
const codeField=()=>field('securityCode','6 位动态验证码','text','inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="输入身份验证器中的 6 位验证码"');
let recent=0,recentAccount='';
async function challenge(a,force=false,demo=false){if(!force&&recentAccount===a&&Date.now()-recent<300000)return true;let ok=false;await dialog('验证身份',`<p>${demo?'演示模式：输入任意 6 位数字即可继续关闭双因素认证。':'请输入身份验证器当前显示的 6 位动态验证码。'}</p>${codeField()}`,async h=>{const code=h.querySelector('#securityCode').value;if(demo){if(!/^\d{6}$/.test(code))throw Error('请输入 6 位数字验证码');}else{await verify(a,code);recent=Date.now();recentAccount=a;}ok=true;});return ok;}
async function enroll(){
 const a=account();if(!a)return;const wasEnabled=read(a).enabled;if(wasEnabled&&!await challenge(a,true))return;
 if(typeof qrcode!=='function'){await dialog('二维码加载失败','<p>请刷新页面后重试。</p>',()=>{},'知道了');return;}
 const secret=base32(random(20)),uri='otpauth://totp/'+encodeURIComponent('Admarq:'+a)+'?secret='+secret+'&issuer=Admarq&algorithm=SHA1&digits=6&period=30';
 const qr=qrcode(0,'M');qr.addData(uri);qr.make();
 const steps=n=>`<ol class="security-progress"><li class="${n===1?'active':'complete'}"><span>${n===1?'1':'✓'}</span>扫描二维码</li><i class="${n===2?'complete':''}" aria-hidden="true"></i><li class="${n===2?'active':''}"><span>2</span>验证码确认</li></ol>`;
 while(true){
  const next=await dialog(wasEnabled?'更换双因素认证':'启用双因素认证',steps(1)+`<div class="security-pair"><div class="security-qr" aria-label="身份验证器绑定二维码">${qr.createSvgTag({cellSize:4,margin:16,scalable:true})}</div><div class="security-pair-info"><p>使用身份验证器扫描左侧二维码，或手动输入以下密钥：</p><div class="security-key-row"><code class="security-secret">${secret}</code><button type="button" class="security-copy" id="securityCopy">复制</button></div><div class="security-tip">请勿分享二维码或密钥。关闭后将不再展示，请确认验证器已添加成功。</div></div></div>`,()=>true,'✓ 已添加，下一步',true,{wizard:true,subtitle:'使用 Google Authenticator 或 Authy 扫描',mount:h=>{h.querySelector('#securityCopy').onclick=async()=>{try{await navigator.clipboard.writeText(secret);h.querySelector('#securityCopy').textContent='已复制';}catch{h.querySelector('#securityError').textContent='请选中密钥后手动复制';}};}});
  if(!next)return;
  const result=await dialog('验证身份',steps(2)+`<div class="security-code-panel"><label for="securityCode">请输入 6 位动态验证码</label><input id="securityCode" class="input security-code-input" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-describedby="securityCountdown"><p id="securityCountdown" class="security-countdown"></p></div>`,async h=>{
    const state=read(a);throttle(state);const code=h.querySelector('#securityCode').value;if(!/^\d{6}$/.test(code))throw Error('请输入 6 位数字验证码');
    state.enabled=true;state.secret=secret;state.lastStep=-1;state.generation=(state.generation||0)+1;state.failures=0;state.lockedUntil=0;write(a,state);establish(a);recent=Date.now();recentAccount=a;return true;
  },'✓ 确认启用',true,{wizard:true,back:true,subtitle:'演示模式：输入任意 6 位数字即可启用',mount:h=>{const input=h.querySelector('#securityCode');input.addEventListener('input',()=>{input.value=input.value.replace(/\D/g,'').slice(0,6);});h.querySelector('#securityCountdown').textContent='当前为演示环境，无需真实动态验证码';}});
  if(result==='back')continue;if(result){refresh();const A=window.DspApp||(typeof App!=='undefined'?App:window.App);A?.toast('双因素认证已开启');}return;
 }
}
function refresh(){const A=window.DspApp||(typeof App!=='undefined'?App:window.App);if(A?.cur==='settings'){A.renderSetTab('security');document.querySelectorAll('#setTabs button').forEach(b=>b.classList.toggle('active',b.textContent==='安全设置'));}}
async function disable(){const a=account();if(!await challenge(a,true,true))return;await dialog('关闭双因素认证','<p>关闭后，登录将只验证密码。</p>',()=>{const s=read(a);delete s.secret;s.enabled=false;s.generation=(s.generation||0)+1;write(a,s);establish(a);recent=0;refresh();},'确认关闭');}
async function revoke(){const a=account();if(read(a).enabled&&!await challenge(a,true))return;const s=read(a),id=proof()?.id;(s.sessions||[]).forEach(x=>{if(x.id!==id)x.revoked=true;});write(a,s);refresh();}
// Prototype login accepts any six digits; account security actions still use TOTP.
async function loginChallenge(a){
 return dialog('谷歌验证码',`<p>请输入 Google Authenticator 的 6 位验证码。</p>${field('securityCode','谷歌验证码','text','inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="请输入 6 位数字"')}<p class="security-subtitle">当前为演示环境，输入任意 6 位数字即可登录。</p>`,h=>{
  const code=h.querySelector('#securityCode').value;
  if(!/^\d{6}$/.test(code))throw Error('请输入 6 位数字验证码');
  const state=read(a);state.failures=0;state.lockedUntil=0;write(a,state);
 },'验证并登录');
}
async function login(a,p,complete,code){const started=Date.now(),s=read(a);throttle(s);if(!await passwordOK(a,p)){s.failures=(s.failures||0)+1;if(s.failures>=5){s.lockedUntil=Date.now()+60000;s.failures=0;}write(a,s);throw Error('账号或密码不正确');}if(s.enabled){if(code!==undefined){if(!/^\d{6}$/.test(code))throw Error('请输入 6 位 Google 验证码');const state=read(a);state.failures=0;state.lockedUntil=0;write(a,state);}else if(!await loginChallenge(a))return;}if(Date.now()-started>300000)throw Error('登录验证已超时，请重新输入密码');establish(a);complete();}
function guard(){const a=account();if(!a)return;if((read(a).enabled||read(a).password||proof())&&!sessionValid(a)){localStorage.removeItem('54ads_session_dsp');sessionStorage.removeItem(PROOF);location.replace('login.html?app=dsp');}}
function card(){const a=account(),s=read(a);return `<section class="security-workspace"><div class="card security-summary"><div><div class="security-summary-title"><h3>双因素认证（2FA）</h3><span class="badge ${s.enabled?'green':'gray'}">${s.enabled?'已启用':'未启用'}</span></div><p>启用后登录需配合身份验证器验证</p></div><div class="security-summary-actions">${s.enabled?'<button class="btn btn-subtle" onclick="DspSecurity.enroll()">更换验证器</button><button class="btn btn-ghost" onclick="DspSecurity.disable()">关闭认证</button>':'<button class="btn btn-primary" onclick="DspSecurity.enroll()">✓ 立即启用</button>'}</div></div></section>`;}
window.DspSecurity={totp,base32,match,verify,read,write,login,guard,card,enroll,disable,revoke,sessionValid,establish};
const dsp=/\/dsp\.html$/i.test(location.pathname);
if(dsp){guard();window.addEventListener('storage',e=>{if(e.key?.startsWith(KEY))guard();});window.addEventListener('focus',guard);document.addEventListener('DOMContentLoaded',()=>{
 const A=window.DspApp||(typeof App!=='undefined'?App:window.App);if(!A)return;const old=A.setView_security;A.setView_security=function(){return card()+old.call(this).replace('当前账号：victor','当前账号：'+esc(account()));};
 A.submitChangePwd=async function(){try{const a=account(),p=document.getElementById('pw-old').value,n=document.getElementById('pw-new').value,c=document.getElementById('pw-confirm').value;if(!await passwordOK(a,p))throw Error('当前密码不正确');if(n.length<8||!/[a-z]/.test(n)||!/[A-Z]/.test(n)||!/[0-9]/.test(n))throw Error('新密码至少 8 位，包含大小写字母和数字');if(n!==c)throw Error('两次输入的新密码不一致');if(read(a).enabled&&!await challenge(a,true))return;const s=read(a),salt=hex(random(16));s.password={salt,hash:await passwordHash(n,salt)};s.generation=(s.generation||0)+1;s.sessions=[];write(a,s);establish(a);refresh();this.toast('密码已修改，其他会话已退出');}catch(e){this.toast(e.message,'warn');}};
 const logout=window.logout;window.logout=function(){const a=account(),s=read(a),id=proof()?.id;(s.sessions||[]).forEach(x=>{if(x.id===id)x.revoked=true;});write(a,s);sessionStorage.removeItem(PROOF);logout();};
 });}
})();
