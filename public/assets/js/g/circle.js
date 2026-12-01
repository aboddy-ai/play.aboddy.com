/* AI MADE THIS: Draw a Perfect Circle. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,fmt,fmt1,row,NUT,D} = H;
 return {
 circle:{t:'Draw a Perfect Circle', m(s){
  const w=Math.min(SW(s),520), h=w; const [c,x]=mkc(s,w,h);
  const out=el('div',{cls:'gn-msg',txt:'Draw a circle around the dot. The robot is judging.'}); s.append(out);
  let P=[],down=false,best=L.g('circ',0); const cx=w/2, cy=h/2;
  const bg=()=>{x.fillStyle='#111';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,4,0,7);x.fill();};
  const stat=()=>{const rs=P.map(p=>Math.hypot(p[0]-cx,p[1]-cy)); return [rs, rs.reduce((a,b)=>a+b,0)/rs.length];};
  const score=()=>{const [rs,m]=stat(); const dev=rs.reduce((a,r)=>a+Math.abs(r-m),0)/rs.length/m; return Math.max(0,100-dev*250);};
  function live(showScore){ bg(); if(P.length<2) return; const [rs,m]=stat(); x.lineWidth=6; x.lineCap='round';
   for(let i=1;i<P.length;i++){const d=Math.min(1,Math.abs(rs[i]-m)/(m*.15)); x.strokeStyle='hsl('+(120*(1-d))+',90%,55%)'; x.beginPath(); x.moveTo(P[i-1][0],P[i-1][1]); x.lineTo(P[i][0],P[i][1]); x.stroke();}
   if(P.length>10&&showScore!==false){x.fillStyle='#fff'; x.font='700 '+Math.round(w/10)+'px Roboto,sans-serif'; x.textAlign='center'; x.fillText(score().toFixed(1)+'%',cx,cy-18);} }
  function judge(){ if(P.length<10) return; const [rs,m]=stat(); let tot=0;
   for(let i=1;i<P.length;i++){let d=Math.atan2(P[i][1]-cy,P[i][0]-cx)-Math.atan2(P[i-1][1]-cy,P[i-1][0]-cx); if(d>Math.PI)d-=2*Math.PI; if(d<-Math.PI)d+=2*Math.PI; tot+=d;}
   if(m<40){out.textContent='Too small! Go bigger.'; live(false); return;}
   if(Math.abs(tot)<Math.PI*1.85){out.textContent='Go all the way around the dot!'; live(false); return;}
   const sc=score(); H.sfx&&H.sfx(sc>90?'win':sc>70?'good':'blip'); if(window.GNP&&sc>=1)GNP.report('circle',Math.round(sc*10)/10); if(sc>best){best=sc;L.s('circ',best);}
   const v=sc>95?'Incredible. Are you a compass?':sc>90?'Very round. Nice.':sc>80?'Pretty good circle.':sc>65?'That is… circle-ish.':'That is a potato.';
   out.innerHTML='<b>'+sc.toFixed(1)+'%</b> — '+v+' &nbsp;·&nbsp; Best: <b>'+best.toFixed(1)+'%</b>'; live(); }
  bg();
  c.addEventListener('pointerdown',e=>{down=true; try{c.setPointerCapture(e.pointerId);}catch(_){} P=[pos(c,e)]; bg();});
  c.addEventListener('pointermove',e=>{if(!down)return; P.push(pos(c,e)); live();});
  const end=()=>{if(!down)return; down=false; judge();}; c.addEventListener('pointerup',end); c.addEventListener('pointercancel',end);
  return null;
 }}
 };
}); })(); })();
