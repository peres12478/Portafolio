(() => {
  const P=window.Portfolio,e=P.escape;
  P.renderExperience=()=>{
    const root=document.getElementById('experience-content');
    root.innerHTML=P.data.experience.map((x,i)=>`<article class="experience-item"><div class="company-icon">${x.logo?`<img src="${e(x.logo)}" alt="${e(x.organization)}">`:P.icon('briefcase-business')}</div><div class="experience-body"><div class="experience-top flex justify-between"><div><h3>${e(x.role)}</h3><span class="small">${e(x.organization)}</span></div><span class="small">${e(x.date)}</span></div><p>${e(x.description)}</p>${P.tags(x.technologies)}<button class="text-button" type="button" data-experience="${i}">Ver más ${P.icon('arrow-up-right')}</button></div></article>`).join('');
    root.addEventListener('click',ev=>{const b=ev.target.closest('[data-experience]');if(!b)return;const x=P.data.experience[Number(b.dataset.experience)];P.showInfo({title:x.role,icon:'briefcase-business',html:`<p>${e(x.organization)} · ${e(x.date)}</p><h3>Mi participación</h3><p>${e(x.details)}</p><h3>Conocimientos aplicados</h3>${P.tags(x.technologies)}`});});
  };
})();
