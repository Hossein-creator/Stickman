        // ---------- "love is a hammock. part 2" (sequel of hit 119, new rules 2026-12-10, 13 s): two trees at dusk. BOTH HOLD ON: both ends tied, they sit in it together, it swings, heart. ONE KEEPS UNTYING: from second 0 she unties her end, it drops; he picks it up and ties it back; she unties it again; he ties it again and finally sits in it; she unties it, he falls, she walks away. FOLLOW (≤1.5 s): fireflies gather into a "+ FOLLOW" pill above the top couple, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, TL = 170, TR = 1060, TY = G - 310;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stY = G - Math.sqrt(LEG * LEG - 15 * 15);


        // ---------- beats ----------
        const U = [0.05, 3.0, 6.5], R = [[1.2, 2.5], [3.9, 5.1]], T_WALK2 = 5.2, T_SITB = 6.0, T_FALL = 6.55, T_AWAY = 7.6;
        const T_GLOW = 2.4, T_HEART = 2.8, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 9.0, T_PILL = 9.5, T_TAP = 10.2;
        const SHE = 545, HE = 705, BHX = 330, BSIT = 560, HERB = TL - 80;
        function makePanel(y0, id) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#panelBg)" }, inner);
          svgEl("circle", { cx: 860, cy: 170, r: 40, fill: "#e8e4d8", stroke: "#000", "stroke-width": 4, opacity: 0.8 }, inner);
          for (let i = 0; i < 16; i++) svgEl("ellipse", { cx: 40 + i * 80, cy: G - 30, rx: 70, ry: 40 + ((i * 37) % 40), fill: "#12161c" }, inner);
          const beams = svgEl("g", {}, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#1a1e22" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 6 }, inner);
          for (let i = 0; i < 30; i++) { const x = 20 + i * 41 + ((i * 17) % 13); svgEl("path", { d: `M${x} ${G} l-4 -12 M${x + 4} ${G} l3 -14 M${x + 8} ${G} l6 -10`, stroke: "#2e3a2e", "stroke-width": 3 }, inner); }
          const glow = svgEl("circle", { r: 260, fill: "url(#redGlow)", opacity: 0 }, inner);
          // trees
          const trees = svgEl("g", {}, inner);
          for (const x of [TL, TR]) {
            svgEl("path", { d: `M${x - 22} ${G} L${x - 14} ${G - 380} L${x + 14} ${G - 380} L${x + 22} ${G} Z`, fill: "#3a2e26", stroke: "#000", "stroke-width": 6 }, trees);
            svgEl("path", { d: `M${x} ${G - 330} L${x + (x < 600 ? 70 : -70)} ${G - 420}`, stroke: "#000", "stroke-width": 16, "stroke-linecap": "round" }, trees);
            svgEl("path", { d: `M${x} ${G - 330} L${x + (x < 600 ? 70 : -70)} ${G - 420}`, stroke: "#3a2e26", "stroke-width": 8, "stroke-linecap": "round" }, trees);
            for (const [dx, dy, r] of [[-60, -440, 90], [50, -470, 100], [0, -520, 90], [x < 600 ? 120 : -120, -440, 70]]) svgEl("circle", { cx: x + dx, cy: G + dy, r, fill: "#24342a", stroke: "#000", "stroke-width": 6 }, trees);
            for (const [dx, dy, r] of [[-60, -440, 90], [50, -470, 100], [0, -520, 90], [x < 600 ? 120 : -120, -440, 70]]) svgEl("circle", { cx: x + dx, cy: G + dy, r: r - 6, fill: "#2c4032" }, trees);
          }
          const ham = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, beams, glow, ham, figs, fx, dark };
        }
        const top = makePanel(412, "T");
        const bot = makePanel(1010, "B");
        const mkHam = (P2, fab) => {
          const ropeL = svgEl("path", { fill: "none", stroke: "#000", "stroke-width": 9, "stroke-linecap": "round" }, P2.ham);
          const ropeL2 = svgEl("path", { fill: "none", stroke: "#d8c8a0", "stroke-width": 4, "stroke-linecap": "round" }, P2.ham);
          const ropeR = svgEl("path", { fill: "none", stroke: "#000", "stroke-width": 9, "stroke-linecap": "round" }, P2.ham);
          const ropeR2 = svgEl("path", { fill: "none", stroke: "#d8c8a0", "stroke-width": 4, "stroke-linecap": "round" }, P2.ham);
          const fabric = svgEl("path", { fill: fab, stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, P2.ham);
          const stripe = svgEl("path", { fill: "none", stroke: "#ff3b30", "stroke-width": 6, opacity: 0.85 }, P2.ham);
          const knotL = svgEl("circle", { r: 0, fill: "#d8c8a0", stroke: "#000", "stroke-width": 4 }, P2.ham);
          const knotR = svgEl("circle", { r: 0, fill: "#d8c8a0", stroke: "#000", "stroke-width": 4 }, P2.ham);
          return { ropeL, ropeL2, ropeR, ropeR2, fabric, stripe, knotL, knotR };
        };
        const HT = mkHam(top, "url(#fabT)"), HB = mkHam(bot, "url(#fabB)");
        HB.stripe.setAttribute("stroke", "#8a5a5a");
        const qp = (a, c, b, q) => [(1 - q) * (1 - q) * a[0] + 2 * q * (1 - q) * c[0] + q * q * b[0], (1 - q) * (1 - q) * a[1] + 2 * q * (1 - q) * c[1] + q * q * b[1]];
        function drawHam(H, a, l, r, b, low, kL, kR) {
          const rp = (p, q) => `M${r1(p[0])} ${r1(p[1])} L${r1(q[0])} ${r1(q[1])}`;
          H.ropeL.setAttribute("d", rp(a, l)); H.ropeL2.setAttribute("d", rp(a, l));
          H.ropeR.setAttribute("d", rp(r, b)); H.ropeR2.setAttribute("d", rp(r, b));
          const c = [2 * low[0] - (l[0] + r[0]) / 2, 2 * low[1] - (l[1] + r[1]) / 2];
          const c2 = [c[0], c[1] - 95];
          H.fabric.setAttribute("d", `M${r1(l[0])} ${r1(l[1])} Q${r1(c[0])} ${r1(c[1])} ${r1(r[0])} ${r1(r[1])} Q${r1(c2[0])} ${r1(c2[1])} ${r1(l[0])} ${r1(l[1])} Z`);
          const s1 = qp(l, c, r, 0.12), s2 = qp(l, c, r, 0.88);
          const cs = [2 * low[0] - (s1[0] + s2[0]) / 2, 2 * (low[1] - 14) - (s1[1] + s2[1]) / 2];
          H.stripe.setAttribute("d", `M${r1(s1[0])} ${r1(s1[1] - 14)} Q${r1(cs[0])} ${r1(cs[1])} ${r1(s2[0])} ${r1(s2[1] - 14)}`);
          H.knotL.setAttribute("cx", r1(a[0])); H.knotL.setAttribute("cy", r1(a[1])); H.knotL.setAttribute("r", r1(9 * kL));
          H.knotR.setAttribute("cx", r1(b[0])); H.knotR.setAttribute("cy", r1(b[1])); H.knotR.setAttribute("r", r1(9 * kR));
        }
        const KNOT = [TL + 14, TY], KNOTR = [TR - 14, TY], GROUND = [TL + 95, G - 8];
        // left end of the bottom hammock: tied / dropping / on the ground / lifted back
        function aPos(t) {
          let p = KNOT, tied = 1;
          const ev = [...U.map((u) => [u, "u"]), ...R.map((r) => [r[0], "r", r[1]])].sort((x, y) => x[0] - y[0]);
          for (const e of ev) {
            if (t < e[0]) break;
            if (e[1] === "u") { const q = clamp((t - e[0]) / 0.45, 0, 1); p = [lerp(KNOT[0], GROUND[0], q) + 20 * Math.sin(q * 3), lerp(KNOT[1], GROUND[1], q * q)]; tied = q < 0.05 ? 1 : 0; }
            else { const q = sm(t, e[0] + 0.35, e[2] - 0.3); p = [lerp(GROUND[0], KNOT[0], q), lerp(GROUND[1], KNOT[1], q) - 60 * Math.sin(Math.PI * q)]; tied = t > e[2] - 0.3 ? 1 : 0; if (t > e[2] - 0.3) p = KNOT; }
          }
          return { p, tied };
        }
        const sitB = (t) => sm(t, T_SITB, T_SITB + 0.4);
        function hamGeo(a, b, sitK) {
          const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          const low = [mid[0] - 20, Math.min(G - 14, mid[1] + 80 + 35 * sitK)];
          return { low, l: [lerp(a[0], low[0], 0.28), lerp(a[1], low[1], 0.28) - 18], r: [lerp(b[0], low[0], 0.28), lerp(b[1], low[1], 0.28) - 18] };
        }
        const fx2 = Array.from({ length: 12 }, (_, i) => svgEl("circle", { r: 5, fill: "#fff6a0", opacity: 0 }, top.fx));
        const fxG = Array.from({ length: 12 }, (_, i) => svgEl("circle", { r: 16, fill: "#fff6a0", opacity: 0 }, top.fx));
        const PILL = [625, 290];
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        const tR = svgEl("rect", { x: -78, y: -24, width: 156, height: 48, rx: 24, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4 }, tag);
        const tT = svgEl("text", { x: 0, y: 8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 22, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);

        // ---------- poses ----------
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const sitPose = (x, y, f) => base({ hx: x, hy: y, torso: -6, head: 2, ax: x + 70 * f, ay: y + 134, bx: x + 52 * f, by: y + 140 });
        const sway = (t) => 10 * Math.sin(t * 1.7);
        const hgT = (t) => hamGeo(KNOT, KNOTR, 1);
        function topFig(t, who) {
          const f = who === "her" ? 1 : -1, x = who === "her" ? SHE : HE;
          const g2 = hgT(t);
          const st = sitPose(x + sway(t), g2.low[1] - 8 + Math.abs(x - g2.low[0]) * 0.12, f);
          const ln = win(t, T_HEART - 0.4, T_HEART + 0.3); st.torso = lerp(st.torso, 16, ln); st.head = lerp(st.head, 18, ln);
          reachTo(st, 0.7, [x + 50 * f + sway(t), g2.low[1] - 40]);
          if (who === "her") { const tp = hold(t, T_TAP - 0.45, T_TAP + 0.35, 0.25); reachTo(st, tp, [PILL[0] - 30, PILL[1] + 22 + 6 * win(t, T_TAP - 0.08, T_TAP)], "b"); st.head = lerp(st.head, -20, hold(t, T_TAG, T_TAP + 0.6, 0.3)); }
          return st;
        }
        const himX = (t) => t < T_WALK2 ? BHX : lerp(BHX, BSIT, sm(t, T_WALK2, T_SITB - 0.1));
        function botHim(t) {
          const x = himX(t);
          let st = t > T_WALK2 && t < T_SITB ? walkPose(x, 1, t, T_WALK2) : standOn(x, t < T_WALK2 ? -1 : 1, G);
          for (const [r0, r1x] of R) {
            const k = hold(t, r0 - 0.25, r1x + 0.15, 0.3);
            const a = aPos(t).p;
            reachTo(st, k, [a[0] + 10, a[1] - 6]); reachTo(st, k * 0.8, [a[0] + 24, a[1] + 4], "b");
            st.torso += k * 38 * clamp((a[1] - TY) / (G - TY), 0, 1);
          }
          for (const u of U.slice(0, 2)) { const sg = hold(t, u + 0.4, u + 1.1, 0.25); st.head = lerp(st.head, 26, sg); }
          const sk = sitB(t);
          if (sk > 0) {
            const g2 = hamGeo(aPos(t).p, KNOTR, sk);
            st = mixPose(st, sitPose(BSIT, g2.low[1] - 8, 1), sk);
            const fk = sm(t, T_FALL, T_FALL + 0.35);
            if (fk > 0) st = mixPose(st, base({ hx: BSIT - 30, hy: G - 36, torso: -24, head: 30, ax: BSIT + 110, ay: G, bx: BSIT + 140, by: G - 6 }), fk);
            if (t > T_FALL + 0.4) { const kk = win(t, T_FALL + 0.4, T_FALL + 0.8); reachTo(st, kk, [BSIT - 90, G - 6]); reachTo(st, kk, [BSIT + 10, G - 6], "b"); st.head = lerp(st.head, 34, win(t, T_AWAY, T_AWAY + 0.8)); }
          }
          return st;
        }
        const herX = (t) => lerp(HERB, -200, sm(t, T_AWAY, T_AWAY + 1.8));
        function botHer(t) {
          const x = herX(t), walk = t > T_AWAY;
          const st = walk ? walkPose(x, -1, t, T_AWAY) : standOn(x, 1, G);
          for (const u of U) {
            const k = hold(t, u - 0.4, u + 0.35, 0.25);
            reachTo(st, k, [KNOT[0] - 6 + 6 * Math.sin(t * 20) * win(t, u - 0.2, u), KNOT[1] + 4]); st.torso -= 6 * k;
          }
          reachTo(st, 1, [x + 30, stY - 90], "b");
          st.head = lerp(st.head, -6, 0.5);
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH HOLD ON"; botL.textContent = "ONE KEEPS UNTYING";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "BOTH ENDS TIED"], [T_GLOW, "IT HOLDS THEM BOTH", "#ff6a60"]];
        const BOTSEQ = [[0, "SHE UNTIES HER END", "#ff3b30"], [1.2, "HE TIES IT BACK"], [3.0, "SHE UNTIES IT AGAIN", "#ff3b30"], [3.9, "HE TIES IT BACK"], [5.2, "HE TRUSTS IT"], [6.5, "SHE LETS IT DROP", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          const g2 = hgT(t);
          const sw = sway(t);
          drawHam(HT, KNOT, g2.l, g2.r, KNOTR, [g2.low[0] + sw, g2.low[1]], 1, 1);
          drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), -1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), 1);
          TF.bun.setAttribute("cx", r1(hp.head[0] - 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          top.glow.setAttribute("cx", 625); top.glow.setAttribute("cy", g2.low[1] - 80);
          top.glow.setAttribute("opacity", (0.7 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - win(t, T_TAG - 0.3, T_TAG))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(625 ${r1(g2.low[1] - 230 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.6).toFixed(3)})`);
          // fireflies → pill
          fx2.forEach((d, i) => {
            const a0 = i * 0.52, st0 = [625 + 420 * Math.cos(a0), 300 + 160 * Math.sin(a0 * 1.7)];
            const q = sm(t, T_TAG + 0.03 * i, T_PILL);
            const p = [lerp(st0[0], PILL[0] + 60 * Math.cos(a0), q) + 12 * Math.sin(t * 3 + i), lerp(st0[1], PILL[1] + 20 * Math.sin(a0), q) + 10 * Math.cos(t * 2.4 + i)];
            const on = (t > T_TAG ? 1 : 0) * (1 - win(t, T_PILL, T_PILL + 0.25)) * (0.6 + 0.4 * Math.sin(t * 9 + i));
            d.setAttribute("cx", r1(p[0])); d.setAttribute("cy", r1(p[1])); d.setAttribute("opacity", on.toFixed(3));
            fxG[i].setAttribute("cx", r1(p[0])); fxG[i].setAttribute("cy", r1(p[1])); fxG[i].setAttribute("opacity", (on * 0.25).toFixed(3));
          });
          const tapped = t > T_TAP, pq = sm(t, T_PILL - 0.1, T_PILL + 0.2);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("opacity", pq.toFixed(3));
          tag.setAttribute("transform", `translate(${PILL[0]} ${PILL[1]}) scale(${(backOut(pq) * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 18 : 22);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(PILL[0] + Math.cos(a) * (100 + 80 * Math.sqrt(q)))} ${r1(PILL[1] + Math.sin(a) * (50 + 50 * Math.sqrt(q)) - 30 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          const A = aPos(t), sk = sitB(t);
          const gb = hamGeo(A.p, KNOTR, sk);
          drawHam(HB, A.p, gb.l, gb.r, KNOTR, gb.low, A.tied, 1);
          drawFig(BF.him, livePose(botHim, t, 2.0), t > T_WALK2 ? 1 : -1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), t > T_AWAY ? -1 : 1);
          const hf = t > T_AWAY ? -1 : 1;
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25 * hf)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_FALL + 0.4, T_FALL + 2)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE KEPT TYING IT BACK.", L3 = "SHE KEPT UNTYING HER END.";
          E("head").innerHTML = `<div>LOVE IS A HAMMOCK. PART 2</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "#51 TOMORROW";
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
