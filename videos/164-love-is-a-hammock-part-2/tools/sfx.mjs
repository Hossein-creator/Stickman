// ---- "love is a hammock. part 2": dusk outdoors (crickets, wind); top: creak of the swinging hammock, warm chord + bells; bottom: knot pull + rope swish + thud when the end drops, his rope tightening + creak, final drop + body thump, her steps away, low drone; typing; FOLLOW: firefly shimmer + tap + bells ----
const U = [0.05, 3.0, 6.5], RT = [[1.2, 2.5], [3.9, 5.1]], T_SITB = 6.0, T_FALL = 6.55, T_AWAY = 7.6, T_GLOW = 2.4, T_HEART = 2.8, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_PILL = 9.5, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.003; add(i, lp * 0.08 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.2; t < 12.5; t += 0.9) { tone(t, 4200, 0.05, 0.004, -0.5, 0.002, 60); tone(t + 0.07, 4200, 0.05, 0.004, -0.5, 0.002, 60); }
for (let t = 0.6; t < 9; t += 1.85) tone(t, 220, 0.25, 0.008, -0.2, 0.05, 8);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
U.forEach((u) => { noise(u - 0.15, 0.2, 0.03, -0.4, 0.4, (p) => Math.sin(Math.PI * p)); sweep(u + 0.05, 0.35, 0.03, -0.4, 0.1, 0.5); thump(u + 0.45, 0.04, 80, -0.4); });
RT.forEach(([a, b]) => { noise(a + 0.35, 0.3, 0.02, -0.4, 0.3, (p) => Math.sin(Math.PI * p)); noise(b - 0.35, 0.3, 0.035, -0.4, 0.5, (p) => Math.sin(Math.PI * p)); tone(b - 0.05, 260, 0.2, 0.012, -0.4, 0.02, 12); });
tone(T_SITB + 0.3, 200, 0.3, 0.014, 0, 0.03, 8);
thump(T_FALL + 0.35, 0.07, 55, 0); noise(T_FALL + 0.35, 0.2, 0.05, 0, 0.2, (p) => Math.exp(-p * 4));
for (let t = T_AWAY + 0.3; t < T_AWAY + 1.8; t += 0.42) step(t, 0.025, -0.6);
{ const s0 = Math.floor((T_FALL + 0.5) * SR), n = Math.floor(2.8 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 22, 30); typing(T_H3, 25, 30);
for (let j = 0; j < 10; j++) tone(T_TAG + 0.05 * j, 2400 + 200 * j, 0.15, 0.006, 0.1, 0.01, 18);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
