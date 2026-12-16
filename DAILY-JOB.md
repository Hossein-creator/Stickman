# Daily job: 4 new stickman reels, sent to Telegram for the user to post

Runs every day. Makes **4 new reels** for @silent.stickman: **4 relationship reels, no other topics** (User, 2026-10-30: "weisst du die relationships videos explodieren gerade bleibe in diese nische"; before: 3 + 1, 2 + 2)
(discipline, overthinking, doer vs overthinker, hidden effort, comfort zone, habits, self-reliance...).
Sends them to the user's Telegram bot **the day before**, each with its caption and the time to post it tomorrow. The user posts them by hand. **No Metricool** (user, 2026-10-25: "dont push my videos to metricool, send them to me in telegramm with caption and waht time should i post them").

When the user writes **"generiere"**, follow `GENERATE.md` instead (viral remakes, virality check first).

## Hard rules
- **New strategy (user, 2026-11-10):** 2 WINNER FORMAT + 1 ONE-SIDED LOVE drama (format 2) + 1 viral relationship remake. Every reel ends with the quote over the moving payoff (no static card), then its own FOLLOW moment (different every reel, see the CTA log) (`REFERENCE-ANALYSIS.md` → "FOLLOW ENDING + NEW MIX").
- **Winner format (user, 2026-10-28):** reel 36 Bridge For Two ("LOVE IS A BRIDGE" split screen) was by far the best: millions of views, many comments, likes, reposts and shares. At least 1 of every 4 reels uses this format (see `REFERENCE-ANALYSIS.md` → WINNER FORMAT, backlog there).
- Never touch the money account @moneypsych.explained, its skills, scheduled tasks, Metricool posts or memory files.
  - Never create, edit or delete Metricool posts.
- Never log in or type passwords.
- Code only (SVG + GSAP in HyperFrames, sound synthesized in code). No AI images or AI video. No voice.

## Steps
1. **Read first:**
   - `REFERENCE-ANALYSIS.md`, all of it: style, rig v2 smooth motion, the safe area, sound rules, and the "Our reels" list so no topic repeats.
   - `PROFILE.md`.
2. **Pick 4 new ideas:** all relationship. **Use the ACTION STYLE** (REFERENCE-ANALYSIS.md, approved 2026-10-25): story told by action, almost no words, action camera. Start each reel from `videos/28-the-gap`.
   - Each idea is one contrast, shown as a visible metaphor object that grows or dies.
   - The punchline is 1–2 short lines that end with a period.
   - Don't reuse a scene or headline from "Our reels".
   - Use the set 3 techniques in REFERENCE-ANALYSIS.md ("New things learned from set 3"): typewriter punchline, line 1 dims, a live HUD counter, label states, a twist ending, fade to black in the last 0.5 s.
3. **Build each reel** in `videos/NN-slug/`. NN is the next free number.
   - Start from `videos/28-the-gap/tools` (action style: camera keys, slow motion, impact kit, slam text). Older templates below only for scene ideas:
   - Copy the closest template:
     - single black stage with reflection → `videos/06-the-box` (or 09, 10)
     - split screen → `videos/03-morning-routine` or `07-the-listener`
     - seated couple → `04-the-plant`, `07-the-listener` or `08-the-battery`
   - Keep the template's head, the rig v2 section and the timeline pattern: one paused GSAP timeline `window.__timelines["main"]` driven by a proxy clock, seek-safe.
   - Write a new scene body.
   - Write `tools/sound.mjs`: a dark pad bed plus one sound per visible action. It goes quieter before the punchline. Run it to make `assets/audio/mix.wav`.
   - **Faster for single-stage reels: the kit** (`tools/kit/`).
     - Write only `videos/NN-slug/tools/body.js` (scene + render + timeline), optional `tools/ctr.html` (counter) and `tools/defs.svg` (extra gradients), and `tools/sfx.mjs` (bed + events; helpers tone, noise, sweep, thump, wood, step, click, bell, bed, typing are available).
     - Then run `node tools/kit/build.mjs videos/NN-slug`. It creates the project files, `index.html` and `mix.wav`.
     - Examples: `videos/15-the-umbrella`, `16-the-dominoes`, `17-the-leash`.
     - To move the camera, set the transform on `E("svg").children[1]` (see 16-the-dominoes).
   - **Before you create a folder, check that no other run is using the same number or slug.**
   - Length 12–14 s, 1080×1920.
4. **Check:**
   - Run `npx -y hyperframes@0.8.181 snapshot` at 4–5 moments.
   - Look at each image: arms bend naturally, nothing overlaps the head, labels aren't mirrored in the reflection.
   - All text stays inside x 120–960 and y 220–1500.
   - Fix anything wrong before you render.
5. **Render:**
   - Run `npx -y hyperframes@0.8.181 render -o renders/NN-slug.mp4 -q looks -f 60` (user 2026-12-15: ALL formats render at 60 fps).
   - Copy the MP4 to `ready/NN-slug.mp4`.
   - Write the caption to `caption.txt` and `ready/NN-slug-caption.txt`.
     - Caption shape: 2–3 story lines, one plain truth line, one ask (comment / send this), 3 hashtags.
     - No em dashes, no AI slop words.
6. **Pick the post time** for each reel: TOMORROW (Berlin) at 10:00, 12:00, 16:00, 18:00.
   - Check the posting log below so no two reels share a slot. If a slot is taken, use 14:00 or 20:00.
   - Mix the relationship moods: one warm/emotional, one funny, one winner format (split screen), one sad/lesson.
7. **Send to Telegram:**
   - Run `node C:/Users/ahmad/OneDrive/Documents/stickman-mindset/tools/telegram-send.mjs ready/NN-slug.mp4 ready/NN-slug-caption.txt "Tue 27 Oct, 10:00 (Berlin)"`.
   - The message shows "POST: <time>" and then the caption.
   - Run the tool only. Never edit it. If it says NOT CONFIGURED or NO CHAT YET, stop and report that line.
8. **Write it down:**
   - Add each reel to "Our reels" in `REFERENCE-ANALYSIS.md`.
   - Add one line per reel to the posting log below: post time, number, title, topic, "sent to Telegram".

Kit note: body.js shares one scope with the kit head, so never declare these names again: FL, BX0, BX1, BTOP, TOPF, SX, NS, LEG, THIGH, SHIN, UARM, FARM, TORSO, NECK, HEADR, KER, ARMS, DUR, P, E (a clash = blank black snapshots).

## Posting log
Lines up to 17 were scheduled in Metricool. 2026-10-25 ~10:42: all still-pending ones (08, 10-17) turned into Metricool drafts; same slots go to Telegram via `node tools/send-queue.mjs` (needs the bot config). 09 Backpack was already published. From now on: sent to Telegram.
- 2026-10-24 18:00: 07 The Listener (relationship)
- 2026-10-25 10:00: 09 The Backpack (overthinking)
- 2026-10-25 18:00: 08 The Battery (relationship)
- 2026-10-26 18:00: 10 The Circle (comfort zone)
- 2026-10-25 12:00: 11 The Wall (relationship)
- 2026-10-25 16:00: 13 The Seed (hidden effort)
- 2026-10-26 10:00: 12 The Thread (relationship)
- 2026-10-26 12:00: 14 The Path (discipline)
- 2026-10-26 16:00: 15 The Umbrella (relationship)
- 2026-10-27 10:00: 16 The Dominoes (habits)
- 2026-10-27 12:00: 17 The Leash (distraction)
- 2026-10-27 16:00: 18 The Fire (relationship/friendship), sent to Telegram
- 2026-10-27 18:00: 21 Who Holds On (discipline), sent to Telegram
- 2026-10-28 10:00: 19 Social Battery (relationship), sent to Telegram
- 2026-10-28 12:00: 22 The Well (consistency), sent to Telegram
- 2026-10-28 16:00: 20 Same Text (relationship/overthinking), sent to Telegram
- 2026-10-28 18:00: 23 Carved Steps (self-reliance), sent to Telegram
- 2026-10-29 10:00: 24 The Launch (hidden failures), sent to Telegram
- 2026-10-29 12:00: 25 The Stairs (perfectionism), sent to Telegram
- 2026-10-29 16:00: 32 Wait For It (relationship), sent to Telegram
- 2026-10-29 18:00: 35 Not A Monster (people can change), sent to Telegram
- 2026-10-30 10:00: 33 Let Her Go (relationship), sent to Telegram
- 2026-10-30 12:00: 34 3 AM Question (relationship), sent to Telegram
- 2026-10-30 16:00: 37 Monday Morning (relatable humor), sent to Telegram
- 2026-10-30 18:00: 38 Spear Stairs (hate as fuel / success), sent to Telegram
- 2026-10-31 10:00: 39 Don't Follow Blindly (think for yourself), sent to Telegram
- 2026-10-31 12:00: 40 Love Is A Boat (relationship, winner format), sent to Telegram
- 2026-10-31 16:00: 43 Love Is A Fire (relationship, winner format), sent to Telegram
- 2026-10-31 18:00: 41 The Last Bowl (relationship, old couple), sent to Telegram
- 2026-11-01 10:00: 42 Two Minutes (relationship humour), sent to Telegram
- 2026-11-01 12:00: 44 Share The Load (relationship, winner format), sent to Telegram
- 2026-11-01 16:00: 45 Her Worst Day (relationship), sent to Telegram
- 2026-11-01 18:00: 46 Just A Friend (relationship humour), sent to Telegram
- 2026-11-02 10:00: 47 Start Today (discipline / procrastination), sent to Telegram
- 2026-11-02 12:00: 48 Same Rock (mindset, exception asked by the user), sent to Telegram
- 2026-11-02 16:00: 52 Love Is A Seesaw (relationship, winner format), sent to Telegram
- 2026-11-02 18:00: 49 The Lunchbox (relationship), sent to Telegram
- 2026-11-03 10:00: 50 Who's Shouting? (relationship humour), sent to Telegram
- 2026-11-03 12:00: 51 Pastry Peace (relationship), sent to Telegram
- 2026-11-03 16:00: 53 Love Is A Dance (relationship, winner format), sent to Telegram
- 2026-11-03 18:00: 54 You Won (relationship humour), sent to Telegram
- 2026-11-04 10:00: 55 Lunch Delivery (relationship), sent to Telegram
- 2026-11-04 12:00: 56 The Gift (relationship humour), sent to Telegram
- 2026-11-04 16:00: 58 Love Is A Rope (relationship, winner format), sent to Telegram
- 2026-11-04 18:00: 57 Friend To Wife (relationship), sent to Telegram
- 2026-11-05 10:00: 59 Pet Names (relationship humour), sent to Telegram
- 2026-11-05 12:00: 60 Paragraph (relationship), sent to Telegram
- 2026-11-05 16:00: 61 Love Is A Puzzle (relationship, winner format), sent to Telegram
- 2026-11-05 18:00: 62 Red Flags (relationship humour), sent to Telegram
- 2026-11-06 10:00: 63 Blanket War (relationship humour), sent to Telegram
- 2026-11-06 12:00: 64 Mixed Signals (relationship), sent to Telegram
- 2026-11-06 16:00: 65 Lust Vs Love (relationship, winner format), sent to Telegram
- 2026-11-06 18:00: 66 No Family (relationship), sent to Telegram
- 2026-11-07 10:00: 67 Clingy (relationship humour), sent to Telegram
- 2026-11-07 12:00: 68 Taken For Granted (relationship), sent to Telegram
- 2026-11-07 16:00: 69 Love Is A Garden (relationship, winner format), sent to Telegram
- 2026-11-07 18:00: 70 The Comeback (relationship), sent to Telegram
- 2026-11-08 10:00: 71 Pregnant For A Day (relationship humour), sent to Telegram
- 2026-11-08 12:00: 72 Private (relationship humour), sent to Telegram
- 2026-11-09: 73 Part 1/4 re-made (v2: teaser, rewind, slow-mo, freeze, whip cuts, grades) and re-sent to Telegram
- 2026-11-09: 74 Part 2/4 re-made (v2) and re-sent to Telegram
- 2026-11-09: 75 Part 3/4 re-made (v2) and re-sent to Telegram
- 2026-11-09: 76 Part 4/4 re-made (v2) and re-sent to Telegram
- 2026-11-10 16:00: 77 Love Is A Candle (relationship, winner format), sent to Telegram
- 2026-11-10 18:00: 78 Can't Reach (relationship humour), sent to Telegram
- 2026-11-11 10:00: 79 That Time Of The Month (relationship), sent to Telegram
- 2026-11-11 12:00: 80 Grandma Vs Grandpa (relationship, old couple), sent to Telegram
- 2026-11-11 16:00: 81 Love Is A Kite (relationship, winner format, TEST: quote over moving payoff + heart → FOLLOW button ending), sent to Telegram
- 2026-11-12 18:00: 82 One-Sided Love (relationship, NEW FORMAT 2 example, 37 s), sent to Telegram
- 2026-11-13 16:00: 83 Two Weddings (relationship, idea remake of user upload, 33 s), sent to Telegram
- 2026-11-11: 81/82/83 back to old tempo, sent again as Telegram msgs 94/95/96 (post these, not 91-93).
- 2026-11-14 16:00: 84 Love Is A Boat. Part 2 (relationship, winner format sequel, 19 s), sent to Telegram
- 2026-11-15 16:00: 85 Love Is A Phone Call #12 (relationship, winner format, 18 s), sent to Telegram
- 2026-11-16 18:00: 86 Player Two (relationship, format 2 one-sided love, roles flipped, 29 s), sent to Telegram
- 2026-11-17 16:00: 87 Ignored All Day (relationship, viral remake 1.53M, 23 s), sent to Telegram
- 2026-11-11: run 11 sent as Telegram msgs 97 (84), 98 (85), 99 (86), 100 (87).
- 2026-11-18 16:00: 88 Love Is A Tent #13 (relationship, winner format, 18 s), sent to Telegram (msg 101)
- 2026-11-19 16:00: 89 Love Is A Tandem #14 (relationship, winner format, 18 s), sent to Telegram (msg 102)
- 2026-11-20 16:00: 90 The Wall (relationship, idea remake of user upload, 24 s), sent to Telegram (msg 103)
- 2026-11-21 16:00: 91 Love Is A Lifeboat #15 (relationship, winner format, 19 s), sent to Telegram (msg 104)
- 2026-11-22 16:00: 92 Love Is A House #16 (relationship, winner format, 19 s), sent to Telegram (msg 105)
- 2026-11-23 18:00: 93 Seen (relationship, format 2 one-sided love, he loves, 28 s), sent to Telegram (msg 106)
- 2026-11-24 18:00: 94 Surprise Visit (relationship, viral remake 18M, 24 s), sent to Telegram (msg 107)
- 2026-11-25 16:00: 95 Love Is A Bridge. Part 2 #17 (relationship, winner format sequel of 36, 19 s), sent to Telegram (msg 108)
- 2026-11-26 16:00: 96 Love Is A Blanket #18 (relationship, winner format, 18 s), sent to Telegram (msg 109)
- 2026-11-27 18:00: 97 She Waited Up (relationship, format 2 one-sided love, she loves, 24 s), sent to Telegram (msg 110)
- 2026-11-28 18:00: 98 Small Box (relationship, viral remake 8.3M, 22 s), sent to Telegram (msg 111)
- 2026-11-17: run 14 (95-98) sent to Telegram again on request as msgs 113-116 (same post times).
- 2026-11-29 16:00: 99 Love Is A Ladder #19 (relationship, winner format, 19 s), sent to Telegram (msg 117)
- 2026-11-30 16:00: 100 Love Is A Tin Can Phone #20 (relationship, winner format, 19 s), sent to Telegram (msg 118)
- 2026-12-01 18:00: 101 Next Time (relationship, format 2 one-sided love, he loves, 27 s), sent to Telegram (msg 119)
- 2026-12-02 18:00: 102 Heart Problem (relationship, viral remake 6.4M, 22 s), sent to Telegram (msg 120)
- 2026-12-03 16:00: 103 Love Is A Piano Duet #21 (relationship, winner format, 18 s), sent to Telegram (msg 121)
- 2026-12-04 16:00: 104 Love Is A Balloon #22 (relationship, winner format, 18 s), sent to Telegram (msg 122)
- 2026-12-05 18:00: 105 Sticky Notes (relationship, format 2 one-sided love, she loves, 25 s), sent to Telegram (msg 123)
- 2026-12-06 18:00: 106 Terrible Gift (relationship, viral remake 27M, 20 s), sent to Telegram (msg 124)
- 2026-12-07 16:00: 107 Love Is An Umbrella #23 (relationship, winner format, 18 s), sent to Telegram (msg 125)
- 2026-12-08 16:00: 108 Love Is A Snowman #24 (relationship, winner format, 18 s), sent to Telegram (msg 126)
- 2026-12-09 18:00: 109 Two Coffees (relationship, format 2 one-sided love, he loves, 25 s), sent to Telegram (msg 127)
- 2026-12-10 18:00: 110 Breaking News (relationship, viral remake 2.8M, 21 s), sent to Telegram (msg 128)
- 2026-12-11 16:00: 111 Love Is A Three-Legged Race #25 (relationship, winner format, 18 s), sent to Telegram (msg 129)
- 2026-12-12 16:00: 112 Love Is A Wall #26 (relationship, winner format, 18 s), sent to Telegram (msg 130)
- 2026-12-13 18:00: 113 Not Now (relationship, format 2 one-sided love, she loves, 25 s), sent to Telegram (msg 131)
- 2026-12-14 18:00: 114 Surprise Dance (relationship, viral remake 14.6M, 20 s), sent to Telegram (msg 132)
- 2026-12-15 16:00: 115 Love Is A Sled #27 (relationship, winner format, 18 s), sent to Telegram (msg 133)
- 2026-12-16 16:00: 116 Love Is A Padlock #28 (relationship, winner format, 18 s), sent to Telegram (msg 134)
- 2026-12-17 18:00: 117 Her Song (relationship, format 2 one-sided love, he loves, 25 s), sent to Telegram (msg 135)
- 2026-12-18 18:00: 118 Next Patient (relationship, viral remake 53M, 18 s), sent to Telegram (msg 136)
- 2026-12-19 16:00: 119 Love Is A Hammock #29 (relationship, winner format, 18 s), sent to Telegram (msg 137)
- 2026-12-20 16:00: 120 Love Is A Hot Air Balloon #30 (relationship, winner format, 18 s), sent to Telegram (msg 138)
- 2026-12-21 18:00: 121 Her Hand (relationship, format 2 one-sided love, she loves, 25 s), sent to Telegram (msg 139)
- 2026-12-22 18:00: 122 Sky Proposal (relationship, viral remake 5.49M, 20 s), sent to Telegram (msg 140)
- 2026-12-23 16:00: 123 Love Is A Couch #31 (relationship, winner format, 18 s), sent to Telegram (msg 142)
- 2026-12-24 16:00: 124 Love Is A Savings Jar #32 (relationship, winner format, 18 s), sent to Telegram (msg 143)
- 2026-12-25 18:00: 125 The Door (relationship, format 2 one-sided love, he loves, 28 s), sent to Telegram (msg 144)
- 2026-12-26 18:00: 126 School Gate (relationship, viral remake 1.35M, 20 s), sent to Telegram (msg 145)
- 2026-12-27 16:00: 127 Love Is A Sandcastle #33 (relationship, winner format, 18 s), sent to Telegram (msg 146)
- 2026-12-28 16:00: 128 Love Is A Swing #34 (relationship, winner format, 18 s), sent to Telegram (msg 147)
- 2026-12-29 18:00: 129 The Scarf (relationship, format 2 one-sided love, she loves, 29 s), sent to Telegram (msg 148)
- 2026-12-30 18:00: 130 I've Got You (relationship, viral remake 3.81M, 20 s), sent to Telegram (msg 149)
- 2026-12-31 16:00: 131 Love Is A Lantern #35 (relationship, winner format, 18 s), sent to Telegram (msg 150)
- 2027-01-01 16:00: 132 Love Is A Sink #36 (relationship, winner format, 18 s), sent to Telegram (msg 151)
- 2027-01-02 18:00: 133 The Last Slice (relationship, format 2 one-sided love, he loves, 30 s), sent to Telegram (msg 152)
- 2027-01-03 18:00: 134 She Walked (relationship, viral remake 2.1M, 21 s), sent to Telegram (msg 153)
- 2027-01-04 16:00: 135 Love Is A Bed #37 (relationship, winner format, 18 s), sent to Telegram (msg 154)
- 2027-01-05 16:00: 136 Love Is A Photo #38 (relationship, winner format, 18 s), sent to Telegram (msg 155)
- 2027-01-06 18:00: 137 The Lunch Bag (relationship, format 2 one-sided love, she loves, 29 s), sent to Telegram (msg 156)
- 2027-01-07 18:00: 138 One Gesture (relationship, viral remake 2.13M, 21 s), sent to Telegram (msg 157)
- 2027-01-08 16:00: 139 Love Is A Table For Two #39 (relationship, winner format, 18 s), sent to Telegram (msg 158)
- 2027-01-09 16:00: 140 Love Is A Picture Frame #40 (relationship, winner format, 18 s), sent to Telegram (msg 159)
- 2027-01-10 18:00: 141 The Umbrella (relationship, format 2 one-sided love, he loves, 29 s), sent to Telegram (msg 160)
- 2027-01-11 18:00: 142 Dirty Proposal (relationship, viral remake 2.78M, 21 s), sent to Telegram (msg 161)
- 2027-01-12 16:00: 143 Love Is A Seesaw #41 (relationship, winner format, 18 s), sent to Telegram (msg 162)
- 2027-01-13 16:00: 144 Love Is A Puzzle #42 (relationship, winner format, 18 s), sent to Telegram (msg 163)
- 2027-01-14 18:00: 145 The Porch Light (relationship, format 2 one-sided love, she loves, 29 s), sent to Telegram (msg 164)
- 2027-01-15 18:00: 146 Her Empty Chair (relationship, viral remake 3.6M, 21 s), sent to Telegram (msg 165)
- 2027-01-16 16:00: 147 Love Is A Birthday Cake #43 (relationship, winner format, 18 s), sent to Telegram (msg 166)
- 2027-01-17 16:00: 148 Love Is A Jacket #44 (relationship, winner format, 18 s), sent to Telegram (msg 167)
- 2027-01-18 18:00: 149 Two Cups (relationship, format 2 one-sided love, he loves, 29 s), sent to Telegram (msg 168)
- 2027-01-19 18:00: 150 Came Home Early (relationship, viral remake 5.83M, 21 s), sent to Telegram (msg 169)
- 2027-01-20 16:00: 151 Love Is A Plant #45 (relationship, winner format, 18 s), sent to Telegram (msg 170)
- 2027-01-21 16:00: 152 Love Is A Campfire #46 (relationship, winner format, 18 s), sent to Telegram (msg 171)
- 2027-01-22 18:00: 153 Goodnight (relationship, format 2 one-sided love, she loves, 29 s), sent to Telegram (msg 172)
- 2027-01-23 18:00: 154 The Train Station (relationship, viral remake 4.46M, 21 s), sent to Telegram (msg 173)
- 2027-01-24 10:00: 155 Love Is A Puzzle Part 2 (relationship, sequel of hit 144, new rules, 13 s), sent to Telegram (msg 174)
- 2027-01-25 10:00: 156 Love Is A Tower #47 (relationship, imbalance, 13 s), sent to Telegram (msg 175)
- 2027-01-26 10:00: 157 Love Is A Glass #48 (relationship, imbalance, 13 s), sent to Telegram (msg 176)
- 2027-01-27 10:00: 158 Go If You Want (relationship, viral remake 2.28M, imbalance shape, 13 s), sent to Telegram (msg 177)
- 2027-01-28 10:00: 159 Go If You Want: The Full Story (relationship, LONG FORMAT 82 s, expansion of 158), sent to Telegram (msg 178)
- 2027-01-29 10:00: 160 Love Is A Savings Jar Part 2 (relationship, sequel of hit 124, 13 s), sent to Telegram (msg 179)
- 2027-01-30 10:00: 161 Love Is A Scarf #49 (relationship, imbalance, 13 s), sent to Telegram (msg 180)
- 2027-01-31 10:00: 162 Love Is A Book #50 (relationship, imbalance, 13 s), sent to Telegram (msg 181)
- 2027-02-01 10:00: 163 The Card Bounced (relationship, viral remake 17M, imbalance shape, 13 s), sent to Telegram (msg 182)
- 2027-02-02 10:00: 164 Love Is A Hammock Part 2 (relationship, sequel of hit 119, 13 s), sent to Telegram (msg 183)
- 2027-02-03 10:00: 165 Love Is A Painting #51 (relationship, imbalance, 13 s), sent to Telegram (msg 184)
- 2027-02-04 10:00: 166 Love Is A Battery #52 (relationship, imbalance, phone villain, 13 s), sent to Telegram (msg 185)
- 2027-02-05 10:00: 167 Who Paid For The Wedding (relationship, viral remake 3.5M, imbalance shape, 13 s), sent to Telegram (msg 186)
- 2027-02-06 10:00: 170 Love Is A Couch Part 2 (relationship, sequel of hit 123, rig3, 60 fps, rebuilt 2026-12-16: 16 s + twist), sent to Telegram (msg 189, new version msg 196)
- 2027-02-07 10:00: 171 Love Is A Canoe #53 (relationship, imbalance, rig3, 60 fps, rebuilt 2026-12-16: 16 s + twist), sent to Telegram (msg 190, new version msg 197)
- 2027-02-08 10:00: 172 He Froze Her Card (relationship, viral remake 2.1M, imbalance shape, rig3, 60 fps, rebuilt 2026-12-16: 16 s + twist), sent to Telegram (msg 191, new version msg 198)
- ~~2027-02-09 10:00: 173 Who Survives The Ice? (LANES, msg 192)~~ replaced (LANES paused) by:
- 2027-02-09 10:00: 177 The Car Door (relationship, STORY DAY 1→365, twist, rig3, 60 fps, 26.5 s), sent to Telegram (msg 199)
- 2027-02-10 10:00: 174 Same Mistake. Two Endings. (relationship, SPOTLIGHT SPLIT, rig3, 60 fps, rebuilt 2026-12-16: 16 s + twist), sent to Telegram (msg 193, new version msg 200)
