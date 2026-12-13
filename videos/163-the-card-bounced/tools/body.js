        // ---------- "the card bounced" (viral remake, Nightfall Drama 17M "Billionaire Pretended His Card Bounced... His Date Laughed on Camera, Then the Waitress Paid", imbalance shape, 13 s): restaurant table; from frame 1 the terminal says DECLINED and his date laughs and films him; the waitress pays with her own card; he pulls out a black card and tips her $10,000; the date stops laughing; he walks out. FOLLOW (≤1.5 s): the card terminal screen shows "+ FOLLOW", the waitress taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 0.85, PX = 16;
        const G = 700, JX = 500, TBY = G - 150, SEAT = G - 126, XD = JX - 150, XM = JX + 150, XW = JX + 340;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const T_LAUGH1 = 1.4, T_HERS = 3.1, T_OK = 3.8, T_SAYW = 4.2, T_BLACK = 5.4, T_GIVE = 5.9, T_TIP = 6.3, T_STOP = 6.9, T_RICH = 7.2, T_UP = 8.2, T_GONE = 9.6;
        const T_H3 = 3.9, T_H4 = 7.4, T_TAG = 9.6, T_TAP = 10.4;
        const Y0 = 650;
        const clip = svgEl("clipPath", { id: "clipM" }, SVG.querySelector("defs"));
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
        const g = svgEl("g", { transform: `translate(${PX} ${Y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
        const inner = svgEl("g", { "clip-path": "url(#clipM)" }, g);
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
        svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
        svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
        // restaurant: big window with city lights, wall sconces
        svgEl("rect", { x: 120, y: 170, width: 300, height: 200, fill: "#0e1424", stroke: "#000", "stroke-width": 6 }, inner);
        const lights = Array.from({ length: 9 }, (_, i) => svgEl("rect", { x: 140 + 30 * i, y: 260 + 40 * ((i * 7) % 3), width: 10, height: 14, fill: "#ffd27a", opacity: 0.5 }, inner));
        svgEl("path", { d: "M270 170 L270 370", stroke: "#000", "stroke-width": 5 }, inner);
        for (const sx of [700, 1060]) { svgEl("path", { d: `M${sx - 18} 250 L${sx + 18} 250 L${sx + 10} 220 L${sx - 10} 220 Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 5 }, inner); svgEl("circle", { cx: sx, cy: 260, r: 140, fill: "url(#lampG)", opacity: 0.35 }, inner); }
        svgEl("path", { d: `M${JX} ${PY0} L${JX} 210`, stroke: "#1a1a1a", "stroke-width": 5 }, inner);
        svgEl("path", { d: `M${JX - 46} 250 L${JX + 46} 250 L${JX + 24} 210 L${JX - 24} 210 Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
        const glow = svgEl("circle", { cx: JX, cy: 380, r: 420, fill: "url(#lampG)", opacity: 0.55 }, inner);
        for (const [x, f] of [[XD, 1], [XM, -1]]) {
          svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, inner);
          svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner);
          svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, inner);
        }
        svgEl("rect", { x: JX - 140, y: TBY, width: 280, height: 18, rx: 4, fill: "#e8e2d6", stroke: "#000", "stroke-width": 6 }, inner);
        svgEl("path", { d: `M${JX - 140} ${TBY + 18} L${JX - 130} ${TBY + 60} L${JX + 130} ${TBY + 60} L${JX + 140} ${TBY + 18}`, fill: "#d8d0c0", stroke: "#000", "stroke-width": 5 }, inner);
        svgEl("rect", { x: JX - 8, y: TBY + 60, width: 16, height: G - TBY - 60, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, inner);
        // table: two plates, a candle, wine glasses
        for (const px of [JX - 70, JX + 70]) svgEl("ellipse", { cx: px, cy: TBY - 5, rx: 34, ry: 7, fill: "#f4f4f4", stroke: "#000", "stroke-width": 4 }, inner);
        svgEl("rect", { x: JX - 6, y: TBY - 46, width: 12, height: 40, fill: "#f4ead2", stroke: "#000", "stroke-width": 3 }, inner);
        const flame = svgEl("path", { d: "M0 0 C-7 -8 -4 -16 0 -22 C4 -16 7 -8 0 0 Z", fill: "#ffcf5a", stroke: "#000", "stroke-width": 2 }, inner);
        const figs = svgEl("g", {}, inner);
        const fx = svgEl("g", {}, inner);
        const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);

        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const laughK = (t) => 1 - win(t, T_STOP, T_STOP + 0.3);
        const PHONE = [XD + 78, SEAT - 150];
        const TPOS = (t) => { const up = sm(t, T_TAG - 0.4, T_TAG); return [lerp(XW - 120, XW - 110, up), lerp(SEAT - 95, SEAT - 175, up)]; };
        function date(t) {
          const st = sitPose(XD, 1);
          const lk = laughK(t), film = 1 - 0.75 * win(t, T_STOP, T_STOP + 0.5);
          const ph = [PHONE[0], lerp(PHONE[1], SEAT - 70, 1 - film)];
          reachTo(st, 1, ph); reachTo(st, 1, [ph[0] - 8, ph[1] + 16], "b");
          st.torso -= 4 * lk;
          st.head = lerp(st.head, -18 + 8 * Math.sin(t * 16), lk);
          st.torso += 4 * Math.sin(t * 16) * lk;
          st.head = lerp(st.head, -2, win(t, T_STOP, T_STOP + 0.4));
          return st;
        }
        const himX = (t) => lerp(XM, PW + 120, sm(t, T_UP + 0.3, T_GONE));
        function him(t) {
          let st;
          if (t < T_UP) st = sitPose(XM, -1);
          else st = mixPose(sitPose(XM, -1), walkPose(himX(t), 1, t, T_UP), win(t, T_UP, T_UP + 0.3));
          st.head = lerp(st.head, 16, 1 - win(t, T_BLACK - 0.4, T_BLACK));
          const ch = hold(t, T_BLACK - 0.3, T_BLACK + 0.3, 0.25); reachTo(st, ch, [XM - 6, SEAT - 135]);
          const gv = hold(t, T_BLACK + 0.2, T_TIP + 0.3, 0.3), tp = TPOS(t); reachTo(st, gv, [tp[0] + 14, tp[1] - 20]);
          st.head = lerp(st.head, -10, hold(t, T_RICH, T_UP, 0.3));
          return st;
        }
        function waitress(t) {
          const st = standOn(XW, -1, G);
          const tp = TPOS(t);
          reachTo(st, 1, [tp[0] + 30, tp[1] + 20]);
          const card = hold(t, T_HERS - 0.4, T_OK + 0.1, 0.3); reachTo(st, card, [tp[0] + 8, tp[1] - 34], "b");
          const mouth = hold(t, T_TIP + 0.2, T_TAG - 0.5, 0.35); reachTo(st, mouth, [XW - 30, SEAT - 205], "b");
          st.head = lerp(st.head, 10, 1 - win(t, T_TIP, T_TIP + 0.3)); st.head = lerp(st.head, -12, mouth);
          const tap = hold(t, T_TAP - 0.4, T_TAP + 0.4, 0.2); reachTo(st, tap, [tp[0] + 2, tp[1] - 22 + 4 * win(t, T_TAP - 0.08, T_TAP)], "b");
          return st;
        }
        const HF = { dbun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, figs), wbun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, figs), date: makeFig(figs, "#ffffff", "#e0e0e0", true, "dateM"), him: makeFig(figs, "#ffffff", "#e0e0e0", true, "himM"), wait: makeFig(figs, "#ffffff", "#e0e0e0", true, "waitM") };
        const apron = svgEl("path", { fill: "#2a2a2a", stroke: "#000", "stroke-width": 4, opacity: 1 }, figs);
        // phone (filming)
        const phone = svgEl("g", {}, fx);
        svgEl("rect", { x: -13, y: -24, width: 26, height: 44, rx: 5, fill: "#1a1a1e", stroke: "#000", "stroke-width": 4 }, phone);
        const rec = svgEl("circle", { cx: 0, cy: -12, r: 5, fill: "#ff3b30" }, phone);
        // terminal
        const term = svgEl("g", {}, fx);
        svgEl("rect", { x: -40, y: -64, width: 80, height: 110, rx: 10, fill: "#2a2d34", stroke: "#000", "stroke-width": 5 }, term);
        const scr = svgEl("rect", { x: -32, y: -56, width: 64, height: 44, rx: 4, fill: "#ff3b30", stroke: "#000", "stroke-width": 3 }, term);
        const sT = svgEl("text", { x: 0, y: -29, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11, fill: "#fff", "text-anchor": "middle" }, term);
        for (let i = 0; i < 6; i++) svgEl("rect", { x: -26 + 18 * (i % 3), y: -2 + 16 * Math.floor(i / 3), width: 14, height: 11, rx: 2, fill: "#555", stroke: "#000", "stroke-width": 2 }, term);
        const tR = svgEl("rect", { x: -62, y: -86, width: 124, height: 38, rx: 19, fill: "#fff", stroke: "#ff3b30", "stroke-width": 4, opacity: 0 }, term);
        const tT = svgEl("text", { x: 0, y: -61, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 17, fill: "#ff3b30", "text-anchor": "middle", opacity: 0 }, term);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, fx));
        // cards
        const mkCard = (fill, stroke) => { const e = svgEl("g", { opacity: 0 }, fx); svgEl("rect", { x: -20, y: -13, width: 40, height: 26, rx: 4, fill, stroke, "stroke-width": 3 }, e); svgEl("rect", { x: -14, y: -5, width: 10, height: 8, fill: "#d8b26a" }, e); return e; };
        const herCard = mkCard("#4a7ad8", "#000"), blackCard = mkCard("#111", "#d8b26a");
        // speech bubbles
        const bub = svgEl("g", { opacity: 0 }, fx);
        const bR = svgEl("rect", { x: 0, y: -40, width: 100, height: 50, rx: 14, fill: "#fff", stroke: "#000", "stroke-width": 5 }, bub);
        const bTail = svgEl("path", { d: "M30 8 L18 34 L52 8 Z", fill: "#fff", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, bub);
        const bCov = svgEl("rect", { x: 28, y: 2, width: 26, height: 7, fill: "#fff" }, bub);
        const bT = svgEl("text", { x: 0, y: -8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 24, fill: "#000", "text-anchor": "middle" }, bub);
        const SAYS = [[T_LAUGH1, 1.6, "date", "HAHA. HE'S BROKE."], [T_SAYW, 1.2, "wait", "I GOT IT."], [T_RICH, 1.4, "date", "WAIT. YOU'RE RICH?"]];

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const cap = label(0, Y0 + (PY1 - PY0) * PK + 40, 32, "#ff6a60"); cap.style.width = "1080px"; cap.style.textAlign = "center";
        E("head").style.top = "345px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, Y0 + (PY1 - PY0) * PK + 100, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          lights.forEach((l, i) => l.setAttribute("opacity", (0.35 + 0.25 * Math.sin(t * 1.3 + i * 2)).toFixed(3)));
          flame.setAttribute("transform", `translate(${JX} ${TBY - 46}) scale(${(1 + 0.08 * Math.sin(t * 13)).toFixed(3)} 1)`);
          const dp = drawFig(HF.date, livePose(date, t, 0.4), 1);
          HF.dbun.setAttribute("cx", r1(dp.head[0] - 25)); HF.dbun.setAttribute("cy", r1(dp.head[1] - 16));
          const mf = t < T_UP + 0.15 ? -1 : 1;
          const mp = drawFig(HF.him, livePose(him, t, 1.3), mf);
          const wp = drawFig(HF.wait, livePose(waitress, t, 2.1), -1);
          HF.wbun.setAttribute("cx", r1(wp.head[0] + 25)); HF.wbun.setAttribute("cy", r1(wp.head[1] - 16));
          const hp = wp.hip; apron.setAttribute("d", `M${r1(hp[0] - 26)} ${r1(hp[1] - 40)} L${r1(hp[0] + 26)} ${r1(hp[1] - 40)} L${r1(hp[0] + 30)} ${r1(hp[1] + 50)} L${r1(hp[0] - 30)} ${r1(hp[1] + 50)} Z`);
          const film = 1 - 0.75 * win(t, T_STOP, T_STOP + 0.5);
          phone.setAttribute("transform", `translate(${r1(dp.hands[0][0])} ${r1(dp.hands[0][1] - 6)}) rotate(${r1(-15 + 80 * (1 - film))})`);
          rec.setAttribute("opacity", film > 0.6 && Math.floor(t * 2) % 2 === 0 ? 1 : 0.2);
          const tp = TPOS(t);
          term.setAttribute("transform", `translate(${r1(tp[0])} ${r1(tp[1])}) scale(${(1 + 0.25 * sm(t, T_TAG - 0.4, T_TAG)).toFixed(3)})`);
          const st = t < T_OK ? ["DECLINED", "#ff3b30"] : t < T_TIP ? ["APPROVED", "#2fb45a"] : t < T_TAG ? ["TIP $10K", "#d8a640"] : [t > T_TAP ? "THANK YOU" : "", "#2fb45a"];
          scr.setAttribute("fill", st[1]); sT.textContent = st[0];
          const shake = t < 0.8 ? 4 * Math.sin(t * 50) * (1 - t / 0.8) : 0; scr.setAttribute("x", r1(-32 + shake));
          // cards
          const hc = hold(t, T_HERS - 0.4, T_OK + 0.1, 0.3); herCard.setAttribute("opacity", hc > 0.5 ? 1 : 0); herCard.setAttribute("transform", `translate(${r1(wp.hands[1][0])} ${r1(wp.hands[1][1])}) rotate(-60)`);
          const bc = t > T_BLACK - 0.05 && t < T_TIP + 0.3; blackCard.setAttribute("opacity", bc ? 1 : 0); blackCard.setAttribute("transform", `translate(${r1(mp.hands[0][0])} ${r1(mp.hands[0][1])}) rotate(-20)`);
          // bubbles
          const cur = SAYS.find(([s, d]) => t >= s && t < s + d);
          bub.setAttribute("opacity", cur ? sm(t, cur[0], cur[0] + 0.12).toFixed(3) : 0);
          if (cur) {
            const txt = cur[3], w = txt.length * 15.5 + 34, who = cur[2];
            bR.setAttribute("x", r1(-w / 2)); bR.setAttribute("width", r1(w));
            bT.textContent = txt.slice(0, Math.floor((t - cur[0]) * 40) + 1);
            const hx = who === "date" ? dp.head[0] : wp.head[0], hy = who === "date" ? dp.head[1] : wp.head[1];
            const right = who === "date";
            bTail.setAttribute("transform", right ? "" : "scale(-1 1)"); bCov.setAttribute("x", right ? 28 : -54);
            bub.setAttribute("transform", `translate(${r1(right ? hx + w / 2 - 40 : hx - w / 2 + 40)} ${r1(hy - 80)})`);
          }
          // follow on the terminal
          const tapped = t > T_TAP, on = t > T_TAG;
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tR.setAttribute("opacity", on ? sm(t, T_TAG, T_TAG + 0.2).toFixed(3) : 0); tT.setAttribute("opacity", on ? sm(t, T_TAG, T_TAG + 0.2).toFixed(3) : 0);
          tR.setAttribute("transform", `scale(${pb.toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 14 : 17);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(tp[0] + Math.cos(a) * (110 + 90 * Math.sqrt(q)))} ${r1(tp[1] - 110 + Math.sin(a) * (60 + 50 * Math.sqrt(q)) - 30 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });
          dark.setAttribute("opacity", (0.25 * win(t, T_GONE - 0.5, T_GONE + 0.5)).toFixed(3));
          cap.textContent = t < T_OK ? "CARD DECLINED" : t < T_TIP ? "THE WAITRESS PAID" : t < T_TAG ? "HIS BLACK CARD. TIP: $10,000" : "";
          cap.style.color = t < T_OK ? "#ff6a60" : t < T_TIP ? "#c8c8c8" : "#ffcf7a";

          const L1 = "HE PRETENDED HIS CARD BOUNCED.", L2 = "HIS DATE LAUGHED AND FILMED IT.", L3 = "THE WAITRESS PAID FOR HIM.", L4 = "HE WAS NEVER BROKE.";
          const ty = (s, t0) => s.slice(0, Math.max(0, Math.floor((t - t0) * 32)));
          E("head").innerHTML = `<div>${ty(L1, 0.05)}&nbsp;</div><div style="color:#c8c8c8">${ty(L2, 0.95)}&nbsp;</div><div>${ty(L3, T_H3)}&nbsp;</div><div style="color:#ff6a60">${ty(L4, T_H4)}&nbsp;</div>`;
          const TT = "PART 2 TOMORROW";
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
