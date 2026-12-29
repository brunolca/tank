// « Le cache-cache » (iteration 123): hide and seek on a table at night. Each round, one tank counts (it cannot move
// for HIDE_COUNT seconds, its eyes shut) while the others slip away into the dark. Then it hunts them with a big
// lantern: a hider caught in its beam (with nothing in between), or right beside it, for HIDE_CATCH seconds is found;
// it joins the seekers with a lantern of its own, and the seeker who found it scores a point. Shells only daze (and
// put a lantern out for a moment). When the clock runs out, every tank still hidden scores HIDE_SAFE points. The
// seeker changes every round; first to HIDE_TARGET points.
// On screen, a seeker only makes out the hiders its side has spotted (lit, close by, or just after they fired): the
// server sends that list in each snapshot, the AI plays by the same rules.
import { versusArena, type ParsedLevel } from './levels';

export const HIDE_TARGET = 6; // points to win the game
/** Seconds the seeker counts, frozen, before the hunt starts. */
export const HIDE_COUNT = 5;
/** Seconds of hunt in a round (then the hiders still hidden score). */
export const HIDE_SEEK = 40;
/** Points for each tank still hidden when the clock runs out (a find is worth 1). */
export const HIDE_SAFE = 2;
/** The lantern's beam: its reach (tiles) and its half-width (radians). */
export const HIDE_RANGE = 5.6;
export const HIDE_HALF = 0.36;
/** Within this distance (tiles, plus the hider's radius) a seeker makes a hider out, beam or no beam. */
export const HIDE_NEAR = 1.35;
/** Seconds in the light (or close by) to be found; the count drains twice as slowly once out of it. */
export const HIDE_CATCH = 1.1;
/** Seconds a found tank stays stunned before it starts seeking in turn. */
export const HIDE_FOUND_DAZE = 1.4;
/** Seconds a hit tank is dazed (a seeker's lantern goes out meanwhile), then a short grace. */
export const HIDE_DAZE = 1.3;
export const HIDE_SAFE_T = 0.8;
/** Seconds of hunt left when the HUD starts to hurry. */
export const HIDE_HURRY = 10;
/** The warm light of the lanterns (the beam, the HUD), and the dark blue of the hiders' side. */
export const HIDE_COLOR = 0xffd66b;
export const HIDE_DARK = 0x6f86c8;

/** What a 'hide' event tells (x, y, what, a, b). */
export const HIDE_START = 0; // the counting ends: the hunt is on (a: the seeker's id)
export const HIDE_FOUND = 1; // a hider is found (a: its id, b: the seeker who found it)
export const HIDE_SPOTTED = 2; // a hider comes into a seeker's light (a: its id) (the « ! » of a close call)
export const HIDE_SAFE_EV = 3; // the clock ran out with that tank still hidden (a: its id)
export const HIDE_ALL = 4; // every hider has been found (a: the seeker who counted)
export const HIDE_TICK = 5; // one second of the count, or of the last ten (a: the number)
export const HIDE_DOUSED = 6; // a seeker's lantern is put out by a shell (a: its id, b: who hit it)

/** The round's game of hide and seek, kept by the simulation. */
export interface HideState {
  /** 0 the seeker counts, 1 the hunt is on, 2 the round is over (found or the clock ran out). */
  phase: 0 | 1 | 2;
  /** Seconds left in this phase. */
  t: number;
  /** Which tank of the round counts (the round number, the tanks taken in their order). */
  round: number;
  /** The tank that counted (0 until it is picked, on the first step). */
  first: number;
  /** The seekers: the one who counted, then the hiders found, in that order. */
  seekers: number[];
  /** Hiders the seekers make out right now (lit, close by, or just after they fired). */
  seen: Set<number>;
  /** Hider id → seconds spent in the light toward being found. */
  catch: Map<number, number>;
  /** Tank id → hiders it found this round. */
  finds: Map<number, number>;
  /** Hiders still hidden when the clock ran out (filled at the end). */
  safe: number[];
  /** How the round ended: 1 everyone was found, 2 the clock ran out. */
  over: 0 | 1 | 2;
  /** The last whole second announced (for the count and the last ten). */
  said: number;
}

export const newHide = (round: number): HideState => ({ phase: 0, t: HIDE_COUNT, round, first: 0, seekers: [], seen: new Set(), catch: new Map(), finds: new Map(), safe: [], over: 0, said: HIDE_COUNT + 1 });

/** The arenas of the versus, in another order again, always at night, without storm, fog nor squalls (the dark is enough). */
export function hideArena(round: number): ParsedLevel {
  const lvl = versusArena(round + 7);
  lvl.name = 'Le cache-cache';
  lvl.night = true;
  lvl.storm = false;
  lvl.fog = undefined;
  lvl.blizzard = undefined;
  lvl.wind = undefined;
  return lvl;
}

/** Points a tank scored in the round: one per hider it found, HIDE_SAFE if it was still hidden at the end. */
export function hidePoints(s: HideState, id: number): number {
  return (s.finds.get(id) ?? 0) + (s.safe.includes(id) ? HIDE_SAFE : 0);
}

/**
 * The game for the snapshots: [phase, tenths left, the one who counted, seekers, then their ids, then seen, then their
 * ids, then finds, then pairs (tankId, finds), then pairs (hiderId, percent toward being found) for the ones under way].
 */
export function encodeHide(s: HideState): number[] {
  const out = [s.phase, Math.max(0, Math.ceil(s.t * 10)), s.first, s.seekers.length, ...s.seekers, s.seen.size, ...s.seen, s.finds.size];
  for (const [id, n] of s.finds) out.push(id, n);
  for (const [id, c] of s.catch) if (c > 0.01) out.push(id, Math.min(100, Math.round((c / HIDE_CATCH) * 100)));
  return out;
}

export interface HideView { phase: number; left: number; first: number; seekers: number[]; seen: Set<number>; finds: Map<number, number>; catch: Map<number, number> }

/** Read back what encodeHide wrote (undefined when there is nothing usable). */
export function decodeHide(a: unknown): HideView | undefined {
  if (!Array.isArray(a) || a.length < 4) return undefined;
  let k = 3;
  const take = (n: number) => { const r: number[] = []; for (let i = 0; i < n && k < a.length; i++) r.push(Number(a[k++]) | 0); return r; };
  const ns = Math.max(0, Math.min(8, Number(a[k++]) | 0));
  const seekers = take(ns);
  const nv = Math.max(0, Math.min(8, Number(a[k++]) | 0));
  const seen = new Set(take(nv));
  const nf = Math.max(0, Math.min(8, Number(a[k++]) | 0));
  const finds = new Map<number, number>();
  for (let i = 0; i < nf && k + 1 < a.length; i++, k += 2) finds.set(Number(a[k]) | 0, Math.max(0, Number(a[k + 1]) | 0));
  const caught = new Map<number, number>();
  for (; k + 1 < a.length; k += 2) caught.set(Number(a[k]) | 0, Math.max(0, Math.min(100, Number(a[k + 1]) | 0)) / 100);
  const ph = Number(a[0]);
  return { phase: ph === 1 ? 1 : ph === 2 ? 2 : 0, left: Math.max(0, Number(a[1]) || 0) / 10, first: Number(a[2]) | 0, seekers, seen, finds, catch: caught };
}
