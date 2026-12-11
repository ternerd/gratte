// Guide visuel « comment faire cet accord » : manche vu du dessus, étapes doigt par doigt,
// vérification corde par corde et conseils.
import { playShape as getShape, chordSVG, shapeMidi, FINGER_COLORS, FINGER_NAMES, EASIER, parseChord } from './chords.js';
import { arpeggio, strum, tone } from './audio.js';

// Les cordes, de la plus grosse (en haut quand tu baisses les yeux sur ta guitare) à la plus fine.
export const STR = [
  { n: 6, name: 'Mi grave', short: 'Mi', where: 'la plus grosse, tout en haut' },
  { n: 5, name: 'La', short: 'La', where: '2e en partant du haut' },
  { n: 4, name: 'Ré', short: 'Ré', where: '3e en partant du haut' },
  { n: 3, name: 'Sol', short: 'Sol', where: '3e en partant du bas' },
  { n: 2, name: 'Si', short: 'Si', where: '2e en partant du bas' },
  { n: 1, name: 'mi aigu', short: 'mi', where: 'la plus fine, tout en bas' },
];
export const strText = (i) => `<b>${STR[i].name}</b> (${STR[i].where})`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Les étapes : un doigt (ou un barré) par étape.
export function chordSteps(name) {
  const sh = getShape(name);
  const steps = [];
  if (sh.unknown || sh.nc) return steps;
  const barreStrings = sh.barre ? sh.frets.map((f, i) => (f !== 'x' && +f === sh.barre && sh.fingers[i] === '1' ? i : -1)).filter((i) => i >= 0) : [];
  const isBarre = barreStrings.length > 1;
  if (isBarre) {
    const lo = barreStrings[0], hi = barreStrings[barreStrings.length - 1];
    steps.push({
      finger: 1, strings: barreStrings, fret: sh.barre, barre: true,
      short: `Index couché sur ${lo === 0 && hi === 5 ? 'les 6 cordes' : `les cordes de ${STR[lo].short} à ${STR[hi].short}`}, case ${sh.barre}`,
      text: `<b>Index couché à plat</b> sur les cordes de ${strText(lo)} jusqu’à ${strText(hi)}, <b>case ${sh.barre}</b>. C’est un « barré » : l’index appuie sur plusieurs cordes à la fois.`,
    });
  }
  for (const f of ['1', '2', '3', '4']) {
    sh.frets.forEach((fr, i) => {
      if (fr === 'x' || +fr === 0 || sh.fingers[i] !== f) return;
      if (isBarre && f === '1' && barreStrings.includes(i)) return;
      steps.push({
        finger: +f, strings: [i], fret: +fr,
        short: `${FINGER_NAMES[f]} : corde ${STR[i].short}, case ${fr}`,
        text: `<b>${FINGER_NAMES[f]}</b> sur la corde ${strText(i)}, <b>case ${fr}</b>.`,
      });
    });
  }
  return steps;
}

// Manche horizontal, tel que tu le vois en baissant les yeux sur ta guitare :
// tête à gauche, corde la plus grosse en haut, la plus fine en bas.
// compact : version pour les petites cartes (textes plus gros, pas de tête dessinée).
export function neckSVG(name, { show = null, active = -1, hiString = -1, compact = false } = {}) {
  const sh = getShape(name);
  if (sh.nc) return `<svg viewBox="0 0 360 120" class="neck" role="img" aria-label="Pause"><text x="180" y="62" text-anchor="middle" font-size="40">🤫</text><text x="180" y="100" text-anchor="middle" font-size="20" font-weight="700" fill="#A99FB0">on ne joue pas</text></svg>`;
  const nums = sh.frets.filter((f) => f !== 'x' && +f > 0).map(Number);
  const maxF = nums.length ? Math.max(...nums) : 0;
  const minF = nums.length ? Math.min(...nums) : 0;
  const nF = compact ? 4 : 5;
  const start = maxF > nF ? minF : 1;
  const D = compact
    ? { W: 360, H: 196, lab: 21, head: 0, mk: 70, L: 92, R: 352, T: 14, B: 162, r: 18, fs: 22, cs: 18 }
    : { W: 420, H: 206, lab: 14, head: 40, mk: 98, L: 114, R: 410, T: 20, B: 172, r: 13, fs: 15, cs: 12 };
  const { W, H, L, R, T, B } = D;
  const fx = (k) => L + (k * (R - L)) / nF; // ligne de la frette k (0 = sillet)
  const sy = (i) => T + 12 + (i * (B - T - 24)) / 5;
  const steps = chordSteps(name);
  const visible = show === null ? steps : steps.slice(0, show);
  const uid = 'w' + Math.random().toString(36).slice(2, 7);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="neck${compact ? ' compact' : ''}" role="img" aria-label="Manche, accord ${esc(name)}">
  <defs><linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B3A22"/><stop offset=".5" stop-color="#7A4E2E"/><stop offset="1" stop-color="#5B3A22"/></linearGradient></defs>`;
  // tête de la guitare (avec ses mécaniques) : on voit tout de suite dans quel sens est le manche
  if (D.head) {
    const hx = 46, hw = 40;
    s += `<path d="M${hx + hw} ${T + 4} L${hx + 6} ${T - 10} Q${hx - 2} ${T - 10} ${hx - 2} ${T} L${hx - 2} ${B} Q${hx - 2} ${B + 10} ${hx + 6} ${B + 10} L${hx + hw} ${B - 4} Z" fill="#3A2616" stroke="#6E4A2C" stroke-width="2"/>`;
    for (let i = 0; i < 3; i++) s += `<circle cx="${hx + 8 + i * 11}" cy="${T - 4 + i * 1.5}" r="4" fill="#C9CDD6"/><circle cx="${hx + 8 + i * 11}" cy="${B + 4 - i * 1.5}" r="4" fill="#C9CDD6"/>`;
    s += `<text x="${hx + hw / 2 - 4}" y="${(T + B) / 2 + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#C9A77E" transform="rotate(-90 ${hx + hw / 2 - 4} ${(T + B) / 2})">TÊTE</text>`;
  }
  s += `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" rx="6" fill="url(#${uid})"/>`;
  // repères (incrustations) et numéros de case
  for (let k = 0; k < nF; k++) {
    const fret = start + k;
    const cx = (fx(k) + fx(k + 1)) / 2;
    if ([3, 5, 7, 9, 15].includes(fret)) s += `<circle cx="${cx}" cy="${(T + B) / 2}" r="${compact ? 8 : 6}" fill="#E8DCC8" opacity=".5"/>`;
    if (fret === 12) s += `<circle cx="${cx}" cy="${sy(1.5)}" r="6" fill="#E8DCC8" opacity=".5"/><circle cx="${cx}" cy="${sy(3.5)}" r="6" fill="#E8DCC8" opacity=".5"/>`;
    s += `<text x="${cx}" y="${B + D.cs + 4}" text-anchor="middle" font-size="${D.cs}" font-weight="700" fill="#A99FB0">${compact ? 'c.' + fret : 'case ' + fret}</text>`;
  }
  // frettes (barrettes métalliques)
  for (let k = 0; k <= nF; k++) {
    const nut = k === 0 && start === 1;
    s += `<rect x="${fx(k) - (nut ? 4 : 1.5)}" y="${T}" width="${nut ? 8 : 3}" height="${B - T}" rx="1" fill="${nut ? '#F2E6CF' : '#C9CDD6'}"/>`;
  }
  // cordes, avec leur vraie épaisseur : la plus grosse en haut
  STR.forEach((st, i) => {
    const hi = hiString === i;
    const f = sh.frets[i];
    s += `<line x1="${D.head ? 80 : L - 34}" x2="${R}" y1="${sy(i)}" y2="${sy(i)}" stroke="${hi ? '#FFB547' : f === 'x' ? '#8A8178' : '#E2DACD'}" stroke-width="${(hi ? 2 : 0) + (compact ? 4.6 - i * 0.6 : 3.4 - i * 0.45)}"${f === 'x' ? ' stroke-dasharray="5 5"' : ''}/>`;
    s += `<text x="2" y="${sy(i) + D.lab * 0.36}" font-size="${D.lab}" font-weight="800" fill="${hi ? '#FFB547' : '#E6DDD0'}">${st.short}</text>`;
    if (f === 'x') s += `<text x="${D.mk}" y="${sy(i) + D.fs * 0.36}" text-anchor="middle" font-size="${D.fs}" font-weight="900" fill="#FF6B6B">✕</text>`;
    else if (+f === 0) s += `<circle cx="${D.mk}" cy="${sy(i)}" r="${D.r * 0.5}" fill="#121014" stroke="#7CF0B0" stroke-width="${compact ? 3.4 : 2.6}"/>`;
  });
  // doigts
  visible.forEach((st, k) => {
    const isActive = k === active;
    const col = FINGER_COLORS[st.finger];
    const cx = fx(st.fret - start + 1) - (fx(1) - fx(0)) * 0.36; // juste derrière la barrette
    if (st.barre) {
      const y1 = sy(st.strings[0]) - D.r, y2 = sy(st.strings[st.strings.length - 1]) + D.r;
      s += `<rect x="${cx - D.r}" y="${y1}" width="${D.r * 2}" height="${y2 - y1}" rx="${D.r}" fill="${col}" stroke="#121014" stroke-width="2"${isActive ? ' class="glow"' : ''}/>`;
      s += `<text x="${cx}" y="${(y1 + y2) / 2 + D.fs * 0.36}" text-anchor="middle" font-size="${D.fs}" font-weight="900" fill="#121014">1</text>`;
    } else {
      const cy = sy(st.strings[0]);
      s += `<circle cx="${cx}" cy="${cy}" r="${D.r}" fill="${col}" stroke="#121014" stroke-width="2"${isActive ? ' class="glow"' : ''}/>`;
      s += `<text x="${cx}" y="${cy + D.fs * 0.36}" text-anchor="middle" font-size="${D.fs}" font-weight="900" fill="#121014">${st.finger}</text>`;
    }
  });
  return s + '</svg>';
}

/** Les doigts à poser, une ligne par doigt (pour le lecteur). */
export function stepsHTML(name) {
  const sh = getShape(name);
  if (sh.nc || sh.unknown) return '';
  const steps = chordSteps(name);
  const from = sh.frets.findIndex((f) => f !== 'x');
  const open = sh.frets.some((f) => f === '0');
  return `<ul class="fsteps">${steps.map((st) => `<li><b class="dot" style="background:${FINGER_COLORS[st.finger]}">${st.finger}</b>${esc(st.short)}</li>`).join('')}${!steps.length ? '<li>Aucun doigt : toutes les cordes à vide</li>' : ''}<li class="from">↓ gratte ${from > 0 ? 'à partir de la corde ' + STR[from].short : 'toutes les cordes'}${open ? ' · ○ = corde à vide' : ''}</li></ul>`;
}

function tipsFor(name) {
  const sh = getShape(name);
  const tips = [
    'Appuie avec le <b>bout des doigts</b>, juste <b>derrière la barrette</b> métallique (pas au milieu de la case).',
    '<b>Arrondis les doigts</b> comme si tu tenais une balle : ils ne doivent pas toucher les cordes voisines.',
    'Le <b>pouce</b> se pose derrière le manche, à peu près au milieu, pas par-dessus.',
  ];
  if (sh.barre && sh.fingers.filter((f) => f === '1').length > 1) {
    tips.unshift('Pour le barré : index bien <b>droit et à plat</b>, légèrement tourné sur le côté (côté pouce), tout près de la barrette. Tire un peu le bras vers toi plutôt que de serrer fort avec le pouce.');
  }
  const muted = sh.frets.map((f, i) => (f === 'x' ? STR[i].short : null)).filter(Boolean);
  if (muted.length) tips.push(`Ne gratte pas la corde ${muted.join(' ni la ')} (✕) : commence ton coup de gratte à partir de la corde ${STR[sh.frets.findIndex((f) => f !== 'x')]?.short}.`);
  tips.push('Si une corde « frise » ou sonne étouffée, vérifie-la avec « Corde par corde » puis appuie un peu plus fort ou redresse le doigt.');
  return tips;
}

let timer = 0;
export function openGuide(name, { capo = 0 } = {}) {
  const el = document.getElementById('guide');
  clearTimeout(timer);
  const sh = getShape(name);
  const steps = chordSteps(name);
  const easy = EASIER[(parseChord(name)?.root || '') + (parseChord(name)?.qual || '')];
  const playedFrom = sh.frets.findIndex((f) => f !== 'x');
  el.innerHTML = `<div class="g-sheet" role="dialog" aria-label="Comment faire ${esc(name)}">
    <div class="g-head"><button class="icon" id="g-close" aria-label="Fermer">✕</button><h2>${esc(name)}</h2><button class="icon" id="g-sound" aria-label="Écouter">🔊</button></div>
    ${sh.unknown ? '<p class="muted">Accord non reconnu.</p>' : `
    <div class="g-views"><button class="seg on" data-v="neck">Vue guitare</button><button class="seg" data-v="box">Vue schéma</button></div>
    <div id="g-pic" class="g-pic">${neckSVG(name)}</div>
    <p class="g-cap" id="g-cap">Tu regardes ton manche d’en haut : la tête de la guitare est à gauche, la corde la plus grosse en haut.</p>
    <div class="g-actions"><button class="btn big" id="g-show">▶ Montre-moi doigt par doigt</button><button class="btn" id="g-check">🎧 Corde par corde</button></div>
    <h3>Étapes</h3>
    <ol class="g-steps">${steps.map((st, k) => `<li data-k="${k}"><b class="dot" style="background:${FINGER_COLORS[st.finger]}">${st.finger}</b><span>${st.text}</span></li>`).join('')}
      <li class="last"><b class="dot strum">↓</b><span>Gratte vers le bas à partir de la corde ${strText(playedFrom)}.${sh.frets.some((f) => +f === 0 && f !== 'x') ? ' Les cordes avec un <b class="o">○</b> sonnent à vide : ne les touche pas.' : ''}</span></li></ol>
    ${easy ? `<button class="tip easy" id="g-easy">😅 Trop dur ? Commence par <b>${esc(easy)}</b>, une version plus facile qui sonne presque pareil. <u>Voir</u></button>` : ''}
    <h3>Conseils</h3>
    <ul class="g-tips">${tipsFor(name).map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="legend">${[1, 2, 3, 4].map((f) => `<span><b class="dot" style="background:${FINGER_COLORS[f]}">${f}</b>${FINGER_NAMES[f]}</span>`).join('')}</div>`}
  </div>`;
  el.hidden = false;
  document.body.classList.add('guide-open');
  let view = 'neck';
  const pic = () => document.getElementById('g-pic');
  const draw = (opts = {}) => { pic().innerHTML = view === 'neck' ? neckSVG(name, opts) : chordSVG(name, { size: 220 }); };
  const close = () => { clearTimeout(timer); el.hidden = true; el.innerHTML = ''; document.body.classList.remove('guide-open'); };
  document.getElementById('g-close').onclick = close;
  el.onclick = (e) => { if (e.target === el) close(); };
  document.getElementById('g-sound').onclick = () => arpeggio(name, capo);
  if (sh.unknown) return;
  el.querySelectorAll('.seg').forEach((b) => b.addEventListener('click', () => {
    view = b.dataset.v;
    el.querySelectorAll('.seg').forEach((x) => x.classList.toggle('on', x === b));
    document.getElementById('g-cap').textContent = view === 'neck'
      ? 'Tu regardes ton manche d’en haut : la tête de la guitare est à gauche, la corde la plus grosse en haut.'
      : 'Schéma classique : guitare debout face à toi, corde la plus grosse à gauche, le haut = la tête.';
    draw();
  }));
  const lis = [...el.querySelectorAll('.g-steps li')];
  const mark = (k) => lis.forEach((li, i) => li.classList.toggle('on', i === k));
  document.getElementById('g-show').onclick = () => {
    clearTimeout(timer);
    if (view !== 'neck') el.querySelector('.seg[data-v="neck"]').click();
    let k = 0;
    const next = () => {
      if (k < steps.length) {
        draw({ show: k + 1, active: k });
        mark(k);
        lis[k]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        k++;
        timer = setTimeout(next, 1700);
      } else {
        draw();
        mark(steps.length);
        strum(name, 'D', 0, { capo });
      }
    };
    draw({ show: 0 });
    timer = setTimeout(next, 400);
  };
  document.getElementById('g-check').onclick = () => {
    clearTimeout(timer);
    if (view !== 'neck') el.querySelector('.seg[data-v="neck"]').click();
    const midi = shapeMidi(sh, capo);
    let i = 0;
    const cap = document.getElementById('g-cap');
    const next = () => {
      if (i > 5) { draw(); cap.textContent = 'Joue chaque corde une par une sur ta guitare : chacune doit sonner clair, comme ici.'; return; }
      draw({ hiString: i });
      if (midi[i] === null) cap.innerHTML = `Corde ${strText(i)} : <b style="color:#FF6B6B">ne pas jouer</b>`;
      else { cap.innerHTML = `Corde ${strText(i)} : écoute, puis joue-la toi aussi`; tone(midi[i]); }
      i++;
      timer = setTimeout(next, midi[i - 1] === null ? 700 : 1300);
    };
    next();
  };
  document.getElementById('g-easy')?.addEventListener('click', () => openGuide(easy, { capo }));
}
