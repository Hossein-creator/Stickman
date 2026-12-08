        // ---------- "love is a jacket. #44": winner split-screen format. Winter night, snow, a street lamp. BOTH SHARE IT: she shivers, he takes off his jacket and puts it on her shoulders; then she opens it and pulls him in under it too, warm glow, heart. ONE SHARES IT: same give; now he stands in the snow in his shirt, shivering; she's on her phone and doesn't notice; she walks away wearing his jacket; snow settles on his head. FOLLOW: a "+ FOLLOW" pin pops onto the shared jacket, she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, XH = 480, XS = 720, LX = 1010;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- beats ----------
        const T_OFF = 1.4, T_ON = 2.2, T_PUT = 3.0, T_OPEN = 4.2, T_STEP = 4.5, T_SHARE = 5.2, T_GLOW = 5.8, T_HEART = 7.2;
        const T_COLD = 3.4, T_ASK = 4.6, T_TAKE = 6.0, T_SAD = 7.0, T_UP = 8.6, T_WALK = 9.2, T_GONE = 11.0;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.1, T_CLICK = 13.6, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#skyG)" }, inner);
          // far houses
          for (const [x, w, h] of [[40, 160, 220], [220, 120, 170], [360, 180, 250], [800, 150, 190], [1080, 160, 230]]) {
            svgEl("rect", { x, y: G - h, width: w, height: h, fill: "#0d111c", stroke: "#000", "stroke-width": 4 }, inner);
            svgEl("rect", { x: x + w / 2 - 18, y: G - h + 40, width: 36, height: 30, fill: warm ? "#f6c46a" : "#4a4434", opacity: 0.8 }, inner);
          }
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#d8dde6" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          // street lamp
          svgEl("rect", { x: LX - 6, y: 250, width: 12, height: G - 250, fill: "#1c1c22", stroke: "#000", "stroke-width": 4 }, inner);
          svgEl("path", { d: `M${LX} 250 L${LX - 60} 250`, stroke: "#1c1c22", "stroke-width": 10 }, inner);
          svgEl("path", { d: `M${LX - 86} 270 L${LX - 34} 270 L${LX - 46} 246 L${LX - 74} 246 Z`, fill: warm ? "#ffe3a0" : "#6a6450", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("polygon", { points: `${LX - 80},270 ${LX - 40},270 ${LX + 90},${G} ${LX - 210},${G}`, fill: "#fff2c8", opacity: warm ? 0.08 : 0.03 }, inner);
          const glow = svgEl("circle", { cx: 600, cy: 470, r: 330, fill: "url(#lampG)", opacity: 0 }, inner);
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const jk = svgEl("g", {}, inner);
          const jacket = svgEl("path", { fill: warm ? "#a8322a" : "#5a3a36", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, jk);
          const lapel = svgEl("path", { fill: "none", stroke: "#000", "stroke-width": 4, "stroke-linecap": "round" }, jk);
          const fx = svgEl("g", {}, inner);
          const flakes = Array.from({ length: 70 }, (_, i) => svgEl("circle", { r: 2 + (i % 3), fill: "#fff", opacity: warm ? 0.85 : 0.6 }, fx));
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, beams, figs, jacket, lapel, fx, flakes, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        const shOf = (fp) => { const dx = fp.head[0] - fp.hip[0], dy = fp.head[1] - fp.hip[1], L = Math.hypot(dx, dy); return [fp.hip[0] + dx / L * 116, fp.hip[1] + dy / L * 116]; };
        // jacket between two shoulder points a (left) and b (right), hem at hip height
        function drawJacket(P2, a, b, hipY, o = 1, held = null) {
          if (held) { // folded over a hand
            const [x, y] = held;
            P2.jacket.setAttribute("d", `M${r1(x - 30)} ${r1(y - 8)} L${r1(x + 30)} ${r1(y - 8)} L${r1(x + 24)} ${r1(y + 70)} L${r1(x - 24)} ${r1(y + 70)} Z`);
            P2.lapel.setAttribute("d", `M${r1(x)} ${r1(y - 4)} L${r1(x)} ${r1(y + 66)}`);
          } else {
            const hy = hipY + 8;
            P2.jacket.setAttribute("d", `M${r1(a[0] - 26)} ${r1(a[1] - 4)} L${r1(a[0] - 8)} ${r1(a[1] - 12)} L${r1(b[0] + 8)} ${r1(b[1] - 12)} L${r1(b[0] + 26)} ${r1(b[1] - 4)} L${r1(b[0] + 34)} ${r1(hy)} L${r1(a[0] - 34)} ${r1(hy)} Z`);
            const m = (a[0] + b[0]) / 2;
            P2.lapel.setAttribute("d", `M${r1(a[0] - 8)} ${r1(a[1] - 10)} L${r1(m - 8)} ${r1(a[1] + 44)} M${r1(b[0] + 8)} ${r1(b[1] - 10)} L${r1(m + 8)} ${r1(b[1] + 44)}`);
          }
          P2.jacket.setAttribute("opacity", o); P2.lapel.setAttribute("opacity", o);
        }
        const standAt = (x, f) => standOn(x, f, G);
        const shiver = (st, t, k) => { st.hx += 2.2 * k * Math.sin(t * 60); reachTo(st, k, [st.hx + 22 * (st.ax > st.hx ? 1 : -1), st.hy - 96]); reachTo(st, k, [st.hx + 10 * (st.ax > st.hx ? 1 : -1), st.hy - 84], "b"); st.head = lerp(st.head, 12, k); return st; };
        // the give (same in both panels): he takes it off, holds it, drapes it on her
        const giveK = (t) => hold(t, T_OFF - 0.3, T_PUT + 0.2, 0.3);
        function giveHim(st, t) {
          const k = giveK(t);
          const toHer = sm(t, T_ON, T_PUT);
          reachTo(st, k, [lerp(st.hx + 40, XS - 10, toHer), lerp(st.hy - 80, st.hy - 116, toHer)]);
          reachTo(st, k, [lerp(st.hx + 30, XS + 20, toHer), lerp(st.hy - 70, st.hy - 116, toHer)], "b");
          st.torso += 8 * toHer * k;
          return st;
        }
        const heldPos = (t, hp) => hp.hands[0];
        const topHimX = (t) => lerp(XH, XS - 86, sm(t, T_STEP, T_SHARE));
        function topHim(t) {
          const st = standAt(topHimX(t), 1);
          giveHim(st, t);
          shiver(st, t, hold(t, T_PUT + 0.2, T_SHARE, 0.3) * 0.6);
          const sk = win(t, T_SHARE - 0.3, T_SHARE + 0.2) * (1 - win(t, T_CTA, T_CTA + 0.4));
          reachTo(st, sk, [XS + 40, G - 270], "b"); st.head = lerp(st.head, -8, sk);
          st.head = lerp(st.head, -16, win(t, T_GLOW, T_GLOW + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          return st;
        }
        function topHer(t) {
          const st = standAt(XS, -1);
          shiver(st, t, 1 - sm(t, T_PUT - 0.2, T_PUT + 0.3));
          const ok = hold(t, T_OPEN, T_SHARE + 0.3, 0.35); reachTo(st, ok, [XS - 120, G - 230]); st.head = lerp(st.head, 6, ok);
          const sk = win(t, T_SHARE, T_SHARE + 0.3) * (1 - win(t, T_CTA, T_CTA + 0.4)); reachTo(st, sk, [XS - 40, G - 200]);
          st.head = lerp(st.head, -16, win(t, T_GLOW, T_GLOW + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5)));
          const tp = hold(t, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [TAGP[0] + 10, TAGP[1] + 6 + 4 * win(t, T_TAP - 0.08, T_TAP)]);
          return st;
        }
        const TAGP = [XS - 43, G - 230];
        function botHim(t) {
          const st = standAt(XH, 1);
          giveHim(st, t);
          const ck = sm(t, T_COLD - 0.3, T_COLD + 0.3);
          shiver(st, t, ck);
          st.head = lerp(st.head, -4, hold(t, T_ASK, T_TAKE + 0.6, 0.4));
          st.head = lerp(st.head, 26, win(t, T_SAD, T_SAD + 0.8) * (1 - win(t, T_WALK, T_WALK + 0.6)));
          st.head = lerp(st.head, 6, win(t, T_WALK + 0.6, T_WALK + 1.2));
          return st;
        }
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const botSheX = (t) => lerp(XS, 1480, sm(t, T_WALK, T_GONE));
        function botHer(t) {
          let st = t < T_WALK ? standAt(XS, t < T_UP ? -1 : 1) : walkPose(botSheX(t), 1, t, T_WALK);
          shiver(st, t, 1 - sm(t, T_PUT - 0.2, T_PUT + 0.3));
          const pk = sm(t, T_PUT + 0.2, T_PUT + 0.6);
          const f = t < T_UP ? -1 : 1;
          reachTo(st, pk, [st.hx + 40 * f, st.hy - 108], "b"); st.head = lerp(st.head, 24, pk);
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4, opacity: 0 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0 }, bot.fx);
        const snowCap = svgEl("path", { fill: "#fff", stroke: "#000", "stroke-width": 3, opacity: 0 }, bot.fx);
        const breath = [top, bot].map((P2) => Array.from({ length: 3 }, () => svgEl("circle", { r: 8, fill: "#e8eef8", opacity: 0 }, P2.fx)));
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        // FOLLOW pin on the jacket
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        const tR = svgEl("rect", { x: -48, y: -14, width: 96, height: 28, rx: 14, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3.5 }, tag);
        svgEl("circle", { cx: -38, cy: 0, r: 3, fill: "#c8c8c8", stroke: "#000", "stroke-width": 1.5 }, tag);
        const tT = svgEl("text", { x: 4, y: 5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 13, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH SHARE IT"; botL.textContent = "ONE SHARES IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "SHE'S COLD"], [T_OFF, "HE GIVES HER HIS JACKET"], [T_OPEN, "SHE PULLS HIM IN"], [T_GLOW, "WARM. TOGETHER.", "#ff6a60"]];
        const BOTSEQ = [[0.05, "SHE'S COLD"], [T_OFF, "HE GIVES HER HIS JACKET"], [T_ASK, "NOW HE'S COLD", "#ff3b30"], [T_TAKE, "SHE DOESN'T NOTICE", "#ff3b30"], [T_WALK, "SHE WALKS AWAY IN IT", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [XS - 50, G - 230], CS = [540, 1120], ZK = 2.0;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        const snow = (P2, t, sp) => P2.flakes.forEach((e, i) => { const y = PY0 + ((t * (40 + (i % 5) * 9) * sp + i * 71) % (G - PY0 + 20)); e.setAttribute("cx", r1(((i * 97) % PW) + 18 * Math.sin(t * 1.3 + i))); e.setAttribute("cy", r1(y)); });
        const puff = (arr, hp, f, t, k) => arr.forEach((c, j) => { const q = ((t * 0.9 + j / 3) % 1); c.setAttribute("opacity", (k * 0.5 * (1 - q)).toFixed(3)); c.setAttribute("cx", r1(hp.head[0] + f * (30 + 40 * q))); c.setAttribute("cy", r1(hp.head[1] + 6 - 20 * q)); c.setAttribute("r", r1(5 + 12 * q)); });
        // jacket state machine: on him → in his hands → on her → (top) shared
        function jacketFor(P2, t, hm, hr, shared) {
          const sh = shOf(hm), sr = shOf(hr);
          if (t < T_OFF + 0.4) drawJacket(P2, sh, sh, hm.hip[1]);
          else if (t < T_PUT - 0.1) { const hd = [(hm.hands[0][0] + hm.hands[1][0]) / 2, (hm.hands[0][1] + hm.hands[1][1]) / 2]; drawJacket(P2, 0, 0, 0, 1, hd); }
          else if (!shared || t < T_SHARE - 0.3) drawJacket(P2, sr, sr, hr.hip[1]);
          else { const q = sm(t, T_SHARE - 0.3, T_SHARE + 0.2); drawJacket(P2, [lerp(sr[0], sh[0], q), lerp(sr[1], sh[1], q)], sr, Math.max(hr.hip[1], hm.hip[1])); }
        }

        function render(t) {
          snow(top, t, 1); snow(bot, t, 1.15);
          // ---- top
          const hm = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          jacketFor(top, t, hm, hp, true);
          puff(breath[0], hp, -1, t, 1 - sm(t, T_PUT, T_PUT + 0.6));
          top.glow.setAttribute("opacity", (0.9 * sm(t, T_SHARE, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${XS - 120},${PY0} ${XS},${PY0} ${XS + 200},${G} ${XS - 320},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${XS - 43} ${r1(G - 390 - 10 * hq)}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          // FOLLOW pin pops onto the jacket
          const tapped = t > T_TAP;
          const dq = sm(t, T_TAG, T_CLICK);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : backOut(dq);
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tag.setAttribute("transform", `translate(${TAGP[0]} ${TAGP[1]}) scale(${pb.toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 10.5 : 13);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * (110 + 110 * Math.sqrt(q)))} ${r1(TAGP[1] + 30 + Math.sin(a) * (30 + 50 * Math.sqrt(q)) - 20 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topL, topS, botL, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          const bm = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const bfc = t < T_UP ? -1 : 1;
          const br = drawFig(BF.her, livePose(botHer, t, 0.9), bfc);
          BF.bun.setAttribute("cx", r1(br.head[0] - 25 * bfc)); BF.bun.setAttribute("cy", r1(br.head[1] - 16));
          jacketFor(bot, t, bm, br, false);
          puff(breath[1], t < T_COLD ? br : bm, t < T_COLD ? -1 : 1, t, t < T_PUT ? 1 : sm(t, T_COLD, T_COLD + 0.5));
          const pq = sm(t, T_PUT + 0.3, T_PUT + 0.6) * (botSheX(t) > 1300 ? 0 : 1), ph = br.hands[1];
          phone.setAttribute("opacity", pq); phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (pq * (0.75 + 0.15 * Math.sin(t * 5))).toFixed(3));
          const cq = sm(t, T_SAD, T_GONE + 1.5);
          snowCap.setAttribute("d", `M${r1(bm.head[0] - 28)} ${r1(bm.head[1] - 12)} Q${r1(bm.head[0])} ${r1(bm.head[1] - 34 - 14 * cq)} ${r1(bm.head[0] + 28)} ${r1(bm.head[1] - 12)} Z`);
          snowCap.setAttribute("opacity", (cq > 0.02 ? 1 : 0)); snowCap.setAttribute("transform", `translate(${r1(bm.head[0] * (1 - cq))} ${r1(bm.head[1] * (1 - cq))}) scale(${cq.toFixed(3)})`);
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE GAVE HER HIS JACKET.", L3 = "SHE NEVER ASKED IF HE WAS COLD.";
          E("head").innerHTML = `<div>LOVE IS A JACKET. #44</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #45 TOMORROW";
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
