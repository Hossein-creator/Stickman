        // ---------- "the lunch bag" (ONE-SIDED LOVE, format 2, she loves, he ignores): kitchen in the morning, she stands at the counter with the lunch bag she packed. DAY 1 he stops, takes it, smiles. DAY 30 he takes it without looking up from his phone. DAY 90 he walks right past her held-out bag; her arm sinks, her heart breaks. DAY 365 he comes in, she is gone, no bag, only a note on the counter: "I WAS HERE EVERY MORNING." He looks around: nobody. FOLLOW: he turns the note over, the back says "+ FOLLOW", he taps it → red "FOLLOWING ✓". ----------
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
        const TX = 700, SHX = 790, HSTOP = 640, CT = FL - 175, NOTE0 = [860, CT - 30], H3 = 745;
        const OFFER = [SHX - 96, stand - 66];
        const C = [0, 5.5, 11.0, 16.5];
        const T_IN0 = 0.3, T_AR0 = 2.0, T_GIVE = 2.5, T_SMILE = 2.9, T_OUT0 = 3.9;
        const T_IN1 = 5.8, T_AR1 = 7.3, T_TAKE1 = 7.7, T_OUT1 = 8.3, T_C1 = 8.0;
        const T_IN2 = 11.3, T_PASS = 15.0, T_C2 = 13.2, T_DROPARM = 14.0, T_C3 = 14.7, T_SHAT = 15.8;
        const T_IN3 = 16.8, T_AR3 = 18.4, T_GRAB = 18.8, T_PICK = 19.9, T_READ = 20.6, T_LOOK = 22.2, T_BACK = 23.2;
        const T_L2 = 23.6, T_L3 = 24.6;
        const T_CTA = 25.4, T_SIG = 25.8, T_TAP = 27.0;
        const chap = (s) => (s < C[1] ? 0 : s < C[2] ? 1 : s < C[3] ? 2 : 3);

        // ---------- kitchen ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#14121a", opacity: 1 }, backG);
        const cold = svgEl("rect", { x: -1400, y: -1400, width: 3400, height: 3400, fill: "#0c1428", opacity: 0 }, backG);
        svgEl("rect", { x: 160, y: FL - 620, width: 1100, height: 620, fill: "#221f28", stroke: "#000", "stroke-width": 6 }, roomG);
        for (let y = FL - 600; y < FL; y += 40) svgEl("path", { d: `M160 ${y} L1260 ${y}`, stroke: "#1d1a22", "stroke-width": 3 }, roomG);
        // front door on the left
        svgEl("rect", { x: 230, y: FL - 330, width: 150, height: 330, fill: "url(#doorG)", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: 360, cy: FL - 165, r: 8, fill: "#d8b870", stroke: "#000", "stroke-width": 3 }, roomG);
        // window with morning sky
        const win1 = svgEl("rect", { x: 860, y: FL - 520, width: 220, height: 170, fill: "#f2c98a", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("circle", { cx: 1000, cy: FL - 400, r: 26, fill: "#fff2c8", opacity: 0.9 }, roomG);
        svgEl("path", { d: `M970 ${FL - 520} L970 ${FL - 350} M860 ${FL - 435} L1080 ${FL - 435}`, stroke: "#000", "stroke-width": 6 }, roomG);
        // counter + cabinets + mug
        svgEl("rect", { x: 820, y: CT, width: 420, height: FL - CT, fill: "#3a2e26", stroke: "#000", "stroke-width": 6 }, roomG);
        svgEl("rect", { x: 808, y: CT - 14, width: 444, height: 18, rx: 4, fill: "#cfc8bc", stroke: "#000", "stroke-width": 6 }, roomG);
        for (const x of [850, 990, 1130]) { svgEl("rect", { x, y: CT + 30, width: 100, height: FL - CT - 50, fill: "none", stroke: "#000", "stroke-width": 4 }, roomG); svgEl("path", { d: `M${x + 80} ${CT + 60} L${x + 80} ${CT + 90}`, stroke: "#c8c0b0", "stroke-width": 5 }, roomG); }
        svgEl("rect", { x: 1110, y: CT - 48, width: 34, height: 36, rx: 4, fill: "#e8e4dc", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("path", { d: `M1144 ${CT - 40} q16 0 16 12 q0 12 -16 12`, fill: "none", stroke: "#000", "stroke-width": 4 }, roomG);
        const sunBeam = svgEl("polygon", { points: `860,${FL - 520} 1080,${FL - 520} 820,${FL} 420,${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.22 }, beams);
        svgEl("rect", { x: -1400, y: FL - 12, width: 3400, height: 12, fill: "#2a2228", stroke: "#000", "stroke-width": 4 }, roomG);

        // ---------- props ----------
        const bagG = svgEl("g", {}, fxG);
        svgEl("path", { d: "M-22 0 L22 0 L20 -46 L14 -52 L-14 -52 L-20 -46 Z", fill: "#c89a60", stroke: "#000", "stroke-width": 4, "stroke-linejoin": "round" }, bagG);
        svgEl("path", { d: "M-20 -42 L20 -42", stroke: "#000", "stroke-width": 3 }, bagG);
        svgEl("path", { d: "M0 -14 C-10 -21 -7 -30 0 -25 C7 -30 10 -21 0 -14 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2 }, bagG);
        const noteG = svgEl("g", {}, fxG);
        const noteF = svgEl("g", {}, noteG), noteB = svgEl("g", { opacity: 0 }, noteG);
        svgEl("rect", { x: -54, y: -36, width: 108, height: 72, rx: 3, fill: "#fff6c8", stroke: "#000", "stroke-width": 4 }, noteF);
        for (const [y, txt] of [[-8, "I WAS HERE"], [12, "EVERY MORNING."]]) { const e = svgEl("text", { x: 0, y, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 11, fill: "#3a2a1a", "text-anchor": "middle" }, noteF); e.textContent = txt; }
        svgEl("path", { d: "M0 30 C-6 26 -4 21 0 24 C4 21 6 26 0 30 Z", fill: "#ff3b30" }, noteF);
        const nbRect = svgEl("rect", { x: -54, y: -36, width: 108, height: 72, rx: 3, fill: "#fff6c8", stroke: "#000", "stroke-width": 4 }, noteB);
        const nbPill = svgEl("rect", { x: -44, y: -15, width: 88, height: 30, rx: 15, fill: "#ffffff", stroke: "#ff3b30", "stroke-width": 3 }, noteB);
        const nbT = svgEl("text", { x: 0, y: 5, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 12, fill: "#ff3b30", "text-anchor": "middle" }, noteB);
        nbT.textContent = "+ FOLLOW";

        // ---------- figures + fx ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#ffffff", "#e2e2e2", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#ffffff", stroke: "#000", "stroke-width": 6 }, figG);
        const hisPhone = svgEl("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 3 }, fxG);
        const hisGlow = svgEl("circle", { r: 55, fill: "url(#phoneGlow2)", opacity: 0.7 }, fxG);
        const HEART = "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z";
        const hm = svgEl("g", { opacity: 0 }, fxG);
        svgEl("circle", { r: 60, fill: "url(#fireGlow)", opacity: 0.5 }, hm);
        const hmH = svgEl("path", { d: HEART, fill: "#ff3b30", stroke: "#000", "stroke-width": 5 }, hm);
        const cracks = ["M-2 -34 L6 -20 L-4 -8", "M-4 -8 L8 4 L-2 16", "M-2 16 L4 28 M-30 -30 L-18 -18 L-26 -6 M28 -28 L18 -14 L26 -2"].map((d) => svgEl("path", { d, fill: "none", stroke: "#000", "stroke-width": 5, "stroke-linejoin": "round", opacity: 0 }, hm));
        const shards = Array.from({ length: 6 }, (_, i) => svgEl("path", { d: ["M0 0 L-20 -16 L-6 -24 Z", "M0 0 L18 -18 L6 -26 Z", "M0 0 L-22 8 L-12 18 Z", "M0 0 L20 8 L10 20 Z", "M0 0 L-8 18 L6 22 Z", "M0 0 L-4 -20 L12 -14 Z"][i], fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        const smile = svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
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

        // ---------- him ----------
        const seg = (s, a, b, x0, x1) => lerp(x0, x1, clamp((s - a) / (b - a), 0, 1));
        function himX(s) {
          const ch = chap(s);
          if (ch === 0) return s < T_OUT0 ? seg(s, T_IN0, T_AR0, 1350, HSTOP) : seg(s, T_OUT0, C[1] - 0.2, HSTOP, -200);
          if (ch === 1) return s < T_OUT1 ? seg(s, T_IN1, T_AR1, 1350, HSTOP) : seg(s, T_OUT1, C[2] - 0.4, HSTOP, -200);
          if (ch === 2) return seg(s, T_IN2, T_PASS, 1350, -200);
          return seg(s, T_IN3, T_AR3, 1350, H3);
        }
        const moving = (s) => Math.abs(himX(s + 0.03) - himX(s - 0.03)) > 0.6;
        function himF(s) {
          const ch = chap(s);
          if (moving(s)) return himX(s + 0.03) < himX(s - 0.03) ? -1 : 1;
          if (ch === 3 && s > T_LOOK && s < T_BACK) return -1;
          return 1;
        }
        const phoneOn = (s) => (chap(s) === 1 || chap(s) === 2);
        function himRaw(s) {
          const ch = chap(s), x = himX(s), f = himF(s);
          const st = moving(s) ? walking(1350, x, phoneOn(s) ? 24 : 4) : standOn(x, f, FL);
          if (phoneOn(s)) { st.head = 24; reachTo(st, 1, [x + 40 * f, stand - 104], "b"); }
          if (ch === 0) {
            const k = hold(s, T_GIVE - 0.45, T_GIVE + 0.35, 0.3); reachTo(st, k, [OFFER[0] - 4, OFFER[1] - 6]); st.torso += 10 * k;
            st.head = lerp(st.head, -14, hold(s, T_SMILE - 0.2, T_OUT0, 0.3));
          }
          if (ch === 1) { const k = hold(s, T_TAKE1 - 0.35, T_TAKE1 + 0.25, 0.25); reachTo(st, k, [OFFER[0] - 4, OFFER[1] - 6]); }
          if (ch === 3) {
            const g = hold(s, T_GRAB - 0.3, T_GRAB + 0.5, 0.3); reachTo(st, g, [OFFER[0] + 6, OFFER[1] - 4]); st.torso += 8 * g;
            const pk = win(s, T_PICK - 0.5, T_PICK);
            if (s < T_PICK) { reachTo(st, pk, [NOTE0[0] - 20, NOTE0[1]]); st.torso += 22 * pk; }
            else {
              const rd = win(s, T_PICK, T_READ);
              reachTo(st, 1, [lerp(NOTE0[0] - 20, x + 72 * f, rd), lerp(NOTE0[1], stand - 70, rd)]);
              st.torso += 22 * (1 - rd);
              st.head = lerp(st.head, 14, rd);
              st.head = lerp(st.head, -18, hold(s, T_LOOK, T_BACK, 0.3));
              const tp = hold(s, T_TAP - 0.45, T_TAP + 0.4, 0.25); reachTo(st, tp, [x + 74 * f, stand - 80 + 5 * win(s, T_TAP - 0.08, T_TAP)], "b");
              st.head = lerp(st.head, 8, win(s, T_CTA, T_CTA + 0.5));
            }
          }
          return st;
        }
        // ---------- her ----------
        function offerK(s) {
          const ch = chap(s);
          if (ch === 0) return hold(s, 1.2, T_GIVE + 0.15, 0.5);
          if (ch === 1) return hold(s, 6.6, T_TAKE1 + 0.1, 0.5);
          if (ch === 2) return win(s, 11.8, 12.3) * (1 - win(s, T_DROPARM, T_DROPARM + 1.0));
          return 0;
        }
        function herRaw(s) {
          const ch = chap(s);
          const st = standOn(SHX, -1, FL);
          const k = offerK(s);
          const hasBag = bagHolder(s) === "her";
          reachTo(st, hasBag ? 1 : 0, [SHX - 34, stand - 18]);
          reachTo(st, k, OFFER);
          st.torso += 6 * k;
          if (ch === 0) st.head = lerp(st.head, -10, hold(s, T_SMILE - 0.3, T_OUT0 + 0.6, 0.3));
          if (ch === 1) st.head = lerp(st.head, 10, win(s, T_C1, T_C1 + 0.5));
          if (ch === 2) { st.head = lerp(st.head, -6, win(s, 12.0, 12.4)); st.head = lerp(st.head, 28, win(s, T_C2, T_C2 + 0.8)); st.torso += 6 * win(s, T_C3, T_C3 + 0.8); }
          return st;
        }
        function bagHolder(s) {
          const ch = chap(s);
          if (ch === 0) return s < T_GIVE + 0.1 ? "her" : "him";
          if (ch === 1) return s < T_TAKE1 ? "her" : "him";
          if (ch === 2) return "her";
          return null;
        }

        // ---------- HTML overlays ----------
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const tag = document.createElement("div");
        tag.style.cssText = "position:absolute;left:120px;top:1500px;font-family:HFMono,monospace;font-weight:700;font-size:30px;letter-spacing:0.18em;color:#ff6a60";
        E("stage").appendChild(tag);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:320px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const cut = document.createElement("div");
        cut.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(cut);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:540px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        let notePos = NOTE0;
        function camAt(s) {
          const ch = chap(s);
          let cx = TX, cy = 400, z = 1.45;
          if (ch === 0) z = lerp(1.4, 1.5, s / C[1]);
          if (ch === 1) z = lerp(1.45, 1.55, (s - C[1]) / 5.5);
          if (ch === 2) { z = lerp(1.45, 1.7, sm(s, T_C2, T_SHAT)); cx = lerp(TX, SHX - 30, sm(s, T_C2, T_SHAT)); cy = lerp(400, 390, sm(s, T_C2, T_SHAT)); }
          if (ch === 3) {
            if (s < T_PICK) { z = lerp(1.4, 1.6, sm(s, C[3], T_GRAB + 0.6)); cx = lerp(TX, 780, sm(s, C[3], T_AR3)); }
            else if (s < T_LOOK) { const q = sm(s, T_PICK, T_READ + 0.4); z = lerp(1.6, 2.5, q); cx = lerp(780, notePos[0], q); cy = lerp(400, notePos[1] + 30, q); }
            else if (s < T_CTA) { const q = sm(s, T_LOOK, T_LOOK + 0.8); z = lerp(2.5, 1.5, q); cx = lerp(notePos[0], TX, q); cy = lerp(notePos[1] + 30, 400, q); }
            else { const q = sm(s, T_CTA, T_SIG + 0.3); z = lerp(1.5, 2.6, q); cx = lerp(TX, notePos[0], q); cy = lerp(400, notePos[1] + 30, q); }
          }
          return [z, cx, cy];
        }
        const CAPS = [[0.3, "HIS LUNCH."], [1.3, "SHE PACKED IT FOR HIM."], [T_SMILE, "HE SMILES.", 1], [C[1] + 0.3, "HIS LUNCH."], [T_TAKE1 + 0.1, "HE DOESN'T LOOK UP.", 1], [C[2] + 0.3, "HIS LUNCH."], [12.6, "HE WALKS RIGHT PAST.", 1], [C[3] + 0.3, "NO LUNCH TODAY.", 0], [T_PICK - 0.6, "JUST A NOTE."], [T_READ + 0.2, ""], [T_LOOK, "HE LOOKS AROUND. NOBODY.", 3]];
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

        function render(t) {
          const s = t, ch = chap(s);
          const mp = drawFig(him, livePose(himRaw, s, 0.3), himF(s));
          const hOff = himX(s) < -150 || himX(s) > 1300;
          him.g.setAttribute("opacity", hOff ? 0 : 1);
          const hp = drawFig(her, livePose(herRaw, s, 1.4), -1);
          bun.setAttribute("cx", r1(hp.head[0] + 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          const herOn = ch < 3;
          her.g.setAttribute("opacity", herOn ? 1 : 0); bun.setAttribute("opacity", herOn ? 1 : 0);
          // bag
          const bh = bagHolder(s);
          bagG.setAttribute("opacity", bh ? 1 : 0);
          if (bh) { const hd = bh === "her" ? hp.hands[0] : mp.hands[0]; bagG.setAttribute("transform", `translate(${r1(hd[0])} ${r1(hd[1] + 44)})`); }
          // note
          noteG.setAttribute("opacity", ch === 3 ? 1 : 0);
          if (ch === 3) {
            notePos = s < T_PICK ? NOTE0 : [mp.hands[0][0], mp.hands[0][1] - 8];
            const fl = sm(s, T_SIG - 0.3, T_SIG + 0.1), sx = Math.abs(Math.cos(Math.PI * fl));
            const tapped = s > T_TAP;
            const bump = tapped ? 1 + 0.14 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
            noteG.setAttribute("transform", `translate(${r1(notePos[0])} ${r1(notePos[1])}) scale(${((s < T_PICK ? 0.7 : 1) * sx * bump).toFixed(3)} ${((s < T_PICK ? 0.7 : 1) * bump).toFixed(3)})`);
            noteF.setAttribute("opacity", fl < 0.5 ? 1 : 0); noteB.setAttribute("opacity", fl >= 0.5 ? 1 : 0);
            nbT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; nbT.setAttribute("font-size", tapped ? 10 : 12);
            nbPill.setAttribute("fill", tapped ? "#ff3b30" : "#ffffff"); nbT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          }
          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const pOn = phoneOn(s) && !hOff, pp = mp.hands[1];
          hisPhone.setAttribute("opacity", pOn ? 1 : 0); hisPhone.setAttribute("transform", `translate(${r1(pp[0])} ${r1(pp[1] - 4)})`);
          hisGlow.setAttribute("cx", r1(pp[0])); hisGlow.setAttribute("cy", r1(pp[1])); hisGlow.setAttribute("opacity", pOn ? (0.6 + 0.15 * Math.sin(s * 5)).toFixed(3) : 0);
          const sq = hold(s, T_SMILE, T_SMILE + 1.4, 0.3);
          smile.setAttribute("opacity", sq.toFixed(3)); smile.setAttribute("transform", `translate(${r1(mp.head[0] + 30)} ${r1(mp.head[1] - 70 - 30 * (s - T_SMILE))}) scale(${(0.9 * backOut(sq)).toFixed(3)})`);
          const tapped = s > T_TAP;
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(notePos[0] + Math.cos(aa) * 110 * Math.sqrt(q))} ${r1(notePos[1] + Math.sin(aa) * 70 * Math.sqrt(q))}) scale(${(0.45 - 0.2 * q).toFixed(2)})`); });
          // heart meter above her
          const shat = s > T_SHAT;
          hm.setAttribute("opacity", s > 0.3 && !shat && herOn ? 1 : 0);
          const jolt = [T_C1, T_C2, T_C3].reduce((j, tc) => j + (s > tc && s < tc + 0.25 ? 6 * Math.sin((s - tc) * 80) * (1 - (s - tc) / 0.25) : 0), 0);
          hm.setAttribute("transform", `translate(${r1(hp.head[0] + jolt)} ${r1(hp.head[1] - 100)}) scale(0.6)`);
          cracks.forEach((e, i) => e.setAttribute("opacity", s > [T_C1, T_C2, T_C3][i] ? 1 : 0));
          const lvl = (s > T_C1 ? 1 : 0) + (s > T_C2 ? 1 : 0) + (s > T_C3 ? 1 : 0) + (s > T_SHAT ? 1 : 0);
          hmH.setAttribute("fill", ["#ff3b30", "#e8332a", "#c42c26", "#9e2622", "#9e2622"][lvl]);
          her.g.style.filter = `brightness(${LIGHT[lvl].toFixed(3)})`;
          const shX = SHX, shY = stand - 230;
          shards.forEach((e, i) => { const q = clamp((s - T_SHAT) / 1.2, 0, 1), aa = (i / 6) * Math.PI * 2 + 0.4; const sx = shX + 70 * Math.cos(aa) * q, sy = shY + (-60 * Math.sin(aa) - 30) * q + 520 * q * q; e.setAttribute("opacity", shat && q < 1 ? (1 - q * q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(sx)} ${r1(sy)}) rotate(${r1(200 * q * (i % 2 ? 1 : -1))})`); });
          cold.setAttribute("opacity", (0.08 * ch + 0.12 * (ch === 3 ? 1 : 0)).toFixed(3));
          sunBeam.setAttribute("opacity", (0.22 - 0.04 * ch).toFixed(3));
          win1.setAttribute("fill", ch === 3 ? "#8a9ab8" : "#f2c98a");

          tag.textContent = s < T_L2 - 0.2 ? TAGS[ch].slice(0, Math.floor((s - C[ch]) * 20) + 1) : "";
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          let cf = 0; for (const cc of [C[1], C[2], C[3]]) cf = Math.max(cf, 1 - Math.abs(s - cc) / 0.14);
          cut.style.opacity = clamp(cf, 0, 1).toFixed(3);
          const L2 = "HE ONLY NOTICED", L3 = "WHEN IT STOPPED.";
          E("head").innerHTML = `<div>SHE PACKED HIS LUNCH EVERY MORNING.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "NOTICE THEM BEFORE THEY STOP.";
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
