        // ---------- "the porch light" (ONE-SIDED LOVE, format 2, she loves, he ignores): front of their house at night, the porch light is on, she waits at the door. DAY 1 he comes home, she opens her arms, they hug, heart, they go in together. DAY 30 he comes home on his phone and walks right past her inside. DAY 90 3 AM: she fell asleep on the step waiting; he walks past her and switches the porch light off himself; her heart breaks. DAY 365 he comes home: the light is off, nobody at the door. He looks around: nobody. FOLLOW: the light switch plate turns into "+ FOLLOW", he presses it → red "FOLLOWING ✓" and the porch light comes on, for nobody. ----------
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
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const TX = 560, DOORX = 330, SHX = 470, HSTOP = 580, H3 = 520, SW = [430, stand - 70], LAMP = [DOORX, FL - 380];
        const C = [0, 5.5, 11.0, 16.5];
        const T_IN0 = 0.3, T_AR0 = 2.0, T_HUG = 2.3, T_SMILE = 2.8, T_OUT0 = 3.9;
        const T_IN1 = 5.8, T_C1 = 7.9, T_PASS1 = 8.9;
        const T_IN2 = 11.3, T_AR2 = 13.0, T_OFF = 13.5, T_C2 = 13.6, T_C3 = 14.6, T_SHAT = 15.6, T_IN2B = 13.9;
        const T_IN3 = 16.8, T_AR3 = 18.6, T_DOOR = 19.2, T_LOOK = 21.0, T_BACK = 22.4;
        const T_L2 = 23.0, T_L3 = 24.1;
        const T_CTA = 25.2, T_SIG = 25.7, T_TAP = 26.9;
        const chap = (s) => (s < C[1] ? 0 : s < C[2] ? 1 : s < C[3] ? 2 : 3);

        // ---------- house front at night ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#0c0f1e", opacity: 1 }, backG);
        const cold = svgEl("rect", { x: -1400, y: -1400, width: 3400, height: 3400, fill: "#0c1428", opacity: 0 }, backG);
        for (let i = 0; i < 26; i++) svgEl("circle", { cx: -200 + ((i * 263) % 1700), cy: FL - 860 + ((i * 97) % 300), r: 2 + (i % 2), fill: "#cfd8ff", opacity: 0.5 }, roomG);
        const moon = svgEl("circle", { cx: 1060, cy: FL - 700, r: 40, fill: "#e8e2c8", opacity: 0.8 }, roomG);
        // house wall
        svgEl("rect", { x: -200, y: FL - 560, width: 760, height: 560, fill: "#2a2430", stroke: "#000", "stroke-width": 6 }, roomG);
        for (let y = FL - 540; y < FL; y += 36) svgEl("path", { d: `M-200 ${y} L560 ${y}`, stroke: "#241f2a", "stroke-width": 4 }, roomG);
        svgEl("polygon", { points: `-240,${FL - 560} 180,${FL - 760} 600,${FL - 560}`, fill: "#3a2a2a", stroke: "#000", "stroke-width": 6 }, roomG);
        // window left
        const winL = svgEl("rect", { x: -60, y: FL - 400, width: 180, height: 150, fill: "#d9a85a", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("path", { d: `M30 ${FL - 400} L30 ${FL - 250} M-60 ${FL - 325} L120 ${FL - 325}`, stroke: "#000", "stroke-width": 5 }, roomG);
        // door + porch step
        svgEl("rect", { x: DOORX - 75, y: FL - 300, width: 150, height: 300, fill: "url(#doorG)", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: DOORX + 50, cy: FL - 150, r: 8, fill: "#d8b870", stroke: "#000", "stroke-width": 3 }, roomG);
        const doorDark = svgEl("rect", { x: DOORX - 75, y: FL - 300, width: 150, height: 300, fill: "#000", opacity: 0 }, roomG);
        svgEl("rect", { x: DOORX - 130, y: FL - 22, width: 330, height: 22, fill: "#4a4048", stroke: "#000", "stroke-width": 5 }, roomG);
        // porch lamp
        svgEl("path", { d: `M${LAMP[0] - 100} ${LAMP[1] + 30} l0 -30 l14 0`, fill: "none", stroke: "#1a1a1a", "stroke-width": 6 }, roomG);
        const lampGlass = svgEl("rect", { x: LAMP[0] - 106, y: LAMP[1] - 6, width: 26, height: 40, rx: 6, fill: "#ffe2a0", stroke: "#000", "stroke-width": 4 }, roomG);
        const lampHalo = svgEl("circle", { cx: LAMP[0] - 93, cy: LAMP[1] + 14, r: 120, fill: "url(#fireGlow)", opacity: 0.6 }, roomG);
        const lampBeam = svgEl("polygon", { points: `${LAMP[0] - 110},${LAMP[1] + 30} ${LAMP[0] - 76},${LAMP[1] + 30} ${LAMP[0] + 300},${FL} ${LAMP[0] - 380},${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.4 }, beams);
        // light switch
        const swG = svgEl("g", {}, fxG);
        const swPlate = svgEl("rect", { x: -11, y: -16, width: 22, height: 32, rx: 3, fill: "#e8e4dc", stroke: "#000", "stroke-width": 3 }, swG);
        const swLever = svgEl("rect", { x: -4, y: -9, width: 8, height: 9, rx: 2, fill: "#8a8478", stroke: "#000", "stroke-width": 2 }, swG);
        const swF = svgEl("g", { opacity: 0 }, swG);
        const swR = svgEl("rect", { x: -40, y: -13, width: 80, height: 26, rx: 13, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, swF);
        const swT = svgEl("text", { x: 0, y: 4.5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11.5, fill: "#ff3b30", "text-anchor": "middle" }, swF);
        swT.textContent = "+ FOLLOW";
        // street + bushes on the right
        svgEl("rect", { x: 560, y: FL - 70, width: 900, height: 70, fill: "#1a2a22", opacity: 0 }, roomG);
        for (const [x, r] of [[640, 50], [720, 40], [1160, 60]]) svgEl("circle", { cx: x, cy: FL - 20, r, fill: "#1e3026", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("rect", { x: 980, y: FL - 340, width: 10, height: 340, fill: "#2a2d3a", stroke: "#000", "stroke-width": 3 }, roomG);
        svgEl("circle", { cx: 985, cy: FL - 350, r: 14, fill: "#cfc8a0", stroke: "#000", "stroke-width": 3 }, roomG);
        svgEl("rect", { x: -1400, y: FL - 12, width: 3400, height: 12, fill: "#22202a", stroke: "#000", "stroke-width": 4 }, roomG);

        // ---------- figures + fx ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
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
        const zzz = Array.from({ length: 3 }, () => { const e = svgEl("text", { "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 22, fill: "#cfd8ff", opacity: 0 }, fxG); e.textContent = "z"; return e; });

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

        // ---------- him ----------
        function himX(s) {
          const ch = chap(s);
          if (ch === 0) return s < T_OUT0 ? seg(s, T_IN0, T_AR0, 1350, HSTOP) : seg(s, T_OUT0 + 0.2, C[1] - 0.3, HSTOP, DOORX - 10);
          if (ch === 1) return seg(s, T_IN1, T_PASS1, 1350, DOORX - 10);
          if (ch === 2) return s < T_OFF + 0.3 ? seg(s, T_IN2, T_AR2, 1350, SW[0] + 70) : seg(s, T_IN2B, T_IN2B + 0.9, SW[0] + 70, DOORX - 10);
          return seg(s, T_IN3, T_AR3, 1350, H3);
        }
        const moving = (s) => Math.abs(himX(s + 0.03) - himX(s - 0.03)) > 0.6;
        const himIn = (s) => himX(s) < DOORX + 10 && chap(s) < 3;
        function himF(s) {
          const ch = chap(s);
          if (moving(s)) return himX(s + 0.03) < himX(s - 0.03) ? -1 : 1;
          if (ch === 3 && s > T_LOOK && s < T_BACK) return 1;
          return -1;
        }
        const phoneOn = (s) => chap(s) === 1 || (chap(s) === 2 && s < T_AR2 - 0.4);
        function himRaw(s) {
          const ch = chap(s), x = himX(s), f = himF(s);
          const st = moving(s) ? walking(1350, x, phoneOn(s) ? 24 : 4) : standOn(x, f, FL);
          if (phoneOn(s)) { st.head = 24; reachTo(st, 1, [x + 40 * f, stand - 104], "b"); }
          if (ch === 0) {
            const k = hold(s, T_HUG - 0.2, T_OUT0, 0.35); reachTo(st, k, [x - 78, stand - 100]); reachTo(st, k, [x - 70, stand - 76], "b"); st.torso += 8 * k;
            st.head = lerp(st.head, -10, k);
          }
          if (ch === 2) { const k = hold(s, T_OFF - 0.35, T_OFF + 0.2, 0.25); reachTo(st, k, [SW[0] + 4, SW[1] + 2]); st.head = lerp(st.head, 10, k); }
          if (ch === 3) {
            st.head = lerp(st.head, -6, win(s, T_AR3, T_DOOR));
            st.head = lerp(st.head, -18, hold(s, T_LOOK, T_BACK, 0.3));
            const tp = hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25); reachTo(st, tp, [SW[0] + 10, SW[1] + 2 + 4 * win(s, T_TAP - 0.08, T_TAP)]);
            st.head = lerp(st.head, 8, win(s, T_CTA, T_CTA + 0.5));
          }
          return st;
        }
        // ---------- her ----------
        const herX = (s) => (chap(s) === 0 && s > T_OUT0 ? seg(s, T_OUT0 + 0.4, C[1] - 0.2, SHX, DOORX - 10) : SHX);
        const stepSit = () => base({ hx: SHX, hy: FL - 70, torso: 14, head: 30, ax: SHX + 80, ay: FL, bx: SHX + 62, by: FL });
        function herRaw(s) {
          const ch = chap(s), x = herX(s);
          const mv = ch === 0 && s > T_OUT0 + 0.4 && s < C[1] - 0.2;
          if (ch === 2) {
            const st = stepSit();
            reachTo(st, 1, [SHX + 50, FL - 60]); reachTo(st, 1, [SHX + 60, FL - 66], "b");
            st.head = lerp(st.head, 10, win(s, T_OFF, T_OFF + 0.4)); st.head = lerp(st.head, 34, win(s, T_C3, T_C3 + 0.8));
            return st;
          }
          const st = mv ? walking(SHX, x, 4) : standOn(x, mv ? -1 : 1, FL);
          if (ch === 0) {
            const op = hold(s, 1.2, T_HUG, 0.5); reachTo(st, op, [x + 70, stand - 126]); reachTo(st, op, [x + 64, stand - 110], "b");
            const k = hold(s, T_HUG - 0.2, T_OUT0, 0.35); reachTo(st, k, [x + 80, stand - 96]); reachTo(st, k, [x + 72, stand - 72], "b");
            st.head = lerp(st.head, -14, hold(s, T_SMILE - 0.3, T_OUT0 + 0.4, 0.3));
          }
          if (ch === 1) {
            const wv = hold(s, 6.6, T_C1 + 0.3, 0.4); reachTo(st, wv, [x + 66, stand - 132 + 8 * Math.sin(s * 10)]);
            st.head = lerp(st.head, -6, wv);
            st.head = lerp(st.head, 20, win(s, T_C1, T_C1 + 0.6));
            st.head = lerp(st.head, -4, win(s, T_PASS1 - 0.6, T_PASS1));
            reachTo(st, win(s, T_C1 + 0.4, T_C1 + 1.0), [x + 20, stand - 20]);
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
          let cx = TX, cy = 400, z = 1.45;
          if (ch === 0) z = lerp(1.4, 1.5, s / C[1]);
          if (ch === 1) z = lerp(1.45, 1.55, (s - C[1]) / 5.5);
          if (ch === 2) { z = lerp(1.45, 1.7, sm(s, T_OFF, T_SHAT)); cx = lerp(TX, SHX + 10, sm(s, T_OFF, T_SHAT)); cy = lerp(400, 420, sm(s, T_OFF, T_SHAT)); }
          if (ch === 3) {
            if (s < T_LOOK) { z = lerp(1.4, 1.7, sm(s, C[3], T_DOOR + 0.5)); cx = lerp(TX, 450, sm(s, T_AR3, T_DOOR + 0.5)); }
            else if (s < T_CTA) { const q = sm(s, T_LOOK, T_LOOK + 0.8); z = lerp(1.7, 1.5, q); cx = lerp(450, TX, q); }
            else { const q = sm(s, T_CTA, T_SIG + 0.3); z = lerp(1.5, 2.8, q); cx = lerp(TX, SW[0], q); cy = lerp(400, SW[1] + 10, q); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "SHE LEFT THE LIGHT ON."], [T_HUG, "HE CAME HOME TO HER.", 2], [C[1] + 0.3, "SHE LEFT THE LIGHT ON."], [T_C1 - 0.5, "HE DIDN'T LOOK UP.", 2], [C[2] + 0.3, "3 AM. SHE WAITED."], [T_OFF, "HE SWITCHED IT OFF.", 1], [C[3] + 0.3, "THE LIGHT IS OFF.", 3], [T_DOOR, "NOBODY AT THE DOOR.", 0], [T_LOOK, "HE LOOKS AROUND. NOBODY.", 3]];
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
          const mp = drawFig(him, livePose(himRaw, s, 0.3), himF(s));
          him.g.setAttribute("opacity", himIn(s) ? 0 : 1);
          const hf = ch === 2 ? 1 : (ch === 0 && s > T_OUT0 + 0.4 ? -1 : 1);
          const hp = drawFig(her, livePose(herRaw, s, 1.4), hf);
          bun.setAttribute("cx", r1(hp.head[0] - 25 * hf)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const herOn = ch < 3 && !(ch === 0 && herX(s) < DOORX + 10);
          her.g.setAttribute("opacity", herOn ? 1 : 0); bun.setAttribute("opacity", herOn ? 1 : 0);
          // porch light state
          let lit = 1;
          if (ch === 2 && s > T_OFF) lit = 0;
          if (ch === 3) lit = s > T_TAP ? sm(s, T_TAP, T_TAP + 0.3) : 0;
          lampGlass.setAttribute("fill", lit > 0.5 ? "#ffe2a0" : "#3a3a40");
          lampHalo.setAttribute("opacity", (0.6 * lit).toFixed(3));
          lampBeam.setAttribute("opacity", (0.4 * lit).toFixed(3));
          winL.setAttribute("fill", ch === 3 && s < T_TAP ? "#1a1c28" : ch === 2 ? "#3a3020" : "#d9a85a");
          doorDark.setAttribute("opacity", ch === 3 ? 0.35 : 0);
          // switch
          const fl = sm(s, T_SIG - 0.2, T_SIG + 0.2), tapped = s > T_TAP;
          const bump = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          swG.setAttribute("transform", `translate(${SW[0]} ${SW[1]}) scale(${bump.toFixed(3)})`);
          swPlate.setAttribute("opacity", (1 - fl).toFixed(3)); swLever.setAttribute("opacity", (1 - fl).toFixed(3));
          swLever.setAttribute("y", lit > 0.5 && ch < 3 ? -9 : 0);
          swF.setAttribute("opacity", fl.toFixed(3)); swF.setAttribute("transform", `scale(${lerp(0.3, 1, backOut(fl)).toFixed(3)})`);
          swT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; swT.setAttribute("font-size", tapped ? 9.5 : 11.5);
          swR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); swT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(SW[0] + Math.cos(aa) * 90 * Math.sqrt(q))} ${r1(SW[1] + Math.sin(aa) * 60 * Math.sqrt(q))}) scale(${(0.4 - 0.15 * q).toFixed(2)})`); });

          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const pOn = phoneOn(s) && !himIn(s) && himX(s) < 1300, pp = mp.hands[1];
          hisPhone.setAttribute("opacity", pOn ? 1 : 0); hisPhone.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1] - 4)})`);
          hisGlow.setAttribute("cx", r1(pp[0])); hisGlow.setAttribute("cy", r1(pp[1])); hisGlow.setAttribute("opacity", pOn ? (0.6 + 0.15 * Math.sin(s * 5)).toFixed(3) : 0);
          const sq = hold(s, T_SMILE, T_SMILE + 1.4, 0.3);
          smile.setAttribute("opacity", sq.toFixed(3)); smile.setAttribute("transform", `translate(${r1((hp.head[0] + mp.head[0]) / 2)} ${r1(hp.head[1] - 70 - 26 * (s - T_SMILE))}) scale(${(0.9 * backOut(sq)).toFixed(3)})`);
          zzz.forEach((e, i) => { const q = frac((s - C[2]) / 1.8 + i / 3); e.setAttribute("opacity", ch === 2 && s < T_OFF ? (Math.sin(Math.PI * q) * 0.9).toFixed(3) : 0); e.setAttribute("x", r1(hp.head[0] + 20 + 30 * q)); e.setAttribute("y", r1(hp.head[1] - 30 - 60 * q)); });
          // heart meter above her
          const shat = s > T_SHAT;
          hm.setAttribute("opacity", s > 0.3 && !shat && herOn ? 1 : 0);
          const jolt = [T_C1, T_C2, T_C3].reduce((j, tc) => j + (s > tc && s < tc + 0.25 ? 6 * Math.sin((s - tc) * 80) * (1 - (s - tc) / 0.25) : 0), 0);
          hm.setAttribute("transform", `translate(${r1(hp.head[0] + jolt)} ${r1(hp.head[1] - 100)}) scale(0.6)`);
          cracks.forEach((e, i) => e.setAttribute("opacity", s > [T_C1, T_C2, T_C3][i] ? 1 : 0));
          const lvl = (s > T_C1 ? 1 : 0) + (s > T_C2 ? 1 : 0) + (s > T_C3 ? 1 : 0) + (s > T_SHAT ? 1 : 0);
          hmH.setAttribute("fill", ["#ff3b30", "#e8332a", "#c42c26", "#9e2622", "#9e2622"][lvl]);
          her.g.style.filter = `brightness(${LIGHT[lvl].toFixed(3)})`;
          const shX = hp.head[0], shY = hp.head[1] - 100;
          shards.forEach((e, i) => { const q = clamp((s - T_SHAT) / 1.2, 0, 1), aa = (i / 6) * Math.PI * 2 + 0.4; const sx = shX + 70 * Math.cos(aa) * q, sy = shY + (-60 * Math.sin(aa) - 30) * q + 420 * q * q; e.setAttribute("opacity", shat && q < 1 && ch === 2 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          cold.setAttribute("opacity", (0.08 * ch + 0.12 * (ch === 3 ? 1 : 0)).toFixed(3));
          moon.setAttribute("opacity", ch === 3 ? 0.4 : 0.8);

          tag.textContent = s < T_L2 - 0.2 ? TAGS[ch].slice(0, Math.floor((s - C[ch]) * 20) + 1) : "";
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          let cf = 0; for (const cc of [C[1], C[2], C[3]]) cf = Math.max(cf, 1 - Math.abs(s - cc) / 0.14);
          cut.style.opacity = clamp(cf, 0, 1).toFixed(3);
          const L2 = "HE ONLY SAW IT", L3 = "WHEN IT WENT OUT.";
          E("head").innerHTML = `<div>SHE LEFT THE LIGHT ON EVERY NIGHT.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "SEE THE LIGHT WHILE IT'S STILL ON.";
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
