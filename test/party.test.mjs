import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { marks, partyGames } from '../public/party.js';

const data = name => JSON.parse(readFileSync(new URL(`../public/${name}.json`, import.meta.url)));
class Base {
  constructor({ ps }) {
    this.ps = ps;
    this.sc = new Map(ps.map(p => [p, 0]));
    this.t = 0;
  }
  add(p, n) { this.sc.set(p, this.sc.get(p) + n); }
  pad() {}
  sfx() {}
  strip() {}
}
let choice;
const games = partyGames(Base, {
  pick: pool => pool.includes(choice) ? choice : pool[0], shuffle: list => list,
  tiles() {}, avatar() {}, text() {}, box() {}, circle() {}
}, { words: data('reci'), atlas: data('atlas'), geography: data('geography') });

function start(id, count = 2, bots = false) {
  const ps = Array.from({ length: count }, (_, i) => ({
    name: `P${i}`, bot: bots, setView(view) { this.view = view; }, send() {}, hud() {}, pressed() { return false; }, buzz() {}
  }));
  const game = games.find(g => g.id === id);
  const g = game.make({ ps });
  g.start();
  return g;
}
function step(g, frames) {
  for (let i = 0; i < frames && !g.over; i++) {
    g.t += 1 / 60;
    g.update(1 / 60);
  }
}

test('five-letter feedback consumes each letter only once and never shares guesses', () => {
  assert.deepEqual(marks('radar', 'aaaaa'), [0, 2, 0, 2, 0]);
  assert.deepEqual(marks('lopta', 'talas'), [1, 1, 1, 0, 0]);
  choice = 'lopta';
  const g = start('five');
  const [a, b] = g.ps;
  for (const value of ['xxxxx', 'avion', 'avion']) g.act(a, { value });
  assert.equal(a.view.rows.length, 1);
  assert.equal(b.view.rows.length, 0);
  g.act(a, { value: 'LOPTA' });
  assert.equal(g.sc.get(a), 5);
});

test('chain eliminates on repeats, KA, wrong prefix and timeout without breaking the chain', () => {
  const g = start('chain', 5);
  const [a, b, c, d, e] = g.ps;
  g.act(b, { value: 'lopta' });
  g.act(a, { value: 'tata' });
  g.act(b, { value: 'TATA' });
  assert.match(b.view.sub, /iskorišćena/);
  g.act(c, { value: 'tacka' });
  assert.match(c.view.sub, /KA/);
  g.act(d, { value: 'lopta' });
  assert.equal(e.view.prefix, 'ta');
  g.act(e, { value: 'tavan' });
  assert.equal(a.view.prefix, 'an');
  step(g, 599);
  assert.equal(g.current, a);
  step(g, 1);
  assert.equal(g.current, e);
  assert.deepEqual([...g.sc.values()], [3, 0, 1, 2, 4]);
  step(g, 240);
  assert(g.over);
});

test('timeout skips the eliminated player and keeps the last valid suffix for a full ten seconds', () => {
  const g = start('chain', 3);
  const [a, b, c] = g.ps;
  g.act(a, { value: 'lopta' });
  step(g, 600);
  assert.equal(c.view.prefix, 'ta');
  assert.equal(g.left, 600);
  g.act(b, { value: 'tavan' });
  g.act(c, { value: 'tata' });
  g.act(a, { value: 'tavan' });
  assert.equal(g.current, c);
  assert.equal(c.view.prefix, 'an');
});

test('atlas scores one selection in each of five rounds, without leaking the target id', () => {
  const g = start('atlas');
  const [a, b] = g.ps;
  for (let round = 1; round <= 5; round++) {
    assert.equal(a.view.round, round);
    assert.equal(a.view.id, undefined);
    g.act(a, { value: 9999 });
    g.act(a, { value: g.goal.id });
    g.act(b, { value: 1 });
    g.act(b, { value: g.goal.id });
    step(g, 241);
  }
  assert(g.over);
  assert.deepEqual([...g.sc.values()], [50, 0]);
});

test('geography distinguishes common and unique answers and lets peers approve a missing answer', () => {
  choice = 'S';
  const g = start('geo', 3);
  const [a, b, c] = g.ps;
  g.act(a, { value: ['Srbija', 'Subotica', '', '', '', '', '', 'Svetomir'] });
  g.act(b, { value: ['SRBIJA', 'Beograd'] });
  assert(!g.sent.has(b));
  g.act(b, { value: ['SRBIJA', ''] });
  g.act(c, { value: ['Slovenija'] });
  step(g, 1);
  assert.equal(b.view.kind, 'review');
  g.act(b, { value: [0] });
  g.act(c, { value: [0] });
  step(g, 1);
  assert.deepEqual([...g.sc.values()], [25, 5, 10]);
  assert.equal(a.view.kind, 'report');
});

test('private geography feedback checks every draft before submission and permits corrections', () => {
  choice = 'S';
  const g = start('geo');
  const [a, b] = g.ps;
  const messages = [];
  a.send = msg => messages.push(msg);
  b.send = () => assert.fail('draft shared with another player');
  g.act(a, { draft: true, revision: 1, value: ['Srbija', 'Beograd', '', 'S', '', '', '', 'Svetomir'] });
  assert.deepEqual(messages[0].status, ['known', 'initial', 'empty', 'invalid', 'empty', 'empty', 'empty', 'unknown']);
  g.act(a, { draft: true, revision: 2, value: ['Srbija', 'Subotica'] });
  assert.equal(messages[1].revision, 2);
  assert.equal(messages[1].status[1], 'known');
  assert.equal(g.sent.size, 0);
});

test('geography offers all Serbian initials, including digraphs, without requiring nonexistent countries', () => {
  for (choice of 'A B V G D Đ E Ž Z I J K L Lj M N Nj O P R S T Ć U F H C Č Dž Š'.split(' ')) {
    const g = start('geo');
    assert.equal(g.letter, choice);
    assert(g.fields.filter(Boolean).length >= 7, choice);
    if (choice === 'Nj') assert.equal(g.fields[0], null);
  }
});

test('flight uses balanced columns from two to eight players and awards each passed gate once', () => {
  for (let count = 2; count <= 8; count++) {
    const g = start('flight', count);
    g.t = 1;
    const columns = new Map();
    g.draw({ save() {}, restore() {}, beginPath() {}, rect() {}, clip() {},
      translate(x, y) { if (!columns.has(x)) columns.set(x, new Set()); columns.get(x).add(y); } });
    assert.deepEqual([...columns.values()].map(c => c.size), [Math.ceil(count/2), Math.floor(count/2)]);
    g.gates.push({ x: .15, y: .5 });
    step(g, 5);
    assert.equal(g.sc.get(g.ps[0]), 1);
  }
});

test('eight-player bot rounds fit their game limits', () => {
  for (const game of games) {
    const g = start(game.id, 8, true);
    step(g, (game.id === 'chain' ? 3600 : game.limit) * 60);
    if (game.id === 'flight') assert([...g.sc.values()].some(n => n > 0));
    else assert(g.over, game.name);
  }
});
