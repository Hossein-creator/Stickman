        //#include rig3
        // ---------- "who survives the ice?" (LANES, run 32, 14 s, 60 fps): 4 couples crossing the same frozen lake at night towards a warm cabin. PHONE: both walk staring at phones, he walks past the THIN ICE sign and breaks through, she never looks up. PROUD: "THIS WAY." / "NO. THAT WAY.", they walk apart, the crack runs between them, the floe splits and they drift apart. JEALOUS: he waves at someone, "WHO WAS THAT?!", she stomps, the ice breaks under both. EFFORT: the ice breaks under her, he lies flat, "HOLD ON!", pulls her out, they reach the shore hand in hand, hug, 1ST. FOLLOW: a wooden sign pops out of the snow on the shore "+ FOLLOW", she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.62, LX = 16, LWs = 1048, LHs = 276, LY = [322, 606, 890, 1174];
        const LW = LWs / K, LH = LHs / K, FY = LH - 52, SHORE = 1160;
        const COL = ["#b05cff", "#ff4d5e", "#36d07a", "#4f9dff"], NAME = ["PHONE COUPLE", "PROUD COUPLE", "JEALOUS COUPLE", "EFFORT COUPLE"];
        const sky = svgEl("linearGradient", { id: "skyG", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#121a36" }, sky); svgEl("stop", { offset: 1, "stop-color": "#1d2c4a" }, sky);
        const iceG = svgEl("linearGradient", { id: "iceG", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#bfe3ff" }, iceG); svgEl("stop", { offset: 1, "stop-color": "#5d8fc4" }, iceG);
        const warm = svgEl("radialGradient", { id: "warmG", cx: 0.5, cy: 0.5, r: 0.5 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#ffcf7a", "stop-opacity": 0.6 }, warm); svgEl("stop", { offset: 1, "stop-color": "#ffcf7a", "stop-opacity": 0 }, warm);
        const L3 = [];
        function mkLane(i) {
          const cp = svgEl("clipPath", { id: "lc" + i }, defs);
          svgEl("rect", { x: 0, y: 0, width: LW, height: LH, rx: 24 }, cp);
          const outer = svgEl("g", { transform: `translate(${LX} ${LY[i]}) scale(${K})` }, SVG);
          const g = svgEl("g", { "clip-path": `url(#lc${i})` }, outer);
          svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "url(#skyG)" }, g);
          let s = 23 + i * 977;
          const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
          for (let j = 0; j < 30; j++) svgEl("circle", { cx: r() * LW, cy: r() * (FY - 150), r: 1.5 + r() * 2, fill: "#fff", opacity: (0.3 + 0.5 * r()).toFixed(2) }, g);
          // far pines
          for (let x = -40; x < LW; x += 70 + r() * 50) { const h = 70 + r() * 70; svgEl("path", { d: `M${r1(x)} ${FY - 30} L${r1(x + 30)} ${r1(FY - 30 - h)} L${r1(x + 60)} ${FY - 30} Z`, fill: "#0f1a2e" }, g); }
          svgEl("rect", { x: 0, y: FY - 34, width: LW, height: 40, fill: "#20314f" }, g);
          // shore + cabin
          const sun = svgEl("circle", { cx: 1440, cy: FY - 90, r: 420, fill: "url(#warmG)", opacity: 0.25 }, g);
          svgEl("rect", { x: 1350, y: FY - 160, width: 220, height: 150, fill: "#4a3428", stroke: "#0b0f1a", "stroke-width": 6 }, g);
          svgEl("path", { d: `M1330 ${FY - 156} L1460 ${FY - 250} L1590 ${FY - 156} Z`, fill: "#e8eef8", stroke: "#0b0f1a", "stroke-width": 6 }, g);
          svgEl("rect", { x: 1390, y: FY - 120, width: 56, height: 48, fill: "#ffcf6a", stroke: "#0b0f1a", "stroke-width": 5 }, g);
          svgEl("rect", { x: 1480, y: FY - 112, width: 54, height: 102, fill: "#2c1e16", stroke: "#0b0f1a", "stroke-width": 5 }, g);
          const water = svgEl("rect", { x: 0, y: FY - 4, width: SHORE, height: LH - FY + 4, fill: "#06101f" }, g);
          const back = svgEl("g", {}, g), figs = svgEl("g", {}, g);
          // ice slab (two halves so it can split), drawn over the figures so sinking bodies disappear
          const slab = [0, 1].map(() => svgEl("g", {}, g));
          const holes = svgEl("g", {}, g), cracks = svgEl("path", { fill: "none", stroke: "#0d2240", "stroke-width": 4, "stroke-linejoin": "round" }, g);
          svgEl("path", { d: `M${SHORE - 30} ${FY + 4} Q${SHORE + 40} ${FY - 26} ${SHORE + 140} ${FY - 10} L${LW} ${FY - 10} L${LW} ${LH} L${SHORE - 30} ${LH} Z`, fill: "#e8eef8", stroke: "#9fb3cc", "stroke-width": 4 }, g);
          const fx = svgEl("g", {}, g), snowG = svgEl("g", {}, g);
          const flakes = Array.from({ length: 50 }, () => svgEl("circle", { r: 3, fill: "#fff", opacity: 0.7 }, snowG));
          const sr = flakes.map(() => [r(), r(), r()]);
          const gray = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#05060c", opacity: 0 }, g);
          const frame = svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 22, fill: "none", stroke: "#2a3050", "stroke-width": 6 }, outer);
          return { g, back, figs, slab, holes, cracks, fx, flakes, sr, gray, frame, sun, water };
        }
        for (let i = 0; i < 4; i++) L3.push(mkLane(i));
        // slab half: from x0 to x1 (ice top face + front)
        function slabHalf(sg, x0, x1) {
          svgEl("rect", { x: x0, y: FY, width: x1 - x0, height: LH - FY, fill: "url(#iceG)", stroke: "#0b0f1a", "stroke-width": 4 }, sg);
          svgEl("rect", { x: x0, y: FY - 6, width: x1 - x0, height: 12, fill: "#eaf6ff" }, sg);
          for (let x = x0 + 40; x < x1 - 40; x += 160) svgEl("path", { d: `M${x} ${FY + 14} l60 0`, stroke: "#ffffff", "stroke-width": 4, opacity: 0.5, "stroke-linecap": "round" }, sg);
        }
        const SPX = [SHORE, 970, SHORE, SHORE];
        L3.forEach((ln, i) => { slabHalf(ln.slab[0], -10, SPX[i]); if (SPX[i] < SHORE) slabHalf(ln.slab[1], SPX[i], SHORE); });
        // jagged hole in the ice at x, width w (0..1 open)
        function mkHole(ln) { return { p: svgEl("path", { fill: "#06101f", stroke: "#0b0f1a", "stroke-width": 4 }, ln.holes), ring: svgEl("ellipse", { fill: "none", stroke: "#bfe3ff", "stroke-width": 4, opacity: 0 }, ln.holes) }; }
        function drawHole(h, x, w, t, t0) {
          if (w < 0.01) { h.p.setAttribute("d", ""); h.ring.setAttribute("opacity", 0); return; }
          const W = 90 * w;
          h.p.setAttribute("d", `M${r1(x - W)} ${FY - 6} L${r1(x - W * 0.6)} ${FY + 18} L${r1(x - W * 0.8)} ${FY + 40} L${r1(x - W * 0.3)} ${LH} L${r1(x + W * 0.4)} ${LH} L${r1(x + W * 0.7)} ${FY + 34} L${r1(x + W * 0.5)} ${FY + 14} L${r1(x + W)} ${FY - 6} Z`);
          const q = ((t - t0) * 0.9) % 1;
          h.ring.setAttribute("cx", r1(x)); h.ring.setAttribute("cy", FY); h.ring.setAttribute("rx", r1(W * (0.4 + 0.8 * q))); h.ring.setAttribute("ry", r1(10 * (0.4 + 0.8 * q))); h.ring.setAttribute("opacity", (0.6 * (1 - q)).toFixed(3));
        }
        // crack: zigzag growing out from x0 in both directions, amount 0..1, length L
        function crackPath(x0, a, L, sd2) {
          if (a < 0.01) return "";
          let s = sd2; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
          let out = "";
          for (const dir of [-1, 1]) { let x = x0, y = FY - 2; out += `M${r1(x)} ${r1(y)}`; const n = Math.ceil(6 * a); for (let j = 0; j < n; j++) { x += dir * (L / 6) * Math.min(1, 6 * a - j); y = FY - 2 + (r() - 0.3) * 30; out += ` L${r1(x)} ${r1(y)}`; } }
          for (let j = 0; j < Math.ceil(4 * a); j++) { const x = x0 + (r() - 0.5) * L * a; out += ` M${r1(x)} ${FY} L${r1(x + (r() - 0.5) * 40)} ${r1(FY + 30 + r() * 25)}`; }
          return out;
        }
        const splash = (ln) => Array.from({ length: 12 }, () => svgEl("circle", { r: 7, fill: "#cfeaff", opacity: 0 }, ln.fx));
        function drawSplash(arr, x, t, t0) { arr.forEach((c, j) => { const q = clamp((t - t0) / 0.8, 0, 1), a = -Math.PI * (0.15 + 0.7 * j / 11); c.setAttribute("opacity", q > 0 && q < 1 ? (1 - q).toFixed(3) : 0); c.setAttribute("cx", r1(x + Math.cos(a) * 130 * q)); c.setAttribute("cy", r1(FY + Math.sin(a) * 160 * q + 220 * q * q)); }); }

        const phoneEl = (parent) => svgEl("rect", { x: -13, y: -22, width: 26, height: 44, rx: 6, fill: "#9fd0ff", stroke: "#0b0f1a", "stroke-width": 5 }, parent);
        function mkBub(parent) {
          const g = svgEl("g", { opacity: 0 }, parent);
          const rc = svgEl("rect", { y: -40, height: 62, rx: 18, fill: "#fff", stroke: "#0b0f1a", "stroke-width": 5 }, g);
          const tx = svgEl("text", { x: 0, y: 4, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 34, fill: "#0b0f1a", "text-anchor": "middle" }, g);
          return { g, rc, tx };
        }
        function bub(b, txt, x, y, t, t0, d) {
          const on = t >= t0 && t < t0 + d;
          const a = on ? sm3(t, t0, t0 + 0.15) * (1 - sm3(t, t0 + d - 0.15, t0 + d)) : 0;
          b.g.setAttribute("opacity", a.toFixed(3));
          if (!on) return;
          const w = txt.length * 22 + 44;
          x = clamp(x, 560 + w / 2, LW - 20 - w / 2);
          b.rc.setAttribute("x", r1(-w / 2)); b.rc.setAttribute("width", r1(w)); b.tx.textContent = txt;
          b.g.setAttribute("transform", `translate(${r1(x)} ${r1(y - 10 * (1 - sm3(t, t0, t0 + 0.2)))}) scale(${(0.85 + 0.15 * backOut((t - t0) / 0.25)).toFixed(3)})`);
        }
        function mkFig(lane, col, her, id) {
          const p = makeFig3(lane.figs, col, id);
          const bun = her ? svgEl("circle", { r: 15, fill: col, stroke: shade(col, 0.35), "stroke-width": 5 }, p.g) : null;
          const drip = Array.from({ length: 3 }, () => svgEl("circle", { r: 5, fill: "#a9d4ff", opacity: 0 }, lane.fx));
          return { p, bun, drip };
        }
        function show(F, pose, f, t, wet = 0, sx = 1) {
          const rr = drawFig(F.p, pose, f);
          if (F.bun) { F.bun.setAttribute("cx", r1(rr.head[0] - 24 * f)); F.bun.setAttribute("cy", r1(rr.head[1] - 18)); }
          F.p.g.setAttribute("transform", sx === 1 ? "" : `translate(${r1(rr.hip[0])} 0) scale(${sx.toFixed(3)} 1) translate(${r1(-rr.hip[0])} 0)`);
          F.drip.forEach((d, j) => { const q = (t * 1.4 + j / 3) % 1; d.setAttribute("opacity", (wet * 0.9 * (1 - q)).toFixed(3)); d.setAttribute("cx", r1(rr.hip[0] + (j - 1) * 22)); d.setAttribute("cy", r1(rr.hip[1] + 20 + 70 * q)); });
          return rr;
        }
        const reach = (s, k, p, h = "a") => { s[h + "w"] = k; s[h + "tx"] = p[0]; s[h + "ty"] = p[1]; return s; };
        const sink = (s, d) => { s.hy += d; s.ay += d; s.by += d; return s; };
        const flail = (s, t, k, x) => { reach(s, k, [x - 50 + 20 * Math.sin(t * 17), s.hy - 230 + 20 * Math.cos(t * 15)]); reach(s, k, [x + 50 + 20 * Math.cos(t * 16), s.hy - 230 + 20 * Math.sin(t * 14)], "b"); return s; };

        // ---------- lane 0: PHONE ----------
        const A = L3[0];
        { const sg = svgEl("g", {}, A.back); svgEl("path", { d: `M965 ${FY} L965 ${FY - 150}`, stroke: "#3a2a20", "stroke-width": 10 }, sg); svgEl("rect", { x: 900, y: FY - 196, width: 130, height: 56, rx: 6, fill: "#e9d7b0", stroke: "#0b0f1a", "stroke-width": 5 }, sg); const tx = svgEl("text", { x: 965, y: FY - 160, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 24, fill: "#c0392b", "text-anchor": "middle" }, sg); tx.textContent = "THIN ICE"; }
        const A_him = mkFig(A, COL[0], false, "a0h"), A_her = mkFig(A, shade(COL[0], 1.25), true, "a0s");
        const A_ph = [phoneEl(A.fx), phoneEl(A.fx)], A_b = mkBub(A.fx), A_b2 = mkBub(A.fx), A_hole = mkHole(A), A_sp = splash(A);
        const A_BRK = 5.5;
        const aHx = (t) => 660 + walkD(t, 0, A_BRK, 80);
        const A_HX = 660 + walkD(A_BRK, 0, A_BRK, 80);
        function aHim(t) {
          let s = t < A_BRK ? walk3(660, 1, walkD(t, 0, A_BRK, 80), FY) : standOn(A_HX, 1, FY);
          s.head = 24; reach(s, 1 - sm3(t, A_BRK, A_BRK + 0.2), [aHx(t) + 50, FY - 196]);
          const k = sm3(t, A_BRK, A_BRK + 0.7);
          if (k > 0) { sink(s, 330 * k); flail(s, t, sm3(t, A_BRK, A_BRK + 0.2), A_HX); s.head = lerp(s.head, -20, k); }
          return s;
        }
        function aHer(t) {
          const s = t < 6.0 ? walk3(580, 1, walkD(t, 0.1, 6.0, 55), FY) : standOn(580 + walkD(6, 0.1, 6, 55), 1, FY);
          s.head = 24; reach(s, 1, [580 + walkD(t, 0.1, 6.0, 55) + 50, FY - 196]);
          return s;
        }
        // ---------- lane 1: PROUD ----------
        const B = L3[1];
        const B_him = mkFig(B, COL[1], false, "b1h"), B_her = mkFig(B, shade(COL[1], 1.2), true, "b1s");
        const B_b1 = mkBub(B.fx), B_b2 = mkBub(B.fx);
        const B_GO = 3.0, B_SPL = 4.5;
        const bDrift = (t) => 170 * sm3(t, B_SPL, 8.5);
        function bHim(t) {
          const x = 900 - walkD(t, B_GO, 4.4, 70) - bDrift(t);
          let s = t > B_GO && t < 4.4 ? walk3(900 - bDrift(t), -1, walkD(t, B_GO, 4.4, 70), FY) : standOn(x, -1, FY);
          const pt = hold3(t, 0.3, 2.2, 0.25); reach(s, pt, [x - 140, FY - 250]);
          const cr = sm3(t, 4.5, 4.9); reach(s, cr, [x - 28, FY - 196]); reach(s, cr, [x - 10, FY - 206], "b");
          s.head = lerp(s.head, -16, hold3(t, 5.2, 8, 0.4));
          return s;
        }
        function bHer(t) {
          const x = 1040 + walkD(t, B_GO + 0.15, 4.5, 70) + bDrift(t);
          let s = t > B_GO + 0.15 && t < 4.5 ? walk3(1040 + bDrift(t), 1, walkD(t, B_GO + 0.15, 4.5, 70), FY) : standOn(x, 1, FY);
          const pt = hold3(t, 1.6, 2.9, 0.25); reach(s, pt, [x + 140, FY - 250]);
          const cr = sm3(t, 4.6, 5.0); reach(s, cr, [x + 28, FY - 196]); reach(s, cr, [x + 10, FY - 206], "b");
          s.head = lerp(s.head, -16, hold3(t, 5.4, 8, 0.4));
          return s;
        }
        // ---------- lane 2: JEALOUS ----------
        const C = L3[2];
        const C_him = mkFig(C, COL[2], false, "c2h"), C_her = mkFig(C, shade(COL[2], 1.2), true, "c2s");
        const C_b0 = mkBub(C.fx), C_b1 = mkBub(C.fx), C_b2 = mkBub(C.fx), C_hole = mkHole(C), C_sp = splash(C);
        const C_ST = [2.9, 3.45, 4.0], C_BRK = 4.8, C_HX = 930;
        function cHim(t) {
          let s = standOn(860, t < 1.9 ? -1 : 1, FY);
          const wv = hold3(t, 0.2, 1.5, 0.2); reach(s, wv, [t < 1.9 ? 780 + 20 * Math.sin(t * 14) : 940, FY - 320]);
          const pl = hold3(t, 2.9, C_BRK, 0.3); reach(s, pl, [940, FY - 230]); reach(s, pl, [920, FY - 250], "b");
          const k = sm3(t, C_BRK, C_BRK + 0.7);
          if (k > 0) { sink(s, 330 * k); flail(s, t, sm3(t, C_BRK, C_BRK + 0.2), 860); }
          return s;
        }
        function cHer(t) {
          const s = standOn(1000, -1, FY);
          for (const st of C_ST) { const q = clamp((t - st + 0.25) / 0.3, 0, 1); s.ay -= 70 * Math.sin(Math.PI * q); s.ax += 10 * Math.sin(Math.PI * q); }
          const fi = hold3(t, 1.6, C_BRK, 0.3); reach(s, fi, [1030, FY - 160]); reach(s, fi, [970, FY - 160], "b");
          s.head = lerp(s.head, -8, fi);
          const k = sm3(t, C_BRK, C_BRK + 0.7);
          if (k > 0) { sink(s, 330 * k); flail(s, t, sm3(t, C_BRK, C_BRK + 0.2), 1000); }
          return s;
        }
        // ---------- lane 3: EFFORT ----------
        const D = L3[3];
        const D_him = mkFig(D, COL[3], false, "d3h"), D_her = mkFig(D, shade(COL[3], 1.25), true, "d3s");
        const D_b1 = mkBub(D.fx), D_b2 = mkBub(D.fx), D_hole = mkHole(D), D_sp = splash(D);
        const D_heart = svgEl("path", { d: "M0 22 C-40 -6 -28 -40 0 -22 C28 -40 40 -6 0 22 Z", fill: "#ff3b5c", stroke: "#0b0f1a", "stroke-width": 5, opacity: 0 }, D.fx);
        const D_BRK = 2.5, D_LIE = [3.0, 3.5], D_PULL = [4.1, 5.0], D_UP = [5.0, 5.6], D_GO = 5.7, D_ARR = 8.3, D_HUG = 8.5, D_WIN = 9.2;
        const D_HX = 660 + walkD(D_BRK, 0, D_BRK, 80);
        const dHerX = (t) => t < D_BRK ? 660 + walkD(t, 0, D_BRK, 80) : t < D_GO ? D_HX - 110 * sm3(t, D_PULL[0], D_PULL[1]) : D_HX - 110 + walkD(t, D_GO, D_ARR, 260);
        const dHimX = (t) => t < D_BRK ? 560 + walkD(t, 0, D_BRK, 80) : t < D_GO ? D_HX - 100 - 140 * sm3(t, D_LIE[0], D_LIE[1]) * (1 - sm3(t, D_UP[0], D_UP[1])) : D_HX - 220 + walkD(t, D_GO, D_ARR, 260);
        function dHim(t) {
          const x = dHimX(t);
          let s = t < D_BRK ? walk3(560, 1, walkD(t, 0, D_BRK, 80), FY) : t > D_GO ? walk3(D_HX - 220, 1, walkD(t, D_GO, D_ARR, 260), FY) : standOn(x, 1, FY);
          const lie = hold3(t, D_LIE[0], D_UP[1], 0.45);
          if (lie > 0) { const lp = base({ hx: x - 40, hy: FY - 26, torso: 84, head: -60, ax: x - 190, ay: FY - 6, bx: x - 170, by: FY - 2 }); s = mixPose(s, lp, lie); }
          const hx = dHerX(t);
          const hold = t < D_BRK ? 1 - sm3(t, D_BRK - 0.2, D_BRK) : t > D_GO - 0.2 ? sm3(t, D_GO - 0.2, D_GO) * (1 - sm3(t, D_HUG - 0.2, D_HUG)) : 0;
          if (hold > 0) reach(s, hold, [(x + hx) / 2, FY - 190]);
          if (lie > 0.3) { reach(s, lie, [hx - 40, FY - 20 + 60 * (1 - sm3(t, D_PULL[0], D_PULL[1]))]); reach(s, lie, [hx - 60, FY - 10 + 60 * (1 - sm3(t, D_PULL[0], D_PULL[1]))], "b"); }
          const hg = sm3(t, D_HUG, D_HUG + 0.5);
          if (hg > 0) { reach(s, hg, [x + 90, FY - 250]); reach(s, hg, [x + 70, FY - 220], "b"); s.torso += 8 * hg; }
          return s;
        }
        function dHer(t) {
          const x = dHerX(t);
          let s = t < D_BRK ? walk3(660, 1, walkD(t, 0, D_BRK, 80), FY) : t > D_GO ? walk3(D_HX - 110, 1, walkD(t, D_GO, D_ARR, 260), FY) : standOn(x, -1, FY);
          const sk = sm3(t, D_BRK, D_BRK + 0.4) * (1 - sm3(t, D_PULL[0], D_PULL[1]));
          if (sk > 0) { sink(s, 160 * sk); flail(s, t, sm3(t, D_BRK, D_BRK + 0.2) * (1 - sm3(t, D_LIE[1], D_LIE[1] + 0.3)), x); }
          const gr = hold3(t, D_LIE[1], D_UP[0] + 0.2, 0.3);
          if (gr > 0) { reach(s, gr, [x - 40, FY - 20 + 60 * (1 - sm3(t, D_PULL[0], D_PULL[1]))]); reach(s, gr, [x - 60, FY - 10 + 60 * (1 - sm3(t, D_PULL[0], D_PULL[1]))], "b"); s.torso -= 20 * gr; }
          const kn = hold3(t, D_PULL[1] - 0.1, D_UP[1], 0.3);
          if (kn > 0) s = mixPose(s, base({ hx: x, hy: FY - 70, torso: -30, head: 10, ax: x - 60, ay: FY, bx: x + 40, by: FY }), kn * 0.8);
          const hold = t < D_BRK ? 1 - sm3(t, D_BRK - 0.2, D_BRK) : t > D_GO - 0.2 ? sm3(t, D_GO - 0.2, D_GO) * (1 - sm3(t, D_HUG - 0.2, D_HUG)) : 0;
          if (hold > 0) reach(s, hold, [(x + dHimX(t)) / 2, FY - 190], "b");
          const hg = sm3(t, D_HUG, D_HUG + 0.5);
          if (hg > 0) { reach(s, hg, [x - 100, FY - 250]); reach(s, hg, [x - 80, FY - 220], "b"); s.torso += 8 * hg; }
          const tp = hold3(t, T_TAP - 0.35, T_TAP + 0.45, 0.25);
          if (tp > 0) reach(s, tp, [SIGNX - 10, FY - 230]);
          return s;
        }
        const T_CTA = 10.2, T_TAP = 11.0, SIGNX = 1270;
        const sign = svgEl("g", { opacity: 0 }, D.fx);
        svgEl("path", { d: `M0 0 L0 -150`, stroke: "#3a2a20", "stroke-width": 12 }, sign);
        const sR = svgEl("rect", { x: -110, y: -232, width: 220, height: 76, rx: 12, fill: "#fff", stroke: "#ff3b30", "stroke-width": 6 }, sign);
        const sT = svgEl("text", { x: 0, y: -182, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 36, fill: "#ff3b30", "text-anchor": "middle" }, sign);
        const snowP = Array.from({ length: 10 }, () => svgEl("circle", { r: 7, fill: "#fff", opacity: 0 }, D.fx));

        // ---------- screen texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:150px;text-align:center;font-size:72px;color:#fff;letter-spacing:-0.01em");
        T1.textContent = "WHO SURVIVES";
        const T2 = div("left:0;width:1080px;top:226px;text-align:center;font-size:84px;color:#9fd8ff;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(159,216,255,0.55)");
        T2.textContent = "THE ICE?";
        const HD = [0, 1, 2, 3].map((i) => {
          const lab = div(`left:${LX + 26}px;top:${LY[i] + 14}px;font-size:25px;color:${COL[i]};letter-spacing:0.02em`);
          lab.innerHTML = `<span style="display:inline-block;width:13px;height:13px;border-radius:50%;background:${COL[i]};margin-right:9px;vertical-align:2px"></span>${NAME[i]}`;
          const barBg = div(`left:${LX + 26}px;top:${LY[i] + 52}px;width:150px;height:11px;border-radius:6px;background:rgba(255,255,255,0.14)`, "");
          barBg.style.position = "absolute";
          const bar = document.createElement("div"); bar.style.cssText = `height:100%;border-radius:6px;background:${COL[i]}`; barBg.appendChild(bar);
          const pct = div(`left:${LX + 190}px;top:${LY[i] + 44}px;font-size:22px;color:#fff`);
          return { lab, bar, pct };
        });
        const FIRST = div(`left:${LX + 300}px;top:${LY[3] + 12}px;font-size:24px;padding:4px 12px;border-radius:8px;background:#f5c542;color:#1a1300;opacity:0`);
        FIRST.textContent = "1ST";
        const MSG = div("left:0;width:1080px;top:1466px;text-align:center;font-size:40px;color:#fff;opacity:0");
        MSG.textContent = "THE ICE DIDN'T BREAK THEM.";
        const ASK = div("left:0;width:1080px;top:1522px;text-align:center;font-size:32px;color:#9fd8ff;opacity:0");
        ASK.textContent = "WHICH COUPLE ARE YOU? 1, 2, 3 OR 4?";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", "");
        fade.style.position = "absolute";

        const LOVE = [
          (t) => 70 * (1 - sm3(t, 0.3, 6.2)),
          (t) => 70 - 20 * sm3(t, 0.2, 3.0) - 50 * sm3(t, 3.4, 7.2),
          (t) => 70 - 15 * sm3(t, 1.6, 2.6) - 55 * sm3(t, 2.9, 5.6),
          (t) => 70 + 10 * sm3(t, 3.0, 4.0) + 10 * sm3(t, D_PULL[1], 6) + 10 * sm3(t, D_HUG, 9.0),
        ];
        const OUT = [6.3, 7.3, 5.7, 99];
        function snow(lane, t) {
          lane.flakes.forEach((d, j) => {
            const [a, b, c] = lane.sr[j];
            const y = ((b * (LH + 40) + t * 90 * (0.7 + 0.6 * c)) % (LH + 40)) - 20;
            const x = (a * LW + 30 * Math.sin(t * 1.3 + j)) % LW;
            d.setAttribute("cx", r1(x)); d.setAttribute("cy", r1(y)); d.setAttribute("r", r1(2 + 3 * c));
          });
        }

        function render(t) {
          // lane 0
          const ah = show(A_him, livePose(aHim, t, 0.3), 1, t);
          const as = show(A_her, livePose(aHer, t, 1.3), 1, t);
          A_ph[0].setAttribute("opacity", (1 - sm3(t, A_BRK, A_BRK + 0.2)).toFixed(3)); A_ph[0].setAttribute("transform", `translate(${r1(ah.hands[0][0])} ${r1(ah.hands[0][1] - 10)})`);
          A_ph[1].setAttribute("transform", `translate(${r1(as.hands[0][0])} ${r1(as.hands[0][1] - 10)})`);
          A.cracks.setAttribute("d", crackPath(A_HX, sm3(t, 4.3, A_BRK), 220, 77));
          drawHole(A_hole, A_HX, sm3(t, A_BRK, A_BRK + 0.25), t, A_BRK); drawSplash(A_sp, A_HX, t, A_BRK + 0.05);
          bub(A_b, "HOLD ON.", ah.head[0] + 190, as.head[1] + 40, t, 1.0, 1.3);
          bub(A_b2, "ONE SEC.", ah.head[0] + 190, ah.head[1] + 40, t, 2.7, 1.3);
          // lane 1
          const dr = bDrift(t);
          B.slab[0].setAttribute("transform", `translate(${r1(-dr)} ${r1(6 * Math.sin(t * 2) * sm3(t, B_SPL, B_SPL + 1))}) rotate(${r1(-2 * sm3(t, B_SPL, 8))} 970 ${FY})`);
          B.slab[1].setAttribute("transform", `translate(${r1(dr)} ${r1(6 * Math.sin(t * 2 + 1) * sm3(t, B_SPL, B_SPL + 1))}) rotate(${r1(2 * sm3(t, B_SPL, 8))} 970 ${FY})`);
          B.cracks.setAttribute("d", crackPath(970, sm3(t, 3.4, B_SPL) * (1 - sm3(t, B_SPL, B_SPL + 0.3)), 60, 31) + (t < B_SPL ? ` M970 ${FY - 4} L${r1(970 + 10 * Math.sin(t * 9))} ${r1(FY + (LH - FY) * sm3(t, 3.4, B_SPL))}` : ""));
          const bh = show(B_him, livePose(bHim, t, 0.7), -1, t);
          const bs = show(B_her, livePose(bHer, t, 2.1), 1, t);
          bub(B_b1, "THIS WAY.", bh.head[0] - 190, bh.head[1] + 40, t, 0.4, 1.4);
          bub(B_b2, "NO. THAT WAY.", bs.head[0] + 230, bs.head[1] + 40, t, 1.7, 1.4);
          // lane 2
          const ch = show(C_him, livePose(cHim, t, 0.2), t < 1.9 ? -1 : 1, t);
          const cs = show(C_her, livePose(cHer, t, 1.1), -1, t);
          C.cracks.setAttribute("d", crackPath(C_HX + 60, sm3(t, C_ST[0], C_ST[0] + 0.15) * 0.35 + sm3(t, C_ST[1], C_ST[1] + 0.15) * 0.3 + sm3(t, C_ST[2], C_ST[2] + 0.15) * 0.35, 260, 53));
          drawHole(C_hole, C_HX, 1.6 * sm3(t, C_BRK, C_BRK + 0.25), t, C_BRK); drawSplash(C_sp, C_HX, t, C_BRK + 0.05);
          bub(C_b0, "HI!", ch.head[0] - 130, ch.head[1] + 40, t, 0.4, 1.1);
          bub(C_b1, "WHO WAS THAT?!", cs.head[0] + 260, cs.head[1] + 40, t, 1.7, 1.3);
          bub(C_b2, "NOBODY!", ch.head[0] - 190, ch.head[1] + 40, t, 3.05, 1.3);
          // lane 3
          const dh = show(D_him, livePose(dHim, t, 0.5), 1, t, 0);
          const dsf = t > D_BRK && t < D_GO ? -1 : 1;
          const ds = show(D_her, livePose(dHer, t, 1.6), dsf, t, sm3(t, D_PULL[1], D_PULL[1] + 0.3) * (1 - sm3(t, 8.0, 9.0)));
          D.cracks.setAttribute("d", crackPath(D_HX, sm3(t, 1.9, D_BRK), 160, 19));
          drawHole(D_hole, D_HX, sm3(t, D_BRK, D_BRK + 0.25), t, D_BRK); drawSplash(D_sp, D_HX, t, D_BRK + 0.05);
          bub(D_b1, "HELP!", ds.head[0] + 130, ds.head[1] + 10, t, D_BRK + 0.25, 1.0);
          bub(D_b2, "HOLD ON! I GOT YOU.", dh.head[0] + 120, dh.head[1] - 70, t, 3.55, 1.5);
          const hq = clamp((t - 8.9) / 0.35, 0, 1);
          D_heart.setAttribute("opacity", t > 8.9 ? 1 : 0);
          D_heart.setAttribute("transform", `translate(${r1((dh.head[0] + ds.head[0]) / 2)} ${r1(Math.min(dh.head[1], ds.head[1]) - 30 - 6 * Math.sin(t * 4))}) scale(${(1.2 * backOut(hq) * (1 + 0.06 * Math.sin(t * 7))).toFixed(3)})`);
          D.sun.setAttribute("opacity", (0.25 + 0.7 * sm3(t, 8.0, 9.4)).toFixed(3));
          // CTA sign
          const sq = sm3(t, T_CTA, T_CTA + 0.35), tapped = t > T_TAP;
          sign.setAttribute("opacity", sq > 0 ? 1 : 0);
          sign.setAttribute("transform", `translate(${SIGNX} ${r1(FY - 6 + 240 * (1 - backOut(clamp((t - T_CTA) / 0.45, 0, 1))))}) scale(${(tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.3, 0, 1)) : 1).toFixed(3)})`);
          sT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; sT.setAttribute("font-size", tapped ? 30 : 36);
          sR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); sT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          snowP.forEach((c, j) => { const q = clamp((t - T_CTA) / 0.7, 0, 1), a = -Math.PI * (0.1 + 0.8 * j / 9); c.setAttribute("opacity", q > 0 && q < 1 ? (1 - q).toFixed(3) : 0); c.setAttribute("cx", r1(SIGNX + Math.cos(a) * 120 * q)); c.setAttribute("cy", r1(FY - 10 + Math.sin(a) * 90 * q + 120 * q * q)); });
          // all lanes
          L3.forEach((ln, i) => {
            snow(ln, t);
            const o = sm3(t, OUT[i], OUT[i] + 0.6);
            ln.gray.setAttribute("opacity", (0.55 * o).toFixed(3));
            ln.g.style.filter = o > 0.01 ? `saturate(${(1 - 0.9 * o).toFixed(3)})` : "";
            const v = Math.max(0, Math.round(LOVE[i](t)));
            HD[i].bar.style.width = v + "%";
            HD[i].bar.style.background = v < 25 ? "#ff3b30" : COL[i];
            HD[i].pct.textContent = `LOVE ${v}%`;
            HD[i].pct.style.color = v < 25 ? "#ff6a60" : "#fff";
            HD[i].lab.style.opacity = (1 - 0.6 * o).toFixed(3);
          });
          const w = sm3(t, D_WIN, D_WIN + 0.4);
          D.frame.setAttribute("stroke", w > 0.5 ? "#f5c542" : "#2a3050"); D.frame.setAttribute("stroke-width", r1(6 + 6 * w));
          FIRST.style.opacity = w.toFixed(3); FIRST.style.transform = `scale(${(0.6 + 0.4 * backOut((t - D_WIN) / 0.35)).toFixed(3)})`;
          MSG.style.opacity = sm3(t, 9.5, 9.9).toFixed(3); MSG.style.transform = `translateY(${r1(14 * (1 - sm3(t, 9.5, 9.9)))}px)`;
          ASK.style.opacity = sm3(t, 11.7, 12.1).toFixed(3);
          fade.style.opacity = sm3(t, DUR - 0.35, DUR - 0.02).toFixed(3);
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
