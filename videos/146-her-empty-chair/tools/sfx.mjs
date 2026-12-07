// ---- "her empty chair": hushed hall (room tone, a cough), his steps on the stage, rose laid down (soft rustle); his song = a slow, simple bell melody (no voice), warmer and fuller in the sepia flashback, thinner after; judges sniff-free silence, then applause swells when they stand; FOLLOW: screen whoosh + button press + bells ----
const T_IN = 0.3, T_AR = 2.0, T_ROSE = 2.7, T_SING = 3.9, T_FB0 = 5.4, T_FB1 = 7.8, T_PAST = 8.4, T_TEARS = 9.6, T_STAND = 11.2, T_PICK = 12.4, T_UPL = 13.2;
const T_L2 = 14.0, T_L3 = 15.0, T_CTA = 15.8, T_SIG = 16.3, T_TAP = 17.5;
{ let lp = 0; for (let i = 0; i < N; i++) { const t = i / SR; lp += (rnd() * 0.5 - lp) * 0.004; add(i, lp * 0.07 * Math.min(1, t / 0.5) * (1 - smooth(t, DUR - 0.8, DUR)), 0); } }
noise(1.1, 0.12, 0.012, 0.6, 0.3, (p) => Math.exp(-p * 5));
for (let t = T_IN + 0.1; t < T_AR; t += 0.45) step(t, 0.022, -0.2);
for (let k = 0; k < 4; k++) noise(T_ROSE + k * 0.05, 0.06, 0.015, 0.2, 0.5, (p) => Math.sin(Math.PI * p));
// melody: MIDI notes, one every 0.6 s
const MEL = [64, 67, 69, 67, 64, 62, 60, 62, 64, 67, 72, 71, 69, 67, 69, 64];
MEL.forEach((m, i) => { const t = T_SING + 0.3 + i * 0.6; if (t > T_STAND) return; const fb = t > T_FB0 && t < T_FB1; bell(t, m, fb ? 0.02 : 0.014, -0.1, 1.6); if (fb) bell(t, m - 12, 0.012, 0.1, 2.0); if (i % 2 === 0) tone(t, 440 * Math.pow(2, (m - 81) / 12), 0.9, fb ? 0.012 : 0.007, 0, 0.05, 3); });
{ const s0 = Math.floor(T_FB0 * SR), n = Math.floor((T_FB1 - T_FB0) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.5) * Math.min(1, (n / SR - tt) / 0.5); add(s0 + i, (Math.sin(2 * Math.PI * 131 * tt) + 0.5 * Math.sin(2 * Math.PI * 196 * tt)) * 0.008 * e, 0); } }
tone(T_PAST, 98, 1.6, 0.02, 0, 0.1, 2);
// applause
{ const s0 = Math.floor(T_STAND * SR), n = Math.floor((T_CTA + 0.6 - T_STAND) * SR); for (let i = 0; i < n; i++) { const tt = i / SR, e = Math.min(1, tt / 0.8) * Math.min(1, (n / SR - tt) / 0.8); add(s0 + i, (rnd() * (0.5 + 0.5 * Math.abs(Math.sin(tt * 37)))) * 0.03 * e, rnd() * 0.3); } }
for (let t = T_STAND + 0.3; t < T_CTA; t += 0.11) click(t, 0.01 + 0.006 * Math.abs(rnd()), rnd() * 0.6);
[[0, 72], [0.15, 76], [0.3, 79]].forEach(([d, m]) => bell(T_UPL + 0.2 + d, m, 0.016, 0, 1.8));
typing(T_L2, 14, 26); typing(T_L3, 19, 26);
sweep(T_CTA - 0.1, 1.0, 0.04, 0, 0.04, 0.4);
sweep(T_SIG - 0.2, 0.5, 0.03, 0, 0.2, 0.6);
click(T_TAP, 0.07, 0.1); tone(T_TAP, 300, 0.15, 0.03, 0.1, 0.002, 20);
[[0.1, 84], [0.17, 88], [0.24, 91]].forEach(([d, m]) => bell(T_TAP + d, m, 0.024, 0.1, 1.4));
