// ---- "love is a puzzle part 2": quiet kitchen; top: piece clicks, last one together, warm chord, heart bells; bottom: from 0 s a piece pulled out (pop) and dropped on the floor (clack), her click, more pulls, low drone, chair scrape + steps out; typing; FOLLOW: drop + click + tap + bells ----
const TP1 = 1.2, T_LAST = 2.6, T_HEART = 4.0, BP3 = 1.5, GR = [0.5, 2.3, 3.7], T_UP = 5.6, T_WALK = 6.2, T_GONE = 8.0, T_SAD = 5.0, T_H2 = 0.05, T_H3 = 0.9, T_TAG = 9.0, T_CLICK = 9.5, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const pclick = (t, g, pan) => { click(t, g, pan); tone(t, 620, 0.06, g * 0.5, pan, 0.001, 60); };
pclick(TP1, 0.05, -0.3); tone(TP1 + 0.05, 523, 0.4, 0.012, -0.3, 0.003, 8);
pclick(T_LAST, 0.06, -0.3); pclick(T_LAST + 0.06, 0.04, -0.3);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_LAST + 0.6 + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
GR.forEach((t) => { tone(t + 0.05, 300, 0.08, 0.03, 0.3, 0.002, 40); click(t + 0.95, 0.05, 0.35); tone(t + 0.95, 180, 0.12, 0.02, 0.35, 0.001, 30); });
pclick(BP3, 0.04, 0.3);
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor((T_GONE + 0.5 - T_SAD) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
noise(T_UP, 0.35, 0.03, 0.4, 0.15, (p) => Math.sin(Math.PI * p));
for (let t = T_WALK + 0.1; t < T_GONE; t += 0.42) step(t, 0.016, 0.4);
typing(T_H2, 24, 30); typing(T_H3, 24, 30);
sweep(T_TAG, 0.5, 0.03, 0, 0.2, 0.6);
pclick(T_CLICK, 0.07, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
