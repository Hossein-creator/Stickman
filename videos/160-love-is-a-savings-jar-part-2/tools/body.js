        // ---------- "love is a savings jar. part 2" (sequel of hit 124, new rules 2026-12-10, 13 s): kitchen table, jar "HER RING". BOTH SAVE: he drops coins, she drops coins, it is full, a ring rises out of it. ONE SPENDS IT: from second 0 she takes the coins out into her handbag; he saves again, she takes again… he lifts the jar, turns it over: nothing. FOLLOW (≤1.5 s): a price tag "+ FOLLOW" swings from the jar lid, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 250, XS = JX + 250;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const TDROP = [[0.5, 1.3, "him"], [1.6, 2.4, "her"]], T_GLOW = 2.9, T_HEART = 3.3;
        const BDROP = [[1.3, 2.1], [3.5, 4.3]], TAKE = [[0.05, 1.15], [2.3, 3.4], [4.5, 5.6]], T_LIFT = 6.0, T_SAD = 7.2;
        const T_H2 = 0.05, T_H3 = 0.8;
        const T_TAG = 9.0, T_TAP = 10.2;
        const GC = [JX, TBY], PURSE = [XS - 125, TBY], MOUTH = [JX, TBY - 150];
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
        const GOLD = (P) => (P.warm ? "#f2c14e" : "#9c8a5a");
        function makeJar(P) {
          const g = svgEl("g", {}, P.blk);
          const inner = svgEl("g", {}, g);
          svgEl("path", { d: "M-50 -128 C-62 -120 -62 -100 -58 -90 L-58 -10 C-58 0 -50 0 -40 0 L40 0 C50 0 58 0 58 -10 L58 -90 C62 -100 62 -120 50 -128 Z", fill: "rgba(200,220,255,0.10)" }, inner);
          const coins = svgEl("g", {}, inner);
          const cs = Array.from({ length: 10 }, (_, i) => svgEl("ellipse", { cx: (i % 2 ? 6 : -6), cy: -9 - 11 * i, rx: 40, ry: 9, fill: GOLD(P), stroke: "#000", "stroke-width": 3, opacity: 0 }, coins));
          svgEl("path", { d: "M-50 -128 C-62 -120 -62 -100 -58 -90 L-58 -10 C-58 0 -50 0 -40 0 L40 0 C50 0 58 0 58 -10 L58 -90 C62 -100 62 -120 50 -128 Z", fill: "none", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          svgEl("path", { d: "M-46 -118 L-46 -20", stroke: "#cfe0ff", "stroke-width": 3, opacity: 0.5 }, inner);
          svgEl("rect", { x: -48, y: -146, width: 96, height: 20, rx: 5, fill: P.warm ? "#b0743a" : "#5e4a36", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("rect", { x: -16, y: -141, width: 32, height: 6, rx: 2, fill: "#000" }, inner);
          svgEl("rect", { x: -44, y: -70, width: 88, height: 30, rx: 3, fill: P.warm ? "#f4ead2" : "#8f8a80", stroke: "#000", "stroke-width": 3 }, inner);
          const tx = svgEl("text", { x: 0, y: -49, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: P.warm ? "#c0392b" : "#3a3a3a", "text-anchor": "middle" }, inner); tx.textContent = "HER RING";
          return { g, cs };
        }
        function makePurse(P) {
          const g = svgEl("g", {}, P.blk);
          const inner = svgEl("g", {}, g);
          svgEl("path", { d: "M-30 -62 C-30 -100 30 -100 30 -62", fill: "none", stroke: "#000", "stroke-width": 8 }, inner);
          svgEl("path", { d: "M-30 -62 C-30 -100 30 -100 30 -62", fill: "none", stroke: "#6e2230", "stroke-width": 4 }, inner);
          svgEl("path", { d: "M-55 -64 L55 -64 L64 0 L-64 0 Z", fill: "#7a2636", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          svgEl("path", { d: "M-55 -46 L55 -46", stroke: "#000", "stroke-width": 3, opacity: 0.6 }, inner);
          svgEl("circle", { cx: 0, cy: -46, r: 6, fill: "#c9a24a", stroke: "#000", "stroke-width": 2 }, inner);
          return { g, inner };
        }
        const TJ = makeJar(top), BJ = makeJar(bot), BPU = makePurse(bot);
        const ring = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("circle", { cx: 0, cy: 0, r: 26, fill: "none", stroke: "#000", "stroke-width": 14 }, ring);
        svgEl("circle", { cx: 0, cy: 0, r: 26, fill: "none", stroke: "#f2c14e", "stroke-width": 8 }, ring);
        svgEl("path", { d: "M-14 -30 L0 -48 L14 -30 L0 -20 Z", fill: "#e9f6ff", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, ring);
        const sparks = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: `M${r1(36 * Math.cos(i * 1.05))} ${r1(36 * Math.sin(i * 1.05))} L${r1(54 * Math.cos(i * 1.05))} ${r1(54 * Math.sin(i * 1.05))}`, stroke: "#fff3b0", "stroke-width": 4, "stroke-linecap": "round" }, ring));
        // coin events: adds fall from the hand into the jar, takes leave with her hand
        const COINF = (P, n) => Array.from({ length: n }, () => svgEl("ellipse", { rx: 16, ry: 16, fill: GOLD(P), stroke: "#000", "stroke-width": 3, opacity: 0 }, P.fx));
        const tFall = COINF(top, 6), bFall = COINF(bot, 6), bHand = COINF(bot, 3);
        const dropPt = (f) => [JX - 26 * f, TBY - 200];
        const addsT = []; TDROP.forEach(([s, e, w]) => { const f = w === "him" ? 1 : -1; for (let j = 0; j < 3; j++) addsT.push([s + 0.35 + 0.14 * j, dropPt(f)]); });
        const addsB = []; BDROP.forEach(([s, e]) => { for (let j = 0; j < 3; j++) addsB.push([s + 0.35 + 0.14 * j, dropPt(1)]); });
        const FALL = 0.28;
        const countT = (t) => 3 + addsT.filter(([a]) => t > a + FALL).length;
        const countB = (t) => 3 + addsB.filter(([a]) => t > a + FALL).length - 3 * TAKE.filter(([a]) => t > a + 0.4).length;
        const stackTop = (n) => [JX, TBY - 14 - 11 * n];
        function drawFalls(t, list, els, cnt) {
          els.forEach((e, i) => {
            const ev = list.filter(([a]) => t > a && t < a + FALL)[i];
            if (!ev) { e.setAttribute("opacity", 0); return; }
            const q = (t - ev[0]) / FALL, to = stackTop(cnt(t));
            e.setAttribute("opacity", 1);
            e.setAttribute("cx", r1(lerp(ev[1][0], to[0], q))); e.setAttribute("cy", r1(lerp(ev[1][1], to[1], q * q)));
            e.setAttribute("ry", r1(16 - 7 * q));
          });
        }
        function takeTarget(t) {
          for (const [a, b] of TAKE) if (t > a - 0.35 && t < b + 0.1) {
            const dip = 40 * win(t, a + 0.15, a + 0.35) * (1 - win(t, a + 0.4, a + 0.55));
            const c = sm(t, a + 0.5, a + 0.95);
            return [lerp(MOUTH[0] + 14, PURSE[0], c), lerp(MOUTH[1] + dip, PURSE[1] - 95, c) - 50 * Math.sin(Math.PI * c)];
          }
          return [MOUTH[0] + 14, MOUTH[1]];
        }
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const ANCH = [JX + 40, TBY - 146];
        function tagPos(t) {
          const dq = sm(t, T_TAG, T_TAG + 0.35);
          const sw = 28 * Math.exp(-2.2 * Math.max(0, t - T_TAG - 0.3)) * Math.cos(7 * (t - T_TAG)) * dq;
          const L = lerp(10, 100, dq);
          return { p: add2(ANCH, rot([0, L], -sw - 20)), sw };
        }
        function topFig(t, who) {
          const f = who === "him" ? 1 : -1, x = f > 0 ? XH : XS;
          const st = sitPose(x, f);
          for (const [s, e, w] of TDROP) if (w === who) { const k = hold(t, s - 0.2, e, 0.35); reachTo(st, k, dropPt(f)); st.torso += 12 * k; }
          st.head = lerp(st.head, -16, win(t, T_GLOW, T_GLOW + 0.5));
          const lk = win(t, T_HEART - 0.3, T_HEART + 0.2) * (who === "her" ? 1 - win(t, T_TAP - 0.7, T_TAP - 0.45) : 1); reachTo(st, lk, [JX - 74 * f, TBY - 22], "b");
          if (who === "her") { st.head = lerp(st.head, 6, win(t, T_TAG, T_TAG + 0.3)); const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); const tg = tagPos(T_TAP).p; reachTo(st, tp, [tg[0] + 78, tg[1] + 4]); st.torso += 16 * tp; }
          return st;
        }
        const liftQ = (t) => hold(t, T_LIFT, 30, 0.45);
        function jarB(t) {
          const k = liftQ(t), tilt = win(t, T_LIFT + 0.45, T_LIFT + 0.9);
          const shake = 8 * Math.sin((t - T_LIFT) * 26) * win(t, T_LIFT + 0.9, T_LIFT + 1.1) * (1 - win(t, T_LIFT + 1.8, T_LIFT + 2.0));
          return { o: [lerp(GC[0], XH + 165, k), lerp(GC[1], TBY - 110, k) - 50 * tilt], a: -160 * tilt + shake };
        }
        function botHim(t) {
          const st = sitPose(XH, 1);
          for (const [s, e] of BDROP) { const k = hold(t, s - 0.2, e, 0.35); reachTo(st, k, dropPt(1)); st.torso += 12 * k; }
          const jb = jarB(t), lk = liftQ(t);
          if (lk > 0) { reachTo(st, lk, add2(jb.o, rot([-56, -60], jb.a))); reachTo(st, lk, add2(jb.o, rot([56, -60], jb.a)), "b"); st.torso += 8 * lk; }
          st.head = lerp(st.head, -12, lk);
          const sad = win(t, T_SAD, T_SAD + 0.8); st.head = lerp(st.head, 30, sad); st.torso += 8 * sad;
          return st;
        }
        function botHer(t) {
          const st = sitPose(XS, -1);
          let k = 0; for (const [a, b] of TAKE) k = Math.max(k, hold(t, a - 0.35, b, 0.35));
          reachTo(st, k, takeTarget(t)); st.torso += 12 * k;
          const pat = hold(t, 6.3, 9.5, 0.5); reachTo(st, pat, [PURSE[0] + 30, PURSE[1] - 70], "b"); st.head = lerp(st.head, 10, pat);
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const str = svgEl("path", { stroke: "#e8e0d0", "stroke-width": 3, fill: "none", opacity: 0 }, top.fx);
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        const tR = svgEl("path", { d: "M58 -18 L-46 -18 L-62 0 L-46 18 L58 18 Z", fill: "#fff", stroke: "#ff3b30", "stroke-width": 3.5, "stroke-linejoin": "round" }, tag);
        svgEl("circle", { cx: -48, cy: 0, r: 4, fill: "#2a2a2a" }, tag);
        const tT = svgEl("text", { x: 6, y: 5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH SAVE"; botL.textContent = "ONE SPENDS IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "HE SAVES"], [1.5, "SHE SAVES"], [T_GLOW, "IT'S A RING", "#ff6a60"]];
        const BOTSEQ = [[0, "SHE TAKES IT", "#ff3b30"], [1.2, "HE SAVES AGAIN"], [2.2, "SHE TAKES IT", "#ff3b30"], [3.4, "HE SAVES AGAIN"], [4.4, "AND AGAIN", "#ff3b30"], [T_LIFT + 0.9, "NOTHING LEFT FOR HER RING", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);
        const showCoins = (J, n) => J.cs.forEach((c, i) => c.setAttribute("opacity", i < n ? 1 : 0));

        function render(t) {
          drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          TJ.g.setAttribute("transform", `translate(${GC[0]} ${GC[1]})`);
          showCoins(TJ, countT(t)); drawFalls(t, addsT, tFall, countT);
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.7);
          ring.setAttribute("opacity", hq.toFixed(3));
          ring.setAttribute("transform", `translate(${JX} ${r1(lerp(TBY - 150, TBY - 250, hq) - 6 * Math.sin(t * 3))}) scale(${(0.6 + 0.8 * backOut(hq)).toFixed(3)})`);
          sparks.forEach((s, i) => s.setAttribute("opacity", (hq * (0.5 + 0.5 * Math.sin(t * 6 + i))).toFixed(3)));
          const tapped = t > T_TAP, tp = tagPos(t);
          str.setAttribute("opacity", t > T_TAG ? 1 : 0);
          str.setAttribute("d", `M${ANCH[0]} ${ANCH[1]} L${r1(tp.p[0])} ${r1(tp.p[1])}`);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tag.setAttribute("transform", `translate(${r1(tp.p[0])} ${r1(tp.p[1])}) rotate(${r1(-tp.sw * 0.5)}) scale(${(1.3 * pb).toFixed(3)}) translate(48 0)`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 12 : 15);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(tp.p[0] + 70 + Math.cos(a) * 140 * Math.sqrt(q))} ${r1(tp.p[1] - 20 + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const jb = jarB(t);
          BJ.g.setAttribute("transform", `translate(${r1(jb.o[0])} ${r1(jb.o[1])}) rotate(${r1(jb.a)})`);
          showCoins(BJ, Math.max(0, countB(t))); drawFalls(t, addsB, bFall, (tt) => Math.max(0, countB(tt)));
          const carry = TAKE.find(([a]) => t > a + 0.4 && t < a + 0.97);
          const hp2 = takeTarget(t);
          bHand.forEach((c, i) => { c.setAttribute("opacity", carry ? 1 : 0); c.setAttribute("cx", r1(hp2[0] - 10 + 12 * i)); c.setAttribute("cy", r1(hp2[1] + 6 - 5 * i)); c.setAttribute("ry", 9); });
          const nIn = TAKE.filter(([a]) => t > a + 0.97).length;
          const bump = TAKE.reduce((m, [a]) => Math.max(m, Math.sin(Math.PI * clamp((t - a - 0.97) / 0.25, 0, 1))), 0);
          BPU.g.setAttribute("transform", `translate(${PURSE[0]} ${PURSE[1]})`);
          BPU.inner.setAttribute("transform", `scale(${(1 + 0.07 * nIn + 0.06 * bump).toFixed(3)} ${(1 + 0.05 * nIn + 0.08 * bump).toFixed(3)})`);
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_SAD + 1.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE SAVED FOR HER RING.", L3 = "SHE KEPT SPENDING IT.";
          E("head").innerHTML = `<div>LOVE IS A SAVINGS JAR. PART 2</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "#49 TOMORROW";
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
