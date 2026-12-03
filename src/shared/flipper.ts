// « Le flipper » (iteration 72): a free-for-all on pinball tables crowded with bumpers. Every bumper your shells bounce
// off scores points, more and more along the same shell's run (10, 20, 30… up to FLIP_CHAIN_MAX kicks), and one
// bumper is the golden one: hit it for the jackpot (five times the points), then it lights up somewhere else. A tank
// destroyed is worth FLIP_KILL to whoever did it and comes back at its corner a moment later. When the clock runs out,
// the highest score takes the round. First to FLIP_TARGET rounds.
import { H, Tile, W } from './constants';
import { nearestFree, parseLevel, type ParsedLevel } from './levels';

export const FLIP_TARGET = 3; // rounds to win the game
export const FLIP_ROUND = 60; // seconds a round lasts
export const FLIP_HURRY = 10; // seconds left on the clock when it turns red
export const FLIP_RESPAWN = 2.5; // seconds before a destroyed tank is back at its corner
export const FLIP_BUMP = 10; // points of a kick, times its rank in the shell's run
export const FLIP_CHAIN_MAX = 5; // the run stops growing after this many kicks
export const FLIP_JACKPOT = 5; // the golden bumper multiplies the kick by this
export const FLIP_KILL = 50; // points for a tank destroyed
/** The colour of the golden bumper, of the banner and of the floaters. */
export const FLIP_COLOR = 0xffcf4a;

/** The score of a round, kept by the simulation. */
export interface FlipState {
  pts: Map<number, number>; // tank id → points this round
  gold: number; // cell of the golden bumper (-1: none on the table)
  bumpers: number[]; // cells of every bumper of the table
  time: number; // seconds of play in this round
  jackpots: number; // jackpots so far (it picks the next golden bumper)
}

/** Points of a kick: its rank in the shell's run (1, 2, 3…), on the golden bumper or not. */
export const flipPoints = (rank: number, gold: boolean) => FLIP_BUMP * Math.max(1, Math.min(FLIP_CHAIN_MAX, rank)) * (gold ? FLIP_JACKPOT : 1);

export function newFlip(tiles: number[]): FlipState {
  const bumpers: number[] = [];
  for (let i = 0; i < tiles.length; i++) if (tiles[i] === Tile.Bumper) bumpers.push(i);
  // the first golden bumper: the one nearest the middle of the table (nobody starts closer to it)
  let gold = -1, bd = Infinity;
  for (const i of bumpers) {
    const d = Math.hypot((i % W) + 0.5 - W / 2, Math.floor(i / W) + 0.5 - H / 2);
    if (d < bd - 1e-6) { bd = d; gold = i; }
  }
  return { pts: new Map(), gold, bumpers, time: 0, jackpots: 0 };
}

/** The next golden bumper after a jackpot: another one, at least a few tiles away from the last (same on every machine). */
export function nextGold(f: FlipState, salt: number): number {
  const n = f.bumpers.length;
  if (n < 2) return f.gold;
  const gx = f.gold % W, gy = Math.floor(f.gold / W);
  const far = f.bumpers.filter((i) => Math.hypot((i % W) - gx, Math.floor(i / W) - gy) >= 4);
  const pool = far.length ? far : f.bumpers.filter((i) => i !== f.gold);
  return pool[((salt % pool.length) + pool.length) % pool.length];
}

/** The winner of a round: the most points (0 on a tie at the top, or when nobody scored). */
export function flipLeader(pts: Map<number, number>): number {
  let best = 0, who = 0, tie = false;
  for (const [id, n] of pts) {
    if (n > best) { best = n; who = id; tie = false; }
    else if (n === best && n > 0) tie = true;
  }
  return tie ? 0 : who;
}

/** For the snapshots: [golden cell, id, points, id, points…]. */
export function encodeFlip(f: FlipState): number[] {
  const out = [f.gold];
  for (const [id, n] of f.pts) out.push(id, n);
  return out;
}

export function decodeFlip(a: unknown): { gold: number; pts: Map<number, number> } | undefined {
  if (!Array.isArray(a) || !a.length) return undefined;
  const pts = new Map<number, number>();
  for (let i = 1; i + 1 < a.length; i += 2) if (typeof a[i] === 'number' && typeof a[i + 1] === 'number') pts.set(a[i], a[i + 1]);
  return { gold: typeof a[0] === 'number' ? a[0] : -1, pts };
}

/** « 1 250 » (a thin space between thousands, like a pinball's counter). */
export const flipFmt = (n: number) => String(Math.max(0, Math.floor(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// The pinball tables, symmetric about their middle (every corner is a start). 'O' a bumper, '#' a wall, 'o' cork.
const TABLES: { name: string; map: string[] }[] = [
  {
    name: 'La salle de jeux',
    map: [
      '......................',
      '......................',
      '...O......##......O...',
      '......................',
      '.......O......O.......',
      '..#................#..',
      '..#......O..O......#..',
      '......................',
      '....O.....OO.....O....',
      '......................',
      '..#......O..O......#..',
      '..#................#..',
      '.......O......O.......',
      '......................',
      '...O......##......O...',
      '......................',
      '......................',
    ],
  },
  {
    name: 'La fête foraine',
    map: [
      '......................',
      '......................',
      '......O........O......',
      '.........O..O.........',
      '..##..............##..',
      '......................',
      '.....O....##....O.....',
      '..O................O..',
      '........O....O........',
      '..O................O..',
      '.....O....##....O.....',
      '......................',
      '..##..............##..',
      '.........O..O.........',
      '......O........O......',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Le grand huit',
    map: [
      '......................',
      '......................',
      '....oo..O....O..oo....',
      '......................',
      '..O.......OO.......O..',
      '.......#......#.......',
      '.....O.#......#.O.....',
      '.......#......#.......',
      '...O.....O..O.....O...',
      '.......#......#.......',
      '.....O.#......#.O.....',
      '.......#......#.......',
      '..O.......OO.......O..',
      '......................',
      '....oo..O....O..oo....',
      '......................',
      '......................',
    ],
  },
];
export const FLIP_TABLES = TABLES.length;

/** The table of a round: the three in turn, every third round by night (the bumpers glow like at the fair). */
export function flipArena(round: number): ParsedLevel {
  const r = Math.max(0, Math.floor(round));
  const def = TABLES[r % TABLES.length];
  const lvl = parseLevel({ name: `Le flipper · ${def.name}`, map: def.map });
  const corners: [number, number][] = [[1, 1], [W - 2, H - 2], [W - 2, 1], [1, H - 2]];
  lvl.spawns = corners.map(([cx, cy]) => nearestFree(lvl.tiles, cx, cy));
  lvl.enemies = [];
  lvl.night = r % 3 === 2;
  lvl.storm = false;
  lvl.wind = undefined;
  lvl.fog = undefined;
  lvl.blizzard = undefined;
  return lvl;
}
