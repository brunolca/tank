// « Le Grand Lanceur » (iteration 92): the eleventh boss, the Lanceur's big brother. A fuchsia toy tank with golden
// stripes, a big brass gear cradle on its turret and a giant top spinning in it. Every few seconds it stops, its turret
// swings toward the nearest foe and the giant top in its cradle spins up (« Zzzziiiiip ! »); then it lets a whole fan
// of tops loose (three, five once enraged) along its gun's line. Like the Lanceur's, they run down and fall over after
// a while. Its own tops bounce off its hull... but a top that one of YOUR shells sent spinning hurts it: it takes one
// hit point and sees stars for a moment (no driving, no shooting, its timers on hold). « Renvoie-lui ses toupies ! »
// Plain shells (two, one bounce) the rest of the time. It holds the 210th mission, then every other two hundred (410,
// 610…: the Colosse keeps 10, 110, 310…), the handmade 104th « La fête foraine », and the boss waves of « Le siège »
// (the fifth boss in turn).
import type { TankKind } from './constants';

export const SPINNER: TankKind = 'spinner';
/** Its map letter (handmade missions). */
export const SPINNER_CHAR = 'x';
/** Seconds before its first fan of tops, then between two (calm, then enraged; ± 15 %). */
export const SPIN_FIRST = 3.5;
export const SPIN_EVERY: [number, number] = [6.5, 4.6];
/** Seconds the giant top spins up in its cradle before the fan flies (it holds still, aiming at its foe). */
export const SPIN_WARN = 1.1;
/** Tops in a fan (calm, then enraged), and the angle between two of them (radians). */
export const SPIN_FAN: [number, number] = [3, 5];
export const SPIN_SPREAD = 0.36;
/** How much further out every other top of a fan starts (tiles): the fan leaves in a V, never two tops on top of each other. */
export const SPIN_STAGGER = 0.75;
/** At most this many of its own tops on the table, and this many tops in all (the fan is cut short beyond). */
export const SPIN_OWN = 7;
export const SPIN_ALL = 10;
/** Seconds it sees stars when a top kicked by a foe runs into it, and the grace after (no second hit from the same bounce). */
export const SPIN_DAZE = 2.2;
export const SPIN_SAFE = 0.9;
/** Colours: the fuchsia hull, its golden stripes and crown, the giant top's paint. */
export const SPIN_FUCHSIA = 0xd6338f;
export const SPIN_GOLD = 0xf2c14e;
export const SPIN_TOP = 0x3d7bff;

/** The angles of a fan of n tops around the aim (evenly spread, the middle one straight down the gun). */
export function fanAngles(aim: number, n: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) out.push(aim + (i - (n - 1) / 2) * SPIN_SPREAD);
  return out;
}
