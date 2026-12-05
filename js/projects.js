(() => {
  const P=window.Portfolio,e=P.escape;
  const projects = [
    { name:'V.I.T.A', category:'Visión artificial', description:' control y calidad de fechas de vencimiento por medio de Vision artificial Utilizando librerias como Pytorch , OpenCV permitiendo asi un control de calidad.', technologies:['OpenCv','Python','Yolo'], repository:'https://github.com/peres12478/V.I.T.A', private:false },
    { name:'Parqueadero-Inteligente', category:'Visión artificial', description:'Deteccion automatica de placas de vehiculo para ingresarlas en un servidor web dado por una Esp32 y asi poder acceder a su informacion cuando sea siempre y cuando esten conectados ala misma red.', technologies:['Python','OpenCV','Arduino','Yolo'], repository:'https://github.com/peres12478/Parqueadero-Inteligente', private:false },
    { name:'The-Traument', category:'VideoJuego', description:'Proyecto personal de un videojuego desarrollado en Unity.', technologies:['c#'], repository:'https://github.com/peres12478/The-Traument', private:true },
    { name:'Astro-School', category:'Software', description:'istema de creación de profesores y estudiantes integrada a una base de datos.', technologies:['java','SQL'], repository:'https://github.com/peres12478/Astro-School', private:false },
    { name:'Proyecto-Angular', category:'Software', description:'Sistema de practica en angular probando distintas funciones .', technologies:['TypeScript','Html' , 'Angular' , 'CSS'], repository:'https://github.com/peres12478/Proyecto_Angular', private:false },
    { name:'Oneworld', category:'Software', description:'Proyecto de práctica de desarrollo frontend que integra múltiples APIs para ofrecer una experiencia que va más allá de la web, con un enfoque didáctico y jugable.', technologies:['Frontend','APIs'], repository:'https://github.com/peres12478/Oneworld', private:false, website:'https://oneworld-xj09.netlify.app' }
  ];
  P.renderProjects=()=>{
    const filters=document.getElementById('project-filters'),content=document.getElementById('project-content');
    const categories=['Todos',...new Set(projects.map(p=>p.category))];
    const categoryIcons={
      'Todos':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
      'Visión artificial':'<path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M5.5 12a.5.5 0 0 1 0-.1C7 8.5 9.5 7 12 7s5 1.5 6.5 4.9a.5.5 0 0 1 0 .2C17 15.5 14.5 17 12 17S7 15.5 5.5 12.1a.5.5 0 0 1 0-.1Z"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>',
      'VideoJuego':'<path d="M6.2 5h11.6a4 4 0 0 1 3.98 3.61l.72 7.64a3 3 0 0 1-5.1 2.4l-2.3-2.3a2 2 0 0 0-1.4-.6h-3.4a2 2 0 0 0-1.4.6l-2.3 2.3a3 3 0 0 1-5.1-2.4l.72-7.64A4 4 0 0 1 6.2 5Z"/><path d="M7.5 9v4m-2-2h4m5.5 1h.01M18 10h.01"/>',
      'Software':'<path d="m4 6 6 6-6 6m8 2h8"/>'
    };
    const categoryIcon=(c)=>`<svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${categoryIcons[c]||categoryIcons.Software}</svg>`;
    let active='Todos';
    filters.innerHTML=categories.map((c,i)=>`<button type="button" class="filter" aria-pressed="${i===0}" data-category="${i}">${categoryIcon(c)}<span>${e(c)}</span></button>`).join('');
    const draw=()=>{
      filters.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(categories[Number(b.dataset.category)]===active)));
      const list=projects.map((p,i)=>({p,i})).filter(({p})=>active==='Todos'||p.category===active);
      content.innerHTML=list.map(({p,i})=>{
        const repositoryLink=!p.private&&P.validGithub(p.repository)
          ?`<a class="repo-link" href="${e(p.repository)}" target="_blank" rel="noopener noreferrer">Ver repositorio ${P.icon('arrow-up-right')}</a>`
          :`<button type="button" class="repo-link" data-repo="${i}">Ver repositorio ${P.icon(p.private?'lock':'arrow-up-right')}</button>`;
        const links=p.website?`<div class="project-links">${repositoryLink}<a class="repo-link" href="${e(p.website)}" target="_blank" rel="noopener noreferrer">Visitar página ${P.icon('arrow-up-right')}</a></div>`:repositoryLink;
        return `<article class="project-card"><span class="small project-category">${categoryIcon(p.category)}${e(p.category)}</span><h3>${e(p.name)}</h3><p>${e(p.description)}</p>${P.tags(p.technologies)}${links}</article>`;
      }).join('')||'<p class="empty-state">Todavía no hay proyectos en esta categoría.</p>';
      P.refreshIcons();
    };
    filters.addEventListener('click',ev=>{const b=ev.target.closest('[data-category]');if(!b)return;active=categories[Number(b.dataset.category)];draw();});
    content.addEventListener('click',ev=>{const b=ev.target.closest('[data-repo]');if(b)P.repositoryNotice(projects[Number(b.dataset.repo)].private);});draw();
  };
})();
