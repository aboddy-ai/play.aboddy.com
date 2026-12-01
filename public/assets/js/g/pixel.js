/* AI MADE THIS: Pixel Painter. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,row,COOKIE,D} = H;
 return {
 pixel:{t:'Pixel Painter', m(s){
  const N=16, w=Math.min(SW(s),448), cz=Math.floor(w/N), W=cz*N; const [c,x]=mkc(s,W,W);
  const P=['#000000','#FFFFFF','#FF4D6D','#FF924C','#FFCA3A','#8AC926','#1982C4','#6A4C93','#8D5524','#9E9E9E','#00D1FF','#F72585'];
  let g=L.g('pix',null)||Array(N*N).fill(null), col=P[2], down=false;
  const draw=()=>{ for(let i=0;i<N;i++) for(let j=0;j<N;j++){ const v=g[j*N+i]; x.fillStyle=v||((i+j)%2?'#efefef':'#f8f8f8'); x.fillRect(i*cz,j*cz,cz,cz); } };
  const paint=e=>{ const p=pos(c,e), i=p[0]/cz|0, j=p[1]/cz|0; if(i<0||j<0||i>=N||j>=N) return; if(g[j*N+i]!==col){ g[j*N+i]=col; H.sfx&&H.sfx('tick',.5,1.2); draw(); } };
  c.addEventListener('pointerdown',e=>{ down=true; try{c.setPointerCapture(e.pointerId);}catch(_){} paint(e); });
  c.addEventListener('pointermove',e=>{ if(down) paint(e); });
  const up=()=>{ if(down){ down=false; L.s('pix',g); } }; c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up);
  const pal=el('div',{cls:'gn-pal'});
  P.concat([null]).forEach(p=>{ const b=el('button',{cls:'gn-pc'+(p===col?' on':''),type:'button','aria-label':p||'Eraser',css:p?'background:'+p:'',txt:p?'':'⌫'});
   b.addEventListener('click',()=>{ col=p; [...pal.children].forEach(z=>z.classList.remove('on')); b.classList.add('on'); }); pal.append(b); });
  const rnd=()=>{ g=Array(N*N).fill(null); const cs=[P[2+(Math.random()*10|0)],P[2+(Math.random()*10|0)],'#000000'];
   for(let j=2;j<N-2;j++) for(let i=2;i<N/2;i++) if(Math.random()<.45){ const v=cs[Math.random()*cs.length|0]; g[j*N+i]=v; g[j*N+(N-1-i)]=v; }
   draw(); L.s('pix',g); };
  const dl=()=>{ const o=D.createElement('canvas'); o.width=o.height=N*20; const ox=o.getContext('2d'); g.forEach((v,k)=>{ if(v){ ox.fillStyle=v; ox.fillRect((k%N)*20,(k/N|0)*20,20,20); } }); const a=el('a',{href:o.toDataURL('image/png'),download:'ai-pixel-art.png'}); D.body.append(a); a.click(); a.remove(); };
  s.append(pal,c,row([['Random sprite 🎲',rnd],['Clear',()=>{ g=Array(N*N).fill(null); draw(); L.s('pix',g); }],['Download PNG',dl]]));
  draw(); return null;
 }}
 };
}); })(); })();
