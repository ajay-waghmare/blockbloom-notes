#!/usr/bin/env node
// Checks every marketing-copy field against its limit and flags banned words.
// Usage (from this folder): ARROW_COPY_DIR=<arrowbloom-notes>/marketing-2026-12/copy node check-lengths.js > check.txt
// The Arrow listing files (arrow-*.json / .md) live in arrowbloom-notes; ARROW_COPY_DIR points there.
// Lengths are Unicode code points ([...s].length), the way Play Console counts them.
'use strict';
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const arrowDir = process.env.ARROW_COPY_DIR || path.join(dir, '../../../../../ArrowBloom-notes/marketing-2026-12/copy');
const read = (f) => fs.readFileSync(path.join(f.startsWith('arrow-') ? arrowDir : dir, f), 'utf8');
const cp = (s) => [...s].length;

let fails = 0;
let checks = 0;
const out = [];
const fail = (where, msg) => { fails++; out.push('FAIL  ' + where + ': ' + msg); };
const pass = (where, msg) => { out.push('ok    ' + where + ': ' + msg); };

// Banned in titles, short descriptions, on-screen/image text, ad and house-ad text.
const W0 = '(?<![\\p{L}\\p{N}_])', W1 = '(?![\\p{L}\\p{N}_])'; // Unicode-aware word edges (so "missões" is not "miss")
const BANNED = new RegExp('(#1' + W1 + '|' + W0 + '(best|top|free|new|sale|downloads?|install\\p{L}*|winners?|awards?)' + W1 + ')', 'iu');
const BANNED_ADS = new RegExp('(#1' + W1 + '|' + W0 + '(best|top|new|sale|downloads?|install\\p{L}*|winners?|awards?)' + W1 + ')', 'iu'); // "free" allowed in ads
const CTA_FULL = /\b(download now|install now|get it now|play now)\b|#1\b/i;
const EMOJI = /\p{Extended_Pictographic}/u;
const ALLCAPS_WORD = /\b[A-Z]{4,}\b/; // policy: no ALL CAPS in the title (brand excepted)
const GUILT = new RegExp(W0 + "(miss(es|ed|ing)?|lose|losing|lost|hurry|last chance|don'?t|ends?|expir\\p{L}*|fail\\p{L}*|gone|sad|abandon\\p{L}*)" + W1, 'iu');
const PRIVATE = /((?<![A-Za-z])[A-Za-z]:[\\/]|\/Users\/|@gmail\.|@[a-z0-9-]+\.(com|in)\b|\bpub-\d{6,}|ca-app-pub|\bG-[A-Z0-9]{8,}\b|AKIA[0-9A-Z]{12})/;

function limit(where, s, max, what) {
  checks++;
  const n = cp(s);
  if (n > max) fail(where, `${what} ${n}/${max} "${s}"`);
  else pass(where, `${what} ${n}/${max}`);
}
function banned(where, s, re, what) {
  checks++;
  const m = s.match(re);
  if (m) fail(where, `${what} contains banned word "${m[0]}": "${s}"`);
}

// 1. Arrow listing
const EXPECTED = ['en-US', 'de-DE', 'es-ES', 'es-419', 'ja-JP', 'ko-KR', 'pt-BR', 'tr-TR'];
const listing = JSON.parse(read('arrow-listing-1.1.0.json'));
for (const loc of EXPECTED) if (!listing[loc]) fail('listing', 'missing locale ' + loc);
for (const [loc, v] of Object.entries(listing)) {
  const w = 'listing ' + loc;
  for (const k of ['title', 'shortDescription', 'fullDescription']) {
    checks++;
    if (typeof v[k] !== 'string' || !v[k].trim()) fail(w, 'missing ' + k);
  }
  limit(w, v.title, 30, 'title');
  limit(w, v.shortDescription, 80, 'short');
  limit(w, v.fullDescription, 4000, 'full');
  banned(w, v.title, BANNED, 'title');
  banned(w, v.shortDescription, BANNED, 'short');
  banned(w, v.fullDescription, CTA_FULL, 'full (call to action)');
  checks++; if (EMOJI.test(v.title)) fail(w, 'emoji in title');
  checks++; if (ALLCAPS_WORD.test(v.title)) fail(w, 'ALL CAPS word in title');
  checks++; if (EMOJI.test(v.shortDescription)) fail(w, 'emoji in short description');
  checks++; if (/\[verify/i.test(JSON.stringify(v))) fail(w, '[verify] marker left in shippable text');
}

// 2. Release notes
const notes = JSON.parse(read('arrow-whatsnew-1.1.0.json'));
for (const loc of EXPECTED) if (!notes[loc]) fail('whatsnew', 'missing locale ' + loc);
for (const [loc, s] of Object.entries(notes)) {
  limit('whatsnew ' + loc, s, 500, 'notes');
  banned('whatsnew ' + loc, s, CTA_FULL, 'notes (call to action)');
}

// 3. Google Ads text
const ads = JSON.parse(read('ads-text.json'));
for (const game of ['arrowBloom', 'blockBloom']) {
  for (const set of ['en', 'en-tier1', 'es-419', 'pt-BR', 'id']) {
    const w = `ads ${game} ${set}`;
    const s = ads[game] && ads[game][set];
    if (!s) { fail(w, 'missing set'); continue; }
    checks++; if (s.headlines.length !== 5) fail(w, `headlines count ${s.headlines.length}, want 5`);
    checks++; if (s.descriptions.length !== 5) fail(w, `descriptions count ${s.descriptions.length}, want 5`);
    const all = [[s.headlines, 30, 'headline'], [s.descriptions, 90, 'description']];
    if (s.seasonal) all.push([s.seasonal.headlines, 30, 'seasonal headline'], [s.seasonal.descriptions, 90, 'seasonal description']);
    for (const [arr, max, what] of all) arr.forEach((t, i) => {
      limit(w, t, max, `${what} ${i + 1}`);
      banned(w, t, BANNED_ADS, what);
    });
  }
}

// 4. Social
const social = read('social.md').split(/\r?\n/);
let vids = 0, statics = 0;
social.forEach((line, i) => {
  const w = 'social.md:' + (i + 1);
  let m;
  if ((m = line.match(/^- On-screen: "(.*)"\s*$/))) {
    vids++;
    const words = m[1].trim().split(/\s+/).length;
    checks++;
    if (words > 6) fail(w, `on-screen text ${words} words (max 6): "${m[1]}"`); else pass(w, `on-screen ${words} words`);
    banned(w, m[1], BANNED, 'on-screen text');
  } else if ((m = line.match(/^- Caption: (.*)$/))) {
    limit(w, m[1], 150, 'caption');
  } else if ((m = line.match(/^- Hashtags: (.*)$/))) {
    const tags = m[1].trim().split(/\s+/);
    checks++;
    if (tags.length !== 5 || !tags.every((t) => /^#\w+$/.test(t))) fail(w, `want 5 hashtags, got "${m[1]}"`);
  } else if ((m = line.match(/^- Static [A-Z]{2}-S\d \([^)]*\): (.*)$/))) {
    statics++;
    limit(w, m[1], 150, 'static caption');
  }
});
checks++; if (vids !== 20) fail('social.md', `video ideas with on-screen text: ${vids}, want 20`); else pass('social.md', '20 video ideas');
checks++; if (statics !== 10) fail('social.md', `static captions: ${statics}, want 10`); else pass('social.md', '10 static captions');

// Table helper: rows whose first cell matches idRe; returns [id, cells]
function rows(file, idRe) {
  const res = [];
  read(file).split(/\r?\n/).forEach((line, i) => {
    if (!line.startsWith('|')) return;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length && idRe.test(cells[0])) res.push({ id: cells[0], cells, line: i + 1 });
  });
  return res;
}

// 5. Push
const push = rows('push.md', /^(BB-WB|BB-EV|AB-R)-\d+$/);
const count = {};
for (const r of push) {
  const w = `push.md:${r.line} ${r.id}`;
  const title = r.cells[r.cells.length - 2];
  const body = r.cells[r.cells.length - 1];
  limit(w, title, 40, 'title');
  limit(w, body, 90, 'body');
  banned(w, title + ' ' + body, GUILT, 'guilt/pressure');
  const k = r.id.replace(/-\d+$/, '');
  count[k] = (count[k] || 0) + 1;
}
checks++; if (count['BB-WB'] !== 10) fail('push.md', `BB-WB rows ${count['BB-WB']}, want 10`); else pass('push.md', 'BB-WB 10 variants');
checks++; if (count['BB-EV'] !== 10) fail('push.md', `BB-EV rows ${count['BB-EV']}, want 10`); else pass('push.md', 'BB-EV 10 variants');
checks++; if (count['AB-R'] !== 70) fail('push.md', `AB-R rows ${count['AB-R']}, want 70 (10 x 7 languages)`); else pass('push.md', 'AB-R 70 rows (10 x 7 languages)');

// 6. Cross-promo
const xp = rows('crosspromo.md', /^XP-(BA|AB)-\d+(-[a-z]+)?$/);
for (const r of xp) {
  const w = `crosspromo.md:${r.line} ${r.id}`;
  const head = r.cells[r.cells.length - 2];
  const body = r.cells[r.cells.length - 1];
  limit(w, head, 25, 'headline');
  limit(w, body, 90, 'body');
  banned(w, head + ' ' + body, BANNED, 'house-ad text');
}
checks++; if (xp.length < 12) fail('crosspromo.md', `only ${xp.length} rows`); else pass('crosspromo.md', `${xp.length} rows`);

// 7. Nothing private in any deliverable
const DELIVERABLES = ['arrow-listing-1.1.0.json', 'arrow-whatsnew-1.1.0.json', 'ads-text.json', 'social.md', 'reddit.md',
  'push.md', 'crosspromo.md', 'arrow-listing-alternatives.md'];
for (const f of DELIVERABLES) {
  checks++;
  if (!fs.existsSync(path.join(f.startsWith('arrow-') ? arrowDir : dir, f))) { fail(f, 'file missing'); continue; }
  read(f).split(/\r?\n/).forEach((line, i) => {
    const m = line.match(PRIVATE);
    if (m) fail(`${f}:${i + 1}`, `private-looking text "${m[0]}"`);
  });
}

const failLines = out.filter((l) => l.startsWith('FAIL'));
console.log('Bloom marketing copy check');
console.log(`checks run: ${checks}`);
console.log(`failures: ${fails}`);
if (failLines.length) { console.log('\n' + failLines.join('\n')); }
console.log('\nDetail (ok lines):');
console.log(out.filter((l) => l.startsWith('ok')).join('\n'));
process.exitCode = fails ? 1 : 0;
