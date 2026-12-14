// The fog (iteration 26): on some tables, banks of mist drift slowly across the board. A tank deep inside a bank cannot
// be made out from afar: the AI loses it, and on screen it disappears under the mist. Up close (FOG_SIGHT), or for an
// instant after it fires, it shows again. Like the wind, the banks are a pure function of the level's fog seed and of
// the simulation tick: the server, the client and the AI all see the same mist at the same time, nothing travels on the wire.
import { H, TICK_RATE, W } from './constants';

/** How many banks of mist drift over a foggy table. */
export const FOG_BANKS = 5;
/** Within this distance (tiles, plus the target's radius), a tank sees through the mist. */
export const FOG_SIGHT = 2.2;
/** Density from which a tank is hidden (0 clear, 1 the heart of a bank). */
export const FOG_HIDE = 0.5;

export interface FogBank { x: number; y: number; r: number }

interface BankPath { px: number; py: number; fx: number; fy: number; r: number }

// a tiny xorshift of its own, so that this file depends on nothing but the constants
function stream(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const paths = new Map<number, BankPath[]>();
function pathsOf(seed: number): BankPath[] {
  let p = paths.get(seed);
  if (!p) {
    const r = stream(seed * 977 + 13);
    p = [];
    for (let i = 0; i < FOG_BANKS; i++) {
      p.push({ px: 34 + r() * 26, py: 26 + r() * 22, fx: r() * Math.PI * 2, fy: r() * Math.PI * 2, r: 3 + r() * 1.1 });
    }
    if (paths.size > 64) paths.clear();
    paths.set(seed, p);
  }
  return p;
}

/** Where the banks of mist are at that tick: centres (tiles) and radii. They wander the whole table on slow Lissajous loops. */
export function fogBanks(seed: number, tick: number, out: FogBank[] = []): FogBank[] {
  const s = tick / TICK_RATE, ps = pathsOf(seed);
  out.length = ps.length;
  for (let i = 0; i < ps.length; i++) {
    const p = ps[i];
    const b = out[i] ?? (out[i] = { x: 0, y: 0, r: 0 });
    b.x = W / 2 + (W / 2 - 2.2) * Math.sin((s * Math.PI * 2) / p.px + p.fx);
    b.y = H / 2 + (H / 2 - 2) * Math.sin((s * Math.PI * 2) / p.py + p.fy);
    b.r = p.r;
  }
  return out;
}

/** Density of the mist at (x, y) among those banks: 0 in the clear, 1 in the heart of a bank (the inner 45 % of its radius). */
export function fogDensity(banks: FogBank[], x: number, y: number): number {
  let best = 0;
  for (const b of banks) {
    const d = Math.hypot(x - b.x, y - b.y);
    const k = (b.r - d) / (b.r * 0.55);
    if (k > best) best = k;
  }
  return best > 1 ? 1 : best;
}

/** Is a tank at (x, y) lost in the mist for someone at (sx, sy)? (r: the tank's radius) */
export function fogHides(banks: FogBank[], x: number, y: number, sx: number, sy: number, r = 0): boolean {
  const d = FOG_SIGHT + r;
  if ((x - sx) ** 2 + (y - sy) ** 2 < d * d) return false;
  return fogDensity(banks, x, y) >= FOG_HIDE;
}

// « La tempête de sable » (iteration 93): a table with both fog and wind is a sandstorm. Instead of wandering banks, a
// wall of sand (SAND_FRONT banks side by side, across the wind) sweeps the whole table along the wind's main direction,
// then a calm of SAND_CALM seconds, then the next wall; a little dust devil wanders on its own. Still a pure function of
// the seed, the wind and the tick: nothing more travels on the wire.

/** Banks in the wall of sand, and in all (the wall plus one dust devil). */
export const SAND_FRONT = 7;
export const SAND_BANKS = SAND_FRONT + 1;
/** The most banks a table can have (the fog's shader is sized for it). */
export const FOG_MAX = Math.max(FOG_BANKS, SAND_BANKS);
/** Speed of the wall of sand (tiles/s), and the calm between two walls (s). */
export const SAND_SPEED = 1.5;
export const SAND_CALM = 9;
/** Seconds of warning before the wall reaches the table (« La tempête arrive ! »). */
export const SAND_WARN = 3;

interface Front { ux: number; uy: number; vx: number; vy: number; eu: number; ev: number; r: number; travel: number; cycle: number; phase: number }
const fronts = new Map<string, Front>();
function frontOf(seed: number, wind: number): Front {
  const key = `${seed}:${wind}`;
  let f = fronts.get(key);
  if (!f) {
    const ux = Math.cos(wind), uy = Math.sin(wind);
    const eu = (W * Math.abs(ux) + H * Math.abs(uy)) / 2, ev = (W * Math.abs(uy) + H * Math.abs(ux)) / 2;
    const r = Math.max(3.6, (2 * ev) / (SAND_FRONT - 1) / 1.3); // neighbours overlap enough for a wall with no gap
    const travel = (2 * (eu + r)) / SAND_SPEED;
    const cycle = travel + SAND_CALM;
    f = { ux, uy, vx: -uy, vy: ux, eu, ev, r, travel, cycle, phase: cycle - 2 - (stream(seed * 613 + 7)() * 2) }; // the first wall comes in some 2 to 4 s
    if (fronts.size > 64) fronts.clear();
    fronts.set(key, f);
  }
  return f;
}

/** Seconds into the current cycle of the storm: the wall crosses during [0, travel), then the calm. */
function sandClock(f: Front, tick: number) {
  const s = tick / TICK_RATE + f.phase;
  return ((s % f.cycle) + f.cycle) % f.cycle;
}

/** Where the banks of a sandstorm are at that tick (see above). */
export function sandBanks(seed: number, wind: number, tick: number, out: FogBank[] = []): FogBank[] {
  const f = frontOf(seed, wind), s = tick / TICK_RATE;
  const k = sandClock(f, tick);
  // how far along the wind the wall is, from the centre of the table: it comes in upwind and leaves downwind
  const at = k < f.travel ? -(f.eu + f.r) + k * SAND_SPEED : f.eu + f.r + 50;
  out.length = SAND_BANKS;
  const sp = (2 * f.ev) / (SAND_FRONT - 1);
  for (let i = 0; i < SAND_FRONT; i++) {
    const b = out[i] ?? (out[i] = { x: 0, y: 0, r: 0 });
    const ragged = 0.9 * Math.sin(s * 0.7 + i * 2.1 + seed); // a ragged wall, not a ruler
    const across = -f.ev + i * sp + 0.5 * Math.sin(s * 0.45 + i * 1.3);
    b.x = W / 2 + f.ux * (at + ragged) + f.vx * across;
    b.y = H / 2 + f.uy * (at + ragged) + f.vy * across;
    b.r = f.r * (0.94 + 0.08 * Math.sin(s * 0.9 + i * 0.8));
  }
  const p = pathsOf(seed)[0];
  const d = out[SAND_FRONT] ?? (out[SAND_FRONT] = { x: 0, y: 0, r: 0 });
  d.x = W / 2 + (W / 2 - 3) * Math.sin((s * Math.PI * 2) / (p.px * 0.6) + p.fx);
  d.y = H / 2 + (H / 2 - 3) * Math.sin((s * Math.PI * 2) / (p.py * 0.6) + p.fy);
  d.r = 2.3;
  return out;
}

/** Seconds before the next wall of sand reaches the table (0 while one crosses it). */
export function sandIn(seed: number, wind: number, tick: number): number {
  const f = frontOf(seed, wind), k = sandClock(f, tick);
  const enter = (f.r * 0.6) / SAND_SPEED; // its dense heart touches the edge of the table a little after the circles do
  if (k < f.travel - enter) return Math.max(0, enter - k);
  return f.cycle - k + enter;
}

/** The banks of mist of a table: a sandstorm when the wind blows too (iteration 93), plain fog otherwise. */
export function stormBanks(seed: number, wind: number | undefined, tick: number, out: FogBank[] = []): FogBank[] {
  return wind === undefined ? fogBanks(seed, tick, out) : sandBanks(seed, wind, tick, out);
}
