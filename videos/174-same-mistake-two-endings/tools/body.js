        //#include rig3
        // ---------- "same mistake. two endings." (SPOTLIGHT SPLIT, run 32, rebuilt 2026-12-15b: 16 s + TWIST: in EXCUSES he picks up a shard after she left, its back says "OUR FIRST DATE ♥", 60 fps): frame 1 her favorite red mug is already falling out of his hand, it shatters on the floor in both panels, "MY FAVORITE MUG!" / "IT SLIPPED!". TOP "EXCUSES" (cold spotlight): he shrugs "IT'S JUST A MUG.", she turns away, a crack opens between them, the light splits and dies, she walks out, he sits next to the shards. BOTTOM "OWN IT" (warm spotlight): "I'M SORRY.", he kneels, gathers every shard, glues them with gold (kintsugi), stands and gives it back, "YOU FIXED IT.", hug, heart. FOLLOW: the gold glue tube on the floor pops its cap, a "+ FOLLOW" pill rises out, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.75, PXs = 16, PWs = 1048, PHs = 500, PY = [356, 876];
        const LW = PWs / K, LH = PHs / K, FY = LH - 120, CX = LW / 2;
        const HIM = "#5aa9ff", HER = "#ff7eb6", MUG = "#e8463c", GOLD = "#ffcf4a";
        const mkGrad = (id, col) => { const g = svgEl("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); svgEl("stop", { offset: 0, "stop-color": col, "stop-opacity": 0.55 }, g); svgEl("stop", { offset: 1, "stop-color": col, "stop-opacity": 0.06 }, g); const r = svgEl("radialGradient", { id: id + "P", cx: 0.5, cy: 0.5, r: 0.5 }, defs); svgEl("stop", { offset: 0, "stop-color": col, "stop-opacity": 0.5 }, r); svgEl("stop", { offset: 1, "stop-color": col, "stop-opacity": 0 }, r); };
        mkGrad("cold", "#8fb4ff"); mkGrad("warm", "#ffa54a");
        let sd = 57; const rr = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
        const ZZ = Array.from({ length: 9 }, (_, j) => (j === 0 ? 0 : (rr() - 0.5) * 40));
        function mkPanel(i, grad, col) {
          const cp = svgEl("clipPath", { id: "pc" + i }, defs);
          svgEl("rect", { x: 0, y: 0, width: LW, height: LH, rx: 26 }, cp);
          const outer = svgEl("g", { transform: `translate(${PXs} ${PY[i]}) scale(${K})` }, SVG);
          const g = svgEl("g", { "clip-path": `url(#pc${i})` }, outer);
          svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#07080d" }, g);
          const cones = [0, 1].map(() => svgEl("path", { fill: `url(#${grad})` }, g));
          const pools = [0, 1].map(() => svgEl("ellipse", { cy: FY, rx: 420, ry: 60, fill: `url(#${grad}P)` }, g));
          const floor = svgEl("path", { fill: "#11131c" }, g);
          const edge = svgEl("path", { fill: "none", stroke: col, "stroke-width": 4, opacity: 0.55 }, g);
          const crack = svgEl("path", { fill: "#000", stroke: "#000", "stroke-width": 3, "stroke-linejoin": "round" }, g);
          svgEl("rect", { x: CX - 70, y: -10, width: 140, height: 34, rx: 10, fill: "#1d2030", stroke: "#000", "stroke-width": 4 }, g);
          const bulb = svgEl("rect", { x: CX - 52, y: 20, width: 104, height: 10, rx: 5, fill: col }, g);
          const back = svgEl("g", {}, g), figs = svgEl("g", {}, g), fx = svgEl("g", {}, g);
          const dark = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#000", opacity: 0 }, g);
          svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 24, fill: "none", stroke: "#22263a", "stroke-width": 6 }, outer);
          return { g, cones, pools, floor, edge, crack, bulb, back, figs, fx, dark };
        }
        const TOP = mkPanel(0, "cold", "#8fb4ff"), BOT = mkPanel(1, "warm", "#ffa54a");
        const cone = (el, cx, hw, a) => { el.setAttribute("d", `M${r1(cx - 46)} 26 L${r1(cx + 46)} 26 L${r1(cx + hw)} ${FY} L${r1(cx - hw)} ${FY} Z`); el.setAttribute("opacity", a.toFixed(3)); };
        function ground(p, w, grow) {
          p.floor.setAttribute("d", `M0 ${FY} L${LW} ${FY} L${LW} ${LH} L0 ${LH} Z`);
          p.edge.setAttribute("d", `M0 ${FY} L${r1(CX - w / 2)} ${FY} M${r1(CX + w / 2)} ${FY} L${LW} ${FY}`);
          const n = Math.max(1, Math.round(grow * 8));
          const L = [], R = [];
          for (let j = 0; j <= n; j++) { const y = FY + ((LH - FY) * j) / 8, ww = Math.max(2, w * (1 - j / 11)); L.push([CX + ZZ[j] - ww / 2, y]); R.push([CX + ZZ[j] + ww / 2, y]); }
          const pts = [...L, ...R.reverse()];
          p.crack.setAttribute("opacity", clamp(w / 8, 0, 1).toFixed(3));
          p.crack.setAttribute("d", grow < 0.02 ? "" : "M" + pts.map((q) => r1(q[0]) + " " + r1(q[1])).join(" L") + " Z");
          return w;
        }
        function mkBub(parent) {
          const g = svgEl("g", { opacity: 0 }, parent);
          const rc = svgEl("rect", { y: -42, height: 64, rx: 20, fill: "#fff", stroke: "#0b0f1a", "stroke-width": 5 }, g);
          const tx = svgEl("text", { x: 0, y: 4, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 36, fill: "#0b0f1a", "text-anchor": "middle" }, g);
          return { g, rc, tx };
        }
        function bub(b, txt, x, y, t, t0, d) {
          const on = t >= t0 && t < t0 + d;
          const a = on ? sm3(t, t0, t0 + 0.15) * (1 - sm3(t, t0 + d - 0.15, t0 + d)) : 0;
          b.g.setAttribute("opacity", a.toFixed(3));
          if (!on) return;
          const w = txt.length * 23 + 46;
          x = clamp(x, w / 2 + 20, LW - w / 2 - 20);
          b.rc.setAttribute("x", r1(-w / 2)); b.rc.setAttribute("width", r1(w)); b.tx.textContent = txt;
          b.g.setAttribute("transform", `translate(${r1(x)} ${r1(y - 10 * (1 - sm3(t, t0, t0 + 0.2)))}) scale(${(0.85 + 0.15 * backOut((t - t0) / 0.25)).toFixed(3)})`);
        }
        function mkFig(panel, col, her, id) {
          const p = makeFig3(panel.figs, col, id);
          const bun = her ? svgEl("circle", { r: 15, fill: col, stroke: shade(col, 0.35), "stroke-width": 5 }, p.g) : null;
          return { p, bun };
        }
        function show(F, pose, f, sx = 1) {
          const q = drawFig(F.p, pose, f);
          if (F.bun) { F.bun.setAttribute("cx", r1(q.head[0] - 24 * f)); F.bun.setAttribute("cy", r1(q.head[1] - 18)); }
          F.p.g.setAttribute("transform", sx === 1 ? "" : `translate(${r1(q.hip[0])} 0) scale(${Math.max(0.04, Math.abs(sx)).toFixed(3)} 1) translate(${r1(-q.hip[0])} 0)`);
          return q;
        }
        const reach = (s, k, p, h = "a") => { s[h + "w"] = k; s[h + "tx"] = p[0]; s[h + "ty"] = p[1]; return s; };
        const turnS = (t, t0, d = 0.32) => (t < t0 ? 1 : t > t0 + d ? -1 : Math.cos(Math.PI * (t - t0) / d));
        const XH = CX - 165, XS = CX + 165, SHY = FY - 268;

        // ---------- the mug: 4 body shards + handle, kintsugi seams ----------
        const SH = [
          [[-32, -36], [4, -36], [-6, -4], [-32, 0]],
          [[4, -36], [32, -36], [32, -8], [-6, -4]],
          [[-32, 0], [-6, -4], [2, 36], [-24, 36], [-32, 28]],
          [[-6, -4], [32, -8], [32, 28], [24, 36], [2, 36]],
        ];
        const CEN = SH.map((s) => [s.reduce((a, p) => a + p[0], 0) / s.length, s.reduce((a, p) => a + p[1], 0) / s.length]).concat([[44, 0]]);
        const SEAM = "M4 -36 L-6 -4 L-32 0 M-6 -4 L32 -8 M-6 -4 L2 36";
        const FLOORP = [[-120, -14, -70], [-40, -12, 110], [40, -16, 200], [120, -14, -150], [-190, -12, 40]];
        function mkMug(panel) {
          const g = svgEl("g", {}, panel.fx);
          const parts = SH.map((s, i) => {
            const pg = svgEl("g", {}, g);
            svgEl("path", { d: "M" + s.map((p) => p.join(" ")).join(" L") + " Z", fill: MUG, stroke: "#2a0a08", "stroke-width": 4, "stroke-linejoin": "round" }, pg);
            if (i === 0) svgEl("path", { d: "M-16 -8 C-26 -14 -24 -26 -16 -20 C-8 -26 -6 -14 -16 -8 Z", fill: "#fff" }, pg);
            if (i === 1) svgEl("path", { d: "M10 -30 L26 -30", stroke: "#ff8a80", "stroke-width": 5, "stroke-linecap": "round" }, pg);
            return pg;
          });
          const hg = svgEl("g", {}, g);
          svgEl("path", { d: "M32 -20 C60 -20 60 20 32 20", fill: "none", stroke: "#2a0a08", "stroke-width": 16, "stroke-linecap": "round" }, hg);
          svgEl("path", { d: "M32 -20 C60 -20 60 20 32 20", fill: "none", stroke: MUG, "stroke-width": 8, "stroke-linecap": "round" }, hg);
          parts.push(hg);
          const seam = svgEl("path", { d: SEAM + " M32 -14 L40 -14", fill: "none", stroke: GOLD, "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, g);
          const glow = svgEl("circle", { r: 70, fill: "url(#warmP)", opacity: 0 }, g);
          g.insertBefore(glow, g.firstChild);
          return { g, parts, seam, glow };
        }
        // mug placed whole at M (rotation rot), or shard i at its own pos
        function placeShard(m, i, pos, rot) { m.parts[i].setAttribute("transform", `translate(${r1(pos[0])} ${r1(pos[1])}) rotate(${r1(rot)}) translate(${r1(-CEN[i][0])} ${r1(-CEN[i][1])})`); }
        const rotP = (p, a) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
        function placeWhole(m, M, rot) { for (let i = 0; i < 5; i++) { const o = rotP(CEN[i], rot); placeShard(m, i, [M[0] + o[0], M[1] + o[1]], rot); } m.seam.setAttribute("transform", `translate(${r1(M[0])} ${r1(M[1])}) rotate(${r1(rot)})`); }
        const DROP0 = [CX - 70, SHY + 40], T_BRK = 0.36, IMP = [CX - 60, FY - 36];
        const floorPos = (i) => [IMP[0] + FLOORP[i][0], FY + FLOORP[i][1]];
        // shared: fall + shatter. returns true if handled
        function mugBreak(m, t) {
          if (t < T_BRK) { const q = t / T_BRK; placeWhole(m, [lerp(DROP0[0], IMP[0], q), lerp(DROP0[1], IMP[1], q * q)], 75 * q); return; }
          const q = sm3(t, T_BRK, T_BRK + 0.4);
          for (let i = 0; i < 5; i++) {
            const o = rotP(CEN[i], 75), a = [IMP[0] + o[0], IMP[1] + o[1]], b = floorPos(i);
            placeShard(m, i, [lerp(a[0], b[0], q), lerp(a[1], b[1], q) - 70 * Math.sin(Math.PI * q) * (0.6 + 0.2 * i % 3)], lerp(75, FLOORP[i][2], q));
          }
        }
        const mT = mkMug(TOP), mB = mkMug(BOT);
        const chips = [TOP, BOT].map((P2) => Array.from({ length: 10 }, () => svgEl("circle", { r: 4, fill: MUG, opacity: 0 }, P2.fx)));

        // ---------- shared moment (0 - 2.8) ----------
        const T_A = 0.75, T_B = 1.75, T_SPLIT = 2.8;
        function sharedHim(s, t, x) {
          reach(s, hold3(t, -0.3, 0.45, 0.2), [DROP0[0] + 20 - 40 * sm3(t, 0, 0.3), DROP0[1] + 10]);
          const k = hold3(t, T_B, T_SPLIT, 0.25); reach(s, k, [x + 40, SHY - 50], "b"); reach(s, Math.max(s.aw, k), t > T_B ? [x + 70, SHY - 40] : [s.atx, s.aty]);
          s.head = lerp(s.head, 22, hold3(t, 0.3, 1.6, 0.3));
          return s;
        }
        function sharedHer(s, t, x) {
          const k = hold3(t, 0.4, T_SPLIT, 0.25);
          reach(s, k, [x - 20, SHY + 6]); reach(s, k, [x - 4, SHY + 14], "b");
          s.head = lerp(s.head, 16, hold3(t, 0.35, 1.0, 0.25)); s.torso -= 4 * k;
          return s;
        }

        // ---------- TOP: EXCUSES ----------
        const T_SHRUG = 2.95, T_TURN_S = 4.3, T_WALK = 7.6, T_SIT = 8.1, T_LIFT = 8.9, T_READ = 9.6;
        const topW = (t) => 420 * sm3(t, 4.4, 7.6);
        const tH = mkFig(TOP, HIM, false, "tH"), tS = mkFig(TOP, HER, true, "tS");
        function topHim(t) {
          const x = XH - topW(t) / 2;
          let s = standOn(x, 1, FY);
          if (t < T_SPLIT) return sharedHim(s, t, x);
          const sh = hold3(t, T_SHRUG, T_SHRUG + 1.3, 0.25);
          reach(s, sh, [x + 70, SHY - 10 - 14 * Math.sin((t - T_SHRUG) * 6) * sh]); reach(s, sh, [x - 50, SHY - 10], "b");
          s.head = lerp(s.head, -10, sh);
          s.head = lerp(s.head, 14, sm3(t, 5.5, 6.5));
          const k = sm3(t, T_SIT, T_SIT + 0.7);
          if (k > 0) { const fs = base({ hx: x - 20, hy: FY - 44, torso: 30, head: 34, ax: x + 70, ay: FY, bx: x + 56, by: FY - 4 }); reach(fs, 1, [x + 64, FY - 70]); reach(fs, 1, [x + 50, FY - 64], "b"); s = mixPose(s, fs, k); }
          // TWIST: picks up a shard and reads its back
          const lf = sm3(t, T_LIFT, T_LIFT + 0.6); if (lf > 0) { reach(s, lf, [lerp(floorPos(2)[0], x + 110, lf), lerp(floorPos(2)[1] - 6, FY - 190, lf)]); s.head = lerp(s.head, 8, lf); s.torso -= 14 * lf; }
          return s;
        }
        function topHer(t) {
          const x = XS + topW(t) / 2;
          let s = standOn(x, t > T_TURN_S + 0.16 ? 1 : -1, FY);
          if (t < T_SPLIT) return sharedHer(s, t, x);
          const cr = hold3(t, T_SPLIT - 0.2, T_WALK + 0.3, 0.3);
          reach(s, cr, [x - 20 * (t > T_TURN_S + 0.16 ? -1 : 1), SHY + 6]); reach(s, cr, [x - 4 * (t > T_TURN_S + 0.16 ? -1 : 1), SHY + 14], "b");
          s.head = lerp(s.head, 20, sm3(t, 3.4, 3.9));
          if (t > T_WALK) { const w = walk3(x, 1, walkD(t, T_WALK, 13, 210), FY); s = mixPose(s, w, sm3(t, T_WALK, T_WALK + 0.3)); }
          return s;
        }
        // ---------- BOTTOM: OWN IT ----------
        const T_KNEEL = 3.3, T_GATHER = [3.7, 5.0], T_GLUE = [5.0, 6.0], T_UP = 6.0, T_GIVE = 6.5, T_TAKE = 6.9, T_HUG = 7.5;
        const KX = XH + 10, MA = [KX + 92, FY - 118];
        const bH = mkFig(BOT, HIM, false, "bH"), bS = mkFig(BOT, HER, true, "bS");
        const kneel = (x) => base({ hx: x, hy: FY - 92, torso: 22, head: 26, ax: x + 70, ay: FY, bx: x - 40, by: FY - 2 });
        const mugBot = (t) => { // position of the repaired mug
          let M = MA;
          const up = sm3(t, T_UP, T_GIVE), give = sm3(t, T_GIVE, T_TAKE), hug = sm3(t, T_TAKE, T_HUG + 0.3);
          M = [lerp(M[0], XH + 120, up), lerp(M[1], SHY + 50, up)];
          M = [lerp(M[0], CX, give), M[1]];
          M = [lerp(M[0], CX + 40, hug), lerp(M[1], SHY + 70, hug)];
          return M;
        };
        const bHx = (t) => XH + 40 * sm3(t, T_GIVE, T_TAKE) + 60 * sm3(t, T_HUG - 0.3, T_HUG + 0.3);
        const bSx = (t) => XS - 70 * sm3(t, T_GIVE, T_TAKE) - 20 * sm3(t, T_HUG - 0.3, T_HUG + 0.3);
        function botHim(t) {
          const x = bHx(t);
          let s = standOn(x, 1, FY);
          if (t < T_SPLIT) return sharedHim(s, t, x);
          s.head = lerp(s.head, 16, hold3(t, T_SPLIT, T_KNEEL, 0.3));
          const kn = hold3(t, T_KNEEL, T_UP + 0.3, 0.35);
          if (kn > 0) s = mixPose(s, kneel(KX), kn);
          // gather: the hand goes to each shard in turn, then to the assembly point
          if (t > T_GATHER[0] - 0.3 && t < T_GLUE[1]) {
            const seg = (T_GATHER[1] - T_GATHER[0]) / 5, j = clamp(Math.floor((t - T_GATHER[0]) / seg), 0, 4), ph = ((t - T_GATHER[0]) / seg) - j;
            const fp = floorPos(j), tgt = t < T_GATHER[1] ? (ph < 0.5 ? [lerp(MA[0], fp[0], Math.sin(Math.PI * ph)), lerp(MA[1], fp[1] - 10, Math.sin(Math.PI * ph))] : [lerp(fp[0], MA[0], (ph - 0.5) * 2), lerp(fp[1] - 10, MA[1], (ph - 0.5) * 2)]) : [MA[0] + 6 * Math.sin(t * 22), MA[1] + 6];
            reach(s, hold3(t, T_GATHER[0] - 0.3, T_GLUE[1], 0.3), tgt);
            reach(s, hold3(t, T_GATHER[0] - 0.3, T_GLUE[1], 0.3), [MA[0] - 30, MA[1] + 20], "b");
          }
          const M = mugBot(t), hd = hold3(t, T_GLUE[1] - 0.1, T_TAKE + 0.1, 0.25);
          if (hd > 0) { reach(s, hd, [M[0] - 34, M[1] + 6]); reach(s, hd, [M[0] - 30, M[1] + 26], "b"); }
          const hg = sm3(t, T_HUG - 0.2, T_HUG + 0.4);
          if (hg > 0) { reach(s, hg, [bSx(t) - 10, SHY + 10]); reach(s, hg, [bSx(t) - 30, SHY + 40], "b"); s.torso += 8 * hg; s.head = lerp(s.head, 14, hg); }
          return s;
        }
        function botHer(t) {
          const x = bSx(t);
          let s = standOn(x, -1, FY);
          if (t < T_SPLIT) return sharedHer(s, t, x);
          const cr = hold3(t, T_SPLIT - 0.2, T_GIVE, 0.3);
          reach(s, cr, [x - 20, SHY + 6]); reach(s, cr, [x - 4, SHY + 14], "b");
          s.head = lerp(s.head, 18, hold3(t, 3.2, T_UP, 0.4));
          const M = mugBot(t), tk = sm3(t, T_GIVE + 0.1, T_TAKE);
          if (tk > 0) { reach(s, tk, [M[0] + 34, M[1] + 6]); reach(s, tk, [M[0] + 28, M[1] + 24], "b"); }
          s.head = lerp(s.head, -12, hold3(t, T_TAKE, T_HUG, 0.3));
          s.torso += 7 * sm3(t, T_HUG - 0.2, T_HUG + 0.4);
          const tp = hold3(t, T_TAP - 0.35, T_TAP + 0.45, 0.25);
          if (tp > 0) reach(s, tp, [TUBE[0] + 40, PILLY + 26], "b");
          return s;
        }
        const T_CTA = 12.6, T_TAP = 13.4, TUBE = [CX + 330, FY - 14], PILLY = FY - 300;
        const bubs = Array.from({ length: 9 }, (_, i) => mkBub(i < 3 ? TOP.fx : BOT.fx));
        const backLbl = svgEl("g", { opacity: 0 }, TOP.g);
        svgEl("rect", { x: -150, y: -30, width: 300, height: 60, rx: 14, fill: "#fff4f6", stroke: "#ff3b5c", "stroke-width": 4 }, backLbl);
        const blT = svgEl("text", { x: 0, y: 11, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 30, fill: "#ff3b5c", "text-anchor": "middle" }, backLbl); blT.textContent = "OUR FIRST DATE ♥";
        svgEl("path", { d: "M0 30 L0 58", stroke: "#ff3b5c", "stroke-width": 3, "stroke-dasharray": "4 4" }, backLbl);
        const heart = svgEl("path", { d: "M0 22 C-40 -6 -28 -40 0 -22 C28 -40 40 -6 0 22 Z", fill: "#ff3b5c", stroke: "#0b0f1a", "stroke-width": 5, opacity: 0 }, BOT.fx);
        const sparks = Array.from({ length: 14 }, () => svgEl("circle", { r: 5, fill: GOLD, opacity: 0 }, BOT.fx));
        const tube = svgEl("g", {}, BOT.fx);
        svgEl("path", { d: "M-46 -14 L30 -14 L46 -6 L46 6 L30 14 L-46 14 L-52 0 Z", fill: "#f2f2f2", stroke: "#0b0f1a", "stroke-width": 4 }, tube);
        svgEl("rect", { x: -30, y: -9, width: 46, height: 18, rx: 4, fill: GOLD }, tube);
        const cap = svgEl("rect", { x: 46, y: -8, width: 18, height: 16, rx: 4, fill: "#0b0f1a" }, tube);
        const tubeG = svgEl("circle", { r: 0, fill: GOLD, opacity: 0.9 }, BOT.fx);
        const pill = svgEl("g", { opacity: 0 }, BOT.fx);
        const pR = svgEl("rect", { x: -120, y: -32, width: 240, height: 64, rx: 32, fill: "#fff", stroke: "#ff3b30", "stroke-width": 5 }, pill);
        const pT = svgEl("text", { x: 0, y: 12, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 34, fill: "#ff3b30", "text-anchor": "middle" }, pill);

        // ---------- screen texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:162px;text-align:center;font-size:76px;color:#fff;letter-spacing:-0.01em"); T1.textContent = "SAME MISTAKE.";
        const T2 = div("left:0;width:1080px;top:244px;text-align:center;font-size:76px;color:#ffa54a;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(255,165,74,0.5)"); T2.textContent = "TWO ENDINGS.";
        const LB1 = div(`left:${PXs + 34}px;top:${PY[0] + 24}px;font-size:24px;letter-spacing:0.3em;color:#8fb4ff`); LB1.textContent = "EXCUSES";
        const LB2 = div(`left:${PXs + 34}px;top:${PY[1] + 24}px;font-size:24px;letter-spacing:0.3em;color:#ffa54a`); LB2.textContent = "OWN IT";
        const MSG = div("left:0;width:1080px;top:1400px;text-align:center;font-size:40px;color:#fff;opacity:0"); MSG.textContent = "IT WAS NEVER ABOUT THE MUG.";
        const ASK = div("left:0;width:1080px;top:1458px;text-align:center;font-size:30px;color:#ffa54a;opacity:0"); ASK.textContent = "DO YOU GET EXCUSES OR A SORRY?";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", ""); fade.style.position = "absolute";

        function chipFx(list, t) { list.forEach((c, j) => { const q = clamp((t - T_BRK) / 0.6, 0, 1), a = -Math.PI * (0.1 + 0.8 * j / 9); c.setAttribute("opacity", q > 0 && q < 1 ? (1 - q).toFixed(3) : 0); c.setAttribute("cx", r1(IMP[0] + Math.cos(a) * 120 * q)); c.setAttribute("cy", r1(IMP[1] + 20 + Math.sin(a) * 110 * q + 160 * q * q)); }); }

        function render(t) {
          // TOP
          const wt = ground(TOP, topW(t), sm3(t, 4.4, 5.4));
          const sp = sm3(t, 4.4, 7.6), dimT = 1 - 0.65 * sm3(t, 5.5, 9.5);
          cone(TOP.cones[0], CX - wt / 2 - 90 * sp, lerp(420, 210, sp), 0.95 * dimT);
          cone(TOP.cones[1], CX + wt / 2 + 90 * sp, lerp(1, 210, sp), 0.95 * dimT * sm3(t, 4.4, 5.0) * (1 - sm3(t, 9.0, 10.5)));
          TOP.pools.forEach((p, j) => { p.setAttribute("cx", r1(j ? CX + wt / 2 + 90 * sp : CX - wt / 2 - 90 * sp)); p.setAttribute("opacity", (dimT * (j ? sm3(t, 4.4, 5) * (1 - sm3(t, 9, 10.5)) : 1)).toFixed(3)); });
          TOP.bulb.setAttribute("opacity", (0.4 + 0.6 * dimT).toFixed(3));
          const th = show(tH, livePose(topHim, t, 0.4), 1);
          const ts = show(tS, livePose(topHer, t, 1.4), t > T_TURN_S + 0.16 ? 1 : -1, turnS(t, T_TURN_S));
          mugBreak(mT, t); chipFx(chips[0], t);
          if (t > T_BRK + 0.4) for (let i = 0; i < 5; i++) { const fp = floorPos(i); placeShard(mT, i, [fp[0] - topW(t) / 2 * (fp[0] < CX ? 1 : -1) * 0, fp[1]], FLOORP[i][2]); }
          if (t > T_LIFT) { const h = th.hands[0], q = sm3(t, T_LIFT, T_LIFT + 0.6), fp = floorPos(2); placeShard(mT, 2, [lerp(fp[0], h[0] + 6, q), lerp(fp[1], h[1] - 14, q)], lerp(FLOORP[2][2], 0, q)); }
          const rq = sm3(t, T_READ, T_READ + 0.35);
          backLbl.setAttribute("opacity", rq.toFixed(3));
          backLbl.setAttribute("transform", `translate(${r1(th.hands[0][0] + 20)} ${r1(th.hands[0][1] - 96)}) scale(${(0.6 + 0.4 * backOut(rq)).toFixed(3)})`);
          bub(bubs[0], "MY FAVORITE MUG!", ts.head[0] - 40, ts.head[1] - 86, t, T_A, 1.0);
          bub(bubs[1], "IT SLIPPED!", th.head[0] + 40, th.head[1] - 86, t, T_B, 1.0);
          bub(bubs[2], "IT'S JUST A MUG.", th.head[0] + 60, th.head[1] - 86, t, T_SHRUG + 0.05, 1.5);
          TOP.dark.setAttribute("opacity", (0.35 * sm3(t, 8.5, 10.5)).toFixed(3));
          // BOTTOM
          ground(BOT, 0, 0);
          const upB = sm3(t, T_GLUE[1], 8.0);
          cone(BOT.cones[0], CX, lerp(420, 520, upB), 0.95 + 0.05 * upB);
          cone(BOT.cones[1], CX, 1, 0);
          BOT.pools[0].setAttribute("cx", CX); BOT.pools[0].setAttribute("rx", r1(lerp(420, 600, upB))); BOT.pools[1].setAttribute("opacity", 0);
          const bh = show(bH, livePose(botHim, t, 0.7), 1);
          const bs = show(bS, livePose(botHer, t, 1.9), -1);
          chipFx(chips[1], t);
          if (t < T_GATHER[0]) mugBreak(mB, t);
          else {
            const seg = (T_GATHER[1] - T_GATHER[0]) / 5, M = mugBot(t);
            for (let i = 0; i < 5; i++) {
              const q = sm3(t, T_GATHER[0] + seg * (i + 0.5), T_GATHER[0] + seg * (i + 1)), fp = floorPos(i), tg = [MA[0] + CEN[i][0], MA[1] + CEN[i][1]];
              if (t < T_GLUE[0] + 0.01) placeShard(mB, i, [lerp(fp[0], tg[0], q), lerp(fp[1], tg[1], q) - 40 * Math.sin(Math.PI * q)], lerp(FLOORP[i][2], 0, q));
              else placeShard(mB, i, [M[0] + CEN[i][0] * (1 + 0.15 * (1 - sm3(t, T_GLUE[0], T_GLUE[0] + 0.5))), M[1] + CEN[i][1] * (1 + 0.15 * (1 - sm3(t, T_GLUE[0], T_GLUE[0] + 0.5)))], 0);
            }
            mB.seam.setAttribute("transform", `translate(${r1(M[0])} ${r1(M[1])})`);
            mB.seam.setAttribute("opacity", sm3(t, T_GLUE[0] + 0.3, T_GLUE[1]).toFixed(3));
            mB.glow.setAttribute("cx", r1(M[0])); mB.glow.setAttribute("cy", r1(M[1])); mB.glow.setAttribute("opacity", (hold3(t, T_GLUE[0] + 0.3, T_GLUE[1] + 0.8, 0.3) * (0.8 + 0.2 * Math.sin(t * 9))).toFixed(3));
          }
          sparks.forEach((c, j) => { const q = clamp((t - T_GLUE[1] + 0.3 - j * 0.03) / 1.0, 0, 1), a = (j / 14) * Math.PI * 2, M = mugBot(t); c.setAttribute("opacity", q > 0 && q < 1 ? (1 - q).toFixed(3) : 0); c.setAttribute("cx", r1(M[0] + Math.cos(a) * 110 * q)); c.setAttribute("cy", r1(M[1] + Math.sin(a) * 90 * q)); });
          bub(bubs[3], "MY FAVORITE MUG!", bs.head[0] - 40, bs.head[1] - 86, t, T_A, 1.0);
          bub(bubs[4], "IT SLIPPED!", bh.head[0] + 40, bh.head[1] - 86, t, T_B, 1.0);
          bub(bubs[5], "I'M SORRY.", bh.head[0] + 60, bh.head[1] - 86, t, T_SPLIT + 0.1, 1.2);
          bub(bubs[6], "YOU FIXED IT?!", bs.head[0] - 40, bs.head[1] - 86, t, T_TAKE + 0.05, 1.3);
          const hq = clamp((t - 7.9) / 0.35, 0, 1);
          heart.setAttribute("opacity", t > 7.9 ? 1 : 0);
          heart.setAttribute("transform", `translate(${r1((bh.head[0] + bs.head[0]) / 2)} ${r1(Math.min(bh.head[1], bs.head[1]) - 70 - 6 * Math.sin(t * 4))}) scale(${(1.4 * backOut(hq) * (1 + 0.06 * Math.sin(t * 7))).toFixed(3)})`);
          // CTA: glue tube pops its cap, a pill rises out
          const pop = t > T_CTA;
          tube.setAttribute("transform", `translate(${TUBE[0]} ${TUBE[1]}) rotate(${r1(-6 * Math.sin(Math.PI * clamp((t - T_CTA) / 0.3, 0, 1)))})`);
          cap.setAttribute("x", pop ? r1(46 + 60 * sm3(t, T_CTA, T_CTA + 0.3)) : 46); cap.setAttribute("y", pop ? r1(-8 - 70 * Math.sin(Math.PI * clamp((t - T_CTA) / 0.5, 0, 1))) : -8);
          tubeG.setAttribute("cx", TUBE[0] + 52); tubeG.setAttribute("cy", TUBE[1]); tubeG.setAttribute("r", r1(14 * hold3(t, T_CTA, T_CTA + 0.8, 0.2)));
          const dq = sm3(t, T_CTA + 0.1, T_CTA + 0.55), tapped = t > T_TAP;
          const py = lerp(TUBE[1], PILLY, backOut(clamp((t - T_CTA - 0.1) / 0.5, 0, 1)));
          pill.setAttribute("opacity", dq.toFixed(3));
          pill.setAttribute("transform", `translate(${TUBE[0] + 40} ${r1(py + 4 * Math.sin(t * 3))}) scale(${((0.3 + 0.7 * dq) * (tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.3, 0, 1)) : 1)).toFixed(3)})`);
          pT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; pR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); pT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          MSG.style.opacity = sm3(t, 10.4, 10.8).toFixed(3); MSG.style.transform = `translateY(${r1(14 * (1 - sm3(t, 10.4, 10.8)))}px)`;
          ASK.style.opacity = sm3(t, 14.0, 14.4).toFixed(3);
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
