# Self-check for growth tasks: how Gemini proves each GT task works

Ajay, 10 Dec 2026: "Update all this plans as gemini tasks. Also tell gemini verify by yourself also will it work or
not." So every growth task (GT-01 to GT-25, see [README](README.md)) is verified by Gemini itself, three times:

1. **Before you start: will it work?** Section P. If the answer is no, stop and say why. Never do half the work.
2. **After you do it: did I do it right?** Sections A (every task) and B (the task's type).
3. **Some days later: did it work?** Section D. The task's own number, read on its check days, with the stop rule.

Claude does not review these tasks unless Ajay asks (rule of 6 Dec). The app-code checks stay in each app's own file:
Arrow Bloom `specs-1.1.0/SELF-CHECK.md` (arrowbloom-notes), Block Bloom's release gate (`03-release-runbook.md`).

## The loop for each task

1. Open `reviews/GT-xx-self-check.md` in this folder from the template at the end. Fill section P first and write the
   verdict at the top: **GO**, **NO-GO** (what blocks it and the fix you propose) or **NEEDS-AJAY** (the decision, the
   options and the default).
2. Only on GO: do the task's steps in order.
3. Run every check in A and the B block for the task type. Every row needs evidence: a command and its output, an API
   read-back, a public-page check, a screenshot, or a file in `evidence/GT-xx/`.
4. If a check fails, fix the work (never the check) and run all the checks again.
5. Journal entry (Law 6), trackers (Law 7), then tell Ajay: **"GT-xx done, self-check passed"** with the evidence
   folder, or **"GT-xx blocked"** with the reason. Ajay does the clicks only he can do (money, publishing, posting).
6. On each check day in the task (for example D+1, D+3, D+7), fill section D and apply the stop rule if the number
   misses.

Honesty rules (from the Arrow S0 lessons, they apply here too):
- "Passed" means you ran it today. Anything you could not run goes under **Not verified**, with the reason.
- Read what is live before you change it, and say what it was (lesson B5).
- A tool must reject unknown flags before it reads a key or touches the network; dry run first, then one live run after
  Ajay's go (lesson B6).
- Claim only what the build that ships really does; cite `file:line` for every number (lessons B1, B2, B7).
- **Money:** never create, start, raise or extend spend without Ajay's written go **with an amount**. A paused
  campaign stays paused until then.
- **Decisions:** if the work would change an approved decision, stop and ask. Do not decide on your own.

## P. Will it work? (before you start; every task)

| # | Question | How to answer | Passes when |
|---|---|---|---|
| P1 | Is every precondition true **today**? | Read it live: Play API / Console, AdMob, Google Ads, Firebase, GA4, the app branch. Not from notes or memory | Each precondition is listed with today's evidence |
| P2 | Does policy allow it? | Find the rule (Play metadata, Play families/ads, AdMob, Google Ads, the community's own rules) and link it | Link + one line on why it is allowed |
| P3 | Is there a tool or an API? | Name the script and its dry-run flag, or write the manual click path for Ajay (custom store listings have no API: BB-BUG-13) | A dry run passed, or Ajay's click list is written |
| P4 | How big is the effect? | A number with its source, for example "+3 DAU: push opens 1.5% to 3% on about 70 recipients a day". Compare it with the cost | Effect and cost written; if the effect is smaller than day-to-day noise, say so and propose a better use of the time |
| P5 | How will we know? | The event or metric, the bot/test-device filter (humans only), today's baseline and the sample size n | Baseline read today; n beside every rate |
| P6 | What can break, and how do we undo it? | Live listing, ratings, the AdMob account (one publisher account covers both games), money, players' progress | Risk and rollback written |
| P7 | Is everything it depends on done? | Check the dependencies in the task card | Each dependency's status with evidence |

**Verdict:** GO only when P1-P7 all pass. A task that needs money or a public post is NEEDS-AJAY until he says yes.

## A. Did I do it right? (every task)

| # | Check | Passes when |
|---|---|---|
| A1 | Scope | Only what the card asks. No new setting, limit, cap, spend or feature it does not ask for |
| A2 | Before-state saved | What was live before the change is in `evidence/GT-xx/before.*` |
| A3 | Dry run, then live | The dry-run output is saved; the live run happened only after Ajay's go where the card says so |
| A4 | Read-back | The API or the public page shows the new state. For Play listings also open the public page for US, GB, AU and IN (`&gl=us` etc.): a custom store listing can hide the default (BB-BUG-13) |
| A5 | True claims | Every number and claim matches the shipping build (`file:line`) |
| A6 | Public-repo scan | The scan below prints nothing. No keys, passwords, service-account names, AdMob publisher/app/unit ids, Google Ads customer ids, emails, phone numbers, players' names or machine paths in these notes, evidence or commits |
| A7 | Re-runs give the same result | Generated images and files are byte-identical when the committed script runs again |
| A8 | Evidence complete | Every "Done when" box is ticked with its proof |

```bash
git diff <base>..HEAD | grep -n -i -E 'ca-app-pub-|AIza[0-9A-Za-z_-]{20}|PRIVATE KEY|gserviceaccount|@gmail\.com|[0-9]{3}-[0-9]{3}-[0-9]{4}|[A-Z]:[\\/]Users|/Users/'
```

## B. Checks by task type

**B-listing (Play store text)**
- Title 30 characters or fewer, short description 80, full description 4,000, What's new 500 (count Unicode code points).
- No "best", "#1", "top", "free", "new", "sale", prices, rankings or calls to action in the title or short description;
  no emoji in the title; no competitor names; no keyword stuffing.
- The keywords the card names are present (list them with their positions).
- Every locale the card names is updated; read back per locale; public page checked per country (A4).

**B-graphics (icon, feature graphic, screenshots, video)**
- Icon: 512 x 512 PNG, 32-bit, 1 MB or less, full-bleed square (Play adds the mask and shadow), no text or badges.
  Launcher icon: adaptive foreground inside the 66 dp safe circle, monochrome layer present, readable at 48 px.
- Feature graphic: 1024 x 500 PNG or JPEG, no transparency, centre left calm for the video play button.
- Screenshots: 2-8 per device type, PNG or JPEG, 8 MB or less, each side 320-3,840 px, long side at most twice the
  short side. At least 4 phone screenshots of 1,080 px or more (needed for most promotion surfaces). 7-inch and
  10-inch sets present when the app supports tablets.
- Captured from the build that ships, in System UI demo mode (one clock time for the whole set), nothing under a bar
  or cutout, and each caption true for the screen under it (lessons B2, B3, B4).
- Video: public YouTube link, ads off, the core loop in the first 3 seconds, no fake UI.

**B-app (code in an app repo)**
- Arrow Bloom: `specs-1.1.0/SELF-CHECK.md` A1-A14 (arrowbloom-notes). Block Bloom: the release gate in
  `03-release-runbook.md` (tests, lint, signed bundle, 16 KB check, staged rollout, read-back).

**B-ads (Google Ads or AdMob money)**
- Ajay's written go with the amount is quoted in the self-check (date and words).
- A settings snapshot is saved: countries, bidding, target, conversion action, daily budget, start and end dates.
- Every creative shows "Approved" (no disapprovals or limited serving); the policy page is linked.
- The daily read (GT-01) has: spend, ad-reported installs, **opened real players** (GA4, humans filter), cost per
  opened player, the paid cohort's day-1 and day-3 return.
- The stop rules in the card are armed (you check them every day, not only at the end).

**B-push (notifications)**
- At most one push per player per day across all campaigns; sent in the player's local evening.
- Android 13+: sent only to players who granted permission; the segment size is recorded.
- Kind copy: no guilt words, no fake urgency, no timer pressure.
- Measured: sends, received, opens, open rate with n; A/B arms of similar size.

**B-community (Reddit, forums, social)**
- The community's rules were read today (link + saved copy in evidence); day, flair and format follow them.
- Posted by Ajay's own real account (Gemini drafts, Ajay posts); no second accounts, no vote or review asks.
- The link carries a referrer so installs can be counted.
- Comments answered within 24 hours.

**B-crosspromo (one game promoting the other)**
- Labelled as our other game, never an incentive ("get coins for installing" is not allowed).
- Never placed over or next to game controls; at most once per session.

## D. Did it work? (on the card's check days)

| Field | What to write |
|---|---|
| Metric | The card's number (for example "opened players per day from the campaign") |
| Baseline | Value and n before the task |
| Result | Value and n on each check day |
| Pass mark | From the card |
| Verdict | Worked / did not work / too early (n too small) |
| Action | Keep, scale within the approved cap, or stop (the card's stop rule) |

The shared scoreboard is GT-01 (daily real players across both games). Every task that should move it says how much,
so the scoreboard shows which levers worked.

## Template: `reviews/GT-xx-self-check.md`

```markdown
# GT-xx self-check (Gemini, <date>)

**Verdict before start:** GO | NO-GO (<why, proposed fix>) | NEEDS-AJAY (<decision, options, default>)
**Result:** passed | failed (<what is left>)
Evidence: `evidence/GT-xx/`

## P. Will it work?
| # | Answer | Evidence |
|---|---|---|
| P1 | ... | ... |

## A and B. Did I do it right?
| # | Check | Result | Evidence |
|---|---|---|---|
| A1 | Scope | passed: ... | ... |

## D. Did it work?
| Day | Metric | Value (n) | Pass mark | Verdict | Action |
|---|---|---|---|---|---|

**Not verified:** <what, and why>
**Questions for Ajay:** <none, or the question>
```
