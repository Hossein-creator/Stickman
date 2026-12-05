        // ---------- "love is a picture frame. #40": winner split-screen format. Living room wall, their framed photo. BOTH HANG IT: she holds the frame against the wall, he hammers the nail, it hangs straight, they stand together under it, heart. ONE HANGS IT: she sits on the couch scrolling; he holds the frame and hammers alone, hits his thumb, the frame slips, falls and the glass breaks; she doesn't look up; he kneels and picks up the pieces, she leaves. FOLLOW: the photo in the hung frame flips to "+ FOLLOW", she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 616, NAIL = [JX + 30, 348], FC = [JX + 30, 398], XH = JX - 60, XS = JX + 130, CSX = JX + 300, CSEAT = G - 100;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stY = G - Math.sqrt(LEG * LEG - 15 * 15);

        // ---------- beats ----------
        const HITS = [1.2, 1.7, 2.2, 2.7], T_LETGO = 3.2, T_BACK = 3.6, T_TOG = 5.0, T_GLOW = 6.4, T_HEART = 7.8;
        const BHITS = [1.2, 1.7], T_OUCH = 2.2, T_FALL = 2.35, T_CRASH = 2.9, T_LOOK = 3.6, T_KNEEL = 4.6, T_PICK = 5.6, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          // floor lamp left
          svgEl("path", { d: `M160 ${G} L160 330 M130 ${G} L190 ${G}`, stroke: "#1a1a1a", "stroke-width": 8 }, inner);
          svgEl("path", { d: "M126 270 L194 270 L216 334 L104 334 Z", fill: warm ? "#f6dca0" : "#4a4640", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const glow = svgEl("circle", { cx: 300, cy: 420, r: 480, fill: "url(#lampG)", opacity: warm ? 0.55 : 0.12 }, inner);
          const fglow = svgEl("circle", { cx: FC[0], cy: FC[1], r: 200, fill: "url(#lampG)", opacity: 0 }, inner);
          // couch right
          svgEl("rect", { x: CSX - 110, y: CSEAT - 70, width: 240, height: 70, rx: 16, fill: warm ? "#4a5a7a" : "#3a404c", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("rect", { x: CSX - 120, y: CSEAT, width: 260, height: 50, rx: 10, fill: warm ? "#566a8e" : "#444a58", stroke: "#000", "stroke-width": 6 }, inner);
          for (const lx of [CSX - 104, CSX + 116]) svgEl("rect", { x: lx - 6, y: CSEAT + 50, width: 12, height: G - CSEAT - 50, fill: "#2a1e14", stroke: "#000", "stroke-width": 3 }, inner);
          const nail = svgEl("circle", { cx: NAIL[0], cy: NAIL[1], r: 4, fill: "#9a9aa0", stroke: "#000", "stroke-width": 2, opacity: 0 }, inner);
          const beams = svgEl("g", {}, inner);
          const frameL = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, fglow, nail, beams, frameL, figs, fx, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        // frame: local origin = centre
        function mkFrame(P2, white) {
          const g = svgEl("g", {}, P2.frameL);
          svgEl("path", { d: "M-24 -46 L0 -54 L24 -46", fill: "none", stroke: "#2a2a2a", "stroke-width": 3 }, g);
          svgEl("rect", { x: -60, y: -46, width: 120, height: 92, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, g);
          const photo = svgEl("g", {}, g);
          svgEl("rect", { x: -46, y: -32, width: 92, height: 64, fill: white ? "#3a3020" : "#24221e" }, photo);
          for (const fx of [-14, 14]) { const c = white ? "#fff" : "#999"; svgEl("path", { d: `M${fx} -6 L${fx} 14 M${fx} 14 L${fx - 7} 26 M${fx} 14 L${fx + 7} 26`, stroke: c, "stroke-width": 4, "stroke-linecap": "round" }, photo); svgEl("circle", { cx: fx, cy: -14, r: 8, fill: c, stroke: "#000", "stroke-width": 2 }, photo); }
          svgEl("path", { d: "M0 6 C-10 -1 -7 -10 0 -5 C7 -10 10 -1 0 6 Z", transform: "translate(0 -24)", fill: "#ff3b30", stroke: "#000", "stroke-width": 1.5 }, photo);
          const glass = svgEl("path", { d: "M-40 -26 L-20 -26 M-40 -18 L-30 -18", stroke: "#fff", "stroke-width": 3, opacity: 0.5 }, g);
          const cracks = svgEl("path", { d: "M-10 -30 L0 -6 L-18 10 M0 -6 L14 4 L8 28 M14 4 L40 -6 M-18 10 L-40 22", fill: "none", stroke: "#e8e8e8", "stroke-width": 2.5, opacity: 0 }, g);
          const back = svgEl("g", { opacity: 0 }, g);
          const bR = svgEl("rect", { x: -46, y: -32, width: 92, height: 64, fill: "#ffffff" }, back);
          const bP = svgEl("rect", { x: -40, y: -14, width: 80, height: 28, rx: 14, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, back);
          const bT = svgEl("text", { x: 0, y: 5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 13, fill: "#ff3b30", "text-anchor": "middle" }, back);
          bT.textContent = "+ FOLLOW";
          return { g, photo, glass, cracks, back, bR, bP, bT };
        }
        const FT = mkFrame(top, true), FB = mkFrame(bot, false);
        const shards = Array.from({ length: 8 }, () => svgEl("path", { d: "M0 0 L10 -4 L4 8 Z", fill: "#cfe0ee", stroke: "#000", "stroke-width": 2, opacity: 0 }, bot.fx));
        const mkHammer = (P2) => { const g = svgEl("g", {}, P2.fx); svgEl("path", { d: "M0 0 L0 -40", stroke: "#6a4428", "stroke-width": 7, "stroke-linecap": "round" }, g); svgEl("rect", { x: -16, y: -50, width: 32, height: 14, rx: 3, fill: "#5a5a62", stroke: "#000", "stroke-width": 3 }, g); return g; };
        const HT = mkHammer(top), HB = mkHammer(bot);
        const star = svgEl("g", { opacity: 0 }, bot.fx);
        svgEl("path", { d: "M0 -22 L6 -7 L22 -6 L9 4 L14 20 L0 10 L-14 20 L-9 4 L-22 -6 L-6 -7 Z", fill: "#ffd84a", stroke: "#000", "stroke-width": 3 }, star);
        const hitFx = svgEl("g", { opacity: 0 }, top.fx);
        for (let i = 0; i < 5; i++) svgEl("path", { d: `M${r1(8 * Math.cos(i * 1.25))} ${r1(8 * Math.sin(i * 1.25))} L${r1(18 * Math.cos(i * 1.25))} ${r1(18 * Math.sin(i * 1.25))}`, stroke: "#fff3b0", "stroke-width": 3, "stroke-linecap": "round" }, hitFx);

        // ---------- motion helpers ----------
        const swing = (t, hits) => { let v = 0; for (const h of hits) v = Math.max(v, win(t, h - 0.35, h - 0.12) * (1 - win(t, h - 0.12, h))); return v; };
        const hitAt = (t, hits) => { let v = 0; for (const h of hits) v = Math.max(v, win(t, h - 0.02, h) * (1 - win(t, h + 0.05, h + 0.25))); return v; };
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const moveX = (t, pts) => { let x = pts[0][1]; for (let i = 1; i < pts.length; i++) x = lerp(x, pts[i][1], sm(t, pts[i][0], pts[i][0] + (pts[i][2] || 1.0))); return x; };
        const moving = (t, pts) => pts.slice(1).some((p) => t > p[0] && t < p[0] + (p[2] || 1.0));
        const HPTS = [[0, XH], [T_BACK, JX - 140], [T_TOG, JX - 165]];
        const SPTS = [[0, XS], [T_BACK, JX + 200], [T_TOG, JX - 95, 1.3], [T_CTA, JX - 45, 0.6]];
        function topHim(t) {
          const x = moveX(t, HPTS), mv = moving(t, HPTS);
          const st = mv ? walkPose(x, 1, t, 0) : standOn(x, 1, G);
          const work = 1 - win(t, T_LETGO - 0.4, T_LETGO);
          const sw = swing(t, HITS);
          reachTo(st, work, [NAIL[0] - 4, NAIL[1] + 2], "b");
          reachTo(st, work, [NAIL[0] - 30 - 30 * sw, NAIL[1] - 8 - 46 * sw]);
          st.head = lerp(st.head, -24, Math.max(work, win(t, T_BACK + 0.6, T_BACK + 1.2) * (1 - win(t, T_TOG, T_TOG + 0.6))));
          const arm = win(t, T_TOG + 0.9, T_TOG + 1.4) * (1 - win(t, T_CTA, T_CTA + 0.5)); reachTo(st, arm, [JX - 108, stY - 104], "b");
          st.head = lerp(st.head, -10, arm);
          st.head = lerp(st.head, -26, win(t, T_GLOW, T_GLOW + 0.5) * (1 - win(t, T_HEART + 1, T_HEART + 1.6)));
          return st;
        }
        const herF = (t) => (t > T_CTA - 0.05 ? 1 : t > T_BACK && t < T_BACK + 1.0 ? 1 : -1);
        function topHer(t) {
          const x = moveX(t, SPTS), mv = moving(t, SPTS);
          const f = herF(t);
          const st = mv ? walkPose(x, f, t, 0) : standOn(x, f, G);
          const hd = 1 - win(t, T_LETGO, T_LETGO + 0.3);
          reachTo(st, hd, [FC[0] + 62, FC[1] - 18]); reachTo(st, hd, [FC[0] + 62, FC[1] + 22], "b");
          st.head = lerp(st.head, -20, Math.max(hd, win(t, T_BACK + 0.6, T_BACK + 1.2) * (1 - win(t, T_TOG, T_TOG + 0.6))));
          const lean = win(t, T_TOG + 1.0, T_TOG + 1.6) * (1 - win(t, T_CTA, T_CTA + 0.5)); st.head = lerp(st.head, 18, lean); st.torso += 6 * lean;
          st.head = lerp(st.head, -26, win(t, T_GLOW, T_GLOW + 0.5) * (1 - win(t, T_HEART + 1, T_HEART + 1.6)));
          const tap = hold(t, T_TAP - 0.5, T_TAP + 0.45, 0.3); reachTo(st, tap, [FC[0] - 44, FC[1] + 4 + 5 * win(t, T_TAP - 0.08, T_TAP)]);
          st.head = lerp(st.head, -18, win(t, T_CTA, T_CTA + 0.5));
          return st;
        }
        const kneelPose = (x) => base({ hx: x, hy: G - 82, torso: 26, head: 24, ax: x + 66, ay: G, bx: x - 50, by: G });
        const floorF = [JX + 70, G - 30];
        function botHim(t) {
          const kq = sm(t, T_KNEEL, T_KNEEL + 0.8);
          let st = standOn(XH, 1, G);
          const work = 1 - win(t, T_OUCH, T_OUCH + 0.15);
          const sw = swing(t, BHITS) + swing(t, [T_OUCH]);
          reachTo(st, work, [FC[0] - 62, FC[1] - 6], "b");
          reachTo(st, 1 - win(t, T_LOOK, T_KNEEL), [NAIL[0] - 30 - 30 * sw, NAIL[1] - 8 - 46 * sw]);
          const ouch = hold(t, T_OUCH, T_LOOK, 0.15); reachTo(st, ouch, [XH + 30 + 6 * Math.sin(t * 30), stY - 128], "b"); st.torso -= 8 * ouch;
          st.head = lerp(st.head, -24, work);
          st.head = lerp(st.head, 20, win(t, T_CRASH, T_CRASH + 0.3));
          st.head = lerp(st.head, -2, hold(t, T_LOOK, T_KNEEL, 0.3));
          if (kq > 0) {
            const kp = kneelPose(XH + 10);
            const pk = win(t, T_PICK, T_PICK + 0.8);
            reachTo(kp, 1, [lerp(floorF[0] - 30, XH + 76, pk), lerp(floorF[1], G - 140, pk)]); reachTo(kp, 1, [lerp(floorF[0] + 30, XH + 96, pk), lerp(floorF[1], G - 140, pk)], "b");
            kp.head = lerp(24, 30, pk);
            st = mixPose(st, kp, kq);
          }
          return st;
        }
        const botSheX = (t) => lerp(CSX, 1450, sm(t, T_WALK, T_GONE));
        const sitC = () => base({ hx: CSX, hy: CSEAT - 6, torso: 8, head: 26, ax: CSX - 66, ay: G, bx: CSX - 48, by: G });
        function botHer(t) {
          let st;
          if (t < T_UP) st = sitC();
          else if (t < T_WALK) st = mixPose(sitC(), standOn(CSX + 10, 1, G), sm(t, T_UP, T_WALK));
          else st = walkPose(botSheX(t), 1, t, T_WALK);
          st.head = 24;
          const f = t < T_UP + 0.3 ? -1 : 1;
          reachTo(st, 1, [st.hx + 40 * f, st.hy - 108], "b");
          reachTo(st, 1, [st.hx + 32 * f, st.hy - 98], "a");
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
        topT.textContent = "BOTH HANG IT"; botT.textContent = "ONE HANGS IT";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "SHE HOLDS IT"], [1.0, "HE HAMMERS"], [T_LETGO, "IT HANGS STRAIGHT"], [T_TOG + 0.4, "THEIR PICTURE", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE HOLDS IT"], [1.0, "AND HAMMERS"], [T_OUCH, "IT SLIPS", "#ff3b30"], [T_LOOK, "SHE DOESN'T LOOK UP", "#ff3b30"], [T_KNEEL + 0.3, "HE PICKS UP THE PIECES", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [JX + 40, 470], CS = [540, 1070], ZK = 1.55;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        function render(t) {
          // ---- top
          const mp = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hf = herF(t);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), hf);
          TF.bun.setAttribute("cx", r1(hp.head[0] - 25 * hf)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          const sway = t > T_LETGO ? 5 * Math.exp(-(t - T_LETGO) * 2.2) * Math.sin((t - T_LETGO) * 9) : 0;
          FT.g.setAttribute("transform", `translate(${FC[0]} ${FC[1]}) rotate(${r1(sway)}, 0, -54)`);
          top.nail.setAttribute("opacity", t > HITS[0] ? 1 : 0);
          HT.setAttribute("opacity", t < T_LETGO ? 1 : 0);
          const ha = mp.hands[0]; HT.setAttribute("transform", `translate(${r1(ha[0])} ${r1(ha[1] + 10)}) rotate(${r1(70 - 40 * swing(t, HITS))})`);
          hitFx.setAttribute("opacity", hitAt(t, HITS).toFixed(3)); hitFx.setAttribute("transform", `translate(${NAIL[0]} ${NAIL[1]})`);
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.8)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 190},${PY0} ${JX - 70},${PY0} ${JX + 60},${G} ${JX - 320},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX - 130} ${r1(FC[1] - 80 - 10 * hq)}) scale(${(backOut(hq) * 1.4).toFixed(3)})`);
          // FOLLOW flip in the frame
          const fl = sm(t, T_TAG - 0.2, T_TAG + 0.2), tapped = t > T_TAP;
          const sx = Math.abs(Math.cos(Math.PI * fl));
          const bump = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          FT.photo.setAttribute("transform", `scale(${(fl < 0.5 ? sx : 1).toFixed(3)} 1)`); FT.photo.setAttribute("opacity", fl < 0.5 ? 1 : 0);
          FT.back.setAttribute("opacity", fl >= 0.5 ? 1 : 0); FT.back.setAttribute("transform", `scale(${(sx * bump).toFixed(3)} ${bump.toFixed(3)})`);
          FT.bT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; FT.bT.setAttribute("font-size", tapped ? 10.5 : 13);
          FT.bP.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); FT.bT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(FC[0] + Math.cos(a) * 150 * Math.sqrt(q))} ${r1(FC[1] + Math.sin(a) * 100 * Math.sqrt(q) - 40 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          const bm = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const bf = t < T_UP + 0.3 ? -1 : 1;
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), bf);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25 * bf)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          bot.nail.setAttribute("opacity", t > BHITS[0] ? 1 : 0);
          const fq = clamp((t - T_FALL) / (T_CRASH - T_FALL), 0, 1);
          let fp = [lerp(FC[0], floorF[0], fq), lerp(FC[1], floorF[1], fq * fq)], fr = 70 * fq;
          if (t > T_CRASH) { fr = 70 + 6 * Math.exp(-(t - T_CRASH) * 6) * Math.sin((t - T_CRASH) * 30); fp = floorF; }
          const pk = win(t, T_PICK, T_PICK + 0.8);
          if (t > T_PICK) { const h0 = bm.hands[0], h1 = bm.hands[1]; fp = [lerp(floorF[0], (h0[0] + h1[0]) / 2, pk), lerp(floorF[1], (h0[1] + h1[1]) / 2 + 10, pk)]; fr = lerp(70, 0, pk); }
          FB.g.setAttribute("transform", `translate(${r1(fp[0])} ${r1(fp[1])}) rotate(${r1(fr)}) scale(${t > T_FALL ? 0.85 : 1})`);
          FB.cracks.setAttribute("opacity", t > T_CRASH ? 1 : 0);
          HB.setAttribute("opacity", t < T_KNEEL ? 1 : 0);
          const hb = bm.hands[0]; HB.setAttribute("transform", `translate(${r1(hb[0])} ${r1(hb[1] + 10)}) rotate(${r1(70 - 40 * (swing(t, BHITS) + swing(t, [T_OUCH])))})`);
          star.setAttribute("opacity", (win(t, T_OUCH - 0.02, T_OUCH) * (1 - win(t, T_OUCH + 0.2, T_OUCH + 0.5))).toFixed(3));
          star.setAttribute("transform", `translate(${NAIL[0] - 20} ${NAIL[1] + 10}) scale(${(0.8 + 0.6 * sm(t, T_OUCH, T_OUCH + 0.3)).toFixed(3)})`);
          shards.forEach((e, i) => { const q = clamp((t - T_CRASH) / 0.7, 0, 1), a = -Math.PI * (0.1 + 0.8 * (i / 7)); e.setAttribute("opacity", t > T_CRASH ? (q < 1 ? 1 : 0.8).toString() : 0); e.setAttribute("transform", `translate(${r1(floorF[0] + Math.cos(a) * 90 * q)} ${r1(Math.min(G - 4, floorF[1] + Math.sin(a) * 60 * Math.sin(Math.PI * q) + 26 * q))}) rotate(${r1(300 * q * (i % 2 ? 1 : -1))})`); });
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.4 * win(t, T_CRASH, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE HELD IT TOGETHER ALONE.", L3 = "UNTIL IT FELL APART.";
          E("head").innerHTML = `<div>LOVE IS A PICTURE FRAME. #40</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #41 TOMORROW";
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
