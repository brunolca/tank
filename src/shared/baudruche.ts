// « Les baudruches » (iteration 98): a free-for-all where every tank carries balloons tied to its turret. A hit (a shell,
// a blast, its own ricochet) cuts one string: the balloon escapes and the tank is out of reach for BALLOON_GRACE seconds.
// The escaped balloon drifts low over the table for a few seconds: any tank that drives under it ties it to its own
// turret (up to BALLOON_MAX), the one that lost it only after BALLOON_OWN seconds. Then it rises out of reach and flies
// away. A tank whose last balloon escapes is out; one that falls into a pit is out at once (all its balloons escape).
// The last tank standing takes the round; first to BALLOON_TARGET rounds.
// After BALLOON_SUDDEN seconds, the balloons deflate: nobody catches a loose balloon any more (they fly straight away),
// and every BALLOON_DEFLATE seconds each tank with more than one balloon loses one, until it is one hit for everyone.
import { H, W, Tile, isSolidTank } from './constants';

export const BALLOON_START = 3;
export const BALLOON_MAX = 5;
export const BALLOON_TARGET = 3;
/** Seconds a tank is out of reach after a balloon escaped (the client blinks it). */
export const BALLOON_GRACE = 1.4;
/** Seconds a loose balloon floats over the table, the last BALLOON_RISE of them rising out of reach. */
export const BALLOON_LIFE = 7.5;
export const BALLOON_RISE = 1.6;
/** Seconds before the tank that lost a balloon may catch it back (others may at once). */
export const BALLOON_OWN = 1.8;
/** How close (centre to centre) a tank must drive under a loose balloon to catch it. */
export const BALLOON_GRAB = 0.62;
/** Speed (tiles/s) a balloon escapes at, how fast that dies down, and the slow wander that follows. */
export const BALLOON_KICK = 2.4;
export const BALLOON_DRAG = 1.3;
export const BALLOON_DRIFT = 0.45;
/** Seconds of play before the balloons start to deflate, then seconds between two of them going. */
export const BALLOON_SUDDEN = 60;
export const BALLOON_DEFLATE = 7;
/** The colour of the mode (HUD, banners). */
export const BALLOON_COLOR = 0xff5d8f;

export interface LooseBalloon {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Seconds since it escaped. */
  t: number;
  /** The tank it escaped from (its colour, and who must wait BALLOON_OWN). */
  from: number;
}
export interface BalloonState {
  loose: LooseBalloon[];
  next: number;
  /** Seconds of play in the round. */
  time: number;
  /** When the next deflation comes (seconds of play). */
  deflate: number;
}
export const newBalloons = (): BalloonState => ({ loose: [], next: 1, time: 0, deflate: BALLOON_SUDDEN });

/** Still low enough to be caught. */
export const balloonLow = (b: { t: number }) => b.t < BALLOON_LIFE - BALLOON_RISE;

/** A cell a balloon bounces off (it stays over the floor tanks can reach): walls, cork, pits, the table's edge. */
export function balloonWall(tiles: ArrayLike<number>, x: number, y: number) {
  const cx = Math.floor(x), cy = Math.floor(y);
  if (cx < 0 || cy < 0 || cx >= W || cy >= H) return true;
  const t = tiles[cy * W + cx];
  return t === Tile.Hole || isSolidTank(t);
}

/** One step of a loose balloon: it slows down, wanders gently (the same way on every machine) and bounces off walls. */
export function driftBalloon(tiles: ArrayLike<number>, b: LooseBalloon, dt: number) {
  const k = Math.exp(-BALLOON_DRAG * dt);
  const a = b.id * 2.39 + b.t * 0.8;
  b.vx = b.vx * k + Math.cos(a) * BALLOON_DRIFT * (1 - k);
  b.vy = b.vy * k + Math.sin(a) * BALLOON_DRIFT * (1 - k);
  const nx = b.x + b.vx * dt;
  if (balloonWall(tiles, nx, b.y)) b.vx = -b.vx * 0.6; else b.x = nx;
  const ny = b.y + b.vy * dt;
  if (balloonWall(tiles, b.x, ny)) b.vy = -b.vy * 0.6; else b.y = ny;
}

/** The snapshot's field X: flat [id, x, y, tank it escaped from, tenths of a second left…] (older tabs ignore it). */
export function encodeBalloons(s: BalloonState): number[] {
  const out: number[] = [];
  for (const b of s.loose) out.push(b.id, Math.round(b.x * 100) / 100, Math.round(b.y * 100) / 100, b.from, Math.max(0, Math.round((BALLOON_LIFE - b.t) * 10)));
  return out;
}
