// « Le Quilleur » (iteration 77): a toy bowling tank, cherry red with a white skittle on its turret and two spare balls
// on its back. Every BOWL_EVERY seconds, its gun rolls a big wooden bowling ball instead of a shell: slow (a tank can
// side-step it), wide, heavy. It bounces off the walls BOWL_BOUNCES times and knocks down every foe it rolls into, one
// after the other (« Strike ! »): it does not stop at the first one. Its own side lets it roll past. A shell that meets
// it is spent on it (« Tonk ! ») and the ball rolls on; only a « Gros calibre » shell splits it. It sets off the mines
// it rolls over and is lost in the blast. Bumpers, mirrors, portals and windmill sails play with it as with a shell.

/** Seconds before its first ball of the mission (on top of the gun's first cooldown), then between two balls. */
export const BOWL_FIRST = 2;
export const BOWL_EVERY = 5.5;
/** Speed of a ball (tiles/s): about a tank's speed, so it can be side-stepped, not outrun. */
export const BOWL_SPEED = 3.3;
/** Radius of the ball (a shell is 0.09). */
export const BOWL_R = 0.27;
/** Walls a ball bounces off before it stops (and rolls apart). */
export const BOWL_BOUNCES = 3;
/** Colours: the dark walnut of the ball, and the cherry red of the Quilleur's stripes. */
export const BOWL_COLOR = 0x5a3a22;
export const PIN_RED = 0xc8283c;
/** Bullet field 5 gets this bit for a bowling ball (older tabs see a plain shell). */
export const SHELL_BOWL = 16;

/** The Quilleur's state: seconds until its gun rolls a ball again. */
export interface BowlState {
  cd: number;
}
