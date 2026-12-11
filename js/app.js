import { SONGS, CATEGORIES, PATTERNS } from './songs.js';
import { isNC, setGuitar, transposeChord, chordDifficulty, chordSVG, getShape, parseChord, chordHue, ALL_CHORDS, FINGER_COLORS, FINGER_NAMES, CHORD_RE } from './chords.js';
import { audio, strum, arpeggio, click, tone, setInstrument, preloadSound, INSTRUMENTS } from './audio.js';
import { openGuide, neckSVG, stepsHTML, handSVG } from './guide.js';
import { startTuner, stopTuner, tuningTargets, midiName, noteFr } from './tuner.js';

const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ——— Stockage ———
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('gratte.' + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem('gratte.' + k, JSON.stringify(v)); },
};
let prefs = store.get('prefs', { speed: 0.75, sound: true, click: true, loop: true, help: true, cat: 'mx' });
const savePrefs = () => store.set('prefs', prefs);
let guitar = store.get('guitar', { tune: 0, s6: 'normal', hasCapo: true });
setGuitar(guitar);
setInstrument(prefs.inst || 'steel');
const saveGuitar = () => { store.set('guitar', guitar); setGuitar(guitar); };
const mySongs = () => store.get('songs', []);
const allSongs = () => [...SONGS, ...mySongs()];
const findSong = (id) => allSongs().find((s) => s.id === id);

const chordPill = (c) => `<span class="pill" style="--h:${chordHue(c)}">${esc(c)}</span>`;
const levelDots = (n) => `<span class="lvl" title="Difficulté">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
const uniqueChords = (song) => [...new Set(song.sections.flatMap((s) => s.bars.flatMap((b) => b.split(/\s+/))))].filter((c) => c && !isNC(c));
const ARROW = { D: '↓', U: '↑', B: '●', '-': '' };

// ——— Navigation ———
let tab = 'songs';
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => go(b.dataset.tab)));
function go(t) {
  if (tab === 'tuner' && t !== 'tuner') stopTuner();
  tab = t;
  document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
  ({ songs: renderSongs, chords: renderChords, tuner: renderTuner, add: () => renderAdd() })[t]();
  view.scrollTop = 0;
  window.scrollTo(0, 0);
}

// ——— Aide / installation ———
function helpCard() {
  if (!prefs.help) return '';
  return `<section class="card help">
    <button class="x" data-act="hide-help" aria-label="Fermer">✕</button>
    <h3>Pas besoin de savoir lire une partition</h3>
    <div class="help-neck">${neckSVG('C')}</div>
    <div class="help-row">
      <ul>
        <li>C’est <b>ta guitare comme tu la tiens</b>, vue d’en haut : la tête à gauche, la <b>corde la plus grosse en haut</b>. On compte les cordes depuis le haut : <b>1</b> = la plus grosse, <b>6</b> = la plus fine.</li>
        <li><b class="dot" style="background:${FINGER_COLORS[1]}">1</b> rond coloré = pose ce doigt là, juste avant la barrette métallique. Le chiffre et la couleur disent quel doigt (voir en bas).</li>
        <li><b class="o">○</b> corde jouée à vide (sans doigt) &nbsp; <b class="xx">✕</b> ne pas la jouer</li>
        <li>« case 1 » = le premier espace en partant de la tête, « case 2 » le suivant, etc.</li>
        <li>Pendant le morceau, suis les flèches : <b class="ar">↓</b> gratter vers le bas, <b class="ar up">↑</b> vers le haut.</li>
      </ul></div>
    <div class="legend hand-legend">${handSVG()}<div>${[1, 2, 3, 4].map((f) => `<span><b class="dot" style="background:${FINGER_COLORS[f]}">${f}</b>${FINGER_NAMES[f]}</span>`).join('')}</div></div>
  </section>`;
}
function installCard() {
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (standalone || !ios || store.get('noinstall', false)) return '';
  return `<section class="card install"><button class="x" data-act="hide-install" aria-label="Fermer">✕</button>
    <b>Installe Gratte sur ton iPhone :</b> touche <span class="share">⬆︎</span> Partager en bas de Safari, puis « Sur l’écran d’accueil ». L’app marche ensuite hors connexion.</section>`;
}
view.addEventListener('click', (e) => {
  const a = e.target.closest('[data-act]');
  if (!a) return;
  if (a.dataset.act === 'hide-help') { prefs.help = false; savePrefs(); renderSongs(); }
  if (a.dataset.act === 'hide-install') { store.set('noinstall', true); renderSongs(); }
});

// ——— Morceaux ———
function renderSongs() {
  const cat = prefs.cat;
  const list = allSongs().filter((s) => s.cat === cat);
  view.innerHTML = `
    <header class="top"><h1>Gratte<span>🎸</span></h1><p>Joue tes morceaux préférés en suivant les couleurs et les flèches.</p></header>
    ${installCard()}${helpCard()}
    <nav class="chips">${CATEGORIES.map((c) => `<button class="chip ${c.id === cat ? 'on' : ''}" data-cat="${c.id}">${c.emoji} ${c.label}</button>`).join('')}</nav>
    <div class="songs">
      ${list.map((s) => `<button class="song" data-id="${esc(s.id)}">
        <div class="song-top"><div><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></div>${levelDots(s.level || 1)}</div>
        <div class="song-meta">${uniqueChords(s).map(chordPill).join('')}
          ${s.capo ? `<span class="tag">Capo ${s.capo}</span>` : ''}${s.simplified ? '<span class="tag soft">simplifié</span>' : ''}${s.style ? '<span class="tag soft">ambiance</span>' : ''}</div>
      </button>`).join('') || `<div class="empty">Aucun morceau ici pour l’instant.<br><button class="btn" id="go-add">➕ Ajouter un morceau</button></div>`}
    </div>
    ${cat === 'an' ? '<p class="note">Les openings d’anime ont souvent des accords compliqués : ici, ce sont les suites d’accords typiques du genre. Pour un générique précis, copie ses accords depuis un site de tablatures dans l’onglet « Ajouter ».</p>' : ''}
    ${cat !== 'me' ? '<p class="note">Il te manque une chanson ? Onglet <b>Ajouter</b> : colle ses accords, l’app la transforme en morceau visuel.</p>' : ''}`;
  view.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { prefs.cat = b.dataset.cat; savePrefs(); renderSongs(); }));
  view.querySelectorAll('.song').forEach((b) => b.addEventListener('click', () => openPlayer(b.dataset.id)));
  $('#go-add')?.addEventListener('click', () => go('add'));
}

// ——— Capo et transposition par morceau ———
const mod12 = (n) => ((((n + 6) % 12) + 12) % 12) - 6; // ramène dans -6..5
const scoreFor = (song, t) => uniqueChords(song).reduce((a, c) => a + chordDifficulty(transposeChord(c, t)), 0);
function bestSamePitch(song) {
  let best = null;
  for (const c of guitar.hasCapo ? [0, 1, 2, 3, 4, 5, 6, 7] : [0]) {
    const t = mod12((song.capo || 0) - guitar.tune - c);
    const sc = scoreFor(song, t) + c * 0.2;
    if (!best || sc < best.sc) best = { capo: c, t, sc };
  }
  return best;
}
function easiest(song) {
  let best = null;
  for (const c of guitar.hasCapo ? [0, 1, 2, 3, 4, 5] : [0]) for (let t = -6; t < 6; t++) {
    const sc = scoreFor(song, t) + c * 0.2 + Math.abs(t) * 0.05;
    if (!best || sc < best.sc) best = { capo: c, t, sc };
  }
  return best;
}
function songCfg(song) {
  const saved = store.get('songcfg', {})[song.id];
  if (saved) return saved;
  // Accordage décalé (capo virtuel ou plus bas) : mêmes accords, capo ajusté si c'est possible.
  const c0 = (song.capo || 0) - guitar.tune;
  if (c0 >= 0 && (guitar.hasCapo || c0 === 0)) return { capo: c0, t: 0 };
  const b = bestSamePitch(song);
  return { capo: b.capo, t: b.t };
}
const pitchDiff = (song, cfg) => mod12(cfg.t + cfg.capo + guitar.tune - (song.capo || 0));
function applyCfg(song, cfg) {
  return { ...song, capo: cfg.capo, t: cfg.t, origCapo: song.capo || 0,
    sections: song.sections.map((sec) => ({ ...sec, bars: sec.bars.map((b) => b.split(/\s+/).map((c) => transposeChord(c, cfg.t)).join(' ')) })) };
}
function saveCfg(id, cfg) { const all = store.get('songcfg', {}); all[id] = { capo: cfg.capo, t: mod12(cfg.t) }; store.set('songcfg', all); }

// ——— Lecteur ———
const player = $('#player');
let P = null; // état du lecteur

function buildTimeline(song) {
  const spb = song.beats * song.sub;
  const events = [];
  const bars = [];
  let slot = 0;
  song.sections.forEach((sec) => {
    for (let r = 0; r < (sec.repeat || 1); r++) {
      sec.bars.forEach((bar) => {
        const chords = bar.split(/\s+/).filter(Boolean);
        const len = spb / chords.length;
        bars.push({ start: slot, section: sec.name + ((sec.repeat || 1) > 1 ? ` (${r + 1}/${sec.repeat})` : ''), chords });
        chords.forEach((c, k) => events.push({ chord: c, start: slot + Math.round(k * len), len: Math.round(len), bar: bars.length - 1 }));
        slot += spb;
      });
    }
  });
  return { events, bars, total: slot, spb };
}

function openPlayer(id, keepScroll = false) {
  const base = findSong(id);
  if (!base) return;
  const cfg = songCfg(base);
  const song = applyCfg(base, cfg);
  const diff = pitchDiff(base, cfg);
  const scrollY = keepScroll ? player.scrollTop : 0;
  const tl = buildTimeline(song);
  P = { song, ...tl, playing: false, t0: 0, slotDur: 0, timer: 0, raf: 0, lastSlot: -99, nextSched: 0, wake: null };
  const chords = uniqueChords(song);
  const sheet = base.sheet || store.get('sheets', {})[song.id] || '';
  player.innerHTML = `
    <div class="p-head">
      <button class="icon" id="p-close" aria-label="Retour">‹</button>
      <div class="p-title"><b>${esc(song.title)}</b><small>${esc(song.artist)}</small></div>
      <button class="capo ${song.capo ? '' : 'off'}" id="p-capo">${song.capo ? 'Capo ' + song.capo : 'Sans capo'}</button>
    </div>
    <div class="p-sec"><span id="p-section">${esc(tl.bars[0]?.section || '')}</span><span id="p-bar">Mesure 1/${tl.bars.length}</span></div>
    <div class="stage">
      <div class="now" id="p-now">
        <div class="now-top"><div class="now-name" id="p-now-name"></div><div class="now-help">👆 touche pour le guide complet</div></div>
        <div class="now-svg" id="p-now-svg"></div>
        <div id="p-now-steps"></div>
        <div class="now-bar"><i id="p-now-fill"></i></div>
      </div>
      <div class="next">
        <div class="next-info"><small>Ensuite</small><div class="next-name" id="p-next-name"></div><div class="next-count" id="p-next-count"></div></div>
        <div class="next-svg" id="p-next-svg"></div>
      </div>
    </div>
    <div class="lane ${tl.spb > 12 ? 'dense' : ''}" id="p-lane" style="--n:${tl.spb}">
      ${[...song.pattern].map((s, i) => `<div class="beat ${s}" data-i="${i}"><span>${ARROW[s]}</span><small>${countLabel(i, song)}</small></div>`).join('')}
    </div>
    <div class="timeline" id="p-tl">${tl.bars.map((b, i) => `<button class="tbar" data-bar="${i}">${b.chords.map((c) => `<span style="--h:${chordHue(c)}">${isNC(c) ? '🤫' : esc(c)}</span>`).join('')}</button>`).join('')}</div>
    <div class="controls">
      <button class="icon big2" id="p-restart" aria-label="Recommencer">⏮</button>
      <button class="play" id="p-play" aria-label="Lecture">▶</button>
      <div class="speed"><button class="icon" id="sp-down" aria-label="Moins vite">−</button><div><b id="sp-val"></b><small id="sp-bpm"></small></div><button class="icon" id="sp-up" aria-label="Plus vite">+</button></div>
    </div>
    <div class="toggles">
      <button class="tog ${prefs.sound ? 'on' : ''}" data-pref="sound">🎸 Guitare</button>
      <button class="tog ${prefs.click ? 'on' : ''}" data-pref="click">🥁 Métronome</button>
      <button class="tog ${prefs.loop ? 'on' : ''}" data-pref="loop">🔁 Boucle</button>
    </div>
    <div class="inst"><small>Son</small><div class="segs">${Object.entries(INSTRUMENTS).filter(([k]) => k !== 'synth').map(([k, l]) => `<button class="seg ${(prefs.inst || 'steel') === k ? 'on' : ''}" data-inst="${k}">${l}</button>`).join('')}</div></div><small class="credit">Docerola = la 12 cordes des corridos. Sons de vraie guitare : FluidR3_GM (Frank Wen), licence CC BY 3.0.</small></div>
    <section class="card cfg" id="p-cfg">
      <h3>🎚️ Capo &amp; tonalité</h3>
      <div class="cfg-row"><span>Capo <small>(la pince)</small></span><div class="step"><button class="icon" data-cfg="capo-" aria-label="Capo plus bas">−</button><b>${cfg.capo ? 'case ' + cfg.capo : 'aucun'}</b><button class="icon" data-cfg="capo+" aria-label="Capo plus haut">+</button></div></div>
      <div class="cfg-row"><span>Transposer <small>(change le son)</small></span><div class="step"><button class="icon" data-cfg="t-" aria-label="Plus grave">−</button><b>${cfg.t ? (cfg.t > 0 ? '+' : '') + cfg.t : '0'}</b><button class="icon" data-cfg="t+" aria-label="Plus aigu">+</button></div></div>
      <p class="cfg-pitch ${diff === 0 ? 'ok' : ''}">${diff === 0 ? '✓ Même hauteur que le disque : tu peux jouer par-dessus la chanson.' : `${Math.abs(diff) === 2 ? 'Un ton' : Math.abs(diff) === 1 ? 'Un demi-ton' : Math.abs(diff) + ' demi-tons'} plus ${diff < 0 ? 'grave' : 'aigu'} que le disque.`}</p>
      <div class="cfg-btns"><button class="btn" data-cfg="same">🎯 Comme le disque, le plus simple</button><button class="btn" data-cfg="easy">😌 Les accords les plus faciles</button>${store.get('songcfg', {})[base.id] ? '<button class="btn" data-cfg="reset">↺ Version d’origine</button>' : ''}</div>
      <p class="muted">Pas de capo ? Mets « aucun » : l’app change les accords pour que ça sonne pareil. Enlever le capo = l’app décale les accords à sa place.</p>
      ${base.capo && base.capo <= 2 && guitar.tune !== base.capo ? `<button class="btn" id="p-vcapo">🎸 Accorder ma guitare comme avec un capo case ${base.capo} (sans pince, mêmes accords)</button>` : ''}
      ${guitar.tune > 0 ? `<p class="muted">Ta guitare est accordée « capo virtuel case ${guitar.tune} » (onglet Accordeur).</p>` : ''}
    </section>
    <section class="card orig">
      <h3>🎧 La vraie chanson</h3>
      <p>L’app ne joue que <b>la guitare rythmique</b> (les accords). Le disque a en plus la voix, la guitare solo (le requinto), la basse et la batterie : c’est normal que ça ne sonne pas pareil. Le bon test, c’est de lancer la vraie chanson et de gratter par-dessus. ${diff === 0 ? 'Avec ces réglages, tes accords tombent juste sur le disque.' : ''}</p>
      <a class="btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(base.artist + ' ' + base.title)}" target="_blank" rel="noopener">▶ Écouter sur YouTube</a>
    </section>
    <div class="countin" id="p-countin"></div>
    <section class="p-info">
      ${song.tip ? `<p class="tip">💡 ${esc(cfg.capo === (base.capo || 0) && !cfg.t ? song.tip : song.tip.replace(/^(Capo case \d+|Sans capo)[^.]*\.\s*/, ''))}</p>` : ''}
      ${song.capo ? `<p class="tip">📎 <b>Capo case ${song.capo}</b> : pince le capodastre juste derrière la case ${song.capo}. Les schémas comptent les cases à partir du capo. Pas de capo ? Joue sans : ce sera juste un peu plus grave.</p>` : ''}
      ${song.source ? `<p class="muted">Accords d’après <a href="${esc(song.source)}" target="_blank" rel="noopener">cette grille</a>${song.notes ? ' · ' + esc(song.notes) : ''}</p>` : ''}
      <h3>Les ${chords.length} accords du morceau <small>(touche-en un pour voir comment le faire)</small></h3>
      <div class="grid">${chords.map((c) => `<button class="cc" data-chord="${esc(c)}"><b>${esc(c)}</b>${neckSVG(c, { compact: true })}</button>`).join('')}</div>
      <h3>Rythme de grattage</h3>
      <p class="pat">${[...song.pattern].map((s) => `<span class="${s}">${ARROW[s] || '·'}</span>`).join('')}</p>
      <p class="muted">↓ vers le bas · ↑ vers le haut · ● pouce sur la corde la plus grave de l’accord · rien = on laisse sonner (la main continue de bouger dans le vide).</p>
      <h3>Paroles avec accords</h3>
      ${sheet ? `<div class="sheet-tools"><button class="btn" id="p-scroll">⏬ Défilement auto</button><button class="btn" id="p-sheet-edit">✏️ Remplacer</button></div><div class="sheet" id="p-sheet">${renderSheet(sheet, song.t)}</div>`
        : `<p class="muted">Les paroles sont protégées, l’app ne peut pas les fournir. Mais tu peux ouvrir la page du morceau, tout copier et la coller ici : tu auras les paroles avec les accords en couleur (touche un accord pour voir comment le faire).</p>`}
      <div class="sheet-tools">
        <a class="btn" href="https://www.ultimate-guitar.com/search.php?search_type=title&value=${encodeURIComponent(song.title + ' ' + song.artist.split(/[(,]/)[0])}" target="_blank" rel="noopener">🔎 Ultimate Guitar</a>
        <a class="btn" href="https://www.google.com/search?q=${encodeURIComponent(song.title + ' ' + song.artist.split(/[(,]/)[0] + ' acordes')}" target="_blank" rel="noopener">🔎 Google « acordes »</a>
        ${sheet ? '' : '<button class="btn" id="p-sheet-edit">📋 Coller</button>'}
      </div>
      <div id="p-sheet-form" hidden><textarea id="p-sheet-text" rows="8" placeholder="Colle ici la page copiée (paroles + accords)"></textarea><button class="btn big" id="p-sheet-save">Enregistrer</button></div>
      ${song.cat === 'me' ? `<button class="btn danger" id="p-del">Supprimer ce morceau</button> <button class="btn" id="p-edit">Modifier</button>` : ''}
    </section>`;
  player.hidden = false;
  document.body.classList.add('playing-open');
  player.querySelectorAll('[data-inst]').forEach((b) => b.addEventListener('click', () => {
    prefs.inst = b.dataset.inst; savePrefs(); setInstrument(prefs.inst);
    player.querySelectorAll('[data-inst]').forEach((x) => x.classList.toggle('on', x === b));
    preloadSound().then(() => { if (!P?.playing) strum(P.curEv?.chord && !isNC(P.curEv.chord) ? P.curEv.chord : 'G', 'D', 0, { capo: P.song.capo || 0 }); });
  }));
  $('#p-capo').onclick = () => $('#p-cfg').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('#p-vcapo')?.addEventListener('click', () => {
    guitar.tune = base.capo;
    saveGuitar();
    const all = store.get('songcfg', {}); delete all[base.id]; store.set('songcfg', all);
    closePlayer();
    go('tuner');
  });
  player.querySelectorAll('[data-cfg]').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.cfg;
    let c = { ...cfg };
    if (a === 'capo-' && c.capo > 0) { c.capo--; c.t++; }
    if (a === 'capo+' && c.capo < 9) { c.capo++; c.t--; }
    if (a === 't-') c.t--;
    if (a === 't+') c.t++;
    if (a === 'same') c = bestSamePitch(base);
    if (a === 'easy') c = easiest(base);
    pause();
    if (a === 'reset') { const all = store.get('songcfg', {}); delete all[base.id]; store.set('songcfg', all); }
    else saveCfg(base.id, c);
    openPlayer(base.id, true);
  }));
  showChordAt(0, true);
  updateSpeed();
  preloadSound();
  $('#p-close').onclick = closePlayer;
  $('#p-play').onclick = () => (P.playing ? pause() : play());
  $('#p-restart').onclick = () => { const was = P.playing; pause(); P.pos = 0; showChordAt(0, true); if (was) play(); };
  $('#sp-down').onclick = () => changeSpeed(-0.05);
  $('#sp-up').onclick = () => changeSpeed(0.05);
  player.querySelectorAll('.tog').forEach((b) => b.addEventListener('click', () => { prefs[b.dataset.pref] = !prefs[b.dataset.pref]; savePrefs(); b.classList.toggle('on', prefs[b.dataset.pref]); }));
  player.querySelectorAll('.tbar').forEach((b) => b.addEventListener('click', () => jumpToBar(+b.dataset.bar)));
  player.querySelectorAll('.cc, .sheet .chd').forEach((b) => b.addEventListener('click', () => { pause(); openGuide(b.dataset.chord, { capo: song.capo || 0 }); }));
  $('#p-now').addEventListener('click', () => { if (isNC(P.curEv.chord)) return; pause(); openGuide(P.curEv.chord, { capo: song.capo || 0 }); });
  const sheetEdit = $('#p-sheet-edit');
  if (sheetEdit) sheetEdit.onclick = () => { $('#p-sheet-form').hidden = false; $('#p-sheet-text').value = sheet; $('#p-sheet-text').focus(); };
  $('#p-sheet-save').onclick = () => {
    const txt = $('#p-sheet-text').value;
    if (base.cat === 'me') { const list = mySongs(); const me = list.find((x) => x.id === song.id); if (me) me.sheet = txt; store.set('songs', list); }
    else { const all = store.get('sheets', {}); if (txt.trim()) all[song.id] = txt; else delete all[song.id]; store.set('sheets', all); }
    openPlayer(song.id);
  };
  let scrollT = 0;
  $('#p-scroll')?.addEventListener('click', (e) => {
    if (scrollT) { clearInterval(scrollT); scrollT = 0; e.target.textContent = '⏬ Défilement auto'; return; }
    e.target.textContent = '⏸ Arrêter le défilement';
    scrollT = setInterval(() => { if (player.hidden) { clearInterval(scrollT); return; } player.scrollTop += 1; }, 70 / prefs.speed);
  });
  $('#p-del')?.addEventListener('click', () => { if (confirm('Supprimer « ' + song.title + ' » ?')) { store.set('songs', mySongs().filter((s) => s.id !== song.id)); closePlayer(); renderSongs(); } });
  $('#p-edit')?.addEventListener('click', () => { closePlayer(); go('add'); renderAdd(base); });
  player.scrollTop = scrollY;
}

function countLabel(i, song) {
  if (song.sub === 3) return String(i + 1);
  if (song.sub === 4) return i % 4 === 0 ? String(i / 4 + 1) : i % 4 === 2 ? 'et' : '';
  return i % 2 ? 'et' : String(i / 2 + 1);
}

function closePlayer() {
  pause();
  player.hidden = true;
  player.innerHTML = '';
  document.body.classList.remove('playing-open');
  P = null;
}

const bpmNow = () => Math.round(P.song.bpm * prefs.speed);
function updateSpeed() {
  $('#sp-val').textContent = Math.round(prefs.speed * 100) + ' %';
  $('#sp-bpm').textContent = prefs.speed === 1 ? 'vitesse du disque' : prefs.speed < 1 ? 'plus lent que le disque' : 'plus vite que le disque';
}
function changeSpeed(d) {
  const ac = audio();
  const pos = P.playing ? (ac.currentTime - P.t0) / P.slotDur : null;
  prefs.speed = Math.min(1.25, Math.max(0.35, Math.round((prefs.speed + d) * 100) / 100));
  savePrefs();
  updateSpeed();
  if (P.playing) {
    P.slotDur = 60 / (P.song.bpm * prefs.speed) / P.song.sub;
    P.t0 = ac.currentTime - pos * P.slotDur;
    P.nextSched = Math.max(P.nextSched, Math.ceil(pos + 0.01));
  }
}

const eventAt = (slot) => {
  let e = P.events[0];
  for (const ev of P.events) { if (ev.start <= slot) e = ev; else break; }
  return e;
};

function showChordAt(slot, force) {
  const ev = eventAt(slot);
  const idx = P.events.indexOf(ev);
  if (force || P.curEv !== ev) {
    P.curEv = ev;
    const next = P.events[idx + 1] || (prefs.loop ? P.events[0] : null);
    $('#p-now-name').textContent = isNC(ev.chord) ? 'Pause' : ev.chord;
    player.querySelector('.now-help').style.visibility = isNC(ev.chord) ? 'hidden' : '';
    $('#p-now-name').style.setProperty('--h', chordHue(ev.chord));
    $('#p-now-svg').innerHTML = neckSVG(ev.chord);
    $('#p-now-steps').innerHTML = stepsHTML(ev.chord);
    $('#p-next-name').textContent = next ? (isNC(next.chord) ? 'Pause' : next.chord) : 'Fin';
    $('#p-next-svg').innerHTML = next ? neckSVG(next.chord, { compact: true }) : '';
    const now = $('#p-now');
    now.classList.remove('pulse'); void now.offsetWidth; now.classList.add('pulse');
    const bar = P.bars[ev.bar];
    $('#p-section').textContent = bar.section;
    $('#p-bar').textContent = `Mesure ${ev.bar + 1}/${P.bars.length}`;
    player.querySelectorAll('.tbar.on').forEach((b) => b.classList.remove('on'));
    const tb = player.querySelector(`.tbar[data-bar="${ev.bar}"]`);
    if (tb) { tb.classList.add('on'); tb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: P.playing ? 'smooth' : 'auto' }); }
  }
  return ev;
}

async function play() {
  const ac = audio();
  if (P.starting || P.playing) return;
  // Laisse le temps aux échantillons de guitare d'arriver (première fois seulement).
  const me = P;
  me.starting = true;
  await Promise.race([preloadSound(), new Promise((r) => setTimeout(r, 2500))]);
  me.starting = false;
  if (P !== me) return;
  P.slotDur = 60 / (P.song.bpm * prefs.speed) / P.song.sub;
  const startSlot = P.pos || 0;
  const countIn = startSlot === 0 ? P.song.beats * P.song.sub : 0; // une mesure de décompte au début
  P.t0 = ac.currentTime + 0.15 + countIn * P.slotDur - startSlot * P.slotDur;
  P.nextSched = startSlot - countIn;
  P.countInEnd = countIn ? P.t0 : 0;
  P.playing = true;
  $('#p-play').textContent = '❚❚';
  $('#p-play').classList.add('on');
  P.timer = setInterval(schedule, 25);
  schedule();
  P.raf = requestAnimationFrame(frame);
  try { P.wake = await navigator.wakeLock?.request('screen'); } catch {}
}

function pause() {
  if (!P || !P.playing) return;
  const ac = audio();
  P.pos = Math.max(0, Math.floor((ac.currentTime - P.t0) / P.slotDur));
  if (P.pos >= P.total) P.pos = 0;
  P.pos -= P.pos % P.spb; // reprend au début de la mesure
  P.playing = false;
  clearInterval(P.timer);
  cancelAnimationFrame(P.raf);
  $('#p-play').textContent = '▶';
  $('#p-play').classList.remove('on');
  $('#p-countin').textContent = '';
  player.querySelectorAll('.beat.hit').forEach((b) => b.classList.remove('hit'));
  try { P.wake?.release(); } catch {}
  P.wake = null;
}

function jumpToBar(i) {
  const was = P.playing;
  pause();
  P.pos = P.bars[i].start;
  showChordAt(P.pos, true);
  if (was) {
    const ac = audio();
    P.slotDur = 60 / (P.song.bpm * prefs.speed) / P.song.sub;
    P.t0 = ac.currentTime + 0.1 - P.pos * P.slotDur;
    P.nextSched = P.pos;
    P.countInEnd = 0;
    P.playing = true;
    $('#p-play').textContent = '❚❚';
    $('#p-play').classList.add('on');
    P.timer = setInterval(schedule, 25);
    P.raf = requestAnimationFrame(frame);
  }
}

function schedule() {
  const ac = audio();
  const horizon = ac.currentTime + 0.12;
  while (P.t0 + P.nextSched * P.slotDur < horizon) {
    let s = P.nextSched;
    const when = P.t0 + s * P.slotDur;
    if (s >= P.total) {
      if (prefs.loop) { P.t0 += P.total * P.slotDur; P.nextSched -= P.total; continue; }
      P.nextSched = Infinity;
      const song = P.song;
      setTimeout(() => { if (P && P.song === song && P.playing) { pause(); P.pos = 0; showChordAt(0, true); } }, (when - ac.currentTime) * 1000 + 900);
      break;
    }
    const inBar = ((s % P.spb) + P.spb) % P.spb;
    const onBeat = inBar % P.song.sub === 0;
    if (s < 0) { if (onBeat) click(when, inBar === 0); P.nextSched++; continue; }
    if (prefs.click && onBeat) click(when, inBar === 0);
    if (prefs.sound) {
      const ev = eventAt(s);
      let sym = P.song.pattern[inBar];
      if (ev.start === s && sym !== 'B' && sym !== 'D') sym = 'D'; // toujours gratter au changement d'accord
      if (sym && sym !== '-' && !isNC(ev.chord)) strum(ev.chord, sym, when, { capo: P.song.capo || 0, accent: inBar === 0 ? 1.15 : 1 });
    }
    P.nextSched++;
  }
}

function frame() {
  if (!P || !P.playing) return;
  P.raf = requestAnimationFrame(frame);
  const ac = audio();
  let posF = (ac.currentTime - P.t0) / P.slotDur;
  const ci = $('#p-countin');
  if (posF < 0 && ac.currentTime >= P.countInEnd) posF += P.total; // la boucle a déjà recalé t0
  const slot = Math.floor(posF);
  if (ac.currentTime < P.countInEnd) {
    const beatsLeft = Math.ceil(-posF / P.song.sub);
    ci.textContent = beatsLeft;
    return;
  }
  if (ci.textContent) ci.textContent = '';
  const s = slot >= P.total ? (prefs.loop ? slot % P.total : P.total - 1) : slot;
  const ev = showChordAt(s);
  // remplissage : temps restant avant le prochain accord
  const prog = Math.min(1, (posF - ev.start) / ev.len);
  $('#p-now-fill').style.transform = `scaleX(${1 - prog})`;
  const beatsToNext = Math.ceil((ev.start + ev.len - posF) / P.song.sub);
  $('#p-next-count').textContent = beatsToNext <= 3 ? `dans ${beatsToNext}` : '';
  $('#p-next-count').classList.toggle('soon', beatsToNext <= 1);
  if (s !== P.lastSlot) {
    P.lastSlot = s;
    const inBar = s % P.spb;
    player.querySelectorAll('.beat').forEach((b, i) => b.classList.toggle('hit', i === inBar));
  }
}

// ——— Accords ———
function renderChords(filter = '') {
  const groups = [
    { name: 'Les indispensables', list: ['C', 'D', 'E', 'G', 'A', 'Am', 'Dm', 'Em'] },
    { name: 'Septièmes', list: ['A7', 'B7', 'C7', 'D7', 'E7', 'G7', 'Am7', 'Dm7', 'Em7', 'Cmaj7', 'Fmaj7', 'Gmaj7', 'Bm7'] },
    { name: 'Barrés', list: ['F', 'B', 'Bm', 'Cm', 'Fm', 'Gm', 'F#m', 'C#m', 'Bb'] },
    { name: 'Couleurs (sus, power chords)', list: ['Dsus2', 'Dsus4', 'Asus2', 'Asus4', 'A7sus4', 'E5', 'A5', 'D5', 'G5', 'C5'] },
  ];
  const q = filter.trim();
  let body;
  if (q) {
    const name = q.charAt(0).toUpperCase() + q.slice(1);
    const known = parseChord(name);
    const matches = ALL_CHORDS.filter((c) => c.toLowerCase().startsWith(q.toLowerCase()));
    const list = [...new Set([...(known ? [name] : []), ...matches])];
    body = list.length ? `<div class="grid">${list.map(card).join('')}</div>` : '<p class="muted">Aucun accord trouvé. Essaie par exemple « F#m » ou « Bb7 ».</p>';
  } else {
    body = groups.map((g) => `<h3>${g.name}</h3><div class="grid">${g.list.map(card).join('')}</div>`).join('');
  }
  view.innerHTML = `<header class="top"><h1>Accords</h1><p>Touche un accord : l’app te montre où mettre chaque doigt, étape par étape, et te le fait écouter.</p></header>
    <input class="search" id="ch-q" placeholder="Chercher un accord (ex. Am, F#m, Bb7…)" value="${esc(filter)}" autocapitalize="characters" autocomplete="off">
    <div class="legend card">${[1, 2, 3, 4].map((f) => `<span><b class="dot" style="background:${FINGER_COLORS[f]}">${f}</b>${FINGER_NAMES[f]}</span>`).join('')}</div>
    <div id="ch-body">${body}</div>`;
  const inp = $('#ch-q');
  inp.addEventListener('input', () => {
    const v = inp.value;
    renderChords(v);
    const n = $('#ch-q'); n.focus(); n.setSelectionRange(v.length, v.length);
  });
  view.querySelectorAll('.cc').forEach((b) => b.addEventListener('click', () => openGuide(b.dataset.chord)));
  function card(c) { return `<button class="cc" data-chord="${esc(c)}"><b>${esc(c)}</b>${neckSVG(c, { compact: true })}</button>`; }
}

// ——— Accordeur (façon GuitarTuna) + « Ma guitare » ———
const S6_HELP = {
  normal: '',
  e4: 'Ta corde fine se règle sur <b>Mi aigu</b>, exactement comme la corde 1. Elle a sa tension normale, et tous les accords restent justes (mêmes notes, plus aiguës).',
  e3: 'Ta corde moyenne se règle sur <b>Mi médium</b>, la même note que la corde 4 (Ré) appuyée case 2. Les accords restent justes. Si elle frise ou sonne molle, choisis « Je ne la joue pas ».',
  mute: 'La corde 6 devient ✕ sur tous les schémas : l’app te dit de gratter à partir de la corde 5. Tes accords sonnent un peu moins graves mais restent justes.',
};
const S6_NOTE = 'Le son de l’app reste celui d’une guitare complète (avec la vraie corde grave), pour ressembler au disque. Seuls les schémas et l’accordeur suivent ta guitare.';
function renderTuner() {
  const T = tuningTargets();
  const seg = (g, v, label, extra = '') => `<button class="seg ${String(guitar[g]) === String(v) ? 'on' : ''}" data-g="${g}" data-v="${v}">${label}${extra}</button>`;
  const peg = (i) => { const t = T[i]; return `<button class="peg ${t.mute ? 'mute' : ''}" data-i="${i}"><i>${t.mute ? '✕' : noteFr(t.midi)}</i><span>${t.n}</span></button>`; };
  view.innerHTML = `<header class="top"><h1>Accordeur</h1><p>Joue une corde à vide près du micro : l’app trouve laquelle et te dit dans quel sens tourner.</p></header>
    <section class="card guitar">
      <h3 class="mt0">🎸 Ma guitare</h3>
      <div class="lbl">Accordage</div>
      <div class="segs">${seg('tune', 0, 'Standard')}${seg('tune', -1, '½ ton plus bas')}${seg('tune', -2, '1 ton plus bas')}</div>
      <div class="lbl">Capo virtuel <small>(ta guitare sonne comme avec la pince, sans la pince)</small></div>
      <div class="segs">${seg('tune', 1, 'Comme capo case 1')}${seg('tune', 2, 'Comme capo case 2')}</div>
      ${guitar.tune > 0 ? `<p class="s6help">Toutes les cordes sont montées d’${guitar.tune === 1 ? 'un demi-ton' : 'un ton'} : les notes de l’accordeur ci-dessous ont changé, accorde chaque corde dessus. Ensuite, un morceau « capo case ${guitar.tune} » se joue <b>sans pince avec les mêmes accords</b>, et l’app adapte les autres morceaux pour qu’ils restent à la hauteur du disque.</p>
        <p class="muted">⚠️ Monter les cordes les tend plus : tourne doucement, petit à petit.${guitar.tune === 2 ? ' Un ton plus haut, c’est la limite : avec des cordes vieilles, une corde peut casser.' : ''} Pour un capo case 3 ou plus, n’accorde pas plus haut : mets le capo sur « aucun » dans le morceau et l’app change les accords à la place. Pour revenir à la normale, choisis « Standard » et réaccorde.</p>` : ''}
      <div class="lbl">Corde 6 <small>(celle tout en haut quand tu joues)</small></div>
      <div class="segs s6">${seg('s6', 'normal', 'Normale (la grosse)')}${seg('s6', 'e4', 'Fine, comme la corde 1')}${seg('s6', 'e3', 'Moyenne (Si ou Sol)')}${seg('s6', 'mute', 'Je ne la joue pas')}</div>
      ${guitar.s6 !== 'normal' ? `<p class="s6help">${S6_HELP[guitar.s6]} ${S6_NOTE}</p><p class="muted">⚠️ Ne monte jamais une corde fine jusqu’au Mi grave : elle est trop molle pour cette note, c’est pour ça qu’elle « fait du son mais pas le bon ». Une vraie corde Mi grave (n°6, environ 2 à 5 €) règle tout.</p>` : ''}
      <div class="lbl">Capodastre (la pince)</div>
      <div class="segs">${seg('hasCapo', true, 'J’en ai un')}${seg('hasCapo', false, 'Je n’en ai pas')}</div>
      ${guitar.hasCapo ? '' : '<p class="muted">Les morceaux avec capo sont automatiquement réécrits sans capo, à la même hauteur que le disque.</p>'}
      ${guitar.tune < 0 ? `<p class="muted">Accordée ${guitar.tune === -1 ? 'un demi-ton' : 'un ton'} plus bas : l’app décale les accords des morceaux pour rester à la hauteur du disque.</p>` : ''}
    </section>
    <section class="tuner card">
      <div class="segs" id="t-mode"><button class="seg on" data-m="auto">Auto</button><button class="seg" data-m="manual">Je choisis la corde</button></div>
      <div class="head">
        <div class="pegs l">${[2, 1, 0].map(peg).join('')}</div>
        <div class="hs"><div class="hs-str">${[0, 1, 2, 3, 4, 5].map((i) => `<i class="${T[i].mute ? 'mute' : ''}" data-s="${i}"></i>`).join('')}</div></div>
        <div class="pegs r">${[3, 4, 5].map(peg).join('')}</div>
      </div>
      <div class="t-note" id="t-note">—</div>
      <div class="t-hint" id="t-hint">Touche « Démarrer », puis joue une corde</div>
      <div class="gauge"><div class="ticks">${Array.from({ length: 11 }, (_, i) => `<i class="${i === 5 ? 'mid' : ''}"></i>`).join('')}</div><div class="needle" id="t-needle"></div></div>
      <div class="t-cents"><span>trop grave</span><span id="t-cents"></span><span>trop aigu</span></div>
      <button class="btn big" id="t-start">🎤 Démarrer</button>
    </section>
    <p class="muted">Touche une mécanique pour entendre la bonne note. Serrer = la note monte, desserrer = elle descend. Tourne doucement et réécoute souvent.</p>`;
  view.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => {
    const g = b.dataset.g, v = b.dataset.v;
    guitar[g] = g === 'tune' ? +v : g === 'hasCapo' ? v === 'true' : v;
    saveGuitar();
    stopTuner();
    renderTuner();
  }));
  let mode = 'auto', sel = -1, on = false;
  const tuned = new Set();
  const mark = (i) => {
    view.querySelectorAll('.peg').forEach((b) => { const k = +b.dataset.i; b.classList.toggle('on', k === i); b.classList.toggle('ok', tuned.has(k)); });
    view.querySelectorAll('.hs-str i').forEach((l) => l.classList.toggle('on', +l.dataset.s === i));
  };
  view.querySelectorAll('#t-mode .seg').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.m;
    view.querySelectorAll('#t-mode .seg').forEach((x) => x.classList.toggle('on', x === b));
    if (mode === 'manual' && sel < 0) { sel = 0; mark(0); }
    $('#t-hint').textContent = mode === 'manual' ? 'Touche la mécanique de la corde à accorder' : 'Joue n’importe quelle corde';
  }));
  view.querySelectorAll('.peg').forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    if (T[i].mute) { $('#t-hint').textContent = 'Corde 6 : tu ne la joues pas (voir « Ma guitare »).'; return; }
    sel = i; mark(i);
    if (mode === 'auto') view.querySelector('#t-mode .seg[data-m="manual"]').click();
    $('#t-note').textContent = noteFr(T[i].midi);
    $('#t-hint').textContent = `Corde ${T[i].n} (${T[i].name}) : ${midiName(T[i].midi)}. Écoute, puis joue-la.`;
    tone(T[i].midi);
  }));
  $('#t-start').addEventListener('click', async () => {
    if (on) { stopTuner(); on = false; $('#t-start').textContent = '🎤 Démarrer'; return; }
    try {
      await startTuner(onPitch);
      on = true;
      $('#t-start').textContent = '⏹ Arrêter';
      $('#t-hint').textContent = mode === 'manual' ? `J’écoute la corde ${T[sel].n}…` : 'J’écoute… joue une corde';
    } catch (e) {
      $('#t-hint').textContent = 'Micro refusé. Autorise-le dans Réglages › Safari › Micro.';
    }
  });
  function onPitch(p) {
    if (!p) return;
    const live = T.filter((t) => !t.mute);
    const target = mode === 'manual' && sel >= 0 ? T[sel] : live.reduce((a, t) => (Math.abs(t.midi - p.midiF) < Math.abs(a.midi - p.midiF) ? t : a));
    const off = Math.round((p.midiF - target.midi) * 100);
    const clamped = Math.max(-50, Math.min(50, off));
    const ok = Math.abs(off) <= 5;
    if (ok) tuned.add(target.i);
    mark(target.i);
    $('#t-note').innerHTML = `${noteFr(target.midi)}${ok ? '' : `<small class="dir">${off < 0 ? '↑' : '↓'}</small>`}`;
    $('#t-note').className = 't-note ' + (ok ? 'ok' : '');
    let msg;
    if (ok) msg = `Corde ${target.n} : parfait ✓`;
    else if (Math.abs(off) > 150) msg = `Corde ${target.n} : beaucoup trop ${off < 0 ? 'grave, serre' : 'aigu, desserre'} (tu joues un ${noteFr(p.midi)})`;
    else msg = `Corde ${target.n} : ${off < 0 ? 'serre un peu (monte)' : 'desserre un peu (descends)'}`;
    $('#t-hint').textContent = msg;
    $('#t-cents').textContent = Math.abs(off) > 150 ? '' : (off > 0 ? '+' : '') + off;
    const n = $('#t-needle');
    n.style.transform = `translateX(-50%) rotate(${clamped * 0.9}deg)`;
    n.classList.toggle('ok', ok);
  }
}

// ——— Feuille paroles + accords (collée par l'utilisateur) ———
const isChordTok = (t) => CHORD_RE.test(t.replace(/[()]/g, ''));
function renderSheet(text, t = 0) {
  const chordSpan = (c0) => { const c = transposeChord(c0, t); return `<button class="chd" data-chord="${esc(c)}" style="--h:${chordHue(c)}">${esc(c)}</button>`; };
  return text.split(/\r?\n/).map((raw) => {
    const line = raw.replace(/\t/g, '    ').replace(/\s+$/, '');
    if (!line.trim()) return '<div class="sl gap"></div>';
    if (/^\s*[\[(]?(intro|couplet|verse|refrain|chorus|pont|bridge|pre-?chorus|pré-?refrain|outro|solo|estribillo|coro|verso|puente|final|interlude|instrumental)[^\]]*[\])]?:?\s*$/i.test(line)) return `<div class="sl hd">${esc(line.replace(/[\[\]():]/g, '').trim())}</div>`;
    // ChordPro : [Am]paroles
    if (/\[[^\]]{1,10}\]/.test(line) && [...line.matchAll(/\[([^\]]{1,10})\]/g)].some((m) => parseChord(m[1]))) {
      let ch = '', vis = 0, lyr = '';
      line.split(/(\[[^\]]{1,10}\])/).forEach((part) => {
        const m = part.match(/^\[([^\]]{1,10})\]$/);
        if (m && parseChord(m[1])) { const pad = Math.max(vis ? 1 : 0, lyr.length - vis); ch += ' '.repeat(pad) + chordSpan(m[1]); vis += pad + m[1].length; }
        else lyr += part;
      });
      return `<div class="sl ch">${ch}</div><div class="sl ly">${esc(lyr)}</div>`;
    }
    const toks = line.trim().split(/\s+/).filter((t) => !/^(\||x\d+|\d+x|-+|\/+|%)$/i.test(t));
    if (toks.length && toks.every(isChordTok)) {
      return `<div class="sl ch">${esc(line).replace(/[^\s|]+/g, (t) => (isChordTok(t) ? chordSpan(t.replace(/[()]/g, '')) : t))}</div>`;
    }
    if (/^[eBGDAE]\|/.test(line.trim())) return `<div class="sl tab">${esc(line)}</div>`;
    return `<div class="sl ly">${esc(line)}</div>`;
  }).join('');
}

// ——— Ajouter un morceau ———
function parseText(text) {
  const sections = [];
  let cur = null;
  let capo = 0;
  const push = (name) => { cur = { name, bars: [] }; sections.push(cur); };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || /tuning|accordage|afinaci|tempo|bpm/i.test(line)) continue;
    const cm = line.match(/capo\D{0,12}(\d{1,2})/i);
    if (cm) { capo = +cm[1]; continue; }
    const head = line.match(/^\[?\(?(intro|couplet|verse|refrain|chorus|pont|bridge|pre-?chorus|pré-?refrain|outro|solo|estribillo|coro|verso|puente|final)[^\]\)]*[\]\):]?\s*$/i);
    if (head) { push(line.replace(/[\[\]():]/g, '').trim()); continue; }
    // format ChordPro : [Am]paroles [G]paroles
    const inline = [...line.matchAll(/\[([^\]]{1,10})\]/g)].map((m) => m[1]).filter((c) => parseChord(c));
    let found = [];
    if (inline.length) found = inline;
    else {
      const toks = line.replace(/[|()\[\],]/g, ' ').split(/\s+/).filter((t) => t && !/^(x\d+|\d+x|-+|\/+|%|\.+)$/i.test(t));
      if (toks.length && toks.every((t) => CHORD_RE.test(t))) found = toks;
    }
    if (found.length) {
      if (!cur) push('Morceau');
      cur.bars.push(...found.map((c) => c.replace(/\/.*/, '')));
    }
  }
  return { sections: sections.filter((s) => s.bars.length), capo };
}

function renderAdd(edit = null) {
  const e = edit || {};
  const text = edit?.sheet ? edit.sheet : edit ? edit.sections.map((s) => `[${s.name}]\n${s.bars.join(' ')}`).join('\n\n') : '';
  const patKey = edit ? Object.keys(PATTERNS).find((k) => PATTERNS[k].pattern === edit.pattern) || 'pop' : 'pop';
  view.innerHTML = `<header class="top"><h1>${edit ? 'Modifier' : 'Ajouter un morceau'}</h1>
    <p>Cherche « <i>titre</i> accords » sur Internet (Ultimate Guitar, LaCuerda, Boite à chansons…), copie la page et colle-la ici. L’app garde seulement les accords.</p></header>
    <section class="card form">
      <label>Titre<input id="a-title" value="${esc(e.title || '')}" placeholder="Ex. Ella Baila Sola"></label>
      <label>Artiste<input id="a-artist" value="${esc(e.artist || '')}" placeholder="Ex. Eslabón Armado"></label>
      <label>Accords (ou page copiée)<textarea id="a-text" rows="8" placeholder="[Couplet]\nAm G C F\n\n[Refrain]\nF G Am Am">${esc(text)}</textarea></label>
      <div class="row3">
        <label>Rythme<select id="a-pat">${Object.entries(PATTERNS).map(([k, p]) => `<option value="${k}" ${k === patKey ? 'selected' : ''}>${p.label}</option>`).join('')}</select></label>
      </div>
      <div class="row3">
        <label>Tempo (bpm)<input id="a-bpm" type="number" inputmode="numeric" min="40" max="220" value="${e.bpm || 90}"></label>
        <label>Capo<input id="a-capo" type="number" inputmode="numeric" min="0" max="11" value="${e.capo || 0}"></label>
        <label>Mesures / accord<select id="a-len"><option value="1">1</option><option value="2">2</option><option value="0.5">½</option></select></label>
      </div>
      <div id="a-preview"></div>
      <button class="btn big" id="a-save">${edit ? 'Enregistrer' : '➕ Créer le morceau'}</button>
    </section>`;
  const prev = () => {
    const r = parseText($('#a-text').value);
    if (r.capo && !+$('#a-capo').value) $('#a-capo').value = r.capo;
    const chords = [...new Set(r.sections.flatMap((s) => s.bars))];
    $('#a-preview').innerHTML = chords.length
      ? `<p class="muted">${r.sections.length} partie(s), ${r.sections.reduce((n, s) => n + s.bars.length, 0)} accords trouvés :</p><div class="pills">${chords.map((c) => (getShape(c).unknown ? `<span class="pill bad">${esc(c)} ?</span>` : chordPill(c))).join('')}</div>`
      : '<p class="muted">Aucun accord détecté pour l’instant.</p>';
    return r;
  };
  $('#a-text').addEventListener('input', prev);
  prev();
  $('#a-save').addEventListener('click', () => {
    const r = prev();
    const title = $('#a-title').value.trim() || 'Mon morceau';
    if (!r.sections.length) { alert('Colle au moins quelques accords (ex. Am G C F).'); return; }
    const pat = PATTERNS[$('#a-pat').value];
    const len = +$('#a-len').value;
    const sections = r.sections.map((s) => {
      let bars = s.bars;
      if (len === 2) bars = bars.flatMap((b) => [b, b]);
      if (len === 0.5) { const out = []; for (let i = 0; i < bars.length; i += 2) out.push(bars.slice(i, i + 2).join(' ')); bars = out; }
      return { name: s.name, bars };
    });
    const song = {
      id: edit?.id || 'me-' + Date.now().toString(36), cat: 'me', title, artist: $('#a-artist').value.trim() || 'Ajouté par moi', level: 1,
      bpm: Math.min(220, Math.max(40, +$('#a-bpm').value || 90)), capo: Math.min(11, Math.max(0, +$('#a-capo').value || 0)),
      beats: pat.beats, sub: pat.sub, pattern: pat.pattern, sections,
      sheet: /[a-zà-ÿ]{3,}/i.test($('#a-text').value.replace(/\[[^\]]*\]/g, '')) ? $('#a-text').value : '',
    };
    const list = mySongs().filter((s) => s.id !== song.id);
    list.push(song);
    store.set('songs', list);
    prefs.cat = 'me'; savePrefs();
    go('songs');
    openPlayer(song.id);
  });
}

// ——— Démarrage ———
go('songs');
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
document.addEventListener('visibilitychange', () => { if (document.hidden && P?.playing) pause(); });
