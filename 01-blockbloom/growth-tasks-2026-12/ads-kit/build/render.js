#!/usr/bin/env node
/* Renders every page in build/jobs.json to a PNG next to it with headless Chrome.
 * Usage: node build/render.js [filter]     (CHROME=<path to chrome> overrides the default install path)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const ROOT = path.resolve(__dirname, "..");
const CHROME = process.env.CHROME;
if (!CHROME) { console.error("Set CHROME to the path of your Chrome or Chromium executable, then run again."); process.exit(1); }
const filter = process.argv[2] || "";
const jobs = JSON.parse(fs.readFileSync(path.join(__dirname, "jobs.json"), "utf8")).filter((j) => j.html.includes(filter));
const profile = path.join(ROOT, ".chrome");
for (const j of jobs) {
  const html = path.join(ROOT, j.html);
  const png = html.replace(/\.html$/, ".png");
  const url = "file:///" + html.replace(/\\/g, "/");
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--user-data-dir=" + profile,
    "--force-device-scale-factor=1", "--virtual-time-budget=4000", "--allow-file-access-from-files", `--window-size=${j.w},${j.h}`, "--screenshot=" + png, url], { stdio: "ignore" });
  const kb = Math.round(fs.statSync(png).size / 1024);
  const b = fs.readFileSync(png);
  console.log(`${j.html.replace(/\.html$/, ".png")}  ${b.readUInt32BE(16)}x${b.readUInt32BE(20)}  ${kb} KB`);
}
