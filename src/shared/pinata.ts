// « La Piñata » (iteration 100, for the hundredth iteration of the game): a toy tank of papier-mâché, its hull wrapped in
// rings of paper fringes (pink, turquoise, yellow), a striped party hat on its turret with a pompom, a little string loop
// on top as if it had just been unhooked from the ceiling. It takes three hits. Every hit tears off a ring of fringes and
// shakes it so hard that a spray of wrapped sweets bursts out of it all around (« Bonbons ! »): slow shells that never
// bounce, flying every way but at its friends. Lighter with each ring gone, it drives faster. At the third hit it bursts
// in a cloud of confetti, throws a last, bigger spray of sweets… and the bonus crate hidden inside drops onto the table.
// Hit it from afar, then go and fetch the prize. Its plain gun fires one slow shell with one bounce.
import type { TankKind } from './constants';

export const PINATA: TankKind = 'pinata';
/** Sweets in the spray of a hit, and in its last burst. */
export const PIN_CANDY = 5;
export const PIN_BURST = 8;
/** Their speed (× a plain shell's). They never bounce. */
export const PIN_CANDY_SPEED = 0.68;
/** How much faster it drives for each ring of fringes it lost (× its speed). */
export const PIN_LIGHTER = 0.22;
/** A spray leaves out the sweets heading at a friend standing this close to their line (tiles), within PIN_FRIEND_RANGE. */
export const PIN_FRIEND = 0.7;
export const PIN_FRIEND_RANGE = 6;
/** Shell flag (bit 128 of the bullets' bit field): a sweet; older tabs draw it as a plain shell. */
export const SHELL_CANDY = 128;
/** Colours: the pink of its hull, then its fringes from the bottom ring up, the stripes of its hat. */
export const PIN_PINK = 0xf25c9a;
export const PIN_FRINGES = [0x2ec4b6, 0xffd23f, 0xf25c9a] as const;
export const PIN_HAT = 0x8e6cef;
/** The colours a sweet's wrapper is picked from (by its id), and the confetti. */
export const PIN_SWEETS = [0xf25c9a, 0x2ec4b6, 0xffd23f, 0x8e6cef, 0x7bd389, 0xff8a3d] as const;

/** The angles of a spray of n sweets spread evenly round the circle, the first at `a0`. */
export function sprayAngles(a0: number, n: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) out.push(a0 + (i * Math.PI * 2) / n);
  return out;
}
