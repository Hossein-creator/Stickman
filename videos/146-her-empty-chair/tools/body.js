        // ---------- "her empty chair" (viral remake of Golden Voices "His Wife Passed Away... Then He Brought the Judges to Tears", 3.6M): talent show stage, three judges in front (seen from behind). He walks on with a red rose and a microphone, puts the rose on an empty stool next to him and sings to it. Flashback (sepia): she is there, they slow-dance in the spotlight. Back: the stool is empty. She passed away last year. The judges cry, then stand up and applaud. He picks up the rose and looks up. FOLLOW: the big stage screen lights up "+ FOLLOW", the middle judge hits the button → red "FOLLOWING ✓". ----------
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
        const frontG = svgEl("g", {}, W);
        const frac = (v) => v - Math.floor(v);
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const stand = FL - Math.sqrt(LEG * LEG - 15 * 15);
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));

        // ---------- layout + beats ----------
        const TX = 610, HX = 560, STX = 700, STY = FL - 112, SCR = [610, FL - 470], JUD = [380, 610, 840];
        const T_IN = 0.3, T_AR = 2.0, T_ROSE = 2.7, T_SING = 3.9, T_FB0 = 5.4, T_FB1 = 7.8, T_PAST = 8.4, T_TEARS = 9.6, T_STAND = 11.2, T_PICK = 12.4, T_UPL = 13.2;
        const T_L2 = 14.0, T_L3 = 15.0;
        const T_CTA = 15.8, T_SIG = 16.3, T_TAP = 17.5;

        // ---------- stage ----------
        svgEl("polygon", { points: `-1400,${FL - 900} 3000,${FL - 900} 3000,${FL} -1400,${FL}`, fill: "#0c0a14", opacity: 1 }, backG);
        // curtains
        for (const [x0, d] of [[-200, 1], [1420, -1]]) for (let k = 0; k < 6; k++) svgEl("rect", { x: x0 + d * k * 46 - (d < 0 ? 46 : 0), y: FL - 900, width: 46, height: 900, fill: k % 2 ? "#5a0e18" : "#6e1420", stroke: "#000", "stroke-width": 4 }, roomG);
        svgEl("rect", { x: -200, y: FL - 900, width: 1620, height: 70, fill: "#6e1420", stroke: "#000", "stroke-width": 5 }, roomG);
        // screen
        svgEl("rect", { x: SCR[0] - 200, y: SCR[1] - 90, width: 400, height: 180, rx: 10, fill: "#101018", stroke: "#000", "stroke-width": 8 }, roomG);
        const scrGlow = svgEl("rect", { x: SCR[0] - 190, y: SCR[1] - 80, width: 380, height: 160, rx: 6, fill: "#1a1a2a" }, roomG);
        const scrHeart = svgEl("path", { d: "M0 30 C-66 -14 -50 -66 0 -36 C50 -66 66 -14 0 30 Z", transform: `translate(${SCR[0]} ${SCR[1] + 8}) scale(0.9)`, fill: "#3a1a22", stroke: "#000", "stroke-width": 4 }, roomG);
        const scrF = svgEl("g", { opacity: 0 }, roomG);
        const sfR = svgEl("rect", { x: SCR[0] - 150, y: SCR[1] - 36, width: 300, height: 72, rx: 36, fill: "#fff", stroke: "#ff3b30", "stroke-width": 7 }, scrF);
        const sfT = svgEl("text", { x: SCR[0], y: SCR[1] + 14, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 38, fill: "#ff3b30", "text-anchor": "middle" }, scrF);
        sfT.textContent = "+ FOLLOW";
        // stage floor edge
        svgEl("rect", { x: -1400, y: FL - 12, width: 3400, height: 40, fill: "#3a2a22", stroke: "#000", "stroke-width": 5 }, roomG);
        // stool
        svgEl("rect", { x: STX - 34, y: STY, width: 68, height: 14, rx: 5, fill: "#5a3e2a", stroke: "#000", "stroke-width": 5 }, roomG);
        for (const lx of [STX - 24, STX + 24]) svgEl("path", { d: `M${lx} ${STY + 14} L${lx + (lx < STX ? -8 : 8)} ${FL}`, stroke: "#3a2a1e", "stroke-width": 8 }, roomG);
        svgEl("path", { d: `M${STX - 28} ${FL - 50} L${STX + 28} ${FL - 50}`, stroke: "#3a2a1e", "stroke-width": 6 }, roomG);
        // spotlights
        const spotHim = svgEl("polygon", { points: `${HX - 30},${FL - 900} ${HX + 30},${FL - 900} ${HX + 150},${FL} ${HX - 150},${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0.45 }, beams);
        const spotChair = svgEl("polygon", { points: `${STX - 20},${FL - 900} ${STX + 20},${FL - 900} ${STX + 110},${FL} ${STX - 110},${FL}`, fill: "url(#beam)", filter: "url(#soft)", opacity: 0 }, beams);

        // ---------- props ----------
        const rose = svgEl("g", {}, fxG);
        svgEl("path", { d: "M0 0 L0 -60", stroke: "#2e6a2e", "stroke-width": 5, "stroke-linecap": "round" }, rose);
        svgEl("path", { d: "M0 -30 q12 -8 16 2 q-10 6 -16 -2", fill: "#3a8a3a", stroke: "#000", "stroke-width": 2 }, rose);
        svgEl("path", { d: "M-10 -62 q0 -16 10 -18 q10 2 10 18 q-10 8 -20 0 Z", fill: "#e0262c", stroke: "#000", "stroke-width": 3 }, rose);
        const mic = svgEl("g", {}, fxG);
        svgEl("path", { d: "M0 0 L0 -26", stroke: "#2a2a2a", "stroke-width": 7, "stroke-linecap": "round" }, mic);
        svgEl("circle", { cx: 0, cy: -32, r: 9, fill: "#8a8a92", stroke: "#000", "stroke-width": 3 }, mic);
        const notes = Array.from({ length: 6 }, (_, i) => { const e = svgEl("text", { "font-family": "serif", "font-weight": 700, "font-size": 30, fill: "#ffd890", stroke: "#000", "stroke-width": 1, opacity: 0 }, fxG); e.textContent = i % 2 ? "♪" : "♫"; return e; });

        // ---------- figures ----------
        const him = makeFig(figG, "#ffffff", "#dedede", true, "him");
        const her = makeFig(figG, "#fff2dc", "#e8dcc4", true, "her");
        const bun = svgEl("circle", { r: 15, fill: "#fff2dc", stroke: "#000", "stroke-width": 6 }, figG);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG);
        const burst = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 10 C-22 -3 -16 -22 0 -12 C16 -22 22 -3 0 10 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, fxG));
        // judges (from behind) + desk
        const judges = JUD.map((x) => {
          const g = svgEl("g", {}, frontG);
          const arms = svgEl("path", { fill: "none", stroke: "#000", "stroke-width": 14, "stroke-linecap": "round" }, g);
          const armsIn = svgEl("path", { fill: "none", stroke: "#2a2a34", "stroke-width": 8, "stroke-linecap": "round" }, g);
          const body = svgEl("path", { fill: "#2a2a34", stroke: "#000", "stroke-width": 5 }, g);
          const head = svgEl("circle", { r: 36, fill: "#2a2a34", stroke: "#000", "stroke-width": 5 }, g);
          const tear = svgEl("path", { d: "M0 -8 Q6 0 0 6 Q-6 0 0 -8 Z", fill: "#7ac0ff", stroke: "#000", "stroke-width": 2, opacity: 0 }, g);
          return { x, g, arms, armsIn, body, head, tear };
        });
        svgEl("rect", { x: -400, y: FL + 120, width: 2000, height: 200, fill: "#1a1418", stroke: "#000", "stroke-width": 6 }, frontG);
        svgEl("rect", { x: -400, y: FL + 112, width: 2000, height: 16, fill: "#3a2a2e", stroke: "#000", "stroke-width": 5 }, frontG);
        const buttons = JUD.map((x) => svgEl("path", { d: `M${x + 50} ${FL + 112} a18 14 0 0 1 36 0 Z`, fill: "#c82a2a", stroke: "#000", "stroke-width": 4 }, frontG));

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
        const himX = (s) => lerp(-250, HX, clamp((s - T_IN) / (T_AR - T_IN), 0, 1));
        const fbK = (s) => sm(s, T_FB0, T_FB0 + 0.5) * (1 - sm(s, T_FB1 - 0.5, T_FB1));
        function himRaw(s) {
          const x = himX(s);
          const st = s < T_AR ? walking(-250, x, 6) : standOn(x, 1, FL);
          // rose: carried, then placed on the stool
          const pl = hold(s, T_ROSE - 0.5, T_ROSE + 0.3, 0.35); reachTo(st, pl, [STX - 20, STY - 8]); st.torso += 14 * pl;
          if (s < T_ROSE - 0.5) reachTo(st, 1, [x + 44, stand - 60]);
          // mic to his mouth
          const sg = win(s, T_SING - 0.4, T_SING) * (1 - fbK(s));
          reachTo(st, sg, [x + 36, stand - 140], "b");
          st.head = lerp(st.head, -10 + 4 * Math.sin(s * 2.4), win(s, T_SING, T_SING + 0.5));
          // flashback dance
          const fb = fbK(s);
          reachTo(st, fb, [x + 80, stand - 100]); reachTo(st, fb, [x + 74, stand - 76], "b"); st.torso += 6 * fb; st.head = lerp(st.head, -4, fb);
          st.hx += 6 * Math.sin(s * 2.6) * fb;
          // looks down at the empty stool after the flashback
          st.head = lerp(st.head, 18, hold(s, T_FB1, T_TEARS, 0.4));
          // picks up the rose, looks up
          const pk = hold(s, T_PICK - 0.5, T_PICK + 0.2, 0.3); reachTo(st, pk, [STX - 20, STY - 8]); st.torso += 14 * pk;
          if (s > T_PICK) { reachTo(st, 1, [x + 44, stand - 96 - 10 * win(s, T_UPL, T_UPL + 0.6)]); }
          st.head = lerp(st.head, -26, win(s, T_UPL, T_UPL + 0.6));
          if (s > T_PICK) reachTo(st, 1, [x + 20, stand - 40], "b");
          st.head = lerp(st.head, -14, win(s, T_CTA, T_CTA + 0.5));
          return st;
        }
        function herRaw(s) {
          const st = standOn(HX + 92, -1, FL);
          reachTo(st, 1, [HX + 14, stand - 100]); reachTo(st, 1, [HX + 20, stand - 76], "b"); st.torso += 6; st.head = -6;
          st.hx += 6 * Math.sin(s * 2.6);
          return st;
        }

        // ---------- HTML overlays ----------
        const capCss = document.createElement("style");
        capCss.textContent = "#cap span.w { display: inline-block; margin: 0 0.16em; }";
        document.head.appendChild(capCss);
        const cap = document.createElement("div"); cap.id = "cap";
        cap.style.cssText = "position:absolute;left:100px;right:100px;top:330px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:44px;color:#fff;letter-spacing:0.06em;text-shadow:0 0 14px rgba(255,255,255,0.3)";
        E("stage").appendChild(cap);
        const sepia = document.createElement("div");
        sepia.style.cssText = "position:absolute;inset:0;background:radial-gradient(circle at 50% 60%, rgba(200,150,80,0.3), rgba(60,30,10,0.75));opacity:0";
        E("stage").appendChild(sepia);
        const tom = document.createElement("div");
        tom.style.cssText = "position:absolute;left:0;width:1080px;top:1790px;text-align:center;font-family:HFMono,monospace;font-weight:700;font-size:26px;letter-spacing:0.12em;color:#ffcf7a;text-shadow:0 0 8px #000,0 0 4px #000";
        E("stage").appendChild(tom);
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        function camAt(s) {
          let cx = lerp(420, TX, sm(s, 0, T_AR)), cy = 430, z = 1.4;
          const fb = sm(s, T_FB0 - 0.2, T_FB0 + 0.6) * (1 - sm(s, T_FB1, T_TEARS));
          z = lerp(z, 1.9, fb); cx = lerp(cx, HX + 50, fb); cy = lerp(cy, 360, fb);
          const tr = sm(s, T_TEARS - 0.2, T_TEARS + 0.6) * (1 - sm(s, T_STAND, T_STAND + 0.8));
          z = lerp(z, 1.6, tr); cy = lerp(cy, 560, tr);
          const c = sm(s, T_CTA, T_SIG + 0.3);
          z = lerp(z, 2.2, c); cx = lerp(cx, SCR[0], c); cy = lerp(cy, SCR[1] + 200, c);
          return [z, cx, cy];
        }
        const CAPS = [[0.4, "A TALENT SHOW."], [T_ROSE - 0.3, "HE PUT A ROSE ON AN EMPTY CHAIR.", 6], [T_SING + 0.2, "THEN HE SANG HER SONG.", 3], [T_FB0 + 0.1, "THEIR SONG.", 0], [T_PAST, "SHE PASSED AWAY LAST YEAR.", 1], [T_TEARS + 0.4, "THE JUDGES CRIED.", 2], [T_STAND + 0.2, "EVERYONE STOOD UP.", 1]];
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
          const c = camAt(s);
          cam.setAttribute("transform", `translate(540 1180) scale(${c[0].toFixed(4)}) translate(${r1(-c[1])} ${r1(-c[2])})`);
          const mp = drawFig(him, livePose(himRaw, s, 0.3), 1);
          const fb = fbK(s);
          const hp = drawFig(her, livePose(herRaw, s, 1.4), -1);
          bun.setAttribute("cx", r1(hp.head[0] + 25)); bun.setAttribute("cy", r1(hp.head[1] - 16));
          her.g.setAttribute("opacity", fb.toFixed(3)); bun.setAttribute("opacity", fb.toFixed(3));
          // rose
          let rp, rr = 0;
          if (s < T_ROSE) { rp = mp.hands[0]; rr = -10; }
          else if (s < T_PICK) { rp = [STX - 30, STY - 2]; rr = 80; }
          else { rp = mp.hands[0]; rr = 10; }
          rose.setAttribute("transform", `translate(${r1(rp[0])} ${r1(rp[1] + (s < T_ROSE || s > T_PICK ? 30 : 0))}) rotate(${rr})`);
          rose.setAttribute("opacity", fb > 0.5 ? 0 : 1);
          // mic
          const mh = mp.hands[1];
          mic.setAttribute("transform", `translate(${r1(mh[0])} ${r1(mh[1] + 6)}) rotate(20)`);
          mic.setAttribute("opacity", s > T_SING - 0.5 && fb < 0.5 ? 1 : 0);
          notes.forEach((e, i) => { const q = frac((s - T_SING) / 2.4 + i / 6); const on = s > T_SING + 0.3 && s < T_STAND && fb < 0.5; e.setAttribute("opacity", on ? (Math.sin(Math.PI * q) * 0.95).toFixed(3) : 0); e.setAttribute("x", r1(mp.head[0] + 40 + 120 * q + 10 * Math.sin(q * 9 + i))); e.setAttribute("y", r1(mp.head[1] - 10 - 160 * q)); });
          // spotlights
          spotChair.setAttribute("opacity", (0.5 * sm(s, T_PAST - 0.3, T_PAST + 0.5)).toFixed(3));
          spotHim.setAttribute("opacity", (0.45 + 0.1 * sm(s, T_STAND, T_STAND + 1)).toFixed(3));
          // judges
          judges.forEach((j, i) => {
            const up = sm(s, T_STAND + i * 0.15, T_STAND + 0.6 + i * 0.15);
            const hy = FL + 40 - 70 * up, x = j.x;
            j.head.setAttribute("cx", x); j.head.setAttribute("cy", r1(hy));
            j.body.setAttribute("d", `M${x - 62} ${r1(hy + 130)} Q${x - 60} ${r1(hy + 36)} ${x} ${r1(hy + 34)} Q${x + 60} ${r1(hy + 36)} ${x + 62} ${r1(hy + 130)} Z`);
            // arms: wipe eyes (tears), clap (stand), press (middle judge at CTA)
            const wipe = hold(s, T_TEARS + 0.5 + i * 0.3, T_STAND - 0.1, 0.3);
            const clap = s > T_STAND + 0.3 ? 1 - win(s, T_CTA, T_CTA + 0.4) : 0;
            const cl = Math.abs(Math.sin((s - T_STAND) * 9));
            const press = i === 1 ? hold(s, T_TAP - 0.5, T_TAP + 0.4, 0.25) : 0;
            let l = [x - 50, hy + 90], r = [x + 50, hy + 90];
            if (wipe > 0) { r = [lerp(r[0], x + 26, wipe), lerp(r[1], hy + 6, wipe)]; }
            if (clap > 0) { l = [lerp(l[0], x - 8 - 22 * cl, clap), lerp(l[1], hy - 70, clap)]; r = [lerp(r[0], x + 8 + 22 * cl, clap), lerp(r[1], hy - 70, clap)]; }
            if (press > 0) { r = [lerp(r[0], x + 68, press), lerp(r[1], FL + 100 + 6 * win(s, T_TAP - 0.08, T_TAP), press)]; }
            const d = `M${x - 46} ${r1(hy + 50)} L${r1(l[0])} ${r1(l[1])} M${x + 46} ${r1(hy + 50)} L${r1(r[0])} ${r1(r[1])}`;
            j.arms.setAttribute("d", d); j.armsIn.setAttribute("d", d);
            const tq = frac((s - T_TEARS - i * 0.4) / 1.2);
            j.tear.setAttribute("opacity", s > T_TEARS + i * 0.4 && s < T_STAND + 0.5 ? (1 - tq * tq).toFixed(3) : 0);
            j.tear.setAttribute("transform", `translate(${x + (i % 2 ? -30 : 30)} ${r1(hy + 4 + 40 * tq)}) scale(1.6)`);
          });
          buttons.forEach((b, i) => b.setAttribute("fill", i === 1 && s > T_TAP ? "#ff6a3a" : "#c82a2a"));
          // heart for her above the stool after he looks up
          const hq = sm(s, T_UPL + 0.2, T_UPL + 0.8);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(s, T_CTA, T_CTA + 0.4))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${STX} ${r1(STY - 200 - 30 * hq)}) scale(${(backOut(hq) * 1.8).toFixed(3)})`);
          // screen FOLLOW
          const sq = sm(s, T_SIG - 0.2, T_SIG + 0.3), tapped = s > T_TAP;
          scrF.setAttribute("opacity", sq.toFixed(3));
          const bump = tapped ? 1 + 0.08 * Math.sin(Math.PI * clamp((s - T_TAP) / 0.25, 0, 1)) : 1;
          scrF.setAttribute("transform", `translate(${SCR[0]} ${SCR[1]}) scale(${(lerp(0.6, 1, backOut(sq)) * bump).toFixed(3)}) translate(${-SCR[0]} ${-SCR[1]})`);
          scrHeart.setAttribute("opacity", (1 - sq).toFixed(3));
          scrGlow.setAttribute("fill", s > T_SIG ? "#3a1a22" : "#1a1a2a");
          sfR.setAttribute("fill", tapped ? "#ff3b30" : "#fff"); sfT.setAttribute("fill", tapped ? "#fff" : "#ff3b30");
          sfT.textContent = tapped ? "FOLLOWING ✓" : "+ FOLLOW"; sfT.setAttribute("font-size", tapped ? 31 : 38);
          burst.forEach((e, i) => { const q = clamp((s - T_TAP) / 0.9, 0, 1), aa = (i / 10) * Math.PI * 2; e.setAttribute("opacity", tapped && q < 1 ? (1 - q).toFixed(3) : 0); e.setAttribute("transform", `translate(${r1(SCR[0] + Math.cos(aa) * 240 * Math.sqrt(q))} ${r1(SCR[1] + Math.sin(aa) * 130 * Math.sqrt(q))}) scale(${(0.8 - 0.3 * q).toFixed(2)})`); });

          sepia.style.opacity = fb.toFixed(3);
          let ci = -1; for (let i = 0; i < CAPS.length; i++) if (s >= CAPS[i][0]) ci = i;
          cap.innerHTML = ci >= 0 && s < T_L2 - 0.3 ? slamHTML(CAPS[ci][1], CAPS[ci][0], s, CAPS[ci][2]) : "";
          const L2 = "HE STILL SINGS", L3 = "TO HER EMPTY CHAIR.";
          E("head").innerHTML = `<div>HIS WIFE PASSED AWAY.</div><div>${L2.slice(0, Math.max(0, Math.floor((s - T_L2) * 26)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((s - T_L3) * 26)))}&nbsp;</div>`;
          const TT = "SOME LOVE NEVER LEAVES THE STAGE.";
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
