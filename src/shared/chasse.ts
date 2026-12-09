// « Le Chasse-neige » (iteration 84): the tenth boss, a toy snowplough on tracks, signal yellow, a big blade striped
// black and yellow at the front and an orange beacon on its cab. It fights like a tank between its charges; every
// PLOW_EVERY seconds it picks a foe it can see, holds still and revs (« Vroum ! », the lane it will clear is drawn on
// the floor), then charges straight down that lane at PLOW_SPEED: it knocks over every foe on its way (« Déblayé ! »),
// ploughs through cork and snowmen, packs the snow into a wide trail and sets off the mines it runs over (their blast
// hurts it like any other). It cannot brake: it only stops at a wall, a hole, the edge of the table, one of its own
// friends or after PLOW_RUN tiles. Against a wall it is dazed for a moment (little stars): that is the time to strike.
// Its blade sends back the shells that hit it in front (like the Rempart's shield): flank it, or shoot it from behind.

import { Tile, isFragile, isSolidTank } from './constants';
import { tileAt } from './physics';

/** Hull radius of the snowplough. */
export const PLOW_R = 0.62;
/** Seconds before its first charge of the mission, then between two charges (calm, enraged). */
export const PLOW_FIRST = 3.5;
export const PLOW_EVERY: [number, number] = [5.5, 3.6];
/** Seconds it holds still and revs before it charges (calm, enraged); it stops following its foe PLOW_LOCK before the end. */
export const PLOW_WARN: [number, number] = [1.25, 0.95];
export const PLOW_LOCK = 0.4;
/** Charging speed, tiles per second (calm, enraged): about three times a tank's. */
export const PLOW_SPEED: [number, number] = [7, 8.5];
/** The longest a charge can run (tiles), and the shortest lane worth charging down. */
export const PLOW_RUN = 15;
export const PLOW_MIN_LANE = 2.5;
/** Seconds dazed after it hits a wall head on (calm, enraged). */
export const PLOW_DAZE: [number, number] = [2.4, 1.7];
/** Half-angle of its blade (radians, round its hull's heading): shells hitting it there bounce back. */
export const PLOW_ARC = 0.95;
/** Radius of the trail it clears in the snow while it charges. */
export const PLOW_CLEAR = 1.15;
/** Colours: signal yellow, the black of the blade's stripes, the orange of its beacon. */
export const PLOW_YELLOW = 0xf2b705;
export const PLOW_BLACK = 0x22211f;
export const PLOW_BEACON = 0xff7a1a;

/** Flags bits of the snapshots: charging, dazed (older tabs ignore them; FLAG_CHARGING while it revs). */
export const FLAG_PLOW = 33554432;
export const FLAG_DAZED = 67108864;

/**
 * Its state: `phase` 0 driving (t: seconds before the next charge), 1 revving (t: seconds left, `dir` the lane), 2
 * charging down `dir` (`run`: tiles covered), 3 dazed (t: seconds left).
 */
export interface PlowState {
  phase: 0 | 1 | 2 | 3;
  t: number;
  dir: number;
  run: number;
  foe: number;
}

/** Is a hull of radius r at (x, y) against something it cannot plough through (walls, holes, the edge of the table…)? */
export function plowStops(tiles: ArrayLike<number>, x: number, y: number, r: number): boolean {
  for (let cy = Math.floor(y - r); cy <= Math.floor(y + r); cy++) {
    for (let cx = Math.floor(x - r); cx <= Math.floor(x + r); cx++) {
      const k = tileAt(tiles, cx, cy);
      if (!isSolidTank(k) || isFragile(k) || k === Tile.Domino) continue;
      const nx = Math.max(cx, Math.min(cx + 1, x)), ny = Math.max(cy, Math.min(cy + 1, y));
      if ((nx - x) ** 2 + (ny - y) ** 2 < r * r) return true;
    }
  }
  return false;
}

/** How far a charge from (x, y) straight down `dir` can run before something stops it (tiles, at most PLOW_RUN). */
export function plowLane(tiles: ArrayLike<number>, x: number, y: number, r: number, dir: number): number {
  const dx = Math.cos(dir), dy = Math.sin(dir);
  let d = 0;
  while (d < PLOW_RUN) {
    const nd = d + 0.25;
    if (plowStops(tiles, x + dx * nd, y + dy * nd, r)) break;
    d = nd;
  }
  return d;
}
