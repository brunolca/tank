// « Le Plieur » (iteration 122): a toy tank in bright origami orange, a stack of coloured sheets on its back deck and a
// little launching ramp on its turret. It never fires a shell: it folds paper planes. When a foe is within FOLD_SIGHT
// (no clear line needed: a plane flies round corners), it stops and folds one (FOLD_WARN seconds, the sheet turning
// into a plane on its ramp), then launches it at that foe. Its plane, folded in orange paper, glides slower than yours
// and turns less sharply, but it chases its prey wherever it goes, for FOLD_LIFE seconds: lure it into a wall (it
// crumples, as yours do), shoot it down (a shell meets it like any other), or outrun it until it lands. At most
// FOLD_MAX of its planes fly at once. Its prey sees a red ring under its tank while a plane is after it.
// Older tabs draw the Plieur as a plain grey tank (room.ts) and its planes as paper planes (they know SHELL_PLANE).
import type { TankKind } from './constants';

export const FOLDER: TankKind = 'folder';
/** Its map letter (handmade missions, the workshop). */
export const FOLD_CHAR = '?';
/** Seconds before its first plane (± a little), then between two planes. */
export const FOLD_FIRST = 2.2;
export const FOLD_EVERY = 4.4;
/** It folds a plane for a foe within so many tiles (in sight at night, no clear line needed). */
export const FOLD_SIGHT = 11;
/** Seconds it folds before the launch (it holds still: the moment to shoot it). */
export const FOLD_WARN = 0.85;
/** Its planes in flight at once, at most. */
export const FOLD_MAX = 2;
/** Its planes: speed (tiles/s, a player's glide at 4.6), turn rate (radians per second, a player's at 2.9), seconds in the air. */
export const FOLD_SPEED = 3.4;
export const FOLD_TURN = 1.7;
export const FOLD_LIFE = 6;
/** Bullet field 5 (flags) gets this bit for one of its planes, with SHELL_PLANE (older tabs draw a white plane). */
export const SHELL_FOLD = 4096;
/** What a 'fold' event tells: it starts folding (angle: toward its prey), it launches (n: the prey's tank id), shot while folding. */
export const FOLD_START = 0;
export const FOLD_LAUNCH = 1;
export const FOLD_CUT = 2;
/** Colours: its orange hull, the paper of its planes, their red wing tips, the sheets of its stack. */
export const FOLD_ORANGE = 0xf26b1d;
export const FOLD_PAPER = 0xff9a3c;
export const FOLD_TIP = 0xc8281e;
export const FOLD_SHEETS = [0xff9a3c, 0x3fb6e8, 0xffd23f, 0x7ed957, 0xff6f9c];

/** Its timer to the next plane, the folding (seconds left, the prey, the angle toward it). */
export interface FoldState {
  t: number;
  warn: number;
  foe: number;
  ang: number;
}

export function newFold(): FoldState {
  return { t: FOLD_FIRST + Math.random() * 0.8, warn: 0, foe: 0, ang: 0 };
}
