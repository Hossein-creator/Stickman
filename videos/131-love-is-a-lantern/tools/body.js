        // ---------- "love is a lantern. #35": winner split-screen format. Night field, a paper sky lantern. BOTH HOLD: each holds one side, he lights it, it glows, the wind comes, both hold on, they let go together, it rises, they hold hands, heart. ONE HOLDS: he holds his side and lights it, she is on her phone; the wind comes, she lets go, it tips, catches fire and burns in his hand, ash falls, she walks off. FOLLOW: a second lantern "+ FOLLOW" floats up next to them, she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 616, LB = 468, XH = JX - 118, XS = JX + 118, RING = 46;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stY = G - Math.sqrt(LEG * LEG - 15 * 15);

        // ---------- beats ----------
        const T_STRIKE = 1.2, T_LIT = 1.6, T_WIND = 4.0, T_REL = 5.8, T_HAND = 6.6, T_HEART = 7.8;
        const T_LETGO = 4.15, T_FIRE = 4.5, T_BURNT = 6.3, T_LOOK = 6.6, T_WALK = 8.7, T_GONE = 10.6;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#skyG)" }, inner);
          let sd = id === "T" ? 7 : 11;
          const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
          for (let i = 0; i < 46; i++) svgEl("circle", { cx: r1(rn() * PW), cy: r1(PY0 + rn() * 420), r: r1(1.2 + rn() * 2.2), fill: "#fff", opacity: r1(0.25 + rn() * 0.6) }, inner);
          svgEl("circle", { cx: 1060, cy: 200, r: 40, fill: "#ece6d2", opacity: warm ? 0.85 : 0.5 }, inner);
          svgEl("circle", { cx: 1076, cy: 190, r: 36, fill: "#0b1022", opacity: 0.9 }, inner);
          svgEl("path", { d: `M0 ${G - 70} Q200 ${G - 130} 420 ${G - 80} T860 ${G - 90} T1233 ${G - 70} L1233 ${G} L0 ${G} Z`, fill: "#0c1410", stroke: "#000", "stroke-width": 4 }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#0e1a12" }, inner);
          const grass = [];
          for (let i = 0; i < 40; i++) grass.push([20 + i * 31 + (i % 3) * 5, 14 + (i % 4) * 6]);
          const grassP = svgEl("path", { fill: "none", stroke: "#2a4a30", "stroke-width": 5, "stroke-linecap": "round" }, inner);
          const wind = svgEl("g", { opacity: 0 }, inner);
          for (let i = 0; i < 5; i++) svgEl("path", { d: `M0 ${200 + i * 70} q60 -16 120 0 t120 0`, fill: "none", stroke: "#9aa8c0", "stroke-width": 4, "stroke-linecap": "round", opacity: 0.6 }, wind);
          const glow = svgEl("circle", { r: 300, fill: "url(#lampG)", opacity: 0 }, inner);
          const fglow = svgEl("circle", { r: 280, fill: "url(#fireGlow)", opacity: 0 }, inner);
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, fglow, beams, figs, fx, dark, grass, grassP, wind };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        // lantern: local origin = centre of the bottom ring, body goes up
        const BODY = "M-46 0 L-64 -150 Q0 -176 64 -150 L46 0 Z";
        function mkLantern(parent, sc = 1) {
          const g = svgEl("g", {}, parent);
          const inner = svgEl("g", {}, g);
          const paper = svgEl("path", { d: BODY, fill: "#d8ccb0", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, inner);
          const lit = svgEl("path", { d: BODY, fill: "url(#paperLit)", opacity: 0 }, inner);
          const char = svgEl("path", { d: BODY, fill: "#2a1a10", opacity: 0 }, inner);
          const ribs = svgEl("path", { d: "M-22 0 L-30 -160 M22 0 L30 -160 M-55 -75 L55 -75", fill: "none", stroke: "#000", "stroke-width": 3, opacity: 0.35 }, inner);
          svgEl("path", { d: BODY, fill: "none", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, inner);
          const wire = svgEl("path", { d: "M-46 0 L46 0 M0 0 L0 8 M-46 0 L-8 6 M46 0 L8 6", fill: "none", stroke: "#1a1a1a", "stroke-width": 4 }, g);
          const fuel = svgEl("rect", { x: -9, y: 2, width: 18, height: 10, fill: "#6a5030", stroke: "#000", "stroke-width": 3 }, g);
          const flame = svgEl("path", { d: "M0 -30 Q12 -10 0 2 Q-12 -10 0 -30 Z", fill: "#ffcf4a", stroke: "#ff7a1a", "stroke-width": 3, opacity: 0 }, g);
          return { g, inner, paper, lit, char, ribs, wire, fuel, flame, sc };
        }
        function drawLantern(Ln, p) {
          Ln.g.setAttribute("transform", `translate(${r1(p.x)} ${r1(p.y)}) rotate(${r1(p.rot)}) scale(${(Ln.sc * p.k).toFixed(3)})`);
          Ln.lit.setAttribute("opacity", (p.glow * (1 - p.burn)).toFixed(3));
          Ln.char.setAttribute("opacity", Math.min(1, p.burn * 1.6).toFixed(3));
          Ln.inner.setAttribute("transform", `scale(${(1 - 0.12 * p.burn).toFixed(3)} ${(1 - 0.75 * p.burn).toFixed(3)})`);
          Ln.inner.setAttribute("opacity", (1 - p.gone).toFixed(3));
          Ln.ribs.setAttribute("opacity", (0.35 * (1 - p.burn)).toFixed(3));
          Ln.flame.setAttribute("opacity", p.flame.toFixed(3));
          Ln.flame.setAttribute("transform", `scale(${(0.9 + 0.2 * Math.sin(p.t * 23)).toFixed(3)} ${(1 + 0.25 * Math.sin(p.t * 17 + 1)).toFixed(3)})`);
        }
        const LT = mkLantern(top.fx), LBt = mkLantern(bot.fx);
        const LF = mkLantern(top.fx, 1.25);
        const fTag = svgEl("text", { x: 0, y: -66, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 18, fill: "#4a2a08", "text-anchor": "middle" }, LF.inner);
        fTag.textContent = "+ FOLLOW";
        const flames = Array.from({ length: 5 }, () => svgEl("path", { d: "M0 -60 Q26 -20 0 0 Q-26 -20 0 -60 Z", fill: "#ff8a2a", stroke: "#ff3b1a", "stroke-width": 4, opacity: 0 }, bot.fx));
        const ash = Array.from({ length: 10 }, () => svgEl("rect", { x: -9, y: -6, width: 18, height: 12, fill: "#2a1a10", stroke: "#ff6a2a", "stroke-width": 2, opacity: 0 }, bot.fx));
        const smoke = Array.from({ length: 7 }, () => svgEl("circle", { r: 20, fill: "#6a6a70", opacity: 0 }, bot.fx));
        const spark = svgEl("g", { opacity: 0 }, top.fx), sparkB = svgEl("g", { opacity: 0 }, bot.fx);
        for (const sg of [spark, sparkB]) for (let i = 0; i < 6; i++) svgEl("path", { d: `M0 0 L${r1(18 * Math.cos(i * 1.05))} ${r1(18 * Math.sin(i * 1.05))}`, stroke: "#ffd86a", "stroke-width": 4, "stroke-linecap": "round" }, sg);

        // lantern pose per panel
        const rotP = (p, a) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
        const glowAt = (t) => sm(t, T_LIT, T_LIT + 2.4);
        function lanTop(t) {
          const wd = t > T_WIND ? Math.exp(-(t - T_WIND) * 1.1) * Math.sin((t - T_WIND) * 5) : 0;
          const rise = sm(t, T_REL, T_REL + 4.5);
          const bob = t > T_REL ? 0 : -6 * sm(t, T_WIND + 0.9, T_REL) * (0.5 + 0.5 * Math.sin(t * 6));
          return { x: JX + 14 * wd + 60 * rise + 10 * Math.sin(t * 0.9) * rise, y: lerp(LB + bob, 250, rise) - 60 * sm(t, T_REL + 4.5, DUR), rot: 9 * wd + 3 * Math.sin(t * 1.3) * rise, k: lerp(0.9, 1, glowAt(t)) * lerp(1, 0.82, rise), glow: glowAt(t), burn: 0, gone: 0, flame: sm(t, T_LIT - 0.1, T_LIT + 0.1), t };
        }
        const PIV = [JX - RING, LB];
        function lanBot(t) {
          const tip = sm(t, T_LETGO, T_LETGO + 0.6), sw = t > T_LETGO ? Math.exp(-(t - T_LETGO) * 1.3) * Math.sin((t - T_LETGO) * 6) : 0;
          const wd = t > T_WIND && t < T_LETGO ? Math.sin((t - T_WIND) * 8) : 0;
          const rot = 4 * wd + 62 * tip + 10 * sw + 14 * sm(t, T_BURNT, T_BURNT + 0.8);
          const lower = 40 * sm(t, T_LOOK, T_LOOK + 1.0);
          const o = rotP([RING, 0], rot);
          return { x: PIV[0] + o[0], y: PIV[1] + o[1] + lower, rot, k: lerp(0.9, 1, glowAt(t)), glow: glowAt(t), burn: sm(t, T_FIRE, T_BURNT), gone: sm(t, T_BURNT - 0.3, T_BURNT + 0.5), flame: sm(t, T_LIT - 0.1, T_LIT + 0.1) * (1 - sm(t, T_FIRE, T_FIRE + 0.4)), t, piv: [PIV[0], PIV[1] + lower] };
        }
        const ringEnd = (p, side) => { const o = rotP([side * RING * p.k, 0], p.rot); return [p.x + o[0], p.y + o[1]]; };

        // ---------- poses ----------
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const strike = (st, t, p) => { const k = hold(t, T_STRIKE - 0.5, T_LIT + 0.3, 0.3); reachTo(st, k, [p.x - 10, p.y + 30 - 6 * win(t, T_STRIKE - 0.1, T_STRIKE + 0.05)], "b"); st.torso += 6 * k; };
        function topHim(t) {
          const st = standOn(XH, 1, G), p = lanTop(t);
          const h = 1 - win(t, T_REL, T_REL + 0.6);
          reachTo(st, h, ringEnd(p, -1), "a");
          strike(st, t, p);
          if (t > T_REL) { const q = win(t, T_REL, T_REL + 0.6); reachTo(st, q, [lerp(ringEnd(p, -1)[0], XH + 40, q), lerp(ringEnd(p, -1)[1], stY - 40, q)], "a"); }
          const hh = win(t, T_HAND, T_HAND + 0.6); reachTo(st, hh, [JX - 4, stY - 66], "b");
          st.torso += 6 * win(t, T_WIND, T_WIND + 0.3) * (1 - win(t, T_REL - 0.3, T_REL));
          st.head = lerp(st.head, -8, win(t, T_LIT, T_LIT + 0.6)); st.head = lerp(st.head, -30, win(t, T_REL, T_REL + 1.0));
          return st;
        }
        function topHer(t) {
          const st = standOn(XS, -1, G), p = lanTop(t);
          const h = 1 - win(t, T_REL, T_REL + 0.6);
          reachTo(st, h, ringEnd(p, 1), "a");
          if (t > T_REL) { const q = win(t, T_REL, T_REL + 0.6); reachTo(st, q, [lerp(ringEnd(p, 1)[0], XS - 40, q), lerp(ringEnd(p, 1)[1], stY - 40, q)], "a"); }
          const hh = win(t, T_HAND, T_HAND + 0.6); reachTo(st, hh, [JX + 4, stY - 66], "b");
          st.torso += 6 * win(t, T_WIND, T_WIND + 0.3) * (1 - win(t, T_REL - 0.3, T_REL));
          st.head = lerp(st.head, -8, win(t, T_LIT, T_LIT + 0.6)); st.head = lerp(st.head, -30, win(t, T_REL, T_REL + 1.0));
          const tap = hold(t, T_TAP - 0.55, T_TAP + 0.4, 0.3); reachTo(st, tap, [FCP[0] - 50, FCP[1] - 60 + 10 * win(t, T_TAP - 0.1, T_TAP)], "a");
          st.head = lerp(st.head, 0, win(t, T_CTA, T_CTA + 0.6));
          return st;
        }
        function botHim(t) {
          const st = standOn(XH, 1, G), p = lanBot(t);
          reachTo(st, 1, p.piv, "a");
          strike(st, t, { x: JX, y: LB });
          st.head = lerp(st.head, -8, win(t, T_LIT, T_LIT + 0.6));
          const lk = win(t, T_LETGO, T_LETGO + 0.4); st.head = lerp(st.head, 10, lk); st.torso -= 8 * lk * (1 - win(t, T_BURNT, T_BURNT + 0.6));
          const lo = win(t, T_LOOK, T_LOOK + 1.0); st.head = lerp(st.head, 34, lo); st.torso = lerp(st.torso, 12, lo);
          return st;
        }
        const botSheX = (t) => lerp(XS, 1450, sm(t, T_WALK, T_GONE));
        function botHer(t) {
          const x = botSheX(t), walk = t > T_WALK;
          const st = walk ? walkPose(x, 1, t, T_WALK) : standOn(x, -1, G);
          const f = walk ? 1 : -1, p = lanBot(t);
          st.head = 24;
          reachTo(st, 1, [x + 40 * f, stY - 112], "b");
          if (!walk) { const h = 1 - win(t, T_LETGO - 0.1, T_LETGO + 0.2); reachTo(st, 1, [x + 30 * f, stY - 104], "a"); if (h > 0.001) reachTo(st, h, ringEnd(p, 1), "a"); }
          else reachTo(st, 1, [x - 10, stY - 30], "a");
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topT = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botT = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topT.textContent = "BOTH HOLD"; botT.textContent = "ONE HOLDS";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "EACH HOLDS ONE SIDE"], [T_LIT, "HE LIGHTS IT"], [T_WIND, "THE WIND COMES"], [T_WIND + 0.8, "THEY HOLD ON"], [T_REL, "THEY LET GO TOGETHER", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE HOLDS HIS SIDE"], [T_LIT, "SHE'S ON HER PHONE", "#ff3b30"], [T_WIND, "THE WIND COMES"], [T_LETGO + 0.1, "SHE LETS GO", "#ff3b30"], [T_FIRE + 0.6, "IT BURNS IN HIS HAND", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const FCP = [XS + 120, 450];
        const CF = [JX, 400], CS = [540, 1060], ZK = 1.3;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        function drawGrass(P2, t, gust) {
          P2.grassP.setAttribute("d", P2.grass.map(([x, h]) => { const b = 6 * Math.sin(t * 1.6 + x * 0.05) + 26 * gust; return `M${x} ${G + 4} Q${r1(x + b * 0.4)} ${r1(G - h / 2)} ${r1(x + b)} ${G - h}`; }).join(" "));
          P2.wind.setAttribute("opacity", (0.9 * gust).toFixed(3));
          P2.wind.setAttribute("transform", `translate(${r1(-300 + (t - T_WIND + 0.3) * 900)} 0)`);
        }

        function render(t) {
          const gust = win(t, T_WIND - 0.3, T_WIND + 0.2) * (1 - win(t, T_WIND + 0.9, T_WIND + 1.6));
          // ---- top
          drawGrass(top, t, gust);
          const pt = lanTop(t);
          drawLantern(LT, pt);
          const mp = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          spark.setAttribute("opacity", win(t, T_STRIKE, T_STRIKE + 0.1) * (1 - win(t, T_STRIKE + 0.2, T_STRIKE + 0.4)));
          spark.setAttribute("transform", `translate(${r1(mp.hands[1][0])} ${r1(mp.hands[1][1] - 6)}) scale(${(0.6 + 0.8 * sm(t, T_STRIKE, T_STRIKE + 0.3)).toFixed(3)})`);
          top.glow.setAttribute("cx", r1(pt.x)); top.glow.setAttribute("cy", r1(pt.y - 80)); top.glow.setAttribute("opacity", (0.9 * glowAt(t) * (0.92 + 0.08 * Math.sin(t * 9))).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 230},${G} ${JX - 230},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(stY - 165 - 10 * hq)}) scale(${(backOut(hq) * 1.4).toFixed(3)})`);
          // FOLLOW lantern floats up from below
          const lq = sm(t, T_TAG, T_TAG + 1.4), popped = t > T_TAP, rq = sm(t, T_TAP + 0.4, DUR);
          drawLantern(LF, { x: FCP[0] + 6 * Math.sin(t * 1.4) * lq, y: lerp(PY1 + 260, FCP[1], lq) + 5 * Math.sin(t * 2.1) - 260 * rq, rot: 3 * Math.sin(t * 1.1), k: 1, glow: 1, burn: 0, gone: 0, flame: 1, t });
          LF.g.setAttribute("opacity", sm(t, T_TAG, T_TAG + 0.3).toFixed(3));
          const pk = popped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          LF.lit.setAttribute("fill", popped ? "url(#paperRed)" : "url(#paperLit)");
          LF.inner.setAttribute("transform", `scale(${pk.toFixed(3)})`);
          fTag.textContent = popped ? "FOLLOWING ✓" : "+ FOLLOW"; fTag.setAttribute("font-size", popped ? 15 : 18); fTag.setAttribute("fill", popped ? "#fff" : "#4a2a08");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", popped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(FCP[0] + Math.cos(a) * 190 * Math.sqrt(q))} ${r1(FCP[1] - 120 + Math.sin(a) * 120 * Math.sqrt(q) - 60 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          drawGrass(bot, t, gust);
          const pb = lanBot(t);
          drawLantern(LBt, pb);
          const bm = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const bf = t > T_WALK ? 1 : -1;
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), bf);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25 * bf)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          sparkB.setAttribute("opacity", win(t, T_STRIKE, T_STRIKE + 0.1) * (1 - win(t, T_STRIKE + 0.2, T_STRIKE + 0.4)));
          sparkB.setAttribute("transform", `translate(${r1(bm.hands[1][0])} ${r1(bm.hands[1][1] - 6)})`);
          bot.glow.setAttribute("cx", r1(pb.x)); bot.glow.setAttribute("cy", r1(pb.y - 80)); bot.glow.setAttribute("opacity", (0.55 * glowAt(t) * (1 - sm(t, T_FIRE, T_FIRE + 0.5))).toFixed(3));
          const fire = win(t, T_FIRE - 0.1, T_FIRE + 0.5) * (1 - win(t, T_BURNT - 0.4, T_BURNT + 0.4));
          bot.fglow.setAttribute("cx", r1(pb.x)); bot.fglow.setAttribute("cy", r1(pb.y - 60)); bot.fglow.setAttribute("opacity", (fire * (0.8 + 0.2 * Math.sin(t * 21))).toFixed(3));
          flames.forEach((fl, i) => {
            const o = rotP([(-40 + i * 20), -20 - (i % 3) * 30], pb.rot);
            const s = fire * (0.7 + 0.35 * Math.sin(t * (13 + i * 3) + i));
            fl.setAttribute("opacity", Math.min(1, fire * 1.3).toFixed(3));
            fl.setAttribute("transform", `translate(${r1(pb.x + o[0])} ${r1(pb.y + o[1])}) scale(${s.toFixed(3)} ${(s * (1 + 0.3 * Math.sin(t * 19 + i))).toFixed(3)})`);
          });
          ash.forEach((a, i) => {
            const t0 = T_FIRE + 0.4 + i * 0.18, q = clamp((t - t0) / 1.6, 0, 1);
            const x0 = pb.x + (i % 2 ? 1 : -1) * (10 + i * 5);
            a.setAttribute("opacity", t > t0 && q < 1 ? (1 - q * q).toFixed(3) : 0);
            a.setAttribute("transform", `translate(${r1(x0 + 30 * Math.sin(q * 6 + i))} ${r1(pb.y - 80 + q * (G - pb.y + 70))}) rotate(${r1(q * 300 * (i % 2 ? 1 : -1))}) scale(${(1 - 0.4 * q).toFixed(3)})`);
          });
          smoke.forEach((c, i) => {
            const t0 = T_BURNT - 0.6 + i * 0.35, q = clamp((t - t0) / 2.4, 0, 1);
            c.setAttribute("opacity", t > t0 && q < 1 ? (0.5 * Math.sin(Math.PI * q)).toFixed(3) : 0);
            c.setAttribute("cx", r1(pb.x + 20 * Math.sin(q * 4 + i))); c.setAttribute("cy", r1(pb.y - 40 - q * 260)); c.setAttribute("r", r1(16 + 30 * q));
          });
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.38 * win(t, T_BURNT - 0.3, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE BROUGHT THE FIRE.", L3 = "SHE NEVER HELD HER SIDE.";
          E("head").innerHTML = `<div>LOVE IS A LANTERN. #35</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #36 TOMORROW";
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
