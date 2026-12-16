// Music bed + SFX from code. Built by tools/kit/build.mjs: snd-head + the reel's tools/sfx.mjs + snd-tail.
import fs from "node:fs";
import path from "node:path";

const SR = 48000, DUR = 26.5, N = SR * DUR;
const L = new Float32Array(N), R = new Float32Array(N);
let seed = 71;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
const add = (i, v, pan = 0) => {
  if (i < 0 || i >= N) return;
  L[i] += v * (1 - pan) * 0.7071;
  R[i] += v * (1 + pan) * 0.7071;
};
const panX = (x) => clamp((540 + (x - 400) * 1.45 - 540) / 600, -0.7, 0.7);

// ---- helpers ----
function tone(t, f, dur, gain, pan, attack = 0.002, decay = 40) {
  const s0 = Math.floor(t * SR);
  for (let i = 0; i < SR * dur; i++) {
    const tt = i / SR;
    add(s0 + i, Math.sin(2 * Math.PI * f * tt) * Math.min(1, tt / attack) * Math.exp(-tt * decay) * gain, pan);
  }
}
function noise(t, dur, gain, pan, bright = 0.2, shape = (p) => Math.sin(Math.PI * p)) {
  const s0 = Math.floor(t * SR), n = Math.floor(SR * dur);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    lp += (rnd() - lp) * bright;
    add(s0 + i, lp * shape(i / n) * gain, pan);
  }
}
function sweep(t, dur, gain, pan, b0, b1) { // whoosh: noise whose brightness rises then falls
  const s0 = Math.floor(t * SR), n = Math.floor(SR * dur);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const p = i / n;
    lp += (rnd() - lp) * (b0 + (b1 - b0) * Math.sin(Math.PI * p));
    add(s0 + i, lp * Math.sin(Math.PI * p) ** 1.5 * gain, pan);
  }
}
function thump(t, gain, f0 = 60, pan = 0) {
  const s0 = Math.floor(t * SR);
  for (let i = 0; i < SR * 0.45; i++) {
    const tt = i / SR, f = f0 * (1 + Math.exp(-tt * 30));
    add(s0 + i, Math.sin(2 * Math.PI * f * tt) * Math.exp(-tt * 9) * gain, pan);
  }
}
function wood(t, gain, pan) { // hollow plyo box knock
  for (const [f, d, a] of [[180, 20, 1], [390, 28, 0.6], [720, 42, 0.3]]) tone(t, f, 0.32, gain * a, pan, 0.001, d);
  noise(t, 0.02, gain * 0.7, pan, 0.6, (p) => 1 - p);
}
function buzz(t, gain) { // short low FAIL buzz
  const s0 = Math.floor(t * SR);
  for (let i = 0; i < SR * 0.2; i++) {
    const tt = i / SR, ph = (110 * tt) % 1;
    add(s0 + i, (ph < 0.5 ? 1 : -1) * 0.5 * Math.min(1, tt / 0.005) * Math.min(1, (0.2 - tt) / 0.03) * gain, 0);
  }
}
const step = (t, gain, pan) => { tone(t, 150, 0.12, gain, pan, 0.001, 40); noise(t, 0.05, gain * 0.5, pan, 0.25, (p) => Math.exp(-p * 5)); };
const click = (t, gain, pan = 0) => { noise(t, 0.006, gain, pan, 0.9, (p) => 1 - p); tone(t + 0.004, 1800, 0.03, gain * 0.4, pan, 0.001, 120); };
function bell(t, m, gain, pan = 0, decay = 1.6) {
  const f = hz(m), s0 = Math.floor(t * SR);
  for (let i = 0; i < SR * 2.4; i++) {
    const tt = i / SR;
    add(s0 + i, (Math.sin(2 * Math.PI * f * tt) + 0.3 * Math.sin(2 * Math.PI * f * 2.01 * tt)) * Math.exp(-tt * decay) * gain, pan);
  }
}

// ---- shared extras ----
// slow dark pad: chords = [[startTime, [midi...]], ...]; fades down under the punchline (quiet from tq)
function bed(chords, tq = 10.6, drone = 55) {
  let lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let k = 0;
    for (let c = 0; c < chords.length; c++) if (t >= chords[c][0]) k = c;
    const t0 = chords[k][0];
    const g = Math.min(1, t / 1.0) * (1 - 0.45 * smooth(t, tq, tq + 1));
    let v = Math.sin(2 * Math.PI * drone * t) * 0.024;
    for (const m of chords[k][1]) v += (Math.sin(2 * Math.PI * hz(m) * t) + 0.2 * Math.sin(4 * Math.PI * hz(m) * t)) * 0.011 * Math.min(1, (t - t0) / 0.5 + (k ? 0 : 1));
    lp += (rnd() - lp) * 0.008;
    add(i, v * g + lp * 0.06, Math.sin(t * 0.25) * 0.2);
  }
}
// key clicks for a typed headline line
const typing = (t0, n, cps = 26) => { for (let c = 0; c < n; c++) noise(t0 + c / cps, 0.012, 0.05, 0, 0.9, (p) => Math.exp(-p * 5)); };

// ---- "the car door": night street (low city hum, distant traffic), door open = click + soft creak, door close = soft thump, DAY 90 slam = hard thump, steps, sweet bells on DAY 1, heart crack + shatter on DAY 90, DAY 365 locked handle clicks, two knocks on the glass, engine start + drive away, chapter cuts (whoosh + low hit), typing, FOLLOW pop + tap + bells ----
const C = [0, 5.5, 11.0, 16.5], SIT = [3.4, 2.4];
const T_L2 = 16.5 + 5.7, T_L3 = 16.5 + 6.5, T_CTA = 23.7, T_TAP = 24.5;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.6 - lp) * 0.003; add(i, (lp * 0.08 + 0.01 * Math.sin(2 * Math.PI * 55 * t)) * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const doorOpenS = (t) => { click(t, 0.05, 0.3); noise(t + 0.05, 0.4, 0.012, 0.3, 0.6, (p) => Math.sin(Math.PI * p)); };
const doorClose = (t, g = 0.06) => { thump(t, g, 70, 0.3); wood(t + 0.01, g * 0.5, 0.3); };
for (let ch = 0; ch < 2; ch++) {
  const c = C[ch], e = SIT[ch];
  doorOpenS(c + 0.45);
  for (let t = c + 0.35; t < c + 2.1; t += 0.42) step(t, 0.014, 0.6);
  for (let t = c + 1.05; t < c + 1.7; t += 0.35) step(t, 0.012, -0.1);
  for (let t = c + e + 0.45; t < c + e + 1.1; t += 0.35) step(t, 0.012, 0.1);
  doorClose(c + e + 1.6);
}
[[0, 72], [0.1, 76], [0.2, 79]].forEach(([d, m]) => bell(2.4 + d, m, 0.02, 0, 1.6));
tone(C[1] + 0.6, 1320, 0.04, 0.004, 0.4, 0.002, 20);
// DAY 90
{ const c = C[2]; for (let t = c + 0.25; t < c + 1.5; t += 0.42) step(t, 0.014, 0.6); for (let t = c + 2.25; t < c + 2.8; t += 0.35) step(t, 0.012, -0.2); for (let t = c + 2.55; t < c + 3.2; t += 0.35) step(t, 0.014, 0.4);
  doorOpenS(c + 3.25); doorClose(c + 4.25, 0.12); noise(c + 4.25, 0.2, 0.03, 0.3, 0.4, (p) => Math.exp(-p * 6));
  for (let i = 0; i < 3; i++) { noise(c + 4.5 + i * 0.15, 0.06, 0.03, -0.1, 0.8, (p) => Math.exp(-p * 8)); }
  noise(c + 5.0, 0.35, 0.05, -0.1, 0.7, (p) => Math.exp(-p * 5)); thump(c + 5.0, 0.05, 55, -0.1);
  [[0, 64], [0.18, 61], [0.36, 57]].forEach(([d, m]) => bell(c + 5.1 + d, m, 0.014, -0.1, 1.6)); }
// DAY 365
{ const c = C[3]; for (let t = c + 0.25; t < c + 2.0; t += 0.42) step(t, 0.014, -0.4);
  for (let i = 0; i < 4; i++) click(c + 2.15 + i * 0.16, 0.05, 0.2);
  for (let j = 0; j < 2; j++) wood(c + 3.1 + 0.125 + j * 0.25, 0.04, 0.3);
  { const s0 = Math.floor((c + 4.0) * SR), n = Math.floor(2.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, f = 38 + 30 * Math.min(1, tt / 1.6), e = Math.min(1, tt / 0.15) * Math.max(0, 1 - Math.max(0, tt - 1.2) / 1.4); add(s0 + i, (Math.sin(2 * Math.PI * f * tt) * 0.5 + 0.5 * Math.sin(2 * Math.PI * 2 * f * tt)) * 0.05 * e * (0.8 + 0.2 * Math.sin(tt * 70)), Math.min(0.9, tt / 2)); } }
  noise(c + 4.4, 1.6, 0.02, 0.2, 0.3, (p) => Math.sin(Math.PI * p));
  { const s0 = Math.floor((c + 6.0) * SR), n = Math.floor((T_CTA - c - 6.0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 0.8); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } } }
for (let i = 1; i < 4; i++) { sweep(C[i] - 0.25, 0.3, 0.025, 0, 0.4, 0.8); thump(C[i], 0.05, 48, 0); }
thump(T_L3, 0.05, 45, 0);
typing(0.3, 22, 30); typing(T_L2, 33, 34);
sweep(T_CTA, 0.4, 0.03, 0, 0.2, 0.6);
click(T_TAP, 0.06, -0.3);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, -0.3, 1.4));

// ---- light reverb ----
function reverb(buf, delays, fb, mix) {
  const out = new Float32Array(N);
  for (const dms of delays) {
    const d = Math.floor((dms / 1000) * SR);
    const line = new Float32Array(N);
    for (let i = 0; i < N; i++) line[i] = buf[i] + (i >= d ? line[i - d] * fb : 0);
    for (let i = 0; i < N; i++) out[i] += line[i] / delays.length;
  }
  for (let i = 0; i < N; i++) buf[i] = buf[i] * (1 - mix) + out[i] * mix;
}
reverb(L, [43, 61, 79, 97], 0.6, 0.3);
reverb(R, [47, 67, 83, 101], 0.6, 0.3);

let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR, g = Math.min(1, t / 0.05) * Math.min(1, (DUR - t) / 0.6);
  L[i] *= g;
  R[i] *= g;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const norm = 0.89 / peak;
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write("WAVEfmt ", 8);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(clamp(L[i] * norm, -1, 1) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(clamp(R[i] * norm, -1, 1) * 32767), 46 + i * 4);
}
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const out = path.join(here, "..", "assets", "audio", "mix.wav");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, buf);
console.log("wrote", out, "peak", peak.toFixed(3));
