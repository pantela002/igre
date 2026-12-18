const layouts = [
  {
    name: 'Velika nagrada',
    points: [
      [710, 178], [1080, 178], [1380, 178], [1480, 270], [1460, 475],
      [1500, 660], [1410, 788], [1120, 794], [1010, 685], [1110, 575],
      [1210, 465], [1110, 365], [910, 426], [800, 625], [675, 762],
      [415, 791], [190, 756], [116, 604], [250, 537], [465, 573],
      [585, 460], [465, 358], [248, 349], [145, 255], [245, 164], [436, 172]
    ]
  },
  {
    name: 'Dve ukosnice',
    points: [
      [800, 175], [1180, 175], [1390, 178], [1480, 290], [1370, 397],
      [1030, 400], [810, 480], [930, 605], [1250, 590], [1400, 595],
      [1480, 715], [1360, 798], [1000, 792], [680, 800], [587, 690],
      [565, 445], [447, 365], [345, 476], [355, 680], [232, 770],
      [116, 670], [120, 345], [210, 189], [465, 170]
    ]
  },
  {
    name: 'Šikana',
    points: [
      [530, 790], [350, 790], [220, 780], [115, 650], [155, 488],
      [125, 273], [250, 170], [440, 191], [560, 360], [715, 375],
      [840, 203], [1060, 173], [1370, 182], [1480, 318], [1440, 525],
      [1480, 685], [1360, 788], [1230, 725], [1200, 485], [1095, 396],
      [985, 505], [935, 715], [790, 790]
    ]
  },
  {
    name: 'Serpentina',
    points: [
      [800, 169], [1180, 170], [1390, 167], [1490, 280], [1380, 382],
      [1050, 382], [810, 418], [548, 384], [430, 492], [550, 601],
      [810, 620], [1100, 580], [1370, 597], [1490, 702], [1380, 803],
      [1090, 802], [800, 809], [495, 796], [230, 795], [113, 655],
      [145, 480], [110, 312], [213, 176], [475, 169]
    ]
  },
  {
    name: 'Nadvožnjak', bridge: 8,
    points: [
      [1200, 167], [1410, 181], [1490, 350], [1395, 520], [1470, 694],
      [1360, 790], [1100, 760], [943, 620], [800, 480], [657, 340],
      [490, 190], [252, 171], [116, 281], [208, 473], [112, 650],
      [240, 783], [445, 790], [639, 623], [800, 480], [961, 337]
    ]
  }
];

// Sample the centre line by distance. A grid row and a bot's look-ahead
// should cover the same road distance on a straight and in a hairpin.
export function circuit(index) {
  const { name, points, bridge } = layouts[index];
  const samples = [];
  let length = 0, crossing;
  for (let i = 0; i < points.length; i++) {
    if (i === bridge) crossing = samples.length;
    const at = offset => points[(i + offset + points.length) % points.length];
    const a = at(-1), b = at(0), c = at(1), d = at(2);
    for (let j = 0; j < 32; j++) {
      const t = j / 32;
      const coord = k => b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]
        + t * (3 * b[k] - a[k] - 3 * c[k] + d[k])));
      const x = coord(0), y = coord(1);
      const last = samples.at(-1);
      if (last) length += Math.hypot(x - last.x, y - last.y);
      samples.push({ x, y, length });
    }
  }
  length += Math.hypot(samples[0].x - samples.at(-1).x, samples[0].y - samples.at(-1).y);
  samples.push({ ...samples[0], length });
  const count = Math.round(length / 17);
  let next = 1;
  const path = Array.from({ length: count }, (_, i) => {
    const distance = length * i / count;
    while (samples[next].length < distance) next++;
    const a = samples[next - 1], b = samples[next];
    const t = (distance - a.length) / (b.length - a.length);
    return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
  });
  return { name, path, length, bridge: crossing == null ? null : Math.round(samples[crossing].length * count / length) };
}

export const circuitCount = layouts.length;

export function tangent(path, index) {
  const a = path[(index + path.length - 1) % path.length], b = path[(index + 1) % path.length];
  const span = Math.hypot(b.x - a.x, b.y - a.y);
  return { x: (b.x - a.x) / span, y: (b.y - a.y) / span };
}

export function startingGrid(path, count) {
  return Array.from({ length: count }, (_, slot) => {
    const idx = path.length - 3 - Math.floor(slot / 2) * 4;
    const direction = tangent(path, idx);
    const side = slot % 2 ? 26 : -26;
    return {
      idx, prog: idx - path.length,
      x: path[idx].x - direction.y * side, y: path[idx].y + direction.x * side,
      a: Math.atan2(direction.y, direction.x)
    };
  });
}
