// « Le Hérisson » (iteration 99): a toy tank painted biscuit, its back bristling with dark wooden spines tipped with
// cream, a little black snout at the front of its turret. It takes two hits. At the first one (a shell, a blast), it
// rolls itself up into a spiny ball (« Roulé en boule ! ») and, for a few seconds, nothing hurts it: shells glance off
// its spines and fly back the other way (now its own shells), blasts do not touch it, and it rolls fast at the one who
// hit it (or its nearest foe), bouncing off the walls like a ball. A foe it rolls into sees stars for a moment. Then it
// unrolls, stripped of its spines (a single hit finishes it), until they grow back a few seconds later: strike while
// it is bare. Its plain gun fires one shell with one bounce.
import type { TankKind } from './constants';

export const HEDGEHOG: TankKind = 'hedgehog';
/** Seconds it stays rolled up (FLAG_CHARGING meanwhile: no shell, no blast hurts it). */
export const HOG_CURL = 3.2;
/** Its rolling speed (tiles/s); it slows down over the last HOG_BRAKE seconds. */
export const HOG_ROLL = 4.4;
export const HOG_BRAKE = 0.7;
/** Seconds a foe it rolls into sees stars (frozen on the spot, as after a spinning top). */
export const HOG_DAZE = 1.3;
/** How far it knocks that foe aside (tiles). */
export const HOG_KNOCK = 0.35;
/** Seconds after it unrolls before its spines grow back (its second hit point). */
export const HOG_REGROW = 8;
/** Colours: the biscuit of its hull, the dark wood of its spines and their cream tips, its snout. */
export const HOG_BISCUIT = 0xcfae7f;
export const HOG_SPINE = 0x5a3f2c;
export const HOG_TIP = 0xf4e6c8;
export const HOG_SNOUT = 0x1e1612;

/** curl > 0 while rolled up (seconds left), dir its rolling heading; grow > 0: seconds before the spines grow back; hit: the foes it already dazed this roll. */
export interface HogState {
  curl: number;
  dir: number;
  grow: number;
  hit: number[];
}

/** Reflect a heading off a surface of normal (nx, ny) (unit), when moving into it. */
export function bounceHeading(dir: number, nx: number, ny: number): number {
  let vx = Math.cos(dir), vy = Math.sin(dir);
  const dot = vx * nx + vy * ny;
  if (dot < 0) { vx -= 2 * dot * nx; vy -= 2 * dot * ny; }
  return Math.atan2(vy, vx);
}
