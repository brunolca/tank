// « Le Bonhomme » (iteration 105): a toy tank painted snow white with a touch of blue, a red knitted scarf round its
// turret, a carrot for a nose and a little black top hat. It hides inside a snowman: two balls of snow, a hat, twigs for
// arms, standing still among the real ones. Disguised, it neither drives nor fires, and its snow swallows the first
// shell (or blast) that reaches it: it bursts out (« Coucou ! ») instead of dying. It also bursts out when a foe comes
// close by, its gun already loaded: an ambush. Out, it is an ordinary quick tank (one hit is enough). Once nobody is
// near any more, it stops and packs a new snowman round itself (it can be hit meanwhile), wherever it stands now:
// keep an eye on where it hides. The tell: a real snowman never breathes, a Bonhomme puffs a little cloud of steam.
import type { TankKind } from './constants';

export const BONHOMME: TankKind = 'bonhomme';
/** Its map letter (handmade missions, the workshop). */
export const BONHOMME_CHAR = 'l';
/** A foe this close (tiles), in sight, makes it burst out. */
export const BH_WAKE = 2.7;
/** Its gun is ready this soon once out (s): it fires almost at once. */
export const BH_AMBUSH = 0.3;
/** Seconds out before it thinks of hiding again, and no foe within this many tiles for it to start. */
export const BH_OUT = 6;
export const BH_CALM = 4.6;
/** Seconds to pack a new snowman round itself (it holds still, and one hit is still enough meanwhile). */
export const BH_BUILD = 1.6;
/** Seconds once hidden again before a foe nearby can make it burst out (time for its snow to set). */
export const BH_SET = 0.6;
/** Colours: its snowy hull, its scarf, its carrot nose. */
export const BH_SNOW = 0xdbe8f4;
export const BH_SCARF = 0x2e9e6a;
export const BH_CARROT = 0xff8a2a;

/** phase 0: disguised as a snowman (t: seconds before its snow is set), 1: out and fighting (t: seconds out), 2: packing its snow (t: seconds left). */
export interface SnowguyState {
  phase: 0 | 1 | 2;
  t: number;
}
