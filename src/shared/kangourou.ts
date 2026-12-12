// « Le Kangourou » (iteration 90): a toy tank painted outback red, two tall ears on its turret, a long tail trailing
// behind and a pouch on its nose with a wooden boomerang peeking out. It hops as it drives. Its gun throws boomerangs
// (boomerang.ts), never shells, and always in a curve: it looks for an arc, swinging left or right of the straight line,
// that reaches a foe it can see without meeting a wall or a friend on the way out... so it hits round a corner, where a
// straight shot could not. The boomerang then comes home (it can hit on the way back too). Two in the air at most.
// Read its arcs: the boomerang leaves well to one side, and passes exactly where you stood when it was thrown.
import type { TankKind } from './constants';

export const KANGAROO: TankKind = 'kangaroo';
/** It only throws at a foe this far away at least (tiles: closer, the arc is too tight to dodge or to make sense). */
export const ROO_MIN = 2.6;
/** How many of its nearest foes it tries, each look. */
export const ROO_TRIES = 3;
/** The simulated step (s) of its arc check: fine enough not to skip through a wall corner. */
export const ROO_STEP = 1 / 30;
/** Seconds of rest after a throw, at least, on top of its gun's cooldown (it watches its boomerang fly). */
export const ROO_REST = 0.6;
/** Colours: the outback red of its hull, the cream inside of its ears and its belly, the dark tip of its nose. */
export const ROO_RED = 0xc4572e;
export const ROO_CREAM = 0xf2d9b8;
export const ROO_NOSE = 0x3a2418;
/** How high (tiles) and how often (hops per tile driven) it bounds along, on the screen only. */
export const ROO_HOP = 0.16;
export const ROO_STRIDE = 1.35;

/** The Kangourou at work: the side of its next curve (+1 or −1: it alternates), boomerangs thrown. */
export interface RooState {
  side: number;
  thrown: number;
}

/** A curved throw it found: the aim (radians), the side of the swing, how far (tiles), and at whom. */
export interface RooArc {
  aim: number;
  side: number;
  reach: number;
  foe: number;
}
