        //#include rig3
        // ---------- TEST "who survives the storm?" (NEW FORMAT test 2026-12-15, lanes shape after Mostly Animated "Who Escapes the Grave?"; own relationship story): 4 couples in the same storm with ONE umbrella each: PHONE / PROUD / JEALOUS / EFFORT. Live LOVE % bars, losers go gray, EFFORT gets the gold 1ST frame. FOLLOW: pill next to the 1ST badge. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.62, LX = 16, LWs = 1048, LHs = 276, LY = [322, 606, 890, 1174];
        const LW = LWs / K, LH = LHs / K, FY = LH - 40, SEATY = FY - 126;
        const COL = ["#b05cff", "#ff4d5e", "#36d07a", "#4f9dff"], NAME = ["PHONE COUPLE", "PROUD COUPLE", "JEALOUS COUPLE", "EFFORT COUPLE"];
        const sky = svgEl("linearGradient", { id: "skyG", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#1b2140" }, sky); svgEl("stop", { offset: 1, "stop-color": "#0a0c16" }, sky);
        const warm = svgEl("radialGradient", { id: "warmG", cx: 0.5, cy: 0.5, r: 0.5 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#ffcf7a", "stop-opacity": 0.55 }, warm); svgEl("stop", { offset: 1, "stop-color": "#ffcf7a", "stop-opacity": 0 }, warm);
        const L3 = [];
        function mkLane(i) {
          const cp = svgEl("clipPath", { id: "lc" + i }, defs);
          svgEl("rect", { x: 0, y: 0, width: LW, height: LH, rx: 24 }, cp);
          const outer = svgEl("g", { transform: `translate(${LX} ${LY[i]}) scale(${K})` }, SVG);
          const g = svgEl("g", { "clip-path": `url(#lc${i})` }, outer);
          svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "url(#skyG)" }, g);
          let s = 17 + i * 1013;
          const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
          for (let x = -20; x < LW;) {
            const w = 90 + r() * 120, h = 110 + r() * 190;
            svgEl("rect", { x, y: FY - h, width: w - 10, height: h, fill: "#131830" }, g);
            for (let wy = FY - h + 22; wy < FY - 40; wy += 36) for (let wx = x + 16; wx < x + w - 34; wx += 30) if (r() < 0.3) svgEl("rect", { x: wx, y: wy, width: 12, height: 16, fill: "#ffd27a", opacity: (0.18 + 0.3 * r()).toFixed(2) }, g);
            x += w;
          }
          const lx = LW - 250;
          svgEl("path", { d: `M${lx - 80} ${FY} L${lx + 40} ${FY - 300} L${lx + 160} ${FY} Z`, fill: "#ffe2a0", opacity: 0.06 }, g);
          svgEl("path", { d: `M${lx} ${FY} L${lx} ${FY - 310} L${lx + 40} ${FY - 310}`, stroke: "#2c3352", "stroke-width": 10, fill: "none" }, g);
          svgEl("rect", { x: lx + 26, y: FY - 316, width: 30, height: 12, rx: 4, fill: "#ffe2a0" }, g);
          svgEl("rect", { x: 0, y: FY, width: LW, height: LH - FY, fill: "#191c2a" }, g);
          svgEl("path", { d: `M0 ${FY} L${LW} ${FY}`, stroke: "#343b5c", "stroke-width": 5 }, g);
          const sun = svgEl("circle", { cx: 860, cy: 150, r: 420, fill: "url(#warmG)", opacity: 0 }, g);
          const back = svgEl("g", {}, g), figs = svgEl("g", {}, g), fx = svgEl("g", {}, g), rainG = svgEl("g", {}, g);
          const drops = Array.from({ length: 80 }, () => svgEl("path", { stroke: "#a9bcff", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, rainG));
          const sr = drops.map(() => [r(), r(), r()]);
          const gray = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#05060c", opacity: 0 }, g);
          const frame = svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 22, fill: "none", stroke: "#2a3050", "stroke-width": 6 }, outer);
          return { g, back, figs, fx, drops, sr, gray, frame, sun };
        }
        for (let i = 0; i < 4; i++) L3.push(mkLane(i));

        // ---------- props ----------
        const UMB = "#f5c542";
        function mkUmb(parent) {
          const g = svgEl("g", {}, parent);
          const handle = svgEl("path", { d: "M0 0 L0 210 Q0 238 -24 232", fill: "none", stroke: "#2b2b2b", "stroke-width": 9, "stroke-linecap": "round" }, g);
          const cl = svgEl("path", { fill: UMB, stroke: shade(UMB, 0.45), "stroke-width": 6, "stroke-linejoin": "round" }, g);
          const cr = svgEl("path", { fill: shade(UMB, 0.85), stroke: shade(UMB, 0.45), "stroke-width": 6, "stroke-linejoin": "round" }, g);
          return { g, handle, cl, cr };
        }
        // open 0..1, flip 0..1 (inside out); split: left/right halves fly apart
        function drawUmb(u, x, y, rot, open, flip = 0, split = 0) {
          const W = lerp(26, 250, open), h = lerp(60, 92, open) * (1 - 2 * flip);
          const half = (sgn) => `M0 ${-h * 0.15} Q${sgn * W * 0.32} ${-h * 1.05} ${sgn * W / 2} 0 Q${sgn * W * 0.38} -14 ${sgn * W / 4} 0 Q${sgn * W * 0.12} -14 0 0 Z`;
          u.cl.setAttribute("d", half(-1)); u.cr.setAttribute("d", half(1));
          const q = split, fy = 260 * q * q;
          u.cl.setAttribute("transform", `translate(${r1(-230 * q)} ${r1(-160 * q + fy)}) rotate(${r1(-70 * q)})`);
          u.cr.setAttribute("transform", `translate(${r1(230 * q)} ${r1(-150 * q + fy)}) rotate(${r1(75 * q)})`);
          u.g.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})`);
        }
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
          b.rc.setAttribute("x", r1(-w / 2)); b.rc.setAttribute("width", r1(w)); b.tx.textContent = txt;
          b.g.setAttribute("transform", `translate(${r1(x)} ${r1(y - 10 * (1 - sm3(t, t0, t0 + 0.2)))}) scale(${(0.85 + 0.15 * backOut((t - t0) / 0.25)).toFixed(3)})`);
        }
        function mkFig(lane, col, her, id) {
          const p = makeFig3(lane.figs, col, id);
          const bun = her ? svgEl("circle", { r: 15, fill: col, stroke: shade(col, 0.35), "stroke-width": 5 }, p.g) : null;
          const drip = Array.from({ length: 3 }, () => svgEl("circle", { r: 5, fill: "#a9bcff", opacity: 0 }, lane.fx));
          return { p, bun, drip };
        }
        function show(F, pose, f, t, wet = 0, sx = 1) {
          const rr = drawFig(F.p, pose, f);
          if (F.bun) { F.bun.setAttribute("cx", r1(rr.head[0] - 24 * f)); F.bun.setAttribute("cy", r1(rr.head[1] - 18)); }
          F.p.g.setAttribute("transform", sx === 1 ? "" : `translate(${r1(rr.hip[0])} 0) scale(${sx.toFixed(3)} 1) translate(${r1(-rr.hip[0])} 0)`);
          F.drip.forEach((d, j) => { const q = (t * 1.4 + j / 3) % 1; d.setAttribute("opacity", (wet * 0.9 * (1 - q)).toFixed(3)); d.setAttribute("cx", r1(rr.head[0] + (j - 1) * 22)); d.setAttribute("cy", r1(rr.head[1] + 20 + 70 * q)); });
          return rr;
        }
        const reach = (s, k, p, h = "a") => { s[h + "w"] = k; s[h + "tx"] = p[0]; s[h + "ty"] = p[1]; return s; };
        const sitP = (x, f) => base({ hx: x, hy: SEATY, torso: 6, head: 4, ax: x + 74 * f, ay: FY, bx: x + 56 * f, by: FY });
        const floorSit = (x, f) => base({ hx: x - 30 * f, hy: FY - 44, torso: -22, head: 8, ax: x + 110 * f, ay: FY, bx: x + 86 * f, by: FY - 6 });
        const flipX = (t, t0, d = 0.3) => (t < t0 ? 1 : t > t0 + d ? -1 : Math.cos(Math.PI * (t - t0) / d));
        const bench = (lane, x0, x1) => { svgEl("rect", { x: x0, y: SEATY + 4, width: x1 - x0, height: 16, rx: 5, fill: "#4a3a2c", stroke: "#0b0f1a", "stroke-width": 5 }, lane.back); for (const x of [x0 + 20, x1 - 20]) svgEl("path", { d: `M${x} ${SEATY + 20} L${x} ${FY}`, stroke: "#2e241b", "stroke-width": 10 }, lane.back); svgEl("rect", { x: x0, y: SEATY - 70, width: x1 - x0, height: 14, rx: 5, fill: "#4a3a2c", stroke: "#0b0f1a", "stroke-width": 5 }, lane.back); };

        // ---------- lane 0: PHONE (back to back on a bench, phones, umbrella stays closed) ----------
        const A = L3[0];
        bench(A, 700, 1060);
        const A_u = mkUmb(A.back);
        const A_him = mkFig(A, COL[0], false, "a0h"), A_her = mkFig(A, shade(COL[0], 1.25), true, "a0s");
        const A_ph = [phoneEl(A.fx), phoneEl(A.fx)], A_b = mkBub(A.fx), A_b2 = mkBub(A.fx);
        const A_OUT = 7.6, A_GO = 8.2;
        function aHim(t) {
          let s = sitP(800, -1); s.head = 22; reach(s, hold3(t, -1, A_OUT + 0.3, 0.3), [740, FY - 196]);
          const k = sm3(t, A_OUT, A_GO + 0.1);
          if (k > 0) s = mixPose(s, walk3(800, -1, walkD(t, A_GO, 13, 170), FY), k);
          return s;
        }
        function aHer(t) {
          let s = sitP(960, 1); s.head = 22; reach(s, hold3(t, -1, A_OUT + 0.3, 0.3), [1020, FY - 196]);
          const k = sm3(t, A_OUT, A_GO + 0.1);
          if (k > 0) s = mixPose(s, walk3(960, 1, walkD(t, A_GO + 0.2, 13, 170), FY), k);
          return s;
        }
        // ---------- lane 1: PROUD (tug of war over the one umbrella, it rips) ----------
        const B = L3[1];
        const B_u = mkUmb(B.back);
        const B_him = mkFig(B, COL[1], false, "b1h"), B_her = mkFig(B, shade(COL[1], 1.2), true, "b1s");
        const B_b1 = mkBub(B.fx), B_b2 = mkBub(B.fx);
        const B_RIP = 4.6;
        const bUx = (t) => 860 + 60 * Math.sin(t * 3.4) * (1 - sm3(t, B_RIP - 0.2, B_RIP));
        function bHim(t) {
          let s = standOn(730, 1, FY); s.torso = -10 - 6 * Math.sin(t * 3.4 + 1); s.hx += -14 * Math.sin(t * 3.4);
          const ux = bUx(t), k = 1 - sm3(t, B_RIP, B_RIP + 0.2);
          reach(s, k, [ux - 20, FY - 128]); reach(s, k, [ux - 34, FY - 150], "b");
          const f = sm3(t, B_RIP, B_RIP + 0.35); if (f > 0) s = mixPose(s, floorSit(660, 1), f);
          return s;
        }
        function bHer(t) {
          let s = standOn(990, -1, FY); s.torso = -10 + 6 * Math.sin(t * 3.4 + 1); s.hx += -14 * Math.sin(t * 3.4);
          const ux = bUx(t), k = 1 - sm3(t, B_RIP, B_RIP + 0.2);
          reach(s, k, [ux + 20, FY - 128]); reach(s, k, [ux + 34, FY - 150], "b");
          const f = sm3(t, B_RIP, B_RIP + 0.35); if (f > 0) s = mixPose(s, floorSit(1060, -1), f);
          return s;
        }
        // ---------- lane 2: JEALOUS (his phone buzzes, she grabs it, walks off, lightning hits the dropped umbrella) ----------
        const C = L3[2];
        const C_u = mkUmb(C.back);
        const C_him = mkFig(C, COL[2], false, "c2h"), C_her = mkFig(C, shade(COL[2], 1.2), true, "c2s");
        const C_ph = phoneEl(C.fx), C_note = svgEl("g", { opacity: 0 }, C.fx);
        svgEl("rect", { x: -92, y: -34, width: 184, height: 50, rx: 14, fill: "#fff", stroke: "#0b0f1a", "stroke-width": 4 }, C_note);
        const C_nt = svgEl("text", { x: 0, y: 2, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 28, fill: "#ff3b6b", "text-anchor": "middle" }, C_note); C_nt.textContent = "♥ SARAH";
        const C_b1 = mkBub(C.fx), C_b2 = mkBub(C.fx);
        const C_bolt = svgEl("path", { fill: "#fff8c8", stroke: "#ffe066", "stroke-width": 4, opacity: 0 }, C.fx);
        const C_BUZZ = 1.0, C_GRAB = 1.9, C_TURN = 4.9, C_DROP = 5.6, C_BOLT = 6.4;
        function cHim(t) {
          let s = standOn(860, -1, FY);
          const hu = 1 - sm3(t, C_DROP, C_DROP + 0.3);
          reach(s, hu, [800, FY - 140]);
          reach(s, 1 - sm3(t, C_GRAB, C_GRAB + 0.4), [900, FY - 190], "b");
          reach(s, sm3(t, C_DROP + 0.2, C_DROP + 0.6), [700, FY - 210]);
          s.head = lerp(s.head, -10, hold3(t, 3.8, 5.4));
          return s;
        }
        function cHer(t) {
          let s = standOn(700, 1, FY);
          const g = hold3(t, C_GRAB - 0.2, C_TURN, 0.35);
          reach(s, g, [lerp(890, 790, sm3(t, C_GRAB + 0.3, C_GRAB + 0.7)), FY - 200]);
          s.head = lerp(s.head, 14, hold3(t, C_GRAB + 0.6, 3.9));
          if (t > C_TURN + 0.2) s = walk3(700, -1, walkD(t, C_TURN + 0.2, 13, 190), FY);
          return s;
        }
        // ---------- lane 3: EFFORT (he opens it over HER, gets wet; she pulls him in; it flips away; they hug, 1ST) ----------
        const D = L3[3];
        const D_u = mkUmb(D.back);
        const D_him = mkFig(D, COL[3], false, "d3h"), D_her = mkFig(D, shade(COL[3], 1.25), true, "d3s");
        const D_b1 = mkBub(D.fx), D_b2 = mkBub(D.fx);
        const D_heart = svgEl("path", { d: "M0 22 C-40 -6 -28 -40 0 -22 C28 -40 40 -6 0 22 Z", fill: "#ff3b5c", stroke: "#0b0f1a", "stroke-width": 5, opacity: 0 }, D.fx);
        const D_OPEN = [0.3, 0.9], D_PULL = 3.7, D_GUST = 5.0, D_FLIP = 5.5, D_HUG = 6.5, D_WIN = 8.8;
        const dHimX = (t) => 790 + 60 * sm3(t, D_PULL, D_PULL + 0.6);
        const dUx = (t) => lerp(lerp(830, 910, sm3(t, 0.5, 1.3)), 905, sm3(t, D_PULL, D_PULL + 0.6));
        function dHim(t) {
          let s = standOn(790, 1, FY);
          if (t > D_PULL) s = walk3(790, 1, 60 * sm3(t, D_PULL, D_PULL + 0.6), FY);
          const x = dHimX(t), hu = 1 - sm3(t, D_FLIP + 0.1, D_FLIP + 0.4), hg = sm3(t, D_HUG, D_HUG + 0.5);
          const um = [dUx(t) - 6, FY - 150], hugA = [x + 90, FY - 250];
          reach(s, Math.max(hu, hg), [lerp(um[0], hugA[0], hg), lerp(um[1], hugA[1], hg)]);
          reach(s, hg, [x + 70, FY - 220], "b");
          s.head = lerp(s.head, 10, hold3(t, 1.4, D_PULL));
          s.torso += 8 * hg;
          return s;
        }
        function dHer(t) {
          let s = standOn(940, -1, FY);
          const hg = sm3(t, D_HUG, D_HUG + 0.5);
          s.hx -= 8 * hg; s.ax -= 8 * hg; s.bx -= 8 * hg;
          const pl = hold3(t, D_PULL - 0.3, D_PULL + 0.9, 0.3);
          reach(s, hg, [s.hx - 100, FY - 250]);
          reach(s, Math.max(hg, pl), hg > 0 ? [s.hx - 80, FY - 220] : [860, FY - 200], "b");
          s.head = lerp(s.head, -14, hold3(t, 2.5, 4.0)); s.torso += 8 * hg;
          s.head += 6 * Math.sin(t * 16) * hold3(t, 6.0, 6.6, 0.1);
          return s;
        }

        // ---------- screen texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:150px;text-align:center;font-size:72px;color:#fff;letter-spacing:-0.01em");
        T1.textContent = "WHO SURVIVES";
        const T2 = div("left:0;width:1080px;top:226px;text-align:center;font-size:84px;color:#5aa9ff;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(90,169,255,0.55)");
        T2.textContent = "THE STORM?";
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
        const PILL = div(`left:${LX + 382}px;top:${LY[3] + 12}px;font-size:24px;padding:4px 14px;border-radius:999px;background:#fff;color:#ff3b30;border:3px solid #ff3b30;opacity:0`);
        const RIP = div(`left:0;top:0;width:60px;height:60px;border-radius:50%;border:4px solid #ff3b30;opacity:0`, "");
        RIP.style.position = "absolute";
        const MSG = div("left:0;width:1080px;top:1466px;text-align:center;font-size:40px;color:#fff;opacity:0");
        MSG.textContent = "THE STORM WAS NEVER THE PROBLEM.";
        const ASK = div("left:0;width:1080px;top:1522px;text-align:center;font-size:32px;color:#f5c542;opacity:0");
        ASK.textContent = "WHICH COUPLE ARE YOU? 1, 2, 3 OR 4?";
        const flash = div("left:0;top:0;width:1080px;height:1920px;background:#eef2ff;opacity:0", "");
        flash.style.position = "absolute";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", "");
        fade.style.position = "absolute";
        const T_CTA = 10.3, T_TAP = 11.0;

        // love % per lane
        const LOVE = [
          (t) => 72 * (1 - sm3(t, 0.3, A_OUT)),
          (t) => t < B_RIP ? 72 - 18 * sm3(t, 0.2, B_RIP) : 30 * (1 - sm3(t, B_RIP + 0.2, 7.4)),
          (t) => 72 - 12 * sm3(t, C_GRAB, 2.6) - 60 * sm3(t, 3.0, 7.0),
          (t) => 72 + 12 * sm3(t, 0.6, 1.8) + 6 * sm3(t, D_PULL, D_PULL + 1) + 10 * sm3(t, D_HUG, 8.6),
        ];
        const OUT = [A_OUT + 0.3, 7.5, 7.1, 99];
        const COVER = [];
        function rain(lane, i, t) {
          const amt = i === 3 ? 1 - sm3(t, 8.2, 9.4) : 1;
          const wind = 0.22 + 0.3 * hold3(t, D_GUST - 0.2, D_FLIP + 1.2, 0.4);
          const cov = COVER[i];
          lane.drops.forEach((d, j) => {
            const [a, b, c] = lane.sr[j];
            const y = ((b * (LH + 80) + t * 1350 * (0.8 + 0.4 * c)) % (LH + 80)) - 60;
            const x = ((a * (LW + 400) - (y + 60) * wind + 200) % (LW + 200)) - 100;
            const hidden = cov && x > cov[0] && x < cov[1] && y > cov[2];
            d.setAttribute("opacity", hidden || j / 80 > amt ? 0 : 0.42);
            d.setAttribute("d", `M${r1(x)} ${r1(y)} L${r1(x - wind * 46)} ${r1(y + 46)}`);
          });
        }

        function render(t) {
          // lane 0
          COVER[0] = null;
          drawUmb(A_u, 1080, SEATY - 40, 16, 0);
          const out0 = sm3(t, OUT[0] - 0.3, OUT[0] + 0.4);
          const ah = show(A_him, livePose(aHim, t, 0.3), -1, t, 1 - sm3(t, 10, 11));
          const as = show(A_her, livePose(aHer, t, 1.3), 1, t, 1 - sm3(t, 10, 11));
          [ah, as].forEach((r, j) => { const h = r.hands[0], a = hold3(t, -1, A_OUT + 0.3, 0.3); A_ph[j].setAttribute("opacity", a.toFixed(3)); A_ph[j].setAttribute("transform", `translate(${r1(h[0])} ${r1(h[1] - 10)})`); });
          bub(A_b, "LATER.", as.head[0] + 160, as.head[1] + 4, t, 2.4, 1.3);
          bub(A_b2, "NOT NOW.", ah.head[0] - 170, ah.head[1] + 4, t, 4.6, 1.3);
          // lane 1
          const ux = bUx(t), rip = sm3(t, B_RIP, B_RIP + 0.9);
          const hf = sm3(t, B_RIP, B_RIP + 0.7);
          drawUmb(B_u, lerp(ux, 860, hf), lerp(FY - 330, FY - 14, hf), 90 * hf, 1, 0, rip);
          COVER[1] = t < B_RIP ? [ux - 125, ux + 125, FY - 320] : null;
          const bh = show(B_him, livePose(bHim, t, 0.7), 1, t, sm3(t, B_RIP, B_RIP + 0.5));
          const bs = show(B_her, livePose(bHer, t, 2.1), -1, t, sm3(t, B_RIP, B_RIP + 0.5));
          bub(B_b1, "MINE.", bh.head[0] - 130, bh.head[1] + 4, t, 0.9, 1.3);
          bub(B_b2, "NO. MINE.", bs.head[0] + 170, bs.head[1] + 4, t, 2.4, 1.4);
          // lane 2
          const cd = sm3(t, C_DROP, C_DROP + 0.5);
          const cux = lerp(800, 780, cd);
          drawUmb(C_u, cux, lerp(FY - 330, FY - 12, cd), 90 * cd, 1);
          COVER[2] = t < C_DROP ? [cux - 125, cux + 125, FY - 320] : null;
          const ch = show(C_him, livePose(cHim, t, 0.2), -1, t, cd);
          const turn = flipX(t, C_TURN, 0.3);
          const cs = show(C_her, livePose(cHer, t, 1.1), t > C_TURN + 0.15 ? -1 : 1, t, sm3(t, C_TURN, C_TURN + 0.6), Math.abs(turn) < 0.05 ? 0.05 : Math.abs(turn));
          const inHer = sm3(t, C_GRAB + 0.2, C_GRAB + 0.45), fall = clamp((t - C_TURN) / 0.5, 0, 1);
          const php = t < C_TURN ? [lerp(ch.hands[1][0], cs.hands[0][0], inHer), lerp(ch.hands[1][1], cs.hands[0][1], inHer)] : [lerp(cs.hands[0][0], 760, fall), lerp(cs.hands[0][1], FY - 8, fall * fall)];
          C_ph.setAttribute("transform", `translate(${r1(php[0])} ${r1(php[1] - 10)}) rotate(${r1(90 * fall)})`);
          C_ph.setAttribute("fill", t > C_BUZZ && t < C_TURN && Math.floor(t * 8) % 2 ? "#ffffff" : "#9fd0ff");
          const na = hold3(t, C_BUZZ, C_GRAB + 0.5, 0.15);
          C_note.setAttribute("opacity", na.toFixed(3));
          C_note.setAttribute("transform", `translate(${r1(php[0])} ${r1(php[1] - 70 - 10 * na)})`);
          bub(C_b1, "WHO IS SARAH?", cs.head[0] - 150, cs.head[1] + 90, t, 2.5, 1.4);
          bub(C_b2, "MY SISTER.", ch.head[0] + 200, ch.head[1] + 4, t, 4.0, 1.2);
          const bo = t > C_BOLT && t < C_BOLT + 0.35 ? (Math.floor((t - C_BOLT) * 20) % 2 ? 1 : 0.4) : 0;
          C_bolt.setAttribute("opacity", bo); C_bolt.setAttribute("d", `M820 0 L770 ${FY * 0.35} L815 ${FY * 0.38} L755 ${FY * 0.7} L800 ${FY * 0.72} L770 ${FY - 10} L840 ${FY * 0.6} L795 ${FY * 0.58} L850 ${FY * 0.3} L805 ${FY * 0.28} L860 0 Z`);
          // lane 3
          const op = sm3(t, D_OPEN[0], D_OPEN[1]), fl = sm3(t, D_FLIP, D_FLIP + 0.25), away = sm3(t, D_FLIP + 0.35, D_FLIP + 1.6);
          const tilt = -24 * hold3(t, D_GUST, D_FLIP + 0.4, 0.3);
          const dux = dUx(t);
          drawUmb(D_u, dux + 600 * away, FY - 330 - 420 * away, tilt + 160 * away, op, fl);
          D_u.g.setAttribute("opacity", (1 - sm3(t, D_FLIP + 1.0, D_FLIP + 1.6)).toFixed(3));
          COVER[3] = t < D_FLIP ? [dux - 125 * op, dux + 125 * op, FY - 320] : null;
          const dh = show(D_him, livePose(dHim, t, 0.5), 1, t, Math.max(hold3(t, 0.9, D_PULL + 0.4), sm3(t, D_FLIP, D_FLIP + 0.4) * (1 - sm3(t, 8.4, 9.4))));
          const ds = show(D_her, livePose(dHer, t, 1.6), -1, t, sm3(t, D_FLIP, D_FLIP + 0.4) * (1 - sm3(t, 8.4, 9.4)));
          bub(D_b1, "YOU'RE SOAKED.", ds.head[0] + 240, ds.head[1] + 4, t, 2.4, 1.3);
          const hq = clamp((t - 7.1) / 0.35, 0, 1);
          D_heart.setAttribute("opacity", t > 7.1 ? 1 : 0);
          D_heart.setAttribute("transform", `translate(${r1(Math.max(dh.head[0], ds.head[0]) + 110)} ${r1(Math.min(dh.head[1], ds.head[1]) + 10 - 6 * Math.sin(t * 4))}) scale(${(1.3 * backOut(hq) * (1 + 0.06 * Math.sin(t * 7))).toFixed(3)})`);
          D.sun.setAttribute("opacity", (sm3(t, 8.2, 9.6) * 0.9).toFixed(3));
          // all lanes
          L3.forEach((ln, i) => {
            rain(ln, i, t);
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
          const fl0 = hold3(t, 0.35, 0.6, 0.08) * 0.3 + hold3(t, C_BOLT, C_BOLT + 0.3, 0.06) * 0.3;
          flash.style.opacity = fl0.toFixed(3);
          // CTA
          const pq = sm3(t, T_CTA, T_CTA + 0.3), tapped = t > T_TAP;
          PILL.style.opacity = pq.toFixed(3);
          PILL.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW";
          PILL.style.background = tapped ? "#ff3b30" : "#fff"; PILL.style.color = tapped ? "#fff" : "#ff3b30";
          PILL.style.transform = `scale(${(tapped ? 1 + 0.15 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.3, 0, 1)) : 0.7 + 0.3 * backOut((t - T_CTA) / 0.35)).toFixed(3)})`;
          const rq = clamp((t - T_TAP) / 0.6, 0, 1);
          RIP.style.opacity = tapped && rq < 1 ? (1 - rq).toFixed(3) : 0;
          RIP.style.transform = `translate(${LX + 440}px, ${LY[3] + 2}px) scale(${(0.4 + 2.2 * rq).toFixed(3)})`;
          MSG.style.opacity = sm3(t, 9.4, 9.8).toFixed(3); MSG.style.transform = `translateY(${r1(14 * (1 - sm3(t, 9.4, 9.8)))}px)`;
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
