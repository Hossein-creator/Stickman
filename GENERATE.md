# "generiere": viral remake job

User, 2026-10-27. When the user writes **"generiere"**, run this job.

## Goal
Find the most viral short videos right now, check that they really are viral, and remake them
**one to one** as Silent Stickman reels: same idea, hook, beats, pacing, twist and punchline,
but in our look and rules (ACTION STYLE, black stage, rig v2, code only).

## Rules
- **NEWEST RULES 2026-12-15b (user "ja übernehmen"): read `REFERENCE-ANALYSIS.md` → "NEW RULES 2026-12-15b" + "FORMAT EGO / MINDSET" first; they override the NEWEST MIX line below.** 5 reels per run: winner sequel + new LOVE IS A + viral remake + STORY 20-30 s (alternating with SPOTLIGHT SPLIT) + EGO/MINDSET; LANES paused; every reel has a twist; 16-18 s (story 20-30 s); natural either-or question; 1 post/day 10:00, same video everywhere; 60 fps + rig3.
- **NEWEST MIX (user, 2026-12-15: "von alle formate einmal generieren wenn ich generieren schreibe und ich will alle formate auch die alten in 60 fps"): every run = ONE reel of EVERY active format = 5 reels:** 1 sequel of a hit (LOVE IS A Part 2) + 1 new LOVE IS A imbalance reel + 1 viral remake (≥1M views) in the imbalance shape + 1 LANES "WHO SURVIVES ___?" (template videos/168) + 1 SPOTLIGHT SPLIT "SAME ___. TWO ENDINGS." (template videos/169). **ALL reels render at 60 fps** (`-f 60`), old formats too; new reels use `//#include rig3` for smoother figures. Posting: 5 days, one per day at 10:00. ONE-SIDED LOVE stays on hold, LONG FORMAT only when the user asks. This overrides the mix lines below.
- **NEWEST RULES (user, 2026-12-10, views fell 84-93 %): read `REFERENCE-ANALYSIS.md` → "NEW RULES 2026-12-10" first; they override the mix, length, caption and posting rules below.** Per run: 1 sequel of a hit + 2 new LOVE IS A imbalance reels + 1 viral remake in the imbalance shape, all 12-14 s, conflict in frame 1, follow moment ≤ 1.5 s, either-or question, separate TikTok caption, posting 10:00 daily. ONE-SIDED LOVE is on hold.
- **New strategy (user, 2026-11-10, views + followers dropped):** every run = **2 WINNER FORMAT reels + 1 ONE-SIDED LOVE drama + 1 viral relationship remake (≥1M views)** (updated 2026-11-10), and every reel ends with its own FOLLOW moment (different every reel, built from that reel's object; see the CTA log) (quote stays but over the moving payoff, no static card; loop back to frame 1). Details: `REFERENCE-ANALYSIS.md` → "FOLLOW ENDING + NEW MIX".
- **Viral video → our format (user, 2026-11-10):** the 3 winner-format reels don't only come from the backlog. Take the most viral relationship videos (≥1M views, any format: skit, POV, cartoon, real people, text story) and **convert their core message into our "LOVE IS A ___" split screen**: find the object that shows their message (e.g. viral "she stopped trying" → LOVE IS A FIRE, one feeds it), top = both do it, bottom = one does it. Stay in the relationship niche. Note the source link + views in the check file and in "Our reels".
- **Format 2 "ONE-SIDED LOVE" (user, 2026-11-10):** one loves, the other ignores, drama in chapters (DAY 1/30/90/365), may be longer (30-40 s) but always clear. See `REFERENCE-ANALYSIS.md` → FORMAT 2. Mix per run until the stats say otherwise: 2 LOVE IS A ___ + 1 ONE-SIDED LOVE + 1 viral remake.
- **Stats 2026-11-10 (read first):** `REFERENCE-ANALYSIS.md` → "STATS 2026-11-10": old calm tempo (never faster to hit 15 s, user 2026-11-11), conflict in frame 1, numbered (#N), question in caption, sequels of Bridge/Boat.
- **Winner format first (user, 2026-10-28):** the "LOVE IS A ___" split screen (reel 36 Bridge For Two and its reference got millions of views, comments, likes, reposts and shares). Every run makes at least one new reel in this format from the backlog in `REFERENCE-ANALYSIS.md` ("WINNER FORMAT"), and viral candidates with the same shape (A/B split, love as an object both build, one partner on the phone) rank first.
- **Only the most viral videos get remade.** Check virality before building anything (step 2).
- **Only videos with huge reach (user, 2026-11-07):** "Deine Video bekommen nicht mehr viel Aufmerksamkeit. Ab jetzt suche die Videos die sehr viel Aufmerksamkeit bekommen auf Social Media." Runs 7-9 picked small channels with a high outlier score but low reach (37k-320k views), and our reels stopped getting attention. From now on the main filter is **absolute attention**: **at least 1,000,000 views** (better several million) and lots of likes, comments and shares. The outlier score is only a tie-breaker, never a reason to pick a small video.
- **Only relationship.** User, 2026-10-30: "weisst du die relationships videos explodieren gerade bleibe in diese nische". Every run: 4 relationship reels (couples, love, effort, trust, care, jealousy, breakups, old couples, relationship humour). No other topics.
- Sources may come from **any niche**. A video from outside the niche gets turned into our niche
  (fitness or motivation video → relationship story, same structure).
- Platforms: YouTube Shorts, Instagram Reels, TikTok.
- "One to one" = copy the idea and the structure. Never copy their footage, music, voice or exact text.
- Code only: SVG + GSAP in HyperFrames, sound made in code, no AI images, no voice. 1080×1920, old calm tempo (~18-30 s), own line + FOLLOW ending.
- All research results are saved in this repo (`viral/`), never on the computer.

## Steps
1. **Find candidates** with the skill `anthropic-skills:ig-viral`.
   - Search the niche first (stickman, silent stories, relationship), then the big winners outside it.
   - Collect at least 10 candidates across the 3 platforms.
2. **Virality check (must pass before generating).**
   - Tool order: the `ig-viral` skill first. If it can't get the numbers, use another skill
     (`SearchSkills` / `SuggestSkills`), then an external tool or plugin
     (`SearchPlugins`, web search / fetch of the public post and profile pages).
   - For each candidate write down: link, platform, account, views, likes, comments, shares/saves
     if shown, post date, account's normal views (median of its recent posts).
   - **Outlier score** = views ÷ account's median views.
   - **Pass (since 2026-11-07)** = **≥ 1,000,000 views**, posted in the last 12 months (newer is better),
     a real couple/relationship story or a structure we can turn into one, and engagement that isn't
     fake-looking (likes + comments at least ~2 % of views when visible). AI vegetable dramas, game/fandom
     dubs and studio trailers don't count, however big.
   - Rank by **views first** (then shares/comments, then outlier score). Only the top passing ones get
     remade. If fewer pass than needed, search more (wider time window, more queries, the biggest couple
     animation channels' most-viewed Shorts); never fill up with small videos.
   - Where to look for million-view videos: YouTube search sorted by view count with the filters
     "this month" / "this year" (not only "this week"), the "popular" tab of big couple-animation and
     stickman channels (`/shorts?view=0&sort=p`), and TikTok / Instagram trend pages via web search.
   - Save the table to `viral/YYYY-MM-DD-check.md` (template: `viral/README.md`).
3. **Map each winner to our niche.** One line per beat: original beat → our stickman beat.
   Keep the hook formula (name it, as `ig-viral` does) and the twist.
4. **Build, check, render, caption, send, log** exactly as in `DAILY-JOB.md` steps 3–8.
   In "Our reels" note the source link and its outlier score.
5. **Commit and push** everything (reels, check file, notes).
