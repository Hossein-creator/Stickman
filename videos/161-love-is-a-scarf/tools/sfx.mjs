// ---- "love is a scarf. #49": quiet room; top: soft needle clicks from both sides, warm chord + bells when the halves meet; bottom: her needle clicks keep going, his pulls = soft yarn rips (fast clicky unravel), ball drop thud + roll, low drone; typing; FOLLOW: knit-in ticks + tap + bells ----
const T_MEET = 2.9, T_HEART = 3.3, PL = [[0.05, 1.3], [2.1, 3.4], [4.2, 5.6]], T_DROP = 6.1, T_SAD = 6.6, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const tick = (t, g, pan) => { tone(t, 2900, 0.04, g, pan, 0.001, 90); noise(t, 0.01, g * 0.6, pan, 0.8, (p) => 1 - p); };
for (let t = 0.3; t < T_MEET; t += 0.29) { tick(t, 0.012, -0.3); tick(t + 0.14, 0.012, 0.3); }
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_MEET + d, m, 0.018, 0, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, 0, 1.6));
for (let t = 0.3; t < 5.7; t += 0.31) tick(t, 0.01, 0.35);
PL.forEach(([a, b]) => { for (let t = a + 0.25; t < b - 0.1; t += 0.045) noise(t, 0.02, 0.03, -0.3, 0.5, (p) => Math.exp(-p * 3)); });
thump(T_DROP + 0.35, 0.05, 70, -0.3);
noise(T_DROP + 0.4, 1.6, 0.012, -0.1, 0.06, (p) => 1 - p);
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor(3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 18, 30); typing(T_H3, 27, 30);
for (let j = 0; j < 8; j++) tick(T_TAG + 0.07 * j, 0.014, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
