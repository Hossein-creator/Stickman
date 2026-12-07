// ---- "the porch light": night outside (crickets, soft wind, faint lamp buzz while the light is on); his steps on the path; DAY 1 warm chime on the hug; door open/close; DAY 30 phone tap sounds as he passes; DAY 90 switch CLICK, buzz stops, heart cracks + shatter; DAY 365 silence + low drone; typing; FOLLOW: switch click, light buzz back, bells ----
const C = [0, 5.5, 11.0, 16.5];
const T_IN0 = 0.3, T_AR0 = 2.0, T_HUG = 2.3, T_SMILE = 2.8, T_OUT0 = 3.9;
const T_IN1 = 5.8, T_C1 = 7.9, T_PASS1 = 8.9;
const T_IN2 = 11.3, T_AR2 = 13.0, T_OFF = 13.5, T_C2 = 13.6, T_C3 = 14.6, T_SHAT = 15.6, T_IN2B = 13.9;
const T_IN3 = 16.8, T_AR3 = 18.6, T_LOOK = 21.0;
const T_L2 = 23.0, T_L3 = 24.1, T_CTA = 25.2, T_SIG = 25.7, T_TAP = 26.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.3; t < DUR - 1; t += 0.5 + 0.3 * Math.abs(rnd())) { if (t > C[3] && t < T_TAP) continue; for (let k = 0; k < 3; k++) tone(t + k * 0.045, 4200, 0.03, 0.004, 0.6, 0.002, 60); }
const litAt = (t) => (t < C[2] ? 1 : t < T_OFF ? 1 : t < C[3] ? 0 : t > T_TAP ? 1 : 0);
{ const n = Math.floor(DUR * SR); for (let i = 0; i < n; i += 1) { const tt = i / SR; if (litAt(tt)) add(i, Math.sin(2 * Math.PI * 100 * tt) * 0.0025 * (1 - smooth(tt, DUR - 0.8, DUR)), -0.4); } }
const walk = (a, b, gap = 0.45, g = 0.02) => { for (let t = a; t < b; t += gap) step(t, g, 0.2); };
walk(T_IN0 + 0.1, T_AR0); walk(T_OUT0 + 0.2, C[1] - 0.3); walk(T_IN1 + 0.1, T_PASS1, 0.42); walk(T_IN2 + 0.1, T_AR2, 0.5); walk(T_IN2B, T_IN2B + 0.9); walk(T_IN3 + 0.1, T_AR3, 0.5, 0.024);
const door = (t) => { noise(t, 0.2, 0.025, -0.3, 0.2, (p) => Math.sin(Math.PI * p)); tone(t + 0.25, 110, 0.15, 0.04, -0.3, 0.002, 20); };
door(C[1] - 0.4); door(T_PASS1 - 0.1); door(T_IN2B + 0.8);
[[0, 76], [0.1, 81], [0.2, 84]].forEach(([d, m]) => bell(T_HUG + 0.3 + d, m, 0.02, 0, 1.4));
for (let t = T_IN1 + 0.5; t < T_PASS1; t += 0.6) click(t, 0.012, 0.3);
const sw = (t) => { click(t, 0.07, -0.2); tone(t, 1400, 0.03, 0.02, -0.2, 0.001, 120); };
sw(T_OFF);
for (const c of [C[1], C[2], C[3]]) { tone(c, 70, 0.4, 0.05, 0, 0.002, 10); noise(c, 0.15, 0.03, 0, 0.1, (p) => Math.exp(-p * 6)); }
const crack = (t) => { for (let k = 0; k < 4; k++) noise(t + k * 0.025, 0.02, 0.05, 0.1, 0.95, (p) => 1 - p); tone(t, 90, 0.3, 0.03, 0, 0.002, 12); };
crack(T_C1); crack(T_C2); crack(T_C3);
for (let k = 0; k < 10; k++) noise(T_SHAT + k * 0.03, 0.04, 0.05, (k % 2 ? 0.3 : -0.3), 0.95, (p) => 1 - p);
tone(T_SHAT, 60, 1.2, 0.05, 0, 0.002, 3);
{ const s0 = Math.floor(C[3] * SR), n = Math.floor((T_CTA - C[3]) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
[[0, 64], [0.3, 67], [0.6, 71]].forEach(([d, m]) => bell(T_LOOK + d, m, 0.014, 0, 1.6));
typing(T_L2, 14, 26); typing(T_L3, 17, 26);
sweep(T_CTA - 0.1, 1.0, 0.04, 0, 0.04, 0.4);
sweep(T_SIG - 0.2, 0.4, 0.03, 0, 0.2, 0.6);
sw(T_TAP);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
