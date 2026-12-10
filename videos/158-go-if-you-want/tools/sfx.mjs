// ---- "go if you want": room tone, distant highway hum; plate/cup set down per day, his line = short low murmur; day cuts = soft whoosh; ONE DAY: key on table (jingle), steps, door open creak, door slam, silence + low drone; "...wait" ; FOLLOW: paper flutter + tap + bells ----
const DAYS = [0, 2.2, 4.4], SAYT = [0.5, 2.7, 4.9, 7.3], T_ONE = 6.6, T_KEY = 7.0, T_TURN = 8.0, T_OPEN = 8.6, T_OUT = 9.6, T_CLOSE = 9.9, T_WAIT = 10.3, T_H3 = 9.9, T_TAG = 10.6, T_TAP = 11.4;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.003; add(i, lp * 0.09 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
DAYS.forEach((d) => { click(d + 0.35, 0.04, 0.1); tone(d + 0.35, 700, 0.12, 0.015, 0.1, 0.001, 30); });
SAYT.forEach((s) => { tone(s, 150, 0.5, 0.02, -0.3, 0.02, 8); tone(s + 0.15, 130, 0.4, 0.015, -0.3, 0.02, 8); });
[DAYS[1], DAYS[2], T_ONE].forEach((d) => sweep(d - 0.2, 0.3, 0.02, 0, 0.3, 0.6));
[0, 0.06, 0.13].forEach((d) => tone(T_KEY + d, 3200 + d * 4000, 0.15, 0.012, 0.2, 0.001, 20));
for (let t = T_TURN + 0.15; t < T_OUT; t += 0.4) step(t, 0.02, 0.5);
noise(T_OPEN, 0.4, 0.015, 0.6, 0.1, (p) => Math.sin(Math.PI * p));
tone(T_OPEN, 420, 0.4, 0.01, 0.6, 0.05, 4);
noise(T_CLOSE - 0.02, 0.18, 0.09, 0.6, 0.3, (p) => 1 - p);
tone(T_CLOSE, 60, 0.6, 0.08, 0.5, 0.002, 6);
{ const s0 = Math.floor((T_CLOSE + 0.2) * SR), n = Math.floor(2.6 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
tone(T_WAIT, 170, 0.4, 0.015, -0.3, 0.03, 8);
typing(0.05, 44, 32); typing(1.6, 21, 32); typing(T_H3, 23, 32);
noise(T_TAG, 0.3, 0.02, 0.5, 0.5, (p) => Math.sin(Math.PI * p));
click(T_TAP, 0.06, 0.4);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.4, 1.4));
