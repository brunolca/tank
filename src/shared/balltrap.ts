// « Le ball-trap » (iteration 96): a cannonball that comes down (the Mortier's, the Bombardier's, a player's Obusier's)
// can be shot down in flight. In the last part of its fall (from LOB_LOW of its flight on) it is low enough for a
// shell: a foe's shell that passes within LOB_HIT of it (on the floor's plane, under the ball) bursts it in the air,
// harmlessly, and the shell is spent. A firecracker of the Artificier is not a cannonball: it cannot be shot down.
// AI-driven players (teammates, rivals, the heroes of the videos) do it for the friends a ball is about to fall on.

/** Share of its flight after which a cannonball is low enough to be shot down (the last 30 %). */
export const LOB_LOW = 0.7;
/** How close a shell must pass under the ball (tiles, on the floor's plane). */
export const LOB_HIT = 0.5;
/** An AI-driven player defends against a cannonball landing this close to itself or a friend (tiles from the edge of the blast). */
export const FLAK_GUARD = 1.1;
/** And only within this distance of the ball (tiles). */
export const FLAK_REACH = 8;

/** The height of a cannonball (tiles) at `u` (0 to 1) of a flight `d` tiles long: the arc the tables draw. */
export function lobHeight(u: number, d: number) {
  const peak = 1.6 + d * 0.2;
  return 0.62 * (1 - u) + 4 * peak * u * (1 - u) + 0.17 * u;
}

export interface LobPath { x0: number; y0: number; x1: number; y1: number; t: number; dur: number }

/** Where a cannonball is over the floor, `ahead` seconds from now. */
export function lobFloor(l: LobPath, ahead = 0): [number, number] {
  const u = Math.min(1, Math.max(0, (l.t + ahead) / l.dur));
  return [l.x0 + (l.x1 - l.x0) * u, l.y0 + (l.y1 - l.y0) * u];
}

/**
 * The shot that meets a falling cannonball: from a tank at (x, y) whose shells leave `tip` tiles out at `speed` tiles a
 * second, the angle to fire at so that the shell reaches the ball when it is low enough (undefined: it lands first).
 * `ready` is false while a shell fired now would get there before the ball comes down low enough (hold the fire).
 */
export function flakAim(x: number, y: number, tip: number, speed: number, l: LobPath, step = 1 / 30): { aim: number; ready: boolean } | undefined {
  const left = l.dur - l.t - step; // it must still be in the air when the shell gets there
  const from = Math.max(0, LOB_LOW * l.dur - l.t);
  if (left <= from) return undefined;
  for (let s = from; s <= left; s += step) {
    const [bx, by] = lobFloor(l, s);
    const d = Math.hypot(bx - x, by - y);
    const reach = tip + speed * s; // where a shell fired now is, s seconds from now
    if (reach + LOB_HIT * 0.5 < d) continue; // not there yet
    const early = s === from && from > 0 && reach - d > LOB_HIT * 0.5; // it would pass under the ball before it is low enough
    return { aim: Math.atan2(by - y, bx - x), ready: !early };
  }
  return undefined;
}
