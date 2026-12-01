// ---- "love is a lantern": night field (soft wind bed + crickets); match strike + flame whoomp; paper rustle; wind gust; top: lantern lifts (airy shimmer), warm chord + heart bells; bottom: paper catches fire (crackle), ash, low drone, her steps leaving; typing; FOLLOW: soft rise + tap + bells ----
const T_STRIKE = 1.2, T_LIT = 1.6, T_WIND = 4.0, T_REL = 5.8, T_HEART = 7.8, T_LETGO = 4.15, T_FIRE = 4.5, T_BURNT = 6.3, T_WALK = 8.7, T_GONE = 10.6, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.006; add(i, lp * 0.12 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.3; t < DUR - 1; t += 0.9 + 0.4 * Math.abs(rnd())) for (let k = 0; k < 3; k++) tone(t + k * 0.05, 4300 + 200 * rnd(), 0.03, 0.004, rnd() * 0.6, 0.002, 80);
const strike = (t, pan) => { noise(t, 0.18, 0.05, pan, 0.8, (p) => Math.exp(-p * 4)); noise(t + 0.15, 0.4, 0.035, pan, 0.25, (p) => Math.sin(Math.PI * p)); };
strike(T_STRIKE, -0.1);
noise(T_LIT - 0.05, 0.6, 0.04, 0, 0.12, (p) => Math.sin(Math.PI * p) * (1 - p));
sweep(T_WIND - 0.4, 2.0, 0.07, 0.3, 0.02, 0.12);
noise(T_WIND + 0.1, 0.5, 0.02, -0.2, 0.7, (p) => Math.sin(Math.PI * p));
for (let k = 0; k < 7; k++) tone(T_REL + k * 0.1, 1500 + k * 220, 0.5, 0.007, 0, 0.003, 7);
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_REL - 0.3, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
noise(T_FIRE, 0.4, 0.05, 0.2, 0.3, (p) => Math.sin(Math.PI * p));
for (let t = T_FIRE; t < T_BURNT; t += 0.03 + 0.05 * Math.abs(rnd())) noise(t, 0.012, 0.03 + 0.03 * Math.abs(rnd()), 0.2, 0.9, (p) => 1 - p);
{ const s0 = Math.floor(T_FIRE * SR), n = Math.floor((T_BURNT - T_FIRE) * SR); let lp = 0; for (let i = 0; i < n; i++) { const p = i / n; lp += (rnd() - lp) * 0.05; add(s0 + i, lp * 0.06 * Math.sin(Math.PI * p), 0.2); } }
{ const s0 = Math.floor((T_BURNT) * SR), n = Math.floor(4.2 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.032 * e, 0); } }
for (let t = 0.6; t < T_WALK; t += 0.6) click(t, 0.005, 0.45);
for (let t = T_WALK + 0.2; t < T_GONE; t += 0.42) step(t, 0.02, 0.5);
typing(T_H2, 20, 30); typing(T_H3, 24, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
for (let k = 0; k < 6; k++) tone(T_TAG + 0.3 + k * 0.15, 1400 + k * 180, 0.4, 0.006, 0, 0.003, 9);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
