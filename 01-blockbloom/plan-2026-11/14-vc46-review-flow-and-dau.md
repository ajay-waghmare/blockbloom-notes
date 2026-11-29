# vc46 — Review flow design (answer to "Review Wanted") + DAU plan

> **From Claude, 29 Nov 2026 (afternoon IST).** Answers the two questions in `journal/2026-11-29.md` → "Review Wanted",
> checked against the code on `release/vc45` and against GA4 (humans only: no debug builds, no `sdk_gphone*`, no empty
> country). Policy quotes are from Google's own pages (in-app review guide + Play policy "Ratings, Reviews, and Installs").
> Ajay added on 29 Nov: **"We also have to increase the DAU, not so happy with that at all"** → Part B.
>
> **Ajay's decisions (29 Nov 12:08 IST) are in §D and override §0, the A8 release order, B4 and the old §C.**
> **Ajay 29 Nov: "make sure all of this is working, good analytics, Firebase configured well" → §E (setup audit, event dictionary, proof before and after release).**

---

## 0. Short answers

| Question | Answer |
|---|---|
| Q1: API sheet (a) or neutral card (b)? | **Both, at different moments, never in the same session.** (a) Play in-app review, automatic, no button, at a real win. (b) One neutral "Rate on Google Play" card on Home for returning players, opening the store listing. No question, no stars mentioned, no reward. |
| Q2: vc46 bundle? | **Yes:** review flow + Settings fix + E-1 (`:1715`) + interstitial retry backoff (hygiene only). Nothing that changes E1 arms or RC defaults. |
| Ship tonight? | ~~Build tonight, production after vc45's watch.~~ **Ajay: release today** → §D1 (vc46 replaces vc45's 20%, vc44 keeps 80% as the safety net, halt rule). |
| DAU | DAU is install-driven: each install gives ~2.9 active days (estimate from the App-1 curve) in its first 30 days. Free levers first (notification reach is almost zero, reviews, store), then Stage 0. **Ajay: no cheap installs — Tier-1 players who enjoy the game and earn revenue** → §D5. |

---

## D. Ajay's decisions (29 Nov 12:08 IST) — build these today

| # | Ajay | What it means |
|---|---|---|
| 1 | "We will release today only" | vc46 goes to production today → D1 replaces the A8 release order |
| 2 | Yes | Day-2 notification ask → D2 (it fixes the ask that **already exists**, it is not a new one) |
| 3 | Yes | One lapsed-player reminder → D3 (reverses plan README item 22) |
| 4 | Yes | Firebase Cloud Messaging campaign → D4 |
| 6 | "Yes to both, add them to vc46" (29 Nov, after `15-tier1-d1-retention.md`) | D2b (the card also at the end of the first session) and D3b (day-1 reminder text) are **in vc46** |
| 5 | "I don't want cheap installs just to increase the DAU. Good users who should enjoy the game, generate good revenue … we are targeting the Tier-1 market" | App-1 stays paused, no non-Tier-1 install buying; we steer by **Tier-1 DAU and Tier-1 D1/D7** → D5 |

### D1. Release today
- Cut `release/vc46` from `origin/release/vc45` (`18764d5`). `versionCode 46`, `versionName "1.20.0"` (new player-facing features).
- One commit per item, in this order. An item that is not green by the cut-off leaves the release; only item 1 is a must-have:
  1. Review flow A2–A6 + Settings `openRateStore` (A4) + delete the unused `rating_prompt_title/desc/rate_button/maybe_later/feedback_thanks` strings (7 locales).
  2. D2 notification ask **+ D2b** (the same card at the end of the first session).
  3. D3 lapsed-player reminder **+ D3b** (day-1 reminder text for streak 1).
  4. E-1 (`GameViewModel.kt:1715` → `rewardedWatchedThisRun`) + interstitial retry backoff (A8).
  5. **Analytics fixes (§F1, added 29 Nov 13:50 after Gemini's answers):** `push_ready` only when notifications can be shown,
     `first_vc` = version code, `notification_permission` `result` as text, `reminder_scheduled` once per plan + `deliverable`.
- Gate: `testReleaseUnitTest`, `lintVitalRelease` 0, `bundleRelease`, `check-16kb --strict` (expect 0 `.so`), `DAILY_ACTIVITY.md` entry,
  **and the §E3 DebugView proof (every vc46 event seen with its parameters) before the production upload.**
  Phone check from the **internal track** (the Play review sheet only appears for Play-installed builds): play 3 games and beat the best
  → sheet appears or `review_prompt launched` is logged; Settings → Rate opens Play; Home card logic via unit tests (needs later days).
- Play: upload → internal 100% → **production 20% replacing vc45; vc44 keeps 80%**. vc46 contains everything in vc45, so its watch also
  covers vc45's SDK removal, and halting vc46 leaves vc44 serving. Release notes ≤ 500 characters per locale, 13 locales
  (`tools/release-notes/vc46.json`), honest (smoother rating, reminders you can turn off).
- **Halt rule** (check at +2 h, +12 h, +24 h): vc46 crash-free users < 99.5%, a new crash signature in the top 3, ANR > 0.47%, or (after
  24 h, n ≥ 30 users) ad revenue per DAU on vc46 less than half of vc44's → halt vc46 in Play and report.
- 100% on Ajay's go after 24–48 h clean, by **Thu 3 Dec**, before Stage 0 (4 Dec). `P1` becomes "vc46 at 100%".

### D2. Notification ask — fix the existing day-2 ask (`GameViewModel.kt:2384-2397`)
Today it fires only when `streak >= 2` (back on the very next day), shows the raw system dialog with no explanation, and never runs if any
earlier ask happened (`notifPermissionAsked`). Result (7-day Android 13+ actives): 4 granted, 15 denied, 48 never asked.
- **When:** in `consumeDailyReward` (Home, after the daily reward dialog), on a later calendar day than `firstOpenDay`, `sessionCount >= 2`,
  **any streak (≥ 1)**, Android 13+, `notificationsOn`, permission not granted.
- **First an in-app card, then the system dialog:** title "Get a reminder for tomorrow's reward", body "At most one notification a day.
  Turn it off any time in Settings.", buttons "Remind me" (→ system dialog, `source = day2_card`) and "Not now". New strings × 7 locales.
- **Limits:** the card at most 2 times per install, on different calendar days (changed 29 Nov 14:15 from "3 days apart": `17-questions-for-claude.md` Q1c; the first-game-over hook's "Remind me" counts as one show). The system dialog at most 2 times per install in total, the hook
  ask included (Android itself stops showing it after 2 denials): replace the boolean `notifPermissionAsked` with a counter
  `notifSystemAsks` (migration: `true` → 1).
- **Analytics:** `notification_permission` keeps `granted` + `source` (`hook`, `day2_card`); new event `notif_card` with `action` =
  `shown` / `accept` / `dismiss`.
- **Tests:** day 1 never; day 2 with streak 1 → card; 2-card cap (hook included); next-day spacing; system-ask cap 2; boolean migration.

### D2b. **APPROVED for vc46 (Ajay, 29 Nov).** The same card at the end of the FIRST session; the only change that acts on day 1
From `15-tier1-d1-retention.md`: 83% of new Tier-1 players never reach a game over on day 0, and that is the only place the permission is
asked today. On day 0, when a new player ends the first run (game over, **or** going Home after at least one line clear) and has not been
asked, show the D2 card with tomorrow's reward (existing `hook_tomorrow_bonus`) → "Remind me" → system dialog (`source = day0_card`).
Same caps as D2. Test: day 0 Home-after-clear → card; no clear → no card; cap shared with D2.

### D3b. **APPROVED for vc46 (Ajay, 29 Nov).** Day-1 reminder text for new players
When `streak == 1`, the planned streak-guard notice uses the existing `notif_new_challenge_title` / `notif_new_challenge_text`
("A new daily challenge is ready" / "Fresh 8×8 board, fresh goal"; already in 7 locales) instead of "Your 1-day streak ends tonight".
Test: streak 1 → challenge text; streak ≥ 2 → streak text unchanged.

### D3. One lapsed-player reminder
- New `reminder_mode` value **`streak_winback`** = `planV2` (streak guard, unchanged) **plus one `WIN_BACK` notice at day + 2** at the
  player's usual hour (clamped 9–21), with the existing `notif_winback_title` / `notif_winback_text` (already in all 7 locales:
  "Your board misses you" / "Clear a few lines — it only takes a minute.").
- It is planned on `onActivityPaused` (`:586-601`) and cancelled on resume (`:568`), like today. So it fires only after 2 full days away,
  once per absence (nothing is rescheduled until the player returns). No chains, no repeats; still at most one notice per calendar day.
- Code default `DEFAULT_REMINDER_MODE` → `streak_winback`, **and set RC `reminder_mode` = `streak_winback`** (the live RC value
  `streak_only` wins over any code default). Safe for old builds: vc41–vc45 fall into `else -> planV2`, i.e. today's behaviour.
  Off switch: RC back to `streak_only`.
- Tests: `WIN_BACK` at day + 2 at the usual hour; none when notifications are off; streak guard unchanged.
- Measure `reminder_scheduled` / `reminder_shown` / `reminder_opened` by `kind` (register `kind` in GA4). Note: `reminder_shown` had
  **0** events in November; if it stays 0 after vc46 while `reminder_scheduled` grows, check that the receiver's analytics call uploads.

### D4. Firebase Cloud Messaging campaign (console only, no build)
- Firebase console → Messaging → new campaign → Notification.
- Text (English, honest): title "The Autumn Bloom Challenge starts today", body "New goals every day until 8 Dec. One quick round to
  start." First check in the app that the event really runs 30 Nov – 8 Dec (RC `autumn_bloom_challenge`).
- Target: the app; **countries US, GB, CA, AU, NZ, IE** (decision 5, and it keeps the result readable); last app engagement more than
  3 days ago. Schedule **30 Nov, 19:00 recipient time zone**, once. Lands on the "News and events" channel (manifest default).
- Reach: Android ≤ 12 players get it; Android 13+ only if they granted. Expect tens of devices, not hundreds.
- Do not target by `push_ready`: today it is "1" on every install (§F5). Judge by `notification_receive` / `notification_open`, not "sent".
- Measure: the campaign report (sent, opened), GA4 auto events `notification_receive` / `notification_open`, Tier-1 returning DAU on
  30 Nov – 1 Dec vs the week before. A tap on an SDK-rendered push does not log our `reminder_opened`; that is expected.

### D5. Tier-1 only
- App-1 stays paused. No buying of non-Tier-1 installs. Stage 0 = `BlockBloom-Tier1-EN` only (₹400/day, 4–10 Dec, as planned).
- The DAU we steer by: **Tier-1 DAU, Tier-1 D1 and D7**, and revenue per Tier-1 DAU. Last 7 days: 10 Tier-1 players (7 new) brought ₹235 =
  89% of the week's ad revenue. Add these to the daily KPI line.
- During Stage 0, check daily that at least 80% of new `Tier1-EN` installs are in Tier-1 countries
  (`growth-kpi.js --source=BlockBloom-Tier1-EN`; the campaign earlier leaked 16 of 22 installs outside Tier-1). Below 80% for 2 days →
  pause and fix the location setting.
- vc46 (ratings → star score, day-2 ask, reminder) exists to keep the Tier-1 players that Stage 0 pays for.

---

## E. Analytics and Firebase setup: proving vc46 works

### E0. Live setup audit (29 Nov, read-only Admin API)

| Item | State today | Action |
|---|---|---|
| GA4 data retention | 14 months, reset on new activity | OK |
| Firebase ↔ GA4 link, Google Ads link | both linked (Ads personalization on) | OK |
| Data streams | release + a separate `.debug` stream | OK (tools also drop debug versions) |
| Event custom dimensions | 15: action, ad_format, ad_source, adapter, error_code, event_id, mode, offer, placement, product_id, reason, result, step, trigger, via | **Register 6 more (event scope): `moment`, `where`, `kind`, `source`, `variant`, `deliverable`** (not `granted`: §F1c). Not retroactive: do it **before** vc46 reaches production. Owner: Ajay (§F2). |
| User custom dimensions | first_vc, notif_perm | **Register `push_ready`** (the app sets it; not reportable today) |
| Key events | first_open, tutorial_complete, purchase, in_app_purchase (+ 2 subscription defaults) | keep |
| Audiences | only the defaults (All Users, Purchasers) | **create the 3 in E2** |
| BigQuery export | not linked | **link it** (Firebase → Project settings → Integrations → BigQuery, daily export). Free in the BigQuery sandbox (tables expire after 60 days without billing). Raw events per user from the link day on, so a review or a reminder can be joined to that player's return days. Not retroactive. |
| Google signals | off | leave off |
| Remote Config | readable with the same read-only key and the Remote Config scope (the earlier 403 was a missing scope) | `tools/vc46-verify.js` reads it; Gemini changes it; key names in §F3 |
| Crashlytics | crashes also reach GA4 as `app_exception` | the verify tool uses that; the Crashlytics console stays the source of truth |
| App analytics wrapper | Int and Boolean values are sent as numbers, and a number never fills a text dimension (§F1c) | do not register `granted`; send `result` = granted/denied as text (E1) |

### E1. vc46 event dictionary (build exactly this; no other new names)

| Event | Parameters | Fires when |
|---|---|---|
| `review_prompt` | `action=eligible`, `moment` (new_best / level_win / daily_challenge) | a moment qualifies (A2) |
| `review_prompt` | `action=deferred`, `moment` | the player left the calm screen before the launch |
| `review_prompt` | `action=launched`, `moment` | `launchReviewFlow()` is called (the cooldown day is written here) |
| `review_prompt` | `action=request_failed`, `reason` (error code) | `requestReviewFlow()` failed |
| `review_prompt` | `action=flow_done` | the launch flow completed (Play does not say whether a review was written) |
| `review_prompt` | `action=card_shown` / `card_rate` / `card_dismiss` | the Home card (A3) |
| `review_prompt` | `action=direct_tap`, `where` = game_over / settings / home_card | the store listing opened from a tap |
| `notif_card` | `action` = shown / accept / dismiss, `source` = day0_card / day2_card | the card (D2b on day 0, D2 on a later day) |
| `notification_permission` | `granted` (0/1, kept; never a dimension), **`result` (granted / denied, text, new)**, `source` (hook / day0_card / day2_card) | the system dialog was answered |
| `reminder_scheduled` | `kind`, `hour`, `variant`, `streak`, **`deliverable` ("1"/"0", text, new)** | `kind` now includes `WIN_BACK`; logged only when the plan changed (§F1d) |
| `reminder_shown` / `reminder_opened` | `kind` / `source`, `variant` (unchanged) | |

Rules: names ≤ 40 characters, ≤ 25 parameters per event, string values ≤ 100 characters, no personal data. The old
`action=requested` disappears in vc46 (the verify tool warns if it still shows up).

### E2. Audiences (GA4 → Admin → Audiences; they fill from the day they are created)

1. **Tier-1 players:** country ID in US, GB, CA, AU, NZ, IE; membership 540 days.
2. **Notifications on:** user property `notif_perm` = granted.
3. **Engaged, 3+ games:** event `game_over`, count ≥ 3.

Used to compare these groups in GA4 reports, and later for FCM and Remote Config targeting.

### E3. Proof before production (internal-track build, real Android 13+ phone, today)

1. Install vc46 from the internal track. Turn on DebugView: `adb shell setprop debug.firebase.analytics.app com.aweagle.blockbloom`
   (works on release builds), then Firebase → Analytics → DebugView.
2. Walk through this and tick every event **with its parameters**:
   - **on a day after the install day** (§F4; move the date +1 first): play 3 games and beat the best in game 3 → `review_prompt`
     eligible → launched → flow_done (Play decides whether the sheet appears; `launched` must log either way); on the install day the
     same play must log nothing;
   - Settings → Rate → `direct_tap` where=settings, Play opens;
   - fresh install, clear one line in the first game, go Home → `notif_card` shown source=day0_card → "Not now" (D2b);
   - move the phone date +1 day, reopen, claim the reward → `notif_card` shown source=day2_card → accept → system dialog →
     `notification_permission` source=day2_card with `result`;
   - with streak 1, send the app to the background → `reminder_scheduled` kind=STREAK_GUARD; the notice text is "A new daily challenge
     is ready" (D3b);
   - send the app to the background → `reminder_scheduled` kind=WIN_BACK;
   - close the app, move the date +2 days → the reminder appears (`reminder_shown`) → tap it (`reminder_opened`). Reset the date after.
3. Write the ticked list in `DAILY_ACTIVITY.md`. **No production upload until every line is ticked.**

### E4. After release: `node tools/vc46-verify.js`

The tool is on `release/vc45`, so it is in `release/vc46` once that branch is cut. It is read-only and checks humans only.
For each feature it prints PASS, WAIT (not enough players yet), WARN or FAIL, and INFO lines for numbers to read.
It covers: reach, health (app_exception vs the base build), review moments → launch, store taps, the day-2 card, permission
results, reminders scheduled → shown → opened, the FCM campaign (Firebase's automatic `notification_receive` / `notification_open`),
and Tier-1 DAU (new and returning), ad ₹ per day and Tier-1 D1. It exits with code 1 on any FAIL.
- **+2 h and +12 h:** `node tools/vc46-verify.js --realtime`. This shows which vc46 events fired in the last 30 minutes, plus the health line.
- **Daily for 7 days:** a full run. A FAIL means fix it, or halt vc46 under the D1 halt rule. Put the summary in the journal.
- **Checked on 29 Nov against 1.17.0:** it reports FAIL for today's review flow (23 players had a game over, nobody became eligible)
  and FAIL for reminders (none scheduled). That is the old build behaving as diagnosed; on vc46 both must turn PASS.

### E5. Who does what

- **Gemini, today, before production:** E1 in code (incl. §F1), E3 proof.
- **Ajay, today, before production:** §F2 GA4 registrations, audiences and the BigQuery link (Gemini's key gets 403 on writes), or
  grant the read-only key GA4 Editor so Claude can do it through the API.
- **Claude:** wrote `tools/vc46-verify.js` (and `tools/ga4-paid-cohorts.js` for Tier-1 campaign cohorts); reviews the first runs when asked.

### F. After Gemini's answers to Q1–Q13 (Claude, 29 Nov 13:50 IST): changes to vc46

Gemini's answers and Claude's verdict per question: `16-questions-for-gemini.md` §C. The code claims were re-checked on
`release/vc45` and two data points in GA4; they hold. D1–D5, D2b, D3b, "release today" and the halt rule are unchanged.

**F1. vc46 build item 5: analytics fixes** (small, no UI; after item 4; leaves the release if not green).
- a. `push_ready` = "1" only when notifications can be shown (`NotificationManagerCompat.areNotificationsEnabled()`), else "0". Set it
  at every launch and after the permission answer; `onNewToken` (`BloomMessagingService.kt:77`) stops setting "1" by itself. Today every
  install reports "1" (Gemini Q2), so the property says nothing.
- b. `first_vc` = `BuildConfig.VERSION_CODE` on a fresh install (`GameViewModel.kt:504` hardcodes `42`). Installs on vc43–vc45 already
  carry 42; cohorts use the first-open app version instead.
- c. `notification_permission`: add `result` = "granted" / "denied" **as text** (today: `granted` as a number, plus `source`).
  **Rule for every parameter meant to become a GA4 dimension: send it as text.** The analytics wrapper sends Int and Boolean as numbers
  (`Analytics.kt:143/147`), and a number never fills a text dimension: `tutorial_step` `step` reads "(not set)" on 1.17.0 (number) and
  fills on 1.19.0 (text), on the same days after registration (GA4 check, 29 Nov).
- d. `reminder_scheduled`: log only when the plan changed (kind + trigger time differ from the last one logged, kept in prefs), with
  `deliverable` = "1" / "0" as text (can notifications be shown when it is scheduled). Today it logs on every pause, 2–3 times per
  background (Gemini Q9), also for players who cannot receive it.
- Tests: `push_ready` follows the enabled flag; `first_vc` = version code; no second `reminder_scheduled` for an unchanged plan.

**F2. GA4 registration: Ajay, today, before vc46 reaches production.** Writes return 403 for Gemini's key and ours, and
registrations are not retroactive. GA4 → Admin → Custom definitions:
- event dimensions: `moment`, `where`, `kind`, `source`, `variant`, `deliverable`. **Not `granted`** (a number; `result` is
  already registered and carries the answer);
- user dimension: `push_ready`;
- event metrics (standard unit): `score`, `lines` (first-game length; Gemini could not read them for Q5);
- audiences: the 3 in §E2;
- Firebase → Project settings → Integrations → BigQuery → link, daily export (not streaming).
- **Faster option:** grant the read-only service account the GA4 **Editor** role (Admin → Property access management). Claude then
  creates the dimensions, metrics and audiences through the Admin API and lists them as proof. BigQuery stays a console click.

**F3. Remote Config key names** (console, version 10). The spec's short names map to:
- `ads_interstitial_enabled` (default false; the E1 A/B test `abt_1`: arm 0 false, arm 1 true, 100% exposure). The E-1 fix at `:1715`
  only matters in arm 1;
- `ads_interstitial_interval` (4), `ads_interstitial_min_gap_s` (150), `ads_rewarded_ready_only` (true);
- `reminder_mode` = `streak_only`, `reminder_variant` = `A`, `review_prompt_enabled` = true;
- no `review_min_days` yet (the in-app default 14 applies; the RC key is optional);
- Autumn Bloom lives in `live_events` (condition 30 Nov – 8 Dec).
- Set `reminder_mode` = `streak_winback` once vc46 is live (old builds read an unknown value as `streak_only`, so earlier is safe too).
  `node tools/vc46-verify.js` now reads these values itself (WARN until `streak_winback`).

**F4. Review flow: never on the install day.** Add `today > firstOpenDay` to every review moment and to the Home card (§A rules).
On the old builds 39% of new players got a `review_prompt` on day 0 (Tier-1 7 of 18, others 102 of 265), and 3 of Gemini's Tier-1
same-day uninstalls (Q6) came right after one. That is correlation, not proof, but the guard costs nothing, and vc46 removes the
`sessionCount >= 3` block that used to keep the prompt out of session 1. Test: install day + game 3 new best → nothing; next day →
eligible. The E3 proof step moves to day +1.

**F5. FCM campaign and Stage 0.**
- D4: do not target by `push_ready` (today "1" everywhere). Keep Tier-1 + last engagement > 3 days. Firebase "sent" counts every
  token; Android 13+ shows the message only with the permission. Judge by `notification_receive` / `notification_open`.
- **Stage 0 gate (4 Dec): the new Tier1-EN screenshots must be live first.** Update (`29 Nov 14:00 IST`): Ajay clicked "Submit 21 changes for review"
  in Publishing overview, so the `Tier1-EN` Aurora screenshots now sit in Play review alongside `en-US` — click **"Publish"** once Play approves them
  (Managed publishing is on). Paying for Tier-1 installs while the listing shows a "test ad" banner is the mismatch that loses them on day 0.
- During Stage 0, compare Play installs with GA4 first opens per country every day. Canada had 22 Play acquisitions in 28 days but 1
  GA4 player, including 15 installs and 15 uninstalls on 21 Nov (Gemini Q11). Installs that never open the app are not players; if it
  repeats, check the Google Ads placement report before paying for Canada again.

---

## A. Review flow

### A1. What the code and the data say (verified)

| # | Gemini's root cause (13-…§4) | Verdict | Note |
|---|---|---|---|
| 1 | 30-day lock written before the 1.5 s delay (`GameViewModel.kt:1549` vs `:1558-1560`) | **Real**, but **not why the count is 1** | `requested` is logged at `:1550`, before the delay. GA4 15–29 Nov shows `requested` = **1** event on all of 1.16–1.19. So the gate almost never opened; the race only matters once the gate is fixed. Fix it anyway. |
| 2 | Rewarded/interstitial in the run disqualifies (`ReviewRules.kt:54`) | **Real** | Revive is offered *at* game over, so "beat best → revive → die" is always blocked. |
| 3 | Adventure / Daily need `sessionCount >= 3` (`ReviewRules.kt:24,60-64`) | **Real** | Most new players never have a 3rd session. |
| 4 | Daily Challenge win mid-run never evaluated (`:2700`, only a toast) | **Real** | `bumpChallenge` completes mid-run; review is checked only in `triggerGameOver`/`evaluateLevel`. |
| 5 | `fallbackToStore = false` (`:1561`) | **Keep it false** (correction) | Opening the Play Store automatically, without a tap, is a forced redirect. Policy: "Don't use deceptive pop-ups or force users to rate your app." Store links only on a tap. |
| 6 | Settings "Rate" bypasses `openRateStore` (`SettingsScreen.kt:184-196`) | **Real** | No `markRated`, no `direct_tap` event. |
| 7 | (new) Unused strings `rating_prompt_title` / `rating_prompt_desc` (7 locales) say "Enjoying Block Bloom?" and "5★ / leave 5 stars" | **Delete them** | Google: the app "shouldn't ask the user any questions before or while presenting the rating button or card, including … opinion (Do you like the app?) or predictive questions (Would you rate this app 5 stars)". They are unused today (only `rate_short`, `rate_block_bloom`, `rating_prompt_thank_you` are referenced); remove so nobody reuses them for the card. |

Gemini's proposed card text "Enjoying Block Bloom? Help a solo dev…" opens with a question, so it breaks the same rule. Use the neutral text in A3.

### A2. Surface 1 — Play in-app review (automatic, no button)

**Moments** (any one; all count only when `gamesPlayed >= 3` and it is not the first game over):
- **Classic new best:** game over with `score > bestAtGameStart && bestAtGameStart > 0`. Watching a rewarded ad or revive in the run **no longer blocks** it.
- **Adventure win:** first clear of a level with id `>= 2`.
- **Daily Challenge completed** (the mid-run win at `:2692-2711`).

**Pending moment, launched at a calm screen** (fixes #1 and #4):
1. A moment sets an in-memory `pendingReviewMoment` (one per session, keep the first).
2. Launch when the player is on a calm screen: the Game Over screen **with no revive offer pending** (`canRevive == false` or no rewarded available), the level result screen, or **Home / the level map** (arrival after `goHome`, `exitLevel`, cold start).
3. Wait ~800 ms after that screen settles; if the player has left it, **keep the pending moment** and try again at the next calm screen. Never launch during play.
4. `requestReviewFlow()` → on success call `launchReviewFlow()` and **only then** write `lastReviewLaunchDay`. On failure, write nothing and drop the pending moment for this session (no retries in the same session).

**Rules (pure, in `ReviewRules`)**:
- `review_prompt_enabled` (RC) true; `!hasRated`.
- `today - lastReviewLaunchDay >= reviewMinDays`, with **new RC key `review_min_days`, default 14** (was a hard 30). Play has its own hidden quota, and the API does not say whether the sheet appeared, so 14 days gives a real second chance. RC can raise it.
- `gamesPlayed >= 3`, not first game over.
- **Not on the install day: `today > firstOpenDay`** (moments and the Home card; §F4, added 29 Nov 13:50).
- Remove: the `rewardedWatchedThisRun || interstitialShownThisRun` block, the `sessionCount >= 3` block.
- Keep `fallbackToStore = false`. Never trigger the API from a button (Google: "you should not have a call-to-action option (such as a button) to trigger the API … redirect the user to the Play Store instead").
- Migration: keep reading the old `lastPromptDay`; on first run of vc46, if `lastPromptDay` exists and no `lastReviewLaunchDay`, treat it as the launch day (no reset; we do not re-prompt everyone at once).

### A3. Surface 2 — neutral "Rate on Google Play" card (tap → store listing)

- **Where:** a small card on Home (not a modal, not on top of gameplay).
- **Who / when:** `sessionCount >= 3` (a returning player), `!hasRated`, not in a session where the API was launched, at least 3 days after the last API launch if there was one. **At most 2 shows per install, at least 7 days apart.**
- **Text (no question, no star count, no reward):**
  - Title: "Rate Block Bloom on Google Play"
  - Body: "Reviews help a solo developer make the game better."
  - Buttons: "Rate on Google Play" (→ `openRateStore(activity, "home_card")`) and "Not now".
- 7 locales (values, de, es, ja, ko, pt-rBR, tr); same tone, no "5★" in any language.
- Never combine with coins, gems, chest, streak or any reward on the same card or right after it.

### A4. Manual paths (always available)

- Game Over "Rate" button (`Dialogs.kt:788`) — unchanged, already calls `openRateStore(…, "game_over")`.
- **Settings row** → `vm.openRateStore(context as? Activity, "settings")` instead of the raw intent.
- `openPlayStore` returns `Boolean`; `openRateStore` calls `markRated()` and the "thank you" toast **only if the store opened**, otherwise shows `could_not_open_play`.

### A5. Analytics (so the next audit is one query)

`review_prompt` with `action`:
`eligible` (+`moment`), `deferred`, `launched` (+`moment`), `request_failed`, `flow_done`,
`card_shown`, `card_rate`, `card_dismiss`, `direct_tap` (+`where` = `game_over` | `settings` | `home_card`).
**Console task (Gemini):** register `moment` and `where` as GA4 custom dimensions (today only `action` is registered, which is why
the 29 Nov audit could not split moments).

### A6. Tests (JUnit 4, `FakeSharedPreferences`)

- `ReviewRulesTest`: each moment true; `gamesPlayed` 2 vs 3; first game over false; `hasRated` false; cooldown 13 vs 14 days
  (and RC override 30); rewarded watched in run → **still true**; RC disabled → false.
- Prompter: `lastReviewLaunchDay` written **only** when launch is called; request failure writes nothing; migration from `lastPromptDay`.
- Card rules: session 2 vs 3; 2-show cap; 7-day spacing; not after an API launch in the same session.
- Settings path: `openRateStore` logs `direct_tap/settings`.
- Gate as usual: `testReleaseUnitTest`, `lintVitalRelease` 0, `bundleRelease`, `check-16kb --strict` (0 `.so` expected).

### A7. Expected effect (honest)

We cannot size it exactly: `moment` was never a registered dimension. What we know: 165 humans reached a game over in
14 days; most players who play 3+ games beat their first best quickly, so the API gate will open for many of them.
The API sheet yields mostly star-only ratings; **written reviews come mainly from the store link** (card, Game Over, Settings).
The listing still shows no star score; every extra rating moves it toward showing one, which helps install conversion (Part B).

---

## A8. Q2 — vc46 bundle

| Item | Ship in vc46? | Why / note |
|---|---|---|
| Review flow A2–A6 | **Yes (P0)** | |
| Settings `openRateStore` | **Yes** | 3-line change, in A4. |
| E-1: `GameViewModel.kt:1715` → `rewardedWatchedThisRun` | **Yes** | Correctness. Effect is small: Adventure `goHome` becomes interstitial-eligible (6 Adventure players in 14 days), and Classic `out_of_coins` rewarded now correctly blocks the exit interstitial. Add a test. |
| Interstitial retry backoff (`AdMobAdHost.kt:281-328`, `:447`) | **Yes, as hygiene** | Correction: it will **not** raise fill or revenue. Syria/Türkiye have no demand; backoff only stops repeat requests there (cleaner match rate). Simple rule: after a failed load, no new interstitial load for 60 s, doubling to a 10 min cap; reset on success. |
| Anything changing E1 arms, `ads_interstitial_interval`, or RC defaults for ads | **No** | E1 is decided on 3 Dec; do not move it mid-test. |
| Notification ask on day 2 (B2) | **Yes, if Ajay says yes to B2** | Small, separate commit. |

**Release order** (one push-back, then Ajay decides): vc45 has been at 20% for a few hours and removed two SDKs. Stacking vc46 on
production tonight skips its watch window. Recommended order: tonight cut `release/vc46` from `release/vc45`, gate, upload, and put it on
internal 100%. When vc45's 24–48 h are clean (Crashlytics ≥ 99.5%, no new signature), promote vc45 to 100%. Then put vc46 on 20%, and on
100% before 4 Dec. Update `P1` to "vc45 100% and vc46 ≥ 20% clean".

---

## B. DAU — why it is low and what moves it

### B1. The numbers (GA4, humans)

| Period | DAU (new + returning) | What happened |
|---|---|---|
| 1–16 Nov | 11–27 a day (new 0–10) | organic only |
| 17–22 Nov | 33 → **114** (18 Nov: 78 new) | paid burst (App-1 + Tier1-EN) |
| 23–29 Nov | 35–43, then 23–33 a day, falling (29 Nov: 10 by morning) | burst paused, residue decaying |

- Returning users last 7 days by first source: `google/cpc` 41, direct 24, Play organic 16, other 12.
- Last 14 days: 348 users had a session; 307 were new (first open); only 165 reached a game over (54% of new).
- Retention (paid App-1 cohorts): D1 19.7%, D7 8.0%. That curve means **one install ≈ 2.9 active days in its first 30 days**:
  DAU at steady state ≈ 2.9 × installs per day. Organic ≈ 5 installs a day → ~15 DAU, which is exactly the 1–16 Nov level.
- **Notification reach is almost zero** (7-day actives): Android 13+ = 67 users → **granted 4**, denied 15, **never asked 48**;
  Android ≤ 12 = 37 users (no permission needed). Reminders were scheduled for **7 users in all of November**; `reminder_opened` = 5 users.
  Cause: the permission is asked only from the first-game-over "Remind me" button, and `reminder_mode = streak_only` schedules one
  notice only when the streak is ≥ 1, claimed today, and no freeze is available. A player who skips a day gets nothing.

### B2. Free levers (no ad money)

1. **Second in-context notification ask (vc46, small)** — correction: a day-2 ask already exists but is too narrow; see **D2**. On Android 13+, when a player comes back on a later day (session ≥ 2) and claims
   the daily reward, show one line ("Get a reminder when tomorrow's reward is ready?" → "Remind me" / "Not now"); only "Remind me" opens
   the system dialog. Once per install, never on first launch. Reaches the 48 never-asked weekly players.
2. **One lapsed-player reminder: Ajay decides.** On 25 Nov the 3-day win-back was dropped (`00-README.md` item 22). With 4 granted users the
   trade-off has changed. Proposal: one notice 2 days after the last session, at the player's usual hour, at most once per lapse, stopping after
   2 unanswered. RC-gated (`reminder_mode`), so it can be switched off without a build.
3. **Firebase Cloud Messaging campaign (no build, Ajay's go).** The app already has a messaging service. One console campaign for the
   Autumn Bloom Challenge (30 Nov – 8 Dec) to users inactive 3+ days. It reaches Android ≤ 12 players and anyone who granted. Measure with
   `reminder_opened` / session starts the next day.
4. **Ratings → store conversion:** Part A. Plus the store items: `Tier1-EN` Aurora Showcase (`Submit 21 changes` done `29 Nov 14:00 IST`, awaiting Play approval -> click Publish) and the `O-3` video (it also covers the
   16:9 video `P4` needs).

### B3. Paid lever (Stage 0, 4–10 Dec, already planned)

Real costs so far (ex-GST): Tier1-EN ₹1,791.60 for 42 human installs ≈ **₹43 per install**; App-1 ₹1,353.22 for 191 ≈ **₹7 per install**.
At ₹400/day Tier-1 (≈ 9 installs/day, lower retention) Stage 0 adds roughly **+10–20 DAU** by its last day, but it brings almost all the revenue.
Stage 0's D1/D7 decides Stage 1, as the plan says.

### B4. Cheap DAU — **DECIDED 29 Nov: NO** (Ajay: "Good users who should enjoy the game, generate good revenue … Tier-1"). Kept for the record.

App-1 (non-Tier-1) at **₹150/day ≈ 20 installs/day ≈ +50–60 DAU** at steady state after ~3 weeks, for about ₹4,500 a month + 18% GST. Revenue
from those users is ~₹0.05 per install by D7, so this money does not come back. It buys volume only (more ratings, more social proof, ranking signals).
**Recommendation:** keep money on the Tier-1 plan, do B2 + Part A first (free), and add App-1 only as a separate capped line (₹100–150/day, kill
rule CPI > ₹12) if Ajay wants DAU for its own sake.

### B5. Later (vc47+), not tonight

46% of first opens never reach a game over: check the tutorial and first-game funnel by step (`tutorial_complete`, `first_clear`,
`first_game_over`) before any new feature.

---

## C. Gemini checklist (today, 29 Nov, in order)

1. Cut `release/vc46` from `origin/release/vc45`; build D1 items 1–4, **including D2b and D3b** (one commit each, tests with each); gate;
   `DAILY_ACTIVITY.md`.
2. Remote Config: add `review_min_days` = 14; set `reminder_mode` = `streak_winback` (safe for old builds).
3. **Ajay**, Firebase / GA4 setup **before production** (§F2): event dimensions `moment`, `where`, `kind`, `source`, `variant`,
   `deliverable`; user dimension `push_ready`; metrics `score`, `lines`; the 3 audiences; BigQuery daily export.
4. §E3 DebugView proof on the internal-track build (every vc46 event with its parameters), written in `DAILY_ACTIVITY.md`.
5. Play: upload → internal 100% → production 20% replacing vc45 (vc44 stays 80%). Ajay's go for today is given ("release today");
   still show him the track state before and after.
6. FCM campaign (D4), scheduled for 30 Nov 19:00 recipient time, Tier-1 countries, lapsed 3+ days.
7. Watch vc46 with the D1 halt rule and `node tools/vc46-verify.js` (§E4: `--realtime` at +2 h / +12 h, full run daily). After 48 h: `review_prompt` by `action` / `moment`; `notification_permission` by `source`;
   `reminder_*` by `kind`; Tier-1 DAU, D1, revenue per Tier-1 DAU. Then Ajay's go for 100% by Thu 3 Dec.
