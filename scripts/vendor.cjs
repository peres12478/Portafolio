const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const dest=path.join(root,'vendor');fs.mkdirSync(dest,{recursive:true});
function copyFrom(paths,name){const source=paths.map(p=>path.join(root,'node_modules',p)).find(p=>fs.existsSync(p));if(!source)throw Error('No se encuentra '+name);fs.copyFileSync(source,path.join(dest,name));}
copyFrom(['sweetalert2/dist/sweetalert2.all.min.js'],'sweetalert2.all.min.js');
copyFrom(['lucide/dist/umd/lucide.min.js','lucide/dist/umd/lucide.js'],'lucide.min.js');
fs.writeFileSync(path.join(root,'js/vendor-status.js'),'window.PORTFOLIO_LOCAL_VENDOR = true;\n');
console.log('Librerias locales preparadas. Abre index.html.');
