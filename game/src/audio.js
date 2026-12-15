// Tiny WebAudio feedback: a chime on a find, a thud on a miss.
// No audio files; every sound is two oscillators and an envelope.

let context = null;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type, gainPeak) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function soundFound(combo = 0) {
  const base = 660 * Math.pow(2, Math.min(combo, 6) / 12);
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
}

export function soundWrong() {
  tone(150, 0, 0.2, 'triangle', 0.18);
  tone(112, 0.05, 0.24, 'triangle', 0.14);
}

export function soundHint() {
  tone(880, 0, 0.12, 'sine', 0.08);
  tone(1174, 0.09, 0.16, 'sine', 0.08);
}

export function soundClear() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.11, 0.3, 'sine', 0.14));
}

export function soundTimeUp() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.16, 0.3, 'triangle', 0.13));
}
