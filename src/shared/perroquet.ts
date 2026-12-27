// « Le Perroquet » (iteration 119): an emerald toy tank with a wooden perch on its turret and a big parrot of painted
// wood on it, red head, yellow and blue wings. It is a copycat: whenever a player (or a teammate driven by the computer)
// fires within earshot, it squawks « Coco ! », holds still and swings its gun round to the very same direction, and a
// moment later fires the very same shot, from where it stands. The shell flies parallel to yours, offset by the gap
// between you two: line up with it and your own shot comes back at you; shoot it from the side and its echo flies off
// harmlessly. It also fires now and then on its own, a poor shot. It repeats at most PARROT_QUEUE shots at a time.
import { type TankKind } from './constants';

export const PARROT: TankKind = 'parrot';
/** Its map letter (handmade missions, the workshop). */
export const PARROT_CHAR = '5';
/** It hears a shot fired by a foe within so many tiles of it. */
export const PARROT_EAR = 11;
/** Seconds between hearing the shot and repeating it (it holds still and turns its gun meanwhile). */
export const PARROT_DELAY = 0.55;
/** Shots it keeps in mind at once (a burst of five turns into two echoes). */
export const PARROT_QUEUE = 2;
/** Seconds it waits, after an echo, before it can hear the next shot (so a burst does not lock it up). */
export const PARROT_REST = 0.35;
/** An echo it could not fire within this many seconds of its due time (frozen, in a bubble…) is forgotten. */
export const PARROT_STALE = 1.2;
/** What a 'parrot' event tells: it heard a shot (« Coco ! »), it repeats it. */
export const PARROT_HEARD = 0;
export const PARROT_ECHO = 1;
/** Colours: its emerald hull, the parrot's red head, yellow and blue wings, the wooden perch. */
export const PARROT_GREEN = 0x16a864;
export const PARROT_RED = 0xe2332b;
export const PARROT_YELLOW = 0xffcf2e;
export const PARROT_BLUE = 0x2a6fe0;
export const PARROT_PERCH = 0x8a5a2e;

/** A Perroquet's shots to repeat (seconds left before it fires, the angle), and its rest after an echo. */
export interface ParrotState {
  echoes: { t: number; ang: number }[];
  rest: number;
  /** Shots heard, echoes fired: the tests read them. */
  heard: number;
  fired: number;
}

export function newParrot(): ParrotState {
  return { echoes: [], rest: 0, heard: 0, fired: 0 };
}
