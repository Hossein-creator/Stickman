// ---- "love is a couch. part 2": quiet room tone + clock tick; top: cushion creak, warm chord + bells at the heart; bottom: bag thump on frame 1, cushion squeaks each time he moves over, her feet thump onto the seat, the shove + his fall thump on the floor, low drone; typing; FOLLOW: remote drop clack + tap + bells ----
const FEET = 1.9, M = [0.35, 2.6], PUSH = 4.6, FALL = 5.3, T_GLOW = 2.4, T_HEART = 2.8, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 12.4, T_TAP = 13.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.002; add(i, lp * 0.06 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12.5; t += 1.0) tone(t, 2400, 0.03, 0.006, 0.4, 0.001, 80);
thump(0.3, 0.07, 90, -0.2); noise(0.3, 0.12, 0.03, -0.2, 0.3, (p) => Math.exp(-p * 6));
M.forEach((m) => { tone(m + 0.1, 180, 0.35, 0.012, 0, 0.05, 6); noise(m, 0.5, 0.015, 0, 0.3, (p) => Math.sin(Math.PI * p)); });
thump(FEET + 0.5, 0.05, 80, -0.2); thump(FEET + 0.7, 0.05, 80, -0.2);
noise(PUSH, 0.6, 0.02, 0, 0.3, (p) => Math.sin(Math.PI * p)); tone(PUSH + 0.2, 160, 0.4, 0.012, 0, 0.05, 6);
thump(FALL + 0.45, 0.09, 55, 0.2); noise(FALL + 0.45, 0.2, 0.05, 0.2, 0.2, (p) => Math.exp(-p * 4));
{ const s0 = Math.floor((FALL + 0.6) * SR), n = Math.floor(3.0 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
tone(1.5, 200, 0.3, 0.01, 0, 0.03, 8);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
typing(T_H2, 20, 30); typing(T_H3, 21, 30);
thump(T_TAG + 0.4, 0.05, 140, -0.4); click(T_TAG + 0.4, 0.05, -0.4);
click(T_TAP, 0.06, -0.3);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, -0.3, 1.4));

// twist: he gets up, steps out, door; her lonely sigh tone
noise(6.6, 0.4, 0.02, 0.3, 0.2, (p) => Math.sin(Math.PI * p));
for (let t = 7.6; t < 9.4; t += 0.42) step(t, 0.016, 0.6);
thump(9.6, 0.05, 70, 0.8); wood(9.62, 0.03, 0.8);
tone(7.0, 330, 0.5, 0.012, 0, 0.05, 6);
[[9.9, 57], [10.1, 55], [10.3, 52]].forEach(([t, m]) => bell(t, m, 0.016, 0, 2.6));
