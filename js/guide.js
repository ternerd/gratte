// Guide visuel « comment faire cet accord » : manche vu du dessus, étapes doigt par doigt,
// vérification corde par corde et conseils.
import { playShape as getShape, chordSVG, shapeMidi, FINGER_COLORS, FINGER_NAMES, EASIER, parseChord } from './chords.js';
import { arpeggio, strum, tone } from './audio.js';

const STR = [
  { n: 6, name: 'Mi grave', hint: 'la plus grosse' },
  { n: 5, name: 'La', hint: '' },
  { n: 4, name: 'Ré', hint: '' },
  { n: 3, name: 'Sol', hint: '' },
  { n: 2, name: 'Si', hint: '' },
  { n: 1, name: 'mi aigu', hint: 'la plus fine' },
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Les étapes : un doigt (ou un barré) par étape.
export function chordSteps(name) {
  const sh = getShape(name);
  const steps = [];
  if (sh.unknown) return steps;
  const barreStrings = sh.barre ? sh.frets.map((f, i) => (f !== 'x' && +f === sh.barre && sh.fingers[i] === '1' ? i : -1)).filter((i) => i >= 0) : [];
  const isBarre = barreStrings.length > 1;
  if (isBarre) {
    const lo = barreStrings[0], hi = barreStrings[barreStrings.length - 1];
    steps.push({
      finger: 1, strings: barreStrings, fret: sh.barre, barre: true,
      text: `<b>Index couché à plat</b> sur les cordes ${STR[lo].n} à ${STR[hi].n} (${STR[lo].name} → ${STR[hi].name}), <b>case ${sh.barre}</b>. C’est un « barré » : l’index appuie sur plusieurs cordes à la fois.`,
    });
  }
  for (const f of ['1', '2', '3', '4']) {
    sh.frets.forEach((fr, i) => {
      if (fr === 'x' || +fr === 0 || sh.fingers[i] !== f) return;
      if (isBarre && f === '1' && barreStrings.includes(i)) return;
      steps.push({
        finger: +f, strings: [i], fret: +fr,
        text: `<b>${FINGER_NAMES[f]}</b> sur la corde <b>${STR[i].n}</b> (${STR[i].name}${STR[i].hint ? ', ' + STR[i].hint : ''}), <b>case ${fr}</b>.`,
      });
    });
  }
  return steps;
}

// Manche horizontal, tel que tu le vois en baissant les yeux sur ta guitare :
// tête à gauche, corde la plus grosse en haut.
export function neckSVG(name, { show = null, active = -1, hiString = -1 } = {}) {
  const sh = getShape(name);
  const nums = sh.frets.filter((f) => f !== 'x' && +f > 0).map(Number);
  const maxF = nums.length ? Math.max(...nums) : 0;
  const minF = nums.length ? Math.min(...nums) : 0;
  const start = maxF > 4 ? minF : 1;
  const nF = 5;
  const W = 360, H = 190, L = 58, R = 350, T = 22, B = 168;
  const fx = (k) => L + (k * (R - L)) / nF; // ligne de la frette k (0 = sillet)
  const sy = (i) => T + 10 + (i * (B - T - 20)) / 5;
  const steps = chordSteps(name);
  const visible = show === null ? steps : steps.slice(0, show);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="neck" role="img" aria-label="Manche, accord ${esc(name)}">
  <defs><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B3A22"/><stop offset=".5" stop-color="#7A4E2E"/><stop offset="1" stop-color="#5B3A22"/></linearGradient></defs>
  <rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" rx="6" fill="url(#wood)"/>`;
  // repères (incrustations)
  for (let k = 0; k < nF; k++) {
    const fret = start + k;
    const cx = (fx(k) + fx(k + 1)) / 2;
    if ([3, 5, 7, 9, 15].includes(fret)) s += `<circle cx="${cx}" cy="${(T + B) / 2}" r="6" fill="#E8DCC8" opacity=".55"/>`;
    if (fret === 12) s += `<circle cx="${cx}" cy="${sy(1.5)}" r="6" fill="#E8DCC8" opacity=".55"/><circle cx="${cx}" cy="${sy(3.5)}" r="6" fill="#E8DCC8" opacity=".55"/>`;
    s += `<text x="${cx}" y="${B + 16}" text-anchor="middle" font-size="11" fill="#A99FB0">case ${fret}</text>`;
  }
  // frettes
  for (let k = 0; k <= nF; k++) {
    const nut = k === 0 && start === 1;
    s += `<rect x="${fx(k) - (nut ? 4 : 1.5)}" y="${T}" width="${nut ? 8 : 3}" height="${B - T}" rx="1" fill="${nut ? '#F2E6CF' : '#C9CDD6'}"/>`;
  }
  // cordes
  STR.forEach((st, i) => {
    const hi = hiString === i;
    s += `<line x1="${L - 6}" x2="${R}" y1="${sy(i)}" y2="${sy(i)}" stroke="${hi ? '#FFB547' : '#D9D2C5'}" stroke-width="${(hi ? 2 : 0) + 3.2 - i * 0.42}"/>`;
    s += `<text x="4" y="${sy(i) + 4}" font-size="11" font-weight="700" fill="${hi ? '#FFB547' : '#C9BFB2'}">${st.n} ${st.name.split(' ')[0]}</text>`;
    const f = sh.frets[i];
    if (f === 'x') s += `<text x="${L - 14}" y="${sy(i) + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="#FF6B6B">✕</text>`;
    else if (+f === 0) s += `<circle cx="${L - 14}" cy="${sy(i)}" r="6" fill="none" stroke="#7CF0B0" stroke-width="2.4"/>`;
  });
  // doigts
  visible.forEach((st, k) => {
    const isActive = k === active;
    const col = FINGER_COLORS[st.finger];
    const cx = fx(st.fret - start + 1) - (fx(1) - fx(0)) * 0.38; // juste derrière la frette
    if (st.barre) {
      const y1 = sy(st.strings[0]) - 11, y2 = sy(st.strings[st.strings.length - 1]) + 11;
      s += `<rect x="${cx - 11}" y="${y1}" width="22" height="${y2 - y1}" rx="11" fill="${col}" stroke="#121014" stroke-width="2" ${isActive ? 'class="glow"' : ''}/>`;
      s += `<text x="${cx}" y="${(y1 + y2) / 2 + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="#121014">1</text>`;
    } else {
      const cy = sy(st.strings[0]);
      s += `<circle cx="${cx}" cy="${cy}" r="12" fill="${col}" stroke="#121014" stroke-width="2" ${isActive ? 'class="glow"' : ''}/>`;
      s += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="#121014">${st.finger}</text>`;
    }
  });
  return s + '</svg>';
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
  const muted = sh.frets.map((f, i) => (f === 'x' ? STR[i].n : null)).filter(Boolean);
  if (muted.length) tips.push(`Ne gratte pas la corde ${muted.join(' ni la ')} : commence ton coup de gratte à partir de la corde ${STR[sh.frets.findIndex((f) => f !== 'x')]?.n}.`);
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
      <li class="last"><b class="dot strum">↓</b><span>Gratte à partir de la corde <b>${STR[playedFrom]?.n}</b> (${STR[playedFrom]?.name}) vers le bas.${sh.frets.some((f) => +f === 0 && f !== 'x') ? ' Les cordes avec un <b class="o">○</b> sonnent à vide : ne les touche pas.' : ''}</span></li></ol>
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
      if (midi[i] === null) cap.innerHTML = `Corde ${STR[i].n} (${STR[i].name}) : <b style="color:#FF6B6B">ne pas jouer</b>`;
      else { cap.innerHTML = `Corde ${STR[i].n} (${STR[i].name}) : écoute, puis joue-la toi aussi`; tone(midi[i]); }
      i++;
      timer = setTimeout(next, midi[i - 1] === null ? 700 : 1300);
    };
    next();
  };
  document.getElementById('g-easy')?.addEventListener('click', () => openGuide(easy, { capo }));
}
