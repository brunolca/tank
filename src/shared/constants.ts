export const W = 22;
export const H = 17;
export const TICK_RATE = 30;
export const DT = 1 / TICK_RATE;
export const SUBSTEPS = 2;

export const TANK_R = 0.36;
export const BOSS_R = 0.62;
export const DRILL_R = 0.56;
export const THUNDER_R = 0.58;
export const SOWER_R = 0.6;
export const BOMBARD_R = 0.64;
export const TRAIN_R = 0.6;
/** « Le Grand Illusionniste » (iteration 60): the seventh boss. */
export const MAGUS_R = 0.6;
/** « Le Grand Moulin » (iteration 65): the hull radius of the walking windmill. */
export const WINDMILL_R = 0.66;
/** « Le Chalutier » (iteration 75): the ninth boss, a trawler dragging its net (see chalut.ts). */
export const TRAWLER_R = 0.64;
/** « Le siège » (iteration 76): the toy fort the players defend, in the middle of the table. */
export const FORT_R = 0.95;
export const WAGON_R = 0.46;
export const BULLET_R = 0.09;
export const MINE_R = 0.22;
export const MINE_BLAST = 1.55;
export const MINE_FUSE = 10;
export const MINE_TRIGGER_R = 1.25;
export const BULLET_SPEED = 6.2;
export const ROCKET_SPEED = 10.5;

export const enum Tile {
  Empty = 0,
  Wall = 1,
  Tall = 2,
  Cork = 3,
  Hole = 4,
  PortalA = 5, // portals come in pairs: a tank or a shell entering one pops out of its twin
  PortalB = 6,
  Tunnel = 7, // iteration 13: a covered passage, tanks drive through and hide inside, shells bounce off its roof
  Bridge = 8, // iteration 33: a wooden bridge over a pit, tanks drive over it, shells fly over; a mine blast brings it down (it becomes a hole)
  // iteration 40, « Les interrupteurs »: a switch block (solid) flips every gate of the table when a shell hits it;
  // red gates start raised, blue ones lowered (into the floor); a raised gate stops tanks and shells, a lowered one is floor
  Switch = 9,
  RedUp = 10,
  RedDown = 11,
  BlueUp = 12,
  BlueDown = 13,
  // iteration 48, « Les ponts-levis »: drawbridges over a pit, wired to the same switches; red ones start raised (the pit
  // stops tanks, shells fly over), blue ones lowered (a bridge); every flip of the switches swaps them, like the gates
  RedLift = 14,
  RedSpan = 15,
  BlueLift = 16,
  BlueSpan = 17,
  // iteration 53, « Les bonshommes de neige »: a snowman stops tanks and shells; the first shell that hits it knocks its
  // head off (Snowman -> SnowLow, the big round body still stands), the second one brings it down (floor); a blast, the
  // lightning, the Foreur or a heavy shell bring it down at once
  Snowman = 18,
  SnowLow = 19,
  // iteration 57, « Les miroirs »: a mirror on a pivot, standing on a diagonal of its cell ('/' MirrorA, backslash MirrorB). It
  // stops tanks; a shell crossing its diagonal is turned a quarter turn, without using up a bounce. Every flip of the
  // switches turns every mirror a quarter turn (MirrorA <-> MirrorB)
  MirrorA = 20,
  MirrorB = 21,
  // iteration 62, « Les réverbères »: a street lamp on its stone plinth, stops tanks and shells like a wall. At night a lit
  // lamp throws a pool of light (LAMP_R): whoever stands in it is seen from the whole table. A shell breaks its globe
  // (Lamp -> LampOff, the shell bounces off the post as usual); LAMP_OUT seconds later it flickers and comes back on
  Lamp = 22,
  LampOff = 23,
  // iteration 63, « Les moulins »: a windmill's round tower, stops tanks and shells like a wall; its sails turn flat above
  // the table and stop the shells they meet (see moulin.ts)
  Mill = 24,
  // iteration 69, « Les champignons »: a pinball bumper, a round post that stops tanks like a wall (its whole cell) but
  // throws back the shells that touch its round body, faster, « Boing ! », without using up a bounce (BUMPER_FREE times)
  Bumper = 25,
  // iteration 70, « Les paratonnerres »: a lightning rod on its stone plinth, stops tanks and shells like a wall. Under a
  // storm, every strike announced within ROD_REACH of it falls on its copper tip instead: nobody is hurt, but the current
  // runs through the floor and sets off the mines within ROD_SHOCK of its foot
  Rod = 26,
  // iteration 73, « Le phare »: a lighthouse, a round tower that stops tanks and shells like a wall; its lantern turns and
  // its beam gives away whoever it sweeps over, through the night and the mist; a shell on the tower turns it round (phare.ts)
  Beacon = 27,
  // iteration 79, « Les dominos »: a giant wooden domino standing on its edge, stops tanks and shells like a wall. A shell
  // (or a bowling ball, or a blast) knocks it over away from the hit: it falls onto the next cell, knocks down the domino
  // standing there, and so on; the last one of the chain crushes whatever lies where it lands (see domino.ts). Fallen, it
  // lies flat (DominoDown, floor: tanks drive over it, shells fly over it) and stands up again after a while
  Domino = 28,
  DominoDown = 29,
  // iteration 85, « Les haies »: a thick box hedge. Tanks drive into it (and hide inside: the foes only make them out up
  // close, or when they fire); a shell entering it is swallowed and trims it (Hedge -> HedgeCut, a low stump: shells fly
  // over it, nobody hides in it) until it grows back (see haie.ts). A blast trims every hedge around it
  Hedge = 30,
  HedgeCut = 31,
  // iteration 118, « Les tonneaux »: a powder keg, stops tanks and shells like a wall; a shell (or a blast) lights its
  // fuse and it bursts like a big mine, lighting the kegs around it (see tonneau.ts); burst, the cell is floor
  Keg = 32,
  // iteration 125, « Les tremplins »: a little wooden ramp flat on the floor; tanks drive over it, a shell rolling onto it
  // leaps over the low walls and lands further on (see tremplin.ts)
  Ramp = 33,
}

export type TankKind =
  | 'player'
  | 'brown'
  | 'ash'
  | 'marine'
  | 'yellow'
  | 'pink'
  | 'green'
  | 'violet'
  | 'white'
  | 'black'
  | 'boss'
  | 'steel'
  | 'drill'
  | 'mason'
  | 'thief'
  | 'thunder'
  | 'rampart'
  | 'sower'
  | 'magnet'
  | 'frost'
  | 'mortar'
  | 'bombard'
  | 'hopper'
  | 'watcher'
  | 'mechanic'
  | 'spectre'
  | 'conjurer'
  | 'miller'
  | 'scrap'
  | 'artificer'
  | 'fisher'
  | 'bowler'
  | 'yoyo'
  | 'beaver'
  | 'gardener'
  | 'launcher'
  | 'kangaroo'
  | 'scarab'
  | 'skater'
  | 'hedgehog'
  | 'bonhomme'
  | 'jester'
  | 'bugler'
  | 'blower'
  | 'glazier'
  | 'parrot'
  | 'photographer'
  | 'folder'
  | 'prism'
  | 'juggler'
  | 'turtle'
  | 'pinata'
  | 'magus'
  | 'windmill'
  | 'trawler'
  | 'plow'
  | 'spinner'
  | 'bigpinata'
  | 'bigsnowman'
  | 'sleigh'
  | 'cuckoo'
  | 'bigturtle'
  | 'train'
  | 'wagon'
  | 'fort'
  | 'turret';

export interface TankSpec {
  speed: number;
  maxBullets: number;
  bounces: number;
  rocket: boolean;
  fireCd: number;
  turretSpeed: number;
  mines: number;
  skill: number; // 0 = scan only, 1 = direct, 2 = ricochet, 3 = ricochet + lead
  invisible?: boolean;
  hp?: number; // hits it takes to go down (1 when omitted)
  size?: number; // hull radius (TANK_R when omitted)
  reaction: number; // seconds between spotting a shot and pulling the trigger
  aimError: number; // max angular error (radians) when firing
  label: string;
}

export const SPECS: Record<TankKind, TankSpec> = {
  player: { speed: 3.0, maxBullets: 5, bounces: 1, rocket: false, fireCd: 0.14, turretSpeed: 99, mines: 2, skill: 0, reaction: 0.2, aimError: 0.03, label: 'Joueur' },
  brown: { speed: 0, maxBullets: 1, bounces: 1, rocket: false, fireCd: 3.2, turretSpeed: 0.8, mines: 0, skill: 0, reaction: 0.7, aimError: 0.1, label: 'Brun' },
  ash: { speed: 1.2, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.4, turretSpeed: 1.6, mines: 0, skill: 1, reaction: 0.6, aimError: 0.09, label: 'Gris' },
  marine: { speed: 1.2, maxBullets: 1, bounces: 0, rocket: true, fireCd: 2.8, turretSpeed: 1.8, mines: 0, skill: 1, reaction: 0.8, aimError: 0.08, label: 'Turquoise' },
  yellow: { speed: 2.2, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.4, turretSpeed: 1.8, mines: 4, skill: 1, reaction: 0.6, aimError: 0.09, label: 'Jaune' },
  pink: { speed: 1.5, maxBullets: 3, bounces: 1, rocket: false, fireCd: 0.9, turretSpeed: 2.2, mines: 0, skill: 2, reaction: 0.45, aimError: 0.07, label: 'Rose' },
  green: { speed: 0, maxBullets: 2, bounces: 2, rocket: true, fireCd: 1.8, turretSpeed: 2.6, mines: 0, skill: 3, reaction: 0.5, aimError: 0.035, label: 'Vert' },
  violet: { speed: 2.5, maxBullets: 5, bounces: 1, rocket: false, fireCd: 0.65, turretSpeed: 2.8, mines: 2, skill: 2, reaction: 0.35, aimError: 0.06, label: 'Violet' },
  white: { speed: 1.8, maxBullets: 5, bounces: 1, rocket: false, fireCd: 0.8, turretSpeed: 2.6, mines: 2, skill: 2, invisible: true, reaction: 0.4, aimError: 0.06, label: 'Blanc' },
  black: { speed: 3.3, maxBullets: 3, bounces: 0, rocket: true, fireCd: 0.9, turretSpeed: 3.8, mines: 2, skill: 3, reaction: 0.3, aimError: 0.04, label: 'Noir' },
  boss: { speed: 1.05, maxBullets: 4, bounces: 1, rocket: false, fireCd: 0.75, turretSpeed: 2.2, mines: 3, skill: 2, reaction: 0.4, aimError: 0.05, hp: 8, size: BOSS_R, label: 'Colosse' },
  // iteration 10: armour plates soak up the first hit, then it sheds its weight (see STEEL_STRIPPED)
  steel: { speed: 0.95, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2.2, mines: 0, skill: 2, hp: 2, reaction: 0.5, aimError: 0.06, label: 'Acier' },
  // iteration 11: the second boss, it digs under the table and bursts out beneath its prey (see DRILL_*)
  drill: { speed: 1.35, maxBullets: 3, bounces: 1, rocket: false, fireCd: 1.1, turretSpeed: 2.4, mines: 0, skill: 2, reaction: 0.45, aimError: 0.06, hp: 8, size: DRILL_R, label: 'Foreur' },
  // iteration 12: it lays cork blocks between itself and its prey (see MASON_*)
  mason: { speed: 1.6, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.7, turretSpeed: 2, mines: 0, skill: 1, reaction: 0.55, aimError: 0.08, label: 'Maçon' },
  // iteration 15: it races the players to the bonus crates and keeps them for itself (see THIEF_*)
  thief: { speed: 2.5, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.5, aimError: 0.09, label: 'Pilleur' },
  // iteration 18: the third boss, it calls lightning down on its foes (see THUNDER_*)
  thunder: { speed: 1.15, maxBullets: 3, bounces: 1, rocket: false, fireCd: 1.2, turretSpeed: 2.3, mines: 0, skill: 2, reaction: 0.45, aimError: 0.06, hp: 8, size: THUNDER_R, label: 'Grondeur' },
  // iteration 22: a big brass shield on its turret sends back every shell that hits it head-on (see RAMPART_*)
  rampart: { speed: 1.1, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.9, turretSpeed: 1.25, mines: 0, skill: 1, reaction: 0.55, aimError: 0.07, label: 'Rempart' },
  // iteration 25: the fourth boss, it sows giant seed-mines all over the table (see SOWER_*, SEED_*)
  sower: { speed: 1.1, maxBullets: 3, bounces: 1, rocket: false, fireCd: 1.25, turretSpeed: 2.3, mines: 0, skill: 2, reaction: 0.45, aimError: 0.06, hp: 8, size: SOWER_R, label: 'Semeur' },
  // iteration 27: its magnet pulls in every shell around it and catches them, then throws them all back at once (see MAGNET_*)
  magnet: { speed: 1.25, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.6, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.55, aimError: 0.08, label: 'Aimant' },
  // iteration 31: it skates without sliding and leaves a trail of frost behind it, where everyone else slides (see FROST_*)
  frost: { speed: 2.1, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.5, aimError: 0.08, label: 'Givré' },
  // iteration 34: no straight gun at all, it lobs wooden cannonballs over the walls onto its foes (see MORTAR_*, Lob in sim.ts)
  mortar: { speed: 0.95, maxBullets: 0, bounces: 0, rocket: false, fireCd: 9, turretSpeed: 2.6, mines: 0, skill: 0, reaction: 0.6, aimError: 0.1, label: 'Mortier' },
  // iteration 35: the fifth boss, a giant mortar that walks rows of cannonballs across the table (see BOMBARD_*); up close, a little straight gun
  bombard: { speed: 0.9, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, hp: 8, size: BOMBARD_R, label: 'Bombardier' },
  // iteration 41: it crouches, then leaps over walls, holes and shells to land where it has a clear shot at its prey (see HOP_*)
  hopper: { speed: 1.5, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.3, turretSpeed: 3, mines: 0, skill: 1, reaction: 0.35, aimError: 0.07, label: 'Sauterelle' },
  // iteration 47: « Le Veilleur », a lighthouse on tracks that never moves: its beam sweeps the table, and whatever it
  // lights up gets a rocket straight down the beam (see WATCH_*). Outside its light it is blind.
  watcher: { speed: 0, maxBullets: 1, bounces: 0, rocket: true, fireCd: 1.5, turretSpeed: 1.9, mines: 0, skill: 1, reaction: 0.5, aimError: 0.02, label: 'Veilleur' },
  // iteration 51: « Le Mécano », a toy mechanic with a big spanner: it drives to the wreck of a fallen friend and puts
  // it back together (see MECA_*). It shoots little while it has a wreck in sight, never while it works.
  mechanic: { speed: 1.9, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.2, turretSpeed: 2, mines: 0, skill: 1, reaction: 0.6, aimError: 0.09, label: 'Mécano' },
  // iteration 56: « Le Spectre », a toy tank under a sheet: every shell it fires is a ghost shell (it goes through the
  // first wall it meets, as with the « Passe-muraille » crate), so no wall keeps you safe from it. Slow to reload, and
  // its shells moan « wouuh » as they slip into the wall: listen, then dodge (see ghostGun in sim.ts).
  spectre: { speed: 1.6, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.4, turretSpeed: 1.8, mines: 0, skill: 2, reaction: 0.75, aimError: 0.05, label: 'Spectre' },
  // iteration 58: « L’Illusionniste », a toy conjurer in a top hat: when a foe comes into sight it taps its wand,
  // vanishes in a puff of stars and reappears as three identical tanks (see mirage.ts). Two are mirages: they drive as
  // its mirror images and fire shells that burst into stars on whatever they hit. One shot dispels a mirage.
  conjurer: { speed: 1.7, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 2.4, mines: 0, skill: 2, reaction: 0.5, aimError: 0.06, label: 'Illusionniste' },
  // iteration 64: « Le Meunier », a toy miller's tank dusted with flour, a sack on its back: when a friend of its (or
  // itself) stands in plain view of a foe, it throws a sack of flour onto it, and the white cloud hides whoever is inside
  // from afar, like a bank of mist (see farine.ts). A plain gun besides, slow to reload.
  miller: { speed: 1.8, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.1, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.6, aimError: 0.08, label: 'Meunier' },
  // iteration 68: « Le Ferrailleur », a rusty scrap dealer's tank with a crane and an electromagnet: it lifts the players'
  // mines off the floor and sets them down under their nose; hit while it carries one, the mine goes off on it (see ferraille.ts)
  scrap: { speed: 1.9, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.3, turretSpeed: 2.1, mines: 0, skill: 1, reaction: 0.6, aimError: 0.08, label: 'Ferrailleur' },
  // iteration 71: « L’Artificier », a fireworks tank: it tosses lit firecrackers over the walls onto its foes' backs; the
  // carrier has a few seconds to hand it over by bumping into another tank (see artificier.ts). A plain slow gun besides.
  artificer: { speed: 1.7, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.4, turretSpeed: 2.1, mines: 0, skill: 1, reaction: 0.6, aimError: 0.09, label: 'Artificier' },
  // iteration 74: « Le Pêcheur », a fisherman's tank with a rod on its turret: every few seconds its gun casts a slow net
  // instead of a shell; a foe caught in it is stuck for a moment, and its friends do the rest (see peche.ts)
  fisher: { speed: 1.6, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2.3, mines: 0, skill: 1, reaction: 0.5, aimError: 0.06, label: 'Pêcheur' },
  // iteration 77: « Le Quilleur », a bowling tank with a skittle on its turret: every few seconds its gun rolls a big
  // wooden ball instead of a shell; slow, it bounces off the walls and knocks down every foe in its way (see quille.ts)
  bowler: { speed: 1.5, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.7, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.55, aimError: 0.07, label: 'Quilleur' },
  // iteration 80: « Le Yo-yo », a lemon-yellow tank whose gun throws a big red yo-yo on its string instead of a shell: it
  // flies straight out, comes back the same way and hits whoever stands in its way, twice over; it holds still meanwhile (yoyo.ts)
  yoyo: { speed: 1.8, maxBullets: 1, bounces: 0, rocket: false, fireCd: 0.9, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.45, aimError: 0.05, label: 'Yo-yo' },
  // iteration 83: « Le Castor », a chestnut tank with big orange teeth: where its way goes through cork, it gnaws the
  // block away instead of going round (holding still and holding its fire meanwhile); plain shells otherwise (castor.ts)
  beaver: { speed: 1.7, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, label: 'Castor' },
  // iteration 86: « Le Jardinier », a fir-green tank with garden shears: the cell it drives out of sprouts a hedge every
  // few seconds, and it trims the hedge a foe hides in when it gets close (holding still meanwhile); plain shells (jardinier.ts)
  gardener: { speed: 1.75, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2.3, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, label: 'Jardinier' },
  // iteration 88: « Le Lanceur », a candy-pink tank with a spring-loaded top launcher on its turret: now and then it pulls
  // the cord and lets a big spinning top loose down its gun's line instead of a shell; plain shells otherwise (lanceur.ts)
  launcher: { speed: 1.6, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.7, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, label: 'Lanceur' },
  // iteration 90: « Le Kangourou », an outback-red tank with tall ears and a long tail that hops along: its gun throws
  // boomerangs in a curve, round the corner of a wall, and they come home (kangourou.ts); never a plain shell
  // iteration 94: « Le Scarabée », an ochre beetle-tank with a dark wing case: every few seconds it digs itself in, goes
  // under the table (out of reach) and comes out further on, behind its prey if it can, and fires at once (scarabee.ts)
  scarab: { speed: 1.7, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 3.2, mines: 0, skill: 1, reaction: 0.5, aimError: 0.06, label: 'Scarabée' },
  // iteration 97: « La Patineuse », a raspberry tank on skate blades: it glides everywhere as on the ice, and every few
  // seconds it spins on the spot and throws a star of six slow shells all around it (patineuse.ts)
  skater: { speed: 2.5, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 3, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, label: 'Patineuse' },
  // iteration 99: « Le Hérisson », a biscuit tank bristling with spines: two hits; at the first it rolls up into a spiny
  // ball that shells glance off, rolls at its foe and dazes it, then unrolls bare until its spines grow back (herisson.ts)
  // iteration 105: « Le Bonhomme », a snow-white tank with a green scarf and a carrot nose: it hides inside a snowman,
  // whose snow swallows the first hit, and bursts out with its gun loaded when a foe comes close (bonhomme.ts)
  bonhomme: { speed: 2.2, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.3, turretSpeed: 3.2, mines: 0, skill: 1, reaction: 0.4, aimError: 0.06, label: 'Bonhomme' },
  // iteration 108: « Le Farceur », a plum harlequin tank with a jester's cap: no mines, it leaves « boîtes à surprise »
  // behind it, boxes that look just like bonus crates and go off like mines when a foe drives into them (farceur.ts)
  // iteration 111: « Le Clairon », a navy toy soldier with a red shako and a brass bugle: a poor shot, but when it spots a
  // foe it raises its bugle and sounds the charge, and every enemy of the table hurries for a few seconds (clairon.ts)
  // iteration 114: « Le Souffleur », a sky-blue tank with red leather bellows and a brass horn: when a foe comes within
  // reach it fills its bellows and blows a gust that pushes tanks, slides mines and crates, and blows shells back (souffleur.ts)
  // iteration 116: « Le Vitrier », a salmon tank with a rack of glass panes on its back: it plants a mirror pane near
  // it and fires at the glass at once, so its shell turns at right angles and comes from the side; its panes shatter with it (vitrier.ts)
  // iteration 119: « Le Perroquet », an emerald tank with a wooden parrot perched on its turret: whenever a foe fires
  // within earshot, it squawks, swings its gun round and fires the very same shot a moment later (see perroquet.ts)
  // iteration 120: « Le Photographe », a cream tank with an old box camera for a turret and a flash dish above it: when
  // a foe stands in a clear line, it poses and takes a picture whose flash dazzles everyone in its cone (see photographe.ts)
  // iteration 122: « Le Plieur », an origami-orange tank with a stack of coloured sheets on its back deck: it never fires a
  // shell, it folds paper planes that chase their prey round corners (see plieur.ts)
  // iteration 126: « Le Prisme », a frosted-glass white tank with a rainbow band and a cut-glass prism on its turret: its shells split in three at
  // their first ricochet off a wall, like light through a prism (see prisme.ts); it looks for bank shots
  // iteration 128: « Le Jongleur », a harlequin tank (red, gold and blue diamonds) with a white ruff: three wooden balls circle over its
  // head, a fence and a shield; it throws them at you one by one as they come round in front of its barrel (see jongleur.ts)
  // iteration 130: « La Tortue », a slow moss-green tank under a domed shell of wooden scutes: it pulls into its shell when a
  // shell is about to reach it, and shells glance off the dome; a blast throws it on its back (see tortue.ts)
  turtle: { speed: 1.15, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.8, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.55, aimError: 0.07, label: 'Tortue' },
  juggler: { speed: 1.5, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.9, turretSpeed: 2.4, mines: 0, skill: 2, reaction: 0.6, aimError: 0.06, label: 'Jongleur' },
  prism: { speed: 1.4, maxBullets: 2, bounces: 1, rocket: false, fireCd: 2.8, turretSpeed: 2.2, mines: 0, skill: 2, reaction: 0.7, aimError: 0.07, label: 'Prisme' },
  folder: { speed: 1.6, maxBullets: 0, bounces: 0, rocket: false, fireCd: 9, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.6, aimError: 0.1, label: 'Plieur' },
  photographer: { speed: 1.6, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.4, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.7, aimError: 0.1, label: 'Photographe' },
  parrot: { speed: 1.7, maxBullets: 3, bounces: 1, rocket: false, fireCd: 3.2, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.7, aimError: 0.12, label: 'Perroquet' },
  glazier: { speed: 1.6, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.6, aimError: 0.09, label: 'Vitrier' },
  blower: { speed: 1.7, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.1, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.6, aimError: 0.08, label: 'Souffleur' },
  bugler: { speed: 1.5, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.6, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.7, aimError: 0.1, label: 'Clairon' },
  jester: { speed: 1.9, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.5, aimError: 0.08, label: 'Farceur' },
  hedgehog: { speed: 1.6, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 2.3, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, hp: 2, label: 'Hérisson' },
  // iteration 100: « La Piñata », a papier-mâché tank wrapped in paper fringes: three hits; each one bursts a spray of
  // slow sweets out of it all around, and at the last it bursts in confetti and drops the bonus crate hidden inside (pinata.ts)
  pinata: { speed: 1.5, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.2, turretSpeed: 2, mines: 0, skill: 1, reaction: 0.6, aimError: 0.09, hp: 3, label: 'Piñata' },
  kangaroo: { speed: 2.0, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.55, aimError: 0.05, label: 'Kangourou' },
  // iteration 49: the sixth boss, « le Tortillard », a toy locomotive that runs round its rails pulling gun wagons
  // (see TRAIN_*): it runs over whatever stands on the track, and its cowcatcher sends head-on shells back. The rails
  // drive it, never the AI (speed 0 here: nothing pushes it about either).
  // iteration 60: « Le Grand Illusionniste », the seventh boss: the Illusionniste's master, in a tall hat and a starry cape.
  // Its trick makes it four (three mirages), and each hit it takes swaps it with one of them (see mirage.ts)
  magus: { speed: 1.5, maxBullets: 3, bounces: 1, rocket: false, fireCd: 1.15, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.45, aimError: 0.06, hp: 8, size: MAGUS_R, label: 'Grand Illusionniste' },
  // iteration 65: « Le Grand Moulin », the eighth boss: a stone windmill on tracks, its four giant sails turning above it.
  // The sails bat the shells away like the windmills' (moulin.ts), it fires a pinwheel of shells from their tips, and it
  // throws sacks of flour like the Meunier (farine.ts) to hide in
  windmill: { speed: 0.95, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, hp: 8, size: WINDMILL_R, label: 'Grand Moulin' },
  // iteration 75: « Le Chalutier », the ninth boss: a toy trawler that drags a big net behind it (a foe it sweeps over is
  // caught a moment) and casts a fan of the Pêcheur's nets now and then (see chalut.ts)
  trawler: { speed: 1.25, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.4, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.45, aimError: 0.06, hp: 8, size: TRAWLER_R, label: 'Chalutier' },
  // iteration 84: « Le Chasse-neige », the tenth boss: a toy snowplough that charges straight down a lane, knocking over
  // whoever stands in it; its blade sends shells back, a wall dazes it (see chasse.ts)
  plow: { speed: 1.2, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, hp: 8, size: 0.62, label: 'Chasse-neige' },
  // iteration 92: « Le Grand Lanceur », the eleventh boss: the Lanceur's big brother, it lets whole fans of tops loose,
  // and a top a foe's shell sends back at it hurts it and dazes it (see manege.ts)
  spinner: { speed: 1.3, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.7, turretSpeed: 2.3, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, hp: 8, size: 0.62, label: 'Grand Lanceur' },
  // iteration 102: « La Grande Piñata », the twelfth boss: a giant star piñata hung from a rope, it never drives nor fires,
  // it swings over the table and throws rings of sweets; every hit shakes sweets out of it (see grandepinata.ts)
  // iteration 115: « Le Traîneau », the fourteenth boss: a red sleigh pulled by two wooden reindeer; on its rounds it dashes
  // across the table and drops parcels dressed up as Cadeaux, traps that spring like the Farceur's boxes (see traineau.ts)
  // iteration 124: « Le Coucou », the fifteenth boss: a walnut cuckoo clock; its hour hand ticks on, the bird sings a fan
  // of shells at three, six and nine, a ring of twelve at midnight, and every hit sets the clock back (see coucou.ts)
  // iteration 131: « La Grande Tortue », the sixteenth boss: the Tortue's grandmother; her dome sends back every shell but
  // those that strike her bare back, she lays egg-mines behind her, and a blast throws her on her back (see grandetortue.ts)
  bigturtle: { speed: 0.95, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.7, turretSpeed: 2.2, mines: 0, skill: 1, reaction: 0.5, aimError: 0.07, hp: 8, size: 0.66, label: 'Grande Tortue' },
  cuckoo: { speed: 1.2, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.7, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.45, aimError: 0.07, hp: 9, size: 0.6, label: 'Coucou' },
  sleigh: { speed: 1.45, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.5, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.45, aimError: 0.07, hp: 9, size: 0.6, label: 'Traîneau' },
  bigsnowman: { speed: 1.25, maxBullets: 2, bounces: 1, rocket: false, fireCd: 1.6, turretSpeed: 2.4, mines: 0, skill: 1, reaction: 0.45, aimError: 0.07, hp: 9, size: 0.6, label: 'Grand Bonhomme' },
  bigpinata: { speed: 0, maxBullets: 0, bounces: 0, rocket: false, fireCd: 9, turretSpeed: 0, mines: 0, skill: 0, reaction: 0.5, aimError: 0.1, hp: 9, size: 0.66, label: 'Grande Piñata' },
  train: { speed: 0, maxBullets: 0, bounces: 0, rocket: false, fireCd: 9, turretSpeed: 0, mines: 0, skill: 0, reaction: 0.5, aimError: 0.1, hp: 8, size: TRAIN_R, label: 'Tortillard' },
  // its wagons: a little cannon on a flat car, hooked behind the locomotive (one hit each)
  wagon: { speed: 0, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.7, turretSpeed: 1.7, mines: 0, skill: 1, reaction: 0.6, aimError: 0.09, size: WAGON_R, label: 'Wagon' },
  // iteration 76: « Le siège », the wooden fort the players defend; it never drives nor fires, the room sets its hit points
  fort: { speed: 0, maxBullets: 0, bounces: 0, rocket: false, fireCd: 99, turretSpeed: 0, mines: 0, skill: 0, reaction: 1, aimError: 0, hp: 12, size: FORT_R, label: 'Le fort' },
  // iteration 78: « Les renforts », a wooden turret the defenders of « Le siège » raise with the planks of the fallen
  // enemies; it never drives, aims on its own (its friends' shells thud into it); three enemy hits bring it down
  turret: { speed: 0, maxBullets: 1, bounces: 1, rocket: false, fireCd: 2.1, turretSpeed: 2.6, mines: 0, skill: 1, reaction: 0.35, aimError: 0.05, hp: 3, size: 0.46, label: 'Tourelle' },
};

/** The steel tank once its armour is blown off: lighter, faster, angrier. */
export const STEEL_STRIPPED: Partial<TankSpec> = { speed: 2.4, fireCd: 0.8, turretSpeed: 3.4, reaction: 0.35 };

/** Sheet of an enemy kind, with a harmless fallback for kinds this build does not know (a newer server). */
export function specOf(kind: string): TankSpec {
  return SPECS[kind as TankKind] ?? SPECS.ash;
}
/** Colour of a tank kind (enemies), with a fallback for unknown kinds. */
export function enemyColor(kind: string): number {
  return ENEMY_COLORS[kind as TankKind] ?? 0x8f979e;
}

export const ENEMY_COLORS: Record<TankKind, number> = {
  player: 0x3d7bff,
  brown: 0x8b5a2b,
  ash: 0x8f979e,
  marine: 0x22b3a3,
  yellow: 0xf2c230,
  pink: 0xff7eb6,
  green: 0x3f9e3a,
  violet: 0x8a4fd6,
  white: 0xeeeeee,
  black: 0x2a2a30,
  boss: 0xb8323a,
  steel: 0x56708f,
  drill: 0xd9822b,
  mason: 0x7b7430,
  thief: 0x8e2a4e,
  thunder: 0x34508f,
  rampart: 0x2f6f73,
  sower: 0x86b33a,
  magnet: 0x474c58,
  frost: 0x9fd4ee,
  mortar: 0xc9a66b,
  bombard: 0x5e3f7f,
  hopper: 0xa8d02c,
  watcher: 0x3b3577,
  mechanic: 0xb8683a,
  spectre: 0x7fd1ae,
  conjurer: 0xc9a7f2,
  miller: 0xf0e2c0,
  scrap: 0xc8662d,
  artificer: 0xd0207f,
  fisher: 0x1f4e8c,
  bowler: 0xef5b45,
  yoyo: 0xf2e641,
  beaver: 0x7a3f22,
  gardener: 0x1f5e3d,
  launcher: 0xff7eb6,
  kangaroo: 0xc4572e,
  scarab: 0xd09a2a,
  skater: 0xc2185b,
  hedgehog: 0xcfae7f,
  bonhomme: 0xdbe8f4,
  jester: 0x7a2a5e,
  bugler: 0x2b3f8f,
  blower: 0x5aa9e6,
  glazier: 0xf09a7e,
  parrot: 0x16a864,
  photographer: 0xeadfc4,
  folder: 0xf26b1d,
  prism: 0xe6e9f7,
  juggler: 0xd8343c,
  turtle: 0x5f8a3a,
  pinata: 0xf25c9a,
  magus: 0x6b46c1,
  windmill: 0xc0603a,
  trawler: 0x1f7f7a,
  plow: 0xf2b705,
  spinner: 0xd6338f,
  bigpinata: 0xff6fae,
  bigsnowman: 0xf4f8fd,
  sleigh: 0xc8322f,
  cuckoo: 0x5b3a24,
  bigturtle: 0x6b4a2b,
  train: 0x2f7a4d,
  wagon: 0xd9a63a,
  fort: 0xc99a5b,
  turret: 0x9a6a3c,
};

/** Hull radius of a tank kind (the boss is much bigger than everyone else). */
export function tankRadius(kind: TankKind) {
  return SPECS[kind]?.size ?? TANK_R;
}

// ------------------------------------------------------------------ boss
export const BOSS_VOLLEY_WARN = 0.9; // seconds of glowing warning before a radial volley
export const BOSS_VOLLEY_EVERY: [number, number] = [7.5, 4.8]; // calm, then enraged
export const BOSS_VOLLEY_SHOTS: [number, number] = [10, 14];
/** « Le Grand Moulin » (iteration 65): its sails creak for so long before « la moisson », a shell off each sail tip, this often (calm, then enraged), at this fraction of a shell's speed. */
export const MILL_VOLLEY_WARN = 0.8;
export const MILL_VOLLEY_EVERY: [number, number] = [4.6, 3.2];
export const MILL_VOLLEY_SPEED = 0.85;
/** Extra hit points per extra player, so the boss lasts in a crowd too. */
export const BOSS_HP_PER_PLAYER = 3;
// flags bits used by the boss (after the bonus flags)
export const FLAG_CHARGING = 64;
export const FLAG_RAGE = 128;

// ------------------------------------------------------------------ the Foreur (iteration 11): the boss that digs
/** Seconds it spins its drill on the spot before going under (flag FLAG_CHARGING meanwhile). */
export const DRILL_DIG_WARN = 0.8;
/** Seconds between two dives (calm, then enraged). */
export const DRILL_DIG_EVERY: [number, number] = [6.5, 4.4];
/** Speed under the table (calm, then enraged): a bit slower than a player, so running away works. */
export const DRILL_UNDER_SPEED: [number, number] = [2.4, 2.9];
/** Longest trip under the table, in seconds (calm, then enraged). */
export const DRILL_UNDER_MAX: [number, number] = [3.4, 3];
/** Seconds the ground shakes where it is about to burst out (calm, then enraged). */
export const DRILL_RISE_WARN: [number, number] = [1.2, 0.95];
/** Reach of the burst: tanks, shells and cork in it are gone, mines go off. */
export const DRILL_BLAST = 1.45;
/** Enraged, it also throws a ring of shells as it comes out. */
export const DRILL_RING_SHOTS = 8;
/** Flags bit: the Foreur is under the table (nothing can touch it, it touches nothing). */
export const FLAG_BURROW = 512;
/** The five bosses that take turns every ten missions (the Bombardier since iteration 35). */
export const isBossKind = (k: string) => k === 'boss' || k === 'drill' || k === 'thunder' || k === 'sower' || k === 'bombard' || k === 'train' || k === 'magus' || k === 'windmill' || k === 'trawler' || k === 'plow' || k === 'spinner' || k === 'bigpinata' || k === 'bigsnowman' || k === 'sleigh' || k === 'cuckoo' || k === 'bigturtle';

// ------------------------------------------------------------------ « Le Tortillard » (iteration 49): the boss on rails
/** Cruising speed along the rails, tiles per second (calm, then enraged), and how fast it speeds up or brakes. */
export const TRAIN_SPEED: [number, number] = [1.75, 2.45];
export const TRAIN_ACCEL = 2.6;
/** Seconds between two reversals (min, max; calm, then enraged); the first one comes later. */
export const TRAIN_REVERSE_EVERY: [[number, number], [number, number]] = [[12, 16], [6.5, 9]];
export const TRAIN_REVERSE_FIRST = 11;
/** Seconds it stands still whistling (flag FLAG_CHARGING) before it sets off the other way. */
export const TRAIN_STOP = 1.1;
/** Rail distance from the locomotive's centre to its first wagon, then from one wagon to the next. */
export const TRAIN_GAP = 1.32;
export const WAGON_GAP = 1.08;
/** Wagons left behind by a destroyed one close the gap at this speed (tiles/s). */
export const WAGON_CLOSE = 1.3;
/** Half-width (radians) of the cowcatcher's arc, centred on the locomotive's nose: shells hitting it bounce back. */
export const TRAIN_ARC = 0.8;
/** Below this speed it runs nobody over (it only nudges). */
export const TRAIN_RAM_SPEED = 0.45;
/** How far ahead of the leading car (tiles) a tank driven by the AI starts to clear the track. */
export const TRAIN_LOOK = 2.6;

// ------------------------------------------------------------------ the Grondeur (iteration 18): the boss that calls the lightning
/** Seconds between two calls (calm, then enraged). */
export const THUNDER_EVERY: [number, number] = [6.2, 4.3];
/** Seconds it holds still, antenna up, before the strikes are announced (flag FLAG_CHARGING meanwhile). */
export const THUNDER_WARN = 0.85;
/** Strikes called on each foe (calm, then enraged: one on the spot, one where it is heading). */
export const THUNDER_PER_FOE: [number, number] = [1, 2];
/** Most strikes of one call. */
export const THUNDER_MAX = 5;

// ------------------------------------------------------------------ the Semeur (iteration 25): the boss that sows giant mines
/** Seconds between two sowings (calm, then enraged). */
export const SOWER_EVERY: [number, number] = [6.6, 4.4];
/** Seconds it holds still, its hopper glowing, before the seeds fly (flag FLAG_CHARGING meanwhile). */
export const SOWER_WARN = 0.9;
/** Seeds thrown at each sowing (calm, then enraged): one in front of each foe, the rest all around itself. */
export const SOWER_SEEDS: [number, number] = [4, 6];
/** Most of its seeds on the table at once. */
export const SOWER_MAX = 10;
/** Reach of a seed's blast: much wider than a mine's. */
export const SEED_BLAST = 2.2;
/** Seconds before a seed bursts on its own (calm, then enraged); it blinks during the last SEED_BLINK. */
export const SEED_RIPEN: [number, number] = [5.2, 4.2];
export const SEED_BLINK = 1.3;
/** Seconds a seed is in the air after it is thrown: shells fly under it. */
export const SEED_FLIGHT = 0.5;

// ------------------------------------------------------------------ the Givré (iteration 31): the frost tank
/** Seconds a cell of frost left by the Givré lasts before it melts. */
export const FROST_LIFE = 9;
/** Once the last Givré is destroyed, its frost melts within this many seconds. */
export const FROST_THAW = 1.6;
/** How far around its centre (tiles) the Givré frosts the floor as it drives. */
export const FROST_REACH = 0.42;

// ------------------------------------------------------------------ the Mortier (iteration 34): the tank that fires over the walls
/** Seconds between two cannonballs (min, max); the first one comes MORTAR_FIRST seconds into the mission. */
export const MORTAR_EVERY: [number, number] = [3.3, 4.6];
export const MORTAR_FIRST = 2.2;
/** Seconds it holds still, barrel raised toward the target, before it fires (flag FLAG_CHARGING meanwhile). */
export const MORTAR_WARN = 0.55;
/** It only lobs at foes between these distances (tiles): right next to it, it is harmless. */
export const MORTAR_MIN = 2.8;
export const MORTAR_MAX = 14;
/** Flight time of a cannonball: a base plus so much per tile. The target ring shows on the floor all along. */
export const MORTAR_FLIGHT = 0.95;
export const MORTAR_FLIGHT_PER = 0.075;
/** Reach of the landing blast: tanks, shells and cork in it are gone, mines go off, bridges fall. */
export const MORTAR_BLAST = 0.85;
/** How far off the mark it may land (tiles), and how far ahead of a moving foe it aims (along its hull). */
export const MORTAR_SPREAD = 0.55;
export const MORTAR_LEAD = 1.1;

// ------------------------------------------------------------------ the Bombardier (iteration 35): the boss that shells whole rows
/** Seconds between two barrages (calm, then enraged); the first one comes a few seconds into the fight. */
export const BOMBARD_EVERY: [number, number] = [6.4, 4.6];
/** Seconds it holds still, its big barrel trembling toward the target, before the barrage (flag FLAG_CHARGING meanwhile). */
export const BOMBARD_WARN = 1.0;
/** Cannonballs in a row (calm, then enraged), the gap between two of them (tiles), and the delay from one landing to the next (s). */
export const BOMBARD_ROW: [number, number] = [5, 7];
export const BOMBARD_GAP = 1.2;
export const BOMBARD_STEP = 0.16;
/** Enraged, a second row lands this far behind the first (tiles), this long after it (s). */
export const BOMBARD_BEHIND = 1.9;
export const BOMBARD_LATER = 0.55;
/** Flight time of its cannonballs (a little longer than the Mortier's: the rings give time to run). */
export const BOMBARD_FLIGHT = 1.15;

// ------------------------------------------------------------------ the Aimant (iteration 27): the magnet tank
/** Seconds its field stays on (it pulls in and catches every shell around it), then off (it can be hit). */
export const MAGNET_ON = 4.6;
export const MAGNET_OFF = 3.2;
/** Reach of the field (tiles), and how fast it turns a shell toward the magnet at the edge and right next to it (rad/s). */
export const MAGNET_R = 2.7;
export const MAGNET_PULL: [number, number] = [0.8, 8];
/** Most shells it can hold; it throws them all back in a fan when its field goes off. */
export const MAGNET_HOLD = 6;
/** Half-width of that fan (radians) per shell held, and at most. */
export const MAGNET_FAN_STEP = 0.13;
export const MAGNET_FAN_MAX = 0.6;
/** Seconds of crackling warning (flag FLAG_CHARGING) before it throws the shells back. */
export const MAGNET_WARN = 0.8;
/** Tank flags: the field is on, and how many shells it holds (3 bits from MAGNET_HELD_SHIFT). */
export const FLAG_MAGNET = 1024;
export const MAGNET_HELD_SHIFT = 11;

// ------------------------------------------------------------------ the Rempart (iteration 22): the tank with a shield
/** Half-width of the shield's arc (radians), centred on where its turret points: shells hitting inside it bounce back. */
export const RAMPART_ARC = 1.15;

// ------------------------------------------------------------------ the Maçon (iteration 12): the tank that builds cork walls
/** Seconds between two blocks (min, max); the first one comes MASON_FIRST seconds into the mission. */
export const MASON_EVERY: [number, number] = [3.6, 5.6];
export const MASON_FIRST = 2.5;
/** Most of its blocks standing at once: once some are blown away, it builds again. */
export const MASON_MAX = 6;
/** It builds within this distance of its own centre (tiles). */
export const MASON_REACH = 2.6;

// ------------------------------------------------------------------ the Pilleur (iteration 15): the tank that steals the bonus crates
/** While a Pilleur is around, crates fall this much more often (there is something to fight over). */
export const THIEF_CRATE_RUSH = 1.8;
/** It heads for a crate within this many steps of its path (the other tanks only look 9 steps ahead). */
export const THIEF_REACH = 40;

// ------------------------------------------------------------------ portals
/** Colour of each portal pair (Tile.PortalA, Tile.PortalB). */
export const PORTAL_COLORS = [0x4fc3ff, 0xff5fd2];
/** Tanks bigger than this (the boss) are too wide to squeeze through a portal. */
export const PORTAL_MAX_R = 0.45;

// ------------------------------------------------------------------ conveyor belts (iteration 16)
/** Map characters of the four belt directions (a separate layer under the tiles: the cell itself stays floor). */
export const BELT_CHARS = ['>', '<', '^', 'V'] as const;
/** Direction of each belt code (1 → right, 2 → left, 3 → up, 4 → down), index 0 unused. */
export const BELT_DIRS: [number, number][] = [[0, 0], [1, 0], [-1, 0], [0, -1], [0, 1]];
/** How fast a belt carries tanks, mines and crates (tiles per second; a player drives at 3). */
export const BELT_SPEED = 1.45;
/** « Les ponts-levis » (iteration 48): a flip of the switches turns every conveyor belt round (right <-> left, up <-> down), in place. */
export function reverseBelts(belts: number[]) {
  for (let i = 0; i < belts.length; i++) {
    const b = belts[i];
    if (b >= 1 && b <= 4) belts[i] = b & 1 ? b + 1 : b - 1;
  }
}

// ------------------------------------------------------------------ ice (iteration 21)
/** Map character of an ice cell. Ice lives in the same floor layer as the belts (code ICE), the cell itself stays floor. */
export const ICE_CHAR = '~';
/** Floor-layer code of an ice cell (1 to 4 are the belts). */
export const ICE = 5;
/** Grip on ice (per second): how fast a tank's sliding speed bends toward where its driver steers. Low = slippery. */
export const ICE_GRIP = 1.7;

// ------------------------------------------------------------------ sand (iteration 36)
/** Map character of a sand cell. Like the ice, sand lives in the floor layer (code SAND), the cell itself stays floor. */
export const SAND_CHAR = ',';
/** Floor-layer code of a sand cell. */
export const SAND = 6;
/** How much of its speed a tank keeps on sand. */
export const SAND_SLOW = 0.6;
/** A buried mine (laid on sand) stays hidden from the foes' AI until its fuse is lit, unless they come this close. */
export const SAND_SPOT = 0.9;

// ------------------------------------------------------------------ « Les sables mouvants » (iteration 59)
/** Map character of a quicksand cell: a whirl of wet sand in the floor layer (code QUICK), the cell itself stays floor. */
export const QUICK_CHAR = '@';
/** Floor-layer code of a quicksand cell (7 stays unused, 8 and 9 are the snow). */
export const QUICK = 10;
/** How much of its speed a tank keeps in quicksand. */
export const QUICK_SLOW = 0.55;
/** How fast the whirl draws whatever sits on it toward the middle of its cell (tiles/s). */
export const QUICK_PULL = 0.55;
/** Seconds a tank can stay in quicksand before it is swallowed (it climbs back out twice as fast as it sinks). */
export const QUICK_SINK = 3;
/** How much faster a tank climbs back out of the sand than it sank in. */
export const QUICK_RISE = 1.6;
/** Seconds before a mine laid in quicksand is swallowed (harmless: it never goes off). */
export const QUICK_MINE = 1.1;

// ------------------------------------------------------------------ snow (iteration 42)
/** Map character of a snow cell. Like the sand, snow lives in the floor layer, the cell itself stays floor. */
export const SNOW_CHAR = '&';
/** Floor-layer code of fresh, deep snow: tanks plough through it slowly, mines laid in it are buried. */
export const SNOW = 8;
/** Floor-layer code of snow a tank has packed down: a trail at full speed, until the snowfall covers it again. */
export const PACKED = 9;
/** How much of its speed a tank keeps in deep snow. */
export const SNOW_SLOW = 0.62;
/** Seconds before a packed trail is covered again by the snowfall (if no tank drives on it meanwhile). */
export const SNOW_REFILL = 22;

// ------------------------------------------------------------------ night
/** At night the AI only makes out foes this close (tiles), unless they just gave themselves away by firing. */
export const NIGHT_SIGHT = 4.5;
/** Seconds a muzzle flash keeps a tank visible to everyone at night. */
export const NIGHT_REVEAL = 1.6;
/** Flags bit: this enemy has spotted a foe (the client shows a « ! » at night). */
export const FLAG_ALERT = 256;

export const PLAYER_COLORS = [0x3d7bff, 0xff4d5e, 0x2fd07a, 0xffa63d, 0x26c6f0, 0xc66bff];

export function isSolidTank(t: number) {
  return t !== Tile.Empty && t !== Tile.Ramp && t !== Tile.DominoDown && t !== Tile.Hedge && t !== Tile.HedgeCut && t !== Tile.Tunnel && t !== Tile.Bridge && t !== Tile.RedDown && t !== Tile.BlueDown && t !== Tile.RedSpan && t !== Tile.BlueSpan && !isPortal(t);
}
/** A drawbridge of « Les ponts-levis » (iteration 48), raised or lowered. */
export function isDrawbridge(t: number) {
  return t >= Tile.RedLift && t <= Tile.BlueSpan;
}
/** A lowered drawbridge: tanks drive over it like over a bridge. */
export function isSpan(t: number) {
  return t === Tile.RedSpan || t === Tile.BlueSpan;
}
/** A cell the switches flip: a gate (iteration 40) or a drawbridge (iteration 48). */
export function isSwitchable(t: number) {
  return isGate(t) || isDrawbridge(t);
}
/** Colour of a gate or a drawbridge: 0 red, 1 blue. */
export function gateColor(t: number) {
  return t <= Tile.RedDown || t === Tile.RedLift || t === Tile.RedSpan ? 0 : 1;
}
/** A gate of « Les interrupteurs » (iteration 40), raised or lowered. */
export function isGate(t: number) {
  return t >= Tile.RedUp && t <= Tile.BlueDown;
}
/** A raised gate (a wall for tanks and shells alike), or a raised drawbridge (iteration 48: a pit for the tanks). */
export function gateUp(t: number) {
  return t === Tile.RedUp || t === Tile.BlueUp || t === Tile.RedLift || t === Tile.BlueLift;
}
/** The other state of a gate cell (what a flip of the switches turns it into); any other tile stays itself. */
export function gateFlipped(t: number) {
  if (isDrawbridge(t)) return t ^ 1; // 14 <-> 15, 16 <-> 17
  return t === Tile.RedUp ? Tile.RedDown : t === Tile.RedDown ? Tile.RedUp : t === Tile.BlueUp ? Tile.BlueDown : t === Tile.BlueDown ? Tile.BlueUp : t;
}
/** A pit cell, or a bridge over one (iteration 33): the renderer digs both, the bridge just gets its deck on top. */
export function isPit(t: number) {
  return t === Tile.Hole || t === Tile.Bridge || isDrawbridge(t);
}
export function isPortal(t: number) {
  return t === Tile.PortalA || t === Tile.PortalB;
}
export function isSolidBullet(t: number) {
  return t === Tile.Wall || t === Tile.Tall || t === Tile.Cork || t === Tile.Tunnel || t === Tile.Switch || t === Tile.RedUp || t === Tile.BlueUp || t === Tile.Snowman || t === Tile.SnowLow || t === Tile.Lamp || t === Tile.LampOff || t === Tile.Mill || t === Tile.Rod || t === Tile.Beacon || t === Tile.Domino || t === Tile.Keg;
}
/** « Les réverbères » (iteration 62): a street lamp, lit or broken. */
export function isLamp(t: number) {
  return t === Tile.Lamp || t === Tile.LampOff;
}
/** « Les bonshommes de neige » (iteration 53): a snowman, whole or headless. A shell hitting it is swallowed, not bounced. */
export function isSnowman(t: number) {
  return t === Tile.Snowman || t === Tile.SnowLow;
}
/** « Les miroirs » (iteration 57): the diagonal a mirror stands on, 1 for '/' (MirrorA), -1 for a backslash (MirrorB), 0 for no mirror. */
export function mirrorOf(t: number): number {
  return t === Tile.MirrorA ? 1 : t === Tile.MirrorB ? -1 : 0;
}
export function isMirror(t: number) {
  return t === Tile.MirrorA || t === Tile.MirrorB;
}
/** What a blast (mine, lightning, cannonball, the Foreur) blows away: cork, and snowmen (iteration 53). */
export function isFragile(t: number) {
  return t === Tile.Cork || t === Tile.Snowman || t === Tile.SnowLow;
}
export function isTunnel(t: number) {
  return t === Tile.Tunnel;
}
/** Below this distance an enemy still makes out a tank hiding in a tunnel (iteration 13). */
export const TUNNEL_SIGHT = 1.6;

// ------------------------------------------------------------------ bonus crates
// The index in BONUS_KINDS is what travels on the wire: append new kinds, never reorder.
export const BONUS_KINDS = ['shield', 'bounce', 'turbo', 'fan', 'freeze', 'heavy', 'ghost', 'remote', 'yoyo', 'magnet', 'umbrella', 'gift', 'juggle'] as const;
export type BonusKind = (typeof BONUS_KINDS)[number];
export const BONUS_R = 0.32;
export const BONUS_LIFE = 16; // seconds a crate waits on the floor
export const BONUS_INFO: Record<BonusKind, { label: string; color: number; duration: number; flag: number }> = {
  shield: { label: 'Bouclier', color: 0x4fd1ff, duration: 0, flag: 4 }, // lasts until it absorbs a hit
  bounce: { label: 'Super-ricochet', color: 0xffb43d, duration: 12, flag: 16 },
  turbo: { label: 'Turbo', color: 0x6be36b, duration: 10, flag: 8 },
  fan: { label: 'Tir en éventail', color: 0xff6fb0, duration: 10, flag: 32 },
  // iteration 29: « Gel » is instant (every foe of the one who grabs it freezes, see FREEZE_TIME), « Gros calibre » lasts
  freeze: { label: 'Gel', color: 0xbfeaff, duration: 0, flag: 0 },
  heavy: { label: 'Gros calibre', color: 0x8a6cff, duration: 10, flag: 16384 },
  // iteration 52: « Passe-muraille » (every shell fired goes through the first wall it meets) and « Détonateur » (the mines
  // laid stay quiet until their owner sets them off with the mine key)
  ghost: { label: 'Passe-muraille', color: 0x9fe8d8, duration: 10, flag: 1048576 },
  remote: { label: 'Détonateur', color: 0xff5a3c, duration: 14, flag: 2097152 },
  // iteration 81: « Le yo-yo de poche » (the gun throws a yo-yo instead of shells, see yoyo.ts; older tabs do not draw the crate)
  yoyo: { label: 'Yo-yo', color: 0xe6dc32, duration: 10, flag: 16777216 },
  // iteration 104: « L’Aimant de poche » (its field bends the foes' shells away and pulls in the crates, see aimant.ts;
  // older tabs do not draw the crate)
  magnet: { label: 'Aimant de poche', color: 0xe23a4e, duration: 10, flag: 268435456 },
  // iteration 110: « Le Parapluie » (an umbrella opens in front of the turret: the shells that strike it bounce back,
  // now the holder's, see parapluie.ts; older tabs do not draw the crate)
  umbrella: { label: 'Parapluie', color: 0x2f8cff, duration: 9, flag: 536870912 },
  // iteration 113: « Le Cadeau » (wrapped up: two different bonuses pop out of it at once, see cadeau.ts; instant, like
  // the Gel; older tabs do not draw the crate)
  gift: { label: 'Cadeau', color: 0xff4a5a, duration: 0, flag: 0 },
  // iteration 129: « La Jonglerie » (three wooden balls go round over the holder's head: they pop the foes' shells and
  // knock out the foes they brush, see jongleur.ts; the balls are what shows it, no flag; older tabs do not draw the crate)
  juggle: { label: 'Jonglerie', color: 0xc0449a, duration: 12, flag: 0 },
};
/** « Passe-muraille » (iteration 52): a ghost shell crosses at most this many tiles of wall in one go (thicker: it fades). */
export const GHOST_DEPTH = 3.2;
/** Bullet field 5 gets this bit for a ghost shell that has not gone through its wall yet (old tabs ignore it). */
export const SHELL_GHOST = 4;
/** « Détonateur » (iteration 52): a remote mine waits this long at most (then goes off on its own, like any mine). */
export const REMOTE_LIFE = 22;
/** Its fuse once the owner presses the mine key (a beat to hear the click, short enough to catch a tank on it). */
export const REMOTE_FUSE = 0.15;
/** « Gel » (iteration 29): seconds every foe stays frozen in its ice cube (bosses shake it off sooner). */
export const FREEZE_TIME = 3.5;
export const FREEZE_BOSS = 1.6;
/** Tank flag: frozen in an ice cube (no driving, no aiming, no shooting). */
export const FLAG_FROZEN = 32768;

// ------------------------------------------------------------------ « La Sauterelle » (iteration 41): the tank that leaps
/** Seconds between two leaps (min, max); the first one comes HOP_FIRST seconds into the mission. */
export const HOP_EVERY: [number, number] = [3.2, 5];
export const HOP_FIRST = 2.4;
/** Seconds it crouches on its springs before it leaps (flag FLAG_CHARGING meanwhile): time to read where it is going. */
export const HOP_WARN = 0.5;
/** Shortest and longest leap (tiles, centre to centre). */
export const HOP_MIN = 2.2;
export const HOP_MAX = 5.6;
/** Time in the air: a base plus a bit per tile. In the air nothing touches it, shells fly under it, mines ignore it. */
export const HOP_FLIGHT = 0.42;
export const HOP_FLIGHT_PER = 0.07;
/** How high it flies at the top of the leap (for the drawing only). */
export const HOP_HEIGHT = 1.5;
/** Tank flag: in the air (a leap of the Sauterelle). */
export const FLAG_AIR = 65536;

// ------------------------------------------------------------------ « Le Veilleur » (iteration 47): the lighthouse tank
/** Reach of its beam (tiles) and half its width (radians): walls stop the light, fog and tunnels hide from it. */
export const WATCH_RANGE = 8.5;
export const WATCH_HALF = 0.3;
/** How fast the beam sweeps round (rad/s) while nobody is lit, and how often it may turn back the other way (s). */
export const WATCH_SWEEP = 0.85;
export const WATCH_FLIP: [number, number] = [3.5, 7];
/** How fast the beam follows the foe it caught (rad/s): quick enough at range, a dash across it up close gets away. */
export const WATCH_TRACK = 1.9;
/** Seconds between catching a foe in the light (the alarm) and the first rocket: time to get out of the beam. */
export const WATCH_LOCK = 0.55;
/** Seconds a foe may stay out of the light before it lets go and sweeps again. */
export const WATCH_LOSE = 0.8;
/** At night, a foe in its light is given away to every enemy for this long (refreshed while lit). */
export const WATCH_REVEAL = 0.5;
/** Tank flag: the Veilleur has caught someone in its light (the beam turns red). */
export const FLAG_SPOT = 131072;

// ------------------------------------------------------------------ « Le Mécano » (iteration 51): the repair tank
/** Seconds of work to put a wreck back on its tracks (the Mécano stands still, spanner turning: shoot it!). */
export const MECA_FIX = 3.2;
/** A wreck must have cooled down this long before the Mécano heads for it (the blast first, then the repair). */
export const MECA_COOL = 1.5;
/** How close (tiles) it must be to the wreck to work on it. */
export const MECA_REACH = 1.05;
/** Seconds the repaired tank stays untouchable while it shakes off the dust (and before it may fire). */
export const MECA_SAFE = 0.8;
/** Tank flag: the Mécano is at work on a wreck (its spanner turns). */
export const FLAG_REPAIR = 262144;
/** Tank flag: this tank was put back together by a Mécano (a patch and a bandage on its hull). */
export const FLAG_PATCHED = 524288;
/** Tank flag (« L’Artificier », iteration 71): a lit firecracker on this tank's back (older tabs do not draw it). */
export const FLAG_CRACKER = 4194304;
/** Bullet field 5 (rocket) gets this bit for a « Gros calibre » shell (old tabs just see a rocket). */
export const SHELL_HEAVY = 2;
export const TURBO_MULT = 1.45;
export const FAN_SPREAD = 0.2;

// ------------------------------------------------------------------ arsenal (iteration 7)
// Each player picks a cannon in the lobby. The index in WEAPONS is the wire order: append, never reorder.
export const WEAPONS = ['canon', 'ricochet', 'fusee', 'sapeur', 'boomerang', 'obusier', 'tromblon', 'bulles', 'avion', 'balle'] as const;
export type Weapon = (typeof WEAPONS)[number];
export const WEAPON_INFO: Record<Weapon, { label: string; desc: string; spec: Partial<TankSpec> }> = {
  canon: { label: 'Canon', desc: '5 obus · 1 rebond · 2 mines', spec: {} },
  ricochet: { label: 'Ricocheur', desc: '3 obus · 2 rebonds · 2 mines', spec: { maxBullets: 3, bounces: 2, fireCd: 0.2 } },
  fusee: { label: 'Fusée', desc: '3 missiles rapides · sans rebond', spec: { maxBullets: 3, bounces: 0, rocket: true, fireCd: 0.22 } },
  sapeur: { label: 'Sapeur', desc: '3 obus · 1 rebond · 5 mines', spec: { maxBullets: 3, mines: 5 } },
  boomerang: { label: 'Boomerang', desc: '2 boomerangs · retour · 2 mines', spec: { maxBullets: 2, fireCd: 0.25 } }, // « Le Boomerang » (iteration 89): see boomerang.ts
  obusier: { label: 'Obusier', desc: '2 boulets en cloche · 1 mine', spec: { maxBullets: 2, fireCd: 0.9, mines: 1 } }, // « L’Obusier » (iteration 95): see obusier.ts
  tromblon: { label: 'Tromblon', desc: '5 billes en gerbe · courte portée · 2 mines', spec: { maxBullets: 1, fireCd: 0.3 } }, // « Le Tromblon » (iteration 103): see tromblon.ts (maxBullets counts its marbles: one spray at a time)
  avion: { label: 'Avion en papier', desc: '2 avions que l’on pilote · 2 mines', spec: { maxBullets: 2, bounces: 0, fireCd: 0.5 } }, // « L’Avion en papier » (iteration 121): see avion.ts (it turns toward where you aim as long as it flies)
  balle: { label: 'Balle magique', desc: '3 balles qui sautent les murs bas · 2 rebonds · 2 mines', spec: { maxBullets: 3, bounces: 2, fireCd: 0.3 } }, // « La Balle magique » (iteration 127): see balle.ts (it hits only between its hops)
  bulles: { label: 'Lance-bulles', desc: '3 bulles qui emprisonnent · 2 rebonds · 2 mines', spec: { maxBullets: 3, bounces: 2, fireCd: 0.4 } }, // « Le Lance-bulles » (iteration 112): see bulles.ts (a bubble swallows a foe, a second one pops it)
};
/** The cannons the AI picks for its rivals and teammates (the boomerang curves: their aim follows straight lines). */
export const BOT_WEAPONS: readonly Weapon[] = ['canon', 'ricochet', 'fusee', 'sapeur'];
export function isWeapon(w: unknown): w is Weapon {
  return typeof w === 'string' && (WEAPONS as readonly string[]).includes(w);
}
/** A player tank's sheet once armed with a given cannon. */
export function playerSpec(w: Weapon = 'canon'): TankSpec {
  return { ...SPECS.player, ...WEAPON_INFO[w].spec };
}
/** Seconds the room waits for shells still in flight once a mission or a round is decided (nobody may fire meanwhile). */
export const SETTLE_MAX = 1.5;
/** Campaign checkpoints: the host may start at mission 1, 6, 11, 16… once someone on that browser got that far. */
export const CHECKPOINT_EVERY = 5;
export function isCheckpoint(n: number) {
  return Number.isInteger(n) && n >= 1 && n <= 201 && (n - 1) % CHECKPOINT_EVERY === 0;
}

// ------------------------------------------------------------------ storm (iteration 9)
/** Seconds a lightning strike is announced (a crackling ring on the floor) before it falls. */
export const BOLT_WARN = 1.4;
/** Radius of a lightning strike: it destroys tanks, shells and cork, and sets mines off. */
export const BOLT_R = 1.05;
/** Seconds between two strikes (min, max). */
export const BOLT_EVERY: [number, number] = [2.6, 4.6];
/** Seconds the whole table stays lit after a strike: at night the AI sees everyone meanwhile. */
export const BOLT_FLASH = 0.9;

/**
 * Les bulles (iteration 30): the quick-chat phrases a tank can show above its turret, by index.
 * A fixed list (no free text): the players pick one with the keys 1 to 6, the d-pad or the « Bulles » button,
 * and the AI teammates and rivals use them too. The index travels in an 'emote' event; older tabs ignore it.
 */
export const EMOTES = ['Bravo !', 'Merci !', 'Oups !', 'Par ici !', 'Attention !', 'Hé hé !'] as const;
export const EMOTE_BRAVO = 0, EMOTE_MERCI = 1, EMOTE_OUPS = 2, EMOTE_ICI = 3, EMOTE_ATTENTION = 4, EMOTE_HEHE = 5;
/** Seconds a bubble stays up, and the shortest gap between two bubbles of one tank (players and AI alike). */
export const EMOTE_TIME = 2.4;
export const EMOTE_GAP = 1.2;
/** The AI speaks less often than that: at most one line every few seconds each. */
export const EMOTE_BOT_GAP = 4;

// « Le ralenti » (iteration 32): what destroyed a tank, in the 'ko' event (the replay of the decisive moment tells it).
export const KO_SHELL = 0;
export const KO_MINE = 1;
export const KO_BOLT = 2;
export const KO_DRILL = 3;
export const KO_FALL = 4; // « Les ponts » (iteration 33): the bridge gave way under it
export const KO_LOB = 5; // « Le Mortier » (iteration 34): a cannonball fell on it
export const KO_SAND = 6; // « Les dunes » (iteration 36): a mine buried in the sand
export const KO_SNOW = 7; // « La neige » (iteration 42): a mine buried in the snow
export const KO_TRAIN = 8; // « Le Tortillard » (iteration 49): run over by the train
export const KO_GHOST = 9; // « Passe-muraille » (iteration 52): a shell that went through a wall (older tabs read a plain shell)
export const KO_MIRROR = 10; // « Les miroirs » (iteration 57): a shell turned by a mirror (older tabs read a plain shell)
export const KO_PETARD = 12; // « Le pétard » (iteration 61): the firecracker went off on its back (older tabs read a plain shell)
export const KO_MILL = 13; // « Les moulins » (iteration 63): a shell batted away by a windmill's sail (older tabs read a plain shell)
export const KO_BOWL = 15; // « Le Quilleur » (iteration 77): knocked down by its bowling ball (older tabs read a plain shell)
export const KO_BUMP = 14; // « Les champignons » (iteration 69): a shell kicked back by a bumper (older tabs read a plain shell)
export const KO_YOYO = 17; // « Le Yo-yo » (iteration 80): struck by its yo-yo, on the way out or back (n: 1 on the way back; older tabs read a plain shell)
export const KO_DOMINO = 16; // « Les dominos » (iteration 79): crushed by the last domino of a chain (older tabs read a plain shell)
export const KO_CHAIR = 20; // « Les chaises musicales » (iteration 117): no stool when the music stopped (older tabs read a plain shell)
export const KO_BOX = 19; // « Le Farceur » (iteration 108): a surprise box went off under it (older tabs read a mine)
export const KO_PLOW = 18; // « Le Chasse-neige » (iteration 84): knocked over by its charge (older tabs read a plain shell)
export const KO_LEAP = 22; // « Les tremplins » (iteration 125): a shell that leapt off a ramp (older tabs read a plain shell)
export const KO_JUGGLE = 24; // « Le Jongleur » (iteration 128): one of its balls, juggled or thrown (older tabs read a plain shell)
export const KO_PRISM = 23; // « Le Prisme » (iteration 126): one of the three rays of a split shell (older tabs read a plain shell)
export const KO_KEG = 21; // « Les tonneaux » (iteration 118): caught in a powder keg’s burst (older tabs read a plain shell)
export const KO_QUICK = 11; // « Les sables mouvants » (iteration 59): swallowed by the quicksand (older tabs read a plain shell)

// ------------------------------------------------------------------ bridges (iteration 33)
/** Map character of a bridge (it spans a pit: its floor neighbours give its direction). */
export const BRIDGE_CHAR = ':';

// ------------------------------------------------------------------ « Les bonshommes de neige » (iteration 53)
/** Map character of a snowman (two balls of snow, one on top of the other). */
export const SNOWMAN_CHAR = '8';

// ------------------------------------------------------------------ « Les miroirs » (iteration 57)
/** Map characters of the mirrors: a slash and a backslash (written twice in the source strings). */
export const MIRROR_A_CHAR = '/';
export const MIRROR_B_CHAR = '\\';
/** A shell turned by this many mirrors fades out (two facing mirrors would otherwise keep it flying round forever). */
export const MIRROR_MAX = 12;

// ------------------------------------------------------------------ « Les réverbères » (iteration 62)
/** Map character of a street lamp (a post with its globe on top). */
export const LAMP_CHAR = '!';
/** At night, a tank within this distance (tiles, from the lamp's centre) of a lit lamp is seen from anywhere. */
export const LAMP_R = 2.6;
/** Seconds a broken lamp stays dark before it comes back on. */
export const LAMP_OUT = 14;
/** Seconds of flickering (and buzzing) before it does: time to get out of its light. */
export const LAMP_WARN = 1.6;

// ------------------------------------------------------------------ « Les champignons » (iteration 69)
/** Map character of a pinball bumper (a round post: a capital O, not the cork's small o). */
export const BUMPER_CHAR = 'O';
/** Radius of its round body, from the centre of its cell: a shell touching it is thrown back (inflated by the shell's radius). */
export const BUMPER_R = 0.36;
/** Each kick speeds the shell up this much… */
export const BUMPER_KICK = 1.16;
/** …up to this speed (tiles per second; a plain shell flies at 6.2, a rocket at 10.5). */
export const BUMPER_MAX_SPEED = 13;
/** A shell's first kicks are free (no bounce used up); every kick after these costs a bounce, like a wall. */
export const BUMPER_FREE = 3;

// ------------------------------------------------------------------ « Les paratonnerres » (iteration 70)
/** Map character of a lightning rod (a T, like the rod and its crossbar). */
export const ROD_CHAR = 'T';
/** A strike announced within this distance (tiles, from the rod's centre) falls on the rod instead. */
export const ROD_REACH = 3;
/** The current runs through the floor: mines within this distance of the rod's centre go off. */
export const ROD_SHOCK = 2.2;

// ------------------------------------------------------------------ « Les interrupteurs » (iteration 40)
/** Map characters: the switch block, a red gate (raised at the start) and a blue gate (lowered at the start). */
export const SWITCH_CHAR = '%';
export const RED_GATE_CHAR = '[';
export const BLUE_GATE_CHAR = ']';
/** « Les ponts-levis » (iteration 48): a red drawbridge (raised at the start) and a blue one (lowered at the start), over a pit. */
export const RED_LIFT_CHAR = '{';
export const BLUE_LIFT_CHAR = '}';
/** Colours of the gates (red, blue), also the switch's button showing which gates stand. */
export const GATE_COLORS = [0xe8463c, 0x3a7be0];
/** After a flip, the switches ignore shells for this long (a shell rattling on the button flips them only once). */
export const SWITCH_COOLDOWN = 0.6;
/** A mine blast brings down the bridges whose centre is within its radius plus this much. */
export const BRIDGE_REACH = 0.45;
