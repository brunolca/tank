// « Les dominos » (iteration 79): giant wooden dominoes standing on their edge, in lines across the table. A domino stops
// tanks and shells like a wall; a shell that hits it (a bowling ball, a mine's blast too) knocks it over away from the
// hit. It falls onto the next cell in DOMINO_FALL seconds: a domino standing there falls in turn, and so on down the line.
// The last one of the chain lands on open floor and crushes whatever lies there (tank, mine, cork block). Fallen, a
// domino lies flat: tanks drive over it, shells fly over it; DOMINO_RESET seconds later it stands up again, as soon as
// nothing is in the way. The map character is DOMINO_CHAR.
import { H, Tile, W } from './constants';

export const DOMINO_CHAR = '|';
/** Seconds a domino takes to fall onto the next cell. */
export const DOMINO_FALL = 0.2;
/** Seconds a fallen domino lies flat before it stands up again. */
export const DOMINO_RESET = 14;
/** How far its top lands into the next cell, past the edge between the two cells. */
export const DOMINO_REACH = 0.62;
/** Half its width, across the way it falls (the crushed strip is that wide on each side of the line). */
export const DOMINO_HALF = 0.43;
/** The four ways a domino can fall, as on the wire: 0 right, 1 down the map, 2 left, 3 up. */
export const DOMINO_DIRS: readonly (readonly [number, number])[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];

export const isDomino = (t: number) => t === Tile.Domino || t === Tile.DominoDown;

/** The way a shell (or ball) moving by (vx, vy) knocks a domino, given the axis it bounced on (0: x, 1: y). */
export function dominoDir(axis: 0 | 1, vx: number, vy: number): number {
  return axis === 0 ? (vx >= 0 ? 0 : 2) : vy >= 0 ? 1 : 3;
}

/** The way a blast at (x, y) knocks the domino of cell (cx, cy): straight away from it, along the larger axis. */
export function blastDir(x: number, y: number, cx: number, cy: number): number {
  const dx = cx + 0.5 - x, dy = cy + 0.5 - y;
  return Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? 0 : 2) : dy >= 0 ? 1 : 3;
}

/**
 * Which way the domino of a cell faces, for the drawing: 0 when it stands in a line along x (its broad faces look
 * left and right, it falls along the line), 1 along y. A lone domino faces along x.
 */
export function dominoAxis(tiles: ArrayLike<number>, i: number): 0 | 1 {
  const x = i % W, y = Math.floor(i / W);
  const at = (cx: number, cy: number) => cx >= 0 && cy >= 0 && cx < W && cy < H && isDomino(tiles[cy * W + cx]);
  if (at(x - 1, y) || at(x + 1, y)) return 0;
  if (at(x, y - 1) || at(x, y + 1)) return 1;
  return 0;
}

/** The strip a domino of cell (cx, cy) falling dir crushes as it lands: [x0, y0, x1, y1]. */
export function crushBox(cx: number, cy: number, dir: number): [number, number, number, number] {
  const [dx, dy] = DOMINO_DIRS[dir];
  const mx = cx + 0.5 + dx * (0.5 + DOMINO_REACH / 2), my = cy + 0.5 + dy * (0.5 + DOMINO_REACH / 2);
  const hx = dx ? DOMINO_REACH / 2 : DOMINO_HALF, hy = dy ? DOMINO_REACH / 2 : DOMINO_HALF;
  return [mx - hx, my - hy, mx + hx, my + hy];
}

/** Does a circle at (x, y) of radius r touch the box? */
export function circleInBox(b: readonly number[], x: number, y: number, r: number): boolean {
  const qx = Math.max(b[0], Math.min(b[2], x)), qy = Math.max(b[1], Math.min(b[3], y));
  return (x - qx) ** 2 + (y - qy) ** 2 < r * r;
}
