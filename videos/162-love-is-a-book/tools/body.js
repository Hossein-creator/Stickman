        // ---------- "love is a book. #50" (new imbalance rules 2026-12-10, 13 s): kitchen table, an open book "OUR STORY" on a stand. BOTH WRITE: he writes his page, she writes hers, the book closes, glows, heart. ONE TEARS OUT PAGES: from second 0 he rips the left page out, crumples it and throws it behind him; she writes a new page and turns it; he rips that one too… until only the empty cover is left. FOLLOW (≤1.5 s): a red bookmark ribbon "+ FOLLOW" slides out of the closed book, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 250, XS = JX + 250;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const TW = [[0.4, 1.4, "him"], [1.5, 2.5, "her"]], T_CLOSE = 2.6, T_GLOW = 3.1, T_HEART = 3.5;
        const CYC = [0.0, 2.2, 4.4], T_SAD = 6.3;
        const T_H2 = 0.05, T_H3 = 0.8;
        const T_TAG = 9.0, T_TAP = 10.2;
        const BK = [JX, TBY - 14], PH = 130, PW2 = 100;
        const rot = (p, a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
        const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("rect", { x: 900, y: 200, width: 200, height: 160, fill: warm ? "#1e2a48" : "#141a28", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: "M1000 200 L1000 360 M900 280 L1100 280", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${JX} ${PY0} L${JX} 180`, stroke: "#1a1a1a", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${JX - 46} 220 L${JX + 46} 220 L${JX + 24} 180 L${JX - 24} 180 Z`, fill: warm ? "#f6dca0" : "#4a4640", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const glow = svgEl("circle", { cx: JX, cy: 380, r: 420, fill: "url(#lampG)", opacity: warm ? 0.6 : 0.12 }, inner);
          for (const [x, f] of [[XH, 1], [XS, -1]]) {
            svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, inner);
            svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner);
            svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, inner);
          }
          svgEl("rect", { x: JX - 210, y: TBY, width: 420, height: 18, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          for (const lx of [JX - 180, JX + 180]) svgEl("rect", { x: lx - 8, y: TBY + 18, width: 16, height: G - TBY - 18, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, inner);
          const fglow = svgEl("circle", { cx: JX, cy: TBY - 100, r: 220, fill: "url(#lampG)", opacity: 0 }, inner);
          const beams = svgEl("g", {}, inner);
          const blk = svgEl("g", {}, inner); const pit = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, fglow, beams, figs, fx, dark, blk, pit, id, warm };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);
        const PAPER = (P) => (P.warm ? "#f4ead2" : "#8f8a80"), INK = (P) => (P.warm ? "#3a4a8a" : "#3a3a3a");
        const pageD = (s) => `M0 0 L${s * PW2} -6 L${s * PW2} ${-PH - 6} L0 ${-PH} Z`;
        function makePage(P, parent) {
          const g = svgEl("g", {}, parent);
          svgEl("path", { d: pageD(1), fill: PAPER(P), stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, g);
          const lines = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: `M14 ${-PH + 14 + 18 * i} q10 -5 20 0 t20 0 t20 0 t${i === 5 ? 6 : 16} 0`, fill: "none", stroke: INK(P), "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, g));
          return { g, lines };
        }
        function makeBook(P) {
          const g = svgEl("g", { transform: `translate(${BK[0]} ${BK[1]})` }, P.blk);
          svgEl("path", { d: "M-70 14 L-40 -40 L40 -40 L70 14 Z", fill: "#3a2a1e", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, g);
          const cover = svgEl("path", { d: `M-${PW2 + 8} 6 L0 10 L${PW2 + 8} 6 L${PW2 + 8} ${-PH - 4} L0 ${-PH + 2} L-${PW2 + 8} ${-PH - 4} Z`, fill: P.warm ? "#8a2a2a" : "#4a3a36", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, g);
          const stackL = svgEl("path", { fill: PAPER(P), stroke: "#000", "stroke-width": 3 }, g);
          const stackR = svgEl("path", { fill: PAPER(P), stroke: "#000", "stroke-width": 3 }, g);
          const left = makePage(P, g), right = makePage(P, g), flip = makePage(P, g);
          const closed = svgEl("g", { opacity: 0 }, g);
          svgEl("path", { d: `M-${PW2 / 2 + 14} 8 L${PW2 / 2 + 14} 8 L${PW2 / 2 + 14} ${-PH - 6} L-${PW2 / 2 + 14} ${-PH - 6} Z`, fill: P.warm ? "#a83232" : "#4a3a36", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, closed);
          const ct = svgEl("text", { x: 0, y: -PH + 34, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#f6dca0", "text-anchor": "middle" }, closed); ct.textContent = "OUR";
          const ct2 = svgEl("text", { x: 0, y: -PH + 54, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#f6dca0", "text-anchor": "middle" }, closed); ct2.textContent = "STORY";
          svgEl("path", { d: "M0 -36 C-13 -44 -9 -55 0 -49 C9 -55 13 -44 0 -36 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2 }, closed);
          return { g, cover, stackL, stackR, left, right, flip, closed };
        }
        const TB = makeBook(top), BB = makeBook(bot);
        const setStack = (B, nl, nr) => { const hl = 3 * nl, hr = 3 * nr; B.stackL.setAttribute("d", `M0 2 L${-PW2 - 4} -4 L${-PW2 - 4} ${-4 + hl * 0} L0 ${2 + hl}Z`); B.stackL.setAttribute("opacity", nl > 0 ? 1 : 0); B.stackR.setAttribute("d", `M0 2 L${PW2 + 4} -4 L${PW2 + 4} ${-4 + hl * 0} L0 ${2 + hr}Z`); B.stackR.setAttribute("opacity", nr > 0 ? 1 : 0); };
        const showLines = (pg, q) => pg.lines.forEach((l, i) => l.setAttribute("opacity", q * 6 > i + 0.3 ? 1 : 0));
        const balls = Array.from({ length: 3 }, () => svgEl("path", { d: "M-16 -4 L-9 -15 L4 -17 L15 -8 L14 6 L4 15 L-10 13 L-17 4 Z M-8 -6 L6 2 M-4 8 L8 -8", fill: "#8f8a80", stroke: "#000", "stroke-width": 3, "stroke-linejoin": "round", opacity: 0 }, bot.fx));
        const torn = svgEl("g", { opacity: 0 }, bot.fx); const tornP = makePage(bot, torn);
        const PILE = (i) => [XH - 120 + 52 * i, G - 28];
        // bottom cycle helpers
        const tearHand = (t, c) => { const a = c, h = [BK[0] - 60, BK[1] - 70]; const up = sm(t, a + 0.35, a + 0.6); return [lerp(h[0], XH + 70, up), lerp(h[1], SEAT - 120, up)]; };
        function throwPos(t, c, i) { const q = clamp((t - c - 0.75) / 0.45, 0, 1); const a = [XH + 70, SEAT - 120], b = PILE(i); return [lerp(a[0], b[0], q), lerp(a[1], b[1], q) - 140 * Math.sin(Math.PI * q)]; }
        const writeQ = (t, c) => clamp((t - c - 1.0) / 0.8, 0, 1);
        const flipQ = (t, c) => sm(t, c + 1.85, c + 2.15);
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const jig = (t) => [6 * Math.sin(t * 17), 4 * Math.sin(t * 23)];
        const TAGP = [BK[0] + 30, BK[1] - PH - 40];
        function topFig(t, who) {
          const f = who === "him" ? 1 : -1, x = f > 0 ? XH : XS;
          const st = sitPose(x, f);
          for (const [s, e, w] of TW) if (w === who) { const k = hold(t, s - 0.2, e, 0.3); const q = clamp((t - s) / (e - s), 0, 1), j = jig(t); reachTo(st, k, [BK[0] - 50 * f + j[0], BK[1] - PH + 20 + 100 * q + j[1]]); st.torso += 12 * k; }
          const cl = hold(t, T_CLOSE - 0.3, T_CLOSE + 0.6, 0.25); if (who === "her") reachTo(st, cl, [BK[0] + 60, BK[1] - 70]);
          st.head = lerp(st.head, -14, win(t, T_GLOW, T_GLOW + 0.5));
          const lk = win(t, T_HEART - 0.4, T_HEART) * (who === "her" ? 1 - win(t, T_TAP - 0.7, T_TAP - 0.45) : 1); reachTo(st, lk, [BK[0] - 80 * f, TBY - 22], "b");
          if (who === "her") { st.head = lerp(st.head, -4, win(t, T_TAG, T_TAG + 0.3)); const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); reachTo(st, tp, [TAGP[0] + 30, TAGP[1] - 30]); st.torso += 16 * tp; }
          return st;
        }
        function botHim(t) {
          const st = sitPose(XH, 1);
          for (const c of CYC) {
            const k = hold(t, c - 0.3, c + 0.95, 0.3);
            const thr = win(t, c + 0.65, c + 0.8);
            reachTo(st, k, add2(tearHand(t, c), [-60 * thr, -30 * thr])); st.torso += 10 * k * (1 - thr);
          }
          st.head = lerp(st.head, 20, win(t, T_SAD, T_SAD + 0.6) * 0.3);
          return st;
        }
        function botHer(t) {
          const st = sitPose(XS, -1);
          for (const c of CYC.slice(0, 2)) {
            const k = hold(t, c + 0.8, c + 2.15, 0.25), q = writeQ(t, c), j = jig(t);
            const fp = flipQ(t, c);
            reachTo(st, k, [BK[0] + 50 + j[0] * (1 - fp) - 110 * fp, BK[1] - PH + 25 + 95 * q + j[1] * (1 - fp)]); st.torso += 12 * k;
          }
          const sad = win(t, T_SAD, T_SAD + 0.8); st.head = lerp(st.head, 30, sad); st.torso += 8 * sad;
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const tagClip = svgEl("clipPath", { id: "ribclip" }, SVG.querySelector("defs"));
        svgEl("rect", { x: BK[0] - 200, y: 0, width: 400, height: BK[1] - PH - 4 }, tagClip);
        const tagW = svgEl("g", { "clip-path": "url(#ribclip)" }, top.fx);
        const tag = svgEl("g", {}, tagW);
        svgEl("path", { d: "M-14 0 L-14 60 L14 60 L14 0 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3 }, tag);
        const tR = svgEl("rect", { x: -64, y: -40, width: 128, height: 40, rx: 8, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4 }, tag);
        const tT = svgEl("text", { x: 0, y: -13, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 18, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH WRITE IT"; botL.textContent = "ONE TEARS IT UP";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "HE WRITES A PAGE"], [1.5, "SHE WRITES A PAGE"], [T_GLOW, "THEIR STORY", "#ff6a60"]];
        const BOTSEQ = [[0, "HE TEARS IT OUT", "#ff3b30"], [1.0, "SHE WRITES AGAIN"], [2.2, "HE TEARS IT OUT", "#ff3b30"], [3.2, "SHE WRITES AGAIN"], [4.4, "AND AGAIN", "#ff3b30"], [5.6, "NO PAGES LEFT", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);
        const placePage = (pg, sx, op = 1) => { pg.g.setAttribute("transform", `scale(${sx.toFixed(3)} 1)`); pg.g.setAttribute("opacity", op); };

        function render(t) {
          drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          // top book: open, both write, then closes
          const cq = sm(t, T_CLOSE, T_CLOSE + 0.5);
          setStack(TB, 4, 4);
          placePage(TB.left, -1); showLines(TB.left, clamp((t - TW[0][0]) / 1.0, 0, 1));
          placePage(TB.right, 1 - 2 * cq * 0); showLines(TB.right, clamp((t - TW[1][0]) / 1.0, 0, 1));
          placePage(TB.flip, 1, 0);
          const open = cq < 0.5;
          [TB.left.g, TB.right.g, TB.stackL, TB.stackR, TB.cover].forEach((e) => e.setAttribute("opacity", open ? 1 : 0));
          if (open) { TB.left.g.setAttribute("transform", `scale(${(-1 + 2 * cq).toFixed(3)} 1)`); TB.right.g.setAttribute("transform", `scale(${(1 - 2 * cq).toFixed(3)} 1)`); }
          TB.closed.setAttribute("opacity", open ? 0 : 1);
          TB.closed.setAttribute("transform", `scale(${open ? 0 : (2 * cq - 1).toFixed(3)} 1)`);
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - win(t, T_TAG - 0.3, T_TAG))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(TBY - 250 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          const tapped = t > T_TAP, rq = sm(t, T_TAG, T_TAG + 0.5);
          tag.setAttribute("transform", `translate(${TAGP[0]} ${r1(BK[1] - PH + 70 - 110 * rq)})`);
          tagW.setAttribute("opacity", t > T_TAG ? 1 : 0);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tR.setAttribute("transform", `scale(${pb.toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 14 : 18);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * 140 * Math.sqrt(q))} ${r1(TAGP[1] - 30 + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const nTorn = CYC.filter((c) => t > c + 0.35).length;
          setStack(BB, Math.max(0, 3 - nTorn), Math.max(0, 3 - nTorn));
          // left page present until torn, comes back via flip
          const cur = [...CYC].reverse().find((c) => t >= c) ?? 0;
          const ci = CYC.indexOf(cur);
          const tornNow = t > cur + 0.35;
          const fq = ci < 2 ? flipQ(t, cur) : 0, wq = ci < 2 ? writeQ(t, cur) : 0;
          placePage(BB.left, -1, !tornNow ? 1 : 0); showLines(BB.left, 1);
          placePage(BB.right, 1, ci < 2 || !tornNow ? 1 : 0); showLines(BB.right, ci < 2 ? (tornNow ? wq : 1) : 0);
          if (ci === 2 && tornNow) placePage(BB.right, 1, 0);
          placePage(BB.flip, 1 - 2 * fq, fq > 0 && fq < 1 ? 1 : 0); showLines(BB.flip, 1);
          if (fq >= 1) { placePage(BB.left, -1, 1); showLines(BB.left, 1); placePage(BB.right, 1, 1); showLines(BB.right, 0); }
          // torn page follows his hand, then crumples into a ball and flies to the pile
          const th = tearHand(t, cur);
          const tq = clamp((t - cur - 0.35) / 0.3, 0, 1);
          torn.setAttribute("opacity", tornNow && t < cur + 0.65 ? 1 : 0);
          torn.setAttribute("transform", `translate(${r1(th[0] + 30)} ${r1(th[1] + 60)}) rotate(${r1(-30 * tq)}) scale(${(-1 + 0.6 * tq).toFixed(3)} ${(1 - 0.6 * tq).toFixed(3)})`);
          showLines(tornP, 1);
          balls.forEach((b, i) => { const c = CYC[i]; const on = t > c + 0.62; if (!on) { b.setAttribute("opacity", 0); return; } const p = t < c + 0.75 ? tearHand(t, c) : throwPos(t, c, i); b.setAttribute("opacity", 1); b.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1((t - c) * 300)}) scale(1.8)`); });
          BB.g.setAttribute("transform", `translate(${BK[0]} ${BK[1]})`);
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_SAD + 1.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE KEPT WRITING IT.", L3 = "HE KEPT TEARING OUT PAGES.";
          E("head").innerHTML = `<div>LOVE IS A BOOK. #50</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "#51 TOMORROW";
          tom.textContent = TT.slice(0, Math.max(0, Math.floor((t - T_TAP - 0.4) * 28)));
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
