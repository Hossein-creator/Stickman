// ---- "love is a savings jar. part 2": quiet kitchen; top: coins clink into the jar, warm chord + ring sparkle bells; bottom: her coins rattle out into the handbag, his coins drop in, empty jar shake (dry rattle of nothing), low drone; typing; FOLLOW: tag swing + tap + bells ----
const TD = [[0.5, 1.3], [1.6, 2.4]], T_GLOW = 2.9, T_HEART = 3.3, BD = [[1.3, 2.1], [3.5, 4.3]], TK = [[0.05, 1.15], [2.3, 3.4], [4.5, 5.6]], T_LIFT = 6.0, T_SAD = 7.2, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const coin = (t, g, pan) => { tone(t, 3100 + 400 * Math.sin(t * 7), 0.2, g, pan, 0.001, 18); tone(t, 4700, 0.12, g * 0.5, pan, 0.001, 25); };
TD.forEach(([s], k) => { for (let j = 0; j < 3; j++) coin(s + 0.63 + 0.14 * j, 0.02, k ? 0.2 : -0.2); });
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, -0.2, 2.0));
[[0, 79], [0.1, 83], [0.2, 86], [0.3, 91]].forEach(([d, m]) => bell(T_HEART + d, m, 0.018, 0, 1.6));
TK.forEach(([a]) => { for (let j = 0; j < 4; j++) coin(a + 0.4 + 0.04 * j, 0.016, 0.1); noise(a + 0.97, 0.12, 0.05, 0.35, 0.3, (p) => Math.exp(-p * 4)); coin(a + 1.0, 0.012, 0.35); });
BD.forEach(([s]) => { for (let j = 0; j < 3; j++) coin(s + 0.63 + 0.14 * j, 0.016, -0.1); });
noise(T_LIFT + 0.95, 0.9, 0.012, -0.1, 0.5, (p) => Math.abs(Math.sin(p * 40)));
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor(3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 22, 30); typing(T_H3, 21, 30);
sweep(T_TAG, 0.5, 0.03, 0, 0.2, 0.6);
tone(T_TAG + 0.35, 1400, 0.1, 0.015, 0, 0.001, 40);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
