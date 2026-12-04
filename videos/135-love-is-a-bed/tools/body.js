        // ---------- "love is a bed. #37": winner split-screen format. Bedroom at night, the bed seen from its foot. BOTH MAKE IT: each holds one side of the sheet, they flick it twice, it floats down perfect, they walk to each other, hold hands, heart. ONE MAKES IT: she sits on the bed scrolling, he flicks his side alone, it flops, he tugs, she is sitting on it, he gives up and sits on the floor, she gets up and leaves. FOLLOW: the bedside lamp shade shows "+ FOLLOW", she pulls the chain → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 616, BT = 575, XH = JX - 178, XS = JX + 178, HY = 472;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stY = G - Math.sqrt(LEG * LEG - 15 * 15);
        const LX = JX + 196, CHX = JX + 156, CHY0 = 515, CHY1 = 540;

        // ---------- beats ----------
        const T_F1 = 1.4, T_F2 = 2.8, T_LAY = 4.0, T_REL = 5.1, T_GO = 5.5, T_HAND = 6.8, T_HEART = 7.8;
        const T_TUG = 4.0, T_DROP = 5.4, T_SIT = 6.0, T_UP = 8.2, T_WALK = 8.8, T_GONE = 10.8;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          // window with moon
          svgEl("rect", { x: 120, y: 200, width: 190, height: 220, fill: "#0b1430", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("circle", { cx: 250, cy: 260, r: 26, fill: "#ece6d2", opacity: warm ? 0.85 : 0.5 }, inner);
          svgEl("path", { d: "M215 200 L215 420 M120 310 L310 310", stroke: "#2a2a30", "stroke-width": 6 }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          const glow = svgEl("circle", { cx: LX, cy: 480, r: 420, fill: "url(#lampG)", opacity: warm ? 0.9 : 0 }, inner);
          // headboard + pillows + mattress + frame (bed seen from its foot)
          svgEl("path", { d: `M${JX - 150} ${BT} L${JX - 150} 470 Q${JX} 430 ${JX + 150} 470 L${JX + 150} ${BT} Z`, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          for (const dx of [-62, 62]) svgEl("ellipse", { cx: JX + dx, cy: BT - 16, rx: 56, ry: 22, fill: warm ? "#f2eee6" : "#8a8884", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("rect", { x: JX - 138, y: BT, width: 276, height: 40, rx: 8, fill: warm ? "#ece8e0" : "#7e7c78", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("rect", { x: JX - 150, y: BT + 40, width: 300, height: 38, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          for (const dx of [-140, 128]) svgEl("rect", { x: JX + dx, y: BT + 78, width: 12, height: G - BT - 78, fill: "#2e2014", stroke: "#000", "stroke-width": 4 }, inner);
          // nightstand + lamp
          svgEl("rect", { x: LX - 46, y: 588, width: 92, height: G - 588, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: `M${LX - 30} 628 L${LX + 30} 628`, stroke: "#000", "stroke-width": 4 }, inner);
          svgEl("path", { d: `M${LX} 588 L${LX} 520 M${LX - 24} 588 L${LX + 24} 588`, stroke: "#1a1a1a", "stroke-width": 8 }, inner);
          const shade = svgEl("path", { d: `M${LX - 36} 440 L${LX + 36} 440 L${LX + 62} 516 L${LX - 62} 516 Z`, fill: warm ? "#f6dca0" : "#4a4640", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const chain = svgEl("path", { fill: "none", stroke: "#bfa060", "stroke-width": 3, "stroke-dasharray": "4 3" }, inner);
          const bead = svgEl("circle", { r: 6, fill: "#d8b870", stroke: "#000", "stroke-width": 3 }, inner);
          const sheetG = svgEl("g", {}, inner);
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, shade, chain, bead, sheetG, beams, figs, fx, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);
        const mkSheet = (P2, col) => ({ o: svgEl("path", { fill: "none", stroke: "#000", "stroke-width": 22, "stroke-linecap": "round", "stroke-linejoin": "round" }, P2.sheetG), w: svgEl("path", { fill: "none", stroke: col, "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round" }, P2.sheetG) });
        const SHT = mkSheet(top, "#bcd4f0"), SHB = mkSheet(bot, "#7c8794");
        const drawSheet = (S, s) => { const d = `M${r1(s.L[0] - s.dl * 0.1)} ${r1(s.L[1] + s.dl)} L${r1(s.L[0])} ${r1(s.L[1])} Q${r1(s.C[0])} ${r1(s.C[1])} ${r1(s.R[0])} ${r1(s.R[1])} L${r1(s.R[0] + s.dr * 0.1)} ${r1(s.R[1] + s.dr)}`; S.o.setAttribute("d", d); S.w.setAttribute("d", d); };
        // shade text (top lamp only)
        const sTag = svgEl("text", { x: LX, y: 490, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 16, fill: "#5a2a08", "text-anchor": "middle", opacity: 0 }, top.fx);
        sTag.textContent = "+ FOLLOW";

        // ---------- sheet motion ----------
        const flick = (t, t0) => win(t, t0, t0 + 0.3) * (1 - win(t, t0 + 0.3, t0 + 0.8));
        const billow = (t, t0) => win(t, t0 + 0.15, t0 + 0.55) * (1 - win(t, t0 + 0.6, t0 + 1.35));
        function sheetTop(t) {
          const up = 70 * (flick(t, T_F1) + flick(t, T_F2));
          const lay = sm(t, T_LAY, T_LAY + 0.8);
          const hy = HY - up + 4 * Math.sin(t * 2.2);
          const L = [lerp(JX - 150, JX - 140, lay), lerp(hy, BT + 2, lay)], R = [lerp(JX + 150, JX + 140, lay), lerp(hy, BT + 2, lay)];
          const midAir = HY + 40 - 210 * (billow(t, T_F1) + billow(t, T_F2)) - 40 * sm(t, T_LAY - 0.2, T_LAY + 0.3);
          const C = [JX, lerp(midAir, BT - 6, sm(t, T_LAY + 0.25, T_LAY + 1.1))];
          const d = 44 * sm(t, T_LAY + 0.3, T_LAY + 1.0);
          return { L, R, C, dl: d, dr: d };
        }
        function sheetBot(t) {
          const up = 60 * flick(t, T_F1) + 40 * flick(t, T_F2);
          const tug = sm(t, T_TUG, T_TUG + 0.4) * (1 - sm(t, T_DROP, T_DROP + 0.1));
          const drop = sm(t, T_DROP, T_DROP + 0.45);
          const hy = HY - up + 4 * Math.sin(t * 2.2) + 14 * Math.sin((t - T_TUG) * 18) * tug * (t < T_DROP ? 1 : 0);
          let L = [JX - 150 - 34 * tug, hy - 10 * tug];
          L = [lerp(L[0], JX - 142, drop), lerp(L[1], BT + 4, drop)];
          const R = [JX + 62, BT + 2];
          const sagLine = (L[1] + R[1]) / 2;
          const C = [lerp((L[0] + R[0]) / 2 - 20, (L[0] + R[0]) / 2, tug), lerp(sagLine + 60 - 120 * billow(t, T_F1) - 60 * billow(t, T_F2), sagLine, Math.max(tug, drop))];
          return { L, R, C, dl: lerp(0, G - BT - 10, drop), dr: 0 };
        }

        // ---------- poses ----------
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const goK = (t) => sm(t, T_GO, T_GO + 1.2);
        const topHX = (t) => lerp(XH, JX - 30, goK(t)), topSX = (t) => lerp(XS, JX + 30, goK(t)) + lerp(0, 70, sm(t, T_CTA + 0.1, T_TAG + 0.6));
        function topHim(t) {
          const x = topHX(t), walking = t > T_GO && t < T_GO + 1.2;
          const st = walking ? walkPose(x, 1, t, T_GO) : standOn(x, 1, G), s = sheetTop(t);
          const h = 1 - win(t, T_REL, T_REL + 0.4);
          if (h > 0.001) { reachTo(st, h, s.L, "a"); reachTo(st, h, [s.L[0] - 6, s.L[1] + 8], "b"); }
          const lay = sm(t, T_LAY, T_LAY + 0.8) * h; st.torso += 26 * lay; st.head += 10 * lay;
          st.torso -= 6 * (flick(t, T_F1) + flick(t, T_F2));
          const hh = win(t, T_HAND, T_HAND + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.4)); reachTo(st, hh, [JX - 4, stY - 62], "a");
          st.head = lerp(st.head, -14, win(t, T_HEART, T_HEART + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.6)));
          return st;
        }
        let herF = -1;
        function topHer(t) {
          const x = topSX(t), stepping = t > T_CTA + 0.1 && t < T_TAG + 0.6, f = t > T_CTA + 0.1 ? 1 : -1;
          const walking = (t > T_GO && t < T_GO + 1.2) || stepping;
          const st = walking ? walkPose(x, f, t, stepping ? T_CTA : T_GO) : standOn(x, f, G), s = sheetTop(t);
          const h = 1 - win(t, T_REL, T_REL + 0.4);
          if (h > 0.001) { reachTo(st, h, s.R, "a"); reachTo(st, h, [s.R[0] + 6, s.R[1] + 8], "b"); }
          const lay = sm(t, T_LAY, T_LAY + 0.8) * h; st.torso += 26 * lay; st.head += 10 * lay;
          st.torso -= 6 * (flick(t, T_F1) + flick(t, T_F2));
          const hh = win(t, T_HAND, T_HAND + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.4)); reachTo(st, hh, [JX + 4, stY - 62], "a");
          st.head = lerp(st.head, 16, win(t, T_HEART, T_HEART + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.6)));
          st.torso += 5 * win(t, T_HEART, T_HEART + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.6));
          const pull = 25 * win(t, T_TAP - 0.12, T_TAP) * (1 - win(t, T_TAP + 0.15, T_TAP + 0.5));
          const tap = hold(t, T_TAP - 0.8, T_TAP + 0.9, 0.35); reachTo(st, tap, [CHX, CHY1 + pull], "a");
          st.head = lerp(st.head, -10, tap);
          return st;
        }
        const sitHerX = JX + 58;
        const herSit = () => base({ hx: sitHerX, hy: BT - 6, torso: 10, head: 26, ax: sitHerX + 72, ay: G, bx: sitHerX + 52, by: G });
        const botSheX = (t) => lerp(sitHerX + 30, 1450, sm(t, T_WALK, T_GONE));
        function botHer(t) {
          let st;
          if (t < T_UP) st = herSit();
          else if (t < T_WALK) st = mixPose(herSit(), standOn(sitHerX + 30, 1, G), sm(t, T_UP, T_WALK));
          else st = walkPose(botSheX(t), 1, t, T_WALK);
          st.head = 24;
          reachTo(st, 1, [st.hx + 42, st.hy - 108], "b");
          reachTo(st, 1, [st.hx + 34, st.hy - 98], "a");
          return st;
        }
        const floorPose = () => base({ hx: XH - 20, hy: G - 40, torso: 16, head: 30, ax: XH + 96, ay: G, bx: XH + 80, by: G - 4 });
        function botHim(t) {
          const tug = sm(t, T_TUG, T_TUG + 0.4) * (1 - sm(t, T_DROP, T_DROP + 0.1));
          let st = standOn(XH - 30 * tug, 1, G);
          const s = sheetBot(t), h = 1 - win(t, T_DROP, T_DROP + 0.15);
          if (h > 0.001) { reachTo(st, h, s.L, "a"); reachTo(st, h, [s.L[0] - 6, s.L[1] + 8], "b"); }
          st.torso -= 6 * (flick(t, T_F1) + flick(t, T_F2)) + 16 * tug;
          st.head = lerp(st.head, 20, sm(t, T_DROP, T_DROP + 0.6));
          const sit = sm(t, T_SIT, T_SIT + 0.9);
          if (sit > 0) { const fp = floorPose(); reachTo(fp, 1, [XH + 56, G - 72], "a"); reachTo(fp, 1, [XH + 46, G - 66], "b"); st = mixPose(st, fp, sit); }
          const lk = win(t, T_UP + 0.2, T_UP + 0.8) * (1 - win(t, T_GONE, T_GONE + 1)); st.head = lerp(st.head, -4, lk);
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
        const puffs = Array.from({ length: 6 }, () => svgEl("circle", { r: 10, fill: "#cfd8e6", opacity: 0 }, top.fx));

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topT = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botT = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topT.textContent = "BOTH MAKE IT"; botT.textContent = "ONE MAKES IT";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "EACH TAKES ONE SIDE"], [T_F1, "ONE... TWO..."], [T_LAY, "IT LANDS PERFECT"], [T_GO + 0.3, "THEN THEY REST TOGETHER", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE TAKES HIS SIDE"], [0.9, "SHE'S ON HER PHONE", "#ff3b30"], [T_F2, "HE TRIES AGAIN"], [T_TUG, "SHE'S SITTING ON IT", "#ff3b30"], [T_DROP + 0.3, "HE GIVES UP", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [JX + 70, 470], CS = [540, 1060], ZK = 1.3;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        function render(t) {
          // ---- top
          herF = t > T_CTA + 0.1 ? 1 : -1;
          const st = sheetTop(t);
          drawSheet(SHT, st);
          const mp = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), herF);
          TF.bun.setAttribute("cx", r1(hp.head[0] - 25 * herF)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          puffs.forEach((c, i) => { const q = clamp((t - T_LAY - 0.9) / 0.8, 0, 1), sd = i < 3 ? -1 : 1, k = (i % 3) + 1; c.setAttribute("opacity", q > 0 && q < 1 ? (0.6 * (1 - q)).toFixed(3) : 0); c.setAttribute("cx", r1(JX + sd * (140 + 30 * k * q))); c.setAttribute("cy", r1(BT + 10 - 20 * k * q)); c.setAttribute("r", r1(8 + 10 * q)); });
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 230},${G} ${JX - 230},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(stY - 175 - 10 * hq)}) scale(${(backOut(hq) * 1.4).toFixed(3)})`);
          // lamp chain + FOLLOW shade
          const pull = 25 * win(t, T_TAP - 0.12, T_TAP) * (1 - win(t, T_TAP + 0.15, T_TAP + 0.5));
          for (const P2 of [top, bot]) { const py = P2 === top ? pull : 0; P2.chain.setAttribute("d", `M${CHX} ${CHY0} L${CHX} ${CHY1 + py}`); P2.bead.setAttribute("cx", CHX); P2.bead.setAttribute("cy", CHY1 + py + 4); }
          const popped = t > T_TAP, tq = sm(t, T_TAG, T_TAG + 0.4);
          sTag.setAttribute("opacity", tq.toFixed(3));
          const pk = popped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1 + 0.06 * Math.sin(Math.PI * clamp((t - T_TAG) / 0.4, 0, 1));
          top.shade.setAttribute("transform", `translate(${LX} 478) scale(${pk.toFixed(3)}) translate(${-LX} -478)`);
          sTag.setAttribute("transform", `translate(${LX} 478) scale(${pk.toFixed(3)}) translate(${-LX} -478)`);
          top.shade.setAttribute("fill", popped ? "url(#paperRed)" : "#f6dca0");
          sTag.textContent = popped ? "FOLLOWING ✓" : "+ FOLLOW"; sTag.setAttribute("font-size", popped ? 15 : 18); sTag.setAttribute("fill", popped ? "#fff" : "#5a2a08");
          top.glow.setAttribute("fill", popped ? "url(#redGlow)" : "url(#lampG)");
          top.glow.setAttribute("opacity", popped ? (0.55 + 0.1 * Math.sin(t * 6)).toFixed(3) : 0.9);
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", popped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(LX + Math.cos(a) * 170 * Math.sqrt(q))} ${r1(470 + Math.sin(a) * 110 * Math.sqrt(q) - 60 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          drawSheet(SHB, sheetBot(t));
          drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), 1);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.38 * win(t, T_SIT, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE MADE IT EVERY MORNING.", L3 = "SHE NEVER HELD THE OTHER CORNER.";
          E("head").innerHTML = `<div>LOVE IS A BED. #37</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #38 TOMORROW";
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
