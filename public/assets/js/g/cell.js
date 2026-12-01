/* AI MADE THIS: Primordial. A cell-evolution survival game in a drop of pond water. Loaded on demand by games-core.js. */
(function(){ var n = 0; (function go(){ if(!window.GN || !GN.reg){ if(n++ < 200) setTimeout(go, 30); return; } GN.reg(function(H){
 const {el,L,SW,mkc,D} = H;
 const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), cl = (v, a, b) => v < a ? a : v > b ? b : v, pick = a => a[Math.random() * a.length | 0];
 const WW = 4200, WH = 3000, WIN_LV = 20;

 /* ---------- stages ---------- */
 const STAGES = [
  {n: 'Prokaryote', lv: 1, ico: '🦠', txt: 'You are a single bacterium in a drop of pond water: a membrane, a loop of DNA and some ribosomes. No nucleus. You cannot eat other cells yet, so absorb molecules to grow. At this size water feels as thick as honey, so the moment you stop swimming, you stop.'},
  {n: 'Eukaryote', lv: 5, ico: '🧫', txt: 'You swallowed another bacterium and it did not get digested. It moved in and became your first mitochondrion. Your DNA now sits inside a nucleus, and you can wrap your membrane around smaller cells and eat them (phagocytosis). This merger happened about 2 billion years ago and every animal and plant descends from it.'},
  {n: 'Colony', lv: 10, ico: '🫧', txt: 'Your daughter cells stopped drifting apart. Like Volvox, you are now a colony of cells that share food and swim together. There is a catch: every one of those cells keeps dividing, and a cell with damaged DNA can start dividing out of control. That is cancer, and it only exists because you became multicellular. Watch the Tumor bar.'},
  {n: 'Organism', lv: 15, ico: '🪱', txt: 'Your cells specialized. Some swim, some digest, some sense light. You are a tiny animal now, about the size of a rotifer, and the big hunters of the pond have noticed you. Reach level ' + WIN_LV + ' to grow out of the microscope.'}
 ];
 const stageOf = lv => lv >= 15 ? 3 : lv >= 10 ? 2 : lv >= 5 ? 1 : 0;

 /* ---------- evolution tree (bought with DNA points) ---------- */
 const BR = {met: ['Metabolism', '#F4B400', '⚡'], body: ['Body', '#3BB6E8', '🌀'], gen: ['Genome', '#A26BFF', '🧬']};
 const TREE = [
  {id: 'm_gly', br: 'met', p: [1, 0], c: 2, n: 'Better Glycolysis', e: 'Sugar gives 50% more ATP.', s: 'Glycolysis splits one glucose into two pyruvates for a net 2 ATP. Every living cell on Earth runs it.', fx: t => { t.sugar *= 1.5; }},
  {id: 'm_tra', br: 'met', p: [0, 1], c: 2, r: ['m_gly'], n: 'Membrane Transporters', e: 'Grab molecules from 60% further away.', s: 'Protein channels and pumps in the membrane pull nutrients in that would never cross the fatty layer on their own.', fx: t => { t.pick *= 1.6; }},
  {id: 'm_mit', br: 'met', p: [1, 1], c: 5, r: ['m_gly'], st: 1, n: 'Mitochondria', e: 'All ATP gains x1.7 and +60 max ATP, but they leak DNA-damaging radicals.', s: 'Aerobic respiration squeezes about 30 ATP out of a glucose instead of 2. The price: electrons escape and make reactive oxygen species that damage DNA.', fx: t => { t.atpGain *= 1.7; t.atpMax += 60; t.leak += .22; }},
  {id: 'm_fer', br: 'met', p: [2, 1], c: 3, r: ['m_gly'], n: 'Fermentation', e: 'Burn 20% less ATP, and make extra ATP in the dark depths.', s: 'With little oxygen, yeast and bacteria ferment sugar into alcohol or lactic acid to keep making ATP.', fx: t => { t.drain *= .8; t.ferment = 1; }},
  {id: 'm_chl', br: 'met', p: [0, 2], c: 5, r: ['m_tra'], st: 1, n: 'Chloroplasts', e: 'Make ATP from sunlight. Stronger near the surface.', s: 'Engulf a cyanobacterium and keep it alive: now light makes your sugar. That is exactly how algae and plants got chloroplasts.', fx: t => { t.photo = 1; }},
  {id: 'm_cat', br: 'met', p: [1, 2], c: 3, r: ['m_mit'], n: 'Catalase', e: 'Free radicals do 65% less damage and mitochondrial leak drops 70%.', s: 'Catalase turns hydrogen peroxide into water and oxygen. It is one of the fastest enzymes known, handling millions of molecules per second.', fx: t => { t.rosIn *= .35; t.leak *= .3; }},
  {id: 'm_lip', br: 'met', p: [2, 2], c: 3, r: ['m_fer'], n: 'Lipid Droplets', e: '+40 max membrane and starving hurts half as much.', s: 'Fat packs more than twice the energy of sugar per gram, so stored droplets carry a cell through famine.', fx: t => { t.hpMax += 40; t.starve *= .5; }},

  {id: 'b_fla', br: 'body', p: [0, 0], c: 2, n: 'Flagellum', e: 'Swim 35% faster.', s: 'A rotary motor spins a protein whip at up to 100,000 rpm. Some bacteria swim 50 body lengths per second.', fx: t => { t.spd *= 1.35; }},
  {id: 'b_eye', br: 'body', p: [1, 0], c: 2, n: 'Eyespot', e: 'See further and get arrows pointing at hunters off screen.', s: 'Euglena has a red pigment spot that shades a light sensor, so it can tell which way the light is coming from.', fx: t => { t.vision = 1; }},
  {id: 'b_wal', br: 'body', p: [2, 0], c: 3, n: 'Cell Wall', e: 'Predators digest you 35% slower, but you are 5% slower.', s: 'A rigid shell of peptidoglycan (bacteria) or cellulose (algae). Tough to digest, but heavy.', fx: t => { t.armor *= .65; t.spd *= .95; }},
  {id: 'b_cil', br: 'body', p: [0, 1], c: 3, r: ['b_fla'], n: 'Cilia', e: '+12% speed, sharper turns and dashes cost 40% less.', s: 'Thousands of tiny hairs beating in waves. Paramecium swims this way, and so do the cells lining your lungs.', fx: t => { t.spd *= 1.12; t.accel *= 1.4; t.dashCost *= .6; }},
  {id: 'b_pse', br: 'body', p: [1, 1], c: 3, st: 1, n: 'Pseudopods', e: 'Engulf cells closer to your own size.', s: 'Amoebas push out arms of cytoplasm to wrap around prey and pull it inside. White blood cells still do this today.', fx: t => { t.engulf = 1.05; t.pick *= 1.1; }},
  {id: 'b_tri', br: 'body', p: [2, 1], c: 4, r: ['b_wal'], n: 'Trichocysts', e: 'Predators that touch you get stung and back off.', s: 'Paramecium fires barbed threads from pockets in its surface when something grabs it.', fx: t => { t.spikes = 1; }},
  {id: 'b_spe', br: 'body', p: [1, 2], c: 6, r: ['b_pse'], st: 2, n: 'Cell Specialization', e: '+30% growth and +50 max membrane.', s: 'In a colony, some cells give up dividing to do one job. Volvox has swimming cells and separate reproductive cells.', fx: t => { t.bio *= 1.3; t.hpMax += 50; }},

  {id: 'g_rep', br: 'gen', p: [1, 0], c: 2, n: 'DNA Repair', e: 'Repair DNA damage twice as fast.', s: 'Repair enzymes cut out damaged DNA letters and rebuild them using the intact second strand as a template.', fx: t => { t.repair *= 2; }},
  {id: 'g_pig', br: 'gen', p: [2, 0], c: 2, n: 'Carotenoid Pigments', e: 'UV near the surface does 80% less damage.', s: 'Orange and red pigments soak up UV light and quench free radicals. They are why some pond algae look red.', fx: t => { t.uvIn *= .2; }},
  {id: 'g_cri', br: 'gen', p: [0, 1], c: 4, r: ['g_rep'], n: 'CRISPR', e: 'Immune to phage viruses. Destroying one gives 1 DNA.', s: 'Bacteria save snippets of virus DNA and use Cas proteins to cut any matching invader. Scientists borrowed it for gene editing.', fx: t => { t.phageImm = 1; }},
  {id: 'g_mmr', br: 'gen', p: [1, 1], c: 3, r: ['g_rep'], n: 'Mismatch Repair', e: 'Take 30% less DNA damage from everything.', s: 'Proofreading proteins scan freshly copied DNA and fix mismatched letters before they become permanent.', fx: t => { t.dmgIn *= .7; }},
  {id: 'g_hyp', br: 'gen', p: [2, 1], c: 3, r: ['g_rep'], n: 'Hypermutation', e: 'Mutate 3x as often and get +1 DNA per nucleotide, but take 15% more damage.', s: 'Stressed bacteria switch on sloppy DNA polymerases on purpose. Most changes hurt, but a few save the population.', fx: t => { t.mutRate *= 3; t.dnaBonus += 1; t.dmgIn *= 1.15; }},
  {id: 'g_p53', br: 'gen', p: [1, 2], c: 5, r: ['g_mmr'], n: 'Tumor Suppressor p53', e: 'Tumors grow 70% slower.', s: 'p53 halts any cell with damaged DNA until it is fixed. More than half of human cancers carry a broken copy.', fx: t => { t.tumorGrow *= .3; }},
  {id: 'g_apo', br: 'gen', p: [1, 3], c: 5, r: ['g_p53'], n: 'Apoptosis', e: 'Tumors shrink while DNA damage is under 40.', s: 'Programmed cell death: a badly damaged cell quietly takes itself apart for the good of the whole body.', fx: t => { t.apoptosis = 1; }}
 ];
 const TI = {}; TREE.forEach(t => TI[t.id] = t);

 /* ---------- mutations (cards and spontaneous) ---------- */
 const MUT = [
  {id: 'biolum', i: '✨', n: 'Bioluminescence', p: 'good', e: 'You glow: see in the dark and nearby food drifts toward you.', s: 'Luciferase enzymes turn chemical energy into light. Dinoflagellates make breaking waves glow blue.', fx: t => { t.glow = 1; t.magnet = Math.max(t.magnet, .5); }},
  {id: 'magnet', i: '🧲', n: 'Magnetosomes', p: 'good', e: 'Pull food molecules in from a wide area.', s: 'Magnetotactic bacteria grow chains of magnetite crystals and steer along Earth\'s magnetic field.', fx: t => { t.magnet = 1; }},
  {id: 'spore', i: '🛡️', n: 'Endospore', p: 'good', e: 'Cheat death once by going dormant.', s: 'Bacillus and Clostridium can shut down into spores that survive boiling, radiation and centuries of drying.', fx: t => { t.spore += 1; }, once: 1},
  {id: 'poly', i: '📚', n: 'Polyploidy', p: 'good', e: 'Take 25% less DNA damage, grow 8% slower.', s: 'Extra copies of your genome mean a broken gene has a backup. Many plants have 4 or more copies.', fx: t => { t.dmgIn *= .75; t.bio *= .92; }},
  {id: 'colicin', i: '☠️', n: 'Colicin Toxin', p: 'good', e: 'Small cells near you die and spill their food.', s: 'E. coli secretes protein toxins called colicins that punch holes in rival bacteria.', fx: t => { t.toxin = 1; }},
  {id: 'quorum', i: '📡', n: 'Quorum Sensing', p: 'good', e: '+1 DNA point every 25 seconds.', s: 'Bacteria release signal molecules and count how many neighbors are around before acting together.', fx: t => { t.quorum = 1; }},
  {id: 'hsp', i: '🔥', n: 'Heat Shock Proteins', p: 'good', e: 'Membrane regenerates 60% faster.', s: 'Chaperone proteins grab damaged, misfolded proteins and help them refold.', fx: t => { t.regen *= 1.6; }},
  {id: 'capsule', i: '🍯', n: 'Sticky Capsule', p: 'good', e: 'Predators that grab you are slowed for a few seconds.', s: 'A slimy sugar coat clogs the mouthparts of grazers and helps bacteria stick to surfaces.', fx: t => { t.sticky = 1; }},
  {id: 'vacuole', i: '💧', n: 'Contractile Vacuole', p: 'good', e: '+25 max membrane.', s: 'Fresh water constantly leaks into a cell. A contractile vacuole pumps it back out so the cell does not burst.', fx: t => { t.hpMax += 25; }},
  {id: 'flag2', i: '🌀', n: 'Extra Flagellum', p: 'good', e: 'Swim 12% faster.', s: 'Many bacteria have several flagella that bundle together into one corkscrew when they all spin the same way.', fx: t => { t.spd *= 1.12; }},
  {id: 'ribo', i: '⚙️', n: 'Fast Ribosomes', p: 'good', e: 'Grow 20% faster.', s: 'More ribosomes build protein faster. Fast-growing bacteria pack up to 70,000 of them.', fx: t => { t.bio *= 1.2; }},
  {id: 'chemo', i: '👃', n: 'Chemotaxis', p: 'good', e: 'Pick up food from 30% further away.', s: 'Bacteria sense whether food smells stronger than a second ago and keep swimming if it does.', fx: t => { t.pick *= 1.3; }},
  {id: 'mixo', i: '🌿', n: 'Mixotrophy', p: 'good', e: 'Sugar also feeds growth.', s: 'Some protists photosynthesize and hunt, switching to whichever pays better.', fx: t => { t.mixo = 1; }},
  {id: 'gas', i: '🎈', n: 'Gas Vesicles', p: 'good', e: 'Immune to rotifer suction, +5% speed.', s: 'Hollow protein bubbles let cyanobacteria float up toward the light.', fx: t => { t.nofloat = 1; t.spd *= 1.05; }},
  {id: 'overdrive', i: '⚡', n: 'Metabolic Overdrive', p: 'mixed', e: '+40% ATP from everything, +25% DNA damage.', s: 'A hotter metabolism leaks more free radicals.', fx: t => { t.atpGain *= 1.4; t.dmgIn *= 1.25; }},
  {id: 'rapid', i: '🧫', n: 'Rapid Division', p: 'mixed', e: 'Grow 30% faster, but take 25% more DNA damage and tumors grow faster.', s: 'Copying DNA faster means more copying errors. Fast-dividing tissues get cancer more often.', fx: t => { t.bio *= 1.3; t.dmgIn *= 1.25; t.tumorGrow *= 1.3; }},
  {id: 'hyperfla', i: '💨', n: 'Hyperactive Flagella', p: 'mixed', e: 'Swim 30% faster, burn 25% more ATP.', s: 'Motors running flat out drain the cell\'s proton battery.', fx: t => { t.spd *= 1.3; t.drain *= 1.25; }},
  {id: 'gigan', i: '🐘', n: 'Gigantism', p: 'mixed', e: 'Grow 25% faster, swim 12% slower.', s: 'Some single cells are huge. Caulerpa algae are one cell up to 3 meters long.', fx: t => { t.bio *= 1.25; t.spd *= .88; }},
  {id: 'leaky', i: '🕳️', n: 'Leaky Membrane', p: 'bad', e: 'Burn 20% more ATP.', s: 'A broken lipid gene lets ions seep across the membrane.', fx: t => { t.drain *= 1.2; }},
  {id: 'slowribo', i: '🐌', n: 'Slow Ribosomes', p: 'bad', e: 'Grow 15% slower.', s: 'A point mutation in ribosomal RNA slows protein building.', fx: t => { t.bio *= .85; }},
  {id: 'frame', i: '🧩', n: 'Frameshift', p: 'bad', e: 'Swim 10% slower.', s: 'One extra DNA letter shifts every three-letter codon after it and garbles a motor protein.', fx: t => { t.spd *= .9; }},
  {id: 'mutator', i: '🎲', n: 'Mutator Gene', p: 'bad', e: 'Take 30% more DNA damage and mutate more often.', s: 'A broken proofreading enzyme lets errors pile up. In animals this is a classic first step toward cancer.', fx: t => { t.dmgIn *= 1.3; t.mutRate *= 1.5; }},
  {id: 'brokrep', i: '🔧', n: 'Broken Repair Enzyme', p: 'bad', e: 'Repair DNA 40% slower.', s: 'Losing one repair enzyme lets damage linger long enough to become permanent.', fx: t => { t.repair *= .6; }}
 ];
 const MI = {}; MUT.forEach(m => MI[m.id] = m);

 /* ---------- food molecules and hazards ---------- */
 const PT = {
  glu: {n: 'Glucose', c: '#FFD43B', r: 3.2},
  ami: {n: 'Amino acid', c: '#51CF66', r: 3},
  lip: {n: 'Lipid', c: '#FF922B', r: 3.4},
  nuc: {n: 'Nucleotide', c: '#4DABF7', r: 3.2},
  pla: {n: 'Plasmid', c: '#F783AC', r: 5},
  ros: {n: 'Free radical', c: '#FA5252', r: 3.4},
  hm: {n: 'Heavy metal', c: '#868E96', r: 3.2}
 };

 /* ---------- pond species ---------- */
 const SP = {
  bac: {n: 'Bacterium', k: 'prey', st: [0, 1], f: [.28, .65], sp: .45, col: '#D98BB5'},
  yst: {n: 'Yeast', k: 'prey', st: [0, 1, 2], f: [.4, .85], sp: .12, col: '#E3CF9B'},
  alg: {n: 'Green Alga', k: 'prey', st: [0, 1, 2], f: [.45, .9], sp: .6, flee: 1.05, col: '#6FC25E'},
  dia: {n: 'Diatom', k: 'prey', st: [1, 2, 3], f: [.55, 1.1], sp: .2, armor: 1.45, col: '#BFE3E6'},
  vol: {n: 'Volvox', k: 'prey', st: [2, 3], f: [.6, 1.2], sp: .35, col: '#59B54A'},
  tar: {n: 'Tardigrade', k: 'prey', st: [3], f: [.6, 1.3], sp: .25, armor: 1.35, col: '#D9B99B'},
  amb: {n: 'Amoeba', k: 'pred', st: [0, 1, 2], f: [.7, 2.8], sp: .55, ai: 'hunt', col: '#A9C1D6'},
  par: {n: 'Paramecium', k: 'pred', st: [0, 1, 2], f: [.8, 2.2], sp: .9, ai: 'cruise', col: '#B9D99E'},
  did: {n: 'Didinium', k: 'pred', st: [1, 2, 3], f: [.9, 1.9], sp: .98, ai: 'hunt', col: '#E2B27B'},
  rot: {n: 'Rotifer', k: 'pred', st: [2, 3], f: [1.6, 3.4], sp: .3, ai: 'suck', col: '#E8C9B5'},
  cop: {n: 'Copepod', k: 'pred', st: [3], f: [1.8, 3.6], sp: .6, ai: 'dart', col: '#CC9361'}
 };

 const BASE = () => ({spd: 1, accel: 1, atpGain: 1, sugar: 1, bio: 1, hpMax: 100, atpMax: 100, drain: 1, repair: 1, dmgIn: 1, rosIn: 1, uvIn: 1, armor: 1, engulf: 1.15, pick: 1,
  photo: 0, magnet: 0, spikes: 0, phageImm: 0, tumorGrow: 1, apoptosis: 0, mutRate: 1, dnaBonus: 0, regen: 1, sticky: 0, glow: 0, spore: 0, vision: 0, toxin: 0, ferment: 0,
  quorum: 0, mixo: 0, nofloat: 0, leak: 0, starve: 1, dashCost: 1});
 const SND = (n, v, p) => { if(H.sfx) H.sfx(n, v, p); };
 const HELP = '<h4>What the dots are</h4><ul class="gn-mleg">' + '<li><i style="background:#FFD43B"></i><span><b>Sugar</b> (yellow hexagons) refills ATP, your energy.</span></li>' + '<li><i style="background:#51CF66"></i><span><b>Amino acids</b> (green) make you grow toward your next cell division.</span></li>' + '<li><i style="background:#FF922B"></i><span><b>Lipids</b> (orange) repair your membrane, which is your health.</span></li>' + '<li><i style="background:#4DABF7"></i><span><b>Nucleotides</b> (blue) are DNA points for the Evolve tree.</span></li>' + '<li><i style="background:#F783AC;border-radius:50%"></i><span><b>Plasmids</b> (pink rings) offer a gene from another microbe.</span></li>' + '<li><i style="background:#FA5252"></i><span><b>Free radicals</b> (red stars) and <b>heavy metals</b> (gray squares) damage your DNA.</span></li>' + '<li><i style="background:#ced4da"></i><span><b>Phages</b> (tiny spider-shaped viruses) hunt bacteria and inject their DNA.</span></li></ul>' + '<h4>Who can eat whom</h4><p>A <b>green dashed ring</b> means you can eat it. A <b>red dashed ring</b> means it can eat you, so swim away or dash. You can only eat other cells once you are a eukaryote (level 5).</p>' + '<h4>Your bars</h4><p><b>Membrane</b> is your health. <b>ATP</b> drains as you live and swim, and at zero your membrane falls apart. <b>DNA damage</b> slowly repairs on its own. As a single cell, 100 damage kills you. From level 10 (colony), high damage grows a <b>Tumor</b> instead, and a full tumor ends the run.</p>' + '<h4>Tips</h4><ul><li>The bright surface has the most sugar, but its UV damages DNA. The dark depths are safer but poorer.</li><li>DNA Repair in the Genome branch is the best first buy if damage keeps climbing.</li><li>Mitochondria give lots of energy but leak radicals. Pair them with Catalase.</li><li>Before level 10, get p53 and Apoptosis so cancer cannot finish you.</li></ul>' + '<h4>Stages</h4><ol><li>Bacterium: absorb molecules only.</li><li>Eukaryote (level 5): a nucleus, mitochondria and the power to eat smaller cells.</li><li>Colony (level 10): many cells, and cancer becomes possible.</li><li>Organism (level 15): a tiny animal. Reach level 20 to win, then keep going for score.</li></ol>';
 const need = lv => Math.round(18 * Math.pow(1.32, lv - 1));
 const baseSpd = r => 2.0 + r * .035;

 return {
 cell: {t: 'Primordial 🦠', fit: 1, act: 1, help: HELP, pad: {0: ' ', 2: 'e', 3: 'p'}, m(s){
  const B0 = H.box ? H.box(s) : null;
  let w = B0 ? Math.max(280, B0.w) : SW(s), h = B0 ? Math.max(300, B0.h) : (w < 520 ? Math.round(Math.min(560, w * 1.3)) : Math.round(cl(w * .72, 340, 520)));
  const wrap = el('div', {cls: 'gn-cell', css: 'width:' + w + 'px'}); s.append(wrap);
  const [c, x] = mkc(wrap, w, h);
  const ov = el('div', {cls: 'gn-cello'}); wrap.append(ov);
  const bEvo = el('button', {cls: 'gn-chb gn-chevo', type: 'button', 'aria-label': 'Evolve'}), bDash = el('button', {cls: 'gn-chb', type: 'button', 'aria-label': 'Dash', html: '💨<span>Dash</span>'});
  wrap.append(el('div', {cls: 'gn-chud'}, [bEvo, bDash]));
  function resize(b){ w = Math.max(280, Math.floor(b.w)); h = Math.max(300, Math.floor(b.h)); const r = Math.min(window.devicePixelRatio || 1, 2); c.width = w * r; c.height = h * r; c.style.width = w + 'px'; c.style.height = h + 'px'; c._w = w; c._h = h; x.setTransform(r, 0, 0, r, 0, 0); wrap.style.width = w + 'px'; lastBtn = ''; }
  if(H.on){ H.on('resize', resize); H.on('pause', () => { paused = true; }); H.on('resume', () => { paused = !!overlay || !g || g.over; lt = performance.now(); }); }

  let g = null, raf = 0, lt = performance.now(), best = L.g('cell', 0), paused = true, overlay = null;
  const K = {}, ptr = {on: false, x: 0, y: 0};
  const cam = {x: WW / 2, y: WH * .45, z: 2.6};

  /* ---------- state ---------- */
  function fresh(){
   g = {t: 0, lv: 1, stage: 0, mass: 1, xp: 0, hp: 100, atp: 80, dna: 3, dmg: 0, tumor: 0, tree: {}, muts: [], st: BASE(),
    p: {x: WW / 2, y: WH * .45, vx: 0, vy: 0, a: 0, r: 8, dash: 0, dcd: 0, inv: 120, slow: 0},
    P: [], A: [], V: [], fx: [], log: [], ft: 0, kills: 0, totalBio: 0, qt: 0, warnT: 0, won: false, over: false, specks: [], time: 0};
   Q.length = 0;
   for(let i = 0; i < 260; i++) g.specks.push({x: rnd(0, WW), y: rnd(0, WH), r: rnd(.6, 2.2), a: rnd(.08, .25)});
   recompute(); g.hp = g.st.hpMax; g.p.r = radius();
   cam.x = g.p.x; cam.y = g.p.y; cam.z = zoomFor(g.p.r);
   fill(true);
  }
  const radius = () => 6 + 1.6 * Math.sqrt(g.mass);
  const zoomFor = r => (14 + 10 * Math.log2(1 + r / 10)) / r * (g && g.st.vision ? .82 : 1);
  function recompute(){
   const t = BASE();
   Object.keys(g.tree).forEach(id => TI[id].fx(t));
   g.muts.forEach(id => MI[id].fx(t));
   if(g.stage >= 1) t.repair *= 1.25;
   if(g.stage >= 2) t.hpMax += 50;
   if(g.stage >= 3){ t.hpMax += 50; t.atpMax += 50; }
   g.st = t; g.hp = Math.min(g.hp, t.hpMax); g.atp = Math.min(g.atp, t.atpMax);
  }
  const say = (m, col) => { g.log.unshift({m, c: col || '#fff', t: 260}); if(g.log.length > 4) g.log.pop(); };
  const light = y => cl(1 - y / (WH * .62), 0, 1);

  /* ---------- spawning around the camera ---------- */
  const view = () => ({hw: w / 2 / cam.z, hh: h / 2 / cam.z});
  function spot(inside, safe){
   const v = view(); let px, py, k = 0;
   do { px = cam.x + rnd(-v.hw * 1.9, v.hw * 1.9); py = cam.y + rnd(-v.hh * 1.9, v.hh * 1.9); k++; }
   while(k < 30 && ((!inside && Math.abs(px - cam.x) < v.hw * 1.05 && Math.abs(py - cam.y) < v.hh * 1.05) || (safe && Math.hypot(px - g.p.x, py - g.p.y) < safe)));
   return [cl(px, 20, WW - 20), cl(py, 20, WH - 20)];
  }
  function ptype(y){
   const lt = light(y), deep = 1 - lt, st = g.stage;
   const wts = [['glu', .3 + lt * .15], ['ami', .3], ['lip', .12], ['nuc', .075], ['pla', .016], ['ros', .05 + lt * .09 + st * .015], ['hm', .02 + deep * .07 + st * .01]];
   let sum = 0; wts.forEach(q => sum += q[1]); let r = Math.random() * sum;
   for(const q of wts){ r -= q[1]; if(r <= 0) return q[0]; } return 'glu';
  }
  function addP(inside){ const [px, py] = spot(inside); const k = ptype(py); g.P.push({x: px, y: py, k, a: rnd(0, TAU), vx: 0, vy: 0}); }
  function addA(inside){
   const pool = Object.keys(SP).filter(k => SP[k].st.indexOf(g.stage) >= 0);
   const preds = pool.filter(k => SP[k].k === 'pred'), prey = pool.filter(k => SP[k].k === 'prey');
   const k = Math.random() < (g.stage === 0 ? .35 : .42) ? pick(preds) : pick(prey), sp = SP[k];
   const [px, py] = spot(inside, sp.k === 'pred' ? g.p.r * 10 + 160 : 0);
   const r = g.p.r * rnd(sp.f[0], sp.f[1]);
   g.A.push({k, x: px, y: py, r, a: rnd(0, TAU), vx: 0, vy: 0, t: rnd(0, 100), wob: rnd(0, TAU), flee: 0, slow: 0, cd: rnd(60, 200), dart: 0, hp: 1});
  }
  function addV(inside){ const [px, py] = spot(inside); g.V.push({x: px, y: py, a: rnd(0, TAU), t: rnd(0, 100)}); }
  function fill(start){
   const v = view(), far = (o, m) => Math.abs(o.x - cam.x) > v.hw * m || Math.abs(o.y - cam.y) > v.hh * m;
   g.P = g.P.filter(o => !far(o, 2.6)); g.A = g.A.filter(o => !far(o, 2.8)); g.V = g.V.filter(o => !far(o, 2.6));
   const nP = 95, nA = 12 + g.stage * 2, nV = g.stage === 0 ? 6 : 3;
   let k = 0; while(g.P.length < nP && k++ < 60) addP(start);
   k = 0; while(g.A.length < nA && k++ < 6) addA(start);
   k = 0; while(g.V.length < nV && k++ < 4) addV(start);
  }

  /* ---------- progression ---------- */
  function gainBio(b){
   b *= g.st.bio; g.mass += b; g.xp += b; g.totalBio += b;
   while(g.xp >= need(g.lv) && !g.over){ g.xp -= need(g.lv); levelUp(); }
  }
  function levelUp(){
   g.lv++; g.dna += 2; g.dmg += g.stage ? 3 + g.stage * 2 : 1;
   const ns = stageOf(g.lv);
   say('Cell division! Level ' + g.lv + ' (+2 DNA)', '#9AE6B4'); SND('level');
   if(ns > g.stage){
    g.stage = ns; g.dna += 3; recompute(); g.hp = g.st.hpMax;
    queue(() => showStage(ns));
   }
   queue(() => showCards('Cell division', 'Your copy of the genome picked up changes. Pick one to keep.', draw3()));
   if(g.lv >= WIN_LV && !g.won){ g.won = true; queue(showWin); }
  }
  function draw3(){
   const own = new Set(g.muts), pool = MUT.filter(m => m.p !== 'bad' && !own.has(m.id));
   const out = []; while(out.length < 3 && pool.length){ out.push(pool.splice(Math.random() * pool.length | 0, 1)[0]); }
   return out;
  }
  function spontaneous(){
   const own = new Set(g.muts), r = Math.random(), pol = r < .45 ? 'bad' : r < .8 ? 'good' : 'mixed';
   let pool = MUT.filter(m => m.p === pol && !own.has(m.id)); if(!pool.length) pool = MUT.filter(m => !own.has(m.id)); if(!pool.length) return;
   const m = pick(pool); g.muts.push(m.id); recompute();
   SND(m.p === 'bad' ? 'wrong' : 'power', .7);
   say('Spontaneous mutation: ' + m.i + ' ' + m.n, m.p === 'bad' ? '#FF8787' : m.p === 'good' ? '#9AE6B4' : '#FFE066');
  }

  /* ---------- deaths ---------- */
  function die(cause){
   if(g.over) return;
   if(g.st.spore > 0 && cause.indexOf('Cancer') < 0){
    const sp = g.muts.indexOf('spore'); if(sp >= 0) g.muts.splice(sp, 1); recompute();
    g.hp = g.st.hpMax * .5; g.atp = Math.max(g.atp, 40); g.dmg *= .5; g.p.inv = 200;
    SND('power'); say('🛡️ Endospore! You went dormant and survived.', '#FFE066'); burst(g.p.x, g.p.y, '#FFE066', 30); return;
   }
   g.over = true; burst(g.p.x, g.p.y, '#fff', 40); SND('lose');
   const score = scoreNow();
   if(window.GNP && score >= 1) GNP.report('cell', score);
   const nb = score > best; if(nb){ best = score; L.s('cell', best); }
   setTimeout(() => showOver(cause, score, nb), 700);
  }
  const scoreNow = () => Math.floor(g.totalBio * 4 + (g.lv - 1) * 60 + g.kills * 10 + (g.won ? 2500 : 0));
  function burst(px, py, col, nn){ for(let i = 0; i < nn; i++){ const a = rnd(0, TAU), sp = rnd(.5, 3) * (g.p.r / 12); g.fx.push({x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: rnd(20, 45), c: col}); } }

  /* ---------- update ---------- */
  function update(f){
   const dt = f / 60, p = g.p, st = g.st;
   g.time += dt; g.t += f;
   /* steering: low Reynolds number, so no coasting */
   let dx = 0, dy = 0;
   if(K.l) dx -= 1; if(K.r) dx += 1; if(K.u) dy -= 1; if(K.d) dy += 1;
   const pa = window.GN && GN.pad ? GN.pad() : null;
   if(pa && (pa.x || pa.y)){ dx = pa.x; dy = pa.y; const m = Math.hypot(dx, dy); if(m > 1){ dx /= m; dy /= m; } }
   else if(dx || dy){ const m = Math.hypot(dx, dy); dx /= m; dy /= m; }
   else if(ptr.on){ const sx = (p.x - cam.x) * cam.z + w / 2, sy = (p.y - cam.y) * cam.z + h / 2, ddx = ptr.x - sx, ddy = ptr.y - sy, m = Math.hypot(ddx, ddy), dead = Math.max(6, p.r * cam.z * .5);
    if(m > dead){ const k = Math.min(1, (m - dead) / 60); dx = ddx / m * k; dy = ddy / m * k; } }
   if(p.dcd > 0) p.dcd -= f;
   if(K.dash){ K.dash = false; if(p.dcd <= 0 && g.atp > 6 * st.dashCost){ g.atp -= 6 * st.dashCost; p.dash = 22; p.dcd = 70; SND('whoosh'); } }
   let vmax = baseSpd(p.r) * st.spd * (p.dash > 0 ? 2.4 : 1) * (p.slow > 0 ? .5 : 1);
   if(p.dash > 0){ p.dash -= f; if(!dx && !dy){ dx = Math.cos(p.a); dy = Math.sin(p.a); } }
   const ease = 1 - Math.pow(1 - .16 * st.accel, f);
   p.vx += (dx * vmax - p.vx) * ease; p.vy += (dy * vmax - p.vy) * ease;
   p.x = cl(p.x + p.vx * f, p.r, WW - p.r); p.y = cl(p.y + p.vy * f, p.r, WH - p.r);
   const spd = Math.hypot(p.vx, p.vy); if(spd > .2) p.a = Math.atan2(p.vy, p.vx);
   if(p.inv > 0) p.inv -= f; if(p.slow > 0) p.slow -= f; if(g.hurtT > 0) g.hurtT -= f;
   p.r += (radius() - p.r) * Math.min(1, .05 * f);

   /* metabolism */
   const lt = light(p.y);
   let drain = (.5 + p.r * .012) * st.drain + spd / Math.max(1, baseSpd(p.r)) * .25 * st.drain + g.tumor * .02;
   g.atp -= drain * dt;
   if(st.photo) g.atp += 1.4 * lt * st.atpGain * dt;
   if(st.ferment && lt < .3) g.atp += .45 * dt;
   if(g.atp <= 0){ g.atp = 0; g.hp -= 4 * st.starve * dt; if(g.warnT <= 0){ say('Out of ATP! Your membrane is failing.', '#FF8787'); g.warnT = 400; } if(g.hp <= 0) return die('Starved: you ran out of ATP and your membrane fell apart.'); }
   else if(g.atp > 25) g.hp = Math.min(st.hpMax * (1 - g.tumor / 250), g.hp + 1.2 * st.regen * dt);
   g.atp = Math.min(g.atp, st.atpMax);
   if(g.warnT > 0) g.warnT -= f;

   /* genome */
   if(p.y < WH * .12) g.dmg += 2.4 * st.uvIn * st.dmgIn * dt;
   g.dmg += (st.leak + g.stage * .15) * st.dmgIn * dt;
   g.dmg = Math.max(0, g.dmg - (g.stage ? .55 : .75) * st.repair * dt);
   if(g.dmg > 70 && !g.dwarn){ g.dwarn = 1; say('⚠️ High DNA damage! Avoid red radicals, phages and the surface.', '#FFC078'); }
   if(g.dmg < 40) g.dwarn = 0;
   if(Math.random() < (.004 + g.dmg * .0009) * st.mutRate * dt) spontaneous();
   if(g.stage < 2){ if(g.dmg >= 100) return die('Error catastrophe: so many DNA errors piled up that your genes stopped working.'); }
   else {
    g.dmg = Math.min(100, g.dmg);
    if(g.dmg > 45) g.tumor += (g.dmg - 45) * .06 * st.tumorGrow * dt;
    else if(st.apoptosis && g.dmg < 40) g.tumor = Math.max(0, g.tumor - 1.2 * dt);
    if(g.tumor > 0 && g.tumor < 1 && g.warnT <= 0){ say('A cell with broken DNA started dividing out of control.', '#FF8787'); g.warnT = 500; }
    if(g.tumor >= 100) return die('Cancer: rogue cells took over the colony and starved the rest of you.');
   }
   if(st.quorum){ g.qt += dt; if(g.qt >= 25){ g.qt = 0; g.dna++; say('📡 Quorum signal: +1 DNA', '#74C0FC'); } }

   /* molecules */
   const pr = p.r * st.pick * .95 + 3, mag = st.magnet ? p.r * (5 + st.magnet * 3) : 0;
   for(const o of g.P){
    o.x += rnd(-.25, .25) * f; o.y += rnd(-.25, .25) * f + (o.k === 'hm' ? .05 * f : 0); o.a += .01 * f;
    const ddx = p.x - o.x, ddy = p.y - o.y, d = Math.hypot(ddx, ddy);
    if(mag && d < mag && o.k !== 'ros' && o.k !== 'hm'){ o.x += ddx / d * 1.3 * f; o.y += ddy / d * 1.3 * f; }
    if(d < pr){ o.dead = 1; eat(o.k); }
   }
   g.P = g.P.filter(o => !o.dead);

   /* phages */
   for(const v of g.V){
    v.t += f; const ddx = p.x - v.x, ddy = p.y - v.y, d = Math.hypot(ddx, ddy);
    if(d < 260 + p.r * 2 && g.stage === 0){ v.x += ddx / d * 1.5 * f; v.y += ddy / d * 1.5 * f; v.a = Math.atan2(ddy, ddx); }
    else { v.a += rnd(-.1, .1) * f; v.x += Math.cos(v.a) * .4 * f; v.y += Math.sin(v.a) * .4 * f; }
    if(d < p.r + 3){
     v.dead = 1;
     if(st.phageImm){ g.dna++; SND('good'); say('✂️ CRISPR cut a phage: +1 DNA', '#74C0FC'); burst(v.x, v.y, '#74C0FC', 8); }
     else if(p.inv <= 0){ SND('hurt'); const big = g.stage > 0; g.dmg += (big ? 6 : 9) * st.dmgIn; g.hp -= big ? 3 : 6; g.atp = Math.max(0, g.atp - 8); say(big ? '🦠 A virus slipped its genes into one of your cells.' : '🦠 A phage injected its DNA into you!', '#FF8787'); burst(v.x, v.y, '#FA5252', 10); if(g.hp <= 0) return die('Lysed: a phage hijacked your ribosomes and burst you open.'); }
    }
   }
   g.V = g.V.filter(v => !v.dead);

   /* other cells */
   const canEat = g.stage >= 1;
   for(const a of g.A){
    const sp = SP[a.k]; a.t += f; a.wob += .05 * f;
    const ddx = p.x - a.x, ddy = p.y - a.y, d = Math.hypot(ddx, ddy) || 1;
    const danger = sp.k === 'pred' && a.r > p.r * 1.15, edible = canEat && p.r > a.r * st.engulf * (sp.armor || 1);
    let tx = Math.cos(a.a), ty = Math.sin(a.a), sm = sp.sp;
    if(a.flee > 0){ a.flee -= f; tx = -ddx / d; ty = -ddy / d; sm *= 1.2; }
    else if(edible && sp.k === 'prey' && d < a.r * 7 + p.r){ tx = -ddx / d; ty = -ddy / d; sm = sp.flee || sm * 1.6; }
    else if(a.rest > 0){ a.rest -= f; a.a += rnd(-.04, .04) * f; }
    else if(danger && sp.ai === 'hunt' && d < a.r * 7 + 140){ tx = ddx / d; ty = ddy / d; a.ch = (a.ch || 0) + f; if(a.ch > 420){ a.ch = 0; a.rest = 300; } }
    else if(danger && sp.ai === 'cruise' && d < a.r * 5){ const want = Math.atan2(ddy, ddx), da = Math.atan2(Math.sin(want - a.a), Math.cos(want - a.a)); a.a += cl(da, -.03, .03) * f; tx = Math.cos(a.a); ty = Math.sin(a.a); }
    else if(sp.ai === 'dart'){ a.cd -= f; if(a.cd <= 0){ a.cd = rnd(100, 220); a.dart = 26; a.a = danger && d < a.r * 8 ? Math.atan2(ddy, ddx) : rnd(0, TAU); } tx = Math.cos(a.a); ty = Math.sin(a.a); if(a.dart > 0){ a.dart -= f; sm = 2.3; } else sm = .2; }
    else { a.a += rnd(-.04, .04) * f; }
    if(sp.ai === 'suck' && danger && !st.nofloat && d < a.r * 6){ const k = .09 * (1 - d / (a.r * 6)) * f; p.x -= ddx / d * k * baseSpd(p.r); p.y -= ddy / d * k * baseSpd(p.r); }
    if(a.slow > 0){ a.slow -= f; sm *= .4; }
    const v = baseSpd(a.r) * sm;
    a.vx += (tx * v - a.vx) * .1 * f; a.vy += (ty * v - a.vy) * .1 * f;
    a.x += a.vx * f; a.y += a.vy * f;
    if(a.x < a.r || a.x > WW - a.r){ a.a = Math.PI - a.a; a.x = cl(a.x, a.r, WW - a.r); }
    if(a.y < a.r || a.y > WH - a.r){ a.a = -a.a; a.y = cl(a.y, a.r, WH - a.r); }
    if(st.toxin && !danger && a.r < p.r * .8 && d < p.r * 2.6){ a.hp -= .5 * dt; if(a.hp <= 0){ a.dead = 1; spill(a); say('☠️ Colicin killed a ' + sp.n, '#9AE6B4'); continue; } }
    /* contact */
    if(edible && d < p.r - a.r * .25){ a.dead = 1; g.kills++; SND('eat'); gainBio(a.r * a.r / 30); g.atp = Math.min(st.atpMax, g.atp + a.r * .8 * st.atpGain); if(Math.random() < .25) g.dna++; burst(a.x, a.y, sp.col, 10); if(Math.random() < .3) say('Engulfed a ' + sp.n, '#9AE6B4'); continue; }
    if(danger && d < a.r * .92 + p.r * .3 && p.inv <= 0){
     if(st.spikes && a.flee <= 0){ a.flee = 120; a.vx = -ddx / d * 4; a.vy = -ddy / d * 4; say('⚡ Trichocysts stung the ' + sp.n, '#74C0FC'); }
     if(st.sticky && a.slow <= 0){ a.slow = 180; }
     g.hp -= (a.r / p.r) * 14 * st.armor * dt * (st.spikes ? .5 : 1); p.slow = 10; if(!(g.hurtT > 0)){ SND('hurt', .7); g.hurtT = 28; }
     if(g.warnT <= 0){ say('A ' + sp.n + ' is digesting you! Swim away!', '#FF8787'); g.warnT = 200; }
     if(g.hp <= 0) return die('Digested by a ' + sp.n + '.');
    }
   }
   /* predators eat smaller cells too */
   for(const a of g.A){ if(a.dead || SP[a.k].k !== 'pred') continue;
    for(const b of g.A){ if(b === a || b.dead || b.r * 1.2 > a.r) continue; if(Math.hypot(a.x - b.x, a.y - b.y) < a.r - b.r * .3){ b.dead = 1; a.r *= 1.03; } } }
   g.A = g.A.filter(a => !a.dead);

   for(const q of g.fx){ q.x += q.vx * f; q.y += q.vy * f; q.vx *= .94; q.vy *= .94; q.l -= f; }
   g.fx = g.fx.filter(q => q.l > 0);
   g.log.forEach(m => m.t -= f); g.log = g.log.filter(m => m.t > 0);

   /* camera */
   cam.z += (zoomFor(p.r) - cam.z) * Math.min(1, .03 * f);
   cam.x += (p.x - cam.x) * Math.min(1, .12 * f); cam.y += (p.y - cam.y) * Math.min(1, .12 * f);
   g.ft += f; if(g.ft >= 20){ g.ft = 0; fill(false); }
  }
  function spill(a){ const nn = 3 + (a.r / g.p.r * 3 | 0); for(let i = 0; i < nn; i++) g.P.push({x: a.x + rnd(-a.r, a.r), y: a.y + rnd(-a.r, a.r), k: pick(['ami', 'ami', 'glu', 'lip', 'nuc']), a: 0}); }
  function eat(k){
   const st = g.st;
   SND(k === 'nuc' ? 'pickup' : k === 'pla' ? 'power' : k === 'ros' || k === 'hm' ? 'bad' : 'bubble', k === 'ros' || k === 'hm' ? .7 : .6, k === 'glu' ? 1.25 : k === 'lip' ? .8 : 1);
   if(k === 'glu'){ g.atp = Math.min(st.atpMax, g.atp + 6 * st.sugar * st.atpGain); if(st.mixo) gainBio(1); }
   else if(k === 'ami') gainBio(3);
   else if(k === 'lip'){ g.hp = Math.min(st.hpMax, g.hp + 4); gainBio(1); }
   else if(k === 'nuc'){ g.dna += 1 + st.dnaBonus; }
   else if(k === 'pla'){ const own = new Set(g.muts), pool = MUT.filter(m => m.p !== 'bad' && !own.has(m.id)); const two = []; while(two.length < 2 && pool.length) two.push(pool.splice(Math.random() * pool.length | 0, 1)[0]); if(two.length) queue(() => showCards('Horizontal gene transfer', 'You absorbed a plasmid: a loose ring of another microbe\'s DNA. Bacteria trade genes this way, which is how antibiotic resistance spreads. Keep one gene, or spit it out.', two, true)); }
   else if(k === 'ros'){ g.dmg += 6 * st.rosIn * st.dmgIn; if(g.p.inv <= 0) burst(g.p.x, g.p.y, '#FA5252', 4); }
   else if(k === 'hm'){ g.dmg += 5 * st.dmgIn; g.hp -= 3; if(g.hp <= 0) die('Poisoned: heavy metals wrecked your membrane.'); }
  }

  /* ---------- drawing ---------- */
  const depthCol = y => { const t = cl(y / WH, 0, 1); const a = [[191, 236, 240], [95, 176, 184], [22, 64, 77], [10, 30, 38]]; const i = Math.min(2, t * 3 | 0), k = t * 3 - i; const A = a[i], B = a[i + 1]; return 'rgb(' + (A[0] + (B[0] - A[0]) * k | 0) + ',' + (A[1] + (B[1] - A[1]) * k | 0) + ',' + (A[2] + (B[2] - A[2]) * k | 0) + ')'; };
  function blob(px, py, r, nn, amp, ph){ x.beginPath(); for(let i = 0; i <= nn; i++){ const an = i / nn * TAU, rr = r * (1 + amp * Math.sin(an * 3 + ph) + amp * .6 * Math.sin(an * 5 - ph * 1.3)); const X = px + Math.cos(an) * rr, Y = py + Math.sin(an) * rr; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.closePath(); }
  function drawWorld(){
   const v = view(), top = cam.y - v.hh, bot = cam.y + v.hh;
   const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, depthCol(top)); gr.addColorStop(1, depthCol(bot)); x.fillStyle = gr; x.fillRect(0, 0, w, h);
   x.save(); x.translate(w / 2, h / 2); x.scale(cam.z, cam.z); x.translate(-cam.x, -cam.y);
   /* outside the drop */
   x.fillStyle = 'rgba(0,0,0,.35)';
   if(cam.x - v.hw < 0) x.fillRect(cam.x - v.hw, top, -(cam.x - v.hw), bot - top);
   if(cam.x + v.hw > WW) x.fillRect(WW, top, cam.x + v.hw - WW, bot - top);
   if(bot > WH) x.fillRect(cam.x - v.hw, WH, v.hw * 2, bot - WH);
   /* surface light and UV band */
   if(top < WH * .3){
    const sg = x.createLinearGradient(0, 0, 0, WH * .12); sg.addColorStop(0, 'rgba(255,250,200,.45)'); sg.addColorStop(1, 'rgba(255,250,200,0)'); x.fillStyle = sg; x.fillRect(cam.x - v.hw, 0, v.hw * 2, WH * .12);
    x.fillStyle = 'rgba(255,255,230,.07)';
    for(let i = 0; i < 7; i++){ const rx = ((i * 640 + g.t * .3) % (WW + 600)) - 300; x.beginPath(); x.moveTo(rx, 0); x.lineTo(rx + 160, 0); x.lineTo(rx + 520, WH * .55); x.lineTo(rx + 300, WH * .55); x.closePath(); x.fill(); }
    if(top < 0){ x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(cam.x - v.hw, top, v.hw * 2, -top); }
   }
   for(const q of g.specks){ if(Math.abs(q.x - cam.x) > v.hw + 5 || Math.abs(q.y - cam.y) > v.hh + 5) continue; x.globalAlpha = q.a; x.fillStyle = '#e8f6f3'; x.fillRect(q.x, q.y, q.r * 3 / cam.z, q.r * 3 / cam.z); }
   x.globalAlpha = 1;
   /* molecules */
   for(const o of g.P){ if(Math.abs(o.x - cam.x) > v.hw + 10 || Math.abs(o.y - cam.y) > v.hh + 10) continue; const T = PT[o.k], r = Math.max(T.r, 1.6 / cam.z);
    x.fillStyle = T.c;
    if(o.k === 'pla'){ x.strokeStyle = T.c; x.lineWidth = r * .45; x.beginPath(); x.arc(o.x, o.y, r, 0, TAU); x.stroke(); x.beginPath(); x.arc(o.x + r * .6, o.y - r * .2, r * .35, 0, TAU); x.stroke(); }
    else if(o.k === 'ros'){ x.beginPath(); for(let i = 0; i < 10; i++){ const an = o.a + i / 10 * TAU, rr = i % 2 ? r * .45 : r * 1.2; i ? x.lineTo(o.x + Math.cos(an) * rr, o.y + Math.sin(an) * rr) : x.moveTo(o.x + Math.cos(an) * rr, o.y + Math.sin(an) * rr); } x.closePath(); x.fill(); }
    else if(o.k === 'glu'){ x.beginPath(); for(let i = 0; i < 6; i++){ const an = o.a + i / 6 * TAU; i ? x.lineTo(o.x + Math.cos(an) * r, o.y + Math.sin(an) * r) : x.moveTo(o.x + Math.cos(an) * r, o.y + Math.sin(an) * r); } x.closePath(); x.fill(); }
    else if(o.k === 'hm'){ x.save(); x.translate(o.x, o.y); x.rotate(o.a); x.fillRect(-r * .8, -r * .8, r * 1.6, r * 1.6); x.restore(); }
    else if(o.k === 'nuc'){ x.fillRect(o.x - r * .9, o.y - r * .35, r * 1.8, r * .7); x.fillStyle = '#d0ebff'; x.fillRect(o.x - r * .2, o.y - r * .35, r * .4, r * .7); }
    else { x.beginPath(); x.arc(o.x, o.y, r, 0, TAU); x.fill(); }
   }
   /* phages */
   for(const vv of g.V){ if(Math.abs(vv.x - cam.x) > v.hw + 20 || Math.abs(vv.y - cam.y) > v.hh + 20) continue; const r = Math.max(4, 2 / cam.z);
    x.save(); x.translate(vv.x, vv.y); x.rotate(vv.a + Math.PI / 2); x.strokeStyle = '#e9ecef'; x.fillStyle = '#ced4da'; x.lineWidth = r * .25;
    x.beginPath(); for(let i = 0; i < 6; i++){ const an = i / 6 * TAU; i ? x.lineTo(Math.cos(an) * r, -r * 1.2 + Math.sin(an) * r) : x.moveTo(Math.cos(an) * r, -r * 1.2 + Math.sin(an) * r); } x.closePath(); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(0, -.2 * r); x.lineTo(0, r * 1.2); for(let i = -1; i <= 1; i += 2){ x.moveTo(0, r * 1.2); x.lineTo(i * r * .9, r * 1.9 + Math.sin(vv.t * .2) * r * .2); } x.stroke(); x.restore(); }
   /* cells */
   const near = [];
   for(const a of g.A){ if(Math.abs(a.x - cam.x) > v.hw + a.r * 2 || Math.abs(a.y - cam.y) > v.hh + a.r * 2) continue; drawCell(a); near.push(a); }
   drawPlayer();
   for(const q of g.fx){ x.globalAlpha = Math.min(1, q.l / 20); x.fillStyle = q.c; x.beginPath(); x.arc(q.x, q.y, Math.max(1.5, g.p.r * .08), 0, TAU); x.fill(); }
   x.globalAlpha = 1;
   x.restore();
   /* darkness */
   const dk = (1 - light(cam.y)) * .55 * (g.st.glow ? .45 : 1);
   if(dk > .02){ const sx = (g.p.x - cam.x) * cam.z + w / 2, sy = (g.p.y - cam.y) * cam.z + h / 2, rr = g.p.r * cam.z * (g.st.glow ? 6 : 2.5);
    const dg = x.createRadialGradient(sx, sy, rr * .4, sx, sy, rr * 2.2); dg.addColorStop(0, 'rgba(2,12,18,0)'); dg.addColorStop(1, 'rgba(2,12,18,' + dk + ')'); x.fillStyle = dg; x.fillRect(0, 0, w, h); }
   /* labels for nearby cells */
   near.sort((a, b) => Math.hypot(a.x - g.p.x, a.y - g.p.y) - Math.hypot(b.x - g.p.x, b.y - g.p.y));
   x.font = '600 11px Roboto,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'top';
   near.slice(0, 3).forEach(a => { const sx = (a.x - cam.x) * cam.z + w / 2, sy = (a.y + a.r * 1.15 - cam.y) * cam.z + h / 2; const dg = SP[a.k].k === 'pred' && a.r > g.p.r * 1.15, ed = g.stage >= 1 && g.p.r > a.r * g.st.engulf * (SP[a.k].armor || 1);
    x.fillStyle = dg ? '#FFC9C9' : ed ? '#B2F2BB' : 'rgba(255,255,255,.75)'; x.fillText(SP[a.k].n + (dg ? ' · danger' : ed ? ' · edible' : ''), sx, sy); });
   /* eyespot: arrows to off-screen hunters */
   if(g.st.vision){ for(const a of g.A){ if(SP[a.k].k !== 'pred' || a.r <= g.p.r * 1.15) continue; const sx = (a.x - cam.x) * cam.z, sy = (a.y - cam.y) * cam.z; if(Math.abs(sx) < w / 2 && Math.abs(sy) < h / 2) continue;
    const an = Math.atan2(sy, sx), ex = w / 2 + cl(sx, -w / 2 + 18, w / 2 - 18), ey = h / 2 + cl(sy, -h / 2 + 18, h / 2 - 18);
    x.save(); x.translate(ex, ey); x.rotate(an); x.fillStyle = 'rgba(255,107,107,.85)'; x.beginPath(); x.moveTo(10, 0); x.lineTo(-6, -7); x.lineTo(-6, 7); x.closePath(); x.fill(); x.restore(); } }
  }
  function ring(a, col){ x.strokeStyle = col; x.lineWidth = Math.max(1.2 / cam.z, a.r * .05); x.setLineDash([a.r * .25, a.r * .18]); x.beginPath(); x.arc(a.x, a.y, a.r * 1.12, 0, TAU); x.stroke(); x.setLineDash([]); }
  function drawCell(a){
   const sp = SP[a.k], r = a.r, ang = Math.atan2(a.vy, a.vx), t = a.t;
   const danger = sp.k === 'pred' && r > g.p.r * 1.15, edible = g.stage >= 1 && g.p.r > r * g.st.engulf * (sp.armor || 1);
   x.save(); x.translate(a.x, a.y); x.rotate(ang); x.lineWidth = Math.max(1 / cam.z, r * .06);
   const col = sp.col;
   if(a.k === 'bac'){ x.fillStyle = col; x.strokeStyle = '#a35d84'; x.beginPath(); x.ellipse(0, 0, r, r * .48, 0, 0, TAU); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-r, 0); for(let i = 1; i < 8; i++) x.lineTo(-r - i * r * .18, Math.sin(t * .4 + i) * r * .2); x.stroke(); }
   else if(a.k === 'yst'){ x.fillStyle = col; x.strokeStyle = '#b39d63'; x.beginPath(); x.ellipse(0, 0, r, r * .8, 0, 0, TAU); x.fill(); x.stroke(); x.beginPath(); x.arc(r * .85, -r * .35, r * .38, 0, TAU); x.fill(); x.stroke(); x.fillStyle = 'rgba(120,90,40,.25)'; x.beginPath(); x.arc(-r * .2, 0, r * .3, 0, TAU); x.fill(); }
   else if(a.k === 'alg'){ x.fillStyle = col; x.strokeStyle = '#3d8a33'; x.beginPath(); x.ellipse(0, 0, r, r * .8, 0, 0, TAU); x.fill(); x.stroke(); x.fillStyle = '#e03131'; x.beginPath(); x.arc(r * .55, -r * .3, r * .14, 0, TAU); x.fill(); x.strokeStyle = 'rgba(255,255,255,.6)'; x.beginPath(); for(let i = -1; i <= 1; i += 2){ x.moveTo(r, i * r * .15); x.quadraticCurveTo(r * 1.6, i * r * (.5 + .3 * Math.sin(t * .3)), r * 2, i * r * .9); } x.stroke(); }
   else if(a.k === 'dia'){ x.fillStyle = 'rgba(210,240,240,.75)'; x.strokeStyle = '#7fb4b8'; x.beginPath(); x.ellipse(0, 0, r, r * .42, 0, 0, TAU); x.fill(); x.stroke(); x.strokeStyle = 'rgba(100,150,155,.6)'; x.beginPath(); for(let i = -4; i <= 4; i++){ x.moveTo(i * r * .2, -r * .38 * Math.sqrt(1 - Math.pow(i / 5, 2))); x.lineTo(i * r * .2, r * .38 * Math.sqrt(1 - Math.pow(i / 5, 2))); } x.stroke(); x.fillStyle = 'rgba(190,140,40,.6)'; x.beginPath(); x.ellipse(0, 0, r * .45, r * .18, 0, 0, TAU); x.fill(); }
   else if(a.k === 'vol'){ x.fillStyle = 'rgba(110,190,90,.35)'; x.strokeStyle = '#3d8a33'; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); x.stroke(); x.fillStyle = '#4a9a3c'; for(let i = 0; i < 26; i++){ const an = i * 2.4, rr = r * .9; x.beginPath(); x.arc(Math.cos(an) * rr, Math.sin(an) * rr, r * .06, 0, TAU); x.fill(); } x.fillStyle = 'rgba(60,140,50,.7)'; [[-.3, -.2], [.3, .25], [.1, -.4]].forEach(q => { x.beginPath(); x.arc(q[0] * r, q[1] * r, r * .2, 0, TAU); x.fill(); }); }
   else if(a.k === 'tar'){ x.fillStyle = col; x.strokeStyle = '#a6855f'; x.beginPath(); x.ellipse(0, 0, r, r * .55, 0, 0, TAU); x.fill(); x.stroke(); for(let i = 0; i < 4; i++){ const lx = -r * .6 + i * r * .4; [-1, 1].forEach(sg => { x.beginPath(); x.moveTo(lx, sg * r * .45); x.lineTo(lx + Math.sin(t * .2 + i) * r * .12, sg * r * .8); x.stroke(); }); } x.fillStyle = '#5c4630'; x.beginPath(); x.arc(r * .8, -r * .15, r * .07, 0, TAU); x.arc(r * .8, r * .15, r * .07, 0, TAU); x.fill(); }
   else if(a.k === 'amb'){ x.rotate(-ang); blob(0, 0, r, 30, .12, a.wob); x.fillStyle = 'rgba(169,193,214,.7)'; x.fill(); x.strokeStyle = '#6b8aa6'; x.stroke(); x.fillStyle = 'rgba(80,100,140,.55)'; x.beginPath(); x.arc(r * .15, -r * .1, r * .25, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.arc(-r * .3, r * .3, r * .12, 0, TAU); x.fill(); }
   else if(a.k === 'par'){ x.fillStyle = 'rgba(185,217,158,.85)'; x.strokeStyle = '#6d9a4c'; x.beginPath(); x.ellipse(0, 0, r, r * .42, 0, 0, TAU); x.fill(); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = Math.max(.8 / cam.z, r * .03); x.beginPath(); for(let i = 0; i < 36; i++){ const an = i / 36 * TAU, ex = Math.cos(an) * r, ey = Math.sin(an) * r * .42; x.moveTo(ex, ey); x.lineTo(ex * 1.12 + Math.sin(t * .5 + i) * r * .03, ey * 1.25); } x.stroke(); x.fillStyle = 'rgba(70,110,50,.5)'; x.beginPath(); x.ellipse(-r * .1, 0, r * .25, r * .14, 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(r * .35, r * .12, r * .2, r * .08, .5, 0, TAU); x.fill(); }
   else if(a.k === 'did'){ x.fillStyle = col; x.strokeStyle = '#a0733f'; x.beginPath(); x.ellipse(0, 0, r, r * .8, 0, 0, TAU); x.fill(); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.55)'; [-.35, .35].forEach(k => { x.beginPath(); for(let i = -8; i <= 8; i++){ const yy = i / 8 * r * .78; x.moveTo(k * r, yy); x.lineTo(k * r + Math.sin(t * .6 + i) * r * .12 + r * .12, yy); } x.stroke(); }); x.fillStyle = '#a0733f'; x.beginPath(); x.moveTo(r * .9, -r * .18); x.lineTo(r * 1.35, 0); x.lineTo(r * .9, r * .18); x.fill(); }
   else if(a.k === 'rot'){ x.fillStyle = 'rgba(232,201,181,.85)'; x.strokeStyle = '#b08770'; x.beginPath(); x.moveTo(r, -r * .45); x.quadraticCurveTo(0, -r * .55, -r * .9, -r * .12); x.lineTo(-r * 1.2, 0); x.lineTo(-r * .9, r * .12); x.quadraticCurveTo(0, r * .55, r, r * .45); x.closePath(); x.fill(); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.7)'; [-1, 1].forEach(sg => { const cx = r * 1.02, cy = sg * r * .32; x.beginPath(); x.arc(cx, cy, r * .22, 0, TAU); x.stroke(); for(let i = 0; i < 8; i++){ const an = i / 8 * TAU + t * .2 * sg; x.beginPath(); x.moveTo(cx + Math.cos(an) * r * .22, cy + Math.sin(an) * r * .22); x.lineTo(cx + Math.cos(an) * r * .32, cy + Math.sin(an) * r * .32); x.stroke(); } }); x.fillStyle = 'rgba(160,110,80,.5)'; x.beginPath(); x.ellipse(r * .2, 0, r * .25, r * .18, 0, 0, TAU); x.fill(); }
   else if(a.k === 'cop'){ x.fillStyle = 'rgba(204,147,97,.85)'; x.strokeStyle = '#8a5a33'; x.beginPath(); x.ellipse(r * .1, 0, r * .8, r * .42, 0, 0, TAU); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-r * .6, 0); x.lineTo(-r * 1.3, -r * .25); x.lineTo(-r * 1.3, r * .25); x.closePath(); x.fill(); x.beginPath(); [-1, 1].forEach(sg => { x.moveTo(r * .7, sg * r * .15); x.quadraticCurveTo(r * .9, sg * r * 1.1, r * .1, sg * r * 1.5); }); x.stroke(); x.fillStyle = '#e03131'; x.beginPath(); x.arc(r * .75, 0, r * .1, 0, TAU); x.fill(); }
   x.restore();
   if(danger) ring(a, 'rgba(255,90,90,.85)'); else if(edible) ring(a, 'rgba(120,230,140,.6)');
  }
  function drawPlayer(){
   const p = g.p, r = p.r, st = g.st, t = g.t;
   if(p.inv > 0 && (p.inv / 6 | 0) % 2) return;
   x.save(); x.translate(p.x, p.y);
   if(st.glow){ const gg = x.createRadialGradient(0, 0, r * .5, 0, 0, r * 2.6); gg.addColorStop(0, 'rgba(160,255,230,.35)'); gg.addColorStop(1, 'rgba(160,255,230,0)'); x.fillStyle = gg; x.beginPath(); x.arc(0, 0, r * 2.6, 0, TAU); x.fill(); }
   x.rotate(p.a);
   const lw = Math.max(1 / cam.z, r * (st.armor < 1 ? .13 : .07));
   if(g.tree.b_fla || g.muts.indexOf('flag2') >= 0){ x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = Math.max(1 / cam.z, r * .06); const nf = g.muts.indexOf('flag2') >= 0 ? 2 : 1; for(let k = 0; k < nf; k++){ x.beginPath(); x.moveTo(-r * .95, (k - (nf - 1) / 2) * r * .3); for(let i = 1; i <= 12; i++) x.lineTo(-r - i * r * .16, (k - (nf - 1) / 2) * r * .3 + Math.sin(t * .5 + i * .9) * r * .18); x.stroke(); } }
   if(g.tree.b_cil){ x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = Math.max(.8 / cam.z, r * .025); x.beginPath(); for(let i = 0; i < 40; i++){ const an = i / 40 * TAU, b = Math.sin(t * .4 + i * .7) * .12; x.moveTo(Math.cos(an) * r, Math.sin(an) * r); x.lineTo(Math.cos(an + b) * r * 1.16, Math.sin(an + b) * r * 1.16); } x.stroke(); }
   if(st.spikes){ x.fillStyle = '#d0ebff'; for(let i = 0; i < 14; i++){ const an = i / 14 * TAU; x.beginPath(); x.moveTo(Math.cos(an - .07) * r, Math.sin(an - .07) * r); x.lineTo(Math.cos(an) * r * 1.22, Math.sin(an) * r * 1.22); x.lineTo(Math.cos(an + .07) * r, Math.sin(an + .07) * r); x.fill(); } }
   if(g.stage >= 3){
    x.save(); x.scale(1.25, .8); blob(0, 0, r, 34, .03, t * .05);
    const bg = x.createRadialGradient(-r * .2, -r * .2, r * .1, 0, 0, r); bg.addColorStop(0, '#d3f9d8'); bg.addColorStop(1, '#69db7c'); x.fillStyle = bg; x.fill(); x.strokeStyle = st.armor < 1 ? '#7c6a2a' : '#2b8a3e'; x.lineWidth = lw; x.stroke(); x.restore();
    x.fillStyle = '#212529'; x.beginPath(); x.arc(r * 1.0, -r * .22, r * .09, 0, TAU); x.arc(r * 1.0, r * .22, r * .09, 0, TAU); x.fill();
    x.fillStyle = 'rgba(43,138,62,.35)'; for(let i = 0; i < 9; i++){ x.beginPath(); x.arc(-r * .8 + i * r * .2, Math.sin(i * 1.7) * r * .25, r * .14, 0, TAU); x.fill(); }
   } else if(g.stage === 2){
    blob(0, 0, r, 30, .025, t * .05); x.fillStyle = 'rgba(178,242,187,.35)'; x.fill(); x.strokeStyle = st.armor < 1 ? '#7c6a2a' : '#2b8a3e'; x.lineWidth = lw; x.stroke();
    const nc = Math.min(19, 4 + g.lv), cr = r * (nc > 10 ? .2 : .26);
    for(let i = 0; i < nc; i++){ const rr = i === 0 ? 0 : i < 7 ? r * .42 : r * .76, an = i < 7 ? i / 6 * TAU : (i - 7) / 12 * TAU + .26; const cx = Math.cos(an) * rr, cy = Math.sin(an) * rr;
     x.fillStyle = '#8ce99a'; x.strokeStyle = '#2f9e44'; x.lineWidth = Math.max(.8 / cam.z, r * .02); x.beginPath(); x.arc(cx, cy, cr, 0, TAU); x.fill(); x.stroke(); x.fillStyle = '#7048e8'; x.beginPath(); x.arc(cx, cy, cr * .3, 0, TAU); x.fill(); }
   } else {
    blob(0, 0, r, 26, .035, t * .06);
    const bg = x.createRadialGradient(-r * .25, -r * .25, r * .1, 0, 0, r); bg.addColorStop(0, '#e6fcf5'); bg.addColorStop(1, g.stage ? '#63e6be' : '#38d9a9'); x.fillStyle = bg; x.fill(); x.strokeStyle = st.armor < 1 ? '#7c6a2a' : '#087f5b'; x.lineWidth = lw; x.stroke();
    if(g.stage === 0){ x.strokeStyle = 'rgba(112,72,232,.6)'; x.lineWidth = Math.max(.8 / cam.z, r * .05); x.beginPath(); for(let i = 0; i < 14; i++){ const an = i * .9; x.lineTo(Math.cos(an) * r * .35 + Math.sin(i) * r * .1, Math.sin(an) * r * .25); } x.stroke(); }
    else { x.fillStyle = 'rgba(112,72,232,.55)'; x.beginPath(); x.arc(-r * .1, 0, r * .32, 0, TAU); x.fill(); x.fillStyle = '#5f3dc4'; x.beginPath(); x.arc(-r * .05, -r * .05, r * .1, 0, TAU); x.fill(); }
    if(g.tree.m_mit){ x.fillStyle = '#ff922b'; [[.45, -.3], [.35, .4], [-.5, .45]].forEach(q => { x.beginPath(); x.ellipse(q[0] * r, q[1] * r, r * .14, r * .07, q[0] * 3, 0, TAU); x.fill(); }); }
    if(g.tree.m_chl){ x.fillStyle = '#2f9e44'; [[.5, .1], [-.45, -.4], [.05, .55]].forEach(q => { x.beginPath(); x.ellipse(q[0] * r, q[1] * r, r * .16, r * .09, q[1] * 3, 0, TAU); x.fill(); }); }
   }
   if(g.tumor > 0){ const nt = Math.ceil(g.tumor / 12); for(let i = 0; i < nt; i++){ const an = i * 2.3, rr = r * (.2 + (i % 3) * .2); x.fillStyle = 'rgba(95,10,60,' + (.45 + g.tumor / 250) + ')'; x.beginPath(); x.arc(Math.cos(an) * rr, Math.sin(an) * rr * .7, r * (.08 + g.tumor / 900), 0, TAU); x.fill(); } }
   x.restore();
  }
  function bar(px, py, bw, v, max, col, label, warn){
   x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(px, py, bw, 14); x.fillStyle = warn && (g.t / 15 | 0) % 2 ? '#fff' : col; x.fillRect(px + 2, py + 2, (bw - 4) * cl(v / max, 0, 1), 10);
   x.fillStyle = '#fff'; x.font = '700 10px Roboto,sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(label + ' ' + Math.round(v), px + 5, py + 7.5);
  }
  function drawHud(){
   const bw = Math.min(170, w * .34);
   bar(10, 10, bw, g.hp, g.st.hpMax, '#ff6b6b', 'Membrane', g.hp < g.st.hpMax * .25);
   bar(10, 28, bw, g.atp, g.st.atpMax, '#fcc419', 'ATP', g.atp < 10);
   bar(10, 46, bw, g.dmg, 100, g.dmg > 70 ? '#e64980' : '#9775fa', 'DNA damage', g.dmg > 75);
   if(g.stage >= 2) bar(10, 64, bw, g.tumor, 100, '#a61e4d', 'Tumor', g.tumor > 50);
   const S = STAGES[g.stage];
   x.textAlign = 'right'; x.textBaseline = 'top'; x.fillStyle = '#fff'; x.font = '900 18px "Londrina Solid",Impact,sans-serif'; x.fillText(S.ico + ' ' + S.n + ' · Lv ' + g.lv, w - 10, 8);
   x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(w - 10 - bw, 32, bw, 8); x.fillStyle = '#69db7c'; x.fillRect(w - 10 - bw, 32, bw * cl(g.xp / need(g.lv), 0, 1), 8);
   x.font = '700 12px Roboto,sans-serif'; x.fillStyle = '#d0ebff'; x.fillText('🧬 ' + g.dna + ' DNA  ·  score ' + scoreNow(), w - 10, 46);
   x.textAlign = 'left'; x.textBaseline = 'bottom';
   const lb0 = h - (w < 560 ? 72 : 12);
   g.log.forEach((m, i) => { x.globalAlpha = Math.min(1, m.t / 40); x.font = '700 12px Roboto,sans-serif'; const ty = lb0 - i * 18; const tw = x.measureText(m.m).width; x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(8, ty - 15, tw + 10, 17); x.fillStyle = m.c; x.fillText(m.m, 13, ty); });
   x.globalAlpha = 1;
  }
  var lastBtn = '';
  function draw(){ if(!g) return; drawWorld(); drawHud(); const lb = g.dna + (canBuyAny() ? '*' : ''); if(lb !== lastBtn){ lastBtn = lb; bEvo.innerHTML = '🧬<span>Evolve</span><b>' + g.dna + '</b>'; bEvo.classList.toggle('gn-cellhot', lb.slice(-1) === '*'); } }
  const canBuyAny = () => TREE.some(t => avail(t) && g.dna >= t.c);

  /* ---------- overlays ---------- */
  const Q = [];
  function queue(fn){ Q.push(fn); if(!overlay) nextQ(); }
  function nextQ(){ const fn = Q.shift(); if(fn) fn(); }
  function open(node){ ov.innerHTML = ''; ov.append(node); ov.classList.add('on'); overlay = node; paused = true; }
  function close(){ ov.classList.remove('on'); ov.innerHTML = ''; overlay = null; if(Q.length) nextQ(); else { paused = !g || g.over; lt = performance.now(); } }
  const B = (t, f, cls) => { const b = el('button', {cls: 'gn-btn' + (cls ? ' ' + cls : ''), type: 'button', html: t}); b.addEventListener('click', f); return b; };

  function showStart(){
   open(el('div', {cls: 'gn-cbox'}, [
    el('div', {cls: 'gn-cbig', txt: '🦠'}), el('h3', {txt: 'Primordial'}),
    el('p', {txt: 'Start as a single bacterium in a drop of pond water. Absorb molecules, avoid the things that eat you, and evolve your way from one cell to a tiny animal. Spend DNA points on a tree of real cell biology, and keep an eye on DNA damage: once you are multicellular, broken DNA turns into cancer.'}),
    el('p', {cls: 'gn-cmini', html: 'Best score: <b>' + best + '</b>'}),
    el('div', {cls: 'gn-row'}, [B('▶ Start evolving', () => { fresh(); close(); queue(() => showStage(0)); }), B('📖 How to play', () => { if(window.GN && GN.menu) GN.menu('help'); })])
   ]));
  }
  function showStage(i){
   const S = STAGES[i]; if(i) SND('win');
   open(el('div', {cls: 'gn-cbox'}, [el('div', {cls: 'gn-cbig', txt: S.ico}), el('h3', {txt: 'Stage ' + (i + 1) + ': ' + S.n}), el('p', {txt: S.txt}), i ? el('p', {cls: 'gn-cmini', txt: '+3 DNA points for evolving.'}) : null, el('div', {cls: 'gn-row'}, [B('Continue', close)])]));
  }
  function card(m, fn){ const b = el('button', {cls: 'gn-ccard gn-c-' + m.p, type: 'button'}, [el('div', {cls: 'gn-cci', txt: m.i}), el('b', {txt: m.n}), el('span', {cls: 'gn-ctag', txt: m.p === 'mixed' ? 'trade-off' : m.p}), el('div', {cls: 'gn-cce', txt: m.e}), el('div', {cls: 'gn-ccs', txt: m.s})]); b.addEventListener('click', fn); return b; }
  function showCards(title, sub, list, canSkip){
   if(!list.length){ close(); return; }
   const take = m => { SND('power'); g.muts.push(m.id); recompute(); say('Mutation: ' + m.i + ' ' + m.n, '#9AE6B4'); close(); };
   const box = el('div', {cls: 'gn-cbox gn-cwide'}, [el('h3', {txt: title}), el('p', {txt: sub}), el('div', {cls: 'gn-ccards'}, list.map((m, i) => card(m, () => take(m)))), canSkip ? el('div', {cls: 'gn-row'}, [B('Spit it out', close)]) : null]);
   box._keys = list.map(m => () => take(m));
   open(box);
  }
  function avail(t){ if(g.tree[t.id]) return false; if((t.st || 0) > g.stage) return false; return (t.r || []).every(id => g.tree[id]); }
  function showTree(tab, sel){
   tab = tab || showTree.tab || 'met'; showTree.tab = tab;
   const box = el('div', {cls: 'gn-cbox gn-cwide gn-ctree'});
   const tabs = el('div', {cls: 'gn-ctabs'});
   Object.keys(BR).forEach(k => tabs.append(B(BR[k][2] + ' ' + BR[k][0], () => showTree(k), tab === k ? 'gn-con' : '')));
   tabs.append(B('🎲 Mutations (' + g.muts.length + ')', () => showTree('mut'), tab === 'mut' ? 'gn-con' : ''));
   box.append(el('div', {cls: 'gn-chead'}, [el('h3', {txt: 'Evolve'}), el('span', {cls: 'gn-cdna', txt: '🧬 ' + g.dna + ' DNA points'})]), tabs);
   const info = el('div', {cls: 'gn-cinfo', txt: tab === 'mut' ? 'Mutations you picked or got by accident. Bad ones come from DNA damage.' : 'Pick a node to read what it does. Earn DNA from nucleotides (blue), cell division and eating cells.'});
   if(tab === 'mut'){
    const list = el('div', {cls: 'gn-cmlist'});
    if(!g.muts.length) list.append(el('p', {txt: 'No mutations yet. Divide, absorb plasmids or let your DNA get damaged.'}));
    g.muts.forEach(id => { const m = MI[id]; list.append(el('div', {cls: 'gn-cmrow gn-c-' + m.p}, [el('span', {txt: m.i}), el('b', {txt: m.n}), el('small', {txt: m.e})])); });
    box.append(list);
   } else {
    const nodes = TREE.filter(t => t.br === tab), rows = Math.max(...nodes.map(t => t.p[1])) + 1, col = BR[tab][1];
    const grid = el('div', {cls: 'gn-cgrid', css: 'height:' + (rows * 82 + 8) + 'px'});
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 300 ' + (rows * 82 + 8)); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('class', 'gn-clines');
    const P = t => [50 + t.p[0] * 100, 44 + t.p[1] * 82];
    nodes.forEach(t => (t.r || []).forEach(rid => { const a = P(TI[rid]), b = P(t), ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ln.setAttribute('x1', a[0]); ln.setAttribute('y1', a[1]); ln.setAttribute('x2', b[0]); ln.setAttribute('y2', b[1]); ln.setAttribute('stroke', g.tree[rid] ? col : '#ccc'); ln.setAttribute('stroke-width', '3'); ln.setAttribute('vector-effect', 'non-scaling-stroke'); svg.append(ln); }));
    grid.append(svg);
    nodes.forEach(t => {
     const own = !!g.tree[t.id], ok = avail(t), afford = ok && g.dna >= t.c;
     const nb = el('button', {cls: 'gn-cnode' + (own ? ' own' : ok ? (afford ? ' can' : ' ok') : ' lock'), type: 'button', css: 'left:' + (t.p[0] * 33.33 + 16.66) + '%;top:' + (t.p[1] * 82 + 44) + 'px;--nc:' + col, 'aria-label': t.n},
      [el('span', {txt: own ? '✓' : ok ? String(t.c) : '🔒'}), el('small', {txt: t.n})]);
     nb.addEventListener('click', () => {
      info.innerHTML = '';
      const req = (t.st || 0) > g.stage ? 'Needs the ' + STAGES[t.st].n + ' stage (level ' + STAGES[t.st].lv + ').' : (t.r || []).filter(id => !g.tree[id]).length ? 'Needs ' + (t.r || []).filter(id => !g.tree[id]).map(id => TI[id].n).join(' and ') + ' first.' : '';
      info.append(el('b', {txt: t.n + (own ? ' (evolved)' : ' · ' + t.c + ' DNA')}), el('div', {cls: 'gn-cce', txt: t.e}), el('div', {cls: 'gn-ccs', txt: t.s}), req ? el('div', {cls: 'gn-creq', txt: req}) : null);
      if(!own && ok) info.append(B(afford ? 'Evolve ' + t.n + ' (' + t.c + ' DNA)' : 'Need ' + (t.c - g.dna) + ' more DNA', () => { if(g.dna < t.c) return; g.dna -= t.c; g.tree[t.id] = 1; recompute(); SND('coin'); say('Evolved ' + t.n, col); showTree(tab, t.id); }, afford ? 'gn-cbuy' : 'gn-cbuy dis'));
     });
     grid.append(nb);
     if(sel === t.id) setTimeout(() => nb.click(), 0);
    });
    box.append(grid);
   }
   box.append(info, el('div', {cls: 'gn-row'}, [B('▶ Back to the pond', close)]));
   open(box);
  }
  function showOver(cause, score, nb){
   const S = STAGES[g.stage];
   open(el('div', {cls: 'gn-cbox'}, [
    el('div', {cls: 'gn-cbig', txt: cause.indexOf('Cancer') === 0 ? '🧨' : '💀'}), el('h3', {txt: 'Extinct'}), el('p', {txt: cause}),
    el('div', {cls: 'gn-cstats'}, [['Stage', S.ico + ' ' + S.n], ['Level', g.lv], ['Cells eaten', g.kills], ['Mutations', g.muts.length], ['Survived', Math.floor(g.time / 60) + 'm ' + Math.floor(g.time % 60) + 's'], ['Score', score + (nb ? ' 🎉 best' : '')]].map(q => el('div', {}, [el('small', {txt: q[0]}), el('b', {txt: String(q[1])})]))),
    el('div', {cls: 'gn-row'}, [B('🦠 Evolve again', () => { fresh(); close(); queue(() => showStage(0)); })])
   ]));
  }
  function showWin(){
   const score = scoreNow(); if(window.GNP) GNP.report('cell', score); if(score > best){ best = score; L.s('cell', best); }
   open(el('div', {cls: 'gn-cbox'}, [el('div', {cls: 'gn-cbig', txt: '🌊'}), el('h3', {txt: 'Out of the microscope'}),
    el('p', {txt: 'You went from one bacterium to an animal big enough to see without a microscope. Life took about 3 billion years to do that, and when it finally happened, around 540 million years ago, the Cambrian explosion filled the oceans with animals.'}),
    el('p', {cls: 'gn-cmini', html: 'Score so far: <b>' + score + '</b>. Keep going for a higher score: the pond does not stop.'}),
    el('div', {cls: 'gn-row'}, [B('Keep evolving', close)])]));
  }

  /* ---------- input ---------- */
  const KM = {ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd'};
  const kd = e => {
   if(e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
   if(overlay){ if(overlay._keys && /^[1-3]$/.test(e.key) && overlay._keys[+e.key - 1]){ e.preventDefault(); overlay._keys[+e.key - 1](); } return; }
   const k = KM[e.key]; if(k){ e.preventDefault(); K[k] = true; return; }
   if(e.key === ' ' || e.key === 'Shift'){ e.preventDefault(); K.dash = true; }
   else if(e.key === 'e' || e.key === 'E'){ e.preventDefault(); if(g && !g.over) showTree(); }
   else if(e.key === 'p' || e.key === 'P'){ e.preventDefault(); togglePause(); }
  };
  const ku = e => { const k = KM[e.key]; if(k){ K[k] = false; } };
  const blur = () => { Object.keys(K).forEach(k => K[k] = false); };
  D.addEventListener('keydown', kd); D.addEventListener('keyup', ku); window.addEventListener('blur', blur);
  const sp = e => { const b = c.getBoundingClientRect(); ptr.x = (e.clientX - b.left) * w / b.width; ptr.y = (e.clientY - b.top) * h / b.height; };
  c.addEventListener('pointermove', e => { sp(e); if(e.pointerType === 'mouse' || e.buttons) ptr.on = true; });
  c.addEventListener('pointerdown', e => { sp(e); ptr.on = true; try{ c.setPointerCapture(e.pointerId); }catch(_){} });
  c.addEventListener('pointerup', e => { if(e.pointerType !== 'mouse') ptr.on = false; });
  c.addEventListener('pointerleave', () => { ptr.on = false; });
  c.addEventListener('pointercancel', () => { ptr.on = false; });
  c.addEventListener('dblclick', () => { K.dash = true; });
  bEvo.addEventListener('click', () => { if(g && !g.over && !overlay) showTree(); });
  bDash.addEventListener('click', () => { K.dash = true; });
  function togglePause(){ if(window.GN && GN.menu) GN.menu(); }
  setTimeout(() => { if(D.activeElement && D.activeElement.blur) D.activeElement.blur(); }, 0);

  /* ---------- loop ---------- */
  fresh(); paused = true; showStart();
  const loop = now => { const f = Math.min(3, (now - lt) / 16.667); lt = now; if(g && !paused && !g.over) update(f); else if(g && g.over){ for(const q of g.fx){ q.x += q.vx * f; q.y += q.vy * f; q.l -= f; } g.fx = g.fx.filter(q => q.l > 0); } draw(); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); D.removeEventListener('keydown', kd); D.removeEventListener('keyup', ku); window.removeEventListener('blur', blur); };
 }}
 };
}); })(); })();
