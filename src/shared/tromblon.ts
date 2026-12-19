// « Le Tromblon » (iteration 103): a seventh cannon in the arsenal. A short barrel that flares like a trumpet: each pull of
// the trigger sprays a fan of glass marbles that roll fast along the table, slow down and stop a few tiles out (they pop
// with a « tic »). Every marble is a shell (it bounces once, blows up a tank, cancels a shell it meets, sets a mine off),
// so up close it is fearsome and from afar it is nothing. One spray at a time (the next one waits until every marble of
// the last one has stopped), two mines. A volley hurts a tank that takes several hits (a boss, a Piñata…) only once.
// With a « Tir en éventail » crate, the fan opens wider and two more marbles fly.

/** The cannon's name in WEAPONS (its wire order is the seventh). */
export const TROMBLON = 'tromblon';
/** Marbles in one spray (MARBLES_FAN more with a « Tir en éventail » crate). */
export const MARBLES = 5;
export const MARBLES_FAN = 2;
/** Half the opening of the fan (radians), and with a « Tir en éventail » crate. */
export const MARBLE_SPREAD = 0.3;
export const MARBLE_SPREAD_FAN = 0.46;
/** Their speed out of the barrel (tiles/s); they slow down by this much per second (exponential drag). */
export const MARBLE_SPEED = 8.4;
export const MARBLE_DRAG = 1.3;
/** Seconds a marble rolls before it stops and pops (about MARBLE_REACH tiles out). */
export const MARBLE_LIFE = 0.85;
export const MARBLE_REACH = (MARBLE_SPEED * (1 - Math.exp(-MARBLE_DRAG * MARBLE_LIFE))) / MARBLE_DRAG;
/** Bullet field 5 (flags) gets this bit for a marble (older tabs draw a plain shell). */
export const SHELL_MARBLE = 256;

/** The angles of the marbles of one spray, round `aim`. */
export function marbleAngles(aim: number, fan: boolean): number[] {
  const n = MARBLES + (fan ? MARBLES_FAN : 0), half = fan ? MARBLE_SPREAD_FAN : MARBLE_SPREAD;
  const out: number[] = [];
  for (let i = 0; i < n; i++) out.push(aim - half + (2 * half * i) / (n - 1));
  return out;
}

/** A marble's speed `age` seconds after it left the barrel. */
export function marbleSpeed(age: number) {
  return MARBLE_SPEED * Math.exp(-MARBLE_DRAG * age);
}
