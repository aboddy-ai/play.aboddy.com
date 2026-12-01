/* AI MADE THIS: Flip 1,000 Coins. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,row,COOKIE,D} = H;
 return {
 coin:{t:'Flip 1,000 Coins', m(s){
  const S={h:0,t:0,cur:0,cs:'',best:0,bs:''}; let rot=0;
  const coin=el('div',{cls:'gn-coin'},[el('div',{cls:'f h',txt:'H'}),el('div',{cls:'f t',txt:'T'})]);
  const out=el('div',{cls:'gn-msg',txt:'Heads or tails? The AI refuses to guess.'}), st=el('div',{cls:'gn-stats'});
  const one=()=>{ const r=Math.random()<.5?'h':'t'; S[r]++; if(r===S.cs) S.cur++; else {S.cs=r; S.cur=1;} if(S.cur>S.best){S.best=S.cur; S.bs=r;} return r; };
  const draw=()=>{ const n=S.h+S.t; st.innerHTML='<div><b>'+S.h.toLocaleString()+'</b>Heads</div><div><b>'+S.t.toLocaleString()+'</b>Tails</div><div><b>'+(n?(S.h/n*100).toFixed(2):'0.00')+'%</b>Heads rate</div><div><b>'+S.best+'</b>Longest streak'+(S.bs?' ('+S.bs.toUpperCase()+')':'')+'</div>'; };
  const flip=k=>{ H.sfx&&H.sfx(k>1?'whoosh':'coin',.7); let r; for(let i=0;i<k;i++) r=one(); rot=rot-(rot%360)+1800+(r==='t'?180:0); coin.style.transform='rotateY('+rot+'deg)';
   const n=S.h+S.t; out.textContent=k===1?(r==='h'?'Heads!':'Tails!'):'Flipped '+k.toLocaleString()+' coins. '+(Math.abs(S.h-S.t)<n*.01?'Perfectly balanced, as all things should be.':'Chaos reigns.'); draw(); };
  s.append(el('div',{cls:'gn-coinw'},[coin]), out, row([['Flip',()=>flip(1)],['Flip 100',()=>flip(100)],['Flip 1,000',()=>flip(1000)],['Flip 1,000,000 🤯',()=>flip(1e6)],['Reset',()=>{Object.assign(S,{h:0,t:0,cur:0,cs:'',best:0,bs:''}); out.textContent='Fresh coins.'; draw();}]]), st);
  draw(); return null;
 }}
 };
}); })(); })();
