// ---- "love is a sandcastle": night beach, soft surf swells; patting sand (both / her alone); wave builds + roar, crash at their legs (top) / rolls past her and washes the castle (bottom); phone taps; top: warm chord + heart bells; low drone after the castle is gone; typing; FOLLOW: flag whoosh + sand thud, tap + bells ----
const T_PAT = 0.3, T_STAND = 4.5, T_ARMS = 5.4, T_HIT = 6.0, T_LEAN = 8.2, T_HEART = 8.6, T_BHIT = 5.9, T_WASH = 6.3, T_BKNEEL = 8.5, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
// surf bed: slow swells of filtered noise
{ let lp = 0, lp2 = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() - lp) * 0.02; lp2 += (lp - lp2) * 0.2; const sw = 0.5 + 0.5 * Math.sin(t * 1.3); add(i, lp2 * (0.18 + 0.22 * sw) * Math.min(1, t / 0.6) * (1 - smooth(t, DUR - 0.8, DUR)), Math.sin(t * 0.4) * 0.3); } }
// patting
for (let t = T_PAT + 0.2; t < T_STAND; t += 0.6) { thump(t, 0.03, 120, -0.2); noise(t, 0.05, 0.03, -0.2, 0.3, (p) => Math.exp(-p * 6)); thump(t + 0.3, 0.025, 130, 0.3); noise(t + 0.3, 0.05, 0.025, 0.3, 0.3, (p) => Math.exp(-p * 6)); }
// big wave: rising roar, crash
noise(4.4, 1.7, 0.12, 0.4, 0.05, (p) => p * p);
noise(T_HIT - 0.05, 1.2, 0.16, 0.3, 0.25, (p) => Math.exp(-p * 3)); thump(T_HIT, 0.1, 55, 0.3);
noise(T_WASH, 1.6, 0.1, 0.1, 0.15, (p) => Math.exp(-p * 2));
sweep(T_WASH + 0.2, 0.9, 0.05, 0, 0.05, 0.3);
for (let t = 0.4; t < 12; t += 0.55) click(t, 0.005, -0.5);
{ const s0 = Math.floor((T_BKNEEL - 0.4) * SR), n = Math.floor(3.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_LEAN - 0.4, T_CTA + 0.5, [53, 57, 60, 65], 0.01);
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
typing(T_H2, 17, 30); typing(T_H3, 24, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
sweep(T_TAG, 0.7, 0.05, 0, 0.1, 0.4); thump(T_TAG + 0.7, 0.07, 90, 0); noise(T_TAG + 0.7, 0.12, 0.04, 0, 0.3, (p) => Math.exp(-p * 5));
click(T_TAP, 0.06, 0.2);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.2, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
