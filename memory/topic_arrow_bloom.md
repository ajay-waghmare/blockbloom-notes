# Topic Memory: Arrow Bloom (App & Operations)

> **Domain:** Mobile Game Development, Testing & Publishing  
> **App Title:** Arrow Bloom – Tap Logic Puzzle  
> **Package Name:** `com.aweagle.arrowbloom`  
> **Play Console App ID:** `4972007048514376994`  
> **Play Console Dashboard:** `https://play.google.com/console/u/0/developers/8701670281323658688/app/4972007048514376994/app-dashboard`  
> **Repository:** `https://github.com/ajay-waghmare/ArrowBloom.git` (`release/2026-10-20-line-arrows` frozen for `1.0.0 vc4` Closed Alpha · **`feat/v1.1-engagement-upgrade`** `1.1.0 vc5` coded & verified)  
> **Notes Repository:** `https://github.com/ajay-waghmare/arrowbloom-notes.git` (`journal`)  
> **Master `v1.1` Engagement Plan:** [`arrowbloom-notes/06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md`](../../arrowbloom-notes/06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md)  
> **Latest Updated:** 2026-12-05 (`15:50 IST` — **Play Console Live Verified `7/14` Continuous Closed Alpha Days (`~Dec 12` Prod Unlock) + `1.1.0 vc5` Coded & Gate-1/2 Verified on `feat/v1.1-engagement-upgrade`**)

---

## 1. Google Play Console Status (`1.0.0 (4)` Closed Alpha · Verified Live Dec 5, 2026 `15:50 IST`)
* **Production Track:** `(no releases)` (`Inactive`) — **NOT published to production.** `Apply for production` disabled (`7/14` days complete).
* **Open Testing (Beta Track):** `(no releases)` (`Inactive`).
* **Closed Testing (`Closed testing - Alpha`):**
  - Release `1.0.0 (4)` (`vc4`): **`completed`** (`Available to testers on Google Play` / `Full rollout`, `178` countries, `85.71%` install base).
  - Tester List: `"Block Bloom Testers"` (35 emails checked).
  - **Currently Opted-In Testers:** **`12` testers opted in for `7` continuous days** (`final_step_100.png`: `12/12` opted in complete, `7/14` continuous days -> **`~Dec 12` unlock**).
  - Opt-in URL: [`https://play.google.com/apps/testing/com.aweagle.arrowbloom`](https://play.google.com/apps/testing/com.aweagle.arrowbloom)
* **Internal Testing Track:**
  - Release `1.0.0 (4)` (`vc4`): **`Available to internal testers` / `Full rollout`** (live Nov 25, 2026, 1:34 PM IST).
  - Internal Opt-in URL: [`https://play.google.com/apps/internaltest/4701488149397707358`](https://play.google.com/apps/internaltest/4701488149397707358)
* **App Content, Vitals & Integrity (`Dec 5` Verified):**
  - `Managed publishing`: **Off**; `Policy status`: **No issues found**; `App content`: `10/10` complete (`No data collected / No ads / No AD_ID`).
  - `Crashes & ANRs`: `0` (`Nov 7–Dec 5`); `Core value` (limited data): `DAU/MAU = 16.22%`, `Protected installs = 7 (100% Play)`.
  - **Play Integrity API:** `0/7` (**no Cloud project linked**). Pre-launch report: none generated yet.
  - Non-blocking Android 15/16 advisories (`3` on `vc4`): Edge-to-edge (x2), resizability/orientation.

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

## 4. Path to Production & Immediate Next Steps (`Updated Dec 5, 2026 · 15:03 IST`)
1. **Protect `1.0.0 vc4` Through `14`-Day Closed Alpha (`~8/14` days done by Dec 5 -> `~Dec 11–12`):** Keep `release/2026-10-20-line-arrows` (`vc4`, offline/`VIBRATE`-only) **untouched** until `Apply for production` passes.
2. **Add Missing Store Media Before `Apply for production` (~Dec 11–12):** Capture `7"` & `10"` tablet screenshots (`tools/store-screenshots.js`) and promo video for `1.0.0`.
3. **`1.1.0 (vc5)` Code & Integrations COMPLETED & Gate-1/2 Verified (`feat/v1.1-engagement-upgrade`):**
   - **2,000+ Levels & Toughness Progression:** `101` Gardens (`1..2,000` + Endless), `12` `Palettes`, `8` `BoardShape`s (+`LOTUS`/`CROWN`/`BUTTERFLY`), `Master`/`Grandmaster` depth tiers, `maxLength 3->18`, `inwardBias 0.60->0.92`, `cols <= 15`, async generation + next-level prefetch.
   - **Engagement + Multiple Chances (`Rewarded`-First):** Up to `3×` Rewarded Revives (`+2 Hearts` each via Ad or `150` Coins), Out-of-Hints Video Offer (`+2` Hints), `2×` Win Coins, Hourly Lucky Chest, Daily Quests, `14` Achievements (to L2,000), `6` Arrow Ink Styles, `15/30/50/80/100★` Star Chests, 5-Tab Nav (`Home/Gardens/Calendar/Quests/Shop`), & Monthly Daily Calendar.
   - **SDK Integrations & Proof:** `AdMob 23.2.0` (`game_start` preload + `Vungle/Mintegral/Meta` 16KB-clean adapters), `PlayBilling 8.0.0`, `Firebase 33.7.0` (`google-services.json`-guarded + `TestLab`), `ReviewPrompter` (`min_days=5`), `WinBackBootReceiver` + `BloomMessagingService`, `PlayInAppUpdateHost`. **`60/60` tests (+1 env-gated skip), `lintVitalRelease`, `14,393,576` B AAB, `0 .so` 16 KB, R8 adapter/receiver keeps verified.**
4. **Post-`1.0.0` Prod Launch Steps for `1.1.0`:** Create `arrow-bloom` Firebase (`409217568`) + `google-services.json`, swap sample AdMob IDs for live `pub-1693732810683011` units + `Mintegral`/`Meta` Mediation, configure Play Console IAP & updated Data Safety / `arrow-bloom-privacy.html`, sign & ship!
