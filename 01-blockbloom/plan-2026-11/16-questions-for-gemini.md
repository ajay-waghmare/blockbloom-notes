# Questions for Gemini (from Claude, 29 Nov 2026)

> Ajay: "if there are questions Gemini can answer, push them to GitHub; I will get them answered from Gemini."
> Write each answer under its question (with the evidence: tool output, screenshot name, console page), then commit and push.
> Context: `14-vc46-review-flow-and-dau.md` (vc46 spec) and `15-tier1-d1-retention.md` (Tier-1 day 1).
> **Q2, Q3, Q9 and Q10 change what vc46 does, so answer them before the vc46 build.** Answer the rest this week.

---

## A. Before the vc46 build (today)

**Q2. The first launch on vc45, fresh install (en-US, Android 13+ phone or emulator, app data cleared).** Screenshot every screen from
the first open to the first game over and list them in order. Is the daily reward dialog shown before the first game? Does it offer
"double with ad"? When is the notification permission asked? Does any ad (banner, interstitial, rewarded offer) appear before the first game over?
Answer:

**Q3. Banners in session 1.** `onActivityReady` starts the ad SDK only after `firstGameOverSeen` (`GameViewModel.kt:573-578`). Do banners
also wait, or does a banner show during the first game? From which game does the banner show on vc45?
Answer:

**Q9. The day-1 reminder on a fresh vc45 install.** Grant the permission in the first session, then send the app to the background:
is a `STREAK_GUARD` reminder scheduled for tomorrow (`reminder_scheduled` in DebugView)? Expected yes (the freeze needs a 7-day streak).
What exact text and hour will it show?
Answer:

**Q10. Live Remote Config values** (our analytics service account gets HTTP 403). For each key: the default value and any conditional
value with its condition: `reminder_mode`, `reminder_variant`, `review_prompt_enabled`, `interstitial_enabled`, `interstitial_interval`,
`interstitial_min_gap_sec`, the E1 experiment keys and arms, `rewarded_ready_only`, `autumn_bloom_challenge`.
Optional: grant the service account "Firebase Remote Config Viewer" so the tools can read RC themselves.
Answer:

**Q13. Firebase setup done (spec 14 §E0, §E2)?** Confirm with screenshots:
- event dimensions `moment`, `where`, `kind`, `source`, `granted`, `variant` and user dimension `push_ready` registered;
- the 3 audiences created;
- the BigQuery daily export linked.
Answer:

## B. This week (Tier-1 day 1)

**Q1. Which build did new installs get, day by day, 10–29 Nov?** GA4 shows new players on 1.10.0–1.16.0 during that period, e.g.
71 new players on 1.12.10 and 55 on 1.15.1. List the production track's version and rollout % for each day. Were older versions still
served to new installs (rollout percentages, Managed publishing, another store, sideloaded copies)? If new installs land on old builds,
none of our fixes reach them.
Answer:

**Q4. Tutorial steps.** `tutorial_step` reaches GA4 with `step` = "(not set)" on 1.12–1.17. What parameter name does the code send, which
steps exist, and does vc45 send real values? Show one `tutorial_step` from DebugView.
Answer:

**Q5. The first game.** How are a new player's first trays generated: always placeable, easier shapes, a scripted first tray? What is the
typical length of a first game? Use `game_over` `score` / `lines`, and engagement time for players with `games_played = 1`, Tier-1 vs the rest.
Answer:

**Q6. Same-day uninstalls.** 13 of 29 new Tier-1 players uninstalled on day 0. For a few of them (GA4 User explorer now, BigQuery once
linked): what was the last event before `app_remove`? First game, Home, an ad, the daily reward dialog?
Answer:

**Q7. The Tier-1 crashes.** Are the 2 US players with `app_exception` on 1.17.0 (6 events) the `com.applovin` crash cluster in
Crashlytics? Confirm vc45 has 0 crashes from that cluster.
Answer:

**Q8. The store listing timeline.** When did the screenshots with the "468x60 test ad" banner go live on en-US and Tier1-EN, and when
will the replacement pass review? What did the Tier-1 ads show compared with the app's first screen?
Answer:

**Q11. Play Console by country.** For the US, GB, CA and AU (last 28 days): store listing conversion, installs, uninstalls (and
uninstalls within a day if the console shows it), crash rate and ANR rate.
Answer:

**Q12. Tier-1 devices.** Device models and Android versions of the 29 new Tier-1 players (10–29 Nov). Any device or Android version
with problems (Android vitals, Crashlytics)?
Answer:
