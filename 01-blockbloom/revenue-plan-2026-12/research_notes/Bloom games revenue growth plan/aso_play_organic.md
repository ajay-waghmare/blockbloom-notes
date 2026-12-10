# Google Play ASO and organic growth levers for small casual puzzle games (2025-2026)

Scope note: research was capped at about 15 tool calls. Official Google pages were read where possible; ASO-vendor claims are labelled as observed, not documented. Several areas have no fetched primary source and are listed as Gaps (keyword volumes, Play Points, early access, Editors' Choice paths, in-app-review timing data).

## How does Google Play search and browse ranking work (documented vs observed)?

### Takeaway
Google documents very little about ranking itself; the documented hard levers are metadata policy, Android vitals visibility penalties, and quality bars for featuring. Install velocity, retention and keyword weighting are ASO-vendor inferences, and vendors disagree on details such as whether the short description is a ranking field.

### Cited Findings
- Documented by Google: if an app or game exceeds the bad-behaviour thresholds (user-perceived crash rate 1.09%, user-perceived ANR rate 0.47% overall; 8% for either on a single phone model), Play may reduce its visibility and may show a warning on the store listing. Checked daily on a 28-day average. Google says thresholds are subject to change. — [Android vitals](https://developer.android.com/games/optimize/vitals), [Play Console Help: bad behavior thresholds](https://support.google.com/googleplay/android-developer/answer/9844486)
- Android vitals exclude uncertified devices and app versions not installed via Google Play. — [Android vitals](https://developer.android.com/games/optimize/vitals)
- Observed (vendor, not Google-confirmed): factors listed by AppTweak are metadata, engagement and retention, Android vitals, ratings and reviews, install volume and velocity, update frequency, localisation, category. The article itself cites no Google primary source for these. — [AppTweak ranking factors](https://www.apptweak.com/en/aso-blog/google-play-ranking-factors)
- Observed: title treated as the strongest keyword field; short description (80 chars) and long description (4,000 chars) are indexed; no numeric keyword density target, advice is "repeat main keywords a few times" and avoid stuffing. — [AppTweak](https://www.apptweak.com/en/aso-blog/google-play-ranking-factors)
- Vendors disagree on the short description: one says indexed and conversion-focused, another says indexed, a third says ignored for ranking. One vendor claim of a Feb 2025 retention-beyond-day-30 update could not be verified. — search summary across [MobileAction](https://www.mobileaction.co/blog/google-play-store-ranking-factors/) and [AppTweak](https://www.apptweak.com/en/aso-blog/google-play-ranking-factors)
- Install velocity: vendors say recent velocity matters more than cumulative totals and that installs followed by fast uninstalls can hurt; no quantified thresholds. — [MobileAction](https://www.mobileaction.co/blog/google-play-store-ranking-factors/), [AppTweak](https://www.apptweak.com/en/aso-blog/google-play-ranking-factors)
- AppTweak 2025 stat: 72% of US apps localised the title vs 75% of games (top 1,000); short descriptions localised at about 94-95%. — [AppTweak](https://www.apptweak.com/en/aso-blog/google-play-ranking-factors)

### Inferences
- With 2-8 installs/day, the practical levers are conversion (which Google does let you test) and not tripping the vitals penalty; fine-tuning keyword weights has no documented basis.
- Arrow Bloom starts with zero ratings and zero velocity, so any launch-week installs from owned channels should be treated as seeding velocity (inference, vendor-based).

### Gaps
- No Google document describing weights for title/short/long description, velocity, retention or uninstalls.
- No fetched data on keyword search volume for "block puzzle", "arrow puzzle", "offline games", "no wifi games", "brain games" (needs an ASO tool or Play Console search-term reports).
- No source on US-English vs other-market keyword differences for puzzle.

## Metadata, keywords and listing text

### Takeaway
Stay inside the policy: title at most 30 characters, no emoji, no ranking, price or "best" claims, no Play programme labels, no repetitive keywords. Use plain-language, unique value in the short description.

### Cited Findings
- Title must be 30 characters or less. Prohibited: keyword stuffing, repetitive or unrelated keywords, special characters/all caps to manipulate ranking, exaggerated claims such as "best game ever", "#1"/"Popular", awards, discounts or limited-time free offers, "Editor's choice"/"New" labels, emojis in title/icon/developer name, unattributed testimonials. — [Play Metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842)
- Short description 80 characters maximum. Tips: highlight what is unique in plain language, avoid repeating the same message across short description, screenshots and feature graphic, no "download now" calls to action, no performance claims, use time-neutral copy, localise text, graphics and video. — [Play Console Help: store listing assets](https://support.google.com/googleplay/android-developer/answer/9866151)
- Alt text on every graphic (140 chars or fewer) and captions on videos are supported. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9866151)

### Inferences
- Candidate natural phrases (for the developer to check in an ASO tool, not verified here): "block puzzle", "offline", "brain" in the short description of Block Bloom; "arrow puzzle", "daily puzzle", "40,000 levels" as a factual feature for Arrow Bloom (a factual count is not a ranking claim).

### Gaps
- Long-description limit of 4,000 characters comes only from the AppTweak article; the Google page fetched did not show it.
- No keyword-volume evidence for the target terms.

## Graphics, video and store listing experiments

### Takeaway
Experiments are free and built in but have no published traffic minimum; the console estimates time and installs needed. At about 56 US visitors per 28 days Block Bloom cannot reach significance in the US alone, so test in the largest-traffic listing or accept long runs.

### Cited Findings
- Specs: icon 512x512 PNG 32-bit under 1024 KB; feature graphic 1024x500 JPEG/24-bit PNG no alpha (required, cover for the video); phone screenshots 2-8; promo video via public or unlisted, embeddable, non-age-restricted YouTube URL with ads disabled; only the first 30 seconds autoplay, muted. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9866151)
- Google tips: show real app experience, avoid device frames and fingers, minimal legible text, vibrant colours matching the icon, keep key elements away from edges. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9866151)
- Experiment types: default graphics (icon, feature graphic, screenshots, default language) or localised (text and graphics, chosen languages). One default graphics experiment OR up to five localised experiments at once; up to two variants vs current; traffic split equally; you pick the share of impressions; metrics are unique install clicks, open clicks or pre-registration clicks. — [Play Console Help: store listing experiments](https://support.google.com/googleplay/android-developer/answer/6227309)
- You set a minimum detectable effect (smaller differences are declared a "Draw") and a confidence level (higher lowers false positives but needs more data); the creation page estimates time and installs needed; experiments auto-stop after 6 months. Can run on default and custom listings. Test one asset at a time. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/6227309)
- Google best practice: run at least a week to cover weekday/weekend patterns; avoid too-small variant audiences. — [Android Developers: store listing experiments](https://developer.android.com/distribute/best-practices/grow/store-listing-experiments); [2015 Kongregate tips post (old)](https://android-developers.googleblog.com/2015/10/learn-top-tips-from-kongregate-to.html)
- Effect examples (old/non-matching): SGN changed the Cookie Jam icon background colour for an 8% conversion increase (2015, 200+ employee studio); Splendid Apps (logo maker, not a game) ran 1-3 week tests and saw a 2% India conversion lift. — [SGN story, 2015](https://android-developers.googleblog.com/2015/12/android-developer-story-sgn-game-cookie.html), [Splendid case study](https://play.google.com/console/about/splendid-casestudy/)

### Inferences
- Block Bloom's ~36% US conversion is already high, so a small-detectable-effect test will return "Draw"; set a large MDE (for example 20-30%) and a bold single-asset change (icon), or run it in the localised listing with most traffic.
- Low traffic means a multi-week to multi-month run; the console estimate will say.

### Gaps
- No published minimum traffic for experiments.
- No indie casual-puzzle experiment write-up found with icon or video effect sizes; the promo-video effect on conversion was not quantified from any source.

## Custom store listings

### Takeaway
Up to 50 custom listings, targeted by country, user state, pre-registration, Google Ads (AdMob only currently) or a unique URL. The unique URL is the zero-cost lever for a solo dev: one tailored listing per source (for example an Arrow Bloom daily-puzzle page, a Block Bloom link from a community post).

### Cited Findings
- Targets: country/region, user state (churned, lapsed, non-buyers, buyers), pre-registration, Google Ads campaign, unique custom listing URL, search keywords and custom audiences. One listing per country at a time. — [Play Console Help: custom store listings](https://support.google.com/googleplay/android-developer/answer/9867158)
- Not auto-translated; users without a translation see the default language. Each listing can change app name, icon, descriptions and graphics; contact details, privacy policy and category are shared. Requires a published default listing. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9867158)
- URL format `play.google.com/store/apps/details?id=[package]&listing=[param]`. Ads-targeted listings currently appear on AdMob only (not Play search ads). — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9867158)
- Custom listings for pre-registration show different listings to users in pre-registration countries. — [Play Console: pre-registration](https://play.google.com/console/about/pre-registration/)

### Gaps
- The search-keyword targeting option's availability and eligibility were not verified.
- No measured conversion lift for custom listings.

## Ratings, reviews and the In-App Review API

### Takeaway
Rating level and count affect tile conversion; evidence for exact size is vendor-only (16-30% between 4.5 and 4.0). Block Bloom's 11 five-star ratings is a strength to protect; Arrow Bloom needs a compliant prompt after a positive moment.

### Cited Findings
- API rules: prompt after enough experience of the app; do not prompt excessively; do not ask pre-questions such as "Do you like the app?"; do not modify or overlay the card; Play enforces an undisclosed time-bound quota, so repeated calls may show nothing; do not trigger from a button, redirect to the Play Store instead. Requires Android 5.0+ and Play Core 1.8.0+ (per page). — [Android Developers: In-App Review](https://developer.android.com/guide/playcore/in-app-review)
- In a closed test track, reviews are shared privately with the developer, not published. — [Android Developers: In-App Review](https://developer.android.com/guide/playcore/in-app-review)
- NP Digital (Apr 2024, 49 companies): conversion index 1.00 at 5 stars, 0.96 at 4.5, 0.83 at 4.0. MWM claims 20-30% gap 4.5 vs 4.0 with no method. AppsFlyer's "89% lift 3 to 4 stars" has no traceable primary source. — [NP Digital](https://neilpatel.com/marketing-stats/app-downloads-vs-ratings/), [MWM](https://mwm.ai/glossary/star-rating), [AppsFlyer](https://www.appsflyer.com/blog/tips-strategy/app-ratings-reviews)
- Play tile shows icon, name, rating score and count. — [RevenueCat](https://revenuecat.com/blog/growth/why-ratings-and-reviews-in-aso-are-more-important-than-ever/)
- 96% of featured apps are rated 4.0+, peaking 4.2-4.6 (vendor figure, no primary source). — [AppTweak](https://www.apptweak.com/en/aso-blog/google-play-ranking-factors)

### Inferences
- Prompt after a win moment (for example after a completed level or daily puzzle, a few sessions in), never on a button; keep a "Rate us" link to the Play listing as a separate path.
- Since closed-test reviews are private, Arrow Bloom's zero public ratings at launch is expected.

### Gaps
- Exact quota value is deliberately undisclosed; no data on best-timing conversion.
- Effect of review replies on rating or ranking: no source found.

## Promotional content (LiveOps), Play Points, offers

### Takeaway
"Promotional content" (formerly LiveOps) is the live route for events, offers and major updates; it needs real time-bound in-app events. Higher-tier featuring and premium tools have thresholds far above this developer's scale.

### Cited Findings
- Shown on the store listing and possibly other surfaces (homepage, search). Created at Grow users > Store presence > Promotional content; submitted up to 60 days before start; featuring requests need at least 14 days lead time. Events must be new, user-facing, time-bound and live in-app simultaneously; evergreen or routine events are not accepted (new-user offers excepted). — [Play Console: promotional content](https://play.google.com/console/about/programs/liveopsbeta/), [Play Console Help](https://support.google.com/googleplay/android-developer/answer/12929944)
- Premium growth tools and featuring/deep links are restricted to eligible apps/games meeting thresholds (the page example showed 800,000 active installs/MAU for a baseline). Access to the basic promotional content for all games was suggested but the table text was garbled. — [Premium growth tools](https://play.google.com/console/about/guides/premium-growth-tools/)

### Inferences
- A time-boxed Arrow Bloom event (for example a themed level pack week) could qualify; effects for tiny apps are unmeasured.

### Gaps
- Play Points programme eligibility and measured promotional content effects for small developers: not found.
- Whether promotional content is open to a personal-account game with few installs: the page was ambiguous.

## Launch levers for a new app (pre-registration, featuring, indie programmes)

### Takeaway
Pre-registration is too late for a late-December launch unless already running; the realistic levers are the Indie Games Corner / featuring nomination form and the new-personal-account production steps. Programmes mostly close or have scale requirements.

### Cited Findings
- Pre-registration: choose countries; the 90-day window per country starts when first enabled; Google suggests turning it on 3-6 weeks before launch; one reward per campaign, cannot be edited or deleted after creation; failing to deliver rewards can lead to suspension. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9859047), [Play Console: pre-registration](https://play.google.com/console/about/pre-registration/)
- Indie Games/Up-and-Coming featuring request: for teams of 1-15 with an average rating of 3.8 or higher; submit within about 10 weeks of launch; featuring for eligible new releases comes 1-2 months after release; must be a new launch, not a title update. Partner Program members use "Launch Planning" in Play Console instead. Google says quality must be "great" for featuring. — [Indie Games Featuring Request](https://support.google.com/googleplay/contact/indie_corners), [Featuring review form](https://support.google.com/googleplay/contact/featuring_review)
- March 2026 Google blog says a streamlined in-console game nomination opt-in is planned "later this year"; not confirmed as launched. — [Building a bigger stage](https://android-developers.googleblog.com/2026/03/building-a-bigger-stage.html)
- Google Play Accelerator India 2026: applications ran 4-24 May 2026, up to 20 startups, three months, equity-free, AI-focused; cohort announced 3 Aug 2026. — [Google blog: applications open](https://blog.google/intl/en-in/company-news/empowering-indian-app-innovators-applications-open-for-google-play-accelerator-india/), [2026 cohort](https://blog.google/intl/en-in/announcing-the-2026-cohort-of-google-play-accelerator-india/)
- Indie Games Accelerator (Asia-Pacific, since 2018, 2024 edition 25 developers) and Indie Games Festival (2021/2022 in Europe, Japan, Korea): no 2025/2026 editions found. — [Google Asia blog](https://blog.google/company-news/inside-google/around-the-globe/google-asia/google-plays-indie-games-accelerator-selects-its-biggest-asia-pacific-cohort-yet/), [2022 submissions post (old)](https://android-developers.googleblog.com/2022/06/submissions-now-open-indie-games.html)
- Personal accounts created after 13 Nov 2023 need 12 testers opted in for 14 continuous days in a closed test before applying for production. Secondary sources: a rejected application restarts the clock. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/14151465), secondary: [ProAndroidDev](https://proandroiddev.com/how-to-get-12-testers-for-google-play-closed-testing-and-actually-pass-6a2ab52a0779)

### Inferences
- Submit the Indie Games Corner form for Arrow Bloom right at or just before the late-December launch (inside the 10-week window); rating requirement (3.8+) means early honest reviews from real players matter, since closed-test reviews are private.
- Block Bloom is not a new launch, so it likely does not qualify for the new-release path.

### Gaps
- Early access programme details, "new and updated" surface mechanics, and Editors' Choice nomination paths were not researched with a primary source.
- Whether the Indie Games Festival/Accelerator will run in 2027: no announcement found.

## Localisation

### Takeaway
Listing localisation is a documented recommendation and widely used by competitors; custom listings are not auto-translated.

### Cited Findings
- Google recommends localising text, graphics and video per target market. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/9866151)
- Localised experiments can test text and graphics per chosen language; users on languages with localised graphics are excluded from default graphics experiments. — [Play Console Help](https://support.google.com/googleplay/android-developer/answer/6227309)
- Short descriptions localised in about 94-95% of top listings per vendor. — [AppTweak](https://www.apptweak.com/en/aso-blog/google-play-ranking-factors)

### Gaps
- No data on keyword localisation gains for puzzle games or on machine-translation quality risks; no per-market (India, Brazil, etc.) puzzle keyword data found.
