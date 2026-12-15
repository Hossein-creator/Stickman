// ---- TEST "who survives the storm?": steady rain (filtered noise, stops in lane 4 at the end), thunder at 0.4 and the lightning strike at 6.4, umbrella pop open, tug creaks, rip, phone buzz, gust + flip, heart chime, 1ST fanfare, FOLLOW tap ----
{ let lp = 0, lp2 = 0; for (let i = 0; i < N; i++) { const t = i / SR; const w = rnd(); lp += (w - lp) * 0.35; lp2 += (w - lp2) * 0.05; const a = 0.06 * Math.min(1, t / 0.2) * (1 - 0.55 * smooth(t, 8.6, 9.8)) * (1 - smooth(t, DUR - 0.6, DUR)); add(i, (lp - lp2) * a, 0); add(i, lp2 * 0.5 * a, 0.3); } }
const thunder = (t, g) => { let lp = 0; const s0 = Math.floor(t * SR), n = Math.floor(2.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; lp += (rnd() - lp) * 0.012; add(s0 + i, lp * g * Math.min(1, tt / 0.02) * Math.exp(-tt * 1.6) * (1 + 0.6 * Math.sin(tt * 23)), 0); } noise(t, 0.12, g * 0.5, 0, 0.6, (p) => Math.exp(-p * 6)); };
thunder(0.38, 0.9); thunder(6.4, 1.1);
noise(0.35, 0.25, 0.09, 0.4, 0.5, (p) => Math.exp(-p * 8)); thump(0.88, 0.08, 120, 0.4);
for (let t = 0.6; t < 4.5; t += 0.46) tone(t, 220 + 40 * Math.sin(t * 5), 0.14, 0.02, 0, 0.01, 18);
{ const s0 = Math.floor(4.6 * SR), n = Math.floor(0.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, c = Math.sin(2 * Math.PI * 120 * tt) > 0.1 ? 1 : 0.35; add(s0 + i, rnd() * 0.16 * c * Math.min(1, tt / 0.01) * Math.min(1, (0.4 - tt) / 0.08), 0); } }
thump(4.85, 0.12, 70, -0.2); thump(4.9, 0.12, 70, 0.2);
for (let t = 1.0; t < 1.9; t += 0.3) tone(t, 180, 0.18, 0.05, 0.2, 0.005, 8);
tone(2.4, 700, 0.1, 0.02, 0.3); tone(2.52, 520, 0.14, 0.02, 0.3);
sweep(4.9, 1.4, 0.18, 0.3, 0.1, 0.6); noise(5.5, 0.12, 0.12, 0.3, 0.6, (p) => Math.exp(-p * 7));
tone(5.6, 300, 0.4, 0.03, 0.4, 0.005, 5);
[[0, 72], [0.1, 76], [0.2, 79]].forEach(([d, m]) => bell(7.1 + d, m, 0.02, 0.2, 1.8));
[[0, 60], [0.08, 64], [0.16, 67], [0.3, 72]].forEach(([d, m]) => bell(8.8 + d, m, 0.03, 0, 2.4));
[[0, 48], [0, 55], [0, 60]].forEach(([d, m]) => bell(9.4 + d, m, 0.012, 0, 3));
tone(10.3, 1200, 0.06, 0.02, 0.3, 0.001, 40);
click(11.0, 0.06, 0.3); tone(11.0, 1500, 0.08, 0.02, 0.3, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(11.0 + d, m, 0.024, 0.3, 1.4));
