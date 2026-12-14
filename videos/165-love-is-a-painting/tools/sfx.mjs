// ---- "love is a painting. #51": quiet studio; top: soft brush strokes from both sides, warm chord + bells; bottom: her brush strokes, his wet roller passes (sticky rolling noise), low drone; typing; FOLLOW: label slide + tap + bells ----
const TH = [0.3, 1.6], TS = [1.5, 2.8], T_GLOW = 2.9, T_HEART = 3.3, PA = [[1.2, 2.3], [3.5, 4.6]], RO = [[0.05, 1.05], [2.4, 3.4], [4.7, 5.7]], T_SAD = 6.2, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const stroke = (a, b, g, pan) => { for (let t = a; t < b; t += 0.22) noise(t, 0.2, g, pan, 0.35, (p) => Math.sin(Math.PI * p)); };
stroke(TH[0], TH[1], 0.02, -0.3); stroke(TS[0], TS[1], 0.02, 0.3);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, 0, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, 0, 1.6));
PA.forEach(([a, b]) => stroke(a, b, 0.018, 0.3));
RO.forEach(([a, b]) => { for (let t = a; t < b; t += 0.175) noise(t, 0.17, 0.035, -0.2, 0.12, (p) => Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(p * 30))); });
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor(3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 18, 30); typing(T_H3, 25, 30);
sweep(T_TAG, 0.45, 0.025, 0.2, 0.2, 0.6);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
