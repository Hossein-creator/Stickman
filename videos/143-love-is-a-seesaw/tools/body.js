        // ---------- "love is a seesaw. #41": winner split-screen format. Playground at dusk, a seesaw. BOTH RIDE IT: he and she on each end, they fly up and down laughing, then hold it level together, heart. ONE RIDES IT: he sits on his end, stuck on the ground, the other seat empty up in the air; she sits on the bench on her phone. He pushes off, the plank lifts a little and drops back. Again. Nothing. He looks at her, she doesn't look up, she leaves; he stays down. FOLLOW: the seesaw tips towards her, a "+ FOLLOW" pill slides down the plank to her hands, she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, PIV = G - 60, HL = 250, CSX = JX + 470, CSEAT = G - 96;
        const TMAX = 12.5;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- beats ----------
        const T_GO = 0.6, T_STOP = 5.6, T_LEVEL = 6.4, T_HEART = 7.6;
        const PUSHES = [1.6, 3.2], T_LOOK = 4.4, T_SAD = 6.0, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.1, T_SLID = 13.9, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: warm ? "url(#duskG)" : "url(#wallG)" }, inner);
          if (warm) svgEl("circle", { cx: 980, cy: 260, r: 54, fill: "#ffcf8a", opacity: 0.75 }, inner);
          else svgEl("circle", { cx: 980, cy: 240, r: 40, fill: "#9aa4b8", opacity: 0.3 }, inner);
          // trees + fence
          for (const [x, r] of [[110, 120], [300, 90], [1180, 110]]) {
            svgEl("rect", { x: x - 12, y: G - 200, width: 24, height: 200, fill: warm ? "#3a2a24" : "#202024", stroke: "#000", "stroke-width": 5 }, inner);
            svgEl("circle", { cx: x, cy: G - 230, r, fill: warm ? "#2e4a3a" : "#1e2624", stroke: "#000", "stroke-width": 6 }, inner);
          }
          for (let x = 0; x < PW; x += 46) svgEl("path", { d: `M${x} ${G} L${x} ${G - 70}`, stroke: warm ? "#5a4a50" : "#2a2a30", "stroke-width": 6 }, inner);
          svgEl("path", { d: `M0 ${G - 56} L${PW} ${G - 56} M0 ${G - 22} L${PW} ${G - 22}`, stroke: warm ? "#5a4a50" : "#2a2a30", "stroke-width": 6 }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: warm ? "#2a2018" : "#14120f" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          const glow = svgEl("circle", { cx: JX, cy: 420, r: 480, fill: "url(#lampG)", opacity: warm ? 0.45 : 0.08 }, inner);
          // bench right
          svgEl("rect", { x: CSX - 110, y: CSEAT - 74, width: 220, height: 14, rx: 4, fill: warm ? "#7a5236" : "#3e3228", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("rect", { x: CSX - 120, y: CSEAT, width: 240, height: 16, rx: 4, fill: warm ? "#8a5e3e" : "#46382c", stroke: "#000", "stroke-width": 5 }, inner);
          for (const lx of [CSX - 100, CSX + 100]) svgEl("rect", { x: lx - 6, y: CSEAT + 16, width: 12, height: G - CSEAT - 16, fill: "#2a2a2e", stroke: "#000", "stroke-width": 3 }, inner);
          // seesaw pivot
          svgEl("path", { d: `M${JX - 40} ${G} L${JX} ${PIV} L${JX + 40} ${G} Z`, fill: warm ? "#d84a3a" : "#5a3a36", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const plank = svgEl("g", {}, inner);
          svgEl("rect", { x: -HL - 14, y: -12, width: 2 * HL + 28, height: 16, rx: 6, fill: warm ? "#e8b84a" : "#6a5a3a", stroke: "#000", "stroke-width": 6 }, plank);
          for (const sx of [-1, 1]) {
            svgEl("rect", { x: sx * HL - 30, y: -22, width: 60, height: 12, rx: 5, fill: warm ? "#c83a30" : "#4a3430", stroke: "#000", "stroke-width": 5 }, plank);
            svgEl("path", { d: `M${sx * (HL - 52)} -10 L${sx * (HL - 52)} -58 M${sx * (HL - 52) - 14} -58 L${sx * (HL - 52) + 14} -58`, stroke: "#222", "stroke-width": 7, "stroke-linecap": "round" }, plank);
          }
          svgEl("circle", { cx: JX, cy: PIV, r: 8, fill: "#888", stroke: "#000", "stroke-width": 3 }, inner);
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, plank, beams, figs, fx, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);
        // plank point (local px,py) → panel coords
        const PT = (th, px, py) => { const a = (th * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [JX + px * c - py * s, PIV + px * s + py * c]; };

        // tilt: positive = right end (her) down
        function thTop(t) {
          const env = sm(t, T_GO - 0.2, T_GO + 0.6) * (1 - sm(t, T_STOP, T_LEVEL));
          let th = TMAX * Math.sin((2 * Math.PI * (t - T_GO)) / 1.9) * env;
          if (t < T_GO) th = -TMAX * (1 - sm(t, 0, T_GO)) * 0.0;
          th += 8 * sm(t, T_CTA - 0.2, T_CTA + 0.5);
          return th;
        }
        const bump = (t, ts) => { let v = 0; for (const p of ts) v = Math.max(v, Math.sin(Math.PI * clamp((t - p) / 0.7, 0, 1))); return v; };
        const thBot = (t) => -TMAX + 5 * bump(t, PUSHES);

        // ---------- riders ----------
        function rider(th, side, t, ph) {
          const f = side < 0 ? 1 : -1;
          const seat = PT(th, side * HL, -24), hand = PT(th, side * (HL - 52), -60);
          const st = base({ hx: seat[0], hy: seat[1] - 4, torso: 6, head: 4, ax: seat[0] + 58 * f, ay: Math.min(G, seat[1] + 132), bx: seat[0] + 36 * f, by: Math.min(G, seat[1] + 140) });
          reachTo(st, 1, [hand[0] - 4 * f, hand[1] + 2]); reachTo(st, 1, [hand[0] + 4 * f, hand[1] + 8], "b");
          return st;
        }
        function topHim(t) {
          const th = thTop(t), st = rider(th, -1, t);
          const fly = hold(t, T_GO + 0.4, T_STOP + 0.4, 0.4);
          st.head = lerp(st.head, -16 + 6 * Math.sin(t * 9), fly);
          st.head = lerp(st.head, -10, win(t, T_LEVEL, T_LEVEL + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.4)));
          st.head = lerp(st.head, -22, win(t, T_HEART, T_HEART + 0.4) * (1 - win(t, T_CTA, T_CTA + 0.4)));
          return st;
        }
        function topHer(t) {
          const th = thTop(t), st = rider(th, 1, t);
          const fly = hold(t, T_GO + 0.4, T_STOP + 0.4, 0.4);
          st.head = lerp(st.head, -16 + 6 * Math.sin(t * 9 + 1), fly);
          st.head = lerp(st.head, -10, win(t, T_LEVEL, T_LEVEL + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.4)));
          st.head = lerp(st.head, -22, win(t, T_HEART, T_HEART + 0.4) * (1 - win(t, T_CTA, T_CTA + 0.4)));
          // CTA: look at the pill, tap it
          st.head = lerp(st.head, 16, win(t, T_SLID - 0.4, T_SLID));
          const tp = hold(t, T_TAP - 0.45, T_TAP + 0.4, 0.25), pp = pillAt(T_SLID);
          reachTo(st, tp, [pp[0] + 10, pp[1] - 14 + 5 * win(t, T_TAP - 0.08, T_TAP)]);
          return st;
        }
        function botHim(t) {
          const th = thBot(t), st = rider(th, -1, t);
          // pushing off: legs straighten
          const pu = bump(t, PUSHES); st.ax += 10 * pu; st.torso -= 6 * pu; st.head = lerp(st.head, -14, pu);
          st.head = lerp(st.head, -4, hold(t, T_LOOK, T_SAD, 0.3));
          st.head = lerp(st.head, 30, win(t, T_SAD, T_SAD + 0.8)); st.torso += 10 * win(t, T_SAD, T_SAD + 0.8);
          st.head = lerp(st.head, 0, hold(t, T_WALK, T_WALK + 1.4, 0.3));
          return st;
        }
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const botSheX = (t) => lerp(CSX, 1450, sm(t, T_WALK, T_GONE));
        const sitB = () => base({ hx: CSX, hy: CSEAT - 6, torso: 8, head: 26, ax: CSX - 66, ay: G, bx: CSX - 48, by: G });
        function botHer(t) {
          let st;
          if (t < T_UP) st = sitB();
          else if (t < T_WALK) st = mixPose(sitB(), standOn(CSX + 10, 1, G), sm(t, T_UP, T_WALK));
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
        const laughs = Array.from({ length: 4 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff6a60", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const dust = Array.from({ length: 6 }, () => svgEl("circle", { r: 7, fill: "#4a4038", opacity: 0 }, bot.fx));
        // FOLLOW pill on the plank
        const pill = svgEl("g", { opacity: 0 }, top.fx);
        const pR = svgEl("rect", { x: -48, y: -17, width: 96, height: 34, rx: 17, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4 }, pill);
        const pT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#ff3b30", "text-anchor": "middle" }, pill);
        pT.textContent = "+ FOLLOW";
        function pillAt(t) {
          const q = sm(t, T_TAG + 0.2, T_SLID);
          const px = lerp(-HL + 100, HL - 110, q * q);
          return PT(thTop(t), px, -34);
        }

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topT = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botT = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topT.textContent = "BOTH RIDE IT"; botT.textContent = "ONE RIDES IT";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE PUSHES"], [1.4, "SHE PUSHES"], [2.8, "THEY FLY"], [T_LEVEL, "THEY FIND THE BALANCE", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE SITS DOWN"], [PUSHES[0] - 0.2, "HE PUSHES OFF"], [PUSHES[1] + 0.3, "NOTHING MOVES", "#ff3b30"], [T_LOOK, "SHE DOESN'T LOOK UP", "#ff3b30"], [T_WALK, "HE STAYS DOWN", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [JX + 110, 590], CS = [540, 1120], ZK = 2.0;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        function render(t) {
          // ---- top
          const th = thTop(t);
          top.plank.setAttribute("transform", `translate(${JX} ${PIV}) rotate(${th.toFixed(2)})`);
          const mp = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          laughs.forEach((e, i) => { const tt = T_GO + 0.8 + i * 1.1, q = clamp((t - tt) / 0.9, 0, 1), hd = i % 2 ? hp.head : mp.head; e.setAttribute("opacity", t > tt && q < 1 && t < T_STOP + 0.5 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(hd[0] + (i % 2 ? -20 : 20))} ${r1(hd[1] - 50 - 50 * q)}) scale(${(0.8 + 0.4 * q).toFixed(2)})`); });
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(PIV - 240 - 10 * hq)}) scale(${(backOut(hq) * 1.6).toFixed(3)})`);
          // FOLLOW pill slides down to her
          const tapped = t > T_TAP;
          const pp = pillAt(t);
          const pin = sm(t, T_TAG - 0.1, T_TAG + 0.3);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          pill.setAttribute("opacity", pin.toFixed(3));
          pill.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1])}) rotate(${th.toFixed(2)}) scale(${(backOut(pin) * pb).toFixed(3)})`);
          pT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; pT.setAttribute("font-size", tapped ? 12 : 15);
          pR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); pT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          const p1 = pillAt(T_SLID);
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(p1[0] + Math.cos(a) * 140 * Math.sqrt(q))} ${r1(p1[1] + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          const tb = thBot(t);
          bot.plank.setAttribute("transform", `translate(${JX} ${PIV}) rotate(${tb.toFixed(2)})`);
          drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const bf = t < T_UP + 0.3 ? -1 : 1;
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), bf);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25 * bf)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          dust.forEach((e, i) => { let o = 0, x = 0, y = 0; for (const p of PUSHES) { const q = clamp((t - p - 0.55) / 0.6, 0, 1); if (t > p + 0.55 && q < 1) { o = 0.7 * (1 - q); x = JX - HL + (i - 2.5) * 18 * (1 + q); y = G - 8 - 30 * q * (1 + (i % 2)); } } e.setAttribute("opacity", o.toFixed(3)); e.setAttribute("cx", r1(x)); e.setAttribute("cy", r1(y)); });
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE KEPT PUSHING OFF.", L3 = "SHE NEVER SAT ON THE OTHER SIDE.";
          E("head").innerHTML = `<div>LOVE IS A SEESAW. #41</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #42 TOMORROW";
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
