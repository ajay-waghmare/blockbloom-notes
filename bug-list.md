# AW EagleCraft Studio — Master Bug List (Permanent Stacking Archive · Both Apps)

> **MANDATORY STUDIO RULE (`GEMINI.md` Law 7):** Every bug, defect, and major incident ever discovered in **Block Bloom** or **Arrow Bloom** stacks permanently here and is **never deleted**.
> * **Before ANY development change:** Check [`active-bug-list.md`](active-bug-list.md), this file (`bug-list.md`), and the target app's `MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`.
> * **Sync rule:** Keep synchronized 1-to-1 with [`BlockBloom/bug-list.md`](../BlockBloom/bug-list.md) and [`ArrowBloom/bug-list.md`](../ArrowBloom/bug-list.md).

---

## 🎮 Block Bloom (`com.aweagle.blockbloom`) — All Bugs

| Bug ID | Status | Severity | Discovered | Resolved In | Summary & Exact Location / Fix |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **`BB-BUG-01`** | **OPEN** | **P0** | 2026-12-05 | Pending (`vc50`) | **Eager Video Preload Waste (`82.5%` Unshown Rewarded — *Incident #002*):** `AdMobAdHost.kt#L137-L142, L200-L203, L414, L433, L473, L489` & `GameViewModel.kt#L874, L949, L1214, L1251` wasted `1,071 / 1,298` Rewarded & `192 / 237` Interstitials (`Moloco` `12.5%` & `Unity` `13.9%` show). |
| **`BB-BUG-02`** | **OPEN** | **P1** | 2026-12-05 | Pending (Console) | **Compiled Mediation SDKs Unmapped in AdMob Console:** `Vungle 7.4.0.1`, `Mintegral 16.8.11.0`, `Meta 6.17.0.0` (`app/build.gradle.kts#L223-L227`) initialized cleanly, yet `0` third-party SDK mediation groups active (`100%` `AdMob Network`). |
| **`BB-BUG-03`** | **OPEN** | **P1** | 2026-12-01 (re-audited 12-05) | Partial `vc48`; Full `vc50` | **Türkiye / Low-Fill Banner `NO_FILL` Churn (*Incident #003*):** `Türkiye` `1,925` req (`12.6%` match, `$0.05`; `186` req `Dec 3` at `4.3%`). `vc48` fixed `30m` cooldown resets repeatedly (`PersistentBannerManager.kt#L103-L115`); upgrade to exponential backoff (`30m -> 2h -> 6h`). |
| **`BB-BUG-04`** | **OPEN** | **P1** | 2026-12-05 | Pending (`vc50`) | **Full-Screen `CTR > 100%` Multi-Click Spikes:** `2026-11-19` Brazil Rewarded `5` impr / `23` clicks (`460%`), France `200%`, KR Int `200%`, IN Int `166.7%`. |
| **`BB-BUG-05`** | **OPEN** | **P2** | 2026-12-05 | Pending (`vc50`) | **Stale `"No interstitials, ever"` Shop Copy:** [`ShopScreen.kt#L288`](../BlockBloom/app/src/main/java/com/aweagle/blockbloom/ui/screens/ShopScreen.kt#L288) contradicts live `E1` Interstitials. |
| **`BB-BUG-06`** | **OPEN** | **P1** | 2026-12-05 (`19:42 IST`) | Pending (`E1 Dec 6` + `vc50`) | **Only `16.28%` (`102/602`) of Active Users See Ads:** `admob-report (1).csv` proves `83.7%` zero-ad AU (`22.47%` daily AV rate; `$0.010` ARPDAU vs `$0.0395` ARPDAV) from `firstGameOverSeen` lock + `bannerEnabled=false` + `E1` `50%` holdout. |
| **`BB-BUG-R06`** | **[FIXED]** | **P1** | 2026-12-03 | **`1.20.3 (vc49)`** | **Broken Daily Share Referral Link & Unlogged First Prompt:** Unified `ReferralLink.shareTargetUrl` inside `dailySharePayload()` / Home Daily Share (`hasRef = true`) and logged `TUTORIAL_STEP` `"1_shown"`. |
| **`BB-BUG-R05`** | **[FIXED]** | **P1** | 2026-11-29 / 12-01 | **`1.20.3 (vc49)`** | **`0` Automatic Written Reviews & Dead Reminders (*Incident #004*):** Classic high-score lock, below-fold card (`MAX_SHOWS 2→5`), permanent `markRated`, `review_min_days 14→5`, `WinBack` `StreakFreeze` suppression, missing `BOOT_COMPLETED`/`MY_PACKAGE_REPLACED`, delayed `"news"` channel, and `Settings` blocked-OS toggle. |
| **`BB-BUG-R04`** | **[FIXED]** | **P1** | 2026-11-30 | **`1.20.2 (vc48)`** | **Detached `Banner` Refresh Leak & Card Overlap:** `PersistentBannerManager.resume()` `view.parent == null` guard, initial `30m` `NO_FILL` cooldown, `blockingOverlayOpen` guard on `AuroraHomeRateCard`. |
| **`BB-BUG-R03`** | **[FIXED]** | **P0** | 2026-11-27 | **`1.19.1 (vc45)`** | **16 KB Memory Page Size Violation (*Incident #003*):** Removed `pangle` & `applovin` SDKs (`9` `< NDK r28` `.so` files) → `0` `.so` (`100%` 16 KB compatible). |
| **`BB-BUG-R02`** | **[FIXED]** | **P0** | 2026-11-27 | **`1.19.0 (vc44)`** | **`Unknown Region` / Play Crawler Ad & GA4 Pollution (*Incident #003*):** Fixed via `TestLab.kt` (`0` Unknown Region ad requests `Nov 28–Dec 5`) and `tools/lib/ga4-filters.js`. |
| **`BB-BUG-R01`** | **[FIXED]** | **P0** | 2026-11-20 | **`1.15.1 (vc39)`** | **On-Resume AdMob Class Lock ANR (*Incident #001*):** Decoupled `initStarted` from `isInitialized` callback + `applicationContext` (`0.85%` Play ANR threshold resolved). |

---

## 🏹 Arrow Bloom (`com.aweagle.arrowbloom`) — All Bugs

| Bug ID | Status | Severity | Discovered | Resolved In | Summary & Exact Location / Fix |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **`AB-BUG-01`** | **OPEN** | **P0** | 2026-12-05 | Pending (`1.1.0 vc6+`) | **Inherited Preload Waste & Flat Banner Cooldown (*Incident #AB-002*):** `feat/v1.1` copied Block Bloom's `preloadRewarded("game_start"/"resume")` (`BB-BUG-01`) & flat `30m` Banner backoff (`BB-BUG-03`). |
| **`AB-BUG-02`** | **OPEN (ON HOLD)** | **P1** | 2026-12-05 | On Hold (Ajay) | **UI Interactivity Gap (`1.0.1 vc5`):** Ajay feedback (*"UI doesn't look much interactive — wait until later"*); deferred until Ajay triggers UI overhaul. |
| **`AB-BUG-03`** | **OPEN** | **P1** | 2026-12-05 | Pending (`1.1.0 vc6+`) | **`1.1.0` Pre-Launch Parity:** Bump `versionCode >= 6`, swap sample AdMob IDs, add `arrow-bloom` Firebase `google-services.json`, wire `REMINDER_OPENED` + `InstallReferrer`, translate `v1.1` strings (`6` locales), update Data Safety / Ads / `AD_ID` / IAP / `arrow-bloom-privacy.html`. |
| **`AB-BUG-04`** | **OPEN** | **P1** | 2026-12-05 | Pending (`~Dec 12` Prod) | **Missing Play Store Media & Android 15/16 Warnings:** `0` 7"/10" tablet screenshots, `0` promo video, `3` non-blocking Android 15/16 advisories (`vc4`). |
| **`AB-BUG-R03`** | **[FIXED]** | **P0** | 2026-12-05 | **`1.0.1 (vc5)`** (`99c8353`) | **Closed-Testing Policy Conflict on New Engagement Update (*Incident #AB-001*):** Shipped pure offline `2,000+`-level `1.0.1 vc5` (`VIBRATE`-only, `ADS_ENABLED=false`, `0` SDKs) keeping Closed Alpha `7/14`d & Data Safety clean. |
| **`AB-BUG-R02`** | **[FIXED]** | **P1** | 2026-11-25 | **Play Store API** | **Play Short Description `"free"` Claim & `ja-JP`/`ko-KR` `\uFFFD` Mojibake:** Fixed via `tools/play-listings-set-multi.js` (`HTTP 200`). |
| **`AB-BUG-R01`** | **[FIXED]** | **P1** | 2026-10-20 | **`1.0.0 (vc2–vc4)`** (`365d71a`) | **Build 1 Mechanics Overhaul + Draft-Overwrites-Live Safeguard:** Upgraded to winding path arrows, `5` stars, shapes, slim stroke proportions (`vc4`), and `tools/play-stage-draft.js` live-release guard. |
