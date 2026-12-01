/* AI MADE THIS: Mind Reader. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,D} = H;
 const TAU=Math.PI*2, R=n=>Math.random()*n|0;
 const btn=(t,f,cls)=>{ const b=el('button',{cls:'gn-btn'+(cls?' '+cls:''),type:'button',txt:t}); if(f) b.addEventListener('click',f); return b; };
 const rep=(g,v)=>{ try{ if(window.GNP) GNP.report(g,v); }catch(e){} };
 const emoCache=x=>{ const EC={}; return (e,px,py,sz)=>{ sz=Math.max(8,Math.round(sz)); const k=e+sz; let o=EC[k];
   if(!o){ o=D.createElement('canvas'); const r=2; o.width=o.height=Math.ceil(sz*r*1.3); const ox=o.getContext('2d'); ox.font=(sz*r)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; ox.textAlign='center'; ox.textBaseline='middle'; ox.fillText(e,o.width/2,o.height/2+sz*r*.08); EC[k]=o; }
   const d=sz*1.3; x.drawImage(o,px-d/2,py-d/2,d,d); }; };
 return {
 rps:{pad:{0:'1',1:'2',2:'3'},t:'Mind Reader', m(s){
  const E=['✊','✋','✌️'], NM=['Rock','Paper','Scissors'], ROUNDS=25;
  const H2=[], B2=[], RES=[]; let you=0, bot=0, tie=0, round=0, match=1, busy=false;
  const beat=m=>(m+1)%3;
  const outcome=(p,b)=>p===b?0:(beat(b)===p?1:-1);
  function freq(k){ if(H2.length<=k) return null; const ctx=H2.slice(H2.length-k).join(','); const cnt=[0,0,0]; let tot=0;
   for(let i=k;i<H2.length;i++){ if(k===0||H2.slice(i-k,i).join(',')===ctx){ const wgt=Math.pow(.96,H2.length-1-i); cnt[H2[i]]+=wgt; tot+=wgt; } }
   if(!tot) return null; const mx=cnt.indexOf(Math.max(...cnt)); return [mx,cnt[mx]/tot]; }
  function pairP(k){ if(H2.length<=k) return null; const ctx=H2.slice(-k).map((v,i)=>v+'/'+B2[B2.length-k+i]).join(','); const cnt=[0,0,0]; let tot=0;
   for(let i=k;i<H2.length;i++){ const c2=H2.slice(i-k,i).map((v,j)=>v+'/'+B2[i-k+j]).join(','); if(c2===ctx){ const wgt=Math.pow(.96,H2.length-1-i); cnt[H2[i]]+=wgt; tot+=wgt; } }
   if(!tot) return null; const mx=cnt.indexOf(Math.max(...cnt)); return [mx,cnt[mx]/tot]; }
  const bases=[()=>freq(0),()=>freq(1),()=>freq(2),()=>freq(3),()=>pairP(1),()=>pairP(2),()=>RES.length&&H2.length?[RES[RES.length-1]===1?H2[H2.length-1]:beat(H2[H2.length-1]),.5]:null];
  const SC=[]; bases.forEach(()=>{ for(let r=0;r<3;r++) SC.push(0); });
  let last=null;
  function decide(){ const plays=[], preds=[]; bases.forEach((f,i)=>{ const p=f(); for(let r=0;r<3;r++){ if(p){ plays.push((p[0]+1+r)%3); preds.push([ (p[0]+r)%3, p[1] ]); } else { plays.push(R(3)); preds.push(null); } } });
   let bi=0; for(let i=1;i<SC.length;i++) if(SC[i]>SC[bi]) bi=i;
   let mv=plays[bi], pr=preds[bi], conf=pr?Math.min(.97,.34+Math.max(0,SC[bi])/10*.4+pr[1]*.3):0.33;
   if(H2.length<3||SC[bi]<=0.3){ if(Math.random()<.6){ mv=R(3); pr=null; conf=.33; } }
   last={plays,mv,pr,conf}; return last; }
  const board=el('div',{cls:'gn-rpsb'}), yEl=el('div',{cls:'gn-rpsv'}), bEl=el('div',{cls:'gn-rpsv'}), mid=el('div',{cls:'gn-rpsm',txt:'VS'});
  board.append(el('div',{},[el('small',{txt:'YOU'}),yEl]),mid,el('div',{},[el('small',{txt:'🤖 BOT'}),bEl]));
  const msgEl=el('div',{cls:'gn-msg',txt:'Pick a move. I am already watching you.'}), sc=el('div',{cls:'gn-hud'}), know=el('div',{cls:'gn-sub2'});
  const [cv,cx]=mkc(el('div'),Math.min(SW(s),560),90); cv.style.background='#f6f6f8';
  const moves=el('div',{cls:'gn-rpsbtns'}); const MB=E.map((e,i)=>{ const b=el('button',{type:'button','aria-label':NM[i]},[el('span',{txt:e}),el('small',{txt:NM[i]+' ('+(i+1)+')'})]); b.addEventListener('click',()=>play(i)); moves.append(b); return b; });
  const again=btn('Play another match (I will remember you)',()=>{ you=bot=tie=round=0; match++; again.style.display='none'; msgEl.textContent='Match '+match+'. I have learned a few things about you.'; yEl.textContent=''; bEl.textContent=''; stat(); }); again.style.display='none';
  function stat(){ sc.innerHTML='<span>Round <b>'+Math.min(round+1,ROUNDS)+'/'+ROUNDS+'</b></span><span>You <b>'+you+'</b></span><span>Bot <b>'+bot+'</b></span><span>Ties <b>'+tie+'</b></span><span>Best <b>'+L.g('rps',0)+'</b> wins</span>';
   if(H2.length>=5){ const c=[0,0,0]; H2.forEach(v=>c[v]++); let st=0,sn=0; for(let i=1;i<H2.length;i++){ if(RES[i-1]===1){ sn++; if(H2[i]===H2[i-1]) st++; } }
    know.innerHTML='What I know about you: '+NM.map((n,i)=>n+' <b>'+Math.round(c[i]/H2.length*100)+'%</b>').join(' · ')+(sn>=3?' · after a win you repeat your move <b>'+Math.round(st/sn*100)+'%</b> of the time':''); }
   spark(); }
  function spark(){ const W=cv._w, Hh=cv._h; cx.clearRect(0,0,W,Hh); cx.strokeStyle='#ccc'; cx.setLineDash([4,4]); cx.beginPath(); cx.moveTo(0,Hh*(1-1/3)); cx.lineTo(W,Hh*(1-1/3)); cx.stroke(); cx.setLineDash([]);
   cx.fillStyle='#999'; cx.font='11px Roboto,sans-serif'; cx.textAlign='left'; cx.fillText('Bot win rate (last 10 rounds) · dashed = pure luck',6,12);
   if(RES.length<2) return; cx.strokeStyle='#E63946'; cx.lineWidth=2.5; cx.beginPath();
   RES.forEach((_,i)=>{ const a=RES.slice(Math.max(0,i-9),i+1); const rate=a.filter(v=>v===-1).length/a.length; const px=i/(Math.max(RES.length-1,1))*W, py=Hh-6-(Hh-22)*rate; i?cx.lineTo(px,py):cx.moveTo(px,py); }); cx.stroke(); }
  function play(p){ if(busy||round>=ROUNDS) return; busy=true; const d=last||decide(); const b=d.mv;
   d.plays.forEach((pl,i)=>{ SC[i]=SC[i]*.93+outcome(pl,p); });
   const o=outcome(p,b); H2.push(p); B2.push(b); RES.push(o); round++;
   if(o===1) you++; else if(o===-1) bot++; else tie++;
   yEl.textContent=E[p]; bEl.textContent=E[b]; yEl.className='gn-rpsv '+(o===1?'win':o===-1?'lose':''); H.sfx&&H.sfx(o===1?'good':o===-1?'wrong':'blip'); bEl.className='gn-rpsv '+(o===-1?'win':o===1?'lose':'');
   const guess=d.pr?'I predicted '+E[d.pr[0]]+' ('+Math.round(d.conf*100)+'% sure). ':'I had no idea, so I guessed. ';
   const Q=o===-1?['Predictable.','Called it.','You are an open book.','Beep. Gotcha.']:o===1?['Lucky.','Hmm. Noted.','That will not work twice.','Interesting…']:['Great minds.','Stalemate.','Copycat.'];
   msgEl.textContent=guess+Q[R(Q.length)];
   if(round>=ROUNDS){ const bst=L.g('rps',0); if(you>bst) L.s('rps',you); rep('rps',you); H.sfx&&H.sfx(you>bot?'win':you<bot?'lose':'blip'); msgEl.textContent=(you>bot?'🎉 You beat the mind reader '+you+'–'+bot+'! ':you<bot?'🤖 I win '+bot+'–'+you+'. I know you now. ':'Draw, '+you+'–'+bot+'. ')+'Pure luck would give you about 8 wins.'; again.style.display=''; }
   last=null; if(round<ROUNDS) decide(); stat(); setTimeout(()=>{ busy=false; },120); }
  const kd=e=>{ const k=e.key.toLowerCase(); const i=k==='1'||k==='r'?0:k==='2'||k==='p'?1:k==='3'||k==='s'?2:-1; if(i>=0) play(i); };
  D.addEventListener('keydown',kd);
  s.append(sc,board,msgEl,moves,again,cv,know); decide(); stat();
  return ()=>D.removeEventListener('keydown',kd);
 }}
 };
}); })(); })();
