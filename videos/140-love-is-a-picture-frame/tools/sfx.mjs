// ---- "love is a picture frame": quiet room tone; hammer knocks on the nail (top steady 4, bottom 2 + thumb hit "thunk" + yelp-less wince sting); frame swing creak; bottom: frame falls, glass shatters, low drone; her steps leaving; top: warm chord + heart bells; typing; FOLLOW: flip whoosh + tap + bells ----
const HITS = [1.2, 1.7, 2.2, 2.7], T_LETGO = 3.2, T_GLOW = 6.4, T_HEART = 7.8, BHITS = [1.2, 1.7], T_OUCH = 2.2, T_CRASH = 2.9, T_KNEEL = 4.6, T_WALK = 9.2, T_GONE = 11.0, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.08 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const knock = (t, g, pan) => { tone(t, 900, 0.08, g, pan, 0.001, 50); noise(t, 0.03, g * 0.8, pan, 0.6, (p) => Math.exp(-p * 8)); tone(t, 180, 0.1, g * 0.6, pan, 0.001, 30); };
for (const h of HITS) knock(h, 0.04, -0.15);
for (const h of BHITS) knock(h, 0.03, 0.15);
tone(T_OUCH, 140, 0.2, 0.05, 0.15, 0.001, 20); tone(T_OUCH + 0.05, 1200, 0.4, 0.015, 0.15, 0.01, 6);
noise(T_LETGO + 0.1, 0.5, 0.012, -0.1, 0.3, (p) => Math.sin(Math.PI * p));
sweep(T_CRASH - 0.5, 0.5, 0.03, 0.2, 0.05, 0.25);
for (let k = 0; k < 16; k++) noise(T_CRASH + k * 0.02 + 0.01 * rnd(), 0.05, 0.06 * (1 - k / 16), (k % 2 ? 0.3 : 0.1), 0.95, (p) => 1 - p);
tone(T_CRASH, 90, 0.3, 0.05, 0.2, 0.001, 14);
for (let k = 0; k < 6; k++) tone(T_CRASH + 0.2 + k * 0.09, 3800 + 400 * rnd(), 0.1, 0.008, 0.3, 0.001, 30);
{ const s0 = Math.floor((T_CRASH + 0.5) * SR), n = Math.floor(5.0 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.5) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
for (let k = 0; k < 4; k++) noise(T_KNEEL + 1.0 + k * 0.3, 0.04, 0.02, 0.1, 0.9, (p) => 1 - p);
for (let t = T_WALK + 0.2; t < T_GONE; t += 0.42) step(t, 0.02, 0.5);
for (let t = 3.0; t < 9; t += 0.6) click(t, 0.005, 0.45);
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_LETGO + 0.4, T_CTA + 0.5, [53, 57, 60, 65], 0.009);
[[0, 72], [0.25, 76]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.015, 0, 1.4));
[[0, 74], [0.08, 79], [0.16, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.022, 0, 1.2));
typing(T_H2, 26, 30); typing(T_H3, 20, 30);
sweep(T_CTA - 0.1, 1.1, 0.06, 0, 0.04, 0.4);
sweep(T_TAG - 0.2, 0.4, 0.03, 0, 0.1, 0.5);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
chord(T_TAP, DUR, [60, 64, 67, 72], 0.011);
