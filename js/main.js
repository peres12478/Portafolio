(() => {
  const P=window.Portfolio;
  const profile = {
    name: 'Miguel Ángel Pérez García',
    photo: 'assets/images/perfil.jpeg', 
    github: 'https://github.com/peres12478?tab=repositories', 
    email: 'gsara7461@gmail.com',
    about: [
      'Tengo 17 años , nací el 19 de abril de 2009 desde pequeño me ha encantado el área de las ciencias exactas por lo que siempre me he encaminado por este camino.',
      'Quiero ser un gran ingeniero en sistemas , quiero graduarme de la UCO y actualmete estoy buscando una beca para poder estudiar allí , yo no solo quiero quedarme como ingeniero si no que tambien quiero ampliar mis conocimientos hasta las espcialidades de inteligencia artificial y ciberseguridad ampliando en gran medida mis conocimientos'
    ]
  };
  document.getElementById('profile-name').textContent=profile.name;
  document.title=`${profile.name.replace(/\.$/,'')} | Portafolio`;
  const photo=document.getElementById('profile-photo');
  if(profile.photo)photo.src=profile.photo;
  photo.alt=`Fotografía de ${profile.name}`;
  for(const github of [document.getElementById('github-profile'),document.getElementById('github-footer')]){
    if(P.validGithub(profile.github))github.href=profile.github;else{github.removeAttribute('target');github.addEventListener('click',ev=>{ev.preventDefault();P.repositoryNotice();});}
  }
  document.getElementById('email-footer').href=`mailto:${profile.email}`;
  const about=document.getElementById('about-content');profile.about.forEach(text=>{const p=document.createElement('p');p.textContent=text;about.append(p);});
  P.initNavigation();P.renderSkills();P.renderProjects();P.renderExperience();P.renderInterests();P.refreshIcons();
})();
