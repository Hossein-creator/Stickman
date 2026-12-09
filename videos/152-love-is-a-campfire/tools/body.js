        // ---------- "love is a campfire. #46": winner split-screen format. Night in the woods, two logs, a campfire between them, each has a small pile of sticks. BOTH FEED IT: he throws a stick in, she throws one, then one together; the fire grows big, they warm their hands, a heart of sparks. ONE FEEDS IT: she throws her sticks in, he sits on his phone; her pile runs out, she points at his full pile, he doesn't look up; the fire burns down to smoke, she shivers; he walks off with his wood untouched. FOLLOW: he holds a marshmallow stick over the fire, the marshmallow is a "+ FOLLOW" pill that toasts golden, she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, SEAT = G - 126, XH = JX - 250, XS = JX + 250, FB = G - 14;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- beats ----------
        const TP = [1.5, 2.8, 4.1], T_WARM = 5.2, T_HEART = 6.8;
        const BP = [1.5, 2.8], T_DRY = 3.9, T_ASK = 5.0, T_SAD = 6.4, T_UP = 8.8, T_WALK = 9.4, T_GONE = 11.2;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_TOAST = 13.8, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: warm ? "#0e1630" : "#0b0e16" }, inner);
          for (let i = 0; i < 26; i++) svgEl("circle", { cx: (i * 173) % PW, cy: 120 + ((i * 97) % 260), r: i % 4 ? 2 : 3, fill: warm ? "#fff6d8" : "#7a7f8a" }, inner);
          svgEl("circle", { cx: 1060, cy: 190, r: 34, fill: warm ? "#f4ecd0" : "#6a6e78", stroke: "#000", "stroke-width": 4 }, inner);
          // tree silhouettes
          for (const [x, h] of [[60, 330], [170, 260], [1000, 300], [1150, 360], [880, 220]]) svgEl("path", { d: `M${x} ${G - h - 40} L${x - 70} ${G - 40} L${x + 70} ${G - 40} Z M${x} ${G - h - 120} L${x - 55} ${G - h + 40} L${x + 55} ${G - h + 40} Z`, fill: warm ? "#0a1a14" : "#0a0d10", stroke: "#000", "stroke-width": 4 }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: warm ? "#14201a" : "#111412" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          const glow = svgEl("circle", { cx: JX, cy: FB - 60, r: 420, fill: "url(#fireGlow)", opacity: 0 }, inner);
          // sitting logs
          for (const x of [XH, XS]) { svgEl("rect", { x: x - 70, y: SEAT + 4, width: 140, height: G - SEAT - 4, rx: 18, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner); svgEl("ellipse", { cx: x + (x < JX ? -70 : 70), cy: (SEAT + G) / 2 + 2, rx: 12, ry: (G - SEAT - 4) / 2, fill: "#8a6a48", stroke: "#000", "stroke-width": 4 }, inner); }
          // stick piles (each stick its own path so they can disappear)
          const pile = (x) => [0, 1, 2].map((i) => svgEl("path", { d: `M${x - 34} ${G - 8 - i * 11} L${x + 34} ${G - 14 - i * 11 + (i % 2) * 8}`, stroke: "#000", "stroke-width": 13, "stroke-linecap": "round" }, inner));
          const pileIn = (x) => [0, 1, 2].map((i) => svgEl("path", { d: `M${x - 34} ${G - 8 - i * 11} L${x + 34} ${G - 14 - i * 11 + (i % 2) * 8}`, stroke: "#8a5a34", "stroke-width": 7, "stroke-linecap": "round" }, inner));
          const pH = [pile(XH - 115), pileIn(XH - 115)], pS = [pile(XS + 115), pileIn(XS + 115)];
          // fire ring
          for (let i = 0; i < 7; i++) svgEl("ellipse", { cx: JX - 90 + i * 30, cy: G - 6 - (i === 0 || i === 6 ? 0 : 4), rx: 18, ry: 12, fill: warm ? "#6a6a70" : "#4a4a50", stroke: "#000", "stroke-width": 4 }, inner);
          const logs = [-30, 30, -60, 60, -12, 12].map((a, i) => { const l = svgEl("g", { opacity: 0, transform: `translate(${JX} ${FB - 4 - Math.floor(i / 2) * 6}) rotate(${a})` }, inner); svgEl("rect", { x: -46, y: -6, width: 92, height: 12, rx: 6, fill: "#6a4428", stroke: "#000", "stroke-width": 4 }, l); return l; });
          const fire = svgEl("g", {}, inner);
          const fl = [["#ff6a1a", 1], ["#ffb020", 0.72], ["#fff3b0", 0.42]].map(([c, s]) => svgEl("path", { d: `M0 0 C-${60 * s} -${10 * s} -${50 * s} -${80 * s} -${10 * s} -${130 * s} C-${8 * s} -${90 * s} ${20 * s} -${80 * s} ${12 * s} -${110 * s} C${46 * s} -${70 * s} ${62 * s} -${20 * s} 0 0 Z`, fill: c, stroke: c === "#ff6a1a" ? "#000" : "none", "stroke-width": 4, "stroke-linejoin": "round" }, fire));
          const ember = svgEl("ellipse", { cx: JX, cy: FB - 6, rx: 40, ry: 10, fill: "#ff4a1a", opacity: 0 }, inner);
          const sparks = Array.from({ length: 10 }, () => svgEl("circle", { r: 3.5, fill: "#ffd86a", opacity: 0 }, inner));
          const puffs = Array.from({ length: 8 }, () => svgEl("circle", { r: 9, fill: "#8a8a90", opacity: 0 }, inner));
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, pH, pS, logs, fire, fl, ember, sparks, puffs, beams, figs, fx, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        function drawFire(P2, t, F, nLogs) {
          P2.logs.forEach((l, i) => l.setAttribute("opacity", i < nLogs ? 1 : 0));
          const fk = 1 + 0.07 * Math.sin(t * 17) + 0.05 * Math.sin(t * 29);
          P2.fl.forEach((p, i) => { const s = F * fk * (1 + 0.04 * Math.sin(t * 23 + i * 2)); p.setAttribute("transform", `translate(${JX + 3 * Math.sin(t * 11 + i)} ${FB - 6}) scale(${(s * (1 + 0.05 * Math.sin(t * 13 + i))).toFixed(3)} ${s.toFixed(3)})`); p.setAttribute("opacity", F > 0.04 ? 1 : 0); });
          P2.glow.setAttribute("opacity", clamp(F * 0.8 * fk, 0, 0.9).toFixed(3));
          P2.glow.setAttribute("r", r1(180 + 260 * F));
          P2.ember.setAttribute("opacity", (F < 0.5 ? 0.9 * (1 - F / 0.5) * (0.7 + 0.3 * Math.sin(t * 6)) : 0).toFixed(3));
          P2.sparks.forEach((s, i) => { const q = (t * 0.7 + i / 10) % 1; s.setAttribute("opacity", F > 0.5 ? ((1 - q) * Math.min(1, (F - 0.5) * 3)).toFixed(3) : 0); s.setAttribute("cx", r1(JX + 30 * Math.sin(i * 5 + q * 6))); s.setAttribute("cy", r1(FB - 60 - 220 * q * F)); });
        }
        function drawSmoke(P2, t, k) {
          P2.puffs.forEach((p, i) => { const q = (t * 0.45 + i / 8) % 1; p.setAttribute("opacity", (k * 0.45 * (1 - q)).toFixed(3)); p.setAttribute("cx", r1(JX + 18 * Math.sin(q * 5 + i) + 30 * q)); p.setAttribute("cy", r1(FB - 20 - 260 * q)); p.setAttribute("r", r1(8 + 22 * q)); });
        }

        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        // throw a stick: grab from the pile, swing forward, toss into the fire at tp
        const grabK = (t, tp) => hold(t, tp - 1.2, tp - 0.55, 0.3), throwK = (t, tp) => hold(t, tp - 0.6, tp + 0.25, 0.25);
        const tossArm = (st, t, tp, x, f) => { const g = grabK(t, tp), th = throwK(t, tp); reachTo(st, g, [x - 72 * f, G - 74]); st.torso -= 14 * g * 0; reachTo(st, th, [x + 96 * f, SEAT - 70 + 30 * sm(t, tp - 0.2, tp)]); st.torso += 14 * g + 10 * th; };
        const warmK = (t) => win(t, T_WARM, T_WARM + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.5));
        function topHim(t) {
          const st = sitPose(XH, 1);
          tossArm(st, t, TP[0], XH, 1); tossArm(st, t, TP[2], XH, 1);
          const wk = warmK(t); reachTo(st, wk, [XH + 110, SEAT - 40]); reachTo(st, wk, [XH + 100, SEAT - 10], "b"); st.torso += 12 * wk;
          st.head = lerp(st.head, 10, hold(t, 0.4, T_WARM, 0.4));
          st.head = lerp(st.head, -10, win(t, T_HEART - 0.4, T_HEART + 0.3) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          const mk = win(t, T_TAG - 0.4, T_TAG + 0.3); reachTo(st, mk, [XH + 104, SEAT - 66]); st.torso += 10 * mk;
          return st;
        }
        function topHer(t) {
          const st = sitPose(XS, -1);
          tossArm(st, t, TP[1], XS, -1); tossArm(st, t, TP[2], XS, -1);
          const wk = warmK(t); reachTo(st, wk, [XS - 110, SEAT - 40]); reachTo(st, wk, [XS - 100, SEAT - 10], "b"); st.torso += 12 * wk;
          st.head = lerp(st.head, 10, hold(t, 0.4, T_WARM, 0.4));
          st.head = lerp(st.head, -10, win(t, T_HEART - 0.4, T_HEART + 0.3) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          st.head = lerp(st.head, 6, win(t, T_CTA, T_CTA + 0.5));
          const tp = hold(t, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [TAGP[0] + 50, TAGP[1] + 4 * win(t, T_TAP - 0.08, T_TAP)]); st.torso += 26 * tp;
          return st;
        }
        function botHer(t) {
          const st = sitPose(XS, -1);
          BP.forEach((b) => tossArm(st, t, b, XS, -1));
          const gk = hold(t, T_DRY - 0.5, T_DRY + 0.6, 0.3); reachTo(st, gk, [XS + 72, G - 74]); st.torso += 14 * gk;
          st.head = lerp(st.head, 10, hold(t, 0.4, T_DRY + 0.4, 0.4));
          const ak = hold(t, T_ASK - 0.3, T_SAD, 0.35); reachTo(st, ak, [XS - 120, SEAT - 110], "b"); st.head = lerp(st.head, -4, ak);
          const ck = win(t, T_SAD + 0.3, T_SAD + 1.0); reachTo(st, ck, [XS - 16, SEAT - 92]); reachTo(st, ck, [XS + 6, SEAT - 100], "b");
          st.head = lerp(st.head, 26, ck); st.hx += 2.2 * ck * Math.sin(t * 44);
          return st;
        }
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const botHeX = (t) => lerp(XH - 20, -250, sm(t, T_WALK, T_GONE));
        function botHim(t) {
          let st;
          if (t < T_UP) st = sitPose(XH, 1);
          else if (t < T_WALK) st = mixPose(sitPose(XH, 1), standOn(XH - 20, -1, G), sm(t, T_UP, T_WALK));
          else st = walkPose(botHeX(t), -1, t, T_WALK);
          st.head = 24;
          const f = t < T_UP + 0.3 ? 1 : -1;
          reachTo(st, 1, [st.hx + 40 * f, st.hy - 108], "b");
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const mkStick = (P2) => { const s = svgEl("g", { opacity: 0 }, P2.fx); svgEl("path", { d: "M-34 0 L34 0", stroke: "#000", "stroke-width": 13, "stroke-linecap": "round" }, s); svgEl("path", { d: "M-34 0 L34 0", stroke: "#8a5a34", "stroke-width": 7, "stroke-linecap": "round" }, s); return s; };
        const stT = [mkStick(top), mkStick(top)], stB = mkStick(bot);
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        // FOLLOW: marshmallow stick from his hand, the marshmallow is a "+ FOLLOW" pill
        const TAGP = [JX + 85, FB - 185];
        const mStick = svgEl("path", { stroke: "#c8a070", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, top.fx);
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        const tR = svgEl("rect", { x: -58, y: -18, width: 116, height: 36, rx: 18, fill: "#fffaf0", stroke: "#000", "stroke-width": 4 }, tag);
        const tT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 16, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH FEED IT"; botL.textContent = "ONE FEEDS IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE ADDS A STICK"], [TP[0] + 0.4, "SHE ADDS ONE"], [TP[1] + 0.4, "THEN BOTH TOGETHER"], [T_WARM - 0.2, "IT KEEPS THEM WARM", "#ff6a60"]];
        const BOTSEQ = [[0.05, "SHE ADDS A STICK"], [BP[0] + 0.4, "AND ANOTHER"], [T_DRY - 0.3, "HER WOOD RUNS OUT", "#ff3b30"], [T_ASK, "HE KEEPS HIS", "#ff3b30"], [T_SAD + 0.6, "THE FIRE GOES OUT", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [JX + 10, FB - 150], CS = [540, 1400], ZK = 2.0;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        // stick in hand, then flying into the fire
        const stickAt = (s, t, tp, hand, f) => {
          if (t > tp - 0.75 && t < tp) { s.setAttribute("opacity", 1); s.setAttribute("transform", `translate(${r1(hand[0])} ${r1(hand[1])}) rotate(${r1(-20 * f)})`); return; }
          const q = clamp((t - tp) / 0.4, 0, 1);
          if (q > 0 && q < 1) { const x = lerp(hand[0], JX, q), y = lerp(hand[1], FB - 10, q) - 70 * Math.sin(Math.PI * q); s.setAttribute("opacity", 1); s.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) rotate(${r1(-20 * f + 300 * q * f)})`); return; }
          s.setAttribute("opacity", 0);
        };
        const lastHand = { T: [[0, 0], [0, 0]], B: [0, 0] };

        function render(t) {
          // ---- top
          const hp0 = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          // which toss is current for each
          const curH = t < TP[0] + 0.5 ? TP[0] : TP[2], curS = t < TP[1] + 0.5 ? TP[1] : TP[2];
          if (t < curH) lastHand.T[0] = hp0.hands[0];
          if (t < curS) lastHand.T[1] = hp.hands[0];
          stickAt(stT[0], t, curH, t < curH ? hp0.hands[0] : lastHand.T[0], 1);
          stickAt(stT[1], t, curS, t < curS ? hp.hands[0] : lastHand.T[1], -1);
          top.pH[0].concat(top.pH[1]).forEach((p, i) => p.setAttribute("opacity", (i % 3) < 3 - (t > TP[0] - 0.75) - (t > TP[2] - 0.75) ? 1 : 0));
          top.pS[0].concat(top.pS[1]).forEach((p, i) => p.setAttribute("opacity", (i % 3) < 3 - (t > TP[1] - 0.75) - (t > TP[2] - 0.75) ? 1 : 0));
          const land = (tp) => sm(t, tp + 0.35, tp + 0.9);
          const F = 0.42 + 0.2 * land(TP[0]) + 0.2 * land(TP[1]) + 0.3 * land(TP[2]);
          const nT = 2 + (t > TP[0] + 0.38) + (t > TP[1] + 0.38) + 2 * (t > TP[2] + 0.38);
          drawFire(top, t, F, nT);
          drawSmoke(top, t, 0);
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.3 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(FB - 250 - 14 * hq)}) scale(${(backOut(hq) * 1.6).toFixed(3)})`);
          // FOLLOW marshmallow
          const tapped = t > T_TAP, mq = sm(t, T_TAG, T_TAG + 0.5);
          const mh = hp0.hands[0], tipP = [TAGP[0] - 58, TAGP[1] + 2];
          const sx = lerp(mh[0], tipP[0], mq), sy = lerp(mh[1], tipP[1], mq);
          mStick.setAttribute("opacity", t > T_TAG ? 1 : 0); mStick.setAttribute("d", `M${r1(mh[0])} ${r1(mh[1])} L${r1(sx)} ${r1(sy)}`);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("opacity", mq > 0.95 ? 1 : 0);
          tag.setAttribute("transform", `translate(${r1(TAGP[0])} ${r1(TAGP[1])}) scale(${pb.toFixed(3)})`);
          const toast = sm(t, T_TOAST, T_TOAST + 0.8);
          tR.setAttribute("fill", tapped ? "#ff3b30" : toast > 0 ? `rgb(${Math.round(255 - 20 * toast)},${Math.round(250 - 60 * toast)},${Math.round(240 - 150 * toast)})` : "#fffaf0");
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 13 : 16); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * (90 + 110 * Math.sqrt(q)))} ${r1(TAGP[1] - 10 + Math.sin(a) * (50 + 70 * Math.sqrt(q)) - 40 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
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
          const curB = t < BP[0] + 0.5 ? BP[0] : BP[1];
          if (t < curB) lastHand.B = hr.hands[0];
          stickAt(stB, t, curB, t < curB ? hr.hands[0] : lastHand.B, -1);
          // her pile: 2 sticks (third slot empty), his pile stays full
          bot.pS[0].concat(bot.pS[1]).forEach((p, i) => p.setAttribute("opacity", (i % 3) < 2 - (t > BP[0] - 0.75) - (t > BP[1] - 0.75) ? 1 : 0));
          const landB = (tp) => sm(t, tp + 0.35, tp + 0.9);
          const FBk = (0.42 + 0.16 * landB(BP[0]) + 0.16 * landB(BP[1])) * (1 - 0.97 * sm(t, T_SAD, T_GONE - 0.6));
          drawFire(bot, t, FBk, 2 + (t > BP[0] + 0.38) + (t > BP[1] + 0.38));
          drawSmoke(bot, t, sm(t, T_SAD + 2.5, T_GONE));
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE KEPT IT BURNING.", L3 = "HE KEPT HIS WOOD.";
          E("head").innerHTML = `<div>LOVE IS A CAMPFIRE. #46</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #47 TOMORROW";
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
