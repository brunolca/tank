// « Le siège » (iteration 76): a coop mode, 1 to 4 players (and their AI teammates), around a wooden toy fort in the
// middle of the table. Waves of enemy tanks roll in from the edges of the table and go for the fort: every hit takes
// one of its hit points. A destroyed player tank comes back beside the fort SIEGE_RESPAWN seconds later; the game is
// lost only when the fort falls. Each wave pushed back mends the fort a little; every fifth wave brings a boss, and
// the table changes after it. The score is the number of waves held.
import { H, W, type TankKind } from './constants';
import { nearestFree, parseLevel, rng, type LevelDef, type ParsedLevel } from './levels';

/** Hit points of the fort for one tank, and how many more per extra tank (players and AI teammates). */
export const SIEGE_FORT_HP = 20;
export const SIEGE_FORT_HP_PER = 4;
/** Hit points a wave pushed back gives back to the fort (never above its maximum). */
export const SIEGE_REPAIR = 3;
/** Seconds the fort shrugs off further hits after one (a burst of shells counts once). */
export const FORT_GRACE = 0.6;
/** Seconds before a destroyed player tank is back beside the fort. */
export const SIEGE_RESPAWN = 5;
/** Seconds of « Vague repoussée ! » between two waves (the next one then gets its 3 seconds of intro). */
export const SIEGE_BREAK = 3.2;
/** Every so many waves, a boss leads the wave (and the table changes after it). */
export const SIEGE_BOSS_EVERY = 5;
/** Never more enemies than this in one wave. */
export const SIEGE_MAX_FOES = 9;
/** Where the fort stands: the very middle of the table. */
export const FORT_AT: [number, number] = [W / 2, 8.5];
/** Wood and red roofs of the fort (the HUD, the floaters). */
export const FORT_COLOR = 0xc99a5b;
/** Local record (this browser): the most waves held, kept in localStorage. */
export const SIEGE_BEST_KEY = 'tanks.siege';

// three tables, in turn after each boss; the four middle cells (10–11 × 7–9) stay free for the fort, the players start
// around it (1 to 4), the enemies come in from the edges of the table
const TABLES: LevelDef[] = [
  {
    name: 'Le fortin',
    map: [
      '......................',
      '......................',
      '...###..........###...',
      '...#..............#...',
      '.........o..o.........',
      '......#...3....#......',
      '........oo..oo........',
      '........o....o........',
      '.......1......2.......',
      '........o....o........',
      '........oo..oo........',
      '......#....4...#......',
      '.........o..o.........',
      '...#..............#...',
      '...###..........###...',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Les remparts',
    map: [
      '......................',
      '......................',
      '..HH....#....#....HH..',
      '..H................H..',
      '......................',
      '.....##...3....##.....',
      '.........#..#.........',
      '..o................o..',
      '........1....2........',
      '..o................o..',
      '.........#..#.........',
      '.....##....4...##.....',
      '......................',
      '..H................H..',
      '..HH....#....#....HH..',
      '......................',
      '......................',
    ],
  },
  {
    name: 'La clairière',
    map: [
      '......................',
      '...o..............o...',
      '...o....HHHHHH....o...',
      '...o..............o...',
      '......................',
      '..##......3.......##..',
      '..#....o......o....#..',
      '.......o......o.......',
      '........1....2........',
      '.......o......o.......',
      '..#....o......o....#..',
      '..##.......4......##..',
      '......................',
      '...o..............o...',
      '...o....HHHHHH....o...',
      '...o..............o...',
      '......................',
    ],
  },
];
export const SIEGE_TABLES = TABLES.length;

// the gates on the edges of the table, in an order that spreads a wave all round
const GATES: [number, number][] = [
  [0, 0], [W - 1, H - 1], [W - 1, 0], [0, H - 1], [0, 8], [W - 1, 8], [11, 0], [10, H - 1],
  [5, 0], [16, H - 1], [16, 0], [5, H - 1], [0, 4], [W - 1, 12], [W - 1, 4], [0, 12],
];

// the enemies, unlocked wave after wave (the last ones only come in later waves)
const TIERS: [number, TankKind[]][] = [
  [1, ['ash', 'ash', 'marine', 'yellow']],
  [4, ['pink', 'steel']],
  [6, ['hopper', 'violet']],
  [9, ['mortar', 'black', 'steel']],
  [12, ['fisher', 'artificer', 'rampart', 'bowler', 'yoyo', 'beaver', 'gardener', 'launcher', 'kangaroo', 'scarab', 'skater', 'hedgehog', 'pinata']],
  [16, ['magnet', 'scrap', 'white']],
];
const BOSSES: TankKind[] = ['boss', 'bombard', 'sower', 'trawler', 'spinner']; // the Grand Lanceur (iteration 92) leads the 25th, 50th… waves

export const isSiegeBossWave = (wave: number) => wave % SIEGE_BOSS_EVERY === 0;
/** Night falls on the third wave of every five (3, 8, 13…): the enemies only see up close, and so do you. */
export const isSiegeNight = (wave: number) => wave % SIEGE_BOSS_EVERY === 3;

/** The tanks of a wave: more and tougher as they come, a boss (and a smaller escort) every fifth one. */
export function siegeWave(wave: number): TankKind[] {
  const n = Math.max(1, Math.floor(wave));
  const r = rng(n * 7919 + 13);
  const pool: TankKind[] = [];
  for (const [from, kinds] of TIERS) if (n >= from) pool.push(...kinds);
  // the newest tier comes up a bit more often in its first waves
  const fresh = TIERS.filter(([from]) => n >= from).pop()![1];
  const pick = (): TankKind => { const from = r() < 0.3 ? fresh : pool; return from[Math.floor(r() * from.length)] ?? 'ash'; };
  if (isSiegeBossWave(n)) {
    const out: TankKind[] = [BOSSES[(n / SIEGE_BOSS_EVERY - 1) % BOSSES.length]];
    const escort = Math.min(4, 1 + Math.floor(n / 10));
    for (let i = 0; i < escort; i++) out.push(pick());
    return out;
  }
  const count = Math.min(SIEGE_MAX_FOES, 2 + Math.ceil(n * 0.5));
  const out: TankKind[] = [];
  for (let i = 0; i < count; i++) out.push(pick());
  return out;
}

/** The table of a wave, its enemies at the gates, the players' spots around the fort, and where the fort stands. */
export function siegeLevel(wave: number): ParsedLevel & { fort: [number, number] } {
  const n = Math.max(1, Math.floor(wave));
  const table = Math.floor((n - 1) / SIEGE_BOSS_EVERY) % TABLES.length;
  const lvl = parseLevel(TABLES[table]);
  lvl.name = TABLES[table].name;
  lvl.enemies = [];
  const used: [number, number][] = [];
  siegeWave(n).forEach((kind, i) => {
    let pos: [number, number];
    if (i === 0 && isSiegeBossWave(n)) {
      // the boss comes in through the middle of a side, where it has room
      pos = nearestFree(lvl.tiles, n % 2 ? 1 : W - 2, 8, used);
    } else {
      const [gx, gy] = GATES[(i + n * 3) % GATES.length];
      pos = nearestFree(lvl.tiles, gx, gy, used);
    }
    used.push(pos);
    lvl.enemies.push({ kind, x: pos[0], y: pos[1] });
  });
  lvl.night = isSiegeNight(n) || undefined;
  return { ...lvl, fort: [FORT_AT[0], FORT_AT[1]] };
}

/** The fort's hit points for a crowd of tanks (players and AI teammates). */
export const fortMaxHp = (tanks: number) => SIEGE_FORT_HP + SIEGE_FORT_HP_PER * Math.max(0, tanks - 1);

// ------------------------------------------------------------------ « Les renforts » (iteration 78)
// Every enemy tank destroyed in « Le siège » drops a wooden plank (a boss drops a whole stack). A defender who rolls over
// one carries it to the team's pile; every PLANKS_PER_TURRET planks, the team raises a wooden turret on one of the four
// building sites around the fort. A turret aims and fires on its own (one shell, one bounce), takes three enemy hits, and
// its friends' shells thud into it harmlessly. When all four stand, the planks mend the fort instead. Turrets still
// standing and planks in the pile carry over to the next wave (a turret comes back mended).

/** Planks needed to raise a turret (or, once all four stand, to mend the fort by FORT_MEND). */
export const PLANKS_PER_TURRET = 3;
/** Hit points a full pile of planks gives back to the fort once all four turrets stand. */
export const FORT_MEND = 2;
/** Seconds a dropped plank lies on the table before it rots away (it blinks during the last PLANK_BLINK). */
export const PLANK_LIFE = 14;
export const PLANK_BLINK = 3;
/** How close a defender rolls to pick up a plank. */
export const PLANK_REACH = 0.7;
/** Planks dropped by a boss. */
export const PLANK_BOSS = 3;
/** AI defenders go for planks within this many tiles (straight line). */
export const PLANK_LOOK = 7;
/** The four building sites, around the fort (offsets from its centre, then the nearest free cell). */
const SITES: [number, number][] = [[-3, -2], [3, -2], [-3, 2], [3, 2]];

/** The building sites of the turrets around a fort, clear of the players' spots (cell centres). */
export function turretSites(tiles: number[], fort: [number, number], avoid: [number, number][] = []): [number, number][] {
  const used: [number, number][] = [...avoid, fort];
  const out: [number, number][] = [];
  for (const [dx, dy] of SITES) {
    const p = nearestFree(tiles, Math.floor(fort[0] + dx), Math.floor(fort[1] + dy), used);
    used.push(p);
    out.push(p);
  }
  return out;
}

/** A plank lying on the table (« Les renforts »). */
export interface Plank { id: number; x: number; y: number; t: number }

/**
 * The end of a wave: the planks still lying on the table join the pile, and a full pile raises the turrets still to
 * build (in site order) before the next wave. Returns the turrets standing and what is left in the pile.
 */
export function settleWorks(up: boolean[], pile: number, lying: number): { up: boolean[]; pile: number } {
  const out = up.slice();
  let n = Math.max(0, pile) + Math.max(0, lying);
  for (let i = 0; i < out.length && n >= PLANKS_PER_TURRET; i++) if (!out[i]) { out[i] = true; n -= PLANKS_PER_TURRET; }
  return { up: out, pile: Math.min(PLANKS_PER_TURRET - 1, n) };
}
