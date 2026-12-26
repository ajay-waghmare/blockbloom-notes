# Revenue plan, December 2026 (Block Bloom + Arrow Bloom)

> **26 Dec 2026: the January part of this plan is replaced by [`../revenue-plan-2027-01/README.md`](../revenue-plan-2027-01/README.md).**
> The heavy top-country players left after 10 Dec, so the January forecast here (Rs 750-900) no longer holds; the new
> target is about Rs 270 with no ad spend, plus four proof targets. The research notes below still stand.

Written by Claude on 10 Dec 2026, on Ajay's ask: *"Rs 10k in the next 2 months, Rs 5k each month (Dec, Jan) — how can we plan this? I need good strategies"* and *"do whole online website research and create a plan, store it in GitHub as the revenue plan"*. It supersedes the timeline in [`../plan-2026-11/12-10k-month-plan.md`](../plan-2026-11/12-10k-month-plan.md): that plan's first gate failed (paid test about Rs 93 per opened install vs Rs 35; day-1 11% vs 22%), so its end-February date no longer holds.

## Start here
- **The plan:** [`reports/Bloom games revenue growth plan.md`](<reports/Bloom games revenue growth plan.md>) — the answer on Rs 5k in Dec/Jan, the week-by-week plan from 11 Dec 2026 to 31 Jan 2027 with owners, ranked levers with rupee impact, the route to Rs 10k a month, stop rules, KPIs and AdMob / Google Play policy guardrails.

## The answer in five lines
- Rs 5k in December and Rs 5k in January is **not reachable without losing money**: forcing it with paid installs costs about Rs 90k - 3 lakh for about Rs 17k of lifetime revenue.
- Realistic: **Rs 850-950 in December, Rs 750-900 in January** (stretch Rs 1,300 / Rs 1,500). Today: about Rs 610-750 a month, all ads, about 77% from Tier-1 (US, GB, CA, AU, NZ, IE).
- Rs 5k a month needs about **28 Tier-1 daily players** (2.6 today) with day-7 above 6%: a Q2-Q3 2027 milestone. Rs 10k a month: central late 2028, about 10% chance by Dec 2027, earliest September 2027.
- The route is **retention first** (day-1 17% to 20-25%), then **Tier-1 installs** (1.2 to 4-5 a day), then paid ads only when a Tier-1 install's value beats its cost.
- **Arrow Bloom** earns from its monetised 1.1.0 (never ship the offline 1.0.x to production); it is the second funnel, not the route to Rs 10k on its own.

## Evidence
- [`research_notes/Bloom games revenue growth plan/`](<research_notes/Bloom games revenue growth plan/>) — seven notes files: ad monetisation benchmarks and AdMob policy, IAP and hybrid monetisation, paid user acquisition (CPI, LTV, Google App Campaigns), Google Play ASO and organic features, growth case studies / social / market, retention and live-ops, and the internal baseline (own GA4 data plus the 10 Dec forecast and strategy panels).
- Data tool: [`../scripts/revenue-pull.js`](../scripts/revenue-pull.js) — re-pulls the revenue numbers from GA4 (humans only): `node revenue-pull.js <service-account.json> [start] [end]`.

## Who does what
- **Gemini:** builds and releases (1.21.0 for Block Bloom, Arrow Bloom 1.1.0), Remote Config events, listing text.
- **Owner (Ajay):** console clicks (Publish changes, Arrow production application, AdMob floors, prices), approvals, any money.
- **Claude:** weekly KPI read (Mondays), the 15 Jan 2027 gate readout, declarations drafts, review.

## Next gates
- **12-14 Dec:** Publish 1.20.5 to 100%; file Arrow's production application.
- **18 Dec:** Arrow 1.1.0 go/no-go (ship it as the first production build if ready, else by about 12 Jan).
- **15 Jan 2027:** decision day — Tier-1 day-1, revenue per Tier-1 player, value vs install cost. Default: keep the Rs 3,271 ad wallet unspent.
