# Cross-promotion: Block Bloom and Arrow Bloom house ads

Limits: headline 25 characters or fewer, body 90 or fewer (checked by `check-lengths.js`).

Where they run
- AdMob house-ad campaign (free, mediated, "Google optimized for backfill") in each game's existing ad units, plus a plain "More from the Bloom games" card on the home or settings screen if a build change is possible.
- Block Bloom to Arrow Bloom starts only once Arrow Bloom is live in production (planned 20-24 Dec). Until then, nothing points at a closed-test listing.
- One card, one tap, opens the Play listing. No coins, hints or any reward for tapping or installing (that is an incentivised install and breaks Play policy), no auto-open, no system-alert look.
- Each direction gets its own UTM: `utm_source=blockbloom&utm_medium=house&utm_campaign=xp_<id>` and the mirror for Arrow Bloom, so each variant can be judged on installs in Play Console and first_open in GA4.
- Rotate two variants at a time; with about 23 daily players expect 0-2 taps a day, so keep a variant at least a week before judging.

## Block Bloom to Arrow Bloom (English)

| ID | Angle | Headline | Body |
|---|---|---|---|
| XP-BA-01 | Flower hook | Arrows that bloom | From the maker of Block Bloom: tap arrows out and a flower opens where each one leaves. |
| XP-BA-02 | Calm | Another calm puzzle | Arrow Bloom: find the right order, clear the board. No timer, plays offline. |
| XP-BA-03 | Daily | A daily arrow puzzle | One Daily Bloom a day, the same board for everyone. A gentle streak to keep. |
| XP-BA-04 | Gardens | A journey of gardens | Meadow, Lagoon, Sakura Sanctuary, Moonlight Cove: thousands of arrow puzzle levels. |
| XP-BA-05 | Same maker | More from Bloom games | Liked placing blocks? Try sliding arrows. Same calm style, same solo developer. |
| XP-BA-06 | Shapes | Boards shaped like hearts | Every few levels an Arrow Bloom board takes a shape: hearts, flowers, diamonds. |

## Arrow Bloom to Block Bloom (English)

| ID | Angle | Headline | Body |
|---|---|---|---|
| XP-AB-01 | Calm | A calm 8x8 block puzzle | Block Bloom: drag blocks, fill a row or column and watch it bloom away. No timer. |
| XP-AB-02 | Combos | Clear lines, build combos | One piece can clear a row and a column at once. Block Bloom plays offline too. |
| XP-AB-03 | Same maker | More from Bloom games | Liked the arrows? Try the blocks. Same calm style, from the same solo developer. |
| XP-AB-04 | Daily | A daily 8x8 challenge | Every day a fresh board with its own goal, and a streak shield at seven days. |
| XP-AB-05 | Themes | Five glowing boards | Aurora Glass, Petal Pop, Midnight Zen and more: pick the glow you like. |
| XP-AB-06 | Holiday (24 Dec - 3 Jan) | Holiday Bloom is on | Block Bloom's Holiday Bloom: coins count double until 3 Jan. A cosy 8x8 break. |

Note: XP-AB-06 runs only during Holiday Bloom [verify dates in Remote Config].

## Localised, for players in the six other Arrow Bloom languages

| ID | Lang | Headline | Body |
|---|---|---|---|
| XP-BA-01-de | de | Pfeile, die erblühen | Vom Macher von Block Bloom: Tippe Pfeile hinaus, und wo sie gehen, öffnet sich eine Blume. |
| XP-BA-01-es | es | Flechas que florecen | Del creador de Block Bloom: saca las flechas y se abre una flor donde escapa cada una. |
| XP-BA-01-ja | ja | 花が咲く矢印パズル | Block Bloomの作者から。矢印をタップして外へ出すと、出口に花が咲きます。 |
| XP-BA-01-ko | ko | 꽃이 피는 화살표 퍼즐 | Block Bloom 개발자가 만든 퍼즐. 화살표를 빼내면 나간 자리에 꽃이 피어요. |
| XP-BA-01-pt | pt-BR | Setas que florescem | Do criador do Block Bloom: tire as setas e uma flor se abre onde cada uma sai. |
| XP-BA-01-tr | tr | Çiçek açan oklar | Block Bloom'un yapımcısından: okları çıkar, her birinin çıktığı yerde bir çiçek açsın. |
| XP-AB-01-de | de | Ruhiges 8x8-Blockrätsel | Block Bloom: Blöcke ziehen, Reihe oder Spalte füllen und sie erblühen lassen. Kein Timer. |
| XP-AB-01-es | es | Puzle de bloques 8x8 | Block Bloom: arrastra bloques, llena una fila o columna y mira cómo florece. Sin tiempo. |
| XP-AB-01-ja | ja | 穏やかな8x8ブロック | Block Bloom:ブロックを置いて、列がそろうと花のように消えます。タイマーなし。 |
| XP-AB-01-ko | ko | 차분한 8x8 블록 퍼즐 | Block Bloom: 블록을 놓아 줄을 채우면 꽃처럼 사라져요. 타이머 없어요. |
| XP-AB-01-pt | pt-BR | Blocos 8x8 sem pressa | Block Bloom: arraste blocos, complete linhas ou colunas e veja florescer. Sem cronômetro. |
| XP-AB-01-tr | tr | Sakin 8x8 blok bulmaca | Block Bloom: blokları sürükle, satır ya da sütunu doldur, çiçek gibi açılsın. Süre yok. |

