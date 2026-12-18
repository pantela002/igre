const ink = '#241a45', gold = '#ffd93d', tau = 2 * Math.PI;
const range = n => Array.from({ length: n }, (_, i) => i);
const seconds = ticks => (ticks / 60).toFixed(2).replace('.', ',') + ' s';
const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// Coordinates follow the supplied 860 x 580 reference, inside the TV score strip.
export const walls = [
  [186,80,12,31], [185,125,61,13], [349,120,169,13], [349,132,12,22],
  [282,217,169,12], [439,195,12,23], [518,193,61,12], [567,203,12,37],
  [578,229,61,12], [668,125,62,13], [469,247,61,13], [228,253,13,12],
  [179,295,13,37], [119,349,73,13], [77,349,12,97], [55,374,23,12],
  [89,391,103,13], [55,434,23,12], [119,443,61,13], [180,431,12,37],
  [58,494,134,13], [58,506,13,28], [43,522,16,12], [0,404,23,12], [0,465,23,12],
  [663,295,12,37], [663,349,73,13], [765,349,12,97], [777,374,22,12],
  [663,391,103,13], [777,434,22,12], [675,443,61,13], [663,431,12,37],
  [663,494,133,13], [784,506,12,28], [796,522,15,12], [832,404,28,12], [832,465,28,12],
  [337,494,181,13], [421,506,13,31], [337,555,13,25], [505,555,13,25],
  [179,555,13,25], [663,555,12,25]
];
const starts = [[480,96],[714,327],[147,327],[363,470],[214,103],[696,103],[312,195],[496,225]];
const exits = [[0,138,4,181],[856,138,4,181],[396,491,62,4],[312,576,25,4],[518,576,24,4]];
const touches = (x, y, radius, [left, top, width, height]) =>
  Math.hypot(x - Math.max(left, Math.min(left + width, x)),
    y - Math.max(top, Math.min(top + height, y))) < radius;

export function timerTargets(a, b) {
  return range(13).map(i => i + 3).filter(t => t % a === 0 && t % b === 0);
}

export function arenaGames(Base, art) {
  const { text, box, circle, avatar, shuffle, clamp, tiles, teams } = art;
  class Relay extends Base {
    start() {
      this.hideTimer = true;
      this.groups = [this.team(0), this.team(1)];
      this.options = timerTargets(...this.groups.map(group => group.length));
      this.round = 0;
      this.next();
    }
    next() {
      this.round++;
      if (!this.deck?.length) {
        this.deck = shuffle(this.options);
        if (this.deck.length > 1 && this.deck.at(-1) === this.target) this.deck.reverse();
      }
      this.target = this.ts.every(score => score === 2) ? this.options[0] : this.deck.pop();
      this.result = '';
      this.lanes = this.groups.map((group, i) => ({
        players: group.map((_, j) => group[(j + this.round - 1) % group.length]),
        team: i, goal: this.target / group.length, times: [], elapsed: 0, start: null, missed: 0
      }));
      for (const lane of this.lanes) this.turn(lane);
    }
    turn(lane) {
      lane.elapsed = 0;
      lane.start = null;
      lane.delay = 24 + Math.floor(Math.random() * 50);
      lane.stop = Math.round(lane.goal * 60 * (.82 + Math.random() * .36));
      lane.active = lane.players[lane.times.length];
      lane.players.forEach((p, i) => {
        if (p === lane.active) this.clock(lane);
        else p.setView({ v: 'wait', emoji: '⏱️', title: i < lane.times.length ? 'Tvoj deo je gotov' : `Na redu: ${lane.active.name}`,
          sub: `Cilj ekipe: ${this.target} s · Tvoj deo: ${lane.goal} s` });
      });
    }
    clock(lane) {
      lane.active.setView({ v: 'clock', running: lane.start !== null, goal: lane.goal,
        tint: teams[lane.team], team: `${lane.team ? '🔵 PLAVI' : '🔴 CRVENI'} · ${lane.times.length + 1}/${lane.players.length}` });
    }
    act(p, msg) {
      const lane = this.lanes[p.team];
      if (msg.a !== 'clock' || this.result || lane.active !== p || msg.running !== (lane.start !== null)) return;
      if (lane.start === null) {
        lane.start = lane.elapsed;
        this.clock(lane);
      } else this.finishPart(lane, lane.elapsed - lane.start);
    }
    finishPart(lane, ticks) {
      if (ticks === null) lane.missed++;
      lane.times.push(ticks);
      this.turn(lane);
    }
    update() {
      if (this.result) {
        if (--this.pause <= 0) {
          if (this.ts.includes(3)) this.over = true;
          else this.next();
        }
        return;
      }
      for (const lane of this.lanes) {
        const p = lane.active;
        if (!p) continue;
        lane.elapsed++;
        const running = lane.start !== null;
        const elapsed = running ? lane.elapsed - lane.start : lane.elapsed;
        if (p.bot && elapsed >= (running ? lane.stop : lane.delay)) this.act(p, { a: 'clock', running });
        else if (elapsed >= (running ? lane.goal + 5 : 6) * 60) this.finishPart(lane, null);
      }
      if (this.lanes.some(l => l.active)) return;
      for (const lane of this.lanes) {
        lane.total = lane.times.reduce((sum, t) => sum + (t ?? 0), 0);
        lane.error = Math.abs(this.target * 60 - lane.total);
      }
      const [red, blue] = this.lanes;
      const diff = red.missed - blue.missed || red.error - blue.error;
      this.result = 'Nerešeno · bez poena';
      if (diff) {
        const winner = Number(diff > 0);
        this.ts[winner]++;
        this.result = winner ? 'Plavi +1' : 'Crveni +1';
        this.fx.confetti(36);
      }
      this.pause = 240;
      for (const lane of this.lanes) lane.players.forEach((p, i) => {
        const t = lane.times[i];
        p.setView({ v: 'wait', emoji: '⏱️', title: this.result,
          sub: `${t === null ? 'Propušten potez' : 'Ti: ' + seconds(t)} · Ekipa: ${seconds(lane.total)} / ${this.target} s` });
      });
    }
    draw(ctx) {
      tiles(ctx, '#7957cf', '#714dc5', 84);
      if (!this.lanes) return;
      this.teamScore(ctx);
      text(ctx, 'TAJMER 2', 800, 39, 32, gold);
      text(ctx, `Cilj: ${this.target} s`, 800, 137, 66, gold);
      for (const lane of this.lanes) {
        const x = 60 + 765 * lane.team;
        box(ctx, x, 206, 710, 520, 40, teams[lane.team], 8);
        text(ctx, `${lane.players.length} × ${lane.goal} s`, x + 355, 258, 48);
        lane.players.forEach((p, i) => {
          const y = 353 + i * 94;
          const active = lane.active === p;
          box(ctx, x + 24, y - 42, 662, 83, 22, active ? '#fff6c8' : '#241a4588');
          avatar(ctx, x + 76, y + 4, 28, p.col, p.avatar, { noShadow: true });
          const label = this.result ? (lane.times[i] === null ? 'Propušteno' : seconds(lane.times[i]))
            : active ? lane.start === null ? 'START' : 'Broji…' : i < lane.times.length ? (lane.times[i] === null ? '×' : '✔') : '…';
          text(ctx, p.name, x + 130, y, 37, active ? ink : '#fff', { align: 'left', max: 314, w: 0 });
          text(ctx, label, x + 647, y, 36, active ? ink : gold, { align: 'right', max: 185, w: 0 });
        });
        if (this.result) text(ctx, `${seconds(lane.total)} · greška ${seconds(lane.error)}`, x + 355, 774, 36);
      }
      text(ctx, this.result || 'Svako meri svoj deo · prvi do 3 poena', 800, 843, 45, gold);
    }
  }

  class Pinwheel extends Base {
    start() {
      this.pad([{ l: 'BACI 🎯', c: '#ff4757' }], false);
      this.angle = 0;
      this.pins = [];
      this.spots = this.ps.map((p, i) => ({
        p, angle: i * tau / this.ps.length - Math.PI / 2, left: 8, ready: 0, flight: 0
      }));
    }
    update(dt) {
      this.angle += dt * (1.26 + .56 * Math.sin(this.t * .85));
      for (const spot of this.spots) {
        const { p } = spot;
        if (p.bot && this.t >= spot.ready) p.q[0] = Number(Math.random() < dt * .65);
        if (p.on && spot.left && p.pressed(0) && this.t >= spot.ready) {
          spot.left--;
          spot.ready = this.t + .48;
          spot.flight = this.t + .16;
          this.sfx('tap');
        }
        if (spot.flight && this.t >= spot.flight) {
          spot.flight = 0;
          const angle = spot.angle - this.angle;
          if (this.pins.some(pin => Math.cos(pin.angle - angle) > Math.cos(.114))) {
            spot.miss = this.t + .38;
            p.buzz(120);
            this.sfx('bad');
          } else {
            this.pins.push({ angle, color: p.col });
            this.add(p, 1);
            this.sfx('good');
            p.buzz(28);
          }
        }
        p.hud(`Preostalo: ${spot.left} · Pogoci: ${this.sc.get(p)}`);
      }
      if (this.spots.every(s => !s.flight && (!s.left || !s.p.on))) this.over = true;
    }
    blade(ctx, angle, radius, color) {
      ctx.save();
      ctx.translate(800, 477);
      ctx.rotate(angle);
      ctx.translate(radius, 0);
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(22, -9);
      ctx.lineTo(22, 9);
      ctx.closePath();
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.stroke();
      box(ctx, 19, -7, 32, 14, 5, color, 3);
      box(ctx, 17, -12, 7, 24, 3, gold, 2);
      ctx.restore();
    }
    draw(ctx) {
      tiles(ctx, '#9149c6', '#8742bb', 80);
      const point = (a, r) => [800 + Math.cos(a) * r, 477 + Math.sin(a) * r];
      ctx.beginPath();
      for (const s of this.spots) ctx.lineTo(...point(s.angle, 331));
      ctx.closePath();
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#ffeaa885';
      ctx.stroke();
      circle(ctx, 800, 477, 201, '#ffd04e', 9);
      circle(ctx, 800, 477, 169, '#ff8258', 6);
      circle(ctx, 800, 477, 109, '#fa4965', 6);
      for (const i of range(12)) circle(ctx, ...point(this.angle + i * tau / 12, 184), 7, ink);
      text(ctx, 'POGOCI', 800, 449, 31);
      text(ctx, this.pins.length, 800, 509, 65, gold);
      for (const pin of this.pins) this.blade(ctx, pin.angle + this.angle, 198, pin.color);
      for (const s of this.spots) {
        const [x, y] = point(s.angle, 331);
        if (s.flight || s.left) this.blade(ctx, s.angle, s.flight ? 198 + (s.flight - this.t) * 406 : 263, s.p.col);
        avatar(ctx, x, y, 30, s.p.col, s.p.avatar, { noShadow: true, mood: s.miss > this.t ? 'sad' : 'ok' });
        const side = Math.cos(s.angle) < -.1 ? -1 : 1;
        text(ctx, `${s.p.name} · ${s.left}`, x + side * 48, y, 25, '#fff', { align: side < 0 ? 'right' : 'left', max: 218 });
      }
      this.strip(ctx, p => this.sc.get(p));
    }
  }

  class Arrows extends Base {
    start() {
      this.pad([{ l: 'ZATEGNI I PUSTI', aim: true, c: '#6c4abb' }]);
      this.shots = [];
      const positions = shuffle(starts);
      this.balls = this.ps.map((p, i) => {
        const [x, y] = positions[i];
        return { p, x, y, vx: 0, vy: 0, ready: 0, charge: 0, alive: true, hp: 3, shield: 1, grounded: false };
      });
    }
    move(ball, dt) {
      const { p } = ball;
      ball.vx += p.x * 1080 * dt;
      ball.vx *= Math.exp(-dt * 3.2);
      if (ball.grounded && p.y < -.38) ball.vy = -475;
      ball.grounded = false;
      ball.vy = Math.min(600, ball.vy + (900 + Math.max(0, p.y) * 450) * dt);
      for (const axis of ['x', 'y']) {
        const speed = axis === 'x' ? 'vx' : 'vy';
        ball[axis] += ball[speed] * dt;
        for (const [x, y, w, h] of walls) {
          if (ball.x <= x - 12 || ball.x >= x + w + 12 || ball.y <= y - 12 || ball.y >= y + h + 12) continue;
          const low = axis === 'x' ? x : y, span = axis === 'x' ? w : h;
          ball[axis] = ball[speed] > 0 ? low - 12 : low + span + 12;
          if (axis === 'y' && ball.vy > 0) ball.grounded = true;
          ball[speed] = 0;
        }
      }
      if (ball.y >= 568) ball.grounded = true;
      if (ball.x < 12 || ball.x > 848) ball.vx *= -.55;
      if (ball.y < 12 || ball.y > 568) ball.vy = 0;
      ball.x = clamp(ball.x, 12, 848);
      ball.y = clamp(ball.y, 12, 568);
    }
    update(dt) {
      const live = this.balls.filter(b => b.alive);
      for (const b of live) {
        const { p } = b;
        if (!p.on) { if (p.awayT > 5) b.hp = 0; continue; }
        const target = live.filter(q => q !== b).reduce((best, q) => !best || near(b, q) < near(b, best) ? q : best, null);
        if (!target) break;
        if (p.bot) {
          p.x = Math.sign(target.x - b.x) * .7;
          p.y = b.grounded && Math.random() < dt * 2 ? -1 : 0;
          p.aim[0] = { x: target.x - b.x, y: target.y - b.y - 12 };
          p.held = Number(this.t >= b.ready);
          p.q[0] = Number(b.charge >= .56);
        }
        this.move(b, dt);
        const aim = p.aim[0];
        b.angle = Math.hypot(aim.x, aim.y) > .1 ? Math.atan2(aim.y, aim.x) : Math.atan2(target.y - b.y, target.x - b.x);
        if (this.t >= b.ready && p.holding(0)) b.charge = Math.min(1, b.charge + dt);
        if (this.t >= b.ready && p.pressed(0)) {
          const speed = 520 + b.charge * 390;
          this.shots.push({ x: b.x, y: b.y, vx: Math.cos(b.angle) * speed, vy: Math.sin(b.angle) * speed, owner: b, life: 2 });
          b.ready = this.t + .65;
          this.sfx('shoot');
        }
        if (!p.holding(0) || b.ready > this.t) b.charge = 0;
        if (exits.some(rect => touches(b.x, b.y, 12, rect))) b.hp = 0;
        p.hud(b.ready > this.t ? 'Punjenje…' : b.charge ? `Snaga ${Math.ceil(b.charge * 10) * 10}%` : 'Nišani pa pusti');
      }
      this.shots = this.shots.filter(shot => {
        shot.life -= dt;
        if (shot.life <= 0) return false;
        for (let i = 0; i < 3; i++) {
          shot.vy += 110 * dt / 3;
          shot.x += shot.vx * dt / 3;
          shot.y += shot.vy * dt / 3;
          if (shot.x < 0 || shot.y < 0 || shot.x > 860 || shot.y > 580 ||
              walls.some(rect => touches(shot.x, shot.y, 2, rect))) return false;
          const hit = live.find(b => b !== shot.owner && b.hp > 0 && b.shield <= this.t && near(b, shot) < 15);
          if (!hit) continue;
          hit.hp--;
          hit.shield = this.t + .65;
          hit.vx += shot.vx * .82;
          hit.vy = shot.vy * .56 - 185;
          hit.p.buzz(75);
          this.sfx('hit');
          return false;
        }
        return true;
      });
      for (const b of live) {
        if (b.hp <= 0) {
          b.alive = false;
          this.add(b.p, this.ps.length - live.length);
          b.p.fx('ko', 'Ispao si!');
          b.p.setView({ v: 'wait', title: 'Ispao si!', emoji: '🏹', sub: 'Prati završnicu na TV-u.' });
        }
      }
      if (this.balls.filter(b => b.alive).length <= 1) this.timeUp();
    }
    timeUp() {
      if (this.over) return;
      for (const b of this.balls) if (b.alive) this.add(b.p, this.ps.length + b.hp);
      this.over = true;
    }
    draw(ctx) {
      tiles(ctx, '#292442', '#2e284b', 80);
      ctx.save();
      ctx.translate(198, 76);
      ctx.scale(1.4, 1.4);
      box(ctx, 0, 0, 860, 580, 16, '#393941', 6);
      for (const [x,y,w,h,c] of [[349,127,102,94,'#619e6e'],[85,395,105,103,'#a04c53'],
        [665,395,104,103,'#555aa8'],[342,505,170,75,'#b3ae61']]) box(ctx,x,y,w,h,3,c);
      for (const [x,y,w,h] of walls) box(ctx, x, y, w, h, 2, '#777783', 2, '#2a2738');
      for (const [x,y,w,h] of exits) box(ctx, x, y, w, h, 2, gold);
      for (const b of this.balls) {
        if (!b.alive) continue;
        const { x, y, p } = b;
        circle(ctx, x, y, 12, p.col, 2, this.t < b.shield ? '#fff' : ink);
        circle(ctx, x - 4, y - 4, 3, '#ffffffaa');
        text(ctx, p.name, clamp(x, 49, 811), y < 40 ? y + 24 : y - 24, 14, '#fff', { max: 94, w: 3 });
        if (b.charge) {
          ctx.strokeStyle = gold;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(b.angle) * (28 + 40 * b.charge), y + Math.sin(b.angle) * (28 + 40 * b.charge));
          ctx.stroke();
        }
      }
      for (const shot of this.shots) {
        ctx.save();
        ctx.translate(shot.x, shot.y);
        ctx.rotate(Math.atan2(shot.vy, shot.vx));
        box(ctx, -20, -2, 20, 4, 2, shot.owner.p.col, 1, '#fff');
        ctx.beginPath();
        ctx.moveTo(5, 0);
        ctx.lineTo(-5, -5);
        ctx.lineTo(-5, 5);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      this.strip(ctx, p => `${this.balls.find(b => b.p === p).hp}♥`, p => !this.balls.find(b => b.p === p).alive);
    }
  }

  return [
    { id: 'blades', emoji: '🎯', name: 'Vrtlog sečiva', color: '#c34383', limit: 30, team: false, min: 2,
      desc: 'Baci osam noževa sa svog mesta u rotirajući disk. Pogodi prazninu između drški. Svaki uspešan pogodak vredi poen.',
      keys: [['🎯', 'Dodirni za bacanje']], make: env => new Pinwheel(env) },
    { id: 'relay', emoji: '⏳', name: 'Tajmer 2', color: '#6c50db', limit: 360, team: true, min: 2, startOnPlay: true,
      desc: 'Merite redom po jedan jednak deo timskog vremena. Dodirni START, broj u sebi i dodirni STOP. Bliži zbir osvaja poen. Igra se do 3!',
      keys: [['⏱️', 'Dva dodira po potezu']], make: env => new Relay(env) },
    { id: 'arrows', emoji: '🏹', name: 'Streličari', color: '#157c93', limit: 90, team: false, min: 2,
      desc: 'Poslednji u areni pobeđuje! Imaš tri srca. Strele te odguruju, a žuti rubovi izbacuju iz igre. Ako vreme istekne, odlučuju srca.',
      keys: [['🕹️', 'Gore za skok'], ['🏹', 'Zategni, nanišani i pusti']], make: env => new Arrows(env) }
  ];
}
