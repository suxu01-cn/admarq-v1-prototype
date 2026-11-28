/* OPS adapter for the shared DSP delivery UI. OPS data remains in ht-admin. */
window.OpsDelivery={
  install(C,H,D,seeds){
    const $=id=>document.getElementById(id);
    const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const format=f=>({native:'feed',banner:'bbanner',splash:'splashimg'}[f]||f||'feed');
    const advertisers=()=>{
      const rows=(D.advertisers||[]).map(a=>({id:a.id,name:a.name,status:a.status,cat:a.cat||'未分类',dept:a.dept||'',sales:a.sales||''}));
      return rows;
    };
    const owner=cp=>advertisers().find(a=>a.id===cp?.advertiserId||a.name===cp?.advertiser);
    const choices=(value,all=false)=>`<option value="">${all?'全部广告主':'请选择广告主'}</option>`+advertisers().filter(a=>all||a.status==='active'||a.id===value).map(a=>`<option value="${esc(a.id)}" ${a.id===value?'selected':''}>${esc(a.name)} · ${esc(a.id)}</option>`).join('');
    const ownerChoices=(value,keyword='')=>{
      const q=String(keyword||'').trim().toLowerCase();
      const rows=advertisers().filter(a=>(a.status==='active'||a.id===value)&&(!q||[a.name,a.id,a.cat,a.dept,a.sales].some(field=>String(field||'').toLowerCase().includes(q))));
      if(!rows.length)return '<div class="ops-owner-empty">未找到匹配的广告主</div>';
      return rows.map(a=>`<label class="ms-opt ops-owner-option"><input type="radio" name="opsDeliveryAdvertiserPick" value="${esc(a.id)}" ${a.id===value?'checked':''} onchange="CampaignApp.selectOpsAdvertiser(this.value)"><span><b class="cell-main">${esc(a.name)}</b><small class="cell-sub">${esc(a.id)} · ${esc(a.cat)}${a.sales?` · ${esc(a.sales)}`:''}</small></span></label>`).join('');
    };
    const ownerLabel=id=>{const adv=advertisers().find(a=>a.id===id);return adv?`${esc(adv.name)} · ${esc(adv.id)}`:'请选择广告主';};
    const wrap=(name,fn)=>{const old=C[name];C[name]=function(...args){return fn.call(this,old.bind(this),...args);};};
    C.load=function(){
      if(!D.opsDeliveryVersion){
        try{if(!localStorage.getItem('admarq-before-ops-delivery'))localStorage.setItem('admarq-before-ops-delivery',JSON.stringify(D));}catch(e){console.warn('OPS migration backup unavailable',e);}
        D.adGroups=[];D.creatives=[];D.assetFiles=structuredClone(seeds.assetFiles);D.assetTree=structuredClone(seeds.assetTree);D.auditLogs=D.auditLogs||[];D.uiState={planListView:'rtb'};
        for(const cp of D.campaigns){
          cp.advertiserId=owner(cp)?.id||cp.advertiserId||'';cp.mode='rtb';cp.duration=cp.duration||'ongoing';cp.start=cp.start||cp.created||'';cp.end=cp.end||'';cp.period=cp.period||'长期投放';cp.budget=cp.budget||0;cp.dailyBudget=cp.dailyBudget||cp.budget;cp.geo=cp.geo||['🌍 全球'];
          const ads=D.ads.filter(a=>a.campaignId===cp.id);
          for(const ad of ads){
            const gid='OPS-G-'+ad.id,fmt=format(ad.fmt),pendingAudit=D.audits.find(t=>t.adId===ad.id&&t.status==='pending');
            D.adGroups.push({id:gid,camp:cp.id,name:ad.group||ad.name+' 广告组',format:fmt,start:cp.start,end:cp.end,budget:cp.budget,dailyCap:0,bidType:cp.model||'CPM',bid:cp.bid||1,inventory:'全部兼容库存',geo:'不限',device:'不限',pace:'even',status:cp.status==='paused'?'paused':'active'});
            if(ad.preview||ad.image){const aid='OPS-ASSET-'+ad.id;D.assetFiles.push({id:aid,name:ad.name,type:'image',dim:ad.size||'—',size:'—',folder:'native',preview:ad.preview||ad.image});ad.assetId=aid;}
            D.creatives.push({...ad,status:pendingAudit?'review':ad.status,legacyFmt:ad.fmt,fmt,camp:cp.id,groupId:gid,group:ad.group||ad.name+' 广告组',kind:fmt==='text'?'text':ad.kind||(['video','reward'].includes(fmt)?'video':'image'),headline:ad.textTitle||ad.headline||'',description:ad.textDescription||ad.description||'',cta:ad.textCta||ad.cta||'',version:ad.version||1});
          }
        }
        D.opsDeliveryVersion=1;
      }
      this.save();
    };
    C.profile=()=>({advertiserBound:true,advertiserName:advertisers().find(a=>a.id===C.opsAdvertiserId)?.name||owner(D.campaigns.find(c=>c.id===C.curCamp))?.name||'广告主'});
    const auditVersion=cr=>{const version=cr.pendingVersion||cr;return Math.max(Number(version.version||0),Number(cr.reviewRound||0),Number(cr.version||0),1);};
    const ensureAuditTask=(cr,cp)=>{
      const version=cr.pendingVersion||cr,pending=version.status==='review',number=auditVersion(cr);
      if(!pending)return null;
      const existing=D.audits.find(task=>task.adId===cr.id&&Number(task.deliveryVersion||1)===number);
      if(existing){
        if(existing.opsDelivery&&!existing.dspLinked){const scannedAt=existing.created||new Date().toLocaleString('sv-SE').slice(0,16);existing.opsCreated=true;existing.submissionSource='ops';existing.campaignSnapshot=existing.campaignSnapshot||structuredClone(cp);existing.groupSnapshot=existing.groupSnapshot||structuredClone(D.adGroups.find(group=>group.id===cr.groupId)||{});existing.deliverySnapshot=existing.deliverySnapshot||structuredClone({...cr,...version});existing.virusTotal=existing.virusTotal||{status:'passed',detail:'0 / 96 个安全引擎报告风险',scannedAt};existing.adSecure=existing.adSecure||{status:'passed',detail:'未发现恶意跳转、欺骗性界面或高风险脚本',scannedAt};existing.reviewMode=existing.reviewMode||'manual_pending';}
        return existing;
      }
      const created=version.submittedAt||cr.resubmittedAt||cr.resubmitted||cr.updatedAt||cr.updated||cr.created||new Date().toLocaleString('sv-SE').slice(0,16),scannedAt=new Date().toLocaleString('sv-SE').slice(0,16);
      const task={taskId:`AU-OPS-${String(cr.id).replace(/[^A-Za-z0-9-]/g,'')}-V${number}`,adId:cr.id,advId:cp.advertiserId||owner(cp)?.id||'',campaignId:cp.id,source:'internal',submissionSource:'ops',status:'pending',created,deliveryVersion:number,opsDelivery:true,opsCreated:true,deliverySnapshot:structuredClone({...cr,...version}),campaignSnapshot:structuredClone(cp),groupSnapshot:structuredClone(D.adGroups.find(group=>group.id===cr.groupId)||{}),virusTotal:{status:'passed',detail:'0 / 96 个安全引擎报告风险',scannedAt},adSecure:{status:'passed',detail:'未发现恶意跳转、欺骗性界面或高风险脚本',scannedAt},reviewMode:'manual_pending'};
      D.audits.unshift(task);return task;
    };
    C.syncOpsAuditTasks=function(){
      let created=0;
      for(const cr of D.creatives||[]){const cp=D.campaigns.find(c=>c.id===cr.camp);if(!cp)continue;const before=D.audits.length;ensureAuditTask(cr,cp);if(D.audits.length>before)created++;}
      return created;
    };
    // Project shared creatives into the existing OPS audit model without replacing audit history.
    C.save=function(){
      for(const cp of D.campaigns){
        if(!cp.advertiserId&&!cp.advertiser){const adv=advertisers().find(a=>a.id===this.opsAdvertiserId);if(adv){cp.advertiserId=adv.id;cp.advertiser=adv.name;}}
        for(const k of ['spend','imps','clicks','conv','budget','bid'])if(cp[k]==null)cp[k]=0;
        cp.inv=cp.inv||['app'];cp.geo=cp.geo||['🌍 全球'];cp.fmt=cp.fmt||'feed';
      }
      D.ads=D.ads||[];D.audits=D.audits||[];
      for(const cr of D.creatives||[]){
        const cp=D.campaigns.find(c=>c.id===cr.camp);if(!cp)continue;
        let ad=D.ads.find(a=>a.id===cr.id);if(!ad){ad={id:cr.id};D.ads.push(ad);}
        const version=cr.pendingVersion||cr;
        Object.assign(ad,{...cr,...version,campaignId:cr.camp,advertiserId:cp.advertiserId,textTitle:version.headline||'',textDescription:version.description||'',textCta:version.cta||'',status:version.status||cr.status,opsDelivery:true});
        ensureAuditTask(cr,cp);
      }
      const current=new Set((D.creatives||[]).map(a=>a.id));
      D.ads=D.ads.filter(a=>!a.opsDelivery||current.has(a.id));
      H.save();
    };
    const renderAudit=H.renderAudit;
    H.renderAudit=function(...args){if(C.syncOpsAuditTasks())H.save();return renderAudit.apply(this,args);};
    C.opsPlanVisible=cp=>!C.opsFilter||cp.advertiserId===C.opsFilter;
    C.styleOpsDeliveryActions=function(root=document){
      root.querySelectorAll('.plan-row-actions,td.act > .cell-flex').forEach(actions=>{
        if(!actions.querySelector('button'))return;
        actions.classList.add('t-actions','ops-delivery-actions');
        actions.querySelectorAll('button').forEach(button=>{
          button.classList.remove('plan-row-action','icon-btn','btn-subtle','btn-primary');
          button.classList.add('btn','btn-ghost','btn-sm');
        });
      });
    };
    wrap('enhanceDeliveryActionColumns',function(old){const result=old();this.styleOpsDeliveryActions();return result;});
    wrap('view_plans',function(old){return old().replace('RTB 自助投放','RTB 广告投放').replace('<div class="delivery-filter delivery-search">',`<div class="delivery-filter"><label for="opsAdvertiserFilter">广告主</label><select id="opsAdvertiserFilter" class="select" onchange="CampaignApp.opsFilter=this.value;CampaignApp.resetUnifiedPage()">${choices(this.opsFilter,true)}</select></div><div class="delivery-filter delivery-search">`);});
    wrap('resetUnifiedFilters',function(old){this.opsFilter='';if($('opsAdvertiserFilter'))$('opsAdvertiserFilter').value='';return old();});
    wrap('renderUnifiedPlans',function(old){old();const head=$('unifiedPlanHead');if(!head)return;head.children[1].insertAdjacentHTML('afterend','<th class="ops-advertiser-col">广告主</th>');const rows=[...$('unifiedPlanBody').children];rows.forEach((row,i)=>{const cp=D.campaigns.find(c=>c.id===this.visibleUnifiedIds[i]);if(cp){const cell=document.createElement('td');cell.className='ops-advertiser-col';cell.textContent=cp.advertiser||owner(cp)?.name||'未绑定广告主';row.children[1].after(cell);}else if(row.children[0])row.children[0].colSpan+=1;});this.styleOpsDeliveryActions();});
    wrap('beginNewRtb',function(old){this.opsAdvertiserId=this.opsFilter||'';return old();});
    wrap('view_unifiednew',function(old){
      const cp=(this.editFlow||this.resumeCampId||this.cur==='newad')?D.campaigns.find(c=>c.id===this.curCamp):null;
      if(cp)this.opsAdvertiserId=cp.advertiserId||owner(cp)?.id||'';
      const selected=this.opsAdvertiserId||'';
      const picker=cp
        ?`<div class="ms-trigger ops-owner-readonly" aria-disabled="true"><span>${ownerLabel(selected)}</span></div>`
        :`<details class="ms ops-owner-picker" id="opsDeliveryAdvertiserMs"><summary class="ms-trigger"><span id="opsDeliveryAdvertiserLabel">${ownerLabel(selected)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><div class="ms-panel"><div class="ops-owner-search"><input class="input" id="opsDeliveryAdvertiserSearch" type="search" placeholder="搜索广告主名称、ID、分类或销售" autocomplete="off" oninput="CampaignApp.filterOpsDeliveryAdvertisers(this.value)"></div><div id="opsDeliveryAdvertiserList">${ownerChoices(selected)}</div></div></details>`;
      const block=`<div class="paper-block ops-owner-block"><h3>所属广告主</h3><div class="field"><label>广告主<span class="req">*</span></label>${picker}<input type="hidden" id="opsDeliveryAdvertiser" value="${esc(selected)}"><div class="hint">${cp?'沿用所属计划的广告主。':'支持按名称、ID、分类或销售搜索；计划、广告组和创意将统一归属所选广告主。'}</div></div></div>`;
      return old().replace('<div class="paper-block"><h3>投放周期与预算</h3>',block+'<div class="paper-block"><h3>投放周期与预算</h3>');
    });
    wrap('renderDeliveryReadonlyLevel',function(old,target){const cp=D.campaigns.find(c=>c.id===this.curCamp);return (target==='uf-campaign'?'<div class="delivery-readonly-section ops-readonly-owner"><h3>所属广告主</h3><p>'+esc(cp?.advertiser||owner(cp)?.name||'未绑定广告主')+'</p></div>':'')+old(target);});
    wrap('fillUfGroup',function(old,g){const select=$('ufFormat');if(select&&g.format&&!Array.from(select.options).some(o=>o.value===g.format)){const option=document.createElement('option');option.value=g.format;option.textContent=({pop:'弹窗',push:'推送通知',inter:'插屏',reward:'激励视频',video:'视频'})[g.format]||g.format;select.append(option);}return old(g);});
    C.checkOpsAdvertiserEligibility=function(id){
      const advertiser=(D.advertisers||[]).find(a=>a.id===id);
      const problems=[];
      if(!advertiser)problems.push('请选择有效的广告主。');
      else{
        if(advertiser.kycStatus!=='verified')problems.push('身份认证尚未通过，暂不可新建投放或提交创意审核。');
        if(!Number.isFinite(Number(advertiser.balance))||Number(advertiser.balance)<=0)problems.push('可用余额不足，暂不可新建投放或提交创意审核。');
        if(advertiser.status!=='active')problems.push('广告主账户未启用。');
      }
      if(!problems.length)return true;
      this.modal(`<div class="modal-head"><h3>广告主暂不满足投放条件</h3></div><div class="modal-body" id="opsAdvertiserEligibility"><p><b>${esc(advertiser?.name||'未选择广告主')}</b></p>${problems.map(p=>`<p>${p}</p>`).join('')}</div><div class="modal-foot"><button type="button" class="btn btn-primary" onclick="CampaignApp.closeModal()">知道了</button></div>`,true);
      return false;
    };
    C.opsSelectedOwnerId=function(){
      const cp=(this.editFlow||this.resumeCampId||this.cur==='newad')?D.campaigns.find(c=>c.id===this.curCamp):null;
      return cp?(cp.advertiserId||owner(cp)?.id||''):($('opsDeliveryAdvertiser')?.value||this.opsAdvertiserId||'');
    };
    wrap('openCopyCreative',function(old,id,returnPage){
      const creative=D.creatives.find(item=>item.id===id),campaign=D.campaigns.find(item=>item.id===creative?.camp),advertiserId=campaign?.advertiserId||owner(campaign)?.id||'';
      if(!creative||!campaign){this.toast('未找到需要复制的广告创意','warn');return;}
      if(!this.checkOpsAdvertiserEligibility(advertiserId))return;
      const fallbackByFormat={splashimg:'automotive.jpg',reward:'gaming.jpg',native:'shopping.jpg',feed:'shopping.jpg',bbanner:'brand.jpg',rect:'shopping.jpg',micon:'brand.jpg'},preview=creative.preview||creative.image||(fallbackByFormat[creative.fmt]?`assets/creative-images/${fallbackByFormat[creative.fmt]}`:''),linkedAsset=D.assetFiles.find(file=>file.id===creative.assetId);
      if(creative.fmt!=='text'&&creative.kind!=='video'&&preview&&(!linkedAsset||linkedAsset.type!=='image')){
        const assetId=`OPS-COPY-ASSET-${creative.id}`,asset=D.assetFiles.find(file=>file.id===assetId);
        if(asset)Object.assign(asset,{name:`${creative.name} 原素材`,type:'image',dim:creative.size||'—',size:'—',folder:'native',preview});
        else D.assetFiles.unshift({id:assetId,name:`${creative.name} 原素材`,type:'image',dim:creative.size||'—',size:'—',folder:'native',preview});
        creative.assetId=assetId;this.save();
      }
      return old(id,returnPage);
    });
    for(const name of ['saveUfCreative','submitUnified','submitStandaloneUnifiedCreative','submitCreativeV1','submitAd','saveUnifiedCreativeEdit','saveUnifiedCreativeCopy','saveRtbCreativeEdit'])wrap(name,function(old,...args){
      if(!this.checkOpsAdvertiserEligibility(this.opsSelectedOwnerId()))return;
      return old(...args);
    });
    C.filterOpsDeliveryAdvertisers=function(keyword){const list=$('opsDeliveryAdvertiserList');if(list)list.innerHTML=ownerChoices(this.opsAdvertiserId||$('opsDeliveryAdvertiser')?.value||'',keyword);};
    C.selectOpsAdvertiser=function(id){
      const field=$('opsDeliveryAdvertiser'),label=$('opsDeliveryAdvertiserLabel'),picker=$('opsDeliveryAdvertiserMs');
      if(id&&!this.checkOpsAdvertiserEligibility(id)){
        this.opsAdvertiserId='';if(field)field.value='';if(label)label.textContent='请选择广告主';
        if(picker)picker.open=false;return;
      }
      const adv=advertisers().find(a=>a.id===id);this.opsAdvertiserId=id;
      if(field)field.value=id;if(label)label.textContent=adv?`${adv.name} · ${adv.id}`:'请选择广告主';if(picker)picker.open=false;
      const name=$('ufPlanName');if(name)name.dataset.advertiser=adv?.name||'广告主';this.updateUfPlanName();
    };
    wrap('readUfCampaign',function(old){
      const adv=advertisers().find(a=>a.id===($('opsDeliveryAdvertiser')?.value||this.opsAdvertiserId));
      if(!adv){this.toast('请选择所属广告主','warn');$('opsDeliveryAdvertiserMs')?.querySelector('.ms-trigger')?.focus();return null;}
      const existing=this.editFlow||this.resumeCampId||this.cur==='newad';
      if(!existing&&adv.status!=='active'){this.toast('请选择已启用的广告主','warn');return null;}
      if(!this.checkOpsAdvertiserEligibility(adv.id))return null;
      this.opsAdvertiserId=adv.id;const data=old();return data?{...data,advertiserId:adv.id,advertiser:adv.name}:null;
    });
    const deliveryGo=C.go.bind(C);
    C.go=function(id){
      if(id==='ads'||id==='camps')id='plans';
      const result=deliveryGo(id);
      if(document.body.classList.contains('campaign-module')){
        H.cur=this.cur==='plans'?'ads':this.cur;H.curCampaign=this.curCamp;
        document.querySelectorAll('.nav-item').forEach(el=>el.classList.toggle('active',el.dataset.id==='ads'));
        document.body.classList.add('ops-delivery');
      }else document.body.classList.remove('ops-delivery');
      return result;
    };
    H.go=function(id){if(id==='adplan'){C.curCamp=this.curCampaign;id='campdetail';}if(['newad','newgroup'].includes(id)&&this.curCampaign)C.curCamp=this.curCampaign;return C.go(id);};
    H.openNewAd=function(){C.curCamp=this.curCampaign;C.openNewAd();};
    H.openPlan=id=>{H.curCampaign=id;C.openPlan(id);};
    // Let existing OPS audit decisions update the corresponding shared creative version.
    const auditAct=H.auditAct;
    H.auditAct=function(id,status){
      const task=D.audits.find(t=>t.taskId===id),cr=D.creatives.find(a=>a.id===task?.adId);
      if(cr&&task?.status!=='pending'){this.toast('该审核任务已处理','info');return;}
      if(cr&&task.deliveryVersion&&(task.deliveryVersion!==(cr.pendingVersion?.version||cr.version||1))){this.toast('请审核最新提交的创意版本','info');return;}
      auditAct.call(this,id,status);
      if(!cr||task.status!==status)return;
      const rejected=status==='rejected';
      if(cr.pendingVersion){if(rejected){cr.pendingVersion.status='rejected';cr.pendingVersion.rejectReason=task.note;cr.changeStatus='rejected';}else{Object.assign(cr,cr.pendingVersion);delete cr.pendingVersion;delete cr.changeStatus;cr.status='active';}}
      else cr.status=rejected?'rejected':'active';
      cr.rejectReason=rejected?task.note||'审核未通过':'';C.save();
    };
    H.openRejectedAdEdit=function(id){C.openRtbCreativeEdit(id,'plans');};
    H.deliveryAuditMarkup=function(t){
      const cr=t.deliverySnapshot||D.creatives.find(a=>a.id===t.adId);if(!cr)return '';
      const cp=D.campaigns.find(c=>c.id===cr.camp)||{},g=t.groupSnapshot||D.adGroups.find(x=>x.id===cr.groupId)||{},asset=D.assetFiles.find(f=>f.id===cr.assetId);
      const row=(label,value)=>`<div class="kv-row"><span class="kv-k">${label}</span><span class="kv-v">${esc(value||'—')}</span></div>`;
      const preview=cr.fmt==='text'?`<div class="form-section"><b>${esc(cr.headline||cr.name)}</b><p>${esc(cr.description)}</p><span>${esc(cr.cta)}</span></div>`:asset?.preview?`<img src="${esc(asset.preview)}" alt="${esc(cr.name)}" style="display:block;max-width:100%;max-height:300px;object-fit:contain;margin:0 auto 20px">`:'<p class="cell-sub">该历史素材暂无图片预览</p>';
      return `<div class="card"><div class="card-head"><h3>投放创意审核</h3></div><div class="card-pad">${preview}${row('广告主',cp.advertiser)}${row('广告计划',cp.name)}${row('广告组',g.name)}${row('创意名称',cr.name)}${row('创意版本',cr.version)}${row('广告形式',({text:'文字',feed:'信息流',bbanner:'横幅',rect:'矩形',micon:'图标',splashimg:'开屏'})[cr.fmt]||cr.fmt)}${row('素材尺寸',cr.size)}${row('目标链接',cr.landing)}${row('计费方式',g.bidType)}${row('出价（USD）',g.bid)}${row('广告组预算（USD）',g.budget)}${row('开始日期',g.start)}${row('结束日期',g.end||'长期投放')}${row('投放范围',g.inventory)}${row('地域',(g.regions||[]).join('、')||g.geo)}${row('设备',g.device)}${row('广告位',(g.slots||[]).map(x=>x.name).join('、'))}</div></div>`;
    };
    H.auditTrafficSourceMarkup=function(cr){
      const fallback=[
        {id:'EP-1001',name:'Atlas · Banner · APAC',sspName:'Atlas Exchange',version:'2.6'},
        {id:'EP-1002',name:'Northstar · Video · EU',sspName:'Northstar Media',version:'2.6'},
        {id:'EP-1003',name:'Horizon · Native · US',sspName:'Horizon Supply',version:'2.5'},
        {id:'EP-1004',name:'BluePeak · Mobile · SEA',sspName:'BluePeak Exchange',version:'2.6'},
        {id:'EP-1005',name:'Aurora · Display · LATAM',sspName:'Aurora Media',version:'2.6'},
        {id:'EP-1006',name:'Vertex · Native · Global',sspName:'Vertex Supply',version:'2.6'}
      ];
      let endpoints=fallback;try{const stored=JSON.parse(localStorage.getItem('admarq-dsp-endpoints')||'null');if(Array.isArray(stored)&&stored.length)endpoints=stored;}catch(e){}
      const byId=new Map(endpoints.map(row=>[row.id,row])),policy=cr?.trafficSources||{mode:'all',include:[],exclude:[]},include=policy.include||[],exclude=policy.exclude||[];
      if(policy.mode!=='custom'||(!include.length&&!exclude.length))return `<div class="paper-block audit-traffic-sources"><div class="audit-source-title"><div><h3>广告源</h3><p>审核本次创意可使用的流量范围</p></div><span class="badge green">全部可用广告源</span></div><div class="audit-source-all"><span>✓</span><div><b>使用所有 SSP Endpoints</b><p>该创意未限定特定端点，可使用所有已启用的广告源。</p></div></div></div>`;
      const rows=(ids,mode)=>ids.map(id=>{const row=byId.get(id)||{id,name:id,sspName:'已配置端点',version:''};return `<article class="audit-source-row"><span class="audit-source-mode ${mode}">${mode==='include'?'包含':'排除'}</span><div><b>${esc(row.name||id)}</b><p>${esc(row.sspName||'—')} · ${esc(row.id||id)}${row.version?` · OpenRTB ${esc(row.version)}`:''}</p></div></article>`;}).join('');
      return `<div class="paper-block audit-traffic-sources"><div class="audit-source-title"><div><h3>广告源</h3><p>审核本次创意可使用的流量范围</p></div><span class="badge blue">已配置 ${include.length+exclude.length} 条规则</span></div><div class="audit-source-list">${rows(include,'include')}${rows(exclude,'exclude')}</div></div>`;
    };
    H.renderDeliveryAuditPage=function(manual=false){
      const task=D.audits.find(t=>t.taskId===this.curAudit);
      if(!task)return '<div class="empty">审核任务不存在</div>';
      const reviewing=manual&&task.status==='pending';
      const cr=task.deliverySnapshot||D.creatives.find(c=>c.id===task.adId)||D.ads.find(c=>c.id===task.adId)||{};
      const cp=task.campaignSnapshot||D.campaigns.find(c=>c.id===(task.campaignId||cr.camp||cr.campaignId))||{};
      const groupInfo=this.auditGroupInfo(task),group=task.groupSnapshot||D.adGroups.find(g=>g.id===(cr.groupId||groupInfo.id))||{};
      const adv=D.advertisers.find(a=>a.id===task.advId)||{};
      const asset=D.assetFiles.find(a=>a.id===cr.assetId),isText=cr.fmt==='text'||cr.kind==='text';
      const field=(label,value,wide=false)=>`<div class="field ${wide?'audit-wide':''}"><label>${label}</label><input class="input" aria-label="${label}" value="${esc(value===undefined||value===null||value===''?'—':value)}" readonly></div>`;
      const readonlyFields=items=>`<dl class="delivery-readonly-grid">${items.map(([label,value,wide])=>`<div class="${wide?'wide':''}"><dt>${label}</dt><dd>${esc(value===undefined||value===null||value===''?'—':value)}</dd></div>`).join('')}</dl>`;
      const fields=items=>`<div class="audit-detail-fields">${items.map(x=>field(...x)).join('')}</div>`;
      const block=(title,body)=>`<div class="paper-block"><h3>${title}</h3>${body}</div>`;
      const section=(id,n,title,desc,body)=>{const context=['audit-group','audit-plan'].includes(id),summary=id==='audit-group'?group.name||groupInfo.name:cp.name;return `<section class="paper-level ${context?'readonly-context-level readonly-expanded':''}" id="${id}"><div class="level-heading"><span>${n}</span><div><h2>${title}</h2><p>${desc}</p></div><em>${reviewing&&id==='audit-opinion'?'填写审核意见':'仅查看'}</em></div>${context?`<div class="level-summary"><div><span class="badge gray">仅供查看</span><b>${esc(summary||'—')}</b></div><button type="button" class="btn btn-ghost btn-sm audit-context-toggle" aria-expanded="true" aria-controls="${id}-body">收起详情</button></div>`:''}<div id="${id}-body" class="${context?'delivery-readonly-body':''}">${body}</div></section>`;};
      const fmt=({text:'文字',feed:'信息流',bbanner:'横幅',rect:'矩形',micon:'图标',splashimg:'开屏'})[cr.fmt]||cr.fmt;
      const rawPreview=asset?.preview||cr.preview||'';
      const preview=/^(data:image\/(png|jpeg|gif|webp);base64,|https?:\/\/)/i.test(rawPreview)?`<img class="audit-material-preview" src="${esc(rawPreview)}" alt="广告主素材">`:'<div class="audit-material-empty">暂无素材预览</div>';
      const creative=block('创意内容',field('广告创意名称',cr.name)+`<div class="cell-sub audit-creative-meta">${esc(task.adId)} · ${esc(cr.version?`V${cr.version}`:'—')} · ${esc(fmt||'—')}</div>`+(isText?field('标题 / 文案',cr.headline||cr.textTitle)+`<div class="field"><label for="auditCreativeDescription">描述</label><textarea id="auditCreativeDescription" class="input" rows="3" readonly>${esc(cr.description||cr.textDescription||'—')}</textarea></div>`+field('CTA 文案',cr.cta||cr.textCta):`<div class="field"><label>主素材</label><div class="asset-grid audit-selected-asset"><div class="asset-cell picked"><div class="asset-thumb">${preview}</div><div class="asset-meta"><div class="asset-name">${esc(asset?.name||cr.name||'已提交素材')}</div><div class="asset-sub">${esc(cr.size||asset?.dim||'—')}${asset?.size?' · '+esc(asset.size):''}</div></div></div></div></div>`)+`<div class="input-row">${field('跳转类型','外部跳转')}${field('目标链接',cr.landing)}</div>`);
      const trafficSources=this.auditTrafficSourceMarkup(cr);

      const scanState=scan=>scan?.status==='passed'?['passed','通过','green']:scan?.status==='failed'?['failed','未通过','red']:['pending','待检测','amber'];
      const scanCard=(name,scan)=>{const [state,label,color]=scanState(scan);return `<article class="audit-scan-card"><div class="audit-scan-card-head"><h4>${name}</h4><span class="badge ${color}">${label}</span></div><p class="audit-scan-description">${esc(scan?.detail||'等待检测结果')}</p><p class="audit-scan-time">检测时间：<span class="mono">${esc(scan?.scannedAt||'—')}</span></p></article>`;};
      const scans=[task.virusTotal,task.adSecure],allPassed=scans.every(s=>scanState(s)[0]==='passed'),hasFailed=scans.some(s=>scanState(s)[0]==='failed');
      const summaryState=allPassed?'passed':hasFailed?'failed':'pending';
      const summaryTitle=allPassed?'第三方检测通过':hasFailed?'第三方检测未通过':'第三方检测尚未完成';
      const summarySuffix=task.status==='pending'?(hasFailed?'，等待人工复核':'，等待人工审核'):'，人工审核已完成';
      const summaryText=hasFailed?(task.suggestedReviewNote||'检测发现风险，请结合检测说明进行人工复核。最终结果以人工审核为准。'):'检测结果仅作为审核参考，仍须由审核员提交最终审核结果。';
      const security=`<div class="paper-block audit-security"><h3 class="audit-security-title">第三方安全与合规检测</h3><div class="audit-scan-grid">${scanCard('VirusTotal',task.virusTotal)}${scanCard('AdSecure',task.adSecure)}</div><div class="audit-scan-summary ${summaryState}"><b>${summaryTitle+summarySuffix}</b><p>${esc(summaryText)}</p></div></div>`;
      const groupBody=block('基础设置',readonlyFields([['广告组名称',group.name||groupInfo.name,true],['广告组 ID',group.id||groupInfo.id],['开始日期',group.start],['结束日期',group.end||'—']]))+block('预算与出价',readonlyFields([['广告组预算（USD）',group.budget],['每日上限（USD）',group.dailyCap],['计费方式',group.bidType],['手动出价（USD）',group.bid],['投放节奏',({even:'均匀投放',fast:'加速投放'})[group.pace]||group.pace]]))+block('定向与投放范围',readonlyFields([['地区',group.regions?.join('、')||group.geo],['设备',group.device],['广告形式',({text:'文字',feed:'信息流',bbanner:'横幅',rect:'矩形',micon:'图标',splashimg:'开屏'})[group.format]||group.format],['投放范围',group.inventory],['广告位',group.slots?.map(s=>s.name).join('、'),true]]));
      const planBody=block('基础设置',readonlyFields([['广告计划名称',cp.name,true],['广告计划 ID',cp.id||task.campaignId],['所属广告主',adv.name||cp.advertiser],['周期类型',cp.duration==='ongoing'?'长期投放':cp.duration==='fixed'?'固定周期':'—'],['开始日期',cp.start],['结束日期',cp.duration==='ongoing'?'长期投放':cp.end]]))+block('预算设置',readonlyFields([['活动总预算（USD）',cp.totalBudget],['每日预算（USD）',cp.dailyBudget],['每日上限（USD）',cp.dailyCap]]));
      const status=({pending:'待审核',approved:'通过',rejected:'拒绝'})[task.status]||'—';
      const opinion=block('审核记录',fields([['审核任务 ID',task.taskId],['审核状态',status],['提交时间',task.created],['审核人',task.status==='pending'?'—':task.reviewer],['审核时间',task.reviewedAt]])+`<div class="field"><label for="${reviewing?'auditNote':'auditViewOpinion'}">审核意见 ${reviewing?this.auditReviewTip():''}</label><textarea id="${reviewing?'auditNote':'auditViewOpinion'}" class="input" rows="4" ${reviewing?'placeholder="填写人工审核意见"':'readonly'}>${esc(reviewing?(task.note||task.suggestedReviewNote||''):(task.note||(task.status==='pending'?'尚未审核，暂无审核意见':'未填写审核意见')))}</textarea>${reviewing?'<div class="cell-sub" style="margin-top:8px">拒绝时必须填写审核意见；安全检测未通过时，通过审核也需填写意见。</div>':''}</div>`);
      return `<div class="page-head"><div><h1>${reviewing?'人工审核':'审核任务详情'}</h1><p>${esc(task.taskId)} · ${esc(status)}</p></div><div class="spacer"></div><button class="btn btn-ghost" onclick="App.go('audit')">← 返回审核列表</button></div><div class="ops-audit-detail"><nav class="audit-detail-nav" aria-label="审核详情章节"><div class="audit-nav-caption">审核内容</div>${[['audit-creative','广告创意','素材、链接与广告源'],['audit-group','广告组','预算、出价与定向'],['audit-plan','广告计划','周期与预算'],['audit-opinion','审核意见','审核记录与处理结果']].map(([id,title,description],index)=>`<a class="audit-nav-step ${index===0?'active':''}" href="#${id}" ${index===0?'aria-current="location"':''}><span class="audit-nav-number">${String(index+1).padStart(2,'0')}</span><span class="audit-nav-copy"><b>${title}</b><small>${description}</small></span></a>`).join('')}</nav><div class="unified-paper">${section('audit-creative','01','广告创意','查看本次提交的创意内容与广告源',creative+trafficSources+security)}${section('audit-group','02','广告组','查看预算、出价与定向设置',groupBody)}${section('audit-plan','03','广告计划','查看所属计划与预算设置',planBody)}${section('audit-opinion','04','审核意见',reviewing?'填写审核意见并提交处理结果':'查看审核记录与处理结果',opinion)}<div class="audit-detail-actions">${reviewing?'<button class="btn btn-primary" id="auditApprove">通过</button><button class="btn btn-danger" id="auditReject">拒绝</button>':task.status==='pending'?'<button class="btn btn-primary" id="auditViewReview">去人工审核</button>':''}<button class="btn btn-ghost" onclick="App.go('audit')">${reviewing?'取消':'返回审核列表'}</button></div></div></div>`;
    };
    H.view_auditview=function(){return this.renderDeliveryAuditPage(false);};
    H.view_auditreview=function(){return this.renderDeliveryAuditPage(true);};
    H.bindAuditStepNav=function(){
      const links=[...document.querySelectorAll('.audit-detail-nav a')];
      document.querySelectorAll('.audit-context-toggle').forEach(button=>button.onclick=()=>{
        const body=$(button.getAttribute('aria-controls')),expanded=button.getAttribute('aria-expanded')!=='true';
        body.hidden=!expanded;button.setAttribute('aria-expanded',String(expanded));button.textContent=expanded?'收起详情':'展开详情';
        button.closest('.paper-level').classList.toggle('readonly-expanded',expanded);
      });
      links.forEach(link=>link.onclick=event=>{
        const target=$(link.getAttribute('href').slice(1));if(!target)return;
        event.preventDefault();
        const toggle=target.querySelector('.audit-context-toggle');if(toggle?.getAttribute('aria-expanded')==='false')toggle.click();
        links.forEach(item=>{const active=item===link;item.classList.toggle('active',active);if(active)item.setAttribute('aria-current','location');else item.removeAttribute('aria-current');});
        target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
        target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
      });
    };
    const afterAuditReview=H.after_auditreview;
    H.after_auditreview=function(){
      afterAuditReview?.call(this);this.bindAuditStepNav();
      const taskId=this.curAudit;
      for(const [id,status] of [['auditApprove','approved'],['auditReject','rejected']]){
        const button=$(id);if(button)button.onclick=()=>{
          const task=D.audits.find(t=>t.taskId===taskId);
          if(!task||task.status!=='pending'){this.toast('该任务已处理，请刷新审核列表','warn');return;}
          this.auditAct(taskId,status);
        };
      }
    };
    const afterAuditView=H.after_auditview;
    H.after_auditview=function(){afterAuditView?.call(this);this.bindAuditStepNav();const button=$('auditViewReview');if(button)button.onclick=()=>this.openAuditReview(this.curAudit);};

    for(const key of ['auditDetailRows','auditFormCards']){const old=H[key];H[key]=function(t){return t.opsDelivery?this.deliveryAuditMarkup(t):old.call(this,t);};}

  }
};
