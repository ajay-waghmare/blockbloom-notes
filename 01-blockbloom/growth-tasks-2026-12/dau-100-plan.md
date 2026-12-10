# 100 real daily players this month, organic first (both games)

Ajay, 10 Dec 2026: "We need increase our daily active users to 100 at least this month", then, on the paid option:
**"I want organic installs mostly here."** Decision: **no paid acquisition in December** (see GT-14 below for what a
paid push would minimally need if that changes).

**Target:** **100 real daily players** (bot- and test-device-filtered) across Block Bloom and Arrow Bloom this month,
from organic installs, held as long as possible. "Real" uses the humans filter of
[`../scripts/revenue-pull.js`](../scripts/revenue-pull.js) (the same filter as the app repo's `buildRealGeoFilter`);
Arrow Bloom needs the same filter in its own analytics before it launches (GT-18).

## Where we are (10 Dec)

| | Today | Source |
|---|---|---|
| Block Bloom real players a day | 22-24 | GA4, humans filter (journal 10 Dec) |
| New real players a day | 2-7 | same |
| Arrow Bloom | testers only (closed test); production launch planned about 24 Dec with 1.1.0 | arrowbloom-notes journal |
| Push opens | about 1.5% (2-4 opens a day) | FCM, journal 8-10 Dec |
| Paid | both Google Ads campaigns paused; Rs 3,271 left in the wallet; stays paused in December | journal 9-10 Dec |

## What organic can do in three weeks (model)

Model: [`../scripts/dau-100-model.js`](../scripts/dau-100-model.js) (`--scenario=organic-max` is the default).
Retention: Block Bloom's measured day-1 17% and day-7 4%; assumptions for the others (community and creator players
day-1 20% / day-7 5%; friends 30% / 10%; Arrow organic 20% / 5%). Re-run daily with real numbers (GT-01).

| Scenario | 31 Dec | Last-7-day average | Peak | Days at 100+ |
|---|---|---|---|---|
| **Organic max, Arrow launches 24 Dec** (12 Arrow organic players a day) | **63** | 75 | **102 on 24 Dec** (launch day) | 1 |
| Organic max, Arrow's listing converts very well (20 a day) | 76 | 87 | 110 | 1 |
| Organic max, Arrow's listing converts poorly (6 a day) | 53 | 67 | 96 | 0 |
| Organic max, Arrow launches 28 Dec | 64 | 70 | 126 on 28 Dec | 1 |
| Basic organic only (friends, 2 posts, push, event) | 48 | 52 | 69 | 0 |
| Organic max, Arrow not live in December | **37** | 45 | 63 | 0 |

**What this says, honestly:**
1. **The Arrow launch is the whole game.** With Arrow live by about 24 Dec and a strong launch week, organic touches
   100 on the launch day and stays around 70-90 for the days after, then settles at about 50-75 by 31 Dec. Without
   Arrow in December, organic tops out near 40. So the Arrow cards (GT-03, GT-06, GT-15 to GT-19) are priority one.
2. **100 every day to 31 Dec is a stretch, not the base case.** The independent research (`research/`) says the same:
   only a large paid push can hold 100, and Ajay chose organic. The plan therefore aims for the launch-day 100 and the
   highest organic base after it.
3. These are planning numbers on small samples (community posts: 3-25 installs per good post in the research). GT-01
   replaces each assumption with the measured value as it arrives.

## The organic levers, owners, and what each adds

| Card | Lever | Owner | Starts | Adds (opened players) | Effect on 31 Dec players |
|---|---|---|---|---|---|
| GT-03, 06, 15-18 | **Arrow 1.1.0 launch** with the new icon, listing, screenshots and video | Gemini, Ajay approves | launch about 24 Dec | 6-20 a day organic (search, new-app visibility) | 10-30 |
| GT-19 | **Arrow launch-day push**: launch posts (Reddit, Product Hunt if it fits, puzzle and indie communities, Facebook puzzle groups), friends, cross-promo on, creators' follow-ups, a Block Bloom push | Gemini prepares, Ajay posts | launch day + 1 | 55 + 25 friends | about 5 (the launch-day 100) |
| GT-08 | Community posts for Block Bloom (Winter Bloom 14 Dec, Holiday Bloom 26 Dec) | Gemini drafts, Ajay posts | 14 Dec, 26 Dec | 35 + 35 | about 4 |
| GT-24 | **Creator outreach**: 30 small mobile-game creators, personal note, no payment | Gemini finds and drafts, Ajay sends | 13 Dec | about 35 when 1-3 of them post (lag 1-3 weeks) | about 3 |
| GT-07 | Friends and family (play, never rate) | Gemini prepares, Ajay sends | 13 Dec (BB), launch day (AB) | 25 + 25 | about 4 |
| GT-20 | Cross-promotion Block Bloom to Arrow Bloom (house ad + card) | Gemini | launch day | 1-5 a day | 1-5 |
| GT-25 | **Share loop**: every in-game share carries a Play link with a referrer | Gemini (code only if missing) | in 1.21.0 and 1.1.0 | small, grows with players | 0-2 |
| GT-09 | Short videos (Shorts, Reels) | Gemini makes, Ajay posts | 13 Dec, 3-4 a week | 0-20 (slow start) | 0-3 |
| GT-05, 16, 23 | Store conversion: listings that rank and convert, ratings and replies | Gemini | now | multiplies every visit | (in the above) |
| GT-10 | Win-back push v2 (Block Bloom) | Gemini | 13 Dec | returning players | 2-4 |
| GT-11 | Winter / Holiday Bloom events + Play promotional card | Gemini | running; 24 Dec | returning players | 3-6 |
| GT-12 | Block Bloom 1.21.0 (first-session fixes keep more of every new player) | Gemini | submit by 15 Dec | keeps more | multiplies the rest |

## GT-14: no paid in December (and what it would take)

Decided 10 Dec: organic first, both Google Ads campaigns stay paused, the revenue plan's paid guardrails stay as they
are ("no paid acquisition until Tier-1 day-1 is 20%"; "never buy India or rest-of-world installs"). The 15 Jan
decision day reviews paid again on measured numbers.

For reference only, if Ajay ever wants paid players in December: Google's app campaigns need 10-14 days and about 30
conversions a day to learn, so a push must **start by about 16 Dec**; holding 100 to 31 Dec would need about 24
opened players a day from 16 Dec, about 380 players, **about Rs 5,800** (Rs 3,100-11,500 at Rs 8-30 per opened
player). Small budgets do not help: Rs 500 a day adds only about 5-15 players (research). It would need Ajay's written
"yes, Rs <amount>" and the stop rules in the GT-14 card.

## If we are behind on 20 December

Read GT-01 on Sun 20 Dec. If the organic model says 31 Dec lands well below 60:
1. Check the Arrow launch date first (GT-03, GT-18). Every day Arrow slips costs about 3-4 players on 31 Dec.
2. Add community posts and creators (GT-08, GT-24) and put all launch-week posts on the launch day itself (GT-19).
3. Improve the store conversion before anything else: a listing that converts twice as well doubles every channel.

## January

Without launch spikes the count settles towards the organic run rate: Block Bloom's base plus Arrow's daily organic
installs (about 45-60 real players a day in early January if Arrow keeps 12 organic installs a day). The revenue
plan's 15 Jan decision day then decides any spend on the measured numbers.
