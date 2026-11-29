# Tier-1 day-1 retention — what the data says and what to change

> **From Claude, 29 Nov 2026 (~13:00 IST).** Ajay asked: "How do we improve Tier-1 day-1 retention?" GA4, humans only (no debug
> builds, no `sdk_gphone*`, no empty country). Tier-1 = US, GB, CA, AU, NZ, IE. Open questions for Gemini: `16-questions-for-gemini.md`.
> Ajay's direction (29 Nov): Tier-1 players who enjoy the game and earn revenue; no cheap installs.

---

## 1. Day 0 of new players, first session 10–29 Nov

> **Correction (29 Nov 13:50, after Gemini's Q7/Q12): 11 of these 29 "Tier-1 players" were QA or Google lab phones** (no install
> source, `(direct) / (none)`: Pixel 6 ×3, OnePlus 8 Pro ×3, Pixel 8a ×2, Pixel 9 Pro, Pixel 9 Pro XL, one Galaxy S25). Test Lab
> devices are dark since vc44, but these ran older builds. **Real players only (this replaces the old table below):**

| Day 0 (real players) | Tier-1 (n = 18) | Rest of world (n = 265) |
|---|---|---|
| Engaged minutes per player | **2.0** | 3.4 |
| Sessions per player | **1.00** | 1.29 |
| Finished the tutorial | 78% | 79% |
| Cleared a first line | 72% | 66% |
| Reached a first game over | 28% | 33% |
| Watched a rewarded ad | **28%** | 3% |
| Ad revenue per player on day 0 | **₹2.22** | ₹0.07 |
| Got a review prompt on day 0 (old builds) | 39% | 38% |
| Answered the notification dialog | 22% | 19% |
| On Android 13+ | 83% | 59% |
| **Uninstalled the same day** | **56%** (10 of 18) | 35% |
| **Back on day 1 / day 2 / day 3 / day 7** | **0% / 0% / 5.6% / 6.3%** | 18.3% / 10.9% / 8.2% / 6.3% |

All 18 were on 1.12–1.16: ads loaded during game 1 on those builds, and the first-session hook did not work until vc44.

**What changes in the diagnosis:** Tier-1 players **do** get into the game (tutorial and first clear at the rest-of-world level). They
leave after one short session: 1 session, about 2 minutes, more ads (rewarded watched 28% vs 3%, ad revenue about 30×), and more than
half uninstall the same day. So §2 point 1 ("most never reach the fun") is withdrawn. The evidence now points at:
- what the old builds did in session 1 (ads in game 1, a review prompt on day 0);
- the listing and ad mismatch (Gemini Q8);
- no reason and no permission to come back (the ask sits at the first game over, which 72% never reach; 83% are on Android 13+).

vc46 addresses the third with D2b/D3b and keeps the review off day 0 (spec 14 §F4); the listing fix is Ajay's submit (§F5).
Engagement minutes depend on the filter (Gemini measured 2.3 vs 2.3 minutes with another cut), so read them as uncertain. The
uninstall and return gaps hold in both cuts.

**Old table (includes the 11 test phones; kept for the record):**

| Day 0 (the install day) | Tier-1 (n = 29) | Rest of world (n = 309) |
|---|---|---|
| Engaged minutes per player | **2.3** | 3.7 |
| Sessions per player | 1.76 | 1.34 |
| Finished the tutorial | **62%** | 78% |
| Cleared a first line | **45%** | 66% |
| Reached a first game over | **17%** | 34% |
| Games over per player who reached one | 1.3 | 2.2 |
| Watched a rewarded ad | **28%** | 4% |
| Saw a rewarded offer | 21% (3.5 offers each) | 4% |
| Ad revenue per player on day 0 | **₹1.38** | ₹0.10 |
| Answered the notification dialog | 14% | 18% |
| App exception (crash mirrored from Crashlytics) | 2 "players" = one Google test phone on a US IP (Gemini Q7); vc45 has 0 | 1 player |
| **Uninstalled the same day** (`app_remove`) | **45%** (13 of 29) | 35% |
| On Android 13+ (needs the notification permission) | 69% | 63% |
| **Back on day 1 / day 2 / day 3 / day 7** | **0% / 0% / 3.4% / 4.8%** | 18.8% / 11.5% / 8.8% / 6.0% |

**Caveats:**
- **n is small.** 29 Tier-1 players in 3 weeks; one returning player moves D1 by 3 points.
- **Most were on old builds.** Day-0 Tier-1 users by version: 1.15.0 ×4, 1.12.11 ×4, 1.13.0 ×3, 1.17.0 ×3, 1.15.1 ×3, 1.16.0 ×3, older ×9. So this mostly describes the game before vc40–vc45. Why new installs landed on old builds is question Q1.
- **Day boundaries are India time.** The GA4 property's time zone is India time, so "day 1" for a US player is not their next local day. Day 2 is also 0%, so the result holds anyway.
- **No tutorial step data.** `tutorial_step` arrives without a step value, so we cannot see where in the tutorial they leave (Q4).

## 2. Diagnosis: a first-session problem first, a reminder problem second

1. **Most Tier-1 players never reach the fun on day 0.**
   - 38% do not finish the tutorial, 55% never clear a line, and 83% never reach a game over.
   - They leave after about 2 minutes, and almost half uninstall the same day.
   - You cannot be back tomorrow for a game you never got into. This is the biggest lever.
2. **The "come back tomorrow" moment is placed where they never arrive.**
   - The first-session hook (tomorrow's reward + "Remind me" → notification permission) shows only at the first game over. Only 17% of Tier-1 players get there.
   - 69% of Tier-1 players are on Android 13+, so without that permission they get no reminder.
   - The day-1 reminder itself exists (vc42+: with streak 1, a streak-guard notice is planned for tomorrow, because the freeze needs a 7-day streak). It just reaches almost nobody.
   - Its text for a new player reads "Your 1-day streak ends tonight", which is an odd message on day 1.
3. **Tier-1-only breakage, already being fixed:**
   - AppLovin crashes on 1.17.0 in the US (AppLovin filled only there). vc45 removed AppLovin.
   - The Tier-1 store listing showed old screenshots including a "test ad" banner, so what the ad promised did not match what players got. New showcase images are in Play review.
4. **Heavier ad exposure on day 0.**
   - Tier-1 brings 14× the ad revenue per player on day 0, because ads fill there and fail in Syria/Türkiye.
   - Current builds start the ad SDK only after the first game over, and skip interstitials in the first 2 games. Rewarded offers still appear on day 0, e.g. the "double" on the first daily reward.
   - Session 1 should feel generous to a Tier-1 player (Q2, Q3).

## 3. What to change

### In vc46 (today). **Approved by Ajay on 29 Nov ("Yes to both, add them to vc46")**: spec 14 §D2b / §D3b. Small; reuses existing UI and strings.

- **T1. Ask at the end of the first session, not only at the first game over** (extends the D2 card). On day 0, when a new player ends their first
  run (game over, **or** going Home after at least one line clear), show the same card as D2: tomorrow's reward (existing
  `hook_tomorrow_bonus` string) + "Remind me" → system dialog. Same caps as D2 (the card at most 2 times per install, the system dialog at
  most 2 times). This is the only change in vc46 that acts on **day 1**; the D2 day-2 card and the D3 reminder act later.
- **T2. A day-1 reminder that makes sense on day 1.** When `streak == 1`, the planned streak-guard notice uses the existing
  `notif_new_challenge_title` / `notif_new_challenge_text` ("A new daily challenge is ready" / "Fresh 8×8 board, fresh goal"; already in
  7 locales) instead of "Your 1-day streak ends tonight". It fires at the player's usual hour (19:00 local until 3 sessions are known).

### In vc47 (next), once Q2–Q6 are answered

- **T3. Make session 1 reach the fun.**
  - Send `tutorial_step` with real step values.
  - Make the first game generous: the first trays always fit and clear, and the first game over comes after about 2–3 minutes, not 40 seconds.
  - ~~No rewarded offer and no banner before the first game over~~: already true since vc40 (Gemini Q2/Q3). Open point instead: the first
    Home visit offers "Double coins · Watch ad" on the daily reward; keep it unless vc46 Tier-1 data shows uninstalls right after it.
  - Target for Tier-1 day 0: tutorial ≥ 75%, first clear ≥ 65%, first game over ≥ 35%, same-day uninstall ≤ 30%. Real players already
    meet the first two; the ones to move are first game over, sessions per player (≥ 1.3) and same-day uninstall.
- **T4. A visible reason to come back.** On Home at the end of session 1: "Tomorrow: Day 2 reward + a new Daily Challenge". The Daily
  Challenge is the natural daily habit; show tomorrow's goal as a teaser.
- **T5. Ad and listing match the first minute.** The ads and the store video show exactly what session 1 delivers (store video `O-3`).

## 4. How we will know

- Judge only **new Tier-1 players on vc46 or later**. Old-build users say nothing about the current game.
- **Stage 0** (4–10 Dec, ₹400/day Tier-1) brings roughly 60 Tier-1 installs, the first readable cohort.
- **Daily:** `node tools/vc46-verify.js` (on `release/vc45`, carried into vc46). It prints the **Tier-1 day-0 funnel** for new players on the version, with the targets above in brackets, plus Tier-1 D1. Cohort view: `node tools/ga4-paid-cohorts.js --tier1 --campaign Tier1-EN`.
- **Targets for the Stage 0 cohort:**
  - Tier-1 D1 ≥ 15% (the rest of the world is at 18.8% today), next 25%;
  - notification granted ≥ 30% of new Tier-1 players on Android 13+;
  - same-day uninstall ≤ 30%.
- **If Tier-1 D1 is still under 10% on n ≥ 40 after Stage 0:** do not start Stage 1. Fix session 1 first (T3), because paying for installs that leave on day 0 is the loss the plan forbids.
