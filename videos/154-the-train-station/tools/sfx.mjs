// ---- "the train station": station hall ambience, steps, a far announcement chime; doors closing hiss + thunk, train departure rumble + horn; her suitcase drops; low drone alone; cut whoosh; 5 years later: train arriving (brakes squeal), doors open hiss, steps, a warm chord as she passes; typing; FOLLOW: board flaps + station chime + bells ----
const T_IN = 0.3, T_ARR = 2.0, T_LET = 2.6, T_DOOR = 3.6, T_SAY = 4.5, T_CLOSE = 6.2, T_DEP = 6.8, T_DROP = 7.4, T_TEAR = 8.1, T_CUT = 9.6, P2 = 10.6, T_STOP = 12.0, T_OPEN = 12.3, T_OUT = 12.6, T_PASS = 14.0, T_GO = 14.7, T_L2 = 15.9, T_L3 = 16.9, T_CTA = 17.6, T_SIG = 18.2, T_TAP = 19.3;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.006; add(i, lp * 0.07 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)) * (t > T_CUT && t < P2 ? 0.2 : 1), 0); } }
[[0.6, 659], [0.9, 523]].forEach(([t, f]) => tone(t, f, 0.6, 0.01, 0.2, 0.01, 4));
for (let t = T_IN + 0.2; t < T_ARR; t += 0.42) { step(t, 0.014, -0.2); step(t + 0.2, 0.012, -0.25); }
for (let t = T_LET + 0.2; t < T_DOOR; t += 0.42) step(t, 0.016, 0.2);
wood(T_DOOR + 0.2, 0.02, 0.2);
tone(T_SAY - 0.1, 220, 0.9, 0.014, 0.1, 0.02, 3);
noise(T_CLOSE, 0.5, 0.03, 0.3, 0.6, (p) => Math.sin(Math.PI * p)); thump(T_CLOSE + 0.5, 0.05, 90, 0.3);
{ const s0 = Math.floor(T_DEP * SR), n = Math.floor(3.2 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.5) * Math.min(1, (3.2 - tt) / 1.4); add(s0 + i, (rnd() - 0.5) * 0.05 * e * (0.6 + 0.4 * Math.sin(tt * (8 + tt * 8))), 0.4 * Math.min(1, tt / 2)); } }
tone(T_DEP + 0.3, 330, 0.7, 0.016, 0.4, 0.02, 2); tone(T_DEP + 0.3, 415, 0.7, 0.012, 0.4, 0.02, 2);
thump(T_DROP + 0.3, 0.05, 100, -0.2); wood(T_DROP + 0.31, 0.02, -0.2);
{ const s0 = Math.floor((T_DEP + 1.5) * SR), n = Math.floor((T_CUT - T_DEP - 1.5) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 0.6); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
sweep(T_CUT - 0.1, 0.6, 0.03, 0, 0.1, 0.5);
{ const s0 = Math.floor(P2 * SR), n = Math.floor((T_STOP - P2 + 0.3) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.3) * Math.min(1, (n / SR - tt) / 0.4); add(s0 + i, (rnd() - 0.5) * 0.05 * e, 0.4 * (1 - tt / 1.7)); } }
for (let k = 0; k < 3; k++) tone(T_STOP - 0.6 + k * 0.05, 2600 + k * 120, 0.6, 0.004, 0.2, 0.05, 3);
noise(T_OPEN, 0.45, 0.03, 0.2, 0.6, (p) => Math.sin(Math.PI * p));
for (let t = T_OUT + 0.1; t < T_GO + 2; t += 0.4) { if (t > T_PASS && t < T_GO) continue; step(t, 0.014, -0.1); step(t + 0.18, 0.013, -0.15); }
[[0, 60], [0.06, 64], [0.12, 67], [0.18, 72]].forEach(([d, m]) => bell(T_OUT + 0.6 + d, m, 0.016, 0, 2.0));
tone(T_PASS + 0.2, 196, 1.2, 0.014, -0.2, 0.05, 2);
typing(T_L2, 31, 30); typing(T_L3, 21, 26);
sweep(T_CTA - 0.1, 0.8, 0.035, 0, 0.04, 0.4);
const flapS = (t) => { for (let k = 0; k < 6; k++) click(t + k * 0.03, 0.02, 0); };
flapS(T_SIG); [[0, 659], [0.35, 523]].forEach(([d, f]) => tone(T_SIG + 0.2 + d, f, 0.5, 0.012, 0, 0.01, 4));
flapS(T_TAP); click(T_TAP, 0.05, 0);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
