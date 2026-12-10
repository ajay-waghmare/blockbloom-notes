#!/usr/bin/env node
/* Writes every creative's HTML page. Usage: node build/make.js   then   node build/render.js */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");

const jobs = [];
const SIZES = [[1200, 628], [1200, 1200], [1200, 1500]];
const NAMES = { a: "satisfying", b: "hook", c: "calm" };
for (const game of ["arrow", "block"]) {
  for (const c of ["a", "b", "c"]) {
    for (const [w, h] of SIZES) jobs.push({ dir: game, file: `${game}-${c}-${NAMES[c]}-${w}x${h}`, spec: { game, concept: c, w, h } });
  }
}
for (const [w, h] of [[320, 50], [300, 250], [1200, 628]]) {
  jobs.push({ dir: "crosspromo", file: `block-promotes-arrow-${w}x${h}`, spec: { kind: "cross", game: "arrow", w, h } });
}
jobs.push({ dir: "crosspromo", file: "arrow-promotes-block-1200x628", spec: { kind: "cross", game: "block", w: 1200, h: 628 } });
const SOCIAL = [
  ["arrow", 1, 1080, 1080, "arrow-sq-daily-bloom"], ["arrow", 4, 1080, 1080, "arrow-sq-level41-challenge"],
  ["arrow", 3, 1080, 1920, "arrow-story-tap-slide-bloom"], ["arrow", 2, 1080, 1920, "arrow-story-gardens"],
  ["block", 1, 1080, 1080, "block-sq-holiday-bloom"], ["block", 2, 1080, 1080, "block-sq-drop-clear-bloom"],
  ["block", 3, 1080, 1920, "block-story-no-timer-offline"], ["block", 1, 1080, 1920, "block-story-holiday-bloom"],
];
for (const [game, id, w, h, name] of SOCIAL) jobs.push({ dir: "social", file: `${name}-${w}x${h}`, spec: { kind: "social", game, id, w, h } });

for (const j of jobs) {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${j.file}</title>
<link rel="stylesheet" href="../lib/base.css">
<script src="../assets/config.js"></script>
<script src="../lib/arrow-board.js"></script>
<script src="../lib/block-board.js"></script>
<script src="../lib/ad.js"></script>
</head><body>
<script>AdKit.render(${JSON.stringify(j.spec)});</script>
</body></html>
`;
  fs.mkdirSync(path.join(ROOT, j.dir), { recursive: true });
  fs.writeFileSync(path.join(ROOT, j.dir, j.file + ".html"), html);
}
fs.writeFileSync(path.join(__dirname, "jobs.json"), JSON.stringify(jobs.map((j) => ({ html: `${j.dir}/${j.file}.html`, w: j.spec.w, h: j.spec.h })), null, 1));
console.log(`wrote ${jobs.length} pages`);
