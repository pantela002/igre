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
    on: true, x: 0, y: 0, setView(view) { this.view = view; }, buzz() {}, hud() {}, pressed: () => false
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

test('dot rounds cover both inclusive extremes, hide the count and accept one answer after exactly 2 seconds', () => {
  for (const target of [10, 200]) {
    const g = game('dots', 3, list => target === 10 ? [...list].reverse() : [...list]);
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
    assert.notEqual(g.target, target);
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
    const prompt = g.prompt.split(' ')[0];
    const value = round === 2 ? Number(prompt[0]) * 200 : Math.round(parseFloat(prompt.replace(',', '.')) * 10);
    const correct = g.right ? 1000 - value : value;
    const [a, b, c] = g.ps;
    g.act(a, { a: 'answer', round: round - 1, value: correct });
    g.act(a, { a: 'answer', round, value: correct - 10 });
    g.act(b, { a: 'answer', round, value: correct + 10 });
    g.act(c, { a: 'answer', round, value: correct });
    frames(g, 241);
  }
  assert(g.over);
  assert.equal(ends.size, 2);
  assert.deepEqual([...g.sc.values()], [6, 6, 15]);
});

test('memory requires 5, 7, 10 distinct squares on a blank phone grid', () => {
  const g = game('pixels', 2);
  for (const size of [5, 7, 10]) {
    frames(g, 119);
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
  assert.deepEqual([...g.sc.values()], [22, 19]);
});

test('each puzzle has a full solution; no skipping, crossing walls, wrapping rows or early finish', () => {
  for (let i = 0; i < 100; i++) {
    const { puzzle, path } = makePuzzle(list => [...list].reverse());
    assert.equal(path.length, 25);
    assert.equal(new Set(path).size, 25);
    assert.equal(new Set(puzzle.walls).size, 7);
    assert(validRoute(path, puzzle));
    assert(!validRoute([...path, path[0]], puzzle));
    assert(!validRoute(path, { ...puzzle, walls: [edge(path[0], path[1])] }));
    assert(!validRoute(path, { ...puzzle, stops: [path[0], path[9], path[4], path[24]] }));
  }
  assert(!validRoute([4, 5], { stops: [4, 20], walls: [] }));
  assert(!validRoute([0, 1], { stops: [0, 1], walls: [] }));
  assert(!validRoute([0, 6], { stops: [0, 24], walls: [] }));
});

test('route progress survives reconnect, and even a one-tick lead beats a later finish', () => {
  const g = game('network');
  const [a, b, c] = g.ps;
  const submit = (p, value) => g.act(p, { a: 'route', round: 1, value });
  submit(c, g.solution.slice(0, 24));
  assert.equal(c.view.path.length, 24);
  assert.equal(c.view.puzzle.path, undefined);
  submit(a, g.solution);
  frames(g, 1);
  submit(b, g.solution);
  frames(g, 4499);
  assert.deepEqual([...g.sc.values()], [26, 25, 23]);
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
