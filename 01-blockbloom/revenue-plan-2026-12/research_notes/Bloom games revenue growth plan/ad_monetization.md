# AdMob ad monetization for casual/puzzle Android games (2025-2026)

Method note: built from web searches and page fetches in Dec 2026. Appodeal and Tenjin report PDFs could not be read as text (charts are images), so country-level numbers come from secondary summaries and are labelled. No source found gives India-specific eCPM by format. Vendor/mediation-network blogs have an interest in higher ad load and bidding.

## 1. eCPM benchmarks by format and country tier (rewarded, interstitial, banner, collapsible, native, app-open)

### Takeaway
US/Tier-1 Android rewarded eCPM is roughly $9-30 depending on source and period, interstitial $5-16, banner about $0.6-2. India/emerging markets are a fraction, and no public report gives a clean India number by format. The developer's measured Tier-1 rewarded ($30-51) is above every public benchmark, but it rests on about 2.6 players/day, so it is small-sample.

### Cited Findings
- US, game apps, Q2 2024 (Tenjin x CAS): rewarded $24.39 iOS / $30.25 Android; interstitial $23.17 iOS / $16.15 Android; banner $0.99 iOS / $1.18 Android — [Playio benchmarks page, summarising Tenjin x CAS](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- US, Appodeal Oct-Dec 2024, 100,000+ apps (read from charts, approximate): rewarded about $17.3 iOS / $13.2 Android; interstitial about $13.1 iOS / $12.3 Android — [Playio summary of Appodeal](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Appodeal regional Oct-Dec 2024 (approximate), Android rewarded / interstitial: North America about $9.0 / $9.6; Europe $5.1 / $3.6; APAC $8.2 / $5.5; Middle East $2.4 / $1.6; Latin America $1.8 / $1.3 — [Playio summary of Appodeal](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Canada Android Q2 2024: rewarded $23.13, interstitial $12.65, banner $2.00. Australia iOS rewarded $19.91. South Korea rewarded about $21-22 — [Playio summary of Tenjin x CAS](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Playwire (Sept 2025, method undisclosed): tier-1 rewarded $15-30, interstitial $5-8; global rewarded average $8-18 — [Playwire AdMob eCPM benchmarks](https://www.playwire.com/blog/admob-ecpm-benchmarks-what-publishers-should-expect)
- Casual games, TopOn H1 2025: rewarded in Europe/North America about $8.90 Android and $12.24 iOS vs low single digits in SE Asia/LatAm (secondary quote, check the PDF). Android rewarded and interstitial eCPM fell 7% and 11% year on year; iOS rewarded rose 18% — [search summary of TopOn H1 2025 report](https://mores.toponad.com/reports/TopOn%20Global%20Mobile%20Games%20Monetization%20Report%20_%202025%20H1.pdf)
- India: the only India figure found is a change, not a level: Android rewarded in India fell 5.18% Q1 to Q2 2026 (Bidlogic, via Playio). India is absent from the Tenjin/Appodeal/Udonis tables found — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Old baseline (H2 2021-H1 2022, Appodeal via Udonis, US): Android rewarded $12.91, interstitial $11.06, banner $0.60 — [Udonis](https://blog.udonis.co/mobile-marketing/mobile-apps/ecpms)
- App open: a yearly peak of $10.51 (US iOS, March 2024 data) reported by MonetizeMore, published 2026 — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Native: no neutral public eCPM found — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Collapsible banner: Google says it improves performance of otherwise small anchored banners and gives larger creative space; no numeric uplift published — [AdMob collapsible docs](https://developers.google.com/admob/android/banner/collapsible)

### Inferences
- Developer's banner $4.2 Tier-1 is about 2-4x public US banner benchmarks (about $1-2); likely small-sample or Tier-1 mix effects. Do not plan on it holding.
- India/rest rewarded $4-6 is plausible versus APAC about $8 and Middle East/LatAm $2-3 Android regional figures, but India-specific public data does not exist in what was found.

### Gaps
- No India-specific eCPM by format (2025-2026). No AppLovin MAX, Unity LevelPlay, Liftoff or Adjust benchmark with country tables was retrieved. Appodeal/Tenjin PDFs unreadable. No neutral native or collapsible eCPM.

## 2. Rewarded ads in puzzle games: placements, opt-in, views per DAU

### Takeaway
No puzzle-specific public benchmark for views per DAU or placement ranking was found. Google's playbook targets over 50% of DAU engaging and 80% completion; opt-in under about 30% signals a weak reward.

### Cited Findings
- AdMob playbook: well-performing rewarded ads have over 50% of DAU engaging and 80% completion; users are 20-40% more likely to opt in to rewarded than other formats — [AdMob rewarded playbook](https://admob.google.co.in/home/resources/rewarded-ads-playbook/)
- Opt-in rate consistently under 30% usually means the reward is not landing; puzzle, match-3 and RPG-lite are where rewarded performs best (vendor claim) — [AppSamurai](https://appsamurai.com/blog/rewarded-ads-in-mobile-games-strategy-data-and-best-practices/)
- Netmarble reported users who opted in had 3x higher retention (self-selected, vendor case study) — [AdMob success story](https://admob.google.co.in/home/resources/hardcore-gaming-publisher-netmarble-triples-user-retention-with-admob-rewarded-video-ads/)
- A jigsaw publisher (Veraxen, 10M+ downloads) designs features around rewarded ads and says banners and interstitials contribute nearly equally to revenue; no numbers — [Verve](https://verve.com/blog/real-world-lessons-in-puzzle-game-monetization/)

### Inferences
- Developer's ~1.1 rewarded views/Tier-1 player-day and 0.3-0.6 elsewhere is far below the 50%+ engagement target in India; raising opt-in in India (low-eCPM) matters less than adding Tier-1 volume, but more views at $4-6 still adds revenue.

### Gaps
- No public ranking of continue/double-reward/chest/hint placements; no views-per-DAU benchmark for puzzle games. Test on own data.

## 3. Interstitials in puzzle games

### Takeaway
Google's rules limit interstitials to natural breaks, max one per two user actions. Retention effects are only vendor-asserted: delaying first ad helps D1, retention loss from higher frequency appears around D3-D7. No independent 2025 study found.

### Cited Findings
- AdMob guidance: show only at logical breaks (stages, levels), not at launch/exit or background; limit to one per two user actions; not immediately after another interstitial; preload — [AdMob interstitial guidance](https://support.google.com/admob/answer/6201362?hl=en)
- Repeated or mid-play interstitials lead to accidental clicks — [same](https://support.google.com/admob/answer/6201362?hl=en)
- Vendor guides: delaying early ads improves D1 about 5-8% with little revenue loss (unverified); 2-3 minute minimum gap; 3-5 ads/hour; frequency retention loss shows D3-D7; test with randomized splits for at least 7 days — [Playio](https://blog.playio.co/interstitial-ads-mobile-games), [RevenueFlex](https://revenueflex.com/blog/interstitial-ad-best-practices-mobile-games/), [Verve](https://verve.com/blog/ad-revenue-optimization-by-game-genre/)
- Unity guidance exists on interstitial best practices (not retrieved in detail) — [Unity](https://unity.com/blog/best-practices-for-maximizing-revenue-from-interstitial-ads-in-your-app)

### Inferences
- Country-gating (interstitial only for Tier-1 players, who are about 10% of this game) fits the eCPM gap but limits upside to roughly 2-3 players/day; frequency capped and first-session free are the safe defaults.

### Gaps
- No source on first-session rules from Google (only vendor); no country-gating case study found.

## 4. App-open and collapsible banners on AdMob

### Takeaway
App-open suits apps opened more than once per 4 hours and must show on loading/foreground, not after content; not allowed in Designed for Families apps. Collapsible banners are Google demand only (normal banners via mediation) and need static screens.

### Cited Findings
- App open: show only on open or return to foreground, over a splash/loading screen, before the user can interact; no ads right before/after; best for apps opened more than once every 4 hours; close option may take 2s (5s with high-engagement ads); violations may be treated as invalid activity and ad serving disabled — [AdMob app open guidance](https://support.google.com/admob/answer/9341964?hl=en)
- Collapsible: set `collapsible` to top or bottom; shows expanded overlay immediately; Google demand only; auto-refresh will not re-request collapsible; recommended refresh 180s or more; place on static screens; do not request for every anchored banner — [AdMob docs](https://developers.google.com/admob/android/banner/collapsible), [AdMob help](https://support.google.com/admob/answer/14160679)
- App-open peak eCPM $10.51 (US iOS, 2024 data) — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)

### Inferences
- A puzzle game with short sessions opened a few times a day could qualify, but app-open stacked with a persistent banner and rewarded views adds ad pressure; test on Tier-1 only.

### Gaps
- No measured uplift figures for app-open or collapsible; no risk statistics.

## 5. AdMob policy limits

### Takeaway
Rewarded needs unambiguous opt-in and disclosure; invalid traffic (including self-clicks) and ads near clickable elements are the main suspension risks for small accounts.

### Cited Findings
- Rewarded ads must be served only after the user affirmatively and unambiguously opts in; declining must not impede normal app use; no text/icons steering the choice; disclose action and reward before each ad; random rewards need disclosed odds — [AdMob rewarded policy](https://support.google.com/admob/answer/7313578?hl=en)
- Common suspension causes include ads too close to clickable elements; clicking your own ads is not allowed (use test ads); past suspensions often 30 days (2017 post, dated) — [AdMob IVT help](https://support.google.com/admob/answer/6213019), [Google blog](https://www.blog.google/products/admob/understanding-account-suspensions-due-invalid-traffic)
- Ad serving may be limited while traffic quality is assessed, then reviewed automatically; new apps get a readiness review — [AdMob help](https://support.google.com/admob/answer/9493252)
- Developer forums show limits arriving with little detail, sometimes affecting every app under the publisher account — [AdMob forum](https://groups.google.com/g/google-admob-ads-sdk/c/pykQxH97pz4)
- Accidental-click guidance: repeated or mid-task interstitials cause accidental clicks — [AdMob](https://support.google.com/admob/answer/6201362?hl=en)

### Inferences
- With one developer account for two games, a limit on one app could hit both; keep banner away from game controls and never click live ads.

### Gaps
- Banner-near-game-controls exact wording not retrieved; incentivised-click policy text not fetched directly.

## 6. Mediation / bidding and 16 KB compatibility

### Takeaway
AdMob-published case studies show 10-50% revenue lifts from bidding/mediation, but are self-selected; no minimum traffic requirement was found, and a developer-forum claim says benefit grows beyond a few thousand daily impressions. 16 KB compatibility of third-party network SDKs could not be confirmed.

### Cited Findings
- AdMob case studies: GameHouse +12% total revenue (A/B bidding vs waterfall); StickyHands +20% revenue, +22% ARPDAU; Athena Studio +15% ARPDAU; Beeworks +42% ARPU, rewarded eCPM +111%, banner +83% (3 months); Maleo +50% (platform + bidding combined) — [GameHouse](https://admob.google.co.in/home/resources/gamehouse-boosts-total-revenue-by-twelve-percent-with-admob-mediation-ab-test-tool/), [StickyHands](https://admob.google.co.in/home/resources/stickyhands-earns-20-percent-more-ad-revenue-with-admob-bidding/), [Athena](https://admob.google.co.in/home/resources/athena-studio-boosts-arpdau-by-fifteen-percent-with-admob-bidding/), [Beeworks](https://admob.google.co.in/home/resources/beeworks-sees-forty-two-percent-lift-arpu-on-android-admob-bidding/), [Maleo](https://admob.google.co.in/home/resources/maleo-sees-fifty-percent-revenue-lift-admob-platform-bidding/)
- Bidding: all sources bid simultaneously; AdMob lists Meta Audience Network as bidding-only, AppLovin/Mintegral/Unity as country-specific — [AdMob bidding docs](https://support.google.com/admob/answer/9360574)
- Collapsible banners are lost through mediation (appear as normal banners) — [AdMob docs](https://developers.google.com/admob/android/banner/collapsible)
- Google Play: apps targeting Android 15+ must support 16 KB pages on 64-bit devices; only apps with native code (.so) are affected; check with APK Analyzer. Enforcement started 1 Nov 2025 per a Zoom forum post; Google's page now cites 1 Feb 2027 for blocking updates — [Android docs](https://developer.android.com/16kb-page-size)
- Unity LevelPlay SDK ships no C++ library so needs no 16 KB action (Nov 2024 note, adapters not covered) — [Unity support](https://support.unity.com/hc/en-us/articles/39786627094164-What-do-I-need-to-know-about-Google-s-16-KB-page-size-support-requirement-for-November-1st-2024-and-how-does-it-affect-your-SDKs)
- Google Mobile Ads SDK latest 25.5.0 (17 Sept 2026); release notes fetched do not mention 16 KB — [AdMob Android release notes](https://developers.google.com/admob/android/rel-notes)
- Forum claim, unverified: dedicated mediation platforms help more beyond a few thousand daily impressions — [G2 discussion](https://www.g2.com/discussions/is-a-dedicated-in-app-bidding-mediation-platform-worth-it-for-a-small-app-publisher)

### Inferences
- At 25 daily players the absolute gain from mediation is cents; the 51.7% match rate suggests more demand could lift fill, but adding native-code network SDKs adds 16 KB and size risk. Verify each adapter's latest version with the APK Analyzer before shipping.

### Gaps
- No minimum-traffic requirement found for AdMob mediation; no 16 KB status for Meta, Mintegral, Pangle, InMobi, DT Exchange, Liftoff adapters.

## 7. Seasonality

### Takeaway
eCPM peaks in Q4 (December highest in Appodeal's Q4 2024 report) and falls in January; the January drop of 30-50% is from a generic guide, not measured game data.

### Cited Findings
- December recorded the highest eCPM across all formats (Appodeal Q4 2024) — [Appodeal report](https://appodeal.com/the-mobile-ecpm-report-updated-q4-2024-view), via search summary
- Moloco: CPMs tend to drop from Christmas Day and stay low until the first or second week of January — [Moloco](https://moloco.com/blog/unwrapping-seasonal-strategies)
- Liftoff (Nov 2025): Android game CPMs fall sharply mid-December to early January, iOS steadier — [Liftoff](https://liftoff.ai/?p=35325)
- CAS.ai publisher data: January only about 10-12% below the Black Friday peak — [CAS.ai](https://cas.ai/blog/january-as-strong-as-black-friday-record-ua-efficiency-at-cas-ai/)
- 30-50% January drop (generic seasonality guide, weak source) — [Playio Q4 guide](https://blog.playio.co/q4-holiday-advertising-mobile-games)

### Inferences
- The developer's measurements in Dec 2026 are likely at seasonal peak; expect a decline of at least 10-12%, possibly 30%+, in January.

### Gaps
- No Q4 uplift percentage for rewarded in India/emerging markets; no Black Friday to Christmas week-by-week numbers.
