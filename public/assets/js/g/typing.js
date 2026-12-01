/* AI MADE THIS: Type Like a Robot. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,pos,fmt,fmt1,row,NUT,D} = H;
 return {
 typing:{t:'Type Like a Robot', m(s){
  const T=['The robot tried to write a poem but it only rhymed with beep.','Please do not feed the neural network after midnight.','I asked the AI to make me a sandwich and it drew a picture of one.','Somewhere a server is working very hard so you can see this cat.','The quick brown fox was replaced by a slightly faster fox.','A computer beat me at chess, so I beat it at kickboxing.','Error four oh four: motivation not found.','My smart fridge judges me every time I open it at night.'];
  let i=Math.random()*T.length|0, t0=0, done=false, best=L.g('wpm',0);
  const txt=el('div',{cls:'gn-type'}), inp=el('textarea',{cls:'gn-inp',rows:'2',placeholder:'Start typing…',spellcheck:'false',autocomplete:'off',autocapitalize:'off'}), out=el('div',{cls:'gn-sub2'});
  const load=()=>{ txt.innerHTML=''; T[i].split('').forEach(ch=>txt.append(el('span',{txt:ch}))); txt.children[0].className='cur';
    inp.value=''; t0=0; done=false; inp.disabled=false; out.innerHTML='Best: <b>'+best+' WPM</b> · The AI types at <b>∞ WPM</b> (it cheats)'; setTimeout(()=>inp.focus(),60); };
  inp.addEventListener('input',()=>{ if(done) return; H.sfx&&H.sfx('tick',.6); if(!t0) t0=performance.now(); const v=inp.value, S=txt.children, tgt=T[i]; let ok=0;
   for(let k=0;k<S.length;k++){ const ch=v[k]; if(ch==null) S[k].className=(k===v.length?'cur':''); else if(ch===tgt[k]){S[k].className='ok'; ok++;} else S[k].className='bad'; }
   if(v.length>=tgt.length){ done=true; inp.disabled=true; const mins=(performance.now()-t0)/60000, wpm=Math.round((ok/5)/Math.max(mins,1e-4)), acc=Math.round(ok/tgt.length*100);
    H.sfx&&H.sfx(acc>=90?'win':'blip'); if(window.GNP&&acc>=90&&wpm>=1)GNP.report('typing',wpm); if(acc>=90&&wpm>best){best=wpm;L.s('wpm',best);}
    out.innerHTML='<b>'+wpm+' WPM</b> · '+acc+'% accuracy · '+(wpm>90?'Beep boop, welcome, brother.':wpm>60?'Fast fingers!':wpm>35?'Solidly human.':'Typing with oven mitts?')+' · Best: <b>'+best+'</b>'; } });
  s.append(txt,inp,out,row([['Next sentence ↻',()=>{i=(i+1)%T.length; load();}]])); load(); return null;
 }}
 };
}); })(); })();
