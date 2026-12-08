// ---- "love is a jacket": winter night (wind, soft snow hiss); top: fabric rustle off, fabric drape, her open + pull rustle, warm chord, heart bells; bottom: same give, then his teeth-chatter ticks, wind rises, her steps crunching away in the snow, low drone; typing; FOLLOW: pop + pin click + tap + bells ----
const T_OFF = 1.4, T_ON = 2.2, T_PUT = 3.0, T_OPEN = 4.2, T_SHARE = 5.2, T_GLOW = 5.8, T_HEART = 7.2, T_COLD = 3.4, T_ASK = 4.6, T_SAD = 7.0, T_WALK = 9.2, T_GONE = 11.0, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.1, T_CLICK = 13.6, T_TAP = 14.9;
{ let lp = 0, lp2 = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.6 - lp) * 0.002; lp2 += (rnd() - lp2) * 0.05; const gust = 1 + 0.5 * Math.sin(t * 0.7) + 0.6 * smooth(t, T_SAD, T_GONE) * (1 - smooth(t, T_CTA, T_CTA + 1)); add(i, (lp * 0.12 * gust + lp2 * 0.006) * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const rustle = (t, d, g, pan) => noise(t, d, g, pan, 0.35, (p) => Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(p * 40)));
rustle(T_OFF - 0.2, 0.7, 0.03, -0.1); rustle(T_ON + 0.3, 0.6, 0.025, 0.1);
rustle(T_OPEN, 0.5, 0.03, 0.1); rustle(T_SHARE - 0.3, 0.6, 0.03, 0);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
for (let t = T_COLD + 0.5; t < T_SAD; t += 0.11) if (Math.sin(t * 3) > -0.2) click(t, 0.008, -0.2);
tone(T_ASK + 0.3, 392, 0.8, 0.01, 0.2, 0.05, 3);
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor((T_GONE + 0.5 - T_SAD) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
for (let t = T_WALK + 0.1; t < T_GONE; t += 0.42) { step(t, 0.012, 0.4); noise(t, 0.09, 0.012, 0.4, 0.5, (p) => Math.exp(-p * 4)); }
typing(T_H2, 23, 30); typing(T_H3, 31, 30);
sweep(T_CTA - 0.1, 0.9, 0.04, 0, 0.04, 0.4);
tone(T_TAG + 0.1, 880, 0.12, 0.02, 0, 0.002, 20);
click(T_CLICK, 0.05, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
