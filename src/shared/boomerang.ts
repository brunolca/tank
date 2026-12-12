// « Le Boomerang » (iteration 89): a fifth cannon in the arsenal. Its gun throws a little wooden boomerang instead of a
// shell. The boomerang leaves a little to one side of the aim, swings round in an arc, crosses the aim line at its far
// end (where the mouse points, between BOOM_MIN and BOOM_MAX tiles; BOOM_REACH with a gamepad or a finger), then turns
// home and flies back to its tank, wherever it went meanwhile. Whatever it meets on the way out or back is hit like by a
// shell (it bounces once off a wall, it sets off mines, two shells cancel out) but it never hurts its own tank: back
// home, the tank catches it (« Rattrapé ! ») and may throw it again at once. Two boomerangs at a time.
// The AI (teammates, rivals, the heroes of the videos) throws it straight, out and back: it aims along straight lines.
import { BULLET_SPEED } from './constants';

/** The cannon's name in WEAPONS (its wire order is the fifth). */
export const BOOMERANG = 'boomerang';
/** Bullet field 5 gets this bit for a boomerang (older tabs see a plain shell). */
export const SHELL_BOOM = 64;
/** It leaves this far (radians) off the aim, and swings back across it at the far end of its flight. */
export const BOOM_SWING = 0.72;
/** How far its flight goes (tiles): where the mouse points, between these; this much with a gamepad or a finger. */
export const BOOM_MIN = 2.5;
export const BOOM_MAX = 9;
export const BOOM_REACH = 5.5;
/** How fast it turns home (rad/s, at least; quicker close to its tank so it never circles it). */
export const BOOM_HOME = 3.4;
/** Seconds before it drops if it never got home (its tank gone, say). */
export const BOOM_LIFE = 5;
/** Seconds after the throw before its own tank may catch it (it leaves from the turret). */
export const BOOM_SAFE = 0.35;
/** Colours: the varnished wood, the painted tips (the thrower's colour on the table). */
export const BOOM_WOOD = 0xc98a4b;
export const BOOM_TIP = 0xffb43d;

/** A boomerang in flight: age (s), turn rate on the way out (rad/s, 0: straight), seconds of the way out, homeward yet? */
export interface BoomState {
  age: number;
  turn: number;
  out: number;
  back: boolean;
}

/** The far end of the flight, clamped (undefined: the default reach). */
export function boomReach(d: number | undefined) {
  return d === undefined || !Number.isFinite(d) ? BOOM_REACH : Math.max(BOOM_MIN, Math.min(BOOM_MAX, d));
}

/**
 * The throw along `aim` towards a spot `reach` tiles away: the angle it leaves at, its turn rate on the way out, and how
 * long the way out lasts (`side` −1: the mirror arc, on the other side of the aim). `reach` is counted from the tank's centre, `from` tiles behind the throw. Curved: it leaves BOOM_SWING off the aim and turns at a steady rate, so that the arc crosses
 * the aim line exactly `reach` tiles out. Straight (the AI): along the aim, out to `reach`.
 */
export function boomThrow(aim: number, reach: number | undefined, curved: boolean, speed = BULLET_SPEED, from = 0, side = 1) {
  const d = Math.max(1, boomReach(reach) - from); // (from: it leaves the barrel's tip, that far ahead of the tank's centre)
  if (!curved) return { ang: aim, turn: 0, out: d / speed };
  const radius = d / (2 * Math.sin(BOOM_SWING));
  const rate = speed / radius;
  const k = side < 0 ? -1 : 1; // « Le Kangourou » (iteration 90): −1 swings out to the other side
  return { ang: aim + k * BOOM_SWING, turn: -k * rate, out: (2 * BOOM_SWING) / rate };
}
