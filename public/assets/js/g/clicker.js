/* AI MADE THIS: Nut Clicker 🌰. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,fmt,fmt1,row,NUT,D} = H;
 return {
 clicker:{t:'Nut Clicker 🌰', m(s){
  const U=[['Squirrel','🐿️',15,.5],['Nut Tree','🌳',100,4],['Nut Farm','🚜',1100,30],['Nut Factory','🏭',12000,200],['Nut Rocket','🚀',130000,1400],['Sentient Nut AI','🤖',1.4e6,10000],['Nutverse','🌌',2e7,90000]];
  const S=L.g('clk',{n:0,t:0,o:[]}); U.forEach((u,i)=>{S.o[i]=S.o[i]||0});
  const rate=()=>U.reduce((a,u,i)=>a+u[3]*S.o[i],0);
  const cost=i=>Math.ceil(U[i][2]*Math.pow(1.15,S.o[i]));
  const MS=[[0,'Click the nut.'],[10,'The nut enjoys this.'],[50,'You have a nut problem.'],[200,'Squirrels are watching you.'],[1000,'A nut empire is forming.'],[10000,'The nut stock market has opened.'],[100000,'Scientists are concerned.'],[1e6,'The AI has become the nut.'],[1e8,'There are now more nuts than stars.'],[1e10,'You have gone completely nuts. Congratulations.']];
  const cnt=el('div',{cls:'gn-big'}), ps=el('div',{cls:'gn-sub2'}), msg=el('div',{cls:'gn-msg'});
  const nut=el('button',{cls:'gn-nut',type:'button','aria-label':'Click the nut',html:NUT});
  const wrap=el('div',{cls:'gn-clk'},[nut]);
  const list=el('div',{cls:'gn-ups'});
  const ub=U.map((u,i)=>{const info=el('small'), own=el('span',{cls:'gn-uo'});
    const b=el('button',{cls:'gn-up',type:'button'},[el('span',{cls:'gn-ue',txt:u[1]}),el('span',{},[el('b',{txt:u[0]}),info]),own]);
    b.addEventListener('click',()=>{const c=cost(i); if(S.n>=c){S.n-=c;S.o[i]++; H.sfx&&H.sfx('coin',.7); draw();}});
    list.append(b); return {b,info,own};});
  nut.addEventListener('pointerdown',e=>{ H.sfx&&H.sfx('pop',.5,.9+Math.random()*.3); const p=1+Math.floor(rate()*.03); S.n+=p; S.t+=p;
    const r=wrap.getBoundingClientRect(); const f=el('span',{cls:'gn-float',txt:'+'+fmt(p),css:'left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px'});
    wrap.append(f); setTimeout(()=>f.remove(),900); nut.classList.remove('pop'); void nut.offsetWidth; nut.classList.add('pop'); draw();});
  let lm='';
  function draw(){ cnt.textContent=fmt(S.n)+' nuts'; ps.innerHTML='<b>'+fmt1(rate())+'</b> nuts per second';
    let m=''; MS.forEach(x=>{if(S.t>=x[0])m=x[1]}); if(m!==lm){msg.textContent=m;lm=m;}
    ub.forEach((o,i)=>{const u=U[i],c=cost(i); o.b.disabled=S.n<c; const t=fmt(c)+' nuts · +'+fmt1(u[3])+'/s'; if(o.info.textContent!==t)o.info.textContent=t;
      const w=String(S.o[i]); if(o.own.textContent!==w)o.own.textContent=w;
      o.b.style.display=(i===0||S.o[i-1]>0||S.t>=u[2]*.4)?'':'none';}); }
  s.append(el('div',{cls:'gn-cols'},[el('div',{},[cnt,ps,wrap,msg]),list]));
  draw();
  let last=performance.now();
  const iv=setInterval(()=>{const now=performance.now(),d=(now-last)/1000; last=now; const g=rate()*d; S.n+=g; S.t+=g; draw();},100);
  const sv=setInterval(()=>{L.s('clk',S);if(window.GNP&&S.t>=1)GNP.report('clicker',Math.floor(S.t));},3000);
  return ()=>{clearInterval(iv);clearInterval(sv);L.s('clk',S);};
 }}
 };
}); })(); })();
