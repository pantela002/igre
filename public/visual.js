const ink = '#241a45', gold = '#ffdb4d';
const photos = [
  [1889, 'Pariz · Svetska izložba'],
  [1906, 'San Francisko iz vazduha'],
  [1909, 'Njujork · izgradnja Menhetnskog mosta'],
  [2006, 'Njujork · stanica Grand Central'],
  [2008, 'Njujork · Empajer stejt bilding'],
  [2009, 'Njujork · Tajms skver'],
  [2017, 'San Francisko · Golden gejt'],
  [2020, 'Rim · Koloseum']
].map(([year, title], id) => ({ year, title, id }));
const credits = ['Neurdein (?)', 'George R. Lawrence', 'Irving Underhill', 'Diliff / Janke · CC BY 2.5',
  'Daniel Schwen · CC BY-SA 4.0', 'Francisco Diez · CC BY 2.0', 'Frank Schulenburg · CC BY-SA 4.0', 'FeaturedPics · CC BY-SA 4.0'];

const pictures = [
  ['Doraemon', [208, 63, 60]],
  ['Londonski autobus', [355, 85, 47]],
  ['Njujorški taksi', [44, 100, 52]],
  ['Košarkaška lopta', [23, 82, 48]],
  ['Teniska loptica', [69, 91, 57]],
  ['Zastava Japana', [346, 85, 39]],
  ['Zastava Brazila', [153, 100, 30]],
  ['Zastava Švedske', [201, 100, 32]],
  ['Zastava Italije · levo polje', [157, 100, 29]],
  ['Zastava Ukrajine · gornje polje', [211, 100, 36]],
  ['Zastava Nemačke · donje polje', [48, 100, 50]],
  ['Zastava Francuske · levo polje', [226, 100, 16]]
].map(([title, color], id) => ({ title, color, id }));

const css = ([h, s, l]) => `hsl(${h} ${s}% ${l}%)`;
const limit = (x, a, b) => Math.min(b, Math.max(a, x));
const random = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

// The picker renders HSL. Compare the actual colors in HSV, not the raw slider values.
function hsv([h, s, l]) {
  const v = l + s / 100 * Math.min(l, 100 - l);
  return [h, v ? 200 * (v - l) / v : 0, v];
}

export function colorError(value, target) {
  const [h, s, v] = hsv(value);
  const [h0, s0, v0] = hsv(target);
  const diff = Math.abs(h - h0);
  // A gray swatch has no hue, regardless of the position of its hue slider.
  const hue = s && s0 ? Math.min(diff, 360 - diff) / 180 : Number(Boolean(s) !== Boolean(s0));
  return Math.round((hue * 100 + Math.abs(s - s0) + Math.abs(v - v0)) * 1000) / 1000;
}

let mask;
function picture(ctx, id, fill, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 220, size / 220);
  function rect(x, y, w, h, color, radius = 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  }
  function dot(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }
  if (id === 0) {
    mask ??= new Image();
    if (!mask.src) mask.src = '/toon-mask.png';
    dot(0, 0, 104, fill);
    if (mask.naturalWidth) ctx.drawImage(mask, -105, -105, 210, 210);
  } else if (id <= 2) {
    const bus = id === 1;
    rect(-101, bus ? -77 : -6, 202, bus ? 140 : 66, fill, 14);
    if (!bus) {
      rect(-66, -51, 122, 61, fill, 22);
      rect(-19, -62, 38, 12, '#fff', 3);
      for (let i = 0; i < 14; i++) rect(-84 + i * 12, i % 2 * 10 + 9, 12, 10, ink);
    }
    for (let i = 0; i < (bus ? 4 : 2); i++) {
      const left = (bus ? -91 : -54) + i * 47;
      rect(left, bus ? -66 : -42, 41, 34, '#ccedff', 5);
      if (bus) rect(left, -17, 41, 34, '#ccedff', 5);
    }
    rect(83, 28, 18, 13, gold, 4);
    for (const x of [-60, 60]) {
      dot(x, 58, 22, ink);
      dot(x, 58, 10, '#aaaec9');
    }
  } else if (id <= 4) {
    dot(0, 0, 95, fill);
    ctx.clip();
    ctx.strokeStyle = id === 3 ? ink : '#fff';
    ctx.lineWidth = 6;
    for (const sign of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(128 * sign, 0, 92, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (id === 3) {
      rect(-3, -100, 6, 200, ink);
      rect(-100, -3, 200, 6, ink);
    }
  } else {
    rect(-105, -69, 210, 138, id === 5 ? '#fff' : fill);
    if (id === 5) dot(0, 0, 42, fill);
    if (id === 6) {
      ctx.fillStyle = '#ffdf00';
      ctx.fill(new Path2D('M-88 0L0 -55L88 0L0 55Z'));
      dot(0, 0, 34, '#002776');
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 4;
      ctx.stroke(new Path2D('M-32 -10Q0 -11 30 16'));
    }
    if (id === 7) {
      rect(-105, -13, 210, 26, '#fecc02');
      rect(-39, -69, 26, 138, '#fecc02');
    }
    if (id === 8 || id === 11) {
      rect(-35, -69, 70, 138, '#fff');
      rect(35, -69, 70, 138, '#ed2939');
    }
    if (id === 9) rect(-105, 0, 210, 69, '#ffd700');
    if (id === 10) {
      rect(-105, -69, 210, 46, '#111');
      rect(-105, -23, 210, 46, '#dd0000');
    }
  }
  ctx.restore();
}

export function visualGames(Base, { text, box, tiles, pick }) {
  class Visual extends Base {
    constructor(env, id) {
      super(env);
      this.hideTimer = true;
      this.memory = id === 'shade';
      this.year = id === 'year';
      this.round = 0;
      this.offered = [];
    }
    start() {
      this.next();
    }
    next() {
      this.round++;
      this.entries = new Map();
      this.done = new Set();
      this.phase = 'prepare';
      this.left = 120;
      if (this.memory) this.target = [random(0, 359), random(36, 96), random(28, 75)];
      else {
        this.item = pick(this.year ? photos : pictures, item => `${this.year ? 'year' : 'picture'}:${item.id}`, this.offered);
        this.offered.push(this.item);
        this.target = this.year ? this.item.year : this.item.color;
        if (this.year) {
          this.image = new Image();
          this.image.src = `/moment${this.item.id}.jpg`;
        } else if (this.item.id === 0 && !mask) {
          mask = new Image();
          mask.src = '/toon-mask.png';
        }
      }
      this.hint = this.year ? 'Gledaj fotografiju na TV-u' : this.memory ? 'Zapamti boju za 1 s' : 'Vrati boju sivom delu';
      for (const p of this.ps) p.setView({ v: 'wait', emoji: '👀', title: this.hint, sub: `Runda ${this.round}/3` });
    }
    open() {
      this.phase = 'guess';
      this.left = this.year ? 900 : 600;
      for (const p of this.ps) p.setView({ v: 'visual', round: this.round, seconds: this.left / 60,
        kind: this.year ? 'year' : 'color', picture: this.year ? undefined : this.item?.id, title: this.year ? 'Koja godina?' : this.item?.title });
    }
    act(p, msg) {
      if (this.phase !== 'guess' || this.done.has(p) || msg.a !== 'answer' || msg.round !== this.round) return;
      const value = msg.value;
      if (this.year) {
        if (!Number.isInteger(value) || value < 1850 || value > 2026) return;
      } else if (!Array.isArray(value) || value.length !== 3 ||
        !value.every((n, i) => Number.isInteger(n) && n >= 0 && n <= (i ? 100 : 359))) return;
      this.entries.set(p, value);
      if (!msg.draft) {
        this.done.add(p);
        p.setView({ v: 'wait', title: 'Sačuvano!', sub: 'Čekamo ostale', emoji: '✅' });
      }
    }
    reveal() {
      this.phase = 'show';
      this.left = 360;
      this.results = this.ps.map(p => {
        const value = this.entries.get(p);
        const error = value === undefined ? Infinity : this.year ? Math.abs(value - this.target)
          : colorError(value, this.target);
        return { p, value, error };
      }).sort((a, b) => a.error - b.error);
      for (const result of this.results) {
        const { p, error, value } = result;
        result.gain = value === undefined ? 0 : this.ps.length - this.results.filter(r => r.error < error).length;
        this.add(p, result.gain);
        const sub = value === undefined ? 'Bez odgovora' : this.year ? `${value} · Tačno: ${this.target}` :
          `HSV odstupanje: ${error.toFixed(1)} · manje je bolje`;
        p.setView({ v: 'wait', title: `+${result.gain} · Ukupno ${this.sc.get(p)}`, sub, emoji: result.gain === this.ps.length ? '🏆' : '🎯' });
      }
      this.sfx('good');
    }
    update() {
      this.left--;
      if (this.phase === 'prepare' && !this.left) {
        if (this.memory) {
          this.phase = 'watch';
          this.left = 60;
          for (const p of this.ps) p.setView({ v: 'visual', kind: 'watch', color: css(this.target), round: this.round });
        } else this.open();
      } else if (this.phase === 'watch' && !this.left) this.open();
      else if (this.phase === 'guess') {
        if (this.left === 300) for (const p of this.ps) if (p.bot) {
          const value = this.year ? limit(this.target + random(-20, 20), 1850, 2026) :
            this.target.map((n, i) => i ? limit(n + random(-18, 18), 0, 100) : (n + random(-35, 35) + 360) % 360);
          this.act(p, { a: 'answer', round: this.round, value });
        }
        if (!this.left || this.done.size === this.ps.length) this.reveal();
        else if (this.left % 60 === 0) for (const p of this.ps) {
          if (!p.bot && !this.done.has(p)) p.send({ t: 'partyTime', gen: p.gen, seconds: this.left / 60 });
        }
      } else if (this.phase === 'show' && !this.left) {
        if (this.round === 3) this.over = true;
        else this.next();
      }
    }
    photo(ctx, x, y, width, height) {
      const img = this.image;
      if (!img.naturalWidth) {
        text(ctx, img.complete ? 'Fotografija nije dostupna' : 'Učitavanje…', x, y, 36, '#fff');
        return;
      }
      const scale = Math.min(width / img.width, height / img.height);
      ctx.drawImage(img, x - img.width*scale/2, y - img.height*scale/2, img.width*scale, img.height*scale);
    }
    draw(ctx) {
      tiles(ctx, '#514397', '#493d90', 90);
      if (!this.round) return;
      this.strip(ctx, p => this.sc.get(p));
      const show = this.phase === 'show';
      const title = this.phase === 'prepare' ? this.hint : show ? this.item?.title || 'Uporedi boje'
        : this.year ? 'Koje godine je snimljeno?' : this.item?.title || (this.phase === 'watch' ? 'Zapamti boju!' : 'Pogodi nijansu na telefonu');
      text(ctx, `${this.round}/3 · ${title} · ${Math.ceil(this.left / 60)} s`, 800, 125, 48, gold, { max: 1450 });
      if (this.phase === 'prepare' || this.phase === 'watch') {
        if (this.phase === 'watch') box(ctx, 115, 190, 1370, 600, 40, css(this.target), 6, ink);
        else text(ctx, this.year ? '📷' : '🎨', 800, 450, 145);
        box(ctx, 300, 817, 1000, 24, 12, ink);
        box(ctx, 300, 817, 1000 * this.left / (this.phase === 'watch' ? 60 : 120), 24, 12, gold);
      } else if (!show) {
        if (this.year) this.photo(ctx, 800, 477, 1340, 610);
        else if (this.item) picture(ctx, this.item.id, '#a6a6ae', 800, 480, 540);
        else {
          text(ctx, 'Podesi tri klizača', 800, 397, 82, '#fff');
          text(ctx, 'Nijansa · Zasićenje · Svetlina', 800, 514, 48, gold);
        }
        text(ctx, `Potvrđeno: ${this.done.size}/${this.ps.length}`, 800, 832, 40, '#fff');
      } else {
        box(ctx, 52, 200, 530, 620, 32, ink);
        if (this.year) this.photo(ctx, 317, 454, 490, 463);
        else if (this.item) picture(ctx, this.item.id, css(this.target), 317, 466, 454);
        else box(ctx, 77, 225, 480, 470, 23, css(this.target));
        text(ctx, this.year ? this.target : 'Original', 317, 754, 54, gold);
        if (this.year) text(ctx, `Wikimedia Commons · ${credits[this.item.id]}`, 317, 848, 21, '#fff', { max: 530 });
        this.results.forEach(({ p, value, gain }, i) => {
          const x = 610 + (i % 2) * 474, y = 198 + Math.floor(i/2) * 157;
          box(ctx, x, y, 451, 142, 22, ink, 4, gain === this.ps.length ? gold : p.col);
          if (value !== undefined) {
            if (this.year) text(ctx, value, x + 80, y + 73, 44, gold);
            else if (this.item) picture(ctx, this.item.id, css(value), x + 80, y + 71, 128);
            else box(ctx, x + 12, y + 12, 136, 118, 14, css(value));
          }
          text(ctx, p.name, x + 296, y + 48, 36, p.col, { max: 265 });
          text(ctx, value === undefined ? 'Bez odgovora' : `+${gain} poena`, x + 296, y + 99, 30, '#fff');
        });
      }
    }
  }
  return [
    ['shade', 'Pogodi boju', '🎨', '#a73d91', 'Zapamti boju za jednu sekundu. Na telefonu je ponovi za 10 sekundi. Tri runde, najbliža nijansa pobeđuje.'],
    ['shade2', 'Pogodi boju 2', '🖍️', '#078d83', 'Koja boja nedostaje na slici? Oboji sivi deo na telefonu. Tri runde po 10 sekundi.'],
    ['year', 'Koja godina?', '📷', '#ac6531', 'Pogodi godinu nastanka fotografije sa TV-a. Tri runde po 15 sekundi. Najbliža godina pobeđuje.']
  ].map(([id, name, emoji, color, desc]) => ({ id, name, emoji, color, desc, min: 2, team: false, startOnPlay: true,
    limit: 75, keys: [['📱', 'Podesi i potvrdi']], make: env => new Visual(env, id) }));
}

export function visualPad(root, view, act, signal) {
  if (view.kind === 'watch') {
    root.innerHTML = '<h2>Zapamti boju!</h2><div class="swatch"></div>';
    root.querySelector('.swatch').style.background = view.color;
    return;
  }
  const year = view.kind === 'year';
  const labels = year ? ['Godina'] : ['Nijansa', 'Zasićenje', 'Svetlina'];
  const values = year ? [1950] : [180, 50, 50];
  let touched = false;
  root.innerHTML = `<h2></h2><span>${view.round}/3 · <b data-time>${view.seconds}</b> s</span>
    ${year ? '<div class="year-step"><button class="btn alt" data-step="-1" aria-label="Godinu ranije">−</button><output></output><button class="btn alt" data-step="1" aria-label="Godinu kasnije">+</button></div>' : '<div class="swatch"><canvas width="400" height="400"></canvas></div>'}
    ${labels.map((label, i) => `<label>${label}<input type="range" min="${year ? 1850 : 0}"
      max="${year ? 2026 : i ? 100 : 359}" value="${values[i]}"></label>`).join('')}
    <button class="btn confirm">Potvrdi ✓</button>`;
  root.querySelector('h2').textContent = view.title || 'Pogodi boju';
  const inputs = [...root.querySelectorAll('input')];
  const send = draft => act('answer', { round: view.round, value: year ? values[0] : values, draft });
  function paint() {
    if (year) {
      root.querySelector('output').textContent = values[0];
      return;
    }
    const [h, s] = values;
    inputs[0].style.background = 'linear-gradient(90deg,red,#ff0,#0f0,cyan,blue,magenta,red)';
    inputs[1].style.background = `linear-gradient(90deg,#888,hsl(${h} 100% 50%))`;
    inputs[2].style.background = `linear-gradient(90deg,black,hsl(${h} ${s}% 50%),white)`;
    if (view.picture === undefined) root.querySelector('.swatch').style.background = css(values);
    else {
      const ctx = root.querySelector('canvas').getContext('2d');
      ctx.clearRect(0, 0, 400, 400);
      picture(ctx, view.picture, touched ? css(values) : '#a6a6ae', 200, 200, 396);
    }
  }
  paint();
  const confirm = root.querySelector('.confirm');
  confirm.disabled = view.picture !== undefined;
  if (view.picture === 0 && !mask.complete) mask.addEventListener('load', paint, { signal, once: true });
  let draftTimer;
  let lastSent = -Infinity;
  function flush() {
    clearTimeout(draftTimer);
    draftTimer = undefined;
    lastSent = performance.now();
    send(true);
  }
  signal.addEventListener('abort', () => clearTimeout(draftTimer), { once: true });
  inputs.forEach((input, i) => {
    input.oninput = () => {
      touched = true;
      confirm.disabled = false;
      values[i] = input.valueAsNumber;
      paint();
      const remaining = 32 - (performance.now() - lastSent);
      if (remaining <= 0) flush();
      else draftTimer ??= setTimeout(flush, remaining);
    };
    input.onchange = () => { if (draftTimer !== undefined) flush(); };
  });
  for (const button of root.querySelectorAll('[data-step]')) button.onclick = () => {
    inputs[0].valueAsNumber = values[0] + Number(button.dataset.step);
    inputs[0].dispatchEvent(new Event('input'));
    inputs[0].dispatchEvent(new Event('change'));
  };
  confirm.onclick = () => {
    clearTimeout(draftTimer);
    draftTimer = undefined;
    send(false);
  };
}
