// « La Patineuse » (iteration 97): a toy tank painted raspberry, two silver skate blades under its hull, a little
// pompom hat on its turret and a long striped scarf flying behind. It never drives: it skates. Everywhere on the table,
// wood or sand, it keeps its momentum like a tank on the ice, drifts round corners and glides on when it lets go, and
// carves pale arabesques into the floor. Every few seconds it stops dead, spins on the spot (a pirouette: its scarf
// whirls, « Pirouette ! ») and, at the end of the spin, throws a star of six slow shells all around it, one of them aimed
// at its nearest foe. Watch it brake and turn: that is the moment to get out of line with it, or to shoot it, since it
// holds still while it spins. Its plain gun fires one shell with one bounce.
import type { TankKind } from './constants';

export const SKATER: TankKind = 'skater';
/** How fast its speed bends toward where it steers (1/s): a little more grip than a tank on the ice (ICE_GRIP 1.7). */
export const SKATE_GRIP = 2.3;
/** Seconds before its first pirouette, then between two (a random pick in the range). */
export const SKATE_FIRST = 3;
export const SKATE_EVERY: [number, number] = [4.6, 6.4];
/** Seconds it spins on the spot before the star flies (flag FLAG_CHARGING meanwhile: it holds still, it can be hit). */
export const SKATE_SPIN = 1.0;
/** Shells in its star, and their speed (× a plain shell's). They never bounce. */
export const SKATE_STAR = 6;
export const SKATE_STAR_SPEED = 0.82;
/** It only spins with a foe in sight closer than this (tiles). */
export const SKATE_REACH = 9;
/** A spoke of the star is left out when a friend stands this close to its line (tiles), within SKATE_FRIEND_RANGE. */
export const SKATE_FRIEND = 0.75;
export const SKATE_FRIEND_RANGE = 7;
/** Colours: the raspberry of its hull, the cream and raspberry stripes of its scarf, the silver of its blades. */
export const SKATE_PINK = 0xc2185b;
export const SKATE_CREAM = 0xfbeedb;
export const SKATE_SILVER = 0xdfe6ee;

/** t: seconds before its next pirouette; spin > 0 while it spins (seconds left); foe: the tank its star aims at. */
export interface SkateState {
  t: number;
  spin: number;
  foe: number;
}

/** The angles of a star of n spokes, one of them along `aim`. */
export function starAngles(aim: number, n = SKATE_STAR): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) out.push(aim + (i * Math.PI * 2) / n);
  return out;
}
