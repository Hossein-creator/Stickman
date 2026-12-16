        //#include rig3
        // ---------- "he froze her card" (viral remake, run 32, rebuilt 2026-12-15b: 16 s, extra twist "THE DOOR IS THAT WAY." + he walks out, Ngozi Drama 2.1M "My Billionaire Husband Froze My Card, He Didn't Know Everything Was Mine" https://youtube.com/watch?v=Cn_J_SHyEnI, imbalance shape, 13 s, 60 fps): kitchen island at night. Frame 1: he slams her card on the counter and it freezes into an ice block, "I FROZE YOUR CARD." / "MY HOUSE. MY MONEY.". She smiles, opens a folder: "HOUSE - OWNER: HER ✓", "COMPANY - CEO: HER ✓". "WAIT... WHAT?". She takes his card and freezes it: "NOW YOURS IS FROZEN." He slumps. FOLLOW: her ice block melts and the card underneath reads "+ FOLLOW", she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const defs = SVG.querySelector("defs");
        const K = 0.85, PXs = 16, PYs = 640, LW = 1233, LH = 717, FY = 600;
        const HIM = "#5aa9ff", HER = "#ff7eb6", ICE = "#bfe8ff";
        const lampG = svgEl("radialGradient", { id: "lampG2", cx: 0.5, cy: 0.5, r: 0.5 }, defs);
        svgEl("stop", { offset: 0, "stop-color": "#ffd9a0", "stop-opacity": 0.5 }, lampG); svgEl("stop", { offset: 1, "stop-color": "#ffd9a0", "stop-opacity": 0 }, lampG);
        const cp = svgEl("clipPath", { id: "pcM" }, defs);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, rx: 26 }, cp);
        const outer = svgEl("g", { transform: `translate(${PXs} ${PYs}) scale(${K})` }, SVG);
        const g = svgEl("g", { "clip-path": "url(#pcM)" }, outer);
        svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#121420" }, g);
        // window with city lights, cabinets, pendant lamp
        svgEl("rect", { x: 70, y: 110, width: 260, height: 220, fill: "#0b1020", stroke: "#000", "stroke-width": 6 }, g);
        for (let i = 0; i < 10; i++) svgEl("rect", { x: 90 + 24 * i, y: 200 + 40 * ((i * 7) % 3), width: 9, height: 14, fill: "#ffd27a", opacity: 0.5 }, g);
        svgEl("path", { d: "M200 110 L200 330", stroke: "#000", "stroke-width": 5 }, g);
        for (let i = 0; i < 4; i++) svgEl("rect", { x: 760 + i * 110, y: 90, width: 100, height: 150, rx: 6, fill: "#1c2030", stroke: "#000", "stroke-width": 5 }, g);
        svgEl("path", { d: "M616 0 L616 120", stroke: "#000", "stroke-width": 5 }, g);
        svgEl("path", { d: "M570 160 L662 160 L640 120 L592 120 Z", fill: "#f6dca0", stroke: "#000", "stroke-width": 6 }, g);
        const glow = svgEl("circle", { cx: 616, cy: 330, r: 420, fill: "url(#lampG2)", opacity: 0.6 }, g);
        svgEl("rect", { x: 0, y: FY, width: LW, height: LH - FY, fill: "#1b1a22" }, g);
        svgEl("path", { d: `M0 ${FY} L${LW} ${FY}`, stroke: "#000", "stroke-width": 6 }, g);
        const figs = svgEl("g", {}, g);
        // island counter in front of their legs
        const TY = FY - 190, TA = 420, TB = 820;
        svgEl("rect", { x: TA + 20, y: TY + 20, width: TB - TA - 40, height: FY - TY - 20, fill: "#2a2e3e", stroke: "#000", "stroke-width": 6 }, g);
        svgEl("rect", { x: TA, y: TY, width: TB - TA, height: 24, rx: 6, fill: "#e8e4dc", stroke: "#000", "stroke-width": 6 }, g);
        const dark = svgEl("rect", { x: 0, y: 0, width: LW, height: LH, fill: "#000", opacity: 0 }, g);
        const fx = svgEl("g", {}, g);
        svgEl("rect", { x: 3, y: 3, width: LW - 6, height: LH - 6, rx: 24, fill: "none", stroke: "#22263a", "stroke-width": 6 }, outer);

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
        const XH = 420, XS = 840;

        // ---------- beats ----------
        const T_SLAM = 0.25, T_SAY1 = 0.3, T_SAY2 = 1.75, T_FOLD = 3.1, T_P1 = 3.5, T_P2 = 4.7, T_WHAT = 5.9, T_HIS = 7.1, T_FRZ2 = 7.7, T_SAY3 = 7.9, T_SLUMP = 9.0, T_DOOR = 9.6, T_LEAVE = 10.6, T_GONE = 12.4, T_CTA = 12.6, T_TAP = 13.4;
        const CARD1 = [540, TY - 22], CARD2 = [760, TY - 22], CTAP = [640, TY - 190];
        function him(t) {
          let s = standOn(XH, 1, FY);
          // slam the card down
          const sl = hold3(t, -0.4, T_SLAM + 0.5, 0.2);
          reach(s, sl, [CARD1[0] - 10, lerp(TY - 140, TY - 30, sm3(t, 0, T_SLAM))]);
          s.torso += 10 * sl;
          // arms wide "my house"
          const wd = hold3(t, T_SAY2, T_FOLD + 0.2, 0.3);
          if (wd > 0) { reach(s, wd, [XH + 130, FY - 340]); reach(s, wd, [XH - 110, FY - 330], "b"); s.head = lerp(s.head, -14, wd); }
          // reading the papers, leaning in
          const rd = hold3(t, T_P1, T_WHAT + 1.2, 0.3); s.torso += 12 * rd; s.head = lerp(s.head, 14, rd);
          // "wait what": hands to head
          const ww = hold3(t, T_WHAT, T_HIS, 0.25);
          if (ww > 0) { reach(s, ww, [XH + 30, FY - 400]); reach(s, ww, [XH - 20, FY - 400], "b"); s.torso -= 10 * ww; }
          // his card in his hand, she takes it
          const hc = hold3(t, T_HIS - 0.3, T_HIS + 0.4, 0.2); if (hc > 0) reach(s, hc, [CARD2[0] - 120, TY - 60]);
          const sk = sm3(t, T_SLUMP, T_SLUMP + 0.8) * (1 - 0.5 * sm3(t, T_LEAVE - 0.3, T_LEAVE)); s.head = lerp(s.head, 34, sk); s.torso += 16 * sk; s.hy += 10 * sk;
          // TWIST 2: she shows him the door, he walks out
          if (t > T_LEAVE - 0.3) { const w = walk3(XH, -1, walkD(t, T_LEAVE, T_GONE + 0.6, 320), FY); w.head = 26; w.torso += 8; s = mixPose(s, w, sm3(t, T_LEAVE - 0.3, T_LEAVE + 0.2)); }
          return s;
        }
        function her(t) {
          let s = standOn(XS, -1, FY);
          // arms crossed while he talks
          const cr = hold3(t, -0.3, T_FOLD, 0.3);
          reach(s, cr, [XS - 28, FY - 250]); reach(s, cr, [XS - 10, FY - 240], "b");
          s.head = lerp(s.head, 8, cr);
          // folder + papers
          const p1 = hold3(t, T_FOLD, T_WHAT + 0.4, 0.3); if (p1 > 0) reach(s, p1, [lerp(XS - 120, PAP1[0] + 120, sm3(t, T_P1, T_P1 + 0.5)), lerp(TY - 30, PAP1[1] + 30, sm3(t, T_P1, T_P1 + 0.5))]);
          const p2 = hold3(t, T_P2 - 0.3, T_WHAT + 0.4, 0.3); if (p2 > 0) reach(s, p2, [PAP2[0] + 110, PAP2[1] + 40], "b");
          // takes his card, freezes it
          const tk = hold3(t, T_HIS, T_FRZ2 + 0.3, 0.25); if (tk > 0) reach(s, tk, [lerp(CARD2[0] - 110, CARD2[0] + 10, sm3(t, T_HIS + 0.2, T_FRZ2 - 0.1)), lerp(TY - 60, TY - 30, sm3(t, T_HIS + 0.2, T_FRZ2 - 0.1))]);
          s.head = lerp(s.head, -10, hold3(t, T_SAY3, T_SLUMP + 0.5, 0.3));
          // points at the door
          const pt = hold3(t, T_DOOR, T_LEAVE + 1.4, 0.3); if (pt > 0) { reach(s, pt, [XS - 330, FY - 360]); s.head = lerp(s.head, -6, pt); }
          // CTA tap
          const tp = hold3(t, T_TAP - 0.35, T_TAP + 0.45, 0.25); if (tp > 0) reach(s, tp, [CTAP[0] + 40, CTAP[1] + 10]);
          return s;
        }
        // ---------- props ----------
        function mkCard(col, label) {
          const c = svgEl("g", {}, fx);
          const r = svgEl("rect", { x: -60, y: -18, width: 120, height: 36, rx: 6, fill: col, stroke: "#000", "stroke-width": 4 }, c);
          svgEl("rect", { x: -44, y: -8, width: 22, height: 14, rx: 3, fill: "#ffd76a", stroke: "#000", "stroke-width": 2 }, c);
          const tx = svgEl("text", { x: 22, y: 7, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 18, fill: "#fff", "text-anchor": "middle" }, c);
          tx.textContent = label;
          const ice = svgEl("rect", { x: -82, y: -48, width: 164, height: 70, rx: 12, fill: ICE, opacity: 0, stroke: "#e8f7ff", "stroke-width": 4 }, c);
          const shine = svgEl("path", { d: "M-66 -36 L-40 -36 M-66 -26 L-54 -26", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, c);
          return { c, r, tx, ice, shine };
        }
        const cHer = mkCard("#8a4bd6", "HER"), cHim = mkCard("#2a5fae", "HIS");
        const frost = Array.from({ length: 12 }, () => svgEl("path", { d: "M0 -8 L0 8 M-8 0 L8 0 M-6 -6 L6 6 M-6 6 L6 -6", stroke: "#e8f7ff", "stroke-width": 3, opacity: 0 }, fx));
        const frost2 = Array.from({ length: 12 }, () => svgEl("path", { d: "M0 -8 L0 8 M-8 0 L8 0 M-6 -6 L6 6 M-6 6 L6 -6", stroke: "#e8f7ff", "stroke-width": 3, opacity: 0 }, fx));
        const folder = svgEl("rect", { x: -70, y: -12, width: 140, height: 24, rx: 4, fill: "#d9b56a", stroke: "#000", "stroke-width": 4, opacity: 0 }, fx);
        function mkPaper(l1, l2) {
          const p = svgEl("g", { opacity: 0 }, fx);
          svgEl("rect", { x: -150, y: -80, width: 300, height: 160, rx: 8, fill: "#f7f4ec", stroke: "#000", "stroke-width": 5 }, p);
          const a = svgEl("text", { x: 0, y: -24, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 38, fill: "#0b0f1a", "text-anchor": "middle" }, p); a.textContent = l1;
          const b = svgEl("text", { x: 0, y: 34, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 32, fill: "#d6336c", "text-anchor": "middle" }, p); b.textContent = l2;
          svgEl("path", { d: "M-110 56 L110 56", stroke: "#bbb", "stroke-width": 3 }, p);
          return p;
        }
        const PAP1 = [470, 210], PAP2 = [790, 230];
        const pap1 = mkPaper("HOUSE", "OWNER: HER ✓"), pap2 = mkPaper("COMPANY", "CEO: HER ✓");
        const sweat = Array.from({ length: 3 }, () => svgEl("path", { d: "M0 -10 C6 0 6 8 0 8 C-6 8 -6 0 0 -10 Z", fill: "#9fd8ff", stroke: "#0b0f1a", "stroke-width": 2, opacity: 0 }, fx));
        const tea = svgEl("g", { opacity: 0 }, fx);
        const bubs = Array.from({ length: 5 }, () => mkBub(fx));

        // ---------- screen texts ----------
        const div = (css, cls = "bold") => { const d = document.createElement("div"); d.className = cls; d.style.cssText = css; E("stage").appendChild(d); return d; };
        const T1 = div("left:0;width:1080px;top:300px;text-align:center;font-size:74px;color:#fff;letter-spacing:-0.01em"); T1.textContent = "HE FROZE HER CARD.";
        const T2 = div("left:0;width:1080px;top:392px;text-align:center;font-size:74px;color:#ff7eb6;letter-spacing:-0.01em;text-shadow:0 0 26px rgba(255,126,182,0.5);opacity:0"); T2.textContent = "IT WAS ALL HERS.";
        const ASK = div("left:0;width:1080px;top:1300px;text-align:center;font-size:36px;color:#9fd8ff;opacity:0"); ASK.textContent = "TOO HARSH OR DID HE DESERVE IT?";
        const fade = div("left:0;top:0;width:1080px;height:1920px;background:#000;opacity:0", ""); fade.style.position = "absolute";

        function freezeFx(arr, c, t, t0) { arr.forEach((f, j) => { const q = clamp((t - t0) / 0.7, 0, 1), a = (j / 12) * Math.PI * 2; f.setAttribute("opacity", q > 0 && q < 1 ? (1 - q).toFixed(3) : 0); f.setAttribute("transform", `translate(${r1(c[0] + Math.cos(a) * 130 * q)} ${r1(c[1] + Math.sin(a) * 80 * q)}) rotate(${r1(90 * q)})`); }); }
        function setCard(cd, pos, frz, label) {
          cd.c.setAttribute("transform", `translate(${r1(pos[0])} ${r1(pos[1])})`);
          cd.ice.setAttribute("opacity", (0.75 * frz).toFixed(3)); cd.shine.setAttribute("opacity", frz.toFixed(3));
          if (label) cd.tx.textContent = label;
        }

        function render(t) {
          const hp = livePose(him, t, 0.4), sp = livePose(her, t, 1.4);
          const qh = drawFig(pH, hp, t > T_LEAVE ? -1 : 1);
          const qs = drawFig(pS, sp, -1);
          bun.setAttribute("cx", r1(qs.head[0] + 24)); bun.setAttribute("cy", r1(qs.head[1] - 18));
          // her card: slammed on frame 1, freezes
          const fall = sm3(t, 0, T_SLAM);
          setCard(cHer, [CARD1[0], lerp(TY - 130, CARD1[1], fall)], sm3(t, T_SLAM, T_SLAM + 0.25) * (1 - sm3(t, T_CTA, T_CTA + 0.6)));
          freezeFx(frost, CARD1, t, T_SLAM);
          // CTA: melted card becomes + FOLLOW
          const tapped = t > T_TAP, cta = t > T_CTA + 0.3;
          cHer.tx.textContent = cta ? (tapped ? "FOLLOWING ✓" : "+ FOLLOW") : "HER";
          cHer.tx.setAttribute("x", cta ? 0 : 22); cHer.tx.setAttribute("font-size", cta ? (tapped ? 17 : 22) : 18);
          cHer.r.setAttribute("fill", cta ? (tapped ? "#ff3b30" : "#fff") : "#8a4bd6"); cHer.tx.setAttribute("fill", cta && !tapped ? "#ff3b30" : "#fff");
          cHer.r.setAttribute("stroke", cta ? "#ff3b30" : "#000");
          cHer.c.children[1].setAttribute("opacity", cta ? 0 : 1);
          const sc = cta ? (1.6 + (tapped ? 0.2 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.3, 0, 1)) : 0)) * (0.6 + 0.4 * backOut((t - T_CTA - 0.3) / 0.35)) : 1;
          const cq = sm3(t, T_CTA + 0.3, T_CTA + 0.7);
          cHer.c.setAttribute("transform", `translate(${r1(lerp(CARD1[0], CTAP[0], cq))} ${r1(lerp(lerp(TY - 130, CARD1[1], fall), CTAP[1], cq))}) scale(${sc.toFixed(3)})`);
          // his card: in his hand, she takes it, freezes it
          const hv = t > T_HIS - 0.3;
          cHim.c.setAttribute("opacity", hv ? 1 : 0);
          const hpos = t < T_HIS + 0.3 ? [qh.hands[0][0] + 20, qh.hands[0][1]] : t < T_FRZ2 ? [qs.hands[0][0] - 10, qs.hands[0][1]] : CARD2;
          setCard(cHim, hpos, sm3(t, T_FRZ2, T_FRZ2 + 0.25));
          freezeFx(frost2, CARD2, t, T_FRZ2);
          // folder + papers
          folder.setAttribute("opacity", hold3(t, T_FOLD, T_WHAT + 1, 0.2).toFixed(3)); folder.setAttribute("transform", `translate(${700} ${TY - 14})`);
          const a1 = hold3(t, T_P1, T_WHAT, 0.3), a2 = hold3(t, T_P2, T_WHAT, 0.3);
          pap1.setAttribute("opacity", a1.toFixed(3)); pap1.setAttribute("transform", `translate(${r1(lerp(700, PAP1[0], sm3(t, T_P1, T_P1 + 0.45)))} ${r1(lerp(TY - 30, PAP1[1], sm3(t, T_P1, T_P1 + 0.45)))}) rotate(${r1(-4 * sm3(t, T_P1, T_P1 + 0.45))}) scale(${(0.4 + 0.6 * sm3(t, T_P1, T_P1 + 0.45)).toFixed(3)})`);
          pap2.setAttribute("opacity", a2.toFixed(3)); pap2.setAttribute("transform", `translate(${r1(lerp(700, PAP2[0], sm3(t, T_P2, T_P2 + 0.45)))} ${r1(lerp(TY - 30, PAP2[1], sm3(t, T_P2, T_P2 + 0.45)))}) rotate(${r1(4 * sm3(t, T_P2, T_P2 + 0.45))}) scale(${(0.4 + 0.6 * sm3(t, T_P2, T_P2 + 0.45)).toFixed(3)})`);
          sweat.forEach((d, j) => { const q = ((t - T_WHAT) * 1.3 + j / 3) % 1; const on = hold3(t, T_WHAT, T_LEAVE, 0.2); d.setAttribute("opacity", (on * (1 - q)).toFixed(3)); d.setAttribute("transform", `translate(${r1(qh.head[0] + 40 + 10 * j)} ${r1(qh.head[1] - 20 + 50 * q)})`); });
          bub(bubs[0], "I FROZE YOUR CARD.", qh.head[0] + 120, qh.head[1] - 90, t, T_SAY1, 1.35);
          bub(bubs[1], "MY HOUSE. MY MONEY.", qh.head[0] + 140, qh.head[1] - 90, t, T_SAY2, 1.3);
          bub(bubs[2], "WAIT... WHAT?", qh.head[0] + 60, qh.head[1] - 90, t, T_WHAT, 1.2);
          bub(bubs[3], "NOW YOURS IS FROZEN.", qs.head[0] - 160, qs.head[1] - 90, t, T_SAY3, 1.5);
          bub(bubs[4], "THE DOOR IS THAT WAY.", qs.head[0] - 200, qs.head[1] - 90, t, T_DOOR, 1.6);
          dark.setAttribute("opacity", (0.3 * sm3(t, T_SLUMP, T_SLUMP + 1.2)).toFixed(3));
          T2.style.opacity = sm3(t, T_P1, T_P1 + 0.4).toFixed(3);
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
