// ---- "love is a photo": quiet room tone; button click, self-timer beeps speeding up, shutter + flash whine; running steps; top: warm chord + heart bells; bottom: her steps leaving, low drone; typing; FOLLOW: flip-screen pop, shutter + bells ----
const T_PRESS = 0.5, T_RUN = 0.7, T_THERE = 1.7, T1 = 2.4, T2 = 4.2, T3 = 6.0, T_HEART = 7.8, T_WALK = 4.6, T_GONE = 6.4, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.6, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.09 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
click(T_PRESS, 0.06, -0.4);
const shutter = (t, g) => { click(t, g, -0.3); noise(t + 0.02, 0.05, g * 0.6, -0.3, 0.7, (p) => Math.exp(-p * 6)); click(t + 0.07, g * 0.7, -0.3); tone(t, 3200, 0.35, g * 0.12, -0.3, 0.01, 8); };
for (const s of [T1, T2, T3]) { const s0 = s === T1 ? T_PRESS + 0.2 : s - 1.4; for (let u = s0; u < s - 0.05; u += Math.max(0.12, 0.4 * (s - u) / (s - s0))) tone(u, 2000, 0.06, 0.012, -0.4, 0.002, 60); shutter(s, 0.07); }
for (let t = T_RUN + 0.1; t < T_THERE; t += 0.22) step(t, 0.025, 0);
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T3 + 0.3, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
for (let t = T_WALK + 0.2; t < T_GONE; t += 0.42) step(t, 0.02, 0.5);
{ const s0 = Math.floor((T3 + 0.3) * SR), n = Math.floor(4.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.5) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
for (let t = 1.8; t < T_WALK; t += 0.6) click(t, 0.005, 0.45);
typing(T_H2, 25, 30); typing(T_H3, 28, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
for (let t = T_CTA + 0.1; t < T_CTA + 1.0; t += 0.25) step(t, 0.02, -0.2);
tone(T_TAG + 0.1, 880, 0.2, 0.02, -0.3, 0.003, 12); tone(T_TAG + 0.2, 1320, 0.25, 0.018, -0.3, 0.003, 12);
shutter(T_TAP + 0.05, 0.08);
[[0.15, 84], [0.22, 88], [0.29, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
