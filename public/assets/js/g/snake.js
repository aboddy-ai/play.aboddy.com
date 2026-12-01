/* AI MADE THIS: Snek. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,row,COOKIE,D} = H;
 return {
 snake:{t:'Snek', act:1, m(s){
  const N=20, w=Math.min(SW(s),440), cz=Math.floor(w/N), W=cz*N; const [c,x]=mkc(s,W,W);
  const info=el('div',{cls:'gn-sub2'}); let best=L.g('snek',0), sn, d, nd, food, tm, alive=false, score=0, spd;
  const place=()=>{ do{ food=[Math.random()*N|0, Math.random()*N|0]; }while(sn.some(p=>p[0]===food[0]&&p[1]===food[1])); };
  const reset=()=>{ sn=[[9,10],[8,10],[7,10]]; d=[1,0]; nd=[1,0]; score=0; spd=120; place(); };
  const draw=msg=>{ x.fillStyle='#9BBC0F'; x.fillRect(0,0,W,W); x.fillStyle='#8FB00F'; for(let i=0;i<N;i++) for(let j=0;j<N;j++) if((i+j)%2) x.fillRect(i*cz,j*cz,cz,cz);
   x.fillStyle='#C0392B'; x.fillRect(food[0]*cz+2,food[1]*cz+2,cz-4,cz-4);
   sn.forEach((p,i)=>{ x.fillStyle=i?'#306230':'#0F380F'; x.fillRect(p[0]*cz+1,p[1]*cz+1,cz-2,cz-2); });
   if(msg){ x.fillStyle='rgba(15,56,15,.8)'; x.fillRect(0,W/2-36,W,72); x.fillStyle='#9BBC0F'; x.textAlign='center'; x.font=Math.max(10,W/30|0)+'px "Press Start 2P",monospace'; x.fillText(msg,W/2,W/2+6); }
   info.innerHTML='Score: <b>'+score+'</b> · Best: <b>'+best+'</b> · Arrows / WASD / swipe / buttons'; };
  const tick=()=>{ if(window.GN&&GN.isPaused&&GN.isPaused()){ tm=setTimeout(tick,120); return; } d=nd; const h=[sn[0][0]+d[0], sn[0][1]+d[1]];
   if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||sn.some(p=>p[0]===h[0]&&p[1]===h[1])){ alive=false; H.sfx&&H.sfx('lose'); if(window.GNP&&score>=1)GNP.report('snake',score); if(score>best){best=score; L.s('snek',best);} draw('GAME OVER - TAP'); return; }
   sn.unshift(h); if(h[0]===food[0]&&h[1]===food[1]){ score++; place(); H.sfx&&H.sfx('eat',.7,1.4); spd=Math.max(55,spd-3); } else sn.pop();
   draw(); tm=setTimeout(tick,spd); };
  const start=()=>{ if(alive) return; reset(); alive=true; clearTimeout(tm); tm=setTimeout(tick,spd); draw(); };
  const dir=(a,b)=>{ if(!alive) start(); if(a===-d[0]&&b===-d[1]) return; nd=[a,b]; };
  const K={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
  const kd=e=>{ const k=K[e.key]||K[(e.key||'').toLowerCase()]; if(k){ e.preventDefault(); dir(k[0],k[1]); } else if(e.key===' '){ e.preventDefault(); start(); } };
  D.addEventListener('keydown',kd);
  let ts=null; c.addEventListener('pointerdown',e=>{ ts=[e.clientX,e.clientY]; if(!alive) start(); });
  c.addEventListener('pointerup',e=>{ if(!ts) return; const dx=e.clientX-ts[0], dy=e.clientY-ts[1]; if(Math.max(Math.abs(dx),Math.abs(dy))>20){ Math.abs(dx)>Math.abs(dy)?dir(Math.sign(dx),0):dir(0,Math.sign(dy)); } ts=null; });
  const pad=el('div',{cls:'gn-pad'}); [['▲',0,-1],['◀',-1,0],['▼',0,1],['▶',1,0]].forEach(q=>{ const b=el('button',{type:'button',txt:q[0],'aria-label':'Move'}); b.addEventListener('pointerdown',e=>{ e.preventDefault(); dir(q[1],q[2]); }); pad.append(b); });
  s.append(info,pad); reset(); draw('PRESS ANY ARROW');
  return ()=>{ clearTimeout(tm); D.removeEventListener('keydown',kd); };
 }}
 };
}); })(); })();
