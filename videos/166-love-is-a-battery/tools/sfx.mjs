// ---- "love is a battery. #52": quiet kitchen; top: two crank ratchets + rising charge hum, warm chord + bells; bottom: her ratchet (faster when charging), charge hum up, drain = falling zaps into his phone, phone notification blips, empty-battery warning beeps, low drone; typing; FOLLOW: power-on hum + press + bells ----
const TC = [0.3, 2.6], T_GLOW = 2.8, T_HEART = 3.2, CHG = [[1.0, 2.0], [3.0, 3.8], [4.8, 5.2]], DRN = [[0.05, 1.0], [2.0, 3.0], [3.8, 4.8], [5.2, 6.0]], T_SAD = 6.4, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_TAP = 10.2;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.3) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
const ratchet = (a, b, rate, g, pan) => { for (let t = a; t < b; t += 1 / rate) noise(t, 0.012, g, pan, 0.8, (p) => Math.exp(-p * 6)); };
ratchet(TC[0], TC[1], 9, 0.03, -0.3); ratchet(TC[0] + 0.05, TC[1], 9, 0.03, 0.3);
const hum = (a, b, f0, f1, g, pan) => { const s0 = Math.floor(a * SR), n = Math.floor((b - a) * SR); let ph = 0; for (let i = 0; i < n; i++) { const p = i / n; ph += 2 * Math.PI * (f0 + (f1 - f0) * p) / SR; add(s0 + i, Math.sin(ph) * g * Math.sin(Math.PI * p), pan); } };
hum(TC[0], TC[1], 180, 420, 0.012, 0);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_GLOW + d, m, 0.018, 0, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, 0, 1.6));
ratchet(0, 5.95, 9, 0.022, 0.35);
CHG.forEach(([a, b]) => { ratchet(a, b, 14, 0.02, 0.35); hum(a, b, 200, 320, 0.01, 0.3); });
DRN.forEach(([a, b]) => { hum(a, b, 400, 160, 0.012, -0.3); for (let t = a + 0.1; t < b; t += 0.25) tone(t, 1600 - 600 * ((t - a) / (b - a)), 0.05, 0.008, -0.4, 0.001, 50); tone(b - 0.05, 1900, 0.06, 0.012, -0.5, 0.001, 40); });
for (let t = 6.05; t < 8.5; t += 0.4) tone(t, 880, 0.08, 0.014, 0, 0.002, 30);
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor(3 * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
typing(T_H2, 21, 30); typing(T_H3, 20, 30);
hum(T_TAG, T_TAG + 0.4, 220, 520, 0.012, 0);
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
