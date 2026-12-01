        // ---------- "love is a sink. #36": winner split-screen format. Kitchen at night, a sink full of dishes. BOTH WASH: he washes, hands each plate to her, she dries and stacks; the pile is gone, she leans on his shoulder, heart. ONE WASHES: he washes and dries alone, she scrolls and keeps sliding more plates onto the pile; it never ends, a plate slips and breaks, he slumps over the sink, she walks off. FOLLOW: a big soap bubble "+ FOLLOW" rises out of the sink, he taps it → it pops into a red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, CTY = 535, JX = 616, XH = JX - 90, XS = JX + 112;
        const SKX = JX - 20, PILEX = JX - 160, CLEANX = JX + 178, RACKX = JX + 50;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const stY = G - Math.sqrt(LEG * LEG - 15 * 15);

        // ---------- beats ----------
        const TOPEV = [0.8, 2.1, 3.4, 4.7, 6.0];
        const BOTEV = [0.8, 2.7, 4.6, 6.5];
        const ADDS = [1.7, 3.6, 5.5, 7.1];
        const T_DONE = 7.4, T_HEART = 8.0;
        const T_DROP = 8.15, T_SLUMP = 8.5, T_WALK = 8.9, T_GONE = 10.8;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
        const SLOT = 11, PLY = CTY - 12;
        const pileY = (k) => PLY - k * SLOT, SINK = [SKX, CTY - 26];

        // keyframes per plate: [t, x, y, scrub?]
        const plates = { T: [], B: [] };
        // top: 5 plates in the pile, grabbed from the top
        TOPEV.forEach((te, i) => {
          const s = 4 - i, hand = [JX + 32, CTY - 78];
          plates.T.push({ kf: [[0, PILEX, pileY(s)], [te - 0.5, PILEX, pileY(s)], [te - 0.1, ...SINK], [te + 0.5, ...SINK, 1], [te + 0.75, ...hand], [te + 1.05, ...hand, 1], [te + 1.3, CLEANX, pileY(i)], [99, CLEANX, pileY(i)]], scrub: [te - 0.1, te + 0.5], born: -1, him: [te - 0.55, te + 0.75], her: [te + 0.65, te + 1.35] });
        });
        // bottom: replay the pile (LIFO) with her adds
        {
          const pile = [];
          for (let k = 0; k < 5; k++) { const p = { kf: [[0, PILEX, pileY(k)]], born: -1, slot: k }; pile.push(p); plates.B.push(p); }
          const evs = [...BOTEV.map((t) => ["g", t]), ...ADDS.map((t) => ["a", t]), ["d", T_DROP + 0.35]].sort((a, b) => a[1] - b[1]);
          let rack = 0;
          for (const [kind, te] of evs) {
            if (kind === "a") {
              const p = { kf: [[te - 0.4, XS - 30, CTY - 60], [te - 0.05, XS - 50, CTY - 20], [te + 0.5, PILEX, pileY(pile.length)], [99, PILEX, pileY(pile.length)]], born: te - 0.4, slot: pile.length, add: te };
              pile.push(p); plates.B.push(p);
            } else if (kind === "g") {
              const p = pile.pop(), y0 = pileY(p.slot);
              p.kf.push([te - 0.5, PILEX, y0], [te - 0.1, ...SINK], [te + 0.6, ...SINK, 1], [te + 1.1, SKX + 10, CTY - 60, 1], [te + 1.35, RACKX, pileY(rack)], [99, RACKX, pileY(rack)]);
              p.scrub = [te - 0.1, te + 0.6]; p.him = [te - 0.55, te + 1.4]; rack++;
            } else {
              const p = pile.pop(), y0 = pileY(p.slot);
              p.kf.push([T_DROP - 0.35, PILEX, y0], [T_DROP, SKX - 30, CTY - 90], [T_DROP + 0.25, SKX - 30, CTY - 90]);
              p.him = [T_DROP - 0.4, T_DROP + 0.2]; p.drop = T_DROP + 0.25;
            }
          }
        }
        const kfAt = (kf, t) => {
          if (t <= kf[0][0]) return [kf[0][1], kf[0][2], 0];
          for (let i = 0; i < kf.length - 1; i++) {
            const a = kf[i], b = kf[i + 1];
            if (t <= b[0]) { const q = sm(t, a[0], b[0]); const wig = b[3] ? 1 : 0; return [lerp(a[1], b[1], q) + wig * 10 * Math.sin(t * 26), lerp(a[2], b[2], q) + wig * 4 * Math.sin(t * 19), wig]; }
          }
          const z = kf[kf.length - 1]; return [z[1], z[2], 0];
        };
        const inW = (w, t) => w && t >= w[0] && t <= w[1];

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          const scn = svgEl("g", { transform: `translate(${JX} ${CTY + 40}) scale(1.4) translate(${-JX} ${-(CTY + 40)})` }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, scn);
          for (let i = 0; i < 11; i++) for (let j = 0; j < 4; j++) svgEl("rect", { x: 70 + i * 100 + (j % 2) * 50, y: CTY - 150 + j * 34, width: 96, height: 30, fill: "none", stroke: "#20232c", "stroke-width": 3 }, scn);
          // window over the sink
          svgEl("rect", { x: SKX - 130, y: 140, width: 260, height: 190, fill: "#0b1020", stroke: "#000", "stroke-width": 6 }, scn);
          svgEl("circle", { cx: SKX + 70, cy: 190, r: 20, fill: "#e8e4d8", opacity: 0.8 }, scn);
          svgEl("path", { d: `M${SKX} 140 L${SKX} 330 M${SKX - 130} 235 L${SKX + 130} 235`, stroke: "#000", "stroke-width": 6 }, scn);
          // shelf with cups
          svgEl("rect", { x: 900, y: 300, width: 240, height: 14, fill: "#3a2c1c", stroke: "#000", "stroke-width": 4 }, scn);
          for (const x of [930, 990, 1050]) svgEl("rect", { x, y: 266, width: 34, height: 34, rx: 4, fill: "#c8c0b0", stroke: "#000", "stroke-width": 4 }, scn);
          svgEl("circle", { cx: JX, cy: 260, r: 320, fill: "url(#lampG)", opacity: warm ? 0.85 : 0.25 }, scn);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#16130f" }, scn);
          // faucet (behind the figures' hands but in front of the wall)
          svgEl("path", { d: `M${SKX + 60} ${CTY - 12} L${SKX + 60} ${CTY - 80} Q${SKX + 60} ${CTY - 105} ${SKX + 35} ${CTY - 105} L${SKX + 6} ${CTY - 105} L${SKX + 6} ${CTY - 88}`, fill: "none", stroke: "#000", "stroke-width": 16, "stroke-linecap": "round", "stroke-linejoin": "round" }, scn);
          svgEl("path", { d: `M${SKX + 60} ${CTY - 12} L${SKX + 60} ${CTY - 80} Q${SKX + 60} ${CTY - 105} ${SKX + 35} ${CTY - 105} L${SKX + 6} ${CTY - 105} L${SKX + 6} ${CTY - 88}`, fill: "none", stroke: "#a8acb4", "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, scn);
          const water = svgEl("path", { d: `M${SKX + 6} ${CTY - 86} L${SKX + 6} ${CTY - 20}`, stroke: "#9fd0ff", "stroke-width": 7, opacity: 0, "stroke-linecap": "round" }, scn);
          const beams = svgEl("g", {}, scn);
          const glow = svgEl("circle", { r: 260, fill: "url(#redGlow)", opacity: 0 }, scn);
          const figs = svgEl("g", {}, scn);
          // counter in front of their legs
          svgEl("rect", { x: 120, y: CTY, width: 990, height: G - CTY + 10, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, scn);
          for (const x of [300, 616, 932]) svgEl("rect", { x: x - 130, y: CTY + 30, width: 260, height: 110, rx: 6, fill: "none", stroke: "#000", "stroke-width": 4, opacity: 0.6 }, scn);
          svgEl("rect", { x: 106, y: CTY - 14, width: 1018, height: 20, rx: 4, fill: "#8a8a8e", stroke: "#000", "stroke-width": 6 }, scn);
          svgEl("rect", { x: SKX - 90, y: CTY - 12, width: 180, height: 14, rx: 6, fill: "#1a1d24", stroke: "#000", "stroke-width": 4 }, scn);
          const suds = svgEl("g", {}, scn);
          for (let i = 0; i < 9; i++) svgEl("circle", { cx: SKX - 70 + i * 18, cy: CTY - 14 - (i % 3) * 7, r: 8 + (i % 2) * 4, fill: "#fff", stroke: "#9ab", "stroke-width": 2, opacity: 0.85 }, suds);
          svgEl("rect", { x: RACKX - 50, y: CTY - 18, width: 100, height: 8, fill: "#6a6e78", stroke: "#000", "stroke-width": 3 }, scn);
          const fx = svgEl("g", {}, scn);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, beams, glow, figs, fx, dark, water };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);
        const mkPlate = (parent) => {
          const g = svgEl("g", { opacity: 0 }, parent);
          svgEl("ellipse", { rx: 44, ry: 11, fill: "#e8e6dc", stroke: "#000", "stroke-width": 4 }, g);
          svgEl("ellipse", { rx: 26, ry: 5, fill: "none", stroke: "#b0aea4", "stroke-width": 3 }, g);
          const dirt = svgEl("g", {}, g);
          for (const [x, y, r] of [[-18, -2, 7], [10, 2, 5], [24, -3, 4], [-4, 4, 4]]) svgEl("ellipse", { cx: x, cy: y, rx: r, ry: r * 0.5, fill: "#7a5a30" }, dirt);
          return { g, dirt };
        };
        plates.T.forEach((p) => (p.el = mkPlate(top.fx)));
        plates.B.forEach((p) => (p.el = mkPlate(bot.fx)));
        const shards = Array.from({ length: 4 }, (_, i) => svgEl("path", { d: ["M0 0 L-30 -4 L-22 8 Z", "M0 0 L26 -6 L20 8 Z", "M0 0 L-6 10 L12 10 Z", "M0 0 L4 -10 L-14 -8 Z"][i], fill: "#e8e6dc", stroke: "#000", "stroke-width": 3, opacity: 0 }, bot.fx));
        // FOLLOW bubble
        const FCP = [JX + 10, 300];
        const fb = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("circle", { r: 78, fill: "url(#bubG)", stroke: "#fff", "stroke-width": 4, opacity: 0.95 }, fb);
        svgEl("path", { d: "M-46 -30 Q-40 -50 -20 -56", fill: "none", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round", opacity: 0.8 }, fb);
        const fbT = svgEl("text", { x: 0, y: 8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 25, fill: "#13284a", "text-anchor": "middle" }, fb);
        fbT.textContent = "+ FOLLOW";
        const pill = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("rect", { x: -110, y: -32, width: 220, height: 64, rx: 32, fill: "#ff3b30", stroke: "#000", "stroke-width": 5 }, pill);
        svgEl("text", { x: 0, y: 9, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 24, fill: "#fff", "text-anchor": "middle" }, pill).textContent = "FOLLOWING ✓";
        const bubs = Array.from({ length: 12 }, () => svgEl("circle", { r: 10, fill: "url(#bubG)", stroke: "#fff", "stroke-width": 2, opacity: 0 }, top.fx));
        const rise = Array.from({ length: 6 }, () => svgEl("circle", { r: 8, fill: "url(#bubG)", stroke: "#fff", "stroke-width": 2, opacity: 0 }, top.fx));

        // ---------- poses ----------
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const carry = (st, list, key, t, hand = "a") => { for (const p of list) if (inW(p[key], t)) { const k = win(t, p[key][0], p[key][0] + 0.15) * (1 - win(t, p[key][1] - 0.12, p[key][1])); const q = kfAt(p.kf, t); reachTo(st, k, [q[0], q[1] - 4], hand); } };
        const towards = (st, x, k) => { st.torso += k; };
        function topHim(t) {
          const st = standOn(XH, 1, G);
          reachTo(st, 1, [XH + 50, CTY - 14], "a"); reachTo(st, 1, [XH + 70, CTY - 18], "b");
          for (const p of plates.T) if (inW(p.him, t)) { const q = kfAt(p.kf, t); if (q[0] < XH) st.torso -= 6 * win(t, p.him[0], p.him[0] + 0.2); else st.torso += 10; }
          carry(st, plates.T, "him", t);
          const d = win(t, T_DONE, T_DONE + 0.6); st.head = lerp(st.head, 12, d); reachTo(st, d, [JX + 20, stY - 70], "b");
          const tap = win(t, T_TAP - 0.55, T_TAP - 0.15) * (1 - win(t, T_TAP + 0.2, T_TAP + 0.6)); reachTo(st, tap, [FCP[0] - 44, FCP[1] + 52 + 8 * win(t, T_TAP - 0.1, T_TAP)], "a");
          st.head = lerp(st.head, -14, win(t, T_TAG, T_TAG + 0.6) * (1 - win(t, T_TAP + 0.3, T_TAP + 0.8)));
          return st;
        }
        function topHer(t) {
          const st = standOn(XS, -1, G);
          reachTo(st, 1, [XS - 40, CTY - 14], "a"); reachTo(st, 1, [XS - 60, CTY - 18], "b");
          for (const p of plates.T) if (inW(p.her, t)) { const q = kfAt(p.kf, t); st.torso += q[0] > XS ? -4 : 8; if (t > p.her[0] + 0.1 && t < p.her[0] + 0.45) reachTo(st, 1, [q[0] + 20, q[1] - 10 + 8 * Math.sin(t * 22)], "b"); }
          carry(st, plates.T, "her", t);
          const d = win(t, T_DONE, T_DONE + 0.6); st.torso = lerp(st.torso, 16, d); st.head = lerp(st.head, 22, d);
          return st;
        }
        function botHim(t) {
          const st = standOn(XH, 1, G);
          reachTo(st, 1, [XH + 50, CTY - 14], "a"); reachTo(st, 1, [XH + 70, CTY - 18], "b");
          for (const p of plates.B) if (inW(p.him, t)) {
            const q = kfAt(p.kf, t);
            if (q[0] < XH) st.torso -= 6; else if (q[0] > SKX + 30) st.torso += 18 * win(t, p.him[1] - 0.4, p.him[1] - 0.2);
            if (p.scrub && t > p.scrub[1] && t < p.scrub[1] + 0.5) reachTo(st, 1, [q[0] - 6, q[1] - 12 + 8 * Math.sin(t * 24)], "b");
          }
          carry(st, plates.B, "him", t);
          st.head = lerp(st.head, 8, 0.6);
          const sl = win(t, T_SLUMP, T_SLUMP + 0.8); st.torso = lerp(st.torso, 30, sl); st.head = lerp(st.head, 40, sl);
          reachTo(st, sl, [XH + 70, CTY - 12], "a"); reachTo(st, sl, [XH + 110, CTY - 12], "b");
          return st;
        }
        const botSheX = (t) => lerp(XS, 1450, sm(t, T_WALK, T_GONE));
        function botHer(t) {
          const x = botSheX(t), walk = t > T_WALK;
          const st = walk ? walkPose(x, 1, t, T_WALK) : standOn(x, -1, G);
          const f = walk ? 1 : -1;
          st.head = 24;
          reachTo(st, 1, [x + 40 * f, stY - 112], "b");
          if (!walk) {
            reachTo(st, 1, [x + 30 * f, stY - 100], "a");
            for (const p of plates.B) if (p.add && t > p.add - 0.45 && t < p.add + 0.15) { const k = win(t, p.add - 0.45, p.add - 0.3) * (1 - win(t, p.add, p.add + 0.15)); const q = kfAt(p.kf, t); reachTo(st, k, [q[0] + 10, q[1] - 4], "a"); st.torso += 10 * k; }
          } else reachTo(st, 1, [x - 10, stY - 30], "a");
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topT = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botT = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topT.textContent = "BOTH WASH"; botT.textContent = "ONE WASHES";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE WASHES, SHE DRIES"], [4.4, "THE PILE GETS SMALLER"], [T_DONE, "DONE TOGETHER", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE WASHES AND DRIES"], [ADDS[0] - 0.3, "SHE ADDS MORE", "#ff3b30"], [5.2, "IT NEVER ENDS", "#ff3b30"], [T_DROP + 0.2, "UNTIL HE DROPS ONE", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [JX, 330], CS = [540, 1060], ZK = 1.12;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        function drawPlates(list, t) {
          for (const p of list) {
            const vis = t >= p.born && !(p.drop && t > p.drop);
            p.el.g.setAttribute("opacity", vis ? 1 : 0);
            if (!vis) continue;
            const q = kfAt(p.kf, t);
            p.el.g.setAttribute("transform", `translate(${r1(q[0])} ${r1(q[1])}) rotate(${r1(q[2] ? 8 * Math.sin(t * 13) : 0)})`);
            p.el.dirt.setAttribute("opacity", p.scrub ? (1 - sm(t, p.scrub[0], p.scrub[1])).toFixed(3) : 1);
          }
        }
        const washing = (list, t) => list.some((p) => p.scrub && t > p.scrub[0] && t < p.scrub[1]);

        function render(t) {
          // ---- top
          const mp = drawFig(TF.him, livePose(topHim, t, 1.3), 1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          drawPlates(plates.T, t);
          top.water.setAttribute("opacity", washing(plates.T, t) ? 0.85 : 0);
          top.glow.setAttribute("cx", JX); top.glow.setAttribute("cy", stY - 150); top.glow.setAttribute("opacity", (0.5 * win(t, T_HEART, T_HEART + 0.8) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 260},${G} ${JX - 260},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX + 10} ${r1(stY - 230 - 10 * hq)}) scale(${(backOut(hq) * 1.4).toFixed(3)})`);
          // FOLLOW bubble rises from the sink
          const bq = sm(t, T_TAG, T_TAG + 1.3), popped = t > T_TAP;
          fb.setAttribute("opacity", popped ? 0 : sm(t, T_TAG, T_TAG + 0.2).toFixed(3));
          fb.setAttribute("transform", `translate(${r1(lerp(SKX, FCP[0], bq) + 6 * Math.sin(t * 1.7) * bq)} ${r1(lerp(CTY - 30, FCP[1], bq) + 5 * Math.sin(t * 2.3))}) scale(${(0.8 * lerp(0.15, 1, bq) * (1 + 0.03 * Math.sin(t * 5))).toFixed(3)} ${(lerp(0.15, 1, bq) * 0.8 * (1 - 0.03 * Math.sin(t * 5))).toFixed(3)})`);
          const pq = sm(t, T_TAP, T_TAP + 0.35);
          pill.setAttribute("opacity", popped ? 1 : 0);
          pill.setAttribute("transform", `translate(${FCP[0]} ${r1(FCP[1] - 6 * Math.sin(t * 2))}) scale(${(backOut(pq) * 1).toFixed(3)})`);
          bubs.forEach((b, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 12) * Math.PI * 2; b.setAttribute("opacity", popped && q < 1 ? (1 - q).toFixed(3) : 0); b.setAttribute("cx", r1(FCP[0] + Math.cos(a) * 170 * Math.sqrt(q))); b.setAttribute("cy", r1(FCP[1] + Math.sin(a) * 120 * Math.sqrt(q) - 40 * q)); b.setAttribute("r", r1(6 + 8 * (1 - q))); });
          rise.forEach((b, i) => { const t0 = T_DONE + 0.2 + i * 0.5, q = clamp((t - t0) / 2.2, 0, 1); b.setAttribute("opacity", t > t0 && q < 1 && t < T_CTA ? (0.9 * Math.sin(Math.PI * q)).toFixed(3) : 0); b.setAttribute("cx", r1(SKX - 50 + i * 22 + 14 * Math.sin(q * 6 + i))); b.setAttribute("cy", r1(CTY - 30 - q * 260)); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          const bm = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const bf = t > T_WALK ? 1 : -1;
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), bf);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25 * bf)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          drawPlates(plates.B, t);
          bot.water.setAttribute("opacity", washing(plates.B, t) ? 0.7 : 0);
          const dq = clamp((t - (T_DROP + 0.25)) / 0.3, 0, 1);
          shards.forEach((s, i) => { const dir = [-1, 1, 0.3, -0.4][i]; s.setAttribute("opacity", t > T_DROP + 0.25 ? 1 : 0); s.setAttribute("transform", `translate(${r1(SKX - 30 + dir * 70 * Math.sqrt(dq))} ${r1(lerp(CTY - 90, CTY - 20, Math.min(1, (t - T_DROP - 0.25) * 6)) - 30 * Math.sin(Math.PI * dq) * Math.abs(dir))}) rotate(${r1(dir * 140 * dq)})`); });
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.36 * win(t, T_DROP, T_GONE + 0.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE WASHED EVERY PLATE.", L3 = "SHE JUST KEPT ADDING MORE.";
          E("head").innerHTML = `<div>LOVE IS A SINK. #36</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #37 TOMORROW";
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
