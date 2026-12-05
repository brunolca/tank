// « Le Chalutier » (iteration 75): the ninth boss, a toy trawler on tracks: a teal hull with a white wheelhouse, a red
// funnel and a yellow derrick at the stern. Behind it, on two ropes, it drags its trawl: a big net that sweeps the floor
// TRAWL_LEN behind its stern and swings round when it turns (the end follows it like a rope). A foe the trawl brushes
// is caught in it (the Pêcheur's net: no driving, no aiming, no shooting for TRAWL_TIME seconds), then gets TRAWL_SLIP
// seconds to slip away before it can be caught again. Shells, mines and crates are not its business: they pass over it.
// Every TRAWL_EVERY seconds it sounds its horn (TRAWL_WARN seconds, holding still) and casts « le coup de filet »: a fan
// of TRAWL_NETS Pêcheur nets toward its nearest foe. Between two casts it sweeps: it drives right past a foe, so that its
// trawl goes over it. The client draws the trawl from the boss's own positions (same rope rule, see trawlTail): nothing
// new goes on the wire but the tank kind (older tabs see a Colosse, nets as shells, the caught tank in an ice cube).

/** Length of the trawl, from the stern to the far end of the net (tiles). */
export const TRAWL_LEN = 2.5;
/** Half-width of the net round its line (on top of a tank's radius). */
export const TRAWL_HALF = 0.16;
/** Only the far part of the line is net (the ropes before it catch nothing): from this fraction of TRAWL_LEN on. */
export const TRAWL_MOUTH = 0.35;
/** Seconds a tank stays caught in the trawl, then seconds it cannot be caught again. */
export const TRAWL_TIME = 1.35;
export const TRAWL_SLIP = 1.6;
/** « Le coup de filet »: horn time, then seconds between two casts (calm, enraged), nets per cast and their spread. */
export const TRAWL_WARN = 0.9;
export const TRAWL_EVERY: [number, number] = [6.2, 4.6];
export const TRAWL_NETS: [number, number] = [3, 5];
export const TRAWL_FAN = 0.3;
/** The sweep: seconds between two runs past a foe, how far past it to aim, how long a run may last. */
export const SWEEP_EVERY = 3.2;
export const SWEEP_PAST = 2.6;
export const SWEEP_MAX = 4.5;
/** Colours: hull (also ENEMY_COLORS), wheelhouse, funnel, derrick. */
export const TRAWLER_COLOR = 0x1f7f7a;
export const WHEELHOUSE_COLOR = 0xf4efe2;
export const FUNNEL_COLOR = 0xd33a2c;
export const DERRICK_COLOR = 0xf2b632;

/** The trawler's state: the far end of its trawl, and its sweep. */
export interface TrawlState {
  /** Far end of the trawl (it follows the stern at TRAWL_LEN, like a rope). */
  tx: number;
  ty: number;
  /** Seconds until the next sweep run, and seconds left in the current one (0: not sweeping). */
  sweepT: number;
  run: number;
}

/** The stern of a hull at (x, y) heading `body`, where the ropes are tied. */
export function trawlStern(x: number, y: number, body: number, r: number): [number, number] {
  return [x - Math.cos(body) * r * 0.85, y - Math.sin(body) * r * 0.85];
}

/**
 * The far end of the trawl after the stern moved to (sx, sy): it is pulled straight toward the stern and stays TRAWL_LEN
 * from it (a rope, never a rod), kept on the table. The server and the client both use it.
 */
export function trawlTail(sx: number, sy: number, tx: number, ty: number, body: number, W: number, H: number): [number, number] {
  let dx = tx - sx, dy = ty - sy;
  const d = Math.hypot(dx, dy);
  if (d < 1e-3) { dx = -Math.cos(body); dy = -Math.sin(body); } else { dx /= d; dy /= d; }
  const x = Math.min(W - 0.3, Math.max(0.3, sx + dx * TRAWL_LEN));
  const y = Math.min(H - 0.3, Math.max(0.3, sy + dy * TRAWL_LEN));
  return [x, y];
}

/** Distance from (px, py) to the netted part of the trawl from (sx, sy) to (tx, ty). */
export function trawlDist(sx: number, sy: number, tx: number, ty: number, px: number, py: number): number {
  const ax = sx + (tx - sx) * TRAWL_MOUTH, ay = sy + (ty - sy) * TRAWL_MOUTH;
  const vx = tx - ax, vy = ty - ay;
  const L2 = vx * vx + vy * vy;
  const u = L2 > 0 ? Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L2)) : 0;
  return Math.hypot(ax + vx * u - px, ay + vy * u - py);
}
