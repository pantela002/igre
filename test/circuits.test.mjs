import assert from 'node:assert/strict';
import test from 'node:test';
import { circuit, circuitCount, startingGrid } from '../public/circuits.js';

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('each new lap is longer, fits below the HUD and keeps distant road sections separate', () => {
  const oldLengths = [3570, 4342, 3577, 5546, 3740];
  let total = 0;
  for (const [index, oldLength] of oldLengths.entries()) {
    const { name, path, length, bridge } = circuit(index);
    assert(length > oldLength, name);
    total += length;
    for (const [i, point] of path.entries()) {
      assert(point.x >= 81 && point.x <= 1519 && point.y >= 145 && point.y <= 819, name);
      const gap = distance(point, path[(i + 1) % path.length]);
      assert(gap > 16 && gap < 18, `${name} spacing: ${gap}`);
      for (let j = i + 16; j < path.length && path.length - j + i >= 16; j++) {
        if (bridge !== null && (Math.abs(i - bridge) <= 9 || Math.abs(j - bridge) <= 9)) continue;
        assert(distance(point, path[j]) > 162, `${name}: roads overlap at ${i}, ${j}`);
      }
    }
  }
  assert(total > 1.2 * oldLengths.reduce((a, b) => a + b));
});

test('all eight cars start on the road with collision clearance', () => {
  for (let i = 0; i < circuitCount; i++) {
    const { path, name } = circuit(i);
    const grid = startingGrid(path, 8);
    for (const [j, car] of grid.entries()) {
      assert(distance(car, path[car.idx]) < 64, name);
      for (const other of grid.slice(j + 1)) assert(distance(car, other) > 44, name);
    }
  }
});
