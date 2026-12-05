// ---- "love is a table for two": quiet room tone, clock tick; plates clink down, match strike + flame; top: glasses clink, warm chord + heart bells; bottom: lonely clink, candle blown out, her chair scrape + steps, low drone; typing; FOLLOW: dish cover drop (metal ding), lift, tap + bells ----
const T_PLACE = 1.9, T_LIGHT = 2.5, T_SIT = 3.2, T_CHEERS = 5.3, T_HEART = 7.8, T_BLOW = 8.0, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_LIFT = 14.1, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.08 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < DUR - 1; t += 1.0) click(t, 0.005, -0.5);
const dish = (t, g, pan) => { tone(t, 1900, 0.25, g, pan, 0.001, 18); tone(t, 2650, 0.2, g * 0.6, pan, 0.001, 22); };
dish(T_PLACE, 0.02, -0.2); dish(T_PLACE + 0.08, 0.016, 0.2);
noise(T_LIGHT - 0.1, 0.18, 0.05, 0, 0.8, (p) => Math.exp(-p * 4)); noise(T_LIGHT + 0.05, 0.4, 0.03, 0, 0.25, (p) => Math.sin(Math.PI * p));
noise(T_SIT + 0.5, 0.25, 0.02, 0, 0.3, (p) => Math.sin(Math.PI * p));
[[0, 3300], [0.01, 4100]].forEach(([d, f]) => tone(T_CHEERS + d, f, 0.8, 0.025, 0, 0.001, 5));
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_LIGHT + 0.5, T_CTA + 0.5, [53, 57, 60, 65], 0.009);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
noise(T_BLOW, 0.5, 0.05, 0.2, 0.15, (p) => Math.sin(Math.PI * p));
noise(T_UP + 0.1, 0.35, 0.03, 0.4, 0.5, (p) => Math.sin(Math.PI * p));
for (let t = T_WALK + 0.2; t < T_GONE; t += 0.42) step(t, 0.02, 0.5);
{ const s0 = Math.floor(T_BLOW * SR), n = Math.floor(4.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.5) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
for (let t = T_SIT + 0.6; t < T_UP; t += 0.6) click(t, 0.005, 0.45);
typing(T_H2, 18, 30); typing(T_H3, 27, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
tone(T_TAG + 0.5, 1500, 0.6, 0.03, 0.1, 0.001, 6); tone(T_TAG + 0.5, 2240, 0.5, 0.018, 0.1, 0.001, 7);
noise(T_LIFT, 0.3, 0.02, 0.1, 0.5, (p) => Math.sin(Math.PI * p));
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
