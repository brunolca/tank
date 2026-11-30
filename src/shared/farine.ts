// « Le Meunier » (iteration 64): a toy miller's tank, all dusted with flour, a sack on its back. When one of its friends
// (or itself) stands in plain view of a foe, it holds still a moment and throws a sack of flour onto it: the sack bursts
// into a white cloud and whoever is inside cannot be made out from afar, exactly like in a bank of mist (fog.ts). The
// clouds drift with the wind, thin out after FLOUR_LIFE seconds, and the blast of a mine, a cannonball or the lightning
// blows them away. A player can hide in them too! Clouds and sacks live in the simulation and travel in the snapshot.
import type { FogBank } from './fog';

/** Seconds between two sacks (min, max); the first one comes FLOUR_FIRST seconds into the mission. */
export const FLOUR_EVERY: [number, number] = [5, 7];
export const FLOUR_FIRST = 2.4;
/** Seconds it holds still, the sack raised, before it throws (flag FLAG_CHARGING meanwhile). */
export const FLOUR_WARN = 0.5;
/** How far it throws (tiles). */
export const FLOUR_REACH = 9;
/** Flight time of a sack: a base plus so much per tile. */
export const FLOUR_FLIGHT = 0.45;
export const FLOUR_FLIGHT_PER = 0.06;
/** Radius of a fresh cloud (tiles): a tank whose centre is within about 72 % of it is hidden from afar. */
export const FLOUR_R = 2.3;
/** Seconds a cloud lasts; it thins out (shrinks) over the last FLOUR_FADE of them. */
export const FLOUR_LIFE = 8;
export const FLOUR_FADE = 1.6;
/** How many clouds may hang over the table at once (the oldest one goes first). */
export const FLOUR_CAP = 5;
/** How fast the wind carries a cloud, per tile/s² of pull (see wind.ts: up to 2.3 in a gust, 0.6 tile/s then). */
export const FLOUR_DRIFT = 0.26;
/** « Le Grand Moulin » (iteration 65): a shell that comes this close to a sack in the air bursts it there (not in the first FLOUR_SAFE seconds of its flight). */
export const SACK_HIT = 0.42;
export const SACK_SAFE = 0.1;
/** Where a sack is now, along its flight (the server and the client draw it on the same straight line). */
export function sackAt(s: FlourSack): [number, number] {
  const u = Math.min(1, s.t / s.dur);
  return [s.x0 + (s.x1 - s.x0) * u, s.y0 + (s.y1 - s.y0) * u];
}
/** Seconds left to a cloud caught in a blast (it vanishes in a puff). */
export const FLOUR_BLOWN = 0.35;

export interface FlourCloud extends FogBank { life: number }

export interface FlourSack { id: number; owner: number; x0: number; y0: number; x1: number; y1: number; t: number; dur: number }

/** The radius of a cloud with that much life left: full, then shrinking to nothing over the last FLOUR_FADE seconds. */
export const cloudRadius = (life: number) => FLOUR_R * Math.max(0, Math.min(1, life / FLOUR_FADE));

/** Flight time of a sack thrown that far. */
export const sackFlight = (d: number) => Math.round((FLOUR_FLIGHT + FLOUR_FLIGHT_PER * d) * 100) / 100;
