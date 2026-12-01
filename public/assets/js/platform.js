(function(){
 let tries=0;
 function boot(){ if(!window.GN||!GN.H||!window.GNA||!document.querySelector('.gn-grid')){ if(tries++<200) setTimeout(boot,50); return; } if(document.body.classList.contains('elementor-editor-active')||window.GNP) return; init(); }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
 function init(){
  const D=document, A=window.GNA, el=GN.H.el; const PK='gn_player'; const loadP=()=>{ try{ const v=JSON.parse(localStorage.getItem(PK)||'null'); return v&&v.key?v:null; }catch(e){ return null; } }; const saveP=v=>{ try{ v?localStorage.setItem(PK,JSON.stringify(v)):localStorage.removeItem(PK); }catch(e){} }; let user=loadP(); if(user&&!user.name) user=null;
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const CAT={cell:['Primordial','arcade strategy sandbox science biology','Evolve from one cell into an animal.'],lab:['Element Lab','sandbox physics creative','Draw it, burn it, flood it.'],td:['Squirrel Defense','strategy','Tower defense against robot waves.'],space:['Space Nuts','arcade action','Asteroids with a robot saucer.'],c4:['Beat the Bot','vs ai strategy board','Connect Four vs a minimax AI.'],dungeon:['Nut Dungeon','strategy rpg roguelike','Turn-based dungeon crawl.'],rps:['Mind Reader','vs ai quick','Rock paper scissors vs a bot that learns you.'],gravity:['Gravity Garden','sandbox physics toy','Fling planets into orbit.'],clicker:['Nut Clicker','idle','Click the nut. Build an empire.'],circle:['Draw a Perfect Circle','skill quick','How round can you go?'],warp:['Warp Speed','toy chill','Punch it to lightspeed.'],ballpit:['Ball Pit','toy physics','Pour thousands of balls.'],reaction:['Human Reaction Test','skill quick','Click on green.'],hex:['Guess the Hex','puzzle quick skill','Name that color code.'],button:['Do Not Press','toy quick','Seriously. Do not.'],typing:['Type Like a Robot','skill','Typing speed test.'],snake:['Snek','arcade classic','Eat apples, do not bite yourself.'],fortune:['Robot Fortune Cookie','toy quick','Crack open wisdom.'],coin:['Flip 1,000 Coins','toy','Chase the longest streak.'],pixel:['Pixel Painter','creative','Draw pixel art.']};
  const api=async(path,o)=>{ o=o||{}; let url=A.root+path; if(o.params){ url+=(url.indexOf('?')>=0?'&':'?')+new URLSearchParams(o.params).toString(); }
   const h={}; if(o.body) h['Content-Type']='application/json'; const me=loadP(); if(me) h['X-Player-Key']=me.key;
   const r=await fetch(url,{method:o.method||'GET',headers:h,body:o.body?JSON.stringify(o.body):undefined,credentials:'same-origin'}); let d={}; try{ d=await r.json(); }catch(e){}
   if(!r.ok) throw new Error(d.message||('Something went wrong ('+r.status+')')); return d; };
  const refresh=async()=>{ user=loadP(); if(user&&!user.name) user=null; renderAcct(); };
  const fmtS=(g,v)=>{ const u=(A.boards[g]||{}).unit||''; v=+v; if(g==='circle') return v.toFixed(1)+'%'; if(g==='reaction') return Math.round(v)+' ms';
   let s; if(v>=1e6){ const e=Math.floor(Math.log10(v)/3); s=(v/Math.pow(10,3*e)).toFixed(2)+(['','K','M','B','T','Qa','Qi'][e]||'e'+3*e); } else s=Math.round(v).toLocaleString(); return s+' '+u; };
  const ago=t=>{ const ms=Date.now()-Date.parse(String(t).replace(' ','T')+'Z'); const m=Math.round(ms/60000); return m<1?'just now':m<60?m+'m ago':m<1440?Math.round(m/60)+'h ago':Math.round(m/1440)+'d ago'; };
  const dstr=t=>{ const d=new Date(Date.parse(String(t).replace(' ','T')+'Z')); return isNaN(d)?'':d.toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}); };
  const B=(t,f,cls)=>{ const b=el('button',{cls:cls||'gn-btn',type:'button',txt:t}); if(f) b.addEventListener('click',f); return b; };
  /* toast */
  const tEl=el('div',{cls:'gn-t2',role:'status'}); D.body.append(tEl); let tt;
  function toast(m,act){ tEl.innerHTML=''; tEl.append(el('span',{txt:m})); if(act){ tEl.append(B(act[0],()=>{ tEl.classList.remove('on'); act[1](); },'gn-t2b')); } tEl.classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>tEl.classList.remove('on'),act?7000:3800); }
  /* second modal layer */
  const gov=D.querySelector('.gn-ov');
  const t2=el('h2',{cls:'gn-ttl'}), x2=el('button',{cls:'gn-x',type:'button','aria-label':'Close',txt:'×'}), b2=el('div',{cls:'gn-st'});
  const ov2=el('div',{cls:'gn-ov gn-ov2'},[el('div',{cls:'gn-pn',role:'dialog','aria-modal':'true'},[el('div',{cls:'gn-hd'},[t2,x2]),b2])]); D.body.append(ov2);
  const modal=title=>{ t2.textContent=title; b2.innerHTML=''; ov2.classList.add('on'); ov2.scrollTop=0; D.documentElement.classList.add('gn-lock'); return b2; };
  const close2=()=>{ ov2.classList.remove('on'); b2.innerHTML=''; if(!gov.classList.contains('on')) D.documentElement.classList.remove('gn-lock'); };
  x2.addEventListener('click',close2); ov2.addEventListener('click',e=>{ if(e.target===ov2) close2(); });
  ['keydown','keyup'].forEach(t=>window.addEventListener(t,e=>{ if(!ov2.classList.contains('on')) return; if(t==='keydown'&&e.key==='Escape') close2(); e.stopPropagation(); },true));
  /* top-right account area */
  const top=el('div',{cls:'gn-top'}); (D.querySelector('.gn-head')||D.body).append(top);
  D.addEventListener('click',()=>D.querySelectorAll('.gn-menu.on').forEach(m=>m.classList.remove('on')));
  function renderAcct(){ top.innerHTML=''; top.append(B('🏆 Leaderboards',()=>openLeaders(),'gn-pill'));
   if(!user){ top.append(B('✏️ Set your name',()=>openName(),'gn-pill dark')); }
   else { const w=el('div',{css:'position:relative'}), b=B('👤 '+user.name+' ▾',null,'gn-pill dark'), menu=el('div',{cls:'gn-menu'});
    menu.append(el('div',{cls:'who',html:'Playing as <b>'+esc(user.name)+'</b><br><span style="color:#777">Saved on this device only</span>'}));
    const mi=(t,f)=>menu.append(B(t,()=>{ menu.classList.remove('on'); f(); },'gn-mi'));
    mi('📊 My stats',()=>openProfile(user.name)); mi('✏️ Change name',openName); mi('🚪 Forget me on this device',logout);
    b.addEventListener('click',e=>{ e.stopPropagation(); menu.classList.toggle('on'); }); w.append(b,menu); top.append(w); }
   renderV(); }
  /* catalog: search + categories */
  const grid=D.querySelector('.gn-grid'), inner=grid.querySelector(':scope > .e-con-inner')||grid;
  const items=[...inner.children].map(it=>{ const a=it.querySelector('a.gn-tile'); return a?{it,a,g:a.dataset.game}:null; }).filter(Boolean);
  items.forEach(o=>{ if(A.boards[o.g]&&!o.a.querySelector('.gn-rk')) o.a.append(el('span',{cls:'gn-rk',txt:'🏆 Ranked'})); });
  const CH=[['all','All'],['ranked','🏆 Ranked'],['vs ai','🤖 vs AI'],['arcade','Arcade'],['strategy','Strategy'],['sandbox','Sandbox'],['skill','Skill'],['quick','Quick'],['toy','Toys'],['creative','Creative']];
  let cat='all', q='';
  const input=el('input',{type:'search',placeholder:'Search '+items.length+' games…','aria-label':'Search games',autocomplete:'off'});
  const count=el('div',{cls:'gn-count'}), empty=el('div',{cls:'gn-empty',txt:'No games match that. The robot is probably building one right now.'}); empty.style.display='none'; inner.append(empty);
  const chips=el('div',{cls:'gn-chips'}); const CB=CH.map(([k,t])=>{ const b=B(t,()=>{ cat=k; CB.forEach(z=>z.classList.toggle('on',z===b)); apply(); },'gn-chip'+(k==='all'?' on':'')); chips.append(b); return b; });
  function apply(){ const t=q.trim().toLowerCase(); let n=0;
   items.forEach(o=>{ const m=CAT[o.g]||[o.g,'','']; const hay=(m[0]+' '+m[1]+' '+m[2]).toLowerCase(); const okC=cat==='all'||(cat==='ranked'?!!A.boards[o.g]:m[1].split(' ').concat(m[1]).some(z=>z===cat)||m[1].indexOf(cat)>=0);
    const okQ=!t||t.split(/\s+/).every(wd=>hay.indexOf(wd)>=0); const show=okC&&okQ; o.it.style.display=show?'':'none'; if(show) n++; });
   count.textContent=(cat==='all'&&!t)?items.length+' games and counting · '+Object.keys(A.boards).length+' with leaderboards':n+' of '+items.length+' games'; empty.style.display=n?'none':''; }
  input.addEventListener('input',()=>{ q=input.value; apply(); });
  const bar=el('div',{cls:'gn-bar'},[el('div',{cls:'gn-search'},[el('span',{html:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'}),input,el('kbd',{txt:'/'})]),chips,count]);
  const vbar=el('div',{cls:'gn-vbar'}); vbar.style.display='none';
  grid.parentNode.insertBefore(bar,grid); grid.parentNode.insertBefore(vbar,bar);
  D.addEventListener('keydown',e=>{ if(e.key==='/'&&!/INPUT|TEXTAREA/.test((D.activeElement||{}).tagName||'')&&!D.querySelector('.gn-ov.on')){ e.preventDefault(); input.focus(); } });
  function renderV(){ vbar.style.display='none'; }
  /* forms */
  const fld=(label,attrs)=>{ const i=el('input',attrs); return [el('label',{txt:label}),i]; };
  function nameChecker(inp,hint,withAuth){ let tm; inp.addEventListener('input',()=>{ clearTimeout(tm); hint.className='hint'; hint.textContent='Checking…';
   tm=setTimeout(async()=>{ const v=inp.value.trim(); if(!v){ hint.textContent='3–20 letters, numbers, _ or -'; return; } try{ const d=await api('check-name',{auth:!!withAuth,params:{username:v}}); if(inp.value.trim()!==v) return; hint.textContent=(d.ok?'✓ ':'✗ ')+d.message; hint.className='hint '+(d.ok?'ok':'bad'); }catch(e){ hint.textContent=e.message; } },350); }); }
  function openAuth(){ return openName(); }
  function openName(){ const b=modal(user?'Change your name':'Pick a leaderboard name'); const f=el('form',{cls:'gn-f gn-auth'}), err=el('div',{cls:'gn-ferr'});
   const [l,un]=fld('Name',{type:'text',maxlength:'20',autocomplete:'nickname',value:user?user.name:''}), h=el('div',{cls:'hint',txt:'3–20 letters, numbers, _ or -. Shown on the public leaderboards, so skip your real name.'}), sb=el('button',{cls:'gn-btn',type:'submit',txt:user?'Save name':'Start posting scores'});
   nameChecker(un,h,true); f.append(l,un,h,sb,err,el('div',{cls:'hint',css:'text-align:center;margin-top:12px',txt:'No account, no email. The name is tied to this browser, so it stays yours.'})); b.append(f); setTimeout(()=>{ un.focus(); un.select(); },60);
   f.addEventListener('submit',async e=>{ e.preventDefault(); err.textContent=''; sb.disabled=true;
    try{ let cur=loadP(); if(!cur){ cur={key:(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now().toString(36)+String(Math.random()).slice(2)),name:''}; saveP(cur); }
     const d=await api('name',{method:'POST',body:{username:un.value.trim()}}); cur.name=d.user.name; saveP(cur); user=cur; renderAcct(); close2(); toast('✏️ You are now '+user.name+'. Scores will post automatically.'); flushAll(); }
    catch(x){ err.textContent=x.message; const c=loadP(); if(c&&!c.name) saveP(null); } sb.disabled=false; }); }
  function openDelete(){ return logout(); }
  async function logout(){ if(!confirm('Forget your name on this device? Your scores stay on the board, but you will not be able to post as this name again from here.')) return; saveP(null); user=null; renderAcct(); toast('Done. You are playing as a guest.'); }
  async function resend(){}
  /* leaderboards */
  const medal=r=>r===1?'🥇':r===2?'🥈':r===3?'🥉':'#'+r;
  const nameBtn=n=>B(n,()=>openProfile(n),'gn-nm');
  function openLeaders(game){ const b=modal('Leaderboards'); const nav=el('div',{cls:'gn-lbn'}), pane=el('div',{cls:'gn-lbp'}); b.append(el('div',{cls:'gn-lbw'},[nav,pane]));
   const opts=[['hof','🌟 Hall of Fame']].concat(Object.keys(A.boards).map(g=>[g,A.boards[g].label])); const btns={};
   opts.forEach(([k,t])=>{ btns[k]=B(t,()=>show(k),'gn-lbi'); nav.append(btns[k]); });
   async function show(k){ for(const z in btns) btns[z].classList.toggle('on',z===k); pane.innerHTML='<div class="gn-sub2">Loading…</div>';
    try{ if(k==='hof') hof(pane,await api('leaders',{auth:false})); else board(pane,await api('board',{auth:false,params:{game:k,limit:25}})); }catch(e){ pane.innerHTML=''; pane.append(el('div',{cls:'gn-ferr',txt:e.message})); } }
   show(game&&A.boards[game]?game:'hof'); }
  function board(pane,d){ pane.innerHTML='';
   pane.append(el('div',{cls:'gn-h3',txt:d.label}),el('div',{cls:'gn-sub2',css:'text-align:left;margin:0 0 10px',html:(d.order==='min'?'Lower is better. ':d.order==='sum'?'Points add up across wins (Easy 1 · Medium 3 · Hard 10). ':'')+(d.me?'Your best: <b>'+esc(fmtS(d.game,d.me.best))+'</b> · rank <b>#'+d.me.rank+'</b>':user?'No score from you yet. Go set one!':'Type a name to get on this board.')}));
   if(!d.rows.length) pane.append(el('div',{cls:'gn-empty',css:'padding:26px 0',txt:'No scores yet. The #1 spot is wide open. 👑'}));
   else { const tb=el('table',{cls:'gn-tbl'}); tb.innerHTML='<thead><tr><th>Rank</th><th>Player</th><th class="s">Best</th><th class="s">Runs</th></tr></thead>'; const bd=el('tbody');
    d.rows.forEach(r=>{ const tr=el('tr',{cls:user&&r.name===user.name?'me':''}); const nt=el('td'); nt.append(nameBtn(r.name)); tr.append(el('td',{cls:'r',txt:medal(r.rank)}),nt,el('td',{cls:'s',txt:fmtS(d.game,r.best)}),el('td',{cls:'s n',txt:r.runs})); bd.append(tr); }); tb.append(bd); pane.append(tb); }
   pane.append(el('div',{cls:'gn-row',css:'justify-content:flex-start'},[B('▶ Play '+d.label,()=>{ close2(); GN.open(d.game); sync(); })])); }
  function hof(pane,d){ pane.innerHTML='';
   pane.append(el('div',{cls:'gn-cards'},[card(d.totals.players,'players'),card(d.totals.runs,'runs posted'),card(d.champions.length+'/'+Object.keys(A.boards).length,'boards claimed')]));
   pane.append(el('div',{cls:'gn-h3',txt:'👑 Current champions'}));
   if(!d.champions.length) pane.append(el('div',{cls:'gn-sub2',css:'text-align:left',txt:'Nobody yet. Every crown is up for grabs.'}));
   else { const ul=el('ul',{cls:'gn-feed'}); d.champions.forEach(c=>{ const li=el('li'); li.append(el('b',{txt:c.label+': '}),nameBtn(c.name),' · '+fmtS(c.game,c.best)); ul.append(li); }); pane.append(ul); }
   if(d.crowns.length){ pane.append(el('div',{cls:'gn-h3',txt:'Most crowns'})); const ul=el('ul',{cls:'gn-feed'}); d.crowns.forEach((c,i)=>{ const li=el('li'); li.append(medal(i+1)+' ',nameBtn(c.name),' · '+c.crowns+' 👑'); ul.append(li); }); pane.append(ul); }
   if(d.active.length){ pane.append(el('div',{cls:'gn-h3',txt:'Most active'})); const ul=el('ul',{cls:'gn-feed'}); d.active.forEach((a,i)=>{ const li=el('li'); li.append(medal(i+1)+' ',nameBtn(a.name),' · '+(+a.runs).toLocaleString()+' runs across '+a.games+' games'); ul.append(li); }); pane.append(ul); }
   if(d.recent.length){ pane.append(el('div',{cls:'gn-h3',txt:'Fresh personal bests'})); const ul=el('ul',{cls:'gn-feed'}); d.recent.forEach(r=>{ const li=el('li'); li.append(nameBtn(r.name),' hit '+fmtS(r.game,r.score)+' in '+r.label+' · '+ago(r.created)); ul.append(li); }); pane.append(ul); } }
  const card=(v,l)=>el('div',{cls:'gn-card'},[el('b',{txt:typeof v==='number'?v.toLocaleString():v}),el('span',{txt:l})]);
  async function openProfile(name,isMe){ const b=modal(isMe?'My stats':'Player profile'); b.innerHTML='<div class="gn-sub2">Loading…</div>';
   try{ const d=await api('user',{params:{name:isMe&&user?user.name:name}}); isMe=!!(user&&d.name===user.name); b.innerHTML='';
    b.append(el('div',{cls:'gn-pname',txt:d.name||'(no username yet)'}),el('div',{cls:'gn-sub2',css:'margin-top:2px',txt:'Joined '+dstr(d.joined)}));
    const bestRank=d.games.length?Math.min(...d.games.map(g=>g.rank)):null;
    b.append(el('div',{cls:'gn-cards'},[card(d.games_played,'games ranked'),card(d.runs,'runs posted'),card(d.crowns,'👑 crowns'),card(bestRank?'#'+bestRank:'–','best rank')]));
    if(!d.games.length) b.append(el('div',{cls:'gn-empty',css:'padding:18px 0',txt:isMe?'No ranked scores yet. Play a 🏆 Ranked game!':'No ranked scores yet.'}));
    else { const tb=el('table',{cls:'gn-tbl'}); tb.innerHTML='<thead><tr><th>Game</th><th class="s">Best</th><th class="s">Rank</th><th class="s">Runs</th></tr></thead>'; const bd=el('tbody');
     d.games.forEach(g=>{ const tr=el('tr'); const gt=el('td'); gt.append(B(g.label,()=>openLeaders(g.game),'gn-nm')); tr.append(gt,el('td',{cls:'s',txt:fmtS(g.game,g.best)}),el('td',{cls:'s',txt:medal(g.rank)}),el('td',{cls:'s n',txt:g.runs})); bd.append(tr); }); tb.append(bd); b.append(tb); }
    if(isMe) b.append(el('div',{cls:'gn-row'},[B('✏️ Change name',openName),B('🏆 Leaderboards',()=>openLeaders())]));
   }catch(e){ b.innerHTML=''; b.append(el('div',{cls:'gn-ferr',txt:e.message})); } }
  /* per-game leaderboard button inside the game pop-up */
  const lb=B('🏆 Leaderboard',()=>{ const g=location.hash.slice(1); openLeaders(g); },'gn-btn gn-lbbtn');
  function sync(){ const g=location.hash.slice(1), hd=gov.querySelector('.gn-hd'); if(gov.classList.contains('on')&&A.boards[g]){ if(lb.parentNode!==hd) hd.insertBefore(lb,hd.lastElementChild); } else lb.remove(); }
  new MutationObserver(sync).observe(gov,{attributes:true,attributeFilter:['class']});
  /* score reporting */
  const pending={}, timers={}, nudged={}, THROTTLE={clicker:1,button:1,hex:1};
  const merge=(g,a,b)=>{ if(a==null) return b; const o=A.boards[g].order; return o==='min'?Math.min(a,b):o==='sum'?a+b:Math.max(a,b); };
  function report(g,v){ if(!A.boards[g]) return; v=Number(v); if(!isFinite(v)) return; pending[g]=merge(g,pending[g],v);
   if(THROTTLE[g]){ if(!timers[g]) timers[g]=setTimeout(()=>{ timers[g]=null; flush(g); },5000); return; } flush(g); }
  async function flush(g){ if(pending[g]==null) return;
   if(!user){ if(!nudged[g]){ nudged[g]=1; toast('Nice run! Pick a name to put it on the '+A.boards[g].label+' leaderboard.',['Pick a name',openName]); } return; }
   const v=pending[g]; delete pending[g];
   try{ const d=await api('score',{method:'POST',body:{game:g,score:v}}); if(d.pb) toast('🏆 New personal best: '+fmtS(g,d.best)+' · rank #'+d.rank+' on '+A.boards[g].label,['View board',()=>openLeaders(g)]); }
   catch(e){ if(/slow down/i.test(e.message)){ pending[g]=merge(g,pending[g],v); setTimeout(()=>flush(g),3500); } else toast(e.message); } }
  function flushAll(){ Object.keys(pending).forEach(flush); }
  window.GNP={report,openLeaders,openAuth,openProfile,api};
  if(location.hash==='#verified'){ toast('✅ Email verified! Your scores now count.'); try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} refresh(); }
  else if(location.hash==='#verify-failed'){ toast('That verification link is invalid or expired. Sign in and use Resend.'); try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} }
  renderAcct(); apply();
 }
})();