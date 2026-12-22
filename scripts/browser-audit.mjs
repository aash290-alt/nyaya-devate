import http from 'node:http';
import net from 'node:net';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = process.cwd();
const PREVIEW_PORT = 4179;
const DEBUG_PORT = 9233;
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}/`;

const TABS = [
  'home',
  'tools',
  'wizards',
  'kits',
  'guides',
  'study',
  'glossary',
  'vault',
  'legal'
];

const VIEWPORTS = [
  { name: 'Desktop-1440', width: 1440, height: 900, mobile: false },
  { name: 'Laptop-1280', width: 1280, height: 720, mobile: false },
  { name: 'Tablet-768', width: 768, height: 1024, mobile: false },
  { name: 'Mobile-390', width: 390, height: 844, mobile: true },
  { name: 'Mobile-360', width: 360, height: 800, mobile: true }
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForAppReady(cdp, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const ready = await cdp.evalJs(`(() => {
      const btnCount = document.querySelectorAll('header button, nav button').length;
      const textLen = (document.body?.innerText || '').trim().length;
      return btnCount >= 3 && textLen >= 80;
    })()`);
    if (ready) {
      await sleep(250);
      return;
    }
    await sleep(150);
  }
}

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function httpGetText(url) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ status: res.statusCode ?? 0, body: data }));
    });
    req.on('error', reject);
    req.setTimeout(4000, () => req.destroy(new Error('HTTP timeout')));
  });
}

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await httpGetText(url);
      if (res.status >= 200 && res.status < 500) return res.body;
    } catch {
      // retry
    }
    await sleep(250);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class SimpleCdpClient {
  constructor(wsUrl) {
    this.wsUrl = new URL(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.buffer = Buffer.alloc(0);
    this.fragOpcode = 0;
    this.fragChunks = [];
    this.socket = null;
  }

  connect() {
    return new Promise((resolve, reject) => {
      const key = crypto.randomBytes(16).toString('base64');
      const socket = net.createConnection({
        host: this.wsUrl.hostname,
        port: Number(this.wsUrl.port)
      });
      this.socket = socket;

      let upgraded = false;
      let headerBuf = Buffer.alloc(0);

      socket.on('connect', () => {
        const req = [
          `GET ${this.wsUrl.pathname}${this.wsUrl.search} HTTP/1.1`,
          `Host: ${this.wsUrl.host}`,
          'Upgrade: websocket',
          'Connection: Upgrade',
          `Sec-WebSocket-Key: ${key}`,
          'Sec-WebSocket-Version: 13',
          '\r\n'
        ].join('\r\n');
        socket.write(req);
      });

      socket.on('data', (chunk) => {
        if (!upgraded) {
          headerBuf = Buffer.concat([headerBuf, chunk]);
          const sep = headerBuf.indexOf('\r\n\r\n');
          if (sep === -1) return;
          const headStr = headerBuf.subarray(0, sep).toString('utf8');
          if (!headStr.includes(' 101 ')) {
            reject(new Error(`WebSocket upgrade failed: ${headStr.split('\r\n')[0]}`));
            return;
          }
          upgraded = true;
          const rest = headerBuf.subarray(sep + 4);
          if (rest.length > 0) this._onWsData(rest);
          resolve();
        } else {
          this._onWsData(chunk);
        }
      });

      socket.on('error', (err) => {
        if (!upgraded) reject(err);
      });
    });
  }

  _sendFrame(opcode, payloadBuf) {
    const mask = crypto.randomBytes(4);
    const len = payloadBuf.length;
    let header;
    if (len < 126) {
      header = Buffer.alloc(2);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | len;
    } else if (len < 65536) {
      header = Buffer.alloc(4);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | 127;
      header.writeBigUInt64BE(BigInt(len), 2);
    }
    const masked = Buffer.allocUnsafe(len);
    for (let i = 0; i < len; i++) {
      masked[i] = payloadBuf[i] ^ mask[i & 3];
    }
    this.socket.write(Buffer.concat([header, mask, masked]));
  }

  _onWsData(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    while (this.buffer.length >= 2) {
      const b0 = this.buffer[0];
      const b1 = this.buffer[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let offset = 2;

      if (len === 126) {
        if (this.buffer.length < 4) return;
        len = this.buffer.readUInt16BE(2);
        offset = 4;
      } else if (len === 127) {
        if (this.buffer.length < 10) return;
        len = Number(this.buffer.readBigUInt64BE(2));
        offset = 10;
      }

      const maskLen = masked ? 4 : 0;
      if (this.buffer.length < offset + maskLen + len) return;

      let payload = this.buffer.subarray(offset + maskLen, offset + maskLen + len);
      if (masked) {
        const maskKey = this.buffer.subarray(offset, offset + 4);
        const unmasked = Buffer.allocUnsafe(len);
        for (let i = 0; i < len; i++) unmasked[i] = payload[i] ^ maskKey[i & 3];
        payload = unmasked;
      }
      this.buffer = this.buffer.subarray(offset + maskLen + len);

      if (opcode === 0x9) {
        this._sendFrame(0x0a, payload);
      } else if (opcode === 0x8) {
        this.socket.end();
        return;
      } else if (opcode === 0x1 || opcode === 0x0) {
        if (opcode === 0x1) {
          this.fragOpcode = 1;
          this.fragChunks = [payload];
        } else if (this.fragOpcode === 1) {
          this.fragChunks.push(payload);
        }
        if (fin && this.fragOpcode === 1) {
          const fullText = Buffer.concat(this.fragChunks).toString('utf8');
          this.fragOpcode = 0;
          this.fragChunks = [];
          this._handleMessage(fullText);
        }
      }
    }
  }

  _handleMessage(text) {
    let msg;
    try {
      msg = JSON.parse(text);
    } catch {
      return;
    }
    if (msg.id && this.pending.has(msg.id)) {
      const { resolve, reject } = this.pending.get(msg.id);
      this.pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resolve(msg.result);
    } else if (msg.method && this.listeners.has(msg.method)) {
      for (const fn of this.listeners.get(msg.method)) fn(msg.params);
    }
  }

  on(event, fn) {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event).push(fn);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this._sendFrame(0x1, Buffer.from(JSON.stringify({ id, method, params }), 'utf8'));
    });
  }

  async evalJs(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res?.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || 'JS eval exception');
    }
    return res?.result?.value;
  }

  close() {
    try {
      this.socket?.end();
    } catch {
      // ignore
    }
  }
}

const AUDIT_DOM_SCRIPT = `(() => {
  const vw = window.innerWidth;
  const sw = document.documentElement.scrollWidth;
  const overflowPx = Math.max(0, sw - vw);
  const offenders = [];

  if (overflowPx > 1) {
    const all = document.querySelectorAll('body *');
    for (const el of all) {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') continue;
      let p = el;
      let insideScroll = false;
      while (p && p !== document.body) {
        const ox = getComputedStyle(p).overflowX;
        if (ox === 'auto' || ox === 'scroll' || ox === 'hidden') {
          insideScroll = true;
          break;
        }
        p = p.parentElement;
      }
      if (insideScroll) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.right > vw + 2) {
        const cls = typeof el.className === 'string' ? el.className.split(' ').slice(0, 3).join('.') : '';
        offenders.push(el.tagName.toLowerCase() + (cls ? '.' + cls : '') + ' (right=' + Math.round(r.right) + 'px)');
        if (offenders.length >= 5) break;
      }
    }
  }

  const header = document.querySelector('header');
  const headerRect = header ? header.getBoundingClientRect() : null;
  const headerHeight = headerRect ? Math.round(headerRect.height) : 0;
  const headerOverflow = header ? Math.max(0, header.scrollWidth - header.clientWidth) : 0;

  const brokenImages = [];
  for (const img of document.querySelectorAll('img')) {
    const st = getComputedStyle(img);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    if (!img.complete || img.naturalWidth === 0) {
      brokenImages.push(img.getAttribute('src') || img.alt || 'img');
    }
  }

  const text = document.body.innerText || '';
  const stalePatterns = [
    'kslsa.kar.nic.in',
    'indiacode.nic.in',
    '3 ದಾಖಲೆ Wizards',
    '3 Document Wizards',
    '5 ಉಚಿತ ಕಾನೂನು ಸಾಧನಗಳು',
    '.nyayavault v3',
    'Study Hub v2',
    'Study Hub V2'
  ];
  const staleHits = stalePatterns.filter((p) => text.includes(p));

  return {
    vw,
    sw,
    overflowPx,
    offenders,
    headerHeight,
    headerOverflow,
    brokenImages,
    textLen: text.trim().length,
    staleHits
  };
})()`;

async function run() {
  const browserExe = findBrowserExecutable();
  if (!browserExe) {
    console.error('[FAIL] Neither Microsoft Edge nor Chrome found on this system.');
    process.exitCode = 1;
    return;
  }

  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!fs.existsSync(path.join(ROOT, 'dist', 'index.html'))) {
    console.error('[FAIL] dist/index.html missing. Run npm run build first.');
    process.exitCode = 1;
    return;
  }

  const phase4eActive = fs.existsSync(path.join(ROOT, 'src', 'data', 'studyPracticeData.ts'));
  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'nyaya-audit-'));
  let previewProc = null;
  let browserProc = null;
  let cdp = null;

  const issues = [];
  const consoleErrors = [];
  const pageExceptions = [];
  let totalChecks = 0;

  try {
    previewProc = spawn(
      process.execPath,
      [viteBin, 'preview', '--port', String(PREVIEW_PORT), '--strictPort', '--host', '127.0.0.1'],
      { cwd: ROOT, stdio: 'ignore' }
    );
    await waitForHttp(BASE_URL, 15000);

    browserProc = spawn(
      browserExe,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        `--remote-debugging-port=${DEBUG_PORT}`,
        `--user-data-dir=${tmpProfile}`,
        'about:blank'
      ],
      { stdio: 'ignore' }
    );

    const targetsJson = await waitForHttp(`http://127.0.0.1:${DEBUG_PORT}/json/list`, 15000);
    const targets = JSON.parse(targetsJson);
    const pageTarget = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    if (!pageTarget) throw new Error('Could not acquire headless browser page target.');

    cdp = new SimpleCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');

    let currentContext = 'boot';
    cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const msg = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        consoleErrors.push(`[${currentContext}] ${msg}`);
      }
    });
    cdp.on('Runtime.exceptionThrown', (params) => {
      const desc =
        params?.exceptionDetails?.exception?.description ||
        params?.exceptionDetails?.text ||
        'Unknown exception';
      pageExceptions.push(`[${currentContext}] ${desc}`);
    });
    cdp.on('Log.entryAdded', (params) => {
      if (params?.entry?.level === 'error') {
        consoleErrors.push(`[${currentContext}] (Log) ${params.entry.text}`);
      }
    });

    console.log('==================================================================');
    console.log('  NYAYA DEVATE — AUTOMATED BROWSER AUDIT (DESKTOP + MOBILE)');
    console.log(`  Phase 4E Applied : ${phase4eActive ? 'YES' : 'NO (Phase 4D state)'}`);
    console.log('==================================================================');

    for (const vp of VIEWPORTS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile
      });

      currentContext = `${vp.name}/load`;
      await cdp.send('Page.navigate', { url: BASE_URL });
      await waitForAppReady(cdp);

      let vpIssues = 0;

      for (let tIdx = 0; tIdx < TABS.length; tIdx++) {
        const tabName = TABS[tIdx];
        currentContext = `${vp.name}/${tabName}`;
        await cdp.evalJs(`(() => {
          const btns = document.querySelectorAll('header nav button');
          if (btns[${tIdx}]) btns[${tIdx}].click();
          window.scrollTo(0, 0);
        })()`);
        await sleep(220);

        const m = await cdp.evalJs(AUDIT_DOM_SCRIPT);
        totalChecks++;

        const tabProblems = [];
        if (m.overflowPx > 1) {
          tabProblems.push(`Horizontal overflow +${m.overflowPx}px (${m.offenders.join(', ') || 'check CSS'})`);
        }
        if (m.headerOverflow > 2) {
          tabProblems.push(`Header overflow +${m.headerOverflow}px`);
        }
        if (m.headerHeight > 90) {
          tabProblems.push(`Tall/wrapped header (${m.headerHeight}px)`);
        }
        if (m.brokenImages.length > 0) {
          tabProblems.push(`Broken images: ${m.brokenImages.join(', ')}`);
        }
        if (m.textLen < 40) {
          tabProblems.push(`Empty/blank screen (textLen=${m.textLen})`);
        }
        if (m.staleHits.length > 0) {
          tabProblems.push(`Stale text found: ${m.staleHits.join(', ')}`);
        }

        if (tabProblems.length > 0) {
          vpIssues += tabProblems.length;
          issues.push(`${vp.name} | ${tabName} -> ${tabProblems.join(' ; ')}`);
        }
      }

      const statusTag = vpIssues === 0 ? 'PASS' : `WARN (${vpIssues})`;
      console.log(`  [${statusTag.padEnd(9)}] ${vp.name.padEnd(13)} — 9/9 tabs checked`);
    }

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await cdp.send('Page.navigate', { url: BASE_URL });
    await waitForAppReady(cdp);

    const deepChecks = [
      { tabIdx: 1, name: 'Tools (01-06)', selector: 'main section button, main .surface-panel button' },
      { tabIdx: 2, name: 'Wizards (01-11)', selector: 'main .surface-panel button' },
      { tabIdx: 3, name: 'Kits (01-04)', selector: 'main .surface-panel button' },
      { tabIdx: 5, name: 'Study Hub (sub-tabs)', selector: 'main section > div:first-child button' }
    ];

    let deepClicks = 0;
    for (const dc of deepChecks) {
      currentContext = `Deep/${dc.name}`;
      await cdp.evalJs(`document.querySelectorAll('header nav button')[${dc.tabIdx}]?.click()`);
      await sleep(250);
      const clickedCount = await cdp.evalJs(`(() => {
        const btns = Array.from(document.querySelectorAll('${dc.selector}')).filter(
          (b) => b.offsetParent !== null && !b.disabled && !b.textContent?.includes('ಡೌನ್‌ಲೋಡ್') && !b.textContent?.includes('ಪ್ರಿಂಟ್') && !b.textContent?.includes('Print')
        );
        let n = 0;
        for (const b of btns.slice(0, 12)) {
          b.click();
          n++;
        }
        return n;
      })()`);
      await sleep(250);
      const dm = await cdp.evalJs(AUDIT_DOM_SCRIPT);
      deepClicks += clickedCount || 0;
      totalChecks++;
      if (dm.overflowPx > 1 || dm.brokenImages.length > 0 || dm.staleHits.length > 0) {
        issues.push(`Deep/${dc.name} -> overflow=${dm.overflowPx}px brokenImgs=${dm.brokenImages.length} stale=${dm.staleHits.join(',')}`);
      }
    }

    currentContext = 'Deep/Guides+Triage';
    await cdp.evalJs(`document.querySelectorAll('header nav button')[4]?.click()`);
    await sleep(200);
    await cdp.evalJs(`(() => {
      const btn = Array.from(document.querySelectorAll('main button')).find((b) => (b.textContent || '').includes('Triage'));
      if (btn) btn.click();
    })()`);
    await sleep(200);
    const triageM = await cdp.evalJs(AUDIT_DOM_SCRIPT);
    totalChecks++;
    if (triageM.overflowPx > 1) issues.push(`Deep/ForumTriage -> overflow +${triageM.overflowPx}px`);

    currentContext = 'Deep/LightMode+English';
    await cdp.evalJs(`document.querySelectorAll('header nav button')[0]?.click()`);
    await sleep(150);
    await cdp.evalJs(`(() => {
      const hdrBtns = Array.from(document.querySelectorAll('header button'));
      const langBtn = hdrBtns.find((b) => (b.textContent || '').includes('English'));
      const themeBtn = hdrBtns.find((b) => (b.getAttribute('aria-label') || '').includes('ಮೋಡ್') || (b.getAttribute('aria-label') || '').includes('mode'));
      if (themeBtn) themeBtn.click();
      if (langBtn) langBtn.click();
    })()`);
    await sleep(250);
    const enLightM = await cdp.evalJs(AUDIT_DOM_SCRIPT);
    totalChecks++;
    if (enLightM.overflowPx > 1 || enLightM.staleHits.length > 0) {
      issues.push(`Deep/LightMode+English -> overflow=${enLightM.overflowPx}px stale=${enLightM.staleHits.join(',')}`);
    }

    console.log(`  [PASS     ] Deep Sweep    — ${deepClicks} sub-tab clicks + Forum Triage + Light/EN mode`);
    console.log('------------------------------------------------------------------');
    console.log(`  Total Page Audits : ${totalChecks}`);
    console.log(`  Console Errors    : ${consoleErrors.length}`);
    console.log(`  Page Exceptions   : ${pageExceptions.length}`);
    console.log(`  Layout/DOM Issues : ${issues.length}`);
    console.log('==================================================================');

    if (consoleErrors.length > 0) {
      console.log('\n--- CONSOLE ERRORS ---');
      for (const e of consoleErrors) console.log('  * ' + e);
    }
    if (pageExceptions.length > 0) {
      console.log('\n--- UNCAUGHT EXCEPTIONS ---');
      for (const e of pageExceptions) console.log('  * ' + e);
    }
    if (issues.length > 0) {
      console.log('\n--- LAYOUT / DOM / STALE TEXT ISSUES ---');
      for (const i of issues) console.log('  * ' + i);
    }

    if (consoleErrors.length > 0 || pageExceptions.length > 0 || issues.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    cdp?.close();
    try { browserProc?.kill('SIGKILL'); } catch { /* ignore */ }
    try { previewProc?.kill('SIGKILL'); } catch { /* ignore */ }
    await sleep(300);
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch { /* ignore */ }
  }
}

run().catch((err) => {
  console.error('[AUDIT CRASH]', err?.stack || err?.message || err);
  process.exitCode = 1;
});