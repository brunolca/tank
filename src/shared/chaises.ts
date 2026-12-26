// « Les chaises musicales » (iteration 117): a free-for-all to the tune of a barrel organ. While the music plays, the
// tanks roam the table (shells only daze, like in « Le pétard »: a second of stars). When the music stops (« Stop ! »),
// wooden stools with a red cushion pop up out of the floor, one fewer than there are tanks still in the round, away from
// everyone. Park on one (the middle of your hull on its cushion) and it is yours, as long as you stay there: a shell
// (or a blast) knocks you off it, dazed, and another tank can take your place. After CHAIR_STOP seconds, every tank left
// standing without a stool is out of the round; the stools fold back into the floor and the music starts again, with one
// stool fewer. The last tank in the round takes it; first to CHAIR_TARGET rounds.
import { Tile, H, W } from './constants';
import { versusArena, type ParsedLevel } from './levels';

export const CHAIR_TARGET = 3; // rounds to win the game
/** Seconds of music before the first stop of a round, then between two stops (a random pick between the two). */
export const CHAIR_FIRST: [number, number] = [4.5, 6.5];
export const CHAIR_MUSIC: [number, number] = [5, 8.5];
/** Seconds to find a stool once the music has stopped (then the tanks without one are out). */
export const CHAIR_STOP = 4;
/** A tank sits on a stool when the middle of its hull comes this close to the stool's; it keeps it until it drifts beyond CHAIR_HOLD. */
export const CHAIR_SIT = 0.36;
export const CHAIR_HOLD = 0.55;
/** Stools pop up on free floor cells at least CHAIR_GAP apart, and at least CHAIR_FAR from every tank (if the table allows). */
export const CHAIR_GAP = 3.2;
export const CHAIR_FAR = 2.6;
/** Seconds a hit tank is dazed (no driving, no shooting), then a short grace before another daze can land. */
export const CHAIR_DAZE = 0.9;
export const CHAIR_SAFE = 0.6;
/** How far a hit throws a seated tank off its stool (tiles). */
export const CHAIR_KNOCK = 0.8;
/** Seconds of music again when nobody at all managed to sit down (the stop is played again, nobody is out). */
export const CHAIR_REPLAY = 2.5;
/** The red of the cushions (the HUD, the floaters), and the wood of the stools. */
export const CHAIR_COLOR = 0xd8343c;
export const CHAIR_WOOD = 0xb9824a;

/** What a 'chair' event tells (x, y, what, a, b). */
export const CHAIR_STOPPED = 0; // the music stops: the stools pop up (a: how many)
export const CHAIR_SAT = 1; // a tank sits on the stool at (x, y) (a: tank id)
export const CHAIR_KNOCKED = 2; // a tank is knocked off its stool (a: tank id, b: who hit it, 0 if nobody)
export const CHAIR_OUT = 3; // a tank without a stool is out of the round (x, y: where it was; a: tank id)
export const CHAIR_PLAY = 4; // the music plays again (a: tanks still in the round)
export const CHAIR_NOBODY = 5; // nobody sat down: the stop is played again
export const CHAIR_LEFT = 6; // a tank gets off its stool on its own (a: tank id)

export interface Chair {
  cell: number;
  x: number;
  y: number;
  /** Tank id sitting on it (0: free). */
  by: number;
}

/** The music and the stools of a round, kept by the simulation. */
export interface ChairState {
  /** 0 the music plays, 1 it has stopped: find a stool! */
  phase: 0 | 1;
  /** Seconds left in this phase. */
  t: number;
  /** The stools on the table (only while the music is stopped). */
  chairs: Chair[];
  /** Tank id → stools kept at the end of a stop, this round (for the scoreboard). */
  seats: Map<number, number>;
  /** Stops played this round, and tanks sent out of it. */
  stops: number;
  outs: number;
}

export const newChairs = (u = Math.random()): ChairState => ({ phase: 0, t: CHAIR_FIRST[0] + (CHAIR_FIRST[1] - CHAIR_FIRST[0]) * u, chairs: [], seats: new Map(), stops: 0, outs: 0 });

/** Seconds of music before the next stop, from a number in [0, 1). */
export const musicLength = (u: number) => CHAIR_MUSIC[0] + (CHAIR_MUSIC[1] - CHAIR_MUSIC[0]) * u;

/** The arenas of the versus, in another order again, by day, without storm, fog nor squalls (the stools must be seen). */
export function chairArena(round: number): ParsedLevel {
  const lvl = versusArena(round + 5);
  lvl.name = 'Les chaises musicales';
  lvl.night = false;
  lvl.storm = false;
  lvl.fog = undefined;
  lvl.blizzard = undefined;
  lvl.wind = undefined;
  return lvl;
}

/**
 * Where n stools pop up: free floor cells (no belt, ice, sand… under them, not by a wall on every side) that tanks can
 * reach, as far as possible from the tanks `from` (at least CHAIR_FAR when the table allows it) and CHAIR_GAP apart.
 * `rnd` gives numbers in [0, 1) (Math.random online, a seeded one in the tests).
 */
export function pickChairs(tiles: ArrayLike<number>, belts: ArrayLike<number>, from: { x: number; y: number }[], n: number, rnd: () => number = Math.random): number[] {
  // the cells a tank can reach from where the tanks stand (4-neighbour flood over plain floor)
  const reach = new Uint8Array(W * H);
  const queue: number[] = [];
  const open = (i: number) => tiles[i] === Tile.Empty;
  for (const p of from) {
    const i = Math.floor(p.y) * W + Math.floor(p.x);
    if (i >= 0 && i < W * H && !reach[i]) { reach[i] = 1; queue.push(i); }
  }
  while (queue.length) {
    const i = queue.pop()!;
    const x = i % W, y = (i / W) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (!reach[j] && open(j)) { reach[j] = 1; queue.push(j); }
    }
  }
  const cands: { i: number; d: number; r: number }[] = [];
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    if (!reach[i] || !open(i) || (belts[i] ?? 0) !== 0) continue;
    let walls = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!open((y + dy) * W + x + dx)) walls++;
    if (walls >= 3) continue; // a dead end: too easy to hold
    let d = Infinity;
    for (const p of from) d = Math.min(d, Math.hypot(x + 0.5 - p.x, y + 0.5 - p.y));
    cands.push({ i, d, r: rnd() });
  }
  const out: number[] = [];
  for (const far of [CHAIR_FAR, CHAIR_FAR * 0.6, 0]) {
    // the cells far enough from everyone, in a random order that leans toward the middle of the table
    const pool = cands.filter((c) => c.d >= far).map((c) => {
      const x = c.i % W, y = (c.i / W) | 0;
      return { i: c.i, s: c.r * 3 - Math.hypot(x + 0.5 - W / 2, (y + 0.5 - H / 2) * 1.3) * 0.12 };
    }).sort((a, b) => b.s - a.s);
    for (const gap of [CHAIR_GAP, CHAIR_GAP * 0.6]) {
      for (const c of pool) {
        if (out.length >= n) return out;
        if (out.includes(c.i)) continue;
        const x = c.i % W, y = (c.i / W) | 0;
        if (out.some((o) => Math.hypot((o % W) - x, ((o / W) | 0) - y) < gap)) continue;
        out.push(c.i);
      }
    }
  }
  return out;
}

/** The music and the stools for the snapshots: [phase, tenths left, stools, then cell and tank id of each stool, then pairs (tankId, stools kept)]. */
export function encodeChairs(s: ChairState): number[] {
  const out = [s.phase, Math.max(0, Math.ceil(s.t * 10)), s.chairs.length];
  for (const c of s.chairs) out.push(c.cell, c.by);
  for (const [id, n] of s.seats) out.push(id, n);
  return out;
}

/** Read back what encodeChairs wrote (undefined when there is nothing usable). */
export function decodeChairs(a: unknown): { phase: number; left: number; chairs: { cell: number; by: number }[]; seats: Map<number, number> } | undefined {
  if (!Array.isArray(a) || a.length < 3) return undefined;
  const n = Math.max(0, Math.min(8, a[2] | 0));
  const chairs: { cell: number; by: number }[] = [];
  for (let k = 0; k < n; k++) {
    const cell = Number(a[3 + k * 2]), by = Number(a[4 + k * 2]);
    if (Number.isFinite(cell) && cell >= 0 && cell < W * H) chairs.push({ cell, by: by | 0 });
  }
  const seats = new Map<number, number>();
  for (let k = 3 + n * 2; k + 1 < a.length; k += 2) seats.set(a[k] | 0, Math.max(0, a[k + 1] | 0));
  return { phase: a[0] === 1 ? 1 : 0, left: Math.max(0, Number(a[1]) || 0) / 10, chairs, seats };
}
