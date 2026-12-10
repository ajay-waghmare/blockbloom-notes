# Play Promotional Content Card — Holiday Bloom (Dec 24, 2026 – Jan 3, 2027)

> **Lever:** `O-6` (`06-organic-tier1.md` §4) · **Target Submission Date:** **Wednesday, Dec 9, 2026** (`15 days` before Dec 24 start so Play Store featuring eligibility remains intact!)  
> **Event Window:** **Thu, Dec 24, 2026 (00:00 Local/UTC)** to **Sun, Jan 3, 2027 (23:59)**  
> **Paired Config:** Config-only Firebase Remote Config `live_events` condition `holiday_bloom_2026` (no new app release required; publish **Mon, Dec 21** when Winter Bloom ends)

---

## Play Console Form Fields (Copy-Paste Ready)

* **Event name (internal only):** `Holiday Bloom 2026`
* **Event type:** `Special event` / `Major update` *(time-limited in-game event)*
* **Countries / Audience:** `All countries and territories` / `Everyone (New & returning users)`
* **Start date:** `Dec 24, 2026`
* **End date:** `Jan 3, 2027`
* **Tagline (max 80 chars — verified 55 chars):**
  ```
  Holiday Bloom: double coins in every game until 3 January
  ```
* **Description (3 concise lines, zero misleading claims):**
  ```
  Celebrate Holiday Bloom from December 24 to January 3 with double coin rewards on every run.
  Relax with a calm 8x8 block puzzle across Classic, Adventure levels, and Daily Challenges.
  Open Block Bloom during holiday week to claim 2x coins and keep your streak alive.
  ```
* **Unique Event Artwork Assets (Zero overlaid text per Google Play rules):**
  * **1:1 Square Image (`1080x1080`, `2.36 MB`):** `blockbloom-notes/01-blockbloom/plan-2026-11/content/holiday-bloom-square-1x1.png`
  * **16:9 Featured Banner (`1920x1080`, `3.37 MB`):** `blockbloom-notes/01-blockbloom/plan-2026-11/content/holiday-bloom-banner-16x9.png`

---

## Paired Firebase Remote Config Payload (`live_events` — Safe Combined `Winter + Holiday`)
> **Note (`Dec 10`):** SA `play-publisher` returned `403 UPDATE_TEMPLATE`, so paste this combined array in Firebase Console -> Remote Config -> `live_events` (**preserves `winter_bloom_2026` AND avoids `+0 coins` `rewardSummary` display bug on gem milestones**). `FirebaseEventConfig.kt` automatically activates each event inside its date window.
* **Parameter `live_events` (`0` Conditions Needed, Combined JSON):**
  ```json
  [{"id":"winter_bloom_2026","title":"Winter Bloom","description":"+50% coins & Frost skin (Dec 14-21)","kind":"COIN_BOOST","multiplier":1.5,"startDate":"2026-12-14","endDate":"2026-12-21","theme":"winter","titles":{"en":"Winter Bloom","de":"Winterblüte","es":"Flor de Invierno","ja":"ウィンターブルーム","ko":"윈터 블룸","pt":"Flor de Inverno","tr":"Kış Çiçeği"},"descriptions":{"en":"+50% coins & Frost skin (Dec 14-21)","de":"+50% Münzen & Frost-Skin (14.-21. Dez.)","es":"+50% monedas y aspecto Escarcha (14-21 dic)","ja":"コイン+50%＆フロストスキン（12/14〜21）","ko":"코인 +50% & 프로스트 스킨 (12/14~21)","pt":"+50% moedas e visual Gelo (14-21 dez)","tr":"+50% para ve Buzul görünümü (14-21 Ara)"},"challenge":{"metric":"LINES","milestones":[{"target":30,"coins":300},{"target":80,"gems":10},{"target":150,"skin":"frost"}]}},{"id":"holiday_bloom_2026","title":"Holiday Bloom","description":"2x coins & bonus rewards (Dec 24-Jan 3)","kind":"COIN_BOOST","multiplier":2.0,"startDate":"2026-12-24","endDate":"2027-01-03","theme":"winter","titles":{"en":"Holiday Bloom","de":"Festtagsblüte","es":"Flor de Fiestas","ja":"ホリデーブルーム","ko":"홀리데이 블룸","pt":"Flor de Festas","tr":"Tatil Çiçeği"},"descriptions":{"en":"2x coins & bonus rewards (Dec 24-Jan 3)","de":"2× Münzen & Bonusbelohnungen (24. Dez.–3. Jan.)","es":"Monedas ×2 y premios extra (24 dic–3 ene)","ja":"コイン2倍＆ボーナス報酬（12/24〜1/3）","ko":"코인 2배 & 보너스 보상 (12/24~1/3)","pt":"Moedas 2x e bônus especiais (24 dez–3 jan)","tr":"2× para ve bonus ödüller (24 Ara–3 Oca)"},"challenge":{"metric":"LINES","milestones":[{"target":30,"coins":300},{"target":80,"coins":300,"gems":10},{"target":150,"coins":500,"gems":25}]}}]
  ```
* **Paired FCM Push (Thu Dec 24, 17:00–19:00 local):**
  * Title: `Holiday Bloom is here`
  * Body: `Double coins in every game until 3 Jan.`
