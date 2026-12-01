/* AI MADE THIS: Warp Speed. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,fmt,fmt1,row,NUT,D} = H;
 return {
 warp:{t:'Warp Speed', land:1, m(s){
  const w=SW(s), h=Math.round(Math.min(420,w*.7)); const [c,x]=mkc(s,w,h);
  const rs=()=>({x:(Math.random()-.5)*w*2, y:(Math.random()-.5)*h*2, z:Math.random()*w, pz:0});
  const S=[]; for(let i=0;i<500;i++){const t=rs(); t.pz=t.z; S.push(t);}
  let v=2, hold=false, raf, cx=w/2, cy=h/2, tx=w/2, ty=h/2, lt='';
  c.addEventListener('pointerdown',e=>{hold=true; H.sfx&&H.sfx('power',.5,.5); try{c.setPointerCapture(e.pointerId);}catch(_){}});
  const up=()=>{hold=false;}; c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up);
  c.addEventListener('pointermove',e=>{const p=pos(c,e); tx=w/2+(p[0]-w/2)*.4; ty=h/2+(p[1]-h/2)*.4;});
  const sp=el('div',{cls:'gn-sub2'}); s.append(sp);
  function step(){ const tv=hold?60:2; v+=(tv-v)*.03; cx+=(tx-cx)*.05; cy+=(ty-cy)*.05;
   x.fillStyle='rgba(0,0,0,'+(hold?.35:.8)+')'; x.fillRect(0,0,w,h); const k=w*.5;
   for(const t of S){ t.pz=t.z; t.z-=v; if(t.z<1){ Object.assign(t,rs()); t.z=w; t.pz=w; continue; }
    const sx=t.x/t.z*k+cx, sy=t.y/t.z*k+cy; if(sx<0||sx>w||sy<0||sy>h) continue;
    const px=t.x/t.pz*k+cx, py=t.y/t.pz*k+cy, b=1-t.z/w;
    x.strokeStyle='hsla('+(200+b*80)+',100%,'+(60+b*40)+'%,'+b+')'; x.lineWidth=b*3+.3; x.beginPath(); x.moveTo(px,py); x.lineTo(sx,sy); x.stroke(); }
   const m=v>4?'Speed: <b>'+(v/2).toFixed(1)+'× light</b>. The AI would like to remind you this is not physically possible.':'Hold the mouse (or your finger) down to punch it. Move to steer.';
   if(m!==lt){sp.innerHTML=m; lt=m;} raf=requestAnimationFrame(step); }
  x.fillStyle='#000'; x.fillRect(0,0,w,h); step(); return ()=>cancelAnimationFrame(raf);
 }}
 };
}); })(); })();
