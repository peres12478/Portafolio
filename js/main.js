(() => {
  const P=window.Portfolio,profile=P.data.profile;
  document.getElementById('profile-name').textContent=profile.name;
  document.title=`${profile.name.replace(/\.$/,'')} | Portafolio`;
  const photo=document.getElementById('profile-photo');
  if(profile.photo)photo.src=profile.photo;
  photo.alt=`Fotografía de ${profile.name}`;
  const github=document.getElementById('github-profile');
  if(P.validGithub(profile.github))github.href=profile.github;else{github.removeAttribute('target');github.addEventListener('click',ev=>{ev.preventDefault();P.repositoryNotice();});}
  const about=document.getElementById('about-content');profile.about.forEach(text=>{const p=document.createElement('p');p.textContent=text;about.append(p);});
  P.initNavigation();P.renderSkills();P.renderProjects();P.renderExperience();P.renderInterests();P.refreshIcons();
})();
