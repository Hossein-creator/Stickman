        // ---------- "came home early" (viral remake, Asher Uncovers 5.8M "Billionaire Came Home Early to Surprise His Fiancée — What He Saw in the Kitchen Stopped Him Cold", built from the title): he comes home early with flowers, hiding them behind his back. He hears laughter from the kitchen and looks in: his fiancée is feeding his old mother soup, spoon by spoon, wiping her mouth, laughing with her. Nobody asked her to. It stops him cold: flowers down, a tear. He walks in, gives her the flowers, hugs her from behind; his mother smiles. FOLLOW: the bouquet's ribbon tag flips to "+ FOLLOW", he taps it → red "FOLLOWING ✓". ----------
        const cam = E("svg").children[1];
        for (const el of Array.from(cam.children)) {
          const fill = el.getAttribute("fill") || "";
          if (fill.includes("floorFade") || fill === "#2a2a2a") { el.setAttribute("x", -1400); el.setAttribute("width", 3400); }
        }
        const W = E("world");
        const backG = E("back");
        const roomG = svgEl("g", {}, W);
        const figG = svgEl("g", {}, W);
        const frontG = svgEl("g", {}, W);
        const fxG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const MX = 405, FX = 655, DOOR = 950, FRONT = 1380, HUGX = 760, SEAT = FL - 126;
        const T_IN = 0.3, T_HALL = 2.6, T_DOORW = 3.6, T_LOOK = 4.2, T_WIPE = 6.9, T_LAUGH = 7.9, T_BACKCAM = 9.4, T_DROP = 9.8, T_TEAR = 10.4;
        const T_WALK = 11.4, T_ARR = 12.3, T_GIVE = 12.6, T_HUG = 13.4, T_HEART = 13.7;
        const T_L2 = 14.8, T_L3 = 15.9;
        const T_CTA = 16.9, T_SIG = 17.4, T_TAP = 18.6;

        // ---------- house ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#1e1b22" }, backG);
        // kitchen (left): window, warm light, stove, fridge
        svgEl("rect", { x: 140, y: FL - 900, width: 810, height: 900, fill: "#2a2420" }, roomG);
        svgEl("rect", { x: 560, y: FL - 470, width: 200, height: 170, fill: "#f2d79a", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("path", { d: `M660 ${FL - 470} L660 ${FL - 300} M560 ${FL - 385} L760 ${FL - 385}`, stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("circle", { cx: 520, cy: FL - 320, r: 360, fill: "url(#fireGlow)", opacity: 0.35 }, roomG);
        svgEl("rect", { x: 180, y: FL - 330, width: 130, height: 330, rx: 8, fill: "#d8d8dc", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("path", { d: `M180 ${FL - 210} L310 ${FL - 210} M290 ${FL - 300} L290 ${FL - 240} M290 ${FL - 190} L290 ${FL - 130}`, stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("rect", { x: 220, y: FL - 280, width: 22, height: 26, fill: "#ffe27a", stroke: "#000", "stroke-width": 3, transform: `rotate(-6 231 ${FL - 267})` }, roomG);
        // wall between kitchen and hall with the doorway
        svgEl("rect", { x: DOOR + 60, y: FL - 900, width: 40, height: 900, fill: "#141218", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("rect", { x: DOOR - 70, y: FL - 330, width: 130, height: 330, fill: "none", stroke: "#000", "stroke-width": 8 }, roomG);
        // hall (right): picture, front door
        svgEl("rect", { x: 1100, y: FL - 900, width: 500, height: 900, fill: "#1a1820" }, roomG);
        svgEl("rect", { x: 1150, y: FL - 430, width: 90, height: 70, fill: "#3a3448", stroke: "#000", "stroke-width": 5 }, roomG);
        svgEl("path", { d: `M1165 ${FL - 375} L1195 ${FL - 410} L1225 ${FL - 375}`, fill: "none", stroke: "#8a80a0", "stroke-width": 4 }, roomG);
        svgEl("rect", { x: FRONT - 70, y: FL - 310, width: 140, height: 310, fill: "url(#doorG)", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: FRONT - 44, cy: FL - 150, r: 8, fill: "#d8b870", stroke: "#000", "stroke-width": 3 }, roomG);
        svgEl("rect", { x: -1400, y: FL - 6, width: 3400, height: 6, fill: "#22202a" }, roomG);
        // chairs (behind the figures)
        for (const [x, f] of [[MX, 1], [FX, -1]]) {
          svgEl("path", { d: `M${x - 44 * f} ${SEAT - 150} L${x - 44 * f} ${FL}`, stroke: "#3a2a1e", "stroke-width": 12, "stroke-linecap": "round" }, roomG);
          svgEl("rect", { x: x - 50, y: SEAT + 6, width: 100, height: 14, rx: 4, fill: "#5a3e28", stroke: "#000", "stroke-width": 5 }, roomG);
          svgEl("path", { d: `M${x + 40 * f} ${SEAT + 20} L${x + 40 * f} ${FL}`, stroke: "#3a2a1e", "stroke-width": 9 }, roomG);
        }
        // cane leaning on mom's chair
        svgEl("path", { d: `M${MX - 70} ${FL} L${MX - 52} ${FL - 190} Q${MX - 50} ${FL - 212} ${MX - 30} ${FL - 206}`, fill: "none", stroke: "#6a4a2a", "stroke-width": 7, "stroke-linecap": "round" }, roomG);

        // ---------- figures + props ----------
        const mom = makeFig(figG, "#cfcfcf", "#b8b8b8", true, "mom");
        const momBun = svgEl("circle", { r: 14, fill: "#e8e8e8", stroke: "#000", "stroke-width": 6 }, figG);
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const bowl = svgEl("g", {}, fxG);
        svgEl("path", { d: "M-24 -6 L24 -6 Q22 14 0 16 Q-22 14 -24 -6 Z", fill: "#e8e4dc", stroke: "#000", "stroke-width": 4 }, bowl);
        svgEl("ellipse", { cx: 0, cy: -6, rx: 22, ry: 4, fill: "#e0a050", stroke: "#000", "stroke-width": 2 }, bowl);
        const bowlSteam = [0, 1].map(() => svgEl("path", { d: "M0 0 C-5 -7 5 -12 0 -18", fill: "none", stroke: "#f0f0f6", "stroke-width": 3, "stroke-linecap": "round" }, fxG));
        const spoon = svgEl("path", { fill: "none", stroke: "#c8c8d0", "stroke-width": 5, "stroke-linecap": "round" }, fxG);
        const napkin = svgEl("rect", { x: -12, y: -10, width: 24, height: 20, rx: 3, fill: "#fff", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const bq = svgEl("g", {}, frontG);
        svgEl("path", { d: "M-6 40 L-14 -10 M0 40 L0 -14 M6 40 L14 -10", stroke: "#2e7a3a", "stroke-width": 4 }, bq);
        svgEl("path", { d: "M-16 6 L16 6 L8 44 L-8 44 Z", fill: "#f4e8d0", stroke: "#000", "stroke-width": 3.5, "stroke-linejoin": "round" }, bq);
        for (const [x, y, c] of [[-14, -14, "#ff3b30"], [0, -20, "#ff8a9a"], [14, -14, "#ff3b30"], [-6, -4, "#ffd86a"], [8, -4, "#ff8a9a"]]) svgEl("circle", { cx: x, cy: y, r: 9, fill: c, stroke: "#000", "stroke-width": 3 }, bq);
        // ribbon tag on the bouquet
        const tagG = svgEl("g", {}, bq);
        svgEl("path", { d: "M0 26 L18 40", stroke: "#ff3b30", "stroke-width": 3 }, tagG);
        const tCard = svgEl("rect", { x: 14, y: 36, width: 20, height: 14, rx: 2, fill: "#fff", stroke: "#000", "stroke-width": 2.5 }, tagG);
        const tF = svgEl("g", { opacity: 0 }, tagG);
        const tR = svgEl("rect", { x: -16, y: 36, width: 80, height: 22, rx: 11, fill: "#fff", stroke: "#ff3b30", "stroke-width": 3 }, tF);
        const tT = svgEl("text", { x: 24, y: 51, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11.5, fill: "#ff3b30", "text-anchor": "middle" }, tF);
        tT.textContent = "+ FOLLOW";
        const tear = svgEl("path", { d: "M0 -8 C-5 0 -5 6 0 6 C5 6 5 0 0 -8 Z", fill: "#9ad0ff", stroke: "#000", "stroke-width": 2, opacity: 0 }, fxG);
        const smiles = [0, 1].map(() => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const big = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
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
        const seg = (s, a, b, x0, x1) => lerp(x0, x1, clamp((s - a) / (b - a), 0, 1));
        const sitPose = (x, f) => base({ hx: x, hy: SEAT, torso: 6, head: 4, ax: x + 74 * f, ay: FL, bx: x + 56 * f, by: FL });

        // ---------- mom ----------
        const MOUTH = [MX + 62, 330];
        const spoonCyc = (s) => { if (s > T_GIVE) return 0; const q = frac(s / 1.3); return Math.sin(Math.PI * clamp((q - 0.15) / 0.7, 0, 1)); };
        function momRaw(s) {
          const st = sitPose(MX, 1); st.torso = 16; st.head = 6;
          reachTo(st, 1, [MX + 40, SEAT - 14]); reachTo(st, 1, [MX + 30, SEAT - 8], "b");
          st.head = lerp(st.head, -4, spoonCyc(s));
          st.head = lerp(st.head, -18, hold(s, T_LAUGH, T_LAUGH + 1.2, 0.3));
          st.head = lerp(st.head, -14, win(s, T_HEART, T_HEART + 0.5));
          return st;
        }
        // ---------- her ----------
        function herRaw(s) {
          const st = sitPose(FX, -1); st.torso = 14;
          reachTo(st, 1, [FX - 46, SEAT - 30], "b");
          const sc = spoonCyc(s);
          reachTo(st, 1, [lerp(FX - 50, MOUTH[0] + 18, sc), lerp(SEAT - 40, MOUTH[1] + 6, sc)]); st.torso += 14 * sc;
          const wp = hold(s, T_WIPE, T_WIPE + 0.9, 0.3); reachTo(st, wp, [MOUTH[0] + 14 + 6 * Math.sin(s * 14), MOUTH[1] + 4]);
          st.head = lerp(st.head, -16, hold(s, T_LAUGH, T_LAUGH + 1.2, 0.3));
          // takes the flowers
          const gk = sm(s, T_GIVE, T_GIVE + 0.6); reachTo(st, gk, [FX + 34, SEAT - 66]); st.torso = lerp(st.torso, 6, gk);
          st.head = lerp(st.head, -24, gk * (1 - win(s, T_CTA, T_CTA + 0.5)));
          return st;
        }
        // ---------- him ----------
        const himX = (s) => s < T_WALK ? seg(s, T_IN, T_DOORW, FRONT, DOOR + 10) : seg(s, T_WALK, T_ARR, DOOR + 10, HUGX);
        const moving = (s) => Math.abs(himX(s + 0.03) - himX(s - 0.03)) > 0.6;
        function himRaw(s) {
          const x = himX(s);
          const st = moving(s) ? walking(FRONT, x, 4) : standOn(x, -1, FL);
          // flowers behind his back, then lowered, then handed over
          if (s < T_DROP) reachTo(st, 1, [x + 30, stand - 30]);
          else if (s < T_GIVE - 0.3) reachTo(st, 1, [x - 20, stand + 10]);
          const gv = hold(s, T_GIVE - 0.3, T_GIVE + 0.7, 0.3); reachTo(st, gv, [FX + 50, SEAT - 76]);
          st.head = lerp(st.head, -10, hold(s, 0.3, T_HALL, 0.4));
          st.head = lerp(st.head, 6, hold(s, T_DOORW, T_DROP, 0.3));
          st.head = lerp(st.head, 28, hold(s, T_DROP, T_WALK, 0.4));
          const hg = win(s, T_HUG - 0.3, T_HUG) * (1 - win(s, T_TAP - 0.6, T_TAP - 0.4));
          reachTo(st, hg, [FX + 26, SEAT - 100], "b"); st.torso += 14 * hg; st.head = lerp(st.head, 14, hg);
          const tp = hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25); reachTo(st, tp, [FX + 58, SEAT - 30 + 4 * win(s, T_TAP - 0.08, T_TAP)]);
          return st;
        }

        // ---------- HTML overlays ----------
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:330px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:1770px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function camAt(s) {
          let cx = 1180, cy = 400, z = 1.5;
          if (s < T_LOOK) { cx = lerp(1180, 1000, sm(s, T_HALL - 0.5, T_DOORW)); z = lerp(1.5, 1.65, sm(s, T_HALL, T_LOOK)); }
          else if (s < T_BACKCAM) { const q = sm(s, T_LOOK, T_LOOK + 0.9); cx = lerp(1000, 560, q); z = lerp(1.65, 1.75, q); cy = lerp(400, 410, q); }
          else if (s < T_WALK + 0.3) { const q = sm(s, T_BACKCAM, T_BACKCAM + 0.6); cx = lerp(560, DOOR, q); z = lerp(1.75, 2.3, q); cy = lerp(410, 350, q); }
          else if (s < T_CTA) { const q = sm(s, T_WALK, T_ARR + 0.4); cx = lerp(DOOR, 620, q); z = lerp(2.3, 1.6, q); cy = lerp(350, 410, q); }
          else { const q = sm(s, T_CTA, T_SIG + 0.3); cx = lerp(620, FX + 50, q); z = lerp(1.6, 2.7, q); cy = lerp(410, SEAT - 60, q); }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "HE CAME HOME EARLY."], [1.5, "TO SURPRISE HER.", 2], [T_DOORW - 0.3, "THEN HE HEARD LAUGHING."], [T_LOOK + 0.5, "SHE WAS FEEDING HIS MOTHER.", 4], [T_WIPE, "NOBODY ASKED HER TO.", 0], [T_DROP, "IT STOPPED HIM COLD.", 3], [T_WALK + 0.4, "HE FELL IN LOVE AGAIN.", 3]];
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
          const s = t;
          const mp = drawFig(mom, livePose(momRaw, s, 0.7), 1);
          momBun.setAttribute("cx", r1(mp.head[0] - 25)); momBun.setAttribute("cy", r1(mp.head[1] - 16));
          const hp = drawFig(her, livePose(herRaw, s, 1.4), -1);
          bun.setAttribute("cx", r1(hp.head[0] + 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const hf = moving(s) ? -1 : -1;
          const ip = drawFig(him, livePose(himRaw, s, 0.3), hf);
          // bowl + spoon
          const bh = hp.hands[1];
          bowl.setAttribute("transform", `translate(${r1(bh[0])} ${r1(bh[1] + 4)})`);
          bowlSteam.forEach((e, i) => { const q = frac(s * 0.7 + i / 2); e.setAttribute("opacity", (0.7 * Math.sin(Math.PI * q)).toFixed(3)); e.setAttribute("transform", `translate(${r1(bh[0] - 6 + 12 * i)} ${r1(bh[1] - 6 - 14 * q)})`); });
          const sh = hp.hands[0], sOn = s < T_GIVE && hold(s, T_WIPE, T_WIPE + 0.9, 0.3) < 0.5;
          spoon.setAttribute("d", `M${r1(sh[0] + 4)} ${r1(sh[1] + 4)} L${r1(sh[0] - 22)} ${r1(sh[1] - 4)}`); spoon.setAttribute("opacity", sOn ? 1 : 0);
          const nk = hold(s, T_WIPE - 0.1, T_WIPE + 1.0, 0.2);
          napkin.setAttribute("opacity", nk > 0.4 ? 1 : 0); napkin.setAttribute("transform", `translate(${r1(sh[0] - 8)} ${r1(sh[1])})`);
          // bouquet: his hand → her hand
          const gq = sm(s, T_GIVE, T_GIVE + 0.5);
          const hb = ip.hands[0], rb = hp.hands[0];
          const bx = lerp(hb[0], rb[0], gq), by = lerp(hb[1], rb[1], gq);
          const brot = s < T_DROP ? 0 : s < T_GIVE - 0.3 ? 160 * sm(s, T_DROP, T_DROP + 0.4) : lerp(160, 0, sm(s, T_GIVE - 0.3, T_GIVE));
          bq.setAttribute("transform", `translate(${r1(bx)} ${r1(by - 24)}) rotate(${r1(brot)} 0 24)`);
          // FOLLOW tag
          const fl = sm(s, T_SIG - 0.2, T_SIG + 0.2), tapped = s > T_TAP;
          tCard.setAttribute("opacity", (1 - fl).toFixed(3));
          tF.setAttribute("opacity", fl.toFixed(3)); tF.setAttribute("transform", `translate(24 47) scale(${lerp(0.3, 1, backOut(fl)).toFixed(3)}) translate(-24 -47)`);
          tT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; tT.setAttribute("font-size", tapped ? 9.5 : 11.5);
          tR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); tT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(bx + 24 + Math.cos(aa) * 90 * Math.sqrt(q))} ${r1(by + 20 + Math.sin(aa) * 60 * Math.sqrt(q))}) scale(${(0.4 - 0.15 * q).toFixed(2)})`); });
          // tear
          const tq = clamp((s - T_TEAR) / 0.9, 0, 1);
          tear.setAttribute("opacity", tq > 0 && tq < 1 ? 1 : 0); tear.setAttribute("transform", `translate(${r1(ip.head[0] - 12)} ${r1(ip.head[1] + 4 + 40 * tq * tq)})`);
          // laugh hearts + big heart
          smiles.forEach((e, i) => { const q = hold(s, T_LAUGH + 0.1 * i, T_LAUGH + 1.4, 0.3); e.setAttribute("opacity", q.toFixed(3)); const h = i ? hp.head : mp.head; e.setAttribute("transform", `translate(${r1(h[0])} ${r1(h[1] - 60 - 24 * clamp(s - T_LAUGH, 0, 2))}) scale(${(0.6 * backOut(q)).toFixed(3)})`); });
          const bq2 = hold(s, T_HEART, T_CTA, 0.4);
          big.setAttribute("opacity", bq2.toFixed(3)); big.setAttribute("transform", `translate(${r1((ip.head[0] + hp.head[0]) / 2)} ${r1(hp.head[1] - 110 - 6 * Math.sin(s * 3))}) scale(${(1.5 * backOut(bq2)).toFixed(3)})`);

          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          const L2 = "SHE WAS FEEDING HIS MOTHER", L3 = "WHEN SHE THOUGHT NOBODY WAS WATCHING.";
          E("head").innerHTML = `<div>HE CAME HOME EARLY TO SURPRISE HER.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 30)))}&nbsp;</div>`;
          const TT = "WATCH HOW THEY TREAT YOUR FAMILY.";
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
