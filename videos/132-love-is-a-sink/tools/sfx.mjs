// ---- "love is a sink": kitchen night room tone + fridge hum; tap water runs while scrubbing, scrub squeaks, plate clinks on the stack; bottom: her plate slides onto the pile (scrape + clink), plate slips and shatters, low drone, her steps; top: done → warm chord + heart bells; typing; FOLLOW: bubble rise blips + pop + bells ----
const TOPEV = [0.8, 2.1, 3.4, 4.7, 6.0], BOTEV = [0.8, 2.7, 4.6, 6.5], ADDS = [1.7, 3.6, 5.5, 7.1];
const T_DONE = 7.4, T_HEART = 8.0, T_DROP = 8.15, T_WALK = 8.9, T_GONE = 10.8, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.01; add(i, (lp * 0.1 + 0.005 * Math.sin(2 * Math.PI * 58 * t) + 0.003 * Math.sin(2 * Math.PI * 116 * t)) * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const water = (t0, d, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor(d * SR); let lp = 0; for (let i = 0; i < n; i++) { const p = i / n; lp += (rnd() - lp) * 0.35; add(s0 + i, lp * g * Math.min(1, p * 8) * Math.min(1, (1 - p) * 8), -0.05); } };
const squeak = (t0, d, pan) => { for (let k = 0; k < d / 0.16; k++) tone(t0 + k * 0.16, 1700 + 300 * Math.sin(k * 2), 0.06, 0.006, pan, 0.01, 30); };
const clink = (t, g, pan) => { tone(t, 2300, 0.3, g, pan, 0.001, 18); tone(t, 3500, 0.25, g * 0.5, pan, 0.001, 24); noise(t, 0.02, g * 0.6, pan, 0.9, (p) => 1 - p); };
TOPEV.forEach((te) => { water(te - 0.1, 0.6, 0.025); squeak(te, 0.45, -0.1); squeak(te + 0.75, 0.3, 0.2); clink(te + 1.3, 0.025, 0.3); });
BOTEV.forEach((te) => { water(te - 0.1, 0.7, 0.022); squeak(te, 0.55, -0.1); squeak(te + 0.6, 0.45, 0); clink(te + 1.35, 0.02, 0); });
ADDS.forEach((ta) => { noise(ta, 0.5, 0.025, -0.2, 0.5, (p) => Math.sin(Math.PI * p)); clink(ta + 0.5, 0.022, -0.3); });
noise(T_DROP + 0.25, 0.15, 0.08, 0, 0.95, (p) => Math.exp(-p * 7)); tone(T_DROP + 0.25, 3100, 0.3, 0.025, 0, 0.001, 18); tone(T_DROP + 0.29, 4400, 0.25, 0.015, 0.1, 0.001, 22); tone(T_DROP + 0.33, 2600, 0.2, 0.012, -0.1, 0.001, 26);
{ const s0 = Math.floor((T_DROP + 0.3) * SR), n = Math.floor(3.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.032 * e, 0); } }
for (let t = 0.4; t < T_WALK; t += 0.55) click(t, 0.005, 0.4);
for (let t = T_WALK + 0.2; t < T_GONE; t += 0.42) step(t, 0.02, 0.5);
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_DONE - 0.3, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
typing(T_H2, 22, 30); typing(T_H3, 26, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
for (let k = 0; k < 6; k++) tone(T_TAG + k * 0.2, 900 + k * 160, 0.12, 0.008, 0, 0.004, 30);
click(T_TAP, 0.06, 0.1); noise(T_TAP, 0.05, 0.05, 0, 0.9, (p) => Math.exp(-p * 6));
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
