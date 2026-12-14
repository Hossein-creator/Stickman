        // ---------- "love is a battery. #52" (new imbalance rules 2026-12-10, 13 s): kitchen table, a big battery "US" between two hand-crank chargers. BOTH CHARGE IT: both crank, the bars fill, it glows, heart. ONE DRAINS IT: from second 0 his phone is plugged into it and drains it while she cranks; she cranks harder, he drains again… until it is empty and blinks red, his phone shows 100 %, she slumps. FOLLOW (≤1.5 s): the power button on the battery lights up "+ FOLLOW", she presses it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 250, XS = JX + 250;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const TC = [0.3, 2.6], T_GLOW = 2.8, T_HEART = 3.2;
        const CH = [[1.0, 2.0], [3.0, 3.8], [4.8, 5.2]], DR = [[0.05, 1.0], [2.0, 3.0], [3.8, 4.8], [5.2, 6.0]], T_SAD = 6.4;
        const T_H2 = 0.05, T_H3 = 0.8;
        const T_TAG = 9.0, T_TAP = 10.2;
        const BX = JX, BW = 104, BH = 170, BT = TBY - BH, CRH = [JX - 140, TBY], CRS = [JX + 140, TBY];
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
        function makeBattery(P) {
          const g = svgEl("g", { transform: `translate(${BX} ${TBY})` }, P.blk);
          svgEl("rect", { x: -22, y: -BH - 16, width: 44, height: 18, rx: 4, fill: "#3a3a40", stroke: "#000", "stroke-width": 5 }, g);
          svgEl("rect", { x: -BW / 2, y: -BH, width: BW, height: BH, rx: 12, fill: "#1e2026", stroke: "#000", "stroke-width": 6 }, g);
          const bars = Array.from({ length: 5 }, (_, i) => svgEl("rect", { x: -BW / 2 + 12, y: -16 - 28 * (i + 1) + 4, width: BW - 24, height: 22, rx: 4, fill: P.warm ? "#4fd16a" : "#5a8a62", stroke: "#000", "stroke-width": 3, opacity: 0 }, g));
          const tx = svgEl("text", { x: 0, y: -BH + 4 - 0, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 18, fill: "#fff", "text-anchor": "middle", opacity: 0.9 }, g); tx.setAttribute("y", -BH - 26); tx.textContent = "US";
          const btn = svgEl("circle", { cx: 0, cy: -10, r: 0, fill: "#2a2a2e" }, g);
          return { g, bars };
        }
        function makeCrank(P, c) {
          const g = svgEl("g", { transform: `translate(${c[0]} ${c[1]})` }, P.blk);
          svgEl("rect", { x: -32, y: -44, width: 64, height: 44, rx: 6, fill: P.warm ? "#c9a24a" : "#6e6450", stroke: "#000", "stroke-width": 5 }, g);
          svgEl("path", { d: "M-6 -36 L4 -22 L-2 -22 L6 -8", fill: "none", stroke: "#000", "stroke-width": 3 }, g);
          svgEl("circle", { cx: 0, cy: -60, r: 7, fill: "#3a3a40", stroke: "#000", "stroke-width": 3 }, g);
          const arm = svgEl("path", { stroke: "#000", "stroke-width": 7, "stroke-linecap": "round" }, g);
          const knob = svgEl("circle", { r: 8, fill: "#d8d8d8", stroke: "#000", "stroke-width": 3 }, g);
          return { g, arm, knob, c };
        }
        const TB = makeBattery(top), BB = makeBattery(bot);
        const TKH = makeCrank(top, CRH), TKS = makeCrank(top, CRS), BKS = makeCrank(bot, CRS);
        const crankAng = (t, w, on) => on ? t * w : 0;
        const crankPt = (K, ang) => [K.c[0] + 26 * Math.cos(ang), K.c[1] - 60 + 26 * Math.sin(ang)];
        const setCrank = (K, ang) => { const p = [26 * Math.cos(ang), -60 + 26 * Math.sin(ang)]; K.arm.setAttribute("d", `M0 -60 L${r1(p[0])} ${r1(p[1])}`); K.knob.setAttribute("cx", r1(p[0])); K.knob.setAttribute("cy", r1(p[1])); };
        const cable = (P, col) => svgEl("path", { fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, P.fx);
        const cTH = cable(top, "#111"), cTS = cable(top, "#111"), cBS = cable(bot, "#111"), cBH = cable(bot, "#111");
        const bolt = (P) => svgEl("path", { d: "M-6 -10 L3 -2 L-3 0 L6 10", fill: "none", stroke: "#ffe14a", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, P.fx);
        const boltsT = Array.from({ length: 6 }, () => bolt(top)), boltsB = Array.from({ length: 6 }, () => bolt(bot));
        const phone = svgEl("g", {}, bot.fx);
        svgEl("rect", { x: -16, y: -28, width: 32, height: 56, rx: 6, fill: "#1a1a1e", stroke: "#000", "stroke-width": 4 }, phone);
        const pScr = svgEl("rect", { x: -11, y: -22, width: 22, height: 44, rx: 3, fill: "#bfe0ff" }, phone);
        const pTx = svgEl("text", { x: 0, y: 4, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 9, fill: "#1a3a1a", "text-anchor": "middle" }, phone);
        const pGlow = svgEl("circle", { r: 60, fill: "url(#phoneGlow)", opacity: 0.6 }, bot.fx);
        const q01 = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
        const levelT = (t) => 1 + 4 * q01(t, TC[0] + 0.2, TC[1]);
        const levelB = (t) => clamp(3 + 0.9 * CH.reduce((s, [a, b]) => s + (Math.min(t, b) - a) * (t > a ? 1 : 0), 0) - 1.35 * DR.reduce((s, [a, b]) => s + (Math.min(t, b) - a) * (t > a ? 1 : 0), 0), 0, 5);
        const drained = (t) => DR.reduce((s, [a, b]) => s + (Math.min(t, b) - a) * (t > a ? 1 : 0), 0);
        const charging = (t) => CH.some(([a, b]) => t > a && t < b);
        const draining = (t) => DR.some(([a, b]) => t > a && t < b);
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const TAGP = [BX, TBY - 60];
        function topFig(t, who) {
          const f = who === "him" ? 1 : -1, x = f > 0 ? XH : XS, K = f > 0 ? TKH : TKS;
          const st = sitPose(x, f);
          const on = t > TC[0] && t < TC[1], k = hold(t, TC[0] - 0.3, TC[1] + 0.2, 0.3);
          reachTo(st, k, crankPt(K, crankAng(t, 9 * f, on))); st.torso += 10 * k;
          st.head = lerp(st.head, -14, win(t, T_GLOW, T_GLOW + 0.5));
          if (who === "her") { const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); reachTo(st, tp, [TAGP[0] + 30, TAGP[1] + 4]); st.torso += 18 * tp; }
          return st;
        }
        const PH = [XH + 95, TBY - 115];
        function botHim(t) {
          const st = sitPose(XH, 1);
          reachTo(st, 1, PH); reachTo(st, 1, [PH[0] - 6, PH[1] + 22], "b");
          st.head = lerp(st.head, 22, 1);
          return st;
        }
        function botHer(t) {
          const st = sitPose(XS, -1);
          const on = t < 5.95, k = 1 - win(t, 5.9, 6.3);
          const w = 9 + 5 * (charging(t) ? 1 : 0);
          reachTo(st, k, crankPt(BKS, crankAng(t, -w, on))); st.torso += 12 * k;
          for (const [a, b] of DR) st.head = lerp(st.head, -10, hold(t, a + 0.2, b, 0.2) * 0.6);
          const sad = win(t, T_SAD, T_SAD + 0.8); st.head = lerp(st.head, 32, sad); st.torso += 10 * sad;
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        const tR = svgEl("rect", { x: -64, y: -20, width: 128, height: 40, rx: 20, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4 }, tag);
        const tT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 18, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";
        const tGlow = svgEl("circle", { r: 70, fill: "url(#lampG)", opacity: 0 }, top.fx);

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH CHARGE IT"; botL.textContent = "ONE DRAINS IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "BOTH CRANK"], [T_GLOW, "FULL", "#ff6a60"]];
        const BOTSEQ = [[0, "HE DRAINS IT", "#ff3b30"], [1.0, "SHE CHARGES IT"], [2.0, "HE DRAINS IT", "#ff3b30"], [3.0, "SHE CHARGES HARDER"], [3.8, "AND AGAIN", "#ff3b30"], [6.0, "EMPTY. HIS PHONE: 100%", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);
        const setBars = (B, L, blink) => B.bars.forEach((b, i) => { const on = L > i + 0.15; b.setAttribute("opacity", on ? 1 : 0); b.setAttribute("fill", blink ? "#ff3b30" : L < 1.6 ? "#c8a040" : b.getAttribute("data-c") || b.getAttribute("fill")); });
        TB.bars.forEach((b) => b.setAttribute("data-c", b.getAttribute("fill"))); BB.bars.forEach((b) => b.setAttribute("data-c", b.getAttribute("fill")));
        const cablePath = (a, b, sag = 40) => `M${r1(a[0])} ${r1(a[1])} Q${r1((a[0] + b[0]) / 2)} ${r1(Math.max(a[1], b[1]) + sag)} ${r1(b[0])} ${r1(b[1])}`;
        const qpt = (a, b, sag, q) => { const c = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag]; return [(1 - q) * (1 - q) * a[0] + 2 * q * (1 - q) * c[0] + q * q * b[0], (1 - q) * (1 - q) * a[1] + 2 * q * (1 - q) * c[1] + q * q * b[1]]; };
        const runBolts = (els, a, b, sag, t, on, off = 0) => els.forEach((e, i) => { const q = ((t * 1.4 + i / els.length + off) % 1); const p = qpt(a, b, sag, q); e.setAttribute("opacity", on ? 1 : 0); e.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])})`); });

        function render(t) {
          drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          const onT = t > TC[0] && t < TC[1];
          setCrank(TKH, crankAng(t, 9, onT)); setCrank(TKS, crankAng(t, -9, onT));
          setBars(TB, levelT(t), false);
          const bL = [BX - BW / 2, TBY - 30], bR = [BX + BW / 2, TBY - 30];
          cTH.setAttribute("d", cablePath([CRH[0] + 32, TBY - 20], bL, 10)); cTS.setAttribute("d", cablePath([CRS[0] - 32, TBY - 20], bR, 10));
          boltsT.forEach((e, i) => { const left = i < 3; const a = left ? [CRH[0] + 32, TBY - 20] : [CRS[0] - 32, TBY - 20], b = left ? bL : bR; const q = ((t * 1.4 + (i % 3) / 3) % 1); const p = qpt(a, b, 10, q); e.setAttribute("opacity", onT ? 1 : 0); e.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])}) scale(0.8)`); });
          top.fglow.setAttribute("cx", BX); top.fglow.setAttribute("cy", TBY - 90);
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", hq.toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(BT - 80 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          const tapped = t > T_TAP, dq = sm(t, T_TAG, T_TAG + 0.35);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("opacity", dq.toFixed(3)); tGlow.setAttribute("opacity", (0.8 * dq).toFixed(3)); tGlow.setAttribute("cx", TAGP[0]); tGlow.setAttribute("cy", TAGP[1]);
          tag.setAttribute("transform", `translate(${TAGP[0]} ${TAGP[1]}) scale(${(backOut(dq) * 1.25 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 14 : 18);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * (90 + 80 * Math.sqrt(q)))} ${r1(TAGP[1] + Math.sin(a) * (40 + 50 * Math.sqrt(q)) - 30 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          const bh = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          setCrank(BKS, crankAng(t, -(9 + 5 * (charging(t) ? 1 : 0)), t < 5.95));
          const L = levelB(t), empty = t > 6.0;
          setBars(BB, empty ? (Math.floor(t * 2.5) % 2 ? 1 : 0) : L, empty);
          const ph = bh.hands[0];
          phone.setAttribute("transform", `translate(${r1(ph[0] + 6)} ${r1(ph[1] - 18)})`);
          pGlow.setAttribute("cx", r1(ph[0] + 6)); pGlow.setAttribute("cy", r1(ph[1] - 18));
          pTx.textContent = Math.min(100, Math.round(20 + drained(t) * 21.5)) + "%";
          cBS.setAttribute("d", cablePath([CRS[0] - 32, TBY - 20], bR, 10));
          cBH.setAttribute("d", cablePath(bL, [ph[0] + 6, ph[1] + 10], 60));
          boltsB.forEach((e, i) => {
            if (i < 3) { const q = ((t * 1.4 + i / 3) % 1); const p = qpt([CRS[0] - 32, TBY - 20], bR, 10, q); e.setAttribute("opacity", charging(t) ? 1 : 0); e.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])}) scale(0.8)`); }
            else { const q = ((t * 2.2 + (i - 3) / 3) % 1); const p = qpt(bL, [ph[0] + 6, ph[1] + 10], 60, q); e.setAttribute("opacity", draining(t) ? 1 : 0); e.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])}) scale(0.8)`); }
          });
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_SAD + 1.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE KEPT CHARGING IT.", L3 = "HE KEPT DRAINING IT.";
          E("head").innerHTML = `<div>LOVE IS A BATTERY. #52</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "#53 TOMORROW";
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
