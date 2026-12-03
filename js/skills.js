(() => {
  const P=window.Portfolio,e=P.escape;
  const ids=new Set(['html5','css3','javascript','tailwindcss','python','java','csharp','cplusplus','github','arduino','opencv','vscode','english']);
  // Devicon artwork when connected; original local icon illustrations otherwise.
  P.logo=(id,name)=>{const key=ids.has(id)?id:'english';return `<img class="tech-logo" src="assets/icons/${key}.svg" data-tech="${key}" alt="${e(name)}" width="31" height="31">`;};
  P.wireLogos=()=>{
    if(!navigator.onLine)return;
    document.querySelectorAll('img[data-tech]:not([data-checked])').forEach(img=>{
      img.dataset.checked='1';const k=img.dataset.tech;if(k==='english')return;
      const remote=new Image();remote.onload=()=>{img.src=remote.src;};
      remote.src=`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${k}/${k}-original.svg`;
    });
  };
  P.level=(value)=>Math.min(100,Math.max(0,Number(value)||0));
  P.bar=(value,label='Nivel de dominio')=>{const p=P.level(value);return `<div class="track" role="progressbar" aria-label="${e(label)}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><div class="track-fill" style="--level:${p}%"></div></div>`;};
  P.renderSkills=()=>{
    const root=document.getElementById('skill-content');
    root.innerHTML=P.data.skills.map((g,gi)=>`<div class="skill-group"><h3 class="group-title">${e(g.name)}</h3><div class="skill-grid grid grid-cols-1 min-[321px]:grid-cols-2 min-[761px]:grid-cols-3 min-[1001px]:grid-cols-4 gap-3">${g.items.map((s,i)=>`<article class="skill-card"><div class="skill-head flex items-center gap-2">${P.logo(s.logo,s.name)}<h3>${e(s.name)}</h3><span class="skill-level">${P.level(s.level)}%</span></div>${P.bar(s.level,s.name)}${s.languageLevel?`<p class="small">Nivel MCER: ${e(s.languageLevel)}</p>`:''}<button type="button" class="text-button" data-skill="${gi}:${i}" aria-label="Que es ${e(s.name)}?">${P.icon('info')} ¿Qué es?</button></article>`).join('')}</div></div>`).join('')+(P.data.sampleLevels?'<p class="skill-note">Niveles de ejemplo; pendientes de autoevaluación personal.</p>':'<p class="skill-note">Niveles de dominio autoevaluados.</p>');
    root.addEventListener('click',ev=>{const b=ev.target.closest('[data-skill]');if(!b)return;const [g,i]=b.dataset.skill.split(':').map(Number);const s=P.data.skills[g].items[i];P.showInfo({title:s.name,logo:s.logo,html:`<h3>¿Qué es?</h3><p>${e(s.description)}</p><h3>¿Para qué se utiliza?</h3><p>${e(s.use)}</p>${s.personalUse?`<h3>Mi experiencia</h3><p>${e(s.personalUse)}</p>`:''}<h3>Nivel de dominio: ${P.level(s.level)}%</h3>${P.bar(s.level,s.name)}${s.languageLevel?`<p>Nivel MCER: ${e(s.languageLevel)}</p>`:''}${P.data.sampleLevels?'<p class="small">Porcentaje provisional de ejemplo.</p>':''}`});});
    if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('animate');observer.unobserve(entry.target);}}),{threshold:.2});root.querySelectorAll('.track-fill').forEach(el=>observer.observe(el));}
    P.wireLogos();
  };
})();
