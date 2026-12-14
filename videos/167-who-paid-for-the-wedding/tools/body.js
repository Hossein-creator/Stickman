        // ---------- "who paid for the wedding" (viral remake, Nightfall Drama 3.5M "Bride Poured Coffee Over Her Future Mother-in-Law's Head—Unaware She Paid for the Whole Wedding", imbalance shape, 13 s): café table before the wedding; from frame 1 the bride pours her coffee over his mother's head ("YOU'RE NOT INVITED."); the mother wipes her face, takes the wedding bill out of her bag ("PAID IN FULL"), "I PAID FOR IT.", tears it in half and walks out; the bride: "WAIT—WHAT?". FOLLOW (≤1.5 s): the RSVP card on the table flips to "+ FOLLOW", a hand taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 0.85, PX = 16;
        const G = 700, JX = 470, TBY = G - 150, SEAT = G - 126, XD = JX - 150, XM = JX + 150, XW = JX + 300;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const T_POUR = [0.05, 1.0], T_SAY1 = 1.1, T_WIPE = 2.5, T_BAG = 3.6, T_BILL = 4.2, T_SAY2 = 4.6, T_TEAR = 6.0, T_UP = 6.5, T_GONE = 8.6, T_WHAT = 7.4;
        const T_H3 = 4.3, T_H4 = 7.0, T_TAG = 9.4, T_TAP = 10.3;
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
        for (const [x, f] of [[XM, -1]]) {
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
        const POURP = [XM + 40, SEAT - 300];
        const momX = (t) => lerp(XM, -150, sm(t, T_UP + 0.3, T_GONE));
        function mom(t) {
          let st = t < T_UP ? sitPose(XM, -1) : mixPose(sitPose(XM, -1), walkPose(momX(t), -1, t, T_UP), win(t, T_UP, T_UP + 0.3));
          st.head = lerp(st.head, 24, hold(t, 0.1, T_WIPE, 0.3));
          const wp = hold(t, T_WIPE, T_BAG - 0.1, 0.3); reachTo(st, wp, [XM - 20, SEAT - 205 + 15 * Math.sin(t * 9)]);
          const bg = hold(t, T_BAG, T_BILL + 0.2, 0.25); reachTo(st, bg, [XM + 40, SEAT - 30]);
          const bl = hold(t, T_BILL, T_TEAR + 0.35, 0.25); reachTo(st, bl, [XM - 70, SEAT - 150]); reachTo(st, hold(t, T_TEAR - 0.4, T_TEAR + 0.35, 0.2), [XM - 60, SEAT - 140], "b");
          st.head = lerp(st.head, -8, hold(t, T_SAY2, T_UP, 0.3));
          return st;
        }
        function bride(t) {
          const st = standOn(XW, -1, G);
          const pk = hold(t, 0, T_POUR[1] + 0.4, 0.15); reachTo(st, Math.max(pk, 0.001), POURP); st.torso += 8 * pk;
          reachTo(st, 1, [XW - 20, SEAT - 110], "b");
          st.head = lerp(st.head, 14, pk);
          st.head = lerp(st.head, -14, hold(t, T_SAY1, T_SAY1 + 1.3, 0.3));
          const shock = win(t, T_SAY2, T_SAY2 + 0.4); st.torso -= 8 * shock; st.head = lerp(st.head, -4, shock);
          return st;
        }
        const HF = { mbun: svgEl("circle", { r: 15, fill: "#d8d8d8", stroke: "#000", "stroke-width": 6 }, figs), bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, figs), mom: makeFig(figs, "#ffffff", "#e0e0e0", true, "momM"), bride: makeFig(figs, "#ffffff", "#e0e0e0", true, "brideM") };
        const veil = svgEl("path", { fill: "rgba(255,255,255,0.55)", stroke: "#000", "stroke-width": 3 }, figs);
        const bag = svgEl("g", {}, figs);
        svgEl("path", { d: "M-16 -30 C-16 -48 16 -48 16 -30", fill: "none", stroke: "#000", "stroke-width": 5 }, bag);
        svgEl("rect", { x: -26, y: -32, width: 52, height: 36, rx: 6, fill: "#6a4a7a", stroke: "#000", "stroke-width": 5 }, bag);
        // coffee cup + stream + drips
        const cup = svgEl("g", {}, fx);
        svgEl("path", { d: "M-14 -18 L14 -18 L11 12 L-11 12 Z", fill: "#f4f4f4", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, cup);
        svgEl("path", { d: "M14 -10 C24 -10 24 4 12 4", fill: "none", stroke: "#000", "stroke-width": 4 }, cup);
        const stream = svgEl("path", { fill: "none", stroke: "#6b3d1e", "stroke-width": 9, "stroke-linecap": "round", opacity: 0 }, fx);
        const drips = Array.from({ length: 7 }, () => svgEl("circle", { r: 5, fill: "#6b3d1e", opacity: 0 }, fx));
        const stain = svgEl("path", { fill: "#6b3d1e", opacity: 0 }, fx);
        // bill
        const bill = svgEl("g", { opacity: 0 }, fx);
        const billL = svgEl("g", {}, bill), billR = svgEl("g", {}, bill);
        svgEl("rect", { x: -60, y: -40, width: 60, height: 80, fill: "#f4f0e4", stroke: "#000", "stroke-width": 4 }, billL);
        svgEl("rect", { x: 0, y: -40, width: 60, height: 80, fill: "#f4f0e4", stroke: "#000", "stroke-width": 4 }, billR);
        const bt1 = svgEl("text", { x: 0, y: -18, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 12, fill: "#000", "text-anchor": "middle" }, bill); bt1.textContent = "WEDDING";
        const bt2 = svgEl("text", { x: 0, y: 2, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11, fill: "#2fa050", "text-anchor": "middle" }, bill); bt2.textContent = "PAID IN FULL";
        const bt3 = svgEl("text", { x: 0, y: 22, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11, fill: "#000", "text-anchor": "middle" }, bill); bt3.textContent = "$48,000";
        // RSVP card → follow
        const card = svgEl("g", {}, fx);
        const cR = svgEl("rect", { x: -40, y: -26, width: 80, height: 52, rx: 4, fill: "#fff8ec", stroke: "#000", "stroke-width": 4 }, card);
        const cT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 14, fill: "#b08a3a", "text-anchor": "middle" }, card); cT.textContent = "RSVP ♥";
        const hand = svgEl("g", { opacity: 0 }, fx);
        svgEl("path", { d: "M0 0 L0 -34 C0 -42 12 -42 12 -34 L12 -14 L30 -10 C38 -8 38 4 34 12 L28 30 L4 30 Z", fill: "#fff", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, hand);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, fx));
        const CARD = [JX - 40, TBY - 26];
        // speech bubbles
        const bub = svgEl("g", { opacity: 0 }, fx);
        const bR = svgEl("rect", { x: 0, y: -40, width: 100, height: 50, rx: 14, fill: "#fff", stroke: "#000", "stroke-width": 5 }, bub);
        const bTail = svgEl("path", { d: "M30 8 L18 34 L52 8 Z", fill: "#fff", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, bub);
        const bCov = svgEl("rect", { x: 28, y: 2, width: 26, height: 7, fill: "#fff" }, bub);
        const bT = svgEl("text", { x: 0, y: -8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 24, fill: "#000", "text-anchor": "middle" }, bub);
        const SAYS = [[T_SAY1, 1.3, "bride", "YOU'RE NOT INVITED."], [T_SAY2, 1.3, "mom", "I PAID FOR IT."], [T_WHAT, 1.4, "bride", "WAIT... WHAT?"]];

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
          const mp = drawFig(HF.mom, livePose(mom, t, 0.6), -1);
          HF.mbun.setAttribute("cx", r1(mp.head[0] + 25)); HF.mbun.setAttribute("cy", r1(mp.head[1] - 16));
          const bp = drawFig(HF.bride, livePose(bride, t, 1.7), -1);
          HF.bun.setAttribute("cx", r1(bp.head[0] + 25)); HF.bun.setAttribute("cy", r1(bp.head[1] - 16));
          const vh = bp.head; veil.setAttribute("d", `M${r1(vh[0] + 20)} ${r1(vh[1] - 26)} L${r1(vh[0] + 70)} ${r1(vh[1] + 120)} L${r1(vh[0] + 24)} ${r1(vh[1] + 120)} Z`);
          bag.setAttribute("transform", t < T_UP ? `translate(${XM + 45} ${SEAT + 2})` : `translate(${r1(mp.hands[1][0])} ${r1(mp.hands[1][1] + 34)})`);
          // cup in bride's hand, tilts during pour
          const ch = bp.hands[0], tilt = hold(t, 0, T_POUR[1] + 0.2, 0.15);
          cup.setAttribute("transform", `translate(${r1(ch[0])} ${r1(ch[1] - 6)}) rotate(${r1(-120 * tilt)})`);
          const pouring = t < T_POUR[1];
          const lip = [ch[0] - 14, ch[1] + 2];
          stream.setAttribute("opacity", pouring ? 1 : 0);
          stream.setAttribute("d", `M${r1(lip[0])} ${r1(lip[1])} Q${r1(lip[0] - 10)} ${r1((lip[1] + mp.head[1]) / 2)} ${r1(mp.head[0] + 4)} ${r1(mp.head[1] - 22)}`);
          drips.forEach((d, i) => { const q = ((t * 0.8 + i / 7) % 1); const on = t > 0.4 && t < T_WIPE + 0.6; d.setAttribute("opacity", on ? 0.9 : 0); d.setAttribute("cx", r1(mp.head[0] - 24 + 8 * i)); d.setAttribute("cy", r1(mp.head[1] + 10 + 90 * q)); });
          stain.setAttribute("opacity", (0.85 * sm(t, 0.3, 0.8) * (1 - 0.6 * win(t, T_WIPE, T_BAG))).toFixed(3));
          stain.setAttribute("d", `M${r1(mp.head[0] - 26)} ${r1(mp.head[1] - 6)} C${r1(mp.head[0] - 26)} ${r1(mp.head[1] - 34)} ${r1(mp.head[0] + 26)} ${r1(mp.head[1] - 34)} ${r1(mp.head[0] + 26)} ${r1(mp.head[1] - 6)} L${r1(mp.head[0] + 20)} ${r1(mp.head[1] + 6)} L${r1(mp.head[0] + 10)} ${r1(mp.head[1] - 4)} L${r1(mp.head[0] - 4)} ${r1(mp.head[1] + 10)} L${r1(mp.head[0] - 16)} ${r1(mp.head[1] - 2)} Z`);
          // bill: appears from bag, held up, torn
          const bv = t > T_BILL - 0.1 && t < T_TEAR + 1.4;
          bill.setAttribute("opacity", bv ? (1 - win(t, T_TEAR + 0.9, T_TEAR + 1.4)).toFixed(3) : 0);
          const bh = mp.hands[0], tq = sm(t, T_TEAR, T_TEAR + 0.35), fall = clamp(t - T_TEAR - 0.35, 0, 1);
          bill.setAttribute("transform", `translate(${r1(bh[0] - 30)} ${r1(bh[1] - 85)}) scale(1.25)`);
          billL.setAttribute("transform", `translate(${r1(-20 * tq)} ${r1(160 * fall * fall)}) rotate(${r1(-25 * tq)})`);
          billR.setAttribute("transform", `translate(${r1(20 * tq)} ${r1(170 * fall * fall)}) rotate(${r1(25 * tq)})`);
          [bt1, bt2, bt3].forEach((e) => e.setAttribute("opacity", tq > 0.05 ? 0 : 1));
          // bubbles
          const cur = SAYS.find(([s, d]) => t >= s && t < s + d);
          bub.setAttribute("opacity", cur ? sm(t, cur[0], cur[0] + 0.12).toFixed(3) : 0);
          if (cur) {
            const txt = cur[3], w = txt.length * 15.5 + 34, who = cur[2];
            bR.setAttribute("x", r1(-w / 2)); bR.setAttribute("width", r1(w));
            bT.textContent = txt.slice(0, Math.floor((t - cur[0]) * 40) + 1);
            const hp = who === "bride" ? bp.head : mp.head;
            const right = who === "mom";
            bTail.setAttribute("transform", right ? "" : "scale(-1 1)"); bCov.setAttribute("x", right ? 28 : -54);
            bub.setAttribute("transform", `translate(${r1(right ? hp[0] + w / 2 - 40 : hp[0] - w / 2 + 40)} ${r1(hp[1] - 80)})`);
          }
          // follow: RSVP card flips, hand taps
          const fq = win(t, T_TAG, T_TAG + 0.25), tapped = t > T_TAP;
          const sx = Math.abs(Math.cos(Math.PI * fq));
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          card.setAttribute("transform", `translate(${CARD[0]} ${r1(CARD[1] - 30 * win(t, T_TAG - 0.2, T_TAG))}) scale(${(sx * 1.25 * pb).toFixed(3)} ${(1.25 * pb).toFixed(3)})`);
          const flipped = fq > 0.5;
          cT.textContent = flipped ? (tapped ? "FOLLOWING ✓" : "+ FOLLOW") : "RSVP ♥"; cT.setAttribute("font-size", flipped ? (tapped ? 10.5 : 14) : 14);
          cR.setAttribute("fill", tapped ? "#ff3b30" : flipped ? "#fff" : "#fff8ec"); cR.setAttribute("stroke", flipped && !tapped ? "#ff3b30" : "#000");
          cT.setAttribute("fill", tapped ? "#fff" : flipped ? "#ff3b30" : "#b08a3a");
          const hq = hold(t, T_TAP - 0.4, T_TAP + 0.5, 0.25);
          hand.setAttribute("opacity", hq.toFixed(3));
          hand.setAttribute("transform", `translate(${r1(CARD[0] - 4)} ${r1(CARD[1] + 40 + 50 * (1 - hq) - 8 * win(t, T_TAP - 0.08, T_TAP))}) scale(1.2)`);
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.2, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(CARD[0] + Math.cos(a) * (80 + 80 * Math.sqrt(q)))} ${r1(CARD[1] - 40 + Math.sin(a) * (40 + 50 * Math.sqrt(q)) - 30 * q)}) scale(${(1.1 - 0.4 * q).toFixed(3)})`); });
          dark.setAttribute("opacity", (0.25 * win(t, T_GONE - 0.8, T_GONE + 0.4)).toFixed(3));
          cap.textContent = t < T_WIPE ? "ON HIS MOTHER" : t < T_BILL ? "SHE DIDN'T SAY A WORD" : t < T_TEAR ? "THE WEDDING BILL: PAID BY HIS MOTHER" : t < T_TAG ? "WEDDING CANCELLED" : "";
          cap.style.color = t < T_WIPE ? "#ff6a60" : t < T_BILL ? "#c8c8c8" : t < T_TEAR ? "#ffcf7a" : "#ff6a60";

          const L1 = "SHE POURED COFFEE ON HIS MOM.", L2 = "THREE DAYS BEFORE THE WEDDING.", L3 = "SHE DIDN'T KNOW WHO PAID", L4 = "FOR THE WHOLE WEDDING.";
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
