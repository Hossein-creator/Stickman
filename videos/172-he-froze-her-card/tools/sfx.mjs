// ---- "he froze her card": quiet kitchen hum + fridge drone; frame 1 card slam + icy crackle/shimmer as it freezes; his two lines (voice blips); folder flap + paper whooshes with a reveal sting per paper; "wait what" record-scratch-ish sweep down; second freeze for his card; low drone as he slumps; FOLLOW: ice melt drip + tap + bells ----
{ for (let i = 0; i < N; i++) { const t = i / SR; const e = Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)); add(i, (Math.sin(2 * Math.PI * 60 * t) * 0.012 + Math.sin(2 * Math.PI * 120 * t) * 0.006) * e, 0); } }
const freeze = (t, p) => { thump(t, 0.09, 110, p); click(t, 0.08, p); for (let j = 0; j < 14; j++) tone(t + 0.03 * j, 2400 + 1600 * rnd(), 0.18, 0.008, p, 0.001, 20); sweep(t, 0.6, 0.03, p, 0.9, 0.3); };
freeze(0.25, -0.3);
tone(0.35, 300, 0.14, 0.03, -0.3, 0.002, 12); tone(0.52, 240, 0.2, 0.026, -0.3, 0.002, 10);
tone(1.8, 320, 0.14, 0.03, -0.3, 0.002, 12); tone(1.98, 260, 0.2, 0.026, -0.3, 0.002, 10);
noise(3.1, 0.15, 0.04, 0.3, 0.5, (p) => Math.exp(-p * 6));
[3.5, 4.7].forEach((t, j) => { noise(t, 0.35, 0.03, 0.2, 0.6, (p) => Math.sin(Math.PI * p)); [[0, 60 + 3 * j], [0.08, 64 + 3 * j], [0.16, 67 + 3 * j]].forEach(([d, m]) => bell(t + 0.3 + d, m, 0.02, 0, 1.6)); });
sweep(5.9, 0.5, 0.06, -0.3, 0.6, 0.1); tone(6.0, 420, 0.12, 0.024, -0.3, 0.002, 12); tone(6.18, 330, 0.24, 0.022, -0.3, 0.002, 10);
freeze(7.7, 0.2);
tone(7.95, 640, 0.12, 0.024, 0.3, 0.002, 14); tone(8.1, 560, 0.2, 0.022, 0.3, 0.002, 12);
{ const s0 = Math.floor(9.0 * SR), n = Math.floor(3.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
tone(9.65, 700, 0.12, 0.024, 0.3, 0.002, 14); tone(9.82, 520, 0.24, 0.022, 0.3, 0.002, 10);
for (let t = 10.7; t < 12.4; t += 0.42) step(t, 0.016, -0.5);
thump(12.5, 0.05, 70, -0.7); wood(12.52, 0.03, -0.7);
[12.6, 12.75, 12.9].forEach((t) => tone(t, 1300, 0.08, 0.012, 0, 0.001, 30));
click(13.4, 0.06, 0.1); tone(13.4, 1500, 0.08, 0.02, 0.1, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(13.4 + d, m, 0.024, 0.1, 1.4));
