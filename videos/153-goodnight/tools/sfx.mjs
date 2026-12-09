// ---- "goodnight": quiet night (room tone, far crickets, clock tick); keyboard taps while typing; send swoosh + delivered pop; his phone buzz; DAY 1 warm reply chime + heart bells; DAY 30 flat "k" blip, crack; DAY 90 phone set face down (thud), crack, crack, shatter; DAY 365 low drone, send into silence; typing; FOLLOW: pop + tap + bells ----
const C = [0, 5.5, 11.0, 16.5];
const S1 = 0.8, R1 = 3.1, T_HAPPY = 4.6, S2 = 6.2, R2 = 8.9, T_C1 = 10.5, S3 = 11.6, T_DOWN3 = 13.3, T_SEEN = 13.8, T_C2 = 14.0, T_C3 = 15.0, T_SHAT = 15.8, S4 = 17.6, T_DELIV = 19.4, T_DROP = 21.8, T_L2 = 23.0, T_L3 = 24.1, T_CTA = 25.2, T_SIG = 25.7, T_TAP = 26.9;
const TYPE = 0.7, POP = 0.25, FLY = 0.8;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.06 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 23; t += 1.0) tone(t, 2400, 0.02, 0.0035, 0, 0.001, 80);
for (let t = 0.3; t < 16; t += 0.7) tone(t, 4300, 0.025, 0.002, 0.7, 0.001, 90);
const keys = (t0, pan) => { for (let k = 0; k < 7; k++) click(t0 - TYPE + k * 0.09, 0.012, pan); };
const send = (t, pan, warm) => { tone(t, warm ? 880 : 660, 0.12, 0.014, pan, 0.002, 20); sweep(t + POP + 0.35, FLY, 0.025, pan * -1, 0.2, 0.5); };
const land = (t, pan) => { tone(t, 140, 0.3, 0.012, pan, 0.01, 5); tone(t, 1320, 0.1, 0.012, pan, 0.002, 25); };
[[S1, 1], [S2, 1], [S3, 1], [S4, 1]].forEach(([t]) => { keys(t, -0.3); send(t, -0.3, 1); });
[S1, S2, S3].forEach((t) => land(t + POP + 0.4 + FLY, 0.4));
keys(R1, 0.3); send(R1, 0.3, 1); land(R1 + POP + 0.4 + FLY, -0.3);
[[0, 72], [0.1, 76], [0.2, 79]].forEach(([d, m]) => bell(T_HAPPY + d, m, 0.02, -0.2, 1.6));
keys(R2, 0.3); tone(R2, 330, 0.12, 0.014, 0.3, 0.002, 20); sweep(R2 + POP + 0.35, FLY, 0.02, -0.3, 0.2, 0.5); tone(R2 + POP + 0.4 + FLY, 440, 0.1, 0.01, -0.3, 0.002, 30);
const crack = (t) => { noise(t, 0.08, 0.06, -0.2, 0.8, (p) => Math.exp(-p * 6)); tone(t, 180, 0.3, 0.02, -0.2, 0.002, 12); };
[T_C1, T_C2, T_C3].forEach(crack);
thump(T_DOWN3, 0.04, 120, 0.4); wood(T_DOWN3 + 0.01, 0.02, 0.4);
tone(T_SEEN, 520, 0.2, 0.01, -0.2, 0.003, 15);
noise(T_SHAT, 0.5, 0.06, -0.2, 0.9, (p) => Math.exp(-p * 5)); for (let k = 0; k < 6; k++) tone(T_SHAT + 0.05 + k * 0.07, 2000 + k * 300, 0.15, 0.01, -0.2, 0.001, 30);
{ const s0 = Math.floor(C[3] * SR), n = Math.floor((T_L2 - C[3]) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.028 * e, 0); } }
tone(T_DELIV, 520, 0.2, 0.008, -0.2, 0.003, 15);
typing(T_L2, 26, 26); typing(T_L3, 29, 26);
sweep(T_CTA - 0.1, 0.9, 0.035, 0, 0.04, 0.4);
tone(T_SIG, 880, 0.15, 0.016, 0, 0.002, 20);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
