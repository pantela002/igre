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
    this.fx = { confetti() {} };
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
    hud() {}, setView(view) { this.view = view; }, fx() {}, buzz() {}
  }));
  const game = arenaGames(Game, { teams: ['red', 'blue'], shuffle: a => [...a], clamp: (n, a, b) => Math.max(a, Math.min(n, b)) })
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
      step(g, 5);
      tap(second, true);
    }
    step(g, 241);
    assert.deepEqual(g.ts, [round + 1, 0]);
  }
  assert(g.over);
});

test('relay timeouts pass the turn and a 2:2 decider uses the shortest legal share', () => {
  const g = start('relay', 8);
  g.ts = [2, 2];
  g.next();
  assert.equal(g.lanes[0].goal, 1);
  step(g, 360);
  assert.equal(g.lanes[0].missed, 1);
  assert.equal(g.lanes[0].active, g.lanes[0].players[1]);
});

test('a blade in an occupied slot costs a throw but awards no point', () => {
  const g = start('blades', 8);
  const p = g.ps[0];
  p.tap = true;
  step(g, 12);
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
  step(g, 10);
  assert(g.over);
  assert(!b.alive);
  assert(g.sc.get(a.p) > g.sc.get(b.p));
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
