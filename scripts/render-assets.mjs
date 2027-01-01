import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const root = process.cwd();
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9245;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ik-assets-'));

// assets/icon.png is the finished 3D mascot render; the splash images embed it
const jobs = [
  { svg: 'assets/splash.svg', png: 'assets/splash.png', size: 2732 },
  { svg: 'assets/splash-dark.svg', png: 'assets/splash-dark.png', size: 2732 }
];

const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  `--user-data-dir=${userDataDir}`,
  `--remote-debugging-port=${PORT}`,
  'about:blank'
], { stdio: 'ignore' });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function waitDevTools() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find(t => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(120);
  }
  throw new Error('Chrome failed to start');
}

try {
  const wsUrl = await waitDevTools();
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) reject(new Error(m.error.message));
      else resolve(m.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const cid = ++id;
    pending.set(cid, { resolve, reject });
    ws.send(JSON.stringify({ id: cid, method, params }));
  });
  await send('Page.enable');

  for (const job of jobs) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: job.size,
      height: job.size,
      deviceScaleFactor: 1,
      mobile: false
    });
    const fileUrl = 'file://' + encodeURI(path.join(root, job.svg));
    await send('Page.navigate', { url: fileUrl });
    await sleep(300);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(root, job.png), Buffer.from(data, 'base64'));
    console.log(`Rendered ${job.png} (${job.size}x${job.size})`);
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(200);
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
