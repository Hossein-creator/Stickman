        //#include rig3
        // ---------- "love is a couch. part 2" (sequel of hit 123, run 32, rebuilt 2026-12-15b: 16 s + TWIST: he gets up off the floor and walks out, "UNTIL HE STOPPED.", she sits alone on the whole couch, 60 fps): same living room, one couch. BOTH MAKE ROOM: they sit close, he puts his arm around her, she leans in, heart. ONE TAKES IT ALL: from second 0 she drops her bag on his cushion, he moves over; she puts her feet up, he moves to the edge; she stretches out and pushes him off, he ends up on the floor. FOLLOW (≤1.5 s): a TV remote drops onto the top couch arm with a "+ FOLLOW" button, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, CX0 = 330, CX1 = 900, SEAT = G - 140;
        const hold = (s, a, b, r = 0.2) => sm3(s, a, a + r) * (1 - sm3(s, b - r, b));
        const reach = (s, k, p, h = "a") => { s[h + "w"] = k; s[h + "tx"] = p[0]; s[h + "ty"] = p[1]; return s; };

        function makePanel(y0, id, sofa) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#panelBg)" }, inner);
          // window + lamp + frame on the wall
          svgEl("rect", { x: 980, y: 210, width: 170, height: 210, rx: 6, fill: "#16203a", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: "M1065 210 L1065 420 M980 315 L1150 315", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("circle", { cx: 1110, cy: 250, r: 18, fill: "#e8e4d8", opacity: 0.7 }, inner);
          svgEl("rect", { x: 520, y: 220, width: 190, height: 130, rx: 4, fill: "#2a2a30", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: "M545 330 L590 270 L625 310 L650 285 L690 330 Z", fill: "#3c3c46" }, inner);
          svgEl("path", { d: `M180 ${G} L180 ${G - 330}`, stroke: "#000", "stroke-width": 8 }, inner);
          svgEl("path", { d: `M140 ${G - 330} L220 ${G - 330} L200 ${G - 400} L160 ${G - 400} Z`, fill: "#d9c08a", stroke: "#000", "stroke-width": 6 }, inner);
          const glow = svgEl("circle", { r: 280, fill: "url(#redGlow)", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#1c1a1e" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("ellipse", { cx: (CX0 + CX1) / 2, cy: G + 40, rx: 380, ry: 30, fill: "#2a2430" }, inner);
          // couch
          const cg = svgEl("g", {}, inner);
          const dk = shade(sofa, 0.7);
          svgEl("rect", { x: CX0 + 10, y: G - 300, width: CX1 - CX0 - 20, height: 170, rx: 30, fill: dk, stroke: "#000", "stroke-width": 6 }, cg);
          svgEl("rect", { x: CX0, y: SEAT, width: CX1 - CX0, height: 110, rx: 16, fill: sofa, stroke: "#000", "stroke-width": 6 }, cg);
          for (let j = 1; j < 3; j++) svgEl("path", { d: `M${CX0 + ((CX1 - CX0) * j) / 3} ${SEAT + 6} L${CX0 + ((CX1 - CX0) * j) / 3} ${SEAT + 40}`, stroke: "#000", "stroke-width": 5 }, cg);
          for (const x of [CX0 - 50, CX1 - 10]) svgEl("rect", { x, y: G - 220, width: 60, height: 190, rx: 22, fill: sofa, stroke: "#000", "stroke-width": 6 }, cg);
          for (const x of [CX0 + 20, CX1 - 40]) svgEl("rect", { x, y: G - 32, width: 20, height: 32, fill: "#000" }, cg);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, figs, fx, dark, cg };
        }
        const top = makePanel(412, "T", "#b8433a");
        const bot = makePanel(1010, "B", "#6a5c5c");

        // ---------- beats ----------
        const T_GLOW = 2.4, T_HEART = 2.8, T_H2 = 0.05, T_H3 = 0.8, T_TAG = 12.4, T_TAP = 13.2, T_GETUP = 6.6, T_GO = 7.4, T_OUT = 9.6, T_STOP = 7.0, T_ALONE = 9.8;
        const M1 = [0.35, 1.0], M2 = [2.6, 3.3], FEET = [1.9, 2.5], PUSH = [4.6, 5.3], FALL = [5.3, 5.8], T_BAG = 0.0;
        const sitP = (x, f) => base({ hx: x, hy: SEAT - 8, torso: -4, head: 2, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        // top
        function topHer(t) {
          const x = 540 + 18 * sm3(t, 1.0, 1.8);
          const s = sitP(x, 1);
          const ln = sm3(t, T_HEART - 0.6, T_HEART + 0.1); s.torso = lerp(s.torso, 9, ln); s.head = lerp(s.head, 26, ln);
          reach(s, 0.8, [x + 60, SEAT - 30]);
          const tp = hold(t, T_TAP - 0.45, T_TAP + 0.35, 0.25); if (tp > 0) reach(s, tp, [REM[0] + 20, REM[1] - 36], "b");
          s.head = lerp(s.head, -18, hold(t, T_TAG, T_TAP + 0.6, 0.3));
          return s;
        }
        function topHim(t) {
          const x = 740 - 18 * sm3(t, 1.0, 1.8);
          const s = sitP(x, -1);
          const arm = sm3(t, 1.4, 2.1);
          reach(s, 0.7, [x - 60, SEAT - 30]);
          if (arm > 0) reach(s, arm, [lerp(x - 60, 575, arm), lerp(SEAT - 30, SEAT - 150, arm)], "b");
          s.head = lerp(s.head, 14, sm3(t, T_HEART - 0.4, T_HEART + 0.2));
          return s;
        }
        // bottom
        const himX = (t) => 620 + 160 * sm3(t, M1[0], M1[1]) + 75 * sm3(t, M2[0], M2[1]) + 40 * sm3(t, PUSH[0], PUSH[1]);
        function botHim(t) {
          const x = himX(t);
          let s = sitP(x, -1);
          for (const m of [M1, M2]) { const k = hold(t, m[0], m[1] + 0.1, 0.2); s.hy -= 14 * Math.sin(Math.PI * clamp((t - m[0]) / (m[1] - m[0]), 0, 1)); reach(s, k, [x + 40, SEAT + 10], "b"); }
          s.head = lerp(s.head, 20, hold(t, 1.1, 2.0, 0.3)); s.head = lerp(s.head, 24, hold(t, 3.4, 4.4, 0.3));
          const edge = sm3(t, M2[0], M2[1]); s.torso += 8 * edge;
          const fk = sm3(t, FALL[0], FALL[1]);
          if (fk > 0) { const fs = base({ hx: 960, hy: G - 44, torso: -26, head: 30, ax: 820, ay: G, bx: 840, by: G - 6 }); reach(fs, 1, [1010, G - 6]); reach(fs, 1, [930, G - 6], "b"); s = mixPose(s, fs, fk); }
          s.head = lerp(s.head, 34, sm3(t, 6.0, 6.5) * (1 - sm3(t, T_GETUP, T_GETUP + 0.5)));
          // TWIST: he gets up and walks out
          if (t > T_GETUP) { const st = t < T_GO ? standOn(980, 1, G) : walk3(980, 1, walkD(t, T_GO, T_OUT, 300), G); st.head = 14; s = mixPose(s, st, sm3(t, T_GETUP, T_GETUP + 0.6)); }
          return s;
        }
        function botHer(t) {
          let s = sitP(470, 1);
          // bag drop at 0
          reach(s, 1 - sm3(t, 0.2, 0.5), [600, SEAT - 40]);
          const lie = sm3(t, FEET[0], FEET[1]);
          if (lie > 0) {
            const ext = 120 * sm3(t, M2[0] - 0.4, M2[0]) + 130 * sm3(t, PUSH[0], PUSH[1]);
            const lp = base({ hx: 460, hy: SEAT - 14, torso: -62, head: 40, ax: 640 + ext, ay: SEAT - 20, bx: 620 + ext, by: SEAT - 6 });
            reach(lp, 1, [400, SEAT - 150]); reach(lp, 1, [430, SEAT - 160], "b");
            s = mixPose(s, lp, lie * (1 - sm3(t, T_ALONE - 0.6, T_ALONE)));
          }
          // alone: sits up, looks at the empty spot
          const al = sm3(t, T_ALONE - 0.6, T_ALONE); if (al > 0) { s.head = lerp(s.head, -14, al); reach(s, al, [700, SEAT - 10], "b"); }
          s.head = lerp(s.head, 22, sm3(t, T_ALONE + 1.0, T_ALONE + 1.8));
          return s;
        }
        const mkFig = (P2, col, id) => makeFig3(P2.figs, col, id);
        const TF = { her: mkFig(top, "#ffffff", "herT"), him: mkFig(top, "#ffffff", "himT") };
        const BF = { her: mkFig(bot, "#9a9a9a", "herB"), him: mkFig(bot, "#a4a4a4", "himB") };
        TF.bun = svgEl("circle", { r: 15, fill: "#fff", stroke: shade("#ffffff", 0.35), "stroke-width": 5 }, TF.her.g);
        BF.bun = svgEl("circle", { r: 15, fill: "#9a9a9a", stroke: shade("#9a9a9a", 0.35), "stroke-width": 5 }, BF.her.g);
        // bag
        const bag = svgEl("g", {}, bot.fx);
        svgEl("path", { d: "M-20 -50 Q0 -80 20 -50", fill: "none", stroke: "#000", "stroke-width": 7 }, bag);
        svgEl("rect", { x: -44, y: -52, width: 88, height: 60, rx: 10, fill: "#c06a8a", stroke: "#000", "stroke-width": 6 }, bag);
        // remote + pill (CTA)
        const REM = [520, G - 306];
        const rem = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("rect", { x: -60, y: -14, width: 120, height: 28, rx: 10, fill: "#22242c", stroke: "#000", "stroke-width": 5 }, rem);
        svgEl("circle", { cx: -40, cy: 0, r: 6, fill: "#ff3b30" }, rem);
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        const tR = svgEl("rect", { x: -78, y: -24, width: 156, height: 48, rx: 24, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4 }, tag);
        const tT = svgEl("text", { x: 0, y: 8, "font-family": "InterX, sans-serif", "font-weight": 900, "font-size": 22, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH MAKE ROOM"; botL.textContent = "ONE TAKES IT ALL";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "ONE COUCH. TWO SPOTS."], [T_GLOW, "THEY SHARE IT", "#ff6a60"]];
        const BOTSEQ = [[0, "SHE PUTS HER BAG ON HIS SPOT", "#ff3b30"], [0.6, "HE MOVES OVER"], [FEET[0], "SHE PUTS HER FEET UP", "#ff3b30"], [M2[0], "HE MOVES OVER AGAIN"], [PUSH[0], "SHE STRETCHES OUT", "#ff3b30"], [6.2, "NO ROOM LEFT FOR HIM", "#ff3b30"], [T_STOP, "HE GETS UP"], [T_GO + 0.4, "AND LEAVES"], [T_ALONE, "SHE HAS THE WHOLE COUCH NOW", "#ff3b30"], [T_ALONE + 1.8, "AND NOBODY TO SHARE IT", "#ff3b30"]];
        E("head").style.top = "200px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          drawFig(TF.him, livePose(topHim, t, 1.3), -1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), 1);
          TF.bun.setAttribute("cx", r1(hp.head[0] - 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          top.glow.setAttribute("cx", 630); top.glow.setAttribute("cy", SEAT - 120);
          top.glow.setAttribute("opacity", (0.7 * sm3(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          const hq = sm3(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm3(t, T_TAG - 0.3, T_TAG))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(640 ${r1(SEAT - 330 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.6).toFixed(3)})`);
          // remote drop + pill
          const rq = clamp((t - T_TAG) / 0.4, 0, 1);
          rem.setAttribute("opacity", t > T_TAG ? 1 : 0);
          rem.setAttribute("transform", `translate(${REM[0]} ${r1(REM[1] - 300 * (1 - rq * rq) + (rq >= 1 ? -6 * Math.exp(-(t - T_TAG - 0.4) * 8) * Math.sin((t - T_TAG) * 30) : 0))}) rotate(${r1(-20 * (1 - rq))})`);
          const tapped = t > T_TAP, pq = sm3(t, T_TAG + 0.35, T_TAG + 0.6);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("opacity", pq.toFixed(3));
          tag.setAttribute("transform", `translate(${REM[0]} ${r1(REM[1] - 70)}) scale(${(backOut(pq) * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 18 : 22);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(REM[0] + Math.cos(a) * (100 + 80 * Math.sqrt(q)))} ${r1(REM[1] - 70 + Math.sin(a) * (50 + 50 * Math.sqrt(q)) - 30 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          const bq = clamp(t / 0.3, 0, 1);
          bag.setAttribute("transform", `translate(${r1(lerp(610, 640, bq))} ${r1(lerp(SEAT - 90, SEAT, bq * bq) + (bq >= 1 ? -4 * Math.exp(-(t - 0.3) * 9) : 0))})`);
          drawFig(BF.him, livePose(botHim, t, 2.0), t > FALL[0] + 0.2 ? 1 : -1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), 1);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          bot.dark.setAttribute("opacity", (0.35 * sm3(t, FALL[1], FALL[1] + 1.6)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE KEPT MAKING ROOM.", L3 = "SHE KEPT TAKING MORE.";
          E("head").innerHTML = `<div>LOVE IS A COUCH. PART 2</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div><div style="color:#ffcf7a">${"UNTIL HE STOPPED.".slice(0, Math.max(0, Math.floor((t - T_STOP) * 30)))}&nbsp;</div>`;
          const TT = "#53 TOMORROW";
          tom.textContent = TT.slice(0, Math.max(0, Math.floor((t - T_TAP - 0.4) * 28)));
          fade.style.opacity = win(t, DUR - 0.3, DUR - 0.02).toFixed(3);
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
