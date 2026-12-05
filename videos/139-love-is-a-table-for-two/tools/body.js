        // ---------- "love is a table for two. #39": winner split-screen format. Dining room at night, a small table, two chairs. BOTH SET IT: he brings the plates, she brings the candle and lights it, they sit, cheers, hold hands, heart. ONE SETS IT: she sits on her phone from the start; he brings the plates, lights the candle, sits, raises his glass to nobody, the candle burns down, he blows it out, she leaves. FOLLOW: a silver dish cover drops onto her plate, she lifts it, a red "+ FOLLOW" button underneath, she taps → "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 616, TY = G - 150, SEAT = G - 128, CHM = JX - 135, CHF = JX + 135;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stY = G - Math.sqrt(LEG * LEG - 15 * 15);
        const PLM = [JX - 62, TY], PLF = [JX + 62, TY], GLM = [JX - 96, TY], GLF = [JX + 96, TY], CND = [JX, TY];

        // ---------- beats ----------
        const T_PLACE = 1.9, T_LIGHT = 2.5, T_SIT = 3.2, T_CHEERS = 5.3, T_HAND = 6.2, T_HEART = 7.8;
        const T_RAISE = 4.6, T_LOWER = 6.2, T_BLOW = 8.0, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_LIFT = 14.1, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 900, y: 200, width: 190, height: 220, fill: "#0b1430", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("circle", { cx: 1030, cy: 260, r: 24, fill: "#ece6d2", opacity: warm ? 0.85 : 0.5 }, inner);
          svgEl("path", { d: "M995 200 L995 420 M900 310 L1090 310", stroke: "#2a2a30", "stroke-width": 6 }, inner);
          // picture on the wall
          svgEl("rect", { x: 200, y: 230, width: 120, height: 90, fill: "#2a2418", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          const glow = svgEl("circle", { cx: JX, cy: TY - 40, r: 380, fill: "url(#lampG)", opacity: 0 }, inner);
          // chairs (behind figures)
          const chair = (x, f) => {
            svgEl("path", { d: `M${x - 52 * f} ${SEAT + 12} L${x - 52 * f} ${SEAT - 150}`, stroke: "#000", "stroke-width": 16, "stroke-linecap": "round" }, inner);
            svgEl("path", { d: `M${x - 52 * f} ${SEAT + 12} L${x - 52 * f} ${SEAT - 150}`, stroke: "#5a3e28", "stroke-width": 8, "stroke-linecap": "round" }, inner);
            svgEl("rect", { x: x - 56, y: SEAT + 6, width: 112, height: 14, rx: 4, fill: "#6a4a30", stroke: "#000", "stroke-width": 5 }, inner);
            for (const lx of [x - 48, x + 48]) svgEl("path", { d: `M${lx} ${SEAT + 20} L${lx} ${G}`, stroke: "#3a2818", "stroke-width": 8 }, inner);
          };
          chair(CHM, 1); chair(CHF, -1);
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          // table in front of the legs
          svgEl("rect", { x: JX - 115, y: TY, width: 230, height: 16, rx: 4, fill: "#7a5636", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: `M${JX - 115} ${TY + 8} L${JX + 115} ${TY + 8}`, stroke: warm ? "#e8e0d0" : "#8a8680", "stroke-width": 0 }, inner);
          for (const lx of [JX - 92, JX + 92]) svgEl("rect", { x: lx - 8, y: TY + 16, width: 16, height: G - TY - 16, fill: "#4a3420", stroke: "#000", "stroke-width": 4 }, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, beams, figs, fx, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        // props per panel
        function mkProps(P2) {
          const plate = () => { const g = svgEl("g", { opacity: 0 }, P2.fx); svgEl("ellipse", { cx: 0, cy: -3, rx: 34, ry: 7, fill: "#ecebe4", stroke: "#000", "stroke-width": 4 }, g); return g; };
          const glass = () => { const g = svgEl("g", { opacity: 0 }, P2.fx); svgEl("path", { d: "M-9 -44 L9 -44 L6 -24 Q0 -18 -6 -24 Z", fill: "#c03048", stroke: "#000", "stroke-width": 3 }, g); svgEl("path", { d: "M0 -20 L0 -3 M-8 -2 L8 -2", stroke: "#000", "stroke-width": 3 }, g); return g; };
          const candle = svgEl("g", { opacity: 0 }, P2.fx);
          const wax = svgEl("rect", { x: -7, y: -50, width: 14, height: 50, fill: "#f2eadb", stroke: "#000", "stroke-width": 3 }, candle);
          svgEl("ellipse", { cx: 0, cy: -1, rx: 16, ry: 4, fill: "#c8a040", stroke: "#000", "stroke-width": 3 }, candle);
          const flame = svgEl("path", { d: "M0 -22 Q9 -7 0 2 Q-9 -7 0 -22 Z", fill: "#ffcf4a", stroke: "#ff7a1a", "stroke-width": 2.5, opacity: 0 }, P2.fx);
          const stack = svgEl("g", { opacity: 0 }, P2.fx);
          for (let i = 0; i < 2; i++) svgEl("ellipse", { cx: 0, cy: -3 - i * 6, rx: 30, ry: 6, fill: "#ecebe4", stroke: "#000", "stroke-width": 3 }, stack);
          return { pm: plate(), pf: plate(), gm: glass(), gf: glass(), candle, wax, flame, stack };
        }
        const PT = mkProps(top), PB = mkProps(bot);
        const smokeB = Array.from({ length: 6 }, () => svgEl("circle", { r: 8, fill: "#6a6a70", opacity: 0 }, bot.fx));
        const spark = svgEl("g", { opacity: 0 }, top.fx), sparkB = svgEl("g", { opacity: 0 }, bot.fx);
        for (const sg of [spark, sparkB]) for (let i = 0; i < 6; i++) svgEl("path", { d: `M0 0 L${r1(14 * Math.cos(i * 1.05))} ${r1(14 * Math.sin(i * 1.05))}`, stroke: "#ffd86a", "stroke-width": 3, "stroke-linecap": "round" }, sg);
        const clink = svgEl("g", { opacity: 0 }, top.fx);
        for (let i = 0; i < 5; i++) svgEl("path", { d: `M${r1(10 * Math.cos(-Math.PI / 2 + (i - 2) * 0.5))} ${r1(10 * Math.sin(-Math.PI / 2 + (i - 2) * 0.5))} L${r1(24 * Math.cos(-Math.PI / 2 + (i - 2) * 0.5))} ${r1(24 * Math.sin(-Math.PI / 2 + (i - 2) * 0.5))}`, stroke: "#fff3b0", "stroke-width": 3, "stroke-linecap": "round" }, clink);
        // CTA: dish cover + button on her plate (top)
        const btn = svgEl("g", { opacity: 0 }, top.fx);
        const btnR = svgEl("rect", { x: -50, y: -30, width: 100, height: 26, rx: 13, fill: "#ff3b30", stroke: "#000", "stroke-width": 3 }, btn);
        const btnT = svgEl("text", { x: 0, y: -12, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 14, fill: "#fff", "text-anchor": "middle" }, btn); btnT.textContent = "+ FOLLOW";
        const dome = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("path", { d: "M-40 0 Q-40 -48 0 -50 Q40 -48 40 0 Z", fill: "url(#domeG)", stroke: "#000", "stroke-width": 4 }, dome);
        svgEl("circle", { cx: 0, cy: -54, r: 6, fill: "#d8dce4", stroke: "#000", "stroke-width": 3 }, dome);
        svgEl("path", { d: "M-26 -30 Q-20 -40 -8 -42", fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", opacity: 0.7 }, dome);

        // ---------- poses ----------
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const sitK = (t) => sm(t, T_SIT, T_SIT + 0.8);
        const seated = (x, f, t) => mixPose(standOn(x + 6 * f, f, G), sitPose(x, f), sitK(t));
        function topHim(t) {
          const st = seated(CHM, 1, t);
          const carry = 1 - win(t, T_PLACE - 0.4, T_PLACE);
          reachTo(st, carry, [CHM + 52, stY - 64]);
          const pl = hold(t, T_PLACE - 0.5, T_PLACE + 0.3, 0.3); reachTo(st, pl, [PLM[0] - 6, TY - 12]); st.torso += 18 * pl;
          const ch = hold(t, T_RAISE, T_CHEERS + 0.6, 0.4); reachTo(st, ch, [JX - 22, TY - 70]); st.torso += 22 * ch;
          const hd = win(t, T_HAND, T_HAND + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.5)); reachTo(st, hd, [JX - 10, TY - 14]); st.torso += 26 * hd;
          st.head = lerp(st.head, -10, hold(t, T_HEART - 0.3, T_CTA, 0.4));
          return st;
        }
        function topHer(t) {
          const st = seated(CHF, -1, t);
          const carry = 1 - win(t, T_PLACE - 0.3, T_PLACE + 0.1);
          reachTo(st, carry, [CHF - 52, stY - 64]);
          const pl = hold(t, T_PLACE - 0.4, T_PLACE + 0.3, 0.3); reachTo(st, pl, [CND[0] + 10, TY - 20]); st.torso += 18 * pl;
          const lt = hold(t, T_LIGHT - 0.3, T_LIGHT + 0.3, 0.2); reachTo(st, lt, [CND[0] + 14, TY - 56], "b"); st.torso += 18 * lt;
          const ch = hold(t, T_RAISE, T_CHEERS + 0.6, 0.4); reachTo(st, ch, [JX + 22, TY - 70]); st.torso += 22 * ch;
          const hd = win(t, T_HAND, T_HAND + 0.6) * (1 - win(t, T_CTA, T_CTA + 0.5)); reachTo(st, hd, [JX + 10, TY - 14]); st.torso += 26 * hd;
          st.head = lerp(st.head, -10, hold(t, T_HEART - 0.3, T_CTA, 0.4));
          const lf = hold(t, T_LIFT - 0.5, DUR, 0.4); reachTo(st, lf, domePos(t, true), "b"); st.torso += 16 * lf;
          const tp = hold(t, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [PLF[0] + 6, TY - 22 + 5 * win(t, T_TAP - 0.08, T_TAP)]); st.torso += 22 * tp;
          return st;
        }
        function botHim(t) {
          const st = seated(CHM, 1, t);
          const carry = 1 - win(t, T_PLACE - 0.4, T_PLACE);
          reachTo(st, carry, [CHM + 52, stY - 64]); reachTo(st, carry, [CHM + 40, stY - 40], "b");
          const pl = hold(t, T_PLACE - 0.5, T_PLACE + 0.3, 0.3); reachTo(st, pl, [PLM[0] - 6, TY - 12]); reachTo(st, pl, [CND[0] - 10, TY - 20], "b"); st.torso += 22 * pl;
          const lt = hold(t, T_LIGHT - 0.3, T_LIGHT + 0.3, 0.2); reachTo(st, lt, [CND[0] - 14, TY - 56], "b"); st.torso += 22 * lt;
          const ch = hold(t, T_RAISE, T_LOWER, 0.4); reachTo(st, ch, [JX - 22, TY - 70]); st.torso += 22 * ch;
          st.head = lerp(st.head, 16, win(t, T_LOWER - 0.3, T_LOWER + 0.3));
          const bl = hold(t, T_BLOW - 0.4, T_BLOW + 0.5, 0.3); st.torso += 26 * bl;
          st.head = lerp(st.head, 26, win(t, T_BLOW + 0.5, T_BLOW + 1.2));
          return st;
        }
        const botSheX = (t) => lerp(CHF, 1450, sm(t, T_WALK, T_GONE));
        function botHer(t) {
          let st;
          if (t < T_UP) st = sitPose(CHF, -1);
          else if (t < T_WALK) st = mixPose(sitPose(CHF, -1), standOn(CHF + 20, 1, G), sm(t, T_UP, T_WALK));
          else st = walkPose(botSheX(t), 1, t, T_WALK);
          st.head = 24;
          const f = t < T_UP + 0.3 ? -1 : 1;
          reachTo(st, 1, [st.hx + 40 * f, st.hy - 108], "b");
          reachTo(st, 1, [st.hx + 32 * f, st.hy - 98], "a");
          return st;
        }
        const domePos = (t, hand) => { const dq = sm(t, T_TAG, T_TAG + 0.5), lq = sm(t, T_LIFT, T_LIFT + 0.5); return [PLF[0] + 40 * lq, lerp(PY0 - 80, TY - 4, dq < 1 ? Math.pow(dq, 2) : 1) - 70 * lq - (hand ? 56 : 0)]; };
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
        topT.textContent = "BOTH SET IT"; botT.textContent = "ONE SETS IT";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE BRINGS THE PLATES"], [T_PLACE, "SHE BRINGS THE LIGHT"], [T_SIT + 0.2, "THEY SIT TOGETHER"], [T_CHEERS, "CHEERS", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE BRINGS THE PLATES"], [T_PLACE, "AND THE LIGHT"], [T_SIT + 0.2, "SHE'S ON HER PHONE", "#ff3b30"], [T_LOWER, "THE CANDLE BURNS DOWN"], [T_BLOW, "HE BLOWS IT OUT", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [JX + 30, 500], CS = [540, 1080], ZK = 1.75;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        const place = (el, p, on) => { el.setAttribute("opacity", on ? 1 : 0); el.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])})`); };
        function drawProps(P, t, mHand, fHand, candleH, flameOn, bottom) {
          const placed = t > T_PLACE;
          place(P.pm, PLM, placed); place(P.pf, PLF, placed); place(P.gm, GLM, placed); place(P.gf, GLF, placed);
          place(P.stack, [mHand[0], mHand[1] + 6], !placed);
          const cp = placed ? CND : [fHand[0], fHand[1] + 4];
          place(P.candle, cp, true);
          P.wax.setAttribute("y", r1(-candleH)); P.wax.setAttribute("height", r1(candleH));
          P.flame.setAttribute("opacity", flameOn ? 1 : 0);
          P.flame.setAttribute("transform", `translate(${r1(cp[0])} ${r1(cp[1] - candleH - 4)}) scale(${(0.9 + 0.15 * Math.sin(t * 23)).toFixed(3)} ${(1 + 0.2 * Math.sin(t * 17 + 1)).toFixed(3)})`);
        }

        function render(t) {
          // ---- top
          const mp = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          drawProps(PT, t, mp.hands[0], hp.hands[0], 50, t > T_LIGHT, false);
          // glasses follow hands during cheers
          const chq = hold(t, T_RAISE, T_CHEERS + 0.6, 0.4);
          if (chq > 0.05) { place(PT.gm, [lerp(GLM[0], mp.hands[0][0], chq), lerp(GLM[1], mp.hands[0][1] + 20, chq)], true); place(PT.gf, [lerp(GLF[0], hp.hands[0][0], chq), lerp(GLF[1], hp.hands[0][1] + 20, chq)], true); }
          clink.setAttribute("opacity", (win(t, T_CHEERS - 0.05, T_CHEERS) * (1 - win(t, T_CHEERS + 0.1, T_CHEERS + 0.5))).toFixed(3));
          clink.setAttribute("transform", `translate(${JX} ${TY - 108})`);
          spark.setAttribute("opacity", win(t, T_LIGHT - 0.1, T_LIGHT) * (1 - win(t, T_LIGHT + 0.1, T_LIGHT + 0.3)));
          spark.setAttribute("transform", `translate(${CND[0]} ${TY - 56})`);
          top.glow.setAttribute("opacity", (0.8 * sm(t, T_LIGHT, T_LIGHT + 1.0) * (0.92 + 0.08 * Math.sin(t * 9))).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 230},${G} ${JX - 230},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(TY - 190 - 10 * hq)}) scale(${(backOut(hq) * 1.4).toFixed(3)})`);
          // dome + button
          const dp = domePos(t, false), tapped = t > T_TAP;
          dome.setAttribute("opacity", t > T_TAG ? 1 : 0);
          dome.setAttribute("transform", `translate(${r1(dp[0])} ${r1(dp[1])}) rotate(${r1(18 * sm(t, T_LIFT, T_LIFT + 0.5))})`);
          btn.setAttribute("opacity", t > T_TAG + 0.5 ? 1 : 0);
          const pk = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          btn.setAttribute("transform", `translate(${PLF[0]} ${TY}) scale(${(1.3 * pk).toFixed(3)})`);
          btnT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; btnT.setAttribute("font-size", tapped ? 11.5 : 14);
          btnR.setAttribute("fill", tapped ? "#ff3b30" : "#ffffff"); btnT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(PLF[0] + Math.cos(a) * 150 * Math.sqrt(q))} ${r1(TY - 40 + Math.sin(a) * 90 * Math.sqrt(q) - 50 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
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
          const ch = lerp(50, 10, sm(t, T_LIGHT, T_BLOW));
          drawProps(PB, t, bm.hands[0], bm.hands[1], ch, t > T_LIGHT && t < T_BLOW + 0.1, true);
          const bq = hold(t, T_RAISE, T_LOWER, 0.4);
          if (bq > 0.05) place(PB.gm, [lerp(GLM[0], bm.hands[0][0], bq), lerp(GLM[1], bm.hands[0][1] + 20, bq)], true);
          sparkB.setAttribute("opacity", win(t, T_LIGHT - 0.1, T_LIGHT) * (1 - win(t, T_LIGHT + 0.1, T_LIGHT + 0.3)));
          sparkB.setAttribute("transform", `translate(${CND[0]} ${TY - 56})`);
          bot.glow.setAttribute("opacity", (0.45 * sm(t, T_LIGHT, T_LIGHT + 1.0) * (1 - sm(t, T_BLOW, T_BLOW + 0.3)) * lerp(1, 0.6, sm(t, T_LIGHT, T_BLOW))).toFixed(3));
          smokeB.forEach((c, i) => { const t0 = T_BLOW + 0.1 + i * 0.25, q = clamp((t - t0) / 2.0, 0, 1); c.setAttribute("opacity", t > t0 && q < 1 ? (0.5 * Math.sin(Math.PI * q)).toFixed(3) : 0); c.setAttribute("cx", r1(CND[0] + 14 * Math.sin(q * 5 + i))); c.setAttribute("cy", r1(TY - 14 - q * 200)); c.setAttribute("r", r1(6 + 16 * q)); });
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.4 * win(t, T_BLOW, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE SET IT FOR TWO.", L3 = "ONLY ONE OF THEM SHOWED UP.";
          E("head").innerHTML = `<div>LOVE IS A TABLE FOR TWO. #39</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #40 TOMORROW";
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
