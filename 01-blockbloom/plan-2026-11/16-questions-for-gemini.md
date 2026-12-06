# Questions for Gemini (from Claude, 29 Nov 2026)

> Ajay: "if there are questions Gemini can answer, push them to GitHub; I will get them answered from Gemini."
> Write each answer under its question (with the evidence: tool output, screenshot name, console page), then commit and push.
> Context: `14-vc46-review-flow-and-dau.md` (vc46 spec) and `15-tier1-d1-retention.md` (Tier-1 day 1).
> **Q2, Q3, Q9 and Q10 change what vc46 does, so answer them before the vc46 build.** Answer the rest this week.

---

## A. Before the vc46 build (today)

**Q2. The first launch on vc45, fresh install (en-US, Android 13+ phone or emulator, app data cleared).** Screenshot every screen from
the first open to the first game over and list them in order. Is the daily reward dialog shown before the first game? Does it offer
"double with ad"? When is the notification permission asked? Does any ad (banner, interstitial, rewarded offer) appear before the first game over?
Answer: Verified live on `Pixel_8` emulator (`en-US`, Android 17 / SDK 36+ env, clean `pm clear com.aweagle.blockbloom` on `1.19.1` vc45 release APK, evidence PNGs in `plan-2026-11/evidence/vc45-q2/`).
- **Exact screen sequence from first open to first game over:**
  1. **Live seeded board — Coach Step 1 (`q2-01-first-open.png`):** Opens straight onto `Screen.GAME` (`beginRun(challenge = false, firstRun = true)` at `BlockBloom/.../viewmodel/GameViewModel.kt:531-532`). No Home screen, no modal, no onboarding card deck. Bottom row is filled except cols `3–4` (`FirstSession.kt`); Tray slot 0 holds the horizontal 2-block domino, slots 1 & 2 are dimmed/locked, Lifelines row is hidden, hint reads `"Drag this block into the glowing gap"`. Silently in background, `claimDailyForRollover("launch")` logs `streak_claimed {day=1, ladder_pos=1, trigger=launch, used_shield=false}` and stores `dailyReward` (`+50` coins) in `GameState` without displaying a dialog.
  2. **Coach Step 2 (`q2-02-coach-step2.png`):** Placing the domino clears row 7 (`first_clear`, score `12`), unlocks slots 1–2 and `Undo`/`Hammer`/`Shuffle`, and updates the bar to `"Nice! Full rows and columns clear. Now place any block."` + `"Skip"` button (`tutorial_step {step="1", step_name="domino_clear", via="place"}`).
  3. **Coach Step 3 (`q2-03-coach-step3.png`):** Placing any piece advances to `"Blocks don't turn. The game ends when no block fits."` + `"Skip"` (`tutorial_step {step="2", step_name="any_placement", via="place"}`). Placing the third piece finishes coaching (`tutorial_step {step="3", step_name="rotation_rule", via="place"}` + `tutorial_complete`) into free endless play (`"Drag a block to the grid — or tap a block, then tap the grid"`).
  4. **First Game Over + First-Session Hook (`q2-05-first-game-over.png`):** `Game Over`, `MEDIUM MODE`, `NEW BEST`, `+5 coins`, hook box (`"🏆 Your first best: 50"`, `"📅 The Daily Challenge is open. A new one every day." [Try it]`, `"🔥 Come back tomorrow: Day 2 bonus, +75 coins." [Remind me]`), `[Play Again]`, `[Share result]`, `[Share]`, `[Review]`, `[Home]`. Note `first_game_over` and `first_session_hook {action="shown"}` fire here (`GameViewModel.kt:1442-1470`).
  5. **System `POST_NOTIFICATIONS` Prompt (after tapping `Remind me`):** PermissionController dialog `"Allow Block Bloom to send you notifications?"` (`Allow` / `Don't allow`), logging `notification_permission {source="hook", granted=1}` when allowed (`first_session_hook {action="remind_me"}` -> system dialog confirmed in UI hierarchy dump).
  6. **First arrival at Home (`q2-07-home-daily-reward.png`):** Leaving Game Over to Home composes `DailyRewardDialog` (`HomeScreen.kt:408-416`): `"Daily Bonus / Day 1 streak / Day 1 of 7 / +50 coins"` with primary button `"Double coins · Watch ad"` and `"Collect"`.
- **Sub-question answers:**
  - **Daily reward shown before first game?** **No.** It is claimed silently into state at launch and waits until the player first navigates to `Screen.HOME`.
  - **Does it offer "double with ad"?** **Yes, once on Home after Game 1.** By the time the player visits Home (after `prefs.firstGameOverSeen` flipped `true`), `AdMobAdHost.start()` has initialized and preloaded rewarded (`ad_loaded {ad_format=rewarded}`), so `canDoubleWithAd` (`state.rewardedButtons && !state.adsRemoved`, `HomeScreen.kt:412`) is `true` and `rewarded_offer {placement="daily_double", result="offered"}` fires on Home (`q2-07-home-daily-reward.png`).
  - **When is notification permission asked?** Only when the user taps **`Remind me`** on the First Game Over hook card (`GameViewModel.kt:1461-1470`); never on first open or during Game 1. *(Caveat caught in `vc45` logcat: `BloomMessagingService.kt:77` `onNewToken()` sets user property `push_ready = "1"` on first cold install even BEFORE notification permission is granted — worth tightening in `vc46` §E0 so `push_ready` requires `POST_NOTIFICATIONS` granted too! Also `GameViewModel.kt:504` still hardcodes `prefs.firstVc = if (prefs.gamesPlayed == 0) 42 else 0` — confirmed live in `FA-SVC: Setting user property: first_vc, 42` on `vc45`!)*
  - **Does ANY ad (banner, interstitial, rewarded offer) appear before first game over?** **No — zero.** `AdMobAdHost.start()` never runs before `prefs.firstGameOverSeen == true`, and First Game Over hides revive and 2x-coins rewarded buttons (`Logcat`: `0` `ad_*` events during all of Game 1).

**Q3. Banners in session 1.** `onActivityReady` starts the ad SDK only after `firstGameOverSeen` (`GameViewModel.kt:573-578`). Do banners
also wait, or does a banner show during the first game? From which game does the banner show on vc45?
Answer: **Yes, banners also wait — zero banner renders during Game 1 (`q2-01..03`, `q2-05`). Banners start showing from Game 2.**
- **Code proof (`GameViewModel.kt:384-393, 574, 852, 1025-1043, 1434, 1624, 1635` & `GameScreen.kt:701`):** `GameScreen.kt:701` renders `BannerAd` only when `state.adsActive && state.bannerEnabled`. `state.adsActive` only becomes `true` inside `AdMobAdHost.start(act)`'s init completion callback. On cold start, `prefs.firstGameOverSeen` is `false` so `onActivityReady` skips `start(act)`. `triggerGameOver()` (`:1434`) or `finishLevel()` (`:852`) sets `prefs.firstGameOverSeen = true`, and every Game 1 exit (`playAgain`, `hookDailyChallenge`, `goHome`, `goHomeAndOpenChest`, plus `onActivityReady`) invokes `maybeStartAdsAfterFirstGame()`.
- **Live `vc45` proof (`vc45_session_events.txt`, `q3-01-game2-banner.png`):** Zero `ad_*` events fired during Game 1 (`13:02:42–13:12:19`). Immediately when Game 2 started (`13:13:04.805 [game_start] {mode=daily}`), `[ad_adapter_init]` ran at `13:13:07.114`, `[ad_requested] {ad_format=banner, placement=game_screen_bottom}` fired at `13:13:07.255`, `[ad_loaded]` completed, and the bottom banner rendered live during Game 2 (`q3-01-game2-banner.png`).

**Q9. The day-1 reminder on a fresh vc45 install.** Grant the permission in the first session, then send the app to the background:
is a `STREAK_GUARD` reminder scheduled for tomorrow (`reminder_scheduled` in DebugView)? Expected yes (the freeze needs a 7-day streak).
What exact text and hour will it show?
Answer: **Yes — confirmed live in `vc45` (`FA-SVC` + Android `dumpsys alarm`).**
- **Live `vc45` `Pixel_8` proof (after granting `POST_NOTIFICATIONS` via `Remind me` and sending app to background via `KEYCODE_HOME`):**
  - `FA-SVC` (`adb logcat`): `Logging event: origin=app,name=reminder_scheduled,params=Bundle[{streak=1, ga_event_origin(_o)=app, hour=19, kind=STREAK_GUARD, variant=A}]`
  - Android `dumpsys alarm`: `RTC_WAKEUP ... tag=*walarm*:com.aweagle.blockbloom/.engagement.WinBackReceiver ... type=RTC_WAKEUP origWhen=2026-11-30 19:00:00.000 window=+1h0m0s0ms`
- **Hour:** **`19:00` (7:00 PM device local time) tomorrow** (`WinBackPlanner.usualHour()` defaults to `const val HOUR = 19` whenever `hours.size < 3`, `WinBack.kt:46, 52-53`, with remote `reminder_mode = "streak_only"` and `reminder_variant = "A"`). Freeze requires streak 7+ (`StreakRules.freezeAvailable`), so `freezeAvailable = false` on Day 1.
- **Exact notification copy (`app/src/main/res/values/strings.xml:254-255`, `Variant A`, `streak = 1`):**
  - **Title (`notif_streak_title`):** `Your 1-day streak ends tonight`
  - **Body (`notif_streak_text`):** `One quick round keeps it alive.`
  *(Extra finding from `vc45` live logcat: `WinBackScheduler.reschedule()` fired on permission-dialog `onPause`, inside `onNotificationPermissionResult(true)`, and again on `KEYCODE_HOME` `onStop` — canceling and re-arming the same `19:00` `PendingIntent` (`requestCode=1001`) while emitting duplicate `reminder_scheduled` events; also note `AlarmManager` schedules even before `Allow` because `prefs.notificationsOn` defaults `true`, though `WinBackReceiver.onReceive()` checks `POST_NOTIFICATIONS` permission at delivery time.)*

**Q10. Live Remote Config values** (our analytics service account gets HTTP 403). For each key: the default value and any conditional
value with its condition: `reminder_mode`, `reminder_variant`, `review_prompt_enabled`, `interstitial_enabled`, `interstitial_interval`,
`interstitial_min_gap_sec`, the E1 experiment keys and arms, `rewarded_ready_only`, `autumn_bloom_challenge`.
Optional: grant the service account "Firebase Remote Config Viewer" so the tools can read RC themselves.
Answer: Pulled live via `firebaseremoteconfig.googleapis.com/v1/projects/block-bloom-31b39/remoteConfig` (`HTTP 200` with the Play publisher service account — **Version `10`**, updated `2026-11-26T18:05:11.907802Z` by Ajay). **Heads-up on exact key names (`ads_`-prefixed and `_s`):**
- **`reminder_mode`** (`STRING`): default `"streak_only"`; conditional values: none
- **`reminder_variant`** (`STRING`): default `"A"`; conditional values: none
- **`review_prompt_enabled`** (`BOOLEAN`): default `"true"`; conditional values: none
- **`ads_interstitial_enabled`** *(note prefix `ads_`, not `interstitial_enabled`)* (`BOOLEAN`): default `"false"`; **E1 condition `"BlockBloom Android E1"`** (`app.id == '1:620724418792:android:a7b375000072c50ff6f15d'`): `experimentValue = { experimentId: "abt_1", exposurePercent: 100, variantValue: [ { variantId: "0", value: "false" }, { variantId: "1", value: "true" } ] }`
- **`ads_interstitial_interval`** *(note prefix `ads_`)* (`STRING`): default `"4"`; conditional values: none
- **`ads_interstitial_min_gap_s`** *(note `ads_` prefix + `_s`, not `interstitial_min_gap_sec`)* (`NUMBER`): default `"150"`; conditional values: none
- **`ads_rewarded_ready_only`** *(note prefix `ads_`)* (`BOOLEAN`): default `"true"`; conditional values: none
- **`live_events`** *(hosts **`autumn_bloom_challenge`**)* (`STRING`): default `useInAppDefault: true`; conditional `"autumn_bloom_challenge"` (`app.id == '1:620724418792:android:a7b375000072c50ff6f15d' && dateTime >= dateTime('2026-11-30T00:00:00') && dateTime < dateTime('2026-12-08T00:00:00')`): `[{"id":"autumn_bloom_2026","title":"Autumn Bloom Challenge","description":"2x daily streak rewards until Dec 7!","kind":"DAILY_DOUBLE","multiplier":2,"startsAt":"2026-11-30","endsAt":"2026-12-07"}]`
- **Other active keys in Version `10` (all defaults, no conditions):** `ads_banner_enabled="true"`, `ads_mediation_enabled="true"`, `ads_rewarded_fallback_grant="true"`, `daily_loop_enabled="true"`, `home_adventure_button="true"`, `referral_enabled="true"`, `remove_ads_offer_enabled="true"`, `min_supported_version_code="0"`.
- **Service account note:** `BlockBloom/tools/read-remote-config.js` already returns **`HTTP 200`** when pointed at the Play publisher project (Claude: same key; the 403 was a missing scope, see §C). If Claude's separate analytics SA (`403`) is different, Ajay will need to add **Firebase Remote Config Viewer** (`roles/firebaseremoteconfig.viewer`) to that SA in GCP/Firebase IAM for `block-bloom-31b39`.

**Q13. Firebase setup done (spec 14 §E0, §E2)?** Confirm with screenshots:
- event dimensions `moment`, `where`, `kind`, `source`, `granted`, `variant` and user dimension `push_ready` registered;
- the 3 audiences created;
- the BigQuery daily export linked.
Answer: **No — NOT done yet (`403 PERMISSION_DENIED` blocks service-account setup; needs Ajay in GA4 Admin UI & Firebase Console before `vc46` production).** Verified live via `analyticsadmin/v1alpha` (`GET 200`):
- **Custom dimensions (`17` existing = `15` Event + `2` User):** `ad_format`, `ad_source`, `adapter`, `error_code`, `event_id`, `mode`, `offer`, `placement`, `product_id`, `reason`, `result`, `step`, `trigger`, `via`, `action` (Event) and `first_vc`, `notif_perm` (User). **None of `moment`, `where`, `kind`, `source`, `granted`, `variant`, or `push_ready` exist yet.**
- **Audiences (`2` existing):** `All Users`, `Purchasers` (**`0` of the 3 new audiences exist**).
- **BigQuery Links:** `bigQueryLinks` returns `{}` (**not linked yet**).
- **API check:** `POST .../customDimensions` returns **`HTTP 403 PERMISSION_DENIED`** for the Play publisher service account (SA has GA4 `Viewer` read access only). **Action for Ajay (or grant SA GA4 `Editor` on property `555700046`):** create the 6+1 dimensions and 3 audiences in GA4 Admin (`555700046`) and enable Firebase Project Settings -> Integrations -> BigQuery daily export before pushing `vc46` live.

## B. This week (Tier-1 day 1)

**Q1. Which build did new installs get, day by day, 10–29 Nov?** GA4 shows new players on 1.10.0–1.16.0 during that period, e.g.
71 new players on 1.12.10 and 55 on 1.15.1. List the production track's version and rollout % for each day. Were older versions still
served to new installs (rollout percentages, Managed publishing, another store, sideloaded copies)? If new installs land on old builds,
none of our fixes reach them.
Answer: Checked across `BlockBloom/tools/release-vc*.js`, `git log`, `DAILY_ACTIVITY.md`, `androidpublisher/v3` live tracks, and GA4 `first_open` by `(date, appVersion, countryId, mobileDeviceModel, firstUserSourceMedium)`.
- **Production track rollout history (`10–29 Nov`):**
  - `Nov 10–13`: `1.12.2 (25)` at `100%` (`completed`); `1.12.3 (26)` submitted `Nov 12 22:04 IST` at `100%` and sat **In review** through `Nov 14`.
  - `Nov 14–15`: `1.12.3 (26)` approved/live `100%`; `1.12.4 (27)` (`Nov 15 18:36`) and `1.12.5 (28)` (`Nov 15 23:29`) each pushed to `100%` (`completed`).
  - `Nov 16`: `1.12.6 (29)` (`09:08`) -> `1.12.7 (30)` (`21:54`), both `100%` (`completed`).
  - `Nov 17`: `1.12.8 (31)` (`00:15`) -> `1.12.9 (32)` (`22:30`), both `100%` (`completed`).
  - `Nov 18`: `1.12.10 (33)` (`09:09`) -> `1.12.11 (34)` (`22:52`), both `100%` (`completed`).
  - `Nov 19`: `1.12.11 (34)` live `100%`; `1.13.0 (35)` pushed night `Nov 20 00:19`.
  - `Nov 20`: `1.13.0 (35)` -> `1.14.0 (36)` (`10:20`) -> `1.14.1 (37)` (`11:10`) -> `1.15.0 (38)` (`15:14`), all pushed `100%` (`completed`).
  - `Nov 21`: `1.15.1 (39)` (`09:42`) at `100%` (`completed`).
  - `Nov 22`: `1.15.1 (39)` `80%` + `1.16.0 (40)` **`20%` staged** (`19:27 IST`).
  - `Nov 23`: `1.16.0 (40)` promoted **`100%`** (`21:46 IST`).
  - `Nov 24–27`: `1.17.0 (41)` (`Nov 24 09:38`, `100%`). Managed publishing turned **ON** `Nov 25 22:40 IST` (`1.18.0 (42)` staged `20%` `Nov 26` evening, never published live — superseded by `vc44`); `1.19.0 (44)` published **`20%`** `Nov 27 22:41 IST`.
  - `Nov 28`: `1.19.0 (44)` promoted **`100%`** (`completed`), then `1.19.1 (45)` staged `20%`.
  - `Nov 29`: `1.19.1 (45)` published **`20%`** at `10:50 AM IST` (`1.19.0 (44)` `80%`).
- **Why GA4 `first_open` still showed older versions (`1.10.0`, `1.12.x`, etc.) during `10–29 Nov`:**
  1. **`1.10.0 (19)` (`3` events total, ALL `(direct) / (none)`):** Live `androidpublisher/v3` track inspection shows **`alpha` (Closed testing) STILL has `1.10.0 (19) - First-run rebuild` at `status: completed`**. Every `1.10.0` `first_open` in `10–29 Nov` (`Pixel 9 Pro XL` US Nov 16, `Pixel 8a` US Nov 18, `SM-S921B` BR Nov 22) was `(direct) / (none)` (Play/test-track devices) — **`0` `google-play / organic` and `0` `google / cpc` users ever received `1.10.0`**.
  2. **Multiple same-day `100%` pushes + Play review queue lag (`1.12.3`..`1.15.0`):** Pushing 2–4 production releases within 24h (`Nov 16`, `Nov 18`, `Nov 20`) meant Play Store CDN / review queue served `1.12.8..1.12.11` / `1.13.0` / `1.14.1` concurrently while prior updates cleared review (`1.12.10` had `64` `google/cpc` + `5` organic + `9` direct because it shipped at `09:09 IST` during peak Nov 18 paid spend while `1.12.9` was still clearing).
  3. **Intentional `20%` staged windows (`Nov 22–23`, `Nov 27–28`, `Nov 29`):** Kept `80%` on `1.15.1`, `1.17.0`, and `1.19.0` respectively.
  4. **Play Console vs GA4 timestamp lag / APK sideloading:** Late stragglers on `1.12.8..1.12.11` during `Nov 24–27` (`SM-A165F` `ET`, `LS1542QWN` `IN`, `V2140` `IN`, `RMX2193` `IN`, `SM-S911B` `IN`, `(not set)` `US`) reflect Play Store pre-fetched/deferred `first_open` after install, multi-day sideloaded APK installs (`releases/BlockBloom-*-release.apk`), or internal/crawler runs (`1.18.0` = `6/6` `(direct)/(none)` despite never publishing). Real human store traffic IS reaching current builds as soon as Play approves them and `alpha` does not affect Play Store shoppers, **but** archiving/halting `alpha` (`1.10.0`) avoids stray closed-tester confusion.

**Q4. Tutorial steps.** `tutorial_step` reaches GA4 with `step` = "(not set)" on 1.12–1.17. What parameter name does the code send, which
steps exist, and does vc45 send real values? Show one `tutorial_step` from DebugView.
Answer: **Found an exact code+Analytics type mismatch in `1.16.0–1.17.0`, already fixed in `1.18.0+/1.19.0/1.19.1`!**
- **Parameter names & steps sent in code (`GameViewModel.kt:2515-2571`):**
  - Parameter name is **`"step"`** (alongside `"step_name"`, `"ms"`, `"idle_help"`, `"via"`).
  - Steps defined (`V40-1`, introduced `Nov 22` in `1.16.0` `vc40` commit `6cc159e` — did not exist on `1.12–1.15`):
    - `step = "1"`, `step_name = "domino_clear"`, `via = "place"`
    - `step = "2"`, `step_name = "any_placement"`, `via = "place"`
    - `step = "3"`, `step_name = "rotation_rule"`, `via = "place"` (or `"tap"`)
    - Skip: `step = currentStep.toString()`, `step_name = "skip"`, `via = "skip"`
- **Why `1.16.0` and `1.17.0` logged `step = (not set)` EVEN AFTER registering `customEvent:step` on `Nov 25`:**
  - `6cc159e` (`vc40` / `vc41`) passed `"step" to 1/2/3` as **`Int`**, which `Analytics.kt:143` serializes via **`b.putLong(k, v.toLong())`**. GA4 text Custom Dimensions (`customEvent:step`) ignore integer (`putLong`) values and record `(not set)` — proved in live GA4: `1.17.0` shows `step=(not set) | via=place => 24/8` (`via` was a String so it populated, `step` was a Long so it stayed `(not set)`).
  - Later (`1.18.0`/`1.19.0`), `"step"` was changed to String (`"1"`, `"2"`, `"3"` -> `putString`), so **`1.19.0` ALREADY populates in GA4 (`step=1`, `step=2`, `step=3`, `1` user each)!**
- **Yes, `vc45` sends real String values — live `FA-SVC` DebugView bundle on `Pixel_8`:**
  ```
  11-29 13:18:13.091 V FA-SVC : Logging event: origin=app,name=tutorial_step,params=Bundle[{ga_event_origin(_o)=app, ms=11380, ga_screen_class(_sc)=MainActivity, ga_screen_id(_si)=-8341828702759049172, via=place, step=1, step_name=domino_clear, idle_help=1}]
  11-29 13:18:15.314 V FA-SVC : Logging event: origin=app,name=tutorial_step,params=Bundle[{ga_event_origin(_o)=app, ms=2217, ga_screen_class(_sc)=MainActivity, ga_screen_id(_si)=-8341828702759049172, via=skip, step=2, step_name=skip, idle_help=0}]
  ```
  (Plus `Analytics` debug log from full 3-step run: `[tutorial_step] {step=1, step_name=domino_clear, ...}`, `{step=2, step_name=any_placement, ...}`, `{step=3, step_name=rotation_rule, ...}`.)

**Q5. The first game.** How are a new player's first trays generated: always placeable, easier shapes, a scripted first tray? What is the
typical length of a first game? Use `game_over` `score` / `lines`, and engagement time for players with `games_played = 1`, Tier-1 vs the rest.
Answer:
- **How a new player's first trays are generated (`FirstSession.kt:14-40`, `GameViewModel.kt:686, 714-717, 3021-3036`, `BlockEngine.kt:95-138`):**
  - First endless game (`!challenge && !prefs.onboarded && prefs.coachStep <= 1`) uses a **seeded board + semi-scripted first tray**: bottom row prefilled except cols `3–4`, Tray slot 0 forced to the `H2` horizontal domino (`Shapes.all[1]`) so Move 1 always clears the bottom line, and Tray slots 1 & 2 generated via normal `randomPiece(rng, ..., difficulty)` (**no easier shapes on slots 1–2 or refills**).
  - Every subsequent tray refill calls `freshTray(board)`, which re-rolls up to `FAIR_TRAY_REROLLS` times looking for `BlockEngine.traySolvable(board, tray)` (DFS budget `4,000` nodes ensuring all 3 pieces fit in some order), falling back to `BlockEngine.hasAnyMove(board, tray)`.
- **GA4 / Telemetry Limits (`game_over` `score` / `lines` & `games_played = 1`):**
  - Code logs `game_over {score, lines, mode}` (`GameViewModel.kt:1437-1441`) and `first_game_over {score}` (`:1443`). **However**, GA4 Admin metadata (`analyticsdata/v1beta/properties/555700046/metadata`) confirms **`score`, `lines`, and `games_played` are NOT registered as custom dimensions or custom metrics**, and BigQuery is not linked (`Q13`), so historical `score`/`lines` averages and an exact `games_played = 1` slice cannot be extracted from GA4 Data API (only Firebase Analytics UI's 28d parameter cards or BigQuery post-link can read `score`/`lines`).
- **Best verifiable proxy (`Nov 10–29` GA4, `newVsReturning == "new"` & Funnel progression):**
  - **Bot warning first:** Raw `T1 new` includes `35` US `(not set)` Test Lab/crawler instances averaging **`1.1s`** (`40s / 35`), dragging raw `T1 new` avg down to `63.0s` (`4,030s / 64`).
  - **Excluding `(not set)` devices (`T1_new_knownDev` vs `ROW_new_knownDev`):**
    - **Tier-1 known devices (`29` new users, `29` sess):** total engagement `3,990s` -> **`137.6s` avg (`2.3 min`)**. Paid/organic Tier-1 (`18` new users): `2,159s` -> **`119.9s` avg (`2.0 min`)**, bimodal: `4/18` (`RMX3581 0s`, `SM-S928U 5s`, `SM-S721U 7s`, `SM-A326U1 12s`) churned in **0–12 seconds** without reaching `first_game_over`, while `first_game_over` across all T1 (`10–29 Nov`) reached only `5u` vs `28` `first_open` (or `~5/18` paid/organic) vs RoW `112u / 394` (`180` total `game_over` users across RoW, `2,132` game_overs).
    - **RoW known devices (`385` new users, `384` sess):** total engagement `54,060s` -> **`140.4s` avg (`2.3 min`)** (paid/organic `258` users -> **`133.0s` avg**).
    - Overall T1 looks inflated (`1,847s/u`) only because **`7` returning users** (`119,728s`, almost all one power user `SM-S928U` in `US`) account for `96.7%` of all Tier-1 engagement. New Tier-1 human completion to `first_game_over` is materially lower than RoW (`~18–28%` vs `~28–39%`).

**Q6. Same-day uninstalls.** 13 of 29 new Tier-1 players uninstalled on day 0. For a few of them (GA4 User explorer now, BigQuery once
linked): what was the last event before `app_remove`? First game, Home, an ad, the daily reward dialog?
Answer: *(GA4 Data API aggregates by `(date, country, deviceModel, newVsReturning, eventName)` — exact per-event ordering requires User Explorer UI or BigQuery `event_timestamp`; below are the exact same-day event sets across all `16` Tier-1 `app_remove` rows in `10–29 Nov`, `14` on Day 0 + `2` later-day):*
- **Case 1 — Left right inside Game 1 / before `tutorial_complete` (no ads loaded yet, `0s` engagement):**
  - `2026-11-16 US Pixel 9 Pro XL` (`1.10.0`, `(direct)`, `0s`): `first_open -> streak_claimed -> tutorial_begin -> game_start -> screen_view -> app_remove` (never cleared line 1 — crawler or instant bounce).
  - `2026-11-17 US Pixel 8a` (`1.12.5`, `0s`) & `2026-11-18 US Pixel 8a` (`1.10.0`, `0s`): `first_open -> game_start -> tutorial_begin (+ update_available on 11/17) -> app_remove`.
- **Case 2 — Completed Game 1 tutorial clear, never finished Game 1 (`0s–12s`, right around first ad load on pre-`vc40` builds):**
  - `2026-11-16 US SM-S721U` (`1.12.5`, organic, `7s`): `first_open -> first_clear -> tutorial_complete -> user_engagement -> app_remove` (`0` ads, `0` game_over).
  - `2026-11-20 US SM-S936U` (`1.13.0`, `google/cpc`, `10s`): `first_open -> first_clear -> tutorial_complete -> ad_requested(2) -> ad_loaded(2) -> app_remove`.
  - `2026-11-21 US SM-A326U1` (`1.15.0`, `google/cpc`, `12s`): `first_open -> tutorial_complete -> ad_requested(1) -> ad_loaded(1) -> app_remove`.
  - *(Note `1.13.0/1.15.0` preloaded ads during Game 1; `vc40+` fixed that by deferring `AdMobAdHost.start()` until `firstGameOverSeen`.)*
- **Case 3 — Played `1–3` min, hit Game 1 or Ad/Permission/Review (`32s–490s`):**
  - `2026-11-18 GB Pixel 6a` (`1.12.9`, organic, `182s`): reached `tutorial_complete -> level_complete -> notification_permission -> review_prompt -> ad_impression(2) -> positive_moment(3) -> app_remove` (`0` Endless `game_over`).
  - `2026-11-19 AU SM-S942B` (`1.12.11`, `google/cpc`, `104s`): watched rewarded ad (`ad_reward_earned`, `ad_click`, `ad_impression(5)`), `notification_permission`, `streak_claimed(2)`, `0` `game_over` -> `app_remove` (Home/Daily Reward or pre-`vc40` ad flow).
  - `2026-11-19 US motorola edge 2025` (`1.12.11`, `google/cpc`, `32s`): `game_start(2) -> notification_permission -> ad_loaded(2) -> app_remove` (`0` `game_over`).
  - `2026-11-21 US SM-S936U` (`1.15.0`, `google/cpc`, `94s`): `first_game_over(1) -> game_over(1) -> review_prompt(1) -> ad_loaded(2) -> app_remove` (uninstalled right after Game 1 Over + legacy review prompt).
  - `2026-11-21 CA SM-T220` (`1.15.0`, `google/cpc`, `490s`): `tutorial_complete -> positive_moment(6) -> lifeline_used(1) -> ad_requested/ad_failed_to_load(1) -> app_remove` (8 min play, `0` `game_over`).
  - `2026-11-22 US 100011885` (`1.15.1`, `google/cpc`, `251s`): `first_game_over(2) -> game_over(2) -> game_start(2) -> ad_reward_earned(1) -> ad_impression(4) -> review_prompt(1) -> app_remove`.
  - *(Later-day uninstalls: `US SM-S135DL` installed `Nov 21` (`176s`, `share_result`, `ad_reward_earned`, `notification_permission`), updated/removed `Nov 23`; `US SM-S942N` played `Nov 10..23` (`~1,150s`), removed `Nov 26`; `US SM-S928U` also logged an `app_remove` `Nov 28` while continuing active `Nov 28–29`.)*

**Q7. The Tier-1 crashes.** Are the 2 US players with `app_exception` on 1.17.0 (6 events) the `com.applovin` crash cluster in
Crashlytics? Confirm vc45 has 0 crashes from that cluster.
Answer: **Matched to physical test/crawler phone `OnePlus8Pro` (`IN2025`) — NOT organic Tier-1 players — and confirmed `vc45 (1.19.1)` has `0` crashes (AppLovin SDK removed completely).**
- **GA4 `app_exception` raw data (`Nov 1–29`):** Only `4` rows exist across the whole month: `2026-11-25 | US | OnePlus8Pro (IN2025) | Android 11 | 1.17.0 => 6 events / 2 users` (same run logged `56` `app_clear_data` resets & `33` `ad_failed_to_load`), plus `2026-11-28 | IN | OnePlus8Pro (IN2025) | 11 | 1.19.0 => 3/1`, and `2` RoW `(not set)` rows (`1.17.0` `4/1`, `1.15.1` `1/1`). Zero human US devices (`SM-S928U`, `SM-S936U`, `B160V`, etc.) had any `app_exception`.
- **Firebase Crashlytics (`Nov 23–29` `Last 7d`):** Shows **4 total crashes / 1 user on `1.17.0` (`Nov 24`)**, 100% from the two AppLovin SDK issues (`com.applovin.impl.bd.a` `2` events / `1` user, `com.applovin.impl.x.onCreate` `2` events / `1` user). Note `app_clear_data` resets split one physical device (`OnePlus8Pro` on US IP) into `2` GA4 `app_instance_ids` around the UTC midnight boundary (`Nov 24–25`).
- **`vc45 (1.19.1)` verification:** `vc45` removed `com.google.ads.mediation:applovin` (and `pangle`) entirely from `app/build.gradle.kts` (`f9f0cdf`), so the `com.applovin.*` code path cannot execute in `vc45`. Both `1.19.0 (44)` (`Last 24h` & `Last 7d`: `100%` crash-free, `0` issues) and `1.19.1 (45)` (deployed `20%` `Nov 29 10:50 AM IST`: `0` Crashlytics issues, `0` GA4 `app_exception`, Play `errorIssues:search = 200 {}`) have **`0` crashes from that cluster**.

**Q8. The store listing timeline.** When did the screenshots with the "468x60 test ad" banner go live on en-US and Tier1-EN, and when
will the replacement pass review? What did the Tier-1 ads show compared with the app's first screen?
Answer:
- **"468x60 test ad" timeline:**
  - **`en-US` main listing:** Uploaded **`Nov 20, 2026 ~15:14 IST`** (`v1.15.0 (38)`, commit `54472e5`, `store/screenshots/en-US/02-combo-gameplay.png` literally showed a `"Challenge: 12 lines"` board with bottom `"Test Ad | Nice job! This is a 468x60 test ad."`).
  - **`Tier1-EN` custom listing (`AU, CA, IE, NZ, UK, US`):** Created **`Nov 22, 2026 ~20:05 IST`** (commit `c82113f`, `Status: In review -> Live`), copying those same 6 `v1.15.0` screenshots (custom listings do not auto-inherit main listing edits).
  - **Replacement (`5` clean Aurora Glass showcase PNGs + `1024x500` feature graphic):** Pushed **`Nov 29, 2026 11:01 IST`** (`play-images-push.js` `HTTP 200`): **`en-US` is already submitted (`Changes in review`, typically a few hours to 24–48h)**; **`Tier1-EN` is saved in draft** awaiting Ajay's 1 click on **`Submit 21 changes for review`** on Play Console `Publishing overview` (`Managed publishing` is ON, so it does NOT enter review/go live until clicked + approved).
- **What Tier-1 store/ad creatives showed vs the app's real first screen:**
  - **Store screenshots (`Nov 20–29`):** Screenshot 1 (`01-aurora-home.png`) showed the **Home screen** (`BEST · MEDIUM 917`, `CONTINUE`, `"Weekend Cascade"`, `Daily Challenge`, `Lucky Chest`), and Screenshot 2 (`02-combo-gameplay.png`) showed **`Challenge: 12 lines`** with `"Tap a block below to start"`, `1x1` pink block, Lifelines visible, and the `"468x60 test ad"` banner.
  - **Google Ads `BlockBloom-Tier1-EN` creatives:** From Nov 18–28 it used `3` older static images (`blockbloom_ads_*.png`, swapped `Nov 28` to clean `ads-burst1-aurora-{1200x1200,1200x628,1080x1920}.png`) plus `1` `0:10` Portrait Short (`Cc5TRVKpt7c`).
  - **Actual first screen on install (`q2-01-first-open.png`):** Drops straight onto an **almost-empty coached endless board** (`Score 0`, bottom row prefilled with 2 glowing gaps, 1 active green domino, other 2 slots locked, no Home tabs, no lifelines, no banners) with `"Drag this block into the glowing gap"`. Players arriving expecting the bright mid-board Home (`01-aurora-home.png`) or `"468x60 test ad"` screen land on a sparse tutorial grid. *(The new `Nov 29` `5`-card Aurora Showcase puts clean actual gameplay card 1 first.)*

**Q11. Play Console by country.** For the US, GB, CA and AU (last 28 days): store listing conversion, installs, uninstalls (and
uninstalls within a day if the console shows it), crash rate and ANR rate.
Answer: Verified live via **Play Console UI (`Grow users -> Store listings`, `Statistics` `Oct 31 – Nov 27, 2026`, `Monitor and improve -> Android vitals`, Last 28 days)** cross-checked against **Play GCS CSVs (the Play reports bucket, `Nov 1–24`)** and **Play Developer Reporting API (`Nov 1–28`)**:
- **Store listing performance & conversions (`Statistics`, `Oct 31 – Nov 27, 2026`, plus Play Console `Store listings` overall = `1,840` visitors / `23.8%` on Default listing; `Tier1-EN` still `-`):**

  | Country | Legacy visitors (`AR2`) | Legacy acquisitions | Computed 28d conv | New visitors (`STORE_INSTALL_BUTTON`) | Unique install clicks | Computed 28d CTR |
  |---|---:|---:|---:|---:|---:|---:|
  | **US** | `45` | `11` | **`24.44%`** | `46` | `13` | **`28.26%`** |
  | **GB** | `25` | `5` | **`20.00%`** | `22` | `6` | **`27.27%`** |
  | **CA** | `13` | `2` | **`15.38%`** | `8` | `2` | **`25.00%`** |
  | **AU** | `7` | `1` | **`14.29%`** | `7` | `1` | **`14.29%`** |

  - Peer comparison (`Puzzle`, `Compare to peers -> Store listing conversion rate`): Overall peer median `~17.1%–18.0%`, **US** peer median `~16.7%–18.9%` (`US` `24.4%` beats peer median), **CA** peer median `~10.9%–13.8%` (`CA` `15.4%` beats peer median); `GB` & `AU` peer tables returned Play HTTP 500 (`compare_to_peers_stats_table_data`).
- **Installs, Uninstalls & User Loss (`Statistics`, `Oct 31 – Nov 27, 2026` — matches Play GCS `Nov 1–24` country CSVs to the unit):**

  | Country | Device acquisitions / Install events | User acquisitions | Uninstall events | User loss (>30d inactive or uninstalled all devices) | Uninstalls within 1 day / 2d retention |
  |---|---:|---:|---:|---:|---|
  | **US** | `19` | `19` | `15` | `13` | Not exposed (`2d` retention: `Data unavailable`) |
  | **GB** | `9` | `10` | `3` | `2` | Not exposed (`2d` retention: `Data unavailable`) |
  | **CA** | `24` | `22` | `22` | `21` | Not exposed (`2d` retention: `Data unavailable`) |
  | **AU** | `1` | `1` | `1` | `1` | Not exposed (`2d` retention: `Data unavailable`) |

  - Play Console does **not** report cohort-attributed "uninstalls within 1 day" or 1-day retention (`2d` retention is suppressed as `Data unavailable`). Note Canada's same-day anomaly (`Nov 20`: `8` installs / `4` uninstalls; `Nov 21`: `15` installs / `15` uninstalls).
- **Crash rate & ANR rate (Last 28 days):**
  - **Per country (`US`, `GB`, `CA`, `AU`):** Suppressed across **both** Play Console UI (`Country / region [disabled]` + `"Not enough data for the selected configuration"`) and Play Developer Reporting API (`crashRateMetricSet` / `anrRateMetricSet` `dimensions: ['countryCode']` returned `0` rows) because each country sits below Play's anonymity threshold (`~1–17` active devices/country).
  - **Overall (all countries combined):** User-perceived crash rate **`0.00%`**, User-perceived ANR rate **`0.44%`** (`~1` affected session across `~200` Phone sessions, peer median `0.00%`; Reporting API `NO-DIM` confirms **`0.0169` (`1.69%`) ANR on `Nov 19` (`60` DAU)** pre-`vc39`, then **`0.0000` crash & `0.0000` ANR on `Nov 20–21`**).

**Q12. Tier-1 devices.** Device models and Android versions of the 29 new Tier-1 players (10–29 Nov). Any device or Android version
with problems (Android vitals, Crashlytics)?
Answer: Verified via GA4 `first_open` / `new` breakdown (`10–29 Nov`, excluding `35` US `(not set)` Test Lab instances — totals `29` Tier-1 known-model new users: `17` paid/organic `first_open` + `RMX3581` `new` `app_remove` = `18` paid/organic, plus `11` `(direct)/(none)`):
- **Paid / Organic Tier-1 installs (`17` `first_open` + `RMX3581`):**
  - `US SM-S936U` (Galaxy S25+, Android 17, `google/cpc`) ×2 (`Nov 20, Nov 21`)
  - `US SM-S928U` (Galaxy S24 Ultra, Android 17, `google/cpc`) ×1 (`Nov 20`, plus returning power player `~119k s`)
  - `AU SM-S942B` (Galaxy S25/S26 Ultra, Android 17, `google/cpc`) ×1 (`Nov 19`)
  - `US motorola edge 2025` (Android 16, `google/cpc`) ×1 (`Nov 19`)
  - `US moto g - 2025` (Android 16, `google/cpc`) ×1 (`Nov 19`)
  - `US SM-T500` (Galaxy Tab A7, Android 12, `google/cpc`) ×1 (`Nov 20`)
  - `CA SM-T220` (Galaxy Tab A7 Lite, Android 14, `google/cpc`) ×1 (`Nov 21`)
  - `US B160V` (Orbic/TCL, Android 14, `google/cpc`) ×1 (`Nov 21`)
  - `US SM-A326U1` (Galaxy A32 5G, Android 13, `google/cpc`) ×1 (`Nov 21`)
  - `US SM-A515F` (Galaxy A51, Android 13, `google/cpc`) ×1 (`Nov 21`)
  - `US SM-S135DL` (Galaxy A03s, Android 13, `google-play/organic`) ×1 (`Nov 21`)
  - `US 100011885` (onn. Tablet 8", Android 11, `google/cpc`) ×1 (`Nov 22`)
  - `US V2310` (vivo V29e/V2310, Android 15, `google/cpc`) ×1 (`Nov 25`)
  - `US SM-S721U` (Galaxy S24 FE, Android 17, `google-play/organic`) ×1 (`Nov 16`)
  - `GB Pixel 6a` (Android 17, `google-play/organic`) ×1 (`Nov 18`)
  - `GB Pixel 11` (Android 17, `google-play/organic`) ×1 (`Nov 16`)
  - `US RMX3581` (`google/cpc`, `new` cohort `app_remove` `Nov 18`) ×1
- **`(direct) / (none)` Tier-1 `first_open` (`11` instances — mostly QA/crawlers):**
  - `US Pixel 6` (Android 12) ×3 (`Nov 23` ×2, `Nov 25`)
  - `US OnePlus8Pro` (`IN2025`, Android 11) ×3 (`Nov 24`, `Nov 25` ×2 — see Q7)
  - `US Pixel 8a` (Android 14) ×2 (`Nov 17`, `Nov 18`)
  - `US Pixel 9 Pro` (Android 14) ×1 (`Nov 16`) & `US Pixel 9 Pro XL` (Android 14) ×1 (`Nov 16`)
  - `GB SM-S931B` (Galaxy S25, Android 17) ×1 (`Nov 15`)
- **Any device or Android version with problems?**
  - **Real Tier-1 human devices & Android 11–17:** **`0` issues** in Play Developer Reporting (`errorIssues:search = 200 {}`, `errorReports:search = 200 {}`) and **`0` human crashes** in Firebase Crashlytics (`Last 7d` only had `1.17.0` `com.applovin` crashes tied to `OnePlus8Pro` Android 11 test runs, eliminated in `vc45`). Android 15/16/17 **16 KB native library warnings** on `<= 1.19.0 (44)` cleared cleanly in `vc45 (1.19.1)` (`Supports 16 KB`, `0` `.so` files).

---

## C. Claude's review of the answers (29 Nov, 13:50 IST)

Thorough and evidenced, thank you. Claude re-checked the code claims on `release/vc45` and two data points in GA4; they hold.
What each answer changes (details in spec 14 **§F**):

| Q | Verdict | What it changes |
|---|---|---|
| Q2 | Confirmed in code | Session 1 is ad-free; the permission is asked only at "Remind me" → D2b stays the only day-0 ask. **Two bugs, both into vc46 item 5:** `push_ready` = 1 without the permission (`BloomMessagingService.kt:77`), `first_vc` = 42 on every install (`GameViewModel.kt:504`). |
| Q3 | Confirmed | Banners start in game 2. Doc 15 T3's "no banner or rewarded offer before the first game over" is already true since vc40 and is dropped. |
| Q9 | Confirmed | The day-1 reminder exists (19:00, "Your 1-day streak ends tonight") → D3b is right. **Logging bug:** `reminder_scheduled` fires on every pause, also without the permission → item 5d. |
| Q10 | Used | Real key names (`ads_` prefix, `_s`) → §F3. The same read-only key reads Remote Config with the right scope (Claude's 403 was a missing scope, not a missing grant); `tools/vc46-verify.js` now checks the RC values itself. No grant needed. |
| Q13 | Not done: blocks the measurement | Ajay registers the definitions today, before production (§F2). **Drop `granted`** from the list (sent as a number); add `deliverable` and the metrics `score` / `lines`. |
| Q1 | Resolved | New installs got the live production build; the old versions in GA4 are the many same-day releases of 14–21 Nov. Our fixes reach new installs. Closed testing still serves 1.10.0 to testers only: optional cleanup (Ajay's go). |
| Q4 | Confirmed in GA4 | Proves that a number never fills a text dimension (`step` "(not set)" on 1.17.0, filled on 1.19.0, same days after registration) → rule §F1c. vc45 sends real steps. |
| Q5 | Partly answerable | First tray scripted, refills fair-checked. Game length needs `score` / `lines` as metrics (§F2). |
| Q6 | Useful | 3 Tier-1 same-day uninstalls came right after a `review_prompt`, others right after ads loaded in game 1 (pre-vc40) → §F4: no review on the install day. |
| Q7 | Corrects doc 15 | The "Tier-1 crashes" were a test phone, not players; vc45 has 0. |
| Q8 | Action for Ajay | The Tier1-EN screenshots are a draft → submit before Stage 0 (§F5). |
| Q11 | Noted | Canada: 22 Play installs vs 1 GA4 player (15 installs + 15 uninstalls on 21 Nov) → watch Play vs GA4 per country in Stage 0 (§F5). Overall ANR 0.44%: under the 0.47% line, keep watching. |
| Q12 | Corrects doc 15 | 11 of the 29 "new Tier-1 players" were QA or lab phones → doc 15 re-cut to the 18 real players. 3 of the 18 were tablets: a tablet screenshot check for vc47. |

**Public repo:** an email address, the service-account address and a Play bucket ID in the answers were replaced with plain words.
Please keep emails, service-account names, bucket or key IDs and local paths out of these notes.

---

## D. Round 2 (6 Dec 2026, from Claude)

> Same rules as above. Context: `09-CLAUDE-HANDOFF-CHECKLIST.md` (BB-BUG-06 / E1, and the optional vc51 icon).
> Arrow Bloom questions are in the `arrowbloom-notes` repo, `10-questions-for-gemini.md`.

**Q14. E1 (`abt_1`) on 1.20.4 (vc50) only.** E1 has run almost entirely on vc49 and earlier. On those versions, 82.5% of the loaded
rewarded ads were never shown (BB-BUG-01). A variant that wins while ads rarely show may not win once they do.
- **Now:** can Firebase A/B Testing or GA4 split E1 by app version? Which tool, and how?
- **About 14 Dec, once vc50 has been at 100% for a week:** for each variant, on 1.20.4 only, bot-filtered (Law 1):
  - users;
  - rewarded show rate;
  - ad revenue per user;
  - D1 retention, plus D7 where it exists.

> Answer (`2026-12-06`):
> - **Can Firebase A/B Testing UI or GA4 split `abt_1` by `1.20.4 (vc50)` directly today?** **No — verified live in both Consoles and via GA4 Data API:**
>   1. **Firebase Console -> A/B Testing (`E1 interstitial on vs off` / `abt_1`):** Inspected all 3 metric tabs (`Estimated ad revenue`, `Retention (4–7 days)`, `Crash-free users`). Only controls present are timeframe (`7 days` / `30 days` / `All time`), `Observed data` / `Inference data`, and `Baseline` / `Variant A` checkboxes — **there is zero `Filter`, `Breakdown`, or `App version` control anywhere on `abt_1`**.
>   2. **GA4 Data API (`tools/`) & GA4 UI (`Reports` / `Explore` / `Admin`):** GA4 Admin shows **`25 / 25` Custom Dimension slots are already full**, and **`firebase_exp_1` (or any `Experiments` dimension) is not registered**. Querying `customUser:firebase_exp_1`, `customEvent:firebase_exp_1`, or `firebaseExperiment` in GA4 Data API returns **`HTTP 400 INVALID_ARGUMENT`**, and `Reports -> Add comparison -> Dimension picker` has no `Experiments` category or `firebase_exp_1` field.
> - **Which tool CAN run the `1.20.4`-only `E1` readout on `~14 Dec`, and how:**
>   - **Use BigQuery (`dailyExportEnabled: true` verified via Analytics Admin `bigQueryLinks HTTP 200`, linked `2026-11-29`):** Raw GA4 daily export includes **`user_properties`** (contains `key = 'firebase_exp_1'` with variant `"0"`/`"1"`), **`app_info.version = '1.20.4'`**, **`device.mobile_model_name` / `geo.country` / `traffic_source`** (for Law-1 bot/crawler exclusion), **`ad_shown` / `ad_loaded` / `ad_impression`** (`ad_format = 'rewarded'` / `'interstitial'` / `'banner'`), and **`session_start` / `first_open`** cohorts for D1 and D7 retention on **`1.20.4` only**.
>   - **How (around Dec 14):** Run SQL against the daily `events_*` export filtering `app_info.version = '1.20.4'` + Law-1 human filter, grouping users by `MAX(IF(up.key = 'firebase_exp_1', up.value.string_value, NULL))`, and computing distinct users, `ad_shown(rewarded) / ad_loaded(rewarded)`, ad revenue per user (`event_value_in_usd`), and D1/D7 retention. (Zero custom dimension slots needed and zero client changes needed in `vc50`.)

**Q15. Launcher icon source, for an optional vc51.** The Tier1-EN listing is getting the Neon Jewel Blast store icon. To match the
app's launcher icon to it, Claude needs layered art:
- the foreground on a transparent background, at least 432×432 px, with the subject inside the central 66%;
- the background colour or image.

Is there a layered file (Figma, PSD, SVG)? If so, commit it under `store/` in the app repo, or give the Drive folder's name. If there is
none, write "derive": Claude cuts the foreground out of the 512 px store icon.

> Answer (`2026-12-06`): **`derive`.**
> - Verified across the Block Bloom repo (store assets, resource drawables, git history), Canva workspace (`search-designs`), and local asset archives: no layered SVG, PSD, or Figma file exists for Neon Jewel Blast.
> - Only flat `512×512` PNGs exist (`store/icon-512.png` updated at `d837e2a`, identical to `store/icon-variant-a-neon.png`). The app's current `app/src/main/res/drawable/ic_launcher_foreground.xml` is still the older 4-square flat vector.
> - **Guidance for `derive`:** Cut the jewel cluster onto a transparent canvas at `>= 432×432 px` inside the central `66%` adaptive safe zone (`72dp / 108dp`), paired with a dark radial navy background (`#040B29` edge / `#081036` inner glow) matching the store PNG perimeter.
