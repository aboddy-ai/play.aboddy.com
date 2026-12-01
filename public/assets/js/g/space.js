/* AI MADE THIS: Space Nuts. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,D} = H;
 const TAU=Math.PI*2, rnd=(a,b)=>a+Math.random()*(b-a);
 const btn=(t,f,cls)=>{const b=el('button',{cls:'gn-btn'+(cls?' '+cls:''),type:'button',txt:t}); if(f) b.addEventListener('click',f); return b;};
 return {
 space:{t:'Space Nuts', land:1, act:1, m(s){
  const w=SW(s), h=Math.round(Math.min(480,w*.68)); const [c,x]=mkc(s,w,h); const S=Math.max(.6,w/720);
  const K={}; const KM={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'u',w:'u',W:'u',' ':'f'};
  let g=null, raf, lt=performance.now(), best=L.g('space',0);
  const RS=[0,15,28,46];
  const rock=(sz,px,py)=>{ const n=9+(Math.random()*5|0), v=[]; for(let i=0;i<n;i++) v.push(rnd(.72,1.18)); const a=rnd(0,TAU), sp=rnd(.6,1.6)*(4-sz)*.55*(1+g.level*.07);
   return {x:px,y:py,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:RS[sz]*S,sz,v,rot:rnd(0,TAU),vr:rnd(-.03,.03)}; };
  const newShip=()=>{ g.ship={x:w/2,y:h/2,vx:0,vy:0,a:-Math.PI/2,inv:120,cd:0}; };
  const level=()=>{ g.level++; g.A=[]; for(let i=0;i<2+g.level;i++){ let px,py; do{ px=rnd(0,w); py=rnd(0,h); }while(Math.hypot(px-w/2,py-h/2)<150*S); g.A.push(rock(3,px,py)); } g.banner=100; g.bt='LEVEL '+g.level; H.sfx&&H.sfx('level'); };
  const start=()=>{ g={over:false,score:0,lives:3,nl:10000,level:0,A:[],Bs:[],P:[],U:null,UB:[],PU:[],tri:0,shield:0,ut:rnd(15,22)*60,banner:0,bt:''}; newShip(); level(); };
  const boom=(px,py,col,n)=>{ for(let i=0;i<n;i++){ const a=rnd(0,TAU), sp=rnd(.5,3.5); g.P.push({x:px,y:py,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:rnd(25,50),c:col}); } };
  const wrap=o=>{ const m=o.r||0; if(o.x<-m) o.x+=w+2*m; else if(o.x>w+m) o.x-=w+2*m; if(o.y<-m) o.y+=h+2*m; else if(o.y>h+m) o.y-=h+2*m; };
  const hit=()=>{ const sh=g.ship; H.sfx&&H.sfx('explode',1,.6); boom(sh.x,sh.y,'#fff',34); boom(sh.x,sh.y,'#FFB703',20); g.lives--; g.tri=0; g.shield=0;
   if(g.lives<=0){ g.over=true; g.ship=null; H.sfx&&H.sfx('lose'); if(window.GNP&&g.score>=1)GNP.report('space',g.score); if(g.score>best){ best=g.score; L.s('space',best); } } else newShip(); };
  function update(f){
   let sh=g.ship;
   if(sh){ if(K.l) sh.a-=.075*f; if(K.r) sh.a+=.075*f;
    if(K.u){ sh.vx+=Math.cos(sh.a)*.13*f; sh.vy+=Math.sin(sh.a)*.13*f; if(Math.random()<.6) g.P.push({x:sh.x-Math.cos(sh.a)*12*S,y:sh.y-Math.sin(sh.a)*12*S,vx:-Math.cos(sh.a)*2+rnd(-.6,.6),vy:-Math.sin(sh.a)*2+rnd(-.6,.6),l:14,c:'#FFB703'}); }
    const sp=Math.hypot(sh.vx,sh.vy); if(sp>7){ sh.vx*=7/sp; sh.vy*=7/sp; } const fr=Math.pow(.992,f); sh.vx*=fr; sh.vy*=fr; sh.x+=sh.vx*f; sh.y+=sh.vy*f; wrap(sh);
    sh.inv-=f; sh.cd-=f;
    if(K.f&&sh.cd<=0&&g.Bs.length<(g.tri>0?18:6)){ sh.cd=9; H.sfx&&H.sfx('shoot',.5); (g.tri>0?[0,-.18,.18]:[0]).forEach(o=>{ const a=sh.a+o; g.Bs.push({x:sh.x+Math.cos(a)*14*S,y:sh.y+Math.sin(a)*14*S,vx:Math.cos(a)*9+sh.vx,vy:Math.sin(a)*9+sh.vy,l:55}); }); } }
   if(g.tri>0) g.tri-=f; if(g.shield>0) g.shield-=f;
   for(const a of g.A){ a.x+=a.vx*f; a.y+=a.vy*f; a.rot+=a.vr*f; wrap(a); }
   for(const b of g.Bs){ b.x+=b.vx*f; b.y+=b.vy*f; b.l-=f; wrap(b); }
   for(const p of g.P){ p.x+=p.vx*f; p.y+=p.vy*f; p.vx*=.97; p.vy*=.97; p.l-=f; }
   const nA=[];
   for(const a of g.A){ let dead=false;
    for(const b of g.Bs){ if(b.l>0&&Math.hypot(b.x-a.x,b.y-a.y)<a.r){ b.l=0; dead=true; break; } }
    if(!dead&&sh&&sh.inv<=0&&Math.hypot(sh.x-a.x,sh.y-a.y)<a.r+9*S){ if(g.shield>0) dead=true; else { hit(); sh=g.ship; } }
    if(dead){ g.score+=[0,100,50,20][a.sz]; boom(a.x,a.y,'#D9A066',8+a.sz*5); H.sfx&&H.sfx('explode',.2+a.sz*.1,1.5-a.sz*.2);
     if(a.sz>1) nA.push(rock(a.sz-1,a.x,a.y),rock(a.sz-1,a.x,a.y));
     if(Math.random()<.09) g.PU.push({x:a.x,y:a.y,k:Math.random()<.5?'tri':'shield',l:480,vx:rnd(-.5,.5),vy:rnd(-.5,.5)}); }
    else nA.push(a); }
   g.A=nA;
   g.ut-=f;
   if(!g.U&&g.ut<=0&&g.level>=2&&!g.over){ const lf=Math.random()<.5; g.U={x:lf?-30:w+30,y:rnd(h*.15,h*.85),vx:(lf?1:-1)*2.2,t:0,cd:60,r:16*S}; }
   if(g.U){ const u=g.U; u.t+=f; u.x+=u.vx*f; u.y+=Math.sin(u.t*.05)*1.2*f; u.cd-=f;
    if(u.cd<=0&&sh){ u.cd=70; const a=Math.atan2(sh.y-u.y,sh.x-u.x)+rnd(-.3,.3); g.UB.push({x:u.x,y:u.y,vx:Math.cos(a)*4.5,vy:Math.sin(a)*4.5,l:110}); }
    let gone=false;
    for(const b of g.Bs){ if(b.l>0&&Math.hypot(b.x-u.x,b.y-u.y)<u.r*1.3){ b.l=0; g.score+=250; boom(u.x,u.y,'#7CFFCB',34); H.sfx&&H.sfx('explode',.8,1.2); gone=true; break; } }
    if(!gone&&sh&&sh.inv<=0&&Math.hypot(sh.x-u.x,sh.y-u.y)<u.r+9*S){ if(g.shield<=0){ hit(); sh=g.ship; } boom(u.x,u.y,'#7CFFCB',34); gone=true; }
    if(gone||u.x<-60||u.x>w+60){ g.U=null; g.ut=rnd(18,28)*60; } }
   for(const b of g.UB){ b.x+=b.vx*f; b.y+=b.vy*f; b.l-=f; wrap(b); if(sh&&sh.inv<=0&&b.l>0&&Math.hypot(b.x-sh.x,b.y-sh.y)<9*S){ b.l=0; if(g.shield<=0){ hit(); sh=g.ship; } } }
   for(const p of g.PU){ p.x+=p.vx*f; p.y+=p.vy*f; p.l-=f; wrap(p);
    if(sh&&Math.hypot(p.x-sh.x,p.y-sh.y)<22*S){ p.l=0; if(p.k==='tri'){ g.tri=600; g.bt='TRIPLE NUTS!'; H.sfx&&H.sfx('power'); } else { g.shield=480; g.bt='SHIELD UP!'; H.sfx&&H.sfx('power'); } g.banner=70; } }
   g.Bs=g.Bs.filter(b=>b.l>0); g.UB=g.UB.filter(b=>b.l>0); g.P=g.P.filter(p=>p.l>0); g.PU=g.PU.filter(p=>p.l>0);
   if(g.score>=g.nl){ g.lives++; g.nl+=10000; g.bt='EXTRA LIFE!'; g.banner=70; }
   if(g.banner>0) g.banner-=f;
   if(!g.A.length&&!g.over) level();
  }
  const stars=Array.from({length:90},()=>[Math.random()*w,Math.random()*h,Math.random()]);
  const pf=n=>Math.max(8,Math.round(n*S))+'px "Press Start 2P",monospace';
  const title=(a,b,cc)=>{ x.fillStyle='rgba(7,8,31,.6)'; x.fillRect(0,h/2-80*S,w,160*S); x.textAlign='center'; x.textBaseline='middle'; x.fillStyle='#fff'; x.font=pf(30); x.fillText(a,w/2,h/2-38*S); x.fillStyle='#9AD1FF'; x.font=pf(11); x.fillText(b,w/2,h/2+6*S); x.fillStyle='#FFE66D'; x.fillText(cc,w/2,h/2+36*S); };
  const shipPath=()=>{ x.beginPath(); x.moveTo(0,-14); x.lineTo(10,12); x.lineTo(0,7); x.lineTo(-10,12); x.closePath(); };
  function draw(){
   x.fillStyle='#07081f'; x.fillRect(0,0,w,h);
   for(const q of stars){ x.fillStyle='rgba(255,255,255,'+(.2+q[2]*.6)+')'; const z=q[2]>.85?2:1; x.fillRect(q[0],q[1],z,z); }
   if(!g){ title('SPACE NUTS','ARROWS/WASD FLY · SPACE FIRES','PRESS SPACE OR TAP FIRE'); return; }
   for(const a of g.A){ x.save(); x.translate(a.x,a.y); x.rotate(a.rot); x.beginPath(); a.v.forEach((m,i)=>{ const t=i/a.v.length*TAU, px=Math.cos(t)*a.r*m, py=Math.sin(t)*a.r*m; i?x.lineTo(px,py):x.moveTo(px,py); }); x.closePath(); x.fillStyle='#4a321c'; x.fill(); x.strokeStyle='#D9A066'; x.lineWidth=2; x.stroke(); x.restore(); }
   x.fillStyle='#FFE66D'; for(const b of g.Bs){ x.beginPath(); x.arc(b.x,b.y,2.6*S,0,TAU); x.fill(); }
   x.fillStyle='#7CFFCB'; for(const b of g.UB){ x.beginPath(); x.arc(b.x,b.y,3.2*S,0,TAU); x.fill(); }
   for(const p of g.P){ x.globalAlpha=Math.max(0,Math.min(1,p.l/30)); x.fillStyle=p.c; x.fillRect(p.x-1.5,p.y-1.5,3,3); } x.globalAlpha=1;
   for(const p of g.PU){ if(p.l<120&&(p.l/8|0)%2) continue; x.beginPath(); x.arc(p.x,p.y,11*S,0,TAU); x.fillStyle=p.k==='tri'?'#C0702F':'#4CC9F0'; x.fill(); x.strokeStyle='#fff'; x.lineWidth=2; x.stroke(); x.fillStyle='#fff'; x.font='700 '+Math.round(11*S)+'px Roboto,sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(p.k==='tri'?'x3':'S',p.x,p.y+1); }
   if(g.U){ const u=g.U; x.save(); x.translate(u.x,u.y); x.fillStyle='#b8fff0'; x.beginPath(); x.ellipse(0,-u.r*.3,u.r*.6,u.r*.55,0,Math.PI,TAU); x.fill(); x.fillStyle='#2ec4a0'; x.beginPath(); x.ellipse(0,0,u.r*1.4,u.r*.5,0,0,TAU); x.fill(); x.fillStyle='#FFE66D'; for(let i=-1;i<=1;i++){ x.beginPath(); x.arc(i*u.r*.7,0,2.5,0,TAU); x.fill(); } x.restore(); }
   const sh=g.ship;
   if(sh&&!(sh.inv>0&&(sh.inv/6|0)%2)){ x.save(); x.translate(sh.x,sh.y); x.rotate(sh.a+Math.PI/2); x.scale(S,S); shipPath(); x.fillStyle='#1b1b3a'; x.fill(); x.strokeStyle='#fff'; x.lineWidth=2; x.stroke();
    if(K.u){ x.beginPath(); x.moveTo(-5,10); x.lineTo(0,18+Math.random()*8); x.lineTo(5,10); x.strokeStyle='#FFB703'; x.stroke(); } x.restore();
    if(g.shield>0){ x.strokeStyle='rgba(76,201,240,'+(g.shield<90&&(g.shield/6|0)%2?.25:.85)+')'; x.lineWidth=3; x.beginPath(); x.arc(sh.x,sh.y,22*S,0,TAU); x.stroke(); } }
   x.textBaseline='top'; x.textAlign='left'; x.fillStyle='#fff'; x.font=pf(14); x.fillText(String(g.score).padStart(6,'0'),12,12);
   for(let i=0;i<g.lives;i++){ x.save(); x.translate(20+i*20,48*S); x.scale(.6*S,.6*S); shipPath(); x.strokeStyle='#fff'; x.lineWidth=2.5; x.stroke(); x.restore(); }
   x.textAlign='right'; x.font=pf(10); x.fillStyle='#9AD1FF'; x.fillText('LV '+g.level+'  BEST '+best,w-12,14);
   x.fillStyle='#FFE66D'; let yy=32; if(g.tri>0){ x.fillText('TRIPLE '+Math.ceil(g.tri/60)+'s',w-12,yy); yy+=16; } if(g.shield>0) x.fillText('SHIELD '+Math.ceil(g.shield/60)+'s',w-12,yy);
   if(g.banner>0&&!g.over){ x.globalAlpha=Math.min(1,g.banner/30); x.textAlign='center'; x.textBaseline='middle'; x.fillStyle='#fff'; x.font=pf(22); x.fillText(g.bt,w/2,h*.28); x.globalAlpha=1; }
   if(g.over) title('GAME OVER','SCORE '+g.score+(g.score>0&&g.score>=best?'  NEW BEST!':'  BEST '+best),'PRESS SPACE OR TAP FIRE');
  }
  const go=()=>{ if(!g||g.over) start(); };
  const kd=e=>{ const k=KM[e.key]; if(k){ e.preventDefault(); if(k==='f'&&!K.f) go(); K[k]=true; } };
  const ku=e=>{ const k=KM[e.key]; if(k){ e.preventDefault(); K[k]=false; } };
  D.addEventListener('keydown',kd); D.addEventListener('keyup',ku);
  c.addEventListener('pointerdown',go);
  const tc=el('div',{cls:'gn-tc'});
  [['◀','l'],['▶','r'],['▲','u'],['FIRE','f']].forEach(([t,k])=>{ const b=el('button',{type:'button',txt:t,cls:k==='f'?'fire':'','aria-label':t});
   const on=e=>{ e.preventDefault(); if(k==='f') go(); K[k]=true; b.classList.add('hold'); }; const off=()=>{ K[k]=false; b.classList.remove('hold'); };
   b.addEventListener('pointerdown',on); ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,off)); tc.append(b); });
  s.append(tc, el('div',{cls:'gn-sub2',html:'←/→ rotate · ↑ thrust · <b>SPACE</b> fire · grab <b>x3</b> for triple shot and <b>S</b> for a shield · watch out for the robot saucer from level 2'}));
  setTimeout(()=>{ if(D.activeElement&&D.activeElement.blur) D.activeElement.blur(); },0);
  const loop=now=>{ const f=Math.min(3,(now-lt)/16.667); lt=now; if(g) update(f); draw(); raf=requestAnimationFrame(loop); };
  raf=requestAnimationFrame(loop);
  return ()=>{ cancelAnimationFrame(raf); D.removeEventListener('keydown',kd); D.removeEventListener('keyup',ku); };
 }}
 };
}); })(); })();
