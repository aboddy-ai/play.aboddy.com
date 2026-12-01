/* AI MADE THIS: Element Lab. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,SW,mkc,pos,D} = H;
 const btn=(t,f)=>{ const b=el('button',{cls:'gn-btn',type:'button',txt:t}); b.addEventListener('click',f); return b; };
 return {
 lab:{t:'Element Lab', land:1, act:1, m(s){
  const w=SW(s), px=w>560?4:3, CW=Math.floor(w/px), CH=Math.floor(Math.min(440,w*.64)/px), W=CW*px, Hh=CH*px;
  const [c,x]=mkc(s,W,Hh);
  const off=D.createElement('canvas'); off.width=CW; off.height=CH; const ox=off.getContext('2d'); const img=ox.createImageData(CW,CH), pix=img.data;
  const N=CW*CH, T=new Uint8Array(N), LF=new Uint16Array(N), SH=new Uint8Array(N), CL=new Uint8Array(N); let clock=0;
  const E=0,WL=1,SA=2,WA=3,WO=4,FI=5,SM=6,ST=7,OI=8,LA=9,PL=10,IC=11,GP=12,AC=13,BU=14,AS=15,FA=16;
  const DEN=[0,99,5,3,99,.05,.1,.2,2,4,99,99,5,3.1,99,4.5,99];
  const FL=new Float32Array(17); FL[WO]=.03; FL[PL]=.07; FL[OI]=.45; FL[GP]=1;
  const SOLID=new Uint8Array(17); [WL,WO,PL,IC,FA].forEach(t=>{SOLID[t]=1;});
  const COL=[[20,21,31],[122,122,133],[224,194,122],[58,134,255],[139,90,43],[255,120,0],[80,80,90],[200,210,225],[122,75,28],[255,80,0],[45,198,83],[189,224,254],[60,60,66],[124,255,58],[255,100,0],[150,150,150],[190,190,200]];
  const VAR=[0,14,18,8,30,0,0,0,10,0,16,8,14,10,0,14,6];
  const DISP=new Uint8Array(17); DISP[WA]=5; DISP[OI]=4; DISP[AC]=4; DISP[LA]=2;
  const R=n=>Math.random()*n|0;
  const LIFE=t=>t===FI?14+R(24):t===SM?50+R(70):t===ST?90+R(110):t===BU?110+R(170):0;
  const set=(i,t)=>{ T[i]=t; LF[i]=LIFE(t); SH[i]=R(256); };
  const inb=(a,b)=>a>=0&&b>=0&&a<CW&&b<CH;
  const swap=(i,j)=>{ let t=T[i]; T[i]=T[j]; T[j]=t; t=LF[i]; LF[i]=LF[j]; LF[j]=t; t=SH[i]; SH[i]=SH[j]; SH[j]=t; CL[i]=clock; CL[j]=clock; };
  const tryM=(i,a,b,t)=>{ if(!inb(a,b)) return false; const j=b*CW+a, u=T[j]; if(DEN[u]<DEN[t]&&(u===E||CL[j]!==clock)){ swap(i,j); return true; } return false; };
  const N8=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
  function explode(cx,cy){ const r=6+R(3); for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(dx*dx+dy*dy>r*r) continue; const a=cx+dx,b=cy+dy; if(!inb(a,b)) continue; const j=b*CW+a,u=T[j];
    if(u===WL||u===FA) continue; if(u===GP){ set(j,FI); LF[j]=3+R(4); continue; } if(Math.random()<.75) set(j,FI); else if(u!==WA) set(j,SM); } }
  function ignite(j,u){ if(u===GP) explode(j%CW,j/CW|0); else if(u===WO) set(j,BU); else if(u===OI){ set(j,FI); LF[j]=40+R(50); } else set(j,FI); }
  function fire(a,b,i){ if(LF[i]<=1){ if(Math.random()<.25) set(i,SM); else set(i,E); return; } LF[i]--;
   for(const [dx,dy] of N8){ const a2=a+dx,b2=b+dy; if(!inb(a2,b2)) continue; const j=b2*CW+a2,u=T[j];
    if(u===WA){ set(i,E); if(Math.random()<.4) set(j,ST); return; }
    if(FL[u]&&Math.random()<FL[u]) ignite(j,u); else if(u===IC&&Math.random()<.08) set(j,WA); }
   if(T[i]===FI&&Math.random()<.65){ const dx=R(3)-1; if(inb(a+dx,b-1)){ const j=(b-1)*CW+a+dx; if(T[j]===E) swap(i,j); } } }
  function burn(a,b,i){ if(LF[i]<=1){ if(Math.random()<.4) set(i,AS); else set(i,E); return; } LF[i]--;
   for(const [dx,dy] of N8){ const a2=a+dx,b2=b+dy; if(!inb(a2,b2)) continue; const j=b2*CW+a2,u=T[j];
    if(u===WA){ set(j,ST); if(Math.random()<.5){ T[i]=WO; LF[i]=0; SH[i]=R(50); return; } continue; }
    if(u===E){ if(dy<=0&&Math.random()<.035) set(j,FI); }
    else if(FL[u]&&Math.random()<FL[u]*.5) ignite(j,u); else if(u===IC&&Math.random()<.04) set(j,WA); } }
  function gas(a,b,i,t){ if(LF[i]<=1){ if(t===ST&&Math.random()<.3) set(i,WA); else set(i,E); return; } LF[i]--;
   const a2=a+R(3)-1, b2=Math.random()<.75?b-1:b; if(inb(a2,b2)){ const j=b2*CW+a2; if(T[j]===E) swap(i,j); } }
  function liquid(a,b,i,t){
   if(t===AC&&Math.random()<.25){ const [dx,dy]=N8[R(8)], a2=a+dx, b2=b+dy; if(inb(a2,b2)){ const j=b2*CW+a2,u=T[j];
     if(u!==E&&u!==AC&&u!==FA&&u!==SM&&u!==ST&&u!==FI&&(u!==WL||Math.random()<.03)){ set(j,Math.random()<.3?SM:E); if(Math.random()<.3){ set(i,E); return; } } } }
   if(t===LA){ for(const [dx,dy] of N8){ const a2=a+dx,b2=b+dy; if(!inb(a2,b2)) continue; const j=b2*CW+a2,u=T[j];
     if(u===WA){ set(i,WL); SH[i]=R(90); set(j,ST); return; } if(u===IC) set(j,WA); else if(FL[u]&&Math.random()<FL[u]*2) ignite(j,u); else if(u===E&&dy<0&&Math.random()<.004) set(j,FI); }
    if(clock%3) return; }
   if(tryM(i,a,b+1,t)) return; const d=Math.random()<.5?-1:1;
   if(tryM(i,a+d,b+1,t)||tryM(i,a-d,b+1,t)) return;
   const dist=DISP[t]; for(const dd of [d,-d]){ let bx=-1; for(let k=1;k<=dist;k++){ const a2=a+dd*k; if(!inb(a2,b)) break; if(DEN[T[b*CW+a2]]<DEN[t]) bx=a2; else break; } if(bx>=0){ swap(i,b*CW+bx); return; } } }
  function powder(a,b,i,t){ if(tryM(i,a,b+1,t)) return; const d=Math.random()<.5?-1:1; if(tryM(i,a+d,b+1,t)) return; tryM(i,a-d,b+1,t); }
  function grow(a,b,from,to,p){ const [dx,dy]=N8[R(8)], a2=a+dx, b2=b+dy; if(inb(a2,b2)){ const j=b2*CW+a2; if(T[j]===from&&Math.random()<p) set(j,to); } }
  function step(){ clock=clock%250+1;
   for(let b=CH-1;b>=0;b--){ const ltr=(clock+b)&1, row=b*CW;
    for(let k=0;k<CW;k++){ const a=ltr?k:CW-1-k, i=row+a, t=T[i]; if(t===E||t===WL||t===WO||CL[i]===clock) continue;
     switch(t){ case SA: case AS: case GP: powder(a,b,i,t); break; case WA: case OI: case AC: case LA: liquid(a,b,i,t); break;
      case FI: fire(a,b,i); break; case SM: case ST: gas(a,b,i,t); break; case BU: burn(a,b,i); break;
      case PL: if(Math.random()<.12) grow(a,b,WA,PL,.35); break; case IC: if(Math.random()<.05) grow(a,b,WA,IC,.08); break;
      case FA: if(b+1<CH&&T[i+CW]===E&&Math.random()<.5) set(i+CW,WA); break; } } } }
  let tool=FI, rad=4, down=false, last=null, mp=null, paused=false, flood=0, rain=false, stampT=false, raf;
  function render(){ for(let i=0,o=0;i<N;i++,o+=4){ const t=T[i]; let r,g,b;
    if(t===E){ r=20; g=21; b=31; }
    else if(t===FI){ const k=Math.random(); r=255; g=70+(k*150|0); b=k>.9?90:0; }
    else if(t===BU){ const k=Math.random(); if(k<.55){ r=255; g=60+(k*200|0); b=0; } else { r=110+(SH[i]>>3); g=45; b=12; } }
    else if(t===LA){ const k=(SH[i]+clock*2)&255; r=255; g=50+(k>>2); b=k>230?40:0; }
    else if(t===SM){ const f=Math.min(1,LF[i]/70)*.8; r=20+f*80; g=21+f*80; b=31+f*84; }
    else if(t===ST){ const f=Math.min(1,LF[i]/120)*.85; r=20+f*190; g=21+f*195; b=31+f*200; }
    else { const cc=COL[t], v=(SH[i]-128)/128*VAR[t]+(t===WA?Math.random()*10:0); r=cc[0]+v; g=cc[1]+v; b=cc[2]+v; if(t===GP&&SH[i]>235){ r+=60; g+=60; b+=60; } }
    pix[o]=r; pix[o+1]=g; pix[o+2]=b; pix[o+3]=255; }
   ox.putImageData(img,0,0); x.imageSmoothingEnabled=false; x.drawImage(off,0,0,W,Hh);
   if(mp){ x.strokeStyle='rgba(255,255,255,.55)'; x.lineWidth=1; x.beginPath(); x.arc((mp[0]+.5)*px,(mp[1]+.5)*px,(stampT?10:Math.max(1,rad-.5))*px,0,7); x.stroke(); } }
  function paint(cx,cy){ const r=rad-1; for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(dx*dx+dy*dy>r*r+r) continue; const a=cx+dx,b=cy+dy; if(!inb(a,b)) continue; const j=b*CW+a,u=T[j];
    if(tool<0){ if(u) set(j,E); continue; }
    if(tool===FI){ if(FL[u]){ if(Math.random()<.6) ignite(j,u); } else if(u===E){ if(Math.random()<.3) set(j,FI); } else if(u===IC) set(j,WA); continue; }
    if(SOLID[tool]){ if(u===E||DEN[u]<1) set(j,tool); continue; }
    if(u===E&&Math.random()<.3) set(j,tool); } }
  function line(p0,p1){ let [x0,y0]=p0; const [x1,y1]=p1, dx=Math.abs(x1-x0), dy=Math.abs(y1-y0), sx=x0<x1?1:-1, sy=y0<y1?1:-1; let er=dx-dy, n=0;
   while(n++<500){ paint(x0,y0); if(x0===x1&&y0===y1) break; const e2=2*er; if(e2>-dy){ er-=dy; x0+=sx; } if(e2<dx){ er+=dx; y0+=sy; } } }
  const put=(a,b,t,sh)=>{ if(!inb(a,b)) return; const j=b*CW+a; if(T[j]===WL&&t!==WL) return; set(j,t); if(sh!=null) SH[j]=sh; };
  function stamp(k,cx,cy){
   if(k==='stick'){ for(let d=-16;d<=16;d++) for(let t=-1;t<=1;t++) put(cx+d,cy+t+Math.round(d*.15),WO,60+R(80)); return; }
   if(k==='tree'){ for(let b=0;b<18;b++) for(let d=-1;d<=1;d++) put(cx+d,cy+b,WO,40+R(60)); for(let dy=-9;dy<=9;dy++) for(let dx=-10;dx<=10;dx++) if(dx*dx/1.2+dy*dy<81) put(cx+dx,cy-6+dy,PL); return; }
   const hw=17, wh=18, rh=12, top=cy-15, wt=top+rh, bt=wt+wh;
   for(let r=0;r<rh;r++){ const hf=Math.round((r+1)/rh*(hw+3)); for(let d=-hf;d<=hf;d++) put(cx+d,top+r,WO,R(40)); }
   for(let b=top-3;b<top+7;b++) for(let d=9;d<=12;d++) put(cx+d,b,WL);
   for(let b=wt;b<bt;b++) for(let d=-hw;d<=hw;d++){ const door=d>=-3&&d<=3&&b>=bt-10, win=Math.abs(d)>=7&&Math.abs(d)<=12&&b>=wt+4&&b<=wt+8;
    if(door||win){ if(inb(cx+d,b)) set(b*CW+cx+d,E); continue; } put(cx+d,b,WO,170+R(80)); }
   for(let d=-hw-2;d<=hw+2;d++) for(let b=bt;b<bt+2;b++) put(cx+d,b,WL); }
  function scene(){ T.fill(0); LF.fill(0); flood=0;
   for(let a=0;a<CW;a++){ const hg=6+Math.round(Math.sin(a/9)*1.5); for(let b=CH-hg;b<CH;b++) set(b*CW+a,SA); }
   stamp('house',Math.round(CW*.28),CH-24); stamp('tree',Math.round(CW*.76),CH-25); stamp('stick',Math.round(CW*.52),CH-10); }
  const TOOLS=[['Fire',FI],['Water',WA],['Wood',WO],['Sand',SA],['Oil',OI],['Lava',LA],['Plant',PL],['Ice',IC],['Gunpowder',GP],['Acid',AC],['Stone',WL],['Faucet',FA],['Eraser',-1],['🏠 House','house'],['🌳 Tree','tree'],['🪵 Stick','stick']];
  const bar=el('div',{cls:'gn-el-tools'});
  const TB=TOOLS.map(([n,v])=>{ const sw=typeof v==='number'?(v<0?'#fff':'rgb('+COL[v].join(',')+')'):null;
   const b=el('button',{cls:'gn-el'+(v===tool?' on':''),type:'button'},sw?[el('i',{css:'background:'+sw}),n]:[n]);
   b.addEventListener('click',()=>{ tool=v; stampT=typeof v==='string'; TB.forEach(z=>z.classList.remove('on')); b.classList.add('on'); }); bar.append(b); return b; });
  const rl=el('span',{cls:'gn-sub2',css:'margin:0',txt:'Brush 4'});
  const rng=el('input',{type:'range',min:'1',max:'14',value:'4',cls:'gn-range','aria-label':'Brush size'}); rng.addEventListener('input',()=>{ rad=+rng.value; rl.textContent='Brush '+rad; });
  const bP=btn('⏸ Pause',()=>{ paused=!paused; bP.textContent=paused?'▶ Play':'⏸ Pause'; bP.classList.toggle('on',paused); });
  const bR=btn('🌧 Rain',()=>{ rain=!rain; bR.classList.toggle('on',rain); });
  c.addEventListener('pointerdown',e=>{ const p=pos(c,e), q=[p[0]/px|0,p[1]/px|0]; mp=q; if(stampT){ stamp(tool,q[0],q[1]); return; } down=true; try{ c.setPointerCapture(e.pointerId); }catch(_){} last=q; paint(q[0],q[1]); });
  c.addEventListener('pointermove',e=>{ const p=pos(c,e), q=[p[0]/px|0,p[1]/px|0]; mp=q; if(down&&last){ line(last,q); last=q; } });
  const up=()=>{ down=false; last=null; }; c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up); c.addEventListener('pointerleave',()=>{ if(!down) mp=null; });
  s.append(bar,c,
   el('div',{cls:'gn-row'},[rl,rng,bP,btn('🌊 Flood!',()=>{ flood=260; H.sfx&&H.sfx('whoosh'); }),bR]),
   el('div',{cls:'gn-row',css:'margin-top:8px'},[btn('🔥 Light it all',()=>{ for(let i=0;i<N;i++){ const u=T[i]; if(FL[u]&&Math.random()<.02) ignite(i,u); } }),btn('🕳 Drain',()=>{ for(let i=0;i<N;i++){ const u=T[i]; if(u===WA||u===OI||u===AC||u===ST) set(i,E); } }),btn('Reset scene',scene),btn('Clear',()=>{ T.fill(0); LF.fill(0); flood=0; })]),
   el('div',{cls:'gn-sub2',html:'Try it: with <b>Fire</b> selected, touch the house. Draw a stick with <b>Wood</b> and burn it. Stamp a house and hit <b>🌊 Flood!</b> Water puts out fire · lava + water = stone · oil floats and burns · acid eats everything · plants drink water · gunpowder goes boom.'}));
  const loop=()=>{ if(!paused){
    if(flood>0){ flood--; for(let a=0;a<CW;a++) for(let b=0;b<2;b++){ const j=b*CW+a; if(T[j]===E&&Math.random()<.5) set(j,WA); } }
    if(rain){ for(let k=0;k<Math.max(1,CW/45|0);k++){ const j=R(CW); if(T[j]===E) set(j,WA); } }
    if(down&&mp&&!stampT&&tool>=0&&!SOLID[tool]) paint(mp[0],mp[1]);
    step(); }
   render(); raf=requestAnimationFrame(loop); };
  scene(); raf=requestAnimationFrame(loop);
  return ()=>cancelAnimationFrame(raf);
 }}
 };
}); })(); })();
