// « Le Castor » (iteration 83): a chestnut toy tank with two big orange teeth at the front of its hull and a flat,
// criss-crossed tail behind. Cork is wood to it: where its way goes through a cork block, it does not go round, it
// drives up to it, holds still and gnaws it away in BEAVER_GNAW seconds (the block shakes and sheds shavings, « Crr
// crr… Crac ! »). Hiding behind cork is no longer safe: the Castor eats your cover, and the Maçon's walls too. While
// it gnaws it holds still and holds its fire: the moment to strike. Real walls, tall walls, snowmen and dominoes are
// not for its teeth. It fires plain shells (one bounce) the rest of the time.

/** Seconds to gnaw a cork block away. */
export const BEAVER_GNAW = 1.5;
/** Seconds after a block before it will start on the next one (it swallows its shavings). */
export const BEAVER_REST = 0.5;
/** It starts on a block when the block's centre is this close to its own (tiles): right against it. */
export const BEAVER_REACH = 1.2;
/** Colours: the orange of its teeth, the dark leather of its tail, the pale wood of the shavings. */
export const BEAVER_TOOTH = 0xf0a23a;
export const BEAVER_TAIL = 0x3b2a20;
export const SHAVING = 0xe9c48c;

/** The Castor at work: the cell it gnaws (-1 when none) and the seconds left on it, or before the next one. */
export interface GnawState {
  cell: number;
  t: number;
  rest: number;
}
