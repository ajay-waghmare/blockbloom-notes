# Growth tasks: Block Bloom and both games (GT cards)

Written by Claude on 10 Dec 2026 from Ajay's three asks that day: the 100-daily-player goal, marketing and advertising
for both games, and "update all this plans as gemini tasks ... verify by yourself also will it work or not".
Arrow Bloom's own cards (GT-03, GT-06, GT-15 to GT-19, GT-21) are in arrowbloom-notes
`marketing-2026-12/GT-tasks-arrow-bloom.md`. The order, owners and dates of all 25 cards are in the [README](README.md).
Ajay's direction on growth (10 Dec): **"I want organic installs mostly here."** No paid acquisition in December (GT-14).

Every card runs the self-check in [SELF-CHECK-GROWTH.md](SELF-CHECK-GROWTH.md): **P** (will it work?) before you
start, **A + B** (did I do it right?) after, **D** (did it work?) on the check days. The P lines in each card are
the extra questions for that card; P1-P7 always apply.

Owner words: **Gemini** builds, configures, measures and drafts. **Ajay** approves money, presses publish, posts in
public under his name. **Claude** designs and specs; reviews only when Ajay asks.

---

## GT-01. Daily scoreboard: real players across both games

**Owner** Gemini, every day from Fri 11 Dec to Thu 31 Dec (then Mondays) · **Type** measurement · **Feeds** every card

Why: the goal is one number (100 real daily players on 31 Dec), and only a daily read can say which lever is working.

Steps
1. Every morning (IST) pull yesterday for both games with the humans filter (`../scripts/revenue-pull.js` for Block
   Bloom; Arrow from GT-18 onwards with the same filter): real daily players, new real players by source (organic,
   each paid campaign, `utm_source` from GT-07/GT-08/GT-09/GT-20), Tier-1 share, revenue.
2. Add one row to the table in the day's journal:
   `date | BB players | AB players | total | new by source | paid spend | cost per opened player | on track?`
3. Re-run `node ../scripts/dau-100-model.js --start=<today> --base=<today's total>` with any changed dates; paste the
   "end" line. On track = the model's 31 Dec value is 100 or more.
4. On Sun 20 Dec apply "If we are behind on 20 December" in [dau-100-plan.md](dau-100-plan.md).

P (will it work?) The filter drops test devices and Google's pre-launch robots (Law 1 audit, 27 Nov): check yesterday's
list of excluded devices before trusting the count.
Done when: a row exists for every day, each with its n; missing days are listed under "Not verified".

---

## GT-02. Block Bloom 1.20.5: 20% to 100%

**Owner** Gemini checks, Ajay gives the go, Gemini rolls out · **When** Fri 11 - Sun 13 Dec · **Type** B-app (release)

Why: 1.20.5 (starter pack, onboarding fix) is live at 20%; every player on the old build misses the fixes.

P: `vc46-verify` shows no FAIL on 1.20.5 vs 1.20.4 (crashes, ANRs, ad reach, Remote Config). Play read-back shows
vc51 at 20% `inProgress` and vc50 beside it. Any FAIL = NO-GO.
Steps: Ajay's go, then the 100% step with the rollout tool (never a PUT that drops the live release; read-back must
show vc51 at 100%).
D: day 3 and day 7: crash and ANR rates not above 1.20.4; rewarded impressions per player-day not lower.

---

## GT-04. Tier-1 prices for the shop (Block Bloom)

**Owner** Gemini proposes and sets after Ajay's go · **When** Sat 12 - Mon 14 Dec · **Type** B-listing (prices)

Why: the revenue plan's second lever (Rs 40 / Rs 100 in Dec / Jan, high variance). Tier-1 prices today are converted
from rupee prices and read oddly in dollars.
Target: coin packs about $2.99 and $4.99, remove-ads about $3.99 in US/GB/CA/AU/NZ/IE (local currency equivalents);
India stays Rs 49 for the entry item.
P: read the live prices per country first (save them); check Play's price templates or per-country overrides and that
the starter pack and remove-ads text in the app say exactly what each purchase gives.
D: day 14 and day 30: purchase views and purchases per Tier-1 player (expect 0-1; this is high variance, do not
over-read it).

---

## GT-05. Block Bloom listing: What's New, seasonal text, the Tier1-EN listing

**Owner** Gemini writes, Ajay publishes the custom listing (no API) · **When** Fri 11 - Sun 13 Dec · **Type** B-listing

Why: US, GB and AU visitors still see the old title because the custom store listing `Tier1-EN` overrides the default
(BB-BUG-13). The 14 default locales are already updated.
Steps: finish the Tier1-EN edits (title "Block Bloom: 8x8 Block Puzzle", the reviewed short and full text; Ajay
clicks Publish once they pass review). Write the 1.21.0 What's New when GT-12 is ready. Add the Winter/Holiday line
to the full description only while the event runs, and remove it on 4 Jan.
P: B5 (read live first); custom listings cannot be changed by API, so write Ajay's click path.
D: public pages `&gl=us`, `&gl=gb`, `&gl=au` show the new title; Tier-1 store visitors and conversion 7 and 14 days
after (Play Console, store listing acquisition).

---

## GT-07. Friends and family: a personal invitation (both games)

**Owner** Gemini prepares, Ajay sends · **When** Sun 13 Dec (Block Bloom), Arrow launch day (Arrow) · **Type** B-community

Why: the cheapest real players there are (model: 15 + 10 opened players, day-1 about 30%).
Steps
1. Gemini makes two links with a referrer so installs are counted, for example
   `https://play.google.com/store/apps/details?id=com.aweagle.blockbloom&referrer=utm_source%3Dfriends%26utm_medium%3Dwhatsapp`
   (and the Arrow one on launch day).
2. Gemini drafts a short personal message (use `ads-kit/crosspromo.md` and `ads-kit/social.md` for wording). It
   asks people to play. It **never** asks for ratings or reviews (Play policy and the revenue plan's guardrail).
3. Ajay sends it to his own contacts and groups.
P: confirm the referrer reaches GA4 (`first_open` campaign fields) with one test install from Ajay's own phone first.
D: day 1 and day 7: opened players with `utm_source=friends`, and how many came back on day 1.

---

## GT-08. Community posts (both games)

**Owner** Gemini drafts, Ajay posts from his own account · **When** Mon 14 Dec (Block Bloom, Winter Bloom), Arrow launch
day, Sat 26 Dec (Holiday Bloom) · **Type** B-community

Why: the only free route to Tier-1 players in volume; the revenue plan has two honest posts (14 and 26 Dec).
Steps: use the drafts in `ads-kit/reddit.md`. For each community, read its rules today (P2); use its self-promotion
day, thread or flair; one post per community, as a solo developer, with a short clip or one image from the kit;
link with `utm_source=reddit&utm_campaign=<community>`; answer comments within 24 hours.
Never: second accounts, vote requests, review requests, posting in communities that ban self-promotion.
D: day 1 and day 3: installs with that referrer, Tier-1 share, comments; drop communities that bring 0.

---

## GT-09. Short videos (both games)

**Owner** Gemini captures and edits, Ajay posts · **When** from Sun 13 Dec, 3-4 a week to 31 Dec · **Type** B-graphics (video)

Why: cheap experiments with tracked links; the evidence for fast installs is thin (revenue plan), so this is a
test, not a forecast (0-5 daily players expected by 31 Dec).
Steps: follow the shared calendar and hooks in `ads-kit/social.md` and the storyboards in `ads-kit/storyboards.md`;
capture real gameplay (`adb shell screenrecord`, demo mode); 9:16, 6-20 seconds, the satisfying moment in the first
1.5 s; captions true to the game; music you have the rights to; post to YouTube Shorts (Ajay's channel) and
Instagram Reels; the channel link carries `utm_source=shorts`.
P3: say which tool cuts the video on your machine; if none, list the raw clips for Ajay.
D: day 3 and day 7 per post: views, profile/link taps, installs with the referrer.

---

## GT-10. Win-back push v2 (Block Bloom)

**Owner** Gemini · **When** from Sun 13 Dec · **Type** B-push

Why: today about 70 players a day receive a push and 1-2 open it (1.5%). The model counts +3 daily players if opens
double.
Steps: two segments (inactive 2-7 days; inactive 8-30 days); the variants in `ads-kit/push.md`; the player's local
evening; an A/B split of similar sizes; at most one push per player per day across all campaigns; the Winter/Holiday
event as the reason to come back.
P: read the current schedules (W8 morning/evening test) and stop any that would double-send; check how many players
in each segment can receive pushes (Android 13 permission).
D: day 3 and day 7: open rate per variant with n. Pass mark 3% or more. Stop the variants below 1.5%.

---

## GT-11. Winter Bloom and Holiday Bloom events + the Play promotional card

**Owner** Gemini (Ajay submits the card) · **When** running now; Holiday Bloom 24 Dec - 3 Jan · **Type** B-listing

Why: a reason for lapsed players to return and for the store page to look alive (model: +4 daily players from 24 Dec).
P: Remote Config v15 still holds both events (read it back); the promotional content draft "Holiday Bloom 2026" was
submitted before the 14-day cut-off, or say it missed it; the 1920x1080 card image meets Play's rules (no CTA, no
price).
Steps: keep W7/W13 going; schedule a GT-10 push and a GT-08 post for 24 and 26 Dec.
D: card impressions and opens (Play Console), event participation (GA4) on 26 Dec and 3 Jan.

---

## GT-12. Block Bloom 1.21.0: one bundled release

**Owner** Gemini builds; Ajay approves the release steps · **When** submit by Tue 15 Dec, 100% about 20-22 Dec ·
**Type** B-app (release)

Why: the revenue plan's biggest December lever (Rs 45 / Rs 115) and the one that keeps more of every new player the
sprint brings. With about 23 players a day, all the fixes ship together.
Scope (from the revenue plan): opt-in rewarded placements (continue, double reward, hint, streak repair; the player
always chooses); a first-session reward and onboarding audit; the adaptive banner; an opt-in reminder offered after
the first win. **Added 10 Dec:** a labelled "Our new game: Arrow Bloom" card in the More/Settings area, shown only when
Remote Config `arrow_bloom_live=true` (GT-20), never over game controls, no reward for installing.
P: the 16 KB check stays green; no new SDK; interstitials stay off for Tier-1; the opt-in rules in the revenue plan's
guardrails table hold.
D: pooled 14-day cohorts after 100%: day-1 (goal 20% or more), rewarded impressions per Tier-1 player-day (goal 1.6).

---

## GT-13. AdMob price floors (Block Bloom)

**Owner** Gemini pre-checks and reads back, Ajay sets · **When** Sun 13 Dec · **Type** B-ads

Why: the revenue plan lists eCPM floors at Rs 5 / Rs 20. At this volume a floor can also cut fill.
P: save the last 14 days of match rate, fill and eCPM per format and tier first (the baseline).
D: day 7 and day 14: revenue per player-day and fill versus the baseline. If revenue per player-day is lower,
remove the floors (that is the rollback).

---

## GT-14. No paid acquisition in December (decided 10 Dec)

**Owner** Gemini keeps both campaigns paused and watches the wallet · **When** 11-31 Dec · **Type** B-ads (guardrail)

Ajay, 10 Dec: "I want organic installs mostly here." Both Google Ads campaigns stay **paused** in December and the
revenue plan's paid guardrails stay as they are. The 15 Jan decision day (GT-22) reviews paid on measured numbers.
Gemini's job here: in every GT-01 row, confirm both campaigns show "Paused" and the spend is Rs 0. Any spend you see is
a stop-the-line event: pause it and tell Ajay the same day.

For reference only, if Ajay changes his mind (he must write "yes, Rs <amount>"): Google's app campaigns need 10-14
days and about 30 conversions a day to learn, so a push must **start by about 16 Dec**. Holding 100 to 31 Dec would
need about 24 opened players a day from 16 Dec (about Rs 5,800; Rs 3,100-11,500 at Rs 8-30 per opened player, model
`--paid-start=2026-12-16`). Small budgets do not help (Rs 500 a day adds about 5-15 players, research). It would run on
low-cost markets in the games' own languages, optimise for a "real player" event imported from GA4 (never installs
alone), and stop on: fewer than 50% opened after 30 installs; more than Rs 30 per opened player for 2 days from day 4;
paid day-1 under 10% on 40 or more opened; any AdMob invalid-traffic, ad-serving-limit or policy message (stop all);
Ajay's amount reached; 31 Dec.

---

## GT-20. Cross-promotion: Block Bloom to Arrow Bloom

**Owner** Gemini (AdMob set-up after Ajay's go) · **When** Arrow launch day · **Type** B-crosspromo

Why: free and simple; small (1-2 players a day: about 23 Block Bloom players a day and a 1-2% tap rate), but it
also tells Block Bloom players the studio is alive.
Steps: an AdMob house-ad campaign on Block Bloom's banner unit using `ads-kit/crosspromo/` (320x50, 300x250) with
`utm_source=blockbloom`, at a small share of impressions; flip `arrow_bloom_live=true` (GT-12 card) the day Arrow is
public.
P: house ads are available on the account and take only the share you set (they replace paid impressions: note the
lost banner revenue, expected a few rupees a week).
D: day 7: house-ad clicks, Arrow installs with `utm_source=blockbloom`, Block Bloom banner revenue versus before.

---

## GT-22. Monday KPI readout and the 15 Jan decision readout

**Owner** Gemini prepares, Ajay decides (Claude reviews only on request) · **When** Mon 14, 21, 28 Dec, 4 and 11 Jan;
readout on Fri 15 Jan · **Type** measurement

Why: the revenue plan's KPIs used to be Claude's Monday job; Ajay moved all plan work to Gemini (10 Dec).
Steps: the KPI list in the revenue plan ("KPIs, read every Monday") plus the GT-01 scoreboard and the stop-rule
status; on 15 Jan the gate readout (Tier-1 day-1 on pooled cohorts, revenue per Tier-1 player-day, lifetime value
versus the install cost incl. GST) with a recommendation. Default stays: hold the Tier-1 wallet.
D: each readout has every KPI with its n, or says why it is missing.

---

## GT-23. Ratings and replies (both games)

**Owner** Gemini · **When** from Fri 11 Dec, daily · **Type** B-listing

Why: ratings move store conversion (4.5 stars converts about 4% worse than 5.0; 4.0 about 17% worse), and every new
player from the sprint is a chance for a rating.
Steps: confirm each game asks through the in-app review API only after a win moment (Block Bloom: after a win;
Arrow 1.1.0: after a 5-star clear), never from a button, never after a fail, never sentiment-gated; reply to every
new review within 24 hours, kindly and specifically, in the reviewer's language.
D: weekly: ratings count and average per game.

---

## GT-24. Creator outreach (both games)

**Owner** Gemini finds and drafts, Ajay sends from his own email or account · **When** start Sun 13 Dec (lag 1-3
weeks), follow up on the Arrow launch day · **Type** B-community

Why: organic first (Ajay, 10 Dec). Small mobile-game creators (about 1,000-50,000 followers) cover new puzzle games for
content; one short video can bring tens of Tier-1 players. The model counts about 35 opened players from 1-3 posts.
Steps
1. Build a list of 30 creators who covered casual or puzzle mobile games in the last 60 days (YouTube, TikTok,
   Instagram; Tier-1 English first, then India): name, channel link, audience size, last relevant video. Read Block
   Bloom's earlier outreach (O-9, O-12) first and do not contact the same person twice.
2. A short personal note per creator (template in `ads-kit/crosspromo.md` / `ads-kit/social.md` style: who we are,
   what is special, a 15-second clip, the Play link with `utm_source=creator&utm_campaign=<handle>`). Never offer
   money, never ask for a rating, never script what they say. If a creator asks for payment, log it for Ajay; do not
   agree.
3. Ajay sends (10 a day, 13-15 Dec); a follow-up only once, on Arrow's launch day, with the Arrow link.
P: the creator really covers this genre (link the video); the Play link opens in their country.
D: replies, videos published, installs per `utm_campaign` at day 7 and 14 after each video.

---

## GT-25. Share loop: every share carries a link (both games)

**Owner** Gemini · **When** in Block Bloom 1.21.0 (GT-12) and Arrow 1.1.0 (GT-18), only if missing · **Type** B-app

Why: Arrow's Daily Bloom already has a spoiler-free result to share, and Block Bloom has a share button. A share that
lands without a link is a lost install.
P (do this first, it may be a no-op): find the share texts in both apps (`file:line`) and check whether they include
the Play link. If they already include it, only add the referrer (`utm_source=share`) and stop.
Steps (only if needed): append the Play link with `&referrer=utm_source%3Dshare%26utm_medium%3D<daily|score>` to the
share text in every locale; no new permission, no new SDK, no incentive for sharing.
D: installs with `utm_source=share` per week.
