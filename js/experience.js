(() => {
  const P=window.Portfolio,e=P.escape;
  const experience = [
    { role:'Programador', organization:'Nutreo', date:'Fecha de inicio : 12/03/2026', logo:'assets/images/Nutreo.jpg', description:'Para esta empresa se creo el repositorio V.I.T.A.', details:'Miguel Ángel es el programador del equipo desarollando la herramienta para el control de la calidad de fechas de vencimiento , Miguel Ángel mas puntualmente entreno el modelo Yolo , programo el sistema .', technologies:['Python','Trabajo en equipo', 'Yolo' , 'OpenCv' , 'Pytorch' , 'Gestion empresarial'] },
    { role:'Programador', organization:'Spixers', date:'Fecha de ingreso : 04/03/2024', logo:'', description:'Aqui se recopilan multiples proyectos tanto de electronica , diseño , programacion ya que esta es una entidad educativa la cual se enfoca en el desarollo hablidades con la robotica.', details:'A la hora de tomar un cargo dentro del equipo yo elijó el rol de programador o Ingeniero de sistemas ya que me encargo de lo que es la creacion y desarollo del software que se va utilizar en el reto asignado.', technologies:['VsCode','Trabajo en Equipo' , 'Oneshape' , 'Microcontroladores (Arduino , Esp32)'] }
  ];
  P.renderExperience=()=>{
    const root=document.getElementById('experience-content');
    root.innerHTML=experience.map((x,i)=>`<article class="experience-item"><div class="company-icon">${x.logo?`<img src="${e(x.logo)}" alt="${e(x.organization)}">`:P.icon('briefcase-business')}</div><div class="experience-body"><div class="experience-top flex justify-between"><div><h3>${e(x.role)}</h3><span class="small">${e(x.organization)}</span></div><span class="small">${e(x.date)}</span></div><p>${e(x.description)}</p>${P.tags(x.technologies)}<button class="text-button" type="button" data-experience="${i}">Ver más ${P.icon('arrow-up-right')}</button></div></article>`).join('');
    root.addEventListener('click',ev=>{const b=ev.target.closest('[data-experience]');if(!b)return;const x=experience[Number(b.dataset.experience)];P.showInfo({title:x.role,icon:'briefcase-business',html:`<p>${e(x.organization)} · ${e(x.date)}</p><h3>Mi participación</h3><p>${e(x.details)}</p><h3>Conocimientos aplicados</h3>${P.tags(x.technologies)}`});});
  };
})();
