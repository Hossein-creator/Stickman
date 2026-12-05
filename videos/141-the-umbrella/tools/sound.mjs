// Music bed + SFX from code. Built by tools/kit/build.mjs: snd-head + the reel's tools/sfx.mjs + snd-tail.
import fs from "node:fs";
import path from "node:path";

const SR = 48000, DUR = 29, N = SR * DUR;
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

// ---- "the umbrella": steady night rain (filtered noise + drips), far traffic hum; her steps in/out each day (wet); umbrella shuffle; day cuts (thump); DAY 1 warm chime on her smile; heart cracks, shatter; DAY 365 lonely low drone; umbrella pick; typing; FOLLOW: umbrella opens (whoosh + pop) + tap + bells, rain fades out ----
const C = [0, 5.5, 11.0, 16.5];
const T_IN0 = 0.3, T_AR0 = 2.0, T_SMILE = 2.9, T_OUT0 = 3.9;
const T_IN1 = 5.8, T_AR1 = 7.3, T_C1 = 8.1, T_OUT1 = 8.9;
const T_IN2 = 11.3, T_AR2 = 12.6, T_PUSH = 13.3, T_C2 = 13.45, T_OUT2 = 13.9, T_C3 = 14.8, T_SHAT = 15.8;
const T_IN3 = 16.8, T_AR3 = 18.3, T_STEP = 19.2, T_PICK = 20.4, T_READ = 21.1;
const T_L2 = 23.6, T_L3 = 24.6, T_CTA = 25.4, T_SIG = 26.0, T_TAP = 27.0;
const rainEnv = (t) => Math.min(1, t / 0.5) * (1 - smooth(t, T_TAP, T_TAP + 0.9)) * (1 - smooth(t, DUR - 0.8, DUR));
{ let lp = 0, lp2 = 0; for (let i = 0; i < N; i++) { const t = i / SR, r = rnd(); lp += (r - lp) * 0.25; lp2 += (r - lp2) * 0.02; add(i, (lp - lp2) * 0.07 * rainEnv(t), 0); } }
for (let t = 0.2; t < T_TAP; t += 0.05 + 0.12 * Math.abs(rnd())) tone(t, 1800 + 1600 * Math.abs(rnd()), 0.03, 0.004 * rainEnv(t), rnd() * 0.8, 0.001, 60);
{ const n = Math.floor(DUR * SR); for (let i = 0; i < n; i++) { const tt = i / SR; add(i, Math.sin(2 * Math.PI * 55 * tt) * 0.005 * (1 - smooth(tt, DUR - 0.8, DUR)), 0.2); } }
const walk = (a, b, gap = 0.45, g = 0.02) => { for (let t = a; t < b; t += gap) { step(t, g, 0); noise(t + 0.02, 0.06, g * 0.5, 0, 0.5, (p) => Math.sin(Math.PI * p)); } };
walk(T_IN0 + 0.1, T_AR0); walk(T_OUT0 + 0.1, C[1] - 0.2); walk(T_OUT0 + 0.3, C[1] - 0.2, 0.45, 0.015);
walk(T_IN1 + 0.1, T_AR1); walk(T_OUT1 + 0.1, C[2] - 0.4);
walk(T_IN2 + 0.1, T_AR2); walk(T_OUT2 + 0.1, C[3] - 0.5, 0.4);
walk(T_IN3 + 0.1, T_AR3, 0.5, 0.024); walk(T_STEP + 0.1, T_STEP + 0.8, 0.4, 0.02);
const rustle = (t, g) => { for (let k = 0; k < 5; k++) noise(t + k * 0.04, 0.05, g, 0, 0.6, (p) => Math.sin(Math.PI * p)); };
rustle(T_AR0, 0.025); rustle(T_AR1, 0.02); rustle(T_AR2, 0.02); rustle(T_PUSH, 0.04);
[[0, 76], [0.1, 81]].forEach(([d, m]) => bell(T_SMILE + d, m, 0.02, 0, 1.2));
for (const c of [C[1], C[2], C[3]]) { tone(c, 70, 0.4, 0.05, 0, 0.002, 10); noise(c, 0.15, 0.03, 0, 0.1, (p) => Math.exp(-p * 6)); }
const crack = (t) => { for (let k = 0; k < 4; k++) noise(t + k * 0.025, 0.02, 0.05, 0.1, 0.95, (p) => 1 - p); tone(t, 90, 0.3, 0.03, 0, 0.002, 12); };
crack(T_C1); crack(T_C2); crack(T_C3);
for (let k = 0; k < 10; k++) noise(T_SHAT + k * 0.03, 0.04, 0.05, (k % 2 ? 0.3 : -0.3), 0.95, (p) => 1 - p);
tone(T_SHAT, 60, 1.2, 0.05, 0, 0.002, 3);
{ const s0 = Math.floor(C[3] * SR), n = Math.floor((T_CTA - C[3]) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
rustle(T_PICK, 0.03);
[[0, 64], [0.3, 67], [0.6, 71]].forEach(([d, m]) => bell(T_READ + d, m, 0.016, 0, 1.6));
typing(T_L2, 22, 26); typing(T_L3, 23, 26);
sweep(T_CTA + 0.2, 0.6, 0.06, 0, 0.05, 0.5);
noise(T_SIG - 0.05, 0.08, 0.06, 0, 0.3, (p) => Math.exp(-p * 5));
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));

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
