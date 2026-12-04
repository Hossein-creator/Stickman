// ---- "love is a bed": quiet bedroom (room tone, clock tick); sheet flaps (whoosh + snap), soft landing; top: warm chord + heart bells; bottom: weak flops, tug strain, sad drone, her steps leaving; typing; FOLLOW: lamp chain click + hum + bells ----
const T_F1 = 1.4, T_F2 = 2.8, T_LAY = 4.0, T_HEART = 7.8, T_TUG = 4.0, T_DROP = 5.4, T_SIT = 6.0, T_WALK = 8.8, T_GONE = 10.8, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.09 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < DUR - 1; t += 1.0) click(t, 0.006, -0.5);
const flap = (t, g, pan) => { noise(t, 0.35, g, pan, 0.35, (p) => Math.sin(Math.PI * p)); noise(t + 0.3, 0.06, g * 1.2, pan, 0.8, (p) => Math.exp(-p * 6)); };
flap(T_F1, 0.06, -0.2); flap(T_F2, 0.06, -0.2);
noise(T_LAY + 0.3, 0.9, 0.045, 0, 0.18, (p) => Math.sin(Math.PI * p) * (1 - p));
flap(T_F1 + 0.05, 0.03, 0.2); flap(T_F2 + 0.05, 0.025, 0.2);
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_LAY + 0.8, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
for (let k = 0; k < 6; k++) noise(T_TUG + 0.1 + k * 0.18, 0.08, 0.03, -0.2, 0.5, (p) => Math.sin(Math.PI * p));
noise(T_DROP + 0.1, 0.4, 0.04, -0.2, 0.2, (p) => Math.exp(-p * 3));
step(T_SIT + 0.8, 0.035, -0.2);
{ const s0 = Math.floor(T_SIT * SR), n = Math.floor(4.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.5) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
for (let t = 0.6; t < T_WALK; t += 0.6) click(t, 0.005, 0.45);
for (let t = T_WALK + 0.2; t < T_GONE; t += 0.42) step(t, 0.02, 0.5);
typing(T_H2, 25, 30); typing(T_H3, 32, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
for (let k = 0; k < 4; k++) tone(T_TAG + 0.1 + k * 0.12, 1400 + k * 200, 0.3, 0.006, 0, 0.003, 9);
click(T_TAP, 0.07, 0.15); click(T_TAP + 0.25, 0.04, 0.15);
tone(T_TAP + 0.05, 120, 1.5, 0.012, 0.1, 0.1, 2);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
