# Retention and live-ops levers for casual puzzle games on mobile (2025-2026)

Method note: search results were summarised by the search tool and only some pages were fetched in full. Several "2025/2026 benchmark" pages are vendor blogs that re-publish older data (one table labelled Mistplay/2026 is actually AppsFlyer Q3 2022 data; see Q1). No puzzle-only 2025 D1/D7/D30 table from a primary source was found. Items I could not source are listed under Gaps.

## 1. Retention benchmarks for casual/puzzle games (D1, D7, D30; median vs top quartile; genre; region)

### Takeaway
Across all mobile genres, GameAnalytics' 2025 data puts median D1 at about 22%, median D7 just under 4% and median D30 under 1%, with retention falling year on year. The developer's Block Bloom (D1 ~17%, D7 ~4%) is below the all-genre median on D1 and at the median on D7. Genre tables that show puzzle at D1 ~32%, D7 ~12%, D30 ~5% are 2022 AppsFlyer data and are too optimistic for 2025-2026.

### Cited Findings
- GameAnalytics mobile benchmarks (2025 data; 16,262 games, at least 1,000 MAU): D1 top 25% just above 30%, top 10% 40%, top 1% 64-68%; D7 median just under 4%, top 25% 6-7%, top 10% 11-12%, top 1% above 25%; D30 median 0.69-0.79%, top 25% 1.6-1.8%, top 1% 13-15%. Mobile D1 in 2025 declined versus 2024. Genre and India splits are not in this summary. — [GameAnalytics 2026 report summary (Game Dev Reports)](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game)
- Another summary of the same GameAnalytics 2025 data: median D1 about 22%, top-10% D1 about 40%; median D7 about 4%, top-10% D7 about 12%; 75% of projects have D28 below 3%; classic (not rolling) retention; 11,600 games in the 2025 edition. D1, D7 and D30 all declined again in 2025. — [GameAnalytics benchmarks 2025 (Game Dev Reports)](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks); [2025 GameAnalytics benchmarks PDF](https://investgame.net/wp-content/uploads/2025/02/2025-GameAnalytics-Mobile-Gaming-Benchmarks.pdf)
- GameAnalytics 2025: Board, Card and Puzzle games show the highest short- and long-term retention; Q1 2024 edition also says puzzle has the highest D7 of all genres. Puzzle numbers themselves were not quoted in the sources I could read. — [GameAnalytics 2025 summary](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks); [Q1 2024 summary](https://gamedevreports.substack.com/p/gameanalytics-benchmarks-in-mobile)
- Region: GameAnalytics reports the Middle East has the highest average D1/D7/D28 (22.64%, 4.91%, 1.49%); retention is worst in Africa and Asia; India is not broken out in the sources found. Top-quartile D1 in the 2024 edition: iOS 31-33% vs Android 25-27%; top quartile Android-inclusive games about 26-28%, bottom quartile 10-11.5%. — [GameAnalytics 2025 summary](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks); sources disagree on the top-quartile D1 (just above 30% in the 2026 summary above, 26-28% in the 2024-based summary) so treat the cut-off as 26-30%+.
- India: Mintegral's India Gaming Growth Outlook 2026 says 75% of analysed Indian mobile games fail to reach 3% D30, and Android UA in India costs roughly 20x less than the global average. No India D1/D7 figures. — [Media News 4U](https://www.medianews4u.com/75-of-indias-mobile-games-record-below-3-day-30-retention-mintegral-report/); [Indian Television](https://indiantelevision.com/iworld/indias-gaming-edge-is-cheap-installs-but-player-retention-lags-report/)
- Adjust: average gaming D1 of 27% in 2025 (as cited by a secondary blog). — [Segwise](https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies.md)
- OLD DATA (AppsFlyer Q3 2022, republished by Mistplay and Segwise with 2026 framing): Match D1 32.65 / D7 13.98 / D30 7.15; Puzzle 31.85 / 12.18 / 5.35; Tabletop 31.30 / 11.90 / 5.51; Hyper casual 29.31 / 5.90 / 1.38. These are pre-decline and should be used only for relative genre ordering (match and puzzle strongest, hyper-casual weakest). — [Mistplay benchmarks page](https://business.mistplay.com/resources/mobile-game-retention-benchmarks); [Segwise](https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies.md)
- Block Blast (closest comparable to Block Bloom), third-party estimates conflict: Udonis (AppMagic/Sensor Tower) D1 26.1%, D7 4.1%, D30 1.1%; MAF D1 26.7%, D7 13.4%, D30 7.1%; Gamigion (citing Sensor Tower) D1 51%, D7 32%, D30 21%. Block Blast is reported as ad-only (no meaningful IAP, about $66k lifetime IAP per Udonis) and reached 70M DAU / 300M MAU in January 2026 (about 23% DAU/MAU). — [Udonis](https://www.blog.udonis.co/statistics/block-blast); [MAF](https://maf.ad/en/blog/block-blast/); [Gamigion](https://www.gamigion.com/?p=24040); [PocketGamer.biz](https://www.pocketgamer.biz/block-blast-reaches-70m-daily-active-users-and-300m-monthly-active-users-worldwide)
- Hyper-casual ad-driven genre table (secondary): D1 20-30%, D7 5-10%, D30 under 2%. — [Gamigion/benchmark roundup via search](https://www.gamigion.com/mobile-gaming-benchmarks-2025/)

### Inferences
- Block Bloom's D7/D1 ratio (4/17 = 0.24) is better than the 2025 all-genre median ratio (about 4/22 = 0.18), so the leak is mostly the first day (FTUE and first-session reward), not the later habit curve. This is the developer's own number versus GameAnalytics medians, so it is an inference, not a published finding.
- A realistic 4-8 week target for a small indie is D1 22-26% and D7 6-7% (GameAnalytics top-quartile D7 is 6-7%); D30 above 2% would be top-quartile. These targets are derived from the cited quartiles.
- With about 25 DAU, cohort sizes are tiny (a D1 of 17% is about 4 players of a 25-player cohort), so single-day readings are noise; pool 2-3 weeks of installs before judging any change.

### Gaps
- No primary-source 2025 puzzle-only (or block-puzzle, sort, merge, match-3) D1/D7/D30 table was found; most are paywalled (GameAnalytics GameIntel, Sensor Tower, AppsFlyer).
- No India-specific D1/D7 for casual Android; only the Mintegral D30 finding.
- Block Blast retention estimates are mutually inconsistent; cohort definition unknown.

## 2. Onboarding / FTUE (D1 levers)

### Takeaway
The evidence is mostly vendor and practitioner case studies, not controlled tests of tutorial length. The consistent pattern: fewer choices, visual direction (hand pointer, arrows), a short tutorial that ends in a win, and fast first reward lift D1 by roughly 10% to 66% relative in individual reports.

### Cited Findings
- A GDC 2016 soft-launch deck (deltaDNA/Thumbspire; OLD, 2016) reports D1 rising from 15% to 25% (+66% relative) in two iterations after reducing menu choices and adding visual directions. — [GDC 2016 slides](https://www.slideshare.net/slideshow/gdc-top-soft-launch-strategies-for-awesome-metrics/72910231)
- A Gamedeveloper.com tutorial-optimisation post reports a 10% increase in 1-day retention. — [Gamedeveloper.com](https://gamedeveloper.com/business/how-to-optimize-the-tutorial-for-your-game)
- Nitro Games (vendor case study, PlaytestCloud) reports tutorial pass rate reaching 90% and improved D1. — [PlaytestCloud](https://start.playtestcloud.com/case-studies/nitro-games)
- Unity's puzzle FTUE example spends six levels introducing the core loop; guidance: split the tutorial into many steps, then condense to fewer effective ones; match length to mechanic complexity. — [Unity](https://unity.com/how-to/10-first-time-user-experience-tips-games)
- Roblox onboarding docs suggest A/B testing a guided arrow against dialogue and measuring completion per step. — [Roblox Creator docs](https://create.roblox.com/docs/production/game-design/onboarding)
- Difficulty: a SayGames producer says players who stall on a hard level may be pausing rather than churning, and a "too hard" level sometimes gives the best retention, so test rather than assume. — [PocketGamer.biz](https://www.pocketgamer.biz/how-saygames-uses-game-analytics-to-balance-difficulty-in-hybrid-puzzle-games/)
- Unsourced/weak claims seen in secondary blogs: "good onboarding lifts retention up to 50%" (Strivecloud, no baseline); "about 60% of players quit games that get too hard too quickly" (MoldStud). Treat as unverified. — [Segwise](https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies.md)

### Inferences
- Arrow Bloom's hand pointer plus praise voice matches the practices above; the testable variables are (a) tutorial steps before first free play, (b) time to first reward, (c) whether level 1-5 can be failed. Instrument step completion per tutorial step before launch so D1 can be diagnosed.
- For Block Bloom, D1 17% is a candidate for a first-session audit (first-time reward, a guaranteed early high score, shorter menus) rather than more meta features.

### Gaps
- No controlled test isolating tutorial length in a puzzle game. No measured "time-to-first-reward" benchmark found.

## 3. Daily habit loops: daily rewards, streaks, streak protection, calendars, daily challenges

### Takeaway
Direction is strongly supported (streaks, daily jackpots and daily challenges are standard in top puzzle games) but hard measured effects on D7/D30 are scarce; the best numbers are from Duolingo (not a game) and from a Redecor meta feature.

### Cited Findings
- Duolingo A/B test of the "Streak Wager" (spend in-game currency betting to keep a 7-day streak) raised D1, D7 and D14 retention, largest lift at D7 (+14%); D30 not stated. Not a puzzle game; secondary reporting. — [Duolingo blog on streak habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit/) (figures as relayed in search summary; verify against the original)
- Streak freezes are presented by Duolingo as a way to absorb missed days; Duolingo expanded to up to two freezes at once; a smaller app (Wewards) says Jokers and freezes further lifted retention, without a figure. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit/); [Wewards](https://www.wewardapp.com/blog/how-we-built-the-streak-feature-to-boost-user-retention-and-create-healthy-habits)
- Redecor's "My Design Journal" (a collection/journal feature, not a streak) reportedly raised D14 and D30 retention by 11% each and revenue 6% (company internal data, secondary report). — [LinkedIn post cited in search](https://ar.linkedin.com/in/rodolfokurchan)
- Royal Match daily jackpot (Lava Quest) replaces a simple daily login bonus: short, solvable in the first session of the day, and described as converting new players into daily "regulars". Rollout to new players typically within week one. — [Naavik](https://naavik.co/digest/live-ops-trends-powering-mobile-puzzle/)
- Win-streak events (Royal Match, Toon Blast "Super Light Ball") reported "impressive" revenue increases; no numbers given in the Deconstructor of Fun piece (2024), whose quantified source is a Naavik article that I could not retrieve. — [Deconstructor of Fun, Aug 2024](https://www.deconstructoroffun.com/blog/2024/8/5/win-streak-the-gift-that-keeps-on-giving)
- Mistplay survey claim: 69% cite daily streak/engagement bonuses and 52% cite in-game events/challenges as strategies for strong D30 in puzzle (survey of UA-platform data, interest-conflicted). — [Mistplay puzzle trends](https://business.mistplay.com/resources/puzzle-game-trends)
- Caution on causality: "users who use feature X retain better" is selection bias; an uplift needs an A/B or holdout. — [PlaySuper case study via search](https://mobidictum.com/world-of-carrom-retention-case-study/)

### Inferences
- Block Bloom already has streaks, daily challenge and quests, so the likely gains are in reward timing (daily reward claimable inside the first session of the day, as in Royal Match) and in loss-protection (a free streak freeze, a paid-by-rewarded-ad streak repair that doubles as a rewarded-ad slot). The repair-via-rewarded-ad idea is an inference consistent with the Duolingo freeze evidence and the Unity/AdMob rewarded-video evidence; no direct measurement found.

### Gaps
- No D7/D30 uplift number for streak freeze/repair in a puzzle game. No measured effect of a 7-day login calendar. No A/B data on daily challenge in block-puzzle titles.

## 4. Push notifications and reminders on Android; Google Play policy

### Takeaway
On Android 13+ (API 33) notifications are off by default and the app controls when the runtime prompt shows if it targets API 33+. Android opt-in historically was high (80-95%) but the post-Android-13 rates are not published; ask in context after the first win, never on first launch. Evidence that reminders cause retention is correlational.

### Cited Findings
- Android 13+: POST_NOTIFICATIONS is a runtime permission; new installs have notifications off until granted; if the app targets API 33+, it fully controls when the dialog shows; if it targets 12L or lower, the system shows it at the first activity after a channel is created (typically app start). — [Android Developers](https://developer.android.com/develop/ui/views/notifications/notification-permission)
- Official guidance: wait and let users familiarise first; trigger the prompt from a user action (for example tapping an alert bell) or after the third or fourth app launch; show an in-context rationale screen only if shouldShowRequestPermissionRationale() is true; explain why. — [Android Developers](https://developer.android.com/develop/ui/views/notifications/notification-permission)
- If the app targets 12L or lower and the user taps Don't allow even once, there is no re-prompt until reinstall or the app targets 13+; swiping the dialog away leaves state unchanged; users can see the daily notification count and revoke at any time. — [Android Developers](https://developer.android.com/develop/ui/views/notifications/notification-permission)
- Vendor claims on denial: after "Don't allow" the system dialog generally cannot be shown again, so use an in-app pre-prompt; MoEngage notes a cap of two system-dialog displays before sending users to settings. — [Airship](https://www.airship.com/blog/brands-on-notice-with-android-13-default-opt-out/); [MoEngage](https://www.moengage.com/blog/drive-push-opt-ins-android-13-sdk/); [OneSignal](https://documentation.onesignal.com/release-notes/android-13-push-notification-developer-update-guide)
- Pre-Android 13 baselines (Airship 2023, vendor data, games): Android opt-in 95% (p90), 90% (median), 63% (p10); iOS 60% / 44% / 17%. Android push open rates were low: median 4 notifications per month with a 2% yearly open rate; p90 35 per month with 5.5%. — [Mistplay benchmarks page](https://business.mistplay.com/resources/mobile-game-retention-benchmarks)
- Airship (2023, via Mistplay): games that send push within the first 90 days have 3x the retention of those that don't (correlational). — [Mistplay](https://business.mistplay.com/resources/mobile-game-retention-benchmarks)
- Pushwoosh 2025: gaming push opt-in benchmark does not exceed about 75% on iOS; higher opt-in associates with higher DAU, but Pushwoosh found no correlation between opt-in rate and D1 retention. A PocketGamer.biz chart: 55% of opt-in users retained in month one vs 29% of opt-out (correlational). — [Pushwoosh](https://www.pushwoosh.com/blog/game-app-push-notifications.md); [PocketGamer.biz chart](https://www.pocketgamer.biz/r/PG.Biz/Chart+of+the+Week/news.asp?c=55917)
- Google Play policy: USE_FULL_SCREEN_INTENT became special app access for apps targeting Android 14+ (deadline 31 May 2024), reserved for alarm and call-style uses; the Device and Network Abuse policy prohibits using it to force interaction with disruptive ads or notifications. No 2025 notification-specific policy change was found. — [Google Play Console help](https://support.google.com/googleplay/android-developer/answer/16559646?hl=en); [Android Developers Blog, Oct 2023](https://android-developers.googleblog.com/2023/10/announcing-policy-updates-to-support-app-quality-on-google-play.html)

### Inferences
- Plan for a soft pre-prompt after the first completed level or first daily-challenge completion ("remind me when tomorrow's challenge is ready"), then the system dialog on tap. Because a denial is hard to reverse, do not spend the one shot on first launch. Ensure targetSdk is 33+ for Arrow Bloom and Block Bloom so timing is under developer control.
- Notification evidence favours few, specific, event-tied messages (daily challenge ready, streak about to break, event ending) over frequent generic ones; the vendor medians show most games send only about 3-4 per month, and Play policy risk is about disruptive/full-screen use, not ordinary reminders.

### Gaps
- No published Android 13+ opt-in rate by prompt timing. No controlled data for reminder frequency vs retention; no measured effect of streak-at-risk pushes in puzzle games.

## 5. Live-ops for small teams (seasonal events, weekend events, skins, leaderboards, collections)

### Takeaway
Top puzzle games run a stack of daily jackpot, weekly leaderboard and seasonal collection events. Market data shows puzzle revenue growing in 2025, and short events are said to raise LTV, but no source quantifies a small team's Christmas event.

### Cited Findings
- Casual puzzle live-ops converge on: daily jackpot (Royal Match Lava Quest), weekly leaderboard events with a personal milestone track, and two-month "endless album" collections (modelled on Monopoly Go). Sensor Tower iOS US data in the article: relative D90-to-D1 retention converging at about 25% and about 38 minutes/day across leading titles. Royal Match cut level-completion coin rewards by about 30% to offset inflation from endless collections. — [Naavik](https://naavik.co/digest/live-ops-trends-powering-mobile-puzzle/)
- AppMagic: puzzle revenue +8.1% and downloads +8.5% in the 2025 LiveOps report; H1 2025 casual report has puzzle at +13.24% revenue vs H1 2024; casual live-ops are mostly tuned for session length and short-term retention rather than long-term engagement. — [Mobidictum on AppMagic](https://mobidictum.com/appmagic-liveops-report-2025/); [AppMagic Casual LiveOps H1 2025](https://appmagic.rocks/files/img-blog/Casual_LiveOps_Report_H1_2025.pdf)
- Project Makeover's album event is associated with a 31.46% revenue spike in the period (AppMagic summer 2025 write-up; attribution unclear). — [AppMagic summer 2025](https://appmagic.rocks/blog/Summer-LiveOps-2025)
- Mobidictum on Gossip Harbor: short events lift LTV because they bring players back more often. — [Mobidictum](https://mobidictum.com/?p=208601)
- AppMagic has a Winter 2025 live-ops tactics write-up; I did not read its contents. — [AppMagic Winter 2025](https://appmagic.rocks/blog/Winter-LiveOps-2025)

### Inferences
- With ad revenue as the only monetisation, an event's value is more rewarded-ad views per DAU plus return visits; the Winter Bloom 14-21 Dec event (7 days) can be judged by sessions per DAU, D1 return of event participants and rewarded impressions per DAU versus the prior week, using a before/after comparison since ~25 DAU cannot support an A/B test.
- Cadence a solo developer can sustain, based on the formats above: one daily item (daily challenge), one weekly item (a small leaderboard or milestone track), one seasonal item per 2-4 weeks reusing the same event template with new art. This is a recommendation derived from the sources, not a measured optimum.

### Gaps
- No measured effect of seasonal (Christmas/New Year) events on retention or revenue for a small team; no weekend-event data; no limited-time-skin conversion data for ad-driven games.

## 6. Difficulty, progression and meta-layers for long level lists

### Takeaway
The best rigorous evidence says easier or adaptive difficulty improves retention, and that "churn at a hard level" must be read with care. Meta-layers (collections, journals, decoration) show reported D14/D30 lifts around 11%.

### Cited Findings
- A Columbia Business School field experiment with 300,000+ players of a Candy Crush-style game found lowering difficulty increased immediate engagement and long-term retention, and higher long-term revenue. — [Columbia Business School brief](https://business.columbia.edu/research-brief/digital-future/easier-games-more-revenue)
- Angry Birds Dream Blast study (168 levels, about 95,000 players) relates level pass rate to churn (no play for 7 days) to flag high-churn levels before release. — [arXiv 2008.12937](https://arxiv.org/pdf/2008.12937v1)
- Average attempts per level is a direct difficulty metric linked to churn. — [arXiv 2401.17436](https://arxiv.org/pdf/2401.17436v1)
- SayGames: tracks fail rate, churn, attempts and duration on new levels released to a limited audience; a stall can be a pause rather than churn. — [PocketGamer.biz](https://www.pocketgamer.biz/how-saygames-uses-game-analytics-to-balance-difficulty-in-hybrid-puzzle-games/)
- Redecor "My Design Journal": D14 +11%, D30 +11%, revenue +6% (company data). — [LinkedIn post cited in search](https://ar.linkedin.com/in/rodolfokurchan)
- Endless album collections and achievement tracks are the dominant meta in top casual puzzle games (see section 5). — [Naavik](https://naavik.co/digest/live-ops-trends-powering-mobile-puzzle/)

### Inferences
- For Arrow Bloom's 40,000 levels: log attempts, fail rate and time per level from day one, and treat any level whose attempts are well above its neighbours as a candidate for a rewarded-ad skip or hint rather than a nerf, since the ad-funded model benefits from the hint-for-rewarded-ad exchange. A simple collection or progress journal is a cheaper meta-layer than decoration for a solo developer. These are recommendations from the evidence, not tested.

### Gaps
- No published numbers for a "churn wall" threshold. No data on decoration meta-layers in ad-only games.

## 7. How retention maps to LTV and revenue; ad frequency and retention

### Takeaway
For an ad-only game, revenue is roughly the sum over days of retention times ad revenue per DAU, so every extra retained day adds revenue linearly. Rewarded video appears retention-friendly while interstitials are riskier; the data are vendor-sourced.

### Cited Findings
- AdMob case study (Deguci Games, "publisher results 2025"): moving from heavy interstitials to rewarded video at natural pauses gave ARPDAU +10%, D30 retention +5% and rewarded revenue +30%; individual results vary. — [AdMob case study](https://admob.google.co.in/home/resources/deguci-games-boosts-arpdau-by-10-percentage-with-rewarded-video/)
- Tapjoy/ironSource-type analysis (2022; OLD; correlational): users who completed a rewarded ad in week one had D30 retention of 50%+ vs a 13% benchmark; D30 rose from 53% to 68% with more views; average user spend +326% and sessions +34%. Engaged vs non-engaged users, so selection bias. — [Unity blog](https://unity.com/blog/understanding-the-impact-of-rewarded-ads-on-iap-retention-and-engagement)
- Unity: interstitials are not chosen by the user and can cause churn; casual players tolerate them more than mid-core. — [Unity blog](https://unity.com/ja/blog/3-ways-to-optimize-the-ad-experience-for-your-users)
- PocketGamer.biz experiment write-up: reordering ad placements alone raised interstitial revenue 24% with no frequency-cap change and no visible added frustration. — [PocketGamer.biz](https://www.pocketgamer.biz/what-five-in-game-ad-experiments-taught-us-about-player-behaviour-and-revenue/)
- CAS.AI guidance (recommendation, not measurement): logic/puzzle titles favour rewarded plus banners over interstitials. — [CAS.AI](https://cas.ai/?p=9178)
- Supersonic D30 playbook: D30 depends on D14, which depends on D7, D3 and D1. — [Supersonic](https://supersonic.com/learn/blog/d30-playbook-retention/)
- Bain-attributed claim via secondary blog: a 5% retention increase can lift profit 25-95% (sector-general, not games). — [Segwise](https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies.md)

### Inferences (worked arithmetic, illustrative; assumptions stated)
- Simple model: revenue per install over 30 days = ARPDAU x (sum of retention across days 0-30, i.e. expected active days). Assume ARPDAU of Rs 1.0 per active day (an assumption, not a sourced figure; replace with the developer's own).
- Using only the developer's D1 17% and D7 4% with a rough interpolated decay (D2 ~11%, D3 ~8%, D4-D6 ~6-5%, D14 ~2.5%, D30 ~1.2%), expected active days in the first 30 days is about 1 (install day) + about 0.17 + 0.11 + 0.08 + 0.06 + 0.05 + 0.045 + 0.04 + the D8-D30 tail of about 0.7 = roughly 2.3 active days, so about Rs 2.3 per install.
- If D1 rises from 17% to 22% (+29% relative) and the whole curve scales up proportionally, expected active days rise to about 2.8, so about Rs 2.8 per install, about +22% (the install-day "1" does not scale). If rewarded ad views per DAU also rise (for example from 1.0 to 1.3 at the same value), ARPDAU rises 30%, so the product is about 1.22 x 1.3 = 1.59x, i.e. about +59% revenue per install. This shows why session depth (ads per DAU) and retention multiply.
- ARPDAU +10% and D30 +5% (Deguci) compound to about 1.155x on the D30-weighted revenue.
- Sizing: at about 25 DAU the absolute revenue is small, so the 4-8 week objective is mainly to raise D1/D7 and install volume rather than to optimise ad load; ad changes should be tested after retention work or on cohort-matched weeks.

### Gaps
- No independent, non-vendor study of banner or interstitial frequency vs retention. No India-specific ad ARPDAU for puzzle. No sourced rewarded-ad-per-DAU benchmark for block puzzle.

## Source-quality notes for the report writer
- Most reliable: Android Developers docs, Google Play policy pages, GameAnalytics (via summaries), Columbia Business School and arXiv papers, AdMob case study (still a vendor result).
- Weak or interested: Mistplay, Pushwoosh, Airship, MoEngage, OneSignal, Segwise, MAF, Gamigion (vendors selling services); Tapjoy/ironSource analysis is correlational and from 2022.
- Date-mislabelled: the Mistplay/Segwise genre table is AppsFlyer Q3 2022.
- Several figures here (Duolingo +14% D7, Redecor +11%) were relayed by search summaries from secondary posts; verify against originals before quoting in public.
