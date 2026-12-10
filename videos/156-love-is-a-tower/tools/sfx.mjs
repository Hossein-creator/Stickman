// ---- "love is a tower": quiet kitchen; top: wooden block taps per layer, warm chord + bells; bottom: scrape+pop per pull, his soft taps, crash at the fall, low drone; typing; FOLLOW: drop + click + tap + bells ----
const TADD = [0.9, 1.9, 2.9, 3.9], T_GLOW = 4.4, T_HEART = 4.8, BADD = [1.1, 2.6, 4.0], PULLS = [0.3, 1.8, 3.2, 4.6], T_FALL = 5.2, T_SAD = 5.6, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_CLICK = 9.5, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const wtap = (t, g, pan) => { click(t, g, pan); tone(t, 520, 0.05, g * 0.6, pan, 0.001, 70); };
TADD.forEach((t, i) => { wtap(t, 0.05, -0.3); tone(t + 0.05, [523, 587, 659, 784][i], 0.4, 0.012, -0.3, 0.003, 8); });
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
PULLS.forEach((t) => { noise(t, 0.3, 0.02, 0.35, 0.5, (p) => Math.sin(Math.PI * p)); wtap(t + 0.32, 0.04, 0.35); wtap(t + 0.8, 0.035, 0.4); });
BADD.forEach((t) => wtap(t, 0.035, 0.2));
for (let i = 0; i < 14; i++) wtap(T_FALL + 0.1 + i * 0.05 + (i % 3) * 0.02, 0.06 * (1 - i / 16), 0.3 - (i % 2) * 0.2);
noise(T_FALL + 0.1, 0.6, 0.05, 0.2, 0.25, (p) => 1 - p);
tone(T_FALL + 0.2, 70, 0.6, 0.06, 0, 0.002, 6);
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor(3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 15, 30); typing(T_H3, 17, 30);
sweep(T_TAG, 0.5, 0.03, 0, 0.2, 0.6);
wtap(T_CLICK, 0.07, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
