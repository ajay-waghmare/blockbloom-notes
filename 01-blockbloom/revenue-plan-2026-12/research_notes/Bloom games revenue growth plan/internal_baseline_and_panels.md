# Internal baseline and analysis-panel results: Block Bloom and Arrow Bloom revenue plan (data as of 10 Dec 2026)

Conventions: money is GA4 USD converted at Rs 92.5 per $. AdMob's own 1-7 Dec earnings equal GA4's, so no AdMob uplift is applied. Sources are cited by label: GA4 pull 10 Dec 2026; developer journal <date>; 27 Nov plan; forecast panel 10 Dec 2026; strategy panel 10 Dec 2026. Panel numbers are quoted exactly; where a sceptic corrected a lens, the corrected figure is given and marked "sceptic-corrected". Both panels are subjective judgements on thin data (about 36 days of ad revenue, 25-34 daily players, one dominant payer), not measurements.

## 1. Baseline: daily revenue, players, new installs, run rate

### Takeaway
Block Bloom earns about $0.22-0.27 a day (about Rs 610-750 a month), all from ads; IAP is $0 on every day. Ad revenue began on 9 Nov, peaked in the paid-burst week of 19-25 Nov ($0.50/day), and has settled at about $0.27/day with 22-33 daily players.

### Cited Findings
- Monthly: Oct $0 (224 new installs, average 20.1 daily players); Nov $7.476 = Rs 692 (368 new, average 31.4 daily players); Dec 1-9 $2.927 = Rs 271 (36 new, average 24.3 daily players). Total 9 Nov - 9 Dec $10.403. Ad revenue was $0 from 1 Oct to 8 Nov. [GA4 pull 10 Dec 2026]
- Seven-day blocks (ad $ total / $ per day / average daily players): 1-7 Oct 0 / 0 / 17.1; 8-14 Oct 0 / 0 / 23.1; 15-21 Oct 0 / 0 / 18.9; 22-28 Oct 0 / 0 / 20.9; 29 Oct-4 Nov 0 / 0 / 18.1; 5-11 Nov 0.942 / 0.135 / 13.7; 12-18 Nov 1.171 / 0.167 / 32.7; 19-25 Nov 3.526 / 0.504 / 58.6; 26 Nov-2 Dec 2.894 / 0.413 / 27.3; 3-9 Dec 1.871 / 0.267 / 24.1. [GA4 pull 10 Dec 2026]
- December daily rows (revenue $ / daily players / new installs): 1 Dec 0.015 / 22 / 3; 2 Dec 1.040 / 28 / 1; 3 Dec 0.070 / 26 / 4; 4 Dec 0.197 / 19 / 1; 5 Dec 0.353 / 21 / 4; 6 Dec 0.175 / 33 / 11; 7 Dec 0.303 / 24 / 5; 8 Dec 0.217 / 22 / 5; 9 Dec 0.557 / 24 / 2. Best day 2 Dec at $1.040. [GA4 pull 10 Dec 2026]
- November paid burst: daily players reached 99 on 18 Nov (78 new), then 79/48, 70/41, 82/50, 72/30 on the following four days (daily players / new), and fell back to about 30 within a week. [GA4 pull 10 Dec 2026]
- Run rate: 3-9 Dec averages $0.2674/day = about Rs 742 a month. On 9 Dec one Australian organic player gave about $0.46 of the day's $0.557; without that day the rate is about $0.22/day = about Rs 610 a month. [GA4 pull 10 Dec 2026; developer journal 10 Dec 2026]
- Concentration: one US high-end device was 47.8% of 30-day revenue (Rs 429 of Rs 897; GA4 total for 9 Nov - 8 Dec $9.64 = Rs 897); the Australian organic player gave Rs 63.68 across day 0-1, 68.9% of the 3-day revenue. [developer journal 8 Dec 2026; developer journal 10 Dec 2026]
- 3-day read, 8-10 Dec: 36 daily players, 7 new, Rs 92.46 GA4; Tier-1 93.4% of revenue; formats Rewarded 86.2%, Banner 13.8%, Interstitial 0. [developer journal 10 Dec 2026]
- 30-day totals to 8 Dec: 420 daily-player-days, 376 new, 262 app-remove events (69.7% of new installs). [developer journal 8 Dec 2026]
- Forecast and strategy panels both adopt a current run rate: forecast Rs 750-1,000 a month (Rs 950 used for December); strategy sceptics put do-nothing at about Rs 19/day ex-whale (about Rs 25/day with it), December do-nothing about Rs 720 and January do-nothing Rs 440-500 after a 20-25% eCPM drop. [forecast panel 10 Dec 2026; strategy panel 10 Dec 2026]

### Inferences
- The jump from Oct $0 to Nov $7.5 is ads being switched on plus the paid burst, not organic growth. The organic base is about 22-33 daily players and 1-5 new installs a day (6 Dec, with 11, is the outlier).
- A single player can swing a day or a month by 50% or more.

### Gaps
- The 30-day tier table below sums to $9.711 against about $10.4 in the daily series for roughly the same window; the difference was not reconciled and is possibly a country-attribution or window effect.
- The GA4 script's tail failed ("Cannot read properties of undefined (reading 'map')"), so IAP-by-format and format-by-date data were not delivered; IAP figures come from developer journals.

## 2. Revenue per player-day by tier, and ads by format x tier

### Takeaway
Tier-1 (US/GB/CA/AU/NZ/IE) is under 10% of players but about 77% of 30-day revenue, at $0.089-0.107 per player-day, about 40x India and Rest. Rewarded in Tier-1 is the largest line; every Tier-1 format rate rests on very small samples.

### Cited Findings
- Last 30 days (ad $ / $ per player-day / player-days / average daily players / new per day): Tier-1 7.459 / 0.0888 / 84 / 2.8 / 1.30; India 0.443 / 0.0022 / 205 / 6.8 / 2.33; Rest 1.809 / 0.0024 / 741 / 24.7 / 8.97; All 9.711 / 0.0094 / 1,030 / 34.3 / 12.60. [GA4 pull 10 Dec 2026]
- Last 14 days: Tier-1 3.958 / 0.1070 / 37 / 2.6 / 1.21; India 0.282 / 0.0038 / 74 / 5.3 / 0.86; Rest 0.525 / 0.0021 / 249 / 17.8 / 2.29; All 4.765 / 0.0132 / 360 / 25.7 / 4.36. [GA4 pull 10 Dec 2026]
- Top earners: 14 days US $3.49 (17 users), AU $0.46 (1), IN $0.28 (24), KR $0.23; 30 days US $6.95 (36 users). [GA4 pull 10 Dec 2026]
- Ads by format x tier, last 14 days (revenue $ / impressions / eCPM $ / impressions per player-day): Banner: India 0.016 / 151 / 0.11 / 2.04; Rest 0.148 / 603 / 0.24 / 2.42; Tier-1 1.102 / 263 / 4.19 / 7.11. Interstitial: India 0.012 / 13 / 0.93 / 0.18; Rest 0.039 / 10 / 3.91 / 0.04; Tier-1 0.751 / 9 / 83.39 / 0.24. Rewarded: India 0.253 / 45 / 5.63 / 0.61; Rest 0.338 / 78 / 4.34 / 0.31; Tier-1 2.106 / 41 / 51.37 / 1.11. The Tier-1 interstitial and rewarded eCPMs rest on 9 and 41 impressions. The interstitial has been off since 6-7 Dec via Remote Config. [GA4 pull 10 Dec 2026; developer journal 10 Dec 2026]
- AdMob console, 1-8 Dec: $2.16, match rate 51.7%, rewarded eCPM about $30 on 59 impressions, banner $0.65 eCPM, interstitial $0.07 total; the current version's (1.20.4) rewarded show rate 44.74%. [developer journal 8 Dec 2026]
- The strategy panel's sceptics regressed Tier-1 value: raw Tier-1 revenue per player-day is Rs 9.9 (14 days); regressed Rs 6-8; Tier-1 lifetime value Rs 6 (range 4-8), not Rs 10; about 60% lands in the install month (about Rs 3.6). India Rs 0.35 and Rest Rs 0.19 per player-day. Rewarded eCPM regresses toward $15-25. [strategy panel 10 Dec 2026]

### Inferences
- $0.0888 x 92.5 = Rs 8.2 per Tier-1 player-day (30 days); $0.107 x 92.5 = Rs 9.9 (14 days). The 27 Nov plan needs Rs 5.5+, so per-player value is not the gap; Tier-1 player count and retention are (forecast panel sceptic).

### Gaps
- No per-tier retention split in the pulls. Mediation fill gain (match rate 51.7%) is unmeasured.

## 3. IAP, retention, store traffic

### Takeaway
IAP revenue is zero. Retention is weak (D1 17%, D7 4%, organic). The store page gets little Tier-1 traffic, although the few US visitors convert strongly.

### Cited Findings
- IAP $0 to date. 30-day events to 8 Dec: 119 offer_shown, 10 offer_tap, 5 purchase_result, 0 paid. A $0.99 (Rs 49 India) starter pack is in version 1.20.5 (build 51). [developer journal 8 Dec 2026; developer journal 9 Dec 2026]
- Retention: D1 17% and D7 4% (organic), the same figures as the 27 Nov plan's "today" row. Paid cohort D1 1 of 9 (11.1%), D3 0 of 3. [forecast panel 10 Dec 2026; 27 Nov plan; developer journal 10 Dec 2026]
- Play, 28 days: 1.22K installs, DAU 30, MAU 235, DAU/MAU 13.3%, rating 4.923 (13 ratings), listing conversion 21.2%, daily user loss 20.3 vs daily acquisition 28.3. [developer journal 8 Dec 2026]
- Store traffic: US converts 35.71% (20 of 56) but gets only 56 visitors per 28 days; Explore clicks down 61% to 35; Search visitors 622 to 100; a 1M+-install competitor ranks first for "block bloom"; external UTM installs in 28 days 0. [developer journal 9 Dec 2026]
- FCM, 90 days: 780 sends, 4 opens (1.5%). [developer journal 8 Dec 2026]
- Versions: 1.20.4 (build 50) is at 80% and drives about 99% of revenue; 1.20.5 (build 51: starter pack, new icon, onboarding fix) is at 20% but queued under Managed publishing needing a "Publish changes" click, so it has 0 human users. Remote Config v14: interstitial off, Winter Bloom 14-21 Dec, Holiday Bloom 24 Dec - 3 Jan (draft). [developer journal 9 Dec 2026; developer journal 10 Dec 2026]

### Inferences
- With about 1.2 Tier-1 new players a day, even a 1% buyer rate gives under one purchase a month; the starter pack is a long shot, not a revenue line (strategy panel rates it high-variance, Rs 100-400 steady).

### Gaps
- Retention figures are from the panels' fact pack and the plan; cohorts are small (n of 3-9 for paid).

## 4. The December paid test (Google Ads, Tier-1 English)

### Takeaway
The first paid stage failed every gate: about Rs 93 per opened install against a Rs 35 gate, day-1 return 11% on 9 users against 22% on 40+, and about 4% revenue return. The campaign was paused on 8 Dec; the wallet of Rs 3,271 was preserved.

### Cited Findings
- Test: Tier-1 English app-install campaign in 6 Tier-1 countries, 4-8 Dec. Spend Rs 886.87 (18% GST on top) for 29 Google-Ads-reported installs (Rs 30.58 each per Ads), against only 7-9 human opens in GA4. Cost per opened install about Rs 93-120 against the Rs 35-45 gate. Cohort D1 11% (n = 9), cohort revenue Rs 37 (about 4% return). Paused 8 Dec. [developer journal 8 Dec 2026; developer journal 10 Dec 2026]
- Spend figure differs by source: the panels' fact pack and the earlier journal read give Rs 838; the final journal figure is Rs 886.87. The forecast panel computes Rs 838 / 9 = about Rs 93 (about Rs 110 with GST). [forecast panel 10 Dec 2026; developer journal 10 Dec 2026]
- Strategy panel arithmetic: break-even install cost incl. GST is about Rs 5-6 at Tier-1 lifetime value Rs 6; the measured Rs 93 is far above it. [strategy panel 10 Dec 2026]
- Forecast sceptic: a Rs 2.4k re-test buys about 26 installs, below the n >= 40 gate; chance a re-test passes about 10%, not 25-30%. [forecast panel 10 Dec 2026]

### Inferences
- The 29 vs 9 gap is a measurement difference (ads-counted installs vs GA4-visible opens); the plan's gate required at least 80% of installs visible in GA4.

### Gaps
- n = 9; true CPI and retention could differ, but nothing in the data supports restarting paid before retention improves.

## 5. The 27 Nov "Rs 10k a month" plan

### Takeaway
The plan targeted Rs 10k a month (Rs 333/day, about $3.6/day), reached on a BASE case as a Rs 10k run rate by end of Feb 2027 and the first full Rs 10k month in March, funded by staged paid acquisition with kill gates. Stage 0, the first gate, failed (section 4), so Stages 1-3 did not run.

### Cited Findings
- Starting point then: Rs 35-51/day, 68% from one US device. [27 Nov plan]
- Stages: Stage 0 Rs 2,800 test from 4 Dec; Stage 1 Rs 5,000 (Winter Bloom) only if Stage 0 passes; Stage 2 Holiday Bloom only if Stage 1 passes; Stage 3 always-on Rs 150-300/day from 4 Jan; cap Rs 10k a month; 18% GST verified; wallet topped up Rs 2,000 on 3 Dec. Peak cash Rs 8,438 (BASE); worst case -Rs 1,058 (stop after Stage 0). [27 Nov plan]
- Economics: a Tier-1 install worth Rs 10 over 180 days against Rs 27 cost today; needs D1 30% / D7 12% and Rs 5.5+ per Tier-1 player-day. Product steps: build 47 retention sprint, 48 toolchain and mediation, 49 purchases. [27 Nov plan]
- Stage 0 gates (read 11 Dec): cost per opened install <= Rs 35, paid D1 >= 22% (n >= 40), first-clear >= 70%, crash-free >= 99.5%, >= 80% of installs visible in GA4. Kill switches include CPI above Rs 45 (3-day average). [27 Nov plan]
- What happened: Rs 93 per opened install vs Rs 35, D1 11% (n = 9) vs 22%, about 4% return; campaign paused 8 Dec, ahead of the 11 Dec read. 3-9 Dec revenue of about Rs 25/day is under 8% of the plan's Rs 333/day. [developer journal 8 Dec 2026; developer journal 10 Dec 2026; GA4 pull 10 Dec 2026]

### Inferences
- The BASE case is invalidated by the Stage 0 failure; both panels replace it (sections 6-7).

### Gaps
- No formal 11 Dec gate write-up exists yet; the failure is read from the 8-10 Dec journal numbers.

## 6. Forecast panel, 10 Dec 2026

### Takeaway
A Rs 10k month is unlikely in 2027; the central path reaches about Rs 4.2k by Dec 2027, so expect roughly late 2028; about 10% chance by Dec 2027. Probabilities of a Rs 10k month: by Mar 2027 1%, by Jun 2027 3%, by Dec 2027 10%.

### Cited Findings
- Month table, Block Bloom + Arrow Bloom = total (Rs): Dec 2026 950+0=950; Jan 900+0=900; Feb 1000+50=1050; Mar 1250+150=1400; Apr 1450+300=1750; May 1650+450=2100; Jun 1850+600=2450; Jul 2050+750=2800; Aug 2250+850=3100; Sep 2400+950=3350; Oct 2600+1050=3650; Nov 2750+1150=3900; Dec 2027 2950+1250=4200. [forecast panel 10 Dec 2026]
- Earliest 2027-09 at best (needs organic D1 >= 25-30%, a properly powered paid re-test with CPI <= Rs 35, interstitials back for Tier-1, mediation lift, Arrow at 10+ installs/day); a lucky whale month could reach about Rs 6-7k but is not a run rate. Likely 2028-H2 (about Oct 2028 or later). Pessimistic: not before 2029, or never on these two games. [forecast panel 10 Dec 2026]
- What must be true: Rs 333/day = $3.60/day AdMob basis ($3.13 GA4 basis), versus about $0.27/day today, a gap of about 10-13x; Tier-1 daily players from 2.8 to about 40, or blended daily players from about 30 to 270-380; D7 from 4% to 8-12% and D1 from 17% to 25-30%, proven on organic cohorts with n >= 40; Tier-1 installs from 1.2/day to 4-5+/day; Tier-1 revenue per player-day holds at $0.09 or more beyond a few whales (72% of revenue is US); mediation lifts the 52% match rate and interstitials return for Tier-1 without hurting D1; paid passes (CPI <= Rs 35 incl. GST, D1 >= 22%, n >= 40); Arrow 1.1.0 ships by about Feb 2027 and reaches 10+ installs/day; build and console capacity holds. [forecast panel 10 Dec 2026]
- Three lenses (monthly totals Dec 2026 to Dec 2027, Rs): base-rate 1000, 900, 1100, 1300, 1550, 1800, 2050, 2300, 2550, 2800, 3300, 3600, 3900 (earliest 2027-09; P Mar 1%, Jun 3%, Dec 12%); organic 1100, 1200, 1500, 1900, 2350, 2800, 3250, 3700, 4150, 4500, 4850, 5200, 5500 (earliest 2027-12; P 2%, 4%, 15%); paid 1100, 1200, 1550, 2100, 2600, 3100, 3600, 4200, 4800, 5400, 6000, 6600, 7200 (earliest 2027-06; P 1%, 6%, 22%). [forecast panel 10 Dec 2026]
- Sceptic corrections: base-rate lens "holds" (earliest 2027-09, likely 2028+, P Jun 3%, Dec 11%; central about Rs 3-4k, shaded to about 3,000; its "3.4x" and "60x" claims and its paid-revenue figure of Rs 3,000 were wrong, the correct paid-revenue arithmetic being about Rs 8,700, and the correct argument is the observed 4% return). Organic lens "too optimistic" (sceptic-corrected path Dec 950; Jan 900-1,000; Feb 1,200; Mar 1,500; Apr 1,800; May 2,100; Jun 2,400; Jul 2,700; Aug 3,000; Sep 3,300; Oct 3,600; Nov 3,900; Dec 2027 4,300 = Block Bloom about 3,500 + Arrow about 800; earliest 2027-12, likely 2028-10, P Jun 2%, Dec 9%; run-rate base should be Rs 750-900 not 1,050; Arrow arithmetic fixed to 5 installs/day x 2.5 days = 12.5 daily players, not 27). Paid lens "too optimistic" (sceptic-corrected path Dec 900; Jan 850+0; Feb 900+30; Mar 1,050+100; Apr 1,200+200; May 1,350+350; Jun 1,500+500; Jul 1,650+650; Aug 1,800+800; Sep 1,900+950; Oct 2,000+1,100; Nov 2,150+1,250; Dec 2027 2,300+1,400 = about 3,700; earliest 2027-09, likely 2028-06 or later, P Jun 2%, Dec 10%; re-test pass chance about 10%). [forecast panel 10 Dec 2026]
- Lens disagreements: Dec 2027 organic Rs 5.5k (corrected to 4.3k), paid Rs 7.2k (corrected to 3.7k), base-rate Rs 3.9k (shaded to 3k), synthesis about 4.2k; earliest month organic 2027-12, paid 2027-06, base-rate 2027-09, sceptics 2027-09 to 2027-12, synthesis 2027-09 as a tail; Dec 2027 probabilities 15% / 22% / 12% cut by sceptics to 9-11%, synthesis 10%; AdMob uplift set closer to 0-10% than 15%; a January eCPM dip added. [forecast panel 10 Dec 2026]
- Arrow Bloom's role: it does not move the 10k date; it is a portfolio diversifier and a second install funnel. Contribution about Rs 50-150 in Feb-Mar, Rs 600 by Jun, Rs 1,000-1,500 by Dec 2027 (10-25 daily players x about $0.012 per player-day). Cross-promotion is not additive (same few players; the 35 testers overlap). [forecast panel 10 Dec 2026]
- Top actions: publish 1.20.5 by 11 Dec; apply for Arrow production access 12-14 Dec and prepare declarations; ship Arrow 1.1.0 (target mid-Jan, hard stop end Feb); run the E4 store experiment and in-app review prompt from 14 Dec; retention sprint Dec-Jan; mediation and toolchain update Jan-Feb, then A/B Tier-1-only interstitials; keep paid off, with one properly powered re-test of about Rs 3.3k only if the gate is met (decide about end Feb); pull exact AdMob figures in Dec; decide on a third and fourth game after Arrow's first 60 days. [forecast panel 10 Dec 2026]
- Caveats: thin data (about 36 days, one whale); if AdMob uplift is 0, figures fall about 13%; AdMob payout threshold $100 (about Rs 9,250), so cash lags earned; Q1 dip and Q4 uplift are general industry knowledge; rewarded eCPM about $30 comes from 59 impressions; a viral hit is under 5% a year; single-account AdMob risk; Arrow review timing is an estimate; probabilities are subjective. [forecast panel 10 Dec 2026]

### Inferences
- After sceptic correction all three lenses land at about Rs 3-4.3k for Dec 2027, so that is the defensible range and Rs 4.2k the central.

### Gaps
- Probabilities are judgements, not computed; Q1/Q4 seasonality is not from this game's data.

## 7. Strategy panel, 10 Dec 2026

### Takeaway
Direct answer: No. Rs 5k in Dec and Rs 5k in Jan (Rs 10k in two months) is not reachable without losing money. Dec needs Rs 219/day (about 9x today's Rs 20-25/day); Jan needs Rs 161/day (about 6.5x), in a month when ad prices fall. Realistic about Rs 850 in Dec and about Rs 750 in Jan (about Rs 1.6k over two months); stretch Rs 1.3k in Dec and Rs 1.5k in Jan.

### Cited Findings
- Rs 5k a month needs about 28 Tier-1 daily players (11x today's 2.6) with D7 above 6%, restated as a Q2-Q3 2027 milestone. Use Dec-Jan to build the base: 1.20.5 at 100%, one bundled 1.21.0, Tier-1 IAP pricing, and a monetised Arrow 1.1.0 as the first production build. [strategy panel 10 Dec 2026]
- Cost of forcing: Tier-1 install lifetime value about Rs 6 (range 4-8), about 60% in the month (about Rs 3.6). The December gap of about Rs 4,200-4,700 needs about 1,300-1,500 installs in 21 days (60-70 a day, 2.5x today's player base, 7x the 4-8 Dec test volume). Spend about Rs 31k at Rs 20 CPI (Rs 23.6 with GST), about Rs 50k at Rs 32, Rs 122-145k at the measured Rs 93 (Rs 110 with GST). January: about 1,490 installs, Rs 56k to Rs 1.6 lakh. Both months: spend about Rs 90k to Rs 3 lakh (central about Rs 1.4 lakh), lifetime revenue returned about Rs 17k, net loss about Rs 70k to Rs 2.9 lakh (central about Rs 1.2 lakh). The Rs 3,271 wallet buys about 30-35 installs (about Rs 130 in-month). India/Rest installs at Rs 2.3 lose money for certain and risk AdMob invalid-traffic flags. Not recommended. [strategy panel 10 Dec 2026]
- Lens results: arrow/live-ops realistic/stretch Dec 150/450 and Jan 550/1600 incremental to a Rs 950 / Rs 900 baseline (forcing cost about Rs 1.0 lakh per month, net loss about Rs 96k; combined path about 1,100 and 1,450); traffic 900/1600 and 850/1500 (forcing both months Rs 25k to Rs 1.55 lakh net loss); monetisation 1000/1500 and 1300/2000. All three sceptics said "too optimistic". Sceptic-corrected: arrow/live-ops about Rs 60 Dec and Rs 300 Jan incremental (totals about Rs 900-950 Dec, Rs 1,000-1,100 Jan; stretch about Rs 200 and Rs 900); monetisation Rs 850 Dec and Rs 850 Jan; traffic Rs 850 Dec and Rs 650 Jan. Sceptic-corrected cost to force: arrow lens about Rs 1.2 lakh per month incl. GST (Rs 1.0 lakh ex-GST), Rs 2.4 lakh for both months, net loss about Rs 1.1-1.2 lakh a month; monetisation lens Rs 60k to Rs 340k for both months; traffic lens about Rs 90k to Rs 3 lakh. Other sceptic points: Arrow cannot be live before 3-12 Jan; Arrow Jan revenue Rs 100-250 (not 530), Dec Rs 0-10; a 5% cross-promo tap rate is 3-5x typical. [strategy panel 10 Dec 2026]
- Ranked strategies (owner; ship-by; cost; impact Dec / Jan / steady in Rs): (1) click Publish on 1.20.5 and raise rollout 20% to 100% (developer and Gemini; click 11 Dec, 100% about 16 Dec; Rs 0; 15 / 30 / 30-100). (2) Tier-1 IAP per-country pricing, about $2.99 and $4.99 packs, remove_ads about $3.99, India stays Rs 49 (developer and Gemini; prices 12-14 Dec; Rs 0; 40 / 100 / 100-400, high variance). (3) AdMob console eCPM floors and adaptive anchored banner (13 Dec console, banner with 1.21.0; Rs 0; 5 / 20 / 20-50). (4) One bundled 1.21.0 with opt-in rewarded placements (submit 14-15 Dec, live about 20-22 Dec; Rs 0; 45 / 115 / 120-200, about Rs 5/day). (5) Tier-1 retention: Winter Bloom (14-21 Dec) and Holiday Bloom via Remote Config plus opt-in reminders (events 13 and 24 Dec; Rs 0; 15 / 70 / 100-300). (6) Free organic Tier-1 push: honest What's New, seasonal listing refresh, 1-2 community posts (12-14 Dec, posts 14 and 26 Dec; Rs 0; 25 / 45 / 50-150). (7) Arrow Bloom: make the monetised 1.1.0 the first production build (production application 12-13 Dec; go/no-go 18 Dec; submission about 3-8 Jan; live about 3-12 Jan; Rs 0; 0 / 150 / 300-1,000 by Q2 2027). (8) Hold the Rs 3,271 wallet; gated Tier-1 test only on organic evidence (decision 15 Jan; Rs 0 by default, or Rs 1,000-1,500 if chosen; 0 / 0 / negative Rs 800-1,000 per test). [strategy panel 10 Dec 2026]
- Sprint 11 Dec - 31 Jan: W1 11-13 Dec: click Publish, apply for Arrow production, set Tier-1 prices, scope 1.21.0, listing text (check: click done by 12 Dec, 1.1.0 checklist with go/no-go 18 Dec). W2 14-20 Dec: Winter Bloom live 14 Dec, submit 1.21.0 by 15 Dec, rollout to 100% about 16 Dec, community post 14 Dec, Arrow go/no-go 18 Dec (check: Dec to date about Rs 450-500 by 20 Dec). W3 21-27 Dec: 1.21.0 at 100% about 20-22 Dec, Holiday Bloom 24 Dec, post 26 Dec (check: rewarded impressions per Tier-1 player-day from 1.1 toward 1.6; Dec to date about Rs 600-650). W4 28 Dec - 3 Jan: close Dec (Rs 700-1,000), finish Arrow 1.1.0 and declarations, submit about 3 Jan. W5 4-10 Jan: Arrow review and release (live 8-12 Jan), January eCPM check against the 0.70-0.80 factor (Jan to date about Rs 150-200). W6 11-17 Jan: 15 Jan decision day (wallet held by default), Arrow launch watch. W7 18-24 Jan: 1.21.1 only if a measured lever justifies it (Jan to date about Rs 450-550). W8 25-31 Jan: close Jan (Rs 550-950), write the Q1-Q2 plan with gates (Tier-1 daily players 15-20, D7 over 6%), restate the Rs 5k milestone as Q2-Q3 2027. [strategy panel 10 Dec 2026]
- KPIs: daily revenue (Rs 20-25/day Dec, Rs 19-25/day Jan; Rs 5k a month needs Rs 161-219/day); Tier-1 daily players (2.6 now, 15-20 before scaling, 28 needed); Tier-1 new players per day (1.21); Tier-1 D1 (17% now, goal 20-25%) and D7 (4% now, goal above 6%), judged on 21-day revenue per Tier-1 player; revenue per Tier-1 player-day about Rs 6-8 regressed (Rs 9.9 raw), India Rs 0.35, Rest Rs 0.19; rewarded impressions per Tier-1 player-day (1.1, goal about 1.6); IAP views and purchases (0 so far); AdMob match rate (51.7%) and eCPMs against the regressed $30 and $4 assumptions; crash/ANR and policy warnings (target zero); Arrow production status, daily players, first-14-day revenue per player-day. [strategy panel 10 Dec 2026]
- Stop rules: no paid until organic Tier-1 D1 >= 20% and measured Tier-1 lifetime value exceeds break-even CPI incl. 18% GST (about Rs 5-6; review 15 Jan); if a test is funded, hard cap Rs 1,500, Tier-1 only, Google Ads App campaign only, kill after 7 days or Rs 1,500; kill any campaign with CPI above Rs 40 ex-GST after 20 installs, or D1 under 11% on 20+ installs; never buy India/Rest installs at Rs 2.3 and no incentivised or offerwall networks; interstitial re-enable is off the table for these 7 weeks; revert any release that drops Tier-1 D1 below 15% for 7 days or raises crash/ANR; any AdMob invalid-traffic or Play policy warning stops ad-frequency changes; Arrow work must not delay Block Bloom 1.21.0; never ship offline 1.0.5 to production. [strategy panel 10 Dec 2026]
- Long term: restate Rs 5k a month as Q2-Q3 2027, gated on Tier-1 numbers; the prior forecast stands as the central path (about Rs 1,400 Mar 2027, Rs 2,450 Jun, Rs 4,200 Dec; Rs 10k late 2028; P(by Dec 2027) about 10%); Tier-1 organic growth with ratings toward 30-50 by honest prompts, ASO for US/UK/CA/AU, events; retention first; mediation bidding only above about 100 daily players with 16 KB-compliant SDKs and a Data Safety update; Arrow as a second earning base with an honest labelled non-incentivised cross-promo card worth Rs 10-20 a month; paid later only when Tier-1 lifetime value exceeds CPI incl. GST (needs about Rs 25+ lifetime value or a Rs 10 Tier-1 CPI). [strategy panel 10 Dec 2026]
- Dropped ideas and reasons: mediation bidding now (about 26 daily players gives nothing; SDKs risk 16 KB, Data Safety and review problems); app-open ad (under Rs 80 a month, highest accidental-click and retention risk); collapsible banner (overlay sits over the board; about Rs 40 a month); Tier-1 interstitial re-enable with a 7-day 50% holdout (about 4 new Tier-1 players per arm, unreadable); Rs 1,050 micro-test for 28 installs (Rs 41 CPI vs Rs 6-10 lifetime value, buys no information); paid forcing of Rs 5k in either month; India/Rest paid installs at Rs 2.3; asking friends, family or testers for ratings, or sentiment-gating the review prompt (breaches Play's ratings policy); cross-promo as a revenue line at a 5% tap rate (real rate 1-2%, worth Rs 10-20); Play featuring nomination and r/WebGames posts (about 0% odds); launching offline Arrow 1.0.5 to production (wastes the new-app boost); E4 as a decision tool (56 visitors per 28 days cannot reach significance); ad-click encouragement, incentivised clicks or installs, "watch or lose" copy, fake urgency, misleading store text or competitor names. [strategy panel 10 Dec 2026]
- Policy warnings: Arrow's Data Safety, Ads and AD_ID declarations and privacy policy must change in the same release as ads, and the AdMob app must be registered with app-ads.txt; notification permission must be asked in context, max 1 a day, no fake urgency; buying cheap India/Rest installs invites invalid-traffic flags; never click your own ads or test with live IDs (test ads and test-device IDs only); review prompts must not be sentiment-gated; rewarded must be optional with no pressure copy and never reachable by an accidental board tap; placements away from the board and controls; Families Policy: confirm the target-age declaration; starter-pack popups need a close button, no fake urgency and Play-sourced prices; the store listing must match the real game ("offline" only if true; no competitor names or keyword stuffing). [strategy panel 10 Dec 2026]
- Caveats: the Rs 25/day baseline includes the one-off Australian player (ex that about $0.20/day = Rs 19/day); the uplift of about Rs 100 in Dec and Rs 250-300 in Jan rests on unproven inputs, so treat every forecast as plus or minus 2x; lens strategies overlap and were de-duplicated; if 1.21.0 slips past 24 Dec the Dec uplift is near zero; Arrow earns Rs 0-10 in Dec and about Rs 100-250 in Jan at best. [strategy panel 10 Dec 2026]

### Inferences
- The strategy panel's Dec/Jan realistic totals (Rs 850 / 750) are consistent with the forecast table (Rs 950 / 900) once the sceptics' lower baselines are applied.
- The two panels differ on tactics: the forecast panel schedules mediation and a Tier-1 interstitial A/B for Jan-Feb; the strategy panel drops both for Dec-Jan (negligible at about 26 daily players, unreadable test) and revisits mediation above about 100 daily players. The forecast panel allows one powered paid re-test around end Feb if gates are met; the strategy panel sets a hard no-paid rule until D1 >= 20% and value exceeds break-even.

### Gaps
- Per-lens strategy arithmetic is summarised, not reproduced; the de-duplicated synthesis is what the panel endorsed.

## 8. Arrow Bloom status: production timing, why 1.0.x earns Rs 0, what 1.1.0 needs

### Takeaway
Arrow Bloom could reach production around 20-27 Dec at the earliest, but every 1.0.x build is offline with no ads, analytics or billing, so it earns Rs 0. Revenue starts only with the monetised 1.1.0: Feb 2027 at best on the forecast panel, March at the downside; the strategy panel's best case is live about 3-12 Jan.

### Cited Findings
- Status 10 Dec: 1.0.2 (build 6) was offline internal/alpha; 1.0.3 (build 7) and 1.0.4 (build 8) added rim-garden flowers and a first-time-user guide; 1.0.5 (build 9) adds a real praise voice. Internal and alpha carry 1.0.5 (build 9); alpha publishes itself after quick review. 12 testers opted in, 11 of 14 continuous days on 9 Dec, so the 14-day gate is met about 12 Dec; then the production application review (up to about 7 days), then the release review. [developer journal 9 Dec 2026; developer journal 10 Dec 2026]
- Why 1.0.x earns Rs 0: it is vibrate-only, with no ads, analytics or billing and 0 third-party SDKs (a decision recorded after an earlier incident), so there is no ad request and no GA4 telemetry until 1.1.0. [developer journal 8 Dec 2026; developer journal 10 Dec 2026; forecast panel 10 Dec 2026]
- 1.1.0 (on a feature branch, still to be built by Gemini) needs 5 cherry-picked commits, versionCode 10+, real AdMob IDs, google-services.json, InstallReferrer, Data Safety / Ads / AD_ID / IAP declarations, a privacy policy, tablet screenshots and a promo video. [developer journal 10 Dec 2026; forecast panel 10 Dec 2026]
- Production timing: closed testing ends about 12 Dec, so production about 20-27 Dec at the earliest for an offline build (forecast panel); strategy panel advises making the monetised 1.1.0 the first production build (go/no-go 18 Dec, submission about 3-8 Jan, live about 3-12 Jan) and never shipping offline 1.0.5 to production. [forecast panel 10 Dec 2026; strategy panel 10 Dec 2026]
- Revenue expectations: forecast table Rs 50 Feb, 150 Mar, 600 Jun, 1,250 Dec 2027 (sceptic-corrected Dec 2027: about Rs 800 on the organic path, Rs 1,400 on the paid path); strategy panel Rs 0-10 Dec, about Rs 100-250 Jan at best, Rs 300-1,000 a month by Q2 2027 at 5-15 daily players and about Rs 0.8 per player-day. [forecast panel 10 Dec 2026; strategy panel 10 Dec 2026]

### Inferences
- Arrow's near-term value is a second install funnel and diversification, not a path to Rs 10k; the binding constraints are the console steps (declarations, publishing) and build capacity, and a Data Safety mismatch could put both games at risk.

### Gaps
- Arrow has no GA4 or ad data; every Arrow revenue figure is a model assumption with no measured installs, retention or eCPM.
