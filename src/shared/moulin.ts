// « Les moulins » (iteration 63): a windmill on its round tower. The tower stops tanks and shells like a wall; its four
// sails turn flat above the table, over the tanks (they drive underneath), and a shell that meets a sail is batted
// away, « Tac ! »: it ricochets off the sail like off a wall that turns (one bounce used up), and a sail that catches up
// with a shell sends it off along its sweep. In the wind the sails follow the gusts (they crawl in a lull, they race in
// a gust), and every « Clac ! » of the switches turns them the other way round.
// Everything here is a pure function of the mill's state, so the server, the AI and the client agree on the sails.
import { BULLET_R, Tile, W } from './constants';

/** Map character of a windmill. */
export const MILL_CHAR = 'Y';
/** Reach of a sail, from the centre of the tower to its tip (tiles). */
export const MILL_R = 1.75;
/** Sails start this far from the centre (inside, the tower itself stops the shells). */
export const MILL_HUB = 0.4;
/** Half the width of a sail (tiles). */
export const MILL_HALF = 0.2;
/** Sails per mill. */
export const MILL_SAILS = 4;
/** Turning speed of the sails on a still day (radians per second). */
export const MILL_SPIN = 0.85;
/** In the wind: the speed is MILL_SPIN × (MILL_LULL + MILL_GUST × gust), gust going from 0.1 to 1 (see wind.ts). */
export const MILL_LULL = 0.25;
export const MILL_GUST = 1.6;

export interface Mill {
  /** Its cell (y × W + x). */
  cell: number;
  x: number;
  y: number;
  /** Angle of its first sail (radians, grid axes: 0 toward +x, π/2 toward +y). */
  a: number;
  /** +1 or −1: which way it turns. */
  dir: number;
  /**
   * « Le Grand Moulin » (iteration 65): the boss whose tower this is (it rolls along with it; cell −1), the reach and hub
   * of its giant sails, and their own turning speed (radians per second, before `dir`).
   */
  owner?: number;
  r?: number;
  hub?: number;
  w?: number;
}

/** « Le Grand Moulin » (iteration 65): reach of its giant sails, where they start (its hull stops the shells inside), and their speed (calm, then enraged). */
export const GRAND_MILL_R = 2.55;
export const GRAND_MILL_HUB = 0.74;
export const GRAND_MILL_SPIN: [number, number] = [0.7, 1.15];

/** The giant mill riding on the boss `owner`, at (x, y). */
export function grandMill(owner: number, x: number, y: number): Mill {
  return { cell: -1, x, y, a: 0.3, dir: 1, owner, r: GRAND_MILL_R, hub: GRAND_MILL_HUB, w: GRAND_MILL_SPIN[0] };
}

/** How fast this mill turns, signed (its own speed for the Grand Moulin, the table's otherwise). */
export const millW = (m: Mill, spin: number) => m.dir * (m.w ?? spin);

const STEP = (Math.PI * 2) / MILL_SAILS;

/** The windmills of a table, in the order of their cells (the order of the 'R' field of the snapshots). */
export function newMills(tiles: ArrayLike<number>): Mill[] {
  const out: Mill[] = [];
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i] !== Tile.Mill) continue;
    const x = i % W, y = (i / W) | 0;
    // neighbours turn opposite ways like gears, and each starts at its own angle
    out.push({ cell: i, x: x + 0.5, y: y + 0.5, a: (out.length * 0.61) % STEP, dir: (x + y) % 2 ? -1 : 1 });
  }
  return out;
}

/** How fast the sails turn (radians per second), with the gust of the moment when the table is windy. */
export function millSpeed(gust?: number): number {
  return gust === undefined ? MILL_SPIN : MILL_SPIN * (MILL_LULL + MILL_GUST * gust);
}

/** Keep an angle within [0, 2π). */
export function wrapAngle(a: number): number {
  const t = Math.PI * 2;
  return ((a % t) + t) % t;
}

/**
 * The sail of a mill at (mx, my), whose first sail points at a, that a round thing of radius r at (x, y) touches: its
 * angle (radians), or NaN when it touches none.
 */
export function sailAt(a: number, mx: number, my: number, x: number, y: number, r = BULLET_R, len = MILL_R, hub = MILL_HUB): number {
  const dx = x - mx, dy = y - my;
  const d2 = dx * dx + dy * dy, reach = len + r;
  if (d2 > reach * reach || d2 < hub * hub) return NaN;
  const d = Math.sqrt(d2);
  let rel = (Math.atan2(dy, dx) - a) % STEP;
  if (rel < 0) rel += STEP;
  if (rel > STEP / 2) rel -= STEP; // to the nearest sail
  return Math.abs(Math.sin(rel)) * d < MILL_HALF + r && Math.cos(rel) * d < reach ? Math.atan2(dy, dx) - rel : NaN;
}

/** Does a round thing of radius r at (x, y) touch one of the sails? */
export function sailHit(a: number, mx: number, my: number, x: number, y: number, r = BULLET_R, len = MILL_R, hub = MILL_HUB): boolean {
  return !Number.isNaN(sailAt(a, mx, my, x, y, r, len, hub));
}

/**
 * A shell at (x, y) flying at (vx, vy) meets the sail at angle `sail` of a mill at (mx, my) turning at `w` rad/s (signed):
 * its new speed (the same as before: it ricochets off the sail, and leaves the side of the sail it is on faster than the
 * sail sweeps after it) and where to put it so that it is clear of the cloth.
 */
export function batShell(sail: number, w: number, mx: number, my: number, x: number, y: number, vx: number, vy: number): { x: number; y: number; vx: number; vy: number } {
  const ex = Math.cos(sail), ey = Math.sin(sail), nx = -ey, ny = ex;
  const along = (x - mx) * ex + (y - my) * ey, off = (x - mx) * nx + (y - my) * ny;
  const side = off >= 0 ? 1 : -1;
  const sp = Math.hypot(vx, vy) || 1;
  let vn = vx * nx + vy * ny, vt = vx * ex + vy * ey;
  if (vn * side < 0) vn = -vn; // a ricochet off the cloth
  const sweep = w * Math.max(0, along) * side; // how fast the sail comes after the shell, on its side (> 0: it chases it)
  const need = Math.min(sp * 0.95, Math.max(0, sweep) + 0.6);
  if (vn * side < need) {
    vn = side * need;
    vt = (vt >= 0 ? 1 : -1) * Math.sqrt(Math.max(0, sp * sp - vn * vn));
  }
  const k = sp / (Math.hypot(vn, vt) || 1);
  vn *= k; vt *= k;
  const clear = side * (MILL_HALF + BULLET_R + 0.02);
  return { x: mx + ex * along + nx * clear, y: my + ey * along + ny * clear, vx: ex * vt + nx * vn, vy: ey * vt + ny * vn };
}

/**
 * Where along the straight flight from (x0, y0) to (x1, y1), leaving at time t0 at `speed` tiles/s, a sail of one of
 * the mills would stop the shell, the mills turning on at `spin` rad/s: the fraction of the flight (0 to 1), or −1 when
 * the way is clear. Used by the AI not to waste its shells on the sails.
 */
export function sailOnFlight(mills: readonly Mill[], spin: number, x0: number, y0: number, x1: number, y1: number, t0: number, speed: number): number {
  const len = Math.hypot(x1 - x0, y1 - y0);
  if (len < 1e-6 || !mills.length) return -1;
  let best = -1;
  for (const m of mills) {
    // only the part of the flight inside the circle of the sails
    const fx = x0 - m.x, fy = y0 - m.y, ux = (x1 - x0) / len, uy = (y1 - y0) / len;
    const len0 = m.r ?? MILL_R, w = millW(m, spin);
    const b = fx * ux + fy * uy, c = fx * fx + fy * fy - (len0 + BULLET_R) ** 2;
    const disc = b * b - c;
    if (disc <= 0) continue;
    const s0 = Math.max(0, -b - Math.sqrt(disc)), s1 = Math.min(len, -b + Math.sqrt(disc));
    for (let s = s0; s <= s1; s += 0.08) {
      if (best >= 0 && s / len >= best) break;
      const t = t0 + s / speed;
      if (sailHit(m.a + w * t, m.x, m.y, x0 + ux * s, y0 + uy * s, BULLET_R, len0, m.hub)) { best = s / len; break; }
    }
  }
  return best;
}
