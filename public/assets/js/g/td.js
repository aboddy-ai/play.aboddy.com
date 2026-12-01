/* AI MADE THIS: Squirrel Defense. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,D} = H;
 const TAU=Math.PI*2, rnd=(a,b)=>a+Math.random()*(b-a);
 const btn=(t,f,cls)=>{const b=el('button',{cls:'gn-btn'+(cls?' '+cls:''),type:'button',txt:t}); if(f) b.addEventListener('click',f); return b;};
 return {
 td:{t:'Squirrel Defense', land:1, act:1, m(s){
  const CO=20, RO=12, cs=Math.floor(SW(s)/CO), W=cs*CO, Hh=cs*RO; const [c,x]=mkc(s,W,Hh);
  const WP=[[-1,2],[5,2],[5,8],[11,8],[11,3],[16,3],[16,10],[20,10]];
  const PC=new Set(); for(let i=1;i<WP.length;i++){ let [x0,y0]=WP[i-1]; const [x1,y1]=WP[i], dx=Math.sign(x1-x0), dy=Math.sign(y1-y0); while(x0!==x1||y0!==y1){ PC.add(x0+','+y0); x0+=dx; y0+=dy; } PC.add(x1+','+y1); }
  const PT=WP.map(p=>[(p[0]+.5)*cs,(p[1]+.5)*cs]); const SEG=[]; let tot=0;
  for(let i=1;i<PT.length;i++){ const l=Math.hypot(PT[i][0]-PT[i-1][0],PT[i][1]-PT[i-1][1]); SEG.push([PT[i-1],PT[i],tot,l]); tot+=l; }
  const at=d=>{ for(const q of SEG){ if(d<=q[2]+q[3]){ const t=(d-q[2])/q[3]; return [q[0][0]+(q[1][0]-q[0][0])*t, q[0][1]+(q[1][1]-q[0][1])*t]; } } return PT[PT.length-1]; };
  const TT={ sling:{n:'Acorn Slinger',e:'🐿️',cost:50,r:2.6,rate:.45,dmg:9,col:'#C0702F',d:'Fast single shots'},
   frost:{n:'Frost Squirrel',e:'❄️',cost:90,r:2.3,rate:.9,dmg:4,col:'#4CC9F0',d:'Slows robots by 50%'},
   mortar:{n:'Pinecone Mortar',e:'🌲',cost:120,r:3.6,rate:1.7,dmg:26,splash:1.25,col:'#2D6A4F',d:'Slow lobbed shots with splash damage'},
   owl:{n:'Laser Owl',e:'🦉',cost:260,r:4.2,dps:55,col:'#9D4EDD',d:'Continuous laser that melts the lead robot'} };
  const TK=Object.keys(TT);
  const ET={ bot:{e:'🤖',hp:32,sp:1.5,rw:5,sz:.72}, drone:{e:'🛸',hp:18,sp:2.8,rw:6,sz:.62}, tank:{e:'🦾',hp:150,sp:.85,rw:14,sz:.85}, boss:{e:'👾',hp:1300,sp:.6,rw:120,sz:1.25} };
  const EC={}; const emo=(e,px,py,sz)=>{ sz=Math.max(8,Math.round(sz)); const k=e+sz; let o=EC[k];
   if(!o){ o=D.createElement('canvas'); const r=2; o.width=o.height=Math.ceil(sz*r*1.3); const ox=o.getContext('2d'); ox.font=(sz*r)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; ox.textAlign='center'; ox.textBaseline='middle'; ox.fillText(e,o.width/2,o.height/2+sz*r*.08); EC[k]=o; }
   const d=sz*1.3; x.drawImage(o,px-d/2,py-d/2,d,d); };
  const ring=(px,py,r,col)=>{ x.strokeStyle=col; x.lineWidth=2; x.setLineDash([6,5]); x.beginPath(); x.arc(px,py,r,0,TAU); x.stroke(); x.setLineDash([]); x.fillStyle='rgba(255,255,255,.08)'; x.fill(); };
  const range=t=>TT[t.k].r*cs*(1+.12*(t.lv-1));
  const upCost=t=>Math.round(TT[t.k].cost*.8*t.lv);
  let st, hov=null, lastKey='';
  const hud=el('div',{cls:'gn-hud'}), tw=el('div',{cls:'gn-tw'}), info=el('div',{cls:'gn-info'}), msgEl=el('div',{cls:'gn-sub2'});
  const say=m=>{ msgEl.textContent=m; };
  const TB={}; TK.forEach((k,i)=>{ const y=TT[k]; const b=el('button',{cls:'gn-tb',type:'button',title:y.d+' (key '+(i+1)+')'},[el('i',{txt:y.e}),el('b',{txt:y.n}),el('small',{txt:'🌰 '+y.cost})]); b.addEventListener('click',()=>{ st.pick=k; st.sel=null; ui(); }); TB[k]=b; tw.append(b); });
  const bStart=btn('',()=>startWave()), bSpd=btn('',()=>{ st.spd=st.spd%3+1; ui(); }), bAuto=btn('Auto waves',()=>{ st.auto=!st.auto; ui(); }), bRe=btn('Restart',()=>{ reset(); say('Fresh field. The robots are regrouping.'); });
  s.append(hud,c,tw,info,el('div',{cls:'gn-row'},[bStart,bSpd,bAuto,bRe]),msgEl);
  function reset(){ st={money:150,lives:20,wave:0,T:[],E:[],B:[],FX:[],queue:[],spawnT:0,sel:null,pick:'sling',over:false,spd:1,running:false,kills:0,auto:false,autoT:0}; lastKey=''; ui(); }
  function startWave(){ if(st.over||st.queue.length) return; if(st.E.length){ st.money+=10; }
   st.wave++; const n=st.wave, q=[];
   if(n%10===0){ q.push('boss'); for(let i=0;i<n;i++) q.push(Math.random()<.5?'bot':'drone'); say('⚠️ BOSS WAVE '+n+'. Something big is coming.'); }
   else { const cnt=6+n*2; for(let i=0;i<cnt;i++){ const r=Math.random(); q.push(n>=5&&r<.18?'tank':n>=3&&r<.45?'drone':'bot'); } say('Wave '+n+': '+q.length+' robots incoming.'); }
   st.queue=q; st.spawnT=0; st.running=true; H.sfx&&H.sfx(n%10===0?'bad':'go'); lastKey=''; ui(); }
  function kill(e){ if(e.dead) return; e.dead=true; H.sfx&&H.sfx(e.k==='boss'?'explode':'pop',e.k==='boss'?1:.35); st.money+=e.rw; st.kills++; st.FX.push({k:'txt',txt:'+'+e.rw,x:e.x,y:e.y,t:0}); }
  function upd(dt){
   if(st.over) return;
   if(st.queue.length){ st.spawnT-=dt; if(st.spawnT<=0){ const k=st.queue.shift(), b=ET[k], hs=Math.pow(1.13,st.wave-1); const p=at(0);
     st.E.push({k,e:b.e,hp:b.hp*hs,max:b.hp*hs,sp:b.sp,rw:b.rw,sz:b.sz,d:0,slow:0,x:p[0],y:p[1]}); st.spawnT=k==='boss'?1.5:.6; } }
   for(const e of st.E){ const m=e.slow>0?.5:1; e.slow-=dt; e.d+=e.sp*cs*m*dt; const p=at(e.d); e.x=p[0]; e.y=p[1];
    if(e.d>=tot&&!e.dead){ e.dead=true; st.lives-=e.k==='boss'?10:1; H.sfx&&H.sfx('hurt',.6); } }
   for(const t of st.T){ const y=TT[t.k], dm=1+.6*(t.lv-1), R=range(t); let tg=null, bd=-1;
    for(const e of st.E){ if(!e.dead&&e.d>bd&&Math.hypot(e.x-t.x,e.y-t.y)<=R){ bd=e.d; tg=e; } }
    t.tg=tg;
    if(t.k==='owl'){ if(tg){ tg.hp-=y.dps*dm*dt; if(tg.hp<=0) kill(tg); } continue; }
    t.cd-=dt; if(tg&&t.cd<=0){ t.cd=y.rate/(1+.15*(t.lv-1));
     if(t.k==='mortar'){ const fut=at(tg.d+tg.sp*cs*(tg.slow>0?.5:1)*.8); st.B.push({k:'m',x:t.x,y:t.y,sx:t.x,sy:t.y,tx:fut[0],ty:fut[1],t:0,dur:.8,dmg:y.dmg*dm,sp:y.splash*cs}); }
     else st.B.push({k:t.k,x:t.x,y:t.y,tg,dmg:y.dmg*dm,v:9*cs,slow:t.k==='frost'}); } }
   for(const b of st.B){
    if(b.k==='m'){ b.t+=dt; const f=Math.min(1,b.t/b.dur); b.x=b.sx+(b.tx-b.sx)*f; b.y=b.sy+(b.ty-b.sy)*f-Math.sin(f*Math.PI)*cs*1.6;
     if(f>=1){ b.dead=true; st.FX.push({k:'boom',x:b.tx,y:b.ty,r:b.sp,t:0}); for(const e of st.E) if(!e.dead&&Math.hypot(e.x-b.tx,e.y-b.ty)<=b.sp){ e.hp-=b.dmg; if(e.hp<=0) kill(e); } } continue; }
    const g=b.tg; if(!g||g.dead){ b.dead=true; continue; } const dx=g.x-b.x, dy=g.y-b.y, dd=Math.hypot(dx,dy), mv=b.v*dt;
    if(dd<=mv+4){ b.dead=true; g.hp-=b.dmg; if(b.slow) g.slow=1.5; if(g.hp<=0) kill(g); } else { b.x+=dx/dd*mv; b.y+=dy/dd*mv; } }
   for(const f of st.FX) f.t+=dt;
   st.E=st.E.filter(e=>!e.dead); st.B=st.B.filter(b=>!b.dead); st.FX=st.FX.filter(f=>f.t<.6);
   if(st.lives<=0){ st.over=true; H.sfx&&H.sfx('lose'); st.queue=[]; say('The robots broke through. You survived '+(st.wave-1)+' waves.'); lastKey=''; ui(); return; }
   if(st.running&&!st.queue.length&&!st.E.length){ st.running=false; const bn=20+st.wave*3; st.money+=bn; H.sfx&&H.sfx('level'); say('Wave '+st.wave+' cleared! +'+bn+' nut bonus.'); if(window.GNP)GNP.report('td',st.wave); if(st.wave>L.g('td',0)) L.s('td',st.wave); if(st.auto) st.autoT=2; lastKey=''; }
   if(st.autoT>0){ st.autoT-=dt; if(st.autoT<=0&&st.auto) startWave(); }
  }
  const canPlace=(i,j)=>i>=0&&j>=0&&i<CO&&j<RO&&!PC.has(i+','+j)&&!st.T.some(t=>t.i===i&&t.j===j);
  function banner(t1,t2){ x.fillStyle='rgba(20,40,20,.78)'; const bh=cs*2.2; x.fillRect(0,Hh/2-bh/2,W,bh); x.fillStyle='#fff'; x.textAlign='center'; x.textBaseline='middle';
   x.font='900 '+Math.round(cs*.95)+'px "Londrina Solid",Impact,sans-serif'; x.fillText(t1,W/2,Hh/2-cs*.4); x.font='500 '+Math.max(12,Math.round(cs*.4))+'px Roboto,sans-serif'; x.fillText(t2,W/2,Hh/2+cs*.5); }
  function draw(){
   for(let i=0;i<CO;i++) for(let j=0;j<RO;j++){ x.fillStyle=PC.has(i+','+j)?((i+j)%2?'#E9D5A1':'#E2CB92'):((i+j)%2?'#86CF78':'#7BC96F'); x.fillRect(i*cs,j*cs,cs,cs); }
   x.font=Math.round(cs*.5)+'px sans-serif'; emo('🏠',W-cs*.5,(10.5)*cs,cs*.8);
   if(hov&&!st.over){ const [i,j]=hov; const tw2=st.T.find(t=>t.i===i&&t.j===j);
    if(!tw2&&st.pick){ const ok=canPlace(i,j)&&st.money>=TT[st.pick].cost; x.fillStyle=ok?'rgba(255,255,255,.4)':'rgba(230,57,70,.4)'; x.fillRect(i*cs,j*cs,cs,cs); if(canPlace(i,j)) ring((i+.5)*cs,(j+.5)*cs,TT[st.pick].r*cs,'rgba(255,255,255,.85)'); } }
   if(st.sel) ring(st.sel.x,st.sel.y,range(st.sel),'rgba(255,255,255,.95)');
   for(const t of st.T){ const y=TT[t.k];
    x.fillStyle='rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(t.x,t.y+cs*.33,cs*.4,cs*.13,0,0,TAU); x.fill();
    x.fillStyle=y.col; x.beginPath(); x.arc(t.x,t.y,cs*.42,0,TAU); x.fill(); x.lineWidth=3; x.strokeStyle=t===st.sel?'#fff':'rgba(0,0,0,.3)'; x.stroke();
    emo(y.e,t.x,t.y,cs*.52);
    for(let l=0;l<t.lv;l++){ x.fillStyle='#FFD60A'; x.strokeStyle='#7a5b00'; x.lineWidth=1; x.beginPath(); x.arc(t.x-cs*.22*(t.lv-1)/2+l*cs*.22,t.y-cs*.46,cs*.08,0,TAU); x.fill(); x.stroke(); }
    if(t.k==='owl'&&t.tg){ x.strokeStyle='rgba(199,125,255,.85)'; x.lineWidth=3+t.lv*1.5; x.beginPath(); x.moveTo(t.x,t.y); x.lineTo(t.tg.x,t.tg.y); x.stroke(); x.strokeStyle='#fff'; x.lineWidth=1.5; x.stroke(); } }
   for(const e of st.E){ const sz=cs*e.sz; if(e.slow>0){ x.fillStyle='rgba(76,201,240,.45)'; x.beginPath(); x.arc(e.x,e.y,sz*.62,0,TAU); x.fill(); }
    emo(e.e,e.x,e.y,sz); const f=Math.max(0,e.hp/e.max); x.fillStyle='rgba(0,0,0,.6)'; x.fillRect(e.x-sz/2,e.y-sz*.75,sz,4); x.fillStyle=f>.5?'#2DC653':f>.25?'#FFCA3A':'#E63946'; x.fillRect(e.x-sz/2,e.y-sz*.75,sz*f,4); }
   for(const b of st.B){ if(b.k==='m'){ x.fillStyle='#5B3715'; x.beginPath(); x.arc(b.x,b.y,cs*.15,0,TAU); x.fill(); } else { x.fillStyle=b.slow?'#DFF6FF':'#7B4A1E'; x.beginPath(); x.arc(b.x,b.y,cs*.1,0,TAU); x.fill(); } }
   for(const f of st.FX){ const a=Math.max(0,1-f.t/.6);
    if(f.k==='boom'){ x.strokeStyle='rgba(255,140,0,'+a+')'; x.lineWidth=4; x.beginPath(); x.arc(f.x,f.y,f.r*(.3+f.t*1.2),0,TAU); x.stroke(); x.fillStyle='rgba(255,200,80,'+a*.35+')'; x.fill(); }
    else { x.fillStyle='rgba(255,214,10,'+a+')'; x.strokeStyle='rgba(90,55,20,'+a+')'; x.lineWidth=3; x.font='900 '+Math.round(cs*.5)+'px "Londrina Solid",Impact,sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.strokeText(f.txt,f.x,f.y-f.t*50); x.fillText(f.txt,f.x,f.y-f.t*50); } }
   if(st.over) banner('GAME OVER','You survived '+Math.max(0,st.wave-1)+' waves. Hit Restart to try again.');
   else if(!st.wave&&!st.T.length) banner('DEFEND THE NUT HOUSE','Pick a tower, click the grass to build, then start the wave.');
  }
  function ui(){
   hud.innerHTML='<span>Wave <b>'+st.wave+'</b></span><span>❤️ <b>'+Math.max(0,st.lives)+'</b></span><span>🌰 <b>'+Math.floor(st.money)+'</b></span><span>Robots zapped <b>'+st.kills+'</b></span><span>Best <b>wave '+L.g('td',0)+'</b></span>';
   for(const k in TB){ TB[k].classList.toggle('on',st.pick===k); TB[k].classList.toggle('poor',st.money<TT[k].cost); }
   const busy=st.queue.length>0;
   bStart.textContent=st.over?'Game over':busy?'Wave '+st.wave+' incoming…':st.E.length?'Send next wave early (+10)':'▶ Start wave '+(st.wave+1);
   bStart.disabled=st.over||busy; bSpd.textContent='Speed '+st.spd+'×'; bSpd.classList.toggle('on',st.spd>1); bAuto.classList.toggle('on',st.auto);
   const t=st.sel; const key=t?('t'+st.T.indexOf(t)+'_'+t.lv+'_'+(st.money>=upCost(t))):('p'+st.pick);
   if(key===lastKey) return; lastKey=key; info.innerHTML='';
   if(t){ const y=TT[t.k]; info.append(el('span',{html:'<b>'+y.e+' '+y.n+'</b> · Level '+t.lv+(t.lv>=3?' (max)':'')}));
    if(t.lv<3){ const u=btn('Upgrade 🌰'+upCost(t),()=>{ const cc=upCost(t); if(st.money>=cc){ st.money-=cc; t.spent+=cc; t.lv++; H.sfx&&H.sfx('power'); lastKey=''; ui(); } }); u.disabled=st.money<upCost(t); info.append(u); }
    info.append(btn('Sell +🌰'+Math.round(t.spent*.6),()=>{ H.sfx&&H.sfx('coin'); st.money+=Math.round(t.spent*.6); st.T.splice(st.T.indexOf(t),1); st.sel=null; lastKey=''; ui(); }));
    info.append(btn('Done',()=>{ st.sel=null; lastKey=''; ui(); })); }
   else if(st.pick){ const y=TT[st.pick]; info.innerHTML='<span><b>'+y.e+' '+y.n+'</b> — '+y.d+'. Click the grass to build. Click a tower to upgrade or sell. Keys 1–4 pick, SPACE starts.</span>'; }
  }
  c.addEventListener('pointermove',e=>{ const p=pos(c,e); hov=[p[0]/cs|0,p[1]/cs|0]; });
  c.addEventListener('pointerleave',()=>{ hov=null; });
  c.addEventListener('pointerdown',e=>{ const p=pos(c,e), i=p[0]/cs|0, j=p[1]/cs|0; hov=[i,j]; if(st.over) return;
   const t=st.T.find(t=>t.i===i&&t.j===j); if(t){ st.sel=t; lastKey=''; ui(); return; }
   if(st.pick&&canPlace(i,j)){ const y=TT[st.pick]; if(st.money>=y.cost){ H.sfx&&H.sfx('drop'); st.money-=y.cost; st.T.push({k:st.pick,i,j,x:(i+.5)*cs,y:(j+.5)*cs,lv:1,cd:0,spent:y.cost,tg:null}); st.sel=null; } else say('Not enough nuts! Zap more robots.'); ui(); return; }
   if(st.sel){ st.sel=null; lastKey=''; ui(); } });
  const kd=e=>{ if(e.key>='1'&&e.key<='4'){ st.pick=TK[+e.key-1]; st.sel=null; lastKey=''; ui(); } else if(e.key===' '){ e.preventDefault(); startWave(); } };
  D.addEventListener('keydown',kd);
  reset(); say('Robots are marching on the nut house. Stop them.');
  let raf, lt=performance.now(), fc=0;
  const loop=now=>{ const dt=Math.min(.05,(now-lt)/1000); lt=now; for(let k=0;k<st.spd;k++) upd(dt); draw(); if(++fc%6===0) ui(); raf=requestAnimationFrame(loop); };
  raf=requestAnimationFrame(loop);
  return ()=>{ cancelAnimationFrame(raf); D.removeEventListener('keydown',kd); };
 }}
 };
}); })(); })();
