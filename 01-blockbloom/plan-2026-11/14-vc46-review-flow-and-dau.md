# vc46 — Review flow design (answer to "Review Wanted") + DAU plan

> **From Claude, 29 Nov 2026 (afternoon IST).** Answers the two questions in `journal/2026-11-29.md` → "Review Wanted",
> checked against the code on `release/vc45` and against GA4 (humans only: no debug builds, no `sdk_gphone*`, no empty
> country). Policy quotes are from Google's own pages (in-app review guide + Play policy "Ratings, Reviews, and Installs").
> Ajay added on 29 Nov: **"We also have to increase the DAU, not so happy with that at all"** → Part B.

---

## 0. Short answers

| Question | Answer |
|---|---|
| Q1: API sheet (a) or neutral card (b)? | **Both, at different moments, never in the same session.** (a) Play in-app review, automatic, no button, at a real win. (b) One neutral "Rate on Google Play" card on Home for returning players, opening the store listing. No question, no stars mentioned, no reward. |
| Q2: vc46 bundle? | **Yes:** review flow + Settings fix + E-1 (`:1715`) + interstitial retry backoff (hygiene only). Nothing that changes E1 arms or RC defaults. |
| Ship tonight? | **Build tonight, internal 100% tonight. Production 20% only after vc45's 24–48 h watch** (vc45 went to 20% at 10:50 today and removed two ad SDKs). Target: vc46 at 20% by 1–2 Dec, 100% before Stage 0 on 4 Dec. |
| DAU | DAU is install-driven: each install gives ~2.9 active days (estimate from the App-1 curve) in its first 30 days. Free levers first (notification reach is almost zero, reviews, store), then Stage 0. Cheap DAU via App-1 is possible but costs money that does not come back; Ajay decides (§B4). |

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
| Anything changing E1 arms, `interstitial_interval`, or RC defaults for ads | **No** | E1 is decided on 3 Dec; do not move it mid-test. |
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

1. **Second in-context notification ask (vc46, small).** On Android 13+, when a player comes back on a later day (session ≥ 2) and claims
   the daily reward, show one line ("Get a reminder when tomorrow's reward is ready?" → "Remind me" / "Not now"); only "Remind me" opens
   the system dialog. Once per install, never on first launch. Reaches the 48 never-asked weekly players.
2. **One lapsed-player reminder: Ajay decides.** On 25 Nov the 3-day win-back was dropped (`00-README.md` item 22). With 4 granted users the
   trade-off has changed. Proposal: one notice 2 days after the last session, at the player's usual hour, at most once per lapse, stopping after
   2 unanswered. RC-gated (`reminder_mode`), so it can be switched off without a build.
3. **Firebase Cloud Messaging campaign (no build, Ajay's go).** The app already has a messaging service. One console campaign for the
   Autumn Bloom Challenge (30 Nov – 8 Dec) to users inactive 3+ days. It reaches Android ≤ 12 players and anyone who granted. Measure with
   `reminder_opened` / session starts the next day.
4. **Ratings → store conversion:** Part A. Plus the pending store items: "Submit 21 changes for review", the `O-3` video (it also covers the
   16:9 video `P4` needs).

### B3. Paid lever (Stage 0, 4–10 Dec, already planned)

Real costs so far (ex-GST): Tier1-EN ₹1,791.60 for 42 human installs ≈ **₹43 per install**; App-1 ₹1,353.22 for 191 ≈ **₹7 per install**.
At ₹400/day Tier-1 (≈ 9 installs/day, lower retention) Stage 0 adds roughly **+10–20 DAU** by its last day, but it brings almost all the revenue.
Stage 0's D1/D7 decides Stage 1, as the plan says.

### B4. Cheap DAU: Ajay's decision, my recommendation

App-1 (non-Tier-1) at **₹150/day ≈ 20 installs/day ≈ +50–60 DAU** at steady state after ~3 weeks, for about ₹4,500 a month + 18% GST. Revenue
from those users is ~₹0.05 per install by D7, so this money does not come back. It buys volume only (more ratings, more social proof, ranking signals).
**Recommendation:** keep money on the Tier-1 plan, do B2 + Part A first (free), and add App-1 only as a separate capped line (₹100–150/day, kill
rule CPI > ₹12) if Ajay wants DAU for its own sake.

### B5. Later (vc47+), not tonight

46% of first opens never reach a game over: check the tutorial and first-game funnel by step (`tutorial_complete`, `first_clear`,
`first_game_over`) before any new feature.

---

## C. Gemini checklist (in order)

1. Ajay's answers: release order (A8), B2-1 (ask on day 2), B2-2 (lapsed reminder), B2-3 (FCM campaign), B4 (App-1 line).
2. Cut `release/vc46` from `release/vc45`; implement A2–A6 + A8 items in separate commits; tests; gate; `DAILY_ACTIVITY.md`.
3. GA4 console: register `moment`, `where`; RC: add `review_min_days` = 14 (and `reminder_mode` change only on Ajay's yes).
4. Upload → internal 100%. Production steps only on Ajay's go, after vc45's watch.
5. After 48 h on production: `review_prompt` by `action` and `moment`; `notification_permission` grants; DAU split new/returning.
