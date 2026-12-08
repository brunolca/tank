// « Le rallye » (iteration 82): a free-for-all race. Four checkpoints (wooden arches with a chequered banner) stand on
// the diagonals of the table, one in front of each corner. Every tank starts beside its own checkpoint and must pass
// the four of them in order, clockwise, RALLY_LAPS times: its own arch is its finish line. Shells, mines and crates
// are all still there: a destroyed tank comes back RALLY_RESPAWN seconds later at the last checkpoint it passed. The
// first to cross its finish line takes the round; when the clock runs out, the one furthest along does (the first to
// get there, on a tie). First to RALLY_TARGET rounds.
import { H, QUICK, Tile, W, isSolidTank } from './constants';
import { versusArena, type ParsedLevel } from './levels';

export const RALLY_TARGET = 3; // rounds to win the game
export const RALLY_LAPS = 2; // laps of the race
export const RALLY_GATES = 4; // checkpoints on the table
export const RALLY_ROUND = 90; // seconds a round lasts at most
export const RALLY_HURRY = 15; // seconds left on the clock when it turns red
export const RALLY_RESPAWN = 2; // seconds before a destroyed tank is back at its last checkpoint
export const RALLY_PASS = 0.85; // how close to the middle of an arch a tank must drive to pass it
/** The colour of the arches' banners, of the floaters and of the scoreboard. */
export const RALLY_COLOR = 0xffd24a;
/** Passages that finish the race. */
export const RALLY_TOTAL = RALLY_LAPS * RALLY_GATES;

/** The race of a round, kept by the simulation. */
export interface RallyState {
  gates: [number, number][]; // the checkpoints, clockwise from the top left
  start: Map<number, number>; // tank id → the index of its own checkpoint (its finish line)
  done: Map<number, number>; // tank id → checkpoints passed this round
  at: Map<number, number>; // tank id → seconds into the round of its last passage (ties at the end of the clock)
  time: number; // seconds of play in this round
  winner: number; // the tank that crossed its finish line first (0: not yet)
}

export const newRally = (gates: [number, number][]): RallyState => ({ gates, start: new Map(), done: new Map(), at: new Map(), time: 0, winner: 0 });

/** The checkpoint a tank must pass next (from its own checkpoint and how many it passed). */
export const rallyNext = (start: number, done: number) => (start + 1 + done) % RALLY_GATES;

/** The checkpoint nearest to a spot (a tank's own checkpoint, from where it starts). */
export function nearestGate(gates: [number, number][], x: number, y: number): number {
  let best = 0, bd = Infinity;
  gates.forEach(([gx, gy], i) => {
    const d = Math.hypot(gx - x, gy - y);
    if (d < bd - 1e-6) { bd = d; best = i; }
  });
  return best;
}

/** Cells a tank can drive to from (sx, sy), with the tiles as they are at the start (tunnels, bridges and portals pass). */
function reachable(tiles: number[], sx: number, sy: number): Uint8Array {
  const seen = new Uint8Array(W * H);
  const start = Math.floor(sy) * W + Math.floor(sx);
  if (start < 0 || start >= W * H) return seen;
  const queue = [start];
  seen[start] = 1;
  while (queue.length) {
    const c = queue.pop()!;
    const cx = c % W, cy = Math.floor(c / W);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = cx + dx, y = cy + dy;
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const n = y * W + x;
      if (seen[n] || isSolidTank(tiles[n])) continue;
      seen[n] = 1;
      queue.push(n);
    }
  }
  return seen;
}

/**
 * The arenas of the versus in yet another order, without the fog and the squalls (the arches must be seen), nor the
 * switch gates (an arch shut away behind a barrier would end a race), and the four checkpoints: the free cell nearest
 * to each of four spots on the diagonals, that every corner can drive to, well apart from each other and the spawns.
 */
export function rallyArena(round: number): ParsedLevel & { gates: [number, number][] } {
  let lvl = versusArena(round * 5 + 9);
  for (let k = 1; k < 30 && lvl.tiles.some((t) => t === Tile.Switch); k++) lvl = versusArena(round * 5 + 9 + k);
  lvl.name = 'Le rallye';
  lvl.fog = undefined;
  lvl.blizzard = undefined;
  const reach = lvl.spawns.map(([x, y]) => reachable(lvl.tiles, x, y));
  const spots: [number, number][] = [[5, 4], [W - 6, 4], [W - 6, H - 5], [5, H - 5]]; // clockwise from the top left
  const gates: [number, number][] = [];
  for (const [sx, sy] of spots) {
    let pick: [number, number] | undefined;
    for (let rad = 0; rad < 8 && !pick; rad++) {
      for (let dy = -rad; dy <= rad && !pick; dy++) for (let dx = -rad; dx <= rad; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== rad) continue;
        const x = sx + dx, y = sy + dy;
        if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) continue;
        const c = y * W + x;
        if (lvl.tiles[c] !== Tile.Empty || lvl.belts?.[c] === QUICK) continue;
        if (!reach.every((r) => r[c])) continue;
        if (lvl.spawns.some(([px, py]) => Math.hypot(px - x - 0.5, py - y - 0.5) < 2.5)) continue;
        if (gates.some(([gx, gy]) => Math.hypot(gx - x - 0.5, gy - y - 0.5) < 5)) continue;
        pick = [x + 0.5, y + 0.5];
        break;
      }
    }
    gates.push(pick ?? [sx + 0.5, sy + 0.5]);
  }
  return { ...lvl, gates };
}

/** The winner on time: the most checkpoints passed, the first to get there on a tie (0 when nobody passed any). */
export function rallyLeader(r: RallyState): number {
  let best = 0, at = Infinity, who = 0;
  for (const [id, n] of r.done) {
    const t = r.at.get(id) ?? Infinity;
    if (n > best || (n === best && n > 0 && t < at)) { best = n; at = t; who = id; }
  }
  return who;
}

/** For the snapshots: [id, checkpoints passed, next checkpoint, id, …]. */
export function encodeRally(r: RallyState): number[] {
  const out: number[] = [];
  for (const [id, s] of r.start) out.push(id, r.done.get(id) ?? 0, rallyNext(s, r.done.get(id) ?? 0));
  return out;
}

export function decodeRally(a: unknown): Map<number, { done: number; next: number }> | undefined {
  if (!Array.isArray(a)) return undefined;
  const out = new Map<number, { done: number; next: number }>();
  for (let i = 0; i + 2 < a.length; i += 3) {
    const [id, done, next] = [a[i], a[i + 1], a[i + 2]];
    if (typeof id === 'number' && typeof done === 'number' && typeof next === 'number') out.set(id, { done: Math.max(0, done | 0), next: ((next | 0) % RALLY_GATES + RALLY_GATES) % RALLY_GATES });
  }
  return out;
}

/** « Tour 2/3 » for a tank that passed `done` checkpoints. */
export const rallyLap = (done: number) => Math.min(RALLY_LAPS, Math.floor(done / RALLY_GATES) + 1);
