(function installUiStatePersistence(host, campaign){
  if(!host)return;

  const system=document.body.classList.contains('admin')?'ops':'dsp';
  const storageKey=`admarq-ui-state-${system}-v1`;
  const deliveryPages=new Set(['plans','rtbplans','campdetail','groupdetail','newplan','newgroup','newad','adsources','assetpicker']);
  const hostFields=['detailId','setTab','finTab','financeTab','verificationStep','identityMaterialVersion','assetCur','reportPeriod','reportMetric','reportObject','reportGranularity','auditTab','dspTab','sspTab','wizStep'];
  const campaignFields=['curCamp','curGroup','resumeCampId','editCampaignId','editGroupId','editRejectedId'];
  const modalOpeners=system==='ops'?['openDspKyc','openAdvKyc']:[];
  let disabled=false;
  let booting=true;
  let restoring=false;
  let knownModalOpening=false;
  let saveTimer=0;

  const read=()=>{
    try{
      const value=JSON.parse(sessionStorage.getItem(storageKey)||'null');
      return value&&value.version===1?value:null;
    }catch(error){return null;}
  };
  const bootState=read();
  let activeModal=bootState?.modal||null;

  const primitives=(source,fields)=>fields.reduce((result,key)=>{
    const value=source?.[key];
    if(['string','number','boolean'].includes(typeof value)||value===null)result[key]=value;
    return result;
  },{});
  const currentRoute=()=>{
    if(campaign&&document.body.classList.contains('campaign-module')&&deliveryPages.has(campaign.cur))return {owner:'campaign',page:campaign.cur};
    return {owner:'app',page:host.cur||'dash'};
  };
  const modalBody=()=>document.querySelector('#modalMask.open .modal-body');
  const buildState=()=>{
    const route=currentRoute(),body=modalBody(),prior=read()||{};
    return {
      version:1,
      route,
      app:primitives(host,hostFields),
      campaign:campaign?{...primitives(campaign,campaignFields),pages:{...(campaign.pages||{})}}:null,
      scroll:{x:window.scrollX||0,y:window.scrollY||0},
      modal:activeModal?{...activeModal,scrollTop:body?body.scrollTop:Number(activeModal.scrollTop||0)}:null,
      savedAt:Date.now(),
      lastScroll:prior.lastScroll||null
    };
  };
  const saveNow=()=>{
    if(disabled||booting||restoring)return;
    try{sessionStorage.setItem(storageKey,JSON.stringify(buildState()));}catch(error){}
  };
  const queueSave=()=>{
    clearTimeout(saveTimer);
    saveTimer=setTimeout(saveNow,70);
  };
  const applyFields=(target,values)=>{
    if(!target||!values)return;
    Object.entries(values).forEach(([key,value])=>{if(key!=='pages')target[key]=value;});
    if(values.pages&&target.pages)target.pages={...target.pages,...values.pages};
  };
  const restoreWindowPosition=(position)=>{
    if(!position)return;
    const run=()=>window.scrollTo(Number(position.x||0),Number(position.y||0));
    requestAnimationFrame(()=>requestAnimationFrame(run));
    setTimeout(run,90);
    setTimeout(run,260);
    document.fonts?.ready?.then(run).catch(()=>{});
  };
  const restoreModalPosition=(scrollTop)=>{
    const run=()=>{const body=modalBody();if(body)body.scrollTop=Number(scrollTop||0);};
    requestAnimationFrame(()=>requestAnimationFrame(run));
    setTimeout(run,100);
    setTimeout(run,260);
  };
  const sameRoute=(before,id,owner)=>before.owner===owner&&before.page===id;

  const originalHostGo=host.go.bind(host);
  host.go=function(id,...args){
    const before=currentRoute(),position={x:window.scrollX||0,y:window.scrollY||0};
    const result=originalHostGo(id,...args);
    const preserve=!booting&&sameRoute(before,id,'app');
    if(preserve)restoreWindowPosition(position);
    if(!booting){activeModal=null;queueSave();}
    return result;
  };

  if(campaign?.go){
    const originalCampaignGo=campaign.go.bind(campaign);
    campaign.go=function(id,...args){
      const normalized=id==='camps'?'plans':id,before=currentRoute(),position={x:window.scrollX||0,y:window.scrollY||0};
      const result=originalCampaignGo(id,...args);
      const preserve=!booting&&sameRoute(before,normalized,'campaign');
      if(preserve)restoreWindowPosition(position);
      if(!booting){activeModal=null;queueSave();}
      return result;
    };
  }

  const originalModal=host.modal?.bind(host);
  if(originalModal){
    host.modal=function(...args){
      if(!knownModalOpening&&!restoring)activeModal=null;
      const result=originalModal(...args);
      queueSave();
      return result;
    };
  }
  const originalCloseModal=host.closeModal?.bind(host);
  if(originalCloseModal){
    host.closeModal=function(...args){
      const result=originalCloseModal(...args);
      activeModal=null;
      queueSave();
      return result;
    };
  }
  modalOpeners.forEach(method=>{
    if(typeof host[method]!=='function')return;
    const original=host[method].bind(host);
    host[method]=function(...args){
      const previous=activeModal,body=modalBody(),same=previous?.method===method&&JSON.stringify(previous.args||[])===JSON.stringify(args);
      activeModal={method,args,scrollTop:same?(body?.scrollTop??previous.scrollTop??0):0};
      knownModalOpening=true;
      try{return original(...args);}finally{
        knownModalOpening=false;
        restoreModalPosition(activeModal.scrollTop);
        queueSave();
      }
    };
  });

  const originalReset=host.resetData?.bind(host);
  if(originalReset){host.resetData=function(...args){disabled=true;sessionStorage.removeItem(storageKey);return originalReset(...args);};}

  const originalInit=host.init.bind(host);
  host.init=function(...args){
    const result=originalInit(...args);
    const state=bootState;
    if(state){
      restoring=true;
      applyFields(host,state.app);
      applyFields(campaign,state.campaign);
      const route=state.route||{owner:'app',page:'dash'};
      if(route.owner==='campaign'&&campaign&&deliveryPages.has(route.page)&&typeof campaign[`view_${route.page}`]==='function')campaign.go(route.page);
      else if(typeof host[`view_${route.page}`]==='function')host.go(route.page);
      else host.go('dash');
      restoreWindowPosition(state.scroll);
      if(state.modal&&modalOpeners.includes(state.modal.method)&&typeof host[state.modal.method]==='function'){
        requestAnimationFrame(()=>{
          activeModal=state.modal;
          host[state.modal.method](...(state.modal.args||[]));
          restoreModalPosition(state.modal.scrollTop);
        });
      }
      restoring=false;
    }
    booting=false;
    queueSave();
    return result;
  };

  window.addEventListener('scroll',event=>{
    if(event.target instanceof Element&&event.target.matches('.modal-body')){
      if(activeModal)activeModal.scrollTop=event.target.scrollTop;
    }
    queueSave();
  },true);
  window.addEventListener('beforeunload',saveNow);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveNow();});
})(typeof App!=='undefined'?App:null,window.CampaignApp);
