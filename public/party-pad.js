import { escapeText as esc } from './paint-4vwk3EW5.js';

let atlas;
export function prepareAtlas() {
  atlas ??= fetch('/atlas.json').then(async response => {
    if (!response.ok) throw Error(`Karta: ${response.status}`);
    const countries = await response.json();
    return countries.map(c => `<path data-id="${c.id}" d="${c.path}" fill-rule="evenodd"/>`).join('');
  }).catch(error => {
    atlas = null;
    throw error;
  });
  return atlas;
}
async function mapPad(root, view, submit, signal) {
  root.innerHTML = `<h2>${view.round}/5 · ${esc(view.name)} · <span data-time>20</span> s</h2>
    <div class="world">Učitavanje karte…</div>
    <small>Raširi prste za zum · prevuci kartu · tapni državu</small>
    <div class="zoom"><button class="btn alt" data-zoom=".6">−</button>
    <button class="btn alt" data-zoom="0">Ceo svet</button><button class="btn alt" data-zoom="1.7">+</button></div>
    <button class="btn confirm" disabled>Potvrdi oznaku</button>`;
  const paths = await prepareAtlas();
  if (signal.aborted) return;
  const world = root.querySelector('.world');
  const confirm = root.querySelector('.confirm');
  world.innerHTML = `<svg aria-label="Karta sveta" viewBox="0 0 3600 1800">${paths}</svg>`;
  const svg = world.firstElementChild;
  let z = 1, x = 1800, y = 900, selected, dragged;
  const pointers = new Map();
  const unit = () => Math.min(svg.clientWidth / 3600, svg.clientHeight / 1800) * z;
  function paint() {
    x = Math.max(1800 / z, Math.min(3600 - 1800 / z, x));
    y = Math.max(900 / z, Math.min(1800 - 900 / z, y));
    svg.setAttribute('viewBox', `${x - 1800/z} ${y - 900/z} ${3600/z} ${1800/z}`);
  }
  function zoom(factor, dx = 0, dy = 0) {
    const old = unit();
    z = Math.max(1, Math.min(32, z * factor));
    x += dx * (1 / old - 1 / unit());
    y += dy * (1 / old - 1 / unit());
    paint();
  }
  for (const b of root.querySelectorAll('[data-zoom]')) b.onclick = () => zoom(Number(b.dataset.zoom));
  svg.onwheel = e => {
    e.preventDefault();
    const r = svg.getBoundingClientRect();
    zoom(e.deltaY < 0 ? 1.4 : .72, e.clientX - r.left - r.width/2, e.clientY - r.top - r.height/2);
  };
  svg.onpointerdown = e => {
    if (!pointers.size) dragged = false;
    else dragged = true;
    pointers.set(e.pointerId, e);
    svg.setPointerCapture(e.pointerId);
  };
  svg.onpointermove = e => {
    const before = pointers.get(e.pointerId);
    if (!before) return;
    const dx = e.clientX - before.clientX, dy = e.clientY - before.clientY;
    if (!dragged && Math.hypot(dx, dy) < 5) return;
    dragged = true;
    const other = [...pointers.values()].find(p => p !== before);
    if (other) {
      const dist = p => Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY);
      const r = svg.getBoundingClientRect();
      zoom(dist(e) / Math.max(dist(before), 1), other.clientX - r.left - r.width/2, other.clientY - r.top - r.height/2);
    } else {
      x -= dx / unit();
      y -= dy / unit();
      paint();
    }
    pointers.set(e.pointerId, e);
  };
  svg.onpointerup = e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    const path = document.elementFromPoint(e.clientX, e.clientY)?.closest('path[data-id]');
    if (dragged || !path || !svg.contains(path)) return;
    selected?.classList.remove('marked');
    selected = path;
    path.classList.add('marked');
    confirm.disabled = false;
  };
  svg.onlostpointercapture = e => pointers.delete(e.pointerId);
  window.addEventListener('gamepause', () => pointers.clear(), { signal });
  confirm.onclick = () => {
    confirm.disabled = true;
    submit(Number(selected.dataset.id));
  };
}

export function geoFeedback(root, msg, letter) {
  const form = root.querySelector('form.geo-list');
  if (!form || form.dataset.revision !== String(msg.revision)) return;
  const labels = { known: '✓ U bazi', unknown: '? Nije u bazi · glasanje', initial: `✗ Počni na ${letter}`, invalid: '✗ Proveri unos', empty: '' };
  for (const input of form.querySelectorAll('input')) {
    const state = msg.status[Number(input.name)];
    input.dataset.state = state;
    input.nextElementSibling.textContent = labels[state];
  }
  const button = root.querySelector('.confirm');
  button.disabled = msg.status.some(s => s === 'invalid' || s === 'initial');
  button.textContent = button.disabled ? 'Ispravi crvena polja' :
    msg.status.includes('unknown') ? 'Predaj i pošalji na glasanje' : 'Potvrdi ✓';
}

export function partyPad(root, view, act, signal) {
  root.classList.add(`task-${view.kind}`);
  const submit = (value, draft = false) => act('answer', { value, draft });
  const button = '<button class="btn confirm" type="submit">Potvrdi ✓</button>';
  if (view.kind === 'atlas') {
    mapPad(root, view, submit, signal).catch(error => {
      console.error(error);
      if (!signal.aborted) root.textContent = 'Karta se nije učitala. Proveri vezu.';
    });
    return;
  }
  if (view.kind === 'geo') {
    root.innerHTML = `<h2>Slovo ${esc(view.letter)} · <span data-time>75</span> s</h2>
      <small>Može bez kvačica · automatsko čuvanje</small>
      <form class="geo-list">${view.fields.map((name, i) => name ?
        `<label>${esc(name)}<input name="${i}" maxlength="42" autocomplete="off" autocorrect="off" spellcheck="false"><small aria-live="polite"></small></label>` : '').join('')}
      </form>${button}`;
    const form = root.querySelector('form');
    const values = () => view.fields.map((name, i) => name ? form.elements.namedItem(String(i)).value : '');
    form.id = 'geo-answers';
    const confirm = root.querySelector('.confirm');
    confirm.setAttribute('form', form.id);
    const inputs = [...form.querySelectorAll('input')];
    inputs.forEach((input, index) => {
      input.enterKeyHint = index === inputs.length - 1 ? 'done' : 'next';
      input.onkeydown = e => {
        if (e.key !== 'Enter' || e.isComposing) return;
        e.preventDefault();
        if (inputs[index + 1]) inputs[index + 1].focus();
        else input.blur();
      };
    });
    let revision = 0;
    function check(event) {
      form.dataset.revision = String(++revision);
      confirm.disabled = true;
      confirm.textContent = 'Provera…';
      if (event?.target.tagName === 'INPUT') {
        event.target.dataset.state = 'pending';
        event.target.nextElementSibling.textContent = 'Provera…';
      }
      act('answer', { value: values(), draft: true, revision });
    }
    form.oninput = check;
    root.addEventListener('resumed', check, { signal });
    form.onsubmit = e => {
      e.preventDefault();
      if (!confirm.disabled) act('answer', { value: values(), revision });
    };
    return;
  }
  if (view.kind === 'pick') {
    root.innerHTML = `<span><b data-time>${view.seconds}</b> s</span><h2 class="prompt">${esc(view.title)}</h2>
      <p>${esc(view.note)}</p><div class="picks">${view.options.map((label, i) =>
        `<button class="btn opt o${i % 5}" data-pick="${i}">${esc(label)}</button>`).join('')}</div>`;
    for (const choice of root.querySelectorAll('[data-pick]')) choice.onclick = () => submit(Number(choice.dataset.pick));
    return;
  }
  if (view.kind === 'entry') {
    root.innerHTML = `<span><b data-time>${view.seconds}</b> s</span><h2>${esc(view.title)}</h2><p>${esc(view.note)}</p>
      <form class="word-form"><input required maxlength="6" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Broj">${button}</form>`;
    const input = root.querySelector('input');
    root.querySelector('form').onsubmit = event => {
      event.preventDefault();
      submit(input.value);
    };
    input.focus();
    return;
  }
  if (view.kind === 'author') {
    root.innerHTML = `<span><b data-time>${view.seconds}</b> s</span><h2 class="prompt">${esc(view.title)}, ali…</h2>
      <p>Izaberi nastavak ili smisli svoj. Cilj je da se ekipa podeli!</p>
      <div class="picks one">${view.options.map((label, i) =>
        `<button class="btn opt o${i % 5}" data-pick="${i}">${esc(label)}</button>`).join('')}</div>
      <form class="word-form"><input required minlength="3" maxlength="90" autocomplete="off" aria-label="Tvoj nastavak" placeholder="Tvoj nastavak">${button}</form>`;
    for (const choice of root.querySelectorAll('[data-pick]')) choice.onclick = () => submit(view.options[Number(choice.dataset.pick)]);
    root.querySelector('form').onsubmit = event => {
      event.preventDefault();
      submit(root.querySelector('input').value);
    };
    return;
  }
  if (view.kind === 'report') {
    root.innerHTML = `<h2>Ukupno: ${view.total}</h2>${view.fields.map((field, i) => field ?
      `<p>${esc(field)} · ${esc(view.row[i] || '—')} <b>+${view.points[i]}</b></p>` : '').join('')}`;
    return;
  }
  if (view.kind === 'review') {
    root.innerHTML = `<h2>Glasanje · <span data-time>30</span> s</h2><p>Van baze · označi samo tačne.</p>
      <form class="geo-list">${view.items.map((item, i) => item ?
        `<label class="vote"><input type="checkbox" value="${i}">${esc(item)}</label>` : '').join('')}${button}</form>`;
    root.querySelector('form').onsubmit = e => {
      e.preventDefault();
      submit([...root.querySelectorAll(':checked')].map(el => Number(el.value)));
    };
    return;
  }
  const five = view.kind === 'five';
  const rows = five ? Array.from({ length: 6 }, (_, i) => {
    const row = view.rows[i];
    return Array.from({ length: 5 }, (_, j) =>
      `<b class="mark${row?.marks[j] ?? ''}">${esc(row?.word[j] || '')}</b>`).join('');
  }).join('') : '';
  root.innerHTML = five ? `<h2>Pokušaj ${view.rows.length + 1}/6 · <span data-time>${view.seconds}</span> s</h2><div class="letter-board">${rows}</div>
    <small>🟩 Na mestu · 🟨 Drugo mesto · ⬜ Nema ga</small>` :
    `<h2>Tvoj potez · <span data-time>${view.seconds}</span> s</h2><p>${view.prefix ? `Poslednja reč: ${esc(view.previous)}` : 'Ti počinješ!'}</p>
    <strong>${view.prefix ? 'Počni na ' + esc(view.prefix.toUpperCase()) : 'Slobodna reč'}…</strong><p>Najmanje 3 slova · bez ponavljanja i završetka KA</p>`;
  root.insertAdjacentHTML('beforeend', `<form class="word-form"><input required maxlength="${five ? 5 : 24}"
    autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Reč"
    placeholder="${five ? '5 slova' : 'Tvoja reč'}">${button}</form><p role="alert">${esc(view.error || '')}</p>`);
  const input = root.querySelector('input');
  root.querySelector('form').onsubmit = event => {
    event.preventDefault();
    submit(input.value);
    input.select();
  };
  input.focus();
}
