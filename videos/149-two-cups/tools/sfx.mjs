// ---- "two cups": morning kitchen (room tone, clock tick, a few birds early on); each pour = liquid trickle; DAY 1 clink chime + warm chord; DAY 30 her steps leaving, heart crack; DAY 90 pour down the sink (splash), crack, crack, shatter; DAY 365 silence + low drone, one mug set down; typing; FOLLOW: ceramic tap + bells ----
const C = [0, 5.5, 11.0, 16.5];
const P0 = 0.4, T_CLINK = 2.7, T_SMILE = 2.9, P1 = 5.8, T_C1 = 7.9, T_LEAVE1 = 8.1, P2 = 11.3, T_C2 = 13.0, T_LEAVE2 = 13.1, T_POUR = 14.5, T_C3 = 14.9, T_SHAT = 15.8, P3 = 16.9, T_SET = 18.6, T_LOOK = 20.2, T_L2 = 23.0, T_L3 = 24.1, T_CTA = 25.2, T_SIG = 25.7, T_TAP = 26.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.06 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 23; t += 1.0) tone(t, 2400, 0.02, 0.004, -0.3, 0.001, 80);
[[0.6, 2600], [0.75, 3100], [1.9, 2800], [6.2, 2500]].forEach(([t, f]) => { tone(t, f, 0.08, 0.006, 0.5, 0.005, 30); tone(t + 0.1, f * 1.2, 0.06, 0.005, 0.5, 0.005, 30); });
const trickle = (t, d, g, pan) => { for (let k = 0; k < d * 40; k++) tone(t + k / 40, 500 + 400 * rnd() + 300 * (k / (d * 40)), 0.03, g, pan, 0.001, 90); noise(t, d, g * 0.5, pan, 0.3, (p) => Math.sin(Math.PI * p)); };
[[P0, 0], [P0 + 0.8, 0], [P1, 0], [P1 + 0.8, 0], [P2, 0], [P2 + 0.8, 0], [P3, 0], [P3 + 0.8, 0]].forEach(([p]) => trickle(p + 0.15, 0.55, 0.008, 0));
tone(T_CLINK, 2700, 0.4, 0.02, 0, 0.001, 12); tone(T_CLINK, 3400, 0.3, 0.012, 0, 0.001, 14);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_SMILE + d, m, 0.016, 0, 2.0));
const crack = (t) => { noise(t, 0.08, 0.06, 0, 0.8, (p) => Math.exp(-p * 6)); tone(t, 180, 0.2, 0.03, 0, 0.001, 20); };
for (let t = T_LEAVE1 + 0.1; t < T_LEAVE1 + 1.8; t += 0.42) step(t, 0.014, 0.5);
for (let t = T_LEAVE2 + 0.1; t < T_LEAVE2 + 1.8; t += 0.42) step(t, 0.014, 0.5);
crack(T_C1); crack(T_C2); crack(T_C3);
noise(T_POUR + 0.2, 1.0, 0.03, -0.3, 0.45, (p) => Math.sin(Math.PI * p));
noise(T_SHAT, 0.5, 0.08, 0, 0.9, (p) => Math.exp(-p * 5)); for (let k = 0; k < 8; k++) tone(T_SHAT + 0.05 * k, 3000 + 1500 * rnd(), 0.15, 0.01, rnd() * 0.6, 0.001, 30);
{ const s0 = Math.floor(C[3] * SR), n = Math.floor((T_CTA - C[3]) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 1.0) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
tone(T_SET, 900, 0.1, 0.02, 0.1, 0.001, 50); noise(T_SET, 0.03, 0.02, 0.1, 0.5, (p) => 1 - p);
typing(T_L2, 24, 26); typing(T_L3, 27, 26);
sweep(T_CTA - 0.1, 0.9, 0.04, 0, 0.04, 0.4);
tone(T_SIG, 1200, 0.15, 0.015, 0, 0.002, 20);
tone(T_TAP, 2600, 0.3, 0.02, 0.1, 0.001, 14); click(T_TAP, 0.05, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
