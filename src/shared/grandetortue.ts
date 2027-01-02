// « La Grande Tortue » (iteration 131): the sixteenth boss, the Tortue's grandmother. A giant tortoise of old wood, its
// dome of golden scutes crowned with a little brass bell, a wrinkled head, four big feet and a stubby tail. She never
// needs to hide: her dome sends back every shell that strikes her from the front or the sides, « Toc ! » (it flies off
// as her own shell). Only her back is bare: a shell that strikes her behind, where a red-ringed slit shows between the
// scutes above her tail, hurts her. A heavy shell pierces the dome anywhere.
// Every few seconds she stops, « Ponte ! », and lays eggs behind her, then sits over them a moment: egg-mines (as many as the rage allows) that lie
// where she left them and burst like mines. A blast (a mine, one of her own eggs, a keg, a cannonball) does not hurt
// her: it throws her on her back, feet waving, and there she is helpless for GT_FLIP seconds: every shell counts then.
// So: go round her, bank your shots into her back… or shoot the egg she has just laid under her tail.
// She holds the handmade 134th mission « La Grande Tortue », and the 290th, 490th, 690th… missions (taken from the Chalutier).
import type { TankKind } from './constants';

export const GRANDE_TORTUE: TankKind = 'bigturtle';
/** Its map letter (handmade missions, the workshop). */
export const GRANDE_TORTUE_CHAR = '¶';
/** Half the angle of her bare back (radians, round the direction she turns her tail to): shells striking there hurt her. */
export const GT_REAR = 1.15;
/** Seconds on her back after a blast (helpless: every shell counts). */
export const GT_FLIP = 5;
/** Seconds before her first clutch, then between two (calm, then enraged; ± 15 %), and the « Ponte ! » before the eggs drop. */
export const GT_FIRST = 3.5;
export const GT_EVERY: [number, number] = [5.5, 4];
export const GT_WARN = 0.8;
/** Eggs in a clutch (calm, enraged), and at most this many of hers on the table at once. */
export const GT_CLUTCH: [number, number] = [1, 2];
export const GT_MAX_EGGS = 4;
/** How far behind her hull an egg is laid (an egg is a plain mine: it bursts on its own after a while, or under a foe). */
export const GT_EGG_BACK = 0.35;
/** Colours: her old wood, her golden scutes, her bell, the red ring of her bare back, her skin. */
export const GT_WOOD = 0x6b4a2b;
export const GT_SCUTE = 0xd9a441;
export const GT_BELL = 0xf2c14e;
export const GT_SLIT = 0xe0483c;
export const GT_SKIN = 0x8fae5c;
export const GT_EGG = 0xf6efdc;

/** Seconds she sits still over her eggs once they are laid (the moment to shoot the fresh egg under her tail). */
export const GT_SIT = 1.2;

/** The tally of her clutches (the boss's volley timer counts the seconds to the next one), and the seconds she still sits. */
export interface GrandTurtleState {
  clutches: number;
  sit: number;
}

/** Shortest signed difference between two angles. */
const angDiff = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

/** Does a shell at (x, y) strike her bare back (her body turned toward `body`, her centre at (cx, cy))? */
export function strikesBack(cx: number, cy: number, body: number, x: number, y: number): boolean {
  return Math.abs(angDiff(Math.atan2(y - cy, x - cx), body + Math.PI)) <= GT_REAR;
}

/** Where the k-th of n eggs of a clutch is laid, behind her: spread side to side under her tail. */
export function eggSpot(cx: number, cy: number, body: number, r: number, k: number, n: number): [number, number] {
  const back = body + Math.PI, side = n > 1 ? (k - (n - 1) / 2) * 0.9 : 0;
  const d = r + GT_EGG_BACK;
  return [cx + Math.cos(back) * d + Math.cos(body + Math.PI / 2) * side, cy + Math.sin(back) * d + Math.sin(body + Math.PI / 2) * side];
}
