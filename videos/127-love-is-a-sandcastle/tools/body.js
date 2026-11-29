        // ---------- "love is a sandcastle. #33": winner split-screen format. Night beach, the sea on the right. BOTH BUILD: they pat the castle up together, a big wave comes, both stand in front of it side by side, arms out, the wave breaks at their legs, they go back and kneel by the castle, heart. ONE BUILDS: he sits on a towel scrolling, she builds alone (it stays smaller), the wave comes, she stands in front of it alone, it rolls past her and washes the castle away, she kneels by the lump; he never looks up. FOLLOW: a paper flag "+ FOLLOW" drops into the top tower, she taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, CXS = 620, SEA = 1010;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stH = Math.sqrt(LEG * LEG - 15 * 15);

        // ---------- beats ----------
        const T_PAT = 0.3, T_STAND = 4.5, T_GO = 4.8, T_ARMS = 5.4, T_HIT = 6.0, T_BACK = 7.0, T_KNEEL = 7.9, T_LEAN = 8.2, T_HEART = 8.6;
        const T_BHIT = 5.9, T_WASH = 6.3, T_BTURN = 7.6, T_BKNEEL = 8.5;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;
        const XL = 425, XR = 815, XFL = 790, XFR = 930;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: warm ? "url(#skyT)" : "url(#skyB)" }, inner);
          // moon + its stripe on the sea, a few stars
          svgEl("circle", { cx: 1080, cy: 230, r: 44, fill: warm ? "#f4ecd4" : "#9a9a9a", opacity: warm ? 0.95 : 0.6 }, inner);
          for (const [x, y] of [[140, 170], [300, 240], [520, 150], [760, 210], [900, 140], [420, 300], [1180, 330]]) svgEl("circle", { cx: x, cy: y, r: 3, fill: "#fff", opacity: warm ? 0.7 : 0.3 }, inner);
          // far sea line
          svgEl("rect", { x: 0, y: 560, width: PW, height: 40, fill: warm ? "#1d3858" : "#262a32" }, inner);
          svgEl("path", { d: "M1000 572 L1160 572 M1030 586 L1130 586", stroke: warm ? "#f4ecd4" : "#888", "stroke-width": 4, opacity: 0.45 }, inner);
          // sand: a slope down to the water on the right
          svgEl("path", { d: `M0 600 L${PW} 600 L${PW} ${PY1} L0 ${PY1} Z`, fill: warm ? "#a8844e" : "#5e5a52" }, inner);
          svgEl("path", { d: `M0 ${G - 40} Q600 ${G - 60} ${PW} ${G - 10} L${PW} ${PY1} L0 ${PY1} Z`, fill: warm ? "url(#sandT)" : "url(#sandB)", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: warm ? "#c49c62" : "#6e6a62" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5, opacity: 0.6 }, inner);
          // shallow water at the right edge
          const shore = svgEl("path", { fill: warm ? "url(#seaT)" : "url(#seaB)", stroke: "#000", "stroke-width": 5 }, inner);
          // shells
          for (const [x, s] of [[120, 1], [330, 0.8], [1000, 0.9]]) svgEl("path", { d: `M${x - 12 * s} ${G + 30} Q${x} ${G + 8} ${x + 12 * s} ${G + 30} Z`, fill: warm ? "#f0d8c8" : "#9a9a9a", stroke: "#000", "stroke-width": 3 }, inner);
          const beams = svgEl("g", {}, inner);
          const glow = svgEl("circle", { r: 260, fill: "url(#redGlow)", opacity: 0 }, inner);
          const back = svgEl("g", {}, inner);
          const castle = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const wave = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, beams, glow, back, castle, figs, wave, fx, dark, shore, warm };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        // castle: 4 parts that grow from the bottom; (0,0) = base centre
        function mkCastle(parent, warm) {
          const g = svgEl("g", { transform: `translate(${CXS} ${G + 6})` }, parent);
          const sand = warm ? "#e6c88e" : "#9a958a", dk = warm ? "#b48e58" : "#6c685f";
          const part = (x, w, h, y, crenel) => {
            const pg = svgEl("g", {}, g);
            svgEl("rect", { x: x - w / 2, y: -h, width: w, height: h, fill: sand, stroke: "#000", "stroke-width": 6 }, pg);
            if (crenel) for (let i = 0; i < 3; i++) svgEl("rect", { x: x - w / 2 + (i * (w - 16)) / 2, y: -h - 14, width: 16, height: 16, fill: sand, stroke: "#000", "stroke-width": 5 }, pg);
            svgEl("path", { d: `M${x - w / 2 + 8} ${-h + 14} L${x + w / 2 - 8} ${-h + 14}`, stroke: dk, "stroke-width": 4 }, pg);
            return { pg, y };
          };
          const P = [part(0, 230, 66, 0, false), part(0, 160, 120, 0, true), part(-70, 44, 150, 0, true), part(70, 44, 150, 0, true), part(0, 56, 200, 0, true)];
          svgEl("rect", { x: -16, y: -40, width: 32, height: 40, rx: 14, fill: "#000", opacity: 0.7 }, g);
          return { g, P };
        }
        const CT = mkCastle(top.castle, true), CB = mkCastle(bot.castle, false);
        const STAGE = [[0.4, 1.4], [1.4, 2.4], [2.4, 3.1], [2.9, 3.6], [3.5, 4.4]];
        function drawCastle(C, k, melt) {
          C.P.forEach((p, i) => { const q = clamp((k - i), 0, 1); p.pg.setAttribute("transform", `scale(1 ${Math.max(0.001, q).toFixed(3)})`); p.pg.setAttribute("opacity", q > 0.01 ? 1 : 0); });
          C.g.setAttribute("transform", `translate(${CXS} ${G + 6}) scale(${(1 + 0.55 * melt).toFixed(3)} ${(1 - 0.84 * melt).toFixed(3)})`);
        }
        const castleK = (t, rate) => { let k = 0; STAGE.forEach(([a, b], i) => { if (i < rate) k += sm(t, a + (i ? 0 : 0), b); }); return k; };

        // wave: front x, height
        function drawWave(P2, wx, h) {
          const f = 24 * Math.sin(Date.now ? 0 : 0);
          if (wx >= PW + 10) { P2.wave.innerHTML = ""; return; }
          P2.wave.innerHTML = "";
          const fill = P2.warm ? "url(#seaT)" : "url(#seaB)";
          svgEl("path", { d: `M${r1(wx)} ${G + 30} Q${r1(wx - 20)} ${r1(G - h * 0.5)} ${r1(wx + 34)} ${r1(G - h)} Q${r1(wx + 100)} ${r1(G - h * 1.12)} ${r1(wx + 170)} ${r1(G - h * 0.75)} L${PW + 10} ${r1(G - h * 0.55)} L${PW + 10} ${G + 120} L${r1(wx)} ${G + 120} Z`, fill, stroke: "#000", "stroke-width": 6 }, P2.wave);
          svgEl("path", { d: `M${r1(wx + 6)} ${r1(G - h * 0.55)} Q${r1(wx + 10)} ${r1(G - h * 0.98)} ${r1(wx + 60)} ${r1(G - h * 1.04)}`, fill: "none", stroke: P2.warm ? "#e8f4ff" : "#c8c8c8", "stroke-width": 10, "stroke-linecap": "round", opacity: 0.9 }, P2.wave);
          void f;
        }
        const shoreD = (x0) => `M${r1(x0)} ${G + 24} Q${r1(x0 + 40)} ${G + 4} ${r1(x0 + 120)} ${G + 6} L${PW + 10} ${G - 4} L${PW + 10} ${G + 120} L${r1(x0)} ${G + 120} Z`;
        const splash = Array.from({ length: 2 }, (_, k) => Array.from({ length: 14 }, () => svgEl("circle", { r: 9, fill: k ? "#c8c8c8" : "#e8f4ff", stroke: "#000", "stroke-width": 3, opacity: 0 }, (k ? bot : top).fx)));
        const drawSplash = (arr, t, t0, x, y) => arr.forEach((c, i) => { const q = (t - t0) / 0.9; const on = q > 0 && q < 1; const a = -Math.PI / 2 - 0.9 + (i / 13) * 1.8 * 1; c.setAttribute("opacity", on ? (1 - q).toFixed(3) : 0); c.setAttribute("cx", r1(x + Math.cos(a) * 160 * q)); c.setAttribute("cy", r1(y + Math.sin(a) * 200 * q + 260 * q * q)); });

        // top wave: builds, runs in, breaks at their legs, rolls back
        const topWave = (t) => { const run = sm(t, T_ARMS - 0.3, T_HIT), back = sm(t, T_HIT + 0.3, T_BACK + 0.4); return { x: lerp(PW + 20, XFR + 40, run) + (PW + 20 - XFR - 40) * back, h: 150 * sm(t, 4.4, T_ARMS) * (1 - 0.6 * sm(t, T_HIT, T_HIT + 0.4)) }; };
        const botWave = (t) => { const run = sm(t, T_ARMS - 0.3, T_WASH + 0.5), back = sm(t, T_WASH + 0.9, T_BTURN + 0.4); return { x: lerp(PW + 20, 380, run) + (PW + 20 - 380) * back, h: 150 * sm(t, 4.4, T_ARMS) * (1 - 0.5 * sm(t, T_WASH, T_WASH + 0.8)) }; };

        // ---------- poses ----------
        const walkPose = (x, t, t0, sp = 7.5) => { const ph = (t - t0) * sp, ax = x + 22 * Math.sin(ph), bx = x - 22 * Math.sin(ph); return base({ hx: x, hy: G - stH + 6, ax, ay: G - 10 * Math.max(0, Math.cos(ph)), bx, by: G - 10 * Math.max(0, -Math.cos(ph)) }); };
        const stand = (x, f) => standOn(x, f, G);
        const kneel = (x, f) => base({ hx: x, hy: G - 92, torso: 34, head: 10, ax: x - 40 * f, ay: G, bx: x - 70 * f, by: G - 2 });
        const patHand = (st, x, f, t, k, ph = 0) => { const p = Math.abs(Math.sin((t + ph) * 5.2)); reachTo(st, k, [x + 92 * f, G - 82 - 34 * p], "a"); reachTo(st, k * 0.8, [x + 78 * f, G - 56 - 20 * (1 - p)], "b"); };
        const armsOut = (st, x, f, k) => { const sh = [x + 8 * f, st.hy - 112]; reachTo(st, k, [sh[0] + 118 * f, sh[1] - 20], "a"); reachTo(st, k, [sh[0] + 104 * f, sh[1] + 40], "b"); };
        // x path: kneel at x0, stand, walk to x1, back
        const pathX = (t, x0, x1, tBack) => lerp(x0, x1, sm(t, T_GO, T_GO + 0.7)) + (x0 - x1) * sm(t, tBack, tBack + 0.8);
        function topFig(t, x0, x1, f0, ph) {
          const x = pathX(t, x0, x1, T_BACK);
          const kn = 1 - sm(t, T_STAND, T_GO) + sm(t, T_BACK + 0.8, T_KNEEL);
          const moving = (t > T_GO && t < T_GO + 0.7) || (t > T_BACK && t < T_BACK + 0.8);
          const back = t > T_BACK - 0.1;
          const f = moving ? (back ? -1 : 1) * Math.sign(x1 - x0 || 1) : t < T_STAND ? f0 : t < T_BACK ? 1 : f0;
          let st = moving ? walkPose(x, t, T_GO, 7) : stand(x, f);
          st = mixPose(st, kneel(x, f0), kn);
          if (t < T_STAND) patHand(st, x, f0, t, hold(t, T_PAT, T_STAND, 0.3), ph);
          if (t > T_GO + 0.4 && t < T_BACK + 0.1) { armsOut(st, x, 1, hold(t, T_ARMS - 0.2, T_BACK, 0.3)); st.torso -= 10 * hold(t, T_HIT - 0.1, T_HIT + 0.5, 0.15); }
          return { st, f };
        }
        function topHim(t) { const { st } = topFig(t, XL, XFL, 1, 0); const ln = win(t, T_LEAN, T_LEAN + 0.6); st.torso = lerp(st.torso, 30, ln); st.head = lerp(st.head, 14, ln); return st; }
        function topHer(t) {
          const { st } = topFig(t, XR, XFR, -1, 0.5);
          const ln = win(t, T_LEAN, T_LEAN + 0.6); st.torso = lerp(st.torso, 30, ln); st.head = lerp(st.head, 16, ln);
          const tap = hold(t, T_TAP - 0.55, T_TAP + 0.4, 0.3); reachTo(st, tap, [CXS + 112, G - 330 + 10 * win(t, T_TAP - 0.1, T_TAP)], "a");
          return st;
        }
        const topF = (t, f0, x0, x1) => { const moving = (t > T_GO && t < T_GO + 0.7) || (t > T_BACK && t < T_BACK + 0.8); if (moving) return t > T_BACK ? -Math.sign(x1 - x0) : Math.sign(x1 - x0); return t < T_STAND || t > T_BACK + 0.8 ? f0 : 1; };
        // bottom: she alone
        const BX = (t) => lerp(XR, 900, sm(t, T_GO, T_GO + 0.7)) - 46 * sm(t, T_BHIT, T_BHIT + 0.35) + (700 - 854) * sm(t, T_BTURN, T_BTURN + 0.9);
        function botHer(t) {
          const x = BX(t);
          const kn = 1 - sm(t, T_STAND, T_GO) + sm(t, T_BTURN + 0.9, T_BKNEEL);
          const moving = (t > T_GO && t < T_GO + 0.7) || (t > T_BTURN && t < T_BTURN + 0.9);
          let st = moving ? walkPose(x, t, T_GO, 6) : stand(x, botF(t));
          st = mixPose(st, kneel(x, -1), kn);
          if (t < T_STAND) patHand(st, x, -1, t, hold(t, T_PAT, T_STAND, 0.3), 0.5);
          if (t > T_GO + 0.4 && t < T_BTURN) { armsOut(st, x, 1, hold(t, T_ARMS - 0.2, T_BTURN, 0.3)); st.torso -= 22 * hold(t, T_BHIT - 0.05, T_BHIT + 0.8, 0.15); st.hy += 10 * hold(t, T_BHIT, T_BHIT + 0.8, 0.15); }
          // at the lump: head down, hands on the sand
          const sad = sm(t, T_BKNEEL, T_BKNEEL + 0.8);
          st.head = lerp(st.head, 40, sad); st.torso = lerp(st.torso, 26, sad);
          if (sad > 0) { reachTo(st, sad, [x - 78, G - 30], "a"); reachTo(st, sad, [x - 60, G - 26], "b"); }
          return st;
        }
        const botF = (t) => { const moving = (t > T_GO && t < T_GO + 0.7); if (moving) return 1; if (t > T_BTURN) return -1; return t < T_STAND ? -1 : 1; };
        const HX = 205;
        function botHim(t) {
          const st = base({ hx: HX, hy: G - 26, torso: -6, head: 26, ax: HX + 118, ay: G, bx: HX + 98, by: G - 4 });
          reachTo(st, 1, [HX + 70, G - 150 + 2 * Math.sin(t * 2)], "b");
          reachTo(st, 1, [HX + 76, G - 142], "a");
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        // his towel
        svgEl("path", { d: `M${HX - 110} ${G + 4} L${HX + 190} ${G + 4} L${HX + 220} ${G + 40} L${HX - 140} ${G + 40} Z`, fill: "#4a4e58", stroke: "#000", "stroke-width": 5 }, bot.back);
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        // FOLLOW flag (pole + cloth), lands in the top tower
        const flag = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("path", { d: "M0 0 L0 -150", stroke: "#000", "stroke-width": 10, "stroke-linecap": "round" }, flag);
        svgEl("path", { d: "M0 0 L0 -150", stroke: "#c8a070", "stroke-width": 4, "stroke-linecap": "round" }, flag);
        const cloth = svgEl("path", { fill: "#3a7bd5", stroke: "#000", "stroke-width": 5 }, flag);
        const flagT = svgEl("text", { x: 92, y: -112, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 24, fill: "#fff", "text-anchor": "middle" }, flag);
        const minis = Array.from({ length: 12 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const puff = Array.from({ length: 8 }, () => svgEl("circle", { r: 10, fill: "#e6c88e", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx));

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topT = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botT = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topT.textContent = "BOTH BUILD"; botT.textContent = "ONE BUILDS";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HANDFUL BY HANDFUL"], [4.4, "A WAVE COMES"], [T_ARMS, "THEY STAND TOGETHER", "#ff6a60"], [T_BACK + 0.4, "IT'S STILL THERE", "#ff6a60"]];
        const BOTSEQ = [[0.05, "SHE BUILDS IT"], [2.0, "HE SCROLLS", "#ff3b30"], [4.4, "A WAVE COMES"], [T_ARMS, "SHE STANDS ALONE", "#ff3b30"], [T_WASH + 0.6, "IT'S GONE", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [700, 470], CS = [560, 1010], ZK = 1.2;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };
        const TOWER = [CXS, G + 6 - 214];

        function render(t) {
          // ---- top
          drawCastle(CT, castleK(t, 5), 0);
          const tw = topWave(t); drawWave(top, tw.x, tw.h);
          top.shore.setAttribute("d", shoreD(SEA + 40 * Math.sin(t * 1.3)));
          drawSplash(splash[0], t, T_HIT - 0.05, XFR + 70, G - 120);
          const fh = topF(t, 1, XL, XFL), ff = topF(t, -1, XR, XFR);
          drawFig(TF.him, livePose(topHim, t, 1.3), fh);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), ff);
          TF.bun.setAttribute("cx", r1(hp.head[0] - 25 * ff)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          top.glow.setAttribute("cx", CXS); top.glow.setAttribute("cy", G - 160); top.glow.setAttribute("opacity", (0.55 * win(t, T_LEAN, T_LEAN + 0.8)).toFixed(3));
          redSpot.setAttribute("points", `${CXS - 60},${PY0} ${CXS + 60},${PY0} ${CXS + 280},${G} ${CXS - 280},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${CXS} ${r1(G - 400 - 10 * hq)}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          // FOLLOW flag: falls into the top tower, sand puff, waves
          const lq = clamp((t - T_TAG) / 0.7, 0, 1), popped = t > T_TAP;
          const fy = lerp(PY0 - 200, TOWER[1], lq * lq);
          flag.setAttribute("opacity", sm(t, T_TAG, T_TAG + 0.15).toFixed(3));
          const pk = popped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          flag.setAttribute("transform", `translate(${TOWER[0]} ${r1(fy)}) scale(${pk.toFixed(3)})`);
          const wv = (x) => (lq >= 1 ? 6 * Math.sin(t * 5 - x * 0.03) : 0) * (x / 184);
          cloth.setAttribute("d", `M0 -150 Q92 ${r1(-156 + wv(92))} 184 ${r1(-150 + wv(184))} L184 ${r1(-82 + wv(184))} Q92 ${r1(-76 + wv(92))} 0 -82 Z`);
          cloth.setAttribute("fill", popped ? "#ff3b30" : "#3a7bd5");
          flagT.textContent = popped ? "FOLLOWING ✓" : "+ FOLLOW"; flagT.setAttribute("font-size", popped ? 20 : 26);
          puff.forEach((c, i) => { const q = clamp((t - T_TAG - 0.7) / 0.7, 0, 1), a = Math.PI + (i / 7) * Math.PI; c.setAttribute("opacity", q > 0 && q < 1 ? (0.9 * (1 - q)).toFixed(3) : 0); c.setAttribute("cx", r1(TOWER[0] + Math.cos(a) * 70 * q)); c.setAttribute("cy", r1(TOWER[1] + 10 + Math.sin(a) * 40 * q)); });
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.3, 0, 1), a = (i / 12) * Math.PI * 2; h.setAttribute("opacity", popped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TOWER[0] + 92 + Math.cos(a) * 170 * Math.sqrt(q))} ${r1(TOWER[1] - 116 + Math.sin(a) * 110 * Math.sqrt(q) - 40 * q)}) scale(${(1 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          drawCastle(CB, castleK(t, 3) * 0.999, sm(t, T_WASH, T_WASH + 0.9));
          const bw = botWave(t); drawWave(bot, bw.x, bw.h);
          bot.shore.setAttribute("d", shoreD(SEA + 40 * Math.sin(t * 1.3 + 1)));
          drawSplash(splash[1], t, T_BHIT - 0.05, 940, G - 120);
          const bf = botF(t);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), bf);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25 * bf)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const mp = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const ph = mp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.34 * win(t, T_BKNEEL, T_BKNEEL + 1.8)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "ONE CAN BUILD IT.", L3 = "IT TAKES TWO TO KEEP IT.";
          E("head").innerHTML = `<div>LOVE IS A SANDCASTLE. #33</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #34 TOMORROW";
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
