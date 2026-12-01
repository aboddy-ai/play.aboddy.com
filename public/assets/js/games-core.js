(function(chunks, ACG){
 if(window.__GN) return; window.__GN = 1;
 const D = document;
 const el = (t,a,k) => { const e = D.createElement(t); if(a) for(const x in a){ const v = a[x];
   if(x==='cls') e.className = v; else if(x==='html') e.innerHTML = v; else if(x==='txt') e.textContent = v;
   else if(x==='css') e.style.cssText = v; else if(x.slice(0,2)==='on') e.addEventListener(x.slice(2), v); else e.setAttribute(x, v); }
   if(k) [].concat(k).forEach(c => { if(c!=null) e.append(c); }); return e; };
 const L = { g(k,d){ try{ const v = localStorage.getItem('gn_'+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
             s(k,v){ try{ localStorage.setItem('gn_'+k, JSON.stringify(v)); }catch(e){} } };
 const SW = s => Math.min(s.clientWidth || 600, 720);
 const mkc = (s,w,h) => { const c = el('canvas',{cls:'gn-cv'}); const r = Math.min(window.devicePixelRatio||1, 2);
   c.width = w*r; c.height = h*r; c.style.width = w+'px'; c.style.height = h+'px'; c._w = w; c._h = h;
   const x = c.getContext('2d'); x.scale(r,r); s.append(c); return [c,x]; };
 const pos = (c,e) => { const b = c.getBoundingClientRect(); return [(e.clientX-b.left)*c._w/b.width, (e.clientY-b.top)*c._h/b.height]; };
 const NM = {2:'million',3:'billion',4:'trillion',5:'quadrillion',6:'quintillion'};
 const fmt = n => { n = Math.floor(n); if(n < 1e6) return n.toLocaleString(); const e = Math.floor(Math.log10(n)/3); return (n/Math.pow(10,3*e)).toFixed(2)+' '+(NM[e]||'gazillion'); };
 const fmt1 = n => n < 10 ? (Math.round(n*10)/10).toString() : fmt(n);
 const row = (defs, extra) => { const r = el('div',{cls:'gn-row'}); defs.forEach(d => { const b = el('button',{cls:'gn-btn',type:'button',txt:d[0]}); b.addEventListener('click', function(){ d[1].call(b); }); r.append(b); }); if(extra) r.append(extra); return r; };
 const NUT = '<svg viewBox="-60 -72 120 146" aria-hidden="true">'+ACG+'</svg>';
 const COOKIE = '<svg viewBox="0 0 240 150" aria-hidden="true"><g class="l"><path d="M120 38 Q62 16 28 78 Q46 122 120 106 Z" fill="#F4B860" stroke="#C98A2B" stroke-width="5" stroke-linejoin="round"/><path d="M52 74 Q70 50 104 50" stroke="#FCD89A" stroke-width="6" fill="none" stroke-linecap="round"/></g><g class="r"><path d="M120 38 Q178 16 212 78 Q194 122 120 106 Z" fill="#EFA94A" stroke="#C98A2B" stroke-width="5" stroke-linejoin="round"/></g></svg>';
 const H = {el,L,SW,mkc,pos,fmt,fmt1,row,NUT,COOKIE,D};
 const G = {}; chunks.forEach(f => Object.assign(G, f(H)));
 /* Games load on demand from g/<id>.js. M is the manifest (id -> pop-up title). */
 const M = {"cell":"Primordial 🦠","clicker":"Nut Clicker 🌰","reaction":"Human Reaction Test","circle":"Draw a Perfect Circle","ballpit":"Ball Pit","typing":"Type Like a Robot","warp":"Warp Speed","button":"Do Not Press","coin":"Flip 1,000 Coins","hex":"Guess the Hex","fortune":"Robot Fortune Cookie","snake":"Snek","pixel":"Pixel Painter","td":"Squirrel Defense","space":"Space Nuts","c4":"Beat the Bot","lab":"Element Lab","dungeon":"Nut Dungeon","rps":"Mind Reader","gravity":"Gravity Garden"};
 const SRC = (D.currentScript && D.currentScript.src) || '';
 const BASE = SRC.replace(/games-core\.js.*$/, '');
 const QV = (SRC.match(/\?ver=[^&#]*/) || [''])[0];
 const LD = {};
 let want = null, cur = null;
 function reg(f){ Object.assign(G, f(H)); }
 function load(id){
   if(G[id]) return Promise.resolve();
   if(!M[id]) return Promise.reject(new Error('unknown game'));
   if(!LD[id]) LD[id] = new Promise((res, rej) => {
     const s = D.createElement('script'); s.src = BASE + 'g/' + id + '.js' + QV; s.async = true;
     s.onload = () => { if(G[id]) res(); else { delete LD[id]; rej(new Error('empty')); } };
     s.onerror = () => { delete LD[id]; s.remove(); rej(new Error('network')); };
     D.head.append(s);
   });
   return LD[id];
 }

 const ttl = el('h2',{cls:'gn-ttl'});
 const xb = el('button',{cls:'gn-x',type:'button','aria-label':'Close',txt:'×'});
 const st = el('div',{cls:'gn-st'});
 const pn = el('div',{cls:'gn-pn',role:'dialog','aria-modal':'true'},[el('div',{cls:'gn-hd'},[ttl,xb]), st]);
 const ov = el('div',{cls:'gn-ov'},[pn]);
 const toast = el('div',{cls:'gn-toast',role:'status'});
 D.body.append(ov, toast);
 /* ---------- game shell: pause menu, how to play, full screen, phone layout ---------- */
 const hd = pn.firstChild;
 const ICO_EXP = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', ICO_COL = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const mBtn = el('button',{cls:'gn-btn gn-mbtn',type:'button','aria-label':'Pause menu',html:'<span aria-hidden="true">☰</span><span class="gn-bl">Menu</span>'});
 const fBtn = el('button',{cls:'gn-btn gn-fbtn',type:'button','aria-label':'Full screen',html:ICO_EXP});
 hd.insertBefore(mBtn, xb); hd.insertBefore(fBtn, xb);
 const menu = el('div',{cls:'gn-pmenu',role:'dialog','aria-modal':'true','aria-label':'Paused'});
 pn.append(menu);
 let paused = false, held = [], oRAF = null, oCAF = null, ctl = {}, big = false, realFs = false, wake = null, fakeId = 1e9;
 const howCache = {};
 const isPhone = () => innerWidth <= 560 || (matchMedia('(pointer:coarse)').matches && innerWidth <= 1024);
 const inline = () => ov.classList.contains('gn-inline');
 const actG = () => !!(cur && G[cur] && (G[cur].act || G[cur].fit));
 /* Universal pause: hold animation frames while the menu is open. Games can also register pause/resume hooks. */
 function holdFrames(on, drop){
   if(on && !oRAF){
     oRAF = window.requestAnimationFrame; oCAF = window.cancelAnimationFrame;
     window.requestAnimationFrame = cb => { const id = ++fakeId; held.push({id, cb}); return id; };
     window.cancelAnimationFrame = id => { if(id > 1e9) held = held.filter(q => q.id !== id); else oCAF.call(window, id); };
   } else if(!on && oRAF){
     window.requestAnimationFrame = oRAF; window.cancelAnimationFrame = oCAF; oRAF = oCAF = null;
     const q = held; held = []; if(!drop) q.forEach(o => requestAnimationFrame(o.cb));
   }
 }
 function pause(){ if(paused || !cur) return; paused = true; holdFrames(true); try{ ctl.pause && ctl.pause(); }catch(e){} relWake(); musicStop(); }
 function resume(){ if(!paused) return; paused = false; menu.classList.remove('on'); menu.innerHTML = ''; holdFrames(false); try{ ctl.resume && ctl.resume(); }catch(e){} getWake(); musicStart(); }
 function dropPause(){ paused = false; menu.classList.remove('on'); menu.innerHTML = ''; holdFrames(false, true); }
 async function getWake(){ try{ if(!wake && 'wakeLock' in navigator && actG() && !D.hidden){ wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } }catch(e){ wake = null; } }
 function relWake(){ try{ if(wake) wake.release(); }catch(e){} wake = null; }
 function howto(id){
   if(!howCache[id]){ const root = (window.GNA && GNA.root) || '/wp-json/gn/v1/';
     howCache[id] = fetch(root + 'howto?game=' + encodeURIComponent(id), {credentials: 'omit'}).then(r => r.ok ? r.json() : {}).catch(() => ({})); }
   return howCache[id];
 }
 const MB = (html, fn, cls) => { const b = el('button',{cls:'gn-mb' + (cls ? ' ' + cls : ''),type:'button',html}); b.addEventListener('click', fn); return b; };
 function showMenu(view){
   if(!cur || !ov.classList.contains('on')) return;
   pause(); menu.innerHTML = ''; menu.dataset.view = view || 'main';
   const card = el('div',{cls:'gn-mcard'}); menu.append(card); menu.classList.add('on');
   const name = (G[cur] && G[cur].t) || M[cur] || '';
   if(view === 'help'){
     const body = el('div',{cls:'gn-mhelp'},[el('p',{cls:'gn-mmuted',txt:'Loading…'})]);
     const back = MB('← Back', () => showMenu());
     card.append(el('div',{cls:'gn-mtt',txt:'How to play'}), el('div',{cls:'gn-msub',txt:name}), body, el('div',{cls:'gn-mrow'},[back, MB('▶ Resume', resume, 'pri')]));
     const id = cur;
     howto(id).then(d => { if(cur !== id) return; body.innerHTML = '';
       if(d.lead) body.append(el('p',{txt:d.lead}));
       if(d.how && d.how.length){ const ol = el('ol'); d.how.forEach(s => ol.append(el('li',{txt:s}))); body.append(ol); }
       if(d.keys) body.append(el('p',{cls:'gn-mkeys'},[el('b',{txt:'Controls: '}), d.keys]));
       if(G[id] && G[id].help) body.append(el('div',{cls:'gn-mextra',html:G[id].help}));
       if(!body.children.length) body.append(el('p',{txt:'Play around. The robot believes in you.'}));
     });
     setTimeout(() => back.focus({preventScroll:true}), 30);
     return;
   }
   const go = MB('▶ Resume', resume, 'pri');
   card.append(el('div',{cls:'gn-mtt',txt:'Paused'}), el('div',{cls:'gn-msub',txt:name}), go, MB('📖 How to play', () => showMenu('help')),
     MB(big ? ICO_COL + ' Exit full screen' : ICO_EXP + ' Full screen', () => { setBig(!big, true); showMenu(); }),
     el('div',{cls:'gn-mrow'},[MB(AU.on ? '🔊 Sound: on' : '🔇 Sound: off', () => { actx(); setSound(!AU.on); showMenu(); }), MB(AU.mus ? '🎵 Music: on' : '🎵 Music: off', () => { setMusic(!AU.mus); showMenu(); })]));
   if(canInstall()) card.append(MB('📲 Add to home screen', doInstall));
   if(window.GNP && window.GNA && GNA.boards && GNA.boards[cur]) card.append(MB('🏆 Leaderboard', () => GNP.openLeaders(cur)));
   if(window.GNShare) card.append(MB('↗ Share', () => GNShare.show(cur)));
   card.append(MB('🔄 Restart', () => { const id = cur; dropPause(); open(id); }), MB(inline() ? '🎮 All games' : '🚪 Exit game', exitGame));
   setTimeout(() => go.focus({preventScroll:true}), 30);
 }
 function exitGame(){ dropPause(); if(inline()){ location.href = (window.GNS && GNS.hub) || '/'; } else close(); }
 /* Big mode fills the screen. With real=true it also asks the browser for true full screen where that is allowed. */
 function setBig(on, real){
   big = !!on; ov.classList.toggle('gn-big', big); D.documentElement.classList.toggle('gn-biglock', big);
   fBtn.innerHTML = big ? ICO_COL : ICO_EXP; fBtn.setAttribute('aria-label', big ? 'Exit full screen' : 'Full screen');
   const fsEl = D.fullscreenElement || D.webkitFullscreenElement;
   if(big && real && !fsEl){ const rq = ov.requestFullscreen || ov.webkitRequestFullscreen; if(rq){ try{ const p = rq.call(ov); realFs = true; if(p && p.catch) p.catch(() => { realFs = false; }); }catch(e){ realFs = false; } } }
   if(!big && fsEl){ realFs = false; const ex = D.exitFullscreen || D.webkitExitFullscreen; if(ex){ try{ const p = ex.call(D); if(p && p.catch) p.catch(() => {}); }catch(e){} } }
   const tb = st.querySelector('.gn-tapbig'); if(tb && big) tb.remove();
   setTimeout(fit, 80); setTimeout(fit, 400);
 }
 ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => D.addEventListener(ev, () => { if(!(D.fullscreenElement || D.webkitFullscreenElement) && realFs){ realFs = false; if(big) setBig(false); } else setTimeout(fit, 80); }));
 function box(){
   const cs = getComputedStyle(st), pw = st.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
   const vh = window.visualViewport ? visualViewport.height : innerHeight, hh = hd.offsetHeight;
   let h;
   if(big) h = vh - hh - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 2;
   else if(inline()) h = Math.min(vh * .8, pw * .66);
   else h = Math.min(vh - hh - 130, pw * .64);
   return {w: Math.floor(pw), h: Math.floor(Math.max(260, h)), big, phone: isPhone()};
 }
 let rzT;
 function fit(){
   if(!cur) return;
   if(ctl.resize){ try{ ctl.resize(box()); }catch(e){ console.error('[GN]', e); } return; }
   /* Fixed-size canvas games: scale the main canvas up to fill big mode on desktop (input maps through getBoundingClientRect). */
   const c = st.querySelector('.gn-cv'); if(!c || !c._w) return;
   if(big){
     c.style.width = c._w + 'px'; c.style.height = c._h + 'px';
     const cs = getComputedStyle(st), pw = st.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
     const kids = [...st.children].filter(e => e.offsetParent !== null && !/^(absolute|fixed)$/.test(getComputedStyle(e).position));
     const contentH = kids.length ? kids[kids.length - 1].getBoundingClientRect().bottom - kids[0].getBoundingClientRect().top : c.offsetHeight;
     const others = contentH - c.offsetHeight, ah = st.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - others - 8;
     const k = Math.max(isPhone() ? .5 : 1, Math.min(pw / c._w, ah / c._h, 2.2));
     c.style.width = Math.floor(c._w * k) + 'px'; c.style.height = Math.floor(c._h * k) + 'px';
   } else { c.style.width = c._w + 'px'; c.style.height = c._h + 'px'; }
 }
 const landNow = () => !!(cur && G[cur] && G[cur].land) && isPhone() && innerWidth > innerHeight;
 const onRz = () => { clearTimeout(rzT); rzT = setTimeout(() => { ov.classList.toggle('gn-phone', isPhone()); ov.classList.toggle('gn-land', landNow()); const rh = st.querySelector('.gn-rot'); if(rh && innerWidth > innerHeight) rh.remove(); fit(); }, 150); };
 window.addEventListener('orientationchange', onRz);
 window.addEventListener('resize', onRz); if(window.visualViewport) visualViewport.addEventListener('resize', onRz);
 H.box = box; H.on = (k, fn) => { ctl[k] = fn; };
 mBtn.addEventListener('click', () => { if(paused) resume(); else showMenu(); });
 fBtn.addEventListener('click', () => setBig(!big, true));
 menu.addEventListener('click', e => { if(e.target === menu) resume(); });
 window.addEventListener('keydown', e => {
   if(!cur || !ov.classList.contains('on') || D.querySelector('.gn-ov2.on') || pn.querySelector('.gn-shs.on')) return;
   if(paused){ if(e.key === 'Escape'){ e.preventDefault(); if(menu.dataset.view !== 'main') showMenu(); else resume(); } e.stopPropagation(); return; }
   if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); showMenu(); }
 }, true);
 D.addEventListener('visibilitychange', () => { if(D.hidden){ if(cur && ov.classList.contains('on') && !paused && actG()) showMenu(); if(AU.ctx) AU.ctx.suspend().catch(() => {}); } else { if(!paused) getWake(); if(AU.ctx && cur) AU.ctx.resume().catch(() => {}); } });
 function premount(g){
   ov.classList.toggle('gn-phone', isPhone()); ov.classList.toggle('gn-wide', !!g.fit); ov.classList.toggle('gn-fitg', !!g.fit); ov.classList.toggle('gn-land', !!g.land && isPhone() && innerWidth > innerHeight);
   if(isPhone() && !inline() && !big) setBig(true, false);
 }
 function mounted(g){
   if(big) setTimeout(fit, 60);
   if(isPhone() && inline() && !big && !st.querySelector('.gn-tapbig')){
     const b = el('button',{type:'button',txt:'▶ Play full screen'}); const tb = el('div',{cls:'gn-tapbig'},[b]);
     b.addEventListener('click', e => { e.stopPropagation(); tb.remove(); setBig(true, true); }); st.append(tb);
   }
   getWake(); musicStart(); rotHint(g);
 }
 /* ---------- sound: synthesized effects + procedural music (no audio files) ---------- */
 const AU = {ctx: null, out: null, fx: null, mu: null, on: L.g('snd', 1) !== 0, mus: L.g('mus', 1) !== 0, last: {}, seq: null};
 function actx(){
   if(!AU.ctx){ const C = window.AudioContext || window.webkitAudioContext; if(!C) return null;
     try{ AU.ctx = new C(); }catch(e){ return null; }
     AU.out = AU.ctx.createGain(); AU.out.gain.value = AU.on ? 1 : 0; AU.out.connect(AU.ctx.destination);
     AU.fx = AU.ctx.createGain(); AU.fx.gain.value = .45; AU.fx.connect(AU.out);
     AU.mu = AU.ctx.createGain(); AU.mu.gain.value = .11; AU.mu.connect(AU.out); }
   if(AU.ctx.state === 'suspended' && !D.hidden) AU.ctx.resume().catch(() => {});
   return AU.ctx;
 }
 let noiseBuf = null;
 function noise(a){ if(!noiseBuf){ noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = noiseBuf.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = a.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s; }
 /* one voice: {w:wave|'noise', f:start Hz, f2:end Hz, d:seconds, v:volume, at:delay, q:filter Hz} */
 function voice(a, dest, o, t0){
   const t = t0 + (o.at || 0), d = o.d || .1, g = a.createGain(), v = (o.v == null ? .5 : o.v);
   g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.01, d / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
   let src;
   if(o.w === 'noise'){ src = noise(a); const fl = a.createBiquadFilter(); fl.type = o.ft || 'lowpass'; fl.frequency.setValueAtTime(o.f || 2000, t); if(o.f2) fl.frequency.exponentialRampToValueAtTime(Math.max(40, o.f2), t + d); src.connect(fl); fl.connect(g); }
   else { src = a.createOscillator(); src.type = o.w || 'square'; src.frequency.setValueAtTime(o.f, t); if(o.f2) src.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t + d); src.connect(g); }
   g.connect(dest); src.start(t); src.stop(t + d + .02);
 }
 const SFX = {
  click: [{w: 'square', f: 900, f2: 600, d: .03, v: .12}],
  blip: [{w: 'square', f: 660, f2: 990, d: .06, v: .2}],
  tick: [{w: 'sine', f: 1500, d: .02, v: .08}],
  pickup: [{w: 'triangle', f: 880, f2: 1320, d: .07, v: .35}, {w: 'triangle', f: 1320, f2: 1760, d: .07, v: .3, at: .05}],
  bubble: [{w: 'sine', f: 380, f2: 980, d: .07, v: .35}],
  coin: [{w: 'square', f: 988, d: .06, v: .22}, {w: 'square', f: 1319, d: .22, v: .22, at: .06}],
  eat: [{w: 'sine', f: 320, f2: 110, d: .14, v: .55}, {w: 'noise', f: 900, f2: 200, d: .08, v: .2}],
  hurt: [{w: 'sawtooth', f: 240, f2: 70, d: .22, v: .35}, {w: 'noise', f: 1500, f2: 300, d: .15, v: .25}],
  bad: [{w: 'square', f: 140, f2: 110, d: .22, v: .25}],
  shoot: [{w: 'square', f: 1250, f2: 320, d: .09, v: .16}],
  explode: [{w: 'noise', f: 1400, f2: 60, d: .55, v: .6}, {w: 'sine', f: 120, f2: 40, d: .4, v: .5}],
  pop: [{w: 'sine', f: 700, f2: 300, d: .06, v: .35}],
  drop: [{w: 'sine', f: 520, f2: 220, d: .1, v: .4}],
  whoosh: [{w: 'noise', ft: 'bandpass', f: 400, f2: 2400, d: .25, v: .45}],
  power: [{w: 'triangle', f: 400, f2: 1600, d: .3, v: .35}],
  level: [523, 659, 784, 1047].map((f, i) => ({w: 'triangle', f, d: .12, v: .35, at: i * .08})),
  win: [523, 659, 784, 1047, 1319].map((f, i) => ({w: 'square', f, d: i === 4 ? .45 : .12, v: .2, at: i * .09})),
  lose: [440, 349, 262, 196].map((f, i) => ({w: 'sawtooth', f, f2: f * .97, d: i === 3 ? .5 : .16, v: .22, at: i * .15})),
  good: [{w: 'sine', f: 880, d: .08, v: .3}, {w: 'sine', f: 1175, d: .14, v: .3, at: .07}],
  wrong: [{w: 'square', f: 220, d: .09, v: .2}, {w: 'square', f: 165, d: .18, v: .2, at: .09}],
  go: [{w: 'square', f: 1046, d: .16, v: .25}]
 };
 function sfx(name, vol, pitch){
   if(!AU.on || paused || (!AU.ctx && !(navigator.userActivation && navigator.userActivation.hasBeenActive))) return; const a = actx(); if(!a || a.state !== 'running') return;
   const now = a.currentTime, p = SFX[name]; if(!p) return;
   if(AU.last[name] && now - AU.last[name] < .035) return; AU.last[name] = now;
   const k = pitch || 1, vv = vol == null ? 1 : vol;
   p.forEach(o => voice(a, AU.fx, Object.assign({}, o, {f: o.f * k, f2: o.f2 ? o.f2 * k : 0, v: (o.v == null ? .5 : o.v) * vv}), now + .005));
 }
 /* procedural music: a 4-chord loop per mood, scheduled ahead on the audio clock */
 const MOODS = {
  chill: {bpm: 84, root: 57, prog: [[0, 4, 7], [5, 9, 12], [-3, 0, 4], [2, 5, 9]], lead: 'triangle', arp: 2, hat: 0},
  arcade: {bpm: 124, root: 60, prog: [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]], lead: 'square', arp: 1, hat: 1},
  tense: {bpm: 100, root: 57, prog: [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]], lead: 'sawtooth', arp: 1, hat: 1},
  space: {bpm: 70, root: 55, prog: [[0, 4, 7, 11], [-3, 0, 4, 7], [5, 9, 12, 16], [2, 5, 9, 12]], lead: 'sine', arp: 2, hat: 0},
  pond: {bpm: 92, root: 58, prog: [[0, 3, 7, 10], [5, 9, 12], [3, 7, 10], [-2, 2, 5, 9]], lead: 'sine', arp: 1, hat: 0},
  quiz: {bpm: 108, root: 62, prog: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], lead: 'triangle', arp: 2, hat: 1}
 };
 const MOOD = {cell: 'pond', space: 'space', gravity: 'space', warp: 'space', td: 'arcade', snake: 'arcade', clicker: 'arcade', c4: 'quiz', dungeon: 'tense', rps: 'tense', hex: 'quiz', coin: 'quiz', typing: 'quiz'};
 const NOMUSIC = {reaction: 1, circle: 1, button: 1};
 const hz = m => 440 * Math.pow(2, (m - 69) / 12);
 function musicStart(){
   musicStop(); if(!AU.on || !AU.mus || !cur || NOMUSIC[cur] || paused) return;
   if(!AU.ctx && !(navigator.userActivation && navigator.userActivation.hasBeenActive)) return;
   const a = actx(); if(!a || a.state !== 'running') return;
   const M0 = MOODS[MOOD[cur] || 'chill'], st16 = 60 / M0.bpm / 4; let seed = 0; for(const ch of cur) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
   const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
   const pat = Array.from({length: 16}, () => rnd()), S = {step: 0, next: a.currentTime + .08, bar: 0};
   AU.mu.gain.cancelScheduledValues(a.currentTime); AU.mu.gain.setValueAtTime(.0001, a.currentTime); AU.mu.gain.linearRampToValueAtTime(.11, a.currentTime + 1.2);
   S.iv = setInterval(() => {
     if(!AU.ctx || AU.ctx.state !== 'running') return;
     while(S.next < AU.ctx.currentTime + .2){
       const ch = M0.prog[S.bar % M0.prog.length], t = S.next, s = S.step;
       if(s === 0){ ch.forEach((n, i) => voice(AU.ctx, AU.mu, {w: 'sine', f: hz(M0.root + n), d: st16 * 15, v: .12 - i * .02}, t)); }
       if(s % 8 === 0) voice(AU.ctx, AU.mu, {w: 'triangle', f: hz(M0.root - 12 + ch[0]), d: st16 * 6, v: .5}, t);
       if(s % (M0.arp * 2) === 0){ const n = ch[(s / (M0.arp * 2) + (pat[s] > .5 ? 1 : 0)) % ch.length] + (pat[(s + 3) % 16] > .7 ? 12 : 0); voice(AU.ctx, AU.mu, {w: M0.lead, f: hz(M0.root + 12 + n), d: st16 * 1.6, v: M0.lead === 'sine' ? .32 : .14}, t); }
       if(M0.hat && s % 4 === 2) voice(AU.ctx, AU.mu, {w: 'noise', ft: 'highpass', f: 7000, d: .04, v: .12}, t);
       S.next += st16; S.step = (s + 1) % 16; if(S.step === 0) S.bar++;
     }
   }, 40);
   AU.seq = S;
 }
 function musicStop(){ if(AU.seq){ clearInterval(AU.seq.iv); AU.seq = null; } if(AU.ctx && AU.mu){ const t = AU.ctx.currentTime; AU.mu.gain.cancelScheduledValues(t); AU.mu.gain.setTargetAtTime(.0001, t, .08); } }
 function setSound(on){ AU.on = !!on; L.s('snd', AU.on ? 1 : 0); if(AU.out && AU.ctx) AU.out.gain.setTargetAtTime(AU.on ? 1 : 0, AU.ctx.currentTime, .03); sndIcon(); if(AU.on && !paused) musicStart(); else musicStop(); }
 function setMusic(on){ AU.mus = !!on; L.s('mus', AU.mus ? 1 : 0); if(AU.mus && !paused) musicStart(); else musicStop(); }
 const ICO_SND = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
 const ICO_MUTE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
 const sBtn = el('button',{cls:'gn-btn gn-sbtn',type:'button'}); hd.insertBefore(sBtn, fBtn);
 function sndIcon(){ sBtn.innerHTML = AU.on ? ICO_SND : ICO_MUTE; sBtn.setAttribute('aria-label', AU.on ? 'Mute sound' : 'Turn sound on'); }
 sndIcon();
 sBtn.addEventListener('click', () => { actx(); setSound(!AU.on); });
 /* browsers only allow audio after a tap or key press */
 const unlock = () => { const was = AU.ctx && AU.ctx.state === 'running'; const a = actx(); if(a && !was && cur && !paused) setTimeout(() => { if(!AU.seq) musicStart(); }, 60); };
 ['pointerdown', 'keydown', 'touchend'].forEach(ev => window.addEventListener(ev, unlock, {capture: true, passive: true}));
 /* UI clicks inside a game get a soft click */
 st.addEventListener('click', e => { if(e.target.closest && e.target.closest('button')) sfx('click', .8); }, true);
 menu.addEventListener('click', e => { if(e.target.closest && e.target.closest('button')) { const was = paused; paused = false; sfx('click', .8); paused = was; } }, true);
 H.sfx = sfx;

 /* ---------- gamepads ---------- */
 const RAF0 = window.requestAnimationFrame.bind(window);
 const PAD = {on: false, dirs: {}, btn: {}, x: 0, y: 0, rep: 0};
 const DIRK = {u: 'ArrowUp', d: 'ArrowDown', l: 'ArrowLeft', r: 'ArrowRight'};
 const keyEv = (type, key) => D.dispatchEvent(new KeyboardEvent(type, {key, code: key === ' ' ? 'Space' : key, bubbles: true, cancelable: true}));
 function navRoot(){ if(!ov.classList.contains('on')) return null; if(menu.classList.contains('on')) return menu; return D.querySelector('.gn-ov2.on') || st.querySelector('.gn-cello.on') || null; }
 function navMove(root, dir){ const els = [...root.querySelectorAll('button, a[href], input, select')].filter(e => e.offsetParent !== null && !e.disabled);
   if(!els.length) return; let i = els.indexOf(D.activeElement); i = i < 0 ? 0 : (i + dir + els.length) % els.length; els[i].focus(); }
 function padPoll(){
   if(!PAD.on) return;
   const gp = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean);
   if(gp){
     const b = i => !!(gp.buttons[i] && gp.buttons[i].pressed), ax = i => gp.axes[i] || 0;
     const x0 = ax(0), y0 = ax(1), dead = .22;
     PAD.x = Math.abs(x0) > dead ? x0 : 0; PAD.y = Math.abs(y0) > dead ? y0 : 0;
     const dirs = {u: b(12) || y0 < -.5, d: b(13) || y0 > .5, l: b(14) || x0 < -.5, r: b(15) || x0 > .5};
     const btn = {}; [0, 1, 2, 3, 4, 5, 8, 9].forEach(i => btn[i] = b(i));
     const root = navRoot(), now = performance.now();
     if(root){
       ['u', 'd', 'l', 'r'].forEach(k => { const fresh = dirs[k] && !(PAD.nav || {})[k], held = dirs[k] && now > PAD.rep; if(fresh || held){ navMove(root, k === 'u' || k === 'l' ? -1 : 1); PAD.rep = now + (fresh ? 380 : 140); } });
       if(btn[0] && !PAD.btn[0]){ const ae = D.activeElement; if(ae && root.contains(ae) && ae.click) ae.click(); else navMove(root, 0); }
       if((btn[1] && !PAD.btn[1]) || (btn[9] && !PAD.btn[9])) keyEv('keydown', 'Escape');
       Object.keys(PAD.dirs).forEach(k => { if(PAD.dirs[k]) keyEv('keyup', DIRK[k]); }); PAD.dirs = {}; PAD.nav = dirs;
     } else if(ov.classList.contains('on') && cur){
       ['u', 'd', 'l', 'r'].forEach(k => { if(dirs[k] !== !!PAD.dirs[k]) keyEv(dirs[k] ? 'keydown' : 'keyup', DIRK[k]); });
       PAD.dirs = dirs; PAD.nav = {};
       const map = Object.assign({0: ' ', 2: 'e', 8: 'Escape', 9: 'Escape'}, (G[cur] && G[cur].pad) || {});
       Object.keys(map).forEach(i => { if(btn[i] && !PAD.btn[i]) keyEv('keydown', map[i]); else if(!btn[i] && PAD.btn[i] && map[i] !== 'Escape') keyEv('keyup', map[i]); });
     }
     PAD.btn = btn;
   }
   RAF0(padPoll);
 }
 window.addEventListener('gamepadconnected', () => { if(!PAD.on){ PAD.on = true; RAF0(padPoll); } say('🎮 Controller connected'); });
 window.addEventListener('gamepaddisconnected', () => { const any = [...(navigator.getGamepads ? navigator.getGamepads() : [])].some(Boolean); if(!any) PAD.on = false; });

 /* ---------- rotation hint for wide games on phones ---------- */
 const rotSeen = {};
 function rotHint(g){
   const old = st.querySelector('.gn-rot'); if(old) old.remove();
   if(!g || !g.land || !isPhone() || innerWidth > innerHeight || rotSeen[cur]) return;
   rotSeen[cur] = 1;
   const x2 = el('button',{type:'button','aria-label':'Dismiss',txt:'×'}), h2 = el('div',{cls:'gn-rot',role:'status'},[el('span',{txt:'↻ Turn your phone sideways for a bigger game'}), x2]);
   x2.addEventListener('click', e => { e.stopPropagation(); h2.remove(); }); st.append(h2); setTimeout(() => h2.remove(), 7000);
 }

 /* ---------- add to home screen ---------- */
 let installEv = null;
 window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; });
 window.addEventListener('appinstalled', () => { installEv = null; say('📲 Added to your home screen'); });
 const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches) || navigator.standalone === true;
 const isIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
 const canInstall = () => !standalone() && (!!installEv || isIOS());
 function doInstall(){
   if(installEv){ const e = installEv; installEv = null; e.prompt(); if(e.userChoice) e.userChoice.then(() => showMenu()).catch(() => {}); return; }
   menu.innerHTML = ''; const card = el('div',{cls:'gn-mcard'}); menu.append(card);
   card.append(el('div',{cls:'gn-mtt',txt:'Add to home screen'}), el('div',{cls:'gn-mhelp'},[el('ol',{},[el('li',{html:'Tap the <b>Share</b> button in Safari (the square with an arrow).'}), el('li',{html:'Scroll down and tap <b>Add to Home Screen</b>.'}), el('li',{html:'Tap <b>Add</b>. AI MADE THIS opens full screen like an app.'})])]), MB('← Back', () => showMenu()));
 }
 let clean = null, last = null, tt;
 function stop(){ if(clean){ try{ clean(); }catch(e){} } clean = null; ctl = {}; }
 function open(id){ const g = G[id];
   if(!g){ if(!M[id]) return; dropPause(); stop(); want = id; cur = id; ttl.textContent = M[id]; st.className = 'gn-st';
     st.innerHTML = '<div class="gn-loading" role="status">Loading…</div>';
     ov.classList.add('on'); D.documentElement.classList.add('gn-lock');
     try{ history.replaceState(null,'','#'+id); }catch(e){}
     load(id).then(() => { if(want === id && ov.classList.contains('on')) open(id); },
       () => { if(want === id) st.innerHTML = '<div class="gn-loading">Could not load this game. Check your connection and try again.</div>'; });
     return; }
   dropPause(); want = id; cur = id; stop(); ttl.textContent = g.t; st.innerHTML = ''; st.className = 'gn-st';
   ov.classList.add('on'); D.documentElement.classList.add('gn-lock'); ov.scrollTop = 0;
   premount(g);
   try{ clean = g.m(st) || null; }catch(e){ console.error('[GN]', e); st.textContent = 'The robot broke this one. Oops.'; }
   mounted(g);
   xb.focus({preventScroll:true});
   try{ history.replaceState(null,'','#'+id); }catch(e){} }
 function close(){ dropPause(); musicStop(); if(big) setBig(false); relWake(); want = null; cur = null; stop(); ov.classList.remove('gn-wide', 'gn-fitg', 'gn-phone', 'gn-land'); ov.classList.remove('on'); D.documentElement.classList.remove('gn-lock'); st.innerHTML = '';
   try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} if(last) last.focus({preventScroll:true}); }
 function say(m){ toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 3200); }
 const editing = () => D.body.classList.contains('elementor-editor-active');
 D.addEventListener('click', e => {
   const t = e.target.closest && e.target.closest('.gn-tile');
   if(t){ e.preventDefault(); if(editing()) return; last = t; open(t.dataset.game); return; }
   const s = e.target.closest && e.target.closest('.gn-subbtn');
   if(s){ e.preventDefault(); say(['Subscribed! Just kidding, I am a robot. I do not have a mailing list.','Beep boop. Your email has been added to the void.','New stuff arrives whenever the AI gets bored. So, constantly.'][Math.random()*3|0]); }
 });
 xb.addEventListener('click', close);
 ov.addEventListener('click', e => { if(e.target === ov) close(); });
 const h = location.hash.slice(1); if(h && (G[h] || M[h]) && !editing()) setTimeout(() => open(h), 300);
 window.GN = {open, close, games: G, H, reg, load, list: M, cur: () => cur, menu: v => showMenu(v), isPaused: () => paused, big: on => setBig(on, true), sfx, pad: () => ({x: PAD.x, y: PAD.y, on: PAD.on})};
 /* Warm the game file while the pointer is on its tile, so the click opens instantly. */
 const pre = e => { const t = e.target.closest && e.target.closest('.gn-tile'); if(t && M[t.dataset.game] && !editing()) load(t.dataset.game).catch(() => {}); };
 D.addEventListener('pointerover', pre, {passive: true}); D.addEventListener('touchstart', pre, {passive: true}); D.addEventListener('focusin', pre);
})([],"<line x1=\"0\" y1=\"-64\" x2=\"5\" y2=\"-50\" stroke=\"#5B3715\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-40 -18 Q-40 50 0 68 Q40 50 40 -18 Z\" fill=\"#C0702F\"/><path d=\"M-26 -8 Q-24 34 -2 50\" stroke=\"#E39A57\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M-52 -14 Q-52 -54 0 -54 Q52 -54 52 -14 Q0 -2 -52 -14Z\" fill=\"#7B4A1E\"/><path d=\"M-38 -42 L-24 -12 M-18 -52 L-6 -9 M4 -54 L14 -8 M24 -50 L34 -12 M-46 -24 L44 -44 M-30 -48 L50 -30\" stroke=\"#5B3715\" stroke-width=\"3\" opacity=\".45\"/><circle cx=\"-13\" cy=\"16\" r=\"5.5\" fill=\"#2b1a0a\"/><circle cx=\"13\" cy=\"16\" r=\"5.5\" fill=\"#2b1a0a\"/><circle cx=\"-11\" cy=\"14\" r=\"1.8\" fill=\"#fff\"/><circle cx=\"15\" cy=\"14\" r=\"1.8\" fill=\"#fff\"/><path d=\"M-10 31 Q0 40 10 31\" stroke=\"#2b1a0a\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"-24\" cy=\"28\" rx=\"6\" ry=\"3.5\" fill=\"#E8828A\" opacity=\".6\"/><ellipse cx=\"24\" cy=\"28\" rx=\"6\" ry=\"3.5\" fill=\"#E8828A\" opacity=\".6\"/>");