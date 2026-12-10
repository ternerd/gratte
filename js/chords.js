// Formes d'accords. Cordes de la plus grave (Mi grave, à gauche) à la plus aiguë (mi aigu, à droite).
// frets : 'x' = ne pas jouer, '0' = corde à vide, sinon numéro de case.
// fingers : 1 index, 2 majeur, 3 annulaire, 4 auriculaire.
const OPEN = {
  C:      { frets: 'x32010', fingers: 'x32010' },
  D:      { frets: 'xx0232', fingers: 'xx0132' },
  E:      { frets: '022100', fingers: '023100' },
  F:      { frets: '133211', fingers: '134211', barre: 1 },
  G:      { frets: '320003', fingers: '210003' },
  A:      { frets: 'x02220', fingers: 'x01230' },
  B:      { frets: 'x24442', fingers: 'x13331', barre: 2 },
  Am:     { frets: 'x02210', fingers: 'x02310' },
  Bm:     { frets: 'x24432', fingers: 'x13421', barre: 2 },
  Cm:     { frets: 'x35543', fingers: 'x13421', barre: 3 },
  Dm:     { frets: 'xx0231', fingers: 'xx0231' },
  Em:     { frets: '022000', fingers: '023000' },
  Fm:     { frets: '133111', fingers: '134111', barre: 1 },
  Gm:     { frets: '355333', fingers: '134111', barre: 3 },
  'F#m':  { frets: '244222', fingers: '134111', barre: 2 },
  'C#m':  { frets: 'x46654', fingers: 'x13421', barre: 4 },
  'A#':   { frets: 'x13331', fingers: 'x13331', barre: 1 },
  A7:     { frets: 'x02020', fingers: 'x02030' },
  B7:     { frets: 'x21202', fingers: 'x21304' },
  C7:     { frets: 'x32310', fingers: 'x32410' },
  D7:     { frets: 'xx0212', fingers: 'xx0213' },
  E7:     { frets: '020100', fingers: '020100' },
  G7:     { frets: '320001', fingers: '320001' },
  Em7:    { frets: '022033', fingers: '012034' },
  Am7:    { frets: 'x02010', fingers: 'x02010' },
  Em9:    { frets: '024032', fingers: '014032' },
  Dm7:    { frets: 'xx0211', fingers: 'xx0211' },
  Gm7:    { frets: '353333', fingers: '131111', barre: 3 },
  Cmaj7:  { frets: 'x32000', fingers: 'x32000' },
  Fmaj7:  { frets: 'xx3210', fingers: 'xx3210' },
  Gmaj7:  { frets: '320002', fingers: '320001' },
  Dsus4:  { frets: 'xx0233', fingers: 'xx0134' },
  Dsus2:  { frets: 'xx0230', fingers: 'xx0130' },
  Asus4:  { frets: 'x02230', fingers: 'x01230' },
  Asus2:  { frets: 'x02200', fingers: 'x01200' },
  A7sus4: { frets: 'x02033', fingers: 'x01034' },
  Bm7b5:  { frets: 'x2323x', fingers: 'x1324x' },
  Bm7:    { frets: 'x20202', fingers: 'x20304' },
  'F#m7': { frets: '242222', fingers: '131111', barre: 2 },
  C5:     { frets: 'x355xx', fingers: 'x134xx' },
  E5:     { frets: '022xxx', fingers: '012xxx' },
  A5:     { frets: 'x022xx', fingers: 'x012xx' },
  D5:     { frets: 'xx023x', fingers: 'xx013x' },
  G5:     { frets: '355xxx', fingers: '134xxx' },
  Cadd9:  { frets: 'x32033', fingers: 'x21034' },
  G6:     { frets: '320000', fingers: '210000' },
  'D#m':  { frets: 'xx1342', fingers: 'xx1342' },
  'Bm7/E':{ frets: '02012x', fingers: '02013x' },
  E9sus4: { frets: '000202', fingers: '000102' },
  Bm9:    { frets: 'x20222', fingers: 'x10234' },
  E13:    { frets: '020122', fingers: '010234' },
  'E/G#': { frets: '4x2100', fingers: '3x2100' },
  'Bm/E': { frets: '0x4432', fingers: '0x3421' },
  'F#sus4':{ frets: '24442x', fingers: '13441x', barre: 2 },
  'G#m7b5':{ frets: '4x443x', fingers: '2x341x' },
  Fm7b5:  { frets: '1x110x', fingers: '1x230x' },
  'D#m7': { frets: 'xx1322', fingers: 'xx1423' },
  A6:     { frets: 'x02222', fingers: 'x01111' },
  Eadd9:  { frets: '024100', fingers: '024100' },
  Dadd9:  { frets: 'xx0230', fingers: 'xx0130' },
  Bsus4:  { frets: 'x24452', fingers: 'x13341', barre: 2 },
  'A#dim':{ frets: 'x1202x', fingers: 'x1304x' },
  // Diminués « de passage » (très courants en musique mexicaine), joués en dim7 près du sillet.
  'Fdim': { frets: '1x010x', fingers: '1x020x' },
  'F#dim':{ frets: '2x121x', fingers: '2x131x' },
  'Gdim': { frets: '3x232x', fingers: '2x131x' },
  'G#dim':{ frets: '4x343x', fingers: '2x131x' },
  // Augmentés (« + ») : formes ouvertes pour les 12 notes.
  'Caug': { frets: 'x32110', fingers: 'x43120' },  'C#aug':{ frets: 'x4322x', fingers: 'x4312x' },
  'Daug': { frets: 'xx0332', fingers: 'xx0231' },  'D#aug':{ frets: 'xx1003', fingers: 'xx1003' },
  'Eaug': { frets: '032110', fingers: '043120' },  'Faug': { frets: 'xx3221', fingers: 'xx4231' },
  'F#aug':{ frets: 'xx4332', fingers: 'xx4231' },  'Gaug': { frets: '321003', fingers: '321004' },
  'G#aug':{ frets: '4x2110', fingers: '4x3120' },  'Aaug': { frets: 'x03221', fingers: 'x04231' },
  'A#aug':{ frets: 'x10332', fingers: 'x10342' },  'Baug': { frets: 'x21003', fingers: 'x21003' },
  'Eb':   { frets: 'xx1343', fingers: 'xx1243' },
  'D#7':  { frets: 'xx1323', fingers: 'xx1324' },  'Eb7':  { frets: 'xx1323', fingers: 'xx1324' },
  'D#dim':{ frets: 'xx1212', fingers: 'xx1324' },
  'F#m7b5':{ frets: '2x221x', fingers: '2x341x' },
  'C#m7b5':{ frets: 'x4545x', fingers: 'x1324x' },
  Bbmaj7: { frets: 'x13231', fingers: 'x13241', barre: 1 },
  'F#maj7':{ frets: '2x332x', fingers: '1x342x' },
  'Am7/D':{ frets: 'xx0010', fingers: 'xx0010' },
  'D/C':  { frets: 'x30232', fingers: 'x30132' },
  'G/A':  { frets: 'x00003', fingers: 'x00004' },
  'C/D':  { frets: 'xx0010', fingers: 'xx0010' },
  'G/D':  { frets: 'xx0003', fingers: 'xx0004' },
  'D/A':  { frets: 'x00232', fingers: 'x00132' },
  'A/G':  { frets: '3x2220', fingers: '3x1110' },
  Esus4:  { frets: '022200', fingers: '023400' },
  Gsus4:  { frets: '330013', fingers: '230014' },
  'F#7':  { frets: '242322', fingers: '131211', barre: 2 },
  'F#':   { frets: '244322', fingers: '134211', barre: 2 },
  'G#m':  { frets: '466444', fingers: '134111', barre: 4 },
  'C#':   { frets: 'x46664', fingers: 'x12341', barre: 4 },
  'D#':   { frets: 'xx1343', fingers: 'xx1243' },
  'A#m':  { frets: 'x13321', fingers: 'x13421', barre: 1 },
  'G#':   { frets: '466544', fingers: '134211', barre: 4 },
  Emaj7:  { frets: '021100', fingers: '031200' },
  Amaj7:  { frets: 'x02120', fingers: 'x02130' },
  Dmaj7:  { frets: 'xx0222', fingers: 'xx0111' },
  Cm7:    { frets: 'x35343', fingers: 'x13121', barre: 3 },
  Fm7:    { frets: '131111', fingers: '131111', barre: 1 },
  'C#m7': { frets: 'x46454', fingers: 'x13121', barre: 4 },
  'G#m7': { frets: '464444', fingers: '131111', barre: 4 },
  Bb7:    { frets: 'x13131', fingers: 'x13141', barre: 1 },
  // accords « slash » courants (basse différente)
  'G/B':  { frets: 'x20033', fingers: 'x10034' },
  'D/F#': { frets: '200232', fingers: '100243' },
  'C/G':  { frets: '332010', fingers: '342010' },
  'C/B':  { frets: 'x22010', fingers: 'x23010' },
  'C/E':  { frets: '032010', fingers: '032010' },
  'Am/G': { frets: '302210', fingers: '402310' },
  'G/F#': { frets: '200003', fingers: '100004' },
  'F/C':  { frets: 'x33211', fingers: 'x34211', barre: 1 },
  'Em/D': { frets: 'xx0000', fingers: 'xx0000' },
  'A/C#': { frets: 'x42220', fingers: 'x41230' },
};

// Versions plus faciles proposées aux débutants.
export const EASIER = { F: 'Fmaj7', B: 'B7', Bm: 'Bm7', 'F#m': 'F#m7', Gm: 'Gm7', Cm: 'Cm7', Fm: 'Fm7', Bb: 'Bb7', 'A#': 'Bb7', 'C#m': 'C#m7', 'G#m': 'G#m7' };

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#', Cb: 'B', Fb: 'E', 'E#': 'F', 'B#': 'C' };
const FR = { DO: 'C', RE: 'D', 'RÉ': 'D', MI: 'E', FA: 'F', SOL: 'G', LA: 'A', SI: 'B' };

// Formes « barrées » calculées pour tout accord absent de la liste.
const E_SHAPE = {
  '':     ['022100', '134211'], m: ['022000', '134111'], 7: ['020100', '131211'],
  m7:     ['020000', '131111'], sus4: ['022200', '123411'], 5: ['022xxx', '134xxx'],
  maj7:   ['021100', '142311'],
};
const A_SHAPE = {
  '':     ['x02220', 'x12341'], m: ['x02210', 'x13421'], 7: ['x02020', 'x13141'],
  m7:     ['x02010', 'x13121'], maj7: ['x02120', 'x13241'], sus4: ['x02230', 'x12341'],
  sus2:   ['x02200', 'x13411'], 5: ['x022xx', 'x134xx'], m7b5: ['x0101x', 'x1213x'],
  dim:    ['x0121x', 'x1243x'], 6: ['x02222', 'x13333'], add9: ['x02200', 'x13411'],
  9: ['x02020', 'x13141'],
};

const QUAL_ALIAS = { mMaj7: 'm', mmaj7: 'm', min: 'm', mi: 'm', '-': 'm', maj: '', M: '', M7: 'maj7', 'Δ': 'maj7', 'ø': 'm7b5', sus: 'sus4', m9: 'm7', maj9: 'maj7', m6: 'm', 11: '7', 13: '7', 'add2': 'add9', 2: 'sus2', '+': 'aug', '7#5': 'aug' };

export const CHORD_RE = /^(Do|Ré|Re|Mi|Fa|Sol|La|Si|[A-G])(#|b)?(mMaj7|mmaj7|m7b5|maj7|maj9|min|maj|sus4|sus2|sus|add9|add2|dim7|dim|aug|7#5|\+|m9|m7|m6|m|M7|M|7sus4|7|9|6|5|11|13|2|-|ø|Δ)?(\/[A-G](#|b)?)?$/;

// Renvoie { root, qual } normalisés, ou null si ce n'est pas un accord.
export function parseChord(name) {
  const s = name.trim().replace('♯', '#').replace('♭', 'b');
  const m = s.match(CHORD_RE);
  if (!m) return null;
  let root = m[1];
  const upper = root.toUpperCase();
  if (FR[upper]) root = FR[upper];
  else root = upper;
  if (m[2]) root += m[2];
  if (FLAT[root]) root = FLAT[root];
  let qual = m[3] || '';
  if (QUAL_ALIAS[qual] !== undefined) qual = QUAL_ALIAS[qual];
  if (qual === 'dim7') qual = 'dim';
  return { root, qual };
}

export function normalize(name) {
  const p = parseChord(name);
  return p ? p.root + p.qual : name;
}

function fromShape(tpl, fingerTpl, fret) {
  const frets = [...tpl].map((c) => (c === 'x' ? 'x' : String(+c + fret)));
  const fingers = [...fingerTpl];
  return { frets, fingers, barre: fret > 0 ? fret : 0 };
}

const cache = new Map();
// Forme jouable pour n'importe quel nom d'accord.
export const isNC = (n) => /^(N\.?C\.?|NC|-)$/i.test(String(n).trim());
export function getShape(name) {
  if (cache.has(name)) return cache.get(name);
  if (isNC(name)) return { frets: [...'xxxxxx'], fingers: [...'xxxxxx'], barre: 0, nc: true, name };
  let shape = null;
  const p = parseChord(name);
  const exact = OPEN[name.trim()];
  if (exact) {
    shape = { frets: [...exact.frets], fingers: [...exact.fingers], barre: exact.barre || 0, root: p?.root };
  } else if (p) {
    const key = p.root + p.qual;
    const direct = OPEN[key] || OPEN[key.replace('A#', 'Bb')];
    if (direct) {
      shape = { frets: [...direct.frets], fingers: [...direct.fingers], barre: direct.barre || 0 };
    } else {
      const ri = NOTES.indexOf(p.root);
      const q = p.qual;
      const eT = E_SHAPE[q] || (q === '7sus4' ? E_SHAPE.sus4 : null) || E_SHAPE[q.includes('m') && !q.includes('maj') ? 'm' : ''];
      const aT = A_SHAPE[q] || A_SHAPE[q.includes('m') && !q.includes('maj') ? 'm' : ''];
      const eFret = (ri - 4 + 12) % 12; // Mi
      const aFret = (ri - 9 + 12) % 12; // La
      const useA = A_SHAPE[q] && (!E_SHAPE[q] || aFret < eFret);
      shape = useA || !eT ? fromShape(aT[0], aT[1], aFret) : fromShape(eT[0], eT[1], eFret);
      if (shape.barre === 0) shape.fingers = shape.fingers.map((f) => (f === '1' ? '0' : f === 'x' ? 'x' : String(Math.max(1, +f - 1))));
    }
    shape.root = p.root;
  }
  if (!shape) shape = { frets: [...'xxxxxx'], fingers: [...'xxxxxx'], barre: 0, unknown: true };
  shape.name = name;
  cache.set(name, shape);
  return shape;
}

// Hauteurs MIDI des cordes à vide (accordage standard).
export const OPEN_MIDI = [40, 45, 50, 55, 59, 64];
export const STRING_NAMES = ['Mi', 'La', 'Ré', 'Sol', 'Si', 'mi'];

// ——— Ma guitare : accordage et corde 6 ———
// tune : 0 standard, -1/-2 plus bas, +1/+2 « capo virtuel » (cordes montées).
// s6 : 'normal', 'octave' (corde fine accordée une octave plus haut), 'mute' (on ne la joue pas).
export const GUITAR = { tune: 0, s6: 'normal' };
export function setGuitar(cfg) { Object.assign(GUITAR, cfg); }
// s6 : 'normal', 'e4' (corde fine accordée en Mi aigu), 'e3' (corde moyenne en Mi médium), 'mute'.
export const S6_SHIFT = { normal: 0, e3: 12, octave: 12, e4: 24, mute: 0 };
export const stringMidi = (i) => OPEN_MIDI[i] + GUITAR.tune + (i === 0 ? S6_SHIFT[GUITAR.s6] || 0 : 0);

// Forme réellement jouée sur la guitare de l'utilisateur (corde 6 retirée si besoin).
export function playShape(name) {
  const sh = getShape(name);
  if (GUITAR.s6 !== 'mute' || sh.frets[0] === 'x' || sh.nc) return sh;
  return { ...sh, frets: ['x', ...sh.frets.slice(1)], fingers: ['x', ...sh.fingers.slice(1)], s6muted: true };
}

// Notes jouées par le haut-parleur : une guitare normale (vraie corde de Mi grave), pour sonner comme le disque,
// quel que soit l'état de la corde 6 de l'utilisateur. Seul l'accordage (capo virtuel, plus bas) est suivi.
export function soundMidi(name, capo = 0) {
  const sh = getShape(name);
  if (sh.nc) return sh.frets.map(() => null);
  return sh.frets.map((f, i) => (f === 'x' ? null : OPEN_MIDI[i] + GUITAR.tune + +f + capo));
}
export function shapeMidi(shape, capo = 0) {
  return shape.frets.map((f, i) => (f === 'x' ? null : stringMidi(i) + +f + capo));
}

// ——— Transposition ———
const OUT = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
export function transposeChord(name, n) {
  if (!n || isNC(name)) return name;
  const m = name.match(/^([A-G])(#|b)?(.*?)(?:\/([A-G])(#|b)?)?$/);
  if (!m) return name;
  const shift = (r, acc, list = OUT) => { const k = r + (acc || ''); const i = NOTES.indexOf(FLAT[k] || k); return list[(((i + n) % 12) + 12) % 12]; };
  return shift(m[1], m[2]) + m[3] + (m[4] ? '/' + shift(m[4], m[5], NOTES) : '');
}

// Difficulté d'un accord pour un débutant (0 = facile).
export function chordDifficulty(name) {
  if (isNC(name)) return 0;
  const sh = playShape(name);
  if (sh.unknown) return 8;
  const nums = sh.frets.filter((f) => f !== 'x' && +f > 0).map(Number);
  const maxF = nums.length ? Math.max(...nums) : 0;
  const ones = sh.fingers.filter((f) => f === '1').length;
  let d = 0;
  if (sh.barre && ones > 1) d += ones >= 4 ? 4 : 2.5;
  if (maxF >= 5) d += 1.5;
  if (sh.fingers.includes('4')) d += 0.5;
  if (sh.frets.filter((f) => f === 'x').length >= 2) d += 0.3;
  return d;
}

export const FINGER_COLORS = { 1: '#FF5D5D', 2: '#4DA6FF', 3: '#3DDC84', 4: '#FFC23D' };
export const FINGER_NAMES = { 1: 'Index', 2: 'Majeur', 3: 'Annulaire', 4: 'Auriculaire' };

// Dessin SVG d'un diagramme d'accord (manche vertical, cordes graves à gauche).
export function chordSVG(name, { size = 160, showNames = true } = {}) {
  const sh = playShape(name);
  if (sh.nc) return `<svg viewBox="0 0 120 150" width="${size}" height="${(size * 150) / 120}" class="chord-svg" role="img" aria-label="Pause"><text x="60" y="70" text-anchor="middle" font-size="30">🤫</text><text x="60" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#A99FB0">on ne joue pas</text></svg>`;
  const nums = sh.frets.filter((f) => f !== 'x' && +f > 0).map(Number);
  const maxF = nums.length ? Math.max(...nums) : 0;
  const minF = nums.length ? Math.min(...nums) : 0;
  const start = maxF > 4 ? minF : 1; // première case affichée
  const rows = 4;
  const W = 128, H = 150;
  const left = 15, right = 105, top = 28, bottom = 128;
  const sx = (i) => left + (i * (right - left)) / 5;
  const fy = (r) => top + (r * (bottom - top)) / rows;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${size}" height="${(size * H) / W}" class="chord-svg" role="img" aria-label="Accord ${name}">`;
  // sillet ou numéro de case
  if (start === 1) s += `<rect x="${left - 1}" y="${top - 5}" width="${right - left + 2}" height="5" rx="1.5" fill="#F5EFE6"/>`;
  else s += `<text x="${right + 10}" y="${fy(0.5) + 4}" font-size="11" fill="#C9BFB2" font-weight="700">${start}</text>`;
  for (let r = 0; r <= rows; r++) s += `<line x1="${left}" x2="${right}" y1="${fy(r)}" y2="${fy(r)}" stroke="#6E6474" stroke-width="1.4"/>`;
  for (let i = 0; i < 6; i++) s += `<line x1="${sx(i)}" x2="${sx(i)}" y1="${top}" y2="${bottom}" stroke="#B8AEA2" stroke-width="${2.4 - i * 0.3}"/>`;
  // barré
  let barreSet = new Set();
  if (sh.barre) {
    const strs = sh.frets.map((f, i) => (f !== 'x' && +f === sh.barre && sh.fingers[i] === '1' ? i : -1)).filter((i) => i >= 0);
    if (strs.length > 1) {
      const r = sh.barre - start + 0.5;
      s += `<rect x="${sx(strs[0]) - 7.5}" y="${fy(r) - 7.5}" width="${sx(strs[strs.length - 1]) - sx(strs[0]) + 15}" height="15" rx="7.5" fill="${FINGER_COLORS[1]}" stroke="#121014" stroke-width="1.2"/>`;
      s += `<text x="${(sx(strs[0]) + sx(strs[strs.length - 1])) / 2}" y="${fy(r) + 3.8}" text-anchor="middle" font-size="10" font-weight="800" fill="#121014">1</text>`;
      barreSet = new Set(strs);
    }
  }
  sh.frets.forEach((f, i) => {
    const x = sx(i);
    if (f === 'x') s += `<text x="${x}" y="${top - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#FF7A7A">✕</text>`;
    else if (+f === 0) s += `<circle cx="${x}" cy="${top - 14}" r="4.5" fill="none" stroke="#7CF0B0" stroke-width="2"/>`;
    else if (barreSet.has(i)) { /* couvert par le barré */ }
    else {
      const fg = sh.fingers[i];
      const col = FINGER_COLORS[fg] || '#F5EFE6';
      const r = +f - start + 0.5;
      s += `<circle cx="${x}" cy="${fy(r)}" r="7.5" fill="${col}" stroke="#121014" stroke-width="1.2"/>`;
      if (FINGER_COLORS[fg]) s += `<text x="${x}" y="${fy(r) + 3.8}" text-anchor="middle" font-size="10" font-weight="800" fill="#121014">${fg}</text>`;
    }
  });
  if (showNames) STRING_NAMES.forEach((n, i) => { s += `<text x="${sx(i)}" y="${H - 6}" text-anchor="middle" font-size="7.5" fill="#8F8597">${n}</text>`; });
  if (sh.unknown) s += `<text x="60" y="80" text-anchor="middle" font-size="11" fill="#FF7A7A">accord inconnu</text>`;
  return s + '</svg>';
}

// Couleur stable par accord, pour la frise.
export function chordHue(name) {
  const p = parseChord(name);
  if (!p) return 0;
  const base = NOTES.indexOf(p.root) * 30;
  return (base + (p.qual.startsWith('m') && !p.qual.startsWith('maj') ? 15 : 0)) % 360;
}

export const ALL_CHORDS = Object.keys(OPEN);
