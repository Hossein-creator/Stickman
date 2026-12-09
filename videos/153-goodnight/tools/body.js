        // ---------- "goodnight" (ONE-SIDED LOVE, format 2, she loves, he ignores): two bedrooms side by side at night, a wall between them, both sit on their beds with phones. DAY 1 she sends "goodnight ♥", it flies through the wall to him, he smiles and sends "goodnight ♥♥" back, a heart pops over her. DAY 30 she sends it, he reads it and answers "k". DAY 90 she sends it, he puts his phone face down and turns away, "SEEN"; her heart cracks and shatters. DAY 365 his room is empty and dark; she still sends "goodnight ♥", it lands on his empty bed, "DELIVERED". FOLLOW: a new bubble pops up over her phone "+ FOLLOW", she taps it → red "FOLLOWING ✓". ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const roomG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const HX = 380, MX = 740, WX = 560, SEATY = FL - 126, BEDT = FL - 120, NSH = 500, NSM = 620;
        const C = [0, 5.5, 11.0, 16.5];
        const S1 = 0.8, T_READ1 = 2.5, R1 = 3.1, T_HAPPY = 4.6;
        const S2 = 6.2, T_READ2 = 7.9, R2 = 8.9, T_C1 = 10.5;
        const S3 = 11.6, T_DOWN3 = 13.3, T_SEEN = 13.8, T_C2 = 14.0, T_C3 = 15.0, T_SHAT = 15.8;
        const S4 = 17.6, T_DELIV = 19.4, T_LOOK = 20.2, T_DROP = 21.8;
        const T_L2 = 23.0, T_L3 = 24.1;
        const T_CTA = 25.2, T_SIG = 25.7, T_TAP = 26.9;
        const chap = (s) => (s < C[1] ? 0 : s < C[2] ? 1 : s < C[3] ? 2 : 3);
        // bubbles: [send time, from her?, text, color]
        const BUB = [[S1, 1, "goodnight ♥", "#4a8cff"], [R1, 0, "goodnight ♥♥", "#e0e0e6"], [S2, 1, "goodnight ♥", "#4a8cff"], [R2, 0, "k", "#e0e0e6"], [S3, 1, "goodnight ♥", "#4a8cff"], [S4, 1, "goodnight ♥", "#4a8cff"]];
        const TYPE = 0.7, POP = 0.25, FLY = 0.8;

        // ---------- rooms ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#141824" }, backG);
        const lampHer = svgEl("circle", { cx: NSH, cy: FL - 150, r: 260, fill: "url(#fireGlow)", opacity: 0.35 }, roomG);
        const lampHim = svgEl("circle", { cx: NSM, cy: FL - 150, r: 260, fill: "url(#fireGlow)", opacity: 0.3 }, roomG);
        for (const [wx, col] of [[250, "#1e2a48"], [850, "#1e2a48"]]) {
          svgEl("rect", { x: wx - 70, y: FL - 400, width: 140, height: 120, fill: col, stroke: "#000", "stroke-width": 6 }, roomG);
          svgEl("path", { d: `M${wx} ${FL - 400} L${wx} ${FL - 280} M${wx - 70} ${FL - 340} L${wx + 70} ${FL - 340}`, stroke: "#000", "stroke-width": 5 }, roomG);
          svgEl("circle", { cx: wx + 36, cy: FL - 372, r: 13, fill: "#f4ecd0" }, roomG);
        }
        // beds
        for (const [x0, x1, pil] of [[180, 410, 210], [710, 940, 910]]) {
          svgEl("rect", { x: x0, y: BEDT, width: x1 - x0, height: FL - BEDT, rx: 6, fill: "#3a3550", stroke: "#000", "stroke-width": 6 }, roomG);
          svgEl("rect", { x: x0 - 6, y: BEDT - 6, width: x1 - x0 + 12, height: 26, rx: 8, fill: x0 < WX ? "#e8b8c8" : "#a8b8d8", stroke: "#000", "stroke-width": 5 }, roomG);
          svgEl("rect", { x: pil - 34, y: BEDT - 34, width: 68, height: 30, rx: 12, fill: "#f0f0f4", stroke: "#000", "stroke-width": 5 }, roomG);
        }
        // nightstands + lamps
        for (const x of [NSH, NSM]) {
          svgEl("rect", { x: x - 26, y: FL - 96, width: 52, height: 96, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, roomG);
          svgEl("path", { d: `M${x} ${FL - 96} L${x} ${FL - 130}`, stroke: "#000", "stroke-width": 5 }, roomG);
        }
        const shadeH = svgEl("path", { d: `M${NSH - 24} ${FL - 130} L${NSH + 24} ${FL - 130} L${NSH + 14} ${FL - 162} L${NSH - 14} ${FL - 162} Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, roomG);
        const shadeM = svgEl("path", { d: `M${NSM - 24} ${FL - 130} L${NSM + 24} ${FL - 130} L${NSM + 14} ${FL - 162} L${NSM - 14} ${FL - 162} Z`, fill: "#f6dca0", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round" }, roomG);
        // dividing wall
        svgEl("rect", { x: WX - 14, y: FL - 900, width: 28, height: 900, fill: "#0c0e16", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("rect", { x: -1400, y: FL - 6, width: 3400, height: 6, fill: "#22202a" }, roomG);
        const himDark = svgEl("rect", { x: WX + 14, y: FL - 900, width: 1400, height: 900, fill: "#03050a", opacity: 0 }, roomG);
        const cold = svgEl("rect", { x: -1400, y: -1400, width: 3400, height: 3400, fill: "#0c1428", opacity: 0 }, backG);

        // ---------- figures + props ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const mkPhone = () => { const g = svgEl("g", {}, fxG); const gl = svgEl("circle", { r: 55, fill: "url(#phoneGlow2)", opacity: 0.7 }, g); const r = svgEl("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 3 }, g); return { g, gl, r }; };
        const phH = mkPhone(), phM = mkPhone();
        const mkBubble = (txt, col) => {
          const g = svgEl("g", { opacity: 0 }, fxG);
          const w = txt.length * 11 + 30;
          svgEl("path", { d: `M${-w / 2 + 16} 16 L${-w / 2 + 8} 28 L${-w / 2 + 28} 16`, fill: col, stroke: "#000", "stroke-width": 3, "stroke-linejoin": "round" }, g);
          svgEl("rect", { x: -w / 2, y: -17, width: w, height: 34, rx: 17, fill: col, stroke: "#000", "stroke-width": 3.5 }, g);
          const tx = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 17, fill: col === "#4a8cff" ? "#fff" : "#222", "text-anchor": "middle" }, g);
          tx.textContent = txt;
          return g;
        };
        const bubs = BUB.map((b) => mkBubble(b[2], b[3]));
        const status = svgEl("text", { "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 14, fill: "#9aa0b0", "text-anchor": "middle", opacity: 0, "letter-spacing": "2" }, fxG);
        const dots = svgEl("g", { opacity: 0 }, fxG);
        svgEl("rect", { x: -30, y: -15, width: 60, height: 30, rx: 15, fill: "#e0e0e6", stroke: "#000", "stroke-width": 3 }, dots);
        const dd = [0, 1, 2].map((i) => svgEl("circle", { cx: -14 + 14 * i, cy: 0, r: 4, fill: "#666" }, dots));
        // FOLLOW bubble
        const fb = svgEl("g", { opacity: 0 }, fxG);
        const fR = svgEl("rect", { x: -66, y: -19, width: 132, height: 38, rx: 19, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3.5 }, fb);
        const fT = svgEl("text", { x: 0, y: 6, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 18, fill: "#ff3b30", "text-anchor": "middle" }, fb);
        fT.textContent = "+ FOLLOW";
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        const hm = svgEl("g", { opacity: 0 }, fxG);
        svgEl("circle", { r: 60, fill: "url(#fireGlow)", opacity: 0.5 }, hm);
        const hmH = svgEl("path", { d: HEART, fill: "#ff3b30", stroke: "#000", "stroke-width": 5 }, hm);
        const cracks = ["M-2 -34 L6 -20 L-4 -8", "M-4 -8 L8 4 L-2 16", "M-2 16 L4 28 M-30 -30 L-18 -18 L-26 -6 M28 -28 L18 -14 L26 -2"].map((d) => svgEl("path", { d, fill: "none", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, hm));
        const shards = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: ["M0 0 L-20 -16 L-6 -24 Z", "M0 0 L18 -18 L6 -26 Z", "M0 0 L-22 8 L-12 18 Z", "M0 0 L20 8 L10 20 Z", "M0 0 L-8 18 L6 22 Z", "M0 0 L-4 -20 L12 -14 Z"][i], fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const smile = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));

        const sitAt = (x, f) => base({ hx: x, hy: SEATY, torso: 6, head: 4, ax: x + 74 * f, ay: FL, bx: x + 56 * f, by: FL });
        const typing = (s, t0) => hold(s, t0 - TYPE, t0, 0.15);
        // ---------- her ----------
        function herRaw(s) {
          const ch = chap(s), st = sitAt(HX, 1);
          let ty = 0; for (const b of BUB) if (b[1]) ty = Math.max(ty, typing(s, b[0]));
          reachTo(st, 1, [HX + 46, SEATY - 76 + 2 * Math.sin(s * 34) * ty], "b");
          reachTo(st, ty, [HX + 44, SEATY - 70 + 3 * Math.sin(s * 41)]);
          st.head = 20;
          // waiting: looks up at the wall
          const wt = ch === 0 ? hold(s, S1 + 0.3, R1 + 0.6, 0.3) : ch === 1 ? hold(s, S2 + 0.3, R2 + 0.6, 0.3) : ch === 2 ? hold(s, S3 + 0.3, T_C3, 0.3) : hold(s, S4 + 0.3, T_DROP, 0.4);
          st.head = lerp(st.head, -6, wt);
          st.head = lerp(st.head, -12, hold(s, T_HAPPY - 0.3, C[1] - 0.2, 0.3));
          if (ch === 2) st.head = lerp(st.head, 30, win(s, T_SHAT, T_SHAT + 0.6));
          if (ch === 3) {
            const dk = win(s, T_DROP, T_DROP + 0.6) * (1 - win(s, T_CTA, T_CTA + 0.4)); st.head = lerp(st.head, 32, dk); reachTo(st, dk, [HX + 30, SEATY - 20], "b");
            const tp = hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25); reachTo(st, tp, [FBP[0] - 40, FBP[1] + 8 + 4 * win(s, T_TAP - 0.08, T_TAP)]); st.torso += 6 * tp;
          }
          return st;
        }
        // ---------- him ----------
        const himF = (s) => (chap(s) === 2 && s > T_DOWN3 + 0.4 ? 1 : -1);
        function himRaw(s) {
          const ch = chap(s), f = himF(s), st = sitAt(MX, f);
          let ty = 0; for (const b of BUB) if (!b[1]) ty = Math.max(ty, typing(s, b[0]));
          st.head = 20;
          if (ch === 2) {
            const dn = sm(s, T_DOWN3 - 0.4, T_DOWN3);
            reachTo(st, s < T_DOWN3 + 0.3 ? 1 : 1 - sm(s, T_DOWN3 + 0.3, T_DOWN3 + 0.6), lerp(SEATY - 76, FL - 96, dn) === 0 ? [0, 0] : [lerp(MX - 46, NSM + 4, dn), lerp(SEATY - 76, FL - 104, dn)], "b");
            st.head = lerp(st.head, 8, win(s, T_DOWN3 + 0.3, T_DOWN3 + 0.8));
          } else {
            reachTo(st, 1, [MX - 46, SEATY - 76 + 2 * Math.sin(s * 34) * ty], "b");
            reachTo(st, ty, [MX - 44, SEATY - 70 + 3 * Math.sin(s * 41)]);
          }
          if (ch === 0) st.head = lerp(st.head, -10, hold(s, T_READ1, R1 - 0.6, 0.3));
          return st;
        }

        // ---------- HTML overlays ----------
        const tag = document.createElement("div");
        tag.style.cssText = "position:absolute;left:120px;top:1500px;font-family:HFMono,monospace;font-weight:700;font-size:30px;letter-spacing:0.18em;color:#ff6a60";
        E("stage").appendChild(tag);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:320px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const cut = document.createElement("div");
        cut.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(cut);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:60px;width:960px;top:440px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.1em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const FBP = [HX + 155, SEATY - 165];
        function camAt(s) {
          const ch = chap(s);
          let cx = WX, cy = 430, z = 1.85;
          if (ch === 0) z = lerp(1.82, 1.9, s / C[1]);
          if (ch === 1) z = lerp(1.85, 1.95, (s - C[1]) / 5.5);
          if (ch === 2) { const q = sm(s, T_C2, T_SHAT + 0.3); z = lerp(1.9, 2.15, q); cx = lerp(WX, 500, q); }
          if (ch === 3) {
            if (s < T_CTA) { const q = sm(s, T_LOOK, T_DROP + 0.5); z = lerp(1.85, 2.05, q); cx = lerp(WX, 520, q); }
            else { const q = sm(s, T_CTA, T_SIG + 0.3); z = lerp(2.05, 2.8, q); cx = lerp(520, FBP[0] - 40, q); cy = lerp(430, FBP[1] + 60, q); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "SHE SAID GOODNIGHT."], [R1 + 0.4, "HE SAID IT BACK.", 3], [C[1] + 0.3, "SHE SAID GOODNIGHT."], [R2 + 0.9, "HE SAID \"K\".", 2], [C[2] + 0.3, "SHE SAID GOODNIGHT."], [T_SEEN, "HE LEFT HER ON SEEN.", 4], [C[3] + 0.3, "SHE STILL SAYS IT."], [T_DELIV + 0.3, "NOBODY SAYS IT BACK.", 0]];
        const TAGS = ["DAY 1", "DAY 30", "DAY 90", "DAY 365"];
        function slamHTML(txt, t0, t, red) {
          return txt.split(" ").map((w, i) => {
            const q = clamp((t - t0 - i * 0.09) / 0.2, 0, 1);
            if (q <= 0) return `<span class="w" style="opacity:0">${w}</span>`;
            return `<span class="w" style="transform:scale(${lerp(1.8, 1, backOut(q)).toFixed(3)});filter:blur(${((1 - q) * 5).toFixed(1)}px);${red !== undefined && i === red ? "color:#ff3b30;" : ""}">${w}</span>`;
          }).join("");
        }
        const LIGHT = [1, 0.82, 0.66, 0.52, 0.38];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";
        const EMPTYP = [735, BEDT - 80];

        function render(t) {
          const s = t, ch = chap(s);
          const hp = drawFig(her, livePose(herRaw, s, 1.4), 1);
          bun.setAttribute("cx", r1(hp.head[0] - 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const himOn = ch < 3;
          const mp = drawFig(him, livePose(himRaw, s, 0.3), himF(s));
          him.g.setAttribute("opacity", himOn ? 1 : 0);
          // phones
          const pH = hp.hands[1];
          phH.g.setAttribute("transform", `translate(${r1(pH[0])} ${r1(pH[1] - 4)})`);
          phH.gl.setAttribute("opacity", ch === 3 && s > T_DROP + 0.5 && s < T_CTA ? 0.25 : (0.6 + 0.12 * Math.sin(s * 5)).toFixed(3));
          let pM = mp.hands[1], down = false;
          if (ch === 2 && s > T_DOWN3) { pM = [NSM + 4, FL - 102]; down = true; }
          let buzz = 0; for (const b of BUB) if (b[1]) { const la = b[0] + POP + 0.4 + FLY; if (s > la && s < la + 0.4) buzz = 3 * Math.sin((s - la) * 90); }
          phM.g.setAttribute("opacity", himOn ? 1 : 0);
          phM.g.setAttribute("transform", `translate(${r1(pM[0] + buzz)} ${r1(pM[1] - 4)}) rotate(${down ? 90 : 0})`);
          phM.r.setAttribute("fill", down ? "#222" : "#bfe0ff"); phM.gl.setAttribute("opacity", down ? 0 : 0.6);
          // bubbles: pop over the sender's phone, fly over to the other one
          BUB.forEach((b, i) => {
            const g = bubs[i], from = b[1] ? [pH[0] + 30, pH[1] - 62] : [pM[0] - 30, pM[1] - 62];
            const to = b[1] ? (b[0] === S4 ? EMPTYP : [pM[0] - 30, pM[1] - 62]) : [pH[0] + 30, pH[1] - 62];
            if (b[1] && b[0] === S3) to[1] = Math.min(to[1], FL - 250);
            const tp = s - b[0];
            if (tp < 0 || tp > POP + 0.4 + FLY + 1.3) { g.setAttribute("opacity", 0); return; }
            const pq = clamp(tp / POP, 0, 1), fq = sm(tp, POP + 0.4, POP + 0.4 + FLY), oq = 1 - sm(tp, POP + 0.4 + FLY + 0.9, POP + 0.4 + FLY + 1.3);
            const x = lerp(from[0], to[0], fq), y = lerp(from[1], to[1], fq) - 90 * Math.sin(Math.PI * fq);
            g.setAttribute("opacity", oq.toFixed(3));
            g.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) scale(${(backOut(pq) * (1 - 0.15 * Math.sin(Math.PI * fq))).toFixed(3)})`);
          });
          // typing dots on his side before his replies
          let dq = 0; for (const b of BUB) if (!b[1]) dq = Math.max(dq, hold(s, b[0] - TYPE, b[0], 0.1));
          dots.setAttribute("opacity", himOn ? dq : 0); dots.setAttribute("transform", `translate(${r1(pM[0] - 20)} ${r1(pM[1] - 112)})`);
          dd.forEach((d, i) => d.setAttribute("cy", r1(-4 * Math.max(0, Math.sin(s * 9 - i)))));
          // status line under her side
          let st = "", sq = 0;
          if (ch === 2) { st = "SEEN"; sq = sm(s, T_SEEN, T_SEEN + 0.2); }
          if (ch === 3) { st = "DELIVERED"; sq = sm(s, T_DELIV, T_DELIV + 0.2) * (1 - sm(s, T_CTA, T_CTA + 0.3)); }
          status.textContent = st; status.setAttribute("opacity", sq.toFixed(3)); status.setAttribute("x", r1(pH[0] + 40)); status.setAttribute("y", r1(pH[1] - 40));
          // FOLLOW bubble
          const fl = sm(s, T_SIG - 0.2, T_SIG + 0.15), tapped = s > T_TAP;
          const pb = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          fb.setAttribute("opacity", fl.toFixed(3)); fb.setAttribute("transform", `translate(${FBP[0]} ${FBP[1]}) scale(${(backOut(fl) * pb).toFixed(3)})`);
          fT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; fT.setAttribute("font-size", tapped ? 15 : 18);
          fR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); fT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(FBP[0] + Math.cos(aa) * 110 * Math.sqrt(q))} ${r1(FBP[1] + Math.sin(aa) * 70 * Math.sqrt(q))}) scale(${(0.45 - 0.15 * q).toFixed(2)})`); });

          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const sq2 = hold(s, T_HAPPY, T_HAPPY + 0.9, 0.2);
          smile.setAttribute("opacity", sq2.toFixed(3)); smile.setAttribute("transform", `translate(${r1(hp.head[0])} ${r1(hp.head[1] - 70 - 30 * (s - T_HAPPY))}) scale(${(0.9 * backOut(sq2)).toFixed(3)})`);
          // heart meter above her
          const shat = s > T_SHAT;
          hm.setAttribute("opacity", s > 0.3 && !shat ? 1 : 0);
          const jolt = [T_C1, T_C2, T_C3].reduce((j, tc) => j + (s > tc && s < tc + 0.25 ? 6 * Math.sin((s - tc) * 80) * (1 - (s - tc) / 0.25) : 0), 0);
          hm.setAttribute("transform", `translate(${r1(hp.head[0] + jolt)} ${r1(hp.head[1] - 100)}) scale(0.6)`);
          cracks.forEach((e, i) => e.setAttribute("opacity", s > [T_C1, T_C2, T_C3][i] ? 1 : 0));
          const lvl = (s > T_C1 ? 1 : 0) + (s > T_C2 ? 1 : 0) + (s > T_C3 ? 1 : 0) + (s > T_SHAT ? 1 : 0);
          hmH.setAttribute("fill", ["#ff3b30", "#e8332a", "#c42c26", "#9e2622", "#9e2622"][lvl]);
          her.g.style.filter = `brightness(${LIGHT[lvl].toFixed(3)})`;
          const shX = hp.head[0], shY = hp.head[1] - 100;
          shards.forEach((e, i) => { const q = clamp((s - T_SHAT) / 1.2, 0, 1), aa = (i / 6) * Math.PI * 2 + 0.4; const sx = shX + 70 * Math.cos(aa) * q, sy = shY + (-60 * Math.sin(aa) - 30) * q + 420 * q * q; e.setAttribute("opacity", shat && q < 1 && ch === 2 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          cold.setAttribute("opacity", (0.06 * ch + 0.1 * (ch === 3 ? 1 : 0)).toFixed(3));
          himDark.setAttribute("opacity", ch === 3 ? 0.55 : 0);
          lampHim.setAttribute("opacity", ch === 3 ? 0 : 0.3); shadeM.setAttribute("fill", ch === 3 ? "#3a3630" : "#f6dca0");

          tag.textContent = s < T_L2 - 0.2 ? TAGS[ch].slice(0, Math.floor((s - C[ch]) * 20) + 1) : "";
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          let cf = 0; for (const cc of [C[1], C[2], C[3]]) cf = Math.max(cf, 1 - Math.abs(s - cc) / 0.14);
          cut.style.opacity = clamp(cf, 0, 1).toFixed(3);
          const L2 = "HE STOPPED SAYING IT BACK.", L3 = "SHE NEVER STOPPED SENDING IT.";
          E("head").innerHTML = `<div>SHE SAID GOODNIGHT EVERY NIGHT.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "SAY IT TO SOMEONE WHO SAYS IT BACK.";
          tom.textContent = TT.slice(0, Math.max(0, Math.floor((s - T_TAP - 0.3) * 30)));
          fade.style.opacity = win(s, DUR - 0.4, DUR - 0.02).toFixed(3);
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
