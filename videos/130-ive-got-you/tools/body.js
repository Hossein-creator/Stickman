        // ---------- "i've got you" (viral remake: Aesthetic Asmr "Wife Ke Periods Mein Husband Ne Jo Kiya ❤️", 3.8M): she sits curled up on the couch with cramps and says she's fine. He comes home, sees her, says nothing, goes to the kitchen: brings a hot water bottle and her blanket, then her tea and a chocolate bar, sits down next to her, she leans on his shoulder, heart. FOLLOW: the chocolate wrapper on the table opens to "+ FOLLOW", he taps it → "FOLLOWING ✓". ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const beams = E("beams");
        const roomG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- beats ----------
        const T_IN = 1.6, T_SEE = 2.7, T_K1 = 3.5, T_K1A = 4.4, T_B1 = 5.0, T_P1 = 6.1, T_BLAN = 6.8, T_K2 = 7.6, T_K2A = 8.6, T_POUR = 8.7, T_B2 = 9.4, T_P2 = 10.5, T_CHOC = 11.0, T_SIT = 11.6, T_LEAN = 12.4, T_HEART = 13.0;
        const T_L2 = 14.0, T_L3 = 15.2;
        const T_CTA = 16.2, T_LAB = 16.6, T_TAP = 17.8;
        const SXH = 750, KX = 210, STOP = 400, KNX = 610, SITX = 600;
        const TBL = [500, FL - 112];

        // ---------- living room ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#1c1a20" }, backG);
        for (let x = -600; x < 1600; x += 140) svgEl("path", { d: `M${x} ${FL - 900} L${x} ${FL}`, stroke: "#17151b", "stroke-width": 4 }, roomG);
        // front door (left)
        svgEl("rect", { x: -60, y: FL - 330, width: 140, height: 330, fill: "#3a2a1e", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: 60, cy: FL - 165, r: 7, fill: "#d8c070", stroke: "#000", "stroke-width": 3 }, roomG);
        // kitchen counter + kettle
        svgEl("rect", { x: 140, y: FL - 150, width: 200, height: 150, fill: "#3e3a40", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("rect", { x: 130, y: FL - 162, width: 220, height: 16, fill: "#6a6066", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("rect", { x: 160, y: FL - 400, width: 160, height: 90, fill: "#2e2a30", stroke: "#000", "stroke-width": 5 }, roomG);
        const kettle = svgEl("g", { transform: `translate(300 ${FL - 162})` }, roomG);
        svgEl("path", { d: "M-24 0 L-20 -40 Q0 -50 20 -40 L24 0 Z", fill: "#c8c8d0", stroke: "#000", "stroke-width": 4 }, kettle);
        svgEl("path", { d: "M20 -30 L36 -42", stroke: "#000", "stroke-width": 6, "stroke-linecap": "round" }, kettle);
        const kSteam = [0, 1, 2].map((i) => svgEl("path", { d: `M${36 + i * 6} -48 q8 -14 0 -28 q-8 -14 0 -28`, fill: "none", stroke: "#e8e8f0", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, kettle));
        // window with the moon
        svgEl("rect", { x: 560, y: FL - 470, width: 220, height: 170, fill: "#0b1020", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: 620, cy: FL - 420, r: 22, fill: "#e8e4d8", opacity: 0.8 }, roomG);
        svgEl("path", { d: `M670 ${FL - 470} L670 ${FL - 300} M560 ${FL - 385} L780 ${FL - 385}`, stroke: "#000", "stroke-width": 6 }, roomG);
        // floor lamp (warm)
        svgEl("circle", { cx: 920, cy: FL - 380, r: 300, fill: "url(#fireGlow)", opacity: 0.35 }, roomG);
        svgEl("path", { d: `M920 ${FL} L920 ${FL - 380}`, stroke: "#000", "stroke-width": 10 }, roomG);
        svgEl("path", { d: `M880 ${FL - 380} L960 ${FL - 380} L940 ${FL - 440} L900 ${FL - 440} Z`, fill: "#f2d08a", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("rect", { x: -1400, y: FL - 20, width: 3400, height: 20, fill: "#2a2228", stroke: "#000", "stroke-width": 5 }, roomG);
        // couch
        const couchBack = svgEl("g", {}, roomG);
        svgEl("rect", { x: 520, y: FL - 230, width: 340, height: 120, rx: 18, fill: "#6a4a6a", stroke: "#000", "stroke-width": 6 }, couchBack);
        svgEl("rect", { x: 510, y: FL - 128, width: 360, height: 70, rx: 12, fill: "#7a5a7a", stroke: "#000", "stroke-width": 6 }, couchBack);
        svgEl("rect", { x: 492, y: FL - 170, width: 40, height: 120, rx: 14, fill: "#6a4a6a", stroke: "#000", "stroke-width": 6 }, couchBack);
        svgEl("rect", { x: 848, y: FL - 170, width: 40, height: 120, rx: 14, fill: "#6a4a6a", stroke: "#000", "stroke-width": 6 }, couchBack);
        for (const x of [520, 856]) svgEl("rect", { x, y: FL - 58, width: 14, height: 40, fill: "#2a1e14", stroke: "#000", "stroke-width": 4 }, couchBack);
        // low table in front (drawn in front of the figures)
        const table = svgEl("g", {}, fxG);

        // ---------- figures + props ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const blanket = svgEl("path", { fill: "#b0485a", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round", opacity: 0 }, fxG);
        const blanketL = svgEl("path", { fill: "none", stroke: "#e8c0a0", "stroke-width": 4, opacity: 0 }, fxG);
        const bottle = svgEl("g", { opacity: 0 }, fxG);
        svgEl("rect", { x: -28, y: -20, width: 56, height: 40, rx: 14, fill: "#e0503a", stroke: "#000", "stroke-width": 4 }, bottle);
        svgEl("rect", { x: -8, y: -30, width: 16, height: 12, fill: "#3a3a3a", stroke: "#000", "stroke-width": 3 }, bottle);
        const mug = svgEl("g", { opacity: 0 }, fxG);
        svgEl("path", { d: "M-16 -30 L16 -30 L13 0 L-13 0 Z", fill: "#f2e6d0", stroke: "#000", "stroke-width": 4 }, mug);
        svgEl("path", { d: "M16 -24 Q30 -18 15 -8", fill: "none", stroke: "#000", "stroke-width": 4 }, mug);
        const mSteam = [0, 1].map((i) => svgEl("path", { d: `M${-6 + i * 12} -36 q6 -10 0 -20 q-6 -10 0 -20`, fill: "none", stroke: "#e8e8f0", "stroke-width": 3, "stroke-linecap": "round", opacity: 0.7 }, mug));
        const choc = svgEl("g", { opacity: 0 }, fxG);
        const chocR = svgEl("rect", { x: -34, y: -12, width: 68, height: 24, rx: 3, fill: "#6a3a1e", stroke: "#000", "stroke-width": 4 }, choc);
        svgEl("rect", { x: -34, y: -12, width: 24, height: 24, fill: "#d8c070", stroke: "#000", "stroke-width": 3 }, choc);
        const lab = svgEl("g", { opacity: 0 }, fxG);
        const labR = svgEl("rect", { x: -80, y: -26, width: 160, height: 52, rx: 6, fill: "#3a7bd5", stroke: "#000", "stroke-width": 5 }, lab);
        const labT = svgEl("text", { x: 0, y: 8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 22, fill: "#fff", "text-anchor": "middle" }, lab);
        // table front
        svgEl("rect", { x: TBL[0] - 110, y: TBL[1], width: 220, height: 16, rx: 4, fill: "#5a3e2a", stroke: "#000", "stroke-width": 5 }, table);
        for (const x of [TBL[0] - 96, TBL[0] + 84]) svgEl("rect", { x, y: TBL[1] + 14, width: 12, height: FL - TBL[1] - 30, fill: "#3a2818", stroke: "#000", "stroke-width": 4 }, table);
        fxG.appendChild(mug); fxG.appendChild(choc); fxG.appendChild(lab);
        const pain = Array.from({ length: 3 }, () => svgEl("path", { d: "M0 0 l6 -10 l6 10 l6 -10", fill: "none", stroke: "#ff6a60", "stroke-width": 4, "stroke-linecap": "round", opacity: 0 }, fxG));
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const glow = svgEl("circle", { r: 220, fill: "url(#fireGlow)", opacity: 0 }, roomG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));

        function feetOn(x0, hx, STR, lift) {
          const p = (hx - x0) / STR;
          return [0, 0.5].map((o) => {
            const q = frac(Math.abs(p) + o + 1e-6), d = Math.sign(hx - x0) || 1;
            if (q < 0.5) return [hx + d * STR * (0.25 - q), FL];
            const ss = (q - 0.5) / 0.5;
            return [hx + d * STR * (-0.25 + 0.5 * ease(ss)), FL - Math.sin(Math.PI * ss) * lift];
          });
        }
        const walking = (x0, x, head = 4) => { const ft = feetOn(x0, x, 100, 10), sw = Math.sin((Math.PI * 2 * (x - x0)) / 100); return base({ hx: x, hy: stand + 3 + 3 * Math.abs(sw), torso: 6, head, ax: ft[0][0], ay: ft[0][1], bx: ft[1][0], by: ft[1][1], ash: 4 + 14 * sw, ael: 14, bsh: -4 - 14 * sw, bel: 14 }); };
        const seated = (x, f, torso = 4, head = 0) => base({ hx: x, hy: FL - 132, torso, head, ax: x + 70 * f, ay: FL - 20, bx: x + 56 * f, by: FL - 22 });

        // ---------- his path ----------
        const KEYS = [[0, -160], [T_IN, -160], [T_SEE, STOP], [T_K1, STOP], [T_K1A, KX + 60], [T_B1, KX + 60], [T_P1, KNX], [T_K2, KNX], [T_K2A, KX + 60], [T_B2, KX + 60], [T_P2, KNX], [T_SIT - 0.2, KNX]];
        function himX(s) { for (let i = 1; i < KEYS.length; i++) if (s <= KEYS[i][0]) { const [a, va] = KEYS[i - 1], [b, vb] = KEYS[i]; return lerp(va, vb, clamp((s - a) / (b - a), 0, 1)); } return KNX; }
        const himMoving = (s) => Math.abs(himX(s + 0.03) - himX(s - 0.03)) > 0.6;
        const himF = (s) => { const d = himX(s + 0.05) - himX(s - 0.05); if (Math.abs(d) > 0.5) return Math.sign(d); if (s > T_K1A - 0.1 && s < T_B1 + 0.05) return -1; if (s > T_K2A - 0.1 && s < T_B2 + 0.05) return -1; return 1; };
        const carry1 = (s) => s > T_B1 - 0.3 && s < T_BLAN + 0.2;
        const carry2 = (s) => s > T_B2 - 0.3 && s < T_CHOC + 0.1;
        function himRaw(s) {
          const x = himX(s), f = himF(s);
          let st = himMoving(s) ? walking(-160, x, 4) : standOn(x, f, FL);
          // stops and looks at her
          st.head = lerp(st.head, 10, hold(s, T_SEE - 0.2, T_K1, 0.3));
          // at the counter: reaches for the kettle
          reachTo(st, hold(s, T_K1A, T_B1, 0.2), [290, FL - 190]); reachTo(st, hold(s, T_POUR - 0.1, T_B2, 0.2), [290, FL - 190]);
          // carrying
          if (carry1(s) || carry2(s)) { reachTo(st, 1, [x + 34 * f, FL - 200]); reachTo(st, 1, [x + 20 * f, FL - 184], "b"); }
          // kneels in front of her to place things
          const kn = hold(s, T_P1 - 0.1, T_K2, 0.35) + hold(s, T_P2 - 0.1, T_SIT, 0.35);
          st.hy += 56 * kn; st.torso += 22 * kn;
          if (s > T_P1 - 0.1 && s < T_K2) { const q = sm(s, T_P1, T_BLAN); reachTo(st, kn, [lerp(SXH - 30, SXH + 10, q), FL - 150 - 30 * hold(s, T_BLAN - 0.2, T_K2, 0.2)]); }
          if (s > T_P2 - 0.1 && s < T_SIT) { reachTo(st, kn, s < T_CHOC ? [TBL[0] - 40, TBL[1] - 30] : [TBL[0] + 50, TBL[1] - 20]); }
          // sits next to her, arm around her
          const sk = sm(s, T_SIT, T_SIT + 0.7);
          if (sk > 0) {
            const se = seated(SITX, 1, 8, 6);
            st = mixPose(st, se, sk);
            reachTo(st, sm(s, T_LEAN, T_LEAN + 0.6), [SXH - 10, FL - 250], "b");
            st.head = lerp(st.head, 16, sm(s, T_LEAN, T_LEAN + 0.6));
            reachTo(st, hold(s, T_TAP - 0.55, T_TAP + 0.4, 0.3), [TBL[0] + 40, TBL[1] - 46 + 8 * win(s, T_TAP - 0.1, T_TAP)], "a");
          }
          return st;
        }
        function herRaw(s) {
          // curled up: hunched, arms around her belly, slow rocking; eases as he cares for her
          const relax = sm(s, T_P1, T_HEART);
          const rock = (1 - relax) * 4 * Math.sin(s * 2.4);
          const st = seated(SXH, -1, lerp(30, 6, relax) + rock, lerp(26, 6, relax));
          reachTo(st, 1 - sm(s, T_LEAN, T_LEAN + 0.4), [SXH - 34, FL - 160]); reachTo(st, 1 - sm(s, T_LEAN, T_LEAN + 0.4), [SXH - 20, FL - 150], "b");
          st.head = lerp(st.head, -10, hold(s, T_SEE - 0.1, T_K1, 0.3) * 0.6);
          // leans on his shoulder
          const ln = sm(s, T_LEAN, T_LEAN + 0.6);
          st.torso = lerp(st.torso, 26, ln); st.head = lerp(st.head, 26, ln); st.hx -= 10 * ln;
          if (ln > 0) { reachTo(st, ln, [SXH - 40, FL - 150]); reachTo(st, ln, [SXH - 30, FL - 140], "b"); }
          return st;
        }

        // ---------- HTML overlays ----------
        const cap = document.createElement("div"); cap.id = "cap";
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:330px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:560px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);
        function slamHTML(txt, t0, t, red) {
          return txt.split(" ").map((w, i) => {
            const q = clamp((t - t0 - i * 0.09) / 0.2, 0, 1);
            if (q <= 0) return `<span class="w" style="opacity:0">${w}</span>`;
            return `<span class="w" style="transform:scale(${lerp(1.8, 1, backOut(q)).toFixed(3)});filter:blur(${((1 - q) * 5).toFixed(1)}px);${red !== undefined && i === red ? "color:#ff3b30;" : ""}">${w}</span>`;
          }).join("");
        }
        const CAPS = [[0.2, "CRAMPS. AGAIN.", 0], [T_SEE, "HE SEES IT."], [T_K1 + 0.2, "HE DOESN'T ASK."], [T_P1, "HOT WATER BOTTLE."], [T_BLAN, "HER BLANKET."], [T_P2, "HER TEA."], [T_CHOC, "HER CHOCOLATE."], [T_LEAN, "AND HIS SHOULDER.", 2]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";

        function camAt(s) {
          let cx = 560, cy = 400, z = 1.3;
          if (s < T_IN) { cx = 660; z = lerp(1.6, 1.5, s / T_IN); cy = 420; }
          else if (s < T_LEAN) { cx = lerp(660, 520, sm(s, T_IN, T_SEE)); z = lerp(1.5, 1.3, sm(s, T_IN, T_SEE)); cx = lerp(cx, 620, sm(s, T_P2, T_SIT)); z = lerp(z, 1.5, sm(s, T_P2, T_LEAN)); }
          else if (s < T_CTA) { cx = 620; z = lerp(1.5, 1.65, sm(s, T_LEAN, T_CTA)); cy = 410; }
          else { cx = lerp(620, 580, sm(s, T_CTA, T_LAB)); z = lerp(1.65, 1.9, sm(s, T_CTA, T_LAB + 0.4)); cy = lerp(410, FL - 230, sm(s, T_CTA, T_LAB)); }
          return [z, cx, cy];
        }

        function render(t) {
          const s = t, c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const hf = himF(s);
          const mp = drawFig(him, livePose(himRaw, s, 0.3), hf);
          const hp = drawFig(her, livePose(herRaw, s, 1.4), -1);
          bun.setAttribute("cx", r1(hp.head[0] + 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          // kettle steam
          kSteam.forEach((e, i) => { const on = hold(s, T_K1A - 0.2, T_B1, 0.3) + hold(s, T_K2A - 0.2, T_B2, 0.3); e.setAttribute("opacity", (0.7 * on * (0.5 + 0.5 * Math.sin(s * 6 + i * 2))).toFixed(3)); });
          // pain marks near her belly (fade as she relaxes)
          const pk = 1 - sm(s, T_P1, T_P2);
          pain.forEach((e, i) => { const q = frac(s * 0.9 + i / 3); e.setAttribute("opacity", (pk * (1 - q) * 0.9).toFixed(3)); e.setAttribute("transform", `translate(${r1(SXH + 24 + 10 * i)} ${r1(FL - 200 - 30 * q - 18 * i)})`); });
          // items
          const h0 = mp.hands[0];
          const bAt = carry1(s) && s < T_P1 + 0.3 ? [h0[0], h0[1] + 6] : [lerp(h0[0], SXH - 26, sm(s, T_P1, T_P1 + 0.3)), lerp(h0[1], FL - 150, sm(s, T_P1, T_P1 + 0.3))];
          const bOn = s > T_B1 - 0.3;
          bottle.setAttribute("opacity", bOn && s < T_LEAN + 0.2 ? 1 : 0);
          bottle.setAttribute("transform", `translate(${r1(s > T_P1 + 0.3 ? SXH - 26 : bAt[0])} ${r1(s > T_P1 + 0.3 ? FL - 150 : bAt[1])})`);
          const bk = sm(s, T_BLAN, T_BLAN + 0.6);
          const bd = `M${SXH - 100} ${FL - 168} Q${SXH - 40} ${FL - 186} ${SXH + 30} ${FL - 172} L${SXH + 24} ${r1(FL - 168 + 120 * bk)} Q${SXH - 40} ${r1(FL - 150 + 120 * bk)} ${SXH - 112} ${r1(FL - 160 + 120 * bk)} Z`;
          blanket.setAttribute("d", bd); blanket.setAttribute("opacity", bk > 0.01 ? 1 : 0);
          blanketL.setAttribute("d", `M${SXH - 104} ${r1(FL - 168 + 100 * bk)} L${SXH + 26} ${r1(FL - 168 + 100 * bk)} M${SXH - 50} ${FL - 178} L${SXH - 52} ${r1(FL - 156 + 110 * bk)}`); blanketL.setAttribute("opacity", bk > 0.3 ? 0.6 : 0);
          if (carry1(s) && s < T_BLAN) { blanket.setAttribute("opacity", 1); blanket.setAttribute("d", `M${r1(mp.hands[1][0] - 40)} ${r1(mp.hands[1][1] - 6)} L${r1(mp.hands[1][0] + 40)} ${r1(mp.hands[1][1] - 6)} L${r1(mp.hands[1][0] + 40)} ${r1(mp.hands[1][1] + 30)} L${r1(mp.hands[1][0] - 40)} ${r1(mp.hands[1][1] + 30)} Z`); }
          const mugAt = carry2(s) && s < T_P2 + 0.3 ? [h0[0], h0[1] + 4] : [TBL[0] - 40, TBL[1]];
          mug.setAttribute("opacity", s > T_B2 - 0.3 ? 1 : 0); mug.setAttribute("transform", `translate(${r1(mugAt[0])} ${r1(mugAt[1])})`);
          mSteam.forEach((e, i) => e.setAttribute("opacity", (0.6 * (0.5 + 0.5 * Math.sin(s * 5 + i * 2))).toFixed(3)));
          const h1 = mp.hands[1];
          const chAt = carry2(s) && s < T_CHOC ? [h1[0], h1[1] + 4] : [TBL[0] + 50, TBL[1] - 12];
          choc.setAttribute("opacity", s > T_B2 - 0.3 ? 1 - sm(s, T_LAB, T_LAB + 0.2) : 0); choc.setAttribute("transform", `translate(${r1(chAt[0])} ${r1(chAt[1])})`);
          // FOLLOW: the wrapper opens into a label
          const lq = sm(s, T_LAB, T_LAB + 0.5), tapped = s > T_TAP;
          const bump = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          const LX = TBL[0] + 50, LY = TBL[1] - 40;
          lab.setAttribute("opacity", lq.toFixed(3)); lab.setAttribute("transform", `translate(${LX} ${r1(lerp(TBL[1] - 12, LY, lq))}) scale(${(lerp(0.45, 1, backOut(lq)) * bump).toFixed(3)})`);
          labR.setAttribute("fill", tapped ? "#ff3b30" : "#3a7bd5");
          labT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; labT.setAttribute("font-size", tapped ? 19 : 22);
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(LX + Math.cos(aa) * 120 * Math.sqrt(q))} ${r1(LY + Math.sin(aa) * 80 * Math.sqrt(q))}) scale(${(0.5 - 0.2 * q).toFixed(2)})`); });
          // heart over them
          const hq = sm(s, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(s, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${(SITX + SXH) / 2} ${r1(FL - 420 - 10 * hq)}) scale(${(backOut(hq) * 1.6).toFixed(3)})`);
          glow.setAttribute("cx", (SITX + SXH) / 2); glow.setAttribute("cy", FL - 260); glow.setAttribute("opacity", (0.5 * sm(s, T_LEAN, T_LEAN + 0.8)).toFixed(3));

          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          const L2 = "HE DIDN'T SAY \"IT'S JUST CRAMPS.\"", L3 = "HE SAID \"I'VE GOT YOU.\"";
          E("head").innerHTML = `<div>SHE SAID: "I'M FINE."</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 28)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 28)))}&nbsp;</div>`;
          const TT = "BE THE ONE WHO KNOWS WITHOUT ASKING.";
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
