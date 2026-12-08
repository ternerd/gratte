// Accordeur au micro : détection de hauteur par autocorrélation.
import { audio } from './audio.js';

const NOTE_FR = ['Do', 'Do#', 'Ré', 'Ré#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
import { stringMidi, GUITAR } from './chords.js';

const NAMES = ['Mi grave', 'La', 'Ré', 'Sol', 'Si', 'mi aigu'];
// Cibles de l'accordeur selon les réglages « Ma guitare ».
export function tuningTargets() {
  const n6 = { e4: 'corde fine, en Mi aigu', e3: 'corde moyenne, en Mi médium', octave: 'corde moyenne, en Mi médium' }[GUITAR.s6];
  return NAMES.map((name, i) => ({ i, n: 6 - i, name: i === 0 && n6 ? n6 : name, midi: stringMidi(i), mute: i === 0 && GUITAR.s6 === 'mute' }));
}
export const midiName = (m) => NOTE_FR[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);

let stream = null, analyser = null, raf = 0, srcNode = null;

function detect(buf, sr) {
  let rms = 0;
  for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / buf.length);
  if (rms < 0.01) return -1;
  // coupe les bords silencieux
  let r1 = 0, r2 = buf.length - 1;
  const th = 0.2;
  for (let i = 0; i < buf.length / 2; i++) if (Math.abs(buf[i]) < th) { r1 = i; break; }
  for (let i = 1; i < buf.length / 2; i++) if (Math.abs(buf[buf.length - i]) < th) { r2 = buf.length - i; break; }
  const b = buf.slice(r1, r2);
  const n = b.length;
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) c[i] += b[j] * b[j + i];
  let d = 0;
  while (d < n - 1 && c[d] > c[d + 1]) d++;
  let maxv = -1, maxp = -1;
  for (let i = d; i < n; i++) if (c[i] > maxv) { maxv = c[i]; maxp = i; }
  if (maxp <= 0 || maxp >= n - 1) return -1;
  const x1 = c[maxp - 1], x2 = c[maxp], x3 = c[maxp + 1];
  const a = (x1 + x3 - 2 * x2) / 2, bb = (x3 - x1) / 2;
  const T0 = a ? maxp - bb / (2 * a) : maxp;
  const f = sr / T0;
  return f > 60 && f < 1200 ? f : -1;
}

export async function startTuner(onPitch) {
  const ac = audio();
  stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  srcNode = ac.createMediaStreamSource(stream);
  analyser = ac.createAnalyser();
  analyser.fftSize = 2048;
  srcNode.connect(analyser);
  const buf = new Float32Array(analyser.fftSize);
  let smooth = 0, last = 0;
  const loop = (t) => {
    raf = requestAnimationFrame(loop);
    if (t - last < 60) return;
    last = t;
    analyser.getFloatTimeDomainData(buf);
    const f = detect(buf, ac.sampleRate);
    if (f < 0) { onPitch(null); return; }
    smooth = smooth && Math.abs(f - smooth) / smooth < 0.06 ? smooth * 0.6 + f * 0.4 : f;
    const midiF = 69 + 12 * Math.log2(smooth / 440);
    const midi = Math.round(midiF);
    onPitch({ freq: smooth, midi, cents: Math.round((midiF - midi) * 100), note: NOTE_FR[((midi % 12) + 12) % 12], midiF });
  };
  raf = requestAnimationFrame(loop);
}

export function stopTuner() {
  cancelAnimationFrame(raf);
  if (srcNode) srcNode.disconnect();
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null; srcNode = null; analyser = null;
}

export const noteFr = (midi) => NOTE_FR[((midi % 12) + 12) % 12];
