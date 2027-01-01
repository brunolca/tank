// « Le Cadeau » (iteration 113): a bonus crate wrapped in festive paper, a big ribbon bow on top. Nobody knows what is
// inside until it is grabbed: the paper tears and two different bonuses pop out at once (say, a Turbo and a Bouclier),
// both for the tank that got there. Its colour on the halo is a warm red; it falls among the others, a little rarer.
// From the 18th of December to the 6th of January, the table dresses up for the holidays (see `festive`): garlands of
// lights on the frame, two little wooden fir trees, snow falling. The decorations are drawn by each client from its own
// date: they change nothing in the simulation.
import type { BonusKind } from './constants';

/** What a gift may hold: every crate but the gift itself. Two different ones come out of each. */
export const GIFT_POOL: readonly BonusKind[] = ['shield', 'bounce', 'turbo', 'fan', 'freeze', 'heavy', 'ghost', 'remote', 'yoyo', 'magnet', 'umbrella', 'juggle'];
/** How many bonuses come out of one gift. */
export const GIFT_COUNT = 2;
/** The shouts that pop up when a gift is torn open. */
export const GIFT_SHOUTS = ['Surprise !', 'Joyeuses fêtes !', 'Pour moi ?', 'Merci !', 'Cadeau !'];
/** The colours of the wrapping paper and of its ribbon (paper, stripe, ribbon). */
export const GIFT_PAPER = 0xd8323c, GIFT_STRIPE = 0xf6efe0, GIFT_RIBBON = 0x2f9a52;

/** The two (different) bonuses a gift holds: `rand` gives a number in [0, 1). */
export function giftContents(rand: () => number = Math.random): BonusKind[] {
  const pool = [...GIFT_POOL];
  const out: BonusKind[] = [];
  for (let k = 0; k < GIFT_COUNT && pool.length; k++) out.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
  return out;
}

/** The holidays: from the 18th of December to the 6th of January (inclusive), by the given date (local time). */
export function festive(d: Date = new Date()): boolean {
  const m = d.getMonth(), day = d.getDate();
  return (m === 11 && day >= 18) || (m === 0 && day <= 6);
}

/** « Le Coucou » (iteration 124): New Year's Eve and New Year's Day (local time), when fireworks burst over the table. */
export function newYear(d: Date = new Date()): boolean {
  const m = d.getMonth(), day = d.getDate();
  return (m === 11 && day === 31) || (m === 0 && day === 1);
}
