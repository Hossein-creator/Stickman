        // ---------- "love is a glass. #48" (new imbalance rules 2026-12-10, 13 s): kitchen table, a glass "US". BOTH POUR: he pours, she pours, it is full, glows, heart. ONE EMPTIES IT: from second 0 she empties the glass into her own mug; he fills it again, she empties it again… until his pitcher is dry (turned over, last drops); he stares, she sips her full mug. FOLLOW (≤1.5 s): a "+ FOLLOW" coaster drops next to the full glass, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 250, XS = JX + 250;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const TPOUR = [[0.5, 1.5, "him"], [1.8, 2.8, "her"]], T_GLOW = 3.2, T_HEART = 3.6;
        const BPOUR = [[1.4, 2.3], [3.6, 4.4]], EMPT = [[0.2, 1.1], [2.6, 3.4], [4.6, 5.4]], T_DRY = 5.8, T_SAD = 6.4;
        const T_H2 = 0.05, T_H3 = 0.8;
        const T_TAG = 9.0, T_CLICK = 9.5, T_TAP = 10.2;
        const GC = [JX, TBY], MUG = [XS - 120, TBY];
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
        const LIQ = (P) => (P.warm ? "#e0443a" : "#9a3a32");
        function makeGlass(P) {
          const g = svgEl("g", {}, P.blk);
          const cp = svgEl("clipPath", { id: "gl" + P.id }, SVG.querySelector("defs"));
          svgEl("path", { d: "M-34 -110 L34 -110 L28 0 L-28 0 Z" }, cp);
          svgEl("path", { d: "M-34 -110 L34 -110 L28 0 L-28 0 Z", fill: "rgba(200,220,255,0.12)" }, g);
          const liq = svgEl("rect", { x: -60, y: 0, width: 120, height: 0, fill: LIQ(P), "clip-path": `url(#gl${P.id})` }, g);
          svgEl("path", { d: "M-34 -110 L34 -110 L28 0 L-28 0 Z", fill: "none", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, g);
          svgEl("path", { d: "M-34 -110 L34 -110 L28 0 L-28 0 Z", fill: "none", stroke: "#cfe0ff", "stroke-width": 2, opacity: 0.6 }, g);
          const tx = svgEl("text", { x: 0, y: -42, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 22, fill: "#fff", "text-anchor": "middle", opacity: 0.85 }, g); tx.textContent = "US";
          return { g, liq };
        }
        function makePitcher(P, f) {
          const g = svgEl("g", {}, P.pit);
          const inner = svgEl("g", { transform: `scale(${f} 1)` }, g);
          svgEl("path", { d: "M-34 -40 C-60 -40 -60 -10 -34 -10", fill: "none", stroke: "#000", "stroke-width": 8 }, inner);
          svgEl("path", { d: "M-30 -80 L22 -80 L40 -90 L34 -70 L34 0 L-34 0 Z", fill: P.warm ? "#dfe6f0" : "#8a8f98", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          return g;
        }
        function makeMug(P) {
          const g = svgEl("g", { transform: `translate(${MUG[0]} ${MUG[1]})` }, P.blk);
          svgEl("path", { d: "M45 -70 C75 -70 75 -25 45 -25", fill: "none", stroke: "#000", "stroke-width": 9 }, g);
          svgEl("rect", { x: -45, y: -90, width: 90, height: 90, rx: 8, fill: "#3a3a44", stroke: "#000", "stroke-width": 6 }, g);
          const liq = svgEl("rect", { x: -39, y: -84, width: 78, height: 0, fill: LIQ(P) }, g);
          return { g, liq };
        }
        const TG = makeGlass(top), BG = makeGlass(bot);
        const TPH = makePitcher(top, 1), TPS = makePitcher(top, -1), BPH = makePitcher(bot, 1);
        const BM = makeMug(bot);
        const tStream = svgEl("path", { fill: "none", stroke: "#e0443a", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, top.fx);
        const bStream = svgEl("path", { fill: "none", stroke: "#9a3a32", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, bot.fx);
        const drops = Array.from({ length: 2 }, () => svgEl("circle", { r: 6, fill: "#9a3a32", opacity: 0 }, bot.fx));
        // pitcher state: origin, angle, handle + spout world points
        const REST = { 1: [XH + 110, TBY], "-1": [XS - 110, TBY] };
        function pitcher(t, f, pours, dry = 0) {
          let k = 0, tilt = 0;
          for (const [s, e] of pours) { k = Math.max(k, hold(t, s - 0.5, e + 0.4, 0.45)); tilt = Math.max(tilt, win(t, s, s + 0.3) * (1 - win(t, e, e + 0.3))); }
          let o = [lerp(REST[f][0], JX - 95 * f, k), lerp(TBY, TBY - 150, k)], a = 75 * tilt * f;
          if (dry) { o = [lerp(REST[f][0], XH + 150, dry), lerp(TBY, TBY - 120, dry)]; a = 160 * dry * f; }
          const sp = add2(o, rot([36 * f, -88], a)), hd = add2(o, rot([-56 * f, -26], a));
          return { o, a, sp, hd, tilt, k };
        }
        const G2 = [MUG[0] - 100, TBY - 185];
        function glassB(t) {
          let k = 0, tilt = 0;
          for (const [a, b] of EMPT) { k = Math.max(k, hold(t, a - 0.3, b + 0.3, 0.3)); tilt = Math.max(tilt, win(t, a + 0.05, a + 0.35) * (1 - win(t, b - 0.25, b))); }
          const o = [lerp(GC[0], G2[0], k), lerp(GC[1], G2[1], k)], ang = 100 * tilt;
          return { o, ang, lip: add2(o, rot([34, -110], ang)), c: add2(o, rot([20, -55], ang)), tilt };
        }
        function levelB(t) {
          let L = 0.5;
          const ev = [];
          EMPT.forEach(([a, b]) => ev.push([a + 0.3, b - 0.2, -1]));
          BPOUR.forEach(([s, e]) => ev.push([s + 0.2, e, 0.45]));
          ev.sort((x, y) => x[0] - y[0]);
          for (const [a, b, d] of ev) { const q = clamp((t - a) / (b - a), 0, 1); L = d < 0 ? L * (1 - q) : L + d * q; }
          return L;
        }
        const mugB = (t) => { let L = 0.1; EMPT.forEach(([a, b], i) => { L += [0.25, 0.22, 0.22][i] * clamp((t - a - 0.3) / (b - a - 0.5), 0, 1); }); return L; };
        const levelT = (t) => 0.45 * clamp((t - 0.7) / 0.8, 0, 1) + 0.45 * clamp((t - 2.0) / 0.8, 0, 1);

        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const TAGP = [JX + 110, TBY - 4];
        function topFig(t, who) {
          const f = who === "him" ? 1 : -1, x = f > 0 ? XH : XS;
          const st = sitPose(x, f);
          const p = pitcher(t, f, TPOUR.filter((q) => q[2] === who));
          reachTo(st, p.k, p.hd); st.torso += 10 * p.k;
          st.head = lerp(st.head, -14, win(t, T_GLOW, T_GLOW + 0.5));
          const lk = win(t, T_HEART - 0.4, T_HEART) * (who === "her" ? 1 - win(t, T_TAP - 0.7, T_TAP - 0.45) : 1); reachTo(st, lk, [JX - 70 * f, TBY - 22], "b");
          if (who === "her") { st.head = lerp(st.head, 4, win(t, T_TAG, T_TAG + 0.3)); const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); reachTo(st, tp, [TAGP[0] + 24, TAGP[1] + 2 + 4 * win(t, T_TAP - 0.08, T_TAP)]); st.torso += 16 * tp; }
          return st;
        }
        const dryQ = (t) => hold(t, T_DRY - 0.3, 20, 0.5);
        function botHim(t) {
          const st = sitPose(XH, 1);
          const p = pitcher(t, 1, BPOUR, dryQ(t));
          reachTo(st, Math.max(p.k, dryQ(t)), p.hd); st.torso += 10 * p.k;
          st.head = lerp(st.head, -8, dryQ(t));
          st.head = lerp(st.head, 28, win(t, T_SAD, T_SAD + 0.8)); st.torso += 8 * win(t, T_SAD, T_SAD + 0.8);
          return st;
        }
        function botHer(t) {
          const st = sitPose(XS, -1);
          const gb = glassB(t); let k = 0; for (const [a, b] of EMPT) k = Math.max(k, hold(t, a - 0.6, b + 0.4, 0.3));
          reachTo(st, k, gb.c); st.torso += 12 * k;
          const sip = hold(t, 6.3, 8.6, 0.5); reachTo(st, sip, [MUG[0] + 70, TBY - 120], "b"); st.head = lerp(st.head, -10, sip);
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const clicks = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: `M${r1(10 * Math.cos(i * 1.05))} ${r1(10 * Math.sin(i * 1.05))} L${r1(20 * Math.cos(i * 1.05))} ${r1(20 * Math.sin(i * 1.05))}`, stroke: "#fff3b0", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, top.fx));
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("ellipse", { cx: 0, cy: 0, rx: 60, ry: 24, fill: "#c99a62", stroke: "#000", "stroke-width": 3.5 }, tag);
        const tR = svgEl("rect", { x: -46, y: -12, width: 92, height: 24, rx: 12, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, tag);
        const tT = svgEl("text", { x: 0, y: 5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 13, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";
        const setP = (e, p) => e.setAttribute("transform", `translate(${r1(p.o[0])} ${r1(p.o[1])}) rotate(${r1(p.a)})`);
        const stream = (e, a, b, o) => { e.setAttribute("d", `M${r1(a[0])} ${r1(a[1])} Q${r1(a[0])} ${r1((a[1] + b[1]) / 2)} ${r1(b[0])} ${r1(b[1])}`); e.setAttribute("opacity", o.toFixed(3)); };

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH POUR"; botL.textContent = "ONE EMPTIES IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "HE POURS"], [1.7, "SHE POURS"], [T_GLOW, "IT'S FULL", "#ff6a60"]];
        const BOTSEQ = [[0, "SHE EMPTIES IT", "#ff3b30"], [1.3, "HE FILLS IT AGAIN"], [2.5, "SHE EMPTIES IT", "#ff3b30"], [3.5, "HE FILLS IT AGAIN"], [4.5, "AND AGAIN", "#ff3b30"], [T_DRY, "HE HAS NOTHING LEFT", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          const ph = pitcher(t, 1, TPOUR.filter((q) => q[2] === "him")), ps = pitcher(t, -1, TPOUR.filter((q) => q[2] === "her"));
          setP(TPH, ph); setP(TPS, ps);
          const lt = levelT(t);
          TG.g.setAttribute("transform", `translate(${GC[0]} ${GC[1]})`);
          TG.liq.setAttribute("y", r1(-110 * lt)); TG.liq.setAttribute("height", r1(110 * lt));
          const pp = ph.tilt > ps.tilt ? ph : ps;
          stream(tStream, pp.sp, [GC[0], GC[1] - 110 * lt], pp.tilt > 0.6 ? 1 : 0);
          clicks.forEach((e) => { const o = win(t, T_CLICK - 0.02, T_CLICK) * (1 - win(t, T_CLICK + 0.05, T_CLICK + 0.3)); e.setAttribute("opacity", o.toFixed(3)); e.setAttribute("transform", `translate(${TAGP[0]} ${TAGP[1]}) scale(2.4)`); });
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", hq.toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(TBY - 170 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          const tapped = t > T_TAP;
          const dq = sm(t, T_TAG, T_CLICK);
          const ty = lerp(TBY - 220, TAGP[1] - 10, dq * dq);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1 + 0.1 * Math.sin(Math.PI * clamp((t - T_CLICK) / 0.2, 0, 1));
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tag.setAttribute("transform", `translate(${TAGP[0] + 10} ${r1(ty)}) rotate(${r1(14 * (1 - dq))}) scale(${(1.25 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 10.5 : 13);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * 140 * Math.sqrt(q))} ${r1(TAGP[1] - 30 + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const bp = pitcher(t, 1, BPOUR, dryQ(t)); setP(BPH, bp);
          const gb = glassB(t), lb = levelB(t);
          BG.g.setAttribute("transform", `translate(${r1(gb.o[0])} ${r1(gb.o[1])}) rotate(${r1(gb.ang)})`);
          BG.liq.setAttribute("y", r1(-110 * lb)); BG.liq.setAttribute("height", r1(110 * lb));
          const ml = Math.min(0.9, mugB(t)); BM.liq.setAttribute("y", r1(-84 * ml)); BM.liq.setAttribute("height", r1(84 * ml));
          if (gb.tilt > 0.7 && lb > 0.02) stream(bStream, gb.lip, [MUG[0], MUG[1] - 84 * ml], 1);
          else if (bp.tilt > 0.6) stream(bStream, bp.sp, [GC[0], GC[1] - 110 * lb], 1);
          else bStream.setAttribute("opacity", 0);
          drops.forEach((d, i) => { const q = ((t - T_DRY - 0.5 - i * 0.6) % 1.4) / 0.6; const on = t > T_DRY + 0.5 + i * 0.6 && q >= 0 && q < 1 && t < T_DRY + 3; d.setAttribute("opacity", on ? 1 : 0); d.setAttribute("cx", r1(bp.sp[0])); d.setAttribute("cy", r1(bp.sp[1] + 6 + 160 * q * q)); });
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_SAD + 1.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE KEPT POURING.", L3 = "SHE KEPT EMPTYING IT.";
          E("head").innerHTML = `<div>LOVE IS A GLASS. #48</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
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
