import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocket, WebSocketServer } from 'ws';

function assets() {
  const files = new Map();
  const types = {
    js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', jpg: 'image/jpeg', png: 'image/png',
    html: 'text/html; charset=utf-8', json: 'application/json', woff2: 'font/woff2'
  };
  function add(name, path) {
    files.set(`/${name}`, {
      body: readFileSync(new URL(path, import.meta.url)),
      type: types[name.split('.').at(-1)]
    });
  }
  for (const file of ['index.html', 'play.html', 'main-BlyVmzhI.js', 'paint-4vwk3EW5.js',
    'paint-Np6RRdCZ.css', 'local.css', 'phone.js', 'controls.js', 'circuits.js', 'sr.json',
    'challenges.js', 'challenge-pad.js', 'grid.js', 'arenas.js', 'party.js', 'party-pad.js',
    'reci.json', 'atlas.json', 'geography.json', 'visual.js', 'lounge.js', 'toon-mask.png',
    ...Array.from({ length: 8 }, (_, i) => `moment${i}.jpg`)]) {
    add(file, `./public/${file}`);
  }
  for (const lang of ['latin', 'latin-ext']) {
    add(`baloo-${lang}.woff2`, `./node_modules/@fontsource/baloo-2/files/baloo-2-${lang}-800-normal.woff2`);
  }
  return files;
}

function send(socket, data) {
  if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(data));
}

export function createGameServer() {
  const files = assets();
  const rooms = new Map();
  const server = createServer((req, res) => {
    const path = req.url.split('?')[0];
    const file = files.get(['/', '/test', '/test/'].includes(path) ? '/index.html' : path);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Referrer-Policy', 'no-referrer');
    const host = /^[a-z0-9.:\[\]-]+$/i.test(req.headers.host ?? '') ? req.headers.host : 'localhost';
    res.setHeader('Content-Security-Policy', `default-src 'self'; connect-src 'self' ws://${host} wss://${host}; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'`);
    if (path === '/health') {
      res.setHeader('Content-Type', 'application/json');
      return res.end('{"status":"ok","game":"studenjak-1g-igre"}');
    }
    if (!file) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Stranica ne postoji.');
    }
    res.setHeader('Content-Type', file.type);
    res.end(file.body);
  });

  // The TV runs all 60 Hz simulation and rendering. The relay only forwards input
  // to that TV and sends each player's private view to its intended recipient.
  const sockets = new WebSocketServer({ server, maxPayload: 65536 });
  sockets.on('error', error => console.error('Veza sa kontrolerima:', error.message));
  sockets.on('connection', (ws, req) => {
    ws.on('error', error => console.warn('Veza:', error.message));
    const origin = req.headers.origin;
    if (origin !== `http://${req.headers.host}` && origin !== `https://${req.headers.host}`) return ws.close(4003, 'Origin');
    const url = new URL(req.url, 'http://localhost');
    const code = /^\/signal\/room\/([A-Z]{4})$/.exec(url.pathname)?.[1];
    const role = url.searchParams.get('role');
    const host = role === 'host';
    const id = url.searchParams.get(host ? 'key' : 'id');
    if (!code || (!host && role !== 'pad') || !/^[a-z0-9]{16,32}$/.test(id ?? '')) {
      return ws.close(4003, 'Invalid room');
    }
    let room = rooms.get(code);
    if (host) {
      if (room && room.key !== id) return ws.close(4009, 'Code in use');
      if (!room) {
        room = { key: id, pads: new Map() };
        rooms.set(code, room);
      }
      clearTimeout(room.expiry);
      room.tv?.close(4000, 'TV replaced');
      room.tv = ws;
      send(ws, { t: 'peers', ids: [...room.pads.keys()] });
      for (const pad of room.pads.values()) send(pad, { t: 'who' });
    } else {
      if (!room) return ws.close(4004, 'No such room');
      if (!room.pads.has(id) && room.pads.size >= 12) return ws.close(4008, 'Full');
      room.pads.get(id)?.close(4000, 'Controller replaced');
      room.pads.set(id, ws);
      if (!room.tv) send(ws, { t: 'hold' });
    }
    ws.alive = true;
    ws.on('pong', () => { ws.alive = true; });
    ws.on('message', (raw, binary) => {
      if ((host ? room.tv : room.pads.get(id)) !== ws) return;
      if (binary) return ws.close(4003, 'Text only');
      if (raw.toString() === 'ping') return ws.send('pong');
      let msg;
      try {
        msg = JSON.parse(raw);
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
        return ws.close(4003, 'Invalid JSON');
      }
      if (host) {
        if (typeof msg?.to !== 'string' || !msg.d) return ws.close(4003, 'Invalid recipient');
        send(room.pads.get(msg.to), msg.d);
      } else if (Array.isArray(msg) ? msg.length >= 9 && msg.length <= 16 && msg.every(Number.isFinite)
        : ['hello', 'act', 'bye', 'pi'].includes(msg?.t)) {
        if (room.tv) send(room.tv, { t: 'm', id, d: msg });
        else if (msg.t === 'hello') send(ws, { t: 'hold' });
      } else ws.close(4003, 'Invalid input');
    });
    ws.on('close', () => {
      if (host && room.tv === ws) {
        room.tv = null;
        for (const pad of room.pads.values()) send(pad, { t: 'hold' });
        room.expiry = setTimeout(() => {
          rooms.delete(code);
          for (const pad of room.pads.values()) pad.close(4004, 'Room closed');
        }, 60000).unref();
      } else if (!host && room.pads.get(id) === ws) {
        room.pads.delete(id);
        send(room.tv, { t: 'leave', id });
      }
    });
  });
  const heartbeat = setInterval(() => {
    for (const ws of sockets.clients) {
      if (!ws.alive) ws.terminate();
      else {
        ws.alive = false;
        ws.ping();
      }
    }
  }, 8000).unref();
  server.on('close', () => {
    clearInterval(heartbeat);
    for (const room of rooms.values()) clearTimeout(room.expiry);
    sockets.close();
  });
  return server;
}

function lanAddress() {
  const choices = [];
  for (const [name, addresses] of Object.entries(networkInterfaces())) {
    for (const { address, internal, family } of addresses) {
      if (internal || family !== 'IPv4' || !/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address)) continue;
      const rank = /wi-?fi|wlan/i.test(name) ? 0 : /virtual|vpn|vmware/i.test(name) ? 2 : 1;
      choices.push({ rank, address });
    }
  }
  return choices.sort((a, b) => a.rank - b.rank)[0]?.address;
}

function openGame(url) {
  if (process.argv.includes('--open') && process.platform === 'win32') {
    execFile('rundll32.exe', ['url.dll,FileProtocolHandler', url], error => {
      if (error) console.error(`Otvori ${url} u pregledaču:`, error.message);
    });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // Hosted mode (Railway and similar): the platform sets PORT and routes public traffic in.
  const hosted = Boolean(process.env.PORT);
  const lan = process.argv.includes('--lan');
  const host = hosted ? '0.0.0.0' : lan ? lanAddress() : '127.0.0.1';
  if (!host) {
    console.error('Poveži računar na lokalnu Wi-Fi mrežu ili pokreni Probaj.cmd za igru sa botovima.');
    process.exitCode = 1;
  } else {
    const port = hosted ? Number(process.env.PORT) : lan ? 3213 : 3212;
    const url = `http://${host}:${port}${process.argv.includes('--test') ? '/test' : '/'}`;
    const server = createGameServer();
    server.on('error', async error => {
      if (error.code === 'EADDRINUSE' && process.argv.includes('--open')) {
        try {
          const result = await fetch(new URL('/health', url), { redirect: 'error', signal: AbortSignal.timeout(2000) });
          if (result.ok && (await result.json()).game === 'studenjak-1g-igre') return openGame(url);
        } catch (checkError) {
          console.warn('Ne mogu da proverim prethodno pokrenutu igru:', checkError.message);
        }
      }
      console.error(error.code === 'EADDRINUSE' ? `Port ${port} je zauzet. Proveri da li igra već radi.` : error);
      process.exitCode = 1;
    });
    server.listen(port, host, () => {
      console.log(`STUDENJAK 1G IGRE  |  ${url}`);
      console.log(lan ? 'Telefoni i računar moraju biti na istoj lokalnoj mreži.' : 'Samo za ovaj računar. Za telefone koristi Pokreni.cmd.');
      console.log('Ostavi prozor otvoren. Za kraj pritisni Ctrl+C.');
      openGame(url);
    });
  }
}
