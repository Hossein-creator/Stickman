// ---- "love is a puzzle": quiet kitchen evening (room tone, clock tick); top: cardboard piece slides + soft "click" per piece, last piece double click + warm chord, heart bells; bottom: his three clicks, a hopeful pause, her chair scrape and steps leaving, low drone; typing; FOLLOW: drop whoosh + big click + tap + bells ----
const TP = [1.3, 2.4, 3.5], T_LAST = 4.9, T_GLOW = 5.6, T_HEART = 7.2, BP = [1.3, 2.4, 3.5], T_ASK = 4.4, T_TAKE = 6.2, T_SAD = 7.0, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_CLICK = 13.6, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const slide = (t, g, pan) => noise(t - 0.5, 0.45, g, pan, 0.35, (p) => Math.sin(Math.PI * p));
const pclick = (t, g, pan) => { click(t, g, pan); tone(t, 620, 0.06, g * 0.5, pan, 0.001, 60); };
TP.forEach((t, i) => { slide(t, 0.012, -0.3); pclick(t, 0.05, -0.3); tone(t + 0.05, [523, 587, 659][i], 0.4, 0.012, -0.3, 0.003, 8); });
slide(T_LAST, 0.014, -0.3); pclick(T_LAST, 0.06, -0.3); pclick(T_LAST + 0.06, 0.04, -0.3);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_LAST + 0.1 + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
BP.forEach((t) => { slide(t, 0.01, 0.3); pclick(t, 0.04, 0.3); });
tone(T_ASK + 0.3, 392, 0.8, 0.01, 0.3, 0.05, 3);
noise(T_TAKE - 0.1, 0.1, 0.02, 0.3, 0.4, (p) => Math.sin(Math.PI * p));
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor((T_GONE + 0.5 - T_SAD) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
noise(T_UP, 0.35, 0.03, 0.4, 0.15, (p) => Math.sin(Math.PI * p));
for (let t = T_WALK + 0.1; t < T_GONE; t += 0.42) step(t, 0.016, 0.4);
typing(T_H2, 27, 30); typing(T_H3, 34, 30);
sweep(T_CTA - 0.1, 0.9, 0.04, 0, 0.04, 0.4);
sweep(T_TAG, 0.6, 0.03, 0, 0.2, 0.6);
pclick(T_CLICK, 0.07, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
