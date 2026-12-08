import { SONGS, CATEGORIES, PATTERNS } from './songs.js';
import { isNC, chordSVG, getShape, parseChord, chordHue, ALL_CHORDS, FINGER_COLORS, FINGER_NAMES, CHORD_RE } from './chords.js';
import { audio, strum, arpeggio, click, tone } from './audio.js';
import { openGuide } from './guide.js';
import { startTuner, stopTuner, GUITAR_STRINGS, noteFr } from './tuner.js';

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
    <div class="help-row">${chordSVG('C', { size: 92 })}
      <ul>
        <li><b class="dot" style="background:${FINGER_COLORS[1]}">1</b> rond coloré = pose ce doigt là (le chiffre dit quel doigt)</li>
        <li><b class="o">○</b> corde jouée à vide &nbsp; <b class="xx">✕</b> ne pas la jouer</li>
        <li>La corde la plus grosse est à <b>gauche</b>, comme quand tu regardes ta guitare de face.</li>
        <li>Pendant le morceau, suis les flèches : <b class="ar">↓</b> gratter vers le bas, <b class="ar up">↑</b> vers le haut.</li>
      </ul></div>
    <div class="legend">${[1, 2, 3, 4].map((f) => `<span><b class="dot" style="background:${FINGER_COLORS[f]}">${f}</b>${FINGER_NAMES[f]}</span>`).join('')}</div>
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

function openPlayer(id) {
  const song = findSong(id);
  if (!song) return;
  const tl = buildTimeline(song);
  P = { song, ...tl, playing: false, t0: 0, slotDur: 0, timer: 0, raf: 0, lastSlot: -99, nextSched: 0, wake: null };
  const chords = uniqueChords(song);
  const sheet = song.sheet || store.get('sheets', {})[song.id] || '';
  player.innerHTML = `
    <div class="p-head">
      <button class="icon" id="p-close" aria-label="Retour">‹</button>
      <div class="p-title"><b>${esc(song.title)}</b><small>${esc(song.artist)}</small></div>
      ${song.capo ? `<span class="capo">Capo ${song.capo}</span>` : '<span></span>'}
    </div>
    <div class="p-sec"><span id="p-section">${esc(tl.bars[0]?.section || '')}</span><span id="p-bar">Mesure 1/${tl.bars.length}</span></div>
    <div class="stage">
      <div class="now" id="p-now">
        <div class="now-name" id="p-now-name"></div>
        <div class="now-svg" id="p-now-svg"></div>
        <div class="now-help">👆 comment le faire</div>
        <div class="now-bar"><i id="p-now-fill"></i></div>
      </div>
      <div class="next">
        <small>Ensuite</small>
        <div class="next-name" id="p-next-name"></div>
        <div id="p-next-svg"></div>
        <div class="next-count" id="p-next-count"></div>
      </div>
    </div>
    <div class="lane" id="p-lane" style="--n:${tl.spb}">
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
    <div class="countin" id="p-countin"></div>
    <section class="p-info">
      ${song.tip ? `<p class="tip">💡 ${esc(song.tip)}</p>` : ''}
      ${song.capo ? `<p class="tip">📎 <b>Capo case ${song.capo}</b> : pince le capodastre juste derrière la case ${song.capo}. Les schémas comptent les cases à partir du capo. Pas de capo ? Joue sans : ce sera juste un peu plus grave.</p>` : ''}
      ${song.source ? `<p class="muted">Accords d’après <a href="${esc(song.source)}" target="_blank" rel="noopener">cette grille</a>${song.notes ? ' · ' + esc(song.notes) : ''}</p>` : ''}
      <h3>Les ${chords.length} accords du morceau <small>(touche-en un pour voir comment le faire)</small></h3>
      <div class="grid">${chords.map((c) => `<button class="cc" data-chord="${esc(c)}"><b>${esc(c)}</b>${chordSVG(c, { size: 104 })}</button>`).join('')}</div>
      <h3>Rythme de grattage</h3>
      <p class="pat">${[...song.pattern].map((s) => `<span class="${s}">${ARROW[s] || '·'}</span>`).join('')}</p>
      <p class="muted">↓ vers le bas · ↑ vers le haut · ● pouce sur la corde la plus grave de l’accord · rien = on laisse sonner (la main continue de bouger dans le vide).</p>
      <h3>Paroles avec accords</h3>
      ${sheet ? `<div class="sheet-tools"><button class="btn" id="p-scroll">⏬ Défilement auto</button><button class="btn" id="p-sheet-edit">✏️ Remplacer</button></div><div class="sheet" id="p-sheet">${renderSheet(sheet)}</div>`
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
  showChordAt(0, true);
  updateSpeed();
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
    if (song.cat === 'me') { const list = mySongs(); const me = list.find((x) => x.id === song.id); if (me) me.sheet = txt; store.set('songs', list); }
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
  $('#p-edit')?.addEventListener('click', () => { closePlayer(); go('add'); renderAdd(song); });
  player.scrollTop = 0;
}

function countLabel(i, song) {
  if (song.sub === 3) return String(i + 1);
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
  $('#sp-bpm').textContent = bpmNow() + ' bpm';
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
    $('#p-now-svg').innerHTML = chordSVG(ev.chord, { size: 190 });
    $('#p-next-name').textContent = next ? (isNC(next.chord) ? 'Pause' : next.chord) : 'Fin';
    $('#p-next-svg').innerHTML = next ? chordSVG(next.chord, { size: 92, showNames: false }) : '';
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
  function card(c) { return `<button class="cc" data-chord="${esc(c)}"><b>${esc(c)}</b>${chordSVG(c, { size: 104 })}</button>`; }
}

// ——— Accordeur ———
function renderTuner() {
  view.innerHTML = `<header class="top"><h1>Accordeur</h1><p>Joue une corde à vide près du micro. L’aiguille doit être au centre et devenir verte.</p></header>
    <section class="tuner card">
      <div class="t-note" id="t-note">—</div>
      <div class="t-hint" id="t-hint">Touche « Démarrer »</div>
      <div class="gauge"><div class="ticks">${Array.from({ length: 11 }, (_, i) => `<i class="${i === 5 ? 'mid' : ''}"></i>`).join('')}</div><div class="needle" id="t-needle"></div></div>
      <div class="t-cents"><span>trop grave</span><span id="t-cents"></span><span>trop aigu</span></div>
      <button class="btn big" id="t-start">🎤 Démarrer</button>
    </section>
    <h3>Les 6 cordes <small>(touche pour entendre la bonne note)</small></h3>
    <div class="strings">${GUITAR_STRINGS.map((s, i) => `<button class="str" data-midi="${s.midi}"><b>${i + 1 === 1 ? '6' : 7 - (i + 1)}</b><span>${s.name}</span><small>${s.short}</small></button>`).join('')}</div>
    <p class="muted">La corde 6 est la plus grosse (en haut quand tu tiens la guitare). Tourne la mécanique doucement : vers toi pour monter, et vérifie souvent.</p>`;
  view.querySelectorAll('.str').forEach((b) => b.addEventListener('click', () => tone(+b.dataset.midi)));
  let on = false;
  $('#t-start').addEventListener('click', async () => {
    if (on) { stopTuner(); on = false; $('#t-start').textContent = '🎤 Démarrer'; return; }
    try {
      await startTuner(onPitch);
      on = true;
      $('#t-start').textContent = '⏹ Arrêter';
      $('#t-hint').textContent = 'J’écoute… joue une corde';
    } catch (e) {
      $('#t-hint').textContent = 'Micro refusé. Autorise-le dans Réglages › Safari › Micro.';
    }
  });
  function onPitch(p) {
    if (!p) return;
    // corde la plus proche
    const target = GUITAR_STRINGS.reduce((a, s) => (Math.abs(s.midi - p.midiF) < Math.abs(a.midi - p.midiF) ? s : a));
    const off = Math.round((p.midiF - target.midi) * 100);
    const clamped = Math.max(-50, Math.min(50, off));
    const ok = Math.abs(off) <= 5;
    $('#t-note').textContent = noteFr(target.midi);
    $('#t-note').className = 't-note ' + (ok ? 'ok' : '');
    $('#t-hint').textContent = ok ? `Corde ${target.name} : parfait ✓` : `Corde ${target.name} : ${off < 0 ? 'resserre (monte)' : 'desserre (descends)'}`;
    $('#t-cents').textContent = (off > 0 ? '+' : '') + off;
    const n = $('#t-needle');
    n.style.transform = `translateX(-50%) rotate(${clamped * 0.9}deg)`;
    n.classList.toggle('ok', ok);
    view.querySelectorAll('.str').forEach((b) => b.classList.toggle('on', +b.dataset.midi === target.midi));
  }
}

// ——— Feuille paroles + accords (collée par l'utilisateur) ———
const isChordTok = (t) => CHORD_RE.test(t.replace(/[()]/g, ''));
function renderSheet(text) {
  const chordSpan = (c) => `<button class="chd" data-chord="${esc(c)}" style="--h:${chordHue(c)}">${esc(c)}</button>`;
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
