# Block Bloom: every open issue resolved into Gemini work orders (Claude, 6 Dec 2026)

> **Ajay (6 Dec):** "Resolve all the issues of Block Bloom first … ready for Gemini to pick up for code changes or any Play
> Console, Google Ads, analytics, campaign changes." Also: "All coding will be done by Gemini only; Claude tells how it should
> be built."
> **Scope:** every Block Bloom item in `09-CLAUDE-HANDOFF-CHECKLIST.md` §C Part 1 (BB-BUG-01…06) and Part 2 (live concerns 1–7),
> with Gemini's Q14/Q15 answers (`16-questions-for-gemini.md` §D).
> **Rules that still apply:**
> - every Play step (upload, staging %, publish, rollout) waits for Ajay's one-line go;
> - GA4 numbers are bot-filtered (Law 1), with n written next to every rate;
> - every finished item gets a journal line and a tracker update (Laws 6–7).
>
> The decisions below are Claude's calls, each with its reason. Ajay can override any of them in one line.
> Questions back to Claude go in `17-questions-for-claude.md`.

---

## The 15 work orders at a glance

| # | Item | Decision | Type | Who | When |
|---|---|---|---|---|---|
| **W1 [DONE Dec 6]** | Tier1-EN icon waiting in "Publish 1 change" | Published & verified `Live` | Play Console | **Ajay** -> Gemini verified | **Dec 6 ✓** |
| **W2 [DONE Dec 6]** | E1 interstitial test (`abt_1`) | **Stopped keeping Baseline (`false`, RC v13).** Re-test cleanly (`E1b`) Jan | Firebase A/B + Remote Config | Gemini, after Ajay's go | **Dec 6 ✓** (`Tue 8` imp check) |
| W3 | vc50 Gate 4 (closes BB-BUG-01, 03, 04, 05) | Promote to 100% if the pass marks hold | Play + analytics | Gemini reads; Ajay gives the go and merges | Mon 7 Dec |
| W4 | The autumn event expires | `live_events`: Winter Bloom 7–23 Dec, Holiday Bloom 24 Dec – 3 Jan | Remote Config | Gemini | Mon 7 Dec |
| W5 | vc51: the launcher icon should match the store icon | Build as specified below (icon only) | **Code** | Gemini; Ajay's go at each Play step | build Tue 8 Dec, 100% by Fri 11 Dec |
| **W6 [WATCH · EOD Dec 6]** | Tier1-EN cost-per-install spike | No bid/budget edit (`₹400/d`). Dec 6 12:20 checkpoint: `₹316.86` / `8` Ads inst vs `2` GA4 opens — re-check `~23:00 IST` for `> ₹45` §4 pause | Google Ads + GA4 | Gemini | daily until Thu 10 Dec |
| W7 | Holiday Bloom Play card | Submit it | Play Console | Gemini, after Ajay's go | Wed 9 Dec |
| W8 | Morning/evening push test | Read it with the rule set below | FCM + analytics | Gemini | Fri 11 Dec |
| W9 | Stage 0 gate | Read it with the §4 pass marks, plus the small-sample rule below | Google Ads + analytics | Gemini; Ajay tops up | Fri 11 Dec |
| W10 | BB-BUG-06: 84% of players see no ad | Measure ad reach on vc50, then follow the decision tree | Analytics (BigQuery) | Gemini | Fri 11 – Sun 13 Dec |
| W11 | BB-BUG-02: mediation partners not mapped | Deferred, with a trigger | AdMob + code | Gemini | after W10 |
| W12 | "Add a video of each orientation" | Add 9:16 and 1:1 cuts when Stage 1 starts | Google Ads + YouTube | Gemini makes them, Ajay uploads | Sat 12 Dec |
| W13 | Winter Bloom Play event (14–21 Dec) | Pre-flight check | Play + Remote Config | Gemini | Sun 13 Dec |
| W14 | Store-listing conversion 16.4% | Screenshot experiment on the default listing | Play Console | Gemini, after Ajay's go | from Mon 14 Dec |
| W15 | Ajay's account tasks | YouTube verification, Search Console, US tax form | Accounts | **Ajay** | by 31 Dec |

---

## W1. Publish the Tier1-EN icon (Ajay, today)

Play Console → Publishing overview → "Changes ready to publish" → **Publish 1 change**. The change is the custom store listing
Tier1-EN with the Neon Jewel Blast icon.

**Why today:** every paid Tier-1 click lands on that listing, and Neon won the default-listing icon test by +24.5% (239 vs 192).

**Gemini afterwards:** check that the Tier1-EN listing shows the new icon (Play Console preview, or a phone in a Tier-1 country),
then log it.

## W2. E1: stop it today and keep interstitials OFF (Gemini, after Ajay's go)

**Decision:** do not roll out Variant A (interstitials ON). Stop E1 today, keep the baseline (OFF) for every player, and re-test
as E1b in January on vc50 and newer only.

**Why:**
1. **E1 does not pass its own rule.** Runbook C-12 says ON wins only if three things hold:
   - revenue per player is up 30% or more;
   - day-1 and day-3 return are within 2 points of the baseline;
   - uninstalls are not up.

   Revenue passes: +228% ($0.043 vs $0.013). But Firebase shows only the 4–7-day return, and that is 3 points lower (17% vs 20%,
   n = 183). Day-1 and day-3 return are not available there (Q14).
2. **The revenue lift cannot be trusted.** E1 ran on vc49 and older builds, which have two ad bugs:
   - BB-BUG-04: full-screen ads with a CTR above 100% (multi-click spikes);
   - BB-BUG-01: blind preloads.

   Part of the ON arm's revenue may be the multi-click activity that AdMob treats as invalid traffic.
3. **Account safety.** vc49 is 80% of production, and half of its players now get interstitials on the build with the CTR bug.
   An AdMob invalid-traffic notice is a §4 kill switch and can limit ads for the whole account. Stopping E1 removes that exposure
   today.
4. **Clean money gates.** Stage 0 and Stage 1 are judged on the paid cohort's day-1 return (§4). E1 splits every paid cohort
   50/50, and interstitials can lower day-1, so a stage could fail for a reason that has nothing to do with the campaign.

**What it costs:** E1's extra revenue is about $0.03 per player. At about 100 players a day, that is a few dollars a week.

**Steps:**
1. Screenshot E1's three tabs (All time, Observed data) into `evidence/` and write down n.
2. Firebase → A/B Testing → E1 → stop the experiment and keep the **baseline**. Do not roll out Variant A.
3. Remote Config → `ads_interstitial_enabled`:
   - confirm the published default is `false`;
   - confirm no experiment condition is left on the key;
   - **never delete the key**: vc49 and older builds default to ON when it is missing. vc50's in-code default is OFF
     (`AdsConfig.kt:40`).
4. **Pass mark (Tue 8 Dec):** AdMob interstitial impressions drop to about 0 a day (2 or fewer, from clients with a stale fetch).
   Log it.

**E1b (plan only, January, after Stage 1):**
- a new Remote Config experiment targeted to app version ≥ 1.20.4, 50/50, for 14 days, with the same success rule;
- read revenue and the day-1, day-3 and day-7 return from the BigQuery export, grouped by `firebase_exp_N` and
  `app_info.version` (your Q14 method), with Tier-1 shown separately.

## W3. vc50 Gate 4, then 100% (Mon 7 Dec; closes BB-BUG-01, 03, 04 and 05)

Read on 1.20.4 only (Law 1, n next to every rate):

| Check | Pass |
|---|---|
| Human users on 1.20.4 | 15 or more |
| `node tools/vc46-verify.js --version 1.20.4` | no FAIL |
| Crashlytics on 1.20.4 | 0 crashes and 0 ANRs. A crash that vc49 also has (same issue) does not block. A crash in code vc50 changed (ad preload, full-screen lock, banner backoff, shop copy) does |
| AdMob rewarded show rate on 1.20.4 (impressions ÷ matched requests) | 40% or more (the go-live target). Under 20 matched requests: at least vc49's 17.5%, then read again at 100% |
| Full-screen CTR on 1.20.4 (BB-BUG-04) | 20% or less (it was above 100%) |
| Banner requests per Türkiye user, 1.20.4 vs vc49 (BB-BUG-03) | lower |
| AdMob policy or invalid-traffic notices | none |

**All pass:**
1. Ajay's go, then production to 100% (`play-rollout.js` or Play Console "Update rollout").
2. Ajay merges `release/vc50` → `main`.
3. In both bug lists, mark BB-BUG-01, 03, 04 and 05 `[FIXED in vc50]` and remove them from both active lists.
4. Tick the vc50 go-live checklist items, with evidence.

**Any fail:**
- stay at 20%;
- halt the rollout if the crash or ANR is in changed code;
- log it, and build the fix as vc52 (vc51 stays icon-only, W5).

## W4. Remote Config `live_events`: Winter Bloom, then Holiday Bloom (Mon 7 Dec)

Replace the expiring autumn entry with two entries. Use the format `FirebaseEventConfig.kt` reads:

| Field | Winter Bloom | Holiday Bloom |
|---|---|---|
| `id` | `winter_bloom_2026` (the Shop labels the Frost skin "Winter Bloom reward" through this id) | `holiday_bloom_2026` |
| `kind` | exactly `COIN_BOOST` or `DAILY_DOUBLE` (`Events.kt`; any other value drops the entry) | same |
| `startDate` / `endDate` | `2026-12-07` / `2026-12-23` (ISO dates, parsed with `LocalDate.parse`) | `2026-12-24` / `2027-01-03` |
| `titles` / `descriptions` | every app language | every app language |
| `challenge.milestones` | the last milestone has `"skin": "frost"`, which grants the Frost skin (`Skins.kt`, `GameViewModel.kt` milestone grant) | coins and gems only |

Winter Bloom runs 7–23 Dec, so it covers both the Stage 1 push (12–21 Dec) and the Play event (14–21 Dec). Holiday Bloom matches
its Play card (W7).

**Pass mark:**
- on a fresh install of vc50, and of vc49, Home shows the Winter Bloom card in English and in one other language;
- GA4 DebugView shows `event_card_view`.

Holiday Bloom must not appear as a live event before 24 Dec. If it does, remove the entry and add it back on 23 Dec. Put the
previous JSON in the journal so the change can be rolled back.

## W5. vc51: the launcher icon becomes Neon Jewel Blast (code, Gemini builds)

**Why:** the store icon and the home-screen icon now differ. A paid Tier-1 player installs the "Neon" icon and then finds the old
4-square icon on the home screen. Ship vc51 before the Stage 1 push (12 Dec).

**Scope:** the icon only, nothing else, so vc51's Gate 4 stays clean. Any fix from W3 or W10 goes into vc52.

**How to build it:** minSdk is 26, so an adaptive icon is enough and no legacy PNG icons are needed.
1. Cut `release/vc51` from `main` after the vc50 merge (W3).
2. **Foreground** (Q15: "derive"):
   - cut the jewel cluster out of `store/icon-512.png` onto a transparent background;
   - export 432×432 px (108 dp at xxxhdpi), plus 108, 162, 216 and 324 px for the other densities, as lossless WebP:
     `mipmap-*/ic_launcher_foreground.webp`;
   - keep the jewels inside the central 66 dp circle (264 px at 432 px), so circle masks never clip them;
   - point `mipmap-anydpi/ic_launcher.xml` and `ic_launcher_round.xml` at it, and delete the old 4-square
     `drawable/ic_launcher_foreground.xml`.
3. **Background:** a radial-gradient drawable, `#081036` at the centre to `#040B29` at the edge (Q15). It replaces
   `@color/ic_launcher_background`.
4. **Monochrome** (Android 13 themed icons): redraw `drawable/ic_launcher_monochrome.xml` as a one-colour vector silhouette of
   the jewel cluster, inside the same safe zone.
5. **Check:**
   - the adaptive-icon preview in all four mask shapes (circle, squircle, rounded square, teardrop);
   - the emulator launcher in light, dark and themed-icon modes;
   - screenshots into `evidence/`.
6. **Release:**
   - versionCode 51, versionName 1.20.5;
   - release notes in all 13 locales (one line: the new app icon);
   - the usual Gates 1–4 (unit tests, `lintVitalRelease`, R8, jarsigner, `check-16kb` with 0 violations, manifest audit);
   - internal 100%, then production 20%, then Gate 4, then 100%.

**Timeline:**
- Tue 8 Dec: build, then internal.
- Wed 9 Dec: production 20%.
- Thu 10 – Fri 11 Dec: Gate 4.
- Fri 11 Dec: 100%.

Ajay gives the go at each Play step.

## W6. Tier1-EN cost per install (daily until Thu 10 Dec)

**Decision:** no bid, budget or targeting change during Stage 0.
- **Stage 0 is a fixed calibration:** ₹400 a day until 10 Dec. Edits restart learning and spoil the read.
- **One day proves nothing:** at 2–3 installs a day, one day's cost per install can double by chance. The 6 Dec morning figure
  (₹57.90 on 3 installs) is one such day.

**The §4 daily check decides instead.** Pause the campaign the same day if any of these happens:
- the cost per **opened** install averages more than ₹45 over 3 days. Count campaign installs that opened the game in GA4, not
  the installs Ads reports;
- campaign installs are missing from GA4 for 2 days;
- a policy disapproval arrives.

The first 3-day average (4–6 Dec) belongs in today's check.

**"In-app actions 0.00":** this is expected. No in-app event is imported, and target-CPI bids on installs, so there is no change in
Stage 0. Before Stage 2 (23 Dec), import one GA4 key event (the first level clear) into Google Ads as a secondary,
observation-only conversion.

**Wallet:** ₹4,089 covers the rest of Stage 0 (4 days × ₹400, plus 18% GST, is about ₹1,890).

## W7. Holiday Bloom Play card (Wed 9 Dec; Ajay's go before you submit)

Play Console → Promotional content → create an **Event**:
- **Dates:** 24 Dec 2026 – 3 Jan 2027, the same as `holiday_bloom_2026` in W4.
- **Image:** 16:9, 1920×1080, with no small text.
- **Title and description:** name only what is in the app on those dates, the Holiday Bloom event and its rewards. Never
  mention a "leaderboard", "prizes", "PvP", or anything else the app does not have.

Submit on 9 Dec, 15 days ahead.

**Pass mark:** "In review" on 9 Dec, approved or scheduled by 20 Dec. If it is rejected, fix the stated reason the same day.

## W8. Morning/evening push test (read Fri 11 Dec)

**The rule, set on 6 Dec before the results exist.** For each campaign (Morning Brain Warm-Up at 09:30 and Evening Puzzle Unwind
at 20:30, recipient time), measure:
- **open rate** = opens ÷ sends, from the Firebase Messaging campaign report. Write n;
- **uninstalls per 100 daily players**, for 5–10 Dec against 30 Nov – 4 Dec. Uninstalls come from Play Console statistics,
  daily players from GA4 (Law 1).

Then:
- **keep** a slot as a daily recurring campaign if its open rate is 2% or more AND uninstalls per 100 players are not up by more
  than 20%;
- **if both slots pass**, keep only the better one. That is at most one push a day;
- **if neither passes**, stop both. The in-app local reminders stay.

Note in the Stage 0 read (W9) that the paid installs got these pushes too.

## W9. Stage 0 gate (Fri 11 Dec)

Apply `12-10k-month-plan.md` §4 as written, on the 4–9 Dec paid cohort:
- cost per opened install ₹35 or less;
- paid-cohort day-1 return 22% or more (n ≥ 40);
- first clear 70% or more;
- crash-free 99.5% or more;
- at least 80% of campaign installs visible in GA4.

**Pass:** Ajay tops up ₹5,900, and Stage 1 runs (the Winter Bloom push, ₹500 a day, Sat 12 – Mon 21 Dec). **Fail:** follow the §4
fail paths.

Two additions:
1. **E1 split.** E1 is stopped on 6 Dec (W2). That means the 4–5 Dec installs were split by E1 and the 6–9 Dec installs were not.
   Show day-1 for both groups.
2. **Small sample (Claude's rule).** At about ₹400 a day and ₹28–58 per install, the 4–9 Dec cohort may stay under 40 installs.
   - **If n < 40:** the day-1 mark is not met yet, but that is not a fail. Keep ₹400 a day (top up only what that needs), and read
     again every 2 days until n ≥ 40.
   - **Stage 1's ₹500 a day starts only on a pass.**

## W10. BB-BUG-06: ad reach on vc50 (read Fri 11 – Sun 13 Dec)

**Metric:** ad reach = players with at least one ad impression ÷ active players.
- **Data:** daily, on 1.20.4 only, Law 1, from the BigQuery export (your Q14 method).
- **Splits:** by format (banner, rewarded), and Tier-1 (US, UK, CA, AU, NZ, IE) against the rest.
- **Window:** the 3 full days after vc50 reaches 100% (8–10 Dec, if W3 promotes on 7 Dec).
- **Baseline on vc49:** 16.3% of active users (102 of 602) and 22.5% of daily players.

**Decision tree** (pass marks set on 6 Dec):
- **Tier-1 reach 60% or more and overall 45% or more:** mark BB-BUG-06 `[FIXED in vc50]`.
- **Tier-1 reach under 60%:** this is not a fill problem, because Tier-1 fill is high.
  1. On a vc50 test device, trace why a player who is past Level 1 sees no banner. Check the conditions in `BannerRules` and
     `PersistentBannerManager`, and the screens where players spend time without a banner.
  2. Write the fix as a spec in the journal first, then build it as vc52.
- **Tier-1 at 60% or more, but the rest under 30% with a banner match rate under 50%:** this is a fill problem. Go to W11.
- **Do not turn interstitials back on to raise reach.** E1 is stopped (W2).

## W11. BB-BUG-02: mediation partners (deferred, with a trigger)

**Decision:** AdMob alone is a valid setup. Adding partners now means more SDKs, a bigger app, more crash risk and more
Data Safety work, for about 40 daily ad viewers.

**Re-open it when:** W10 shows a fill problem outside Tier-1, or daily players pass 300.

**When it triggers, add one partner per release:**
1. The partner account must be active first. Unity: partnership active. Mintegral: rejected on 29 Nov. Liftoff: not activated.
2. Add its adapter. `check-16kb` must show 0 violations (Incident #003 removed two adapters because of 16 KB `.so` files).
3. Update Data Safety, the privacy policy and `app-ads.txt` for that SDK.
4. Map the partner in all three mediation groups (banner, rewarded, interstitial).
5. Roll out 10%, then 50%, then 100% (the SDK-bump rule). Watch crash-free and match rate at each step.

**Tracker:** BB-BUG-02 becomes P3, "Deferred 6 Dec, trigger in W11".

## W12. "Add a video of each orientation" (Sat 12 Dec, when Stage 1 starts)

Google Ads wants three orientations: 16:9 landscape, 9:16 portrait and 1:1 square. V1 (16:9) exists.
1. Gemini cuts a 9:16 and a 1:1 version from V1's footage:
   - gameplay from 0.0 s;
   - captions inside the centre safe area;
   - no "free".
2. Ajay uploads both to YouTube. Unlisted is fine for ads.
3. Gemini adds both to the Tier1-EN ad group on 12 Dec.

**Not before 12 Dec:** new assets during Stage 0 would change what Stage 0 measures.

## W13. Winter Bloom Play event pre-flight (Sun 13 Dec)

- **Play Console:** the Winter Bloom promotional content (14–21 Dec) is approved or scheduled, and its text matches the in-app
  event.
- **In-app:**
  - `winter_bloom_2026` is active (W4);
  - the Frost-skin milestone can be claimed on a test device;
  - GA4 receives `event_progress` and `event_reward`.
- **During the event:** one journal line a day (event-card views, rewards claimed).

## W14. Store-listing conversion (default listing, from Mon 14 Dec)

**The evidence:** 16.4% conversion (11 of 67 Explore visitors) against a 25.1% peer median. The sample is small, but it points the
same way as the icon test (Neon won by +24.5%).

**The next lever:** the first three screenshots. After W1 and W3:
- run a store-listing experiment on the default listing (en-US): the current screenshots against a set that matches the Neon look
  and leads with V1's messages (chain combos, no timer, daily challenge, play offline);
- split 50/50, and run until Play shows a result or for 21 days;
- change nothing else on that listing while it runs;
- Ajay gives the go before the start, and before a winner is applied.

## W15. Ajay's account tasks (no Gemini work)

- **W1:** the one click, today.
- **YouTube one-time feature verification** (by phone): it makes the links in the V1/V3/V4 descriptions clickable and lets you pin
  comments. It takes 5 minutes, any day.
- **Search Console "Request indexing"** (needs a manual reCAPTCHA): low priority. The sitemap already returns 200, so Google will
  crawl anyway.
- **US tax form (W-8BEN)**, in AdMob and in the Play payments profile:
  - it is needed before payouts reach $100;
  - earnings are low (November $7.39; December so far $1.74), so it is not urgent;
  - do it in December anyway, so that no US withholding is applied.

---

## Trackers to update today (Gemini, Law 7)

- **Active lists** (studio and app):
  - BB-BUG-01, 03, 04 and 05 stay until W3 passes;
  - BB-BUG-02 becomes P3 Deferred (W11);
  - BB-BUG-06 reads "measure on vc50, W10", and its row records the E1 decision (W2).
- **Journal, 6 Dec:** one line for each work order that has started.
