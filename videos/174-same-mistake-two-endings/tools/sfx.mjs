// ---- "same mistake. two endings.": low drone; mug whoosh + ceramic shatter (bright noise + tinkles) in both panels; two voice blips; top: cold detuned pad, crack rumble, her steps away; bottom: warm chord on "sorry", little clinks as he gathers each shard, glue shimmer + gold chime, heart bells; FOLLOW: cap pop + rising sweep + tap ----
{ for (let i = 0; i < N; i++) { const t = i / SR; const e = Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)); add(i, Math.sin(2 * Math.PI * 49 * t) * 0.028 * e, 0); } }
sweep(0.0, 0.34, 0.03, 0, 0.6, 0.2);
noise(0.36, 0.25, 0.16, 0, 0.9, (p) => Math.exp(-p * 7)); thump(0.36, 0.06, 90, 0);
[0.4, 0.47, 0.55, 0.62, 0.71, 0.8].forEach((t, j) => tone(t, 2600 + 700 * ((j * 3) % 5), 0.12, 0.012, (j % 2 ? 0.3 : -0.3), 0.001, 25));
tone(0.77, 700, 0.14, 0.028, 0.3, 0.002, 14); tone(0.92, 560, 0.18, 0.024, 0.3, 0.002, 12);
tone(1.77, 600, 0.12, 0.026, -0.3, 0.002, 14); tone(1.9, 480, 0.16, 0.022, -0.3, 0.002, 12);
tone(2.97, 520, 0.12, 0.022, -0.3, 0.002, 14); tone(3.12, 430, 0.2, 0.02, -0.3, 0.002, 12);
[[3.0, 52], [3.0, 55], [3.0, 59]].forEach(([t, m]) => bell(t, m, 0.012, -0.3, 4));
{ let lp = 0; const s0 = Math.floor(4.4 * SR), n = Math.floor(3.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; lp += (rnd() - lp) * 0.01; add(s0 + i, lp * 0.45 * Math.min(1, tt / 0.5) * Math.min(1, (n / SR - tt) / 1), -0.2); } }
for (let t = 7.8; t < 9.6; t += 0.4) step(t, 0.025, 0.5);
[[2.9, 48], [2.9, 55], [2.9, 60], [2.9, 64]].forEach(([t, m]) => bell(t, m, 0.014, 0.2, 3.2));
for (let j = 0; j < 5; j++) { const t = 3.7 + 0.26 * (j + 1); tone(t, 2200 + 300 * j, 0.08, 0.014, 0.2, 0.001, 30); }
for (let t = 5.1; t < 5.9; t += 0.09) noise(t, 0.05, 0.02, 0.2, 0.5, (p) => p);
[[5.9, 79], [6.0, 83], [6.1, 86], [6.2, 91]].forEach(([t, m]) => bell(t, m, 0.02, 0.2, 1.8));
[[7.9, 72], [8.0, 76], [8.1, 79], [8.25, 84]].forEach(([t, m]) => bell(t, m, 0.022, 0.2, 2));
tone(8.95, 2600, 0.06, 0.012, -0.2, 0.001, 30);
[[9.6, 64], [9.75, 60], [9.9, 57]].forEach(([t, m]) => bell(t, m, 0.022, -0.2, 2.4));
thump(10.4, 0.05, 45, 0);
click(12.6, 0.07, 0.4); sweep(12.7, 0.5, 0.05, 0.4, 0.3, 0.7);
click(13.4, 0.06, 0.4); tone(13.4, 1500, 0.08, 0.02, 0.4, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(13.4 + d, m, 0.024, 0.4, 1.4));
