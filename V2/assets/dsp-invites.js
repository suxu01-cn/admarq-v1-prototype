/* Shared invitation lookup for registration and signed-in DSP binding. */
(()=>{
 const KEY='admarq-dsp-invites';
 const normalize=value=>String(value||'').normalize('NFKC').replace(/[\u200b-\u200d\ufeff]/g,'').trim().replace(/[‐‑‒–—−]/g,'-').replace(/\s+/g,'').toUpperCase();
 const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}};
 function parse(value){
  const raw=String(value||'').trim();let url;
  try{url=new URL(raw,location.href);}catch{}
  if(url?.searchParams.has('invite'))return {code:url.searchParams.get('invite')||'',id:url.searchParams.get('advertiserId')||'',name:url.searchParams.get('advertiserName')||''};
  return {code:raw};
 }
 function resolve(value,state){
  const input=parse(value),code=normalize(input.code);if(!code)return null;
  const registry=read(KEY)||{},record=Object.entries(registry).find(([key])=>normalize(key)===code)?.[1]||(state||read('ht-dsp'))?.advertiserMemberships?.find(row=>normalize(row.inviteCode)===code);
  if(record?.id)return {...record,inviteCode:input.code.trim()};
  if(input.id&&input.name)return {id:input.id,name:input.name,status:'pending_verification',inviteCode:input.code.trim()};
  return null;
 }
 function register(record){
  if(!record?.id||!record.inviteCode)return;
  const registry=read(KEY)||{};registry[normalize(record.inviteCode)]={id:record.id,name:record.name,country:record.country||'',business:record.business||'',status:record.status,ownerEmail:record.ownerEmail||''};localStorage.setItem(KEY,JSON.stringify(registry));
 }
 window.DspInvites={normalize,parse,resolve,register};
})();
