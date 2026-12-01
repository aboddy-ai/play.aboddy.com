/* AI MADE THIS: Nut Dungeon. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,D} = H;
 const TAU=Math.PI*2, R=n=>Math.random()*n|0;
 const btn=(t,f,cls)=>{ const b=el('button',{cls:'gn-btn'+(cls?' '+cls:''),type:'button',txt:t}); if(f) b.addEventListener('click',f); return b; };
 const rep=(g,v)=>{ try{ if(window.GNP) GNP.report(g,v); }catch(e){} };
 const emoCache=x=>{ const EC={}; return (e,px,py,sz)=>{ sz=Math.max(8,Math.round(sz)); const k=e+sz; let o=EC[k];
   if(!o){ o=D.createElement('canvas'); const r=2; o.width=o.height=Math.ceil(sz*r*1.3); const ox=o.getContext('2d'); ox.font=(sz*r)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; ox.textAlign='center'; ox.textBaseline='middle'; ox.fillText(e,o.width/2,o.height/2+sz*r*.08); EC[k]=o; }
   const d=sz*1.3; x.drawImage(o,px-d/2,py-d/2,d,d); }; };
 return {
 dungeon:{pad:{2:'p',3:'b'},t:'Nut Dungeon', m(s){
  const MW=40, MH=24, w=SW(s); const VW=Math.min(MW,Math.max(13,Math.floor(w/24))), cz=Math.floor(w/VW), VH=Math.min(MH,Math.max(11,Math.floor(Math.min(440,w*.72)/cz)));
  const CW=VW*cz, CH=VH*cz; const [c,x]=mkc(s,CW,CH); const emo=emoCache(x);
  const MON=[['rat','🐀',4,[1,2],0,2,1,'chase'],['bat','🦇',3,[1,3],0,2,1,'erratic'],['slime','🟢',7,[1,3],0,3,2,'slow'],['robot','🤖',9,[2,4],1,5,3,'chase'],['spider','🕷️',6,[2,5],0,5,4,'chase'],['ghost','👻',8,[2,5],1,6,5,'phase'],['ogre','👹',16,[3,7],2,10,6,'chase'],['dragon','🐉',30,[5,10],3,25,8,'chase']];
  const IE={nuts:'🌰',potion:'🧪',sword:'🗡️',shield:'🛡️',scroll:'📜',bomb:'💣'};
  let map,seen,vis,P,M,I,depth,LOG,turn,over,score,kills,stairs,FX=[],raf;
  const roll=r=>r[0]+R(r[1]-r[0]+1);
  const hud=el('div',{cls:'gn-hud'}), logEl=el('div',{cls:'gn-dlog'});
  const msg=m=>{ LOG.push(m); if(LOG.length>5) LOG.shift(); logEl.innerHTML=LOG.map((l,i)=>i===LOG.length-1?'<b>'+l+'</b>':l).join('<br>'); };
  const fx=(mx,my,t,col)=>FX.push({mx,my,t,col,a:0});
  function gen(){
   let rooms;
   do{ map=Array.from({length:MH},()=>new Uint8Array(MW)); rooms=[];
    for(let t=0;t<90&&rooms.length<9;t++){ const rw=4+R(6), rh=3+R(4), rx=1+R(MW-rw-2), ry=1+R(MH-rh-2);
     if(rooms.some(q=>rx<q.x+q.w+1&&rx+rw+1>q.x&&ry<q.y+q.h+1&&ry+rh+1>q.y)) continue; rooms.push({x:rx,y:ry,w:rw,h:rh});
     for(let yy=ry;yy<ry+rh;yy++) for(let xx=rx;xx<rx+rw;xx++) map[yy][xx]=1; } }while(rooms.length<4);
   const ctr=q=>[q.x+(q.w>>1),q.y+(q.h>>1)];
   const dig=(a,b)=>{ let [x1,y1]=ctr(a); const [x2,y2]=ctr(b); const hf=Math.random()<.5;
    const hz=()=>{ while(x1!==x2){ map[y1][x1]=1; x1+=Math.sign(x2-x1); } }, vt=()=>{ while(y1!==y2){ map[y1][x1]=1; y1+=Math.sign(y2-y1); } };
    if(hf){ hz(); vt(); } else { vt(); hz(); } map[y2][x2]=1; };
   for(let i=1;i<rooms.length;i++) dig(rooms[i-1],rooms[i]); dig(rooms[0],rooms[rooms.length-1-R(2)]);
   seen=Array.from({length:MH},()=>new Uint8Array(MW)); M=[]; I=[];
   [P.x,P.y]=ctr(rooms[0]); stairs=ctr(rooms[rooms.length-1]);
   const free=()=>{ for(let t=0;t<300;t++){ const q=rooms[1+R(rooms.length-1)], xx=q.x+R(q.w), yy=q.y+R(q.h);
     if(map[yy][xx]===1&&!(xx===stairs[0]&&yy===stairs[1])&&!M.some(m=>m.x===xx&&m.y===yy)&&!I.some(o=>o.x===xx&&o.y===yy)) return [xx,yy]; } return null; };
   const pool=MON.filter(m=>m[6]<=depth), hs=1+.12*(depth-1);
   const nm=3+depth+R(3); for(let i=0;i<nm;i++){ const p=free(); if(!p) break; const t=pool[Math.max(0,pool.length-1-R(Math.min(pool.length,3)))]; const hp=Math.round(t[2]*hs); M.push({t,x:p[0],y:p[1],hp,max:hp,aw:false}); }
   if(depth%5===0){ const p=free(); if(p){ const t=['Robot King','👑',40+depth*4,[4,9],3,40,0,'chase']; M.push({t,x:p[0],y:p[1],hp:t[2],max:t[2],aw:false,boss:true}); msg('⚠️ You sense something royal and robotic on this floor…'); } }
   const ni=3+R(3); for(let i=0;i<ni;i++){ const p=free(); if(!p) break; const r=Math.random(); I.push({x:p[0],y:p[1],k:r<.35?'nuts':r<.6?'potion':r<.7?'sword':r<.8?'shield':r<.9?'scroll':'bomb'}); }
  }
  function los(x0,y0,x1,y1){ let dx=Math.abs(x1-x0), dy=Math.abs(y1-y0); const sx=x0<x1?1:-1, sy=y0<y1?1:-1; let er=dx-dy;
   for(;;){ if(x0===x1&&y0===y1) return true; if(map[y0][x0]===0&&!(x0===P.x&&y0===P.y)) return false; const e2=2*er; if(e2>-dy){ er-=dy; x0+=sx; } if(e2<dx){ er+=dx; y0+=sy; } } }
  function fov(){ vis=Array.from({length:MH},()=>new Uint8Array(MW)); const r=7;
   for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ if(dx*dx+dy*dy>r*r) continue; const tx=P.x+dx, ty=P.y+dy; if(tx<0||ty<0||tx>=MW||ty>=MH) continue; if(los(P.x,P.y,tx,ty)){ vis[ty][tx]=1; seen[ty][tx]=1; } } }
  function gainXp(v){ P.xp+=v; while(P.xp>=P.lvl*10){ P.xp-=P.lvl*10; P.lvl++; P.max+=5; P.hp=P.max; P.atk=[P.atk[0]+1,P.atk[1]+1]; H.sfx&&H.sfx('level'); msg('⭐ Level up! You are now level '+P.lvl+'.'); fx(P.x,P.y,'LEVEL UP','#FFD60A'); } }
  function damage(m,d,how){ H.sfx&&H.sfx('pop',.6,.7); m.hp-=d; m.aw=true; fx(m.x,m.y,'-'+d,'#FFD60A');
   if(m.hp<=0){ M.splice(M.indexOf(m),1); kills++; H.sfx&&H.sfx(m.boss?'win':'coin',.6); gainXp(m.t[5]); score+=m.t[5]*10; msg('The '+m.t[0]+' is destroyed! +'+m.t[5]+' XP'); if(m.boss){ score+=500; msg('👑 You defeated the Robot King! +500'); } }
   else if(how) msg(how); }
  function monTurn(m){ if(!M.includes(m)) return; if(vis[m.y][m.x]) m.aw=true; if(!m.aw) return; const beh=m.t[7];
   if(beh==='slow'&&turn%2) return;
   const d=Math.max(Math.abs(m.x-P.x),Math.abs(m.y-P.y));
   if(d<=1){ const dm=Math.max(0,roll(m.t[3])-P.def); P.hp-=dm; fx(P.x,P.y,dm?'-'+dm:'miss',dm?'#FF595E':'#bbb'); H.sfx&&H.sfx(dm?'hurt':'tick',.6); msg(dm?'The '+m.t[0]+' hits you for '+dm+'.':'The '+m.t[0]+' misses you.'); if(P.hp<=0) die(m.t[0]); return; }
   let dx=Math.sign(P.x-m.x), dy=Math.sign(P.y-m.y); if(beh==='erratic'&&Math.random()<.5){ dx=R(3)-1; dy=R(3)-1; }
   for(const [ax,ay] of [[dx,dy],[dx,0],[0,dy]]){ if(!ax&&!ay) continue; const nx=m.x+ax, ny=m.y+ay; if(nx<1||ny<1||nx>=MW-1||ny>=MH-1) continue;
    if((beh==='phase'||map[ny][nx]===1)&&!(nx===P.x&&ny===P.y)&&!M.some(o=>o!==m&&o.x===nx&&o.y===ny)){ m.x=nx; m.y=ny; break; } } }
  function die(by){ H.sfx&&H.sfx('lose'); over=true; P.hp=0; msg('💀 You were defeated by a '+by+' on floor '+depth+'. Final score: '+score+'.'); const b=L.g('dung',0); if(score>b) L.s('dung',score); if(score>=1) rep('dungeon',score); ui(); }
  function endTurn(){ turn++; for(const m of M.slice()){ if(over) break; monTurn(m); } if(!over&&++P.rg>=6){ P.rg=0; if(P.hp<P.max) P.hp++; } fov(); ui(); }
  function pickup(){ const it=I.find(o=>o.x===P.x&&o.y===P.y); if(!it) return; I.splice(I.indexOf(it),1);
   if(it.k==='nuts'){ const v=5+R(8)*depth; score+=v; P.nuts+=v; msg('You found '+v+' nuts 🌰.'); }
   else if(it.k==='potion'){ P.potions++; msg('You pick up a potion 🧪. Press P to drink.'); }
   else if(it.k==='sword'){ P.atk=[P.atk[0]+1,P.atk[1]+2]; H.sfx&&H.sfx('pickup'); msg('🗡️ A sharper sword! Attack is now '+P.atk.join('–')+'.'); }
   else if(it.k==='shield'){ P.def++; H.sfx&&H.sfx('pickup'); msg('🛡️ A sturdier shield! Defense is now '+P.def+'.'); }
   else if(it.k==='scroll'){ for(let y=0;y<MH;y++) for(let xx=0;xx<MW;xx++){ if(map[y][xx]===1){ for(let a=-1;a<=1;a++) for(let b=-1;b<=1;b++){ const yy=y+a, x2=xx+b; if(yy>=0&&yy<MH&&x2>=0&&x2<MW) seen[yy][x2]=1; } } } H.sfx&&H.sfx('pickup'); msg('📜 The scroll reveals the whole floor.'); }
   else if(it.k==='bomb'){ P.bombs++; H.sfx&&H.sfx('pickup'); msg('You pick up a bomb 💣. Press B to throw it.'); } }
  function act(dx,dy){ if(over) return; const nx=P.x+dx, ny=P.y+dy;
   const m=M.find(o=>o.x===nx&&o.y===ny);
   if(m){ const d=Math.max(1,roll(P.atk)-m.t[4]); damage(m,d,'You hit the '+m.t[0]+' for '+d+'.'); }
   else if(map[ny]&&map[ny][nx]===1){ P.x=nx; P.y=ny; pickup(); if(nx===stairs[0]&&ny===stairs[1]){ depth++; score+=100; H.sfx&&H.sfx('whoosh'); msg('You descend to floor '+depth+'… +100'); gen(); fov(); ui(); return; } }
   else return;
   endTurn(); }
  function drink(){ if(over||!P.potions) return; P.potions--; const h=8+depth*2; P.hp=Math.min(P.max,P.hp+h); fx(P.x,P.y,'+'+h,'#2DC653'); H.sfx&&H.sfx('power'); msg('🧪 You drink a potion and heal '+h+'.'); endTurn(); }
  function bomb(){ if(over||!P.bombs) return; P.bombs--; H.sfx&&H.sfx('explode'); msg('💣 BOOM!'); FX.push({boom:true,mx:P.x,my:P.y,a:0}); for(const m of M.slice()){ if(Math.max(Math.abs(m.x-P.x),Math.abs(m.y-P.y))<=3&&vis[m.y][m.x]) damage(m,8+depth*2); } endTurn(); }
  function reset(){ depth=1; turn=0; over=false; score=0; kills=0; LOG=[]; FX=[]; P={x:0,y:0,hp:20,max:20,atk:[2,4],def:0,lvl:1,xp:0,potions:1,bombs:0,rg:0,nuts:0}; gen(); fov(); msg('You are a squirrel in a dungeon full of robots. Find the stairs. Bump monsters to fight.'); ui(); }
  function ui(){ hud.innerHTML='<span>❤️ <b>'+Math.max(0,P.hp)+'/'+P.max+'</b></span><span>⚔️ <b>'+P.atk.join('–')+'</b></span><span>🛡️ <b>'+P.def+'</b></span><span>⭐ Lv <b>'+P.lvl+'</b> ('+P.xp+'/'+P.lvl*10+')</span><span>Floor <b>'+depth+'</b></span><span>Score <b>'+score+'</b></span><span>Best <b>'+Math.max(L.g('dung',0),over?score:0)+'</b></span>';
   bP.textContent='🧪 Potion ×'+P.potions; bP.disabled=!P.potions||over; bB.textContent='💣 Bomb ×'+P.bombs; bB.disabled=!P.bombs||over; }
  function draw(){ const cx0=Math.max(0,Math.min(MW-VW,P.x-(VW>>1))), cy0=Math.max(0,Math.min(MH-VH,P.y-(VH>>1)));
   x.fillStyle='#0b0b12'; x.fillRect(0,0,CW,CH);
   for(let vy=0;vy<VH;vy++) for(let vx=0;vx<VW;vx++){ const mx=cx0+vx, my=cy0+vy; if(!seen[my][mx]) continue; const v=vis[my][mx], px=vx*cz, py=vy*cz;
    if(map[my][mx]===1){ x.fillStyle=v?((mx+my)%2?'#3b3f5c':'#363952'):'#1a1b28'; x.fillRect(px,py,cz,cz); }
    else { x.fillStyle=v?'#6b5a45':'#2b251e'; x.fillRect(px,py,cz,cz); x.fillStyle=v?'#54462f':'#221d17'; x.fillRect(px,py+cz-4,cz,4); } }
   const sx=(stairs[0]-cx0)*cz, sy=(stairs[1]-cy0)*cz;
   if(seen[stairs[1]][stairs[0]]&&sx>=0&&sy>=0&&sx<CW&&sy<CH){ x.fillStyle='#000'; x.fillRect(sx+3,sy+3,cz-6,cz-6); x.fillStyle='#FFD60A'; for(let k=0;k<3;k++) x.fillRect(sx+5+k*3,sy+cz*.3+k*cz*.18,cz-10-k*6,2); }
   for(const it of I){ if(!vis[it.y][it.x]) continue; emo(IE[it.k],(it.x-cx0+.5)*cz,(it.y-cy0+.5)*cz,cz*.62); }
   for(const m of M){ if(!vis[m.y][m.x]) continue; const px=(m.x-cx0+.5)*cz, py=(m.y-cy0+.5)*cz; emo(m.t[1],px,py,cz*(m.boss?.85:.7));
    if(m.hp<m.max){ x.fillStyle='rgba(0,0,0,.7)'; x.fillRect(px-cz*.4,py-cz*.5,cz*.8,3); x.fillStyle='#FF595E'; x.fillRect(px-cz*.4,py-cz*.5,cz*.8*Math.max(0,m.hp/m.max),3); } }
   emo(over?'💀':'🐿️',(P.x-cx0+.5)*cz,(P.y-cy0+.5)*cz,cz*.72);
   for(const f of FX){ f.a+=1/40; const px=(f.mx-cx0+.5)*cz, py=(f.my-cy0+.5)*cz;
    if(f.boom){ x.strokeStyle='rgba(255,140,0,'+Math.max(0,1-f.a)+')'; x.lineWidth=5; x.beginPath(); x.arc(px,py,cz*3.3*f.a,0,TAU); x.stroke(); }
    else { x.globalAlpha=Math.max(0,1-f.a); x.fillStyle=f.col; x.strokeStyle='#000'; x.lineWidth=3; x.font='900 '+Math.round(cz*.5)+'px "Londrina Solid",Impact,sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.strokeText(f.t,px,py-cz*.4-f.a*cz); x.fillText(f.t,px,py-cz*.4-f.a*cz); x.globalAlpha=1; } }
   FX=FX.filter(f=>f.a<1);
   if(over){ x.fillStyle='rgba(0,0,0,.72)'; x.fillRect(0,CH/2-48,CW,96); x.textAlign='center'; x.textBaseline='middle'; x.fillStyle='#fff'; x.font='900 '+Math.round(Math.min(40,CW/12))+'px "Londrina Solid",Impact,sans-serif'; x.fillText('YOU DIED · SCORE '+score,CW/2,CH/2-10); x.font='500 15px Roboto,sans-serif'; x.fillText('Floor '+depth+' · '+kills+' robots zapped · press New run',CW/2,CH/2+24); }
   raf=requestAnimationFrame(draw); }
  const KEYS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],q:[-1,-1],e:[1,-1],z:[-1,1],c:[1,1]};
  const kd=ev=>{ const k=ev.key.length===1?ev.key.toLowerCase():ev.key; if(KEYS[k]){ ev.preventDefault(); act(KEYS[k][0],KEYS[k][1]); } else if(k==='p'){ drink(); } else if(k==='b'){ bomb(); } else if(k===' '||k==='.'){ ev.preventDefault(); if(!over) endTurn(); } };
  D.addEventListener('keydown',kd);
  c.addEventListener('pointerdown',ev=>{ if(over) return; const p=pos(c,ev); const cx0=Math.max(0,Math.min(MW-VW,P.x-(VW>>1))), cy0=Math.max(0,Math.min(MH-VH,P.y-(VH>>1))); const tx=cx0+Math.floor(p[0]/cz), ty=cy0+Math.floor(p[1]/cz); const dx=Math.sign(tx-P.x), dy=Math.sign(ty-P.y); if(dx||dy) act(dx,dy); else endTurn(); });
  const pad=el('div',{cls:'gn-dpad'}); [['↖',-1,-1],['▲',0,-1],['↗',1,-1],['◀',-1,0],['⏳',0,0],['▶',1,0],['↙',-1,1],['▼',0,1],['↘',1,1]].forEach(q=>{ const b=el('button',{type:'button',txt:q[0],'aria-label':q[1]||q[2]?'Move':'Wait'}); b.addEventListener('click',()=>{ if(q[1]||q[2]) act(q[1],q[2]); else if(!over) endTurn(); }); pad.append(b); });
  const bP=btn('',drink), bB=btn('',bomb);
  s.append(hud,c,el('div',{cls:'gn-drow'},[pad,el('div',{cls:'gn-dside'},[logEl,el('div',{cls:'gn-row',css:'justify-content:flex-start'},[bP,bB,btn('New run',reset)])])]),
   el('div',{cls:'gn-sub2',html:'Arrows/WASD move · Q E Z C diagonals · bump to attack · <b>P</b> potion · <b>B</b> bomb · Space waits · tap the map to step toward a spot'}));
  reset(); raf=requestAnimationFrame(draw);
  return ()=>{ cancelAnimationFrame(raf); D.removeEventListener('keydown',kd); };
 }}
 };
}); })(); })();
