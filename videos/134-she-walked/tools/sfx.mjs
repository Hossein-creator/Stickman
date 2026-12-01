// ---- "she walked": soft outdoor night + guests murmur; tender piano that grows step by step; wheelchair brake click, strain breath-noise as she stands, crowd gasp; slow steps on the runner; stumble thud + gasp; his rush steps; sniff; hug: warm chord swell + heart bells + applause; typing; FOLLOW: sign flip whoosh + tap + bells ----
const T_PUSH = 2.6, T_UP = 3.4, T_STOOD = 4.4, T_W1 = 5.2, T_FALL = 8.0, T_RUSH = 8.25, T_STOP = 8.6, T_W2 = 9.4, T_CRY = 10.4, T_ARR = 12.9, T_HUG = 13.4, T_HEART = 14.0, T_L2 = 14.8, T_L3 = 15.8, T_CTA = 16.8, T_SIG = 17.2, T_TAP = 18.4;
{ let lp = 0, lp2 = 0; for (let i = 0; i < N; i++) { const t = i / SR, r = rnd(); lp += (r * 0.5 - lp) * 0.008; lp2 += (r - lp2) * 0.06; const hush = 1 - 0.7 * smooth(t, T_UP, T_STOOD) * (1 - smooth(t, T_HUG, T_HUG + 1)); add(i, (lp * 0.08 + lp2 * 0.018 * hush * (0.6 + 0.4 * Math.sin(t * 2.3))) * Math.min(1, t / 0.6) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const MEL = [60, 64, 67, 72, 71, 67, 64, 65, 69, 72, 74, 72];
for (let t = 0.4, i = 0; t < T_HUG; i++) { if (!(t > T_FALL - 0.1 && t < T_W2)) { bell(t, MEL[i % MEL.length], 0.011 + 0.0006 * i, 0, 1.1); if (i % 2 === 0) bell(t, MEL[i % MEL.length] - 12, 0.009, 0, 0.9); } t += 0.75; }
click(T_PUSH - 0.2, 0.04, -0.3);
noise(T_PUSH, 1.6, 0.025, -0.3, 0.08, (p) => Math.sin(Math.PI * p));
noise(T_STOOD - 0.2, 0.8, 0.03, 0, 0.3, (p) => Math.sin(Math.PI * p) * (1 - p));
for (let t = T_W1 + 0.2; t < T_FALL; t += 0.5) step(t, 0.012, -0.1);
for (let t = T_W2 + 0.2; t < T_ARR; t += 0.5) step(t, 0.012, 0.1);
thump(T_FALL + 0.1, 0.1, 60, 0); noise(T_FALL + 0.12, 0.6, 0.035, 0, 0.3, (p) => Math.sin(Math.PI * p) * (1 - p));
for (let t = T_RUSH; t < T_STOP; t += 0.18) step(t, 0.02, 0.4);
for (let k = 0; k < 3; k++) noise(T_CRY + 0.5 + k * 0.9, 0.18, 0.02, 0.3, 0.5, (p) => Math.sin(Math.PI * p));
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_HUG - 0.3, T_CTA + 0.5, [53, 57, 60, 65, 69], 0.009);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
for (let t = T_HUG + 0.2; t < T_HUG + 3.5; t += 0.015) noise(t + 0.01 * rnd(), 0.01, 0.012 * (1 - (t - T_HUG) / 3.6) * Math.abs(rnd()), rnd() * 0.8, 0.9, (p) => 1 - p);
typing(T_L2, 10, 26); typing(T_L3, 19, 26);
sweep(T_SIG, 0.5, 0.05, 0, 0.05, 0.4);
click(T_TAP, 0.06, 0.2);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.022, 0.1, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.01);
