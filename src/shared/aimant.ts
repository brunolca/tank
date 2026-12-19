// « L’Aimant de poche » (iteration 104): a bonus crate. For a few seconds the tank that grabs it wears a horseshoe magnet
// turned the other way round from the Aimant's: its field pushes away the shells of its foes (they bend off and fly past,
// the closer the harder) and pulls in the bonus crates lying around (they slide to it across the floor).
// It is not a shield: a shell fired point-blank (a tank length away or less) still gets through.

/** Radius of the field that bends the foes' shells away (tiles, from the tank's centre). */
export const REPEL_R = 2.4;
/** How fast a shell turns away (radians per second): at the edge of the field, and right against the tank. */
export const REPEL_TURN: [number, number] = [1.2, 8];
/** Radius within which the bonus crates slide toward the tank, and how fast they slide (tiles per second). */
export const CRATE_PULL_R = 4.5;
export const CRATE_PULL_SPEED = 3.2;
/** The kinds of shells the field bends: everything that flies, but a yo-yo on its string, a boomerang on its swing and a bowling ball. */
export const repellable = (b: { yoyo?: unknown; boom?: unknown; bowl?: boolean; roll?: number }) => !b.yoyo && !b.boom && !b.bowl;
