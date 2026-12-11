// Pure logic for the 10 new games (v1.25.0). Every generator takes a seeded
// `random` function (never Math.random directly) so challenge codes stay
// reproducible. Validators are pure: they check the rules, not the solution,
// except where noted.
import { shuffleValues } from './universityGameplay.js';

export const NEW_GAME2_IDS = ['kenken', 'hitori', 'nurikabe', 'sokoban', 'wordle', 'hanoi', 'takuzu', 'numberlink', 'battleship', 'anagram'];

// ---------- shared helpers ----------
export function makeLatin(size, random) {
  const base = Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => (r + c) % size + 1));
  const perm = arr => shuffleValues([...arr], random);
  const rp = perm(base.map((_, i) => i)), cp = perm(base.map((_, i) => i)), sp = perm(base.map((_, i) => i + 1));
  return base.map((row, r) => row.map((_, c) => sp[base[rp[r]][cp[c]] - 1]));
}
const idx = (size, r, c) => r * size + c;
const rc = (size, i) => [Math.floor(i / size), i % size];

// ---------- 1. KenKen ----------
export function makeKenken(config, random) {
  const size = config.size, solution = makeLatin(size, random).flat();
  const taken = new Set(), cages = [];
  const cells = shuffleValues(Array.from({ length: size * size }, (_, i) => i), random);
  for (const i of cells) {
    if (taken.has(i)) continue;
    const [r, c] = rc(size, i);
    const neighbours = [[r, c + 1], [r + 1, c], [r, c - 1], [r - 1, c]]
      .map(([rr, cc]) => (rr >= 0 && rr < size && cc >= 0 && cc < size ? idx(size, rr, cc) : -1))
      .filter(j => j >= 0 && !taken.has(j));
    let group = [i];
    if (neighbours.length && random() < 0.75) group = [i, neighbours[Math.floor(random() * neighbours.length)]];
    group.forEach(j => taken.add(j));
    const vals = group.map(j => solution[j]);
    let op = '+', target = vals[0];
    if (group.length === 2) {
      const options = ['+', 'x'];
      if (vals[0] !== vals[1]) options.push('-');
      if (Math.max(...vals) % Math.min(...vals) === 0) options.push('/');
      op = options[Math.floor(random() * options.length)];
      target = op === '+' ? vals[0] + vals[1] : op === 'x' ? vals[0] * vals[1] : op === '-' ? Math.abs(vals[0] - vals[1]) : Math.max(...vals) / Math.min(...vals);
    }
    cages.push({ cells: group, op, target });
  }
  return { size, solution, cages };
}
export function kenkenValid(puzzle, values) {
  const { size, cages } = puzzle;
  if (values.some(v => !v)) return false;
  for (let r = 0; r < size; r++) if (new Set(values.slice(r * size, (r + 1) * size)).size !== size) return false;
  for (let c = 0; c < size; c++) if (new Set(Array.from({ length: size }, (_, r) => values[idx(size, r, c)])).size !== size) return false;
  for (const cage of cages) {
    const vals = cage.cells.map(i => values[i]);
    const ok = cage.op === '+' ? vals.reduce((a, b) => a + b, 0) === cage.target
      : cage.op === 'x' ? vals.reduce((a, b) => a * b, 1) === cage.target
      : cage.op === '-' ? Math.abs(vals[0] - vals[1]) === cage.target
      : cage.op === '/' ? Math.max(...vals) / Math.min(...vals) === cage.target
      : vals[0] === cage.target;
    if (!ok) return false;
  }
  return true;
}

// ---------- 2. Hitori ----------
export function makeHitori(config, random) {
  const size = config.size;
  for (let attempt = 0; attempt < 120; attempt++) {
    const solution = makeLatin(size, random).flat();
    const blacks = new Set();
    const order = shuffleValues(Array.from({ length: size * size }, (_, i) => i), random);
    for (const i of order) {
      if (blacks.size >= Math.floor(size * size * 0.22)) break;
      const [r, c] = rc(size, i);
      const adjacent = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].some(([rr, cc]) => rr >= 0 && rr < size && cc >= 0 && cc < size && blacks.has(idx(size, rr, cc)));
      if (!adjacent && random() < 0.6) blacks.add(i);
    }
    const numbers = [...solution];
    for (const i of blacks) {
      const [r] = rc(size, i);
      const donor = Array.from({ length: size }, (_, c) => idx(size, r, c)).find(j => j !== i && !blacks.has(j));
      if (donor !== undefined) numbers[i] = solution[donor];
    }
    const puzzle = { size, numbers, blacks: [...blacks] };
    if (blacks.size > 0 && hitoriValid(puzzle, [...blacks])) return puzzle;
  }
  return { size, numbers: makeLatin(size, random).flat(), blacks: [] };
}
export function hitoriValid(puzzle, blacks) {
  const { size, numbers } = puzzle, black = new Set(blacks);
  for (const i of black) {
    const [r, c] = rc(size, i);
    if ([[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].some(([rr, cc]) => rr >= 0 && rr < size && cc >= 0 && cc < size && black.has(idx(size, rr, cc)))) return false;
  }
  const white = Array.from({ length: size * size }, (_, i) => i).filter(i => !black.has(i));
  if (!white.length) return false;
  for (let r = 0; r < size; r++) {
    const row = white.filter(i => Math.floor(i / size) === r).map(i => numbers[i]);
    if (new Set(row).size !== row.length) return false;
  }
  for (let c = 0; c < size; c++) {
    const col = white.filter(i => i % size === c).map(i => numbers[i]);
    if (new Set(col).size !== col.length) return false;
  }
  // All white cells connected (BFS).
  const seen = new Set([white[0]]), queue = [white[0]];
  while (queue.length) {
    const cur = queue.pop(), [r, c] = rc(size, cur);
    for (const [rr, cc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
      const j = idx(size, rr, cc);
      if (!black.has(j) && !seen.has(j)) { seen.add(j); queue.push(j); }
    }
  }
  return seen.size === white.length;
}

// ---------- 3. Nurikabe ----------
export function makeNurikabe(config, random) {
  // Corridor construction: 1-cell-wide sea corridors cross the board, so the
  // sea is always connected and never forms a 2x2 block, and the rectangular
  // land blocks between corridors never touch each other orthogonally.
  const { size } = config;
  const corridors = n => {
    if (n <= 5) return [1 + Math.floor(random() * (n - 2))];
    if (n <= 7) return [1 + Math.floor(random() * (n - 2))];
    const a = 1 + Math.floor(random() * (n - 4));
    const b = a + 2 + Math.floor(random() * (n - 2 - (a + 2)));
    return [a, Math.min(b, n - 2)];
  };
  const vCor = corridors(size), hCor = corridors(size);
  const bands = cors => {
    const sorted = [...cors].sort((a, b) => a - b);
    const out = [];
    let start = 0;
    for (const cor of sorted) { if (cor > start) out.push({ start, end: cor }); start = cor + 1; }
    if (start < size) out.push({ start, end: size });
    return out;
  };
  const rowBands = bands(hCor), colBands = bands(vCor);
  const islands = [];
  const solution = Array(size * size).fill(0);
  for (const rb of rowBands) for (const cb of colBands) {
    const cells = [];
    for (let r = rb.start; r < rb.end; r++) for (let c = cb.start; c < cb.end; c++) cells.push(idx(size, r, c));
    const clueCell = cells[Math.floor(random() * cells.length)];
    islands.push({ cells, clue: cells.length });
    cells.forEach(i => { solution[i] = i === clueCell ? cells.length : 1; });
    islands[islands.length - 1].cells = [clueCell, ...cells.filter(i => i !== clueCell)];
  }
  return { size, islands, solution };
}
export function nurikabeValid(puzzle, marks) {
  // marks: 0 unknown, 1 land, 2 sea. solution clue cells are the only clues.
  const { size, islands } = puzzle;
  if (marks.some(v => v === 0)) return false;
  const clueCells = islands.map(x => x.cells[0]);
  const land = new Set(marks.map((v, i) => (v === 1 ? i : -1)).filter(i => i >= 0));
  // Each island: exactly one clue, size == clue, connected.
  for (const island of islands) {
    const clue = island.cells[0];
    if (!land.has(clue)) return false;
    const seen = new Set([clue]), queue = [clue];
    while (queue.length) {
      const cur = queue.pop(), [r, c] = rc(size, cur);
      for (const [rr, cc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const j = idx(size, rr, cc);
        if (land.has(j) && !seen.has(j)) { seen.add(j); queue.push(j); }
      }
    }
    if (seen.size !== island.clue) return false;
    if ([...seen].some(i => clueCells.includes(i) && i !== clue)) return false;
  }
  if (land.size !== islands.reduce((a, x) => a + x.clue, 0)) return false;
  // Sea connected, no 2x2 sea.
  const sea = marks.map((v, i) => (v === 2 ? i : -1)).filter(i => i >= 0);
  if (!sea.length) return false;
  const seen = new Set([sea[0]]), queue = [sea[0]];
  while (queue.length) {
    const cur = queue.pop(), [r, c] = rc(size, cur);
    for (const [rr, cc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
      const j = idx(size, rr, cc);
      if (marks[j] === 2 && !seen.has(j)) { seen.add(j); queue.push(j); }
    }
  }
  if (seen.size !== sea.length) return false;
  for (let r = 0; r < size - 1; r++) for (let c = 0; c < size - 1; c++) {
    if ([idx(size, r, c), idx(size, r, c + 1), idx(size, r + 1, c), idx(size, r + 1, c + 1)].every(i => marks[i] === 2)) return false;
  }
  return true;
}

// ---------- 4. Sokoban ----------
export const SOKOBAN_LEVELS = [
  ['#######', '#.....#', '#.P...#', '#.B.B.#', '#.T.T.#', '#######'],
  ['########', '#......#', '#.P.#..#', '#.B.B..#', '#.T.T..#', '########'],
  ['########', '#......#', '#.P.B..#', '#..#...#', '#.B.T..#', '#.T.BT.#', '########'],
  ['########', '#......#', '#.P.B..#', '#..#.#.#', '#.B.T..#', '#.T.B.T#', '########'],
  ['#########', '#.......#', '#.P.B.B.#', '#..#.#..#', '#.B...T.#', '#.T.T.T.#', '#########'],
];
export function parseSokoban(rows) {
  const height = rows.length, width = rows[0].length;
  const walls = new Set(), targets = new Set();
  let player = null; const boxes = [];
  rows.forEach((row, r) => [...row].forEach((ch, c) => {
    const i = idx(width, r, c);
    if (ch === '#') walls.add(i);
    if (ch === 'T' || ch === '*' || ch === '+') targets.add(i);
    if (ch === 'B' || ch === '*') boxes.push(i);
    if (ch === 'P' || ch === '+') player = i;
  }));
  return { width, height, walls, targets, player, boxes: boxes.sort((a, b) => a - b) };
}
export function sokobanSolved(state) { return state.boxes.every(b => state.targets.has(b)); }
export function sokobanMove(state, dir) {
  const dirs = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
  const [dr, dc] = dirs[dir] || [0, 0];
  const { width, height, walls, player, boxes } = state;
  const [r, c] = rc(width, player);
  const nr = r + dr, nc = c + dc;
  if (nr < 0 || nr >= height || nc < 0 || nc >= width) return null;
  const next = idx(width, nr, nc);
  if (walls.has(next)) return null;
  const boxAt = boxes.indexOf(next);
  if (boxAt === -1) return { ...state, player: next };
  const br = nr + dr, bc = nc + dc;
  if (br < 0 || br >= height || bc < 0 || bc >= width) return null;
  const beyond = idx(width, br, bc);
  if (walls.has(beyond) || boxes.includes(beyond)) return null;
  const nextBoxes = [...boxes]; nextBoxes[boxAt] = beyond;
  return { ...state, player: next, boxes: nextBoxes.sort((a, b) => a - b) };
}
export function sokobanSolve(state, maxDepth = 120) {
  // BFS over (player, boxes) — boards are small, this is fast.
  const key = s => `${s.player}|${s.boxes.join(',')}`;
  const seen = new Set([key(state)]);
  const queue = [{ state, path: [] }];
  while (queue.length) {
    const { state: cur, path } = queue.shift();
    if (sokobanSolved(cur)) return path;
    if (path.length >= maxDepth) continue;
    for (const dir of ['up', 'down', 'left', 'right']) {
      const next = sokobanMove(cur, dir);
      if (!next) continue;
      const k = key(next);
      if (seen.has(k)) continue;
      seen.add(k); queue.push({ state: next, path: [...path, dir] });
    }
  }
  return null;
}
export function rotateSokoban(state) {
  const rot = i => { const [r, c] = rc(state.width, i); return idx(state.width, state.height - 1 - r, state.width - 1 - c); };
  return { ...state, player: rot(state.player), boxes: state.boxes.map(rot).sort((a, b) => a - b), targets: new Set([...state.targets].map(rot)), walls: new Set([...state.walls].map(rot)) };
}

// ---------- 5. Tebak Kata (Wordle) ----------
export const WORDLE_WORDS_ID = ['RUMAH', 'PISAU', 'KELAS', 'BUNGA', 'PINTU', 'TAMAN', 'KURSI', 'LAMPU', 'ANGIN', 'HUJAN', 'BULAN', 'CINTA', 'DUNIA', 'TULIS', 'KERTAS', 'NYANYI'];
export const WORDLE_WORDS_EN = ['APPLE', 'BRAIN', 'LIGHT', 'WATER', 'MUSIC', 'PIANO', 'RIVER', 'CLOUD', 'STONE', 'PLANT', 'HEART', 'DREAM', 'WORLD', 'HOUSE', 'TABLE', 'CHAIR', 'TIGER', 'OCEAN', 'BOOKS', 'SMILE'];
export function wordleFeedback(secret, guess) {
  const result = Array(secret.length).fill('absent'), left = {};
  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) result[i] = 'correct';
    else left[secret[i]] = (left[secret[i]] || 0) + 1;
  }
  for (let i = 0; i < secret.length; i++) {
    if (result[i] === 'correct') continue;
    if (left[guess[i]]) { result[i] = 'present'; left[guess[i]]--; }
  }
  return result;
}

// ---------- 6. Menara Hanoi ----------
export function hanoiSolution(disks, from = 0, to = 2, aux = 1) {
  if (disks === 0) return [];
  return [...hanoiSolution(disks - 1, from, aux, to), [from, to], ...hanoiSolution(disks - 1, aux, to, from)];
}
export function hanoiMove(pegs, from, to) {
  const top = pegs[from][pegs[from].length - 1];
  if (top === undefined) return null;
  const dest = pegs[to][pegs[to].length - 1];
  if (dest !== undefined && dest < top) return null; // larger disk on smaller
  const next = pegs.map(p => [...p]);
  next[from].pop(); next[to].push(top);
  return next;
}

// ---------- 7. Takuzu ----------
export function makeTakuzu(config, random) {
  const size = config.size;
  const grid = Array(size * size).fill(null);
  const okPartial = () => {
    for (let r = 0; r < size; r++) {
      const row = grid.slice(r * size, (r + 1) * size);
      if (row.filter(v => v === 0).length > size / 2 || row.filter(v => v === 1).length > size / 2) return false;
      for (let c = 0; c < size - 2; c++) if (row[c] !== null && row[c] === row[c + 1] && row[c] === row[c + 2]) return false;
      if (row.every(v => v !== null)) {
        const key = row.join('');
        if (Array.from({ length: size }, (_, rr) => grid.slice(rr * size, (rr + 1) * size).join('')).filter(k => k === key).length > 1) return false;
      }
    }
    for (let c = 0; c < size; c++) {
      const col = Array.from({ length: size }, (_, r) => grid[idx(size, r, c)]);
      if (col.filter(v => v === 0).length > size / 2 || col.filter(v => v === 1).length > size / 2) return false;
      for (let r = 0; r < size - 2; r++) if (col[r] !== null && col[r] === col[r + 1] && col[r] === col[r + 2]) return false;
      if (col.every(v => v !== null)) {
        const key = col.join('');
        if (Array.from({ length: size }, (_, cc) => Array.from({ length: size }, (_, rr) => grid[idx(size, rr, cc)]).join('')).filter(k => k === key).length > 1) return false;
      }
    }
    return true;
  };
  const fill = pos => {
    if (pos === size * size) return true;
    for (const v of shuffleValues([0, 1], random)) {
      grid[pos] = v;
      if (okPartial() && fill(pos + 1)) return true;
      grid[pos] = null;
    }
    return false;
  };
  if (!fill(0)) return { size, solution: Array(size * size).fill(0), givens: Array(size * size).fill(null) };
  const solution = [...grid];
  const givens = solution.map(v => (random() < config.givenRatio ? v : null));
  return { size, solution, givens };
}
export function takuzuValid(puzzle, values) {
  const { size } = puzzle;
  if (values.some(v => v === null || v === undefined)) return false;
  for (let r = 0; r < size; r++) {
    const row = values.slice(r * size, (r + 1) * size);
    if (row.filter(v => v === 0).length !== size / 2 || row.filter(v => v === 1).length !== size / 2) return false;
    for (let c = 0; c < size - 2; c++) if (row[c] === row[c + 1] && row[c] === row[c + 2]) return false;
  }
  for (let c = 0; c < size; c++) {
    const col = Array.from({ length: size }, (_, r) => values[idx(size, r, c)]);
    if (col.filter(v => v === 0).length !== size / 2 || col.filter(v => v === 1).length !== size / 2) return false;
    for (let r = 0; r < size - 2; r++) if (col[r] === col[r + 1] && col[r] === col[r + 2]) return false;
  }
  const rows = Array.from({ length: size }, (_, r) => values.slice(r * size, (r + 1) * size).join(''));
  const cols = Array.from({ length: size }, (_, c) => Array.from({ length: size }, (_, r) => values[idx(size, r, c)]).join(''));
  return new Set(rows).size === size && new Set(cols).size === size;
}

// ---------- 8. Numberlink ----------
export function makeNumberlink(config, random) {
  const { size, flows } = config;
  // Snake path covering every cell, split into `flows` segments.
  const order = [];
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) order.push(idx(size, r, c % 2 === 0 ? c : size - 1 - c));
  // Fix snake: rows alternate direction.
  const snake = [];
  for (let r = 0; r < size; r++) {
    const row = Array.from({ length: size }, (_, c) => idx(size, r, r % 2 === 0 ? c : size - 1 - c));
    snake.push(...row);
  }
  void order;
  const cuts = new Set();
  while (cuts.size < flows - 1) {
    const cand = 3 + Math.floor(random() * (snake.length - 6));
    if ([...cuts].every(c => Math.abs(c - cand) >= 3) && snake.length - cand >= 3) cuts.add(cand);
  }
  const bounds = [0, ...[...cuts].sort((a, b) => a - b), snake.length];
  const solution = Array(size * size).fill(0);
  const endpoints = [];
  for (let f = 0; f < flows; f++) {
    for (let k = bounds[f]; k < bounds[f + 1]; k++) solution[snake[k]] = f + 1;
    endpoints.push(snake[bounds[f]], snake[bounds[f + 1] - 1]);
  }
  const givens = Array(size * size).fill(0);
  endpoints.forEach(i => { givens[i] = solution[i]; });
  return { size, flows, solution, givens };
}
export function numberlinkValid(puzzle, values) {
  // Flow regions: every cell belongs to exactly one flow, each flow's cells
  // are connected and contain exactly that flow's two given endpoints.
  // (Like Nonogram, region-equivalent solutions are accepted.)
  const { size, flows, givens } = puzzle;
  if (values.some(v => !v)) return false;
  for (let i = 0; i < values.length; i++) if (givens[i] && values[i] !== givens[i]) return false;
  for (let f = 1; f <= flows; f++) {
    const cells = values.map((v, i) => (v === f ? i : -1)).filter(i => i >= 0);
    if (cells.length < 2) return false;
    const givenCells = givens.map((v, i) => (v === f ? i : -1)).filter(i => i >= 0);
    if (givenCells.length !== 2 || !givenCells.every(i => cells.includes(i))) return false;
    const seen = new Set([cells[0]]), queue = [cells[0]];
    const cellSet = new Set(cells);
    while (queue.length) {
      const cur = queue.pop(), [r, c] = rc(size, cur);
      for (const [rr, cc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const j = idx(size, rr, cc);
        if (cellSet.has(j) && !seen.has(j)) { seen.add(j); queue.push(j); }
      }
    }
    if (seen.size !== cells.length) return false;
  }
  return true;
}

// ---------- 9. Kapal Perang (Battleship puzzle) ----------
export function makeBattleship(config, random) {
  const { size, ships } = config;
  for (let attempt = 0; attempt < 500; attempt++) {
    const occupied = new Set(), placed = [];
    let ok = true;
    for (const len of ships) {
      let done = false;
      for (let tries = 0; tries < 200 && !done; tries++) {
        const horizontal = random() < 0.5;
        const r = Math.floor(random() * (horizontal ? size : size - len + 1));
        const c = Math.floor(random() * (horizontal ? size - len + 1 : size));
        const cells = Array.from({ length: len }, (_, k) => idx(size, horizontal ? r : r + k, horizontal ? c + k : c));
        const blocked = cells.some(i => {
          const [rr, cc] = rc(size, i);
          for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = rr + dr, nc = cc + dc;
            if (nr >= 0 && nr < size && nc >= 0 && nc < size && occupied.has(idx(size, nr, nc))) return true;
          }
          return false;
        });
        if (blocked) continue;
        cells.forEach(i => occupied.add(i));
        placed.push({ cells }); done = true;
      }
      if (!done) { ok = false; break; }
    }
    if (!ok) continue;
    const rowCounts = Array.from({ length: size }, (_, r) => [...occupied].filter(i => Math.floor(i / size) === r).length);
    const colCounts = Array.from({ length: size }, (_, c) => [...occupied].filter(i => i % size === c).length);
    return { size, ships: ships.slice(), placed, solution: [...occupied], rowCounts, colCounts };
  }
  return { size, ships: ships.slice(), placed: [], solution: [], rowCounts: Array(size).fill(0), colCounts: Array(size).fill(0) };
}
export function battleshipValid(puzzle, marks) {
  // marks: 0 unknown, 1 ship, 2 water. All cells must be marked.
  const { size, ships, rowCounts, colCounts } = puzzle;
  if (marks.some(v => v === 0)) return false;
  for (let r = 0; r < size; r++) if (marks.slice(r * size, (r + 1) * size).filter(v => v === 1).length !== rowCounts[r]) return false;
  for (let c = 0; c < size; c++) if (Array.from({ length: size }, (_, r) => marks[idx(size, r, c)]).filter(v => v === 1).length !== colCounts[c]) return false;
  const shipCells = new Set(marks.map((v, i) => (v === 1 ? i : -1)).filter(i => i >= 0));
  const seen = new Set(), found = [];
  for (const i of shipCells) {
    if (seen.has(i)) continue;
    const comp = [i]; seen.add(i);
    const queue = [i];
    while (queue.length) {
      const cur = queue.pop(), [r, c] = rc(size, cur);
      for (const [rr, cc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const j = idx(size, rr, cc);
        if (shipCells.has(j) && !seen.has(j)) { seen.add(j); queue.push(j); comp.push(j); }
      }
    }
    const rows = new Set(comp.map(x => Math.floor(x / size))), cols = new Set(comp.map(x => x % size));
    if (rows.size !== 1 && cols.size !== 1) return false; // must be straight
    found.push(comp.length);
    // No diagonal touching between different ships.
    for (const cell of comp) {
      const [r, c] = rc(size, cell);
      for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < size && nc >= 0 && nc < size && shipCells.has(idx(size, nr, nc)) && !comp.includes(idx(size, nr, nc))) return false;
      }
    }
  }
  return found.sort((a, b) => a - b).join(',') === [...ships].sort((a, b) => a - b).join(',');
}

// ---------- 10. Anagram Kilat ----------
export const ANAGRAM_WORDS = {
  4: { id: ['BUKU', 'MEJA', 'PADI', 'GULA', 'KACA', 'BACA', 'SORE', 'PAGI', 'TALI', 'BATU'], en: ['BOOK', 'TREE', 'FISH', 'BIRD', 'STAR', 'MOON', 'CAKE', 'BALL', 'DOOR', 'FIRE'] },
  5: { id: WORDLE_WORDS_ID, en: WORDLE_WORDS_EN },
  6: { id: ['KERTAS', 'NYANYI', 'PELAJAR', 'BANGKU', 'PENSIL', 'BACAAN'], en: ['PLANET', 'GARDEN', 'BRIDGE', 'CASTLE', 'MARKET', 'SCHOOL'] },
  7: { id: ['SEKOLAH', 'BELAJAR', 'KELUARGA', 'PERMAIN', 'MENULIS'], en: ['MORNING', 'EVENING', 'JOURNEY', 'CAPTAIN', 'LIBRARY'] },
  8: { id: ['PERMAINAN', 'KELUARGA', 'MENGAJAR', 'BERMAIN', 'MENANGIS', 'BERJALAN'], en: ['COMPUTER', 'MOUNTAIN', 'CHILDREN', 'TELEPHONE', 'ELEPHANT', 'KEYBOARD'] },
};
export function scrambleWord(word, random) {
  for (let i = 0; i < 20; i++) {
    const scrambled = shuffleValues(word.split(''), random).join('');
    if (scrambled !== word) return scrambled;
  }
  return word.split('').reverse().join('');
}
