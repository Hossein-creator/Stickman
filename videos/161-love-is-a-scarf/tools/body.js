        // ---------- "love is a scarf. #49" (new imbalance rules 2026-12-10, 13 s): two chairs, no table. BOTH KNIT: each knits from one end, the two halves meet in the middle, glow, heart. ONE UNRAVELS IT: from second 0 he pulls the thread and winds it into a ball while she keeps knitting; again and again until only her empty needles are left; he drops the ball, it rolls away. FOLLOW (≤1.5 s): a "+ FOLLOW" patch knits itself into the middle of the scarf, she taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, JX = 600, TBY = G - 150, SEAT = G - 126, XH = JX - 225, XS = JX + 225;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const T_MEET = 2.9, T_GLOW = 2.9, T_HEART = 3.3;
        const PULL = [[0.05, 1.3], [2.1, 3.4], [4.2, 5.6]], T_DROP = 6.1, T_SAD = 6.6;
        const T_H2 = 0.05, T_H3 = 0.8;
        const T_TAG = 9.0, T_TAP = 10.2;
        const SY = SEAT - 78, EH = XH + 95, ES = XS - 95, MID = (EH + ES) / 2;
        const rot = (p, a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
        const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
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
          const fglow = svgEl("circle", { cx: JX, cy: TBY - 100, r: 220, fill: "url(#lampG)", opacity: 0 }, inner);
          const beams = svgEl("g", {}, inner);
          const blk = svgEl("g", {}, inner); const pit = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, fglow, beams, figs, fx, dark, blk, pit, id, warm };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);
        // scarf = band of knit rows between x0 and x1 (rows every 14 px, alternating stripe)
        function makeScarf(P, col, col2) {
          const g = svgEl("g", {}, P.blk);
          const rows = Array.from({ length: 24 }, (_, i) => svgEl("path", { fill: i % 6 < 3 ? col : col2, stroke: "#000", "stroke-width": 2.5, opacity: 0 }, g));
          const edge = svgEl("rect", { fill: "none", stroke: "#000", "stroke-width": 5, rx: 6 }, g);
          return { g, rows, edge };
        }
        function drawScarf(S2, x0, x1, ph = 0) {
          const w = 14, n = Math.max(0, Math.floor((x1 - x0) / w));
          S2.rows.forEach((r, i) => {
            if (i >= n) { r.setAttribute("opacity", 0); return; }
            const x = x0 + i * w, sag = 10 * Math.sin(Math.PI * clamp((x - x0) / Math.max(1, x1 - x0), 0, 1));
            r.setAttribute("opacity", 1);
            r.setAttribute("d", `M${r1(x)} ${r1(SY - 22 + sag)} L${r1(x + w)} ${r1(SY - 22 + sag)} L${r1(x + w)} ${r1(SY + 22 + sag)} L${r1(x)} ${r1(SY + 22 + sag)} Z M${r1(x + w / 2)} ${r1(SY - 16 + sag)} l-5 7 M${r1(x + w / 2)} ${r1(SY + sag)} l-5 7`);
          });
          S2.edge.setAttribute("opacity", n > 0 ? 1 : 0);
          S2.edge.setAttribute("x", r1(x0)); S2.edge.setAttribute("y", r1(SY - 22)); S2.edge.setAttribute("width", r1(Math.max(0, n * w))); S2.edge.setAttribute("height", 44 + 10 * 0);
          S2.edge.setAttribute("opacity", 0);
        }
        const TSH = makeScarf(top, "#d8443a", "#f4ead2"), TSS = makeScarf(top, "#d8443a", "#f4ead2"), BS = makeScarf(bot, "#7a3a36", "#8f8a80");
        function needles(P) { const g = svgEl("g", {}, P.fx); for (const a of [-30, 30]) svgEl("path", { d: `M0 0 L${r1(70 * Math.sin(a * Math.PI / 180))} ${r1(-70 * Math.cos(a * Math.PI / 180))}`, stroke: "#000", "stroke-width": 8, "stroke-linecap": "round" }, g), svgEl("path", { d: `M0 0 L${r1(70 * Math.sin(a * Math.PI / 180))} ${r1(-70 * Math.cos(a * Math.PI / 180))}`, stroke: P.warm ? "#d9c7a0" : "#8a8070", "stroke-width": 4, "stroke-linecap": "round" }, g); return g; }
        const TNH = needles(top), TNS = needles(top), BNS = needles(bot);
        const yarn = svgEl("path", { fill: "none", stroke: "#7a3a36", "stroke-width": 4, opacity: 0 }, bot.fx);
        const ball = svgEl("g", {}, bot.fx);
        const ballC = svgEl("circle", { r: 10, fill: "#7a3a36", stroke: "#000", "stroke-width": 4 }, ball);
        const ballL = svgEl("path", { fill: "none", stroke: "#000", "stroke-width": 2, opacity: 0.6 }, ball);
        // lengths
        const knitT = (t) => sm(t, 0.2, T_MEET);
        const L0 = 300;
        const pulled = (t) => PULL.reduce((s, [a, b], i) => s + 180 * clamp((t - a - 0.25) / (b - a - 0.4), 0, 1), 0);
        const knitB = (t) => 250 * clamp(t / 5.6, 0, 1);
        const lenB = (t) => Math.max(0, L0 + knitB(t) - pulled(t));
        const endB = (t) => ES - lenB(t);
        const ballR = (t) => 10 + 34 * Math.sqrt(clamp(pulled(t) / 540, 0, 1));
        const jig = (t, ph) => 7 * Math.sin(t * 11 + ph);
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const TAGP = [MID, SY];
        function topFig(t, who) {
          const f = who === "him" ? 1 : -1, x = f > 0 ? XH : XS;
          const st = sitPose(x, f);
          const k = 1 - win(t, T_MEET, T_MEET + 0.4);
          const e = who === "him" ? lerp(EH, MID, knitT(t)) : lerp(ES, MID, knitT(t));
          reachTo(st, 1, [x + 92 * f, SY - 26 + jig(t, f) * k]); reachTo(st, 1, [x + 100 * f, SY + 10 - jig(t, f) * k], "b");
          st.torso += 10;
          st.head = lerp(st.head, -14, win(t, T_GLOW, T_GLOW + 0.5));
          if (who === "her") { const tp = hold(t, T_TAP - 0.4, T_TAP + 0.35, 0.2); reachTo(st, tp, [TAGP[0] + 30, TAGP[1] + 4]); st.torso += 16 * tp; }
          return st;
        }
        function botHim(t) {
          const st = sitPose(XH, 1);
          let k = 0, pq = 0; for (const [a, b] of PULL) { k = Math.max(k, hold(t, a - 0.2, b, 0.3)); }
          const cyc = PULL.find(([a, b]) => t > a - 0.2 && t < b + 0.1);
          const wind = cyc ? Math.sin(Math.PI * clamp((t - cyc[0]) / 0.6, 0, 1) * 4) : 0;
          const hand = [lerp(XH + 70, endB(t) - 30, 0.5 + 0.5 * wind), SY - 6];
          reachTo(st, k, hand); st.torso += 10 * k;
          const drop = win(t, T_DROP - 0.3, T_DROP);
          reachTo(st, Math.max(0.6 * (1 - drop), 0), [XH + 70, SEAT - 50], "b");
          st.head = lerp(st.head, -6, k);
          return st;
        }
        function botHer(t) {
          const st = sitPose(XS, -1);
          const stopped = win(t, 5.7, 6.0);
          reachTo(st, 1, [XS - 92, SY - 26 + jig(t, 2) * (1 - stopped)]); reachTo(st, 1, [XS - 100, SY + 10 - jig(t, 2) * (1 - stopped)], "b");
          st.torso += 10;
          const sad = win(t, T_SAD, T_SAD + 0.8); st.head = lerp(st.head, 30, sad); st.torso += 6 * sad;
          return st;
        }
        const ballPos = (t) => { const d = win(t, T_DROP, T_DROP + 0.35); const roll = clamp(t - T_DROP - 0.35, 0, 3); return [XH + 70 + 260 * (1 - Math.exp(-roll * 0.8)) * (d >= 1 ? 1 : 0), lerp(SEAT - 50, G - ballR(t), d * d)]; };
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));
        const tagClip = svgEl("clipPath", { id: "tagclip" }, SVG.querySelector("defs"));
        const tagCR = svgEl("rect", { x: -70, y: -30, width: 0, height: 60 }, tagClip);
        const tagW = svgEl("g", { opacity: 0 }, top.fx);
        const tag = svgEl("g", { "clip-path": "url(#tagclip)" }, tagW);
        const tR = svgEl("rect", { x: -62, y: -19, width: 124, height: 38, rx: 10, fill: "#fff", stroke: "#000", "stroke-width": 4, "stroke-dasharray": "7 4" }, tag);
        const tT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 18, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        tT.textContent = "+ FOLLOW";

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topL = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botL = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topL.textContent = "BOTH KNIT"; botL.textContent = "ONE UNRAVELS IT";
        topL.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 18) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps) + 1; return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0, "ONE ROW EACH"], [T_MEET, "IT MEETS IN THE MIDDLE", "#ff6a60"]];
        const BOTSEQ = [[0, "HE PULLS THE THREAD", "#ff3b30"], [1.3, "SHE KNITS AGAIN"], [2.1, "HE PULLS AGAIN", "#ff3b30"], [3.4, "SHE KNITS AGAIN"], [4.2, "AND AGAIN", "#ff3b30"], [5.8, "NOTHING LEFT", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);
        const setN = (e, p, ang) => e.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(ang)})`);

        function render(t) {
          const hh = drawFig(TF.him, livePose((tt) => topFig(tt, "him"), t, 1.3), 1);
          const hp = drawFig(TF.her, livePose((tt) => topFig(tt, "her"), t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          const kq = knitT(t);
          drawScarf(TSH, EH, lerp(EH + 14, MID + 2, kq)); drawScarf(TSS, lerp(ES - 14, MID - 2, kq), ES);
          setN(TNH, [EH, SY + 4], 90); setN(TNS, [ES, SY + 4], -90);
          top.fglow.setAttribute("cy", SY); top.fglow.setAttribute("cx", MID);
          top.fglow.setAttribute("opacity", (0.9 * sm(t, T_GLOW, T_GLOW + 0.6)).toFixed(3));
          redSpot.setAttribute("points", `${JX - 60},${PY0} ${JX + 60},${PY0} ${JX + 300},${G} ${JX - 300},${G}`);
          redSpot.setAttribute("opacity", (0.35 * win(t, T_HEART, T_HEART + 0.5)).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", hq.toFixed(3));
          bigHeart.setAttribute("transform", `translate(${MID} ${r1(SY - 150 - 6 * Math.sin(t * 3))}) scale(${(backOut(hq) * 1.5).toFixed(3)})`);
          const tapped = t > T_TAP, kn = sm(t, T_TAG, T_TAG + 0.6);
          tagW.setAttribute("opacity", t > T_TAG ? 1 : 0);
          tagCR.setAttribute("width", r1(140 * kn));
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tagW.setAttribute("transform", `translate(${TAGP[0]} ${TAGP[1] + 4}) scale(${(1.15 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 14 : 18);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(TAGP[0] + Math.cos(a) * 140 * Math.sqrt(q))} ${r1(TAGP[1] - 30 + Math.sin(a) * 90 * Math.sqrt(q) - 40 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });

          // ---- bottom
          const bh = drawFig(BF.him, livePose(botHim, t, 2.0), 1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), -1);
          BF.bun.setAttribute("cx", r1(sp.head[0] + 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          const e0 = endB(t);
          drawScarf(BS, e0, ES);
          setN(BNS, [ES, SY + 4], -90);
          const bp = ballPos(t), R = ballR(t);
          ball.setAttribute("transform", `translate(${r1(bp[0])} ${r1(bp[1])}) rotate(${r1((bp[0] - XH) * 1.5)})`);
          ballC.setAttribute("r", r1(R));
          ballL.setAttribute("d", `M${r1(-R * 0.8)} ${r1(-R * 0.3)} Q0 ${r1(R * 0.4)} ${r1(R * 0.8)} ${r1(-R * 0.4)} M${r1(-R * 0.6)} ${r1(R * 0.4)} Q0 ${r1(-R * 0.5)} ${r1(R * 0.5)} ${r1(R * 0.6)}`);
          const hand = bh.hands[0];
          const pulling = PULL.some(([a, b]) => t > a - 0.1 && t < b + 0.05);
          yarn.setAttribute("opacity", lenB(t) > 2 && t < T_DROP ? 1 : 0);
          yarn.setAttribute("d", pulling ? `M${r1(e0)} ${r1(SY)} L${r1(hand[0])} ${r1(hand[1])} L${r1(bp[0])} ${r1(bp[1])}` : `M${r1(e0)} ${r1(SY)} Q${r1((e0 + bp[0]) / 2)} ${r1(SY + 60)} ${r1(bp[0])} ${r1(bp[1])}`);
          bot.dark.setAttribute("opacity", (0.35 * win(t, T_SAD, T_SAD + 1.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "SHE KEPT KNITTING.", L3 = "HE KEPT PULLING THE THREAD.";
          E("head").innerHTML = `<div>LOVE IS A SCARF. #49</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "#50 TOMORROW";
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
