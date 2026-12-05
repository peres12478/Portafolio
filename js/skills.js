(() => {
  const P=window.Portfolio,e=P.escape;
  const skills = [
    { name: 'Desarrollo web', items: [
      { name:'HTML5', logo:'html5', level:80, description:'Lenguaje de marcado que estructura el contenido de las páginas web.', use:'Organizar textos, enlaces, imágenes, formularios y otros elementos de una página.' },
      { name:'CSS3', logo:'css3', level:80, description:'Lenguaje de hojas de estilo que define la apariencia de los documentos HTML.', use:'Diseño visual, distribuciones, animaciones y adaptación a diferentes pantallas.' },
      { name:'JavaScript', logo:'javascript', level:80, description:'Lenguaje de programación que permite incorporar comportamiento dinámico a las páginas web.', use:'Eventos, interfaces interactivas, validaciones y manipulación del DOM.' },
      
    ]},
    { name:'Lenguajes de programación', items: [
      { name:'Python', logo:'python', level:75, description:'Lenguaje de programación de propósito general con una sintaxis legible.', use:'Automatización, inteligencia artificial, ciencia de datos y visión artificial.' },
      { name:'Java', logo:'java', level:60, description:'Lenguaje de programación multiplataforma con soporte para programación orientada a objetos.', use:'Aplicaciones, servicios y sistemas empresariales.' },
      { name:'C#', logo:'csharp', level:80, description:'Lenguaje de programación de propósito general del ecosistema .NET.', use:'Aplicaciones de escritorio, servicios web y videojuegos.' },
      { name:'C++', logo:'cplusplus', level:60, description:'Lenguaje de programación que permite un control detallado de los recursos del sistema.', use:'Robótica, sistemas embebidos y software de alto rendimiento.' }
    ]},
    { name:'Herramientas y tecnologías', items: [
      { name:'Git y GitHub', logo:'github', level:85, description:'Git es un sistema de control de versiones. GitHub permite alojar repositorios y colaborar.', use:'Gestionar versiones, compartir código y trabajar en equipo.' },
      { name:'Arduino', logo:'arduino', level:70, description:'Plataforma electrónica de desarrollo basada en hardware y software abiertos.', use:'Sensores, robótica, automatización y prototipos.' },
      { name:'OpenCV', logo:'opencv', level:75, description:'Biblioteca de código abierto para procesamiento de imágenes y visión artificial.', use:'Detección, inspección visual y análisis de imágenes.' },
      { name:'VS Code', logo:'vscode', level:90, description:'Editor de código fuente extensible.', use:'Escritura, organización y depuración de código.' }
    ]},
    { name:'Idiomas', items: [
      { name:'Inglés', logo:'english', level:50, languageLevel:'B1 Intermedio', description:'Idioma de gran importancia para la comunicación internacional, la ciencia y la tecnología.', use:'Leer documentación técnica, estudiar y comunicarse.' }
    ]}
  ];
  // Set sampleLevels to false only once all levels have been reviewed.
  const sampleLevels = false;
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
  P.skillLevel=(s)=>{if(s.languageLevel)return s.languageLevel;const p=P.level(s.level);return p<=40?'Bajo':p<=60?'Medio':p<=80?'Alto':'Muy alto';};
  P.renderSkills=()=>{
    const root=document.getElementById('skill-content');
    root.innerHTML=skills.map((g,gi)=>`<div class="skill-group"><h3 class="group-title">${e(g.name)}</h3><div class="skill-grid grid grid-cols-1 min-[321px]:grid-cols-2 min-[761px]:grid-cols-3 min-[1001px]:grid-cols-4 gap-3">${g.items.map((s,i)=>`<article class="skill-card"><div class="skill-head flex items-center gap-2">${P.logo(s.logo,s.name)}<h3>${e(s.name)}</h3></div><p class="skill-level">Nivel: <strong>${e(P.skillLevel(s))}</strong></p><button type="button" class="text-button" data-skill="${gi}:${i}" aria-label="Que es ${e(s.name)}?">${P.icon('info')} ¿Qué es?</button></article>`).join('')}</div></div>`).join('')+(sampleLevels?'<p class="skill-note">Niveles de ejemplo; pendientes de autoevaluación personal.</p>':'<p class="skill-note">Niveles de dominio autoevaluados.</p>');
    root.addEventListener('click',ev=>{const b=ev.target.closest('[data-skill]');if(!b)return;const [g,i]=b.dataset.skill.split(':').map(Number);const s=skills[g].items[i];P.showInfo({title:s.name,logo:s.logo,html:`<h3>¿Qué es?</h3><p>${e(s.description)}</p><h3>¿Para qué se utiliza?</h3><p>${e(s.use)}</p>${s.personalUse?`<h3>Mi experiencia</h3><p>${e(s.personalUse)}</p>`:''}<h3>${s.languageLevel?'Nivel MCER':'Nivel de dominio'}</h3><p>${e(P.skillLevel(s))}</p>${sampleLevels?'<p class="small">Nivel provisional de ejemplo.</p>':''}`});});
    P.wireLogos();
  };
})();
