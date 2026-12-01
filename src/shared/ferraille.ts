// « Le Ferrailleur » (iteration 68): a toy scrap dealer's tank, rusty orange, a little crane on its back deck with a
// big electromagnet hanging from it. It has an eye for the mines the players lay: it drives over, its magnet lifts the
// mine off the floor before it can go off (« Clang ! »), and it carries it, dangling, toward the nearest hero, to set it
// down right under their nose (as its own mine: its friends never set it off, it ticks away as usual). While a mine
// hangs from its magnet, one shell is enough: the mine falls and goes off on the spot, on the Ferrailleur and on whoever
// stands around it. It ignores lit mines, remote ones (the « Détonateur ») and the ones it cannot see (in the sand or
// under the snow). A plain slow gun besides.

/** How close (centre to mine) its magnet reaches to lift a mine. */
export const SCRAP_GRAB = 0.9;
/** It only goes after mines at most this many cells away (steps of a tank). */
export const SCRAP_STEPS = 16;
/** It sets the mine down once a foe is this close (tiles), with nothing in between. */
export const SCRAP_DROP = 2.6;
/** …or after carrying it this many seconds, wherever it is. */
export const SCRAP_CARRY = 9;
/** Seconds after setting a mine down before it looks for the next one. */
export const SCRAP_REST = 2.5;
/** Seconds between two looks around for mines. */
export const SCRAP_LOOK = 0.5;
/** Fuse of the mine that falls from its magnet when it is hit: a short « clang » before the blast. */
export const SCRAP_FALL = 0.12;
/** Its colour (the bestiary, the floaters). */
export const SCRAP_COLOR = 0xc8662d;

/** The Ferrailleur's magnet: the mine it is after (id, 0: none), the blast radius of the mine it carries (0: none), seconds carrying it, seconds before it looks around. */
export interface CraneState {
  mine: number;
  held: number;
  t: number;
  look: number;
}
