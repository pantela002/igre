import { cells, edge, makePuzzle, validRoute } from './grid.js';

const integer = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const ink = '#241a45', gold = '#ffdb4d', mint = '#63ffcf';
const percentage = value => `${(value / 10).toLocaleString('sr-Latn')}%`;

export function newGames(Base, { text, box, circle, avatar, shuffle, clamp, tiles }) {
  function grid(ctx, lit, puzzle, path) {
    const center = i => [800 + (i % 5 - 2) * 108, 436 + (Math.floor(i / 5) - 2) * 108];
    for (const cell of cells) {
      const [x, y] = center(cell);
      box(ctx, x - 50, y - 45, 100, 100, 17, ink);
      box(ctx, x - 50, y - 50, 100, 100, 17, lit?.includes(cell) ? gold : '#6655b0', 4, ink);
      box(ctx, x - 38, y - 41, 76, 7, 4, '#ffffff35');
    }
    if (!puzzle) return;
    if (path) {
      ctx.beginPath();
      for (const cell of path) ctx.lineTo(...center(cell));
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.lineWidth = 16;
      ctx.strokeStyle = mint;
      ctx.stroke();
    }
    puzzle.stops.forEach((cell, i) => {
      const [x, y] = center(cell);
      circle(ctx, x, y, 31, i === 0 ? mint : gold, 4, ink);
      text(ctx, i + 1, x, y, 40, ink, { w: 0 });
    });
    for (const id of puzzle.walls) {
      const cell = Math.floor(id / 25), [x, y] = center(cell);
      const vertical = edge(cell, cell + 1) === id;
      box(ctx, x + (vertical ? 47 : -46), y + (vertical ? -46 : 47),
        vertical ? 14 : 92, vertical ? 92 : 14, 6, '#ff7387', 3, ink);
    }
  }

  class Challenge extends Base {
    constructor(env, game) {
      super(env);
      this.game = game;
      this.hideTimer = true;
      this.phase = 'before';
      this.round = 0;
      this.rounds = game.id === 'network' ? 1 : 3;
      this.answers = new Map();
      this.paths = new Map();
    }
    start() {
      this.next();
    }
    next() {
      this.round++;
      this.answers.clear();
      this.paths.clear();
      this.frame = 0;
      this.phase = 'watch';
      const { id } = this.game;
      if (id === 'dots') {
        this.counts ??= shuffle(Array.from({ length: 191 }, (_, i) => i + 10));
        this.target = this.counts.pop();
        // Separate moving cells keep all dots visible, including at the upper limit.
        this.dots = shuffle(Array.from({ length: 200 }, (_, i) => i)).slice(0, this.target).map(i => ({
          x: 135 + 70 * (i % 20) + integer(0, 10), y: 182 + 56 * Math.floor(i / 20) + integer(0, 8),
          angle: Math.random() * Math.PI * 2, speed: integer(3, 6)
        }));
      } else if (id === 'pixels') {
        this.pattern = shuffle(cells).slice(0, [5, 7, 10][this.round - 1]);
      } else if (id === 'split') {
        this.right = this.round === 1 ? Math.random() < .5 : !this.right;
        const fraction = this.round === 2;
        const value = fraction ? integer(1, 4) * 200 : integer(1, 8) * 100 + (this.round === 1 ? 50 : integer(1, 9) * 10);
        this.target = this.right ? 1000 - value : value;
        this.prompt = `${fraction ? `${value / 200}/5` : percentage(value)} ${this.right ? 'zdesna' : 'sleva'}`;
      } else {
        const { puzzle, path } = makePuzzle(shuffle);
        this.puzzle = puzzle;
        this.solution = path;
      }
      if (id === 'split' || id === 'network') return this.open();
      for (const p of this.ps) p.setView({ v: 'wait', title: 'Gledaj TV!', emoji: this.game.emoji, sub: `Runda ${this.round}/3` });
    }
    open() {
      this.phase = 'answer';
      this.frame = 0;
      this.duration = { dots: 12, split: 14, pixels: 18, network: 75 }[this.game.id];
      this.bots = new Map();
      for (const p of this.ps) {
        const view = { v: 'challenge', kind: this.game.id, round: this.round, prompt: this.prompt,
          size: this.pattern?.length, puzzle: this.puzzle, right: this.right };
        if (this.puzzle) {
          view.path = [this.puzzle.stops[0]];
          this.paths.set(p, view.path);
        }
        p.setView(view);
        if (p.bot) this.bots.set(p, this.puzzle ? integer(24, 85) : integer(2, this.duration - 2));
      }
      this.sfx('go');
    }
    act(p, msg) {
      if (this.phase !== 'answer' || this.answers.has(p) || msg.round !== this.round) return;
      const value = msg.value;
      let error, label;
      if (this.puzzle) {
        if (msg.a !== 'route' || !validRoute(value, this.puzzle)) return;
        this.paths.set(p, value);
        p.view.path = value;
        if (value.length !== 25) return;
        error = this.frame;
        label = `${(error / 60).toFixed(1)} s`;
      } else if (msg.a !== 'answer') {
        return;
      } else if (this.pattern) {
        if (!Array.isArray(value) || value.length !== this.pattern.length || new Set(value).size !== value.length ||
          !value.every(i => cells.includes(i))) return;
        error = value.filter(i => !this.pattern.includes(i)).length;
        label = `${value.length - error}/${value.length}`;
      } else {
        const dots = this.game.id === 'dots';
        if (!Number.isInteger(value) || value < (dots ? 10 : 0) || value > (dots ? 200 : 1000)) return;
        error = Math.abs(value - this.target);
        label = dots ? String(value) : percentage(this.right ? 1000 - value : value);
      }
      this.answers.set(p, { value, error, label });
      p.setView({ v: 'wait', title: this.puzzle ? `Spojeno · ${label}` : 'Odgovor primljen!', emoji: '✅', sub: 'Čekamo ostale…' });
      p.buzz(30);
    }
    bot(p, seconds) {
      const { id } = this.game;
      const elapsed = this.frame / 60;
      if (this.puzzle) {
        const size = 1 + Math.floor(24 * elapsed / seconds);
        if (this.paths.get(p).length !== size) this.act(p, { a: 'route', round: 1, value: this.solution.slice(0, size) });
        return;
      }
      if (elapsed < seconds) return;
      let value;
      if (id === 'pixels') {
        const size = this.pattern.length;
        const misses = integer(0, Math.ceil(size / 2));
        value = shuffle(this.pattern).slice(misses).concat(shuffle(cells.filter(i => !this.pattern.includes(i))).slice(0, misses));
      } else if (id === 'dots') {
        value = clamp(Math.round(this.target * (1 + Math.random() * .5 - .25)), 10, 200);
      } else value = clamp(this.target + integer(-95, 95), 0, 1000);
      this.act(p, { a: 'answer', round: this.round, value });
    }
    reveal() {
      this.phase = 'show';
      this.frame = 0;
      const results = [...this.answers.values()];
      for (const p of this.ps) {
        const answer = this.answers.get(p);
        let gain = 0;
        if (this.puzzle) {
          gain = answer ? 25 + results.filter(other => other.error > answer.error).length : this.paths.get(p).length - 1;
        } else if (answer) {
          const better = results.filter(other => other.error < answer.error).length;
          gain = this.pattern ? this.pattern.length - answer.error : this.ps.length - better + (answer.error === 0 ? 2 : 0);
        }
        this.add(p, gain);
        let sub = answer ? `Tvoj rezultat: ${answer.label}` : this.puzzle ? `${gain + 1}/25 polja` : 'Bez odgovora';
        if (answer && this.game.id === 'dots') sub = `Tvoj broj: ${answer.label} · Tačno: ${this.target}`;
        if (answer && this.game.id === 'split') sub = `Tvoja oznaka: ${answer.label} · Cilj: ${percentage(this.right ? 1000 - this.target : this.target)}`;
        p.setView({ v: 'wait', title: `+${gain} · Ukupno ${this.sc.get(p)}`, emoji: this.game.emoji, sub });
      }
      this.sfx('good');
    }
    update() {
      // The shared clock advances in exact 1/60 s steps, independently of rendering.
      this.frame++;
      if (this.phase === 'watch') {
        if (this.frame === 120) this.open();
      } else if (this.phase === 'answer') {
        for (const [p, seconds] of this.bots) if (!this.answers.has(p)) this.bot(p, seconds);
        if (this.frame >= this.duration * 60 || this.ps.every(p => this.answers.has(p) || !p.on)) this.reveal();
      } else if (this.phase === 'show' && this.frame >= 240) {
        if (this.round === this.rounds) this.over = true;
        else this.next();
      }
    }
    draw(ctx) {
      const show = this.phase === 'show', watch = this.phase === 'watch';
      const { id, name } = this.game;
      const [light, dark] = {
        dots: ['#249cb0', '#2091a5'], pixels: ['#995be1', '#9052d7'],
        split: ['#447ddb', '#3872ce'], network: ['#2eada0', '#22a093']
      }[id];
      tiles(ctx, light, dark, 88);
      if (!this.round) return;
      const seconds = (watch ? 2 : show ? 4 : this.duration) - this.frame / 60;
      text(ctx, `${name}  ·  ${this.round}/${this.rounds}`, 800, 48, 47, gold);
      box(ctx, 53, 99, 1494, 632, 36, '#241a4570');
      box(ctx, 53, 89, 1494, 632, 36, id === 'dots' && watch ? '#30255b' : '#fff8e5', 8, ink);
      if (id === 'dots') {
        if (watch) {
          for (const dot of this.dots) {
            const a = dot.angle + dot.speed * this.frame / 60;
            circle(ctx, dot.x + 16 * Math.sin(a), dot.y + 12 * Math.cos(a), 10, mint);
          }
        } else {
          text(ctx, show ? `Tačno: ${this.target}` : 'Koliko je bilo tačkica?', 800, 355, 91, ink, { w: 0 });
          text(ctx, show ? 'Najmanja greška osvaja rundu' : 'Upiši broj na telefonu', 800, 480, 45, dark, { w: 0 });
        }
      } else if (id === 'split') {
        text(ctx, this.prompt, 800, 230, 80, gold);
        box(ctx, 220, 397, 1160, 14, 7, ink);
        for (const x of [220, 1380]) circle(ctx, x, 404, 23, (x === 1380) === this.right ? gold : '#fff', 5);
        if (show) {
          const x = 220 + this.target * 1.16;
          box(ctx, x - 6, 336, 12, 136, 4, '#147657');
          for (const [p, answer] of this.answers) {
            circle(ctx, 220 + answer.value * 1.16, 352 + this.ps.indexOf(p) * 15, 12, p.col, 3, ink);
          }
        }
        text(ctx, show ? `Cilj: ${percentage(this.right ? 1000 - this.target : this.target)}` : 'Označi mesto na telefonu', 800, 573, 46, ink, { w: 0 });
      } else if (this.puzzle) {
        text(ctx, show ? 'Jedno od rešenja' : 'Spoji 1 → 6 kroz svih 25 polja', 800, 134, 36, '#fff');
        grid(ctx, null, this.puzzle, show ? this.solution : null);
      } else {
        text(ctx, watch ? 'Zapamti žuta polja!' : show ? 'Rešenje' : `Označi ${this.pattern.length} polja na telefonu`, 800, 134, 36, '#fff');
        grid(ctx, watch || show ? this.pattern : []);
      }
      box(ctx, 1360, 18, 160, 58, 28, ink);
      text(ctx, `${Math.ceil(seconds)} s`, 1440, 48, 35, seconds < 4 ? gold : '#fff');
      const width = 1500 / this.ps.length;
      this.ps.forEach((p, i) => {
        const x = 50 + width * (i + .5);
        const answer = this.answers.get(p);
        const status = show ? `${answer?.label ?? '—'} · ${this.sc.get(p)} p` :
          answer ? '✔' : this.puzzle ? `${this.paths.get(p).length}/25` : `${this.sc.get(p)} p`;
        box(ctx, x - 86, 755, 172, 134, 24, '#241a45af', 4, ink);
        avatar(ctx, x, 767, 26, p.col, p.avatar, { mood: answer ? 'happy' : 'ok', noShadow: true });
        text(ctx, p.name, x, 817, 26, '#fff', { max: 152 });
        text(ctx, status, x, 860, 30, gold, { max: 152 });
      });
    }
  }

  class Collector extends Base {
    start() {
      this.pad([{ l: 'ZALET 🚀', c: '#7546ef' }]);
      this.actors = this.ps.map((p, i) => {
        const a = 2 * Math.PI * i / this.ps.length;
        return { p, x: 800 + 450 * Math.cos(a), y: 475 + 270 * Math.sin(a), ready: 0, boost: 0 };
      });
      this.rings = [];
      while (this.rings.length < 10 + this.ps.length) this.spawn();
    }
    spawn() {
      const choices = shuffle(Array.from({ length: 112 }, (_, i) => i));
      for (const index of choices) {
        const x = 85 + index % 14 * 110, y = 125 + Math.floor(index / 14) * 100;
        if (this.rings.some(item => item.index === index) || this.actors.some(a => Math.hypot(x - a.x, y - a.y) < 90)) continue;
        this.rings.push({ x, y, index });
        return;
      }
    }
    update(dt) {
      for (const a of this.actors) {
        const { p } = a;
        if (p.bot) {
          const dist = r => Math.hypot(r.x - a.x, r.y - a.y);
          const target = this.rings.reduce((best, r) => dist(r) < dist(best) ? r : best);
          const speed = .62 / Math.max(1, dist(target));
          p.x = (target.x - a.x) * speed;
          p.y = (target.y - a.y) * speed;
        }
        if (p.pressed(0) && this.t >= a.ready && (p.x || p.y)) {
          a.boost = this.t + .32;
          a.ready = this.t + 2.5;
        }
        const speed = this.t < a.boost ? 630 : 345;
        a.x = clamp(a.x + p.x * dt * speed, 38, 1562);
        a.y = clamp(a.y + p.y * dt * speed, 104, 862);
        p.hud(a.ready > this.t ? `Zalet za ${Math.ceil(a.ready - this.t)} s` : 'Zalet spreman');
      }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const ring = this.rings[i];
        let nearest = 48, winner;
        for (const a of this.actors) {
          if (!a.p.on) continue;
          const d = Math.hypot(a.x - ring.x, a.y - ring.y);
          if (d < nearest) { nearest = d; winner = a.p; }
        }
        if (!winner) continue;
        this.add(winner, 1);
        this.rings.splice(i, 1);
        this.spawn();
        this.fx.ring(ring.x, ring.y, 48, winner.col);
        this.sfx('tap');
        winner.buzz(18);
      }
    }
    draw(ctx) {
      tiles(ctx, '#39ab82', '#32a079', 100);
      box(ctx, 10, 75, 1580, 815, 30, null, 7, ink);
      for (const r of this.rings) {
        circle(ctx, r.x, r.y + 5, 23, ink);
        circle(ctx, r.x, r.y, 22 + 1.5 * Math.sin(this.t * 5 + r.index), gold, 4, ink);
        circle(ctx, r.x, r.y, 10, '#269673', 3, ink);
        circle(ctx, r.x - 10, r.y - 12, 3, '#fff');
      }
      for (const a of this.actors) {
        const { p, x, y } = a;
        if (this.t < a.boost) circle(ctx, x, y, 45, '#ffffff22', 4, mint);
        avatar(ctx, x, y, 31, p.col, p.avatar, { face: Math.atan2(p.y, p.x), walk: (p.x || p.y) ? this.t * 12 : 0 });
        text(ctx, p.name, clamp(x, 82, 1518), Math.max(84, y - 57), 22, '#fff', { max: 150 });
      }
      this.strip(ctx, p => this.sc.get(p));
    }
  }

  return [
    ['dots', 'Tačkice', '🫧', '#137e88', 'Izbroj pokretne tačkice za dve sekunde. Upiši broj od 10 do 200. Tri runde, najbliži dobija najviše poena.', 'Upiši procenu'],
    ['split', 'Podeli liniju', '📏', '#4664be', 'Označi traženi deo linije od žutog kraja. U svakoj od tri runde pobeđuje najbliža procena.', 'Povuci oznaku'],
    ['rings', 'Lov na krugove', '🟡', '#ba600e', 'Za 35 sekundi skupi što više zlatnih krugova. Svaki vredi jedan poen. Zalet se puni 2,5 sekunde.', 'Džojstik i zalet'],
    ['pixels', 'Piksel pamćenje', '🟪', '#843ebe', 'Zapamti žuta polja za dve sekunde. Kad nestanu, ponovi ih na telefonu. Tri runde: 5, 7 i 10 polja.', 'Označi pa potvrdi'],
    ['network', 'Signalna mreža', '🔗', '#087c68', 'Kreni od 1 i spoji brojeve redom do 6. Pređi svih 25 polja jednom, bez dijagonala i prelaska crvenih zidova. Najbrže rešenje pobeđuje.', 'Vuci ili dodiruj polja']
  ].map(([id, name, emoji, color, desc, hint]) => {
    const game = { id, name, emoji, color, desc, min: 2, team: false, startOnPlay: id !== 'rings',
      limit: id === 'rings' ? 35 : 85, keys: [['📱', hint]] };
    return { ...game, make: env => id === 'rings' ? new Collector(env) : new Challenge(env, game) };
  });
}
