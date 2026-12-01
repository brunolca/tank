// « La peinture » (iteration 67): a free-for-all where the table is the score. Every tank leaves a trail of its own
// colour on the floor it drives over; every ricochet of its shells splashes a blot of paint where it hits the wall, the
// blast of its mines throws a big one, and a tank it destroys bursts into a blot of its colour. Paint covers paint. When
// the clock runs out, the tank that covers the most of the floor takes the round. Destroyed tanks come back at their
// corner a moment later. First to PAINT_TARGET rounds.
import { H, Tile, W } from './constants';
import { versusArena, type ParsedLevel } from './levels';

export const PAINT_TARGET = 3; // rounds to win the game
export const PAINT_ROUND = 60; // seconds a round lasts
export const PAINT_HURRY = 10; // seconds left on the clock when it turns red
export const PAINT_RESPAWN = 2.5; // seconds before a destroyed tank is back at its corner
export const PAINT_SPLASH = 0.95; // radius of the blot a ricochet leaves (in tiles)
export const PAINT_BURST = 1.35; // radius of the blot a destroyed tank bursts into, in the colour of who did it
export const PAINT_NET = 3; // ticks between two copies of the canvas in the snapshots (10 a second)
/** The colours of the pots (the banner, the floaters). */
export const PAINT_COLOR = 0xff6fa8;

/** The paint of a round, kept by the simulation. */
export interface PaintState {
  grid: number[]; // per cell: the tank id whose colour covers it (0: bare wood, or not paintable)
  open: number; // cells that can be painted
  time: number; // seconds of play in this round
  dirty: boolean; // changed since the last copy went out
  net?: string; // the last copy sent
}

/** Floor that takes paint: bare floor and lowered gates (not walls, pits, portals, mirrors…). */
export const paintable = (tile: number) => tile === Tile.Empty || tile === Tile.RedDown || tile === Tile.BlueDown;

export function newPaint(tiles: number[]): PaintState {
  let open = 0;
  for (const t of tiles) if (paintable(t)) open++;
  return { grid: new Array(W * H).fill(0), open: Math.max(1, open), time: 0, dirty: true };
}

/** The arenas of the versus, in yet another order, always by daylight and without storm, fog or blizzard: the paint must be seen. */
export function paintArena(round: number): ParsedLevel {
  const lvl = versusArena(round * 3 + 7);
  lvl.name = 'La peinture';
  lvl.night = false;
  lvl.storm = false;
  lvl.fog = undefined;
  lvl.blizzard = undefined;
  return lvl;
}

/** Cells of each colour: tank id → cells. */
export function paintCounts(grid: ArrayLike<number>): Map<number, number> {
  const out = new Map<number, number>();
  for (let i = 0; i < grid.length; i++) { const id = grid[i]; if (id) out.set(id, (out.get(id) ?? 0) + 1); }
  return out;
}

/** The winner of a round: the most cells (0 on a tie at the top, or when nobody painted anything). */
export function paintLeader(counts: Map<number, number>): number {
  let best = 0, who = 0, tie = false;
  for (const [id, n] of counts) {
    if (n > best) { best = n; who = id; tie = false; }
    else if (n === best && n > 0) tie = true;
  }
  return tie ? 0 : who;
}

/** Canvas for the snapshots: one character per cell, '0' bare, then '0' + tank id (ids beyond 74 are left bare). */
export function encodePaint(grid: number[]): string {
  let s = '';
  for (const id of grid) s += String.fromCharCode(48 + (id > 0 && id < 75 ? id : 0));
  return s;
}

export function decodePaint(s: string): number[] {
  const out = new Array(W * H).fill(0);
  if (typeof s !== 'string') return out;
  for (let i = 0; i < out.length && i < s.length; i++) { const n = s.charCodeAt(i) - 48; out[i] = n > 0 && n < 75 ? n : 0; }
  return out;
}

/** Percentage of the paintable floor, rounded down (the scoreboard). */
export const paintPct = (cells: number, open: number) => Math.floor((cells / Math.max(1, open)) * 100);
