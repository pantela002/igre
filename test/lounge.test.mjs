import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loungeGames } from '../public/lounge.js';

const { questions } = JSON.parse(readFileSync(new URL('../public/sr.json', import.meta.url)));
class Base {
  constructor({ ps }) {
    this.ps = ps;
    this.sc = new Map(ps.map(p => [p, 0]));
    this.t = 0;
  }
  add(p, n) { this.sc.set(p, this.sc.get(p) + n); }
  sfx() {}
  strip() {}
}
const games = loungeGames(Base, {
  text() {}, box() {}, circle() {}, avatar() {}, tiles() {}, shuffle: list => [...list],
  pick: (pool, key, offered = []) => pool.find(item => !offered.includes(item))
}, { questions });
const ctx = { save() {}, restore() {}, measureText: s => ({ width: s.length * 20 }) };

function start(id, count, bot = false) {
  const ps = Array.from({ length: count }, (_, i) => ({
    name: `P${i}`, bot, gen: 0, setView(view) { this.view = view; }, send() {}, buzz() {}
  }));
  const g = games.find(game => game.id === id).make({ ps });
  g.start();
  return g;
}
const answer = (g, p, value) => g.act(p, { a: 'answer', value });
const step = (g, frames) => { for (let i = 0; i < frames && !g.over; i++) g.update(); };
// Runs out the current timer, moving exactly one phase forward.
const expire = g => step(g, g.left);

test('wrong answers lead to a trial, the dead become ghosts and the house spares the last group', () => {
  const g = start('haunt', 3);
  const [a, b, c] = g.ps;
  const wrong = () => (g.correct + 1) % 4;
  answer(g, a, g.correct);
  answer(g, b, wrong());
  answer(g, c, wrong());
  step(g, 1);
  assert.equal(g.phase, 'graded');
  expire(g);
  assert.equal(g.trial, 'cups');
  assert.deepEqual(g.victims, [b, c]);
  assert.equal(a.view.v, 'wait');
  const safe = [0, 1, 2, 3].find(i => !g.cursed.has(i));
  answer(g, a, 0);
  assert.equal(g.answers.size, 0);
  answer(g, b, safe);
  answer(g, c, [...g.cursed][0]);
  step(g, 1);
  assert.deepEqual(g.dead, [c]);
  assert(!g.alive.has(c));

  expire(g);
  for (const p of g.ps) answer(g, p, wrong());
  step(g, 1);
  expire(g);
  assert.equal(g.trial, 'code');
  expire(g);
  assert.equal(b.view.kind, 'entry');
  step(g, g.left);
  assert(g.mercy);
  assert.equal(g.alive.size, 2);
});

test('a ghost that overtakes a living player steals the body and only the living can escape', () => {
  const g = start('haunt', 2);
  const [a, b] = g.ps;
  g.alive.delete(b);
  g.next();
  expire(g);
  assert.equal(g.phase, 'run');
  assert.deepEqual([g.pos.get(a), g.pos.get(b)], [2, 0]);
  const run = who => {
    for (const p of g.ps) answer(g, p, p === who ? g.correct : (g.correct + 1) % 4);
    step(g, 1);
  };
  run(b);
  assert(g.alive.has(a));
  expire(g);
  run(b);
  assert.deepEqual([...g.alive], [b]);
  expire(g);
  run(b);
  assert.equal(g.winner, b);
  expire(g);
  assert(g.sc.get(b) > g.sc.get(a));
  expire(g);
  assert(g.over);
});

test('an even split scores the most, a unanimous vote scores nothing and authors rotate', () => {
  const g = start('halves', 5);
  const vote = sides => {
    const author = g.author;
    const before = g.sc.get(author);
    answer(g, author, 'svi nose šešir!');
    step(g, 1);
    assert(g.dilemma.endsWith(', ali svi nose šešir.'));
    answer(g, author, 0);
    assert.equal(g.answers.size, 0);
    g.ps.filter(p => p !== author).forEach((p, i) => answer(g, p, sides[i]));
    step(g, 1);
    expire(g);
    return [author, g.sc.get(author) - before];
  };
  const [first, even] = vote([0, 0, 1, 1]);
  const [second, lopsided] = vote([0, 0, 0, 1]);
  const [, unanimous] = vote([1, 1, 1, 1]);
  assert.deepEqual([even, lopsided, unanimous], [13, 5, 0]);
  assert.notEqual(first, second);
});

test('a silent author gets a suggested twist and every small group gets two turns', () => {
  const g = start('halves', 3);
  assert.equal(g.authors.length, 6);
  expire(g);
  assert.equal(g.phase, 'vote');
  assert(g.dilemma.includes(g.suggestions[0]));
});

test('full bot games finish within the game limit at every player count, drawing every phase', () => {
  for (const game of games) {
    for (let count = game.min; count <= 8; count++) {
      for (let repeat = 0; repeat < 5; repeat++) {
        const g = start(game.id, count, true);
        for (let i = 0; i < game.limit * 60 && !g.over; i++) {
          g.update();
          if (i % 30 === 0) g.draw(ctx);
        }
        assert(g.over, `${game.name} · ${count}`);
      }
    }
  }
});
