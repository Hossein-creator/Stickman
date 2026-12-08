        // ---------- "two cups" (ONE-SIDED LOVE, format 2, he loves, she ignores): a small kitchen in the morning, a kitchen island between them. DAY 1 he pours two coffees, hands her one, they clink and sip, heart. DAY 30 he pours, holds her cup out; she's on her phone and walks out without it; the steam dies. DAY 90 he pours, she leaves again; he pours her full cup into the sink; his heart breaks. DAY 365 she's gone. He still pours two cups, sets hers down at her side, looks up: nobody. FOLLOW: her mug turns around, "+ FOLLOW" is printed on it, he taps it → red "FOLLOWING ✓", the steam curls into a heart. ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const roomG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const islandG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const TX = 560, HX = 465, SHX = 690, CTOP = FL - 200, MH = 545, MS = 612, SINK = 330;
        const C = [0, 5.5, 11.0, 16.5];
        const P0 = 0.4, T_GIVE = 2.0, T_CLINK = 2.7, T_SMILE = 2.9, T_SIP = 3.5, T_DOWN = 4.7;
        const P1 = 5.8, T_OFFER = 7.0, T_C1 = 7.9, T_LEAVE1 = 8.1, T_BACK1 = 9.4;
        const P2 = 11.3, T_PUSH2 = 12.3, T_C2 = 13.0, T_LEAVE2 = 13.1, T_TAKE = 13.9, T_TURN = 14.2, T_POUR = 14.5, T_C3 = 14.9, T_SHAT = 15.8;
        const P3 = 16.9, T_SET = 18.6, T_UP = 19.3, T_LOOK = 20.2, T_BACK = 22.0;
        const T_L2 = 23.0, T_L3 = 24.1;
        const T_CTA = 25.2, T_SIG = 25.7, T_TAP = 26.9;
        const chap = (s) => (s < C[1] ? 0 : s < C[2] ? 1 : s < C[3] ? 2 : 3);
        const POURS = [[P0, MH], [P0 + 0.8, MS], [P1, MS], [P1 + 0.8, MH], [P2, MS], [P2 + 0.8, MH], [P3, MH], [P3 + 0.8, MS]];

        // ---------- kitchen ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#1a1a22" }, backG);
        const cold = svgEl("rect", { x: -1400, y: -1400, width: 3400, height: 3400, fill: "#0c1428", opacity: 0 }, backG);
        // window with morning light
        const winG = svgEl("rect", { x: 720, y: FL - 470, width: 200, height: 170, fill: "#f2d79a", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("path", { d: `M820 ${FL - 470} L820 ${FL - 300} M720 ${FL - 385} L920 ${FL - 385}`, stroke: "#000", "stroke-width": 5 }, roomG);
        const sunBeam = svgEl("polygon", { points: `720,${FL - 300} 920,${FL - 300} 760,${FL} 420,${FL}`, fill: "#ffe3a0", opacity: 0.12 }, roomG);
        // wall tiles + back counter with the sink on the left
        for (let x = 200; x < 420; x += 40) for (let y = FL - 330; y < CTOP; y += 40) svgEl("rect", { x, y, width: 40, height: 40, fill: "none", stroke: "#26262e", "stroke-width": 3 }, roomG);
        svgEl("rect", { x: 190, y: CTOP, width: 230, height: 200, fill: "#2c2a30", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("rect", { x: 182, y: CTOP - 10, width: 246, height: 16, fill: "#8a8890", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("path", { d: `M${SINK - 40} ${CTOP - 10} L${SINK - 34} ${CTOP + 26} L${SINK + 34} ${CTOP + 26} L${SINK + 40} ${CTOP - 10}`, fill: "#4a4a52", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("path", { d: `M${SINK + 30} ${CTOP - 10} L${SINK + 30} ${CTOP - 70} L${SINK} ${CTOP - 70} L${SINK} ${CTOP - 56}`, fill: "none", stroke: "#9a9aa2", "stroke-width": 8, "stroke-linecap": "round" }, roomG);
        // wall clock
        svgEl("circle", { cx: 560, cy: FL - 470, r: 34, fill: "#e8e4dc", stroke: "#000", "stroke-width": 5 }, roomG);
        const clockH = svgEl("path", { stroke: "#000", "stroke-width": 4, "stroke-linecap": "round" }, roomG);
        svgEl("rect", { x: -1400, y: FL - 6, width: 3400, height: 6, fill: "#22202a" }, roomG);
        // kitchen island (in front of the figures' legs)
        svgEl("rect", { x: 520, y: CTOP, width: 120, height: 200, fill: "#3a2c24", stroke: "#000", "stroke-width": 6 }, islandG);
        svgEl("rect", { x: 508, y: CTOP - 12, width: 144, height: 16, rx: 3, fill: "url(#woodTop)", stroke: "#000", "stroke-width": 5 }, islandG);

        // ---------- figures + props ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const herPhone = svgEl("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 3 }, fxG);
        const herGlow = svgEl("circle", { r: 55, fill: "url(#phoneGlow2)", opacity: 0.7 }, fxG);
        // coffee pot (in his back hand while pouring)
        const pot = svgEl("g", { opacity: 0 }, fxG);
        svgEl("path", { d: "M-16 -30 L16 -30 L20 10 L-20 10 Z", fill: "#cfe0e8", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round", opacity: 0.9 }, pot);
        svgEl("path", { d: "M-18 -6 L18 -6 L20 10 L-20 10 Z", fill: "#5a3418" }, pot);
        svgEl("path", { d: "M-16 -30 L16 -30 L20 10 L-20 10 Z", fill: "none", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, pot);
        svgEl("path", { d: "M-16 -30 L-28 -38", stroke: "#000", "stroke-width": 5, "stroke-linecap": "round" }, pot);
        svgEl("path", { d: "M18 -22 C34 -22 34 4 19 4", fill: "none", stroke: "#000", "stroke-width": 5 }, pot);
        const stream = svgEl("path", { fill: "none", stroke: "#5a3418", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, fxG);
        const mkMug = (col) => {
          const g = svgEl("g", {}, fxG);
          svgEl("path", { d: "M14 -20 C30 -20 30 -2 14 -2", fill: "none", stroke: "#000", "stroke-width": 5 }, g);
          const body = svgEl("rect", { x: -16, y: -28, width: 32, height: 30, rx: 4, fill: col, stroke: "#000", "stroke-width": 4.5 }, g);
          const cof = svgEl("ellipse", { cx: 0, cy: -26, rx: 13, ry: 3, fill: "#5a3418", opacity: 0 }, g);
          const steam = [0, 1, 2].map((i) => svgEl("path", { d: "M0 0 C-6 -8 6 -14 0 -22", fill: "none", stroke: "#e8e8f0", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, g));
          return { g, body, cof, steam };
        };
        const mugH = mkMug("#7ac8ff"), mugS = mkMug("#ff8a9a");
        // FOLLOW print on her mug
        const mF = svgEl("g", { opacity: 0 }, mugS.g);
        const mR = svgEl("rect", { x: -40, y: -24, width: 80, height: 22, rx: 11, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, mF);
        const mT = svgEl("text", { x: 0, y: -8.5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11.5, fill: "#ff3b30", "text-anchor": "middle" }, mF);
        mT.textContent = "+ FOLLOW";
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        const hm = svgEl("g", { opacity: 0 }, fxG);
        svgEl("circle", { r: 60, fill: "url(#fireGlow)", opacity: 0.5 }, hm);
        const hmH = svgEl("path", { d: HEART, fill: "#ff3b30", stroke: "#000", "stroke-width": 5 }, hm);
        const cracks = ["M-2 -34 L6 -20 L-4 -8", "M-4 -8 L8 4 L-2 16", "M-2 16 L4 28 M-30 -30 L-18 -18 L-26 -6 M28 -28 L18 -14 L26 -2"].map((d) => svgEl("path", { d, fill: "none", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, hm));
        const shards = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: ["M0 0 L-20 -16 L-6 -24 Z", "M0 0 L18 -18 L6 -26 Z", "M0 0 L-22 8 L-12 18 Z", "M0 0 L20 8 L10 20 Z", "M0 0 L-8 18 L6 22 Z", "M0 0 L-4 -20 L12 -14 Z"][i], fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const smile = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const steamHeart = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "none", stroke: "#f0f0f6", "stroke-width": 3, opacity: 0 }, fxG);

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
        const seg = (s, a, b, x0, x1) => lerp(x0, x1, clamp((s - a) / (b - a), 0, 1));

        // ---------- mugs ----------
        const MY = CTOP - 4;
        const fillOf = (s, mx) => { let f = 0; for (const [p, x] of POURS) if (x === mx && s >= C[chap(p)] && chap(s) === chap(p)) f = Math.max(f, sm(s, p + 0.15, p + 0.7)); return f; };
        function herMugAt(s) { // [x, y, rot, fill]
          const ch = chap(s); let f = fillOf(s, MS), x = MS, y = MY, r = 0;
          if (ch === 0) {
            const up = hold(s, T_GIVE + 0.2, T_DOWN + 0.4, 0.4), cl = hold(s, T_CLINK - 0.5, T_CLINK + 0.4, 0.3), sp = hold(s, T_SIP, T_DOWN, 0.4);
            x = lerp(x, SHX - 38, up); y = lerp(y, stand - 110, up); x = lerp(x, 588, cl); y = lerp(y, stand - 128, cl);
            x = lerp(x, SHX - 24, sp); y = lerp(y, stand - 150, sp); r = -40 * sp; f *= 1 - 0.3 * sm(s, T_SIP, T_DOWN);
          }
          if (ch === 1) { const of = hold(s, T_OFFER - 0.4, T_BACK1, 0.5); x = lerp(x, 640, of); y = lerp(y, stand - 120, of); }
          if (ch === 2) {
            const tk = sm(s, T_TAKE, T_TURN + 0.2); x = lerp(MS, SINK + 46, tk); y = lerp(MY, CTOP - 66, tk);
            r = 110 * sm(s, T_POUR, T_POUR + 0.4); f *= 1 - sm(s, T_POUR + 0.2, T_POUR + 1.2);
            const dn = sm(s, T_SHAT, T_SHAT + 0.6); x = lerp(x, SINK + 20, dn); y = lerp(y, CTOP - 6, dn); r = lerp(r, 0, dn);
          }
          return [x, y, r, f];
        }
        function hisMugAt(s) {
          const ch = chap(s); let x = MH, y = MY, r = 0, f = fillOf(s, MH);
          if (ch === 0) {
            const up = hold(s, T_GIVE + 0.2, T_DOWN + 0.4, 0.4), cl = hold(s, T_CLINK - 0.5, T_CLINK + 0.4, 0.3), sp = hold(s, T_SIP, T_DOWN, 0.4);
            x = lerp(x, HX + 40, up); y = lerp(y, stand - 110, up); x = lerp(x, 556, cl); y = lerp(y, stand - 128, cl);
            x = lerp(x, HX + 26, sp); y = lerp(y, stand - 150, sp); r = 40 * sp;
          }
          return [x, y, r, f];
        }

        // ---------- him ----------
        const himF = (s) => (chap(s) === 2 && s > T_TURN - 0.1 && s < T_SHAT + 0.6 ? -1 : 1);
        function himRaw(s) {
          const ch = chap(s), f = himF(s);
          const st = standOn(HX, f, FL);
          // pouring: pot in the back hand above the target mug
          for (const [p, x] of POURS) { const k = hold(s, p - 0.35, p + 0.75, 0.3); reachTo(st, k, [x - 14, MY - 70], "b"); }
          if (ch === 0) { const k = hold(s, T_GIVE - 0.4, T_GIVE + 0.3, 0.3); reachTo(st, k, [MS - 16, MY - 10]); const m = hisMugAt(s); reachTo(st, hold(s, T_GIVE + 0.2, T_DOWN + 0.4, 0.4), [m[0] - 12, m[1] - 10]); st.head = lerp(st.head, -12, hold(s, T_SMILE - 0.3, T_DOWN, 0.3)); }
          if (ch === 1) { const m = herMugAt(s); reachTo(st, hold(s, T_OFFER - 0.7, T_BACK1 + 0.2, 0.5), [m[0] - 14, m[1] - 12]); st.torso += 12 * hold(s, T_OFFER - 0.4, T_BACK1, 0.5); st.head = lerp(st.head, 30, win(s, T_BACK1, T_BACK1 + 0.8)); }
          if (ch === 2) {
            reachTo(st, hold(s, T_PUSH2 - 0.4, T_PUSH2 + 0.4, 0.25), [MS - 16, MY - 10]);
            const m = herMugAt(s); reachTo(st, hold(s, T_TAKE - 0.3, T_SHAT + 0.6, 0.3), [m[0] + 14 * f * -1, m[1] - 12]);
            st.head = lerp(st.head, 26, win(s, T_POUR, T_POUR + 0.5));
          }
          if (ch === 3) {
            const k = hold(s, T_SET - 0.5, T_UP, 0.3); reachTo(st, k, [MS - 16, MY - 10]); st.torso += 10 * k;
            st.head = lerp(st.head, -6, win(s, T_UP, T_UP + 0.4));
            st.head = lerp(st.head, 22, win(s, T_BACK, T_BACK + 0.8));
            st.head = lerp(st.head, 6, win(s, T_CTA, T_CTA + 0.5));
            const tp = hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25); reachTo(st, tp, [MS - 22, MY - 14 + 4 * win(s, T_TAP - 0.08, T_TAP)]); st.torso += 10 * tp;
          }
          return st;
        }
        // ---------- her ----------
        const herX = (s) => { const ch = chap(s); if (ch === 1) return seg(s, T_LEAVE1, T_LEAVE1 + 1.8, SHX, 1400); if (ch === 2) return seg(s, T_LEAVE2, T_LEAVE2 + 1.8, SHX, 1400); return SHX; };
        const herMoving = (s) => Math.abs(herX(s + 0.03) - herX(s - 0.03)) > 0.6;
        const herPhoneOn = (s) => chap(s) === 1 || chap(s) === 2;
        function herRaw(s) {
          const ch = chap(s), x = herX(s), mv = herMoving(s);
          const st = mv ? walking(SHX, x, 24) : standOn(x, -1, FL);
          if (herPhoneOn(s)) { st.head = 24; reachTo(st, 1, [x + (mv ? 40 : -40), stand - 104], "b"); }
          if (ch === 0) {
            const m = herMugAt(s); reachTo(st, hold(s, T_GIVE + 0.1, T_DOWN + 0.4, 0.4), [m[0] + 12, m[1] - 10]);
            st.head = lerp(st.head, -12, hold(s, T_SMILE - 0.3, T_DOWN, 0.3));
          }
          return st;
        }

        // ---------- HTML overlays ----------
        const tag = document.createElement("div");
        tag.style.cssText = "position:absolute;left:120px;top:1500px;font-family:HFMono,monospace;font-weight:700;font-size:30px;letter-spacing:0.18em;color:#ff6a60";
        E("stage").appendChild(tag);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:320px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const cut = document.createElement("div");
        cut.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(cut);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:420px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function camAt(s) {
          const ch = chap(s);
          let cx = TX, cy = 400, z = 1.5;
          if (ch === 0) z = lerp(1.45, 1.55, s / C[1]);
          if (ch === 1) z = lerp(1.5, 1.6, (s - C[1]) / 5.5);
          if (ch === 2) { const q = sm(s, T_TAKE, T_POUR + 0.4); z = lerp(1.5, 1.75, q); cx = lerp(TX, 430, q); cy = lerp(400, 380, q); }
          if (ch === 3) {
            if (s < T_CTA) { const q = sm(s, T_UP, T_LOOK + 0.5); z = lerp(1.5, 1.7, q); cx = lerp(TX, 600, q); }
            else { const q = sm(s, T_CTA, T_SIG + 0.3); z = lerp(1.7, 2.9, q); cx = lerp(600, MS - 10, q); cy = lerp(400, MY - 60, q); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "HE MADE TWO CUPS."], [T_CLINK - 0.2, "ONE FOR HER.", 2], [C[1] + 0.3, "HE MADE TWO CUPS."], [T_C1 - 0.4, "SHE DIDN'T TAKE IT.", 1], [C[2] + 0.3, "HE MADE TWO CUPS."], [T_TAKE, "HERS WENT DOWN THE SINK.", 0], [C[3] + 0.3, "HE STILL MAKES TWO.", 2], [T_LOOK, "NOBODY TO DRINK IT.", 0]];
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

        function drawMug(M, p, s, hot) {
          M.g.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(p[2])})`);
          M.cof.setAttribute("opacity", p[3] > 0.05 ? 1 : 0); M.cof.setAttribute("cy", r1(-2 - 24 * p[3]));
          M.steam.forEach((e, i) => { const q = frac(s * 0.7 + i / 3); e.setAttribute("opacity", (hot * p[3] * Math.sin(Math.PI * q) * 0.8).toFixed(3)); e.setAttribute("transform", `translate(${-8 + 8 * i} ${r1(-30 - 16 * q)})`); });
        }

        function render(t) {
          const s = t, ch = chap(s);
          const mp = drawFig(him, livePose(himRaw, s, 0.3), himF(s));
          const herOn = ch < 3 && herX(s) < 1350;
          const hp = drawFig(her, livePose(herRaw, s, 1.4), herMoving(s) ? 1 : -1);
          const hf = herMoving(s) ? 1 : -1;
          bun.setAttribute("cx", r1(hp.head[0] - 25 * hf)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          her.g.setAttribute("opacity", herOn ? 1 : 0); bun.setAttribute("opacity", herOn ? 1 : 0);
          // pot + stream
          let pk = 0, px = MH; for (const [p, x] of POURS) { const k = hold(s, p - 0.35, p + 0.75, 0.3); if (k > pk) { pk = k; px = x; } }
          const ph = mp.hands[1], pour = (() => { let v = 0; for (const [p] of POURS) v = Math.max(v, hold(s, p + 0.1, p + 0.7, 0.1)); return v; })();
          pot.setAttribute("opacity", pk > 0.3 ? 1 : 0);
          pot.setAttribute("transform", `translate(${r1(ph[0] + 10)} ${r1(ph[1] + 14)}) rotate(${r1(-50 * pour)})`);
          // sink stream from her mug
          const sinkPour = ch === 2 ? hold(s, T_POUR + 0.15, T_POUR + 1.2, 0.15) : 0;
          const hm2 = herMugAt(s);
          if (pour > 0.2) { stream.setAttribute("d", `M${r1(ph[0] + 26)} ${r1(ph[1] + 6)} Q${r1(px + 4)} ${r1(MY - 60)} ${px} ${r1(MY - 26)}`); stream.setAttribute("opacity", 1); }
          else if (sinkPour > 0.2) { stream.setAttribute("d", `M${r1(hm2[0] + 14)} ${r1(hm2[1] - 18)} Q${r1(SINK + 30)} ${r1(CTOP - 30)} ${SINK + 26} ${CTOP + 10}`); stream.setAttribute("opacity", 1); }
          else stream.setAttribute("opacity", 0);
          drawMug(mugH, hisMugAt(s), s, 1);
          const hot = ch === 1 ? 1 - sm(s, T_LEAVE1, T_BACK1 + 1) : 1;
          drawMug(mugS, hm2, s, hot);
          // FOLLOW print on her mug
          const fl = sm(s, T_SIG - 0.2, T_SIG + 0.2), tapped = s > T_TAP;
          mF.setAttribute("opacity", fl.toFixed(3)); mF.setAttribute("transform", `scale(${lerp(0.3, 1, backOut(fl)).toFixed(3)} ${lerp(0.3, 1, backOut(fl)).toFixed(3)})`);
          mT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; mT.setAttribute("font-size", tapped ? 9.5 : 11.5);
          mR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); mT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(MS + Math.cos(aa) * 90 * Math.sqrt(q))} ${r1(MY - 20 + Math.sin(aa) * 60 * Math.sqrt(q))}) scale(${(0.4 - 0.15 * q).toFixed(2)})`); });
          const shq = sm(s, T_TAP + 0.2, T_TAP + 1.0);
          steamHeart.setAttribute("opacity", (shq * (1 - sm(s, DUR - 1, DUR - 0.4))).toFixed(3)); steamHeart.setAttribute("transform", `translate(${MS} ${r1(MY - 70 - 20 * shq)}) scale(${(0.6 + 0.4 * shq).toFixed(3)})`);
          clockH.setAttribute("d", `M560 ${FL - 470} L560 ${FL - 494} M560 ${FL - 470} L${r1(560 + 16 * Math.cos(s * 0.3))} ${r1(FL - 470 + 16 * Math.sin(s * 0.3))}`);

          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const pOn = herPhoneOn(s) && herOn, pp = hp.hands[1];
          herPhone.setAttribute("opacity", pOn ? 1 : 0); herPhone.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1] - 4)})`);
          herGlow.setAttribute("cx", r1(pp[0])); herGlow.setAttribute("cy", r1(pp[1])); herGlow.setAttribute("opacity", pOn ? (0.6 + 0.15 * Math.sin(s * 5)).toFixed(3) : 0);
          const sq = hold(s, T_SMILE, T_SMILE + 1.4, 0.3);
          smile.setAttribute("opacity", sq.toFixed(3)); smile.setAttribute("transform", `translate(${r1((hp.head[0] + mp.head[0]) / 2)} ${r1(hp.head[1] - 70 - 26 * (s - T_SMILE))}) scale(${(0.9 * backOut(sq)).toFixed(3)})`);
          // heart meter above him
          const shat = s > T_SHAT;
          hm.setAttribute("opacity", s > 0.3 && !shat ? 1 : 0);
          const jolt = [T_C1, T_C2, T_C3].reduce((j, tc) => j + (s > tc && s < tc + 0.25 ? 6 * Math.sin((s - tc) * 80) * (1 - (s - tc) / 0.25) : 0), 0);
          hm.setAttribute("transform", `translate(${r1(mp.head[0] + jolt)} ${r1(mp.head[1] - 100)}) scale(0.6)`);
          cracks.forEach((e, i) => e.setAttribute("opacity", s > [T_C1, T_C2, T_C3][i] ? 1 : 0));
          const lvl = (s > T_C1 ? 1 : 0) + (s > T_C2 ? 1 : 0) + (s > T_C3 ? 1 : 0) + (s > T_SHAT ? 1 : 0);
          hmH.setAttribute("fill", ["#ff3b30", "#e8332a", "#c42c26", "#9e2622", "#9e2622"][lvl]);
          him.g.style.filter = `brightness(${LIGHT[lvl].toFixed(3)})`;
          const shX = mp.head[0], shY = mp.head[1] - 100;
          shards.forEach((e, i) => { const q = clamp((s - T_SHAT) / 1.2, 0, 1), aa = (i / 6) * Math.PI * 2 + 0.4; const sx = shX + 70 * Math.cos(aa) * q, sy = shY + (-60 * Math.sin(aa) - 30) * q + 420 * q * q; e.setAttribute("opacity", shat && q < 1 && ch === 2 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          cold.setAttribute("opacity", (0.08 * ch + 0.12 * (ch === 3 ? 1 : 0)).toFixed(3));
          winG.setAttribute("fill", ["#f2d79a", "#d8c08a", "#a89a7a", "#7a7a80"][ch]);
          sunBeam.setAttribute("opacity", [0.12, 0.09, 0.06, 0.03][ch]);

          tag.textContent = s < T_L2 - 0.2 ? TAGS[ch].slice(0, Math.floor((s - C[ch]) * 20) + 1) : "";
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          let cf = 0; for (const cc of [C[1], C[2], C[3]]) cf = Math.max(cf, 1 - Math.abs(s - cc) / 0.14);
          cut.style.opacity = clamp(cf, 0, 1).toFixed(3);
          const L2 = "SHE STOPPED DRINKING IT.", L3 = "HE NEVER STOPPED MAKING IT.";
          E("head").innerHTML = `<div>HE MADE HER COFFEE EVERY MORNING.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "MAKE IT FOR SOMEONE WHO DRINKS IT.";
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
