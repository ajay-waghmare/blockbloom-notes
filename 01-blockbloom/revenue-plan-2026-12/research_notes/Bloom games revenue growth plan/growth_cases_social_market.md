# Growth cases, organic social, market and portfolio strategy for small puzzle games (2023-2026)

Research depth note: this was a short pass (about 15 tool calls). Several areas have thin or no solid evidence; those are listed under Gaps. Older sources are labelled.

## 1. Case studies: solo/indie puzzle games growing from near zero

### Takeaway
I found no verified post-mortem of a solo Android puzzle game going from tens of daily players to meaningful ad revenue with numbers for installs, DAU and revenue. The nearest evidence is anecdotal (TikTok carousels to 1,000 users, a puzzle game that took off a year after launch via TikTok) and sobering (a 350k-download puzzle game whose developer said revenue never matched effort).

### Cited Findings
- A solo creator grew a daily riddle game to 1,000 unique users with no marketing spend, mainly from TikTok picture carousels (about 3K impressions each, occasional spikes to about 20K). TikTok was the strongest free channel; Discord and Reddit rarely went viral but gave useful feedback; X, Facebook, Instagram and YouTube had negligible organic reach. No conversion, retention or timeline given. — [PocketGamer.biz](http://www.pocketgamer.biz/how-a-solo-creator-scaled-a-daily-game-to-1000-users-without-writing-a-single-line-of-code/)
- The same creator checked TikTok analytics for top performers, had ChatGPT find patterns in colour, brightness and theme, and generated new images from those patterns. Short video clips underperformed static carousels for them. — [PocketGamer.biz](http://www.pocketgamer.biz/how-a-solo-creator-scaled-a-daily-game-to-1000-users-without-writing-a-single-line-of-code/)
- Storyteller (solo dev Daniel Benmergui; a PC puzzle game, not mobile): the dev thought it would die out, but sales rose a year after launch; asked the cause he said "TikTok, spontaneously". — [GamesRadar (via search result)](https://gamesradar.com/games/puzzle/indie-dev-thought-their-puzzle-game-would-just-die-out-but-a-weird-sales-curve-and-tiktok-virality-led-to-great-success-a-year-after-launch)
- Tiny Terraces (idle farming, not puzzle; mostly PC): many YouTube Shorts gave about 1.1M views; TikTok and Twitter each over 300k views; mobile was 16.8% of net revenue. — [Gamepressure](https://www.gamepressure.com/newsroom/how-much-can-you-earn-as-an-indie-dev-tiny-terraces-creator-share/zb889b)
- Frantic Architect (puzzle) reached 350k+ App Store downloads in two weeks; its developer later wrote that simple gameplay limits IAP earnings and revenue never matched development time without endless re-skinning, and said he quit indie game dev. Secondary summary only; not read in full. — [TheLinuxCode summary](https://thelinuxcode.com/how-my-mobile-game-got-365k-app-store-downloads-in-2-weeks-and-why-i-quit-indie-game-dev/)
- GravityShot (small physics puzzle, Godot): the developer reports modest launch numbers, expected for a solo dev with no marketing in a saturated market. — [GameDo postmortem (via search result)](https://gamedo-live.pages.dev/news/gravityshot-postmortem-shipping-mobile-game-godot)
- Older (Jan 2021), a hyper-casual hit, for scale only: Stacky Dash reached 100k+ downloads a day after Supersonic took over publishing and pushed TikTok; the original publisher's CPI had been too high to scale. Over 200 videos/playables tested; Facebook CPI fell $0.40 to $0.25; D1 retention 36% to 39%, D7 10% to 14%. Publisher-funded, not a solo case. — [PocketGamer.biz (2021)](http://www.pocketgamer.biz/how-tiktok-helped-stacky-dash-achieve-100000-downloads-a-day/)

### Inferences
- Ad-revenue maths for the developer's goal (my arithmetic, not a sourced benchmark): ad ARPDAU = impressions per DAU x eCPM / 1000. With US-heavy traffic the current game earns about $0.27/day on ~25 DAU, roughly $0.011 per DAU. Rs 5k/month (~$54, about $1.8/day) needs roughly 6-7x the current revenue; at the same revenue per DAU that is about 165 DAU, and more if the audience shifts to India (lower eCPM, see section 4).
- Realistic organic wins in the sources are hundreds to low thousands of users, not tens of thousands; the Rs 5k goal sits inside that range only if traffic is retained, not one-off.

### Gaps
- No verified solo-dev Android puzzle case with installs, DAU, revenue and timeline. Reddit (r/gamedev, r/androiddev, r/IndieDev) and Indie Hackers post-mortems were not searchable here; worth a manual search for "ad revenue" + "DAU" posts.
- Installs needed for $50-$500/month: not found as a sourced figure; use the formula above with the developer's own measured impressions per DAU.

## 2. Organic social, Reddit, press and conversion

### Takeaway
Evidence says TikTok (carousels and short clips) is the best free reach for a tiny game; Reddit and Discord give feedback more than installs; other platforms give negligible organic reach for a new account. There is no measured view-to-install conversion rate from developers in what I found.

### Cited Findings
- TikTok carousels worked, X/Facebook/Instagram/YouTube organic reach was negligible for this solo dev. — [PocketGamer.biz](http://www.pocketgamer.biz/how-a-solo-creator-scaled-a-daily-game-to-1000-users-without-writing-a-single-line-of-code/)
- YouTube Shorts volume (many posts) delivered about 1.1M views for Tiny Terraces, more than TikTok or Twitter for that game. — [Gamepressure](https://www.gamepressure.com/newsroom/how-much-can-you-earn-as-an-indie-dev-tiny-terraces-creator-share/zb889b)
- Reddit rules: advice found was dated and generic: read each subreddit's sidebar for self-promotion limits, the old "10% rule", weekly self-promo threads exist in some game communities, and storytelling posts beat ads. Current r/AndroidGaming rules were not found. — [Gamezebo](https://www.gamezebo.com/game-development/how-to-get-reddit-to-notice-your-game/); [GTSTU guide](https://gtstu.com/?p=5080)

### Inferences
- Puzzle-specific formats (satisfying clears, "only 1% can solve", daily challenge) were not evidenced by data in my sources; treat as hypotheses to test with the developer's own analytics. A daily-puzzle game (Arrow Bloom) fits the carousel/"today's puzzle" format that worked for the riddle game.
- Use per-post tracking (distinct Play Store referrer links or UTM) to measure conversion yourself.

### Gaps
- Not found: measured view-to-install rates; r/AndroidGaming, r/puzzles, r/incremental_games, r/IndieGaming current promotion rules; Product Hunt or mobile-press (e.g. Android Police, TouchArcade) outreach results; posting cadence benchmarks; Discord results.

## 3. Influencer / creator partnerships on a small budget

### Takeaway
Vendor guides put micro-creator videos at low hundreds of dollars, which is already large against a Rs 5k/month goal; evidence of results for puzzle games is absent. Quotes are inconsistent and vendor-sourced.

### Cited Findings
- Gaming TikTok video: $150-$1,500; general TikTok creators with 10-100k followers: $200-$800; about 45.5% of micro-creator cost responses were under $500 per deliverable (2026 Influencer Marketing Hub as cited). — [Launchpoint](https://www.launchpointhq.com/guides/rates/how-much-do-gaming-micro-influencers-charge)
- Short-form gaming CPM about $8-$24 (TikTok) and $8-$59 (Shorts) for 2025 launches; target CPI $2-$8 per that guide; Genera Games aimed at about $1 blended CPI. — same Launchpoint page; [AdExchanger on Genera](https://www.adexchanger.com/mobile/genera-games-is-playing-around-with-influencer-marketing-and-scoring-results/)
- An older Tenjin claim of $10-$30 per micro-influencer video looks outdated. — [Tenjin](https://tenjin.com/blog/what-is-the-creator-economy/)
- Offering an exclusive code, skin or character improves CPI for micro-influencer posts. — [Launchpoint](https://www.launchpointhq.com/guides/rates/how-much-do-gaming-micro-influencers-charge)

### Inferences
- If a paid install costs $1-$2 and a US-ish ad-supported user yields on the order of cents per day, payback needs a long retention curve; paid creators are unlikely to pay back at the developer's current revenue per DAU. Free "gameplay clip" swaps or gifting may be the only sensible tier.

### Gaps
- No sourced results for a puzzle game on a micro-creator budget; no India-specific rates.

## 4. Market: block puzzle and arrow/escape puzzle on Google Play

### Takeaway
Block Blast dominates downloads (356m in 2025) but its revenue estimates conflict by orders of magnitude. Arrow puzzles had a 2025 boom (peak downloads in June, 9 to 86 "arrow" titles) led by three big players; most monetise via ads. The block subgenre is the smallest by IAP revenue and Color Block Jam holds ~75% of it.

### Cited Findings
- Block Blast was the most downloaded mobile game of 2025 at 356.2m (App Store plus Google Play) per PocketGamer.biz; MAF cites AppMagic at about 368.3m. — [PocketGamer.biz](https://www.pocketgamer.biz/the-most-downloaded-mobile-games-of-2025); [MAF](https://maf.ad/en/blog/top-mobile-games-2025/)
- Block Blast revenue sources conflict: MAF gives roughly $584k/day, about $17.5m/month (IAP only, ads excluded); Udonis gives under $10k for 2025, which is implausible and unverified. Treat both with caution. — [MAF](https://maf.ad/en/blog/block-blast/); [Udonis](https://www.blog.udonis.co/statistics/block-blast)
- Block subgenre (Naavik, 2025): about $183m IAP; Color Block Jam (Rollic) about 75% of it; downloads up 39.4% YoY; monetised by interstitials, rewarded video and IAP for time/lives/power-ups; US D30 retention about 4% (Sort about 8%, Screw about 17%). Overall puzzle 2025: 9.7bn downloads, $10bn IAP. — [Naavik](https://naavik.co/digest/how-niche-subgenres-are-reshaping-the-mobile-puzzle-market/)
- Arrow puzzles: downloads peaked June 2025 and have cooled; IAP revenue hit a new high in September; most monetise mainly through ads. Lifetime downloads: Lessmore (Miniclip) 138m, Amaze Go (Oakever/Learnings) 105m, Easybrain 87m; the top three are far ahead on revenue. — [Mobilegamer.biz](https://mobilegamer.biz/data-digest-top-ad-spender-stats-arrow-game-analysis-homescapes-hits-774m-installs-more/)
- Titles with "arrow" in the name rose from 9 (2024) to 86 (2025), per AppMagic as summarised by a search result; I did not verify this in the primary AppMagic post. — [AppMagic blog](https://appmagic.rocks/blog/q2hybridcasual-2025)
- Arrows - Puzzle Escape (Lessmore): third-party estimate IAP 70% / ads 30%, $200k+/month; another site claims $250k/day ad revenue. Conflicting, low-confidence. Reviews complain about ad load; clones (Arrow Out, Arrow Maze, Arrow Escape Puzzle with 10K+ downloads) exist. — [AppGoblin](https://appgoblin.info/apps/6748397500); [Gamigion](https://www.gamigion.com/?p=28396)
- Ad eCPM: US rewarded roughly $13-$30; India rewarded about $0.70-$3.96 and blended about $1.50 in one modelled blog estimate (not measured); India leads impressions but US dominates eCPM earnings (Tenjin 2023). — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026); [Vmobify](https://vmobify.com/blog/casual-game-marketing-strategy)

### Inferences
- The arrow niche is crowded and led by publishers with UA budgets; a small clone competes on search/store listing and daily-puzzle hook, not on scale. Differentiation sources named in the portfolio article: out-executing on level design (Block Out vs Color Block Jam) and adding a new dimension to a mechanic. 40,000 levels is a content moat only if levels feel varied.
- The developer's US-heavy revenue ($0.27/day) is consistent with US eCPM being far above India's; adding India installs raises DAU but little revenue.

### Gaps
- No sourced Google Play-specific revenue or download estimates for individual arrow clones or small block games; no retention data for arrow puzzles; no Play featuring case study found.

## 5. Portfolio strategy: many small games on one template

### Takeaway
Trade press describes template reuse as the efficient way to ship many games, with the studio betting on the pipeline rather than any single title; no source gives revenue per title or the share of titles that earn.

### Cited Findings
- Template reuse is "the most efficient way to build new games", failed projects feed the template, but it locks the studio into a genre. Three plays: convert ad-based demand to IAP, out-execute a rival on level design, or add real innovation. Grand Games' Car Match underperformed and its block puzzle was called "two months early" in the article's double-down framing; no explicit kill thresholds or cross-promotion discussed. — [PocketGamer.biz](https://www.pocketgamer.biz/the-winning-portfolio-strategies-of-2026-with-two-and-a-half-gamers/)
- Screw Jam (Rollic) peaked near $200k/day in 2024 then faded; Screwdom (Vietnam) took the formula and runs about $300k/day: fast-follow with a twist can win. — same article
- Sokpop (Steam, almost 100 games; not mobile): cross-promotion and discovery from many small games helped; revenue-doubling claim is self-reported. — [Game Developer](https://www.gamedeveloper.com/game-platforms/how-one-of-sokpop-s-almost-100-steam-games-became-a-big-hit)
- A casual-app developer targets 50-100 apps (sudoku, solitaire, puzzles) to gain search traffic across the portfolio; self-reported, no figures. — [PocketGamer.biz via search](https://www.pocketgamer.biz/indie-mavens-on-lots-of-small-games/)
- Counterpoint: Kevuru Games argues that making many games hoping one hits makes no sense for an indie. — [Kevuru](https://kevurugames.com/blog/indie-game-development-the-all-you-need-guide-to-revenues-most-profitable-genres-monetization-bonus)
- Older (2013, label clearly): small-game portfolios justified by cross-promotion opportunities; three to six months per game suggested; no revenue per title. — [PocketGamer.biz (2013)](https://www.pocketgamer.biz/stateside-why-hedging-your-bets-across-multiple-mini-titles-is-becoming-the-secret-to-success-on-the-app-store/)

### Inferences
- With an AI-built template, the cheap bet is to cross-link Block Bloom and Arrow Bloom (in-app "more games" row, shared store listing branding), and to double down on whichever shows better D1/D7 retention, since both are unproven.

### Gaps
- No data on the fraction of titles in a small portfolio that earn meaningful revenue, per-title revenue, or kill criteria.

## 6. Holiday (Christmas/New Year) launch timing

### Takeaway
Late December to mid-January ("Q5") is the cheapest window for paid installs and has more free-time downloads, but it is crowded and mostly vendor-sourced. For an organic-only launch the cost advantage is irrelevant; the audience and review-window effect matter more.

### Cited Findings
- Liftoff: lowest CPI on iOS and Android in the week of New Year's Day, rising again through January; Playio places "Q5" at about Dec 25 to mid-January when commerce advertisers pull back. — [Liftoff](https://liftoff.ai/es/?p=35325%2F); [Playio](https://blog.playio.co/q4-holiday-advertising-mobile-games)
- Naavik warns that Q5 crowding raises competition for long-tail developers. — [Naavik](https://naavik.co/digest/navigating-q5-mobile-uas-hidden-quarter/)
- Appodeal: downloads can jump up to 30% after Christmas. — [Game World Observer](https://gameworldobserver.com/2024/12/09/holiday-ua-strategies-appodeal-publishing-mobile-games)
- Older: Pocket Gems said do not launch in the holiday rush unless the game is holiday-themed. — [PocketGamer.biz (older)](https://www.pocketgamer.biz/want-to-get-your-game-noticed-during-the-holidays-forget-it-and-wait-until-january-says-pocket-gems)

### Inferences
- A late-December release can ride post-Christmas download growth; plan a New Year puzzle/daily-streak theme. December also leaves little time for pre-launch buzz.

### Gaps
- No indie-specific measured result for holiday launches on Google Play.
