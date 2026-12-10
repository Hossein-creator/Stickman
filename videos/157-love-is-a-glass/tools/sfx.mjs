// ---- "love is a glass": quiet kitchen; top: pours (liquid noise) + glass clink, warm chord + bells; bottom: her emptying pours + glass knock back down, his pours, dry pitcher drips, low drone; typing; FOLLOW: drop + click + tap + bells ----
const TP = [[0.5, 1.5], [1.8, 2.8]], T_GLOW = 3.2, T_HEART = 3.6, BP = [[1.4, 2.3], [3.6, 4.4]], EM = [[0.2, 1.1], [2.6, 3.4], [4.6, 5.4]], T_DRY = 5.8, T_SAD = 6.4, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_CLICK = 9.5, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const pourS = (a, b, g, pan) => noise(a + 0.25, b - a - 0.2, g, pan, 0.6, (p) => Math.sin(Math.PI * p));
const clink = (t, g, pan) => { tone(t, 2600, 0.25, g, pan, 0.001, 12); tone(t, 3900, 0.18, g * 0.5, pan, 0.001, 16); };
TP.forEach(([a, b]) => pourS(a, b, 0.03, -0.3));
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
EM.forEach(([a, b]) => { pourS(a, b, 0.035, 0.35); clink(b + 0.3, 0.02, 0.2); });
BP.forEach(([a, b]) => pourS(a, b, 0.025, 0.2));
for (const d of [0.5, 1.1, 1.9, 2.5]) tone(T_DRY + d + 0.2, 900, 0.08, 0.015, 0.1, 0.001, 30);
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor(3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 16, 30); typing(T_H3, 21, 30);
sweep(T_TAG, 0.5, 0.03, 0, 0.2, 0.6);
click(T_CLICK, 0.07, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
