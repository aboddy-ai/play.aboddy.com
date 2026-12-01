/* AI MADE THIS: Beat the Bot. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,D} = H;
 const TAU=Math.PI*2, rnd=(a,b)=>a+Math.random()*(b-a);
 const btn=(t,f,cls)=>{const b=el('button',{cls:'gn-btn'+(cls?' '+cls:''),type:'button',txt:t}); if(f) b.addEventListener('click',f); return b;};
 return {
 c4:{t:'Beat the Bot', m(s){
  const R=6, C=7, cz=Math.floor(Math.min(SW(s),560)/C), W=cz*C, Hh=cz*(R+1); const [c,x]=mkc(s,W,Hh);
  const P=1, A=2, ORD=[3,2,4,1,5,0,6], DEP=[2,4,7], DN=['Easy','Medium','Hard'];
  const sc=L.g('c4',{w:0,l:0,d:0}); let diff=L.g('c4d',1), first='you';
  let B, turn, over, busy, anim=null, hovC=3, win=null, gid=0, raf;
  const fresh=()=>Array.from({length:R},()=>Array(C).fill(0));
  const drop=(b,col)=>{ for(let r=R-1;r>=0;r--) if(!b[r][col]) return r; return -1; };
  const wins=(b,r,cc,p)=>{ for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){ const line=[[r,cc]];
    for(const sg of [1,-1]){ let rr=r+dr*sg, c2=cc+dc*sg; while(rr>=0&&rr<R&&c2>=0&&c2<C&&b[rr][c2]===p){ line.push([rr,c2]); rr+=dr*sg; c2+=dc*sg; } }
    if(line.length>=4) return line; } return null; };
  const full=b=>b[0].every(v=>v);
  const w4=(a,b2,c2,d2)=>{ let ai=0,pl=0; for(const v of [a,b2,c2,d2]){ if(v===A) ai++; else if(v===P) pl++; } if(ai&&pl) return 0; const em=4-ai-pl;
   if(ai===3&&em===1) return 5; if(ai===2&&em===2) return 2; if(pl===3&&em===1) return -6; if(pl===2&&em===2) return -2; return 0; };
  const evalB=b=>{ let s2=0; for(let r=0;r<R;r++){ if(b[r][3]===A) s2+=3; else if(b[r][3]===P) s2-=3; }
   for(let r=0;r<R;r++) for(let cc=0;cc<C;cc++){ if(cc+3<C) s2+=w4(b[r][cc],b[r][cc+1],b[r][cc+2],b[r][cc+3]);
    if(r+3<R){ s2+=w4(b[r][cc],b[r+1][cc],b[r+2][cc],b[r+3][cc]); if(cc+3<C) s2+=w4(b[r][cc],b[r+1][cc+1],b[r+2][cc+2],b[r+3][cc+3]); if(cc-3>=0) s2+=w4(b[r][cc],b[r+1][cc-1],b[r+2][cc-2],b[r+3][cc-3]); } }
   return s2; };
  function mm(b,d,al,be,max){ if(d===0) return evalB(b); let any=false, v=max?-Infinity:Infinity;
   for(const cc of ORD){ const r=drop(b,cc); if(r<0) continue; any=true; const p=max?A:P; b[r][cc]=p;
    const sv=wins(b,r,cc,p)?(max?100000+d:-100000-d):mm(b,d-1,al,be,!max); b[r][cc]=0;
    if(max){ if(sv>v) v=sv; if(v>al) al=v; } else { if(sv<v) v=sv; if(v<be) be=v; } if(al>=be) break; }
   return any?v:0; }
  function think(b){ const d=DEP[diff]; let bc=-1, bv=-Infinity;
   for(const cc of ORD){ const r=drop(b,cc); if(r<0) continue; b[r][cc]=A; let v=wins(b,r,cc,A)?1e6:mm(b,d-1,diff===0?-Infinity:bv,Infinity,false); b[r][cc]=0;
    if(diff===0) v+=Math.random()*40-20; if(v>bv||bc<0){ bv=v; bc=cc; } }
   return [bc,bv]; }
  const stEl=el('div',{cls:'gn-msg'}), scEl=el('div',{cls:'gn-sub2'});
  const status=m=>{ stEl.textContent=m; };
  const score=()=>{ scEl.innerHTML='You <b>'+sc.w+'</b> · Bot <b>'+sc.l+'</b> · Draws <b>'+sc.d+'</b> · Difficulty: <b>'+DN[diff]+'</b>'+(diff===2?' (it looks 7 moves ahead)':''); };
  const QU=['Beep. Your move, human.','Interesting choice. Wrong, but interesting.','My circuits are tingling.','I have simulated this position thousands of times.','Calculating your doom…','That is exactly what I expected you to do.','Hmm. Bold.'];
  const talk=v=>v>=100000?'I can see a forced win. Sorry, human. 😈':v<=-100000?'Uh oh. I think you have me.':QU[Math.random()*QU.length|0];
  function end(p){ H.sfx&&H.sfx(p===P?'win':p===A?'lose':'blip'); if(p===P){ sc.w++; if(window.GNP)GNP.report('c4',[1,3,10][diff]); status('🎉 You beat the bot! '+(diff===2?'On HARD. Genuinely impressive.':'Try a harder level?')); }
   else if(p===A){ sc.l++; status('🤖 The bot wins. '+['Resistance is futile.','Better luck next time, carbon unit.','GG. Good game, human.'][Math.random()*3|0]); }
   else { sc.d++; status('Draw. The bot respects you now.'); } L.s('c4',sc); score(); }
  function play(col,p,after){ const r=drop(B,col); if(r<0) return false; busy=true; H.sfx&&H.sfx('drop',.6);
   anim={col,r,p,y:cz/2,vy:0,ty:(r+1)*cz+cz/2,done:()=>{ B[r][col]=p; anim=null; busy=false; const ln=wins(B,r,col,p); if(ln){ over=true; win=ln; end(p); } else if(full(B)){ over=true; end(0); } else if(after) after(); }};
   return true; }
  function aiMove(){ const id=gid; busy=true; status('🤖 Thinking…');
   setTimeout(()=>{ if(id!==gid) return; let cc, v=0;
    if(diff===0&&Math.random()<.3){ const ok=ORD.filter(q=>drop(B,q)>=0); cc=ok[Math.random()*ok.length|0]; } else [cc,v]=think(B);
    busy=false; play(cc,A,()=>{ turn=P; status(talk(v)+' Your turn.'); }); },350); }
  function userDrop(col){ if(busy||over||turn!==P||anim||drop(B,col)<0) return; play(col,P,()=>{ turn=A; aiMove(); }); }
  function newGame(){ gid++; anim=null; busy=false; B=fresh(); over=false; win=null; turn=first==='you'?P:A;
   status(turn===P?'Your move. You are red. Drop a disc!':'The bot goes first. Brace yourself.'); score(); if(turn===A) aiMove(); }
  const disc=(px,py,col)=>{ x.fillStyle=col; x.beginPath(); x.arc(px,py,cz*.4,0,TAU); x.fill(); x.strokeStyle='rgba(0,0,0,.18)'; x.lineWidth=cz*.06; x.beginPath(); x.arc(px,py,cz*.28,0,TAU); x.stroke(); };
  const COL={1:'#E63946',2:'#FFCA3A'};
  function draw(){ x.clearRect(0,0,W,Hh); x.fillStyle='#EEF3FF'; x.fillRect(0,cz,W,R*cz);
   if(!over&&!busy&&!anim&&turn===P) { x.globalAlpha=.85; disc(hovC*cz+cz/2,cz/2,COL[P]); x.globalAlpha=1; }
   for(let r=0;r<R;r++) for(let cc=0;cc<C;cc++) if(B[r][cc]) disc(cc*cz+cz/2,(r+1)*cz+cz/2,COL[B[r][cc]]);
   if(anim) disc(anim.col*cz+cz/2,anim.y,COL[anim.p]);
   x.fillStyle='#1D4ED8'; x.beginPath(); x.rect(0,cz,W,R*cz);
   for(let r=0;r<R;r++) for(let cc=0;cc<C;cc++){ const px=cc*cz+cz/2, py=(r+1)*cz+cz/2; x.moveTo(px+cz*.4,py); x.arc(px,py,cz*.4,0,TAU); }
   x.fill('evenodd');
   if(win){ const pts=win.map(([r,cc])=>[cc*cz+cz/2,(r+1)*cz+cz/2]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]); x.strokeStyle='rgba(255,255,255,.95)'; x.lineWidth=cz*.14; x.lineCap='round'; x.beginPath(); x.moveTo(pts[0][0],pts[0][1]); x.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]); x.stroke(); } }
  const loop=()=>{ if(anim){ anim.vy+=cz*.02; anim.y+=anim.vy; if(anim.y>=anim.ty){ anim.y=anim.ty; anim.done(); } } draw(); raf=requestAnimationFrame(loop); };
  const colAt=e=>Math.max(0,Math.min(C-1,pos(c,e)[0]/cz|0));
  c.addEventListener('pointermove',e=>{ hovC=colAt(e); });
  c.addEventListener('pointerdown',e=>{ hovC=colAt(e); userDrop(hovC); });
  const kd=e=>{ if(e.key>='1'&&e.key<='7') userDrop(+e.key-1); };
  D.addEventListener('keydown',kd);
  const dRow=el('div',{cls:'gn-row'}); const dB=DN.map((n,i)=>{ const b=btn(n,()=>{ diff=i; L.s('c4d',i); dB.forEach((z,j)=>z.classList.toggle('on',j===i)); newGame(); }); dRow.append(b); return b; }); dB[diff].classList.add('on');
  const fB=btn('Bot goes first',()=>{ first=first==='you'?'bot':'you'; fB.classList.toggle('on',first==='bot'); newGame(); });
  s.append(stEl,c,scEl,dRow,el('div',{cls:'gn-row'},[fB,btn('New game',()=>newGame())]));
  newGame(); raf=requestAnimationFrame(loop);
  return ()=>{ gid++; cancelAnimationFrame(raf); D.removeEventListener('keydown',kd); };
 }}
 };
}); })(); })();
