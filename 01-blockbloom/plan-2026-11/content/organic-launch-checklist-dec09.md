# Block Bloom — Organic Experiments & Action Launchpad (`Dec 9, 2026`)

> **Baseline (`Nov 8 – Dec 9, 2026`, Humans Only):**
> - Play Store (`28d Nov 8–Dec 5`): `1,699` visitors -> `622` install clicks (`36.61%`), **`Google Play explore` = `243` visitors -> `35` clicks (`14.40%` CVR, `-11.36%` vs Puzzle peers)**, `Search` = `622` -> `100` (`16.08%`), `US` = `56` -> `20` (`35.71%`).
> - GA4 (`28d`): `17` free Tier-1 installs (`0.61/day`, only `2` `US` `google-play/organic`), `55` global `google-play/organic`, **`0`** attributed `reddit` / `shorts` / `creator` / `directory` installs.
> - Play Search Reality: **`com.nebula.blockbloom`** (`Block Bloom：Color Block Puzzle`, `1M+` installs) ranks `#1` for `"block bloom"` (`com.aweagle.blockbloom` is `#4`), whereas **`"8x8 block puzzle offline"`** has only `14` Play results where `5K+`-install `io.klebo.blocks` (`Block Puzzle 8x8`) ranks `#2`.

---

## 1. Automated Changes Committed Today (`Dec 9, 2026`) — Waiting Review / Publish

| Experiment | What Shipped via Play API | Pass Mark (Measure **Dec 23**, 14 Days Post-Publish) |
|---|---|---|
| **Exp 2 (`O-1b`): Long-Tail Search ASO** (`bundle_aso_exp2.json`) | **`en-US` Title:** `Block Bloom: 8x8 Block Puzzle` (`29/30`) · **Short:** `Offline 8x8 block puzzle! No wifi, no timer — brain game & daily challenge.` (`75/80`) · **Full:** natural `no wifi`, `brain game`, `no timer`, `8x8` weave + honest Ad/IAP + **preserved `ZBfd66vnZbQ` video across all `14` locales**. | Play Search `Visitors` (`622/28d`) & US visitors (`56/28d`) lift **`>= +35%`**. |
| **Exp 1 (`E4` Infra): Storefront Coverage + Bug Fixes** (`play-media-sync.js`) | Fixed `02-showcase-home.png` (`+50%%` -> `+50%`), added **first-ever `4` `7"` (`1920x1200`) & `4` `10"` (`2560x1600`) Tablet Showcase screenshots** (`en-US`), replaced `7` ancient pre-Oct screenshots in **`ja-JP`**, replaced empty-grid `0`-score shots in **`de-DE`, `ko-KR`, `pt-BR`, `tr-TR`**, and added native `5`-card Aurora Showcase sets to **`fr-FR`, `es-419`, `es-ES`, `id`, `uk`, `ar`, `zh-TW`, `vi`**. | Explore CVR lifts **`14.40% -> >= 22%`** and non-EN Explore clicks rise **`>= +40%`**. |

> **Important (`Managed publishing ON`):** Because `Production 1.20.5 (51) 20%` and these store listing updates sit under `Managed publishing ON`, open Play Console **`Publishing overview`** and click **`Publish changes`** once Google's review finishes!

---

## 2. Human 10-Minute Launch Checklist (`Ajay`) — Exp 1 (`E4` Split Test) + Exp 3 (`O-6` / `O-9` / `O-12`)

### A. Play Console (`5 mins`)
1. **Publish Approved Bundle + ASO Update:** In Play Console **`Publishing overview`**, click **`Publish changes`** once **`1.20.5 (51)` (`20%`)** + the `O-1b` ASO/screenshot batch finish review.
2. **Finish `Holiday Bloom 2026` Card (`ID 4829010637288612257`, `Dec 24–Jan 3`) — Today `Dec 9`:**
   * Open `Grow users -> Store performance -> Promotional content -> Holiday Bloom 2026 (Draft)`.
   * Upload `blockbloom-notes/01-blockbloom/plan-2026-11/content/holiday-bloom-banner-16x9.png` (`1920x1080`) + `holiday-bloom-square-1x1.png` (`1080x1080`) and click **Submit**. *(Why high-leverage: `Autumn Bloom` converted `24 / 36` = **`66.7%`**!)*
3. **Start Global Store Listing Experiment `E4` (`Default store listing`, all `178` countries, `50/50` split, `21–28` days):**
   * Open `Grow users -> Store presence -> Store listings -> Experiments -> Create experiment`.
   * Target **`Default store listing`**, Metric: **`Unique user install clicks`**, Duration: **`3–4 weeks`**.
   * **Variant 1 (`OFFLINE • NO WIFI` Lead + Clean Feature Graphic):** Upload the `5` phone screenshots (`01-e4.png`..`05-e4.png`) + `feature-graphic-clean-1024x500.png` (no `"Free on Google Play"` badge) from **`BlockBloom/store/experiments/e4-offline-combos/`**.
   * **Pass Mark:** Explore CVR `>= 22%` / `+20%` over control.

### B. Free Directories & Review Curators (`O-9` & `O-12`, `5 mins` — Copy/Paste Ready)
*Full templates live in [`outreach-review-channels.md`](outreach-review-channels.md) & [`free-directories-and-seo.md`](free-directories-and-seo.md):*

| Priority | Where / Recipient | Exact Tracked Play URL |
|---:|---|---|
| 1 | **`contact@minireview.io`** (MiniReview / NimbleThor) | `https://play.google.com/store/apps/details?id=com.aweagle.blockbloom&referrer=utm_source%3Dcreator%26utm_medium%3Dreview%26utm_campaign%3Dminireview_dec26` |
| 2 | **`reviews@pocketgamer.co.uk`** (Pocket Gamer) | `https://play.google.com/store/apps/details?id=com.aweagle.blockbloom&referrer=utm_source%3Dcreator%26utm_medium%3Dreview%26utm_campaign%3Dpocketgamer_dec26` |
| 3 | **`editor@droidgamers.com`** (DroidGamers) | `https://play.google.com/store/apps/details?id=com.aweagle.blockbloom&referrer=utm_source%3Dcreator%26utm_medium%3Dreview%26utm_campaign%3Ddroidgamers_dec26` |
| 4 | **`editorial@thinkygames.com`** (Thinky Games) | `https://play.google.com/store/apps/details?id=com.aweagle.blockbloom&referrer=utm_source%3Dcreator%26utm_medium%3Dreview%26utm_campaign%3Dthinkygames_dec26` |
| 5 | **TapTap** (`developer.taptap.io`) + **itch.io** (`itch.io/game/new`) + **IndieDB** + **AlternativeTo** | `https://play.google.com/store/apps/details?id=com.aweagle.blockbloom&referrer=utm_source%3Ddirectory%26utm_medium%3Dlisting%26utm_campaign%3Dtaptap_dec26` *(swap `itchio_dec26` / `indiedb_dec26` / `alternativeto_dec26`)* |
| 6 | **YouTube Studio (`@AjayWaghmare`) + Search Console** | Complete 1-time YouTube **Advanced Features** check (makes pinned Play links on `V1`/`V3`/`V4` clickable) + click `Request indexing` on `https://ajay-waghmare.github.io/blockbloom/`. |
| 7 | **Mon Dec 14:** **Reddit #3 (`r/AndroidGaming`)** (Winter Bloom launch) | Copy verbatim from [`reddit-post-2-3-drafts.md`](reddit-post-2-3-drafts.md). |
