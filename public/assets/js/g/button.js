/* AI MADE THIS: Do Not Press. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,row,COOKIE,D} = H;
 return {
 button:{t:'Do Not Press', m(s){
  const M=['Hey. It says do not press.','Okay, that was probably an accident.','Please stop.','I am asking nicely.','You are pressing the button.','The button has feelings, you know.','Fine. Nothing happens anyway.','…','Still nothing.','Why are you like this?','Okay, something happens: this message.','I have alerted the squirrels.','The squirrels are on their way.','Just kidding, squirrels cannot read.','You have now pressed it more than most people.','I respect the commitment.','Are you going for a record?','Let me know when you are done.','I will be here. Forever. I am a button.','Fine, here is a secret: there is no secret.','Congratulations, you unlocked: nothing.','I am starting to like you.','Please do not tell the other buttons.','Okay, you win. I am a clicker game now.','🎉 YOU WIN 🎉 (there was no game)'];
  let n=L.g('btn',0); const cnt=el('div',{cls:'gn-sub2'}), msg=el('div',{cls:'gn-msg big'});
  const b=el('button',{cls:'gn-red',type:'button','aria-label':'Do not press',txt:'DO NOT PRESS'});
  const upd=()=>{ msg.textContent=n===0?'Whatever you do, do not press the big red button.':n<=M.length?M[n-1]:['Beep.','Boop.','Still here.','Press #'+n.toLocaleString()+'. Wow.','The button sighs.'][n%5]; cnt.innerHTML='Presses: <b>'+n.toLocaleString()+'</b>'; };
  b.addEventListener('click',()=>{ H.sfx&&H.sfx(n%5===4?'explode':'bad',.6,1+(n%7)*.05); n++; L.s('btn',n); if(window.GNP)GNP.report('button',n); upd(); s.classList.remove('gn-shake'); void s.offsetWidth; if(n%5===0) s.classList.add('gn-shake'); });
  s.append(msg, el('div',{cls:'gn-redw'},[b]), cnt); upd(); return null;
 }}
 };
}); })(); })();
