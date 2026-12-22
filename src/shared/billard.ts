// « Le billard » (iteration 106): a free-for-all on a green baize table with six pockets (pits). Ten billiard balls
// stand racked in a triangle in the middle. Every shell that hits a ball sends it rolling away from the impact (the
// way a cue would), tanks push them with their hull, a mine's blast scatters them, and balls knock into one another.
// A ball that rolls into a pocket scores for the tank that touched it last: 1 point, BILLARD_BLACK for the black one.
// When the table is empty (or the clock runs out), the most points take the round. First to BILLARD_TARGET rounds.
import { H, Tile, W } from './constants';
import { nearestFree, parseLevel, type ParsedLevel } from './levels';

export const BILLARD_TARGET = 3; // rounds to win the game
export const BILLARD_ROUND = 90; // seconds a round lasts at most
export const BILLARD_HURRY = 15; // seconds left on the clock when it turns red
export const BILLARD_RESPAWN = 2.5; // seconds before a destroyed tank is back at its corner
export const BILLE_R = 0.3; // radius of a ball (a tank is 0.36)
export const BILLE_KICK = 5.4; // speed a shell gives a ball (tiles/s)
export const BILLE_PUSH = 2.4; // speed of a ball pushed by a tank driving into it
export const BILLE_BLAST = 6.5; // speed a mine's blast throws a ball at, right next to it
export const BILLE_MAX = 10; // a ball never rolls faster than this
export const BILLE_DRAG = 0.42; // a ball slows down by this fraction each second (felt)
export const BILLE_BOUNCE = 0.8; // speed it keeps when it bounces off a cushion (a wall, the edge of the table)
export const BILLE_CLACK = 0.94; // speed two balls keep along the line between them when they meet
export const POCKET_PULL = 3.2; // a ball hanging over the lip of a pocket is drawn in (tiles/s²)
export const BILLARD_BLACK = 3; // points of the black ball
/** The balls: index 0 is the black one, the others are plain colours (1 point each). */
export const BILLES = [0x0b0b0e, 0xf2c230, 0x2f6fe0, 0xe0453a, 0x7a3fc0, 0xf08a24, 0x2aa05a, 0x8c2f2a, 0xf06aa8, 0x22b3b8] as const;
/** The number painted on each ball (the black one is the 8). */
export const BILLE_NUMBERS = [8, 1, 2, 3, 4, 5, 6, 7, 9, 10] as const;
export const billePoints = (kind: number) => (kind === 0 ? BILLARD_BLACK : 1);
/** Every point on the table at the start of a round. */
export const BILLARD_TOTAL = BILLES.reduce<number>((n, _c, k) => n + billePoints(k), 0);

export interface Bille {
  id: number;
  kind: number; // index in BILLES (0: the black one)
  x: number; y: number;
  vx: number; vy: number;
  last: number; // the tank that touched it last (it scores the pocket)
}

/** The table of a round, kept by the simulation. */
export interface BillardState {
  balls: Bille[];
  pts: Map<number, number>; // tank id → points this round
  pockets: [number, number][]; // the middle of each pocket (for the AI)
  time: number; // seconds of play in this round
  potted: number; // balls in the pockets so far
  /** « Le curling » (iteration 109): the same table runs the stones on the ice (see curling.ts); a stone's kind is its owner. */
  curl?: boolean;
  /** « Le curling »: counts of the house so far (one every CURL_TALLY seconds). */
  tallies?: number;
}

/** The pockets of a table: groups of pit cells that touch, each one's middle. */
export function pocketsOf(tiles: number[]): [number, number][] {
  const seen = new Set<number>();
  const out: [number, number][] = [];
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i] !== Tile.Hole || seen.has(i)) continue;
    const q = [i];
    seen.add(i);
    let sx = 0, sy = 0;
    for (let k = 0; k < q.length; k++) {
      const c = q[k], cx = c % W, cy = Math.floor(c / W);
      sx += cx + 0.5; sy += cy + 0.5;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, n = ny * W + nx;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(n) || tiles[n] !== Tile.Hole) continue;
        seen.add(n);
        q.push(n);
      }
    }
    out.push([sx / q.length, sy / q.length]);
  }
  return out;
}

/** The rack: a triangle pointing left, in the middle of the table, the black ball in the heart of it. */
export function rackBalls(firstId: number): Bille[] {
  const out: Bille[] = [];
  const gap = BILLE_R * 2 + 0.03;
  const ax = W / 2 - 1.3, ay = H / 2;
  let colour = 1;
  for (let row = 0; row < 4; row++) {
    for (let j = 0; j <= row; j++) {
      const black = row === 2 && j === 1;
      out.push({ id: firstId + out.length, kind: black ? 0 : colour++, x: ax + row * gap * 0.87, y: ay + (j - row / 2) * gap, vx: 0, vy: 0, last: 0 });
    }
  }
  return out;
}

export function newBillard(tiles: number[], firstId: number): BillardState {
  return { balls: rackBalls(firstId), pts: new Map(), pockets: pocketsOf(tiles), time: 0, potted: 0 };
}

/** The winner of a round: the most points (0 on a tie at the top, or when nobody scored). */
export function billardLeader(pts: Map<number, number>): number {
  let best = 0, who = 0, tie = false;
  for (const [id, n] of pts) {
    if (n > best) { best = n; who = id; tie = false; }
    else if (n === best && n > 0) tie = true;
  }
  return tie ? 0 : who;
}

/** For the snapshots: [balls, then id, x, y, kind for each one, then pairs (tankId, points)]. */
export function encodeBillard(s: BillardState): number[] {
  const out: number[] = [s.balls.length];
  for (const b of s.balls) out.push(b.id, Math.round(b.x * 100) / 100, Math.round(b.y * 100) / 100, b.kind);
  for (const [id, n] of s.pts) out.push(id, n);
  return out;
}

export interface NetBille { id: number; x: number; y: number; kind: number }

export function decodeBillard(a: unknown): { balls: NetBille[]; pts: Map<number, number> } | undefined {
  if (!Array.isArray(a) || !a.length || typeof a[0] !== 'number') return undefined;
  const n = Math.max(0, Math.min(32, Math.floor(a[0])));
  const balls: NetBille[] = [];
  for (let i = 0; i < n; i++) {
    const o = 1 + i * 4;
    const [id, x, y, kind] = [a[o], a[o + 1], a[o + 2], a[o + 3]];
    if (typeof id === 'number' && typeof x === 'number' && typeof y === 'number' && typeof kind === 'number') balls.push({ id, x, y, kind });
  }
  const pts = new Map<number, number>();
  for (let i = 1 + n * 4; i + 1 < a.length; i += 2) if (typeof a[i] === 'number' && typeof a[i + 1] === 'number') pts.set(a[i], a[i + 1]);
  return { balls, pts };
}

// The tables. '_' a pocket (a pit: tanks stay out, balls drop in, shells fly over), '#' a wall, 'o' cork.
const TABLES: { name: string; map: string[] }[] = [
  {
    name: 'Le tapis vert',
    map: [
      '__........__........__',
      '_...................._',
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
      '_...................._',
      '__........__........__',
    ],
  },
  {
    name: 'Le café du coin',
    map: [
      '__........__........__',
      '_...................._',
      '......................',
      '......................',
      '.....#..........#.....',
      '......................',
      '......................',
      '..o................o..',
      '..o................o..',
      '..o................o..',
      '......................',
      '......................',
      '.....#..........#.....',
      '......................',
      '......................',
      '_...................._',
      '__........__........__',
    ],
  },
  {
    name: 'Le grand salon',
    map: [
      '__........__........__',
      '_...................._',
      '......................',
      '...##............##...',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '...##............##...',
      '......................',
      '_...................._',
      '__........__........__',
    ],
  },
];
export const BILLARD_TABLES = TABLES.length;

/** The table of a round (they take turns), a start near each corner, every tank facing the rack. */
export function billardArena(round: number): ParsedLevel {
  const r = Math.max(0, Math.floor(round));
  const def = TABLES[r % TABLES.length];
  const lvl = parseLevel({ name: `Le billard · ${def.name}`, map: def.map });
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
