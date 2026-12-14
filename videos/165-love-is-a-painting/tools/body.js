        // ---------- "love is a painting. #51" (new imbalance rules 2026-12-10, 13 s): an easel with a canvas. BOTH PAINT IT: he paints the left half of a heart, she the right half, it fills, glows, heart. ONE PAINTS OVER IT: from second 0 he rolls gray paint over her heart; she paints a new one; he rolls over it again… until the canvas is gray and she lowers her brush. FOLLOW (≤1.5 s): a "+ FOLLOW" label slides onto the easel ledge, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 225, XS = JX + 225;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const TH = [0.3, 1.6], TS = [1.5, 2.8], T_GLOW = 2.9, T_HEART = 3.3;
        const PAINT = [[-1, 0], [1.2, 2.3], [3.5, 4.6]], ROLL = [[0.05, 1.05], [2.4, 3.4], [4.7, 5.7]], T_SAD = 6.2;
        const T_H2 = 0.05, T_H3 = 0.8;
        const T_TAG = 9.0, T_TAP = 10.2;
        const CX = JX, CY = 415, CW = 250, CH = 190;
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
        const heartPt = (s, k = 4.2) => [CX + k * 16 * Math.pow(Math.sin(s), 3), CY + 6 - k * (13 * Math.cos(s) - 5 * Math.cos(2 * s) - 2 * Math.cos(3 * s) - Math.cos(4 * s))];
        const heartD = (s0, s1, n = 60) => { let d = ""; for (let i = 0; i <= n; i++) { const p = heartPt(s0 + (s1 - s0) * i / n); d += (i ? " L" : "M") + r1(p[0]) + " " + r1(p[1]); } return d; };
        function makeEasel(P) {
          const g = svgEl("g", {}, P.blk);
          for (const [x0, x1] of [[CX - 110, CX - 40], [CX + 110, CX + 40]]) svgEl("path", { d: `M${x0} ${G} L${x1} ${CY - CH / 2 - 40}`, stroke: "#000", "stroke-width": 16, "stroke-linecap": "round" }, g), svgEl("path", { d: `M${x0} ${G} L${x1} ${CY - CH / 2 - 40}`, stroke: P.warm ? "#8a5a34" : "#4e3e30", "stroke-width": 8, "stroke-linecap": "round" }, g);
          svgEl("path", { d: `M${CX} ${CY} L${CX + 10} ${G}`, stroke: "#000", "stroke-width": 12, "stroke-linecap": "round" }, g);
          svgEl("rect", { x: CX - CW / 2 - 14, y: CY + CH / 2, width: CW + 28, height: 16, rx: 3, fill: P.warm ? "#8a5a34" : "#4e3e30", stroke: "#000", "stroke-width": 5 }, g);
          svgEl("rect", { x: CX - CW / 2, y: CY - CH / 2, width: CW, height: CH, fill: P.warm ? "#f6f1e4" : "#9a968c", stroke: "#000", "stroke-width": 6 }, g);
          const art = svgEl("g", {}, g);
          const cp = svgEl("clipPath", { id: "cv" + P.id }, SVG.querySelector("defs")); svgEl("rect", { x: CX - CW / 2, y: CY - CH / 2, width: CW, height: CH }, cp);
          art.setAttribute("clip-path", `url(#cv${P.id})`);
          svgEl("rect", { x: CX - CW / 2, y: CY - CH / 2, width: CW, height: CH, fill: "none", stroke: "#000", "stroke-width": 6 }, g);
          return { g, art };
        }
        const TE = makeEasel(top), BE = makeEasel(bot);
        const mkHeart = (parent, col, s0, s1) => { const fill = svgEl("path", { d: heartD(0, 2 * Math.PI) + " Z", fill: col, opacity: 0 }, parent); const st = svgEl("path", { d: heartD(s0, s1), fill: "none", stroke: col, "stroke-width": 14, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", "stroke-dashoffset": 1 }, parent); return { fill, st }; };
        const THL = mkHeart(TE.art, "#e0443a", 2 * Math.PI, Math.PI), THR = mkHeart(TE.art, "#e0443a", 0, Math.PI);
        const BCOL = ["#9a4a44", "#9a6a44", "#8a4a64"];
        const layers = BCOL.map((c) => { const h = mkHeart(BE.art, c, 0, 2 * Math.PI); const gray = svgEl("rect", { x: CX - CW / 2, y: CY - CH / 2, width: 0, height: CH, fill: "#55575c" }, BE.art); const streak = svgEl("path", { fill: "none", stroke: "#4a4c50", "stroke-width": 3, opacity: 0 }, BE.art); return { h, gray, streak }; });
        const brushT = svgEl("path", { stroke: "#000", "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, top.fx);
        const brushS = svgEl("path", { stroke: "#000", "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, top.fx);
        const brushB = svgEl("path", { stroke: "#000", "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, bot.fx);
        const tipT = svgEl("circle", { r: 7, fill: "#e0443a", stroke: "#000", "stroke-width": 2 }, top.fx), tipS = svgEl("circle", { r: 7, fill: "#e0443a", stroke: "#000", "stroke-width": 2 }, top.fx), tipB = svgEl("circle", { r: 7, fill: "#9a4a44", stroke: "#000", "stroke-width": 2 }, bot.fx);
        const pole = svgEl("path", { stroke: "#000", "stroke-width": 8, "stroke-linecap": "round", fill: "none" }, bot.fx);
        const roller = svgEl("rect", { x: -12, y: -42, width: 24, height: 84, rx: 8, fill: "#55575c", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const q01 = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
        // roller head position during roll i
        function rollerHead(t) {
          for (const [a, b] of ROLL) if (t > a - 0.4 && t < b + 0.4) { const q = q01(t, a, b); return { p: [CX - CW / 2 + 8 + (CW - 16) * q, CY + 55 * Math.sin(q * 18)], on: t > a && t < b, q }; }
          return { p: [CX - CW / 2 - 40, CY + 40], on: false, q: 0 };
        }
        const sitPose = null;
        const TAGP = [CX + 60, CY + CH / 2 + 8];
        function topFig(t, who) {
          const f = who === "him" ? 1 : -1, x = CX - 200 * f;
          const st = standOn(x, f, G);
          const [a, b] = who === "him" ? TH : TS;
          const k = hold(t, a - 0.3, b + 0.2, 0.3), q = q01(t, a, b);
          const s = who === "him" ? 2 * Math.PI - Math.PI * q : Math.PI * q;
          const hp = heartPt(s); reachTo(st, k, [hp[0] - 50 * f, hp[1] + 30]); st.torso += 10 * k;
          st.head = lerp(st.head, -10, win(t, T_GLOW, T_GLOW + 0.5));
          if (who === "her") { const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); reachTo(st, tp, [TAGP[0] + 30, TAGP[1] + 4], "b"); st.torso += 14 * tp; st.head = lerp(st.head, 18, hold(t, T_TAG, T_TAP + 0.5, 0.3)); }
          return st;
        }
        const himX = (t) => { const r = rollerHead(t); return r.p[0] - 230; };
        function botHim(t) {
          const x = CX - 300;
          const st = standOn(x, 1, G);
          const r = rollerHead(t); const k = r.on ? 1 : 0.6;
          reachTo(st, 1, [x + 70, CY + 60 + 0.4 * (r.p[1] - CY)]); reachTo(st, 1, [x + 40, CY + 90 + 0.3 * (r.p[1] - CY)], "b");
          st.torso += 6 * k;
          return st;
        }
        function botHer(t) {
          const x = CX + 185;
          const st = standOn(x, -1, G);
          let k = 0, s = 0; for (const [a, b] of PAINT) { k = Math.max(k, hold(t, a - 0.3, b + 0.2, 0.3)); if (t > a - 0.3 && t < b + 0.2) s = 2 * Math.PI * q01(t, a, b); }
          if (t < 0.4) { k = 0.6 * (1 - win(t, 0.1, 0.4)); s = 2 * Math.PI; }
          const hp = heartPt(s); reachTo(st, Math.max(k, 0.25), k > 0.05 ? [hp[0] + 60, hp[1] + 30] : [x - 60, CY + 120]); st.torso += 8 * k;
          for (const [a, b] of ROLL) st.head = lerp(st.head, 24, hold(t, a + 0.4, b + 0.2, 0.3));
          const sad = win(t, T_SAD, T_SAD + 0.8); st.head = lerp(st.head, 32, sad); st.torso += 8 * sad;
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        const tR = svgEl("rect", { x: -60, y: -18, width: 120, height: 36, rx: 6, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4 }, tag);
        const tT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 17, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH PAINT IT"; botL.textContent = "ONE PAINTS OVER IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "HALF EACH"], [T_GLOW, "ONE HEART", "#ff6a60"]];
        const BOTSEQ = [[0, "HE PAINTS IT GRAY", "#ff3b30"], [1.2, "SHE PAINTS AGAIN"], [2.4, "HE PAINTS IT GRAY", "#ff3b30"], [3.5, "SHE PAINTS AGAIN"], [4.7, "AND AGAIN", "#ff3b30"], [5.8, "ALL GRAY", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);
        const brushDraw = (line, tip, hand, p, on) => { line.setAttribute("d", `M${r1(hand[0])} ${r1(hand[1])} L${r1(p[0])} ${r1(p[1])}`); line.setAttribute("opacity", on ? 1 : 0); tip.setAttribute("cx", r1(p[0])); tip.setAttribute("cy", r1(p[1])); tip.setAttribute("opacity", on ? 1 : 0); };

        function render(t) {
          const hh = drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          const qh = q01(t, TH[0], TH[1]), qs = q01(t, TS[0], TS[1]);
          THL.st.setAttribute("stroke-dashoffset", (1 - qh).toFixed(3)); THR.st.setAttribute("stroke-dashoffset", (1 - qs).toFixed(3));
          const fq = sm(t, T_GLOW - 0.1, T_GLOW + 0.4); THL.fill.setAttribute("opacity", fq.toFixed(3));
          const ph = heartPt(2 * Math.PI - Math.PI * qh), ps = heartPt(Math.PI * qs);
          brushDraw(brushT, tipT, hh.hands[0], ph, t > TH[0] - 0.2 && t < TH[1] + 0.1);
          brushDraw(brushS, tipS, hp.hands[0], ps, t > TS[0] - 0.2 && t < TS[1] + 0.1);
          top.fglow.setAttribute("cx", CX); top.fglow.setAttribute("cy", CY);
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", hq.toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(CY - CH / 2 - 70 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          const tapped = t > T_TAP, dq = sm(t, T_TAG, T_TAG + 0.4);
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("transform", `translate(${r1(lerp(TAGP[0] + 200, TAGP[0], dq))} ${TAGP[1]}) scale(${(1.15 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 14 : 17);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * (90 + 80 * Math.sqrt(q)))} ${r1(TAGP[1] + Math.sin(a) * (40 + 50 * Math.sqrt(q)) - 30 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          const bh = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const r = rollerHead(t);
          layers.forEach((L, i) => {
            const [pa, pb2] = PAINT[i], [ra, rb] = ROLL[i];
            const pq = i === 0 ? 1 : q01(t, pa, pb2);
            L.h.st.setAttribute("stroke-dashoffset", (1 - pq).toFixed(3)); L.h.st.setAttribute("opacity", i === 0 || t > pa ? 1 : 0);
            L.h.fill.setAttribute("opacity", (i === 0 ? 1 : sm(t, pb2 - 0.2, pb2 + 0.1)).toFixed(3));
            const rq = q01(t, ra, rb);
            L.gray.setAttribute("width", r1((CW) * rq + (rq > 0 ? 8 : 0)));
          });
          const painting = PAINT.slice(1).find(([a, b]) => t > a - 0.2 && t < b + 0.1);
          let s = 0; if (painting) s = 2 * Math.PI * q01(t, painting[0], painting[1]);
          brushDraw(brushB, tipB, sp.hands[0], heartPt(s), !!painting);
          tipB.setAttribute("fill", painting ? BCOL[PAINT.indexOf(painting)] : "#9a4a44");
          const hand = bh.hands[0];
          pole.setAttribute("d", `M${r1(hand[0])} ${r1(hand[1])} L${r1(r.p[0] - 14)} ${r1(r.p[1])}`);
          roller.setAttribute("transform", `translate(${r1(r.p[0])} ${r1(r.p[1])})`);
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_SAD + 1.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE KEPT PAINTING.", L3 = "HE KEPT PAINTING OVER IT.";
          E("head").innerHTML = `<div>LOVE IS A PAINTING. #51</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "#52 TOMORROW";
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
