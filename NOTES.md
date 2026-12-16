# Notes

Claude's running notes. Newest on top. Everything Claude wants to remember goes here (or in the matching file), not on the computer.

## 2026-11-10 (stats applied)
- User: "pass es genau so an" → decisions written in REFERENCE-ANALYSIS.md (≤15 s everything, own honest line instead of a famous quote, conflict in frame 1, numbered LOVE IS A #N, question at the end of the caption).
- Re-cut the unposted 81 (19 → 15 s, "#11", honest line "HE WASN'T TOO WEAK. HE WAS HOLDING IT ALONE.", "#12 TOMORROW"), 82 (31 → 15 s, 4 fast chapters, honest line "HE DIDN'T STOP LOVING HER. / HE GOT TIRED OF LOVING ALONE.") and 83 (33 → 15 s via a story-time warp in body.js + M() in sfx.mjs; honest line "THEY DIDN'T FALL OUT OF LOVE. / THEY FELL INTO DEBT."). New captions end with a question. Re-sent as Telegram 91-93.
- Trick for cutting an existing reel: warp(v) maps video time to story time; use own liveS/blendS (kit blend clamps to DUR).

## 2026-11-10 (stats)
- User sent the analysis (artifact MxJf1BA9dey8ZwQGfvZJW2). Main facts + new rules written in REFERENCE-ANALYSIS.md → "STATS 2026-11-10". Open questions to the user: keep the quote even though it makes reels longer and the analysis says foreign quotes look like a repost page? Keep ONE-SIDED LOVE at 31 s or cut to ~15 s?

## 2026-11-10 (upload remake)
- User uploaded a @moneyinmono reel (two weddings: big party → debt vs small wedding → own house) and asked for an exact 1:1 copy incl. lighting and props. Explained: exact copies of another creator's work are not ok (copyright + reposts get flagged); remade the story/message in our own design instead (reel 83). Do the same for future uploads.

## 2026-11-10 (format 2)
- User wants a drama format: one is deeply in love, the other has no interest and ignores them; may be longer but must be clear. Built as reel 82 "One-Sided Love" (chapters, cracking heart meter, color loss). Mix per run now 2 LOVE IS A + 1 ONE-SIDED LOVE + 1 remake. 37 s reel renders in ~4 min (foreground ok).

## 2026-11-10 (strategy change)
- User: views are not like before and no new followers. Change the strategy, use what worked (WINNER FORMAT, reel 36), and end every video with a follow ask that isn't boring.
- New: 3 winner-format reels + 1 remake per run; quote stays (user wants it) but runs over the still-moving payoff instead of a static black card; follow ask built into the payoff (heart → FOLLOW button, characters point, next-story tease); last frame loops to the first. Written in REFERENCE-ANALYSIS.md, GENERATE.md, DAILY-JOB.md.

## 2026-11-07 (rule change)
- User: our videos no longer get much attention. From now on only remake videos that get **very much attention** on social media. Rule written in `GENERATE.md`: pass = ≥ 1M views, rank by views (outlier score only as tie-breaker). Runs 7-9 used small-channel outliers (37k-320k views): that is the likely reason.

## 2026-11-07
- Generate run 9: reels 69-72 (check: `viral/2026-11-06-check.md`).
- The cloud container restarted twice during a background render and killed it, so reel 69 reached Telegram late (user asked why it wasn't sent). Now: commit each reel's source right after writing it, and render in the foreground (about 1.5-2.5 min per reel, timeout 600000) so a restart can't silently drop a video.
- A twist ending works for "double standard" stories (reel 72: "THAT'S PRIVATE!" → her phone is full of him). It keeps the reel wholesome instead of toxic.

## 2026-11-05
- Generate run 8: reels 65-68 (check: `viral/2026-11-05-check.md`). Same research method as run 7 (search filters + channel medians). Channels without a Shorts tab: take the median of the last 30 `/videos`. Skip huge outliers on tiny medians (under ~500) as noise.
- Winner format also works as "X VS Y" (reel 65 LUST VS LOVE): both panels start the same, one test splits them.
- Faces are never drawn: show feelings with props (red nose for a cold, shiver lines, sweat drop, broken heart, rain on one person only).

## 2026-11-04
- Generate run 7: reels 61-64 (check: `viral/2026-11-04-check.md`).
- Research: channel RSS (`/feeds/videos.xml`) now gives 404. Use YouTube search filters instead: `sp=CAMSBggEEAEYAQ%3D%3D` (this month, by views, under 4 min) and `sp=CAMSBggDEAEYAQ%3D%3D` (this week). The old `CAMSAggE` filter no longer works. Get the channel median from the flat list `/channel/<id>/shorts` (last 30). Likes/comments could not be checked this run.
- Bed scenes: draw the bed from the foot end (headboard, pillows, head circles, blanket path) instead of bending the rig into a lying pose. Fast and reads well (reel 63).
- `frac`/`stand` are declared at the top of the copied body.js header: don't add them twice (reel 64 blank render).

## 2026-11-02
- "generiere" run 6 (`viral/2026-11-02-check.md`): the search filter `sp=CAMSBggEEAEYAQ==` (this month + by views + under 4 min) returns Shorts again → 117 new channels; most hits are fandom dubs/trailers, 3 couple stories passed + backlog winner format → 57-60.
- **Rig bug found and fixed (use in every new reel):** `reachTo` lerped the hand target from (0,0) when the arm had no target yet, so during the 0.2 s ramp the arm shot out sideways (long horizontal "arm"). Fixed version: if `s[hand+'w']` is 0, set tx/ty straight to the target and w = k. Older reels 41-56 still have the old helper (only visible for a few frames).
- Grow-up trick (reel 57): wrap each figure in a `<g>` and scale it around its feet; convert points with `g.transform.baseVal.consolidate().matrix` when props must follow hands/heads.

## 2026-11-01
- "generiere" run 5 (`viral/2026-11-01-check.md`), relationship only, same 42-channel RSS method → 53 Love Is A Dance (winner format), 54 You Won, 55 Lunch Delivery, 56 The Gift. The channels' newest uploads are thinner now (most passing ones are 3-9x); next run should add new channels (search again for couple animation channels) so the pool stays fresh.

## 2026-10-30
- "generiere" run 4 (`viral/2026-10-30b-check.md`), relationship only: RSS feeds of 42 couple channels → 49 The Lunchbox, 50 Who's Shouting, 51 Pastry Peace, 52 Love Is A Seesaw (winner format). New tricks: multi-scene reels by placing each set at its own world x and cutting the camera (two CK keys at the same time); scene label in #ctr (THAT NIGHT / NEXT MORNING); sepia overlay div for a flashback.
- User: "aber mach trozdem ein mindset video" → made 48 Same Rock (mindset) in the winner split-screen format. The rule stays relationship only; mindset only when the user asks for it. The split-screen winner format also works for mindset (GROWTH vs FIXED).
- 2026-12-16: Prompt for adapting the social profiles in a local session saved in `ACCOUNT-UPDATE-PROMPT.md` (old highlights DISCIPLINE/OVERTHINK no longer fit).
- User, 2026-10-30: "weisst du die relationships videos explodieren gerade bleibe in diese nische". The account is now **relationship only**: daily job and "generiere" both make 4 relationship reels, no discipline/other topics. Sources from other niches get turned into relationship stories.
- "generiere" run 3 (`viral/2026-10-30-check.md`): YouTube's old "this month by views" filter `CAMSAggE` now returns nothing; `CAMSBAgEEAE=` (month) / `CAMSBAgDEAE=` (week) work but list mostly long videos, so the newest uploads of known winner channels (RSS feeds) were the main source. Made 44-47 (3 relationship incl. winner format + 1 discipline).
- User: "ich muss ehrlich sagen die relationship videos funktionieren richtig gut". Relationship is our main niche now: daily job = 3 relationship + 1 other (was 2 + 2), "generiere" stays 3 + 1. Best performers so far: 36 Bridge For Two (winner format, millions of views) and the relationship remakes. Keep the winner format in every run.

## 2026-10-28
- "generiere" run 2 (`viral/2026-10-28-check.md`): single YouTube video pages hit the bot check, so dates + likes came from the channels' public RSS feeds (`youtube.com/feeds/videos.xml?channel_id=...`, last 15 uploads) and the search used the "this month, sorted by views" filter (`sp=CAMSAggE`). 3 relationship winners passed (reels 41, 42, 43); no "other" topic passed, so 3 reels instead of 4. Kit clash bit me again: `SX` is a kit name (blank black render) → check with a playwright `pageerror` listener (scratch err.cjs).
- **WINNER:** user says reel 36 Bridge For Two + its reference were by far the best (millions of views, comments, likes, reposts, shares) and wants more of this content. Formula written down in `REFERENCE-ANALYSIS.md` (WINNER FORMAT, top of file) with a backlog; GENERATE.md and DAILY-JOB.md now put this format first. Reel 40 "Love Is A Boat" made in the same format (boat turns via scaleX flip of the boat group = going in circles in side view; rowing stroke() drive/recovery; seek-safe boat x integration).
- User on reel 39: "du hast vergessen die nachricht und den zitat am ende anzeigen lassen". From now on every reel ends with an end card: the message big in the middle + a fitting real quote (with author), scene dimmed behind.
- Reel 39: user wants smoother + top quality. Render high quality with `-q delivery -f 60` (scratch rr60.sh = rr.sh with those flags). Walk cycles: phase = x / (4*stride) so feet never slide; crowd push chain = fixed-step simulation at init (seek-safe).
- Reel 38 Spear Stairs: remake of the 2nd user upload. Kit now takes an optional `tools/dur.txt` (reel length, default 14) for remakes longer than 14 s.
- Reel 37 Monday Morning: remake of the user upload. 1st version: user said "bett hängt in der luft, kamera winkel scheisse, realistischer". Redone: room drawn on the reference frame itself (SW() maps reference screen spots 1080x1920 to world), bed frame standing on a floor, mattress side, soft gradients, pillow, nightstand with drawer, 3D alarm clock, lumpy blanket in front, static camera at the reference angle + push-in at the end. Use this for "same camera as the reference".

## 2026-10-27
- Highlights made for @silent.stickman (the IG linked in Metricool): START HERE (3 stories), BREAKDOWNS (3 reel breakdowns, new magnifier cover), LOVE, DISCIPLINE, OVERTHINK (intro story each). Files + plan in `profile-kit/final/highlights/`. Sent in chat, not Telegram (user asked "hier").
- Reels 32-35 sent to Telegram too (hashtags upgraded to 8). Telegram works from the cloud now (api.telegram.org allowed). Bot @Stickmen1_bot, chatId 7190934039. Token is NOT in the repo: put it in ~/.stickman/telegram.json only for the run (from env TELEGRAM_BOT_TOKEN or ask the user to set it in the environment settings). Reel 36 sent.
- User uploaded a reel ("LOVE IS A BRIDGE", two panels) and asked for the exact same video with the roles swapped (she scrolls, he builds). Done as reel 36, rebuilt in code (two clipped panels, no camera, own layout code in body.js).
- First "generiere" run done: reels 32-35 (3 relationship + 1 other) in `ready/`, check in `viral/2026-10-27-check.md`.
  - Only YouTube Shorts could be measured (IG/TikTok need a login). Video hosts are blocked here, so beats came from titles + top comments.
  - Render here: jsdelivr is blocked, so render from a copy with a local gsap (npm pack gsap@3.14.2). Project files keep the CDN link.
  - Telegram send not possible from the cloud session (no `%USERPROFILE%/.stickman/telegram.json`). Send from the PC: `node tools/telegram-send.mjs ready/NN-slug.mp4 ready/NN-slug-caption.txt "<time>"`.
  - Kit clash hit again: `SX` is a kit name (blank black frames). Check the list in DAILY-JOB.md before naming.
- User: "generiere" = find the most viral videos (YT Shorts, IG Reels, TikTok, any niche) with ig-viral, check virality first (skill, else external tool/plugin), remake one to one in our style, mostly relationship. Written in `GENERATE.md`. Defaults until the user says otherwise: 3 relationship + 1 other per run, delivery via Telegram.
- User: this repo is my folder. Save and note nothing on the computer. Rule written in `CLAUDE.md`.

- 2026-11-11: User: the 15 s re-cuts of 81-83 were "viel zu schnell". Back to the old tempo (81 19 s, 82 29 s, 83 30 s; only the quote slot left out), own lines + question captions kept. Rule saved in REFERENCE-ANALYSIS (TEMPO). Sent to Telegram again.
- 2026-11-11 "generiere" run 11: 84 Boat Part 2, 85 Phone Call #12, 86 Player Two, 87 Ignored All Day (old calm tempo, own honest lines, question captions, 4 new CTAs). Check: viral/2026-11-11-check.md.
- 2026-11-13 "generate" run 12: user wanted only 2 videos, both LOVE IS A ("ich will dieses mal 2 videos Love is haben"). Made 88 Tent #13 + 89 Tandem #14 (old calm tempo, own honest lines, question captions, new CTAs). No viral search needed (backlog/stats ideas: tent, tandem).

## 2026-11-13: series with Google Flow (by hand)
- User: the code series had no quality and made no sense. Everything about the old series was deleted from the repo (user's wish).
- Flow has no API, and the Veo API needs extra billing (the Pro plan only covers the browser). So: Claude writes the scene prompts, the user generates the clips in Flow and uploads them, and Claude cuts them and sends the result to Telegram. The user will say how to continue.
- 2026-11-14: The user uploaded a TikTok (a wall grows between a couple while he shouts; he tears it down and she is gone) and asked for the same video in our style. Built 90 The Wall: same idea, but our own stickman figures, lines, shots and ending (no copy of their drawings). Sent to Telegram (msg 103).
- 2026-11-15 "generiere" run 13: 91 Lifeboat #15, 92 House #16, 93 Seen (one-sided love, he loves), 94 Surprise Visit (viral remake 18M). Check: viral/2026-11-15-check.md. Sent as Telegram msgs 104-107.
- 2026-11-16 "generiere" run 14: 95 Bridge Part 2 #17, 96 Blanket #18, 97 She Waited Up (one-sided, she loves), 98 Small Box (viral remake 8.3M). Check: viral/2026-11-16-check.md. Telegram msgs 108-111. Next remake candidate: CanaDaddd "Surprise Anniversary Gift" 6.8M.
- 2026-11-18 "generiere" run 15: 99 Ladder #19, 100 Tin Can Phone #20, 101 Next Time (one-sided, he loves), 102 Heart Problem (viral remake 6.4M). Check: viral/2026-11-18-check.md. Telegram msgs 117-120. Kit name clash again: SX (use SHX). Tall sets (roof + figures): wrap the panel content in a scaled group (reel 99, SK 0.72).
- 2026-11-19 "generiere" run 16: 103 Piano Duet #21 (real duet music in sfx), 104 Balloon #22, 105 Sticky Notes (one-sided, she loves), 106 Terrible Gift (viral remake 27M). Check: viral/2026-11-19-check.md. Telegram msgs 121-124. Small-scene panels: scale the content group up (103, SK 1.32).

## 2026-11-20 run 17 ("generiere")
- 107 Umbrella #23, 108 Snowman #24 (winner format), 109 Two Coffees (one-sided, he loves), 110 Breaking News (remake, NY Post 2.8M). Sent as Telegram msgs 125-128, post slots 07.12-10.12.
- YouTube video pages now ask for a login (bot check); search results still give views/length/title, enough for the check.
- 107 CTA first was a tag on a string (too close to 104 balloon) → changed to text on the canopy + heart rain.
- 109: cups at 1.4x scale need a wider desk (240) and 38 px spacing, else they overlap.
- 110: TV lower third as HTML at top 1640 px; keep zoom ≤ 2.0 so it does not cover the feet.
- Next run: LOVE IS A #25 + #26, one-sided "she loves", a viral remake. Next slots after Do 10.12 18:00.

## 2026-11-22 run 18 ("generiere")
- 111 Three-Legged Race #25, 112 Wall #26 (winner format), 113 Not Now (one-sided, she loves), 114 Surprise Dance (remake, Shivani Patel 14.6M). Telegram msgs 129-132, slots 11.12-14.12.
- Kit clash again: `P` is a kit name (path builder) - used PZ in 112.
- Winner panels with tall props (wall): put wall/figs/fx in a scaled group (0.78 around the ground) so heads stay inside the panel.
- Dance poses: 4 keyed poses mixed on the beat (danceAt) - reusable for any dance scene.
- Next run: LOVE IS A #27 + #28, one-sided "he loves", a viral remake (backup: military husband poses as patient 53M). Next slots after Mo 14.12 18:00.

## 2026-11-23 run 19 ("generiere")
- 115 Sled #27, 116 Padlock #28 (winner format), 117 Her Song (one-sided, he loves), 118 Next Patient (remake, T&T Creative Media 53M). Telegram msgs 133-136, slots 15.12-18.12.
- Slopes: gy(x) ground function + gaitFoot with y = gy(x) lets figures walk up a hill.
- Small scenes: wrap railing/deck/figs/fx in a scaled group (1.3 around the deck) - same trick as 103/112.
- Guitar sound: pluck() = two decaying tones; arpeggio C-G-Am-F at 0.25 s.
- Next run: LOVE IS A #29 + #30, one-sided "she loves", a viral remake (backup: Seo Ellana boyfriend surprises girlfriend at school 1.35M). Next slots after Fr 18.12 18:00.

## 2026-11-25 run 20 ("generiere")
- 119 Hammock #29, 120 Hot Air Balloon #30 (winner format), 121 Her Hand (one-sided, she loves), 122 Sky Proposal (remake, Dan Bogue 5.49M). Telegram msgs 137-140, slots 19.12-22.12.
- Sound bug: sweep(t, dur, gain, pan, b0, b1) - a negative brightness (b1) blows up to NaN ("peak NaN"). Pan comes 4th.
- Tall scenes (balloon): scaled group 0.72 in the panel; keep the basket fixed on screen and move the world down to show the rise.
- Remake with several sets (sky / cockpit / field): one group per set, display toggled by scene(s), cut flashes between.
- Next run: LOVE IS A #31 + #32, one-sided "he loves", a viral remake (backup: Seo Ellana boyfriend surprises girlfriend at school 1.35M). Next slots after Di 22.12 18:00.

## 2026-11-27 run 21 ("generiere")
- 123 Couch #31, 124 Savings Jar #32 (winner format), 125 The Door (one-sided, he loves), 126 School Gate (remake, Seo Ellana 1.35M). Slots 23.12-26.12.
- Container was fresh: scratch tools rebuilt (rr.sh = copy to work dir + local gsap 3.14.2 + hyperframes 0.8.181 snapshot/render; err.cjs = playwright pageerror check). Render now ~40 s per reel.
- yt-dlp search got 403 from YouTube this time, so the remake used the backup from the 11-25 check.
- Telegram: no bot token in this container (no env TELEGRAM_BOT_TOKEN, no ~/.stickman/telegram.json), so 123-126 are in ready/ but not sent yet.
- Next run: LOVE IS A #33 + #34, one-sided "she loves", a new viral remake (search again). Slots after Sa 26.12 18:00.
- 2026-11-28: User: "Schick die Videos hier erst mal" → 123-126 + captions sent in the chat. Telegram still pending (no token).
- 2026-11-29: Telegram token back (user gave it, kept only in ~/.stickman/telegram.json, not in the repo). 123-126 sent to Telegram (msgs 142-145).

## 2026-11-29 run 22 ("generiere")
- 127 Sandcastle #33, 128 Swing #34 (winner format), 129 The Scarf (one-sided, she loves), 130 I've Got You (remake, Aesthetic Asmr 3.81M). Telegram msgs 146-149, slots 27.12-30.12.
- yt-dlp search works again (flat search results with view counts). Filter that worked: sp=CAMSBggFEAEYAQ%3D%3D (by views, this year, video, under 4 min). Single watch pages still fail (proxy blocks www.google.com), so likes/date not readable.
- Swing: pendulum angle = amp(t)·sin(ωt), pushes at the back end (pushK = max(0,-sin)^6); role swap in the top panel hidden with a short black blink.
- Kit name clash: don't use SX (kit constant) – renamed to SHX.
- Next run: LOVE IS A #35 + #36, one-sided "he loves", new viral remake. Slots after Mi 30.12 18:00.

## 2026-12-01 run 23 ("generiere")
- 131 Lantern #35, 132 Sink #36 (winner format), 133 The Last Slice (one-sided, he loves), 134 She Walked (remake, Happily 2.1M). Telegram msgs 150-153, slots 31.12-03.01.
- Counter scenes: kit arms (64+60) can't reach a counter at y 600 from standing; use counter top ~FL-165 (535) and keep props within ~120 px of the shoulder. Scale the whole panel content (group scale 1.4 around the counter) so figures read big.
- Pizza lid / anything standing up between two figures: put it in a layer BEFORE the figures (insertBefore figG) so arms stay visible.
- Bride: skirt path from hip + veil path from head, drawn before the figure.
- Next run: LOVE IS A #37 + #38, one-sided "she loves", new viral remake (backup: OnaMyst tiny couple argument 1.95M). Slots after So 03.01 18:00.

## 2026-12-04 run 24 ("generieren")
- 135 Bed #37, 136 Photo #38 (winner format), 137 The Lunch Bag (one-sided, she loves), 138 One Gesture (remake, ATN Bangla 2.13M divorce reunion). Telegram msgs 154-157, slots 04.01-07.01.
- Kit name clash again: BTOP is a kit constant (renamed to BENCHT). Known clashes: SX, BTOP, BX0, BX1, TOPF, FL.
- Sitting on a bed: mattress top must be ≤ FL-125 so a sitting hip still reaches the floor with the feet (LEG 154).
- Sliding figures: when standOn x moves, add a quick gait (feet ±24 px with sin) while moving (gaitAt in 138).
- Held cards/notes: hold them at chest height (stand-70), not stand-110, or they cover the head.
- Draw props that should be under a CTA card (gavel) before it, or fade them out at the CTA.
- Next run: LOVE IS A #39 + #40, one-sided "he loves", new viral remake (backup: OnaMyst tiny couple argument 1.95M, Suraj & Yashi 3.98M). Slots after Do 07.01 18:00.

## 2026-12-05 run 25 ("generieren")
- 139 Table For Two #39, 140 Picture Frame #40 (winner format), 141 The Umbrella (one-sided, he loves), 142 Dirty Proposal (remake, Taylor Black 2.78M). Telegram msgs 158-161, slots 08.01-11.01.
- Kit name clash again: SX (renamed to GX in 141). Rain: drops in a top layer, hide the ones under an open canopy (x inside canopy, y below rim).
- YouTube watch pages now show a bot check and web-fetch only gets the page frame, so a remake story can only be built from title + description. Note that honestly in the viral check.
- Split screen: keep the couple next to the prop (not in front of it), or their heads cover it.
- Next run: LOVE IS A #41 + #42, one-sided "she loves", new viral remake (backup: OnaMyst tiny couple argument 1.95M, Suraj & Yashi 3.98M). Slots after Mo 11.01 18:00.

## 2026-12-07 run 26 ("generieren")
- 143 Seesaw #41, 144 Puzzle #42 (winner format), 145 The Porch Light (one-sided, she loves), 146 Her Empty Chair (remake, Golden Voices 3.6M). Telegram msgs 162-165, slots 12.01-15.01.
- Kit name clash in sfx: `thump` is a kit sound helper (renamed to thud).
- Don't `rm` with a glob on a copied folder path (safety check blocks it); the renders folder of a fresh build is empty anyway.
- Seesaw: rotate the plank around the pivot, compute seat/handle points with the same rotation (PT helper in 143) and pin the riders' hips + hands to them.
- Split-screen puzzle: clip a heart path into 4 quadrant pieces (clipPath per panel + piece); the missing piece should be a top lobe so the gap reads.
- Next run: LOVE IS A #43 + #44, one-sided "he loves", new viral remake (backup: OnaMyst tiny couple argument 1.95M, Suraj & Yashi 3.98M, Nightfall Drama train station 4.1M). Slots after Fr 15.01 18:00.

## 2026-12-08 run 27 ("generieren")
- 147 Birthday Cake #43, 148 Jacket #44 (winner format), 149 Two Cups (one-sided, he loves), 150 Came Home Early (remake, Asher Uncovers 5.83M). Telegram msgs 166-169, slots 16.01-19.01.
- Candles: flame = teardrop path + fireGlow circle, flicker by scaling with two sines; melt = shrink the candle rect height over time + a growing wax drip ellipse; smoke puffs rise after a flame goes out.
- Jacket over two figures: one path between two shoulder points (shoulder = hip + 116 along hip→head), so it can sit on one figure or stretch over both; drawn after the figures.
- World kitchen scenes: counter/island top at FL-200 so a standing figure reaches mugs ~80-150 px away; keep two seated figures ≥250 px apart or their reaching arms cover each other.
- Yellow "tomorrow"/moral text vanishes on a lit window: put it on a dark part of the frame (bottom at 1770 px in 150).
- rr.sh snap with >9 frames writes contact-sheet-1/-2.jpg instead of contact-sheet.jpg.
- Next run: LOVE IS A #45 + #46, one-sided "she loves", new viral remake (backup: Nightfall Drama train station 4.1M, Suraj & Yashi 3.98M, UDY loyalty test 2.2M). Slots after Di 19.01 18:00.

## 2026-12-09 run 28 ("generieren")
- 151 Plant #45, 152 Campfire #46 (winner format), 153 Goodnight (one-sided, she loves), 154 The Train Station (remake, Nightfall Drama 4.46M). Telegram msgs 170-173, slots 20.01-23.01.
- Plant: stem = quadratic curve with height H + wilt w (tip droops), leaves placed with qAt/qAng along it; watering can = group at the hand with scale(f,1) rotate(tilt), spout tip computed with the same rotation for the water drops.
- Campfire: 3 layered flame paths scaled by F + flicker, glow radius grows with F; sticks are tossed on an arc into the fire (stickAt in 152). Seated figures can't reach the floor: grab targets ~G-74.
- Chat bubbles (153): pop over the sender's phone, fly on an arc to the other phone; "SEEN"/"DELIVERED" as small grey text next to her phone. World camera z 1.85 for two seated figures (1.45 was too small).
- Train (154): door panels in trainG while he walks in, moved to frontG when they close (so they cover him); his figure gets translate(trainX) while riding away.
- Kit name clash again: SX (renamed to GX in 154). buzz() in sfx is a FAIL buzz (t, gain) only – use a low tone for phone vibration.
- Next run: LOVE IS A #47 + #48, one-sided "he loves", new viral remake (backup: Suraj & Yashi 3.98M, UDY loyalty test 2.2M, Hindi AI Kahaniya "husband leaves wife and 3 children, 15 years later" 1.77M). Slots after Sa 23.01 18:00.

## 2026-12-10 analysis 1.-10.12. (user PDF "Silent Stickman Analyse Dez 2026")
- Views down 84 % (TikTok 53.5k vs 344k) / 93 % (IG 39k vs 528k) vs 21.-30.11. Partly missing outliers, but the median also fell (TT 2,951 → 2,043, IG 4,512 → 2,944).
- Only hit: "Who holds your last piece?" (144 Puzzle) 33.5k TT, share rate 1.3 %. November hits were imbalance stories: 124 Savings Jar ("putting in or taking out", 337k IG / 234k TT), "holding your end", 123 Couch, 127 Sandcastle wave.
- Diagnosis: December = soft "together" stories + the same passive villain every time (partner on the phone), same 18 s template, same "Who … for you? 👇" question (0-7 comments). Conflict only starts ~4-5 s in; the follow zoom takes the last ~5.4 s of 18 s (30 % of the video after the story ends). Share rate 0.3-1.0 % (reach follows shares, r 0.73).
- Fixes (to apply when the user agrees): imbalance/active taking in every 2nd reel + sequels of the 4 hits (puzzle first), conflict visible in frame 1, 12-14 s, follow moment ≤ 1.5 s, either-or comment question ("1 or 2?"), no "Follow @silent.stickman" in TikTok captions, post daily ~10:00, no gaps, upload every reel as a YouTube Short, 29 s one-sided format on hold.
- Research: IG top signals = watch time, likes per reach, sends per reach (sends most for non-followers); TikTok weighs completion + rewatch and avoids showing too much repetitive content in a row (secondhand sources).
- 2026-12-10 user: "ja mach das" → rules written into REFERENCE-ANALYSIS.md ("NEW RULES 2026-12-10"), GENERATE.md and CLAUDE.md. Next run: Puzzle Part 2 (sequel of 144) + 2 new LOVE IS A imbalance reels (#47, #48) + 1 viral remake in the imbalance shape, all 12-14 s, slots daily 10:00 from So 24.01.

## 2026-12-10 run 29 ("generieren", first run under the NEW RULES 2026-12-10)
- Mix as planned: 1 sequel (155 Puzzle Part 2), 2 new imbalance LOVE IS A (156 Tower #47, 157 Glass #48), 1 viral remake (158 Go If You Want ← Nightfall Drama 2.28M).
- All 13 s, headline conflict typed from 0.05 s, taking beat at 0.2-0.5 s, follow moment 1.2 s inside the payoff, no end zoom, either-or captions with INSTAGRAM / TIKTOK / YOUTUBE SHORT TITLE blocks. Phone villain in 0 of 4. Takers: he (155, 158), she (156, 157).
- Slots: So 24.01., Mo 25.01., Di 26.01., Mi 27.01., all 10:00 (Telegram msgs 174-177). Next slot Do 28.01. 10:00.
- Build notes: 156/157/158 reuse the 155 kitchen template (one makePanel, sitPose, reachTo); kit sfx already has `wood` (renamed to wtap). New folder needs assets/fonts copied, else ERR_FILE_NOT_FOUND. 158 = single big panel (PK 0.85, Y0 650) + DAY counter under the panel; wall slice right of the door hides her once she is outside.
- Next run: sequel = Savings Jar Part 2; LOVE IS A #49 + #50 (imbalance); remake candidates in viral/2026-12-10-check.md.

## 2026-12-11 long format (user: videos longer than 1 minute, 1:20–1:30, "in meinem style oder vielleicht viel bessere")
- Built 159 Go If You Want: The Full Story, 82 s, 6 acts in one kitchen (template + rules in REFERENCE-ANALYSIS.md "LONG FORMAT 2026-12-11"). Sent to Telegram for Do 28.01. 10:00.
- Why over 1 minute helps: TikTok Creator Rewards only count videos >1 min; long stories also raise total watch time if every act has a new cut/label/beat.
- Render takes ~15–20 min for 82 s (run it in the background).
- Next long ones: full stories of other hits (Puzzle 144/155 → "the whole puzzle story", Train Station 154, Came Home Early 150).

## 2026-12-11 idea: long videos (1 min+) with Google Flow, short ones with Hyperframes
- User asked if that makes sense. My answer: yes, only if Flow keeps the exact Silent Stickman look (black frame, white stickmen, no realism); headline/labels/bubbles get laid over afterwards with Hyperframes (Veo text is unreliable, clips are ~8 s, characters drift between clips, AI label on TT/IG).
- The drop in the 1.-10.12. analysis came from repetition (template, villain, late conflict), not from animation quality (only hit Puzzle was simple Hyperframes), so Flow is not the fix by itself.
- Plan: test 2-3 Flow long videos vs. Hyperframes long videos (like 159), compare watch time, completion, follows after 7 days. Flow is run by the user (no access from here).

## 2026-12-13 run 30 ("generieren", NEW RULES 2026-12-10)
- Mix: 1 sequel (160 Savings Jar Part 2), 2 new imbalance LOVE IS A (161 Scarf #49, 162 Book #50), 1 viral remake (163 The Card Bounced ← Nightfall Drama 17M, 13.1x).
- All 13 s, taking beat from 0.05 s, follow moment ≤1.5 s, new CTA objects (price tag, knitted patch, bookmark ribbon, card terminal). Phone villain in 0 of 4 (163 phone = filming, not ignoring). Takers: she (160, 163), he (161, 162).
- Slots: Fr 29.01., Sa 30.01., So 31.01., Mo 01.02., all 10:00 (Telegram msgs 179-182). Next slot Di 02.02. 10:00.
- Research: YouTube keyword search is full of music videos/trailers now; the channel popular lists (Nightfall Drama `/channel/UCLWaAExPB3GJRgJNW6FdMRw/videos`, Ngozi Drama, Point Of Heart) gave the million-view couple stories. Backups in viral/2026-12-13-check.md.
- Build notes: 161 = 157 panel without the table (chairs closer, XH/XS ±225); 162 book = flat front-facing pages with scaleX flips; 163 = single big panel (PK 0.85), 3 figures, bottom caption line tracks the beat (DECLINED / PAID / TIP).
- Next run: sequel = Hammock Part 2; LOVE IS A #51 + #52; remake from the backups (Millionaire party stranger 8.8M, College sweetheart homeless 5.3M, Froze my card 2.1M).

## 2026-12-14 run 31 ("generieren", NEW RULES 2026-12-10)
- Mix: sequel 164 Hammock Part 2 + new 165 Painting #51 + 166 Battery #52 (phone villain, only this one) + remake 167 Who Paid For The Wedding (Nightfall Drama 3.5M, backup from viral/2026-12-13-check.md, so no new search this run).
- All 13.0 s, conflict in frame 1, CTA ≤1.5 s, new CTA object each (fireflies, easel label, power button, RSVP card).
- Fixes during build: 164 sfx name clash `R` → `RT`, moon moved away from the heart; 165 he stood still at CX-300 (walked into the easel); 166 empty-battery blink + bigger pill; 167 bill moved higher so the hand doesn't cover "PAID IN FULL".
- Next: sequel = Couch Part 2, next new = #53. Remaining remake backups: GJK-iy4jPVA (8.8M), xhqE43r-faA (5.3M), Cn_J_SHyEnI (2.1M), 7XThC1NSUzM (1.9M).

## 2026-12-14: old series fully removed
- User: "lösche sie ich habe ein neues update für dich und ich will was viel besseres probieren". The Yellow Umbrella series (73-76) was already gone from the repo since 2026-11-13; now its last 4 log lines in DAILY-JOB.md are removed too. Waiting for the user's new update (something much better).

## 2026-12-15: new formats + smoother stickmen (user sent 3 YouTube shorts)
- References: Mostly Animated "Who Escapes the Grave? Motivation vs Ego vs Obsession vs Discipline" (XvbceS2TMWs) and "Who Survives the Zombies?" (-NkXFWgarH8): 4 stacked lanes, one colored stickman per trait, live stat bar (AIR %, meters), winner lane gets a gold frame + "1ST", losers go gray; bold sans title, keyword in color. MindBuilt "Same Life. Two Endings." (17r9a4RtBaM): top "EACH ALONE" cold blue spotlight vs bottom "TOGETHER" warm orange spotlight, labeled symbolic objects, sloped ground.
- The videos could not be downloaded (YouTube bot check, bypass not allowed here); analysis is from the public thumbnails. Better: user uploads the files.
- Planned test formats (relationship niche): "WHO SURVIVES THE STORM?" (4 couples: PHONE / PROUD / JEALOUS / EFFORT, one umbrella each, LOVE % bar, EFFORT wins 1ST) and "SAME FIGHT. TWO ENDINGS." (PRIDE cold spotlight vs TALK warm spotlight, a crack in the floor between them).
- Smoother rig: tools/kit/rig3.js (colored figures with a soft dark outline, planted-feet walk cycle walk3/walkD, quintic easing sm3/hold3, Inter Black titles via //#include rig3 in body.js); render tests at 60 fps.
- 2026-12-15 TEST 168 Who Survives The Storm (new LANES format, rig3, 60 fps, 14 s): 4 couples in one storm, one umbrella each: PHONE (back to back on a bench, phones, "LATER." / "NOT NOW.", leave in opposite directions), PROUD (tug of war "MINE." / "NO. MINE.", the umbrella rips, both fall), JEALOUS (his phone "♥ SARAH", "WHO IS SARAH?" / "MY SISTER.", she walks off, lightning hits the dropped umbrella), EFFORT (he holds it over her and gets soaked, "YOU'RE SOAKED.", she pulls him in, the gust flips it away, they hug, heart, gold 1ST). Live LOVE % bars, losers turn gray. End "THE STORM WAS NEVER THE PROBLEM." + "WHICH COUPLE ARE YOU? 1, 2, 3 OR 4?". CTA "+ FOLLOW" pill next to 1ST. Sent to Telegram as a test (not scheduled). Waiting for user feedback.
- 2026-12-15 TEST 169 Same Fight. Two Endings. (new SPOTLIGHT SPLIT format, rig3, 60 fps, 13 s): same fight in both panels ("YOU NEVER LISTEN." / "YOU NEVER TALK."), a crack opens in the floor. Top PRIDE (cold blue): both turn away with crossed arms, the crack becomes a chasm, the light splits into two cones and dies, she walks out, he sits alone. Bottom TALK (warm orange): he turns back, holds out his hand "I'M SORRY.", she takes it "ME TOO.", the crack closes with gold sparks, hug, heart. End "SOMEONE HAS TO TURN AROUND." + "WHO TURNS AROUND FIRST? YOU OR THEM?". CTA "+ FOLLOW" pill drops from the warm lamp on a cord, she taps it. Sent to Telegram as test 2 (not scheduled). Waiting for user feedback.

## 2026-12-15 run 32 ("generieren", NEWEST MIX: one reel of every format, all 60 fps, rig3)
- Mix: sequel 170 Couch Part 2 + new 171 Canoe #53 + remake 172 He Froze Her Card (Ngozi Drama 2.1M, backup from viral/2026-12-13-check.md, no new search this run) + LANES 173 Who Survives The Ice? + SPOTLIGHT SPLIT 174 Same Mistake. Two Endings.
- Phone villain only in 173 (PHONE lane). New CTA object each: TV remote, paper boat, melted ice card, shore sign, glue tube.
- Old LOVE IS A split layout now drawn with rig3 figures (white top / gray bottom with soft outline), titles stay mono.
- Fixes during build: 173 bubbles were clipped at the lane top → beside the heads, couples moved right of the lane labels, moon removed (it sat behind the heads); 170 top couple merged into one shape → less lean, remote moved onto the couch back so she can reach it; 172 name clash T0/T1 (table edges vs title), follow card moved out from under his frozen card, papers fade before "WAIT... WHAT?".
- Next: sequel = Sandcastle Part 2, next new = #54. Remaining remake backups: GJK-iy4jPVA (8.8M), xhqE43r-faA (5.3M), 7XThC1NSUzM (1.9M).

## 2026-12-15 Dec analysis + new rules 2026-12-15b + tests
- User sent "Silent Stickman Analyse 15 Tage Dez" (TT median -72 %, IG -44 %; "1 or 2?" 13 s reels TT median 472; puzzle + 29 s story were the winners). Research + proposal → user "ja übernehmen": NEW RULES 2026-12-15b in REFERENCE-ANALYSIS.md (twist in every reel, 16-18 s, story 20-30 s back, LANES paused, natural question, 1 post/day) + new format EGO / MINDSET.
- Tests built and sent to Telegram for review: 175 Love Is A Puzzle Part 3 (msg 194), 176 Ego Is A Wall (msg 195). Both single scene, 16 s, 60 fps, rig3. Not scheduled yet; suggested slots Do 11.02. / Fr 12.02.2027 10:00 if the user likes them.
- Reels 170-174 (old 13 s rules, no twist) are still queued for 06.-10.02.2027; asked the user whether to rebuild them.
- 2026-12-16 user "Neu bauen": 170, 171, 172, 174 rebuilt to 16 s with a twist (couch: he gets up and leaves; canoe: he paddles on alone and gets there anyway; card: "THE DOOR IS THAT WAY."; mug: the shard says "OUR FIRST DATE ♥"). 173 LANES replaced by new STORY 177 The Car Door (26.5 s, DAY 1→365, twist: her own words "YOU CAN DO IT YOURSELF." on a note). Captions now use natural either-or questions (no "1 or 2?"). Re-sent to Telegram msgs 196-200, same slots 06.-10.02.2027 10:00. First idea for the story ("she left the light on") was dropped: already done as 145 The Porch Light / 97 She Waited Up.

## 2026-12-16 profile update for the new strategy (ACCOUNT-UPDATE-PROMPT.md)
- Read state (public view): names already "Silent Stickman | Love Stories" on all 3; IG highlights are Couple looks / Gifts / Start here (not DISCIPLINE/OVERTHINK any more); IG + TT pinned = hoodie photo, Boat, Bridge; the 9.4M "building your house" reel is not pinned; YT description still says "12 seconds, no words", playlist "Overthinking & Discipline", no trailer; Puzzle, Goodnight, House, Hammock, Couch are not on YouTube.
- Proposal (alt → neu, full table in profile-kit/PROFILE-UPDATE-2026-12.md) approved by the user ("Ja, eintragen"). IG score 53 → ~84.
- Built 6 new highlight covers (START HERE, LOVE IS A, PART 2s, STORIES, EGO, SHOP) + 3 new START HERE stories + 5 intro stories in profile-kit/final/highlights/.
- Entering on the platforms is pending: Claude in Chrome was not connected; TikTok refused connections from this machine on 2026-12-16.
- 2026-12-16 YouTube live: new channel description (public about page checked), playlist "Overthinking & Discipline" → private. Channel trailer impossible (Studio shows no trailer section without long videos). New format playlists get created with their first Short. IG + TT still pending (Chrome extension not connected).
- 2026-12-16 Instagram: new bio live (app browser, account switcher). Pinning only in the IG app. TikTok unreachable from this PC, still open.
