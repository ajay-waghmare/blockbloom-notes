# Push notifications: Block Bloom win-back and events, Arrow Bloom 1.1.0 reminders

Limits: title 40 characters or fewer, body 90 or fewer (checked by `check-lengths.js`, placeholders counted as written). Kind and specific: no guilt words ("miss", "lose", "last chance", "hurry", "don't", "ends"), no fake urgency, no system-alert look.

How to run the A/B tests
- Send from Firebase Messaging (Block Bloom) with the segment built from GA4 audiences. Each row is one variant; test two at a time inside the same segment (50/50), keep the winner, then test it against the next one.
- Send time = the player's local evening: Firebase "Recipient time zone", times below are local.
- At most one push a day per player across all campaigns. For Arrow Bloom, skip anyone whose in-app Daily Bloom reminder is on (the app already sends at most one a day), so a campaign never doubles it.
- Measure on opens and on "played that day" (session_start within 6 h), not on opens alone. Our measured open rate is about 1.5%, so judge a variant only after about 1,000 sends; until then treat results as hints.
- `{n}` (Daily Bloom number, best score) and `{streak}` are filled by the app or by Firebase custom data; if a value is missing, send the variant without numbers.

---

## Block Bloom: win-back (English, 10 variants)

| ID | Segment | Send (local) | Title | Body |
|---|---|---|---|---|
| BB-WB-01 | Last seen 2-3 days ago | 19:30 | Your 8x8 board is ready | Clear a few lines tonight. No timer, it takes a minute or two. |
| BB-WB-02 | Last seen 2-3 days ago | 20:00 | A calm puzzle for this evening | One quick Classic round: drag, drop, watch a line bloom away. |
| BB-WB-03 | Last seen 4-7 days ago | 19:30 | Today's daily challenge has a goal | A fresh 8x8 board with its own target. Give it a go when you are ready. |
| BB-WB-04 | Last seen 4-7 days ago, played Adventure | 19:00 | Your Adventure map is where you left it | The next puzzle goal and its coin chest are ready for you. |
| BB-WB-05 | Last seen 8-14 days ago | 20:00 | A quiet five minutes? | Block Bloom plays offline, so it fits any pause in your day. |
| BB-WB-06 | Last seen 8-14 days ago, has a best score | 19:30 | Your best score is {n} | Fancy another try at it? One more line can make all the difference. |
| BB-WB-07 | Last seen 15-30 days ago | 19:00 | Block Bloom has a winter look | Winter Bloom is on: clear lines to unlock its frosty reward. |
| BB-WB-08 | Last seen 15-30 days ago, never finished the tutorial | 19:30 | Three moves to learn Block Bloom | Drag a block to the glow, fill a row, watch it clear. That is all. |
| BB-WB-09 | Last seen 31-60 days ago | 20:00 | Hello again from Block Bloom | Your themes and coins are still here. A fresh board is one tap away. |
| BB-WB-10 | Last seen 15-60 days ago, bought Remove Ads | 19:30 | Your ad-free board is ready | Thank you for supporting a solo developer. A calm round awaits. |

Notes: BB-WB-07 only from 14 to 21 Dec (Winter Bloom [verify] the reward name in the build). BB-WB-10 needs the purchase flag as a user property [verify].

## Block Bloom: Winter Bloom and Holiday Bloom (English, 10 variants)

| ID | Segment | Send (local) | Title | Body |
|---|---|---|---|---|
| BB-EV-01 | Active in last 14 days; send 14 Dec | 19:00 | Winter Bloom is here | Clear lines this week to unlock a frosty winter reward. |
| BB-EV-02 | Active in last 14 days, no Winter reward yet; send 18 Dec | 19:30 | Halfway through Winter Bloom | A few more clears and the winter reward is yours. Runs to 21 Dec. |
| BB-EV-03 | Lapsed 3-30 days; send 15 Dec | 20:00 | A frosty board for winter | Winter Bloom is on in Block Bloom. Come and see the winter reward. |
| BB-EV-04 | Everyone opted in; send 24 Dec | 19:00 | Holiday Bloom: coins count double | From today to 3 Jan, every coin you earn counts twice. Happy holidays! |
| BB-EV-05 | Active in last 7 days; send 24 Dec | 19:30 | Happy holidays from Block Bloom | Holiday Bloom is on: double coins on every round until 3 Jan. |
| BB-EV-06 | Lapsed 3-30 days; send 25 Dec | 18:30 | A calm puzzle for the holidays | Holiday Bloom gives double coins until 3 Jan. A cosy round awaits. |
| BB-EV-07 | Active, has under 200 coins; send 27 Dec | 19:30 | Double coins for a theme? | Holiday Bloom doubles your coins until 3 Jan. A good week to save up. |
| BB-EV-08 | Played the daily challenge in Dec; send 28 Dec | 19:00 | Daily challenge, double coins | Today's goal is ready, and Holiday Bloom coins still count twice. |
| BB-EV-09 | Everyone opted in; send 31 Dec | 18:00 | One more board for this year? | Thank you for playing in 2026. Holiday Bloom double coins run to 3 Jan. |
| BB-EV-10 | Active in last 14 days; send 2 Jan | 19:30 | Holiday Bloom runs to 3 Jan | Two more evenings of double coins. Enjoy a calm round. |

Notes: dates and the 2x multiplier come from Remote Config [verify both before scheduling]. EV-07 needs a coin-balance user property [verify]; drop it if absent.

---

## Arrow Bloom 1.1.0: reminders (English master, 10 variants)

Send from Firebase Messaging only if 1.1.0 ships the FCM receiver [verify]; otherwise use these texts as A/B copy for the in-app local reminder.

| ID | Segment | Send (local) | Title | Body |
|---|---|---|---|---|
| AB-R-01 | Played a Daily Bloom in last 7 days, not today, reminder off | 19:30 | Daily Bloom #{n} is ready | One board, the same for everyone. About two minutes. |
| AB-R-02 | Streak 3+ days, not played today, reminder off | 20:00 | Day {streak} of your streak? | Today's Daily Bloom can make it one more. Take your time. |
| AB-R-03 | Quests not claimed today, active yesterday | 19:00 | Today's quests are ready | Three small goals, a few coins and a hint or two along the way. |
| AB-R-04 | Last seen 3-7 days ago | 19:30 | A hint is saved for you | Your garden kept a small gift for your return. Come and bloom. |
| AB-R-05 | Last seen 8-14 days ago | 20:00 | Your garden is ready to grow | Pick up where you left off: the next board is one tap away. |
| AB-R-06 | Testers still on 1.0.x after 1.1.0 is live | 19:00 | Arrow Bloom 1.1.0 is out | A fresh look, quests, a calendar and arrow styles. Update to see it. |
| AB-R-07 | Finished a garden in last 3 days | 19:30 | The next garden is open | Different colours, longer arrows, the same calm. Shall we? |
| AB-R-08 | 3 or fewer stars away from a star chest | 19:00 | A star chest is close | A few more stars in this garden open the next chest. |
| AB-R-09 | Played on 3+ days this month; send Sat or Sun | 11:00 | Weekend Daily Blooms | Play this month's Daily Blooms you skipped in the calendar. |
| AB-R-10 | Active in last 14 days; send 24-26 Dec | 18:30 | A calm board for the holidays | Happy holidays from a solo developer. Today's Daily Bloom is ready. |

Notes: in AB-R-02 `{streak}` is the day number today's clear would make (current streak + 1). AB-R-04 matches the in-app return gift after 3+ days away [verify the gift is a hint]. AB-R-06 goes only to closed testers and stops once they update. AB-R-09 is the one daytime send (weekend morning).

### de (Deutsch)

| ID | Title | Body |
|---|---|---|
| AB-R-01 | Tägliche Blüte #{n} ist bereit | Ein Brett, für alle dasselbe. Etwa zwei Minuten. |
| AB-R-02 | Tag {streak} deiner Serie? | Mit der heutigen Täglichen Blüte wird es einer mehr. Ganz in Ruhe. |
| AB-R-03 | Die heutigen Quests sind da | Drei kleine Ziele, ein paar Münzen und vielleicht ein Tipp. |
| AB-R-04 | Ein Tipp wartet auf dich | Dein Garten hat ein kleines Geschenk für deine Rückkehr. |
| AB-R-05 | Dein Garten will weiterwachsen | Mach dort weiter, wo du warst: Das nächste Brett ist einen Tipp entfernt. |
| AB-R-06 | Arrow Bloom 1.1.0 ist da | Frischer Look, Quests, Kalender und Pfeil-Stile. Jetzt aktualisieren. |
| AB-R-07 | Der nächste Garten ist offen | Andere Farben, längere Pfeile, dieselbe Ruhe. |
| AB-R-08 | Eine Sternentruhe ist nah | Noch ein paar Sterne in diesem Garten öffnen die nächste Truhe. |
| AB-R-09 | Tägliche Blüten fürs Wochenende | Spiel im Kalender die Täglichen Blüten dieses Monats nach. |
| AB-R-10 | Ein ruhiges Brett für die Feiertage | Frohe Feiertage von einem Solo-Entwickler. Die Tägliche Blüte ist bereit. |

### es (Español)

| ID | Title | Body |
|---|---|---|
| AB-R-01 | La Flor diaria #{n} está lista | Un tablero, el mismo para todos. Unos dos minutos. |
| AB-R-02 | ¿Día {streak} de tu racha? | La Flor diaria de hoy puede sumar uno más. Con calma. |
| AB-R-03 | Las misiones de hoy están listas | Tres metas pequeñas, unas monedas y quizá una pista. |
| AB-R-04 | Te guardamos una pista | Tu jardín tiene un pequeño regalo para tu vuelta. |
| AB-R-05 | Tu jardín está listo para crecer | Sigue donde lo dejaste: el siguiente tablero está a un toque. |
| AB-R-06 | Ya está aquí Arrow Bloom 1.1.0 | Aspecto renovado, misiones, calendario y estilos de flechas. Actualiza para verlo. |
| AB-R-07 | El siguiente jardín está abierto | Otros colores, flechas más largas y la misma calma. |
| AB-R-08 | Un cofre de estrellas está cerca | Unas pocas estrellas más en este jardín abren el siguiente cofre. |
| AB-R-09 | Flores diarias para el finde | Juega en el calendario las Flores diarias de este mes que dejaste pendientes. |
| AB-R-10 | Un tablero tranquilo en fiestas | Felices fiestas de parte de un desarrollador independiente. |

### ja (日本語)

| ID | Title | Body |
|---|---|---|
| AB-R-01 | デイリーブルーム #{n} の準備ができました | みんな同じ1盤面。2分ほどで遊べます。 |
| AB-R-02 | 連続記録 {streak} 日目にしませんか? | 今日のデイリーブルームで、もう1日。ゆっくりどうぞ。 |
| AB-R-03 | 今日のクエストが届きました | 小さな目標が3つ。コインとヒントがもらえることも。 |
| AB-R-04 | ヒントをとっておきました | おかえりなさいのプレゼントが庭で待っています。 |
| AB-R-05 | 庭はいつでも育てられます | 続きからどうぞ。次の盤面はワンタップです。 |
| AB-R-06 | Arrow Bloom 1.1.0 を公開しました | 新しい見た目、クエスト、カレンダー、矢印スタイル。アップデートでどうぞ。 |
| AB-R-07 | 次の庭がひらきました | 色が変わり、矢印は長く。穏やかさはそのままです。 |
| AB-R-08 | 星の宝箱まであと少し | この庭であと少し星を集めると、次の宝箱がひらきます。 |
| AB-R-09 | 週末はデイリーブルームを | カレンダーから、今月まだ遊んでいない日をプレイできます。 |
| AB-R-10 | 年末年始に、穏やかな1盤面を | 個人開発者より、よいお年を。今日のデイリーブルームをどうぞ。 |

### ko (한국어)

| ID | Title | Body |
|---|---|---|
| AB-R-01 | 데일리 블룸 #{n} 준비됐어요 | 모두에게 같은 한 판. 2분 정도면 충분해요. |
| AB-R-02 | 연속 기록 {streak}일째, 이어 갈까요? | 오늘의 데일리 블룸으로 하루 더. 천천히 하세요. |
| AB-R-03 | 오늘의 퀘스트가 도착했어요 | 작은 목표 세 가지, 코인과 힌트도 받을 수 있어요. |
| AB-R-04 | 힌트 하나 챙겨 뒀어요 | 돌아오면 정원에서 작은 선물이 기다려요. |
| AB-R-05 | 정원이 자랄 준비가 됐어요 | 하던 곳에서 이어서. 다음 판은 탭 한 번이면 돼요. |
| AB-R-06 | Arrow Bloom 1.1.0이 나왔어요 | 새로운 모습, 퀘스트, 캘린더, 화살표 스타일. 업데이트해서 만나 보세요. |
| AB-R-07 | 다음 정원이 열렸어요 | 다른 색, 더 긴 화살표, 같은 차분함. |
| AB-R-08 | 별 상자가 가까워요 | 이 정원에서 별을 조금만 더 모으면 다음 상자가 열려요. |
| AB-R-09 | 주말엔 데일리 블룸 | 캘린더에서 이번 달 아직 안 한 날을 플레이해 보세요. |
| AB-R-10 | 연휴에 어울리는 차분한 한 판 | 1인 개발자가 보내는 연휴 인사. 오늘의 데일리 블룸이 준비됐어요. |

### pt-BR (Português)

| ID | Title | Body |
|---|---|---|
| AB-R-01 | A Flor do dia #{n} está pronta | Um tabuleiro, o mesmo para todo mundo. Uns dois minutos. |
| AB-R-02 | Dia {streak} da sua sequência? | A Flor do dia de hoje soma mais um. Sem pressa. |
| AB-R-03 | As missões de hoje chegaram | Três metas pequenas, algumas moedas e talvez uma dica. |
| AB-R-04 | Guardamos uma dica para você | Seu jardim tem um presentinho para quando você voltar. |
| AB-R-05 | Seu jardim está pronto para crescer | Continue de onde parou: o próximo tabuleiro está a um toque. |
| AB-R-06 | Chegou o Arrow Bloom 1.1.0 | Visual renovado, missões, calendário e estilos de seta. Atualize para ver. |
| AB-R-07 | O próximo jardim abriu | Outras cores, setas mais longas e a mesma calma. |
| AB-R-08 | Um baú de estrelas está perto | Mais algumas estrelas neste jardim abrem o próximo baú. |
| AB-R-09 | Flores do dia no fim de semana | No calendário, jogue as Flores do dia deste mês que ficaram para depois. |
| AB-R-10 | Um tabuleiro calmo nas festas | Boas festas de um desenvolvedor independente. A Flor do dia está pronta. |

### tr (Türkçe)

| ID | Title | Body |
|---|---|---|
| AB-R-01 | Günün Çiçeği #{n} hazır | Herkes için aynı tek tahta. Yaklaşık iki dakika. |
| AB-R-02 | Serinin {streak}. günü olsun mu? | Bugünün Çiçeği bir gün daha ekler. Acele yok. |
| AB-R-03 | Bugünün görevleri hazır | Üç küçük hedef, biraz jeton ve belki bir ipucu. |
| AB-R-04 | Senin için bir ipucu sakladık | Bahçen dönüşün için küçük bir hediye ayırdı. |
| AB-R-05 | Bahçen büyümeye hazır | Kaldığın yerden devam et: sıradaki tahta bir dokunuş uzakta. |
| AB-R-06 | Arrow Bloom 1.1.0 yayında | Yenilenen görünüm, görevler, takvim ve ok stilleri. Görmek için güncelle. |
| AB-R-07 | Sıradaki bahçe açıldı | Başka renkler, daha uzun oklar, aynı sakinlik. |
| AB-R-08 | Bir yıldız sandığı çok yakın | Bu bahçede birkaç yıldız daha, sıradaki sandığı açar. |
| AB-R-09 | Hafta sonu Günün Çiçeği | Takvimden bu ay henüz oynamadığın günleri oyna. |
| AB-R-10 | Yılbaşı için sakin bir tahta | Tek başına çalışan bir geliştiriciden iyi yıllar. Günün Çiçeği hazır. |
