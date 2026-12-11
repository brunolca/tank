// « Le Lanceur » (iteration 88): a toy tank painted in candy stripes, with a spring-loaded top launcher on its turret (a
// little toy top held in a gear cradle, a red T-handle on its pull cord). Now and then, instead of a shell, it pulls
// the cord: it holds still for LAUNCH_WARN seconds, « Zzziiip ! », the top in its cradle spins up, and it lets a big
// wooden spinning top (toupie.ts) loose down its gun's line, fast. The top dazes whoever it runs into (no driving, no
// shooting for a moment, its friends included: it is only a toy) and bounces round the table like the others... but a
// launched top runs down: TOP_LIFE seconds later it slows, wobbles wide (TOP_TIRED) and falls over on its side. A shell
// that hits a tired top sets it spinning again (and kicks it, like any top): send it back at the Lanceur!
// It fires plain shells (one bounce) the rest of the time.
import type { TankKind } from './constants';

export const LAUNCHER: TankKind = 'launcher';
/** Seconds before its first top of the mission (on top of the gun's first cooldown), then between two tops. */
export const LAUNCH_FIRST = 2.5;
export const LAUNCH_EVERY = 6;
/** Seconds it holds still pulling the cord before the top flies. */
export const LAUNCH_WARN = 0.6;
/** At most this many of its own tops on the table, and this many tops on the table in all (theirs and the level's). */
export const LAUNCH_OWN = 2;
export const LAUNCH_ALL = 6;
/** Seconds its own tops do not daze it after the launch (they leave from its turret). */
export const LAUNCH_SAFE = 0.8;
/** Seconds a launched top spins before it runs down, and how long it wobbles, slowing, before it falls over. */
export const TOP_LIFE = 9;
export const TOP_TIRED = 1.8;
/** Seconds a tired top gets back when a shell sets it spinning again. */
export const TOP_RELAUNCH = 6;
/** The slowest a tired top rolls (tiles/s), just before it falls. */
export const TOP_SLOW = 0.35;
/** Colours: the candy stripes of its hull, the red of the T-handle, the brass of the gear cradle. */
export const LAUNCH_PINK = 0xff7eb6;
export const LAUNCH_STRIPE = 0xfff3f8;
export const LAUNCH_HANDLE = 0xe2453c;
export const LAUNCH_BRASS = 0xd8a640;

/** The Lanceur at work: seconds before its next top, seconds left pulling the cord (0: not pulling). */
export interface LaunchState {
  cd: number;
  warn: number;
}
