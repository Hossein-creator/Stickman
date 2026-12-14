// ---- "who paid for the wedding": café murmur + soft piano; coffee pour = gurgling filtered noise + splash drips; bride's line = sharp blip; bag zipper; bill = paper rustle + gold chord on "I PAID FOR IT."; tear = ripping noise; murmur stops (low tone); her steps out; "WAIT... WHAT?" = falling tone; FOLLOW: card flip + tap + bells ----
const T_POUR1 = 1.0, T_SAY1 = 1.1, T_WIPE = 2.5, T_BAG = 3.6, T_BILL = 4.2, T_SAY2 = 4.6, T_TEAR = 6.0, T_UP = 6.5, T_GONE = 8.6, T_WHAT = 7.4, T_H3 = 4.3, T_H4 = 7.0, T_TAG = 9.4, T_TAP = 10.3;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.6 - lp) * 0.02; add(i, lp * 0.05 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)) * (1 - 0.6 * smooth(t, T_TEAR, T_TEAR + 0.4)), 0); } }
[[0, 57], [2.0, 60], [4.0, 55], [6.3, 52], [8.4, 55], [10.6, 60]].forEach(([t, m]) => { bell(t + 0.2, m, 0.012, -0.2, 2.5); bell(t + 0.45, m + 7, 0.009, 0.2, 2.5); });
{ const s0 = Math.floor(0.08 * SR), n = Math.floor((T_POUR1 - 0.08) * SR); let lp = 0; for (let i = 0; i < n; i++) { const tt = i / SR; lp += (rnd() - 0.5 - lp) * 0.08; const g = 0.6 + 0.4 * Math.sin(2 * Math.PI * 11 * tt); add(s0 + i, lp * 0.22 * g * Math.min(1, tt / 0.05) * Math.min(1, (n / SR - tt) / 0.1), 0.2); } }
for (let t = 0.5; t < T_WIPE + 0.6; t += 0.23) tone(t, 900 + 300 * Math.sin(t * 7), 0.05, 0.008, 0.2, 0.001, 50);
tone(T_SAY1, 880, 0.1, 0.02, 0.3, 0.002, 20); tone(T_SAY1 + 0.1, 660, 0.16, 0.02, 0.3, 0.002, 16);
{ const s0 = Math.floor(T_BAG * SR), n = Math.floor(0.35 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; add(s0 + i, (rnd() - 0.5) * 0.06 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 60 * tt)), 0.3); } }
{ const s0 = Math.floor(T_BILL * SR), n = Math.floor(0.25 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; add(s0 + i, (rnd() - 0.5) * 0.05 * Math.exp(-tt * 10), 0); } }
[[0, 48], [0.03, 55], [0.06, 60], [0.1, 64]].forEach(([d, m]) => bell(T_SAY2 + d, m, 0.02, 0.1, 2.6));
{ const s0 = Math.floor(T_TEAR * SR), n = Math.floor(0.38 * SR); for (let i = 0; i < n; i++) { const tt = i / SR; const c = Math.sin(2 * Math.PI * 140 * tt) > 0.2 ? 1 : 0.4; add(s0 + i, (rnd() - 0.5) * 0.2 * c * Math.min(1, tt / 0.02) * Math.min(1, (n / SR - tt) / 0.06), 0); } }
{ const s0 = Math.floor((T_TEAR + 0.3) * SR), n = Math.floor(2.4 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.4) * Math.min(1, (n / SR - tt) / 0.8); add(s0 + i, Math.sin(2 * Math.PI * 55 * tt) * 0.025 * e, 0); } }
for (let t = T_UP + 0.35; t < T_GONE; t += 0.42) step(t, 0.03, -0.4);
{ const s0 = Math.floor(T_WHAT * SR), n = Math.floor(0.5 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, f = 700 - 400 * tt / 0.5; add(s0 + i, Math.sin(2 * Math.PI * f * tt) * 0.03 * Math.min(1, tt / 0.02) * Math.min(1, (0.5 - tt) / 0.1), 0.3); } }
typing(0.05, 29, 32); typing(0.95, 30, 32); typing(T_H3, 24, 32); typing(T_H4, 22, 32);
tone(T_TAG, 1200, 0.06, 0.02, 0.3, 0.001, 40); tone(T_TAG + 0.12, 1600, 0.06, 0.015, 0.3, 0.001, 40);
click(T_TAP, 0.06, 0.3); tone(T_TAP, 1500, 0.08, 0.02, 0.3, 0.001, 30);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.3, 1.4));
