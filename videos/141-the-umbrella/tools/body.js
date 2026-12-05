        // ---------- "the umbrella" (ONE-SIDED LOVE, format 2, he loves, she ignores): rainy bus stop at night, he waits with a red umbrella. DAY 1 she arrives, he moves the umbrella over her (and gets wet himself), she smiles, they walk off together. DAY 30 she stands under it on her phone, never looks up, walks off alone into the rain. DAY 90 she pushes the umbrella away "I'M FINE." and walks off; his arm sinks, his heart breaks. DAY 365 she arrives, nobody is there, rain; only his closed umbrella leans on the bench. She picks it up, looks around: nobody. FOLLOW: she opens it, the canopy says "+ FOLLOW", she taps it → red "FOLLOWING ✓", the rain stops. ----------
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
        const fxG = svgEl("g", {}, W);
        const rainG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const TX = 700, GX = 650, HX = 760, POLE = 905, BENCH0 = 790, BENCH1 = 960, SEATY = FL - 110;
        const UH0 = [826, FL - 150];
        const C = [0, 5.5, 11.0, 16.5];
        const T_IN0 = 0.3, T_AR0 = 2.0, T_SMILE = 2.9, T_OUT0 = 3.9;
        const T_IN1 = 5.8, T_AR1 = 7.3, T_C1 = 8.1, T_OUT1 = 8.9;
        const T_IN2 = 11.3, T_AR2 = 12.6, T_PUSH = 13.3, T_C2 = 13.45, T_OUT2 = 13.9, T_DROPARM = 14.3, T_C3 = 14.8, T_SHAT = 15.8;
        const T_IN3 = 16.8, T_AR3 = 18.3, T_SEE = 18.6, T_STEP = 19.2, T_PICK = 20.4, T_READ = 21.1, T_LOOK = 22.2, T_BACK = 23.2;
        const T_L2 = 23.6, T_L3 = 24.6;
        const T_CTA = 25.4, T_SIG = 26.0, T_TAP = 27.0;
        const chap = (s) => (s < C[1] ? 0 : s < C[2] ? 1 : s < C[3] ? 2 : 3);

        // ---------- night street ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#0f1220", opacity: 1 }, backG);
        const cold = svgEl("rect", { x: -1400, y: -1400, width: 3400, height: 3400, fill: "#0c1428", opacity: 0 }, backG);
        // buildings in the back
        for (const [x, w, h] of [[120, 260, 560], [400, 200, 470], [620, 300, 620], [940, 240, 520], [1200, 260, 580]]) {
          svgEl("rect", { x, y: FL - h, width: w, height: h, fill: "#171a28", stroke: "#000", "stroke-width": 6 }, roomG);
          for (let wy = FL - h + 40; wy < FL - 120; wy += 80) for (let wx = x + 30; wx < x + w - 40; wx += 70) {
            const lit = ((wx * 7 + wy * 13) % 5) === 0;
            svgEl("rect", { x: wx, y: wy, width: 34, height: 44, fill: lit ? "#d9a85a" : "#22263a", opacity: lit ? 0.75 : 1 }, roomG);
          }
        }
        // street lamp on the left
        svgEl("rect", { x: 416, y: FL - 520, width: 12, height: 520, fill: "#2a2d3a", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("path", { d: `M422 ${FL - 520} q0 -30 40 -30 l20 0`, fill: "none", stroke: "#2a2d3a", "stroke-width": 12 }, roomG);
        svgEl("rect", { x: 470, y: FL - 560, width: 46, height: 18, rx: 6, fill: "#ffe2a0", stroke: "#000", "stroke-width": 4 }, roomG);
        const lampBeam = svgEl("polygon", { points: `470,${FL - 545} 516,${FL - 545} 760,${FL} 230,${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.28 }, beams);
        // bus stop: pole with sign + bench
        svgEl("rect", { x: POLE - 6, y: FL - 470, width: 12, height: 470, fill: "#3a3e4c", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("rect", { x: POLE - 40, y: FL - 520, width: 80, height: 60, rx: 8, fill: "#2e6fd8", stroke: "#000", "stroke-width": 5 }, roomG);
        { const e = svgEl("text", { x: POLE, y: FL - 482, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 30, fill: "#fff", "text-anchor": "middle" }, roomG); e.textContent = "BUS"; }
        svgEl("rect", { x: BENCH0, y: SEATY - 70, width: BENCH1 - BENCH0, height: 16, rx: 4, fill: "#5a4030", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("rect", { x: BENCH0 - 6, y: SEATY, width: BENCH1 - BENCH0 + 12, height: 16, rx: 4, fill: "#6a4a36", stroke: "#000", "stroke-width": 5 }, roomG);
        for (const x of [BENCH0 + 10, BENCH1 - 22]) svgEl("rect", { x, y: SEATY + 16, width: 12, height: FL - SEATY - 16, fill: "#2a2d3a", stroke: "#000", "stroke-width": 3 }, roomG);
        svgEl("rect", { x: -1400, y: FL - 12, width: 3400, height: 12, fill: "#1a1d28", stroke: "#000", "stroke-width": 4 }, roomG);
        // wet reflections on the floor
        const puddles = [[300, 140], [700, 180], [1080, 130]].map(([x, w]) => svgEl("ellipse", { cx: x, cy: FL + 40, rx: w, ry: 12, fill: "#3a4a6a", opacity: 0.35 }, roomG));

        // ---------- umbrella ----------
        const umbG = svgEl("g", {}, fxG);
        const canG = svgEl("g", {}, umbG);
        svgEl("path", { d: "M0 0 L0 -126", stroke: "#222", "stroke-width": 5 }, umbG);
        svgEl("path", { d: "M0 0 L0 16 q0 12 -12 12 q-10 0 -10 -10", fill: "none", stroke: "#3a2a1a", "stroke-width": 6, "stroke-linecap": "round" }, umbG);
        umbG.appendChild(canG);
        const CANOPY = "M-125 -70 Q-112 -126 0 -130 Q112 -126 125 -70 Q104 -82 83 -70 Q62 -82 42 -70 Q21 -82 0 -70 Q-21 -82 -42 -70 Q-62 -82 -83 -70 Q-104 -82 -125 -70 Z";
        const canP = svgEl("path", { d: CANOPY, fill: "#d8302e", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, canG);
        for (const x of [-83, -42, 0, 42, 83]) svgEl("path", { d: `M0 -130 Q${x * 0.6} -110 ${x} -72`, fill: "none", stroke: "#8a1a1a", "stroke-width": 3 }, canG);
        const pillG = svgEl("g", { opacity: 0 }, canG);
        const pill = svgEl("rect", { x: -62, y: -118, width: 124, height: 32, rx: 16, fill: "#ffffff", stroke: "#000", "stroke-width": 3 }, pillG);
        const pillT = svgEl("text", { x: 0, y: -96, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#ff3b30", "text-anchor": "middle" }, pillG);
        pillT.textContent = "+ FOLLOW";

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
        // rain
        const NDROP = 140;
        const drops = Array.from({ length: NDROP }, () => svgEl("path", { d: "M0 0 L-5 26", stroke: "#9fb4d8", "stroke-width": 3, "stroke-linecap": "round", opacity: 0.55 }, rainG));
        const splashes = Array.from({ length: 24 }, () => svgEl("path", { d: "M-8 0 Q-4 -8 0 -2 Q4 -8 8 0", fill: "none", stroke: "#9fb4d8", "stroke-width": 2, opacity: 0 }, rainG));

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

        // ---------- her ----------
        function herX(s) {
          const ch = chap(s);
          if (ch === 0) return s < T_OUT0 ? seg(s, T_IN0, T_AR0, 1350, GX) : seg(s, T_OUT0, C[1] - 0.2, GX, -200);
          if (ch === 1) return s < T_OUT1 ? seg(s, T_IN1, T_AR1, 1350, GX) : seg(s, T_OUT1, C[2] - 0.4, GX, -200);
          if (ch === 2) return s < T_OUT2 ? seg(s, T_IN2, T_AR2, 1350, GX) : seg(s, T_OUT2, C[3] - 0.5, GX, -200);
          return s < T_STEP ? seg(s, T_IN3, T_AR3, 1350, GX) : seg(s, T_STEP, T_STEP + 0.8, GX, HX);
        }
        const herMoving = (s) => Math.abs(herX(s + 0.03) - herX(s - 0.03)) > 0.6;
        function herF(s) {
          if (herMoving(s)) return herX(s + 0.03) < herX(s - 0.03) ? -1 : 1;
          if (chap(s) === 3 && s > T_LOOK && s < T_BACK) return -1;
          return 1;
        }
        const phoneOn = (s) => chap(s) === 1;
        function herRaw(s) {
          const ch = chap(s), x = herX(s), f = herF(s), mv = herMoving(s);
          const st = mv ? walking(1350, x, phoneOn(s) ? 24 : 4) : standOn(x, f, FL);
          if (phoneOn(s)) { st.head = 24; reachTo(st, 1, [x + 40 * f, stand - 104], "b"); }
          if (ch === 0) st.head = lerp(st.head, -14, hold(s, T_SMILE - 0.2, T_OUT0, 0.3));
          if (ch === 2) {
            const k = hold(s, T_PUSH - 0.35, T_PUSH + 0.15, 0.25); reachTo(st, k, [GX + 70, stand - 112]); st.torso += 6 * k;
            st.head = lerp(st.head, 10, win(s, T_PUSH - 0.3, T_PUSH));
          }
          if (ch === 3) {
            if (s > T_AR3 && s < T_STEP) st.head = lerp(st.head, -8, win(s, T_SEE - 0.2, T_SEE + 0.2));
            if (s >= T_STEP + 0.8) {
              const pk = win(s, T_PICK - 0.6, T_PICK);
              if (s < T_PICK) { reachTo(st, pk, UH0); st.torso += 26 * pk; st.head = lerp(st.head, 18, pk); }
              else {
                const rd = win(s, T_PICK, T_READ);
                const up = win(s, T_CTA, T_CTA + 0.5);
                const hx = lerp(lerp(UH0[0], x + 46 * f, rd), x + 30, up), hy = lerp(lerp(UH0[1], stand - 36, rd), stand - 116, up);
                reachTo(st, 1, [hx, hy]);
                st.torso += 26 * (1 - rd);
                st.head = lerp(18, 6, rd);
                st.head = lerp(st.head, -14, hold(s, T_LOOK, T_BACK, 0.3));
                st.head = lerp(st.head, -10, win(s, T_CTA, T_CTA + 0.5));
                const tp = hold(s, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [x + 30, stand - 212 + 5 * win(s, T_TAP - 0.08, T_TAP)], "b");
              }
            }
          }
          return st;
        }

        // ---------- him ----------
        function himX(s) {
          const ch = chap(s);
          if (ch === 0) return s < T_OUT0 ? HX : seg(s, T_OUT0 + 0.1, C[1] - 0.2, HX, -90);
          return HX;
        }
        const himMoving = (s) => Math.abs(himX(s + 0.03) - himX(s - 0.03)) > 0.6;
        // umbrella hand: over himself (0) or over her (1), or lowered (DAY 90)
        function coverK(s) {
          const ch = chap(s);
          if (ch === 0) return sm(s, T_AR0 - 0.2, T_AR0 + 0.4);
          if (ch === 1) return sm(s, T_AR1 - 0.1, T_AR1 + 0.4) * (1 - sm(s, T_OUT1 + 0.5, T_OUT1 + 1.2));
          if (ch === 2) return sm(s, T_AR2 - 0.1, T_AR2 + 0.4) * (1 - sm(s, T_PUSH - 0.05, T_PUSH + 0.25));
          return 0;
        }
        const lowK = (s) => (chap(s) === 2 ? sm(s, T_DROPARM, T_DROPARM + 0.8) : 0);
        function himRaw(s) {
          const ch = chap(s), x = himX(s);
          const st = himMoving(s) ? walking(HX, x, 4) : standOn(x, -1, FL);
          const k = coverK(s), lo = lowK(s);
          const overHer = herX(s) + 15;
          let ux = lerp(x - 35, overHer, k), uy = stand - 116;
          if (ch === 2 && s > T_PUSH && s < T_PUSH + 0.5) ux += 30 * Math.sin(Math.PI * (s - T_PUSH) / 0.5);
          ux = lerp(ux, x - 58, lo); uy = lerp(uy, stand - 6, lo);
          reachTo(st, 1, [ux, uy]);
          if (ch === 0) st.head = lerp(st.head, -10, hold(s, T_SMILE - 0.2, T_OUT0 + 0.3, 0.3));
          if (ch === 1) st.head = lerp(st.head, 8, win(s, T_C1, T_C1 + 0.5));
          if (ch === 2) { st.head = lerp(st.head, 28, win(s, T_DROPARM, T_DROPARM + 0.9)); st.torso += 8 * win(s, T_C3, T_C3 + 0.8); }
          return st;
        }
        const umbTilt = (s) => (chap(s) === 2 ? -10 * Math.sin(Math.PI * clamp((s - T_PUSH) / 0.5, 0, 1)) - 75 * lowK(s) : 0);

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

        let canC = [HX, 300];
        function camAt(s) {
          const ch = chap(s);
          let cx = TX, cy = 400, z = 1.45;
          if (ch === 0) z = lerp(1.4, 1.5, s / C[1]);
          if (ch === 1) z = lerp(1.45, 1.55, (s - C[1]) / 5.5);
          if (ch === 2) { z = lerp(1.45, 1.7, sm(s, T_C2, T_SHAT)); cx = lerp(TX, HX - 10, sm(s, T_C2, T_SHAT)); cy = lerp(400, 380, sm(s, T_C2, T_SHAT)); }
          if (ch === 3) {
            if (s < T_PICK) { z = lerp(1.4, 1.65, sm(s, C[3], T_PICK)); cx = lerp(TX, 790, sm(s, T_AR3, T_PICK)); cy = lerp(400, 420, sm(s, T_STEP, T_PICK)); }
            else if (s < T_LOOK) { const q = sm(s, T_PICK, T_READ + 0.4); z = lerp(1.65, 2.0, q); cx = lerp(790, HX + 20, q); cy = lerp(420, 380, q); }
            else if (s < T_CTA) { const q = sm(s, T_LOOK, T_LOOK + 0.8); z = lerp(2.0, 1.5, q); cx = lerp(HX + 20, TX, q); cy = lerp(380, 400, q); }
            else { const q = sm(s, T_CTA, T_SIG + 0.3); z = lerp(1.5, 2.6, q); cx = lerp(TX, canC[0], q); cy = lerp(400, canC[1] + 20, q); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "RAIN."], [1.0, "HE WAITED WITH AN UMBRELLA."], [T_SMILE, "SHE SMILES.", 1], [C[1] + 0.3, "RAIN."], [T_C1, "SHE DOESN'T LOOK UP.", 2], [C[2] + 0.3, "RAIN."], [T_PUSH, "\"I'M FINE.\"", 0], [T_DROPARM + 0.1, "SHE WALKS INTO THE RAIN.", 3], [C[3] + 0.3, "RAIN."], [T_SEE, "NOBODY TODAY.", 0], [T_PICK - 0.4, "JUST HIS UMBRELLA."], [T_READ + 0.4, ""], [T_LOOK, "SHE LOOKS AROUND. NOBODY.", 3]];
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

        function render(t) {
          const s = t, ch = chap(s);
          const mp = drawFig(him, livePose(himRaw, s, 0.3), -1);
          const hOn = ch < 3 && himX(s) > -150;
          him.g.setAttribute("opacity", hOn ? 1 : 0);
          const hp = drawFig(her, livePose(herRaw, s, 1.4), herF(s));
          bun.setAttribute("cx", r1(hp.head[0] - 25 * herF(s))); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const herOn = herX(s) > -150 && herX(s) < 1320;
          her.g.setAttribute("opacity", herOn ? 1 : 0); bun.setAttribute("opacity", herOn ? 1 : 0);

          // umbrella
          let uh, tilt = 0, sx = 1, holder;
          if (ch < 3) { holder = "him"; uh = mp.hands[0]; tilt = umbTilt(s); }
          else if (s < T_PICK) { holder = "lean"; uh = UH0; tilt = 16; sx = 0.12; }
          else { holder = "her"; uh = hp.hands[0]; sx = lerp(0.12, 1, sm(s, T_CTA + 0.3, T_SIG)); tilt = 0; }
          umbG.setAttribute("opacity", holder === "him" && !hOn ? 0 : 1);
          const tapped = s > T_TAP;
          const bump = tapped ? 1 + 0.08 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          umbG.setAttribute("transform", `translate(${r1(uh[0])} ${r1(uh[1])}) rotate(${tilt.toFixed(2)})`);
          canG.setAttribute("transform", `scale(${(sx * bump).toFixed(3)} ${bump.toFixed(3)})`);
          canC = [uh[0], uh[1] - 102];
          pillG.setAttribute("opacity", ch === 3 && s > T_SIG - 0.1 ? 1 : 0);
          pillT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; pillT.setAttribute("font-size", tapped ? 13 : 15);
          pill.setAttribute("fill", tapped ? "#ff3b30" : "#ffffff"); pillT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");

          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const pOn = phoneOn(s) && herOn, pp = hp.hands[1];
          herPhone.setAttribute("opacity", pOn ? 1 : 0); herPhone.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1] - 4)})`);
          herGlow.setAttribute("cx", r1(pp[0])); herGlow.setAttribute("cy", r1(pp[1])); herGlow.setAttribute("opacity", pOn ? (0.6 + 0.15 * Math.sin(s * 5)).toFixed(3) : 0);
          const sq = hold(s, T_SMILE, T_SMILE + 1.4, 0.3);
          smile.setAttribute("opacity", sq.toFixed(3)); smile.setAttribute("transform", `translate(${r1(hp.head[0])} ${r1(hp.head[1] - 60 - 26 * (s - T_SMILE))}) scale(${(0.8 * backOut(sq)).toFixed(3)})`);
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(canC[0] + Math.cos(aa) * 140 * Math.sqrt(q))} ${r1(canC[1] + Math.sin(aa) * 80 * Math.sqrt(q))}) scale(${(0.45 - 0.2 * q).toFixed(2)})`); });

          // heart meter above him
          const shat = s > T_SHAT;
          hm.setAttribute("opacity", s > 0.3 && !shat && hOn ? 1 : 0);
          const jolt = [T_C1, T_C2, T_C3].reduce((j, tc) => j + (s > tc && s < tc + 0.25 ? 6 * Math.sin((s - tc) * 80) * (1 - (s - tc) / 0.25) : 0), 0);
          const hmX = mp.head[0] + 92, hmY = mp.head[1] - 112;
          hm.setAttribute("transform", `translate(${r1(hmX + jolt)} ${r1(hmY)}) scale(0.6)`);
          cracks.forEach((e, i) => e.setAttribute("opacity", s > [T_C1, T_C2, T_C3][i] ? 1 : 0));
          const lvl = (s > T_C1 ? 1 : 0) + (s > T_C2 ? 1 : 0) + (s > T_C3 ? 1 : 0) + (s > T_SHAT ? 1 : 0);
          hmH.setAttribute("fill", ["#ff3b30", "#e8332a", "#c42c26", "#9e2622", "#9e2622"][lvl]);
          him.g.style.filter = `brightness(${LIGHT[lvl].toFixed(3)})`;
          shards.forEach((e, i) => { const q = clamp((s - T_SHAT) / 1.2, 0, 1), aa = (i / 6) * Math.PI * 2 + 0.4; const px = HX + 92 + 70 * Math.cos(aa) * q, py = stand - 262 + (-60 * Math.sin(aa) - 30) * q + 520 * q * q; e.setAttribute("opacity", shat && q < 1 && ch === 2 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(px)} ${r1(py)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          cold.setAttribute("opacity", (0.08 * ch + 0.1 * (ch === 3 ? 1 : 0)).toFixed(3));
          lampBeam.setAttribute("opacity", (0.28 - 0.04 * ch + 0.1 * win(s, T_TAP, T_TAP + 0.6)).toFixed(3));

          // rain (blocked under the open canopy)
          const rainK = 1 - win(s, T_TAP, T_TAP + 0.8);
          const open = sx > 0.9 && Math.abs(tilt) < 25;
          const halfW = 122 * sx, rimY = uh[1] - 74;
          const vx = c[1], top = c[2] - 760 / c[0], span = 1500 / c[0], wide = 1180 / c[0];
          drops.forEach((e, i) => {
            const x = vx - wide / 2 + frac(i * 0.6180339 + 0.13) * wide + 20;
            const y = top + frac(s * 1.5 + i * 0.3719) * span;
            const covered = open && Math.abs(x - uh[0]) < halfW && y > rimY - 40 && y < FL;
            const below = y > FL - 20;
            e.setAttribute("opacity", !covered && !below ? (0.55 * rainK).toFixed(3) : 0);
            e.setAttribute("transform", `translate(${r1(x)} ${r1(y)})`);
          });
          splashes.forEach((e, i) => {
            const ph = frac(s * 2.2 + i * 0.417), x = vx - wide / 2 + frac(i * 0.381 + 0.7) * wide;
            e.setAttribute("opacity", ph < 0.3 ? ((1 - ph / 0.3) * 0.7 * rainK).toFixed(3) : 0);
            e.setAttribute("transform", `translate(${r1(x)} ${FL - 2}) scale(${(0.6 + ph * 2).toFixed(2)} 1)`);
          });
          puddles.forEach((p, i) => p.setAttribute("opacity", (0.3 + 0.08 * Math.sin(s * 3 + i)).toFixed(3)));

          tag.textContent = s < T_L2 - 0.2 ? TAGS[ch].slice(0, Math.floor((s - C[ch]) * 20) + 1) : "";
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          let cf = 0; for (const cc of [C[1], C[2], C[3]]) cf = Math.max(cf, 1 - Math.abs(s - cc) / 0.14);
          cut.style.opacity = clamp(cf, 0, 1).toFixed(3);
          const L2 = "SHE ONLY FELT THE RAIN", L3 = "WHEN HE STOPPED COMING.";
          E("head").innerHTML = `<div>HE HELD HER UMBRELLA EVERY NIGHT.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "DON'T WAIT FOR THE RAIN TO NOTICE.";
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
