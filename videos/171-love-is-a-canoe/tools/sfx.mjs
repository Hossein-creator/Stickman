// ---- "love is a canoe. #53": night lake (soft lapping water, crickets); top: paddle strokes in sync (water swish per stroke), warm chord + bells when they arrive; bottom: his strokes get faster, her backwards strokes against them (lower swish), paddle splash when she drops it, wooden dock steps, boat rocking creak, low drone; typing; FOLLOW: paper rustle + tap + bells ----
const T_GLOW = 2.4, T_HEART = 2.8, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 12.4, T_TAP = 13.2, T_DROP = 5.4, T_STEP = 6.1, T_WALK = 6.5;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() - lp) * 0.01; add(i, lp * 0.05 * (0.7 + 0.3 * Math.sin(t * 2.2)) * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.2; t < 15.5; t += 0.9) { tone(t, 4200, 0.05, 0.003, 0.5, 0.002, 60); tone(t + 0.07, 4200, 0.05, 0.003, 0.5, 0.002, 60); }
const stroke = (t, g, p, f) => noise(t, 0.35, g, p, f, (q) => Math.sin(Math.PI * q));
for (let t = 0; t < 2.4; t += 1 / 0.95) stroke(t + 0.05, 0.03, -0.3, 0.35);
{ let a = 0; for (let t = 0; t < 7.0; t += 0.01) { const r = t < 1.2 ? 0.9 : 1.5; const na = a + r * 0.01; if (Math.floor(na) > Math.floor(a)) stroke(t, 0.03, 0.3, 0.4); a = na; } }
{ let a = 0.3; for (let t = 0; t < T_DROP; t += 0.01) { const r = t > 3 ? 1.15 : 0.9; const na = a + r * 0.01; if (Math.floor(na + 0.5) > Math.floor(a + 0.5)) stroke(t, 0.028, -0.2, 0.2); a = na; } }
noise(T_DROP + 0.4, 0.3, 0.06, -0.3, 0.5, (p) => Math.exp(-p * 5)); thump(T_DROP + 0.4, 0.04, 90, -0.3);
tone(T_STEP, 180, 0.4, 0.014, 0, 0.05, 6);
for (let t = T_WALK + 0.2; t < T_WALK + 2.2; t += 0.4) wood(t, 0.03, -0.6);
{ const s0 = Math.floor((T_WALK + 0.3) * SR), n = Math.floor(3.0 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
typing(T_H2, 19, 30); typing(T_H3, 17, 30);
noise(T_TAG + 0.2, 0.5, 0.02, -0.4, 0.7, (p) => Math.sin(Math.PI * p));
click(T_TAP, 0.06, -0.4);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, -0.4, 1.4));
// twist: he paddles on alone (strokes 9.0-11.7), arrives at the lantern dock (warm chord), 4th head line typing
{ let a = 0; for (let t = 9.0; t < 11.7; t += 0.01) { const na = a + 1.3 * 0.01; if (Math.floor(na) > Math.floor(a)) stroke(t, 0.034, 0.3, 0.4); a = na; } }
[[0, 60], [0.06, 64], [0.12, 67], [0.18, 72]].forEach(([d, m]) => bell(11.7 + d, m, 0.02, 0.2, 2.0));
typing(11.9, 20, 30);
