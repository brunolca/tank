// « Le Prisme » (iteration 126): a toy tank of frosted-glass white with a rainbow painted along its sides, a cut-glass prism on its turret that catches the light.
// It fires plain shells, but every one of them is a beam of light: at its first ricochet off a wall, the shell splits
// in three, like light through a prism. The middle shell carries on along the true rebound, two twins fan out at
// ± PRISM_SPREAD on either side of it (they never meet one another, and they bounce no more). A direct shot stays one
// shell: it is the ricochet that makes it dangerous, so the Prisme looks for bank shots, and it knows where its twins go.
// Older tabs draw the Prisme as a plain grey tank (room.ts) and its shells as plain white ones (the twins simply appear).
import type { TankKind } from './constants';

export const PRISM: TankKind = 'prism';
/** Its map letter (handmade missions, the workshop). */
export const PRISM_CHAR = '"';
/** How far the two twins turn away from the rebound, on either side (radians, about 21°). */
export const PRISM_SPREAD = 0.37;
/** Bullet field 5 (flags) gets this bit for a shell of the Prisme, split or not (older tabs draw a white shell). */
export const SHELL_PRISM = 1 << 22;
/** And this one too once it has split (one of the three rays). */
export const SHELL_PRISM_RAY = 1 << 23;
/** What the client reads in the flags: PRISM_WHOLE, PRISM_RAY, or undefined for any other shell. */
export function prismOf(flags: number): number | undefined {
  return flags & SHELL_PRISM ? (flags & SHELL_PRISM_RAY ? 2 : 1) : undefined;
}
/** Bullet.prism: a whole beam (it splits at its first ricochet), or one of the three rays after the split. */
export const PRISM_WHOLE = 1;
export const PRISM_RAY = 2;
/** Colours: its frosted hull, the prism, and the three rays (red, gold, blue; the whole beam is white). */
export const PRISM_GLASS = 0xe6e9f7;
export const PRISM_CUT = 0xe9fbff;
export const PRISM_RAYS = [0xff4d6d, 0xffd23f, 0x3fa2ff];

/** The two directions of the twins, from the rebound's (vx, vy): turned by -PRISM_SPREAD and +PRISM_SPREAD. */
export function prismTwins(vx: number, vy: number): [number, number][] {
  const c = Math.cos(PRISM_SPREAD), s = Math.sin(PRISM_SPREAD);
  return [
    [vx * c + vy * s, -vx * s + vy * c],
    [vx * c - vy * s, vx * s + vy * c],
  ];
}

/** Which of the three colours a ray takes (the middle one is gold, the twins red and blue, by their id). */
export function prismRayColor(id: number): number {
  return PRISM_RAYS[id % 3];
}
