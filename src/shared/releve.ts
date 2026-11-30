// « La relève » (iteration 66): in the coop campaign (and the workshop's missions), a destroyed player tank leaves a
// wreck on the table instead of vanishing. A teammate who parks beside it for RESCUE_TIME seconds puts it back on its
// tracks (two teammates go faster). Each tank can be picked up once per mission: it rolls on patched with plaster.
// A wreck that falls into a pit (or was swallowed by the quicksand) cannot be reached. If every tank of the team is
// down at once, nobody is left to help: the try is lost, as before.

export const RESCUE_REACH = 1.15; // how close (centre to centre) a teammate must stand to work on the wreck
export const RESCUE_TIME = 3; // seconds of work for one teammate
export const RESCUE_BOOST = 0.6; // each extra teammate on the wreck adds this much speed
export const RESCUE_COOL = 0.8; // seconds after the blast before the wreck can be worked on (the smoke clears)
export const RESCUE_DECAY = 0.5; // seconds of work lost per second while nobody stands by it
export const RESCUE_SAFE = 2.5; // seconds the tank put back on its tracks is untouchable
export const RESCUE_STEPS = 16; // AI teammates go and help with wrecks at most this many cells away
/** The colour of the help ring and of the floaters. */
export const RESCUE_COLOR = 0x5fd38a;
