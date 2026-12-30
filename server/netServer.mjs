/* KROK Z — serwer autorytatywny sesji multiplayer (The Backrooms ∞).
 *
 * Uruchomienie lokalne:
 *   cd server && npm install && node netServer.mjs        (PORT env, domyślnie 8765)
 *
 * Model: serwer jest autorytetem stanu sesji. Klienci wysyłają deklarowany ruch
 * (snapshot wejścia 20 Hz), serwer WALIDUJE każdą próbkę (liczby skończone, limit
 * prędkości, anty-teleport z korektą pozycji, strajki → kick), prowadzi historię
 * pozycji do kompensacji opóźnień przy walidacji interakcji (rewind ≤400 ms)
 * i rozsyła snapshoty 20 Hz do pokoju. Rozłączenia są deterministyczne:
 * heartbeat (ws ping co 5 s), timeout wejścia 10 s (klient wypada ze snapshotów),
 * slot trzymany 30 s pod wznowienie tokenem (resume), czyszczenie wg zegara serwera.
 * Matchmaking: jawny kod pokoju lub auto-join do pierwszego otwartego pokoju.
 * Spectator sieciowy: rola tylko-odczytowa (snapshoty, wejścia ignorowane).
 *
 * Czysta logika (validateInput / validateInteract / RoomStore) jest eksportowana
 * i testowalna bez zależności `ws`; transport importowany dynamicznie w startServer().
 */
import { randomUUID } from 'node:crypto';

export const NET_CFG = {
  maxPlayers: 8,
  walkSpeed: 3.2, sprintSpeed: 5.6, spectatorSpeed: 22,
  speedSlack: 1.45, teleportSlackM: 3.0,
  tickHz: 20, historyMs: 400,
  heartbeatMs: 5000, inputTimeoutMs: 10000, resumeMs: 30000,
  maxStrikes: 3, interactRadius: 2.1
};

const THEMES = new Set(['', 'backrooms', 'parking', 'pipes', 'pool']);

export function isFiniteNum(v) { return typeof v === 'number' && Number.isFinite(v); }

export function normalizeYaw(y) {
  let r = ((y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  return r;
}

/**
 * Walidacja deklarowanego ruchu klienta.
 * prev: {x, z, at} ostatniej zaakceptowanej pozycji serwera (lub null).
 * Zwraca {accept, x, z, strike, reason, correct?}.
 *  - NaN/teleport → odrzucenie + strajk + korekta do prev.
 *  - Przekroczenie prędkości w marginesie → przyjęcie po clampu (bez strajka).
 */
export function validateInput(prev, inp, dtMs, cfg = NET_CFG) {
  if (!inp || !isFiniteNum(inp.x) || !isFiniteNum(inp.z) || !isFiniteNum(inp.yaw)) {
    return { accept: false, strike: true, reason: 'nan', correct: prev ? { x: prev.x, z: prev.z } : null };
  }
  const x = inp.x, z = inp.z;
  const yaw = normalizeYaw(inp.yaw);
  if (!prev) return { accept: true, x, z, yaw, strike: false };
  const role = inp.role === 'spectator' ? 'spectator' : 'player';
  const base = role === 'spectator' ? cfg.spectatorSpeed : (inp.sprint ? cfg.sprintSpeed : cfg.walkSpeed);
  const lim = base * cfg.speedSlack;
  const dtS = Math.max(0.001, (dtMs || 0) / 1000);
  const dx = x - prev.x, dz = z - prev.z;
  const dist = Math.hypot(dx, dz);
  const allowed = lim * dtS + 0.8;
  if (dist > allowed + cfg.teleportSlackM) {
    return { accept: false, strike: true, reason: 'teleport', correct: { x: prev.x, z: prev.z } };
  }
  if (dist > allowed) {
    const f = allowed / (dist || 1);
    return { accept: true, x: prev.x + dx * f, z: prev.z + dz * f, yaw, strike: false, reason: 'clamped' };
  }
  return { accept: true, x, z, yaw, strike: false };
}

/** Sanitizacja pól stanu gracza (poza pozycją — ta idzie przez validateInput). */
export function sanitizeState(inp) {
  return {
    yaw: isFiniteNum(inp.yaw) ? normalizeYaw(inp.yaw) : 0,
    pitch: isFiniteNum(inp.pitch) ? Math.max(-1.6, Math.min(1.6, inp.pitch)) : 0,
    eye: isFiniteNum(inp.eye) ? Math.max(0.3, Math.min(13, inp.eye)) : 1.62,
    sprint: !!inp.sprint,
    flash: !!inp.flash,
    level: Number.isInteger(inp.level) ? Math.max(0, Math.min(6, inp.level)) : 0,
    theme: THEMES.has(inp.theme) ? inp.theme : ''
  };
}

/**
 * Lag compensation: interakcja jest ważna, gdy dowolna próbka historii pozycji
 * gracza (okno historyMs wstecz od nowMs) leży w promieniu radius od punktu claimu.
 */
export function validateInteract(hist, cx, cz, nowMs, radius = NET_CFG.interactRadius, cfg = NET_CFG) {
  if (!isFiniteNum(cx) || !isFiniteNum(cz) || !Array.isArray(hist) || !hist.length) return false;
  for (const s of hist) {
    if (nowMs - s.t > cfg.historyMs) continue;
    const dx = s.x - cx, dz = s.z - cz;
    if (dx * dx + dz * dz <= radius * radius) return true;
  }
  return false;
}

export class RoomStore {
  constructor(cfg = NET_CFG) {
    this.cfg = cfg;
    this.rooms = new Map();   // code -> {code, clients:Map<wsKey, st>}
    this.tokens = new Map();  // token -> {room, clientId, role, expiresAt}
  }
  _genCode() {
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let c = '';
    for (let i = 0; i < 4; i++) c += A[(Math.random() * A.length) | 0];
    return c;
  }
  _playerCount(r) { let n = 0; for (const c of r.clients.values()) if (c.role !== 'spectator') n++; return n; }
  join(opts, nowMs) {
    const { room, wantRole, token } = opts || {};
    if (token && this.tokens.has(token)) {
      const rec = this.tokens.get(token);
      if (rec.expiresAt > nowMs) {
        const r = this.rooms.get(rec.room);
        if (r) return { room: r, clientId: rec.clientId, resumed: true };
      } else this.tokens.delete(token);
    }
    let code = (typeof room === 'string' ? room : '').toUpperCase().slice(0, 8);
    let r = code ? this.rooms.get(code) : null;
    if (code && !r) { r = { code, clients: new Map() }; this.rooms.set(code, r); }
    if (!r) {
      for (const cand of this.rooms.values()) {
        if (this._playerCount(cand) < this.cfg.maxPlayers) { r = cand; break; }
      }
      if (!r) {
        do { code = this._genCode(); } while (this.rooms.has(code));
        r = { code, clients: new Map() };
        this.rooms.set(code, r);
      }
    }
    if (wantRole !== 'spectator' && this._playerCount(r) >= this.cfg.maxPlayers) return { full: true };
    const clientId = 'p' + Math.random().toString(36).slice(2, 9);
    return { room: r, clientId, resumed: false };
  }
  bindToken(token, roomCode, clientId, role, nowMs) {
    this.tokens.set(token, { room: roomCode, clientId, role, expiresAt: nowMs + this.cfg.resumeMs });
  }
  prune(nowMs) {
    for (const [tok, rec] of this.tokens) if (rec.expiresAt <= nowMs) this.tokens.delete(tok);
    for (const [code, r] of this.rooms) if (r.clients.size === 0) this.rooms.delete(code);
  }
}

export async function startServer(opts = {}) {
  const port = opts.port !== undefined ? opts.port : (Number(process.env.PORT) || 8765);
  const host = opts.host || '0.0.0.0';
  const cfg = Object.assign({}, NET_CFG, opts.cfg || {});
  const { WebSocketServer } = await import('ws');
  const store = new RoomStore(cfg);
  const wss = new WebSocketServer({ port, host });

  wss.on('connection', (ws) => {
    const st = {
      id: '', token: '', room: null, role: 'player', helloed: false,
      lastValid: null, hist: [], claimed: null, strikes: 0,
      lastSeenAt: Date.now(), alive: true
    };
    const send = (o) => { try { ws.send(JSON.stringify(o)); } catch (e) {} };

    ws.on('pong', () => { st.alive = true; st.lastSeenAt = Date.now(); });
    ws.on('close', () => {
      if (st.room) st.room.clients.delete(ws);
      st.alive = false;
    });
    ws.on('message', (raw) => {
      let m = null;
      try { m = JSON.parse(raw.toString()); } catch (e) { return; }
      const now = Date.now();
      st.lastSeenAt = now;

      if (m.t === 'hello' && !st.helloed) {
        st.helloed = true;
        const res = store.join({ room: m.room, wantRole: m.role, token: m.token }, now);
        if (res.full) { send({ t: 'full' }); try { ws.close(4002, 'full'); } catch (e) {} return; }
        st.room = res.room;
        st.id = res.clientId;
        st.role = m.role === 'spectator' ? 'spectator' : 'player';
        st.token = res.resumed && m.token ? m.token : randomUUID();
        res.room.clients.set(ws, st);
        store.bindToken(st.token, res.room.code, st.id, st.role, now);
        const hx = isFiniteNum(m.x) ? m.x : 0, hz = isFiniteNum(m.z) ? m.z : 0;
        st.claimed = Object.assign(sanitizeState(m), { x: hx, z: hz });
        if (st.role !== 'spectator') st.lastValid = { x: hx, z: hz, at: now };
        send({ t: 'welcome', id: st.id, token: st.token, room: res.room.code, serverNow: now, resumed: !!res.resumed, tickHz: cfg.tickHz });
        return;
      }
      if (!st.helloed) return;

      if (m.t === 'ping') { send({ t: 'pong', c: m.c, s: now }); return; }

      if (m.t === 'input') {
        if (st.role === 'spectator') return;   // spectator: tylko odczyt
        const dtMs = st.lastValid ? now - st.lastValid.at : 0;
        const inp = Object.assign({}, m, { role: st.role });
        const res = validateInput(st.lastValid, inp, dtMs, cfg);
        if (res.strike) {
          st.strikes++;
          if (res.correct) send({ t: 'correct', x: res.correct.x, z: res.correct.z, reason: res.reason });
          if (st.strikes >= cfg.maxStrikes) {
            send({ t: 'kicked', reason: res.reason || 'validation' });
            try { ws.close(4001, 'kicked'); } catch (e) {}
          }
          return;
        }
        if (!res.accept) return;
        st.lastValid = { x: res.x, z: res.z, at: now };
        st.hist.push({ t: now, x: res.x, z: res.z });
        while (st.hist.length > 2 && now - st.hist[0].t > cfg.historyMs) st.hist.shift();
        st.claimed = Object.assign(sanitizeState(m), { x: res.x, z: res.z, yaw: res.yaw });
        return;
      }

      if (m.t === 'interact') {
        if (st.role === 'spectator') return;
        if (validateInteract(st.hist, m.x, m.z, now, cfg.interactRadius, cfg) && st.room) {
          const msg = JSON.stringify({ t: 'interact', id: st.id, what: String(m.what || '').slice(0, 24) });
          for (const cws of st.room.clients.keys()) { try { cws.send(msg); } catch (e) {} }
        }
        return;
      }
    });
  });

  // Snapshoty 20 Hz per pokój.
  const snapTimer = setInterval(() => {
    const now = Date.now();
    for (const room of store.rooms.values()) {
      if (!room.clients.size) continue;
      const players = [];
      for (const st of room.clients.values()) {
        if (!st.claimed) continue;
        if (st.role !== 'spectator' && now - st.lastSeenAt > cfg.inputTimeoutMs) continue;
        const c = st.claimed;
        players.push({
          id: st.id, x: c.x, z: c.z, yaw: c.yaw, pitch: c.pitch, eye: c.eye,
          sprint: c.sprint, flash: c.flash, level: c.level, theme: c.theme,
          role: st.role, ts: now
        });
      }
      const msg = JSON.stringify({ t: 'snapshot', serverNow: now, players });
      for (const cws of room.clients.keys()) { try { cws.send(msg); } catch (e) {} }
    }
  }, Math.round(1000 / cfg.tickHz));

  // Heartbeat + deterministyczne czyszczenie.
  const beatTimer = setInterval(() => {
    const now = Date.now();
    for (const room of store.rooms.values()) {
      for (const [cws, st] of room.clients) {
        if (!st.alive) { try { cws.terminate(); } catch (e) {} continue; }
        st.alive = false;
        try { cws.ping(); } catch (e) {}
      }
    }
    store.prune(now);
  }, cfg.heartbeatMs);

  await new Promise((resolve, reject) => {
    wss.once('listening', resolve);
    wss.once('error', reject);
  });

  return {
    wss, store, cfg,
    close() {
      clearInterval(snapTimer);
      clearInterval(beatTimer);
      return new Promise((res) => wss.close(() => res()));
    }
  };
}

const _isMain = (() => {
  try {
    return !!process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop());
  } catch (e) { return false; }
})();

if (_isMain) {
  startServer()
    .then((s) => { console.log('[net] serwer nasluchuje na porcie', s.wss.address().port, 'tick', s.cfg.tickHz, 'Hz'); })
    .catch((e) => { console.error('[net] blad startu:', e && e.message); process.exit(1); });
}
