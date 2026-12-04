// ---- "the lunch bag": morning kitchen (soft room tone, birds outside, fridge hum); his steps in/out each day; paper bag rustle on hand-over; day cuts (thump); DAY 1 warm chime on his smile; heart cracks (glass ticks), shatter; DAY 365 empty hum, note paper rustle; typing; FOLLOW: paper flip + tap + bells ----
const C = [0, 5.5, 11.0, 16.5];
const T_IN0 = 0.3, T_AR0 = 2.0, T_GIVE = 2.5, T_SMILE = 2.9, T_OUT0 = 3.9;
const T_IN1 = 5.8, T_AR1 = 7.3, T_TAKE1 = 7.7, T_OUT1 = 8.3, T_C1 = 8.0;
const T_IN2 = 11.3, T_PASS = 15.0, T_C2 = 13.2, T_C3 = 14.7, T_SHAT = 15.8;
const T_IN3 = 16.8, T_AR3 = 18.4, T_PICK = 19.9, T_READ = 20.6, T_LOOK = 22.2;
const T_L2 = 23.6, T_L3 = 24.6, T_CTA = 25.4, T_SIG = 25.8, T_TAP = 27.0;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.08 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.4; t < C[3]; t += 1.3 + 0.8 * Math.abs(rnd())) { const f = 2800 + 900 * Math.abs(rnd()); tone(t, f, 0.08, 0.006, 0.6, 0.004, 30); tone(t + 0.1, f * 1.15, 0.07, 0.005, 0.6, 0.004, 30); }
{ const s0 = 0, n = Math.floor(DUR * SR); for (let i = 0; i < n; i++) { const tt = i / SR; add(i, Math.sin(2 * Math.PI * 60 * tt) * 0.004 * (1 - smooth(tt, DUR - 0.8, DUR)), 0.3); } }
const walk = (a, b, gap = 0.45, g = 0.02) => { for (let t = a; t < b; t += gap) step(t, g, 0); };
walk(T_IN0 + 0.1, T_AR0); walk(T_OUT0 + 0.1, C[1] - 0.2);
walk(T_IN1 + 0.1, T_AR1); walk(T_OUT1 + 0.1, C[2] - 0.4);
walk(T_IN2 + 0.1, T_PASS, 0.42);
walk(T_IN3 + 0.1, T_AR3, 0.5, 0.024);
const rustle = (t, g) => { for (let k = 0; k < 5; k++) noise(t + k * 0.04, 0.05, g, 0, 0.6, (p) => Math.sin(Math.PI * p)); };
rustle(T_GIVE, 0.03); rustle(T_TAKE1, 0.025);
[[0, 76], [0.1, 81]].forEach(([d, m]) => bell(T_SMILE + d, m, 0.02, 0, 1.2));
for (const c of [C[1], C[2], C[3]]) { tone(c, 70, 0.4, 0.05, 0, 0.002, 10); noise(c, 0.15, 0.03, 0, 0.1, (p) => Math.exp(-p * 6)); }
const crack = (t) => { for (let k = 0; k < 4; k++) noise(t + k * 0.025, 0.02, 0.05, 0.1, 0.95, (p) => 1 - p); tone(t, 90, 0.3, 0.03, 0, 0.002, 12); };
crack(T_C1); crack(T_C2); crack(T_C3);
for (let k = 0; k < 10; k++) noise(T_SHAT + k * 0.03, 0.04, 0.05, (k % 2 ? 0.3 : -0.3), 0.95, (p) => 1 - p);
tone(T_SHAT, 60, 1.2, 0.05, 0, 0.002, 3);
{ const s0 = Math.floor(C[3] * SR), n = Math.floor((T_CTA - C[3]) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
rustle(T_PICK, 0.03);
[[0, 64], [0.3, 67], [0.6, 71]].forEach(([d, m]) => bell(T_READ + d, m, 0.016, 0, 1.6));
typing(T_L2, 15, 26); typing(T_L3, 16, 26);
sweep(T_CTA - 0.1, 1.0, 0.05, 0, 0.04, 0.4);
rustle(T_SIG - 0.3, 0.035);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
