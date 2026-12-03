// « L’Artificier » (iteration 71): a toy fireworks tank, fuchsia with a golden band, a rack of rockets on its back deck and
// a little paper lantern on its turret. Every few seconds it lights a firecracker and tosses it, in a high arc over
// walls, onto a foe it can make out (a ring on the floor shows where it will come down, and drifts after that foe). If a tank is under it when it
// lands, the firecracker sticks on that tank's back, fuse burning: CRACKER_FUSE seconds to get rid of it by bumping into
// another tank (any tank: an enemy, of course… or a teammate, if you dare). When the fuse is out, it goes off on its
// carrier's back: the carrier is destroyed, and the bang reaches whoever stands right beside it. Missed, it lies on the
// floor and goes off a moment later, like a small mine. Only one of its firecrackers at a time (in the air or on a back).
// It has a plain slow gun besides. Enemies with a firecracker on their back come and bump into the players.

/** Seconds before its first throw of the mission, then between two throws (min, max). */
export const ART_FIRST = 2.8;
export const ART_EVERY: [number, number] = [6, 8.5];
/** Seconds it holds still, the lit firecracker raised, before it throws (FLAG_CHARGING meanwhile). */
export const ART_WARN = 0.7;
/** Shortest and longest throw (tiles, centre to centre). */
export const ART_MIN = 2.2;
export const ART_MAX = 9.5;
/** Time in the air: a base plus a bit per tile (walls and shells pass under it). */
export const ART_FLIGHT = 0.55;
export const ART_FLIGHT_PER = 0.065;
/** It aims where the foe is heading: up to this many tiles ahead along its hull. */
export const ART_LEAD = 1.2;
/** In the air, the firecracker follows the foe it was thrown at: its landing spot drifts toward that foe at this speed (tiles/s). */
export const ART_HOME = 2.1;
/** A tank whose centre is this close to where the firecracker lands catches it on its back. */
export const CRACKER_STICK = 1.05;
/** Seconds the fuse burns on a tank's back. */
export const CRACKER_FUSE = 6.5;
/** Seconds of fuse left when it starts to hiss (and the carrier's HUD warns). */
export const CRACKER_WARN = 2.2;
/** Seconds after a handover before it can change hands again (no instant return). */
export const CRACKER_COOL = 0.8;
/** How close (beyond touching hulls) the carrier must drive to hand it over. */
export const CRACKER_TOUCH = 0.12;
/** The bang destroys the carrier and whoever stands this close to it (tiles, centre to centre, plus a bit of hull). */
export const CRACKER_BLAST = 1.25;
/** A missed firecracker lies on the floor this long before it goes off (as a mine of this radius). */
export const CRACKER_FLOOR = 1.3;
export const CRACKER_FLOOR_BLAST = 1.05;
/** Its colour (the bestiary, the floaters), and the red of its firecrackers. */
export const ART_COLOR = 0xd0207f;
export const CRACKER_COLOR = 0xff4b3a;

/** The Artificier's state: seconds before its next throw, > 0 while it holds the lit firecracker up, where it aims. */
export interface ArtState {
  t: number;
  warn: number;
  x: number;
  y: number;
  foe?: number; // the foe it aims at
}

/** A firecracker on a tank's back: seconds of fuse left, seconds it had, seconds before it can change hands, who threw it, who handed it over last, whether the hiss went out. */
export interface CrackerState {
  fuse: number;
  len: number;
  cool: number;
  by: number;
  last: number;
  warned: boolean;
}
