        // ---------- "the last slice" (ONE-SIDED LOVE, format 2, he loves, she ignores): a small kitchen table at night, a pizza box. DAY 1 one slice left, he gives it to her, she smiles. DAY 30 he gives it, she takes it without looking up from her phone. DAY 90 two slices, one each: she takes both, his hand grabs air. DAY 365 he brings the box, sets it down, looks at her, leaves; she opens the box without looking: empty. She looks up: his chair is empty. FOLLOW: the inside of the lid shows "+ FOLLOW", she taps it → red "FOLLOWING ✓". ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const beams = E("beams");
        const roomG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const tableG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const TX = 640, TY = FL - 155, HXS = TX - 150, SHX = TX + 150, SEAT = FL - 128;
        const HO = [TX + 18, TY - 56];
        const MOUTH = [SHX - 46, SEAT - 150];
        const C = [0, 5.0, 10.0, 15.0];
        const T_GIVE = 1.2, T_TAKE = 2.2, T_SMILE = 2.6, T_EAT = 3.3;
        const T_GIVE1 = 5.6, T_TAKE1 = 6.5, T_EAT1 = 6.9, T_C1 = 7.4;
        const T_B = 10.5, T_A = 12.0, T_C2 = 12.8;
        const T_HIN = 15.3, T_SET = 16.6, T_LOOKH = 17.2, T_C3 = 17.6, T_LEAVE = 18.4, T_HGONE = 20.8, T_OPEN = 21.4, T_LOOK = 22.3;
        const T_L2 = 23.6, T_L3 = 24.6;
        const T_CTA = 25.8, T_SIG = 26.2, T_TAP = 27.4;
        const chap = (s) => (s < C[1] ? 0 : s < C[2] ? 1 : s < C[3] ? 2 : 3);

        // ---------- kitchen ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#100e14", opacity: 1 }, backG);
        const cold = svgEl("rect", { x: -1400, y: -1400, width: 3400, height: 3400, fill: "#0c1428", opacity: 0 }, backG);
        svgEl("rect", { x: 200, y: FL - 620, width: 880, height: 620, fill: "#1c1a22", stroke: "#000", "stroke-width": 6 }, roomG);
        for (let y = FL - 600; y < FL; y += 40) svgEl("path", { d: `M200 ${y} L1080 ${y}`, stroke: "#17151c", "stroke-width": 3 }, roomG);
        // window with moon, fridge, hanging lamp
        svgEl("rect", { x: TX - 120, y: FL - 560, width: 240, height: 180, fill: "#0b1020", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: TX + 60, cy: FL - 510, r: 20, fill: "#e8e4d8", opacity: 0.8 }, roomG);
        svgEl("path", { d: `M${TX} ${FL - 560} L${TX} ${FL - 380} M${TX - 120} ${FL - 470} L${TX + 120} ${FL - 470}`, stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("rect", { x: 930, y: FL - 400, width: 130, height: 400, rx: 10, fill: "#cfd2d8", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("path", { d: `M930 ${FL - 250} L1060 ${FL - 250} M948 ${FL - 330} L948 ${FL - 280} M948 ${FL - 220} L948 ${FL - 150}`, stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("path", { d: `M${TX} ${FL - 900} L${TX} ${FL - 330}`, stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("path", { d: `M${TX - 46} ${FL - 300} L${TX + 46} ${FL - 300} L${TX + 24} ${FL - 334} L${TX - 24} ${FL - 334} Z`, fill: "#f2dc9a", stroke: "#000", "stroke-width": 5 }, roomG);
        const lampBeam = svgEl("polygon", { points: `${TX - 40},${FL - 300} ${TX + 40},${FL - 300} ${TX + 260},${FL} ${TX - 260},${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.32 }, beams);
        svgEl("rect", { x: -1400, y: FL - 12, width: 3400, height: 12, fill: "#2a2228", stroke: "#000", "stroke-width": 4 }, roomG);
        // chairs
        const chair = (x, f) => {
          svgEl("path", { d: `M${x - 52 * f} ${SEAT + 12} L${x - 52 * f} ${SEAT - 150}`, stroke: "#000", "stroke-width": 16, "stroke-linecap": "round" }, roomG);
          svgEl("path", { d: `M${x - 52 * f} ${SEAT + 12} L${x - 52 * f} ${SEAT - 150}`, stroke: "#5a3e28", "stroke-width": 8, "stroke-linecap": "round" }, roomG);
          svgEl("rect", { x: x - 56, y: SEAT + 6, width: 112, height: 14, rx: 4, fill: "#6a4a30", stroke: "#000", "stroke-width": 5 }, roomG);
          for (const lx of [x - 48, x + 48]) svgEl("path", { d: `M${lx} ${SEAT + 20} L${lx} ${FL}`, stroke: "#3a2818", "stroke-width": 8 }, roomG);
        };
        chair(HXS, 1); chair(SHX, -1);
        // table (in front of their legs)
        svgEl("rect", { x: TX - 150, y: TY, width: 300, height: 16, rx: 4, fill: "#7a5636", stroke: "#000", "stroke-width": 6 }, tableG);
        for (const lx of [TX - 120, TX + 120]) svgEl("rect", { x: lx - 8, y: TY + 16, width: 16, height: FL - TY - 16, fill: "#4a3420", stroke: "#000", "stroke-width": 4 }, tableG);
        for (const px of [TX - 95, TX + 95]) svgEl("ellipse", { cx: px, cy: TY - 3, rx: 36, ry: 7, fill: "#e8e6dc", stroke: "#000", "stroke-width": 4 }, tableG);

        // ---------- pizza box + slices ----------
        const boxG = svgEl("g", {}, fxG);
        const lidG = svgEl("g", {}); W.insertBefore(lidG, figG);
        const lid = svgEl("path", { fill: "#e8dcc0", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, lidG);
        const lidIn = svgEl("g", { opacity: 0 }, lidG);
        const lidPill = svgEl("rect", { x: -64, y: -22, width: 128, height: 44, rx: 22, fill: "#ff3b30", stroke: "#000", "stroke-width": 4 }, lidIn);
        const lidT = svgEl("text", { x: 0, y: 7, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 18, fill: "#fff", "text-anchor": "middle" }, lidIn);
        const boxBase = svgEl("rect", { x: -88, y: -22, width: 176, height: 22, fill: "#d8c8a0", stroke: "#000", "stroke-width": 5 }, boxG);
        svgEl("text", { x: 0, y: -6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 12, fill: "#b0302a", "text-anchor": "middle" }, boxG).textContent = "PIZZA";
        const mkSlice = () => {
          const g = svgEl("g", { opacity: 0 }, fxG);
          svgEl("path", { d: "M-24 0 L24 0 L0 -46 Z", fill: "#ffc84a", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, g);
          svgEl("path", { d: "M-26 2 Q0 10 26 2 L24 -4 Q0 4 -24 -4 Z", fill: "#c8822a", stroke: "#000", "stroke-width": 3 }, g);
          for (const [x, y] of [[-8, -10], [8, -14], [0, -28]]) svgEl("circle", { cx: x, cy: y, r: 5, fill: "#c83a2a", stroke: "#000", "stroke-width": 2 }, g);
          return g;
        };
        const SA = mkSlice(), SB = mkSlice();

        // ---------- figures + fx ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const herPhone = svgEl("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 3 }, fxG);
        const herGlow = svgEl("circle", { r: 55, fill: "url(#phoneGlow2)", opacity: 0.7 }, fxG);
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        const hm = svgEl("g", { opacity: 0 }, fxG);
        svgEl("circle", { r: 60, fill: "url(#fireGlow)", opacity: 0.5 }, hm);
        const hmH = svgEl("path", { d: HEART, fill: "#ff3b30", stroke: "#000", "stroke-width": 5 }, hm);
        const cracks = ["M-2 -34 L6 -20 L-4 -8", "M-4 -8 L8 4 L-2 16", "M-2 16 L4 28 M-30 -30 L-18 -18 L-26 -6 M28 -28 L18 -14 L26 -2"].map((d) => svgEl("path", { d, fill: "none", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, hm));
        const shards = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: ["M0 0 L-20 -16 L-6 -24 Z", "M0 0 L18 -18 L6 -26 Z", "M0 0 L-22 8 L-12 18 Z", "M0 0 L20 8 L10 20 Z", "M0 0 L-8 18 L6 22 Z", "M0 0 L-4 -20 L12 -14 Z"][i], fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const smile = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));

        function feetOn(x0, hx, STR, lift) {
          const p = (hx - x0) / STR;
          return [0, 0.5].map((o) => {
            const q = frac(Math.abs(p) + o + 1e-6), d = Math.sign(hx - x0) || 1;
            if (q < 0.5) return [hx + d * STR * (0.25 - q), FL];
            const ss = (q - 0.5) / 0.5;
            return [hx + d * STR * (-0.25 + 0.5 * ease(ss)), FL - Math.sin(Math.PI * ss) * lift];
          });
        }
        const walking = (x0, x, head = 4) => { const ft = feetOn(x0, x, 100, 10), sw = Math.sin((Math.PI * 2 * (x - x0)) / 100); return base({ hx: x, hy: stand + 3 + 3 * Math.abs(sw), torso: 6, head, ax: ft[0][0], ay: ft[0][1], bx: ft[1][0], by: ft[1][1], ash: 4 + 14 * sw, ael: 14, bsh: -4 - 14 * sw, bel: 14 }); };
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: FL, bx: x + 56 * f, by: FL });

        // ---------- props over time ----------
        const IN_A = [TX, TY - 22], IN_A2 = [TX - 26, TY - 22], IN_B2 = [TX + 26, TY - 22];
        function boxPos(s) {
          const ch = chap(s);
          if (ch === 2) return [TX + 46 * sm(s, T_A + 0.2, T_A + 0.7), TY];
          if (ch === 3) { if (s < T_HIN) return null; if (s < T_SET) { const x = himX(s); return [x + 70, lerp(TY - 50, TY, sm(s, T_SET - 0.5, T_SET))]; } return [TX, TY]; }
          return [TX, TY];
        }
        const lidA = (s) => { const ch = chap(s); if (ch < 3) return 1; return sm(s, T_OPEN, T_OPEN + 0.5); };
        // slice: [x, y, scale, visible]
        function eatPath(s, t0, src) {
          if (s < t0) return [...src, 1, 1];
          const up = sm(s, t0, t0 + 0.5), bites = clamp((s - t0 - 0.5) / 1.0, 0, 1);
          if (bites >= 1) return [0, 0, 0, 0];
          return [lerp(src[0], MOUTH[0], up), lerp(src[1], MOUTH[1], up) + 3 * Math.sin(s * 18) * (bites > 0 ? 1 : 0), 1 - 0.8 * bites, 1];
        }
        function sliceA(s) {
          const ch = chap(s);
          if (ch === 0 || ch === 1) {
            const g = ch === 0 ? T_GIVE : T_GIVE1, tk = ch === 0 ? T_TAKE : T_TAKE1, et = ch === 0 ? T_EAT : T_EAT1;
            if (s < g + 0.2) return [...IN_A, 1, 1];
            if (s < tk) { const q = sm(s, g + 0.2, tk - 0.2); return [lerp(IN_A[0], HO[0], q), lerp(IN_A[1], HO[1], q), 1, 1]; }
            return eatPath(s, et, HO);
          }
          if (ch === 2) {
            if (s < T_A + 0.1) return [...IN_A2, 1, 1];
            const q = sm(s, T_A + 0.1, T_A + 0.7);
            if (s < T_A + 0.8) return [lerp(IN_A2[0], TX + 70, q), lerp(IN_A2[1], TY - 34, q), 1, 1];
            return eatPath(s, T_A + 0.9, [TX + 70, TY - 34]);
          }
          return [0, 0, 0, 0];
        }
        function sliceB(s) {
          if (chap(s) !== 2) return [0, 0, 0, 0];
          return eatPath(s, T_B, IN_B2);
        }

        // ---------- characters ----------
        function himX(s) { if (chap(s) !== 3) return HXS; if (s < T_HIN) return -400; if (s < T_SET) return lerp(-120, HXS - 10, clamp((s - T_HIN) / (T_SET - 0.4 - T_HIN), 0, 1)); if (s < T_LEAVE) return HXS - 10; return lerp(HXS - 10, -300, clamp((s - T_LEAVE) / (T_HGONE - T_LEAVE), 0, 1)); }
        const himF = (s) => (chap(s) === 3 && s > T_LEAVE - 0.1 ? -1 : 1);
        function himRaw(s) {
          const ch = chap(s), f = himF(s);
          if (ch === 3) {
            const x = himX(s);
            if (x < -350) return standOn(-400, 1, FL);
            const mv = Math.abs(himX(s + 0.03) - himX(s - 0.03)) > 0.6;
            const st = mv ? walking(s < T_LEAVE ? -120 : HXS - 10, x, 6) : standOn(x, f, FL);
            if (s < T_SET + 0.3) { const k = 1 - win(s, T_SET, T_SET + 0.3); const bp = boxPos(s) || [x + 70, TY - 50]; reachTo(st, k, [bp[0] - 50, bp[1] - 10]); reachTo(st, k, [bp[0] + 30, bp[1] - 10], "b"); st.torso += 10 * win(s, T_SET - 0.5, T_SET) * k; }
            st.head = lerp(st.head, 26, hold(s, T_LOOKH, T_LEAVE, 0.3));
            return st;
          }
          const st = sitPose(HXS, 1);
          reachTo(st, 1, [HXS + 72, TY - 8]); reachTo(st, 1, [HXS + 92, TY - 6], "b");
          if (ch < 2) {
            const g = ch === 0 ? T_GIVE : T_GIVE1, tk = ch === 0 ? T_TAKE : T_TAKE1;
            const k = hold(s, g - 0.3, tk + 0.15, 0.3), p = sliceA(s);
            reachTo(st, k, [p[0] - 18, p[1] - 6]); st.torso += 26 * k;
            st.head = lerp(st.head, -6, k);
          }
          if (ch === 0) st.head = lerp(st.head, -12, hold(s, T_SMILE - 0.2, T_SMILE + 1.2, 0.3));
          if (ch === 1) st.head = lerp(st.head, 14, win(s, T_TAKE1 + 0.3, T_TAKE1 + 0.8));
          if (ch === 2) {
            const k = win(s, T_A, T_A + 0.4); reachTo(st, k, [TX - 20 + 6 * Math.sin(s * 3) * win(s, T_A + 0.6, T_A + 0.8), TY - 30]); st.torso += 24 * k;
            st.head = lerp(st.head, 20, win(s, T_C2, T_C2 + 0.8));
          }
          return st;
        }
        function herRaw(s) {
          const ch = chap(s);
          const st = sitPose(SHX, -1);
          const ph = ch === 0 ? 0 : ch === 3 ? 1 - win(s, T_OPEN - 0.3, T_OPEN) * (1 - win(s, T_OPEN + 0.6, T_OPEN + 0.9)) * 0 : 1;
          reachTo(st, 1, [SHX - 66, TY - 8]);
          reachTo(st, 1, [SHX - 86, TY - 6], "b");
          reachTo(st, ph, [SHX - 40, TY - 84], "b");
          st.head = lerp(st.head, 26, ph * (ch === 3 ? 1 - win(s, T_LOOK, T_LOOK + 0.4) : 1));
          const a = sliceA(s);
          if (ch < 2) {
            const tk = ch === 0 ? T_TAKE : T_TAKE1;
            if (s > tk - 0.4 && a[3]) { const k = win(s, tk - 0.4, tk); reachTo(st, k, [a[0] + 18, a[1] - 6]); }
          }
          if (ch === 0) st.head = lerp(st.head, -10, hold(s, T_SMILE - 0.3, T_SMILE + 1.0, 0.3));
          if (ch === 2) {
            const b = sliceB(s);
            if (b[3]) { const k = win(s, T_B - 0.4, T_B); reachTo(st, k, [b[0] + 18, b[1] - 6]); st.torso += 18 * k * (1 - sm(s, T_B, T_B + 0.5)); }
            if (s > T_A - 0.4 && a[3]) { const k = win(s, T_A - 0.4, T_A); reachTo(st, k, [a[0] + 18, a[1] - 6]); st.torso += 22 * k * (1 - sm(s, T_A + 0.3, T_A + 0.8)); }
          }
          if (ch === 3) {
            const k = hold(s, T_OPEN - 0.5, T_OPEN + 0.9, 0.3); reachTo(st, k, [TX + 40, TY - 30 - 70 * sm(s, T_OPEN, T_OPEN + 0.5)]); st.torso += 18 * k;
            st.head = lerp(st.head, -10, win(s, T_LOOK, T_LOOK + 0.5));
            st.head = lerp(st.head, 0, win(s, T_CTA, T_CTA + 0.5));
            const tp = hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25); reachTo(st, tp, [TX + 30, TY - 110 + 6 * win(s, T_TAP - 0.08, T_TAP)]); st.torso += 22 * tp;
          }
          return st;
        }

        // ---------- HTML overlays ----------
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const tag = document.createElement("div");
        tag.style.cssText = "position:absolute;left:120px;top:1500px;font-family:HFMono,monospace;font-weight:700;font-size:30px;letter-spacing:0.18em;color:#ff6a60";
        E("stage").appendChild(tag);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:320px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const cut = document.createElement("div");
        cut.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(cut);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:540px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function camAt(s) {
          const ch = chap(s);
          let cx = TX, cy = 400, z = 1.5;
          if (ch === 0) z = lerp(1.45, 1.55, s / C[1]);
          if (ch === 1) z = lerp(1.5, 1.6, (s - C[1]) / 5);
          if (ch === 2) z = lerp(1.55, 1.7, sm(s, T_A - 0.5, T_C2));
          if (ch === 3) {
            if (s < T_LEAVE + 0.5) { z = lerp(1.35, 1.5, sm(s, C[3], T_C3)); cx = lerp(560, TX - 30, sm(s, C[3], T_SET)); }
            else if (s < T_OPEN) { z = lerp(1.5, 1.35, sm(s, T_LEAVE + 0.5, T_HGONE)); cx = lerp(TX - 30, TX - 60, sm(s, T_LEAVE, T_HGONE)); }
            else if (s < T_CTA) { z = lerp(1.35, 1.65, sm(s, T_OPEN, T_LOOK + 0.6)); cx = lerp(TX - 60, TX, sm(s, T_OPEN, T_LOOK)); cy = 410; }
            else { z = lerp(1.65, 2.0, sm(s, T_CTA, T_SIG + 0.4)); cx = lerp(TX, TX + 20, sm(s, T_CTA, T_SIG)); cy = lerp(410, TY - 90, sm(s, T_CTA, T_SIG)); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "THE LAST SLICE."], [T_GIVE, "HE GIVES IT TO HER."], [T_SMILE, "SHE SMILES.", 1], [C[1] + 0.3, "THE LAST SLICE."], [T_GIVE1, "HE GIVES IT TO HER."], [T_TAKE1 + 0.1, "SHE DOESN'T LOOK UP.", 1], [C[2] + 0.3, "TWO SLICES. ONE EACH."], [T_A + 0.3, "SHE TAKES BOTH.", 2], [C[3] + 0.3, "HE BRINGS THE BOX."], [T_LEAVE, "THEN HE LEAVES.", 2], [T_OPEN + 0.2, "SHE OPENS IT. EMPTY.", 3], [T_LOOK, "SHE LOOKS UP. NOBODY.", 3]];
        const TAGS = ["DAY 1", "DAY 30", "DAY 90", "DAY 365"];
        function slamHTML(txt, t0, t, red) {
          return txt.split(" ").map((w, i) => {
            const q = clamp((t - t0 - i * 0.09) / 0.2, 0, 1);
            if (q <= 0) return `<span class="w" style="opacity:0">${w}</span>`;
            return `<span class="w" style="transform:scale(${lerp(1.8, 1, backOut(q)).toFixed(3)});filter:blur(${((1 - q) * 5).toFixed(1)}px);${red !== undefined && i === red ? "color:#ff3b30;" : ""}">${w}</span>`;
          }).join("");
        }
        const LIGHT = [1, 0.82, 0.66, 0.52, 0.38];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";

        function drawSlice(el, p, rot = 0) { el.setAttribute("opacity", p[3]); if (p[3]) el.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(rot)}) scale(${p[2].toFixed(3)})`); }

        function render(t) {
          const s = t, c = camAt(s), ch = chap(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const bp = boxPos(s);
          boxG.setAttribute("opacity", bp ? 1 : 0); lidG.setAttribute("opacity", bp ? 1 : 0);
          if (bp) {
            const la = lidA(s), h = lerp(8, 96, la), ins = 10 * la;
            boxG.setAttribute("transform", `translate(${r1(bp[0])} ${r1(bp[1])})`); lidG.setAttribute("transform", `translate(${r1(bp[0])} ${r1(bp[1])})`);
            lid.setAttribute("d", `M-88 -22 L88 -22 L${r1(88 - ins)} ${r1(-22 - h)} L${r1(-88 + ins)} ${r1(-22 - h)} Z`);
            const cta = s > T_SIG, tapped = s > T_TAP;
            lidIn.setAttribute("opacity", cta ? sm(s, T_SIG, T_SIG + 0.3).toFixed(3) : 0);
            const bump = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 0.6 + 0.4 * backOut(sm(s, T_SIG, T_SIG + 0.4));
            lidIn.setAttribute("transform", `translate(0 ${r1(-22 - h / 2)}) scale(${bump.toFixed(3)})`);
            lidT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; lidT.setAttribute("font-size", tapped ? 15 : 19);
            lidPill.setAttribute("fill", tapped ? "#ff3b30" : "#ffffff"); lidT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          }
          drawSlice(SA, sliceA(s), ch === 2 && s > T_A ? 0 : 0);
          drawSlice(SB, sliceB(s));
          const mp = drawFig(him, livePose(himRaw, s, 0.3), himF(s));
          const hp = drawFig(her, livePose(herRaw, s, 1.4), -1);
          bun.setAttribute("cx", r1(hp.head[0] + 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const hOff = ch === 3 && (s < T_HIN || s > T_HGONE);
          him.g.setAttribute("opacity", hOff ? 0 : 1);
          const lvl = (s > T_C1 ? 1 : 0) + (s > T_C2 ? 1 : 0) + (s > T_C3 ? 1 : 0) + (s > T_LEAVE ? 1 : 0);
          him.g.style.filter = `brightness(${LIGHT[lvl].toFixed(3)})`;
          const pOn = ch > 0 && !(ch === 3 && s > T_LOOK);
          const pp = hp.hands[1];
          herPhone.setAttribute("opacity", pOn ? 1 : 0); herPhone.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1] - 4)})`);
          herGlow.setAttribute("cx", r1(pp[0])); herGlow.setAttribute("cy", r1(pp[1])); herGlow.setAttribute("opacity", pOn ? (0.6 + 0.15 * Math.sin(s * 5)).toFixed(3) : 0);
          const sq = hold(s, T_SMILE, T_SMILE + 1.4, 0.3);
          smile.setAttribute("opacity", sq.toFixed(3)); smile.setAttribute("transform", `translate(${r1(hp.head[0] - 30)} ${r1(hp.head[1] - 70 - 30 * (s - T_SMILE))}) scale(${(0.9 * backOut(sq)).toFixed(3)})`);
          const tapped = s > T_TAP;
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(TX + Math.cos(aa) * 130 * Math.sqrt(q))} ${r1(TY - 82 + Math.sin(aa) * 80 * Math.sqrt(q))}) scale(${(0.5 - 0.2 * q).toFixed(2)})`); });
          // heart meter above him
          const shat = s > T_LEAVE;
          hm.setAttribute("opacity", s > 0.3 && !shat && !hOff ? 1 : 0);
          const jolt = [T_C1, T_C2, T_C3].reduce((j, tc) => j + (s > tc && s < tc + 0.25 ? 6 * Math.sin((s - tc) * 80) * (1 - (s - tc) / 0.25) : 0), 0);
          hm.setAttribute("transform", `translate(${r1(mp.head[0] + jolt)} ${r1(mp.head[1] - 100)}) scale(0.6)`);
          cracks.forEach((e, i) => e.setAttribute("opacity", s > [T_C1, T_C2, T_C3][i] ? 1 : 0));
          hmH.setAttribute("fill", ["#ff3b30", "#e8332a", "#c42c26", "#9e2622", "#9e2622"][lvl]);
          const shX = HXS - 10, shY = stand - 230;
          shards.forEach((e, i) => { const q = clamp((s - T_LEAVE) / 1.2, 0, 1), aa = (i / 6) * Math.PI * 2 + 0.4; const sx = shX + 70 * Math.cos(aa) * q, sy = shY + (-60 * Math.sin(aa) - 30) * q + 520 * q * q; e.setAttribute("opacity", shat && q < 1 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          cold.setAttribute("opacity", (0.08 * ch + 0.15 * (s > T_HGONE ? 1 : 0)).toFixed(3));
          lampBeam.setAttribute("opacity", (0.32 - 0.05 * ch).toFixed(3));

          tag.textContent = s < T_L2 - 0.2 ? TAGS[ch].slice(0, Math.floor((s - C[ch]) * 20) + 1) : "";
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          let cf = 0; for (const cc of [C[1], C[2], C[3]]) cf = Math.max(cf, 1 - Math.abs(s - cc) / 0.14);
          cut.style.opacity = clamp(cf, 0, 1).toFixed(3);
          const L2 = "ONE DAY HE HAD", L3 = "NOTHING LEFT TO GIVE.";
          E("head").innerHTML = `<div>HE ALWAYS SAVED HER THE LAST SLICE.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "SAVE SOMETHING FOR THE ONE WHO SAVES IT FOR YOU.";
          tom.textContent = TT.slice(0, Math.max(0, Math.floor((s - T_TAP - 0.3) * 30)));
          fade.style.opacity = win(s, DUR - 0.4, DUR - 0.02).toFixed(3);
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
