# Topic Memory: Arrow Bloom (App & Operations)

> **Domain:** Mobile Game Development, Testing & Publishing  
> **App Title:** Arrow Bloom – Tap Logic Puzzle  
> **Package Name:** `com.aweagle.arrowbloom`  
> **Play Console App ID:** `4972007048514376994`  
> **Play Console Dashboard:** `https://play.google.com/console/u/0/developers/8701670281323658688/app/4972007048514376994/app-dashboard`  
> **Repository:** `https://github.com/ajay-waghmare/ArrowBloom.git` (**`internal/v1.0.5-vc9`** live `internal` & `alpha` (`85.71%`) · **`feat/v1.1-engagement-upgrade`** Sunset Step icon `5c1b005` · **Production gate `6 / 14` continuous days** (`~Dec 26–27` unlock))  
> **Notes Repository:** `https://github.com/ajay-waghmare/arrowbloom-notes.git` (`journal`)  
> **Master `v1.1` Engagement Plan:** [`arrowbloom-notes/06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md`](../../arrowbloom-notes/06-V1.1-WORLD-CLASS-ENGAGEMENT-PLAN.md) · **1.1.0 Build Specs:** [`arrowbloom-notes/specs-1.1.0/00-README.md`](../../arrowbloom-notes/specs-1.1.0/00-README.md)  
> **Latest Updated:** 2026-12-19 (`08:35 IST` — **Play Console Live Check (`087561ce`): Internal & Closed Alpha BOTH Live on `1.0.5 (9)` (`Full rollout`, `Dec 10`, `85.71%` install base, `Block Bloom Testers` `35` list, GCS `7–9` active devices `Dec 1–14`) · Production Application Reviewed `Dec 12, 9:51 PM` (`"Your game requires more testing"`): `12` Testers Currently Opted In for `6 / 14` Continuous Days (`8` Days Left -> `~Dec 26–27` Unlock)**)

---

## 1. Google Play Console Status (`1.0.1 (5)` Rolled Out Dec 5, 2026 `16:25 IST`)
* **Production Track:** `(no releases)` (`Inactive`) — **NOT published to production.** `Apply for production` disabled (`7/14` continuous Closed Alpha days complete -> unlocks `~Dec 12`).
* **Open Testing (Beta Track):** `(no releases)` (`Inactive`).
* **Closed Testing (`Closed testing - Alpha`):**
  - Release **`1.0.1 (5)` (`vc5`, `sha256=23055a05acb87727...`)**: **`completed`** (`edit 05820066935131908454`, `1` `en-US` release note; upgraded cleanly from `1.0.0 (4)` per Ajay **Option B** with **`VIBRATE`-only offline manifest** so `App content: No data/No ads` stays 100% intact!).
  - Tester List: `"Block Bloom Testers"` (`35` checked; `"Owner QA"` `1` unchecked on Alpha).
  - **Currently Opted-In Testers:** **`12` testers opted in for `7` continuous days** (`final_step_100.png`: `12/12` opted in complete, `7/14` continuous days -> **`~Dec 12` unlock**).
  - Opt-in URL: [`https://play.google.com/apps/testing/com.aweagle.arrowbloom`](https://play.google.com/apps/testing/com.aweagle.arrowbloom)
* **Internal Testing Track:**
  - Release **`1.0.1 (5)` (`vc5`)**: **`completed`** (`edit 05820066935131908454`, live immediately for internal testers).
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
* **Missing Assets:** `0` 7-inch tablet screenshots, `0` 10-inch tablet screenshots, `0` promo video *(S0/AB-BUG-04 review 1 & 2 fixes ready Dec 6 on `release/2026-10-20-line-arrows`: `1.0.1` phone `01`/`06` recaptured with `02–05` byte-identical, `"2,000 levels, then Infinite Bloom"`, unclipped `7in 04-home`, `6/6+4/4+4/4` image & `en-US` listing dry-runs passing, `13.2s` `1080p60` promo MP4 ready; live commits await Claude sign-off + Ajay's `"go"`; UI Direction `A` approved for `v1.1` `S1–S8`)*.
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

## 4. Path to Production & Immediate Next Steps (`Updated Dec 5, 2026 · 16:59 IST`)
1. **Monitor `1.0.1 (5)` (`release/2026-10-20-line-arrows`) Through `~Dec 12` Closed Alpha Unlock:** `1.0.1 (5)` (`2,000+` levels, `101` Gardens, `5`-tab hub, Star/Lucky chests, Quests, `14` Achievements, `6` Styles, `VIBRATE`-only offline, `0 .so` 16 KB, `2,362,892` B AAB, `60/60` tests + `1` dev skip) is now `completed` on `internal` + `alpha` (subject to Google's quick closed-track review while keeping `7/14` days running!).
2. **Whole-App UI/UX Overhaul (`AB-BUG-02` Unlocked for Claude Sprint + `AB-BUG-05` Logged Dec 6):** Read [`09-CLAUDE-HANDOFF-CHECKLIST.md`](../09-CLAUDE-HANDOFF-CHECKLIST.md) (`§D–§E`) for all `14` end-to-end flows and `WP-1..WP-5` UI redesign specs. Build UI overhaul on **`feat/v1.1-engagement-upgrade`** (do NOT push SDKs onto `release/2026-10-20-line-arrows` before `~Dec 12` Prod unlock unless shipping a strictly verified offline UI-only patch with Ajay's approval).
3. **Add Missing Store Media Before `Apply for production` (~Dec 12):** Capture `7"` & `10"` tablet screenshots (`tools/store-screenshots.js`) and `13s` promo video (`en-US` + key locales).
4. **Full Monetized `1.1.0 (vc6+)` Code & Integrations (`feat/v1.1-engagement-upgrade` `86c37cb` — note `vc6+` required since `1.0.1` took `vc5`):**
   - Already coded & Gate-1/2 verified (`Dec 5 21:09 IST`): `AdMob 23.2.0` + `Vungle/Mintegral/Meta`, `PlayBilling 8.0.0`, `Firebase 33.7.0`, `ReviewPrompter` (`min_days=5`), `WinBackBootReceiver` + `BloomMessagingService` (`[MissingPermission]` Lint fixed), `PlayInAppUpdateHost`, **plus `AB-BUG-01` JIT `AdPreloadRules` (zero `game_start`/`resume_board`/`after_show`), `BannerRules` exponential `30m -> 2h -> 6h`, `isShowingFullScreenAd` lock, `!adBusy` UI CTAs, and `AB-BUG-03` `186/186` `6`-locale translations (`AllStringsTranslatedTest`)** (`65/66` unit tests + `1` skip, `:app:lintRelease` `0` errors, `14,459,765` B AAB, `0 .so` 16 KB clean).
5. **Post-`~Dec 12` Prod Launch Steps for `1.1.0 (vc6+)`:** Bump `versionCode >= 6`, create `arrow-bloom` Firebase (`409217568`) + `google-services.json`, swap sample AdMob IDs for live `pub-1693732810683011` units + `Mintegral`/`Meta` Mediation, add `REMINDER_OPENED`/`InstallReferrer`, configure Play Console IAP & updated Data Safety / `arrow-bloom-privacy.html`, sign & ship!


## `2026-12-07` Update (`S4–S8` Code Complete on `feat/v1.1-engagement-upgrade` @ `f9cda74`)
- **All `specs-1.1.0` (`S1–S8`) Shipped to GitHub (`feat/v1.1-engagement-upgrade`):**
  - `S4` (`d32fb90`), `S5` (`b1d2de1`), `S6` (`78c8f09`), `S7` (`13683cd`), `S8` (`f9cda74`).
  - `S8 @ f9cda74`: `159` unit tests (`158` pass, `0` fail, `1` pre-existing skip in `PuzzleGeneratorTest`), Lint `0` errors, R8 APK `10,149,442` B, `check-spec-strings.js` `S1..S8` pass (`1` WARN on `de cel_chip_level`), `A13_CLEAN`, `dexdump -d` verified `0` custom edge-to-edge calls & `LockedOrientationActivity` removed.
- **Deferred Live Verification Handed to Claude (`arrowbloom-notes/journal/2026-12-07.md` & `reviews/S{2..8}-self-check.md`):** SwiftShader AVD captures (`Pixel_8`, `Pixel Tablet`, `Pixel Fold`, split-screen, cutout, Chromebook mouse), `sample-{a,b,c}.ogg` voice choice, and `S8 §8` Compose UI test (`ui-test-junit4`/`robolectric`) queued before post-`~Dec 12` `vc6+` release prep (`AB-BUG-03`/`AB-BUG-04`).


## `1.0.2 (vc6)` Play `internal` Preview Live (`2026-12-07`) & Promoted to `Closed testing - Alpha` (`2026-12-09 09:16 IST`)
- **Offline Safety Verified Before Alpha Push (`internal/v1.0.2-vc6` @ `0f429ae`):** Manifest keeps `<uses-permission android:name="android.permission.VIBRATE" />` ONLY with `ADS_ENABLED`/`ANALYTICS_ENABLED`/`BILLING_ENABLED = false` and `0` third-party SDKs (`Incident #AB-001` compliant).
- **`internal` (`Dec 7`):** **`1.0.2 (6)`** (`edit 13145757902643737491`, `completed`, `sha256=097c9b6bc32a20bc…`, `3,995,548` B AAB, `158` pass/`1` skip, `:app:lintRelease` `0` err, `0 .so` 16 KB clean) — **`Available to internal testers`** (`https://play.google.com/apps/internaltest/4701488149397707358`).
- **`Closed testing - Alpha` (`Dec 9, 09:13–09:16 IST`):** Dry-run validated (`HTTP 200`) and committed **`1.0.2 (6)` (`completed`, `edit 15682180012447280031`)** onto `alpha` (`178` countries, `18,483` devices). Play Console (`f420f175`, `final_step_24.png`) confirms **`Managed publishing off`** (`1.0.2 (6)` `In review • Start full rollout`, running quick checks `Up to 14 minutes remaining`; `1.0.1 (5)` stays `Available to selected testers` until review finishes and auto-publishes), **`12 testers opted in for 11 days continuously`** (`Apply for production` disabled until day `14`), and **`Block Bloom Testers` (`35`) CHECKED / `Owner QA` (`1`) UNCHECKED** on both `alpha` (`https://play.google.com/apps/testing/com.aweagle.arrowbloom`) and `internal`. Post-`~Dec 12` full-SDK `1.1.0` (`feat/v1.1-engagement-upgrade`) still targets **`vc7+`** (`vc8+` if offline `1.0.3 vc7` ships first).

## `2026-12-09 23:00 IST` — Live Phone UI Audit & Multi-Screen Fix Batch (`feat/v1.1-engagement-upgrade` -> Claude Handoff)
- **Root-Cause & Fix (`AB-BUG-06` + `AB-BUG-07`):** Live phone testing on `1.0.2 (6)` (`C:\Users\Ajay\Downloads\Screenshot_2026_1209_213320.jpg`, `Level 31 · Orchard`) revealed phone-width wrapping (`GardenCard` `narrowRingBelow < 340.dp`), `Star` glyph on Coins pills, uneven `DailyAndChestPair` / `HomeStatsRow` heights, `Quests` badge collision, severed board preview stubs, muddy `ORCHARD` `#B85A12`, plus `Shop`/`Gardens`/`Calendar`/`Quests`/`StatusRow`/`PraiseZone`/`Celebration`/`FailSheet`/`Settings` defects. Fixed across `20` files on `feat/v1.1-engagement-upgrade` (`Palettes.ORCHARD` `#C2410C`, `GoldCoinGlyph`, `245.dp` ring threshold, equalized home cards, unclipped badge slot, intact-arrow `cropBoardForPreview` + `6.dp` inset, `3.8.dp.toPx()` shop swatch, legible `"In use"`, `GardenChestTrack`, `heightIn(min=72.dp)` coach, `navigationBars` bottom insets, `0` Kotlin warnings).
- **Verified Build (`After Final Edit`):** `:app:testReleaseUnitTest :app:lintRelease :app:bundleRelease :app:assembleDebug --no-daemon` **`BUILD SUCCESSFUL` in `6m 49s`**, **`KOTLIN_WARNINGS=0`**, `50` suites / `160` tests (`0` fail, `1` skip `PuzzleGeneratorTest.report`), `:app:lintRelease` `0` errors, `app-release.aab` (`15.14 MB`, `0 .so`), `app-debug.apk` (`29.49 MB`).
- **Remaining for Claude:** Capture & inspect live AVD screens (`Small_Phone` `360x640dp` `-gpu host`, `Pixel_8`, `Tablet` `1280x800`), complete `S2..S8` voice/UI tests, and optionally cherry-pick UI commit cleanly onto `internal/v1.0.3-vc7` (`0f429ae` base, `0` overlapping UI files, `VIBRATE`-only per `Incident #AB-001`) if Ajay wants immediate `internal`/`alpha` update pre-`~Dec 12`.

## `2026-12-10 22:45 IST` — Refined `d2c3 Sunset Step` Launcher Icon Applied (`feat/v1.1-engagement-upgrade`)
- **Icon Pick & Refinements:** Ajay selected **`d2c3` "Sunset Step"** (`95/110` Round 2 judge pick). Applied Round 2 refinements across `ArrowBloom/app/src/main/res/drawable/ic_launcher_{background,foreground,monochrome}.xml`, `mipmap-anydpi/ic_launcher{,_round}.xml`, `values/colors.xml` (`#F25A2C`), `ArrowBloom/store/icon-512.png` (`148,084` B, `512×512`), and `arrowbloom-notes/marketing-2026-12/store/assets/icon-final.png` (`148,084` B).
- **Design Details:** Warm sunrise linear gradient (`#FFC98A -> #F25A2C -> #C8461A`) + `#FFF5DA` radial bloom highlight; `3×3` faint `#1FFFFFFF` board dots replacing the 2 stray dots; shortened `#1D2A4D` navy step arrow with clean `~3u` gap before the 5-petal pink bloom (`#FFF4F7 -> #FFD6E3 -> #FF8FB1`, `#B52B65` outline, `#FFB400` core); non-overlapping union polygon (`evenOdd`) for `ic_launcher_monochrome.xml`.
- **Verified Build (`feat/v1.1-engagement-upgrade`):** `:app:testReleaseUnitTest :app:lintRelease :app:bundleRelease --no-daemon` **`BUILD SUCCESSFUL` in `5m 51s`**, `50` suites / `160` tests (`159` pass, `0` fail, `1` pre-existing skip), `:app:lintRelease` `0` errors (`102` warnings), `app-release.aab` (`15,883,984` B / `15.15` MB, `0 .so` files).
- **Pending Decision:** Held on `feat/v1.1-engagement-upgrade` + `marketing-2026-12/store/assets/icon-final.png` (`1.1.0` launch); awaiting Ajay's go if he also wants it pushed to an offline `internal`/`alpha` build (`vc10`) now.
