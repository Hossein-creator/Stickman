// ---- "one gesture": quiet courtroom (room tone, clock tick); pen pick-up click, pen scratch; tension drone when he holds out his hand; flashback shimmer + soft piano; pen drop on the floor; paper tear; warm chord + bells on the hug; gavel bang; typing; FOLLOW: paper slide, stamp thump + bells ----
const T_PEN = 1.4, T_SIGN = 2.6, T_GEST = 3.6, T_FB0 = 5.6, T_FB1 = 7.4, T_DROP = 8.6, T_TAKE = 9.4, T_TEAR = 10.4, T_HUG = 11.4, T_HEART = 12.3, T_GAVEL = 13.4, T_L2 = 15.0, T_L3 = 15.9, T_CTA = 16.8, T_SIG = 17.2, T_TAP = 18.4;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.08 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < T_GEST; t += 1.0) click(t, 0.008, 0.5);
click(T_PEN, 0.04, -0.2);
for (let t = T_SIGN + 0.3; t < T_GEST + 0.3; t += 0.07) noise(t, 0.05, 0.02, -0.1, 0.7, (p) => Math.sin(Math.PI * p));
{ const s0 = Math.floor(T_GEST * SR), n = Math.floor((T_FB0 - T_GEST + 0.4) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (n / SR - tt) / 0.4); add(s0 + i, (Math.sin(2 * Math.PI * 55 * tt) + 0.4 * Math.sin(2 * Math.PI * 82.5 * tt)) * 0.03 * e, 0); } }
sweep(T_FB0 - 0.2, 1.0, 0.04, 0, 0.1, 0.5);
[[0, 67], [0.4, 71], [0.8, 74], [1.2, 79]].forEach(([d, m]) => bell(T_FB0 + 0.2 + d, m, 0.018, 0, 1.6));
tone(T_DROP + 0.45, 2200, 0.15, 0.03, -0.2, 0.001, 30); click(T_DROP + 0.45, 0.05, -0.2); click(T_DROP + 0.6, 0.02, -0.2);
for (let k = 0; k < 14; k++) noise(T_TEAR + 0.1 + k * 0.035, 0.04, 0.045, 0, 0.6, (p) => Math.sin(Math.PI * p));
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_TAKE, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
tone(T_GAVEL, 120, 0.3, 0.09, 0.2, 0.001, 18); noise(T_GAVEL, 0.06, 0.08, 0.2, 0.4, (p) => Math.exp(-p * 6));
typing(T_L2, 14, 26); typing(T_L3, 24, 26);
sweep(T_CTA - 0.1, 1.0, 0.05, 0, 0.04, 0.4);
noise(T_SIG, 0.3, 0.03, 0.1, 0.5, (p) => Math.sin(Math.PI * p));
tone(T_TAP, 90, 0.25, 0.08, 0, 0.001, 16); noise(T_TAP, 0.05, 0.06, 0, 0.3, (p) => Math.exp(-p * 6));
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
