        // ---------- "love is a swing. #34": winner split-screen format. Night park, a swing on a big tree branch. BOTH PUSH: he pushes her, then they swap and she pushes him, the swing stops, she hugs him from behind, heart. ONE PUSHES: he pushes her, she scrolls on the swing, he keeps pushing, gets tired, sweats, sits down in the grass; the swing slowly stops; she never looks up. FOLLOW: a second swing drops from the branch, its seat reads "+ FOLLOW", he taps it → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, PIV = [620, 212], RL = 330, PUX = 392, PERIOD = 1.8, OM = (2 * Math.PI) / PERIOD;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stH = Math.sqrt(LEG * LEG - 15 * 15);

        // ---------- beats ----------
        const T_SWAP = 4.4, T_STOP = 7.4, T_HUG = 8.1, T_HEART = 8.7;
        const T_TIRED = 4.4, T_QUIT = 5.9, T_SIT = 6.3;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.0, T_TAP = 14.9;

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: warm ? "url(#skyT)" : "url(#skyB)" }, inner);
          svgEl("circle", { cx: 1100, cy: 190, r: 40, fill: warm ? "#f4ecd4" : "#9a9a9a", opacity: warm ? 0.9 : 0.55 }, inner);
          for (const [x, y] of [[420, 150], [760, 130], [960, 260], [1180, 300], [300, 300]]) svgEl("circle", { cx: x, cy: y, r: 3, fill: "#fff", opacity: warm ? 0.7 : 0.3 }, inner);
          // far hedges
          svgEl("path", { d: `M0 610 Q120 560 240 600 Q380 550 520 600 Q700 560 860 605 Q1020 565 1233 600 L1233 ${G} L0 ${G} Z`, fill: warm ? "#16241c" : "#18191c" }, inner);
          // lamp post on the right
          const lamp = svgEl("circle", { cx: 1060, cy: 330, r: 230, fill: "url(#lampG)", opacity: warm ? 0.9 : 0.2 }, inner);
          svgEl("path", { d: `M1060 ${G} L1060 330`, stroke: "#000", "stroke-width": 14 }, inner);
          svgEl("path", { d: `M1060 ${G} L1060 330`, stroke: "#3a3a40", "stroke-width": 6 }, inner);
          svgEl("path", { d: "M1032 330 L1088 330 L1076 300 L1044 300 Z", fill: warm ? "#ffd890" : "#6a6a6a", stroke: "#000", "stroke-width": 5 }, inner);
          // grass
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: warm ? "#24402a" : "#2a2c2e" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 6 }, inner);
          for (let i = 0; i < 40; i++) { const x = 15 + i * 31; svgEl("path", { d: `M${x} ${G} L${x + 5} ${G - 14} M${x + 9} ${G} L${x + 11} ${G - 10}`, stroke: warm ? "#3e6a44" : "#44474a", "stroke-width": 4 }, inner); }
          // tree: trunk + the branch the swings hang from
          svgEl("path", { d: `M150 ${G + 6} Q186 450 200 150 L262 150 Q258 450 300 ${G + 6} Z`, fill: warm ? "#4a3422" : "#333", stroke: "#000", "stroke-width": 7 }, inner);
          svgEl("path", { d: "M230 230 Q560 175 960 205", fill: "none", stroke: "#000", "stroke-width": 38, "stroke-linecap": "round" }, inner);
          svgEl("path", { d: "M230 230 Q560 175 960 205", fill: "none", stroke: warm ? "#5a4028" : "#3c3c3c", "stroke-width": 24, "stroke-linecap": "round" }, inner);
          for (const [x, y, r] of [[160, 130, 90], [300, 110, 110], [460, 120, 90], [640, 140, 80], [820, 150, 90], [960, 160, 70], [80, 210, 70]]) svgEl("circle", { cx: x, cy: y, r, fill: warm ? "#1c3424" : "#1e1f22", stroke: "#000", "stroke-width": 6 }, inner);
          const beams = svgEl("g", {}, inner);
          const glow = svgEl("circle", { r: 260, fill: "url(#redGlow)", opacity: 0 }, inner);
          const swing = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, beams, glow, swing, figs, fx, dark, lamp };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);
        function mkSwing(parent, warm) {
          const rope = svgEl("path", { stroke: "#000", "stroke-width": 9, "stroke-linecap": "round", fill: "none" }, parent);
          const rope2 = svgEl("path", { stroke: warm ? "#d8c49a" : "#8a8a8a", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, parent);
          const seat = svgEl("rect", { x: -62, y: -6, width: 124, height: 18, rx: 4, fill: warm ? "#8a5a32" : "#5a5a5a", stroke: "#000", "stroke-width": 5 }, parent);
          return { rope, rope2, seat };
        }
        const SWT = mkSwing(top.swing, true), SWB = mkSwing(bot.swing, false);
        const seatAt = (th) => [PIV[0] + RL * Math.sin(th), PIV[1] + RL * Math.cos(th)];
        const drawSwing = (S, th) => { const s = seatAt(th), d = `M${PIV[0]} ${PIV[1]} L${r1(s[0])} ${r1(s[1])}`; S.rope.setAttribute("d", d); S.rope2.setAttribute("d", d); S.seat.setAttribute("transform", `translate(${r1(s[0])} ${r1(s[1])}) rotate(${r1((-th * 180) / Math.PI)})`); };
        // amplitude envelopes (radians); the swing phase is shared, a push lands at the back end of each swing
        const DEG = Math.PI / 180;
        const ampT = (t) => DEG * (24 * sm(t, 0.3, 2.6) * (1 - sm(t, 3.6, T_SWAP)) + 24 * sm(t, T_SWAP + 0.1, 6.3) * (1 - sm(t, 6.8, T_STOP + 0.6)));
        const ampB = (t) => DEG * (24 * sm(t, 0.3, 2.6) - 10 * sm(t, T_TIRED, T_QUIT) - 14 * sm(t, T_QUIT, 10.5));
        const phase = (t) => OM * t;
        const pushK = (t) => Math.pow(Math.max(0, -Math.sin(phase(t))), 6);

        // ---------- poses ----------
        const stand = (x, f) => standOn(x, f, G);
        const walkPose = (x, t, sp = 7) => { const ph = t * sp, ax = x + 22 * Math.sin(ph), bx = x - 22 * Math.sin(ph); return base({ hx: x, hy: G - stH + 6, ax, ay: G - 10 * Math.max(0, Math.cos(ph)), bx, by: G - 10 * Math.max(0, -Math.cos(ph)) }); };
        // seated on the swing (faces right): hip on the seat, tilts with the rope, hands on the rope
        function rider(th, t, hands = true) {
          const s = seatAt(th), co = Math.cos(th), si = Math.sin(th);
          const loc = (lx, ly) => [s[0] + lx * co + ly * si, s[1] - lx * si + ly * co];
          const kick = 0.5 + 0.5 * Math.sin(phase(t));
          const ft = loc(70 + 40 * kick, 120 - 30 * kick), ft2 = loc(58 + 40 * kick, 124 - 30 * kick), hip = loc(-6, -14);
          const st = base({ hx: hip[0], hy: hip[1], torso: -4 - th / DEG * 0.8 - 8 * kick, head: 4, ax: ft[0], ay: ft[1], bx: ft2[0], by: ft2[1] });
          if (hands) { const r = [PIV[0] + (RL - 150) * si, PIV[1] + (RL - 150) * co]; reachTo(st, 1, r, "a"); reachTo(st, 1, [r[0] + 4, r[1] + 20], "b"); }
          return st;
        }
        function pusher(t, th, k) {
          const st = stand(PUX, 1);
          const s = seatAt(th), pk = pushK(t) * k;
          st.torso += 14 * pk; st.hx += 10 * pk;
          reachTo(st, k * (0.35 + 0.65 * pk), [s[0] - 48, s[1] - 70], "a"); reachTo(st, k * (0.35 + 0.65 * pk), [s[0] - 44, s[1] - 52], "b");
          return st;
        }
        const thT = (t) => ampT(t) * Math.sin(phase(t));
        const thB = (t) => ampB(t) * Math.sin(phase(t));
        const swapped = (t) => t >= T_SWAP;
        function topRider(t) {
          const st = rider(thT(t), t);
          const ln = win(t, T_HUG, T_HUG + 0.6); st.head = lerp(st.head, -10, ln);
          // he taps the FOLLOW seat
          const tap = hold(t, T_TAP - 0.55, T_TAP + 0.4, 0.3); reachTo(st, tap, [728, 470 + 10 * win(t, T_TAP - 0.1, T_TAP)], "a");
          return st;
        }
        function topPusher(t) {
          const k = hold(t, 0.4, T_STOP - 0.2, 0.3) * (1 - hold(t, T_SWAP - 0.6, T_SWAP + 0.4, 0.3));
          let st = pusher(t, thT(t), k);
          // after the stop she steps in behind him and hugs him
          const w = sm(t, T_STOP + 0.2, T_HUG);
          if (w > 0) {
            const x = lerp(PUX, 468, w), moving = w > 0 && w < 1;
            st = moving ? walkPose(x, t) : stand(x, 1);
            const hk = sm(t, T_HUG - 0.1, T_HUG + 0.5); st.torso += 12 * hk; st.head += 14 * hk;
            const s = seatAt(0); reachTo(st, hk, [s[0] - 14, s[1] - 104], "a"); reachTo(st, hk, [s[0] - 20, s[1] - 84], "b");
          }
          return st;
        }
        function botHer(t) { const st = rider(thB(t), t, false); st.head = 26; const s = seatAt(thB(t)); reachTo(st, 1, [s[0] + 54, s[1] - 96 + 2 * Math.sin(t * 2)], "b"); reachTo(st, 1, [s[0] + 60, s[1] - 88], "a"); return st; }
        function botHim(t) {
          const k = hold(t, 0.4, T_QUIT, 0.3) * (1 - 0.5 * sm(t, T_TIRED, T_QUIT));
          let st = pusher(t, thB(t), k);
          st.torso += 12 * sm(t, T_TIRED, T_QUIT); st.head += 14 * sm(t, T_TIRED, T_QUIT); st.hy += 10 * sm(t, T_TIRED, T_QUIT);
          const sk = sm(t, T_SIT, T_SIT + 0.8);
          if (sk > 0) { const X = PUX - 40; st = mixPose(st, base({ hx: X, hy: G - 26, torso: 28, head: 36, ax: X + 104, ay: G, bx: X + 86, by: G - 4, aw: 1, atx: X + 70, aty: G - 70, bw: 1, btx: X + 60, bty: G - 62 }), sk); }
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        // the rider draws after the swing seat: move figs above swing already (figs group is after swing)
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const sweat = Array.from({ length: 4 }, () => svgEl("path", { d: "M0 -10 Q6 0 0 6 Q-6 0 0 -10 Z", fill: "#9fd0ff", stroke: "#000", "stroke-width": 2, opacity: 0 }, bot.fx));
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const blink = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#000", opacity: 0 }, top.fx);
        // FOLLOW swing: drops from the branch on two ropes
        const fsw = svgEl("g", { opacity: 0 }, top.fx);
        const fR = svgEl("path", { stroke: "#000", "stroke-width": 8, fill: "none" }, fsw);
        const fSeat = svgEl("rect", { x: -100, y: -28, width: 200, height: 56, rx: 8, fill: "#3a7bd5", stroke: "#000", "stroke-width": 6 }, fsw);
        const fT = svgEl("text", { x: 0, y: 9, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 26, fill: "#fff", "text-anchor": "middle" }, fsw);
        const minis = Array.from({ length: 12 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topT = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botT = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topT.textContent = "BOTH PUSH"; botT.textContent = "ONE PUSHES";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE PUSHES HER"], [T_SWAP + 0.2, "THEN SHE PUSHES HIM", "#ff6a60"], [T_HUG, "TAKING TURNS", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE PUSHES HER"], [2.0, "SHE SCROLLS", "#ff3b30"], [T_TIRED, "HE GETS TIRED"], [T_SIT + 0.3, "NOBODY PUSHES HIM", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const CF = [660, 470], CS = [540, 1010], ZK = 1.2;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };
        const FSX = 820, FSY = 470;

        function render(t) {
          // ---- top: before the swap she rides + he pushes, after it he rides + she pushes
          drawSwing(SWT, thT(t));
          const sw = swapped(t);
          const herP = sw ? livePose(topPusher, t, 0.4) : livePose(topRider, t, 0.4);
          const himP = sw ? livePose(topRider, t, 1.3) : livePose(topPusher, t, 1.3);
          const hp = drawFig(TF.her, herP, 1);
          drawFig(TF.him, himP, 1);
          TF.bun.setAttribute("cx", r1(hp.head[0] - 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          blink.setAttribute("opacity", (0.95 * hold(t, T_SWAP - 0.3, T_SWAP + 0.3, 0.25)).toFixed(3));
          const s0 = seatAt(0);
          top.glow.setAttribute("cx", s0[0] - 20); top.glow.setAttribute("cy", s0[1] - 120); top.glow.setAttribute("opacity", (0.55 * win(t, T_HUG, T_HUG + 0.8)).toFixed(3));
          redSpot.setAttribute("points", `${s0[0] - 80},${PY0} ${s0[0] + 20},${PY0} ${s0[0] + 200},${G} ${s0[0] - 300},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${s0[0] - 40} ${r1(s0[1] - 290 - 10 * hq)}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          // FOLLOW swing drops from the branch, sways, settles
          const lq = clamp((t - T_TAG) / 0.9, 0, 1), popped = t > T_TAP;
          const sway = lq >= 1 ? 7 * Math.exp(-(t - T_TAG - 0.9) * 1.2) * Math.sin((t - T_TAG - 0.9) * 4) : 0;
          const sy = lerp(205, FSY, backOut(lq)), sx = FSX + sway;
          fsw.setAttribute("opacity", sm(t, T_TAG, T_TAG + 0.2).toFixed(3));
          fR.setAttribute("d", `M${FSX - 80} 205 L${r1(sx - 80)} ${r1(sy - 26)} M${FSX + 80} 205 L${r1(sx + 80)} ${r1(sy - 26)}`);
          const pk = popped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          fSeat.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) scale(${pk.toFixed(3)})`); fT.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) scale(${pk.toFixed(3)})`);
          fSeat.setAttribute("fill", popped ? "#ff3b30" : "#3a7bd5");
          fT.textContent = popped ? "FOLLOWING ✓" : "+ FOLLOW"; fT.setAttribute("font-size", popped ? 21 : 26);
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.3, 0, 1), a = (i / 12) * Math.PI * 2; h.setAttribute("opacity", popped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(FSX + Math.cos(a) * 170 * Math.sqrt(q))} ${r1(FSY + Math.sin(a) * 110 * Math.sqrt(q) - 40 * q)}) scale(${(1 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          drawSwing(SWB, thB(t));
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), 1);
          const mp = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          sweat.forEach((s, i) => { const tt = ((t - 3.6) * 0.9 + i * 0.25) % 1; const on = t > 3.6 && t < T_SIT + 3; s.setAttribute("opacity", on ? (0.9 * (1 - tt)).toFixed(3) : 0); s.setAttribute("transform", `translate(${r1(mp.head[0] + (i % 2 ? 30 : -24) + 20 * tt * (i % 2 ? 1 : -1))} ${r1(mp.head[1] - 20 + 50 * tt * tt)})`); });
          bot.dark.setAttribute("opacity", (0.34 * win(t, T_SIT, T_SIT + 2.5)).toFixed(3));
          bot.lamp.setAttribute("opacity", (0.2 * (1 - 0.6 * win(t, T_SIT, T_SIT + 1.5))).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE PUSHED HER EVERY DAY.", L3 = "NOBODY EVER PUSHED HIM.";
          E("head").innerHTML = `<div>LOVE IS A SWING. #34</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #35 TOMORROW";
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
