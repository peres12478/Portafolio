(() => {
  const P=window.Portfolio,e=P.escape;
  P.renderProjects=()=>{
    const filters=document.getElementById('project-filters'),content=document.getElementById('project-content');
    const categories=['Todos',...new Set(P.data.projects.map(p=>p.category))];
    let active='Todos';
    filters.innerHTML=categories.map((c,i)=>`<button type="button" class="filter" aria-pressed="${i===0}" data-category="${i}">${e(c)}</button>`).join('');
    const draw=()=>{
      filters.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(categories[Number(b.dataset.category)]===active)));
      const list=P.data.projects.map((p,i)=>({p,i})).filter(({p})=>active==='Todos'||p.category===active);
      content.innerHTML=list.map(({p,i})=>`<article class="project-card"><span class="small">${e(p.category)}</span><h3>${e(p.name)}</h3><p>${e(p.description)}</p>${P.tags(p.technologies)}${!p.private&&P.validGithub(p.repository)?`<a class="repo-link" href="${e(p.repository)}" target="_blank" rel="noopener noreferrer">Ver repositorio ${P.icon('arrow-up-right')}</a>`:`<button type="button" class="repo-link" data-repo="${i}">Ver repositorio ${P.icon(p.private?'lock':'arrow-up-right')}</button>`}</article>`).join('')||'<p class="empty-state">Todavía no hay proyectos en esta categoría.</p>';
      P.refreshIcons();
    };
    filters.addEventListener('click',ev=>{const b=ev.target.closest('[data-category]');if(!b)return;active=categories[Number(b.dataset.category)];draw();});
    content.addEventListener('click',ev=>{const b=ev.target.closest('[data-repo]');if(b)P.repositoryNotice(P.data.projects[Number(b.dataset.repo)].private);});draw();
  };
})();
