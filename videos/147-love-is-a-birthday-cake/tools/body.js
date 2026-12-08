        // ---------- "love is a birthday cake. #43": winner split-screen format. Kitchen table in the evening, a birthday cake with three candles. BOTH SHOW UP: he lights one, she lights one, the last one together with both matches, they lean in and blow them out together, warm glow, heart. ONE SHOWS UP: it's his birthday, he sits on his phone; she lights all three candles alone, slides the cake over to him; he doesn't look up; the candles burn down; he gets up and leaves; the last flame dies by itself. FOLLOW: a "+ FOLLOW" pick drops into the cake, its little flame lights, she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 250, XS = JX + 250;
        const CT = TBY - 74, CAND = [JX - 44, JX, JX + 44], CH = 44;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- beats ----------
        const TP = [1.3, 2.4, 3.6], T_BLOW = 4.9, T_GLOW = 5.6, T_HEART = 7.2;
        const BP = [1.3, 2.4, 3.5], T_ASK = 4.4, T_TAKE = 6.0, T_SAD = 7.0, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0, T_OUT = 10.9;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_CLICK = 13.6, T_LIT = 14.0, T_TAP = 14.9;
        const TAGP = [JX, CT - 82];

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          // window + a small paper garland
          svgEl("rect", { x: 900, y: 200, width: 200, height: 160, fill: warm ? "#1e2a48" : "#141a28", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: "M1000 200 L1000 360 M900 280 L1100 280", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("path", { d: "M720 150 Q900 210 1080 150", fill: "none", stroke: "#000", "stroke-width": 3 }, inner);
          for (let i = 0; i < 7; i++) { const x = 750 + i * 50, y = 150 + 60 * (1 - Math.pow((x - 900) / 180, 2)) * 0.5 + 4; svgEl("path", { d: `M${x - 13} ${r1(y)} L${x + 13} ${r1(y)} L${x} ${r1(y + 26)} Z`, fill: warm ? ["#ff6a60", "#ffd86a", "#7ac8ff"][i % 3] : ["#6a4440", "#6a6040", "#405868"][i % 3], stroke: "#000", "stroke-width": 3 }, inner); }
          // pendant lamp
          svgEl("path", { d: `M${JX} ${PY0} L${JX} 210`, stroke: "#1a1a1a", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${JX - 46} 250 L${JX + 46} 250 L${JX + 24} 210 L${JX - 24} 210 Z`, fill: warm ? "#f6dca0" : "#4a4640", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const glow = svgEl("circle", { cx: JX, cy: 380, r: 420, fill: "url(#lampG)", opacity: warm ? 0.5 : 0.1 }, inner);
          // chairs
          for (const [x, f] of [[XH, 1], [XS, -1]]) {
            svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, inner);
            svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner);
            svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, inner);
          }
          // table
          svgEl("rect", { x: JX - 210, y: TBY, width: 420, height: 18, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          for (const lx of [JX - 180, JX + 180]) svgEl("rect", { x: lx - 8, y: TBY + 18, width: 16, height: G - TBY - 18, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, inner);
          const fglow = svgEl("circle", { cx: JX, cy: CT - 40, r: 220, fill: "url(#fireGlow)", opacity: 0 }, inner);
          // cake (moves as one group)
          const cake = svgEl("g", {}, inner);
          svgEl("ellipse", { cx: JX, cy: TBY - 4, rx: 104, ry: 10, fill: "#d8d8dc", stroke: "#000", "stroke-width": 5 }, cake);
          svgEl("rect", { x: JX - 84, y: CT, width: 168, height: TBY - 8 - CT, rx: 8, fill: warm ? "#f4e2c8" : "#8a8078", stroke: "#000", "stroke-width": 6 }, cake);
          svgEl("rect", { x: JX - 84, y: CT + 30, width: 168, height: 10, fill: warm ? "#ff8a9a" : "#7a5a60" }, cake);
          svgEl("path", { d: `M${JX - 84} ${CT + 8} Q${JX - 70} ${CT + 26} ${JX - 56} ${CT + 8} Q${JX - 42} ${CT + 26} ${JX - 28} ${CT + 8} Q${JX - 14} ${CT + 26} ${JX} ${CT + 8} Q${JX + 14} ${CT + 26} ${JX + 28} ${CT + 8} Q${JX + 42} ${CT + 26} ${JX + 56} ${CT + 8} Q${JX + 70} ${CT + 26} ${JX + 84} ${CT + 8} L${JX + 84} ${CT + 4} L${JX - 84} ${CT + 4} Z`, fill: warm ? "#ffffff" : "#b0aaa4", stroke: "#000", "stroke-width": 3.5, "stroke-linejoin": "round" }, cake);
          const candles = CAND.map((cx, i) => {
            const c = svgEl("rect", { x: cx - 6, width: 12, rx: 2, fill: warm ? ["#7ac8ff", "#ffd86a", "#ff8a9a"][i] : ["#506070", "#706a50", "#705058"][i], stroke: "#000", "stroke-width": 3.5 }, cake);
            const wick = svgEl("path", { stroke: "#000", "stroke-width": 3, "stroke-linecap": "round" }, cake);
            const drip = svgEl("ellipse", { rx: 13, ry: 4, fill: warm ? "#fff" : "#9a948e", stroke: "#000", "stroke-width": 2.5, opacity: 0 }, cake);
            const fl = svgEl("g", { opacity: 0 }, cake);
            svgEl("circle", { r: 34, fill: "url(#fireGlow)" }, fl);
            svgEl("path", { d: "M0 0 C-9 -6 -7 -18 0 -28 C7 -18 9 -6 0 0 Z", fill: "#ffb020", stroke: "#000", "stroke-width": 2.5 }, fl);
            svgEl("path", { d: "M0 -3 C-4 -6 -3 -12 0 -17 C3 -12 4 -6 0 -3 Z", fill: "#fff3b0" }, fl);
            return { c, wick, drip, fl };
          });
          const smoke = svgEl("g", {}, inner);
          const puffs = Array.from({ length: 9 }, () => svgEl("circle", { r: 7, fill: "#9a9aa0", opacity: 0 }, smoke));
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, fglow, cake, candles, puffs, beams, figs, fx, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        const wickAt = (i, h = CH, dx = 0) => [CAND[i] + dx, CT - h];
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const lightK = (t, tp) => hold(t, tp - 0.7, tp + 0.35, 0.35);
        // candle i: hand goes to the wick (match tip just above it)
        const lightOn = (st, t, i, tp, hand = "a", dx = 0) => { const k = lightK(t, tp); reachTo(st, k, [wickAt(i, CH, dx)[0], CT - CH - 18], hand); st.torso += 10 * k; return k; };
        function topHim(t) {
          const st = sitPose(XH, 1);
          lightOn(st, t, 0, TP[0]);
          lightOn(st, t, 1, TP[2], "a", -10);
          const bk = hold(t, T_BLOW - 0.5, T_BLOW + 0.5, 0.3); st.torso += 22 * bk; st.head = lerp(st.head, 14, bk);
          st.head = lerp(st.head, 10, hold(t, 0.4, T_BLOW - 0.5, 0.4));
          st.head = lerp(st.head, -14, win(t, T_GLOW, T_GLOW + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          const lk = win(t, T_HEART - 0.6, T_HEART) * (1 - win(t, T_CTA, T_CTA + 0.5)); st.head = lerp(st.head, -4, lk);
          reachTo(st, lk, [JX - 60, TBY - 20], "b");
          return st;
        }
        function topHer(t) {
          const st = sitPose(XS, -1);
          lightOn(st, t, 2, TP[1]);
          lightOn(st, t, 1, TP[2], "a", 10);
          const bk = hold(t, T_BLOW - 0.5, T_BLOW + 0.5, 0.3); st.torso += 22 * bk; st.head = lerp(st.head, 14, bk);
          st.head = lerp(st.head, 10, hold(t, 0.4, T_BLOW - 0.5, 0.4));
          st.head = lerp(st.head, -14, win(t, T_GLOW, T_GLOW + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          const lk = win(t, T_HEART - 0.6, T_HEART) * (1 - win(t, T_CTA, T_CTA + 0.5)); st.head = lerp(st.head, -4, lk);
          reachTo(st, lk, [JX + 60, TBY - 20], "b");
          st.head = lerp(st.head, 6, win(t, T_CTA, T_CTA + 0.5));
          const tp = hold(t, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [TAGP[0] + 30, TAGP[1] + 4 + 4 * win(t, T_TAP - 0.08, T_TAP)]); st.torso += 16 * tp;
          return st;
        }
        const pushX = (t) => -54 * sm(t, T_ASK, T_ASK + 0.7);
        function botHer(t) {
          const st = sitPose(XS, -1);
          [2, 1, 0].forEach((i, k) => lightOn(st, t, i, BP[k]));
          st.head = lerp(st.head, 10, hold(t, 0.4, T_TAKE, 0.4));
          const pk = hold(t, T_ASK - 0.4, T_ASK + 1.0, 0.35); reachTo(st, pk, [JX + 90 + pushX(t), TBY - 12]); st.torso += 14 * pk;
          st.head = lerp(st.head, -2, hold(t, T_ASK + 0.6, T_SAD, 0.3));
          st.head = lerp(st.head, 26, win(t, T_SAD, T_SAD + 0.8));
          st.head = lerp(st.head, 0, hold(t, T_WALK, T_WALK + 1.4, 0.3));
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
        const mkMatch = (P2) => { const m = svgEl("g", { opacity: 0 }, P2.fx); svgEl("path", { d: "M0 0 L0 -30", stroke: "#e8d0a0", "stroke-width": 4, "stroke-linecap": "round" }, m); svgEl("circle", { cx: 0, cy: -31, r: 4, fill: "#c0392b" }, m); const f = svgEl("path", { d: "M0 -33 C-5 -36 -4 -43 0 -49 C4 -43 5 -36 0 -33 Z", fill: "#ffb020", stroke: "#000", "stroke-width": 1.5 }, m); return m; };
        const mT = [mkMatch(top), mkMatch(top)], mB = mkMatch(bot);
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        // FOLLOW cake pick: a pill on a stick with a tiny candle flame on top
        const tag = svgEl("g", { opacity: 0 }, top.cake);
        svgEl("path", { d: "M0 14 L0 74", stroke: "#e8e8e8", "stroke-width": 5, "stroke-linecap": "round" }, tag);
        svgEl("path", { d: "M0 14 L0 74", stroke: "#000", "stroke-width": 1.5, fill: "none" }, tag);
        const tR = svgEl("rect", { x: -56, y: -16, width: 112, height: 32, rx: 16, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3.5 }, tag);
        const tT = svgEl("text", { x: 0, y: 5.5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";
        const tagFl = svgEl("g", { opacity: 0 }, tag);
        svgEl("path", { d: "M0 -16 L0 -24", stroke: "#000", "stroke-width": 2.5 }, tagFl);
        svgEl("circle", { cx: 0, cy: -38, r: 26, fill: "url(#fireGlow)" }, tagFl);
        svgEl("path", { d: "M0 -24 C-7 -28 -5 -38 0 -46 C5 -38 7 -28 0 -24 Z", fill: "#ffb020", stroke: "#000", "stroke-width": 2 }, tagFl);

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH SHOW UP"; botL.textContent = "ONE SHOWS UP";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE LIGHTS ONE"], [TP[0] + 0.3, "SHE LIGHTS ONE"], [TP[1] + 0.4, "THE LAST ONE TOGETHER"], [T_BLOW - 0.4, "THEY MAKE A WISH", "#ff6a60"]];
        const BOTSEQ = [[0.05, "SHE LIGHTS ONE"], [BP[0] + 0.3, "AND ANOTHER"], [BP[1] + 0.4, "AND ANOTHER"], [T_ASK, "IT'S HIS BIRTHDAY", "#ff3b30"], [T_TAKE, "HE DOESN'T LOOK UP", "#ff3b30"], [T_WALK, "THE CANDLES BURN DOWN", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [JX + 20, CT - 50], CS = [540, 1120], ZK = 2.0;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        // candles: height h, flame on/off with flicker, smoke after
        function drawCandles(P2, t, h, on, outT) {
          P2.candles.forEach((cd, i) => {
            const hh = h[i];
            cd.c.setAttribute("y", r1(CT - hh)); cd.c.setAttribute("height", r1(Math.max(0, hh)));
            cd.wick.setAttribute("d", `M${CAND[i]} ${r1(CT - hh)} L${CAND[i]} ${r1(CT - hh - 7)}`);
            cd.drip.setAttribute("cx", CAND[i]); cd.drip.setAttribute("cy", r1(CT + 1)); cd.drip.setAttribute("opacity", hh < CH - 6 ? 1 : 0);
            cd.drip.setAttribute("rx", r1(8 + (CH - hh) * 0.25));
            const o = on[i];
            const fk = 1 + 0.08 * Math.sin(t * 23 + i * 2) + 0.05 * Math.sin(t * 37 + i);
            cd.fl.setAttribute("opacity", o.toFixed(3));
            cd.fl.setAttribute("transform", `translate(${CAND[i]} ${r1(CT - hh - 6)}) scale(${(o * fk).toFixed(3)} ${(o * fk * (1 + 0.06 * Math.sin(t * 29 + i))).toFixed(3)})`);
          });
          P2.puffs.forEach((p, j) => {
            const i = j % 3, d = Math.floor(j / 3) * 0.25, q = clamp((t - outT[i] - d) / 1.6, 0, 1);
            p.setAttribute("opacity", q > 0 && q < 1 ? (0.5 * (1 - q)).toFixed(3) : 0);
            p.setAttribute("cx", r1(CAND[i] + 12 * Math.sin(q * 6 + j))); p.setAttribute("cy", r1(CT - h[i] - 12 - 90 * q)); p.setAttribute("r", r1(5 + 10 * q));
          });
        }
        const matchAt = (m, st, k, lit) => { m.setAttribute("opacity", k > 0.35 ? 1 : 0); m.setAttribute("transform", `translate(${r1(st[0])} ${r1(st[1] + 14)}) rotate(${lit})`); };

        function render(t) {
          // ---- top
          const hp0 = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          const topLit = [TP[0], TP[2], TP[1]];
          const tOn = topLit.map((tl) => sm(t, tl - 0.05, tl + 0.15) * (1 - sm(t, T_BLOW - 0.05, T_BLOW + 0.1)));
          drawCandles(top, t, [CH, CH, CH], tOn, [T_BLOW, T_BLOW, T_BLOW]);
          matchAt(mT[0], hp0.hands[0], Math.max(lightK(t, TP[0]), lightK(t, TP[2])), 0);
          matchAt(mT[1], hp.hands[0], Math.max(lightK(t, TP[1]), lightK(t, TP[2])), 0);
          top.fglow.setAttribute("opacity", (0.6 * Math.max(...tOn) + 0.7 * sm(t, T_GLOW, T_GLOW + 0.8) * (1 - sm(t, T_LIT, T_LIT + 0.5)) + 0.5 * sm(t, T_LIT, T_LIT + 0.3)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(CT - 170 - 10 * hq)}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          // FOLLOW pick drops into the cake, its flame lights
          const tapped = t > T_TAP;
          const dq = sm(t, T_TAG, T_CLICK);
          const ty = lerp(TAGP[1] - 260, TAGP[1], dq * dq);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1 + 0.08 * Math.sin(Math.PI * clamp((t - T_CLICK) / 0.2, 0, 1));
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tag.setAttribute("transform", `translate(${TAGP[0]} ${r1(ty)}) rotate(${r1(10 * (1 - dq))}) scale(${pb.toFixed(3)})`);
          const lq = sm(t, T_LIT, T_LIT + 0.25), fk = 1 + 0.08 * Math.sin(t * 23);
          tagFl.setAttribute("opacity", lq.toFixed(3)); tagFl.setAttribute("transform", `translate(0 -24) scale(${(lq * fk).toFixed(3)}) translate(0 24)`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 12.5 : 15);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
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
          const px = pushX(t);
          bot.cake.setAttribute("transform", `translate(${r1(px)} 0)`);
          const melt = (i) => CH - (CH - 6) * sm(t, BP[[2, 1, 0][i]] + 0.5, T_OUT - [0.9, 0.5, 0][i]);
          const bh = [0, 1, 2].map(melt);
          const bOn = [0, 1, 2].map((i) => sm(t, BP[[2, 1, 0][i]] - 0.05, BP[[2, 1, 0][i]] + 0.15) * (1 - sm(t, T_OUT - [0.9, 0.5, 0][i] - 0.1, T_OUT - [0.9, 0.5, 0][i] + 0.2)));
          drawCandles(bot, t, bh, bOn, [0, 1, 2].map((i) => T_OUT - [0.9, 0.5, 0][i]));
          matchAt(mB, hr.hands[0], Math.max(...BP.map((b) => lightK(t, b))), 0);
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.fglow.setAttribute("opacity", (0.5 * Math.max(...bOn)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE LIT EVERY CANDLE.", L3 = "HE NEVER MADE A WISH.";
          E("head").innerHTML = `<div>LOVE IS A BIRTHDAY CAKE. #43</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #44 TOMORROW";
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
