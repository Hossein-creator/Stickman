        // ---------- "the scarf" (ONE-SIDED LOVE, format 2, she loves, he ignores): a bus stop on a snowy night. DAY 1 she wraps a red scarf she knitted around his neck, he smiles. DAY 30 she wraps it, he doesn't look up from his phone. DAY 90 she wraps it, he pulls it off and drops it in the snow. DAY 365 she comes without a scarf, stops at a distance, then walks away; he looks up, he's cold, he looks for her, finds the old scarf in the snow and holds it: nobody. FOLLOW: the scarf's knitted label unfolds into "+ FOLLOW", he taps it → "FOLLOWING ✓", the snow turns into hearts. ----------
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
        const FX = E("fx");
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- beats ----------
        const C = [0, 5.0, 10.0, 15.0];                          // DAY 1 / 30 / 90 / 365
        const ARR = 2.0, WRAP = 0.9, T_SMILE = 3.1;               // per chapter: arrive at C+ARR, wrap for WRAP s
        const T_OFF = 12.6, T_DROP = 13.2;
        const T_STOPX = 16.6, T_STOP = 17.4, T_TURN = 17.9, T_GONE = 19.6, T_LOOKUP = 19.4, T_LOOKR = 20.0, T_LOOKL = 20.5, T_PICK = 21.2, T_HOLD = 21.9;
        const T_L2 = 23.6, T_L3 = 24.6;
        const T_CTA = 25.8, T_LAB = 26.2, T_TAP = 27.3;
        const HX = 790, SHX = 666, SFX = 868;
        const chap = (s) => (s < C[1] ? 0 : s < C[2] ? 1 : s < C[3] ? 2 : 3);

        // ---------- night street + bus stop ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#0b0d14" }, backG);
        const cold = svgEl("rect", { x: -1400, y: -1400, width: 3400, height: 3400, fill: "#0c1428", opacity: 0 }, backG);
        for (let i = 0; i < 16; i++) {
          const x = -900 + i * 170 + ((i * 37) % 40), h = 300 + ((i * 97) % 280);
          svgEl("rect", { x, y: FL - 40 - h, width: 150, height: h, fill: "#141722", stroke: "#000", "stroke-width": 4 }, roomG);
          for (let r = 0; r < Math.floor(h / 60); r++) for (let c = 0; c < 3; c++) if ((i * 7 + r * 3 + c) % 5 === 0) svgEl("rect", { x: x + 18 + c * 42, y: FL - 20 - h + r * 60, width: 22, height: 28, fill: "#e8c878", opacity: 0.45 }, roomG);
        }
        // snow on the ground
        svgEl("rect", { x: -1400, y: FL - 26, width: 3400, height: 26, fill: "#dfe6f0", stroke: "#000", "stroke-width": 5 }, roomG);
        for (let i = 0; i < 30; i++) svgEl("ellipse", { cx: -900 + i * 110, cy: FL - 26, rx: 50, ry: 8, fill: "#dfe6f0" }, roomG);
        // shelter
        svgEl("rect", { x: 700, y: FL - 400, width: 300, height: 330, fill: "#8ab0d0", opacity: 0.16, stroke: "#000", "stroke-width": 5 }, roomG);
        for (const x of [700, 1000]) svgEl("rect", { x: x - 8, y: FL - 430, width: 16, height: 404, fill: "#3a3e48", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("rect", { x: 670, y: FL - 446, width: 360, height: 26, fill: "#4a4e58", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("path", { d: `M680 ${FL - 452} Q850 ${FL - 470} 1020 ${FL - 452}`, fill: "none", stroke: "#e8eef6", "stroke-width": 12, "stroke-linecap": "round" }, roomG);
        svgEl("rect", { x: 810, y: FL - 120, width: 170, height: 16, fill: "#5a4a3a", stroke: "#000", "stroke-width": 4 }, roomG);
        for (const x of [826, 964]) svgEl("rect", { x: x - 5, y: FL - 104, width: 10, height: 78, fill: "#2a2a30", stroke: "#000", "stroke-width": 3 }, roomG);
        // bus sign + street lamp
        svgEl("rect", { x: 1096, y: FL - 400, width: 10, height: 374, fill: "#3a3e48", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("circle", { cx: 1101, cy: FL - 410, r: 34, fill: "#2a6ad8", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("text", { x: 1101, y: FL - 402, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 22, fill: "#fff", "text-anchor": "middle" }, roomG).textContent = "BUS";
        for (const lx of [380]) {
          svgEl("polygon", { points: `${lx - 30},${FL - 500} ${lx + 30},${FL - 500} ${lx + 200},${FL} ${lx - 200},${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.22 }, beams);
          svgEl("rect", { x: lx - 6, y: FL - 510, width: 12, height: 484, fill: "#2e323c", stroke: "#000", "stroke-width": 4 }, roomG);
          svgEl("path", { d: `M${lx - 34} ${FL - 500} L${lx + 34} ${FL - 500} L${lx + 20} ${FL - 530} L${lx - 20} ${FL - 530} Z`, fill: "#f2dc9a", stroke: "#000", "stroke-width": 4 }, roomG);
        }

        // ---------- figures + props ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        // scarf: a ring around the neck + a hanging end (on him), or a loose strip (in hand / on the ground)
        const scarf = svgEl("g", {}, fxG);
        const sRing = svgEl("ellipse", { rx: 30, ry: 12, fill: "none", stroke: "#000", "stroke-width": 22 }, scarf);
        const sRing2 = svgEl("ellipse", { rx: 30, ry: 12, fill: "none", stroke: "#e0302a", "stroke-width": 13 }, scarf);
        const sEnd = svgEl("path", { fill: "#e0302a", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, scarf);
        const loose = svgEl("path", { fill: "none", stroke: "#000", "stroke-width": 26, "stroke-linecap": "round", "stroke-linejoin": "round" }, fxG);
        const loose2 = svgEl("path", { fill: "none", stroke: "#e0302a", "stroke-width": 16, "stroke-linecap": "round", "stroke-linejoin": "round" }, fxG);
        const snowCap = svgEl("path", { fill: "none", stroke: "#eef3fa", "stroke-width": 10, "stroke-linecap": "round", opacity: 0 }, fxG);
        // FOLLOW label on the scarf end
        const lab = svgEl("g", { opacity: 0 }, fxG);
        const labR = svgEl("rect", { x: -76, y: -24, width: 152, height: 48, rx: 8, fill: "#3a7bd5", stroke: "#000", "stroke-width": 5 }, lab);
        const labT = svgEl("text", { x: 0, y: 8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 22, fill: "#fff", "text-anchor": "middle" }, lab);
        const hisPhone = svgEl("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 3 }, fxG);
        const hisGlow = svgEl("circle", { r: 55, fill: "url(#phoneGlow2)", opacity: 0.7 }, fxG);
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        const hm = svgEl("g", { opacity: 0 }, fxG);
        svgEl("circle", { r: 60, fill: "url(#fireGlow)", opacity: 0.5 }, hm);
        const hmH = svgEl("path", { d: HEART, fill: "#ff3b30", stroke: "#000", "stroke-width": 5 }, hm);
        const cracks = ["M-2 -34 L6 -20 L-4 -8", "M-4 -8 L8 4 L-2 16", "M-2 16 L4 28 M-30 -30 L-18 -18 L-26 -6 M28 -28 L18 -14 L26 -2"].map((d) => svgEl("path", { d, fill: "none", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, hm));
        const shards = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: ["M0 0 L-20 -16 L-6 -24 Z", "M0 0 L18 -18 L6 -26 Z", "M0 0 L-22 8 L-12 18 Z", "M0 0 L20 8 L10 20 Z", "M0 0 L-8 18 L6 22 Z", "M0 0 L-4 -20 L12 -14 Z"][i], fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const smile = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const breath = Array.from({ length: 3 }, () => svgEl("circle", { r: 12, fill: "#dfe6f0", opacity: 0 }, fxG));
        // snowflakes (screen space)
        const flakes = Array.from({ length: 70 }, (_, i) => ({ x: (i * 137.5) % 1080, y0: (i * 263) % 1920, sp: 50 + (i % 7) * 14, r: 2.5 + (i % 4), el: svgEl("circle", { r: 2.5 + (i % 4), fill: "#eef3fa", opacity: 0.7 }, FX) }));
        const fHearts = flakes.map((f) => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, FX));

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

        // ---------- paths ----------
        function herX(s) {
          const ch = chap(s);
          if (ch < 3) { const a = C[ch] + 0.2; return lerp(60, SHX, clamp((s - a) / (ARR - 0.2), 0, 1)) - (s > C[ch] + ARR + WRAP + 1.4 ? lerp(0, 0, 0) : 0); }
          if (s < T_STOP) return lerp(60, 470, clamp((s - C[3] - 0.2) / (T_STOPX - C[3] - 0.2), 0, 1));
          if (s < T_TURN) return 470;
          return lerp(470, -300, clamp((s - T_TURN) / (T_GONE - T_TURN + 1.2), 0, 1));
        }
        const herF = (s) => (chap(s) === 3 && s > T_TURN - 0.1 ? -1 : 1);
        const wrapK = (s) => { const ch = chap(s); if (ch === 3) return 0; const a = C[ch] + ARR; return hold(s, a - 0.1, a + WRAP + 0.2, 0.25); };
        const onNeck = (s) => { const ch = chap(s); if (ch === 3) return 0; const a = C[ch] + ARR; let k = sm(s, a + 0.1, a + WRAP); if (ch === 2) k *= 1 - sm(s, T_OFF, T_OFF + 0.2); return k; };
        const phoneOn = (s) => { const ch = chap(s); return ch === 1 || ch === 2 || (ch === 3 && s < T_LOOKUP) ? 1 : 0; };
        function himX(s) { if (s < T_PICK - 0.6) return HX; return lerp(HX, SFX - 66, sm(s, T_PICK - 0.6, T_PICK)); }
        const himF = (s) => (s > T_LOOKR && s < T_LOOKL ? 1 : s > T_PICK - 0.7 && s < T_HOLD + 0.2 ? 1 : -1);
        const shiver = (s) => (s > T_LOOKUP ? 2.4 * Math.sin(s * 60) * (1 - sm(s, T_HOLD, T_HOLD + 0.8) * 0.6) * (s > T_TAP ? 0 : 1) : 0);

        function himRaw(s) {
          const x = himX(s), ch = chap(s), f = himF(s);
          const st = s > T_PICK - 0.6 && s < T_PICK ? walking(HX, x, 10) : standOn(x, f, FL);
          // phone at chest
          const ph = phoneOn(s) * (ch === 1 ? sm(s, C[1], C[1] + 0.3) : 1);
          reachTo(st, ph, [x + 30 * f, FL - 214], "a"); st.head = lerp(st.head, 26, ph);
          if (ch === 0) st.head = lerp(st.head, -12, hold(s, T_SMILE - 0.4, T_SMILE + 1.1, 0.3));
          // DAY 90: pulls it off with his free hand, drops it
          if (ch === 2) { const k = hold(s, T_OFF - 0.35, T_DROP + 0.1, 0.2); reachTo(st, k, [lerp(x - 6, x + 64, sm(s, T_OFF, T_DROP)), lerp(FL - 288, FL - 220, sm(s, T_OFF, T_DROP))], "b"); }
          // DAY 365: looks up, cold, arms around himself, looks around, kneels for the scarf, holds it
          if (s > T_LOOKUP) {
            const c = sm(s, T_LOOKUP, T_LOOKUP + 0.4) * (1 - sm(s, T_PICK - 0.7, T_PICK - 0.4));
            st.hx += shiver(s); st.head = lerp(st.head, -6, sm(s, T_LOOKUP, T_LOOKUP + 0.4));
            reachTo(st, c, [x + 22 * f, FL - 250], "a"); reachTo(st, c, [x - 10 * f, FL - 246], "b");
            const kn = hold(s, T_PICK - 0.2, T_HOLD, 0.35);
            st.hy += 70 * kn; st.torso += 30 * kn; st.head += 16 * kn;
            reachTo(st, kn, [SFX, FL - 30], "a"); reachTo(st, kn, [SFX - 16, FL - 26], "b");
            const hd = sm(s, T_HOLD - 0.2, T_HOLD + 0.4);
            reachTo(st, hd, [x + 20 * f, FL - 236], "a"); reachTo(st, hd, [x + 6 * f, FL - 226], "b");
            st.head = lerp(st.head, 22, hd * (1 - sm(s, T_HOLD + 0.8, T_HOLD + 1.3)));
            st.head = lerp(st.head, -4, hd * sm(s, T_HOLD + 0.8, T_HOLD + 1.3));
            reachTo(st, hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25), [x + 70 * f, FL - 170 + 6 * win(s, T_TAP - 0.08, T_TAP)], "a");
          }
          return st;
        }
        function herRaw(s) {
          const x = herX(s), ch = chap(s), f = herF(s);
          const mv = Math.abs(herX(s + 0.03) - herX(s - 0.03)) > 0.6;
          const st = mv ? walking(ch === 3 && s > T_TURN ? 470 : 60, x, ch === 3 ? 14 : 2) : standOn(x, f, FL);
          // carries the folded scarf, then wraps it around his neck
          const w = wrapK(s);
          reachTo(st, w, [HX - 18, FL - 282 + 8 * Math.sin(s * 9)], "a"); reachTo(st, w, [HX - 30, FL - 270], "b");
          st.torso += 10 * w; st.head = lerp(st.head, -6, w);
          if (ch === 1 || ch === 2) st.head = lerp(st.head, 16, hold(s, C[ch] + ARR + WRAP, C[ch + 1] - 0.3, 0.4));
          if (ch === 3) { const l = hold(s, T_STOPX, T_TURN, 0.3); st.head = lerp(st.head, -4, l); st.head = lerp(st.head, 24, sm(s, T_TURN, T_TURN + 0.6)); }
          return st;
        }
        const scarfNeck = (hp, f) => [hp.head[0] - 4 * f, hp.head[1] + 42];

        // ---------- HTML overlays ----------
        const tag = document.createElement("div");
        tag.style.cssText = "position:absolute;left:120px;top:1500px;font-family:HFMono,monospace;font-weight:700;font-size:30px;letter-spacing:0.18em;color:#ff6a60";
        E("stage").appendChild(tag);
        const cap = document.createElement("div"); cap.id = "cap";
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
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
          let cx = 640, cy = 400, z = 1.35;
          if (ch === 0) z = lerp(1.3, 1.4, s / C[1]);
          if (ch === 1) z = lerp(1.4, 1.5, (s - C[1]) / 5);
          if (ch === 2) { cx = lerp(640, 720, sm(s, T_OFF - 1, T_DROP)); z = lerp(1.4, 1.6, sm(s, C[2], T_DROP)); }
          if (ch === 3) {
            if (s < T_GONE) { cx = lerp(620, 560, sm(s, C[3], T_STOP)); z = lerp(1.3, 1.35, sm(s, C[3], T_STOP)); }
            else if (s < T_CTA) { cx = lerp(560, 780, sm(s, T_GONE - 0.4, T_PICK)); z = lerp(1.35, 1.7, sm(s, T_GONE, T_HOLD + 0.5)); cy = lerp(400, 380, sm(s, T_GONE, T_HOLD)); }
            else { cx = lerp(780, 800, sm(s, T_CTA, T_LAB)); z = lerp(1.7, 1.9, sm(s, T_CTA, T_LAB + 0.4)); cy = lerp(380, FL - 250, sm(s, T_CTA, T_LAB)); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "SHE KNITTED HIM A SCARF."], [T_SMILE, "HE SMILED.", 1], [C[1] + 0.3, "SHE WRAPS IT AROUND HIM."], [C[1] + ARR + WRAP, "HE DOESN'T LOOK UP.", 1], [C[2] + 0.3, "SHE WRAPS IT AGAIN."], [T_OFF, "HE TAKES IT OFF.", 1], [C[3] + 0.3, "ONE DAY SHE STOPS."], [T_GONE - 0.3, "HE'S COLD.", 1], [T_HOLD, "HE LOOKS FOR HER. NOBODY.", 4]];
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
          const s = t, c = camAt(s), ch = chap(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const mp = drawFig(him, livePose(himRaw, s, 0.3), himF(s));
          const hp = drawFig(her, livePose(herRaw, s, 1.4), herF(s));
          const hOff = herX(s) < -250;
          her.g.setAttribute("opacity", hOff ? 0 : 1); bun.setAttribute("opacity", hOff ? 0 : 1);
          bun.setAttribute("cx", r1(hp.head[0] - 25 * herF(s))); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const lvl = (s > C[1] + ARR + WRAP ? 1 : 0) + (s > T_OFF ? 1 : 0) + (s > C[3] + 0.3 ? 1 : 0) + (s > T_STOP ? 1 : 0);
          her.g.style.filter = `brightness(${LIGHT[lvl].toFixed(3)})`; bun.style.filter = her.g.style.filter;
          // scarf
          const nk = onNeck(s), hf = himF(s), np = scarfNeck(mp, hf);
          const inHand = ch < 3 && s < C[ch] + ARR + 0.1 ? 1 : 0; // folded in her hands on the way in
          scarf.setAttribute("opacity", nk > 0.02 ? 1 : 0);
          scarf.setAttribute("transform", `translate(${r1(np[0])} ${r1(np[1])}) scale(${(0.6 + 0.4 * nk).toFixed(3)})`);
          sEnd.setAttribute("d", `M${-14 * hf} 4 L${-30 * hf} 70 L${-6 * hf} 74 L${4 * hf} 8 Z`);
          let lp = null;
          if (inHand) { const h = hp.hands[0]; lp = [[h[0] - 14, h[1] - 4], [h[0] + 14, h[1] - 4], [h[0] + 14, h[1] + 10], [h[0] - 14, h[1] + 10]]; }
          if (ch === 2 && s > T_OFF + 0.1) {
            if (s < T_DROP) { const h = mp.hands[1]; lp = [[h[0], h[1]], [h[0] + 10, h[1] + 40], [h[0] - 4, h[1] + 80]]; }
            else { const q = clamp((s - T_DROP) / 0.4, 0, 1), h = mp.hands[1]; const gy = FL - 26; lp = [[lerp(h[0], SFX - 60, q), lerp(h[1], gy, q * q)], [lerp(h[0] + 10, SFX, q), lerp(h[1] + 40, gy - 4, q * q)], [lerp(h[0] - 4, SFX + 60, q), lerp(h[1] + 80, gy, q * q)]]; }
          }
          if (ch === 3) {
            const gy = FL - 26;
            if (s < T_PICK + 0.2) lp = [[SFX - 60, gy], [SFX, gy - 4], [SFX + 60, gy]];
            else { const q = sm(s, T_PICK + 0.2, T_HOLD + 0.2), h = mp.hands[0], h2 = mp.hands[1]; lp = [[lerp(SFX - 60, h2[0] - 6, q), lerp(gy, h2[1], q)], [lerp(SFX, h[0] + 8, q), lerp(gy - 4, h[1] + 6, q)], [lerp(SFX + 60, h[0] + 26 * hf, q), lerp(gy, h[1] + 60, q)]]; }
          }
          const ld = lp ? "M" + lp.map((p) => `${r1(p[0])} ${r1(p[1])}`).join(" L") : "M0 0";
          loose.setAttribute("d", ld); loose2.setAttribute("d", ld);
          loose.setAttribute("opacity", lp ? 1 : 0); loose2.setAttribute("opacity", lp ? 1 : 0);
          snowCap.setAttribute("d", ch === 3 && s < T_PICK + 0.2 ? `M${SFX - 50} ${FL - 34} L${SFX + 50} ${FL - 36}` : "M0 0");
          snowCap.setAttribute("opacity", ch === 3 ? 0.9 : 0);
          // FOLLOW label from the scarf end
          const end = lp ? lp[lp.length - 1] : [0, 0];
          const lq = sm(s, T_LAB, T_LAB + 0.5), tapped = s > T_TAP;
          lab.setAttribute("opacity", lq.toFixed(3));
          const bump = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          const LX = end[0] + 40 * hf, LY = end[1] + 34;
          lab.setAttribute("transform", `translate(${r1(LX)} ${r1(LY)}) scale(${(backOut(lq) * bump).toFixed(3)})`);
          labR.setAttribute("fill", tapped ? "#ff3b30" : "#3a7bd5");
          labT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; labT.setAttribute("font-size", tapped ? 18 : 22);
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(LX + Math.cos(aa) * 120 * Math.sqrt(q))} ${r1(LY + Math.sin(aa) * 80 * Math.sqrt(q))}) scale(${(0.5 - 0.2 * q).toFixed(2)})`); });
          // his phone
          const pOn = phoneOn(s) && !(ch === 2 && s > T_OFF - 0.3 && s < T_DROP + 0.1 && false);
          const pp = mp.hands[0];
          hisPhone.setAttribute("opacity", pOn ? 1 : 0); hisPhone.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1])})`);
          hisGlow.setAttribute("cx", r1(pp[0])); hisGlow.setAttribute("cy", r1(pp[1])); hisGlow.setAttribute("opacity", pOn ? (0.6 + 0.15 * Math.sin(s * 5)).toFixed(3) : 0);
          // his smile (DAY 1)
          const sq = hold(s, T_SMILE, T_SMILE + 1.4, 0.3);
          smile.setAttribute("opacity", sq.toFixed(3)); smile.setAttribute("transform", `translate(${r1(mp.head[0] - 30)} ${r1(mp.head[1] - 70 - 30 * (s - T_SMILE))}) scale(${(0.9 * backOut(sq)).toFixed(3)})`);
          // breath puffs when he's cold
          breath.forEach((b, i) => { const q = frac((s - T_LOOKUP) * 0.8 + i / 3); const on = s > T_LOOKUP && s < T_CTA; b.setAttribute("opacity", on ? (0.5 * (1 - q)).toFixed(3) : 0); b.setAttribute("cx", r1(mp.head[0] + hf * (36 + 40 * q))); b.setAttribute("cy", r1(mp.head[1] + 6 - 20 * q)); b.setAttribute("r", r1(8 + 14 * q)); });
          // heart meter above her
          const shat = s > T_STOP;
          hm.setAttribute("opacity", s > 0.3 && !shat && !hOff ? 1 : 0);
          const CR = [C[1] + ARR + WRAP, T_OFF, C[3] + 0.3];
          const jolt = CR.reduce((j, tc) => j + (s > tc && s < tc + 0.25 ? 6 * Math.sin((s - tc) * 80) * (1 - (s - tc) / 0.25) : 0), 0);
          hm.setAttribute("transform", `translate(${r1(hp.head[0] + jolt)} ${r1(hp.head[1] - 110)}) scale(0.7)`);
          cracks.forEach((e, i) => e.setAttribute("opacity", s > CR[i] ? 1 : 0));
          hmH.setAttribute("fill", ["#ff3b30", "#e8332a", "#c42c26", "#9e2622", "#9e2622"][lvl]);
          shards.forEach((e, i) => { const q = clamp((s - T_STOP) / 1.2, 0, 1), aa = (i / 6) * Math.PI * 2 + 0.4; const sx = 470 + 70 * Math.cos(aa) * q, sy = FL - 420 + (-60 * Math.sin(aa) - 30) * q + 520 * q * q; e.setAttribute("opacity", shat && q < 1 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          cold.setAttribute("opacity", (0.08 * ch + 0.15 * (s > T_GONE ? 1 : 0)).toFixed(3));
          // snow (turns into hearts after the tap)
          const hk = sm(s, T_TAP, T_TAP + 0.6);
          flakes.forEach((f, i) => { const y = (f.y0 + s * f.sp * (1 + 0.6 * (s > T_GONE ? 1 : 0))) % 1920, x = f.x + 18 * Math.sin(s * 0.8 + i); f.el.setAttribute("cx", r1(x)); f.el.setAttribute("cy", r1(y)); f.el.setAttribute("opacity", (0.7 * (1 - hk)).toFixed(3)); fHearts[i].setAttribute("transform", `translate(${r1(x)} ${r1(y)}) scale(${(0.6 + 0.1 * (i % 4)).toFixed(2)})`); fHearts[i].setAttribute("opacity", (0.85 * hk).toFixed(3)); });

          tag.textContent = s < T_L2 - 0.2 ? TAGS[ch].slice(0, Math.floor((s - C[ch]) * 20) + 1) : "";
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          let cf = 0; for (const cc of [C[1], C[2], C[3]]) cf = Math.max(cf, 1 - Math.abs(s - cc) / 0.14);
          cut.style.opacity = clamp(cf, 0, 1).toFixed(3);
          const L2 = "HE ONLY FELT IT", L3 = "WHEN IT WAS GONE.";
          E("head").innerHTML = `<div>SHE KEPT HIM WARM EVERY WINTER.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "KEEP THE ONE WHO KEEPS YOU WARM.";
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
