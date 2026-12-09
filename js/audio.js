// Son de guitare : échantillons d'une vraie guitare enregistrée (FluidR3_GM, CC BY 3.0),
// une note par fichier, chargés à la demande. Synthèse Karplus-Strong en secours le temps du chargement.
import { playShape, shapeMidi } from './chords.js';

let ctx = null;
let master = null;
const ksBuffers = new Map();

// ——— Instrument ———
// steel : guitare folk (cordes métal) · nylon : guitare classique
// docerola : 12 cordes des corridos (cordes 3 à 6 doublées à l'octave) · synth : ancien son
export const INSTRUMENTS = { steel: 'Acoustique', docerola: 'Docerola 12 cordes', nylon: 'Classique (nylon)', synth: 'Synthé' };
let inst = 'steel';
const LOW = 36, HIGH = 88;
const banks = { steel: new Map(), nylon: new Map() };
const loading = { steel: null, nylon: null };
const bankOf = (k) => (k === 'nylon' ? 'nylon' : 'steel');

export function setInstrument(k) {
  inst = INSTRUMENTS[k] ? k : 'steel';
  if (ctx && inst !== 'synth') loadBank(bankOf(inst));
}

function loadBank(b) {
  if (loading[b]) return loading[b];
  const bank = banks[b];
  const jobs = [];
  // Les cordes à vide et les notes les plus courantes d'abord (E2..E5).
  const order = [];
  for (let m = 40; m <= 76; m++) order.push(m);
  for (let m = LOW; m <= HIGH; m++) if (!order.includes(m)) order.push(m);
  for (const m of order) {
    jobs.push(fetch(`sounds/${b}/${m}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((data) => new Promise((ok, ko) => ctx.decodeAudioData(data, ok, ko)))
      .then((buf) => bank.set(m, buf))
      .catch(() => {}));
  }
  loading[b] = Promise.all(jobs);
  return loading[b];
}

export function audio() {
  if (!ctx) {
    // iOS : jouer même si le bouton silencieux est activé (Safari 17+).
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;
    master.connect(comp).connect(ctx.destination);
    if (inst !== 'synth') loadBank(bankOf(inst));
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/** Précharge les échantillons (à appeler sur un geste de l'utilisateur). */
export function preloadSound() { audio(); return inst === 'synth' ? Promise.resolve() : loadBank(bankOf(inst)); }

const midiHz = (m) => 440 * 2 ** ((m - 69) / 12);

function ksBuffer(midi) {
  if (ksBuffers.has(midi)) return ksBuffers.get(midi);
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * 2.2);
  const buf = ctx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  const period = sr / midiHz(midi);
  const N = Math.max(2, Math.round(period - 0.5)); // la moyenne ajoute un demi-échantillon de retard
  const line = new Float32Array(N);
  let prev = 0;
  for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; prev = prev * 0.5 + r * 0.5; line[i] = prev; }
  const damp = midi < 50 ? 0.996 : 0.993;
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const nIdx = idx + 1 === N ? 0 : idx + 1;
    out[i] = line[idx];
    line[idx] = (line[idx] + line[nIdx]) * 0.5 * damp;
    idx = nIdx;
  }
  for (let i = 0; i < 60; i++) out[i] *= i / 60;
  ksBuffers.set(midi, buf);
  return buf;
}

// Trouve l'échantillon : la note exacte, sinon la plus proche (rejouée plus vite ou plus lentement).
function sampleFor(midi) {
  if (inst === 'synth') return { buf: ksBuffer(midi), rate: 1, ks: true };
  const b = bankOf(inst);
  const bank = banks[b];
  const fix = b === 'steel' ? 2 ** (-4 / 1200) : 1; // ces échantillons sont ~4 centièmes trop hauts (mesuré)
  if (bank.has(midi)) return { buf: bank.get(midi), rate: fix };
  for (let d = 1; d <= 3; d++) {
    for (const m of [midi - d, midi + d]) if (bank.has(m)) return { buf: bank.get(m), rate: fix * 2 ** ((midi - m) / 12) };
  }
  return { buf: ksBuffer(midi), rate: 1, ks: true };
}

function playNote(midi, when, gain = 0.35, dur = 2.6) {
  const s = sampleFor(midi);
  const src = ctx.createBufferSource();
  src.buffer = s.buf;
  src.playbackRate.value = s.rate;
  const g = ctx.createGain();
  const level = s.ks ? gain : gain * 1.5;
  g.gain.setValueAtTime(level, when);
  g.gain.setTargetAtTime(0, when + dur, 0.15);
  src.connect(g).connect(master);
  src.start(when);
  src.stop(when + dur + 1);
  return g;
}

// Une voix par corde : rejouer une corde arrête sa note précédente (comme sur une vraie guitare),
// les autres continuent de sonner. Changer d'accord étouffe tout (les doigts se lèvent).
const voices = new Map(); // corde -> [gain]
let lastChord = null;
function stopVoice(i, when, tau = 0.025) {
  (voices.get(i) || []).forEach((g) => { try { g.gain.cancelScheduledValues(when); g.gain.setTargetAtTime(0, when, tau); } catch {} });
  voices.delete(i);
}
function stopAll(when, tau) { [...voices.keys()].forEach((i) => stopVoice(i, when, tau)); }
function hitString(i, midi, when, gain) {
  stopVoice(i, when);
  const gs = [playNote(midi, when, gain)];
  // Docerola : les cordes 6 à 3 ont une corde jumelle une octave plus haut.
  if (inst === 'docerola' && i <= 3 && midi + 12 <= HIGH + 12) gs.push(playNote(midi + 12, when + 0.004, gain * 0.55));
  else if (inst === 'docerola') gs.push(playNote(midi, when + 0.003, gain * 0.4));
  voices.set(i, gs);
}

const jitter = (a) => (Math.random() * 2 - 1) * a;

// Gratter un accord. dir : 'D' (vers le bas), 'U' (vers le haut), 'B' (basse seule).
export function strum(name, dir = 'D', when = 0, { capo = 0, accent = 1 } = {}) {
  audio();
  const t = Math.max(when || 0, ctx.currentTime + 0.02);
  const notes = shapeMidi(playShape(name), capo);
  const played = notes.map((m, i) => ({ m, i })).filter((n) => n.m !== null);
  if (!played.length) return;
  if (name !== lastChord) { stopAll(t, 0.03); lastChord = name; }
  if (dir === 'B') {
    hitString(played[0].i, played[0].m, t, 0.42 * accent);
    return;
  }
  const up = dir === 'U';
  const list = up ? played.slice(-4).reverse() : played;
  const gap = (up ? 0.008 : 0.011) + jitter(0.002);
  list.forEach((n, k) => {
    // Vers le bas : les graves sonnent plus fort ; vers le haut : surtout les aiguës.
    const shape = up ? 0.85 - k * 0.1 : 0.8 + 0.2 * (1 - k / list.length);
    hitString(n.i, n.m, t + k * gap + jitter(0.0015), (up ? 0.2 : 0.27) * shape * accent * (1 + jitter(0.08)));
  });
}

// Arpège lent (pour écouter un accord dans le dictionnaire).
export function arpeggio(name, capo = 0) {
  audio();
  const t = ctx.currentTime + 0.03;
  const notes = shapeMidi(playShape(name), capo).map((m, i) => ({ m, i })).filter((n) => n.m !== null);
  stopAll(t, 0.03);
  lastChord = null;
  notes.forEach((n, k) => hitString(n.i, n.m, t + k * 0.16, 0.3));
  const t2 = t + notes.length * 0.16 + 0.45;
  notes.forEach((n, k) => hitString(n.i, n.m, t2 + k * 0.012, 0.24));
}

export function tone(midi) {
  audio();
  const t = ctx.currentTime + 0.02;
  stopAll(t, 0.03);
  lastChord = null;
  voices.set(99, [playNote(midi, t, 0.5, 3)]);
}

export function click(when, strong) {
  audio();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.value = strong ? 1600 : 1100;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(strong ? 0.35 : 0.18, when + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
  o.connect(g).connect(master);
  o.start(when);
  o.stop(when + 0.06);
}

export function now() { return audio().currentTime; }
