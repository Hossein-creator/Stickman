// ---- "ego is a wall": low room tone; each brick = heavy thud + grit; her soft "can we talk" (no voice, just a hum note), 3 knocks, note paper, steps out + door; the pull = stone scrape, fall = big thud; silence; drone; typing; FOLLOW pop + tap + bells ----
const TB = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 0.3 + i * 0.95);
const T_KNOCK = 2.8, T_NOTE = 5.6, T_WALK = 6.3, T_GONE = 8.4, T_PULL = 8.35, T_FALL = 8.85, T_L2 = 10.0, T_L3 = 10.8, T_SLUMP = 11.0, T_CTA = 12.3, T_TAP = 13.1;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
TB.forEach((t, i) => { thump(t, 0.07 + 0.005 * i, 60 - 2 * i, -0.15); noise(t, 0.18, 0.025, -0.15, 0.3, (p) => Math.exp(-p * 6)); });
for (let j = 0; j < 3; j++) wood(T_KNOCK + 0.125 + j * 0.25, 0.05, 0.35);
noise(T_NOTE + 0.2, 0.3, 0.02, 0.4, 0.7, (p) => Math.sin(Math.PI * p));
for (let t = T_WALK + 0.15; t < T_GONE; t += 0.42) step(t, 0.016, 0.6);
thump(T_GONE + 0.1, 0.05, 70, 0.7); wood(T_GONE + 0.12, 0.03, 0.7);
noise(T_PULL, T_FALL - T_PULL, 0.04, -0.2, 0.25, (p) => Math.sin(Math.PI * p));
thump(T_FALL + 0.35, 0.09, 50, -0.3); noise(T_FALL + 0.35, 0.25, 0.03, -0.3, 0.3, (p) => Math.exp(-p * 5));
{ const s0 = Math.floor(T_GONE * SR), n = Math.floor((T_CTA - T_GONE) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
thump(T_L3, 0.05, 45, 0);
typing(0.2, 31, 34); typing(T_L2, 19, 34);
sweep(T_CTA, 0.4, 0.03, 0, 0.2, 0.6);
click(T_TAP, 0.06, -0.3);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, -0.3, 1.4));
