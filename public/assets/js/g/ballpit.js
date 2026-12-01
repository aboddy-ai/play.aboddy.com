/* AI MADE THIS: Ball Pit. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,fmt,fmt1,row,NUT,D} = H;
 return {
 ballpit:{t:'Ball Pit', land:1, m(s){
  const w=SW(s), h=Math.round(Math.min(440,w*.75)); const [c,x]=mkc(s,w,h);
  const C=['#FF595E','#FFCA3A','#8AC926','#1982C4','#6A4C93','#FF924C','#F72585'];
  let B=[],down=false,mp=[0,0],zg=false,raf,sp=0;
  const add=(px,py)=>{B.push({x:px,y:py,vx:(Math.random()-.5)*4,vy:0,r:8+Math.random()*16,c:C[Math.random()*C.length|0]}); if(B.length>300)B.shift();};
  for(let i=0;i<40;i++) add(20+Math.random()*(w-40), 20+Math.random()*h*.5);
  c.addEventListener('pointerdown',e=>{down=true; H.sfx&&H.sfx('pop',.6); try{c.setPointerCapture(e.pointerId);}catch(_){} mp=pos(c,e);});
  c.addEventListener('pointermove',e=>{mp=pos(c,e);});
  c.addEventListener('pointerup',()=>{down=false;}); c.addEventListener('pointercancel',()=>{down=false;});
  const cnt=el('span',{cls:'gn-sub2',css:'margin:0 0 0 6px'});
  s.append(row([['Shake 🫨',()=>(H.sfx&&H.sfx('whoosh'),B).forEach(b=>{b.vy-=8+Math.random()*10; b.vx+=(Math.random()-.5)*14;})],['Zero-G 🧑‍🚀',function(){zg=!zg; this.classList.toggle('on',zg);}],['Clear 🧹',()=>{B=[];}]],cnt));
  function step(){
   if(down&&(sp++%3===0)) add(mp[0]+(Math.random()-.5)*6, mp[1]);
   const g=zg?0:.35;
   for(const b of B){ b.vy+=g; b.vx*=.995; b.vy*=.995; b.x+=b.vx; b.y+=b.vy;
    if(b.x<b.r){b.x=b.r;b.vx*=-.7;} if(b.x>w-b.r){b.x=w-b.r;b.vx*=-.7;}
    if(b.y>h-b.r){b.y=h-b.r;b.vy*=-.55;b.vx*=.98;} if(b.y<b.r){b.y=b.r;b.vy*=-.7;} }
   for(let k=0;k<2;k++) for(let i=0;i<B.length;i++){ const a=B[i];
    for(let j=i+1;j<B.length;j++){ const b=B[j], dx=b.x-a.x, dy=b.y-a.y, rr=a.r+b.r;
     if(dx>rr||dx<-rr||dy>rr||dy<-rr) continue; const d2=dx*dx+dy*dy;
     if(d2<rr*rr&&d2>0){ const d=Math.sqrt(d2), nx=dx/d, ny=dy/d, o=(rr-d)/2, ma=a.r*a.r, mb=b.r*b.r, t=ma+mb;
      a.x-=nx*o*2*mb/t; a.y-=ny*o*2*mb/t; b.x+=nx*o*2*ma/t; b.y+=ny*o*2*ma/t;
      const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
      if(rv<0){ const imp=-1.6*rv/t; a.vx-=imp*mb*nx; a.vy-=imp*mb*ny; b.vx+=imp*ma*nx; b.vy+=imp*ma*ny; } } } }
   x.fillStyle='#1b1b2f'; x.fillRect(0,0,w,h);
   for(const b of B){ x.fillStyle=b.c; x.beginPath(); x.arc(b.x,b.y,b.r,0,7); x.fill(); x.fillStyle='rgba(255,255,255,.35)'; x.beginPath(); x.arc(b.x-b.r*.35,b.y-b.r*.35,b.r*.3,0,7); x.fill(); }
   if(B.length<3){ x.fillStyle='rgba(255,255,255,.65)'; x.font='600 18px Roboto,sans-serif'; x.textAlign='center'; x.fillText('Click and hold to pour balls',w/2,h/2); }
   const ct=B.length+' balls'; if(cnt.textContent!==ct) cnt.textContent=ct;
   raf=requestAnimationFrame(step); }
  step(); return ()=>cancelAnimationFrame(raf);
 }}
 };
}); })(); })();
