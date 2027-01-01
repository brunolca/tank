// « La Tortue » (iteration 130): a slow toy tank painted moss green under a big domed shell of dark wooden scutes, a
// little head with two black eyes at the front and four stubby feet at the corners. When a shell is about to reach it
// (any shell but its own), it pulls in its head, its feet and its gun, « Toc ! », and sits still under its dome for a
// moment: shells glance off the round shell and fly back the other way (now its own shells). Then it pokes its head out
// again, and for a short while it cannot hide (a green ring on the floor blinks): strike then. A heavy shell pierces the
// dome. A blast (a mine, a keg, a cannonball) does not hurt it while it hides: it throws it onto its back, feet waving,
// and there it is helpless (it cannot move, fire nor hide) until it rights itself: one shot finishes it.
import type { TankKind } from './constants';

export const TURTLE: TankKind = 'turtle';
/** How far ahead (seconds of flight) it sees a shell coming: one that will pass within its reach sooner makes it hide. */
export const TURTLE_SENSE = 0.34;
/** The margin beyond its hull and the shell's radius that still counts as « coming at it » (tiles). */
export const TURTLE_MARGIN = 0.14;
/** Seconds it stays in its shell (no move, no shot; shells glance off it). */
export const TURTLE_HIDE = 1.5;
/** Seconds after it pokes its head out before it can hide again (FLAG_CHARGING meanwhile: the moment to strike). */
export const TURTLE_READY = 1.1;
/** Seconds it lies on its back after a blast caught it in its shell (helpless: one shot finishes it). */
export const TURTLE_FLIP = 4;
/** Kind-specific flag bits: in its shell, and on its back. */
export const FLAG_SHELLED = 33554432;
export const FLAG_FLIPPED = 67108864;
/** Colours: the moss of its hull, the dark wood of its scutes and their light rims, its skin. */
export const TURTLE_MOSS = 0x5f8a3a;
export const TURTLE_SCUTE = 0x5e4124;
export const TURTLE_RIM = 0xc9a45c;
export const TURTLE_SKIN = 0x9cbf6a;

/** hide > 0: seconds left in its shell; ready > 0: seconds before it can hide again; flip > 0: seconds left on its back. */
export interface TurtleState {
  hide: number;
  ready: number;
  flip: number;
}

/**
 * Will a shell at (bx, by), flying (vx, vy), pass within `reach` of (x, y) in the next `ahead` seconds? (Straight
 * flight: a wall in the way only makes a false alarm, which is harmless.)
 */
export function shellComing(x: number, y: number, bx: number, by: number, vx: number, vy: number, reach: number, ahead = TURTLE_SENSE): boolean {
  const dx = x - bx, dy = y - by;
  const v2 = vx * vx + vy * vy;
  if (v2 < 1e-6) return false;
  if (dx * dx + dy * dy < reach * reach) return true;
  const tc = (dx * vx + dy * vy) / v2;
  if (tc <= 0 || tc > ahead) return false;
  const cx = bx + vx * tc - x, cy = by + vy * tc - y;
  return cx * cx + cy * cy < reach * reach;
}
