// ---- "i've got you": quiet room tone + clock tick; soft sad piano that turns warm; door opens + keys; his steps; kettle hiss + pour; fabric swish (blanket), soft set-down taps (bottle, mug, chocolate); couch creak when he sits; warm chord + heart bells; typing; FOLLOW: wrapper crinkle, tap + bells ----
const T_IN = 1.6, T_SEE = 2.7, T_K1 = 3.5, T_K1A = 4.4, T_B1 = 5.0, T_P1 = 6.1, T_BLAN = 6.8, T_K2 = 7.6, T_K2A = 8.6, T_POUR = 8.7, T_B2 = 9.4, T_P2 = 10.5, T_CHOC = 11.0, T_SIT = 11.6, T_LEAN = 12.4, T_HEART = 13.0, T_L2 = 14.0, T_L3 = 15.2, T_CTA = 16.2, T_LAB = 16.6, T_TAP = 17.8;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.01; add(i, lp * 0.08 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < T_CTA; t += 1.0) click(t, 0.008, 0.5);
const MEL = [64, 62, 60, 59, 60, 62, 64, 67, 65, 64, 62, 60];
for (let t = 0.3, i = 0; t < T_LEAN; i++) { bell(t, MEL[i % MEL.length] - 12, 0.012, 0, 1.0); if (i % 2 === 0) bell(t, MEL[i % MEL.length] - 24, 0.009, 0, 0.8); t += 0.9; }
wood(T_IN - 0.4, 0.03, -0.6); [0, 0.05, 0.11].forEach((d) => tone(T_IN - 0.2 + d, 3200 + d * 4000, 0.06, 0.006, -0.6, 0.001, 50));
const stepsBetween = (a, b, pan) => { for (let t = a + 0.1; t < b; t += 0.38) step(t, 0.014, pan); };
stepsBetween(T_IN, T_SEE, -0.4); stepsBetween(T_K1, T_K1A, -0.5); stepsBetween(T_B1, T_P1, -0.2); stepsBetween(T_K2, T_K2A, -0.4); stepsBetween(T_B2, T_P2, -0.2);
noise(T_K1A, 0.9, 0.03, -0.5, 0.7, (p) => Math.sin(Math.PI * p)); noise(T_POUR, 0.6, 0.03, -0.5, 0.25, (p) => Math.sin(Math.PI * p) * (0.7 + 0.3 * Math.sin(p * 60)));
thump(T_P1 + 0.3, 0.04, 120, 0.1);
sweep(T_BLAN, 0.7, 0.04, 0.1, 0.08, 0.35);
wood(T_P2 + 0.3, 0.02, -0.1); noise(T_CHOC + 0.1, 0.12, 0.02, 0, 0.7, (p) => Math.exp(-p * 6));
{ const s0 = Math.floor((T_SIT + 0.5) * SR), n = Math.floor(0.3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, f = 380 + 200 * tt / 0.3; add(s0 + i, Math.sin(2 * Math.PI * f * tt) * 0.01 * Math.sin(Math.PI * tt / 0.3), 0); } }
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_LEAN - 0.4, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
typing(T_L2, 31, 28); typing(T_L3, 22, 28);
sweep(T_CTA - 0.1, 1.0, 0.05, 0, 0.04, 0.4);
for (let k = 0; k < 6; k++) noise(T_LAB + k * 0.05, 0.03, 0.03, 0, 0.9, (p) => 1 - p);
click(T_TAP, 0.06, 0);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
