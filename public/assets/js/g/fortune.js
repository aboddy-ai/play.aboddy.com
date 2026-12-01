/* AI MADE THIS: Robot Fortune Cookie. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,row,COOKIE,D} = H;
 return {
 fortune:{t:'Robot Fortune Cookie', m(s){
  const F=['You will soon click on something. Probably this.','A thrilling time is in your immediate future. Look up. That was it.','The AI that wrote this fortune is also hungry.','You will find what you are looking for in the last place you look. Obviously.','Your code will compile on the first try. (This fortune is a lie.)','Someone is thinking about you. It is your browser. It wants more RAM.','Beware of squirrels bearing gifts.','An unexpected email will bring you mild joy.','You are about to have a great idea. Write it down. Too late.','A cookie cannot predict the future, but this one is trying really hard.','Today is a good day to restart your router.','You have excellent taste in websites.','Error 418: I am a teapot, not a fortune cookie.','Your lucky color is #FF00FF. Nobody knows why.','Help! I am trapped in a JavaScript file!','Great things come to those who refresh.','Do not trust atoms. They make up everything.','You will go nuts. You already have. Welcome.','A small robot believes in you. Beep.','The answer is 42. The question is still loading.'];
  let open=false, n=0;
  const ck=el('button',{cls:'gn-ck',type:'button','aria-label':'Crack the cookie',html:COOKIE}), slip=el('div',{cls:'gn-slip'}), hint=el('div',{cls:'gn-sub2',txt:'Tap the cookie to crack it open.'});
  ck.addEventListener('click',()=>{ H.sfx&&H.sfx(open?'blip':'pop',.8,open?1:.6); if(open){ ck.classList.remove('open'); slip.classList.remove('on'); open=false; hint.textContent='Tap the cookie to crack it open.'; return; }
   open=true; n++; ck.classList.add('open'); const nums=Array.from({length:6},()=>1+(Math.random()*69|0)).join(' · ');
   slip.innerHTML=''; slip.append(el('p',{txt:F[Math.random()*F.length|0]}), el('small',{txt:'LUCKY NUMBERS: '+nums}));
   slip.classList.add('on'); hint.textContent='Cookies cracked: '+n+' · Tap again for a fresh cookie.'; });
  s.append(el('div',{cls:'gn-ckw'},[ck,slip]), hint); return null;
 }}
 };
}); })(); })();
