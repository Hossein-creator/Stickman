        // ---------- "one gesture" (viral remake of ATN Bangla "Husband-Wife Emotional Reunion", 2.13M): family court, judge behind the bench, the divorce paper on the bench. She picks up the pen and is about to sign. He doesn't say a word, he just holds out his hand, like the day they met (sepia flash). She looks at it, drops the pen, takes his hand, tears the paper, they hug, the judge bangs the gavel: DIVORCE CANCELLED. FOLLOW: the judge slides a new paper "+ FOLLOW" and stamps it → red "FOLLOWING ✓". ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const beams = E("beams");
        const roomG = svgEl("g", {}, W);
        const judgeG = svgEl("g", {}, W);
        const benchG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const TX = 650, BENCHT = FL - 200, SX0 = 530, HX0 = 770, JXX = 650;
        const PAP = [TX, BENCHT - 34];
        const T_PEN = 1.4, T_SIGN = 2.6, T_GEST = 3.6, T_FB0 = 5.6, T_FB1 = 7.4, T_LOOK = 7.6, T_DROP = 8.6, T_TAKE = 9.4, T_TEAR = 10.4, T_HUG = 11.4, T_HEART = 12.3, T_GAVEL = 13.4;
        const T_L2 = 15.0, T_L3 = 15.9;
        const T_CTA = 16.8, T_SIG = 17.2, T_TAP = 18.4;

        // ---------- courtroom ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#16131a", opacity: 1 }, backG);
        svgEl("rect", { x: 180, y: FL - 620, width: 940, height: 620, fill: "#2a2018", stroke: "#000", "stroke-width": 6 }, roomG);
        for (let x = 200; x < 1120; x += 60) svgEl("path", { d: `M${x} ${FL - 620} L${x} ${FL}`, stroke: "#241a14", "stroke-width": 4 }, roomG);
        // seal on the wall
        svgEl("circle", { cx: TX, cy: FL - 500, r: 56, fill: "#c8a040", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: TX, cy: FL - 500, r: 40, fill: "none", stroke: "#7a5a18", "stroke-width": 4 }, roomG);
        svgEl("path", { d: `M${TX - 22} ${FL - 492} L${TX + 22} ${FL - 492} M${TX} ${FL - 520} L${TX} ${FL - 492} M${TX - 26} ${FL - 512} L${TX + 26} ${FL - 512}`, stroke: "#7a5a18", "stroke-width": 4 }, roomG);
        // flags
        for (const fx of [300, 1000]) { svgEl("path", { d: `M${fx} ${FL} L${fx} ${FL - 420}`, stroke: "#8a7a50", "stroke-width": 6 }, roomG); svgEl("path", { d: `M${fx + 3} ${FL - 410} q40 10 80 0 l0 110 q-40 10 -80 0 Z`, fill: fx < 500 ? "#7a2a2a" : "#2a3a6a", stroke: "#000", "stroke-width": 4 }, roomG); }
        const lampBeam = svgEl("polygon", { points: `${TX - 60},${FL - 900} ${TX + 60},${FL - 900} ${TX + 320},${FL} ${TX - 320},${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.25 }, beams);
        svgEl("rect", { x: -1400, y: FL - 12, width: 3400, height: 12, fill: "#2a2228", stroke: "#000", "stroke-width": 4 }, roomG);
        // bench (in front of the judge)
        svgEl("rect", { x: TX - 180, y: BENCHT, width: 360, height: FL - BENCHT, fill: "#4a3020", stroke: "#000", "stroke-width": 6 }, benchG);
        svgEl("rect", { x: TX - 192, y: BENCHT - 14, width: 384, height: 18, rx: 4, fill: "#6a4428", stroke: "#000", "stroke-width": 6 }, benchG);
        svgEl("rect", { x: TX - 140, y: BENCHT + 40, width: 280, height: FL - BENCHT - 70, fill: "none", stroke: "#2e1c10", "stroke-width": 5 }, benchG);
        // gavel block
        svgEl("rect", { x: TX + 60, y: BENCHT - 26, width: 44, height: 12, rx: 3, fill: "#3a2414", stroke: "#000", "stroke-width": 4 }, benchG);

        // ---------- paper ----------
        function mkPaper(parent, kind) {
          const g = svgEl("g", {}, parent);
          const half = (side) => {
            const h = svgEl("g", {}, g);
            const x0 = side < 0 ? -48 : 0;
            svgEl("rect", { x: x0, y: -32, width: 48, height: 64, fill: "#f4f0e6", stroke: "#000", "stroke-width": 4 }, h);
            return h;
          };
          const L = half(-1), R = half(1);
          if (kind === "div") {
            const t = svgEl("text", { x: 0, y: -14, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 12, fill: "#8a1a14", "text-anchor": "middle" }, g); t.textContent = "DIVORCE";
            for (const y of [-2, 6, 14]) svgEl("path", { d: `M-34 ${y} L34 ${y}`, stroke: "#9a968c", "stroke-width": 2 }, g);
            svgEl("path", { d: "M-34 25 L4 25", stroke: "#000", "stroke-width": 2 }, g);
          }
          return { g, L, R };
        }
        const PD = mkPaper(fxG, "div");
        const PF = svgEl("g", { opacity: 0 }, fxG);
        svgEl("rect", { x: -48, y: -32, width: 96, height: 64, fill: "#f4f0e6", stroke: "#000", "stroke-width": 4 }, PF);
        const pfPill = svgEl("rect", { x: -40, y: -13, width: 80, height: 26, rx: 13, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, PF);
        const pfT = svgEl("text", { x: 0, y: 4, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11, fill: "#ff3b30", "text-anchor": "middle" }, PF); pfT.textContent = "+ FOLLOW";
        const stampMark = svgEl("g", { opacity: 0 }, PF);
        svgEl("rect", { x: -44, y: -16, width: 88, height: 32, rx: 4, fill: "none", stroke: "#e0261c", "stroke-width": 4 }, stampMark);
        const scrib = svgEl("path", { fill: "none", stroke: "#1a2a6a", "stroke-width": 2.5, "stroke-linecap": "round" }, PD.g);
        const pen = svgEl("path", { d: "M0 0 L0 -26", stroke: "#1a1a1a", "stroke-width": 6, "stroke-linecap": "round" }, fxG);
        const gavel = svgEl("g", {}, fxG);
        svgEl("path", { d: "M0 0 L0 -40", stroke: "#5a3a20", "stroke-width": 7, "stroke-linecap": "round" }, gavel);
        svgEl("rect", { x: -18, y: -54, width: 36, height: 18, rx: 4, fill: "#6a4428", stroke: "#000", "stroke-width": 4 }, gavel);
        const stamp = svgEl("g", { opacity: 0 }, fxG);
        svgEl("rect", { x: -16, y: -6, width: 32, height: 10, fill: "#e0261c", stroke: "#000", "stroke-width": 3 }, stamp);
        svgEl("path", { d: "M0 -6 L0 -30", stroke: "#3a2414", "stroke-width": 8, "stroke-linecap": "round" }, stamp);
        svgEl("circle", { cx: 0, cy: -34, r: 9, fill: "#3a2414", stroke: "#000", "stroke-width": 3 }, stamp);

        // ---------- figures + fx ----------
        const judge = makeFig(judgeG, "#4a4a56", "#3a3a44", false, "judge");
        const collar = svgEl("path", { fill: "none", stroke: "#e8e8e8", "stroke-width": 6, "stroke-linecap": "round" }, judgeG);
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const handGlow = svgEl("circle", { r: 46, fill: "url(#fireGlow)", opacity: 0 }, fxG);
        const tears = [0, 1].map(() => svgEl("path", { d: "M0 -8 Q6 0 0 6 Q-6 0 0 -8 Z", fill: "#7ac0ff", stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG));
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const hugBurst = Array.from({ length: 8 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));

        // ---------- poses ----------
        const hugK = (s) => sm(s, T_HUG, T_HUG + 0.8);
        const herX = (s) => lerp(SX0, TX - 150, hugK(s));
        const himX = (s) => lerp(HX0, TX - 82, hugK(s));
        const gaitAt = (st, x, s) => { const mv = hold(s, T_HUG, T_HUG + 0.8, 0.15); if (mv < 0.01) return st; const ph = (s - T_HUG) * 13; st.ax = x + 24 * Math.sin(ph) * mv; st.bx = x - 24 * Math.sin(ph) * mv; st.ay = FL - 12 * Math.max(0, Math.cos(ph)) * mv; st.by = FL - 12 * Math.max(0, -Math.cos(ph)) * mv; return st; };
        const SIGNP = [TX - 14, PAP[1] + 24];
        const GEST = [TX + 6, BENCHT + 18];
        function herRaw(s) {
          const x = herX(s), st = gaitAt(standOn(x, 1, FL), x, s);
          const pk = win(s, T_PEN - 0.4, T_PEN) * (1 - win(s, T_DROP, T_DROP + 0.3));
          const sg = win(s, T_SIGN - 0.5, T_SIGN) * (1 - win(s, T_DROP - 0.2, T_DROP + 0.3));
          reachTo(st, pk, [x + 60, stand - 70]);
          reachTo(st, sg, [SIGNP[0] + 6 * Math.sin(s * 22) * hold(s, T_SIGN + 0.3, T_GEST + 0.3, 0.1), SIGNP[1]]);
          st.torso += 10 * sg;
          st.head = lerp(st.head, 14, sg);
          // freeze, look at his hand
          st.head = lerp(st.head, 6, win(s, T_GEST + 0.3, T_GEST + 0.8));
          st.head = lerp(st.head, 22, win(s, T_LOOK, T_LOOK + 0.5) * (1 - win(s, T_TAKE + 0.3, T_TAKE + 0.8)));
          const tk = win(s, T_TAKE - 0.4, T_TAKE) * (1 - win(s, T_HUG, T_HUG + 0.4));
          reachTo(st, tk, [GEST[0] - 6, GEST[1] - 2], "b");
          const tr = hold(s, T_TEAR - 0.4, T_TEAR + 0.5, 0.3); reachTo(st, tr, [PAP[0] - 30, PAP[1]]); st.torso += 10 * tr;
          const hg = hugK(s); reachTo(st, hg, [x + 60, stand - 96]); reachTo(st, hg, [x + 54, stand - 70], "b"); st.head = lerp(st.head, -10, hg); st.torso += 6 * hg;
          st.head = lerp(st.head, 0, win(s, T_CTA, T_CTA + 0.5));
          return st;
        }
        function himRaw(s) {
          const x = himX(s), st = gaitAt(standOn(x, -1, FL), x, s);
          st.head = lerp(st.head, 16, 1 - win(s, T_GEST - 0.4, T_GEST));
          const g = win(s, T_GEST, T_GEST + 0.6) * (1 - win(s, T_HUG, T_HUG + 0.4));
          reachTo(st, g, [GEST[0] + 6, GEST[1] + 4]);
          st.torso += 6 * g;
          st.head = lerp(st.head, -4, win(s, T_GEST + 0.6, T_GEST + 1.2));
          const hg = hugK(s); reachTo(st, hg, [x - 60, stand - 98]); reachTo(st, hg, [x - 52, stand - 72], "b"); st.head = lerp(st.head, -12, hg); st.torso += 6 * hg;
          st.head = lerp(st.head, 0, win(s, T_CTA, T_CTA + 0.5));
          return st;
        }
        function judgeRaw(s) {
          const st = standOn(JXX + 20, -1, FL);
          st.torso = 4;
          // gavel: rests on the block, bangs at T_GAVEL
          const lift = hold(s, T_GAVEL - 0.7, T_GAVEL, 0.3);
          reachTo(st, 1, [TX + 82, BENCHT - 30 - 50 * lift]);
          // stamp at CTA
          const st2 = hold(s, T_TAP - 0.8, T_TAP + 0.6, 0.3);
          reachTo(st, st2, [PAP[0] + 4, PAP[1] - 40 + 34 * win(s, T_TAP - 0.12, T_TAP)], "b");
          st.head = lerp(st.head, 18, win(s, T_GEST + 1, T_GEST + 2));
          st.head = lerp(st.head, -6, win(s, T_HUG, T_HUG + 0.8));
          st.head = lerp(st.head, 14, win(s, T_CTA, T_CTA + 0.6));
          return st;
        }

        // ---------- HTML overlays ----------
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:330px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const sepia = document.createElement("div");
        sepia.style.cssText = "position:absolute;inset:0;background:radial-gradient(circle at 50% 55%, rgba(200,150,80,0.35), rgba(60,30,10,0.75));opacity:0";
        E("stage").appendChild(sepia);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:560px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function camAt(s) {
          let cx = TX, cy = 400, z = 1.45;
          z = lerp(1.45, 1.6, sm(s, 0, T_GEST));
          const g = sm(s, T_GEST + 0.3, T_GEST + 1.6) * (1 - sm(s, T_TEAR, T_HUG));
          z = lerp(z, 2.1, g); cy = lerp(cy, 410, g);
          const h = sm(s, T_HUG, T_HEART);
          z = lerp(z, 1.75, h * (1 - g)); cy = lerp(cy, 380, h);
          const c = sm(s, T_CTA, T_SIG + 0.3);
          z = lerp(z, 2.5, c); cy = lerp(cy, PAP[1] - 10, c);
          return [z, cx, cy];
        }
        const CAPS = [[1.3, "SHE PICKED UP THE PEN."], [T_GEST + 0.3, "HE DIDN'T SAY A WORD."], [T_GEST + 1.3, "HE JUST HELD OUT HIS HAND.", 4], [T_FB0 + 0.1, "LIKE THE DAY THEY MET.", 4], [T_DROP, "SHE DROPPED THE PEN.", 1], [T_TAKE + 0.2, "AND TOOK HIS HAND.", 3], [T_GAVEL, "DIVORCE CANCELLED.", 1]];
        function slamHTML(txt, t0, t, red) {
          return txt.split(" ").map((w, i) => {
            const q = clamp((t - t0 - i * 0.09) / 0.2, 0, 1);
            if (q <= 0) return `<span class="w" style="opacity:0">${w}</span>`;
            return `<span class="w" style="transform:scale(${lerp(1.8, 1, backOut(q)).toFixed(3)});filter:blur(${((1 - q) * 5).toFixed(1)}px);${red !== undefined && i === red ? "color:#ff3b30;" : ""}">${w}</span>`;
          }).join("");
        }
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";

        function render(t) {
          const s = t;
          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const jp = drawFig(judge, livePose(judgeRaw, s, 2.2), -1);
          collar.setAttribute("d", `M${r1(jp.head[0] - 14)} ${r1(jp.head[1] + 34)} L${r1(jp.head[0])} ${r1(jp.head[1] + 46)} L${r1(jp.head[0] + 14)} ${r1(jp.head[1] + 34)}`);
          const hp = drawFig(her, livePose(herRaw, s, 1.4), 1);
          bun.setAttribute("cx", r1(hp.head[0] - 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const mp = drawFig(him, livePose(himRaw, s, 0.3), -1);
          // pen
          const penIn = s > T_PEN - 0.05 && s < T_DROP;
          let pp;
          if (s < T_PEN - 0.05) pp = [TX - 60, BENCHT - 4, 90];
          else if (penIn) pp = [hp.hands[0][0], hp.hands[0][1] + 4, 20];
          else { const q = clamp((s - T_DROP) / 0.5, 0, 1); pp = [lerp(hp.hands[0][0], TX - 80, q), lerp(SIGNP[1], FL - 14, q * q), 20 + 400 * q]; if (s > T_DROP + 0.5) pp = [TX - 80, FL - 14, 90]; }
          pen.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1])}) rotate(${r1(pp[2])})`);
          pen.setAttribute("opacity", s > T_CTA ? 0 : 1);
          // scribble while she starts signing (stops when he reaches)
          const sl = clamp((s - T_SIGN - 0.3) / 1.2, 0, 1) * (s < T_GEST + 0.3 ? 1 : 0) + (s >= T_GEST + 0.3 ? clamp((T_GEST + 0.3 - T_SIGN - 0.3) / 1.2, 0, 1) : 0);
          let d = "M-34 23"; for (let i = 1; i <= Math.floor(sl * 10); i++) d += ` L${-34 + i * 2.2} ${23 - (i % 2 ? 5 : 0)}`;
          scrib.setAttribute("d", d);
          // divorce paper + tear
          const tq = sm(s, T_TEAR, T_TEAR + 0.9);
          PD.g.setAttribute("transform", `translate(${PAP[0]} ${PAP[1]})`);
          PD.g.setAttribute("opacity", s < T_TEAR + 1.4 ? (1 - sm(s, T_TEAR + 0.9, T_TEAR + 1.4)).toFixed(3) : 0);
          PD.L.setAttribute("transform", `translate(${r1(-60 * tq)} ${r1(160 * tq * tq)}) rotate(${r1(-50 * tq)})`);
          PD.R.setAttribute("transform", `translate(${r1(60 * tq)} ${r1(140 * tq * tq)}) rotate(${r1(60 * tq)})`);
          scrib.setAttribute("opacity", s < T_TEAR ? 1 : 0);
          // his offered hand glows
          const hgq = hold(s, T_GEST + 0.5, T_TAKE + 0.6, 0.4);
          handGlow.setAttribute("cx", r1(mp.hands[0][0])); handGlow.setAttribute("cy", r1(mp.hands[0][1])); handGlow.setAttribute("opacity", (0.8 * hgq).toFixed(3));
          // tears
          tears.forEach((e, i) => { const t0 = T_LOOK + 0.4 + i * 0.7, q = clamp((s - t0) / 1.0, 0, 1); const hd = i ? mp.head : hp.head, f = i ? -1 : 1; e.setAttribute("opacity", s > t0 && q < 1 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(hd[0] + 14 * f)} ${r1(hd[1] + 6 + 50 * q)}) scale(1.6)`); });
          // gavel
          const lift = hold(s, T_GAVEL - 0.7, T_GAVEL, 0.3), jh = jp.hands[0];
          gavel.setAttribute("transform", `translate(${r1(jh[0])} ${r1(jh[1] + 8)}) rotate(${r1(-80 + 20 * lift)})`);
          gavel.setAttribute("opacity", (1 - sm(s, T_CTA, T_SIG)).toFixed(3));
          // heart + burst on hug
          const hq = sm(s, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(s, T_CTA, T_CTA + 0.4))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${TX - 116} ${r1(stand - 230 - 10 * hq)}) scale(${(backOut(hq) * 1.8).toFixed(3)})`);
          hugBurst.forEach((e, i) => { const q = clamp((s - T_HEART) / 1.1, 0, 1), aa = (i / 8) * Math.PI * 2; e.setAttribute("opacity", s > T_HEART && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(TX - 116 + Math.cos(aa) * 150 * Math.sqrt(q))} ${r1(stand - 200 + Math.sin(aa) * 100 * Math.sqrt(q))}) scale(${(0.5 - 0.2 * q).toFixed(2)})`); });
          // FOLLOW paper + stamp
          const fq = sm(s, T_SIG, T_SIG + 0.5), tapped = s > T_TAP;
          PF.setAttribute("opacity", fq.toFixed(3));
          const bump = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          PF.setAttribute("transform", `translate(${r1(PAP[0] + 40 * (1 - fq))} ${PAP[1]}) scale(${bump.toFixed(3)})`);
          pfPill.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); pfT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          pfT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; pfT.setAttribute("font-size", tapped ? 9.5 : 11);
          stampMark.setAttribute("opacity", tapped ? 1 : 0);
          const sh = jp.hands[1], sOn = hold(s, T_TAP - 0.8, T_TAP + 0.6, 0.3);
          stamp.setAttribute("opacity", sOn.toFixed(3)); stamp.setAttribute("transform", `translate(${r1(sh[0])} ${r1(sh[1] + 6)})`);
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(PAP[0] + Math.cos(aa) * 100 * Math.sqrt(q))} ${r1(PAP[1] + Math.sin(aa) * 60 * Math.sqrt(q))}) scale(${(0.4 - 0.15 * q).toFixed(2)})`); });
          lampBeam.setAttribute("opacity", (0.25 + 0.12 * sm(s, T_HUG, T_HEART)).toFixed(3));

          sepia.style.opacity = (win(s, T_FB0, T_FB0 + 0.4) * (1 - win(s, T_FB1 - 0.4, T_FB1))).toFixed(3);
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          const L2 = "HE DIDN'T BEG.", L3 = "HE JUST REACHED FOR HER.";
          E("head").innerHTML = `<div>THEY CAME TO SIGN THE DIVORCE.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "SOMETIMES ONE HAND IS ENOUGH.";
          tom.textContent = TT.slice(0, Math.max(0, Math.floor((s - T_TAP - 0.3) * 30)));
          fade.style.opacity = win(s, DUR - 0.4, DUR - 0.02).toFixed(3);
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
