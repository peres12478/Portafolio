(() => {
  const trigger=document.getElementById('blackhole-trigger');
  const overlay=document.getElementById('blackhole-effect');
  const canvas=document.getElementById('blackhole-canvas');
  const close=document.getElementById('blackhole-close');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const tau=Math.PI*2;
  let running=false,raf=0,start=0,w=0,h=0,ox=0,oy=0,targets=[],blocked=[],particles=[],reduce=false;
  let previousFocus=null;
  let randomSeed=21783;
  const rand=()=>{randomSeed=(Math.imul(1664525,randomSeed)+1013904223)>>>0;return randomSeed/4294967296;};
  function fit(){
    w=window.innerWidth;h=window.innerHeight;
    const dpr=Math.min(window.devicePixelRatio||1,1.7);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function collect(){
    const selector='.site-header,.site-footer,.hero,.about-copy,.about-visual,.page-section:not(#sobre-mi)>.eyebrow,.page-section:not(#sobre-mi)>h2,.group-title,.skill-card,.filters,.project-card,.experience-item,.interest-card';
    return [...document.querySelectorAll(selector)].map(el=>({el,rect:el.getBoundingClientRect(),style:el.getAttribute('style')})).filter(({rect:r})=>r.width&&r.height&&r.bottom>0&&r.top<h);
  }
  function ring(x,y,r,tilt,angle,alpha){
    if(r<.5||alpha<.001)return;
    ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.globalAlpha=alpha;
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<9;i++){
      const z=i/8,rr=r*(1.1+z*.56);
      ctx.beginPath();ctx.ellipse(0,0,rr*1.75,rr*.45,0,0,tau);
      ctx.strokeStyle=`rgba(255,${Math.round(110+z*85)},${Math.round(25+z*70)},${.18*(1-z)+.025})`;
      ctx.lineWidth=Math.max(1,r*.14*(1-z)+.7);ctx.stroke();
    }
    for(let i=0;i<105;i++){
      const z=i/104,a=i*2.399963+angle*(.9+z*.2),rr=r*(1.1+(i%17)/17*.55);
      ctx.beginPath();ctx.ellipse(0,0,rr*1.75,rr*.45,0,a,a+.15+(i%7)*.07);
      ctx.strokeStyle=`rgba(255,${115+i%115},${35+i%105},${.05+(i%8)*.035})`;
      ctx.lineWidth=Math.max(.65,r*(.008+(i%6)*.002));ctx.stroke();
    }
    ctx.restore();
  }
  function drawHole(x,y,r,angle,opacity){
    if(r<.5||opacity<.001)return;
    const g=ctx.createRadialGradient(x,y,r*.8,x,y,r*2.8);
    g.addColorStop(0,'rgba(255,146,37,.42)');g.addColorStop(.25,'rgba(240,91,20,.13)');g.addColorStop(1,'rgba(247,91,15,0)');
    ctx.globalAlpha=opacity;ctx.fillStyle=g;ctx.fillRect(x-r*2.8,y-r*2.8,r*5.6,r*5.6);
    ring(x,y,r,-.24,angle,opacity);
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=opacity;
    ctx.beginPath();ctx.arc(0,0,r*1.04,0,tau);ctx.fillStyle='#000106';ctx.fill();
    ctx.globalCompositeOperation='lighter';
    for(let j=0;j<5;j++){
      ctx.beginPath();ctx.arc(0,0,r*(1.04+j*.022),0,tau);
      ctx.lineWidth=Math.max(.6,r*(.048-j*.007));
      ctx.strokeStyle=`rgba(255,${195-j*17},${105-j*13},${.46-j*.078})`;ctx.stroke();
    }
    ctx.beginPath();ctx.arc(0,0,r*1.055,-2.92,-.12);ctx.strokeStyle='rgba(255,235,184,.85)';ctx.lineWidth=Math.max(.8,r*.024);ctx.stroke();
    ctx.restore();
    ctx.save();ctx.translate(x,y);ctx.rotate(-.24);ctx.globalAlpha=opacity;ctx.globalCompositeOperation='lighter';
    for(let i=0;i<13;i++){
      const z=i/12,rr=r*(1.14+z*.45);
      ctx.beginPath();ctx.ellipse(0,0,rr*1.75,rr*.45,0,.035,Math.PI-.035);
      ctx.strokeStyle=`rgba(255,${Math.round(192-z*69)},${Math.round(105-z*70)},${.32*(1-z)+.018})`;
      ctx.lineWidth=Math.max(.7,r*.032*(1-z)+.5);ctx.stroke();
    }
    ctx.restore();ctx.globalAlpha=1;
  }
  function animate(now){
    if(!running)return;
    const ms=now-start;
    const duration=reduce?900:5350;
    if(ms>=duration){finish();return;}
    const t=ms/duration;
    const travel=smooth((t-.04)/.52);
    const x=mix(ox,w*.5,travel),y=mix(oy,h*.48,travel);
    const reach=Math.hypot(w,h)*.77;
    const base=Math.min(w,h)*.115;
    const expand=smooth((t-.49)/.35);
    const r=mix(2,base,smooth(t/.31))+reach*expand;
    const fade=1-smooth((t-.87)/.13);
    ctx.clearRect(0,0,w,h);
    overlay.style.opacity=String(fade);
    if(reduce){
      ctx.fillStyle=`rgba(0,0,4,${smooth(t/.35)})`;ctx.fillRect(0,0,w,h);
      raf=requestAnimationFrame(animate);return;
    }
    for(const {el,rect} of targets){
      const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
      const dist=Math.hypot(cx-ox,cy-oy)/Math.hypot(w,h);
      const v=smooth((t-.11-dist*.09)/(.61-dist*.06));
      const angle=v*1.15;
      const dx=cx-x,dy=cy-y;
      const nx=x+(dx*Math.cos(angle)-dy*Math.sin(angle))*(1-v),ny=y+(dx*Math.sin(angle)+dy*Math.cos(angle))*(1-v);
      el.style.animation="none";
      el.style.transform=`translate(${nx-cx}px,${ny-cy}px) rotate(${v*(cx<x?-22:22)}deg) scale(${Math.max(.025,1-v*.975)})`;
      el.style.opacity=String(1-smooth((v-.45)/.55));
    }
    const veil=smooth((t-.03)/.65)*.98;
    ctx.fillStyle=`rgba(2,3,9,${veil})`;ctx.fillRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    for(const p of particles){
      const q=smooth((t-p.delay)/.68);
      if(t<p.delay||q>.998)continue;
      const rr=Math.max(r*.92,mix(p.radius,0,q));
      const a=p.angle+q*5.1;
      const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;
      const a2=a-.045-q*.12,rr2=rr+(3+q*24)*p.speed;
      ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x+Math.cos(a2)*rr2,y+Math.sin(a2)*rr2);
      ctx.strokeStyle=`rgba(${p.color},${Math.sin(Math.PI*clamp((t-p.delay)/.14))*0.12+(1-q)*.43})`;
      ctx.lineWidth=p.size;ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';
    drawHole(x,y,r,t*11,1-smooth((t-.75)/.09));
    const black=smooth((t-.69)/.13);
    ctx.fillStyle=`rgba(0,0,0,${black})`;ctx.fillRect(0,0,w,h);
    if(t>.84)restorePage();
    raf=requestAnimationFrame(animate);
  }
  function restorePage(){
    for(const item of targets){
      if(item.style===null)item.el.removeAttribute('style');else item.el.setAttribute('style',item.style);
    }
    targets=[];
  }
  function finish(){
    if(!running)return;
    running=false;cancelAnimationFrame(raf);restorePage();
    for(const {el,inert} of blocked)el.inert=inert;
    blocked=[];overlay.hidden=true;overlay.style.opacity='';
    document.documentElement.classList.remove('blackhole-active');
    if(previousFocus&&previousFocus.isConnected)previousFocus.focus({preventScroll:true});
  }
  function begin(){
    if(running)return;
    running=true;previousFocus=trigger;reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    fit();const r=trigger.getBoundingClientRect();
    ox=clamp(r.left+r.width/2,0,w);oy=clamp(r.top+r.height/2,0,h);
    targets=reduce?[]:collect();randomSeed=21783;
    particles=Array.from({length:w<600?190:330},()=>({radius:Math.hypot(w,h)*(.08+rand()*.68),angle:rand()*tau,delay:rand()*.15,speed:.3+rand(),size:.5+rand()*1.4,color:rand()<.7?'255,169,83':'159,192,255'}));
    document.documentElement.classList.add('blackhole-active');
    blocked=[...document.querySelectorAll('body > header,body > main,body > footer')].map(el=>({el,inert:el.inert}));
    for(const {el} of blocked)el.inert=true;
    overlay.hidden=false;close.focus({preventScroll:true});
    start=performance.now();raf=requestAnimationFrame(animate);
  }
  trigger.addEventListener('click',begin);
  close.addEventListener('click',finish);
  document.addEventListener('keydown',event=>{if(running&&event.key==='Escape'){event.preventDefault();finish();}if(running&&event.key==='Tab'){event.preventDefault();close.focus();}});
  window.addEventListener('resize',()=>{if(running)finish();});
})();
