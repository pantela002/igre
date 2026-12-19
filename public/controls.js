import { clamp, escapeText as esc, inks, Paper, sizes } from './paint-4vwk3EW5.js';

function track(element, start, move, end, signal) {
  let active;
  element.addEventListener('pointerdown', event => {
    if (event.button !== 0 || active !== undefined) return;
    event.preventDefault();
    active = event.pointerId;
    element.setPointerCapture(active);
    start(event);
  }, { signal });
  element.addEventListener('pointermove', event => {
    if (event.pointerId === active) move(event);
  }, { signal });
  function cancel(event) {
    if (active === undefined || event && event.pointerId !== active) return;
    active = undefined;
    end(event?.type === 'pointerup');
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    element.addEventListener(name, cancel, { signal });
  }
  return () => cancel();
}

function stick(element, fixed, change, release, signal) {
  const base = element.querySelector('.base');
  const knob = base.querySelector('.knob');
  let x, y, radius;
  const aim = element.classList.contains('aim');
  function resize() {
    const max = aim ? 108 : Number(getComputedStyle(element).getPropertyValue('--diameter')) || 232;
    const inset = aim ? 30 : 14;
    const diameter = Math.max(1, Math.min(max, element.clientWidth - 14, element.clientHeight - inset));
    base.style.width = base.style.height = `${diameter}px`;
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(element);
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  function move(event) {
    const dx = (event.clientX - x) / radius;
    const dy = (event.clientY - y) / radius;
    const length = Math.hypot(dx, dy);
    const scale = length <= .08 ? 0 : (Math.min(length, 1) - .08) / (.92 * length);
    knob.style.transform = `translate(${dx * scale * radius}px,${dy * scale * radius}px)`;
    change(dx * scale, dy * scale, event.type === 'pointerdown');
  }
  return track(element, event => {
    const rect = element.getBoundingClientRect();
    const ring = base.getBoundingClientRect();
    const half = ring.width / 2;
    const left = rect.left + element.clientLeft;
    const top = rect.top + element.clientTop;
    radius = Math.max(1, half * .56);
    const cx = ring.left + half, cy = ring.top + ring.height / 2;
    // Touching a direction on the visible ring must never recenter it under the finger.
    const anchored = fixed || Math.hypot(event.clientX - cx, event.clientY - cy) <= half;
    x = anchored ? cx : clamp(event.clientX, left + half, left + element.clientWidth - half);
    y = anchored ? cy : clamp(event.clientY, top + half, top + element.clientHeight - half);
    base.style.left = `${x - left}px`;
    base.style.top = `${y - top}px`;
    base.classList.add('down');
    move(event);
  }, move, completed => {
    base.classList.remove('down');
    base.style.left = base.style.top = knob.style.transform = '';
    release(completed);
  }, signal);
}

const arrows = `<svg class="arrows" viewBox="0 0 100 100" aria-hidden="true">
  ${[0, 90, 180, 270].map(angle => `<path transform="rotate(${angle} 50 50)" d="M44 12 50 6 56 12"/>`).join('')}
</svg>`;
const base = `<div class="base">${arrows}<div class="knob"></div></div>`;
const raceIcons = [
  '<path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor"/>',
  '<path d="M4 21c0-6 12-4 12-10 0-3-3-5-9-5m4-4L7 6l4 4M10 21c0-3 10-3 10-10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
];

export function pad(root, view, gen, prefs, send, latency, signal, profile) {
  const race = view.steering;
  root.classList.toggle('with-stick', view.stick);
  root.classList.toggle('with-actions', !!view.btns.length);
  root.classList.toggle('racing', !!race);
  const split = !view.stick && view.btns[0].l.includes('LEVO');
  const raceButton = i => `<svg viewBox="0 0 24 24" aria-hidden="true">${raceIcons[i]}</svg>
    <strong>${i ? 'DRIFT' : 'TURBO'}</strong><small>${i ? 'Drži u krivini' : 'Dodirni'}</small>`;
  const buttons = view.btns.map((button, i) => `
    <button class="pbtn${button.aim ? ' aim' : ''}" style="--c:${button.c}" data-pad="${i}">
      ${button.aim ? `<span class="al">${esc(button.l)}</span>${base}` : race ? raceButton(i) : esc(button.l)}
    </button>`).join('');
  root.innerHTML = `<header class="pad-head">
      <b class="player-tag"><i></i>${esc(profile.name)}</b>
      <div class="hud" id="hud">${esc(view.title || (race ? 'Formule' : ''))}${view.seconds ? ` · <span data-time>${view.seconds}</span> s` : ''}</div>
      <div class="stat" id="stat" hidden></div></header>
    ${view.stick ? `<div class="steering">
      <div class="zone" aria-label="${race ? 'Smer i gas' : 'Džojstik'}">${base}</div>
      <div class="stick-label">${race ? 'SMER I GAS' : esc(view.stickLabel || view.btns[0]?.moveLabel || 'KRETANJE')}<span class="direction">Povuci palcem</span></div>
    </div>` : ''}
    ${buttons ? `<div class="bs${!view.stick && view.btns.length === 1 ? ' solo' : ''}${split ? ' lr' : ''}">
      ${buttons}</div>` : ''}`;
  const session = crypto.getRandomValues(new Uint32Array(1))[0];
  const presses = [0, 0], aim = [0, 0, 0, 0], keys = new Set();
  const cancel = [];
  let x = 0, y = 0, held = 0, seq = 0, animation, lastPacket = -Infinity;
  const round = n => Math.round(n * 1000) / 1000;
  // Press counters preserve quick taps even when both edges arrive inside one TV tick.
  function transmit() {
    cancelAnimationFrame(animation);
    animation = undefined;
    lastPacket = performance.now();
    send([gen, session, seq++, round(x), round(y), held, ...presses, latency(), ...aim.map(round)]);
  }
  function schedule() {
    if (performance.now() - lastPacket >= 1000 / 60) transmit();
    else animation ??= requestAnimationFrame(transmit);
  }
  const controls = [...root.querySelectorAll('[data-pad]')];
  const stickBase = root.querySelector('.zone .base');
  const direction = root.querySelector('.direction');
  function steer(dx, dy, immediate) {
    x = dx;
    y = dy;
    const power = Math.min(1, Math.hypot(x, y));
    const angle = Math.round(Math.atan2(y, x) * 4 / Math.PI);
    const label = power ? `${'→↘↓↙←↖↑↗'[(angle + 8) % 8]}  ${Math.round(power * 100)}%` :
      view.keepDirection ? 'Miruješ · 0%' : 'Povuci palcem';
    if (direction.textContent !== label) direction.textContent = label;
    if (immediate) transmit();
    else schedule();
  }
  function press(i, down, completed = true) {
    if (!controls[i] || !!(held & 1 << i) === down) return;
    if (down) held |= 1 << i;
    else held &= ~(1 << i);
    controls[i].classList.toggle('down', down);
    if (view.btns[i].aim ? !down && completed : down) presses[i]++;
    transmit();
  }
  if (view.stick) {
    cancel.push(stick(root.querySelector('.zone'), prefs.fixed || view.keepDirection, steer, completed => {
      if (view.keepDirection && completed) {
        const radius = stickBase.getBoundingClientRect().width * .28;
        stickBase.querySelector('.knob').style.transform = `translate(${x * radius}px,${y * radius}px)`;
        transmit();
      }
      else steer(0, 0, true);
    }, signal));
  }
  controls.forEach((element, i) => {
    if (view.btns[i].aim) {
      cancel.push(stick(element, true, (dx, dy) => {
        aim[2 * i] = dx;
        aim[2 * i + 1] = dy;
        if (held & 1 << i) schedule();
        else press(i, true);
      }, completed => press(i, false, completed), signal));
    } else {
      cancel.push(track(element, () => press(i, true), () => {}, () => press(i, false), signal));
    }
  });
  function keyboard(e, down) {
    if (root.inert || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const code = e.code;
    const index = split && code === 'ArrowLeft' || code === 'Space' ? 0 :
      split && code === 'ArrowRight' || code === 'KeyX' ? 1 : -1;
    if (index !== -1) {
      e.preventDefault();
      if (view.btns[index]?.aim && down) aim.splice(2 * index, 2, x, y);
      press(index, down);
    } else if (view.stick && /^(Arrow(Left|Right|Up|Down)|Key[WASD])$/.test(code)) {
      e.preventDefault();
      if (down) keys.add(code);
      else keys.delete(code);
      if (view.keepDirection && !down && !keys.size) return;
      const key = (a, b) => Number(keys.has(a) || keys.has(b));
      x = key('ArrowRight', 'KeyD') - key('ArrowLeft', 'KeyA');
      y = key('ArrowDown', 'KeyS') - key('ArrowUp', 'KeyW');
      const distance = 55 / Math.max(1, Math.hypot(x, y));
      stickBase.classList.toggle('down', !!(x || y));
      stickBase.querySelector('.knob').style.transform = `translate(${distance * x}%,${distance * y}%)`;
      steer(x, y, true);
    }
  }
  function reset() {
    for (const stop of cancel) stop();
    keys.clear();
    if (stickBase) {
      stickBase.classList.remove('down');
      stickBase.querySelector('.knob').style.transform = '';
      direction.textContent = 'Povuci palcem';
    }
    controls.forEach(button => button.classList.remove('down'));
    x = y = held = 0;
    aim.fill(0);
    transmit();
  }
  window.addEventListener('keydown', e => keyboard(e, true), { signal });
  window.addEventListener('keyup', e => keyboard(e, false), { signal });
  window.addEventListener('blur', reset, { signal });
  window.addEventListener('gamepause', reset, { signal });
  window.addEventListener('resize', reset, { signal });
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); }, { signal });
  const keepAlive = setInterval(transmit, 350);
  signal.addEventListener('abort', () => {
    clearInterval(keepAlive);
    cancelAnimationFrame(animation);
  });
  transmit();
}

export function drawing(root, view, act, signal) {
  const art = new Paper();
  let color = 0, size = 1, tool = 'line';
  root.innerHTML = `<div class="dw">
    <div class="tools">${sizes.map((width, i) => `<button class="tb" data-size="${i}" aria-label="Četkica ${i + 1}"><i style="width:${6 + i * 5}px;height:${6 + i * 5}px"></i></button>`).join('')}
      <button class="tb" data-tool="erase" aria-label="Gumica">🧽</button>
      <button class="tb" data-tool="fill" aria-label="Popuni">🪣</button>
      <button class="tb" data-tool="undo" aria-label="Poništi">↶</button>
      <button class="tb" data-tool="clear" aria-label="Obriši sve">🗑️</button>
    </div>
    <div class="mid"><span class="word">${esc(view.word)}</span></div>
    <div class="pal">${inks.map((ink, i) => `<button class="tb" data-ink="${i}" style="background:${ink}" aria-label="Boja ${i + 1}"></button>`).join('')}</div>
  </div>`;
  root.querySelector('.mid').append(art.cv);
  if (view.shared) {
    root.classList.add('shared');
    for (const button of root.querySelectorAll('[data-tool], [data-ink="1"]')) button.remove();
    root.querySelector('.word').insertAdjacentHTML('beforeend', ' · <b data-time>8</b> s');
  }
  art.cv.setAttribute('aria-label', 'Papir za crtanje');
  function highlight() {
    for (const button of root.querySelectorAll('.tb')) {
      const data = button.dataset;
      button.classList.toggle('on', Number(data.ink) === color || Number(data.size) === size || data.tool === tool);
    }
  }
  highlight();
  let pending, frame, activeTool, pen, brush;
  function flush() {
    cancelAnimationFrame(frame);
    frame = undefined;
    if (!pending?.pts.length) return;
    act('draw', pending);
    pending = { ...pending, n: false, pts: [] };
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('.tb');
    if (!button) return;
    flush();
    const data = button.dataset;
    if ('ink' in data) {
      color = Number(data.ink);
      if (tool === 'erase') tool = 'line';
    } else if ('size' in data) {
      size = Number(data.size);
      if (tool === 'fill') tool = 'line';
    } else if (data.tool === 'undo' || data.tool === 'clear') {
      art[data.tool]();
      act(data.tool);
    } else tool = tool === data.tool ? 'line' : data.tool;
    highlight();
  }, { signal });
  function point(event) {
    const rect = art.cv.getBoundingClientRect();
    return [
      clamp(Math.round((event.clientX - rect.left) * art.cv.width / rect.width), 0, art.cv.width - 1),
      clamp(Math.round((event.clientY - rect.top) * art.cv.height / rect.height), 0, art.cv.height - 1)
    ];
  }
  track(art.cv, event => {
    const [x, y] = point(event);
    activeTool = tool;
    if (tool === 'fill') {
      art.fill(color, x, y);
      act('fill', { c: color, x, y });
      return;
    }
    pen = tool === 'erase' ? 1 : color;
    brush = size;
    art.stroke(pen, brush, [x, y]);
    pending = { c: pen, w: brush, n: true, pts: [x, y] };
    frame = requestAnimationFrame(flush);
  }, event => {
    if (activeTool === 'fill') return;
    const pts = point(event);
    art.extend(pts);
    pending.pts.push(...pts);
    if (pending.pts.length >= 400) flush();
    else frame ??= requestAnimationFrame(flush);
  }, flush, signal);
  signal.addEventListener('abort', () => cancelAnimationFrame(frame));
  return art;
}
