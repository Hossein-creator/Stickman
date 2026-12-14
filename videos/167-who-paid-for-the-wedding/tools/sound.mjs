// Music bed + SFX from code. Built by tools/kit/build.mjs: snd-head + the reel's tools/sfx.mjs + snd-tail.
import fs from "node:fs";
import path from "node:path";

const SR = 48000, DUR = 13, N = SR * DUR;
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

// ---- "who paid for the wedding": café murmur + soft piano; coffee pour = gurgling filtered noise + splash drips; bride's line = sharp blip; bag zipper; bill = paper rustle + gold chord on "I PAID FOR IT."; tear = ripping noise; murmur stops (low tone); her steps out; "WAIT... WHAT?" = falling tone; FOLLOW: card flip + tap + bells ----
const T_POUR1 = 1.0, T_SAY1 = 1.1, T_WIPE = 2.5, T_BAG = 3.6, T_BILL = 4.2, T_SAY2 = 4.6, T_TEAR = 6.0, T_UP = 6.5, T_GONE = 8.6, T_WHAT = 7.4, T_H3 = 4.3, T_H4 = 7.0, T_TAG = 9.4, T_TAP = 10.3;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.6 - lp) * 0.02; add(i, lp * 0.05 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)) * (1 - 0.6 * smooth(t, T_TEAR, T_TEAR + 0.4)), 0); } }
[[0, 57], [2.0, 60], [4.0, 55], [6.3, 52], [8.4, 55], [10.6, 60]].forEach(([t, m]) => { bell(t + 0.2, m, 0.012, -0.2, 2.5); bell(t + 0.45, m + 7, 0.009, 0.2, 2.5); });
{ const s0 = Math.floor(0.08 * SR), n = Math.floor((T_POUR1 - 0.08) * SR); let lp = 0; for (let i = 0; i < n; i++) { const tt = i / SR; lp += (rnd() - 0.5 - lp) * 0.08; const g = 0.6 + 0.4 * Math.sin(2 * Math.PI * 11 * tt); add(s0 + i, lp * 0.22 * g * Math.min(1, tt / 0.05) * Math.min(1, (n / SR - tt) / 0.1), 0.2); } }
for (let t = 0.5; t < T_WIPE + 0.6; t += 0.23) tone(t, 900 + 300 * Math.sin(t * 7), 0.05, 0.008, 0.2, 0.001, 50);
tone(T_SAY1, 880, 0.1, 0.02, 0.3, 0.002, 20); tone(T_SAY1 + 0.1, 660, 0.16, 0.02, 0.3, 0.002, 16);
{ const s0 = Math.floor(T_BAG * SR), n = Math.floor(0.35 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; add(s0 + i, (rnd() - 0.5) * 0.06 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 60 * tt)), 0.3); } }
{ const s0 = Math.floor(T_BILL * SR), n = Math.floor(0.25 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; add(s0 + i, (rnd() - 0.5) * 0.05 * Math.exp(-tt * 10), 0); } }
[[0, 48], [0.03, 55], [0.06, 60], [0.1, 64]].forEach(([d, m]) => bell(T_SAY2 + d, m, 0.02, 0.1, 2.6));
{ const s0 = Math.floor(T_TEAR * SR), n = Math.floor(0.38 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; const c = Math.sin(2 * Math.PI * 140 * tt) > 0.2 ? 1 : 0.4; add(s0 + i, (rnd() - 0.5) * 0.2 * c * Math.min(1, tt / 0.02) * Math.min(1, (n / SR - tt) / 0.06), 0); } }
{ const s0 = Math.floor((T_TEAR + 0.3) * SR), n = Math.floor(2.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 0.8); add(s0 + i, Math.sin(2 * Math.PI * 55 * tt) * 0.025 * e, 0); } }
for (let t = T_UP + 0.35; t < T_GONE; t += 0.42) step(t, 0.03, -0.4);
{ const s0 = Math.floor(T_WHAT * SR), n = Math.floor(0.5 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, f = 700 - 400 * tt / 0.5; add(s0 + i, Math.sin(2 * Math.PI * f * tt) * 0.03 * Math.min(1, tt / 0.02) * Math.min(1, (0.5 - tt) / 0.1), 0.3); } }
typing(0.05, 29, 32); typing(0.95, 30, 32); typing(T_H3, 24, 32); typing(T_H4, 22, 32);
tone(T_TAG, 1200, 0.06, 0.02, 0.3, 0.001, 40); tone(T_TAG + 0.12, 1600, 0.06, 0.015, 0.3, 0.001, 40);
click(T_TAP, 0.06, 0.3); tone(T_TAP, 1500, 0.08, 0.02, 0.3, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.3, 1.4));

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
