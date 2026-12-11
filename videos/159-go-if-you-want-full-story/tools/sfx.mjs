// ---- "go if you want: the full story" (82 s): room tone + highway hum all the way; act 1 plates/cups set down, his low murmur per line, day-cut whooshes; act 2 clock tick + candle, door, phone taps, her line, steps, candle blow; act 3 key jingle, steps, slam, silence + drone, "...wait"; act 4 slow sad piano (bells), lamp flicker buzz-free hum, phone typing + delivered ping; act 5 knocks, door creak, steps, box lift, voices; act 6 soft piano resolve, typing, follow tap + bells ----
const DAYS = [0, 3.2, 6.4, 9.6], A2 = 13.0, A3 = 27.2, A4 = 40, D9 = 44, D30 = 48, A5 = 56, A6 = 72, T_KEY = 28.2, T_TURN = 31.0, T_SLAM = 33.5, T_WAIT = 34.4, T_KNOCK = 56.8, T_IN = 59.8, T_BOX = 63.0, T_OUT2 = 69.5, T_H3 = 72.6, T_TAG = 76.5, T_TAP = 77.6;
const HIM = [0.6, 3.8, 7.0, 10.2, 21.2, 28.6, 61.4, 64.0], HER = [19.0, 66.2, 68.3];
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.003; add(i, lp * 0.09 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
DAYS.forEach((d) => { click(d + 0.35, 0.04, 0.1); tone(d + 0.35, 700, 0.12, 0.015, 0.1, 0.001, 30); });
HIM.forEach((s) => { tone(s, 150, 0.5, 0.02, -0.3, 0.02, 8); tone(s + 0.15, 130, 0.4, 0.015, -0.3, 0.02, 8); });
tone(T_WAIT, 170, 0.4, 0.015, -0.3, 0.03, 8);
HER.forEach((s) => { tone(s, 260, 0.45, 0.016, 0.3, 0.02, 8); tone(s + 0.15, 230, 0.4, 0.012, 0.3, 0.02, 8); });
[3.2, 6.4, 9.6, A2, A3, A4, D9, D30, A5].forEach((d) => sweep(d - 0.2, 0.3, 0.02, 0, 0.3, 0.6));
for (let t = A2 + 0.3; t < A3; t += 1.0) tone(t, 2400, 0.02, 0.006, -0.6, 0.001, 80);
const door = (a, b, slam) => { noise(a, 0.4, 0.015, 0.6, 0.1, (p) => Math.sin(Math.PI * p)); tone(a, 420, 0.4, 0.01, 0.6, 0.05, 4); if (slam) { noise(b - 0.02, 0.18, 0.09, 0.6, 0.3, (p) => 1 - p); tone(b, 60, 0.6, 0.08, 0.5, 0.002, 6); } else click(b, 0.04, 0.6); };
door(16.2, 17.4, 0); door(32.3, T_SLAM, 1); door(T_IN - 0.4, 61.4, 0); door(69.9, 71.6, 0);
const steps = (a, b, pan) => { for (let t = a + 0.1; t < b; t += 0.4) step(t, 0.018, pan); };
steps(16.6, 18.4, 0.5); steps(22.6, 26.2, -0.2); steps(T_TURN, T_SLAM - 0.3, 0.5); steps(D30 + 0.5, D30 + 2.0, 0.2); steps(58.1, 59.7, 0.3); steps(T_IN - 0.2, 61.0, 0.5); steps(T_OUT2, 71.3, 0.6);
for (let t = 17.0; t < 18.3; t += 0.18) click(t, 0.012, 0.4);
noise(25.9, 0.35, 0.03, 0.2, 0.4, (p) => Math.sin(Math.PI * p));
[0, 0.06, 0.13].forEach((d) => tone(T_KEY + d, 3200 + d * 4000, 0.15, 0.012, 0.2, 0.001, 20));
{ const s0 = Math.floor((T_SLAM + 0.2) * SR), n = Math.floor(6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.5); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
// sad piano in act 4 (A minor walk), resolve in act 6
[[A4 + 0.3, 57], [A4 + 1.3, 60], [A4 + 2.3, 64], [A4 + 3.3, 62], [D9 + 0.3, 53], [D9 + 1.3, 57], [D9 + 2.3, 60], [D9 + 3.3, 59], [D30 + 0.3, 57], [D30 + 1.8, 55], [D30 + 3.3, 53], [D30 + 5.0, 52]].forEach(([t, m]) => bell(t, m, 0.016, 0, 2.4));
for (let t = 49.2; t < 50.4; t += 0.15) click(t, 0.01, 0.2);
tone(51.6, 1800, 0.12, 0.01, 0.2, 0.002, 20);
[0, 0.4, 0.8].forEach((d) => { noise(T_KNOCK + d, 0.06, 0.07, 0.6, 0.4, (p) => 1 - p); tone(T_KNOCK + d, 110, 0.12, 0.04, 0.6, 0.002, 30); });
noise(T_BOX - 0.2, 0.3, 0.02, 0.5, 0.3, (p) => Math.sin(Math.PI * p));
[[A6 + 0.4, 57], [A6 + 1.6, 64], [A6 + 2.8, 60], [A6 + 4.0, 57]].forEach(([t, m]) => bell(t, m, 0.016, 0, 2.6));
typing(0.05, 17, 32); typing(0.7, 24, 32); typing(T_H3, 28, 32);
noise(T_TAG, 0.3, 0.02, 0.5, 0.5, (p) => Math.sin(Math.PI * p));
click(T_TAP, 0.06, 0.4);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.4, 1.4));
