/* AAPSP — menu do celular: reúne navegação, idiomas e login num painel. */
(function(){
  var h=document.querySelector('header'); if(!h) return;
  var top=h.firstElementChild, main=h.querySelector('.hdr-main'), nav=h.querySelector('.hdr-nav');
  if(!top||!main||!nav) return;
  var pt=/^\/pt-(br|pt)\//.test(location.pathname);
  var b=document.createElement('button');
  b.type='button'; b.className='hdr-burger';
  b.setAttribute('aria-label', pt?'Abrir menu':'Open menu');
  b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls','hdr-panel');
  b.innerHTML='<svg class="bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="x" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var langTop=top.querySelector('nav');
  if(langTop){
    var q=document.createElement('nav'); q.className='mlang-top';
    q.setAttribute('aria-label', pt?'Idioma':'Language');
    [].forEach.call(langTop.querySelectorAll('a'),function(a){
      var c=document.createElement('a'); c.href=a.getAttribute('href');
      var name=(a.textContent||'').trim();
      c.setAttribute('aria-label',name); c.title=name;
      var svg=a.querySelector('svg'); if(svg) c.appendChild(svg.cloneNode(true));
      if(/background:\s*#2B4A6F/i.test(a.getAttribute('style')||'')){ c.className='on'; c.setAttribute('aria-current','true'); }
      q.appendChild(c);
    });
    main.appendChild(q);
  }
  main.appendChild(b);
  var p=document.createElement('div'); p.className='hdr-panel'; p.id='hdr-panel';
  var links=document.createElement('nav'); links.className='mlinks';
  links.setAttribute('aria-label', pt?'Menu principal':'Main menu');
  [].forEach.call(nav.querySelectorAll('a'),function(a,i,all){
    var c=a.cloneNode(true); c.removeAttribute('style');
    if(i===all.length-1) c.className='cta';
    links.appendChild(c);
  });
  p.appendChild(links);
  var lang=top.querySelector('nav');
  if(lang){ var l=lang.cloneNode(true); l.className='mlang'; l.removeAttribute('style'); p.appendChild(l); }
  var foot=document.createElement('div'); foot.className='mfoot';
  [].forEach.call(top.children,function(el){
    if(el.tagName==='NAV') return;
    var c=el.cloneNode(true); c.removeAttribute('style');
    if(c.tagName==='A') c.style.cssText='display:inline-flex;align-items:center;gap:6px';
    foot.appendChild(c);
  });
  p.appendChild(foot);
  h.appendChild(p);
  function set(o){ h.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false'); b.setAttribute('aria-label', o?(pt?'Fechar menu':'Close menu'):(pt?'Abrir menu':'Open menu')); }
  b.addEventListener('click',function(){ set(!h.classList.contains('open')); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
  p.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); });
  window.addEventListener('resize',function(){ if(window.innerWidth>900) set(false); });
})();
/* AAPSP liquid glass: o brilho da borda acompanha o cursor (04/12/2026) */
(function(){
  var els=document.querySelectorAll('div[style*="width: 250px; height: 250px; border-radius: 50%"]');
  if(!els.length) return;
  els.forEach(function(el){ el.classList.add('aapsp-glass'); });
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var raf=0, px=0, py=0;
  window.addEventListener('pointermove',function(e){
    px=e.clientX; py=e.clientY;
    if(raf) return;
    raf=requestAnimationFrame(function(){
      raf=0;
      els.forEach(function(el){
        var r=el.getBoundingClientRect();
        var a=Math.atan2(py-(r.top+r.height/2),px-(r.left+r.width/2))*180/Math.PI+90;
        el.style.setProperty('--lg-a',a.toFixed(1)+'deg');
      });
    });
  },{passive:true});
})();
/* AAPSP liquid glass nos botões: marca os botões e o brilho da borda acompanha o cursor (04/12/2026) */
(function(){
  var all=document.querySelectorAll('a[style*="padding"][style*="border-radius"],button[style*="padding"][style*="border-radius"]');
  var els=[];
  all.forEach(function(el){
    if(el.classList.contains('candid-seal')) return;
    var s=el.getAttribute('style')||'';
    var solid=/background:\s*(#|rgb|linear-gradient)/.test(s);
    var outline=!solid && /border:\s*2px solid/.test(s);
    if(!solid && !outline) return;
    el.classList.add('aapsp-btn-glass', solid ? (s.indexOf('linear-gradient')>-1 ? 'is-grad' : 'is-solid') : 'is-outline');
    els.push(el);
  });
  if(!els.length) return;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var raf=0, px=0, py=0;
  window.addEventListener('pointermove',function(e){
    px=e.clientX; py=e.clientY;
    if(raf) return;
    raf=requestAnimationFrame(function(){
      raf=0;
      var h=window.innerHeight;
      els.forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.bottom<0||r.top>h) return;
        var a=Math.atan2(py-(r.top+r.height/2),px-(r.left+r.width/2))*180/Math.PI+90;
        el.style.setProperty('--lg-a',a.toFixed(1)+'deg');
      });
    });
  },{passive:true});
})();
/* AAPSP liquid glass nos cards: marca os cards (inclusive os que o blog e o diretório criam depois) e o brilho acompanha o cursor (04/12/2026) */
(function(){
  var bgOk=/background:\s*#(FFF|[EF][0-9A-F][EF][0-9A-F][EF][0-9A-F])\b/i;
  function scan(root){
    (root||document).querySelectorAll('div[style*="background"],article[style*="background"],li[style*="background"],a[style*="background"]').forEach(function(el){
      if(el.classList.contains('aapsp-card-glass')||el.classList.contains('aapsp-btn-glass')||el.classList.contains('aapsp-glass')||el.classList.contains('candid-seal')) return;
      var s=el.getAttribute('style')||'';
      if(!bgOk.test(s)||!/(padding|border|box-shadow)/.test(s)||/50%|999px/.test(s)) return;
      if(el.closest('header,footer,form')) return;
      if(el.parentElement && el.parentElement.closest('.aapsp-card-glass')) return;
      if(el.offsetWidth<200||el.offsetHeight<90) return;
      if(!/border-radius/.test(s)&&(el.offsetWidth>760||!/(border|box-shadow)/.test(s))) return;
      el.classList.add('aapsp-card-glass');
      if(el.tagName==='A'||el.querySelector(':scope > a:only-child')) el.classList.add('is-link');
    });
  }
  scan();
  var t=0; new MutationObserver(function(){ clearTimeout(t); t=setTimeout(function(){scan();},120); }).observe(document.body,{childList:true,subtree:true});
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var raf=0,px=0,py=0;
  window.addEventListener('pointermove',function(e){
    px=e.clientX; py=e.clientY;
    if(raf) return;
    raf=requestAnimationFrame(function(){
      raf=0; var h=window.innerHeight;
      document.querySelectorAll('.aapsp-card-glass').forEach(function(el){
        var r=el.getBoundingClientRect(); if(r.bottom<0||r.top>h) return;
        var a=Math.atan2(py-(r.top+r.height/2),px-(r.left+r.width/2))*180/Math.PI+90;
        el.style.setProperty('--lg-a',a.toFixed(1)+'deg');
      });
    });
  },{passive:true});
})();