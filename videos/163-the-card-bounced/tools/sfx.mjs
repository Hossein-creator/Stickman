// ---- "the card bounced": restaurant murmur + soft piano; DECLINED double beep, her laughing = shaky high giggle tones, phone REC blip; waitress card = APPROVED chime; black card = deep gold chord + TIP chime; laughter stops (silence + low tone); his steps out; FOLLOW: terminal beep tap + bells ----
const T_LAUGH1 = 1.4, T_HERS = 3.1, T_OK = 3.8, T_SAYW = 4.2, T_BLACK = 5.4, T_GIVE = 5.9, T_TIP = 6.3, T_STOP = 6.9, T_RICH = 7.2, T_UP = 8.2, T_GONE = 9.6, T_H3 = 3.9, T_H4 = 7.4, T_TAG = 9.6, T_TAP = 10.4;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.6 - lp) * 0.02; add(i, lp * 0.05 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)) * (1 - 0.6 * smooth(t, T_STOP, T_STOP + 0.4)), 0); } }
[[0, 57], [2.0, 60], [4.0, 55], [6.3, 64], [8.4, 60], [10.6, 64]].forEach(([t, m]) => { bell(t + 0.2, m, 0.012, -0.2, 2.5); bell(t + 0.45, m + 7, 0.009, 0.2, 2.5); });
tone(0.1, 520, 0.14, 0.03, 0.3, 0.002, 12); tone(0.3, 390, 0.22, 0.03, 0.3, 0.002, 10);
for (let t = 0.2; t < T_STOP; t += 0.16) tone(t, 700 + 120 * Math.sin(t * 9), 0.08, 0.006, -0.4, 0.004, 30);
tone(0.05, 1500, 0.05, 0.012, -0.4, 0.001, 40);
tone(T_OK, 1320, 0.12, 0.025, 0.3, 0.002, 18); tone(T_OK + 0.14, 1760, 0.2, 0.025, 0.3, 0.002, 14);
[[0, 48], [0.03, 55], [0.06, 60], [0.1, 64]].forEach(([d, m]) => bell(T_TIP + d, m, 0.02, 0.2, 2.6));
[[0.3, 79], [0.42, 83], [0.54, 86]].forEach(([d, m]) => bell(T_TIP + d, m, 0.016, 0.3, 1.6));
{ const s0 = Math.floor(T_STOP * SR), n = Math.floor(2.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 0.8); add(s0 + i, Math.sin(2 * Math.PI * 55 * tt) * 0.025 * e, 0); } }
for (let t = T_UP + 0.35; t < T_GONE; t += 0.42) step(t, 0.03, 0.5);
typing(0.05, 30, 32); typing(0.95, 31, 32); typing(T_H3, 26, 32); typing(T_H4, 19, 32);
tone(T_TAG, 1200, 0.06, 0.02, 0.3, 0.001, 40);
click(T_TAP, 0.06, 0.3); tone(T_TAP, 1500, 0.08, 0.02, 0.3, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.3, 1.4));
