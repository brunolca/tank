// « Les haies » (iteration 85): thick box hedges, cut square like in a toy garden. A tank drives into a hedge and hides
// inside: the foes' AI only makes it out within HEDGE_SIGHT, or for a moment after it fires (its muzzle flash). A shell
// entering a hedge from outside is swallowed in a burst of leaves, and trims the hedge down to a low stump (HedgeCut):
// shells fly over a stump and nobody hides in it, until it grows back HEDGE_REGROW seconds later. A heavy shell and a
// bowling ball trim it and go on; a blast (mine, lightning, mortar) trims every hedge around it. A shell fired from inside
// a hedge leaves its own cell freely, but the next hedge cell on its way swallows it: hide on the edge to shoot out.
import { H, Tile, W } from './constants';

export const HEDGE_CHAR = ';';
/** Seconds a trimmed hedge takes to grow back. */
export const HEDGE_REGROW = 12;
/** Below this distance (tiles, centre to centre) a foe still makes out a tank hiding in a hedge. */
export const HEDGE_SIGHT = 1.7;

/** A hedge cell, whole or trimmed. */
export const isHedgeCell = (t: number) => t === Tile.Hedge || t === Tile.HedgeCut;

/** The cell index under a point, -1 off the table. */
export function cellOf(x: number, y: number): number {
  const cx = Math.floor(x), cy = Math.floor(y);
  return cx < 0 || cy < 0 || cx >= W || cy >= H ? -1 : cy * W + cx;
}

/** Is the point inside a whole hedge (hidden)? */
export function inHedge(tiles: ArrayLike<number>, x: number, y: number): boolean {
  const c = cellOf(x, y);
  return c >= 0 && tiles[c] === Tile.Hedge;
}
