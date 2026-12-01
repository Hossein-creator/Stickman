// ---- "the last slice": quiet kitchen room tone + fridge hum; slow sad piano thinning per chapter; cardboard slides, little bite crunches, her phone taps; heart cracks / shatter; DAY 365 his steps in, box set down, steps away, cardboard lid opens on nothing, low drop; typing; FOLLOW: pop + tap + bells ----
const C = [0, 5.0, 10.0, 15.0], T_GIVE = 1.2, T_TAKE = 2.2, T_SMILE = 2.6, T_EAT = 3.3, T_GIVE1 = 5.6, T_TAKE1 = 6.5, T_EAT1 = 6.9, T_C1 = 7.4, T_B = 10.5, T_A = 12.0, T_C2 = 12.8;
const T_HIN = 15.3, T_SET = 16.6, T_C3 = 17.6, T_LEAVE = 18.4, T_HGONE = 20.8, T_OPEN = 21.4, T_LOOK = 22.3, T_L2 = 23.6, T_L3 = 24.6, T_CTA = 25.8, T_SIG = 26.2, T_TAP = 27.4;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.01; add(i, (lp * 0.08 + 0.004 * Math.sin(2 * Math.PI * 58 * t)) * Math.min(1, t / 0.6) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const MEL = [64, 67, 69, 67, 64, 62, 60, 62, 64, 60, 59, 57];
for (let t = 0.3, i = 0; t < T_CTA; i++) { const ch = t < C[1] ? 0 : t < C[2] ? 1 : t < C[3] ? 2 : 3; if (!(t > T_OPEN - 0.2 && t < T_LOOK + 1.0)) { bell(t, MEL[i % MEL.length] - 12, 0.014 - 0.002 * ch, 0, 1.0); if (i % 2 === 0) bell(t, MEL[i % MEL.length] - 24, 0.01, 0, 0.8); } t += 0.8 + 0.2 * ch; }
[C[1], C[2], C[3]].forEach((c) => { sweep(c - 0.25, 0.4, 0.06, 0, 0.05, 0.5); thump(c, 0.07, 48, 0); });
const card = (t, d, g, pan) => noise(t, d, g, pan, 0.45, (p) => Math.sin(Math.PI * p));
const bites = (t0, pan) => { for (let k = 0; k < 3; k++) { noise(t0 + 0.55 + k * 0.3, 0.06, 0.03, pan, 0.8, (p) => Math.exp(-p * 6)); } };
card(T_GIVE + 0.2, 0.5, 0.02, -0.1); bites(T_EAT, 0.3);
card(T_GIVE1 + 0.2, 0.5, 0.02, -0.1); bites(T_EAT1, 0.3);
bites(T_B, 0.3); card(T_A + 0.2, 0.5, 0.03, 0.2); bites(T_A + 0.9, 0.3);
for (let t = C[1]; t < T_LOOK; t += 0.45) if (!(t > C[2] - 0.2 && t < C[2] + 0.2) && !(t > C[3] - 0.2 && t < C[3] + 0.2)) click(t, 0.005, 0.3);
const crack = (t) => { noise(t, 0.08, 0.06, -0.3, 0.85, (p) => Math.exp(-p * 9)); tone(t, 1900, 0.15, 0.015, -0.3, 0.001, 30); };
[T_C1, T_C2, T_C3].forEach(crack);
crack(T_LEAVE); noise(T_LEAVE + 0.05, 0.5, 0.05, -0.3, 0.7, (p) => Math.exp(-p * 5));
for (let t = T_HIN + 0.1; t < T_SET - 0.4; t += 0.38) step(t, 0.016, -0.4);
thump(T_SET, 0.06, 90, 0); card(T_SET, 0.2, 0.03, 0);
for (let t = T_LEAVE + 0.1; t < T_HGONE; t += 0.38) step(t, 0.016 * (1 - (t - T_LEAVE) / 2.6) + 0.004, -0.6);
card(T_OPEN, 0.45, 0.03, 0.1); tone(T_OPEN + 0.4, 180, 0.3, 0.02, 0.1, 0.002, 12);
{ const s0 = Math.floor((T_OPEN + 0.5) * SR), n = Math.floor(3.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_L2, 14, 26); typing(T_L3, 21, 26);
tone(T_SIG, 900, 0.1, 0.02, 0, 0.002, 30); tone(T_SIG + 0.08, 1350, 0.1, 0.02, 0, 0.002, 30);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.022, 0.1, 1.4));
const chord = (t0, t1, ms, g) => { const s0 = Math.floor(t0 * SR), n = Math.floor((t1 - t0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (t1 - t0 - tt) / 1.2); let v = 0; for (const m of ms) v += Math.sin(2 * Math.PI * hz(m) * (t0 + tt)) + 0.25 * Math.sin(4 * Math.PI * hz(m) * (t0 + tt)); add(s0 + i, v * g * e, 0); } };
chord(T_TAP, DUR, [57, 60, 64, 69], 0.01);
