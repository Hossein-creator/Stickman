        //#include rig3
        // ---------- "love is a canoe. #53" (LOVE IS A imbalance, run 32, rebuilt 16 s with twist, 60 fps): a lake at night, one canoe. BOTH PADDLE: they paddle in sync, the shore slides past, they reach the lantern dock, she leans back on him, heart. ONE PADDLES BACK: from second 0 she paddles backwards while he paddles forward, he paddles harder, she pulls them back to the old dock, drops her paddle, steps out and walks away; he sits alone in the canoe. FOLLOW (≤1.5 s): a paper boat "+ FOLLOW" drifts up to the top canoe, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const WY = 600, C0 = 360, C1 = 900, XR = 500, XF = 740;
        const hold = (s, a, b, r = 0.2) => sm3(s, a, a + r) * (1 - sm3(s, b - r, b));
        const reach = (s, k, p, h = "a") => { s[h + "w"] = k; s[h + "tx"] = p[0]; s[h + "ty"] = p[1]; return s; };

        function makePanel(y0, id, hullCol) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#panelBg)" }, inner);
          svgEl("circle", { cx: 980, cy: 200, r: 40, fill: "#e8e4d8", stroke: "#000", "stroke-width": 4, opacity: 0.8 }, inner);
          const far = svgEl("g", {}, inner);
          for (let i = 0; i < 40; i++) { const x = i * 70 - 200, h = 50 + ((i * 37) % 60); svgEl("path", { d: `M${x} ${WY - 40} L${x + 35} ${WY - 40 - h} L${x + 70} ${WY - 40} Z`, fill: "#12161c" }, far); }
          svgEl("rect", { x: -400, y: WY - 44, width: 3400, height: 46, fill: "#12161c" }, far);
          const glow = svgEl("circle", { r: 300, fill: "url(#redGlow)", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: WY, width: PW, height: PY1 - WY, fill: "#0d1826" }, inner);
          const refl = svgEl("g", {}, inner);
          for (let j = 0; j < 6; j++) svgEl("rect", { x: 950 - j * 6, y: WY + 20 + j * 26, width: 60 + j * 12, height: 5, rx: 3, fill: "#e8e4d8", opacity: 0.25 - j * 0.03 }, refl);
          const near = svgEl("g", {}, inner);
          const boat = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, boat);
          const hull = svgEl("g", {}, boat);
          svgEl("path", { d: `M${C0 - 40} ${WY - 44} Q${(C0 + C1) / 2} ${WY - 20} ${C1 + 40} ${WY - 44} Q${C1 + 10} ${WY + 34} ${(C0 + C1) / 2} ${WY + 36} Q${C0 - 10} ${WY + 34} ${C0 - 40} ${WY - 44} Z`, fill: hullCol, stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, hull);
          svgEl("path", { d: `M${C0 - 20} ${WY - 30} Q${(C0 + C1) / 2} ${WY - 8} ${C1 + 20} ${WY - 30}`, fill: "none", stroke: shade(hullCol, 1.3), "stroke-width": 6 }, hull);
          const pad = svgEl("g", {}, boat);
          svgEl("rect", { x: 0, y: WY + 14, width: PW, height: PY1 - WY, fill: "#0d1826", opacity: 0.55 }, inner);
          const wake = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, glow, far, near, boat, figs, pad, wake, fx, dark };
        }
        const top = makePanel(412, "T", "#b8433a");
        const bot = makePanel(1010, "B", "#6a5c5c");
        // lantern dock that slides into view on top
        const dockT = svgEl("g", {}, top.near);
        svgEl("rect", { x: 0, y: WY - 30, width: 300, height: 24, fill: "#4a3a2c", stroke: "#000", "stroke-width": 5 }, dockT);
        for (const x of [20, 150, 280]) svgEl("rect", { x, y: WY - 10, width: 16, height: 60, fill: "#2e241b" }, dockT);
        svgEl("path", { d: `M200 ${WY - 30} L200 ${WY - 180}`, stroke: "#000", "stroke-width": 8 }, dockT);
        svgEl("rect", { x: 186, y: WY - 214, width: 28, height: 36, rx: 6, fill: "#ffcf6a", stroke: "#000", "stroke-width": 5 }, dockT);
        const lampG = svgEl("circle", { cx: 200, cy: WY - 196, r: 90, fill: "url(#redGlow)", opacity: 0.6 }, dockT);
        // TWIST (rules 2026-12-15b): he paddles on alone and reaches the same lantern dock on the bottom
        const T_UP = 8.6, T_GO2 = 9.0, T_ARR = 11.7, T_H4 = 11.9;
        const scB = (t) => 700 * sm3(t, T_GO2, T_ARR);
        // old dock on the bottom (left)
        const dockB = svgEl("g", {}, bot.near);
        svgEl("rect", { x: -20, y: WY - 30, width: 270, height: 24, fill: "#3a3430", stroke: "#000", "stroke-width": 5 }, dockB);
        for (const x of [30, 200]) svgEl("rect", { x, y: WY - 10, width: 16, height: 60, fill: "#2a2420" }, dockB);
        const dockB2 = svgEl("g", { transform: "translate(1660 0)" }, bot.near);
        svgEl("rect", { x: 0, y: WY - 30, width: 300, height: 24, fill: "#4a3a2c", stroke: "#000", "stroke-width": 5 }, dockB2);
        for (const x of [20, 150, 280]) svgEl("rect", { x, y: WY - 10, width: 16, height: 60, fill: "#2e241b" }, dockB2);
        svgEl("path", { d: `M200 ${WY - 30} L200 ${WY - 180}`, stroke: "#000", "stroke-width": 8 }, dockB2);
        svgEl("rect", { x: 186, y: WY - 214, width: 28, height: 36, rx: 6, fill: "#ffcf6a", stroke: "#000", "stroke-width": 5 }, dockB2);
        const lampB = svgEl("circle", { cx: 200, cy: WY - 196, r: 90, fill: "url(#redGlow)", opacity: 0 }, dockB2);

        // ---------- paddling ----------
        // stroke phase q (0..1): 0-0.5 blade in the water pulling back (forward paddler), 0.5-1 back through the air
        function paddleGeo(x, q, dir) {
          if (dir < 0) q = 1 - q;
          let bx, by;
          if (q < 0.5) { const p = q * 2; bx = lerp(x + 120, x - 30, p); by = WY + 28; }
          else { const p = (q - 0.5) * 2; bx = lerp(x - 30, x + 120, p); by = WY + 10 - 40 * Math.sin(Math.PI * p); }
          const grip = [bx + 40, by - 230];
          const low = [lerp(bx, grip[0], 0.45), lerp(by, grip[1], 0.45)];
          return { blade: [bx, by], grip, low, lean: 10 * Math.cos(q * 2 * Math.PI) };
        }
        function mkPaddle(P2) {
          const g = svgEl("g", {}, P2.pad);
          const sh = svgEl("path", { stroke: "#000", "stroke-width": 14, "stroke-linecap": "round" }, g);
          const sh2 = svgEl("path", { stroke: "#c8a26a", "stroke-width": 7, "stroke-linecap": "round" }, g);
          const bl = svgEl("ellipse", { rx: 14, ry: 34, fill: "#c8a26a", stroke: "#000", "stroke-width": 5 }, g);
          return { g, sh, sh2, bl };
        }
        function drawPaddle(p, geo) {
          const d = `M${r1(geo.grip[0])} ${r1(geo.grip[1])} L${r1(geo.blade[0])} ${r1(geo.blade[1])}`;
          p.sh.setAttribute("d", d); p.sh2.setAttribute("d", d);
          const a = (Math.atan2(geo.blade[0] - geo.grip[0], geo.grip[1] - geo.blade[1]) * 180) / Math.PI;
          p.bl.setAttribute("transform", `translate(${r1(geo.blade[0])} ${r1(geo.blade[1])}) rotate(${r1(-a)})`);
        }
        const sitP = (x) => base({ hx: x, hy: WY - 58, torso: 4, head: 0, ax: x + 96, ay: WY - 10, bx: x + 76, by: WY - 4 });
        const rest = (x) => ({ blade: [x + 200, WY - 70], grip: [x - 60, WY - 110], low: [x + 40, WY - 96], lean: 0 });
        // top: both paddle in sync until 2.3
        const T_STOP = 2.3, T_GLOW = 2.4, T_HEART = 2.8, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 12.4, T_TAP = 13.2;
        const qTop = (t) => (t * 0.95) % 1;
        const topGeo = (t, x) => { const k = sm3(t, T_STOP, T_STOP + 0.4); const g1 = paddleGeo(x, qTop(Math.min(t, T_STOP + 0.4)), 1), g2 = rest(x); return { blade: [lerp(g1.blade[0], g2.blade[0], k), lerp(g1.blade[1], g2.blade[1], k)], grip: [lerp(g1.grip[0], g2.grip[0], k), lerp(g1.grip[1], g2.grip[1], k)], low: [lerp(g1.low[0], g2.low[0], k), lerp(g1.low[1], g2.low[1], k)], lean: g1.lean * (1 - k) }; };
        function topFig(t, who) {
          const x = who === "her" ? XR : XF;
          const s = sitP(x), g = topGeo(t, x);
          s.torso += g.lean;
          reach(s, 1, g.low); reach(s, 1, g.grip, "b");
          if (who === "her") {
            const ln = sm3(t, T_HEART - 0.5, T_HEART + 0.2); s.torso = lerp(s.torso, -4, ln); s.head = lerp(s.head, -14, ln);
            const tp = hold(t, T_TAP - 0.45, T_TAP + 0.35, 0.25); if (tp > 0) reach(s, tp, [BOAT_P[0] + 10, BOAT_P[1] - 20]);
          } else s.head = lerp(s.head, 14, sm3(t, T_HEART - 0.4, T_HEART + 0.2));
          return s;
        }
        const scrollT = (t) => 520 * sm3(t, 0, T_STOP + 0.5);
        // bottom
        const T_HARD = 1.2, T_DROP = 5.4, T_STAND = 5.7, T_STEP = 6.1, T_WALK = 6.5;
        const driftB = (t) => -190 * sm3(t, 0.2, 5.5) + 50 * sm3(t, 6.4, 8.8) + 140 * sm3(t, T_GO2, T_ARR + 0.3);
        const qHim = (t) => { const a = Math.min(t, T_HARD) * 0.9 + Math.max(0, t - T_HARD) * 1.5; return a % 1; };
        const himGeo = (t) => { const k = sm3(t, 6.6, 7.2) * (1 - sm3(t, T_UP + 0.2, T_GO2 + 0.3)) + sm3(t, T_ARR - 0.1, T_ARR + 0.4); const g1 = paddleGeo(XF, qHim(t), 1), g2 = rest(XF); return { blade: [lerp(g1.blade[0], g2.blade[0], k), lerp(g1.blade[1], g2.blade[1], k)], grip: [lerp(g1.grip[0], g2.grip[0], k), lerp(g1.grip[1], g2.grip[1], k)], low: [lerp(g1.low[0], g2.low[0], k), lerp(g1.low[1], g2.low[1], k)], lean: g1.lean * (1 - k) }; };
        const herGeo = (t) => paddleGeo(XR, ((t * (t > 3.0 ? 1.15 : 0.9)) + 0.3) % 1, -1);
        function botHim(t) {
          const s = sitP(XF), g = himGeo(t);
          s.torso += g.lean * (t > T_HARD ? 1.5 : 1);
          reach(s, 1, g.low); reach(s, 1, g.grip, "b");
          s.head = lerp(s.head, -14, hold(t, 3.2, 4.4, 0.3));
          const sl = sm3(t, 7.0, 8.0) * (1 - sm3(t, T_UP, T_UP + 0.5));
          s.head = lerp(s.head, 36, sl); s.torso += 14 * sl;
          s.head = lerp(s.head, -16, sm3(t, T_ARR, T_ARR + 0.6));
          return s;
        }
        const DOCKY = WY - 30;
        function botHer(t) {
          let s = sitP(XR);
          if (t < T_DROP) { const g = herGeo(t); s.torso -= g.lean; reach(s, 1, g.low); reach(s, 1, g.grip, "b"); }
          const st = sm3(t, T_STAND, T_STEP);
          if (st > 0) { const ss = standOn(XR, -1, WY - 20); s = mixPose(s, ss, st); }
          if (t > T_STEP) {
            const bxw = XR + driftB(t);
            const k = sm3(t, T_STEP, T_WALK);
            const onDock = walk3(XR - 40 * k, -1, walkD(t, T_WALK, 13, 170), DOCKY);
            onDock.hy -= 0; s = mixPose(s, onDock, k);
            s.__abs = bxw;
          }
          return s;
        }
        const mkFig = (P2, col, id) => makeFig3(P2.figs, col, id);
        const TF = { her: mkFig(top, "#ffffff", "herT"), him: mkFig(top, "#ffffff", "himT") };
        const BF = { her: mkFig(bot, "#9a9a9a", "herB"), him: mkFig(bot, "#a4a4a4", "himB") };
        TF.bun = svgEl("circle", { r: 15, fill: "#fff", stroke: shade("#ffffff", 0.35), "stroke-width": 5 }, TF.her.g);
        BF.bun = svgEl("circle", { r: 15, fill: "#9a9a9a", stroke: shade("#9a9a9a", 0.35), "stroke-width": 5 }, BF.her.g);
        const PT = [mkPaddle(top), mkPaddle(top)], PB = [mkPaddle(bot), mkPaddle(bot)];
        // her walking figure must leave the boat: draw it outside the boat group after she steps out
        const herWalk = makeFig3(bot.fx, "#9a9a9a", "herBW");
        const herWalkBun = svgEl("circle", { r: 15, fill: "#9a9a9a", stroke: shade("#9a9a9a", 0.35), "stroke-width": 5 }, herWalk.g);
        // wake ripples
        const ripT = Array.from({ length: 6 }, () => svgEl("path", { fill: "none", stroke: "#8fb4d8", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, top.wake));
        const ripB = Array.from({ length: 6 }, () => svgEl("path", { fill: "none", stroke: "#8fb4d8", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, bot.wake));
        // paper boat CTA
        const BOAT_P = [330, WY + 6];
        const pb = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("path", { d: "M-80 -10 L80 -10 L56 22 L-56 22 Z", fill: "#f4f1e8", stroke: "#000", "stroke-width": 4 }, pb);
        svgEl("path", { d: "M-40 -10 L0 -70 L40 -10 Z", fill: "#e6e1d2", stroke: "#000", "stroke-width": 4 }, pb);
        const tag = svgEl("g", {}, pb);
        const tR = svgEl("rect", { x: -78, y: -124, width: 156, height: 48, rx: 24, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4 }, tag);
        const tT = svgEl("text", { x: 0, y: -92, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 22, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH PADDLE"; botL.textContent = "ONE PADDLES BACK";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "SAME BOAT. SAME WAY."], [T_GLOW, "THEY GET THERE", "#ff6a60"]];
        const BOTSEQ = [[0, "SHE PADDLES BACKWARDS", "#ff3b30"], [T_HARD, "HE PADDLES HARDER"], [3.0, "SHE PULLS THEM BACK", "#ff3b30"], [4.3, "HE NEVER STOPS"], [T_STAND, "SHE GETS OUT", "#ff3b30"], [7.2, "HE'S STILL IN THE BOAT"], [T_UP + 0.2, "HE PICKS UP THE PADDLE"], [10.2, "AND KEEPS GOING"], [T_ARR, "HE GETS THERE ALONE", "#ff6a60"]];
        E("head").style.top = "200px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function ripples(arr, t, x0, speed, on) { arr.forEach((r, j) => { const q = ((t * 0.8 + j / arr.length) % 1); const x = x0 - q * speed, w = 40 + 60 * q; r.setAttribute("d", `M${r1(x - w)} ${r1(WY + 8 + 14 * q)} L${r1(x + w)} ${r1(WY + 8 + 14 * q)}`); r.setAttribute("opacity", (on * 0.5 * (1 - q)).toFixed(3)); }); }

        function render(t) {
          // ---- top
          const sc = scrollT(t);
          top.far.setAttribute("transform", `translate(${r1(-sc * 0.35)} 0)`);
          dockT.setAttribute("transform", `translate(${r1(1480 - sc)} 0)`);
          top.boat.setAttribute("transform", `translate(0 ${r1(4 * Math.sin(t * 2.2))}) rotate(${r1(0.8 * Math.sin(t * 1.7))} 630 ${WY})`);
          drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), 1);
          TF.bun.setAttribute("cx", r1(hp.head[0] - 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          drawPaddle(PT[0], topGeo(t, XR)); drawPaddle(PT[1], topGeo(t, XF));
          ripples(ripT, t, C0, 300, 1 - sm3(t, T_STOP, T_STOP + 1));
          top.glow.setAttribute("cx", 640); top.glow.setAttribute("cy", WY - 160);
          top.glow.setAttribute("opacity", (0.7 * sm3(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          const hq = sm3(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm3(t, T_TAG - 0.3, T_TAG))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(620 ${r1(WY - 360 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.6).toFixed(3)})`);
          // paper boat
          const bq = sm3(t, T_TAG, T_TAG + 0.8), tapped = t > T_TAP;
          pb.setAttribute("opacity", t > T_TAG ? 1 : 0);
          pb.setAttribute("transform", `translate(${r1(lerp(-120, BOAT_P[0], bq))} ${r1(BOAT_P[1] + 4 * Math.sin(t * 3))}) rotate(${r1(3 * Math.sin(t * 2.4))})`);
          const pbb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("transform", `translate(0 -100) scale(${pbb.toFixed(3)}) translate(0 100)`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 18 : 22);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(BOAT_P[0] + Math.cos(a) * (100 + 80 * Math.sqrt(q)))} ${r1(BOAT_P[1] - 100 + Math.sin(a) * (50 + 50 * Math.sqrt(q)) - 30 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          const sb = scB(t);
          const dx = driftB(t), rock = 2.5 * Math.sin(t * 2.0) + 4 * Math.sin((t - T_STEP) * 9) * hold(t, T_STEP, T_STEP + 1.2, 0.2);
          bot.boat.setAttribute("transform", `translate(${r1(dx)} ${r1(4 * Math.sin(t * 2.2))}) rotate(${r1(rock)} 630 ${WY})`);
          drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          drawPaddle(PB[1], himGeo(t));
          // her paddle: in her hands, then dropped into the water, floats off
          if (t < T_DROP) drawPaddle(PB[0], herGeo(t));
          else { const q = sm3(t, T_DROP, T_DROP + 0.5); const g0 = herGeo(T_DROP); const fl = [XR - 60 - 30 * (t - T_DROP), WY + 6]; drawPaddle(PB[0], { blade: [lerp(g0.blade[0], fl[0] - 110, q), lerp(g0.blade[1], fl[1], q)], grip: [lerp(g0.grip[0], fl[0] + 110, q), lerp(g0.grip[1], fl[1], q)] }); }
          const inBoat = t < T_STEP + 0.2;
          BF.her.g.setAttribute("opacity", inBoat ? 1 : 0); BF.bun.setAttribute("opacity", inBoat ? 1 : 0);
          herWalk.g.setAttribute("opacity", inBoat ? 0 : 1); herWalkBun.setAttribute("opacity", inBoat ? 0 : 1);
          const pose = livePose(botHer, t, 0.9);
          if (inBoat) { const sp = drawFig(BF.her, pose, t > T_STAND + 0.1 ? -1 : 1); const f = t > T_STAND + 0.1 ? -1 : 1; BF.bun.setAttribute("cx", r1(sp.head[0] - 25 * f)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16)); }
          else { const p2 = { ...pose }; const off = dx * (1 - sm3(t, T_STEP, T_WALK)) + driftB(T_STEP) * sm3(t, T_STEP, T_WALK); for (const k of ["hx", "ax", "bx", "atx", "btx"]) p2[k] += off - sb; const sp = drawFig(herWalk, p2, -1); herWalkBun.setAttribute("cx", r1(sp.head[0] + 25)); herWalkBun.setAttribute("cy", r1(sp.head[1] - 16)); }
          bot.near.setAttribute("transform", `translate(${r1(-sb)} 0)`);
          bot.far.setAttribute("transform", `translate(${r1(-sb * 0.35)} 0)`);
          if (t < T_UP) ripples(ripB, t, C1 + dx + 60, -200, 1 - sm3(t, 5.4, 6.2));
          else ripples(ripB, t, C0 + dx, 300, hold(t, T_GO2, T_ARR + 0.4, 0.3));
          bot.dark.setAttribute("opacity", (0.35 * sm3(t, T_WALK, T_WALK + 2) * (1 - sm3(t, T_GO2, T_ARR))).toFixed(3));
          const lq = sm3(t, T_ARR, T_ARR + 0.6);
          lampB.setAttribute("opacity", (0.6 * lq).toFixed(3));
          bot.glow.setAttribute("cx", 640); bot.glow.setAttribute("cy", WY - 160); bot.glow.setAttribute("opacity", (0.55 * lq).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE PADDLED FORWARD.", L3 = "SHE PADDLED BACK.", L4 = "HE GOT THERE ANYWAY.";
          E("head").innerHTML = `<div>LOVE IS A CANOE. #53</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div><div style="color:#ffd23f">${L4.slice(0, Math.max(0, Math.floor((t - T_H4) * 30)))}&nbsp;</div>`;
          fade.style.opacity = win(t, DUR - 0.3, DUR - 0.02).toFixed(3);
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
