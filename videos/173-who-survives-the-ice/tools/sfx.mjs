// ---- "who survives the ice?": cold wind bed, crunchy footsteps on ice, ice creaks + crack snaps, splash when someone breaks through (lanes 1, 3, 4), the floe split groan, her stomps, heart chime, 1ST fanfare, sign pop + FOLLOW tap ----
{ let lp = 0, lp2 = 0; for (let i = 0; i < N; i++) { const t = i / SR; const w = rnd(); lp += (w - lp) * 0.02; lp2 += (w - lp2) * 0.002; const a = 0.08 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.6, DUR)); add(i, (lp - lp2) * a * (1 + 0.5 * Math.sin(t * 0.9)), -0.2); add(i, (lp - lp2) * a * 0.8, 0.3); } }
for (let t = 0.1; t < 5.5; t += 0.36) noise(t, 0.05, 0.02, -0.2, 0.7, (p) => Math.exp(-p * 9));
const crk = (t, g, p) => { noise(t, 0.04, g, p, 0.95, (q) => Math.exp(-q * 12)); tone(t, 1800 + 900 * rnd(), 0.06, g * 0.2, p, 0.001, 40); };
const creak = (t, d, p) => { for (let x = 0; x < d; x += 0.07) crk(t + x, 0.025 + 0.02 * rnd(), p); tone(t, 140, d, 0.012, p, 0.05, 4); };
const plunge = (t, p) => { thump(t, 0.1, 60, p); noise(t, 0.5, 0.12, p, 0.3, (q) => Math.exp(-q * 4)); for (let j = 0; j < 8; j++) tone(t + 0.1 + 0.07 * j, 500 + 300 * rnd(), 0.08, 0.01, p, 0.002, 20); };
creak(4.3, 1.1, -0.3); crk(5.5, 0.12, -0.3); plunge(5.55, -0.3);
creak(3.4, 1.0, 0.1); crk(4.5, 0.12, 0.1); tone(4.55, 70, 1.6, 0.04, 0, 0.1, 3);
[2.9, 3.45, 4.0].forEach((t) => { thump(t, 0.08, 80, 0.2); crk(t + 0.02, 0.08, 0.2); }); crk(4.8, 0.13, 0.2); plunge(4.85, 0.2);
creak(1.9, 0.6, 0); crk(2.5, 0.12, 0); plunge(2.55, 0);
tone(3.6, 520, 0.12, 0.02, 0, 0.002, 14); tone(3.75, 640, 0.16, 0.02, 0, 0.002, 12);
noise(4.1, 0.9, 0.03, 0, 0.4, (p) => Math.sin(Math.PI * p));
for (let t = 5.8; t < 8.3; t += 0.3) noise(t, 0.05, 0.022, 0.3, 0.7, (p) => Math.exp(-p * 9));
[[0, 72], [0.1, 76], [0.2, 79]].forEach(([d, m]) => bell(8.9 + d, m, 0.02, 0.2, 1.8));
[[0, 60], [0.08, 64], [0.16, 67], [0.3, 72]].forEach(([d, m]) => bell(9.2 + d, m, 0.03, 0, 2.4));
[[0, 48], [0, 55], [0, 60]].forEach(([d, m]) => bell(9.5 + d, m, 0.012, 0, 3));
noise(10.2, 0.2, 0.05, 0.3, 0.4, (p) => Math.exp(-p * 5)); tone(10.3, 900, 0.08, 0.015, 0.3, 0.001, 30);
click(11.0, 0.06, 0.3); tone(11.0, 1500, 0.08, 0.02, 0.3, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(11.0 + d, m, 0.024, 0.3, 1.4));
