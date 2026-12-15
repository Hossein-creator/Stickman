        //#include rig3
        // ---------- "love is a puzzle. part 3" (winner sequel of 144/155, NEW RULES 2026-12-15b: 16 s, conflict in frame 1, TWIST, 60 fps): kitchen at night, the heart puzzle on the table has only HER piece left. Frame 1: he walks back in with the three pieces he took ("HE CAME BACK WITH HIS PIECES."). "I BROUGHT THEM BACK." He puts two in; she slowly looks up. TWIST: as he reaches with the last one, she pulls HER piece out, "I'M DONE PUTTING IT BACK.", stands up and walks out with it. He is left with a heart that can never close ("SHE TOOK HERS."). FOLLOW (≤1.5 s): the empty slot outline becomes a "+ FOLLOW" pill on the table, he taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.85, PXs = 16, PYs = 640, LW = 1233, LH = 717, FY = 600;
        const HIM = "#5aa9ff", HER = "#ff7eb6", RED = "#ff3b30";
        const JX = 616, TBY = FY - 150, SEAT = FY - 126, XH = JX - 200, XS = JX + 200, XST = 446;
        const BS = 1.5, BC = [JX, TBY - 126];
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        const QR = [[-70, -70, 70, 56], [0, -70, 70, 56], [-70, -14, 70, 60], [0, -14, 70, 60]];
        const QC = [[-24, -40], [24, -40], [-18, 4], [18, 4]];
        const slotW = (i) => [BC[0] + QC[i][0] * BS, BC[1] + QC[i][1] * BS];
        const lampG = svgEl("radialGradient", { id: "lampG3", cx: 0.5, cy: 0.5, r: 0.5 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#ffd9a0", "stop-opacity": 0.5 }, lampG); svgEl("stop", { offset: 1, "stop-color": "#ffd9a0", "stop-opacity": 0 }, lampG);
        const pcGlow = svgEl("radialGradient", { id: "pcGlow3", cx: 0.5, cy: 0.5, r: 0.5 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#ff7eb6", "stop-opacity": 0.8 }, pcGlow); svgEl("stop", { offset: 1, "stop-color": "#ff7eb6", "stop-opacity": 0 }, pcGlow);
        const cp = svgEl("clipPath", { id: "pcP3" }, defs);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, rx: 26 }, cp);
        for (let i = 0; i < 4; i++) { const c = svgEl("clipPath", { id: `qP3${i}` }, defs); svgEl("rect", { x: QR[i][0], y: QR[i][1], width: QR[i][2], height: QR[i][3] }, c); }
        const outer = svgEl("g", { transform: `translate(${PXs} ${PYs}) scale(${K})` }, SVG);
        const g = svgEl("g", { "clip-path": "url(#pcP3)" }, outer);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#141220" }, g);
        // window, door on the right, pendant lamp
        svgEl("rect", { x: 80, y: 110, width: 230, height: 200, fill: "#0b1020", stroke: "#000", "stroke-width": 6 }, g);
        svgEl("path", { d: "M195 110 L195 310 M80 210 L310 210", stroke: "#000", "stroke-width": 5 }, g);
        svgEl("rect", { x: 1040, y: 250, width: 150, height: FY - 250, fill: "#221c18", stroke: "#000", "stroke-width": 6 }, g);
        svgEl("circle", { cx: 1062, cy: 440, r: 8, fill: "#c9a96a", stroke: "#000", "stroke-width": 3 }, g);
        svgEl("path", { d: `M${JX} 0 L${JX} 90`, stroke: "#000", "stroke-width": 5 }, g);
        svgEl("path", { d: `M${JX - 46} 130 L${JX + 46} 130 L${JX + 24} 90 L${JX - 24} 90 Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 6 }, g);
        const glow = svgEl("circle", { cx: JX, cy: 300, r: 420, fill: "url(#lampG3)", opacity: 0.55 }, g);
        svgEl("rect", { x: 0, y: FY, width: LW, height: LH - FY, fill: "#1b1a22" }, g);
        svgEl("path", { d: `M0 ${FY} L${LW} ${FY}`, stroke: "#000", "stroke-width": 6 }, g);
        // chairs (back away from the table)
        for (const [x, f] of [[XH, 1], [XS, -1]]) {
          svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${FY}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, g);
          svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, g);
          svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${FY}`, stroke: "#3a2a1e", "stroke-width": 9 }, g);
        }
        const figs = svgEl("g", {}, g);
        // table + board in front of the figures
        svgEl("rect", { x: JX - 150, y: TBY, width: 300, height: 18, rx: 4, fill: "#6a4a30", stroke: "#000", "stroke-width": 6 }, g);
        for (const lx of [JX - 125, JX + 125]) svgEl("rect", { x: lx - 8, y: TBY + 18, width: 16, height: FY - TBY - 18, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, g);
        const board = svgEl("g", { transform: `translate(${BC[0]} ${BC[1]}) scale(${BS})` }, g);
        svgEl("path", { d: `M-20 84 L0 64 L20 84`, fill: "none", stroke: "#3a2a1e", "stroke-width": 5 }, board);
        svgEl("rect", { x: -84, y: -76, width: 168, height: 140, rx: 6, fill: "#2a2a30", stroke: "#000", "stroke-width": 5 }, board);
        svgEl("path", { d: HEART, fill: "#1a1a1e", stroke: "#666", "stroke-width": 2.5, "stroke-dasharray": "6 5" }, board);
        const slotHi = svgEl("rect", { x: QR[3][0], y: QR[3][1], width: QR[3][2], height: QR[3][3], fill: "none", stroke: "#ff7eb6", "stroke-width": 3, opacity: 0 }, board);
        const pcs = svgEl("g", {}, g);
        const dark = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#000", opacity: 0 }, g);
        const fx = svgEl("g", {}, g);
        svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 24, fill: "none", stroke: "#22263a", "stroke-width": 6 }, outer);
        const pieces = [0, 1, 2, 3].map((i) => {
          const pg = svgEl("g", {}, pcs);
          if (i === 3) svgEl("circle", { r: 70, fill: "url(#pcGlow3)", cx: QC[3][0], cy: QC[3][1], class: "pglow", opacity: 0 }, pg);
          const c = svgEl("g", { "clip-path": `url(#qP3${i})` }, pg);
          svgEl("path", { d: HEART, fill: i === 3 ? "#ff5a8a" : RED, stroke: "#000", "stroke-width": 4 }, c);
          svgEl("rect", { x: QR[i][0], y: QR[i][1], width: QR[i][2], height: QR[i][3], fill: "none", stroke: "#000", "stroke-width": 2.5 }, c);
          return pg;
        });
        const herGlow = pieces[3].querySelector(".pglow");
        function setPiece(i, p, sc, rot = 0) {
          // p = world position of the piece's own centre (QC), sc = scale
          const s = sc * BS;
          pieces[i].setAttribute("transform", `translate(${r1(p[0] - QC[i][0] * s)} ${r1(p[1] - QC[i][1] * s)}) rotate(${r1(rot)} ${r1(QC[i][0] * s)} ${r1(QC[i][1] * s)}) scale(${s.toFixed(3)})`);
        }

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
        const T_IN = 1.6, T_SAY = 1.7, T_P0 = 3.3, T_P2 = 4.6, T_REACH = 5.7, T_TAKE = 6.3, T_WAIT = 6.6, T_UP = 7.3, T_SAY2 = 7.5, T_WALK = 8.9, T_GONE = 11.0, T_L3 = 9.6, T_SIT = 10.6, T_CTA = 12.2, T_TAP = 13.0, T_ASK = 13.6;
        const CTAP = [JX - 20, TBY + 80];
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: FY, bx: x + 56 * f, by: FY });
        function him(t) {
          let s;
          if (t < T_IN) s = walk3(-140, 1, walkD(t, 0, T_IN, 450), FY);
          else s = standOn(XST, 1, FY);
          if (t > T_IN - 0.3 && t < T_IN + 0.3) s = mixPose(walk3(-140, 1, walkD(t, 0, T_IN, 450), FY), standOn(XST, 1, FY), sm3(t, T_IN - 0.3, T_IN + 0.3));
          if (t > T_SIT - 0.2) s = mixPose(standOn(XST, 1, FY), sitPose(XH, 1), sm3(t, T_SIT, T_SIT + 0.8));
          // holds the pieces at his chest
          const hc = t < T_SIT ? 1 : 1 - sm3(t, T_SIT, T_SIT + 0.6);
          reach(s, hc, [s.hx + 70, s.hy - 120]);
          // places piece 0 and 2
          for (const [tp, i] of [[T_P0, 0], [T_P2, 2]]) { const k = hold3(t, tp - 0.6, tp + 0.25, 0.3); if (k > 0) { reach(s, k, slotW(i)); s.torso += 16 * k; } }
          // reaches with the last one, stops
          const r = hold3(t, T_REACH, T_WAIT + 0.9, 0.35); if (r > 0) { reach(s, r, [lerp(s.hx + 70, slotW(1)[0] - 40, 1), slotW(1)[1] + 10]); s.torso += 14 * r; }
          s.head = lerp(s.head, 12, hold3(t, T_P0 - 0.6, T_WAIT, 0.3));
          s.head = lerp(s.head, -6, hold3(t, T_WAIT, T_WALK + 0.8, 0.3));
          const sk = sm3(t, T_SIT + 0.4, T_SIT + 1.4); s.head = lerp(s.head, 34, sk); s.torso += 14 * sk;
          // CTA tap
          const tp = hold3(t, T_TAP - 0.35, T_TAP + 0.45, 0.25); if (tp > 0) { reach(s, tp, [CTAP[0] - 30, CTAP[1] + 6], "b"); s.head = lerp(s.head, 10, tp); }
          return s;
        }
        function her(t) {
          let s = sitPose(XS, -1);
          s.head = lerp(32, 4, sm3(t, T_SAY, T_P2));
          s.torso += 10 * (1 - sm3(t, T_SAY, T_P2));
          // takes her piece out
          const tk = hold3(t, T_REACH, T_TAKE + 0.35, 0.3);
          if (tk > 0) { reach(s, tk, t < T_TAKE ? slotW(3) : [lerp(slotW(3)[0], XS - 40, sm3(t, T_TAKE, T_TAKE + 0.35)), lerp(slotW(3)[1], SEAT - 120, sm3(t, T_TAKE, T_TAKE + 0.35))]); s.torso += 16 * tk; }
          // stands up, walks out with it
          if (t > T_UP) { const st = t < T_WALK ? standOn(XS, 1, FY) : walk3(XS, 1, walkD(t, T_WALK, T_GONE + 1, 330), FY); s = mixPose(s, st, sm3(t, T_UP, T_UP + 0.6)); }
          const hold = t > T_TAKE + 0.2 ? 1 : 0;
          if (hold) reach(s, 1, [s.hx + (t > T_UP + 0.3 ? 40 : -40), s.hy - 150]);
          s.head = lerp(s.head, -6, hold3(t, T_SAY2, T_WALK, 0.3));
          return s;
        }

        // ---------- texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:270px;text-align:center;font-size:66px;color:#fff;letter-spacing:-0.01em"); T1.textContent = "LOVE IS A PUZZLE. PART 3";
        const T2 = div("left:0;width:1080px;top:360px;text-align:center;font-size:50px;color:#d8e6ff;letter-spacing:-0.01em");
        const T3 = div("left:0;width:1080px;top:432px;text-align:center;font-size:84px;color:#ff7eb6;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(255,126,182,0.5);opacity:0"); T3.textContent = "SHE TOOK HERS.";
        const ASK = div("left:0;width:1080px;top:1300px;text-align:center;font-size:38px;color:#9fd8ff;opacity:0"); ASK.textContent = "TAKE HIM BACK OR KEEP YOUR PIECE?";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", ""); fade.style.position = "absolute";
        const bubs = Array.from({ length: 3 }, () => mkBub(fx));
        const cta = svgEl("g", { opacity: 0 }, fx);
        const cR = svgEl("rect", { x: -100, y: -30, width: 200, height: 60, rx: 30, fill: "#fff", stroke: RED, "stroke-width": 5 }, cta);
        const cT = svgEl("text", { x: 0, y: 11, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 30, fill: RED, "text-anchor": "middle" }, cta);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: RED, stroke: "#000", "stroke-width": 2, opacity: 0 }, fx));
        const clicks = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: `M${r1(10 * Math.cos(i * 1.05))} ${r1(10 * Math.sin(i * 1.05))} L${r1(20 * Math.cos(i * 1.05))} ${r1(20 * Math.sin(i * 1.05))}`, stroke: "#fff3b0", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, fx));

        function render(t) {
          const qh = drawFig(pH, livePose(him, t, 0.4), 1);
          const hf = t > T_UP + 0.3 ? 1 : -1;
          const qs = drawFig(pS, livePose(her, t, 1.4), hf);
          bun.setAttribute("cx", r1(qs.head[0] - 24 * hf)); bun.setAttribute("cy", r1(qs.head[1] - 18));
          const hh = qh.hands[0], sh = qs.hands[0];
          // his pieces: in his hand until placed
          [[0, T_P0, 0], [2, T_P2, 1], [1, 99, 2]].forEach(([i, tp, j]) => {
            const inHand = [hh[0] + 8 * j - 8, hh[1] - 6 * j];
            const q = sm3(t, tp - 0.25, tp);
            const p = [lerp(inHand[0], slotW(i)[0], q), lerp(inHand[1], slotW(i)[1], q)];
            setPiece(i, p, lerp(0.75, 1, q), (1 - q) * (j * 12 - 10));
          });
          // her piece: in the board until she takes it
          const tq = sm3(t, T_TAKE - 0.15, T_TAKE + 0.05);
          setPiece(3, [lerp(slotW(3)[0], sh[0] - 6, tq), lerp(slotW(3)[1], sh[1] - 8, tq)], lerp(1, 0.8, tq), 0);
          herGlow.setAttribute("opacity", (0.9 * hold3(t, T_TAKE, T_GONE, 0.4)).toFixed(3));
          slotHi.setAttribute("opacity", (0.9 * hold3(t, T_TAKE + 0.1, T_CTA, 0.3) * (0.6 + 0.4 * Math.sin(t * 6))).toFixed(3));
          clicks.forEach((e) => { let o = 0; for (const tp of [T_P0, T_P2, T_TAKE]) o = Math.max(o, sm3(t, tp - 0.02, tp) * (1 - sm3(t, tp + 0.05, tp + 0.3))); e.setAttribute("opacity", o.toFixed(3)); const c = t < T_P2 - 0.3 ? slotW(0) : t < T_TAKE - 0.3 ? slotW(2) : slotW(3); e.setAttribute("transform", `translate(${r1(c[0])} ${r1(c[1])}) scale(2.6)`); });
          bub(bubs[0], "I BROUGHT THEM BACK.", qh.head[0] + 100, qh.head[1] - 90, t, T_SAY, 1.4);
          bub(bubs[1], "WAIT...", qh.head[0] + 40, qh.head[1] - 90, t, T_WAIT, 0.9);
          bub(bubs[2], "I'M DONE PUTTING IT BACK.", qs.head[0] - 120, qs.head[1] - 95, t, T_SAY2, 1.4);
          dark.setAttribute("opacity", (0.32 * sm3(t, T_WALK, T_GONE)).toFixed(3));
          glow.setAttribute("opacity", (0.55 - 0.3 * sm3(t, T_WALK, T_GONE)).toFixed(3));
          // CTA pill on the table
          const on = t > T_CTA, tapped = t > T_TAP;
          const cq = sm3(t, T_CTA, T_CTA + 0.35);
          cta.setAttribute("opacity", on ? 1 : 0);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          cta.setAttribute("transform", `translate(${CTAP[0]} ${r1(lerp(CTAP[1] - 60, CTAP[1], cq))}) scale(${((0.5 + 0.5 * backOut(cq)) * pb).toFixed(3)})`);
          cT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; cT.setAttribute("font-size", tapped ? 24 : 30);
          cR.setAttribute("fill", tapped ? RED : "#fff"); cT.setAttribute("fill", tapped ? "#fff" : RED);
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(CTAP[0] + Math.cos(a) * 150 * Math.sqrt(q))} ${r1(CTAP[1] - 20 + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.3 - 0.4 * q).toFixed(3)})`); });
          const L2 = "HE CAME BACK WITH HIS PIECES.";
          T2.textContent = L2.slice(0, Math.max(0, Math.floor((t - 0.15) * 34)));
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
