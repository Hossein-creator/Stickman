        // ---------- "she walked" (viral remake of Happily "Groom Cries As Paralyzed Bride Walks Down Aisle At Wedding", 2.1M): wedding aisle at night, fairy lights. The bride sits in a wheelchair at the start of the aisle, the groom waits under the arch. "DOCTORS SAID: NEVER AGAIN." She pushes herself up and stands. She walks, step by step, wobbly; she stumbles, he rushes forward, she lifts her hand: stop. She keeps going. He can't stop crying. She reaches him, he catches her, hug, heart, petals. FOLLOW: the "JUST MARRIED" sign on the arch flips to "+ FOLLOW", he taps it → red "FOLLOWING ✓". ----------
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

        // ---------- layout + beats ----------
        const WX = 170, GX0 = 975, AX0 = 800, AX1 = 1090, ATOP = FL - 450, SIGNX = 945, SIGNY = FL - 405, SEATY = FL - 128;
        const T_PUSH = 2.6, T_UP = 3.4, T_STOOD = 4.4, T_W1 = 5.2, T_FALL = 8.0, T_RUSH = 8.25, T_STOP = 8.6, T_W2 = 9.4;
        const T_CRY = 10.4, T_ARR = 12.9, T_HUG = 13.4, T_HEART = 14.0;
        const T_L2 = 14.8, T_L3 = 15.8, T_CTA = 16.8, T_SIG = 17.2, T_TAP = 18.4;
        const brideX = (s) => { if (s < T_W1) return WX + 18; if (s < T_FALL) return lerp(WX + 18, 520, (s - T_W1) / (T_FALL - T_W1)); if (s < T_W2) return 520 + 10 * sm(s, T_FALL, T_FALL + 0.3); if (s < T_ARR) return lerp(530, 885, (s - T_W2) / (T_ARR - T_W2)); return 885 + 12 * sm(s, T_HUG - 0.2, T_HUG + 0.3); };
        const groomX = (s) => GX0 - 70 * sm(s, T_RUSH, T_STOP) + 50 * sm(s, T_STOP + 0.3, T_W2 + 0.4) - 25 * sm(s, T_ARR - 0.4, T_HUG);

        // ---------- venue ----------
        svgEl("polygon", { points: `-1400,${FL - 1000} 3000,${FL - 1000} 3000,${FL} -1400,${FL}`, fill: "#0b0c14", opacity: 1 }, backG);
        // fairy lights strings
        for (let k = 0; k < 3; k++) {
          const y0 = FL - 620 + k * 70, pts = [];
          for (let x = -300; x <= 1500; x += 20) pts.push([x, y0 + 40 * Math.sin((x + k * 90) / 140) ** 2]);
          svgEl("path", { d: "M" + pts.map((p) => `${p[0]} ${r1(p[1])}`).join(" L"), fill: "none", stroke: "#2a2a30", "stroke-width": 3 }, backG);
          pts.forEach((p, i) => { if (i % 4 === 0) svgEl("circle", { cx: p[0], cy: r1(p[1] + 6), r: 6, fill: "#ffd88a", opacity: 0.85 }, backG); });
        }
        // guests (back rows, smaller, behind the aisle)
        const guests = [];
        for (let i = 0; i < 9; i++) {
          const gx = 250 + i * 70;
          const g = svgEl("g", { transform: `translate(${gx} ${FL - 70}) scale(0.62)` }, backG);
          svgEl("rect", { x: -26, y: -150, width: 52, height: 150, rx: 18, fill: "#22232c", stroke: "#000", "stroke-width": 5 }, g);
          const hd = svgEl("circle", { cx: 0, cy: -182, r: 28, fill: "#2a2b34", stroke: "#000", "stroke-width": 5 }, g);
          guests.push([gx, hd]);
        }
        svgEl("rect", { x: 200, y: FL - 74, width: 680, height: 12, fill: "#3a2c22", stroke: "#000", "stroke-width": 4 }, backG);
        // aisle runner + petals on it
        svgEl("rect", { x: WX - 60, y: FL - 8, width: 1000, height: 10, fill: "#e8e0d0", opacity: 0.85 }, roomG);
        for (let i = 0; i < 26; i++) svgEl("ellipse", { cx: WX + i * 36 + (i % 3) * 7, cy: FL - 4, rx: 6, ry: 3, fill: "#ff6a7a", opacity: 0.8 }, roomG);
        // arch with flowers + sign
        const archP = `M${AX0} ${FL} L${AX0} ${ATOP + 120} Q${AX0} ${ATOP} ${(AX0 + AX1) / 2} ${ATOP} Q${AX1} ${ATOP} ${AX1} ${ATOP + 120} L${AX1} ${FL}`;
        svgEl("path", { d: archP, fill: "none", stroke: "#000", "stroke-width": 26 }, roomG);
        svgEl("path", { d: archP, fill: "none", stroke: "#e8e2d4", "stroke-width": 14 }, roomG);
        for (let i = 0; i < 14; i++) { const a = Math.PI * (i / 13); const x = (AX0 + AX1) / 2 - Math.cos(a) * 145, y = ATOP + 120 - Math.sin(a) * 120; svgEl("circle", { cx: r1(x), cy: r1(y), r: 13, fill: i % 3 ? "#ff8a9a" : "#ffffff", stroke: "#000", "stroke-width": 3 }, roomG); }
        svgEl("polygon", { points: `${AX0 + 30},${ATOP + 20} ${AX1 - 30},${ATOP + 20} ${AX1 + 160},${FL} ${AX0 - 160},${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.25 }, beams);
        const sign = svgEl("g", {}, roomG);
        svgEl("path", { d: `M-60 -28 L-40 ${ATOP - SIGNY + 4} M60 -28 L40 ${ATOP - SIGNY + 4}`, stroke: "#000", "stroke-width": 3 }, sign);
        const signR = svgEl("rect", { x: -95, y: -28, width: 190, height: 56, rx: 10, fill: "#f2ead8", stroke: "#000", "stroke-width": 5 }, sign);
        const signT = svgEl("text", { x: 0, y: 8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 21, fill: "#3a2a20", "text-anchor": "middle" }, sign);
        // wheelchair
        const wc = svgEl("g", {}, roomG);
        svgEl("circle", { cx: WX - 10, cy: FL - 66, r: 66, fill: "none", stroke: "#000", "stroke-width": 14 }, wc);
        svgEl("circle", { cx: WX - 10, cy: FL - 66, r: 66, fill: "none", stroke: "#8a8e98", "stroke-width": 6 }, wc);
        for (let a = 0; a < 6; a++) svgEl("path", { d: `M${WX - 10} ${FL - 66} l${r1(60 * Math.cos(a))} ${r1(60 * Math.sin(a))}`, stroke: "#5a5e68", "stroke-width": 3 }, wc);
        svgEl("circle", { cx: WX + 70, cy: FL - 16, r: 16, fill: "#2a2c34", stroke: "#000", "stroke-width": 5 }, wc);
        svgEl("path", { d: `M${WX - 56} ${SEATY + 10} L${WX + 56} ${SEATY + 10} L${WX + 70} ${FL - 16} M${WX - 56} ${SEATY + 10} L${WX - 64} ${SEATY - 140} L${WX - 90} ${SEATY - 150}`, fill: "none", stroke: "#000", "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round" }, wc);
        svgEl("path", { d: `M${WX - 56} ${SEATY + 10} L${WX + 56} ${SEATY + 10} L${WX + 70} ${FL - 16} M${WX - 56} ${SEATY + 10} L${WX - 64} ${SEATY - 140} L${WX - 90} ${SEATY - 150}`, fill: "none", stroke: "#a8acb6", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, wc);
        svgEl("path", { d: `M${WX - 40} ${SEATY - 40} L${WX + 40} ${SEATY - 40}`, stroke: "#000", "stroke-width": 10, "stroke-linecap": "round" }, wc);

        // ---------- figures ----------
        const skirt = svgEl("path", { fill: "#ffffff", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, figG);
        const veil = svgEl("path", { fill: "#ffffff", opacity: 0.55, stroke: "#000", "stroke-width": 3 }, figG);
        const bride = makeFig(figG, "#ffffff", "#e2e2e2", true, "bride");
        const groom = makeFig(figG, "#ffffff", "#dedede", true, "groom");
        figG.insertBefore(skirt, bride.g); figG.insertBefore(veil, skirt);
        const bow = svgEl("path", { d: "M-12 -6 L0 0 L-12 6 Z M12 -6 L0 0 L12 6 Z", fill: "#000", stroke: "#000", "stroke-width": 3 }, figG);
        const bouquet = svgEl("g", {}, fxG);
        for (const [x, y, c] of [[-10, -6, "#ff5a6a"], [8, -8, "#ffffff"], [0, 6, "#ff8a9a"], [-12, 8, "#ffffff"], [12, 6, "#ff5a6a"]]) svgEl("circle", { cx: x, cy: y, r: 9, fill: c, stroke: "#000", "stroke-width": 3 }, bouquet);
        const tears = Array.from({ length: 6 }, () => svgEl("path", { d: "M0 -10 Q7 2 0 6 Q-7 2 0 -10 Z", fill: "#8fd0ff", stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG));
        const heart = svgEl("path", { d: "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 5, opacity: 0 }, fxG);
        const petals = Array.from({ length: 24 }, () => svgEl("ellipse", { rx: 8, ry: 4, fill: "#ff8a9a", stroke: "#000", "stroke-width": 1.5, opacity: 0 }, fxG));
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const stopHand = svgEl("g", { opacity: 0 }, fxG);
        for (let i = 0; i < 3; i++) svgEl("path", { d: `M${-14 + i * 14} -30 L${-18 + i * 18} -48`, stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, stopHand);

        function feetOn(x0, hx, STR, lift) {
          const p = (hx - x0) / STR;
          return [0, 0.5].map((o) => {
            const q = frac(Math.abs(p) + o + 1e-6), d = Math.sign(hx - x0) || 1;
            if (q < 0.5) return [hx + d * STR * (0.25 - q), FL];
            const ss = (q - 0.5) / 0.5;
            return [hx + d * STR * (-0.25 + 0.5 * ease(ss)), FL - Math.sin(Math.PI * ss) * lift];
          });
        }
        const sitPose = (x, f) => base({ hx: x, hy: SEATY, torso: 6, head: 4, ax: x + 70 * f, ay: FL, bx: x + 54 * f, by: FL });
        function brideRaw(s) {
          const x = brideX(s);
          let st;
          if (s < T_STOOD) {
            const up = sm(s, T_UP, T_STOOD);
            st = mixPose(sitPose(x, 1), standOn(x, 1, FL), up);
            const pu = hold(s, T_PUSH, T_STOOD + 0.2, 0.3);
            st.torso += 28 * sm(s, T_PUSH, T_UP) * (1 - up);
            reachTo(st, pu, [x + 34, SEATY - 36]); reachTo(st, pu, [x + 20, SEATY - 34], "b");
            st.head = lerp(st.head, -10 * up, 1);
            st.hy += 4 * Math.sin(s * 30) * sm(s, T_UP, T_UP + 0.2) * (1 - up);
          } else {
            const moving = Math.abs(brideX(s + 0.03) - brideX(s - 0.03)) > 0.4;
            if (moving) {
              const x0 = s < T_FALL ? WX + 18 : 530;
              const ft = feetOn(x0, x, 70, 8), sw = Math.sin((Math.PI * 2 * (x - x0)) / 70);
              st = base({ hx: x, hy: stand + 4 + 4 * Math.abs(sw), torso: 8 + 4 * sw, head: 6, ax: ft[0][0], ay: ft[0][1], bx: ft[1][0], by: ft[1][1] });
            } else st = standOn(x, 1, FL);
            st.hy += 2 * Math.sin(s * 11) * (s < T_ARR ? 1 : 0);
          }
          // bouquet in both hands in front (after standing)
          const bq = sm(s, T_STOOD - 0.2, T_STOOD + 0.4);
          reachTo(st, bq, [x + 42, stand - 46]); reachTo(st, bq, [x + 30, stand - 40], "b");
          // stumble
          const fl = hold(s, T_FALL, T_W2 - 0.2, 0.15);
          st.torso += 30 * fl; st.hy += 34 * fl; st.head -= 10 * fl;
          reachTo(st, fl, [x + 70, FL - 20], "b");
          // stop hand
          const sh = hold(s, T_STOP - 0.1, T_W2, 0.2);
          reachTo(st, sh, [x + 90, stand - 150]);
          st.head = lerp(st.head, -14, sh);
          // hug
          const hg = win(s, T_HUG - 0.3, T_HUG + 0.2);
          reachTo(st, hg, [groomX(s) - 6, stand - 80]); reachTo(st, hg, [groomX(s) + 10, stand - 60], "b");
          st.torso = lerp(st.torso, 16, hg); st.head = lerp(st.head, 20, hg);
          st.head = lerp(st.head, -8, win(s, T_CTA, T_CTA + 0.5));
          return st;
        }
        function groomRaw(s) {
          const x = groomX(s);
          const moving = Math.abs(groomX(s + 0.03) - groomX(s - 0.03)) > 0.6;
          let st;
          if (moving) { const ft = feetOn(GX0, x, 100, 10); st = base({ hx: x, hy: stand + 3, torso: 8, head: 4, ax: ft[0][0], ay: ft[0][1], bx: ft[1][0], by: ft[1][1] }); }
          else st = standOn(x, -1, FL);
          st.head = lerp(st.head, 10, 0.5);
          reachTo(st, 1, [x - 20, stand - 4]); reachTo(st, 1, [x - 4, stand - 2], "b");
          const rush = hold(s, T_RUSH - 0.1, T_W2 + 0.2, 0.2); reachTo(st, rush, [x - 100, stand - 70]); st.torso += 14 * rush;
          // wipes tears
          const wp = hold(s, T_CRY + 0.6, T_CRY + 1.6, 0.25); reachTo(st, wp, [x - 18, stand - 150], "b"); st.head = lerp(st.head, 18, hold(s, T_CRY, T_ARR - 0.4, 0.4));
          // hug
          const hg = win(s, T_HUG - 0.3, T_HUG + 0.2);
          reachTo(st, hg, [brideX(s) + 6, stand - 80]); reachTo(st, hg, [brideX(s) - 10, stand - 60], "b");
          st.torso = lerp(st.torso, 12, hg); st.head = lerp(st.head, 16, hg);
          const tp = hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25); reachTo(st, tp, [SIGNX + 10, SIGNY + 34 + 6 * win(s, T_TAP - 0.08, T_TAP)], "b"); st.head = lerp(st.head, -20, tp);
          return st;
        }

        // ---------- HTML overlays ----------
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:90px;right:90px;top:340px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:540px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function camAt(s) {
          const bx = brideX(s);
          let cx = 620, cy = 390, z = 1.0;
          if (s < 2.2) { z = lerp(0.95, 1.02, s / 2.2); cx = 620; }
          else if (s < T_CRY) { const q = sm(s, 2.2, 3.0); z = lerp(1.02, 1.55, q); cx = lerp(620, bx + 80, q); if (s > T_FALL - 0.3) { const r = sm(s, T_FALL - 0.3, T_FALL + 0.3) * (1 - sm(s, T_W2, T_CRY)); z = lerp(z, 1.3, r); cx = lerp(cx, 740, r); } }
          else if (s < T_CRY + 1.6) { const q = sm(s, T_CRY, T_CRY + 0.4); z = lerp(1.55, 1.9, q); cx = lerp(bx + 80, groomX(s), q); cy = lerp(390, 360, q); }
          else if (s < T_CTA) { const q = sm(s, T_CRY + 1.6, T_HUG); z = lerp(1.9, 1.5, q); cx = lerp(groomX(s), 935, q); cy = lerp(360, 390, q); }
          else { const q = sm(s, T_CTA, T_SIG + 0.3); z = lerp(1.5, 1.6, q); cx = 935; cy = lerp(390, 340, q); }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "DOCTORS SAID: NEVER AGAIN.", 2], [T_PUSH, "TODAY SHE STANDS UP.", 2], [T_W1 + 0.2, "ONE STEP AT A TIME."], [T_FALL, "SHE FALLS.", 1], [T_STOP, "SHE WON'T LET HIM HELP.", 2], [T_CRY, "HE CAN'T STOP CRYING.", 2], [T_HUG - 0.2, "SHE MADE IT.", 2]];
        function slamHTML(txt, t0, t, red) {
          return txt.split(" ").map((w, i) => {
            const q = clamp((t - t0 - i * 0.09) / 0.2, 0, 1);
            if (q <= 0) return `<span class="w" style="opacity:0">${w}</span>`;
            return `<span class="w" style="transform:scale(${lerp(1.8, 1, backOut(q)).toFixed(3)});filter:blur(${((1 - q) * 5).toFixed(1)}px);${red !== undefined && i === red ? "color:#ff3b30;" : ""}">${w}</span>`;
          }).join("");
        }
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.14em";
        E("head").style.lineHeight = "1.6";

        function render(t) {
          const s = t, c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const bp = drawFig(bride, livePose(brideRaw, s, 0.6), 1);
          const gp = drawFig(groom, livePose(groomRaw, s, 1.9), -1);
          // skirt + veil
          const hip = bp.hip, hx = hip[0], hy = hip[1], spread = 70 + 6 * Math.sin(s * 3);
          skirt.setAttribute("d", `M${r1(hx - 18)} ${r1(hy - 40)} L${r1(hx + 18)} ${r1(hy - 40)} L${r1(hx + spread)} ${r1(Math.min(FL - 2, hy + 130))} Q${r1(hx)} ${r1(Math.min(FL + 8, hy + 142))} ${r1(hx - spread)} ${r1(Math.min(FL - 2, hy + 130))} Z`);
          const hd = bp.head;
          veil.setAttribute("d", `M${r1(hd[0] - 4)} ${r1(hd[1] - 30)} Q${r1(hd[0] - 70)} ${r1(hd[1] + 10)} ${r1(hd[0] - 90 - 8 * Math.sin(s * 2))} ${r1(hd[1] + 150)} L${r1(hd[0] - 30)} ${r1(hd[1] + 120)} Q${r1(hd[0] - 30)} ${r1(hd[1] + 20)} ${r1(hd[0] + 4)} ${r1(hd[1] - 20)} Z`);
          bow.setAttribute("transform", `translate(${r1(gp.head[0] + 4)} ${r1(gp.head[1] + 44)})`);
          const bq = bp.hands[0];
          bouquet.setAttribute("transform", `translate(${r1(bq[0] + 6)} ${r1(bq[1] - 8)})`);
          bouquet.setAttribute("opacity", s > T_STOOD - 0.2 && !(s > T_FALL + 0.05 && s < T_W2) ? 1 : s > T_FALL ? 0 : 1);
          // guests turn their heads toward her
          guests.forEach(([gx, h], i) => { const k = sm(s, T_UP + i * 0.08, T_STOOD + i * 0.08); h.setAttribute("cx", r1(Math.sign(brideX(s) - gx) * 8 * k)); });
          // stop gesture lines
          stopHand.setAttribute("opacity", hold(s, T_STOP, T_STOP + 0.8, 0.15).toFixed(3));
          stopHand.setAttribute("transform", `translate(${r1(bp.hands[0][0])} ${r1(bp.hands[0][1])})`);
          // tears
          tears.forEach((e, i) => { const t0 = T_CRY + 0.2 + i * 0.4, q = clamp((s - t0) / 0.9, 0, 1); const on = s > t0 && q < 1 && s < T_HUG + 1.5; e.setAttribute("opacity", on ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(gp.head[0] - 14 - (i % 2) * 10)} ${r1(gp.head[1] + 6 + q * 80)}) scale(1.7)`); });
          // hug heart + petals
          const hq = sm(s, T_HEART, T_HEART + 0.6);
          heart.setAttribute("opacity", (hq * (1 - sm(s, T_SIG - 0.2, T_SIG + 0.3))).toFixed(3));
          heart.setAttribute("transform", `translate(${r1((bp.head[0] + gp.head[0]) / 2 - 170)} ${r1(stand - 215 - 10 * hq)}) scale(${(0.9 * backOut(hq)).toFixed(3)})`);
          petals.forEach((p, i) => { const t0 = T_HUG + (i % 8) * 0.25, q = clamp((s - t0) / 3.2, 0, 1); const x0 = 760 + ((i * 53) % 340); p.setAttribute("opacity", s > t0 && q < 1 ? (1 - q * q * q).toFixed(3) : 0); p.setAttribute("transform", `translate(${r1(x0 + 30 * Math.sin(q * 7 + i))} ${r1(ATOP - 40 + q * 520)}) rotate(${r1(i * 40 + q * 300)})`); });
          // sign
          const cta = s > T_SIG, tapped = s > T_TAP;
          const flip = cta ? Math.abs(Math.cos(Math.PI * sm(s, T_SIG, T_SIG + 0.5))) : 1;
          const showNew = cta && s > T_SIG + 0.25;
          signT.textContent = tapped ? "FOLLOWING ✓" : showNew ? "+ FOLLOW" : "JUST MARRIED";
          signT.setAttribute("font-size", tapped ? 20 : showNew ? 24 : 20);
          signT.setAttribute("fill", tapped ? "#fff" : showNew ? "#ff3b30" : "#3a2a20");
          signR.setAttribute("fill", tapped ? "#ff3b30" : "#f2ead8");
          const bump = tapped ? 1 + 0.12 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          sign.setAttribute("transform", `translate(${SIGNX} ${SIGNY}) scale(${(bump * Math.max(0.05, flip)).toFixed(3)} ${bump.toFixed(3)})`);
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(SIGNX + Math.cos(aa) * 140 * Math.sqrt(q))} ${r1(SIGNY + Math.sin(aa) * 80 * Math.sqrt(q))}) scale(${(0.5 - 0.2 * q).toFixed(2)})`); });

          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          const L2 = "SHE WALKED", L3 = "ALL THE WAY TO HIM.";
          E("head").innerHTML = `<div>THEY SAID SHE'D NEVER WALK AGAIN.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "TAG SOMEONE WHO WOULD WALK TO YOU.";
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
