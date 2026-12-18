export const cells = Array.from({ length: 25 }, (_, i) => i);
export const edge = (a, b) => Math.min(a, b) * 25 + Math.max(a, b);

function adjacent(a, b) {
  return Math.abs(a - b) === 5 ||
    (Math.abs(a - b) === 1 && Math.floor(a / 5) === Math.floor(b / 5));
}

export function validRoute(path, puzzle) {
  if (!Array.isArray(path) || path.length > 25 || path[0] !== puzzle.stops[0]) return false;
  let next = 0;
  const used = new Set();
  for (const [i, cell] of path.entries()) {
    if (!Number.isInteger(cell) || cell < 0 || cell >= 25 || used.has(cell)) return false;
    if (i && (!adjacent(path[i - 1], cell) || puzzle.walls.includes(edge(path[i - 1], cell)))) return false;
    used.add(cell);
    const stop = puzzle.stops.indexOf(cell);
    if (stop !== -1) {
      if (stop !== next || (stop === puzzle.stops.length - 1 && i !== 24)) return false;
      next++;
    }
  }
  return true;
}

export function makePuzzle(shuffle) {
  // Reversing a prefix at a neighbour of the first cell preserves a continuous full path.
  let path = cells.map(i => Math.floor(i / 5) % 2 ? i + 4 - 2 * (i % 5) : i);
  for (let i = 0; i < 60; i++) {
    const options = path.filter((cell, j) => j > 1 && adjacent(path[0], cell));
    const cut = path.indexOf(shuffle(options)[0]);
    if (cut > 1) path = path.slice(0, cut).reverse().concat(path.slice(cut));
    if (Math.random() < .5) path.reverse();
  }
  const stops = [0, 4, 9, 14, 19, 24].map(i => path[i]);
  const spare = [];
  for (const cell of cells) {
    for (const other of [cell + 1, cell + 5]) {
      if (other < 25 && adjacent(cell, other) && Math.abs(path.indexOf(cell) - path.indexOf(other)) !== 1) {
        spare.push(edge(cell, other));
      }
    }
  }
  return { path, puzzle: { stops, walls: shuffle(spare).slice(0, 7) } };
}
