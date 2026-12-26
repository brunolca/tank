// « Les tonneaux » (iteration 118): wooden powder kegs, toy barrels hooped in brass with a red band and a little fuse on
// the lid. A keg stops tanks and shells like a wall. A shell that hits it is swallowed and lights the fuse: KEG_FUSE
// seconds later, « Badaboum ! », the keg bursts like a big mine (KEG_BLAST): it knocks out the tanks around it, sets off
// the mines, blows away cork and snowmen, knocks dominoes over, and lights every other keg within reach, a little later
// (KEG_CHAIN): a row of kegs goes off one after the other. A mine, the lightning, a cannonball or the Foreur's burst light
// it too. Burst, the cell is floor for good. The blast belongs to whoever lit the first keg of the chain.
import { H, Tile, W } from './constants';

export const KEG_CHAR = '0';
/** Seconds between the shell hitting the keg and the burst (the fuse sparkles meanwhile). */
export const KEG_FUSE = 0.55;
/** Seconds before a keg lit by another keg's (or a mine's) blast bursts in turn. */
export const KEG_CHAIN = 0.22;
/** Radius of its burst (a mine's is 1.55). */
export const KEG_BLAST = 1.75;
/** Reach of a blast on kegs: a keg whose centre lies within the blast radius plus this goes off (a keg's blast reaches its neighbours, diagonals included, not the next but one). */
export const KEG_REACH = 0.2;

/** Index of the cell (cx, cy), -1 off the table. */
export function kegCell(cx: number, cy: number): number {
  return cx < 0 || cy < 0 || cx >= W || cy >= H ? -1 : cy * W + cx;
}

/** The keg cells of a map. */
export function kegCells(tiles: ArrayLike<number>): number[] {
  const out: number[] = [];
  for (let i = 0; i < tiles.length; i++) if (tiles[i] === Tile.Keg) out.push(i);
  return out;
}
