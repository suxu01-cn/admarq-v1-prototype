/* ===================================================================
   共享品牌控制：固定浅色模式
   被 index / ssp / dsp 三个页面共用
   =================================================================== */
(function(){

  /* ---------- 白标品牌：公司名 / Logo / 皮肤色 ---------- */
  function clamp(n){ return Math.max(0, Math.min(255, n)); }
  function shade(hex, pct){ // pct<0 变暗，pct>0 变亮
    const h = hex.replace('#',''); if(h.length<6) return hex;
    const r=parseInt(h.slice(0,2),16), g=parseInt(h.slice(2,4),16), b=parseInt(h.slice(4,6),16);
    const f = pct/100;
    const ch = c => clamp(Math.round(c + (pct<0 ? c*f : (255-c)*f)));
    return '#' + [ch(r),ch(g),ch(b)].map(c=>c.toString(16).padStart(2,'0')).join('');
  }
  function hexA(hex, a){
    const h = hex.replace('#',''); if(h.length<6) return hex;
    return `rgba(${parseInt(h.slice(0,2),16)},${parseInt(h.slice(2,4),16)},${parseInt(h.slice(4,6),16)},${a})`;
  }
  window.Branding = {
    shade, hexA,
    apply(p){
      if(!p) return;
      const bs = document.body.style;
      if(p.accent){
        bs.setProperty('--accent', p.accent);
        bs.setProperty('--accent-strong', shade(p.accent, -18));
        bs.setProperty('--accent-soft', hexA(p.accent, .12));
      }
      const name = document.querySelector('.brand .name');
      if(name && name.childNodes[0] && p.company) name.childNodes[0].nodeValue = p.company;
      const logo = document.querySelector('.brand .logo');
      if(logo){
        if(p.logo) logo.innerHTML = `<img src="${p.logo}" alt="logo" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`;
        else if(logo.querySelector('img')) logo.innerHTML = '54';
      }
      if(p.lang) document.documentElement.lang = p.lang;
    }
  };

  // Fixed light appearance; retain the original branding implementation above.
  const fixedLight = () => {
    if(document.body.classList.contains('dark')) document.body.classList.remove('dark');
    document.querySelectorAll('[data-theme-btn]').forEach(button=>button.remove());
  };
  fixedLight();
  window.toggleTheme = fixedLight;
  new MutationObserver(fixedLight).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
