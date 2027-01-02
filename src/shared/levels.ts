import { MILL_CHAR } from './moulin';
import { BEACON_CHAR } from './phare';
import { DOMINO_CHAR } from './domino';
import { TOP_CHAR } from './toupie';
import { HEDGE_CHAR } from './haie';
import { KEG_CHAR } from './tonneau';
import { RAMP_CHAR } from './tremplin';
import { type BonusKind, BELT_CHARS, BLUE_GATE_CHAR, BLUE_LIFT_CHAR, BRIDGE_CHAR, BUMPER_CHAR, ROD_CHAR, LAMP_CHAR, MIRROR_A_CHAR, MIRROR_B_CHAR, SNOWMAN_CHAR, RED_GATE_CHAR, RED_LIFT_CHAR, SWITCH_CHAR, H, ICE, ICE_CHAR, SAND, SAND_CHAR, SNOW, SNOW_CHAR, QUICK, QUICK_CHAR, W, Tile, TankKind } from './constants';

// Legend: . empty  # wall  H tall wall  o cork (destructible)  _ hole
//         * + portals (each symbol appears exactly twice: going into one pops you out of the other)
//         = tunnel (iteration 13): tanks drive through and hide inside, shells bounce off; it must sit between two
//           solid tiles (walls or holes) on either its left and right or its top and bottom, which gives its direction
//         > < ^ V conveyor belts (iteration 16): tanks, mines and crates ride them (the cell stays floor underneath)
//         ~ ice (iteration 21): tanks slide on it, keeping their momentum (the cell stays floor, like a belt)
//         , sand (iteration 36): tanks drive slower on it, a mine laid there is buried (hidden from the foes' AI); the cell stays floor
//         : bridge (iteration 33): a wooden bridge over a pit, tanks drive over it, shells fly over, a mine blast brings it down
//         % [ ] « Les interrupteurs » (iteration 40): a switch block (a shell on it flips every gate), a red gate (raised at the
//           start) and a blue gate (lowered at the start); a raised gate stops tanks and shells, a lowered one is floor
//         { } « Les ponts-levis » (iteration 48): a red drawbridge (raised at the start: a pit) and a blue one (lowered: a
//           bridge) over a pit, flipped by the same switches; on a flip of the switches, the conveyor belts turn round too
//         / \\ « Les miroirs » (iteration 57): a mirror on the diagonal of its cell (a backslash is written twice in the
//           strings); it stops tanks, turns shells a quarter turn (no bounce used up), and turns round on a flip of the switches
//         ! « Les réverbères » (iteration 62): a street lamp; it stops tanks and shells; at night its light gives away whoever
//           stands in it, a shell (or a blast) breaks its globe for a while
//         Y « Les moulins » (iteration 63): a windmill; its tower stops tanks and shells, its sails turn above the table and
//           stop the shells they meet (see moulin.ts)
//         O « Les champignons » (iteration 69): a pinball bumper (a capital O); it stops tanks like a wall, and throws back the
//           shells that touch its round body, faster, without using up a bounce (the first three kicks of a shell)
//         Z « Le phare » (iteration 73): a lighthouse; its tower stops tanks and shells, its beam turns over the table and
//           gives away whoever it sweeps, through night and mist; a shell on the tower turns it round (see phare.ts)
//         | « Les dominos » (iteration 79): a giant domino standing on its edge; it stops tanks and shells, a shell knocks it
//           over away from the hit, onto the next cell: a line of them falls one after the other, and the last one
//           crushes whatever lies where it lands (see domino.ts); fallen, it is floor, and it stands up again later
//         ` « Les tremplins » (iteration 125): a little wooden ramp; tanks drive over it, a shell rolling onto it leaps
//           over the low walls (only what stands tall stops it) and lands further on, a plain shell again
//         0 « Les tonneaux » (iteration 118): a powder keg; it stops tanks and shells, a shell lights its fuse and it
//           bursts like a big mine, lighting the kegs around it (a row goes off one after the other); burst, it is floor
//         ; « Les haies » (iteration 85): a box hedge; tanks drive in and hide inside (the foes only see them up close or
//           when they fire), a shell entering it is swallowed and trims it to a stump shells fly over, until it grows back
//         1 2 player spawns
//         b brown  a ash  m marine  y yellow  p pink  g green  v violet  w white  k black  s steel  X boss  D drill (the Foreur)  c mason (the Maçon)  t thief (the Pilleur)  G thunder (the Grondeur)  r rampart (the Rempart)  S sower (the Semeur)  A magnet (the Aimant)  f frost (the Givré)  M mortar (the Mortier)  B bombard (the Bombardier)  h hopper (the Sauterelle)  L watcher (the Veilleur)  R mechanic (the Mécano)  P spectre (the Spectre)  I conjurer (the Illusionniste)  F miller (the Meunier)  E scrap (the Ferrailleur)  Q artificer (the Artificier)  N fisher (the Pêcheur)  K bowler (the Quilleur)  U yoyo (the Yo-yo)  C beaver (the Castor)  J gardener (the Jardinier)  W launcher (the Lanceur)  j kangaroo (the Kangourou)  x spinner (the Grand Lanceur, a boss)  e scarab (the Scarabée)  i skater (the Patineuse)  d hedgehog (the Hérisson)  u pinata (the Piñata)  n bigpinata (the Grande Piñata, a boss)  l bonhomme (the Bonhomme, iteration 105)  q bigsnowman (the Grand Bonhomme, a boss, iteration 107)  z jester (the Farceur, iteration 108)  $ bugler (the Clairon, iteration 111)  ) blower (the Souffleur, iteration 114)  7 sleigh (the Traîneau, a boss, iteration 115)  9 glazier (the Vitrier, iteration 116)  5 parrot (the Perroquet, iteration 119)  ( photographer (the Photographe, iteration 120)  ? folder (the Plieur, iteration 122)  § turtle (the Tortue, iteration 130)  " prism (the Prisme, iteration 126)  ' juggler (the Jongleur, iteration 128)  - cuckoo (the Coucou, a boss, iteration 124)  § turtle (the Tortue, iteration 130)  ¶ bigturtle (the Grande Tortue, a boss, iteration 131)
export const ENEMY_CHARS: Record<string, TankKind> = {
  '¶': 'bigturtle', '§': 'turtle', "'": 'juggler', '"': 'prism', '-': 'cuckoo', '?': 'folder', '(': 'photographer', '5': 'parrot', '9': 'glazier', '7': 'sleigh', ')': 'blower', b: 'brown', a: 'ash', m: 'marine', y: 'yellow', p: 'pink', g: 'green', v: 'violet', w: 'white', k: 'black', s: 'steel', X: 'boss', D: 'drill', c: 'mason', t: 'thief', G: 'thunder', r: 'rampart', S: 'sower', A: 'magnet', f: 'frost', M: 'mortar', B: 'bombard', h: 'hopper', L: 'watcher', R: 'mechanic', P: 'spectre', I: 'conjurer', F: 'miller', E: 'scrap', Q: 'artificer', N: 'fisher', K: 'bowler', U: 'yoyo', C: 'beaver', J: 'gardener', W: 'launcher', j: 'kangaroo', x: 'spinner', e: 'scarab', i: 'skater', d: 'hedgehog', u: 'pinata', n: 'bigpinata', l: 'bonhomme', q: 'bigsnowman', z: 'jester', $: 'bugler',
};

export interface LevelDef {
  name: string;
  map: string[];
  night?: boolean; // dark table: the AI only sees up close (or a muzzle flash), players drive with headlights
  storm?: boolean; // lightning strikes fall on the table, announced by a crackling ring (iteration 9)
  wind?: number; // a wind bends the shells (iteration 23): where it mainly blows, in degrees (0 right, 90 down the map, 180 left, 270 up)
  fog?: number; // banks of mist drift over the table (iteration 26): the seed of their paths (see fog.ts)
  blizzard?: boolean; // « Le blizzard » (iteration 54): squalls of snow now and then (see blizzard.ts); needs a wind
  /** Optional overlay of conveyor belts (same 17 rows, only > < ^ V count): lets a tank start on a belt (iteration 16). */
  belts?: string[];
  /** Only these kinds of bonus crates fall in this mission, and more often (iteration 52). */
  crates?: BonusKind[];
}

export const LEVELS: LevelDef[] = [
  {
    name: 'Premier contact',
    map: [
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
      '..........##..........',
      '..........##..........',
      '..1.......##..........',
      '..........##......b...',
      '..2.......##..........',
      '..........##..........',
      '..........##..........',
      '......................',
      '......................',
      '......................',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Les deux tours',
    map: [
      '......................',
      '......................',
      '...######.............',
      '........#.........a...',
      '........#.............',
      '........#.............',
      '......................',
      '..1...................',
      '......................',
      '..2...................',
      '......................',
      '.............#........',
      '.............#........',
      '.............#........',
      '...a.........######...',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Bouchons',
    map: [
      '......................',
      '..1...................',
      '......................',
      '..2.....oooooo........',
      '........o....o........',
      '....##..o....o..##....',
      '....#...........a#....',
      '....#....HH......#....',
      '.........HH...........',
      '....#....HH......#....',
      '....#.b..........#....',
      '....##..o....o..##....',
      '........o....o........',
      '........oooooo........',
      '..................a...',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Missiles',
    map: [
      '......................',
      '......................',
      '..1......#............',
      '.........#.......m....',
      '..2......#............',
      '.........#.....####...',
      '.........#............',
      '......................',
      '....######..######....',
      '......................',
      '............#.........',
      '...####.....#.........',
      '............#.........',
      '....m.......#.........',
      '............#.........',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Champ de mines',
    map: [
      '......................',
      '.1....................',
      '......o......o........',
      '.2....o......o....y...',
      '......o......o........',
      '...oooo..##..oooo.....',
      '.........##...........',
      '......................',
      '...y.....__.....y.....',
      '.........__...........',
      '......................',
      '.........##...........',
      '...oooo..##..oooo.....',
      '......o......o........',
      '......o......o........',
      '......o......o........',
      '......................',
    ],
  },
  {
    name: 'Escouade',
    map: [
      '......................',
      '...........*..........',
      '..1..#........#.......',
      '.....#........#...a...',
      '..2..#..####..#.......',
      '.....#........#.......',
      '..........b...........',
      '...####..........##...',
      '......................',
      '...##..........####...',
      '...........m..........',
      '.......#........#.....',
      '.......#..####..#..a..',
      '.......#........#.....',
      '...*...#........#.....',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Rafales roses',
    map: [
      '......................',
      '......................',
      '..1...................',
      '.......___....___.....',
      '..2...................',
      '.........H....H.......',
      '.........H....H...p...',
      '.....####H....H####...',
      '......................',
      '.....####H....H####...',
      '.........H....H.......',
      '.........H....H.......',
      '..................p...',
      '.......___....___.....',
      '......................',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Snipers',
    map: [
      '......................',
      '......................',
      '...................g..',
      '..1...........#####...',
      '..............#.......',
      '..2...........#.......',
      '......####............',
      '......#...............',
      '......#.......___.....',
      '......#...............',
      '......####............',
      '..............#.......',
      '..............#.......',
      '..............#####...',
      '...................g..',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Labyrinthe',
    map: [
      '......................',
      '.1....#.......#.......',
      '......#...p...#...y...',
      '.2....#.......#.......',
      '......###...###.......',
      '......................',
      '..oo......##......oo..',
      '..........##..........',
      '....m.....##.....m....',
      '..........##..........',
      '..oo......##......oo..',
      '......................',
      '.......###...###......',
      '.........#...#........',
      '.........#...#........',
      '.........#...#........',
      '......................',
    ],
  },
  {
    name: 'Le Colosse',
    map: [
      '......................',
      '......................',
      '..1.......oo..........',
      '.......H.........H....',
      '..2....H.........H....',
      '......................',
      '.....oo...............',
      '...............a......',
      '..........H...........',
      '..........H.....X.....',
      '.....oo...............',
      '...............a......',
      '......................',
      '.......H.........H....',
      '.......H.........H....',
      '..........oo..........',
      '......................',
    ],
  },
  {
    name: 'Ombres violettes',
    map: [
      '......................',
      '......................',
      '..1...................',
      '........o.....o.......',
      '..2.....o..v..o.......',
      '.....HHHo.....oHHH....',
      '......................',
      '......................',
      '.........#####........',
      '......................',
      '......................',
      '.....HHHo.....oHHH....',
      '........o..v..o.......',
      '........o.....o.......',
      '......................',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Forteresse',
    map: [
      '......................',
      '..1...................',
      '......................',
      '..2.........#######...',
      '............#.....#...',
      '............#..g..#...',
      '...ooo......#.....#...',
      '...o........##o.o##...',
      '...o..................',
      '...ooo..........p.....',
      '..........s...........',
      '......................',
      '....#####.......p.....',
      '......................',
      '......................',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Fantômes',
    map: [
      '......................',
      '......................',
      '..1......#...#........',
      '.........#...#....w...',
      '..2......#...#........',
      '.........#...#........',
      '......................',
      '...###.....___...###..',
      '......................',
      '...###.....___...###..',
      '......................',
      '.........#...#........',
      '.........#...#........',
      '.........#...#....w...',
      '.........#...#........',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Coalition',
    map: [
      '......................',
      '.1.......o.........+..',
      '.........o.......g....',
      '.2.......o............',
      '.........o....#####...',
      '....###..o............',
      '......#.......a.......',
      '......#...............',
      '...*..#...HHHH........',
      '......#...............',
      '......###.......m.....',
      '..............#####...',
      '...........o..........',
      '...........o......v...',
      '...........o..........',
      '........+..o.......*..',
      '......................',
    ],
  },
  {
    name: 'Éclair noir',
    map: [
      '......................',
      '......................',
      '..1...................',
      '......#..........#....',
      '..2...#....oo....#....',
      '......#....oo....#....',
      '......#..........#....',
      '......................',
      '..........____........',
      '......................',
      '......#..........#....',
      '......#....oo....#....',
      '......#....oo....#.k..',
      '......#..........#....',
      '......................',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Tempête',
    storm: true,
    map: [
      '......................',
      '.1....................',
      '......#...........k...',
      '.2....#.....g.........',
      '......#...............',
      '......#####....####...',
      '..............#.......',
      '...oooo.......#.......',
      '..............#...w...',
      '...oooo...............',
      '..........H...........',
      '..........H....####...',
      '......#####...........',
      '..................v...',
      '......................',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Ultime',
    map: [
      '......................',
      '.1........H...........',
      '..........H.......k...',
      '.2........H...........',
      '..........H....oo.....',
      '....ooo........oo.v...',
      '......................',
      '...######....######...',
      '..........w...........',
      '...######....######...',
      '......................',
      '....ooo........oo.v...',
      '..........H....oo.....',
      '..........H...........',
      '..........H.......k...',
      '..........H...........',
      '......................',
    ],
  },
  {
    name: 'Va-et-vient',
    map: [
      '......................',
      '......................',
      '..1.......####........',
      '..........#..#....v...',
      '..2...*...#..#........',
      '..........#..#........',
      '.......####..####.....',
      '.......#........#.....',
      '.......#...+..g.#..*..',
      '.......#........#.....',
      '.......####..####.....',
      '..........#..#........',
      '..........#..#........',
      '...+......#..#....w...',
      '..........####........',
      '......................',
      '......................',
    ],
  },
  {
    name: 'Couvre-feu',
    night: true,
    map: [
      '......................',
      '.......#......#.......',
      '..1....#..b...#....p..',
      '.......#......#.......',
      '..2....o......o.......',
      '.......o..HH..o.......',
      '..........HH..........',
      '####..............####',
      '......___....___..a...',
      '####..............####',
      '..........HH..........',
      '.......o..HH..o.......',
      '.......o......o.......',
      '.......#......#.......',
      '.......#..y...#....a..',
      '.......#......#.......',
      '......................',
    ],
  },
];

/**
 * Handmade missions placed after the campaign's opening run (mission number → map). They keep the generated
 * missions around them where they are, and the boss missions stay boss missions.
 */
export const EXTRA_LEVELS: Record<number, LevelDef> = {
  // iteration 131: « La Grande Tortue ». Grandmother's pond: a long pool in the middle (shells fly over it, tanks go
  // round it), low banks of walls along the edges to bank your shells off, three powder kegs on the shore, an ash and a
  // marine tank. Her dome sends back whatever strikes her from the front: bank your shells into her back, or shoot the
  // egg she lays under her tail (or a keg beside her) to throw her on her back
  134: {
    name: 'La Grande Tortue',
    map: [
      '......................',
      '..1.......#####.......',
      '......................',
      '..2.................a.',
      '....##..........##....',
      '......................',
      '.......0..____........',
      '.........______..0....',
      '...H.....______...¶.H.',
      '.........______.......',
      '.......0..____........',
      '......................',
      '....##..........##....',
      '....................m.',
      '......................',
      '..........#####.......',
      '......................',
    ],
  },
  // iteration 130: « La Tortue ». The turtle pit: a big pit in the middle of the table (shells fly over it, tanks
  // go round it), two Tortues on their rocks out in the pit (one beside a powder keg), two on the banks, a grey and a pink
  // tank. A shell fired at a Tortue makes it hide, and glances off its shell: fire as it pokes its head out, or catch it
  // in its shell with a blast (a mine, the keg) to throw it on its back
  133: {
    name: 'La fosse aux tortues',
    map: [
      '......................',
      '..1..........;;.......',
      '.............;;.......',
      '..2...................',
      '.........____....0....',
      '....HH..______........',
      '.......________...p...',
      '..;;...__§0__§_.......',
      '..;;...________.......',
      '........______.....;;.',
      '.....0...____......;;.',
      '..................§...',
      '......#####...........',
      '...........a......HH..',
      '....§....0........HH..',
      '..............;;......',
      '......................',
    ],
  },
  // iteration 128: « Le Jongleur ». The big top: a round ring of low walls in the middle of the table, tall posts holding
  // up the tent, three Jongleurs (one in the ring) and their friends. Their juggling eats the shells fired straight at them: fire when a
  // ball has just flown off, bank a shell round the ring, and never drive up close (the balls brush whoever comes near)
  132: {
    name: 'Le chapiteau',
    map: [
      '......................',
      '..1.......H...........',
      '..................y...',
      '..2.....#####.........',
      ".......#.....#....'...",
      '......#...a...#.......',
      '.HH..#.........#..HH..',
      ".....#....'....#......",
      '.....#.........#......',
      '.HH..#.........#..HH..',
      '......#.......#.......',
      '.......#.....#....m...',
      '........##.##.........',
      '......................',
      "...........H......'...",
      '......................',
      '......................',
    ],
  },
  // iteration 126: « Le Prisme ». The kaleidoscope: a hall of long low walls and tall glass pillars, three Prismes behind
  // the walls with an ash, a marine and a yellow tank. A Prisme never needs a clear line: it banks its shell off a wall,
  // and at the ricochet the shell splits in three. Keep away from the walls it aims at, or catch it in the open
  131: {
    name: 'Le kaléidoscope',
    map: [
      '......................',
      '..1.........#....."...',
      '............#.........',
      '..2...HH....#....###..',
      '......HH..............',
      '..........a....#......',
      '####......#....#..m...',
      '..........#....#......',
      '.....HH...#......."...',
      '.....HH...#...HH......',
      '..............HH......',
      '####.....#####........',
      '...................y..',
      '.......#........###...',
      '.......#....HH........',
      '.......#....HH...."...',
      '......................',
    ],
  },
  // iteration 125: « Les tremplins ». Leapfrog: a long low wall cuts the table in two, the enemies wait behind more low
  // walls, in nooks no ricochet reaches. Little wooden ramps lie at the foot of the walls: a shell that rolls onto one
  // leaps over the wall and lands on the other side. The two tall pillars in the middle stop the leaps; and the enemies
  // know the ramps too
  129: {
    name: 'Saute-mouton',
    map: [
      '......................',
      '.........#............',
      '..1......#.....###..a.',
      '........`#.......#....',
      '..2......#.....`.#.m..',
      '.........#.......#....',
      '.........#............',
      '....HH........###.....',
      '............`.#y#.....',
      '....HH........#.#.....',
      '.........#............',
      '.........#.......#....',
      '........`#.....`.#.p..',
      '.........#.......#....',
      '.........#.....###..a.',
      '.........#............',
      '......................',
    ],
  },
  // iteration 124: « Le Coucou ». New Year's Eve in the clockmaker's shop: twelve tall pillars stand round the floor like
  // the hours of a dial, and the Coucou walks in the middle, its clock ticking toward midnight. At three, six and nine
  // its bird sings a fan of shells; at midnight, a ring of twelve. Every hit sets its clock back two hours: keep at it,
  // and the twelve strokes never come. A marine, a yellow and an ash tank keep the edges of the dial
  128: {
    name: 'Les douze coups',
    map: [
      '......................',
      '..........HH..........',
      '......H........H...a..',
      '......................',
      '......................',
      '...H......oo......H...',
      '..........oo..........',
      '.1.....o......o....m..',
      '..H............-....H.',
      '.2.....o......o....y..',
      '..........oo..........',
      '...H......oo......H...',
      '......................',
      '......................',
      '......H........H......',
      '..........HH..........',
      '......................',
    ],
  },
  // iteration 122: « Le Plieur ». The paper mill: rows of tall reams (high walls) to slip behind, three Plieurs at the far
  // end with an ash, a marine and a yellow tank. Their orange planes chase you round every corner: wait behind a ream
  // until the plane is about to reach you, then step aside and let it crumple on the wall… or shoot it down on the way
  127: {
    name: 'La papeterie',
    map: [
      '......................',
      '..1...........HH...?..',
      '..............HH......',
      '..2....HHH............',
      '...............a......',
      '.....o...........HHH..',
      '.....o....HH..........',
      '.....o....HH......?...',
      '......................',
      '...HHH.......m........',
      '..........o.....HH....',
      '..........o.....HH....',
      '..HH......o...........',
      '..HH...........y......',
      '.......HHH.........?..',
      '......................',
      '......................',
    ],
  },
  // iteration 120: « Le Photographe ». The photo studio: tall screens (high walls) to step behind, three Photographes
  // posing in the open with an ash, a marine and a yellow tank to take advantage of their flashes. When one raises its
  // camera, its cone shows on the floor: get out of it, or behind a screen, before « Clic-clac ! »… or shoot it first
  126: {
    name: 'Le studio photo',
    map: [
      '......................',
      '..1.........H.......(.',
      '............H.........',
      '..2....HH...H....m....',
      '......................',
      '.........o.......HH...',
      '...H.....o............',
      '...H.....o.....(......',
      '...H..........H.......',
      '..............H...a...',
      '......HH......H.......',
      '..............o.......',
      '...........y..o...H...',
      '..H...............H...',
      '..H.......(.......H...',
      '..H.......H...........',
      '......................',
    ],
  },
  // iteration 119: « Le Perroquet ». The aviary: rows of wooden perches (short walls) and three Perroquets among them,
  // with an ash and a yellow tank. Every shot you fire, a Perroquet within earshot repeats a moment later, from where it
  // stands: never shoot along the line that joins you to a Perroquet, take them from the side, or let your shells hit
  // walls far away from them
  125: {
    name: 'La volière',
    map: [
      '......................',
      '..1.......#.........5.',
      '..........#...........',
      '..2.......#....##.....',
      '..................a...',
      '.....##...............',
      '..........o....5......',
      '..........o...........',
      '....#.....o.......##..',
      '....#.................',
      '....#.......##........',
      '...............o......',
      '..##...........o..y...',
      '..........#...........',
      '..........#.......5...',
      '..........#...........',
      '......................',
    ],
  },
  // iteration 118: « Les tonneaux ». The powder store: rows of wooden kegs all over the floor, and the enemies keep close
  // to them. A shell into a keg lights its fuse: it bursts like a big mine and lights the kegs around it. Shoot the keg
  // next to a tank rather than the tank; but they know it too: never wait beside a keg
  124: {
    name: 'La poudrière',
    map: [
      '......................',
      '..1.......#.......0.a.',
      '..........#.......0...',
      '..2.......#...........',
      '..........#.....##..m.',
      '...............0#.....',
      '.......0.......0#.....',
      '.......0..............',
      '...##......00.....##..',
      '...........00..b......',
      '.......0..............',
      '.......0.......#..00..',
      '....####.......#......',
      '..........#........p..',
      '..........#..0........',
      '..........#..0....y...',
      '......................',
    ],
  },
  // iteration 116: « Le Vitrier ». The glassworks: long open aisles between cork racks, a Vitrier in each far corner and a
  // third one in the middle, a marine and a pink tank to keep you busy. No pane stands here at first: they plant them as
  // they go, and fire at the glass at once, so the shell turns at right angles and comes from the side. Knock a Vitrier
  // out and all its panes shatter; until then, its glass turns your shells too
  123: {
    name: 'La miroiterie',
    map: [
      '......................',
      '.1..............o...9.',
      '......................',
      '..2.....######........',
      '..............#...m...',
      '....#.................',
      '....#.......oo....#...',
      '....#.............#...',
      '.........#.9..#...#...',
      '...#.....#....#.......',
      '...#.......oo.........',
      '...#..............#...',
      '..........#.......p...',
      '..........######......',
      '......................',
      '.o..................9.',
      '......................',
    ],
  },
  // iteration 115: « Le Traîneau ». Christmas Day on the village green: a big red sleigh pulled by two wooden reindeer
  // makes its rounds round the great fir in the middle. When its bells ring, it dashes off and drops parcels behind it:
  // they look just like Cadeaux, but they are traps. Only real Cadeaux fall here, and one tumbles out of its sack every
  // third of its hit points: watch which crates sparkle. A marine and a yellow tank keep the far corners
  122: {
    name: 'La tournée',
    map: [
      '......................',
      '.1.........&&&........',
      '..........&&8&&....m..',
      '...##.....&&&&&.......',
      '...#..................',
      '.......&&&&&&&&.......',
      '....&&.&&....&&..o....',
      '....&8.&&.HH.&&..o....',
      '.2..&&.&&.HH.&&7......',
      '.......&&....&&.......',
      '.......&&&&&&&&.......',
      '...#..................',
      '...##.....&&&&&.......',
      '..........&&8&&....y..',
      '...........&&&........',
      '......................',
      '......................',
    ],
    crates: ['gift'],
  },
  // iteration 114: « Le Souffleur ». A draughty hall: two Souffleurs keep the far corners and a third one waits in a nook in
  // the middle, a marine tank on each wing and a few tanks between. Their gusts sweep the open lanes: a shot fired
  // straight at one comes back at you. Slip round the cork, take them from the side, or shoot while their bellows fill
  121: {
    name: 'Courant d’air',
    map: [
      '......................',
      '.1..........#.......m.',
      '............#.........',
      '..2.........#...a.....',
      '.....##.............).',
      '.....#.......oo.......',
      '......................',
      '.........##...........',
      '..oo.....#)......y....',
      '.........##...........',
      '......................',
      '.....#.......oo.......',
      '.....##.............).',
      '............#.........',
      '............#.......m.',
      '............#.........',
      '......................',
    ],
  },
  // iteration 113: « La veillée ». Christmas Eve on the village square: night has fallen, snow covers the cobbles and the
  // street lamps glow. Only gifts fall here (a shield now and then): each one torn open gives two bonuses at once. A
  // Bonhomme hides among the snowmen around the big lamp in the middle, marine and yellow tanks guard the far side
  119: {
    name: 'Le réveillon',
    night: true,
    crates: ['gift', 'gift', 'shield'],
    map: [
      '......................',
      '.1....&&&&&&&&&&...m..',
      '......&&8&&&&&8&&.....',
      '..2...&&&&##&&&&&.....',
      '..........!.......y...',
      '..!...###....###...!..',
      '.....&&&&&&&&&&&&.....',
      '.....&&8&&&oo&&8&&..a.',
      '.....&&&&l!!o&&&&&....',
      '.....&&8&&&oo&&8&&..p.',
      '.....&&&&&&&&&&&&.....',
      '..!...###....###...!..',
      '...........!......y...',
      '......&&&&##&&&&&.....',
      '......&&8&&&&&8&&.....',
      '......&&&&&&&&&&...m..',
      '......................',
    ],
  },
  // iteration 111: « Le Clairon ». A bandstand on the barracks square: a Clairon stands on it between four cork posts,
  // the troop all around. The moment it sees you, it raises its bugle and sounds the charge: the whole square hurries.
  // Sneak along the walls and silence it first (best while its bugle is up), then take the others at their own pace
  118: {
    name: 'Garde-à-vous !',
    map: [
      '......................',
      '.1.......#....#.....a.',
      '.........#....#.......',
      '..2......#....#.......',
      '.........##..##....y..',
      '......................',
      '....##..........##....',
      '....#....o..o....#....',
      '..........$...........',
      '....#....o..o....#....',
      '....##..........##..p.',
      '......................',
      '.........##..##.......',
      '.........#....#.......',
      '.....a...#....#....m..',
      '.........#....#.......',
      '......................',
    ],
  },
  // iteration 110: « Le Parapluie ». A rainy afternoon: only « Parapluie » crates fall here (and a shield now and then).
  // Two marine tanks and a green one fire long shots from the far side, two Remparts hold the middle behind their
  // shields, a teal one roams. Open an umbrella, turn it toward the shot and send it back (against a Rempart's shield, a rally)
  117: {
    name: 'Jour de pluie',
    crates: ['umbrella', 'umbrella', 'shield'],
    map: [
      '......................',
      '.1..........#.......m.',
      '............#.........',
      '...oo.......#....##...',
      '......................',
      '.........r............',
      '...##.............a...',
      '...#.......oo.........',
      '.2.........oo.......g.',
      '...#.......oo.........',
      '...##.................',
      '.........r............',
      '......................',
      '...oo.......#....##...',
      '............#.........',
      '............#.......m.',
      '......................',
    ],
  },
  // iteration 108: « Le Farceur ». A toy shop after closing time: plenty of bonus crates fall (only the plain ones)… and
  // two Farceurs leave their surprise boxes among them, dressed up the same. Drive into one and it pops in your face.
  // A real crate spins and sparkles; a surprise box never sparkles and shivers now and then. When in doubt, shoot it
  116: {
    name: 'La boîte à surprises',
    crates: ['shield', 'bounce', 'turbo', 'fan'],
    map: [
      '......................',
      '......................',
      '..1.....##....##....a.',
      '........#......#......',
      '......................',
      '...##.....z.......##..',
      '...#..............#...',
      '.........####.........',
      '.2.......#..#.........',
      '.........####.........',
      '...#..............#...',
      '...##.......z.....##..',
      '......................',
      '........#......#......',
      '........##....##....y.',
      '......................',
      '......................',
    ],
  },
  // iteration 107: « Le Grand Bonhomme ». The first day of winter: a giant snowman of three balls rules a snowy garden.
  // Every third of its hit points, a ball tumbles off its top and rolls across the table at you: side-step it. A Givré
  // frosts the floor by the pond and a Bonhomme hides among the real snowmen. Lighter with each ball gone, it speeds up
  115: {
    name: 'Le Grand Bonhomme',
    map: [
      '......................',
      '.1..........&&&&......',
      '...........&&8&&&..f..',
      '..##.......&&&&&......',
      '..#...................',
      '......&&&&............',
      '......&&&&......&&&...',
      '.2....&8&&...q..&l&...',
      '......&&&&......&&&...',
      '......&&&&............',
      '......................',
      '..#...................',
      '..##.......&&&&&......',
      '...........&&&8&&.....',
      '............&&&&......',
      '......................',
      '......................',
    ],
  },
  // iteration 105: « Le Bonhomme ». A snowy garden full of snowmen… one too many: three of them are Bonhommes in disguise,
  // they burst out when you come close (or when a shell hits their snow) and fire at once. A Givré and a grey tank hold
  // the far side. Look closely: a real snowman never breathes; a Bonhomme puffs a little cloud of steam now and then
  114: {
    name: 'Un bonhomme de trop',
    map: [
      '......................',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&8&&&&&&&&&&&&l&&a.',
      '.&&&&&&&&###&&&&&&&&&.',
      '.&&&&&&8&&&&&&8&&&&&&.',
      '.&&8&&&&&&&&&&&&&&&&&.',
      '..1&&&&&&8&&l&&&&&&8&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&&8&&&&&&&&&&8&&&f.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '..2&&&&&&8&&8&&&&&&&&.',
      '.&&8&&&&&&&&&&&&&&8&&.',
      '.&&&&&&l&&&&&&8&&&&&&.',
      '.&&&&&&&&###&&&&&&&&&.',
      '.&&&8&&&&&&&&&&&&8&&&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '......................',
    ],
  },
  // iteration 104: « L’Aimant de poche ». Only « Aimant » crates fall here (and a shield now and then): crossfire from
  // every side, two teal tanks and two pinks pouring shells into the open middle where the crates drop, a green one
  // bouncing its missiles from the far corner, and an Aimant of its own that pulls the shells the other way. Grab a
  // magnet and drive right through the storm: the shells bend round you, the crates come to you
  113: {
    name: 'Le champ magnétique',
    crates: ['magnet', 'magnet', 'shield'],
    map: [
      '......................',
      '.1.......m............',
      '...........##......p..',
      '..##.......##.........',
      '..#...................',
      '......................',
      '.......o......o.......',
      '.........A............',
      '.2.....o......o.....g.',
      '......................',
      '......................',
      '..#...................',
      '..##.......##.........',
      '...........##......p..',
      '.........m............',
      '......................',
      '......................',
    ],
  },
  // iteration 102: « La Grande Piñata ». A party room: the Grande Piñata hangs from the ceiling over the middle of the
  // table and swings back and forth, its swing slowly turning, throwing rings of sweets; two Piñatas and a pink tank
  // keep the party going. Cover in the corners only: the middle of the room is its playground
  112: {
    name: 'La Grande Piñata',
    map: [
      '......................',
      '.1..................u.',
      '......................',
      '..##..............##..',
      '..#................#..',
      '......................',
      '......................',
      '....o...........o.....',
      '.2..o.....n.....o...p.',
      '....o...........o.....',
      '......................',
      '......................',
      '..#................#..',
      '..##..............##..',
      '......................',
      '...................u..',
      '......................',
    ],
  },
  // iteration 101: « La glace qui craque ». A frozen lake fills the table: two yellow tanks sow their mines on it and a
  // Mortier lobs its cannonballs from the far shore; every blast cracks the ice, a second one breaks it into icy water.
  // The lake fills with holes as the fight goes on: keep moving over the cracks, and lure the foes onto them
  111: {
    name: 'Le lac gelé',
    map: [
      '......................',
      '.1......~~~~~~........',
      '......~~~~~~~~~~~..a..',
      '....~~~~~~~~~~~~~~~...',
      '...~~~~~~~##~~~~~~~~..',
      '..~~~~~~~~~~~~~~~~~y..',
      '..~~~~oo~~~~~~~~~~~...',
      '..~~~~~~~~~~~~HH~~~...',
      '.2~~~~~~~~~~~~HH~~~.M.',
      '..~~~~~~~~~~~~~~~~~...',
      '..~~~~oo~~~~~~~~~~~...',
      '..~~~~~~~~~~~~~~~~~y..',
      '...~~~~~~~##~~~~~~~~..',
      '....~~~~~~~~~~~~~~~...',
      '......~~~~~~~~~~~..a..',
      '.........~~~~~~.......',
      '......................',
    ],
  },
  // iteration 100: « La Piñata », for the hundredth iteration of the game. A birthday party: a long table of cork laid in
  // the middle of the room, three Piñatas waiting round it, a pink tank and a grey one keeping watch. Each hit shakes a
  // spray of sweets out of a Piñata: shoot from afar, then fetch the crate it drops when it bursts
  109: {
    name: 'Le goûter d’anniversaire',
    map: [
      '......................',
      '.1....................',
      '.................u....',
      '......#.......#.......',
      '......#.......#....a..',
      '......................',
      '.........oooooo.......',
      '......................',
      '.2.......oooooo..u....',
      '......................',
      '.........oooooo.......',
      '......................',
      '......#.......#....p..',
      '......#.......#.......',
      '...........u..........',
      '......................',
      '......................',
    ],
  },
  // iteration 99: « Le Hérisson ». A bramble patch: two Hérissons wait among short walls and cork; hit one and it rolls up
  // into a spiny ball that sends your shells back and rolls at you, bouncing off the walls. Step aside, then finish it
  // while it is bare. A grey tank and a brown one cover them from the far side
  108: {
    name: 'Le roncier',
    map: [
      '......................',
      '.1....................',
      '...................a..',
      '..........o...........',
      '......##........##....',
      '..................d...',
      '.......o..............',
      '..........HH..........',
      '.2........HH.......b..',
      '..........HH..........',
      '.......o..............',
      '..................d...',
      '......##........##....',
      '..........o...........',
      '......................',
      '......................',
      '......................',
    ],
  },
  // iteration 97: « La Patineuse ». A big ice rink in the middle of the table: two Patineuses glide round it, stop dead
  // and spin, then throw their star of shells; two grey tanks and a turquoise one hold the far side. On the ice everyone
  // slides: get out of line with a Patineuse as soon as she brakes and turns, or shoot her while she spins
  107: {
    name: 'La patinoire',
    map: [
      '......................',
      '.1.......#..#.........',
      '.........#..#.....a...',
      '.........~~~~.........',
      '......~~~~~~~~~~......',
      '....~~~~~~~~~~~~~~..i.',
      '...~~~~~oo~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '.2.~~~~~~~HH~~~~~~~.m.',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~oo~~~...',
      '....~~~~~~~~~~~~~~..i.',
      '......~~~~~~~~~~......',
      '.........~~~~.........',
      '.........#..#.....a...',
      '.........#..#.........',
      '......................',
    ],
  },
  // iteration 94: « Le Scarabée ». An oasis in the dunes, between rocks and a tall stone ring: two Scarabées dig under the
  // sand and come out behind you, where your gun does not look; a yellow tank buries its mines in the dunes, a grey one
  // and a violet one hold the far side. Watch the bumps of sand: where one stops and bulges, a Scarabée comes out
  106: {
    name: 'Les scarabées',
    map: [
      '......................',
      '.1.....,,,,,,,........',
      '......,,,,,,,,,...e...',
      '...##.,,,##,,,,,......',
      '.....,,,,,,,,,,,,..a..',
      '.....,,,o,,,,,o,,,....',
      '....,,,,o,HH,,o,,,,...',
      '....,,,,,,,,,,,,,,..v.',
      '.2..,,,,,,HH,,,,,,....',
      '....,,,,,,,,,,,,,,..y.',
      '....,,,,o,HH,,o,,,,...',
      '.....,,,o,,,,,o,,,....',
      '.....,,,,,,,,,,,,.....',
      '...##.,,,##,,,,,......',
      '......,,,,,,,,,...e...',
      '.......,,,,,,,........',
      '......................',
    ],
  },
  // iteration 93: « La tempête de sable ». A desert crossing in the wind: every half minute or so, a wall of sand sweeps
  // the table from left to right and hides everyone who is not close by. The yellows bury their mines in the dunes, a
  // white vanishes in the sand, the violets wait behind the rocks; move up while the wall passes
  105: {
    name: 'La tempête de sable',
    wind: 0,
    fog: 93,
    map: [
      '..........,,,,,,......',
      '.1.....,,,,,,,,,,.....',
      '......,,,,##,,,,,.....',
      '...##.,,,,,,,,,,......',
      '......,,,,,,,,,,,..y..',
      '.....,,,,o,,,,o,,,....',
      '.....,,,,o,,,,o,,,,.v.',
      '....,,,,,,,,,,,,,,....',
      '.2..,,,,,,HH,,,,,,..w.',
      '....,,,,,,,,,,,,,,....',
      '.....,,,,o,,,,o,,,,.v.',
      '.....,,,,o,,,,o,,,....',
      '......,,,,,,,,,,,..y..',
      '...##.,,,,,,,,,,......',
      '......,,,,##,,,,,.....',
      '.......,,,,,,,,,,.....',
      '..........,,,,,,......',
    ],
  },
  // iteration 92: « Le Grand Lanceur ». A fairground: the Grand Lanceur, a boss, waits behind its stalls of cork with a
  // grey tank and a pink one; tall posts and cork stalls make the tops bounce all over. Its own tops do not hurt it,
  // but shoot one back at it: a top sent by your shell knocks a hit point off it and leaves it seeing stars
  104: {
    name: 'La fête foraine',
    map: [
      '......................',
      '.1..........#.........',
      '............#.....a...',
      '....oo................',
      '..........H.....oo....',
      '......................',
      '.......o..........#...',
      '.......o..............',
      '.2..............x.....',
      '.......o..............',
      '.......o..........#...',
      '......................',
      '..........H.....oo....',
      '....oo................',
      '............#.....p...',
      '............#.........',
      '......................',
    ],
  },
  // iteration 90: « Le Kangourou ». A sheep run of short fences and pillars: two Kangourous hop about the far side and
  // throw their boomerangs round the corners, where no straight shot gets through; a grey tank and a brown one hold the
  // middle, a pink one roams. The fences do not shelter you from a boomerang: watch which side it leaves from
  103: {
    name: 'Le bush',
    map: [
      '......................',
      '.1....................',
      '..........#...........',
      '....##....#.....j.....',
      '..........#...........',
      '......................',
      '.....oo.......###.....',
      '..........HH..........',
      '.2........HH.......b..',
      '..........HH..........',
      '.....oo.......###.....',
      '......................',
      '..........#.......p...',
      '....##....#.....j.....',
      '..........#...........',
      '.................a....',
      '......................',
    ],
  },
  // iteration 88: « Le Lanceur ». A schoolyard at playtime: two Lanceurs behind the low walls of the far side pull their
  // cords now and then, and their tops come spinning down the yard; a grey and a pink tank cover them, a brown one keeps
  // the gate. Side-step the tops, or shoot them back up the yard: a top that runs down falls over, a shell sets it going
  102: {
    name: 'La cour de récré',
    map: [
      '......................',
      '.1.........#......W...',
      '...........#..........',
      '...oo......#....###...',
      '......................',
      '.......##........a....',
      '..........oo..........',
      '.2..............##..b.',
      '..........HH..........',
      '...............p......',
      '..........oo..........',
      '.......##.............',
      '.................###..',
      '...oo......#..........',
      '...........#......W...',
      '...........#..........',
      '......................',
    ],
  },
  // iteration 87: « Les toupies ». A playroom: three big wooden spinning tops let loose between low walls and two tall
  // ones in the middle. Two brown tanks keep watch, a grey, a violet, a green and a yellow one roam. A top that runs
  // into a tank leaves it seeing stars, defenceless: shoot a top to send it at a foe, then shoot the foe
  101: {
    name: 'La salle de jeux',
    map: [
      '......................',
      '.1........#.......b...',
      '..........#...........',
      '...6......#.....6.....',
      '..........#...........',
      '....###.......###..a..',
      '......................',
      '.2.......HHHH.........',
      '...........6......v...',
      '.........HHHH.........',
      '......................',
      '....###.......###.....',
      '...........#.......g..',
      '...........#..........',
      '...........#....y.....',
      '...........#.......b..',
      '......................',
    ],
  },
  // iteration 86: « Le Jardinier ». A kitchen garden: a few beds of box hedges, two Jardiniers on the far side, a grey, a
  // violet and a yellow tank between them and a brown one at the gate. Every few seconds a Jardinier leaves a sapling
  // behind it, and its hedgerow soon swallows your shells; hide in a hedge near one and its shears find you out
  99: {
    name: 'Le potager',
    map: [
      '......................',
      '.1..........;;....J...',
      '............;;........',
      '...##...........##....',
      '.......;;;............',
      '.......;;;....b.......',
      '..............;;;..a..',
      '.2...#........;;;.....',
      '.....#....HH..........',
      '..........HH......#...',
      '....;;;...........#...',
      '....;;;.......v.......',
      '..........;;;.........',
      '...##.....;;;...##....',
      '....................J.',
      '......;;........y.....',
      '......................',
    ],
  },
  // iteration 85: « Les haies ». A French garden: square parterres of box hedges round a stone fountain. Two brown tanks
  // and two green turrets lie in wait inside the hedges (each one with hedge on both sides stands in it): from afar
  // you only see the leaves; a grey, a violet and a pink tank roam the paths. Hide in the hedges too, fire from their
  // edge, and trim them with your shells (or a mine) to open a line of fire
  98: {
    name: 'Le jardin à la française',
    map: [
      '......................',
      '.1.......;;;;.....;;;.',
      '.........;;;;.....;b;.',
      '..;;;..........v..;;;.',
      '..;;;....#..#.........',
      '..;;;...........;;;;..',
      '........;;..;;..;;g;..',
      '.2......;;HH;;..;;;;..',
      '........;;HH;;........',
      '........;;..;;.....a..',
      '..;;;...........;;;;..',
      '..;;;....#..#...;;g;..',
      '..;;;...........;;;;..',
      '.........;;;;.........',
      '.........;;;;.....;;;.',
      '...........p......;b;.',
      '..................;;;.',
    ],
  },
  // iteration 83: « Le Castor ». A thick dam of cork splits the table from top to bottom (open only along the edges):
  // two Castors gnaw their way through it toward the players while a Maçon walls up behind them and a grey and a steel
  // tank keep watch; a pair of portals crosses it too, and the near bank is sand. Every gnawed hole is a new line of fire, both ways: shoot the Castor while its teeth are busy
  97: {
    name: 'Le barrage',
    map: [
      '......................',
      '........,,oo.......C..',
      '...##...,,oo..........',
      '........,,oo.....##.a.',
      '........,,oo..........',
      '.1...o..,,oo....*.....',
      '.....o..,,oo..#.......',
      '........,,oo..#....c..',
      '...###..,,oo..........',
      '........,,oo..#....s..',
      '.....o..,,oo..#.......',
      '.2...o..,,oo..........',
      '.......*,,oo..........',
      '........,,oo.....##...',
      '...##...,,oo..........',
      '........,,oo.......C..',
      '......................',
    ],
  },
  // iteration 81: « Le yo-yo de poche ». Only « Yo-yo » crates fall here (and a shield now and then): a player's yo-yo goes
  // through every foe on its way, so two long lanes string three brown tanks each, like beads; a Yo-yo in the middle
  // field throws its own yo-yo too, and hooks the crates it brushes before you do
  96: {
    name: 'La brochette',
    crates: ['yoyo', 'yoyo', 'shield'],
    map: [
      '......................',
      '..1...................',
      '....##############....',
      '.......b.b.b......#...',
      '....##############....',
      '......................',
      '......................',
      '.........o....o.......',
      '...##.....U......p.##.',
      '.........o....o.......',
      '......................',
      '......................',
      '....##############....',
      '...#......b.b.b.......',
      '....##############....',
      '..2...................',
      '......................',
    ],
  },
  // iteration 80: « Le Yo-yo ». Long open lanes where the yo-yos fly far, short walls to duck behind while one is out and
  // coming back, and cork in the middle lane. Three Yo-yos hold the far side with two grays and a yellow: wait for the
  // yo-yo to fly past, then strike its tank while it stands still, reeling in
  95: {
    name: 'Aller-retour',
    map: [
      '......................',
      '..1.......#.......U...',
      '..........#...........',
      '..2.......#....o......',
      '..........#....o...a..',
      '....###...............',
      '......................',
      '.........##....###....',
      '.........##..U...#..y.',
      '.........##....###....',
      '......................',
      '....###...............',
      '..........#....o...a..',
      '..........#....o......',
      '..........#...........',
      '..........#.......U...',
      '......................',
    ],
  },
  // iteration 79: « Les dominos ». Lines of giant dominoes across the table: walls until a shell knocks the first one
  // over, then the whole line goes down, one after the other, and the last one flattens whatever stands past its end.
  // The middle line ends right on a brown tank: shoot its first domino from the left and watch it go
  93: {
    name: 'Les dominos',
    map: [
      '......................',
      '..1...........#....y..',
      '..............#.......',
      '..2...........#...a...',
      '......||||||||#.......',
      '......................',
      '.........#......o.....',
      '.........#......o..m..',
      '...||||||||b....o.....',
      '.........#......o.....',
      '.........#......o..g..',
      '......................',
      '......||||||||#.......',
      '..............#...a...',
      '..............#.......',
      '..............#....y..',
      '......................',
    ],
  },
  // and the next one: two rows of standing columns, a gray tank between them, and two Quilleurs at the far end whose
  // bowling balls knock the dominoes over (onto whoever waits beside them). A shell down a column from its top end
  // brings the whole column down: mind where the last one lands
  94: {
    name: 'La grande chaîne',
    map: [
      '......................',
      '..1.....|.....|....K..',
      '........|.....|.......',
      '..2.....|..a..|...p...',
      '........|.....|.......',
      '........|.....|.......',
      '........|.....|.......',
      '.....##.........##....',
      '.....#....oo....#...g.',
      '.....##.........##....',
      '........|.....|.......',
      '........|.....|..y....',
      '........|.....|.......',
      '........|..a..|.......',
      '........|.....|.......',
      '..............|....K..',
      '......................',
    ],
  },
  // iteration 59, « Les sables mouvants »: dunes with whirls of quicksand in their hearts. Two yellows sow mines the sand
  // swallows, two violets and a pink hold the far side; cut between the whirls, never through them
  55: {
    name: 'Les sables mouvants',
    map: [
      '......................',
      '....,,,,......,,,,..v.',
      '...,,,@,,....,,@,,,...',
      '...,,,,,..##..,,,,....',
      '..1.......##.......y..',
      '.......o......o.......',
      '......,,,,..,,,,......',
      '..###.,,@,..,@,,.###..',
      '......,,,,..,,,,...p..',
      '..###.,,@,..,@,,.###..',
      '......,,,,..,,,,......',
      '.......o......o.......',
      '..2.......##.......y..',
      '...,,,,,..##..,,,,....',
      '...,,,@,,....,,@,,,...',
      '....,,,,......,,,,..v.',
      '......................',
    ],
  },
  // iteration 59: an hourglass of walls around a column of quicksand. Two whites (their tracks show in the sand), two
  // Pilleurs after the crates the whirls draw in, and a Mortier at the back
  63: {
    name: 'Le sablier',
    map: [
      '......................',
      '..1.....,,,,,,....w...',
      '.......,,,@@,,,.......',
      '...##...,,,,,,...##...',
      '....#............#....',
      '.....#....,,....#..t..',
      '......#..,@@,..#......',
      '..o.....,,@@,,.....o..',
      '........,,,,,,.....M..',
      '..o.....,,@@,,.....o..',
      '......#..,@@,..#......',
      '.....#....,,....#..t..',
      '....#............#....',
      '...##...,,,,,,...##...',
      '.......,,,@@,,,.......',
      '..2.....,,,,,,....w...',
      '......................',
    ],
  },
  // « Les moulins » (iteration 63): a windmill in the middle of the field. Its tower stops everything, its four sails turn
  // flat above the table and stop the shells they meet: the straight lines across the field open and close in turn
  49: {
    name: 'Le moulin',
    map: [
      '......................',
      '..1..............#..y.',
      '.................#....',
      '..2.....#........#..s.',
      '........#.............',
      '........#.....o.......',
      '..............o....g..',
      '......................',
      '..........Y...........',
      '......................',
      '.......o..............',
      '.......o.....#.....k..',
      '.............#........',
      '....#........#........',
      '....#...............v.',
      '....#.................',
      '......................',
    ],
  },
  // and three windmills in the wind (it blows to the right): the sails crawl in a lull and race in a gust, and a shot at
  // the switch in the middle (« Clac ! ») turns them all the other way round
  78: {
    name: 'Les moulins à vent',
    wind: 0,
    map: [
      '......................',
      '..1...........#.....w.',
      '..............#.......',
      '..2...........#....k..',
      '......................',
      '......Y.........Y.....',
      '......................',
      '...........%..........',
      '..##.............##...',
      '......................',
      '......................',
      '...........Y.......h..',
      '......................',
      '....#.........#....M..',
      '....#.........#....v..',
      '....#..............s..',
      '......................',
    ],
  },
  // iteration 64: « Le Meunier ». A flour mill in the wind: two windmills, sheds of cork and two Meuniers who throw their
  // sacks onto any friend left in view. The wind carries the clouds off toward the right: wait for them to drift away
  79: {
    name: 'La minoterie',
    wind: 0,
    map: [
      '......................',
      '..1.......#.....a.....',
      '..........#...........',
      '..2.......#.....F...g.',
      '......................',
      '....oo..........##....',
      '....oo....Y.....##....',
      '......................',
      '..................F...',
      '......................',
      '....##..........oo..p.',
      '....##....Y.....oo....',
      '......................',
      '..........#...........',
      '.....y....#...........',
      '..........#.....M.....',
      '......................',
    ],
  },
  // iteration 64: the bakehouse. Four ovens of cork, a tall kneading table, three Meuniers, a Rempart and a Mécano: the
  // clouds pile up, so blow them away with a mine… or slip into them yourself
  83: {
    name: 'Le fournil',
    map: [
      '......................',
      '..1....ooo....ooo.....',
      '.......o.o....o.o..F..',
      '..2....ooo....ooo.....',
      '......................',
      '...........HH.....r...',
      '...##......HH.........',
      '...##.................',
      '......F......##.......',
      '.............##...R...',
      '......................',
      '.......ooo....ooo.....',
      '.......o.o....o.o..k..',
      '.......ooo....ooo.....',
      '....................F.',
      '......................',
      '......................',
    ],
  },
  // iteration 69: « Les champignons ». A pinball table: a triangle of bumpers in the middle, pairs on the wings, two flippers'
  // walls. Every shell that touches a bumper comes back faster, « Boing ! », and the green tanks know how to use them
  82: {
    name: 'Le flipper',
    map: [
      '......................',
      '..............#.......',
      '..1.....O.....#....g..',
      '..............#.......',
      '..2...................',
      '.......#....O.....a...',
      '.......#..............',
      '.......#..O...O.......',
      '....O..............p..',
      '.......#..O...O.......',
      '.......#..............',
      '.......#....O.....y...',
      '..............#.......',
      '..............#.......',
      '........O.....#....m..',
      '......................',
      '...................g..',
    ],
  },
  // iteration 70: « Les paratonnerres ». A field under the storm with four lightning rods: every strike announced within
  // three tiles of one falls on its copper tip, harmless… but for the mines round its foot, which the current sets off.
  // Take shelter by a rod, or lure the enemies onto your mines next to one and wait for the sky
  86: {
    name: 'Les paratonnerres',
    storm: true,
    map: [
      '......................',
      '..1.......##.......v..',
      '..........##..........',
      '..2...T.........o..p..',
      '................o.....',
      '....##..........##....',
      '....#.....oo.....#.g..',
      '.........o..o.........',
      '...T.....o..o.....T...',
      '.........o..o.........',
      '....#.....oo.....#.m..',
      '....##..........##....',
      '.....o................',
      '.....o..........T..a..',
      '..........##..........',
      '..........##..........',
      '......................',
    ],
  },
  // iteration 73: « Le phare ». A rocky cape at night with a lighthouse in the middle: its beam sweeps the whole table,
  // and whoever it catches is seen from everywhere for a moment. Wait in the shadow of the rocks for it to pass, then go;
  // a shell on the tower turns the lantern round (handy to send the beam back onto the enemies)
  88: {
    name: 'Le phare',
    night: true,
    map: [
      '......................',
      '..1.......##.......y..',
      '..........##..........',
      '..2...o.........o..a..',
      '......o....#....o.....',
      '....###.........###...',
      '..........ooo.........',
      '.......#.......#...m..',
      '....##....Z.....##.g..',
      '.......#.......#......',
      '..........ooo......p..',
      '....###.........###...',
      '......o....#....o.....',
      '......o.........o..a..',
      '..........##..........',
      '..........##.......y..',
      '......................',
    ],
  },
  // and the next one, by day in the mist: two lighthouses face each other across a foggy harbour, turning opposite ways;
  // their beams cut through the banks of mist and give away whoever drives in them
  89: {
    name: 'La corne de brume',
    fog: 7,
    map: [
      '......................',
      '..1..........o.....v..',
      '.............o........',
      '..2....##.........y...',
      '.......#..............',
      '..........#####.......',
      '...................m..',
      '....o............o....',
      '....o.Z.......Z..o..a.',
      '....o............o....',
      '...................p..',
      '..........#####.......',
      '.......#..............',
      '.......##.........y...',
      '.............o........',
      '.............o.....g..',
      '......................',
    ],
  },
  // iteration 77: « Le Quilleur ». A bowling alley: long lanes between wooden gutters (walls), rows of skittles (cork) at
  // the far end, a return rack in the middle. Two Quilleurs roll their big balls down the lanes; a ball bounces off the
  // gutters and knocks down whoever is in its way. Side-step it (it is slow), and never wait at the end of a lane
  92: {
    name: 'Le bowling',
    map: [
      '......................',
      '..1..................K',
      '.......############...',
      '..2...................',
      '......................',
      '.......####..####...o.',
      '..o......a....a....oo.',
      '..o.................o.',
      '.......#..##..#.......',
      '..o.................o.',
      '..o......y....p....oo.',
      '.......####..####...o.',
      '......................',
      '......................',
      '.......############...',
      '.....................K',
      '......................',
    ],
  },
  // iteration 74: « Le Pêcheur ». A little fishing harbour: the sea (holes) along the bottom and in two basins, wooden
  // jetties out into it, crates of fish (cork) on the quays. Two Pêcheurs cast their nets from the jetties; whoever gets
  // caught is stuck for a moment under the guns of their friends. Dodge the nets (they are slow), or shoot them down
  91: {
    name: 'Le port de pêche',
    map: [
      '......................',
      '..1.......o.......N...',
      '..........o...........',
      '..2...##.....##....a..',
      '......#.......#.......',
      '...........o.....o....',
      '..o...___.....___..y..',
      '..o...___.....___.....',
      '.........#...#.....p..',
      '..o...___.....___.....',
      '..o...___.....___..a..',
      '...........o.....o....',
      '......#.......#.......',
      '..___.##.....##..___..',
      '..___....o........N...',
      '..___....o.......___..',
      '......................',
    ],
  },
  // iteration 71: « L’Artificier ». A fairground square on the eve of the fireworks: crates of rockets (cork) in rows, a
  // bandstand in the middle, and two Artificiers who toss lit firecrackers over the walls. A firecracker on your back?
  // Charge into an enemy to hand it over… the escorts are right there for that
  87: {
    name: 'Le bouquet final',
    map: [
      '......................',
      '..1........o.......y..',
      '...........o..........',
      '..2...##.......##..Q..',
      '......#.........#.....',
      '..........oo..........',
      '.....o...#..#...o..a..',
      '.....o..........o.....',
      '........#.HH.#........',
      '.....o..........o..p..',
      '.....o...#..#...o.....',
      '..........oo.......Q..',
      '......#.........#.....',
      '......##.......##..a..',
      '...........o..........',
      '...........o.......b..',
      '......................',
    ],
  },
  // iteration 69: the fairground at night. The bumpers light up at every kick: a shell flying round them gives itself away
  84: {
    name: 'La fête foraine',
    night: true,
    map: [
      '......................',
      '..1.......##.......w..',
      '...........#..........',
      '..2...O....#....O.....',
      '...................b..',
      '..........O...........',
      '.....####.....####....',
      '..O.........O......g..',
      '......................',
      '..O.........O......p..',
      '.....####.....####....',
      '..........O...........',
      '...................a..',
      '......O....#....O.....',
      '...........#..........',
      '...........##......w..',
      '......................',
    ],
  },
  // iteration 68: « Le Ferrailleur ». A scrapyard: heaps of cork scrap, a tall crusher in the middle and two Ferrailleurs
  // who come for every mine you lay. Lay one as bait, wait for the magnet to lift it… and shoot: the mine falls on them.
  // Under a storm (the 81st was a stormy generated mission): the lightning sets the mines off too
  81: {
    name: 'La casse',
    storm: true,
    map: [
      '......................',
      '..1.......oo.......a..',
      '..........oo..........',
      '..2...............E...',
      '....##..........##....',
      '....#....oo......#....',
      '.........oHHo.........',
      '..oo.....oHHo.....p...',
      '..oo......HH......oo..',
      '.........oHHo.....oo..',
      '....E....oHHo.........',
      '....#............#....',
      '....##..........##....',
      '......................',
      '..........oo.......E..',
      '.....m....oo..........',
      '...................r..',
    ],
  },
  // « Les réverbères » (iteration 62): a street at night, lit by six lamps. Whoever stands in their light is seen from the
  // whole table, the players as well as their foes: break the globes to slip into the dark… for fourteen seconds
  56: {
    name: 'La rue des réverbères',
    night: true, // (the generated 56th was a night mission: the nights stay as many)
    map: [
      '......................',
      '..HHH....HHH....HHH...',
      '..HHH....HHH....HHH.y.',
      '......................',
      '......!...!......!....',
      '......................',
      '..1...........s.......',
      '...........##.........',
      '......o....##....o..v.',
      '...........##.........',
      '..2...........s.......',
      '......................',
      '......!....!.....!....',
      '......................',
      '..HHH....HHH....HHH.w.',
      '..HHH....HHH....HHH.a.',
      '......................',
    ],
  },
  // and a park at night, under the storm, round a bandstand: the lightning shows everyone, the lamps show whoever lingers
  59: {
    name: 'Le kiosque à musique',
    night: true,
    storm: true, // (the generated 59th was a storm mission, with a Maçon and a Rempart: they stay)
    map: [
      '......................',
      '..1........o.......w..',
      '...........o..........',
      '..2...!....o....!..y..',
      '......................',
      '.......#........#.....',
      '.........#.##.#.......',
      '...!.....#....#....c..',
      '.........#.!..#.......',
      '.........#....#.......',
      '.........#.##.#.....a.',
      '.......#........#.....',
      '......................',
      '......!.........!..r..',
      '...........o..........',
      '...........o.......b..',
      '......................',
    ],
  },
  // « Les miroirs » (iteration 57): mirrors on pivots turn the shells a quarter turn, without using up a bounce
  47: {
    name: 'Le palais des glaces',
    map: [
      '......................',
      './........##........\\.',
      '......................',
      '...##....\\../....##...',
      '...#..............#.g.',
      '..1....../..\\......a..',
      '...#..............#...',
      '...##.....##.....##...',
      '..........##........p.',
      '...##.....##.....##...',
      '...#..............#...',
      '..2....../..\\......c..',
      '...#..............#.g.',
      '...##..../..\\....##...',
      '......................',
      '.\\........##......../.',
      '......................',
    ],
  },
  // and on this one, at night, every shell on a switch turns all the mirrors a quarter turn
  62: {
    name: 'Les miroirs tournants',
    night: true,
    map: [
      '......................',
      '....\\.....##.....\\..t.',
      '......................',
      '..##....\\....\\....##..',
      '..#................#..',
      '..1..\\...........\\.v..',
      '..........##..........',
      '........\\.%%./........',
      '..........##.......r..',
      '......../.%%.\\........',
      '..........##..........',
      '..2../.........../.c..',
      '..#................#..',
      '..##..../..../....##..',
      '......................',
      '..../.....##...../..s.',
      '......................',
    ],
  },
  // iteration 12: the Maçon's first building site, open ground for it to wall up
  21: {
    name: 'Le chantier',
    map: [
      '......................',
      '......................',
      '..........o.....c.....',
      '..1.......o...........',
      '..........o.......a...',
      '..2...................',
      '.......##......##.....',
      '.......#........#.....',
      '...........c..........',
      '.......#........#.....',
      '.......##......##.....',
      '......................',
      '..........o.......p...',
      '..........o...........',
      '..........o.....c.....',
      '......................',
      '......................',
    ],
  },
  // iteration 13: tunnels through a long wall, hide inside to slip past (but you cannot fire from in there)
  22: {
    name: 'Le tunnel',
    map: [
      '......................',
      '......................',
      '.........####.........',
      '.........####......a..',
      '..1......====.........',
      '.........####.........',
      '..2......####....m....',
      '..........##..........',
      '....o.....##.....##y..',
      '....o.....##..........',
      '.........####.........',
      '.........####....p....',
      '.........====.........',
      '.........####......a..',
      '.........####.........',
      '......................',
      '......................',
    ],
  },
  // iteration 13: a walled yard with six tunnel doors, an invisible tank prowling inside
  23: {
    name: 'Les galeries',
    map: [
      '......................',
      '..1...................',
      '.............g........',
      '..2...................',
      '......................',
      '..#####=####=#####....',
      '..#.......w......#....',
      '..#..____...____.#....',
      '..=...........v..=..k.',
      '..#..____...____.#....',
      '..#..............#....',
      '..#####=####=#####....',
      '......................',
      '.......o......o.......',
      '..................a...',
      '.....................y',
      '......................',
    ],
  },
  // iteration 15: the Pilleurs' flea market, cork stalls round an open square where the crates fall
  24: {
    name: 'Le marché aux puces',
    map: [
      '......................',
      '..............t.......',
      '..1....oo....oo.......',
      '.......o......o....a..',
      '..2...................',
      '....##..........##....',
      '....#....o..o....#....',
      '.........o..o.........',
      '..o..........t.....o..',
      '.........o..o.........',
      '....#....o..o....#....',
      '....##..........##....',
      '...................p..',
      '.......o......o.......',
      '.......oo....oo.......',
      '..............t.......',
      '......................',
    ],
  },
  // iteration 16: the toy factory's assembly line, three belts running across the table in turn
  25: {
    name: 'La chaîne de montage',
    map: [
      '......................',
      '..1.......#.......a...',
      '..........#...........',
      '..2.......#.....##....',
      '>>>>>>>>>>>>>>>>>>>>>>',
      '......o.......o.......',
      '....###...y.....###...',
      '......................',
      '<<<<<<<<<<<<<<<<<<<<<<',
      '......................',
      '....###.....p....###..',
      '......o.......o.......',
      '>>>>>>>>>>>>>>>>>>>>>>',
      '..........#.....##....',
      '..........#.......a...',
      '.......m..#...........',
      '......................',
    ],
  },
  // iteration 16: a merry-go-round of belts carrying brown and green turrets round the yard
  26: {
    name: 'Le carrousel',
    map: [
      '......................',
      '..1...................',
      '......................',
      '.......b.....b........',
      '......................',
      '.....##.......##......',
      '.....#....a.....#.....',
      '......................',
      '.......HHHHHHHH.....g.',
      '......................',
      '.....#.....p....#.....',
      '.....##.......##......',
      '......................',
      '........b.......b.....',
      '......................',
      '..2...................',
      '......................',
    ],
    belts: [
      '......................',
      '......................',
      '......................',
      '.V<<<<<<<<<<<<<<<<<<<.',
      '.V..................^.',
      '.V..................^.',
      '.V..................^.',
      '.V..................^.',
      '.V..................^.',
      '.V..................^.',
      '.V..................^.',
      '.V..................^.',
      '.V..................^.',
      '.>>>>>>>>>>>>>>>>>>>^.',
      '......................',
      '......................',
      '......................',
    ],
  },
  // iteration 21: a skating rink in the middle of the table, where nobody stops where they meant to
  27: {
    name: 'La patinoire',
    map: [
      '......................',
      '..1.......#...........',
      '..........#.......a...',
      '..2...................',
      '.....oo.........oo....',
      '......................',
      '.......#...p...#......',
      '.......#.......#......',
      '..........HH......y...',
      '.......#.......#......',
      '.......#...y...#......',
      '......................',
      '.....oo.........oo....',
      '......................',
      '..........#.......a...',
      '..........#...........',
      '......................',
    ],
    belts: [
      '......................',
      '......................',
      '......................',
      '......................',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '....~~~~~~~~~~~~~~....',
      '......................',
      '......................',
      '......................',
      '......................',
    ],
  },
  // iteration 22: the Rempart's first stand, a shield wall in the middle of the table; go round it, or bounce off the sides
  29: {
    name: 'Le rempart',
    map: [
      '......................',
      '......................',
      '..........#.......a...',
      '..1.......#...........',
      '......................',
      '..2.......#####.......',
      '..............#.......',
      '......................',
      '.....##.........r.....',
      '......................',
      '..............#.......',
      '..........#####.......',
      '......................',
      '..........#...........',
      '..........#.......p...',
      '......................',
      '......................',
    ],
  },
  // iteration 22: two Rempart escort a green turret through a courtyard: one of you draws their shields, the other strikes
  31: {
    name: 'La garde',
    map: [
      '......................',
      '..1...................',
      '.........##...........',
      '..2......##.....r.....',
      '......................',
      '.....o........###.....',
      '.....o..........#.....',
      '................#..g..',
      '...........oo...#.....',
      '................#.....',
      '.....o..........#.....',
      '.....o........###.....',
      '......................',
      '.........##.....r.....',
      '.........##...........',
      '...................y..',
      '......................',
    ],
  },
  // iteration 23: the first gusts. The wind blows down the map: shots fired across the table curve toward the bottom,
  // and the cork shelves hide the enemies from straight shots, not from curved ones
  33: {
    name: 'Coup de vent',
    wind: 90,
    map: [
      '......................',
      '......................',
      '..........#...........',
      '..1.......#......a....',
      '..........#...........',
      '......................',
      '.....ooo......####....',
      '..2...........#.......',
      '..............#...p...',
      '......................',
      '.....ooo......####....',
      '......................',
      '..........#...........',
      '..........#......y....',
      '..........#...........',
      '.................m....',
      '......................',
    ],
  },
  // iteration 23: a gale across the windmill posts; the wind blows toward the top right, into the violets' faces
  34: {
    name: 'La bourrasque',
    wind: 315,
    map: [
      '......................',
      '..1..........H........',
      '.............H....v...',
      '..2.....H.............',
      '........H.....oo......',
      '..............oo...g..',
      '.....oo...............',
      '.....oo.....H.........',
      '............H....p....',
      '........#.............',
      '........#....oo.......',
      '.............oo....w..',
      '...H..................',
      '...H.......H..........',
      '...........H.....v....',
      '......................',
      '......................',
    ],
  },
  // iteration 26: the first fog. Banks of mist drift across the table: deep inside one, a tank is lost to sight
  // (unless you come close, or it fires); the browns and greens wait in the mist, the ashes prowl
  35: {
    name: 'Purée de pois',
    fog: 1,
    map: [
      '......................',
      '..1...........o.......',
      '..............o...b...',
      '..2.....##....o.......',
      '........##............',
      '.....................a',
      '....oo.......##.......',
      '....oo.......##...g...',
      '.........a............',
      '......................',
      '...........oo.....##..',
      '....##.....oo.....##..',
      '....##................',
      '................a.....',
      '.........o............',
      '.........o.......b....',
      '......................',
    ],
  },
  // iteration 26: marshes in the fog, pools that shells fly over, a white tank somewhere in the mist
  36: {
    name: 'Les marais',
    fog: 7,
    map: [
      '......................',
      '..1...................',
      '.......____......p....',
      '..2....____...........',
      '...............___....',
      '.....m.........___....',
      '......................',
      '..___.......y.....m...',
      '..___.................',
      '.........____.........',
      '.........____...___...',
      '......p.........___...',
      '......................',
      '...___......m.........',
      '...___..........w.....',
      '......................',
      '......................',
    ],
  },
  // iteration 27: the Aimant's first stand, alone behind a low wall, two brown turrets cover it; wait for its field to drop
  37: {
    name: 'L’aimant',
    map: [
      '......................',
      '......................',
      '...............b......',
      '..1.......#...........',
      '..........#...........',
      '..2.......#.....##....',
      '................##....',
      '......................',
      '.......o.....A........',
      '......................',
      '................##....',
      '..........#.....##....',
      '..........#...........',
      '..........#...........',
      '...............b......',
      '......................',
      '......................',
    ],
  },
  // iteration 27: two Aimants guard a pink and a violet: their fields swallow the shots aimed at their friends
  38: {
    name: 'Les pôles',
    map: [
      '......................',
      '..1............A......',
      '.........##...........',
      '..2......##......p....',
      '......................',
      '.....o.......####.....',
      '.....o................',
      '...........o..........',
      '.........___......v...',
      '...........o..........',
      '.....o................',
      '.....o.......####.....',
      '......................',
      '.........##......y....',
      '.........##...........',
      '...............A......',
      '......................',
    ],
  },
  // iteration 31: the Givré's first stand, an open table it frosts over while two greys cover it from behind the cork
  39: {
    name: 'Le Givré',
    map: [
      '......................',
      '......................',
      '..1.......o.......a...',
      '..........o...........',
      '..2.......o...........',
      '......................',
      '......##.......##.....',
      '......................',
      '..............f.......',
      '......................',
      '......##.......##.....',
      '......................',
      '..........o...........',
      '..........o...........',
      '..........o.......a...',
      '......................',
      '......................',
    ],
  },
  // iteration 31: two Givrés skate round a pond while a pink and a green turret hold the far bank
  41: {
    name: 'Verglas',
    map: [
      '......................',
      '..1............f......',
      '.......#..............',
      '..2....#..........p...',
      '.......#..............',
      '................##....',
      '..........___.........',
      '.....oo...___.....g...',
      '..........___.........',
      '................##....',
      '.......#..............',
      '.......#..........p...',
      '.......#..............',
      '...............f......',
      '......................',
      '......................',
      '......................',
    ],
  },
  // iteration 33: a ravine splits the table, three bridges cross it; a mine on a bridge brings it down (and whoever is on it)
  32: {
    name: 'Le ravin',
    map: [
      '..........__..........',
      '..........__.......a..',
      '...##.....__.....##...',
      '..........::..........',
      '...##.....__.....##...',
      '..........__..........',
      '..1....o..__.....p....',
      '.......o..__..........',
      '..........::.......y..',
      '.......o..__..........',
      '..2....o..__.....b....',
      '..........__..........',
      '...##.....__.....##...',
      '..........::..........',
      '...##.....__.....##...',
      '..........__.......a..',
      '..........__..........',
    ],
  },
  // iteration 33: an island fort in a moat, four bridges lead in; cut them, or storm the green turrets
  42: {
    name: 'Les passerelles',
    map: [
      '......................',
      '...................w..',
      '......................',
      '.....______::______...',
      '.....______::______...',
      '.....__..........__...',
      '.....__..g....g..__...',
      '..1..__....##....__...',
      '.....::....##.v..::...',
      '..2..__....##....__...',
      '.....__..g.......__...',
      '.....__..........__...',
      '.....______::______...',
      '.....______::______...',
      '......................',
      '...................w..',
      '......................',
    ],
  },
  // iteration 34: the Mortier’s first stand: behind its wall bracket it lobs cannonballs over everything, two greys keep watch
  43: {
    name: 'Tir en cloche',
    map: [
      '......................',
      '......................',
      '..1......H......o.....',
      '.........H......o..a..',
      '..2......H............',
      '.........H....####....',
      '..............#.......',
      '..............#.M.....',
      '.....oo.......#.......',
      '..............#.......',
      '.........H....####....',
      '.........H............',
      '.........H......o..a..',
      '.........H......o.....',
      '......................',
      '......................',
      '......................',
    ],
  },
  // iteration 34: two Mortiers behind tall walls pound a lake shore, pink turrets and a yellow cover them
  44: {
    name: 'Le pilonnage',
    map: [
      '......................',
      '..1..............H.M..',
      '.................H....',
      '..2.....oooo.....HHH..',
      '......................',
      '.......#......p.......',
      '.......#..............',
      '.......#....______....',
      '............______..y.',
      '.......#....______....',
      '.......#..............',
      '.......#......p.......',
      '......................',
      '........oooo.....HHH..',
      '.................H....',
      '.................H.M..',
      '......................',
    ],
  },
  // iteration 36: a sea of sand between the two camps: everyone crawls across it, and a mine laid in the sand is buried
  46: {
    name: 'Les dunes',
    map: [
      '......,,,,,,,,,,......',
      '.....,,,,,,,,,,,,..a..',
      '...##,,,,,##,,,,,##...',
      '.....,,,,,,,,,,,,.....',
      '....,,,,o,,,,o,,,,....',
      '....,,,,o,,,,o,,,,.p..',
      '..1.,,,,,,,,,,,,,,....',
      '....,,,,,,##,,,,,,....',
      '....,,,,,,##,,,,,,.y..',
      '....,,,,,,##,,,,,,....',
      '..2.,,,,,,,,,,,,,,....',
      '....,,,,o,,,,o,,,,.p..',
      '....,,,,o,,,,o,,,,....',
      '.....,,,,,,,,,,,,.....',
      '...##,,,,,##,,,,,##...',
      '.....,,,,,,,,,,,,..a..',
      '......,,,,,,,,,,......',
    ],
  },
  // iteration 36: a night oasis ringed with sand, a violet on its island and one bridge in; the whites prowl the dunes
  48: {
    name: 'Nuit à l’oasis',
    night: true,
    map: [
      '......................',
      '..........,,,,....w...',
      '...###...,,,,,,.......',
      '.......,,,,,,,,,,.....',
      '......,,,,____,,,,....',
      '.....,,,,______,,,,.m.',
      '..1..,,,__,,,,__,,,...',
      '.....,,,_,,,,,,_,,,...',
      '.....,,,_,,v,,,_,,,.g.',
      '.....,,,_,,,,,,_,,,...',
      '..2..,,,__,,,,__,,,...',
      '.....,,,,__::__,,,,.m.',
      '......,,,,,,,,,,,,....',
      '.......,,,,,,,,,,.....',
      '...###...,,,,,,.......',
      '..........,,,,....w...',
      '......................',
    ],
  },
  // iteration 42: « La neige ». The first snowfall: deep snow slows everyone down, but every track packs it into a
  // trail at full speed (until the snow covers it again), and the yellows bury their mines in it; a portal links top and bottom
  57: {
    name: 'Premières neiges',
    map: [
      '......................',
      '.&&&&&&&&&*&&&&&&&&...',
      '.&&&&&&&&&&&&&&&&&&.y.',
      '.&&###&&&&&&&&&&###&..',
      '.&&&&&&&&&oo&&&&&&&&..',
      '.&&&&&&&&&oo&&&&&&&&a.',
      '..1&&&&&&&&&&&&&&&&&..',
      '.&&&&&&###&&###&&&&&..',
      '.&&&&&&&&&&&&&&&&&&&p.',
      '.&&&&&&###&&###&&&&&..',
      '..2&&&&&&&&&&&&&&&&&..',
      '.&&&&&&&&&oo&&&&&&&&a.',
      '.&&&&&&&&&oo&&&&&&&&..',
      '.&&###&&&&&&&&&&###&..',
      '.&&&&&&&&&&&&&&&&&&&y.',
      '.&&&&&&&&&*&&&&&&&&...',
      '......................',
    ],
  },
  // iteration 42: three white tanks in a snowfield. Invisible as ever, but their tracks in the snow give them away
  58: {
    name: 'Traces dans la neige',
    map: [
      '......................',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&&&HH&&&&&&HH&&&&w.',
      '.&&&&&HH&&&&&&HH&&&&&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&###&&&&&&&&###&&&.',
      '..1&&&&&&&&&&&&&&&&&g.',
      '.&&&&&&&&&&&w&&&&&&&&.',
      '.&&&&&&&HH&&HH&&&&&&&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '..2&&&&&&&&&&&&&&&&&g.',
      '.&&&###&&&&&&&&###&&&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&&&HH&&&&&&HH&&&&&.',
      '.&&&&&HH&&&&&&HH&&&&w.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '......................',
    ],
  },
  // iteration 53: « Les bonshommes de neige ». A snowy garden dotted with snowmen: each one stops a shell, loses its head,
  // stops a second one and falls into a heap of snow. Cover that melts under fire, on both sides; the yellows bury their mines
  66: {
    name: 'Le jardin d’hiver',
    map: [
      '......................',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&8&&&&&&&&&&&&8&&b.',
      '.&&&&&&&&###&&&&&&&&&.',
      '.&&&&&&8&&&&&&8&&&&&&.',
      '.&&8&&&&&&&&&&&&&&&a&.',
      '..1&&&&&&8&&8&&&&&&&&.',
      '.&&&&&&&&&&&&&&&&&8&&.',
      '.&&&&8&&&&&&&&&&8&&&y.',
      '.&&&&&&&&&&&&&&&&&8&&.',
      '..2&&&&&&8&&8&&&&&&&&.',
      '.&&8&&&&&&&&&&&&&&&t&.',
      '.&&&&&&8&&&&&&8&&&&&&.',
      '.&&&&&&&&###&&&&&&&&&.',
      '.&&&8&&&&&&&&&&&&8&&g.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '......................',
    ],
  },
  // iteration 53: two snow forts face each other, a wall of snowmen each. The Mortiers' cannonballs bring down the players'
  // fort, the Givré freezes the snow between them: knock the heads off the far snowmen first, then aim through the gaps
  77: {
    name: 'La bataille de boules de neige',
    map: [
      '......................',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&&8&&&&HH&&&&8&&p&.',
      '.&&&&8&&&&&&&&&&8&&&&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&&8&&&###&&&&8&&M&.',
      '..1&&8&&&&&&&&&&8&&&&.',
      '.&&&&&&&&&&&&&&&&&&v&.',
      '.&&&&8&&&&oo&&&&8&&&&.',
      '.&&&&&&&&&&&&&&&&&&f&.',
      '..2&&8&&&&&&&&&&8&&&&.',
      '.&&&&8&&&###&&&&8&&M&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '.&&&&8&&&&&&&&&&8&&&&.',
      '.&&&&8&&&&HH&&&&8&&p&.',
      '.&&&&&&&&&&&&&&&&&&&&.',
      '......................',
    ],
  },
  // iteration 58: « L’Illusionniste ». A little theatre: rows of cork seats, the stage in the middle, and the conjurer
  // in its top hat. When it sees you it taps its wand, vanishes in a puff of stars and comes back as three: only one is real
  73: {
    name: 'Le petit théâtre',
    map: [
      '......................',
      '..1...................',
      '.......o..o..o..o.....',
      '..2...................',
      '.......o..o..o..o.....',
      '......................',
      '.....###........###...',
      '.....#..............a.',
      '.....#.......I........',
      '.....#..............r.',
      '.....###........###...',
      '......................',
      '.......HH......HH.....',
      '......................',
      '..........s...........',
      '......................',
      '......................',
    ],
  },
  // iteration 58: a hall of mirrors with two Illusionnistes: four mirages at once, shells of stars everywhere, and the real
  // shells turned by the glass. Watch who drives through whom, and keep one shot for each
  76: {
    name: 'La galerie des glaces',
    map: [
      '......................',
      '..1.....\\.....I...../.',
      '......................',
      '..2...##........##....',
      '......#..........#..c.',
      '......................',
      '....../...HH...\\......',
      '..........HH..........',
      '...o......HH.......I..',
      '...o......HH..........',
      '....\\.....HH.../......',
      '......................',
      '......#..........#....',
      '......##........##..r.',
      '......................',
      '.\\.......t........../.',
      '......................',
    ],
  },
  // iteration 56: « Le Spectre ». Two Spectres haunt the rooms of a manor, behind walls two tiles thick (a Maçon thickens
  // them): their shells go straight through, yours bounce off… unless you pick up one of the « Passe-muraille » crates that fall here too
  71: {
    name: 'Le manoir hanté',
    crates: ['ghost', 'shield'],
    map: [
      '......................',
      '..1......##.......##..',
      '.........##...P...##.b',
      '..2......##.......##..',
      '.........##.......##..',
      '.........####..####...',
      '......................',
      '...oo..............p..',
      '...oo.....HH..........',
      '..........HH.......c..',
      '.........####..####...',
      '.........##.......##..',
      '.........##...P...##..',
      '.........##.......##.y',
      '.........##.......##..',
      '......................',
      '......................',
    ],
  },
  // iteration 56: an attic at night, full of trunks and tall stacks: three Spectres shoot through everything, a white tank
  // hides in the dark and a Maçon piles up cork. Listen for the « wouuh » of a shell slipping into a trunk, and keep moving
  72: {
    name: 'Le grenier hanté',
    night: true,
    map: [
      '......................',
      '..1.........#.....#...',
      '.......#..........P...',
      '..2.........#.....#...',
      '....HHHHH.............',
      '..........#...#...#...',
      '.......w..............',
      '..........#...#...#.g.',
      '...oo.........HHH.....',
      '...oo.....#...#...#...',
      '...................P..',
      '..........#...#...#...',
      '....HHHHH.............',
      '.........P..#.....#...',
      '.......#..............',
      '............#.....#.c.',
      '......................',
    ],
  },
  // iteration 52: « Le passe-muraille ». Thick walls, two tiles deep, hide the enemies from every angle but the long way
  // round; only the crates of the « Passe-muraille » (through the wall!) and the « Détonateur » (a trap they cannot see) fall
  // here, a Pilleur races the players to them and a Maçon thickens the walls
  69: {
    name: 'Les murs épais',
    crates: ['ghost', 'remote'],
    map: [
      '......................',
      '..1.....##.......##...',
      '........##...v...##.m.',
      '..2.....##.......##...',
      '........##.......##...',
      '........##..####......',
      '............####...t..',
      '...oo.................',
      '...oo........s........',
      '......................',
      '........####......##..',
      '........####......##..',
      '..............g...##..',
      '.....##...........##.c',
      '.....##...####....##..',
      '..........####........',
      '......................',
    ],
  },
  // iteration 54: « Le blizzard ». A snowfield in the wind: every fifteen seconds a squall sweeps the table, nobody sees
  // farther than three tiles, the enemies lose you (and you lose them), and the trails fill up fast; a portal links top and bottom. Strike between squalls
  54: {
    name: 'Le blizzard',
    wind: 200,
    blizzard: true,
    map: [
      '......................',
      '.&&&&&&&&&*&&&&&&&&&&.',
      '.&&&&&&&&&&&&&&&&&s&&.',
      '.&&###&&&&HH&&&&&&&&&.',
      '.&&&&&&&8&&&&8&&&###&.',
      '.&&&&&&&&&&&&&&&&&&y&.',
      '..1&&&&###&&&&&&&&&&&.',
      '.&&&&&&&&&&&8&&&m&&&&.',
      '.&&&8&&&&&&&&&&&&&&&g.',
      '.&&&&&&&&&&&8&&&&&&&&.',
      '..2&&&&###&&&&&&&&&&&.',
      '.&&&&&&&&&&&&&&&&&&y&.',
      '.&&&&&&&8&&&&8&&&###&.',
      '.&&###&&&&HH&&&&&&&&&.',
      '.&&&&&&&&&&&&&&&&&a&&.',
      '.&&&&&&&&&*&&&&&&&&&&.',
      '......................',
    ],
  },
  // iteration 54: a mountain pass, at night, in the blizzard. A Veilleur sweeps the middle with its beam (a squall blinds
  // it too), the Givré freezes the snow, a Pilleur hunts the crates, an ash and a violet guard the far end: slip from snowman to
  // snowman while the squall blows
  75: {
    name: 'Nuit blanche',
    night: true, // (the generated 75th was a night mission: the nights stay as many)
    wind: 270,
    blizzard: true,
    map: [
      '......................',
      '.&&&&&HHH&&&&HHH&&&&&.',
      '.&&&&&HHH&&&&HHH&&&a&.',
      '.&&8&&&&&&8&&&&&&&&&&.',
      '.&&&&&&&&&&&&&&&&&8&&.',
      '.HHH&&&&&###&&&&&&&p&.',
      '..1&&8&&&&&&&&8&&&&&&.',
      '.&&&&&&&&&&&&&&&&&HH&.',
      '.&&&8&&&&&&L&&&&&&HHf.',
      '.&&&&&&&&&&&&&&&&&HH&.',
      '..2&&8&&&&&&&&8&&&&&&.',
      '.HHH&&&&&###&&&&&&&t&.',
      '.&&&&&&&&&&&&&&&&&8&&.',
      '.&&8&&&&&&8&&&&&&&&&&.',
      '.&&&&&HHH&&&&HHH&&&v&.',
      '.&&&&&HHH&&&&HHH&&&&&.',
      '......................',
    ],
  },
  // iteration 51: « Le Mécano ». At night, it works behind a tall fence at the back of the garage, while a steel tank, a pink
  // and a grey tank hold the front: go round the fence and shoot it first, or every wreck rolls again
  67: {
    name: 'Le garage',
    night: true, // (the 67th was a night mission before it got its own map: the nights stay as many)
    map: [
      '......................',
      '..1........#..........',
      '...........#.....p....',
      '..2........#..........',
      '...........#...HHHHH..',
      '...............H......',
      '.....oo........H...R..',
      '.....oo...s....H......',
      '...............HHHHH..',
      '......................',
      '...#####..............',
      '.............a........',
      '......................',
      '.........o.......##...',
      '.........o.......##.s.',
      '......................',
      '......................',
    ],
  },
  // iteration 51: a scrapyard at night, under a storm, with two Mécanos in opposite corners: they repair each other too, so take them both
  // down close together (a yellow tank sows mines in the sand in the middle)
  68: {
    name: 'La casse',
    night: true,
    storm: true, // (as the generated 68th was: lightning shows the Mécanos at work)
    map: [
      '......................',
      '..1......o....o.......',
      '.........o.y..o....R..',
      '..2......oo..oo.......',
      '......................',
      '....#............##...',
      '....#....,,,,....#....',
      '....#...,,v,,,...#..m.',
      '.........,,,,.........',
      '......................',
      '...##.........##......',
      '.........oo...........',
      '....R....oo...........',
      '......................',
      '.........##......a....',
      '.........##...........',
      '......................',
    ],
  },
  // iteration 47: « Le Veilleur ». A lighthouse on an island in the middle (out of reach: shoot it from the shore when its
  // beam looks away), a second one in a corner, and tall fences to hide behind while the light sweeps past
  64: {
    name: 'Le phare',
    map: [
      '......................',
      '.........H.....H......',
      '..1......H.....H...t..',
      '.........H.....H......',
      '...##..............##.',
      '......................',
      '..2.....o.____.o......',
      '........o._L._.o...r..',
      '........o.____.o......',
      '......................',
      '...##..............##.',
      '.........H.....H......',
      '.........H.....H...L..',
      '.........H.....H......',
      '......................',
      '..............a.......',
      '......................',
    ],
  },
  // iteration 47: a night patrol. Three Veilleurs light the courtyard: whoever they catch in their beam is given away to
  // the black and grey tanks prowling in the dark
  61: {
    name: 'La ronde de nuit',
    night: true,
    map: [
      '......................',
      '..1.....#......#....L.',
      '........#......#......',
      '..2.....#..oo..#..a...',
      '........#......#......',
      '......................',
      '.####.......L.....###.',
      '......................',
      '...........HH.....k...',
      '...........HH.........',
      '......................',
      '.####.............###.',
      '........#......#......',
      '...a....#..oo..#..L...',
      '........#......#......',
      '....................p.',
      '......................',
    ],
  },
  // iteration 41: « La Sauterelle ». Two tall fences cut the table: the Sauterelles leap over them to take the
  // players from behind, a pink and a grey tank hold the far side
  52: {
    name: 'Les sauterelles',
    map: [
      '......................',
      '.......H......H.......',
      '.......H......H...h...',
      '..1....H......H.......',
      '.......H..o...H.......',
      '.......H..o.......p...',
      '..2....H..o...H.......',
      '..............H.......',
      '....####......H....h..',
      '..............H.......',
      '.......H..o...H.......',
      '.......H..o.......a...',
      '.......H..o...H.......',
      '.......H......H.......',
      '.......H......H...h...',
      '.......H......H.......',
      '......................',
    ],
  },
  // iteration 41: streams (rows of pits) with a few bridges. The players go round by the bridges, the Sauterelles leap
  // straight over the water (and a bridge blown up under their landing spot sends them into the pit)
  53: {
    name: 'Les ruisseaux',
    map: [
      '......................',
      '.....__.....__.....h..',
      '..1..__..h..__........',
      '.....::.....::........',
      '.....__.....__...p....',
      '.....__.....__........',
      '..2..__.....__....h...',
      '.....__..o..__........',
      '.....::..o..::....a...',
      '.....__..o..__........',
      '.....__.....__....h...',
      '.....__.....__........',
      '.....__.....__...p....',
      '.....::.....::........',
      '.....__..h..__........',
      '.....__.....__.....h..',
      '......................',
    ],
  },
  // iteration 40: « Les interrupteurs ». A wall splits the table, its doors are red gates; a shell on a switch block
  // sinks the red gates and raises the blue ones in front of the players (and a stray enemy shell flips them back)
  45: {
    name: 'Les interrupteurs',
    map: [
      '......................',
      '..........##.......a..',
      '....]]....##..........',
      '..........[[...###....',
      '..........[[.....#..p.',
      '...%......##.....#....',
      '..1.......##..........',
      '....]]....##..........',
      '..........##.....y.g..',
      '....]]....##..........',
      '..2.......##..........',
      '...%......##.....#....',
      '..........[[.....#..p.',
      '..........[[...###....',
      '....]]....##..........',
      '..........##.......a..',
      '......................',
    ],
  },
  // iteration 40: a tug of war. Red gates shelter the enemies, blue ones the players: whoever hits a switch last has cover
  51: {
    name: 'Rouge ou bleu',
    map: [
      '......................',
      '...]]].........[[[.g..',
      '......................',
      '...[[[...####...]]]...',
      '..........%%......v...',
      '......]]......[[......',
      '..1...]]......[[...m..',
      '......]]......[[......',
      '....HH..........HH....',
      '......]]......[[......',
      '..2...]]......[[...m..',
      '......]]......[[......',
      '..........%%......v...',
      '...[[[...####...]]]...',
      '......................',
      '...]]].........[[[.g..',
      '......................',
    ],
  },
  // iteration 48: « Les ponts-levis ». A ravine splits the table; the blue drawbridges are down, the red ones up: a shell
  // on a switch swaps them (and the enemies' switch swaps them back)
  65: {
    name: 'Le pont-levis',
    map: [
      '..........__..........',
      '..........__..........',
      '....##....}}...##.....',
      '....##....}}...##..s..',
      '..........__..........',
      '..1.......__......v...',
      '..........__..oo......',
      '..........{{.......g..',
      '....%.....{{....%.....',
      '..........{{.......g..',
      '..........__..oo......',
      '..2.......__......v...',
      '..........__..........',
      '....##....}}...##..s..',
      '....##....}}...##.....',
      '..........__..........',
      '..........__..........',
    ],
  },
  // iteration 48: a toy factory astride the ravine. Every « Clac ! » swaps the drawbridges and turns the belts round
  74: {
    name: 'L’usine à bascule',
    map: [
      '..........__..........',
      '..........__......s...',
      '.>>>>>>>>.}}.>>>>>>>>.',
      '..........__..........',
      '...##.....__.....##...',
      '.1........__......c...',
      '....%.....__..........',
      '..........{{....#.....',
      '...oo.....{{....#..t..',
      '..........{{....#.....',
      '..........__.....%....',
      '.2........__......v...',
      '...##.....__.....##...',
      '..........__..........',
      '.<<<<<<<<.}}.<<<<<<<<.',
      '..........__......s...',
      '..........__..........',
    ],
  },
  // iteration 21: ice floes between the holes of a frozen lake, the green turrets watch the channels
  28: {
    name: 'La banquise',
    map: [
      '......................',
      '.1.......__......v....',
      '.........__...........',
      '.2....................',
      '....___.......___.....',
      '....___...g...___.....',
      '......................',
      '..........oo.......w..',
      '.....__...oo...__.....',
      '..........oo..........',
      '......................',
      '....___.......___.....',
      '....___...g...___.....',
      '......................',
      '.........__...........',
      '.........__......v....',
      '......................',
    ],
    belts: [
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
      '...~~~~~~~~~~~~~~~~...',
    ],
  },
};

export interface ParsedLevel {
  name: string;
  tiles: number[];
  spawns: [number, number][];
  enemies: { kind: TankKind; x: number; y: number }[];
  night?: boolean;
  storm?: boolean;
  /** Wind (iteration 23): where it mainly blows, in radians (grid axes), when it blows. */
  wind?: number;
  /** Fog (iteration 26): the seed of the banks of mist, when there is fog. */
  fog?: number;
  /** « Le blizzard » (iteration 54): squalls of snow sweep the (windy) table now and then. */
  blizzard?: boolean;
  /** Floor layer: conveyor belts (iteration 16), ice (iteration 21) and sand (iteration 36), one code per cell (0 none, 1 right, 2 left, 3 up, 4 down, 5 ice, 6 sand), only when the map has some. */
  belts?: number[];
  /** « Le Tortillard » (iteration 49): the loop of rails its train runs round, flat [x0, y0, x1, y1…] (closed: the last point joins the first). */
  rail?: number[];
  /** Only these kinds of bonus crates fall here, and more often (iteration 52, see LevelDef.crates). */
  crates?: BonusKind[];
  /** « Les toupies » (iteration 87): where the spinning tops start (the middle of their cells). */
  tops?: [number, number][];
}

export function parseLevel(def: LevelDef): ParsedLevel {
  const tiles = new Array(W * H).fill(Tile.Empty);
  const spawns: [number, number][] = [];
  const enemies: ParsedLevel['enemies'] = [];
  let belts: number[] | undefined;
  let tops: [number, number][] | undefined;
  for (let y = 0; y < H; y++) {
    const row = (def.map[y] ?? '').padEnd(W, '.');
    for (let x = 0; x < W; x++) {
      const c = row[x];
      const i = y * W + x;
      if (c === '#') tiles[i] = Tile.Wall;
      else if (c === 'H') tiles[i] = Tile.Tall;
      else if (c === 'o') tiles[i] = Tile.Cork;
      else if (c === '_') tiles[i] = Tile.Hole;
      else if (c === '*') tiles[i] = Tile.PortalA;
      else if (c === '+') tiles[i] = Tile.PortalB;
      else if (c === '=') tiles[i] = Tile.Tunnel;
      else if (c === BRIDGE_CHAR) tiles[i] = Tile.Bridge;
      else if (c === SNOWMAN_CHAR) tiles[i] = Tile.Snowman;
      else if (c === LAMP_CHAR) tiles[i] = Tile.Lamp;
      else if (c === MILL_CHAR) tiles[i] = Tile.Mill;
      else if (c === BUMPER_CHAR) tiles[i] = Tile.Bumper;
      else if (c === ROD_CHAR) tiles[i] = Tile.Rod; // « Les paratonnerres » (iteration 70)
      else if (c === BEACON_CHAR) tiles[i] = Tile.Beacon; // « Le phare » (iteration 73)
      else if (c === DOMINO_CHAR) tiles[i] = Tile.Domino; // « Les dominos » (iteration 79)
      else if (c === HEDGE_CHAR) tiles[i] = Tile.Hedge; // « Les haies » (iteration 85)
      else if (c === KEG_CHAR) tiles[i] = Tile.Keg; // « Les tonneaux » (iteration 118)
      else if (c === RAMP_CHAR) tiles[i] = Tile.Ramp; // « Les tremplins » (iteration 125)
      else if (c === MIRROR_A_CHAR) tiles[i] = Tile.MirrorA;
      else if (c === MIRROR_B_CHAR) tiles[i] = Tile.MirrorB;
      else if (c === SWITCH_CHAR) tiles[i] = Tile.Switch;
      else if (c === RED_GATE_CHAR) tiles[i] = Tile.RedUp;
      else if (c === BLUE_GATE_CHAR) tiles[i] = Tile.BlueDown;
      else if (c === RED_LIFT_CHAR) tiles[i] = Tile.RedLift;
      else if (c === BLUE_LIFT_CHAR) tiles[i] = Tile.BlueSpan;
      else if ((BELT_CHARS as readonly string[]).includes(c)) (belts ??= new Array(W * H).fill(0))[i] = (BELT_CHARS as readonly string[]).indexOf(c) + 1;
      else if (c === ICE_CHAR) (belts ??= new Array(W * H).fill(0))[i] = ICE;
      else if (c === SAND_CHAR) (belts ??= new Array(W * H).fill(0))[i] = SAND;
      else if (c === SNOW_CHAR) (belts ??= new Array(W * H).fill(0))[i] = SNOW;
      else if (c === QUICK_CHAR) (belts ??= new Array(W * H).fill(0))[i] = QUICK; // « Les sables mouvants » (iteration 59)
      else if (c >= '1' && c <= '4') spawns[+c - 1] = [x + 0.5, y + 0.5];
      else if (c === TOP_CHAR) (tops ??= []).push([x + 0.5, y + 0.5]); // « Les toupies » (iteration 87): bare floor under it
      else if (ENEMY_CHARS[c]) enemies.push({ kind: ENEMY_CHARS[c], x: x + 0.5, y: y + 0.5 });
    }
  }
  // « Les haies » (iteration 85): an enemy with hedge on both sides (left and right, or above and below) lies in wait inside it
  for (const e of enemies) {
    const x = Math.floor(e.x), y = Math.floor(e.y), at = (cx: number, cy: number) => cx >= 0 && cy >= 0 && cx < W && cy < H && tiles[cy * W + cx] === Tile.Hedge;
    if ((at(x - 1, y) && at(x + 1, y)) || (at(x, y - 1) && at(x, y + 1))) tiles[y * W + x] = Tile.Hedge;
  }
  // « Les bonshommes de neige » (iteration 53): on a snowy table, a snowman stands in the snow, and falls into a heap of it
  if (belts?.includes(SNOW)) for (let i = 0; i < W * H; i++) if (tiles[i] === Tile.Snowman) belts[i] = SNOW;
  // « Le Bonhomme » (iteration 105): so does the tank hidden inside one (bare floor under it would give it away)
  if (belts?.includes(SNOW)) for (const e of enemies) if (e.kind === 'bonhomme') belts[Math.floor(e.y) * W + Math.floor(e.x)] = SNOW;
  if (def.belts) {
    for (let y = 0; y < H; y++) {
      const row = def.belts[y] ?? '';
      for (let x = 0; x < W; x++) {
        if (tiles[y * W + x] !== Tile.Empty) continue; // the floor layer only covers floor (a tank may start on it)
        const k = (BELT_CHARS as readonly string[]).indexOf(row[x]);
        if (k >= 0) (belts ??= new Array(W * H).fill(0))[y * W + x] = k + 1;
        else if (row[x] === ICE_CHAR) (belts ??= new Array(W * H).fill(0))[y * W + x] = ICE;
        else if (row[x] === SAND_CHAR) (belts ??= new Array(W * H).fill(0))[y * W + x] = SAND;
        else if (row[x] === SNOW_CHAR) (belts ??= new Array(W * H).fill(0))[y * W + x] = SNOW;
        else if (row[x] === QUICK_CHAR) (belts ??= new Array(W * H).fill(0))[y * W + x] = QUICK;

      }
    }
  }
  return { name: def.name, tiles, spawns: spawns.filter(Boolean), enemies, night: def.night, storm: def.storm, belts, wind: def.wind === undefined ? undefined : (def.wind * Math.PI) / 180, fog: def.fog, blizzard: def.blizzard && def.wind !== undefined ? true : undefined, crates: def.crates, tops };
}

// ---------- procedural missions (endless mode after the handmade campaign) ----------

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const ROSTER_BY_TIER: TankKind[][] = [
  ['brown', 'ash', 'marine'],
  ['ash', 'marine', 'yellow', 'pink'],
  ['pink', 'green', 'yellow', 'violet'],
  ['violet', 'white', 'green', 'black'],
];

/** Options for generated missions: the daily challenge picks its own layout seed, portals, night and name. */
export interface GenOptions {
  seed?: number; portals?: boolean; night?: boolean; storm?: boolean; name?: string;
  /** Wind direction in radians, or false for a calm table. Campaign missions from the 33rd: about one in five is windy. */
  wind?: number | false;
  /** Fog seed, or false for a clear table. Campaign missions from the 37th: about one in five, by day and without wind (iteration 26). */
  fog?: number | false;
  /** Share of the enemies swapped for steel tanks (iteration 10). Campaign missions from the 21st: 0.22; the daily challenge: 0 unless its twist says so. */
  armored?: number;
  /** Share of the enemies swapped for Spectres (iteration 56): the daily twist « Nuit des spectres » only. */
  spectres?: number;
  /** Share of the enemies swapped for Kangourous (iteration 90): the daily twist « Retour à l’envoyeur » only. */
  kangaroos?: number;
}

export function proceduralLevel(mission: number, opt: GenOptions = {}): ParsedLevel {
  const r = rng(opt.seed ?? mission * 7919 + 13);
  for (let attempt = 0; attempt < 30; attempt++) {
    const tiles = new Array(W * H).fill(Tile.Empty);
    const set = (x: number, y: number, t: Tile) => {
      // mirror horizontally around centre for a fair, symmetric look
      if (x < 0 || y < 0 || x >= W || y >= H) return;
      tiles[y * W + x] = t;
      tiles[(H - 1 - y) * W + (W - 1 - x)] = t;
    };
    const pieces = 5 + Math.floor(r() * 5);
    for (let p = 0; p < pieces; p++) {
      const t = r() < 0.55 ? Tile.Wall : r() < 0.5 ? Tile.Cork : r() < 0.6 ? Tile.Tall : Tile.Hole;
      const x0 = 3 + Math.floor(r() * (W - 6)), y0 = 1 + Math.floor(r() * (H - 2));
      const horiz = r() < 0.5, len = 2 + Math.floor(r() * 5);
      for (let k = 0; k < len; k++) set(horiz ? x0 + k : x0, horiz ? y0 : y0 + k, t);
      if (r() < 0.35) for (let k = 0; k < 3; k++) set(horiz ? x0 : x0 + k, horiz ? y0 + k : y0, t);
    }
    const free = (x: number, y: number) => tiles[y * W + x] === Tile.Empty;
    // clear spawn zone
    for (let y = 5; y <= 11; y++) for (let x = 1; x <= 4; x++) tiles[y * W + x] = Tile.Empty;
    const spawns: [number, number][] = [[2.5, 7.5], [2.5, 9.5]];
    // reachability flood from spawn
    const seen = new Uint8Array(W * H);
    const q = [7 * W + 2];
    seen[q[0]] = 1;
    while (q.length) {
      const i = q.pop()!;
      const x = i % W, y = (i / W) | 0;
      for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const j = ny * W + nx;
        if (!seen[j] && free(nx, ny)) { seen[j] = 1; q.push(j); }
      }
    }
    const cells: [number, number][] = [];
    for (let y = 0; y < H; y++) for (let x = 11; x < W; x++) if (seen[y * W + x]) cells.push([x, y]);
    if (cells.length < 30) continue;
    // fill unreachable pockets
    for (let i = 0; i < W * H; i++) if (!seen[i] && tiles[i] === Tile.Empty) tiles[i] = Tile.Wall;
    addPortals(tiles, seen, mission, cells, opt);
    // from the 45th, about half the missions throw a bridge over one of their pits (iteration 33): one more stream, and
    // only between two reachable cells, so nothing new opens up; the mirror keeps it fair (the daily challenge stays as it was)
    if (opt.seed === undefined && mission > 44) {
      const rb = rng(mission * 3907 + 83);
      if (rb() < 0.55) {
        const spans: number[] = [];
        for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
          const i = y * W + x;
          if (tiles[i] !== Tile.Hole) continue;
          if ((seen[i - W] && seen[i + W] && tiles[i - 1] === Tile.Hole && tiles[i + 1] === Tile.Hole) || (seen[i - 1] && seen[i + 1] && tiles[i - W] === Tile.Hole && tiles[i + W] === Tile.Hole)) spans.push(i);
        }
        if (spans.length) {
          const i = spans[Math.floor(rb() * spans.length)];
          tiles[i] = Tile.Bridge;
          tiles[W * H - 1 - i] = Tile.Bridge;
        }
      }
    }
    // from the 47th, about two missions in five have dunes (iteration 36): patches of sand on the floor, mirrored like
    // the rest, on their own random stream (the walls and everything else stay put; the daily challenge stays as it was)
    let belts: number[] | undefined;
    if (opt.seed === undefined && mission > 46) {
      const rs = rng(mission * 6263 + 97);
      if (rs() < 0.4) {
        belts = new Array(W * H).fill(0);
        const blobs = 2 + Math.floor(rs() * 2);
        for (let k = 0; k < blobs; k++) {
          const cx = 6 + rs() * (W - 12), cy = 2 + rs() * (H - 4), rx = 1.6 + rs() * 1.8, ry = 1.4 + rs() * 1.6;
          for (let y = 0; y < H; y++) for (let x = 5; x < W - 5; x++) {
            const i = y * W + x;
            if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 > 1) continue;
            if (tiles[i] === Tile.Empty) belts[i] = SAND;
            if (tiles[W * H - 1 - i] === Tile.Empty) belts[W * H - 1 - i] = SAND;
          }
        }
        if (!belts.some(Boolean)) belts = undefined;
      }
    }
    const tier = Math.min(3, Math.floor((mission - 1) / 8));
    const count = Math.min(8, 3 + Math.floor((mission - 16) / 3));
    const enemies: ParsedLevel['enemies'] = [];
    const used = new Set<number>();
    for (let e = 0; e < count; e++) {
      for (let tries = 0; tries < 40; tries++) {
        const [x, y] = cells[Math.floor(r() * cells.length)];
        const key = y * W + x;
        if (used.has(key) || used.has(key + 1) || used.has(key - 1) || used.has(key + W) || used.has(key - W)) continue;
        used.add(key);
        const roster = ROSTER_BY_TIER[Math.min(3, tier + (r() < 0.3 ? 1 : 0))];
        enemies.push({ kind: roster[Math.floor(r() * roster.length)], x: x + 0.5, y: y + 0.5 });
        break;
      }
    }
    // steel tanks (iteration 10) replace some of the enemies: own random stream, so walls, places and the other kinds stay put
    const armored = opt.armored ?? (opt.seed === undefined && mission > 20 ? 0.22 : 0);
    if (armored > 0) {
      const ra = rng((opt.seed ?? mission) * 6151 + 29);
      for (const e of enemies) if (ra() < armored) e.kind = 'steel';
      // a steel-tank mission always has at least one of them (and the daily twist even more)
      if (!enemies.some((e) => e.kind === 'steel') && (opt.armored ?? 0) > 0 && enemies.length) enemies[Math.floor(ra() * enemies.length)].kind = 'steel';
    }
    // the Maçon (iteration 12) takes over some of the others from the 22nd: yet another stream, nothing else moves
    if (opt.seed === undefined && mission > 21) {
      const rm = rng(mission * 4271 + 17);
      for (const e of enemies) if (e.kind !== 'steel' && rm() < 0.16) e.kind = 'mason';
    }
    // the Pilleur (iteration 15) slips in from the 25th: one more stream, at most two of them
    if (opt.seed === undefined && mission > 24) {
      const rt = rng(mission * 9029 + 41);
      let n = 0;
      for (const e of enemies) if (n < 2 && e.kind !== 'steel' && e.kind !== 'mason' && rt() < 0.09) { e.kind = 'thief'; n++; }
    }
    // the Rempart (iteration 22) holds the line from the 32nd: one more stream, at most two of them
    if (opt.seed === undefined && mission > 31) {
      const rr = rng(mission * 6007 + 53);
      let n = 0;
      for (const e of enemies) if (n < 2 && (e.kind === 'ash' || e.kind === 'yellow' || e.kind === 'pink' || e.kind === 'violet') && rr() < 0.14) { e.kind = 'rampart'; n++; }
    }
    // the Aimant (iteration 27) shows up from the 41st: one more stream, at most one of them
    if (opt.seed === undefined && mission > 40) {
      const rg = rng(mission * 7331 + 67);
      for (const e of enemies) if (e.kind !== 'steel' && e.kind !== 'mason' && e.kind !== 'thief' && e.kind !== 'rampart' && e.kind !== 'green' && e.kind !== 'brown' && rg() < 0.16) { e.kind = 'magnet'; break; }
    }
    // the Givré (iteration 31) skates in from the 43rd: one more stream, at most one of them
    if (opt.seed === undefined && mission > 42) {
      const rf = rng(mission * 8117 + 71);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'yellow' || e.kind === 'pink' || e.kind === 'violet' || e.kind === 'marine') && rf() < 0.2) { e.kind = 'frost'; break; }
    }
    // the Mortier (iteration 34) digs in from the 45th: one more stream, at most one of them, in place of a slow tank
    if (opt.seed === undefined && mission > 44) {
      const ro = rng(mission * 5413 + 79);
      for (const e of enemies) if ((e.kind === 'brown' || e.kind === 'ash' || e.kind === 'marine' || e.kind === 'green') && ro() < 0.22) { e.kind = 'mortar'; break; }
    }
    // the Sauterelle (iteration 41) leaps in from the 52nd: one more stream, at most one of them, in place of a mobile tank
    if (opt.seed === undefined && mission > 51) {
      const rh = rng(mission * 6271 + 89);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'yellow' || e.kind === 'pink' || e.kind === 'violet') && rh() < 0.2) { e.kind = 'hopper'; break; }
    }
    // the Veilleur (iteration 47) keeps watch from the 65th: one more stream, at most one of them, in place of a slow or a plain tank
    if (opt.seed === undefined && mission > 64) {
      const rl = rng(mission * 7193 + 97);
      for (const e of enemies) if ((e.kind === 'brown' || e.kind === 'ash' || e.kind === 'marine' || e.kind === 'violet' || e.kind === 'green') && rl() < 0.18) { e.kind = 'watcher'; break; }
    }
    // the Mécano (iteration 51) comes along from the 69th: one more stream, at most one of them, only with friends to repair
    if (opt.seed === undefined && mission > 68 && enemies.length >= 3) {
      const rr = rng(mission * 9241 + 101);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'yellow' || e.kind === 'pink' || e.kind === 'marine' || e.kind === 'violet' || e.kind === 'green' || e.kind === 'mason') && rr() < 0.14) { e.kind = 'mechanic'; break; }
    }
    // the Spectre (iteration 56) haunts the missions from the 73rd: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 72 && enemies.length >= 2) {
      const rs = rng(mission * 8363 + 103);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'violet' || e.kind === 'marine' || e.kind === 'white') && rs() < 0.15) { e.kind = 'spectre'; break; }
    }
    // the Illusionniste (iteration 58) plays its tricks from the 78th: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 77 && enemies.length >= 2) {
      const ri = rng(mission * 6151 + 109);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'violet' || e.kind === 'green') && ri() < 0.15) { e.kind = 'conjurer'; break; }
    }
    // the Meunier (iteration 64) covers its friends from the 84th: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 83 && enemies.length >= 3) {
      const rf = rng(mission * 7369 + 113);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'green') && rf() < 0.15) { e.kind = 'miller'; break; }
    }
    // the Ferrailleur (iteration 68) steals the players' mines from the 85th: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 84 && enemies.length >= 3) {
      const rs = rng(mission * 7919 + 127);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'violet') && rs() < 0.14) { e.kind = 'scrap'; break; }
    }
    // the Artificier (iteration 71) tosses firecrackers from the 88th: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 87 && enemies.length >= 3) {
      const ra = rng(mission * 8209 + 131);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'green') && ra() < 0.14) { e.kind = 'artificer'; break; }
    }
    // the Pêcheur (iteration 74) casts nets from the 92nd: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 91 && enemies.length >= 3) {
      const rf = rng(mission * 8363 + 137);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'thief' || e.kind === 'mason') && rf() < 0.2) { e.kind = 'fisher'; break; }
    }
    // the Quilleur (iteration 77) rolls bowling balls from the 93rd: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 92 && enemies.length >= 3) {
      const rq = rng(mission * 8501 + 139);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'green' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'thief' || e.kind === 'mason') && rq() < 0.2) { e.kind = 'bowler'; break; }
    }
    // the Yo-yo (iteration 80) throws its yo-yo from the 96th: one more stream, at most one of them, in place of a plain tank
    if (opt.seed === undefined && mission > 95 && enemies.length >= 3) {
      const ry = rng(mission * 8641 + 149);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'green' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white') && ry() < 0.2) { e.kind = 'yoyo'; break; }
    }
    // the Castor (iteration 83) gnaws the cork from the 98th, where there is cork to gnaw: at most one, in place of a plain tank
    if (opt.seed === undefined && mission > 97 && enemies.length >= 3 && tiles.some((c) => c === Tile.Cork)) {
      const rc = rng(mission * 8731 + 151);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet') && rc() < 0.3) { e.kind = 'beaver'; break; }
    }
    // the Jardinier (iteration 86) plants hedges from the 100th: at most one, in place of a plain tank, more often where hedges grow already
    if (opt.seed === undefined && mission > 99 && enemies.length >= 3) {
      const rj = rng(mission * 8821 + 153), hedgy = tiles.some((c) => c === Tile.Hedge);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rj() < (hedgy ? 0.3 : 0.1)) { e.kind = 'gardener'; break; }
    }
    // the Lanceur (iteration 88) lets tops loose from the 103rd: at most one, in place of a plain tank
    if (opt.seed === undefined && mission > 102 && enemies.length >= 3) {
      const rl = rng(mission * 8893 + 157);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white') && rl() < 0.12) { e.kind = 'launcher'; break; }
    }
    // the Kangourou (iteration 90) throws boomerangs round corners from the 104th: at most one, in place of a plain tank
    if (opt.seed === undefined && mission > 103 && enemies.length >= 3) {
      const rk = rng(mission * 9029 + 163);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white') && rk() < 0.12) { e.kind = 'kangaroo'; break; }
    }
    // the Scarabée (iteration 94) digs under the table from the 107th: at most one, in place of a plain tank (more often
    // in the dunes, its home)
    if (opt.seed === undefined && mission > 106 && enemies.length >= 3) {
      const rs = rng(mission * 9151 + 167);
      const p = belts?.includes(SAND) ? 0.3 : 0.1;
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white') && rs() < p) { e.kind = 'scarab'; break; }
    }
    // the Patineuse (iteration 97) skates in from the 108th: at most one, in place of a plain tank (more often on a table
    // with ice, her rink)
    if (opt.seed === undefined && mission > 107 && enemies.length >= 3) {
      const rp = rng(mission * 9173 + 173);
      const p = belts?.includes(ICE) ? 0.3 : 0.1;
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white') && rp() < p) { e.kind = 'skater'; break; }
    }
    // the Hérisson (iteration 99) rolls in from the 109th: at most one, in place of a plain tank (or a black one, a white
    // one or a Pilleur: so late in the campaign, few plain ones are left)
    if (opt.seed === undefined && mission > 108 && enemies.length >= 3) {
      const rh = rng(mission * 7411 + 199);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black' || e.kind === 'thief') && rh() < 0.1) { e.kind = 'hedgehog'; break; }
    }
    // the Piñata (iteration 100) comes to the party from the 110th: at most one, in place of a plain tank
    if (opt.seed === undefined && mission > 109 && enemies.length >= 3) {
      const rq = rng(mission * 5231 + 100);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black' || e.kind === 'thief') && rq() < 0.1) { e.kind = 'pinata'; break; }
    }
    // the Bonhomme (iteration 105) hides from the 115th: at most one, in place of a plain tank, far likelier on a snowy table
    if (opt.seed === undefined && mission > 114 && enemies.length >= 3) {
      const rb = rng(mission * 6151 + 105), p = belts?.includes(SNOW) ? 0.6 : 0.15;
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rb() < p) { e.kind = 'bonhomme'; break; }
    }
    // the Farceur (iteration 108) plays its tricks from the 117th: at most one, in place of a plain tank (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 116 && enemies.length >= 3) {
      const rj = rng(mission * 6997 + 108);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black' || e.kind === 'thief') && rj() < 0.12) { e.kind = 'jester'; break; }
    }
    // the Prisme (iteration 126) splits its shells from the 132nd: at most one, in place of a plain tank (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 131 && enemies.length >= 3) {
      const rz = rng(mission * 8863 + 126);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rz() < 0.1) { e.kind = 'prism'; break; }
    }
    // the Plieur (iteration 122) folds its planes from the 128th: at most one, in place of a plain tank (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 127 && enemies.length >= 3) {
      const rq = rng(mission * 8521 + 122);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rq() < 0.1) { e.kind = 'folder'; break; }
    }
    // the Photographe (iteration 120) takes its pictures from the 127th: at most one, in place of a plain tank (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 126 && enemies.length >= 3) {
      const rf = rng(mission * 8167 + 120);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rf() < 0.1) { e.kind = 'photographer'; break; }
    }
    // the Perroquet (iteration 119) repeats your shots from the 126th: at most one, in place of a plain tank (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 125 && enemies.length >= 3) {
      const rp = rng(mission * 7919 + 119);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rp() < 0.1) { e.kind = 'parrot'; break; }
    }
    // the Vitrier (iteration 116) plants its panes from the 124th: at most one, in place of a plain tank (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 123 && enemies.length >= 3) {
      const rv = rng(mission * 7537 + 116);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rv() < 0.1) { e.kind = 'glazier'; break; }
    }
    // the Souffleur (iteration 114) blows from the 122nd: at most one, in place of a plain tank (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 121 && enemies.length >= 3) {
      const rw = rng(mission * 7411 + 114);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rw() < 0.1) { e.kind = 'blower'; break; }
    }
    // the Clairon (iteration 111) sounds the charge from the 119th: at most one, in place of a plain tank, with a troop to call (never on the daily, which must stay stable)
    if (opt.seed === undefined && mission > 118 && enemies.length >= 4) {
      const rc = rng(mission * 7213 + 111);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rc() < 0.1) { e.kind = 'bugler'; break; }
    }
    // the Jongleur (iteration 128) juggles from the 133rd: at most one, in place of a plain tank (never on the daily, which must stay stable; last of the line, so the others keep their missions)
    if (opt.seed === undefined && mission > 132 && enemies.length >= 3) {
      const rw = rng(mission * 9029 + 128);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rw() < 0.3) { e.kind = 'juggler'; break; }
    }
    // the Tortue (iteration 130) hides in its shell from the 134th: at most one, in place of a plain tank (never on the daily, which must stay stable; last of the line, so the others keep their missions)
    if (opt.seed === undefined && mission > 133 && enemies.length >= 3) {
      const rt = rng(mission * 9277 + 130);
      for (const e of enemies) if ((e.kind === 'ash' || e.kind === 'pink' || e.kind === 'yellow' || e.kind === 'marine' || e.kind === 'brown' || e.kind === 'violet' || e.kind === 'white' || e.kind === 'black') && rt() < 0.2) { e.kind = 'turtle'; break; }
    }
    // the daily twist « Retour à l’envoyeur » (iteration 90): a share of the enemies (never the steel ones) are Kangourous, at least one
    if ((opt.kangaroos ?? 0) > 0 && enemies.length) {
      const rk = rng((opt.seed ?? mission) * 4639 + 109);
      for (const e of enemies) if (e.kind !== 'steel' && rk() < opt.kangaroos!) e.kind = 'kangaroo';
      if (!enemies.some((e) => e.kind === 'kangaroo')) enemies[Math.floor(rk() * enemies.length)].kind = 'kangaroo';
    }
    // the daily twist « Nuit des spectres » (iteration 56): a share of the enemies (never the steel ones), at least one
    if ((opt.spectres ?? 0) > 0 && enemies.length) {
      const rs = rng((opt.seed ?? mission) * 4513 + 107);
      for (const e of enemies) if (e.kind !== 'steel' && rs() < opt.spectres!) e.kind = 'spectre';
      if (!enemies.some((e) => e.kind === 'spectre')) enemies[Math.floor(rs() * enemies.length)].kind = 'spectre';
    }
    // about a third of the later generated missions are played at night (own random stream again)
    const night = opt.night ?? (mission > 20 && rng(mission * 31337 + 5)() < 0.32);
    // and about a quarter of them under a storm (yet another stream, so walls, portals and night stay put)
    const storm = opt.storm ?? (mission > 20 && rng(mission * 7717 + 3)() < 0.27);
    // and from the 33rd, about one in five has wind (iteration 23; one more stream, the daily challenge and the mole stay calm)
    let wind: number | undefined;
    if (opt.wind !== undefined) wind = opt.wind === false ? undefined : opt.wind;
    else if (opt.seed === undefined && mission > 32) {
      const rw = rng(mission * 5381 + 29);
      if (rw() < 0.22) wind = Math.floor(rw() * 8) * (Math.PI / 4);
    }
    // and from the 37th, about one in five of the calm days is foggy (iteration 26; one more stream again)
    let fog: number | undefined;
    if (opt.fog !== undefined) fog = opt.fog === false ? undefined : opt.fog;
    else if (opt.seed === undefined && mission > 36 && !night && wind === undefined) {
      const rf = rng(mission * 8123 + 61);
      if (rf() < 0.24) fog = 1 + Math.floor(rf() * 1000);
    }
    // « La tempête de sable » (iteration 93): from the 94th, about two windy dunes by day in three blow up a sandstorm
    // (fog in the wind: a wall of sand sweeps the table, see fog.ts); one more stream again, nothing else moves
    if (fog === undefined && opt.fog === undefined && opt.seed === undefined && mission > 93 && wind !== undefined && !night && belts?.includes(SAND)) {
      const rt = rng(mission * 6151 + 71);
      if (rt() < 0.67) fog = 1 + Math.floor(rt() * 1000);
    }
    const name = fog !== undefined && wind !== undefined
      ? `Tempête de sable ${mission}`
      : fog !== undefined
      ? storm ? `Brume d’orage ${mission}` : `Mission de brume ${mission}`
      : wind !== undefined
      ? storm ? `Tempête ${mission}` : night ? `Nuit de vent ${mission}` : `Coup de vent ${mission}`
      : storm ? (night ? `Orage de nuit ${mission}` : `Mission d’orage ${mission}`) : night ? `Mission de nuit ${mission}` : belts ? `Mission des sables ${mission}` : `Mission spéciale ${mission}`;
    // « Les sables mouvants » (iteration 59): from the 81st, about half the dunes hide a whirl or two in their hearts (a
    // sand cell ringed with sand), mirrored like the rest, far from every tank; own stream, nothing else moves
    if (belts && mission > 80) {
      const rq = rng(mission * 7411 + 113);
      if (rq() < 0.5) {
        const far = (i: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].every(([x, y]) => Math.hypot(x - (i % W) - 0.5, y - Math.floor(i / W) - 0.5) > 2.2);
        const hearts: number[] = [];
        for (let i = 0; i < (W * H) / 2; i++) {
          const x = i % W, y = Math.floor(i / W);
          if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1 || belts[i] !== SAND) continue;
          if ([-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1].every((d) => belts![i + d] === SAND || belts![i + d] === QUICK) && far(i) && far(W * H - 1 - i)) hearts.push(i);
        }
        for (let k = 0, n = 1 + Math.floor(rq() * 2); k < n && hearts.length; k++) {
          const i = hearts.splice(Math.floor(rq() * hearts.length), 1)[0];
          belts[i] = QUICK;
          belts[W * H - 1 - i] = QUICK;
        }
      }
    }
    // « Les réverbères » (iteration 62): from the 81st, about half the night missions light a pair or two of street lamps
    // (mirrored like the rest) on open ground, a free cell all round so that no corridor is closed; own stream, nothing else moves
    if (night && opt.seed === undefined && mission > 80) {
      const rl = rng(mission * 5059 + 127);
      if (rl() < 0.5) {
        const open = (i: number) => tiles[i] === Tile.Empty && !belts?.[i];
        const near = (i: number, d: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].some(([x, y]) => Math.hypot(x - (i % W) - 0.5, y - Math.floor(i / W) - 0.5) < d);
        const spots: number[] = [];
        for (let i = 0; i < (W * H) / 2; i++) {
          const x = i % W, y = Math.floor(i / W);
          if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2 || !open(i) || !open(W * H - 1 - i)) continue;
          if ([-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1].every((d) => open(i + d) && open(W * H - 1 - i + d)) && !near(i, 1.5) && !near(W * H - 1 - i, 1.5)) spots.push(i);
        }
        for (let k = 0, n = 1 + Math.floor(rl() * 2); k < n && spots.length; k++) {
          const i = spots.splice(Math.floor(rl() * spots.length), 1)[0];
          tiles[i] = Tile.Lamp;
          tiles[W * H - 1 - i] = Tile.Lamp;
          for (let j = spots.length - 1; j >= 0; j--) if (Math.hypot((spots[j] % W) - (i % W), Math.floor(spots[j] / W) - Math.floor(i / W)) < 4) spots.splice(j, 1); // apart from each other
        }
      }
    }
    // « Les moulins » (iteration 63): from the 81st, about half the windy missions raise a windmill or a pair (mirrored like
    // the rest) on open ground, a free cell all round, away from the tanks and from each other; own stream, nothing else moves
    if (wind !== undefined && opt.seed === undefined && mission > 80) {
      const rm = rng(mission * 6151 + 89);
      if (rm() < 0.5) {
        const open = (i: number) => tiles[i] === Tile.Empty && !belts?.[i];
        const near = (i: number, d: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].some(([x, y]) => Math.hypot(x - (i % W) - 0.5, y - Math.floor(i / W) - 0.5) < d);
        const spots: number[] = [];
        for (let i = 0; i < (W * H) / 2; i++) {
          const x = i % W, y = Math.floor(i / W), j = W * H - 1 - i;
          if (x < 3 || y < 3 || x >= W - 3 || y >= H - 3 || !open(i) || !open(j)) continue;
          if (Math.hypot((i % W) - (j % W), Math.floor(i / W) - Math.floor(j / W)) < 4.5) continue; // the pair's sails never meet
          if ([-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1].every((d) => open(i + d) && open(j + d)) && !near(i, 2) && !near(j, 2)) spots.push(i);
        }
        if (spots.length) {
          const i = spots[Math.floor(rm() * spots.length)];
          tiles[i] = Tile.Mill;
          tiles[W * H - 1 - i] = Tile.Mill;
        }
      }
    }
    // « Les champignons » (iteration 69): from the 85th, about one mission in four plants a pair of bumpers or two (mirrored
    // like the rest) on open ground, a free cell all round, away from the tanks and from each other; own stream, nothing else moves
    if (opt.seed === undefined && mission > 84) {
      const rb = rng(mission * 8273 + 61);
      if (rb() < 0.25) {
        const open = (i: number) => tiles[i] === Tile.Empty && !belts?.[i];
        const near = (i: number, d: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].some(([x, y]) => Math.hypot(x - (i % W) - 0.5, y - Math.floor(i / W) - 0.5) < d);
        const spots: number[] = [];
        for (let i = 0; i < (W * H) / 2; i++) {
          const x = i % W, y = Math.floor(i / W), j = W * H - 1 - i;
          if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2 || !open(i) || !open(j) || i === j) continue;
          if ([-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1].every((d) => open(i + d) && open(j + d)) && !near(i, 1.8) && !near(j, 1.8)) spots.push(i);
        }
        for (let k = 0, n = 1 + Math.floor(rb() * 2); k < n && spots.length; k++) {
          const i = spots.splice(Math.floor(rb() * spots.length), 1)[0];
          tiles[i] = Tile.Bumper;
          tiles[W * H - 1 - i] = Tile.Bumper;
          for (let j = spots.length - 1; j >= 0; j--) if (Math.hypot((spots[j] % W) - (i % W), Math.floor(spots[j] / W) - Math.floor(i / W)) < 3) spots.splice(j, 1);
        }
      }
    }
    // « Les paratonnerres » (iteration 70): from the 87th, about two storm missions in three raise a pair of lightning rods
    // (mirrored like the rest) on open ground, a free cell all round, away from the tanks; own stream, nothing else moves
    if (storm && opt.seed === undefined && mission > 86) {
      const rr = rng(mission * 9133 + 71);
      if (rr() < 0.7) {
        const open = (i: number) => tiles[i] === Tile.Empty && !belts?.[i];
        const near = (i: number, d: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].some(([x, y]) => Math.hypot(x - (i % W) - 0.5, y - Math.floor(i / W) - 0.5) < d);
        const spots: number[] = [];
        for (let i = 0; i < (W * H) / 2; i++) {
          const x = i % W, y = Math.floor(i / W), j = W * H - 1 - i;
          if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2 || !open(i) || !open(j)) continue;
          if (Math.hypot((i % W) - (j % W), Math.floor(i / W) - Math.floor(j / W)) < 7) continue; // the pair stands well apart
          if ([-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1].every((d) => open(i + d) && open(j + d)) && !near(i, 1.8) && !near(j, 1.8)) spots.push(i);
        }
        if (spots.length) {
          const i = spots[Math.floor(rr() * spots.length)];
          tiles[i] = Tile.Rod;
          tiles[W * H - 1 - i] = Tile.Rod;
        }
      }
    }
    // « Le phare » (iteration 73): from the 91st, about two night or foggy missions in five raise a pair of lighthouses
    // (mirrored like the rest, turning opposite ways) on open ground, a free cell all round, well apart, away from the tanks
    if ((night || fog !== undefined) && opt.seed === undefined && mission > 90) {
      const rb = rng(mission * 7411 + 59);
      if (rb() < 0.4) {
        const open = (i: number) => tiles[i] === Tile.Empty && !belts?.[i];
        const near = (i: number, d: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].some(([x, y]) => Math.hypot(x - (i % W) - 0.5, y - Math.floor(i / W) - 0.5) < d);
        const spots: number[] = [];
        for (let i = 0; i < (W * H) / 2; i++) {
          const x = i % W, y = Math.floor(i / W), j = W * H - 1 - i;
          if (x < 3 || y < 2 || x >= W - 3 || y >= H - 2 || !open(i) || !open(j)) continue;
          if (Math.hypot((i % W) - (j % W), Math.floor(i / W) - Math.floor(j / W)) < 8) continue; // the pair stands well apart
          if ([-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1].every((d) => open(i + d) && open(j + d)) && !near(i, 2) && !near(j, 2)) spots.push(i);
        }
        if (spots.length) {
          const i = spots[Math.floor(rb() * spots.length)];
          tiles[i] = Tile.Beacon;
          tiles[W * H - 1 - i] = Tile.Beacon;
        }
      }
    }
    // « Les dominos » (iteration 79): from the 95th, about one mission in four stands one or two domino lines, four to six
    // long, on open ground with a free cell all round (an island: it never cuts the table in two), away from the tanks
    // and from each other; own stream, nothing else moves
    if (opt.seed === undefined && mission > 94) {
      const rd = rng(mission * 5531 + 83);
      if (rd() < 0.25) {
        const open = (i: number) => i >= 0 && i < W * H && tiles[i] === Tile.Empty && !belts?.[i];
        const near = (i: number, d: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].some(([x, y]) => Math.hypot(x - (i % W) - 0.5, y - Math.floor(i / W) - 0.5) < d);
        const ring = [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1];
        const len = 4 + Math.floor(rd() * 3);
        const lines: number[][] = [];
        for (let i = 0; i < W * H; i++) {
          for (const [dx, dy] of [[1, 0], [0, 1]]) {
            const x0 = i % W, y0 = Math.floor(i / W), x1 = x0 + dx * (len - 1), y1 = y0 + dy * (len - 1);
            if (x0 < 2 || y0 < 2 || x1 >= W - 2 || y1 >= H - 2) continue;
            const cells = [...Array(len).keys()].map((k) => (y0 + dy * k) * W + x0 + dx * k);
            if (cells.every((c) => open(c) && !near(c, 2.2) && ring.every((d) => open(c + d) || cells.includes(c + d)))) lines.push(cells);
          }
        }
        for (let k = 0, n = 1 + Math.floor(rd() * 2); k < n && lines.length; k++) {
          const cells = lines[Math.floor(rd() * lines.length)];
          for (const c of cells) tiles[c] = Tile.Domino;
          // the next line stands well apart (three cells at least)
          for (let j = lines.length - 1; j >= 0; j--) if (lines[j].some((a) => cells.some((b) => Math.max(Math.abs((a % W) - (b % W)), Math.abs(Math.floor(a / W) - Math.floor(b / W))) < 3))) lines.splice(j, 1);
        }
      }
    }
    // « Les haies » (iteration 85): from the 99th, about one mission in three grows two to four box hedges (the first draw of this stream falls under 0.25 a little more often), two or three
    // cells a side, on open floor away from the tanks (tanks drive through hedges: they never cut the table); own stream
    if (opt.seed === undefined && mission > 98) {
      const rh = rng(mission * 7919 + 85);
      if (rh() < 0.25) {
        const near = (x: number, y: number, d: number) => [...spawns, ...enemies.map((e) => [e.x, e.y] as [number, number])].some(([sx, sy]) => Math.hypot(sx - x - 0.5, sy - y - 0.5) < d);
        for (let k = 0, n = 2 + Math.floor(rh() * 3), tries = 0; k < n && tries < 60; tries++) {
          const w = 2 + Math.floor(rh() * 2), h = 2 + Math.floor(rh() * 2);
          const x0 = 2 + Math.floor(rh() * (W - 4 - w)), y0 = 1 + Math.floor(rh() * (H - 2 - h));
          const cells: number[] = [];
          for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) cells.push(y * W + x);
          if (!cells.every((c) => tiles[c] === Tile.Empty && !belts?.[c] && !near(c % W, Math.floor(c / W), 1.6))) continue;
          for (const c of cells) tiles[c] = Tile.Hedge;
          k++;
        }
      }
    }
    // « Les tonneaux » (iteration 118): from the 125th, about one mission in four sets down two to four little rows of
    // powder kegs (one to three), on open floor with a free cell all round (an island: they never cut the table in two),
    // well away from the players' corner; own stream, nothing else moves
    if (opt.seed === undefined && mission > 124) {
      const rk = rng(mission * 8123 + 118);
      if (rk() < 0.25) {
        const ring = [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1];
        const open = (c: number) => c >= 0 && c < W * H && tiles[c] === Tile.Empty && !belts?.[c];
        const placed: number[] = [];
        for (let k = 0, n = 2 + Math.floor(rk() * 3), tries = 0; k < n && tries < 80; tries++) {
          const len = 1 + Math.floor(rk() * 3), horiz = rk() < 0.5;
          const x0 = 2 + Math.floor(rk() * (W - 4 - (horiz ? len : 1))), y0 = 2 + Math.floor(rk() * (H - 4 - (horiz ? 1 : len)));
          const cells = [...Array(len).keys()].map((j) => (y0 + (horiz ? 0 : j)) * W + x0 + (horiz ? j : 0));
          if (!cells.every((c) => open(c) && ring.every((d) => open(c + d) || cells.includes(c + d)))) continue;
          if (cells.some((c) => spawns.some(([sx, sy]) => Math.hypot(sx - (c % W) - 0.5, sy - Math.floor(c / W) - 0.5) < 5))) continue;
          if (cells.some((c) => enemies.some((e) => Math.hypot(e.x - (c % W) - 0.5, e.y - Math.floor(c / W) - 0.5) < 1.4))) continue;
          if (cells.some((c) => placed.some((q) => Math.max(Math.abs((q % W) - (c % W)), Math.abs(Math.floor(q / W) - Math.floor(c / W))) < 3))) continue;
          for (const c of cells) tiles[c] = Tile.Keg;
          placed.push(...cells);
          k++;
        }
      }
    }
    // « Les tremplins » (iteration 125): from the 131st, about one mission in five lays two to four ramps at the foot of a
    // low wall, on open floor with floor behind them and clear floor past the wall (a shell leaping off it lands
    // there), away from the players' corner; own stream, nothing else moves
    if (opt.seed === undefined && mission > 130) {
      const rr = rng(mission * 6271 + 125);
      if (rr() < 0.2) {
        const free = (x: number, y: number) => x >= 1 && y >= 1 && x < W - 1 && y < H - 1 && tiles[y * W + x] === Tile.Empty && !belts?.[y * W + x];
        const low = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && (tiles[y * W + x] === Tile.Wall || tiles[y * W + x] === Tile.Cork);
        const placed: number[] = [];
        for (let k = 0, n = 2 + Math.floor(rr() * 3), tries = 0; k < n && tries < 120; tries++) {
          const x = 1 + Math.floor(rr() * (W - 2)), y = 1 + Math.floor(rr() * (H - 2));
          const [dx, dy] = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.floor(rr() * 4)];
          if (!free(x, y) || !free(x - dx, y - dy) || !low(x + dx, y + dy) || !(free(x + 2 * dx, y + 2 * dy) || free(x + 3 * dx, y + 3 * dy))) continue;
          if (spawns.some(([sx, sy]) => Math.hypot(sx - x - 0.5, sy - y - 0.5) < 3)) continue;
          if (enemies.some((e) => Math.hypot(e.x - x - 0.5, e.y - y - 0.5) < 1.2)) continue;
          if (placed.some((q) => Math.max(Math.abs((q % W) - x), Math.abs(Math.floor(q / W) - y)) < 3)) continue;
          tiles[y * W + x] = Tile.Ramp;
          placed.push(y * W + x);
          k++;
        }
      }
    }
    // « Les toupies » (iteration 87): from the 102nd, about one mission in five has one or two spinning tops, set down on
    // open floor away from the players' corner and the enemies; own stream (the walls stay the same with or without them)
    let tops: [number, number][] | undefined;
    if (opt.seed === undefined && mission > 101) {
      const rt = rng(mission * 7919 + 87);
      if (rt() < 0.2) {
        const n = 1 + Math.floor(rt() * 2);
        for (let tries = 0; tries < 80 && (tops?.length ?? 0) < n; tries++) {
          const x = 3 + Math.floor(rt() * (W - 6)), y = 2 + Math.floor(rt() * (H - 4));
          const ok = (cx: number, cy: number) => tiles[cy * W + cx] === Tile.Empty && !belts?.[cy * W + cx];
          if (![[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => ok(x + dx, y + dy))) continue;
          if (spawns.some(([sx, sy]) => Math.hypot(sx - x - 0.5, sy - y - 0.5) < 4.5)) continue;
          if (enemies.some((e) => Math.hypot(e.x - x - 0.5, e.y - y - 0.5) < 1.6)) continue;
          if (tops?.some(([tx, ty]) => Math.hypot(tx - x - 0.5, ty - y - 0.5) < 3)) continue;
          (tops ??= []).push([x + 0.5, y + 0.5]);
        }
      }
    }
    return { name: opt.name ?? name, tiles, spawns, enemies, night, storm, wind, fog, belts, tops };
  }
  return parseLevel(LEVELS[0]);
}

/**
 * Later generated missions get one or two portal pairs, each linking the players' half to the enemies' half.
 * Its own random stream, so the walls of a mission stay the same whether it has portals or not.
 */
function addPortals(tiles: number[], seen: Uint8Array, mission: number, cells: [number, number][], opt: GenOptions) {
  const r = rng((opt.seed ?? mission) * 104729 + 7);
  if (opt.portals === false) return;
  if (opt.portals !== true && (mission < 19 || r() < 0.35)) return;
  const open = (x: number, y: number) =>
    seen[y * W + x] && [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => tiles[(y + dy) * W + x + dx] === Tile.Empty);
  const pick = (x0: number, x1: number): [number, number] | undefined => {
    for (let tries = 0; tries < 60; tries++) {
      const x = x0 + Math.floor(r() * (x1 - x0)), y = 1 + Math.floor(r() * (H - 2));
      if (open(x, y)) return [x, y];
    }
    return undefined;
  };
  const pairs = r() < 0.4 ? 2 : 1;
  for (let p = 0; p < pairs; p++) {
    const a = pick(5, 10), b = pick(12, W - 2);
    if (!a || !b) continue;
    const t = p === 0 ? Tile.PortalA : Tile.PortalB;
    tiles[a[1] * W + a[0]] = t;
    tiles[b[1] * W + b[0]] = t;
  }
  // enemies never start on a portal
  for (let i = cells.length - 1; i >= 0; i--) if (tiles[cells[i][1] * W + cells[i][0]] !== Tile.Empty) cells.splice(i, 1);
}

/** Every tenth mission is a boss fight. */
export const isBossMission = (mission: number) => mission % 10 === 0;

const BOSS_ARENAS: string[][] = [
  [
    '......................',
    '......................',
    '..1.....#......#......',
    '........#......#......',
    '..2.....#......#......',
    '......................',
    '.............oo.......',
    '....HH................',
    '.................X....',
    '....HH................',
    '.............oo.......',
    '......................',
    '........#......#......',
    '........#......#......',
    '........#......#......',
    '......................',
    '......................',
  ],
  [
    '......................',
    '.1....................',
    '.......o......o.......',
    '.2.....o......o.......',
    '.......o..__..o.......',
    '..........__..........',
    '....###..........###..',
    '......................',
    '.................X....',
    '......................',
    '....###..........###..',
    '..........__..........',
    '.......o..__..o.......',
    '.......o......o.......',
    '.......o......o.......',
    '......................',
    '......................',
  ],
];
const BOSS_ESCORTS: TankKind[][] = [['pink', 'green'], ['violet', 'green'], ['violet', 'black'], ['white', 'black']];

/** The Foreur's quarries: cork everywhere (it drills through, and its bursts clear it), a few walls to hide behind. */
const DRILL_ARENAS: string[][] = [
  [
    '......................',
    '......................',
    '..1....oo.....oo......',
    '.......oo.....oo......',
    '..2...................',
    '..........HH..........',
    '....ooo.........ooo...',
    '......................',
    '....##.....D.....##...',
    '......................',
    '....ooo.........ooo...',
    '..........HH..........',
    '......................',
    '.......oo.....oo......',
    '.......oo.....oo......',
    '......................',
    '......................',
  ],
  [
    '......................',
    '.1....o........o......',
    '......o..####..o......',
    '.2....o........o......',
    '......................',
    '...oooo..........oooo.',
    '..........oo..........',
    '....#.....oo.....#....',
    '....#......D.....#....',
    '....#............#....',
    '..........oo..........',
    '...oooo...oo.....oooo.',
    '......................',
    '......o........o......',
    '......o..####..o......',
    '......o........o......',
    '......................',
  ],
];

/** Arenas of the Grondeur (iteration 18): short tunnels are the only roofs against its lightning, cork to blow up. */
const THUNDER_ARENAS: string[][] = [
  [
    '......................',
    '.1..........o.........',
    '....#=#.....o....#=#..',
    '.2..........o.........',
    '......................',
    '..oo....HH......oo....',
    '........HH............',
    '...#=#..........#=#...',
    '..........G...........',
    '...#=#..........#=#...',
    '............HH........',
    '..oo........HH..oo....',
    '......................',
    '.........o............',
    '....#=#..o.......#=#..',
    '.........o............',
    '......................',
  ],
  [
    '......................',
    '.1....................',
    '.....o..#=#..o........',
    '.2...o.......o........',
    '.....o..#=#..o..ooo...',
    '......................',
    '..#=#.....HH..........',
    '..........HH.....#=#..',
    '.......G..............',
    '..#=#.................',
    '..........HH.....#=#..',
    '..........HH..........',
    '......................',
    '.....o..#=#..o..ooo...',
    '.....o.......o........',
    '.....o..#=#..o........',
    '......................',
  ],
];

/** The Semeur's fields (iteration 25): cork hedges its seeds blow away, short walls to duck behind, room to run. */
const SOWER_ARENAS: string[][] = [
  [
    '......................',
    '......................',
    '..1.....oo....oo......',
    '..........##..........',
    '..2...................',
    '.....#..........#.....',
    '.....#...o..o...#.....',
    '......................',
    '...oo......S......oo..',
    '......................',
    '.....#...o..o...#.....',
    '.....#..........#.....',
    '......................',
    '..........##..........',
    '........oo....oo......',
    '......................',
    '......................',
  ],
  [
    '......................',
    '.1.......o....o.......',
    '.........o....o.......',
    '.2..##...........##...',
    '......................',
    '.......oooo..oooo.....',
    '......................',
    '...HH.............HH..',
    '...........S..........',
    '...HH.............HH..',
    '......................',
    '.......oooo..oooo.....',
    '......................',
    '....##...........##...',
    '.........o....o.......',
    '.........o....o.......',
    '......................',
  ],
];

/**
 * The Bombardier's batteries (iteration 35): it sits at the back behind a parapet; the table is cut by low walls and
 * cork, with short tunnels here and there (their roofs are the only sure shelter from its rows of cannonballs).
 */
const BOMBARD_ARENAS: string[][] = [
  [
    '......................',
    '.1.......o.......#=#..',
    '.........o............',
    '.2...#=#.....HH.......',
    '.............HH....#..',
    '......oo...........#..',
    '..................B...',
    '...#=#....##..........',
    '..........##...ooo....',
    '...#=#....##..........',
    '......................',
    '......oo...........#..',
    '.............HH....#..',
    '.....#=#.....HH.......',
    '.........o............',
    '.........o.......#=#..',
    '......................',
  ],
  [
    '......................',
    '.1.....#=#............',
    '..............oo......',
    '.2..HH..........#=#...',
    '....HH................',
    '.........oo...........',
    '..#=#.........HH......',
    '..............HH..B...',
    '.......o..............',
    '.......o......HH......',
    '..#=#.........HH......',
    '.........oo...........',
    '....HH................',
    '....HH..........#=#...',
    '..............oo......',
    '.......#=#............',
    '......................',
  ],
];

/**
 * A closed loop of rails (iteration 49): a rectangle from (x0, y0) to (x1, y1) with rounded corners of radius r,
 * run clockwise on screen (along the top to the right first), as flat [x, y…] points.
 */
export function railLoop(x0: number, y0: number, x1: number, y1: number, r: number): number[] {
  const out: number[] = [];
  const arc = (cx: number, cy: number, a0: number) => {
    for (let i = 0; i <= 6; i++) {
      const a = a0 + (i / 6) * (Math.PI / 2);
      out.push(Math.round((cx + Math.cos(a) * r) * 100) / 100, Math.round((cy + Math.sin(a) * r) * 100) / 100);
    }
  };
  arc(x1 - r, y0 + r, -Math.PI / 2); // top right
  arc(x1 - r, y1 - r, 0); // bottom right
  arc(x0 + r, y1 - r, Math.PI / 2); // bottom left
  arc(x0 + r, y0 + r, Math.PI); // top left
  return out;
}

/**
 * « Le Tortillard » (iteration 49): its stations. The rails run round the table, a cell clear of any wall on both
 * sides; the players start outside the loop and must cross the track to reach the middle, where the cover is.
 */
const TRAIN_ARENAS: string[][] = [
  [
    '......................',
    '.1........HH..........',
    '......................',
    '......................',
    '......................',
    '##..................##',
    '......##......##......',
    '......#..oooo..#......',
    '.........o..o.........',
    '......#..oooo..#......',
    '......##......##......',
    '##..................##',
    '......................',
    '......................',
    '......................',
    '.2........HH..........',
    '......................',
  ],
  [
    '......................',
    '.1.......o..o.........',
    '......................',
    '......................',
    '......................',
    'H....................H',
    '.......o......o.......',
    '......HH..##..HH......',
    '..........##..........',
    '......HH..##..HH......',
    '.......o......o.......',
    'H....................H',
    '......................',
    '......................',
    '......................',
    '.2.......o..o.........',
    '......................',
  ],
];
/** The rails of every station, and where the locomotive starts (halfway down the right-hand side, heading down). */
export const TRAIN_RAIL = railLoop(4.5, 3.5, 17.5, 13.5, 2);
export const TRAIN_START: [number, number] = [17.5, 9];
/** Wagons behind the locomotive. */
export const TRAIN_WAGONS = 3;

/**
 * « Le Grand Illusionniste » (iteration 60): its stages. By day, « le théâtre » (stage wings of high walls, a pillar
 * in the middle, two mirrors to shoot round the corners); at night, « le cabaret », its mirrors in every corner.
 */
const MAGUS_ARENAS: string[][] = [
  [
    '......................',
    '.1....................',
    '...........o..........',
    '....HH..........HHH...',
    '....H.............H...',
    '........\\.............',
    '..o...........o.......',
    '..o.......HH..........',
    '..........HH..........',
    '..o.......HH..........',
    '..o...........o.......',
    '......../.............',
    '....H.............H...',
    '....HH..........HHH...',
    '...........o..........',
    '.2....................',
    '......................',
  ],
  [
    '......................',
    '.1.........\\..........',
    '......................',
    '.....##........##.....',
    '.....#..........#.....',
    '..........oo..........',
    '../..................\\',
    '......................',
    '.......H......H.......',
    '......................',
    '..\\..................\\',
    '..........oo..........',
    '.....#..........#.....',
    '.....##........##.....',
    '......................',
    '.2.........\\..........',
    '......................',
  ],
];

/** « Le Grand Moulin » (iteration 65): its farmyard, two windmills and bales of hay; it starts on the right, its sails turning. */
const GRAND_MILL_ARENA: string[] = [
  '......................',
  '.1....................',
  '......................',
  '...oo......Y.....##...',
  '.................#....',
  '......##..............',
  '......#...............',
  '..o...................',
  '..o...................',
  '..o...................',
  '......#...............',
  '......##..............',
  '.................#....',
  '...oo......Y.....##...',
  '......................',
  '.2....................',
  '......................',
];

/**
 * « Le Chalutier » (iteration 75): its fishing ground, two basins of open sea (pits), breakwaters and crates of fish
 * (cork), with room to sweep; it starts on the right, its trawl behind it. At night (190, 390…) a lighthouse stands in
 * the middle of row 8, its beam giving away whoever it sweeps.
 */
const TRAWLER_ARENA: string[] = [
  '......................',
  '.1....................',
  '......................',
  '....o.......____......',
  '....o.......____......',
  '......................',
  '.........#...o........',
  '.........#...o........',
  '......................',
  '.........#...o........',
  '.........#...o........',
  '......................',
  '....o.......____......',
  '....o.......____......',
  '......................',
  '.2....................',
  '......................',
];

/**
 * « Le Chasse-neige » (iteration 84): its snowfield, long open lanes in deep snow (it packs them into wide trails as it
 * charges), pillars of stone to bait it into (head on, it is dazed), a low wall of tall stones in the middle, snowmen and
 * cork it ploughs through. It starts on the right. Every other time (200, 400…) the blizzard sweeps the field.
 */
const PLOW_ARENA: string[] = [
  '......................',
  '.1&&&&&&&&&&&&&&&&&&&.',
  '.&&&&&&&&&&&&&&&&&&&&.',
  '.&&&##&&&&8&&&&&##&&&.',
  '.&&&##&&&&&&&&&&##&&&.',
  '.&&&&&&&o&&&&o&&&&&&&.',
  '.&&&&&&&o&&&&o&&&&&&&.',
  '.&&8&&&&&&&&&&&&&&&&&.',
  '.&&&&&&&&&HH&&&&&&&&&.',
  '.&&8&&&&&&&&&&&&&&&&&.',
  '.&&&&&&&o&&&&o&&&&&&&.',
  '.&&&&&&&o&&&&o&&&&&&&.',
  '.&&&##&&&&&&&&&&##&&&.',
  '.&&&##&&&&8&&&&&##&&&.',
  '.&&&&&&&&&&&&&&&&&&&&.',
  '.2&&&&&&&&&&&&&&&&&&&.',
  '......................',
];

/** « Le Grand Lanceur » (iteration 92): its fairground, a merry-go-round of tall posts and cork stalls for the tops to bounce round. */
const SPIN_ARENA: string[] = [
  '......................',
  '.1....................',
  '......##......##......',
  '.2....................',
  '...........o..........',
  '.....H.....o.....H....',
  '......................',
  '...oo...H.....H...oo..',
  '......................',
  '...oo...H.....H...oo..',
  '......................',
  '.....H.....o.....H....',
  '...........o..........',
  '......................',
  '......##......##......',
  '......................',
  '......................',
];

/** « La Grande Piñata » (iteration 102): a party room, its middle left bare for the swing, tall walls in the corners. */
const PINATA_ARENA: string[] = [
  '......................',
  '.1....................',
  '......................',
  '..HH..............HH..',
  '..H................H..',
  '......................',
  '......................',
  '.2..o...........o.....',
  '....o...........o.....',
  '....o...........o.....',
  '......................',
  '......................',
  '..H................H..',
  '..HH..............HH..',
  '......................',
  '......................',
  '......................',
];

/** « Le Grand Bonhomme » (iteration 107): its snowy garden, a frozen pond of snow in the middle, snowmen in the corners. */
const SNOWBOSS_ARENA: string[] = [
  '......................',
  '.1....................',
  '..&&&&..........&&&&..',
  '..&8&&....HH....&&8&..',
  '..&&&&..........&&&&..',
  '......................',
  '.......&&&&&&&&.......',
  '.2.....&&&&&&&&.......',
  '.......&&&&&&&&.......',
  '.......&&&&&&&&.......',
  '.......&&&&&&&&.......',
  '......................',
  '..&&&&..........&&&&..',
  '..&8&&....HH....&&8&..',
  '..&&&&..........&&&&..',
  '......................',
  '......................',
];

/** « Le Coucou » (iteration 124): the clockmaker's shop, twelve tall pillars round the floor like the hours of a dial. */
const CUCKOO_ARENA: string[] = [
  '......................',
  '..........HH..........',
  '......H........H......',
  '......................',
  '......................',
  '...H......oo......H...',
  '..........oo..........',
  '.1.....o......o.......',
  '..H.................H.',
  '.2.....o......o.......',
  '..........oo..........',
  '...H......oo......H...',
  '......................',
  '......................',
  '......H........H......',
  '..........HH..........',
  '......................',
];

/** « Le Traîneau » (iteration 115): the village green, a great fir in the middle (a high block), snow round it, snowmen. */
const SLEIGH_ARENA: string[] = [
  '......................',
  '.1.........&&&........',
  '..........&&8&&.......',
  '...##.....&&&&&.......',
  '...#..................',
  '.......&&&&&&&&.......',
  '....&&.&&....&&..o....',
  '....&8.&&.HH.&&..o....',
  '.2..&&.&&.HH.&&.......',
  '.......&&....&&.......',
  '.......&&&&&&&&.......',
  '...#..................',
  '...##.....&&&&&.......',
  '..........&&8&&.......',
  '...........&&&........',
  '......................',
  '......................',
];

/** « La Grande Tortue » (iteration 131): grandmother's pond, a pool in the middle, low banks to bank shells off, kegs on the shore. */
const TURTLE_ARENA: string[] = [
  '......................',
  '..1.......#####.......',
  '......................',
  '..2...................',
  '....##..........##....',
  '......................',
  '.......0..____........',
  '.........______..0....',
  '...H.....______.....H.',
  '.........______.......',
  '.......0..____........',
  '......................',
  '....##..........##....',
  '......................',
  '......................',
  '..........#####.......',
  '......................',
];

export type BossKind = 'boss' | 'drill' | 'thunder' | 'sower' | 'bombard' | 'train' | 'magus' | 'windmill' | 'trawler' | 'plow' | 'spinner' | 'bigpinata' | 'bigsnowman' | 'sleigh' | 'cuckoo' | 'bigturtle';
/**
 * Which boss holds a boss mission, in turn: the Colosse (10, 110, 210…), the Foreur (20, 120, 220…), the Grondeur
 * (30, 80, 130…), the Semeur (40, 90, 140…), since iteration 35 the Bombardier (50, 100, 150…) and, since
 * iteration 49, the Tortillard, which took over every other Colosse (60, 160, 260…), and since iteration 60 the
 * Grand Illusionniste, which took over every other Foreur (70, 170, 270…), and since iteration 65 the Grand Moulin,
 * which took over every other Grondeur (80, 180, 280…), and since iteration 75 the Chalutier, which took over every
 * other Semeur (90, 190, 290…), and since iteration 84 the Chasse-neige, which took over every other Bombardier (100,
 * 200, 300…; the Bombardier keeps 50, 150, 250…), and since iteration 92 the Grand Lanceur, which took over every other
 * daytime Colosse (210, 410, 610…; the Colosse keeps 10, 110, 310…), and since iteration 102 the Grande Piñata, which
 * took over the Colosse of 310, 710, 1110… (the Colosse keeps 10, 110, 510, 910…), and since iteration 107 the Grand
 * Bonhomme, which took over every other Foreur from the 120th (120, 320, 520…; the Foreur keeps 20, 220, 420…), and since
 * iteration 115 the Traîneau, which took over every other Grondeur from the 130th (130, 330, 530…; the Grondeur keeps 30, 230…),
 * and since iteration 124 the Coucou, which took over the Semeur's calm fields from the 440th (440, 640, 840…; the Semeur keeps
 * 40, 140, 240, 340, then its windy fields 540, 740…), and since iteration 131 the Grande Tortue, which took over every other
 * Chalutier from the 290th (290, 490, 690…; the Chalutier keeps 90, 190, 390, 590…).
 */
export function bossOf(mission: number): BossKind {
  const k = Math.round(mission / 10) % 5;
  if (k === 1 && Math.floor(mission / 50) % 2 === 1) return 'train';
  if (k === 2 && Math.floor(mission / 50) % 2 === 1) return 'magus';
  if (k === 3 && Math.floor(mission / 50) % 2 === 1) return 'windmill';
  if (k === 4 && mission >= 200 && Math.floor(mission / 50) % 2 === 1 && Math.floor(mission / 100) % 2 === 0) return 'bigturtle'; // iteration 131: 290, 490, 690…
  if (k === 4 && Math.floor(mission / 50) % 2 === 1) return 'trawler';
  if (k === 0 && mission >= 100 && Math.floor(mission / 50) % 2 === 0) return 'plow';
  if (k === 1 && mission >= 200 && Math.floor(mission / 100) % 2 === 0) return 'spinner';
  if (k === 1 && Math.floor(mission / 100) % 4 === 3) return 'bigpinata'; // iteration 102: 310, 710, 1110…
  if (k === 2 && mission >= 100 && Math.floor(mission / 100) % 2 === 1) return 'bigsnowman'; // iteration 107: 120, 320, 520…
  if (k === 3 && mission >= 100 && Math.floor(mission / 50) % 2 === 0 && Math.floor(mission / 100) % 2 === 1) return 'sleigh'; // iteration 115: 130, 330, 530…
  if (k === 4 && mission >= 400 && Math.floor(mission / 50) % 2 === 0 && Math.floor(mission / 100) % 2 === 0) return 'cuckoo'; // iteration 124: 440, 640, 840…
  return k === 2 ? 'drill' : k === 3 ? 'thunder' : k === 4 ? 'sower' : k === 0 ? 'bombard' : 'boss';
}

/** The Tortillard's station for a boss mission (or the boss round): the train on its rails, and two escorts. */
export function trainLevel(mission: number, arena = 0): ParsedLevel {
  const lvl = parseLevel({ name: `Le Tortillard · ${mission}`, map: TRAIN_ARENAS[arena % TRAIN_ARENAS.length] });
  lvl.rail = TRAIN_RAIL.slice();
  const [x, y] = TRAIN_START;
  lvl.enemies.push({ kind: 'train', x, y });
  for (let i = 0; i < TRAIN_WAGONS; i++) lvl.enemies.push({ kind: 'wagon', x, y }); // the rails place them behind it
  const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
  lvl.enemies.push({ kind: esc[0], x: 20.5, y: 2.5 }, { kind: esc[1], x: 20.5, y: 14.5 });
  return lvl;
}

/** Endless-mode boss fights: an open arena, the boss and two escorts that get nastier. */
export function bossLevel(mission: number, who: BossKind = bossOf(mission)): ParsedLevel {
  const cycle = Math.floor(mission / 50); // how many times the five bosses came round already
  if (who === 'train') {
    // the second station is the night one (160, 360…): only the locomotive's lamp and the wagons' lanterns show the way
    const lvl = trainLevel(mission, cycle % 4 === 3 ? 1 : 0);
    if (cycle % 4 === 3) { lvl.night = true; lvl.name = `Le Tortillard de nuit · ${mission}`; }
    return lvl;
  }
  if (who === 'magus') {
    // the theatre by day (70, 270…), the cabaret at night (170, 370…): only the stars of its wand light the way
    const night = cycle % 4 === 3;
    const lvl = parseLevel({ name: `${night ? 'Le Grand Illusionniste au cabaret' : 'Le Grand Illusionniste'} · ${mission}`, map: MAGUS_ARENAS[night ? 1 : 0] });
    lvl.night = night;
    lvl.enemies.push({ kind: 'magus', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'windmill') {
    // by day in its farmyard (80, 280…), in the gale every other time (180, 380…): the small mills race in the gusts
    const windy = cycle % 4 === 3;
    const lvl = parseLevel({ name: `${windy ? 'Le Grand Moulin dans la tempête' : 'Le Grand Moulin'} · ${mission}`, map: GRAND_MILL_ARENA });
    if (windy) lvl.wind = Math.PI;
    lvl.enemies.push({ kind: 'windmill', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'trawler') {
    // by day on its fishing ground (90, 290…), at night every other time (190, 390…), round a lighthouse
    const night = cycle % 4 === 3;
    const map = night ? TRAWLER_ARENA.map((row, y) => (y === 8 ? row.slice(0, 11) + BEACON_CHAR + row.slice(12) : row)) : TRAWLER_ARENA;
    const lvl = parseLevel({ name: `${night ? 'Le Chalutier de nuit' : 'Le Chalutier'} · ${mission}`, map });
    lvl.night = night;
    lvl.enemies.push({ kind: 'trawler', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'plow') {
    // by day (100, 300…), in the blizzard every other time (200, 400…)
    const storm = cycle % 4 === 0;
    const lvl = parseLevel({ name: `${storm ? 'Le Chasse-neige dans le blizzard' : 'Le Chasse-neige'} · ${mission}`, map: PLOW_ARENA });
    if (storm) { lvl.wind = Math.PI; lvl.blizzard = true; }
    lvl.enemies.push({ kind: 'plow', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'bigpinata') {
    // « La Grande Piñata » (iteration 102): its party room, by day; it hangs over the middle of the table
    const lvl = parseLevel({ name: `La Grande Piñata · ${mission}`, map: PINATA_ARENA });
    lvl.enemies.push({ kind: 'bigpinata', x: 10.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'bigturtle') {
    // « La Grande Tortue » (iteration 131): grandmother's pond, by day (you need to see her bare back and her eggs)
    const lvl = parseLevel({ name: `La Grande Tortue · ${mission}`, map: TURTLE_ARENA });
    lvl.enemies.push({ kind: 'bigturtle', x: 17.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'cuckoo') {
    // « Le Coucou » (iteration 124): the clockmaker's shop, by day (you need to see its hands go round)
    const lvl = parseLevel({ name: `Le Coucou · ${mission}`, map: CUCKOO_ARENA });
    lvl.enemies.push({ kind: 'cuckoo', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'sleigh') {
    // « Le Traîneau » (iteration 115): the village green, by day (you need to tell the parcels from the presents)
    const lvl = parseLevel({ name: `Le Traîneau · ${mission}`, map: SLEIGH_ARENA });
    lvl.enemies.push({ kind: 'sleigh', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'bigsnowman') {
    // « Le Grand Bonhomme » (iteration 107): its snowy garden, by day (you need to see its balls roll)
    const lvl = parseLevel({ name: `Le Grand Bonhomme · ${mission}`, map: SNOWBOSS_ARENA });
    lvl.enemies.push({ kind: 'bigsnowman', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 5.5 }, { kind: esc[1], x: 19.5, y: 11.5 });
    return lvl;
  }
  if (who === 'spinner') {
    // « Le Grand Lanceur » (iteration 92): its fairground, by day (it is a party)
    const lvl = parseLevel({ name: `Le Grand Lanceur · ${mission}`, map: SPIN_ARENA });
    lvl.enemies.push({ kind: 'spinner', x: 16.5, y: 8.5 });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl;
  }
  if (who === 'bombard') {
    // since iteration 84 the Bombardier holds 50, 150, 250… (the Chasse-neige 100, 200…): its batteries in turn
    const lvl = parseLevel({ name: `Le Bombardier · ${mission}`, map: BOMBARD_ARENAS[(Math.max(0, cycle - 1) >> 1) % BOMBARD_ARENAS.length] });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 16.5, y: 2.5 }, { kind: esc[1], x: 16.5, y: 14.5 });
    // every other battery shells you at night, from the 150th (150, 350…): only the red rings light the way
    if (mission >= 100 && cycle % 4 === 3) { lvl.night = true; lvl.name = `Le Bombardier de nuit · ${mission}`; }
    return lvl;
  }
  if (who === 'sower') {
    const lvl = parseLevel({ name: `Le Semeur · ${mission}`, map: SOWER_ARENAS[(cycle >> 1) % SOWER_ARENAS.length] }); // 40, 240… then 140, 340… (the Chalutier holds the odd cycles)
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    // every other field is sown in the wind (140, 340…; it blows down the table; since iteration 75 the Chalutier holds 90, 190…)
    if (cycle % 4 === 2) { lvl.wind = Math.PI / 2; lvl.name = `Le Semeur dans le vent · ${mission}`; }
    return lvl;
  }
  if (who === 'thunder') {
    const lvl = parseLevel({ name: `Le Grondeur · ${mission}`, map: THUNDER_ARENAS[cycle % THUNDER_ARENAS.length], storm: true });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 4.5 }, { kind: esc[1], x: 19.5, y: 12.5 });
    return lvl; // a storm sky: once the Grondeur falls, its lightning runs wild until the mission ends
  }
  if (who === 'drill') {
    const lvl = parseLevel({ name: `Le Foreur · ${mission}`, map: DRILL_ARENAS[cycle % DRILL_ARENAS.length] });
    const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
    lvl.enemies.push({ kind: esc[0], x: 19.5, y: 2.5 }, { kind: esc[1], x: 19.5, y: 14.5 });
    return lvl; // always by day: you need to see the ground shake
  }
  const lvl = parseLevel({ name: `Le Colosse · ${mission}`, map: BOSS_ARENAS[(mission / 10) % BOSS_ARENAS.length] });
  const esc = BOSS_ESCORTS[Math.min(BOSS_ESCORTS.length - 1, Math.floor(mission / 10) - 2)];
  lvl.enemies.push({ kind: esc[0], x: 18.5, y: 3.5 }, { kind: esc[1], x: 18.5, y: 13.5 });
  // every other Colosse from the 110th fights at night (110, 310…: since iteration 49, the Tortillard holds 60, 160…)
  if (cycle % 4 === 2) { lvl.night = true; lvl.name = `Le Colosse de nuit · ${mission}`; }
  return lvl;
}

export function getMission(mission: number): ParsedLevel {
  if (mission <= LEVELS.length) return parseLevel(LEVELS[mission - 1]);
  if (EXTRA_LEVELS[mission]) return parseLevel(EXTRA_LEVELS[mission]);
  if (isBossMission(mission)) return bossLevel(mission);
  return proceduralLevel(mission);
}

/** Arenas for versus mode: handmade maps with enemies stripped, spawns in opposite corners. */
/** How many arenas the versus pool holds (a game starts on a random one of them, iteration 40). */
export const VERSUS_ARENAS = 23;
export function versusArena(round: number): ParsedLevel {
  // handmade missions, plus the tunnels of mission 22 (iteration 13), the belts of mission 25 (iteration 16), the rink of mission 27 (iteration 21), the ravine of mission 32 (iteration 33) and the dunes of mission 46 (iteration 36)
  const pool: LevelDef[] = [1, 2, 3, 5, 6, 7, 10, 12, 14, 15].map((i) => LEVELS[i]).concat(EXTRA_LEVELS[22], EXTRA_LEVELS[25], EXTRA_LEVELS[27], EXTRA_LEVELS[32], EXTRA_LEVELS[45], EXTRA_LEVELS[46], EXTRA_LEVELS[51], EXTRA_LEVELS[57], EXTRA_LEVELS[66], EXTRA_LEVELS[47], EXTRA_LEVELS[62], EXTRA_LEVELS[82], EXTRA_LEVELS[98]); // the hedges of mission 98 (iteration 85: hide and seek), // the bumpers of mission 82 (iteration 69), // the mirrors of missions 47 and 62 (iteration 57: with 21 arenas, none is always fought at night any more), // the snowmen of mission 66 (iteration 53), the snow of mission 57 (iteration 42), and the dunes of mission 46 (iteration 36), the switches of missions 45 and 51 (iteration 40)
  const base = parseLevel(pool[round % pool.length]);
  base.enemies = [];
  const corners: [number, number][] = [[1, 1], [W - 2, H - 2], [W - 2, 1], [1, H - 2]];
  base.spawns = corners.map(([cx, cy]) => nearestFree(base.tiles, cx, cy));
  base.night = round % 4 === 3; // every fourth round is fought in the dark
  base.storm = round % 5 === 2; // and one in five under a storm (from the third round)
  base.wind = round % 6 === 4 ? ((round * 3) % 8) * (Math.PI / 4) : undefined; // and one in six in the wind (iteration 23), from the fifth
  base.fog = round % 7 === 5 && !base.night && base.wind === undefined ? 3 + round : undefined; // and one in seven in the fog (iteration 26): hide and seek
  // « La tempête de sable » (iteration 93): the dunes, by day, are swept by a sandstorm (a wall of sand in the wind)
  if (base.belts?.includes(SAND) && !base.night && base.fog === undefined) {
    if (base.wind === undefined) base.wind = ((round * 3) % 8) * (Math.PI / 4);
    base.fog = 3 + round;
  }
  // « Le blizzard » (iteration 54): the snowy arenas, by day, every other time round the pool, are swept by squalls
  if (base.belts?.includes(SNOW) && !base.night && base.fog === undefined && Math.floor(round / pool.length) % 2 === 0) {
    base.blizzard = true;
    if (base.wind === undefined) base.wind = ((round * 3) % 8) * (Math.PI / 4);
  }
  return base;
}

export function nearestFree(tiles: number[], cx: number, cy: number, avoid: [number, number][] = []): [number, number] {
  for (let rad = 0; rad < 12; rad++) {
    for (let dy = -rad; dy <= rad; dy++) {
      for (let dx = -rad; dx <= rad; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== rad) continue;
        const x = cx + dx, y = cy + dy;
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        if (tiles[y * W + x] !== Tile.Empty) continue;
        if (avoid.some(([ax, ay]) => Math.hypot(ax - (x + 0.5), ay - (y + 0.5)) < 0.9)) continue;
        return [x + 0.5, y + 0.5];
      }
    }
  }
  return [cx + 0.5, cy + 0.5];
}
