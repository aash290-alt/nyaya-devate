import http from 'node:http';
import net from 'node:net';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = process.cwd();
const PREVIEW_PORT = 4181;
const DEBUG_PORT = 9235;
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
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
    } catch {}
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
      const socket = net.createConnection({ host: this.wsUrl.hostname, port: Number(this.wsUrl.port) });
      this.socket = socket;
      let upgraded = false;
      let headerBuf = Buffer.alloc(0);
      socket.on('connect', () => {
        socket.write([
          `GET ${this.wsUrl.pathname}${this.wsUrl.search} HTTP/1.1`,
          `Host: ${this.wsUrl.host}`,
          'Upgrade: websocket',
          'Connection: Upgrade',
          `Sec-WebSocket-Key: ${key}`,
          'Sec-WebSocket-Version: 13',
          '\r\n'
        ].join('\r\n'));
      });
      socket.on('data', (chunk) => {
        if (!upgraded) {
          headerBuf = Buffer.concat([headerBuf, chunk]);
          const sep = headerBuf.indexOf('\r\n\r\n');
          if (sep === -1) return;
          if (!headerBuf.subarray(0, sep).toString('utf8').includes(' 101 ')) {
            reject(new Error('WebSocket upgrade failed'));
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
      socket.on('error', (err) => { if (!upgraded) reject(err); });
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
    for (let i = 0; i < len; i++) masked[i] = payloadBuf[i] ^ mask[i & 3];
    this.socket.write(Buffer.concat([header, mask, masked]));
  }
  _onWsData(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    while (this.buffer.length >= 2) {
      const b0 = this.buffer[0], b1 = this.buffer[1];
      const fin = (b0 & 0x80) !== 0, opcode = b0 & 0x0f, masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f, offset = 2;
      if (len === 126) { if (this.buffer.length < 4) return; len = this.buffer.readUInt16BE(2); offset = 4; }
      else if (len === 127) { if (this.buffer.length < 10) return; len = Number(this.buffer.readBigUInt64BE(2)); offset = 10; }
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
      if (opcode === 0x9) this._sendFrame(0x0a, payload);
      else if (opcode === 0x8) { this.socket.end(); return; }
      else if (opcode === 0x1 || opcode === 0x0) {
        if (opcode === 0x1) { this.fragOpcode = 1; this.fragChunks = [payload]; }
        else if (this.fragOpcode === 1) this.fragChunks.push(payload);
        if (fin && this.fragOpcode === 1) {
          const fullText = Buffer.concat(this.fragChunks).toString('utf8');
          this.fragOpcode = 0; this.fragChunks = [];
          this._handleMessage(fullText);
        }
      }
    }
  }
  _handleMessage(text) {
    let msg; try { msg = JSON.parse(text); } catch { return; }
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
    const res = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (res?.exceptionDetails) throw new Error(res.exceptionDetails.text || 'JS eval error');
    return res?.result?.value;
  }
  close() { try { this.socket?.end(); } catch {} }
}

async function run() {
  const browserExe = findBrowserExecutable();
  if (!browserExe) throw new Error('Edge/Chrome not found');
  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'nyaya-pwa-'));

  let previewProc = null, browserProc = null, cdp = null;
  const errors = [];

  try {
    previewProc = spawn(process.execPath, [viteBin, 'preview', '--port', String(PREVIEW_PORT), '--strictPort', '--host', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
    await waitForHttp(BASE_URL, 15000);

    browserProc = spawn(browserExe, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      `--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${tmpProfile}`, 'about:blank'
    ], { stdio: 'ignore' });

    const targets = JSON.parse(await waitForHttp(`http://127.0.0.1:${DEBUG_PORT}/json/list`, 15000));
    const pageTarget = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    cdp = new SimpleCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    let phase = 'slow-3g';
    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') errors.push(`[${phase}] ${(p.args || []).map((a) => a.value ?? a.description ?? '').join(' ')}`);
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      errors.push(`[${phase}] ${p?.exceptionDetails?.text || 'Exception'}`);
    });

    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 400,
      downloadThroughput: 50 * 1024,
      uploadThroughput: 25 * 1024,
      connectionType: 'cellular3g'
    });

    const t0 = Date.now();
    await cdp.send('Page.navigate', { url: BASE_URL });
    await sleep(3500);
    const slow3gMs = Date.now() - t0;

    const swStatus = await cdp.evalJs(`(async () => {
      if (!('serviceWorker' in navigator)) return { supported: false, active: false, cacheCount: 0 };
      const reg = await navigator.serviceWorker.ready;
      const keys = await caches.keys();
      let count = 0;
      for (const k of keys) {
        const c = await caches.open(k);
        count += (await c.keys()).length;
      }
      return { supported: true, active: Boolean(reg.active), cacheCount: count };
    })()`);

    phase = 'offline-reload';
    await cdp.send('Network.emulateNetworkConditions', {
      offline: true,
      latency: 0,
      downloadThroughput: 0,
      uploadThroughput: 0,
      connectionType: 'none'
    });

    await cdp.send('Page.reload', { ignoreCache: false });
    await sleep(1000);

    const offlineHome = await cdp.evalJs(`(() => ({
      textLen: (document.body.innerText || '').trim().length,
      overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      hasDailyFact: (document.body.innerText || '').includes('ಇಂದಿನ ಕಾನೂನು')
    }))()`);

    const flowTabs = [
      { idx: 1, label: 'Tools' },
      { idx: 2, label: 'Wizards' },
      { idx: 4, label: 'Guides' },
      { idx: 5, label: 'Study' },
      { idx: 7, label: 'Vault' }
    ];
    let offlineFlowPass = 0;
    for (const ft of flowTabs) {
      phase = `offline-${ft.label}`;
      await cdp.evalJs(`document.querySelectorAll('header nav button')[${ft.idx}]?.click()`);
      await sleep(250);
      const st = await cdp.evalJs(`(() => ({
        textLen: (document.body.innerText || '').trim().length,
        overflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth)
      }))()`);
      if (st.textLen > 60 && st.overflowPx <= 1) offlineFlowPass++;
      else errors.push(`[${phase}] textLen=${st.textLen} overflow=${st.overflowPx}px`);
    }

    const ok = swStatus.active && swStatus.cacheCount >= 10 && offlineHome.textLen > 100 && offlineFlowPass === flowTabs.length && errors.length === 0;

    console.log('==================================================================');
    console.log('  NYAYA DEVATE — STEP 1.3 PWA RURAL 3G & OFFLINE MOBILE AUDIT');
    console.log('==================================================================');
    console.log(`  Rural Slow 3G Load  : ${slow3gMs} ms (Mobile 390x844)`);
    console.log(`  Service Worker      : ${swStatus.active ? 'ACTIVE' : 'INACTIVE'}`);
    console.log(`  Offline Cached Files: ${swStatus.cacheCount}`);
    console.log(`  Offline Reload Home : ${offlineHome.textLen > 100 ? 'PASS' : 'FAIL'} (Daily Fact: ${offlineHome.hasDailyFact ? 'YES' : 'NO'}, Overflow: ${offlineHome.overflowPx}px)`);
    console.log(`  Offline Mobile Flow : ${offlineFlowPass}/${flowTabs.length} core tabs PASSED`);
    console.log(`  Console/Page Errors : ${errors.length}`);
    console.log('==================================================================');

    if (errors.length > 0) {
      console.log('\n--- OFFLINE AUDIT ERRORS ---');
      for (const e of errors) console.log('  * ' + e);
      process.exitCode = 1;
    } else if (!ok) {
      process.exitCode = 1;
    }
  } finally {
    cdp?.close();
    try { browserProc?.kill('SIGKILL'); } catch {}
    try { previewProc?.kill('SIGKILL'); } catch {}
    await sleep(300);
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch {}
  }
}

run().catch((err) => {
  console.error('[PWA AUDIT CRASH]', err?.message || err);
  process.exitCode = 1;
});