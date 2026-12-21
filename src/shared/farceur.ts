// « Le Farceur » (iteration 108): a toy tank painted aubergine with yellow harlequin diamonds, a collar of red and yellow
// points round its turret and a two-horned jester's cap with little golden bells. It never lays mines: every few seconds
// it leaves behind a « boîte à surprise », a box that looks just like a bonus crate (same wood, same picture, same halo).
// A foe that drives into it springs the trap: the lid flies off, a head on a spring pops out (« Surprise ! ») and the box
// goes off like a mine a moment later. A shell sets it off from afar (its blast is the shooter's). The tell: a real crate
// spins smoothly and sparkles; a surprise box never sparkles, and now and then it shivers, as if something inside were
// waiting. Its boxes wait a long time, then fizzle out with a sad little « pfff ».
import type { TankKind } from './constants';

export const JESTER: TankKind = 'jester';
/** Its map letter (handmade missions, the workshop). */
export const JESTER_CHAR = 'z';
/** Seconds before its first box, then between two boxes (± 20 %). */
export const BOX_FIRST = 2.2;
export const BOX_EVERY = 4.2;
/** Boxes of one Farceur on the table at once. */
export const BOX_MAX = 3;
/** It leaves no box with a foe closer than this (tiles), nor this close to another box, mine or crate. */
export const BOX_SHY = 1.8;
export const BOX_GAP = 1.1;
/** A box is armed after this long (s), and a foe whose hull comes within this of its centre springs it. */
export const BOX_ARM = 0.6;
export const BOX_R = 0.3;
/** Seconds between the spring and the blast (time to read « Surprise ! », not to get away). */
export const BOX_SPRING = 0.42;
/** Seconds a box waits before fizzling out, harmless. */
export const BOX_LIFE = 32;
/** What a box pretends to be: the plain crates (indices in BONUS_KINDS: shield, bounce, turbo, fan). */
export const BOX_LOOKS = [0, 1, 2, 3];
/** Colours: its aubergine hull, its yellow diamonds, the red of its collar. */
export const JESTER_PLUM = 0x7a2a5e;
export const JESTER_GOLD = 0xffd23f;
export const JESTER_RED = 0xe8413c;

/** Its timer to the next box. */
export interface JesterState {
  t: number;
}
