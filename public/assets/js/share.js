/* AI MADE THIS: share button in every game pop-up, plus a small "share your score" chip after a new personal best. */
(function(){
 var tries = 0;
 function boot(){
  if(!window.GN || !window.GNS || !window.GNSH || !document.querySelector('.gn-ov:not(.gn-ov2) .gn-hd')){ if(tries++ < 200) setTimeout(boot, 50); return; }
  if(document.body.classList.contains('elementor-editor-active')) return;
  init();
 }
 if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

 function init(){
  var D = document, S = window.GNS, C = window.GNSH, el = GN.H.el;
  var ov = D.querySelector('.gn-ov:not(.gn-ov2)'), pn = ov.querySelector('.gn-pn'), hd = ov.querySelector('.gn-hd'), xb = hd.querySelector('.gn-x');
  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function cur(){ var g = GN.cur ? GN.cur() : location.hash.slice(1); if(!g || !S.urls[g]) g = S.game || ''; return S.urls[g] ? g : ''; }
  function name(g){ return (C.names && C.names[g]) || 'this game'; }
  function link(g, src){ return S.urls[g] + '?utm_source=' + src + '&utm_medium=social&utm_campaign=share'; }
  function fmtv(v){ return (+v).toLocaleString('en-US', {maximumFractionDigits: 1}); }
  function scoreText(g, v){
   var b = (window.GNA && GNA.boards && GNA.boards[g]) || {}, n = name(g);
   switch(g){
    case 'reaction': return 'My reaction time is ' + fmtv(v) + ' ms. Can you beat it?';
    case 'circle': return 'I drew a ' + fmtv(v) + '% perfect circle. Can you beat it?';
    case 'typing': return 'I type ' + fmtv(v) + ' WPM. Can you beat it?';
    case 'c4': return 'I beat the Connect Four bot on ' + ({1: 'Easy', 3: 'Medium', 10: 'Hard'}[v] || 'Hard') + '. Can you?';
    case 'rps': return 'I won ' + fmtv(v) + ' rounds against the rock paper scissors mind reader. Can you beat it?';
    default: return 'I got ' + fmtv(v) + (b.unit ? ' ' + b.unit : ' points') + ' in ' + n + '. Can you beat it?';
   }
  }
  function playText(g){ return 'Play ' + name(g) + ', a free browser game on ' + C.site + '.'; }

  /* ---- share sheet ---- */
  var sheet = el('div', {cls: 'gn-shs', role: 'dialog', 'aria-label': 'Share'}), open = false, lastFocus = null;
  pn.append(sheet);
  function hide(){ if(!open) return; open = false; sheet.classList.remove('on'); sheet.innerHTML = ''; if(lastFocus) try{ lastFocus.focus({preventScroll: true}); }catch(e){} }
  function copy(txt){
   if(navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt);
   return new Promise(function(res, rej){ var t = el('textarea', {css: 'position:fixed;left:-9999px'}); t.value = txt; D.body.append(t); t.select(); try{ D.execCommand('copy') ? res() : rej(); }catch(e){ rej(e); } t.remove(); });
  }
  function show(g, text){
   if(!g) return;
   var e = encodeURIComponent;
   if(navigator.share && matchMedia('(pointer:coarse)').matches){
    navigator.share({title: name(g) + ' | ' + C.site, text: text, url: link(g, 'native')}).catch(function(){});
    return;
   }
   lastFocus = D.activeElement; sheet.innerHTML = '';
   var close = el('button', {cls: 'gn-shx', type: 'button', 'aria-label': 'Close', txt: '\u00D7'});
   close.addEventListener('click', hide);
   var msg = el('div', {cls: 'gn-shm', txt: text});
   var row = el('div', {cls: 'gn-shr'});
   function add(label, href, src){
    var a = el('a', {cls: 'gn-btn', href: href, target: '_blank', rel: 'noopener', txt: label});
    row.append(a); return a;
   }
   var cp = el('button', {cls: 'gn-btn', type: 'button', txt: '\uD83D\uDD17 Copy link'});
   cp.addEventListener('click', function(){ copy(text + ' ' + link(g, 'copy')).then(function(){ cp.textContent = '\u2705 Copied'; }, function(){ cp.textContent = 'Copy failed'; }); });
   row.append(cp);
   add('X', 'https://x.com/intent/post?text=' + e(text) + '&url=' + e(link(g, 'x')));
   add('Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + e(link(g, 'facebook')));
   add('Reddit', 'https://www.reddit.com/submit?url=' + e(link(g, 'reddit')) + '&title=' + e(text));
   add('WhatsApp', 'https://wa.me/?text=' + e(text + ' ' + link(g, 'whatsapp')));
   add('Email', 'mailto:?subject=' + e(name(g) + ' | ' + C.site) + '&body=' + e(text + '\n\n' + link(g, 'email')));
   if(navigator.share){ var ns = el('button', {cls: 'gn-btn', type: 'button', txt: 'More\u2026'}); ns.addEventListener('click', function(){ navigator.share({title: name(g), text: text, url: link(g, 'native')}).catch(function(){}); }); row.append(ns); }
   sheet.append(close, el('div', {cls: 'gn-sht', txt: 'Share ' + name(g)}), msg, row);
   sheet.classList.add('on'); open = true;
   setTimeout(function(){ cp.focus({preventScroll: true}); }, 30);
  }
  D.addEventListener('keydown', function(e){ if(open && e.key === 'Escape'){ e.stopImmediatePropagation(); hide(); } }, true);
  D.addEventListener('click', function(e){ if(open && !sheet.contains(e.target) && !(e.target.closest && e.target.closest('.gn-shbtn,.gn-sc'))) hide(); }, true);

  /* ---- header button ---- */
  var btn = el('button', {cls: 'gn-btn gn-shbtn', type: 'button', 'aria-label': 'Share this game', html: ICON + '<span>Share</span>'});
  btn.addEventListener('click', function(){ if(open){ hide(); return; } var g = cur(); show(g, playText(g)); });
  hd.insertBefore(btn, xb);
  new MutationObserver(function(){ if(!ov.classList.contains('on')){ hide(); chipOff(); } }).observe(ov, {attributes: true, attributeFilter: ['class']});

  /* ---- score chip after a new personal best ---- */
  var EVENT = {cell: 1, reaction: 1, circle: 1, typing: 1, snake: 1, space: 1, c4: 1, dungeon: 1, rps: 1};
  var chip = el('div', {cls: 'gn-sc', role: 'status'}), ct = null, lastChip = 0;
  pn.append(chip);
  function chipOff(){ chip.classList.remove('on'); clearTimeout(ct); }
  function best(g, v){
   var k = 'gn_shb_' + g, b = (window.GNA && GNA.boards && GNA.boards[g]) || {}, old = null;
   try{ old = JSON.parse(localStorage.getItem(k)); }catch(e){}
   var better = old === null || (b.order === 'min' ? v < old : v > old);
   if(better) try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){}
   return better;
  }
  function onScore(g, v){
   v = Number(v);
   if(!EVENT[g] || !isFinite(v) || v <= 0 || !S.urls[g]) return;
   if(!best(g, v)) return;
   var now = Date.now(); if(now - lastChip < 15000) return; lastChip = now;
   var text = scoreText(g, v);
   chip.innerHTML = '';
   var go = el('button', {cls: 'gn-btn', type: 'button', html: ICON + '<span>Share score</span>'});
   go.addEventListener('click', function(){ chipOff(); show(g, text); });
   var x = el('button', {cls: 'gn-scx', type: 'button', 'aria-label': 'Dismiss', txt: '\u00D7'});
   x.addEventListener('click', chipOff);
   chip.append(el('span', {txt: '\uD83C\uDF89 New best!'}), go, x);
   chip.classList.add('on'); clearTimeout(ct); ct = setTimeout(chipOff, 9000);
  }
  var hooks = 0;
  (function hook(){
   if(!window.GNP || typeof GNP.report !== 'function'){ if(hooks++ < 200) setTimeout(hook, 100); return; }
   if(GNP.__share) return;
   var orig = GNP.report;
   GNP.report = function(g, v){ var r; try{ r = orig.apply(this, arguments); } finally { try{ onScore(g, v); }catch(e){} } return r; };
   GNP.__share = 1;
  })();
  window.GNShare = {show: function(g, t){ g = g || cur(); show(g, t || playText(g)); }};
 }
})();
