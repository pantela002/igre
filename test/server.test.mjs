import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import WebSocket from 'ws';
import { createGameServer } from '../server.mjs';

async function lobby(t) {
  const server = createGameServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const host = `127.0.0.1:${server.address().port}`;
  const all = [];
  t.after(() => {
    for (const ws of all) ws.terminate();
    return new Promise(resolve => server.close(resolve));
  });
  return (role, letter) => {
    const identity = role === 'host' ? 'key' : 'id';
    const ws = new WebSocket(`ws://${host}/signal/room/TEST?role=${role}&${identity}=${letter.repeat(16)}`, {
      origin: `http://${host}`
    });
    all.push(ws);
    return ws;
  };
}

async function receive(socket) {
  const [data] = await once(socket, 'message');
  return JSON.parse(data);
}

test('each phone receives only its own view and the TV identifies controller packets', { timeout: 3500 }, async t => {
  const connect = await lobby(t);
  const tv = connect('host', 'x');
  await receive(tv);
  const first = connect('pad', 'a');
  const second = connect('pad', 'b');
  await Promise.all([once(first, 'open'), once(second, 'open')]);
  const one = receive(first), two = receive(second);
  tv.send(JSON.stringify({ to: 'a'.repeat(16), d: { t: 'view', view: { v: 'draw', word: 'zmaj' } } }));
  tv.send(JSON.stringify({ to: 'b'.repeat(16), d: { t: 'view', view: { v: 'text' } } }));
  assert.equal((await one).view.word, 'zmaj');
  assert.deepEqual((await two).view, { v: 'text' });
  const input = [3, 12, 2, .5, -1, 1, 0, 0, 5];
  const incoming = receive(tv);
  second.send(JSON.stringify(input));
  assert.deepEqual(await incoming, { t: 'm', id: 'b'.repeat(16), d: input });
});

test('the TV can reload without losing phones; another room with the same code is rejected', { timeout: 3500 }, async t => {
  const connect = await lobby(t);
  const tv = connect('host', 'x');
  await receive(tv);
  const phone = connect('pad', 'a');
  await once(phone, 'open');
  const [code] = await once(connect('host', 'y'), 'close');
  assert.equal(code, 4009);
  const waiting = receive(phone);
  tv.close();
  assert.equal((await waiting).t, 'hold');
  const rejoin = receive(phone);
  const replacement = connect('host', 'x');
  assert.deepEqual(await receive(replacement), { t: 'peers', ids: ['a'.repeat(16)] });
  assert.equal((await rejoin).t, 'who');
  const gone = receive(replacement);
  phone.close();
  assert.deepEqual(await gone, { t: 'leave', id: 'a'.repeat(16) });
});

test('a phone joining an unknown code is sent back to the entry screen', { timeout: 3500 }, async t => {
  const connect = await lobby(t);
  const [code] = await once(connect('pad', 'a'), 'close');
  assert.equal(code, 4004);
});
