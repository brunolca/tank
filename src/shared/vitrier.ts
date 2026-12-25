// « Le Vitrier » (iteration 116): a salmon-pink toy tank with a wooden rack of glass panes on its back and a little
// putty knife by its gun. It is no great shot head-on, but it never needs to be: every few seconds it stops, plants one of
// its panes on a free cell near it — a mirror standing on its diagonal, just like the mirrors of the handmade missions —
// and fires at the glass at once. The shell turns at right angles on the pane, and comes at you from the side you were
// not watching. It picks the cell and the way the pane leans by casting the shot first (castRicochet sees the glass), and
// only plants a pane that sends its shell into a foe; failing that, a pane between itself and a foe that has it in
// sight makes a handy deflector. Its panes stay for PANE_LIFE seconds (they blink at the end), at most PANE_MAX at once,
// and every one of them shatters when the Vitrier is knocked out. Your shells turn on its glass too: use them back.
import { type TankKind } from './constants';

export const GLAZIER: TankKind = 'glazier';
/** Its map letter (handmade missions, the workshop). */
export const GLAZIER_CHAR = '9';
/** Seconds before its first pane, then between two panes (a random pick between the two). */
export const PANE_FIRST = 2.4;
export const PANE_EVERY: [number, number] = [4.8, 6.8];
/** When it finds no shot to set up, it looks again so soon. */
export const PANE_RETRY = 0.6;
/** It plants a pane on a free cell whose centre is between these distances from it (tiles). */
export const PANE_NEAR = 1.6;
export const PANE_REACH = 4.6;
/** It only plans a shot at a foe it can see within this many tiles. */
export const PANE_SIGHT = 13;
/** Seconds a pane stands before it cracks and falls apart (the last PANE_BLINK it blinks), and how many it keeps at once. */
export const PANE_LIFE = 14;
export const PANE_BLINK = 2.5;
export const PANE_MAX = 3;
/** Seconds it holds still, gun swinging to the glass, between planting a pane and firing at it. */
export const PANE_AIM = 0.4;
/** What a 'pane' event tells: a pane planted, a pane cracked at the end of its time, a pane shattered (its Vitrier is out). */
export const PANE_SET = 0;
export const PANE_OLD = 1;
export const PANE_BROKEN = 2;
/** Colours: its salmon hull, the pale wood of its rack, the glass. */
export const GLAZIER_SALMON = 0xf09a7e;
export const GLAZIER_WOOD = 0xd9b98a;
export const GLAZIER_GLASS = 0xcfeaf6;

/** A Vitrier's panes (cell, seconds left) and its timers: the next pane, and the shot it is lining up (seconds, angle). */
export interface GlazierState {
  t: number;
  panes: { cell: number; life: number }[];
  aim: number;
  ang: number;
  /** Panes planted, shots fired at them: the tests read them. */
  set: number;
}

export function newGlazier(): GlazierState {
  return { t: PANE_FIRST + Math.random(), panes: [], aim: 0, ang: 0, set: 0 };
}
