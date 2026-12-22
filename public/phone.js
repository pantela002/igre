import {
  avatarId, build, capacity, colors, Connection, escapeText as esc, lengths,
  newId, portrait, relay, storage
} from './paint-4vwk3EW5.js';
import { drawing, pad } from './controls.js';
import { challengePad } from './challenge-pad.js';
import { geoFeedback, partyPad, prepareAtlas } from './party-pad.js';
import { visualPad } from './visual.js';

const app = document.getElementById('app');
const panel = document.getElementById('panel');
const net = document.getElementById('netbar');
const params = new URLSearchParams(location.search);
const testing = params.has('test') && window.parent !== window;
const prefs = { fixed: true, swap: false, vibrate: true, stick: 1, buttons: 1,
  ...storage.get('local', 'vi_controls') };
const profile = testing ? { name: 'Ti', color: 1, avatar: 0 } :
  storage.get('local', 'vi_profile') ?? { name: '', color: 0, avatar: 0 };
const seat = !testing && storage.get('session', 'vi_pad');
const savedSeats = () => storage.get('local', 'vi_returns') ?? [];
const savedSeat = (room, name) => savedSeats().find(item => item.code === room &&
  (!name || item.name.toLowerCase() === name.toLowerCase()));
const screenRoot = document.documentElement;
const standardFull = document.fullscreenEnabled && screenRoot.requestFullscreen && document.exitFullscreen;
const webkitFull = document.webkitFullscreenEnabled && screenRoot.webkitRequestFullscreen && document.webkitExitFullscreen;
const fullscreen = !testing && (standardFull || webkitFull);
let code = (params.get('s') ?? seat?.code ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
if (!testing && seat?.code !== code) profile.name = savedSeat(code)?.name ?? profile.name;
let id = seat?.code === code ? seat.id : newId();
let socket, view, gen, events, paper, ping, popup, lastLatency = 0;

// iOS Safari ignores user-scalable=no, and a zoomed controller loses its buttons.
const block = event => event.preventDefault();
for (const name of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(name, block, { passive: false });
document.addEventListener('touchmove', event => {
  if (event.touches.length > 1) event.preventDefault();
}, { passive: false });

function notice(text) {
  net.textContent = text;
  net.classList.toggle('show', !!text);
}

function applyPrefs() {
  document.body.className = `phone st${prefs.stick} bt${prefs.buttons}${prefs.swap ? ' swap' : ''}`;
}
function fullButton() {
  return fullscreen ? '<button class="btn sm alt" data-do="full" aria-label="Ceo ekran">⛶</button>' : '';
}
async function full(toggle = false) {
  if (!fullscreen) return;
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (!toggle) return;
      if (standardFull) await document.exitFullscreen();
      else await document.webkitExitFullscreen();
    } else {
      if (document.activeElement instanceof HTMLInputElement) document.activeElement.blur();
      if (standardFull) await screenRoot.requestFullscreen({ navigationUI: 'hide' });
      else await screenRoot.webkitRequestFullscreen();
    }
  } catch (error) {
    console.warn('Ceo ekran nije dostupan:', error);
    if (toggle) toast('Pregledač ne dozvoljava ceo ekran.');
  }
}
function toast(text) {
  notice(text);
  clearTimeout(popup);
  popup = setTimeout(() => notice(''), 3000);
}
function send(data) {
  if (socket?.send(data)) return;
  notice('Veza se obnavlja…');
}
function act(a, extra = {}) {
  send({ t: 'act', a, gen, ...extra });
}
function avatar(player, size) {
  return `<img width="${size}" height="${size}" src="${portrait(colors[player.color], player.avatar)}" alt="">`;
}
function settingsButton() {
  return '<button class="btn alt sm" data-do="controls" aria-label="Kontrole">⚙ Kontrole</button>';
}
function join(error = '') {
  document.documentElement.style.setProperty('--tint', '#5b43b8');
  app.className = 'join';
  app.innerHTML = `<form id="join">
    <h1 class="logo">STUDENJAK 1G IGRE</h1>
    <input class="codein" id="code" aria-label="Kod sobe" value="${code}" maxlength="4" pattern="[A-Za-z]{4}" required autocapitalize="characters" autocomplete="off" placeholder="KOD SOBE">
    <input id="name" aria-label="Ime" value="${esc(profile.name)}" required maxlength="12" autocomplete="off" placeholder="Tvoje ime">
    <button type="button" class="buddy" data-do="looks"><span class="prev">${avatar(profile, 95)}</span>Promeni izgled</button>
    <div class="err" role="alert">${esc(error)}</div>
    <button class="btn big" type="submit">PRIDRUŽI SE!</button>
  </form>
  <div class="toolbar">${settingsButton()}${fullButton()}</div>`;
  const room = document.getElementById('code');
  room.addEventListener('input', () => {
    room.value = room.value.toUpperCase().replace(/[^A-Z]/g, '');
  });
  document.getElementById('join').onsubmit = event => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    if (!name) {
      app.querySelector('.err').textContent = 'Upiši ime.';
      return;
    }
    profile.name = name;
    code = room.value.toUpperCase();
    id = savedSeat(code, name)?.id ?? newId(24);
    full();
    connect();
  };
}

function showPanel(kind, title, body) {
  const top = panel.open ? panel.scrollTop : 0;
  panel.dataset.kind = kind;
  panel.innerHTML = `<header><h2 id="panel-title">${title}</h2><button class="btn sm" data-do="close">Gotovo</button></header>${body}`;
  if (!panel.open) panel.showModal();
  panel.scrollTop = top;
}
function looks() {
  showPanel('looks', 'Tvoj lik', `<div class="preview">${avatar(profile, 112)}</div>
    <div class="cols">${colors.map((c, i) => `<button class="col ${i === profile.color ? 'on' : ''}" style="background:${c}" data-color="${i}" aria-label="Boja ${i + 1}"></button>`).join('')}</div>
    ${[['Kapa', 'hat'], ['Lice', 'face']].map(([title, key]) => `<div class="stepper">
      <button class="btn alt sm" data-${key}="-1" aria-label="Prethodno: ${title}">‹</button><b>${title}</b>
      <button class="btn alt sm" data-${key}="1" aria-label="Sledeće: ${title}">›</button></div>`).join('')}`);
}
function controls() {
  const check = (key, title) => `<label class="chk"><input type="checkbox" data-pref="${key}" ${prefs[key] ? 'checked' : ''}>${title}</label>`;
  const size = (key, title) => `<b>${title}</b><div class="seg">${['S', 'M', 'L'].map((name, i) =>
    `<button data-pref="${key}" data-size="${i}" class="btn ${prefs[key] === i ? 'on' : 'alt'}">${name}</button>`).join('')}</div>`;
  showPanel('controls', 'Kontrole', `<div class="cprev"><div class="cz"><i></i></div><div class="cb"><b></b><b></b></div></div>
    ${size('stick', 'Džojstik')}${size('buttons', 'Dugmad')}
    ${check('fixed', 'Fiksni centar džojstika')}${check('swap', 'Zameni levu i desnu stranu')}
    ${check('vibrate', 'Vibracija')}`);
}
function games() {
  const { games, settings } = view;
  const count = games.length - settings.off.length;
  showPanel('games', `Igre · ${count}/${games.length}`, `<div class="seg filters">
      <button class="btn alt" data-filter="all">Sve</button><button class="btn alt" data-filter="solo">Solo</button><button class="btn alt" data-filter="teams">Timske</button></div>
    ${games.map(g => {
      const selected = !settings.off.includes(g.id);
      return `<div class="game-line"><button class="grow${selected ? ' on' : ''}" data-game="${g.id}" aria-pressed="${selected}" ${selected && count === 1 ? 'disabled' : ''}>
        <span class="ge">${g.emoji}</span><b>${esc(g.name)}${g.min > 2 ? ` · ${g.min}+` : ''}</b><span>${selected ? '✔' : '＋'}</span>
      </button><button class="btn sm blue" data-only="${g.id}" aria-label="Samo ${esc(g.name)}">Samo</button></div>`;
    }).join('')}`);
}
function players() {
  return `<section class="people">${view.players.map(player => {
    const me = player.name === profile.name;
    const manage = view.host && !me;
    return `<div class="prow" style="opacity:${player.on ? 1 : .6}">
      ${avatar(player, 40)}<b>${player.host ? '👑 ' : ''}${esc(player.name)}${me ? ' · ti' : ''}${player.on ? '' : ' · nema veze'}</b>
      ${manage && !player.bot && player.on ? `<button data-crown="${player.i}" aria-label="Predaj krunu">👑</button>` : ''}
      ${manage ? `<button data-kick="${player.i}" aria-label="Ukloni ${esc(player.name)}">✕</button>` : ''}</div>`;
  }).join('')}</section>`;
}
function lobby() {
  const n = view.players.filter(p => p.on).length;
  const selected = view.games.length - view.settings.off.length;
  const label = n < 2 ? 'Čekamo još nekog…' : !view.count ? 'Nema dostupnih igara' :
    `POČNI · ${view.count} ${view.count === 1 ? 'IGRA' : view.count <= 4 ? 'IGRE' : 'IGARA'}`;
  return `<div class="toolbar"><h2>Soba ${code}</h2>${fullButton()}${settingsButton()}</div>
    <div class="identity">${avatar(profile, 66)}<h2>${view.host ? '👑 ' : ''}${esc(profile.name)}</h2></div>
    ${view.host ? `<div class="lbl">Broj igara</div><div class="seg">
      ${lengths.map(len => `<button class="btn ${len === view.settings.len ? 'on' : 'alt'}" aria-pressed="${len === view.settings.len}" data-length="${len}">${len}</button>`).join('')}</div>
      <div class="toolbar"><button class="btn alt" data-do="games">🎲 Igre ${selected}/${view.games.length}</button>
      <button class="btn sm alt" data-do="sound" aria-label="Zvuk">${view.settings.sound ? '🔊' : '🔇'}</button></div>
      <button class="btn big" data-do="start" ${view.count ? '' : 'disabled'}>${label}</button>
      ${n >= 2 && !view.count ? '<p>Uključi još neku igru ili dodaj igrača.</p>' : ''}` :
      '<p>Čekamo da kapiten pokrene igru.</p>'}
    <div class="toolbar"><b>Ekipa ${n}/${capacity}</b>${view.host && view.players.length < capacity ? '<button class="btn sm blue" data-do="bot">+ Bot</button>' : ''}</div>
    ${players()}<button class="btn alt sm" data-do="quit">Napusti sobu</button>`;
}
function pageContent() {
  const title = `${view.emoji ? `<div class="emo">${esc(view.emoji)}</div>` : ''}
    <h1>${esc(view.title || '')}</h1>${view.sub ? `<p>${esc(view.sub)}</p>` : ''}`;
  switch (view.v) {
    case 'clock': {
      const status = view.done ? (view.missed ? '✕ STOP je istekao' : '✓ Izmereno') :
        view.active ? (view.running ? (view.auto ? '▶ Automatski start' : '▶ Merenje') : 'Tvoj red') :
          view.next ? 'Ti si sledeći!' : 'Sačekaj svoj red';
      return `<div class="team">${esc(view.team)}</div><h2>${esc(view.goal)}</h2>
        <b class="clock-status">${status}</b>
        ${view.current && !view.active ? `<p>Na redu: ${esc(view.current)}</p>` : ''}
        ${view.current && !view.running ? `<div class="count-in">
          <span>${view.active ? 'Tvoj automatski start' : 'Start saigrača'} · <b id="seconds">6</b> s</span><div><i id="clock-bar"></i></div></div>` : ''}
        ${view.active ? `<button class="btn big ${view.running ? 'red' : ''}" data-do="clock">${view.running ? 'STOP' : 'START'}</button>` : ''}`;
    }
    case 'lobby': return lobby();
    case 'wait': return title;
    case 'ready':
      return `${title}${view.team ? `<div class="team">${esc(view.team)} TIM</div>` : ''}<p>${esc(view.desc)}</p>
        <button class="btn big" data-do="ready">SPREMAN/NA!</button>
        <div class="toolbar">${settingsButton()}${fullButton()}</div>`;
    case 'choice':
      return `<h2>${esc(view.q)}</h2><div class="opts count-${view.opts.length}">${view.opts.map((label, i) =>
        `<button data-choice="${i}" class="btn opt o${i % 5}">${view.opts.length === 4 ? `<span>${'▲◆●■'[i]}</span>` : ''}${esc(label)}</button>`).join('')}</div>`;
    case 'text':
      return `<h2>${esc(view.q)}</h2><form id="guess">
        <input type="text" maxlength="30" required aria-label="Odgovor" placeholder="Pogodi reč" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="send">
        <button class="btn" type="submit">Pošalji</button></form><div class="log" aria-live="polite"></div>`;
    case 'board':
      return `${title}${view.host ? `<button class="btn big" data-do="next" ${view.canNext || view.last ? '' : 'disabled'}>${view.last ? 'PODIJUM' : 'SLEDEĆA IGRA'} →</button>
        ${testing ? '' : '<button class="btn alt" data-do="main">U sobu</button>'}` : '<p>Čekamo kapitena…</p>'}
        ${testing ? '' : players()}`;
    case 'podium':
      return `${title}${view.host ? `<button class="btn big" data-do="reset">IGRAJ PONOVO</button>
        ${testing ? '' : '<button class="btn alt" data-do="main">U sobu</button>'}` : '<p>Čekamo kapitena…</p>'}`;
    default: throw Error(`Nepoznat ekran: ${view.v}`);
  }
}
function render(message) {
  if (view && gen === message.gen) return;
  const scroll = view?.v === message.view.v ? app.scrollTop : 0;
  events?.abort();
  events = new AbortController();
  view = message.view;
  if (view.v === 'ready' && view.game === 'atlas') prepareAtlas().catch(error => console.warn('Karta će se ponovo učitati na početku igre.', error));
  if (view.v === 'ready' || view.v === 'challenge') document.querySelector('.boom')?.remove();
  gen = message.gen;
  paper = null;
  if (panel.open) {
    if (panel.dataset.kind === 'games' && view.v === 'lobby' && view.host) games();
    else if (panel.dataset.kind !== 'controls' || !['ready', 'lobby'].includes(view.v)) panel.close();
  }
  document.documentElement.style.setProperty('--tint', view.tint ?? colors[profile.color]);
  app.className = view.v;
  if (view.v === 'pad') pad(app, view, gen, prefs, send, () => lastLatency, events.signal, profile);
  else if (view.v === 'draw') paper = drawing(app, view, act, events.signal);
  else if (view.v === 'challenge') challengePad(app, view, act, events.signal);
  else if (view.v === 'party') partyPad(app, view, act, events.signal);
  else if (view.v === 'visual') visualPad(app, view, act, events.signal);
  else app.innerHTML = pageContent();
  app.scrollTop = view.v === 'party' ? 0 : scroll;
  if (testing) {
    window.focus();
    if (view.v === 'text') app.querySelector('input').focus();
  }
}
function leave(error = '') {
  setPaused(false);
  events?.abort();
  if (socket?.ws?.readyState === WebSocket.OPEN) socket.send({ t: 'bye' });
  socket?.close();
  socket = view = paper = null;
  clearInterval(ping);
  clearTimeout(popup);
  panel.close();
  notice('');
  if (!testing) storage.set('session', 'vi_pad', null);
  join(error);
}
function effect({ k, s }) {
  if (!['ko', 'goal', 'win', 'hit', 'sad'].includes(k)) return;
  document.querySelector('.boom')?.remove();
  const el = document.createElement('div');
  el.className = `boom b-${k}`;
  const happy = k === 'goal' || k === 'win';
  el.innerHTML = `<img class="bi" src="${portrait(colors[profile.color], profile.avatar, happy ? 'happy' : 'dead')}" width="150" height="150" alt="">
    <div class="bt">${esc(s)}</div>`;
  el.addEventListener('animationend', e => { if (e.target === el) el.remove(); });
  document.body.append(el);
}
function hello() {
  send({ t: 'hello', b: build, ...profile, fresh: true });
}
function setPaused(value) {
  if (app.inert === value) return;
  app.inert = value;
  document.body.classList.toggle('frozen', value);
  if (value) {
    panel.close();
    window.dispatchEvent(new Event('gamepause'));
  } else {
    app.dispatchEvent(new Event('resumed'));
    for (const button of app.querySelectorAll('.opt, [data-do="clock"]')) button.disabled = false;
  }
}
function receive(msg) {
  switch (msg.t) {
    case 'paused': setPaused(msg.value); break;
    case 'geoCheck':
      if (view?.kind === 'geo' && gen === msg.gen) geoFeedback(app, msg, view.letter);
      break;
    case 'partyTime': {
      const clock = app.querySelector('[data-time]');
      if (clock && gen === msg.gen) {
        clock.textContent = msg.seconds;
        clock.classList.toggle('urgent', msg.seconds <= 3);
      }
      break;
    }
    case 'clockBar': {
      const bar = document.getElementById('clock-bar');
      if (bar && gen === msg.gen) {
        bar.style.transform = `scaleX(${msg.left})`;
        document.getElementById('seconds').textContent = msg.seconds;
      }
      break;
    }
    case 'who': hello(); break;
    case 'hold': notice('Čekamo glavni ekran…'); break;
    case 'welcome':
      clearTimeout(popup);
      notice('');
      gen = undefined;
      Object.assign(profile, { name: msg.name, avatar: msg.avatar, color: msg.color });
      if (!testing) {
        storage.set('local', 'vi_profile', profile);
        const others = savedSeats().filter(item => item.code !== code || item.id !== id);
        storage.set('local', 'vi_returns', [{ code, id, name: msg.name }, ...others].slice(0, 12));
        storage.set('session', 'vi_pad', { code, id });
        history.replaceState(null, '', `/play.html?s=${code}`);
      }
      send({ t: 'pi', ts: performance.now() });
      break;
    case 'view': render(msg); break;
    case 'st': {
      const el = document.getElementById('stat');
      if (el) {
        el.textContent = msg.s;
        el.hidden = !msg.s;
      }
      break;
    }
    case 'hud': {
      const el = document.getElementById('hud');
      if (el) el.textContent = msg.s || view.title || '';
      break;
    }
    case 'ink':
      if (paper && msg.gen === gen) {
        if (msg.extend) paper.extend(msg.pts);
        else if (msg.pts) paper.stroke(msg.c, msg.w, msg.pts);
        else paper.fill(msg.c, msg.x, msg.y);
      }
      break;
    case 'fx': effect(msg); break;
    case 'po': lastLatency = Math.round(performance.now() - msg.ts); break;
    case 'buzz':
      if (prefs.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(msg.ms);
      break;
    case 'full': leave('Soba je puna.'); break;
    case 'taken': leave('Ime je zauzeto. Za povratak koristi isti telefon i pregledač ili izaberi drugo ime.'); break;
    case 'closed': leave('Soba je zatvorena.'); break;
    case 'kicked': leave('Uklonjen si iz sobe.'); break;
    case 'old':
    case 'hostold': leave('Osveži TV i telefon da koriste isto izdanje.'); break;
    default: console.warn('Nepoznata poruka:', msg.t);
  }
}
function connect() {
  if (socket) return;
  notice('Povezivanje…');
  socket = new Connection(() => `${relay}/room/${code}?role=pad&id=${id}`);
  socket.onmsg = receive;
  socket.onstate = online => {
    if (online) hello();
    else notice('Povezivanje sa sobom…');
  };
  socket.onfatal = reason => leave({
    4000: 'Ovaj kontroler je otvoren u drugom prozoru.',
    4004: 'Soba ne postoji. Proveri kod na TV-u.',
    4008: 'Soba je puna.'
  }[reason] ?? `Ne mogu da se pridružim sobi (${reason}).`);
  ping = setInterval(() => {
    if (socket.ws?.readyState === WebSocket.OPEN) send({ t: 'pi', ts: performance.now() });
  }, 1800);
  socket.open();
}

function clockTap(button) {
  if (app.inert || button.disabled || !view?.active) return;
  button.disabled = true;
  act('clock', { running: view.running });
}
document.addEventListener('pointerdown', event => {
  if (event.button !== 0 || !event.isPrimary) return;
  const button = event.target.closest('[data-do="clock"]');
  if (button) clockTap(button);
});
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const data = button.dataset;
  if ('color' in data || 'hat' in data || 'face' in data) {
    if (data.color) profile.color = Number(data.color);
    const hat = (profile.avatar % 16 + Number(data.hat ?? 0) + 14) % 14;
    const face = (Math.floor(profile.avatar / 16) + Number(data.face ?? 0) + 5) % 5;
    profile.avatar = avatarId(hat + 16 * face);
    app.querySelector('.prev').innerHTML = avatar(profile, 95);
    looks();
  }
  if (data.pref) {
    prefs[data.pref] = Number(data.size);
    storage.set('local', 'vi_controls', prefs);
    applyPrefs();
    controls();
  }
  switch (data.do) {
    case 'clock':
      if (!event.detail) clockTap(button);
      break;
    case 'controls': controls(); break;
    case 'full': full(true); break;
    case 'looks': looks(); break;
    case 'games': games(); break;
    case 'close': panel.close(); break;
    case 'quit': leave(); break;
    case 'ready':
    case 'start':
    case 'bot':
    case 'reset':
    case 'main': act(data.do); break;
    case 'sound': act('set', { s: { sound: !view.settings.sound } }); break;
    case 'next': act('next', { k: view.k }); break;
  }
  if (data.length) act('set', { s: { len: Number(data.length) } });
  if (data.game) act('toggle', { id: data.game });
  if (data.only) {
    act('set', { s: { len: 1, off: view.games.filter(g => g.id !== data.only).map(g => g.id) } });
    panel.close();
  }
  if (data.filter) {
    const off = view.games.filter(g => data.filter === 'solo' ? g.team : data.filter === 'teams' && !g.team);
    act('set', { s: { off: off.map(g => g.id) } });
  }
  if ('kick' in data || 'crown' in data) {
    const p = view.players[Number(data.kick ?? data.crown)];
    act('kick' in data ? 'kick' : 'crown', { i: p.i, n: p.name });
  }
  if ('choice' in data) {
    act('choice', { i: Number(data.choice) });
    for (const answer of app.querySelectorAll('.opt')) answer.disabled = true;
  }
});
panel.addEventListener('change', event => {
  const input = event.target;
  if (!input.dataset.pref) return;
  prefs[input.dataset.pref] = input.checked;
  applyPrefs();
  storage.set('local', 'vi_controls', prefs);
});
app.addEventListener('submit', event => {
  if (event.target.id !== 'guess') return;
  event.preventDefault();
  const input = event.target.querySelector('input');
  const guess = input.value.trim();
  if (!guess) return;
  act('text', { s: guess });
  const log = app.querySelector('.log');
  const row = document.createElement('div');
  row.textContent = guess;
  log.prepend(row);
  if (log.children.length > 6) log.lastChild.remove();
  input.value = '';
  input.focus();
});
window.addEventListener('keydown', event => {
  if (app.inert || panel.open || event.repeat || event.target.matches('input,button')) return;
  if (view?.v === 'choice' && /^[1-7]$/.test(event.key)) app.querySelector(`[data-choice="${Number(event.key) - 1}"]`)?.click();
  if (event.key === 'Enter' && view?.v === 'ready') act('ready');
  if (event.code === 'Space' && view?.v === 'clock') {
    event.preventDefault();
    app.querySelector('[data-do="clock"]').click();
  }
});
applyPrefs();
if (testing || seat?.code === code) connect();
else join();
