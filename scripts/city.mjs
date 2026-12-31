// Draws public/city.svg, the city behind the lesson path. Run `node scripts/city.mjs` after a change.
// It's an aerial view that repeats down the page: a park in the middle for the road, then houses, apartments and downtown.
import { writeFileSync } from "node:fs";

const [CELL_X, CELL_Y] = [42, 21]; // Half the width and height of one ground cell on screen.
const BLOCK = 5; // Four cells of lots and one of street.
const ROWS = 6; // Blocks before the picture repeats.
const HEIGHT = ROWS * BLOCK * CELL_Y * 2;
const WIDTH = 2640;

const n = (v) => `${Math.round(v * 10) / 10}`;
const iso = (x, y, z = 0) => [(x - y) * CELL_X, (x + y) * CELL_Y - z];
const points = ([[x, y], ...rest]) => {
  let out = `M${n(x)} ${n(y)}l`;
  for (const [i, [px, py]] of rest.entries()) {
    out += `${i ? " " : ""}${n(px - x)} ${n(py - y)}`;
    [x, y] = [px, py];
  }
  return `${out}Z`;
};
const shape = (list, fill, more = "") => `<path d="${points(list)}" fill="${fill}"${more}/>`;
const flat = (x, y, w, d, fill, z = 0, more = "") => shape([iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z)], fill, more);

/** Mixes a color toward another, for the shaded sides and the haze. */
function mix(a, b, t) {
  const part = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return `#${[0, 1, 2].map((i) => Math.round(part(a, i) * (1 - t) + part(b, i) * t).toString(16).padStart(2, "0")).join("")}`;
}
const shade = (c, t) => mix(c, "#1c3a5c", t);
const light = (c, t) => mix(c, "#ffffff", t);

/** The same numbers every run, and the same for the copy of a block one picture further down. */
function randomFor(bx, by) {
  const across = bx - by;
  const down = (((bx + by) % (ROWS * 2)) + ROWS * 2) % (ROWS * 2);
  let seed = ((across + 40) * 7919 + down * 104729 + 17) % 2147483647;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 5; i++) next();
  return next;
}

/** Windows on the two sides that face us. `size` is in cells across and pixels up. */
function windows(x, y, w, d, base, top, color, { across = 0.3, wide = 0.17, floor = 13, tall = 7, lit = 0, random, bands = false }) {
  const [plain, bright] = [[], []];
  for (const side of [0, 1]) {
    const length = side ? d : w;
    const count = bands ? 1 : Math.max(1, Math.floor((length - 0.12) / across));
    const span = bands ? length - 0.16 : wide;
    const gap = (length - count * span) / (count + 1);
    for (let z = base + 6; z + tall < top - 4; z += floor)
      for (let i = 0; i < count; i++) {
        const u = gap + i * (span + gap);
        const [px, py] = side ? iso(x + w, y + d - u, z) : iso(x + u, y + d, z);
        const [dx, dy] = [span * CELL_X, span * CELL_Y * (side ? -1 : 1)];
        (random() < lit ? bright : plain).push(`M${n(px)} ${n(py)}v-${tall}l${n(dx)} ${n(dy)}v${tall}Z`);
      }
  }
  return `<path d="${plain.join("")}" fill="${color}"/>${bright.length ? `<path d="${bright.join("")}" fill="#ffe6a3"/>` : ""}`;
}

/** A box standing on height `z`. */
function box(x, y, w, d, h, color, z = 0, roof = light(color, 0.45)) {
  const [left, front, right] = [iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y, z)];
  const up = ([px, py]) => [px, py - h];
  return (
    shape([left, front, up(front), up(left)], color) +
    shape([front, right, up(right), up(front)], shade(color, 0.2)) +
    flat(x, y, w, d, roof, z + h)
  );
}

const shadow = (x, y, w, d, h) => {
  const by = ([px, py]) => [px + h * 0.55, py + h * 0.12];
  const [left, front, right, back] = [iso(x, y + d), iso(x + w, y + d), iso(x + w, y), iso(x, y)];
  return points([left, front, by(front), by(right), by(back), back]);
};

const ledge = (x, y, w, d, z, color) => flat(x + 0.07, y + 0.07, w - 0.14, d - 0.14, shade(color, 0.12), z);

const glass = ["#9fc3d8", "#8fb7c9", "#a9c9d6", "#93bfc4", "#a7bfdd"];
const stone = ["#e3d9c8", "#d9dcd6", "#e8d5bf", "#cfd8d8", "#e0cdbb"];
const brick = ["#d79d82", "#c98f78", "#dcb094", "#cfa58f", "#d8b7a0"];
const walls = ["#f3ece0", "#e6eee9", "#f4dfd2", "#e3ebf2", "#f6ecc9"];
const roofs = ["#c9806a", "#7f9aa8", "#a98a76", "#8fae94", "#b9756a"];

const builders = {
  /** A glass tower that steps in as it rises. */
  tower(x, y, s, r, pick) {
    const color = pick(glass);
    const steps = r() < 0.6 ? 2 : 1;
    const h = 95 + r() * 85;
    let out = "";
    let z = 0;
    let [px, py, size] = [x, y, s];
    for (let i = 0; i < steps; i++) {
      const part = steps === 1 ? h : i ? h * 0.42 : h * 0.58;
      const bands = r() < 0.45;
      out += box(px, py, size, size, part, color, z);
      out += windows(px, py, size, size, z, z + part, light(color, 0.5), { across: 0.2, wide: 0.13, floor: 9, tall: 6, lit: 0.05, random: r, bands });
      z += part;
      out += ledge(px, py, size, size, z, color);
      px += size * 0.16;
      py += size * 0.16;
      size *= 0.68;
    }
    const [ax, ay] = iso(px + size / 2, py + size / 2, z);
    out += box(px + size * 0.1, py + size * 0.1, size * 0.45, size * 0.45, 7, shade(color, 0.05), z);
    if (r() < 0.6) out += `<path d="M${n(ax)} ${n(ay)}v-30" stroke="${shade(color, 0.35)}" stroke-width="1.6"/><circle cx="${n(ax)}" cy="${n(ay - 30)}" r="2" fill="#ff8f6b"/>`;
    return [out, h];
  },
  /** A stone office with a glass ground floor. */
  office(x, y, s, r, pick) {
    const color = pick(stone);
    const h = 58 + r() * 50;
    let out = box(x, y, s, s, h, color);
    out += windows(x, y, s, s, 12, h, shade(color, 0.42), { floor: 12, tall: 7, across: 0.27, wide: 0.15, lit: 0.12, random: r });
    out += windows(x, y, s, s, -4, 14, "#86aebf", { floor: 40, tall: 8, bands: true, random: r });
    out += ledge(x, y, s, s, h, color);
    out += box(x + 0.25, y + 0.25, 0.4, 0.35, 8, "#cfd8d8", h) + box(x + s - 0.6, y + 0.5, 0.3, 0.3, 6, "#dfe6e4", h);
    return [out, h];
  },
  /** A brick apartment house with a water tank or a roof garden. */
  flats(x, y, s, r, pick) {
    const color = pick(brick);
    const h = 40 + Math.floor(r() * 4) * 12;
    let out = box(x, y, s, s, h, color) + windows(x, y, s, s, 0, h, light(color, 0.72), { floor: 12, tall: 7, across: 0.32, wide: 0.15, lit: 0.18, random: r });
    out += ledge(x, y, s, s, h, light(color, 0.3));
    if (r() < 0.5) {
      const [tx, ty] = iso(x + s * 0.4, y + s * 0.4, h);
      out += `<path d="M${n(tx - 5)} ${n(ty)}v-9M${n(tx + 5)} ${n(ty)}v-9M${n(tx)} ${n(ty + 3)}v-9" stroke="#7a6253" stroke-width="1.5"/><path d="M${n(tx - 8)} ${n(ty - 8)}v-13l8-7 8 7v13q-8 5-16 0Z" fill="#a98a76"/><path d="M${n(tx)} ${n(ty - 28)}l8 7v13q-4 2.500-8 2.500Z" fill="#8f7362"/>`;
    } else {
      out += flat(x + 0.2, y + 0.2, s - 0.4, s * 0.45, "#b5d9a0", h) + tree(...iso(x + s * 0.4, y + s * 0.35, h), 5, r) + tree(...iso(x + s * 0.7, y + s * 0.35, h), 4, r);
    }
    return [out, h];
  },
  /** A shop with a striped awning. */
  shop(x, y, s, r, pick) {
    const color = pick(walls);
    const accent = pick(["#ff8f6b", "#2cc9b6", "#ffc233", "#6db3ff", "#7ccf5a"]);
    const h = 24;
    let out = box(x, y, s, s, h, color) + windows(x, y, s, s, -4, 18, "#9cc4d2", { floor: 40, tall: 9, bands: true, random: r });
    const [a, b, c] = [iso(x, y + s, 15), iso(x + s, y + s, 15), iso(x + s, y, 15)];
    const [a2, b2, c2] = [iso(x, y + s + 0.16, 9), iso(x + s + 0.16, y + s + 0.16, 9), iso(x + s + 0.16, y, 9)];
    out += shape([a, b, b2, a2], accent) + shape([b, c, c2, b2], shade(accent, 0.18));
    out += ledge(x, y, s, s, h, color) + box(x + 0.2, y + 0.2, 0.28, 0.28, 6, "#dfe6e4", h);
    return [out, h];
  },
  /** A house with a pitched roof. */
  house(x, y, s, r, pick) {
    const [color, roof] = [pick(walls), pick(roofs)];
    const h = 15 + r() * 5;
    const rise = 13;
    let out = box(x, y, s, s, h, color) + windows(x, y, s, s, 0, h + 3, "#8fb3c4", { floor: 30, tall: 6, across: 0.26, wide: 0.13, lit: 0.3, random: r });
    const e = 0.06;
    const [left, front, right, back] = [iso(x - e, y + s + e, h), iso(x + s + e, y + s + e, h), iso(x + s + e, y - e, h), iso(x - e, y - e, h)];
    const [r1, r2] = [iso(x - e, y + s / 2, h + rise), iso(x + s + e, y + s / 2, h + rise)];
    out += shape([back, right, r2, r1], light(roof, 0.25)) + shape([left, front, r2, r1], roof) + shape([front, right, r2], shade(color, 0.2));
    if (r() < 0.6) out += box(x + s * 0.25, y + s * 0.3, 0.1, 0.1, 13, "#b98a78", h + 5);
    return [out, h + 6];
  },
};

function tree(x, y, size, r) {
  const color = ["#8cc673", "#79b86a", "#a0cf7f", "#6fae72"][Math.floor(r() * 4)];
  return (
    `<path d="M${n(x)} ${n(y)}v-${n(size)}" stroke="#93775f" stroke-width="${n(size / 4)}"/>` +
    `<circle cx="${n(x)}" cy="${n(y - size * 1.6)}" r="${n(size)}" fill="${shade(color, 0.12)}"/>` +
    `<circle cx="${n(x - size * 0.22)}" cy="${n(y - size * 1.85)}" r="${n(size * 0.72)}" fill="${light(color, 0.14)}"/>`
  );
}
const treeShadow = (x, y, size) => `M${n(x - size)} ${n(y)}a${n(size * 1.3)} ${n(size * 0.5)} 0 1 0 ${n(size * 2.6)} 0a${n(size * 1.3)} ${n(size * 0.5)} 0 1 0-${n(size * 2.6)} 0Z`;

/** One entry for each row of blocks, front rows last. */
const rows = Array.from({ length: ROWS * 2 }, () => ({ ground: [], shadows: [], things: [] }));
let { ground, shadows, things } = rows[0];

/** The road and its labels run through here, so nothing stands in it. Labels reach further on the right. */
const inPark = (x) => x > -205 && x < 235;

function car(x, y, along, r) {
  const color = ["#ff8f6b", "#ffffff", "#6db3ff", "#ffc233", "#5f7487", "#2cc9b6"][Math.floor(r() * 6)];
  const [w, d] = along ? [0.36, 0.17] : [0.17, 0.36];
  shadows.push(shadow(x, y, w, d, 7));
  return box(x, y, w, d, 4.5, color) + box(x + w * 0.22, y + d * 0.22, w * 0.56, d * 0.56, 3.5, "#6d8ba0", 4.5, light(color, 0.2));
}

function drawBlock(bx, by) {
  const r = randomFor(bx, by);
  const pick = (list) => list[Math.floor(r() * list.length)];
  const [x0, y0] = [bx * BLOCK, by * BLOCK];
  const [cx] = iso(x0 + 2, y0 + 2);
  const far = Math.abs(cx);
  if (far < 100) return; // The big park goes here.
  const park = far < 1100 && r() < 0.13;

  // Two streets, with a line down the middle and crossings at the corner.
  const S = 0.78;
  const edge = 4 + (1 - S) / 2;
  ground.push(flat(x0 + edge, y0 - 1, S, BLOCK, "#c8d3d6") + flat(x0 - 1, y0 + edge, BLOCK, S, "#c8d3d6"));
  const line = (a, b, more) => `<path d="M${a.map(n).join(" ")}L${b.map(n).join(" ")}" stroke="#fff" ${more}/>`;
  const dash = 'stroke-width="1.4" stroke-dasharray="9 8"';
  ground.push(line(iso(x0 + 4.5, y0 + 0.35), iso(x0 + 4.5, y0 + 3.65), dash) + line(iso(x0 + 0.35, y0 + 4.5), iso(x0 + 3.65, y0 + 4.5), dash));
  const cross = 'stroke-width="7" stroke-dasharray="2.600 3" opacity=".85"';
  ground.push(line(iso(x0 + edge, y0 + 3.9), iso(x0 + edge + S, y0 + 3.9), cross) + line(iso(x0 + 3.9, y0 + edge), iso(x0 + 3.9, y0 + edge + S), cross));
  ground.push(flat(x0, y0, 4, 4, "#e9eeea") + flat(x0 + 0.13, y0 + 0.13, 3.74, 3.74, park ? "#d3eac6" : far < 420 ? "#ddedd2" : "#e2e8e3"));

  const items = [];
  const plant = (x, y, size) => {
    const [sx, sy] = iso(x, y);
    if (inPark(sx)) return;
    shadows.push(treeShadow(sx + size * 0.6, sy, size));
    items.push([x + y, tree(sx, sy, size, r)]);
  };

  if (park) {
    // Paths that meet at a pond or a lawn.
    ground.push(flat(x0 + 1.86, y0 + 0.13, 0.28, 3.74, "#f1ead9") + flat(x0 + 0.13, y0 + 1.86, 3.74, 0.28, "#f1ead9"));
    const [px, py] = iso(x0 + 2, y0 + 2);
    if (r() < 0.45) {
      // A basketball court instead of the pond.
      ground.push(flat(x0 + 1.15, y0 + 1.35, 1.7, 1.3, "#e9a987") + flat(x0 + 1.22, y0 + 1.42, 1.56, 1.16, "none", 0, ' stroke="#fff" stroke-width="1.3"'));
      ground.push(line(iso(x0 + 2, y0 + 1.42), iso(x0 + 2, y0 + 2.58), 'stroke-width="1.3"') + `<ellipse cx="${n(px)}" cy="${n(py)}" rx="11" ry="5.500" fill="none" stroke="#fff" stroke-width="1.3"/>`);
    } else ground.push(`<ellipse cx="${n(px)}" cy="${n(py)}" rx="46" ry="23" fill="#f1ead9"/><ellipse cx="${n(px)}" cy="${n(py)}" rx="39" ry="19" fill="#a9d8e2"/><path d="M${n(px - 20)} ${n(py - 4)}h16M${n(px + 2)} ${n(py + 5)}h20" stroke="#d6eff3" stroke-width="2" stroke-linecap="round"/>`);
    for (let i = 0; i < 26; i++) {
      const [x, y] = [0.3 + r() * 3.4, 0.3 + r() * 3.4];
      if (Math.abs(x - 2) < 0.3 || Math.abs(y - 2) < 0.3 || Math.hypot(x - 2, y - 2) < 1) continue;
      plant(x0 + x, y0 + y, 7 + r() * 5);
    }
  } else {
    for (const [qx, qy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const [x, y] = [x0 + qx * 2, y0 + qy * 2];
      const [sx] = iso(x + 1, y + 1);
      const away = Math.abs(sx) + (r() - 0.5) * 160;
      const big = away > 560 ? (r() < 0.62 ? "tower" : "office") : away > 400 && !inPark(sx - 84) && !inPark(sx + 84) ? pick(["office", "flats", "flats"]) : null;
      if (big && r() < 0.8) {
        const s = 1.45 + r() * 0.15;
        const at = [x + (2 - s) / 2, y + (2 - s) / 2];
        const [art, h] = builders[big](...at, s, r, pick);
        shadows.push(shadow(...at, s, s, h));
        items.push([x + y + 2, art]);
        continue;
      }
      for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const [hx, hy] = [x + ox, y + oy];
        const [mx] = iso(hx + 0.5, hy + 0.5);
        if (inPark(mx - 30) || inPark(mx + 30)) {
          if (r() < 0.6) plant(hx + 0.5, hy + 0.5, 7 + r() * 4);
          continue;
        }
        if (r() < 0.16) {
          plant(hx + 0.35, hy + 0.4, 8);
          plant(hx + 0.7, hy + 0.65, 7);
          continue;
        }
        const s = 0.62 + r() * 0.1;
        const at = [hx + (1 - s) / 2, hy + (1 - s) / 2];
        const [art, h] = builders[Math.abs(mx) > 420 ? pick(["flats", "shop", "flats"]) : pick(["house", "house", "house", "shop"])](...at, s, r, pick);
        shadows.push(shadow(...at, s, s, h));
        items.push([hx + hy + 1, art]);
      }
    }
    // Street trees along the two sides we can see.
    for (let i = 0.5; i < 4; i += 1) {
      if (r() < 0.7) plant(x0 + i, y0 + 3.93, 5);
      if (r() < 0.7) plant(x0 + 3.93, y0 + i, 5);
    }
  }
  // The car lanes on the near sides, drawn after the block.
  const cars = [];
  for (const along of [true, false])
    for (let i = 0; i < 2; i++) {
      if (r() < 0.45) continue;
      const at = 0.3 + r() * 3.1;
      const lane = r() < 0.5 ? 4.2 : 4.6;
      const [x, y] = along ? [x0 + at, y0 + lane] : [x0 + lane, y0 + at];
      if (!inPark(iso(x, y)[0])) cars.push(car(x, y, along, r));
    }
  things.push(items.sort((a, b) => a[0] - b[0]).map(([, art]) => art).join("") + cars.join(""));
}

const reach = Math.ceil((WIDTH / 2 - 2 * BLOCK * CELL_X) / (BLOCK * CELL_X)) + 2;
for (const [sum, row] of rows.entries()) {
  ({ ground, shadows, things } = row);
  for (let across = -reach; across <= reach; across++) if ((sum + across) % 2 === 0) drawBlock((sum + across) / 2, (sum - across) / 2);
  // Loose trees along the edge of the big park.
  const r = randomFor(100, sum);
  const loose = Array.from({ length: 11 }, () => {
    const x = r() < 0.5 ? -224 + r() * 36 : 242 + r() * 24;
    return [x, (sum + r()) * BLOCK * CELL_Y, 5 + r() * 8];
  }).sort((a, b) => a[1] - b[1]);
  for (const [x, y, size] of loose) {
    shadows.push(treeShadow(x + size * 0.6, y, size));
    things.push(tree(x, y, size, r));
  }
}

/** The edge of the big park, a curve that ends where it began. */
function edge(x, sway, phase) {
  const list = [];
  for (let y = 0; y <= HEIGHT; y += 30) {
    const turn = (y / HEIGHT) * Math.PI * 2;
    list.push([x + sway * Math.sin(turn * 2 + phase) + sway * 0.6 * Math.sin(turn * 5 + phase * 2), y]);
  }
  return list;
}
const [west, east] = [edge(-218, 13, 0), edge(248, 13, 2)];
// Only the sides get a path, so there's no line across the park where the picture repeats.
const sides = [west, east].map((side) => points(side).slice(0, -1)).join("");
const bigPark =
  `<path d="${points([...west, ...east.toReversed()])}" fill="#e2f1d8"/><path d="${sides}" fill="none" stroke="#f1ead9" stroke-width="13"/><path d="${sides}" fill="none" stroke="#dccfb4" stroke-width="13" stroke-dasharray="1 9" opacity=".55"/>` +
  `<path d="${points([...west.map(([x, y]) => [x + 60, y]), ...east.map(([x, y]) => [x - 60, y]).toReversed()])}" fill="#eaf5e3"/>`;

// Rows that reach past the top or bottom are drawn again there, so the picture joins up with its copies.
const layer = (name, first, last) =>
  Array.from({ length: last - first + 1 }, (_, i) => first + i)
    .map((sum) => `<use href="#${name}${((sum % rows.length) + rows.length) % rows.length}" y="${Math.floor(sum / rows.length) * HEIGHT}"/>`)
    .join("");
writeFileSync(
  "public/city.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="${-WIDTH / 2} 0 ${WIDTH} ${HEIGHT}"><defs>` +
    rows
      .map(({ ground, shadows, things }, i) => `<g id="g${i}">${ground.join("")}</g><path id="s${i}" d="${shadows.join("")}"/><g id="t${i}">${things.join("")}</g>`)
      .join("") +
    `</defs><path d="M${-WIDTH / 2} 0h${WIDTH}v${HEIGHT}h${-WIDTH}Z" fill="#e9eeea"/>${layer("g", -2, rows.length)}${bigPark}` +
    `<g fill="#1c3a5c" opacity=".13">${layer("s", -2, rows.length)}</g>${layer("t", -2, rows.length + 3)}` +
    // Haze, thickest beside the park, so the city sits behind the lessons.
    `<linearGradient id="haze">${[[0, 0.12], [0.3, 0.2], [0.42, 0.42], [0.6, 0.42], [0.7, 0.2], [1, 0.12]].map(([at, o]) => `<stop offset="${at}" stop-color="#f5f8f5" stop-opacity="${o}"/>`).join("")}</linearGradient>` +
    `<path d="M${-WIDTH / 2} 0h${WIDTH}v${HEIGHT}h${-WIDTH}Z" fill="url(#haze)"/></svg>\n`,
);
