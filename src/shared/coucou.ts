// « Le Coucou » (iteration 124): the fifteenth boss, for New Year's Eve. A tall cuckoo clock of dark walnut, a pitched
// roof carved with leaves, a big round face with gold hands, a little door under the gable, a pendulum swinging below
// and two pine-cone weights on their chains. It walks about the table like any tank and fires now and then, but its
// clock never stops: every few seconds the hour hand moves on (« Tic-tac »), and at three, six and nine o'clock the
// little door opens and the cuckoo bird pops out, « Coucou ! », and a fan of shells flies at the nearest foe.
// At midnight, the twelve strokes: « Minuit ! », a whole ring of twelve shells flies out all round it, with fireworks.
// Every hit sets its clock back two hours (and shuts the bird back in if it was about to sing): keep shooting it, and
// midnight never comes. Enraged (half its hit points), its hours go by faster.
// It holds the handmade 128th mission « Les douze coups », and the 440th, 640th, 840th… missions (taken from the Semeur).
import type { TankKind } from './constants';

export const CUCKOO: TankKind = 'cuckoo';
/** Its map letter (handmade missions, the workshop). */
export const CUCKOO_CHAR = '-';
/** The hour its clock shows when it comes onto the table, and the seconds before the first tick. */
export const CK_START = 7;
export const CK_FIRST = 1.6;
/** Seconds between two ticks of the hour hand (calm, enraged). */
export const CK_HOUR: [number, number] = [2.3, 1.7];
/** The bird is out this long before its shells fly (at three, six and nine; at midnight). */
export const CK_WARN = 0.7;
export const CK_WARN_MIDNIGHT = 1.2;
/** Shells of the fan at three, six and nine (calm, enraged), and of the ring at midnight. */
export const CK_FAN: [number, number] = [3, 5];
export const CK_RING = 12;
/** Hours a hit sets its clock back (never before one o'clock). */
export const CK_BACK = 2;
/** Colours: its walnut, the gold of its hands and trim, the white face, the bird. */
export const CK_WOOD = 0x5b3a24;
export const CK_GOLD = 0xf2c14e;
export const CK_FACE = 0xf7eedb;
export const CK_BIRD = 0x6fa8dc;

/** Its clock: `hour` the hour shown (1 to 12), `t` seconds to the next tick, `strikes` the times the bird sang. */
export interface ClockState {
  hour: number;
  t: number;
  strikes: number;
}

export const newClock = (): ClockState => ({ hour: CK_START, t: CK_FIRST, strikes: 0 });

/** The hour after `h` (12 is followed by 1). */
export const nextHour = (h: number) => (h % 12) + 1;
/** Whether the bird sings at that hour: three, six, nine and midnight. */
export const strikes = (h: number) => h % 3 === 0;
/** The hour a hit sets the clock back to from `h`. */
export const rewind = (h: number) => Math.max(1, h - CK_BACK);
