// « Les toupies » (iteration 87): big wooden spinning tops let loose on the table. Each one runs in a straight line
// and bounces off whatever stops a tank (walls, cork, holes, the edge of the table), wobbling a little now and then.
// A tank it runs into is knocked aside and sees stars for a moment (no driving, no shooting): it never destroys
// anyone, it only leaves them defenceless. A shell that hits a top is stopped dead (« Tac ! ») and sends it spinning
// off, faster, in the shell's direction: aim it at a foe! It sets off the mines it rolls over, and a blast throws it.
// The level gives where each top starts (TOP_CHAR on the map); the simulation keeps them, the snapshots send them (Y).

/** The character of a top on a handmade map (where it is put down at the start of the mission). */
export const TOP_CHAR = '6';
/** Radius of a top (a tank is 0.36). */
export const TOP_R = 0.34;
/** Its cruising speed (tiles per second; a plain tank drives about 2.1), and the most it reaches after a kick. */
export const TOP_SPEED = 1.7;
export const TOP_FAST = 4.6;
/** How fast a kicked top slows back down to its cruising speed (tiles/s each second). */
export const TOP_CALM = 1.1;
/** Seconds a tank sees stars after a top ran into it, then seconds before another top can daze it again. */
export const TOP_DAZE = 1.3;
export const TOP_SAFE = 1.4;
/** How far a dazed tank is knocked aside (tiles). */
export const TOP_KNOCK = 0.28;
/** Seconds between two wobbles (a small turn of its path), at random between the two. */
export const TOP_WOBBLE: [number, number] = [2.5, 5];
/** The most a wobble turns it (radians). */
export const TOP_WOBBLE_ANG = 0.35;
/** A blast within this distance (plus its radius) throws the top away. */
export const TOP_BLAST = 0.6;
/** The most tops on the table (the level may ask for fewer). */
export const TOP_MAX = 4;
/** Flag of the snapshots: a dazed tank (with FLAG_FROZEN, like a net): it sees stars, it is not in an ice cube. */
export const FLAG_DIZZY = 134217728;
/** The colours of the tops' painted rings (each top takes two of them, by its id). */
export const TOP_COLORS = [0xe2453c, 0x3d7bff, 0xffc93a, 0x3fbf6a, 0xb25ee6, 0xff8a3a] as const;

/** A spinning top on the table. */
export interface Top {
  id: number;
  x: number; y: number;
  vx: number; vy: number; // its speed (its length is between TOP_SPEED and TOP_FAST)
  wob: number; // seconds before its next wobble
  last: number; // the tank whose shell kicked it last (0: none), credited with nothing: a top never destroys
  life?: number; // « Le Lanceur » (iteration 88): a launched top runs down, seconds before it falls over (the level's never do)
  owner?: number; // and the Lanceur that launched it
}

/** Snapshot value of a top (its fourth number): 1 kicked (spinning fast), 2 running down (« Le Lanceur », iteration 88), 0 otherwise. */
export const TOP_NET_FAST = 1;
export const TOP_NET_TIRED = 2;

/** The direction a top starts in: a diagonal, a different one for each top of the level. */
export const topStart = (k: number) => Math.PI / 4 + (k * Math.PI) / 2 + (k % 2 ? 0.17 : -0.11);
