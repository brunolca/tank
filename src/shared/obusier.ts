// « L’Obusier » (iteration 95): a sixth cannon in the arsenal. Its short, fat barrel points up at the sky and lobs a
// wooden cannonball in a high arc, over walls, pits and tanks alike, onto the spot the mouse points at (between OBUS_MIN
// and OBUS_MAX tiles; OBUS_REACH with a gamepad or a finger). It lands like the Mortier's (same blast, same rules:
// tanks in reach blow up, whoever they are, shells are swept away, mines go off, cork breaks, bridges fall), so a red
// ring warns everyone where it will fall, and enemies get out of the way. Two cannonballs in the air at a time, a slow
// reload, one mine. With a « Tir en éventail » crate, three cannonballs fall side by side.
import { H, W } from './constants';

/** The cannon's name in WEAPONS (its wire order is the sixth). */
export const OBUSIER = 'obusier';
/** How far it lobs (tiles from the tank's centre): where the mouse points, between these; this much with a gamepad or a finger. */
export const OBUS_MIN = 2.6;
export const OBUS_MAX = 9;
export const OBUS_REACH = 5.5;
/** Flight time (s): this much, plus OBUS_FLIGHT_PER per tile (a little quicker than the Mortier's). */
export const OBUS_FLIGHT = 0.62;
export const OBUS_FLIGHT_PER = 0.06;
/** With a « Tir en éventail » crate, two more cannonballs land this far on each side of the first (tiles). */
export const OBUS_FAN = 1.15;
/** The 8th field of a cannonball in the snapshot (`L`): a player's (its 9th field is then its tank's id). */
export const LOB_GUN = 2;

/** The reach of a lob, clamped (undefined: the default reach). */
export function obusReach(d: number | undefined) {
  return d === undefined || !Number.isFinite(d) ? OBUS_REACH : Math.max(OBUS_MIN, Math.min(OBUS_MAX, d));
}

/** Where a cannonball lobbed from (x, y) along `aim`, `d` tiles out, falls (kept on the table). */
export function obusSpot(x: number, y: number, aim: number, d: number | undefined) {
  const r = obusReach(d);
  return {
    x: Math.round(Math.max(0.6, Math.min(W - 0.6, x + Math.cos(aim) * r)) * 100) / 100,
    y: Math.round(Math.max(0.6, Math.min(H - 0.6, y + Math.sin(aim) * r)) * 100) / 100,
  };
}
