# AW EagleCraft Studio — Active Bug List (Block Bloom & Arrow Bloom · Unfixed Only)

> **MANDATORY STUDIO RULE (`GEMINI.md` Law 7):** Every prompt, chat, and AI assistant (Gemini, Claude, Codex, Antigravity) **MUST** read this file, [`bug-list.md`](bug-list.md), and the target app's `MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md` **before** making any code or Play Console change for either **Block Bloom** or **Arrow Bloom**.
> * **Strictly Unfixed Only:** When a bug is fixed and verified, **remove** it from here (and from the app's `active-bug-list.md`) and mark **`[FIXED in vcNN]`** permanently in [`bug-list.md`](bug-list.md) & the app's `bug-list.md`.

---

## 🎮 Part 1: Block Bloom (`com.aweagle.blockbloom` · Live `vc49` / Target `vc50`)

| Bug ID | Severity | Area | Summary, Proof & Exact Fix |
| :--- | :---: | :--- | :--- |
| **`BB-BUG-01`** | **P0 (Major Blocker)** | Monetization / Video Preload Waste (*Incident #002*) | **`82.5%` Unshown Rewarded Ads:** `AdMobAdHost.kt#L137-L142, L200-L203, L414, L433, L473, L489` + `GameViewModel.kt#L874, L949, L1214, L1251` preload blindly on `resume`/`Home`/`game_start`/`after_show` → `1,071 / 1,298` matched Rewarded (`128` US `\$98.75` matches) & `192 / 237` Interstitials wasted unseen; `Moloco` `12.5%` & `Unity` `13.9%` show. **Fix:** Preload only on high intent; keep `12s` fallback. |
| **`BB-BUG-02`** | **P1 (Major)** | AdMob Console Mediation | `Vungle`, `Mintegral`, & `Meta` SDKs compiled (`app/build.gradle.kts#L223-L227`), yet `100%` CSV rows are `AdMob Network` only (`0` mapped SDK mediation groups in AdMob Console). **Fix:** Map Mintegral & Meta Bidding in AdMob Console; avoid initializing unmapped adapters. |
| **`BB-BUG-03`** | **P1 (Major)** | Banner `NO_FILL` Churn (*Incident #003*) | Post-`vc48`, Türkiye Banner still logged `186` req (`Dec 3`, `4.3%`) & `112` req (`Dec 4`, `8.0%`) because `PersistentBannerManager.kt#L103-L115` resets cooldown after fixed `30m` & legacy `1.19.x` clients lack cooldown. **Fix:** Exponential backoff (`30m -> 2h -> 6h`) + client upgrade nudge. |
| **`BB-BUG-04`** | **P1 (Watch)** | Full-Screen `CTR > 100%` | `2026-11-19` Brazil Rewarded `5` impr / `23` clicks (`460%`), France `200%`, KR Int `200%`, IN Int `166.7%`. **Fix:** Lock `adBusy` immediately on CTA tap + watch Invalid Traffic. |
| **`BB-BUG-05`** | **P2 (Copy)** | Shop Copy vs `E1` | [`ShopScreen.kt#L288`](../BlockBloom/app/src/main/java/com/aweagle/blockbloom/ui/screens/ShopScreen.kt#L288) says `"No interstitials, ever"` while `E1` serves Interstitials (`$1.07` in CSV). **Fix:** Align copy across `7` locales to final `E1` decision. |
| **`BB-BUG-06`** | **P1 (Major)** | Zero-Ad Users (`83.7%` Unmonetized AU) | `admob-report (1).csv`: only **`16.28%` (`102/602`) AU** & **`22.47%` (`9.9/39.5`) DAU** see any ad (`$0.010` ARPDAU vs `$0.0395` ARPDAV) due to `firstGameOverSeen` lock + `bannerEnabled=false` + `E1` `50%` holdout. **Fix:** Finalize `E1` (`Dec 6`) + improve Session-1 Game Over #1 completion. |

*App file:* [`BlockBloom/active-bug-list.md`](../BlockBloom/active-bug-list.md) · *Incidents & Checklist:* [`BlockBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`](../BlockBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md)

---

## 🏹 Part 2: Arrow Bloom (`com.aweagle.arrowbloom` · Closed Alpha `1.0.1 vc5` / Target `1.1.0 vc6+`)

| Bug ID | Severity | Target | Summary, Proof & Exact Fix |
| :--- | :---: | :---: | :--- |
| **`AB-BUG-01`** | **P0 (Pre-Launch Blocker)** | **`1.1.0 (vc6+)`** (`feat/v1.1-engagement-upgrade`) | **Inherited Preload Waste & Flat Banner Cooldown (*Incident #AB-002*):** `feat/v1.1` copied Block Bloom's `preloadRewarded("game_start"/"resume")` (`BB-BUG-01`) & flat Banner backoff (`BB-BUG-03`). **Fix:** Apply intent-only preload, debounced taps, and exponential backoff before `1.1.0` launch. |
| **`AB-BUG-02`** | **P1 (UX — ON HOLD)** | **TBD (Ajay Trigger)** | **UI Interactivity Gap:** Ajay tested `1.0.1 (5)` (`Dec 5 16:59 IST`): *"UI doesn't look much interactive, we have to work on UI but not now — Later i will tell you."* Hold until Ajay triggers UI polish sprint. |
| **`AB-BUG-03`** | **P1 (Pre-Launch)** | **`1.1.0 (vc6+)`** (`feat/v1.1-engagement-upgrade`) | **`1.1.0` Wiring & Translations:** Bump `versionCode >= 6` (`1.0.1` took `vc5`), swap sample AdMob IDs, add `arrow-bloom` Firebase `google-services.json`, wire `REMINDER_OPENED` + `InstallReferrer`, translate new `v1.1` keys (`6` locales, remove `MissingTranslation`), update Play Data Safety / Ads / `AD_ID` / IAP SKUs / `arrow-bloom-privacy.html`. |
| **`AB-BUG-04`** | **P1 (Store Gate)** | **Before `~Dec 12` Prod** | **Missing Store Media:** `0` 7" & `0` 10" tablet screenshots, `0` promo video, and `3` non-blocking Android 15/16 advisories (`LockedOrientationActivity` / edge-to-edge on `vc4`). Generate tablet media before **Apply for production**. |

*App file:* [`ArrowBloom/active-bug-list.md`](../ArrowBloom/active-bug-list.md) · *Incidents & Checklist:* [`ArrowBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md`](../ArrowBloom/MAJOR_ISSUES_AND_GO_LIVE_CHECKLIST.md)
