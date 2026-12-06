# AW EagleCraft Studio — Master Bug List (Permanent Stacking Archive · Both Apps)

> **MANDATORY STUDIO RULE (`GEMINI.md` Law 7):** Every bug, defect, and major incident ever discovered in **Block Bloom** or **Arrow Bloom** stacks permanently here and is **never deleted**.
> * **Before ANY development change:** Check [`active-bug-list.md`](active-bug-list.md), this file (`bug-list.md`), and the target app's `MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`.
> * **Sync rule:** Keep synchronized 1-to-1 with [`BlockBloom/bug-list.md`](../BlockBloom/bug-list.md) and [`ArrowBloom/bug-list.md`](../ArrowBloom/bug-list.md).

---

## 🎮 Block Bloom (`com.aweagle.blockbloom`) — All Bugs

| Bug ID | Status | Severity | Discovered | Resolved In | Summary & Exact Location / Fix |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **`BB-BUG-01`** | **CODE FIXED (`vc50 20%` — Awaiting 24–48h Gate 4)** | **P0** | 2026-12-05 | Code `vc50`; Live Gate 4 pending | **Eager Video Preload Waste (`82.5%` Unshown Rewarded — *Incident #002*):** `vc50 (1.20.4)` added `AdPreloadRules.kt`, removed `resume`/`game_start`/`home`/`after_show` blind preloads, added `warmUpSdk()` + `isShowingFullScreenAd` + `8s` timeout; Play `internal 100%` & `production 20%` committed. |
| **`BB-BUG-02`** | **DEFERRED (`Dec 6` · `W11`)** | **P3** | 2026-12-05 | Deferred (`W11` Trigger) | **Mediation Adapters Unmapped in AdMob Console:** Audited live Dec 5 (`a754e55c`: `8407768586`, `5755580874`, `7054059749` run `AdMob Network` only). Deferred `Dec 6` (`W11`): re-open only on `<30%` non-T1 reach & `<50%` banner match (`W10`) or DAU `> 300`. |
| **`BB-BUG-03`** | **CODE FIXED (`vc50 20%` — Awaiting Gate 4)** | **P1** | 2026-12-01 (re-audited 12-05) | Partial `vc48`; Full code `vc50` | **Türkiye / Low-Fill Banner `NO_FILL` Churn (*Incident #003*):** `vc50` upgrades `BannerRules.kt`, `PersistentBannerManager.kt`, & `GamePrefs.kt` to exponential backoff (`30m -> 2h -> 6h` capped) persisting until `onLoaded()`. |
| **`BB-BUG-04`** | **CODE FIXED (`vc50 20%` — Awaiting Gate 4)** | **P1** | 2026-12-05 | Code `vc50` | **Full-Screen `CTR > 100%` Multi-Click Spikes:** `vc50` adds `tryAcquireFullScreenShow()` lock, `enabled = !adLoading` across all Rewarded CTAs (`HomeScreen`, `ShopScreen`, `Dialogs.kt`), and `adLoading` guard in `runRewarded()`. |
| **`BB-BUG-05`** | **CODE FIXED (`vc50 20%` — Awaiting Gate 4)** | **P2** | 2026-12-05 | Code `vc50` | **Stale `"No interstitials, ever"` Shop Copy:** `vc50` replaced `no_interstitials_ever` & hardcoded `RemoveAdsHeroBanner` subtitle with localized `no_forced_ads_desc` across all `7` locales. |
| **`BB-BUG-06`** | **OPEN (Measure on `vc50` · `W10`)** | **P1** | 2026-12-05 (`19:42 IST`) | Partial `vc50`; `W2` E1 Stopped; `W10` Dec 11–13 | **Only `16.28%` (`102/602`) of Active Users See Ads:** **`W2` Done (`Dec 6`):** Stopped `E1` (`abt_1`, `183u`: `94u` `$1.24` `20%` ret vs `89u` `$3.85` `17%` ret `P=0.193`) keeping `ads_interstitial_enabled = false` (`RC v13`); `E1b` queued Jan on `>=1.20.4`. Measure `vc50` (`100%`) ad reach in `W10` (`Dec 8–10` BigQuery). |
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
| **`AB-BUG-05`** | **OPEN** | **P2** | 2026-12-06 | Pending (`feat/v1.1`) | **Hardcoded Compose UI Strings, Missing Settings `ToastHost` & Small Touch Targets:** Hardcoded `"Level..."` (`HomeScreen.kt#L150`), `"Tier"` / `ym.month.name` / `"M..S"` / `"Coins"` / `"Hints"` & unused `accent` (`HubScreens.kt`), `ToastHost` omitted when `Screen.SETTINGS` active (`MainActivity.kt#L110`), `<48.dp` Calendar/Chest cells. |
| **`AB-BUG-01`** | **CODE FIXED (Pending `1.1.0` Release)** | **P0** | 2026-12-05 | Code `feat/v1.1` + Alpha mirror | **Inherited Eager Video Preload Waste & Flat Banner Cooldown (*Incident #AB-002*):** Added `AdPreloadRules` (JIT triggers), removed `game_start`/`resume_board`/`after_show`, added `isShowingFullScreenAd` + `!adBusy` CTAs, and exponential `BannerRules` (`30m -> 2h -> 6h`). |
| **`AB-BUG-02`** | **OPEN (UNLOCKED FOR CLAUDE SPRINT)** | **P1** | 2026-12-05 | Pending (`09-CLAUDE-HANDOFF-CHECKLIST.md §E`) | **UI Interactivity & Whole-App UX Overhaul (`1.0.1 vc5`):** Owner feedback (*"UI doesn't look much interactive"*) + Dec 6 UI audit; blueprint & `WP-1..WP-5` handed off to Claude on `feat/v1.1` (protecting `1.0.1 vc5` Alpha gate). |
| **`AB-BUG-03`** | **PARTIAL (`Translations/Lint` Fixed)** | **P1** | 2026-12-05 | i18n/Lint Dec 5; Pending `1.1.0 vc6+` | **`1.1.0` Pre-Launch Parity:** Translated all `107` missing `v1.1` keys across `6` locales (`186/186` parity via `AllStringsTranslatedTest`) and fixed `[MissingPermission]` Lint errors in `ReviewAndNotif.kt` (`lintRelease` = `0` errors). Remaining: `vc6+`, live AdMob IDs, `arrow-bloom` `google-services.json`, `REMINDER_OPENED` + `InstallReferrer`, Data Safety / Ads / `AD_ID` / IAP / `arrow-bloom-privacy.html`. |
| **`AB-BUG-04`** | **OPEN** | **P1** | 2026-12-05 | Pending (`~Dec 12` Prod) | **Missing Play Store Media & Android 15/16 Warnings:** `0` 7"/10" tablet screenshots, `0` promo video, `3` non-blocking Android 15/16 advisories (`vc4`). |
| **`AB-BUG-R03`** | **[FIXED]** | **P0** | 2026-12-05 | **`1.0.1 (vc5)`** (`99c8353`) | **Closed-Testing Policy Conflict on New Engagement Update (*Incident #AB-001*):** Shipped pure offline `2,000+`-level `1.0.1 vc5` (`VIBRATE`-only, `ADS_ENABLED=false`, `0` SDKs) keeping Closed Alpha `7/14`d & Data Safety clean. |
| **`AB-BUG-R02`** | **[FIXED]** | **P1** | 2026-11-25 | **Play Store API** | **Play Short Description `"free"` Claim & `ja-JP`/`ko-KR` `\uFFFD` Mojibake:** Fixed via `tools/play-listings-set-multi.js` (`HTTP 200`). |
| **`AB-BUG-R01`** | **[FIXED]** | **P1** | 2026-10-20 | **`1.0.0 (vc2–vc4)`** (`365d71a`) | **Build 1 Mechanics Overhaul + Draft-Overwrites-Live Safeguard:** Upgraded to winding path arrows, `5` stars, shapes, slim stroke proportions (`vc4`), and `tools/play-stage-draft.js` live-release guard. |
