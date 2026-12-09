        // ---------- "love is a plant. #45": winner split-screen format. A small potted plant on a stool by the window. BOTH WATER IT: he waters, she waters, then both together, the plant grows tall and the bud opens into a red heart. ONE WATERS IT: she waters it alone, he sits on his phone; her can runs dry, she offers it to him, he doesn't look up; she drops the can, the plant wilts, leaves fall, the bud drops; he walks out. FOLLOW: a new leaf unfurls "+ FOLLOW", she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, STL = G - 120, PT = STL - 70, XH = JX - 230, XS = JX + 230, SEAT = G - 126, CHX = JX - 270;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- beats ----------
        const TP = [1.3, 2.6, 3.9], T_BLOOM = 5.0, T_GLOW = 5.6, T_HEART = 7.0;
        const BP = [1.3, 2.6], T_DRY = 3.9, T_ASK = 5.0, T_SAD = 6.6, T_DROP = 7.3, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0, T_BUD = 10.1;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_OPEN = 13.9, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          // big window behind the plant, daylight on top, grey rain light below
          svgEl("rect", { x: JX - 170, y: 150, width: 340, height: 300, fill: warm ? "#bfe4ff" : "#5a6470", stroke: "#000", "stroke-width": 7 }, inner);
          svgEl("path", { d: `M${JX} 150 L${JX} 450 M${JX - 170} 300 L${JX + 170} 300`, stroke: "#000", "stroke-width": 6 }, inner);
          if (warm) svgEl("circle", { cx: JX + 90, cy: 210, r: 36, fill: "#fff3b0", stroke: "#000", "stroke-width": 4 }, inner);
          else for (let i = 0; i < 9; i++) svgEl("path", { d: `M${JX - 150 + i * 36} ${170 + (i % 3) * 40} l-10 34`, stroke: "#8a96a4", "stroke-width": 3, "stroke-linecap": "round" }, inner);
          svgEl("rect", { x: JX - 190, y: 450, width: 380, height: 16, fill: "#3a2a1e", stroke: "#000", "stroke-width": 5 }, inner);
          const glow = svgEl("circle", { cx: JX, cy: 300, r: 460, fill: "url(#lampG)", opacity: warm ? 0.45 : 0.08 }, inner);
          // his chair (only used below)
          if (!warm) {
            svgEl("path", { d: `M${CHX - 44} ${SEAT - 150} L${CHX - 44} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, inner);
            svgEl("rect", { x: CHX - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner);
            svgEl("path", { d: `M${CHX + 40} ${SEAT + 20} L${CHX + 40} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, inner);
          }
          // stool + pot
          svgEl("rect", { x: JX - 70, y: STL, width: 140, height: 16, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          for (const lx of [JX - 52, JX + 52]) svgEl("path", { d: `M${lx} ${STL + 16} L${lx + (lx < JX ? -10 : 10)} ${G}`, stroke: "#3a2a1e", "stroke-width": 11, "stroke-linecap": "round" }, inner);
          const fglow = svgEl("circle", { cx: JX, cy: 290, r: 240, fill: "url(#fireGlow)", opacity: 0 }, inner);
          const plant = svgEl("g", {}, inner);
          const stem = svgEl("path", { fill: "none", stroke: warm ? "#2e8b3a" : "#5a6a4a", "stroke-width": 9, "stroke-linecap": "round" }, plant);
          const leaves = [0.3, 0.45, 0.62, 0.78].map(() => svgEl("path", { d: "M0 0 Q16 -17 40 0 Q16 17 0 0 Z", fill: warm ? "#46b04e" : "#6e7a58", stroke: "#000", "stroke-width": 3.5, "stroke-linejoin": "round" }, plant));
          const bud = svgEl("ellipse", { rx: 13, ry: 18, fill: warm ? "#46b04e" : "#6e7a58", stroke: "#000", "stroke-width": 3.5 }, plant);
          const bloom = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2.5, opacity: 0 }, plant);
          svgEl("path", { d: `M${JX - 60} ${STL - 76} L${JX + 60} ${STL - 76} L${JX + 44} ${STL} L${JX - 44} ${STL} Z`, fill: warm ? "#c8643c" : "#6a5048", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          svgEl("rect", { x: JX - 66, y: STL - 86, width: 132, height: 18, rx: 4, fill: warm ? "#d87448" : "#745850", stroke: "#000", "stroke-width": 5 }, inner);
          const drops = svgEl("g", {}, inner);
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          const wd = Array.from({ length: 14 }, () => svgEl("path", { d: "M0 -7 C-4 -1 -4 4 0 5 C4 4 4 -1 0 -7 Z", fill: "#7ac8ff", stroke: "#000", "stroke-width": 1.5, opacity: 0 }, drops));
          return { g, y0, glow, fglow, plant, stem, leaves, bud, bloom, wd, beams, figs, fx, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        // ---- stem geometry: quadratic from the soil, H = height, w = wilt (tip droops to the right)
        const stemPts = (H, w, t) => { const sw = 4 * Math.sin(t * 1.5) * (1 - w); return [[JX, PT], [JX + 12 * w, PT - H * 0.72], [JX + 0.62 * H * w + sw, PT - H * (1 - 0.78 * w)]]; };
        const qAt = (p, s) => [0, 1].map((k) => (1 - s) * (1 - s) * p[0][k] + 2 * s * (1 - s) * p[1][k] + s * s * p[2][k]);
        const qAng = (p, s) => { const d = [0, 1].map((k) => 2 * (1 - s) * (p[1][k] - p[0][k]) + 2 * s * (p[2][k] - p[1][k])); return Math.atan2(d[1], d[0]) * 180 / Math.PI; };
        const LS = [0.3, 0.45, 0.62, 0.78], LSIDE = [1, -1, 1, -1];
        function drawPlant(P2, t, H, w, fallT, budFallT, bloomK) {
          const p = stemPts(H, w, t);
          P2.stem.setAttribute("d", `M${r1(p[0][0])} ${r1(p[0][1])} Q${r1(p[1][0])} ${r1(p[1][1])} ${r1(p[2][0])} ${r1(p[2][1])}`);
          P2.leaves.forEach((lf, i) => {
            const s = LS[i], grown = clamp((H - 40 - i * 34) / 40, 0, 1);
            const at = qAt(p, s), a0 = qAng(p, s);
            let ang = a0 + LSIDE[i] * 62 + (LSIDE[i] > 0 ? 70 : -70) * w * 0 + 55 * w * (LSIDE[i] > 0 ? 1 : -1) * 0;
            // wilting: leaves hang down
            ang = lerp(ang, LSIDE[i] > 0 ? 80 : 100, w * 0.8);
            const sx = LSIDE[i] > 0 ? 1 : -1;
            let x = at[0], y = at[1], rot = ang, op = grown > 0 ? 1 : 0;
            const fq = fallT ? clamp((t - fallT[i]) / 1.2, 0, 1) : 0;
            if (fq > 0) { x += 30 * sx * fq + 14 * Math.sin(fq * 9); y = lerp(at[1], G - 4, fq * fq); rot = ang + 160 * fq; }
            lf.setAttribute("opacity", op);
            lf.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) rotate(${r1(LSIDE[i] > 0 ? rot : rot + 180)}) scale(${(grown * (1 - 0.15 * w)).toFixed(3)} ${(grown * (1 - 0.15 * w) * (LSIDE[i] > 0 ? 1 : -1)).toFixed(3)})`);
          });
          const tip = p[2], ta = qAng(p, 1);
          const bq = budFallT ? clamp((t - budFallT) / 0.9, 0, 1) : 0;
          const bx = tip[0] + 20 * bq, by = lerp(tip[1], G - 12, bq * bq);
          P2.bud.setAttribute("opacity", H > 20 && bloomK < 1 ? 1 : 0);
          P2.bud.setAttribute("transform", `translate(${r1(bx)} ${r1(by)}) rotate(${r1(ta + 90 + 200 * bq)}) scale(${(clamp(H / 80, 0.4, 1) * (1 - bloomK)).toFixed(3)})`);
          P2.bloom.setAttribute("opacity", bloomK > 0 ? 1 : 0);
          P2.bloom.setAttribute("transform", `translate(${r1(tip[0])} ${r1(tip[1] - 8)}) scale(${(backOut(bloomK) * 1.9 * (1 + 0.03 * Math.sin(t * 3))).toFixed(3)})`);
          return p;
        }

        // ---- watering cans
        function mkCan(P2, col) {
          const g = svgEl("g", { opacity: 1 }, P2.fx);
          svgEl("path", { d: "M44 -2 L76 -20", stroke: "#000", "stroke-width": 10, "stroke-linecap": "round" }, g);
          svgEl("path", { d: "M44 -2 L76 -20", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
          svgEl("path", { d: "M2 -4 Q-14 -30 22 -28", fill: "none", stroke: "#000", "stroke-width": 5 }, g);
          svgEl("rect", { x: 4, y: -18, width: 42, height: 40, rx: 6, fill: col, stroke: "#000", "stroke-width": 4.5 }, g);
          return g;
        }
        const tipOf = (hand, f, tilt) => { const a = tilt * Math.PI / 180, x = 76 * Math.cos(a) + 20 * Math.sin(a), y = 76 * Math.sin(a) - 20 * Math.cos(a); return [hand[0] + f * x, hand[1] + y]; };
        const canAt = (c, hand, f, tilt) => c.setAttribute("transform", `translate(${r1(hand[0])} ${r1(hand[1])}) scale(${f} 1) rotate(${r1(tilt)})`);
        function drawDrops(P2, t, tip, k, n = 14) {
          P2.wd.forEach((d, i) => {
            const ph = ((t * 2.2 + i / n) % 1), on = k > 0.75 && i < n;
            const x = tip[0] + (JX - tip[0]) * 0.55 * ph + 6 * Math.sin(i * 7), y = tip[1] + (PT - tip[1]) * ph * ph + ph * 10;
            d.setAttribute("opacity", on ? 1 : 0);
            d.setAttribute("transform", `translate(${r1(x)} ${r1(Math.min(y, PT))})`);
          });
        }

        const pourK = (t, tp) => hold(t, tp - 0.7, tp + 0.7, 0.35);
        const POURH = (f) => [JX - f * 122, PT - 74];
        const standPose = (x, f) => { const st = standOn(x, f, G); return st; };
        function topHim(t) {
          const st = standPose(XH, 1);
          const k = Math.max(pourK(t, TP[0]), pourK(t, TP[2]));
          reachTo(st, 0.5, [XH + 40, G - 120]); reachTo(st, k, POURH(1)); st.torso += 8 * k;
          st.head = lerp(st.head, 12, hold(t, 0.4, T_BLOOM - 0.3, 0.4));
          st.head = lerp(st.head, -16, win(t, T_BLOOM, T_BLOOM + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          const lk = win(t, T_HEART - 0.6, T_HEART) * (1 - win(t, T_CTA, T_CTA + 0.5));
          reachTo(st, lk, [JX - 100, PT - 140], "b");
          return st;
        }
        function topHer(t) {
          const st = standPose(XS, -1);
          const k = Math.max(pourK(t, TP[1]), pourK(t, TP[2]));
          reachTo(st, 0.5, [XS - 40, G - 120]); reachTo(st, k, POURH(-1)); st.torso += 8 * k;
          st.head = lerp(st.head, 12, hold(t, 0.4, T_BLOOM - 0.3, 0.4));
          st.head = lerp(st.head, -16, win(t, T_BLOOM, T_BLOOM + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          const lk = win(t, T_HEART - 0.6, T_HEART) * (1 - win(t, T_CTA, T_CTA + 0.5));
          reachTo(st, lk, [JX + 100, PT - 140], "b");
          st.head = lerp(st.head, 4, win(t, T_CTA, T_CTA + 0.5));
          const tp = hold(t, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [TAGP[0] + 40, TAGP[1] + 2 + 4 * win(t, T_TAP - 0.08, T_TAP)], "b"); st.torso += 10 * tp;
          return st;
        }
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        function botHer(t) {
          const st = standPose(XS, -1);
          const k = Math.max(...BP.map((b) => pourK(t, b)), hold(t, T_DRY - 0.6, T_DRY + 1.0, 0.35));
          const hasCan = t < T_DROP;
          reachTo(st, hasCan ? 0.5 : 0, [XS - 40, G - 120]); reachTo(st, k, POURH(-1)); st.torso += 8 * k;
          const ak = hold(t, T_ASK - 0.3, T_SAD, 0.35); reachTo(st, ak, [XS - 120, G - 210]); st.torso += 6 * ak;
          st.head = lerp(st.head, 12, hold(t, 0.4, T_ASK - 0.3, 0.4));
          st.head = lerp(st.head, -2, ak);
          st.head = lerp(st.head, 28, win(t, T_SAD, T_SAD + 0.8));
          return st;
        }
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const botHeX = (t) => lerp(CHX - 20, -250, sm(t, T_WALK, T_GONE));
        function botHim(t) {
          let st;
          if (t < T_UP) st = sitPose(CHX, 1);
          else if (t < T_WALK) st = mixPose(sitPose(CHX, 1), standOn(CHX - 20, -1, G), sm(t, T_UP, T_WALK));
          else st = walkPose(botHeX(t), -1, t, T_WALK);
          st.head = 24;
          const f = t < T_UP + 0.3 ? 1 : -1;
          reachTo(st, 1, [st.hx + 40 * f, st.hy - 108], "b");
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const canTH = mkCan(top, "#7ac8ff"), canTS = mkCan(top, "#ff8a9a"), canB = mkCan(bot, "#70606a");
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const oneDrop = svgEl("path", { d: "M0 -7 C-4 -1 -4 4 0 5 C4 4 4 -1 0 -7 Z", fill: "#7ac8ff", stroke: "#000", "stroke-width": 1.5, opacity: 0 }, bot.fx);
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        // FOLLOW leaf: a big new leaf unfurls from the stem with "+ FOLLOW" on it
        const STEMFULL = stemPts(230, 0, 0), LEAFS = 0.53, LEAFAT = qAt(STEMFULL, LEAFS);
        const TAGP = [LEAFAT[0] + 74, LEAFAT[1] - 5];
        const tag = svgEl("g", { opacity: 0 }, top.plant);
        const tR = svgEl("path", { d: "M0 0 Q50 -50 150 -10 Q190 0 196 -4 Q180 20 150 30 Q60 50 0 0 Z", fill: "#46b04e", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, tag);
        svgEl("path", { d: "M6 0 Q90 -6 190 -4", fill: "none", stroke: "#2e8b3a", "stroke-width": 2.5 }, tag);
        const tT = svgEl("text", { x: 98, y: 15, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 19, fill: "#fff", stroke: "#000", "stroke-width": 0.6, "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH WATER IT"; botL.textContent = "ONE WATERS IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE WATERS IT"], [TP[0] + 0.5, "SHE WATERS IT"], [TP[1] + 0.5, "THEN BOTH TOGETHER"], [T_BLOOM - 0.1, "IT BLOOMS", "#ff6a60"]];
        const BOTSEQ = [[0.05, "SHE WATERS IT"], [BP[0] + 0.5, "AND AGAIN"], [T_DRY - 0.3, "HER CAN RUNS DRY", "#ff3b30"], [T_ASK, "HE DOESN'T LOOK UP", "#ff3b30"], [T_DROP, "IT STARTS TO DIE", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [TAGP[0] - 10, TAGP[1] - 30], CS = [540, 1120], ZK = 2.0;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };
        const tiltOf = (k) => lerp(-12, 42, k);

        function render(t) {
          // ---- top
          const hp0 = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          const kH = Math.max(pourK(t, TP[0]), pourK(t, TP[2])), kS = Math.max(pourK(t, TP[1]), pourK(t, TP[2]));
          canAt(canTH, hp0.hands[0], 1, tiltOf(kH)); canAt(canTS, hp.hands[0], -1, tiltOf(kS));
          const tipH = tipOf(hp0.hands[0], 1, tiltOf(kH)), tipS = tipOf(hp.hands[0], -1, tiltOf(kS));
          // drops: one stream per active can (first 7 / last 7)
          top.wd.forEach((d, i) => {
            const mine = i < 7 ? [tipH, kH] : [tipS, kS], tip = mine[0], k = mine[1];
            const ph = ((t * 2.2 + (i % 7) / 7) % 1);
            const x = tip[0] + (JX - tip[0]) * 0.6 * ph + 4 * Math.sin(i * 7), y = tip[1] + (PT - tip[1]) * ph * ph + ph * 6;
            d.setAttribute("opacity", k > 0.75 ? 1 : 0); d.setAttribute("transform", `translate(${r1(x)} ${r1(Math.min(y, PT))})`);
          });
          const H = 34 + 64 * sm(t, TP[0] - 0.2, TP[0] + 0.8) + 64 * sm(t, TP[1] - 0.2, TP[1] + 0.8) + 68 * sm(t, TP[2] - 0.2, TP[2] + 0.9);
          const bk = sm(t, T_BLOOM, T_BLOOM + 0.6);
          drawPlant(top, t, H, 0, null, null, bk);
          top.fglow.setAttribute("opacity", (0.75 * sm(t, T_BLOOM, T_GLOW + 0.4) * (1 - 0.4 * sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          // FOLLOW leaf unfurls
          const tapped = t > T_TAP;
          const uq = sm(t, T_TAG, T_OPEN);
          const pb = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tag.setAttribute("transform", `translate(${r1(LEAFAT[0] + 4 * Math.sin(t * 1.5) * 0.5)} ${r1(LEAFAT[1])}) rotate(${r1(-70 * (1 - backOut(uq)))}) scale(${(0.8 * uq * pb).toFixed(3)} ${(0.8 * uq * pb * (0.25 + 0.75 * sm(t, T_TAG + 0.3, T_OPEN))).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 16 : 19);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#46b04e");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * (120 + 110 * Math.sqrt(q)))} ${r1(TAGP[1] + Math.sin(a) * (60 + 70 * Math.sqrt(q)) - 40 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topL, topS, botL, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          const bf = t < T_UP + 0.3 ? 1 : -1;
          const sp = drawFig(BF.him, livePose(botHim, t, 2.0), bf);
          const hr = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(hr.head[0] + 25)); BF.bun.setAttribute("cy", r1(hr.head[1] - 16));
          const kB = Math.max(...BP.map((b) => pourK(t, b)), hold(t, T_DRY - 0.6, T_DRY + 1.0, 0.35));
          const shake = hold(t, T_DRY + 0.1, T_DRY + 0.9, 0.15) * 14 * Math.sin(t * 40);
          const dq = sm(t, T_DROP, T_DROP + 0.35);
          const ch = hr.hands[0];
          const canPos = [lerp(ch[0], XS - 90, dq), lerp(ch[1], G - 22, dq * dq)];
          const ctilt = t < T_DROP ? tiltOf(kB) + shake : lerp(tiltOf(0), 95, dq);
          canAt(canB, canPos, -1, ctilt);
          const tipB = tipOf(ch, -1, tiltOf(kB));
          bot.wd.forEach((d, i) => {
            const k = t < T_DRY - 0.4 ? kB : 0;
            const ph = ((t * 2.2 + i / 14) % 1);
            const x = tipB[0] + (JX - tipB[0]) * 0.6 * ph + 4 * Math.sin(i * 7), y = tipB[1] + (PT - tipB[1]) * ph * ph + ph * 6;
            d.setAttribute("opacity", k > 0.75 && i < 7 ? 1 : 0); d.setAttribute("transform", `translate(${r1(x)} ${r1(Math.min(y, PT))})`);
          });
          const oq = clamp((t - T_DRY - 0.05) / 0.5, 0, 1);
          oneDrop.setAttribute("opacity", oq > 0 && oq < 1 ? 1 : 0);
          oneDrop.setAttribute("transform", `translate(${r1(tipB[0] + (JX - tipB[0]) * 0.3 * oq)} ${r1(tipB[1] + (PT - tipB[1]) * oq * oq)})`);
          const HB = 34 + 64 * sm(t, BP[0] - 0.2, BP[0] + 0.8) + 40 * sm(t, BP[1] - 0.2, BP[1] + 0.8);
          const wilt = sm(t, T_SAD, T_GONE);
          drawPlant(bot, t, HB, wilt, [T_DROP + 0.6, T_DROP + 1.4, T_DROP + 2.1, T_DROP + 2.7], T_BUD, 0);
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE WATERED IT ALONE.", L3 = "HE NEVER SAW IT DYING.";
          E("head").innerHTML = `<div>LOVE IS A PLANT. #45</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #46 TOMORROW";
          tom.textContent = TT.slice(0, Math.max(0, Math.floor((t - T_TAP - 0.5) * 28)));
          fade.style.opacity = win(t, DUR - 0.35, DUR - 0.02).toFixed(3);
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
