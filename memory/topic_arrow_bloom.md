# Topic Memory: Arrow Bloom (App & Operations)

> **Domain:** Mobile Game Development, Testing & Publishing  
> **App Title:** Arrow Bloom – Tap Logic Puzzle  
> **Package Name:** `com.aweagle.arrowbloom`  
> **Play Console App ID:** `4972007048514376994`  
> **Play Console Dashboard:** `https://play.google.com/console/u/0/developers/8701670281323658688/app/4972007048514376994/app-dashboard`  
> **Repository:** `https://github.com/ajay-waghmare/ArrowBloom.git` (`release/2026-10-20-line-arrows` frozen for `1.0.0 vc4` Closed Alpha · **`feat/v1.1-engagement-upgrade`** active for `v1.1` engagement sprint)  
> **Notes Repository:** `https://github.com/ajay-waghmare/arrowbloom-notes.git` (`journal`)  
> **Master `v1.1` Engagement Plan:** [`arrowbloom-notes/06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md`](../../arrowbloom-notes/06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md)  
> **Latest Updated:** 2026-12-05 (`14:40 IST` — **`v1.1` World-Class Engagement Sprint Started on `feat/v1.1-engagement-upgrade` (`vc4` Closed Alpha untouched at ~`8/14` continuous days -> `~Dec 11–12`)**)

---

## 1. Google Play Console Status (`1.0.0 (4)` Closed Alpha · Verified Live Dec 3, 2026 `23:44 IST`)
* **Production Track:** `(no releases)` (`Inactive`) — **NOT published to production.** `Apply for production` stays gated until the `14`-day continuous closed test finishes.
* **Open Testing (Beta Track):** `(no releases)` (`Inactive`).
* **Closed Testing (`Closed testing - Alpha`):**
  - Release `1.0.0 (4)` (`vc4`): **`completed`** (`play-status.js`, live across `178` countries).
  - Tester List: `"Block Bloom Testers"` (34 emails).
  - **Currently Opted-In Testers:** **`12` testers opted in for `6` continuous days** (*"Have at least 12 testers opted-in to your closed test"* marked completed; progressing toward `at least 14 days` → **`~8` days remaining, ~Dec 11–12 window**).
  - Opt-in URL: [`https://play.google.com/apps/testing/com.aweagle.arrowbloom`](https://play.google.com/apps/testing/com.aweagle.arrowbloom)
* **Internal Testing Track:**
  - Release `1.0.0 (4)` (`vc4`): **`Available to internal testers` / `Full rollout`** (live Nov 25, 2026, 1:34 PM IST).
  - Internal Opt-in URL: [`https://play.google.com/apps/internaltest/4701488149397707358`](https://play.google.com/apps/internaltest/4701488149397707358)
* **App Content & Integrity:**
  - `Managed publishing`: **Off**; `Policy status`: No issues found; `App content`: `10/10` complete for offline/no-ads `1.0.0`.
  - **Play Integrity API:** `0/7` (**no Cloud project linked**). Pre-launch report: none generated yet.
  - Non-blocking Android 15/16 advisories (`3`): Edge-to-edge (x2), resizability/orientation.

---

## 2. Store Listing & Console Audit Findings (Nov 25, 2026)
* **Default Language:** `en-US` + 7 localized listings (`de-DE`, `es-ES`, `es-419`, `ja-JP`, `ko-KR`, `pt-BR`, `tr-TR`).
* **Short Description Fixed (`2026-11-25 20:40 IST`):** Replaced `"Tap arrows to set them free..."` (`"free"` price-word warning) with **`"Tap arrows to clear the path. A calm logic puzzle with no timer. Plays offline."`** via Play API (`200 OK`). Also cleaned `\uFFFD` mojibake in `ja-JP` and `ko-KR` (`200 OK`, `fffd left: false`).
* **Missing Assets:** `0` 7-inch tablet screenshots, `0` 10-inch tablet screenshots, `0` promo video.
* **Studio Website (`https://ajay-waghmare.github.io`):** Updated & pushed (`bca6309`) to showcase **Arrow Bloom** + link `arrow-bloom-privacy.html`.
* **Privacy Policy:** `https://ajay-waghmare.github.io/app-policy/arrow-bloom-privacy.html` (accurate for offline `1.0.0`).

---

## 3. Product Architecture & Multi-App Production Roadmap
* **Current `1.0.0 (4)` Tech Stack:** Kotlin 1.9.24 + Jetpack Compose BOM 2024.06.00, `compileSdk = 36`, `targetSdk = 36`, `minSdk = 26`, `Supports 16 KB` page size, **0 third-party ads/analytics SDKs**, **`VIBRATE` permission only (zero `INTERNET`)**.
* **Multi-App Ecosystem Gaps (Verified Nov 25):**
  - **Firebase / GA4:** **Not registered** in `block-bloom-31b39`, no dedicated project exists yet. **LOCKED ARCHITECTURE (Ajay Decision 2026-11-25):** Keep `Arrow Bloom 1.0.0` dark/offline until it passes Play's 12-tester × 14-day Production review; then for **`1.1.0`** create a **dedicated Firebase project (`arrow-bloom`)** linked under the shared GA4 Account (`409217568`), AdMob (`pub-1693732810683011`), Play (`8701670281323658688`), and Google Ads (`684-480-0945`) — isolating Remote Config/FCM/A/B tests from Block Bloom.
  - **AdMob:** **NOT added in AdMob yet** (no ad units, no GDPR/US messaging). Will add + declare Data Safety / Ads / `AD_ID` / updated `arrow-bloom-privacy.html` before any `1.1.0` monetized build.
  - **Google Ads:** `0` campaigns/conversions yet.

---

## 4. Path to Production & Immediate Next Steps (`Updated Dec 5, 2026`)
1. **Protect `1.0.0 vc4` Through `14`-Day Closed Alpha (`~8/14` days done by Dec 5 -> `~Dec 11–12`):** Keep `release/2026-10-20-line-arrows` (`vc4`, offline/`VIBRATE`-only) **untouched**; never add `INTERNET`/ads/Firebase to `Closed testing - Alpha` before `Apply for production` clears.
2. **Add Missing Store Media Before `Apply for production` (~Dec 11–12):** Capture `7"` & `10"` tablet screenshots (`tools/store-screenshots.js`) and promo video for `1.0.0` (short desc, `ja-JP`/`ko-KR`, & `ajay-waghmare.github.io` are already clean).
3. **Build `v1.1` Engagement Overhaul Now on `feat/v1.1-engagement-upgrade` (`06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md`):**
   - **Waves 1–3 (Offline-Safe Now):** `5`-tab Aurora Nav (`Home`, `Gardens`, `Calendar`, `Quests`, `Themes`), Living Gardens + Star Chests (`15/30/50★`), Monthly `DailyBloom` Calendar + replay, `FirstSession` guided 3-tap Minute-0 hook, Harmonic Combo Cascading Petals, Daily Quests, Achievements, Cosmetics & Share Card v2.
   - **Waves 4–5 (Unlocked Post-`1.0.0` Prod Approval):** Dedicated **`arrow-bloom`** Firebase under GA4 Account **`409217568`**, Day-1 `vc49`-grade Reviews + `BootReceiver` Reminders, **Rewarded-first** AdMob (`Mintegral`/`Meta`/`AdMob` Bidding + `game_start` preload), & Play Billing IAP (`Remove Ads` / Bundles).
