(() => {
  const P=window.Portfolio;
  P.initNavigation=()=>{
    const toggle=document.getElementById('menu-toggle'),nav=document.getElementById('site-nav');
    const close=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menú');toggle.innerHTML=P.icon('menu');P.refreshIcons();};
    toggle.addEventListener('click',()=>{if(nav.classList.contains('open')){close();return;}nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Cerrar menú');toggle.innerHTML=P.icon('x');P.refreshIcons();});
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&nav.classList.contains('open')){close();toggle.focus();}});
    const sections=[...document.querySelectorAll('main section[id]')];
    let ticking=false;
    const highlight=()=>{let current=sections[0].id;for(const s of sections){if(s.getBoundingClientRect().top<=150)current=s.id;}
      if(window.scrollY>0&&Math.ceil(window.scrollY+window.innerHeight)>=document.documentElement.scrollHeight-3)current=sections.at(-1).id;
      nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});ticking=false;};
    window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(highlight);}},{passive:true});highlight();
  };
})();
