        //#include rig3
        // ---------- "ego is a wall." (NEW FORMAT EGO / MINDSET, first test, 2026-12-15b rules: 16 s, conflict in frame 1, TWIST, 60 fps): a room split by a growing brick wall. Frame 1: he slams the first brick "I'M RIGHT" between them; every thought becomes a brick ("SHE STARTED IT", "NOT MY FAULT", "SHE TEXTS FIRST", "I DON'T NEED HER", "SHE'LL COME BACK", "I WON'T SAY SORRY", "PRIDE"). On her side she asks "CAN WE TALK?", knocks, "I MISS YOU.", leaves a note "I WAITED." and walks out. TWIST: he finally pulls out the "I WON'T SAY SORRY" brick, "I'M SORRY..." - nobody is there. "HE WON EVERY FIGHT. / AND LOST HER." FOLLOW (≤1.5 s): the pulled brick turns into "+ FOLLOW", he taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.85, PXs = 16, PYs = 640, LW = 1233, LH = 717, FY = 600;
        const HIM = "#5aa9ff", HER = "#ff7eb6", RED = "#ff3b30";
        const WX = 616, BW = 230, BH = 44, XH = 330, XS = 900;
        const LBL = ["I'M RIGHT", "SHE STARTED IT", "NOT MY FAULT", "SHE TEXTS FIRST", "I DON'T NEED HER", "SHE'LL COME BACK", "I WON'T SAY SORRY", "PRIDE"];
        const TB = LBL.map((_, i) => 0.3 + i * 0.95);
        const rowY = (i) => FY - BH * i - BH / 2;
        const lampG = svgEl("radialGradient", { id: "lampG4", cx: 0.5, cy: 0.5, r: 0.5 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#ffd9a0", "stop-opacity": 0.45 }, lampG); svgEl("stop", { offset: 1, "stop-color": "#ffd9a0", "stop-opacity": 0 }, lampG);
        const cp = svgEl("clipPath", { id: "pcE4" }, defs);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, rx: 26 }, cp);
        const outer = svgEl("g", { transform: `translate(${PXs} ${PYs}) scale(${K})` }, SVG);
        const g = svgEl("g", { "clip-path": "url(#pcE4)" }, outer);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#141220" }, g);
        // his side: lamp; her side: window + door
        svgEl("path", { d: "M300 0 L300 90", stroke: "#000", "stroke-width": 5 }, g);
        svgEl("path", { d: "M254 130 L346 130 L324 90 L276 90 Z", fill: "#f6dca0", stroke: "#000", "stroke-width": 6 }, g);
        const glowL = svgEl("circle", { cx: 300, cy: 300, r: 360, fill: "url(#lampG4)", opacity: 0.55 }, g);
        svgEl("path", { d: "M930 0 L930 90", stroke: "#000", "stroke-width": 5 }, g);
        svgEl("path", { d: "M884 130 L976 130 L954 90 L906 90 Z", fill: "#f6dca0", stroke: "#000", "stroke-width": 6 }, g);
        const glowR = svgEl("circle", { cx: 930, cy: 300, r: 360, fill: "url(#lampG4)", opacity: 0.55 }, g);
        svgEl("rect", { x: 1080, y: 250, width: 130, height: FY - 250, fill: "#221c18", stroke: "#000", "stroke-width": 6 }, g);
        svgEl("circle", { cx: 1100, cy: 440, r: 8, fill: "#c9a96a", stroke: "#000", "stroke-width": 3 }, g);
        svgEl("rect", { x: 0, y: FY, width: LW, height: LH - FY, fill: "#1b1a22" }, g);
        svgEl("path", { d: `M0 ${FY} L${LW} ${FY}`, stroke: "#000", "stroke-width": 6 }, g);
        const figs = svgEl("g", {}, g);
        const wall = svgEl("g", {}, g);
        const fx = svgEl("g", {}, g);
        const dark = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#000", opacity: 0 }, g);
        const fx2 = svgEl("g", {}, g);
        svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 24, fill: "none", stroke: "#22263a", "stroke-width": 6 }, outer);
        const bricks = LBL.map((l, i) => {
          const b = svgEl("g", { opacity: 0 }, i === 6 ? fx2 : wall);
          const r = svgEl("rect", { x: -BW / 2, y: -BH / 2, width: BW, height: BH, rx: 4, fill: i === 7 ? "#7a2e24" : "#9a4a3a", stroke: "#000", "stroke-width": 4 }, b);
          const tx = svgEl("text", { x: 0, y: 8, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": l.length > 14 ? 19 : 22, fill: "#fff", "text-anchor": "middle" }, b);
          tx.textContent = l;
          return { b, r, tx };
        });
        const note = svgEl("g", { opacity: 0 }, fx);
        svgEl("rect", { x: -78, y: -30, width: 156, height: 56, rx: 6, fill: "#f7f4ec", stroke: "#000", "stroke-width": 4 }, note);
        const nT = svgEl("text", { x: 0, y: 9, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 26, fill: "#d6336c", "text-anchor": "middle" }, note); nT.textContent = "I WAITED.";
        const NOTEP = [WX + 200, FY - 30];
        const dust = Array.from({ length: 8 }, () => svgEl("circle", { r: 6, fill: "#8a7a6a", opacity: 0 }, fx));
        const knocks = Array.from({ length: 3 }, () => svgEl("path", { d: "M-14 -14 L-24 -24 M0 -18 L0 -32 M14 -14 L24 -24", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, fx));

        function mkBub(parent) {
          const g2 = svgEl("g", { opacity: 0 }, parent);
          const rc = svgEl("rect", { y: -42, height: 64, rx: 20, fill: "#fff", stroke: "#0b0f1a", "stroke-width": 5 }, g2);
          const tx = svgEl("text", { x: 0, y: 4, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 38, fill: "#0b0f1a", "text-anchor": "middle" }, g2);
          return { g: g2, rc, tx };
        }
        function bub(b, txt, x, y, t, t0, d) {
          const on = t >= t0 && t < t0 + d;
          const a = on ? sm3(t, t0, t0 + 0.15) * (1 - sm3(t, t0 + d - 0.15, t0 + d)) : 0;
          b.g.setAttribute("opacity", a.toFixed(3));
          if (!on) return;
          const w = txt.length * 24 + 48;
          x = clamp(x, w / 2 + 20, LW - w / 2 - 20);
          b.rc.setAttribute("x", r1(-w / 2)); b.rc.setAttribute("width", r1(w)); b.tx.textContent = txt;
          b.g.setAttribute("transform", `translate(${r1(x)} ${r1(y - 10 * (1 - sm3(t, t0, t0 + 0.2)))}) scale(${(0.85 + 0.15 * backOut((t - t0) / 0.25)).toFixed(3)})`);
        }
        const reach = (s, k, p, h = "a") => { s[h + "w"] = k; s[h + "tx"] = p[0]; s[h + "ty"] = p[1]; return s; };
        const pH = makeFig3(figs, HIM, "him"), pS = makeFig3(figs, HER, "her");
        const bun = svgEl("circle", { r: 15, fill: HER, stroke: shade(HER, 0.35), "stroke-width": 5 }, pS.g);

        // ---------- beats ----------
        const T_ASK1 = 1.2, T_KNOCK = 2.8, T_MISS = 4.0, T_NOTE = 5.6, T_TURN = 6.1, T_WALK = 6.3, T_GONE = 8.4;
        const T_GRAB = 8.0, T_PULL = 8.35, T_FALL = 8.85, T_SORRY = 9.2, T_L2 = 10.0, T_L3 = 10.8, T_SLUMP = 11.0, T_CTA = 12.3, T_TAP = 13.1, T_ASK = 13.7;
        const FLOORB = [WX - 300, FY - 22];
        const CTAP = [XH + 90, FY - 390];
        function him(t) {
          let s = standOn(XH, 1, FY);
          // throws each brick onto the wall
          for (let i = 0; i < 8; i++) { const k = hold3(t, TB[i] - 0.45, TB[i] + 0.15, 0.2); if (k > 0) { reach(s, k, [WX - 170, Math.max(rowY(i), FY - 330)]); s.torso += 10 * k; reach(s, k * 0.6, [XH - 40, FY - 260], "b"); } }
          s.head = lerp(s.head, -8, hold3(t, 0, 7.4, 0.3));
          // pulls the "I won't say sorry" brick out
          const gr = hold3(t, T_GRAB - 0.3, T_FALL, 0.25);
          if (gr > 0) { const bx = lerp(WX - BW / 2 + 20, WX - BW / 2 - 200, sm3(t, T_PULL, T_FALL)); reach(s, gr, [bx, rowY(6)]); reach(s, gr, [bx + 10, rowY(6) + 14], "b"); s.torso += 12 * gr * (1 - sm3(t, T_PULL, T_FALL)); }
          // looks through the hole
          const lk = hold3(t, T_FALL, T_SLUMP + 0.2, 0.3); s.torso += 14 * lk; s.head = lerp(s.head, -4, lk);
          const sk = sm3(t, T_SLUMP, T_SLUMP + 1.0); s.head = lerp(s.head, 36, sk); s.torso += 6 * sk; s.hy += 10 * sk;
          // CTA tap
          const tp = hold3(t, T_TAP - 0.35, T_TAP + 0.45, 0.25); if (tp > 0) { reach(s, tp, [CTAP[0] - 20, CTAP[1] + 20]); s.head = lerp(s.head, -10, tp); }
          return s;
        }
        function her(t) {
          let s = standOn(XS, -1, FY);
          // knock knock knock
          const kn = hold3(t, T_KNOCK - 0.2, T_KNOCK + 0.9, 0.2);
          if (kn > 0) { const tap = Math.max(0, Math.sin((t - T_KNOCK) * Math.PI * 4)); reach(s, kn, [WX + BW / 2 + 10 + 20 * tap, FY - 250]); s.torso += 6 * kn; }
          // hand on the wall, head down
          const hw = hold3(t, T_MISS + 1.0, T_NOTE, 0.3); if (hw > 0) { reach(s, hw, [WX + BW / 2 + 6, FY - 230]); s.head = lerp(s.head, 26, hw); }
          // leaves the note
          const nt = hold3(t, T_NOTE - 0.1, T_TURN, 0.25); if (nt > 0) { reach(s, nt, [NOTEP[0] + 20, NOTEP[1] - 10]); s.torso += 30 * nt; s.head = lerp(s.head, 16, nt); }
          s.head = lerp(s.head, -6, hold3(t, T_ASK1 - 0.2, T_MISS + 1.0, 0.3));
          if (t > T_TURN) s = mixPose(s, walk3(XS, 1, walkD(t, T_WALK, T_GONE + 0.6, 260), FY), sm3(t, T_TURN, T_WALK + 0.1));
          return s;
        }

        // ---------- texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:250px;text-align:center;font-size:84px;color:#fff;letter-spacing:-0.01em"); T1.textContent = "EGO IS A WALL.";
        const T2 = div("left:0;width:1080px;top:356px;text-align:center;font-size:46px;color:#d8e6ff;letter-spacing:-0.01em");
        const T3 = div("left:0;width:1080px;top:420px;text-align:center;font-size:84px;color:#ff3b30;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(255,59,48,0.5);opacity:0"); T3.textContent = "AND LOST HER.";
        const ASK = div("left:0;width:1080px;top:1300px;text-align:center;font-size:38px;color:#9fd8ff;opacity:0"); ASK.textContent = "SAY SORRY FIRST OR WAIT?";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", ""); fade.style.position = "absolute";
        const bubs = Array.from({ length: 4 }, () => mkBub(fx2));
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: RED, stroke: "#000", "stroke-width": 2, opacity: 0 }, fx2));

        function render(t) {
          const qh = drawFig(pH, livePose(him, t, 0.4), 1);
          const hf = t > T_TURN + 0.1 ? 1 : -1;
          const qs = drawFig(pS, livePose(her, t, 1.4), hf);
          bun.setAttribute("cx", r1(qs.head[0] - 24 * hf)); bun.setAttribute("cy", r1(qs.head[1] - 18));
          const hh = qh.hands[0];
          // bricks fly from his hand onto the wall
          bricks.forEach((B, i) => {
            const q = sm3(t, TB[i] - 0.3, TB[i]);
            if (t < TB[i] - 0.3) { B.b.setAttribute("opacity", 0); return; }
            let x = lerp(hh[0] + 40, WX, q), y = lerp(hh[1] - 20, rowY(i), q) - 70 * Math.sin(Math.PI * q), sc = lerp(0.45, 1, q), rot = (1 - q) * -20;
            const land = t > TB[i] ? 1 + 0.06 * Math.sin(Math.PI * clamp((t - TB[i]) / 0.15, 0, 1)) : 1;
            if (i === 6 && t > T_PULL) {
              const p = sm3(t, T_PULL, T_FALL), f = clamp((t - T_FALL) / 0.35, 0, 1);
              x = lerp(WX, WX - 200, p); y = rowY(6);
              if (f > 0) { x = lerp(WX - 200, FLOORB[0], f); y = lerp(rowY(6), FLOORB[1], f * f); rot = 18 * f; }
              // becomes the CTA
              const c = sm3(t, T_CTA, T_CTA + 0.4);
              if (c > 0) { x = lerp(FLOORB[0], CTAP[0], c); y = lerp(FLOORB[1], CTAP[1], c); rot = lerp(18, 0, c); sc = 1 + 0.25 * backOut(c); }
            }
            const tapped = i === 6 && t > T_TAP, isCta = i === 6 && t > T_CTA + 0.15;
            if (isCta) { B.tx.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; B.tx.setAttribute("font-size", 26); B.r.setAttribute("fill", tapped ? RED : "#fff"); B.tx.setAttribute("fill", tapped ? "#fff" : RED); B.r.setAttribute("rx", 22); B.r.setAttribute("stroke", RED); }
            else { B.tx.textContent = LBL[i]; B.tx.setAttribute("font-size", LBL[i].length > 14 ? 19 : 22); B.r.setAttribute("fill", i === 7 ? "#7a2e24" : "#9a4a3a"); B.tx.setAttribute("fill", "#fff"); B.r.setAttribute("rx", 4); B.r.setAttribute("stroke", "#000"); }
            const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
            B.b.setAttribute("opacity", 1);
            B.b.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${(sc * land * pb).toFixed(3)})`);
          });
          // dust puffs on each landing
          dust.forEach((d, j) => { let o = 0, cx = 0, cy = 0, q = 0; for (let i = 0; i < 8; i++) { const qq = clamp((t - TB[i]) / 0.45, 0, 1); if (qq > 0 && qq < 1) { q = qq; o = 1 - qq; cx = WX + (j < 4 ? -1 : 1) * (BW / 2 + 10); cy = rowY(i); } } if (t > T_FALL && t < T_FALL + 0.5) { q = (t - T_FALL) / 0.5; o = 1 - q; cx = FLOORB[0]; cy = FLOORB[1] + 10; } d.setAttribute("opacity", (0.6 * o).toFixed(3)); d.setAttribute("transform", `translate(${r1(cx + (j % 4 - 1.5) * 18 * q * (j < 4 ? -1 : 1))} ${r1(cy - 30 * q + (j % 2) * 10)}) scale(${(1 + 1.5 * q).toFixed(3)})`); });
          knocks.forEach((k, j) => { const tk = T_KNOCK + 0.125 + j * 0.25; const o = hold3(t, tk - 0.02, tk + 0.18, 0.04); k.setAttribute("opacity", o.toFixed(3)); k.setAttribute("transform", `translate(${WX + BW / 2 + 4} ${FY - 250}) rotate(90)`); });
          note.setAttribute("opacity", sm3(t, T_NOTE + 0.2, T_NOTE + 0.4).toFixed(3));
          note.setAttribute("transform", `translate(${NOTEP[0]} ${NOTEP[1]}) rotate(-4)`);
          bub(bubs[0], "CAN WE TALK?", qs.head[0] + 60, qs.head[1] - 95, t, T_ASK1, 1.3);
          bub(bubs[1], "I MISS YOU.", qs.head[0] + 60, qs.head[1] - 95, t, T_MISS, 1.2);
          bub(bubs[2], "I'M SORRY...", qh.head[0] - 30, qh.head[1] - 95, t, T_SORRY, 1.6);
          dark.setAttribute("opacity", (0.3 * sm3(t, T_GONE, T_L3)).toFixed(3));
          glowR.setAttribute("opacity", (0.55 * (1 - sm3(t, T_GONE - 0.5, T_GONE + 0.3))).toFixed(3));
          minis.forEach((h, i) => { const tapped = t > T_TAP, q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(CTAP[0] + Math.cos(a) * 160 * Math.sqrt(q))} ${r1(CTAP[1] + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.3 - 0.4 * q).toFixed(3)})`); });
          const L2a = "HE BUILT IT ONE FIGHT AT A TIME.", L2b = "HE WON EVERY FIGHT.";
          T2.textContent = t < T_L2 ? L2a.slice(0, Math.max(0, Math.floor((t - 0.2) * 34))) : L2b.slice(0, Math.max(0, Math.floor((t - T_L2) * 34)));
          T2.style.color = t < T_L2 ? "#d8e6ff" : "#ffffff";
          T3.style.opacity = sm3(t, T_L3, T_L3 + 0.3).toFixed(3);
          T3.style.transform = `scale(${(0.9 + 0.1 * backOut((t - T_L3) / 0.3)).toFixed(3)})`;
          ASK.style.opacity = sm3(t, T_ASK, T_ASK + 0.4).toFixed(3);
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
