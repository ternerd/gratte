// Guide visuel « comment faire cet accord » : manche vu du dessus, étapes doigt par doigt,
// vérification corde par corde et conseils.
import { playShape as getShape, chordSVG, shapeMidi, FINGER_COLORS, FINGER_NAMES, EASIER, parseChord } from './chords.js';
import { arpeggio, strum, tone } from './audio.js';

// Les cordes, comptées depuis le haut quand tu baisses les yeux sur ta guitare :
// la 1re (en haut) est la plus grosse, la 6e (en bas) la plus fine. Pas de noms de notes.
const ORD = ['1re', '2e', '3e', '4e', '5e', '6e'];
export const STR = ORD.map((o, i) => ({ ord: o, where: i === 0 ? 'la plus grosse' : i === 5 ? 'la plus fine' : '' }));
export const strText = (i) => `<b>${ORD[i]} corde</b> en partant du haut${STR[i].where ? ` (${STR[i].where})` : ''}`;
const strShort = (i) => `${ORD[i]} corde`;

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
    const all = lo === 0 && hi === 5;
    steps.push({
      finger: 1, strings: barreStrings, fret: sh.barre, barre: true,
      short: `Index couché sur ${all ? 'toutes les cordes' : `les cordes ${lo + 1} à ${hi + 1}`}, case ${sh.barre}`,
      text: `<b>Index couché à plat</b> sur ${all ? 'toutes les cordes' : `les cordes de la ${strShort(lo)} à la ${strShort(hi)}`}, <b>case ${sh.barre}</b>. C’est un « barré » : l’index appuie sur plusieurs cordes à la fois.`,
    });
  }
  for (const f of ['1', '2', '3', '4']) {
    sh.frets.forEach((fr, i) => {
      if (fr === 'x' || +fr === 0 || sh.fingers[i] !== f) return;
      if (isBarre && f === '1' && barreStrings.includes(i)) return;
      steps.push({
        finger: +f, strings: [i], fret: +fr,
        short: `${FINGER_NAMES[f]} : ${strShort(i)}, case ${fr}`,
        text: `<b>${FINGER_NAMES[f]}</b> sur la ${strText(i)}, <b>case ${fr}</b>.`,
      });
    });
  }
  return steps;
}

// Manche réaliste, vu comme quand tu tiens ta guitare et baisses les yeux dessus :
// tête à gauche, grosse corde en haut, fine en bas. Les cases rétrécissent comme sur une vraie guitare.
// compact : petite version pour les cartes (pas de tête dessinée, textes plus gros).
export function neckSVG(name, { show = null, active = -1, hiString = -1, compact = false } = {}) {
  const sh = getShape(name);
  if (sh.nc) return `<svg viewBox="0 0 360 120" class="neck" role="img" aria-label="Pause"><text x="180" y="62" text-anchor="middle" font-size="40">🤫</text><text x="180" y="100" text-anchor="middle" font-size="20" font-weight="700" fill="#A99FB0">on ne joue pas</text></svg>`;
  const nums = sh.frets.filter((f) => f !== 'x' && +f > 0).map(Number);
  const maxF = nums.length ? Math.max(...nums) : 0;
  const minF = nums.length ? Math.min(...nums) : 0;
  const nF = compact ? 4 : 5;
  const start = maxF > nF ? minF : 1;
  const D = compact
    ? { W: 360, H: 204, num: 14, mk: 44, L: 66, R: 354, cy: 92, hN: 74, hR: 80, r: 17, fs: 20, cs: 16, lab: 17 }
    : { W: 462, H: 240, num: 450, mk: 120, L: 136, R: 434, cy: 112, hN: 70, hR: 80, r: 14, fs: 16, cs: 13, lab: 13 };
  const { W, H, L, R, cy } = D;
  const uid = 'n' + Math.random().toString(36).slice(2, 7);
  // position réelle des frettes : chaque case est ~6 % plus courte que la précédente
  const d = (n) => 1 - 2 ** (-n / 12);
  const a0 = d(start - 1), a1 = d(start - 1 + nF);
  const fx = (k) => L + ((d(start - 1 + k) - a0) / (a1 - a0)) * (R - L);
  // le manche s'élargit légèrement vers le corps de la guitare
  const half = (x) => D.hN + ((x - L) / (R - L)) * (D.hR - D.hN);
  const sy = (i, x = L) => cy + (i - 2.5) * ((half(x) - 11) * 2 / 5);
  const top = (x) => cy - half(x), bot = (x) => cy + half(x);
  const steps = chordSteps(name);
  const visible = show === null ? steps : steps.slice(0, show);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="neck${compact ? ' compact' : ''}" role="img" aria-label="Manche de guitare, accord ${esc(name)}">
  <defs>
    <linearGradient id="${uid}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2416"/><stop offset=".5" stop-color="#5A3820"/><stop offset="1" stop-color="#3B2416"/></linearGradient>
    <linearGradient id="${uid}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6B4226"/><stop offset="1" stop-color="#8A5A36"/></linearGradient>
    <linearGradient id="${uid}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E939C"/><stop offset=".5" stop-color="#F1F3F6"/><stop offset="1" stop-color="#8E939C"/></linearGradient>
    <radialGradient id="${uid}p" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#CFC6B8"/></radialGradient>
  </defs>`;
  // tête de la guitare, mécaniques et cordes qui y montent
  if (!compact) {
    const hx = 14, nx = L - 4;
    s += `<path d="M${nx - 30} ${top(L) + 2} C${nx - 60} ${top(L) - 10}, ${hx + 30} ${top(L) - 22}, ${hx + 6} ${top(L) - 20} Q${hx - 4} ${cy} ${hx + 6} ${bot(L) + 20} C${hx + 30} ${bot(L) + 22}, ${nx - 60} ${bot(L) + 10}, ${nx - 30} ${bot(L) - 2} L${nx} ${bot(L)} L${nx} ${top(L)} Z" fill="url(#${uid}h)" stroke="#3A2616" stroke-width="2"/>`;
    const posts = [0, 1, 2].map((k) => ({ x: hx + 22 + k * 22, y: top(L) - 6 + k * 3 })).concat([2, 1, 0].map((k) => ({ x: hx + 22 + k * 22, y: bot(L) + 6 - k * 3 })));
    posts.forEach((p, i) => {
      const up = i < 3;
      s += `<rect x="${p.x - 6}" y="${up ? p.y - 30 : p.y + 12}" width="12" height="18" rx="5" fill="#D7DBE2" stroke="#7D838C" stroke-width="1.2"/>`;
      s += `<rect x="${p.x - 2}" y="${up ? p.y - 13 : p.y + 2}" width="4" height="11" fill="#B9BEC6"/>`;
      s += `<line x1="${p.x}" y1="${p.y}" x2="${nx}" y2="${sy(i)}" stroke="${i <= 3 ? '#C9A46A' : '#DADDE3'}" stroke-width="${[3, 2.5, 2, 1.6, 1.2, 0.9][i]}"/>`;
      s += `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#E9ECF0" stroke="#6C727B" stroke-width="1.2"/>`;
    });
  }
  // touche en bois (palissandre) avec un peu de veinage
  s += `<path d="M${L} ${top(L)} L${R} ${top(R)} L${R} ${bot(R)} L${L} ${bot(L)} Z" fill="url(#${uid}w)"/>`;
  for (let g = 0; g < 5; g++) {
    const y = cy - D.hN + 14 + g * ((D.hN * 2 - 28) / 4) + (g % 2 ? 3 : -2);
    s += `<path d="M${L} ${y} C${L + 80} ${y + 4}, ${R - 120} ${y - 5}, ${R} ${y + 2}" stroke="#2A170D" stroke-width="1" fill="none" opacity=".45"/>`;
  }
  // repères en nacre et numéros de case
  for (let k = 0; k < nF; k++) {
    const fret = start + k;
    const cx = (fx(k) + fx(k + 1)) / 2;
    if ([3, 5, 7, 9, 15, 17].includes(fret)) s += `<circle cx="${cx}" cy="${cy}" r="${compact ? 8 : 7}" fill="url(#${uid}p)"/>`;
    if (fret === 12) s += `<circle cx="${cx}" cy="${sy(1.5, cx)}" r="6" fill="url(#${uid}p)"/><circle cx="${cx}" cy="${sy(3.5, cx)}" r="6" fill="url(#${uid}p)"/>`;
    s += `<text x="${cx}" y="${bot(cx) + D.cs + 6}" text-anchor="middle" font-size="${D.cs}" font-weight="700" fill="#A99FB0">case ${fret}</text>`;
  }
  // sillet (os) puis barrettes métalliques
  if (start === 1) s += `<rect x="${L - 5}" y="${top(L) - 1}" width="9" height="${bot(L) - top(L) + 2}" rx="2" fill="#F2E6CF" stroke="#BFAF94" stroke-width="1"/>`;
  for (let k = start === 1 ? 1 : 0; k <= nF; k++) {
    const x = fx(k);
    s += `<rect x="${x - 2}" y="${top(x)}" width="4" height="${bot(x) - top(x)}" rx="1.5" fill="url(#${uid}f)"/>`;
  }
  // cordes : les 4 du haut sont filées (bronze), les 2 du bas lisses (acier)
  for (let i = 0; i < 6; i++) {
    const f = sh.frets[i];
    const muted = f === 'x';
    const hi = hiString === i;
    const w = (compact ? [5, 4.2, 3.4, 2.7, 2, 1.5] : [4.2, 3.5, 2.8, 2.2, 1.6, 1.2])[i];
    const col = hi ? '#FFB547' : i <= 3 ? '#C9A46A' : '#DADDE3';
    const x0 = compact ? L - 26 : L - 4;
    s += `<line x1="${x0}" y1="${sy(i)}" x2="${R}" y2="${sy(i, R)}" stroke="${col}" stroke-width="${w + (hi ? 2 : 0)}" opacity="${muted ? 0.35 : 1}"/>`;
    if (i <= 3 && !hi) s += `<line x1="${x0}" y1="${sy(i)}" x2="${R}" y2="${sy(i, R)}" stroke="#6E5532" stroke-width="${w}" stroke-dasharray="0.8 1.4" opacity="${muted ? 0.25 : 0.7}"/>`;
    // numéro de la corde (compté depuis le haut) et repère à vide / ne pas jouer
    const ny = compact ? sy(i) : sy(i, R);
    s += `<circle cx="${D.num}" cy="${ny}" r="${D.lab * 0.62}" fill="${hi ? '#FFB547' : '#2A2530'}" stroke="#5A5262" stroke-width="1"/><text x="${D.num}" y="${ny + D.lab * 0.36}" text-anchor="middle" font-size="${D.lab}" font-weight="800" fill="${hi ? '#121014' : '#E6DDD0'}">${i + 1}</text>`;
    if (muted) s += `<text x="${D.mk}" y="${sy(i) + D.fs * 0.36}" text-anchor="middle" font-size="${D.fs}" font-weight="900" fill="#FF6B6B">✕</text>`;
    else if (+f === 0) s += `<circle cx="${D.mk}" cy="${sy(i)}" r="${D.r * 0.46}" fill="none" stroke="#7CF0B0" stroke-width="${compact ? 3.4 : 2.8}"/>`;
  }
  if (!compact) {
    s += `<text x="${(L + R) / 2}" y="${top((L + R) / 2) - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#A99FB0">▲ en haut : la corde la plus grosse</text>`;
  }
  // doigts : le bout du doigt juste avant la barrette
  visible.forEach((st, k) => {
    const isActive = k === active;
    const col = FINGER_COLORS[st.finger];
    const cx = fx(st.fret - start + 1) - (fx(st.fret - start + 1) - fx(st.fret - start)) * 0.36;
    if (st.barre) {
      const y1 = sy(st.strings[0], cx) - D.r, y2 = sy(st.strings[st.strings.length - 1], cx) + D.r;
      s += `<rect x="${cx - D.r + 2}" y="${y1 + 3}" width="${D.r * 2}" height="${y2 - y1}" rx="${D.r}" fill="#000" opacity=".35"/>`;
      s += `<rect x="${cx - D.r}" y="${y1}" width="${D.r * 2}" height="${y2 - y1}" rx="${D.r}" fill="${col}" stroke="#121014" stroke-width="2"${isActive ? ' class="glow"' : ''}/>`;
      s += `<text x="${cx}" y="${(y1 + y2) / 2 + D.fs * 0.36}" text-anchor="middle" font-size="${D.fs}" font-weight="900" fill="#121014">1</text>`;
    } else {
      const y = sy(st.strings[0], cx);
      s += `<circle cx="${cx + 2}" cy="${y + 3}" r="${D.r}" fill="#000" opacity=".35"/>`;
      s += `<circle cx="${cx}" cy="${y}" r="${D.r}" fill="${col}" stroke="#121014" stroke-width="2"${isActive ? ' class="glow"' : ''}/>`;
      s += `<text x="${cx}" y="${y + D.fs * 0.36}" text-anchor="middle" font-size="${D.fs}" font-weight="900" fill="#121014">${st.finger}</text>`;
    }
  });
  return s + '</svg>';
}

/** Ta main gauche (vue de dos, doigts vers le haut) : la couleur de chaque doigt. */
export function handSVG(used = [1, 2, 3, 4]) {
  const F = [
    { f: 4, x: 14, y: 40, w: 15, h: 34 },
    { f: 3, x: 31, y: 24, w: 16, h: 50 },
    { f: 2, x: 49, y: 16, w: 16, h: 58 },
    { f: 1, x: 67, y: 24, w: 16, h: 50 },
  ];
  let s = `<svg viewBox="0 0 110 132" class="hand" role="img" aria-label="Main gauche : 1 index, 2 majeur, 3 annulaire, 4 auriculaire">`;
  s += `<rect x="82" y="66" width="15" height="40" rx="7.5" transform="rotate(32 89 86)" fill="#E8C4A0" stroke="#121014" stroke-width="1.5"/>`;
  F.forEach((d) => {
    const on = used.includes(d.f);
    s += `<rect x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h + 14}" rx="${d.w / 2}" fill="${on ? FINGER_COLORS[d.f] : '#E8C4A0'}" stroke="#121014" stroke-width="1.5"/>`;
    s += `<text x="${d.x + d.w / 2}" y="${d.y + 15}" text-anchor="middle" font-size="12" font-weight="900" fill="#121014">${d.f}</text>`;
  });
  s += `<rect x="12" y="68" width="74" height="50" rx="16" fill="#E8C4A0" stroke="#121014" stroke-width="1.5"/>`;
  s += `<text x="49" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6B4A2E">main</text><text x="49" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6B4A2E">gauche</text>`;
  return s + '</svg>';
}

/** Les doigts à poser, une ligne par doigt, avec la main à côté (pour le lecteur). */
export function stepsHTML(name) {
  const sh = getShape(name);
  if (sh.nc || sh.unknown) return '';
  const steps = chordSteps(name);
  const from = sh.frets.findIndex((f) => f !== 'x');
  const open = sh.frets.some((f) => f === '0');
  const list = `<ul class="fsteps">${steps.map((st) => `<li><b class="dot" style="background:${FINGER_COLORS[st.finger]}">${st.finger}</b>${esc(st.short)}</li>`).join('')}${!steps.length ? '<li>Aucun doigt : toutes les cordes à vide</li>' : ''}<li class="from">↓ gratte ${from > 0 ? 'à partir de la ' + strShort(from) : 'toutes les cordes'}${open ? ' · ○ = à vide' : ''}</li></ul>`;
  return `<div class="fhelp">${handSVG([...new Set(steps.map((st) => st.finger))])}${list}</div>`;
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
  const muted = sh.frets.map((f, i) => (f === 'x' ? i : null)).filter((i) => i !== null);
  if (muted.length) tips.push(`Ne gratte pas ${muted.map((i) => 'la ' + ORD[i] + ' corde').join(' ni ')} (✕) : commence ton coup de gratte à partir de la ${ORD[sh.frets.findIndex((f) => f !== 'x')]} corde.`);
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
    <p class="g-cap" id="g-cap">Ta guitare comme tu la tiens, vue d’en haut : la tête à gauche, la corde la plus grosse en haut (n°1).</p>
    <div class="g-actions"><button class="btn big" id="g-show">▶ Montre-moi doigt par doigt</button><button class="btn" id="g-check">🎧 Corde par corde</button></div>
    <h3>Étapes</h3>
    <ol class="g-steps">${steps.map((st, k) => `<li data-k="${k}"><b class="dot" style="background:${FINGER_COLORS[st.finger]}">${st.finger}</b><span>${st.text}</span></li>`).join('')}
      <li class="last"><b class="dot strum">↓</b><span>Gratte vers le bas à partir de la ${strText(playedFrom)}.${sh.frets.some((f) => +f === 0 && f !== 'x') ? ' Les cordes avec un <b class="o">○</b> sonnent à vide : ne les touche pas.' : ''}</span></li></ol>
    ${easy ? `<button class="tip easy" id="g-easy">😅 Trop dur ? Commence par <b>${esc(easy)}</b>, une version plus facile qui sonne presque pareil. <u>Voir</u></button>` : ''}
    <h3>Conseils</h3>
    <ul class="g-tips">${tipsFor(name).map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="legend hand-legend">${handSVG()}<div>${[1, 2, 3, 4].map((f) => `<span><b class="dot" style="background:${FINGER_COLORS[f]}">${f}</b>${FINGER_NAMES[f]}</span>`).join('')}</div></div>`}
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
      ? 'Ta guitare comme tu la tiens, vue d’en haut : la tête à gauche, la corde la plus grosse en haut (n°1).'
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
      if (midi[i] === null) cap.innerHTML = `La ${strText(i)} : <b style="color:#FF6B6B">ne pas jouer</b>`;
      else { cap.innerHTML = `La ${strText(i)} : écoute, puis joue-la toi aussi`; tone(midi[i]); }
      i++;
      timer = setTimeout(next, midi[i - 1] === null ? 700 : 1300);
    };
    next();
  };
  document.getElementById('g-easy')?.addEventListener('click', () => openGuide(easy, { capo }));
}
