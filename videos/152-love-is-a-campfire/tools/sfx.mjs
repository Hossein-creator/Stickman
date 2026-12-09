// ---- "love is a campfire": night woods (crickets, soft wind); fire crackle that grows with each stick; stick whoosh + thunk + flare per toss; warm chord + heart bells; bottom: her tosses, an empty grab (dry scrape), a hopeful note, crackle dying into a hiss, low drone, wind gets colder, his steps; typing; FOLLOW: whoosh + stick slide + sizzle + tap + bells ----
const TP = [1.5, 2.8, 4.1], T_WARM = 5.2, T_HEART = 6.8, BP = [1.5, 2.8], T_DRY = 3.9, T_ASK = 5.0, T_SAD = 6.4, T_UP = 8.8, T_WALK = 9.4, T_GONE = 11.2, T_H2 = 9.6, T_H3 = 10.8, T_CTA = 12.6, T_TAG = 13.0, T_TOAST = 13.8, T_TAP = 14.9;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.003; add(i, lp * 0.08 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
for (let t = 0.3; t < 12; t += 0.55) { tone(t, 4200, 0.03, 0.003, 0.6, 0.001, 90); tone(t + 0.06, 4200, 0.03, 0.003, 0.6, 0.001, 90); }
// crackle: density follows fire size
const fireTop = (t) => 0.42 + 0.2 * smooth(t, TP[0] + 0.35, TP[0] + 0.9) + 0.2 * smooth(t, TP[1] + 0.35, TP[1] + 0.9) + 0.3 * smooth(t, TP[2] + 0.35, TP[2] + 0.9);
for (let t = 0.1; t < T_CTA + 3; t += 0.05) if (rnd() < 0.25 * fireTop(t)) noise(t, 0.012, 0.03 * fireTop(t), -0.3, 0.8, (p) => Math.exp(-p * 6));
const fireBot = (t) => (0.42 + 0.16 * smooth(t, BP[0] + 0.35, BP[0] + 0.9) + 0.16 * smooth(t, BP[1] + 0.35, BP[1] + 0.9)) * (1 - 0.97 * smooth(t, T_SAD, T_GONE - 0.6));
for (let t = 0.1; t < T_GONE; t += 0.05) if (rnd() < 0.25 * fireBot(t)) noise(t, 0.012, 0.025 * fireBot(t), 0.3, 0.8, (p) => Math.exp(-p * 6));
const toss = (t, g, pan) => { sweep(t, 0.35, g, pan, 0.2, 0.5); wood(t + 0.38, g * 0.8, pan); noise(t + 0.4, 0.6, g * 0.5, pan, 0.3, (p) => Math.sin(Math.PI * p)); };
TP.forEach((t, i) => { toss(t, 0.02, -0.3); tone(t + 0.5, [523, 587, 659][i], 0.4, 0.01, -0.3, 0.003, 8); });
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_WARM + d, m, 0.016, -0.2, 2.0));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + d, m, 0.02, -0.2, 1.6));
BP.forEach((t) => toss(t, 0.018, 0.3));
noise(T_DRY, 0.3, 0.015, 0.3, 0.35, (p) => Math.sin(Math.PI * p));
tone(T_ASK + 0.3, 392, 0.8, 0.01, 0.3, 0.05, 3);
noise(T_SAD + 2.5, 2.5, 0.012, 0.3, 0.6, (p) => Math.sin(Math.PI * p));
{ const s0 = Math.floor(T_SAD * SR), n = Math.floor((T_GONE + 0.5 - T_SAD) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.6) * Math.min(1, (n / SR - tt) / 1.0); add(s0 + i, (Math.sin(2 * Math.PI * 49 * tt) + 0.3 * Math.sin(2 * Math.PI * 98 * tt)) * 0.03 * e, 0); } }
noise(T_UP, 0.35, 0.03, -0.4, 0.15, (p) => Math.sin(Math.PI * p));
for (let t = T_WALK + 0.1; t < T_GONE; t += 0.42) step(t, 0.016, -0.4);
typing(T_H2, 20, 30); typing(T_H3, 17, 30);
sweep(T_CTA - 0.1, 0.9, 0.04, 0, 0.04, 0.4);
sweep(T_TAG, 0.5, 0.025, -0.2, 0.2, 0.5);
noise(T_TOAST, 0.9, 0.015, 0, 0.7, (p) => Math.sin(Math.PI * p));
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
