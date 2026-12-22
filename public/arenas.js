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
const springs = [[0,138,4,181],[856,138,4,181],[396,491,62,4],[312,576,25,4],[518,576,24,4]];
const startWindow = 360;
const goalLabel = n => `Izmeri ${n} ${n === 1 ? 'sekundu' : n < 5 ? 'sekunde' : 'sekundi'}`;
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
      this.clock(lane);
      if (lane.active && !lane.active.bot) lane.active.buzz(50);
    }
    clock(lane) {
      lane.players.forEach((p, i) => {
        const done = i < lane.times.length;
        p.setView({ v: 'clock', round: this.round, active: p === lane.active,
          current: lane.active?.name, running: lane.start !== null, auto: lane.start === startWindow,
          goal: goalLabel(lane.goal), done, next: i === lane.times.length + 1, missed: done && lane.times[i] === null,
          tint: teams[lane.team], team: `${lane.team ? '🔵 PLAVI' : '🔴 CRVENI'} · ${i + 1}/${lane.players.length}` });
      });
      this.progress(lane);
    }
    progress(lane) {
      if (!lane.active || lane.start !== null) return;
      const left = startWindow - lane.elapsed;
      for (const p of lane.players) {
        if (!p.bot && p.on) p.send({ t: 'clockBar', gen: p.gen, left: left / startWindow, seconds: Math.ceil(left / 60) });
      }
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
        else if (!running && elapsed >= startWindow) {
          this.act(p, { a: 'clock', running: false });
          p.buzz(100);
          this.sfx('go');
        } else if (!running && elapsed % 6 === 0) this.progress(lane);
        else if (running && elapsed >= (lane.goal + 5) * 60) this.finishPart(lane, null);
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
          sub: `${t === null ? 'STOP nije pritisnut' : 'Ti: ' + seconds(t)} · Ekipa: ${seconds(lane.total)} / ${this.target} s` });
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
        text(ctx, goalLabel(lane.goal), x + 355, 258, 48);
        lane.players.forEach((p, i) => {
          const y = 353 + i * 94;
          const active = lane.active === p;
          box(ctx, x + 24, y - 42, 662, 83, 22, active ? '#fff6c8' : '#241a4588');
          avatar(ctx, x + 76, y + 4, 28, p.col, p.avatar, { noShadow: true });
          const label = this.result ? (lane.times[i] === null ? 'Propušteno' : seconds(lane.times[i]))
            : active ? lane.start === null ? `Start za ${Math.ceil((startWindow - lane.elapsed) / 60)} s` : 'Broji…'
              : i < lane.times.length ? (lane.times[i] === null ? '×' : '✔') : `${lane.goal} s`;
          text(ctx, p.name, x + 130, y, 37, active ? ink : '#fff', { align: 'left', max: 314, w: 0 });
          text(ctx, label, x + 647, y, 36, active ? ink : gold, { align: 'right', max: 185, w: 0 });
        });
        if (lane.active && lane.start === null) {
          box(ctx, x + 42, 692, 626, 15, 8, ink);
          box(ctx, x + 42, 692, 626 * (1 - lane.elapsed / startWindow), 15, 8, gold);
        }
        if (this.result) text(ctx, `${seconds(lane.total)} · greška ${seconds(lane.error)}`, x + 355, 774, 36);
      }
      text(ctx, this.result || 'Svako meri svoj deo · prvi do 3 poena', 800, 843, 45, gold);
    }
  }

  class IceRush extends Base {
    start() {
      this.hideTimer = true;
      this.round = 0;
      this.nextRound();
    }
    nextRound() {
      this.round++;
      this.result = '';
      this.radius = 385 + 5 * clamp(this.ps.length - 6, 0, 2);
      const startRadius = this.radius - 151;
      this.turn = 0;
      const offset = Math.random() * tau;
      this.skaters = this.ps.map((p, i) => {
        const angle = offset + i * tau / this.ps.length;
        return { p, alive: true, r: 33, x: 800 + startRadius * Math.cos(angle), y: 475 + startRadius * Math.sin(angle) };
      });
      this.plan();
    }
    plan() {
      this.turn++;
      this.phase = 'plan';
      this.left = 360;
      const active = this.skaters.filter(s => s.alive);
      for (const s of active) {
        s.dx = s.dy = 0;
        s.locked = s.p.bot;
        if (s.p.bot) {
          const target = shuffle(active.filter(other => other !== s))[0];
          const angle = Math.atan2(target.y - s.y, target.x - s.x) + (Math.random() - .5) * .42;
          const power = clamp(near(s, target) / 480 + .18, .25, 1);
          s.dx = Math.cos(angle) * power;
          s.dy = Math.sin(angle) * power;
        } else {
          s.p.setView({ v: 'pad', stick: true, keepDirection: true, stickLabel: 'SMER I SNAGA',
            title: `Potez ${this.turn}`, seconds: 6, tint: s.p.col, btns: [{ l: 'POTVRDI', c: '#16b89d' }] });
        }
      }
    }
    update(dt) {
      this.left--;
      if (this.phase === 'done') {
        if (this.left) return;
        if (this.round === 3) this.over = true;
        else this.nextRound();
        return;
      }
      const active = this.skaters.filter(s => s.alive);
      if (this.phase === 'plan') {
        for (const s of active) {
          if (s.locked) continue;
          s.dx = s.p.x;
          s.dy = s.p.y;
          if (this.left && this.left % 60 === 0) s.p.send({ t: 'partyTime', gen: s.p.gen, seconds: this.left / 60 });
          if (s.p.pressed(0)) {
            s.locked = true;
            s.p.buzz(35);
            s.p.setView({ v: 'wait', title: 'Zalet potvrđen!', emoji: '🔒',
              sub: `Snaga: ${Math.round(100 * Math.hypot(s.dx, s.dy))}% · gledaj led` });
          }
        }
        if (this.left && !active.every(s => s.locked)) return;
        this.phase = 'reveal';
        this.left = 48;
        for (const s of active) {
          if (!s.locked) s.p.setView({ v: 'wait', title: 'Gledaj led!', emoji: '🐧' });
        }
        this.sfx('count');
        return;
      }
      if (this.phase === 'reveal') {
        if (this.left) return;
        this.phase = 'slide';
        this.left = 120;
        for (const s of active) {
          s.vx = s.dx * 940;
          s.vy = s.dy * 940;
        }
        this.sfx('dash');
      }
      for (const s of active) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= .971;
        s.vy *= .971;
      }
      art.collide(active, .94, (a, b, speed) => {
        if (speed > 100) this.sfx('bounce');
      });
      if (this.left < 60) this.radius = Math.max(0, this.radius - 35 * dt);
      for (const s of active) {
        if (Math.hypot(s.x - 800, s.y - 475) < this.radius) continue;
        s.alive = false;
        s.p.buzz(160);
        s.p.setView({ v: 'wait', title: 'Upao si u vodu!', emoji: '💦', sub: 'Prati završnicu na TV-u' });
        this.fx.ring(s.x, s.y, 65, '#fff');
      }
      const survivors = active.filter(s => s.alive);
      for (const s of survivors) this.add(s.p, active.length - survivors.length);
      if (survivors.length <= 1) {
        this.phase = 'done';
        this.left = 180;
        this.result = survivors.length ? `${survivors[0].p.name} pobeđuje!` : 'Istovremeno ispadanje!';
        this.sfx('good');
      } else if (!this.left) this.plan();
    }
    draw(ctx) {
      tiles(ctx, '#087fae', '#0876a4', 82);
      if (!this.skaters) return;
      const r = this.radius;
      circle(ctx, 800, 489, r, '#47bddf', 7, ink);
      circle(ctx, 800, 475, r, '#c6f6ff', 7, '#fff');
      if (r > 35) circle(ctx, 800, 475, r - 35, undefined, 4, '#66cce0');
      for (const s of this.skaters) {
        if (!s.alive) continue;
        const { x, y, p } = s;
        if (this.phase === 'reveal' && (s.dx || s.dy)) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.atan2(s.dy, s.dx));
          const length = 46 + 116 * Math.hypot(s.dx, s.dy);
          box(ctx, 0, -6, length, 12, 5, p.col, 3, ink);
          ctx.beginPath();
          ctx.moveTo(length + 18, 0);
          ctx.lineTo(length - 5, -16);
          ctx.lineTo(length - 5, 16);
          ctx.closePath();
          ctx.fillStyle = p.col;
          ctx.fill();
          ctx.strokeStyle = ink;
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.restore();
        }
        circle(ctx, x, y + 5, 34, '#15658e55');
        for (const sign of [-1, 1]) circle(ctx, x + 15 * sign, y + 28, 10, gold, 3, ink);
        circle(ctx, x, y, 33, p.col, 4, ink);
        circle(ctx, x, y + 6, 22, '#fff');
        for (const sign of [-1, 1]) {
          circle(ctx, x + 10 * sign, y - 6, 12, '#fff');
          circle(ctx, x + 10 * sign, y - 6, 5, ink);
        }
        box(ctx, x - 9, y, 18, 10, 5, '#ff9c31', 2, ink);
        text(ctx, p.name, x, y - 50, 22, '#fff', { max: 128, w: 5 });
      }
      const planning = this.phase === 'plan';
      box(ctx, 50, 350, 300, 210, 32, ink);
      text(ctx, `Runda ${this.round}/3 · Potez ${this.turn}`, 200, 397, 30, '#fff', { max: 270 });
      text(ctx, this.result || (planning ? 'Izaberi zalet' : this.phase === 'reveal' ? 'Spremi se!' : 'Klizanje!'),
        200, 456, 38, gold, { max: 265 });
      if (planning) {
        box(ctx, 80, 504, 240, 18, 9, '#544875');
        box(ctx, 80, 504, 240 * this.left / 360, 18, 9, '#60ffd3');
        text(ctx, `${Math.ceil(this.left / 60)} s`, 1390, 455, 86, gold);
      }
      this.strip(ctx, p => this.sc.get(p), p => !this.skaters.find(s => s.p === p).alive);
    }
  }

  const flightTime = .08;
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
          spot.flight = this.t + flightTime;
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
        const status = !spot.left ? 'Nema više bacanja' : this.t < spot.ready ? 'Sačekaj…' : `Preostalo: ${spot.left}`;
        p.hud(`${status} · Pogoci: ${this.sc.get(p)}`);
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
        if (s.flight || s.left) this.blade(ctx, s.angle, s.flight ? 198 + 65 * (s.flight - this.t) / flightTime : 263, s.p.col);
        avatar(ctx, x, y, 30, s.p.col, s.p.avatar, { noShadow: true, mood: s.miss > this.t ? 'sad' : 'ok' });
        const side = Math.cos(s.angle) < -.1 ? -1 : 1;
        text(ctx, `${s.p.name} · ${s.left}`, x + side * 48, y, 25, '#fff', { align: side < 0 ? 'right' : 'left', max: 218 });
      }
      this.strip(ctx, p => this.sc.get(p));
    }
  }

  class Arrows extends Base {
    start() {
      this.pad([{ l: 'ZATEGNI I PUSTI', aim: true, c: '#6c4abb', moveLabel: '↑ SKOK' }]);
      this.shots = [];
      const positions = shuffle(starts);
      this.balls = this.ps.map((p, i) => {
        const [x, y] = positions[i];
        return { p, x, y, vx: 0, vy: 0, ready: 0, charge: 0, alive: true, hp: 3, shield: 1, grounded: false, boost: 0 };
      });
    }
    move(ball, dt) {
      const { p } = ball;
      ball.boost = Math.max(0, ball.boost - dt);
      ball.vx += p.x * 630 * dt;
      ball.vx *= Math.exp(-dt * (ball.boost ? 1.35 : 3.5));
      if (ball.grounded && p.y < -.38) ball.vy = -400;
      ball.grounded = false;
      ball.vy = Math.min(410, ball.vy + (455 + Math.max(0, p.y) * 235) * dt);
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
      if (!ball.boost) {
        const spring = springs.find(rect => touches(ball.x, ball.y, 12, rect));
        if (spring) {
          const side = spring[2] < spring[3];
          if (side) ball.vx = ball.x < 430 ? 465 : -465;
          ball.vy = side ? -315 : -625;
          ball.grounded = false;
          ball.boost = .32;
          p.buzz(35);
          this.sfx('jump');
        }
      }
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
          p.y = b.grounded && Math.random() < dt * 3 ? -1 : 0;
          p.aim[0] = { x: target.x - b.x, y: target.y - b.y - 18 };
          p.held = Number(this.t >= b.ready);
          p.q[0] = Number(b.charge >= .85);
        }
        this.move(b, dt);
        const aim = p.aim[0];
        b.angle = Math.hypot(aim.x, aim.y) > .1 ? Math.atan2(aim.y, aim.x) : Math.atan2(target.y - b.y, target.x - b.x);
        if (this.t >= b.ready && p.holding(0)) b.charge = Math.min(1, b.charge + dt);
        if (this.t >= b.ready && p.pressed(0)) {
          const speed = 325 + b.charge * 235;
          this.shots.push({ x: b.x, y: b.y, vx: Math.cos(b.angle) * speed, vy: Math.sin(b.angle) * speed, owner: b, life: 2 });
          b.ready = this.t + 1.15;
          this.sfx('shoot');
        }
        if (!p.holding(0) || b.ready > this.t) b.charge = 0;
        p.hud(b.ready > this.t ? 'Punjenje…' : b.charge ? `Snaga ${Math.ceil(b.charge * 10) * 10}%` : 'Nišani pa pusti');
      }
      this.shots = this.shots.filter(shot => {
        shot.life -= dt;
        if (shot.life <= 0) return false;
        for (let i = 0; i < 3; i++) {
          shot.vy += 65 * dt / 3;
          shot.x += shot.vx * dt / 3;
          shot.y += shot.vy * dt / 3;
          if (shot.x < 0 || shot.y < 0 || shot.x > 860 || shot.y > 580 ||
              walls.some(rect => touches(shot.x, shot.y, 2, rect))) return false;
          const hit = live.find(b => b !== shot.owner && b.hp > 0 && b.shield <= this.t && near(b, shot) < 15);
          if (!hit) continue;
          hit.hp--;
          hit.shield = this.t + 1.35;
          hit.vx += shot.vx * .65;
          hit.vy = shot.vy * .42 - 140;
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
      for (const [x,y,w,h] of springs) {
        box(ctx, x, y, w, h, 2, gold);
        const side = w < h;
        const offset = 17 + Math.sin(this.t * 5) * 3;
        const dir = x ? -1 : 1;
        text(ctx, side ? (x ? '↖' : '↗') : '↑', x + w / 2 + (side ? dir * offset : 0),
          y + h / 2 - (side ? 0 : offset), 19, gold, { w: 3 });
      }
      for (const b of this.balls) {
        if (!b.alive) continue;
        const { x, y, p } = b;
        if (b.boost) circle(ctx, x, y, 16, '#ffdc4540', 2, gold);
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
    { id: 'iceRush', emoji: '🐧', name: 'Sumo na ledu 2', color: '#068fb5', limit: 360, team: false, min: 2, startOnPlay: true,
      desc: 'Povuci dalje za jači zalet. Pusti prst da zadržiš smer, pa potvrdi. Posle 6 s svi kreću zajedno. Tri runde, poeni se sabiraju. Poslednji pingvin na ledu dobija rundu!',
      keys: [['🕹️', 'Smer i snaga'], ['🔒', 'Potvrdi zalet']], make: env => new IceRush(env) },
    { id: 'blades', emoji: '🎯', name: 'Vrtlog sečiva', color: '#c34383', limit: 30, team: false, min: 2,
      desc: 'Baci osam noževa sa svog mesta u rotirajući disk. Pogodi prazninu između drški. Svaki uspešan pogodak vredi poen.',
      keys: [['🎯', 'Dodirni za bacanje']], make: env => new Pinwheel(env) },
    { id: 'relay', emoji: '⏳', name: 'Tajmer 2', color: '#6c50db', limit: 360, team: true, min: 2, startOnPlay: true,
      desc: 'Svako meri vreme sa svog telefona. Pritisni START ili sačekaj kraj trake. Broj u sebi i pritisni STOP. Bliži zbir osvaja poen!',
      keys: [['⏱️', 'Dva dodira po potezu']], make: env => new Relay(env) },
    { id: 'arrows', emoji: '🏹', name: 'Streličari', color: '#157c93', limit: 90, team: false, min: 2,
      desc: 'Poslednji u areni pobeđuje! Imaš tri srca. Strele te odguruju, a žute linije te lansiraju. Ako vreme istekne, odlučuju srca.',
      keys: [['🕹️', 'Gore za skok'], ['🏹', 'Zategni, nanišani i pusti']], make: env => new Arrows(env) }
  ];
}
