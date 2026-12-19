const ink = '#241a45', gold = '#ffdb4d', mint = '#54f6c0';
const fold = s => s.toLowerCase().replaceAll('đ', 'dj').normalize('NFD').replace(/\p{M}/gu, '');
const clean = s => fold(s).replace(/[^a-z]/g, '');
const latin = /^[a-zčćšđž]+$/i;
const letters = s => fold(s).match(/nj|lj|dj|dz|./g) ?? [];
const alphabet = 'A B V G D Đ E Ž Z I J K L Lj M N Nj O P R S T Ć U F H C Č Dž Š'.split(' ');
const categories = ['Država', 'Grad', 'Selo', 'Reka', 'Planina', 'Stvar', 'Životinja', 'Ime'];
const secrets = `avion balon barka basna biser blato borac brava briga brlog burek cifra cigla daska dinar dokaz drama
  ekran ekipa etapa farba farma forma glava glina gluma govor grana griva grupa guska hitac hotel hrana ikona izlaz izvor
  jakna jedan jedro jelen jesen kanal karta kazna klasa klima kofer konac korak koren krava krilo kruna kuvar labud lakat
  lampa laser lekar lepak limun lopta lovac lutka magla majka marka maska mesec mesto metro miris model motor narod neven
  novac obala oblak obraz odmor oglas oluja opera ormar osmeh otpad pamet papir pasta pesak pesma petak pilot pista plata
  plima ponos potok prase pruga ptica radar ranac roman sapun sever sirup slava slika slovo smena sobar sonar sport stado
  staza scena sunce tabla talas testo tigar tikva torba trava truba ulica vetar vatra video volan vrata vreme vrsta zebra
  zlato zvono`.split(/\s+/);

export function marks(goal, guess) {
  const rest = [...goal];
  const result = [...guess].map((ch, i) => {
    if (ch !== goal[i]) return 0;
    rest[i] = null;
    return 2;
  });
  for (let i = 0; i < guess.length; i++) {
    if (result[i]) continue;
    const pos = rest.indexOf(guess[i]);
    if (pos !== -1) {
      rest[pos] = null;
      result[i] = 1;
    }
  }
  return result;
}

export function partyGames(Base, art, { words, geography, atlas, familiar = [] }) {
  const { text, box, circle, avatar, tiles, shuffle, clamp, pick } = art;
  const dictionary = new Set(words.map(fold));
  const targets = [...new Set([...secrets, ...familiar])].filter(w => /^[a-z]{5}$/.test(w) && !/lj|nj|dj|dz/.test(w) && dictionary.has(w));
  const chains = new Map();
  function indexChains() {
    for (const word of dictionary) {
      if (word.length > 10 || word.endsWith('ka')) continue;
      const parts = letters(word);
      if (parts.length < 3) continue;
      const prefix = parts.slice(0, 2).join('');
      if (!chains.has(prefix)) chains.set(prefix, []);
      chains.get(prefix).push(word);
    }
  }
  const playable = atlas.filter(c => c.play);
  const choose = list => list[Math.floor(Math.random() * list.length)];
  const wait = (p, title, sub, emoji = '✅') => p.setView({ v: 'wait', title, sub, emoji });
  const screen = (p, kind, data) => p.setView({ v: 'party', kind, tint: p.col, ...data });
  const playerX = i => 72 + i % 2 * 752;
  const playerY = i => 284 + Math.floor(i / 2) * 143;
  class Table extends Base {
    constructor(env) {
      super(env);
      this.hideTimer = true;
    }
    finish(message) {
      this.result = message;
      this.left = 240;
      for (const p of this.ps) wait(p, message, `${this.sc.get(p)} poena`, '🏁');
    }
    update() {
      this.left--;
      if (!this.result) this.tick();
      else if (!this.left) this.over = true;
      if (this.left % 60 === 0) {
        for (const p of this.ps) if (!p.bot && ['chain', 'geo', 'review', 'five'].includes(p.view?.kind))
          p.send({ t: 'partyTime', gen: p.gen, seconds: this.left / 60 });
      }
    }
    draw(ctx) {
      if (this.left === undefined) tiles(ctx, '#5743b5', '#503bae', 86);
      else this.drawTable(ctx);
    }
    board(ctx, title, subtitle, detail) {
      tiles(ctx, '#5743b5', '#503bae', 86);
      this.strip(ctx, p => this.sc.get(p));
      text(ctx, this.result || title, 800, 140, 66, gold, { max: 1450 });
      text(ctx, subtitle, 800, 218, 37, '#fff', { max: 1460 });
      this.ps.forEach((p, i) => {
        const x = playerX(i), y = playerY(i);
        box(ctx, x, y, 708, 120, 28, ink, 5, p.col);
        avatar(ctx, x + 64, y + 64, 36, p.col, p.avatar);
        text(ctx, p.name, x + 120, y + 60, 35, '#fff', { align: 'left', max: 226 });
        text(ctx, detail(p), x + 670, y + 60, 32, mint, { align: 'right', max: 315 });
      });
    }
  }
  class Five extends Table {
    start() {
      this.left = 90 * 60;
      this.goal = pick(targets, w => 'five:' + w);
      this.rows = new Map(this.ps.map(p => [p, []]));
      this.done = new Set();
      for (const p of this.ps) this.prompt(p);
    }
    prompt(p, error = '') {
      screen(p, 'five', { rows: this.rows.get(p).slice(), error, seconds: Math.ceil(this.left / 60) });
    }
    act(p, msg) {
      if (this.done.has(p) || this.result || typeof msg.value !== 'string') return;
      const word = fold(msg.value.trim());
      if (!/^[a-z]{5}$/.test(word) || !dictionary.has(word)) return this.prompt(p, 'Upiši reč iz rečnika od 5 slova.');
      const rows = this.rows.get(p);
      if (rows.some(r => r.word === word)) return this.prompt(p, 'Već si probao tu reč.');
      rows.push({ word, marks: marks(this.goal, word) });
      if (word === this.goal || rows.length === 6) {
        this.done.add(p);
        const gain = word === this.goal ? 7 - rows.length : 0;
        this.add(p, gain);
        wait(p, gain ? `Pogodak! +${gain}` : 'Nema više pokušaja', 'Sačekaj ostale');
      } else this.prompt(p);
    }
    tick() {
      for (const p of this.ps) {
        if (!p.bot || this.done.has(p) || this.left % 480) continue;
        const rows = this.rows.get(p);
        const possible = targets.filter(w => rows.every(r => marks(w, r.word).join() === r.marks.join()));
        this.act(p, { value: choose(possible) });
      }
      if (!this.left || this.done.size === this.ps.length) this.finish(`Reč je ${this.goal.toUpperCase()}`);
    }
    drawTable(ctx) {
      this.board(ctx, `Pet tragova · ${Math.ceil(this.left / 60)} s`, 'Zeleno: na mestu   ·   Žuto: drugo mesto   ·   Sivo: nema ga',
        p => this.sc.get(p) ? 'Pogodak!' : `${this.rows.get(p).length} / 6`);
    }
  }

  class Chain extends Table {
    start() {
      if (!chains.size && this.ps.some(p => p.bot)) indexChains();
      this.used = new Set();
      this.order = shuffle([...this.ps]);
      this.prefix = '';
      this.previous = '';
      this.next();
    }
    next() {
      this.left = 600;
      this.current = this.order[0];
      for (const p of this.order) {
        if (p !== this.current) wait(p, `Igra ${this.current.name}`, p === this.order[1] ? 'Ti si sledeći!' : this.previous, '⏳');
      }
      screen(this.current, 'chain', { prefix: this.prefix, previous: this.previous, seconds: 10 });
    }
    eliminate(reason) {
      const out = this.order.shift();
      this.add(out, this.ps.length - this.order.length - 1);
      wait(out, `Ispadanje · ${this.order.length + 1}. mesto`, reason, '❌');
      if (this.order.length === 1) {
        this.current = this.order[0];
        this.add(this.current, this.ps.length - 1);
        this.result = `${this.current.name} pobeđuje!`;
        this.left = 240;
        wait(this.current, 'Pobeda!', 'Poslednji u igri', '🏆');
        this.sfx('good');
      } else {
        this.sfx('bad');
        this.next();
      }
    }
    act(p, msg) {
      if (p !== this.current || this.result || typeof msg.value !== 'string') return;
      const raw = msg.value.trim();
      const word = fold(raw);
      if (!latin.test(raw) || letters(word).length < 3 || !dictionary.has(word)) return this.eliminate('Nema u rečniku · najmanje 3 slova.');
      if (this.used.has(word)) return this.eliminate('Reč je već iskorišćena.');
      if (word.endsWith('ka')) return this.eliminate('Reč ne sme da se završi na KA.');
      if (this.prefix && letters(word).slice(0, 2).join('') !== this.prefix) return this.eliminate(`Tražena slova: ${this.prefix.toUpperCase()}.`);
      this.used.add(word);
      this.previous = word;
      this.prefix = letters(word).slice(-2).join('');
      this.order.push(this.order.shift());
      this.next();
    }
    tick() {
      if (!this.left) return this.eliminate('Vreme je isteklo.');
      if (this.current.bot && this.left === 400) {
        const pool = (this.prefix ? chains.get(this.prefix) ?? [] : targets).filter(w => !this.used.has(w));
        if (pool.length) this.act(this.current, { value: choose(pool) });
      }
    }
    drawTable(ctx) {
      this.board(ctx, `${this.current.name}  ·  ${Math.ceil(this.left / 60)} s`,
        `${this.previous || 'Prva reč'}  →  ${this.prefix.toUpperCase() || 'Bilo koje slovo'}…${this.order.length > 1 ? '   ·   Sledeći: ' + this.order[1].name : ''}`,
        p => !this.order.includes(p) ? `${this.ps.length - this.sc.get(p)}. mesto` :
          p === this.current ? (this.result ? 'Pobeda!' : 'Tvoj potez') : 'U igri');
    }
  }

  class Atlas extends Base {
    start() {
      this.hideTimer = true;
      this.round = 0;
      this.next();
    }
    prepareMap() {
      this.maps = atlas.map(c => ({ ...c, shape: new Path2D(c.path) }));
      this.background = document.createElement('canvas');
      this.background.width = 1280;
      this.background.height = 640;
      const ctx = this.background.getContext('2d');
      ctx.scale(1280 / 3600, 1280 / 3600);
      ctx.lineWidth = 2;
      ctx.strokeStyle = ink;
      ctx.fillStyle = '#bdeecb';
      for (const map of this.maps) {
        ctx.fill(map.shape, 'evenodd');
        ctx.stroke(map.shape);
      }
    }
    next() {
      this.round++;
      this.goal = pick(playable, c => 'atlas:' + c.code);
      this.votes = new Map();
      this.left = 1200;
      this.reveal = false;
      for (const p of this.ps) screen(p, 'atlas', { name: this.goal.name, round: this.round });
    }
    act(p, msg) {
      if (this.reveal || this.votes.has(p) || !atlas.some(c => c.id === msg.value)) return;
      this.votes.set(p, msg.value);
      wait(p, 'Oznaka sačuvana', 'Gledaj TV');
    }
    update() {
      this.left--;
      if (this.reveal) {
        if (!this.left) {
          if (this.round === 5) this.over = true;
          else this.next();
        }
        return;
      }
      if (this.left === 840) for (const p of this.ps) {
        if (p.bot) this.act(p, { value: (Math.random() < .6 ? this.goal : choose(playable)).id });
      }
      if (this.left && this.left % 60 === 0) for (const p of this.ps) {
        if (!p.bot && !this.votes.has(p)) p.send({ t: 'partyTime', gen: p.gen, seconds: this.left / 60 });
      }
      if (this.left && this.votes.size !== this.ps.length) return;
      this.reveal = true;
      this.left = 240;
      for (const p of this.ps) {
        const selected = atlas.find(c => c.id === this.votes.get(p));
        const hit = selected === this.goal;
        if (hit) this.add(p, 10);
        wait(p, hit ? 'Tačno! +10' : selected?.name || 'Bez odgovora', `Cilj: ${this.goal.name}`, hit ? '✅' : '📍');
      }
    }
    draw(ctx) {
      tiles(ctx, '#147fa9', '#16749b', 86);
      if (!this.goal) return;
      if (!this.background) this.prepareMap();
      this.strip(ctx, p => this.sc.get(p));
      text(ctx, `${this.round}/5  ·  ${this.goal.name}  ·  ${Math.ceil(this.left / 60)} s`, 800, 121, 52, gold, { max: 1480 });
      ctx.drawImage(this.background, 160, 168);
      if (this.reveal) {
        ctx.save();
        ctx.translate(160, 168);
        ctx.scale(1280 / 3600, 1280 / 3600);
        ctx.fillStyle = gold;
        ctx.fill(this.maps.find(c => c.id === this.goal.id).shape, 'evenodd');
        ctx.restore();
      }
      const hits = this.ps.filter(p => this.votes.get(p) === this.goal.id).map(p => p.name);
      text(ctx, this.reveal ? hits.join(' · ') || 'Niko nije pogodio' : `Odgovori: ${this.votes.size}/${this.ps.length}`,
        800, 847, 36, '#fff', { max: 1360 });
    }
  }

  class Geography extends Table {
    start() {
      this.letter = pick(alphabet, ch => 'geo:' + ch);
      this.left = 75 * 60;
      const initial = this.letter.toLowerCase();
      this.options = geography.map(list => list.filter(s => s.toLowerCase().match(/^(dž|lj|nj|.)/)?.[1] === initial));
      this.answers = this.options.map(list => new Set(list.map(clean)));
      this.fields = categories.map((name, i) => this.options[i].length ? name : null);
      this.entries = new Map();
      this.sent = new Set();
      this.ballots = new Map();
      for (const p of this.ps) screen(p, 'geo', { letter: this.letter, fields: this.fields });
    }
    act(p, msg) {
      if (!Array.isArray(msg.value) || this.result) return;
      if (this.review) {
        if (this.ballots.has(p)) return;
        this.ballots.set(p, new Set(msg.value.filter(i => this.review[i]?.player !== p)));
        wait(p, 'Glas sačuvan', 'Čekamo ostale');
        return;
      }
      if (this.sent.has(p)) return;
      const values = this.fields.map((field, i) => field && typeof msg.value[i] === 'string'
        ? msg.value[i].trim().slice(0, 42) : '');
      const status = values.map((v, i) => {
        if (!v) return 'empty';
        if (clean(v).length < 2 || !/^[\p{L} .’'-]+$/u.test(v)) return 'invalid';
        if (this.answers[i].has(clean(v))) return 'known';
        if (letters(v)[0] !== fold(this.letter)) return 'initial';
        return 'unknown';
      });
      const invalid = status.some(s => s === 'invalid' || s === 'initial');
      if (!p.bot && (msg.draft || invalid)) p.send({ t: 'geoCheck', gen: p.gen, revision: msg.revision, status });
      status.forEach((s, i) => { if (s === 'invalid' || s === 'initial') values[i] = ''; });
      this.entries.set(p, values);
      if (!msg.draft && !invalid) {
        this.sent.add(p);
        wait(p, 'Predato!', 'Sačekaj ostale');
      }
    }
    tick() {
      if (this.review) {
        if (!this.left || this.ps.every(p => p.bot || this.ballots.has(p))) this.score();
        return;
      }
      if (this.left === 3000) for (const p of this.ps) {
        if (p.bot) this.act(p, { value: this.options.map(list => Math.random() < .67 ? choose(list) : '') });
      }
      if (this.left && this.sent.size !== this.ps.length) return;
      this.review = [];
      for (const [player, row] of this.entries) row.forEach((s, i) => {
        if (s && !this.answers[i].has(clean(s))) this.review.push({ player, i, s });
      });
      this.left = 1800;
      for (const p of this.ps) {
        const items = this.review.map(({ player, i, s }) => p === player ? null : `${categories[i]}: ${s}`);
        if (items.some(Boolean)) screen(p, 'review', { items });
        else this.ballots.set(p, new Set());
      }
      if (!this.review.length || this.ps.every(p => p.bot || this.ballots.has(p))) this.score();
    }
    score() {
      const accepted = this.fields.map(() => new Set());
      this.review.forEach(({ player, i, s }, index) => {
        const voters = this.ps.filter(p => !p.bot && p !== player);
        if (voters.filter(p => this.ballots.get(p)?.has(index)).length > voters.length / 2) accepted[i].add(clean(s));
      });
      this.finish(`Slovo ${this.letter} · Rezultati`);
      this.left = 420;
      for (const [p, row] of this.entries) {
        const points = row.map((value, i) => {
          const key = clean(value);
          if (!key || !(this.answers[i].has(key) || accepted[i].has(key))) return 0;
          const shared = [...this.entries.values()].some(other => other !== row && clean(other[i]) === key);
          return shared ? 5 : 10;
        });
        this.add(p, points.reduce((a, b) => a + b, 0));
        screen(p, 'report', { row, points, fields: this.fields, total: this.sc.get(p) });
      }
    }
    drawTable(ctx) {
      this.board(ctx, `${this.review ? 'Glasanje' : 'Slovo ' + this.letter}  ·  ${Math.ceil(this.left / 60)} s`,
        this.review ? 'Jedinstven odgovor +10 · isti odgovor +5' : this.fields.filter(Boolean).join(' · '),
        p => this.result ? `${this.sc.get(p)} p` : this.review ? (this.ballots.has(p) ? '✓' : 'Glasa…')
          : this.sent.has(p) ? 'Predato' : `${this.entries.get(p)?.filter(Boolean).length || 0} / ${this.fields.filter(Boolean).length}`);
    }
  }

  class Flight extends Base {
    start() {
      this.pad([{ l: 'ZAMAH', c: '#ff6854' }], false);
      this.fliers = this.ps.map(p => ({ p, y: .5, vy: 0, stun: 0 }));
      const half = Math.ceil(this.ps.length / 2);
      this.fliers.forEach((f, i) => {
        f.lane = `${i < half ? '← Levo' : 'Desno →'} · ${i % half + 1}. red`;
        f.p.hud(f.lane);
      });
      this.gates = [];
      this.next = .6;
    }
    update(dt) {
      this.next -= dt;
      if (this.next <= 0) {
        this.gates.push({ x: 1.06, y: .31 + Math.random() * .38 });
        this.next = 1.45;
      }
      const speed = .38 + this.t * .002;
      for (const g of this.gates) g.x -= dt * speed;
      this.gates = this.gates.filter(g => g.x > -.1);
      const target = this.gates.find(g => g.x > .15)?.y ?? .5;
      for (const f of this.fliers) {
        if (f.stun > 0) {
          f.stun -= dt;
          if (f.stun <= 0) f.p.hud(f.lane);
          continue;
        }
        if (f.p.bot ? f.y > target + .055 && f.vy > 0 : f.p.pressed(0)) f.vy = -.84;
        f.vy += 2.55 * dt;
        f.y += f.vy * dt;
        const hit = this.gates.some(g => Math.abs(g.x - .2) < .055 && Math.abs(g.y - f.y) > .176);
        if (hit || f.y < .045 || f.y > .955) {
          f.stun = .68;
          f.y = .5;
          f.vy = 0;
          f.p.hud('Sudar · sačekaj');
          f.p.buzz(70);
        } else if (this.gates.some(g => g.x < .145 && g.x + dt * speed >= .145)) {
          this.add(f.p, 1);
          this.sfx('good');
        }
      }
    }
    draw(ctx) {
      tiles(ctx, '#342b76', '#392e81', 82);
      if (!this.fliers) return;
      this.strip(ctx, p => this.sc.get(p));
      const half = Math.ceil(this.ps.length / 2);
      this.fliers.forEach((f, i) => {
        const right = i >= half;
        const h = 808 / (right ? this.ps.length - half : half) - 12;
        ctx.save();
        ctx.translate(right ? 810 : 20, 80 + (i % half) * (h + 12));
        box(ctx, 0, 0, 770, h, 20, right ? '#5987cf' : '#218faa', 5, f.p.col);
        ctx.beginPath();
        ctx.rect(0, 0, 770, h);
        ctx.clip();
        for (const g of this.gates) {
          for (const side of [-1, 1]) {
            const y = (g.y + side * .225) * h;
            box(ctx, 770 * g.x - 19, y + (side < 0 ? -h : 0), 38, h, 9, '#684cb4', 4, ink);
            circle(ctx, 770 * g.x, y, 15, gold, 4, ink);
          }
        }
        text(ctx, `${f.p.name} · ${this.sc.get(f.p)}`, 18, 23, 25, '#fff', { align: 'left', max: 270 });
        if (f.stun > 0) ctx.globalAlpha = .42;
        avatar(ctx, 154, f.y * h, Math.min(28, .065 * h), f.p.col, f.p.avatar, { noShadow: true });
        ctx.restore();
      });
    }
  }
  return [
    ['five', 'Pet tragova', '🔤', '#7550bd', 95, 'Pogodi reč od pet slova u šest pokušaja. Zeleno je na mestu, žuto je na drugom mestu. Piši bez kvačica.', Five],
    ['atlas', 'Ubodi državu', '🌍', '#177ca9', 125, 'Na telefonu uvećaj kartu i označi traženu državu. Pet rundi po 20 sekundi, svaki pogodak donosi 10 poena.', Atlas],
    ['chain', 'Kaladont', '🔗', '#d46930', Infinity, 'Nastavi poslednja dva slova za 10 sekundi. Greška, ponavljanje ili završetak KA znače ispadanje. Poslednji u igri pobeđuje!', Chain],
    ['flight', 'Nebeski prolaz', '🪽', '#338ac4', 40, 'Dodir za zamah! Proleti između kristala. Svaki prolaz vredi poen, sudar kratko zaustavlja let.', Flight],
    ['geo', 'Zanimljiva geografija', '🧭', '#23856f', 115, 'Za 75 sekundi popuni kategorije na zadato slovo. Jedinstveno +10, isto +5. Glasajte za tačne odgovore van baze.', Geography]
  ].map(([id, name, emoji, color, limit, desc, Game]) => ({
    id, name, emoji, color, limit, desc, team: false, min: 2, startOnPlay: true,
    keys: [['📱', id === 'flight' ? 'Dodir za zamah' : 'Odgovori na telefonu']],
    make: env => new Game(env)
  }));
}
