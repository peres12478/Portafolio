(() => {
  const P=window.Portfolio,e=P.escape;
  const interests = [
    { name:'Astronomía', icon:'orbit', subtitle:'Exploración del universo', reason:'La astronomia es simplemente una rama de la Física la cual quiere explicar esos fenomenos que no son visibles a simple vista , y eso es lo que me encanta de la Astronomia que me permire comprender esos objetos , cuerpos inmensos presentes en el universo destacando asi los agujeros negros.' },
    { name:'Matemáticas', icon:'sigma', subtitle:'Razonamiento y lógica', reason:'Las Matemáticas son ese lenguaje complejo y fascinante el cual me permite comprender el universo y como funciona.' },
    { name:'Física', icon:'atom', subtitle:'Comprender la naturaleza', reason:'Si las Matemáticas son el lenguaje , la fisica es la materia ya que para mi Física es la materia que me brinda esas herramientas numericas para poder comprobar el mundo esto por medio de formulas y explicaciones a esos fenomenos fascinantes que no son tan simples como aparentan.' },
    { name:'Aprendizaje continuo', icon:'book-open', subtitle:'Curiosidad intelectual', reason:'Disfruto estudiar, investigar y adquirir conocimientos que me permitan comprender diferentes disciplinas.' }
  ];
  P.renderInterests=()=>{
    const root=document.getElementById('interest-content');
    root.innerHTML=interests.map((x,i)=>`<article class="interest-card"><div class="interest-icon">${P.icon(x.icon)}</div><h3>${e(x.name)}</h3><p class="small">${e(x.subtitle)}</p><button type="button" class="text-button" data-interest="${i}">¿Por qué me interesa? ${P.icon('arrow-up-right')}</button></article>`).join('');
    root.addEventListener('click',ev=>{const b=ev.target.closest('[data-interest]');if(!b)return;const x=interests[Number(b.dataset.interest)];P.showInfo({title:x.name,icon:x.icon,html:`<h3>¿Por qué me interesa?</h3><p>${e(x.reason)}</p>`});});
  };
})();
