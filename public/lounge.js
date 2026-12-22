const ink = '#241a45', gold = '#ffdb4d', mint = '#54f6c0', red = '#ff5967', blue = '#4aa8ff';

const dilemmas = [
  ['Dobijaš milion evra', ['svaki put kad lažeš, glasno kukurikneš', 'više nikad ne smeš da jedeš roštilj', 'tvoja istorija pretrage postaje javna']],
  ['Možeš da letiš', ['samo brzinom starog tramvaja', 'isključivo dok pevaš narodnjake', 'sleteti možeš jedino u žbun']],
  ['Do kraja života ne plaćaš stan', ['cimer ti je profesor koji te je najviše puta oborio', 'svakog jutra u šest sati neko buši zid', 'kupatilo deliš sa celim spratom']],
  ['Sve ispite polažeš iz prvog pokušaja', ['diplomu dobijaš tek sa četrdeset godina', 'ništa od naučenog ne pamtiš', 'svi misle da imaš vezu']],
  ['Umeš da čitaš misli', ['samo kad neko misli o hrani', 'ne možeš to da isključiš', 'svi mogu da čitaju i tvoje']],
  ['Imaš privatnog kuvara', ['kuva samo jela sa boranijom', 'komentariše svaki tvoj zalogaj', 'dolazi isključivo u tri ujutru']],
  ['Telefon ti je uvek na sto posto', ['zvoni samo na najjače', 'svaku poruku šalje i tvojoj majci', 'ima ekran veličine poštanske marke']],
  ['Možeš da vratiš vreme za deset sekundi', ['svaki put ti ispadne po jedna dlaka obrve', 'svi ostali se sećaju šta se desilo', 'možeš to samo jednom dnevno i to dok kijaš']],
  ['Dobijaš besplatna putovanja po celom svetu', ['uvek sediš pored bebe koja plače', 'kofer ti uvek stigne tri dana kasnije', 'ideš sa ekipom iz osnovne škole']],
  ['Postaješ slavna ličnost', ['poznat si samo po jednom sramnom snimku', 'ljudi te stalno mešaju sa voditeljem vremenske prognoze', 'više ne možeš sam do prodavnice']],
  ['Nikad više ne moraš da spavaš', ['noću moraš da peglaš komšijama', 'stalno ti se zeva', 'svi prijatelji spavaju dok si ti budan']],
  ['Govoriš sve jezike sveta', ['svoj maternji zaboravljaš', 'na svakom imaš jak akcenat iz crtanog filma', 'ne možeš da prestaneš da pričaš']],
  ['Tvoj ljubimac progovori', ['ima gore mišljenje o tebi nego što misliš', 'odaje sve tvoje tajne gostima', 'stalno traži pozajmicu']],
  ['Dobijaš automobil iz snova', ['truba sama svira kad vidi poznanika', 'radio hvata samo vesti iz poljoprivrede', 'moraš da voziš celu rodbinu gde god kaže']],
  ['Nikad ne čekaš u redu', ['svi iz reda te glasno ogovaraju', 'umesto toga moraš da otpleš kolo na šalteru', 'uvek dobiješ poslednji i najgori komad']],
  ['Uvek znaš tačne brojeve na lotou', ['dobitak moraš da potrošiš za jedan dan', 'svaki put pola ide tvom bivšem', 'niko ti nikad više ne veruje']],
  ['Možeš da postaneš nevidljiv', ['samo dok zadržavaš dah', 'odeća ostaje vidljiva', 'i ti tada ništa ne vidiš']],
  ['Ljubav tvog života se pojavljuje sutra', ['obožava da svira harmoniku u krevetu', 'živi sa roditeljima i ne planira da se seli', 'svaku svađu snima i pušta društvu']],
  ['Posao iz snova ti je zagarantovan', ['radiš u kostimu džinovske viršle', 'šef ti je tvoj mlađi rođak', 'kancelarija je u zgradi bez lifta na dvanaestom spratu']],
  ['Zauvek izgledaš kao sa dvadeset godina', ['glas ti zvuči kao da imaš devedeset', 'svuda ti traže ličnu kartu', 'svake zime moraš da prespavaš mesec dana']],
  ['Imaš brzi internet gde god da si', ['svaki video počinje reklamom od pet minuta', 'kamera ti se sama uključuje', 'vidiš samo objave od pre deset godina']],
  ['Možeš da razgovaraš sa biljkama', ['sve se stalno žale', 'saksije te ogovaraju noću', 'više ti je žao da jedeš salatu']],
  ['Svaka tvoja šala nasmeje celu prostoriju', ['smeju se i kad saopštavaš lošu vest', 'moraš da ispričaš bar jednu na svakih deset minuta', 'samo ti je nikad ne razumeš']],
  ['Dobijaš kuću na moru', ['u njoj svako leto spava tridesetak rođaka', 'more je hladno kao frižider', 'do plaže ima hiljadu stepenika']],
  ['Ne možeš da se ugojiš', ['sve ima ukus kuvanog karfiola', 'štucaš posle svakog obroka', 'moraš svaki obrok da slikaš i objaviš']],
  ['Znaš šta će se desiti sledeće nedelje', ['ne smeš nikome da kažeš', 'vidiš samo loše stvari', 'saznaješ to kroz sanjive zagonetke']],
  ['Uvek nađeš slobodno parking mesto', ['udaljeno je kilometar od cilja', 'moraš da parkiraš iz prve dok publika gleda', 'svaki put ti golub obeleži auto']],
  ['Niko nikad ne može da te slaže', ['ni ti više ne umeš da slažeš', 'svaka istina koju čuješ boli te zub', 'lažovima iz nosa izlaze mehurići i oni znaju da si ti kriv']],
  ['Superheroj si u svom gradu', ['moć ti je da savršeno složiš čaršav', 'kostim su ti papuče i bade mantil', 'niko osim bake ne zna za tebe']],
  ['Muzika iz filma prati tvoj život', ['svi je čuju', 'uvek je iz horora', 'bira je tvoj komšija']]
];

const trials = ['cups', 'code', 'math', 'numbers'];
const trialNames = { cups: 'Otrovne čaše', code: 'Tajna šifra', math: 'Brza računica', numbers: 'Ukleti broj' };
const integer = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const GOAL = 6, QUESTIONS = 6;

export function loungeGames(Base, { text, box, circle, avatar, shuffle, tiles, pick }, { questions }) {
  // A phase lasts until its timer runs out or every expected player has answered.
  class Stage extends Base {
    constructor(env) {
      super(env);
      this.hideTimer = true;
      this.step = 0;
    }
    open(phase, seconds, players = []) {
      this.phase = phase;
      this.total = this.left = seconds * 60;
      this.pending = new Set(players);
      this.answers = new Map();
      this.step++;
    }
    show(p, kind, data) {
      // `step` keeps two otherwise identical screens distinct, so the phone redraws.
      p.setView({ v: 'party', kind, tint: p.col, step: this.step, seconds: Math.ceil(this.left / 60), ...data });
    }
    wait(p, title, sub = 'Gledaj TV', emoji = '✅') {
      p.setView({ v: 'wait', title, sub, emoji });
    }
    act(p, msg) {
      if (msg.a !== 'answer' || !this.pending.has(p) || this.answers.has(p) || !this.valid(msg.value, p)) return;
      this.answers.set(p, msg.value);
      this.wait(p, 'Sačuvano!', 'Čekamo ostale');
    }
    update() {
      this.left--;
      if (this.pending.size) {
        if (this.left === Math.floor(this.total * .6)) {
          for (const p of this.pending) if (p.bot) this.act(p, { a: 'answer', value: this.botValue(p) });
        }
        if (this.left > 0 && this.left % 60 === 0) for (const p of this.pending) {
          if (!p.bot && !this.answers.has(p)) p.send({ t: 'partyTime', gen: p.gen, seconds: this.left / 60 });
        }
        if (this.left <= 0 || this.answers.size === this.pending.size) this.advance();
      } else if (this.left <= 0) this.advance();
    }
    wrap(ctx, value, y, size, width, color = '#fff') {
      ctx.font = `800 ${size}px "Baloo 2", sans-serif`;
      const lines = [''];
      for (const word of String(value).split(' ')) {
        const line = lines.at(-1);
        if (line && ctx.measureText(`${line} ${word}`).width > width) lines.push(word);
        else lines[lines.length - 1] = line ? `${line} ${word}` : word;
      }
      lines.forEach((line, i) => text(ctx, line, 800, y + (i - (lines.length - 1) / 2) * size * 1.15, size, color, color === ink ? { max: width, w: 0 } : { max: width }));
    }
    clockBar(ctx, y) {
      box(ctx, 300, y, 1000, 20, 10, ink);
      box(ctx, 300, y, 1000 * Math.max(0, this.left / this.total), 20, 10, this.left < 240 ? red : mint);
    }
  }

  class Haunt extends Stage {
    start() {
      this.alive = new Set(this.ps);
      this.asked = [];
      this.order = shuffle([...trials]);
      this.played = 0;
      this.round = 0;
      this.runs = 0;
      this.pos = new Map();
      this.ask('question');
    }
    ghosts() {
      return this.ps.filter(p => !this.alive.has(p));
    }
    ghostly(p) {
      return !this.alive.has(p);
    }
    show(p, kind, data) {
      super.show(p, kind, { ...data, ...(this.ghostly(p) ? { tint: '#463d6b' } : {}) });
    }
    ask(phase) {
      const item = pick(questions, q => 'q' + q.prompt, this.asked);
      this.asked.push(item);
      this.question = item.prompt;
      this.options = shuffle([item.correct, ...item.wrong]);
      this.correct = this.options.indexOf(item.correct);
      if (phase === 'question') this.round++;
      else this.runs++;
      this.open(phase, phase === 'question' ? 15 : 12, this.ps);
      for (const p of this.ps) this.show(p, 'pick', {
        title: this.question, options: this.options,
        note: this.ghostly(p) ? '👻 Duh si, ali i dalje igraš!' : phase === 'run' ? 'Trči ka izlazu!' : 'Greška vodi u sobu iskušenja'
      });
    }
    valid(value) {
      if (this.phase === 'trial' && (this.trial === 'code' || this.trial === 'math')) {
        return typeof value === 'string' && /^\d{1,6}$/.test(value.trim());
      }
      const count = this.phase === 'question' || this.phase === 'run' ? this.options.length : 4;
      return Number.isInteger(value) && value >= 0 && value < count;
    }
    botValue() {
      if (this.phase === 'question' || this.phase === 'run') return Math.random() < .6 ? this.correct : integer(0, 3);
      if (this.phase === 'trial' && this.trial === 'code') return Math.random() < .6 ? this.code : '00000';
      if (this.phase === 'trial' && this.trial === 'math') return Math.random() < .6 ? String(this.sum) : '0';
      return integer(0, 3);
    }
    advance() {
      switch (this.phase) {
        case 'question': return this.grade();
        case 'graded': return this.victims.length ? this.startTrial() : this.next();
        case 'curse': return this.face();
        case 'watch': return this.face();
        case 'trial': return this.judge();
        case 'verdict': return this.next();
        case 'gate': return this.ask('run');
        case 'run': return this.move();
        case 'moved': return this.winner ? this.escaped() : this.ask('run');
        case 'done': this.over = true;
      }
    }
    grade() {
      const answers = this.answers;
      this.victims = [...this.alive].filter(p => answers.get(p) !== this.correct);
      this.open('graded', 4);
      for (const p of this.ps) {
        const right = answers.get(p) === this.correct;
        if (right) this.add(p, this.ghostly(p) ? 5 : 10);
        this.wait(p, right ? `Tačno! +${this.ghostly(p) ? 5 : 10}` : this.victims.includes(p) ? 'U sobu iskušenja…' : 'Netačno',
          `Odgovor: ${this.options[this.correct]}`, right ? '🎉' : '💀');
        if (this.victims.includes(p)) p.buzz(150);
      }
      this.sfx(this.victims.length ? 'bad' : 'good');
    }
    startTrial() {
      this.trial = this.order[this.played++ % this.order.length];
      this.cursed = new Set();
      this.code = String(integer(10000, 99999));
      const a = integer(6, 19), b = integer(3, 9), c = integer(11, 49);
      this.sum = a * b + c;
      this.task = `${a} × ${b} + ${c}`;
      if (this.trial === 'code') {
        this.open('watch', 4);
        for (const p of this.ps) this.wait(p, this.victims.includes(p) ? 'Zapamti šifru sa TV-a!' : 'Iskušenje je u toku', 'Gledaj TV', '👀');
        return;
      }
      const ghosts = this.ghosts();
      if (ghosts.length && (this.trial === 'cups' || this.trial === 'numbers')) {
        this.open('curse', 8, ghosts);
        for (const p of this.ps) {
          if (ghosts.includes(p)) this.show(p, 'pick', {
            title: this.trial === 'cups' ? '👻 Koju čašu truješ?' : '👻 Koji broj proklinješ?',
            note: 'Osveti se živima!', options: this.labels()
          });
          else this.wait(p, 'Duhovi spletkare…', 'Sačekaj', '👻');
        }
        return;
      }
      this.face();
    }
    labels() {
      return this.trial === 'cups' ? ['🍷 Crvena', '🧃 Zelena', '🍵 Žuta', '🥛 Bela'] : ['1', '2', '3', '4'];
    }
    face() {
      if (this.trial === 'cups' || this.trial === 'numbers') {
        if (this.phase === 'curse') for (const choice of this.answers.values()) this.cursed.add(choice);
        // Poisoned cups: 2 or 3 of 4, so one is always safe. One number is cursed.
        const wanted = this.trial === 'cups' ? 2 : 1;
        for (const i of shuffle([0, 1, 2, 3])) if (this.cursed.size < wanted) this.cursed.add(i);
        const most = this.trial === 'cups' ? 3 : 1;
        if (this.cursed.size > most) this.cursed = new Set(shuffle([...this.cursed]).slice(0, most));
      }
      this.open('trial', this.trial === 'math' ? 14 : 10, this.victims);
      for (const p of this.ps) {
        if (!this.victims.includes(p)) this.wait(p, 'Iskušenje je u toku', 'Gledaj ko će preživeti', '🍿');
        else if (this.trial === 'cups') this.show(p, 'pick', { title: 'Popij jednu čašu', note: 'Neke su otrovane!', options: this.labels() });
        else if (this.trial === 'numbers') this.show(p, 'pick', { title: 'Izaberi broj',
          note: 'Umire ko izabere ukleti broj ili isti broj kao neko drugi', options: this.labels() });
        else if (this.trial === 'code') this.show(p, 'entry', { title: 'Upiši šifru', note: '5 cifara sa TV-a' });
        else this.show(p, 'entry', { title: this.task, note: 'Izračunaj pre nego što istekne vreme' });
      }
    }
    judge() {
      const answers = this.answers;
      const fails = p => {
        const value = answers.get(p);
        if (value === undefined) return true;
        if (this.trial === 'cups') return this.cursed.has(value);
        if (this.trial === 'numbers') return this.cursed.has(value) || [...answers.values()].filter(v => v === value).length > 1;
        return value.trim() !== (this.trial === 'code' ? this.code : String(this.sum));
      };
      let dead = this.victims.filter(fails);
      // The house never takes every living soul: somebody has to reach the escape.
      this.mercy = dead.length === this.alive.size;
      if (this.mercy) dead = [];
      this.dead = dead;
      for (const p of dead) this.alive.delete(p);
      this.open('verdict', 5);
      for (const p of this.ps) {
        if (dead.includes(p)) {
          this.wait(p, 'Mrtav/va si!', 'Sad si duh. Truj, odgovaraj i otmi nečije telo u finalu.', '👻');
          p.buzz(400);
        } else if (this.victims.includes(p)) {
          if (!this.mercy) this.add(p, 10);
          this.wait(p, this.mercy ? 'Kuća se smilovala' : 'Preživeo/la si! +10', 'Vraćaš se na kviz', '😮‍💨');
        } else this.wait(p, dead.length ? 'Neko je stradao…' : 'Svi su preživeli', 'Gledaj TV', '🕯️');
      }
      this.sfx(dead.length ? 'bad' : 'good');
    }
    next() {
      const fallen = this.alive.size < this.ps.length;
      if (this.round < QUESTIONS && !(fallen && this.alive.size <= 1)) return this.ask('question');
      for (const p of this.ps) this.pos.set(p, this.alive.has(p) ? 2 : 0);
      this.open('gate', 7);
      for (const p of this.ps) this.wait(p, 'Vrata se otvaraju!',
        this.alive.has(p) ? 'Imaš prednost. Beži!' : 'Prestigni živog i otmi mu telo!', this.alive.has(p) ? '🏃' : '👻');
    }
    move() {
      const before = new Map(this.pos);
      const right = [...this.answers].filter(([, value]) => value === this.correct).map(([p]) => p);
      right.forEach((p, i) => this.pos.set(p, Math.min(GOAL, this.pos.get(p) + (i ? 1 : 2))));
      this.swaps = [];
      const chasers = this.ghosts().sort((a, b) => this.pos.get(b) - this.pos.get(a));
      for (const ghost of chasers) {
        const caught = [...this.alive].filter(p => before.get(ghost) <= before.get(p) && this.pos.get(ghost) > this.pos.get(p))
          .sort((a, b) => this.pos.get(a) - this.pos.get(b))[0];
        if (!caught) continue;
        this.alive.delete(caught);
        this.alive.add(ghost);
        this.swaps.push([ghost, caught]);
      }
      const living = [...this.alive].sort((a, b) => this.pos.get(b) - this.pos.get(a) || this.sc.get(b) - this.sc.get(a));
      this.winner = this.pos.get(living[0]) >= GOAL || this.runs >= 10 ? living[0] : null;
      this.open('moved', 4);
      for (const p of this.ps) {
        const stole = this.swaps.find(([ghost]) => ghost === p);
        const lost = this.swaps.find(([, body]) => body === p);
        this.wait(p, stole ? `Oteo/la si telo: ${stole[1].name}!` : lost ? `${lost[0].name} ti uze telo!` :
          right.includes(p) ? 'Napred!' : 'Stojiš u mraku', `Odgovor: ${this.options[this.correct]}`,
          stole ? '🏃' : lost ? '👻' : right.includes(p) ? '👣' : '🕸️');
        if (lost) p.buzz(300);
      }
      this.sfx(this.swaps.length ? 'bad' : 'good');
    }
    escaped() {
      // The escapee must rank first, whatever the quiz points were.
      this.add(this.winner, Math.max(...this.sc.values()) - this.sc.get(this.winner) + 25);
      this.open('done', 6);
      for (const p of this.ps) this.wait(p, p === this.winner ? 'Pobegao/la si!' : `${this.winner.name} je pobegao/la`,
        `${this.sc.get(p)} poena`, p === this.winner ? '🏆' : '🏚️');
      this.sfx('good');
    }
    souls(ctx, label) {
      this.ps.forEach((p, i) => {
        const x = 800 + (i - (this.ps.length - 1) / 2) * 185, ghost = this.ghostly(p);
        ctx.save();
        if (ghost) ctx.globalAlpha = .5;
        avatar(ctx, x, ghost ? 772 + Math.sin(this.t * 3 + i) * 8 : 772, 40, p.col, p.avatar, { mood: ghost ? 'dead' : 'ok', noShadow: ghost });
        ctx.restore();
        text(ctx, p.name, x, 835, 26, ghost ? '#b9aedf' : '#fff', { max: 170 });
        text(ctx, label(p), x, 872, 28, mint, { max: 170 });
      });
    }
    draw(ctx) {
      tiles(ctx, '#1d1538', '#22183f', 90);
      if (!this.phase) return;
      this.strip(ctx, p => this.sc.get(p), p => this.ghostly(p));
      for (const x of [55, 1545]) {
        box(ctx, x - 14, 170, 28, 90, 8, '#e9dfc0', 4, ink);
        circle(ctx, x, 150 + Math.sin(this.t * 9 + x) * 3, 15, gold, 4, '#ff8a3d');
      }
      const seconds = Math.max(0, Math.ceil(this.left / 60));
      if (['run', 'moved', 'gate', 'done'].includes(this.phase)) return this.drawEscape(ctx, seconds);
      if (this.phase === 'question' || this.phase === 'graded') {
        const graded = this.phase === 'graded';
        text(ctx, `Ukleta kuća · pitanje ${this.round}/${QUESTIONS}`, 800, 108, 40, gold);
        this.drawQuestion(ctx, 150, graded);
        if (!graded) this.clockBar(ctx, 685);
        this.souls(ctx, p => graded ? (this.victims.includes(p) ? '💀' : '✓') : this.answers.has(p) ? '✓' : '…');
        return;
      }
      text(ctx, `Soba iskušenja · ${trialNames[this.trial]}`, 800, 130, 60, red, { max: 1400 });
      const verdict = this.phase === 'verdict';
      if (this.trial === 'cups' || this.trial === 'numbers') {
        for (let i = 0; i < 4; i++) {
          const x = 290 + i * 340, bad = verdict && this.cursed.has(i);
          if (this.trial === 'cups') {
            const color = ['#d93a54', '#32b46c', '#e7b92f', '#e8e6f5'][i];
            box(ctx, x - 80, 270, 160, 190, 40, bad ? '#5b2a75' : color, 7, ink);
            box(ctx, x - 12, 460, 24, 80, 6, '#cfcbe6', 5, ink);
            box(ctx, x - 70, 535, 140, 24, 12, '#cfcbe6', 5, ink);
          } else box(ctx, x - 120, 270, 240, 260, 32, bad ? '#5b2a75' : '#6655b0', 7, ink);
          if (this.trial === 'numbers') text(ctx, i + 1, x, 400, 150, '#fff');
          if (bad) text(ctx, '☠', x, this.trial === 'cups' ? 365 : 290, 90, mint);
          if (verdict) {
            const chose = this.victims.filter(p => this.answers.get(p) === i).map(p => p.name);
            text(ctx, chose.join(', '), x, 597, 30, '#fff', { max: 310 });
          }
        }
      } else if (this.trial === 'code') {
        text(ctx, this.phase === 'watch' || verdict ? this.code.split('').join(' ') : '• • • • •', 800, 405, 190, gold, { max: 1200 });
      } else text(ctx, verdict ? `${this.task} = ${this.sum}` : this.task, 800, 405, 160, gold, { max: 1300 });
      const caption = this.phase === 'curse' ? `Duhovi spletkare… ${seconds} s` : this.phase === 'watch' ? 'Zapamti!'
        : !verdict ? `${this.victims.map(p => p.name).join(', ')} · ${seconds} s`
          : this.mercy ? 'Kuća se ovog puta smilovala.' : this.dead.length ? `Stradali: ${this.dead.map(p => p.name).join(', ')}` : 'Svi su preživeli!';
      this.wrap(ctx, caption, 665, 44, 1350);
      this.souls(ctx, p => this.ghostly(p) ? '👻' : this.victims.includes(p) ? (this.answers.has(p) || verdict ? '✓' : '…') : '🕯️');
    }
    drawQuestion(ctx, top, graded) {
      box(ctx, 120, top, 1360, 170, 34, '#f4efff', 7, ink);
      this.wrap(ctx, this.question, top + 87, this.question.length > 70 ? 42 : 52, 1280, ink);
      this.options.forEach((option, i) => {
        const x = 120 + i % 2 * 690, y = top + 200 + Math.floor(i / 2) * 145;
        ctx.save();
        if (graded && i !== this.correct) ctx.globalAlpha = .3;
        box(ctx, x, y, 670, 125, 28, ['#b7364f', '#2c68b8', '#a9741c', '#23805a'][i], 7, ink);
        text(ctx, option, x + 335, y + 65, 44, '#fff', { max: 620 });
        ctx.restore();
      });
    }
    drawEscape(ctx, seconds) {
      const done = this.phase === 'done';
      text(ctx, done ? `${this.winner.name} je pobegao/la iz kuće!` : this.phase === 'gate' ? 'BEKSTVO!' : `Bekstvo · ${seconds} s`,
        800, 115, 52, gold, { max: 1400 });
      const gate = this.phase === 'gate';
      if (gate) this.wrap(ctx, 'Tačan odgovor vodi ka izlazu, najbrži ide dva koraka. Duh koji prestigne živog otima mu telo!', 450, 56, 1200);
      else if (this.phase === 'run' || this.phase === 'moved') {
        this.wrap(ctx, this.question, 185, 36, 1420);
        this.options.forEach((option, i) => {
          const x = 70 + i * 370, right = this.phase === 'moved' && i === this.correct;
          box(ctx, x, 235, 350, 80, 20, right ? '#17906c' : '#3a2f6b', 5, ink);
          text(ctx, option, x + 175, 277, 32, '#fff', { max: 320 });
        });
      }
      if (gate) return;
      const row = Math.min(62, 500 / this.ps.length);
      box(ctx, 1400, 345, 120, row * this.ps.length, 18, '#ffe99a', 6, ink);
      text(ctx, '🚪', 1460, 345 + row * this.ps.length / 2, 64);
      this.ps.forEach((p, i) => {
        const y = 345 + i * row + row / 2, ghost = this.ghostly(p);
        box(ctx, 280, y - 3, 1100, 6, 3, '#ffffff22');
        text(ctx, p.name, 75, y, 30, ghost ? '#b9aedf' : '#fff', { align: 'left', max: 190 });
        ctx.save();
        if (ghost) ctx.globalAlpha = .5;
        avatar(ctx, 310 + this.pos.get(p) / GOAL * 1050, y, row * .4, p.col, p.avatar, { mood: ghost ? 'dead' : 'happy', noShadow: true });
        ctx.restore();
      });
      if (this.phase === 'run') this.clockBar(ctx, 865);
    }
  }

  class Halves extends Stage {
    start() {
      const order = shuffle([...this.ps]);
      // Small groups get two turns each so the game is not over in a minute.
      this.authors = this.ps.length < 5 ? [...order, ...order] : order;
      this.offered = [];
      this.round = 0;
      this.next();
    }
    next() {
      if (this.round === this.authors.length) return void (this.over = true);
      this.author = this.authors[this.round++];
      const item = pick(dilemmas, d => 'split:' + d[0], this.offered);
      this.offered.push(item);
      [this.base, this.suggestions] = item;
      this.open('write', 30, [this.author]);
      for (const p of this.ps) {
        if (p === this.author) this.show(p, 'author', { title: this.base, options: this.suggestions });
        else this.wait(p, `${this.author.name} smišlja dilemu`, 'Pripremi se za glasanje', '🤔');
      }
    }
    valid(value) {
      if (this.phase === 'write') return typeof value === 'string' && value.trim().length >= 3;
      return value === 0 || value === 1;
    }
    botValue() {
      return this.phase === 'write' ? this.suggestions[integer(0, this.suggestions.length - 1)] : integer(0, 1);
    }
    advance() {
      if (this.phase === 'write') return this.vote();
      if (this.phase === 'vote') return this.tally();
      this.next();
    }
    vote() {
      const twist = (this.answers.get(this.author) ?? this.suggestions[0]).trim().replace(/\s+/g, ' ').slice(0, 90).replace(/[.!?]+$/, '');
      this.dilemma = `${this.base}, ali ${twist}.`;
      const voters = this.ps.filter(p => p !== this.author);
      this.open('vote', 20, voters);
      for (const p of this.ps) {
        if (p === this.author) this.wait(p, 'Dilema je postavljena', 'Nadaj se da se posvađaju', '🍿');
        else this.show(p, 'pick', { title: this.dilemma, note: 'Da li pristaješ?', options: ['👍 Pristajem', '👎 Nema šanse'] });
      }
    }
    tally() {
      const voters = this.ps.filter(p => p !== this.author);
      this.sides = [0, 1].map(side => voters.filter(p => this.answers.get(p) === side));
      const smaller = Math.min(this.sides[0].length, this.sides[1].length);
      const half = Math.floor(voters.length / 2);
      this.perfect = smaller === half;
      this.gain = Math.round(10 * smaller / half) + (this.perfect ? 3 : 0);
      this.add(this.author, this.gain);
      this.open('result', 6);
      for (const p of this.ps) {
        if (p === this.author) this.wait(p, `+${this.gain} poena`, this.perfect ? 'Savršena podela!' : smaller ? 'Dobra svađa' : 'Svi misle isto…',
          this.perfect ? '⚖️' : smaller ? '🔥' : '😴');
        else this.wait(p, `${this.sides[0].length} : ${this.sides[1].length}`, `${this.author.name} dobija +${this.gain}`, '⚖️');
      }
      this.sfx(smaller ? 'good' : 'bad');
    }
    draw(ctx) {
      tiles(ctx, '#2c5f9e', '#295993', 90);
      if (!this.round) return;
      this.strip(ctx, p => this.sc.get(p));
      const seconds = Math.max(0, Math.ceil(this.left / 60));
      text(ctx, `Pola-pola · ${this.round}/${this.authors.length} · ${this.author.name}`, 800, 115, 44, gold, { max: 1400 });
      box(ctx, 130, 165, 1340, 300, 40, '#f4efff', 8, ink);
      this.wrap(ctx, this.phase === 'write' ? `${this.base}, ali …` : this.dilemma, 318, 56, 1240, ink);
      if (this.phase === 'write') {
        avatar(ctx, 800, 640, 95, this.author.col, this.author.avatar, { mood: 'happy' });
        text(ctx, `Dilemu dopunjava ${this.author.name} · ${seconds} s`, 800, 790, 42, '#fff', { max: 1300 });
        this.clockBar(ctx, 845);
        return;
      }
      const result = this.phase === 'result';
      [['👍 PRISTAJEM', '#17906c'], ['👎 NEMA ŠANSE', '#b7364f']].forEach(([label, color], side) => {
        const x = 130 + side * 690;
        box(ctx, x, 500, 650, 280, 36, color, 8, ink);
        text(ctx, label, x + 325, 560, 52, '#fff', { max: 600 });
        if (!result) return text(ctx, '?', x + 325, 685, 130, '#ffffff80');
        this.sides[side].forEach((p, i) => {
          const px = x + 100 + i % 4 * 150, py = 640 + Math.floor(i / 4) * 85;
          avatar(ctx, px, py, 34, p.col, p.avatar, { noShadow: true });
          text(ctx, p.name, px, py + 45, 22, '#fff', { max: 140 });
        });
      });
      circle(ctx, 800, 640, 62, ink, 6, gold);
      text(ctx, result ? '⚖' : seconds, 800, 643, 56, gold);
      if (result) text(ctx, `${this.sides[0].length} : ${this.sides[1].length}   ·   ${this.author.name} +${this.gain}${this.perfect ? ' · SAVRŠENO!' : ''}`,
        800, 840, 48, mint, { max: 1400 });
      else {
        text(ctx, `Glasalo: ${this.answers.size}/${this.pending.size}`, 800, 820, 36, '#fff');
        this.clockBar(ctx, 862);
      }
    }
  }

  return [
    { id: 'haunt', name: 'Ukleta kuća', emoji: '🏚️', color: '#5a2d82', min: 2, limit: 600, Game: Haunt,
      desc: 'Kviz preživljavanja! Greška vodi u sobu iskušenja. Mrtvi postaju duhovi, spletkare i na kraju mogu oteti telo i pobeći.',
      keys: [['📱', 'Odgovaraj i preživi']] },
    { id: 'halves', name: 'Pola-pola', emoji: '⚖️', color: '#2c6fbf', min: 3, limit: 900, Game: Halves,
      desc: 'Dopuni dilemu tako da podeli ekipu. Ostali glasaju. Što je glasanje izjednačenije, to više poena dobijaš!',
      keys: [['✏️', 'Dopuni dilemu'], ['🗳️', 'Glasaj']] }
  ].map(({ Game, ...game }) => ({ ...game, team: false, startOnPlay: true, make: env => new Game(env) }));
}
