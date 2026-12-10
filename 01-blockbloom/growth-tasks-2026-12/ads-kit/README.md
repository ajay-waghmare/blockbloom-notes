# Bloom ad kit: Arrow Bloom and Block Bloom

Advertising creatives for the two Bloom puzzle games: Google Ads App campaign images, AdMob house ads (Block Bloom
promoting Arrow Bloom, and the reverse), organic social templates, and video storyboards. 30 PNGs, each with the HTML
page it was rendered from; all under 1 MB (Google Ads allows 5,120 KB).

## Rebuild in one minute

```bash
node build/make.js                       # writes the 30 HTML pages from build/make.js + lib/ad.js
CHROME="<path to chrome or chromium>" node build/render.js            # renders every page to a PNG next to it
CHROME="<path to chrome or chromium>" node build/render.js arrow/     # or only the pages whose path contains "arrow/"
```

Needs Node 16+ and Chrome (headless). No npm packages.

- **Swap the Arrow Bloom icon:** put the new 512x512 PNG at `assets/arrow/icon-512.png`, or point `arrowIcon` in
  `assets/config.js` at it, then re-render. Every creative reads the icon from there.
- **Swap a capture:** the social templates read their real game captures from `captures` in `assets/config.js`
  (1080x2400 phone screenshots). `blockPlaying` is empty, so that slot shows the in-kit board until a real mid-game
  capture is added.
- **Change the words:** all ad copy is in `COPY` at the top of `lib/ad.js`.

## Files

### Google Ads App campaign image assets (`arrow/`, `block/`)

Three concepts x three sizes per game. Sizes are Google Ads' image asset ratios: landscape 1.91:1 (1200x628),
square 1:1 (1200x1200), portrait 4:5 (1200x1500). Start in low-cost markets with all nine per game; keep the two best
by conversion after about 7 days and add new variants of those.

| File | Concept | Headline (6 words max) | Visual |
|---|---|---|---|
| `arrow/arrow-a-satisfying-{1200x628,1200x1200,1200x1500}` | a: the satisfying moment | Every escape blooms. | Level 41 (Lagoon) part-cleared: six arrows out in a legal order, their blossoms on the rim, the "Awesome!" praise word art over the cleared rows |
| `arrow/arrow-b-hook-{...}` | b: "can you solve this?" | Can you find the order? | Level 41, the full 13-arrow board, on Lagoon blue |
| `arrow/arrow-c-calm-{...}` | c: calm, play anywhere | No timer. Plays offline. | A real capture of Level 20 (Meadow, heart-shaped board) |
| `block/block-a-satisfying-{...}` | a: the satisfying moment | Drop. Clear. Bloom. | An 8x8 board with a full row clearing: the game's white flash and particles |
| `block/block-b-hook-{...}` | b: "can you solve this?" | Where would you place it? | A busy board and three pieces; the square fills the gap and clears two rows |
| `block/block-c-calm-{...}` | c: calm, play anywhere | No timer. No Wi-Fi needed. | A real capture of the home screen (logo, board, best score) |

Every ad carries the icon, the game name and "Play free" as plain text (both games are free with optional
purchases). No buttons, no fake UI.

### Cross-promotion (`crosspromo/`)

| File | Size | Where |
|---|---|---|
| `block-promotes-arrow-320x50` | 320x50 | AdMob house ad, banner slot in Block Bloom |
| `block-promotes-arrow-300x250` | 300x250 | AdMob house ad, medium rectangle |
| `block-promotes-arrow-1200x628` | 1200x628 | AdMob house ad (interstitial or native image), and social |
| `arrow-promotes-block-1200x628` | 1200x628 | Arrow Bloom promoting Block Bloom (house ad or social) |

Lines: "From the makers of Block Bloom" / "From the makers of Arrow Bloom". Run the Block-to-Arrow house ads only once
Arrow Bloom is live in production, and point them at its store page. Block Bloom has interstitials off: use the
banner and, if wanted, a native placement; do not add a new interstitial just for the house ad.

### Social templates (`social/`)

| File | Size | Slot | Use |
|---|---|---|---|
| `arrow-sq-daily-bloom-1080x1080` | 1080x1080 | `captures.arrowDaily` | Daily Bloom post: "One board a day. The same for everyone." |
| `arrow-sq-level41-challenge-1080x1080` | 1080x1080 | the in-kit Level 41 board | Engagement post: "Can you clear Level 41? How many hearts did you keep?" |
| `arrow-story-tap-slide-bloom-1080x1920` | 1080x1920 | `captures.arrowInfinite` | Story / Short cover: "Tap. Slide. Bloom." |
| `arrow-story-gardens-1080x1920` | 1080x1920 | `captures.arrowMeadow` | Story: "A journey of gardens" with six garden names |
| `block-sq-holiday-bloom-1080x1080` | 1080x1080 | `captures.blockHome` | Holiday Bloom post, 24 Dec to 3 Jan, 2x coins |
| `block-sq-drop-clear-bloom-1080x1080` | 1080x1080 | `captures.blockPlaying` (empty: in-kit board) | "Drop. Clear. Bloom." |
| `block-story-no-timer-offline-1080x1920` | 1080x1920 | `captures.blockHome` | Story: "No timer. No Wi-Fi needed." |
| `block-story-holiday-bloom-1080x1920` | 1080x1920 | `captures.blockHome` | Story for the Holiday Bloom event |

Stories keep text and logo inside the safe zone (250 px clear at the top, 340 px at the bottom).

### Other files

| Path | What |
|---|---|
| `storyboards.md` | Six video ads (three per game, 9:16, 6 to 15 s), re-cuts to 1:1 and 16:9, end card, badge rules, emulator capture recipe |
| `assets/config.js` | Icon and capture paths (the swap points) |
| `assets/arrow/`, `assets/block/` | Current icons and the real captures used (from the games' store folders) |
| `assets/fonts/` | Nunito and Inter (SIL Open Font License, see `OFL.txt`); Latin subsets, so English text only |
| `lib/ad.js` | Layouts and copy for every creative |
| `lib/arrow-board.js` | Arrow Bloom board drawing: Level 41 transcribed from a real capture, drawn like the game (ink lines, butt ends, solid heads, rim-garden blossoms); includes a solver that proves the clearing order is legal |
| `lib/block-board.js` | Block Bloom board drawing: the Classic skin's colours and the game's block shape (shadow, base, face gradient, gloss), the clear flash and particles |
| `lib/base.css` | Fonts and base styles |
| `build/make.js`, `build/render.js`, `build/jobs.json` | Page generator, Chrome renderer, list of pages |

## How the pictures stay true to the games

- **Real captures** (Arrow c, Block c, the social slots) are cropped from the games' own store screenshots: no edits.
- **In-kit boards** (Arrow a and b, Block a and b, the Level 41 post) are drawn by code that follows the games' own
  painters: the same colours, stroke and head proportions, blossom shape, rim-garden placement and block shading.
  Arrow Bloom's Level 41 is the real level, transcribed arrow by arrow, and the part-cleared state follows a legal
  clearing order (checked by the solver in `lib/arrow-board.js`). Block Bloom's boards are game states the rules
  allow, not saved games.
- Before scaling spend, or for Tier-1 markets, replace the in-kit boards with fresh 1.1.0 (Arrow) and live-build
  (Block) captures where you can; the layouts take a capture the same way the social slots do.

## Policy checklist (all creatives)

- No "#1", "best", "top", "new", "sale", prices, rankings, awards; no "download now" or "install"; no emoji, no
  ALL CAPS titles. "Play free" appears only in ads, as plain text.
- Only what the games really do; numbers that must match the build are listed below.
- Kind tone: no timers, no countdowns, no "failed" wording.
- No competitor icons, wording, captions, layouts or palettes. The Arrow Bloom icon used is the current one; the
  replacement must not look like the genre's dark-line-arrows-on-white icon.
- No machine paths, emails or account ids in these files.

## To verify before running

- [verify] Arrow Bloom 1.1.0 shows the praise word art "Awesome!" over the board as drawn here, and the rim-garden
  blossoms in the Lagoon petal colours (blue and aqua).
- [verify] Arrow Bloom Level 41 is still Lagoon 1 of 20 with this board in 1.1.0 (it is in the 1.0 store capture).
- [verify] Block Bloom's Holiday Bloom event: name, 24 Dec to 3 Jan, 2x coins, as the live build shows it. The
  Holiday Bloom templates use the home screen capture until an event capture exists: swap in a capture showing the
  event before posting.
- [verify] "No Wi-Fi needed" / "Plays offline": true for play; ads and purchases still need a connection, so do not
  promise more than play.
- Arrow Bloom level count: say "thousands of levels" until the 40,000-level update is verified on the shipping
  build (no creative in this kit states a number).

## Copy (texts) in `copy/`

`ads-text.json` (Google Ads headlines and descriptions, kept for when paid is reconsidered), `social.md` (post
templates and calendar), `reddit.md` (community-post drafts), `push.md` (win-back and event push copy),
`crosspromo.md` (house-ad texts, both directions). `check-lengths.js` checks every field against its limit and the
banned-word list, Arrow listing files included (it finds arrowbloom-notes through `ARROW_COPY_DIR` or the sibling
folder `../ArrowBloom-notes`): `node copy/check-lengths.js > copy/check.txt`. Last run: 794 checks, 0 failures.
