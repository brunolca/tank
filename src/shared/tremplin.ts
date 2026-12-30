// « Les tremplins » (iteration 125): a little wooden ramp, a rounded hump of honey wood painted with red and yellow
// chevrons, set flat on the floor. Tanks drive over it as over the floor. A shell that rolls onto it takes off: it leaps
// LEAP_LEN tiles in a low arc, over the low walls, the cork, the kegs, the gates, the tanks and the mines, and lands on
// the other side, where it is a plain shell again (it can land right on a tank). Only what stands tall stops it in the
// air (a tall wall, a lamp post, a lighthouse, a windmill tower, a lightning rod, a standing domino): it bounces off it
// as off any wall. The leap stretches up to LEAP_MAX so as never to land inside a wall; past that, it is lost.
import { H, Tile, W } from './constants';

function tileAt(tiles: ArrayLike<number>, cx: number, cy: number): number {
  return cx < 0 || cy < 0 || cx >= W || cy >= H ? Tile.Wall : tiles[cy * W + cx];
}

export const RAMP_CHAR = '`';
/** How far a shell leaps from the point it rolled onto the ramp (tiles). */
export const LEAP_LEN = 2.6;
/** The longest a leap may stretch to find clear floor to land on (tiles). */
export const LEAP_MAX = 4.2;
/** How high the arc rises above a shell's usual height, at its middle (render units; a low wall is 0.8 tall). */
export const LEAP_PEAK = 0.95;
/** Bullet field 5 (flags) gets this bit for a shell in the air; the leap's length rides above it, in quarter tiles. */
export const SHELL_LEAP = 8192;
/** First bit of the leap's length (quarter tiles) in the flags. */
export const LEAP_SHIFT = 14;

/** What still stops a shell in the air: the things that stand taller than the arc. */
export function tallForLeap(t: number) {
  return t === Tile.Tall || t === Tile.Lamp || t === Tile.LampOff || t === Tile.Mill || t === Tile.Rod || t === Tile.Beacon || t === Tile.Domino;
}

/** Is a shell of radius r at (x, y), in the air, against something tall (or off the table)? */
export function leapBlocked(tiles: ArrayLike<number>, x: number, y: number, r: number): boolean {
  if (x - r < 0 || y - r < 0 || x + r >= W || y + r >= H) return true;
  return (
    tallForLeap(tileAt(tiles, Math.floor(x - r), Math.floor(y - r))) ||
    tallForLeap(tileAt(tiles, Math.floor(x + r), Math.floor(y - r))) ||
    tallForLeap(tileAt(tiles, Math.floor(x - r), Math.floor(y + r))) ||
    tallForLeap(tileAt(tiles, Math.floor(x + r), Math.floor(y + r)))
  );
}

/**
 * How far along (dx, dy) a shell leaping from (x, y) lands: the first distance from LEAP_LEN up to LEAP_MAX where it is
 * clear of every wall (`blocked` says what a shell on the ground runs into). -1 when something tall stands in the way
 * of the arc, or when there is no clear floor before LEAP_MAX.
 */
export function leapLanding(tiles: ArrayLike<number>, x: number, y: number, dx: number, dy: number, r: number, blocked: (x: number, y: number) => boolean): number {
  for (let d = 0.1; d < LEAP_LEN; d += 0.1) if (leapBlocked(tiles, x + dx * d, y + dy * d, r)) return -1;
  for (let d = LEAP_LEN; d <= LEAP_MAX + 1e-6; d += 0.1) {
    const px = x + dx * d, py = y + dy * d;
    if (leapBlocked(tiles, px, py, r)) return -1;
    if (!blocked(px, py)) return d;
  }
  return -1;
}

/** Height of a shell `d` tiles into a leap of `len` tiles, above its usual height (a hump that clears the low walls). */
export function leapHeight(d: number, len: number): number {
  const u = Math.max(0, Math.min(1, d / Math.max(0.5, len)));
  return LEAP_PEAK * Math.sin(Math.PI * u) + (d > len ? 0.4 : 0);
}

/**
 * The distance (from 0 to len) at which the straight line from (x, y) along (dx, dy) enters a ramp cell, or -1 if it
 * never does. `skipStart`: the cell it starts in does not count (a shell fired from a ramp, or bouncing on one, does not
 * take off from it; it only does when it rolls onto a new one, or lands on one).
 */
export function rampOnLine(tiles: ArrayLike<number>, x: number, y: number, dx: number, dy: number, len: number, skipStart: boolean): number {
  let cx = Math.floor(x), cy = Math.floor(y);
  if (!skipStart && tileAt(tiles, cx, cy) === Tile.Ramp) return 0;
  const sx = dx > 0 ? 1 : -1, sy = dy > 0 ? 1 : -1;
  const tdx = dx !== 0 ? Math.abs(1 / dx) : Infinity, tdy = dy !== 0 ? Math.abs(1 / dy) : Infinity;
  let tx = dx !== 0 ? (dx > 0 ? cx + 1 - x : x - cx) * tdx : Infinity;
  let ty = dy !== 0 ? (dy > 0 ? cy + 1 - y : y - cy) * tdy : Infinity;
  for (let k = 0; k < 64; k++) {
    let t: number;
    if (tx < ty) { t = tx; tx += tdx; cx += sx; } else { t = ty; ty += tdy; cy += sy; }
    if (t > len) return -1;
    if (cx < 0 || cy < 0 || cx >= W || cy >= H) return -1;
    if (tileAt(tiles, cx, cy) === Tile.Ramp) return t;
  }
  return -1;
}
