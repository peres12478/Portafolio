(() => {
  const P=window.Portfolio,e=P.escape;
  P.renderInterests=()=>{
    const root=document.getElementById('interest-content');
    root.innerHTML=P.data.interests.map((x,i)=>`<article class="interest-card"><div class="interest-icon">${P.icon(x.icon)}</div><h3>${e(x.name)}</h3><p class="small">${e(x.subtitle)}</p><button type="button" class="text-button" data-interest="${i}">¿Por qué me interesa? ${P.icon('arrow-up-right')}</button></article>`).join('');
    root.addEventListener('click',ev=>{const b=ev.target.closest('[data-interest]');if(!b)return;const x=P.data.interests[Number(b.dataset.interest)];P.showInfo({title:x.name,icon:x.icon,html:`<h3>¿Por qué me interesa?</h3><p>${e(x.reason)}</p>`});});
  };
})();
