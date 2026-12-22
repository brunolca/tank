// « Le Parapluie » (iteration 110): a bonus crate. For a few seconds the tank that grabs it holds a big striped umbrella
// open in front of its turret. A shell that strikes the canopy (within UMBRELLA_ARC of where the turret points) bounces
// off it, a little faster, with one more bounce for a foe's, and it is now the holder's shell: turn the umbrella toward
// the shot and send it back where it came from. From the side or from behind, the umbrella does not help at all.

/** Half the angle the open canopy covers, around the turret (radians): a little more than a quarter turn in all. */
export const UMBRELLA_ARC = 1.05;
/** A shell sent back by the canopy flies this much faster (up to UMBRELLA_MAX_SPEED tiles per second). */
export const UMBRELLA_SPEED = 1.2;
export const UMBRELLA_MAX_SPEED = 12;
/** And a foe's shell gets this many more bounces (up to 4 in all): the return trip can go round a corner. */
export const UMBRELLA_BOUNCE = 1;
/** The shouts that pop up when a shell bounces off the canopy. */
export const BROLLY_SHOUTS = ['Ploc !', 'Flop !', 'Retour !', 'À l’abri !', 'Pas de pluie !'];
