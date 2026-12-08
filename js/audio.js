// Son de guitare synthétisé (Karplus-Strong) + métronome. Aucun fichier audio à télécharger.
import { playShape, shapeMidi } from './chords.js';

let ctx = null;
let master = null;
const buffers = new Map();

export function audio() {
  if (!ctx) {
    // iOS : jouer même si le bouton silencieux est activé (Safari 17+).
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

const midiHz = (m) => 440 * 2 ** ((m - 69) / 12);

function pluckBuffer(midi) {
  if (buffers.has(midi)) return buffers.get(midi);
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * 2.2);
  const buf = ctx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  const period = sr / midiHz(midi);
  const N = Math.max(2, Math.round(period - 0.5)); // la moyenne ajoute un demi-échantillon de retard
  const line = new Float32Array(N);
  // bruit filtré = attaque plus douce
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
  // petite enveloppe d'attaque
  for (let i = 0; i < 60; i++) out[i] *= i / 60;
  buffers.set(midi, buf);
  return buf;
}

function playNote(midi, when, gain = 0.35, dur = 1.8) {
  const src = ctx.createBufferSource();
  src.buffer = pluckBuffer(midi);
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, when);
  g.gain.setTargetAtTime(0, when + dur, 0.08);
  src.connect(g).connect(master);
  src.start(when);
  src.stop(when + dur + 0.5);
  return g;
}

let ringing = [];
function muteRinging(when) {
  ringing.forEach((g) => { try { g.gain.cancelScheduledValues(when); g.gain.setTargetAtTime(0, when, 0.03); } catch {} });
  ringing = [];
}

// Gratter un accord. dir : 'D' (vers le bas), 'U' (vers le haut), 'B' (basse seule).
export function strum(name, dir = 'D', when = 0, { capo = 0, accent = 1 } = {}) {
  audio();
  const t = when || ctx.currentTime + 0.02;
  const notes = shapeMidi(playShape(name), capo);
  const played = notes.map((m, i) => ({ m, i })).filter((n) => n.m !== null);
  if (!played.length) return;
  muteRinging(t);
  if (dir === 'B') {
    ringing.push(playNote(played[0].m, t, 0.5 * accent));
    return;
  }
  const list = dir === 'U' ? played.slice(-4).reverse() : played;
  const gap = dir === 'U' ? 0.009 : 0.013;
  list.forEach((n, k) => ringing.push(playNote(n.m, t + k * gap, (dir === 'U' ? 0.2 : 0.28) * accent)));
}

// Arpège lent (pour écouter un accord dans le dictionnaire).
export function arpeggio(name, capo = 0) {
  audio();
  const t = ctx.currentTime + 0.03;
  const notes = shapeMidi(playShape(name), capo).filter((m) => m !== null);
  muteRinging(t);
  notes.forEach((m, k) => ringing.push(playNote(m, t + k * 0.11, 0.3, 2.2)));
  notes.forEach((m, k) => ringing.push(playNote(m, t + notes.length * 0.11 + 0.35 + k * 0.012, 0.22, 2.2)));
}

export function tone(midi) {
  audio();
  muteRinging(ctx.currentTime);
  ringing.push(playNote(midi, ctx.currentTime + 0.02, 0.5, 2.0));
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
