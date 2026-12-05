(() => {
  const P=window.Portfolio = window.Portfolio || {};
  P.escape = (v='')=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const e=P.escape;
  P.tags=(items=[])=>`<div class="tags flex flex-wrap gap-1">${items.map(t=>`<span class="tag">${e(t)}</span>`).join('')}</div>`;
  P.icon=(name)=>`<span data-icon="${e(name)}" aria-hidden="true"></span>`;
  const shapes={
    'scan-eye':'<path d="M4 7V4h3m10 0h3v3M4 17v3h3m10 0h3v-3"/><path d="M4 12s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z"/><circle cx="12" cy="12" r="2"/>',
    'gamepad-2':'<path d="M6 7h12c2 0 3 2 3.5 5.5s.5 5.5-1.5 5.5c-1.5 0-3-2-4-3H8c-1 1-2.5 3-4 3-2 0-2-2-1.5-5.5S4 7 6 7zM6 11v4m-2-2h4m8-1h.01M19 14h.01"/>',
    'code-xml':'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
    'menu':'<path d="M4 6h16M4 12h16M4 18h16"/>',
    'x':'<path d="m6 6 12 12M18 6 6 18"/>',
    'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>',
    'file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8"/>',
    'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    'briefcase-business':'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v3h4v-3"/>',
    'orbit':'<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="3.7" transform="rotate(-35 12 12)"/><circle cx="20" cy="6" r="1.3" fill="currentColor"/>',
    'sigma':'<path d="M19 4H5l8 8-8 8h14"/>',
    'atom':'<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    'book-open':'<path d="M3 4q5-1 9 3 4-4 9-3v15q-5-1-9 3-4-4-9-3zm9 3v15"/>',
    'lock':'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    'github':'<path d="M9 19c-4 1-4-2-6-2m12 4v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6-1.6 6-6.3a5 5 0 0 0-1.4-3.5A4.6 4.6 0 0 0 18.5 1S17 1 15 2.6a13.5 13.5 0 0 0-6 0C7 1 5.5 1 5.5 1a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 4 8c0 4.7 2.7 5.9 6 6.3A3.5 3.5 0 0 0 9 17v4"/>'
  };
  P.refreshIcons=()=>{
    document.querySelectorAll('[data-icon]').forEach(el=>{
      const name=el.dataset.icon;
      if(window.lucide){el.innerHTML=`<i data-lucide="${e(name)}"></i>`;}
      else{el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="20" height="20">${shapes[name]||shapes.info}</svg>`;}
    });
    if(window.lucide)try{window.lucide.createIcons();}catch(err){console.warn('Lucide:',err);}
  };
  P.validGithub=(value)=>{try{const u=new URL(value);return u.protocol==='https:'&&u.hostname.toLowerCase()==='github.com'&&u.pathname.length>1;}catch{return false;}};
  P.showInfo=({title,icon='info',logo='',html})=>{
    const visual=logo?P.logo(logo,title):P.icon(icon);
    const content=`<div class="modal-content">${html}</div>`;
    if(window.Swal && typeof window.Swal.fire==='function'){
      window.Swal.fire({titleText:title,html:`<div class="modal-symbol">${visual}</div>${content}`,confirmButtonText:'Cerrar',showCloseButton:true,allowOutsideClick:true,allowEscapeKey:true,buttonsStyling:false,background:'#fff',color:'#0f172a',backdrop:'rgba(15,23,42,.50)',customClass:{popup:'portfolio-popup',title:'portfolio-title',htmlContainer:'portfolio-html',confirmButton:'portfolio-confirm'},didOpen:()=>{P.refreshIcons();P.wireLogos?.();}});
    }else{
      console.error('No se pudo cargar SweetAlert2 desde el CDN.');
      window.alert('No se pudo cargar SweetAlert2. Comprueba tu conexión a internet y recarga la página.');
    }
  };
  P.repositoryNotice=(isPrivate=false)=>P.showInfo({title:isPrivate?'Repositorio privado':'Enlace pendiente',icon:isPrivate?'lock':'github',html:`<p>${isPrivate?'El código fuente no está disponible públicamente.':'Todavía no se ha configurado el enlace de GitHub. Se podrá añadir en js/main.js o js/projects.js.'}</p>`});

})();
