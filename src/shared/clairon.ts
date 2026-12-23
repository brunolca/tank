// « Le Clairon » (iteration 111): a toy soldier of a tank, navy blue with golden braid, a red shako with a white plume on
// its turret and a brass bugle slung beside its gun. It is a poor shot (one slow shell), but it has sharp eyes: when it
// catches sight of a foe, it stops, raises its bugle (a moment to read it, FLAG_CHARGING) and sounds the charge.
// « Taratata ! »: for a few seconds every enemy of the table hurries (faster tracks, faster reloads, quicker trigger
// fingers) and heads for the foe it spotted, even those who could not see it. Silence it and the charge stops at once:
// the music breaks off in a sour « Couac ! » and the whole troop slows back down. Shoot it while it raises its bugle,
// and it never sounds at all.
import type { TankKind } from './constants';

export const BUGLER: TankKind = 'bugler';
/** Its map letter (handmade missions, the workshop). */
export const BUGLER_CHAR = '$';
/** Seconds before its first call, then between two calls (± 15 %). */
export const BUGLE_FIRST = 2.4;
export const BUGLE_EVERY = 11;
/** It only calls on a foe it can see, in a clear line, within this many tiles. */
export const BUGLE_SIGHT = 9;
/** Seconds it holds its bugle up before the call (it holds still meanwhile: the moment to shoot it). */
export const BUGLE_WARN = 0.9;
/** Seconds the charge lasts. */
export const BUGLE_RALLY = 6;
/** During the charge: tracks this much faster, reloads this much faster, makes up its mind this much faster. */
export const RALLY_SPEED = 1.3;
export const RALLY_FIRE = 1.8;
export const RALLY_REACT = 2.4;
/** Colours: its navy hull, its golden braid and bugle, the red of its shako. */
export const BUGLER_NAVY = 0x2b3f8f;
export const BUGLER_BRASS = 0xe8b830;
export const BUGLER_RED = 0xd8323c;

/** Its timer to the next call, and the call it is raising its bugle for (seconds left; the foe it spotted). */
export interface BugleState {
  t: number;
  warn: number;
  foe: number;
}
/** A tank under the charge: seconds left, and the Clairon who sounded it (silencing that one ends it). */
export interface ChargeState {
  t: number;
  by: number;
}
