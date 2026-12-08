// ---- "came home early": quiet house (room tone, fridge hum), front door open/close + his steps in the hall, paper rustle of the flowers; from the kitchen: soft spoon clinks on the bowl, two warm laughs; it stops him: music drops out, a single low note, tear; steps in, rustle, warm chord + heart bells on the hug; typing; FOLLOW: card flip + tap + bells ----
const T_IN = 0.3, T_DOORW = 3.6, T_LOOK = 4.2, T_WIPE = 6.9, T_LAUGH = 7.9, T_DROP = 9.8, T_TEAR = 10.4, T_WALK = 11.4, T_ARR = 12.3, T_GIVE = 12.6, T_HUG = 13.4, T_HEART = 13.7, T_L2 = 14.8, T_L3 = 15.9, T_CTA = 16.9, T_SIG = 17.4, T_TAP = 18.6;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, (lp * 0.06 + 0.004 * Math.sin(2 * Math.PI * 60 * t)) * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
noise(0.05, 0.4, 0.03, 0.5, 0.2, (p) => Math.sin(Math.PI * p)); thump(0.5, 0.03, 70, 0.5);
for (let t = T_IN + 0.3; t < T_DOORW; t += 0.45) step(t, 0.016, 0.3);
for (let t = T_WALK + 0.1; t < T_ARR; t += 0.42) step(t, 0.014, 0);
const rustle = (t, d, g, pan) => noise(t, d, g, pan, 0.4, (p) => Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(p * 50)));
rustle(0.6, 0.4, 0.015, 0.3); rustle(T_DROP, 0.4, 0.02, 0); rustle(T_GIVE, 0.6, 0.025, 0);
for (let t = 1.3 * Math.ceil(T_LOOK / 1.3) + 0.25; t < T_GIVE; t += 1.3) { tone(t, 2900, 0.12, 0.01, -0.2, 0.001, 30); tone(t + 0.02, 3600, 0.08, 0.006, -0.2, 0.001, 35); }
const laugh = (t, f, g, pan) => { for (let k = 0; k < 4; k++) { tone(t + k * 0.16, f * (1 - 0.04 * k), 0.12, g, pan, 0.01, 18); noise(t + k * 0.16, 0.1, g * 0.4, pan, 0.3, (p) => Math.sin(Math.PI * p)); } };
laugh(3.2, 420, 0.008, -0.4); laugh(T_LAUGH, 380, 0.014, -0.2); laugh(T_LAUGH + 0.15, 520, 0.012, 0.1);
[[0, 57], [0.6, 60], [1.2, 64], [1.8, 62]].forEach(([d, m]) => bell(T_LOOK + 0.4 + d, m, 0.012, 0, 2.4));
tone(T_DROP, 98, 1.6, 0.03, 0, 0.05, 2);
tone(T_TEAR + 0.8, 1800, 0.1, 0.006, 0, 0.001, 40);
[[0, 60], [0.05, 64], [0.1, 67], [0.15, 72]].forEach(([d, m]) => bell(T_HUG + d, m, 0.018, 0, 2.2));
[[0, 76], [0.12, 80], [0.24, 83]].forEach(([d, m]) => bell(T_HEART + 0.2 + d, m, 0.02, 0, 1.6));
typing(T_L2, 26, 26); typing(T_L3, 37, 30);
sweep(T_CTA - 0.1, 0.9, 0.04, 0, 0.04, 0.4);
noise(T_SIG - 0.1, 0.15, 0.02, 0, 0.6, (p) => Math.sin(Math.PI * p));
click(T_TAP, 0.06, 0.1);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
