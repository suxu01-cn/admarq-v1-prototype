/* 表格导入只回填名单草稿；不提交或保存名单。 */
(()=>{
'use strict';
const S=window.TrafficListStore,$=id=>document.getElementById(id);if(!S)return;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const entries=text=>[...new Set(String(text).split(/\r?\n/).map(value=>value.trim()).filter(Boolean))];
const normalize=value=>String(value??'').trim().toLowerCase().replace(/[\s_\-\/（）()]/g,'');
const headers=new Set(['名单项目','项目','项目值','编号','标识','值','id','标签id','站点id','应用id','发布商id','站点域名','域名','应用包名','包名','应用名称','用户ip','ip','设备品牌','domain','app','appid','package','publisherid','tagid','name','value','item',...Object.values(S.categories)].map(normalize));
const categoryHeaders={domain:['站点域名','应用包名','域名','包名','domain','package'],tag:['标签id','tagid'],siteApp:['站点id','应用id','appid'],publisher:['发布商id','publisherid'],appName:['应用名称','appname','name'],ip:['用户ip','ip'],deviceBrand:['设备品牌','brand'],placement:['广告位id','placementid']};
let generation=0,session=null;
const bindings=new Map();
function binding(options={}){
  const prefix=String(options.prefix||'bl');
  if(!/^[A-Za-z][A-Za-z0-9_-]*$/.test(prefix))throw Error('导入组件前缀格式无效。');
  const config={prefix,label:'名单项目',formId:prefix+'Editor',itemsId:prefix+'Items',countId:prefix+'ItemCount',statusId:prefix+'ImportStatus',categoryId:prefix==='bl'?'blEditorCategory':null,buttonId:prefix+'ItemsImportButton',inputId:prefix+'ItemsImportFile',...bindings.get(prefix),...options,prefix};
  bindings.set(prefix,config);return config;
}
binding();
function resolveBinding(trigger){
  if(typeof trigger==='string'){
    if(bindings.has(trigger))return bindings.get(trigger);
    trigger=$(trigger);if(!trigger)return null;
  }
  const prefix=trigger?.dataset?.importPrefix;
  if(prefix)return bindings.get(prefix)||null;
  if(trigger?.id){for(const config of bindings.values())if(config.inputId===trigger.id||config.buttonId===trigger.id)return config;return null;}
  return bindings.get('bl');
}
function toolbarHTML(options={}){
  const config=binding(options),prefix=esc(config.prefix);
  return `<div class="bl-items-toolbar"><label for="${esc(config.itemsId)}">${esc(config.label)}<span class="req">*</span></label><div><a href="#" data-import-prefix="${prefix}" onclick="event.preventDefault();ListItemImport.downloadTemplate(this)">下载 CSV 模板</a><button type="button" class="btn btn-ghost btn-sm" id="${esc(config.buttonId)}" data-import-prefix="${prefix}" onclick="ListItemImport.choose(this)">导入表格</button></div></div><input type="file" id="${esc(config.inputId)}" data-import-prefix="${prefix}" accept=".xlsx,.xls,.csv,.cvs" hidden onchange="ListItemImport.load(this)">`;
}
function category(config,form){const field=config.categoryId?$(config.categoryId):null;return field&&form.contains(field)?field.value:form.dataset.category||'';}
function context(trigger){
  const config=resolveBinding(trigger);if(!config)return null;
  const form=$(config.formId),items=$(config.itemsId);if(!form||!items||!form.contains(items))return null;
  return {config,form,items,owner:form.dataset.owner,category:category(config,form),target:form.dataset.target||'',targetLabel:form.dataset.targetLabel||'',listId:form.dataset.id||'',grouped:form.querySelector('#blGroupByCampaign')?.checked||false,original:items.value};
}
function valid(ctx){return !!ctx&&ctx.owner===S.ownerId()&&ctx.form.dataset.owner===ctx.owner&&$(ctx.config.formId)===ctx.form&&ctx.form.isConnected&&ctx.form.closest('dialog')?.open===true&&$(ctx.config.itemsId)===ctx.items&&ctx.form.contains(ctx.items)&&category(ctx.config,ctx.form)===ctx.category&&(ctx.form.dataset.target||'')===ctx.target&&(ctx.form.dataset.targetLabel||'')===ctx.targetLabel&&(ctx.form.dataset.id||'')===ctx.listId&&(ctx.form.querySelector('#blGroupByCampaign')?.checked||false)===ctx.grouped;}
function status(ctx,text,error=false){if(valid(ctx)){const node=$(ctx.config.statusId);if(node){node.textContent=text;node.classList.toggle('is-error',error);}}}
function choose(trigger){
  let input;
  if(trigger==='blImportReplacementFile'){
    if(!valid(session?.ctx)){if($('blImportError'))$('blImportError').textContent='账户、名单类别、关联范围或表单已变化，请取消后重新导入。';return;}
    input=$('blImportReplacementFile');
  }else {const config=resolveBinding(trigger);input=config?$(config.inputId):null;}
  if(!input)return;input.value='';input.click();
}
function dialog(){
  let node=$('blImportDialog');if(node)return node;
  node=document.createElement('dialog');node.id='blImportDialog';node.className='bl-dialog bl-import-dialog';node.setAttribute('aria-labelledby','blImportTitle');
  node.addEventListener('cancel',event=>{event.preventDefault();cancel();});node.addEventListener('close',()=>{if(node.open)return;generation++;session=null;});document.body.appendChild(node);return node;
}
async function load(input){
  const file=input?.files?.[0];if(!file)return;
  const replacing=input.id==='blImportReplacementFile'||input.dataset?.importReplacement==='true';
  const ctx=replacing?session?.ctx:context(input);if(!valid(ctx)){
    if(replacing&&$('blImportError')){$('blImportError').textContent='账户、名单类别、关联范围或表单已变化，请取消后重新导入。';$('blImportConfirm').disabled=true;}
    return;
  }
  const token=++generation,mode=replacing?(session?.mode||'append'):'append';
  session={ctx,file,result:null,busy:true,error:'',notice:'',mode,sheet:0,column:0,header:false};
  const surface=dialog();render();if(!surface.open)surface.showModal();status(ctx,'正在读取表格…');
  try{
    if(file.size>10*1024*1024)throw Error('文件超过 10 MB，请缩小后重新导入。');
    if(!/\.(xlsx|xls|csv|cvs)$/i.test(file.name))throw Error('请选择 Excel（.xlsx / .xls）或 CSV 格式的表格。');
    if(!window.ListTableParser)throw Error('表格解析组件暂时无法加载，请刷新后重试。');
    const result=await window.ListTableParser.parse(file);
    if(token!==generation)return;
    if(!valid(ctx))throw Error('账户、名单类别、关联范围或表单已变化，请取消后重新导入。');
    if(!result?.sheets?.length)throw Error('表格中没有可读取的工作表。');
    ctx.original=ctx.items.value;
    Object.assign(session,{result,busy:false,sheet:Math.max(0,result.sheets.findIndex(item=>item.rows.some(row=>row.some(value=>String(value??'').trim()))))});defaults();render();status(ctx,'已读取表格，请预览并确认导入。');
  }catch(error){
    if(token!==generation||!session)return;
    Object.assign(session,{busy:false,result:null,error:String(error?.message||'无法读取表格，请检查文件格式。').slice(0,600)});render();status(ctx,'表格读取失败，请更换文件后重试。',true);
  }
}
function sheet(){return session?.result?.sheets?.[session.sheet];}
function firstRow(data){return data.rows.findIndex(row=>row.some(value=>String(value??'').trim()));}
function columnCount(data){return Math.max(1,data.columnCount||Math.max(0,...data.rows.map(row=>row.length)));}
function defaults(){
  const data=sheet(),first=firstRow(data),head=first<0?[]:data.rows[first];
  const preferred=['名单项目',S.categories[session.ctx.category],...(categoryHeaders[session.ctx.category]||[]),'项目','项目值','编号','id','value','item'].filter(Boolean).map(normalize);
  let column=-1;for(const key of preferred){column=head.findIndex(value=>normalize(value)===key);if(column>=0)break;}
  session.column=column<0?0:column;session.header=headers.has(normalize(head[session.column]));
}
function columnName(index){let name='';for(let value=index+1;value>0;value=Math.floor((value-1)/26))name=String.fromCharCode(65+(value-1)%26)+name;return name;}
function analyze(){
  const data=sheet(),start=Math.max(0,firstRow(data))+(session.header?1:0),existing=entries(session.ctx.items.value),existingSet=new Set(existing),seen=new Set(),values=[],preview=[];
  let blanks=0,duplicates=0,invalid=0,nonempty=0;
  for(let index=start;index<data.rows.length;index++){
    const value=String(data.rows[index][session.column]??'').trim(),source=data.rowNumbers?.[index]??index+1;if(!value){blanks++;continue;}
    nonempty++;let result='导入';
    if(/[\r\n]/.test(value)){invalid++;result='包含换行，需修正';}
    else if(seen.has(value)){duplicates++;result='文件内重复';}
    else {seen.add(value);values.push(value);if(session.mode==='append'&&existingSet.has(value))result='已存在';}
    if(preview.length<10)preview.push({source,value,result});
  }
  const overlap=values.filter(value=>existingSet.has(value)).length,added=values.length-overlap,final=session.mode==='replace'?values:entries([...existing,...values].join('\n'));
  return {values,preview,blanks,duplicates,invalid,nonempty,overlap,added,final,tooMany:data.rows.length-start>20000};
}
function render(){
  if(!session)return;
  const node=dialog(),data=sheet(),head=data?.rows?.[Math.max(0,data?firstRow(data):0)]||[];
  const controls=data?`<div class="bl-import-controls"><label for="blImportSheet"><span>工作表</span><select class="select" id="blImportSheet" onchange="ListItemImport.change('sheet')">${session.result.sheets.map((item,index)=>`<option value="${index}"${index===session.sheet?' selected':''}>${esc(item.name)}</option>`).join('')}</select></label><label for="blImportColumn"><span>名单项目所在列</span><select class="select" id="blImportColumn" onchange="ListItemImport.change('column')">${Array.from({length:columnCount(data)},(_,index)=>`<option value="${index}"${index===session.column?' selected':''}>${columnName(index)} 列${head[index]?' · '+esc(String(head[index]).slice(0,55)):''}</option>`).join('')}</select></label></div><label class="bl-import-header-toggle"><input type="checkbox" id="blImportHeader"${session.header?' checked':''} onchange="ListItemImport.change('header')"><span>首个非空行是表头，导入时跳过</span></label><fieldset class="bl-import-mode"><legend>导入方式</legend><label><input type="radio" name="blImportMode" value="append"${session.mode==='append'?' checked':''} onchange="ListItemImport.change('mode')">追加到现有项目</label><label><input type="radio" name="blImportMode" value="replace"${session.mode==='replace'?' checked':''} onchange="ListItemImport.change('mode')">替换现有项目</label></fieldset><div id="blImportPreviewArea"></div>`:'';
  node.innerHTML=`<header class="bl-dialog-head"><div><h2 id="blImportTitle">导入名单项目</h2><p>选择项目列，预览后填入当前名单项目；确认并保存名单后生效。</p></div><button class="btn btn-ghost btn-sm" type="button" onclick="ListItemImport.cancel()">关闭</button></header><div class="bl-dialog-body"><div class="bl-import-file"><div><b>${esc(session.file.name)}</b><small>${(session.file.size/1024).toFixed(1)} KB · 当前类别：${esc(S.categories[session.ctx.category]||session.ctx.category)}</small>${session.ctx.targetLabel?`<small>导入对象：${esc(session.ctx.targetLabel)}</small>`:''}</div><button type="button" class="btn btn-ghost btn-sm" onclick="ListItemImport.choose('blImportReplacementFile')">更换文件</button><input type="file" id="blImportReplacementFile" data-import-replacement="true" accept=".xlsx,.xls,.csv,.cvs" hidden onchange="ListItemImport.load(this)"></div>${session.busy?'<p class="bl-import-hint" role="status">正在解析表格，请稍候…</p>':''}${controls}${session.error?`<p class="bl-import-error" role="alert">${esc(session.error)}</p>`:''}${session.result?.warnings?.length?`<p class="bl-import-hint">${session.result.warnings.map(esc).join('；')}</p>`:''}<p id="blImportNotice" class="bl-import-hint" role="status">${esc(session.notice)}</p><p id="blImportError" class="bl-import-error" role="alert"></p></div><footer class="bl-dialog-foot"><span class="cell-sub bl-import-summary" id="blImportSummary"></span><button class="btn btn-ghost" type="button" onclick="ListItemImport.cancel()">取消</button><button class="btn btn-primary" id="blImportConfirm" type="button" onclick="ListItemImport.confirm()" disabled>确认导入</button></footer>`;
  if(data)update();
}
function update(){
  if(!session||!sheet())return;
  const plan=analyze(),replace=session.mode==='replace';
  $('blImportPreviewArea').innerHTML=`<div class="bl-import-stats"><div>有效项目（去重）<b>${plan.values.length}</b></div><div>重复项目<b>${plan.duplicates+(replace?0:plan.overlap)}</b></div><div>空白行<b>${plan.blanks}</b></div></div>${plan.preview.length?`<div class="bl-import-preview"><table><thead><tr><th>原始行</th><th>名单项目 · 前 10 行</th><th>处理</th></tr></thead><tbody>${plan.preview.map(row=>`<tr><td>${row.source}</td><td>${esc(row.value.replace(/\r?\n/g,' ↵ '))}</td><td>${esc(row.result)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="bl-import-empty">所选列没有可导入的项目，请切换工作表或项目列。</p>'}`;
  const error=plan.tooMany?'单次最多导入 20,000 行，请减少表格行数。':plan.invalid?`${plan.invalid} 行包含换行，不能作为单个名单项目，请修正文件或选择其他列。`:!plan.values.length?'没有有效项目，不能导入。':!replace&&!plan.added?'所选项目已全部存在，无需重复导入。':'';
  $('blImportError').textContent=error;
  $('blImportSummary').textContent=replace?`将替换为 ${plan.final.length} 个项目`:`将新增 ${plan.added} 个项目，合计 ${plan.final.length} 个`;
  $('blImportConfirm').disabled=!!error;
}
function change(kind){
  if(!session||!sheet())return;
  session.notice='';
  if(kind==='sheet'){session.sheet=Number($('blImportSheet').value);defaults();render();return;}
  if(kind==='column'){session.column=Number($('blImportColumn').value);const first=firstRow(sheet());session.header=first>=0&&headers.has(normalize(sheet().rows[first][session.column]));render();return;}
  if(kind==='header')session.header=$('blImportHeader').checked;
  if(kind==='mode')session.mode=document.querySelector('input[name="blImportMode"]:checked')?.value||'append';
  $('blImportNotice').textContent='';update();
}
function cancel(){const ctx=session?.ctx;generation++;session=null;if($('blImportDialog')?.open)$('blImportDialog').close();status(ctx,'');if(valid(ctx))$(ctx.config.buttonId)?.focus();}
function confirm(){
  if(!session||session.busy||!session.result)return;
  if(!valid(session.ctx)){$('blImportError').textContent='账户、名单类别、关联范围或表单已变化，请取消后重新导入。';$('blImportConfirm').disabled=true;return;}
  if(session.ctx.items.value!==session.ctx.original){session.ctx.original=session.ctx.items.value;session.notice='现有名单项目已变化，请重新确认导入预览。';render();return;}
  const plan=analyze();if(plan.tooMany||plan.invalid||!plan.values.length||session.mode==='append'&&!plan.added){update();return;}
  const ctx=session.ctx,count=session.mode==='replace'?plan.final.length:plan.added,mode=session.mode;
  ctx.items.value=plan.final.join('\n');ctx.items.dispatchEvent(new Event('input',{bubbles:true}));
  if(valid(ctx)){const counter=$(ctx.config.countId);if(counter)counter.textContent=`${entries(ctx.items.value).length} 个项目 · 每行填写一个，重复项目将自动合并。`;}
  cancel();
  status(ctx,`${mode==='replace'?'已替换为':'已追加'} ${count} 个项目，请保存名单。`);
  if(valid(ctx)&&typeof ctx.config.onImported==='function')ctx.config.onImported({items:ctx.items,count:plan.final.length,added:plan.added,mode,target:ctx.target});
}
function downloadTemplate(trigger){
  const ctx=context(trigger);if(!valid(ctx))return;
  const examples=(S.categoryExamples?.[ctx.category]||'item_001\nitem_002').split('\n'),quote=value=>'"'+String(value).replace(/"/g,'""')+'"';
  const content='\ufeff'+['名单项目',...examples].map(quote).join('\r\n'),url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='Admarq-名单项目模板.csv';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
window.ListItemImport={toolbarHTML,choose,load,change,confirm,cancel,downloadTemplate};
})();
