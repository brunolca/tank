// « Le Scarabée » (iteration 94): a toy beetle-tank painted ochre, a shiny dark wing case on its back, two antennae and
// two big mandibles at the front. Every few seconds it digs itself in, goes under the table (a bump of sand slides along
// where it goes: nothing touches it down there, no shell, no mine) and comes out further on, behind its prey's gun if it
// can, where it can see it. Then it fires at once. Watch the bump: where it stops, the sand bulges… that is where it
// comes out. While it digs in, and once out, it is an ordinary tank: one shell is enough.
import type { TankKind } from './constants';

export const SCARAB: TankKind = 'scarab';
/** Seconds on the surface before its first dive, then between two dives (a random pick in the range). */
export const SCARAB_FIRST = 2.4;
export const SCARAB_EVERY: [number, number] = [3.6, 5.2];
/** Seconds digging itself in (it holds still, the sand flies: it can still be hit). */
export const SCARAB_DIVE = 0.55;
/** Most seconds under the table (the trip to its spot, and a little slack), and its speed down there (tiles a second,
 * straight under walls and holes). */
export const SCARAB_UNDER = 5;
export const SCARAB_SPEED = 4;
/** Seconds the sand bulges where it is about to come out (still out of reach). */
export const SCARAB_RISE = 0.6;
/** Its gun is ready this soon once out (s). */
export const SCARAB_AMBUSH = 0.3;
/** How far from its prey it likes to come out (tiles, tried in this order). */
export const SCARAB_RINGS = [3.2, 2.6, 4];
/** It only dives with a foe at least this far (closer, it just fights). */
export const SCARAB_NEAR = 2.2;
/** Colours: the ochre of its hull, the dark shiny wing case, the antennae and mandibles. */
export const SCARAB_OCHRE = 0xd09a2a;
export const SCARAB_CASE = 0x3b2a4a;
export const SCARAB_HORN = 0x2a1d12;

/** Phase: 0 on the surface (t: next dive), 1 digging in, 2 under the table (going to tx, ty), 3 about to come out at tx, ty. */
export interface ScarabState {
  phase: 0 | 1 | 2 | 3;
  t: number;
  tx: number;
  ty: number;
  foe: number;
}
