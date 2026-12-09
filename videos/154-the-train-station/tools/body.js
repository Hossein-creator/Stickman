        // ---------- "the train station" (viral remake, Nightfall Drama 4.46M "Her New Husband Left Her at the Train Station After the Wedding: 'You Don't Belong in My World'", built from the title): they walk onto the platform hand in hand on their wedding day, she still in her dress. He lets go, gets on the train, turns in the door and says "YOU DON'T BELONG IN MY WORLD." The doors close, the train leaves, she stays alone with her suitcase. 5 YEARS LATER: he waits on the same platform, worn out. Her train comes in; she steps out, glowing, a man carrying her bag and holding her hand. She looks at him for one second and walks on. FOLLOW: the departure board over the platform flaps to "+ FOLLOW", then red "FOLLOWING ✓". ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const roomG = svgEl("g", {}, W);
        const trainG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const frontG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const GX = 430, HX = 510, DOORX = 720, STEP = 34, BX = 560;
        const T_IN = 0.3, T_ARR = 2.0, T_LET = 2.6, T_DOOR = 3.6, T_UP = 3.9, T_TURN = 4.2, T_SAY = 4.5, T_REACH = 5.2, T_CLOSE = 6.2, T_DEP = 6.8, T_DROP = 7.4, T_TEAR = 8.1;
        const T_CUT = 9.6, P2 = 10.6, T_STOP = 12.0, T_OPEN = 12.3, T_OUT = 12.6, T_PASS = 14.0, T_GO = 14.7, T_HTEAR = 15.0;
        const T_L2 = 15.9, T_L3 = 16.9;
        const T_CTA = 17.6, T_SIG = 18.2, T_TAP = 19.3;
        const part2 = (s) => s >= P2 - 0.5;

        // ---------- station ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#1c1e26" }, backG);
        const backWall = svgEl("rect", { x: -1400, y: FL - 900, width: 3400, height: 900, fill: "#2a2a30" }, roomG);
        for (let x = -600; x < 1800; x += 300) { svgEl("path", { d: `M${x} ${FL - 900} L${x} ${FL}`, stroke: "#18181e", "stroke-width": 16 }, roomG); svgEl("circle", { cx: x + 150, cy: FL - 470, r: 110, fill: "url(#fireGlow)", opacity: 0.25 }, roomG); svgEl("path", { d: `M${x + 150} ${FL - 900} L${x + 150} ${FL - 500}`, stroke: "#000", "stroke-width": 3 }, roomG); svgEl("path", { d: `M${x + 132} ${FL - 480} L${x + 168} ${FL - 480} L${x + 160} ${FL - 500} L${x + 140} ${FL - 500} Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 4 }, roomG); }
        // train (moves as one group): carriages, windows, door opening
        const TR = svgEl("g", {}, trainG);
        svgEl("rect", { x: DOORX - 160, y: FL - 340, width: 2400, height: 300, rx: 26, fill: "#8a2a2a", stroke: "#000", "stroke-width": 7 }, TR);
        svgEl("rect", { x: DOORX - 160, y: FL - 150, width: 2400, height: 18, fill: "#e8e0d0", stroke: "#000", "stroke-width": 4 }, TR);
        for (let x = DOORX + 110; x < DOORX + 2200; x += 170) svgEl("rect", { x, y: FL - 300, width: 110, height: 90, rx: 10, fill: "#cfe0f0", stroke: "#000", "stroke-width": 5 }, TR);
        svgEl("rect", { x: DOORX - 135, y: FL - 300, width: 60, height: 90, rx: 10, fill: "#cfe0f0", stroke: "#000", "stroke-width": 5 }, TR);
        svgEl("rect", { x: DOORX - 58, y: FL - 300, width: 116, height: 262, fill: "#14141a", stroke: "#000", "stroke-width": 6 }, TR);
        for (let x = DOORX - 100; x < DOORX + 2200; x += 260) svgEl("circle", { cx: x, cy: FL - 30, r: 22, fill: "#222", stroke: "#000", "stroke-width": 5 }, TR);
        svgEl("rect", { x: -1400, y: FL - 10, width: 3400, height: 10, fill: "#d8c070", stroke: "#000", "stroke-width": 3 }, roomG);
        // door panels (over whoever stands in the door), move with the train
        const DP = svgEl("g", {}, frontG);
        const doorL = svgEl("rect", { y: FL - 300, width: 58, height: 262, fill: "#a83434", stroke: "#000", "stroke-width": 5 }, DP);
        const doorR = svgEl("rect", { y: FL - 300, width: 58, height: 262, fill: "#a83434", stroke: "#000", "stroke-width": 5 }, DP);
        // departure board
        const boardG = svgEl("g", {}, roomG);
        svgEl("path", { d: `M${BX - 90} ${FL - 900} L${BX - 90} ${FL - 470} M${BX + 90} ${FL - 900} L${BX + 90} ${FL - 470}`, stroke: "#000", "stroke-width": 5 }, boardG);
        svgEl("rect", { x: BX - 130, y: FL - 474, width: 260, height: 64, rx: 6, fill: "#101014", stroke: "#000", "stroke-width": 6 }, boardG);
        const flap = svgEl("g", {}, boardG);
        const flapR = svgEl("rect", { x: -118, y: -24, width: 236, height: 48, rx: 4, fill: "#1c1c22" }, flap);
        const flapT = svgEl("text", { x: 0, y: 7, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 20, fill: "#ffc040", "text-anchor": "middle", "letter-spacing": "1" }, flap);
        svgEl("path", { d: "M-118 0 L118 0", stroke: "#000", "stroke-width": 2 }, flap);

        // ---------- figures + props ----------
        const veil = svgEl("path", { fill: "#ffffff", opacity: 0.55, stroke: "#000", "stroke-width": 2.5 }, figG);
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const nm = makeFig(figG, "#ffffff", "#dedede", true, "nm");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const skirt = svgEl("path", { fill: "#ffffff", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, figG);
        const bag = svgEl("g", {}, fxG);
        svgEl("path", { d: "M-10 -36 L-10 -46 L10 -46 L10 -36", fill: "none", stroke: "#000", "stroke-width": 5 }, bag);
        svgEl("rect", { x: -26, y: -36, width: 52, height: 64, rx: 7, fill: "#c88a4a", stroke: "#000", "stroke-width": 5 }, bag);
        svgEl("path", { d: "M-26 -10 L26 -10", stroke: "#000", "stroke-width": 3 }, bag);
        const card = svgEl("g", { opacity: 0 }, fxG);
        svgEl("rect", { x: -150, y: -40, width: 300, height: 80, rx: 16, fill: "#fff", stroke: "#000", "stroke-width": 5 }, card);
        svgEl("path", { d: "M10 40 L30 66 L40 40", fill: "#fff", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, card);
        svgEl("rect", { x: 8, y: 34, width: 34, height: 9, fill: "#fff" }, card);
        const c1 = svgEl("text", { x: 0, y: -6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 21, fill: "#111", "text-anchor": "middle" }, card); c1.textContent = "\"YOU DON'T BELONG";
        const c2 = svgEl("text", { x: 0, y: 22, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 21, fill: "#ff3b30", "text-anchor": "middle" }, card); c2.textContent = "IN MY WORLD.\"";
        const tears = [0, 1].map(() => svgEl("path", { d: "M0 -8 C-5 0 -5 6 0 6 C5 6 5 0 0 -8 Z", fill: "#9ad0ff", stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG));
        const glowHer = svgEl("circle", { r: 120, fill: "url(#fireGlow)", opacity: 0 }, roomG);
        const big = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));

        function feetOn(x0, hx, STR, lift, fy = FL) {
          const p = (hx - x0) / STR;
          return [0, 0.5].map((o) => {
            const q = frac(Math.abs(p) + o + 1e-6), d = Math.sign(hx - x0) || 1;
            if (q < 0.5) return [hx + d * STR * (0.25 - q), fy];
            const ss = (q - 0.5) / 0.5;
            return [hx + d * STR * (-0.25 + 0.5 * ease(ss)), fy - Math.sin(Math.PI * ss) * lift];
          });
        }
        const walking = (x0, x, head = 4) => { const ft = feetOn(x0, x, 100, 10), sw = Math.sin((Math.PI * 2 * (x - x0)) / 100); return base({ hx: x, hy: stand + 3 + 3 * Math.abs(sw), torso: 6, head, ax: ft[0][0], ay: ft[0][1], bx: ft[1][0], by: ft[1][1], ash: 4 + 14 * sw, ael: 14, bsh: -4 - 14 * sw, bel: 14 }); };
        const seg = (s, a, b, x0, x1) => lerp(x0, x1, clamp((s - a) / (b - a), 0, 1));
        const mv = (fx, s) => Math.abs(fx(s + 0.03) - fx(s - 0.03)) > 0.6;

        // train position: leaves to the right, later arrives from the right
        const trainX = (s) => !part2(s) ? 2200 * Math.pow(clamp((s - T_DEP) / 2.6, 0, 1), 2.2) : 2000 * Math.pow(1 - clamp((s - P2) / (T_STOP - P2), 0, 1), 2);
        const doorOpen = (s) => !part2(s) ? 1 - sm(s, T_CLOSE, T_CLOSE + 0.5) : sm(s, T_OPEN, T_OPEN + 0.4);

        // ---------- him ----------
        const himX1 = (s) => s < T_LET ? seg(s, T_IN, T_ARR, -200, HX) : seg(s, T_LET, T_DOOR, HX, DOORX);
        const HIM2X = 250;
        function himRaw(s) {
          if (part2(s)) {
            const st = standOn(HIM2X, 1, FL); st.torso = 14; st.head = 24;
            st.head = lerp(st.head, -2, hold(s, T_OUT + 0.3, T_GO + 0.6, 0.4));
            const rk = hold(s, T_PASS - 0.3, T_GO + 0.2, 0.3); reachTo(st, rk, [HIM2X + 90, stand - 70]); st.torso += 6 * rk;
            st.head = lerp(st.head, 30, win(s, T_GO + 0.2, T_GO + 0.8));
            return st;
          }
          const x = himX1(s);
          let st;
          if (mv(himX1, s)) st = walking(-200, x, 4);
          else if (s < T_DOOR) st = standOn(x, 1, FL);
          else { const u = sm(s, T_DOOR, T_UP); st = standOn(x, s < T_TURN ? 1 : -1, FL - STEP * u); st.hy -= 0; }
          if (s < T_LET) reachTo(st, 1, [x - 38, stand - 26], "b");
          st.head = lerp(st.head, -8, hold(s, 0.3, T_LET, 0.3));
          st.head = lerp(st.head, 10, hold(s, T_TURN, T_CLOSE + 0.5, 0.3));
          const pk = hold(s, T_SAY - 0.2, T_SAY + 1.0, 0.3); reachTo(st, pk, [x - 70, FL - STEP - 200]);
          return st;
        }
        // ---------- her ----------
        const herX1 = (s) => seg(s, T_IN, T_ARR, -280, GX);
        const herX2 = (s) => s < T_GO ? seg(s, T_OUT, T_PASS, DOORX, 420) : seg(s, T_GO, T_GO + 2.0, 420, -300);
        const herMv = (s) => part2(s) ? (s > T_OUT && mv(herX2, s)) : mv(herX1, s);
        function herRaw(s) {
          if (part2(s)) {
            const x = herX2(s), up = s < T_OUT + 0.3 ? STEP * (1 - sm(s, T_OUT, T_OUT + 0.3)) : 0;
            const st = herMv(s) ? walking(DOORX, x, -6) : standOn(x, -1, FL - up);
            if (s < T_OUT) { st.hy -= STEP; st.ay -= STEP; st.by -= STEP; }
            reachTo(st, sm(s, T_OUT + 0.3, T_OUT + 0.6), [x + 36, stand - 22], "b");
            st.head = lerp(st.head, -10, 1);
            st.head = lerp(st.head, 6, hold(s, T_PASS - 0.1, T_GO, 0.2));
            return st;
          }
          const x = herX1(s);
          const st = herMv(s) ? walking(-280, x, 4) : standOn(x, 1, FL);
          if (s < T_LET + 0.1) reachTo(st, 1, [x + 38, stand - 26], "b");
          reachTo(st, s < T_DROP ? 1 : 0, [x - 30, stand + 30]);
          st.head = lerp(st.head, -8, hold(s, 0.3, T_LET, 0.3));
          st.head = lerp(st.head, -6, hold(s, T_LET, T_DEP + 0.5, 0.3));
          const rk = hold(s, T_REACH, T_DEP + 0.6, 0.4); reachTo(st, rk, [x + 100, stand - 80], "b"); st.torso += 8 * rk;
          st.head = lerp(st.head, 26, win(s, T_DEP + 1.0, T_DEP + 1.8));
          return st;
        }
        // ---------- new man ----------
        const nmX = (s) => herX2(s) + 72;
        function nmRaw(s) {
          const x = nmX(s), up = s < T_OUT + 0.3 ? STEP * (1 - sm(s, T_OUT, T_OUT + 0.3)) : 0;
          const st = herMv(s) ? walking(DOORX + 72, x, -2) : standOn(x, -1, FL - up);
          if (s < T_OUT) { st.hy -= STEP; st.ay -= STEP; st.by -= STEP; }
          reachTo(st, sm(s, T_OUT + 0.3, T_OUT + 0.6), [x - 36, stand - 22]);
          reachTo(st, 1, [x + 34, stand + 34], "b");
          return st;
        }

        // ---------- HTML overlays ----------
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:330px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const cut = document.createElement("div");
        cut.style.cssText = "position:absolute;inset:0;background:#000;opacity:0;display:flex;align-items:center;justify-content:center;font-family:HFMono,monospace;font-weight:700;font-size:46px;letter-spacing:0.2em;color:#ffcf7a";
        E("stage").appendChild(cut);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:470px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function camAt(s) {
          let cx = 520, cy = 400, z = 1.55;
          if (!part2(s)) {
            if (s < T_TURN) { cx = lerp(300, 560, sm(s, 0, T_DOOR)); }
            else if (s < T_DEP + 0.6) { const q = sm(s, T_TURN, T_SAY + 0.3); cx = lerp(560, 600, q); z = lerp(1.55, 1.75, q); cy = lerp(400, 360, q); }
            else { const q = sm(s, T_DEP + 0.6, T_TEAR); cx = lerp(600, GX + 20, q); z = lerp(1.75, 2.05, q); cy = lerp(360, 380, q); }
          } else {
            if (s < T_PASS - 0.6) { cx = lerp(560, 520, sm(s, P2, T_OUT)); }
            else if (s < T_CTA) { const q = sm(s, T_PASS - 0.6, T_PASS + 0.3); cx = lerp(520, 400, q); z = lerp(1.55, 1.8, q); cy = lerp(400, 380, q); const q2 = sm(s, T_GO + 0.8, T_GO + 1.6); cx = lerp(cx, 360, q2); z = lerp(z, 1.9, q2); }
            else { const q = sm(s, T_CTA, T_SIG); cx = lerp(360, BX, q); z = lerp(1.9, 2.9, q); cy = lerp(380, FL - 400, q); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "THEY GOT MARRIED THIS MORNING."], [T_LET, "THEN HE GOT ON THE TRAIN.", 4], [T_DEP + 0.2, "AND LEFT HER THERE.", 2], [P2 + 0.2, "HE WAITED ON THE SAME PLATFORM."], [T_OUT, "HER TRAIN CAME IN.", 0], [T_PASS + 0.1, "SHE DIDN'T STOP.", 2]];
        function slamHTML(txt, t0, t, red) {
          return txt.split(" ").map((w, i) => {
            const q = clamp((t - t0 - i * 0.09) / 0.2, 0, 1);
            if (q <= 0) return `<span class="w" style="opacity:0">${w}</span>`;
            return `<span class="w" style="transform:scale(${lerp(1.8, 1, backOut(q)).toFixed(3)});filter:blur(${((1 - q) * 5).toFixed(1)}px);${red !== undefined && i === red ? "color:#ff3b30;" : ""}">${w}</span>`;
          }).join("");
        }
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.12em";
        E("head").style.lineHeight = "1.6";
        const flapAt = (s) => {
          if (s >= T_TAP) return ["FOLLOWING ✓", T_TAP, 1];
          if (s >= T_SIG) return ["+ FOLLOW", T_SIG, 0];
          if (part2(s)) return ["NOW: HER WORLD", P2 - 0.5, 0];
          return ["NEXT: HIS WORLD", -1, 0];
        };

        function render(t) {
          const s = t, p2 = part2(s);
          const tx = trainX(s);
          TR.setAttribute("transform", `translate(${r1(tx)} 0)`);
          const dO = doorOpen(s);
          doorL.setAttribute("x", r1(DOORX - 58 - 60 * dO + tx)); doorR.setAttribute("x", r1(DOORX + 60 * dO + tx));
          const dpPar = !part2(s) && s > T_CLOSE - 0.1 ? frontG : trainG; if (DP.parentNode !== dpPar) dpPar.appendChild(DP);
          // him: part 1 rides away inside the door
          const ip = drawFig(him, livePose(himRaw, s, 0.3), p2 ? 1 : mv(himX1, s) ? 1 : s < T_TURN ? 1 : -1);
          him.g.setAttribute("transform", !p2 && s > T_CLOSE ? `translate(${r1(tx)} 0)` : "");
          him.g.style.filter = p2 ? "brightness(0.6)" : "";
          him.g.setAttribute("opacity", !p2 && s > T_CLOSE + 0.6 ? 0 : 1);
          const hf = p2 ? -1 : 1;
          const hp = drawFig(her, livePose(herRaw, s, 1.4), p2 ? -1 : 1);
          her.g.setAttribute("opacity", p2 && s < T_OPEN + 0.1 ? 0 : 1);
          bun.setAttribute("opacity", p2 && s < T_OPEN + 0.1 ? 0 : 1);
          bun.setAttribute("cx", r1(hp.head[0] - 25 * hf)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const np = drawFig(nm, livePose(nmRaw, s, 0.9), -1);
          nm.g.setAttribute("opacity", p2 && s > T_OPEN + 0.1 ? 1 : 0);
          // wedding dress + veil (part 1)
          const hip = hp.hip, hd = hp.head;
          skirt.setAttribute("opacity", p2 ? 0 : 1); veil.setAttribute("opacity", p2 ? 0 : 0.55);
          skirt.setAttribute("d", `M${r1(hip[0] - 14)} ${r1(hip[1] - 30)} L${r1(hip[0] + 14)} ${r1(hip[1] - 30)} L${r1(hip[0] + 62)} ${FL - 4} L${r1(hip[0] - 62)} ${FL - 4} Z`);
          const blow = 10 * Math.sin(s * 2.2) + (s > T_DEP ? 30 * sm(s, T_DEP, T_DEP + 1.5) * (1 - sm(s, T_DEP + 3, T_CUT)) : 0);
          veil.setAttribute("d", `M${r1(hd[0] - 12)} ${r1(hd[1] - 30)} Q${r1(hd[0] - 70 - blow)} ${r1(hd[1] + 10)} ${r1(hd[0] - 60 - blow * 1.4)} ${r1(hd[1] + 120)} L${r1(hd[0] - 20)} ${r1(hd[1] + 40)} Z`);
          // suitcase: her hand → floor (part 1); the new man carries it (part 2)
          let bp;
          if (!p2) { const dq = sm(s, T_DROP, T_DROP + 0.3); const h = hp.hands[0]; bp = [lerp(h[0], GX - 50, dq), lerp(h[1] + 46, FL - 28, dq)]; }
          else { const h = np.hands[1]; bp = [h[0], h[1] + 46]; }
          bag.setAttribute("opacity", p2 && s < T_OPEN + 0.1 ? 0 : 1);
          bag.setAttribute("transform", `translate(${r1(bp[0])} ${r1(bp[1])})`);
          // speech card
          const cq = hold(s, T_SAY, T_CLOSE, 0.25);
          card.setAttribute("opacity", cq.toFixed(3)); card.setAttribute("transform", `translate(${DOORX - 120} ${FL - STEP - 330}) scale(${(0.6 + 0.4 * backOut(cq)).toFixed(3)})`);
          // tears
          const tq = clamp((s - T_TEAR) / 0.9, 0, 1), tq2 = clamp((s - T_HTEAR) / 0.9, 0, 1);
          tears[0].setAttribute("opacity", !p2 && tq > 0 && tq < 1 ? 1 : 0); tears[0].setAttribute("transform", `translate(${r1(hd[0] + 12)} ${r1(hd[1] + 4 + 40 * tq * tq)})`);
          tears[1].setAttribute("opacity", p2 && tq2 > 0 && tq2 < 1 ? 1 : 0); tears[1].setAttribute("transform", `translate(${r1(ip.head[0] + 12)} ${r1(ip.head[1] + 4 + 40 * tq2 * tq2)})`);
          glowHer.setAttribute("opacity", p2 && s > T_OPEN ? 0.45 : 0); glowHer.setAttribute("cx", r1(hd[0] + 30)); glowHer.setAttribute("cy", r1(hd[1] + 80));
          backWall.setAttribute("fill", p2 ? "#24242a" : "#2a2a30");
          // board
          const [ft, f0, red] = flapAt(s), fq = f0 < 0 ? 1 : clamp((s - f0) / 0.18, 0, 1);
          flapT.textContent = ft; flapT.setAttribute("fill", red ? "#fff" : ft.includes("FOLLOW") ? "#ff6a60" : "#ffc040");
          flapR.setAttribute("fill", red ? "#ff3b30" : "#1c1c22");
          flap.setAttribute("transform", `translate(${BX} ${FL - 442}) scale(1 ${(0.15 + 0.85 * Math.abs(Math.cos(Math.PI * (1 - fq) / 2 * 2 - Math.PI / 2 * 0))) > 1 ? 1 : (0.15 + 0.85 * fq).toFixed(3)})`);
          const tapped = s > T_TAP;
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(BX + Math.cos(aa) * 170 * Math.sqrt(q))} ${r1(FL - 442 + Math.sin(aa) * 70 * Math.sqrt(q))}) scale(${(0.45 - 0.15 * q).toFixed(2)})`); });
          const bq2 = hold(s, T_OUT + 0.6, T_PASS - 0.2, 0.3);
          big.setAttribute("opacity", bq2.toFixed(3)); big.setAttribute("transform", `translate(${r1((hd[0] + np.head[0]) / 2)} ${r1(hd[1] - 80)}) scale(${(1.1 * backOut(bq2)).toFixed(3)})`);

          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 && !(s > T_CUT - 0.1 && s < P2 + 0.2) ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          const cq2 = hold(s, T_CUT, P2 + 0.1, 0.15);
          cut.style.opacity = cq2.toFixed(3); cut.textContent = cq2 > 0 ? "5 YEARS LATER" : "";
          const L2 = "\"YOU DON'T BELONG IN MY WORLD.\"", L3 = "SO SHE BUILT HER OWN.";
          E("head").innerHTML = `<div>HE LEFT HER AT THE STATION.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "SOME PEOPLE LEAVE SO YOU CAN ARRIVE.";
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
