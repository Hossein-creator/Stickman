// ---- "dirty proposal": park after the rain (soft air, dripping leaves, a few birds); steps; slip whoosh + big mud SPLAT; sad low note; his hand out (soft swell), pulled back; squelchy steps into the mud, kneel splat; ring box click + sparkle; light plucks while she laughs; "YES" warm chord; hug heart bells; typing; FOLLOW: lid tick + tap + bells ----
const T_SLIP = 2.4, T_SIT = 2.9, T_SPL = 2.8, T_SAD = 3.4, T_REACH = 4.3, T_PULLBACK = 5.4, T_STEP = 5.7, T_KNEEL = 6.3, T_KSPL = 6.9;
const T_RING = 7.8, T_OPEN = 8.5, T_LAUGH = 9.5, T_YES = 10.8, T_GIVE = 11.3, T_HUG = 12.2, T_HEART = 12.8;
const T_L2 = 14.0, T_L3 = 15.1, T_CTA = 16.0, T_SIG = 16.5, T_TAP = 17.7;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.006; add(i, lp * 0.07 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.3; t < DUR - 1; t += 0.25 + 0.5 * Math.abs(rnd())) tone(t, 900 + 700 * Math.abs(rnd()), 0.05, 0.006, rnd() * 0.7, 0.001, 50);
for (let t = 0.6; t < T_SLIP; t += 1.1) { tone(t, 3200, 0.06, 0.005, 0.5, 0.004, 30); tone(t + 0.09, 3600, 0.05, 0.004, 0.5, 0.004, 30); }
const walk = (a, b, gap = 0.45, g = 0.02) => { for (let t = a; t < b; t += gap) step(t, g, 0); };
walk(0.4, T_SLIP - 0.2); walk(0.5, T_SLIP, 0.48, 0.016);
sweep(T_SLIP, 0.4, 0.05, 0, 0.1, 0.5);
const splat = (t, g) => { tone(t, 80, 0.3, g, 0, 0.002, 12); for (let k = 0; k < 6; k++) noise(t + k * 0.02, 0.08, g * 0.8, (k % 2 ? 0.2 : -0.2), 0.25, (p) => Math.exp(-p * 4)); };
splat(T_SPL, 0.07);
{ const s0 = Math.floor((T_SAD) * SR), n = Math.floor(1.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.3) * Math.exp(-tt * 1.4); add(s0 + i, Math.sin(2 * Math.PI * 147 * tt) * 0.02 * e, 0); } }
sweep(T_REACH, 0.8, 0.025, 0, 0.05, 0.25);
const squelch = (t, g) => { noise(t, 0.12, g, 0, 0.2, (p) => Math.sin(Math.PI * p)); tone(t, 110, 0.12, g * 0.6, 0, 0.01, 20); };
squelch(T_STEP + 0.1, 0.04); squelch(T_STEP + 0.45, 0.04); splat(T_KSPL, 0.05);
click(T_RING, 0.03, 0); click(T_OPEN, 0.06, 0); [[0.15, 88], [0.25, 93]].forEach(([d, m]) => bell(T_OPEN + d, m, 0.016, 0.1, 1.2));
[0, 0.18, 0.36, 0.54, 0.72].forEach((d, i) => tone(T_LAUGH + d, [523, 659, 587, 698, 784][i], 0.25, 0.018, 0, 0.003, 10));
[[0, 60], [0.04, 64], [0.08, 67], [0.12, 72]].forEach(([d, m]) => bell(T_YES + d, m, 0.02, 0, 2.2));
[[0, 79], [0.1, 84]].forEach(([d, m]) => bell(T_GIVE + 0.4 + d, m, 0.018, 0, 1.2));
[[0, 72], [0.15, 76], [0.3, 79], [0.45, 84]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, 0, 1.8));
typing(T_L2, 34, 30); typing(T_L3, 27, 28);
sweep(T_CTA - 0.1, 1.0, 0.04, 0, 0.04, 0.4);
click(T_SIG - 0.2, 0.04, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
