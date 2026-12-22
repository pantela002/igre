# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

"Studenjak 1G igre" is a local party-game pack: a TV/PC screen runs the games and phones are controllers. All UI text, names and the player manual ([Uputstvo.txt](Uputstvo.txt)) are in Serbian (Latin script, ekavian).

## Commands

```sh
npm ci                  # deps: ws and the Baloo 2 font; Node >= 20
npm start               # http://127.0.0.1:3212, this computer only
npm run lan             # private-network address on port 3213, for real phones
npm test                # node --test
node --test test/party.test.mjs
node --test --test-name-pattern="Kaladont|chain" test/party.test.mjs
```

There is no build or lint step. `/test` (`Probaj.cmd`) runs any game with bots and an on-screen controller in one tab; use it to check a game visually. Setting `PORT` switches to hosted mode (Railway).

## Architecture

**Relay, not game server.** [server.mjs](server.mjs) holds no game state. It forwards controller input to the TV tab and sends each TV message to one named phone, over WebSocket `/signal/room/XXXX`. The TV runs all simulation at 60 Hz. Static files are served from a hard-coded list in `assets()`: **a new file in `public/` returns 404 until it is added there.**

**TV.** `public/main-BlyVmzhI.js` is a bundled build whose source is not in the repo; it is edited by hand. It owns the lobby, scoring, the round flow (`pick → wheel → intro → count → play → end → board → podium`), the base `Game` class and the player object. Older games live inside it; newer ones are modules it imports (`visual.js`, `party.js`, `lounge.js`, `arenas.js`, `challenges.js`) and spreads into the game registry `F`. `paint-4vwk3EW5.js` is the bundled shared helpers (drawing, avatars, connection, storage).

**Phone.** `play.html` loads [public/phone.js](public/phone.js), which renders whatever view the TV sent, switching on `view.v`. Game-specific screens are in `party-pad.js`, `challenge-pad.js`, `visual.js` and `controls.js` (joystick and drawing).

### Game module contract

A module exports a factory `(Base, art, data?)` returning descriptors: `{ id, name, emoji, color, desc, keys, min, team, limit, startOnPlay, make(env) }`. A game instance implements `start()`, `update(dt)`, `act(player, msg)` and `draw(ctx)` on a 1600×900 canvas.

- Set `startOnPlay: true`, or `start()` runs before the countdown and its views are overwritten.
- Finish by setting `this.over = true`. `limit` (seconds) calls `timeUp()`, which also ends the game.
- Score with `this.add(player, points)`; solo games are ranked on `this.sc`. Team games implement `winner()`.
- `art.pick(pool, key, offered)` avoids repeating content across sessions.
- If a player leaves mid-game the bundle restarts the round with a new instance, so games do not handle departures.

### Phone protocol pitfalls

- `player.setView()` bumps `gen` and the bundle drops actions carrying a stale `gen`. A view identical to the previous one is **not resent** (except `choice`, `text`, `draw`), so include a round or step counter.
- The bundle forwards only these actions to a game: `choice`, `text`, `draw`, `clear`, `undo`, `fill`, `answer`, `route`, `clock`.
- Built-in bots answer only `ready`, `choice` and `text` views. For any other view the game must drive `p.bot` players itself.
- Countdown: put `data-time` on an element and send `{ t: 'partyTime', gen, seconds }`.
- On the canvas, `art.text` draws a dark outline by default; pass `{ w: 0 }` for dark text on a light card.

## Testing

Tests import the game modules directly with a stub `Base` and stub `art`, then step `update()` frame by frame; no browser or DOM is involved (see [test/lounge.test.mjs](test/lounge.test.mjs)). Code reachable from `start`, `update` and `act` must therefore not need the DOM. The bundle and the phone screens have no automated tests.

## Content licences

`public/reci.json` is MPL 2.0, geography data includes GeoNames (CC BY 4.0) and several photos are CC BY/BY-SA. Attributions are at the end of `Uputstvo.txt`; keep them current when adding assets.
