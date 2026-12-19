import assert from 'node:assert/strict';
import test from 'node:test';
import { colorError, visualGames } from '../public/visual.js';

class Game {
  constructor({ ps }) {
    this.ps = ps;
    this.sc = new Map(ps.map(p => [p, 0]));
  }
  add(p, n) { this.sc.set(p, this.sc.get(p) + n); }
  sfx() {}
}
function start(id) {
  const ps = Array.from({ length: 8 }, () => ({
    setView(view) { this.view = view; }, send() {}
  }));
  const pick = (pool, key, offered) => pool.find(item => !offered.includes(item));
  const game = visualGames(Game, { pick }).find(item => item.id === id).make({ ps });
  game.start();
  return game;
}
function step(g, count) {
  for (let i = 0; i < count; i++) g.update();
}
const submit = (g, p, value, draft = false) => g.act(p, { a: 'answer', round: g.round, value, draft });

test('one second of shared color, ten seconds of private picks and three rounds', () => {
  const g = start('shade');
  const [a, b, c] = g.ps;
  for (let round = 1; round <= 3; round++) {
    step(g, 120);
    assert(g.ps.every(p => p.view.color === `hsl(${g.target[0]} ${g.target[1]}% ${g.target[2]}%)`));
    step(g, 59);
    assert.equal(g.phase, 'watch');
    step(g, 1);
    assert(g.ps.every(p => p.view.kind === 'color' && !p.view.color));
    submit(g, a, g.target, true);
    submit(g, b, [0, 0, 0]);
    submit(g, b, g.target);
    submit(g, c, [360, 0, 0]);
    g.act(c, { a: 'answer', round: round - 1, value: g.target });
    step(g, 599);
    assert.equal(g.phase, 'guess');
    step(g, 1);
    assert.equal(g.phase, 'show');
    assert.equal(g.sc.get(a), 8 * round);
    assert.equal(g.sc.get(b), 7 * round);
    assert.equal(g.sc.get(c), 0);
    step(g, 360);
  }
  assert(g.over);
});

test('HSV uses circular hue plus absolute saturation and brightness errors', () => {
  assert.equal(colorError([359,90,50], [1,90,50]), 1.111);
  assert.equal(colorError([1,0,40], [240,0,40]), 0);
  assert.equal(colorError([210,100,50], [210,100,25]), 50);
  assert.equal(colorError([210,100,50], [210,100,75]), 50);
});

test('blue beats black for a dark blue target even with the black hue slider on target', () => {
  const g = start('shade');
  step(g, 180);
  g.target = [226, 100, 16];
  const [a, b] = g.ps;
  submit(g, a, [215, 77, 49]);
  submit(g, b, [226, 100, 0]);
  g.reveal();
  assert(g.sc.get(a) > g.sc.get(b));
  assert.equal(colorError([226, 100, 0], g.target), colorError([0, 0, 0], g.target));
});

test('masked pictures and photo years rotate, keep answers hidden and allow ties', t => {
  const previous = globalThis.Image;
  globalThis.Image = class {};
  t.after(() => { if (previous) globalThis.Image = previous; else delete globalThis.Image; });
  for (const id of ['shade2', 'year']) {
    const g = start(id);
    const seen = new Set();
    for (let i = 0; i < 3; i++) {
      step(g, 120);
      seen.add(g.item.id);
      assert(g.ps.every(p => !p.view.color && !p.view.year));
      for (const [j, p] of g.ps.entries()) submit(g, p, id === 'year' ? g.target + (j % 2 ? 1 : -1) : g.target);
      step(g, 1);
      assert(g.results.every(r => r.gain === 8));
      step(g, 360);
    }
    assert(g.over);
    assert.equal(seen.size, 3);
  }
});
