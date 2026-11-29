// ---- "love is a swing": night park, crickets; rope creak at each end of the swing (fades as it slows), soft push taps; top: swap whoosh, warm chord + heart bells; bottom: phone taps, he sits down in the grass, low drone; typing; FOLLOW: swing drop whoosh + rope creak, tap + bells ----
const T_SWAP = 4.4, T_STOP = 7.4, T_HUG = 8.1, T_HEART = 8.7, T_TIRED = 4.4, T_QUIT = 5.9, T_SIT = 6.3, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.01; add(i, (lp * 0.1) * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.2; t < DUR - 1; t += 0.37 + 0.2 * Math.abs(Math.sin(t * 7))) { const f = 4200 + 400 * Math.sin(t * 3); for (let k = 0; k < 3; k++) tone(t + k * 0.045, f, 0.03, 0.004, Math.sin(t) * 0.6, 0.002, 80); }
const creak = (t, g, pan) => { const s0 = Math.floor(t * SR), n = Math.floor(0.22 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, f = 300 + 180 * Math.sin(Math.PI * tt / 0.22); add(s0 + i, Math.sign(Math.sin(2 * Math.PI * f * tt)) * g * Math.sin(Math.PI * tt / 0.22) * (0.5 + 0.5 * Math.sin(tt * 900)), pan); } };
const P = 1.8, ampT = (t) => (t < 4.4 ? Math.min(1, t / 2.3) * (t > 3.6 ? 1 - (t - 3.6) / 0.8 : 1) : Math.min(1, (t - 4.5) / 1.8) * (t > 6.8 ? Math.max(0, 1 - (t - 6.8) / 1.2) : 1)), ampB = (t) => Math.max(0, Math.min(1, t / 2.3) - (t > 4.4 ? Math.min(0.42, (t - 4.4) * 0.28) : 0) - (t > 5.9 ? Math.min(0.58, (t - 5.9) * 0.13) : 0));
for (let k = 0; k < 20; k++) { const t = 0.45 + k * P / 2; if (t > 11) break; const a = ampT(t), b = ampB(t); if (a > 0.05) creak(t, 0.012 * a, -0.2); if (b > 0.05) creak(t + 0.03, 0.01 * b, 0.2); }
for (let k = 0; k < 9; k++) { const t = 1.35 + k * P; if (t < 7.2 && Math.abs(t - T_SWAP) > 0.5) thump(t, 0.03, 140, -0.2); if (t < T_QUIT) thump(t + 0.01, 0.026 * (t > T_TIRED ? 0.6 : 1), 140, 0.2); }
sweep(T_SWAP - 0.3, 0.6, 0.03, 0, 0.05, 0.3);
for (let t = 0.4; t < 12; t += 0.55) click(t, 0.005, 0.4);
thump(T_SIT + 0.6, 0.1, 70, -0.1); noise(T_SIT + 0.6, 0.2, 0.03, -0.1, 0.3, (p) => Math.exp(-p * 6));
noise(T_TIRED + 0.3, 0.6, 0.025, -0.1, 0.06, (p) => Math.sin(Math.PI * p));
{ const s0 = Math.floor((T_SIT + 0.6) * SR), n = Math.floor(3.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_HUG - 0.4, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
typing(T_H2, 24, 30); typing(T_H3, 23, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
sweep(T_TAG, 0.8, 0.05, 0.3, 0.1, 0.4); creak(T_TAG + 0.9, 0.012, 0.3); creak(T_TAG + 1.7, 0.008, 0.3);
click(T_TAP, 0.06, 0.2);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.2, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
