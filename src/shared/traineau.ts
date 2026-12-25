// « Le Traîneau » (iteration 115): the fourteenth boss, for Christmas Day. A big wooden sleigh painted red and gold, on
// two curled runners, a bulging sack of presents on its back (its little cannon peeps out of the sack), pulled by two
// wooden reindeer with bells on their collars. It drives about like any tank and fires now and then, but every few
// seconds its bells ring (« Ding ding ding ! »): then it sets off on its round, « la tournée », and dashes across the
// table at three times its speed, swerving round the walls, dropping parcels behind it as it goes.
// A parcel looks just like a Cadeau crate (same paper, same ribbon, same bow)… but it is a trap: a foe driving into it
// springs it, like the Farceur's surprise boxes (a head on a spring, then a blast), and a shell sets it off from afar.
// The tell is the same: a real crate spins smoothly and sparkles, a parcel never sparkles and shivers now and then.
// Every third of its hit points, a real Cadeau tumbles out of its sack; when it falls, the sack bursts open: two real
// Cadeaux spill out, and every parcel it left on the table fizzles out harmlessly.
// It holds the handmade 122nd mission « La tournée », and the 130th, 330th, 530th… missions (taken from the Grondeur).
import type { TankKind } from './constants';

export const SLEIGH: TankKind = 'sleigh';
/** Its map letter (handmade missions, the workshop). */
export const SLEIGH_CHAR = '7';
/** Seconds before its first round, then between two (calm, enraged; ± 15 %), and its bells ring this long before it sets off. */
export const SL_FIRST = 3.2;
export const SL_EVERY: [number, number] = [5.6, 4];
export const SL_WARN = 1.0;
/** How long a round lasts (s: calm, enraged), and its speed on the round (tiles/s: calm, enraged). */
export const SL_RUN: [number, number] = [3, 3.8];
export const SL_DASH: [number, number] = [4.2, 4.9];
/** Seconds between two parcels on its round (calm, enraged). */
export const SL_DROP: [number, number] = [0.42, 0.34];
/** Parcels of its own on the table at once (calm, enraged). */
export const SL_MAX: [number, number] = [9, 13];
/** It drops no parcel this close to another parcel, mine or crate, nor this close to a foe (tiles). */
export const SL_GAP = 0.85;
export const SL_SHY = 1.1;
/** On its round, it swerves when its lane ahead is shorter than this (tiles), and turns this fast (rad/s). */
export const SL_LOOK = 1.7;
export const SL_TURN = 5;
/** Flags bit of the snapshots while it dashes on its round (shared with the Chasse-neige's charge and the Souffleur's gust). */
export const FLAG_SLED = 33554432;
/** Colours: its red paint, its gold trim, the wood of its reindeer, the brown sack. */
export const SL_RED = 0xc8322f;
export const SL_GOLD = 0xf2c14e;
export const SL_DEER = 0x9a6a3e;
export const SL_SACK = 0x8c6a45;

/** Its state: `run` seconds left on its round (0: not on it), `drop` seconds to the next parcel, `dir` its heading, `prizes` the presents already out of its sack (one every third of its hit points). */
export interface SleighState {
  run: number;
  drop: number;
  dir: number;
  prizes: number;
}

/**
 * The heading to take on its round from `dir`, given the free lane length in any direction (`lane(a)`): keep it while
 * the lane ahead is long enough, else the direction with the longest lane among sixteen, the smallest turn breaking ties,
 * leaning toward `pull` (the nearest foe, if any) so the round sweeps past the players.
 */
export function sleighHeading(dir: number, lane: (a: number) => number, pull?: number): number {
  if (lane(dir) >= SL_LOOK) return dir;
  let best = dir, bs = -Infinity;
  for (let k = 0; k < 16; k++) {
    const a = dir + ((k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI) / 8;
    const l = Math.min(lane(a), 6);
    const turn = Math.abs(Math.atan2(Math.sin(a - dir), Math.cos(a - dir)));
    const lean = pull === undefined ? 0 : Math.cos(a - pull) * 0.8;
    const s = l + lean - turn * 0.35;
    if (s > bs) { bs = s; best = a; }
  }
  return best;
}
