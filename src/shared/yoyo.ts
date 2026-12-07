// « Le Yo-yo » (iteration 80): a lemon-yellow toy tank with a big red wooden yo-yo hanging at the end of its barrel.
// It does not fire shells: its gun throws the yo-yo straight ahead, on its string. The yo-yo flies YOYO_REACH tiles at
// most (or until it meets a wall, a block, a tank), then the string pulls it back into the barrel along the same line:
// whoever stands in its way is hit twice over, on the way out and on the way back. While its yo-yo is out, the tank
// holds still, its turret following the string: the moment to catch it unawares. A shell that meets the yo-yo cuts the
// string (both are lost), a mine's blast too; if its tank is knocked out, the yo-yo drops. It never bounces off a wall,
// and mirrors, bumpers, sails, portals, the wind and the Aimant leave it alone: it is on a string.

/** Speed of the yo-yo (tiles/s), out and back: a little slower than a shell (6.2). */
export const YOYO_SPEED = 5.2;
/** How far it flies before the string pulls it back (tiles). */
export const YOYO_REACH = 6.8;
/** Radius of the yo-yo (a shell is 0.09): a wider target, a wider threat. */
export const YOYO_R = 0.15;
/** Seconds at most a yo-yo stays out (a safety net: it normally comes back in well under three). */
export const YOYO_LIFE = 4.5;
/** Bullet field 5 gets this bit for a yo-yo (older tabs see a plain shell). */
export const SHELL_YOYO = 32;
/** Colours: the red lacquer of the yo-yo, the white of its string. */
export const YOYO_RED = 0xe2453c;
export const YOYO_STRING = 0xfbf3e0;

/** A yo-yo in flight: back once it turned round; out: how far it went; hit: the tanks it already struck (each once). */
export interface YoyoState {
  back: boolean;
  out: number;
  life: number;
  hit: number[];
}
