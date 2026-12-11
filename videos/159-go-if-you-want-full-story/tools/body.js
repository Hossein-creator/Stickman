        // ---------- "go if you want: the full story" (LONG FORMAT 82 s, user 2026-12-11 "videos länger als 1 minute"). 6 acts in one kitchen with camera moves + day cuts: 1 DAY 1/46/312/313 she serves, he points at the door "GO IF YOU WANT." / 2 11:47 PM she waits with candle dinner, he comes home on his phone "GO IF YOU WANT.", she blows the candle out / 3 ONE DAY key on the table, she goes, door slams, "...WAIT." / 4 DAY 2/9/30 WITHOUT HER plates pile up, he sets her plate by habit, texts "COME BACK." DELIVERED / 5 DAY 31 knock, she is back for her box (red scarf), "PLEASE. STAY." → "THE HIGHWAY'S RIGHT THERE. YOU TOLD ME WHERE IT WAS." / 6 "SHE FINALLY TOOK HIS ADVICE." + follow note on the door. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 0.85, PX = 16;
        const G = 700, JX = 470, TBY = G - 150, SEAT = G - 126, XH = JX - 150, XS = JX + 120, DX = 1020, DW = 130;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- timeline (82 s, 6 acts) ----------
        const DAYS = [0, 3.2, 6.4, 9.6];
        const A2 = 13.0, A3 = 27.2, A4 = 40, D9 = 44, D30 = 48, A5 = 56, A6 = 72;
        const T_KEY = 28.2, T_TURN = 31.0, T_SLAM = 33.5, T_WAIT = 34.4;
        const T_KNOCK = 56.8, T_IN = 59.8, T_BOX = 63.0, T_OUT2 = 69.5;
        const T_H3 = 72.6, T_TAG = 76.5, T_TAP = 77.6;
        const HER0 = JX + 190, CHS = JX + 220, BOXP = [975, G];
        const BUBS = [
          [0.6, 1.9, "him", "GO IF YOU WANT."], [3.8, 1.9, "him", "THE HIGHWAY'S RIGHT THERE."], [7.0, 1.9, "him", "THE DOOR'S NOT LOCKED."], [10.2, 1.9, "him", "NOBODY'S STOPPING YOU."],
          [19.0, 1.8, "her", "I MADE DINNER."], [21.2, 1.9, "him", "GO IF YOU WANT."],
          [28.6, 2.0, "him", "GO IF YOU WANT."], [T_WAIT, 2.2, "him", "...WAIT.", "#ff3b30"],
          [61.4, 1.8, "him", "YOU CAME BACK."], [64.0, 2.0, "him", "PLEASE. STAY."],
          [66.2, 1.9, "her", "THE HIGHWAY'S RIGHT THERE."], [68.3, 2.2, "her", "YOU TOLD ME WHERE IT WAS.", "#ff3b30"],
        ];
        const LABELS = [[0, "DAY 1"], [3.2, "DAY 46"], [6.4, "DAY 312"], [9.6, "DAY 313"], [A2, "11:47 PM"], [A3, "ONE DAY", 1], [A4, "DAY 2 WITHOUT HER", 1], [D9, "DAY 9 WITHOUT HER", 1], [D30, "DAY 30 WITHOUT HER", 1], [A5, "DAY 31"], [A6, ""]];
        const CUTS = [3.2, 6.4, 9.6, A2, A3, A4, D9, D30, A5];
        const Y0 = 650;
        const clip = svgEl("clipPath", { id: "clipM" }, SVG.querySelector("defs"));
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
        const g = svgEl("g", { transform: `translate(${PX} ${Y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
        const inner = svgEl("g", { "clip-path": "url(#clipM)" }, g);
        const W = svgEl("g", {}, inner);
        svgEl("rect", { x: -400, y: PY0 - 300, width: PW + 800, height: PY1 - PY0 + 600, fill: "url(#wallG)" }, W);
        svgEl("rect", { x: -400, y: G, width: PW + 800, height: 400, fill: "#17120d" }, W);
        svgEl("path", { d: `M-400 ${G} L${PW + 400} ${G}`, stroke: "#000", "stroke-width": 5 }, W);
        svgEl("rect", { x: 620, y: 200, width: 240, height: 170, fill: "#0e1424", stroke: "#000", "stroke-width": 6 }, W);
        svgEl("path", { d: "M620 320 L860 300 M620 345 L860 322", stroke: "#3a4250", "stroke-width": 4 }, W);
        const cars = [0, 1].map(() => svgEl("circle", { r: 5, fill: "#ffd27a", opacity: 0.9 }, W));
        svgEl("path", { d: "M740 200 L740 370 M620 285 L860 285", stroke: "#000", "stroke-width": 5 }, W);
        // wall clock
        svgEl("circle", { cx: 200, cy: 260, r: 38, fill: "#e8e2d4", stroke: "#000", "stroke-width": 6 }, W);
        const hHand = svgEl("path", { stroke: "#000", "stroke-width": 5, "stroke-linecap": "round" }, W);
        const mHand = svgEl("path", { stroke: "#000", "stroke-width": 3.5, "stroke-linecap": "round" }, W);
        svgEl("path", { d: `M${JX} ${PY0 - 300} L${JX} 210`, stroke: "#1a1a1a", "stroke-width": 5 }, W);
        const shade = svgEl("path", { d: `M${JX - 46} 250 L${JX + 46} 250 L${JX + 24} 210 L${JX - 24} 210 Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, W);
        const glow = svgEl("circle", { cx: JX, cy: 380, r: 420, fill: "url(#lampG)", opacity: 0.55 }, W);
        const cglow = svgEl("circle", { cx: JX + 10, cy: TBY - 40, r: 220, fill: "url(#lampG)", opacity: 0 }, W);
        svgEl("rect", { x: DX, y: G - 270, width: DW, height: 270, fill: "#0b1020" }, W);
        svgEl("path", { d: `M${DX} ${G - 40} L${DX + DW} ${G - 60}`, stroke: "#3a4250", "stroke-width": 4 }, W);
        for (const [x, f] of [[XH, 1], [CHS, -1]]) {
          svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, W);
          svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, W);
          svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, W);
        }
        svgEl("rect", { x: JX - 140, y: TBY, width: 280, height: 18, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, W);
        for (const lx of [JX - 115, JX + 115]) svgEl("rect", { x: lx - 8, y: TBY + 18, width: 16, height: G - TBY - 18, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, W);
        const items = svgEl("g", {}, W);
        const figs = svgEl("g", {}, W);
        svgEl("rect", { x: DX + DW, y: PY0 - 300, width: 800, height: PY1 - PY0 + 700, fill: "#171920" }, W);
        svgEl("rect", { x: DX - 10, y: G - 282, width: DW + 20, height: 282, fill: "none", stroke: "#000", "stroke-width": 8 }, W);
        const leaf = svgEl("g", {}, W);
        svgEl("rect", { x: 0, y: G - 270, width: DW, height: 270, fill: "#5a3e28", stroke: "#000", "stroke-width": 6 }, leaf);
        svgEl("circle", { cx: DW - 22, cy: G - 135, r: 8, fill: "#d8b26a", stroke: "#000", "stroke-width": 3 }, leaf);
        const fx = svgEl("g", {}, W);
        const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
        const flash = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#000", opacity: 0 }, inner);
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);

        // ---------- props ----------
        const mkPlate = (dirty) => { const e = svgEl("g", { opacity: 0 }, items); svgEl("ellipse", { cx: 0, cy: -6, rx: 34, ry: 8, fill: dirty ? "#cfcabe" : "#e8e8e8", stroke: "#000", "stroke-width": 4 }, e); if (!dirty) svgEl("path", { d: "M-16 -12 C-10 -26 10 -26 16 -12", fill: "#c0703a", stroke: "#000", "stroke-width": 3 }, e); else svgEl("path", { d: "M-12 -8 L-4 -9 M6 -8 L12 -9", stroke: "#7a5a3a", "stroke-width": 3 }, e); return e; };
        const mkCup = () => { const e = svgEl("g", { opacity: 0 }, items); svgEl("rect", { x: -14, y: -30, width: 28, height: 30, rx: 4, fill: "#e8e8e8", stroke: "#000", "stroke-width": 4 }, e); svgEl("path", { d: "M14 -22 C26 -22 26 -8 14 -8", fill: "none", stroke: "#000", "stroke-width": 4 }, e); return e; };
        const at = (e, x, y, o) => { e.setAttribute("transform", `translate(${r1(x)} ${r1(y)})`); e.setAttribute("opacity", o ? 1 : 0); };
        const A1I = [mkPlate(), mkCup(), mkPlate(), mkCup()], A1X = [400, 455, 510, 565];
        const din = [mkPlate(), mkPlate()];
        const candle = svgEl("g", { opacity: 0 }, items);
        svgEl("rect", { x: -8, y: -44, width: 16, height: 44, fill: "#f2ead8", stroke: "#000", "stroke-width": 4 }, candle);
        const flame = svgEl("path", { d: "M0 -48 C-8 -58 -2 -70 0 -76 C2 -70 8 -58 0 -48 Z", fill: "#ffcf5a", stroke: "#000", "stroke-width": 2.5 }, candle);
        const smoke = svgEl("path", { d: "M0 -50 C-8 -66 8 -76 0 -94", fill: "none", stroke: "#888", "stroke-width": 3, opacity: 0 }, candle);
        const stack = Array.from({ length: 9 }, () => mkPlate(true));
        const plate2 = mkPlate(true);
        const key = svgEl("g", { opacity: 0 }, items);
        svgEl("circle", { cx: -10, cy: -8, r: 8, fill: "none", stroke: "#d8b26a", "stroke-width": 5 }, key);
        svgEl("path", { d: "M-2 -8 L20 -8 M14 -8 L14 -2 M19 -8 L19 -3", stroke: "#d8b26a", "stroke-width": 5, "stroke-linecap": "round" }, key);
        const box = svgEl("g", { opacity: 0 }, fx);
        svgEl("rect", { x: -38, y: -52, width: 76, height: 52, fill: "#b08a5a", stroke: "#000", "stroke-width": 5 }, box);
        svgEl("path", { d: "M-38 -40 L38 -40", stroke: "#000", "stroke-width": 3 }, box);
        const boxT = svgEl("text", { x: 0, y: -14, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11, fill: "#000", "text-anchor": "middle" }, box); boxT.textContent = "HER THINGS";
        const phone = svgEl("g", { opacity: 0 }, fx);
        svgEl("circle", { cx: 0, cy: 0, r: 40, fill: "url(#lampG)", opacity: 0.5 }, phone);
        svgEl("rect", { x: -9, y: -15, width: 18, height: 30, rx: 3, fill: "#9fd0ff", stroke: "#000", "stroke-width": 3 }, phone);
        const scarf = svgEl("path", { fill: "none", stroke: "#e0443a", "stroke-width": 12, "stroke-linecap": "round", opacity: 0 }, fx);

        // ---------- figures ----------
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); st.torso = 6; return st; };
        const seg = (t, a, b, x0, x1) => lerp(x0, x1, clamp((t - a) / (b - a), 0, 1));
        const HIDE = 1400;
        // where is he / which pose: returns [pose, facing]
        function himState(t) {
          const sitS = (x) => [sitPose(x, 1), 1];
          if (t < A2) return sitS(XH);
          if (t < A3) {
            if (t < 16.0) return [standOn(HIDE, -1, G), -1];
            if (t < 16.6) return [standOn(DX + DW / 2, -1, G), -1];
            if (t < 18.4) return [walkPose(seg(t, 16.6, 18.4, DX + DW / 2, 900), -1, t, 16.6), -1];
            if (t < 22.6) return [standOn(900, -1, G), -1];
            return [walkPose(seg(t, 22.6, 26.6, 900, -150), -1, t, 22.6), -1];
          }
          if (t < D30) return sitS(XH);
          if (t < A5) { const st = t < D30 + 0.5 ? mixPose(sitPose(XH, 1), standOn(XH + 20, 1, G), sm(t, D30, D30 + 0.5)) : t < D30 + 2.0 ? walkPose(seg(t, D30 + 0.5, D30 + 2.0, XH + 20, 760), 1, t, D30) : standOn(760, 1, G); return [st, 1]; }
          if (t < 57.6) return sitS(XH);
          if (t < 58.1) return [mixPose(sitPose(XH, 1), standOn(XH + 20, 1, G), sm(t, 57.6, 58.1)), 1];
          if (t < 59.7) return [walkPose(seg(t, 58.1, 59.7, XH + 20, 730), 1, t, 58.1), 1];
          return [standOn(730, 1, G), 1];
        }
        function herState(t) {
          if (t < A2) return [standOn(HER0, -1, G), -1];
          if (t < A3) { if (t > 18.6 && t < 22.4) { const k = sm(t, 18.6, 19.0) * (1 - sm(t, 22.0, 22.4)); return [mixPose(sitPose(CHS, -1), standOn(CHS + 10, -1, G), k), -1]; } return [sitPose(CHS, -1), -1]; }
          if (t < A4) { if (t < T_TURN) return [standOn(HER0, -1, G), -1]; return [walkPose(seg(t, T_TURN, T_SLAM - 0.3, HER0, DX + DW + 90), 1, t, T_TURN), 1]; }
          if (t < T_IN - 0.2) return [standOn(HIDE, -1, G), -1];
          if (t < 61.0) return [walkPose(seg(t, T_IN - 0.2, 61.0, DX + DW / 2, 950), -1, t, T_IN), -1];
          if (t < T_OUT2) return [standOn(950, -1, G), -1];
          return [walkPose(seg(t, T_OUT2, 71.3, 950, DX + DW + 90), 1, t, T_OUT2), 1];
        }
        const sayK = (t, who) => { let k = 0; for (const b of BUBS) if (b[2] === who) k = Math.max(k, hold(t, b[0] - 0.15, b[0] + b[1], 0.25)); return k; };
        function him(t) {
          const [st, f] = himState(t);
          const hx = st.hx;
          // pointing at the door on every line in act 1 + act 3
          let pk = 0; for (const b of BUBS) if (b[2] === "him" && (b[0] < A2 || (b[0] > A3 && b[0] < 30))) pk = Math.max(pk, hold(t, b[0] - 0.2, b[0] + 1.6, 0.25));
          pk = Math.max(pk, hold(t, 28.4, T_WAIT + 0.4, 0.3) * (1 - 0.7 * win(t, T_SLAM, T_WAIT)));
          reachTo(st, pk, [hx + 130, SEAT - 170], "a"); st.head = lerp(st.head, -14, pk * 0.5);
          // phone in hand in act 2 and day 30
          const ph = (t > 16.0 && t < 26.4) || (t > D30 + 2.0 && t < A5);
          if (ph) { reachTo(st, 1, [hx + 34 * f, st.hy - 120], "b"); st.head = lerp(st.head, 16, 1); }
          // act 4: stares at her empty spot, reaches a 2nd plate on day 9
          st.head = lerp(st.head, 22, hold(t, A4 + 0.5, D30, 0.5));
          reachTo(st, hold(t, D9 + 1.0, D9 + 2.0, 0.3), [JX + 90, TBY - 12], "a");
          st.head = lerp(st.head, -6, win(t, T_SLAM, T_WAIT));
          // act 5: hand out to her on "please"
          reachTo(st, hold(t, 63.8, 66.0, 0.3), [hx + 95, st.hy - 70], "a");
          st.head = lerp(st.head, 24, hold(t, 66.2, 71.0, 0.4));
          st.head = lerp(st.head, 26, win(t, A6 + 0.5, A6 + 1.5)); st.torso += 8 * win(t, A6 + 0.5, A6 + 1.5);
          return st;
        }
        function her(t) {
          const [st, f] = herState(t);
          DAYS.forEach((d, i) => { const k = hold(t, d - 0.3, d + 0.7, 0.3); reachTo(st, k, [A1X[i] + 10, TBY - 16]); st.torso += 18 * k; st.head = lerp(st.head, 26, hold(t, d + 1.0, d + 2.6, 0.3)); });
          // act 2: waiting, head on hand; stands to speak; sits, head down; blows the candle
          if (t > A2 && t < A3) { const w = 1 - hold(t, 18.4, 22.6, 0.4); reachTo(st, w * hold(t, A2, A3, 0.3), [CHS - 70, SEAT - 130], "b"); st.head = lerp(st.head, 18, w); st.head = lerp(st.head, 30, hold(t, 23.0, A3, 0.5)); st.torso += 14 * hold(t, 25.6, 26.4, 0.2); }
          const kk = hold(t, T_KEY - 0.4, T_KEY + 0.3, 0.3); reachTo(st, kk, [565, TBY - 10]); st.torso += 14 * kk;
          st.head = lerp(st.head, -6, hold(t, 29.8, T_TURN, 0.3));
          // act 5: picks up the box, holds it; points at the window on her line
          const bk = hold(t, T_BOX - 0.5, T_BOX + 0.3, 0.3); st.torso += 30 * bk;
          if (t > T_BOX) { reachTo(st, 1, [st.hx + 40 * f, st.hy - 60], "b"); }
          reachTo(st, hold(t, 66.0, 67.9, 0.3), [st.hx - 110, st.hy - 190], "a");
          return st;
        }
        const HF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, figs), her: makeFig(figs, "#ffffff", "#e0e0e0", true, "herM"), him: makeFig(figs, "#ffffff", "#e0e0e0", true, "himM") };
        const herFace = (t) => herState(t)[1], himFace = (t) => himState(t)[1];

        // bubbles
        const mkBub = () => { const b = svgEl("g", { opacity: 0 }, fx); const r = svgEl("rect", { x: 0, y: -40, width: 100, height: 50, rx: 14, fill: "#fff", stroke: "#000", "stroke-width": 5 }, b); const tl = svgEl("path", { d: "M-12 8 L-22 34 L10 8 Z", fill: "#fff", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, b); const cv = svgEl("rect", { x: -14, y: 2, width: 26, height: 7, fill: "#fff" }, b); const tx = svgEl("text", { x: 0, y: -8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 24, fill: "#000", "text-anchor": "middle" }, b); return { b, r, tl, cv, tx }; };
        const B = mkBub();
        const chat = svgEl("g", { opacity: 0 }, fx);
        svgEl("rect", { x: -80, y: -26, width: 160, height: 40, rx: 14, fill: "#2f7cf6", stroke: "#000", "stroke-width": 4 }, chat);
        const chatT = svgEl("text", { x: 0, y: 2, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 20, fill: "#fff", "text-anchor": "middle" }, chat); chatT.textContent = "COME BACK.";
        const delT = svgEl("text", { x: 70, y: 34, "font-family": "HFMono, monospace", "font-size": 13, fill: "#9aa", "text-anchor": "end" }, chat); delT.textContent = "DELIVERED";
        // follow note on the door
        const tag = svgEl("g", { opacity: 0 }, fx);
        svgEl("rect", { x: -58, y: -22, width: 116, height: 44, rx: 4, fill: "#ffe27a", stroke: "#000", "stroke-width": 4 }, tag);
        const tR = svgEl("rect", { x: -48, y: -14, width: 96, height: 28, rx: 14, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, tag);
        const tT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        const hand = svgEl("g", { opacity: 0 }, fx);
        svgEl("path", { d: "M0 0 L0 -34 C0 -42 12 -42 12 -34 L12 -14 L30 -10 C38 -8 38 4 34 12 L28 30 L4 30 Z", fill: "#fff", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, hand);
        const TAGP = [DX + DW / 2, G - 190];

        // camera: [t, fx, fy, z], each move eases over 1.4 s
        const CAM = [[0, 560, 470, 1.12], [2.5, 470, 470, 1.18], [A2, 640, 470, 1.15], [18.6, 720, 450, 1.25], [22.8, 520, 470, 1.08], [25.4, 640, 480, 1.3], [A3, 560, 470, 1.15], [T_TURN, 800, 470, 1.1], [T_WAIT - 0.6, 380, 460, 1.35], [37, 560, 470, 1.1],
          [A4, 430, 470, 1.25], [D9, 520, 470, 1.2], [D30, 740, 420, 1.3], [53, 740, 440, 1.45], [A5, 616, 456, 1.0], [T_IN, 880, 460, 1.2], [65.8, 900, 440, 1.32], [T_OUT2, 820, 460, 1.1], [A6, 616, 456, 1.0], [80, 616, 456, 1.0]];
        function cam(t) { let c = CAM[0].slice(1); for (const k of CAM) { if (t < k[0]) break; const q = sm(t, k[0], k[0] + 1.4); c = [lerp(c[0], k[1], q), lerp(c[1], k[2], q), lerp(c[2], k[3], q)]; } return c; }

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const day = label(0, Y0 + (PY1 - PY0) * PK + 40, 34, "#c8c8c8"); day.style.width = "1080px"; day.style.textAlign = "center";
        E("head").style.top = "345px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, Y0 + (PY1 - PY0) * PK + 100, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          const [cx, cy, z] = cam(t);
          W.setAttribute("transform", `translate(616 456) scale(${z.toFixed(4)}) translate(${r1(-cx)} ${r1(-cy)})`);
          cars.forEach((c, i) => { const p = ((t * 0.35 + i * 0.5) % 1); c.setAttribute("cx", r1(620 + 240 * p)); c.setAttribute("cy", r1(318 - 20 * p + i * 25)); });
          // clock: act 2 shows 11:47
          const hr = t >= A2 && t < A3 ? 11.78 + (t - A2) * 0.003 : 3 + t * 0.4, mn = (hr % 1) * 60;
          hHand.setAttribute("d", `M200 260 L${r1(200 + 20 * Math.sin(hr / 12 * 2 * Math.PI))} ${r1(260 - 20 * Math.cos(hr / 12 * 2 * Math.PI))}`);
          mHand.setAttribute("d", `M200 260 L${r1(200 + 30 * Math.sin(mn / 60 * 2 * Math.PI))} ${r1(260 - 30 * Math.cos(mn / 60 * 2 * Math.PI))}`);
          const hp2 = drawFig(HF.him, livePose(him, t, 1.3), himFace(t));
          const hf = herFace(t);
          const hp = drawFig(HF.her, livePose(her, t, 0.4), hf);
          HF.bun.setAttribute("cx", r1(hp.head[0] - 25 * hf)); HF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          scarf.setAttribute("opacity", t > T_IN - 0.3 ? 1 : 0); scarf.setAttribute("d", `M${r1(hp.head[0] - 22)} ${r1(hp.head[1] + 34)} L${r1(hp.head[0] + 22)} ${r1(hp.head[1] + 34)} M${r1(hp.head[0] + 8 * hf)} ${r1(hp.head[1] + 36)} L${r1(hp.head[0] - 6 * hf)} ${r1(hp.head[1] + 76)}`);
          // props
          A1I.forEach((e, i) => at(e, A1X[i], TBY, t > DAYS[i] + 0.3 && t < A2));
          at(din[0], 400, TBY, t > A2 && t < A3); at(din[1], 555, TBY, t > A2 && t < A3);
          at(candle, 478, TBY, t > A2 && t < A3);
          flame.setAttribute("opacity", t < 26.0 ? 1 : 0); flame.setAttribute("transform", `translate(0 0) scale(${(1 + 0.08 * Math.sin(t * 17)).toFixed(3)} 1)`);
          smoke.setAttribute("opacity", t > 26.0 ? (0.7 * (1 - win(t, 26.5, A3))).toFixed(3) : 0);
          cglow.setAttribute("opacity", t > A2 && t < 26.0 ? 0.55 : 0);
          const nStack = t < A4 ? 0 : t < D9 ? 2 : t < D30 ? 6 : 9;
          stack.forEach((e, i) => at(e, 400, TBY - i * 7, i < nStack));
          at(plate2, 555, TBY, t > D9 + 1.6 && t < D30);
          at(key, 565, TBY, t > T_KEY);
          // box: on the floor by the door from day 31, then in her hands
          if (t < T_BOX) at(box, BOXP[0], BOXP[1], t > A5 && t < T_BOX);
          else { const hd = hp.hands[1]; at(box, hd[0] - 10 * hf, hd[1] + 30, t < 71.3); }
          // phone in his hand
          const ph = (t > 16.0 && t < 26.4) || (t > D30 + 2.0 && t < A5);
          phone.setAttribute("opacity", ph ? 1 : 0); phone.setAttribute("transform", `translate(${r1(hp2.hands[1][0])} ${r1(hp2.hands[1][1] - 6)})`);
          chat.setAttribute("opacity", t > 50.5 && t < A5 ? sm(t, 50.5, 50.8).toFixed(3) : 0);
          chat.setAttribute("transform", `translate(${r1(hp2.hands[1][0] + 40)} ${r1(hp2.hands[1][1] - 90)})`);
          delT.setAttribute("opacity", t > 51.6 ? 1 : 0);
          // door
          let op = 0; for (const [a, b] of [[16.2, 17.4], [32.3, T_SLAM], [T_IN - 0.4, 61.4], [69.9, 71.6]]) op = Math.max(op, win(t, a, a + 0.35) * (1 - win(t, b - (b === T_SLAM ? 0.12 : 0.3), b)));
          let jig = 0; for (const k of [T_KNOCK, T_KNOCK + 0.4, T_KNOCK + 0.8]) jig += 3 * Math.sin(Math.PI * clamp((t - k) / 0.12, 0, 1));
          jig += 4 * Math.sin(Math.PI * clamp((t - T_SLAM) / 0.2, 0, 1));
          leaf.setAttribute("transform", `translate(${r1(DX + jig)} 0) scale(${(1 - 0.85 * op).toFixed(3)} 1)`);
          // bubbles
          let cur = null; for (const b of BUBS) if (t >= b[0] && t < b[0] + b[1]) cur = b;
          B.b.setAttribute("opacity", cur ? sm(t, cur[0], cur[0] + 0.12).toFixed(3) : 0);
          if (cur) {
            const sp = cur[2] === "him" ? hp2 : hp;
            const w = cur[3].length * 15.5 + 34;
            const bx = clamp(sp.head[0] + (cur[2] === "him" ? 1 : -1) * (w / 2 - 30), 60 + w / 2, 1170 - w / 2);
            const tlx = clamp(sp.head[0] - bx, -w / 2 + 30, w / 2 - 30);
            B.r.setAttribute("x", r1(-w / 2)); B.r.setAttribute("width", r1(w));
            B.tl.setAttribute("transform", `translate(${r1(tlx)} 0)`); B.cv.setAttribute("transform", `translate(${r1(tlx)} 0)`);
            B.tx.textContent = cur[3].slice(0, Math.floor((t - cur[0]) * 36) + 1); B.tx.setAttribute("fill", cur[4] || "#000");
            B.b.setAttribute("transform", `translate(${r1(bx)} ${r1(sp.head[1] - 78)})`);
          }
          // lighting per act
          let lamp = 0.55;
          if (t >= A2 && t < A3) lamp = 0.12; else if (t >= A4 && t < D9) lamp = 0.4; else if (t >= D9 && t < D30) lamp = 0.35 * (Math.sin(t * 23) > 0.6 ? 0.3 : 1); else if (t >= D30 && t < A5) lamp = 0.06; else if (t >= A6) lamp = 0.55 - 0.3 * win(t, A6, A6 + 2);
          glow.setAttribute("opacity", lamp.toFixed(3)); shade.setAttribute("fill", lamp < 0.2 ? "#5a5448" : "#f6dca0");
          const nite = (t >= A2 && t < A3) || (t >= D30 && t < A5) ? 0.4 : t >= A4 && t < D30 ? 0.18 : t > T_SLAM && t < A4 ? 0.2 * win(t, T_SLAM, T_SLAM + 1) : t >= A6 ? 0.25 * win(t, A6, A6 + 2) : 0;
          dark.setAttribute("opacity", nite.toFixed(3));
          let fl = 0; for (const d of CUTS) fl = Math.max(fl, win(t, d - 0.2, d - 0.04) * (1 - win(t, d + 0.02, d + 0.18)));
          flash.setAttribute("opacity", (0.95 * fl).toFixed(3));
          let lb = LABELS[0]; for (const l of LABELS) if (t >= l[0] - 0.04) lb = l;
          day.textContent = lb[1]; day.style.color = lb[2] ? "#ff6a60" : "#c8c8c8";
          // follow note + tap
          const dq = sm(t, T_TAG, T_TAG + 0.35), tapped = t > T_TAP;
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("transform", `translate(${TAGP[0]} ${r1(lerp(TAGP[1] - 120, TAGP[1], dq * dq))}) rotate(${r1(-8 * (1 - dq) + 3 * Math.sin((t - T_TAG) * 6) * (1 - win(t, T_TAG + 0.3, T_TAG + 1)))}) scale(${(1.4 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 12 : 15);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          const hq = hold(t, T_TAP - 0.4, T_TAP + 0.5, 0.25);
          hand.setAttribute("opacity", hq.toFixed(3));
          hand.setAttribute("transform", `translate(${r1(TAGP[0] - 4)} ${r1(TAGP[1] + 62 + 50 * (1 - hq) - 8 * win(t, T_TAP - 0.08, T_TAP))}) scale(1.3)`);

          const L1 = "\"GO IF YOU WANT.\"", L2 = "HE SAID IT FOR 313 DAYS.", L3 = "SHE FINALLY TOOK HIS ADVICE.";
          const ty = (s, t0) => s.slice(0, Math.max(0, Math.floor((t - t0) * 32)));
          E("head").innerHTML = `<div>${ty(L1, 0.05)}&nbsp;</div><div style="color:#c8c8c8">${ty(L2, 0.7)}&nbsp;</div><div style="color:#ff6a60">${ty(L3, T_H3)}&nbsp;</div>`;
          tom.textContent = "THE FULL STORY".slice(0, Math.max(0, Math.floor((t - 0.4) * 28))) && t < 3 ? "THE FULL STORY".slice(0, Math.max(0, Math.floor((t - 0.4) * 28))) : "";
          fade.style.opacity = win(t, DUR - 0.4, DUR - 0.02).toFixed(3);
        }
        window.__timelines = window.__timelines || {};
        const tl = gsap.timeline({ paused: true });
        const clock = { t: 0 };
        tl.to(clock, { t: DUR, duration: DUR, ease: "none", onUpdate: () => render(clock.t) }, 0);
        window.__timelines["main"] = tl;
        render(0);
        tl.seek(0);
      })();
    </script>
  </body>
</html>
