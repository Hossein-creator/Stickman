        // ---------- "dirty proposal" (viral remake of Taylor Black "A dirty proposal 😈", 2.78M): park path right after the rain, a big mud puddle. He walks ahead, she follows, slips and lands sitting in the mud, sad. He turns, reaches out his hand... and pulls it back. Instead he steps into the mud and kneels down next to her, pulls out a ring box. She laughs, "YES.", he slides the ring on, muddy hug, heart. FOLLOW: he holds up the ring box, the inside of the lid says "+ FOLLOW", she taps it with a muddy finger → red "FOLLOWING ✓". ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const beams = E("beams");
        const roomG = svgEl("g", {}, W);
        const mudG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const mixP = (a, b, p) => { const o = {}; for (const k in a) o[k] = lerp(a[k], b[k], p); return o; };

        // ---------- layout + beats ----------
        const TX = 660, MX = 640, SITX = 570, SLIPX = 520, HSTOP = 830, KX = 742;
        const T_SLIP = 2.4, T_SIT = 2.9, T_SPL = 2.8, T_TURN = 3.0, T_SAD = 3.4, T_REACH = 4.3, T_PULLBACK = 5.4, T_STEP = 5.7, T_KNEEL = 6.3, T_KSPL = 6.9;
        const T_RING = 7.8, T_OPEN = 8.5, T_LAUGH = 9.5, T_YES = 10.8, T_GIVE = 11.3, T_HUG = 12.2, T_HEART = 12.8;
        const T_L2 = 14.0, T_L3 = 15.1;
        const T_CTA = 16.0, T_SIG = 16.5, T_TAP = 17.7;

        // ---------- park after the rain ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#2a2238", opacity: 1 }, backG);
        const glowSky = svgEl("rect", { x: -1400, y: FL - 900, width: 3400, height: 900, fill: "#f0a060", opacity: 0.08 }, backG);
        for (const [x, y, w] of [[260, FL - 640, 180], [820, FL - 700, 240], [1150, FL - 620, 160]]) {
          svgEl("ellipse", { cx: x, cy: y, rx: w, ry: w * 0.28, fill: "#3a3048", opacity: 0.9 }, roomG);
          svgEl("ellipse", { cx: x + w * 0.4, cy: y - 18, rx: w * 0.55, ry: w * 0.22, fill: "#3a3048", opacity: 0.9 }, roomG);
        }
        // trees
        for (const [x, h] of [[200, 430], [420, 360], [1040, 450], [1240, 380]]) {
          svgEl("rect", { x: x - 14, y: FL - h, width: 28, height: h, fill: "#3a2a20", stroke: "#000", "stroke-width": 5 }, roomG);
          svgEl("circle", { cx: x, cy: FL - h - 40, r: 110, fill: "#24402e", stroke: "#000", "stroke-width": 6 }, roomG);
          svgEl("circle", { cx: x - 60, cy: FL - h + 10, r: 70, fill: "#2a4a34", stroke: "#000", "stroke-width": 6 }, roomG);
          svgEl("circle", { cx: x + 64, cy: FL - h + 6, r: 74, fill: "#2a4a34", stroke: "#000", "stroke-width": 6 }, roomG);
        }
        // lamp
        svgEl("rect", { x: 914, y: FL - 500, width: 12, height: 500, fill: "#2a2d3a", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("circle", { cx: 920, cy: FL - 515, r: 20, fill: "#ffe2a0", stroke: "#000", "stroke-width": 4 }, roomG);
        const lampBeam = svgEl("polygon", { points: `900,${FL - 515} 940,${FL - 515} 1130,${FL} 700,${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.22 }, beams);
        svgEl("rect", { x: -1400, y: FL - 12, width: 3400, height: 12, fill: "#3a3228", stroke: "#000", "stroke-width": 4 }, roomG);
        // the mud puddle
        svgEl("ellipse", { cx: MX, cy: FL - 2, rx: 230, ry: 22, fill: "#4a3220", stroke: "#000", "stroke-width": 5 }, mudG);
        svgEl("ellipse", { cx: MX - 20, cy: FL - 4, rx: 170, ry: 12, fill: "#5c3e26" }, mudG);
        const shine = svgEl("ellipse", { cx: MX + 60, cy: FL - 8, rx: 60, ry: 4, fill: "#a08060", opacity: 0.5 }, mudG);

        // ---------- ring box ----------
        const boxG = svgEl("g", { opacity: 0 }, fxG);
        const lidG = svgEl("g", {}, boxG);
        svgEl("rect", { x: -24, y: -34, width: 48, height: 34, rx: 5, fill: "#b8202a", stroke: "#000", "stroke-width": 4 }, lidG);
        const lidIn = svgEl("rect", { x: -18, y: -29, width: 36, height: 24, rx: 3, fill: "#f6eee4", opacity: 0 }, lidG);
        const lidPill = svgEl("g", { opacity: 0 }, lidG);
        const lpR = svgEl("rect", { x: -21, y: -25, width: 42, height: 15, rx: 7.5, fill: "#fff", stroke: "#ff3b30", "stroke-width": 1.8 }, lidPill);
        const lpT = svgEl("text", { x: 0, y: -14.2, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 7, fill: "#ff3b30", "text-anchor": "middle" }, lidPill);
        lpT.textContent = "+ FOLLOW";
        const print = svgEl("ellipse", { cx: 13, cy: -20, rx: 4, ry: 5, fill: "#5c3e26", opacity: 0 }, lidPill);
        svgEl("rect", { x: -24, y: 0, width: 48, height: 26, rx: 5, fill: "#c8262e", stroke: "#000", "stroke-width": 4 }, boxG);
        svgEl("rect", { x: -18, y: 3, width: 36, height: 10, rx: 3, fill: "#f6eee4", stroke: "#000", "stroke-width": 2 }, boxG);
        const ringG = svgEl("g", {}, fxG);
        svgEl("circle", { cx: 0, cy: 0, r: 7, fill: "none", stroke: "#f2c64a", "stroke-width": 3.5 }, ringG);
        svgEl("path", { d: "M-5 -8 L0 -14 L5 -8 L0 -5 Z", fill: "#dff4ff", stroke: "#000", "stroke-width": 1.5 }, ringG);
        const sparkle = svgEl("path", { d: "M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z", fill: "#fff6c8", opacity: 0 }, fxG);

        // ---------- figures + fx ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const MUDC = ["#5c3e26", "#4a3220", "#6a4a2e"];
        const herMud = Array.from({ length: 7 }, (_, i) => svgEl("ellipse", { rx: 9 + (i % 3) * 3, ry: 6 + (i % 2) * 3, fill: MUDC[i % 3], stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG));
        const himMud = Array.from({ length: 6 }, (_, i) => svgEl("ellipse", { rx: 9 + (i % 3) * 3, ry: 6 + (i % 2) * 3, fill: MUDC[i % 3], stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG));
        const splash = Array.from({ length: 16 }, (_, i) => svgEl("circle", { r: 6 + (i % 4) * 2, fill: MUDC[i % 3], stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG));
        const splash2 = Array.from({ length: 10 }, (_, i) => svgEl("circle", { r: 5 + (i % 3) * 2, fill: MUDC[i % 3], stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG));
        const tear = svgEl("path", { d: "M0 -8 Q6 0 0 6 Q-6 0 0 -8 Z", fill: "#7ac0ff", stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const hugBurst = Array.from({ length: 8 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));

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
        const seg = (s, a, b, x0, x1) => lerp(x0, x1, clamp((s - a) / (b - a), 0, 1));
        const sitFloor = (x) => base({ hx: x, hy: FL - 30, torso: -4, head: 6, ax: x + 98, ay: FL, bx: x + 82, by: FL - 4 });
        const kneelL = (x) => base({ hx: x, hy: FL - 82, torso: 6, head: 6, ax: x - 66, ay: FL, bx: x + 50, by: FL });

        // ---------- her ----------
        const herWalkX = (s) => seg(s, 0.3, T_SLIP, -420, SLIPX);
        function herRaw(s) {
          if (s < T_SLIP) { const x = herWalkX(s); return walking(-420, x, 4); }
          const p = sm(s, T_SLIP, T_SIT);
          const st = mixP(walking(-420, SLIPX, 4), sitFloor(SITX), p);
          const kick = Math.sin(Math.PI * clamp((s - T_SLIP) / (T_SIT - T_SLIP), 0, 1));
          st.ax += 50 * kick; st.ay -= 90 * kick; st.bx += 30 * kick; st.by -= 60 * kick; st.torso -= 20 * kick;
          reachTo(st, kick, [SITX - 40, FL - 150]); reachTo(st, kick, [SITX + 30, FL - 160], "b");
          // sad: head down, hands in lap
          const sad = win(s, T_SAD - 0.3, T_SAD + 0.2) * (1 - win(s, T_LAUGH - 0.3, T_LAUGH));
          st.head = lerp(st.head, 26, sad); st.torso += 10 * sad;
          reachTo(st, 0.8 * win(s, T_SIT, T_SIT + 0.4), [SITX - 30, FL - 18]);
          reachTo(st, 0.8 * win(s, T_SIT, T_SIT + 0.4), [SITX + 40, FL - 40], "b");
          // looks at his hand, then at him kneeling
          st.head = lerp(st.head, 2, win(s, T_REACH, T_REACH + 0.4) * (1 - win(s, T_PULLBACK, T_PULLBACK + 0.3)));
          st.head = lerp(st.head, -8, win(s, T_KNEEL + 0.3, T_KNEEL + 0.8));
          // laugh: head bounces back
          const lg = hold(s, T_LAUGH, T_YES, 0.25);
          st.head = lerp(st.head, -18 + 8 * Math.sin((s - T_LAUGH) * 16), lg); st.torso -= 6 * lg;
          reachTo(st, lg, [SITX + 34, FL - 150], "b");
          // yes nod
          const ny = hold(s, T_YES, T_GIVE + 0.2, 0.15);
          st.head = lerp(st.head, 8 * Math.sin((s - T_YES) * 14), ny);
          // gives her hand for the ring
          const gv = hold(s, T_GIVE - 0.4, T_HUG, 0.3); reachTo(st, gv, [SITX + 76, FL - 120]);
          // hug
          const hg = sm(s, T_HUG, T_HUG + 0.7) * (1 - sm(s, T_CTA - 0.3, T_CTA + 0.2));
          st.torso += 26 * hg; st.head = lerp(st.head, -6, hg);
          reachTo(st, hg, [SITX + 116, FL - 196]); reachTo(st, hg, [SITX + 106, FL - 170], "b");
          // CTA: looks at the box, taps it
          const ct = win(s, T_CTA - 0.2, T_CTA + 0.4);
          st.torso += 8 * ct; st.head = lerp(st.head, -14, ct);
          const tp = hold(s, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [BOXCTA[0] + 6, BOXCTA[1] - 34 + 4 * win(s, T_TAP - 0.08, T_TAP)], "b");
          return st;
        }
        const BOXCTA = [KX - 92, FL - 210];

        // ---------- him ----------
        function himX(s) { return s < T_STEP ? seg(s, 0.3, T_SLIP - 0.2, -150, HSTOP) : seg(s, T_STEP, T_KNEEL, HSTOP, KX); }
        const himF = (s) => (s < T_TURN ? 1 : -1);
        function himRaw(s) {
          const x = himX(s), f = himF(s);
          const mv = (s > 0.3 && s < T_SLIP - 0.2) || (s > T_STEP && s < T_KNEEL);
          let st = mv ? walking(s < T_STEP ? -150 : HSTOP, x, 4) : standOn(x, f, FL);
          if (s > T_TURN && s < T_STEP) st.head = lerp(st.head, 14, win(s, T_TURN, T_TURN + 0.4));
          // reach out... and pull back
          const rc = hold(s, T_REACH - 0.2, T_PULLBACK + 0.2, 0.4); reachTo(st, rc, [x - 96, stand - 40]); st.torso += 10 * rc;
          st.head = lerp(st.head, 0, win(s, T_PULLBACK, T_PULLBACK + 0.3));
          // kneel in the mud
          const kq = sm(s, T_KNEEL, T_KNEEL + 0.7);
          if (kq > 0) st = mixP(st, kneelL(KX), kq);
          // ring box out of the pocket, held towards her
          const pk = hold(s, T_RING - 0.6, T_RING + 0.1, 0.25); reachTo(st, pk, [KX + 12, FL - 110], "b");
          const pr = win(s, T_RING, T_RING + 0.5) * (1 - win(s, T_HUG - 0.3, T_HUG + 0.2));
          reachTo(st, pr, [KX - 70, FL - 150], "b");
          // ring onto her finger
          const gv = hold(s, T_GIVE - 0.3, T_GIVE + 0.6, 0.3); reachTo(st, gv, [SITX + 80, FL - 124]);
          st.head = lerp(st.head, -6, win(s, T_LAUGH, T_LAUGH + 0.4));
          // hug
          const hg = sm(s, T_HUG, T_HUG + 0.7) * (1 - sm(s, T_CTA - 0.3, T_CTA + 0.2));
          st.torso += 16 * hg;
          reachTo(st, hg, [SITX + 96, FL - 210]); reachTo(st, hg, [SITX + 112, FL - 176], "b");
          // CTA: holds the box up between them
          const ct = win(s, T_CTA - 0.3, T_CTA + 0.3);
          reachTo(st, ct, [BOXCTA[0] + 4, BOXCTA[1] + 30], "b"); st.head = lerp(st.head, 4, ct);
          return st;
        }

        // ---------- HTML overlays ----------
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:330px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:560px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        let boxP = BOXCTA;
        function camAt(s) {
          let cx = lerp(380, TX, sm(s, 0.3, T_SLIP)), cy = 400, z = 1.4;
          const sp = sm(s, T_SLIP, T_SIT + 0.3); z = lerp(z, 1.6, sp);
          const kn = sm(s, T_KNEEL, T_OPEN + 0.3) * (1 - sm(s, T_YES, T_HUG));
          z = lerp(z, 2.0, kn); cy = lerp(cy, 450, kn);
          const hg = sm(s, T_HUG, T_HEART + 0.4); z = lerp(z, 1.8, hg * (1 - kn)); cy = lerp(cy, 440, hg);
          const c = sm(s, T_CTA, T_SIG + 0.3);
          z = lerp(z, 2.7, c); cx = lerp(cx, boxP[0], c); cy = lerp(cy, boxP[1] - 10, c);
          return [z, cx, cy];
        }
        const CAPS = [[0.4, "AFTER THE RAIN."], [T_SLIP, "SHE SLIPPED.", 1], [T_SAD, "RIGHT INTO THE MUD.", 3], [T_REACH + 0.3, "HE DIDN'T PULL HER OUT.", 2], [T_KNEEL + 0.2, "HE KNELT DOWN IN IT.", 1], [T_RING + 0.3, "WITH A RING.", 2], [T_LAUGH, "SHE LAUGHED SO HARD.", 1], [T_YES, "\"YES.\"", 0], [T_HUG + 0.3, "MUD AND ALL.", 0]];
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
        const MUDSPOTS_HER = [[-20, -40], [30, -18], [70, -8], [-40, -10], [10, -70], [0, 0], [50, -30]];
        const MUDSPOTS_HIM = [[-50, -8], [-30, -40], [40, -6], [20, -60], [0, -100], [-10, -130]];

        function render(t) {
          const s = t;
          const hp = drawFig(her, livePose(herRaw, s, 1.4), 1);
          bun.setAttribute("cx", r1(hp.head[0] - 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const mp = drawFig(him, livePose(himRaw, s, 0.3), himF(s));
          // mud stuck on them
          herMud.forEach((e, i) => {
            const on = s > T_SPL + 0.05 * i;
            const [dx, dy] = MUDSPOTS_HER[i];
            const p = i === 4 ? [hp.head[0] + 6, hp.head[1] + 14] : i === 6 ? [hp.hands[0][0], hp.hands[0][1]] : [SITX + dx, FL - 20 + dy];
            if (s < T_SIT && i !== 4) { e.setAttribute("opacity", 0); return; }
            e.setAttribute("opacity", on ? 1 : 0); e.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])})`);
          });
          himMud.forEach((e, i) => {
            const t0 = i < 3 ? T_KSPL : T_HUG + 0.5 + 0.1 * i;
            const [dx, dy] = MUDSPOTS_HIM[i];
            const p = i >= 3 ? [mp.head[0] + dx * 0.3 + 10, mp.head[1] + 60 - dy * 0.2] : [KX + dx, FL + dy];
            e.setAttribute("opacity", s > t0 ? 1 : 0); e.setAttribute("transform", `translate(${r1(p[0])} ${r1(p[1])})`);
          });
          // splashes
          splash.forEach((e, i) => { const q = clamp((s - T_SPL) / 0.9, 0, 1), a = -Math.PI * (0.1 + 0.8 * (i / 15)); const v = 220 + 90 * ((i * 7) % 5) / 5; const x = SITX + Math.cos(a) * v * q, y = FL - 10 + Math.sin(a) * v * 1.4 * q + 520 * q * q; e.setAttribute("opacity", s > T_SPL && q < 1 && y < FL ? 1 : 0); e.setAttribute("transform", `translate(${r1(x)} ${r1(y)})`); });
          splash2.forEach((e, i) => { const q = clamp((s - T_KSPL) / 0.7, 0, 1), a = -Math.PI * (0.15 + 0.7 * (i / 9)); const v = 150; const x = KX + 20 + Math.cos(a) * v * q, y = FL - 6 + Math.sin(a) * v * 1.2 * q + 420 * q * q; e.setAttribute("opacity", s > T_KSPL && q < 1 && y < FL ? 1 : 0); e.setAttribute("transform", `translate(${r1(x)} ${r1(y)})`); });
          // tear when she sits sad
          { const q = clamp((s - T_SAD - 0.3) / 1.1, 0, 1); tear.setAttribute("opacity", s > T_SAD + 0.3 && q < 1 ? (1 - q * q).toFixed(3) : 0); tear.setAttribute("transform", `translate(${r1(hp.head[0] + 14)} ${r1(hp.head[1] + 8 + 46 * q)}) scale(1.5)`); }
          // ring box
          const bh = mp.hands[1];
          const boxOn = s > T_RING - 0.2;
          const open = sm(s, T_OPEN, T_OPEN + 0.3);
          const ctaK = sm(s, T_CTA, T_SIG);
          const bs = lerp(1, 1.8, ctaK);
          boxP = [bh[0], bh[1] - 6];
          boxG.setAttribute("opacity", boxOn ? 1 : 0);
          const tapped = s > T_TAP;
          const bump = tapped ? 1 + 0.1 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          boxG.setAttribute("transform", `translate(${r1(boxP[0])} ${r1(boxP[1])}) scale(${(0.7 * bs * bump).toFixed(3)})`);
          lidG.setAttribute("transform", `scale(1 ${lerp(-0.18, 1, open).toFixed(3)})`);
          lidIn.setAttribute("opacity", open > 0.5 ? 1 : 0);
          lidPill.setAttribute("opacity", sm(s, T_SIG - 0.2, T_SIG + 0.1).toFixed(3));
          print.setAttribute("opacity", tapped ? 1 : 0);
          lpR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); lpT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          lpT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; lpT.setAttribute("font-size", tapped ? 5.6 : 7);
          // ring: in the box → slides onto her finger
          const gq = sm(s, T_GIVE - 0.1, T_GIVE + 0.4);
          const inBox = [boxP[0], boxP[1] + 0.7 * bs * 4];
          const rp = s < T_GIVE - 0.1 ? inBox : [lerp(inBox[0], hp.hands[0][0], gq), lerp(inBox[1], hp.hands[0][1], gq)];
          ringG.setAttribute("opacity", boxOn && open > 0.5 && s < T_CTA - 0.3 ? 1 : 0);
          ringG.setAttribute("transform", `translate(${r1(rp[0])} ${r1(rp[1])}) scale(${s > T_GIVE + 0.4 ? 0.7 : 1})`);
          const spk = hold(s, T_OPEN + 0.2, T_OPEN + 1.2, 0.3) + hold(s, T_GIVE + 0.4, T_GIVE + 1.2, 0.3);
          sparkle.setAttribute("opacity", Math.min(1, spk).toFixed(3));
          sparkle.setAttribute("transform", `translate(${r1(rp[0] + 8)} ${r1(rp[1] - 14)}) rotate(${r1(s * 120)}) scale(${(0.8 + 0.3 * Math.sin(s * 12)).toFixed(2)})`);

          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          // heart + burst on hug
          const hq = sm(s, T_HEART, T_HEART + 0.6);
          const HC = [SITX + 70, FL - 300];
          bigHeart.setAttribute("opacity", (hq * (1 - sm(s, T_CTA, T_CTA + 0.4))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${HC[0]} ${r1(HC[1] - 10 * hq)}) scale(${(backOut(hq) * 1.8).toFixed(3)})`);
          hugBurst.forEach((e, i) => { const q = clamp((s - T_HEART) / 1.1, 0, 1), aa = (i / 8) * Math.PI * 2; e.setAttribute("opacity", s > T_HEART && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(HC[0] + Math.cos(aa) * 150 * Math.sqrt(q))} ${r1(HC[1] + 30 + Math.sin(aa) * 100 * Math.sqrt(q))}) scale(${(0.5 - 0.2 * q).toFixed(2)})`); });
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(boxP[0] + Math.cos(aa) * 90 * Math.sqrt(q))} ${r1(boxP[1] - 20 + Math.sin(aa) * 60 * Math.sqrt(q))}) scale(${(0.35 - 0.12 * q).toFixed(2)})`); });
          lampBeam.setAttribute("opacity", (0.22 + 0.12 * sm(s, T_HUG, T_HEART)).toFixed(3));
          glowSky.setAttribute("opacity", (0.08 + 0.1 * sm(s, T_YES, T_HEART)).toFixed(3));
          shine.setAttribute("opacity", (0.4 + 0.15 * Math.sin(s * 2)).toFixed(3));

          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          const L2 = "HE DIDN'T PULL HER OUT OF THE MUD.", L3 = "HE GOT DOWN IN IT WITH HER.";
          E("head").innerHTML = `<div>A DIRTY PROPOSAL.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 28)))}&nbsp;</div>`;
          const TT = "FIND SOMEONE WHO GETS DIRTY WITH YOU.";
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
