# AW EagleCraft Studio — Active Bug List (Block Bloom & Arrow Bloom · Unfixed Only)

> **MANDATORY STUDIO RULE (`GEMINI.md` Law 7):** Every prompt, chat, and AI assistant (Gemini, Claude, Codex, Antigravity) **MUST** read this file, [`bug-list.md`](bug-list.md), and the target app's `MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md` **before** making any code or Play Console change for either **Block Bloom** or **Arrow Bloom**.
> * **Strictly Unfixed Only:** When a bug is fixed and verified, **remove** it from here (and from the app's `active-bug-list.md`) and mark **`[FIXED in vcNN]`** permanently in [`bug-list.md`](bug-list.md) & the app's `bug-list.md`.

---

## 🎮 Part 1: Block Bloom (`com.aweagle.blockbloom` · Live `vc50 20%` + `vc49 80%`)

| Bug ID | Severity | Area | Summary, Proof & Exact Fix |
| :--- | :---: | :--- | :--- |
| **`BB-BUG-01`** | **P0 (Awaiting 24–48h Gate 4)** | Monetization / Video Preload Waste (*Incident #002*) | **[CODE FIXED & DEPLOYED IN `vc50` (`20%` Prod, `100%` Internal) Dec 5]** Added `AdPreloadRules.kt` (`>=60%` board danger + intent triggers), removed `resume`/`game_start`/`home`/`after_show` blind preloads, added `warmUpSdk()` + `isShowingFullScreenAd` lock + `8s` timeout. **Remains open ONLY until `24–48h` `vc46-verify`/AdMob telemetry confirms `0` crashes & higher show rate -> promote `100%`.** |
| **`BB-BUG-02`** | **P1 (Console / External Partner)** | AdMob Console Mediation | **Live Console Audited Dec 5 (`a754e55c`):** All `3` mediation groups (`8407768586`, `5755580874`, `7054059749`) run `AdMob Network` only. `Mintegral` (portal rejected Nov 29), `Liftoff Monetize` (not activated Dec 2), and `Unity Ads` show `Active partnership` with **`0` Block Bloom ad unit mappings**; `Meta` & `Moloco` not yet added in Bidding. **Next:** Supply external partner App/Placement IDs in AdMob Mediation as DAU scales. |
| **`BB-BUG-03`** | **P1 (Awaiting Gate 4)** | Banner `NO_FILL` Churn (*Incident #003*) | **[CODE FIXED & DEPLOYED IN `vc50` Dec 5]** Upgraded `BannerRules.kt`, `PersistentBannerManager.kt`, & `GamePrefs.kt` to exponential cooldown (`30m -> 2h -> 6h` capped) persisting across restarts until `onLoaded()`. Monitor `Türkiye` `Dec 6–7` AdMob requests once `vc50` scales. |
| **`BB-BUG-04`** | **P1 (Awaiting Gate 4)** | Full-Screen `CTR > 100%` | **[CODE FIXED & DEPLOYED IN `vc50` Dec 5]** Added `tryAcquireFullScreenShow()` (`120s` stale guard), `enabled = !adLoading` across all Rewarded CTAs (`HomeScreen`, `ShopScreen`, `Dialogs.kt`), and `adLoading` guard inside `runRewarded()`. Watch Invalid Traffic/CTR. |
| **`BB-BUG-05`** | **P2 (Awaiting Gate 4)** | Shop Copy vs `E1` | **[CODE FIXED & DEPLOYED IN `vc50` Dec 5]** Replaced `no_interstitials_ever` & hardcoded `RemoveAdsHeroBanner` subtitle with localized `no_forced_ads_desc` (*"No banners or interstitials. Bonus videos stay optional."*) across all `7` locales (`de/es/ja/ko/pt-rBR/tr/values`). |
| **`BB-BUG-06`** | **P1 (Major)** | Zero-Ad Users (`83.7%` Unmonetized AU) | `admob-report (1).csv`: only **`16.28%` (`102/602`) AU** & **`22.47%` (`9.9/39.5`) DAU** see any ad (`$0.010` ARPDAU vs `$0.0395` ARPDAV). `vc50` relaxes FTUE Banner lock immediately after Level 1/Game Over #1 + keeps CTAs visible via `shouldShowRewarded`; **re-evaluate alongside `Sun Dec 6` `E1` verdict.** |

*App file:* [`BlockBloom/active-bug-list.md`](../BlockBloom/active-bug-list.md) · *Incidents & Checklist:* [`BlockBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`](../BlockBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md)

---

## 🏹 Part 2: Arrow Bloom (`com.aweagle.arrowbloom` · Closed Alpha `1.0.1 vc5` / Target `1.1.0 vc6+`)

| Bug ID | Severity | Target | Summary, Proof & Exact Fix |
| :--- | :---: | :---: | :--- |
| **`AB-BUG-01`** | **P0 (Awaiting `1.1.0` Prod)** | **`1.1.0 (vc6+)`** (`feat/v1.1-engagement-upgrade`) | **[CODE FIXED Dec 5 (`86c37cb`) + pure rules mirrored to `release/2026-10-20-line-arrows`]** Implemented `AdPreloadRules.kt` (`near_fail`, `near_win`, `low_hints`, `need_hints`, `lucky_chest`, `shop_open`, `calendar_open`, `quest_claim`), removed `game_start`/`resume_board`/`after_show`, added `isShowingFullScreenAd` + `!adBusy` CTAs, and exponential `BannerRules` (`30m -> 2h -> 6h`). Remains until `1.1.0 (vc6+)` ships post-`~Dec 12`. |
| **`AB-BUG-02`** | **P1 (UX — ON HOLD)** | **TBD (Ajay Trigger)** | **UI Interactivity Gap:** Ajay tested `1.0.1 (5)` (`Dec 5 16:59 IST`): *"UI doesn't look much interactive, we have to work on UI but not now — Later i will tell you."* Hold until Ajay triggers UI polish sprint. |
| **`AB-BUG-03`** | **P1 (Pre-Launch)** | **`1.1.0 (vc6+)`** (`feat/v1.1-engagement-upgrade`) | **[Translations (`107` keys x `6` locales = `186/186` via `AllStringsTranslatedTest`) & `ReviewAndNotif.kt` Lint `[MissingPermission]` FIXED Dec 5 (`0` Lint errors)]** Remaining: bump `versionCode >= 6`, swap sample AdMob IDs, add `arrow-bloom` `google-services.json`, wire `REMINDER_OPENED` + `InstallReferrer`, update Play Data Safety / Ads / `AD_ID` / IAP SKUs / `arrow-bloom-privacy.html`. |
| **`AB-BUG-04`** | **P1 (Store Gate)** | **Before `~Dec 12` Prod** | **Missing Store Media:** `0` 7" & `0` 10" tablet screenshots, `0` promo video, and `3` non-blocking Android 15/16 advisories (`vc4`). Generate tablet media before **Apply for production**. |

*App file:* [`ArrowBloom/active-bug-list.md`](../ArrowBloom/active-bug-list.md) · *Incidents & Checklist:* [`ArrowBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`](../ArrowBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md)
