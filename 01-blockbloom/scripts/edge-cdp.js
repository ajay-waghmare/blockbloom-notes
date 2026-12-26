#!/usr/bin/env node
/*
 * Minimal driver for a Chromium browser (Edge or Chrome) started with --remote-debugging-port (default 9333) and a
 * separate --user-data-dir, after the owner has signed in by hand. Used to READ console pages (AdMob, Play Console,
 * Google Ads, Firebase) that have no service-account API. Needs: npm i ws. Never use it to change console settings.
 * Written by Claude, 26 Dec 2026 (journal/2026-12-26.md).
 *
 *   node edge.js tabs
 *   node edge.js new <url> [--window]          open a tab (or a new window); prints its id
 *   node edge.js goto <tab> <url> [settleMs]   navigate and wait until the page text stops changing
 *   node edge.js text <tab> [maxChars] [--deep]  visible text of the page (--deep also walks shadow roots)
 *   node edge.js eval <tab> <js | @file.js>    evaluate JS (may return a promise); prints the JSON result
 *   node edge.js shot <tab> <out.jpg> [--full] [--scale 0.7]
 *   node edge.js find <tab> <text> [--exact]   list visible elements with that text (index, tag, x, y, w, h)
 *   node edge.js clicktext <tab> <text> [n] [--exact]   click the n-th (default 0) visible element with that text
 *   node edge.js click <tab> <x> <y>           click at viewport coordinates (CSS px)
 *   node edge.js type <tab> <text>             type into the focused field
 *   node edge.js key <tab> <Enter|Escape|Tab|Backspace|ArrowDown|ArrowUp|...>
 *   node edge.js scroll <tab> <dy> [x y]       mouse-wheel scroll at a point (default: page centre)
 *   node edge.js wait <tab> [ms]               wait until the page text stops changing (max ms, default 15000)
 *   node edge.js dl <tab> <dir> <text> [n] [--exact] [--timeout 60000]   click an element and save the download into <dir>
 *   node edge.js close <tab>
 *
 * <tab> = the start of a tab id, or a substring of its URL.
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');
const PORT = Number(process.env.EDGE_PORT || 9333);

const args = process.argv.slice(2);
const flags = {};
const pos = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--full' || a === '--deep' || a === '--exact' || a === '--window') flags[a.slice(2)] = true;
  else if (a === '--scale' || a === '--timeout') flags[a.slice(2)] = args[++i];
  else pos.push(a);
}
const [cmd, ...rest] = pos;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function httpJSON(p, method = 'GET') {
  return new Promise((resolve, reject) => {
    const r = http.request({ host: '127.0.0.1', port: PORT, path: p, method }, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { resolve(d); } });
    });
    r.on('error', reject);
    r.end();
  });
}
const pages = async () => (await httpJSON('/json/list')).filter((t) => t.type === 'page');
async function resolveTab(key) {
  const ts = await pages();
  const t = ts.find((x) => x.id.toLowerCase().startsWith(String(key).toLowerCase())) || ts.find((x) => x.url.includes(key));
  if (!t) throw new Error('no tab matches "' + key + '". Open tabs: ' + ts.map((x) => x.id.slice(0, 8) + ' ' + x.url.slice(0, 60)).join(' | '));
  return t;
}

class CDP {
  constructor(wsUrl) {
    this.id = 0; this.pending = new Map(); this.listeners = [];
    this.ws = new WebSocket(wsUrl, { perMessageDeflate: false, maxPayload: 512 * 1024 * 1024 });
    this.ready = new Promise((res, rej) => { this.ws.once('open', res); this.ws.once('error', rej); });
    this.ws.on('message', (m) => {
      const msg = JSON.parse(m.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message + (msg.error.data ? ' ' + msg.error.data : ''))); else resolve(msg.result);
      } else if (msg.method) {
        for (const l of this.listeners.slice()) l(msg);
      }
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
      setTimeout(() => { if (this.pending.has(id)) { this.pending.delete(id); reject(new Error('CDP timeout: ' + method)); } }, 90000);
    });
  }
  waitFor(pred, timeout = 30000) {
    return new Promise((resolve) => {
      const l = (msg) => { if (pred(msg)) { done(msg); } };
      const done = (v) => { this.listeners = this.listeners.filter((x) => x !== l); clearTimeout(t); resolve(v); };
      const t = setTimeout(() => done(null), timeout);
      this.listeners.push(l);
    });
  }
  close() { try { this.ws.close(); } catch (e) { /* ignore */ } }
}
async function attach(key) {
  const t = await resolveTab(key);
  const c = new CDP(t.webSocketDebuggerUrl);
  await c.ready;
  return { c, t };
}
async function evalJS(c, expression) {
  const r = await c.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error('JS error: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text));
  return r.result.value;
}
async function settle(c, maxMs = 15000) {
  let last = -1; let stable = 0; const start = Date.now();
  while (Date.now() - start < maxMs) {
    let len = 0;
    try { len = await evalJS(c, 'document.body ? document.body.innerText.length : 0'); } catch (e) { len = -2; }
    if (len === last && len > 0) { stable += 1; if (stable >= 4) return len; } else { stable = 0; last = len; }
    await sleep(500);
  }
  return last;
}
const DEEP_TEXT = `(() => { const out = []; const walk = (n) => { if (n.nodeType === 3) { const t = n.nodeValue.replace(/\\s+/g, ' ').trim(); if (t) out.push(t); return; }
  if (n.nodeType !== 1 && n.nodeType !== 11) return; if (n.nodeType === 1) { const tag = n.tagName; if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEMPLATE') return;
  const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden') return; if (n.shadowRoot) walk(n.shadowRoot); }
  for (const ch of n.childNodes) walk(ch); if (n.nodeType === 1) { const d = getComputedStyle(n).display; if (d === 'block' || d === 'flex' || d === 'grid' || d === 'table-row' || d === 'list-item') out.push('\\n'); } };
  walk(document.body); return out.join(' ').replace(/ ?\\n ?/g, '\\n').replace(/\\n+/g, '\\n'); })()`;
const finder = (text, exact) => `(() => { const want = ${JSON.stringify(text)}.toLowerCase(); const exact = ${exact ? 'true' : 'false'}; const res = [];
  const ownText = (el) => { let s = ''; for (const ch of el.childNodes) if (ch.nodeType === 3) s += ch.nodeValue; return s.replace(/\\s+/g, ' ').trim(); };
  const visit = (root) => { const all = root.querySelectorAll('*'); for (const el of all) { if (el.shadowRoot) visit(el.shadowRoot);
    const cand = [ownText(el), el.getAttribute && (el.getAttribute('aria-label') || ''), el.tagName === 'INPUT' ? (el.value || el.placeholder || '') : ''];
    const hit = cand.some((s) => { s = (s || '').toLowerCase(); return s && (exact ? s === want : s.includes(want)); }); if (!hit) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    res.push({ el, tag: el.tagName.toLowerCase(), text: (cand.find((s) => s) || '').slice(0, 80) }); } };
  visit(document); window.__bbFound = res.map((r) => r.el);
  return res.map((r, i) => { const b = r.el.getBoundingClientRect(); return { i, tag: r.tag, text: r.text, x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2), w: Math.round(b.width), h: Math.round(b.height), inView: b.top >= 0 && b.bottom <= innerHeight }; }); })()`;
async function clickAt(c, x, y) {
  await c.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await c.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await c.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
}
async function clickText(c, text, n, exact) {
  const found = await evalJS(c, finder(text, exact));
  if (!found.length) throw new Error('no visible element with text "' + text + '"');
  const idx = Number(n || 0);
  if (!found[idx]) throw new Error('only ' + found.length + ' matches for "' + text + '"');
  const b = await evalJS(c, `(() => { const el = window.__bbFound[${idx}]; el.scrollIntoView({ block: 'center', inline: 'center' }); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  await sleep(250);
  await clickAt(c, b.x, b.y);
  return found[idx];
}
const KEYS = { Enter: 13, Escape: 27, Tab: 9, Backspace: 8, Delete: 46, ArrowDown: 40, ArrowUp: 38, ArrowLeft: 37, ArrowRight: 39, PageDown: 34, PageUp: 33, End: 35, Home: 36, Space: 32 };

(async () => {
  if (cmd === 'tabs') {
    for (const t of await pages()) console.log(t.id.slice(0, 8) + '\t' + t.url.slice(0, 140) + '\t' + (t.title || '').slice(0, 60));
    return;
  }
  if (cmd === 'new') {
    const ver = await httpJSON('/json/version');
    const b = new CDP(ver.webSocketDebuggerUrl); await b.ready;
    const r = await b.send('Target.createTarget', { url: rest[0] || 'about:blank', newWindow: !!flags.window });
    console.log(r.targetId.slice(0, 8)); b.close(); return;
  }
  if (cmd === 'close') { const t = await resolveTab(rest[0]); await httpJSON('/json/close/' + t.id); console.log('closed'); return; }

  const { c, t } = await attach(rest[0]);
  try {
    if (cmd === 'goto') {
      await c.send('Page.enable');
      const loaded = c.waitFor((m) => m.method === 'Page.loadEventFired', 30000);
      await c.send('Page.navigate', { url: rest[1] });
      await loaded;
      await settle(c, Number(rest[2] || 15000));
      console.log(await evalJS(c, 'location.href + " | " + document.title'));
    } else if (cmd === 'wait') {
      const len = await settle(c, Number(rest[1] || 15000));
      console.log('settled, text length ' + len + ' | ' + await evalJS(c, 'location.href'));
    } else if (cmd === 'text') {
      const max = Number(rest[1] || 20000);
      const txt = await evalJS(c, flags.deep ? DEEP_TEXT : 'document.body.innerText');
      console.log(String(txt).replace(/\n{3,}/g, '\n\n').slice(0, max));
    } else if (cmd === 'eval') {
      let js = rest.slice(1).join(' ');
      if (js.startsWith('@')) js = fs.readFileSync(js.slice(1), 'utf8');
      const v = await evalJS(c, js);
      console.log(typeof v === 'string' ? v : JSON.stringify(v, null, 1));
    } else if (cmd === 'shot') {
      await c.send('Page.bringToFront');
      const p = { format: 'jpeg', quality: 72 };
      const scale = Number(flags.scale || 1);
      if (flags.full) {
        const m = await c.send('Page.getLayoutMetrics');
        const s = m.cssContentSize || m.contentSize;
        p.captureBeyondViewport = true;
        p.clip = { x: 0, y: 0, width: Math.min(s.width, 2400), height: Math.min(s.height, 9000), scale };
      } else if (scale !== 1) {
        const v = await evalJS(c, '({ w: innerWidth, h: innerHeight })');
        p.clip = { x: 0, y: 0, width: v.w, height: v.h, scale };
      }
      const r = await c.send('Page.captureScreenshot', p);
      fs.writeFileSync(rest[1], Buffer.from(r.data, 'base64'));
      console.log('saved ' + rest[1] + ' (' + fs.statSync(rest[1]).size + ' bytes) viewport ' + JSON.stringify(await evalJS(c, '({ w: innerWidth, h: innerHeight, scrollY: Math.round(scrollY), dpr: devicePixelRatio })')));
    } else if (cmd === 'find') {
      const found = await evalJS(c, finder(rest[1], flags.exact));
      for (const f of found.slice(0, 40)) console.log([f.i, f.tag, f.x, f.y, f.w + 'x' + f.h, f.inView ? 'in-view' : 'off-view', f.text].join('\t'));
      console.log('# ' + found.length + ' match(es)');
    } else if (cmd === 'clicktext') {
      const f = await clickText(c, rest[1], rest[2], flags.exact);
      await sleep(800);
      console.log('clicked <' + f.tag + '> "' + f.text + '"');
    } else if (cmd === 'click') {
      await clickAt(c, Number(rest[1]), Number(rest[2]));
      await sleep(600);
      console.log('clicked ' + rest[1] + ',' + rest[2]);
    } else if (cmd === 'type') {
      await c.send('Input.insertText', { text: rest.slice(1).join(' ') });
      console.log('typed');
    } else if (cmd === 'key') {
      const k = rest[1]; const code = KEYS[k];
      if (!code) throw new Error('unknown key ' + k);
      await c.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: k, code: k, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code });
      await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code });
      console.log('key ' + k);
    } else if (cmd === 'scroll') {
      const v = await evalJS(c, '({ w: innerWidth, h: innerHeight })');
      const x = Number(rest[2] || v.w / 2); const y = Number(rest[3] || v.h / 2);
      await c.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY: Number(rest[1]) });
      await sleep(700);
      console.log('scrolled ' + rest[1]);
    } else if (cmd === 'win') {
      const ver = await httpJSON('/json/version');
      const b = new CDP(ver.webSocketDebuggerUrl); await b.ready;
      const w = await b.send('Browser.getWindowForTarget', { targetId: t.id });
      const want = rest[1] || 'max';
      if (want === 'max') {
        await b.send('Browser.setWindowBounds', { windowId: w.windowId, bounds: { windowState: 'normal' } });
        await b.send('Browser.setWindowBounds', { windowId: w.windowId, bounds: { windowState: 'maximized' } });
      } else {
        const [ww, hh] = want.split('x').map(Number);
        await b.send('Browser.setWindowBounds', { windowId: w.windowId, bounds: { windowState: 'normal' } });
        await b.send('Browser.setWindowBounds', { windowId: w.windowId, bounds: { left: 0, top: 0, width: ww, height: hh } });
      }
      await sleep(800);
      console.log('window ' + want + ' -> viewport ' + JSON.stringify(await evalJS(c, '({ w: innerWidth, h: innerHeight })')));
      b.close();
    } else if (cmd === 'table') {
      // Extract every table-like structure (HTML tables and ARIA grids, including inside shadow roots) as TSV.
      const js = `(() => { const out = []; const clean = (x) => (x.innerText || x.textContent || '').replace(/\\s+/g, ' ').trim();
        const roots = [document]; const all = (sel) => { const r = []; const visit = (root) => { for (const el of root.querySelectorAll('*')) { if (el.matches(sel)) r.push(el); if (el.shadowRoot) visit(el.shadowRoot); } }; visit(document); return r; };
        const rows = all('tr, [role="row"]');
        for (const row of rows) { const cells = [...row.querySelectorAll('th, td, [role="columnheader"], [role="gridcell"], [role="cell"], [role="rowheader"]')].filter((c) => c.closest('tr, [role="row"]') === row);
          if (!cells.length) continue; const line = cells.map(clean).join('\\t'); if (line.replace(/\\t/g, '').trim()) out.push(line); }
        return out.join('\\n'); })()`;
      const v = await evalJS(c, js);
      console.log(String(v).slice(0, Number(rest[1] || 60000)));
    } else if (cmd === 'dl') {
      const dir = path.resolve(rest[1]);
      fs.mkdirSync(dir, { recursive: true });
      const before = new Set(fs.readdirSync(dir));
      const ver = await httpJSON('/json/version');
      const b = new CDP(ver.webSocketDebuggerUrl); await b.ready;
      await b.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir, eventsEnabled: true });
      const done = b.waitFor((m) => m.method === 'Browser.downloadProgress' && (m.params.state === 'completed' || m.params.state === 'canceled'), Number(flags.timeout || 60000));
      const f = await clickText(c, rest[2], rest[3], flags.exact);
      console.log('clicked <' + f.tag + '> "' + f.text + '", waiting for the download...');
      const ev = await done;
      await sleep(500);
      const fresh = fs.readdirSync(dir).filter((x) => !before.has(x));
      console.log(ev ? 'download ' + ev.params.state : 'no download event before the timeout');
      for (const x of fresh) console.log('file: ' + path.join(dir, x) + ' (' + fs.statSync(path.join(dir, x)).size + ' bytes)');
      b.close();
    } else {
      throw new Error('unknown command ' + cmd);
    }
  } finally { c.close(); }
})().then(() => process.exit(0)).catch((e) => { console.error('FAILED ' + e.message); process.exit(1); });
