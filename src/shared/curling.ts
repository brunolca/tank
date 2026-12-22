// « Le curling » (iteration 109): a free-for-all on a frozen pond with a target (the house) painted in the middle.
// Every tank starts with CURL_STONES granite stones of its own colour, lined up in front of it. A shell strikes a stone
// and sends it gliding on the ice; unlike a billiard ball, a stone slows down evenly and stops dead, so a shot is dosed:
// one shell from rest carries it about CURL_REACH tiles, a second one on a moving stone adds to its speed. Stones knock
// into each other (knock the others out of the house!), tanks push them, a mine's blast scatters them, and the water
// holes swallow them. Every CURL_TALLY seconds « la maison compte » : each stone in the house scores for its owner,
// CURL_RING_PTS for the bullseye, the middle ring, the outer ring. Put your stones in early, keep them there, knock the
// others out. When the clock runs out, the most points take the round; first to CURL_TARGET rounds.
// The simulation runs it on the billiard machinery (`BillardState` with `curl` set; a stone's `kind` is its owner).
import { H, W } from './constants';
import { nearestFree, parseLevel, type ParsedLevel } from './levels';
import type { BillardState, Bille } from './billard';
import { pocketsOf } from './billard';

export const CURL_TARGET = 3; // rounds to win the game
export const CURL_ROUND = 60; // seconds a round lasts (it always ends on the clock)
export const CURL_TALLY = 3; // seconds between two counts of the house (the last one on the final whistle)
export const CURL_HURRY = 15; // seconds left on the clock when it turns red
export const CURL_RESPAWN = 2.5; // seconds before a destroyed tank is back at its corner
export const CURL_STONES = 3; // stones per tank
export const CURL_KICK = 4.6; // speed a shell gives a stone (tiles/s)
export const CURL_FRICTION = 2.0; // the ice takes this much speed off a stone every second (tiles/s²): it stops dead
export const CURL_DRAG = 0.05; // and a hint of drag on top (a fast stone loses a little more)
/** How far one shell carries a stone from rest (tiles): v² / 2a. */
export const CURL_REACH = (CURL_KICK * CURL_KICK) / (2 * CURL_FRICTION);
/** The house, in the middle of the table. */
export const HOUSE_X = W / 2, HOUSE_Y = H / 2;
/** Radii of the rings of the house (tiles, from its centre to a stone's centre), from the bullseye outwards. */
export const CURL_RINGS = [0.85, 1.75, 2.7] as const;
/** Points of a stone resting in each ring. */
export const CURL_RING_PTS = [3, 2, 1] as const;

/** Points a stone at (x, y) is worth right now (0 outside the house). */
export function stonePoints(x: number, y: number): number {
  const d = Math.hypot(x - HOUSE_X, y - HOUSE_Y);
  for (let i = 0; i < CURL_RINGS.length; i++) if (d <= CURL_RINGS[i]) return CURL_RING_PTS[i];
  return 0;
}

/** « La maison compte » : the stones in the house add their points to their owner's. Returns the stones that scored. */
export function curlTally(stones: Bille[], into: Map<number, number>): { stone: Bille; pts: number }[] {
  const out: { stone: Bille; pts: number }[] = [];
  for (const s of stones) {
    const p = stonePoints(s.x, s.y);
    if (!p) continue;
    into.set(s.kind, (into.get(s.kind) ?? 0) + p);
    out.push({ stone: s, pts: p });
  }
  return out;
}

/** What the house is worth to each tank right now (tank id → points), for the AI and the scoreboard. */
export function housePoints(stones: Bille[]): Map<number, number> {
  const out = new Map<number, number>();
  for (const s of stones) {
    const p = stonePoints(s.x, s.y);
    if (p) out.set(s.kind, (out.get(s.kind) ?? 0) + p);
  }
  return out;
}

/** The stones of a round: CURL_STONES side by side in front of each tank, between it and the house. */
export function curlStones(tanks: { id: number; x: number; y: number }[], firstId: number): Bille[] {
  const out: Bille[] = [];
  for (const t of tanks) {
    const dx = HOUSE_X - t.x, dy = HOUSE_Y - t.y, d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d;
    for (let i = 0; i < CURL_STONES; i++) {
      const off = (i - (CURL_STONES - 1) / 2) * 0.78;
      out.push({ id: firstId + out.length, kind: t.id, x: t.x + ux * 1.7 - uy * off, y: t.y + uy * 1.7 + ux * off, vx: 0, vy: 0, last: t.id });
    }
  }
  return out;
}

/** The pond of a round, once the tanks are on it (their ids are the owners of the stones). */
export function newCurling(tiles: number[], tanks: { id: number; x: number; y: number }[], firstId: number): BillardState {
  const pts = new Map<number, number>();
  for (const t of tanks) pts.set(t.id, 0);
  return { balls: curlStones(tanks, firstId), pts, pockets: pocketsOf(tiles), time: 0, potted: 0, curl: true, tallies: 0 };
}

// The ponds. '_' a hole in the ice (stones sink in, tanks stay out, shells fly over), '#' a wall, 'o' cork.
const PONDS: { name: string; map: string[] }[] = [
  {
    name: 'L’étang gelé',
    map: [
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Les trous d’eau',
    map: [
      '..........__..........',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '__..................__',
      '__..................__',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '..........__..........',
    ],
  },
  {
    name: 'Le chalet',
    map: [
      '......................',
      '......................',
      '.........oooo.........',
      '......................',
      '......................',
      '......................',
      '......................',
      '..o................o..',
      '..o................o..',
      '..o................o..',
      '......................',
      '......................',
      '......................',
      '......................',
      '.........oooo.........',
      '......................',
      '......................',
    ],
  },
];
export const CURL_PONDS = PONDS.length;

/** The pond of a round (they take turns), a start near each corner, every tank facing the house. */
export function curlArena(round: number): ParsedLevel {
  const r = Math.max(0, Math.floor(round));
  const def = PONDS[r % PONDS.length];
  const lvl = parseLevel({ name: `Le curling · ${def.name}`, map: def.map });
  const starts: [number, number][] = [[3, 3], [W - 4, H - 4], [W - 4, 3], [3, H - 4]];
  const spawns: [number, number][] = [];
  for (const [cx, cy] of starts) spawns.push(nearestFree(lvl.tiles, cx, cy, spawns));
  lvl.spawns = spawns;
  lvl.enemies = [];
  lvl.night = false;
  lvl.storm = false;
  lvl.wind = undefined;
  lvl.fog = undefined;
  lvl.blizzard = undefined;
  return lvl;
}
