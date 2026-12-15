// ---- "love is a puzzle part 3": quiet kitchen hum + clock; his steps in; soft piece clicks + warm note; her piece pulled (pop) = low hit; chair scrape, her steps out, door close; low drone; typing; FOLLOW pop + tap + bells ----
const T_IN = 1.6, T_P0 = 3.3, T_P2 = 4.6, T_TAKE = 6.3, T_UP = 7.3, T_WALK = 8.9, T_GONE = 11.0, T_L3 = 9.6, T_SIT = 10.6, T_CTA = 12.2, T_TAP = 13.0;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 15; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
for (let t = 0.15; t < T_IN; t += 0.42) step(t, 0.018, -0.5);
const pclick = (t, g, pan) => { click(t, g, pan); tone(t, 620, 0.06, g * 0.5, pan, 0.001, 60); };
pclick(T_P0, 0.06, -0.1); tone(T_P0 + 0.05, 523, 0.5, 0.012, -0.1, 0.003, 7);
pclick(T_P2, 0.06, -0.1); tone(T_P2 + 0.05, 587, 0.5, 0.012, -0.1, 0.003, 7);
tone(T_TAKE, 300, 0.1, 0.04, 0.3, 0.002, 40); thump(T_TAKE + 0.05, 0.06, 55, 0);
{ const s0 = Math.floor(T_TAKE * SR), n = Math.floor((T_GONE + 1.5 - T_TAKE) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
noise(T_UP, 0.35, 0.03, 0.4, 0.15, (p) => Math.sin(Math.PI * p));
for (let t = T_WALK + 0.15; t < T_GONE; t += 0.42) step(t, 0.016, 0.5);
thump(T_GONE + 0.2, 0.05, 70, 0.6); wood(T_GONE + 0.22, 0.03, 0.6);
thump(T_L3, 0.05, 45, 0);
noise(T_SIT, 0.3, 0.025, -0.3, 0.15, (p) => Math.sin(Math.PI * p));
typing(0.15, 29, 34);
sweep(T_CTA, 0.4, 0.03, 0, 0.2, 0.6); pclick(T_CTA + 0.3, 0.06, 0);
click(T_TAP, 0.06, -0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, -0.1, 1.4));
