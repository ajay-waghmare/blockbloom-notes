# Block Bloom 1.22.0 (vc53) and 1.23.0 (vc54): the first session and the reason to come back (Claude, 26 Dec 2026)

> **Ajay (26 Dec):** "Can you start working from here ASAP." This follows the revenue audit of the same day
> ([`journal/2026-12-26.md`](../../journal/2026-12-26.md)): the app earns almost nothing because the players who pay
> (US, UK, CA, AU, NZ, IE) do not stay. Ads, AdMob and the builds are fine.
> **Roles as always:** Gemini writes all code, tests and evidence and runs the consoles; every Play step waits for
> Ajay's one-line go; Claude wrote this from two read-only investigations and a review of this document against the
> code and the numbers (11 investigators and reviewers, 5 verifiers).
> **Numbering** continues from `18-bb-resolutions-and-gemini-work-orders.md` (W1–W15).
> Questions back to Claude go in `17-questions-for-claude.md`.

> **APPROVED by Ajay, 26 Dec 2026, 14:42 IST: "Go for both builds and add the New Year event."** Gemini can start
> 1.22.0 now and 1.23.0 after it. W22 is approved too (Claude adds it in Remote Config the same day; see the journal).
> Still open, Ajay's call: the January top-country measurement in section 3. Until he says yes, Google Ads stays paused.
> Each Play step (upload, staging %, publish) still waits for his one-line go.

> **Base for both builds:** cut the branch from `origin/release/vc52` (commit `ebce4e7`, 1.21.0, 18 languages), **not**
> from local `main`, which is still 1.20.5 / vc51 with 7 languages. Merge vc52 into `main` first (it is at 100% since
> 26 Dec 13:24 IST). File and line references below were read on the 1.20.5 tree; the quoted names are the anchor, line
> numbers drift.

---

## 1. What the data says (GA4, bot-filtered; samples are small, n is beside every number)

New players on 1.20.4–1.21.0, first sessions from 7 Dec: **n = 40** (17 from the six top countries). Day 0 is the first
24 hours from `first_open`; a player is first-session date + country + device model.

| Day-0 step | All (n = 40) | Top countries (n = 17) |
|---|---|---|
| Opened the app | 40 | 17 |
| Finished the 3-step tutorial | 30 | 13 |
| Reached a first game over | 21 | 10 |
| Started a second game | 14 | 9 |
| Played 5 minutes or more | 15 | 9 |
| Played 10 minutes or more | 6 | 4 |
| Came back on day 1 | 5 of 36 | 2–3 of 16 |
| Still playing on day 7 | 2 of 24 | 0 of 13 |

- **Three losses of similar size:** 10 of 40 never finish the tutorial (some never got a board), 9–10 finish it and log
  no game over (some of these played 9–12 minutes or left the game saved, so not all quit), and 7 reach the first game
  over and never start a second game. The coach steps themselves lose few.
- **We cannot see why they stop.** Nothing is logged when a player leaves mid-game: no game length, no pieces placed, no
  quit screen. A first game has no natural end for a careful player, and a resumed game logs no start.
- **For the top countries the bigger loss is the next day:** 2–3 of 16 return. Normal for Android puzzle games in the US
  and UK is about 29–31% on day 1 and 11–12% on day 7 (AppsFlyer, Q3 2026, paid cohorts).
- **First sessions look better than in November** (builds 1.12–1.16): top-country players with 10+ minutes on day 0 went
  from 0 of 18 to 4 of 17, and same-day uninstalls from 9 of 18 to 4 of 17. The samples are tiny and the install sources
  differ, so no release gets the credit. Day-1 return shows no measurable change (0 of 18, then 2 of 16).
- **No fault is visible for the fans who stopped.** No crash for any of them, and no failed ad for the four December
  newcomers (the long-time US player had 11 failed loads). One of the four finished the whole live event in his first
  hour; he still came back twice and bought Remove Ads, so this is not shown to be why anyone left. Four of five
  engaged top-country players could not receive reminders (no notification permission). One returning player met a
  streak claim, a notification card, the permission dialog and a review card inside one minute and uninstalled nine
  minutes later (n = 1).

What the code shows:

- **Daily quests exist but have no screen.** Three quests a day are generated and progressed (`engagement/Quests.kt`,
  `bumpQuests`), a "Quest ready" toast even appears, but nothing shows them and `claimQuest` has no caller.
- **The first game over is crowded:** score, coins pill, a hook card with two buttons, Play again, a share button, and
  Share / Rate / Home, in a column that cannot scroll (`ui/screens/Dialogs.kt`). The consent request starts at that moment.
- **The first Home visit opens behind a "Day 1" bonus dialog**, and a notification card can follow it.
- **The Lucky Chest can say "video not ready"** before the first game over, with no way to claim.
- **Large screens:** the board is sized from width only, and Android 16 ignores the portrait lock on tablets and
  unfolded foldables unless the app is declared a game. The manifest does not declare it.

---

## 2. Two builds, seven work orders

| # | Item | Type | Size | Build |
|---|---|---|---|---|
| **W16** | Measure the first session: game start number, leave, length, resume, Home and dialog views | Code + GA4 console | M | **1.22.0** |
| **W17** | Day-0 game over: one clear action, scrollable | Code | M | **1.22.0** |
| **W20** | Large screens: declare the game category, cap the board | Code | S | **1.22.0** |
| **W21** | Ad fixes from the audit, and the event toast text | Code | S | **1.22.0** |
| **W18** | Daily quests get a screen (Home card + in-game pill) | Code | M | **1.23.0** |
| **W19** | Calm first Home visit and return session; consent moved and gated; first chest free | Code | L | **1.23.0** |
| **W22** | The next live event, ready before Holiday Bloom ends on 3 Jan | Remote Config | S | console |
| W23 | More Adventure levels (24 today) | Code (data) | M | **Deferred** until W16 shows how many players reach level 10+ |

- **Why two builds:** 1.22.0 is small and gets the measurements live a week earlier; its data sets the day-0 quest
  targets in 1.23.0. Each build stays easy to test and to roll back.
- **Why W22:** four of the five heavy regulars who stay claim event rewards; there should be no gap after 3 Jan.
- **Not in these builds:** changing piece difficulty or the warm-up (wait for W16's game-length data), a free first
  revive, interstitials (they stay OFF), new push campaigns (0–1% opens).

---

## W16. Measure the first session (1.22.0)

All through the wrapper in `analytics/Analytics.kt`. Names must be 40 characters or fewer and must not start with
`firebase_`, `google_` or `ga_`. Declare each new event as an `Analytics` constant and call it (`AnalyticsTest` fails
the build for a constant with no call site).

| Event | When | Parameters |
|---|---|---|
| `game_start` (existing) | As today, on every path (endless, level, daily) | add `game_no`, `first_run`, `first_day` |
| `game_leave` (new) | From `onActivityPaused()` while a run is in progress and not over (**not** while a full-screen ad or the purchase sheet covers the app); from `goHome()` and `exitLevel()` mid-run; from `restartCurrentGame()` | `game_no`, `mode` (same values as `game_over`: `endless`, `daily`, `level`), `pieces`, `secs`, `pieces_band`, `secs_band`, `score`, `lines`, `first_run`, `reason` (`background`, `home`, `restart`) |
| `game_over` (existing) | As today | add `game_no`, `pieces`, `secs`, `pieces_band`, `secs_band`, `first_run` |
| `level_complete` (existing) | As today (level runs do not log `game_over`) | add `game_no`, `pieces`, `secs`, `first_run` |
| `game_resume` (new) | In `resumeGame()` only, never in `restoreSavedGame()` (that also runs at app start) | `game_no`, `mode`, `pieces`, `secs` |
| `home_view` (new) | Home is shown, once per session | `visit_no` (a new lifetime pref), `first_day` |
| `dialog_shown` / `dialog_closed` (new) | Daily bonus dialog, notification card, Home review card, lucky chest dialog, Remove Ads modal. For the consent form: `dialog_closed` from the SDK's dismiss callback, and `dialog_shown` only when consent status is REQUIRED just before the call | `dialog`, and on close `action` |
| `rewarded_offer_tap` (new) | The player taps any rewarded-ad button | `placement` |
| `tutorial_complete` (fix) | As today | send `step` as text on every path: `placePiece` (`"step" to 3`), `completeOnboarding` and `leaveTutorialEarly` send a number today, so GA4 shows "(not set)" on 53 of 54 events |

**New run state (does not exist today):** `runGameNo`, `runPieces`, `runSecs`.
- `runGameNo` = `prefs.gamesPlayed` right after the increment in `beginRun` / `startLevel`. `first_run` = 1 when it is 1.
- `runSecs` counts only while the activity is resumed, the screen is the game and the run is not over.
- Append all three to the **end** of `SavedGame` with default 0 and decode them with `getOrNull` (keep header `v2`, as
  was done for `inChallenge` and `runLines`), so `SavedGameCodecTest` still passes and old saves load.
- **Trap:** in `onActivityPaused` call `saveActiveGame()` only when the screen is the game and the run is not over. From
  any other screen that method erases the player's saved run.
- A revived run may log `game_over` twice with the same `game_no`. That is fine.

**Text or number:** every parameter used as a GA4 dimension is sent as **text** (`game_no`, `first_run`, `first_day`,
`visit_no`, `level`, `success`, `skipped`, `step`, the two bands; use `Analytics.flagString` for the 1/0 ones). Only
`pieces`, `secs`, `ms`, `score` and `lines` are sent as numbers.
Bands: `pieces_band` = 0-5, 6-15, 16-30, 31-60, 61+; `secs_band` = 0-30, 31-60, 61-120, 121-300, 301+.

**GA4 console (not retroactive):**
- Today: register the metric `ms` (the live app already sends it).
- On the day 1.22.0 goes to internal: register event-scoped dimensions `game_no`, `first_run`, `first_day`, `visit_no`,
  `dialog`, `level`, `success`, `skipped`, `pieces_band`, `secs_band`, and metrics `pieces`, `secs`. With 1.23.0 add
  `type` and `target` (quests). Already registered: `mode`, `reason`, `action`, `placement`, `step`. Today 21 of 50
  event dimensions and 2 of 50 metrics are used.

**Done when:** DebugView shows each event with its parameters on a fresh install; the `game_leave` parameters are built
in a pure function with a unit test; a leave during a rewarded ad logs nothing; the pull request lists event → parameters.

---

## W17. Day-0 game over: one clear action (1.22.0)

`first_day` = `prefs.firstOpenDay == today`, exposed in `GameState`. Later days keep today's card.

- **First game over ever:** the score; the coins-earned pill; the hook card reduced to the tomorrow-bonus line and its
  "Remind me" button (drop "Your first best" and the Daily Challenge "Try it" row); **primary "Play again"** (full width,
  56 dp); "Home" as a text button. No double-coins card.
- **Later game overs on day 0:** the score; when a revive is available keep the SECOND CHANCE block as today, but show
  "Play again" as the full-width 56 dp button instead of the small "Give up & restart"; otherwise the primary
  "Play again"; then "Home". The double-coins card stays.
- **Never on a day-0 game over:** the gold share button, Share, Rate, the friend-gift share link
  (`share_friend_gift_cta`), the remove-ads row, the lucky-chest nudge.
- Make the card scroll (`verticalScroll`) and cap it to the window height, so nothing is clipped at 360 × 640 dp or
  with a large font.

**Done when:** screenshots at 360 × 640 dp with font scale 1.3 show every button; `first_session_hook action=play_again`
still logs; game 2 starts in one tap.

---

## W20. Large screens (1.22.0)

- Add `android:appCategory="game"` to `<application>` in the manifest (Android 16 keeps the portrait lock for games).
- In `GameScreen`, size the board from the smaller of the available width and the height left after the top bar,
  chips, tray and dock, so the tray is always on screen (the board is `fillMaxWidth().aspectRatio(1f)` today).
- **Done when:** screenshots show the whole board and tray at 360 × 640 dp, a normal phone, a tablet in portrait and
  landscape, and an unfolded foldable.

---

## W21. Ad fixes from the 26 Dec audit, and the event toast (1.22.0)

- **Banner pause:** in `BannerRules` change the cooldowns from 30 min / 2 h / 6 h to 2 min / 5 min / 15 min, still after
  3 failures in a row (this replaces the "about 1 / 5 / 15" in the 26 Dec journal). To bring the banner back without an
  app resume: in the cooldown listener start a coroutine that waits until the cooldown ends, then sets
  `prefs.bannerCooldownUntilMs = 0`, calls `PersistentBannerManager.clearCooldownIfExpired()` and sets
  `bannerSuppressed = false` (cancel any earlier job). Fix the comment that says 120 s: AdMob's banner refresh is
  "Google optimized" since 26 Dec. Testing needs `ads_banner_enabled` = true.
- **Daily double:** log `rewarded_offer` `offered` or `no_fill` when the button state settles (SDK ready, or 2 seconds),
  not at first composition. In 20–26 Dec, 69 of the 79 `daily_double` `no_fill` rows were this timing artefact.
- **Interstitial preload (interstitials stay OFF):** change only the argument at the `triggerGameOver` call site
  (`canRevivePending = false` when the run is Endless), so a later Remote Config switch-on can show one. Leave
  `AdPreloadRules` and its test unchanged.
- **Event toast:** every event milestone shows "Winter Bloom reward unlocked" today, including Holiday Bloom's. Rename
  `winter_milestone_toast` to `event_milestone_toast` = "%1$s reward unlocked: %2$s!" (event title, reward) in all 18
  languages.
- **Done when:** unit tests pass; DebugView shows a banner request about 2 minutes after three failures with the app
  left open; a Holiday Bloom milestone toast names Holiday Bloom.

---

## W18. Daily quests get a screen (1.23.0)

The logic exists and works: `Quests.forDay`, `QuestProgress`, `bumpQuests` (all five quest types progress),
`claimQuest(index)` (index-checked, cannot pay twice) and the strings behind `Quest.describe` in all 18 languages.

- **Home card "Today's quests"** directly under the Play bar: collapsed to one row (the nearest quest, its progress,
  Claim or "n to claim") that expands to the three rows (text, progress bar from `fraction`, reward, Claim when
  `claimable`) and one line "New quests tomorrow". Home has no spare room: add the collapsed height to
  `HomeLayout.heroScale` (a new parameter with a default) and extend `HomeLayoutTest`. Check 360 × 640 and 360 × 780 dp.
- **In-game pill** above the board: the nearest unfinished quest and its progress ("Clear 10 lines · 4/10"). When it
  completes, the existing `quest_ready` toast shows and the pill reads "Claim on Home".
- **Day 0 is easy on purpose.** "First day" = `prefs.firstOpenDay == today`, **or** `prefs.firstOpenDay == 0L &&
  prefs.gamesPlayed == 0` (the init block calls `ensureQuests()` before it writes `firstOpenDay`, so the second test is
  required). The day-0 set is fixed, in this order: clear 10 lines (120 coins), place 25 pieces (90 coins), score 300
  (150 coins). Put the choice in a pure function, `Quests.forDay(epochDay, firstDay)`, and unit-test it. Adjust the
  three targets if 1.22.0's game-length data says a typical first game is shorter.
- **Undo:** `doUndo` does not roll quest progress back, so place/undo can farm "place 25 pieces". Restore `questProg`
  in the undo snapshot.
- **Tomorrow line** on the day-0 game over (W17): "2 quests left today · 3 new quests tomorrow" when that is true.
- Events: `quest_view` (the Home card, once per session), `quest_done` (`type`), `quest_claim` (`type`, `target`).
- New strings in all 18 languages; `AllStringsTranslatedTest` must pass.

**Done when:** on a fresh install a quest can be finished and claimed in the first session and coins rise by the reward;
the pill never covers the board or the score; undo cannot raise quest progress.

---

## W19. Calm first Home visit and return session (1.23.0)

- **Day-1 bonus without a dialog:** a brand-new player's first Home visit shows the day-1 reward (already granted by
  `claimDailyForRollover`) as a toast or an inline pill. `DailyRewardDialog` starts on day 2.
- **One prompt per session while `prefs.sessionCount <= 3`**, counting: the daily bonus dialog, the notification card,
  the Home review card, the in-app review launch and the Remove Ads modal (suppress the modal entirely in those
  sessions). Never two in one session; no review card in the first minute after launch.
- **Notification ask at a good moment:** the ask after the first quest claim or a Daily Challenge win replaces
  `day0_card` as a new `CardSource`, with tomorrow's concrete reward in the text. `day2_card` stays. The hook's
  "Remind me" and both cards share the existing cap of two shows, one per day. Update `NotifCardRulesTest`.
- **First Lucky Chest is free:** first chest = `prefs.lastLuckyChestTimeMillis == 0L`. In that case the dialog shows a
  "Claim" button that calls `grantLuckyChestReward()` directly (no ad), and both badges (Home card, bottom nav) show
  regardless of `rewardedButtons`. New button string in all 18 languages.
- **Consent (EEA, UK, Switzerland):**
  - Call `requestConsentInfoUpdate` at start, with no UI.
  - `initializeOnce()` runs only when `canRequestAds()` is true: check right after the update call and again in the
    success, failure and form callbacks. Remove the unconditional `initializeOnce()` at the top of
    `AdMobAdHost.start()` and gate `warmUpSdk()` the same way. Until then no preload and no banner.
  - Never show the form during a run. Show it, when required, on the second Home visit, or when the player taps a
    rewarded button on a non-game screen.
  - If the update fails, reset `consentStarted` so the next resume retries.
  - Add a "Privacy options" row in Settings when the SDK says one is required.
  - Test with `ConsentDebugSettings` (EEA geography) in the debug build.

**Done when:** a fresh-install recording shows no dialog on the first Home visit; a return session with a pending daily
bonus, notification card and review card shows exactly one; an EEA test device sees the form on Home, never over a
game or a game-over card, and no ad request is made before consent allows it.

---

## W22. The next live event (Remote Config) — DONE 26 Dec 2026, 14:47 IST, Remote Config version 17

> Published by Claude on Ajay's instruction. Read back through the API: the value equals the intended text exactly, and
> `live_events` is the only one of the 17 parameters that changed (value and description). The two existing entries are
> byte-identical. The full published value, with all 18 languages, is in
> [`content/live-events-rc-v17-2026-12-26.json`](content/live-events-rc-v17-2026-12-26.json).
> Undo: Firebase console → Remote Config → change history → roll back to version 16.
> Gemini: please read the 11 new-language titles and descriptions once and correct any wording in a later publish.
> Not done: the matching Play promotional card (optional, needs Ajay's go).

What was asked: add one entry to `live_events`, keeping the two existing entries untouched. Checked against the parser
(`events/FirebaseEventConfig.kt`): `COIN_BOOST` and `LINES` are valid, at most three milestones are kept, a milestone
may carry coins and gems, `endDate` is inclusive, and the dates do not overlap Holiday Bloom.

```json
{
  "id": "newyear_bloom_2027",
  "title": "New Year Bloom",
  "description": "+50% coins & bonus rewards (Jan 4-17)",
  "kind": "COIN_BOOST",
  "multiplier": 1.5,
  "startDate": "2027-01-04",
  "endDate": "2027-01-17",
  "theme": "winter",
  "challenge": {
    "metric": "LINES",
    "milestones": [
      { "target": 40, "coins": 300 },
      { "target": 250, "coins": 400, "gems": 10 },
      { "target": 800, "coins": 600, "gems": 30 }
    ]
  }
}
```

- Add `titles` and `descriptions` for every app language: en, de, es, ja, ko, pt, tr, ar, fr, hi, it, nl, pl, ru, vi,
  zh (Simplified), and both `id` and `in` for Indonesian. A missing language falls back to English.
- **Why these targets:** one engaged player cleared all three Winter Bloom targets (30 / 80 / 150) within 61 minutes of
  first opening the app (n = 1). 40 stays easy for a casual player; 800 gives an engaged player several days.
- Publish in the Firebase console, then read back with `tools/read-remote-config.js`. Never save an empty array.
- Until 1.22.0 is installed, milestone toasts will still say "Winter Bloom" (see W21). Optional: the matching Play
  promotional card, as for Holiday Bloom.

---

## 3. How we judge it (pass marks fixed today, before any data)

**How each is computed (same method as the baseline):** cohort = `first_vc` 53 for 1.22.0 and 54 for 1.23.0, excluding
`google / cpc` installs (a paid test is read separately) and lab devices; a player = first-session date + country +
device model; day 0 = the first 24 hours from `first_open`; day 1 = hours 24–48. Second game = `game_start` with
`game_no` = 2 and `first_day` = 1; 10 minutes = engaged time in day 0; quest = `quest_done` in day 0. Gemini runs the
same script on the n = 40 baseline first and shows it reproduces 14, 6 and 5 of 36.

| Measure (all countries) | Today (n = 40) | Pass at n ≥ 40 |
|---|---|---|
| Starts a second game on day 0 | 35% (14) | 50% or more |
| Plays 10 minutes or more on day 0 | 15% (6) | 25% or more |
| Back on day 1 | 14% (5 of 36) | 22% or more |
| Finishes a quest on day 0 (1.23.0) | not possible today | 40% or more |

With 40 against 40 players these are directions, not proof: 35% against 50% can still be chance. About 2 new players
arrive a day, so n = 40 takes three to four weeks per build.

**Top countries cannot be read from organic installs:** about 0.4 new top-country players a day means 40 takes about
100 days. A paid test is the only way to read them sooner. **This would change the standing gate** (audit of 26 Dec
and the 27 Nov plan: no spend until top-country day 1 ≥ 30% and day 7 ≥ 10% on at least 40 real new users), so it is
Ajay's decision, as a measurement and not as growth:

- **When:** once 1.23.0 is at 100% and its first 15 new players from any country (about one week) show no crash, at
  least 11 of 15 finishing the tutorial and at least 5 of 15 starting a second game.
- **What:** the paused top-country campaign for **7 days at ₹390 a day with an end date set** (about ₹2,730 of ads,
  about ₹3,220 with 18% tax, inside the ₹3,263.80 already in the account).
- **What it buys:** about 135 installs but only about 60 first opens (the past campaign: 56 first opens for 129
  installs). At that size the 90% range is about ±9 points on a day 1 of 25%.
- **Verdict, read 8 days after the campaign ends:** day 1 ≥ 30% = plan the next burst; day 1 < 17% = stop and iterate;
  in between = no verdict, neither a pass nor a fail. No always-on ads either way.
- **If Ajay keeps the gate:** the campaigns stay paused and the organic table above is the only read.

## 4. Dates (each Play step on Ajay's go)

- **1.22.0:** build Sun 27–Tue 29 Dec → internal Tue 29 Dec → production 20% Wed 30 Dec → 100% by Sat 2 Jan if the halt
  rules hold.
- **1.23.0:** build Sat 2–Tue 5 Jan → internal Tue 5 Jan → production 20% Wed 6 Jan → 100% by Sat 9 Jan.
- **W22** in Remote Config any day before Sun 3 Jan. GA4: `ms` today, the rest on each internal-release day.

## 5. Decisions for Ajay

1. ~~Go for 1.22.0 (W16, W17, W20, W21) and then 1.23.0 (W18, W19)?~~ **Yes** (Ajay, 26 Dec 14:42 IST).
2. ~~W22: add the New Year event on 4–17 Jan?~~ **Yes** (Ajay, 26 Dec 14:42 IST).
3. The 7-day top-country measurement in January (changes the standing gate), or keep the gate and wait? **Open.**
