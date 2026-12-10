        // ---------- "go if you want" (viral remake, Nightfall Drama 2.28M "He always told his wife 'the highway's right there, go if you want'… until the day she did", imbalance shape, 13 s): kitchen, he sits, she serves every day (DAY 1, DAY 46, DAY 312), every time he points at the door "GO IF YOU WANT." ONE DAY she puts her key on the table, he says it again, she goes; door shuts; "...WAIT." FOLLOW (≤1.5 s): a sticky note "+ FOLLOW" drops on the shut door, a hand taps it. ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 0.85, PX = 16;
        const G = 700, JX = 470, TBY = G - 150, SEAT = G - 126, XH = JX - 150, XS = JX + 120, DX = 1020, DW = 130;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));


        // ---------- beats ----------
        const DAYS = [0, 2.2, 4.4], SAYS = ["GO IF YOU WANT.", "THE HIGHWAY'S RIGHT THERE.", "NOBODY'S STOPPING YOU."];
        const T_ONE = 6.6, T_KEY = 7.0, T_SAY4 = 7.3, T_TURN = 8.0, T_OPEN = 8.6, T_OUT = 9.6, T_CLOSE = 9.9, T_WAIT = 10.3;
        const T_H3 = 9.9, T_TAG = 10.6, T_TAP = 11.4;
        const Y0 = 650;
        const clip = svgEl("clipPath", { id: "clipM" }, SVG.querySelector("defs"));
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
        const g = svgEl("g", { transform: `translate(${PX} ${Y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
        const inner = svgEl("g", { "clip-path": "url(#clipM)" }, g);
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
        svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
        svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
        // window with the highway outside
        svgEl("rect", { x: 620, y: 200, width: 240, height: 170, fill: "#0e1424", stroke: "#000", "stroke-width": 6 }, inner);
        svgEl("path", { d: "M620 320 L860 300 M620 345 L860 322", stroke: "#3a4250", "stroke-width": 4 }, inner);
        const cars = [0, 1].map(() => svgEl("circle", { r: 5, fill: "#ffd27a", opacity: 0.9 }, inner));
        svgEl("path", { d: "M740 200 L740 370 M620 285 L860 285", stroke: "#000", "stroke-width": 5 }, inner);
        // lamp
        svgEl("path", { d: `M${JX} ${PY0} L${JX} 210`, stroke: "#1a1a1a", "stroke-width": 5 }, inner);
        svgEl("path", { d: `M${JX - 46} 250 L${JX + 46} 250 L${JX + 24} 210 L${JX - 24} 210 Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
        const glow = svgEl("circle", { cx: JX, cy: 380, r: 420, fill: "url(#lampG)", opacity: 0.55 }, inner);
        // door: opening shows night + road
        svgEl("rect", { x: DX, y: G - 270, width: DW, height: 270, fill: "#0b1020" }, inner);
        svgEl("path", { d: `M${DX} ${G - 40} L${DX + DW} ${G - 60}`, stroke: "#3a4250", "stroke-width": 4 }, inner);
        // chair + table
        svgEl("path", { d: `M${XH - 44} ${SEAT - 150} L${XH - 44} ${G}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, inner);
        svgEl("rect", { x: XH - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, inner);
        svgEl("path", { d: `M${XH + 40} ${SEAT + 20} L${XH + 40} ${G}`, stroke: "#3a2a1e", "stroke-width": 9 }, inner);
        svgEl("rect", { x: JX - 140, y: TBY, width: 280, height: 18, rx: 4, fill: "url(#woodG)", stroke: "#000", "stroke-width": 6 }, inner);
        for (const lx of [JX - 115, JX + 115]) svgEl("rect", { x: lx - 8, y: TBY + 18, width: 16, height: G - TBY - 18, fill: "#3a2a1e", stroke: "#000", "stroke-width": 4 }, inner);
        const items = svgEl("g", {}, inner);
        const figs = svgEl("g", {}, inner);
        // wall right of the door hides her once she is outside; door leaf on top
        svgEl("rect", { x: DX + DW, y: PY0, width: PW - DX - DW, height: PY1 - PY0, fill: "#1c1f27" }, inner);
        svgEl("rect", { x: DX - 10, y: G - 282, width: DW + 20, height: 282, fill: "none", stroke: "#000", "stroke-width": 8 }, inner);
        const leaf = svgEl("g", {}, inner);
        svgEl("rect", { x: 0, y: G - 270, width: DW, height: 270, fill: "#5a3e28", stroke: "#000", "stroke-width": 6 }, leaf);
        svgEl("circle", { cx: DW - 22, cy: G - 135, r: 8, fill: "#d8b26a", stroke: "#000", "stroke-width": 3 }, leaf);
        const fx = svgEl("g", {}, inner);
        const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
        const flash = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#000", opacity: 0 }, inner);
        svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);

        // items she puts down: plate, cup, plate, then the key
        const mkPlate = (x) => { const e = svgEl("g", { opacity: 0 }, items); svgEl("ellipse", { cx: 0, cy: -6, rx: 34, ry: 8, fill: "#e8e8e8", stroke: "#000", "stroke-width": 4 }, e); svgEl("path", { d: "M-16 -12 C-10 -26 10 -26 16 -12", fill: "#c0703a", stroke: "#000", "stroke-width": 3 }, e); return e; };
        const mkCup = () => { const e = svgEl("g", { opacity: 0 }, items); svgEl("rect", { x: -14, y: -30, width: 28, height: 30, rx: 4, fill: "#e8e8e8", stroke: "#000", "stroke-width": 4 }, e); svgEl("path", { d: "M14 -22 C26 -22 26 -8 14 -8", fill: "none", stroke: "#000", "stroke-width": 4 }, e); return e; };
        const IT = [mkPlate(), mkCup(), mkPlate()];
        const ITX = [JX - 50, JX + 10, JX + 70];
        const key = svgEl("g", { opacity: 0 }, items);
        svgEl("circle", { cx: -10, cy: -8, r: 8, fill: "none", stroke: "#d8b26a", "stroke-width": 5 }, key);
        svgEl("path", { d: "M-2 -8 L20 -8 M14 -8 L14 -2 M19 -8 L19 -3", stroke: "#d8b26a", "stroke-width": 5, "stroke-linecap": "round" }, key);
        const KEYX = JX + 105;

        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: G, bx: x + 56 * f, by: G });
        const walkPose = (x, f, t, t0) => { const st = standOn(x, f, G); const ph = (t - t0) * 7.5; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const HER0 = JX + 190;
        const herX = (t) => t < T_TURN ? HER0 : lerp(HER0, DX + DW + 80, sm(t, T_TURN, T_OUT));
        const SAYT = [...DAYS.map((d) => d + 0.5), T_SAY4];
        const pointK = (t) => { let k = 0; for (const s of SAYT) k = Math.max(k, hold(t, s - 0.2, s + 1.3, 0.25)); return Math.max(k, hold(t, T_SAY4 - 0.2, T_WAIT + 0.2, 0.3) * (1 - 0.6 * win(t, T_CLOSE, T_WAIT))); };
        function him(t) {
          const st = sitPose(XH, 1);
          st.torso -= 6; st.head = lerp(st.head, -4, 1);
          const pk = pointK(t);
          reachTo(st, pk, [XH + 130, SEAT - 170], "a");
          st.head = lerp(st.head, -18, pk * 0.5);
          // after she is gone: turns head to the door, arm sinks
          st.head = lerp(st.head, -10, win(t, T_CLOSE, T_WAIT));
          st.torso += 6 * win(t, T_WAIT + 0.6, T_WAIT + 1.4);
          return st;
        }
        function her(t) {
          let st;
          const x = herX(t);
          if (t < T_TURN) st = standOn(x, -1, G);
          else st = walkPose(x, 1, t, T_TURN);
          DAYS.forEach((d, i) => { const k = hold(t, d - 0.3, d + 0.7, 0.3); reachTo(st, k, [ITX[i] + 10, TBY - 16]); st.torso += 18 * k; st.head = lerp(st.head, 26, hold(t, d + 0.8, d + 1.9, 0.3)); });
          const kk = hold(t, T_KEY - 0.4, T_KEY + 0.3, 0.3); reachTo(st, kk, [KEYX + 10, TBY - 10]); st.torso += 14 * kk;
          st.head = lerp(st.head, -6, hold(t, T_SAY4 + 0.2, T_TURN, 0.3));
          return st;
        }
        const HF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, figs), her: makeFig(figs, "#ffffff", "#e0e0e0", true, "herM"), him: makeFig(figs, "#ffffff", "#e0e0e0", true, "himM") };
        // speech bubble
        const bub = svgEl("g", { opacity: 0 }, fx);
        const bR = svgEl("rect", { x: 0, y: -40, width: 100, height: 50, rx: 14, fill: "#fff", stroke: "#000", "stroke-width": 5 }, bub);
        svgEl("path", { d: "M30 8 L18 34 L52 8 Z", fill: "#fff", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, bub);
        svgEl("rect", { x: 28, y: 2, width: 26, height: 7, fill: "#fff" }, bub);
        const bT = svgEl("text", { x: 0, y: -8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 24, fill: "#000", "text-anchor": "middle" }, bub);
        // door note → FOLLOW
        const tag = svgEl("g", { opacity: 0 }, fx);
        svgEl("rect", { x: -58, y: -22, width: 116, height: 44, rx: 4, fill: "#ffe27a", stroke: "#000", "stroke-width": 4 }, tag);
        const tR = svgEl("rect", { x: -48, y: -14, width: 96, height: 28, rx: 14, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, tag);
        const tT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 15, fill: "#ff3b30", "text-anchor": "middle" }, tag);
        const hand = svgEl("g", { opacity: 0 }, fx);
        svgEl("path", { d: "M0 0 L0 -34 C0 -42 12 -42 12 -34 L12 -14 L30 -10 C38 -8 38 4 34 12 L28 30 L4 30 Z", fill: "#fff", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, hand);
        const TAGP = [DX + DW / 2, G - 190];

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const day = label(0, Y0 + (PY1 - PY0) * PK + 40, 34, "#c8c8c8"); day.style.width = "1080px"; day.style.textAlign = "center";
        E("head").style.top = "345px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, Y0 + (PY1 - PY0) * PK + 100, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function render(t) {
          cars.forEach((c, i) => { const p = ((t * 0.35 + i * 0.5) % 1); c.setAttribute("cx", r1(620 + 240 * p)); c.setAttribute("cy", r1(318 - 20 * p + i * 25)); });
          drawFig(HF.him, livePose(him, t, 1.3), 1);
          const hf = t < T_TURN ? -1 : 1;
          const hp = drawFig(HF.her, livePose(her, t, 0.4), hf);
          HF.bun.setAttribute("cx", r1(hp.head[0] - 25 * hf)); HF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          IT.forEach((e, i) => { const d = DAYS[i]; e.setAttribute("opacity", t > d + 0.3 ? 1 : 0); e.setAttribute("transform", `translate(${ITX[i]} ${TBY})`); });
          key.setAttribute("opacity", t > T_KEY ? 1 : 0); key.setAttribute("transform", `translate(${KEYX} ${TBY})`);
          // door leaf: opens (scaleX) at T_OPEN, closes at T_CLOSE
          const op = win(t, T_OPEN, T_OPEN + 0.35) * (1 - win(t, T_CLOSE - 0.25, T_CLOSE));
          leaf.setAttribute("transform", `translate(${DX} 0) scale(${(1 - 0.85 * op).toFixed(3)} 1)`);
          // bubble
          let si = -1; SAYT.forEach((s, i) => { if (t >= s && t < s + 1.4) si = i; });
          const isWait = t >= T_WAIT && t < T_WAIT + 1.6;
          const txt = isWait ? "...WAIT." : si >= 0 ? SAYS[Math.min(si, 2) === 3 ? 0 : si === 3 ? 0 : si] : "";
          const s0 = isWait ? T_WAIT : si >= 0 ? SAYT[si] : 0;
          bub.setAttribute("opacity", txt ? sm(t, s0, s0 + 0.12).toFixed(3) : 0);
          if (txt) { const w = txt.length * 15.5 + 34; bR.setAttribute("x", r1(-w / 2)); bR.setAttribute("width", r1(w)); bT.textContent = txt.slice(0, Math.floor((t - s0) * 40) + 1); bT.setAttribute("fill", isWait ? "#ff3b30" : "#000"); bub.setAttribute("transform", `translate(${r1(XH + 40 + w / 2 - 30)} ${SEAT - 250})`); }
          // day flashes
          let fl = 0; for (const d of [DAYS[1], DAYS[2], T_ONE]) fl = Math.max(fl, win(t, d - 0.18, d - 0.04) * (1 - win(t, d + 0.02, d + 0.16)));
          flash.setAttribute("opacity", (0.9 * fl).toFixed(3));
          dark.setAttribute("opacity", (0.3 * win(t, T_CLOSE, T_CLOSE + 1.0)).toFixed(3));
          glow.setAttribute("opacity", (0.55 - 0.25 * win(t, T_CLOSE, T_CLOSE + 1)).toFixed(3));
          day.textContent = t < DAYS[1] - 0.04 ? "DAY 1" : t < DAYS[2] - 0.04 ? "DAY 46" : t < T_ONE - 0.04 ? "DAY 312" : "ONE DAY";
          day.style.color = t < T_ONE - 0.04 ? "#c8c8c8" : "#ff6a60";
          // follow note on the door (drops after the slam), tap
          const dq = sm(t, T_TAG, T_TAG + 0.35), tapped = t > T_TAP;
          tag.setAttribute("opacity", t > T_TAG ? 1 : 0);
          const pb = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          tag.setAttribute("transform", `translate(${TAGP[0]} ${r1(lerp(TAGP[1] - 120, TAGP[1], dq * dq))}) rotate(${r1(-8 * (1 - dq) + 3 * Math.sin((t - T_TAG) * 6) * (1 - win(t, T_TAG + 0.3, T_TAG + 1)))}) scale(${(1.4 * pb).toFixed(3)})`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 12 : 15);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          const hq = hold(t, T_TAP - 0.4, T_TAP + 0.5, 0.25);
          hand.setAttribute("opacity", hq.toFixed(3));
          hand.setAttribute("transform", `translate(${r1(TAGP[0] - 4)} ${r1(TAGP[1] + 62 + 50 * (1 - hq) - 8 * win(t, T_TAP - 0.08, T_TAP))}) scale(1.3)`);

          const L1 = "\"THE HIGHWAY'S RIGHT THERE.", L1b = "GO IF YOU WANT.\"", L2 = "HE SAID IT EVERY DAY.", L3 = "UNTIL THE DAY SHE WENT.";
          const ty = (s, t0) => s.slice(0, Math.max(0, Math.floor((t - t0) * 32)));
          E("head").innerHTML = `<div>${ty(L1, 0.05)}&nbsp;</div><div>${ty(L1b, 0.05 + L1.length / 32)}&nbsp;</div><div style="color:#c8c8c8">${ty(L2, 1.6)}&nbsp;</div><div style="color:#ff6a60">${ty(L3, T_H3)}&nbsp;</div>`;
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
