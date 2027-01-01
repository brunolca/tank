// « Le Jongleur » (iteration 128): a toy tank painted in harlequin diamonds (red, gold and blue), a white ruff round its
// turret, and three wooden juggling balls forever circling over its head. It never fires a shell from its barrel: it
// juggles.
// - Its balls orbit round it at JUG_ORBIT tiles, one turn every two seconds or so, up in the air: they fly over the walls,
//   the mines and the holes, but a tank they brush is knocked out, and a shell that meets one pops with it. Its juggling
//   is a shield and a fence: shells fired straight at it are often caught on the way, and a tank that comes too close
//   gets one in the turret.
// - When it has a shot, it waits for a ball to come round in front of its barrel, and throws it: the ball flies on like
//   a shell (one bounce). Tossing a new ball up takes JUG_TOSS seconds, and a thrown ball still flying keeps its place
//   free (JUG_MAX balls at most, up or flying): count the balls over its head! With none left, it is bare.
// - A ball of its own that comes back to it is caught (« Rattrapé ! ») and goes back into the juggling.
// - « Le Prisme », the sequel (iteration 128, sim.ts): a mirror now splits a whole beam of the Prisme too, like a wall.
// Older tabs draw the Jongleur as a plain grey tank (room.ts) and its balls as plain white shells.
import type { TankKind } from './constants';

export const JUGGLER: TankKind = 'juggler';
/** Its map letter (handmade missions, the workshop): an apostrophe, like a ball tossed in the air. */
export const JUGGLER_CHAR = "'";
/** Balls it juggles at most. */
export const JUG_MAX = 3;
/** Radius of their circle round its centre (tiles; a tank is 0.36). */
export const JUG_ORBIT = 0.74;
/** How fast they go round (radians per second). */
export const JUG_SPIN = 3.4;
/** Seconds to toss a new ball up into a free place in the circle (after a throw, or at the start). */
export const JUG_TOSS = 1.5;
export const JUG_FIRST = 0.4;
/** It throws a ball when one comes within this angle of its barrel (radians, more than a tick's turn). */
export const JUG_WINDOW = 0.1;
/** Seconds it waits, at most, for a ball to come round in front of its barrel before giving the throw up. */
export const JUG_WAIT = 1.6;
/** Speed of a thrown ball (tiles/s, a shell flies at 6.2). */
export const JUG_SPEED = 5.6;
/** « La Jonglerie » (iteration 129): the bonus crate. Its balls go up one after the other this fast at the start, and a
 * lost one (it popped a shell, it knocked a foe out) is tossed back up after JUG_BONUS_TOSS seconds, while the bonus lasts. */
export const JUG_BONUS_FIRST = 0.22;
export const JUG_BONUS_TOSS = 2.6;
/** Bullet.jug: a ball still juggled (in the circle), or a thrown one (a shell like any other, that it catches back). */
export const JUG_UP = 1;
export const JUG_THROWN = 2;
/** Bullet field 5 gets this bit for a ball of the Jongleur, and this one too while it is juggled (older tabs draw white shells). */
export const SHELL_JUGGLE = 1 << 25;
export const SHELL_JUG_UP = 1 << 26;
/** What the client reads in the flags: JUG_UP, JUG_THROWN, or undefined for any other shell. */
export function jugOf(flags: number): number | undefined {
  return flags & SHELL_JUGGLE ? (flags & SHELL_JUG_UP ? JUG_UP : JUG_THROWN) : undefined;
}
/** What a 'juggle' event tells (x, y, what, tankId). */
export const JUG_TOSSED = 0; // a new ball goes up into the circle
export const JUG_THROW = 1; // a ball is thrown at a foe
export const JUG_CAUGHT = 2; // a thrown ball comes home and is caught back
export const JUG_DROP = 3; // the Jongleur is out: its balls drop to the floor

/** The angle of place `slot` in the circle when the first place is at `ph`. */
export function jugAngle(ph: number, slot: number): number {
  return ph + (slot * Math.PI * 2) / JUG_MAX;
}

/** Colours: the harlequin diamonds, the ruff, the three balls (by place). */
export const JUG_RED = 0xd8343c;
export const JUG_GOLD = 0xf2b632;
export const JUG_BLUE = 0x2f6fd6;
export const JUG_RUFF = 0xfbf6ea;
export const JUG_BALLS = [JUG_RED, JUG_GOLD, JUG_BLUE];
