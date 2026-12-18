// « La glace qui craque » (iteration 101): the frozen ponds of the table are thin. A blast (a mine, a cannonball of the
// Mortier or of the Obusier, a lightning strike) cracks the ice slabs around it: a white star of cracks shows on them.
// A second blast on a cracked slab breaks it: the slab sinks, « Plouf ! », and the cell becomes a hole of icy water (it
// stops tanks like any pit, shells fly over it). A cracked slab also creaks under the tracks: a tank that lingers on it
// (CREAK_AT seconds, all tanks together) makes it groan, and at BREAK_AT it gives way, with whoever stands on it. Keep
// moving over the cracks… or lure the foes onto them. The Givré's frost is too thin to crack: only the map's own ice does.

/** How far from a blast of radius R the slabs crack (tiles, from the middle of each slab). */
export const crackReach = (R: number) => R * 0.72 + 0.2;
/** Seconds of weight (summed over every tank on it) before a cracked slab groans, then gives way. */
export const CREAK_AT = 1.1;
export const BREAK_AT = 2.3;
/** A big hull (a boss) weighs this much more than a plain tank. */
export const HEAVY_HULL = 2;
/** Stages sent with the 'ice' event (and in the level message for a late arrival). */
export const ICE_CRACKED = 1;
export const ICE_CREAKING = 2;
export const ICE_BROKEN = 3;
