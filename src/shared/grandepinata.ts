// « La Grande Piñata » (iteration 102): the twelfth boss, the Piñata's giant big sister. Not a tank at all: a star-shaped
// piñata of papier-mâché (a round heart wrapped in pink fringes, six cones of paper with tassels at their tips) hanging
// from a long rope over the middle of the table. It never drives: it swings like a pendulum, back and forth over the
// table, and the plane of its swing slowly turns, so it sweeps the whole room in a rosette. It shoves aside whoever it
// sweeps into (it does not hurt them). Every few seconds it twirls on its rope (« Ça tourne ! ») and throws a ring of
// wrapped sweets all around (slow shells that never bounce; one of them heads straight at the nearest foe). Every hit
// shakes a spray of sweets out of it, and every third hit a bonus crate falls out too. A mine laid under its path goes
// off when it sweeps over it. When it bursts at last, a cloud of confetti, a last spray of sweets, and two crates.
// It holds the handmade 112th mission « La Grande Piñata », and the 310th, 710th… missions (taken from the Colosse).
import type { TankKind } from './constants';

export const GRAND_PINATA: TankKind = 'bigpinata';
/** Its map letter (handmade missions). */
export const GRAND_PINATA_CHAR = 'n';
/** Widest swing (tiles from the anchor), cut down to the free room round the anchor (walls, pits). */
export const GP_SWING = 4.6;
/** Seconds of one full swing (there and back), calm then enraged. */
export const GP_PERIOD: [number, number] = [7, 5.4];
/** How fast the plane of its swing turns (radians a second), calm then enraged. */
export const GP_TURN: [number, number] = [0.21, 0.33];
/** Seconds before its first ring of sweets, then between two (calm, then enraged; ± 15 %), and the twirl before it. */
export const GP_FIRST = 3.2;
export const GP_EVERY: [number, number] = [5.6, 4.2];
export const GP_WARN = 1;
/** Sweets in a ring (calm, then enraged), in the spray of a hit, and at most this many of its sweets in the air. */
export const GP_RING: [number, number] = [8, 11];
export const GP_HIT = 4;
export const GP_MAX_SWEETS = 36;
/** A bonus crate falls out every this many hits; two more when it bursts. */
export const GP_CRATE_EVERY = 3;
export const GP_LAST_CRATES = 2;
/** Seconds before a mine it sweeps over goes off (its tassels catch it: much quicker than under a tank). */
export const GP_MINE_FUSE = 0.12;
/** How high it hangs (its heart, in world units) and how high the rope is tied (drawing only). */
export const GP_HANG = 0.78;
export const GP_ROPE_TOP = 9;
/** Colours: the pink of its heart, its cones in turn, the tassels' gold. */
export const GP_PINK = 0xff6fae;
export const GP_CONES = [0x2ec4b6, 0xffd23f, 0x8e6cef, 0xff8a3d, 0x7bd389, 0x4cc9f0] as const;
export const GP_GOLD = 0xf2c14e;

/** Where a pendulum hung at (ax, ay) is: amplitude a, phase ph (radians), swing plane th. */
export function swingAt(ax: number, ay: number, a: number, ph: number, th: number): [number, number] {
  const d = a * Math.sin(ph);
  return [ax + Math.cos(th) * d, ay + Math.sin(th) * d];
}

/**
 * How far (tiles) a circle can reach round (x, y) before it meets a cell that is not bare floor or the edge of the
 * table: `blocked(cx, cy)` says whether a cell stops it. Looks up to `max` tiles out.
 */
export function freeReach(x: number, y: number, w: number, h: number, blocked: (cx: number, cy: number) => boolean, max = 8): number {
  let best = Math.min(max, x, y, w - x, h - y);
  const r = Math.ceil(max) + 1;
  for (let cy = Math.floor(y) - r; cy <= Math.floor(y) + r; cy++) {
    for (let cx = Math.floor(x) - r; cx <= Math.floor(x) + r; cx++) {
      if (cx < 0 || cy < 0 || cx >= w || cy >= h || !blocked(cx, cy)) continue;
      const dx = Math.max(cx - x, 0, x - (cx + 1)), dy = Math.max(cy - y, 0, y - (cy + 1));
      best = Math.min(best, Math.hypot(dx, dy));
    }
  }
  return best;
}
