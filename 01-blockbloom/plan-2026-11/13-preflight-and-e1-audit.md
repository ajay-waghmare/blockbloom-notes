# Pre-Flight Readiness (P1–P12), `P7` Campaign Filter Proof & `E-1` Interstitial Audit

> **Status (`2026-11-27 23:22 IST`):** Engineering & telemetry deliverables executed after `6a43942` (`12-10k-month-plan.md`, `06-work-like-claude.md`, `/bb-*`) without touching `release/vc44` Android runtime code, Play Console rollouts, or Google Ads spend.

---

## 1. Pre-Flight Checklist (`P1–P12`, Due Thu 3 Dec Before Stage 0 Top-Up)

Reference: [`12-10k-month-plan.md` §3](12-10k-month-plan.md).

| # | Item | Status (`29 Nov 11:13 IST`) | Verified Live Proof / Blocker | Next Owner Action |
|---|---|---|---|---|
| **P1** | **`vc45` at 100%** (crash ≥ 99.5%, ANR < 0.47%, no new sig) | 🟡 **LIVE at `20%` (`vc45` 16 KB Clean)** | Published **`1.19.1 (45)` at `20%`** (`Nov 29 10:50 AM` IST, retaining `vc44` `80%`). `45.aab` shows **`Memory page size: Supports 16 KB`**, Pre-launch `0/0/0`. `1.19.0 (44)` `100%` crash-free (`4` 7d crashes on `1.17.0` were `com.applovin`, removed in `vc45`). | Watch `24–48h` telemetry -> Ajay `"go 100%"`, merge `release/vc45` -> `main`, prune `AppLovin`/`Pangle` from `privacy-policy.html`. |
| **P2** | **Google Ads verification submitted** (hard due `Dec 26`) | ✅ **Submitted & Under Review (`1–10d`)** | Account `684-480-0945`. All `4` tasks completed `Nov 29`: Org disclosure (`AJAY DATTATRY WAGHMARE`, `IN`), Documents submitted, EU political ads (`No`), Who pays (`AJAY DATTATRY WAGHMARE`). Top `"Verify your identity"` banner **CLEARED**; only optional `Crypto (Beta)` left. | Wait for Google's `1–10d` email approval ahead of `Dec 26`. |
| **P3** | **Campaign settings** (`6` Tier-1, **Presence**, English, ₹25 tCPI, ₹400/day, paused) | ✅ **Done (`Verified Nov 29`)** | `BlockBloom-Tier1-EN` `Paused`, `6` Tier-1 (`AU, CA, IE, NZ, UK, US`), **`Presence`**, `English`, `₹400/day`, `₹25.00` tCPI (`App-1` `Paused`). | Keep `Paused` until Thu Dec 3 gate. |
| **P4** | **Creatives approved** (`≥2` videos portrait+landscape, `5` headlines, `5` descriptions, honest) | 🟡 **Partial (`Needs Landscape 16:9 Video Only`)** | Live `Nov 29` Ads audit (`Ad strength: Average`): `3/3` Aurora Burst 1 PNGs (`ads-burst1-aurora-{1200x1200,1200x628,1080x1920}.png`) ALREADY swapped & enabled (`3` old removed); `5/5` Headlines & `5/5` honest Descriptions active; `1` `0:10` Portrait Short (`Cc5TRVKpt7c`). | Upload **≥ 1 Landscape (`16:9`) YouTube gameplay video** to YouTube & link in `BlockBloom-Tier1-EN`. |
| **P5** | **Attribution (`GA4 <-> Ads`, `first_open` primary, `google/cpc` visible)** | ✅ **Done (`Play installs Primary`)** | GA4 ↔ Ads linked (`16353580980 -> 6844800945`), `google/cpc` live in GA4. In Ads Conversions (`4` actions): Play `installs` is `Primary` (`141.00`), `tutorial_complete` is `Secondary` (`4.00`), YouTube actions `Secondary`; `first_open` not imported as separate Ads action. | Verified; keep Play `installs` Primary + GA4 `google/cpc` cohort tracking. |
| **P6** | **`AdMob <-> GA4` linked** | ✅ **Done** | Verified in Firebase Integrations (`1 linked app`) + live GA4 `totalAdRevenue` populated across `google/cpc`, `google-play/organic`, `(direct)/(none)` (`Nov 21–27`). | — |
| **P7** | **KPI tools clean + `--source` per-campaign cohort filter** | ✅ **Done** | `BlockBloom/tools/growth-kpi.js` and `tools/ga4-new-user-devices.js` upgraded on `release/vc44` with `--source=<substr>` (`firstUser` / campaign match) + Section 7 campaign breakdown & Paid `medium=cpc` cohorts. Verified live below (`§2`). | Run `--source=BlockBloom-Tier1-EN` daily during Stage 0 (`4–10 Dec`). |
| **P8** | **Prepay only, auto top-up off, balance = stage cap** | 🟡 **Prepay OK / Needs `₹2,000` Top-Up on Dec 3** | Live balance **`₹1,309.22`** (`Net cost ₹3,690.78`, `Payments ₹5,000.00`, `UPI QR Manual payment`, `Funds running low` badge). With `18%` GST, Stage 0 (`₹2,800` + `₹504` GST = `₹3,304`) needs `₹2,000` UPI top-up on `Dec 3`. | Keep auto top-up OFF; pay `₹2,000` UPI only on Thu `Dec 3` once `P1–P11` pass. |
| **P9** | **Kill-switch rules set** (pause if CPA `> ₹45` 3d + daily alarm) | ✅ **CPA Rule Live (`ID 62893350`)** | Live `Nov 29` Rules audit: **`Pause Tier1 if CPI > 45 (3d)`** (`62893350`, **Enabled**, `Cost/conv > ₹45.00`, `last 3 days`, Daily `11:00 PM IST`) + `Pause App-1 at 2000 spend` (`62682241`, **Enabled**). (`Pause Tier1 at 3000 spend` `62682154` `Paused` — keep Paused since Stage 0 prepay cap `₹3,304` guards total wallet & all-time `Tier1` spend >`₹1.7k`.) | Set daily 5-min KPI phone alarm when Stage 0 starts (`Dec 4`). |
| **P10** | **`E1` interstitial test decided or kept 50/50** | 🟡 **Running (`n=120`, `P=0.115`)** | Firebase `E1` (`11/29 8:05 AM`): `Baseline` `62u $0.0020/u` (`11%` `4–7d` ret, `95%` crash-free) vs `Variant A` `58u $0.050/u` (`+2,425%`, `P=0.115`, `10%` ret `P=0.566`, `93%` crash-free `P=0.685`). Keep 50/50 or finalize Dec 3. | Ajay decides on Dec 3. |
| **P11** | **Store readiness (`O-3` video live, honest `Tier1-EN` listing, icon test clean)** | 🟡 **Showcase In Review · Needs Publish & `O-3` Video** | `5` Aurora Glass showcase cards + feature graphic submitted for review on **`en-US` & `Tier1-EN`** (`Submit 21 changes for review` clicked `Nov 29 14:00 IST`). `Tier1-EN` & `13` locales honest; **`Winter Bloom 2026`** (`4831553379281356155`) submitted; `Icon Test E3` running (`184 vs 232`, `More data needed`); `O-3` video `NONE`. | Click **`Publish changes`** once Play approves `Tier1-EN`/`en-US`; record/upload `O-3` `15–30s` gameplay video (`en-US` + `Tier1-EN`). |
| **P12** | **Spend log + GST answer in journal** | ✅ **Done (`18%` Integrated GST Verified)** | Billing Summary live proof: Payments `₹5,000.00` (`₹2,000` Nov 16 + `₹3,000` Nov 18) minus Spend (`BlockBloom-Tier1-EN -₹1,791.60` + `App-1 -₹1,353.22` + `Overdelivery +₹16.40` = `-₹3,128.42`) minus **`Integrated GST -₹563.12` (`18.00%`)** = `Net cost -₹3,691.55` -> **`₹1,308.45` balance**. Monthly PDF docs arrive by 2nd business day of Dec. | Multiply every ad budget figure in `12-10k-month-plan.md` by **`1.18×`** for wallet cash needed (`Stage 0 = ₹3,304`, `Stage 1 = ₹5,900`). |

---

## 2. `P7` Live Verification Outputs (`2026-11-27 23:20 IST`, `release/vc44`)

1. **`node tools/growth-kpi.js` (`2026-11-21 .. 2026-11-27`, Real-Geo ex-debug/emulators):**
   - Total: `174` Real-Geo DAU (`108` new + `15` `(not set)` excluded), `536` sessions, `4,728.8` mins, GA4 Ad = `₹324.31` (`$3.49`), Est. AdMob (`K=1.15`) = `₹372.95` (`₹53.28/day`), `SM-S928U = ₹220.55` (`68.0%`).
   - Check A & Offer gates: Real-Geo onboarding `78/107` (`72.9%`, `n=107`); `vc40+` `tutorial_complete` `11/14` (`78.6%`, `n=14`), `app_exception = 6`, `ad_shown = 235`; `V42-03` `offer_tap 4u / offer_shown 10u` (`40.0%`, `n=10`, `purchase_result = 3` — contaminated on non-`google/cpc` by test devices, see `--source=google` below).
   - **Section 7 Campaign / Source Breakdown (`7d` Real-Geo):**
     - `google/cpc | camp=App-1`: `57` new, `80` active, `221` sess, `AdRev = ₹3.52`
     - `google/cpc | camp=BlockBloom-Tier1-EN`: `22` new, `25` active, `43` sess, `AdRev = ₹40.08`
     - `(direct)/(none) | camp=(direct)`: `20` new, `42` active, `145` sess, `AdRev = ₹208.71`
     - `google-play/organic | camp=(not set)`: `9` new, `24` active, `74` sess, `AdRev = ₹28.27`
     - `(not set)/(not set) | camp=(not set)`: `0` new, `21` active, `37` sess, `AdRev = ₹43.72`
     - `google/organic | camp=(not set)`: `0` new, `1` active, `2` sess, `AdRev = ₹0.00`
   - **Paid (`medium=cpc`) Real-Geo Retention Cohorts (`Nov 19–25`):**
     - `Nov 19`: `D0=43`, `D1=8 (19%)`, `D2=7 (16%)`, `D3=5 (12%)`, `D7=2 (5%)`
     - `Nov 20`: `D0=36`, `D1=6 (17%)`, `D2=5 (14%)`, `D3=2 (6%)`
     - `Nov 21`: `D0=43`, `D1=8 (19%)`, `D2=7 (16%)`, `D3=4 (9%)`
     - `Nov 22`: `D0=24`, `D1=2 (8%)`, `D2=1 (4%)`, `D3=2 (8%)`
     - `Nov 23`: `D0=3` (`D1=0`), `Nov 24`: `D0=2` (`D1=0`), `Nov 25`: `D0=4`, `D1=1 (25%)`

2. **`node tools/growth-kpi.js --source=google`:**
   - `130` Real-Geo DAU (`88` new), `352` sess, `2,709.8` mins, GA4 Ad = `₹71.87` (`$0.77`), Est. AdMob = `₹82.66` (`₹11.81/day`), Tier-1 `9u / 8 new / ₹58.13 (80.9%)`, top US device `B160V = ₹36.99` (`51.5%`).
   - `V42-03` Offer Gate (`--source=google`): `offer_tap 0u / offer_shown 5u` (`0.0%`, `n=5`), `purchase_result = 0`.

3. **`node tools/growth-kpi.js --source=BlockBloom-Tier1-EN`:**
   - `25` Real-Geo DAU (`22` new), `45` sess, `152.3` mins, GA4 Ad = `₹40.08` (`$0.43`), Est. AdMob = `₹46.09` (`₹6.58/day`), top US device `B160V = ₹36.99` (`92.3%`, `n=25`).
   - **Proves `P3` targeting leak:** Tier-1 `6u / 6 new / ₹38.56 (96.2% of rev)` vs Rest of World `21u / 16 new / ₹1.52 (3.8% of rev)` — **`16/22` (`72.7%`, `n=22`)** of new `BlockBloom-Tier1-EN` installs landed outside Tier-1.
   - Campaign cohorts (`Nov 19–24`): `Nov 19` `D0=8` (`D1=0`); `Nov 20` `D0=13`, `D1=2 (15%, n=13)`, `D2=1 (8%)`; `Nov 21` `D0=13`, `D1=2 (15%, n=13)`, `D2=1 (8%)`, `D3=1 (8%)`; `Nov 22` `D0=7`, `D1=0`, `D2=1 (14%)`, `D3=1 (14%)`; `Nov 23` `D0=1`; `Nov 24` `D0=1`. Combined `Nov 19–22` `D1 = 4/41` (`9.8%`, `n=41`).

4. **`node tools/ga4-new-user-devices.js --start 2026-11-20 --source=google/cpc`:**
   - `first_open: 114 total | 114 human | 0 robot / no-geo` (`10` Tier-1 device rows); `first clear = 75/109 (68.8%, n=109)`, `tutorial = 82/109 (75.2%, n=109)`, `game over = 45`, `first-session hook = 0`, `offer tap = 0`, `purchase_result = 0`.

---

## 3. `E-1` Interstitial Pacing & `TestLab` Audit (Report-Only; `release/vc44` Runtime Unchanged)

### A. Code Trace (`BlockBloom/.../viewmodel/GameViewModel.kt` & `TestLab.kt`)
1. **False `interstitial_skipped(reason = "rewarded_run")` on Adventure exit (`L799` + `L1715` + `L1056`):**
   - `startLevel()` (`L799`) sets `canRevive = false` (`// levels are pass/fail — no ad-revive`).
   - `maybeInterstitialThen()` (`L1715`) checks `val rewardedWatchedInRun = !_state.value.canRevive || _state.value.doubledThisGame`.
   - When a player exits Adventure via `goHome()` (`L1056`), `!canRevive` evaluates `true`, so `maybeInterstitialThen()` suppresses the ad and logs `interstitial_skipped(reason = "rewarded_run")` **even when zero rewarded ads were watched**.
2. **`rewardedWatchedThisRun` already exists (`L334`, `L705`, `L775`, `L1657`, `L1681`) but is ignored at `L1715`:**
   - `rewardedWatchedThisRun` tracks all rewarded ad placements (`revive`, `double_coins`, `out_of_coins`, `free_coins`), yet `L1715` tests `!canRevive || doubledThisGame` instead of `rewardedWatchedThisRun`.
   - Consequence: both false skips in Adventure (`canRevive == false`) AND an inverted leak in Classic where an `out_of_coins` rewarded ad still allows a post-game exit interstitial in the same run.
3. **Zero interstitial transitions between Adventure levels (`L897–928`):**
   - `retryLevel()` (`L897–901`), `nextLevel()` (`L904–910`), and `exitLevel()` (`L913–928`) never invoke `maybeInterstitialThen()`.
4. **Unlogged early returns & countdown tuning (`L331`, `L1722–1725`, `L1736`):**
   - `interstitialCountdown` starts at `2` (`L331`), resets to `adsConfig.interstitialInterval()` (`4` in Remote Config) only after an interstitial shows (`L1736`), and early returns for `gamesPlayed <= 2` or `countdown > 0` (`L1722–1725`) do not emit `interstitial_skipped` telemetry.
5. **Physical Play Crawler / Lab Device Not Filtered by `TestLab.kt` (`1.19.0` Live Proof):**
   - `TestLab.kt` checks `Settings.System` `"firebase.test.lab" == "true"`.
   - In live `vc44` (`1.19.0`) telemetry on `2026-11-27`, `OnePlus8Pro` (`countryId = ""`, Play crawler/lab phone) still reported to GA4 (`firebase.test.lab` unset on this physical crawler) and logged **`7` `interstitial_skipped` events: `4` `not_loaded` + `3` `reason = "rewarded_run"`**, directly proving bug `#1` above (`L799 + L1715`) in live `1.19.0` production.

### B. Clean Human Telemetry (`Nov 22–27`, Debug & Lab Devices Excluded)
- `ad_requested` (interstitial): **`23`** (`6 + 5` users)
- `ad_loaded` (interstitial): **`21`** (`91.3%`, `n=23`; `2` failed to load)
- `interstitial_shown`: **`12`** across **`3–4` users** (`57.1%` of loaded, `n=21`; `1.17.0`: `7` across `3` users [`SM-S928U: 4`, `SM-A045F: 2`, `SM-A346N: 1`]; `1.16.0`: `5` on `SM-S928U`)
- Denominator: `105` human `1.16.0 + 1.17.0` `game_over`s (`66 + 39`) + `1` `level_complete` (`n=106` run ends) -> `12/106` (`11.3%`, `n=106`) interstitial rate overall because `E1` splits traffic `50/50` and RC `interstitialInterval = 4`.
- Human `interstitial_skipped` events: **`0`** observed (`n=106`). *(Explained by humans mostly playing Classic on `1.16.0/1.17.0` where silent early-returns `L1722–1725` don't emit `interstitial_skipped`.)*

### C. Recommendation Queued for `vc45` (`18 Dec` Slot / January — NOT Applied to `vc44`)
1. Replace `val rewardedWatchedInRun = !_state.value.canRevive || _state.value.doubledThisGame` at `GameViewModel.kt:1715` with `rewardedWatchedThisRun` (eliminate false `rewarded_run` skip on Adventure `goHome()` AND honor `out_of_coins` rewarded opt-ins).
2. Decide `E1` winner on Dec 3 (`12-10k-month-plan.md` `P10`); only after `vc44` retention & `E1` read are settled, decide whether `nextLevel()` / `retryLevel()` transitions should step `interstitialCountdown` with a generous cap (e.g., never on level 1–3 onboarding or after any rewarded ad).
3. Keep GA4 geo/device filters (`growth-kpi.js`, `ga4-new-user-devices.js`) active permanently as defense-in-depth alongside `TestLab.kt` because physical Play crawler devices (`OnePlus8Pro` `countryId=""`) do not set `firebase.test.lab = "true"`.

---

## 4. Play Store Review Flow Root-Cause Audit (`2026-11-29 11:45 IST` — Queued for `vc46` Tonight)

### A. Live GA4 Funnel Proof (`Nov 15–29` & `Nov 24–29`, Property `555700046`)
- **`1.15.0` / `1.15.1` (pre-`vc40`):** `review_prompt` fired `46` (`22u` on `344` `game_over`) & `45` (`30u` on `171` `game_over`).
- **After `V40-8` (`Nov 24–29` across `1.16.0` + `1.17.0` + `1.18.0` + `1.19.0` + `1.19.1`):**
  - `1.17.0` (`135` `game_over`s / `47` `session_start` users / `594` `positive_moment`s / `1` `level_complete`): **ONLY `1` automatic `review_prompt(action="requested")` + `1` `flow_done` on `1` user (`24117RN76G` `PS`)**, plus `5` manual `direct_tap` clicks (`RMX3363 RU` `2`, `SM-A346N KR` `2`, `24117RN76G PS` `1`).
  - `1.19.0` (`24` sessions, `6` `game_over`, `19` `positive_moment`): **`0` `review_prompt` events**.
  - `1.16.0` (`40` `game_over`, `191` `positive_moment`): `5` legacy `(not set)` events (`3u`), `0` `requested`.

### B. Exact `6` Code & UX Root Causes (`BlockBloom`)
1. **`1500ms` Race Burns 30-Day Lockout Before Play Sheet Launches (`GameViewModel.kt:1549-1572`):** `markPromptShownToday()` locks out **`30` days** (`ReviewRules.MIN_DAYS_BETWEEN_PROMPTS = 30L`) **before** `Handler.postDelayed(..., 1500L)` checks `&& _state.value.isGameOver`. Tapping `Next Level`, `Retry`, `Play Again`, or `Home` within `1.5s` flips `isGameOver = false`, so `launchInAppReview` never runs while the player is silenced for 30 days.
2. **Impossible Classic Trigger (`ReviewRules.kt:54-58` + `GameViewModel.kt:1483-1545`):** Requires Game Over (`!isFirstGameOver`, `prefs.gamesPlayed > 1`, `score > previousBest && previousBest > 0`) AND `!rewardedWatchedThisRun && !interstitialShownThisRun`. Beating a high score mid-run (`positiveMoment("new_best")` at `L1390`) then watching a Revive/Rewarded ad later in that same run **retroactively disqualifies** the review prompt at Game Over (`80%` of new Tier-1 users also quit before `first_game_over`).
3. **Adventure & Daily Challenge Blocked Until `sessionCount >= 3` (`ReviewRules.kt:24, 60-64`):** New players clearing Adventure levels (`L888-893`) or Daily Challenge (`L2700`) in Sessions `1–2` are hard-blocked.
4. **`goHome()` Never Evaluates Daily Challenge Win (`GameViewModel.kt:2700` vs `goHome`):** Winning a Daily Challenge sets `challengeWonThisRun = true` and shows a toast; unless the player fills the board to Game Over, exiting Home never invokes `checkReviewPromptOnGameOver`.
5. **`fallbackToStore = false` + Silent Play Quota Drop (`ReviewPrompter.kt:90-118`, `GameViewModel.kt:1561`):** When Play In-App Review silently suppresses its bottom sheet (OS quota / OEM store / no UI guarantee), `fallbackToStore = false` shows nothing and burns the 30-day cooldown anyway, plus Play's in-app sheet yields fewer written Play comments than explicit store links (`direct_tap = 5` on `1.17.0`).
6. **`SettingsScreen.kt:184-196` Bypasses `openRateStore()` (`GameViewModel.kt:2473`):** Settings `"Rate Block Bloom"` fires raw Intent directly without `markRated()` or `Analytics.REVIEW_PROMPT(action="direct_tap", where="settings")`.

> **Design Gate:** Queued under **`## Review Wanted`** in [`journal/2026-11-29.md`](../../journal/2026-11-29.md) for **Claude** review today before coding **`vc46` tonight** (keeping strict compliance with Play policy: no star/opinion-gating and no incentivized ratings).
