        // ---------- "love is a tower. #47" (new imbalance rules 2026-12-10, 13 s): kitchen table, a block tower. BOTH BUILD IT: one block layer each, higher every time, it glows, heart. ONE KEEPS PULLING: from second 0 she pulls a block out of the tower and keeps it; he adds a layer on top, she pulls another… until it falls; he stares at the rubble, she still has her blocks. FOLLOW (≤1.5 s): a "+ FOLLOW" block drops next to the finished tower, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 250, XS = JX + 250;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const TADD = [[0.9, "him"], [1.9, "her"], [2.9, "him"], [3.9, "her"]], T_GLOW = 4.4, T_HEART = 4.8;
        const BADD = [1.1, 2.6, 4.0], PULLS = [[0.3, 1, 2], [1.8, 2, 0], [3.2, 3, 2], [4.6, 1, 1]], T_FALL = 5.2, T_SAD = 5.6;
        const T_H2 = 0.05, T_H3 = 0.8;
        const T_TAG = 9.0, T_CLICK = 9.5, T_TAP = 10.2;
        const BH = 27, BW = 40;
        const slot = (L, k) => [JX + (k - 1) * 42, TBY - BH * (L + 0.5)];

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("rect", { x: 900, y: 200, width: 200, height: 160, fill: warm ? "#1e2a48" : "#141a28", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("path", { d: "M1000 200 L1000 360 M900 280 L1100 280", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${JX} ${PY0} L${JX} 180`, stroke: "#1a1a1a", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${JX - 46} 220 L${JX + 46} 220 L${JX + 24} 180 L${JX - 24} 180 Z`, fill: warm ? "#f6dca0" : "#4a4640", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const glow = svgEl("circle", { cx: JX, cy: 380, r: 420, fill: "url(#lampG)", opacity: warm ? 0.6 : 0.12 }, inner);
          for (const [x, f] of [[XH, 1], [XS, -1]]) {
            svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, inner);
            svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner);
            svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, inner);
          }
          svgEl("rect", { x: JX - 210, y: TBY, width: 420, height: 18, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
          for (const lx of [JX - 180, JX + 180]) svgEl("rect", { x: lx - 8, y: TBY + 18, width: 16, height: G - TBY - 18, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, inner);
          const fglow = svgEl("circle", { cx: JX, cy: TBY - 100, r: 220, fill: "url(#lampG)", opacity: 0 }, inner);
          const beams = svgEl("g", {}, inner);
          const blk = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          const mk = () => { const b = svgEl("rect", { x: -BW / 2, y: -BH / 2, width: BW, height: BH, rx: 3, fill: warm ? "#e8b878" : "#8a7258", stroke: "#000", "stroke-width": 4 }, blk); return b; };
          return { g, y0, glow, fglow, beams, figs, fx, dark, mk };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);
        const place = (e, x, y, r = 0, o = 1) => { e.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) rotate(${r1(r)})`); e.setAttribute("opacity", o); };
        // top: 4 base layers + 4 added layers (3 blocks each)
        const TB = []; for (let L = 0; L < 8; L++) for (let k = 0; k < 3; k++) TB.push({ L, k, e: top.mk() });
        // bottom: 6 base layers + 3 added
        const BB = []; for (let L = 0; L < 9; L++) for (let k = 0; k < 3; k++) BB.push({ L, k, e: bot.mk() });
        const carryFrom = (who) => (who === "him" ? [XH + 90, TBY - 40] : [XS - 90, TBY - 40]);
        const addQ = (t, ta) => sm(t, ta - 0.7, ta);
        const addPos = (t, ta, L, k, who) => { const q = addQ(t, ta), s = carryFrom(who), d = slot(L, k); return [lerp(s[0] + (k - 1) * 42, d[0], q), lerp(s[1], d[1], q) - 50 * Math.sin(Math.PI * q), q]; };
        const PILE = (n) => [XS - 120, TBY - BH * (n + 0.5)];
        const pullPos = (t, p, n) => { const [tp, L, k] = p; const a = sm(t, tp, tp + 0.35), b = sm(t, tp + 0.35, tp + 0.8); const s = slot(L, k); const m = [s[0] + 70, s[1] - 6]; const e = PILE(n); return a < 1 ? [lerp(s[0], m[0], a), s[1] - 3 * a] : [lerp(m[0], e[0], b), lerp(m[1], e[1], b) - 30 * Math.sin(Math.PI * b)]; };
        const fallTo = (n) => { const fl = n % 3 === 0; return [JX - 190 + ((n * 61) % 380), fl ? G - 11 : TBY - 11, ((n * 47) % 180) - 90]; };

        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const TAGP = [JX + 110, TBY - 4];
        function topFig(t, who) {
          const x = who === "him" ? XH : XS, f = who === "him" ? 1 : -1;
          const st = sitPose(x, f);
          TADD.forEach(([ta, w], i) => { if (w !== who) return; const k = hold(t, ta - 1.0, ta + 0.2, 0.3); const [px, py] = addPos(t, ta, 4 + i, 1, w); reachTo(st, k, [px - 20 * f, py]); st.torso += 10 * k; });
          st.head = lerp(st.head, -14, win(t, T_GLOW, T_GLOW + 0.5));
          const lk = win(t, T_HEART - 0.4, T_HEART) * (who === "her" ? 1 - win(t, T_TAP - 0.7, T_TAP - 0.45) : 1); reachTo(st, lk, [JX - 70 * f * -1 * -1 + (who === "him" ? -70 : 70), TBY - 22], "b");
          if (who === "her") { st.head = lerp(st.head, 4, win(t, T_TAG, T_TAG + 0.3)); const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); reachTo(st, tp, [TAGP[0] + 24, TAGP[1] + 2 + 4 * win(t, T_TAP - 0.08, T_TAP)]); st.torso += 16 * tp; }
          return st;
        }
        function botHim(t) {
          const st = sitPose(XH, 1);
          BADD.forEach((ta, i) => { const k = hold(t, ta - 1.0, ta + 0.2, 0.3); const [px, py] = addPos(t, ta, 6 + i, 1, "him"); reachTo(st, k, [px - 20, py]); st.torso += 10 * k; });
          st.head = lerp(st.head, -6, hold(t, 0, T_FALL, 0.3));
          st.head = lerp(st.head, 28, win(t, T_SAD, T_SAD + 0.8));
          st.torso += 10 * win(t, T_SAD, T_SAD + 0.8);
          return st;
        }
        function botHer(t) {
          const st = sitPose(XS, -1);
          PULLS.forEach((p, n) => { const k = hold(t, p[0] - 0.4, p[0] + 0.8, 0.25); const [px, py] = pullPos(t, p, n); reachTo(st, k, [px + 16, py]); st.torso += 12 * k; });
          st.head = lerp(st.head, 0, win(t, T_FALL + 0.6, T_FALL + 1.2));
          const ck = win(t, 6.3, 6.8); reachTo(st, ck, [PILE(2)[0] + 10, PILE(2)[1]], "b");
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const clicks = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: `M${r1(10 * Math.cos(i * 1.05))} ${r1(10 * Math.sin(i * 1.05))} L${r1(20 * Math.cos(i * 1.05))} ${r1(20 * Math.sin(i * 1.05))}`, stroke: "#fff3b0", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, top.fx));
        const dust = Array.from({ length: 8 }, () => svgEl("circle", { r: 14, fill: "#6a5a48", opacity: 0 }, bot.fx));
        const tag = svgEl("g", { opacity: 0 }, top.fx);
        svgEl("rect", { x: -56, y: -18, width: 112, height: 36, rx: 4, fill: "#e8b878", stroke: "#000", "stroke-width": 3.5 }, tag);
        const tR = svgEl("rect", { x: -46, y: -12, width: 92, height: 24, rx: 12, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, tag);
        const tT = svgEl("text", { x: 0, y: 5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 13, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH BUILD IT"; botL.textContent = "ONE KEEPS PULLING";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "ONE BLOCK EACH"], [2.4, "HIGHER EVERY TIME"], [T_GLOW, "IT STANDS", "#ff6a60"]];
        const BOTSEQ = [[0, "SHE PULLS ONE OUT", "#ff3b30"], [1.0, "HE ADDS ONE"], [1.8, "SHE PULLS ANOTHER", "#ff3b30"], [2.5, "HE ADDS ONE MORE"], [3.2, "AND ANOTHER", "#ff3b30"], [T_FALL, "IT FALLS", "#ff3b30"], [6.4, "SHE KEEPS THE BLOCKS", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          TB.forEach(({ L, k, e }) => {
            if (L < 4) { const s = slot(L, k); place(e, s[0], s[1]); return; }
            const [ta, w] = TADD[L - 4]; if (t < ta - 1.0) { place(e, 0, 0, 0, 0); return; }
            const [x, y] = addPos(t, ta, L, k, w); place(e, x, y);
          });
          const topH = TBY - BH * 8;
          clicks.forEach((e) => { let o = 0; for (const [tp] of TADD) o = Math.max(o, win(t, tp - 0.02, tp) * (1 - win(t, tp + 0.05, tp + 0.3))); o = Math.max(o, win(t, T_CLICK - 0.02, T_CLICK) * (1 - win(t, T_CLICK + 0.05, T_CLICK + 0.3))); e.setAttribute("opacity", o.toFixed(3)); e.setAttribute("transform", `translate(${t > T_TAG ? TAGP[0] : JX} ${t > T_TAG ? TAGP[1] : topH}) scale(2.4)`); });
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", hq.toFixed(3));
          bigHeart.setAttribute("transform", `translate(${JX} ${r1(topH - 50 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          const tapped = t > T_TAP;
          const dq = sm(t, T_TAG, T_CLICK);
          const ty = lerp(TBY - 220, TAGP[1] - 14, dq * dq);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1 + 0.1 * Math.sin(Math.PI * clamp((t - T_CLICK) / 0.2, 0, 1));
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tag.setAttribute("transform", `translate(${TAGP[0]} ${r1(ty)}) rotate(${r1(14 * (1 - dq))}) scale(${(1.25 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 10.5 : 13);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * 140 * Math.sqrt(q))} ${r1(TAGP[1] - 30 + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const fq = clamp((t - T_FALL) / 0.7, 0, 1);
          let n = 0;
          BB.forEach(({ L, k, e }, idx) => {
            const pi = PULLS.findIndex((p) => p[1] === L && p[2] === k);
            if (pi >= 0) { if (t < PULLS[pi][0]) { const s = slot(L, k); place(e, s[0], s[1]); } else { const [x, y] = pullPos(t, PULLS[pi], pi); place(e, x, y); } return; }
            let x, y, show = 1;
            if (L < 6) [x, y] = slot(L, k);
            else { const ta = BADD[L - 6]; if (t < ta - 1.0) { place(e, 0, 0, 0, 0); return; } [x, y] = addPos(t, ta, L, k, "him"); }
            if (L >= 1 && fq > 0) { const [fx2, fy2, fr] = fallTo(idx); const w = clamp(fq * 1.3 - (L - 1) * 0.04, 0, 1); x = lerp(x, fx2, w); y = lerp(y, fy2, w * w); place(e, x, y, fr * w); return; }
            place(e, x, y);
          });
          dust.forEach((d, i) => { const q = clamp((t - T_FALL - 0.4) / 1.2, 0, 1); d.setAttribute("opacity", q > 0 && q < 1 ? (0.35 * (1 - q)).toFixed(3) : 0); d.setAttribute("cx", r1(JX - 180 + i * 52)); d.setAttribute("cy", r1(TBY - 10 - 40 * q)); d.setAttribute("r", r1(10 + 26 * q)); });
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_SAD + 1.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE KEPT ADDING.", L3 = "SHE KEPT PULLING.";
          E("head").innerHTML = `<div>LOVE IS A TOWER. #47</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "#48 TOMORROW";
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
