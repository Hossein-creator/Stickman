        // ---------- rig3 (2026-12-15, "smoother" update after the user's 3 reference shorts) ----------
        // colored figures with a soft darker outline instead of black, planted-feet walk cycle, bold Inter titles.
        // use: put the line //#include rig3 at the top of tools/body.js; render at 60 fps.
        (function () {
          const st = document.createElement("style");
          st.textContent = '@font-face{font-family:"InterX";src:url("assets/fonts/Inter-Black.otf") format("opentype");font-weight:900}.bold{position:absolute;font-family:"InterX",sans-serif;font-weight:900;white-space:nowrap}';
          document.head.appendChild(st);
        })();
        const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
        const shade = (h, k) => "#" + hexRgb(h).map((v) => Math.round(clamp(v * k, 0, 255)).toString(16).padStart(2, "0")).join("");
        const sm3 = (t, a, b) => { const p = clamp((t - a) / (b - a), 0, 1); return p * p * p * (p * (6 * p - 15) + 10); };
        const hold3 = (t, a, b, r = 0.25) => sm3(t, a, a + r) * (1 - sm3(t, b - r, b));
        // colored stickman: same parts as the kit rig, so drawFig/livePose work unchanged
        function makeFig3(parent, col, id, glow = true) {
          const p = makeFig(parent, col, shade(col, 0.68), glow, id);
          for (const n of ["armB", "legB", "torso", "legF", "armF"]) { p[n][0].setAttribute("stroke", shade(col, 0.35)); p[n][0].setAttribute("stroke-width", 30); }
          p.head.setAttribute("stroke", shade(col, 0.35)); p.head.setAttribute("stroke-width", 5);
          return p;
        }
        // walk with planted feet: d = distance walked (px, >=0), dir = +1 right / -1 left, stride S
        function walk3(x0, dir, d, fy, S = 62) {
          const x = x0 + dir * d;
          const foot = (dd) => {
            const c = ((dd % (2 * S)) + 2 * S) % (2 * S), d0 = dd - c;
            if (c < S) return [x0 + dir * (d0 + S / 2), 0];
            const q = (c - S) / S, e = q * q * (3 - 2 * q);
            return [x0 + dir * (d0 + S / 2 + 2 * S * e), Math.sin(Math.PI * q) * 22];
          };
          const [ax, al] = foot(d), [bx, bl] = foot(d + S);
          const s = standOn(x, dir, fy);
          s.ax = ax; s.ay = fy - al; s.bx = bx; s.by = fy - bl;
          const ph = (d / S) * Math.PI;
          s.hy += -6 * Math.abs(Math.sin(ph)) + 3;
          s.torso += 5;
          s.ash = 8 + 26 * Math.sin(ph); s.bsh = -4 - 26 * Math.sin(ph);
          return s;
        }
        // distance walked between t0 and t1 at speed v (px/s), eased start and stop
        const walkD = (t, t0, t1, v) => { const T = t1 - t0, a = 0.3; if (t <= t0) return 0; const tt = Math.min(t, t1) - t0; const acc = (x) => (x < a ? (x * x) / (2 * a) : x - a / 2); const full = acc(T / 2) * 2; return v * (tt < T / 2 ? acc(tt) : full - acc(T - tt)); };
