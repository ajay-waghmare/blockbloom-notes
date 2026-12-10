#!/usr/bin/env node
/*
 * Block Bloom revenue pull (read-only). AdMob revenue as GA4 sees it (`totalAdRevenue`, filled by the
 * AdMob-Firebase link) plus Play IAP (`purchaseRevenue`), humans only.
 *
 * Why GA4 and not the AdMob API: the AdMob API refuses service accounts (it needs a one-time OAuth consent
 * that was never set up). GA4 is readable with the same service account the other tools use. Checked
 * 10 Dec 2026: AdMob's own 1-7 Dec earnings ($2.15) equal GA4's ($2.15), so no "+15%" uplift is needed.
 * The GA4 property reports in USD on Asia/Calcutta (IST) days.
 *
 * Usage:  node revenue-pull.js <service-account.json> [startDate] [endDate]
 *         dates as YYYY-MM-DD or GA4 relative values (default: 30daysAgo .. yesterday)
 * Prints: property time zone/currency, a daily table, 7-day blocks, revenue per player-day by country tier,
 *         and ads by format x tier (revenue, impressions, eCPM, impressions per player-day).
 * Node 16+, no dependencies. Never commit the service-account file.
 *
 * Bot filter: same rules as the app repo's tools/lib/ga4-filters.js (buildRealGeoFilter): drops debug builds,
 * Test Lab emulators (sdk_gphone*), unknown devices/countries, and the pre-vc44 US lab phones.
 * Written by Claude, 10 Dec 2026, for the revenue plan in ../revenue-plan-2026-12/.
 */
'use strict';
const fs = require('fs');
const crypto = require('crypto');
const https = require('https');

const [SA_PATH, START = '30daysAgo', END = 'yesterday'] = process.argv.slice(2);
if (!SA_PATH || !fs.existsSync(SA_PATH)) {
  console.error('usage: node revenue-pull.js <service-account.json> [startDate] [endDate]');
  process.exit(2);
}
const PROPERTY = '555700046';
const TIER1 = new Set(['US', 'GB', 'CA', 'AU', 'NZ', 'IE']);
const tierOf = (c) => (TIER1.has(c) ? 'Tier-1' : c === 'IN' ? 'India' : 'Rest');

const not = (filter) => ({ notExpression: { filter } });
const HUMANS = {
  andGroup: {
    expressions: [
      not({ fieldName: 'appVersion', stringFilter: { matchType: 'CONTAINS', value: 'debug' } }),
      not({ fieldName: 'deviceModel', stringFilter: { matchType: 'BEGINS_WITH', value: 'sdk_gphone' } }),
      not({ fieldName: 'deviceModel', stringFilter: { matchType: 'EXACT', value: '(not set)' } }),
      not({ fieldName: 'countryId', stringFilter: { matchType: 'EXACT', value: '(not set)' } }),
      not({ fieldName: 'countryId', stringFilter: { matchType: 'EXACT', value: '' } }),
      {
        notExpression: {
          andGroup: {
            expressions: [
              { filter: { fieldName: 'deviceModel', inListFilter: { values: ['IN2025', 'OnePlus8Pro', 'Pixel 6'] } } },
              { filter: { fieldName: 'countryId', stringFilter: { matchType: 'EXACT', value: 'US' } } },
              { filter: { fieldName: 'firstUserSourceMedium', stringFilter: { matchType: 'EXACT', value: '(direct) / (none)' } } },
            ],
          },
        },
      },
    ],
  },
};

const sa = JSON.parse(fs.readFileSync(SA_PATH, 'utf8'));
const b64 = (s) => Buffer.from(s).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const req = (opts, body) => new Promise((resolve, reject) => {
  const r = https.request(opts, (res) => {
    let d = '';
    res.on('data', (c) => (d += c));
    res.on('end', () => resolve({ status: res.statusCode, body: d }));
  });
  r.on('error', reject);
  r.setTimeout(60000, () => r.destroy(new Error('timeout')));
  if (body) r.write(body);
  r.end();
});

async function token() {
  const now = Math.floor(Date.now() / 1000);
  const h = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const c = b64(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/analytics.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const sig = crypto.createSign('RSA-SHA256').update(`${h}.${c}`).sign(sa.private_key, 'base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const body = `grant_type=${encodeURIComponent('urn:ietf:params:oauth:grant-type:jwt-bearer')}&assertion=${h}.${c}.${sig}`;
  const r = await req({ method: 'POST', hostname: 'oauth2.googleapis.com', path: '/token',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(body) } }, body);
  if (r.status !== 200) throw new Error('token HTTP ' + r.status);
  return JSON.parse(r.body).access_token;
}

async function report(tok, payload) {
  const body = JSON.stringify(payload);
  const r = await req({ method: 'POST', hostname: 'analyticsdata.googleapis.com', path: `/v1beta/properties/${PROPERTY}:runReport`,
    headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, body);
  if (r.status !== 200) throw new Error('runReport HTTP ' + r.status + ' ' + r.body.slice(0, 300));
  return (JSON.parse(r.body).rows || []).map((row) => ({
    d: (row.dimensionValues || []).map((v) => v.value),
    m: row.metricValues.map((v) => Number(v.value)),
  }));
}

(async () => {
  const tok = await token();
  const range = [{ startDate: START, endDate: END }];

  const prop = await req({ method: 'GET', hostname: 'analyticsadmin.googleapis.com', path: `/v1beta/properties/${PROPERTY}`,
    headers: { Authorization: 'Bearer ' + tok } });
  if (prop.status === 200) {
    const p = JSON.parse(prop.body);
    console.log(`GA4 property ${PROPERTY}: timeZone=${p.timeZone} currency=${p.currencyCode}  range ${START} .. ${END}`);
  }

  const daily = await report(tok, { dateRanges: range, dimensions: [{ name: 'date' }],
    metrics: [{ name: 'totalAdRevenue' }, { name: 'purchaseRevenue' }, { name: 'activeUsers' }, { name: 'newUsers' }, { name: 'sessions' }],
    dimensionFilter: HUMANS, orderBys: [{ dimension: { dimensionName: 'date' } }], keepEmptyRows: true, limit: 1000 });
  console.log('\ndate | ad$ | IAP$ | players | new | sessions | ad$ per player');
  let adSum = 0, iapSum = 0;
  for (const r of daily) {
    const [ad, iap, dau, nu, ses] = r.m;
    adSum += ad; iapSum += iap;
    console.log(`${r.d[0]} | ${ad.toFixed(3)} | ${iap.toFixed(2)} | ${dau} | ${nu} | ${ses} | ${dau ? (ad / dau).toFixed(4) : '-'}`);
  }
  console.log(`TOTAL | ad $${adSum.toFixed(3)} | IAP $${iapSum.toFixed(2)} | ${daily.length} days`);

  console.log('\n7-day blocks (from the end): from-to | ad$ | ad$/day | avg players');
  for (let end = daily.length; end > 0; end -= 7) {
    const s = Math.max(0, end - 7);
    const part = daily.slice(s, end);
    const ad = part.reduce((a, r) => a + r.m[0], 0);
    const dau = part.reduce((a, r) => a + r.m[2], 0) / part.length;
    console.log(`${part[0].d[0]}-${part[part.length - 1].d[0]} (${part.length}d) | ${ad.toFixed(3)} | ${(ad / part.length).toFixed(3)} | ${dau.toFixed(1)}`);
  }

  const geo = await report(tok, { dateRanges: range, dimensions: [{ name: 'date' }, { name: 'countryId' }],
    metrics: [{ name: 'totalAdRevenue' }, { name: 'activeUsers' }, { name: 'newUsers' }], dimensionFilter: HUMANS, limit: 10000 });
  const tiers = {};
  for (const r of geo) {
    const t = tierOf(r.d[1]);
    tiers[t] = tiers[t] || { ad: 0, pd: 0, nu: 0 };
    tiers[t].ad += r.m[0]; tiers[t].pd += r.m[1]; tiers[t].nu += r.m[2];
  }
  const days = Math.max(1, daily.length);
  console.log('\ntier | ad$ | player-days | avg players/day | new/day | ad$ per player-day');
  for (const t of ['Tier-1', 'India', 'Rest']) {
    const v = tiers[t] || { ad: 0, pd: 0, nu: 0 };
    console.log(`${t} | ${v.ad.toFixed(3)} | ${v.pd} | ${(v.pd / days).toFixed(1)} | ${(v.nu / days).toFixed(2)} | ${v.pd ? (v.ad / v.pd).toFixed(4) : '-'}`);
  }

  const fmtRev = await report(tok, { dateRanges: range, dimensions: [{ name: 'adFormat' }, { name: 'countryId' }],
    metrics: [{ name: 'totalAdRevenue' }], dimensionFilter: HUMANS, limit: 5000 });
  let fmtImp = [];
  try {
    fmtImp = await report(tok, { dateRanges: range, dimensions: [{ name: 'adFormat' }, { name: 'countryId' }],
      metrics: [{ name: 'publisherAdImpressions' }], dimensionFilter: HUMANS, limit: 5000 });
  } catch (e) {
    console.log('(impressions not available: ' + e.message.slice(0, 120) + ')');
  }
  const agg = {};
  const add = (fmt, t, k, v) => {
    const key = `${fmt.toLowerCase()}|${t}`;
    agg[key] = agg[key] || { rev: 0, imp: 0 };
    agg[key][k] += v;
  };
  for (const r of fmtRev) add(r.d[0], tierOf(r.d[1]), 'rev', r.m[0]);
  for (const r of fmtImp) add(r.d[0], tierOf(r.d[1]), 'imp', r.m[0]);
  console.log('\nformat | tier | ad$ | impressions | eCPM$ | impressions per player-day');
  for (const key of Object.keys(agg).sort()) {
    const [fmt, t] = key.split('|');
    const v = agg[key];
    if (!v.rev && !v.imp) continue;
    const pd = (tiers[t] || {}).pd || 0;
    console.log(`${fmt} | ${t} | ${v.rev.toFixed(3)} | ${v.imp} | ${v.imp ? (v.rev / v.imp * 1000).toFixed(2) : '-'} | ${pd ? (v.imp / pd).toFixed(2) : '-'}`);
  }
})().catch((e) => {
  console.error('FAILED', e.message);
  process.exit(1);
});
