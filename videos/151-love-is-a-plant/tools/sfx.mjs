// ---- "love is a plant": soft daytime room (birds outside) on top, rain on the window below; top: water trickle per pour, a growing chime, bloom bells; bottom: her trickles, the empty can (hollow knocks + one drip), a hopeful note, low drone while it wilts, can clunk, leaf rustles, his chair + steps; typing; FOLLOW: whoosh + leaf unfurl + tap + bells ----
const TP = [1.3, 2.6, 3.9], T_BLOOM = 5.0, T_HEART = 7.0, BP = [1.3, 2.6], T_DRY = 3.9, T_ASK = 5.0, T_SAD = 6.6, T_DROP = 7.3, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0, T_BUD = 10.1, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_OPEN = 13.9, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.02; add(i, lp * 0.05 * Math.min(1, t / 0.5) * (1 - smooth(t, T_CTA - 0.5, T_CTA)), 0.3); } }
[0.8, 2.1, 3.3, 6.2].forEach((t) => { tone(t, 3100, 0.07, 0.006, -0.5, 0.004, 30); tone(t + 0.09, 3500, 0.06, 0.005, -0.5, 0.004, 30); });
const trickle = (t, g, pan) => { for (let k = 0; k < 18; k++) tone(t + k * 0.06 + rnd() * 0.03, 900 + rnd() * 900, 0.05, g, pan, 0.002, 60); noise(t, 1.1, g * 0.6, pan, 0.5, (p) => Math.sin(Math.PI * p)); };
trickle(TP[0] - 0.3, 0.012, -0.3); trickle(TP[1] - 0.3, 0.012, -0.3); trickle(TP[2] - 0.3, 0.016, -0.3);
TP.forEach((t, i) => tone(t + 0.5, [523, 587, 659][i], 0.5, 0.012, -0.3, 0.003, 6));
[[0, 72], [0.08, 76], [0.16, 79], [0.24, 84]].forEach(([d, m]) => bell(T_BLOOM + d, m, 0.02, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.018, -0.2, 1.6));
BP.forEach((t) => trickle(t - 0.3, 0.011, 0.3));
wood(T_DRY + 0.2, 0.02, 0.3); wood(T_DRY + 0.45, 0.02, 0.3); wood(T_DRY + 0.7, 0.018, 0.3);
tone(T_DRY + 0.4, 1400, 0.08, 0.01, 0.3, 0.002, 50);
tone(T_ASK + 0.3, 392, 0.8, 0.01, 0.3, 0.05, 3);
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor((T_GONE + 0.5 - T_SAD) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
thump(T_DROP + 0.35, 0.05, 110, 0.3); wood(T_DROP + 0.36, 0.03, 0.3);
[T_DROP + 0.6, T_DROP + 1.4, T_DROP + 2.1, T_DROP + 2.7, T_BUD].forEach((t) => noise(t, 0.4, 0.01, 0.1, 0.4, (p) => Math.sin(Math.PI * p)));
noise(T_UP, 0.35, 0.03, -0.4, 0.15, (p) => Math.sin(Math.PI * p));
for (let t = T_WALK + 0.1; t < T_GONE; t += 0.42) step(t, 0.016, -0.4);
typing(T_H2, 21, 30); typing(T_H3, 22, 30);
sweep(T_CTA - 0.1, 0.9, 0.04, 0, 0.04, 0.4);
noise(T_TAG, 0.9, 0.02, 0, 0.5, (p) => Math.sin(Math.PI * p));
tone(T_OPEN, 660, 0.3, 0.014, 0, 0.003, 10);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
