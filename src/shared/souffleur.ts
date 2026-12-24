// « Le Souffleur » (iteration 114): a sky-blue toy tank with a big pair of red leather bellows on its back and a wide
// brass horn for a gun. It is a middling shot (one slow shell), but when a foe comes within reach in a clear line it
// stops, fills its bellows (a moment to read it, FLAG_CHARGING) and blows. « Pfffff ! »: for a couple of seconds a gust
// pours out of its horn in a cone: it pushes back every tank caught in it (yours, and its own friends), slides the mines
// and the bonus crates along the floor, and bends the shells that fly through it, so a shot fired straight down its
// throat slows down, stops… and is blown back at its shooter. Walls break the gust, tunnels shelter from it, a rocket
// is too fast to be stopped, and from the side it is as easy to hit as any tank. The gust is a pure function of the
// Souffleur's spot and the way its horn points (both in the snapshots), so the client's prediction feels the same push.
import { isSolidBullet, isTunnel, type TankKind } from './constants';
import { angDiff, tileAt } from './physics';

export const BLOWER: TankKind = 'blower';
/** Its map letter (handmade missions, the workshop). */
export const BLOWER_CHAR = ')';
/** Seconds before its first gust, then between two gusts (± 15 %). */
export const BLOW_FIRST = 2.2;
export const BLOW_EVERY = 5.5;
/** It only blows at a foe it can see, in a clear line, within this many tiles. */
export const BLOW_SIGHT = 6;
/** Seconds it fills its bellows before it blows (holding still: the moment to shoot it), then seconds the gust lasts. */
export const BLOW_WARN = 0.75;
export const BLOW_TIME = 2.4;
/** How fast its horn follows its foe while it blows (radians per second): a slow sweep, you can slip out of it. */
export const BLOW_TRACK = 0.9;
/** Reach of the gust (tiles from the horn's root) and the half-angle of its cone (radians). */
export const BLOW_REACH = 6.5;
export const BLOW_HALF = 0.42;
/** At the far end the gust has this share of its strength left (it fades linearly from the horn). */
export const BLOW_FAR = 0.45;
/** Push on a tank (tiles per second, near the horn: a tank drives at 3), on a mine, on a bonus crate. */
export const BLOW_PUSH = 2.5;
export const BLOW_MINE = 1.7;
export const BLOW_CRATE = 2.2;
/** Pull on a shell (tiles per second squared, near the horn), and the slowest a shell may fly before it turns round. */
export const BLOW_ACC = 11;
export const BLOW_TURN = 0.7;
/** Colours: its sky-blue hull, the red leather of its bellows, the brass of its horn, the white of its gust. */
export const BLOWER_SKY = 0x5aa9e6;
export const BLOWER_LEATHER = 0xb8402e;
export const BLOWER_BRASS = 0xd9a93a;
/** Flags bit of the snapshots while it blows (the same bit as the Chasse-neige's charge: each kind reads its own). */
export const FLAG_BLOW = 33554432;

/** Its state: seconds before the next gust (t), filling its bellows (warn), blowing (blow), where the horn points, its foe. */
export interface BlowState {
  t: number;
  warn: number;
  blow: number;
  dir: number;
  foe: number;
}

/** Does the gust get from (x0, y0) to (x1, y1)? Whatever stops a shell stops it (walls, cork, high walls…). */
export function blowClear(tiles: ArrayLike<number>, x0: number, y0: number, x1: number, y1: number): boolean {
  const d = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.max(1, Math.ceil(d / 0.3));
  for (let i = 1; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n;
    if (isSolidBullet(tileAt(tiles, Math.floor(x), Math.floor(y)))) return false;
  }
  return true;
}

/**
 * Strength of the gust of a Souffleur at (sx, sy), its horn toward `dir`, at the point (x, y): 0 outside its cone, past
 * its reach, behind a wall or inside a tunnel; else from 1 by the horn down to BLOW_FAR at the far end. It always pushes
 * straight away from the Souffleur.
 */
export function blowAt(tiles: ArrayLike<number>, sx: number, sy: number, dir: number, x: number, y: number): number {
  const dx = x - sx, dy = y - sy;
  const d = Math.hypot(dx, dy);
  if (d < 0.2 || d > BLOW_REACH) return 0;
  if (Math.abs(angDiff(Math.atan2(dy, dx), dir)) > BLOW_HALF) return 0;
  if (isTunnel(tileAt(tiles, Math.floor(x), Math.floor(y)))) return 0;
  if (!blowClear(tiles, sx, sy, x, y)) return 0;
  return 1 - (1 - BLOW_FAR) * (d / BLOW_REACH);
}

/** The push of that gust at (x, y), as a speed [vx, vy] (tiles per second) for a body pushed `push` tiles/s at full strength. */
export function blowVel(tiles: ArrayLike<number>, sx: number, sy: number, dir: number, x: number, y: number, push: number): [number, number] {
  const k = blowAt(tiles, sx, sy, dir, x, y);
  if (k <= 0) return [0, 0];
  const dx = x - sx, dy = y - sy, d = Math.hypot(dx, dy) || 1;
  return [(dx / d) * push * k, (dy / d) * push * k];
}

/**
 * A shell flying through the gust over dt seconds: pulled straight away from the Souffleur, never faster than `top` (its
 * own speed before the gust caught it). A shell fired down its throat slows down, and once it crawls slower than
 * BLOW_TURN it turns round: it flies back the way it came.
 */
export function blowShell(vx: number, vy: number, ux: number, uy: number, acc: number, top: number, dt: number): [number, number] {
  let nx = vx + ux * acc * dt, ny = vy + uy * acc * dt;
  const s = Math.hypot(nx, ny);
  if (s < BLOW_TURN) {
    // too slow: it turns round, away from the horn
    const along = nx * ux + ny * uy;
    if (along <= 0) { nx = ux * BLOW_TURN; ny = uy * BLOW_TURN; }
    else if (s > 1e-6) { nx = (nx / s) * BLOW_TURN; ny = (ny / s) * BLOW_TURN; }
    else { nx = ux * BLOW_TURN; ny = uy * BLOW_TURN; }
  } else if (s > top) { nx = (nx / s) * top; ny = (ny / s) * top; }
  return [nx, ny];
}
