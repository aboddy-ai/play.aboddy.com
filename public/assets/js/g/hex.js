/* AI MADE THIS: Guess the Hex. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,row,COOKIE,D} = H;
 return {
 hex:{t:'Guess the Hex', m(s){
  let sc=0, str=0, best=L.g('hex',0), busy=false, tm;
  const sw=el('div',{cls:'gn-sw'}), opts=el('div',{cls:'gn-opts'}), out=el('div',{cls:'gn-sub2'});
  const rh=()=>'#'+(Math.random()*0xffffff|0).toString(16).padStart(6,'0').toUpperCase();
  const stat=m=>{ out.innerHTML=(m?'<b>'+m+'</b> · ':'')+'Score: <b>'+sc+'</b> · Streak: <b>'+str+'</b> · Best streak: <b>'+best+'</b>'; };
  function round(){ busy=false; const a=rh(), o=[a,rh(),rh(),rh()].sort(()=>Math.random()-.5); sw.style.background=a; opts.innerHTML='';
   o.forEach(hx=>{ const b=el('button',{cls:'gn-opt',type:'button',txt:hx}); b.addEventListener('click',()=>{ if(busy) return; busy=true; const ok=hx===a;
     [...opts.children].forEach(z=>{ if(z.textContent===a) z.classList.add('ok'); else if(z===b) z.classList.add('bad'); });
     H.sfx&&H.sfx(ok?'good':'wrong'); if(ok){ sc++; str++; if(window.GNP)GNP.report('hex',str); if(str>best){best=str; L.s('hex',best);} } else str=0;
     stat(ok?['Nailed it.','Hex-cellent.','You are a human color picker.','Correct!'][Math.random()*4|0]:'Nope! It was '+a); tm=setTimeout(round,1100); }); opts.append(b); }); }
  s.append(sw,opts,out); round(); stat('Which hex code is this color?'); return ()=>clearTimeout(tm);
 }}
 };
}); })(); })();
