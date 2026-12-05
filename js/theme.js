(() => {
  const root=document.documentElement;
  const media=window.matchMedia('(prefers-color-scheme: dark)');
  const meta=document.querySelector('meta[name="theme-color"]');
  const select=document.getElementById('theme-select');
  function systemMode(){return media.matches?'dark':'light';}
  function paint(mode){
    const effective=mode==='auto'?systemMode():mode;
    root.dataset.themeChoice=mode;
    root.setAttribute('data-theme',effective);
    if(meta) meta.setAttribute('content', effective==='dark' ? '#0b1220' : '#fafbfc');
    if(select) select.value=mode;
  }
  let choice='auto';
  try{const saved=localStorage.getItem('portfolio-theme');if(['auto','light','dark'].includes(saved))choice=saved;}catch{}
  paint(choice);
  if(select){
    select.addEventListener('change', ()=>{ choice=select.value;try{localStorage.setItem('portfolio-theme',choice);}catch{}paint(choice); });
  }
  const systemChanged = () => { if(choice==='auto') paint('auto'); };
  if(media.addEventListener) media.addEventListener('change', systemChanged);
  else if(media.addListener) media.addListener(systemChanged);
})();
