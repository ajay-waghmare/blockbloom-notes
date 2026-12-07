# AW EagleCraft Studio — Active Bug List (Block Bloom & Arrow Bloom · Unfixed Only)

> **MANDATORY STUDIO RULE (`GEMINI.md` Law 7):** Every prompt, chat, and AI assistant (Gemini, Claude, Codex, Antigravity) **MUST** read this file, [`bug-list.md`](bug-list.md), and the target app's `MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md` **before** making any code or Play Console change for either **Block Bloom** or **Arrow Bloom**.
> * **Strictly Unfixed Only:** When a bug is fixed and verified, **remove** it from here (and from the app's `active-bug-list.md`) and mark **`[FIXED in vcNN]`** permanently in [`bug-list.md`](bug-list.md) & the app's `bug-list.md`.

---

## 🎮 Part 1: Block Bloom (`com.aweagle.blockbloom` · Live `vc50 20%` + `vc49 80%`)

| Bug ID | Severity | Area | Summary, Proof & Exact Fix |
| :--- | :---: | :--- | :--- |
| **`BB-BUG-01`** | **P0 (Awaiting 24–48h Gate 4)** | Monetization / Video Preload Waste (*Incident #002*) | **[CODE FIXED & DEPLOYED IN `vc50` (`20%` Prod, `100%` Internal) Dec 5]** Added `AdPreloadRules.kt` (`>=60%` board danger + intent triggers), removed `resume`/`game_start`/`home`/`after_show` blind preloads, added `warmUpSdk()` + `isShowingFullScreenAd` lock + `8s` timeout. **Remains open ONLY until `24–48h` `vc46-verify`/AdMob telemetry confirms `0` crashes & higher show rate -> promote `100%`.** |
| **`BB-BUG-02`** | **P3 (Deferred Dec 6 · Trigger in W11)** | AdMob Console Mediation | **Deferred (`Dec 6`, `W11`):** AdMob Network alone suffices for ~40 daily viewers (`a754e55c`: `8407768586`, `5755580874`, `7054059749` run AdMob only; `Unity` active/`0` mapped, `Mintegral` rejected Nov 29, `Liftoff` unactivated). **Re-open only if** `W10` shows `<30%` non-T1 reach & `<50%` banner match OR DAU `> 300`, adding 1 `16 KB`-clean partner/release. |
| **`BB-BUG-03`** | **P1 (Awaiting Gate 4)** | Banner `NO_FILL` Churn (*Incident #003*) | **[CODE FIXED & DEPLOYED IN `vc50` Dec 5]** Upgraded `BannerRules.kt`, `PersistentBannerManager.kt`, & `GamePrefs.kt` to exponential cooldown (`30m -> 2h -> 6h` capped) persisting across restarts until `onLoaded()`. Monitor `Türkiye` `Dec 6–7` AdMob requests once `vc50` scales. |
| **`BB-BUG-04`** | **P1 (Awaiting Gate 4)** | Full-Screen `CTR > 100%` | **[CODE FIXED & DEPLOYED IN `vc50` Dec 5]** Added `tryAcquireFullScreenShow()` (`120s` stale guard), `enabled = !adLoading` across all Rewarded CTAs (`HomeScreen`, `ShopScreen`, `Dialogs.kt`), and `adLoading` guard inside `runRewarded()`. Watch Invalid Traffic/CTR. |
| **`BB-BUG-05`** | **P2 (Awaiting Gate 4)** | Shop Copy vs `E1` | **[CODE FIXED & DEPLOYED IN `vc50` Dec 5]** Replaced `no_interstitials_ever` & hardcoded `RemoveAdsHeroBanner` subtitle with localized `no_forced_ads_desc` (*"No banners or interstitials. Bonus videos stay optional."*) across all `7` locales (`de/es/ja/ko/pt-rBR/tr/values`). |
| **`BB-BUG-06`** | **P1 (Measure on `vc50` · `W10`)** | Zero-Ad Users (`83.7%` Unmonetized AU) | **`W2` Done (`Dec 6 12:13 IST`):** `E1` (`abt_1`, `183u`: Baseline `94u` `20%` ret `$1.24` vs Variant A `89u` `17%` ret `$3.85` `P=0.193`) **STOPPED keeping Baseline (`ads_interstitial_enabled = false`, RC `v13`, 0 conditions)** — avoided `vc49` `BB-BUG-04` IVT risk; `E1b` re-test queued Jan on `>=1.20.4`. Measure `vc50` ad reach via BigQuery (`W10`, `Dec 8–10`, target `>= 60%` T1 & `>= 45%` overall). |

*App file:* [`BlockBloom/active-bug-list.md`](../BlockBloom/active-bug-list.md) · *Incidents & Checklist:* [`BlockBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`](../BlockBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md)

---

## 🏹 Part 2: Arrow Bloom (`com.aweagle.arrowbloom` · Internal Live `1.0.2 vc6` / Closed Alpha `1.0.1 vc5` / Staged `feat/v1.1` `S1–S8` @ `f9cda74`)

| Bug ID | Severity | Target | Summary, Proof & Exact Fix |
| :--- | :---: | :---: | :--- |
| **`AB-BUG-01`** | **P0 (Awaiting `1.1.0` Prod)** | **`1.1.0 (vc7+)`** (`feat/v1.1-engagement-upgrade`) | **[CODE FIXED Dec 5 (`86c37cb`) + pure rules mirrored to `release/2026-10-20-line-arrows`]** Implemented `AdPreloadRules.kt` (`near_fail`, `near_win`, `low_hints`, `need_hints`, `lucky_chest`, `shop_open`, `calendar_open`, `quest_claim`), removed `game_start`/`resume_board`/`after_show`, added `isShowingFullScreenAd` + `!adBusy` CTAs, and exponential `BannerRules` (`30m -> 2h -> 6h`). Remains until `1.1.0 (vc7+)` ships post-`~Dec 12`. |
| **`AB-BUG-02`** | **P1 (Internal Live `1.0.2 vc6`; Pending Emulator & Prod)** | **`internal` `1.0.2 (6)` & `feat/v1.1` @ `f9cda74`** | **UI Interactivity & Whole-App UX Overhaul (`S1–S8` Shipped to Internal Track Dec 7):** Offline-safe `S1–S8` preview **`1.0.2 (6)`** (`internal/v1.0.2-vc6` `0f429ae`) is **`completed`** on Play **`internal`** (`edit 13145757902643737491`, `3,995,548` B AAB, `158` pass/`1` skip, `lintRelease` `0` err, `0 .so`, `VIBRATE`-only; `alpha` `1.0.1 vc5` untouched). Remaining: Claude live AVD/Compose UI checklist (`arrowbloom-notes/specs-1.1.0/reviews/S2..S8-self-check.md`), voice sample choice (`sample-{a,b,c}.ogg`), and `1.1.0 vc7+` live Gate 4. |
| **`AB-BUG-03`** | **P1 (Pre-Launch)** | **`1.1.0 (vc7+)`** (`feat/v1.1-engagement-upgrade`) | **[All `S1–S8` Translations, `0`-Error Lint & `REMINDER_OPENED` (`S6`) Fixed Dec 5–7]** Remaining pre-release: `versionCode >= 7` (`vc6` used by `1.0.2` on `internal`), swap sample AdMob IDs, add `arrow-bloom` `google-services.json`, wire `InstallReferrer`, update Play Data Safety / Ads / `AD_ID` / IAP SKUs / `arrow-bloom-privacy.html`. |
| **`AB-BUG-04`** | **P1 (Store Gate)** | **Before `~Dec 12` Prod** | **`S8` (`f9cda74`) & `1.0.2 (6)` removed `AndroidManifest` `portrait` lock (`OrientationRule` runtime on `sw<600`) & audited `dexdump` (`0` custom deprecated bar-color calls).** Remaining: `1.1.0` tablet media captures & Play Console advisory check after `vc7+` upload. |
| **`AB-BUG-05`** | **P2 (`FIXED on internal vc6` & `feat/v1.1`)** | **Alpha `1.0.1 vc5` / Prod `1.1.0 (vc7+)`** | **[FIXED offline on `internal 1.0.2 (6)` (`0f429ae`) & `feat/v1.1` (`f9cda74`)]** Localized all hardcoded strings across `7` locales (`check-spec-strings.js` `S1–S8` pass + `AllStringsTranslatedTest`), global `GlobalToastHost` visible over `SettingsScreen` & rail-aware, and `48 dp+` touch targets (`56 dp` expanded Calendar cells). Only Alpha `1.0.1 vc5` untouched until `1.1.0`. |

*App file:* [`ArrowBloom/active-bug-list.md`](../ArrowBloom/active-bug-list.md) · *Incidents & Checklist:* [`ArrowBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`](../ArrowBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md)
