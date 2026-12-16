        //#include rig3
        // ---------- "the car door" (STORY 20-30 s, 2026-12-15b rules: replaces 173 LANES, TWIST, 60 fps): night street, his red car at the curb. DAY 1 he opens her door, she smiles "THANK YOU ♥", heart. DAY 30 she gets in on her phone, never looks at him. DAY 90 he reaches for the handle, she pushes past "I CAN DO IT MYSELF.", opens it herself and slams it; his heart breaks. DAY 365 he sits behind the wheel, she walks up on her phone, pulls the handle: locked. She taps the glass "BABE?", the car drives off. On the curb: a note "YOU CAN DO IT YOURSELF." (her own words come back = twist). "SHE SAID SHE COULD DO IT HERSELF. / NOW SHE HAS TO." FOLLOW (≤1.5 s): the note flies up and turns into "+ FOLLOW", she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.85, PXs = 16, PYs = 640, LW = 1233, LH = 717, FY = 600;
        const HIM = "#5aa9ff", HER = "#ff7eb6", RED = "#ff3b30", CAR = "#b8433a";
        const C = [0, 5.5, 11.0, 16.5];
        const HINGE = 1010, DX0 = 835, HANDLE_Y = FY - 160;
        const XM = 790, XSEAT = 900, XIN = 935;
        const lampG = svgEl("radialGradient", { id: "lampG7", cx: 0.5, cy: 0.5, r: 0.5 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#ffd9a0", "stop-opacity": 0.5 }, lampG); svgEl("stop", { offset: 1, "stop-color": "#ffd9a0", "stop-opacity": 0 }, lampG);
        const cp = svgEl("clipPath", { id: "pcCD" }, defs);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, rx: 26 }, cp);
        const outer = svgEl("g", { transform: `translate(${PXs} ${PYs}) scale(${K})` }, SVG);
        const g = svgEl("g", { "clip-path": "url(#pcCD)" }, outer);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#121424" }, g);
        // skyline
        for (let i = 0; i < 9; i++) { const x = i * 150 - 20, h = 170 + ((i * 53) % 140); svgEl("rect", { x, y: FY - 60 - h, width: 130, height: h, fill: "#0c0e1a" }, g); for (let w = 0; w < 3; w++) if ((i + w) % 3) svgEl("rect", { x: x + 22 + w * 34, y: FY - 30 - h, width: 16, height: 22, fill: "#3a3420", opacity: 0.8 }, g); }
        svgEl("circle", { cx: 1080, cy: 110, r: 38, fill: "#e8e4d8", stroke: "#000", "stroke-width": 4, opacity: 0.85 }, g);
        // street lamp
        svgEl("path", { d: `M300 ${FY} L300 120 Q300 90 330 90 L380 90`, fill: "none", stroke: "#000", "stroke-width": 10 }, g);
        svgEl("path", { d: "M360 90 L400 90 L392 112 L368 112 Z", fill: "#ffcf6a", stroke: "#000", "stroke-width": 5 }, g);
        const glow = svgEl("circle", { cx: 380, cy: 300, r: 380, fill: "url(#lampG7)", opacity: 0.6 }, g);
        svgEl("rect", { x: 0, y: FY, width: LW, height: LH - FY, fill: "#1b1a22" }, g);
        svgEl("path", { d: `M0 ${FY} L${LW} ${FY}`, stroke: "#000", "stroke-width": 6 }, g);
        svgEl("rect", { x: 0, y: FY + 40, width: LW, height: 10, fill: "#2a2832" }, g);
        // the note lies on the curb (hidden behind the car until it drives off)
        const noteG = svgEl("g", {}, g);
        const note = svgEl("g", {}, noteG);
        const nR = svgEl("rect", { x: -150, y: -30, width: 300, height: 58, rx: 6, fill: "#f7f4ec", stroke: "#000", "stroke-width": 4 }, note);
        const nT = svgEl("text", { x: 0, y: 9, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 22, fill: "#d6336c", "text-anchor": "middle" }, note); nT.textContent = "YOU CAN DO IT YOURSELF.";
        const NOTEP = [930, FY - 26];
        // ---------- car ----------
        const carG = svgEl("g", {}, g);
        const puffs = Array.from({ length: 6 }, () => svgEl("circle", { r: 16, fill: "#5a5a66", opacity: 0 }, g));
        svgEl("path", { d: `M520 ${FY - 55} L520 ${FY - 150} Q526 ${FY - 186} 590 ${FY - 192} L690 ${FY - 196} L740 ${FY - 276} Q750 ${FY - 286} 780 ${FY - 286} L980 ${FY - 286} Q1004 ${FY - 286} 1020 ${FY - 264} L1070 ${FY - 196} L1150 ${FY - 188} Q1186 ${FY - 182} 1186 ${FY - 140} L1186 ${FY - 55} Z`, fill: CAR, stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, carG);
        svgEl("path", { d: `M712 ${FY - 198} L752 ${FY - 268} L820 ${FY - 268} L820 ${FY - 198} Z`, fill: "#1a2232", stroke: "#000", "stroke-width": 5 }, carG);
        svgEl("rect", { x: 1150, y: FY - 160, width: 30, height: 20, rx: 6, fill: "#ffe9a8", stroke: "#000", "stroke-width": 4 }, carG);
        svgEl("rect", { x: 522, y: FY - 160, width: 18, height: 22, rx: 4, fill: "#ff5a4a", stroke: "#000", "stroke-width": 4 }, carG);
        // interior seen through the open door
        svgEl("path", { d: `M${DX0} ${FY - 268} L1002 ${FY - 268} L1052 ${FY - 198} L1010 ${FY - 50} L${DX0} ${FY - 50} Z`, fill: "#0a0b12" }, carG);
        svgEl("rect", { x: 850, y: FY - 160, width: 70, height: 100, rx: 10, fill: "#3a3036", stroke: "#000", "stroke-width": 4 }, carG);
        const icp = svgEl("clipPath", { id: "carIn" }, defs);
        svgEl("path", { d: `M${DX0} ${FY - 268} L1002 ${FY - 268} L1052 ${FY - 198} L1010 ${FY - 50} L${DX0} ${FY - 50} Z` }, icp);
        const backFigs = svgEl("g", { "clip-path": "url(#carIn)" }, carG);
        const door = svgEl("g", {}, carG);
        svgEl("path", { d: `M${DX0} ${FY - 270} L1004 ${FY - 270} L1056 ${FY - 196} L1012 ${FY - 50} L${DX0} ${FY - 50} Z`, fill: "none", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, door);
        svgEl("path", { d: `M${DX0} ${FY - 200} L1052 ${FY - 200} L1012 ${FY - 50} L${DX0} ${FY - 50} Z`, fill: shade(CAR, 0.95), stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, door);
        const glass = svgEl("path", { d: `M${DX0 + 10} ${FY - 262} L1000 ${FY - 262} L1044 ${FY - 200} L${DX0 + 10} ${FY - 200} Z`, fill: "#8fb4d8", opacity: 0.18, stroke: "#000", "stroke-width": 4 }, door);
        svgEl("path", { d: `M${DX0 + 10} ${FY - 200} L1044 ${FY - 200}`, stroke: shade(CAR, 1.3), "stroke-width": 5 }, door);
        const handle = svgEl("rect", { x: DX0 + 14, y: HANDLE_Y - 7, width: 44, height: 14, rx: 7, fill: "#d8d8de", stroke: "#000", "stroke-width": 4 }, door);
        for (const wx of [640, 1070]) { svgEl("circle", { cx: wx, cy: FY - 46, r: 50, fill: "#111", stroke: "#000", "stroke-width": 6 }, carG); svgEl("circle", { cx: wx, cy: FY - 46, r: 22, fill: "#8a8a92", stroke: "#000", "stroke-width": 4 }, carG); }
        const figs = svgEl("g", {}, g);
        const fx = svgEl("g", {}, g);
        const dark = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#000", opacity: 0 }, g);
        const fx2 = svgEl("g", {}, g);
        svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 24, fill: "none", stroke: "#22263a", "stroke-width": 6 }, outer);

        function mkBub(parent) {
          const g2 = svgEl("g", { opacity: 0 }, parent);
          const rc = svgEl("rect", { y: -42, height: 64, rx: 20, fill: "#fff", stroke: "#0b0f1a", "stroke-width": 5 }, g2);
          const tx = svgEl("text", { x: 0, y: 4, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 38, fill: "#0b0f1a", "text-anchor": "middle" }, g2);
          return { g: g2, rc, tx };
        }
        function bub(b, txt, x, y, t, t0, d) {
          const on = t >= t0 && t < t0 + d;
          const a = on ? sm3(t, t0, t0 + 0.15) * (1 - sm3(t, t0 + d - 0.15, t0 + d)) : 0;
          if (!on) { b.g.setAttribute("opacity", 0); return; }
          const w = txt.length * 24 + 48;
          x = clamp(x, w / 2 + 20, LW - w / 2 - 20);
          b.g.setAttribute("opacity", a.toFixed(3));
          b.rc.setAttribute("x", r1(-w / 2)); b.rc.setAttribute("width", r1(w)); b.tx.textContent = txt;
          b.g.setAttribute("transform", `translate(${r1(x)} ${r1(y - 10 * (1 - sm3(t, t0, t0 + 0.2)))}) scale(${(0.85 + 0.15 * backOut((t - t0) / 0.25)).toFixed(3)})`);
        }
        const reach = (s, k, p, h = "a") => { s[h + "w"] = k; s[h + "tx"] = p[0]; s[h + "ty"] = p[1]; return s; };
        const pH = makeFig3(figs, HIM, "him"), pS = makeFig3(figs, HER, "her");
        const pS2 = makeFig3(backFigs, HER, "herIn"), pH2 = makeFig3(backFigs, HIM, "himIn");
        const bun = svgEl("circle", { r: 15, fill: HER, stroke: shade(HER, 0.35), "stroke-width": 5 }, pS.g);
        const bun2 = svgEl("circle", { r: 15, fill: HER, stroke: shade(HER, 0.35), "stroke-width": 5 }, pS2.g);
        const phone = svgEl("g", { opacity: 0 }, fx);
        svgEl("circle", { r: 46, fill: "url(#lampG7)", opacity: 0.6 }, phone);
        svgEl("rect", { x: -9, y: -15, width: 18, height: 30, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 3 }, phone);
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        const hm = svgEl("g", { opacity: 0 }, fx2);
        const hmH = svgEl("path", { d: HEART, fill: RED, stroke: "#000", "stroke-width": 5 }, hm);
        const cracks = ["M-2 -34 L6 -20 L-4 -8", "M-4 -8 L8 4 L-2 16", "M-2 16 L4 28 M-30 -30 L-18 -18 L-26 -6 M28 -28 L18 -14 L26 -2"].map((d) => svgEl("path", { d, fill: "none", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, hm));
        const shards = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: ["M0 0 L-20 -16 L-6 -24 Z", "M0 0 L18 -18 L6 -26 Z", "M0 0 L-22 8 L-12 18 Z", "M0 0 L20 8 L10 20 Z", "M0 0 L-8 18 L6 22 Z", "M0 0 L-4 -20 L12 -14 Z"][i], fill: RED, stroke: "#000", "stroke-width": 3, opacity: 0 }, fx2));
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: RED, stroke: "#000", "stroke-width": 2, opacity: 0 }, fx2));
        const knocks = Array.from({ length: 2 }, () => svgEl("path", { d: "M-14 -14 L-24 -24 M0 -18 L0 -32 M14 -14 L24 -24", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, fx2));
        const bubs = Array.from({ length: 3 }, () => mkBub(fx2));

        // ---------- beats (local time per chapter) ----------
        const chap = (t) => (t < C[1] ? 0 : t < C[2] ? 1 : t < C[3] ? 2 : 3);
        // DAY 1 / DAY 30: he opens, she walks in from the right, sits, he closes
        const SIT = [3.4, 2.4];
        // DAY 90
        const D9 = { reach: 1.2, say: 1.7, back: 2.2, walk: 2.5, open: 3.2, sit: 3.8, slam: 4.25, crack: 4.5, shat: 5.0 };
        // DAY 365
        const D3 = { pull: 2.1, tap: 3.1, babe: 3.2, drive: 4.4, look: 5.4 };
        const T_L2 = C[3] + 5.7, T_L3 = C[3] + 6.5, T_CTA = 23.7, T_TAP = 24.5, T_ASK = 25.0;
        const CTAP = [930, FY - 330];
        function doorOpen(t) {
          const ch = chap(t), s = t - C[ch];
          if (ch < 2) { const e = SIT[ch]; return sm3(s, 0.4, 1.1) * (1 - sm3(s, e + 1.2, e + 1.6)); }
          if (ch === 2) return sm3(s, D9.open, D9.open + 0.4) * (1 - sm3(s, D9.slam - 0.12, D9.slam));
          return 0;
        }
        const handleX = (o) => HINGE - (HINGE - DX0 - 36) * (1 - 0.8 * o);
        const driveX = (t) => { const p = clamp((t - C[3] - D3.drive) / 1.4, 0, 1); return 1700 * p * p; };
        function him(t) {
          const ch = chap(t), s = t - C[ch], o = doorOpen(t);
          if (ch === 3) return standOn(-400, 1, FY);
          let x = XM, st;
          if (ch < 2) {
            const e = SIT[ch];
            const back = walkD(s, 1.0, 1.7, 100), fwd = walkD(s, e + 0.4, e + 1.1, 160);
            x = XM - back + fwd;
            if (s > 1.0 && s < 1.7) st = walk3(XM, -1, back, FY);
            else if (s > e + 0.4 && s < e + 1.1) st = walk3(XM - 100, 1, fwd, FY);
            else st = standOn(x, 1, FY);
            const op = hold3(s, 0.15, 0.85, 0.2); if (op > 0) { reach(st, op, [handleX(o) + 20, HANDLE_Y]); st.torso += 12 * op; }
            const cl = hold3(s, e + 1.05, e + 1.7, 0.2); if (cl > 0) { reach(st, cl, [handleX(o) + 20, HANDLE_Y]); st.torso += 10 * cl; }
            if (ch === 0) st.head = lerp(st.head, -10, hold3(s, 2.2, 3.4, 0.3));
            else st.head = lerp(st.head, 24, sm3(s, e + 1.8, e + 2.4));
          } else {
            const bk = walkD(s, D9.back, D9.back + 0.6, 140);
            st = s > D9.back && s < D9.back + 0.6 ? walk3(XM, -1, bk, FY) : standOn(XM - bk, 1, FY);
            const rc = hold3(s, D9.reach, D9.back, 0.25); if (rc > 0) { reach(st, rc, [DX0 + 40, HANDLE_Y]); st.torso += 10 * rc; }
            st.head = lerp(st.head, 30, sm3(s, D9.crack, D9.shat));
            st.torso += 6 * sm3(s, D9.crack, D9.shat);
          }
          return st;
        }
        const himFace = (t) => { const ch = chap(t), s = t - C[ch]; if (ch < 2) return s > 1.0 && s < 1.7 ? -1 : 1; if (ch === 2) return s > D9.back && s < D9.back + 0.6 ? -1 : 1; return 1; };
        function holdPhone(s0, k) { reach(s0, k, [s0.hx + 34 * s0.__f, FY - 214], "b"); s0.head = lerp(s0.head, 28, k); return s0; }
        // her standing figure (in front of the car)
        function her(t) {
          const ch = chap(t), s = t - C[ch];
          let st;
          if (ch < 2) {
            const d = walkD(s, 0.3, 2.1, 1300 - XIN);
            st = s < 2.1 ? walk3(1300, -1, d, FY) : standOn(XIN, -1, FY);
            st.__f = -1;
            if (ch === 1) holdPhone(st, 1);
            else { st.head = lerp(st.head, -10, hold3(s, 2.1, 3.3, 0.3)); }
            const e = SIT[ch], cr = sm3(s, e - 0.5, e);
            if (cr > 0) st = mixPose(st, base({ hx: XIN - 20, hy: FY - 100, torso: 18, head: ch === 1 ? 26 : 0, ax: XIN - 60, ay: FY, bx: XIN - 10, by: FY }), cr);
          } else if (ch === 2) {
            const d1 = walkD(s, 0.2, 1.5, 300);
            if (s < 1.5) st = walk3(1300, -1, d1, FY);
            else if (s < D9.walk) st = standOn(1000, -1, FY);
            else if (s < D9.walk + 0.7) st = walk3(1000, -1, walkD(s, D9.walk, D9.walk + 0.7, 200), FY);
            else st = standOn(800, 1, FY);
            st.__f = s < D9.walk + 0.7 ? -1 : 1;
            holdPhone(st, 1 - hold3(s, 1.6, 3.1, 0.25));
            if (s > 1.5 && s < 3.1) st.head = lerp(st.head, -6, hold3(s, 1.6, 3.1, 0.25));
            const op = hold3(s, D9.open - 0.2, D9.open + 0.45, 0.2); if (op > 0) { reach(st, op, [handleX(doorOpen(t)) + 20, HANDLE_Y]); st.torso += 10 * op; }
            const cr = sm3(s, D9.sit - 0.4, D9.sit);
            if (cr > 0) st = mixPose(st, base({ hx: 880, hy: FY - 100, torso: 18, head: 20, ax: 840, ay: FY, bx: 900, by: FY }), cr);
          } else {
            const d = walkD(s, 0.2, 2.0, 880);
            st = s < 2.0 ? walk3(-100, 1, d, FY) : standOn(780, 1, FY);
            st.__f = 1;
            holdPhone(st, 1 - sm3(s, D3.pull - 0.3, D3.pull));
            const pl = hold3(s, D3.pull, D3.tap - 0.1, 0.2); if (pl > 0) { reach(st, pl, [DX0 + 30 - 6 * Math.max(0, Math.sin((s - D3.pull) * 22)), HANDLE_Y + 4]); st.torso += 10 * pl; st.head = lerp(st.head, 10, pl); }
            const tp = hold3(s, D3.tap, D3.drive + 0.2, 0.2); if (tp > 0) { const k = Math.max(0, Math.sin((s - D3.tap) * Math.PI * 4)); reach(st, tp, [850 + 10 * k * (s < D3.tap + 0.5 ? 1 : 0), FY - 236]); st.head = lerp(st.head, -6, tp); }
            const lk = sm3(s, D3.drive + 0.6, D3.drive + 1.2); st.head = lerp(st.head, -4, lk * (1 - sm3(s, D3.look, D3.look + 0.5)));
            st.head = lerp(st.head, 32, sm3(s, D3.look, D3.look + 0.5) * (1 - sm3(t, T_CTA, T_CTA + 0.3)));
            const tq = hold3(t, T_TAP - 0.35, T_TAP + 0.45, 0.25); if (tq > 0) { reach(st, tq, [CTAP[0] - 70, CTAP[1] + 30]); st.head = lerp(st.head, -10, tq); }
          }
          return st;
        }
        const herSeated = (t) => { const ch = chap(t); return ch < 3 && (t - C[ch]) > (ch < 2 ? SIT[ch] : D9.sit); };
        const seatPose = (ch) => base({ hx: XSEAT, hy: FY - 82, torso: 4, head: ch === 0 ? -6 : 24, ax: XSEAT + 70, ay: FY - 50, bx: XSEAT + 60, by: FY - 46 });

        // ---------- texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:250px;text-align:center;font-size:74px;color:#fff;letter-spacing:-0.01em"); T1.textContent = "HE OPENED HER DOOR.";
        const T2 = div("left:0;width:1080px;top:350px;text-align:center;font-size:44px;color:#d8e6ff;letter-spacing:-0.01em");
        const T3 = div("left:0;width:1080px;top:416px;text-align:center;font-size:82px;color:#ff3b30;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(255,59,48,0.5);opacity:0"); T3.textContent = "NOW SHE HAS TO.";
        const TAG = div("left:70px;top:1275px;font-size:40px;color:#ff6a60;letter-spacing:0.04em");
        const ASK = div("left:0;width:1080px;top:1340px;text-align:center;font-size:38px;color:#9fd8ff;opacity:0"); ASK.textContent = "WAS HE PETTY OR DID SHE EARN IT?";
        const cut = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", ""); cut.style.position = "absolute";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", ""); fade.style.position = "absolute";
        const DAYS = ["DAY 1", "DAY 30", "DAY 90", "DAY 365"];

        function render(t) {
          const ch = chap(t), s = t - C[ch], o = doorOpen(t), dv = driveX(t);
          carG.setAttribute("transform", `translate(${r1(dv)} ${r1(ch === 3 && s > D3.drive - 0.3 && s < D3.drive + 0.3 ? 2 * Math.sin(t * 60) : 0)})`);
          door.setAttribute("transform", `translate(${HINGE} 0) scale(${(1 - 0.8 * o).toFixed(3)} 1) translate(${-HINGE} 0)`);
          glass.setAttribute("opacity", (0.18 * (1 - o)).toFixed(3));
          // him outside (chapters 1-3) / at the wheel (DAY 365)
          pH.g.setAttribute("opacity", ch < 3 ? 1 : 0);
          const qh = drawFig(pH, livePose(him, t, 0.4), himFace(t));
          pH2.g.setAttribute("opacity", ch === 3 ? 1 : 0);
          if (ch === 3) { const sp = base({ hx: 985, hy: FY - 82, torso: 2, head: 0, ax: 1050, ay: FY - 50, bx: 1040, by: FY - 46 }); reach(sp, 1, [1060, FY - 200]); reach(sp, 1, [1050, FY - 190], "b"); drawFig(pH2, livePose(() => sp, t, 2.2), 1); }
          // her
          const seated = herSeated(t);
          pS.g.setAttribute("opacity", seated ? 0 : 1); pS2.g.setAttribute("opacity", seated ? 1 : 0);
          const hp = livePose(her, t, 1.4);
          const hf = hp.__f || (ch === 3 ? 1 : -1);
          const qs = drawFig(pS, hp, ch < 2 ? -1 : ch === 2 ? ((s < D9.walk + 0.7) ? -1 : 1) : 1);
          const sf = ch < 2 ? -1 : ch === 2 ? ((s < D9.walk + 0.7) ? -1 : 1) : 1;
          bun.setAttribute("cx", r1(qs.head[0] - 24 * sf)); bun.setAttribute("cy", r1(qs.head[1] - 18));
          if (seated) { const q2 = drawFig(pS2, livePose(() => seatPose(ch), t, 0.9), 1); bun2.setAttribute("cx", r1(q2.head[0] - 24)); bun2.setAttribute("cy", r1(q2.head[1] - 18)); }
          // phone in her hand
          const ph = !seated && (ch === 1 || (ch === 2 && !(s > 1.6 && s < 3.1)) || (ch === 3 && s < D3.pull - 0.2));
          phone.setAttribute("opacity", ph ? 1 : 0);
          if (ph) phone.setAttribute("transform", `translate(${r1(qs.hands[1][0])} ${r1(qs.hands[1][1] - 8)})`);
          // bubbles
          bub(bubs[0], "THANK YOU ♥", qs.head[0] - 40, qs.head[1] - 95, t, 2.2, 1.2);
          bub(bubs[1], "I CAN DO IT MYSELF.", qs.head[0] - 60, qs.head[1] - 95, t, C[2] + D9.say, 1.4);
          bub(bubs[2], "BABE?", qs.head[0] + 40, qs.head[1] - 95, t, C[3] + D3.babe, 1.0);
          knocks.forEach((k, j) => { const tk = C[3] + D3.tap + 0.125 + j * 0.25; const a = hold3(t, tk - 0.02, tk + 0.18, 0.04); k.setAttribute("opacity", a.toFixed(3)); k.setAttribute("transform", `translate(880 ${FY - 236}) rotate(90)`); });
          // DAY 1: little hearts; DAY 90: his heart cracks and shatters
          const love = ch === 0 ? hold3(s, 2.4, 3.6, 0.2) : 0;
          minis.forEach((h, i) => {
            let a = 0, x = 0, y = 0, sc = 1;
            if (love > 0) { const q = clamp((s - 2.4) / 1.2, 0, 1), an = (i / 10) * Math.PI * 2; a = love * (1 - q); x = (qs.head[0] + qh.head[0]) / 2 + Math.cos(an) * 90 * Math.sqrt(q); y = qs.head[1] - 80 + Math.sin(an) * 50 * Math.sqrt(q) - 40 * q; }
            if (t > T_TAP) { const q = clamp((t - T_TAP) / 1.2, 0, 1), an = (i / 10) * Math.PI * 2; a = 1 - q; x = CTAP[0] + Math.cos(an) * 170 * Math.sqrt(q); y = CTAP[1] + Math.sin(an) * 90 * Math.sqrt(q) - 40 * q; sc = 1.3 - 0.4 * q; }
            h.setAttribute("opacity", a.toFixed(3)); h.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) scale(${sc.toFixed(3)})`);
          });
          const hv = ch === 2 ? sm3(s, D9.slam, D9.slam + 0.3) * (1 - sm3(s, D9.shat, D9.shat + 0.05)) : 0;
          hm.setAttribute("opacity", hv.toFixed(3));
          hm.setAttribute("transform", `translate(${r1(qh.head[0])} ${r1(qh.head[1] - 110)}) scale(${(0.9 + 0.08 * Math.sin(t * 9)).toFixed(3)})`);
          cracks.forEach((c, i) => c.setAttribute("opacity", ch === 2 && s > D9.crack + i * 0.15 ? 1 : 0));
          shards.forEach((p, i) => { const q = ch === 2 ? clamp((s - D9.shat) / 0.9, 0, 1) : 0; const an = -Math.PI / 2 + (i - 2.5) * 0.5; p.setAttribute("opacity", q > 0 && q < 1 ? (1 - q).toFixed(3) : 0); p.setAttribute("transform", `translate(${r1(qh.head[0] + Math.cos(an) * 90 * q)} ${r1(qh.head[1] - 110 + Math.sin(an) * 40 * q + 160 * q * q)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          // exhaust
          puffs.forEach((p, j) => { const q = ch === 3 ? clamp((s - D3.drive + 0.3 - j * 0.12) / 0.9, 0, 1) : 0; p.setAttribute("opacity", q > 0 && q < 1 ? (0.6 * (1 - q)).toFixed(3) : 0); p.setAttribute("transform", `translate(${r1(510 + dv * 0.6 - 60 * q)} ${r1(FY - 70 - 30 * q)}) scale(${(1 + 1.6 * q).toFixed(3)})`); });
          // note → CTA
          noteG.setAttribute("opacity", ch === 3 && s > D3.drive + 0.35 ? 1 : 0);
          const c = sm3(t, T_CTA, T_CTA + 0.4), tapped = t > T_TAP;
          const nx = lerp(NOTEP[0], CTAP[0], c), ny = lerp(NOTEP[1], CTAP[1], c) - 60 * Math.sin(Math.PI * c);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          note.setAttribute("transform", `translate(${r1(nx)} ${r1(ny)}) rotate(${r1(lerp(-3, 0, c))}) scale(${((1 + 0.15 * backOut(c)) * pb).toFixed(3)})`);
          if (t > T_CTA + 0.2) { nT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; nT.setAttribute("font-size", 30); nR.setAttribute("fill", tapped ? RED : "#fff"); nT.setAttribute("fill", tapped ? "#fff" : RED); nR.setAttribute("stroke", RED); nR.setAttribute("rx", 28); }
          else { nT.textContent = "YOU CAN DO IT YOURSELF."; nT.setAttribute("font-size", 22); nR.setAttribute("fill", "#f7f4ec"); nT.setAttribute("fill", "#d6336c"); nR.setAttribute("stroke", "#000"); nR.setAttribute("rx", 6); }
          dark.setAttribute("opacity", (ch === 3 ? 0.28 * sm3(s, D3.drive + 0.6, D3.drive + 1.6) : 0).toFixed(3));
          glow.setAttribute("opacity", (0.6 - (ch >= 2 ? 0.15 : 0) - (ch === 3 ? 0.15 : 0)).toFixed(3));
          // chapter cuts
          let cv = 0; for (let i = 1; i < 4; i++) cv = Math.max(cv, 1 - clamp(Math.abs(t - C[i]) / 0.22, 0, 1));
          cut.style.opacity = cv.toFixed(3);
          TAG.textContent = DAYS[ch];
          TAG.style.opacity = sm3(s, 0.05, 0.3).toFixed(3);
          const L2a = "EVERY DAY. FOR A YEAR.", L2b = "SHE SAID SHE COULD DO IT HERSELF.";
          T2.textContent = t < T_L2 ? L2a.slice(0, Math.max(0, Math.floor((t - 0.3) * 30))) : L2b.slice(0, Math.max(0, Math.floor((t - T_L2) * 34)));
          T2.style.color = t < T_L2 ? "#d8e6ff" : "#ffffff";
          T3.style.opacity = sm3(t, T_L3, T_L3 + 0.3).toFixed(3);
          T3.style.transform = `scale(${(0.9 + 0.1 * backOut((t - T_L3) / 0.3)).toFixed(3)})`;
          ASK.style.opacity = sm3(t, T_ASK, T_ASK + 0.4).toFixed(3);
          fade.style.opacity = sm3(t, DUR - 0.35, DUR - 0.02).toFixed(3);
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
