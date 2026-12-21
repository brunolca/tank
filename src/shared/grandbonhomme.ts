// « Le Grand Bonhomme » (iteration 107): the thirteenth boss, for the first day of winter. A giant snowman of three balls
// of snow stacked up (the big one at the bottom, a middle one with coal buttons, a head with a carrot nose, coal eyes and
// a black top hat), a long red scarf, two twig arms. It drives slowly, throws snowballs from its stick arm (its gun
// shells are snowballs, drawn white), and every few seconds it raises both arms (« Boules de neige ! ») and throws a fan
// of snowballs at its nearest foe. Every third of its hit points gone, its top ball tumbles off: the head first, then the
// middle ball. A fallen ball rolls across the table toward the nearest foe like the Quilleur's bowling ball (it bounces
// off the walls and knocks down every foe in its way, a shell is spent on it, only a heavy shell splits it), and a crate
// falls out of the snow. Lighter with each ball gone, it drives faster and its fans grow wider: three, then five, then
// seven snowballs. When the last ball falls, it melts into a heap of snow and a last crate.
// It holds the handmade 115th mission « Le Grand Bonhomme », and the 120th, 320th, 520th… missions (taken from the Foreur).
import type { TankKind } from './constants';

export const GRAND_BONHOMME: TankKind = 'bigsnowman';
/** Its map letter (handmade missions, the workshop). */
export const GRAND_BONHOMME_CHAR = 'q';
/** Balls of snow stacked up at the start (one falls every third of its hit points). */
export const GB_BALLS = 3;
/** How much faster it drives for each ball gone (a fraction of its speed). */
export const GB_LIGHTER = 0.4;
/** Seconds before its first fan of snowballs, then between two (calm, then enraged; ± 15 %), and the arms up before it. */
export const GB_FIRST = 3;
export const GB_EVERY: [number, number] = [4.8, 3.6];
export const GB_WARN = 0.9;
/** Snowballs in a fan, by balls gone (0, 1, 2), the angle between two, and their speed (a fraction of a shell's). */
export const GB_FAN = [3, 5, 7] as const;
export const GB_FAN_STEP = 0.2;
export const GB_SNOW_SPEED = 0.8;
/** At most this many of its snowballs in the air at once. */
export const GB_MAX_SNOW = 18;
/** Speed of a fallen ball rolling across the table (tiles/s): a little quicker than the Quilleur's ball. */
export const GB_ROLL_SPEED = 3.5;
/** Bullet field 5 gets this bit for a snowball (a small one, or with SHELL_BOWL a big rolling ball; older tabs see a plain shell). */
export const SHELL_SNOW = 512;
/** Colours: its snow, its scarf, its carrot, its coal. */
export const GB_SNOW = 0xf4f8fd;
export const GB_SCARF = 0xe2453c;
export const GB_CARROT = 0xff8a2a;
export const GB_COAL = 0x1d1d22;

/** Its state: the balls still stacked up. */
export interface GrandSnowState {
  balls: number;
}

/** How many balls stand for hp hit points out of max (at least one while it stands). */
export function ballsFor(hp: number, max: number): number {
  return Math.max(1, Math.min(GB_BALLS, Math.ceil((GB_BALLS * hp) / Math.max(1, max) - 1e-9)));
}

/** The angles of a fan of n snowballs round a: evenly spread, the middle one straight at it. */
export function snowFanAngles(a: number, n: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) out.push(a + (i - (n - 1) / 2) * GB_FAN_STEP);
  return out;
}
