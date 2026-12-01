/* AI MADE THIS: Gravity Garden. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,D} = H;
 const TAU=Math.PI*2, R=n=>Math.random()*n|0;
 const btn=(t,f,cls)=>{ const b=el('button',{cls:'gn-btn'+(cls?' '+cls:''),type:'button',txt:t}); if(f) b.addEventListener('click',f); return b; };
 const rep=(g,v)=>{ try{ if(window.GNP) GNP.report(g,v); }catch(e){} };
 const emoCache=x=>{ const EC={}; return (e,px,py,sz)=>{ sz=Math.max(8,Math.round(sz)); const k=e+sz; let o=EC[k];
   if(!o){ o=D.createElement('canvas'); const r=2; o.width=o.height=Math.ceil(sz*r*1.3); const ox=o.getContext('2d'); ox.font=(sz*r)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; ox.textAlign='center'; ox.textBaseline='middle'; ox.fillText(e,o.width/2,o.height/2+sz*r*.08); EC[k]=o; }
   const d=sz*1.3; x.drawImage(o,px-d/2,py-d/2,d,d); }; };
 return {
 gravity:{t:'Gravity Garden', land:1, act:1, m(s){
  const w=SW(s), h=Math.round(Math.min(460,w*.68)); const [c,x]=mkc(s,w,h); const SCALE=Math.min(w,h)/460;
  const KIND={moon:{m:3,c:['#cfd8dc','#b0bec5','#e0e0e0']},planet:{m:25,c:['#4cc9f0','#80ed99','#ffb703','#f72585','#b388ff','#ff6b6b']},star:{m:3000,c:['#ffd60a','#ff9e00']},hole:{m:12000,c:['#000']}};
  let B=[], kind='planet', trails=true, auto=true, paused=false, drag=null, hov=null, raf, merges=0, frame=0;
  const stars=Array.from({length:120},()=>[Math.random()*w,Math.random()*h,Math.random()]);
  const rad=b=>b.hole?8+Math.cbrt(b.m)*.15:1.5+Math.cbrt(b.m)*1.25;
  function add(k,px,py,vx,vy,mm){ const K=KIND[k]; B.push({x:px,y:py,vx,vy,m:mm||K.m*(k==='planet'?(.6+Math.random()*.8):1),c:K.c[R(K.c.length)],tr:[],hole:k==='hole',star:k==='star'}); }
  function dominant(px,py){ let best=null, bs=0; for(const b of B){ const f=b.m/Math.max(1,(b.x-px)**2+(b.y-py)**2); if(f>bs){ bs=f; best=b; } } return best; }
  function orbitV(px,py){ const b=dominant(px,py); if(!b) return [0,0]; const dx=px-b.x, dy=py-b.y, r=Math.hypot(dx,dy)||1; const v=Math.sqrt(b.m*r*r/Math.pow(r*r+25,1.5)); return [b.vx-dy/r*v, b.vy+dx/r*v]; }
  function accel(px,py,skip){ let ax=0, ay=0; for(const b of B){ if(b===skip) continue; const dx=b.x-px, dy=b.y-py, d2=dx*dx+dy*dy+25, inv=b.m/(d2*Math.sqrt(d2)); ax+=dx*inv; ay+=dy*inv; } return [ax,ay]; }
  function step(dt){ const n=B.length; for(const b of B){ b.ax=0; b.ay=0; }
   for(let i=0;i<n;i++) for(let j=i+1;j<n;j++){ const a=B[i], b=B[j], dx=b.x-a.x, dy=b.y-a.y, d2=dx*dx+dy*dy+25, inv=1/(d2*Math.sqrt(d2)); a.ax+=dx*inv*b.m; a.ay+=dy*inv*b.m; b.ax-=dx*inv*a.m; b.ay-=dy*inv*a.m; }
   for(const b of B){ b.vx+=b.ax*dt; b.vy+=b.ay*dt; b.x+=b.vx*dt; b.y+=b.vy*dt; } }
  const sparks=[];
  function mergeAll(){ for(let k=0;k<6;k++){ let hit=null; outer: for(let i=0;i<B.length;i++) for(let j=i+1;j<B.length;j++){ const a=B[i], b=B[j], rr=(rad(a)+rad(b))*.85; if((a.x-b.x)**2+(a.y-b.y)**2<rr*rr){ hit=[a,b]; break outer; } }
    if(!hit) return; const [a,b]=hit, big=a.m>=b.m?a:b, sm=big===a?b:a, M=a.m+b.m;
    big.vx=(a.vx*a.m+b.vx*b.m)/M; big.vy=(a.vy*a.m+b.vy*b.m)/M; big.x=(a.x*a.m+b.x*b.m)/M; big.y=(a.y*a.m+b.y*b.m)/M; big.m=M; big.hole=a.hole||b.hole; big.star=big.star||sm.star&&!big.hole;
    for(let q=0;q<14;q++){ const an=Math.random()*TAU, sp=.5+Math.random()*2.5; sparks.push({x:sm.x,y:sm.y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,l:30,c:sm.c}); }
    B.splice(B.indexOf(sm),1); merges++; H.sfx&&H.sfx('pop',.5,.6); } }
  function preview(px,py,vx,vy){ let X=px, Y=py, VX=vx, VY=vy; x.fillStyle='rgba(255,255,255,.55)';
   for(let i=0;i<500;i++){ const [ax,ay]=accel(X,Y); VX+=ax; VY+=ay; X+=VX; Y+=VY; if(i%4===0) x.fillRect(X-1,Y-1,2,2); if(X<-w||X>2*w||Y<-h||Y>2*h) break; if(B.some(b=>(b.x-X)**2+(b.y-Y)**2<rad(b)**2)) break; } }
  function preset(k){ H.sfx&&H.sfx('whoosh',.6); B=[]; merges=0; const cx=w/2, cy=h/2;
   if(k==='solar'){ add('star',cx,cy,0,0); [62,95,132,172,212].forEach((r,i)=>{ r*=SCALE; const an=Math.random()*TAU; const px=cx+Math.cos(an)*r, py=cy+Math.sin(an)*r; const [vx,vy]=orbitV(px,py); add(i===2?'planet':'planet',px,py,vx,vy,i===3?60:undefined); }); const p=B[3]; const [vx,vy]=orbitV(p.x+12,p.y); add('moon',p.x+12,p.y,vx,vy); }
   else if(k==='binary'){ const r=62*SCALE, v=Math.sqrt(1500/(4*r)); add('star',cx-r,cy,0,-v,1500); add('star',cx+r,cy,0,v,1500); for(let i=0;i<4;i++){ const rr=(170+i*28)*SCALE, an=i*1.7; const px=cx+Math.cos(an)*rr, py=cy+Math.sin(an)*rr, vv=Math.sqrt(3000/rr); add('planet',px,py,-Math.sin(an)*vv,Math.cos(an)*vv); } }
   else if(k==='chaos'){ for(let i=0;i<3;i++) add('star',cx+(Math.random()-.5)*w*.5,cy+(Math.random()-.5)*h*.5,(Math.random()-.5)*1.5,(Math.random()-.5)*1.5,800+Math.random()*1200); for(let i=0;i<8;i++){ const px=Math.random()*w, py=Math.random()*h; add('planet',px,py,(Math.random()-.5)*3,(Math.random()-.5)*3); } }
   else if(k==='hole'){ add('hole',cx,cy,0,0); for(let i=0;i<40;i++){ const rr=(70+Math.random()*150)*SCALE, an=Math.random()*TAU; const px=cx+Math.cos(an)*rr, py=cy+Math.sin(an)*rr; const [vx,vy]=orbitV(px,py); add(Math.random()<.2?'planet':'moon',px,py,vx*(.9+Math.random()*.15),vy*(.9+Math.random()*.15)); } } }
  function draw(){ frame++;
   if(!paused){ for(let k=0;k<4;k++) step(.25); mergeAll(); B=B.filter(b=>b.x>-w*2&&b.x<w*3&&b.y>-h*2&&b.y<h*3); if(frame%2===0) for(const b of B){ b.tr.push(b.x,b.y); if(b.tr.length>160) b.tr.splice(0,2); } }
   x.fillStyle='#05060f'; x.fillRect(0,0,w,h); for(const q of stars){ x.fillStyle='rgba(255,255,255,'+(.15+q[2]*.5)+')'; x.fillRect(q[0],q[1],q[2]>.85?2:1,q[2]>.85?2:1); }
   if(trails) for(const b of B){ const t=b.tr; if(t.length<4) continue; x.strokeStyle=b.hole?'rgba(255,140,0,.25)':b.c+'66'; x.lineWidth=1.5; x.beginPath(); x.moveTo(t[0],t[1]); for(let i=2;i<t.length;i+=2) x.lineTo(t[i],t[i+1]); x.stroke(); }
   for(const b of B){ const r=rad(b);
    if(b.hole){ x.fillStyle='#000'; x.beginPath(); x.arc(b.x,b.y,r,0,TAU); x.fill(); x.strokeStyle='rgba(255,150,40,.9)'; x.lineWidth=3; x.beginPath(); x.ellipse(b.x,b.y,r*2.2,r*.7,frame*.01,0,TAU); x.stroke(); continue; }
    if(b.m>=500){ const g=x.createRadialGradient(b.x,b.y,r*.3,b.x,b.y,r*2.6); g.addColorStop(0,b.c); g.addColorStop(.4,b.c+'88'); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.beginPath(); x.arc(b.x,b.y,r*2.6,0,TAU); x.fill(); }
    x.fillStyle=b.c; x.beginPath(); x.arc(b.x,b.y,r,0,TAU); x.fill(); }
   for(const p of sparks){ p.x+=p.vx; p.y+=p.vy; p.l--; x.globalAlpha=Math.max(0,p.l/30); x.fillStyle=p.c; x.fillRect(p.x-1,p.y-1,2.5,2.5); } x.globalAlpha=1; for(let i=sparks.length-1;i>=0;i--) if(sparks[i].l<=0) sparks.splice(i,1);
   if(drag){ const dx=drag.x1-drag.x0, dy=drag.y1-drag.y0; x.strokeStyle='#fff'; x.lineWidth=2; x.beginPath(); x.moveTo(drag.x0,drag.y0); x.lineTo(drag.x1,drag.y1); x.stroke();
    const v=Math.hypot(dx,dy)<6&&auto?orbitV(drag.x0,drag.y0):[dx*.04,dy*.04]; preview(drag.x0,drag.y0,v[0],v[1]); x.strokeStyle='rgba(255,255,255,.8)'; x.beginPath(); x.arc(drag.x0,drag.y0,6,0,TAU); x.stroke(); }
   else if(hov&&auto&&B.length&&kind!=='star'&&kind!=='hole'){ const v=orbitV(hov[0],hov[1]); preview(hov[0],hov[1],v[0],v[1]); }
   info.textContent=B.length+' bodies · '+merges+' collisions'+(paused?' · paused':'');
   raf=requestAnimationFrame(draw); }
  c.addEventListener('pointerdown',e=>{ const p=pos(c,e); drag={x0:p[0],y0:p[1],x1:p[0],y1:p[1]}; try{ c.setPointerCapture(e.pointerId); }catch(_){} });
  c.addEventListener('pointermove',e=>{ const p=pos(c,e); hov=p; if(drag){ drag.x1=p[0]; drag.y1=p[1]; } });
  c.addEventListener('pointerleave',()=>{ hov=null; });
  const up=()=>{ if(!drag) return; const dx=drag.x1-drag.x0, dy=drag.y1-drag.y0; let v;
   if(kind==='star'||kind==='hole') v=Math.hypot(dx,dy)<6?[0,0]:[dx*.02,dy*.02]; else v=Math.hypot(dx,dy)<6&&auto?orbitV(drag.x0,drag.y0):[dx*.04,dy*.04];
   add(kind,drag.x0,drag.y0,v[0],v[1]); drag=null; };
  c.addEventListener('pointerup',()=>{ H.sfx&&H.sfx('drop',.4); });
  c.addEventListener('pointerup',up); c.addEventListener('pointercancel',()=>{ drag=null; });
  const info=el('div',{cls:'gn-sub2'});
  const kinds=el('div',{cls:'gn-el-tools'}); const KB=[['🌑 Moon','moon'],['🌍 Planet','planet'],['☀️ Star','star'],['🕳️ Black hole','hole']].map(([t,k])=>{ const b=el('button',{cls:'gn-el'+(k===kind?' on':''),type:'button',txt:t}); b.addEventListener('click',()=>{ kind=k; KB.forEach(z=>z.classList.remove('on')); b.classList.add('on'); }); kinds.append(b); return b; });
  const tA=btn('🎯 Auto-orbit: on',function(){ auto=!auto; this.textContent='🎯 Auto-orbit: '+(auto?'on':'off'); this.classList.toggle('on',auto); }); tA.classList.add('on');
  const tT=btn('✨ Trails: on',function(){ trails=!trails; this.textContent='✨ Trails: '+(trails?'on':'off'); this.classList.toggle('on',trails); }); tT.classList.add('on');
  const tP=btn('⏸ Pause',function(){ paused=!paused; this.textContent=paused?'▶ Play':'⏸ Pause'; });
  s.append(kinds,c,info,el('div',{cls:'gn-row'},[tA,tT,tP,btn('Clear',()=>{ B=[]; merges=0; })]),
   el('div',{cls:'gn-row',css:'margin-top:8px'},[btn('☀️ Solar system',()=>preset('solar')),btn('💫 Binary stars',()=>preset('binary')),btn('🕳️ Black hole',()=>preset('hole')),btn('🌪 Chaos',()=>preset('chaos'))]),
   el('div',{cls:'gn-sub2',html:'Click to drop a body. With <b>Auto-orbit</b> on it launches into a perfect orbit (the dotted line shows where it will go). Drag to fling it yourself. Big things eat small things.'}));
  preset('solar'); raf=requestAnimationFrame(draw);
  return ()=>cancelAnimationFrame(raf);
 }}
 };
}); })(); })();
