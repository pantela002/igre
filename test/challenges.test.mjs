import test from 'node:test';
import assert from 'node:assert/strict';
import { newGames } from '../public/challenges.js';
import { edge, makePuzzle, validRoute } from '../public/grid.js';

class Round {
  constructor({ ps }) {
    this.ps = ps;
    this.sc = new Map(ps.map(p => [p, 0]));
    this.t = 0;
    this.fx = { ring() {} };
  }
  add(p, points) { this.sc.set(p, this.sc.get(p) + points); }
  sfx() {}
  pad() {}
}

function game(id, count = 3, shuffle = list => [...list]) {
  const ps = Array.from({ length: count }, () => ({
    on: true, x: 0, y: 0, setView(view) { this.view = view; }, send() {}, buzz() {}, hud() {}, pressed: () => false
  }));
  const games = newGames(Round, { shuffle, clamp: (n, lo, hi) => Math.max(lo, Math.min(hi, n)) });
  const round = games.find(g => g.id === id).make({ ps });
  round.start();
  return round;
}

function frames(g, n) {
  for (let i = 0; i < n; i++) {
    g.t += 1 / 60;
    g.update(1 / 60);
  }
}

test('each of 191 equal probability intervals selects its own dot count', t => {
  const random = t.mock.method(Math, 'random', () => .5);
  for (let i = 0; i < 191; i++) {
    random.mock.mockImplementationOnce(() => (i + .5) / 191);
    assert.equal(game('dots').dots.length, 10 + i);
  }
});

test('dot rounds cover both inclusive extremes, hide the count and accept one answer after exactly 2 seconds', t => {
  const random = t.mock.method(Math, 'random');
  for (const target of [10, 200]) {
    random.mock.mockImplementationOnce(() => target === 10 ? 0 : .999999);
    const g = game('dots');
    const [a, b, c] = g.ps;
    assert.equal(g.dots.length, target);
    frames(g, 119);
    g.act(a, { a: 'answer', round: 1, value: target });
    assert.equal(g.answers.size, 0);
    assert.equal(a.view.v, 'wait');
    frames(g, 1);
    assert.equal(a.view.kind, 'dots');
    assert.equal(a.view.target, undefined);
    g.act(a, { a: 'answer', round: 1, value: 201 });
    g.act(a, { a: 'answer', round: 1, value: target });
    g.act(a, { a: 'answer', round: 1, value: 99 });
    for (const p of [b, c]) g.act(p, { a: 'answer', round: 1, value: 100 });
    frames(g, 1);
    assert.deepEqual([...g.sc.values()], [5, 2, 2]);
    frames(g, 240);
    assert.equal(g.round, 2);
    frames(g, 2 * (120 + 720 + 240));
    assert.equal(g.round, 3);
    assert(g.over);
    assert.deepEqual([...g.sc.values()], [5, 2, 2]);
  }
});

test('split uses the named end, measures distance not speed, and ignores stale submissions', () => {
  const g = game('split');
  const ends = new Set();
  for (let round = 1; round <= 3; round++) {
    ends.add(g.right);
    const [, n, d, side] = g.prompt.match(/^(\d+)\/(\d+) od (leve|desne) strane$/);
    assert.equal(side === 'desne', g.right);
    const value = Math.round(1000 * n / d);
    assert.equal(value > 1000, round === 3);
    const correct = g.right ? 1000 - value : value;
    const [a, b, c] = g.ps;
    g.act(a, { a: 'answer', round: round - 1, value: correct });
    const offset = correct < 500 ? 10 : -10;
    g.act(a, { a: 'answer', round, value: correct + 2 * offset });
    g.act(b, { a: 'answer', round, value: correct + offset });
    g.act(c, { a: 'answer', round, value: correct });
    frames(g, 241);
  }
  assert(g.over);
  assert.equal(ends.size, 2);
  assert.deepEqual([...g.sc.values()], [3, 6, 15]);
});

test('memory counts down before each pattern and halves exposure in rounds four and five', () => {
  const g = game('pixels', 2);
  for (const size of [5, 7, 10, 7, 10]) {
    frames(g, 119);
    assert.equal(g.phase, 'prepare');
    frames(g, 1);
    assert.equal(g.phase, 'watch');
    frames(g, g.round <= 3 ? 119 : 59);
    assert.equal(g.phase, 'watch');
    frames(g, 1);
    const [a, b] = g.ps;
    assert.equal(a.view.size, size);
    assert.equal(a.view.pattern, undefined);
    const submit = (p, value) => g.act(p, { a: 'answer', round: g.round, value });
    submit(a, Array(size).fill(0));
    submit(a, g.pattern.slice(1));
    submit(a, [...g.pattern.slice(1), 25]);
    assert.equal(g.answers.size, 0);
    submit(a, g.pattern);
    submit(b, [...g.pattern.slice(1), 24]);
    frames(g, 241);
  }
  assert(g.over);
  assert.deepEqual([...g.sc.values()], [39, 34]);
});

test('only pending players receive the remaining time for the current board', () => {
  for (const id of ['pixels', 'network']) {
    const g = game(id, 2);
    const [a, b] = g.ps;
    const updates = [];
    for (const p of g.ps) p.send = msg => updates.push([p, msg.seconds]);
    if (id === 'pixels') frames(g, 240);
    g.act(a, { a: id === 'pixels' ? 'answer' : 'route', round: 1, value: g.pattern ?? g.solution });
    frames(g, 60);
    assert.deepEqual(updates, [[b, id === 'pixels' ? 17 : 74]]);
  }
});

test('each puzzle has a full solution; no skipping, crossing walls, wrapping rows or early finish', () => {
  for (let i = 0; i < 100; i++) {
    const round = i % 3 + 1;
    const { puzzle, path } = makePuzzle(list => [...list].reverse(), round);
    assert.equal(path.length, 25);
    assert.equal(new Set(path).size, 25);
    let choices = 0;
    for (let j = 1; j < path.length; j++) {
      for (const cell of path.slice(j + 1)) {
        if (validRoute([...path.slice(0, j), cell], puzzle)) choices++;
      }
    }
    if (round === 3) assert(choices > 4);
    else assert.equal(choices, round === 1 ? 1 : 4);
    assert(validRoute(path, puzzle));
    assert(!validRoute([...path, path[0]], puzzle));
    assert(!validRoute(path, { ...puzzle, walls: [edge(path[0], path[1])] }));
    assert(!validRoute(path, { ...puzzle, stops: [path[0], path[9], path[4], path[24]] }));
  }
  assert(!validRoute([4, 5], { stops: [4, 20], walls: [] }));
  assert(!validRoute([0, 1], { stops: [0, 1], walls: [] }));
  assert(!validRoute([0, 6], { stops: [0, 24], walls: [] }));
});

test('network ranks even same-tick finishes in arrival order and sums three rounds', () => {
  const g = game('network');
  const [a, b, c] = g.ps;
  const submit = (p, value) => g.act(p, { a: 'route', round: g.round, value });
  submit(c, g.solution.slice(0, 24));
  assert.equal(c.view.path.length, 24);
  assert.equal(c.view.puzzle.path, undefined);
  submit(a, g.solution);
  submit(b, g.solution);
  frames(g, 4500);
  assert.deepEqual([...g.sc.values()], [3, 2, 0]);
  frames(g, 240);
  for (const round of [2, 3]) {
    assert.equal(g.round, round);
    g.act(a, { a: 'route', round: round - 1, value: g.solution });
    assert.equal(g.answers.size, 0);
    for (const player of [c, b, a]) submit(player, g.solution);
    frames(g, 241);
  }
  assert(g.over);
  assert.deepEqual([...g.sc.values()], [5, 6, 6]);
});

test('only the closest player gets a ring and a new ring replaces it', () => {
  const g = game('rings', 8);
  const ring = g.rings[0], [a, b] = g.actors;
  Object.assign(a, { x: ring.x + 18, y: ring.y });
  Object.assign(b, { x: ring.x, y: ring.y });
  frames(g, 2);
  assert.equal(g.sc.get(a.p), 0);
  assert.equal(g.sc.get(b.p), 1);
  assert.equal(g.rings.length, 18);
  assert(!g.rings.includes(ring));
  assert.equal(new Set(g.rings.map(r => r.index)).size, g.rings.length);
});
