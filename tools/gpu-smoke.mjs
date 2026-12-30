/* GPU GATE — automatyczna bramka smoke-renderu dla The Backrooms ∞.
   Cel: wykryć regresje, których testy stubowe nie widzą:
   (1) błędy kompilacji shaderów (czarny ekran / brakujące passes),
   (2) puste lub jednokolorowe klatki (menu / intro / gameplay),
   (3) błędy strony (pageerror, w tym nieobsłużone odrzucenia pointer-locka).
   Uruchomienie:  cd tools && npm install && npm run smoke
   Artefakty: tools/smoke-out/{menu,intro,gameplay,dragdown}.png + report.json
   Wyjście: exit 0 = PASS, exit 1 = FAIL (szczegóły w report.json i na stdout). */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chromiumPkg from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const chromium = chromiumPkg.default || chromiumPkg;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const OUT = path.join(HERE, 'smoke-out');
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.md': 'text/markdown; charset=utf-8', '.css': 'text/css' };
function startServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      try {
        let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
        if (p === '/') p = '/index.html';
        if (p === '/favicon.ico') { res.writeHead(204); res.end(); return; }
        const fp = path.normalize(path.join(ROOT, p));
        if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); res.end('nf'); return; }
        res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
        fs.createReadStream(fp).pipe(res);
      } catch (e) { res.writeHead(500); res.end(String(e)); }
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

const checks = [];
function check(name, ok, detail) {
  checks.push({ name, ok: !!ok, detail: String(detail) });
  console.log((ok ? '[PASS] ' : '[FAIL] ') + name + ' — ' + detail);
}

/* Statystyki klatki liczone w przeglądarce (dekodowanie PNG przez <img>):
   mean/sd luminancji, udział prawie-czarnych pikseli i sygnatura 24x14 do porównań między klatkami. */
async function frameStats(page, buf) {
  return page.evaluate(async (b64) => {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = 'data:image/png;base64,' + b64; });
    const W = 96, H = 54;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data;
    let sum = 0, sum2 = 0, black = 0; const n = W * H;
    const sig = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const lum = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      sum += lum; sum2 += lum * lum; if (lum < 0.02) black++;
      if (x % 4 === 0 && y % 4 === 0) sig.push(Math.round(lum * 500) / 500);
    }
    const mean = sum / n;
    return { mean: +mean.toFixed(4), sd: +Math.sqrt(Math.max(0, sum2 / n - mean * mean)).toFixed(4), blackFrac: +(black / n).toFixed(3), sig };
  }, buf.toString('base64'));
}
function mad(a, b) {
  if (!a || !b || a.length !== b.length || !a.length) return 0;
  let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]);
  return s / a.length;
}

const { srv, port } = await startServer();
const url = 'http://127.0.0.1:' + port + '/index.html';
const consoleErrors = [], pageErrors = [], consoleLog = [];
let browser = null;
const t0 = Date.now();
try {
  const exe = await chromium.executablePath();
  const env = { ...process.env };
  if (fs.existsSync('/tmp/al2023x/lib')) env.LD_LIBRARY_PATH = '/tmp/al2023x/lib' + (env.LD_LIBRARY_PATH ? ':' + env.LD_LIBRARY_PATH : '');
  browser = await puppeteer.launch({
    executablePath: exe, headless: true, env,
    args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();
  page.on('console', m => {
    consoleLog.push('[' + m.type() + '] ' + m.text());
    if (m.type() === 'error') consoleErrors.push(m.text());
  });
  page.on('pageerror', e => pageErrors.push(String(e && e.stack || e)));
  /* Harness wymusza ścieżkę drag-fallback: przy CDP+pointer-lock Chrome podstawia absolutne
     współrzędne jako movementX/Y (udowodniony artefakt). Licznik prób liczymy, odrzucenia
     muszą zostać obsłużone przez kod gry (brak pageerror). */
  await page.evaluateOnNewDocument(() => {
    window.__lockAttempts = 0;
    Element.prototype.requestPointerLock = function () { window.__lockAttempts++; return Promise.reject(new DOMException('gpu-smoke: pointer lock disabled', 'NotAllowedError')); };
  });
  await page.setViewport({ width: 480, height: 270 });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__gameReady === true, { timeout: 90000 });
  const loadMs = Date.now() - t0;
  check('boot: __gameReady', true, 'load+first-frame ' + loadMs + ' ms');

  await sleep(1800);
  const menuBuf = await page.screenshot({ path: path.join(OUT, 'menu.png') });
  const ms = await frameStats(page, menuBuf);
  check('frame menu: nieczarna/niepusta', ms.sd > 0.025 && ms.blackFrac < 0.995, JSON.stringify({ mean: ms.mean, sd: ms.sd, blackFrac: ms.blackFrac }));

  const fps = await page.evaluate(() => new Promise(res => {
    let n = 0; const s = performance.now();
    const L = () => { n++; if (performance.now() - s < 2000) requestAnimationFrame(L); else res(Math.round(n / 2)); };
    requestAnimationFrame(L);
  })).catch(() => -1);

  await page.evaluate(() => { const b = document.querySelector('.azqBtn[data-q="low"]'); if (b) b.click(); });
  await sleep(800);
  await page.evaluate(() => document.getElementById('startBtn').click());
  await sleep(3500);
  const introBuf = await page.screenshot({ path: path.join(OUT, 'intro.png') });
  const is2 = await frameStats(page, introBuf);
  check('frame intro: nieczarna/różnorodna', is2.mean > 0.03 && is2.sd > 0.045 && is2.blackFrac < 0.96, JSON.stringify({ mean: is2.mean, sd: is2.sd, blackFrac: is2.blackFrac }));

  await page.keyboard.press('Enter'); /* skip intro -> spawn w Level 0 */
  await sleep(5000);
  const gameBuf = await page.screenshot({ path: path.join(OUT, 'gameplay.png') });
  const gs = await frameStats(page, gameBuf);
  check('frame gameplay(spawn): nieczarna/różnorodna', gs.mean > 0.035 && gs.sd > 0.045 && gs.blackFrac < 0.96, JSON.stringify({ mean: gs.mean, sd: gs.sd, blackFrac: gs.blackFrac }));

  await page.mouse.move(240, 135);
  await page.mouse.down();
  await page.mouse.move(240, 180, { steps: 14 });
  await page.mouse.up();
  await sleep(1000);
  const dragBuf = await page.screenshot({ path: path.join(OUT, 'dragdown.png') });
  const ds = await frameStats(page, dragBuf);
  const diff = mad(gs.sig, ds.sig);
  check('drag-look: klatka zmienia się po dragu w dół', ds.sd > 0.04 && diff > 0.004, 'MAD=' + diff.toFixed(4) + ' sd=' + ds.sd);
  const lockAttempts = await page.evaluate(() => window.__lockAttempts || 0).catch(() => -1);
  check('pointer-lock: próby obsłużone bez pageerror', pageErrors.length === 0, 'attempts=' + lockAttempts + ' pageerrors=' + pageErrors.length);

  const shaderErrs = consoleErrors.filter(t => /Shader Error|not compiled|VALIDATE_STATUS/i.test(t));
  const otherErrs = consoleErrors.filter(t => !/Shader Error|not compiled|VALIDATE_STATUS/i.test(t) && !/favicon/i.test(t));
  check('shaders: 0 błędów kompilacji', shaderErrs.length === 0, shaderErrs[0] ? shaderErrs[0].slice(0, 160) : 'brak');
  check('console: 0 błędów poza dozwolonymi', otherErrs.length === 0 && pageErrors.length === 0, otherErrs[0] ? otherErrs[0].slice(0, 160) : 'brak');

  const report = { pass: checks.every(c => c.ok), url, loadMs, fpsMenu: fps, preset: 'low (gate) / viewport 480x270', checks, shaderErrors: shaderErrs, consoleErrors: otherErrs, pageErrors, stats: { menu: { mean: ms.mean, sd: ms.sd, blackFrac: ms.blackFrac }, intro: { mean: is2.mean, sd: is2.sd, blackFrac: is2.blackFrac }, gameplay: { mean: gs.mean, sd: gs.sd, blackFrac: gs.blackFrac }, dragMAD: +diff.toFixed(4) } };
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(OUT, 'console.log'), consoleLog.join('\n'));
  console.log(report.pass ? 'GPU GATE: PASS' : 'GPU GATE: FAIL');
  process.exitCode = report.pass ? 0 : 1;
} catch (e) {
  check('smoke-run', false, String(e && e.stack || e).slice(0, 300));
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ pass: false, checks, consoleErrors, pageErrors, fatal: String(e && e.stack || e) }, null, 2));
  process.exitCode = 1;
} finally {
  try { if (browser) await browser.close(); } catch (_) {}
  try { srv.close(); } catch (_) {}
}
