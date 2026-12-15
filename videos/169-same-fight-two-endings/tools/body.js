        //#include rig3
        // ---------- TEST "same fight. two endings." (NEW FORMAT test 2026-12-15, spotlight split after MindBuilt "Same Life. Two Endings."; own story): the same fight in both panels ("YOU NEVER LISTEN." / "YOU NEVER TALK."), a crack opens in the floor between them. TOP "PRIDE" (cold blue spotlight): both turn away, the crack becomes a chasm, the light splits and dies, she walks out, he sits alone. BOTTOM "TALK" (warm orange spotlight): he turns back, holds out his hand, "I'M SORRY." / "ME TOO.", the crack closes, hug, heart. FOLLOW: a "+ FOLLOW" pill drops from the warm lamp on a cord, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.75, PXs = 16, PWs = 1048, PHs = 500, PY = [356, 876];
        const LW = PWs / K, LH = PHs / K, FY = LH - 120, CX = LW / 2;
        const HIM = "#5aa9ff", HER = "#ff7eb6";
        const mkGrad = (id, col) => { const g = svgEl("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); svgEl("stop", { offset: 0, "stop-color": col, "stop-opacity": 0.55 }, g); svgEl("stop", { offset: 1, "stop-color": col, "stop-opacity": 0.06 }, g); const r = svgEl("radialGradient", { id: id + "P", cx: 0.5, cy: 0.5, r: 0.5 }, defs); svgEl("stop", { offset: 0, "stop-color": col, "stop-opacity": 0.5 }, r); svgEl("stop", { offset: 1, "stop-color": col, "stop-opacity": 0 }, r); };
        mkGrad("cold", "#8fb4ff"); mkGrad("warm", "#ffa54a");
        let sd = 91; const rr = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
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
          const seam = svgEl("path", { fill: "none", stroke: "#ffd27a", "stroke-width": 6, "stroke-linecap": "round", opacity: 0 }, g);
          svgEl("rect", { x: CX - 70, y: -10, width: 140, height: 34, rx: 10, fill: "#1d2030", stroke: "#000", "stroke-width": 4 }, g);
          const bulb = svgEl("rect", { x: CX - 52, y: 20, width: 104, height: 10, rx: 5, fill: col }, g);
          const back = svgEl("g", {}, g), figs = svgEl("g", {}, g), fx = svgEl("g", {}, g);
          const dark = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#000", opacity: 0 }, g);
          svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 24, fill: "none", stroke: "#22263a", "stroke-width": 6 }, outer);
          return { g, cones, pools, floor, edge, crack, seam, bulb, back, figs, fx, dark };
        }
        const TOP = mkPanel(0, "cold", "#8fb4ff"), BOT = mkPanel(1, "warm", "#ffa54a");
        // cone: lamp at (cx, 24), floor half-width hw, shifted by dx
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
        // ---------- figures + helpers (same as test 168) ----------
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

        // ---------- shared fight (0 - 2.7) ----------
        const T_A = 0.1, T_B = 1.35, T_SPLIT = 2.8;
        function fightHim(s, t, x) { const k = hold3(t, T_A, T_B + 0.2, 0.25); reach(s, k, [x + 120, SHY - 30 + 8 * Math.sin(t * 14) * k]); s.torso += 6 * k; s.head = lerp(s.head, -6, k); return s; }
        function fightHer(s, t, x) { const k = hold3(t, T_B, T_SPLIT, 0.25); reach(s, k, [x - 120, SHY - 30 + 8 * Math.sin(t * 13) * k]); s.torso += 6 * k; s.head = lerp(s.head, -6, k); return s; }
        const crossArms = (s, k, x, f) => { reach(s, k, [x + 28 * f, SHY + 50]); reach(s, k, [x + 10 * f, SHY + 40], "b"); return s; };

        // ---------- TOP: PRIDE ----------
        const T_TURN_H = 2.9, T_TURN_S = 3.15, T_WALK = 7.6, T_SIT = 8.0;
        const topW = (t) => 46 * sm3(t, 0.4, 2.6) + 420 * sm3(t, 3.2, 7.4);
        const tH = mkFig(TOP, HIM, false, "tH"), tS = mkFig(TOP, HER, true, "tS");
        function topHim(t) {
          const x = XH - topW(t) / 2;
          let s = standOn(x, t > T_TURN_H + 0.16 ? -1 : 1, FY);
          if (t < T_SPLIT) return fightHim(s, t, x);
          crossArms(s, sm3(t, T_TURN_H + 0.2, T_TURN_H + 0.6), x, -1);
          s.head = lerp(s.head, 14, sm3(t, 5, 6));
          const k = sm3(t, T_SIT, T_SIT + 0.7);
          if (k > 0) { const fs = base({ hx: x + 20, hy: FY - 44, torso: 34, head: 34, ax: x - 70, ay: FY, bx: x - 56, by: FY - 4 }); reach(fs, 1, [x - 64, FY - 70]); reach(fs, 1, [x - 50, FY - 64], "b"); s = mixPose(s, fs, k); }
          return s;
        }
        function topHer(t) {
          const x = XS + topW(t) / 2;
          let s = standOn(x, t > T_TURN_S + 0.16 ? 1 : -1, FY);
          if (t < T_SPLIT) return fightHer(s, t, x);
          crossArms(s, sm3(t, T_TURN_S + 0.2, T_TURN_S + 0.6), x, 1);
          if (t > T_WALK) { const w = walk3(x, 1, walkD(t, T_WALK, 13, 210), FY); s = mixPose(s, w, sm3(t, T_WALK, T_WALK + 0.3)); }
          return s;
        }
        // ---------- BOTTOM: TALK ----------
        const T_BACK = 3.0, T_HAND = 3.4, T_TAKE = 4.9, T_CLOSE = [5.2, 6.6], T_HUG = 6.5;
        const botW = (t) => 46 * sm3(t, 0.4, 2.6) * (1 - sm3(t, T_CLOSE[0], T_CLOSE[1]));
        const bH = mkFig(BOT, HIM, false, "bH"), bS = mkFig(BOT, HER, true, "bS");
        const bHx = (t) => XH - botW(t) / 2 + 70 * sm3(t, T_HAND - 0.3, T_HAND + 0.3) + 25 * sm3(t, T_HUG, T_HUG + 0.6);
        const bSx = (t) => XS + botW(t) / 2 - 25 * sm3(t, T_HUG, T_HUG + 0.6);
        function botHim(t) {
          const x = bHx(t);
          let s = t > T_HAND - 0.3 && t < T_HAND + 0.4 ? walk3(XH - botW(t) / 2, 1, 70 * sm3(t, T_HAND - 0.3, T_HAND + 0.3), FY) : standOn(x, 1, FY);
          if (t < T_SPLIT) return fightHim(s, t, x);
          s.head = lerp(s.head, 18, hold3(t, T_SPLIT, T_BACK + 0.3, 0.3));
          const hd = hold3(t, T_HAND, T_HUG + 0.2, 0.35), hg = sm3(t, T_HUG, T_HUG + 0.5);
          reach(s, Math.max(hd, hg), [lerp(CX - 10, x + 100, hg), lerp(SHY + 40, SHY - 10, hg)]);
          reach(s, hg, [x + 80, SHY + 20], "b");
          s.torso += 7 * hg;
          return s;
        }
        function botHer(t) {
          const x = bSx(t);
          let s = standOn(x, -1, FY);
          if (t < T_SPLIT) return fightHer(s, t, x);
          s.head = lerp(s.head, 20, hold3(t, T_HAND + 0.2, T_TAKE, 0.4));
          crossArms(s, hold3(t, T_SPLIT, T_TAKE - 0.1, 0.35), x, -1);
          const tk = hold3(t, T_TAKE - 0.2, T_HUG + 0.2, 0.3), hg = sm3(t, T_HUG, T_HUG + 0.5);
          reach(s, Math.max(tk, hg), [lerp(CX + 10, x - 100, hg), lerp(SHY + 40, SHY - 10, hg)]);
          reach(s, Math.max(hg, hold3(t, T_SPLIT, T_TAKE - 0.1, 0.35)), hg > 0 ? [x - 80, SHY + 20] : [x - 10, SHY + 40], "b");
          s.torso += 7 * hg;
          // CTA: reaches up to tap the pill
          reach(s, Math.max(s.aw, hold3(t, T_TAP - 0.35, T_TAP + 0.45, 0.25)), t > T_TAP - 0.4 && t < T_TAP + 0.5 ? [PILLX, PILLY + 26] : [s.atx, s.aty]);
          return s;
        }
        const T_CTA = 9.6, T_TAP = 10.5, PILLX = XS + 40, PILLY = 150;
        const bubT1 = mkBub(TOP.fx), bubT2 = mkBub(TOP.fx), bubB1 = mkBub(BOT.fx), bubB2 = mkBub(BOT.fx), bubB3 = mkBub(BOT.fx), bubB4 = mkBub(BOT.fx);
        const heart = svgEl("path", { d: "M0 22 C-40 -6 -28 -40 0 -22 C28 -40 40 -6 0 22 Z", fill: "#ff3b5c", stroke: "#0b0f1a", "stroke-width": 5, opacity: 0 }, BOT.fx);
        const sparks = Array.from({ length: 14 }, () => svgEl("circle", { r: 5, fill: "#ffd27a", opacity: 0 }, BOT.fx));
        const cord = svgEl("path", { stroke: "#1d2030", "stroke-width": 5, fill: "none" }, BOT.fx);
        const pill = svgEl("g", { opacity: 0 }, BOT.fx);
        const pR = svgEl("rect", { x: -120, y: -32, width: 240, height: 64, rx: 32, fill: "#fff", stroke: "#ff3b30", "stroke-width": 5 }, pill);
        const pT = svgEl("text", { x: 0, y: 12, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 34, fill: "#ff3b30", "text-anchor": "middle" }, pill);

        // ---------- screen texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:162px;text-align:center;font-size:76px;color:#fff;letter-spacing:-0.01em"); T1.textContent = "SAME FIGHT.";
        const T2 = div("left:0;width:1080px;top:244px;text-align:center;font-size:76px;color:#ffa54a;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(255,165,74,0.5)"); T2.textContent = "TWO ENDINGS.";
        const LB1 = div(`left:${PXs + 34}px;top:${PY[0] + 24}px;font-size:24px;letter-spacing:0.3em;color:#8fb4ff`); LB1.textContent = "PRIDE";
        const LB2 = div(`left:${PXs + 34}px;top:${PY[1] + 24}px;font-size:24px;letter-spacing:0.3em;color:#ffa54a`); LB2.textContent = "TALK";
        const MSG = div("left:0;width:1080px;top:1400px;text-align:center;font-size:40px;color:#fff;opacity:0"); MSG.textContent = "SOMEONE HAS TO TURN AROUND.";
        const ASK = div("left:0;width:1080px;top:1458px;text-align:center;font-size:30px;color:#ffa54a;opacity:0"); ASK.textContent = "WHO TURNS AROUND FIRST? YOU OR THEM?";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", ""); fade.style.position = "absolute";

        function render(t) {
          // TOP
          const wt = ground(TOP, topW(t), sm3(t, 0.4, 1.6));
          const dimT = 1 - 0.65 * sm3(t, 5.5, 9.5);
          cone(TOP.cones[0], CX - wt / 2 - 90 * sm3(t, 3.2, 7.4), lerp(330, 210, sm3(t, 3.2, 7.4)), 0.95 * dimT);
          cone(TOP.cones[1], CX + wt / 2 + 90 * sm3(t, 3.2, 7.4), lerp(330, 210, sm3(t, 3.2, 7.4)), 0.95 * dimT * sm3(t, 3.0, 4.0) * (1 - sm3(t, 9.0, 10.5)));
          TOP.pools.forEach((p, j) => { p.setAttribute("cx", r1(j ? CX + wt / 2 + 90 * sm3(t, 3.2, 7.4) : CX - wt / 2 - 90 * sm3(t, 3.2, 7.4))); p.setAttribute("opacity", (dimT * (j ? sm3(t, 3, 4) * (1 - sm3(t, 9, 10.5)) : 1)).toFixed(3)); });
          TOP.bulb.setAttribute("opacity", (0.4 + 0.6 * dimT).toFixed(3));
          const th = show(tH, livePose(topHim, t, 0.4), t > T_TURN_H + 0.16 ? -1 : 1, turnS(t, T_TURN_H));
          const ts = show(tS, livePose(topHer, t, 1.4), t > T_TURN_S + 0.16 ? 1 : -1, turnS(t, T_TURN_S));
          bub(bubT1, "YOU NEVER LISTEN.", th.head[0] + 60, th.head[1] - 86, t, T_A, 1.2);
          bub(bubT2, "YOU NEVER TALK.", ts.head[0] - 60, ts.head[1] - 86, t, T_B, 1.3);
          TOP.dark.setAttribute("opacity", (0.35 * sm3(t, 8.5, 10.5)).toFixed(3));
          // BOTTOM
          const wb = ground(BOT, botW(t), sm3(t, 0.4, 1.6));
          const up = sm3(t, T_CLOSE[0], 8.0);
          cone(BOT.cones[0], CX, lerp(330, 470, up), 0.95 + 0.05 * up);
          cone(BOT.cones[1], CX, 1, 0);
          BOT.pools[0].setAttribute("cx", CX); BOT.pools[0].setAttribute("rx", r1(lerp(420, 600, up))); BOT.pools[1].setAttribute("opacity", 0);
          const sq = hold3(t, T_CLOSE[1] - 0.3, T_CLOSE[1] + 0.8, 0.3);
          BOT.seam.setAttribute("opacity", sq.toFixed(3)); BOT.seam.setAttribute("d", `M${CX - 30} ${FY} L${CX + 30} ${FY}`);
          const bh = show(bH, livePose(botHim, t, 0.7), 1);
          const bs = show(bS, livePose(botHer, t, 1.9), -1);
          bub(bubB1, "YOU NEVER LISTEN.", bh.head[0] + 60, bh.head[1] - 86, t, T_A, 1.2);
          bub(bubB2, "YOU NEVER TALK.", bs.head[0] - 60, bs.head[1] - 86, t, T_B, 1.3);
          bub(bubB3, "I'M SORRY.", bh.head[0] - 60, bh.head[1] - 86, t, T_HAND + 0.1, 1.3);
          bub(bubB4, "ME TOO.", bs.head[0] + 60, bs.head[1] - 86, t, T_TAKE + 0.1, 1.2);
          const hq = clamp((t - 7.0) / 0.35, 0, 1);
          heart.setAttribute("opacity", t > 7.0 ? 1 : 0);
          heart.setAttribute("transform", `translate(${r1(Math.min(bh.head[0], bs.head[0]) - 120)} ${r1(Math.min(bh.head[1], bs.head[1]) - 20 - 6 * Math.sin(t * 4))}) scale(${(1.4 * backOut(hq) * (1 + 0.06 * Math.sin(t * 7))).toFixed(3)})`);
          sparks.forEach((c, j) => { const q = clamp((t - T_CLOSE[1] + 0.2 - j * 0.03) / 1.1, 0, 1); c.setAttribute("opacity", q > 0 && q < 1 ? (1 - q).toFixed(3) : 0); c.setAttribute("cx", r1(CX + (j - 7) * 22 * q)); c.setAttribute("cy", r1(FY - 10 - 120 * q * (0.6 + 0.4 * Math.sin(j * 1.7)))); });
          // CTA
          const dq = sm3(t, T_CTA, T_CTA + 0.45), tapped = t > T_TAP;
          const swing = 6 * Math.sin((t - T_CTA) * 5) * Math.exp(-Math.max(0, t - T_CTA - 0.4) * 1.5) * dq;
          const py = lerp(-60, PILLY, backOut(clamp((t - T_CTA) / 0.5, 0, 1)));
          cord.setAttribute("d", dq > 0 ? `M${CX + 40} 26 L${r1(PILLX + swing * 4)} ${r1(py - 32)}` : "");
          pill.setAttribute("opacity", dq.toFixed(3));
          pill.setAttribute("transform", `translate(${r1(PILLX + swing * 4)} ${r1(py)}) rotate(${r1(swing)}) scale(${(tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.3, 0, 1)) : 1).toFixed(3)})`);
          pT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; pR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); pT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          MSG.style.opacity = sm3(t, 8.6, 9.0).toFixed(3); MSG.style.transform = `translateY(${r1(14 * (1 - sm3(t, 8.6, 9.0)))}px)`;
          ASK.style.opacity = sm3(t, 11.2, 11.6).toFixed(3);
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
