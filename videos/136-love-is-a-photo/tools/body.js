        // ---------- "love is a photo. #38": winner split-screen format. Living room at night, a camera on a tripod with self-timer. BOTH SMILE: he sets the timer, runs to her, three flashes (wave, heads together, heart hands), the photos pop onto the wall, hug, heart. ONE SMILES: he sets the timer, runs to her, she stays on her phone in every shot, he taps her shoulder, she walks out of the picture; the last photo is only him. FOLLOW: the camera's flip screen shows "+ FOLLOW", he presses the shutter → flash → red "FOLLOWING ✓". ----------
        E("svg").children[1].style.display = "none";
        const SVG = E("svg");
        const sm = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };
        const PW = 1233, PY0 = 98, PY1 = 815, PK = 535 / 717, PX = 81;
        const G = 700, CX = 300, HX = 650, SHX = 740;
        const reachTo = (s, k, p, hand = "a") => { if (s[hand + "w"] < 1e-6) { s[hand + "tx"] = p[0]; s[hand + "ty"] = p[1]; s[hand + "w"] = k; return s; } s[hand + "w"] = Math.max(s[hand + "w"], k); s[hand + "tx"] = lerp(s[hand + "tx"], p[0], k); s[hand + "ty"] = lerp(s[hand + "ty"], p[1], k); return s; };
        const hold = (s, a, b, r = 0.2) => win(s, a, a + r) * (1 - win(s, b - r, b));
        const stY = G - Math.sqrt(LEG * LEG - 15 * 15);

        // ---------- beats ----------
        const T_PRESS = 0.5, T_RUN = 0.7, T_THERE = 1.7, T1 = 2.4, T2 = 4.2, T3 = 6.0, T_HUG = 6.6, T_HEART = 7.8;
        const T_TAPSH = 3.4, T_WALK = 4.6, T_GONE = 6.4;
        const T_H2 = 9.6, T_H3 = 10.8;
        const T_CTA = 12.6, T_TAG = 13.6, T_TAP = 14.9;
        const SHOTS = [T1, T2, T3];

        function makePanel(y0, id, warm) {
          const clip = svgEl("clipPath", { id: "clip" + id }, SVG.querySelector("defs"));
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0 }, clip);
          const g = svgEl("g", { transform: `translate(${PX} ${y0}) scale(${PK}) translate(0 ${-PY0})` }, SVG);
          const inner = svgEl("g", { "clip-path": `url(#clip${id})` }, g);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "url(#wallG)" }, inner);
          svgEl("rect", { x: 0, y: G, width: PW, height: PY1 - G, fill: "#17120d" }, inner);
          svgEl("path", { d: `M0 ${G} L${PW} ${G}`, stroke: "#000", "stroke-width": 5 }, inner);
          const glow = svgEl("circle", { cx: 700, cy: 420, r: 460, fill: "url(#lampG)", opacity: warm ? 0.75 : 0.15 }, inner);
          // floor lamp at the right
          svgEl("path", { d: `M1080 ${G} L1080 330 M1050 ${G} L1110 ${G}`, stroke: "#1a1a1a", "stroke-width": 8 }, inner);
          svgEl("path", { d: "M1046 270 L1114 270 L1136 334 L1024 334 Z", fill: warm ? "#f6dca0" : "#4a4640", stroke: "#000", "stroke-width": 6, "stroke-linejoin": "round" }, inner);
          const photos = svgEl("g", {}, inner);
          // tripod + camera
          svgEl("path", { d: `M${CX} 525 L${CX - 52} ${G} M${CX} 525 L${CX + 52} ${G} M${CX} 525 L${CX} ${G}`, stroke: "#1a1a1a", "stroke-width": 7, "stroke-linecap": "round" }, inner);
          const flip = svgEl("g", { opacity: 0 }, inner);
          const flipR = svgEl("rect", { x: -78, y: -46, width: 156, height: 92, rx: 10, fill: "#1c1c22", stroke: "#000", "stroke-width": 6 }, flip);
          const flipS = svgEl("rect", { x: -66, y: -36, width: 132, height: 72, rx: 6, fill: "#2a7bff" }, flip);
          const flipT = svgEl("text", { x: 0, y: 8, "font-family": "HFMono, monospace", "font-weight": 700, "font-size": 20, fill: "#fff", "text-anchor": "middle" }, flip);
          flipT.textContent = "+ FOLLOW";
          svgEl("rect", { x: CX - 42, y: 468, width: 84, height: 56, rx: 8, fill: "#2a2a30", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("rect", { x: CX - 16, y: 458, width: 30, height: 12, fill: "#2a2a30", stroke: "#000", "stroke-width": 4 }, inner);
          svgEl("circle", { cx: CX + 50, cy: 496, r: 20, fill: "#111", stroke: "#000", "stroke-width": 6 }, inner);
          svgEl("circle", { cx: CX + 52, cy: 494, r: 8, fill: "#3a4a6a" }, inner);
          const blink = svgEl("circle", { cx: CX - 28, cy: 480, r: 6, fill: "#ff3b30", opacity: 0 }, inner);
          const btn = svgEl("rect", { x: CX + 18, y: 460, width: 14, height: 8, fill: "#c0392b", stroke: "#000", "stroke-width": 3 }, inner);
          const beams = svgEl("g", {}, inner);
          const figs = svgEl("g", {}, inner);
          const fx = svgEl("g", {}, inner);
          const flash = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#fff", opacity: 0 }, inner);
          const dark = svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "#05070c", opacity: 0 }, inner);
          svgEl("rect", { x: 0, y: PY0, width: PW, height: PY1 - PY0, fill: "none", stroke: "#2c2c30", "stroke-width": 5 }, g);
          return { g, y0, glow, photos, flip, flipR, flipS, flipT, blink, btn, beams, figs, fx, flash, dark };
        }
        const top = makePanel(412, "T", true);
        const bot = makePanel(1010, "B", false);

        // mini photos on the wall: kinds per figure: "w" smile white, "g" gray, "p" gray on phone, "h" heart between
        function miniPhoto(P2, x, y, spec) {
          const g = svgEl("g", { opacity: 0 }, P2.photos);
          svgEl("rect", { x: -62, y: -48, width: 124, height: 96, fill: "#f4f0e6", stroke: "#000", "stroke-width": 5 }, g);
          svgEl("rect", { x: -52, y: -38, width: 104, height: 66, fill: spec.dark ? "#1a1c24" : "#3a3020" }, g);
          for (const f of spec.figs) {
            const c = f.c || "#fff";
            svgEl("path", { d: `M${f.x} ${-8 + (f.tilt || 0)} L${f.x} 14 M${f.x} 14 L${f.x - 7} 28 M${f.x} 14 L${f.x + 7} 28`, stroke: c, "stroke-width": 4, "stroke-linecap": "round" }, g);
            svgEl("circle", { cx: f.x + (f.tilt || 0), cy: -16, r: 8, fill: c, stroke: "#000", "stroke-width": 2 }, g);
            if (f.wave) svgEl("path", { d: `M${f.x} -2 L${f.x + f.wave * 12} -20`, stroke: c, "stroke-width": 4, "stroke-linecap": "round" }, g);
            if (f.phone) { svgEl("path", { d: `M${f.x} -2 L${f.x + 9} 2`, stroke: c, "stroke-width": 4, "stroke-linecap": "round" }, g); svgEl("rect", { x: f.x + 7, y: -2, width: 6, height: 9, fill: "#6aa8ff" }, g); }
          }
          if (spec.heart) svgEl("path", { d: "M0 6 C-10 -1 -7 -10 0 -5 C7 -10 10 -1 0 6 Z", transform: "translate(0 -30)", fill: "#ff3b30", stroke: "#000", "stroke-width": 1.5 }, g);
          return { g, x, y };
        }
        const PH = [[560, 230], [720, 210], [880, 230]];
        const topPh = [
          miniPhoto(top, ...PH[0], { figs: [{ x: -14, wave: -1 }, { x: 14, wave: 1 }] }),
          miniPhoto(top, ...PH[1], { figs: [{ x: -12, tilt: 4 }, { x: 12, tilt: -4 }], heart: false }),
          miniPhoto(top, ...PH[2], { figs: [{ x: -12 }, { x: 12 }], heart: true }),
        ];
        const botPh = [
          miniPhoto(bot, ...PH[0], { dark: true, figs: [{ x: -14, wave: -1, c: "#bbb" }, { x: 14, phone: true, c: "#888" }] }),
          miniPhoto(bot, ...PH[1], { dark: true, figs: [{ x: -14, c: "#bbb", wave: 1 }, { x: 14, phone: true, c: "#888" }] }),
          miniPhoto(bot, ...PH[2], { dark: true, figs: [{ x: -14, c: "#bbb" }] }),
        ];
        const drawPhotos = (arr, t) => arr.forEach((p, i) => { const q = sm(t, SHOTS[i] + 0.25, SHOTS[i] + 0.7); p.g.setAttribute("opacity", q.toFixed(3)); p.g.setAttribute("transform", `translate(${p.x} ${r1(p.y + 20 * (1 - q))}) rotate(${r1((i - 1) * 4 * q + 20 * (1 - q))}) scale(${(0.6 + 0.4 * backOut(q)).toFixed(3)})`); });
        const flashAt = (t, shots) => { let v = 0; for (const s of shots) v = Math.max(v, win(t, s - 0.03, s) * (1 - win(t, s + 0.05, s + 0.45))); return v; };
        const blinkAt = (t) => { let on = 0; for (const s of SHOTS) { const s0 = s === T1 ? T_PRESS + 0.2 : s - 1.4; if (t > s0 && t < s) on = Math.sin((t - s0) * Math.PI * (2 + 4 * (t - s0) / (s - s0))) > 0 ? 1 : 0; } return on; };

        // ---------- poses ----------
        const walkPose = (x, f, t, t0, sp = 7.5) => { const st = standOn(x, f, G); const ph = (t - t0) * sp; st.ax = x + 22 * Math.sin(ph); st.bx = x - 22 * Math.sin(ph); st.ay = G - 10 * Math.max(0, Math.cos(ph)); st.by = G - 10 * Math.max(0, -Math.cos(ph)); return st; };
        const runX = (t) => lerp(CX + 90, HX, sm(t, T_RUN, T_THERE)) + lerp(0, CX + 130 - HX, sm(t, T_CTA, T_CTA + 1.0));
        function himBase(t) {
          const x = runX(t), moving = (t > T_RUN && t < T_THERE) || (t > T_CTA && t < T_CTA + 1.0);
          const f = t < T_RUN + 0.05 || t > T_CTA ? -1 : 1;
          const st = moving ? walkPose(x, f, t, T_RUN, 10) : standOn(x, -1, G);
          const pr = hold(t, T_PRESS - 0.35, T_PRESS + 0.2, 0.2); reachTo(st, pr, [CX + 24, 456 + 6 * win(t, T_PRESS - 0.05, T_PRESS)], "a");
          const tap = hold(t, T_TAP - 0.5, T_TAP + 0.5, 0.3); reachTo(st, tap, [CX + 24, 456 + 6 * win(t, T_TAP - 0.08, T_TAP)], "a");
          st.torso += 10 * Math.max(pr, tap);
          return st;
        }
        function topHim(t) {
          const st = himBase(t);
          const p1 = hold(t, T1 - 0.6, T1 + 0.4); reachTo(st, p1, [HX - 40, stY - 175 + 8 * Math.sin(t * 14)], "a");
          const p2 = hold(t, T2 - 0.7, T2 + 0.4); st.head = lerp(st.head, -18, p2); st.torso -= 6 * p2; reachTo(st, p2, [SHX - 20, stY - 110], "b");
          const p3 = hold(t, T3 - 0.7, T3 + 0.4); reachTo(st, p3, [(HX + SHX) / 2 - 6, stY - 190], "a"); reachTo(st, p3, [(HX + SHX) / 2 - 18, stY - 170], "b");
          const hg = hold(t, T_HUG, T_CTA, 0.5); reachTo(st, hg, [SHX - 8, stY - 100], "b"); st.head = lerp(st.head, -14, hg); st.torso -= 8 * hg;
          return st;
        }
        function topHer(t) {
          const st = standOn(SHX, -1, G);
          const p1 = hold(t, T1 - 0.6, T1 + 0.4); reachTo(st, p1, [SHX - 30, stY - 178 + 8 * Math.sin(t * 14 + 1)], "a");
          const p2 = hold(t, T2 - 0.7, T2 + 0.4); st.head = lerp(st.head, 22, p2); st.torso += 8 * p2;
          const p3 = hold(t, T3 - 0.7, T3 + 0.4); reachTo(st, p3, [(HX + SHX) / 2 + 6, stY - 190], "a"); reachTo(st, p3, [(HX + SHX) / 2 + 18, stY - 170], "b");
          const hg = hold(t, T_HUG, DUR, 0.5); st.head = lerp(st.head, 18, hg); st.torso += 8 * hg; reachTo(st, hg * (1 - hold(t, T_CTA, DUR, 0.5)), [HX + 10, stY - 96], "a");
          st.head = lerp(st.head, 0, win(t, T_CTA, T_CTA + 0.6));
          return st;
        }
        function botHim(t) {
          const st = himBase(t);
          const p1 = hold(t, T1 - 0.6, T1 + 0.4); reachTo(st, p1, [HX - 40, stY - 175 + 8 * Math.sin(t * 14)], "a");
          const ts = hold(t, T_TAPSH - 0.4, T_TAPSH + 0.6); reachTo(st, ts, [SHX - 24, stY - 104 + 6 * Math.sin(t * 16)], "b"); st.head = lerp(st.head, -10, ts);
          const p2 = hold(t, T2 - 0.6, T2 + 0.4); reachTo(st, p2, [HX - 34, stY - 160], "a");
          const lk = win(t, T_WALK + 0.4, T_WALK + 1.2); st.head = lerp(st.head, -24, lk * (1 - win(t, T3 - 0.6, T3 - 0.2)));
          const sad = win(t, T3 + 0.4, T3 + 1.2); st.head = lerp(st.head, 28, sad); st.torso = lerp(st.torso, 10, sad);
          return st;
        }
        const botSheX = (t) => lerp(SHX, 1420, sm(t, T_WALK, T_GONE));
        function botHer(t) {
          const x = botSheX(t), walking = t > T_WALK;
          const st = walking ? walkPose(x, 1, t, T_WALK) : standOn(x, 1, G);
          st.head = 24;
          reachTo(st, 1, [x + 40, stY - 112], "b");
          reachTo(st, 1, [x + 30, stY - 102], "a");
          st.torso += 4 * hold(t, T_TAPSH, T_TAPSH + 0.8);
          return st;
        }
        const mkFig = (P2, white, kind) => makeFig(P2.figs, white ? "#ffffff" : kind === "her" ? "#8e8e8e" : "#9a9a9a", white ? "#e0e0e0" : "#767676", white, kind + (white ? "T" : "B"));
        const TF = { bun: svgEl("circle", { r: 15, fill: "#fff", stroke: "#000", "stroke-width": 6 }, top.figs), her: mkFig(top, true, "her"), him: mkFig(top, true, "him") };
        const BF = { bun: svgEl("circle", { r: 15, fill: "#8e8e8e", stroke: "#000", "stroke-width": 6 }, bot.figs), her: mkFig(bot, false, "her"), him: mkFig(bot, false, "him") };
        const phone = svgEl("rect", { x: -10, y: -16, width: 20, height: 32, rx: 4, fill: "#bfe0ff", stroke: "#000", "stroke-width": 4 }, bot.fx);
        const phoneGlow = svgEl("circle", { r: 70, fill: "url(#phoneGlow)", opacity: 0.8 }, bot.fx);
        const redSpot = svgEl("polygon", { fill: "url(#redBeam)", filter: "url(#soft)", opacity: 0 }, top.beams);
        const bigHeart = svgEl("path", { d: "M0 12 C-26 -4 -19 -26 0 -14 C19 -26 26 -4 0 12 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 3, opacity: 0 }, top.fx);
        const minis = Array.from({ length: 10 }, () => svgEl("path", { d: "M0 6 C-13 -2 -9 -13 0 -7 C9 -13 13 -2 0 6 Z", fill: "#ff3b30", stroke: "#000", "stroke-width": 2, opacity: 0 }, top.fx));

        // ---------- labels ----------
        const label = (x, y, size, col) => { const d = document.createElement("div"); d.className = "mono"; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;letter-spacing:0.16em;color:${col}`; E("stage").appendChild(d); return d; };
        const topT = label(PX + 44, 412 + 26, 30, "#ffffff"), topS = label(PX + 44, 412 + 66, 19, "#c8c8c8");
        const botT = label(PX + 44, 1010 + 26, 30, "#a8a8a8"), botS = label(PX + 44, 1010 + 66, 19, "#a8a8a8");
        topT.textContent = "BOTH SMILE"; botT.textContent = "ONE SMILES";
        topT.style.textShadow = "0 0 12px rgba(255,255,255,0.35)";
        const typed = (seq, t, cps = 16) => { let cur = null; for (const s of seq) if (t >= s[0]) cur = s; if (!cur) return ["", null]; const n = Math.floor((t - cur[0]) * cps); return [cur[1].slice(0, n), cur[2] || null]; };
        const TOPSEQ = [[0.05, "HE SETS THE TIMER"], [T_THERE, "3... 2... 1..."], [T2 - 0.5, "THEY BOTH SHOW UP"], [T_HUG, "EVERY PHOTO IS THEM", "#ff6a60"]];
        const BOTSEQ = [[0.05, "HE SETS THE TIMER"], [T_THERE, "SHE'S ON HER PHONE", "#ff3b30"], [T_TAPSH - 0.4, "HE TAPS HER SHOULDER"], [T_WALK, "SHE WALKS OUT OF THE PICTURE", "#ff3b30"], [T3 + 0.4, "ONLY HIM", "#ff3b30"]];
        E("head").style.top = "236px";
        E("head").style.fontSize = "30px";
        E("head").style.letterSpacing = "0.16em";
        E("head").style.lineHeight = "1.6";
        const tom = label(0, 590, 26, "#ffcf7a"); tom.style.width = "1080px"; tom.style.textAlign = "center";
        const fade = document.createElement("div");
        fade.style.cssText = "position:absolute;inset:0;background:#000;opacity:0";
        E("stage").appendChild(fade);

        const FLIP = [CX - 45, 385];
        const CF = [520, 470], CS = [540, 1060], ZK = 1.25;
        const zoomK = (t) => sm(t, T_CTA - 0.1, T_CTA + 1.0);
        const cam = (t) => { const q = zoomK(t), z = lerp(PK, ZK, q), s0 = [PX + CF[0] * PK, top.y0 + (CF[1] - PY0) * PK]; return { z, ox: lerp(s0[0], CS[0], q) - CF[0] * z, oy: lerp(s0[1], CS[1], q) - (CF[1] - PY0) * z }; };

        function render(t) {
          // ---- top
          drawPhotos(topPh, t);
          const hf = t < T_RUN + 0.05 || t > T_CTA ? -1 : 1;
          drawFig(TF.him, livePose(topHim, t, 1.3), (t > T_RUN && t < T_THERE) ? 1 : -1);
          const hp = drawFig(TF.her, livePose(topHer, t, 0.4), -1);
          TF.bun.setAttribute("cx", r1(hp.head[0] + 25)); TF.bun.setAttribute("cy", r1(hp.head[1] - 16));
          top.blink.setAttribute("opacity", t < T3 + 0.1 ? blinkAt(t) : 0);
          const popped = t > T_TAP;
          top.flash.setAttribute("opacity", (0.75 * flashAt(t, [...SHOTS, T_TAP + 0.05])).toFixed(3));
          redSpot.setAttribute("points", `${(HX + SHX) / 2 - 60},${PY0} ${(HX + SHX) / 2 + 60},${PY0} ${(HX + SHX) / 2 + 230},${G} ${(HX + SHX) / 2 - 230},${G}`);
          redSpot.setAttribute("opacity", (0.4 * win(t, T_HEART, T_HEART + 0.5) * (1 - win(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          const hq = sm(t, T_HEART, T_HEART + 0.6);
          bigHeart.setAttribute("opacity", (hq * (1 - sm(t, T_CTA, T_CTA + 0.5))).toFixed(3));
          bigHeart.setAttribute("transform", `translate(${(HX + SHX) / 2} ${r1(stY - 205 - 10 * hq)}) scale(${(backOut(hq) * 1.4).toFixed(3)})`);
          // flip screen FOLLOW
          const fq = sm(t, T_TAG, T_TAG + 0.5);
          top.flip.setAttribute("opacity", Math.min(1, fq * 2).toFixed(3));
          const pk = popped ? 1 + 0.12 * Math.sin(Math.PI * clamp((t - T_TAP) / 0.25, 0, 1)) : 1;
          top.flip.setAttribute("transform", `translate(${FLIP[0]} ${r1(lerp(470, FLIP[1], backOut(fq)))}) scale(${(pk * lerp(0.4, 1, fq)).toFixed(3)})`);
          top.flipS.setAttribute("fill", popped ? "#e0261c" : "#2a7bff");
          top.flipT.textContent = popped ? "FOLLOWING ✓" : "+ FOLLOW"; top.flipT.setAttribute("font-size", popped ? 17 : 20);
          minis.forEach((h, i) => { const q = clamp((t - T_TAP) / 1.4, 0, 1), a = (i / 10) * Math.PI * 2; h.setAttribute("opacity", popped && q < 1 ? (1 - q).toFixed(3) : 0); h.setAttribute("transform", `translate(${r1(FLIP[0] + Math.cos(a) * 190 * Math.sqrt(q))} ${r1(FLIP[1] + Math.sin(a) * 110 * Math.sqrt(q) - 60 * q)}) scale(${(1.2 - 0.4 * q).toFixed(3)})`); });
          const cm = cam(t);
          top.g.setAttribute("transform", `translate(${r1(cm.ox)} ${r1(cm.oy)}) scale(${cm.z.toFixed(4)}) translate(0 ${-PY0})`);
          const zq = zoomK(t);
          bot.g.setAttribute("opacity", (1 - zq).toFixed(3));
          [topT, topS, botT, botS].forEach((d) => (d.style.opacity = (1 - zq).toFixed(3)));

          // ---- bottom
          drawPhotos(botPh, t);
          drawFig(BF.him, livePose(botHim, t, 2.0), (t > T_RUN && t < T_THERE) ? 1 : -1);
          const sp = drawFig(BF.her, livePose(botHer, t, 0.9), 1);
          BF.bun.setAttribute("cx", r1(sp.head[0] - 25)); BF.bun.setAttribute("cy", r1(sp.head[1] - 16));
          bot.blink.setAttribute("opacity", t < T3 + 0.1 ? blinkAt(t) : 0);
          bot.flash.setAttribute("opacity", (0.6 * flashAt(t, SHOTS)).toFixed(3));
          const ph = sp.hands[1];
          phone.setAttribute("transform", `translate(${r1(ph[0])} ${r1(ph[1] - 6)})`);
          phoneGlow.setAttribute("cx", r1(ph[0])); phoneGlow.setAttribute("cy", r1(ph[1])); phoneGlow.setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 5)).toFixed(3));
          bot.dark.setAttribute("opacity", (0.4 * win(t, T3 + 0.3, T3 + 2.5)).toFixed(3));

          const [ts, tc] = typed(TOPSEQ, t); topS.textContent = ts; topS.style.color = tc || "#c8c8c8";
          const [bs, bc] = typed(BOTSEQ, t); botS.textContent = bs; botS.style.color = bc || "#a8a8a8";
          const L2 = "HE SMILED IN EVERY PHOTO.", L3 = "SHE WAS NEVER REALLY IN ONE.";
          E("head").innerHTML = `<div>LOVE IS A PHOTO. #38</div><div>${L2.slice(0, Math.max(0, Math.floor((t - T_H2) * 30)))}&nbsp;</div><div style="color:#ff6a60">${L3.slice(0, Math.max(0, Math.floor((t - T_H3) * 30)))}&nbsp;</div>`;
          const TT = "LOVE IS A ... #39 TOMORROW";
          tom.textContent = TT.slice(0, Math.max(0, Math.floor((t - T_TAP - 0.5) * 28)));
          fade.style.opacity = win(t, DUR - 0.35, DUR - 0.02).toFixed(3);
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
