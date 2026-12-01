/* AI MADE THIS: Human Reaction Test. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,fmt,fmt1,row,NUT,D} = H;
 return {
 reaction:{t:'Human Reaction Test', m(s){
  const box=el('button',{cls:'gn-rx',type:'button'}), info=el('div',{cls:'gn-sub2'});
  let st='idle',t0=0,to=0; const R=[]; let best=L.g('rx',null);
  const set=(c,h)=>{box.className='gn-rx '+c; box.innerHTML=h;};
  const stats=()=>{const a=R.length?Math.round(R.reduce((x,y)=>x+y,0)/R.length):0;
    info.innerHTML='Tries: <b>'+R.length+'</b> · Average: <b>'+(a?a+' ms':'—')+'</b> · Best ever: <b>'+(best?best+' ms':'—')+'</b> · The AI: <b>0.0004 ms</b>';};
  box.addEventListener('pointerdown',()=>{
   if(st==='idle'||st==='done'||st==='early'){ st='wait'; set('red','<b>• • •</b><span>Wait for green…</span>');
     to=setTimeout(()=>{st='go'; H.sfx&&H.sfx('go'); t0=performance.now(); set('green','<b>!!!</b><span>CLICK!</span>');},1200+Math.random()*3000); }
   else if(st==='wait'){ clearTimeout(to); st='early'; H.sfx&&H.sfx('wrong'); set('blue','<b>😬</b><span>Too soon!</span><small>Click to try again.</small>'); }
   else if(st==='go'){ const ms=Math.round(performance.now()-t0); R.push(ms); if(window.GNP)GNP.report('reaction',ms); if(!best||ms<best){best=ms;L.s('rx',best);} H.sfx&&H.sfx('good'); st='done';
     const v=ms<180?'Are you a robot?':ms<250?'Fast. Suspiciously fast.':ms<320?'Perfectly human.':ms<450?'A bit sleepy.':'Were you making a sandwich?';
     set('blue','<b>'+ms+' ms</b><span>'+v+'</span><small>Click to go again.</small>'); stats(); }
  });
  set('blue','<b>⚡</b><span>Click to start</span><small>When the red box turns green, click as fast as you can.</small>');
  s.append(box,info); stats(); return ()=>clearTimeout(to);
 }}
 };
}); })(); })();
