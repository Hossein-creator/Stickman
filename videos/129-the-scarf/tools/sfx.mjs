// ---- "the scarf": cold winter wind + soft city hush; slow sad bells thinning per chapter; snow steps (crunch) as she arrives; fabric swish when she wraps the scarf; his phone taps; DAY 90 scarf pulled off + soft drop in the snow; heart cracks / shatter; her steps away; wind rises, he shivers; crunch as he kneels; low drone; typing; FOLLOW: label pop, tap, warm chime ----
const C = [0, 5.0, 10.0, 15.0], ARR = 2.0, WRAP = 0.9, T_SMILE = 3.1, T_OFF = 12.6, T_DROP = 13.2, T_STOPX = 16.6, T_STOP = 17.4, T_TURN = 17.9, T_GONE = 19.6, T_LOOKUP = 19.4, T_PICK = 21.2, T_HOLD = 21.9, T_L2 = 23.6, T_L3 = 24.6, T_CTA = 25.8, T_LAB = 26.2, T_TAP = 27.3;
{ let lp = 0, lp2 = 0; for (let i = 0; i < N; i++) { const t = i / SR; const r = rnd(); lp += (r - lp) * 0.006; lp2 += (r - lp2) * 0.03; const gust = 0.5 + 0.5 * Math.sin(t * 0.7) * Math.sin(t * 0.31) + 0.5 * smooth(t, T_GONE - 0.5, T_GONE + 1) * (1 - smooth(t, T_TAP, T_TAP + 1)); add(i, (lp * 0.14 + lp2 * 0.02 * gust) * Math.min(1, t / 0.6) * (1 - smooth(t, DUR - 0.8, DUR)), Math.sin(t * 0.3) * 0.3); } }
const MEL = [64, 67, 69, 67, 64, 62, 60, 62, 64, 60, 59, 57];
for (let t = 0.3, i = 0; t < T_CTA; i++) { const ch = t < C[1] ? 0 : t < C[2] ? 1 : t < C[3] ? 2 : 3; if (!(t > T_STOP && t < T_GONE)) { bell(t, MEL[i % MEL.length] - 12, 0.014 - 0.002 * ch, 0, 1.0); if (i % 2 === 0) bell(t, MEL[i % MEL.length] - 24, 0.01, 0, 0.8); } t += 0.8 + 0.2 * ch; }
[C[1], C[2], C[3]].forEach((c) => { sweep(c - 0.25, 0.4, 0.06, 0, 0.05, 0.5); thump(c, 0.07, 48, 0); });
const crunch = (t, g, pan) => { noise(t, 0.09, g, pan, 0.55, (p) => (p < 0.2 ? p / 0.2 : 1) * Math.exp(-p * 4) * (0.6 + 0.4 * Math.sin(p * 90))); };
for (const [a, b, pan] of [[0.3, ARR, -0.4], [C[1] + 0.3, C[1] + ARR, -0.4], [C[2] + 0.3, C[2] + ARR, -0.4], [C[3] + 0.3, T_STOPX, -0.5], [T_TURN, T_GONE + 1, -0.6]]) for (let t = a + 0.1; t < b; t += 0.38) crunch(t, 0.03 * (t > T_TURN ? Math.max(0.2, 1 - (t - T_TURN) / 2.5) : 1), pan);
[0, 1, 2].forEach((ch) => { const a = C[ch] + ARR; sweep(a, 0.6, 0.035, 0, 0.08, 0.35); sweep(a + 0.4, 0.5, 0.025, 0.1, 0.08, 0.3); });
for (let t = C[1]; t < T_LOOKUP; t += 0.45) if (!(t > C[2] - 0.2 && t < C[2] + 0.2) && !(t > C[3] - 0.2 && t < C[3] + 0.2)) click(t, 0.006, 0.3);
sweep(T_OFF, 0.4, 0.04, 0.2, 0.1, 0.4); noise(T_DROP + 0.35, 0.2, 0.04, 0.2, 0.15, (p) => Math.exp(-p * 6));
const crack = (t) => { noise(t, 0.08, 0.06, -0.2, 0.85, (p) => Math.exp(-p * 9)); tone(t, 1900, 0.15, 0.015, -0.2, 0.001, 30); };
[C[1] + ARR + WRAP, T_OFF, C[3] + 0.3].forEach(crack);
crack(T_STOP); noise(T_STOP + 0.05, 0.5, 0.05, -0.2, 0.7, (p) => Math.exp(-p * 5));
crunch(T_PICK - 0.1, 0.05, 0.2); crunch(T_PICK + 0.1, 0.04, 0.2);
{ const s0 = Math.floor((T_HOLD) * SR), n = Math.floor(3.0 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_L2, 15, 26); typing(T_L3, 17, 26);
sweep(T_LAB, 0.5, 0.04, 0.2, 0.1, 0.4); thump(T_LAB + 0.4, 0.04, 140, 0.2);
click(T_TAP, 0.06, 0.2);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.022, 0.1, 1.4));
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_TAP, DUR, [57, 60, 64, 69], 0.01);
