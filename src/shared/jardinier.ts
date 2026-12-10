// « Le Jardinier » (iteration 86): a fir-green toy tank with a big pair of garden shears on its nose and a terracotta pot
// on its back, a little box shrub growing in it. It knows the hedges (haie.ts) better than anyone:
// - it plants them: every GARDEN_EVERY seconds, the cell it has just driven out of sprouts a hedge (a low stump that
//   grows whole in GARDEN_SPROUT seconds), on bare floor only and never under a tank, a mine, a crate or a shell. Its
//   trail is a hedgerow: cover for its friends, a wall of leaves that swallows your shells;
// - it trims them: a foe hiding in a whole hedge within SHEAR_REACH does not fool it. It stops, turns to the hedge and
//   « Clic clac ! », SHEAR_TIME later, the hedge (and the whole hedges right around it) are trimmed down to stumps:
//   the hidden tank is out in the open. Meanwhile it holds still and holds its fire: the moment to strike.
// It fires plain shells (one bounce) the rest of the time.
import type { TankKind } from './constants';

export const GARDENER: TankKind = 'gardener';
/** Seconds before its first sapling, then between two (min, max). */
export const GARDEN_FIRST = 1.5;
export const GARDEN_EVERY: [number, number] = [2.6, 3.8];
/** At most this many of its hedges stand on the table at once (whole or trimmed). */
export const GARDEN_MAX = 9;
/** Seconds a sapling takes to grow into a whole hedge. */
export const GARDEN_SPROUT = 1.6;
/** It makes out a foe hiding in a whole hedge this close (tiles, centre to centre). */
export const SHEAR_REACH = 3.4;
/** Seconds it holds the shears open before they snap shut. */
export const SHEAR_TIME = 0.8;
/** Seconds before it trims again. */
export const SHEAR_COOL = 3;
/** Colours: the steel of the blades, the red of their handles, the terracotta of the pot. */
export const SHEAR_BLADE = 0xd5dde2;
export const SHEAR_HANDLE = 0xd8452f;
export const GARDEN_POT = 0xc4643c;
export const GARDEN_GREEN = 0x1f5e3d;

/** The Jardinier at work: next sapling, the cells of its hedges, the cell it stands in and the last one it left, its shears. */
export interface GardenState {
  t: number;
  cells: number[];
  last: number;
  back: number;
  cool: number;
  snip: number;
  cell: number;
}
