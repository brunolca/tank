// « Le Pêcheur » (iteration 74): a toy fisherman's tank, navy blue with a yellow oilskin hood, a fishing rod on its
// turret and an orange float bobbing at the end of the line. Every NET_EVERY seconds, its gun casts a net instead of a
// shell: a wide, slow net that flies straight and snags on the first wall it meets (no ricochet). A foe it catches is
// stuck in it for NET_TIME seconds (no driving, no aiming, no shooting, as in the « Gel » cube), and hits still count:
// its friends do the rest. The net flies over mines, sets nothing off, flips no switch; a shell meeting it tears it up
// (both are spent). A shield tears it too (the shield is spent). The net never catches the Pêcheur's own side.

/** Seconds before its first net of the mission (on top of the gun's first cooldown), then between two nets. */
export const NET_FIRST = 1.5;
export const NET_EVERY = 3.6;
/** Speed of a net in the air (tiles/s): slower than a shell, it can be dodged. */
export const NET_SPEED = 4.8;
/** Reach of a net round its centre when it meets a tank (wider than a shell). */
export const NET_R = 0.3;
/** Seconds a caught tank stays stuck in the net. */
export const NET_TIME = 1.7;
/** Colours: the rope, and the cork floats round the net. */
export const NET_COLOR = 0xe8d6a2;
export const FLOAT_COLOR = 0xff6a2e;
/** Tank flag: caught in a net (always together with FLAG_FROZEN, so older tabs see an ice cube and predict right). */
export const FLAG_NETTED = 8388608;
/** Bullet field 5 gets this bit for a net (older tabs see a plain shell). */
export const SHELL_NET = 8;

/** The Pêcheur's state: seconds until its gun casts a net again. */
export interface FishState {
  cd: number;
}
