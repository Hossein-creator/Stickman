// ---- "love is a book. #50": quiet kitchen; top: pen scratches from both, book closes (soft thud), warm chord + bells; bottom: page RIPS, crumples, paper ball lands, her pen scratches, page turns, low drone; typing; FOLLOW: ribbon slide + tap + bells ----
const TW = [[0.4, 1.4], [1.5, 2.5]], T_CLOSE = 2.6, T_GLOW = 3.1, T_HEART = 3.5, CYC = [0.0, 2.2, 4.4], T_SAD = 6.3, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.5; t < 12; t += 1.0) tone(t, 2400, 0.02, 0.004, 0.5, 0.001, 80);
const scratch = (a, b, g, pan) => { for (let t = a; t < b; t += 0.09) noise(t, 0.06, g, pan, 0.7, (p) => Math.sin(Math.PI * p)); };
TW.forEach(([a, b], i) => scratch(a + 0.1, b - 0.1, 0.02, i ? 0.25 : -0.25));
thump(T_CLOSE + 0.45, 0.04, 90, 0);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, 0, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, 0, 1.6));
CYC.forEach((c, i) => {
  noise(c + 0.3, 0.22, 0.09, -0.2, 0.55, (p) => (p < 0.1 ? p * 10 : 1) * (1 - p * 0.6));
  for (let j = 0; j < 6; j++) noise(c + 0.6 + j * 0.03, 0.03, 0.035, -0.3, 0.4, (p) => Math.exp(-p * 4));
  thump(c + 1.2, 0.025, 120, -0.5);
  if (i < 2) { scratch(c + 1.05, c + 1.8, 0.018, 0.3); noise(c + 1.85, 0.3, 0.03, 0.1, 0.25, (p) => Math.sin(Math.PI * p)); }
});
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor(3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 20, 30); typing(T_H3, 26, 30);
sweep(T_TAG, 0.5, 0.025, 0, 0.2, 0.6);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
