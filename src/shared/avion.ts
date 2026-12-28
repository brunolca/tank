// « L’Avion en papier » (iteration 121): a ninth cannon in the arsenal. A launcher of folded paper planes with a little
// stack of sheets on the back deck. A plane is a shell you fly: once launched it keeps turning toward where its pilot
// aims (with the mouse, toward the pointer itself: it loops round it; with a stick or the keys, it lines up with the
// cannon), at PLANE_TURN radians a second at most. It glides slower than a shell, flies over its pilot's own tank, never
// bounces (a wall crumples it, unless a « Super-ricochet » crate lends it one) and lands by itself after PLANE_LIFE
// seconds. A plane launched by the computer (a rival, a teammate, the demo) chases the foe it was launched at.
// Anything else is a shell's: it blows a tank up, sets mines off, meets other shells. Older tabs are handed a
// plain cannon (room.ts) and draw the planes as plain shells.

/** The cannon's name in WEAPONS (its wire order is the ninth). */
export const AVION = 'avion';
/** Its speed (tiles/s): a glide, slower than a shell (6.2). */
export const PLANE_SPEED = 4.6;
/** How fast it can turn (radians per second): a loop of about 1.6 tiles across. */
export const PLANE_TURN = 2.9;
/** Seconds a plane glides before it lands by itself. */
export const PLANE_LIFE = 4.6;
/** Pointer closer than this to the tank (tiles): the plane steers along the cannon instead of toward the pointer. */
export const PLANE_NEAR = 1.2;
/** Bullet field 5 (flags) gets this bit for a paper plane (older tabs draw a plain shell). */
export const SHELL_PLANE = 2048;
/** The paper's colour (the pilot's colour rides on the wing tips). */
export const PLANE_PAPER = 0xfbf7ec;

/**
 * The heading a plane at (x, y) wants: toward the point its pilot at (px, py) aims at, `aimD` tiles down `aim` (the
 * mouse), or along `aim` itself (no pointer, or one too close to the tank to mean a place).
 */
export function planeWant(x: number, y: number, px: number, py: number, aim: number, aimD: number | undefined) {
  if (aimD === undefined || aimD <= PLANE_NEAR) return aim;
  const tx = px + Math.cos(aim) * aimD, ty = py + Math.sin(aim) * aimD;
  return Math.hypot(tx - x, ty - y) > 0.05 ? Math.atan2(ty - y, tx - x) : aim;
}

/** How far a plane heading `heading` turns this step toward `want` (radians, clamped to PLANE_TURN · dt). */
export function planeTurn(heading: number, want: number, dt: number) {
  let d = want - heading;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  const max = PLANE_TURN * dt;
  return Math.max(-max, Math.min(max, d));
}
