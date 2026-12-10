# DAU sprint research: 23 to 100+ daily players by 31 Dec 2026 (Arrow Bloom + Block Bloom)

Date of research: 10 Dec 2026. Fills gaps only; the five earlier notes (user_acquisition, aso_play_organic, growth_cases_social_market, retention_liveops, internal_baseline_and_panels) already cover CPI tables, Reddit generalities, LiveOps thresholds, custom listings and tCPA volume rules. Labels: [MEASURED] = Ajay's own data, [DOC] = Google/vendor documentation, [EST] = my estimate, [GAP] = not found, check yourself. Several search tools returned summaries, not full pages; items marked (summary) were not opened in full.

## 0. Bottom line (read this first)

The target needs about +77 daily players in 3 weeks. At 2-7 organic installs a day and Rs 280 per real player (Rs 840 / 3, measured), paid Tier-1 volume cannot get there: 77 daily players is roughly 77 x (1/D1-ish returning share) installs per day. Realistic stack, in order of yield per rupee:

| Lever | Real DAU added by 31 Dec (EST) | Cost | Confidence |
|---|---|---|---|
| Cross-promotion Block Bloom <-> Arrow Bloom inside own apps (house ads / own card) | +5 to +20 (Arrow Bloom only after its production launch) | Rs 0 | Medium |
| India/low-cost-market App campaign optimised on a mid-funnel event (new campaign, 10+ day learning) | +20 to +60 only if budget is about Rs 1,500-3,000/day; Rs 500/day gives +5 to +15 | Rs 15k-60k for the window | Low-medium; junk risk |
| Re-engagement push (existing installed base) | +1 to +4 per send (1.5% open measured) | Rs 0 | High that it is small |
| Reddit / communities (3-5 well-made posts) | +3 to +25 installs per good post, mostly day 0-2, DAU +2 to +8 | Rs 0 | Low |
| Short video (3 weeks, new account) | +0 to +10 | Rs 0 + time | Low |
| Promotional content (Holiday Bloom 24 Dec) | +0 to +10 (Block Bloom) | Rs 0 | Low; eligibility unclear |
| Pre-registration (Arrow Bloom, 1 week) | +0 to +10 | Rs 0 | Low; see 3b |

A 100-DAU day by 31 Dec is plausible only with a paid low-cost-market push that is already running by about 14-16 Dec plus the free levers stacked. State it to Ajay as a stretch target, not a base case. Also note: DAU measured with a 14-17 Dec India push will include many one-day players; define "real" as opened on 2+ days or finished tutorial.

## 1. Google Ads App campaigns for volume in low-cost markets

### 1a. CPI and the existing numbers
- Earlier notes already hold AppsFlyer Android puzzle CPI (India $0.10, Vietnam $0.22, Indonesia $0.26, Philippines $0.29, Mexico $0.44, Brazil $0.49) and Playio ranges (SEA $0.20-0.60, LATAM $0.15-0.60, India $0.08-0.30). Not repeated. No source found for Egypt, Nigeria, Pakistan, Bangladesh puzzle CPI [GAP]; expect India-like or lower CPI with weaker ad revenue [EST].
- [MEASURED] Old India campaign: Rs 2.28 per reported install (about $0.025), below every benchmark range. That is a warning sign for quality, not a win: nobody knows how many opened the game. Check it in Firebase before reusing the setup.
- [MEASURED] Tier-1 test: about 9 ad installs, 3 real players, so only about a third of reported installs became players; real cost per player about Rs 280 ($3.0). If low-cost markets show the same 1-in-3 ratio, Rs 2.28 per install becomes about Rs 7 per real player, which is cheap but each player earns a small fraction of Tier-1 ad revenue.

### 1b. Optimising for real players, not installs
- [DOC] Google: pick an in-app action with enough volume; if fewer than 10 people a day complete it for the campaign, choose another action. Optimisation target cannot be changed in an existing campaign; a new campaign is needed. Source: support.google.com/google-ads/answer/7619907 (summary).
- [DOC] Google guidance: about 30 conversions a day for the AI to learn well (iOS guide and install checklist), wait for about 100 conversions before judging cost per conversion, avoid edits before that (summary of Google help pages). A solo app with a Rs 1,000/day budget cannot reach 30 tutorial_complete a day in India unless CPI is about Rs 2-3 and about 40% finish the tutorial: Rs 1,000 / Rs 2.5 = 400 installs x 40% = 160 events, so it works in India at that CPI; it does not work in Tier-1 (Rs 1,000 / Rs 300 = 3 installs).
- [DOC] Budget-to-target floor for tCPA in App campaigns for installs: daily budget at least 10x the target CPA (15x for engagement-type). Example: target CPA Rs 10 for tutorial_complete needs at least Rs 100/day, but the 30/day volume need implies about Rs 300+/day. (summary)
- [DOC] Learning period: Google's older page says up to 7 days, the install checklist says leave alone for at least 10 days. Plan for 10-14 days of volatility. Because campaign must start about 14-16 Dec to leave 2 weeks, delay costs the target.
- tCPI vs tCPA: tCPI buys installs (junk-prone); tCPA with an in-app event buys the event. Recommended order [EST]: start tCPA on tutorial_complete (or level_5 if it fires 30+ a day) in India only, with a generous target (about 2x your wished cost) to drive volume; widen markets only after day 10. A third-party vendor says optimising on shallow events like tutorial can be gamed by fake events (vendor claim, 22% invalid installs, self-reported) so cut sources by checking D1 return per country and per app-campaign network (summary).
- Event choice trade-off: level_5 is a better proxy for a real player than tutorial_complete but fires 2-3x less. Importing events from Firebase/GA4 is a documented route (Google Ads linked to Firebase; mark the event as a conversion).
- Location setting: choose "Presence: people in or regularly in your targeted locations" (not "interest") so Egypt/Nigeria etc. are not shown to people elsewhere [EST from Google Ads location-option behaviour; confirm in the UI].
- Spotting and cutting junk: compare Google Ads installs with Firebase first_open and day-1 return per country; exclude any country where D1 return is below about 10% of installs after 100+ installs [EST threshold]; watch for sudden spend spikes with flat sessions; app-campaign placements cannot be excluded individually, so the only levers are country, bid and event [DOC-derived]. Never judge on Google's install count.
- Speed of spend: a new App campaign usually does not hit its daily budget on day 1; it ramps over several days [EST, common practitioner experience; not documented]. At Rs 500-1,000/day expect 70-100% pacing after day 3-4. Google also lets a day spend up to 2x budget (documented for Google Ads in general).
- Realistic outcome [EST]: Rs 1,500/day in India at Rs 3-8 per install = 190-500 installs a day, of which 25-40% open on day 1 and 8-15% return on day 2 (typical casual D1 20-30% overall [see retention_liveops.md]). A stable campaign adds DAU roughly equal to the cohort of the last 2-3 days that still plays: +30 to +80. Two weeks at Rs 1,500 = about Rs 21,000. This is the only lever that can credibly reach 100 inside 3 weeks.
- Risk: low-cost-market players earn very little ad revenue; the sprint buys a DAU number, not revenue. Also AdMob eCPM from India is a fraction of Tier-1 (see ad_monetization.md).

## 2. Reddit and communities

I could not open reddit.com from this tool (blocked), so subreddit rules are not verified. Treat every rule below as [GAP]: read each sidebar before posting.
- General (summary of gtstu.com guide, July 2026 paraphrase): the old site-wide 10:1 guideline is gone; mods apply their own rules; account of at least a week old is often needed to pass automod; roughly 1 in 10 of your posts promotional; r/gaming bans developer self-promotion; r/IndieDev and r/IndieGaming are receptive to dev posts, GIFs and short videos; r/playmygame exists for sharing games and feedback.
- r/AndroidGaming: one indie case study (Game World Observer, 2022) found it and r/playmygame among the most useful; the same dev advised against large gaming subs for small titles. Current rules: [GAP], often requires a "Developer / Self-promotion" flair and a Play link; check.
- r/androidapps: [GAP], usually apps with a store link and a "[DEV]" style tag; check.
- r/puzzles: [GAP]; tends to be about physical/logic puzzles, expect low installs.
- r/IndieGaming, r/IndieDev: GIF/video-first, Saturday-style showcase threads in some of them [GAP]; low conversion for a mobile install.
- r/MobileGaming: [GAP]. r/playmygame: feedback and testers, good for Arrow Bloom feedback.
- Formats that work for a solo dev (summary): a short GIF of one satisfying escape, then a personal story ("I made a calm no-timer puzzle..."), ask for feedback not downloads, Play link in a comment, answer every reply.
- Realistic installs from a good post [EST]: a typical small-dev post gets 5-30 upvotes and 3-25 installs; a rare hit (500+ upvotes) 100-500 installs. No measured conversion data found [GAP]. DAU effect is small and mostly day 0-2.
- Do not ask for upvotes, reviews or installs in exchange for anything (see section 7).

## 3. Google Play levers

a. Promotional content (ex-LiveOps) [DOC]
- Submit at least 4 days before start (approval up to about 4 days); if featuring is requested, at least 14 days before; earliest 60 days before; max event length 4 weeks; start date more than 24 h ahead. Sources: support.google.com/googleplay/android-developer/answer/12932541 and Play Console programme page.
- Eligibility for small apps: [GAP]. Google says it is for apps meeting "premium growth tools" criteria; the earlier note found thresholds near 800,000 active installs for featuring. For Holiday Bloom (24 Dec): submit by about 18 Dec at the latest to get 4 days; featuring cannot make it (14 days). Expect no or tiny effect. Try it only if the Console shows the section; it costs 20 minutes.

b. Pre-registration [DOC]
- The help page does not require a production release first; it requires content declarations, and for personal accounts created after 13 Nov 2023 the testing requirements (12 testers, 14 days). You upload a bundle, set countries; campaigns last at most 90 days per country; up to 2 apps at once; users get a Play push at launch and eligible devices auto-install (Android M+, Play 19.2+, app up to 200 MB on cellular). Users with a test build do not get the push. Source: support.google.com/googleplay/android-developer/answer/9859047.
- For Arrow Bloom (launch 20-24 Dec): a one-week window will collect few sign-ups without traffic; Play shows a pre-register button but does not promote it widely [EST]. Worth turning on only because it is free and the launch push is Google's, but expect 0-30 sign-ups. Do not claim "pre-register now" in listing text (call to action policy). Whether Arrow Bloom, currently in closed test, can enable it before production: the page says not required, but the Console gate may differ [verify in Console].

c. New-app visibility
- No documented "new app boost" [GAP]. Indie Hackers posts claim an evaluation period and 2-6 weeks before broad keyword ranking appears (anecdote). Do not plan DAU on it. Google's own Dec 2025 recap mentions Apps Home growth and curated spaces only.

d. Store listing experiments [DOC]
- No minimum traffic published. Console returns "More data needed" if short; run at least 1 week; up to 2 variants vs current. With 2-7 organic installs a day an experiment on the default listing would take many weeks to settle: skip for this sprint [EST]. Custom store listings by country/URL are covered in aso_play_organic.md; use a unique-URL listing per community post/video for attribution.

e. In-App Review API [DOC]
- Do not trigger it from a "rate me" button; quota is time-bound and undocumented, the app cannot tell whether the prompt was shown; quota not enforced on internal test track. Ask after a positive moment (level cleared with 3 stars, not after a bump). Source: developer.android.com/guide/playcore/in-app-review. It lifts rating count, not DAU.

## 4. Cross-promotion between own apps

- AdMob house ads [DOC, thin]: free house-ad campaigns promote your own apps in your own ad units via mediation; created at AdMob > Campaigns > Create campaign, goal type "mediated"; Google recommends "Google optimized for backfill" for house campaigns. Formats supported per ad unit (banner/interstitial/rewarded/native) were not stated on the page I could open [GAP, verify in AdMob]. Source: support.google.com/admob/answer/6162747 and /answer/3212684 (summary).
- Block Bloom has 23 DAU; even a 3-5% click-through on a banner/card gives only about 1 install a day. Most value arrives after Arrow Bloom is in production (~20-24 Dec): about 10 days at best. [EST] +2 to +6 DAU for Arrow Bloom by 31 Dec. The sample is small; do not overbuild.
- In-app "more games" card [DOC-derived]: allowed under Play's ads/monetisation policy if it is not deceptive, does not look like a system notification, does not redirect to Google Play without informed user action, and matches the app's age rating; children-audience apps have stricter rules. Source: support.google.com/googleplay/android-developer/answer/9857753 (summary). Use a plain card on the home/settings screen, never an auto-opening Play page. Block Bloom is a puzzle-with-ads app so a card is low risk; no incentive for tapping.
- Firebase In-App Messaging: targets by Analytics audiences; supports cards/modals/banners; Google Play stated limits on promotion tactics apply. A cross-promo audience of 23 DAU is tiny; the in-app card is cheaper to ship than FIAM only if no code change is possible. FIAM needs the SDK in the build (check the shipped Block Bloom build) [verify].

## 5. Re-engagement push

- [MEASURED] about 1.5% open rate in these games.
- Benchmarks [summary of Pushwoosh 2025]: action-game CTR Android 0.82% (Q4 2024-Q2 2025), iOS 0.46%; so 1.5% is above the one game-specific number I found [GAP: no clean casual-puzzle open rate]. Android 13+ opt-in fell from about 85% to about 67% after the runtime permission (Batch, via search summary) and many games see 40-60% [EST].
- What lifts open rate [EST, standard practice]: local-evening send time (7-9 pm local; Holiday Bloom 24 Dec), one clear reason (event, streak about to break, Daily Bloom), rich image, segment by last-seen 2-7 days, max about 1 a day. Frequency: the 1.5% open already at "at most one a day" is typical.
- Yield: with a base of a few hundred reachable devices, 1.5% is a handful of players per send. It will not move 23 to 100; run it on Holiday Bloom 24 Dec and Daily Bloom streaks because it is free.
- Ask for the notification permission after the first level cleared, not at launch (Play and Android guidance; also raises opt-in).

## 6. Short video (Shorts / Reels / TikTok)

- No measured organic baseline for a new puzzle account found [GAP]. Evidence: puzzle gameplay clips are described by Jestr's data lead as high-virality because viewers solve along (GameDiscoverCo, Apr 2026, paid-creator context); TikTok carousels gave a solo riddle game about 3K impressions each with rare 20K spikes (earlier note); Puzzlit's top-10 climb used paid creators.
- Realistic for 3 weeks, new account, posting daily [EST]: 0-20 posts reach under 1,000 views, 1-3 reach 5-50K; install conversion from view is often 0.01-0.1%; so 0 to about 10 installs and under 5 DAU. Cadence: 1 a day (Shorts + Reels + TikTok same clip). Hook formats for puzzles: the "can you see the right first tap?" freeze-frame, a satisfying clear with the praise voice, a wrong tap with a bump and a hint, 7-second loops with no talking. Keep claims true (no timer, plays offline). Add a unique custom-listing URL to measure.
- Mark: cannot move installs fast alone; value is content to reuse in ads and listing.

## 7. Prohibited or risky

- Incentivised installs and ratings: Google's policy says inflating ratings, reviews or installs by illegitimate means, including incentives (money, goods, "the equivalent"), is a violation; incentivised ratings/reviews are always banned; incentivised installs are filtered and can lead to removal. Source: android-developers.googleblog.com/2017/06/google-plays-policy-on-incentivized.html (summary; 2017, check the current Developer Program Policy "Store listing and promotion / Ratings, reviews and installs" page).
- Avoid: "install Arrow Bloom for coins" in Block Bloom (a reward for an install is an incentivised install; rewarded ads for watching are fine), review swaps with other developers, install/review exchange groups, paid review services, bots and click farms, incentivised-install networks, misleading ad creatives (showing gameplay the app lacks), notifications posing as system alerts, deceptive redirects to Google Play without a user tap.
- Cross-promo rewards: a coin gift for tapping an ad of your own other game is risky; keep it as a plain card.
- Metadata: no "#1/best/top/free/new/sale", no calls to action in title/short description/graphics; no ratings or award claims.
- Reddit: vote manipulation, alt accounts, asking for upvotes, reposting the same link in many subs; also in paid campaigns do not target children if the app is not designed for them.

## 8. Recommended plan (cheapest first)

1. Today to 12 Dec: add GA4/Firebase conversion events (tutorial_complete, level_5) and verify they fire at 30+/day in a quick test; link to Google Ads.
2. 12-14 Dec: new India-only App campaign (tCPA on tutorial_complete or level_5, presence setting, Rs 1,500/day if Ajay approves, Rs 500/day minimum), Block Bloom only. Judge on D1 return in Firebase on day 7; cut countries or event if D1 under 10%.
3. 14-24 Dec: Block Bloom -> Arrow Bloom plain "more games" card and a house-ad unit; Arrow Bloom -> Block Bloom the same.
4. 15-30 Dec: 3-5 community posts with a clip + a unique custom-listing URL each; 1 short a day.
5. 24 Dec: Holiday Bloom push at local evening to everyone opted in.
6. Daily: log Google Ads installs vs Firebase first_open vs D1 per country in one small sheet; report real DAU and cost per real player.

## Sources
- https://support.google.com/google-ads/answer/7619907 (in-app action volume) - summary
- https://support.google.com/google-ads/answer/7100895 and /answer/12073727 (App campaign bidding) - summary
- https://support.google.com/google-ads/answer/14104492 (App campaign best practices) - summary
- https://services.google.com/fh/files/misc/app_campaign_for_installs_checklist.pdf - summary
- https://www.tapper.ai/protect/google-ads/app-campaigns (vendor claim on fake in-app events)
- https://support.google.com/googleplay/android-developer/answer/12932541 (promotional content)
- https://play.google.com/console/about/programs/promotionalcontent/
- https://support.google.com/googleplay/android-developer/answer/9859047 (pre-registration)
- https://support.google.com/googleplay/android-developer/answer/14151465 (testing and production access)
- https://support.google.com/googleplay/android-developer/answer/12053285 (store listing experiments)
- https://developer.android.com/guide/playcore/in-app-review
- https://support.google.com/admob/answer/6162747 and /answer/3212684 (house ads)
- https://support.google.com/googleplay/android-developer/answer/9857753 (ads/monetisation policy)
- https://support.google.com/adspolicy/answer/6258274 (app ad requirements)
- https://android-developers.googleblog.com/2017/06/google-plays-policy-on-incentivized.html
- https://android-developers.googleblog.com/2025/12/notes-from-google-play-2025.html
- https://www.pushwoosh.com/blog/push-notification-benchmarks/ and https://pushwoosh.com/blog/android-13-opt-in-rates-research
- https://batch.com/blog/case-studies/benchmark-notifications-push-crm-mobile
- https://gtstu.com/promote-indie-game-reddit-without-ban/
- https://gameworldobserver.com/2022/01/11/developer-benjamin-kobe-recommends-against-using-large-gaming-subreddits-to-promote-small-indie-titles
- https://newsletter.gamediscover.co/p/everything-you-want-to-know-about (puzzle video virality)
- https://mwm.ai/articles/puzzlit-puzzles-made-social-explodes-2026-04-13
- https://www.indiehackers.com/post/google-play-search-ranking-for-a-new-app-how-it-works-846deab504 (anecdote)

## Not verified (list for Ajay)
Current subreddit rules (reddit.com blocked); Play Console eligibility for Promotional content on a small app; whether pre-registration can be enabled while Arrow Bloom is in closed test; AdMob house-ad formats; Egypt/Nigeria/Pakistan/Bangladesh puzzle CPI; any measured view-to-install rate for new video accounts. All install/DAU yields marked EST are my estimates, not sourced.
