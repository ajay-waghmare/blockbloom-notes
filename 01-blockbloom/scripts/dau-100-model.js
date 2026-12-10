#!/usr/bin/env node
// DAU-100 model (Claude, 10 Dec 2026): projects REAL daily players (bot-filtered) across Block Bloom + Arrow Bloom
// by day, for an organic-first plan (Ajay, 10 Dec: "I want organic installs mostly here"; no paid in December), and
// shows what a paid push WOULD need, for reference only. No dependencies (Node 16+).
// Re-run it every day with the actual numbers (Gemini, card GT-01).
//
//   node dau-100-model.js                          # organic-max plan, Arrow launch 24 Dec, plus the paid reference
//   node dau-100-model.js --scenario=basic         # only the basic free levers (friends, 2 posts, push, event)
//   node dau-100-model.js --ab-launch=none         # Arrow not live in December
//   node dau-100-model.js --ab-organic=12          # Arrow organic opened players a day after launch
//   node dau-100-model.js --paid=0                 # skip the paid reference
//   node dau-100-model.js --base=24 --start=2026-12-11 --end=2026-12-31 --target=100 --paid-start=2026-12-16
//   node dau-100-model.js --cost=8,15,30           # Rs per opened (real) player: low, central, high
// Paid reference: research (10 Dec) puts low-cost-market installs at Rs 3-8 with 25-40% opening (Rs 8-30 per opened
// player), and Google needs 10-14 days and about 30 conversions a day to learn, so a push must start by about 16 Dec.
//
// Retention model: share of a day-s cohort active on day s+d: r(0)=1 (install day), r(d)=d1*d^(-b), b=ln(d1/d7)/ln(7).
// Base = today's steady state (organic Block Bloom inflow of 2-7 new players a day keeps it about flat).
"use strict";

const KNOWN = ["base", "start", "end", "target", "ab-launch", "ab-organic", "paid", "paid-start", "cost", "scenario"];
const args = {};
for (const a of process.argv.slice(2)) {
  const m = /^--([a-z-]+)=(.*)$/.exec(a);
  if (!m || !KNOWN.includes(m[1])) { console.error("unknown argument: " + a + "\nknown: --" + KNOWN.join("= --") + "="); process.exit(2); }
  args[m[1]] = m[2];
}

const day = (s) => { const d = new Date(s + "T00:00:00Z"); if (isNaN(d)) { console.error("bad date " + s); process.exit(2); } return d; };
const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);
const diff = (a, b) => Math.round((a - b) / 86400000);

const SCEN = args.scenario || "organic-max";
const START = day(args.start || "2026-12-11");
const END = day(args.end || "2026-12-31");
const TARGET = Number(args.target || 100);
const BASE = Number(args.base || 23);
const AB = (args["ab-launch"] || "2026-12-24") === "none" ? null : day(args["ab-launch"] || "2026-12-24");
const PAID_START = day(args["paid-start"] || "2026-12-16");
const COST = (args.cost || "8,15,30").split(",").map(Number);

// Retention curves (assumptions except Block Bloom's; replace with measured values as cohorts mature).
const CURVE = {
  community: { d1: 0.20, d7: 0.05 },   // Reddit / Product Hunt / Facebook groups, mostly Tier-1 (assumption)
  friends: { d1: 0.30, d7: 0.10 },     // people Ajay knows (assumption)
  creators: { d1: 0.20, d7: 0.05 },    // viewers of a small creator's video (assumption)
  paidLow: { d1: 0.15, d7: 0.03 },     // App campaign, low-cost markets (assumption, conservative)
  abNew: { d1: 0.20, d7: 0.05 },       // Arrow 1.1.0 organic players (assumption)
};
const r = (c, d) => (d === 0 ? 1 : c.d1 * Math.pow(d, -Math.log(c.d1 / c.d7) / Math.log(7)));

// Organic levers: opened players by date (each is a GT card; edit when a date or size changes).
const L = AB ? iso(AB) : null, L1 = AB ? iso(addDays(AB, 1)) : null;
const SCENARIOS = {
  basic: {
    abOrganic: 8,
    bursts: [
      { name: "friends (GT-07)", curve: "friends", at: { "2026-12-13": 15, "2026-12-14": 10 } },
      { name: "posts (GT-08)", curve: "community", at: { "2026-12-14": 25, "2026-12-15": 10, "2026-12-26": 25, "2026-12-27": 10 } },
    ],
  },
  "organic-max": {
    abOrganic: 12,                     // strong listing (GT-15..17) + new-app visibility + cross-promo (GT-20)
    bursts: [
      { name: "friends (GT-07)", curve: "friends", at: Object.assign({ "2026-12-13": 15, "2026-12-14": 10 }, L ? { [L]: 15, [L1]: 10 } : {}) },
      { name: "posts (GT-08)", curve: "community", at: { "2026-12-14": 25, "2026-12-15": 10, "2026-12-26": 25, "2026-12-27": 10 } },
      { name: "launch posts (GT-19)", curve: "community", at: L ? { [L]: 40, [L1]: 15 } : {} },
      { name: "creators (GT-24)", curve: "creators", at: { "2026-12-22": 15, "2026-12-28": 20 } },
    ],
  },
};
if (!SCENARIOS[SCEN]) { console.error("unknown scenario " + SCEN + " (basic | organic-max)"); process.exit(2); }
const S = SCENARIOS[SCEN];
const AB_ORGANIC = Number(args["ab-organic"] || S.abOrganic);
// Flat lifts in DAU from existing players: win-back push v2 (GT-10) and the Holiday Bloom event (GT-11).
const FLAT = [
  { name: "winback", from: "2026-12-15", to: "2026-12-31", dau: 3 },
  { name: "holiday", from: "2026-12-24", to: "2026-12-31", dau: 4 },
];

function project(paidPerDay) {
  const rows = [];
  for (let t = START; t <= END; t = addDays(t, 1)) {
    let free = 0, paid = 0, ab = 0;
    for (const b of S.bursts) for (const [ds, n] of Object.entries(b.at)) {
      const d = diff(t, day(ds)); if (d >= 0) free += n * r(CURVE[b.curve], d);
    }
    for (const f of FLAT) if (t >= day(f.from) && t <= day(f.to)) free += f.dau;
    for (let s = PAID_START; s <= t; s = addDays(s, 1)) paid += paidPerDay * r(CURVE.paidLow, diff(t, s));
    if (AB) for (let s = AB; s <= t; s = addDays(s, 1)) ab += AB_ORGANIC * r(CURVE.abNew, diff(t, s));
    rows.push({ date: iso(t), base: BASE, free, paid, arrow: ab, total: BASE + free + paid + ab });
  }
  return rows;
}

const fmt = (x) => x.toFixed(0).padStart(5);
function print(title, rows, paidPerDay) {
  console.log("\n" + title);
  console.log("date        base organic arrow  paid total");
  for (const w of rows) console.log(w.date + " " + fmt(w.base) + "  " + fmt(w.free) + fmt(w.arrow) + fmt(w.paid) + fmt(w.total));
  const last = rows[rows.length - 1], avg7 = rows.slice(-7).reduce((a, w) => a + w.total, 0) / Math.min(7, rows.length);
  const peak = rows.reduce((a, w) => (w.total > a.total ? w : a), rows[0]);
  const daysAt = rows.filter((w) => w.total >= TARGET).length;
  const opened = paidPerDay * Math.max(0, diff(END, PAID_START) + 1);
  console.log("end " + last.date + ": " + last.total.toFixed(0) + " real DAU; last-7-day average " + avg7.toFixed(0) +
    "; peak " + peak.total.toFixed(0) + " on " + peak.date + "; days at " + TARGET + "+: " + daysAt +
    (opened ? "; paid opened players " + opened.toFixed(0) + " -> Rs " + COST.map((c) => Math.round(opened * c)).join(" / ") +
      " (at Rs " + COST.join(" / ") + " each)" : ""));
}

print("ORGANIC (" + SCEN + "; Arrow launch " + (AB ? iso(AB) : "none") + ", " + AB_ORGANIC + " Arrow organic players a day)",
  project(0), 0);

if (args.paid !== "0") {
  let lo = 0, hi = 400;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2, rows = project(mid);
    if (rows[rows.length - 1].total >= TARGET) hi = mid; else lo = mid;
  }
  const need = Math.ceil(hi);
  print("PAID REFERENCE ONLY (not planned; GT-14): " + need + " paid opened players a day from " + iso(PAID_START) +
    " to reach " + TARGET + " on " + iso(END), project(need), need);
}
