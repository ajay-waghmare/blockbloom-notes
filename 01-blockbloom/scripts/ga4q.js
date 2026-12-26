#!/usr/bin/env node
/*
 * Block Bloom GA4 query helper (READ-ONLY). Prints a TSV table for one GA4 Data API runReport.
 * Property 555700046, time zone Asia/Calcutta (IST days), currency USD.
 *
 * Usage:
 *   node ga4q.js --dims date,countryId --metrics totalAdRevenue,activeUsers --start 2026-12-13 --end today
 *        [--raw]                      no bot filter (default = "humans" filter, same as tools/lib/ga4-filters.js)
 *        [--events a,b,c]             eventName IN (...)
 *        [--where field=value]        EXACT match, repeatable
 *        [--wherenot field=value]     NOT EXACT match, repeatable
 *        [--in field=a|b|c]           IN list, repeatable
 *        [--contains field=text]      CONTAINS, repeatable
 *        [--order dim1,dim2]          ascending by dimensions (default: the dims in order)
 *        [--desc metricName]          sort descending by a metric instead
 *        [--limit 10000]
 *   node ga4q.js --admin customDimensions | customMetrics | property     list registered custom definitions
 *   node ga4q.js --meta                                                  list every dimension and metric name
 *   node ga4q.js --realtime --dims country,appVersion --metrics activeUsers   last 30 minutes
 *
 * The service-account file path is read from the BB_SA environment variable. Its contents are never printed.
 * Written by Claude, 26 Dec 2026, for the revenue root-cause audit (journal/2026-12-26.md).
 */
'use strict';
const fs = require('fs');
const crypto = require('crypto');
const https = require('https');

const SA_PATH = process.env.BB_SA || '';
const PROPERTY = '555700046';
if (!SA_PATH || !fs.existsSync(SA_PATH)) { console.error('set BB_SA to the path of the read-only service-account JSON (never commit that file)'); process.exit(2); }
const sa = JSON.parse(fs.readFileSync(SA_PATH, 'utf8'));

const argv = process.argv.slice(2);
const opt = { where: [], wherenot: [], in: [], contains: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith('--')) continue;
  const k = a.slice(2);
  if (['raw', 'meta', 'realtime'].includes(k)) { opt[k] = true; continue; }
  const v = argv[++i];
  if (Array.isArray(opt[k])) opt[k].push(v); else opt[k] = v;
}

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

const not = (filter) => ({ notExpression: { filter } });
const HUMANS = [
  not({ fieldName: 'appVersion', stringFilter: { matchType: 'CONTAINS', value: 'debug' } }),
  not({ fieldName: 'deviceModel', stringFilter: { matchType: 'BEGINS_WITH', value: 'sdk_gphone' } }),
  not({ fieldName: 'deviceModel', stringFilter: { matchType: 'EXACT', value: '(not set)' } }),
  not({ fieldName: 'countryId', stringFilter: { matchType: 'EXACT', value: '(not set)' } }),
  not({ fieldName: 'countryId', stringFilter: { matchType: 'EXACT', value: '' } }),
  { notExpression: { andGroup: { expressions: [
    { filter: { fieldName: 'deviceModel', inListFilter: { values: ['IN2025', 'OnePlus8Pro', 'Pixel 6'] } } },
    { filter: { fieldName: 'countryId', stringFilter: { matchType: 'EXACT', value: 'US' } } },
    { filter: { fieldName: 'firstUserSourceMedium', stringFilter: { matchType: 'EXACT', value: '(direct) / (none)' } } },
  ] } } },
];
const REALTIME_HUMANS = [
  not({ fieldName: 'country', stringFilter: { matchType: 'EXACT', value: '(not set)' } }),
  not({ fieldName: 'country', stringFilter: { matchType: 'EXACT', value: '' } }),
  not({ fieldName: 'appVersion', stringFilter: { matchType: 'CONTAINS', value: 'debug' } }),
];
const kv = (s) => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)]; };

(async () => {
  const tok = await token();
  const auth = { Authorization: 'Bearer ' + tok };

  if (opt.admin) {
    const path = opt.admin === 'property' ? `/v1beta/properties/${PROPERTY}`
      : `/v1beta/properties/${PROPERTY}/${opt.admin}?pageSize=200`;
    const r = await req({ method: 'GET', hostname: 'analyticsadmin.googleapis.com', path, headers: auth });
    if (r.status !== 200) throw new Error('admin HTTP ' + r.status + ' ' + r.body.slice(0, 300));
    const j = JSON.parse(r.body);
    const list = j.customDimensions || j.customMetrics;
    if (!list) { console.log(JSON.stringify(j, null, 1)); return; }
    for (const d of list) console.log([d.parameterName, d.scope || d.measurementUnit || '', d.displayName].join('\t'));
    console.log(`# ${list.length} ${opt.admin}`);
    return;
  }
  if (opt.meta) {
    const r = await req({ method: 'GET', hostname: 'analyticsdata.googleapis.com', path: `/v1beta/properties/${PROPERTY}/metadata`, headers: auth });
    if (r.status !== 200) throw new Error('metadata HTTP ' + r.status);
    const j = JSON.parse(r.body);
    console.log('DIMENSIONS\t' + j.dimensions.map((d) => d.apiName).join(' '));
    console.log('METRICS\t' + j.metrics.map((d) => d.apiName).join(' '));
    return;
  }

  const dims = (opt.dims || '').split(',').filter(Boolean);
  const metrics = (opt.metrics || 'activeUsers').split(',').filter(Boolean);
  const exprs = opt.raw ? [] : (opt.realtime ? REALTIME_HUMANS.slice() : HUMANS.slice());
  if (opt.events) exprs.push({ filter: { fieldName: 'eventName', inListFilter: { values: opt.events.split(',') } } });
  for (const w of opt.where) { const [f, v] = kv(w); exprs.push({ filter: { fieldName: f, stringFilter: { matchType: 'EXACT', value: v } } }); }
  for (const w of opt.wherenot) { const [f, v] = kv(w); exprs.push(not({ fieldName: f, stringFilter: { matchType: 'EXACT', value: v } })); }
  for (const w of opt.in) { const [f, v] = kv(w); exprs.push({ filter: { fieldName: f, inListFilter: { values: v.split('|') } } }); }
  for (const w of opt.contains) { const [f, v] = kv(w); exprs.push({ filter: { fieldName: f, stringFilter: { matchType: 'CONTAINS', value: v } } }); }

  const payload = {
    dimensions: dims.map((name) => ({ name })),
    metrics: metrics.map((name) => ({ name })),
    limit: Number(opt.limit || 10000),
  };
  if (exprs.length) payload.dimensionFilter = { andGroup: { expressions: exprs } };
  if (!opt.realtime) {
    payload.dateRanges = [{ startDate: opt.start || '7daysAgo', endDate: opt.end || 'today' }];
    payload.keepEmptyRows = false;
  }
  if (opt.desc) payload.orderBys = [{ metric: { metricName: opt.desc }, desc: true }];
  else payload.orderBys = (opt.order ? opt.order.split(',') : dims).map((d) => ({ dimension: { dimensionName: d } }));

  const body = JSON.stringify(payload);
  const method = opt.realtime ? 'runRealtimeReport' : 'runReport';
  const r = await req({ method: 'POST', hostname: 'analyticsdata.googleapis.com', path: `/v1beta/properties/${PROPERTY}:${method}`,
    headers: { ...auth, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, body);
  if (r.status !== 200) throw new Error(method + ' HTTP ' + r.status + ' ' + r.body.slice(0, 400));
  const j = JSON.parse(r.body);
  const rows = j.rows || [];
  console.log([...dims, ...metrics].join('\t'));
  const tot = metrics.map(() => 0);
  for (const row of rows) {
    const d = (row.dimensionValues || []).map((v) => v.value);
    const m = row.metricValues.map((v) => v.value);
    m.forEach((v, i) => { tot[i] += Number(v) || 0; });
    console.log([...d, ...m.map((v) => (/\./.test(v) ? Number(v).toFixed(4) : v))].join('\t'));
  }
  console.log('# rows=' + rows.length + (j.rowCount && j.rowCount > rows.length ? ' of ' + j.rowCount : '')
    + ' | column sums: ' + metrics.map((n, i) => n + '=' + (Number.isInteger(tot[i]) ? tot[i] : tot[i].toFixed(4))).join(' ')
    + ' (user counts are NOT additive across rows)');
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
