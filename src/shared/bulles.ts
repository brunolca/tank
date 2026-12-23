// « Le Lance-bulles » (iteration 112): an eighth cannon in the arsenal. A wide nozzle and a little tub of soapy water on
// the back deck: each pull of the trigger blows a big soap bubble that floats slowly across the table, wobbles, drifts
// with the wind and bounces softly off the walls (twice) before it bursts by itself. A bubble never blows a tank up:
// it swallows it. A foe caught in a bubble floats for BUBBLE_TRAP seconds, unable to drive, aim or shoot… and a second
// bubble (or any shell, or a mine) on a tank already in one pops it for good. Bubbles float over the mines, pass through
// the blower's own side, and a shell that meets one bursts it and flies on. Bosses and the big ones are too heavy: the
// bubble bursts on them and hurts like a shell. Older tabs are handed a plain cannon (room.ts) and draw a frozen tank as an ice cube.

/** The cannon's name in WEAPONS (its wire order is the eighth). */
export const BULLES = 'bulles';
/** Its speed (tiles/s): slow, far slower than a shell (6.2). */
export const BUBBLE_SPEED = 3.1;
/** Seconds a bubble floats before it bursts by itself, and the bounces it makes off the walls. */
export const BUBBLE_LIFE = 3.6;
export const BUBBLE_BOUNCES = 2;
/** Its radius against tanks (a bubble is big: easier to land than a shell) and against other shells. */
export const BUBBLE_R = 0.24;
/** Seconds a tank floats in a bubble (nothing but a second hit gets it out sooner). */
export const BUBBLE_TRAP = 2.4;
/** How far it wobbles off its line (tiles, either side). */
export const BUBBLE_WOBBLE = 0.16;
/** Bullet field 5 (flags) gets this bit for a bubble (older tabs draw a plain shell). */
export const SHELL_BUBBLE = 1024;
/** Tank flag, with FLAG_FROZEN: floating in a soap bubble (older tabs draw an ice cube). */
export const FLAG_BUBBLE = 1073741824;
/** Soapy colours the client tints the bubbles with (the blower's colour rides on top). */
export const BUBBLE_TINT = 0xbfeaff;

/** The sideways sway of a bubble `age` seconds out (a slow figure that never adds up: it wobbles about its line). */
export function bubbleSway(age: number, id: number) {
  return Math.sin(age * 5.2 + id * 1.7) * BUBBLE_WOBBLE;
}
