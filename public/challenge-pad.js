import { cells, edge, validRoute } from './grid.js';
import { escapeText as esc } from './paint-4vwk3EW5.js';

export function challengePad(root, view, act, signal) {
  const { kind, round, prompt, size, puzzle } = view;
  const answer = value => act('answer', { round, value });
  const title = `Runda ${round} / ${view.rounds}${puzzle ? ` · ${esc(prompt)}` : ''}`;
  const send = '<button class="btn confirm" type="submit">Potvrdi ✓</button>';
  if (kind === 'dots') {
    root.innerHTML = `<div class="estimate"><b>${title}</b><h2>Koliko tačkica?</h2>
      <form><input type="number" required min="10" max="200" step="1" inputmode="numeric"
        aria-label="Broj tačkica" placeholder="10–200" autocomplete="off">${send}</form></div>`;
    const input = root.querySelector('input');
    root.querySelector('form').onsubmit = event => {
      event.preventDefault();
      input.blur();
      answer(input.valueAsNumber);
    };
    return;
  }
  if (kind === 'split') {
    root.innerHTML = `<div class="estimate"><b>${title}</b><h2>${esc(prompt)}</h2>
      <p>Meri od žutog kraja ka belom i dalje.</p>
      <form><div class="ruler ${view.right ? 'right' : ''}">
        <input type="range" min="-500" max="1500" value="500" aria-label="Položaj na liniji i produžecima">
      </div>${send}</form></div>`;
    const slider = root.querySelector('input');
    slider.oninput = () => slider.parentElement.classList.add('moved');
    root.querySelector('form').onsubmit = event => {
      event.preventDefault();
      answer(slider.valueAsNumber);
    };
    return;
  }
  const label = puzzle ? 'Spoji 1 → 6' : `Označi ${size} polja`;
  root.innerHTML = `<section class="matrix-task${puzzle ? ' route' : ''}">
    <header><b>${title} · <span data-time>${view.seconds}</span> s</b><h2>${label}</h2><output aria-live="polite"></output></header>
    <div class="matrix">${cells.map(i => {
      const stop = puzzle ? puzzle.stops.indexOf(i) + 1 : 0;
      const right = puzzle?.walls.includes(edge(i, i + 1));
      const below = puzzle?.walls.includes(edge(i, i + 5));
      return `<button class="tile${right ? ' wall-r' : ''}${below ? ' wall-b' : ''}" data-cell="${i}"
        aria-label="Red ${1 + Math.floor(i / 5)}, kolona ${1 + i % 5}${stop ? `, broj ${stop}` : ''}">${stop ? `<b>${stop}</b>` : ''}</button>`;
    }).join('')}</div>
    <footer>${puzzle ? '<button class="btn alt" data-back>↶ Nazad</button><button class="btn blue" data-reset>Iz početka</button>' : send}</footer>
  </section>`;
  const grid = root.querySelector('.matrix');
  const output = root.querySelector('output');
  const tiles = [...grid.children];
  const selected = new Set();
  let path = view.path?.slice();
  function paint() {
    for (const [i, button] of tiles.entries()) {
      const active = puzzle ? path.includes(i) : selected.has(i);
      button.setAttribute('aria-pressed', active);
      button.classList.toggle('tip', path?.at(-1) === i);
    }
    if (puzzle) {
      for (const [cell, tile] of tiles.entries()) {
        const pos = path.indexOf(cell);
        const link = tile.querySelector('i');
        if (pos < 0 || pos === path.length - 1) {
          link?.remove();
        } else if (!link) {
          const segment = document.createElement('i');
          segment.style.transform = `rotate(${({1:0, '-1':180, 5:90, '-5':270})[path[pos + 1] - cell]}deg)`;
          tile.append(segment);
        }
      }
      const next = puzzle.stops.findIndex(cell => !path.includes(cell));
      output.textContent = `${path.length}/25 · ${next < 0 ? 'Spojeno!' : `Sledeći: ${next + 1}`}`;
      root.querySelector('[data-back]').disabled = path.length === 1;
    } else {
      output.textContent = selected.size === size ? 'Spremno · potvrdi izbor' : `Još ${size - selected.size} · ${selected.size}/${size}`;
      root.querySelector('.confirm').disabled = selected.size !== size;
    }
  }
  paint();
  if (!puzzle) {
    grid.onclick = event => {
      const tile = event.target.closest('[data-cell]');
      if (!tile) return;
      const i = Number(tile.dataset.cell);
      if (selected.has(i)) selected.delete(i);
      else if (selected.size < size) selected.add(i);
      paint();
    };
    root.querySelector('.confirm').onclick = () => answer([...selected]);
    return;
  }
  function change(next) {
    if (!validRoute(next, puzzle)) {
      output.textContent = next.at(-1) === puzzle.stops.at(-1) && next.length < 25 ?
        'Do broja 6 tek na kraju!' : 'Prati redosled i zidove';
      return;
    }
    path = next;
    paint();
    act('route', { round, value: path });
  }
  function visit(tile, dragging) {
    if (!tile || !grid.contains(tile)) return;
    const cell = Number(tile.dataset.cell);
    if (cell === path.at(-1)) return;
    const pos = path.indexOf(cell);
    if (pos >= 0) {
      if (!dragging || pos === path.length - 2) change(path.slice(0, pos + 1));
    } else {
      const last = path.at(-1);
      const sameRow = Math.floor(last / 5) === Math.floor(cell / 5);
      if (dragging && (sameRow || last % 5 === cell % 5)) {
        const delta = Math.sign(cell - last) * (sameRow ? 1 : 5);
        const line = [];
        for (let i = last + delta; i !== cell; i += delta) line.push(i);
        change([...path, ...line, cell]);
      } else change([...path, cell]);
    }
  }
  root.querySelector('[data-back]').onclick = () => change(path.slice(0, -1));
  root.querySelector('[data-reset]').onclick = () => change(path.slice(0, 1));
  let finger;
  grid.onpointerdown = event => {
    if (finger !== undefined || event.button !== 0) return;
    finger = event.pointerId;
    grid.setPointerCapture(finger);
    visit(event.target.closest('[data-cell]'), false);
  };
  grid.onpointermove = event => {
    if (finger !== event.pointerId) return;
    const samples = event.getCoalescedEvents?.();
    for (const point of samples?.length ? samples : [event]) {
      visit(document.elementFromPoint(point.clientX, point.clientY)?.closest('[data-cell]'), true);
    }
  };
  grid.onlostpointercapture = () => { finger = undefined; };
  window.addEventListener('gamepause', () => { finger = undefined; }, { signal });
  grid.onclick = event => { if (!event.detail) visit(event.target.closest('[data-cell]'), false); };
  window.addEventListener('keydown', event => {
    const delta = {ArrowLeft:-1, ArrowRight:1, ArrowDown:5, ArrowUp:-5}[event.key];
    if (!delta || root.inert) return;
    event.preventDefault();
    visit(tiles[path.at(-1) + delta], true);
  }, { signal });
}
