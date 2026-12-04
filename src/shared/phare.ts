// « Le phare » (iteration 73): a lighthouse on its rock, a round tower painted in red and white rings with a lantern on
// top. The tower stops tanks and shells like a wall. Its lantern turns and throws a long beam over the table, high above
// the walls: whoever the beam sweeps over is seen from the whole table for a moment, through the night, the mist, the
// flour and the snow (only a tunnel hides from it). A shell that hits the tower makes the lantern turn the other way,
// « Clong ! ». The angles travel in the snapshots (field K), the client only draws them.
import { Tile, W } from './constants';

/** Map character of a lighthouse. */
export const BEACON_CHAR = 'Z';
/** Reach of the beam, from the centre of the tower (tiles). */
export const BEACON_REACH = 11;
/** Half the width of the beam (radians). */
export const BEACON_HALF = 0.21;
/** Turning speed of the lantern (radians per second): a full turn in about eight seconds. */
export const BEACON_SPIN = 0.78;
/** A tank swept by the beam stays given away this long after it leaves it (seconds). */
export const BEACON_REVEAL = 1.2;
/** After a shell turned it round, the lantern ignores other shells this long (seconds). */
export const BEACON_COOL = 0.7;
/** The beam starts this far from the centre (inside, it is the tower itself). */
export const BEACON_HUB = 0.45;

export interface Beacon {
  /** Its cell (y × W + x). */
  cell: number;
  x: number;
  y: number;
  /** Where the beam points (radians, grid axes: 0 toward +x, π/2 toward +y). */
  a: number;
  /** +1 or −1: which way it turns. */
  dir: number;
  /** Seconds before a shell can turn it round again. */
  cool: number;
}

/** The lighthouses of a table, in the order of their cells (the order of the 'K' field of the snapshots). */
export function newBeacons(tiles: ArrayLike<number>): Beacon[] {
  const out: Beacon[] = [];
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i] !== Tile.Beacon) continue;
    const x = i % W, y = (i / W) | 0;
    // each starts pointing its own way; a pair turns opposite ways, like two lighthouses facing each other
    out.push({ cell: i, x: x + 0.5, y: y + 0.5, a: (out.length * 2.4 + 0.5) % (Math.PI * 2), dir: out.length % 2 ? -1 : 1, cool: 0 });
  }
  return out;
}

/** Is a round thing of radius r at (x, y) in the beam of a lighthouse at (bx, by) pointing at a? */
export function inBeam(a: number, bx: number, by: number, x: number, y: number, r = 0): boolean {
  const dx = x - bx, dy = y - by;
  const d2 = dx * dx + dy * dy;
  if (d2 > (BEACON_REACH + r) ** 2 || d2 < BEACON_HUB * BEACON_HUB) return false;
  const d = Math.sqrt(d2);
  let rel = Math.atan2(dy, dx) - a;
  rel = Math.atan2(Math.sin(rel), Math.cos(rel));
  return Math.abs(rel) < BEACON_HALF + Math.asin(Math.min(1, r / d));
}

/** Is (x, y) (radius r) in the beam of any of these lighthouses, at the angles given (one per lighthouse)? */
export function inAnyBeam(beacons: readonly { x: number; y: number }[], angles: readonly number[], x: number, y: number, r = 0): boolean {
  for (let i = 0; i < beacons.length; i++) {
    const a = angles[i];
    if (a !== undefined && inBeam(a, beacons[i].x, beacons[i].y, x, y, r)) return true;
  }
  return false;
}
