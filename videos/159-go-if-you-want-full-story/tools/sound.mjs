// Music bed + SFX from code. Built by tools/kit/build.mjs: snd-head + the reel's tools/sfx.mjs + snd-tail.
import fs from "node:fs";
import path from "node:path";

const SR = 48000, DUR = 82, N = SR * DUR;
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

// ---- "go if you want: the full story" (82 s): room tone + highway hum all the way; act 1 plates/cups set down, his low murmur per line, day-cut whooshes; act 2 clock tick + candle, door, phone taps, her line, steps, candle blow; act 3 key jingle, steps, slam, silence + drone, "...wait"; act 4 slow sad piano (bells), lamp flicker buzz-free hum, phone typing + delivered ping; act 5 knocks, door creak, steps, box lift, voices; act 6 soft piano resolve, typing, follow tap + bells ----
const DAYS = [0, 3.2, 6.4, 9.6], A2 = 13.0, A3 = 27.2, A4 = 40, D9 = 44, D30 = 48, A5 = 56, A6 = 72, T_KEY = 28.2, T_TURN = 31.0, T_SLAM = 33.5, T_WAIT = 34.4, T_KNOCK = 56.8, T_IN = 59.8, T_BOX = 63.0, T_OUT2 = 69.5, T_H3 = 72.6, T_TAG = 76.5, T_TAP = 77.6;
const HIM = [0.6, 3.8, 7.0, 10.2, 21.2, 28.6, 61.4, 64.0], HER = [19.0, 66.2, 68.3];
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.003; add(i, lp * 0.09 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
DAYS.forEach((d) => { click(d + 0.35, 0.04, 0.1); tone(d + 0.35, 700, 0.12, 0.015, 0.1, 0.001, 30); });
HIM.forEach((s) => { tone(s, 150, 0.5, 0.02, -0.3, 0.02, 8); tone(s + 0.15, 130, 0.4, 0.015, -0.3, 0.02, 8); });
tone(T_WAIT, 170, 0.4, 0.015, -0.3, 0.03, 8);
HER.forEach((s) => { tone(s, 260, 0.45, 0.016, 0.3, 0.02, 8); tone(s + 0.15, 230, 0.4, 0.012, 0.3, 0.02, 8); });
[3.2, 6.4, 9.6, A2, A3, A4, D9, D30, A5].forEach((d) => sweep(d - 0.2, 0.3, 0.02, 0, 0.3, 0.6));
for (let t = A2 + 0.3; t < A3; t += 1.0) tone(t, 2400, 0.02, 0.006, -0.6, 0.001, 80);
const door = (a, b, slam) => { noise(a, 0.4, 0.015, 0.6, 0.1, (p) => Math.sin(Math.PI * p)); tone(a, 420, 0.4, 0.01, 0.6, 0.05, 4); if (slam) { noise(b - 0.02, 0.18, 0.09, 0.6, 0.3, (p) => 1 - p); tone(b, 60, 0.6, 0.08, 0.5, 0.002, 6); } else click(b, 0.04, 0.6); };
door(16.2, 17.4, 0); door(32.3, T_SLAM, 1); door(T_IN - 0.4, 61.4, 0); door(69.9, 71.6, 0);
const steps = (a, b, pan) => { for (let t = a + 0.1; t < b; t += 0.4) step(t, 0.018, pan); };
steps(16.6, 18.4, 0.5); steps(22.6, 26.2, -0.2); steps(T_TURN, T_SLAM - 0.3, 0.5); steps(D30 + 0.5, D30 + 2.0, 0.2); steps(58.1, 59.7, 0.3); steps(T_IN - 0.2, 61.0, 0.5); steps(T_OUT2, 71.3, 0.6);
for (let t = 17.0; t < 18.3; t += 0.18) click(t, 0.012, 0.4);
noise(25.9, 0.35, 0.03, 0.2, 0.4, (p) => Math.sin(Math.PI * p));
[0, 0.06, 0.13].forEach((d) => tone(T_KEY + d, 3200 + d * 4000, 0.15, 0.012, 0.2, 0.001, 20));
{ const s0 = Math.floor((T_SLAM + 0.2) * SR), n = Math.floor(6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.5); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
// sad piano in act 4 (A minor walk), resolve in act 6
[[A4 + 0.3, 57], [A4 + 1.3, 60], [A4 + 2.3, 64], [A4 + 3.3, 62], [D9 + 0.3, 53], [D9 + 1.3, 57], [D9 + 2.3, 60], [D9 + 3.3, 59], [D30 + 0.3, 57], [D30 + 1.8, 55], [D30 + 3.3, 53], [D30 + 5.0, 52]].forEach(([t, m]) => bell(t, m, 0.016, 0, 2.4));
for (let t = 49.2; t < 50.4; t += 0.15) click(t, 0.01, 0.2);
tone(51.6, 1800, 0.12, 0.01, 0.2, 0.002, 20);
[0, 0.4, 0.8].forEach((d) => { noise(T_KNOCK + d, 0.06, 0.07, 0.6, 0.4, (p) => 1 - p); tone(T_KNOCK + d, 110, 0.12, 0.04, 0.6, 0.002, 30); });
noise(T_BOX - 0.2, 0.3, 0.02, 0.5, 0.3, (p) => Math.sin(Math.PI * p));
[[A6 + 0.4, 57], [A6 + 1.6, 64], [A6 + 2.8, 60], [A6 + 4.0, 57]].forEach(([t, m]) => bell(t, m, 0.016, 0, 2.6));
typing(0.05, 17, 32); typing(0.7, 24, 32); typing(T_H3, 28, 32);
noise(T_TAG, 0.3, 0.02, 0.5, 0.5, (p) => Math.sin(Math.PI * p));
click(T_TAP, 0.06, 0.4);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.4, 1.4));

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
