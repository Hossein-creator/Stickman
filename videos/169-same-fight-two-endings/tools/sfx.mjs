// ---- TEST "same fight. two endings.": low drone, two sharp voice blips for the fight lines, crack = crunching noise bursts, the top chasm rumble, cold detuned pad fading; warm chord when he says sorry, crack closing = reversed crunch + glow chime, heart bells; FOLLOW: cord drop + tap ----
{ for (let i = 0; i < N; i++) { const t = i / SR; const e = Math.min(1, t / 0.4) * (1 - smooth(t, DUR - 0.8, DUR)); add(i, Math.sin(2 * Math.PI * 49 * t) * 0.03 * e, 0); } }
tone(0.12, 640, 0.12, 0.03, -0.3, 0.002, 14); tone(0.26, 520, 0.16, 0.025, -0.3, 0.002, 12);
tone(1.37, 760, 0.12, 0.03, 0.3, 0.002, 14); tone(1.5, 600, 0.16, 0.025, 0.3, 0.002, 12);
for (let t = 0.45; t < 2.6; t += 0.17 + 0.1 * Math.abs(Math.sin(t * 7))) noise(t, 0.06, 0.07, 0, 0.35, (p) => Math.exp(-p * 6));
thump(0.45, 0.1, 55, 0);
{ let lp = 0; const s0 = Math.floor(3.2 * SR), n = Math.floor(4.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; lp += (rnd() - lp) * 0.01; add(s0 + i, lp * 0.5 * Math.min(1, tt / 0.5) * Math.min(1, (n / SR - tt) / 1), -0.2); } }
[[2.9, 52], [2.9, 55], [2.9, 59]].forEach(([t, m]) => bell(t, m, 0.012, -0.3, 4));
for (let t = 7.8; t < 9.6; t += 0.4) step(t, 0.025, 0.5);
[[3.5, 48], [3.5, 55], [3.5, 60], [3.5, 64]].forEach(([t, m]) => bell(t, m, 0.015, 0.2, 3.2));
[[5.0, 50], [5.0, 57], [5.0, 62], [5.0, 66]].forEach(([t, m]) => bell(t, m, 0.015, 0.2, 3.2));
for (let t = 5.3; t < 6.5; t += 0.13) noise(t, 0.05, 0.04, 0.2, 0.4, (p) => p);
[[6.6, 79], [6.7, 83], [6.8, 86]].forEach(([t, m]) => bell(t, m, 0.02, 0.2, 1.8));
[[7.0, 72], [7.1, 76], [7.2, 79], [7.35, 84]].forEach(([t, m]) => bell(t, m, 0.022, 0.2, 2));
sweep(9.6, 0.5, 0.06, 0.3, 0.3, 0.6); tone(10.0, 900, 0.06, 0.015, 0.3, 0.001, 30);
click(10.5, 0.06, 0.3); tone(10.5, 1500, 0.08, 0.02, 0.3, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(10.5 + d, m, 0.024, 0.3, 1.4));
