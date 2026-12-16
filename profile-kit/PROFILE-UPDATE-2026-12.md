# Profile update 2026-12 (all 3 channels)

Approved by the user on 2026-12-16 ("Ja, eintragen"). Goal: a stranger understands in 3 seconds that there is a new silent love story with a twist every day, with Part 2s, and that a product link is coming.

Status column: PLANNED = approved, not yet live · LIVE = saved on the platform (with date) · APP = must be done by the user in the mobile app.

## State before (read 2026-12-16, public view)

| | Instagram @silent.stickman | TikTok @the.silent.stickman | YouTube @silent.stickman |
|---|---|---|---|
| Followers | 10,277 | 17.7K | 58 subs, 43 Shorts, 70,123 views |
| Name | Silent Stickman \| Love Stories | Silent Stickman \| Love Stories | Silent Stickman \| Love Stories |
| Bio / description | Love, told by stickmen. You'll see yourself in one. / Matching couple hoodies 🧩 Love takes two / 👇 Shop | not readable on 2026-12-16 (TikTok refused the connection) | "Love is a bridge. Love is a boat. Love is a fire. … 12 seconds, no words … 16 million views … hoodies … Shop" |
| Link | silentstickman.myshopify.com | ? | Shop, Instagram, TikTok |
| Photo | red neon heart, two white stickmen holding hands | same (assumed) | same |
| Highlights | Couple looks, Gifts, Start here | – | – |
| Pinned | hoodie photo (5 likes), Boat (18K likes), Bridge (259K likes) | at the top on 2026-12-15: hoodie photo (15.11), Boat (29.10), Bridge (27.10) | no trailer; playlists "Overthinking & Discipline", "Love in small moments", "Love is a... (the series)" |

IG score (ig-profile, own 12-point rubric because rubric.json is missing in the skill): **53/100** → about **84/100** after this update.

## New (alt → neu)

| Field | Channel | Old | New | Status |
|---|---|---|---|---|
| Name | all 3 | Silent Stickman \| Love Stories | unchanged (30 chars, search term "love stories") | – |
| Bio | IG (141/150) | see above | Silent love stories: one gives, one takes. Then the twist.<br>New story daily at 10:00 CET. Follow for every Part 2.<br>Couple hoodies ↓ | LIVE 2026-12-16 (130/150, checked on the profile) |
| Bio line 3 at product launch | IG | – | WHO LOVES MORE? card game ↓ | later |
| Bio | TikTok (72/80) | ? | Silent love stories with a twist. New one daily 10:00 CET. Part 2s here. | PLANNED |
| Link | IG | Shopify | Shopify now; at launch Gumroad "WHO LOVES MORE?" becomes link 1, shop link 2 | PLANNED |
| Link | TikTok | ? | same as IG | PLANNED |
| Pinned | IG | hoodie, Boat, Bridge | Building your house (Dfy_zFAIhBX, 9.4M), Bridge (De_fPgOuMTS), Goodnight story (DgxybK6oKt1, 16.7K) | APP: Instagram web has no pin/unpin option, do it in the app (unpin hoodie + Boat, pin House + Goodnight) |
| Pinned | TikTok | hoodie, Boat, Bridge | Bridge (7701270735205059872, 3.4M), Building your house (7708693589110377760, 1.5M), Savings Jar (7713516842953805089, 241K) | PLANNED |
| Highlights | IG | Couple looks, Gifts, Start here | START HERE (new stories), LOVE IS A, PART 2s, STORIES, EGO, SHOP (Couple looks + Gifts merged) | APP |
| Description | YouTube | see above | text below | LIVE 2026-12-16 |
| Playlists | YouTube | Overthinking & Discipline, Love in small moments, Love is a... | "Overthinking & Discipline" set to PRIVATE (LIVE 2026-12-16, 7 videos kept); "Love is a... (the series)" + "Love in small moments" stay; new "Part 2s", "Stories: Day 1 → Day 365", "Same Fight. Two Endings.", "Ego vs Love" are created together with their first Short (no matching Short is on YouTube yet, empty public playlists look bad) | PARTLY |
| Trailer | YouTube | none | Boat (fSiaLmsWmko) | NOT POSSIBLE: Studio offers no trailer section, the channel has 0 long videos (only Shorts) |
| Playlists | TikTok | ? | Love Is A, Part 2s, Stories | PLANNED |

### YouTube description (new)
```
Silent love stories told by stickmen. One gives, one takes, and every story ends with a twist.

A new Short every day at 10:00 CET: Love Is A, Part 2s of the biggest stories, Day 1 → Day 365 stories, and Same Fight, Two Endings.

These stories have over 16 million views on Instagram and TikTok.
Subscribe so you don't miss the next Part 2.

Shop: silentstickman.myshopify.com
Instagram: @silent.stickman · TikTok: @the.silent.stickman
```
("16 million": IG 11.69M + TT 5.54M on 2026-11-10 alone, so true.)

## Highlight covers + stories (built 2026-12-16)
Source `profile-kit/highlights/index.html`, files in `profile-kit/final/highlights/`:
- Covers: `cover-start-here.png`, `cover-love-is-a.png`, `cover-part-2s.png`, `cover-stories.png`, `cover-ego.png`, `cover-shop.png` (crop circle = centre).
- START HERE stories (rewritten): `start-1.png`, `start-2.png`, `start-3.png`.
- First story of each new highlight: `intro-loveisa.png`, `intro-part2.png`, `intro-stories.png`, `intro-ego.png`, `intro-shop.png`.
- Render: headless Chrome per scene, `--window-size=1080,1920 --screenshot=… index.html#<scene>` (playwright is not installed locally; `render.mjs` still works where it is).
- Note: the old `profile-kit/final/highlight-*.png` files are all the same wrong image (a LOVE IS A BRIDGE frame), not the round covers.

## Open / later
- Upload the TikTok hits missing on YouTube as Shorts with narrative titles: Puzzle "last piece", Goodnight, Building your house, Hammock, Couch (needs the user's OK, it publishes).
- Gumroad link for "WHO LOVES MORE?" once the product exists.
- Reel covers with ≤ 4 words for a readable grid.

## Change log
- 2026-12-16: proposal approved, covers + stories built.
- 2026-12-16: YouTube done in the app browser (user: "YouTube im App-Browser"): description live (checked on the public about page), playlist "Overthinking & Discipline" private, trailer not possible. Instagram + TikTok wait for Claude in Chrome (not connected).
- 2026-12-16: Instagram in the app browser via account switcher (no password): bio live. Pinning not offered on web → app. TikTok still refuses connections from this PC → TikTok bio/link/pins/playlists open.
