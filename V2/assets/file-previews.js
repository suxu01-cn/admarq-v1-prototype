/* Local prototype file storage and non-destructive preview overlay. */
(()=>{
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let dbPromise;
function db(){return dbPromise||(dbPromise=new Promise((resolve,reject)=>{const r=indexedDB.open('admarq-file-previews',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>resolve(r.result);r.onerror=()=>{dbPromise=null;reject(r.error);};}));}
async function put(file){const id=crypto.randomUUID(),database=await db();await new Promise((resolve,reject)=>{const tx=database.transaction('files','readwrite');tx.objectStore('files').put(file,id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});return id;}
async function get(id){const database=await db();return new Promise((resolve,reject)=>{const r=database.transaction('files').objectStore('files').get(id);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function show(name,url,type,missing=false,ownsUrl=true){
 const previous=document.activeElement,dialog=document.createElement('dialog');dialog.className='file-preview-dialog';
 dialog.innerHTML=`<div class="file-preview-head"><div><h3>文件预览</h3><p>${esc(name||'文件')}</p></div><button type="button" class="btn btn-ghost" data-close aria-label="关闭文件预览">关闭</button></div><div class="file-preview-body"></div>`;
 const body=dialog.querySelector('.file-preview-body');
 if(missing){body.innerHTML='<p class="file-preview-empty">此记录未保存原文件，或本地文件已被清理。请在上传页面重新上传后预览。</p>';}
 else if(type==='application/pdf'){const frame=document.createElement('iframe');frame.src=url;frame.title=name||'PDF 预览';body.append(frame);const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener';link.textContent='在新标签页打开 PDF';link.className='btn btn-ghost';body.append(link);}
 else if(type?.startsWith('video/')){const video=document.createElement('video');video.controls=true;video.src=url;video.preload='metadata';body.append(video);}
 else if(type?.startsWith('image/')){const img=document.createElement('img');img.src=url;img.alt=name||'图片预览';img.onerror=()=>{body.textContent='无法读取图片，请重新上传有效文件。';};body.append(img);}
 else if(type?.startsWith('audio/')){const audio=document.createElement('audio');audio.controls=true;audio.src=url;body.append(audio);}
 else {const p=document.createElement('p');p.textContent='此文件格式暂不支持在线预览。';body.append(p);}
 const cleanup=()=>{dialog.querySelectorAll('video,audio').forEach(el=>el.pause());dialog.remove();if(ownsUrl&&url?.startsWith('blob:'))URL.revokeObjectURL(url);if(previous?.isConnected)previous.focus();};
 dialog.addEventListener('close',cleanup,{once:true});dialog.querySelector('[data-close]').onclick=()=>dialog.close();dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});document.body.append(dialog);dialog.showModal();
}
async function preview(meta,fallback){try{const file=meta?.fileId?await get(meta.fileId):null;if(file){show(meta.name,URL.createObjectURL(file),file.type);return;}if(fallback&&/^(blob:|data:image\/|data:application\/pdf)/.test(fallback)){show(meta?.name,fallback,meta?.type||'image/png',false,false);return;}show(meta?.name,null,null,true);}catch{show(meta?.name,null,null,true);}}
const pending=new WeakMap();
function storePending(file){if(!pending.has(file))pending.set(file,put(file));return pending.get(file);}
function install(A,D,side){
 const handler=side==='ops'?'handleOpsVerificationFile':'handleVerificationFile',previewName=side==='ops'?'previewOpsVerificationFile':'previewVerificationFile';
 const original=A[handler],versions={};
 if(original)A[handler]=async function(key,input){const file=input.files?.[0];if(!file)return;if(file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type)){this.toast('请选择 10 MB 以内的 JPG、PNG 或 PDF 文件','info');input.value='';return;}const version=versions[key]=(versions[key]||0)+1;try{const fileId=await put(file);if(version!==versions[key])return;original.call(this,key,{files:[file],value:''});D.profile.account.verificationDocs[key].fileId=fileId;this.save();this.go('verification');}catch{this.toast('文件保存失败，请检查浏览器存储空间后重试','warn');}};
 A[previewName]=function(key){return preview(D.profile.account?.verificationDocs?.[key],(side==='ops'?this.opsVerificationUrls:this.verificationFileUrls)?.[key]);};
 A.previewPendingUpload=function(index){const f=this._uploadFiles?.[index];if(f)show(f.name,URL.createObjectURL(f),f.type);};
 if(A.handleUploadFiles){const old=A.handleUploadFiles;A.handleUploadFiles=function(files){old.call(this,files);this._uploadFiles.forEach((f,i)=>{storePending(f).then(id=>f._previewId=id).catch(()=>{});const row=document.querySelectorAll('#uploadFileList .upload-file-row')[i];if(row){const button=document.createElement('button');button.type='button';button.className='btn btn-ghost btn-sm';button.textContent='预览';button.onclick=()=>this.previewPendingUpload(i);row.insertBefore(button,row.lastElementChild);}});};}
 if(A.submitUpload){const old=A.submitUpload;A.submitUpload=async function(){if(this._previewSaving||this._uploading)return;this._previewSaving=true;try{await Promise.all((this._uploadFiles||[]).map(async f=>{f._previewId=await storePending(f);}));old.call(this);}catch{this.toast('文件保存失败，请检查浏览器存储空间后重试','warn');}finally{this._previewSaving=false;}};}
 if(A.previewAsset){const old=A.previewAsset;A.previewAsset=function(id){const f=D.assetFiles?.find(x=>x.id===id);if(f?.fileId||f?.preview)return preview({name:f.name,fileId:f.fileId,type:f.mime||'image/png'},f.preview);return old.call(this,id);};}
 A.previewLogo=function(){const url=D.profile.logo;if(url&&/^data:image\//.test(url))show('Logo',url,'image/png');else this.toast('请先上传 Logo','info');};
 A.previewKycDoc=function(id,index){const t=D.tenants?.find(x=>x.id===id)||D.advertisers?.find(x=>x.id===id);return preview(t?.kycDocFiles?.[index]||{name:t?.kycDocs?.[index]});};
}
document.addEventListener('change',event=>{const input=event.target;if(!input.matches('input[type="file"]')||input.id!=='v21File')return;input.parentNode.querySelector('[data-file-preview]')?.remove();const file=input.files?.[0];if(!file)return;const button=document.createElement('button');button.type='button';button.className='btn btn-ghost btn-sm';button.dataset.filePreview='';button.textContent='预览所选素材';button.onclick=()=>show(file.name,URL.createObjectURL(file),file.type);input.after(button);});
document.addEventListener('click',event=>{const img=event.target.closest('#billShotPreview img');if(img)show('付款截图',img.src,'image/png');});
window.FilePreviews={install,preview,put,get};
})();
