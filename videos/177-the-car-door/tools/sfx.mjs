// ---- "the car door": night street (low city hum, distant traffic), door open = click + soft creak, door close = soft thump, DAY 90 slam = hard thump, steps, sweet bells on DAY 1, heart crack + shatter on DAY 90, DAY 365 locked handle clicks, two knocks on the glass, engine start + drive away, chapter cuts (whoosh + low hit), typing, FOLLOW pop + tap + bells ----
const C = [0, 5.5, 11.0, 16.5], SIT = [3.4, 2.4];
const T_L2 = 16.5 + 5.7, T_L3 = 16.5 + 6.5, T_CTA = 23.7, T_TAP = 24.5;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.6 - lp) * 0.003; add(i, (lp * 0.08 + 0.01 * Math.sin(2 * Math.PI * 55 * t)) * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const doorOpenS = (t) => { click(t, 0.05, 0.3); noise(t + 0.05, 0.4, 0.012, 0.3, 0.6, (p) => Math.sin(Math.PI * p)); };
const doorClose = (t, g = 0.06) => { thump(t, g, 70, 0.3); wood(t + 0.01, g * 0.5, 0.3); };
for (let ch = 0; ch < 2; ch++) {
  const c = C[ch], e = SIT[ch];
  doorOpenS(c + 0.45);
  for (let t = c + 0.35; t < c + 2.1; t += 0.42) step(t, 0.014, 0.6);
  for (let t = c + 1.05; t < c + 1.7; t += 0.35) step(t, 0.012, -0.1);
  for (let t = c + e + 0.45; t < c + e + 1.1; t += 0.35) step(t, 0.012, 0.1);
  doorClose(c + e + 1.6);
}
[[0, 72], [0.1, 76], [0.2, 79]].forEach(([d, m]) => bell(2.4 + d, m, 0.02, 0, 1.6));
tone(C[1] + 0.6, 1320, 0.04, 0.004, 0.4, 0.002, 20);
// DAY 90
{ const c = C[2]; for (let t = c + 0.25; t < c + 1.5; t += 0.42) step(t, 0.014, 0.6); for (let t = c + 2.25; t < c + 2.8; t += 0.35) step(t, 0.012, -0.2); for (let t = c + 2.55; t < c + 3.2; t += 0.35) step(t, 0.014, 0.4);
  doorOpenS(c + 3.25); doorClose(c + 4.25, 0.12); noise(c + 4.25, 0.2, 0.03, 0.3, 0.4, (p) => Math.exp(-p * 6));
  for (let i = 0; i < 3; i++) { noise(c + 4.5 + i * 0.15, 0.06, 0.03, -0.1, 0.8, (p) => Math.exp(-p * 8)); }
  noise(c + 5.0, 0.35, 0.05, -0.1, 0.7, (p) => Math.exp(-p * 5)); thump(c + 5.0, 0.05, 55, -0.1);
  [[0, 64], [0.18, 61], [0.36, 57]].forEach(([d, m]) => bell(c + 5.1 + d, m, 0.014, -0.1, 1.6)); }
// DAY 365
{ const c = C[3]; for (let t = c + 0.25; t < c + 2.0; t += 0.42) step(t, 0.014, -0.4);
  for (let i = 0; i < 4; i++) click(c + 2.15 + i * 0.16, 0.05, 0.2);
  for (let j = 0; j < 2; j++) wood(c + 3.1 + 0.125 + j * 0.25, 0.04, 0.3);
  { const s0 = Math.floor((c + 4.0) * SR), n = Math.floor(2.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, f = 38 + 30 * Math.min(1, tt / 1.6), e = Math.min(1, tt / 0.15) * Math.max(0, 1 - Math.max(0, tt - 1.2) / 1.4); add(s0 + i, (Math.sin(2 * Math.PI * f * tt) * 0.5 + 0.5 * Math.sin(2 * Math.PI * 2 * f * tt)) * 0.05 * e * (0.8 + 0.2 * Math.sin(tt * 70)), Math.min(0.9, tt / 2)); } }
  noise(c + 4.4, 1.6, 0.02, 0.2, 0.3, (p) => Math.sin(Math.PI * p));
  { const s0 = Math.floor((c + 6.0) * SR), n = Math.floor((T_CTA - c - 6.0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 0.8); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } } }
for (let i = 1; i < 4; i++) { sweep(C[i] - 0.25, 0.3, 0.025, 0, 0.4, 0.8); thump(C[i], 0.05, 48, 0); }
thump(T_L3, 0.05, 45, 0);
typing(0.3, 22, 30); typing(T_L2, 33, 34);
sweep(T_CTA, 0.4, 0.03, 0, 0.2, 0.6);
click(T_TAP, 0.06, -0.3);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, -0.3, 1.4));
