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

// ---- "goodnight": quiet night (room tone, far crickets, clock tick); keyboard taps while typing; send swoosh + delivered pop; his phone buzz; DAY 1 warm reply chime + heart bells; DAY 30 flat "k" blip, crack; DAY 90 phone set face down (thud), crack, crack, shatter; DAY 365 low drone, send into silence; typing; FOLLOW: pop + tap + bells ----
const C = [0, 5.5, 11.0, 16.5];
const S1 = 0.8, R1 = 3.1, T_HAPPY = 4.6, S2 = 6.2, R2 = 8.9, T_C1 = 10.5, S3 = 11.6, T_DOWN3 = 13.3, T_SEEN = 13.8, T_C2 = 14.0, T_C3 = 15.0, T_SHAT = 15.8, S4 = 17.6, T_DELIV = 19.4, T_DROP = 21.8, T_L2 = 23.0, T_L3 = 24.1, T_CTA = 25.2, T_SIG = 25.7, T_TAP = 26.9;
const TYPE = 0.7, POP = 0.25, FLY = 0.8;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.06 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 23; t += 1.0) tone(t, 2400, 0.02, 0.0035, 0, 0.001, 80);
for (let t = 0.3; t < 16; t += 0.7) tone(t, 4300, 0.025, 0.002, 0.7, 0.001, 90);
const keys = (t0, pan) => { for (let k = 0; k < 7; k++) click(t0 - TYPE + k * 0.09, 0.012, pan); };
const send = (t, pan, warm) => { tone(t, warm ? 880 : 660, 0.12, 0.014, pan, 0.002, 20); sweep(t + POP + 0.35, FLY, 0.025, pan * -1, 0.2, 0.5); };
const land = (t, pan) => { tone(t, 140, 0.3, 0.012, pan, 0.01, 5); tone(t, 1320, 0.1, 0.012, pan, 0.002, 25); };
[[S1, 1], [S2, 1], [S3, 1], [S4, 1]].forEach(([t]) => { keys(t, -0.3); send(t, -0.3, 1); });
[S1, S2, S3].forEach((t) => land(t + POP + 0.4 + FLY, 0.4));
keys(R1, 0.3); send(R1, 0.3, 1); land(R1 + POP + 0.4 + FLY, -0.3);
[[0, 72], [0.1, 76], [0.2, 79]].forEach(([d, m]) => bell(T_HAPPY + d, m, 0.02, -0.2, 1.6));
keys(R2, 0.3); tone(R2, 330, 0.12, 0.014, 0.3, 0.002, 20); sweep(R2 + POP + 0.35, FLY, 0.02, -0.3, 0.2, 0.5); tone(R2 + POP + 0.4 + FLY, 440, 0.1, 0.01, -0.3, 0.002, 30);
const crack = (t) => { noise(t, 0.08, 0.06, -0.2, 0.8, (p) => Math.exp(-p * 6)); tone(t, 180, 0.3, 0.02, -0.2, 0.002, 12); };
[T_C1, T_C2, T_C3].forEach(crack);
thump(T_DOWN3, 0.04, 120, 0.4); wood(T_DOWN3 + 0.01, 0.02, 0.4);
tone(T_SEEN, 520, 0.2, 0.01, -0.2, 0.003, 15);
noise(T_SHAT, 0.5, 0.06, -0.2, 0.9, (p) => Math.exp(-p * 5)); for (let k = 0; k < 6; k++) tone(T_SHAT + 0.05 + k * 0.07, 2000 + k * 300, 0.15, 0.01, -0.2, 0.001, 30);
{ const s0 = Math.floor(C[3] * SR), n = Math.floor((T_L2 - C[3]) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.028 * e, 0); } }
tone(T_DELIV, 520, 0.2, 0.008, -0.2, 0.003, 15);
typing(T_L2, 26, 26); typing(T_L3, 29, 26);
sweep(T_CTA - 0.1, 0.9, 0.035, 0, 0.04, 0.4);
tone(T_SIG, 880, 0.15, 0.016, 0, 0.002, 20);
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
