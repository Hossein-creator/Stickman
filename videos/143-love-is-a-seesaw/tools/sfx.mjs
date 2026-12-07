// ---- "love is a seesaw": evening playground (soft air, far birds); top: seesaw creak + soft thud each time an end touches down, light plucks while they laugh, warm chord + heart bells when level; bottom: his push-offs (scrape + creak + heavy thud back down), low drone, her steps leaving; typing; FOLLOW: slide whoosh + tap + bells ----
const T_GO = 0.6, T_STOP = 5.6, T_LEVEL = 6.4, T_HEART = 7.6, PUSHES = [1.6, 3.2], T_SAD = 6.0, T_WALK = 9.2, T_GONE = 11.0, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.1, T_SLID = 13.9, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 9; t += 1.4 + 0.6 * Math.abs(rnd())) { tone(t, 3000, 0.07, 0.005, 0.6, 0.004, 30); tone(t + 0.1, 3500, 0.06, 0.004, 0.6, 0.004, 30); }
const creak = (t, g, pan) => { for (let k = 0; k < 6; k++) tone(t + k * 0.03, 420 + 60 * Math.sin(k), 0.05, g, pan, 0.004, 40); };
const thud = (t, g, pan) => { tone(t, 90, 0.2, g, pan, 0.002, 18); noise(t, 0.05, g * 0.6, pan, 0.2, (p) => Math.exp(-p * 6)); };
// top: ends touch down at the peaks of the sine (period 1.9)
for (let k = 0; k < 6; k++) { const t = T_GO + 1.9 / 4 + k * 0.95; if (t < T_STOP) { thud(t, 0.03, k % 2 ? 0.3 : -0.3); creak(t - 0.4, 0.006, 0); } }
[0, 1, 2, 3].forEach((i) => tone(T_GO + 0.8 + i * 1.1, [659, 784, 698, 880][i], 0.3, 0.014, i % 2 ? 0.3 : -0.3, 0.003, 10));
[[0, 64], [0.1, 68], [0.2, 71]].forEach(([d, m]) => bell(T_LEVEL + d, m, 0.016, 0, 1.8));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
// bottom
for (const p of PUSHES) { noise(p, 0.15, 0.03, -0.3, 0.3, (q) => Math.sin(Math.PI * q)); creak(p + 0.1, 0.008, -0.3); thud(p + 0.65, 0.05, -0.3); }
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor((T_GONE + 0.5 - T_SAD) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
for (let t = T_WALK + 0.1; t < T_GONE; t += 0.42) step(t, 0.016, 0.4);
typing(T_H2, 20, 30); typing(T_H3, 32, 30);
sweep(T_CTA - 0.1, 0.9, 0.04, 0, 0.04, 0.4);
sweep(T_TAG + 0.2, 0.7, 0.03, 0.2, 0.2, 0.6);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
