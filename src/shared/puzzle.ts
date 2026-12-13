// « Le puzzle » (iteration 91): a free-for-all on a table cut like a wooden jigsaw puzzle. After a short calm, the pieces
// come loose one by one, from the edges towards the middle (or from two opposite sides, depending on the round): a loose
// piece wobbles for PUZZLE_WARN seconds, then drops into the dark, with whatever stands on it (walls, mines, crates…
// and tanks). Shells still destroy as usual. The last tank standing takes the round; when the very last piece falls,
// everyone still on it falls too (a draw). First to PUZZLE_TARGET rounds.
import { H, Tile, W } from './constants';
import { nearestFree, versusArena, type ParsedLevel } from './levels';

export const PUZZLE_TARGET = 3;
/** The cuts of the puzzle: column bounds (11 columns of two cells) and row bounds (7 rows, taller in the middle). */
export const PUZZLE_XS = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];
export const PUZZLE_YS = [0, 2, 4, 7, 10, 13, 15, 17];
export const PUZZLE_COLS = PUZZLE_XS.length - 1;
export const PUZZLE_ROWS = PUZZLE_YS.length - 1;
export const PUZZLE_N = PUZZLE_COLS * PUZZLE_ROWS;
/** Seconds of calm before the first piece comes loose. */
export const PUZZLE_CALM = 6;
/** Seconds a loose piece wobbles before it falls. */
export const PUZZLE_WARN = 1.7;
/** Seconds between two pieces coming loose: at first, and at the very end (the pace quickens). */
export const PUZZLE_GAP: [number, number] = [1.2, 0.45];
/** The warning colour of a loose piece (its outline, the HUD). */
export const PUZZLE_COLOR = 0xff7a2f;

/** The rectangle of a piece: [x0, y0, x1, y1] in cells (x1, y1 excluded). */
export function pieceRect(i: number): [number, number, number, number] {
  const c = i % PUZZLE_COLS, r = Math.floor(i / PUZZLE_COLS);
  return [PUZZLE_XS[c], PUZZLE_YS[r], PUZZLE_XS[c + 1], PUZZLE_YS[r + 1]];
}

/** The cells of a piece (indexes into the tiles). */
export function pieceCells(i: number): number[] {
  const [x0, y0, x1, y1] = pieceRect(i);
  const out: number[] = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) out.push(y * W + x);
  return out;
}

/** The piece under a point (-1 off the table). */
export function pieceAt(x: number, y: number): number {
  if (x < 0 || y < 0 || x >= W || y >= H) return -1;
  let c = 0, r = 0;
  while (c < PUZZLE_COLS - 1 && x >= PUZZLE_XS[c + 1]) c++;
  while (r < PUZZLE_ROWS - 1 && y >= PUZZLE_YS[r + 1]) r++;
  return r * PUZZLE_COLS + c;
}

/** How the pieces fall in that round: 0 from every edge to the middle, 1 from the left and right sides, 2 from the top and bottom. */
export const puzzleStyle = (round: number) => round % 3;
export const PUZZLE_STYLE_TXT = ['du bord vers le centre', 'des côtés gauche et droit vers le milieu', 'du haut et du bas vers le milieu'];

/** A little hash in [0, 1), the same on the server and in the demo. */
function hash01(a: number, b: number): number {
  let h = Math.imul(a + 0x9e37, 0x85ebca6b) ^ Math.imul(b + 0x632b, 0xc2b2ae35);
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

/** The order in which the pieces come loose in that round (the outermost first, a little shuffled). */
export function puzzleOrder(round: number): number[] {
  const style = puzzleStyle(round);
  const key = (i: number) => {
    const [x0, y0, x1, y1] = pieceRect(i);
    const dx = Math.abs((x0 + x1) / 2 - W / 2) / (W / 2), dy = Math.abs((y0 + y1) / 2 - H / 2) / (H / 2);
    const d = style === 1 ? dx : style === 2 ? dy : Math.max(dx, dy);
    return d + hash01(i, round) * 0.24;
  };
  const keys = Array.from({ length: PUZZLE_N }, (_, i) => key(i));
  return Array.from({ length: PUZZLE_N }, (_, i) => i).sort((a, b) => keys[b] - keys[a] || a - b);
}

/** The puzzle of a round, kept by the simulation. */
export interface PuzzleState {
  order: number[]; // the pieces, in the order they come loose
  next: number; // index in `order` of the next piece to come loose
  time: number; // seconds of play in this round
  nextAt: number; // when the next piece comes loose
  loose: Map<number, number>; // piece → seconds before it falls
  gone: Set<number>; // fallen pieces
  safe: Float32Array; // per cell: how late its piece falls (0 first … 1 last), for the AI
}

export function newPuzzle(round: number): PuzzleState {
  const order = puzzleOrder(round);
  const safe = new Float32Array(W * H);
  order.forEach((p, k) => { for (const c of pieceCells(p)) safe[c] = k / (PUZZLE_N - 1); });
  return { order, next: 0, time: 0, nextAt: PUZZLE_CALM, loose: new Map(), gone: new Set(), safe };
}

/** Seconds before the piece after the k-th one comes loose. */
export const puzzleGap = (k: number) => PUZZLE_GAP[0] + (PUZZLE_GAP[1] - PUZZLE_GAP[0]) * Math.min(1, k / (PUZZLE_N * 0.8));

/** A piece with no floor left (all pits already) has nothing to drop. */
export const pieceEmpty = (tiles: ArrayLike<number>, i: number) => pieceCells(i).every((c) => tiles[c] === Tile.Hole);

/** Pieces still on the table (some floor or a wall left on them). */
export const piecesLeft = (tiles: ArrayLike<number>) => Array.from({ length: PUZZLE_N }, (_, i) => i).filter((i) => !pieceEmpty(tiles, i)).length;

/**
 * The arenas of the versus, in another order, stripped to wood and pits (walls, tall walls, cork and holes: everything
 * else would hang in the air), in broad daylight: the pieces must be seen. The four corners as starts.
 */
export function puzzleArena(round: number): ParsedLevel {
  const lvl = versusArena(round + 3);
  lvl.name = 'Le puzzle';
  lvl.tiles = lvl.tiles.map((t) => (t === Tile.Wall || t === Tile.Tall || t === Tile.Cork || t === Tile.Hole ? t : Tile.Empty));
  lvl.belts = undefined;
  lvl.rail = undefined;
  lvl.tops = undefined;
  lvl.crates = undefined;
  lvl.night = false;
  lvl.storm = false;
  lvl.wind = undefined;
  lvl.fog = undefined;
  lvl.blizzard = undefined;
  const corners: [number, number][] = [[1, 1], [W - 2, H - 2], [W - 2, 1], [1, H - 2]];
  lvl.spawns = corners.map(([cx, cy]) => nearestFree(lvl.tiles, cx, cy));
  return lvl;
}
