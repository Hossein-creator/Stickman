        // ---------- "love is a puzzle. #42 part 2" (sequel of the hit 144, new rules 2026-12-10: 13 s, conflict in frame 1, active taker, short follow): kitchen table, heart puzzle on a board. BOTH BUILD IT: two pieces already in, she places hers, the last one together, it glows, they hold hands. ONE TAKES IT APART: from the first second he pulls a piece out of their heart and drops it on the floor; she puts one in, he takes the next one out, and the next; only her piece is left; he gets up and walks out. FOLLOW (≤1.5 s): a "+ FOLLOW" piece drops next to the finished heart, she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 250, XS = JX + 250;
        const BC = [JX, TBY - 92];
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const TP1 = 1.2, T_LAST = 2.6, T_GLOW = 3.2, T_HEART = 4.0;
        const GRAB = { 0: 0.5, 2: 2.3, 1: 3.7 }, BP3 = 1.5, T_UP = 5.6, T_WALK = 6.2, T_GONE = 8.0, T_SAD = 5.0;
        const T_H2 = 0.05, T_H3 = 0.9;
        const T_TAG = 9.0, T_CLICK = 9.5, T_TAP = 10.2;
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        // quadrant slots relative to the heart centre (piece i: 0 TL, 1 TR, 2 BL, 3 BR)
        const QR = [[-70, -70, 70, 56], [0, -70, 70, 56], [-70, -14, 70, 60], [0, -14, 70, 60]];
        const QC = [[-24, -40], [24, -40], [-18, 4], [18, 4]];

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          for (let i = 0; i < 4; i++) { const c = svgEl("clipPath", { id: `q${id}${i}` }, SVG.querySelector("defs")); svgEl("rect", { x: QR[i][0], y: QR[i][1], width: QR[i][2], height: QR[i][3] }, c); }
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          // window + pendant lamp
          svgEl("rect", { x: 900, y: 200, width: 200, height: 160, fill: warm ? "#1e2a48" : "#141a28", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: "M1000 200 L1000 360 M900 280 L1100 280", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${JX} ${PY0} L${JX} 210`, stroke: "#1a1a1a", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${JX - 46} 250 L${JX + 46} 250 L${JX + 24} 210 L${JX - 24} 210 Z`, fill: warm ? "#f6dca0" : "#4a4640", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const glow = svgEl("circle", { cx: JX, cy: 380, r: 420, fill: "url(#lampG)", opacity: warm ? 0.6 : 0.12 }, inner);
          // chairs
          for (const [x, f] of [[XH, 1], [XS, -1]]) {
            svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, inner);
            svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner);
            svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, inner);
          }
          // table
          svgEl("rect", { x: JX - 210, y: TBY, width: 420, height: 18, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          for (const lx of [JX - 180, JX + 180]) svgEl("rect", { x: lx - 8, y: TBY + 18, width: 16, height: G - TBY - 18, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, inner);
          // puzzle board on a little stand
          const board = svgEl("g", {}, inner);
          svgEl("path", { d: `M${BC[0] - 30} ${TBY} L${BC[0]} ${TBY - 30} L${BC[0] + 30} ${TBY}`, fill: "none", stroke: "#3a2a1e", "stroke-width": 6 }, board);
          svgEl("rect", { x: BC[0] - 84, y: BC[1] - 76, width: 168, height: 140, rx: 6, fill: "#2a2a30", stroke: "#000", "stroke-width": 6 }, board);
          svgEl("path", { d: HEART, transform: `translate(${BC[0]} ${BC[1]})`, fill: "#1a1a1e", stroke: "#555", "stroke-width": 3, "stroke-dasharray": "6 5" }, board);
          const fglow = svgEl("circle", { cx: BC[0], cy: BC[1], r: 200, fill: "url(#lampG)", opacity: 0 }, inner);
          const beams = svgEl("g", {}, inner);
          const pcs = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          const pieces = [0, 1, 2, 3].map((i) => { const pg = svgEl("g", {}, pcs); const c = svgEl("g", { "clip-path": `url(#q${id}${i})` }, pg); svgEl("path", { d: HEART, fill: warm ? "#ff3b30" : "#b8302a", stroke: "#000", "stroke-width": 4 }, c); svgEl("rect", { x: QR[i][0], y: QR[i][1], width: QR[i][2], height: QR[i][3], fill: "none", stroke: "#000", "stroke-width": 2.5 }, c); return pg; });
          return { g, y0, glow, fglow, beams, figs, fx, dark, pieces };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        const PILEH = [JX - 150, TBY - 14], PILES = [JX + 150, TBY - 14];
        function pieceAt(t, i, from, tp, dur = 0.8) {
          const q = sm(t, tp - dur, tp);
          const s0 = [from[0] - QC[i][0], from[1] - QC[i][1]];
          const x = lerp(s0[0], BC[0], q), y = lerp(s0[1], BC[1], q) - 60 * Math.sin(Math.PI * q);
          return [x, y, q];
        }
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const handOn = (st, t, i, from, tp, hand = "a", dur = 0.8) => {
          const k = hold(t, tp - dur - 0.45, tp + 0.2, 0.3);
          const [x, y] = pieceAt(t, i, from, tp, dur);
          reachTo(st, k, [x + QC[i][0], y + QC[i][1]], hand);
          return k;
        };
        // bottom: a piece he pulls out — slot → his hand → falls to the floor (returns the board-centre position + scale)
        const HOLDP = [XH + 60, SEAT - 70];
        const FLOORP = { 0: [XH - 40, G - 6], 2: [XH + 10, G - 6], 1: [XH + 60, G - 6] };
        function pulled(t, i) {
          const g0 = GRAB[i];
          const slotC = [BC[0] + QC[i][0], BC[1] + QC[i][1]];
          const a = sm(t, g0, g0 + 0.5), f = clamp((t - g0 - 0.55) / 0.4, 0, 1);
          let c = [lerp(slotC[0], HOLDP[0], a), lerp(slotC[1], HOLDP[1], a) - 40 * Math.sin(Math.PI * a)];
          if (f > 0) c = [lerp(HOLDP[0], FLOORP[i][0], f), lerp(HOLDP[1], FLOORP[i][1], f * f)];
          return { c, sc: lerp(1, 0.7, a), rot: f * (i === 1 ? 120 : -100) };
        }
        function topHim(t) {
          const st = sitPose(XH, 1);
          const k = handOn(st, t, 3, [JX, TBY - 14], T_LAST, "a", 0.6); st.torso += 14 * k;
          st.head = lerp(st.head, 10, hold(t, 0, T_GLOW, 0.3));
          st.head = lerp(st.head, -12, win(t, T_GLOW, T_GLOW + 0.5));
          const lk = win(t, T_HEART - 0.5, T_HEART); reachTo(st, lk, [JX - 60, TBY - 22], "b");
          return st;
        }
        function topHer(t) {
          const st = sitPose(XS, -1);
          handOn(st, t, 1, PILES, TP1);
          const k = handOn(st, t, 3, [JX, TBY - 14], T_LAST, "a", 0.6); st.torso += 14 * k;
          st.head = lerp(st.head, 10, hold(t, 0, T_GLOW, 0.3));
          st.head = lerp(st.head, -12, win(t, T_GLOW, T_GLOW + 0.5));
          const lk = win(t, T_HEART - 0.5, T_HEART) * (1 - win(t, T_TAP - 0.7, T_TAP - 0.45)); reachTo(st, lk, [JX + 60, TBY - 22], "b");
          st.head = lerp(st.head, 4, win(t, T_TAG, T_TAG + 0.3));
          const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); reachTo(st, tp, [TAGP[0] + 24, TAGP[1] + 2 + 4 * win(t, T_TAP - 0.08, T_TAP)]); st.torso += 16 * tp;
          return st;
        }
        const TAGP = [BC[0] + 110, TBY - 4];
        function botHim(t) {
          let st;
          if (t < T_UP) st = sitPose(XH, 1);
          else if (t < T_WALK) st = mixPose(sitPose(XH, 1), standOn(XH - 20, -1, G), sm(t, T_UP, T_WALK));
          else st = walkPose(botHeX(t), -1, t, T_WALK);
          for (const i of [0, 2, 1]) { const g0 = GRAB[i], k = hold(t, g0 - 0.4, g0 + 0.55, 0.25); const p = pulled(t, i); reachTo(st, k, t < g0 ? [BC[0] + QC[i][0], BC[1] + QC[i][1]] : p.c); st.torso += 12 * k; }
          st.head = lerp(st.head, 8, 1);
          st.head = lerp(st.head, -2, hold(t, T_WALK, T_GONE, 0.3));
          return st;
        }
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const botHeX = (t) => lerp(XH - 20, -250, sm(t, T_WALK, T_GONE));
        function botHer(t) {
          const st = sitPose(XS, -1);
          handOn(st, t, 3, PILES, BP3);
          st.head = lerp(st.head, 10, hold(t, 0, 2.4, 0.3));
          const pk = hold(t, 2.5, 4.6, 0.3); reachTo(st, pk, [JX + 40, TBY - 70], "b"); st.head = lerp(st.head, -4, pk); st.torso += 8 * pk;
          st.head = lerp(st.head, 26, win(t, T_SAD, T_SAD + 0.8));
          st.head = lerp(st.head, 4, hold(t, T_WALK, T_GONE + 0.5, 0.5));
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
        svgEl("path", { d: "M-56 -18 L-10 -18 C-12 -30 12 -30 10 -18 L56 -18 L56 -2 C66 -4 66 14 56 12 L56 18 L-56 18 L-56 12 C-46 14 -46 -4 -56 -2 Z", fill: "#fff", stroke: "#000", "stroke-width": 3.5, "stroke-linejoin": "round" }, tag);
        const tR = svgEl("rect", { x: -46, y: -12, width: 92, height: 24, rx: 12, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, tag);
        const tT = svgEl("text", { x: 0, y: 5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 13, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH BUILD IT"; botL.textContent = "ONE TAKES IT APART";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "SHE PLACES HERS"], [1.7, "THE LAST ONE TOGETHER"], [T_GLOW, "IT HOLDS", "#ff6a60"]];
        const BOTSEQ = [[0, "HE TAKES ONE OUT", "#ff3b30"], [1.2, "SHE PUTS ONE IN"], [2.1, "HE TAKES ANOTHER", "#ff3b30"], [3.5, "AND ANOTHER", "#ff3b30"], [T_UP, "THEN HE LEAVES", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          // ---- top: pieces 0 + 2 already in
          drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          top.pieces.forEach((pg, i) => {
            if (i === 0 || i === 2) { pg.setAttribute("transform", `translate(${BC[0]} ${BC[1]})`); return; }
            const [x, y, q] = i === 1 ? pieceAt(t, 1, PILES, TP1) : pieceAt(t, 3, [JX, TBY - 14], T_LAST, 0.6); const sc = lerp(0.7, 1, q);
            pg.setAttribute("transform", `translate(${r1(x + QC[i][0] * (1 - sc))} ${r1(y + QC[i][1] * (1 - sc))}) scale(${sc.toFixed(3)})`);
          });
          clicks.forEach((e) => { let o = 0; for (const tp of [TP1, T_LAST, T_CLICK]) o = Math.max(o, win(t, tp - 0.02, tp) * (1 - win(t, tp + 0.05, tp + 0.3))); e.setAttribute("opacity", o.toFixed(3)); e.setAttribute("transform", `translate(${t > T_TAG ? TAGP[0] : BC[0]} ${t > T_TAG ? TAGP[1] : BC[1]}) scale(2.4)`); });
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", hq.toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(BC[1] - 150 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          const tapped = t > T_TAP;
          const dq = sm(t, T_TAG, T_CLICK);
          const ty = lerp(TBY - 220, TAGP[1], dq * dq);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1 + 0.1 * Math.sin(Math.PI * clamp((t - T_CLICK) / 0.2, 0, 1));
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tag.setAttribute("transform", `translate(${TAGP[0]} ${r1(ty)}) rotate(${r1(14 * (1 - dq))}) scale(${(1.25 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 10.5 : 13);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * 140 * Math.sqrt(q))} ${r1(TAGP[1] - 30 + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          const bf = t < T_UP + 0.3 ? 1 : -1;
          drawFig(BF.him, livePose(botHim, t, 2.0), bf);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          bot.pieces.forEach((pg, i) => {
            if (i === 3) { const [x, y, q] = pieceAt(t, 3, PILES, BP3); const sc = lerp(0.7, 1, q); pg.setAttribute("transform", `translate(${r1(x + QC[3][0] * (1 - sc))} ${r1(y + QC[3][1] * (1 - sc))}) scale(${sc.toFixed(3)})`); return; }
            const p = pulled(t, i);
            pg.setAttribute("transform", `translate(${r1(p.c[0] - QC[i][0] * p.sc)} ${r1(p.c[1] - QC[i][1] * p.sc)}) rotate(${r1(p.rot)} ${r1(QC[i][0] * p.sc)} ${r1(QC[i][1] * p.sc)}) scale(${p.sc.toFixed(3)})`);
          });
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_GONE)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE KEPT PUTTING IT BACK.", L3 = "HE KEPT TAKING IT APART.";
          E("head").innerHTML = `<div>LOVE IS A PUZZLE. PART 2</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "PART 3 TOMORROW";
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
