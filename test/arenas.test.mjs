import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { arenaGames, timerTargets } from '../public/arenas.js';

class Game {
  constructor({ ps }) {
    this.ps = ps;
    this.ts = [0, 0];
    this.sc = new Map(ps.map(p => [p, 0]));
    this.t = 0;
    this.fx = { confetti() {}, ring() {} };
  }
  team(n) { return this.ps.filter(p => p.team === n); }
  pad() {}
  sfx() {}
  add(p, n) { this.sc.set(p, this.sc.get(p) + n); }
}
function start(id, count = 4) {
  const ps = Array.from({ length: count }, (_, i) => ({
    team: i % 2, name: `Igrač ${i}`, on: true, x: 0, y: 0, aim: [{ x: 0, y: 0 }],
    pressed() { return this.tap; }, holding() { return this.hold; },
    hud() {}, setView(view) { this.view = view; }, send(msg) { this.last = msg; }, fx() {}, buzz() {}
  }));
  const game = arenaGames(Game, { teams: ['red', 'blue'], collide() {}, shuffle: a => [...a], clamp: (n, a, b) => Math.max(a, Math.min(n, b)) })
    .find(g => g.id === id).make({ ps });
  game.start();
  return game;
}
function step(g, count = 1) {
  for (let i = 0; i < count && !g.over; i++) {
    g.t += 1 / 60;
    g.update(1 / 60);
    for (const p of g.ps) p.tap = false;
  }
}

test('ice rush locks a private choice, launches everyone together and awards the last survivor', () => {
  const g = start('iceRush', 2);
  const [a, b] = g.skaters;
  Object.assign(a, { x: 1080, y: 475 });
  Object.assign(b, { x: 700, y: 475 });
  Object.assign(a.p, { x: 1, tap: true });
  step(g);
  a.p.x = -1;
  step(g, 358);
  assert.equal(g.phase, 'plan');
  assert.equal(b.p.last.seconds, 1);
  assert.equal(a.p.view.v, 'wait');
  assert.equal(a.x, 1080);
  assert.equal(b.p.view.v, 'pad');
  b.p.y = .4;
  step(g);
  assert.equal(g.phase, 'reveal');
  step(g, 48);
  assert(a.x > 1080 && b.y > 475);
  step(g, 30);
  assert.equal(g.phase, 'done');
  assert.equal(g.sc.get(b.p), 1);
  assert.equal(g.sc.get(a.p), 0);
});

test('ice rush plays three rounds with everyone back on the ice and adds up the points', () => {
  const g = start('iceRush', 2);
  const [a, b] = g.ps;
  for (let round = 1; round <= 3; round++) {
    assert.equal(g.round, round);
    assert(!g.over);
    assert(g.skaters.every(s => s.alive));
    assert(g.ps.every(p => p.view.v === 'pad'));
    g.skaters[1].x = 1300;
    a.tap = b.tap = true;
    step(g, 240);
    assert.equal(g.sc.get(a), round);
  }
  assert(g.over);
  assert.equal(g.sc.get(b), 0);
});

test('eight penguins have extra starting space without moving closer to the edge', () => {
  const g = start('iceRush', 8);
  assert(g.radius > start('iceRush', 4).radius);
  assert(489 + g.radius + 4 <= 900);
  for (const [i, s] of g.skaters.entries()) {
    const next = g.skaters[(i + 1) % 8];
    assert(Math.hypot(next.x - s.x, next.y - s.y) > 180);
    assert(g.radius - Math.hypot(s.x - 800, s.y - 475) >= 150);
  }
});

test('ice rush shrinks and resets choices even when everyone stays still', () => {
  const g = start('iceRush');
  const initial = g.radius;
  for (const p of g.ps) p.tap = true;
  step(g, 169);
  assert.equal(g.turn, 2);
  assert(Math.abs(initial - g.radius - 35) < .01);
  assert(g.skaters.every(s => !s.locked && s.p.view.v === 'pad'));
  step(g, 60 * 360);
  assert.equal(g.round, 3);
  assert(g.over);
});

test('all team splits can measure the same 3–15 s goal in whole seconds', () => {
  for (let n = 2; n <= 8; n++) {
    const g = start('relay', n);
    const [a,b] = g.lanes.map(l => l.players.length);
    const options = timerTargets(a,b);
    assert(options.length);
    for (const t of options) assert(t >= 3 && t <= 15 && t % a === 0 && t % b === 0);
    assert(g.lanes.every(l => l.goal * l.players.length === g.target));
  }
});

test('relay accepts two taps per player in order, rotates the starter and ends at three wins', () => {
  const g = start('relay', 6);
  const tap = (p,running) => g.act(p, { a: 'clock', running });
  for (let round = 0; round < 3; round++) {
    const [a,b] = g.lanes;
    assert.equal(a.active, g.team(0)[round]);
    assert.equal(a.players[1].view.next, true);
    for (let i = 0; i < 3; i++) {
      const first = a.active, second = b.active;
      tap(second, true);
      tap(a.players[(i + 1) % 3], false);
      assert.equal(a.start, null);
      assert.equal(b.start, null);
      tap(first, false);
      tap(second, false);
      tap(first, false);
      step(g, 60 * a.goal);
      tap(first, true);
      if (i < 2) assert.equal(a.players[i + 1].view.active, true);
      step(g, 5);
      tap(second, true);
    }
    step(g, 241);
    assert.deepEqual(g.ts, [round + 1, 0]);
  }
  assert(g.over);
});

test('relay shows a personal target and auto-starts instead of skipping an idle player', () => {
  const g = start('relay', 8);
  g.ts = [2, 2];
  g.next();
  assert.equal(g.lanes[0].goal, 1);
  const lane = g.lanes[0], first = lane.active;
  step(g, 180);
  for (const p of lane.players) {
    assert.equal(p.view.goal, 'Izmeri 1 sekundu');
    assert.equal(p.last.left, .5);
  }
  step(g, 180);
  assert.equal(lane.missed, 0);
  assert.equal(lane.active, first);
  assert(first.view.auto && first.view.running);
  g.act(first, { a: 'clock', running: false });
  step(g, 60);
  g.act(first, { a: 'clock', running: true });
  assert.deepEqual(lane.times, [60]);
  assert.equal(lane.active, lane.players[1]);
  step(g, 720);
  assert.equal(lane.missed, 1);
  assert(lane.players[1].view.missed);
  assert.equal(lane.active, lane.players[2]);
});

test('a blade in an occupied slot costs a throw but awards no point', () => {
  const g = start('blades', 8);
  const p = g.ps[0];
  p.tap = true;
  step(g, 5);
  assert.equal(g.sc.get(p), 0);
  step(g);
  assert.equal(g.sc.get(p), 1);
  assert.equal(g.spots[0].left, 7);
  const s = g.spots[0];
  s.flight = g.t;
  g.pins[0].angle = s.angle - g.angle;
  step(g);
  assert.equal(g.sc.get(p), 1);
  assert.equal(g.pins.length, 1);
});

test('arrows are released only on a shot and the last survivor wins', () => {
  const g = start('arrows', 2);
  const [a, b] = g.balls;
  Object.assign(a, { x: 300, y: 300 });
  Object.assign(b, { x: 365, y: 300, shield: 0, hp: 1 });
  a.p.aim[0].x = 1;
  a.p.hold = true;
  step(g, 4);
  assert.equal(g.shots.length, 0);
  a.p.hold = false;
  a.p.tap = true;
  step(g, 15);
  assert(g.over);
  assert(!b.alive);
  assert(g.sc.get(a.p) > g.sc.get(b.p));
});

test('all yellow strips launch the archer without damage or repeated impulses on contact', () => {
  for (const [x,y,dir] of [[12,230,1],[848,230,-1],[425,482,0],[318,568,0],[532,568,0]]) {
    const g = start('arrows', 2);
    const a = g.balls[0];
    Object.assign(a, {x,y,vy:100});
    step(g);
    assert.equal(Math.sign(a.vx), dir);
    assert(a.vy < -300 && !a.grounded);
    const launch = a.vy;
    step(g);
    assert(a.vy > launch);
    assert(a.alive && a.hp === 3 && !g.over);
  }
});

test('normal jumps clear a high platform and horizontal movement stays below 180 units per second', () => {
  const g = start('arrows', 2);
  const a = g.balls[0];
  Object.assign(a, { x: 245, y: 568, grounded: true });
  a.p.y = -1;
  step(g, 52);
  assert(a.y < 410 && a.y > 380);
  a.p.x = 1;
  step(g, 40);
  assert(a.vx > 140 && a.vx < 180);
});

test('Trivia has 500 unique prompts with four distinct answers', () => {
  const { questions } = JSON.parse(readFileSync(new URL('../public/sr.json', import.meta.url)));
  const normalize = text => text.toLowerCase().replace(/[^\p{L}\d]/gu, '');
  assert.equal(questions.length, 500);
  assert.equal(new Set(questions.map(q => normalize(q.prompt))).size, 500);
  for (const q of questions) {
    assert(q.category && q.prompt && q.correct && q.wrong.every(Boolean));
    assert.equal(q.wrong.length, 3);
    assert.equal(new Set([q.correct, ...q.wrong].map(v => v.trim().toLowerCase())).size, 4, q.prompt);
  }
});
