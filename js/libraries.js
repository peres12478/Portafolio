/* Libraries are loaded asynchronously: local UI stays usable while loading or offline. */
(() => {
  const script = (src, onload) => { const s=document.createElement('script'); s.src=src; s.async=true; if(onload)s.onload=onload; document.head.append(s); };
  const local=window.PORTFOLIO_LOCAL_VENDOR;
  if(local){const css=document.createElement('link');css.rel='stylesheet';css.href='vendor/tailwind.min.css';document.head.prepend(css);}
  else if(navigator.onLine){script('https://cdn.tailwindcss.com/3.4.17',()=>{if(window.tailwind)window.tailwind.config={corePlugins:{preflight:false}};});}
  const refresh=()=>window.Portfolio?.refreshIcons?.();
  if(local || navigator.onLine){
    script(local?'vendor/sweetalert2.all.min.js':'https://cdn.jsdelivr.net/npm/sweetalert2@11.14.5/dist/sweetalert2.all.min.js');
    script(local?'vendor/lucide.min.js':'https://cdn.jsdelivr.net/npm/lucide@0.468.0/dist/umd/lucide.min.js',refresh);
  }
})();
