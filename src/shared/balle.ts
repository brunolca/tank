// « La Balle magique » (iteration 127): a tenth cannon in the arsenal. A rubber launcher with a striped ball
// waiting in a little net on the back deck. Each shot is a bouncy rubber ball at the shooter's colour, a bit slower
// than a shell, that goes by hops: it rolls BALL_FIRST tiles out of the barrel, then springs into the air, flies a
// leap like a shell off a ramp (over the low walls, the cork, the kegs, the tanks, the mines and the other shells: see
// tremplin.ts), lands, rolls BALL_GROUND tiles, springs again… BALL_HOPS times, then rolls a last BALL_LAST tiles and
// pops. Only on the ground does it hit anything: a tank, a mine, another shell. It bounces off the walls on the ground
// (and off whatever stands tall in the air) like a shell, BALL_BOUNCES times. Something tall in the way of the arc, or
// no floor to land on: it does not spring, it rolls on and tries again BALL_RETRY tiles further. Older tabs are handed a
// plain cannon (room.ts) and draw the balls as plain shells, hopping as off a ramp.

/** The cannon's name in WEAPONS (its wire order is the tenth). */
export const BALLE = 'balle';
/** Its speed (tiles/s): a bit slower than a shell (6.2), so the hops read. */
export const BALL_SPEED = 5.3;
/** How far it rolls out of the barrel before its first hop (tiles): point-blank still hits. */
export const BALL_FIRST = 1.3;
/** How far it rolls between two hops (tiles): the stretch where it can hit. */
export const BALL_GROUND = 1.05;
/** How many hops it makes. */
export const BALL_HOPS = 4;
/** How far it rolls after its last hop before it pops (tiles). */
export const BALL_LAST = 1.6;
/** It could not spring (tall in the way, no floor beyond): how much further it tries again (tiles). */
export const BALL_RETRY = 0.3;
/** Wall bounces on the ground (a rubber ball). */
export const BALL_BOUNCES = 2;
/** Bullet field 5 (flags) gets this bit for a rubber ball (older tabs draw a plain shell). */
export const SHELL_BALL = 1 << 24;
/** The ball's own colours: two stripes round the shooter's colour. */
export const BALL_STRIPES = [0xfff4d6, 0x2b2b2b] as const;

/** The ground distance before the next hop once a ball lands (after its last hop: before it pops). */
export function ballGap(hopsLeft: number) {
  return hopsLeft > 0 ? BALL_GROUND : BALL_LAST;
}
