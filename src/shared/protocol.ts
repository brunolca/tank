import type { Tally } from './bilan';
import type { TankKind, Weapon } from './constants';
import type { DailyTwist } from './daily';
import type { Progress, Ranks } from './skills';
import type { CouncilState, TaupeResult } from './taupe';
import type { NetFlag } from './drapeau';

// 'daily' (the daily challenge) came with iteration 6: older tabs show it like the coop campaign at worst.
// 'taupe' (the hidden mole) came with iteration 8, and its 'council' phase: older tabs show a coop game that pauses.
// 'atelier' (a mission drawn in the workshop) came with iteration 14: older tabs are told to reload anyway (welcome.v).
// 'drapeau' (capture the flag, Bleus against Rouges) came with iteration 24: older tabs are told to reload (welcome.v).
// 'rush' (« La ronde des boss »: the four bosses, then two at once) came with iteration 28: older tabs are told to reload (welcome.v).
// 'caisses' (« La chasse aux caisses »: every crate is a point) came with iteration 37: older tabs are told to reload (welcome.v).
// 'couronne' (« La couronne »: wear the crown the longest) came with iteration 50: older tabs are told to reload (welcome.v).
// 'petard' (« Le pétard »: hand the lit firecracker over before it goes off) came with iteration 61, the same way.
// 'peinture' (« La peinture »: cover the most of the floor in your colour) came with iteration 67, the same way.
// 'ballon' (« Le ballon »: a match, Bleus against Rouges, with a ball and two goals) came with iteration 55, the same way.
// 'flipper' (« Le flipper »: score on the bumpers, the golden one is the jackpot) came with iteration 72, the same way.
// 'rallye' (« Le rallye »: a race through four checkpoints, three laps, shells and mines allowed) came with iteration 82, the same way.
// 'baudruche' (« Les baudruches »: three balloons on every tank, a hit sets one free, catch the loose ones) came with iteration 98, the same way.
// 'billard' (« Le billard »: ten balls racked on a baize table with six pockets, pot them with your shells) came with iteration 106, the same way.
// 'curling' (« Le curling »: three stones per tank on a frozen pond, send them into the house in the middle) came with iteration 109, the same way.
// 'chaises' (« Les chaises musicales »: when the music stops, one stool fewer than tanks, whoever has none is out) came with iteration 117, the same way.
// 'cachecache' (« Le cache-cache »: one tank counts, the others hide in the dark, its lantern hunts them) came with iteration 123, the same way.
// 'puzzle' (« Le puzzle »: the pieces of the table fall one by one, the last tank standing wins) came with iteration 91, the same way.
export type Mode = 'coop' | 'versus' | 'daily' | 'taupe' | 'atelier' | 'drapeau' | 'rush' | 'caisses' | 'couronne' | 'ballon' | 'petard' | 'peinture' | 'flipper' | 'siege' | 'rallye' | 'puzzle' | 'baudruche' | 'billard' | 'curling' | 'chaises' | 'cachecache'; // « Le rallye » (iteration 82) // « Le siège » (iteration 76)
export type Phase = 'lobby' | 'intro' | 'playing' | 'cleared' | 'failed' | 'roundEnd' | 'council' | 'gameover';

export interface PlayerInfo {
  id: string;
  name: string;
  color: number;
  host: boolean;
  connected: boolean;
  score: number;
  weapon?: Weapon; // cannon picked in the lobby (iteration 7)
  bot?: number; // versus rival driven by the AI (iteration 17): its level, index in RIVAL_LEVELS
}

export interface TankInfo {
  id: number;
  kind: TankKind;
  team: number;
  pid?: string;
  name?: string;
  color: number;
  hp?: number; // max hit points, only sent for tanks that take more than one hit (the boss)
  w?: Weapon; // player tanks: the cannon picked in the lobby (canon when omitted; older clients draw a plain cannon)
  sk?: Ranks; // player tanks, coop campaign (iteration 19): skills bought in each branch of the tree
}

export interface Input {
  s: number; // sequence
  mx: number;
  my: number;
  a: number; // turret angle
  f: 0 | 1; // fire
  m: 0 | 1; // mine
  d?: number; // « Le Boomerang » (iteration 89): how far the mouse points (tiles), where a boomerang turns (older tabs omit it)
}

// tank: [id, x, y, body, turret, flags, hp?]  flags: 1 alive, 2 invisible, then BONUS_INFO[*].flag (4 shield, 8 turbo, 16 bounce, 32 fan),
// 64 boss charging a volley (or the Foreur spinning up), 128 boss enraged, 256 enemy has spotted a foe (night), 512 the Foreur is under the table, 16384 « Gros calibre », 32768 frozen (iteration 29). hp only for tanks with several hit points.
// iteration 21, tables with ice only: then [.., hp or null, vx, vy], the speed the tank slides at.
export type NetTank = [number, number, number, number, number, number, (number | null)?, number?, number?];
// bullet: [id, x, y, vx, vy, rocket, ownerTankId]  rocket is a bit field: 1 rocket, 2 « Gros calibre » (iteration 29), 4 a ghost shell of the « Passe-muraille » not yet through its wall (iteration 52), 8 a net of the Pêcheur (iteration 74), 16 a bowling ball of the Quilleur (iteration 77), 32 a yo-yo of the Yo-yo (iteration 80), 64 a boomerang (iteration 89), 128 a sweet of the Piñata (iteration 100)
export type NetBullet = [number, number, number, number, number, number, number];
// mine: [id, x, y, blinking]
export type NetMine = [number, number, number, number] | [number, number, number, number, number] | [number, number, number, number, number, number] | [number, number, number, number, number, number, number] | [number, number, number, number, number, number, number, number] | [number, number, number, number, number, number, number, number, number]; // 9th (iteration 131): 1 for an egg of the Grande Tortue (older tabs see an enemy mine) // 8th (iteration 108): 1 + the crate a surprise box of the Farceur pretends to be // 7th (iteration 52): 1 for a remote mine of the « Détonateur » // 6th (iteration 44): the tank that laid it, for player mines only (the 5th is then 0) // 5th: a seed of the Semeur (iteration 25), 1 + its age in tenths of a second
// bonus crate: [id, x, y, kind (index in BONUS_KINDS), blinking]
export type NetBonus = [number, number, number, number, number] | [number, number, number, number, number, number]; // id x y kind blink [gold: 1, the golden crate of « La chasse aux caisses », iteration 37]

export type GameEvent =
  | ['shot', number, number, number, number, number] // x y ang rocket shooterId
  | ['bounce', number, number]
  | ['pop', number, number]
  | ['boom', number, number, number] // x y tankId
  | ['gulp', number, number, number, number] // x y what tankId: « Les sables mouvants » (iteration 59), 0 a mine swallowed (its owner), 1 a tank half sunk (older clients ignore it)
  | ['ko', number, number, number, number] // victimTankId killerTankId (0: none) cause (KO_*) wallBounces: who did it, right after its 'boom' (« Le ralenti », iteration 32; older clients ignore it)
  | ['mineSet', number, number]
  | ['mineSet', number, number, number] // « Détonateur » (iteration 52): 4th field 1, a remote mine (its own click)
  | ['detonate', number, number, number] // x y ownerId: a remote mine is set off by its owner (iteration 52)
  | ['glint', number, number, number, number] // x y cx cy: « Les miroirs » (iteration 57), a shell was turned by the mirror of that cell (older tabs ignore it)
  | ['mirror', number, number, number] // cx cy tile: on a flip of the switches, that mirror turned a quarter turn (older tabs are told to reload)
  | ['abra', number, number, number] // x y tankId: « L’Illusionniste » (iteration 58) raises its wand (older tabs ignore all three)
  | ['conjure', number, number, number, ...number[]] // x y tankId, then x y of each spot it reappears on (itself on one, a mirage on the others)
  | ['swap', number, number, number, number, number] // x0 y0 x1 y1 tankId: « Le Grand Illusionniste » (iteration 60), hit, swaps places with a mirage (older tabs ignore it)
  | ['poof', number, number, number] | ['poof', number, number, number, number] // x y what [mirageId]: 0 a mirage is dispelled, 1 a shell of stars bursts
  | ['ghost', number, number, number] // x y phase (« Passe-muraille », iteration 52): 0 into a wall, 1 out the other side, 2 faded inside
  | ['mboom', number, number] | ['mboom', number, number, number, number] // x y [radius ownerTankId]: a seed of the Semeur bursts (iteration 25)
  | ['block', number, number] // cx cy: a cork block, or a snowman (iteration 53), is gone
  | ['snowman', number, number, number, number] // cx cy x y: « Les bonshommes de neige » (iteration 53), a shell at (x, y) knocked that snowman's head off (older tabs ignore it)
  | ['sack', number, number, number, number, number, number] // x0 y0 x1 y1 flightSeconds tankId: « Le Meunier » (iteration 64) throws a sack of flour (older tabs ignore it)
  | ['sackhit', number, number, number] // x y shooterId: « Le Grand Moulin » (iteration 65), a shell bursts a sack of flour in the air there (older tabs ignore it)
  | ['flour', number, number, number] // x y what: 0 a sack bursts into a cloud there, 1 a blast blows that cloud away (older tabs ignore it)
  | ['lob', number, number, number, number, number, number] // x0 y0 x1 y1 flightSeconds tankId: « Le Mortier » (iteration 34) lobs a cannonball (older tabs are told to reload)
  | ['land', number, number, number] // x y tankId: it lands and bursts there (radius MORTAR_BLAST)
  | ['lobhit', number, number, number, number, number] // « Le ball-trap » (iteration 96): x y (over the floor) shooterId height lobOwnerId: a shell bursts a cannonball in flight
  | ['hop', number, number, number, number, number, number] // x0 y0 x1 y1 flightSeconds tankId: « La Sauterelle » (iteration 41) leaps (older tabs ignore it)
  | ['hopLand', number, number, number] // x y tankId: it lands there
  | ['toss', number, number, number, number, number, number] // x0 y0 x1 y1 flightSeconds tankId: « L’Artificier » (iteration 71) tosses a lit firecracker (older tabs ignore it, and see a cannonball that never lands)
  | ['cracker', number, number, number, number, number, number] // x y tankId what otherId fuseTenths: 0 it sticks on that tank's back (otherId: the Artificier), 1 handed over by a bump (otherId: from), 3 the fuse is nearly out, 6 it goes off on that tank (otherId: whose blast it is), 7 gone with its carrier, 8 missed, it lies on the floor (tankId 0) (older tabs ignore it)
  | ['crane', number, number, number, number, number] // x y scrapId what otherId: « Le Ferrailleur » (iteration 68), 0 its magnet lifts a mine (otherId: the mine's owner), 1 it sets the mine down there, 2 it is hit and the mine falls and goes off (otherId: who hit it) (older tabs ignore it)
  | ['fix', number, number, number, number, number] // x y mechanicId wreckId seconds: « Le Mécano » (iteration 51) starts work on that wreck (older tabs ignore it)
  | ['fixed', number, number, number, number] // x y tankId mechanicId: the wreck rolls again (older tabs just see it come back)
  | ['rescue', number, number, number, number, number] // x y wreckId what byId: « La relève » (iteration 66), 1 a teammate starts work on that player wreck, 2 it rolls again, 3 the teammate left it (older tabs ignore it and just see the tank come back)
  | ['spot', number, number, number, number] // x y watcherId foeId: « Le Veilleur » (iteration 47) caught that foe in its light (older tabs ignore it)
  | ['flip', number, number, number, number] // cx cy state shooterTankId: « Les interrupteurs » (iteration 40), a shell hit that switch block; state 0: the red gates stand, 1: the blue ones (older tabs are told to reload)
  | ['gate', number, number, number] // cx cy tile: that gate cell rises or sinks, its new tile (Tile.RedUp…Tile.BlueDown)
  | ['hedge', number, number, number, number?, number?] // cx cy what (x y): « Les haies » (iteration 85), what 0: a shell or a blast at (x, y) trims the hedge of that cell, 1: it has grown back, 2: « Le Jardinier » (iteration 86) plants a sapling there, a stump that grows whole soon (older tabs ignore it; iteration 85 tabs take it for a whole hedge, and it is one soon)
  | ['juggle', number, number, number, number] // x y what tankId: « Le Jongleur » (iteration 128), see JUG_TOSSED… in jongleur.ts (older clients ignore it)
  | ['turtle', number, number, number, number] // x y what tankId: « La Tortue » (iteration 130), what 0: it pulls into its shell, 1: it pokes its head out, 2: a blast throws it on its back, 3: it rights itself (older clients ignore it; a shell glancing off its dome is a 'deflect')
  | ['prism', number, number, number, number] // x y tankId n: « Le Prisme » (iteration 126), a shell of that Prisme splits there at its first ricochet, n twins born (older clients ignore it, and just see the twins appear)
  | ['ramp', number, number, number, number, number] // x y what lx ly: « Les tremplins » (iteration 125), what 0: a shell takes off from a ramp at (x, y) and will land at (lx, ly); 1: it lands at (x, y) (older clients ignore it)
  | ['boing', number, number, number, number, number, number] // x y what lx ly tankId: « La Balle magique » (iteration 127), what 0: a rubber ball of tankId springs at (x, y) and will land at (lx, ly); 1: it lands at (x, y); 2: it pops at the end of its last roll (older tabs ignore it)
  | ['keg', number, number, number, number, number] // cx cy what tankId n: « Les tonneaux » (iteration 118), what 0: the keg of that cell is lit (tankId: who lit the chain, n: its rank in it), 1: it bursts (a 'block' event comes with it, and the blast as an 'mboom'); older clients ignore it
  | ['domino', number, number, number, number, number] // cx cy what n shooterTankId: « Les dominos » (iteration 79), what 0 to 3: the domino of that cell falls that way (DOMINO_DIRS; n: its rank in the chain), 4: it stands up again, 5: the last one of a chain of n lands on that cell (older tabs are told to reload)
  | ['beacon', number, number, number, number] // cx cy dir shooterTankId: « Le phare » (iteration 73), a shell turned that lighthouse's lantern round (dir: +1 or −1 now) (older tabs ignore it)
  | ['lamp', number, number, number, number] // cx cy state shooterTankId: « Les réverbères » (iteration 62), 0 that street lamp is broken (by that tank, 0: nobody), 2 it flickers (about to come back), 1 it is lit again (older tabs are told to reload)
  | ['sail', number, number, number, number] // x y mill shooterTankId: « Les moulins » (iteration 63), a sail of that mill (index in the snapshot's R) batted a shell away (older tabs are told to reload)
  | ['bump', number, number, number, number, number] // x y cx cy shooterTankId: « Les champignons » (iteration 69), the bumper of cell (cx, cy) threw a shell back (older tabs ignore it)
  | ['bridge', number, number] // cx cy: « Les ponts » (iteration 33), that bridge cell gives way and becomes a hole (older tabs are told to reload)
  | ['bonus', number, number, number, number] // x y kind tankId (picked up)
  | ['shield', number, number, number] // x y tankId (a shield absorbed a hit)
  | ['crate', number, number, number] // x y kind (a crate drops in)
  | ['hurt', number, number, number, number, number] // x y tankId hpLeft hpMax (a tough tank takes a hit)
  | ['volley', number, number, number] // x y tankId (the boss fires a ring of shells)
  | ['rage', number, number, number] // x y tankId (the boss is down to half health)
  | ['warp', number, number, number, number, number] // x0 y0 x1 y1 tankId (0 for a shell) went through a portal
  | ['ff', number, number, number, number] // x y victimTankId killerTankId: a player destroyed by a player (or by themselves), coop-like modes
  | ['zap', number, number, number] // x y seconds: a lightning strike is announced there (storm, iteration 9)
  | ['bolt', number, number] // x y: the lightning falls (older clients ignore both and just see the damage)
  | ['rodzap', number, number, number] // cx cy seconds: « Les paratonnerres » (iteration 70), a strike is announced on the lightning rod of that cell (older tabs ignore it)
  | ['rodbolt', number, number, number] // cx cy mines: the lightning falls on that rod, setting off that many mines round its foot (older tabs ignore it)
  | ['dig', number, number, number] // x y tankId: the Foreur goes under the table (iteration 11)
  | ['quake', number, number, number, number] // x y seconds tankId: the ground shakes where the Foreur is about to burst out
  | ['erupt', number, number, number] // x y tankId: it bursts out (older clients ignore all three and just see the damage)
  | ['fold', number, number, number, number, number, number] // x y tankId what angle n: « Le Plieur » (iteration 122): 0 it starts folding a plane (n: its prey), 1 it launches it (n: its prey, 0 if none), 2 shot while folding; older clients ignore it
  | ['photo', number, number, number, number, number, number] // x y tankId what angle n: « Le Photographe » (iteration 120): 0 it raises its camera (angle: its cone), 1 the flash (n: tanks dazzled), 2 shot while posing; older clients ignore it
  | ['parrot', number, number, number, number, number] // x y tankId what angle: « Le Perroquet » (iteration 119): 0 it heard a shot (« Coco ! ») and will repeat it that way, 1 it repeats it; older clients ignore it
  | ['pane', number, number, number, number, number] // cx cy tile tankId why: « Le Vitrier » (iteration 116), why 0 it plants a pane (tile: MirrorA or MirrorB), 1 a pane cracks at the end of its time, 2 it shatters with its Vitrier (tile 0: the cell is floor again); older clients ignore it
  | ['gust', number, number, number, number, number] // x y what tankId angle: « Le Souffleur » (iteration 114): 0 it fills its bellows (angle: toward its foe), 1 it blows (angle: its horn), 2 the gust dies down, 4 it is shot with its bellows full or blowing (the gust stops at once), 3 a shell turned round in the gust (at x y, angle: where it flies now; tankId: the Souffleur); older clients ignore it
  | ['bugle', number, number, number, number, number] // x y what tankId n: « Le Clairon » (iteration 111): 0 it raises its bugle (n: the foe it spotted), 1 it sounds the charge (n: tanks under it), 2 it is silenced, the charge stops (n 0); older clients ignore it
  | ['jester', number, number, number, number, number?] // x y what tankId [foeId]: « Le Farceur » (iteration 108): 0 it leaves a surprise box, 1 a foe springs one (foeId), 2 one fizzles out; older clients ignore it
  | ['snowguy', number, number, number, number] // x y what tankId: « Le Bonhomme » (iteration 105): 0 it bursts out of its snowman, 1 it starts packing a new one, 2 it is hidden again; older clients ignore it
  | ['hog', number, number, number, number] // x y what tankId: « Le Hérisson » (iteration 99): 0 it rolls up, 1 it unrolls (bare), 2 it dazes that foe (tankId: the foe), 3 it bounces off a wall, 4 its spines grow back; older clients ignore it
  | ['gsnow', number, number, number, number, number] // x y what tankId n: « Le Grand Bonhomme » (iteration 107): 1 it melts (n 0), 2 it raises its arms (n: balls left), 3 a fan of n snowballs flies; older clients ignore it
  | ['gsnow', number, number, number, number, number, number] // x y 0 tankId ballsLeft angle: a ball tumbles off its top and rolls that way (angle 9: no room, it bursts on the spot)
  | ['gturtle', number, number, number, number, number] // x y what tankId n: « La Grande Tortue » (iteration 131): 0 she stops, « Ponte ! » (n: eggs to come), 1 the eggs drop (n: how many), 2 a shell strikes her bare back (n: hit points left), 3 she falls, 4 an egg hatches (x y: the egg) as she falls; older clients ignore it (her flips are 'turtle' events)
  | ['cuckoo', number, number, number, number, number] // x y what tankId hour: « Le Coucou » (iteration 124): 0 the hour hand ticks on, 1 the bird comes out (a fan, or the twelve strokes, to follow), 2 a fan of shells flies, 3 midnight: the ring, 4 a hit sets the clock back (hour: the new one), 5 it falls; older clients ignore it
  | ['sleigh', number, number, number, number, number?] // x y what tankId [n]: « Le Traîneau » (iteration 115): 0 its bells ring, 1 it sets off on its round, 2 a present tumbles out of its sack, 3 the round is over, 4 a parcel drops (x y: where), 5 its sack bursts (n: parcels fizzled); older clients ignore it
  | ['pinata', number, number, number, number, number] // x y what tankId hpLeft: « La Piñata » (iteration 100): 0 a hit, a spray of sweets bursts out; 1 it bursts for good (its crate drops); older clients ignore it
  | ['skate', number, number, number, number, number?] // x y what tankId [angle]: « La Patineuse » (iteration 97): 0 she starts a pirouette, 1 the star of shells flies (angle: the spoke aimed at her target); older clients ignore it
  | ['scarab', number, number, number, number] // x y what tankId: « Le Scarabée » (iteration 94): 0 digs in, 1 goes under, 2 the sand bulges where it will come out, 3 out
  | ['build', number, number, number] // cx cy tankId: the Maçon lays a cork block on that cell (iteration 12; older tabs are told to reload)
  | ['plank', number, number, number, number, number] // x y tankId pile what: « Les renforts » (iteration 78), in « Le siège »: 3 a plank drops where that enemy fell, 0 that defender picks one up, 1 a full pile raises that turret (x y: its site), 2 it mends the fort (tankId: the fort), 4 a plank rots away (tankId 0); pile: planks in the team's pile now (older tabs ignore it)
  | ['loot', number, number, number] // x y bonusKind: a Pilleur is destroyed and drops a crate of what it stole (iteration 15)
  | ['call', number, number, number, number] // x y tankId strikes: the Grondeur calls the lightning (iteration 18; older clients ignore it, the strikes are plain 'zap')
  | ['rally', number, number, number, number] // x y tankId teammates: « Suis-moi ! », AI teammates come along (iteration 20; older clients ignore it)
  | ['toot', number, number, number] // x y tankId: the Tortillard whistles, setting off or stopping to reverse (iteration 49; older clients ignore it)
  | ['deflect', number, number, number] // x y tankId: a shell bounced off the Rempart's shield (iteration 22; older clients ignore it)
  | ['sow', number, number, number, number] // x y tankId seeds: the Semeur throws its seeds (iteration 25; older clients ignore it, the seeds are plain mines to them)
  | ['catch', number, number, number, number] // x y tankId held: the Aimant's magnet catches a shell (iteration 27; older clients ignore it)
  | ['freeze', number, number, number, number] // x y tankId frozen: someone grabbed the « Gel » crate, n foes freeze (iteration 29; older clients ignore it)
  | ['thaw', number, number, number] // x y tankId: its ice cube melts (iteration 29)
  | ['horn', number, number, number] // x y tankId: « Le Chalutier » (iteration 75) sounds its horn, a fan of nets is coming (older tabs ignore it)
  | ['net', number, number, number, number, number?] // x y tankId pecheurId [1: the Chalutier's trawl, iteration 75]: « Le Pêcheur » (iteration 74), that tank is caught in a net (FLAG_NETTED; older tabs see an ice cube)
  | ['unnet', number, number, number] // x y tankId: it gets out of the net (older tabs ignore it)
  | ['strike', number, number, number, number] // x y tankId n: « Le Quilleur » (iteration 77), its bowling ball rolls into that tank (n: how many it has knocked down so far, 0 when that one held: a shield, the fort's palisade…; older tabs ignore it)
  | ['split', number, number] // x y: a bowling ball stops and rolls apart (older tabs ignore it)
  | ['split', number, number, number] // x y 1: « Le Grand Bonhomme » (iteration 107): a fallen ball of snow bursts (older tabs show a bowling ball rolling apart)
  | ['boomerang', number, number, number, number] // x y tankId what: « Le Boomerang » (iteration 89), 0 that tank's boomerang turns home there, 1 its tank catches it there (older tabs ignore it)
  | ['tonk', number, number] // x y: a shell is spent on a bowling ball, which rolls on (older tabs ignore it)
  | ['yoyo', number, number, number, number] // x y tankId what: « Le Yo-yo » (iteration 80), what 0: that tank's yo-yo turns round on its string, 1: it is back in the barrel, 2: it hooks a bonus crate, 3: a Yo-yo brings its crate home and swallows it (iteration 81; older tabs ignore it)
  | ['plow', number, number, number, number, number] // x y tankId angle what: « Le Chasse-neige » (iteration 84), what 0: it revs up, its lane down `angle`; 1: it charges; 2: it hits a wall, dazed; 3: it brakes; 4: it comes to (older tabs ignore it)
  | ['shear', number, number, number, number] // cx cy tankId what: « Le Jardinier » (iteration 86), what 0: its shears open on the hedge of that cell, 1: clic clac, trimmed ('hedge' events come with it), 2: it dropped them (older tabs ignore it)
  | ['gnaw', number, number, number, number] // cx cy tankId what: « Le Castor » (iteration 83), what 0: its teeth go into that cork block, 1: the block is gnawed away (a 'block' event comes with it), 2: it stopped before the end (older tabs ignore it)
  | ['plane', number, number, number, number] // x y tankId what: « L’Avion en papier » (iteration 121), a paper plane of tankId, what 0: lands by itself there, 1: crumples on a wall, 2 (iteration 122): it picked up a crate there for its pilot (older tabs ignore it; tabs of iteration 121 draw a crumple)
  | ['bubble', number, number, number, number, number?] // x y tankId what [blowerId]: « Le Lance-bulles » (iteration 112), what 0: that tank is swallowed by a bubble of blowerId (FLAG_BUBBLE with FLAG_FROZEN; older tabs see an ice cube), 1: a bubble of tankId bursts in the air there, 2: that tank's bubble bursts by itself (free), 3: a second bubble pops that tank (older tabs ignore it)
  | ['marble', number, number, number] // x y tankId: « Le Tromblon » (iteration 103), a marble rolls to a stop and pops (older tabs ignore it)
  | ['repel', number, number, number] // x y tankId: « L’Aimant de poche » (iteration 104), that tank's field bends a foe's shell away (older tabs ignore it)
  | ['brolly', number, number, number] // x y tankId: « Le Parapluie » (iteration 110), a shell bounces off the canopy of tankId's umbrella (older tabs ignore it)
  | ['gift', number, number, number, number, number] // x y tankId kindA kindB: « Le Cadeau » (iteration 113), tankId tears a gift open, two bonuses (indices in BONUS_KINDS) pop out (older tabs ignore it)
  | ['snag', number, number, number] // x y angle: a net snags on a wall (or is torn) and drops there (older tabs ignore it)
  | ['unload', number, number, number, number] // x y tankId shells: the Aimant throws back the shells it caught (iteration 27; older clients ignore it)
  | ['emote', number, number, number, number] // x y tankId line: « Les bulles » (iteration 30), a quick-chat bubble (index in EMOTES) above that tank; older clients ignore it
  | ['hunt', number, number, number, number, number] // x y tankId points total: « La chasse aux caisses » (iteration 37), a crate picked up (points 1 or 3), dropped by a destroyed tank (-1), or the golden crate drops (tankId 0)
  | ['balloon', number, number, number, number, number, number] // x y tankId what balloons other: « Les baudruches » (iteration 98), a balloon escapes from that tank (what 0; balloons left; other: who hit it, 0 if nobody), or the tank catches a loose one (what 1; balloons now; other: the tank it escaped from), or one of its balloons deflates and flies off (what 2; balloons left), or the balloons start to deflate (what 3, tank 0) (older tabs ignore it)
  | ['ice', number, number, number] // cx cy stage: « La glace qui craque » (iteration 101), a slab of ice cracks (1), creaks under the tracks (2) or breaks into a hole of icy water (3) (older tabs ignore it)
  | ['piece', number, number] // piece what: « Le puzzle » (iteration 91), that piece of the table comes loose and wobbles (what 0), or falls, its cells become pits (1) (older tabs ignore it)
  | ['race', number, number, number, number, number] // x y tankId what passed: « Le rallye » (iteration 82), a checkpoint passed (what 0), a lap (1), the finish line (2); passed: checkpoints so far (older tabs ignore it)
  | ['cue', number, number, number, number, number] // x y what a b: « Le billard » (iteration 106), 0 a shell strikes a ball (a: shooter, b: ball kind), 1 two balls knock (a: tenths of tiles/s), 2 a ball drops into a pocket (a: tank credited, 0 nobody; b: ball kind), 3 off a cushion (a: tenths of tiles/s), 4 a blast throws it, 5 « Le curling » (iteration 109): a stone comes to rest in the house (a: its owner, b: points) (older tabs ignore it)
  | ['pinball', number, number, number, number, number] // x y tankId points what: « Le flipper » (iteration 72), 0 a bumper, 1 the jackpot, 2 a tank destroyed (older tabs ignore it)
  | ['splat', number, number, number, number] // x y tankId what: « La peinture » (iteration 67), a splash of that tank's colour, 0 a ricochet, 1 a mine, 2 a tank it destroyed (older tabs ignore it)
  | ['hide', number, number, number, number, number] // x y what a b: « Le cache-cache » (iteration 123), see HIDE_START… in cachecache.ts (older tabs ignore it)
  | ['chair', number, number, number, number, number] // x y what a b: « Les chaises musicales » (iteration 117), see CHAIR_STOPPED… in chaises.ts (older tabs ignore it)
  | ['petard', number, number, number, number, number] // x y tankId what fromId: « Le pétard » (iteration 61), 0 lit on that tank, 1 handed over by bumping, 2 by a shell, 4 by a ricochet (or a mirror), 3 a few seconds of fuse left, 5 that tank is dazed (fromId: who hit it), 6 it went off on that tank (fromId: who handed it over last)
  | ['crown', number, number, number, number] // x y tankId what: « La couronne » (iteration 50), 0 put on, 1 dropped (its wearer was hit), 2 flown back to its cushion (tankId 0), 3 a reign of CROWN_HOLD seconds (the round is won), 4 five seconds of reign left
  | ['top', number, number, number, number] // x y what tankId: « Les toupies » (iteration 87), 0 a shell kicks a top (tankId: the shooter), 1 a top dazes that tank, 2 a top clacks against a wall or another top, 3 that tank's stars fade, 4 « Le Lanceur » (iteration 88): a launched top ran down and falls over (tankId: the top's id) (older tabs ignore it)
  | ['launch', number, number, number, number, number] // x y tankId angle what: « Le Lanceur » (iteration 88), 0 it pulls the cord (a top will fly down `angle` from (x, y)), 1 the top flies, 2 it had no room and drops back in its cradle (older tabs ignore it)
  | ['ball', number, number, number, number, number] // x y what a b: « Le ballon » (iteration 55), 0 a shell kicks it (a: shooter), 1 a goal (a: the team that scores, b: the tank that touched it last), 2 back to the kick-off spot (a b: where), 3 it bounces off a wall (a: tenths of tiles/s), 4 a blast throws it (a: whose)
  | ['flag', number, number, number, number, number]; // x y flagTeam tankId what: « Drapeaux » (iteration 24), 0 grabbed, 1 dropped, 2 sent home (tankId 0: by itself), 3 brought home (a capture), 4 a tank is back at its base, 5 thirty seconds left

/** A mission drawn in the workshop (iteration 14): 17 rows of 22 map characters. */
export interface AtelierMap { name: string; map: string[]; night?: boolean; storm?: boolean; wind?: boolean; fog?: boolean } // wind: iteration 23, it blows to the right; fog: iteration 26

/** One finished run on the daily board. */
export interface BoardEntry {
  team: { name: string; color: number }[];
  cleared: number; // stages cleared (DAILY_STAGES = the whole challenge)
  ticks: number; // simulation ticks spent fighting (30 per second)
  lives: number; // lives left at the end
}

/** The board of one day: best runs first (most stages, then fastest). */
export interface BoardDay {
  day: number;
  twist: DailyTwist;
  entries: BoardEntry[];
  total: number; // runs recorded that day
  rank?: number; // rank of the run just submitted (1 = best)
}

/** Daily challenge progress, sent with the level and phase messages. */
export interface DailyState {
  day: number;
  twist: DailyTwist;
  stage: number;
  stages: number;
  ticks: number; // fighting time so far
}

/** « La ronde des boss » in progress (iteration 28), sent with the level and phase messages. */
export interface RushState {
  week: number; // weeks since 1970, from Monday (see rush.ts): the order of the bosses and the board
  stage: number;
  stages: number;
  ticks: number; // fighting time so far
  splits: number[]; // fighting time of each stage cleared
  bosses: string[]; // the boss kinds of the stage (two for the finale)
}

export interface Results {
  mode: Mode;
  mission?: number;
  daily?: { state: DailyState; cleared: number; board?: BoardDay };
  taupe?: TaupeResult & { cleared: number; stages: number };
  rush?: { state: RushState; cleared: number; board?: BoardDay }; // « La ronde des boss » (iteration 28): the weekly board
  atelier?: { name: string; won: boolean }; // workshop mission (iteration 14)
  siege?: { held: number; boss: number }; // « Le siège » (iteration 76): waves pushed back before the fort fell, bosses among them
  drapeau?: { teams: [number, number]; winner: number }; // « Drapeaux » (iteration 24): rounds won by each team, the winning team (1 or 2); « Le ballon » (iteration 55) too, in goals
  // ff: teammates destroyed (coop-like modes, iteration 8)
  // g: galons earned in the coop campaign (iteration 19)
  // team: « Drapeaux », 1 Bleus or 2 Rouges; caps: flags they brought home
  players: { id: string; name: string; color: number; kills: Partial<Record<TankKind, number>>; deaths: number; score: number; ff?: number; bot?: number; g?: number; team?: number; caps?: number; crates?: number; crown?: number; passes?: number; paint?: number; flip?: number; rally?: number; pots?: number; seats?: number; finds?: number }[]; // finds: « Le cache-cache » (iteration 123), hiders found over the game; // seats: « Les chaises musicales » (iteration 117), stools kept over the game; // pots: « Le billard » (iteration 106), balls potted over the game; // rally: « Le rallye » (iteration 82), checkpoints passed over the game; // flip: « Le flipper » (iteration 72), the best score in a round; // paint: « La peinture » (iteration 67), the best share of the floor covered in a round (%); // passes: « Le pétard » (iteration 61), firecrackers handed over; // crown: « La couronne » (iteration 50), seconds of reign over the game; crates: « La chasse aux caisses » (iteration 37), crates picked up over the game
  winner?: string;
}

export type ServerMsg =
  | { t: 'welcome'; id: string; room: string; v?: number } // v: the server's iteration (iteration 10), so an old tab knows to reload
  | { t: 'lobby'; players: PlayerInfo[]; mode: Mode; phase: Phase; from?: number; atelier?: AtelierMap } // from: mission the coop campaign starts at; atelier: the host's workshop mission
  | {
      t: 'level';
      mode: Mode;
      mission: number;
      name: string;
      tiles: number[];
      tanks: TankInfo[];
      lives: number;
      tick: number;
      night?: 1; // night mission (older clients just play it in daylight)
      storm?: 1; // storm: lightning strikes (iteration 9; older clients see tanks blow up without the lightning)
      wind?: number; // wind (iteration 23): where it mainly blows (radians); the gust of the moment follows from the tick (see wind.ts). Older clients just see the shells curve
      blizzard?: 1; // « Le blizzard » (iteration 54): squalls of snow, a function of the tick (see blizzard.ts); older tabs just see the enemies lose sight of them
      fog?: number; // fog (iteration 26): the seed of the drifting banks of mist (see fog.ts); older clients just see the enemies hesitate
      belts?: number[]; // conveyor belts, one code per cell (iteration 16; older tabs are told to reload, at worst they see tanks glide)
      daily?: DailyState;
      rush?: RushState; // « La ronde des boss » (iteration 28)
      bases?: number[]; // « Drapeaux » (iteration 24): x1 y1 x2 y2, the bases of the Bleus (team 1) and the Rouges (team 2)
      cracks?: number[]; // « La glace qui craque » (iteration 101): the cracked slabs, flat [cell, stage…] (older tabs ignore it)
      puzzle?: number; // « Le puzzle » (iteration 91): how the pieces fall this round (see puzzleStyle)
      gates?: number[]; // « Le rallye » (iteration 82): x y of the four checkpoints, clockwise from the top left
      crown?: number[]; // « La couronne » (iteration 50): x y of the crown's cushion
      ball?: 1; // « Le ballon » (iteration 55): there is a ball and two goals on the table
      fort?: number; // « Le siège » (iteration 76): the fort's hit points at the start of the wave (its maximum is in its TankInfo)
      rail?: number[]; // « Le Tortillard » (iteration 49): the loop of rails, flat closed [x, y…] (older tabs see the train glide on bare floor)
    }
  | {
      t: 'phase'; phase: Phase; mission: number; lives: number; enemies: number; text?: string; results?: Results; scores?: Record<string, number>; daily?: DailyState; rush?: RushState;
      council?: CouncilState; // mole mode: the vote after each mission
      stages?: number; // mole mode: number of stages
      prog?: Record<string, Progress>; // coop campaign (iteration 19): experience, galons and skills of each player
      training?: string[]; // coop campaign, end of a mission: players still choosing their skills
      teams?: [number, number]; // « Drapeaux » (iteration 24): rounds won by the Bleus and the Rouges
      win?: number; // « Drapeaux », end of a round: the team that took it (0: a draw)
      left?: number; // « Drapeaux » (and the hunt, and « La couronne »): seconds left in the round (the clock runs on each side while it is played)
      tally?: Tally; // « Le bilan » (iteration 45), end of a coop-like mission: the count and the three stars (older tabs ignore it)
    }
  | { t: 'role'; mole: boolean } // mole mode: sent privately to each player
  // D: « L’Illusionniste » (iteration 58), its mirages, flat [id, ownerTankId, x, y, body, turret…] (older tabs ignore it)
  | { t: 'snap'; k: number; a: number; D?: number[]; T: NetTank[]; B: NetBullet[]; M: NetMine[]; E: GameEvent[]; P?: NetBonus[]; F?: NetFlag[]; I?: number[]; L?: number[][]; H?: number[]; N?: string; C?: number[]; O?: number[]; Y?: number[]; Q?: number[]; R?: number[]; U?: number[]; V?: number[]; S?: number[]; G?: string; Z?: number[]; K?: number[]; W?: number[]; J?: number[]; X?: number[]; A?: number[]; Ch?: number[]; Hc?: number[] } // Hc: « Le cache-cache » (iteration 123), see encodeHide (older tabs ignore it); // Ch: « Les chaises musicales » (iteration 117), see encodeChairs (older tabs ignore it); // A: « Le billard » (iteration 106), [balls, then id, x, y, kind of each, then pairs (tankId, points)] (older tabs ignore it); // X: « Les baudruches » (iteration 98), the loose balloons, flat [id, x, y, tank it escaped from, tenths left…] (older tabs ignore it); // Y: « Les toupies » (iteration 87), the spinning tops, flat [id, x, y, 1 kicked or 0…] (older tabs ignore it); // J: « Le rallye » (iteration 82), [tankId, checkpoints passed, next checkpoint…] (older tabs ignore it); // W: « Les renforts » (iteration 78), in « Le siège », [planks in the pile, planks per turret, then id, x, y, tenths left of each plank on the table…] (older tabs ignore it); // K: « Le phare » (iteration 73), the angle of each lighthouse's beam, in the order of their cells (older tabs ignore it); // Z: « Le flipper » (iteration 72), [golden bumper cell, tankId, points…] (older tabs ignore it); // G: « La peinture » (iteration 67), the paint on the floor, one character per cell ('0' bare, '0' + tank id), only when it changed (older tabs ignore it); S: « La relève » (iteration 66), the player wrecks waiting for help, flat [tankId, percent of the work done…] (older tabs ignore it); // U: « Le Meunier » (iteration 64), the clouds of flour, flat [x, y, radius…]; V: its sacks in the air, flat [id, x0, y0, x1, y1, seconds in the air, flight time…] (older tabs ignore both); R: « Les moulins » (iteration 63), the angle of the first sail of each windmill, in the order of their cells; Q: « Le pétard » (iteration 61), [holder, tenths of fuse left, tenths the fuse had, then pairs (tankId, handovers)]; // O: « Le ballon » (iteration 55), the ball [x, y, vx, vy]; C: « La couronne » (iteration 50), [x, y, holder, state (0 cushion, 1 worn, 2 dropped), tenths before it flies home, then pairs (tankId, tenths of reign)]; N: « La neige » (iteration 42), the packed snow trails, one bit per cell in hexadecimal (older tabs ignore it); H: « La chasse aux caisses » (iteration 37), flat pairs [tankId, crates this round]; L: the Mortier's cannonballs in the air (iteration 34), [id, x0, y0, x1, y1, seconds in the air, flight time]; F: the flags (iteration 24); I: the Givré's frost (iteration 31), flat pairs [cell, tenths of a second before it melts]
  | { t: 'pong'; c: number }
  | { t: 'error'; msg: string };

export type ClientMsg =
  | { t: 'hello'; name: string; color: number }
  | { t: 'mode'; mode: Mode }
  | { t: 'arm'; w: Weapon } // pick a cannon (iteration 7, applies from the next mission)
  | { t: 'from'; n: number } // host: start the campaign at a checkpoint (1, 6, 11…)
  | { t: 'atelier'; name: string; map: string[]; night?: boolean; storm?: boolean; wind?: boolean; fog?: boolean } // host: the workshop mission to play (iteration 14; also switches to that mode)
  | { t: 'rival'; op: 'add' | 'del' | 'lvl'; id?: string } // host, versus lobby: add an AI rival, remove one, or change its level (iteration 17)
  | { t: 'order' } // coop campaign (iteration 20): « Suis-moi ! », the AI teammates come to the sender's tank
  | { t: 'skill'; b: number } // coop campaign (iteration 19): buy the next rank of branch b (0 to 2), or -1 « ready » at the end of a mission
  | { t: 'vote'; who: string } // mole mode, during a council: the pid accused ('' = nobody)
  | { t: 'emote'; n: number } // « Les bulles » (iteration 30): show line n of EMOTES above my tank
  | { t: 'start' }
  | { t: 'stop' } // host: back to the lobby; once the game is over and its results are out, anyone (iteration 30)
  | { t: 'again' } // host, once the game is over (iteration 30): « Rejouer », the same mode again
  | { t: 'in'; i: Input[] }
  | { t: 'ping'; c: number };
