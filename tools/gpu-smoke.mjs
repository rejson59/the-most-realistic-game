/* GPU GATE 2.0 — bramka smoke-renderu dla The Backrooms ∞.
   Wykrywa regresje niewidoczne dla testów stubowych:
   (1) błędy kompilacji shaderów (consola), (2) czarne/puste klatki (statystyki luminancji
   + pasma ekspozycji), (3) skoki luminancji klatka→klatka, (4) regresję liczby programów
   shaderów per lokacja względem manifestu (tools/shader-manifest.json).
   Segmenty: LOW (menu/intro/gameplay/drag) oraz ULTRA (menu→parking→reload→pipes),
   ULTRA wymusza kompilację ścieżek tier>=2 (mgła wolumetryczna, DOF, AO, SSR).
   Uruchomienie: cd tools && npm install && npm run smoke
   Artefakty: tools/smoke-out/*.png + report.json. Exit 0 = PASS, 1 = FAIL. */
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
const MANIFEST = JSON.parse(fs.readFileSync(path.join(HERE, 'shader-manifest.json'), 'utf8'));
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
   mean/sd luminancji, udział prawie-czarnych pikseli, sygnatura 24x14 (kolumny co 4px). */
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
function bandOk(st, lo, hi) { return st.mean >= lo && st.mean <= hi && st.sd > 0.04 && st.blackFrac < 0.97; }

const { srv, port } = await startServer();
const url = 'http://127.0.0.1:' + port + '/index.html';
const consoleErrors = [], pageErrors = [], consoleLog = [];
const programs = {};
const statsAll = {};
let browser = null;
const t0 = Date.now();

async function newPage() {
  const page = await browser.newPage();
  page.on('console', m => {
    consoleLog.push('[' + m.type() + '] ' + m.text());
    if (m.type() === 'error') consoleErrors.push(m.text());
  });
  page.on('pageerror', e => pageErrors.push(String(e && e.stack || e)));
  /* CDP + pointer-lock: Chrome podstawia absolutne współrzędne jako movementX/Y (artefakt
     harnessa, udowodniony rejestratorem). Bramka wymusza drag-fallback i liczy próby locka. */
  await page.evaluateOnNewDocument(() => {
    window.__lockAttempts = 0;
    Element.prototype.requestPointerLock = function () { window.__lockAttempts++; return Promise.reject(new DOMException('gpu-smoke: pointer lock disabled', 'NotAllowedError')); };
  });
  await page.setViewport({ width: 480, height: 270 });
  return page;
}
async function waitReady(page) {
  await page.waitForFunction(() => window.__gameReady === true, { timeout: 120000, polling: 500 });
}
async function shaderStats(page) {
  return page.evaluate(() => (window.__azShaderStats ? window.__azShaderStats() : null)).catch(() => null);
}
/* Czeka, aż liczba programów przestanie rosnąć (2 równe odczyty z rzędu) albo minie budżet. */
async function waitStablePrograms(page, label, budgetMs = 75000) {
  const t = Date.now();
  let prev = -1, stable = 0, last = null;
  while (Date.now() - t < budgetMs) {
    const st = await shaderStats(page);
    if (st && st.programs >= 0) {
      last = st;
      if (st.programs === prev) { stable++; if (stable >= 2) break; } else stable = 0;
      prev = st.programs;
    }
    await sleep(2500);
  }
  console.log('programs[' + label + '] = ' + (last ? last.programs : 'null') + ' calls=' + (last ? last.calls : '-') + ' tris=' + (last ? last.triangles : '-'));
  return last;
}

try {
  const exe = await chromium.executablePath();
  const env = { ...process.env };
  if (fs.existsSync('/tmp/al2023x/lib')) env.LD_LIBRARY_PATH = '/tmp/al2023x/lib' + (env.LD_LIBRARY_PATH ? ':' + env.LD_LIBRARY_PATH : '');
  browser = await puppeteer.launch({
    executablePath: exe, headless: true, env,
    args: ['--no-sandbox', '--disable-gpu-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--disable-dev-shm-usage'],
  });

  /* ---------- KONTRAKT KLUCZY CACHE (statyczny): zadny customProgramCacheKey nie moze inkrementowac licznika ---------- */
  try {
    const gameSrc = fs.readFileSync(path.join(HERE, '..', 'index.html'), 'utf8');
    const keyAssigns = [...gameSrc.matchAll(/customProgramCacheKey\s*=\s*([^;]+);/g)].map(m => m[1]);
    const badKeys = keyAssigns.filter(a => a.includes('++'));
    check('kontrakt kluczy cache: brak ++ w ciele klucza', keyAssigns.length >= 8 && badKeys.length === 0, 'kluczy=' + keyAssigns.length + ' podejrzanych=' + badKeys.length);
  } catch (e) { check('kontrakt kluczy cache: brak ++ w ciele klucza', false, 'blad skanu: ' + e.message); }

  /* ---------- SEGMENT LOW: menu → intro → gameplay → drag ---------- */
  const p1 = await newPage();
  await p1.goto(url, { waitUntil: 'load', timeout: 120000 });
  await waitReady(p1);
  check('low/boot: __gameReady', true, 'load+first-frame ' + (Date.now() - t0) + ' ms');
  await sleep(1800);
  const menuBuf = await p1.screenshot({ path: path.join(OUT, 'menu.png') });
  const ms = await frameStats(p1, menuBuf); statsAll.lowMenu = ms;
  check('low/frame menu: pasmo ekspozycji + różnorodność', bandOk(ms, 0.02, 0.5) && ms.sd > 0.025, JSON.stringify({ mean: ms.mean, sd: ms.sd, blackFrac: ms.blackFrac }));
  await p1.evaluate(() => { const b = document.querySelector('.azqBtn[data-q="low"]'); if (b) b.click(); });
  await sleep(800);
  await p1.evaluate(() => document.getElementById('startBtn').click());
  await sleep(3500);
  const introBuf = await p1.screenshot({ path: path.join(OUT, 'intro.png') });
  const is2 = await frameStats(p1, introBuf); statsAll.lowIntro = is2;
  check('low/frame intro: pasmo ekspozycji', bandOk(is2, 0.05, 0.75), JSON.stringify({ mean: is2.mean, sd: is2.sd, blackFrac: is2.blackFrac }));
  await p1.keyboard.press('Enter');
  await sleep(5000);
  const gameBuf = await p1.screenshot({ path: path.join(OUT, 'gameplay.png') });
  const gs = await frameStats(p1, gameBuf); statsAll.lowGameplay = gs;
  check('low/frame gameplay(spawn): pasmo ekspozycji', bandOk(gs, 0.08, 0.65), JSON.stringify({ mean: gs.mean, sd: gs.sd, blackFrac: gs.blackFrac }));
  const stLow = await waitStablePrograms(p1, 'lowGameplay', 40000);
  programs.lowGameplay = stLow ? stLow.programs : 0;
  check('low/manifest programów gameplay', programs.lowGameplay >= MANIFEST.lowGameplayMin && (MANIFEST.lowGameplayMax==null || programs.lowGameplay <= MANIFEST.lowGameplayMax), 'programs=' + programs.lowGameplay + ' min=' + MANIFEST.lowGameplayMin + ' max=' + MANIFEST.lowGameplayMax);
  await p1.mouse.move(240, 135);
  await p1.mouse.down();
  await p1.mouse.move(240, 180, { steps: 14 });
  await p1.mouse.up();
  await sleep(1000);
  const dragBuf = await p1.screenshot({ path: path.join(OUT, 'dragdown.png') });
  const ds = await frameStats(p1, dragBuf); statsAll.lowDrag = ds;
  const diff = mad(gs.sig, ds.sig);
  check('low/drag-look: zmiana klatki, bez skoku luminancji', ds.sd > 0.04 && diff > 0.004 && diff < 0.35, 'MAD=' + diff.toFixed(4) + ' sd=' + ds.sd);
  const lockAttempts1 = await p1.evaluate(() => window.__lockAttempts || 0).catch(() => -1);
  console.log('lockAttempts(low)=', lockAttempts1);
  await p1.close();

  /* ---------- SEGMENT ULTRA: wymuszenie kompilacji tier>=2 + manifest per lokacja ---------- */
  const p2 = await newPage();
  await p2.goto(url, { waitUntil: 'load', timeout: 120000 });
  await waitReady(p2);
  await sleep(4000);
  const umBuf = await p2.screenshot({ path: path.join(OUT, 'ultra-menu.png') });
  const ums = await frameStats(p2, umBuf); statsAll.ultraMenu = ums;
  check('ultra/frame menu(ULTRA): pasmo ekspozycji', bandOk(ums, 0.02, 0.5), JSON.stringify({ mean: ums.mean, sd: ums.sd, blackFrac: ums.blackFrac }));
  const stUM = await waitStablePrograms(p2, 'ultraMenu', 60000);
  programs.ultraMenu = stUM ? stUM.programs : 0;
  check('ultra/manifest programów menu', programs.ultraMenu >= MANIFEST.ultraMenuMin && (MANIFEST.ultraMenuMax==null || programs.ultraMenu <= MANIFEST.ultraMenuMax), 'programs=' + programs.ultraMenu + ' min=' + MANIFEST.ultraMenuMin + ' max=' + MANIFEST.ultraMenuMax);

  await p2.evaluate(() => document.getElementById('endlessBtn').click()); /* parking */
  await sleep(6000);
  const pkBuf = await p2.screenshot({ path: path.join(OUT, 'parking.png') });
  const pks = await frameStats(p2, pkBuf); statsAll.parking = pks;
  check('ultra/frame parking: pasmo ekspozycji', bandOk(pks, 0.02, 0.85), JSON.stringify({ mean: pks.mean, sd: pks.sd, blackFrac: pks.blackFrac }));
  const tPK0 = Date.now();
  const stPK = await waitStablePrograms(p2, 'parking', 75000);
  const settleMs = { parkingMs: Date.now() - tPK0 };
  programs.parking = stPK ? stPK.programs : 0;
  check('ultra/manifest programów parking', programs.parking >= MANIFEST.parkingMin && (programs.parking - programs.ultraMenu) >= MANIFEST.parkingDeltaMin && (MANIFEST.parkingMax==null || programs.parking <= MANIFEST.parkingMax), 'programs=' + programs.parking + ' delta=' + (programs.parking - programs.ultraMenu) + ' min=' + MANIFEST.parkingMin + '/' + MANIFEST.parkingDeltaMin + ' max=' + MANIFEST.parkingMax);

  /* marsz: programy musza plateauowac — regresja sekwencyjnych kluczy cache (GPU GATE 2.1/2.2) */
  const walkMax = MANIFEST.walkDeltaMax != null ? MANIFEST.walkDeltaMax : 30;
  await p2.keyboard.down('KeyW');
  await sleep(25000);
  await p2.keyboard.up('KeyW');
  const stPK2 = await waitStablePrograms(p2, 'parkingWalk', 60000);
  const walkDelta = (stPK2 ? stPK2.programs : 0) - programs.parking;
  check('ultra/marsz: plateau programów', walkDelta >= 0 && walkDelta <= walkMax, 'delta=' + walkDelta + ' po=' + (stPK2 ? stPK2.programs : '?') + ' max=' + walkMax);
  const audit = await p2.evaluate(() => window.__azChunkAudit ? window.__azChunkAudit() : null).catch(() => null);
  check('ultra/marsz: audyt chunków', !!audit && audit.error == null && audit.nanSphere === 0 && audit.instBad === 0 && audit.emptyCells === 0, audit ? JSON.stringify({ chunks: audit.chunks, merged: audit.mergedMeshes, instanced: audit.instanced, nan: audit.nanSphere, instBad: audit.instBad, empty: audit.emptyCells }) : 'brak hooka __azChunkAudit');
  const snap = await p2.evaluate(() => window.__azSessionSnapshot ? window.__azSessionSnapshot() : null).catch(() => null);
  check('ultra/telemetria: snapshot sesji', !!snap && snap.v === 1 && snap.programs && typeof snap.programs.programs === 'number' && typeof snap.renderer === 'string' && snap.audit && snap.audit.chunks >= 1, snap ? JSON.stringify({ renderer: (snap.renderer || '').slice(0, 60), programs: snap.programs.programs, chunks: snap.audit ? snap.audit.chunks : -1 }) : 'brak hooka __azSessionSnapshot');

  await p2.evaluate(() => document.getElementById('endlessExitBtn').click()); /* reload do menu */
  await waitReady(p2);
  await sleep(4000);
  await p2.evaluate(() => document.getElementById('pipesBtn').click()); /* pipes */
  await sleep(6000);
  const ppBuf = await p2.screenshot({ path: path.join(OUT, 'pipes.png') });
  const pps = await frameStats(p2, ppBuf); statsAll.pipes = pps;
  check('ultra/frame pipes: pasmo ekspozycji', bandOk(pps, 0.02, 0.85), JSON.stringify({ mean: pps.mean, sd: pps.sd, blackFrac: pps.blackFrac }));
  const stPP = await waitStablePrograms(p2, 'pipes', 75000);
  programs.pipes = stPP ? stPP.programs : 0;
  check('ultra/manifest programów pipes', programs.pipes >= MANIFEST.pipesMin && (programs.pipes - programs.ultraMenu) >= MANIFEST.pipesDeltaMin && (MANIFEST.pipesMax==null || programs.pipes <= MANIFEST.pipesMax), 'programs=' + programs.pipes + ' deltaVsMenu=' + (programs.pipes - programs.ultraMenu) + ' min=' + MANIFEST.pipesMin + '/' + MANIFEST.pipesDeltaMin + ' max=' + MANIFEST.pipesMax);
  const lockAttempts2 = await p2.evaluate(() => window.__lockAttempts || 0).catch(() => -1);
  console.log('lockAttempts(ultra)=', lockAttempts2);
  await p2.close();

  /* ---------- Konsola globalnie ---------- */
  const shaderErrs = consoleErrors.filter(t => /Shader Error|not compiled|VALIDATE_STATUS/i.test(t));
  const otherErrs = consoleErrors.filter(t => !/Shader Error|not compiled|VALIDATE_STATUS/i.test(t) && !/favicon/i.test(t));
  check('shaders: 0 błędów kompilacji (oba segmenty)', shaderErrs.length === 0, shaderErrs[0] ? shaderErrs[0].slice(0, 160) : 'brak');
  check('console: 0 błędów poza dozwolonymi + 0 pageerror', otherErrs.length === 0 && pageErrors.length === 0, otherErrs[0] ? otherErrs[0].slice(0, 160) : 'brak');

  const strip = (o) => o ? { mean: o.mean, sd: o.sd, blackFrac: o.blackFrac } : null;
  const report = {
    pass: checks.every(c => c.ok), version: 2, url, totalMs: Date.now() - t0,
    manifest: MANIFEST, programs, settleMs, checks,
    shaderErrors: shaderErrs, consoleErrors: otherErrs, pageErrors,
    stats: Object.fromEntries(Object.entries(statsAll).map(([k, v]) => [k, strip(v)])),
  };
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(OUT, 'console.log'), consoleLog.join('\n'));
  console.log(report.pass ? 'GPU GATE 2.0: PASS' : 'GPU GATE 2.0: FAIL');
  process.exitCode = report.pass ? 0 : 1;
} catch (e) {
  check('smoke-run', false, String(e && e.stack || e).slice(0, 300));
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ pass: false, version: 2, checks, programs, consoleErrors, pageErrors, fatal: String(e && e.stack || e) }, null, 2));
  process.exitCode = 1;
} finally {
  try { if (browser) await browser.close(); } catch (_) {}
  try { srv.close(); } catch (_) {}
}
