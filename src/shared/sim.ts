import { FORT_GRACE, FORT_MEND, PLANK_BOSS, PLANK_LIFE, PLANK_LOOK, PLANK_REACH, PLANKS_PER_TURRET, SIEGE_RESPAWN, type Plank } from './siege';
import {
  BELT_DIRS, BELT_SPEED, SWITCH_COOLDOWN, gateFlipped, gateUp, isGate, isDrawbridge, isSwitchable, reverseBelts, ICE, SAND, SAND_SPOT, FROST_LIFE, FROST_REACH, FROST_THAW, BOLT_EVERY, BOLT_FLASH, DRILL_BLAST, DRILL_DIG_EVERY, DRILL_DIG_WARN, DRILL_RING_SHOTS, DRILL_RISE_WARN, DRILL_UNDER_MAX, DRILL_UNDER_SPEED, FLAG_BURROW, MASON_EVERY, MASON_FIRST, MASON_MAX, MASON_REACH, BOLT_R, BOLT_WARN, BONUS_INFO, BONUS_KINDS, BONUS_LIFE, BONUS_R, BOSS_VOLLEY_EVERY, BOSS_VOLLEY_SHOTS, BOSS_VOLLEY_WARN, MILL_VOLLEY_EVERY, MILL_VOLLEY_SPEED, MILL_VOLLEY_WARN, BULLET_R, BULLET_SPEED, BonusKind, DT,
  FAN_SPREAD, FLAG_CRACKER, FLAG_ALERT, FLAG_CHARGING, FLAG_RAGE, H, NIGHT_REVEAL, NIGHT_SIGHT, MINE_BLAST, PORTAL_MAX_R, RAMPART_ARC, MINE_FUSE, MINE_R, MINE_TRIGGER_R, ROCKET_SPEED, SPECS, STEEL_STRIPPED, SUBSTEPS, TANK_R, THIEF_CRATE_RUSH, THIEF_REACH, TURBO_MULT,
  TankKind, TankSpec, THUNDER_EVERY, THUNDER_MAX, THUNDER_PER_FOE, THUNDER_WARN, SEED_BLAST, SEED_BLINK, SEED_FLIGHT, SEED_RIPEN, SOWER_EVERY, SOWER_MAX, SOWER_SEEDS, SOWER_WARN, FLAG_MAGNET, FLAG_FROZEN, FREEZE_BOSS, FREEZE_TIME, SHELL_HEAVY, SHELL_GHOST, GHOST_DEPTH, REMOTE_FUSE, REMOTE_LIFE, MAGNET_FAN_MAX, MAGNET_FAN_STEP, MAGNET_HELD_SHIFT, MAGNET_HOLD, MAGNET_OFF, MAGNET_ON, MAGNET_PULL, MAGNET_R, MAGNET_WARN, Tile, TUNNEL_SIGHT, isBossKind, EMOTES, EMOTE_GAP, EMOTE_BOT_GAP, EMOTE_BRAVO, EMOTE_MERCI, EMOTE_OUPS, EMOTE_ICI, EMOTE_ATTENTION, EMOTE_HEHE, KO_BOLT, KO_DRILL, KO_FALL, KO_LOB, KO_MINE, KO_SAND, KO_SNOW, KO_SHELL, KO_GHOST, KO_MILL, KO_MIRROR, KO_BUMP, KO_BOWL, KO_DOMINO, KO_YOYO, ROD_REACH, ROD_SHOCK, BUMPER_FREE, BUMPER_KICK, BUMPER_MAX_SPEED, BUMPER_R, KO_QUICK, KO_PETARD, KO_CHAIR, QUICK, QUICK_MINE, QUICK_RISE, QUICK_SINK, SNOW, PACKED, SNOW_REFILL, MORTAR_BLAST, MORTAR_EVERY, MORTAR_FIRST, MORTAR_FLIGHT, MORTAR_FLIGHT_PER, MORTAR_LEAD, MORTAR_MAX, MORTAR_MIN, MORTAR_SPREAD, MORTAR_WARN, BOMBARD_BEHIND, BOMBARD_EVERY, BOMBARD_FLIGHT, BOMBARD_GAP, BOMBARD_LATER, BOMBARD_ROW, BOMBARD_STEP, BOMBARD_WARN, BRIDGE_REACH, HOP_EVERY, HOP_FIRST, HOP_FLIGHT, HOP_FLIGHT_PER, HOP_MAX, HOP_MIN, HOP_WARN, FLAG_AIR, FLAG_SPOT, FLAG_REPAIR, FLAG_PATCHED, MECA_COOL, MECA_FIX, MECA_REACH, MECA_SAFE, WATCH_FLIP, WATCH_HALF, WATCH_LOCK, WATCH_LOSE, WATCH_RANGE, WATCH_REVEAL, WATCH_SWEEP, WATCH_TRACK, TRAIN_ACCEL, TRAIN_ARC, TRAIN_GAP, TRAIN_LOOK, TRAIN_RAM_SPEED, TRAIN_REVERSE_EVERY, TRAIN_REVERSE_FIRST, TRAIN_SPEED, TRAIN_STOP, WAGON_CLOSE, WAGON_GAP, KO_TRAIN, KO_PLOW, KO_BOX, KO_KEG, KO_LEAP, KO_PRISM, KO_JUGGLE, W, Weapon, MIRROR_MAX, isFragile, isLamp, LAMP_OUT, LAMP_R, LAMP_WARN, isMirror, isPortal, isSnowman, isSolidTank, isTunnel, playerSpec,
} from './constants';
import { bend, gustAt, windAt } from './wind';
import { batShell, GRAND_MILL_R, GRAND_MILL_SPIN, grandMill, millSpeed, millW, newMills, sailAt, sailOnFlight, wrapAngle, type Mill } from './moulin';
import { fogDensity, fogHides, stormBanks, type FogBank } from './fog';
import { FLOUR_BLOWN, FLOUR_CAP, FLOUR_DRIFT, FLOUR_EVERY, FLOUR_FIRST, FLOUR_LIFE, FLOUR_R, FLOUR_REACH, FLOUR_WARN, cloudRadius, sackAt, sackFlight, SACK_HIT, SACK_SAFE, type FlourCloud, type FlourSack } from './farine';
import { BLIZZARD_PUSH, BLIZZARD_REFILL, blizzardHides, whiteoutAt } from './blizzard';
import { CTF_CAPTURE, CTF_GRAB, CTF_RESPAWN, CTF_RETURN, CTF_ROUND, CTF_SAFE, type CtfFlag, type NetFlag } from './drapeau';
import { HUNT_GOLD, HUNT_GOLD_AT, HUNT_RESPAWN, HUNT_ROUND, type HuntState } from './caisses';
import { CONJ_DECOYS, CONJ_EVERY, CONJ_FIRST, CONJ_LIFE, CONJ_MAX, CONJ_MIN, CONJ_RANGE, CONJ_WARN, POOF_DECOY, POOF_SHELL, MAGUS_DECOYS, MAGUS_EVERY, MAGUS_FIRST, MAGUS_GAP, MAGUS_LIFE, MAGUS_MAX, MAGUS_MIN, MAGUS_RANGE, MAGUS_WARN, type ConjureState, type Decoy } from './mirage';
import { PAINT_BURST, PAINT_NET, PAINT_RESPAWN, PAINT_SPLASH, encodePaint, paintable, type PaintState } from './peinture';
import { FLIP_KILL, FLIP_RESPAWN, encodeFlip, flipPoints, nextGold, type FlipState } from './flipper';
import { RALLY_GATES, RALLY_PASS, RALLY_RESPAWN, RALLY_TOTAL, encodeRally, nearestGate, rallyNext, type RallyState } from './rallye';
import { HIDE_CATCH, HIDE_DAZE, HIDE_FOUND_DAZE, HIDE_HALF, HIDE_NEAR, HIDE_RANGE, HIDE_SAFE_T, HIDE_SEEK, HIDE_ALL, HIDE_DOUSED, HIDE_FOUND, HIDE_SAFE_EV, HIDE_SPOTTED, HIDE_START, HIDE_TICK, encodeHide, type HideState } from './cachecache';
import { type Chair, CHAIR_DAZE, CHAIR_HOLD, CHAIR_KNOCK, CHAIR_KNOCKED, CHAIR_LEFT, CHAIR_NOBODY, CHAIR_OUT, CHAIR_PLAY, CHAIR_REPLAY, CHAIR_SAFE, CHAIR_SAT, CHAIR_SIT, CHAIR_STOP, CHAIR_STOPPED, encodeChairs, musicLength, pickChairs, type ChairState } from './chaises';
import { PETARD_BLAST, PETARD_COOL, PETARD_DAZE, PETARD_RELIGHT, PETARD_SAFE, PETARD_SPEED, PETARD_TOUCH, PETARD_WARN, fuseLength, type PetardState } from './petard';
import { CROWN_COOL, CROWN_GRAB, CROWN_HOLD, CROWN_RESPAWN, CROWN_RETURN, CROWN_WARN, type CrownState } from './couronne';
import { BALL_BLAST, BALL_BOUNCE, BALL_CAMBER, BALL_SLOPE, BALL_DRAG, BALL_ICE_DRAG, BALL_IDLE, BALL_KICK, BALL_MAX, BALL_PUSH, BALL_R, BALL_RESPAWN, GOAL_BOTTOM, GOAL_TOP, KICKOFF, goalAt, goalOf, ownGoal, type BallState } from './ballon';
import { angDiff, beltStep, floorSpeed, glideStep, onIce, onQuick, onSand, onSnow, bulletBlocked, castRicochet, castWindy, bumperHit, kickOff, mirrorHit, mirrorTurn, moveCircle, resolveCircle, rotateToward, segCircle, tileAt, warpTarget } from './physics';
import type { GameEvent, Input, NetBonus, NetBullet, NetMine, NetTank, TankInfo } from './protocol';
import { SCRAP_CARRY, SCRAP_DROP, SCRAP_FALL, SCRAP_GRAB, SCRAP_LOOK, SCRAP_REST, SCRAP_STEPS, type CraneState } from './ferraille';
import { ART_EVERY, ART_FIRST, ART_HOME, ART_FLIGHT, ART_FLIGHT_PER, ART_LEAD, ART_MAX, ART_MIN, ART_WARN, CRACKER_BLAST, CRACKER_COOL, CRACKER_FLOOR, CRACKER_FLOOR_BLAST, CRACKER_FUSE, CRACKER_STICK, CRACKER_TOUCH, CRACKER_WARN, type ArtState, type CrackerState } from './artificier';
import { FLAG_NETTED, NET_EVERY, NET_FIRST, NET_R, NET_SPEED, NET_TIME, SHELL_NET, type FishState } from './peche';
import { SWEEP_EVERY, SWEEP_MAX, SWEEP_PAST, TRAWL_EVERY, TRAWL_FAN, TRAWL_HALF, TRAWL_NETS, TRAWL_SLIP, TRAWL_TIME, TRAWL_WARN, trawlDist, trawlStern, trawlTail, type TrawlState } from './chalut';
import { HEDGE_REGROW, HEDGE_SIGHT, cellOf, inHedge } from './haie';
import { BALLOON_DEFLATE, BALLOON_GRAB, BALLOON_GRACE, BALLOON_KICK, BALLOON_LIFE, BALLOON_MAX, BALLOON_OWN, BALLOON_RISE, BALLOON_SUDDEN, balloonLow, driftBalloon, encodeBalloons, type BalloonState } from './baudruche';
import { CURL_DRAG, CURL_FRICTION, CURL_KICK, CURL_REACH, CURL_RESPAWN, CURL_TALLY, HOUSE_X, HOUSE_Y, curlTally, stonePoints } from './curling';
import { BILLARD_RESPAWN, BILLE_BLAST, BILLE_BOUNCE, BILLE_CLACK, BILLE_DRAG, BILLE_KICK, BILLE_MAX, BILLE_PUSH, BILLE_R, POCKET_PULL, billePoints, encodeBillard, type BillardState } from './billard';
import { PUZZLE_WARN, pieceAt, pieceCells, pieceEmpty, puzzleGap, type PuzzleState } from './puzzle';
import { KEG_BLAST, KEG_CHAIN, KEG_FUSE, KEG_REACH } from './tonneau';
import { DOMINO_DIRS, DOMINO_FALL, DOMINO_RESET, blastDir, circleInBox, crushBox, dominoDir } from './domino';
import { BEACON_COOL, BEACON_REVEAL, BEACON_SPIN, inBeam, newBeacons, type Beacon } from './phare';
import { FLAG_DIZZY, TOP_NET_FAST, TOP_NET_TIRED, TOP_BLAST, TOP_CALM, TOP_DAZE, TOP_FAST, TOP_KNOCK, TOP_MAX, TOP_R, TOP_SAFE, TOP_SPEED, TOP_WOBBLE, TOP_WOBBLE_ANG, topStart, type Top } from './toupie';
import { LOB_GUN, OBUS_FAN, OBUS_FLIGHT, OBUS_MAX, OBUS_MIN, obusSpot } from './obusier';
import { BOOM_HOME, BOOM_LIFE, BOOM_MAX, BOOM_SAFE, SHELL_BOOM, boomThrow, type BoomState } from './boomerang';
import { ROO_MIN, ROO_REST, ROO_STEP, ROO_TRIES, type RooArc, type RooState } from './kangourou';
import { GP_MINE_FUSE, GP_CRATE_EVERY, GP_EVERY, GP_FIRST, GP_HIT, GP_LAST_CRATES, GP_MAX_SWEETS, GP_PERIOD, GP_RING, GP_SWING, GP_TURN, GP_WARN, freeReach, swingAt } from './grandepinata';
import { PLANE_LIFE, PLANE_SPEED, SHELL_PLANE, planeTurn, planeWant } from './avion';
import { BALL_FIRST, BALL_HOPS, BALL_RETRY, BALL_SPEED, SHELL_BALL, ballGap } from './balle';
import { FOLD_CUT, FOLD_EVERY, FOLD_FIRST, FOLD_LAUNCH, FOLD_LIFE, FOLD_MAX, FOLD_SIGHT, FOLD_SPEED, FOLD_START, FOLD_TURN, FOLD_WARN, SHELL_FOLD, newFold, type FoldState } from './plieur';
import { BUBBLE_BOUNCES, BUBBLE_LIFE, BUBBLE_R, BUBBLE_SPEED, BUBBLE_TRAP, FLAG_BUBBLE, SHELL_BUBBLE, bubbleSway } from './bulles';
import { MARBLE_DRAG, MARBLE_LIFE, MARBLE_REACH, MARBLE_SPEED, SHELL_MARBLE, marbleAngles } from './tromblon';
import { PIN_BURST, PIN_CANDY, PIN_CANDY_SPEED, PIN_FRIEND, PIN_FRIEND_RANGE, PIN_LIGHTER, SHELL_CANDY, sprayAngles } from './pinata';
import { CK_FAN, CK_HOUR, CK_RING, CK_WARN, CK_WARN_MIDNIGHT, newClock, nextHour, rewind, strikes, type ClockState } from './coucou';
import { FLAG_SLED, SL_DASH, SL_DROP, SL_EVERY, SL_FIRST, SL_GAP, SL_MAX, SL_RUN, SL_SHY, SL_TURN, SL_WARN, sleighHeading, type SleighState } from './traineau';
import { GB_EVERY, GB_FAN, GB_FIRST, GB_LIGHTER, GB_MAX_SNOW, GB_ROLL_SPEED, GB_SNOW_SPEED, GB_WARN, SHELL_SNOW, ballsFor, snowFanAngles, type GrandSnowState } from './grandbonhomme';
import { PHOTO_CUT, PHOTO_DAZE, PHOTO_EVERY, PHOTO_FLASH, PHOTO_FIRST, PHOTO_POSE, PHOTO_REVEAL, PHOTO_SAFE, PHOTO_SIGHT, PHOTO_TRACK, PHOTO_WARN, PHOTO_WIND, inFlash, newPhoto, type PhotoState } from './photographe';
import { PARROT_DELAY, PARROT_EAR, PARROT_ECHO, PARROT_HEARD, PARROT_QUEUE, PARROT_REST, PARROT_STALE, newParrot, type ParrotState } from './perroquet';
import { PANE_AIM, PANE_BROKEN, PANE_EVERY, PANE_FIRST, PANE_LIFE, PANE_MAX, PANE_NEAR, PANE_OLD, PANE_REACH, PANE_RETRY, PANE_SET, PANE_SIGHT, newGlazier, type GlazierState } from './vitrier';
import { BLOW_ACC, BLOW_CRATE, BLOW_EVERY, BLOW_FIRST, BLOW_MINE, BLOW_PUSH, BLOW_SIGHT, BLOW_TIME, BLOW_TRACK, BLOW_WARN, FLAG_BLOW, blowAt, blowShell, type BlowState } from './souffleur';
import { BUGLE_EVERY, BUGLE_FIRST, BUGLE_RALLY, BUGLE_SIGHT, BUGLE_WARN, RALLY_FIRE, RALLY_REACT, RALLY_SPEED, type BugleState, type ChargeState } from './clairon';
import { BOX_ARM, BOX_EVERY, BOX_FIRST, BOX_GAP, BOX_LIFE, BOX_LOOKS, BOX_MAX, BOX_R, BOX_SHY, BOX_SPRING, type JesterState } from './farceur';
import { BH_AMBUSH, BH_BUILD, BH_CALM, BH_OUT, BH_SET, BH_WAKE, type SnowguyState } from './bonhomme';
import { HOG_BRAKE, HOG_CURL, HOG_DAZE, HOG_KNOCK, HOG_REGROW, HOG_ROLL, bounceHeading, type HogState } from './herisson';
import { SKATE_EVERY, SKATE_FIRST, SKATE_FRIEND, SKATE_FRIEND_RANGE, SKATE_GRIP, SKATE_REACH, SKATE_SPIN, SKATE_STAR_SPEED, starAngles, type SkateState } from './patineuse';
import { SCARAB_AMBUSH, SCARAB_DIVE, SCARAB_EVERY, SCARAB_FIRST, SCARAB_NEAR, SCARAB_RINGS, SCARAB_RISE, SCARAB_SPEED, SCARAB_UNDER, type ScarabState } from './scarabee';
import { CRATE_PULL_R, CRATE_PULL_SPEED, REPEL_R, REPEL_TURN, repellable } from './aimant';
import { giftContents } from './cadeau';
import { UMBRELLA_ARC, UMBRELLA_BOUNCE, UMBRELLA_MAX_SPEED, UMBRELLA_SPEED } from './parapluie';
import { SHELL_YOYO, YOYO_HOOK, YOYO_LIFE, YOYO_R, YOYO_REACH, YOYO_SPEED, type YoyoState } from './yoyo';
import { FLAG_DAZED, FLAG_PLOW, PLOW_ARC, PLOW_CLEAR, PLOW_DAZE, PLOW_EVERY, PLOW_FIRST, PLOW_LOCK, PLOW_MIN_LANE, PLOW_RUN, PLOW_SPEED, PLOW_WARN, plowLane, plowStops, type PlowState } from './chasse';
import { BEAVER_GNAW, BEAVER_REACH, BEAVER_REST, type GnawState } from './castor';
import { BREAK_AT, CREAK_AT, HEAVY_HULL, ICE_BROKEN, ICE_CRACKED, ICE_CREAKING, crackReach } from './craque';
import { SPIN_STAGGER, SPIN_ALL, SPIN_DAZE, SPIN_EVERY, SPIN_FAN, SPIN_FIRST, SPIN_OWN, SPIN_SAFE, SPIN_WARN, fanAngles } from './manege';
import { LAUNCH_ALL, LAUNCH_EVERY, LAUNCH_FIRST, LAUNCH_OWN, LAUNCH_SAFE, LAUNCH_WARN, TOP_LIFE, TOP_RELAUNCH, TOP_SLOW, TOP_TIRED, type LaunchState } from './lanceur';
import { GARDEN_EVERY, GARDEN_FIRST, GARDEN_MAX, GARDEN_SPROUT, SHEAR_COOL, SHEAR_REACH, SHEAR_TIME, type GardenState } from './jardinier';
import { BOWL_BOUNCES, BOWL_EVERY, BOWL_FIRST, BOWL_R, BOWL_SPEED, SHELL_BOWL, type BowlState } from './quille';
import { RESCUE_BOOST, RESCUE_COOL, RESCUE_DECAY, RESCUE_REACH, RESCUE_SAFE, RESCUE_STEPS, RESCUE_TIME } from './releve';
import { FLAK_GUARD, FLAK_REACH, LOB_HIT, LOB_LOW, flakAim, lobFloor, lobHeight } from './balltrap';
import { LEAP_LEN, LEAP_MAX, LEAP_SHIFT, SHELL_LEAP, leapBlocked, leapLanding } from './tremplin';
import { PRISM_RAY, PRISM_WHOLE, SHELL_PRISM, SHELL_PRISM_RAY, prismTwins } from './prisme';
import { GT_CLUTCH, GT_SIT, GT_EVERY, GT_FIRST, GT_FLIP, GT_MAX_EGGS, GT_WARN, eggSpot, strikesBack, type GrandTurtleState } from './grandetortue';
import { FLAG_FLIPPED, FLAG_SHELLED, TURTLE_FLIP, TURTLE_HIDE, TURTLE_MARGIN, TURTLE_READY, shellComing, type TurtleState } from './tortue';
import { JUG_BONUS_FIRST, JUG_BONUS_TOSS, JUG_CAUGHT, JUG_DROP, JUG_FIRST, JUG_MAX, JUG_ORBIT, JUG_SPEED, JUG_SPIN, JUG_THROW, JUG_THROWN, JUG_TOSS, JUG_TOSSED, JUG_UP, JUG_WAIT, JUG_WINDOW, SHELL_JUGGLE, SHELL_JUG_UP, jugAngle } from './jongleur';
import { BIG_BLAST, LONG_BUFFS, RESHIELD_SECONDS, totalRanks, trainSpec, type Ranks } from './skills';

/** Radius of a seed of the Semeur on the table (what a shell must touch to set it off). */
export const SEED_R = 0.34;

/** « Le Jongleur » (iteration 128): ph, the angle of the first place of its circle; slots, the ball in each place (bullet id, 0: none); toss, seconds before it tosses the next one up; want, seconds left to throw a ball (it waits for one to come round in front of its barrel); volley, shared by all its balls (they never collide with one another). */
export interface JugState { ph: number; slots: number[]; toss: number; want: number; aim?: number; volley: number; caught: number; thrown: number; bonus?: boolean } // bonus: « La Jonglerie » (iteration 129), a player's crate (it never throws, the gun fires as usual) // aim: the line of the throw it waits to make

export interface Tank {
  id: number;
  kind: TankKind;
  team: number;
  pid?: string;
  name?: string;
  color: number;
  x: number;
  y: number;
  body: number;
  turret: number;
  alive: boolean;
  fireCd: number;
  mineCd: number;
  spec: TankSpec;
  ai?: AIState;
  buffs: Buffs;
  r: number; // hull radius
  hp: number;
  maxHp: number;
  boss?: BossState;
  reveal: number; // night: seconds left during which the last muzzle flash gives this tank away
  alert: boolean; // AI: a foe is in sight right now
  weapon?: Weapon; // player tanks: the cannon picked in the lobby (canon when omitted)
  build?: MasonState; // the Maçon (iteration 12)
  gnaw?: GnawState; // « Le Castor » (iteration 83): the cork block it gnaws
  garden?: GardenState; // « Le Jardinier » (iteration 86): its saplings and its shears
  plow?: PlowState; // « Le Chasse-neige » (iteration 84): its charges
  loot?: BonusKind; // the Pilleur (iteration 15): the last bonus it stole, dropped when it is destroyed
  ranks?: Ranks; // player tanks in the coop campaign (iteration 19): skills bought with galons
  quip?: number; // « Les bulles » (iteration 30): the tick of its last bubble
  follow?: { id: number; t: number }; // an AI teammate answering « Suis-moi ! » (iteration 20): the leader's tank id, seconds left
  reshield?: number; // « Bouclier qui revient »: seconds until the broken shield grows back
  vx: number; // speed the tank carries (tiles/s), only used on tables with ice (iteration 21)
  vy: number;
  slid?: boolean; // drove this tick (tables with ice): if not, it still slides on
  sink?: number; // « Les sables mouvants » (iteration 59): seconds sunk into the quicksand (QUICK_SINK: swallowed)
  sinkWarned?: boolean; // the « glub » of a tank half sunk went out
  mag?: MagnetState; // the Aimant (iteration 27)
  chill?: number; // « Gel » (iteration 29): seconds left frozen in an ice cube
  mortar?: MortarState; // the Mortier (iteration 34)
  hop?: HopState; // « La Sauterelle » (iteration 41)
  watch?: WatchState; // « Le Veilleur » (iteration 47)
  fix?: FixState; // « Le Mécano » (iteration 51)
  patched?: boolean; // put back together by a Mécano (iteration 51): it cannot be repaired a second time
  diedAt?: number; // enemies: the tick it was destroyed (the Mécano lets the wreck cool down first)
  fixable?: boolean; // enemies: its wreck can be repaired (not fallen into a pit, not a boss, not patched already)
  rail?: RailState; // « Le Tortillard » (iteration 49): the locomotive
  car?: CarState; // and each of its wagons
  conj?: ConjureState; // « L’Illusionniste » (iteration 58)
  flour?: FlourState; // « Le Meunier » (iteration 64)
  crane?: CraneState; // « Le Ferrailleur » (iteration 68)
  art?: ArtState; // « L’Artificier » (iteration 71)
  fish?: FishState; // « Le Pêcheur » (iteration 74)
  bowl?: BowlState; // « Le Quilleur » (iteration 77)
  launch?: LaunchState; // « Le Lanceur » (iteration 88)
  roo?: RooState; // « Le Kangourou » (iteration 90)
  scarab?: ScarabState; // « Le Scarabée » (iteration 94)
  skate?: SkateState; // « La Patineuse » (iteration 97)
  hog?: HogState; // « Le Hérisson » (iteration 99)
  turtle?: TurtleState; // « La Tortue » (iteration 130); the Grande Tortue has one too (only its flip is used)
  gt?: GrandTurtleState; // « La Grande Tortue » (iteration 131): her clutches laid
  snowy?: SnowguyState; // « Le Bonhomme » (iteration 105)
  jest?: JesterState; // « Le Farceur » (iteration 108): its next surprise box
  bugle?: BugleState; // « Le Clairon » (iteration 111): its next call, or the bugle raised
  rally?: ChargeState; // « Le Clairon » (iteration 111): this tank is under the charge (faster everything)
  parrot?: ParrotState; // « Le Perroquet » (iteration 119): the shots it is about to repeat
  jug?: JugState; // « Le Jongleur » (iteration 128): the balls over its head
  fold?: FoldState; // « Le Plieur » (iteration 122): its next paper plane, or the one it is folding
  photo?: PhotoState; // « Le Photographe » (iteration 120): its next picture, or the pose
  flashSafe?: number; // « Le Photographe » (iteration 120): the tick until which no flash can dazzle this tank again
  glaze?: GlazierState; // « Le Vitrier » (iteration 116): its panes on the table, its next one, the shot it lines up
  blow?: BlowState; // « Le Souffleur » (iteration 114): its next gust, its bellows filling, or the gust on
  gsnow?: GrandSnowState; // « Le Grand Bonhomme » (iteration 107): its balls of snow still stacked up
  clock?: ClockState; // « Le Coucou » (iteration 124): the hour its clock shows, the next tick
  sled?: SleighState; // « Le Traîneau » (iteration 115): its round, and the presents already out of its sack
  swing?: SwingState; // « La Grande Piñata » (iteration 102): hung from a rope, it swings like a pendulum
  aimD?: number; // « Le Boomerang » (iteration 89): how far its player aims (tiles, from the mouse), where its boomerang turns
  netted?: boolean; // caught in a Pêcheur's net (with chill: the seconds left in it)
  bubbled?: boolean; // « Le Lance-bulles » (iteration 112): floating in a soap bubble (with chill: the seconds left in it)
  dizzy?: boolean; // « Les toupies » (iteration 87): knocked by a spinning top (with chill: the seconds it sees stars)
  trawl?: TrawlState; // « Le Chalutier » (iteration 75): the far end of its trawl, its sweeps
  slip?: number; // seconds before the Chalutier's trawl can catch this tank again
  cracker?: CrackerState; // a lit firecracker of the Artificier on this tank's back (iteration 71)
  lit?: boolean; // « Le phare » (iteration 73): in a lighthouse's beam this tick
  rescue?: number; // « La relève » (iteration 66): a player's wreck waiting for help, seconds of work done on it
  helped?: boolean; // a teammate stands by that wreck right now
  rescued?: boolean; // put back on its tracks once this mission already (no second time)
}

/** « Le Meunier » (iteration 64): seconds until its next sack, the moment it holds the sack up, where it throws it and for whom. */
export interface FlourState { t: number; warn: number; x: number; y: number; ally: number }

/**
 * The Tortillard's locomotive (iteration 49): where it is along the rails (`s`, arc length), the way it is heading
 * (1 forward, -1 backing up), its speed now (signed), and seconds until it stops to reverse.
 */
export interface RailState {
  s: number;
  dir: number;
  v: number;
  next: number;
}

/** A wagon: the locomotive it is hooked to, its rank behind it, and its rail distance behind the locomotive now. */
export interface CarState {
  loco: number;
  k: number;
  off: number;
}

/** A closed loop of rails: its points, the arc length at each point, and the whole length. */
export interface Rail {
  pts: number[];
  cum: number[];
  len: number;
}

/**
 * The Mécano (iteration 51): the wreck it is heading for or working on (tank id, 0: none), seconds of work done on it,
 * and seconds until it looks around for wrecks again.
 */
export interface FixState {
  wreck: number;
  t: number;
  look: number;
}

/**
 * The Veilleur: which way its beam sweeps (1 or -1) and when it may turn back, the foe caught in its light (0: none),
 * seconds before it fires at it (`lock`), and how long that foe has been out of the light (`lost`).
 */
export interface WatchState {
  dir: number;
  flipT: number;
  foe: number;
  lock: number;
  lost: number;
}

/**
 * The Sauterelle: seconds until it looks for its next leap, the crouch before it (warn > 0), and the leap itself:
 * `air` seconds into a `dur`-second flight from (x0, y0) to (x1, y1), or -1 on the ground. `foe`: who it leaps at.
 */
export interface HopState {
  t: number;
  warn: number;
  air: number;
  dur: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  foe: number;
}

/** The Mortier: seconds until its next cannonball, the aiming moment before it fires, and where it will land. */
export interface MortarState {
  t: number;
  warn: number; // > 0 while it holds still, barrel raised
  x: number;
  y: number;
}

/**
 * A cannonball of the Mortier (iteration 34), lobbed over everything: it flies from (x0, y0) to (x1, y1) in `dur`
 * seconds (shells, walls and tanks pass under it) and bursts where it lands.
 */
export interface Lob {
  id: number;
  owner: number;
  team: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  t: number;
  dur: number;
  cracker?: boolean; // « L’Artificier » (iteration 71): a lit firecracker, not a cannonball (it sticks on the tank it lands on)
  foe?: number; // the tank a firecracker was thrown at: its landing spot drifts after it (ART_HOME)
  gun?: boolean; // « L’Obusier » (iteration 95): a player's cannonball (its tank's cannon, not a Mortier's)
  shot?: boolean; // « Le ball-trap » (iteration 96): shot down in flight, it never lands
}

/** The Aimant: whether its field is on, seconds left in that phase, and the shells it caught. */
export interface MagnetState {
  on: boolean;
  t: number;
  held: number;
}

/** The Maçon: when it lays its next block, and the cells of the blocks it laid. */
export interface MasonState {
  t: number;
  cells: number[];
}

/** « La Grande Piñata » (iteration 102): its anchor, the amplitude, phase and plane of its swing, and the hits it took. */
export interface SwingState {
  ax: number;
  ay: number;
  a: number;
  ph: number;
  th: number;
  lost: number;
}

/** The boss: a radial volley every few seconds (announced by a glow), and a rage mode at half health. */
export interface BossState {
  volleyT: number;
  warn: number; // > 0 while the warning glow is on
  spin: number;
  rage: boolean;
  // the Foreur (iteration 11): 0 on the surface, 1 spinning up, 2 under the table, 3 about to burst out
  dig: number;
  digT: number; // seconds left in the current dig phase (or until the next dive, on the surface)
  tx: number; // under the table: where it is heading
  ty: number;
}

/** Active bonuses: shield is a single-use flag, the others are seconds left. */
export interface Buffs {
  shield: boolean;
  bounce: number;
  turbo: number;
  fan: number;
  heavy?: number; // « Gros calibre » (iteration 29)
  ghost?: number; // « Passe-muraille » (iteration 52)
  remote?: number; // « Détonateur » (iteration 52)
  yoyo?: number; // « Le yo-yo de poche » (iteration 81)
  magnet?: number; // « L’Aimant de poche » (iteration 104)
  umbrella?: number; // « Le Parapluie » (iteration 110)
  juggle?: number; // « La Jonglerie » (iteration 129)
  invuln: number; // grace period right after a shield breaks
}

export interface Bonus {
  id: number;
  kind: BonusKind;
  x: number;
  y: number;
  t: number;
  dead: boolean;
  gold?: boolean; // « La chasse aux caisses » (iteration 37): the golden crate, worth three (it never expires)
  hook?: number; // « Le yo-yo de poche » (iteration 81): the yo-yo carrying it home (its bullet id)
}

export interface Bullet {
  id: number;
  owner: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  bounces: number;
  rocket: boolean;
  dead: boolean;
  volley?: number; // shells fired together (fan shot) never collide with one another
  cork?: boolean; // « Brise-liège » (iteration 19): the shell blows up the cork it hits instead of bouncing off it
  heavy?: boolean; // « Gros calibre » (iteration 29): it goes through cork (blowing it up) and smashes the lighter shells it meets
  kicks?: number; // « Les champignons » (iteration 69): bumpers that threw it back (the first BUMPER_FREE are free; the replay tells « Boing ! »)
  glints?: number; // « Les miroirs » (iteration 57): mirrors it was turned by (the replay tells « Par le miroir ! »)
  hits?: number; // « Le ralenti » (iteration 32): walls it bounced off so far (the replay tells « Ricochet ×2 ! »)
  ghost?: number; // « Passe-muraille » (iteration 52): 1 the next wall it meets lets it through, 2 inside that wall right now
  depth?: number; // how far it has flown inside the wall
  leap?: number; // « Les tremplins » (iteration 125): in the air, how far it has flown since it took off
  leapLen?: number; // how far that leap goes (where it lands)
  rc?: number; // the cell it was in last step (it takes off when it rolls onto a new ramp cell; -1 right after landing)
  leapt?: boolean; // it leapt off a ramp (the slow motion says « Par le tremplin ! »)
  through?: boolean; // it went into a wall (the slow motion says « À travers le mur ! »)
  batted?: boolean; // « Les moulins » (iteration 63): a sail of a windmill batted it away (the slow motion says so)
  mirage?: boolean; // « L’Illusionniste » (iteration 58): fired by a mirage, it bursts into harmless stars on whatever it hits
  net?: boolean; // « Le Pêcheur » (iteration 74): a net, it catches the first foe it meets instead of destroying it
  bowl?: boolean; // « Le Quilleur » (iteration 77): a bowling ball, wide and slow, it knocks down every foe in its way
  struck?: number[]; // the tanks that ball already knocked into (each one counts once)
  yoyo?: YoyoState; // « Le Yo-yo » (iteration 80): a yo-yo on its string, out and back
  boom?: BoomState; // « Le Boomerang » (iteration 89): it swings out and comes home
  snow?: boolean; // « Le Grand Bonhomme » (iteration 107): a snowball (a plain shell, drawn white), or with bowl a fallen ball of snow
  candy?: boolean; // « La Piñata » (iteration 100): a wrapped sweet out of a Piñata (a plain slow shell, drawn as a sweet)
  repelled?: boolean; // « L’Aimant de poche » (iteration 104): a field bent it (announced once, counted once)
  bubble?: number; // « Le Lance-bulles » (iteration 112): a soap bubble, seconds since it was blown (it bursts at BUBBLE_LIFE)
  plane?: number; // « L’Avion en papier » (iteration 121): a paper plane, seconds since it was launched (it lands at PLANE_LIFE)
  prey?: number; // and the foe a plane launched by the computer chases (tank id)
  jug?: number; // « Le Jongleur » (iteration 128): JUG_UP, a ball juggled over its tank's head (in place jslot of the circle); JUG_THROWN, a thrown one
  jslot?: number;
  prism?: number; // « Le Prisme » (iteration 126): PRISM_WHOLE, a beam that splits in three at its first ricochet; PRISM_RAY, one of the three rays
  fold?: boolean; // « Le Plieur » (iteration 122): one of its orange planes (slower, turns less, chases its prey round corners, lands at FOLD_LIFE)
  gust?: number; // « Le Souffleur » (iteration 114): its speed when a gust first caught it (the gust never makes it faster)
  ball?: number; // « La Balle magique » (iteration 127): a rubber ball, the ground it still rolls before its next hop (tiles)
  ballHops?: number; // and the hops it has left (none: it pops at the end of this roll)
  roll?: number; // « Le Tromblon » (iteration 103): a marble, seconds since it left the barrel (it slows down, then stops and pops); its volley shares `struck`
}

/** A lightning strike announced on the floor (storm missions): it falls when t reaches BOLT_WARN. */
export interface Bolt {
  x: number;
  y: number;
  t: number;
  rod?: number; // « Les paratonnerres » (iteration 70): the cell of the lightning rod it falls on (harmless but for the mines round its foot)
}

export interface Mine {
  id: number;
  owner: number;
  team: number;
  x: number;
  y: number;
  t: number;
  fuse: number;
  dead: boolean;
  blast?: number; // radius of its blast (MINE_BLAST when omitted; « Grand souffle » makes it wider)
  seed?: number; // a seed of the Semeur (iteration 25): seconds until it bursts on its own (no tank sets it off)
  by?: number; // tank whose shell set it off (directly or through a chain of blasts): the blast is theirs
  remote?: boolean; // « Détonateur » (iteration 52): no tank sets it off by rolling over it, its owner does (mine key)
  box?: number; // « Le Farceur » (iteration 108): a surprise box dressed up as that bonus crate (index in BONUS_KINDS): a foe touching it springs it
  gulp?: number; // « Les sables mouvants » (iteration 59): seconds spent in quicksand (QUICK_MINE: swallowed, harmlessly)
  egg?: boolean; // « La Grande Tortue » (iteration 131): one of her eggs (a plain mine, drawn as an egg)
  keg?: number; // « Les tonneaux » (iteration 118): not a mine, the burst of a powder keg (its rank in the chain); never in this.mines
}

interface AIState {
  think: number;
  aim: number;
  aimValid: boolean;
  /** « Les bonshommes de neige » (iteration 53): no shot at a foe, but a snowman stands in the way: knock it down. */
  snow?: boolean;
  /** « Le ballon » (iteration 55): the angle of a shot that sends the ball toward the right goal (undefined: none). */
  kick?: number;
  /** « Le curling » (iteration 109): the exact spot behind its stone (it drives straight there when close, and holds it). */
  spot?: [number, number];
  /** « Le ballon »: driving through the ball on purpose (its cells are not avoided). */
  dribble?: boolean;
  wanderAim: number;
  wanderT: number;
  path: number[];
  pathT: number;
  dodgeX: number;
  dodgeY: number;
  dodgeT: number;
  stuckT: number;
  lastX: number;
  lastY: number;
  mineCd: number;
  hesitate: number;
  locked: boolean;
  prefDist: number;
  goal?: number; // a cell to drive to (the demo sends tanks through portals), forgotten after a portal jump
  seenX: number; // night: where a foe was last seen, remembered for seenT seconds
  seenY: number;
  seenT: number;
  prowlX: number; // night: a spot to prowl to when nobody is in sight
  prowlY: number;
  prowlT: number;
  escape?: number; // direction to leave a mine just laid (iteration 13)
  seed?: Mine; // AI-driven players (iteration 25): a seed of the Semeur worth a shot, right next to it
  arc?: RooArc; // « Le Kangourou » (iteration 90): the curved throw it found
  flak?: { aim: number; ready: boolean }; // « Le ball-trap » (iteration 96): the shot that meets a cannonball about to fall on a friend (ready: fire now)
  pin?: number; // « Le flipper » (iteration 72): the angle of a shot at the golden bumper (a glancing one, never back at itself)
  rescue?: number; // « La relève » (iteration 66): the teammate's wreck it is heading for (tank id, 0: none)
  rescueLook?: number; // seconds before it looks around for wrecks again
}

type Pt = { x: number; y: number };

/** « La Tortue » (iteration 130): the blasts that throw it on its back while it hides in its shell (instead of blowing it up). */
const TURTLE_BLASTS = [KO_MINE, KO_BOLT, KO_LOB, KO_SAND, KO_SNOW, KO_KEG, KO_BOX, KO_PETARD, KO_DRILL];
/** Is the whole shell at (x, y) over the table (not over its frame)? */
const inTable = (x: number, y: number) => x - BULLET_R >= 0 && y - BULLET_R >= 0 && x + BULLET_R < W && y + BULLET_R < H;

const PREF_DIST: Partial<Record<TankKind, number>> = {
  prism: 6, folder: 6, photographer: 5, parrot: 5, glazier: 5, ash: 6, marine: 7, yellow: 5, pink: 5, violet: 4, white: 4.5, black: 3.5, steel: 6, mason: 4.5, thief: 3.5, rampart: 3, magnet: 4.5, frost: 3, mortar: 7, bombard: 6, hopper: 4.5, mechanic: 6.5, spectre: 5.5, miller: 6, conjurer: 5, windmill: 4.5, fisher: 4.5, bowler: 6, yoyo: 4.5, beaver: 4.5, gardener: 4.5, launcher: 5, kangaroo: 5, scarab: 4.5, skater: 4.5, hedgehog: 4.5, turtle: 4.5, bonhomme: 4, pinata: 5.5, spinner: 5,
};

export type KillCb = (victim: Tank, killer: Tank | undefined) => void;
/** « Le Mécano » (iteration 51): a wreck was put back on its tracks (the room forgets it was destroyed). */
export type ReviveCb = (t: Tank, by: Tank) => void;

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Does this tank fire ghost shells right now: a « Passe-muraille » crate (iteration 52), or « Le Spectre » (iteration 56), always? */
export const ghostGun = (t: Tank) => !!t.buffs.ghost || t.kind === 'spectre';
/** Its gun throws a yo-yo, not shells: the Yo-yo, and a player with the « Yo-yo » bonus (iteration 81). */
export const yoyoGun = (t: Tank) => t.kind === 'yoyo' || (t.kind === 'player' && !!t.buffs.yoyo);
/** The Foreur under the table: out of reach of shells, mines, lightning and other tanks. */
/** Out of reach: the Foreur under the table, or the Sauterelle in the air (iteration 41), or the Scarabée under the table (iteration 94). Nothing touches it, it touches nothing. */
export const under = (t: Tank) => (!!t.boss && t.boss.dig >= 2) || (!!t.hop && t.hop.air >= 0) || (!!t.scarab && t.scarab.phase >= 2);
/** « Suis-moi ! » (iteration 20): how long AI teammates stick to the player who called them, and how close they come. */
export const RALLY_SECONDS = 9;
export const RALLY_NEAR = 2.6;

/** Shared by the server simulation and client-side prediction. */
export function driveStep(tiles: ArrayLike<number>, x: number, y: number, body: number, mx: number, my: number, speed: number, dt: number, r = TANK_R): [number, number, number] {
  const len = Math.hypot(mx, my);
  if (len < 0.05) return [x, y, body];
  if (len > 1) { mx /= len; my /= len; }
  const target = Math.atan2(my, mx);
  // tanks can drive forwards or backwards: rotate toward the closest of the two
  const alt = target + Math.PI;
  const goal = Math.abs(angDiff(body, target)) <= Math.abs(angDiff(body, alt)) ? target : alt;
  body = rotateToward(body, goal, 11 * dt);
  const sp = speed * dt;
  const px = x, py = y;
  [x, y] = moveCircle(tiles, x, y, mx * sp, my * sp, r);
  if (r <= PORTAL_MAX_R) {
    const w = warpTarget(tiles, px, py, x, y);
    if (w) [x, y] = w;
  }
  return [x, y, body];
}

/** Turn the hull toward the stick (forwards or backwards, whichever is closer), as driveStep does. */
function turnBody(body: number, mx: number, my: number, dt: number) {
  const target = Math.atan2(my, mx);
  const alt = target + Math.PI;
  const goal = Math.abs(angDiff(body, target)) <= Math.abs(angDiff(body, alt)) ? target : alt;
  return rotateToward(body, goal, 11 * dt);
}

/**
 * One drive step on a table with ice (iteration 21): off the ice, the usual driveStep, and the tank remembers the
 * speed it drove at; on the ice, the hull still turns toward the stick but the tank slides (glideStep).
 * Shared by the server and the client prediction. Returns [x, y, body, vx, vy].
 */
export function slideDrive(
  tiles: ArrayLike<number>, floor: ArrayLike<number>, x: number, y: number, body: number, vx: number, vy: number,
  mx: number, my: number, speed: number, dt: number, r = TANK_R,
): [number, number, number, number, number] {
  let len = Math.hypot(mx, my);
  if (len > 1) { mx /= len; my /= len; len = 1; }
  if (!onIce(floor, x, y)) {
    if (len < 0.05) return [x, y, body, 0, 0];
    const [nx, ny, nb] = driveStep(tiles, x, y, body, mx, my, speed, dt, r);
    const ddx = nx - x, ddy = ny - y;
    if (ddx * ddx + ddy * ddy > 1) return [nx, ny, nb, mx * speed, my * speed]; // through a portal
    return [nx, ny, nb, ddx / dt, ddy / dt];
  }
  if (len >= 0.05) body = turnBody(body, mx, my, dt);
  const want = len < 0.05 ? 0 : speed;
  const [nx, ny, nvx, nvy] = glideStep(tiles, x, y, vx, vy, mx * want, my * want, dt, r);
  return [nx, ny, body, nvx, nvy];
}

export class Game {
  tiles: number[];
  tanks: Tank[] = [];
  bullets: Bullet[] = [];
  mines: Mine[] = [];
  events: GameEvent[] = [];
  bonuses: Bonus[] = [];
  /** Bonus crates: off by default, the room (and the demo) switch them on. */
  bonusOn = false;
  bonusNext = 8;
  bonusEvery: [number, number] = [13, 19];
  bonusCap = 2;
  /** Only these kinds fall (a mission may choose its crates, iteration 52); every kind when undefined. */
  bonusKinds?: readonly BonusKind[];
  /** Night mission: the AI only sees foes close by, or those whose muzzle flash just lit up. */
  night = false;
  /** Extra bounces for every player shell (the « Ricochets fous » daily twist). */
  playerBounces = 0;
  /** Storm: lightning strikes fall on the table every few seconds (announced first). The room stops new ones once a mission is decided. */
  storm = false;
  stormNext = 3.5 + Math.random() * 1.5;
  bolts: Bolt[] = [];
  /** « Le Mortier » (iteration 34): cannonballs in the air. */
  lobs: Lob[] = [];
  /** « Le Meunier » (iteration 64): sacks of flour in the air, and the clouds of flour hanging over the table (see farine.ts). */
  sacks: FlourSack[] = [];
  clouds: FlourCloud[] = [];
  /** Seconds left of the last lightning flash: the whole table is lit (the AI sees everyone, even at night). */
  flash = 0;
  /** Conveyor belts (iteration 16): one code per cell (0 none, 1 right, 2 left, 3 up, 4 down), empty when the map has none. */
  belts: number[] = [];
  /** Some floor cells are sand (iteration 36): tanks drive slower on them, mines laid there are buried. */
  sand = false;
  /**
   * A mine buried in the sand (iteration 36) is hidden from the AI of the other side until its fuse is lit (or it is
   * right under their nose): they drive straight into the trap. Seeds of the Semeur are never buried.
   */
  hiddenMine(m: Mine, t: Tank): boolean {
    if (m.remote && m.team !== t.team && m.fuse < 0) return true; // « Détonateur » (iteration 52): it never blinks, foes drive over it unawares
    return (this.sand || this.snowy) && m.team !== t.team && m.fuse < 0 && m.seed === undefined && this.buried(m) && Math.hypot(m.x - t.x, m.y - t.y) > SAND_SPOT + t.r;
  }
  /** Is this mine buried, in the sand (iteration 36) or under the snow (iteration 42, deep or packed: the snowfall covers it)? */
  private buried(m: Mine): boolean {
    if (m.box !== undefined) return false; // a surprise box sits on top of the sand and the snow, like a crate
    return (this.sand && onSand(this.belts, m.x, m.y)) || (this.snowy && onSnow(this.belts, m.x, m.y));
  }
  /** Some floor cells are snow (iteration 42): deep snow slows the tanks down, their tracks pack it into trails at full speed. */
  snowy = false;
  /** « Les sables mouvants » (iteration 59): some floor cells are quicksand (slow, drawing in, swallowing tanks that linger and mines). */
  quick = false;
  /** « La neige » (iteration 42): packed snow cells (cell index → seconds before the snowfall covers them again). */
  packed = new Map<number, number>();
  /** The cell each tank's centre was in (iteration 42): when it moves on, the cell it left is packed. */
  private snowAt = new Map<number, number>();
  /** Some floor cells are ice (iteration 21): tanks keep their momentum on them. */
  ice = false;
  /**
   * « Le Givré » (iteration 31): cells of frost it left behind (cell index → seconds before they melt). They are ice
   * cells of `belts` while they last (only on bare floor with no belt or ice of its own), so every rule of the ice holds.
   */
  frost = new Map<number, number>();
  /** « La glace qui craque » (iteration 101): the cracked slabs of the map's ice, and the weight (seconds) they bore so far. */
  cracks = new Map<number, number>();
  /** The map has ice of its own (the Givré's frost never cracks). */
  thinIce = false;
  /** Wind (iteration 23): where it mainly blows (radians), undefined on a calm table. It bends the shells in flight. */
  wind?: number;
  /** The pull of the wind this tick (tiles/s²), see windAt. */
  gust: [number, number] = [0, 0];
  /** Fog (iteration 26): the seed of the banks of mist drifting over the table, undefined on a clear one. */
  fog?: number;
  /** Where the banks of mist are this tick (see fogBanks). */
  fogNow: FogBank[] = [];
  /** « Le blizzard » (iteration 54): squalls of snow sweep this (windy) table now and then, see blizzard.ts. */
  blizzard = false;
  /** Thickness of the squall this tick (0 clear, 1 its heart; always 0 without a blizzard). */
  whiteout = 0;
  /** « Drapeaux » (iteration 24): the two flags of a capture-the-flag round (undefined in every other mode). */
  flags?: CtfFlag[];
  /** The team that brought the enemy flag home this round (0: not yet). */
  ctfWinner = 0;
  /** Seconds of play in this flag round (the room calls a draw at CTF_ROUND). */
  ctfTime = 0;
  /** Where each tank of a flag round started (it comes back there), and how long until destroyed ones return. */
  private ctfHome = new Map<number, [number, number]>();
  private ctfBack = new Map<number, number>();
  /** « La chasse aux caisses » (iteration 37): the crates of the round (undefined in every other mode). */
  hunt?: HuntState;
  /** « La couronne » (iteration 50): the crown of the round (undefined in every other mode). */
  crown?: CrownState;
  /** « Le ballon » (iteration 55): the ball of the match (undefined in every other mode). */
  ball?: BallState;
  /** « Le pétard » (iteration 61): the firecracker of the round (undefined in every other mode). Shells only daze. */
  petard?: PetardState;
  /** « Les chaises musicales » (iteration 117): the music and the stools of the round (undefined in every other mode). Shells only daze. */
  chairs?: ChairState;
  /** « Le cache-cache » (iteration 123): the round of hide and seek (undefined in every other mode). Shells only daze. */
  hide?: HideState;
  /** « La peinture » (iteration 67): the paint on the floor of the round (undefined in every other mode). */
  paint?: PaintState;
  /** « Le flipper » (iteration 72): the score of the round and its golden bumper (undefined in every other mode). */
  flip?: FlipState;
  /** « Le rallye » (iteration 82): the race of the round, its checkpoints (undefined in every other mode). */
  race?: RallyState;
  /** « Le puzzle » (iteration 91): the pieces of the table coming loose (undefined in every other mode). */
  puzzle?: PuzzleState;
  /** « Les baudruches » (iteration 98): the balloons that escaped and drift over the table (undefined in every other mode). */
  balloons?: BalloonState;
  /** « Le billard » (iteration 106): the balls on the baize and the points of the round (undefined in every other mode). */
  billard?: BillardState;
  /** « Le billard »: each AI tank's plan, [ball id, pocket index, 0]. */
  private cuePlans = new Map<number, [number, number, number]>();
  /** Where each tank stood last tick (« Le ballon »: how fast it drives into the ball). */
  private ballPrev = new Map<number, [number, number]>();
  /**
   * « Les interrupteurs » (iteration 40): the table has switch blocks. A shell hitting one flips every gate: the red
   * ones sink into the floor and the blue ones rise, or the other way round. A gate never rises onto a tank, a mine or
   * a crate: it waits (in `gateWait`) until its cell is clear.
   */
  gates = false;
  /** « Les bonshommes de neige » (iteration 53): the table had snowmen at the start (shells are checked against them). */
  snowmen = false;
  /** « Les miroirs » (iteration 57): the table has mirrors (shells crossing their glass are turned a quarter turn). */
  mirrors = false;
  /** « Les champignons » (iteration 69): the table has pinball bumpers. */
  bumpers = false;
  /** « Le phare » (iteration 73): the lighthouses of the table, their beams turning over it. */
  beacons: Beacon[] = [];
  /** « Les dominos » (iteration 79): the table has dominoes; those falling right now; the fallen ones (cell -> seconds before they stand up). */
  dominos = false;
  dominoFalls: { cell: number; dir: number; t: number; owner: number; n: number }[] = [];
  dominoDowns = new Map<number, number>();
  /** « Les haies » (iteration 85): the table has hedges; the trimmed ones (cell -> seconds before they grow back). */
  hedges = false;
  hedgeGrow = new Map<number, number>();
  /** Shells the hedges swallowed so far (the tests read it). */
  hedgeBites = 0;
  /** « Les tonneaux » (iteration 118): the table has powder kegs; those lit right now (fuse: seconds left, by: who lit the chain, n: its rank); kegs burst so far (the tests read it). */
  kegs = false;
  /** « Les tremplins » (iteration 125): the map has ramps (the shells leap off them). */
  ramps = false;
  rampCells: number[] = [];
  /** Leaps taken, and shells that took a tank out after one (the tests read them). */
  leaps = 0;
  leapKills = 0;
  kegFuses: { cell: number; fuse: number; by: number; n: number }[] = [];
  kegBursts = 0;
  /** Times a lighthouse's beam caught a tank that was not in it the tick before (the tests read it). */
  beamCatches = 0;
  /** « Les paratonnerres » (iteration 70): the cells of the table's lightning rods. */
  rods: number[] = [];
  /** Strikes the lightning rods caught so far (the tests read it). */
  rodHits = 0;
  /** « Les réverbères » (iteration 62): the cells of the table's street lamps (lit or broken). */
  lamps: number[] = [];
  /** Broken lamps, by cell: seconds before each comes back on. */
  lampOut = new Map<number, number>();
  /** « Les moulins » (iteration 63): the windmills of the table, their sails turning above it. */
  mills: Mill[] = [];
  /** « Le Chalutier » (iteration 75): how many trawlers came onto this table (their trawls are stepped while any lives). */
  trawlers = 0;
  /** How fast their sails turn this tick (radians per second, the gust of the moment when it is windy). */
  millSpin = 0;
  /** How many times the switches were flipped (even: the red gates stand, as at the start). */
  flips = 0;
  /** Seconds before a switch takes another shell. */
  switchCd = 0;
  /** Lowered gates waiting to rise (cell indices). */
  gateWait = new Set<number>();
  /** « Le Tortillard » (iteration 49): the loop of rails its train runs on (undefined on every other table). */
  rail?: Rail;
  /** « L’Illusionniste » (iteration 58): the mirages on the table. */
  decoys: Decoy[] = [];
  /** « Les toupies » (iteration 87): the spinning tops on the table, and the tanks a top cannot daze again yet (id -> seconds). */
  tops: Top[] = [];
  private topSafe = new Map<number, number>();
  /** Tanks the tops dazed so far, tops the Lanceurs launched, and launched tops that ran down and fell (the tests read them). */
  topDazes = 0;
  topsLaunched = 0;
  /** « Le Grand Lanceur » (iteration 92): tops sent back into it (the tests read it). */
  spinHits = 0;
  topsFallen = 0;
  tick = 0;
  frozen = true;
  private nextId = 1;
  onKill?: KillCb;
  onRevive?: ReviveCb;
  /** « La relève » (iteration 66): destroyed player tanks leave a wreck their teammates can put back on its tracks. */
  rescue = false;
  /** « Le siège » (iteration 76): destroyed players come back beside the fort; the fort shrugs off its own side's fire. */
  siege = false;
  /** « Les renforts » (iteration 78): the planks lying on the table, the team's pile, the turrets' tank ids (one per building site). */
  planks: Plank[] = [];
  plankStock = 0;
  siteIds: number[] = [];
  private plankId = 1;
  private plankGoals = new Map<number, number>(); // AI defender tank id -> the cell of the plank it drives to
  /** A wreck is back on its tracks (the tank, the teammate who did most of it). */
  onRescue?: ReviveCb;
  /** « Le ball-trap » (iteration 96): a shell of `by` shot a cannonball down in flight. */
  onFlak?: (by: Tank) => void;
  /** « L’Aimant de poche » (iteration 104): tank t's field just bent a foe's shell away (the room counts it for the bilan). */
  onRepel?: (t: Tank) => void;
  onBrolly?: (t: Tank) => void; // « Le Parapluie » (iteration 110): a foe's shell sent back by t's umbrella (the room counts it for the bilan)
  /** Cannonballs shot down so far (the tests read it). */
  flaks = 0;

  constructor(tiles: number[], belts?: number[]) {
    this.tiles = tiles.slice();
    if (belts?.some(Boolean)) this.belts = belts.slice();
    this.ice = this.belts.includes(ICE);
    this.thinIce = this.ice;
    this.sand = this.belts.includes(SAND);
    this.snowy = this.belts.includes(SNOW);
    this.quick = this.belts.includes(QUICK);
    this.gates = this.tiles.includes(Tile.Switch);
    this.snowmen = this.tiles.some(isSnowman);
    this.mirrors = this.tiles.some(isMirror);
    this.bumpers = this.tiles.includes(Tile.Bumper);
    this.rods = [];
    this.tiles.forEach((t, i) => { if (t === Tile.Rod) this.rods.push(i); });
    this.tiles.forEach((t, i) => { if (isLamp(t)) this.lamps.push(i); });
    this.mills = newMills(this.tiles);
    this.beacons = newBeacons(this.tiles);
    this.dominos = this.tiles.some((t) => t === Tile.Domino || t === Tile.DominoDown);
    this.tiles.forEach((t, i) => { if (t === Tile.DominoDown) this.dominoDowns.set(i, DOMINO_RESET); });
    this.hedges = this.tiles.some((t) => t === Tile.Hedge || t === Tile.HedgeCut);
    this.tiles.forEach((t, i) => { if (t === Tile.HedgeCut) this.hedgeGrow.set(i, HEDGE_REGROW); });
    this.kegs = this.tiles.some((t) => t === Tile.Keg);
    this.tiles.forEach((t, i) => { if (t === Tile.Ramp) this.rampCells.push(i); });
    this.ramps = this.rampCells.length > 0;
  }

  addTank(kind: TankKind, team: number, x: number, y: number, color: number, pid?: string, name?: string): Tank {
    const spec = SPECS[kind];
    const t: Tank = {
      id: this.nextId++, kind, team, pid, name, color, x, y,
      body: team === 0 ? 0 : Math.PI, turret: team === 0 ? 0 : Math.PI,
      alive: true, fireCd: team === 0 ? 0 : 2 + Math.random() * 1.5, mineCd: 0, spec,
      buffs: { shield: false, bounce: 0, turbo: 0, fan: 0, invuln: 0 },
      r: spec.size ?? TANK_R, hp: spec.hp ?? 1, maxHp: spec.hp ?? 1, reveal: 0, alert: false, vx: 0, vy: 0,
    };
    if (isBossKind(kind)) t.boss = { volleyT: kind === 'thunder' ? 4 : kind === 'sower' ? 3.2 : kind === 'bombard' ? 3.4 : kind === 'trawler' ? 3.5 : kind === 'spinner' ? SPIN_FIRST + Math.random() : kind === 'bigpinata' ? GP_FIRST + Math.random() : kind === 'bigsnowman' ? GB_FIRST + Math.random() : kind === 'sleigh' ? SL_FIRST + Math.random() : kind === 'bigturtle' ? GT_FIRST + Math.random() : 5, warn: 0, spin: 0, rage: false, dig: 0, digT: kind === 'drill' ? 4 : 0, tx: x, ty: y };
    if (kind === 'beaver') t.gnaw = { cell: -1, t: 0, rest: 0 };
    if (kind === 'gardener') t.garden = { t: GARDEN_FIRST + Math.random(), cells: [], last: cellOf(x, y), back: -1, cool: 1 + Math.random(), snip: 0, cell: -1 };
    if (kind === 'plow') t.plow = { phase: 0, t: PLOW_FIRST + Math.random(), dir: t.body, run: 0, foe: 0 };
    if (kind === 'mason') t.build = { t: MASON_FIRST + Math.random(), cells: [] };
    if (kind === 'magnet') t.mag = { on: false, t: 1.2 + Math.random() * 1.6, held: 0 };
    if (kind === 'mortar') t.mortar = { t: MORTAR_FIRST + Math.random() * 1.2, warn: 0, x: x, y: y };
    if (kind === 'hopper') t.hop = { t: HOP_FIRST + Math.random() * 1.5, warn: 0, air: -1, dur: 1, x0: x, y0: y, x1: x, y1: y, foe: 0 };
    if (kind === 'watcher') t.watch = { dir: Math.random() < 0.5 ? 1 : -1, flipT: WATCH_FLIP[0] + Math.random() * (WATCH_FLIP[1] - WATCH_FLIP[0]), foe: 0, lock: 0, lost: 0 };
    if (kind === 'mechanic') t.fix = { wreck: 0, t: 0, look: 0.5 };
    if (kind === 'scrap') t.crane = { mine: 0, held: 0, t: 0, look: SCRAP_LOOK };
    if (kind === 'fisher') t.fish = { cd: NET_FIRST + Math.random() };
    if (kind === 'bowler') t.bowl = { cd: BOWL_FIRST + Math.random() };
    if (kind === 'launcher') t.launch = { cd: LAUNCH_FIRST + Math.random(), warn: 0 };
    if (kind === 'kangaroo') t.roo = { side: Math.random() < 0.5 ? 1 : -1, thrown: 0 };
    if (kind === 'bigpinata') {
      // « La Grande Piñata » (iteration 102): hung where it stands, its swing as wide as the room round it allows
      const reach = freeReach(x, y, W, H, (cx, cy) => this.tiles[cy * W + cx] !== Tile.Empty && this.tiles[cy * W + cx] !== Tile.Ramp);
      t.swing = { ax: x, ay: y, a: Math.max(0, Math.min(GP_SWING, reach - t.r - 0.12)), ph: 0, th: Math.random() * Math.PI * 2, lost: 0 };
    }
    if (kind === 'hedgehog') t.hog = { curl: 0, dir: 0, grow: 0, hit: [] };
    if (kind === 'bigsnowman') t.gsnow = { balls: 3 }; // « Le Grand Bonhomme » (iteration 107)
    if (kind === 'sleigh') t.sled = { run: 0, drop: 0, dir: t.body, prizes: 0 }; // « Le Traîneau » (iteration 115)
    if (kind === 'cuckoo') t.clock = newClock(); // « Le Coucou » (iteration 124)
    if (kind === 'turtle') t.turtle = { hide: 0, ready: 0, flip: 0 }; // « La Tortue » (iteration 130)
    if (kind === 'bigturtle') { t.turtle = { hide: 0, ready: 0, flip: 0 }; t.gt = { clutches: 0, sit: 0 }; } // « La Grande Tortue » (iteration 131)
    if (kind === 'jester') t.jest = { t: BOX_FIRST + Math.random() }; // « Le Farceur » (iteration 108)
    if (kind === 'glazier') t.glaze = newGlazier(); // « Le Vitrier » (iteration 116)
    if (kind === 'parrot') t.parrot = newParrot(); // « Le Perroquet » (iteration 119)
    if (kind === 'juggler') t.jug = { ph: Math.random() * Math.PI * 2, slots: new Array(JUG_MAX).fill(0), toss: JUG_FIRST, want: 0, volley: this.nextId++, caught: 0, thrown: 0 }; // « Le Jongleur » (iteration 128)
    if (kind === 'photographer') t.photo = newPhoto(); // « Le Photographe » (iteration 120)
    if (kind === 'folder') t.fold = newFold(); // « Le Plieur » (iteration 122)
    if (kind === 'blower') t.blow = { t: BLOW_FIRST + Math.random(), warn: 0, blow: 0, dir: 0, foe: 0 }; // « Le Souffleur » (iteration 114)
    if (kind === 'bugler') t.bugle = { t: BUGLE_FIRST + Math.random(), warn: 0, foe: 0 }; // « Le Clairon » (iteration 111)
    if (kind === 'bonhomme') t.snowy = { phase: 0, t: 0 }; // « Le Bonhomme » (iteration 105): it starts disguised
    if (kind === 'skater') t.skate = { t: SKATE_FIRST + Math.random() * 1.5, spin: 0, foe: 0 };
    if (kind === 'scarab') t.scarab = { phase: 0, t: SCARAB_FIRST + Math.random() * 1.5, tx: x, ty: y, foe: 0 };
    if (kind === 'artificer') t.art = { t: ART_FIRST + Math.random() * 1.2, warn: 0, x, y };
    if (kind === 'miller') t.flour = { t: FLOUR_FIRST + Math.random() * 1.4, warn: 0, x, y, ally: 0 };
    if (kind === 'conjurer') t.conj = { t: CONJ_FIRST + Math.random(), warn: 0, lx: x, ly: y };
    if (kind === 'magus') t.conj = { t: MAGUS_FIRST + Math.random(), warn: 0, lx: x, ly: y }; // « Le Grand Illusionniste » (iteration 60)
    if (kind === 'windmill') {
      // « Le Grand Moulin » (iteration 65): its giant sails ride on it like a windmill's, and it throws sacks of flour
      t.flour = { t: FLOUR_FIRST + 2 + Math.random(), warn: 0, x, y, ally: 0 };
      this.mills.push(grandMill(t.id, x, y));
    }
    if (kind === 'trawler') {
      // « Le Chalutier » (iteration 75): its trawl starts stretched out behind it
      const [sx, sy] = trawlStern(x, y, t.body, t.r);
      const [tx, ty] = trawlTail(sx, sy, sx - Math.cos(t.body), sy - Math.sin(t.body), t.body, W, H);
      t.trawl = { tx, ty, sweepT: SWEEP_EVERY * 0.6, run: 0 };
      this.trawlers++;
    }
    if (kind === 'train') this.putOnRail(t);
    if (kind === 'wagon') this.hookWagon(t);
    if (kind === 'frost') {
      // its frost turns any table into an ice table: momentum for everyone (and their speed in the snapshots)
      this.ice = true;
      if (!this.belts.length) this.belts = new Array(W * H).fill(0);
    }
    if (kind !== 'player' && kind !== 'fort') this.enableAI(t); // « Le siège » (iteration 76): the fort has no brain (its turrets, iteration 78, aim on their own)
    this.tanks.push(t);
    return t;
  }

  /** Give a tank a brain (enemies always; player-coloured tanks in the demo/attract mode). */
  enableAI(t: Tank, spec?: Partial<TankSpec>) {
    if (spec) t.spec = { ...t.spec, ...spec };
    const { x, y, kind } = t;
    {
      t.ai = {
        think: Math.random() * 0.3, aim: t.turret, aimValid: false, wanderAim: t.turret, wanderT: 0,
        path: [], pathT: 0, dodgeX: 0, dodgeY: 0, dodgeT: 0, stuckT: 0, lastX: x, lastY: y,
        mineCd: 2 + Math.random() * 3, hesitate: 0, locked: false, prefDist: PREF_DIST[kind] ?? 5,
        seenX: x, seenY: y, seenT: 0, prowlX: x, prowlY: y, prowlT: 0,
      };
    }
  }

  /** Hand a player tank the cannon its driver picked in the lobby. */
  arm(t: Tank, weapon: Weapon) {
    t.weapon = weapon === 'canon' ? undefined : weapon;
    t.spec = playerSpec(weapon);
  }

  /** Skills bought in the campaign skill tree (iteration 19), on top of the cannon: call after `arm`. */
  train(t: Tank, r: Ranks | undefined) {
    if (!r || !totalRanks(r)) { t.ranks = undefined; return; }
    t.ranks = [r[0], r[1], r[2]];
    t.spec = trainSpec(t.spec, r);
    if (r[2] >= 1) t.buffs.shield = true; // « Bouclier de départ »
  }

  tankInfos(): TankInfo[] {
    return this.tanks.map((t) => ({ id: t.id, kind: t.kind, team: t.team, pid: t.pid, name: t.name, color: t.color, hp: t.maxHp > 1 ? t.maxHp : undefined, w: t.weapon, sk: t.ranks }));
  }

  /** Set a tough tank's hit points (the room scales the boss with the number of players). */
  setHp(t: Tank, hp: number, maxHp = hp) {
    t.maxHp = Math.max(1, Math.round(maxHp));
    t.hp = Math.max(1, Math.min(t.maxHp, Math.round(hp)));
    if (t.boss && t.hp <= t.maxHp / 2) this.enrage(t, false);
    if (t.kind === 'steel' && t.hp < t.maxHp) this.strip(t);
  }

  /** A steel tank loses its armour: lighter and faster from now on. */
  strip(t: Tank) {
    t.spec = { ...SPECS.steel, ...STEEL_STRIPPED };
    if (t.ai) t.ai.prefDist = 3.5; // and it closes in
  }

  step(inputs: Map<string, Input>) {
    this.tick++;
    if (this.frozen) return;
    if (this.wind !== undefined) this.gust = windAt(this.wind, this.tick);
    this.whiteout = this.blizzard ? whiteoutAt(this.tick) : 0;
    if (this.whiteout > 0) { const k = 1 + BLIZZARD_PUSH * this.whiteout; this.gust = [this.gust[0] * k, this.gust[1] * k]; } // a squall blows harder
    if (this.fog !== undefined) stormBanks(this.fog, this.wind, this.tick, this.fogNow); // a sandstorm in the wind (iteration 93)
    else if (this.fogNow.length) this.fogNow = [];
    for (const t of this.tanks) {
      if (!t.alive) continue;
      t.slid = false; // (iteration 97: reset here, so a tank that holds still to act on the ice glides to a stop instead of stopping dead)
      t.fireCd -= t.rally ? DT * RALLY_FIRE : DT; // « Le Clairon » (iteration 111): under the charge, it reloads faster
      if (t.rally && (t.rally.t -= DT) <= 0) t.rally = undefined;
      t.mineCd -= DT;
      const bf = t.buffs;
      if (bf.bounce > 0) bf.bounce -= DT;
      if (bf.turbo > 0) bf.turbo -= DT;
      if (bf.fan > 0) bf.fan -= DT;
      if (bf.heavy) bf.heavy = bf.heavy > DT ? bf.heavy - DT : undefined;
      if (bf.ghost) bf.ghost = bf.ghost > DT ? bf.ghost - DT : undefined;
      if (bf.remote) bf.remote = bf.remote > DT ? bf.remote - DT : undefined;
      if (bf.yoyo) bf.yoyo = bf.yoyo > DT ? bf.yoyo - DT : undefined;
      if (bf.magnet) bf.magnet = bf.magnet > DT ? bf.magnet - DT : undefined;
      if (bf.umbrella) bf.umbrella = bf.umbrella > DT ? bf.umbrella - DT : undefined;
      if (bf.juggle) bf.juggle = bf.juggle > DT ? bf.juggle - DT : undefined;
      if (t.jug?.bonus && !bf.juggle) t.jug = undefined; // « La Jonglerie » (iteration 129): over, its balls drop (jugStep)
      if (bf.invuln > 0) bf.invuln -= DT;
      if (t.slip) t.slip = t.slip > DT ? t.slip - DT : undefined;
      if (t.reveal > 0) t.reveal -= DT;
      if (t.reshield !== undefined && !bf.shield) {
        t.reshield -= DT;
        if (t.reshield <= 0) {
          // « Bouclier qui revient »: the shield grows back (shown like a picked-up one)
          t.reshield = undefined;
          bf.shield = true;
          this.events.push(['bonus', r2(t.x), r2(t.y), BONUS_KINDS.indexOf('shield'), t.id]);
        }
      }
      if (t.hop && t.hop.air >= 0) { this.flyHop(t); continue; } // in the air: no ice cube, no driving, no shooting (iteration 41)
      if (t.scarab && t.scarab.phase >= 2) { this.updateScarab(t); continue; } // « Le Scarabée » (iteration 94): under the table, nothing else moves it
      if (t.chill !== undefined) {
        // « Gel »: stuck in its ice cube, no driving, no aiming, no shooting (a belt still carries the cube along)
        t.chill -= DT;
        if (t.chill <= 0) {
          t.chill = undefined;
          if (t.bubbled) { t.bubbled = undefined; this.events.push(['bubble', r2(t.x), r2(t.y), t.id, 2]); } // « Le Lance-bulles » (iteration 112): the bubble bursts by itself, free!
          else if (t.netted) { t.netted = undefined; this.events.push(['unnet', r2(t.x), r2(t.y), t.id]); } // « Le Pêcheur » (iteration 74): out of the net
          else if (t.dizzy) { t.dizzy = undefined; this.events.push(['top', r2(t.x), r2(t.y), 3, t.id]); } // « Les toupies » (iteration 87): the stars fade
          else this.events.push(['thaw', r2(t.x), r2(t.y), t.id]);
        }
        else { t.vx = t.vy = 0; this.rideBelt(t); continue; }
      }
      if (t.swing) { this.updateSwing(t); continue; } // « La Grande Piñata » (iteration 102): the rope does the driving
      if (t.rail) { this.updateTrain(t); continue; } // « Le Tortillard » (iteration 49): the rails drive it, wagons and all
      if (t.car) this.placeWagon(t); // a wagon still in its slot behind the locomotive (it only aims and fires)
      if (t.plow) {
        if (this.updatePlow(t)) continue; // « Le Chasse-neige » (iteration 84): revving, charging or dazed, the AI waits
      } else if (t.boss && t.kind === 'drill') {
        if (this.updateDrill(t)) continue; // spinning up or under the table: no driving, no shooting
      } else if (t.boss) this.updateBoss(t);
      if (t.gt && (t.boss!.warn > 0 || t.gt.sit > 0) && !(t.turtle!.flip > 0)) { // « La Grande Tortue » (iteration 131): she sits still to lay, and a moment after
        t.gt.sit = Math.max(0, t.gt.sit - DT);
        t.vx = t.vy = 0;
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.build) this.updateMason(t);
      if (t.jest) this.updateJester(t);
      if (t.sled && t.sled.run > 0) { this.sleighRun(t); this.rideBelt(t); continue; } // « Le Traîneau » (iteration 115): on its round, it drives itself
      if (t.bugle && this.updateBugler(t)) { // « Le Clairon » (iteration 111): the bugle raised, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.fold && this.updateFold(t)) { // « Le Plieur » (iteration 122): folding a paper plane, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.photo && this.updatePhoto(t)) { // « Le Photographe » (iteration 120): posing for a picture, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.parrot && this.updateParrot(t)) { // « Le Perroquet » (iteration 119): about to repeat a shot, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.glaze && this.updateGlazier(t)) { // « Le Vitrier » (iteration 116): lining up its shot at the glass, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.blow && this.updateBlower(t)) { // « Le Souffleur » (iteration 114): filling its bellows or blowing, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.jug) this.updateJuggler(t); // « Le Jongleur » (iteration 128): round go its balls
      if (t.mag) this.updateMagnet(t);
      if (t.mortar) this.updateMortar(t);
      if (t.flour) this.updateMiller(t);
      if (t.fish && t.fish.cd > 0) t.fish.cd -= DT; // « Le Pêcheur » (iteration 74): its next net
      if (t.bowl && t.bowl.cd > 0) t.bowl.cd -= DT; // « Le Quilleur » (iteration 77): its next ball
      if (t.launch) { // « Le Lanceur » (iteration 88): its next top, or the cord pulled, holding still
        if (t.launch.cd > 0) t.launch.cd -= DT;
        if (t.launch.warn > 0) {
          this.pullCord(t);
          if (this.ice) this.driveTank(t, 0, 0, DT);
          this.rideBelt(t);
          continue;
        }
      }
      if (t.art && this.updateArtificer(t)) { // « L’Artificier » (iteration 71): the lit firecracker raised, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.hop && this.updateHop(t)) continue; // crouching on its springs, or just leapt (iteration 41)
      if (t.scarab && this.updateScarab(t)) { // « Le Scarabée » (iteration 94): digging itself in, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        continue;
      }
      if (t.snowy && this.updateSnowguy(t)) { // « Le Bonhomme » (iteration 105): disguised as a snowman, or packing its snow, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.turtle && this.updateTurtle(t)) { // « La Tortue » (iteration 130): in its shell, or on its back, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.hog && this.updateHog(t)) { // « Le Hérisson » (iteration 99): rolled up, it rolls on its own
        this.rideBelt(t);
        continue;
      }
      if (t.skate && this.updateSkate(t)) { // « La Patineuse » (iteration 97): a pirouette, it glides to a stop as it spins
        this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.gnaw && this.updateGnaw(t)) { // « Le Castor » (iteration 83): its teeth in a cork block, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.garden && this.updateGarden(t)) { // « Le Jardinier » (iteration 86): its shears open on a hedge, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.kind === 'yoyo' && this.yoyoHold(t)) { // « Le Yo-yo » (iteration 80): its yo-yo is out, it holds still and follows the string
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.watch) { // « Le Veilleur » (iteration 47): its beam does all its thinking, it never drives
        this.updateWatch(t);
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.conj && this.updateConjurer(t)) { // « L’Illusionniste » (iteration 58): wand raised, it holds still
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.fix && this.updateMechanic(t)) { // « Le Mécano » (iteration 51): at work on a wreck, spanner turning
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.crane && this.updateScrap(t)) { // « Le Ferrailleur » (iteration 68): its magnet over a mine, or setting one down
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (this.rescue && t.ai && t.kind === 'player' && this.aiRescue(t)) { // « La relève » (iteration 66): beside a teammate's wreck
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.cracker && t.ai && this.crackerChase(t)) { // « L’Artificier » (iteration 71): a firecracker on its back, a tank right there
        if (this.ice) this.driveTank(t, 0, 0, DT);
        this.rideBelt(t);
        continue;
      }
      if (t.ai) {
        this.updateAI(t);
        if ((this.ice || t.skate) && !t.slid) this.driveTank(t, 0, 0, DT); // nobody at the wheel: it slides on (iteration 21), the Patineuse too (iteration 97)
        this.rideBelt(t);
      } else if (t.pid) {
        const inp = inputs.get(t.pid);
        if (inp) { this.applyInput(t, inp); this.rideBelt(t); } // same order as the client prediction: drive, then the belt
      }
    }
    this.separateTanks();
    if (this.tanks.some((t) => t.alive && t.blow && t.blow.blow > 0)) this.stepGust(DT); // « Le Souffleur » (iteration 114)
    if (this.trawlers) this.stepTrawls();
    if (this.rescue) this.stepRescue(DT);
    if (this.quick) this.stepQuick(DT);
    if (this.decoys.length) this.stepDecoys(DT);
    if (this.frost.size || this.tanks.some((t) => t.kind === 'frost')) this.stepFrost(DT);
    if (this.snowy) this.stepSnow(DT);
    if (this.cracks.size) this.stepCracks(DT);
    if (this.mills.length) this.stepMills(DT);
    if (this.beacons.length) this.stepBeacons(DT);
    if (this.dominos) this.stepDominos(DT);
    if (this.kegFuses.length) this.stepKegs(DT); // « Les tonneaux » (iteration 118)
    if (this.hedgeGrow.size) this.stepHedges(DT);
    const sdt = DT / SUBSTEPS;
    for (let s = 0; s < SUBSTEPS; s++) this.stepBullets(sdt);
    if (this.tops.length) this.stepTops(DT); // « Les toupies » (iteration 87)
    if (this.gates) this.stepGates(DT);
    if (this.lampOut.size) this.stepLamps(DT);
    this.stepMines(DT);
    if (this.lobs.length) this.stepLobs(DT);
    this.stepCrackers(DT);
    if (this.sacks.length || this.clouds.length) this.stepFlour(DT);
    if (this.storm || this.bolts.length || this.flash > 0) this.stepStorm(DT);
    if (this.bonusOn) this.stepBonuses(DT);
    if (this.flags) this.stepFlags(DT);
    if (this.hunt) this.stepHunt(DT);
    if (this.crown) this.stepCrown(DT);
    if (this.ball) this.stepBall(DT);
    if (this.petard) this.stepPetard(DT);
    if (this.chairs) this.stepChairs(DT);
    if (this.hide) this.stepHide(DT);
    if (this.paint) this.stepPaint(DT);
    if (this.flip) this.stepFlip(DT);
    if (this.race) this.stepRally(DT);
    if (this.puzzle) this.stepPuzzle(DT);
    if (this.balloons) this.stepBalloons(DT);
    if (this.billard) this.stepBillard(DT);
    if (this.siege) this.ctfRespawn(DT, SIEGE_RESPAWN); // « Le siège » (iteration 76): back beside the fort
    if (this.siege && this.siteIds.length) this.stepPlanks(DT); // « Les renforts » (iteration 78)
  }

  // -------------------------------------------------------------- « Les baudruches » (iteration 98)

  /** The loose balloons drift, rise, fly away; a tank that drives under a low one ties it to its turret. */
  stepBalloons(dt: number) {
    const s = this.balloons!;
    s.time += dt;
    if (s.time >= s.deflate) {
      // « Les ballons se dégonflent »: past BALLOON_SUDDEN, one balloon less for everyone who has more than one
      if (s.deflate === BALLOON_SUDDEN) this.events.push(['balloon', 0, 0, 0, 3, 0, 0]);
      s.deflate += BALLOON_DEFLATE;
      for (const t of this.tanks) {
        if (!t.alive || t.kind !== 'player' || t.hp <= 1) continue;
        t.hp--;
        s.loose.push({ id: s.next++, x: t.x, y: t.y, vx: 0, vy: 0, t: BALLOON_LIFE - BALLOON_RISE, from: t.id });
        this.events.push(['balloon', r2(t.x), r2(t.y), t.id, 2, t.hp, 0]);
      }
    }
    const sudden = s.time >= BALLOON_SUDDEN;
    for (const b of s.loose) {
      b.t += dt;
      if (sudden && b.t < BALLOON_LIFE - BALLOON_RISE) b.t = BALLOON_LIFE - BALLOON_RISE; // nobody catches them any more
      driftBalloon(this.tiles, b, dt);
      if (!balloonLow(b)) continue;
      let best: Tank | undefined, bd = BALLOON_GRAB;
      for (const t of this.tanks) {
        if (!t.alive || t.kind !== 'player' || under(t) || t.hp >= BALLOON_MAX) continue;
        if (t.id === b.from && b.t < BALLOON_OWN) continue;
        const d = Math.hypot(t.x - b.x, t.y - b.y);
        if (d < bd) { bd = d; best = t; }
      }
      if (best) {
        best.hp = Math.min(best.maxHp, best.hp + 1);
        b.t = Infinity;
        this.events.push(['balloon', r2(b.x), r2(b.y), best.id, 1, best.hp, b.from]);
      }
    }
    s.loose = s.loose.filter((b) => b.t < BALLOON_LIFE);
  }

  /** n balloons escape from t, pushed away from whoever hit it (or every which way). */
  releaseBalloons(t: Tank, n: number, killer?: Tank) {
    const s = this.balloons!;
    const away = killer && killer !== t ? Math.atan2(t.y - killer.y, t.x - killer.x) : t.body + Math.PI;
    for (let i = 0; i < n; i++) {
      const a = away + (i - (n - 1) / 2) * 0.9;
      s.loose.push({ id: s.next++, x: t.x, y: t.y, vx: Math.cos(a) * BALLOON_KICK, vy: Math.sin(a) * BALLOON_KICK, t: 0, from: t.id });
    }
  }

  netBalloons(): number[] | undefined {
    return this.balloons ? encodeBalloons(this.balloons) : undefined;
  }

  // -------------------------------------------------------------- « Le billard » (iteration 106)

  /**
   * The balls roll on the baize: shells strike them (and die), tanks push them, they knock into one another, bounce off
   * the cushions, set off the mines they roll over, and drop into the pockets (a point for whoever touched them last).
   */
  stepBillard(dt: number) {
    const s = this.billard!;
    s.time += dt;
    this.ctfRespawn(dt, s.curl ? CURL_RESPAWN : BILLARD_RESPAWN);
    if (!s.balls.length) return;
    const curl = !!s.curl; // « Le curling » (iteration 109): stones on the ice, they slow down evenly and stop dead
    const felt = this.tiles.map((c) => (c === Tile.Hole ? Tile.Empty : c)); // the cushions: the pockets let the balls in
    // shells, checked along their last step (a fast one cannot slip through)
    let shot = false;
    for (const sh of this.bullets) {
      if (sh.dead || sh.yoyo || sh.bowl || sh.ghost === 2 || sh.leap !== undefined) continue; // (iteration 125: a shell in the air flies over the balls)
      const sx = sh.x - sh.vx * dt, sy = sh.y - sh.vy * dt;
      for (const b of s.balls) {
        if (segPointDist(sx, sy, sh.x, sh.y, b.x, b.y) >= BILLE_R + BULLET_R) continue;
        if (sh.mirage) { this.poofShell(sh); shot = true; break; }
        const sp = Math.hypot(sh.vx, sh.vy) || 1, dx = b.x - sh.x, dy = b.y - sh.y, d = Math.hypot(dx, dy);
        // mostly along the line from the impact to the centre (as with a cue), a little along the shell's own path
        let kx = (d > 1e-6 ? dx / d : sh.vx / sp) * 0.75 + (sh.vx / sp) * 0.25, ky = (d > 1e-6 ? dy / d : sh.vy / sp) * 0.75 + (sh.vy / sp) * 0.25;
        const k = Math.hypot(kx, ky) || 1;
        kx /= k; ky /= k;
        const kick = (curl ? CURL_KICK : BILLE_KICK) * (sh.heavy ? 1.5 : sh.rocket ? 1.2 : sh.roll !== undefined ? 0.45 : 1);
        b.vx += kx * kick; b.vy += ky * kick;
        b.last = sh.owner;
        sh.dead = true;
        shot = true;
        this.events.push(['cue', r2(sh.x), r2(sh.y), 0, sh.owner, b.kind]);
        break;
      }
    }
    if (shot) this.bullets = this.bullets.filter((sh) => !sh.dead);
    // tanks: a ball is pushed out of the hull, and rolls on at least at the speed the tank drove into it
    for (const t of this.tanks) {
      if (!t.alive || under(t)) { this.ballPrev.delete(t.id); continue; }
      const prev = this.ballPrev.get(t.id);
      this.ballPrev.set(t.id, [t.x, t.y]);
      const tvx = prev ? (t.x - prev[0]) / dt : 0, tvy = prev ? (t.y - prev[1]) / dt : 0;
      for (const b of s.balls) {
        let nx = b.x - t.x, ny = b.y - t.y;
        const d = Math.hypot(nx, ny), min = t.r + BILLE_R;
        if (d >= min) continue;
        if (d < 1e-6) { nx = 1; ny = 0; } else { nx /= d; ny /= d; }
        b.x = t.x + nx * min; b.y = t.y + ny * min;
        const into = tvx * nx + tvy * ny;
        const want = Math.max(into * 1.2, into > 0.3 ? BILLE_PUSH * 0.6 : 0.3);
        const vn = b.vx * nx + b.vy * ny;
        if (vn < want) { b.vx += nx * (want - vn); b.vy += ny * (want - vn); }
        if (into > 0.3) b.last = t.id;
        // pinned against a cushion: the tank is held back instead
        const [rx, ry] = resolveCircle(felt, b.x, b.y, BILLE_R);
        if (Math.hypot(rx - b.x, ry - b.y) > 0.01) {
          b.x = rx; b.y = ry;
          const ex = t.x - b.x, ey = t.y - b.y, e = Math.hypot(ex, ey) || 1;
          if (e < min) { t.x = b.x + (ex / e) * min; t.y = b.y + (ey / e) * min; [t.x, t.y] = resolveCircle(this.tiles, t.x, t.y, t.r); }
        }
      }
    }
    // rolling, in short steps, bouncing off the cushions (walls, cork, the edge of the table; the pockets let them in)
    let thud = 0, tx = 0, ty = 0;
    for (const b of s.balls) {
      let sp = Math.hypot(b.vx, b.vy);
      if (sp > BILLE_MAX) { b.vx *= BILLE_MAX / sp; b.vy *= BILLE_MAX / sp; sp = BILLE_MAX; }
      const steps = Math.max(1, Math.ceil((sp * dt) / (BILLE_R * 0.5)));
      for (let i = 0; i < steps; i++) {
        const h = dt / steps;
        const nx = b.x + b.vx * h;
        if (this.billeBlocked(nx, b.y)) { if (Math.abs(b.vx) > thud) { thud = Math.abs(b.vx); tx = b.x; ty = b.y; } b.vx = -b.vx * BILLE_BOUNCE; b.vy *= 0.95; } else b.x = nx;
        const ny = b.y + b.vy * h;
        if (this.billeBlocked(b.x, ny)) { if (Math.abs(b.vy) > thud) { thud = Math.abs(b.vy); tx = b.x; ty = b.y; } b.vy = -b.vy * BILLE_BOUNCE; b.vx *= 0.95; } else b.y = ny;
      }
      // the lip of a pocket draws a ball hanging over it in
      const pit = this.billeLip(b.x, b.y);
      if (pit) { b.vx += pit[0] * POCKET_PULL * dt; b.vy += pit[1] * POCKET_PULL * dt; }
      if (curl) {
        // the ice: an even slowdown (a stone stops dead, so a shot is dosed), a hint of drag on top
        const v = Math.hypot(b.vx, b.vy);
        const f = v > 1e-6 ? Math.max(0, v - CURL_FRICTION * dt - v * CURL_DRAG * dt) / v : 0;
        b.vx *= f; b.vy *= f;
        if (v < 0.04 && !pit) b.vx = b.vy = 0;
        // it comes to rest in the house: « Dans la maison ! » (5: a: its owner, b: the points it is worth)
        if (v > 0 && f === 0 && !pit) { const p = stonePoints(b.x, b.y); if (p) this.events.push(['cue', r2(b.x), r2(b.y), 5, b.kind, p]); }
      } else {
        const f = Math.max(0, 1 - BILLE_DRAG * dt);
        b.vx *= f; b.vy *= f;
        if (Math.hypot(b.vx, b.vy) < 0.05 && !pit) b.vx = b.vy = 0;
      }
      // mines: a ball sets them off like a tank would
      for (const m of this.mines) {
        if (m.dead || m.fuse >= 0 || m.t < 0.4 || m.seed !== undefined || m.remote) continue;
        if (Math.hypot(m.x - b.x, m.y - b.y) < BILLE_R + MINE_R + 0.05) { m.fuse = 0.55; m.by ??= b.last || undefined; }
      }
    }
    if (thud > 1.4) this.events.push(['cue', r2(tx), r2(ty), 3, Math.round(thud * 10), 0]);
    // two balls that meet: equal weights, they swap their speeds along the line between them
    let knocks = 0;
    for (let i = 0; i < s.balls.length; i++) {
      for (let j = i + 1; j < s.balls.length; j++) {
        const a = s.balls[i], b = s.balls[j];
        let nx = b.x - a.x, ny = b.y - a.y;
        const d = Math.hypot(nx, ny);
        if (d >= BILLE_R * 2 || d < 1e-6) continue;
        nx /= d; ny /= d;
        const va = a.vx * nx + a.vy * ny, vb = b.vx * nx + b.vy * ny;
        if (va - vb > 0) {
          const ka = vb * BILLE_CLACK + va * (1 - BILLE_CLACK), kb = va * BILLE_CLACK + vb * (1 - BILLE_CLACK);
          a.vx += (ka - va) * nx; a.vy += (ka - va) * ny;
          b.vx += (kb - vb) * nx; b.vy += (kb - vb) * ny;
          // the ball that was hit belongs to whoever sent the other one
          if (va > 0.2 && a.last) b.last = a.last;
          if (vb < -0.2 && b.last) a.last = b.last;
          if (va - vb > 1.2 && knocks++ < 2) this.events.push(['cue', r2((a.x + b.x) / 2), r2((a.y + b.y) / 2), 1, Math.round((va - vb) * 10), 0]);
        }
        const push = (BILLE_R * 2 - d) / 2 + 0.002;
        a.x -= nx * push; a.y -= ny * push;
        b.x += nx * push; b.y += ny * push;
      }
    }
    // the pockets
    for (const b of s.balls) {
      if (!this.billePit(b.x, b.y)) { [b.x, b.y] = resolveCircle(felt, b.x, b.y, BILLE_R); continue; }
      b.kind = -1 - b.kind; // marked: into the pocket
    }
    const gone = s.balls.filter((b) => b.kind < 0);
    if (gone.length) {
      s.balls = s.balls.filter((b) => b.kind >= 0);
      for (const b of gone) {
        const kind = -1 - b.kind;
        const who = this.tankById(b.last);
        const credit = who && who.kind === 'player' && !curl ? who : undefined; // « Le curling »: a stone in the water scores for nobody
        s.potted++;
        if (credit) {
          s.pts.set(credit.id, (s.pts.get(credit.id) ?? 0) + billePoints(kind));
          if (kind === 0 || Math.random() < 0.3) this.botSay(credit, EMOTE_HEHE);
        }
        this.events.push(['cue', r2(b.x), r2(b.y), 2, credit?.id ?? 0, kind]);
      }
    }
    if (curl) { this.curlScore(); this.curlBrains(); } else this.billardBrains();
  }

  /**
   * « Le curling » (iteration 109): every CURL_TALLY seconds the house counts, each stone in it scores for its owner
   * (6: a: the owner, b: the points; one event with a = 0 when the house is empty, so the rings still pulse).
   */
  private curlScore() {
    const s = this.billard!;
    for (const t of this.tanks) if (t.kind === 'player' && !s.pts.has(t.id)) s.pts.set(t.id, 0);
    const due = Math.floor(s.time / CURL_TALLY + 1e-6);
    if (due <= (s.tallies ?? 0)) return;
    s.tallies = due;
    const scored = curlTally(s.balls, s.pts);
    for (const { stone, pts } of scored) this.events.push(['cue', r2(stone.x), r2(stone.y), 6, stone.kind, pts]);
    if (!scored.length) this.events.push(['cue', r2(HOUSE_X), r2(HOUSE_Y), 6, 0, 0]);
  }

  /**
   * AI tanks on the ice: each one picks a stone and where to send it, its own stones into the house (the ones outside
   * first), a rival's stone in the house out of it (the best one first). It drives behind the stone on that line and
   * fires once lined up; on its own stones it waits for the stone to stop before a second shot (a shot is dosed).
   */
  private curlBrains() {
    const s = this.billard!;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const ai = t.ai;
      ai.kick = undefined;
      ai.spot = undefined;
      let plan = this.cuePlans.get(t.id);
      let stone = plan ? s.balls.find((b) => b.id === plan![0]) : undefined;
      if (!stone || (this.tick + t.id * 7) % 24 === 0) {
        let best: [number, number, number] | undefined, bs = Infinity;
        for (const b of s.balls) {
          const pts = stonePoints(b.x, b.y);
          let gx: number, gy: number, sc: number;
          if (b.kind === t.id) {
            const dh = Math.hypot(b.x - HOUSE_X, b.y - HOUSE_Y);
            if (pts >= 3 || dh < CURL_REACH * 0.72) continue; // on the bullseye, or too close: a shell would send it through the house
            gx = HOUSE_X; gy = HOUSE_Y; sc = 0;
          } else {
            if (pts < 2) continue; // the rivals' stones in the heart of the house
            const ox = b.x - HOUSE_X, oy = b.y - HOUSE_Y, od = Math.hypot(ox, oy);
            const ux = od > 0.2 ? ox / od : (b.x - t.x) / (Math.hypot(b.x - t.x, b.y - t.y) || 1), uy = od > 0.2 ? oy / od : (b.y - t.y) / (Math.hypot(b.x - t.x, b.y - t.y) || 1);
            gx = b.x + ux * 6; gy = b.y + uy * 6; sc = 4 - pts * 1.2; // its own stones first, a knock-out when they are placed
          }
          const dl = Math.hypot(gx - b.x, gy - b.y) || 1;
          const ux = (gx - b.x) / dl, uy = (gy - b.y) / dl;
          // room behind the stone (closer in when it lies against the edge or in a corner)
          let ax = 0, ay = 0, room = false;
          for (const back of [1.6, 0.9, 0.35]) {
            ax = b.x - ux * (BILLE_R + t.r + back); ay = b.y - uy * (BILLE_R + t.r + back);
            if (ax >= 0.6 && ay >= 0.6 && ax <= W - 0.6 && ay <= H - 0.6 && !isSolidTank(tileAt(this.tiles, Math.floor(ax), Math.floor(ay)))) { room = true; break; }
          }
          if (!room) continue;
          sc += Math.hypot(ax - t.x, ay - t.y) + ((b.id * 5 + t.id) % 4) * 0.3 - (plan && plan[0] === b.id ? 2 : 0);
          if (sc < bs) { bs = sc; best = [b.id, gx, gy]; }
        }
        plan = best;
        if (plan) this.cuePlans.set(t.id, plan); else this.cuePlans.delete(t.id);
        stone = plan ? s.balls.find((b) => b.id === plan![0]) : undefined;
      }
      if (!plan || !stone) continue;
      const own = stone.kind === t.id;
      const gx = own ? HOUSE_X : plan[1], gy = own ? HOUSE_Y : plan[2];
      const dl = Math.hypot(gx - stone.x, gy - stone.y) || 1;
      const ux = (gx - stone.x) / dl, uy = (gy - stone.y) / dl;
      const dx = stone.x - t.x, dy = stone.y - t.y, d = Math.hypot(dx, dy) || 1;
      const behind = (dx * ux + dy * uy) / d;
      const resting = Math.hypot(stone.vx, stone.vy) < 0.3;
      // one of its own: a shot only from rest, and only if it would not glide through the house (a shell carries it CURL_REACH)
      const worth = !own || (resting && dl > CURL_REACH * 0.7);
      if (worth && d < 8 && behind > Math.cos(Math.min(0.28, 1.2 / dl)) && this.lineClear(t.x, t.y, stone.x, stone.y)) {
        const seg = { x0: t.x, y0: t.y, x1: stone.x, y1: stone.y };
        const blocked = s.balls.some((o) => o !== stone && segCircle(seg, o.x, o.y, BILLE_R + BULLET_R) >= 0) || this.tanks.some((o) => o !== t && o.alive && segCircle(seg, o.x, o.y, o.r + BULLET_R) >= 0);
        if (!blocked) ai.kick = Math.atan2(dy, dx);
      }
      let px = 0, py = 0;
      for (const back of [1.6, 0.9, 0.35]) {
        px = stone.x - ux * (BILLE_R + t.r + back); py = stone.y - uy * (BILLE_R + t.r + back);
        if (px >= 0.6 && py >= 0.6 && px <= W - 0.6 && py <= H - 0.6 && !isSolidTank(tileAt(this.tiles, Math.floor(px), Math.floor(py)))) break;
      }
      px = Math.max(0.5, Math.min(W - 0.5, px)); py = Math.max(0.5, Math.min(H - 0.5, py));
      ai.spot = [px, py];
      let cell = Math.floor(py) * W + Math.floor(px);
      if (isSolidTank(this.tiles[cell])) cell = Math.floor(t.y) * W + Math.floor(t.x);
      if (cell !== ai.goal) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
    }
  }

  /** Is (x, y) inside a pocket (the ball drops in)? */
  private billePit(x: number, y: number): boolean {
    return tileAt(this.tiles, Math.floor(x), Math.floor(y)) === Tile.Hole;
  }

  /** A ball at (x, y) hanging over the lip of a pocket: the way in (unit vector), undefined otherwise. */
  private billeLip(x: number, y: number): [number, number] | undefined {
    for (let cy = Math.floor(y - BILLE_R); cy <= Math.floor(y + BILLE_R); cy++)
      for (let cx = Math.floor(x - BILLE_R); cx <= Math.floor(x + BILLE_R); cx++) {
        if (cx < 0 || cy < 0 || cx >= W || cy >= H || this.tiles[cy * W + cx] !== Tile.Hole) continue;
        const px = Math.max(cx, Math.min(x, cx + 1)), py = Math.max(cy, Math.min(y, cy + 1));
        if ((px - x) ** 2 + (py - y) ** 2 >= BILLE_R * BILLE_R * 0.5) continue;
        const dx = cx + 0.5 - x, dy = cy + 0.5 - y, d = Math.hypot(dx, dy) || 1;
        return [dx / d, dy / d];
      }
    return undefined;
  }

  /** Would a ball at (x, y) overlap a cushion (anything solid for a tank but a pocket, or the edge of the table)? */
  private billeBlocked(x: number, y: number): boolean {
    for (let cy = Math.floor(y - BILLE_R); cy <= Math.floor(y + BILLE_R); cy++)
      for (let cx = Math.floor(x - BILLE_R); cx <= Math.floor(x + BILLE_R); cx++) {
        const tile = tileAt(this.tiles, cx, cy);
        if (!isSolidTank(tile) || tile === Tile.Hole) continue;
        const px = Math.max(cx, Math.min(x, cx + 1)), py = Math.max(cy, Math.min(y, cy + 1));
        if ((px - x) ** 2 + (py - y) ** 2 < BILLE_R * BILLE_R) return true;
      }
    return false;
  }

  /** A blast throws the balls around it away (harder the closer they are). */
  blastBilles(x: number, y: number, R: number, by: number) {
    const s = this.billard;
    if (!s) return;
    let hit = false;
    for (const b of s.balls) {
      const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy), reach = R + 1.4;
      if (d >= reach) continue;
      const k = BILLE_BLAST * (0.4 + 0.6 * (1 - d / reach));
      const a = d > 1e-6 ? Math.atan2(dy, dx) : Math.random() * Math.PI * 2;
      b.vx += Math.cos(a) * k; b.vy += Math.sin(a) * k;
      if (by) b.last = by;
      hit = true;
    }
    if (hit) this.events.push(['cue', r2(x), r2(y), 4, by, 0]);
  }

  /**
   * AI tanks of a billiard round: each one picks a ball and a pocket (the nearest clean shot, the black ball is worth
   * more), drives to the spot behind the ball on the line from the pocket, and fires into the ball once lined up.
   * They still shoot at the foes they see on the way.
   */
  private billardBrains() {
    const s = this.billard!;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const ai = t.ai;
      ai.kick = undefined;
      // a new plan now and then (and when its ball has gone)
      let plan = this.cuePlans.get(t.id);
      let ball = plan ? s.balls.find((b) => b.id === plan![0]) : undefined;
      if (!ball || (this.tick + t.id * 7) % 20 === 0) {
        let best: [number, number, number] | undefined, bs = Infinity;
        for (const b of s.balls) {
          for (let p = 0; p < s.pockets.length; p++) {
            const [px, py] = s.pockets[p];
            const dl = Math.hypot(px - b.x, py - b.y) || 1;
            const ux = (px - b.x) / dl, uy = (py - b.y) / dl;
            const ax = b.x - ux * (BILLE_R + t.r + 1.6), ay = b.y - uy * (BILLE_R + t.r + 1.6);
            if (ax < 0.6 || ay < 0.6 || ax > W - 0.6 || ay > H - 0.6 || isSolidTank(tileAt(this.tiles, Math.floor(ax), Math.floor(ay)))) continue;
            if (!this.lineClear(b.x, b.y, px - ux * 0.5, py - uy * 0.5)) continue;
            const sc = Math.hypot(ax - t.x, ay - t.y) + dl * 0.35 - (b.kind === 0 ? 3 : 0) + ((b.id * 5 + p * 3 + t.id) % 4) * 0.2;
            if (sc < bs) { bs = sc; best = [b.id, p, 0]; }
          }
        }
        plan = best;
        if (plan) this.cuePlans.set(t.id, plan); else this.cuePlans.delete(t.id);
        ball = plan ? s.balls.find((b) => b.id === plan![0]) : undefined;
      }
      if (!plan || !ball) continue;
      const [px, py] = s.pockets[plan[1]];
      const dl = Math.hypot(px - ball.x, py - ball.y) || 1;
      const ux = (px - ball.x) / dl, uy = (py - ball.y) / dl;
      const dx = ball.x - t.x, dy = ball.y - t.y, d = Math.hypot(dx, dy) || 1;
      const behind = (dx * ux + dy * uy) / d;
      // lined up within what the pocket forgives: the shot
      if (d < 9 && behind > Math.cos(Math.min(0.3, 0.7 / dl)) && this.lineClear(t.x, t.y, ball.x, ball.y)) {
        const seg = { x0: t.x, y0: t.y, x1: ball.x, y1: ball.y };
        const blocked = s.balls.some((o) => o !== ball && segCircle(seg, o.x, o.y, BILLE_R + BULLET_R) >= 0) || this.tanks.some((o) => o !== t && o.alive && segCircle(seg, o.x, o.y, o.r + BULLET_R) >= 0);
        if (!blocked) ai.kick = Math.atan2(dy, dx);
      }
      // where to drive: behind the ball, on the line from the pocket
      let gx = ball.x - ux * (BILLE_R + t.r + 1.6), gy = ball.y - uy * (BILLE_R + t.r + 1.6);
      gx = Math.max(0.5, Math.min(W - 0.5, gx)); gy = Math.max(0.5, Math.min(H - 0.5, gy));
      let cell = Math.floor(gy) * W + Math.floor(gx);
      if (isSolidTank(this.tiles[cell])) cell = Math.floor(t.y) * W + Math.floor(t.x);
      if (cell !== ai.goal) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
    }
  }

  /** For the snapshots: the balls on the table and the points of the round. */
  netBillard(): number[] | undefined {
    return this.billard ? encodeBillard(this.billard) : undefined;
  }

  // -------------------------------------------------------------- « Le puzzle » (iteration 91)

  /** The pieces come loose on schedule, wobble a moment, then fall. */
  stepPuzzle(dt: number) {
    const p = this.puzzle!;
    p.time += dt;
    while (p.next < p.order.length && p.time >= p.nextAt) {
      const i = p.order[p.next++];
      p.nextAt += puzzleGap(p.next);
      if (pieceEmpty(this.tiles, i)) { p.gone.add(i); continue; } // nothing left on it to drop
      p.loose.set(i, PUZZLE_WARN);
      this.events.push(['piece', i, 0]);
      for (const t of this.tanks) if (t.ai && t.alive && p.loose.has(pieceAt(t.x, t.y))) { t.ai.path = []; t.ai.pathT = 0; } // replan off it
    }
    for (const [i, left] of p.loose) {
      if (left > dt) { p.loose.set(i, left - dt); continue; }
      p.loose.delete(i);
      this.dropPiece(i);
    }
  }

  /** A piece falls: its cells become pits; tanks, mines and crates on it fall with it, its walls too. */
  dropPiece(i: number) {
    const p = this.puzzle!;
    p.gone.add(i);
    const cells = pieceCells(i);
    for (const c of cells) this.tiles[c] = Tile.Hole;
    this.events.push(['piece', i, 1]);
    const on = (x: number, y: number) => cells.includes(cellOf(x, y));
    for (const t of this.tanks) {
      if (!t.alive || under(t)) continue;
      if (on(t.x, t.y)) { t.buffs.shield = false; t.buffs.invuln = 0; this.killTank(t, undefined, KO_FALL); } // no shield holds you over the void
      else [t.x, t.y] = resolveCircle(this.tiles, t.x, t.y, t.r); // half over the edge: pushed back onto the floor
    }
    for (const o of this.mines) if (!o.dead && on(o.x, o.y)) o.dead = true;
    for (const c of this.bonuses) if (!c.dead && on(c.x, c.y)) c.dead = true;
  }

  /** Is that cell on a loose piece (about to fall)? */
  looseCell(c: number): boolean {
    const p = this.puzzle;
    return !!p && p.loose.size > 0 && p.loose.has(pieceAt((c % W) + 0.5, Math.floor(c / W) + 0.5));
  }

  // -------------------------------------------------------------- « Les renforts » (iteration 78)

  /**
   * The building sites around the fort: one turret per site, standing (up) or not yet raised (a dead tank, drawn as a
   * building site), and the team's pile of planks. Call once the fort is on the table.
   */
  siegeWorks(sites: [number, number][], up: boolean[], stock = 0) {
    const fort = this.tanks.find((t) => t.kind === 'fort');
    if (!fort) return;
    this.siteIds = sites.map(([x, y], i) => {
      const t = this.addTank('turret', fort.team, x, y, 0);
      t.body = t.turret = Math.atan2(y - fort.y, x - fort.x);
      if (t.ai) t.ai.aim = t.ai.wanderAim = t.turret;
      if (!up[i]) t.alive = false;
      t.fireCd = 1 + i * 0.3;
      return t.id;
    });
    this.plankStock = Math.max(0, Math.min(PLANKS_PER_TURRET - 1, Math.floor(stock)));
  }

  /** Which turrets stand (in site order). */
  turretsUp(): boolean[] {
    return this.siteIds.map((id) => !!this.tankById(id)?.alive);
  }

  /** An enemy falls: a plank drops where it stood (a boss drops a stack, scattered round it). */
  private dropPlanks(t: Tank) {
    if (!this.siteIds.length || t.kind === 'turret' || t.kind === 'fort' || t.kind === 'wagon') return;
    const fort = this.tanks.find((o) => o.kind === 'fort');
    if (!fort || t.team === fort.team || under(t)) return;
    const n = t.boss ? PLANK_BOSS : 1;
    for (let i = 0; i < n; i++) {
      let x = t.x, y = t.y;
      if (n > 1) {
        const a = (i / n) * Math.PI * 2 + t.id;
        const px = t.x + Math.cos(a) * 0.9, py = t.y + Math.sin(a) * 0.9;
        const cx = Math.floor(px), cy = Math.floor(py);
        if (cx >= 0 && cy >= 0 && cx < W && cy < H && this.tiles[cy * W + cx] === Tile.Empty) { x = px; y = py; }
      }
      const p: Plank = { id: this.plankId++, x: r2(x), y: r2(y), t: PLANK_LIFE };
      this.planks.push(p);
      this.events.push(['plank', p.x, p.y, t.id, this.plankStock, 3]);
    }
  }

  /** The planks rot away, the defenders pick them up, and a full pile raises a turret (or mends the fort). */
  private stepPlanks(dt: number) {
    const fort = this.tanks.find((o) => o.kind === 'fort');
    if (!fort) return;
    for (const p of this.planks) {
      p.t -= dt;
      if (p.t <= 0) { this.events.push(['plank', p.x, p.y, 0, this.plankStock, 4]); continue; }
      for (const t of this.tanks) {
        if (!t.alive || t.kind !== 'player' || t.team !== fort.team || under(t)) continue;
        if ((t.x - p.x) ** 2 + (t.y - p.y) ** 2 > PLANK_REACH * PLANK_REACH) continue;
        p.t = 0;
        this.plankStock++;
        this.events.push(['plank', p.x, p.y, t.id, this.plankStock, 0]);
        if (this.plankStock >= PLANKS_PER_TURRET) this.raiseTurret(fort, t);
        break;
      }
    }
    this.planks = this.planks.filter((p) => p.t > 0);
    this.plankBrains(fort);
  }

  /** A full pile: a turret rises on the free site nearest to the carrier, or (all four standing) the fort is mended. */
  private raiseTurret(fort: Tank, by: Tank) {
    let site: Tank | undefined, bd = Infinity;
    for (const id of this.siteIds) {
      const s = this.tankById(id);
      if (!s || s.alive) continue;
      // a site with a tank parked on it waits for the next pile
      if (this.tanks.some((o) => o.alive && o !== s && Math.hypot(o.x - s.x, o.y - s.y) < o.r + s.r)) continue;
      const d = Math.hypot(s.x - by.x, s.y - by.y);
      if (d < bd) { bd = d; site = s; }
    }
    if (site) {
      this.plankStock -= PLANKS_PER_TURRET;
      site.alive = true;
      site.hp = site.maxHp;
      site.buffs.invuln = 0.6;
      site.fireCd = 0.8;
      site.chill = site.netted = site.dizzy = site.cracker = site.bubbled = undefined;
      this.events.push(['plank', r2(site.x), r2(site.y), site.id, this.plankStock, 1]);
      return;
    }
    if (fort.hp < fort.maxHp && fort.alive) {
      this.plankStock -= PLANKS_PER_TURRET;
      fort.hp = Math.min(fort.maxHp, fort.hp + FORT_MEND);
      this.events.push(['plank', r2(fort.x), r2(fort.y), fort.id, this.plankStock, 2]);
      return;
    }
    this.plankStock = PLANKS_PER_TURRET - 1; // nothing to do with it yet: the pile waits, full but one
  }

  /** AI defenders drive over the planks lying near them (one plank each), fighting on the way. */
  private plankBrains(fort: Tank) {
    const taken = new Set<number>();
    for (const t of this.tanks) {
      if (!t.ai || t.kind !== 'player' || t.team !== fort.team) continue;
      const had = this.plankGoals.get(t.id);
      let cell: number | undefined, bd = PLANK_LOOK;
      if (t.alive && !t.follow) {
        for (const p of this.planks) {
          const c = Math.floor(p.y) * W + Math.floor(p.x);
          if (taken.has(c)) continue;
          const d = Math.hypot(p.x - t.x, p.y - t.y);
          if (d < bd) { bd = d; cell = c; }
        }
      }
      if (cell !== undefined) {
        taken.add(cell);
        this.plankGoals.set(t.id, cell);
        if (t.ai.goal !== cell) { t.ai.goal = cell; t.ai.path = []; t.ai.pathT = 0; }
      } else if (had !== undefined) {
        this.plankGoals.delete(t.id);
        if (t.ai.goal === had) { t.ai.goal = undefined; t.ai.path = []; t.ai.pathT = 0; }
      }
    }
  }

  /** The planks for the snapshots: [pile, planks needed, then id, x, y, tenths left…] (undefined: no building sites). */
  netPlanks(): number[] | undefined {
    if (!this.siteIds.length) return undefined;
    const out = [this.plankStock, PLANKS_PER_TURRET];
    for (const p of this.planks) out.push(p.id, p.x, p.y, Math.ceil(p.t * 10));
    return out;
  }

  // -------------------------------------------------------------- « Les moulins » (iteration 63)

  /** The sails turn: steadily on a still day, with the gusts in the wind (a squall of the blizzard makes them race). */
  stepMills(dt: number) {
    this.millSpin = millSpeed(this.wind === undefined ? undefined : Math.min(1.4, gustAt(this.tick) * (1 + BLIZZARD_PUSH * this.whiteout)));
    let gone = false;
    for (const m of this.mills) {
      if (m.owner !== undefined) {
        // « Le Grand Moulin » (iteration 65): the sails ride on the boss, faster once it is enraged; they fall with it
        const o = this.tankById(m.owner);
        if (!o || !o.alive) { gone = true; continue; }
        m.x = o.x; m.y = o.y;
        m.w = GRAND_MILL_SPIN[o.boss?.rage ? 1 : 0];
      }
      m.a = wrapAngle(m.a + millW(m, this.millSpin) * dt);
    }
    if (gone) this.mills = this.mills.filter((m) => m.owner === undefined || this.tankById(m.owner)?.alive);
  }

  /**
   * A shell that meets a sail is batted away: it ricochets off it (one bounce used up, like off a wall) and the sail that
   * catches up with it sends it off along its sweep; a shell of stars bursts into stars. True when the shell is gone.
   */
  sailBat(b: Bullet): boolean {
    for (let k = 0; k < this.mills.length; k++) {
      const m = this.mills[k];
      if (m.owner === b.owner) continue; // the Grand Moulin's own shells fly out between its sails (iteration 65)
      const sail = sailAt(m.a, m.x, m.y, b.x, b.y, BULLET_R, m.r, m.hub);
      if (Number.isNaN(sail)) continue;
      if (b.mirage) { this.poofShell(b); return true; }
      const o = batShell(sail, millW(m, this.millSpin), m.x, m.y, b.x, b.y, b.vx, b.vy);
      this.events.push(['sail', r2(o.x), r2(o.y), k, b.owner]);
      b.bounces--;
      b.hits = (b.hits ?? 0) + 1;
      b.batted = true;
      if (b.bounces < 0 || bulletBlocked(this.tiles, o.x, o.y, BULLET_R)) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); return true; }
      b.x = o.x; b.y = o.y; b.vx = o.vx; b.vy = o.vy;
      return false;
    }
    return false;
  }

  /** The angles of the sails, for the snapshot (undefined on a table without a mill: older tabs never see the field). */
  netMills(): number[] | undefined {
    return this.mills.length ? this.mills.map((m) => r2(m.a)) : undefined;
  }

  // -------------------------------------------------------------- « Les haies » (iteration 85)

  /** A shell that moved from (ox, oy) into a whole hedge is swallowed (true), and trims it; a heavy shell or a bowling ball trims it and goes on. */
  hedgeStep(b: Bullet, ox: number, oy: number): boolean {
    const c = cellOf(b.x, b.y);
    if (c < 0 || this.tiles[c] !== Tile.Hedge || c === cellOf(ox, oy)) return false;
    this.trimHedge(c, b.x, b.y);
    if (b.heavy || b.bowl) return false;
    if (b.mirage) { this.poofShell(b); return true; }
    b.dead = true;
    this.hedgeBites++;
    return true;
  }

  /** The hedge of that cell is trimmed down to a stump (a burst of leaves from (x, y)), and grows back HEDGE_REGROW later. */
  trimHedge(cell: number, x: number, y: number) {
    if (this.tiles[cell] !== Tile.Hedge) return;
    this.tiles[cell] = Tile.HedgeCut;
    this.hedgeGrow.set(cell, HEDGE_REGROW);
    this.events.push(['hedge', cell % W, Math.floor(cell / W), 0, r2(x), r2(y)]);
  }

  /** A blast at (x, y) of radius R trims every hedge around it. */
  blastHedges(x: number, y: number, R: number) {
    for (let cy = Math.floor(y - R - 1); cy <= Math.floor(y + R + 1); cy++) {
      for (let cx = Math.floor(x - R - 1); cx <= Math.floor(x + R + 1); cx++) {
        if (tileAt(this.tiles, cx, cy) === Tile.Hedge && Math.hypot(cx + 0.5 - x, cy + 0.5 - y) < R + 0.35) this.trimHedge(cy * W + cx, x, y);
      }
    }
  }

  /** The trimmed hedges grow back (a tank inside is hidden again at once). */
  stepHedges(dt: number) {
    for (const [cell, left] of this.hedgeGrow) {
      if (left > dt) { this.hedgeGrow.set(cell, left - dt); continue; }
      this.hedgeGrow.delete(cell);
      if (this.tiles[cell] !== Tile.HedgeCut) continue;
      this.tiles[cell] = Tile.Hedge;
      this.events.push(['hedge', cell % W, Math.floor(cell / W), 1]);
    }
  }

  // -------------------------------------------------------------- « Les tonneaux » (iteration 118)

  /** A shell (or a ball, a marble) at (x, y) of radius r runs into kegs: each one it touches is lit. True when it touched one. */
  hitKeg(x: number, y: number, by: number, r = BULLET_R): boolean {
    let hit = false;
    for (let fy = Math.floor(y - r); fy <= Math.floor(y + r); fy++) {
      for (let fx = Math.floor(x - r); fx <= Math.floor(x + r); fx++) {
        if (tileAt(this.tiles, fx, fy) !== Tile.Keg) continue;
        hit = true;
        this.lightKeg(fy * W + fx, by, KEG_FUSE, 1);
      }
    }
    return hit;
  }

  /** A blast at (x, y) of radius R lights the kegs around it; they go off a moment later (a chain, one after the other). */
  blastKegs(x: number, y: number, R: number, by: number, n = 1) {
    for (let cy = Math.floor(y - R - 1); cy <= Math.floor(y + R + 1); cy++) {
      for (let cx = Math.floor(x - R - 1); cx <= Math.floor(x + R + 1); cx++) {
        if (tileAt(this.tiles, cx, cy) !== Tile.Keg || Math.hypot(cx + 0.5 - x, cy + 0.5 - y) >= R + KEG_REACH) continue;
        this.lightKeg(cy * W + cx, by, KEG_CHAIN, n);
      }
    }
  }

  /** The keg of that cell is lit: it bursts fuse seconds later (a keg already lit keeps the shorter fuse). */
  lightKeg(cell: number, by: number, fuse: number, n: number) {
    if (this.tiles[cell] !== Tile.Keg) return;
    const lit = this.kegFuses.find((k) => k.cell === cell);
    if (lit) { if (fuse < lit.fuse) lit.fuse = fuse; return; }
    this.kegFuses.push({ cell, fuse, by, n });
    this.events.push(['keg', cell % W, Math.floor(cell / W), 0, by, n]);
  }

  /** The lit kegs burn down their fuses; those at the end burst. */
  stepKegs(dt: number) {
    const due = this.kegFuses.filter((k) => (k.fuse -= dt) <= 0);
    if (!due.length) return;
    this.kegFuses = this.kegFuses.filter((k) => k.fuse > 0);
    for (const k of due) this.burstKeg(k);
  }

  /**
   * « Badaboum ! »: the keg bursts like a big mine (KEG_BLAST) at the middle of its cell, the cell is floor for good, and
   * the blast lights the kegs around (through explodeMine). The blast is whoever lit the chain's.
   */
  private burstKeg(k: { cell: number; by: number; n: number }) {
    if (this.tiles[k.cell] !== Tile.Keg) return;
    const cx = k.cell % W, cy = Math.floor(k.cell / W);
    this.tiles[k.cell] = Tile.Empty;
    this.kegBursts++;
    this.events.push(['block', cx, cy]); // (tabs older than iteration 118 drew it as a wall: it simply goes)
    this.events.push(['keg', cx, cy, 1, k.by, k.n]);
    const by = this.tankById(k.by) ? k.by : undefined;
    const m: Mine = { id: -1, owner: -1, team: -1, x: cx + 0.5, y: cy + 0.5, t: 99, fuse: 0, dead: false, blast: KEG_BLAST, by, keg: k.n };
    this.explodeMine(m);
  }

  // -------------------------------------------------------------- « Les dominos » (iteration 79)

  /** A shell (or a bowling ball) at (x, y) runs into dominoes: each one it touches falls dir (away from it). */
  hitDomino(x: number, y: number, dir: number, owner: number, r = BULLET_R) {
    for (let fy = Math.floor(y - r); fy <= Math.floor(y + r); fy++) {
      for (let fx = Math.floor(x - r); fx <= Math.floor(x + r); fx++) {
        if (tileAt(this.tiles, fx, fy) === Tile.Domino) this.toppleDomino(fy * W + fx, dir, owner, 1);
      }
    }
  }

  /** A blast at (x, y) of radius R knocks over the dominoes around it, straight away from it. */
  blastDominos(x: number, y: number, R: number, owner: number) {
    for (let cy = Math.floor(y - R - 1); cy <= Math.floor(y + R + 1); cy++) {
      for (let cx = Math.floor(x - R - 1); cx <= Math.floor(x + R + 1); cx++) {
        if (tileAt(this.tiles, cx, cy) !== Tile.Domino || Math.hypot(cx + 0.5 - x, cy + 0.5 - y) >= R + 0.35) continue;
        this.toppleDomino(cy * W + cx, blastDir(x, y, cx, cy), owner, 1);
      }
    }
  }

  /** The domino of that cell starts falling dir: it lies flat at once (floor), and lands on the next cell DOMINO_FALL later. n: its rank in the chain. */
  toppleDomino(cell: number, dir: number, owner: number, n: number) {
    if (this.tiles[cell] !== Tile.Domino) return;
    this.tiles[cell] = Tile.DominoDown;
    this.dominoFalls.push({ cell, dir, t: DOMINO_FALL, owner, n });
    this.dominoDowns.set(cell, DOMINO_RESET);
    this.events.push(['domino', cell % W, Math.floor(cell / W), dir, n, owner]);
  }

  /** The falling dominoes land (on the next domino, or on whatever lies past the end of the line), the fallen ones stand up again. */
  stepDominos(dt: number) {
    if (this.dominoFalls.length) {
      const landing = this.dominoFalls.filter((f) => (f.t -= dt) <= 0);
      if (landing.length) {
        this.dominoFalls = this.dominoFalls.filter((f) => f.t > 0);
        for (const f of landing) this.landDomino(f);
      }
    }
    for (const [cell, left] of this.dominoDowns) {
      if (left > dt) { this.dominoDowns.set(cell, left - dt); continue; }
      if (this.dominoFalls.some((f) => f.cell === cell) || !this.dominoClear(cell)) { this.dominoDowns.set(cell, 0.5); continue; } // something lies on it: a little later
      this.dominoDowns.delete(cell);
      this.tiles[cell] = Tile.Domino;
      this.events.push(['domino', cell % W, Math.floor(cell / W), 4, 0, 0]);
    }
  }

  /** Nothing on the cell (tank, mine, crate, shell): a fallen domino may stand up there. */
  private dominoClear(cell: number): boolean {
    const box = [cell % W - 0.05, Math.floor(cell / W) - 0.05, cell % W + 1.05, Math.floor(cell / W) + 1.05];
    for (const t of this.tanks) if (t.alive && circleInBox(box, t.x, t.y, t.r)) return false;
    for (const m of this.mines) if (!m.dead && circleInBox(box, m.x, m.y, 0.3)) return false;
    for (const c of this.bonuses) if (!c.dead && circleInBox(box, c.x, c.y, 0.3)) return false;
    for (const b of this.bullets) if (!b.dead && circleInBox(box, b.x, b.y, 0.3)) return false;
    for (const pl of this.planks) if (circleInBox(box, pl.x, pl.y, 0.3)) return false;
    return true;
  }

  /** A domino lands: on a standing domino, which falls in turn; otherwise it crushes what lies where it lands. */
  private landDomino(f: { cell: number; dir: number; owner: number; n: number }) {
    const cx = f.cell % W, cy = Math.floor(f.cell / W);
    const [dx, dy] = DOMINO_DIRS[f.dir];
    const nx = cx + dx, ny = cy + dy;
    const next = tileAt(this.tiles, nx, ny);
    if (next === Tile.Domino) { this.toppleDomino(ny * W + nx, f.dir, f.owner, f.n + 1); return; }
    if (next === Tile.Keg) { this.lightKeg(ny * W + nx, f.owner, KEG_CHAIN, 1); return; } // « Les tonneaux » (iteration 118): the last domino knocks into a keg and lights it
    this.events.push(['domino', nx, ny, 5, f.n, f.owner]);
    if (isFragile(next)) { this.tiles[ny * W + nx] = Tile.Empty; this.events.push(['block', nx, ny]); } // a cork block (or a snowman) is flattened
    const box = crushBox(cx, cy, f.dir);
    const killer = this.tankById(f.owner);
    for (const t of this.tanks) if (t.alive && !under(t) && !this.inTunnel(t) && circleInBox(box, t.x, t.y, t.r * 0.7)) this.killTank(t, killer, KO_DOMINO, f.n);
    for (const m of this.mines) {
      if (m.dead || !circleInBox(box, m.x, m.y, 0.2)) continue;
      if (m.fuse < 0 || m.fuse > 0.05) m.fuse = 0.05;
      m.by ??= f.owner;
    }
  }

  // -------------------------------------------------------------- « Le phare » (iteration 73)

  /**
   * The lanterns turn; whoever a beam sweeps over (out of a tunnel) is given away to the whole table for BEACON_REVEAL
   * seconds, through the night, the mist, the flour and the squalls (see canSee: it is the muzzle flash's `reveal`).
   */
  stepBeacons(dt: number) {
    for (const bc of this.beacons) {
      bc.a = wrapAngle(bc.a + bc.dir * BEACON_SPIN * dt);
      if (bc.cool > 0) bc.cool -= dt;
    }
    for (const t of this.tanks) {
      if (!t.alive || under(t) || this.inTunnel(t)) { t.lit = false; continue; }
      let lit = false;
      for (const bc of this.beacons) if (inBeam(bc.a, bc.x, bc.y, t.x, t.y, t.r * 0.6)) { lit = true; break; }
      if (lit) {
        if (!t.lit) this.beamCatches++;
        if (t.reveal < BEACON_REVEAL) t.reveal = BEACON_REVEAL;
      }
      t.lit = lit;
    }
  }

  /** A shell at (x, y) runs into a lighthouse: its lantern turns the other way (once per BEACON_COOL). */
  hitBeacon(x: number, y: number, owner: number) {
    for (const [cx, cy] of [[x - BULLET_R, y - BULLET_R], [x + BULLET_R, y - BULLET_R], [x - BULLET_R, y + BULLET_R], [x + BULLET_R, y + BULLET_R]]) {
      const fx = Math.floor(cx), fy = Math.floor(cy);
      if (tileAt(this.tiles, fx, fy) !== Tile.Beacon) continue;
      const k = this.beacons.findIndex((b) => b.cell === fy * W + fx);
      const bc = this.beacons[k];
      if (!bc || bc.cool > 0) return;
      bc.dir = -bc.dir;
      bc.cool = BEACON_COOL;
      this.events.push(['beacon', fx, fy, bc.dir, owner]);
      return;
    }
  }

  /** The angles of the beams, for the snapshot (undefined on a table without a lighthouse: older tabs never see the field). */
  netBeacons(): number[] | undefined {
    return this.beacons.length ? this.beacons.map((b) => r2(b.a)) : undefined;
  }

  // -------------------------------------------------------------- « Les réverbères » (iteration 62)

  /** A shell at (x, y) runs into a lit street lamp: its globe breaks, the lamp goes dark (the shell bounces off the post). */
  hitLamp(x: number, y: number, owner: number) {
    for (const [cx, cy] of [[x - BULLET_R, y - BULLET_R], [x + BULLET_R, y - BULLET_R], [x - BULLET_R, y + BULLET_R], [x + BULLET_R, y + BULLET_R]]) {
      const fx = Math.floor(cx), fy = Math.floor(cy);
      if (tileAt(this.tiles, fx, fy) !== Tile.Lamp) continue;
      this.breakLamp(fy * W + fx, owner);
      return;
    }
  }

  /** The lamp of cell i goes dark for LAMP_OUT seconds (owner: who broke it, 0 for nobody). */
  breakLamp(i: number, owner: number) {
    if (this.tiles[i] !== Tile.Lamp) return;
    this.tiles[i] = Tile.LampOff;
    this.lampOut.set(i, LAMP_OUT);
    this.events.push(['lamp', i % W, (i / W) | 0, 0, owner]);
  }

  /** The broken lamps flicker LAMP_WARN seconds before they come back on, then light up again. */
  stepLamps(dt: number) {
    for (const [i, t] of this.lampOut) {
      const n = t - dt;
      if (t > LAMP_WARN && n <= LAMP_WARN) this.events.push(['lamp', i % W, (i / W) | 0, 2, 0]);
      if (n > 0) { this.lampOut.set(i, n); continue; }
      this.lampOut.delete(i);
      this.tiles[i] = Tile.Lamp;
      this.events.push(['lamp', i % W, (i / W) | 0, 1, 0]);
    }
  }

  /** Is (x, y) in the pool of light of a lit street lamp? (At night, whoever stands there is seen from the whole table.) */
  inLamplight(x: number, y: number): boolean {
    for (const i of this.lamps) {
      if (this.tiles[i] !== Tile.Lamp) continue;
      if ((x - (i % W) - 0.5) ** 2 + (y - ((i / W) | 0) - 0.5) ** 2 < LAMP_R * LAMP_R) return true;
    }
    return false;
  }

  // -------------------------------------------------------------- « Les interrupteurs » (iteration 40)

  /** A shell at (x, y) runs into a switch block: every gate flips (once per SWITCH_COOLDOWN). */
  pressSwitch(x: number, y: number, owner: number) {
    if (this.switchCd > 0) return;
    for (const [cx, cy] of [[x - BULLET_R, y - BULLET_R], [x + BULLET_R, y - BULLET_R], [x - BULLET_R, y + BULLET_R], [x + BULLET_R, y + BULLET_R]]) {
      const fx = Math.floor(cx), fy = Math.floor(cy);
      if (tileAt(this.tiles, fx, fy) !== Tile.Switch) continue;
      this.flipGates(fx, fy, owner);
      return;
    }
  }

  /** Flip the switches (from the switch block at cx, cy): raised gates sink at once, lowered ones rise when they can. */
  flipGates(cx: number, cy: number, owner = 0) {
    this.flips++;
    this.switchCd = SWITCH_COOLDOWN;
    this.events.push(['flip', cx, cy, this.flips & 1, owner]);
    // « Les ponts-levis » (iteration 48): the conveyor belts of the table turn round too (the client does the same on 'flip')
    if (this.belts.length) reverseBelts(this.belts);
    for (const m of this.mills) m.dir = -m.dir; // « Les moulins » (iteration 63): and the sails turn the other way
    for (let i = 0; i < W * H; i++) {
      const t = this.tiles[i];
      if (isMirror(t)) {
        // « Les miroirs » (iteration 57): every mirror turns a quarter turn on its pivot
        this.tiles[i] = t === Tile.MirrorA ? Tile.MirrorB : Tile.MirrorA;
        this.events.push(['mirror', i % W, (i / W) | 0, this.tiles[i]]);
        continue;
      }
      if (!isSwitchable(t)) continue;
      if (gateUp(t)) {
        this.tiles[i] = gateFlipped(t);
        this.events.push(['gate', i % W, (i / W) | 0, this.tiles[i]]);
      } else if (this.gateWait.has(i)) this.gateWait.delete(i); // it was still waiting to rise: it stays down
      else if (!this.raiseGate(i)) this.gateWait.add(i);
    }
  }

  /** Raise the lowered gate (or drawbridge, iteration 48) of cell i, unless a tank, a mine or a crate sits on it. Shells inside a gate pop. */
  raiseGate(i: number): boolean {
    const cx = i % W, cy = (i / W) | 0;
    const near = (x: number, y: number, r: number) => {
      const px = Math.max(cx, Math.min(cx + 1, x)), py = Math.max(cy, Math.min(cy + 1, y));
      return (px - x) ** 2 + (py - y) ** 2 < r * r;
    };
    if (this.tanks.some((t) => t.alive && !under(t) && near(t.x, t.y, t.r + 0.02))) return false;
    // nor where a Sauterelle in the air is about to land (iteration 41)
    if (this.tanks.some((t) => t.alive && t.hop && t.hop.air >= 0 && near(t.hop.x1, t.hop.y1, t.r + 0.02))) return false;
    if (this.mines.some((m) => !m.dead && near(m.x, m.y, MINE_R))) return false;
    if (this.bonuses.some((c) => near(c.x, c.y, 0.3))) return false;
    if (this.flags?.some((f) => near(f.x, f.y, 0.3))) return false;
    const lift = isDrawbridge(this.tiles[i]);
    this.tiles[i] = gateFlipped(this.tiles[i]);
    this.events.push(['gate', cx, cy, this.tiles[i]]);
    if (lift) return true; // a drawbridge rising leaves the shells flying over the pit alone
    for (const b of this.bullets) {
      if (!b.dead && near(b.x, b.y, BULLET_R)) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); }
    }
    return true;
  }

  /** The switches cool down; gates that were waiting rise as soon as their cell is clear. */
  stepGates(dt: number) {
    if (this.switchCd > 0) this.switchCd -= dt;
    for (const i of this.gateWait) if (this.raiseGate(i)) this.gateWait.delete(i);
  }

  // -------------------------------------------------------------- « La chasse aux caisses » (iteration 37)

  /** The clock of the round, the tanks coming back at their corner, and the golden crate in the last seconds. */
  stepHunt(dt: number) {
    const h = this.hunt!;
    h.time += dt;
    this.ctfRespawn(dt, HUNT_RESPAWN);
    if (!h.gold && h.time >= HUNT_ROUND - HUNT_GOLD_AT) {
      h.gold = true;
      // in the middle of the table if it is free, anywhere otherwise
      const c = this.spawnBonus(undefined, true);
      if (c) {
        c.gold = true;
        this.events.push(['hunt', r2(c.x), r2(c.y), 0, HUNT_GOLD, 0]);
        for (const o of this.tanks) if (o.alive && o.ai && o.kind === 'player') o.ai.pathT = Math.min(o.ai.pathT, 0.3); // everyone heads for it
      }
    }
  }

  /** A crate picked up in a hunt: a point (three for the golden one). */
  private huntScore(t: Tank, c: Bonus) {
    const h = this.hunt!;
    const n = c.gold ? HUNT_GOLD : 1;
    const total = (h.got.get(t.id) ?? 0) + n;
    h.got.set(t.id, total);
    this.events.push(['hunt', r2(c.x), r2(c.y), t.id, n, total]);
  }

  /** A tank destroyed in a hunt drops one of its crates where it fell. */
  private huntDrop(t: Tank) {
    const h = this.hunt!;
    const n = h.got.get(t.id) ?? 0;
    if (n <= 0) return;
    h.got.set(t.id, n - 1);
    this.dropLoot(t, BONUS_KINDS[Math.floor(Math.random() * BONUS_KINDS.length)], false);
    this.events.push(['hunt', r2(t.x), r2(t.y), t.id, -1, n - 1]);
  }

  /** Crates of each tank this round, for the snapshots: flat pairs [tankId, crates]. */
  netHunt(): number[] | undefined {
    if (!this.hunt) return undefined;
    const out: number[] = [];
    for (const t of this.tanks) if (t.kind === 'player') out.push(t.id, this.hunt.got.get(t.id) ?? 0);
    return out;
  }

  // -------------------------------------------------------------- « La couronne » (iteration 50)

  /**
   * The crown follows the one who wears it (and falls with it), its reign counts; a dropped crown flies home after a
   * while; any tank driving over a free crown puts it on. Destroyed tanks come back at their corner.
   */
  stepCrown(dt: number) {
    const c = this.crown!;
    c.time += dt;
    this.ctfRespawn(dt, CROWN_RESPAWN);
    if (c.cool > 0) c.cool -= dt;
    if (c.state === 1) {
      const t = this.tankById(c.holder);
      if (!t || !t.alive) {
        // hit while crowned: it rolls off where the tank fell
        c.state = 2; c.dropT = 0; c.cool = CROWN_COOL; c.holder = 0;
        this.events.push(['crown', r2(c.x), r2(c.y), t?.id ?? 0, 1]);
      } else {
        c.x = t.x; c.y = t.y;
        if (!c.winner) {
          const n = (c.held.get(t.id) ?? 0) + dt;
          c.held.set(t.id, n);
          if (!c.warned && n >= CROWN_HOLD - CROWN_WARN) {
            c.warned = true;
            this.events.push(['crown', r2(t.x), r2(t.y), t.id, 4]); // five seconds from the throne: everyone at it!
          }
          if (n >= CROWN_HOLD) {
            c.winner = t.id;
            this.events.push(['crown', r2(t.x), r2(t.y), t.id, 3]);
          }
        }
      }
    } else if (c.state === 2) {
      c.dropT += dt;
      if (c.dropT >= CROWN_RETURN) {
        c.state = 0; c.dropT = 0; c.x = c.hx; c.y = c.hy;
        this.events.push(['crown', r2(c.hx), r2(c.hy), 0, 2]);
      }
    }
    if (c.state !== 1 && c.cool <= 0 && !c.winner) {
      for (const t of this.tanks) {
        if (!t.alive || t.kind !== 'player' || under(t) || Math.hypot(t.x - c.x, t.y - c.y) > CROWN_GRAB + t.r * 0.4) continue;
        c.state = 1; c.holder = t.id; c.dropT = 0; c.x = t.x; c.y = t.y;
        c.warned = (c.held.get(t.id) ?? 0) >= CROWN_HOLD - CROWN_WARN;
        this.events.push(['crown', r2(t.x), r2(t.y), t.id, 0]);
        this.botSay(t, EMOTE_HEHE); // a rival that grabs the crown gloats
        break;
      }
    }
    this.crownBrains();
  }

  /** AI tanks of a crown round: a free crown draws them all, a crowned tank is hunted down; the one wearing it just fights. */
  private crownBrains() {
    const c = this.crown!;
    const king = c.state === 1 ? this.tankById(c.holder) : undefined;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const goal = c.state !== 1 ? c : king && king !== t ? king : undefined;
      const cell = goal ? Math.floor(goal.y) * W + Math.floor(goal.x) : undefined;
      if (cell !== t.ai.goal) { t.ai.goal = cell; t.ai.path = []; t.ai.pathT = 0; }
    }
  }

  /** The crown for the snapshots: [x, y, holder, state, tenths before it flies home, then pairs (tankId, tenths of reign)]. */
  netCrown(): number[] | undefined {
    const c = this.crown;
    if (!c) return undefined;
    const out = [r2(c.x), r2(c.y), c.holder, c.state, c.state === 2 ? Math.max(0, Math.ceil((CROWN_RETURN - c.dropT) * 10)) : 0];
    for (const t of this.tanks) if (t.kind === 'player') out.push(t.id, Math.floor((c.held.get(t.id) ?? 0) * 10));
    return out;
  }

  // -------------------------------------------------------------- « La peinture » (iteration 67)

  /** The clock of the round, the tanks coming back at their corner, and the trail of paint under every tank. */
  stepPaint(dt: number) {
    const p = this.paint!;
    p.time += dt;
    this.ctfRespawn(dt, PAINT_RESPAWN);
    for (const t of this.tanks) if (t.alive && t.kind === 'player' && !under(t)) this.paintDisc(t.x, t.y, 0.55, t.id);
    this.paintBrains();
  }

  /** Every paintable cell whose middle lies within r of (x, y) takes the colour of that tank. */
  paintDisc(x: number, y: number, r: number, id: number) {
    const p = this.paint;
    if (!p || !id) return;
    const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(W - 1, Math.floor(x + r));
    const y0 = Math.max(0, Math.floor(y - r)), y1 = Math.min(H - 1, Math.floor(y + r));
    for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
      const i = cy * W + cx;
      if (p.grid[i] === id || !paintable(this.tiles[i]) || Math.hypot(cx + 0.5 - x, cy + 0.5 - y) > r) continue;
      p.grid[i] = id;
      p.dirty = true;
    }
  }

  /** A shell of a paint round leaves a blot where it hits a wall (a ricochet, or its last bounce). */
  private paintShell(b: Bullet) {
    if (!this.paint || b.mirage) return;
    this.paintDisc(b.x, b.y, PAINT_SPLASH, b.owner);
    this.events.push(['splat', r2(b.x), r2(b.y), b.owner, 0]);
  }

  /**
   * AI tanks of a paint round: they drive to the nearest patch of floor that is not their colour yet (the more of it
   * around, the better), and pick a new one once there, or now and then. They still shoot at whatever they see.
   */
  private paintBrains() {
    const p = this.paint!;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const old = t.ai.goal;
      const ox = old !== undefined ? (old % W) + 0.5 : 0, oy = old !== undefined ? ((old / W) | 0) + 0.5 : 0;
      const stale = old === undefined || Math.hypot(ox - t.x, oy - t.y) < 0.8 || p.grid[old] === t.id || (this.tick + t.id * 11) % 75 === 0;
      if (!stale) continue;
      let best = -1, bs = -Infinity;
      for (let cy = 1; cy < H - 1; cy++) for (let cx = 1; cx < W - 1; cx++) {
        const i = cy * W + cx;
        if (this.tiles[i] !== Tile.Empty || (this.belts[i] ?? 0) === QUICK || p.grid[i] === t.id) continue;
        let fresh = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const j = i + dy * W + dx;
          if (paintable(this.tiles[j]) && p.grid[j] !== t.id) fresh++;
        }
        const d = Math.hypot(cx + 0.5 - t.x, cy + 0.5 - t.y);
        if (d < 1.2) continue;
        const s = fresh * 0.5 + (p.grid[i] ? 0.8 : 0) - d * 0.35 + ((cx * 7 + cy * 13 + t.id * 5 + (this.tick >> 4)) % 7) * 0.12;
        if (s > bs) { bs = s; best = i; }
      }
      const cell = best >= 0 ? best : undefined;
      if (cell !== t.ai.goal) { t.ai.goal = cell; t.ai.path = []; t.ai.pathT = 0; }
    }
  }

  /** The canvas for the snapshots, every PAINT_NET ticks when it changed (undefined otherwise: the clients keep theirs). */
  netPaint(force = false): string | undefined {
    const p = this.paint;
    if (!p) return undefined;
    if (!force && (!p.dirty || this.tick % PAINT_NET !== 0)) return undefined;
    p.dirty = false;
    p.net = encodePaint(p.grid);
    return p.net;
  }

  // -------------------------------------------------------------- « Le flipper » (iteration 72)

  /** The clock of the round, the tanks coming back at their corner, and the AI rivals heading for the golden bumper. */
  stepFlip(dt: number) {
    this.flip!.time += dt;
    this.ctfRespawn(dt, FLIP_RESPAWN);
    this.flipBrains();
  }

  /** Points for a tank: `what` 0 a kick, 1 the jackpot, 2 a tank destroyed (the floater over the spot says which). */
  flipScore(t: Tank, pts: number, x: number, y: number, what: number) {
    const f = this.flip;
    if (!f || pts <= 0) return;
    f.pts.set(t.id, (f.pts.get(t.id) ?? 0) + pts);
    this.events.push(['pinball', r2(x), r2(y), t.id, pts, what]);
  }

  /** A shell of a pinball round bounced off a bumper: points for its owner, five times more on the golden one. */
  private flipBump(b: Bullet, cell: number, x: number, y: number) {
    const f = this.flip!;
    const owner = this.tankById(b.owner);
    if (!owner || owner.kind !== 'player') return;
    const gold = cell === f.gold;
    this.flipScore(owner, flipPoints(b.kicks ?? 1, gold), x, y, gold ? 1 : 0);
    if (!gold) return;
    f.jackpots++;
    f.gold = nextGold(f, this.tick * 7 + f.jackpots * 13 + owner.id);
    this.botSay(owner, EMOTE_HEHE);
  }

  /**
   * The angle of a glancing shot at the golden bumper for an AI tank (undefined: none): not too far, nothing in the way,
   * aimed at one side of its round body so the shell flies off sideways (straight at it, it would come right back),
   * and never a shot whose rebounds come back at the shooter.
   */
  flipAim(t: Tank): number | undefined {
    const f = this.flip;
    if (!f || f.gold < 0 || t.spec.bounces < 0) return undefined;
    const gx = (f.gold % W) + 0.5, gy = Math.floor(f.gold / W) + 0.5;
    const d = Math.hypot(gx - t.x, gy - t.y);
    if (d < 1.6 || d > 11) return undefined;
    const ux = (gx - t.x) / d, uy = (gy - t.y) / d;
    const tip = t.r + 0.22;
    for (const o of [0.2, -0.2, 0.27, -0.27, 0.12, -0.12]) {
      const ang = Math.atan2(gy + ux * o - t.y, gx - uy * o - t.x);
      const sx = t.x + Math.cos(ang) * tip, sy = t.y + Math.sin(ang) * tip;
      if (bulletBlocked(this.tiles, sx, sy, BULLET_R)) continue;
      const seg = castRicochet(this.tiles, sx, sy, ang, 0, d + 1)[0];
      if (!seg || Math.hypot(seg.x1 - gx, seg.y1 - gy) > BUMPER_R + 0.3) continue; // something else first
      if (this.tanks.some((o2) => o2 !== t && o2.alive && segCircle(seg, o2.x, o2.y, o2.r + BULLET_R) >= 0)) continue; // a tank in the way
      const res = this.traceShot(t, ang, t.spec.bounces);
      if (res.hit === t) continue; // it would come back at us
      return ang;
    }
    return undefined;
  }

  /** Nobody in sight (a night table): aim at the golden bumper and fire if the shot is clean, and keep driving to the goal. */
  private flipIdle(t: Tank): boolean {
    const ai = t.ai!;
    if (ai.think <= 0) { ai.think = 0.3; ai.pin = this.flipAim(t); }
    if (ai.pin === undefined && ai.goal === undefined) return false;
    if (ai.pin !== undefined) {
      t.turret = rotateToward(t.turret, ai.pin, t.spec.turretSpeed * DT);
      if (Math.abs(angDiff(t.turret, ai.pin)) < 0.035 && t.fireCd <= 0 && ai.hesitate <= 0 && this.ownBullets(t) < t.spec.maxBullets && this.tryFire(t)) { ai.pin = undefined; ai.hesitate = 0.5 + Math.random() * 0.5; }
    }
    if (t.spec.speed > 0 && ai.goal !== undefined) this.aiMove(t, { x: (ai.goal % W) + 0.5, y: Math.floor(ai.goal / W) + 0.5 });
    return true;
  }

  /**
   * AI tanks of a pinball round: they drive to a spot a few tiles from the golden bumper with a clear line to it (the
   * nearer, the better), and pick another when it moves, or now and then. They still shoot at whatever they see.
   */
  private flipBrains() {
    const f = this.flip!;
    if (f.gold < 0) return;
    const gx = (f.gold % W) + 0.5, gy = Math.floor(f.gold / W) + 0.5;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const old = t.ai.goal;
      const ox = old !== undefined ? (old % W) + 0.5 : 0, oy = old !== undefined ? Math.floor(old / W) + 0.5 : 0;
      const od = Math.hypot(ox - gx, oy - gy);
      const stale = old === undefined || od < 2 || od > 6 || (this.tick + t.id * 11) % 90 === 0;
      if (!stale) continue;
      let best = -1, bs = -Infinity;
      for (let cy = 1; cy < H - 1; cy++) for (let cx = 1; cx < W - 1; cx++) {
        const i = cy * W + cx;
        if (this.tiles[i] !== Tile.Empty) continue;
        const x = cx + 0.5, y = cy + 0.5;
        const dg = Math.hypot(x - gx, y - gy);
        if (dg < 2.5 || dg > 5.5) continue;
        const seg = castRicochet(this.tiles, x, y, Math.atan2(gy - y, gx - x), 0, dg)[0]; // (lineClear would count the bumper itself as in the way)
        if (!seg || Math.hypot(seg.x1 - gx, seg.y1 - gy) > BUMPER_R + 0.3) continue;
        const s = -Math.hypot(x - t.x, y - t.y) * 0.3 - Math.abs(dg - 3.5) * 0.4 + ((cx * 7 + cy * 13 + t.id * 5 + (this.tick >> 5)) % 7) * 0.15;
        if (s > bs) { bs = s; best = i; }
      }
      const cell = best >= 0 ? best : undefined;
      if (cell !== t.ai.goal) { t.ai.goal = cell; t.ai.path = []; t.ai.pathT = 0; }
    }
  }

  /** For the snapshots: the golden bumper and the points of the round. */
  netFlip(): number[] | undefined {
    return this.flip ? encodeFlip(this.flip) : undefined;
  }

  // -------------------------------------------------------------- « Le rallye » (iteration 82)

  /**
   * The clock of the race, the tanks coming back at the last checkpoint they passed, and the checkpoints themselves: a
   * tank that drives through the arch it must pass next counts it (its own arch, the last of a lap, closes the lap).
   */
  stepRally(dt: number) {
    const r = this.race!;
    r.time += dt;
    for (const t of this.tanks) {
      if (t.kind !== 'player' || r.start.has(t.id)) continue;
      r.start.set(t.id, nearestGate(r.gates, t.x, t.y)); // its own arch: the one in front of its corner
      r.done.set(t.id, 0);
    }
    this.ctfRespawn(dt, RALLY_RESPAWN);
    if (!r.winner) {
      for (const t of this.tanks) {
        if (!t.alive || t.kind !== 'player' || under(t)) continue;
        const done = r.done.get(t.id) ?? 0;
        const g = rallyNext(r.start.get(t.id) ?? 0, done);
        const [gx, gy] = r.gates[g];
        if (Math.hypot(t.x - gx, t.y - gy) > RALLY_PASS) continue;
        const n = done + 1;
        r.done.set(t.id, n);
        r.at.set(t.id, r.time);
        this.ctfHome.set(t.id, [gx, gy]); // destroyed from now on, it comes back here
        // what: 0 a checkpoint, 1 a lap, 2 the finish line (the round is won)
        const what = n >= RALLY_TOTAL ? 2 : n % RALLY_GATES === 0 ? 1 : 0;
        this.events.push(['race', r2(gx), r2(gy), t.id, what, n]);
        if (what === 2) { r.winner = t.id; this.botSay(t, EMOTE_HEHE); break; }
      }
    }
    this.rallyBrains();
  }

  /** AI tanks of a race: always on their way to their next arch (they fight on the way). */
  private rallyBrains() {
    const r = this.race!;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const [gx, gy] = r.gates[rallyNext(r.start.get(t.id) ?? 0, r.done.get(t.id) ?? 0)];
      const cell = Math.floor(gy) * W + Math.floor(gx);
      if (cell !== t.ai.goal) { t.ai.goal = cell; t.ai.path = []; t.ai.pathT = 0; }
    }
  }

  /** For the snapshots: [id, checkpoints passed, next checkpoint, …] of every racer. */
  netRally(): number[] | undefined {
    return this.race ? encodeRally(this.race) : undefined;
  }

  // -------------------------------------------------------------- « Le pétard » (iteration 61)

  /**
   * The fuse burns on its carrier's back; driving into another tank hands it over (after a short cool-down, so it
   * cannot bounce straight back). At the end of the fuse: bang, the carrier is out, and a new one is lit a moment later
   * on a survivor. With one tank left, nothing is lit any more (the room ends the round).
   */
  stepPetard(dt: number) {
    const p = this.petard!;
    if (p.cool > 0) p.cool -= dt;
    const alive = this.tanks.filter((t) => t.alive && t.kind === 'player');
    if (p.holder) {
      const t = this.tankById(p.holder);
      if (!t || !t.alive) { p.holder = 0; p.wait = PETARD_RELIGHT; } // (left the room with it)
      else {
        p.fuse -= dt;
        if (!p.warned && p.fuse <= PETARD_WARN) {
          p.warned = true;
          this.events.push(['petard', r2(t.x), r2(t.y), t.id, 3, 0]);
        }
        if (p.fuse <= 0) { this.petardBang(t); return; }
        if (p.cool <= 0 && !under(t)) {
          for (const o of alive) {
            if (o === t || under(o) || Math.hypot(o.x - t.x, o.y - t.y) > t.r + o.r + PETARD_TOUCH) continue;
            this.petardPass(t, o, 1);
            break;
          }
        }
      }
    } else if (alive.length >= 2) {
      p.wait -= dt;
      if (p.wait <= 0) {
        const t = alive[Math.floor(Math.random() * alive.length)];
        p.holder = t.id; p.len = p.fuse = fuseLength(Math.random()); p.cool = PETARD_COOL; p.last = 0; p.warned = false;
        this.events.push(['petard', r2(t.x), r2(t.y), t.id, 0, 0]);
      }
    }
    this.petardBrains();
  }

  /** The firecracker changes hands: how 1 by bumping into the other tank, 2 with a shell, 4 with a ricochet. */
  private petardPass(from: Tank, to: Tank, how: number) {
    const p = this.petard!;
    p.holder = to.id; p.cool = PETARD_COOL; p.last = from.id;
    p.passes.set(from.id, (p.passes.get(from.id) ?? 0) + 1);
    this.events.push(['petard', r2(to.x), r2(to.y), to.id, how, from.id]);
    this.botSay(from, EMOTE_HEHE);
    if (from.ai) { from.ai.goal = undefined; from.ai.path = []; from.ai.pathT = 0; }
    if (to.ai) { to.ai.goal = undefined; to.ai.path = []; to.ai.pathT = 0; }
  }

  /** A shell (or a blast) that would destroy a tank only dazes it; the carrier's shell hands the firecracker over. */
  private petardHit(t: Tank, killer: Tank | undefined, cause: number, n: number) {
    const p = this.petard!;
    if (p.holder && killer && killer.id === p.holder && t !== killer && t.kind === 'player' && (cause === KO_SHELL || cause === KO_GHOST || cause === KO_MIRROR)) {
      this.petardPass(killer, t, n > 0 || cause === KO_MIRROR ? 4 : 2);
    }
    t.chill = PETARD_DAZE;
    t.vx = t.vy = 0;
    t.buffs.invuln = PETARD_DAZE + PETARD_SAFE;
    this.events.push(['petard', r2(t.x), r2(t.y), t.id, 5, killer?.id ?? 0]);
  }

  /** The fuse is out: the carrier is blown out of the round, and the tanks around it are dazed. */
  private petardBang(t: Tank) {
    const p = this.petard!;
    const x = t.x, y = t.y;
    p.holder = 0; p.wait = PETARD_RELIGHT; p.bangs++;
    this.events.push(['petard', r2(x), r2(y), t.id, 6, p.last]);
    t.alive = false;
    t.chill = t.netted = t.dizzy = t.bubbled = undefined;
    this.events.push(['boom', r2(x), r2(y), t.id]);
    this.events.push(['ko', t.id, p.last, KO_PETARD, 0]);
    const by = p.last ? this.tankById(p.last) : undefined;
    this.onKill?.(t, by);
    if (by) this.botSay(by, EMOTE_HEHE);
    for (const o of this.tanks) {
      if (o === t || !o.alive || under(o) || o.buffs.invuln > 0 || Math.hypot(o.x - x, o.y - y) > PETARD_BLAST + o.r * 0.4) continue;
      o.chill = PETARD_DAZE; o.vx = o.vy = 0; o.buffs.invuln = PETARD_DAZE + PETARD_SAFE;
      this.events.push(['petard', r2(o.x), r2(o.y), o.id, 5, 0]);
    }
    for (const m of this.mines) if (!m.dead && Math.hypot(m.x - x, m.y - y) < PETARD_BLAST) m.fuse = m.fuse >= 0 ? Math.min(m.fuse, 0.05) : 0.05;
  }

  /** Is o worth a shell from the AI tank t? The carrier aims at whoever is not dazed, the others only at the carrier (to daze it). */
  petardFoe(t: Tank, o: Tank) {
    const p = this.petard!;
    if (!p.holder) return false; // between two firecrackers: nobody shoots
    if (t.id === p.holder) return o.buffs.invuln <= 0 && o.chill === undefined;
    return o.id === p.holder;
  }

  /** AI tanks of a firecracker round: the carrier chases the nearest tank, the others keep as far from it as they can. */
  private petardBrains() {
    const p = this.petard!;
    const holder = p.holder ? this.tankById(p.holder) : undefined;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      t.ai.mineCd = 5; // the rivals keep their mines: they would only get in the way of the chase
      let cell: number | undefined;
      if (!holder) cell = undefined;
      else if (t === holder) {
        let best: Tank | undefined, bd = Infinity;
        for (const o of this.tanks) {
          if (o === t || !o.alive || o.kind !== 'player') continue;
          const d = Math.hypot(o.x - t.x, o.y - t.y);
          if (d < bd) { bd = d; best = o; }
        }
        cell = best ? Math.floor(best.y) * W + Math.floor(best.x) : undefined;
      } else {
        // flee: a fresh hideout now and then (or when the carrier comes too close to the old one)
        const old = t.ai.goal;
        const ox = old !== undefined ? (old % W) + 0.5 : 0, oy = old !== undefined ? ((old / W) | 0) + 0.5 : 0;
        const stale = old === undefined || (this.tick + t.id * 7) % 36 === 0 || Math.hypot(ox - holder.x, oy - holder.y) < 4;
        if (!stale) continue;
        let best = -1, bs = -Infinity;
        for (let cy = 1; cy < H - 1; cy++) for (let cx = 1; cx < W - 1; cx++) {
          const i = cy * W + cx;
          if (this.tiles[i] !== Tile.Empty || (this.belts[i] ?? 0) === QUICK) continue;
          const s = Math.hypot(cx + 0.5 - holder.x, cy + 0.5 - holder.y) - 0.45 * Math.hypot(cx + 0.5 - t.x, cy + 0.5 - t.y) + ((cx * 7 + cy * 13 + t.id) % 5) * 0.1;
          if (s > bs) { bs = s; best = i; }
        }
        cell = best >= 0 ? best : undefined;
      }
      if (cell !== t.ai.goal) { t.ai.goal = cell; t.ai.path = []; t.ai.pathT = 0; }
    }
  }

  /** The firecracker for the snapshots: [holder, tenths of fuse left, tenths the fuse had, then pairs (tankId, handovers)]. */
  netPetard(): number[] | undefined {
    const p = this.petard;
    if (!p) return undefined;
    const out = [p.holder, p.holder ? Math.max(0, Math.ceil(p.fuse * 10)) : 0, Math.round(p.len * 10)];
    for (const [id, n] of p.passes) out.push(id, n);
    return out;
  }

  // -------------------------------------------------------------- « Les chaises musicales » (iteration 117)

  /** Stools kept at the end of a stop (the tests read them), and tanks sent out for want of one. */
  chairSeated = 0;
  chairOuts = 0;

  /**
   * The music plays for a while; when it stops, one stool fewer than there are tanks in the round pops up. A tank whose
   * hull's middle comes onto a free stool sits on it, and keeps it until it drifts off (or is knocked off). At the end of
   * the stop, every tank of the round without a stool is out; then the stools fold away and the music plays again.
   */
  stepChairs(dt: number) {
    const s = this.chairs!;
    const alive = this.tanks.filter((t) => t.alive && t.kind === 'player');
    if (alive.length < 2) { // the round is over (the room ends it): the stools stay as they are, the music stays off
      if (s.phase === 0) s.t = Math.max(s.t, 1);
      this.chairBrains(alive);
      return;
    }
    s.t -= dt;
    if (s.phase === 0) {
      if (s.t <= 0) {
        const cells = pickChairs(this.tiles, this.belts, alive, alive.length - 1);
        s.chairs = cells.map((cell) => ({ cell, x: (cell % W) + 0.5, y: Math.floor(cell / W) + 0.5, by: 0 }));
        s.phase = 1; s.t = CHAIR_STOP; s.stops++;
        this.events.push(['chair', 0, 0, CHAIR_STOPPED, s.chairs.length, 0]);
        for (const c of s.chairs) {
          // a mine laid where a stool pops up is swept aside: it goes off at once, harmlessly
          for (const m of this.mines) if (!m.dead && Math.hypot(m.x - c.x, m.y - c.y) < 0.5) m.fuse = m.fuse >= 0 ? Math.min(m.fuse, 0.05) : 0.05;
        }
      }
    } else {
      for (const c of s.chairs) {
        if (c.by) {
          const t = this.tankById(c.by);
          if (!t || !t.alive || t.chill !== undefined || Math.hypot(t.x - c.x, t.y - c.y) > CHAIR_HOLD) {
            if (t && t.alive && t.chill === undefined) this.events.push(['chair', r2(c.x), r2(c.y), CHAIR_LEFT, t.id, 0]);
            c.by = 0;
          }
        }
        if (!c.by) {
          let best: Tank | undefined, bd = CHAIR_SIT;
          for (const t of alive) {
            if (t.chill !== undefined || under(t) || s.chairs.some((o) => o.by === t.id)) continue;
            const d = Math.hypot(t.x - c.x, t.y - c.y);
            if (d < bd) { bd = d; best = t; }
          }
          if (best) {
            c.by = best.id;
            this.events.push(['chair', r2(c.x), r2(c.y), CHAIR_SAT, best.id, 0]);
            if (best.ai && Math.random() < 0.3) this.botSay(best, EMOTE_HEHE);
          }
        }
      }
      if (s.t <= 0) this.chairsEnd(s, alive);
    }
    this.chairBrains(alive);
  }

  /** The end of a stop: whoever has no stool is out (unless nobody sat at all: the stop is played again). */
  private chairsEnd(s: ChairState, alive: Tank[]) {
    const seated = new Set(s.chairs.filter((c) => c.by).map((c) => c.by));
    if (!seated.size) {
      this.events.push(['chair', 0, 0, CHAIR_NOBODY, alive.length, 0]);
      s.phase = 0; s.t = CHAIR_REPLAY; s.chairs = [];
      return;
    }
    for (const id of seated) s.seats.set(id, (s.seats.get(id) ?? 0) + 1);
    this.chairSeated += seated.size;
    for (const t of alive) if (!seated.has(t.id)) this.chairOut(t);
    s.outs = this.tanks.filter((t) => t.kind === 'player' && !t.alive).length;
    s.chairs = [];
    s.phase = 0;
    s.t = musicLength(Math.random());
    if (seated.size >= 2) this.events.push(['chair', 0, 0, CHAIR_PLAY, seated.size, 0]);
  }

  /** A tank without a stool when the time is up: out of the round, in a puff of confetti. */
  private chairOut(t: Tank) {
    t.alive = false;
    t.chill = t.netted = t.dizzy = t.bubbled = undefined;
    this.chairOuts++;
    this.events.push(['chair', r2(t.x), r2(t.y), CHAIR_OUT, t.id, 0]);
    this.events.push(['ko', t.id, 0, KO_CHAIR, 0]);
    this.onKill?.(t, undefined);
    if (t.ai && Math.random() < 0.5) this.botSay(t, EMOTE_OUPS);
  }

  /** A shell (or a blast) that would destroy a tank only dazes it; on a stool, it is knocked off it. */
  private chairHit(t: Tank, killer: Tank | undefined) {
    const s = this.chairs!;
    const c = s.chairs.find((o) => o.by === t.id);
    t.chill = CHAIR_DAZE;
    t.dizzy = true;
    t.vx = t.vy = 0;
    t.buffs.invuln = CHAIR_DAZE + CHAIR_SAFE;
    if (t.ai) t.ai.dodgeT = 0;
    if (c) {
      c.by = 0;
      // thrown off the cushion, away from whoever hit it (or any way, if it came from straight above)
      let dx = killer && killer !== t ? t.x - killer.x : Math.cos(t.body), dy = killer && killer !== t ? t.y - killer.y : Math.sin(t.body);
      const d = Math.hypot(dx, dy) || 1;
      dx /= d; dy /= d;
      [t.x, t.y] = resolveCircle(this.tiles, c.x + dx * CHAIR_KNOCK, c.y + dy * CHAIR_KNOCK, t.r);
      this.events.push(['chair', r2(c.x), r2(c.y), CHAIR_KNOCKED, t.id, killer?.id ?? 0]);
      if (killer?.ai && killer !== t) this.botSay(killer, EMOTE_HEHE);
    }
    this.events.push(['petard', r2(t.x), r2(t.y), t.id, 5, killer?.id ?? 0]); // the « dazed » of the firecracker round: stars and a « bong »
  }

  /** Is o worth a shell from the AI tank t? Never a dazed tank; during a stop, mostly whoever sits on (or races to) a stool it wants. */
  chairFoe(t: Tank, o: Tank) {
    if (o.chill !== undefined || o.buffs.invuln > 0) return false;
    const s = this.chairs!;
    if (s.phase === 0) return true;
    const want = t.ai?.spot; // the stool it sits on or makes for: only whoever sits on it or comes near it
    return !want || Math.hypot(o.x - want[0], o.y - want[1]) < 3;
  }

  /**
   * AI tanks of a musical round. While the music plays they wander round the middle of the table. When it stops, each
   * one makes for the stool it can reach first (a free one rather than a taken one) and stays on it.
   */
  private chairBrains(alive: Tank[]) {
    const s = this.chairs!;
    // who goes for which stool: the seated stay put, then the nearest tank–stool pairs first; the tanks left over go and
    // contest the stool nearest to them (a shell knocks its sitter off)
    const plan = new Map<number, Chair>();
    if (s.phase === 1 && s.chairs.length) {
      const free = s.chairs.filter((c) => {
        if (!c.by) return true;
        plan.set(c.by, c);
        return false;
      });
      const pairs: [number, Tank, Chair][] = [];
      for (const t of alive) if (!plan.has(t.id)) for (const c of free) pairs.push([Math.hypot(c.x - t.x, c.y - t.y), t, c]);
      pairs.sort((a, b) => a[0] - b[0]);
      const taken = new Set<Chair>();
      for (const [, t, c] of pairs) if (!plan.has(t.id) && !taken.has(c)) { plan.set(t.id, c); taken.add(c); }
      for (const t of alive) {
        if (plan.has(t.id)) continue;
        let best: Chair | undefined, bd = Infinity;
        for (const c of s.chairs) { const d = Math.hypot(c.x - t.x, c.y - t.y); if (d < bd) { bd = d; best = c; } }
        if (best) plan.set(t.id, best);
      }
    }
    for (const t of alive) {
      if (!t.ai) continue;
      const ai = t.ai;
      ai.mineCd = 5; // no mines: they would only blow up in their own faces round the stools
      let cell: number | undefined;
      if (s.phase === 1 && s.chairs.length) {
        const pick = plan.get(t.id);
        cell = pick?.cell;
        ai.spot = pick ? [pick.x, pick.y] : undefined;
      } else {
        ai.spot = undefined;
        // round the middle of the table: a new spot now and then (or when it got there)
        const old = ai.goal;
        const there = old !== undefined && Math.hypot((old % W) + 0.5 - t.x, Math.floor(old / W) + 0.5 - t.y) < 0.8;
        if (old !== undefined && !there && (this.tick + t.id * 11) % 75 !== 0) continue;
        for (let k = 0; k < 12; k++) {
          const cx = Math.floor(W / 2 + (Math.random() - 0.5) * (W - 6)), cy = Math.floor(H / 2 + (Math.random() - 0.5) * (H - 5));
          const i = cy * W + cx;
          if (this.tiles[i] === Tile.Empty && (this.belts[i] ?? 0) === 0) { cell = i; break; }
        }
        if (cell === undefined) cell = old;
      }
      if (cell !== ai.goal) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
    }
  }

  /** The music and the stools for the snapshots (see encodeChairs). */
  netChairs(): number[] | undefined {
    return this.chairs ? encodeChairs(this.chairs) : undefined;
  }

  // -------------------------------------------------------------- « Le cache-cache » (iteration 123)

  /** Hiders found over the game (the tests read it). */
  hideFound = 0;

  /** Is this tank one of the seekers of the round? */
  isSeeker(t: Tank | number): boolean {
    const id = typeof t === 'number' ? t : t.id;
    return !!this.hide && this.hide.seekers.includes(id);
  }

  /**
   * The seeker counts (frozen) while the others hide; then its lantern hunts them. A hider caught in a seeker's beam
   * (with no wall in between, out of the hedges and tunnels) or right beside one long enough is found and joins the
   * seekers. The round ends when nobody is left to find, or when the clock runs out.
   */
  stepHide(dt: number) {
    const s = this.hide!;
    const players = this.tanks.filter((t) => t.kind === 'player');
    if (!this.hidePick()) return;
    if (s.phase === 2) { this.hideBrains(players); return; }
    s.t -= dt;
    const whole = Math.ceil(s.t);
    if (s.phase === 0) {
      this.hideOpenness(4); // (a few cells a tick: the whole table is done before the count is)
      if (whole < s.said && whole >= 1) { s.said = whole; this.events.push(['hide', 0, 0, HIDE_TICK, whole, 0]); }
      if (s.t <= 0) {
        s.phase = 1; s.t = HIDE_SEEK; s.said = 11;
        const c = this.tankById(s.first);
        if (c) { c.chill = undefined; c.dizzy = undefined; }
        this.events.push(['hide', c ? r2(c.x) : 0, c ? r2(c.y) : 0, HIDE_START, s.first, 0]);
        if (c?.ai) this.botSay(c, EMOTE_ICI);
      }
      this.hideBrains(players);
      return;
    }
    if (whole < s.said && whole >= 1 && whole <= 10) { s.said = whole; this.events.push(['hide', 0, 0, HIDE_TICK, whole, 1]); }
    const seekers = players.filter((t) => t.alive && s.seekers.includes(t.id));
    const lamps = seekers.filter((t) => t.chill === undefined); // a dazed seeker's lantern is out
    const was = new Set(s.seen);
    s.seen.clear();
    for (const h of players) {
      if (!h.alive || s.seekers.includes(h.id)) continue;
      let by: Tank | undefined;
      for (const k of lamps) {
        const dx = h.x - k.x, dy = h.y - k.y, d = Math.hypot(dx, dy);
        if (d < HIDE_NEAR + h.r) { by = k; break; }
        if (d > HIDE_RANGE + h.r) continue;
        if (this.inTunnel(h) || (this.hedges && inHedge(this.tiles, h.x, h.y))) continue; // tucked away: only up close
        if (Math.abs(angDiff(k.turret, Math.atan2(dy, dx))) > HIDE_HALF + Math.asin(Math.min(1, h.r / d))) continue;
        if (this.lineClear(k.x, k.y, h.x, h.y)) { by = k; break; }
      }
      let c = s.catch.get(h.id) ?? 0;
      if (by) {
        s.seen.add(h.id);
        if (!was.has(h.id) && c < 0.05) this.events.push(['hide', r2(h.x), r2(h.y), HIDE_SPOTTED, h.id, by.id]);
        c += dt;
        if (c >= HIDE_CATCH) { this.hideFind(s, h, by); continue; }
      } else {
        c = Math.max(0, c - dt / 2);
        if (h.reveal > 0) s.seen.add(h.id); // the muzzle flash gives it away (but finds nobody)
      }
      if (c > 0) s.catch.set(h.id, c); else s.catch.delete(h.id);
    }
    const hiders = players.filter((t) => t.alive && !s.seekers.includes(t.id));
    if (!hiders.length) {
      s.phase = 2; s.over = 1; s.t = 0;
      this.events.push(['hide', 0, 0, HIDE_ALL, s.first, 0]);
    } else if (s.t <= 0 || !seekers.length) {
      s.phase = 2; s.over = 2; s.t = 0;
      s.safe = hiders.map((t) => t.id);
      for (const t of hiders) {
        this.events.push(['hide', r2(t.x), r2(t.y), HIDE_SAFE_EV, t.id, 0]);
        if (t.ai && Math.random() < 0.6) this.botSay(t, EMOTE_HEHE);
      }
    }
    this.hideBrains(players);
  }

  /** Who counts this round (picked the first time anyone asks: the first step, or the first snapshot of the intro). */
  private hidePick(): boolean {
    const s = this.hide!;
    if (s.first) return true;
    const order = this.tanks.filter((t) => t.kind === 'player').sort((a, b) => a.id - b.id);
    if (!order.length) return false;
    const c = order[s.round % order.length];
    s.first = c.id;
    s.seekers = [c.id];
    c.chill = s.t + 0.05; // eyes shut, counting: no driving, no aiming, no shooting
    c.dizzy = true;
    c.vx = c.vy = 0;
    return true;
  }

  /** A hider found by a seeker: a point for the seeker, and it joins the hunt after a short daze. */
  private hideFind(s: HideState, h: Tank, by: Tank) {
    s.catch.delete(h.id);
    s.seen.delete(h.id);
    s.seekers.push(h.id);
    s.finds.set(by.id, (s.finds.get(by.id) ?? 0) + 1);
    this.hideFound++;
    h.chill = HIDE_FOUND_DAZE;
    h.dizzy = true;
    h.vx = h.vy = 0;
    h.buffs.invuln = HIDE_FOUND_DAZE + HIDE_SAFE_T;
    if (h.ai) { h.ai.spot = undefined; h.ai.goal = undefined; h.ai.path = []; }
    this.events.push(['hide', r2(h.x), r2(h.y), HIDE_FOUND, h.id, by.id]);
    if (by.ai && Math.random() < 0.5) this.botSay(by, EMOTE_HEHE);
    else if (h.ai && Math.random() < 0.4) this.botSay(h, EMOTE_OUPS);
  }

  /** A shell (or a blast) that would destroy a tank only dazes it; a dazed seeker's lantern goes out meanwhile. */
  private hideHit(t: Tank, killer: Tank | undefined) {
    const s = this.hide!;
    if (s.phase !== 1 || t.chill !== undefined || t.buffs.invuln > 0) return;
    t.chill = HIDE_DAZE;
    t.dizzy = true;
    t.vx = t.vy = 0;
    t.buffs.invuln = HIDE_DAZE + HIDE_SAFE_T;
    if (t.ai) t.ai.dodgeT = 0;
    if (s.seekers.includes(t.id)) this.events.push(['hide', r2(t.x), r2(t.y), HIDE_DOUSED, t.id, killer?.id ?? 0]);
    this.events.push(['petard', r2(t.x), r2(t.y), t.id, 5, killer?.id ?? 0]); // the « dazed » of the firecracker round: stars and a « bong »
    if (killer?.ai && killer !== t && Math.random() < 0.4) this.botSay(killer, EMOTE_HEHE);
  }

  /** Can tank t make out tank o, by the rules of hide and seek? Lanterns are seen by all; hiders only when spotted, and only by the seekers. */
  private hideSees(t: Tank, o: Tank) {
    const s = this.hide!;
    if (s.seekers.includes(o.id)) return true;
    return s.seekers.includes(t.id) ? s.seen.has(o.id) : true;
  }

  /** Is o worth a shell from the AI tank t? A seeker shoots the hiders it sees; a hider only fires back at a seeker once spotted (or cornered). */
  hideFoe(t: Tank, o: Tank) {
    const s = this.hide!;
    if (s.phase !== 1 || o.chill !== undefined || o.buffs.invuln > 0) return false;
    const ts = s.seekers.includes(t.id), os = s.seekers.includes(o.id);
    if (ts === os) return false;
    if (ts) return s.seen.has(o.id);
    return (s.catch.get(t.id) ?? 0) > 0 || Math.hypot(o.x - t.x, o.y - t.y) < 3;
  }

  /**
   * AI tanks of hide and seek. A hider makes for the best hiding place it knows (far from the lanterns, out of their
   * line of sight, a hedge if there is one), and moves on when a lantern comes near. A seeker follows its hunches: near
   * a hider more often than not, sometimes anywhere on the table, sweeping its lantern as it goes.
   */
  private hideBrains(players: Tank[]) {
    const s = this.hide!;
    const seekers = players.filter((t) => t.alive && s.seekers.includes(t.id));
    for (const t of players) {
      if (!t.ai || !t.alive) continue;
      const ai = t.ai;
      ai.mineCd = 5; // no mines: they would only give the game away
      if (s.phase === 2) { ai.goal = undefined; ai.path = []; continue; }
      const seeking = s.seekers.includes(t.id);
      const due = (this.tick + t.id * 13) % (seeking ? 75 : 50) === 0;
      const there = ai.goal !== undefined && Math.hypot((ai.goal % W) + 0.5 - t.x, Math.floor(ai.goal / W) + 0.5 - t.y) < 0.8;
      let cell = ai.goal;
      if (seeking) {
        if (s.phase !== 1) continue;
        if (ai.goal === undefined || there || due) cell = this.hideHunch(t, players) ?? ai.goal;
      } else {
        // a lantern coming its way (close, or with a clear line to it), or the light already on it: time to move
        const threat = (s.catch.get(t.id) ?? 0) > 0 || seekers.some((k) => { const d = Math.hypot(k.x - t.x, k.y - t.y); return d < 3.2 || (d < HIDE_RANGE + 0.5 && this.lineClear(k.x, k.y, t.x, t.y)); });
        if (ai.goal === undefined || threat && (this.tick + t.id) % 10 === 0 || (due && !this.hideSafeAt(ai.goal, seekers))) cell = this.hideSpot(t, seekers) ?? ai.goal;
      }
      if (cell !== ai.goal) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
    }
  }

  /** The cells a tank can drive to from where it stands, with their distance in steps (-1: out of reach). */
  private hideReach(t: Tank): Int16Array {
    const dist = new Int16Array(W * H).fill(-1);
    const open = (i: number) => this.tiles[i] === Tile.Empty || this.tiles[i] === Tile.Hedge || this.tiles[i] === Tile.Ramp;
    const start = Math.floor(t.y) * W + Math.floor(t.x);
    if (start < 0 || start >= W * H) return dist;
    dist[start] = 0;
    const q = [start];
    for (let qi = 0; qi < q.length; qi++) {
      const i = q[qi], x = i % W, y = (i / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const j = ny * W + nx;
        if (dist[j] < 0 && open(j)) { dist[j] = dist[i] + 1; q.push(j); }
      }
    }
    return dist;
  }

  private hideOpen?: Float32Array;
  private hideOpenAt = 0;
  private hideSample: number[] = [];
  /**
   * How exposed each floor cell is: the share of a fixed sample of floor cells that have a clear line to it within a
   * lantern's reach (0: a snug corner, 1: the middle of an open floor). Worked out a few cells per tick while the seeker
   * counts (so no tick ever does it all), 0.5 for the cells not done yet.
   */
  private hideOpenness(budget = W * H): Float32Array {
    if (!this.hideOpen) {
      this.hideOpen = new Float32Array(W * H).fill(0.5);
      const floor: number[] = [];
      for (let i = 0; i < W * H; i++) if (this.tiles[i] === Tile.Empty) floor.push(i);
      const step = Math.max(1, Math.floor(floor.length / 40));
      this.hideSample = floor.filter((_, k) => k % step === 0);
    }
    const open = this.hideOpen, sample = this.hideSample;
    for (; budget > 0 && this.hideOpenAt < W * H; budget--) {
      const i = this.hideOpenAt++;
      if (isSolidTank(this.tiles[i])) continue;
      const x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
      let n = 0;
      for (const j of sample) {
        const sx = (j % W) + 0.5, sy = Math.floor(j / W) + 0.5;
        if (Math.hypot(sx - x, sy - y) <= HIDE_RANGE && this.lineClear(sx, sy, x, y)) n++;
      }
      open[i] = Math.min(1, (n / Math.max(1, sample.length)) * 2.2);
    }
    return open;
  }

  /** Is this cell out of every lantern's reach and line of sight? */
  private hideSafeAt(cell: number, seekers: Tank[]) {
    const x = (cell % W) + 0.5, y = Math.floor(cell / W) + 0.5;
    return seekers.every((k) => { const d = Math.hypot(k.x - x, k.y - y); return d > 3 && (d > HIDE_RANGE + 1 || !this.lineClear(k.x, k.y, x, y)); });
  }

  /** The best hiding place within reach of a hider: far from the seekers, out of their sight, a hedge if possible, not too far away. */
  private hideSpot(t: Tank, seekers: Tank[]): number | undefined {
    const dist = this.hideReach(t);
    const open = this.hideOpenness(0);
    let best: number | undefined, bs = -Infinity;
    // some eighty cells within reach, picked at random (a hider does not weigh every cell of the table)
    const cells: number[] = [];
    for (let i = 0; i < W * H; i++) if (dist[i] >= 0 && dist[i] <= 18 && ((this.belts[i] ?? 0) === 0 || this.belts[i] === ICE)) cells.push(i);
    const every = Math.max(1, Math.ceil(cells.length / 80)), off = Math.floor(Math.random() * every);
    for (let k = off; k < cells.length; k += every) {
      const i = cells[k];
      const x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
      let dmin = 12, exposed = false;
      for (const k of seekers) {
        const d = Math.hypot(k.x - x, k.y - y);
        dmin = Math.min(dmin, d);
        if (d < HIDE_RANGE + 1 && this.lineClear(k.x, k.y, x, y)) exposed = true;
      }
      // tucked into a corner of walls is good, a hedge better still; other hiders nearby give the place away
      let walls = 0;
      const cx = i % W, cy = Math.floor(i / W);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (cy + dy) * W + cx + dx; if (cx + dx < 0 || cy + dy < 0 || cx + dx >= W || cy + dy >= H || isSolidTank(this.tiles[j])) walls++; }
      const crowd = this.tanks.some((o) => o !== t && o.alive && o.kind === 'player' && !this.isSeeker(o) && Math.hypot(o.x - x, o.y - y) < 2.5);
      const sc = Math.min(dmin, 8) * 0.6 - (exposed ? 5 : 0) - open[i] * 7 + (this.tiles[i] === Tile.Hedge ? 3 : 0) + Math.min(walls, 2) * 0.8 - (crowd ? 3 : 0) - dist[i] * 0.16 + Math.random() * 1.2;
      if (sc > bs) { bs = sc; best = i; }
    }
    return best;
  }

  /** Where a seeker goes looking next: near one of the hiders more often than not (a hunch), sometimes anywhere. */
  private hideHunch(t: Tank, players: Tank[]): number | undefined {
    const s = this.hide!;
    const hiders = players.filter((o) => o.alive && !s.seekers.includes(o.id));
    if (!hiders.length) return undefined;
    const dist = this.hideReach(t);
    // the hider in sight first, then (most of the time) the nearest one, give or take a few tiles
    const seen = hiders.find((o) => s.seen.has(o.id));
    let tx: number, ty: number, spread: number;
    if (seen) { tx = seen.x; ty = seen.y; spread = 0.5; }
    else if (Math.random() < 0.3) {
      const o = hiders.reduce((a, b) => (Math.hypot(a.x - t.x, a.y - t.y) <= Math.hypot(b.x - t.x, b.y - t.y) ? a : b));
      tx = o.x; ty = o.y; spread = 2.5 + Math.random() * 3.5;
    } else { tx = 2 + Math.random() * (W - 4); ty = 2 + Math.random() * (H - 4); spread = 1; }
    const a = Math.random() * Math.PI * 2;
    const gx = tx + Math.cos(a) * spread, gy = ty + Math.sin(a) * spread;
    let best: number | undefined, bd = Infinity;
    for (let i = 0; i < W * H; i++) {
      if (dist[i] < 0) continue;
      const d = Math.hypot((i % W) + 0.5 - gx, Math.floor(i / W) + 0.5 - gy);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }

  /** The round of hide and seek for the snapshots (see encodeHide). */
  netHide(): number[] | undefined {
    if (!this.hide) return undefined;
    this.hidePick();
    return encodeHide(this.hide);
  }

  // -------------------------------------------------------------- « Le ballon » (iteration 55)

  /**
   * The ball rolls (and slows down), bounces off the walls, is kicked by shells and pushed by the tanks driving into it,
   * sets off the mines it rolls over; in a goal, the round is won. Destroyed tanks come back on their side.
   */
  stepBall(dt: number) {
    const b = this.ball!;
    b.time += dt;
    b.idle += dt;
    this.ctfRespawn(dt, BALL_RESPAWN);
    if (b.scored) { b.vx *= 0.8; b.vy *= 0.8; return; } // in the net: it stays there
    // shells: each one that touches the ball dies and sends it rolling away from the impact
    for (const s of this.bullets) {
      if (s.dead) continue;
      const dx = b.x - s.x, dy = b.y - s.y, d = Math.hypot(dx, dy);
      if (d >= BALL_R + BULLET_R + 0.02) continue;
      s.dead = true;
      const sp = Math.hypot(s.vx, s.vy) || 1;
      // mostly along the line from the impact to the centre (a billiard shot), a little along the shell's own path
      let kx = (d > 1e-6 ? dx / d : s.vx / sp) * 0.7 + (s.vx / sp) * 0.3, ky = (d > 1e-6 ? dy / d : s.vy / sp) * 0.7 + (s.vy / sp) * 0.3;
      const k = Math.hypot(kx, ky) || 1;
      kx /= k; ky /= k;
      const kick = BALL_KICK * (s.heavy ? 1.6 : s.rocket ? 1.25 : 1);
      b.vx += kx * kick; b.vy += ky * kick;
      b.last = s.owner; b.idle = 0;
      this.events.push(['ball', r2(s.x), r2(s.y), 0, s.owner, 0]);
    }
    this.bullets = this.bullets.filter((s) => !s.dead);
    // tanks: the ball is pushed out of the hull, and rolls on at least at the speed the tank drove into it
    for (const t of this.tanks) {
      if (!t.alive || under(t)) { this.ballPrev.delete(t.id); continue; }
      const prev = this.ballPrev.get(t.id);
      this.ballPrev.set(t.id, [t.x, t.y]);
      let nx = b.x - t.x, ny = b.y - t.y;
      const d = Math.hypot(nx, ny), min = t.r + BALL_R;
      if (d >= min) continue;
      if (d < 1e-6) { nx = 1; ny = 0; } else { nx /= d; ny /= d; }
      b.x = t.x + nx * min; b.y = t.y + ny * min;
      const tvx = prev ? (t.x - prev[0]) / dt : 0, tvy = prev ? (t.y - prev[1]) / dt : 0;
      const into = tvx * nx + tvy * ny; // how fast the tank drives into the ball
      const want = Math.max(into * 1.25, into > 0.3 ? BALL_PUSH * 0.6 : 0.4);
      const vn = b.vx * nx + b.vy * ny;
      if (vn < want) { b.vx += nx * (want - vn); b.vy += ny * (want - vn); }
      if (into > 0.3) { b.last = t.id; b.idle = 0; }
      // pinned against a wall: the tank is held back instead
      const [rx, ry] = resolveCircle(this.tiles, b.x, b.y, BALL_R);
      if (Math.hypot(rx - b.x, ry - b.y) > 0.01) {
        b.x = rx; b.y = ry;
        const ex = t.x - b.x, ey = t.y - b.y, e = Math.hypot(ex, ey) || 1;
        if (e < min) { t.x = b.x + (ex / e) * min; t.y = b.y + (ey / e) * min; [t.x, t.y] = resolveCircle(this.tiles, t.x, t.y, t.r); }
      }
    }
    // rolling, in two halves (fast balls do not go through walls), bouncing off what is solid for tanks
    let sp = Math.hypot(b.vx, b.vy);
    if (sp > BALL_MAX) { b.vx *= BALL_MAX / sp; b.vy *= BALL_MAX / sp; sp = BALL_MAX; }
    let thud = 0;
    const steps = Math.max(1, Math.ceil((sp * dt) / (BALL_R * 0.5)));
    for (let i = 0; i < steps; i++) {
      const h = dt / steps;
      const nx = b.x + b.vx * h;
      if (this.ballBlocked(nx, b.y)) { thud = Math.max(thud, Math.abs(b.vx)); b.vx = -b.vx * BALL_BOUNCE; b.vy *= 0.9; } else b.x = nx;
      const ny = b.y + b.vy * h;
      if (this.ballBlocked(b.x, ny)) { thud = Math.max(thud, Math.abs(b.vy)); b.vy = -b.vy * BALL_BOUNCE; b.vx *= 0.9; } else b.y = ny;
    }
    [b.x, b.y] = resolveCircle(this.tiles, b.x, b.y, BALL_R);
    if (thud > 1.6) this.events.push(['ball', r2(b.x), r2(b.y), 3, Math.round(thud * 10), 0]);
    if (this.belts.length && !onIce(this.belts, b.x, b.y)) [b.x, b.y] = beltStep(this.tiles, this.belts, b.x, b.y, BALL_R, dt); // the belts carry it along too
    // the pitch is slightly hollow: near its edges (but not in front of the goals), the ball rolls back toward the middle
    const ey = b.y < BALL_CAMBER ? BALL_CAMBER - b.y : b.y > H - BALL_CAMBER ? H - BALL_CAMBER - b.y : 0;
    const mouth = b.y > GOAL_TOP && b.y < GOAL_BOTTOM;
    const ex = mouth ? 0 : b.x < BALL_CAMBER ? BALL_CAMBER - b.x : b.x > W - BALL_CAMBER ? W - BALL_CAMBER - b.x : 0;
    b.vx += ex * BALL_SLOPE * dt; b.vy += ey * BALL_SLOPE * dt;
    const drag = this.ice && onIce(this.belts, b.x, b.y) ? BALL_ICE_DRAG : BALL_DRAG;
    const f = Math.max(0, 1 - drag * dt);
    b.vx *= f; b.vy *= f;
    if (Math.hypot(b.vx, b.vy) < 0.04 && !ex && !ey) b.vx = b.vy = 0;
    // mines: the ball sets them off like a tank would
    for (const m of this.mines) {
      if (m.dead || m.fuse >= 0 || m.t < 0.4 || m.seed !== undefined || m.remote) continue;
      if (Math.hypot(m.x - b.x, m.y - b.y) < BALL_R + MINE_R + 0.1) { m.fuse = 0.55; m.by ??= b.last || undefined; }
    }
    // a goal?
    const team = goalAt(b.x, b.y);
    if (team) {
      const last = this.tankById(b.last);
      b.scored = team;
      b.scorer = last && last.team === team ? last.id : 0; // an own goal counts, but nobody scored it
      this.events.push(['ball', r2(b.x), r2(b.y), 1, team, last?.id ?? 0]);
      const scorer = this.tankById(b.scorer);
      if (scorer) this.botSay(scorer, EMOTE_HEHE);
      return;
    }
    if (b.idle >= BALL_IDLE) {
      // nobody has touched it for a long while (stuck in a corner?): back to the kick-off spot, if it is free
      const [kx, ky] = KICKOFF;
      if (!this.tanks.some((t) => t.alive && Math.hypot(t.x - kx, t.y - ky) < t.r + BALL_R + 0.1)) {
        this.events.push(['ball', r2(b.x), r2(b.y), 2, r2(kx), r2(ky)]);
        b.x = kx; b.y = ky; b.vx = b.vy = 0; b.idle = 0; b.last = 0;
      }
    }
    this.ballBrains();
  }

  /** Would the ball at (x, y) overlap something solid for the tanks (walls, cork, holes, the edge of the table)? */
  private ballBlocked(x: number, y: number, R = BALL_R): boolean {
    for (let cy = Math.floor(y - R); cy <= Math.floor(y + R); cy++)
      for (let cx = Math.floor(x - R); cx <= Math.floor(x + R); cx++) {
        if (!isSolidTank(tileAt(this.tiles, cx, cy))) continue;
        const px = Math.max(cx, Math.min(x, cx + 1)), py = Math.max(cy, Math.min(y, cy + 1));
        if ((px - x) ** 2 + (py - y) ** 2 < R * R) return true;
      }
    return false;
  }

  /** A blast throws the ball away from it (harder the closer it is). */
  blastBall(x: number, y: number, R: number, by: number) {
    const b = this.ball;
    if (!b || b.scored) return;
    const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy), reach = R + 1.6;
    if (d >= reach) return;
    const k = BALL_BLAST * (0.45 + 0.55 * (1 - d / reach));
    const a = d > 1e-6 ? Math.atan2(dy, dx) : Math.random() * Math.PI * 2;
    b.vx += Math.cos(a) * k; b.vy += Math.sin(a) * k;
    b.last = by; b.idle = 0;
    this.events.push(['ball', r2(b.x), r2(b.y), 4, by, 0]);
  }

  /**
   * AI tanks of a match: get behind the ball (on the far side from the goal they attack), then drive through it or
   * shoot it toward that goal. With two on a side, the one nearer home guards the goal while the ball is in its half.
   * They still shoot at the foes they see on the way.
   */
  private ballBrains() {
    const b = this.ball!;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const ai = t.ai;
      const [gx] = goalOf(t.team), [ox, oy] = ownGoal(t.team);
      const gy = Math.max(GOAL_TOP + 0.9, Math.min(GOAL_BOTTOM - 0.9, b.y)); // the nearest point of the goal mouth
      let ux = gx - b.x, uy = gy - b.y;
      const ul = Math.hypot(ux, uy) || 1;
      ux /= ul; uy /= ul;
      const dx = b.x - t.x, dy = b.y - t.y, d = Math.hypot(dx, dy) || 1;
      const behind = (dx * ux + dy * uy) / d; // 1: the tank, the ball and the goal are lined up
      // a shot: the ball within reach, in a straight line, and the kick would send it the right way (or clear it from home)
      ai.kick = undefined;
      if (d < 8 && this.lineClear(t.x, t.y, b.x, b.y) && !this.mateInLine(t, b.x, b.y)) {
        const homeD = Math.hypot(b.x - ox, b.y - oy);
        const toOwn = ((ox - b.x) * dx + (oy - b.y) * dy) / ((Math.hypot(ox - b.x, oy - b.y) || 1) * d);
        if (behind > (d < 3.5 ? 0.6 : 0.8) || (homeD < 6 && toOwn < -0.2)) ai.kick = Math.atan2(dy, dx);
      }
      // where to drive
      const mates = this.tanks.filter((o) => o.alive && o.kind === 'player' && o.team === t.team);
      const guard = mates.length >= 2 && mates.every((o) => o === t || Math.hypot(o.x - ox, o.y - oy) > Math.hypot(t.x - ox, t.y - oy));
      const inOurHalf = (t.team === 1) === (b.x < W / 2);
      let px: number, py: number;
      ai.dribble = false;
      if (guard && inOurHalf && Math.hypot(b.x - ox, b.y - oy) > 3) {
        // the goalkeeper: on the line from its goal to the ball, three tiles out
        const hx = b.x - ox, hy = b.y - oy, hl = Math.hypot(hx, hy) || 1;
        px = ox + (hx / hl) * 3; py = oy + (hy / hl) * 3;
      } else if (behind > 0.7 && d < 2.4) {
        ai.dribble = true; // lined up: drive through the ball
        px = b.x + ux * 1.3; py = b.y + uy * 1.3;
      } else {
        px = b.x - ux * (BALL_R + t.r + 0.7); py = b.y - uy * (BALL_R + t.r + 0.7);
      }
      px = Math.max(0.5, Math.min(W - 0.5, px)); py = Math.max(0.5, Math.min(H - 0.5, py));
      let cell = Math.floor(py) * W + Math.floor(px);
      if (isSolidTank(this.tiles[cell])) cell = Math.floor(b.y) * W + Math.floor(b.x);
      if (cell !== ai.goal) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
    }
  }

  /** Is a teammate of t (alive) in the way of a straight shot from t to (x, y)? */
  private mateInLine(t: Tank, x: number, y: number): boolean {
    const seg = { x0: t.x, y0: t.y, x1: x, y1: y };
    return this.tanks.some((o) => o !== t && o.alive && o.team === t.team && segCircle(seg, o.x, o.y, o.r + 0.12) >= 0);
  }

  // -------------------------------------------------------------- « Les toupies » (iteration 87)

  /** Puts the level's spinning tops on the table (none: undefined), each one off along its own diagonal. */
  setTops(at?: [number, number][]) {
    this.tops = [];
    this.topSafe.clear();
    if (!at) return;
    at.slice(0, TOP_MAX).forEach(([x, y], k) => {
      const a = topStart(k);
      this.tops.push({ id: this.nextId++, x, y, vx: Math.cos(a) * TOP_SPEED, vy: Math.sin(a) * TOP_SPEED, wob: TOP_WOBBLE[0] + k * 0.7, last: 0 });
    });
  }

  /**
   * The tops spin across the table: a shell that hits one is stopped and sends it off faster in its own direction, a
   * tank it runs into is knocked aside and sees stars (TOP_DAZE: no driving, no shooting), it bounces off whatever stops
   * a tank and off the other tops, wobbles now and then, and sets off the mines it rolls over.
   */
  stepTops(dt: number) {
    for (const [id, left] of this.topSafe) { if (left > dt) this.topSafe.set(id, left - dt); else this.topSafe.delete(id); }
    let shot = false, fell = false;
    for (const p of this.tops) {
      // shells (checked along their last step, fast ones cannot slip through)
      for (const s of this.bullets) {
        if (s.dead || s.yoyo || s.bowl || s.ghost === 2 || s.leap !== undefined) continue; // (iteration 125: and over the tops)
        const sx = s.x - s.vx * dt, sy = s.y - s.vy * dt;
        if (segPointDist(sx, sy, s.x, s.y, p.x, p.y) >= TOP_R + BULLET_R) continue;
        if (s.mirage) { this.poofShell(s); continue; }
        const sp = Math.hypot(s.vx, s.vy) || 1, dx = p.x - s.x, dy = p.y - s.y, d = Math.hypot(dx, dy) || 1;
        this.kickTop(p, (s.vx / sp) * 0.7 + (dx / d) * 0.3, (s.vy / sp) * 0.7 + (dy / d) * 0.3, s.owner);
        s.dead = true;
        shot = true;
        this.events.push(['top', r2(s.x), r2(s.y), 0, s.owner]);
      }
      // tanks: the top bounces off the hull, and the tank sees stars (bosses, forts and trains only shrug)
      for (const t of this.tanks) {
        if (!t.alive || under(t) || (t.hop && t.hop.air >= 0)) continue;
        let nx = t.x - p.x, ny = t.y - p.y;
        const d = Math.hypot(nx, ny), min = t.r + TOP_R;
        if (d >= min) continue;
        if (d < 1e-6) { nx = 1; ny = 0; } else { nx /= d; ny /= d; }
        const vn = p.vx * nx + p.vy * ny;
        if (vn > 0) { p.vx -= 2 * vn * nx; p.vy -= 2 * vn * ny; }
        [p.x, p.y] = resolveCircle(this.tiles, t.x - nx * min, t.y - ny * min, TOP_R);
        if (t.kind === 'spinner' && p.last && p.last !== t.id && t.chill === undefined && !this.topSafe.has(t.id) && this.tankById(p.last)?.team !== t.team) { this.spinHit(t, p); continue; } // « Le Grand Lanceur » (iteration 92): sent back at it!
        const big = !!t.boss || t.kind === 'fort' || t.kind === 'turret' || !!t.rail || !!t.car || t.r > 0.5;
        if (big || t.chill !== undefined || this.topSafe.has(t.id)) {
          // pinned against a wall: the tank is held back instead
          const ex = t.x - p.x, ey = t.y - p.y, e = Math.hypot(ex, ey) || 1;
          if (e < min && !big) [t.x, t.y] = resolveCircle(this.tiles, p.x + (ex / e) * min, p.y + (ey / e) * min, t.r);
          continue;
        }
        t.chill = TOP_DAZE; t.dizzy = true; t.vx = t.vy = 0;
        if (t.ai) t.ai.dodgeT = 0;
        this.topSafe.set(t.id, TOP_DAZE + TOP_SAFE);
        [t.x, t.y] = resolveCircle(this.tiles, t.x + nx * TOP_KNOCK, t.y + ny * TOP_KNOCK, t.r);
        this.topDazes++;
        this.events.push(['top', r2(p.x + nx * TOP_R), r2(p.y + ny * TOP_R), 1, t.id]);
        if (t.ai && t.kind === 'player' && Math.random() < 0.4) this.botSay(t, EMOTE_OUPS); // an AI teammate or rival: « Oups ! »
      }
      // a kick wears off (back to cruising speed); a wobble now and then
      let sp = Math.hypot(p.vx, p.vy);
      if (sp < 1e-6) { p.vx = TOP_SPEED; p.vy = 0; sp = TOP_SPEED; }
      let want = Math.max(TOP_SPEED, sp - TOP_CALM * dt);
      if (p.life !== undefined) { // « Le Lanceur » (iteration 88): a launched top runs down, slows, and falls over
        p.life -= dt;
        if (p.life <= 0) { p.life = 0; fell = true; this.topsFallen++; this.events.push(['top', r2(p.x), r2(p.y), 4, p.id]); continue; }
        if (p.life < TOP_TIRED) want = Math.min(want, TOP_SLOW + (TOP_SPEED - TOP_SLOW) * (p.life / TOP_TIRED));
      }
      p.vx *= want / sp; p.vy *= want / sp; sp = want;
      p.wob -= dt;
      if (p.wob <= 0) {
        p.wob = TOP_WOBBLE[0] + Math.random() * (TOP_WOBBLE[1] - TOP_WOBBLE[0]);
        const a = (Math.random() * 2 - 1) * TOP_WOBBLE_ANG, c = Math.cos(a), s = Math.sin(a);
        [p.vx, p.vy] = [p.vx * c - p.vy * s, p.vx * s + p.vy * c];
      }
      // rolling in short steps, bouncing off what stops a tank without losing speed
      let clack = 0;
      const steps = Math.max(1, Math.ceil((sp * dt) / (TOP_R * 0.5)));
      for (let i = 0; i < steps; i++) {
        const h = dt / steps;
        const nx = p.x + p.vx * h;
        if (this.ballBlocked(nx, p.y, TOP_R)) { clack = Math.max(clack, Math.abs(p.vx)); p.vx = -p.vx; } else p.x = nx;
        const ny = p.y + p.vy * h;
        if (this.ballBlocked(p.x, ny, TOP_R)) { clack = Math.max(clack, Math.abs(p.vy)); p.vy = -p.vy; } else p.y = ny;
      }
      [p.x, p.y] = resolveCircle(this.tiles, p.x, p.y, TOP_R);
      if (clack > TOP_SPEED + 0.8) this.events.push(['top', r2(p.x), r2(p.y), 2, 0]);
      // mines: it sets them off like a tank would
      for (const m of this.mines) {
        if (m.dead || m.fuse >= 0 || m.t < 0.4 || m.seed !== undefined || m.remote) continue;
        if (Math.hypot(m.x - p.x, m.y - p.y) < TOP_R + MINE_R + 0.05) { m.fuse = 0.55; m.by ??= p.last || undefined; }
      }
    }
    if (shot) this.bullets = this.bullets.filter((s) => !s.dead);
    if (fell) this.tops = this.tops.filter((p) => p.life === undefined || p.life > 0);
    // two tops that meet swap their speeds along the line between them (same weight)
    for (let i = 0; i < this.tops.length; i++) {
      for (let j = i + 1; j < this.tops.length; j++) {
        const a = this.tops[i], b = this.tops[j];
        let nx = b.x - a.x, ny = b.y - a.y;
        const d = Math.hypot(nx, ny);
        if (d >= TOP_R * 2 || d < 1e-6) continue;
        nx /= d; ny /= d;
        const va = a.vx * nx + a.vy * ny, vb = b.vx * nx + b.vy * ny;
        if (va - vb > 0) { a.vx += (vb - va) * nx; a.vy += (vb - va) * ny; b.vx += (va - vb) * nx; b.vy += (va - vb) * ny; }
        for (const [o, sg] of [[a, -1], [b, 1]] as const) { // a top never stops: at least its cruising speed, away from the other
          const v = Math.hypot(o.vx, o.vy);
          if (v < 0.2) { o.vx = sg * nx * TOP_SPEED; o.vy = sg * ny * TOP_SPEED; } else if (v < TOP_SPEED) { o.vx *= TOP_SPEED / v; o.vy *= TOP_SPEED / v; }
        }
        const push = (TOP_R * 2 - d) / 2 + 0.005;
        [a.x, a.y] = resolveCircle(this.tiles, a.x - nx * push, a.y - ny * push, TOP_R);
        [b.x, b.y] = resolveCircle(this.tiles, b.x + nx * push, b.y + ny * push, TOP_R);
        this.events.push(['top', r2((a.x + b.x) / 2), r2((a.y + b.y) / 2), 2, 0]);
      }
    }
  }

  /** The top spins off along (kx, ky), at TOP_FAST. */
  kickTop(p: Top, kx: number, ky: number, by: number) {
    const k = Math.hypot(kx, ky) || 1;
    p.vx = (kx / k) * TOP_FAST; p.vy = (ky / k) * TOP_FAST;
    p.last = by;
    if (p.life !== undefined) p.life = Math.max(p.life, TOP_RELAUNCH); // « Le Lanceur » (iteration 88): spinning again
  }

  /** A blast throws the tops around it away. */
  blastTops(x: number, y: number, R: number) {
    for (const p of this.tops) {
      const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy);
      if (d > R + TOP_BLAST) continue;
      const a = d > 1e-3 ? Math.atan2(dy, dx) : Math.random() * Math.PI * 2;
      this.kickTop(p, Math.cos(a), Math.sin(a), p.last);
    }
  }

  /** The tops for the snapshots, flat [id, x, y, 1 when kicked (spinning fast) or 0…] (undefined when there are none). */
  netTops(): number[] | undefined {
    if (!this.tops.length) return undefined;
    const out: number[] = [];
    for (const p of this.tops) out.push(p.id, r2(p.x), r2(p.y), Math.hypot(p.vx, p.vy) > TOP_SPEED + 0.4 ? TOP_NET_FAST : p.life !== undefined && p.life < TOP_TIRED ? TOP_NET_TIRED : 0);
    return out;
  }

  /** The ball for the snapshots: [x, y, vx, vy]. */
  netBall(): number[] | undefined {
    const b = this.ball;
    return b ? [r2(b.x), r2(b.y), r2(b.vx), r2(b.vy)] : undefined;
  }

  // -------------------------------------------------------------- « Le Givré » (iteration 31)

  /** The Givré frosts the bare floor under it as it drives; frost melts after FROST_LIFE (fast once no Givré is left). */
  stepFrost(dt: number) {
    let skaters = 0;
    for (const t of this.tanks) {
      if (!t.alive || t.kind !== 'frost') continue;
      skaters++;
      if (t.chill !== undefined) continue; // frozen in the « Gel » cube: it frosts nothing
      const R = FROST_REACH;
      for (let cy = Math.floor(t.y - R); cy <= Math.floor(t.y + R); cy++)
        for (let cx = Math.floor(t.x - R); cx <= Math.floor(t.x + R); cx++) {
          if (cx < 0 || cy < 0 || cx >= W || cy >= H) continue;
          const i = cy * W + cx;
          if (this.tiles[i] !== Tile.Empty) continue;
          if (this.belts[i] && !this.frost.has(i)) continue; // a belt or ice of the map: left alone
          // only cells the hull really covers (the nearest point of the cell is within reach)
          const nx = Math.max(cx, Math.min(cx + 1, t.x)), ny = Math.max(cy, Math.min(cy + 1, t.y));
          if (Math.hypot(nx - t.x, ny - t.y) > R) continue;
          this.frost.set(i, FROST_LIFE);
          this.belts[i] = ICE;
        }
    }
    for (const [i, life] of this.frost) {
      // a cork block built on the frost (the Maçon) wipes it; without a Givré, it all melts quickly
      const left = (skaters ? life : Math.min(life, FROST_THAW)) - dt;
      if (left <= 0 || this.tiles[i] !== Tile.Empty) { this.frost.delete(i); if (this.belts[i] === ICE) this.belts[i] = 0; }
      else this.frost.set(i, left);
    }
  }

  /** A blast melts the frost around it (iteration 31). */
  meltFrost(x: number, y: number, R: number) {
    for (const i of this.frost.keys()) {
      if (Math.hypot((i % W) + 0.5 - x, Math.floor(i / W) + 0.5 - y) < R + 0.35) { this.frost.delete(i); if (this.belts[i] === ICE) this.belts[i] = 0; }
    }
  }

  // -------------------------------------------------------------- « La neige » (iteration 42)

  /**
   * A tank ploughs through deep snow (slowly), and the cell it leaves behind is packed into a trail (full speed for
   * whoever follows, itself included when it turns back); a trail nobody drives on is covered again by the snowfall
   * after SNOW_REFILL seconds. The Foreur under the table and the Sauterelle in the air pack nothing.
   */
  stepSnow(dt: number) {
    const SNOW_REFILL = this.refill;
    for (const t of this.tanks) {
      const c = t.alive && !under(t) && t.x >= 0 && t.y >= 0 && t.x < W && t.y < H ? Math.floor(t.y) * W + Math.floor(t.x) : -1;
      const was = this.snowAt.get(t.id);
      if (was === c) {
        if (c >= 0 && this.belts[c] === PACKED) this.packed.set(c, SNOW_REFILL); // driving on a trail keeps it open
        continue;
      }
      if (was !== undefined && was >= 0 && (this.belts[was] === SNOW || this.belts[was] === PACKED)) {
        this.belts[was] = PACKED;
        this.packed.set(was, SNOW_REFILL);
      }
      if (c >= 0) this.snowAt.set(t.id, c); else this.snowAt.delete(t.id);
    }
    for (const [i, left] of this.packed) {
      if (left - dt <= 0) { this.packed.delete(i); if (this.belts[i] === PACKED) this.belts[i] = SNOW; }
      else this.packed.set(i, left - dt);
    }
  }

  /** Seconds before a trail is covered again: much sooner in a blizzard (iteration 54). */
  get refill() { return this.blizzard ? BLIZZARD_REFILL : SNOW_REFILL; }

  /** A blast blows the snow away around it (iteration 42): bare trails, until the snowfall covers them again. */
  clearSnow(x: number, y: number, R: number) {
    const SNOW_REFILL = this.refill;
    for (let cy = Math.floor(y - R); cy <= Math.floor(y + R); cy++)
      for (let cx = Math.floor(x - R); cx <= Math.floor(x + R); cx++) {
        if (cx < 0 || cy < 0 || cx >= W || cy >= H) continue;
        const i = cy * W + cx;
        if (this.belts[i] !== SNOW && this.belts[i] !== PACKED) continue;
        if (Math.hypot(cx + 0.5 - x, cy + 0.5 - y) > R + 0.2) continue;
        this.belts[i] = PACKED;
        this.packed.set(i, SNOW_REFILL);
      }
  }

  /** Packed snow for the snapshots (iteration 42): a bit per cell of the table, in hexadecimal; undefined without snow. */
  netSnow(): string | undefined {
    if (!this.snowy) return undefined;
    let out = '';
    for (let i = 0; i < W * H; i += 4) {
      let n = 0;
      for (let k = 0; k < 4; k++) if (this.belts[i + k] === PACKED) n |= 1 << k;
      out += n.toString(16);
    }
    return out;
  }

  /** The floor layer of the map as it was drawn (without the Givré's frost, nor the trails in the snow), for the level message. */
  floorBelts(): number[] | undefined {
    if (!this.belts.length) return undefined;
    const b = this.belts.slice();
    for (const i of this.frost.keys()) b[i] = 0;
    for (const i of this.packed.keys()) if (b[i] === PACKED) b[i] = SNOW;
    return b.some(Boolean) ? b : undefined;
  }

  /** Frost of the Givré for the snapshots: flat pairs [cell, tenths of a second before it melts], undefined if none. */
  netFrost(): number[] | undefined {
    if (!this.frost.size) return undefined;
    const out: number[] = [];
    for (const [i, life] of this.frost) out.push(i, Math.ceil(life * 10));
    return out;
  }

  // -------------------------------------------------------------- « Drapeaux » (iteration 24)

  /** Carried flags follow their carrier (and fall with it), dropped ones fly home after a while; grabs, returns and captures. */
  stepFlags(dt: number) {
    const flags = this.flags!;
    const before = this.ctfTime;
    this.ctfTime += dt;
    if (before < CTF_ROUND - 30 && this.ctfTime >= CTF_ROUND - 30) this.events.push(['flag', 0, 0, 0, 0, 5]); // 30 seconds left
    this.ctfRespawn(dt);
    for (const f of flags) {
      if (f.state === 1) {
        const c = this.tankById(f.carrier);
        if (!c || !c.alive) {
          f.state = 2; f.dropT = 0; f.carrier = 0;
          this.events.push(['flag', r2(f.x), r2(f.y), f.team, c?.id ?? 0, 1]);
        } else {
          f.x = c.x; f.y = c.y;
          const home = flags.find((o) => o.team === c.team);
          if (home && !this.ctfWinner && Math.hypot(c.x - home.hx, c.y - home.hy) < CTF_CAPTURE) {
            this.ctfWinner = c.team;
            this.events.push(['flag', r2(home.hx), r2(home.hy), f.team, c.id, 3]);
          }
          continue;
        }
      }
      if (f.state === 2) {
        f.dropT += dt;
        if (f.dropT >= CTF_RETURN) { this.flagHome(f, 0); continue; }
      }
      for (const t of this.tanks) {
        if (!t.alive || t.kind !== 'player' || Math.hypot(t.x - f.x, t.y - f.y) > CTF_GRAB) continue;
        if (t.team !== f.team) {
          if (flags.some((o) => o.carrier === t.id)) continue;
          f.state = 1; f.carrier = t.id; f.dropT = 0;
          this.events.push(['flag', r2(f.x), r2(f.y), f.team, t.id, 0]);
          this.botSay(t, EMOTE_ICI); // « Par ici ! »: a rival carrying the flag calls its team
          break;
        } else if (f.state === 2) { this.flagHome(f, t.id); break; } // a touch from a teammate sends it home
      }
    }
    this.ctfBrains();
  }

  /** Destroyed tanks come back at their starting spot a few seconds later, briefly untouchable. */
  private ctfRespawn(dt: number, delay = CTF_RESPAWN) {
    for (const t of this.tanks) {
      if (t.kind !== 'player' || ((t.team < 1 || t.team > 4) && !this.siege)) continue; // two teams for the flags, one per tank in a hunt (and everyone in « Le siège »)
      if (!this.ctfHome.has(t.id)) this.ctfHome.set(t.id, [t.x, t.y]);
      if (t.alive) continue;
      const left = (this.ctfBack.get(t.id) ?? delay) - dt;
      if (left > 0) { this.ctfBack.set(t.id, left); continue; }
      this.ctfBack.delete(t.id);
      const [hx, hy] = this.ctfHome.get(t.id)!;
      const busy = this.tanks.filter((o) => o.alive).map((o): [number, number] => [o.x, o.y]);
      let x = hx, y = hy;
      if (busy.some(([ox, oy]) => Math.hypot(ox - x, oy - y) < TANK_R * 2.2)) {
        // someone parked on the spot: the nearest free cell around it
        for (let rad = 1; rad < 6 && x === hx && y === hy; rad++) {
          for (let dy = -rad; dy <= rad && x === hx && y === hy; dy++) for (let dx = -rad; dx <= rad; dx++) {
            const cx = Math.floor(hx) + dx, cy = Math.floor(hy) + dy;
            if (cx < 0 || cy < 0 || cx >= W || cy >= H || this.tiles[cy * W + cx] !== Tile.Empty) continue;
            if (busy.some(([ox, oy]) => Math.hypot(ox - cx - 0.5, oy - cy - 0.5) < TANK_R * 2.2)) continue;
            x = cx + 0.5; y = cy + 0.5; break;
          }
        }
      }
      t.x = x; t.y = y; t.vx = t.vy = 0;
      t.alive = true;
      t.hp = t.maxHp;
      t.buffs.bounce = t.buffs.turbo = t.buffs.fan = 0;
      t.buffs.heavy = t.chill = undefined;
      t.buffs.ghost = t.buffs.remote = t.buffs.yoyo = t.buffs.magnet = t.buffs.umbrella = undefined;
      t.buffs.shield = false;
      t.buffs.invuln = CTF_SAFE;
      t.fireCd = 0.4;
      t.body = t.turret = Math.atan2(H / 2 - y, W / 2 - x);
      if (t.ai) { t.ai.path = []; t.ai.pathT = 0; t.ai.dodgeT = 0; t.ai.goal = undefined; }
      this.events.push(['flag', r2(x), r2(y), t.team, t.id, 4]);
    }
  }

  private flagHome(f: CtfFlag, by: number) {
    f.state = 0; f.carrier = 0; f.dropT = 0;
    this.events.push(['flag', r2(f.x), r2(f.y), f.team, by, 2]);
    f.x = f.hx; f.y = f.hy;
  }

  /**
   * AI tanks of a flag round get a goal: the carrier heads home, a dropped flag of ours is fetched back, the last tank of
   * a pair guards the base (and chases a thief), the other one raids. They still shoot at whatever they see on the way.
   */
  private ctfBrains() {
    const flags = this.flags!;
    for (const t of this.tanks) {
      if (!t.alive || !t.ai || t.kind !== 'player') continue;
      const mine = flags.find((f) => f.team === t.team), theirs = flags.find((f) => f.team !== t.team);
      if (!mine || !theirs) continue;
      let goal: Pt | undefined;
      const thief = mine.state === 1 ? this.tankById(mine.carrier) : undefined;
      if (theirs.carrier === t.id) goal = { x: mine.hx, y: mine.hy };
      else if (mine.state === 2) goal = mine;
      else {
        const mates = this.tanks.filter((o) => o.alive && o.kind === 'player' && o.team === t.team);
        const guard = mates.length >= 2 && mates.every((o) => o.id <= t.id);
        if (guard) goal = thief ?? (Math.hypot(t.x - mine.hx, t.y - mine.hy) > 5 ? { x: mine.hx, y: mine.hy } : undefined);
        else if (theirs.state !== 1) goal = theirs;
        else goal = thief; // a teammate has their flag: escort it, or go after ours
      }
      const cell = goal ? Math.floor(goal.y) * W + Math.floor(goal.x) : undefined;
      if (cell !== t.ai.goal) { t.ai.goal = cell; t.ai.path = []; t.ai.pathT = 0; }
    }
  }

  netFlags(): NetFlag[] | undefined {
    return this.flags?.map((f): NetFlag => [f.team, r2(f.x), r2(f.y), f.carrier, f.state, f.state === 2 ? Math.max(0, Math.ceil(CTF_RETURN - f.dropT)) : 0]);
  }

  // -------------------------------------------------------------- storm

  stepStorm(dt: number) {
    if (this.flash > 0) this.flash -= dt;
    // the Grondeur owns the sky while it stands: the storm only strikes where it calls (iteration 18)
    if (this.storm && !this.tanks.some((t) => t.alive && t.kind === 'thunder')) {
      this.stormNext -= dt;
      if (this.stormNext <= 0) {
        const [a, b] = BOLT_EVERY;
        this.stormNext = a + Math.random() * (b - a);
        this.spawnBolt();
      }
    }
    for (const bo of this.bolts) {
      bo.t += dt;
      if (bo.t >= BOLT_WARN) this.strike(bo);
    }
    this.bolts = this.bolts.filter((bo) => bo.t < BOLT_WARN);
  }

  /** Announce a strike: usually close to a tank (anyone's, so it can help as well as hurt), sometimes anywhere. */
  spawnBolt(at?: { x: number; y: number }): Bolt | undefined {
    const alive = this.tanks.filter((t) => t.alive);
    for (let tries = 0; tries < 40; tries++) {
      let x: number, y: number;
      if (at && tries === 0) { x = at.x; y = at.y; }
      else if (alive.length && Math.random() < 0.7) {
        const t = alive[Math.floor(Math.random() * alive.length)];
        const a = Math.random() * Math.PI * 2, d = 0.5 + Math.random() * 1.9;
        x = t.x + Math.cos(a) * d; y = t.y + Math.sin(a) * d;
      } else {
        x = 1 + Math.random() * (W - 2); y = 1 + Math.random() * (H - 2);
      }
      const bo = this.boltAt(x, y);
      if (bo) return bo;
    }
    return undefined;
  }

  /** Announce a strike right there, unless the spot is a wall, a tunnel roof or too close to another strike. */
  boltAt(x: number, y: number, gap = BOLT_R * 2): Bolt | undefined {
    // rounded first: the announced spot is the one checked (a strike at 4.998 used to be sent as 5.00, on the wall next door)
    x = r2(Math.max(0.6, Math.min(W - 0.6, x))); y = r2(Math.max(0.6, Math.min(H - 0.6, y)));
    // « Les paratonnerres » (iteration 70): the nearest lightning rod within reach draws the strike onto its tip
    if (this.rods.length) {
      let rod = -1, rd = ROD_REACH;
      for (const i of this.rods) {
        const d = Math.hypot((i % W) + 0.5 - x, Math.floor(i / W) + 0.5 - y);
        if (d < rd) { rd = d; rod = i; }
      }
      if (rod >= 0) {
        if (this.tiles[rod] !== Tile.Rod || this.bolts.some((o) => o.rod === rod)) return undefined; // one strike at a time on a rod
        const bo: Bolt = { x: (rod % W) + 0.5, y: Math.floor(rod / W) + 0.5, t: 0, rod };
        this.bolts.push(bo);
        this.events.push(['rodzap', rod % W, Math.floor(rod / W), BOLT_WARN]);
        return bo;
      }
    }
    const tile = tileAt(this.tiles, Math.floor(x), Math.floor(y));
    if (tile === Tile.Wall || tile === Tile.Tall || tile === Tile.Tunnel) return undefined;
    if (this.bolts.some((o) => Math.hypot(o.x - x, o.y - y) < gap)) return undefined;
    const bo: Bolt = { x, y, t: 0 };
    this.bolts.push(bo);
    this.events.push(['zap', bo.x, bo.y, BOLT_WARN]);
    return bo;
  }

  /** The lightning falls: tanks, shells and cork in reach are gone, mines go off, and the whole table lights up. */
  strike(bo: Bolt) {
    if (bo.rod !== undefined) { this.rodStrike(bo); return; }
    this.events.push(['bolt', bo.x, bo.y]);
    this.flash = BOLT_FLASH;
    if (this.dominos) this.blastDominos(bo.x, bo.y, BOLT_R, 0); // « Les dominos » (iteration 79)
    if (this.hedges) this.blastHedges(bo.x, bo.y, BOLT_R); // « Les haies » (iteration 85)
    if (this.kegs) this.blastKegs(bo.x, bo.y, BOLT_R, 0); // « Les tonneaux » (iteration 118)
    if (this.clouds.length) this.blowFlour(bo.x, bo.y, BOLT_R); // the flour of the Meunier is blown away (iteration 64)
    for (const t of this.tanks) {
      // a tank hiding in a tunnel is under a roof (iteration 13); the Grondeur's lightning rod takes the hit for it (iteration 18)
      if (t.alive && !this.inTunnel(t) && t.kind !== 'thunder' && Math.hypot(t.x - bo.x, t.y - bo.y) < BOLT_R + t.r * 0.4) this.killTank(t, undefined, KO_BOLT);
    }
    for (const b of this.bullets) {
      if (!b.dead && Math.hypot(b.x - bo.x, b.y - bo.y) < BOLT_R) b.dead = true;
    }
    for (const m of this.mines) {
      if (!m.dead && Math.hypot(m.x - bo.x, m.y - bo.y) < BOLT_R + 0.3 && (m.fuse < 0 || m.fuse > 0.12)) m.fuse = 0.12;
    }
    for (let cy = Math.floor(bo.y - 2); cy <= Math.floor(bo.y + 2); cy++) {
      for (let cx = Math.floor(bo.x - 2); cx <= Math.floor(bo.x + 2); cx++) {
        if (!isFragile(tileAt(this.tiles, cx, cy))) continue; // cork, and snowmen (iteration 53)
        if (Math.hypot(cx + 0.5 - bo.x, cy + 0.5 - bo.y) < BOLT_R + 0.35) {
          this.tiles[cy * W + cx] = Tile.Empty;
          this.events.push(['block', cx, cy]);
        }
      }
    }
    this.collapseBridges(bo.x, bo.y, BOLT_R); // the lightning brings bridges down too (iteration 33)
  }

  /**
   * « Les paratonnerres » (iteration 70): the lightning falls on a rod's copper tip and runs down into the floor. Nobody is
   * hurt (not even a tank leaning on the plinth), nothing breaks; but the current sets off every mine within ROD_SHOCK of
   * its foot, and the whole table lights up like any strike.
   */
  rodStrike(bo: Bolt) {
    this.flash = BOLT_FLASH;
    this.rodHits++;
    let mines = 0;
    for (const m of this.mines) {
      if (m.dead || Math.hypot(m.x - bo.x, m.y - bo.y) >= ROD_SHOCK) continue;
      if (m.fuse < 0 || m.fuse > 0.25) { m.fuse = 0.25; mines++; }
    }
    this.events.push(['rodbolt', bo.rod! % W, Math.floor(bo.rod! / W), mines]);
  }

  // -------------------------------------------------------------- bonus crates

  stepBonuses(dt: number) {
    // a Pilleur on the table: crates fall faster, there is something to race for (iteration 15)
    this.bonusNext -= this.tanks.some((t) => t.alive && t.kind === 'thief') ? dt * THIEF_CRATE_RUSH : dt;
    if (this.bonusNext <= 0) {
      const [a, b] = this.bonusEvery;
      this.bonusNext = a + Math.random() * (b - a);
      if (this.bonuses.length < this.bonusCap) this.spawnBonus();
    }
    for (const c of this.bonuses) {
      if (c.hook !== undefined && !this.carryCrate(c)) continue; // « Le yo-yo de poche » (iteration 81): on a string, on its way home
      c.t += dt;
      if (c.t >= BONUS_LIFE && !c.gold) { c.dead = true; continue; }
      if (c.t < 0.5) continue; // still dropping in
      if (this.belts.length) [c.x, c.y] = beltStep(this.tiles, this.belts, c.x, c.y, BONUS_R, dt); // and so do the crates
      if (!c.gold) this.pullCrates(c, dt); // « L’Aimant de poche » (iteration 104): a magnet nearby draws it in (never the golden crate)
      for (const t of this.tanks) {
        if (!t.alive || (t.kind !== 'player' && t.kind !== 'thief')) continue;
        const rr = TANK_R + BONUS_R;
        if ((t.x - c.x) ** 2 + (t.y - c.y) ** 2 < rr * rr) {
          c.dead = true;
          this.giveBonus(t, c.kind);
          if (t.kind === 'thief') t.loot = c.kind;
          if (this.hunt && t.kind === 'player') this.huntScore(t, c);
          this.events.push(['bonus', r2(c.x), r2(c.y), BONUS_KINDS.indexOf(c.kind), t.id]);
          break;
        }
      }
      if (!c.dead) this.planeCrate(c); // « L’Avion en papier » (iteration 122): a player's plane brings it back
    }
    this.bonuses = this.bonuses.filter((c) => !c.dead);
  }

  /** Drop a crate on a free tile, away from every tank, mine and crate. */
  spawnBonus(kind?: BonusKind, middle = false): Bonus | undefined {
    for (let tries = 0; tries < 60; tries++) {
      // middle: the golden crate of a hunt looks for a spot near the centre first (fair to every corner)
      const spread = middle && tries < 40 ? 2 + tries / 6 : 0;
      const cx = spread ? Math.floor(W / 2 + (Math.random() * 2 - 1) * spread) : 1 + Math.floor(Math.random() * (W - 2));
      const cy = spread ? Math.floor(H / 2 + (Math.random() * 2 - 1) * spread) : 1 + Math.floor(Math.random() * (H - 2));
      if (cx < 1 || cy < 1 || cx >= W - 1 || cy >= H - 1) continue;
      if (this.tiles[cy * W + cx] !== Tile.Empty) continue;
      const x = cx + 0.5, y = cy + 0.5;
      const near = (ox: number, oy: number, d: number) => (ox - x) ** 2 + (oy - y) ** 2 < d * d;
      if (this.tanks.some((t) => t.alive && near(t.x, t.y, 2.5))) continue;
      if (this.mines.some((m) => near(m.x, m.y, MINE_BLAST + 0.3))) continue;
      if (this.bonuses.some((o) => near(o.x, o.y, 3))) continue;
      const pool = this.bonusKinds?.length ? this.bonusKinds : BONUS_KINDS;
      const k = kind ?? pool[Math.floor(Math.random() * pool.length)];
      const c: Bonus = { id: this.nextId++, kind: k, x, y, t: 0, dead: false };
      this.bonuses.push(c);
      this.events.push(['crate', x, y, BONUS_KINDS.indexOf(k)]);
      // the Pilleurs hear it fall and turn towards it
      for (const o of this.tanks) if (o.alive && o.kind === 'thief' && o.ai) o.ai.pathT = Math.min(o.ai.pathT, 0.4);
      return c;
    }
    return undefined;
  }

  giveBonus(t: Tank, kind: BonusKind) {
    if (kind === 'gift') { // « Le Cadeau » (iteration 113): the paper tears, two different bonuses pop out at once
      const inside = giftContents();
      for (const k of inside) this.giveBonus(t, k);
      this.events.push(['gift', r2(t.x), r2(t.y), t.id, BONUS_KINDS.indexOf(inside[0]), BONUS_KINDS.indexOf(inside[1])]);
      this.gifts++;
      return;
    }
    if (kind === 'shield') t.buffs.shield = true;
    else if (kind === 'freeze') this.freezeFoes(t);
    else if (kind === 'juggle') { // « La Jonglerie » (iteration 129): three balls go up over its head, one after the other
      t.buffs.juggle = BONUS_INFO.juggle.duration * (t.ranks && t.ranks[2] >= 2 ? LONG_BUFFS : 1);
      if (!t.jug) t.jug = { ph: t.turret, slots: new Array(JUG_MAX).fill(0), toss: 0, want: 0, volley: this.nextId++, caught: 0, thrown: 0, bonus: true };
      else if (t.jug.bonus) t.jug.toss = Math.min(t.jug.toss, JUG_BONUS_FIRST);
      this.juggleCrates++;
    }
    else t.buffs[kind] = BONUS_INFO[kind].duration * (t.ranks && t.ranks[2] >= 2 ? LONG_BUFFS : 1);
  }

  speedOf(t: Tank) {
    return t.spec.speed * (t.buffs.turbo > 0 ? TURBO_MULT : 1) * (this.petard && this.petard.holder === t.id ? PETARD_SPEED : 1) // « Le pétard »: its carrier is in a hurry
      * (t.kind === 'pinata' ? 1 + PIN_LIGHTER * (t.maxHp - t.hp) : 1) // « La Piñata » (iteration 100): lighter with each ring of fringes gone
      * (t.gsnow ? 1 + GB_LIGHTER * (3 - t.gsnow.balls) : 1) // « Le Grand Bonhomme » (iteration 107): lighter with each ball gone
      * (t.rally ? RALLY_SPEED : 1); // « Le Clairon » (iteration 111): under the charge, it hurries
  }

  // -------------------------------------------------------------- boss

  updateBoss(t: Tank) {
    if (t.kind === 'magus') return; // « Le Grand Illusionniste » (iteration 60): no volleys, its tricks are its weapon (updateConjurer)
    if (t.kind === 'train') return; // the Tortillard off its rails (no rails on this table): no volleys, just a tough target
    if (t.sled && t.sled.run > 0) return; // « Le Traîneau » (iteration 115): on its round, its timers wait
    if (t.gt && t.turtle!.flip > 0) return; // « La Grande Tortue » (iteration 131): on her back, her timers wait
    const bs = t.boss!;
    const thunder = t.kind === 'thunder', sower = t.kind === 'sower', bombard = t.kind === 'bombard', trawler = t.kind === 'trawler';
    if (bs.warn > 0) {
      bs.warn -= DT;
      if (bombard) t.turret = rotateToward(t.turret, Math.atan2(bs.ty - t.y, bs.tx - t.x), 5 * DT); // its big barrel swings toward the row
      if (t.kind === 'spinner') { // « Le Grand Lanceur » (iteration 92): its turret swings toward the nearest foe while the giant top spins up
        const f = this.nearestFoe(t);
        if (f) t.turret = rotateToward(t.turret, Math.atan2(f.y - t.y, f.x - t.x), 3.2 * DT);
      }
      if (trawler) { // « Le Chalutier » (iteration 75): its derrick swings toward the foe it picked while the horn sounds
        const f = this.nearestFoe(t);
        if (f) { bs.tx = f.x; bs.ty = f.y; }
        t.turret = rotateToward(t.turret, Math.atan2(bs.ty - t.y, bs.tx - t.x), 4 * DT);
      }
      if (bs.warn <= 0) { if (thunder) this.thunderCall(t); else if (sower) this.sow(t); else if (bombard) this.barrage(t); else if (t.kind === 'windmill') this.millVolley(t); else if (trawler) this.trawlCast(t); else if (t.kind === 'spinner') this.spinFan(t); else if (t.swing) this.sweetRing(t); else if (t.gsnow) this.snowFan(t); else if (t.sled) this.sleighSetOff(t); else if (t.gt) this.layEggs(t); else if (t.clock) this.cuckooSing(t); else this.bossVolley(t); }
      return;
    }
    if (trawler) this.trawlSweep(t);
    if (t.clock) { this.clockTick(t); return; } // « Le Coucou » (iteration 124): its clock, not a volley timer
    bs.volleyT -= DT;
    if (bs.volleyT <= 0) {
      // the Grondeur only raises its rod when someone is out there to strike
      if (thunder && !this.tanks.some((o) => o.alive && o.team !== t.team && !under(o))) { bs.volleyT = 0.5; return; }
      if (trawler) {
        // the Chalutier casts at a foe it can see; the horn sounds, it stops its run and holds still
        const f = this.nearestFoe(t);
        if (!f) { bs.volleyT = 0.5; return; }
        bs.tx = r2(f.x); bs.ty = r2(f.y);
        const tr = t.trawl!;
        if (tr.run > 0 && t.ai) { tr.run = 0; t.ai.goal = undefined; t.ai.path = []; t.ai.pathT = 0; }
        this.events.push(['horn', r2(t.x), r2(t.y), t.id]);
      }
      if (t.kind === 'spinner') {
        // « Le Grand Lanceur » (iteration 92): only when a foe is in sight and the table has room for more tops
        const f = this.nearestFoe(t);
        if (!f || this.tops.length >= SPIN_ALL || this.tops.filter((p) => p.owner === t.id).length >= SPIN_OWN) { bs.volleyT = 0.5; return; }
        this.events.push(['launch', r2(t.x), r2(t.y), t.id, r2(t.turret), 0]);
      }
      if (bombard) {
        // the Bombardier picks its foe now (night, fog and tunnels hide them as usual) and aims while it charges
        const f = this.barrageFoe(t);
        if (!f) { bs.volleyT = 0.5; return; }
        bs.tx = r2(f.x); bs.ty = r2(f.y);
      }
      if (t.swing) {
        // « La Grande Piñata » (iteration 102): only with a foe on the table and room in the air for more sweets
        if (!this.nearestFoe(t) || this.ownSweets(t) >= GP_MAX_SWEETS) { bs.volleyT = 0.5; return; }
        this.events.push(['pinata', r2(t.x), r2(t.y), 2, t.id, t.hp]); // 2: it starts twirling on its rope
      }
      if (t.gsnow) {
        // « Le Grand Bonhomme » (iteration 107): only with a foe in sight and room in the air for more snowballs
        if (!this.nearestFoe(t) || this.ownSnow(t) >= GB_MAX_SNOW) { bs.volleyT = 0.5; return; }
        this.events.push(['gsnow', r2(t.x), r2(t.y), 2, t.id, t.gsnow.balls]); // 2: it raises both arms
      }
      if (t.sled) {
        // « Le Traîneau » (iteration 115): only with a foe in sight; its bells ring, then it sets off on its round
        if (!this.nearestFoe(t)) { bs.volleyT = 0.5; return; }
        this.events.push(['sleigh', r2(t.x), r2(t.y), 0, t.id]); // 0: its bells ring
      }
      if (t.gt) {
        // « La Grande Tortue » (iteration 131): only with a foe in sight and room on the table for more eggs; she stops, « Ponte ! »
        const room = GT_MAX_EGGS - this.mines.filter((m) => !m.dead && m.owner === t.id).length;
        if (!this.nearestFoe(t) || room <= 0) { bs.volleyT = 0.5; return; }
        this.events.push(['gturtle', r2(t.x), r2(t.y), 0, t.id, Math.min(room, GT_CLUTCH[bs.rage ? 1 : 0])]);
      }
      const mill = t.kind === 'windmill';
      const spin = t.kind === 'spinner';
      const gp = !!t.swing;
      const gb = !!t.gsnow;
      bs.warn = thunder ? THUNDER_WARN : sower ? SOWER_WARN : bombard ? BOMBARD_WARN : mill ? MILL_VOLLEY_WARN : trawler ? TRAWL_WARN : spin ? SPIN_WARN : gp ? GP_WARN : gb ? GB_WARN : t.sled ? SL_WARN : t.gt ? GT_WARN : BOSS_VOLLEY_WARN;
      bs.volleyT = (thunder ? THUNDER_EVERY : sower ? SOWER_EVERY : bombard ? BOMBARD_EVERY : mill ? MILL_VOLLEY_EVERY : trawler ? TRAWL_EVERY : spin ? SPIN_EVERY : gp ? GP_EVERY : gb ? GB_EVERY : t.sled ? SL_EVERY : t.gt ? GT_EVERY : BOSS_VOLLEY_EVERY)[bs.rage ? 1 : 0] * (0.85 + Math.random() * 0.3);
    }
  }

  /**
   * The Semeur (iteration 25) sows: giant seed-mines fly out of its hopper, one in front of each foe (where it is
   * heading), the rest all around itself. A seed bursts on its own after a few seconds (sparing the Semeur), or at once
   * when a shell hits it: then its blast belongs to the shooter, and it hurts the Semeur too. Returns the seeds thrown.
   */
  sow(t: Tank): number {
    const rage = t.boss!.rage ? 1 : 0;
    const mine = this.mines.filter((m) => !m.dead && m.owner === t.id).length;
    const n = Math.min(SOWER_SEEDS[rage], SOWER_MAX - mine);
    const spots: Pt[] = [];
    const ok = (x: number, y: number) => x > 0.6 && y > 0.6 && x < W - 0.6 && y < H - 0.6
      && tileAt(this.tiles, Math.floor(x), Math.floor(y)) === Tile.Empty
      && Math.hypot(x - t.x, y - t.y) > t.r + 0.7
      && !spots.some((p) => Math.hypot(p.x - x, p.y - y) < 1.1)
      && !this.mines.some((m) => !m.dead && Math.hypot(m.x - x, m.y - y) < 0.9);
    const foes = this.tanks.filter((o) => o.alive && o.team !== t.team && !under(o));
    for (const f of foes) {
      if (spots.length >= n) break;
      for (let tries = 0; tries < 10; tries++) {
        const a = f.body + (Math.random() - 0.5) * (0.9 + tries * 0.3), d = 1.3 + Math.random() * 0.9;
        const x = f.x + Math.cos(a) * d, y = f.y + Math.sin(a) * d;
        if (ok(x, y)) { spots.push({ x, y }); break; }
      }
    }
    for (let tries = 0; spots.length < n && tries < 50; tries++) {
      const a = Math.random() * Math.PI * 2, d = 1.5 + Math.random() * 2.8;
      const x = t.x + Math.cos(a) * d, y = t.y + Math.sin(a) * d;
      if (ok(x, y)) spots.push({ x, y });
    }
    for (const p of spots) {
      this.mines.push({ id: this.nextId++, owner: t.id, team: t.team, x: r2(p.x), y: r2(p.y), t: 0, fuse: -1, dead: false, blast: SEED_BLAST, seed: SEED_RIPEN[rage] });
    }
    if (spots.length) this.events.push(['sow', r2(t.x), r2(t.y), t.id, spots.length]);
    return spots.length;
  }

  /**
   * The Grondeur (iteration 18) calls the lightning: a strike announced under each foe (a little off the mark),
   * and enraged a second one where the foe is heading. Strikes fall BOLT_WARN later, like the storm's: there is time to run.
   */
  thunderCall(t: Tank) {
    const per = THUNDER_PER_FOE[t.boss!.rage ? 1 : 0];
    const foes = this.tanks.filter((o) => o.alive && o.team !== t.team && !under(o));
    let n = 0;
    for (const f of foes) {
      for (let k = 0; k < per && n < THUNDER_MAX; k++) {
        for (let tries = 0; tries < 6; tries++) {
          const a = Math.random() * Math.PI * 2, off = tries ? 0.4 + Math.random() * 1.2 : Math.random() * 0.45;
          const lead = k ? 1.9 : 0; // ahead along its hull
          const x = f.x + Math.cos(f.body) * lead + Math.cos(a) * off, y = f.y + Math.sin(f.body) * lead + Math.sin(a) * off;
          if (Math.hypot(x - t.x, y - t.y) < t.r + 0.5) continue; // never right on itself
          if (this.boltAt(x, y, BOLT_R * 1.4)) { n++; break; }
        }
      }
    }
    if (n) this.events.push(['call', r2(t.x), r2(t.y), t.id, n]);
  }

  // -------------------------------------------------------------- « Le Chalutier » (iteration 75)

  /** « Le coup de filet »: a fan of Pêcheur nets from its derrick, toward the foe it picked. Returns the nets cast. */
  trawlCast(t: Tank): number {
    const n = TRAWL_NETS[t.boss!.rage ? 1 : 0];
    const tip = t.r + 0.22;
    let cast = 0;
    for (let i = 0; i < n; i++) {
      const a = t.turret + (i - (n - 1) / 2) * TRAWL_FAN, dx = Math.cos(a), dy = Math.sin(a);
      const x = t.x + dx * tip, y = t.y + dy * tip;
      if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) {
        this.events.push(['snag', r2(x), r2(y), r2(a)]);
        continue;
      }
      if (!cast) this.events.push(['shot', r2(x), r2(y), r2(a), SHELL_NET, t.id]); // one splash of the derrick for the whole fan
      this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * NET_SPEED, vy: dy * NET_SPEED, bounces: 0, rocket: false, dead: false, net: true });
      cast++;
    }
    t.reveal = NIGHT_REVEAL;
    t.fireCd = Math.max(t.fireCd, 0.6);
    return cast;
  }

  /**
   * Between two casts it sweeps: now and then it picks a spot right past the nearest foe it can see and drives there,
   * so that its trawl swings over that foe. A run ends on the spot, after SWEEP_MAX seconds, or when the horn sounds.
   */
  trawlSweep(t: Tank) {
    const tr = t.trawl!, ai = t.ai;
    if (!ai) return;
    if (tr.run > 0) {
      tr.run -= DT;
      const g = ai.goal;
      const there = g !== undefined && Math.hypot((g % W) + 0.5 - t.x, Math.floor(g / W) + 0.5 - t.y) < 0.75;
      if (tr.run <= 0 || g === undefined || there) {
        tr.run = 0;
        if (g !== undefined) { ai.goal = undefined; ai.path = []; ai.pathT = 0; }
        tr.sweepT = SWEEP_EVERY * (0.7 + Math.random() * 0.6);
      }
      return;
    }
    tr.sweepT -= DT;
    if (tr.sweepT > 0) return;
    tr.sweepT = 0.8; // nobody to sweep, or no room: try again in a moment
    const foe = this.nearestFoe(t);
    if (!foe) return;
    const base = Math.atan2(foe.y - t.y, foe.x - t.x);
    const free = (cx: number, cy: number) => cx >= 1 && cy >= 1 && cx < W - 1 && cy < H - 1 && this.tiles[cy * W + cx] === Tile.Empty;
    for (const past of [SWEEP_PAST, SWEEP_PAST * 0.6, 1.1]) {
      for (const side of [0, 0.55, -0.55]) {
        const x = foe.x + Math.cos(base + side) * past, y = foe.y + Math.sin(base + side) * past;
        const cx = Math.floor(x), cy = Math.floor(y);
        // its big hull needs the cells round the spot clear too
        if (!free(cx, cy) || !free(cx + 1, cy) || !free(cx - 1, cy) || !free(cx, cy + 1) || !free(cx, cy - 1)) continue;
        ai.goal = cy * W + cx; ai.path = []; ai.pathT = 0;
        tr.run = SWEEP_MAX;
        return;
      }
    }
  }

  /** The trawls follow their trawlers like ropes, and catch the foes they sweep over (stepped after the tanks moved). */
  stepTrawls() {
    for (const t of this.tanks) {
      if (!t.alive || !t.trawl) continue;
      const tr = t.trawl;
      const [sx, sy] = trawlStern(t.x, t.y, t.body, t.r);
      [tr.tx, tr.ty] = trawlTail(sx, sy, tr.tx, tr.ty, t.body, W, H);
      for (const o of this.tanks) {
        if (!o.alive || o.team === t.team || under(o) || o.chill !== undefined || o.slip || o.boss || o.rail || o.car) continue;
        if (o.buffs.invuln > 0 || this.inTunnel(o)) continue;
        if (trawlDist(sx, sy, tr.tx, tr.ty, o.x, o.y) > o.r + TRAWL_HALF) continue;
        this.trawlTank(t, o);
      }
    }
  }

  /** The trawl sweeps over the foe o: a shield tears it (spent), otherwise o is caught in it for TRAWL_TIME seconds. */
  trawlTank(t: Tank, o: Tank) {
    o.slip = TRAWL_TIME + TRAWL_SLIP;
    if (o.buffs.shield) {
      o.buffs.shield = false;
      o.buffs.invuln = 0.5;
      if (o.ranks && o.ranks[2] >= 3) o.reshield = RESHIELD_SECONDS; // « Bouclier qui revient »
      this.events.push(['shield', r2(o.x), r2(o.y), o.id]);
      this.events.push(['snag', r2(o.x), r2(o.y), r2(t.body)]);
      return;
    }
    o.chill = TRAWL_TIME; o.dizzy = o.bubbled = undefined;
    o.netted = true;
    o.vx = o.vy = 0;
    if (o.ai) { o.ai.dodgeT = 0; o.ai.path = []; }
    this.events.push(['net', r2(o.x), r2(o.y), o.id, t.id, 1]);
  }

  /** A ring of shells all around the hull, rotated a little more each time. */
  bossVolley(t: Tank) {
    const bs = t.boss!;
    const n = BOSS_VOLLEY_SHOTS[bs.rage ? 1 : 0];
    bs.spin += 0.5 + Math.random() * 0.6;
    const tip = t.r + 0.2;
    for (let i = 0; i < n; i++) {
      const a = bs.spin + (i * Math.PI * 2) / n, dx = Math.cos(a), dy = Math.sin(a);
      const x = t.x + dx * tip, y = t.y + dy * tip;
      if (bulletBlocked(this.tiles, x, y, BULLET_R)) continue;
      const sp = BULLET_SPEED * 0.8;
      this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces: 0, rocket: false, dead: false });
    }
    this.events.push(['volley', r2(t.x), r2(t.y), t.id]);
  }

  /**
   * « Le Grand Lanceur » (iteration 92): the giant top has spun up, a fan of tops flies along its gun's line (three, five
   * enraged), cut short when the table is full of tops or a spot is blocked. Returns the tops launched.
   */
  spinFan(t: Tank): number {
    const rage = t.boss!.rage ? 1 : 0;
    const room = Math.min(SPIN_ALL - this.tops.length, SPIN_OWN - this.tops.filter((p) => p.owner === t.id).length);
    let n = 0;
    const fan = fanAngles(t.turret, SPIN_FAN[rage]);
    for (let k = 0; k < fan.length; k++) {
      if (n >= room) break;
      // every other top of the fan starts a step further out (a V), so two neighbours never start on top of each other
      const a = fan[k], dx = Math.cos(a), dy = Math.sin(a), tip = t.r + TOP_R + 0.06, far = Math.round(Math.abs(k - (fan.length - 1) / 2)) % 2 ? SPIN_STAGGER : 0;
      const x = t.x + dx * (tip + far), y = t.y + dy * (tip + far);
      if (!inTable(x, y) || this.ballBlocked(x, y, TOP_R) || this.ballBlocked(t.x + dx * tip, t.y + dy * tip, TOP_R) || this.ballBlocked(t.x + dx * t.r * 0.8, t.y + dy * t.r * 0.8, TOP_R * 0.8)) continue;
      if (this.tops.some((p) => Math.hypot(p.x - x, p.y - y) < TOP_R * 2)) continue;
      this.tops.push({ id: this.nextId++, x, y, vx: dx * TOP_FAST, vy: dy * TOP_FAST, wob: TOP_WOBBLE[0] + Math.random(), last: t.id, life: TOP_LIFE, owner: t.id });
      this.events.push(['launch', r2(x), r2(y), t.id, r2(a), n ? 3 : 1]); // 3: one more top of the fan (sparks only)
      n++;
    }
    if (!n) this.events.push(['launch', r2(t.x), r2(t.y), t.id, r2(t.turret), 2]);
    this.topSafe.set(t.id, Math.max(this.topSafe.get(t.id) ?? 0, LAUNCH_SAFE));
    this.topsLaunched += n;
    t.reveal = NIGHT_REVEAL;
    return n;
  }

  /**
   * A top that a foe's shell sent spinning runs into the Grand Lanceur (iteration 92): one hit point off (credited to
   * whoever kicked it), and it sees stars SPIN_DAZE seconds, its fan cancelled if it was spinning one up.
   */
  spinHit(t: Tank, p: Top) {
    const by = this.tankById(p.last);
    this.spinHits++;
    this.killTank(t, by, KO_SHELL);
    this.topSafe.set(t.id, SPIN_DAZE + SPIN_SAFE);
    if (!t.alive) return;
    if (t.boss && t.boss.warn > 0) { t.boss.warn = 0; this.events.push(['launch', r2(t.x), r2(t.y), t.id, r2(t.turret), 2]); }
    t.chill = SPIN_DAZE; t.dizzy = true; t.vx = t.vy = 0;
    if (t.ai) t.ai.dodgeT = 0;
    this.topDazes++;
    this.events.push(['top', r2((t.x + p.x) / 2), r2((t.y + p.y) / 2), 1, t.id]);
  }

  /**
   * « Le Grand Moulin » (iteration 65): « la moisson », a shell flies off the tip of each sail along its sweep (a pinwheel
   * of four), and enraged a second one from the middle of each sail. Returns the shells fired.
   */
  millVolley(t: Tank): number {
    const m = this.mills.find((k) => k.owner === t.id);
    if (!m) return 0;
    const rage = t.boss!.rage;
    const reach = m.r ?? GRAND_MILL_R;
    const spots = rage ? [reach - 0.35, reach * 0.6] : [reach - 0.35];
    const volley = this.nextId++;
    let n = 0;
    for (let k = 0; k < 4; k++) {
      const s = m.a + (k * Math.PI) / 2, ex = Math.cos(s), ey = Math.sin(s);
      const tx = -ey * m.dir, ty = ex * m.dir; // the way the sail sweeps
      for (const d of spots) {
        const x = m.x + ex * d + tx * 0.3, y = m.y + ey * d + ty * 0.3;
        if (x < 0.3 || y < 0.3 || x > W - 0.3 || y > H - 0.3 || bulletBlocked(this.tiles, x, y, BULLET_R)) continue;
        const sp = BULLET_SPEED * MILL_VOLLEY_SPEED;
        this.bullets.push({ id: this.nextId++, owner: t.id, x: r2(x), y: r2(y), vx: tx * sp, vy: ty * sp, bounces: 1, rocket: false, dead: false, volley });
        n++;
      }
    }
    this.events.push(['volley', r2(t.x), r2(t.y), t.id]);
    return n;
  }

  enrage(t: Tank, loud = true) {
    if (!t.boss || t.boss.rage) return;
    t.boss.rage = true;
    t.spec = { ...t.spec, speed: t.spec.speed * 1.35, fireCd: t.spec.fireCd * 0.7, mines: t.spec.mines + 1 };
    if (t.kind === 'drill' && t.boss.dig === 0) t.boss.digT = Math.min(t.boss.digT, 2);
    if (loud) {
      t.boss.volleyT = Math.min(t.boss.volleyT, 1.5);
      this.events.push(['rage', r2(t.x), r2(t.y), t.id]);
    }
  }

  // -------------------------------------------------------------- the Foreur (iteration 11)

  /**
   * The digging boss. On the surface it fights like a tank and drills through cork; every few seconds it
   * spins up, goes under the table, burrows toward a foe, makes the ground shake where it will come out,
   * then bursts out: everything in reach is blown away. Returns true when the AI must not drive it this tick.
   */
  updateDrill(t: Tank): boolean {
    const bs = t.boss!;
    const k = bs.rage ? 1 : 0;
    bs.digT -= DT;
    if (bs.dig === 0) {
      this.drillCork(t);
      const foes = this.tanks.some((o) => o.alive && o.team !== t.team);
      if (bs.digT <= 0 && foes) {
        bs.dig = 1;
        bs.digT = DRILL_DIG_WARN;
      }
      return false;
    }
    if (bs.dig === 1) {
      t.turret += DT * 6;
      if (bs.digT <= 0) {
        bs.dig = 2;
        bs.digT = DRILL_UNDER_MAX[k];
        this.events.push(['dig', r2(t.x), r2(t.y), t.id]);
        if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; t.ai.locked = false; }
      }
      return true;
    }
    if (bs.dig === 2) {
      // burrow toward the nearest foe (it can feel the treads above), straight under walls and holes
      let foe: Tank | undefined, bd = Infinity;
      for (const o of this.tanks) {
        if (!o.alive || o.team === t.team || under(o)) continue;
        const d = Math.hypot(o.x - t.x, o.y - t.y);
        if (d < bd) { bd = d; foe = o; }
      }
      if (foe) { bs.tx = foe.x; bs.ty = foe.y; }
      const dx = bs.tx - t.x, dy = bs.ty - t.y, d = Math.hypot(dx, dy);
      const sp = DRILL_UNDER_SPEED[k] * DT;
      if (d > sp) { t.x += (dx / d) * sp; t.y += (dy / d) * sp; t.body = Math.atan2(dy, dx); }
      t.x = Math.max(1, Math.min(W - 1, t.x)); t.y = Math.max(1, Math.min(H - 1, t.y));
      t.turret += DT * 4;
      if (d < 0.45 || bs.digT <= 0) {
        const [cx, cy] = this.drillExit(t.x, t.y);
        bs.dig = 3;
        bs.digT = DRILL_RISE_WARN[k];
        bs.tx = cx; bs.ty = cy;
        this.events.push(['quake', r2(cx), r2(cy), DRILL_RISE_WARN[k], t.id]);
      }
      return true;
    }
    // dig === 3: slide to the exit spot while the ground shakes, then burst out
    const dx = bs.tx - t.x, dy = bs.ty - t.y, d = Math.hypot(dx, dy);
    const sp = 4 * DT;
    if (d > sp) { t.x += (dx / d) * sp; t.y += (dy / d) * sp; } else { t.x = bs.tx; t.y = bs.ty; }
    t.turret += DT * 4;
    if (bs.digT <= 0) {
      t.x = bs.tx; t.y = bs.ty;
      this.erupt(t);
      bs.dig = 0;
      bs.digT = DRILL_DIG_EVERY[k] * (0.9 + Math.random() * 0.25);
      t.fireCd = Math.max(t.fireCd, 0.8);
    }
    return true;
  }

  /** Nearest cell where the Foreur can come out: free (or cork, which the burst clears), with no wall, tall wall or hole around. */
  drillExit(x: number, y: number): [number, number] {
    const ok = (cx: number, cy: number) => {
      if (cx < 1 || cy < 1 || cx > W - 2 || cy > H - 2) return false;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const tl = this.tiles[(cy + dy) * W + cx + dx];
        if (tl === Tile.Wall || tl === Tile.Tall || tl === Tile.Hole || tl === Tile.Switch || isLamp(tl) || tl === Tile.Mill || tl === Tile.Bumper || tl === Tile.Rod || tl === Tile.Beacon || tl === Tile.Domino || isSwitchable(tl) || ((dx || dy) ? false : isPortal(tl) || tl === Tile.Tunnel)) return false;
      }
      return true;
    };
    const fx = Math.floor(x), fy = Math.floor(y);
    let best: [number, number] | undefined, bd = Infinity;
    for (let rad = 0; rad < 8 && !best; rad++) {
      for (let cy = fy - rad; cy <= fy + rad; cy++) for (let cx = fx - rad; cx <= fx + rad; cx++) {
        if (Math.max(Math.abs(cx - fx), Math.abs(cy - fy)) !== rad || !ok(cx, cy)) continue;
        const d = Math.hypot(cx + 0.5 - x, cy + 0.5 - y);
        if (d < bd) { bd = d; best = [cx + 0.5, cy + 0.5]; }
      }
    }
    return best ?? [W / 2, H / 2];
  }

  /** It bursts out of the table: tanks, shells and cork in reach are gone, mines go off; enraged, a ring of shells too. */
  erupt(t: Tank) {
    this.events.push(['erupt', r2(t.x), r2(t.y), t.id]);
    for (const o of this.tanks) {
      if (o !== t && o.alive && Math.hypot(o.x - t.x, o.y - t.y) < DRILL_BLAST + o.r * 0.4) this.killTank(o, t, KO_DRILL);
    }
    for (const b of this.bullets) if (!b.dead && Math.hypot(b.x - t.x, b.y - t.y) < DRILL_BLAST) b.dead = true;
    if (this.kegs) this.blastKegs(t.x, t.y, DRILL_BLAST, t.id); // « Les tonneaux » (iteration 118)
    for (const m of this.mines) {
      if (!m.dead && Math.hypot(m.x - t.x, m.y - t.y) < DRILL_BLAST + 0.3 && (m.fuse < 0 || m.fuse > 0.12)) m.fuse = 0.12;
    }
    for (let cy = Math.floor(t.y - 2); cy <= Math.floor(t.y + 2); cy++) {
      for (let cx = Math.floor(t.x - 2); cx <= Math.floor(t.x + 2); cx++) {
        if (!isFragile(tileAt(this.tiles, cx, cy))) continue; // cork, and snowmen (iteration 53)
        if (Math.hypot(cx + 0.5 - t.x, cy + 0.5 - t.y) < DRILL_BLAST + 0.35) {
          this.tiles[cy * W + cx] = Tile.Empty;
          this.events.push(['block', cx, cy]);
        }
      }
    }
    [t.x, t.y] = resolveCircle(this.tiles, t.x, t.y, t.r);
    if (t.boss!.rage) {
      const bs = t.boss!;
      bs.spin += 0.4 + Math.random() * 0.5;
      const tip = t.r + 0.2;
      for (let i = 0; i < DRILL_RING_SHOTS; i++) {
        const a = bs.spin + (i * Math.PI * 2) / DRILL_RING_SHOTS, dx = Math.cos(a), dy = Math.sin(a);
        const x = t.x + dx * tip, y = t.y + dy * tip;
        if (bulletBlocked(this.tiles, x, y, BULLET_R)) continue;
        const sp = BULLET_SPEED * 0.75;
        this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces: 0, rocket: false, dead: false });
      }
    }
  }

  /** On the surface the Foreur grinds through any cork it touches. */
  drillCork(t: Tank) {
    const rr = t.r + 0.14;
    for (let cy = Math.floor(t.y - rr); cy <= Math.floor(t.y + rr); cy++) {
      for (let cx = Math.floor(t.x - rr); cx <= Math.floor(t.x + rr); cx++) {
        if (!isFragile(tileAt(this.tiles, cx, cy))) continue; // cork, and snowmen (iteration 53)
        const nx = Math.max(cx, Math.min(cx + 1, t.x)), ny = Math.max(cy, Math.min(cy + 1, t.y));
        if ((nx - t.x) ** 2 + (ny - t.y) ** 2 < rr * rr) {
          this.tiles[cy * W + cx] = Tile.Empty;
          this.events.push(['block', cx, cy]);
        }
      }
    }
  }

  // -------------------------------------------------------------- « Le Castor » (iteration 83)

  /** Its teeth go into the cork block `cell` (right in front of it on its way). */
  startGnaw(t: Tank, cell: number) {
    const st = t.gnaw!;
    if (st.cell >= 0 || this.tiles[cell] !== Tile.Cork) return;
    st.cell = cell;
    st.t = BEAVER_GNAW;
    t.vx = t.vy = 0;
    this.events.push(['gnaw', cell % W, (cell / W) | 0, t.id, 0]);
  }

  /** Gnawing: it holds still, nose to the block, until the block is gone (true while at work). */
  updateGnaw(t: Tank): boolean {
    const st = t.gnaw!;
    if (st.rest > 0) st.rest -= DT;
    if (st.cell < 0) return false;
    const cx = st.cell % W, cy = (st.cell / W) | 0;
    if (this.tiles[st.cell] !== Tile.Cork) { // a mine, a shell or the Foreur took it first
      st.cell = -1;
      this.events.push(['gnaw', cx, cy, t.id, 2]);
      return false;
    }
    const ang = Math.atan2(cy + 0.5 - t.y, cx + 0.5 - t.x);
    t.body = rotateToward(t.body, ang, 7 * DT);
    t.turret = rotateToward(t.turret, ang, t.spec.turretSpeed * DT);
    st.t -= DT;
    if (st.t > 0) return true;
    // crac! the block is gone (older tabs only see it vanish, as under a mine)
    this.tiles[st.cell] = Tile.Empty;
    this.events.push(['block', cx, cy]);
    this.events.push(['gnaw', cx, cy, t.id, 1]);
    st.cell = -1;
    st.rest = BEAVER_REST;
    if (t.ai) { t.ai.stuckT = 0; t.ai.lastX = t.x; t.ai.lastY = t.y; }
    return true;
  }

  // -------------------------------------------------------------- « Le Chasse-neige » (iteration 84)

  /**
   * The snowplough between its charges drives and fires like a tank (false: the AI drives it); revving, charging or
   * dazed, it does it all itself (true).
   */
  updatePlow(t: Tank): boolean {
    const st = t.plow!, rage = t.boss?.rage ? 1 : 0;
    t.vx = t.vy = 0;
    if (st.phase === 0) {
      st.t -= DT;
      if (st.t > 0) return false;
      const f = this.nearestFoe(t);
      const dir = f ? Math.atan2(f.y - t.y, f.x - t.x) : 0;
      if (!f || plowLane(this.tiles, t.x, t.y, t.r, dir) < PLOW_MIN_LANE) { st.t = 0.5; return false; } // nobody in sight, or a wall right there: later
      this.plowRev(t, f, dir);
      return true;
    }
    if (st.phase === 1) {
      // revving: the hull swings onto its foe (it stops following it just before it goes), the turret along the blade
      st.t -= DT;
      const f = st.t > PLOW_LOCK ? this.tankById(st.foe) : undefined;
      if (f && f.alive && !under(f)) st.dir = Math.atan2(f.y - t.y, f.x - t.x);
      t.body = rotateToward(t.body, st.dir, 6 * DT);
      t.turret = rotateToward(t.turret, t.body, 6 * DT);
      if (st.t <= 0) {
        st.dir = t.body;
        st.phase = 2;
        st.run = 0;
        this.events.push(['plow', r2(t.x), r2(t.y), t.id, r2(st.dir), 1]);
      }
      return true;
    }
    if (st.phase === 2) { this.plowCharge(t, PLOW_SPEED[rage] * DT); return true; }
    st.t -= DT; // dazed: little stars, no driving, no shooting
    if (st.t <= 0) { st.phase = 0; st.t = PLOW_EVERY[rage] * (0.85 + Math.random() * 0.3); this.events.push(['plow', r2(t.x), r2(t.y), t.id, r2(t.body), 4]); }
    return true;
  }

  /** It picks its lane (toward the foe f): it holds still and revs, the lane shows on the floor. */
  plowRev(t: Tank, f: Tank, dir: number) {
    const st = t.plow!;
    st.phase = 1;
    st.t = PLOW_WARN[t.boss?.rage ? 1 : 0];
    st.dir = dir;
    st.foe = f.id;
    if (t.ai) { t.ai.path = []; t.ai.pathT = 0; }
    this.events.push(['plow', r2(t.x), r2(t.y), t.id, r2(dir), 0]);
  }

  /** Charging: it covers `dist` down its lane, clearing everything in its way, until something stops it. */
  plowCharge(t: Tank, dist: number) {
    const st = t.plow!;
    const dx = Math.cos(st.dir), dy = Math.sin(st.dir);
    const steps = Math.max(1, Math.ceil(dist / 0.15));
    for (let i = 0; i < steps; i++) {
      const sp = dist / steps;
      const nx = t.x + dx * sp, ny = t.y + dy * sp;
      // ploughed away: cork and snowmen burst, dominoes fall
      const rr = t.r + 0.06;
      for (let cy = Math.floor(ny - rr); cy <= Math.floor(ny + rr); cy++) {
        for (let cx = Math.floor(nx - rr); cx <= Math.floor(nx + rr); cx++) {
          const k = tileAt(this.tiles, cx, cy);
          if (!isFragile(k) && k !== Tile.Domino && k !== Tile.Hedge) continue;
          const px = Math.max(cx, Math.min(cx + 1, nx)), py = Math.max(cy, Math.min(cy + 1, ny));
          if ((px - nx) ** 2 + (py - ny) ** 2 >= rr * rr) continue;
          if (k === Tile.Domino) { this.toppleDomino(cy * W + cx, blastDir(t.x, t.y, cx, cy), t.id, 1); continue; }
          if (k === Tile.Hedge) { this.trimHedge(cy * W + cx, nx, ny); continue; } // « Les haies » (iteration 85): the blade trims it
          this.tiles[cy * W + cx] = Tile.Empty;
          this.events.push(['block', cx, cy]);
        }
      }
      if (plowStops(this.tiles, nx, ny, t.r)) { this.plowCrash(t, true); return; }
      // one of its own friends in the way: it brakes against it; a foe is knocked over
      let blocked = false;
      for (const o of this.tanks) {
        if (o === t || !o.alive || under(o) || this.inTunnel(o)) continue;
        const ox = o.x - nx, oy = o.y - ny, d = Math.hypot(ox, oy);
        if (d >= t.r + o.r - 0.04 || ox * dx + oy * dy < 0) continue;
        if (o.team === t.team) { blocked = true; break; }
        this.killTank(o, t, KO_PLOW);
        if (o.alive) blocked = true; // a shield, a tough tank: it holds
      }
      if (blocked) { this.plowCrash(t, false); return; }
      t.x = nx; t.y = ny;
      st.run += sp;
      // the mines it runs over go off (their blast hurts it like any other)
      for (const m of this.mines) {
        if (m.dead || (m.seed !== undefined && m.t < SEED_FLIGHT)) continue;
        if ((m.x - t.x) ** 2 + (m.y - t.y) ** 2 < (t.r + MINE_R) ** 2) this.explodeMine(m);
      }
      if (!t.alive) return;
      if (this.snowy) this.clearSnow(t.x, t.y, PLOW_CLEAR);
      if (st.run >= PLOW_RUN) { this.plowCrash(t, false); return; }
    }
  }

  /** The charge ends: head on into a wall it is dazed (wall: true), otherwise it just brakes. */
  plowCrash(t: Tank, wall: boolean) {
    const st = t.plow!, rage = t.boss?.rage ? 1 : 0;
    if (wall) { st.phase = 3; st.t = PLOW_DAZE[rage]; }
    else { st.phase = 0; st.t = PLOW_EVERY[rage] * (0.85 + Math.random() * 0.3); }
    if (t.ai) { t.ai.stuckT = 0; t.ai.lastX = t.x; t.ai.lastY = t.y; t.ai.path = []; t.ai.pathT = 0; }
    this.events.push(['plow', r2(t.x), r2(t.y), t.id, r2(st.dir), wall ? 2 : 3]);
  }

  // -------------------------------------------------------------- « Le Jardinier » (iteration 86)

  /**
   * The Jardinier's day: the cell it has just driven out of sprouts a hedge every few seconds, and a foe hiding in a
   * whole hedge close by gets its hedge trimmed (it holds still with its shears open meanwhile: true then).
   */
  updateGarden(t: Tank): boolean {
    const st = t.garden!;
    if (st.snip > 0) {
      const cx = st.cell % W, cy = (st.cell / W) | 0;
      const ang = Math.atan2(cy + 0.5 - t.y, cx + 0.5 - t.x);
      t.body = rotateToward(t.body, ang, 6 * DT);
      t.turret = rotateToward(t.turret, ang, t.spec.turretSpeed * DT);
      t.vx = t.vy = 0;
      st.snip -= DT;
      if (st.snip > 0) return true;
      // clic clac! the hedge and its whole neighbours are trimmed down to stumps
      for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) {
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        if ((x === cx || y === cy) && this.tiles[y * W + x] === Tile.Hedge) this.trimHedge(y * W + x, x + 0.5, y + 0.5);
      }
      this.events.push(['shear', cx, cy, t.id, 1]);
      st.cell = -1;
      st.cool = SHEAR_COOL;
      if (t.ai) { t.ai.stuckT = 0; t.ai.lastX = t.x; t.ai.lastY = t.y; t.ai.path = []; t.ai.pathT = 0; }
      return true;
    }
    // a sapling in the cell it just left
    st.t -= DT;
    const here = cellOf(t.x, t.y);
    if (here !== st.last) { st.back = st.last; st.last = here; }
    // (the last cell it left, as soon as its tracks are clear of it)
    if (st.t <= 0 && st.back >= 0 && this.tick % 3 === 0) {
      st.cells = st.cells.filter((c) => this.tiles[c] === Tile.Hedge || this.tiles[c] === Tile.HedgeCut);
      if (st.cells.length < GARDEN_MAX && this.canPlant(st.back)) {
        this.plantHedge(st.back);
        st.cells.push(st.back);
        st.back = -1;
        st.t = GARDEN_EVERY[0] + Math.random() * (GARDEN_EVERY[1] - GARDEN_EVERY[0]);
      }
    }
    // a foe hiding in a whole hedge close by? out with the shears
    st.cool -= DT;
    if (st.cool > 0 || !this.hedges) return false;
    st.cool = 0.3; // nobody there: look again shortly
    let best: Tank | undefined, bd = SHEAR_REACH * SHEAR_REACH;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || o.kind === 'fort' || o.kind === 'turret' || under(o) || !inHedge(this.tiles, o.x, o.y)) continue;
      const d = (o.x - t.x) ** 2 + (o.y - t.y) ** 2;
      if (d < bd) { bd = d; best = o; }
    }
    if (!best) return false;
    st.cell = cellOf(best.x, best.y);
    st.snip = SHEAR_TIME;
    t.vx = t.vy = 0;
    this.events.push(['shear', st.cell % W, (st.cell / W) | 0, t.id, 0]);
    return true;
  }

  /** Can a hedge sprout on that cell: bare floor (no belt, ice, sand, snow), nothing on it or about to be? */
  canPlant(cell: number): boolean {
    if (cell < 0 || this.tiles[cell] !== Tile.Empty || (this.belts.length && this.belts[cell]) || this.frost.has(cell)) return false;
    if (this.rail) return false; // never on the Tortillard’s table (its rails)
    const cx = cell % W, cy = (cell / W) | 0;
    for (const o of this.tanks) {
      if (!o.alive) continue;
      const nx = Math.max(cx, Math.min(cx + 1, o.x)), ny = Math.max(cy, Math.min(cy + 1, o.y));
      if ((nx - o.x) ** 2 + (ny - o.y) ** 2 < o.r * o.r) return false;
    }
    const near = (x: number, y: number, d: number) => Math.abs(x - cx - 0.5) < d && Math.abs(y - cy - 0.5) < d;
    for (const b of this.bullets) if (!b.dead && near(b.x, b.y, 0.7)) return false;
    for (const m of this.mines) if (!m.dead && near(m.x, m.y, 0.9)) return false;
    for (const c of this.bonuses) if (!c.dead && near(c.x, c.y, 0.95)) return false;
    for (const p of this.planks) if (near(p.x, p.y, 0.95)) return false;
    return true;
  }

  /** A sapling: the cell becomes a hedge stump that grows whole GARDEN_SPROUT later (older tabs see it when it is grown). */
  plantHedge(cell: number) {
    this.tiles[cell] = Tile.HedgeCut;
    this.hedgeGrow.set(cell, GARDEN_SPROUT);
    this.hedges = true;
    this.events.push(['hedge', cell % W, (cell / W) | 0, 2]);
  }

  // -------------------------------------------------------------- the Maçon (iteration 12)

  /** Every few seconds the Maçon lays a cork block on its side of the line to its nearest foe: instant cover. */
  updateMason(t: Tank) {
    const st = t.build!;
    st.t -= DT;
    if (st.t > 0) return;
    st.t = 0.6; // nothing to do right now: look again shortly
    st.cells = st.cells.filter((c) => this.tiles[c] === Tile.Cork);
    if (st.cells.length >= MASON_MAX) return;
    const foe = this.nearestFoe(t);
    if (!foe) return;
    const cell = this.masonSpot(t, foe);
    if (cell < 0) return;
    this.tiles[cell] = Tile.Cork;
    st.cells.push(cell);
    const [a, b] = MASON_EVERY;
    st.t = a + Math.random() * (b - a);
    this.events.push(['build', cell % W, (cell / W) | 0, t.id]);
    if (t.ai) { t.ai.path = []; t.ai.pathT = 0; }
  }

  // -------------------------------------------------------------- the Mortier (iteration 34)

  /**
   * Every few seconds the Mortier picks a foe it can make out (night, fog and tunnels hide them as usual) between
   * MORTAR_MIN and MORTAR_MAX away, walls or not, holds still for MORTAR_WARN with its barrel raised, then lobs a
   * cannonball where the foe is heading (a little off the mark). Never where a friend of its stands.
   */
  updateMortar(t: Tank) {
    const st = t.mortar!;
    if (st.warn > 0) {
      st.warn -= DT;
      t.turret = rotateToward(t.turret, Math.atan2(st.y - t.y, st.x - t.x), 6 * DT);
      if (st.warn <= 0) this.lob(t, st.x, st.y);
      return;
    }
    st.t -= DT;
    if (st.t > 0) return;
    st.t = 0.4; // nobody to aim at right now: look again shortly
    const spot = this.mortarSpot(t);
    if (!spot) return;
    st.x = spot.x; st.y = spot.y;
    st.warn = MORTAR_WARN;
    const [a, b] = MORTAR_EVERY;
    st.t = a + Math.random() * (b - a);
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
  }

  // -------------------------------------------------------------- « La Sauterelle » (iteration 41)

  /**
   * Every few seconds the Sauterelle looks for a spot HOP_MIN to HOP_MAX away, over walls, holes and gates if need be,
   * from where it has a straight shot at the foe it makes out (best: at a fair distance, behind that foe's turret).
   * It crouches HOP_WARN seconds on its springs (turned toward the spot), then leaps. Returns true while it crouches
   * or takes off: no driving, no shooting then.
   */
  updateHop(t: Tank): boolean {
    const st = t.hop!;
    if (st.warn > 0) {
      st.warn -= DT;
      t.body = rotateToward(t.body, Math.atan2(st.y1 - t.y, st.x1 - t.x), 9 * DT);
      const f = this.tankById(st.foe);
      if (f?.alive) t.turret = rotateToward(t.turret, Math.atan2(f.y - st.y1, f.x - st.x1), 6 * DT);
      if (st.warn > 0) return true;
      if (!this.hopOk(t, st.x1, st.y1)) { st.t = 0.6; return false; } // the spot was taken meanwhile: it stays put
      this.leap(t, st.x1, st.y1);
      return true;
    }
    st.t -= DT;
    if (st.t > 0) return false;
    st.t = 0.5; // nowhere worth it right now: look again shortly
    const spot = this.hopSpot(t);
    if (!spot) return false;
    this.crouch(t, spot.x, spot.y, spot.foe);
    return true;
  }

  /** The Sauterelle crouches, about to leap to (x, y) at foe `foe`. */
  crouch(t: Tank, x: number, y: number, foe: number) {
    const st = t.hop!;
    st.x1 = x; st.y1 = y; st.foe = foe;
    st.warn = HOP_WARN;
    st.t = HOP_EVERY[0] + Math.random() * (HOP_EVERY[1] - HOP_EVERY[0]);
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
  }

  /** It leaps: shells fly under it, mines and lightning ignore it until it lands. */
  leap(t: Tank, x: number, y: number) {
    const st = t.hop!;
    st.x0 = r2(t.x); st.y0 = r2(t.y); st.x1 = x; st.y1 = y;
    st.air = 0;
    st.warn = 0;
    st.dur = r2(HOP_FLIGHT + HOP_FLIGHT_PER * Math.hypot(x - t.x, y - t.y));
    t.vx = t.vy = 0;
    t.body = Math.atan2(y - t.y, x - t.x);
    this.events.push(['hop', st.x0, st.y0, x, y, st.dur, t.id]);
  }

  /** In the air: straight to the landing spot, turret on its prey. */
  flyHop(t: Tank) {
    const st = t.hop!;
    st.air += DT;
    const p = Math.min(1, st.air / st.dur);
    t.x = st.x0 + (st.x1 - st.x0) * p;
    t.y = st.y0 + (st.y1 - st.y0) * p;
    t.vx = t.vy = 0;
    const f = this.tankById(st.foe);
    if (f?.alive) t.turret = rotateToward(t.turret, Math.atan2(f.y - t.y, f.x - t.x), 8 * DT);
    if (p >= 1) this.hopLand(t);
  }

  /** Touchdown: into the pit if a bridge gave way meanwhile, a mine under it goes off, and it is ready to shoot at once. */
  hopLand(t: Tank) {
    const st = t.hop!;
    st.air = -1;
    t.x = st.x1; t.y = st.y1;
    const landTl = tileAt(this.tiles, Math.floor(t.x), Math.floor(t.y));
    if (landTl === Tile.Hole || landTl === Tile.RedLift || landTl === Tile.BlueLift) {
      this.events.push(['hopLand', r2(t.x), r2(t.y), t.id]);
      this.killTank(t, undefined, KO_FALL);
      return;
    }
    [t.x, t.y] = resolveCircle(this.tiles, t.x, t.y, t.r); // a cork block built (or a gate risen) under it meanwhile
    this.events.push(['hopLand', r2(t.x), r2(t.y), t.id]);
    for (const m of this.mines) {
      if (!m.dead && m.seed === undefined && !(m.box !== undefined && m.team === t.team) && Math.hypot(m.x - t.x, m.y - t.y) < MINE_R + t.r && (m.fuse < 0 || m.fuse > 0.12)) m.fuse = 0.12;
    }
    t.fireCd = Math.min(t.fireCd, 0.2);
    if (t.ai) { t.ai.think = 0; t.ai.hesitate = 0; t.ai.path = []; t.ai.lastX = t.x; t.ai.lastY = t.y; }
  }

  /** Can the Sauterelle land at (x, y)? Floor or bridge, the hull fits, no tank, mine or other landing right there. */
  hopOk(t: Tank, x: number, y: number): boolean {
    const cx = Math.floor(x), cy = Math.floor(y);
    if (cx < 1 || cy < 1 || cx > W - 2 || cy > H - 2) return false;
    const tl = this.tiles[cy * W + cx];
    if (tl !== Tile.Empty && tl !== Tile.Bridge && tl !== Tile.RedDown && tl !== Tile.BlueDown && tl !== Tile.RedSpan && tl !== Tile.BlueSpan) return false;
    if (this.gateWait.has(cy * W + cx)) return false; // a lowered gate about to rise
    const [rx, ry] = resolveCircle(this.tiles, x, y, t.r);
    if (Math.abs(rx - x) + Math.abs(ry - y) > 0.04) return false;
    for (const o of this.tanks) {
      if (o === t || !o.alive) continue;
      const ox = o.hop && o.hop.air >= 0 ? o.hop.x1 : o.x, oy = o.hop && o.hop.air >= 0 ? o.hop.y1 : o.y;
      if (Math.hypot(ox - x, oy - y) < o.r + t.r + 0.35) return false;
    }
    for (const m of this.mines) if (!m.dead && Math.hypot(m.x - x, m.y - y) < MINE_R + t.r + 0.5) return false;
    return true;
  }

  // -------------------------------------------------------------- « La Piñata » (iteration 100)

  /** Sweets thrown by the Piñatas, Piñatas burst, crates they dropped (the tests read them). */
  pinataSweets = 0;
  pinataBursts = 0;
  pinataCrates = 0;

  /**
   * A Piñata is hit: a spray of slow sweets bursts out of it all around (PIN_CANDY, never at a friend); `last`: it bursts
   * for good, a bigger spray (PIN_BURST), and the bonus crate hidden inside drops onto the nearest free cell. Returns the
   * sweets thrown.
   */
  pinataSpray(t: Tank, last: boolean): number {
    const n = this.sweets(t, last ? PIN_BURST : PIN_CANDY, Math.random() * Math.PI * 2);
    this.events.push(['pinata', r2(t.x), r2(t.y), last ? 1 : 0, t.id, t.hp]);
    if (last) {
      this.pinataBursts++;
      if (this.dropPrize(t)) this.pinataCrates++;
    }
    return n;
  }

  /** A bonus crate falls out of a Piñata (any kind this mission allows) onto the nearest free cell: true if one fell. */
  dropPrize(t: Tank): boolean {
    if (!this.bonusOn) return false;
    const pool = this.bonusKinds?.length ? this.bonusKinds : BONUS_KINDS;
    const before = this.bonuses.length;
    this.dropLoot(t, pool[Math.floor(Math.random() * pool.length)], false);
    return this.bonuses.length > before;
  }

  /** Its own sweets still in the air. */
  ownSweets(t: Tank): number {
    let n = 0;
    for (const b of this.bullets) if (b.candy && !b.dead && b.owner === t.id) n++;
    return n;
  }

  /** A spray of n slow sweets all round t, the first at angle a0 (none at a friend, none into a wall): the sweets thrown. */
  sweets(t: Tank, n0: number, a0: number): number {
    const tip = t.r + 0.2, sp = BULLET_SPEED * PIN_CANDY_SPEED;
    let n = 0, volley = 0;
    for (const a of sprayAngles(a0, n0)) {
      const dx = Math.cos(a), dy = Math.sin(a);
      const x = t.x + dx * tip, y = t.y + dy * tip;
      if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) continue;
      if (this.tanks.some((o) => {
        if (o === t || !o.alive || o.team !== t.team) return false;
        const ox = o.x - t.x, oy = o.y - t.y, along = ox * dx + oy * dy;
        return along > 0 && along < PIN_FRIEND_RANGE && Math.abs(ox * dy - oy * dx) < PIN_FRIEND + o.r;
      })) continue; // never at a friend
      const id = this.nextId++;
      if (!volley) volley = id;
      this.bullets.push({ id, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces: 0, rocket: false, dead: false, volley, candy: true });
      n++;
    }
    this.pinataSweets += n;
    t.reveal = NIGHT_REVEAL;
    return n;
  }

  // -------------------------------------------------------------- « La Grande Piñata » (iteration 102)

  /** Rings of sweets it threw, hits it took, crates that fell out of it (the tests read them). */
  gpRings = 0;
  gpHits = 0;
  gpCrates = 0;

  /**
   * Hung from its rope: the pendulum swings on (faster once enraged), its plane slowly turning; it twirls on itself (fast
   * while a ring of sweets is coming). Walls a Maçon might put in its way push it aside. Then its boss timers.
   */
  updateSwing(t: Tank) {
    const s = t.swing!, rage = t.boss?.rage ? 1 : 0;
    s.ph = (s.ph + ((Math.PI * 2) / GP_PERIOD[rage]) * DT) % (Math.PI * 2);
    s.th = (s.th + GP_TURN[rage] * DT) % (Math.PI * 2);
    let [x, y] = swingAt(s.ax, s.ay, s.a, s.ph, s.th);
    [x, y] = resolveCircle(this.tiles, x, y, t.r);
    t.vx = (x - t.x) / DT;
    t.vy = (y - t.y) / DT;
    t.x = x;
    t.y = y;
    t.body = (t.body + (t.boss && t.boss.warn > 0 ? 7 : 0.7) * DT) % (Math.PI * 2);
    t.turret = t.body;
    if (t.boss) this.updateBoss(t);
  }

  /** The twirl is over: a ring of sweets all round it, one of them straight at its nearest foe. Returns the sweets thrown. */
  sweetRing(t: Tank): number {
    const f = this.nearestFoe(t);
    const a0 = f ? Math.atan2(f.y - t.y, f.x - t.x) : Math.random() * Math.PI * 2;
    const n = this.sweets(t, GP_RING[t.boss?.rage ? 1 : 0], a0);
    this.gpRings++;
    this.events.push(['pinata', r2(t.x), r2(t.y), 3, t.id, t.hp]); // 3: a ring of sweets flies
    return n;
  }

  /** It is hit (hp left > 0): a spray of sweets, and every GP_CRATE_EVERY hits a crate falls out. */
  bigPinataHit(t: Tank) {
    const s = t.swing!;
    s.lost++;
    this.gpHits++;
    this.sweets(t, GP_HIT, Math.random() * Math.PI * 2);
    this.events.push(['pinata', r2(t.x), r2(t.y), 0, t.id, t.hp]);
    if (s.lost % GP_CRATE_EVERY === 0 && this.dropPrize(t)) this.gpCrates++;
    if (t.boss && t.boss.warn > 0) { t.boss.warn = 0; t.boss.volleyT = Math.max(t.boss.volleyT, 1.2); } // the twirl is cut short
  }

  /** It bursts: a last spray of sweets, a cloud of confetti and GP_LAST_CRATES crates. */
  bigPinataBurst(t: Tank) {
    this.sweets(t, PIN_BURST, Math.random() * Math.PI * 2);
    this.events.push(['pinata', r2(t.x), r2(t.y), 1, t.id, 0]);
    this.pinataBursts++;
    for (let i = 0; i < GP_LAST_CRATES; i++) if (this.dropPrize(t)) this.gpCrates++;
  }

  // -------------------------------------------------------------- « Le Grand Bonhomme » (iteration 107)

  /** Fans of snowballs it threw, balls that tumbled off it, crates that fell out of its snow (the tests read them). */
  gbFans = 0;
  gbBalls = 0;
  gbCrates = 0;

  /** Its own snowballs still in the air (small ones; its fallen balls do not count). */
  ownSnow(t: Tank): number {
    let n = 0;
    for (const b of this.bullets) if (b.snow && !b.bowl && !b.dead && b.owner === t.id) n++;
    return n;
  }

  /** Its arms come down: a fan of slow snowballs at its nearest foe (wider with each ball gone). Returns the snowballs thrown. */
  snowFan(t: Tank): number {
    const f = this.nearestFoe(t);
    const a0 = f ? Math.atan2(f.y - t.y, f.x - t.x) : t.turret;
    const lost = 3 - (t.gsnow?.balls ?? 3);
    const tip = t.r + 0.2, sp = BULLET_SPEED * GB_SNOW_SPEED;
    let n = 0, volley = 0;
    for (const a of snowFanAngles(a0, GB_FAN[Math.max(0, Math.min(2, lost))])) {
      const dx = Math.cos(a), dy = Math.sin(a);
      const x = t.x + dx * tip, y = t.y + dy * tip;
      if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) continue;
      const id = this.nextId++;
      if (!volley) volley = id;
      this.bullets.push({ id, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces: 0, rocket: false, dead: false, volley, snow: true });
      n++;
    }
    this.gbFans++;
    t.reveal = NIGHT_REVEAL;
    this.events.push(['gsnow', r2(t.x), r2(t.y), 3, t.id, n]); // 3: the fan flies
    return n;
  }

  /** It is hit (hp left > 0): when its hit points fall past a third, its top ball tumbles off and rolls at the nearest foe. */
  grandSnowHit(t: Tank) {
    const st = t.gsnow!;
    const balls = ballsFor(t.hp, t.maxHp);
    if (balls >= st.balls) return;
    st.balls = balls;
    this.gbBalls++;
    if (t.boss && t.boss.warn > 0) { t.boss.warn = 0; t.boss.volleyT = Math.max(t.boss.volleyT, 1.4); } // the fan is cut short
    // the ball rolls off toward the nearest foe (or anywhere it has room), from the edge of its base
    const f = this.nearestFoe(t);
    const a0 = f ? Math.atan2(f.y - t.y, f.x - t.x) : Math.random() * Math.PI * 2;
    let rolled = false;
    for (let k = 0; k < 12 && !rolled; k++) {
      const a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 6);
      const dx = Math.cos(a), dy = Math.sin(a), tip = t.r + BOWL_R + 0.05;
      const x = t.x + dx * tip, y = t.y + dy * tip;
      if (!inTable(x, y) || bulletBlocked(this.tiles, x, y, BOWL_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.7, t.y + dy * t.r * 0.7, BOWL_R)) continue;
      this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * GB_ROLL_SPEED, vy: dy * GB_ROLL_SPEED, bounces: BOWL_BOUNCES, rocket: false, dead: false, bowl: true, struck: [], snow: true });
      this.events.push(['gsnow', r2(t.x), r2(t.y), 0, t.id, balls, r2(a)]); // 0: a ball tumbles off (and rolls that way)
      rolled = true;
    }
    if (!rolled) this.events.push(['gsnow', r2(t.x), r2(t.y), 0, t.id, balls, 9]); // no room: it just bursts on the floor
    if (this.dropPrize(t)) this.gbCrates++;
  }

  /** The last ball falls: it melts into a heap of snow, a last crate in it. */
  grandSnowMelt(t: Tank) {
    this.events.push(['gsnow', r2(t.x), r2(t.y), 1, t.id, 0]);
    if (t.gsnow) t.gsnow.balls = 0;
    if (this.dropPrize(t)) this.gbCrates++;
  }

  // -------------------------------------------------------------- « Le Traîneau » (iteration 115)

  /** Rounds it set off on, parcels it dropped, presents out of its sack, parcels that fizzled when it fell: the tests read them. */
  sleighRuns = 0;
  parcels = 0;
  sleighGifts = 0;
  parcelsFizzled = 0;

  /** The free run (tiles, at most 6) from where it stands down `a`: walls, cork, holes and other tanks stop it. */
  sleighLane(t: Tank, a: number): number {
    const dx = Math.cos(a), dy = Math.sin(a);
    let d = 0;
    while (d < 6) {
      const nd = d + 0.25, x = t.x + dx * nd, y = t.y + dy * nd;
      if (!inTable(x, y) || plowStops(this.tiles, x, y, t.r) || isFragile(tileAt(this.tiles, Math.floor(x + dx * t.r), Math.floor(y + dy * t.r)))) break;
      if (this.tanks.some((o) => o !== t && o.alive && !under(o) && Math.hypot(o.x - x, o.y - y) < o.r + t.r)) break;
      d = nd;
    }
    return d;
  }

  /** Its bells have rung: off it goes on its round, first toward its nearest foe (or down its longest lane). */
  sleighSetOff(t: Tank) {
    const st = t.sled!, rage = t.boss?.rage ? 1 : 0;
    const f = this.nearestFoe(t);
    const a = f ? Math.atan2(f.y - t.y, f.x - t.x) : t.body;
    st.dir = sleighHeading(a, (b) => this.sleighLane(t, b), a);
    st.run = SL_RUN[rage];
    st.drop = SL_DROP[rage];
    if (t.ai) { t.ai.path = []; t.ai.goal = undefined; t.ai.pathT = 0; }
    this.sleighRuns++;
    t.reveal = NIGHT_REVEAL;
    this.events.push(['sleigh', r2(t.x), r2(t.y), 1, t.id]); // 1: it sets off
  }

  /** One tick of its round: it swerves round what is ahead, dashes on, and drops a parcel behind it now and then. */
  sleighRun(t: Tank) {
    const st = t.sled!, rage = t.boss?.rage ? 1 : 0;
    const f = this.nearestFoe(t);
    st.dir = sleighHeading(st.dir, (b) => this.sleighLane(t, b), f ? Math.atan2(f.y - t.y, f.x - t.x) : undefined);
    t.body = rotateToward(t.body, st.dir, SL_TURN * DT);
    t.turret = rotateToward(t.turret, t.body, 4 * DT);
    const speed = SL_DASH[rage]; // a sleigh: the snow does not slow it down
    const [nx, ny] = resolveCircle(this.tiles, t.x + Math.cos(t.body) * speed * DT, t.y + Math.sin(t.body) * speed * DT, t.r);
    t.vx = (nx - t.x) / DT;
    t.vy = (ny - t.y) / DT;
    t.x = nx;
    t.y = ny;
    st.drop -= DT;
    if (st.drop <= 0) st.drop = this.dropParcel(t) ? SL_DROP[rage] : 0.1;
    st.run -= DT;
    if (st.run <= 0) {
      st.run = 0;
      this.events.push(['sleigh', r2(t.x), r2(t.y), 3, t.id]); // 3: the round is over, it slows down
    }
  }

  /** A parcel dressed up as a Cadeau, just behind it (on bare floor, clear of other parcels, mines, crates and foes). */
  dropParcel(t: Tank): boolean {
    const rage = t.boss?.rage ? 1 : 0;
    const x = t.x - Math.cos(t.body) * (t.r + 0.2), y = t.y - Math.sin(t.body) * (t.r + 0.2);
    if (!inTable(x, y) || tileAt(this.tiles, Math.floor(x), Math.floor(y)) !== Tile.Empty || (this.quick && onQuick(this.belts, x, y))) return false;
    let own = 0;
    for (const m of this.mines) {
      if (m.dead) continue;
      if (m.owner === t.id && m.box !== undefined) own++;
      if (Math.hypot(m.x - x, m.y - y) < SL_GAP) return false;
    }
    if (own >= SL_MAX[rage]) return false;
    if (this.bonuses.some((c) => !c.dead && Math.hypot(c.x - x, c.y - y) < SL_GAP)) return false;
    if (this.tanks.some((o) => o.alive && o.team !== t.team && !under(o) && Math.hypot(o.x - x, o.y - y) < SL_SHY)) return false;
    this.mines.push({ id: this.nextId++, owner: t.id, team: t.team, x: r2(x), y: r2(y), t: 0, fuse: -1, dead: false, box: BONUS_KINDS.indexOf('gift') });
    this.parcels++;
    this.events.push(['sleigh', r2(x), r2(y), 4, t.id]); // 4: a parcel drops off the back
    return true;
  }

  /** It is hit (hp left > 0): every third of its hit points gone, a real Cadeau tumbles out of its sack. */
  sleighHit(t: Tank) {
    const st = t.sled!;
    const thirds = Math.min(2, Math.floor((3 * (t.maxHp - t.hp)) / Math.max(1, t.maxHp)));
    if (thirds <= st.prizes) return;
    st.prizes = thirds;
    const before = this.bonuses.length;
    if (this.bonusOn) this.dropLoot(t, 'gift', false);
    if (this.bonuses.length > before) this.sleighGifts++;
    this.events.push(['sleigh', r2(t.x), r2(t.y), 2, t.id]); // 2: a present tumbles out
  }

  /** It falls: its sack bursts, two real Cadeaux spill out, and every parcel it left on the table fizzles out. */
  sleighBurst(t: Tank) {
    let n = 0;
    for (const m of this.mines) {
      if (m.dead || m.owner !== t.id || m.box === undefined || m.fuse >= 0) continue;
      m.dead = true;
      n++;
      this.events.push(['jester', r2(m.x), r2(m.y), 2, m.owner]);
    }
    this.parcelsFizzled += n;
    if (t.sled) t.sled.run = 0;
    for (let i = 0; i < 2; i++) {
      const before = this.bonuses.length;
      if (this.bonusOn) this.dropLoot(t, 'gift', false);
      if (this.bonuses.length > before) this.sleighGifts++;
    }
    this.events.push(['sleigh', r2(t.x), r2(t.y), 5, t.id, n]); // 5: the sack bursts (n parcels fizzled)
  }

  // -------------------------------------------------------------- « Le Coucou » (iteration 124)

  /** Ticks of its hour hand, songs of its bird, midnights struck, hits that set its clock back: the tests read them. */
  clockTicks = 0;
  cuckooSongs = 0;
  midnights = 0;
  clockRewinds = 0;

  /** One tick of its clock: the hour hand moves on now and then, and at three, six, nine and midnight the bird comes out. */
  clockTick(t: Tank) {
    const ck = t.clock!, bs = t.boss!;
    ck.t -= DT;
    if (ck.t > 0) return;
    ck.t = CK_HOUR[bs.rage ? 1 : 0];
    ck.hour = nextHour(ck.hour);
    this.clockTicks++;
    this.events.push(['cuckoo', r2(t.x), r2(t.y), 0, t.id, ck.hour]); // 0: the hour hand ticks on
    if (!strikes(ck.hour)) return;
    // the bird sings only with a foe in sight (midnight always strikes: the whole table hears it)
    if (ck.hour !== 12 && !this.nearestFoe(t)) return;
    bs.warn = ck.hour === 12 ? CK_WARN_MIDNIGHT : CK_WARN;
    t.reveal = NIGHT_REVEAL;
    this.events.push(['cuckoo', r2(t.x), r2(t.y), 1, t.id, ck.hour]); // 1: the little door opens, the bird comes out
  }

  /** The bird sings: a fan of shells at the nearest foe at three, six and nine; a ring of twelve all round at midnight. */
  cuckooSing(t: Tank): number {
    const ck = t.clock!, rage = t.boss!.rage ? 1 : 0;
    const midnight = ck.hour === 12;
    const f = this.nearestFoe(t);
    const aim = f ? Math.atan2(f.y - t.y, f.x - t.x) : t.turret;
    if (f) t.turret = aim;
    const angles: number[] = [];
    if (midnight) for (let i = 0; i < CK_RING; i++) angles.push(aim + (i * Math.PI * 2) / CK_RING);
    else angles.push(...fanAngles(aim, CK_FAN[rage]));
    const tip = t.r + 0.2, sp = BULLET_SPEED * (midnight ? 0.75 : 0.85);
    let n = 0;
    for (const a of angles) {
      const dx = Math.cos(a), dy = Math.sin(a), x = t.x + dx * tip, y = t.y + dy * tip;
      if (bulletBlocked(this.tiles, x, y, BULLET_R)) continue;
      this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces: 0, rocket: false, dead: false });
      n++;
    }
    ck.strikes++;
    this.cuckooSongs++;
    if (midnight) this.midnights++;
    t.reveal = NIGHT_REVEAL;
    this.events.push(['cuckoo', r2(t.x), r2(t.y), midnight ? 3 : 2, t.id, ck.hour]); // 2: a fan flies, 3: the twelve strokes
    return n;
  }

  /** A hit sets its clock back CK_BACK hours, and shuts the bird back in if it was about to sing. */
  clockBack(t: Tank) {
    const ck = t.clock!, bs = t.boss!;
    ck.hour = rewind(ck.hour);
    ck.t = CK_HOUR[bs.rage ? 1 : 0];
    bs.warn = 0;
    this.clockRewinds++;
    this.events.push(['cuckoo', r2(t.x), r2(t.y), 4, t.id, ck.hour]); // 4: the hands spin back
  }

  /** It falls: its clock strikes one last time (fireworks on the client), and a crate drops out of its case. */
  cuckooFall(t: Tank) {
    if (t.boss) t.boss.warn = 0;
    this.dropPrize(t);
    this.events.push(['cuckoo', r2(t.x), r2(t.y), 5, t.id, t.clock?.hour ?? 12]); // 5: it falls, « Bonne année ! »
  }

  // -------------------------------------------------------------- « Le Bonhomme » (iteration 105)

  // -------------------------------------------------------------- « Le Vitrier » (iteration 116)

  /** Panes planted by the Vitriers, shots it fired at them, panes shattered with their Vitrier: the tests read them. */
  panesSet = 0;
  paneShots = 0;
  panesBroken = 0;

  /**
   * The Vitrier, once a tick. Its panes age (one whose time is out cracks and falls apart). While it lines up a shot at a
   * pane it just planted, it holds still with its gun swinging to the glass, then fires (returns true meanwhile). Once
   * its timer is out, it looks for a pane to plant (glazierPlan) and plants it.
   */
  updateGlazier(t: Tank): boolean {
    const g = t.glaze!;
    for (const p of g.panes) {
      p.life -= DT;
      if (p.life <= 0 && isMirror(this.tiles[p.cell])) this.dropPane(t, p.cell, PANE_OLD);
    }
    g.panes = g.panes.filter((p) => p.life > 0 && isMirror(this.tiles[p.cell]));
    if (g.aim > 0) {
      t.turret = rotateToward(t.turret, g.ang, Math.max(7, t.spec.turretSpeed) * DT);
      g.aim -= DT;
      if (g.aim > 0) return true;
      g.aim = 0;
      t.turret = g.ang;
      t.fireCd = 0;
      if (this.tryFire(t)) this.paneShots++;
      return false;
    }
    if (g.t > 0) { g.t -= DT; return false; }
    g.t = PANE_RETRY;
    if (g.panes.length >= PANE_MAX || this.inTunnel(t) || t.chill !== undefined || this.ownBullets(t) >= t.spec.maxBullets) return false;
    const plan = this.glazierPlan(t);
    if (!plan) return false;
    this.tiles[plan.cell] = plan.tile;
    this.mirrors = true;
    g.panes.push({ cell: plan.cell, life: PANE_LIFE });
    g.set++;
    this.panesSet++;
    this.events.push(['pane', plan.cell % W, (plan.cell / W) | 0, plan.tile, t.id, PANE_SET]);
    if (t.ai) { t.ai.path = []; t.ai.pathT = 0; }
    t.vx = t.vy = 0;
    const [a, b] = PANE_EVERY;
    g.t = a + Math.random() * (b - a);
    if (plan.shoot) { g.aim = PANE_AIM; g.ang = plan.ang; return true; }
    return false;
  }

  /**
   * Where the Vitrier plants its next pane, and which way it leans: for every free cell between PANE_NEAR and
   * PANE_REACH from it that it can shoot straight at, and both diagonals, the shot is cast with the pane in place; the
   * pane that sends its shell into a foe first (before a friend, before itself) and soonest wins (shoot: true). With no
   * such shot, a foe that has it in a clear line gets a pane in its way (masonSpot), leaning at random: a deflector.
   */
  glazierPlan(t: Tank): { cell: number; tile: number; ang: number; shoot: boolean } | undefined {
    const foes = this.tanks.filter((o) => o.alive && o.team !== t.team && !under(o) && !this.inTunnel(o) && this.canSee(t, o) && Math.hypot(o.x - t.x, o.y - t.y) < PANE_SIGHT);
    if (!foes.length) return undefined;
    const friends = this.tanks.filter((o) => o.alive && o.team === t.team && !under(o));
    const bounces = t.spec.bounces;
    let best: { cell: number; tile: number; ang: number; shoot: boolean } | undefined, bestLen = Infinity;
    const R = Math.ceil(PANE_REACH);
    for (let cy = Math.floor(t.y) - R; cy <= Math.floor(t.y) + R; cy++) {
      for (let cx = Math.floor(t.x) - R; cx <= Math.floor(t.x) + R; cx++) {
        if (cx < 0 || cy < 0 || cx >= W || cy >= H) continue;
        const cell = cy * W + cx;
        if (this.tiles[cell] !== Tile.Empty) continue;
        const px = cx + 0.5, py = cy + 0.5, d = Math.hypot(px - t.x, py - t.y);
        if (d < PANE_NEAR || d > PANE_REACH) continue;
        const ang = Math.atan2(py - t.y, px - t.x);
        const direct = castRicochet(this.tiles, t.x, t.y, ang, 0, d)[0];
        if (!direct || Math.hypot(direct.x1 - px, direct.y1 - py) > 0.05) continue; // something stands in the way of the glass
        for (const tile of [Tile.MirrorA, Tile.MirrorB]) {
          this.tiles[cell] = tile;
          const segs = castRicochet(this.tiles, t.x, t.y, ang, bounces, 24);
          this.tiles[cell] = Tile.Empty;
          if (segs.length < 2) continue;
          let len = 0, hit: Tank | undefined;
          for (let i = 0; i < segs.length && !hit; i++) {
            const s = segs[i], sl = Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
            let near = Infinity;
            for (const o of foes) { const k = segCircle(s, o.x, o.y, o.r + 0.05); if (k >= 0 && k < near) { near = k; hit = o; } }
            for (const o of friends) {
              if (o.id === t.id && i === 0) continue;
              const k = segCircle(s, o.x, o.y, o.r + 0.15);
              if (k >= 0 && k <= near) { near = k; hit = undefined; i = segs.length; }
            }
            if (hit) len += sl * near;
            else len += sl;
          }
          if (hit && len < bestLen) { bestLen = len; best = { cell, tile, ang, shoot: true }; }
        }
      }
    }
    if (best && !this.canBuild(best.cell)) best = undefined;
    if (best) return best;
    // no shot to set up: a deflector in the way of a foe that has it in its sights
    for (const o of foes) {
      if (!this.lineClear(t.x, t.y, o.x, o.y) || Math.hypot(o.x - t.x, o.y - t.y) > 9) continue;
      const cell = this.masonSpot(t, o);
      if (cell < 0) continue;
      return { cell, tile: Math.random() < 0.5 ? Tile.MirrorA : Tile.MirrorB, ang: t.turret, shoot: false };
    }
    return undefined;
  }

  /** A pane of the Vitrier t falls apart (why: PANE_OLD, its time is out, or PANE_BROKEN, its Vitrier is out). */
  private dropPane(t: Tank, cell: number, why: number) {
    this.tiles[cell] = Tile.Empty;
    this.events.push(['pane', cell % W, (cell / W) | 0, 0, t.id, why]);
  }

  /** The Vitrier is out: every pane it planted shatters. */
  private shatterPanes(t: Tank) {
    const g = t.glaze!;
    for (const p of g.panes) if (isMirror(this.tiles[p.cell])) { this.dropPane(t, p.cell, PANE_BROKEN); this.panesBroken++; }
    g.panes = [];
    g.aim = 0;
    g.t = PANE_FIRST;
  }

  // -------------------------------------------------------------- « Le Souffleur » (iteration 114)

  /** Gusts blown, gusts cut short (the Souffleur shot with its bellows full or blowing), shells it turned round: the tests read them. */
  gusts = 0;
  gustCut = 0;
  gustTurned = 0;

  /**
   * The Souffleur, once a tick. Its timer runs down; once it is out, the nearest foe it can see in a clear line within
   * BLOW_SIGHT makes it fill its bellows (BLOW_WARN seconds, holding still, its horn turning to the foe: returns true).
   * Then it blows for BLOW_TIME seconds, its horn slowly following the foe (stepGust does the pushing). While its
   * bellows fill or it blows, the AI waits.
   */
  updateBlower(t: Tank): boolean {
    const b = t.blow!;
    const foe = b.foe ? this.tankById(b.foe) : undefined;
    const toFoe = foe?.alive ? Math.atan2(foe.y - t.y, foe.x - t.x) : b.dir;
    if (b.warn > 0) {
      b.dir = rotateToward(b.dir, toFoe, Math.max(5, t.spec.turretSpeed) * DT); // its horn swings round to the foe
      t.turret = b.dir;
      b.warn -= DT;
      if (b.warn > 0) return true;
      b.warn = 0;
      b.blow = BLOW_TIME;
      b.dir = t.turret = toFoe;
      this.gusts++;
      this.events.push(['gust', r2(t.x), r2(t.y), 1, t.id, r2(b.dir)]);
      return true;
    }
    if (b.blow > 0) {
      b.dir = rotateToward(b.dir, toFoe, BLOW_TRACK * DT);
      t.turret = b.dir;
      b.blow -= DT;
      if (b.blow > 0) return true;
      b.blow = 0;
      b.foe = 0;
      b.t = BLOW_EVERY * (0.85 + Math.random() * 0.3);
      this.events.push(['gust', r2(t.x), r2(t.y), 2, t.id, r2(b.dir)]);
      return false;
    }
    if (b.t > 0) { b.t -= DT; return false; }
    if (this.inTunnel(t) || t.chill !== undefined) return false;
    let best: Tank | undefined, bd = BLOW_SIGHT;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || !this.canSee(t, o)) continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd && this.lineClear(t.x, t.y, o.x, o.y)) { bd = d; best = o; }
    }
    if (!best) { b.t = 0.3; return false; } // nobody within reach: look again in a moment
    b.warn = BLOW_WARN;
    b.foe = best.id;
    b.dir = t.turret;
    t.vx = t.vy = 0;
    this.events.push(['gust', r2(t.x), r2(t.y), 0, t.id, r2(Math.atan2(best.y - t.y, best.x - t.x))]);
    return true;
  }

  /** The Souffleur is out: the bellows empty (a gust it was filling them for never comes), the gust stops at once. */
  private hushBlower(t: Tank) {
    const b = t.blow!;
    if (b.warn > 0 || b.blow > 0) { this.gustCut++; this.events.push(['gust', r2(t.x), r2(t.y), 4, t.id, r2(b.dir)]); }
    b.warn = 0;
    b.blow = 0;
    b.foe = 0;
    b.t = BLOW_FIRST;
  }

  /**
   * Every gust on the table, once a tick: the tanks in it are pushed away from the horn (not the Souffleur itself, nor
   * the big and the anchored ones), the mines and the bonus crates slide, and the shells flying through are pulled
   * away from it (blowShell: one fired down its throat turns round).
   */
  stepGust(dt: number) {
    for (const s of this.tanks) {
      if (!s.alive || !s.blow || s.blow.blow <= 0 || s.chill !== undefined) continue; // (frozen in an ice cube, it holds its breath)
      const dir = s.blow.dir;
      for (const o of this.tanks) {
        if (o === s || !o.alive || under(o) || o.boss || o.rail || o.car || o.swing || o.kind === 'fort' || o.kind === 'turret' || o.r > 0.5) continue;
        if ((o.hop && o.hop.air >= 0) || (o.scarab && o.scarab.phase >= 2)) continue;
        const k = blowAt(this.tiles, s.x, s.y, dir, o.x, o.y);
        if (k <= 0) continue;
        const dx = o.x - s.x, dy = o.y - s.y, d = Math.hypot(dx, dy) || 1;
        const step = BLOW_PUSH * k * dt;
        [o.x, o.y] = moveCircle(this.tiles, o.x, o.y, (dx / d) * step, (dy / d) * step, o.r);
      }
      for (const m of this.mines) {
        if (m.dead) continue;
        const k = blowAt(this.tiles, s.x, s.y, dir, m.x, m.y);
        if (k <= 0) continue;
        const dx = m.x - s.x, dy = m.y - s.y, d = Math.hypot(dx, dy) || 1;
        const step = BLOW_MINE * k * dt;
        [m.x, m.y] = moveCircle(this.tiles, m.x, m.y, (dx / d) * step, (dy / d) * step, MINE_R);
      }
      for (const c of this.bonuses) {
        const k = blowAt(this.tiles, s.x, s.y, dir, c.x, c.y);
        if (k <= 0) continue;
        const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
        const step = BLOW_CRATE * k * dt;
        [c.x, c.y] = moveCircle(this.tiles, c.x, c.y, (dx / d) * step, (dy / d) * step, BONUS_R);
      }
      for (const b of this.bullets) {
        if (b.dead || b.yoyo || b.boom || b.bowl || b.roll !== undefined || b.rocket || b.jug === JUG_UP) continue; // a rocket is too fast for it (and a juggled ball is in its juggler's hands)
        const k = blowAt(this.tiles, s.x, s.y, dir, b.x, b.y);
        if (k <= 0) continue;
        const dx = b.x - s.x, dy = b.y - s.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
        if (b.gust === undefined) b.gust = Math.hypot(b.vx, b.vy);
        const toward = b.vx * ux + b.vy * uy < 0;
        [b.vx, b.vy] = blowShell(b.vx, b.vy, ux, uy, BLOW_ACC * k, b.gust, dt);
        if (toward && b.vx * ux + b.vy * uy > 0) { this.gustTurned++; this.events.push(['gust', r2(b.x), r2(b.y), 3, s.id, r2(Math.atan2(b.vy, b.vx))]); }
      }
    }
  }

  // -------------------------------------------------------------- « Le Clairon » (iteration 111)

  /** Charges sounded, and calls cut short (the Clairon silenced with its bugle raised, or during the charge): the tests read them. */
  bugleCalls = 0;
  bugleCut = 0;

  /**
   * The Clairon, once a tick. Its timer runs down; once it is out, the first foe it can see in a clear line within
   * BUGLE_SIGHT makes it raise its bugle (BUGLE_WARN seconds, holding still: returns true). Then the call: every other
   * enemy of its team is under the charge for BUGLE_RALLY seconds, and those with nobody in sight head for the foe it
   * spotted. While the bugle is up, the AI waits.
   */
  updateBugler(t: Tank): boolean {
    const b = t.bugle!;
    if (b.warn > 0) {
      const foe = this.tankById(b.foe);
      if (foe?.alive) t.turret = rotateToward(t.turret, Math.atan2(foe.y - t.y, foe.x - t.x), t.spec.turretSpeed * DT);
      b.warn -= DT;
      if (b.warn > 0) return true;
      b.warn = 0;
      b.t = BUGLE_EVERY * (0.85 + Math.random() * 0.3);
      let n = 0;
      const fx = foe?.alive ? foe.x : t.x, fy = foe?.alive ? foe.y : t.y;
      for (const o of this.tanks) {
        if (!o.alive || o === t || o.team !== t.team || o.kind === 'player' || o.kind === 'fort' || o.kind === 'turret') continue;
        o.rally = { t: BUGLE_RALLY, by: t.id };
        if (o.ai) { o.ai.seenX = fx; o.ai.seenY = fy; o.ai.seenT = Math.max(o.ai.seenT, 4); }
        n++;
      }
      this.bugleCalls++;
      this.events.push(['bugle', r2(t.x), r2(t.y), 1, t.id, n]);
      return false;
    }
    if (b.t > 0) { b.t -= DT; return false; }
    if (this.inTunnel(t) || t.chill !== undefined) return false;
    let best: Tank | undefined, bd = BUGLE_SIGHT;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || !this.canSee(t, o)) continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd && this.lineClear(t.x, t.y, o.x, o.y)) { bd = d; best = o; }
    }
    if (!best) { b.t = 0.3; return false; } // nobody in sight: look again in a moment
    b.warn = BUGLE_WARN;
    b.foe = best.id;
    t.vx = t.vy = 0;
    this.events.push(['bugle', r2(t.x), r2(t.y), 0, t.id, best.id]);
    return true;
  }

  /** The Clairon is out: its bugle drops (a call it was raising never sounds), and the charge it sounded stops at once. */
  private silenceBugler(t: Tank) {
    const b = t.bugle!;
    let cut = b.warn > 0;
    b.warn = 0;
    b.t = BUGLE_FIRST;
    for (const o of this.tanks) if (o.rally && o.rally.by === t.id) { o.rally = undefined; cut = true; }
    if (cut) { this.bugleCut++; this.events.push(['bugle', r2(t.x), r2(t.y), 2, t.id, 0]); }
  }

  /** « Le Farceur » (iteration 108): surprise boxes left on the table, and sprung by a foe (the tests read them). */
  boxesLaid = 0;
  boxesSprung = 0;

  /**
   * The Farceur, once a tick: when its timer runs out, it leaves a surprise box where it stands (dressed up as a plain
   * bonus crate), unless it has BOX_MAX of them out already, a foe is too close (BOX_SHY), something already lies there
   * (another box, a mine, a crate) or the floor is no place for a crate. It tries again a little later.
   */
  updateJester(t: Tank) {
    const j = t.jest!;
    j.t -= DT;
    if (j.t > 0) return;
    j.t = 0.5; // no room right now: look again in half a second
    if (this.inTunnel(t) || t.chill !== undefined) return;
    let mine = 0;
    for (const m of this.mines) {
      if (m.dead) continue;
      if (m.owner === t.id && m.box !== undefined) mine++;
      if (Math.hypot(m.x - t.x, m.y - t.y) < BOX_GAP) return;
    }
    if (mine >= BOX_MAX) return;
    for (const c of this.bonuses) if (!c.dead && Math.hypot(c.x - t.x, c.y - t.y) < BOX_GAP) return;
    for (const o of this.tanks) if (o.alive && o.team !== t.team && !under(o) && Math.hypot(o.x - t.x, o.y - t.y) < BOX_SHY) return;
    const cx = Math.floor(t.x), cy = Math.floor(t.y);
    if (tileAt(this.tiles, cx, cy) !== Tile.Empty || (this.quick && onQuick(this.belts, t.x, t.y))) return;
    const look = BOX_LOOKS[Math.floor(Math.random() * BOX_LOOKS.length)];
    this.mines.push({ id: this.nextId++, owner: t.id, team: t.team, x: r2(t.x), y: r2(t.y), t: 0, fuse: -1, dead: false, box: look });
    this.boxesLaid++;
    this.events.push(['jester', r2(t.x), r2(t.y), 0, t.id]);
    j.t = BOX_EVERY * (0.8 + Math.random() * 0.4);
  }

  /** Times a Bonhomme burst out of its snowman, and times it hid in a new one (the tests read them). */
  snowguyWakes = 0;
  snowguyHides = 0;

  /** The nearest foe it can see within `range` tiles (a tank of another team, on the table). */
  snowguyFoe(t: Tank, range: number): Tank | undefined {
    let best: Tank | undefined, bd = range;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || o.kind === 'fort' || o.kind === 'turret') continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd && this.canSee(t, o)) { bd = d; best = o; }
    }
    return best;
  }

  /** It bursts out of its snowman (a foe close by, or a hit on its snow): its gun swings onto the foe, loaded. */
  unmask(t: Tank, by?: Tank) {
    const s = t.snowy!;
    s.phase = 1;
    s.t = 0;
    const foe = (by && by.alive && by.team !== t.team && !under(by) ? by : undefined) ?? this.snowguyFoe(t, 99);
    if (foe) t.turret = Math.atan2(foe.y - t.y, foe.x - t.x);
    t.fireCd = Math.min(t.fireCd, BH_AMBUSH);
    t.vx = t.vy = 0;
    if (t.ai) { t.ai.think = 0; t.ai.hesitate = 0; t.ai.path = []; t.ai.dodgeT = 0; t.ai.lastX = t.x; t.ai.lastY = t.y; }
    this.snowguyWakes++;
    this.events.push(['snowguy', r2(t.x), r2(t.y), 0, t.id]);
  }

  /**
   * The Bonhomme, once a tick: true while the AI must not drive it (disguised, or packing its snow). Disguised, it waits
   * until a foe in sight comes close (or its snow is hit, see killTank); out, it fights, and once it has been out a while
   * with nobody near, it stops and packs a new snowman round itself, wherever it stands.
   */
  updateSnowguy(t: Tank): boolean {
    const s = t.snowy!;
    if (s.phase === 1) {
      s.t += DT;
      if (s.t < BH_OUT || t.cracker || this.inTunnel(t) || this.snowguyFoe(t, BH_CALM)) return false;
      if (this.tiles[Math.floor(t.y) * W + Math.floor(t.x)] !== Tile.Empty) { s.t = BH_OUT - 0.5; return false; } // not on a bridge or in a hedge: a little further
      s.phase = 2;
      s.t = BH_BUILD;
      t.vx = t.vy = 0;
      if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
      this.events.push(['snowguy', r2(t.x), r2(t.y), 1, t.id]);
      return true;
    }
    if (s.phase === 2) {
      if (this.snowguyFoe(t, BH_WAKE)) { this.unmask(t); s.t = BH_OUT * 0.5; return false; } // disturbed: it drops its snow and fights
      s.t -= DT;
      if (s.t > 0) return true;
      s.phase = 0;
      s.t = BH_SET;
      this.snowguyHides++;
      this.events.push(['snowguy', r2(t.x), r2(t.y), 2, t.id]);
      return true;
    }
    t.vx = t.vy = 0;
    if (s.t > 0) { s.t -= DT; return true; }
    const near = this.snowguyFoe(t, 7);
    if (near && Math.hypot(near.x - t.x, near.y - t.y) < BH_WAKE) { this.unmask(t); return false; }
    if (near) t.turret = rotateToward(t.turret, Math.atan2(near.y - t.y, near.x - t.x), 2.5 * DT); // its head watches you, like a real snowman's
    return true;
  }

  // -------------------------------------------------------------- « Le Hérisson » (iteration 99)

  /** Times a Hérisson rolled up, and foes it dazed (the tests read them). */
  hogCurls = 0;
  hogDazes = 0;

  /** Its first hit: it rolls up into a spiny ball and rolls at whoever hit it (or its nearest foe). */
  curlUp(t: Tank, by?: Tank) {
    const h = t.hog!;
    let foe = by && by.alive && by.team !== t.team && !under(by) ? by : undefined;
    if (!foe) {
      let bd = Infinity;
      for (const o of this.tanks) {
        if (!o.alive || o.team === t.team || under(o) || o.kind === 'fort') continue;
        const d = Math.hypot(o.x - t.x, o.y - t.y);
        if (d < bd) { bd = d; foe = o; }
      }
    }
    h.curl = HOG_CURL;
    h.dir = foe ? Math.atan2(foe.y - t.y, foe.x - t.x) + (Math.random() - 0.5) * 0.2 : t.body;
    h.grow = 0;
    h.hit = [];
    t.vx = t.vy = 0;
    t.buffs.invuln = 0;
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
    this.hogCurls++;
    this.events.push(['hog', r2(t.x), r2(t.y), 0, t.id]);
  }

  /**
   * The Hérisson, once a tick: true while it is rolled up (it rolls on its own, the AI must not drive it). Rolled up, it
   * rolls straight on, bounces off walls and tanks, dazes the foes it meets (once each); then it unrolls, bare, and its
   * spines grow back HOG_REGROW seconds later.
   */
  updateHog(t: Tank): boolean {
    const h = t.hog!;
    if (h.curl <= 0) {
      if (h.grow > 0 && t.hp < t.maxHp) {
        h.grow -= DT;
        if (h.grow <= 0) { h.grow = 0; t.hp = t.maxHp; this.events.push(['hog', r2(t.x), r2(t.y), 4, t.id]); }
      }
      return false;
    }
    h.curl -= DT;
    if (h.curl <= 0) {
      h.curl = 0;
      h.grow = HOG_REGROW;
      t.vx = t.vy = 0;
      t.fireCd = Math.max(t.fireCd, 0.6);
      if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
      this.events.push(['hog', r2(t.x), r2(t.y), 1, t.id]);
      return true;
    }
    const sp = HOG_ROLL * Math.min(1, 0.25 + h.curl / HOG_BRAKE);
    const dx = Math.cos(h.dir) * sp * DT, dy = Math.sin(h.dir) * sp * DT;
    const [nx, ny] = moveCircle(this.tiles, t.x, t.y, dx, dy, t.r);
    const ex = nx - (t.x + dx), ey = ny - (t.y + dy);
    const e = Math.hypot(ex, ey);
    if (e > 1e-4) { // a wall pushed it back: it bounces off along that push
      h.dir = bounceHeading(h.dir, ex / e, ey / e);
      this.events.push(['hog', r2(nx), r2(ny), 3, t.id]);
    }
    t.x = nx; t.y = ny;
    t.body = h.dir;
    t.vx = Math.cos(h.dir) * sp; t.vy = Math.sin(h.dir) * sp;
    for (const o of this.tanks) {
      if (o === t || !o.alive || under(o) || (o.hop && o.hop.air >= 0)) continue;
      let ox = o.x - t.x, oy = o.y - t.y;
      const d = Math.hypot(ox, oy), min = t.r + o.r + 0.02;
      if (d >= min) continue;
      if (d < 1e-6) { ox = 1; oy = 0; } else { ox /= d; oy /= d; }
      h.dir = bounceHeading(h.dir, -ox, -oy);
      if (o.team === t.team || h.hit.includes(o.id)) continue;
      h.hit.push(o.id);
      const big = !!o.boss || o.kind === 'fort' || o.kind === 'turret' || !!o.rail || !!o.car || o.r > 0.5;
      if (big || o.chill !== undefined || o.buffs.invuln > 0) continue;
      o.chill = HOG_DAZE; o.dizzy = true; o.vx = o.vy = 0;
      if (o.ai) o.ai.dodgeT = 0;
      [o.x, o.y] = resolveCircle(this.tiles, o.x + ox * HOG_KNOCK, o.y + oy * HOG_KNOCK, o.r);
      this.hogDazes++;
      this.events.push(['hog', r2(o.x), r2(o.y), 2, o.id]);
      if (o.ai && o.kind === 'player' && Math.random() < 0.4) this.botSay(o, EMOTE_OUPS);
    }
    return true;
  }

  /** A shell meets a rolled-up Hérisson: it glances off the spines, back the way it came, now the Hérisson's own shell. */
  spikeBack(t: Tank, b: Bullet) {
    let nx = b.x - t.x, ny = b.y - t.y;
    const d = Math.hypot(nx, ny) || 1;
    nx /= d; ny /= d;
    const dot = b.vx * nx + b.vy * ny;
    if (dot < 0) { b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; }
    const out = t.r + BULLET_R + 0.03;
    b.x = t.x + nx * out; b.y = t.y + ny * out;
    b.owner = t.id;
    b.volley = undefined;
    this.events.push(['deflect', r2(b.x), r2(b.y), t.id]);
  }

  // -------------------------------------------------------------- « La Patineuse » (iteration 97)

  /** Stars thrown by the Patineuses so far (the tests read it). */
  skateStars = 0;

  /**
   * The Patineuse, once a tick: true while it spins (the AI must not drive it). Every few seconds, with a foe in sight
   * and in reach, it starts a pirouette; at the end of the spin, the star flies.
   */
  updateSkate(t: Tank): boolean {
    const sk = t.skate!;
    if (sk.spin > 0) {
      sk.spin -= DT;
      t.body = wrapAngle(t.body + DT * 13); // it whirls on its blades, hull and gun together
      t.turret = wrapAngle(t.turret + DT * 13);
      if (sk.spin > 0) return true;
      sk.spin = 0;
      this.skateStar(t);
      sk.t = SKATE_EVERY[0] + Math.random() * (SKATE_EVERY[1] - SKATE_EVERY[0]);
      return true;
    }
    sk.t -= DT;
    if (sk.t > 0) return false;
    sk.t = 0.5; // nobody worth it right now: look again shortly
    if (t.cracker) return false;
    const foe = this.skatePrey(t);
    if (!foe) return false;
    sk.spin = SKATE_SPIN;
    sk.foe = foe.id;
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
    this.events.push(['skate', r2(t.x), r2(t.y), 0, t.id]);
    return true;
  }

  /** Its target: the nearest foe it can see, in reach and in a straight line. */
  skatePrey(t: Tank): Tank | undefined {
    let best: Tank | undefined, bd = SKATE_REACH;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || o.kind === 'fort') continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd && this.canSee(t, o) && this.lineClear(t.x, t.y, o.x, o.y)) { bd = d; best = o; }
    }
    return best;
  }

  /** The end of the pirouette: a star of slow shells all around, one along the line to its target (no spoke at a friend). */
  skateStar(t: Tank): number {
    const foe = this.tankById(t.skate!.foe);
    const aim = foe && foe.alive && !under(foe)
      ? Math.atan2(foe.y - t.y, foe.x - t.x) + (Math.random() * 2 - 1) * t.spec.aimError
      : t.turret;
    const tip = t.r + 0.22, sp = BULLET_SPEED * SKATE_STAR_SPEED;
    let n = 0, volley = 0;
    for (const a of starAngles(aim)) {
      const dx = Math.cos(a), dy = Math.sin(a);
      const x = t.x + dx * tip, y = t.y + dy * tip;
      if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) continue;
      if (this.tanks.some((o) => {
        if (o === t || !o.alive || o.team !== t.team) return false;
        const ox = o.x - t.x, oy = o.y - t.y, along = ox * dx + oy * dy;
        return along > 0 && along < SKATE_FRIEND_RANGE && Math.abs(ox * dy - oy * dx) < SKATE_FRIEND + o.r;
      })) continue; // never at a friend
      const id = this.nextId++;
      if (!volley) volley = id;
      this.bullets.push({ id, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces: 0, rocket: false, dead: false, volley });
      n++;
    }
    t.turret = wrapAngle(aim);
    t.fireCd = Math.max(t.fireCd, 0.7);
    t.reveal = NIGHT_REVEAL;
    this.events.push(['skate', r2(t.x), r2(t.y), 1, t.id, r2(aim)]);
    this.skateStars++;
    return n;
  }

  // -------------------------------------------------------------- « Le Scarabée » (iteration 94)

  /**
   * The Scarabée, once a tick: true while the AI must not drive it (digging in, under the table, about to come out).
   * On the surface it fights like a tank; every few seconds, with a foe far enough, it digs itself in, slides under the
   * table toward a spot behind its prey's gun (one it can see from), the sand bulges there, and it comes out ready to fire.
   */
  updateScarab(t: Tank): boolean {
    const sc = t.scarab!;
    sc.t -= DT;
    if (sc.phase === 0) {
      if (sc.t > 0) return false;
      sc.t = 0.5; // nobody worth it right now: look again shortly
      const cell = this.tiles[Math.floor(t.y) * W + Math.floor(t.x)];
      if (cell !== Tile.Empty || this.inTunnel(t) || t.cracker) return false; // not through a bridge, a tunnel or a gate
      const foe = this.scarabPrey(t);
      if (!foe) return false;
      sc.phase = 1;
      sc.t = SCARAB_DIVE;
      sc.foe = foe.id;
      t.vx = t.vy = 0;
      if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
      this.events.push(['scarab', r2(t.x), r2(t.y), 0, t.id]);
      return true;
    }
    if (sc.phase === 1) {
      t.turret += DT * 5; // it spins round as it digs in
      if (sc.t > 0) return true;
      const foe = this.tankById(sc.foe);
      const spot = foe && foe.alive && !under(foe) && !t.cracker ? this.scarabSpot(t, foe) : undefined;
      if (!spot) { sc.phase = 0; sc.t = 0.8; return false; } // nowhere to come out (or a firecracker on its back): it stays on the surface
      sc.phase = 2;
      sc.tx = spot[0]; sc.ty = spot[1];
      sc.t = Math.min(SCARAB_UNDER, Math.hypot(sc.tx - t.x, sc.ty - t.y) / SCARAB_SPEED + 0.5);
      this.events.push(['scarab', r2(t.x), r2(t.y), 1, t.id]);
      this.scarabDives++;
      return true;
    }
    if (sc.phase === 2) {
      // straight under walls and holes to its spot (it follows its prey if the prey moves a lot)
      const dx = sc.tx - t.x, dy = sc.ty - t.y, d = Math.hypot(dx, dy);
      const sp = SCARAB_SPEED * DT;
      if (d > sp) { t.x += (dx / d) * sp; t.y += (dy / d) * sp; t.body = Math.atan2(dy, dx); }
      else { t.x = sc.tx; t.y = sc.ty; }
      t.vx = t.vy = 0;
      if (d <= sp || sc.t <= 0) {
        // the spot taken meanwhile (or no time left): the nearest free one
        if (!this.hopOk(t, t.x, t.y)) {
          const alt = this.scarabNear(t, t.x, t.y);
          if (alt) { sc.tx = alt[0]; sc.ty = alt[1]; if (sc.t > -1.5) return true; }
        }
        sc.phase = 3;
        sc.t = SCARAB_RISE;
        sc.tx = t.x; sc.ty = t.y;
        const foe = this.tankById(sc.foe);
        if (foe?.alive) t.turret = Math.atan2(foe.y - t.y, foe.x - t.x);
        this.events.push(['scarab', r2(t.x), r2(t.y), 2, t.id]);
      }
      return true;
    }
    // phase 3: the sand bulges, its gun swings onto its prey, then it comes out
    const foe = this.tankById(sc.foe);
    if (foe?.alive && !under(foe)) t.turret = rotateToward(t.turret, Math.atan2(foe.y - t.y, foe.x - t.x), 8 * DT);
    if (sc.t > 0) return true;
    sc.phase = 0;
    sc.t = SCARAB_EVERY[0] + Math.random() * (SCARAB_EVERY[1] - SCARAB_EVERY[0]);
    const tl = tileAt(this.tiles, Math.floor(t.x), Math.floor(t.y));
    if (tl === Tile.Hole || tl === Tile.RedLift || tl === Tile.BlueLift) {
      this.events.push(['scarab', r2(t.x), r2(t.y), 3, t.id]);
      this.killTank(t, undefined, KO_FALL); // the floor gave way meanwhile (« Le puzzle »)
      return true;
    }
    [t.x, t.y] = resolveCircle(this.tiles, t.x, t.y, t.r); // a cork block built (or a gate risen) over it meanwhile
    this.events.push(['scarab', r2(t.x), r2(t.y), 3, t.id]);
    t.fireCd = Math.min(t.fireCd, SCARAB_AMBUSH);
    if (t.ai) { t.ai.think = 0; t.ai.hesitate = 0; t.ai.path = []; t.ai.lastX = t.x; t.ai.lastY = t.y; }
    return true;
  }

  /** Its prey: the nearest foe on the surface, not too close (close by, it just fights). */
  scarabPrey(t: Tank): Tank | undefined {
    let best: Tank | undefined, bd = Infinity;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || o.kind === 'turret') continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd) { bd = d; best = o; }
    }
    return best && bd >= SCARAB_NEAR ? best : undefined;
  }

  /** Where it comes out near its prey: behind the prey's gun if it can, at a spot free and in sight of it. */
  scarabSpot(t: Tank, foe: Tank): [number, number] | undefined {
    const back = foe.turret + Math.PI;
    for (const rad of SCARAB_RINGS) {
      for (let k = 0; k < 10; k++) {
        const a = back + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.55;
        const x = foe.x + Math.cos(a) * rad, y = foe.y + Math.sin(a) * rad;
        if (this.hopOk(t, x, y) && this.lineClear(x, y, foe.x, foe.y)) return [r2(x), r2(y)];
      }
    }
    return undefined;
  }

  /** The nearest free spot around (x, y) where it can come out. */
  scarabNear(t: Tank, x: number, y: number): [number, number] | undefined {
    const fx = Math.floor(x), fy = Math.floor(y);
    let best: [number, number] | undefined, bd = Infinity;
    for (let rad = 0; rad < 6 && !best; rad++) {
      for (let cy = fy - rad; cy <= fy + rad; cy++) for (let cx = fx - rad; cx <= fx + rad; cx++) {
        if (Math.max(Math.abs(cx - fx), Math.abs(cy - fy)) !== rad || !this.hopOk(t, cx + 0.5, cy + 0.5)) continue;
        const d = Math.hypot(cx + 0.5 - x, cy + 0.5 - y);
        if (d < bd) { bd = d; best = [cx + 0.5, cy + 0.5]; }
      }
    }
    return best;
  }

  // -------------------------------------------------------------- « L’Illusionniste » (iteration 58)

  /**
   * Its trick, once a tick: true while it holds still, wand raised. With no mirage of its own left and a foe in
   * sight, it starts the next one; at the end of the wand tap it conjures.
   */
  updateConjurer(t: Tank): boolean {
    const c = t.conj!;
    if (c.warn > 0) {
      c.warn -= DT;
      if (c.warn <= 0) this.conjure(t);
      return true; // (the tick of the puff too: everyone reappears exactly on their spot)
    }
    if (this.decoys.some((d) => d.owner === t.id)) return false;
    c.t -= DT;
    if (c.t > 0) return false;
    const magus = t.kind === 'magus';
    const range = magus ? MAGUS_RANGE : CONJ_RANGE;
    const foe = this.tanks.some((o) => o.alive && o.team !== t.team && !under(o) && Math.hypot(o.x - t.x, o.y - t.y) < range && this.canSee(t, o));
    if (!foe) { c.t = 0.4; return false; }
    c.warn = magus ? MAGUS_WARN : CONJ_WARN;
    this.events.push(['abra', r2(t.x), r2(t.y), t.id]);
    return true;
  }

  /**
   * Puff! Three spots in sight of where it stood (that one included): it reappears on one of them at random, and a
   * mirage on each of the others. With no room around it, the trick fizzles and it tries again a little later.
   */
  conjure(t: Tank) {
    const c = t.conj!;
    const magus = t.kind === 'magus'; // « Le Grand Illusionniste » (iteration 60): four tanks, further apart
    const [lo, hi, gap, n] = magus ? [MAGUS_MIN, MAGUS_MAX, MAGUS_GAP, MAGUS_DECOYS] : [CONJ_MIN, CONJ_MAX, 1.5, CONJ_DECOYS];
    const spots: Pt[] = [{ x: t.x, y: t.y }];
    for (let k = 0; k < 60 && spots.length < n + 1; k++) {
      const a = Math.random() * Math.PI * 2, d = lo + Math.random() * (hi - lo);
      const x = t.x + Math.cos(a) * d, y = t.y + Math.sin(a) * d;
      if (spots.some((s) => Math.hypot(s.x - x, s.y - y) < gap)) continue;
      if (!this.hopOk(t, x, y) || !this.lineClear(t.x, t.y, x, y)) continue;
      spots.push({ x, y });
    }
    if (spots.length < 2) { c.t = 1.2; return; }
    const ox = t.x, oy = t.y;
    const real = Math.floor(Math.random() * spots.length);
    const me = spots[real];
    if (real !== 0) {
      t.x = me.x; t.y = me.y; t.vx = t.vy = 0;
      if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; t.ai.goal = undefined; t.ai.lastX = t.x; t.ai.lastY = t.y; }
    }
    c.lx = t.x; c.ly = t.y;
    const every = magus ? MAGUS_EVERY[t.boss?.rage ? 1 : 0] : CONJ_EVERY;
    c.t = every[0] + Math.random() * (every[1] - every[0]);
    const ev: GameEvent = ['conjure', r2(ox), r2(oy), t.id];
    let m = Math.floor(Math.random() * (magus ? 3 : 2));
    for (let i = 0; i < spots.length; i++) {
      ev.push(r2(spots[i].x), r2(spots[i].y));
      if (i === real) continue;
      this.decoys.push({ id: this.nextId++, owner: t.id, team: t.team, x: spots[i].x, y: spots[i].y, body: t.body, turret: t.turret, life: magus ? MAGUS_LIFE : CONJ_LIFE, m: magus ? m++ % 3 : m++ & 1 });
    }
    this.events.push(ev);
  }

  /** The mirages drive as mirror images of their Illusionniste, aim at the nearest foe, and fade away in time. */
  stepDecoys(dt: number) {
    for (const d of this.decoys) {
      if (d.life <= 0) continue;
      const t = this.tankById(d.owner);
      if (!t || !t.alive || !t.conj) { this.poofDecoy(d); continue; }
      d.life -= dt;
      if (d.life <= 0) { this.poofDecoy(d); continue; }
      let mx = t.x - t.conj.lx, my = t.y - t.conj.ly;
      if (mx * mx + my * my > 0.25) mx = my = 0; // a portal jump: the mirage stays put
      if (d.m !== 1) mx = -mx;
      if (d.m !== 0) my = -my; // m 2 (the Grand Illusionniste's third mirage, iteration 60): both at once
      if (mx * mx + my * my > 1e-6) {
        [d.x, d.y] = moveCircle(this.tiles, d.x, d.y, mx, my, t.r);
        d.body = d.m === 0 ? Math.PI - t.body : d.m === 1 ? -t.body : t.body + Math.PI;
      }
      let best = Infinity, aim = d.turret;
      for (const o of this.tanks) {
        if (!o.alive || o.team === d.team || under(o)) continue;
        const k = (o.x - d.x) ** 2 + (o.y - d.y) ** 2;
        if (k < best) { best = k; aim = Math.atan2(o.y - d.y, o.x - d.x); }
      }
      d.turret = rotateToward(d.turret, aim, t.spec.turretSpeed * dt);
    }
    for (const t of this.tanks) if (t.conj) { t.conj.lx = t.x; t.conj.ly = t.y; }
    if (this.decoys.some((d) => d.life <= 0)) this.decoys = this.decoys.filter((d) => d.life > 0);
  }

  /** The real one fired: each of its mirages fires too, a shell of stars straight down its own barrel. */
  decoysFire(t: Tank, bounces: number) {
    const sp = t.spec.rocket ? ROCKET_SPEED : BULLET_SPEED;
    for (const d of this.decoys) {
      if (d.owner !== t.id || d.life <= 0) continue;
      const dx = Math.cos(d.turret), dy = Math.sin(d.turret), tip = t.r + 0.22;
      const x = d.x + dx * tip, y = d.y + dy * tip;
      this.events.push(['shot', r2(x), r2(y), r2(d.turret), t.spec.rocket ? 1 : 0, d.id]);
      if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, d.x + dx * t.r * 0.6, d.y + dy * t.r * 0.6, BULLET_R)) {
        this.events.push(['poof', r2(x), r2(y), POOF_SHELL]);
        continue;
      }
      this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces, rocket: t.spec.rocket, dead: false, mirage: true });
    }
  }

  /** Shells of the other side hitting a mirage: the shell is spent, the mirage gone. */
  shootDecoys() {
    for (const b of this.bullets) {
      if (b.dead || b.mirage) continue;
      const team = this.tankById(b.owner)?.team;
      for (const d of this.decoys) {
        if (d.life <= 0 || d.team === team) continue;
        const rr = (this.tankById(d.owner)?.r ?? TANK_R) + BULLET_R; // the Grand Illusionniste's mirages are as big as it is
        if ((d.x - b.x) ** 2 + (d.y - b.y) ** 2 < rr * rr) {
          b.dead = true;
          this.poofDecoy(d);
          break;
        }
      }
    }
    if (this.decoys.some((d) => d.life <= 0)) this.decoys = this.decoys.filter((d) => d.life > 0);
  }

  /** A shell of stars meets a switch block, a snowman or a lit lamp: it bursts there (nothing flips, nothing falls). */
  mirageStops(x: number, y: number): boolean {
    for (const [cx, cy] of [[x - BULLET_R, y - BULLET_R], [x + BULLET_R, y - BULLET_R], [x - BULLET_R, y + BULLET_R], [x + BULLET_R, y + BULLET_R]]) {
      const tl = tileAt(this.tiles, Math.floor(cx), Math.floor(cy));
      if (tl === Tile.Switch || isSnowman(tl) || tl === Tile.Lamp) return true; // nor breaks a street lamp (iteration 62)
    }
    return false;
  }

  /**
   * « Le Grand Illusionniste » (iteration 60): hit, it swaps places with one of its mirages at random (« Escamoté ! »).
   * The hit counts; the mirage takes its spot, so the shooter is left facing a fake. No mirage out: it just takes the hit.
   */
  vanish(t: Tank): boolean {
    const mine = this.decoys.filter((d) => d.owner === t.id && d.life > 0);
    if (!mine.length) return false;
    const d = mine[Math.floor(Math.random() * mine.length)];
    const ox = t.x, oy = t.y, ob = t.body;
    t.x = d.x; t.y = d.y; t.body = d.body; t.vx = t.vy = 0;
    d.x = ox; d.y = oy; d.body = ob;
    if (t.conj) { t.conj.lx = t.x; t.conj.ly = t.y; }
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; t.ai.goal = undefined; t.ai.lastX = t.x; t.ai.lastY = t.y; }
    this.events.push(['swap', r2(ox), r2(oy), r2(t.x), r2(t.y), t.id]);
    return true;
  }

  poofShell(b: Bullet) {
    b.dead = true;
    this.events.push(['poof', r2(b.x), r2(b.y), POOF_SHELL]);
  }

  poofDecoy(d: Decoy) {
    if (d.life === -Infinity) return; // already gone this tick
    d.life = -Infinity;
    this.events.push(['poof', r2(d.x), r2(d.y), POOF_DECOY, d.id]);
  }

  /** A straight, wall-free line from (x0, y0) to (x1, y1) (what a shell would follow without bouncing). */
  lineClear(x0: number, y0: number, x1: number, y1: number): boolean {
    const d = Math.hypot(x1 - x0, y1 - y0);
    if (d < 0.3) return true;
    const segs = castRicochet(this.tiles, x0, y0, Math.atan2(y1 - y0, x1 - x0), 0, d);
    if (segs.length !== 1) return false;
    const s = segs[0];
    return Math.hypot(s.x1 - s.x0, s.y1 - s.y0) >= d - 0.35;
  }

  /** Where the Sauterelle would leap next (undefined: nobody in sight, or it already has a clear shot and stays). */
  hopSpot(t: Tank, force = false): { x: number; y: number; foe: number } | undefined {
    let f: Tank | undefined, bd = Infinity;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || !this.canSee(t, o)) continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd && d < 12) { bd = d; f = o; }
    }
    if (!f) return undefined;
    // with a clear shot already, it mostly stays and fights (a leap now and then keeps it unpredictable)
    if (!force && bd > 2.4 && bd < 8 && this.lineClear(t.x, t.y, f.x, f.y) && Math.random() < 0.65) return undefined;
    const fx = Math.floor(t.x), fy = Math.floor(t.y), R = Math.ceil(HOP_MAX);
    let best: { x: number; y: number; foe: number } | undefined, bs = -Infinity;
    for (let cy = fy - R; cy <= fy + R; cy++) for (let cx = fx - R; cx <= fx + R; cx++) {
      const x = cx + 0.5, y = cy + 0.5, d = Math.hypot(x - t.x, y - t.y);
      if (d < HOP_MIN || d > HOP_MAX) continue;
      const df = Math.hypot(x - f.x, y - f.y);
      if (df < 2.4 || df > 8.5) continue;
      if (!this.hopOk(t, x, y) || !this.lineClear(x, y, f.x, f.y)) continue;
      // a fair distance, behind the foe's turret if it can, over an obstacle for the surprise, and a pinch of chance
      let score = -Math.abs(df - 4.2) * 0.7 + Math.abs(angDiff(Math.atan2(y - f.y, x - f.x), f.turret)) * 0.8 + Math.random() * 1.2;
      if (!this.lineClear(t.x, t.y, x, y)) score += 0.8;
      if (score > bs) { bs = score; best = { x, y, foe: f.id }; }
    }
    return best;
  }

  // -------------------------------------------------------------- « Le Mécano » (iteration 51)

  /** Can the Mécano t work on this wreck? A friend's, cooled down, repairable, on a cell a tank can stand on. */
  wreckFor(t: Tank, w: Tank): boolean {
    if (w.alive || !w.fixable || w.team !== t.team || w === t) return false;
    if (w.diedAt === undefined || this.tick - w.diedAt < MECA_COOL / DT) return false;
    return !isSolidTank(tileAt(this.tiles, Math.floor(w.x), Math.floor(w.y)));
  }

  /** Steps a tank needs to reach each cell (-1: out of reach), walls, holes and raised gates in the way. */
  private stepsFrom(x: number, y: number): Int16Array {
    const dist = new Int16Array(W * H).fill(-1);
    const start = Math.floor(y) * W + Math.floor(x);
    if (start < 0 || start >= W * H) return dist;
    dist[start] = 0;
    const q = [start];
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi], cx = c % W, cy = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const n = ny * W + nx;
        if (dist[n] >= 0 || isSolidTank(this.tiles[n])) continue;
        dist[n] = dist[c] + 1;
        q.push(n);
      }
    }
    return dist;
  }

  /**
   * The Mécano: it looks for the nearest wreck of a friend it can drive to, heads there (the AI drives, and still
   * shoots on the way), then stands by it for MECA_FIX seconds, spanner turning, and the tank rolls again (patched, one
   * hit, it cannot be repaired twice). True while it works (no driving, no shooting).
   */
  updateMechanic(t: Tank): boolean {
    const f = t.fix!, ai = t.ai;
    let w = f.wreck ? this.tankById(f.wreck) : undefined;
    if (w && !this.wreckFor(t, w)) { w = undefined; f.wreck = 0; f.t = 0; }
    f.look -= DT;
    if (!w && f.look <= 0) {
      f.look = 0.5;
      let dist: Int16Array | undefined, bd = Infinity;
      for (const o of this.tanks) {
        if (!this.wreckFor(t, o)) continue;
        dist ??= this.stepsFrom(t.x, t.y);
        const d = dist[Math.floor(o.y) * W + Math.floor(o.x)];
        if (d >= 0 && d < bd) { bd = d; w = o; }
      }
      if (w) { f.wreck = w.id; f.t = 0; }
    }
    if (!w) {
      if (ai && ai.goal !== undefined) { ai.goal = undefined; ai.path = []; }
      return false;
    }
    if (Math.hypot(w.x - t.x, w.y - t.y) > MECA_REACH + w.r * 0.5) {
      f.t = 0; // pushed away mid-repair: it starts over
      const cell = Math.floor(w.y) * W + Math.floor(w.x);
      if (ai && ai.goal !== cell) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
      // nobody left to fight (the AI would sit still): it simply drives there
      if (ai && !this.tanks.some((o) => o.alive && o.team !== t.team && !under(o))) { this.aiMove(t, w); return true; }
      return false;
    }
    if (f.t === 0) this.events.push(['fix', r2(w.x), r2(w.y), t.id, w.id, MECA_FIX]);
    f.t += DT;
    t.turret = rotateToward(t.turret, Math.atan2(w.y - t.y, w.x - t.x), 3 * DT);
    t.alert = false;
    if (f.t < MECA_FIX) return true;
    // done, once nobody is parked on the wreck
    if (this.tanks.some((o) => o.alive && o !== t && !under(o) && Math.hypot(o.x - w!.x, o.y - w!.y) < o.r + w!.r)) { f.t = MECA_FIX; return true; }
    this.revive(w, t);
    f.wreck = 0; f.t = 0; f.look = 0.8;
    if (ai) { ai.goal = undefined; ai.path = []; ai.pathT = 0; }
    return true;
  }

  /** A wreck rolls again (the Mécano's work): one hit, patched, untouchable for a moment. */
  revive(w: Tank, by: Tank) {
    w.alive = true;
    w.patched = true;
    w.fixable = false;
    w.hp = 1;
    w.vx = w.vy = 0;
    w.chill = w.dizzy = undefined;
    w.buffs.shield = false;
    w.buffs.bounce = w.buffs.turbo = w.buffs.fan = 0;
    w.buffs.heavy = w.buffs.ghost = w.buffs.remote = w.buffs.yoyo = w.buffs.magnet = w.buffs.umbrella = undefined;
    w.buffs.invuln = MECA_SAFE;
    w.fireCd = Math.max(w.fireCd, MECA_SAFE + 0.7);
    w.loot = undefined;
    if (w.ai) { w.ai.path = []; w.ai.pathT = 0; w.ai.dodgeT = 0; w.ai.goal = undefined; w.ai.locked = false; w.ai.escape = undefined; }
    if (w.hop) { w.hop.air = -1; w.hop.warn = 0; w.hop.t = Math.max(w.hop.t, 2); }
    if (w.watch) { w.watch.foe = 0; w.watch.lock = 0; w.watch.lost = 0; }
    if (w.mag) { w.mag.on = false; w.mag.held = 0; }
    if (w.mortar) w.mortar.warn = 0;
    if (w.fix) { w.fix.wreck = 0; w.fix.t = 0; w.fix.look = 1; }
    if (w.crane) { w.crane.mine = 0; w.crane.held = 0; w.crane.t = 0; w.crane.look = 1; }
    if (w.art) { w.art.warn = 0; w.art.t = 1.5; }
    this.events.push(['fixed', r2(w.x), r2(w.y), w.id, by.id]);
    this.onRevive?.(w, by);
  }

  // -------------------------------------------------------------- « L’Artificier » (iteration 71)

  /**
   * Every few seconds the Artificier picks a foe it can make out, ART_MIN to ART_MAX away (walls or not) with no
   * firecracker on its back yet, raises a lit firecracker for ART_WARN seconds (no driving), then tosses it where that
   * foe is heading. Only one of its firecrackers at a time, in the air or on a back. True while it holds still.
   */
  updateArtificer(t: Tank): boolean {
    const st = t.art!;
    if (st.warn > 0) {
      st.warn -= DT;
      t.turret = rotateToward(t.turret, Math.atan2(st.y - t.y, st.x - t.x), 6 * DT);
      if (st.warn <= 0) this.toss(t, st.x, st.y, st.foe);
      return true;
    }
    st.t -= DT;
    if (st.t > 0) return false;
    st.t = 0.4; // nobody to aim at right now: look again shortly
    if (this.lobs.some((l) => l.cracker && l.owner === t.id) || this.tanks.some((o) => o.alive && o.cracker?.by === t.id)) return false;
    const spot = this.artSpot(t);
    if (!spot) return false;
    st.x = spot.x; st.y = spot.y; st.foe = spot.foe;
    st.warn = ART_WARN;
    st.t = ART_EVERY[0] + Math.random() * (ART_EVERY[1] - ART_EVERY[0]);
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
    return true;
  }

  /** Where the Artificier would toss its next firecracker (undefined: nobody in range, or only next to its friends). */
  artSpot(t: Tank): (Pt & { foe: number }) | undefined {
    const foes = this.tanks.filter((o) => {
      if (!o.alive || o.team === t.team || under(o) || o.cracker || !this.canSee(t, o)) return false;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      return d >= ART_MIN && d <= ART_MAX;
    });
    if (!foes.length) return undefined;
    const f = foes[Math.floor(Math.random() * foes.length)];
    for (let tries = 0; tries < 6; tries++) {
      const lead = tries < 3 && Math.random() < 0.6 ? ART_LEAD * Math.random() : 0;
      const x = r2(Math.max(0.6, Math.min(W - 0.6, f.x + Math.cos(f.body) * lead)));
      const y = r2(Math.max(0.6, Math.min(H - 0.6, f.y + Math.sin(f.body) * lead)));
      if (this.tanks.some((o) => o.alive && o.team === t.team && Math.hypot(o.x - x, o.y - y) < CRACKER_STICK + 0.6)) continue;
      return { x, y, foe: f.id };
    }
    return undefined;
  }

  /** The Artificier tosses a lit firecracker from its turret to (x, y). */
  toss(t: Tank, x: number, y: number, foe?: number): Lob {
    const d = Math.hypot(x - t.x, y - t.y);
    const dur = r2(ART_FLIGHT + ART_FLIGHT_PER * d);
    const lb: Lob = { id: this.nextId++, owner: t.id, team: t.team, x0: r2(t.x), y0: r2(t.y), x1: x, y1: y, t: 0, dur, cracker: true, foe };
    this.lobs.push(lb);
    t.turret = Math.atan2(y - t.y, x - t.x);
    t.reveal = NIGHT_REVEAL; // the fizz of the wick gives it away at night
    this.events.push(['toss', lb.x0, lb.y0, x, y, dur, t.id]);
    return lb;
  }

  /**
   * A firecracker comes down: on the back of the tank right under it (the nearest one), fuse burning; or, nobody
   * there, on the floor, where it goes off a moment later like a small mine of the Artificier.
   */
  crackerLand(lb: Lob) {
    const { x1: x, y1: y } = lb;
    let best: Tank | undefined, bd = Infinity;
    for (const o of this.tanks) {
      if (!o.alive || under(o) || o.id === lb.owner || o.cracker || this.inTunnel(o)) continue;
      const d = Math.hypot(o.x - x, o.y - y);
      if (d < CRACKER_STICK + (o.r - TANK_R) && d < bd) { bd = d; best = o; }
    }
    if (best) { this.stickCracker(best, lb.owner); return; }
    this.mines.push({ id: this.nextId++, owner: lb.owner, team: lb.team, x, y, t: 0, fuse: CRACKER_FLOOR, dead: false, blast: CRACKER_FLOOR_BLAST });
    this.events.push(['cracker', x, y, 0, 8, lb.owner, 0]);
  }

  /** A lit firecracker of the Artificier `by` sticks on tank t's back. */
  stickCracker(t: Tank, by: number, fuse = CRACKER_FUSE) {
    t.cracker = { fuse, len: fuse, cool: CRACKER_COOL, by, last: 0, warned: false };
    this.events.push(['cracker', r2(t.x), r2(t.y), t.id, 0, by, Math.round(fuse * 10)]);
    if (t.ai) { t.ai.goal = undefined; t.ai.path = []; t.ai.pathT = 0; }
  }

  /** The firecrackers on the tanks' backs: the fuses burn, a touch hands one over, a fuse burnt out goes off. */
  stepCrackers(dt: number) {
    for (const t of this.tanks) {
      const c = t.cracker;
      if (!c) continue;
      if (!t.alive) { t.cracker = undefined; continue; }
      c.fuse -= dt;
      c.cool -= dt;
      if (!c.warned && c.fuse <= CRACKER_WARN) {
        c.warned = true;
        this.events.push(['cracker', r2(t.x), r2(t.y), t.id, 3, 0, Math.round(c.fuse * 10)]);
      }
      if (c.fuse <= 0) { this.crackerBang(t); continue; }
      if (c.cool > 0 || under(t)) continue;
      for (const o of this.tanks) {
        if (o === t || !o.alive || o.cracker || under(o) || Math.hypot(o.x - t.x, o.y - t.y) > t.r + o.r + CRACKER_TOUCH) continue;
        // handed over: the fuse burns on, on the other one's back
        o.cracker = { fuse: c.fuse, len: c.len, cool: CRACKER_COOL, by: c.by, last: t.id, warned: c.warned };
        t.cracker = undefined;
        this.events.push(['cracker', r2(o.x), r2(o.y), o.id, 1, t.id, Math.round(c.fuse * 10)]);
        for (const k of [t, o]) if (k.ai) { k.ai.goal = undefined; k.ai.path = []; k.ai.pathT = 0; }
        break;
      }
    }
  }

  /** The fuse is out: the firecracker goes off on its carrier's back, and on whoever stands right beside it. */
  crackerBang(t: Tank) {
    const c = t.cracker!;
    t.cracker = undefined;
    if (t.ai) { t.ai.goal = undefined; t.ai.path = []; t.ai.pathT = 0; }
    const x = t.x, y = t.y;
    // the blast is whoever handed it over last (if not the carrier's own friend), else the Artificier's
    const lastTank = c.last ? this.tankById(c.last) : undefined;
    const credit = lastTank && lastTank.team !== t.team ? lastTank : this.tankById(c.by);
    this.events.push(['cracker', r2(x), r2(y), t.id, 6, credit?.id ?? 0, 0]);
    this.killTank(t, credit, KO_PETARD);
    for (const o of this.tanks) {
      if (o === t || !o.alive || this.inTunnel(o) || Math.hypot(o.x - x, o.y - y) > CRACKER_BLAST + o.r * 0.4) continue;
      this.killTank(o, credit, KO_PETARD);
    }
    for (const m of this.mines) if (!m.dead && Math.hypot(m.x - x, m.y - y) < CRACKER_BLAST && (m.fuse < 0 || m.fuse > 0.12)) m.fuse = 0.12;
    if (this.clouds.length) this.blowFlour(x, y, CRACKER_BLAST);
  }

  /**
   * An AI tank with a firecracker on its back goes and bumps into the nearest foe (an enemy into a hero, a teammate
   * into an enemy). True when that foe is right there and it charges straight in (no other driving).
   */
  crackerChase(t: Tank): boolean {
    const ai = t.ai!;
    let best: Tank | undefined, bd = Infinity;
    for (const o of this.tanks) {
      if (o === t || !o.alive || o.team === t.team || under(o) || o.cracker || this.inTunnel(o)) continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd) { bd = d; best = o; }
    }
    if (!best) return false;
    if (bd < 2.4 && t.spec.speed > 0 && this.lineClear(t.x, t.y, best.x, best.y)) {
      const a = Math.atan2(best.y - t.y, best.x - t.x);
      t.turret = rotateToward(t.turret, a, t.spec.turretSpeed * DT);
      this.driveTank(t, Math.cos(a), Math.sin(a), DT);
      return true;
    }
    const cell = Math.floor(best.y) * W + Math.floor(best.x);
    if (ai.goal !== cell) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
    return false;
  }

  // -------------------------------------------------------------- « Le Ferrailleur » (iteration 68)

  /** Can the Ferrailleur t lift this mine? A foe's plain mine, not lit, that it can see, while its magnet is free. */
  magnetable(t: Tank, m: Mine): boolean {
    if (!t.crane || t.crane.held || m.dead || m.team === t.team || m.fuse >= 0 || m.seed !== undefined || m.remote) return false;
    return !this.hiddenMine(m, t) && !isSolidTank(tileAt(this.tiles, Math.floor(m.x), Math.floor(m.y)));
  }

  /**
   * The Ferrailleur: magnet free, it looks for the nearest mine of a foe it can drive to, heads there (the AI drives and
   * still shoots on the way) and lifts it; carrying one, it heads for the nearest foe and sets it down once that foe is
   * close and in sight (or after SCRAP_CARRY seconds). True while it is busy right by a mine (no other driving).
   */
  updateScrap(t: Tank): boolean {
    const c = t.crane!, ai = t.ai;
    c.look -= DT;
    if (c.held) {
      c.t += DT;
      let foe: Tank | undefined, bd = Infinity;
      for (const o of this.tanks) {
        if (!o.alive || o.team === t.team || under(o)) continue;
        const d = Math.hypot(o.x - t.x, o.y - t.y);
        if (d < bd) { bd = d; foe = o; }
      }
      const close = !!foe && bd < SCRAP_DROP + foe.r && this.lineClear(t.x, t.y, foe.x, foe.y);
      if ((close || c.t > SCRAP_CARRY) && this.dropScrapMine(t)) {
        if (ai) { ai.goal = undefined; ai.path = []; ai.pathT = 0; }
        return false;
      }
      if (foe && ai) {
        const cell = Math.floor(foe.y) * W + Math.floor(foe.x);
        if (ai.goal !== cell) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
      }
      return false;
    }
    let m = c.mine ? this.mines.find((o) => o.id === c.mine) : undefined;
    if (m && !this.magnetable(t, m)) { m = undefined; c.mine = 0; if (ai) { ai.goal = undefined; ai.path = []; } }
    if (!m && c.look <= 0) {
      c.look = SCRAP_LOOK;
      let dist: Int16Array | undefined, bd = Infinity;
      for (const o of this.mines) {
        if (!this.magnetable(t, o)) continue;
        dist ??= this.stepsFrom(t.x, t.y);
        const d = dist[Math.floor(o.y) * W + Math.floor(o.x)];
        if (d >= 0 && d <= SCRAP_STEPS && d < bd) { bd = d; m = o; }
      }
      if (m) c.mine = m.id;
    }
    if (!m) return false;
    const d = Math.hypot(m.x - t.x, m.y - t.y);
    if (d <= SCRAP_GRAB) {
      // « Clang ! » the magnet lifts it off the floor
      m.dead = true;
      c.held = m.blast ?? MINE_BLAST;
      c.t = 0;
      c.mine = 0;
      this.events.push(['crane', r2(m.x), r2(m.y), t.id, 0, m.owner]);
      if (ai) { ai.goal = undefined; ai.path = []; ai.pathT = 0; }
      return true;
    }
    if (d < 1.6 && this.lineClear(t.x, t.y, m.x, m.y)) {
      // right by it: it noses in, turret on the mine
      t.turret = rotateToward(t.turret, Math.atan2(m.y - t.y, m.x - t.x), 3 * DT);
      this.driveTank(t, (m.x - t.x) / d, (m.y - t.y) / d, DT);
      return true;
    }
    const cell = Math.floor(m.y) * W + Math.floor(m.x);
    if (ai && ai.goal !== cell) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
    if (ai && !this.nearestFoe(t)) { this.aiMove(t, m); return true; } // nobody in sight: it simply drives there
    return false;
  }

  /** A plain mine of `owner` laid at (x, y) (the demo's bait for the Ferrailleur, and the tests). */
  layMineAt(owner: Tank, x: number, y: number): Mine {
    const m: Mine = { id: this.nextId++, owner: owner.id, team: owner.team, x: r2(x), y: r2(y), t: 0, fuse: -1, dead: false };
    this.mines.push(m);
    this.events.push(['mineSet', r2(x), r2(y)]);
    return m;
  }

  /** The Ferrailleur sets its mine down where it stands (its own now: it ticks away as usual); false when there is no room. */
  dropScrapMine(t: Tank): boolean {
    const c = t.crane!;
    if (!c.held) return false;
    if (isSolidTank(tileAt(this.tiles, Math.floor(t.x), Math.floor(t.y)))) return false;
    for (const m of this.mines) if (!m.dead && Math.hypot(m.x - t.x, m.y - t.y) < MINE_R * 3) return false;
    const blast = c.held !== MINE_BLAST ? c.held : undefined;
    this.mines.push({ id: this.nextId++, owner: t.id, team: t.team, x: r2(t.x), y: r2(t.y), t: 0, fuse: -1, dead: false, blast });
    this.events.push(['crane', r2(t.x), r2(t.y), t.id, 1, 0]);
    this.events.push(['mineSet', r2(t.x), r2(t.y)]);
    c.held = 0; c.t = 0; c.look = SCRAP_REST;
    return true;
  }

  /** The Ferrailleur is destroyed: the mine on its magnet falls and goes off on the spot, credited to whoever did it. */
  scrapFall(t: Tank, killer?: Tank) {
    const c = t.crane!;
    if (!c.held) return;
    const blast = c.held !== MINE_BLAST ? c.held : undefined;
    this.mines.push({ id: this.nextId++, owner: t.id, team: t.team, x: r2(t.x), y: r2(t.y), t: 0, fuse: SCRAP_FALL, dead: false, blast, by: killer && killer !== t ? killer.id : undefined });
    this.events.push(['crane', r2(t.x), r2(t.y), t.id, 2, killer?.id ?? 0]);
    c.held = 0; c.t = 0; c.mine = 0;
  }

  // -------------------------------------------------------------- « La relève » (iteration 66)

  /** Is this player wreck waiting for help (and past the smoke of its blast)? */
  rescuable(w: Tank): boolean {
    if (w.alive || w.rescue === undefined || w.diedAt === undefined) return false;
    return this.tick - w.diedAt >= RESCUE_COOL / DT;
  }

  /**
   * The wrecks of player tanks: the teammates standing by one put it together bit by bit (faster together); left alone,
   * the work slowly comes undone. A wreck whose cell gave way (a bridge, a gate) is lost.
   */
  private stepRescue(dt: number) {
    for (const w of this.tanks) {
      if (w.alive || w.rescue === undefined) continue;
      if (isSolidTank(tileAt(this.tiles, Math.floor(w.x), Math.floor(w.y)))) { w.rescue = undefined; continue; }
      if (!this.rescuable(w)) continue;
      let by: Tank | undefined, n = 0, bd = Infinity;
      for (const o of this.tanks) {
        if (!o.alive || o.kind !== 'player' || o.team !== w.team || under(o) || (o.hop && o.hop.air >= 0)) continue;
        const d = Math.hypot(o.x - w.x, o.y - w.y);
        if (d > RESCUE_REACH) continue;
        n++;
        if (d < bd) { bd = d; by = o; }
      }
      if (!by) {
        if (w.helped) { w.helped = false; this.events.push(['rescue', r2(w.x), r2(w.y), w.id, 3, 0]); }
        w.rescue = Math.max(0, w.rescue - dt * RESCUE_DECAY);
        continue;
      }
      if (!w.helped) { w.helped = true; this.events.push(['rescue', r2(w.x), r2(w.y), w.id, 1, by.id]); }
      w.rescue = Math.min(RESCUE_TIME, w.rescue + dt * (1 + RESCUE_BOOST * (n - 1)));
      if (w.rescue < RESCUE_TIME) continue;
      this.rescueDone(w, by); // (a tank parked right on the wreck is nudged aside by separateTanks, next tick)
    }
  }

  /** The wreck rolls again: patched with plaster, untouchable for a moment, and it cannot be picked up a second time. */
  private rescueDone(w: Tank, by: Tank) {
    w.alive = true;
    w.rescued = true;
    w.patched = true;
    w.rescue = undefined;
    w.helped = false;
    w.hp = 1;
    w.vx = w.vy = 0;
    w.chill = w.sink = w.dizzy = undefined;
    w.sinkWarned = false;
    w.buffs.shield = false;
    w.buffs.bounce = w.buffs.turbo = w.buffs.fan = 0;
    w.buffs.heavy = w.buffs.ghost = w.buffs.remote = w.buffs.yoyo = w.buffs.magnet = w.buffs.umbrella = undefined;
    w.buffs.invuln = RESCUE_SAFE;
    w.fireCd = Math.max(w.fireCd, 0.6);
    w.mineCd = Math.max(w.mineCd, 1);
    if (w.ai) { w.ai.path = []; w.ai.pathT = 0; w.ai.dodgeT = 0; w.ai.goal = undefined; w.ai.locked = false; w.ai.escape = undefined; w.ai.rescue = 0; }
    this.events.push(['rescue', r2(w.x), r2(w.y), w.id, 2, by.id]);
    this.onRescue?.(w, by);
    this.botSay(w, EMOTE_MERCI);
  }

  /**
   * AI teammates: the nearest wreck of a teammate they can drive to (not too far) draws them over; beside it, they hold
   * still until it rolls again. True while they stand by a wreck (no driving, no shooting: they are busy).
   */
  private aiRescue(t: Tank): boolean {
    const ai = t.ai!;
    let w = ai.rescue ? this.tankById(ai.rescue) : undefined;
    if (w && (!this.rescuable(w) || w.team !== t.team)) {
      if (ai.goal === Math.floor(w.y) * W + Math.floor(w.x)) { ai.goal = undefined; ai.path = []; }
      w = undefined; ai.rescue = 0;
    }
    ai.rescueLook = (ai.rescueLook ?? 0) - DT;
    if (!w && ai.rescueLook <= 0) {
      ai.rescueLook = 0.5;
      let dist: Int16Array | undefined, bd = Infinity;
      for (const o of this.tanks) {
        if (o === t || o.kind !== 'player' || o.team !== t.team || !this.rescuable(o)) continue;
        dist ??= this.stepsFrom(t.x, t.y);
        const d = dist[Math.floor(o.y) * W + Math.floor(o.x)];
        if (d >= 0 && d <= RESCUE_STEPS && d < bd) { bd = d; w = o; }
      }
      if (w) ai.rescue = w.id;
    }
    if (!w) return false;
    const d = Math.hypot(w.x - t.x, w.y - t.y);
    if (d > RESCUE_REACH - 0.25) {
      const cell = Math.floor(w.y) * W + Math.floor(w.x);
      if (ai.goal !== cell) { ai.goal = cell; ai.path = []; ai.pathT = 0; }
      if (!this.nearestFoe(t)) { this.aiMove(t, w); return true; } // nobody in sight: it simply drives there
      return false; // on the way, it still fights
    }
    t.turret = rotateToward(t.turret, Math.atan2(w.y - t.y, w.x - t.x), 3 * DT);
    t.alert = false;
    return true;
  }

  /** « La relève »: the wrecks waiting for help, flat [tankId, percent of the work done…] (undefined: none). */
  netRescues(): number[] | undefined {
    if (!this.rescue) return undefined;
    let out: number[] | undefined;
    for (const w of this.tanks) if (this.rescuable(w)) (out ??= []).push(w.id, Math.round((w.rescue! / RESCUE_TIME) * 100));
    return out;
  }

  // -------------------------------------------------------------- « Le Veilleur » (iteration 47)

  /**
   * Is (x, y) (a body of radius r) in the Veilleur's light? Within reach, inside the cone of its beam, with no wall in
   * between; a tunnel or a bank of mist hides it. Night makes no difference: the beam is a light.
   */
  inBeam(t: Tank, x: number, y: number, r: number): boolean {
    const dx = x - t.x, dy = y - t.y, d = Math.hypot(dx, dy);
    if (d > WATCH_RANGE + r) return false;
    if (d > 0.3 && Math.abs(angDiff(t.turret, Math.atan2(dy, dx))) > WATCH_HALF + Math.asin(Math.min(1, r / d))) return false;
    if (this.fogNow.length && fogHides(this.fogNow, x, y, t.x, t.y, r)) return false;
    if (this.clouds.length && fogHides(this.clouds, x, y, t.x, t.y, r)) return false; // nor through the flour (iteration 64)
    if (this.whiteout > 0 && blizzardHides(this.whiteout, x, y, t.x, t.y, r)) return false; // nor through a squall (iteration 54)
    return this.lineClear(t.x, t.y, x, y);
  }

  /** Can the Veilleur see this tank in its light? */
  lit(t: Tank, o: Tank): boolean {
    if (!o.alive || o.team === t.team || under(o)) return false;
    if (this.inTunnel(o)) return false;
    return this.inBeam(t, o.x, o.y, o.r);
  }

  /**
   * The Veilleur: its beam sweeps round and round until a foe shows up in the light (or a foe's shell flies through
   * it: it swings round toward the shooter). Then the alarm rings, the beam turns red and follows that foe; after
   * WATCH_LOCK seconds a rocket flies straight down the beam whenever the foe is still lit. At night, whoever is lit is
   * given away to every enemy. Out of the light for WATCH_LOSE seconds, the foe is let go.
   */
  updateWatch(t: Tank) {
    const w = t.watch!;
    w.flipT -= DT;
    let foe = w.foe ? this.tankById(w.foe) : undefined;
    if (foe && (!foe.alive || under(foe))) { foe = undefined; w.foe = 0; }
    if (!foe) {
      // sweeping: the first foe in the light is caught
      for (const o of this.tanks) if (this.lit(t, o)) { foe = o; break; }
      // a foe's shell flying through the light: it swings round to the shooter
      if (!foe) for (const b of this.bullets) {
        if (b.dead) continue;
        const o = this.tankById(b.owner);
        if (!o || !o.alive || o.team === t.team || under(o)) continue;
        if (this.inBeam(t, b.x, b.y, BULLET_R)) { foe = o; break; }
      }
      if (foe) {
        w.foe = foe.id;
        w.lock = WATCH_LOCK;
        w.lost = 0;
        this.events.push(['spot', r2(foe.x), r2(foe.y), t.id, foe.id]);
      } else {
        if (w.flipT <= 0) {
          w.flipT = WATCH_FLIP[0] + Math.random() * (WATCH_FLIP[1] - WATCH_FLIP[0]);
          if (Math.random() < 0.5) w.dir = -w.dir;
        }
        t.turret += w.dir * WATCH_SWEEP * DT;
        if (t.turret > Math.PI) t.turret -= Math.PI * 2;
        else if (t.turret < -Math.PI) t.turret += Math.PI * 2;
        t.alert = false;
        return;
      }
    }
    t.alert = true;
    const lit = this.lit(t, foe);
    w.lost = lit ? 0 : w.lost + DT;
    if (w.lost > WATCH_LOSE) {
      // lost it: back to sweeping, the way it was last turning
      w.dir = angDiff(t.turret, Math.atan2(foe.y - t.y, foe.x - t.x)) >= 0 ? 1 : -1;
      w.foe = 0;
      t.alert = false;
      return;
    }
    t.turret = rotateToward(t.turret, Math.atan2(foe.y - t.y, foe.x - t.x), WATCH_TRACK * DT);
    if (lit && this.night) foe.reveal = Math.max(foe.reveal, WATCH_REVEAL); // the whole table knows where it is
    if (w.lock > 0) { w.lock -= DT; return; }
    if (!lit || t.fireCd > 0 || this.ownBullets(t) >= t.spec.maxBullets) return;
    if (Math.abs(angDiff(t.turret, Math.atan2(foe.y - t.y, foe.x - t.x))) > 0.12) return;
    const res = this.traceShot(t, t.turret, 0);
    if (res.hit && res.hit.team === t.team) return; // never through a friend
    this.tryFire(t);
  }

  /** Where the Mortier would land its next cannonball (undefined: no foe in range, or only next to its friends). */
  mortarSpot(t: Tank): Pt | undefined {
    const foes = this.tanks.filter((o) => {
      if (!o.alive || o.team === t.team || under(o) || !this.canSee(t, o)) return false;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      return d >= MORTAR_MIN && d <= MORTAR_MAX;
    });
    if (!foes.length) return undefined;
    const f = foes[Math.floor(Math.random() * foes.length)];
    for (let tries = 0; tries < 8; tries++) {
      // half the time it aims where the foe is heading (along its hull), the rest of the time right at it
      const lead = tries < 4 && Math.random() < 0.5 ? MORTAR_LEAD * Math.random() : 0;
      const a = Math.random() * Math.PI * 2, off = Math.random() * MORTAR_SPREAD * (tries < 4 ? 1 : 1.8);
      const x = r2(Math.max(0.6, Math.min(W - 0.6, f.x + Math.cos(f.body) * lead + Math.cos(a) * off)));
      const y = r2(Math.max(0.6, Math.min(H - 0.6, f.y + Math.sin(f.body) * lead + Math.sin(a) * off)));
      if (Math.hypot(x - t.x, y - t.y) < MORTAR_MIN - 0.4) continue;
      if (this.tanks.some((o) => o.alive && o.team === t.team && Math.hypot(o.x - x, o.y - y) < MORTAR_BLAST + o.r + 0.6)) continue;
      return { x, y };
    }
    return undefined;
  }

  /** Lob a cannonball from the Mortier's barrel to (x, y). */
  lob(t: Tank, x: number, y: number, base = MORTAR_FLIGHT): Lob {
    const d = Math.hypot(x - t.x, y - t.y);
    const dur = r2(base + MORTAR_FLIGHT_PER * d);
    const lb: Lob = { id: this.nextId++, owner: t.id, team: t.team, x0: r2(t.x), y0: r2(t.y), x1: x, y1: y, t: 0, dur };
    this.lobs.push(lb);
    t.turret = Math.atan2(y - t.y, x - t.x);
    t.reveal = NIGHT_REVEAL; // the thump of the barrel gives it away at night
    this.events.push(['lob', lb.x0, lb.y0, x, y, dur, t.id]);
    return lb;
  }

  stepLobs(dt: number) {
    if (this.bullets.length) this.shootLobs();
    for (const lb of this.lobs) {
      if (lb.shot) continue;
      lb.t += dt;
      if (lb.foe) { // « L’Artificier » (iteration 71): the firecracker's landing spot drifts after its foe
        const f = this.tankById(lb.foe);
        if (f && f.alive && !under(f)) {
          const dx = f.x - lb.x1, dy = f.y - lb.y1, d = Math.hypot(dx, dy), k = Math.min(d, ART_HOME * dt);
          if (d > 0.01) { lb.x1 = r2(lb.x1 + (dx / d) * k); lb.y1 = r2(lb.y1 + (dy / d) * k); }
        }
      }
      if (lb.t >= lb.dur) { if (lb.cracker) this.crackerLand(lb); else this.land(lb); }
    }
    this.lobs = this.lobs.filter((lb) => lb.t < lb.dur && !lb.shot);
  }

  /**
   * « Le ball-trap » (iteration 96): a foe's shell that passes under a cannonball in the last part of its fall bursts
   * it in the air (harmless: no blast on the floor), and the shell is spent. Not a firecracker, not a yo-yo, a net or a
   * bowling ball, nor a mirage's starry shell.
   */
  shootLobs() {
    let hit = false;
    for (const lb of this.lobs) {
      if (lb.cracker || lb.shot || lb.t < LOB_LOW * lb.dur) continue;
      const [lx, ly] = lobFloor(lb);
      for (const b of this.bullets) {
        if (b.dead || b.mirage || b.net || b.bowl || b.yoyo || b.owner === lb.owner) continue;
        if ((b.x - lx) ** 2 + (b.y - ly) ** 2 > LOB_HIT * LOB_HIT) continue;
        const by = this.tankById(b.owner);
        if (by && by.team === lb.team) continue; // a friend's cannonball: let it fly
        b.dead = true;
        lb.shot = true;
        hit = true;
        this.flaks++;
        const u = lb.t / lb.dur;
        this.events.push(['lobhit', r2(lx), r2(ly), b.owner, r2(lobHeight(u, Math.hypot(lb.x1 - lb.x0, lb.y1 - lb.y0))), lb.owner]);
        if (by) this.onFlak?.(by);
        break;
      }
    }
    if (hit) this.bullets = this.bullets.filter((b) => !b.dead);
  }

  /**
   * The shot an AI-driven player takes at a cannonball of a foe about to fall on itself or a friend (the nearest landing
   * first), with nothing in the way (undefined: none to shoot, or a weapon that cannot: cannonballs, yo-yo, boomerang).
   */
  flakShot(t: Tank): { aim: number; ready: boolean } | undefined {
    if (t.weapon === 'obusier' || t.weapon === 'boomerang' || t.weapon === 'tromblon' || t.weapon === 'bulles' || t.weapon === 'avion' || t.weapon === 'balle' || t.roo || yoyoGun(t) || t.spec.skill === 0) return undefined;
    const tip = t.r + 0.22, sp = t.spec.rocket ? ROCKET_SPEED : BULLET_SPEED;
    let best: { aim: number; ready: boolean } | undefined, bt = Infinity;
    for (const lb of this.lobs) {
      if (lb.cracker || lb.shot || lb.team === t.team || lb.dur - lb.t >= bt) continue;
      if (!this.tanks.some((o) => o.alive && o.team === t.team && Math.hypot(o.x - lb.x1, o.y - lb.y1) < MORTAR_BLAST + o.r + FLAK_GUARD)) continue;
      if (Math.hypot(lb.x1 - t.x, lb.y1 - t.y) > FLAK_REACH) continue;
      const f = flakAim(t.x, t.y, tip, sp, lb);
      if (!f) continue;
      const [bx, by] = lobFloor(lb, lb.dur * LOB_LOW > lb.t ? lb.dur * LOB_LOW - lb.t : 0);
      const d = Math.hypot(bx - t.x, by - t.y);
      const res = this.traceShot(t, f.aim, 0);
      if (res.len + t.r + 0.4 < d - LOB_HIT) continue; // a wall (or a tank) in the way
      if (res.hit && res.hit.team === t.team && Math.hypot(res.hit.x - t.x, res.hit.y - t.y) < d + 2) continue; // never through a friend
      best = f; bt = lb.dur - lb.t;
    }
    return best;
  }

  /**
   * A cannonball lands: tanks in reach are destroyed (a tunnel's roof shelters them), shells are swept away, mines go
   * off, cork is blown up and bridges fall. The blast belongs to the Mortier, even if it was destroyed meanwhile.
   */
  land(lb: Lob) {
    const { x1: x, y1: y } = lb;
    const R = MORTAR_BLAST;
    this.events.push(['land', x, y, lb.owner]);
    const owner = this.tankById(lb.owner);
    for (const t of this.tanks) {
      if (t.alive && !this.inTunnel(t) && Math.hypot(t.x - x, t.y - y) < R + t.r * 0.4) this.killTank(t, owner, KO_LOB);
    }
    for (const b of this.bullets) if (!b.dead && Math.hypot(b.x - x, b.y - y) < R) b.dead = true;
    for (const m of this.mines) {
      if (!m.dead && Math.hypot(m.x - x, m.y - y) < R + 0.3 && (m.fuse < 0 || m.fuse > 0.12)) m.fuse = 0.12;
    }
    if (this.frost.size) this.meltFrost(x, y, R);
    if (this.snowy) this.clearSnow(x, y, R);
    if (this.clouds.length) this.blowFlour(x, y, R);
    if (this.dominos) this.blastDominos(x, y, R, lb.owner); // « Les dominos » (iteration 79)
    if (this.hedges) this.blastHedges(x, y, R); // « Les haies » (iteration 85)
    if (this.kegs) this.blastKegs(x, y, R, lb.owner); // « Les tonneaux » (iteration 118)
    for (let cy = Math.floor(y - 2); cy <= Math.floor(y + 2); cy++) {
      for (let cx = Math.floor(x - 2); cx <= Math.floor(x + 2); cx++) {
        if (!isFragile(tileAt(this.tiles, cx, cy))) continue; // cork, and snowmen (iteration 53)
        if (Math.hypot(cx + 0.5 - x, cy + 0.5 - y) < R + 0.35) {
          this.tiles[cy * W + cx] = Tile.Empty;
          this.events.push(['block', cx, cy]);
        }
      }
    }
    this.collapseBridges(x, y, R, owner);
  }

  // -------------------------------------------------------------- the Bombardier (iteration 35)

  /** The foe the Bombardier shells next: one it can make out, preferably far enough for its barrel (else any of them). */
  barrageFoe(t: Tank): Tank | undefined {
    const foes = this.tanks.filter((o) => o.alive && o.team !== t.team && !under(o) && !o.chill && this.canSee(t, o));
    if (!foes.length) return undefined;
    const far = foes.filter((o) => Math.hypot(o.x - t.x, o.y - t.y) >= MORTAR_MIN);
    const pool = far.length ? far : foes;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  /**
   * The Bombardier's barrage (iteration 35): a row of cannonballs across the line from the boss to its foe, centred on
   * the foe (where it is now if it stayed near the spot aimed at, else on that spot), landing one after the other from
   * one end to the other (a wall of blasts that sweeps sideways: step toward the boss or back, don't run along the row). Enraged, the row is
   * longer and a second one falls behind it. Never right on itself or on its friends. Returns the cannonballs thrown.
   */
  barrage(t: Tank): number {
    const bs = t.boss!;
    const rage = bs.rage ? 1 : 0;
    const f = this.tanks.find((o) => o.alive && o.team !== t.team && !under(o) && Math.hypot(o.x - bs.tx, o.y - bs.ty) < 1.6);
    const cx = f ? f.x : bs.tx, cy = f ? f.y : bs.ty; // it follows its foe a little while it charges
    const a = Math.atan2(cy - t.y, cx - t.x);
    const ax = -Math.sin(a), ay = Math.cos(a); // across the line of fire
    const n = BOMBARD_ROW[rage];
    const dir = Math.random() < 0.5 ? 1 : -1; // which end the sweep starts from
    let thrown = 0;
    const rows = rage ? 2 : 1;
    for (let row = 0; row < rows; row++) {
      const bx = cx + Math.cos(a) * BOMBARD_BEHIND * row, by = cy + Math.sin(a) * BOMBARD_BEHIND * row;
      for (let i = 0; i < n; i++) {
        const k = (i - (n - 1) / 2) * dir;
        const x = r2(Math.max(0.6, Math.min(W - 0.6, bx + ax * k * BOMBARD_GAP)));
        const y = r2(Math.max(0.6, Math.min(H - 0.6, by + ay * k * BOMBARD_GAP)));
        if (this.tanks.some((o) => o.alive && o.team === t.team && Math.hypot(o.x - x, o.y - y) < MORTAR_BLAST + o.r + 0.5)) continue;
        if (this.lobs.some((l) => Math.hypot(l.x1 - x, l.y1 - y) < 0.5)) continue;
        this.lob(t, x, y, BOMBARD_FLIGHT + i * BOMBARD_STEP + row * BOMBARD_LATER);
        thrown++;
      }
    }
    t.turret = a;
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
    return thrown;
  }

  /** Cannonballs in the air for the snapshot: [id, x0, y0, x1, y1, seconds in the air, flight time]. */
  netLobs(): number[][] | undefined {
    if (!this.lobs.length) return undefined;
    return this.lobs.map((lb) => (lb.cracker ? [lb.id, lb.x0, lb.y0, lb.x1, lb.y1, r2(lb.t), lb.dur, 1] : lb.gun ? [lb.id, lb.x0, lb.y0, lb.x1, lb.y1, r2(lb.t), lb.dur, LOB_GUN, lb.owner] : [lb.id, lb.x0, lb.y0, lb.x1, lb.y1, r2(lb.t), lb.dur])); // 9th (iteration 95): « L’Obusier », LOB_GUN and its tank // 8th (iteration 71): 1 for a firecracker of the Artificier
  }

  // -------------------------------------------------------------- « Le Meunier » (iteration 64)

  /**
   * Every few seconds the Meunier looks for a friend of its (or itself) within FLOUR_REACH that a foe has in plain view,
   * the most threatened first, holds its sack up for FLOUR_WARN (still tracking that friend), then throws it there.
   */
  updateMiller(t: Tank) {
    const st = t.flour!;
    if (st.warn > 0) {
      st.warn -= DT;
      const a = this.tankById(st.ally);
      if (a && a.alive && Math.hypot(a.x - t.x, a.y - t.y) <= FLOUR_REACH) { st.x = a.x; st.y = a.y; }
      if (Math.hypot(st.x - t.x, st.y - t.y) > 0.3) t.turret = rotateToward(t.turret, Math.atan2(st.y - t.y, st.x - t.x), 6 * DT);
      if (st.warn <= 0) this.throwSack(t, st.x, st.y);
      return;
    }
    st.t -= DT;
    if (st.t > 0) return;
    st.t = 0.5; // nobody to cover right now: look again shortly
    const a = this.flourFriend(t);
    if (!a) return;
    st.ally = a.id; st.x = a.x; st.y = a.y;
    st.warn = FLOUR_WARN;
    const [lo, hi] = FLOUR_EVERY;
    st.t = lo + Math.random() * (hi - lo);
    if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; }
  }

  /** The friend the Meunier would cover next: in reach, not hidden yet, seen by a foe in a clear line (the nearest foe counts most). */
  flourFriend(t: Tank): Tank | undefined {
    let best: Tank | undefined, bs = Infinity;
    for (const a of this.tanks) {
      if (!a.alive || a.team !== t.team || under(a)) continue;
      const d = Math.hypot(a.x - t.x, a.y - t.y);
      if (d > FLOUR_REACH) continue;
      if (this.clouds.length && fogDensity(this.clouds, a.x, a.y) >= 0.6) continue; // hidden already
      if (this.sacks.some((s) => Math.hypot(s.x1 - a.x, s.y1 - a.y) < 1.5)) continue; // a sack is on its way
      let fd = Infinity;
      for (const o of this.tanks) {
        if (!o.alive || o.team === t.team || under(o)) continue;
        const od = Math.hypot(o.x - a.x, o.y - a.y);
        if (od > 13 || od >= fd) continue;
        if (!this.canSee(o, a) || !this.lineClear(o.x, o.y, a.x, a.y)) continue;
        fd = od;
      }
      if (fd === Infinity) continue;
      const score = fd + d * 0.3;
      if (score < bs) { bs = score; best = a; }
    }
    return best;
  }

  /** Throw a sack of flour from the Meunier to (x, y). */
  throwSack(t: Tank, x: number, y: number): FlourSack {
    x = r2(Math.max(0.6, Math.min(W - 0.6, x)));
    y = r2(Math.max(0.6, Math.min(H - 0.6, y)));
    const dur = sackFlight(Math.hypot(x - t.x, y - t.y));
    const s: FlourSack = { id: this.nextId++, owner: t.id, x0: r2(t.x), y0: r2(t.y), x1: x, y1: y, t: 0, dur };
    this.sacks.push(s);
    this.events.push(['sack', s.x0, s.y0, x, y, dur, t.id]);
    return s;
  }

  /** Sacks fly and burst, clouds drift with the wind and thin out. */
  stepFlour(dt: number) {
    if (this.sacks.length && this.bullets.length) this.shootSacks();
    for (const s of this.sacks) {
      s.t += dt;
      if (s.t >= s.dur) this.burstSack(s.x1, s.y1);
    }
    if (this.sacks.length) this.sacks = this.sacks.filter((s) => s.t < s.dur);
    const wx = this.wind !== undefined ? this.gust[0] * FLOUR_DRIFT * dt : 0, wy = this.wind !== undefined ? this.gust[1] * FLOUR_DRIFT * dt : 0;
    for (const c of this.clouds) {
      c.life -= dt;
      c.x = Math.max(0.4, Math.min(W - 0.4, c.x + wx));
      c.y = Math.max(0.4, Math.min(H - 0.4, c.y + wy));
      c.r = cloudRadius(c.life);
    }
    if (this.clouds.some((c) => c.life <= 0)) this.clouds = this.clouds.filter((c) => c.life > 0);
  }

  /**
   * « Le Grand Moulin » (iteration 65): a shell that meets a sack in the air bursts it on the spot (the shell is spent),
   * and the cloud hangs there instead of over the friend it was meant for. Not the thrower's own shells.
   */
  shootSacks() {
    let hit = false;
    for (const s of this.sacks) {
      if (s.t < SACK_SAFE || s.t >= s.dur) continue;
      const [sx, sy] = sackAt(s);
      for (const b of this.bullets) {
        if (b.dead || b.mirage || b.owner === s.owner) continue;
        if ((b.x - sx) ** 2 + (b.y - sy) ** 2 > SACK_HIT * SACK_HIT) continue;
        b.dead = true;
        s.x1 = r2(sx); s.y1 = r2(sy);
        s.t = s.dur; // it bursts right there, this tick
        this.events.push(['sackhit', s.x1, s.y1, b.owner]);
        hit = true;
        break;
      }
    }
    if (hit) this.bullets = this.bullets.filter((b) => !b.dead);
  }

  /** A sack bursts into a cloud of flour (the oldest cloud goes when there are too many). */
  burstSack(x: number, y: number): FlourCloud {
    const c: FlourCloud = { x, y, r: FLOUR_R, life: FLOUR_LIFE };
    this.clouds.push(c);
    if (this.clouds.length > FLOUR_CAP) this.clouds.shift();
    this.events.push(['flour', x, y, 0]);
    return c;
  }

  /** A blast (mine, cannonball, lightning) blows away the clouds it reaches: they vanish in a puff. */
  blowFlour(x: number, y: number, R: number) {
    for (const c of this.clouds) {
      if (c.life <= FLOUR_BLOWN || Math.hypot(c.x - x, c.y - y) > R + c.r * 0.6) continue;
      c.life = FLOUR_BLOWN;
      c.r = cloudRadius(c.life);
      this.events.push(['flour', r2(c.x), r2(c.y), 1]);
    }
  }

  /** The clouds for the snapshot, flat [x, y, radius…] (undefined without any: older tabs never see the field). */
  netClouds(): number[] | undefined {
    if (!this.clouds.length) return undefined;
    const out: number[] = [];
    for (const c of this.clouds) out.push(r2(c.x), r2(c.y), r2(c.r));
    return out;
  }

  /** The sacks in the air for the snapshot, flat [id, x0, y0, x1, y1, seconds in the air, flight time…]. */
  netSacks(): number[] | undefined {
    if (!this.sacks.length) return undefined;
    const out: number[] = [];
    for (const s of this.sacks) out.push(s.id, s.x0, s.y0, s.x1, s.y1, r2(s.t), s.dur);
    return out;
  }

  // -------------------------------------------------------------- the Aimant (iteration 27)

  /** Its field goes on and off in turn; when it goes off, every shell it caught flies back in a fan. */
  updateMagnet(t: Tank) {
    const m = t.mag!;
    m.t -= DT;
    if (m.t > 0) return;
    if (!m.on) { m.on = true; m.t = MAGNET_ON; return; }
    m.on = false;
    m.t = MAGNET_OFF;
    if (m.held > 0) this.unload(t);
  }

  /** The Aimant throws back the shells it holds, in a fan centred on its nearest foe (or where its turret points). */
  unload(t: Tank): number {
    const m = t.mag!;
    const n = m.held;
    m.held = 0;
    if (n <= 0) return 0;
    const foe = this.nearestFoe(t);
    const aim = foe ? Math.atan2(foe.y - t.y, foe.x - t.x) : t.turret;
    t.turret = aim;
    const half = Math.min(MAGNET_FAN_MAX, MAGNET_FAN_STEP * (n - 1));
    const volley = this.nextId;
    const tip = t.r + 0.22;
    let fired = 0;
    for (let i = 0; i < n; i++) {
      const a = aim + (n > 1 ? -half + (2 * half * i) / (n - 1) : 0);
      const dx = Math.cos(a), dy = Math.sin(a);
      const x = t.x + dx * tip, y = t.y + dy * tip;
      if (bulletBlocked(this.tiles, x, y, BULLET_R)) continue;
      this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * BULLET_SPEED, vy: dy * BULLET_SPEED, bounces: 1, rocket: false, dead: false, volley });
      fired++;
    }
    t.reveal = NIGHT_REVEAL;
    this.events.push(['unload', r2(t.x), r2(t.y), t.id, fired]);
    return fired;
  }

  /** The Aimant's field turns the shells around it toward it (never its own shells): the closer, the faster they turn. */
  magnetPull(dt: number) {
    for (const t of this.tanks) {
      if (!t.alive || !t.mag?.on) continue;
      const [p0, p1] = MAGNET_PULL;
      for (const b of this.bullets) {
        if (b.dead || b.owner === t.id || b.yoyo || b.jug === JUG_UP) continue; // a yo-yo is on its string (iteration 80), a juggled ball in its juggler's hands (iteration 128)
        const dx = t.x - b.x, dy = t.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > MAGNET_R * MAGNET_R) continue;
        const d = Math.sqrt(d2);
        const turn = (p0 + (p1 - p0) * (1 - d / MAGNET_R)) * dt;
        const sp = Math.hypot(b.vx, b.vy);
        const a = rotateToward(Math.atan2(b.vy, b.vx), Math.atan2(dy, dx), turn);
        b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp;
      }
    }
  }

  /**
   * « L’Aimant de poche » (iteration 104): the field of a tank with the « Aimant » bonus turns the shells of its foes
   * away from it, the closer the harder (a shell fired point-blank still gets through). Each shell bent is announced once.
   */
  repelShells(dt: number) {
    const [p0, p1] = REPEL_TURN;
    for (const t of this.tanks) {
      if (!t.alive || !t.buffs.magnet || under(t)) continue;
      for (const b of this.bullets) {
        if (b.dead || b.owner === t.id || !repellable(b) || b.jug === JUG_UP) continue;
        const o = this.tanks.find((k) => k.id === b.owner);
        if (o && o.team === t.team) continue; // a teammate's shell flies on (in a free-for-all, every tank has its own team)
        const dx = b.x - t.x, dy = b.y - t.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > REPEL_R * REPEL_R) continue;
        const d = Math.sqrt(d2);
        const away = Math.atan2(dy, dx), cur = Math.atan2(b.vy, b.vx);
        if (Math.abs(angDiff(cur, away)) < 0.05) continue; // already flying straight away
        const a = rotateToward(cur, away, (p0 + (p1 - p0) * (1 - d / REPEL_R)) * dt);
        const sp = Math.hypot(b.vx, b.vy);
        b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp;
        if (!b.repelled && Math.abs(angDiff(cur, away)) > Math.PI / 2) { // it was coming this way: « Dévié ! »
          b.repelled = true;
          this.repels++;
          this.onRepel?.(t);
          this.events.push(['repel', r2(b.x), r2(b.y), t.id]);
        }
      }
    }
  }

  /** A plain shell from tank t toward ang, whatever its kind (the demo's crossfire on a magnet, iteration 104). */
  plainShell(t: Tank, ang: number): boolean {
    const dx = Math.cos(ang), dy = Math.sin(ang), x = t.x + dx * (t.r + 0.2), y = t.y + dy * (t.r + 0.2);
    if (bulletBlocked(this.tiles, x, y, BULLET_R)) return false;
    this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * BULLET_SPEED, vy: dy * BULLET_SPEED, bounces: 1, rocket: false, dead: false });
    t.turret = ang;
    this.events.push(['shot', r2(x), r2(y), r2(ang), 0, t.id]);
    return true;
  }

  /** « L’Aimant de poche » (iteration 104): the crates around a tank with the « Aimant » bonus slide to it across the floor. */
  pullCrates(c: Bonus, dt: number) {
    let best: Tank | undefined, bd = CRATE_PULL_R * CRATE_PULL_R;
    for (const t of this.tanks) {
      if (!t.alive || !t.buffs.magnet || under(t)) continue;
      const d2 = (t.x - c.x) ** 2 + (t.y - c.y) ** 2;
      if (d2 < bd) { bd = d2; best = t; }
    }
    if (!best) return;
    const d = Math.sqrt(bd);
    if (d < 0.05) return;
    const step = Math.min(d, CRATE_PULL_SPEED * dt);
    [c.x, c.y] = moveCircle(this.tiles, c.x, c.y, ((best.x - c.x) / d) * step, ((best.y - c.y) / d) * step, BONUS_R);
  }

  /** Best free cell for a cover block between the Maçon and a foe (-1 when none fits). */
  masonSpot(t: Tank, foe: Pt): number {
    let ux = foe.x - t.x, uy = foe.y - t.y;
    const ud = Math.hypot(ux, uy);
    if (ud < 1.6) return -1; // too close: no time for masonry
    ux /= ud; uy /= ud;
    const cand: [number, number][] = [];
    const R = Math.ceil(MASON_REACH);
    for (let cy = Math.floor(t.y) - R; cy <= Math.floor(t.y) + R; cy++) {
      for (let cx = Math.floor(t.x) - R; cx <= Math.floor(t.x) + R; cx++) {
        if (cx < 0 || cy < 0 || cx >= W || cy >= H || this.tiles[cy * W + cx] !== Tile.Empty) continue;
        const px = cx + 0.5 - t.x, py = cy + 0.5 - t.y;
        const along = px * ux + py * uy, perp = Math.abs(px * uy - py * ux);
        if (along < 0.7 || along > MASON_REACH || along > ud - 1.2 || perp > 1.6) continue;
        cand.push([cy * W + cx, -perp * 1.4 - Math.abs(along - 1.4) + Math.random() * 0.35]);
      }
    }
    cand.sort((p, q) => q[1] - p[1]);
    for (let i = 0; i < cand.length && i < 8; i++) if (this.canBuild(cand[i][0])) return cand[i][0];
    return -1;
  }

  /** A cell can take a block if nothing stands on it and closing it does not cut the table in two. */
  canBuild(cell: number): boolean {
    const cx = cell % W, cy = (cell / W) | 0;
    for (const o of this.tanks) {
      if (!o.alive || under(o)) continue;
      const nx = Math.max(cx, Math.min(cx + 1, o.x)), ny = Math.max(cy, Math.min(cy + 1, o.y));
      const rr = o.r + 0.2;
      if ((nx - o.x) ** 2 + (ny - o.y) ** 2 < rr * rr) return false;
    }
    const near = (x: number, y: number, d: number) => Math.abs(x - cx - 0.5) < d && Math.abs(y - cy - 0.5) < d;
    for (const b of this.bullets) if (!b.dead && near(b.x, b.y, 0.75)) return false;
    for (const m of this.mines) if (!m.dead && near(m.x, m.y, 0.9)) return false;
    for (const c of this.bonuses) if (!c.dead && near(c.x, c.y, 0.95)) return false;
    for (const bo of this.bolts) if (near(bo.x, bo.y, 0.6)) return false;
    // every open neighbour must still reach every other one once the cell is closed
    const open = (i: number) => this.tiles[i] === Tile.Empty || this.tiles[i] === Tile.Ramp || this.tiles[i] === Tile.Bridge || isPortal(this.tiles[i]) || isTunnel(this.tiles[i]);
    const nb: number[] = [];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = cx + dx, y = cy + dy;
      if (x >= 0 && y >= 0 && x < W && y < H && open(y * W + x)) nb.push(y * W + x);
    }
    if (nb.length <= 1) return nb.length === 1;
    const seen = new Uint8Array(W * H);
    seen[cell] = 1;
    seen[nb[0]] = 1;
    const q = [nb[0]];
    let found = 1;
    for (let qi = 0; qi < q.length && found < nb.length; qi++) {
      const c = q[qi], x = c % W, y = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const n = ny * W + nx;
        if (seen[n] || !open(n)) continue;
        seen[n] = 1;
        if (nb.includes(n)) found++;
        q.push(n);
      }
    }
    return found === nb.length;
  }

  applyInput(t: Tank, inp: Input) {
    let mx = inp.mx, my = inp.my;
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    this.driveTank(t, mx, my, DT);
    if (Number.isFinite(inp.a)) t.turret = inp.a;
    if (inp.d !== undefined && Number.isFinite(inp.d)) t.aimD = inp.d; // « Le Boomerang » (iteration 89): where the mouse points
    if (inp.f) this.tryFire(t);
    if (inp.m) this.tryMine(t);
  }

  driveTank(t: Tank, mx: number, my: number, dt: number) {
    const px = t.x, py = t.y;
    const speed = this.speedOf(t) * (this.sand || this.snowy || this.quick ? floorSpeed(this.belts, t.x, t.y) : 1); // sand slows everyone down (iteration 36), deep snow too (iteration 42)
    if (t.skate) { // « La Patineuse » (iteration 97): it glides everywhere, as on the ice (a little more grip)
      if (t.slid) return;
      t.slid = true;
      let len = Math.hypot(mx, my);
      if (len > 1) { mx /= len; my /= len; len = 1; }
      if (len >= 0.05) t.body = turnBody(t.body, mx, my, dt);
      const want = len < 0.05 ? 0 : speed;
      [t.x, t.y, t.vx, t.vy] = glideStep(this.tiles, t.x, t.y, t.vx, t.vy, mx * want, my * want, dt, t.r, SKATE_GRIP);
    } else if (this.ice && t.kind !== 'frost') { // the Givré skates on its own frost without sliding (iteration 31)
      if (t.slid) return; // one step per tick on the ice: momentum is integrated once
      t.slid = true;
      [t.x, t.y, t.body, t.vx, t.vy] = slideDrive(this.tiles, this.belts, t.x, t.y, t.body, t.vx, t.vy, mx, my, speed, dt, t.r);
    } else [t.x, t.y, t.body] = driveStep(this.tiles, t.x, t.y, t.body, mx, my, speed, dt, t.r);
    if ((t.x - px) ** 2 + (t.y - py) ** 2 > 1) {
      // went through a portal
      this.events.push(['warp', r2(px), r2(py), r2(t.x), r2(t.y), t.id]);
      if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; t.ai.goal = undefined; }
    }
  }

  /** A conveyor belt under the tank carries it along (iteration 16). */
  rideBelt(t: Tank) {
    if (!this.belts.length || !t.alive) return;
    const px = t.x, py = t.y;
    [t.x, t.y] = beltStep(this.tiles, this.belts, t.x, t.y, t.r, DT);
    if ((t.x - px) ** 2 + (t.y - py) ** 2 > 1) {
      this.events.push(['warp', r2(px), r2(py), r2(t.x), r2(t.y), t.id]);
      if (t.ai) { t.ai.path = []; t.ai.dodgeT = 0; t.ai.goal = undefined; }
    }
  }

  ownBullets(t: Tank) {
    let n = 0;
    for (const b of this.bullets) if (b.owner === t.id && !b.dead && !b.mirage && b.jug !== JUG_UP) n++; // « Le Jongleur » (iteration 128): its juggled balls are not in flight
    return n;
  }
  ownMines(t: Tank) {
    let n = 0;
    for (const m of this.mines) if (m.owner === t.id && !m.dead) n++;
    return n;
  }

  tryFire(t: Tank): boolean {
    const ok = this.fireNow(t);
    if (ok && t.kind === 'player') this.parrotsHear(t); // « Le Perroquet » (iteration 119): a copycat may be listening
    return ok;
  }

  // -------------------------------------------------------------- « Le Plieur » (iteration 122)

  /** Planes folded by Plieurs, the tanks they blew up, the ones shot down, crumpled on a wall or landed, folds cut short: the tests read them. */
  foldsLaunched = 0;
  foldKills = 0;
  foldsDown = 0;
  foldsCrumpled = 0;
  foldsLanded = 0;
  foldsCut = 0;

  /** Its orange planes still in the air. */
  foldsInFlight(t: Tank) {
    let n = 0;
    for (const b of this.bullets) if (b.fold && b.owner === t.id && !b.dead) n++;
    return n;
  }

  /** The nearest foe a Plieur at (x, y) may fold a plane for (within FOLD_SIGHT, seen at night; no clear line needed). */
  foldPrey(t: Tank, x = t.x, y = t.y, reach = FOLD_SIGHT): Tank | undefined {
    let best: Tank | undefined, bd = reach;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || o.kind === 'fort' || o.kind === 'turret' || this.inTunnel(o)) continue;
      if (this.night && !this.canSee(t, o)) continue;
      const d = Math.hypot(o.x - x, o.y - y);
      if (d < bd) { bd = d; best = o; }
    }
    return best;
  }

  /**
   * The Plieur, once a tick. Its timer runs down; once it is out and fewer than FOLD_MAX of its planes fly, the nearest
   * foe within FOLD_SIGHT makes it fold one (FOLD_WARN seconds holding still, its cannon swinging toward that foe:
   * returns true), then it launches it at that foe (see launchFold).
   */
  updateFold(t: Tank): boolean {
    const f = t.fold!;
    if (f.warn > 0) {
      t.vx = t.vy = 0;
      const foe = this.tankById(f.foe);
      if (foe?.alive) f.ang = Math.atan2(foe.y - t.y, foe.x - t.x);
      t.turret = rotateToward(t.turret, f.ang, Math.max(5, t.spec.turretSpeed) * DT);
      f.warn -= DT;
      if (f.warn > 0) return true;
      f.warn = 0;
      this.launchFold(t, foe?.alive ? foe : this.foldPrey(t));
      return true;
    }
    if (f.t > 0) { f.t -= DT; return false; }
    if (this.inTunnel(t) || t.chill !== undefined || this.foldsInFlight(t) >= FOLD_MAX) { f.t = 0.3; return false; }
    const best = this.foldPrey(t);
    if (!best) { f.t = 0.3; return false; } // nobody within reach: look again in a moment
    f.warn = FOLD_WARN;
    f.foe = best.id;
    f.ang = Math.atan2(best.y - t.y, best.x - t.x);
    t.vx = t.vy = 0;
    if (t.ai) { t.ai.path = []; t.ai.pathT = 0; }
    this.events.push(['fold', r2(t.x), r2(t.y), t.id, FOLD_START, r2(f.ang), best.id]);
    return true;
  }

  /** The Plieur launches the plane it folded, off its ramp, at its prey (straight on, when nobody is left to chase). */
  launchFold(t: Tank, prey: Tank | undefined): boolean {
    const f = t.fold!;
    f.t = FOLD_EVERY * (0.85 + Math.random() * 0.3);
    const ang = t.turret;
    const dx = Math.cos(ang), dy = Math.sin(ang);
    const tip = t.r + 0.22;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    t.reveal = NIGHT_REVEAL;
    this.events.push(['shot', r2(x), r2(y), r2(ang), SHELL_PLANE, t.id]);
    if (bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R) || bulletBlocked(this.tiles, x, y, BULLET_R)) {
      this.foldsCrumpled++;
      this.events.push(['plane', r2(x), r2(y), t.id, 1]);
      return false;
    }
    this.foldsLaunched++;
    this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * FOLD_SPEED, vy: dy * FOLD_SPEED, bounces: 0, rocket: false, dead: false, plane: 0, fold: true, prey: prey?.id });
    this.events.push(['fold', r2(t.x), r2(t.y), t.id, FOLD_LAUNCH, r2(ang), prey?.id ?? 0]);
    return true;
  }

  /** One step of an orange plane: it turns toward its prey wherever it is (walls or not), a new one if its prey is gone. True: it landed. */
  foldStep(b: Bullet, dt: number): boolean {
    if (b.plane! >= FOLD_LIFE) {
      b.dead = true;
      this.foldsLanded++;
      this.events.push(['plane', r2(b.x), r2(b.y), b.owner, 0]);
      return true;
    }
    let prey = b.prey ? this.tankById(b.prey) : undefined;
    if (!prey || !prey.alive || under(prey) || this.inTunnel(prey)) {
      const o = this.tankById(b.owner);
      prey = o ? this.foldPrey(o, b.x, b.y, FOLD_SIGHT) : undefined;
      b.prey = prey?.id;
      if (!prey) return false; // nobody to chase: straight on
    }
    const rot = Math.max(-FOLD_TURN * dt, Math.min(FOLD_TURN * dt, angDiff(Math.atan2(b.vy, b.vx), Math.atan2(prey.y - b.y, prey.x - b.x))));
    if (rot) {
      const c = Math.cos(rot), s = Math.sin(rot);
      const vx = b.vx * c - b.vy * s;
      b.vy = b.vx * s + b.vy * c;
      b.vx = vx;
    }
    return false;
  }

  /** The Plieur is out: a plane it was folding never flies (the ones in the air fly on). */
  cutFold(t: Tank) {
    const f = t.fold!;
    if (f.warn > 0) { this.foldsCut++; this.events.push(['fold', r2(t.x), r2(t.y), t.id, FOLD_CUT, r2(f.ang), 0]); }
    f.warn = 0;
    f.t = FOLD_FIRST;
  }

  // -------------------------------------------------------------- « Le Photographe » (iteration 120)

  /** Pictures taken, tanks dazzled by a flash, and poses cut short (shot with its camera up): the tests read them. */
  photosTaken = 0;
  photoDazes = 0;
  photosCut = 0;

  /**
   * The Photographe, once a tick. Its timer runs down; once it is out, the nearest foe it can see in a clear line within
   * PHOTO_SIGHT makes it pose (PHOTO_WARN seconds, holding still, following its foe for the first part: returns true),
   * then the flash: every tank of the other side in its cone with nothing in between is dazzled (stars, PHOTO_DAZE
   * seconds). It winds the film a moment after (still holding still), then drives and shoots as usual.
   */
  updatePhoto(t: Tank): boolean {
    const p = t.photo!;
    if (p.wind > 0) { p.wind -= DT; t.vx = t.vy = 0; return true; }
    if (p.warn > 0) {
      t.vx = t.vy = 0;
      const foe = this.tankById(p.foe);
      if (foe?.alive && p.warn > PHOTO_WARN - PHOTO_TRACK) p.ang = rotateToward(p.ang, Math.atan2(foe.y - t.y, foe.x - t.x), 3 * DT);
      t.turret = rotateToward(t.turret, p.ang, Math.max(6, t.spec.turretSpeed) * DT);
      p.warn -= DT;
      if (p.warn > 0) return true;
      p.warn = 0;
      t.turret = p.ang;
      this.takePhoto(t);
      return true;
    }
    if (p.t > 0) { p.t -= DT; return false; }
    if (this.inTunnel(t) || t.chill !== undefined) return false;
    let best: Tank | undefined, bd = PHOTO_SIGHT;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || o.chill !== undefined || o.kind === 'fort' || o.kind === 'turret' || !this.canSee(t, o)) continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d < bd && this.lineClear(t.x, t.y, o.x, o.y)) { bd = d; best = o; }
    }
    if (!best) { p.t = 0.3; return false; } // nobody to frame: look again in a moment
    p.warn = PHOTO_WARN;
    p.foe = best.id;
    p.ang = Math.atan2(best.y - t.y, best.x - t.x);
    t.vx = t.vy = 0;
    if (t.ai) { t.ai.path = []; t.ai.pathT = 0; }
    this.events.push(['photo', r2(t.x), r2(t.y), t.id, PHOTO_POSE, r2(p.ang), best.id]);
    return true;
  }

  /** « Clic-clac ! »: the flash. Every foe in the cone, in a clear line, sees stars. Returns how many it dazzled. */
  takePhoto(t: Tank): number {
    const p = t.photo!;
    p.t = PHOTO_EVERY * (0.85 + Math.random() * 0.3);
    p.wind = PHOTO_WIND;
    let n = 0;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || this.inTunnel(o) || (o.hop && o.hop.air >= 0)) continue;
      if (o.boss || o.kind === 'fort' || o.kind === 'turret' || o.rail || o.car || o.r > 0.5) continue;
      if (o.chill !== undefined || o.buffs.invuln > 0 || (o.flashSafe ?? 0) > this.tick) continue;
      if (!inFlash(t.x, t.y, p.ang, o.x, o.y, o.r * 0.6) || !this.lineClear(t.x, t.y, o.x, o.y)) continue;
      o.chill = PHOTO_DAZE; o.dizzy = true; o.vx = o.vy = 0;
      o.flashSafe = this.tick + Math.round((PHOTO_DAZE + PHOTO_SAFE) / DT);
      if (this.night) o.reveal = Math.max(o.reveal, PHOTO_REVEAL);
      if (o.ai) o.ai.dodgeT = 0;
      n++;
      if (o.ai && o.kind === 'player' && Math.random() < 0.4) this.botSay(o, EMOTE_OUPS);
    }
    this.photosTaken++;
    this.photoDazes += n;
    this.events.push(['photo', r2(t.x), r2(t.y), t.id, PHOTO_FLASH, r2(p.ang), n]);
    return n;
  }

  /** The Photographe is out: a picture it was posing for never comes. */
  cutPhoto(t: Tank) {
    const p = t.photo!;
    if (p.warn > 0) { this.photosCut++; this.events.push(['photo', r2(t.x), r2(t.y), t.id, PHOTO_CUT, r2(p.ang), 0]); }
    p.warn = p.wind = 0;
    p.t = PHOTO_FIRST;
  }

  // -------------------------------------------------------------- « Le Perroquet » (iteration 119)

  /** Shots the Perroquets heard, and the echoes they fired: the tests read them. */
  parrotHeard = 0;
  parrotEchoes = 0;

  /** Tank t just fired: every Perroquet of the other side within earshot keeps the shot in mind, to repeat it. */
  parrotsHear(t: Tank) {
    for (const p of this.tanks) {
      const q = p.parrot;
      if (!q || !p.alive || p.team === t.team || under(p) || p.chill !== undefined) continue;
      if (q.rest > 0 || q.echoes.length >= PARROT_QUEUE) continue;
      if (Math.hypot(p.x - t.x, p.y - t.y) > PARROT_EAR) continue;
      q.echoes.push({ t: PARROT_DELAY, ang: t.turret });
      q.heard++;
      this.parrotHeard++;
      if (p.ai) { p.ai.path = []; p.ai.pathT = 0; }
      this.events.push(['parrot', r2(p.x), r2(p.y), p.id, PARROT_HEARD, r2(t.turret)]);
    }
  }

  /**
   * The Perroquet, once a tick. With a shot to repeat, it holds still and swings its gun round to the shot's direction,
   * then fires the very same shot from where it stands (returns true meanwhile, the AI waits).
   */
  updateParrot(t: Tank): boolean {
    const q = t.parrot!;
    if (q.rest > 0) q.rest -= DT;
    if (!q.echoes.length) return false;
    const e = q.echoes[0];
    e.t -= DT;
    if (e.t < -PARROT_STALE) { q.echoes.shift(); return q.echoes.length > 0; }
    t.vx = t.vy = 0;
    if (e.t > 0) {
      t.turret = rotateToward(t.turret, e.ang, Math.max(8, t.spec.turretSpeed) * DT);
      return true;
    }
    t.turret = e.ang;
    if (this.ownBullets(t) >= t.spec.maxBullets) return true; // it waits for a shell to come home (until the echo goes stale)
    q.echoes.shift();
    t.fireCd = 0;
    if (this.fireNow(t)) {
      q.fired++;
      this.parrotEchoes++;
      this.events.push(['parrot', r2(t.x), r2(t.y), t.id, PARROT_ECHO, r2(e.ang)]);
    }
    q.rest = PARROT_REST;
    t.fireCd = Math.max(t.fireCd, 0.8); // its own aim waits a little after an echo
    return q.echoes.length > 0;
  }

  /** The Perroquet is out: it forgets what it heard. */
  hushParrot(t: Tank) {
    t.parrot!.echoes = [];
  }

  fireNow(t: Tank): boolean {
    if (t.fireCd > 0 || this.ownBullets(t) >= t.spec.maxBullets) return false;
    if (t.fish && t.fish.cd <= 0 && this.netLine(t)) return this.castNet(t); // « Le Pêcheur » (iteration 74): a net this time
    if (t.bowl && t.bowl.cd <= 0 && this.rollBall(t)) return true; // « Le Quilleur » (iteration 77): a bowling ball this time
    if (t.launch && t.launch.cd <= 0 && this.startLaunch(t)) return true; // « Le Lanceur » (iteration 88): a top this time
    if (t.kind === 'yoyo') return this.throwYoyo(t); // « Le Yo-yo » (iteration 80): never a shell, always its yo-yo
    if (t.jug && !t.jug.bonus) return this.jugFire(t); // « Le Jongleur » (iteration 128): never a shell, a ball from its juggling
    if (yoyoGun(t)) { // « Le yo-yo de poche » (iteration 81): a player's yo-yo, one at a time
      if (this.bullets.some((b) => b.yoyo && b.owner === t.id && !b.dead)) return false;
      return this.throwYoyo(t, true);
    }
    if (t.weapon === 'obusier') return this.lobGun(t); // « L’Obusier » (iteration 95): a cannonball over the walls
    if (t.weapon === 'tromblon') return this.spray(t); // « Le Tromblon » (iteration 103): a fan of marbles
    if (t.weapon === 'bulles') return this.blow(t); // « Le Lance-bulles » (iteration 112): a soap bubble
    if (t.weapon === 'avion') return this.launchPlane(t); // « L’Avion en papier » (iteration 121): a paper plane to fly
    t.fireCd = t.spec.fireCd;
    t.reveal = NIGHT_REVEAL;
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + 0.22;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    const balle = t.weapon === 'balle'; // « La Balle magique » (iteration 127): a rubber ball that goes by hops
    const sp = t.spec.rocket ? ROCKET_SPEED : balle ? BALL_SPEED : BULLET_SPEED;
    this.events.push(['shot', r2(x), r2(y), r2(t.turret), (t.spec.rocket ? 1 : 0) | (t.buffs.heavy ? SHELL_HEAVY : 0) | (ghostGun(t) ? SHELL_GHOST : 0) | (t.weapon === 'boomerang' || t.roo ? SHELL_BOOM : 0) | (balle ? SHELL_BALL : 0), t.id]);
    if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) {
      this.events.push(['pop', r2(x), r2(y)]);
      return true;
    }
    const bounces = t.spec.bounces + (t.buffs.bounce > 0 ? 1 : 0) + (t.kind === 'player' ? this.playerBounces : 0);
    const heavy = t.buffs.heavy ? true : undefined;
    const cork = heavy || (t.ranks && t.ranks[0] >= 3) ? true : undefined;
    const ghost = ghostGun(t) ? 1 : undefined;
    const main: Bullet = { id: this.nextId++, owner: t.id, x, y, vx: dx * sp, vy: dy * sp, bounces, rocket: t.spec.rocket, dead: false, cork, heavy, ghost };
    if (t.gsnow) main.snow = true; // « Le Grand Bonhomme » (iteration 107): its stick arm throws snowballs
    if (t.kind === 'prism') main.prism = PRISM_WHOLE; // « Le Prisme » (iteration 126): a beam that splits at its first ricochet
    if (balle) { main.ball = BALL_FIRST; main.ballHops = BALL_HOPS; this.ballsFired++; }
    this.bullets.push(main);
    if (t.weapon === 'boomerang' || t.roo) this.boomify(main, t, t.turret, sp); // « Le Boomerang » (iteration 89), « Le Kangourou » (iteration 90)
    if (t.buffs.fan > 0) {
      main.volley = main.id;
      // two extra shells on each side of the main one (they may push past the ammo cap)
      for (const da of [-FAN_SPREAD, FAN_SPREAD]) {
        const a = t.turret + da, ex = Math.cos(a), ey = Math.sin(a);
        const fx = t.x + ex * tip, fy = t.y + ey * tip;
        if (bulletBlocked(this.tiles, fx, fy, BULLET_R)) continue;
        const extra: Bullet = { id: this.nextId++, owner: t.id, x: fx, y: fy, vx: ex * sp, vy: ey * sp, bounces, rocket: t.spec.rocket, dead: false, volley: main.id, cork, heavy, ghost };
        if (balle) { extra.ball = BALL_FIRST; extra.ballHops = BALL_HOPS; }
        this.bullets.push(extra);
        if (main.boom) this.boomify(extra, t, a, sp);
      }
    }
    if (t.conj) this.decoysFire(t, bounces);
    return true;
  }

  // -------------------------------------------------------------- « Le Jongleur » (iteration 128)

  /** Balls thrown by Jongleurs, the foes their thrown balls and their juggling knocked out, the balls caught back (the tests read them). */
  jugThrows = 0;
  jugKills = 0;
  jugFenceKills = 0;
  jugCatches = 0;
  /** « La Jonglerie » (iteration 129): crates opened, and balls of theirs spent on a shell or a foe (the tests read them). */
  juggleCrates = 0;
  juggleSpent = 0;

  /** Balls juggled over t's head now. */
  jugBalls(t: Tank): number {
    let n = 0;
    for (const id of t.jug?.slots ?? []) if (id) n++;
    return n;
  }

  /** Round go the balls; a free place gets a new one now and then; a throw it waits for goes off when a ball comes round in front of its barrel. */
  updateJuggler(t: Tank) {
    const j = t.jug!;
    j.ph += JUG_SPIN * DT;
    if (j.ph > Math.PI * 2) j.ph -= Math.PI * 2;
    for (let i = 0; i < JUG_MAX; i++) {
      const id = j.slots[i];
      if (id && !this.bullets.some((b) => b.id === id && !b.dead && b.jug === JUG_UP)) { j.slots[i] = 0; j.toss = Math.max(j.toss, j.bonus ? JUG_BONUS_TOSS : JUG_TOSS); if (j.bonus) this.juggleSpent++; } // lost (a shell, a blast…): it takes a moment to toss another one
    }
    if (j.toss > 0) j.toss -= DT;
    else {
      // a ball still flying counts: it may come home, and it must find its place free
      let flying = 0;
      for (const b of this.bullets) if (b.jug === JUG_THROWN && b.owner === t.id && !b.dead) flying++;
      const free = j.slots.indexOf(0);
      if (free >= 0 && this.jugBalls(t) + flying < JUG_MAX) this.jugToss(t, free);
    }
    if (j.want > 0) {
      j.want -= DT;
      if (j.aim !== undefined) t.turret = j.aim; // its barrel stays on the line it chose
      this.jugRelease(t);
    }
  }

  /** A new ball goes up into place `slot` of t's circle. */
  jugToss(t: Tank, slot: number) {
    const j = t.jug!;
    const a = jugAngle(j.ph, slot);
    const b: Bullet = { id: this.nextId++, owner: t.id, x: t.x + Math.cos(a) * JUG_ORBIT, y: t.y + Math.sin(a) * JUG_ORBIT, vx: 0, vy: 0, bounces: t.spec.bounces, rocket: false, dead: false, volley: j.volley, jug: JUG_UP, jslot: slot };
    this.bullets.push(b);
    j.slots[slot] = b.id;
    j.toss = j.bonus ? JUG_BONUS_FIRST : JUG_TOSS;
    this.events.push(['juggle', r2(t.x), r2(t.y), JUG_TOSSED, t.id]);
  }

  /** The Jongleur pulls the trigger: there must be a ball over its head; it throws it as soon as one comes round in front of its barrel. */
  jugFire(t: Tank): boolean {
    const j = t.jug!;
    if (!this.jugBalls(t)) return false;
    t.fireCd = t.spec.fireCd;
    j.want = JUG_WAIT;
    j.aim = t.turret;
    this.jugRelease(t);
    return true;
  }

  /** If a ball of t's circle is right in front of its barrel, off it goes along the barrel's line (it waits otherwise). */
  jugRelease(t: Tank) {
    const j = t.jug!;
    for (let i = 0; i < JUG_MAX; i++) {
      const aim = j.aim ?? t.turret;
      if (!j.slots[i] || Math.abs(angDiff(jugAngle(j.ph, i), aim)) > JUG_WINDOW) continue;
      const b = this.bullets.find((o) => o.id === j.slots[i] && !o.dead);
      j.slots[i] = 0;
      j.want = 0;
      j.aim = undefined;
      if (!b) return;
      const dx = Math.cos(aim), dy = Math.sin(aim);
      // it leaves from the circle, on the barrel's line (or from the barrel's tip if a wall stands under the circle there)
      let x = t.x + dx * JUG_ORBIT, y = t.y + dy * JUG_ORBIT;
      if (bulletBlocked(this.tiles, x, y, BULLET_R)) { x = t.x + dx * (t.r + 0.22); y = t.y + dy * (t.r + 0.22); }
      t.reveal = NIGHT_REVEAL;
      this.events.push(['shot', r2(x), r2(y), r2(aim), SHELL_JUGGLE, t.id]);
      this.events.push(['juggle', r2(x), r2(y), JUG_THROW, t.id]);
      if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) { b.dead = true; this.events.push(['pop', r2(x), r2(y)]); return; }
      b.x = x; b.y = y;
      b.vx = dx * JUG_SPEED; b.vy = dy * JUG_SPEED;
      b.jug = JUG_THROWN;
      b.jslot = undefined;
      j.thrown++;
      this.jugThrows++;
      j.toss = Math.max(j.toss, JUG_TOSS * 0.6);
      return;
    }
  }

  /** A juggled ball keeps to its place in the circle over its tank's head; its tank out, it drops. */
  jugStep(b: Bullet) {
    const o = this.tankById(b.owner);
    if (!o || !o.alive || !o.jug || o.jug.slots[b.jslot ?? 0] !== b.id) {
      b.dead = true;
      this.events.push(['juggle', r2(b.x), r2(b.y), JUG_DROP, b.owner]);
      return;
    }
    const a = jugAngle(o.jug.ph, b.jslot ?? 0);
    b.x = o.x + Math.cos(a) * JUG_ORBIT;
    b.y = o.y + Math.sin(a) * JUG_ORBIT;
    // its speed, for the screens that draw it between two snapshots: round the circle, and along with its tank
    b.vx = -Math.sin(a) * JUG_ORBIT * JUG_SPIN + o.vx;
    b.vy = Math.cos(a) * JUG_ORBIT * JUG_SPIN + o.vy;
  }

  /**
   * A ball of a Jongleur meets tank t (true: dealt with here). Its juggling never hurts its own side; its own thrown ball
   * coming home is caught back into the circle if there is room (or drops harmlessly); anything else is a hit, like a shell.
   */
  jugTank(t: Tank, b: Bullet): boolean {
    const o = this.tankById(b.owner);
    if (b.jug === JUG_UP) {
      if (t.id === b.owner || (o && o.team === t.team)) return true;
      return false;
    }
    if (t.id !== b.owner) return false;
    const j = t.jug;
    const free = j ? j.slots.indexOf(0) : -1;
    if (j && free >= 0) {
      b.jug = JUG_UP;
      b.jslot = free;
      j.slots[free] = b.id;
      j.caught++;
      this.jugCatches++;
      this.events.push(['juggle', r2(b.x), r2(b.y), JUG_CAUGHT, t.id]);
      this.jugStep(b);
    } else {
      b.dead = true;
      this.events.push(['pop', r2(b.x), r2(b.y)]);
    }
    return true;
  }

  // -------------------------------------------------------------- « La Tortue » (iteration 130)

  /** Times a Tortue pulled into its shell, shells that glanced off one, and the Tortues thrown on their backs (the tests read them). */
  turtleHides = 0;
  turtleGlances = 0;
  turtleFlips = 0;

  /**
   * « La Tortue » (iteration 130): its timers, and its shell. On its back or in its shell, true (it holds still, no shot).
   * Out and ready, it pulls in as soon as a shell (anybody's but its own, on the floor) is about to reach it.
   */
  updateTurtle(t: Tank): boolean {
    const s = t.turtle!;
    if (s.flip > 0) {
      s.flip -= DT;
      if (s.flip <= 0) { s.flip = 0; s.ready = t.gt ? 0 : TURTLE_READY; this.events.push(['turtle', r2(t.x), r2(t.y), 3, t.id]); }
      return true;
    }
    if (t.gt) return false; // « La Grande Tortue » (iteration 131): she never hides, her dome is always on
    if (s.hide > 0) {
      s.hide -= DT;
      if (s.hide <= 0) { s.hide = 0; s.ready = TURTLE_READY; this.events.push(['turtle', r2(t.x), r2(t.y), 1, t.id]); }
      return true;
    }
    if (s.ready > 0) { s.ready -= DT; return false; }
    if (t.chill !== undefined) return false;
    const reach = t.r + BULLET_R + TURTLE_MARGIN;
    for (const b of this.bullets) {
      if (b.dead || b.owner === t.id || b.leap !== undefined || b.jug === JUG_UP) continue;
      if (!shellComing(t.x, t.y, b.x, b.y, b.vx, b.vy, reach)) continue;
      this.hideTurtle(t);
      return true;
    }
    return false;
  }

  /** « La Tortue »: in it goes, « Toc ! » (the demo calls it too). */
  hideTurtle(t: Tank) {
    const s = t.turtle!;
    s.hide = TURTLE_HIDE;
    s.ready = 0;
    t.vx = t.vy = 0;
    this.turtleHides++;
    this.events.push(['turtle', r2(t.x), r2(t.y), 0, t.id]);
  }

  /**
   * « La Tortue »: a shell strikes its dome while it hides: it glances off like off the Rempart's shield, now the Tortue's
   * own shell. A paper plane crumples on it, a boomerang drops.
   */
  turtleGlance(t: Tank, b: Bullet) {
    this.turtleGlances++;
    if (b.plane !== undefined) { b.dead = true; this.events.push(['plane', r2(b.x), r2(b.y), b.owner, 1]); return; }
    if (b.boom) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); return; }
    if ((b.x - t.x) * b.vx + (b.y - t.y) * b.vy >= 0) return; // already on its way out
    this.deflect(t, b, true); // (its 'deflect' event says « Toc ! » on a Tortue)
  }

  /** « La Tortue »: a blast caught it in its shell: on its back it goes, helpless for TURTLE_FLIP seconds. */
  flipTurtle(t: Tank) {
    const s = t.turtle!;
    s.hide = 0;
    s.ready = 0;
    s.flip = t.gt ? GT_FLIP : TURTLE_FLIP;
    t.vx = t.vy = 0;
    if (t.boss) t.boss.warn = 0; // « La Grande Tortue » (iteration 131): a clutch she was about to lay never comes
    if (t.gt) t.gt.sit = 0;
    t.buffs.invuln = 0.3; // one blast counts once
    this.turtleFlips++;
    this.events.push(['turtle', r2(t.x), r2(t.y), 2, t.id]);
  }

  // -------------------------------------------------------------- « La Grande Tortue » (iteration 131)

  /** Shells her dome sent back, shells that struck her bare back, clutches laid and eggs (the tests read them). */
  gtGlances = 0;
  gtHits = 0;
  gtClutches = 0;
  gtEggs = 0;

  /**
   * A shell meets the Grande Tortue: on her back, or a heavy shell, or one that strikes her bare back, false (it hurts her).
   * Anything else glances off her dome like off the Tortue's, now her own shell: true.
   */
  gtGlance(t: Tank, b: Bullet): boolean {
    if (t.turtle!.flip > 0 || b.heavy) return false;
    if (strikesBack(t.x, t.y, t.body, b.x, b.y)) return false;
    this.gtGlances++;
    this.turtleGlance(t, b);
    return true;
  }

  /** « Ponte ! »: her eggs drop under her tail, egg-mines that burst like mines (a shell sets one off at once). Returns the eggs laid. */
  layEggs(t: Tank): number {
    const room = GT_MAX_EGGS - this.mines.filter((m) => !m.dead && m.owner === t.id).length;
    const n = Math.min(room, GT_CLUTCH[t.boss!.rage ? 1 : 0]);
    let laid = 0;
    for (let k = 0; k < n; k++) {
      const [x, y] = eggSpot(t.x, t.y, t.body, t.r, k, n);
      if (x < 0.6 || y < 0.6 || x > W - 0.6 || y > H - 0.6) continue;
      const c = tileAt(this.tiles, Math.floor(x), Math.floor(y));
      if (isSolidTank(c)) continue;
      if (this.mines.some((m) => !m.dead && Math.hypot(m.x - x, m.y - y) < 0.6)) continue;
      this.mines.push({ id: this.nextId++, owner: t.id, team: t.team, x: r2(x), y: r2(y), t: 0, fuse: -1, dead: false, egg: true });
      laid++;
    }
    t.gt!.clutches++;
    t.gt!.sit = GT_SIT;
    this.gtClutches++;
    this.gtEggs += laid;
    this.events.push(['gturtle', r2(t.x), r2(t.y), 1, t.id, laid]);
    return laid;
  }

  /** She falls: her eggs still lying hatch harmlessly, a crate drops out of her shell. */
  gtFall(t: Tank) {
    if (t.boss) t.boss.warn = 0;
    for (const m of this.mines) if (!m.dead && m.owner === t.id && m.egg && m.fuse < 0) { m.dead = true; this.events.push(['gturtle', r2(m.x), r2(m.y), 4, t.id, 0]); } // 4: an egg hatches, harmless
    this.dropPrize(t);
    this.events.push(['gturtle', r2(t.x), r2(t.y), 3, t.id, 0]);
  }

  // -------------------------------------------------------------- « Le Prisme » (iteration 126)

  /** Shells of the Prisme split so far, and the tanks of the other side its rays blew up (the tests read them). */
  prismSplits = 0;
  prismGlints = 0; // of them, split on a mirror (iteration 128)
  prismKills = 0;

  /**
   * « Le Prisme » (iteration 126): beam b has just bounced off a wall. It goes on as the middle ray along the true rebound,
   * and two twins fan out at ± PRISM_SPREAD from the same point, with the bounces it has left (none for the Prisme's
   * own). The three share a volley, so they never collide with one another. A twin that would start inside a wall is lost.
   */
  prismSplit(b: Bullet, out: Bullet[]) {
    b.prism = PRISM_RAY;
    const volley = b.volley ?? b.id;
    b.volley = volley;
    let n = 0;
    for (const [vx, vy] of prismTwins(b.vx, b.vy)) {
      const sp = Math.hypot(vx, vy) || 1;
      if (bulletBlocked(this.tiles, b.x + (vx / sp) * 0.2, b.y + (vy / sp) * 0.2, BULLET_R)) continue;
      out.push({ id: this.nextId++, owner: b.owner, x: b.x, y: b.y, vx, vy, bounces: b.bounces, rocket: b.rocket, dead: false, volley, prism: PRISM_RAY, hits: b.hits, cork: b.cork, heavy: b.heavy });
      n++;
    }
    this.prismSplits++;
    this.events.push(['prism', r2(b.x), r2(b.y), b.owner, n]);
  }

  /**
   * « Le Prisme » (iteration 126): a foe one of the two twins of a shot at `ang` would hit (they fan out of its first
   * ricochet), when the middle ray itself misses; none when either twin meets a friend of t first.
   */
  prismTwinHit(t: Tank, ang: number): { hit?: Tank; len: number } {
    const tip = t.r + 0.22;
    const sx = t.x + Math.cos(ang) * tip, sy = t.y + Math.sin(ang) * tip;
    if (bulletBlocked(this.tiles, sx, sy, BULLET_R)) return { len: 0 };
    const segs = castRicochet(this.tiles, sx, sy, ang, 1, 30);
    if (segs.length < 2) return { len: 0 };
    const a = segs[0], r = segs[1];
    const len0 = Math.hypot(a.x1 - a.x0, a.y1 - a.y0);
    // the first leg must not hit anybody (the beam would not split)
    for (const o of this.tanks) {
      if (!o.alive || under(o) || o === t) continue;
      if (segCircle(a, o.x, o.y, o.r + BULLET_R) >= 0) return { len: 0 };
    }
    const rl = Math.hypot(r.x1 - r.x0, r.y1 - r.y0);
    if (rl < 1e-3) return { len: 0 };
    let best: { hit?: Tank; len: number } = { len: 0 };
    for (const [vx, vy] of prismTwins((r.x1 - r.x0) / rl, (r.y1 - r.y0) / rl)) {
      const tw = castRicochet(this.tiles, r.x0 + vx * 0.2, r.y0 + vy * 0.2, Math.atan2(vy, vx), 0, 16)[0];
      if (!tw) continue;
      let hit: Tank | undefined, bu = 2;
      for (const o of this.tanks) {
        if (!o.alive || under(o)) continue;
        const pad = o === t ? 0.55 : o.team === t.team ? 0.15 : 0.04;
        const u = segCircle(tw, o.x, o.y, o.r + BULLET_R + pad);
        if (u >= 0 && u < bu) { bu = u; hit = o; }
      }
      if (!hit) continue;
      if (hit.team === t.team) return { len: 0 };
      if (!best.hit) best = { hit, len: len0 + Math.hypot(tw.x1 - tw.x0, tw.y1 - tw.y0) * bu };
    }
    return best;
  }

  /**
   * « Le Prisme » (iteration 126): an angle for Prisme t that banks off a wall and splits: one whose twins (or middle ray)
   * hit a foe if there is one, else any bank shot whose first leg runs 2 to 9 tiles and hits nobody (the demo uses it).
   */
  prismAim(t: Tank): number | undefined {
    if (!t.alive) return undefined;
    const tip = t.r + 0.22;
    let any: number | undefined, anyLen = Infinity;
    for (let i = 0; i < 72; i++) {
      const ang = (i * Math.PI * 2) / 72;
      const main = this.traceShot(t, ang, t.spec.bounces);
      if (main.hit && main.hit.team === t.team) continue;
      const tw = this.prismTwinHit(t, ang);
      if (tw.hit && tw.hit.team !== t.team) return ang;
      const sx = t.x + Math.cos(ang) * tip, sy = t.y + Math.sin(ang) * tip;
      if (bulletBlocked(this.tiles, sx, sy, BULLET_R)) continue;
      const a = castRicochet(this.tiles, sx, sy, ang, 0, 12)[0];
      if (!a) continue;
      const len = Math.hypot(a.x1 - a.x0, a.y1 - a.y0);
      if (len < 2 || len > 9 || this.tanks.some((o) => o !== t && o.alive && segCircle(a, o.x, o.y, o.r + BULLET_R) >= 0)) continue;
      if (main.hit) return ang;
      if (Math.abs(len - 4.5) < anyLen) { anyLen = Math.abs(len - 4.5); any = ang; }
    }
    return any;
  }

  // -------------------------------------------------------------- « L’Avion en papier » (iteration 121)

  /** Paper planes launched by players so far, the tanks they blew up and the ones that landed by themselves (the tests read them). */
  planesLaunched = 0;
  planeKills = 0;
  planesLanded = 0;

  /**
   * Tank t launches a paper plane: it glides at PLANE_SPEED and turns toward where t aims as long as it flies (see
   * planeStep). The crates still count: a « Super-ricochet » lends it a bounce, a « Tir en éventail » launches two more on
   * the sides, a « Gros calibre » makes it a heavy one (cork and snow give way).
   */
  launchPlane(t: Tank): boolean {
    t.fireCd = t.spec.fireCd;
    t.reveal = NIGHT_REVEAL;
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + 0.22;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    this.planesLaunched++;
    this.events.push(['shot', r2(x), r2(y), r2(t.turret), SHELL_PLANE | (t.buffs.heavy ? SHELL_HEAVY : 0), t.id]);
    if (bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R) || bulletBlocked(this.tiles, x, y, BULLET_R)) {
      this.events.push(['plane', r2(x), r2(y), t.id, 1]);
      return true;
    }
    const bounces = t.spec.bounces + (t.buffs.bounce > 0 ? 1 : 0) + (t.kind === 'player' ? this.playerBounces : 0);
    const heavy = t.buffs.heavy ? true : undefined;
    const cork = heavy || (t.ranks && t.ranks[0] >= 3) ? true : undefined;
    const angles = t.buffs.fan > 0 ? [t.turret - FAN_SPREAD * 1.5, t.turret, t.turret + FAN_SPREAD * 1.5] : [t.turret];
    let volley: number | undefined;
    const prey = t.ai ? this.planePrey(t) : undefined;
    for (const a of angles) {
      const ex = Math.cos(a), ey = Math.sin(a);
      const fx = t.x + ex * tip, fy = t.y + ey * tip;
      if (bulletBlocked(this.tiles, fx, fy, BULLET_R)) continue;
      const id = this.nextId++;
      if (angles.length > 1) volley ??= id;
      this.bullets.push({ id, owner: t.id, x: fx, y: fy, vx: ex * PLANE_SPEED, vy: ey * PLANE_SPEED, bounces, rocket: false, dead: false, plane: 0, heavy, cork, volley, prey });
    }
    return true;
  }

  /** Crates picked up by a player's plane on its way (the tests read it). */
  planeCrates = 0;
  /** « L’Avion en papier » (iteration 122): a plane of a player that flies over a crate picks it up for its pilot, wherever the pilot is. */
  planeCrate(c: Bonus) {
    const rr = BULLET_R + BONUS_R + 0.08;
    for (const b of this.bullets) {
      if (b.dead || b.plane === undefined || b.fold || (b.x - c.x) ** 2 + (b.y - c.y) ** 2 >= rr * rr) continue;
      const o = this.tankById(b.owner);
      if (!o || !o.alive || o.kind !== 'player') continue;
      c.dead = true;
      this.giveBonus(o, c.kind);
      if (this.hunt) this.huntScore(o, c);
      this.planeCrates++;
      this.events.push(['bonus', r2(c.x), r2(c.y), BONUS_KINDS.indexOf(c.kind), o.id]);
      this.events.push(['plane', r2(c.x), r2(c.y), o.id, 2]);
      return;
    }
  }

  /** The foe a computer-driven tank launches its plane at: the nearest one ahead of its cannon (within 60°), if any. */
  planePrey(t: Tank): number | undefined {
    let best: number | undefined, bd = Infinity;
    for (const f of this.tanks) {
      if (!f.alive || f.team === t.team || under(f) || f.kind === 'fort') continue;
      const d = Math.hypot(f.x - t.x, f.y - t.y);
      if (d < bd && Math.abs(angDiff(t.turret, Math.atan2(f.y - t.y, f.x - t.x))) < Math.PI / 3) { best = f.id; bd = d; }
    }
    return best;
  }

  /** A plane flies one step: it turns toward where its pilot aims (straight on once its pilot is gone). True: it landed. */
  planeStep(b: Bullet, dt: number): boolean {
    b.plane! += dt;
    if (b.fold) return this.foldStep(b, dt); // « Le Plieur » (iteration 122): its planes chase their prey round corners
    if (b.plane! >= PLANE_LIFE) {
      b.dead = true;
      this.planesLanded++;
      this.events.push(['plane', r2(b.x), r2(b.y), b.owner, 0]);
      return true;
    }
    const prey = b.prey ? this.tankById(b.prey) : undefined;
    const o = this.tankById(b.owner);
    let want: number;
    if (prey && prey.alive && !under(prey)) { // launched by the computer: it chases its foe as soon as it sees it (straight on meanwhile)
      if (!this.lineClear(b.x, b.y, prey.x, prey.y)) return false;
      want = Math.atan2(prey.y - b.y, prey.x - b.x);
    } else if (o && o.alive && !o.ai) want = planeWant(b.x, b.y, o.x, o.y, o.turret, o.aimD); // its pilot flies it
    else return false; // nobody at the controls: straight on
    const rot = planeTurn(Math.atan2(b.vy, b.vx), want, dt);
    if (rot) {
      const c = Math.cos(rot), s = Math.sin(rot);
      const vx = b.vx * c - b.vy * s;
      b.vy = b.vx * s + b.vy * c;
      b.vx = vx;
    }
    return false;
  }

  // -------------------------------------------------------------- « Le Lance-bulles » (iteration 112)

  /** Bubbles blown by players' Lance-bulles so far, the foes they swallowed and the ones popped inside one (the tests read them). */
  blown = 0;
  bubbleTraps = 0;
  bubblePops = 0;

  /**
   * Tank t's Lance-bulles blows a soap bubble: slow, two soft bounces off the walls, it bursts by itself after BUBBLE_LIFE
   * seconds. The crates still count: a « Super-ricochet » adds a bounce, a « Tir en éventail » blows two more on the sides.
   */
  blow(t: Tank): boolean {
    t.fireCd = t.spec.fireCd;
    t.reveal = NIGHT_REVEAL;
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + 0.22;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    this.blown++;
    this.events.push(['shot', r2(x), r2(y), r2(t.turret), SHELL_BUBBLE, t.id]);
    if (bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R) || bulletBlocked(this.tiles, x, y, BULLET_R)) {
      this.events.push(['bubble', r2(x), r2(y), t.id, 1]);
      return true;
    }
    const bounces = BUBBLE_BOUNCES + (t.buffs.bounce > 0 ? 1 : 0) + (t.kind === 'player' ? this.playerBounces : 0);
    const angles = t.buffs.fan > 0 ? [t.turret - FAN_SPREAD * 1.5, t.turret, t.turret + FAN_SPREAD * 1.5] : [t.turret];
    for (const a of angles) {
      const ex = Math.cos(a), ey = Math.sin(a);
      const fx = t.x + ex * tip, fy = t.y + ey * tip;
      if (bulletBlocked(this.tiles, fx, fy, BULLET_R)) continue;
      this.bullets.push({ id: this.nextId++, owner: t.id, x: fx, y: fy, vx: ex * BUBBLE_SPEED, vy: ey * BUBBLE_SPEED, bounces, rocket: false, dead: false, bubble: 0 });
    }
    return true;
  }

  /** A bubble bursts in the air (a wall too many, its time up, a shell through it). */
  burstBubble(b: Bullet) {
    b.dead = true;
    this.events.push(['bubble', r2(b.x), r2(b.y), b.owner, 1]);
  }

  /**
   * A bubble meets the tank o. Its blower's own side: it floats on (false). A foe already in a bubble: pop! the hit
   * counts as a shell's. A foe too big to float off (a boss…) or already stuck: it bursts on it, and hurts like a shell.
   * Otherwise the foe is swallowed for BUBBLE_TRAP seconds, unless it is shielded (the shield goes) or still in its grace
   * time: the bubble just bursts. True: the bubble is spent.
   */
  bubbleTank(o: Tank, b: Bullet): boolean {
    const owner = this.tankById(b.owner);
    if (o.id === b.owner || (owner && owner.team === o.team)) return false;
    b.dead = true;
    if (o.bubbled && o.chill !== undefined) { // a second bubble: it pops, and the tank with it
      this.bubblePops++;
      this.events.push(['bubble', r2(o.x), r2(o.y), o.id, 3]);
      o.bubbled = undefined;
      this.killTank(o, owner, KO_SHELL, b.hits ?? 0);
      if (o.alive) o.chill = undefined; // a tough one (a steel tank…) lost a point, and the burst bubble sets it down
      return true;
    }
    if (o.buffs.invuln > 0) { this.events.push(['bubble', r2(b.x), r2(b.y), b.owner, 1]); return true; }
    if (o.boss || o.rail || o.car || o.swing || o.r > TANK_R + 0.12 || o.kind === 'turret' || o.kind === 'fort' || o.chill !== undefined) {
      // too heavy to float off (a boss, a train, a Piñata, the big ones), or already stuck (an ice cube, a net): it bursts
      // on it and hurts like a shell, so a Lance-bulles still has a say against a boss
      this.events.push(['bubble', r2(b.x), r2(b.y), b.owner, 1]);
      this.killTank(o, owner, KO_SHELL, b.hits ?? 0);
      return true;
    }
    if (o.buffs.shield) {
      o.buffs.shield = false;
      o.buffs.invuln = 0.5;
      if (o.ranks && o.ranks[2] >= 3) o.reshield = RESHIELD_SECONDS; // « Bouclier qui revient »
      this.events.push(['shield', r2(o.x), r2(o.y), o.id]);
      this.events.push(['bubble', r2(b.x), r2(b.y), b.owner, 1]);
      return true;
    }
    o.chill = BUBBLE_TRAP; o.bubbled = true; o.netted = o.dizzy = undefined;
    o.vx = o.vy = 0;
    if (o.ai) { o.ai.dodgeT = 0; o.ai.path = []; }
    this.bubbleTraps++;
    this.events.push(['bubble', r2(o.x), r2(o.y), o.id, 0, b.owner]);
    return true;
  }

  // -------------------------------------------------------------- « Le Tromblon » (iteration 103)

  /** Sprays of players' Tromblons so far, and the tanks their marbles blew up (the tests read them). */
  sprays = 0;
  marbleHits = 0;
  /** « L’Aimant de poche » (iteration 104): foes' shells bent away by a magnet field (the bilan and the tests read it). */
  repels = 0;
  /** « Le Cadeau » (iteration 113): gifts torn open on this table (the tests read it). */
  gifts = 0;
  /** « Le Parapluie » (iteration 110): foes' shells sent back by an umbrella (the bilan and the tests read it). */
  brollies = 0;

  /**
   * Tank t's Tromblon goes off: a fan of marbles out of its flared barrel, all of one volley (they never meet one another,
   * and they hurt a tank that takes several hits only once between them). The crates still count: heavy marbles go
   * through cork, ghost ones through their first wall, and a « Tir en éventail » opens the fan wider.
   */
  spray(t: Tank): boolean {
    t.fireCd = t.spec.fireCd;
    t.reveal = NIGHT_REVEAL;
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + 0.22;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    this.sprays++;
    this.events.push(['shot', r2(x), r2(y), r2(t.turret), SHELL_MARBLE | (t.buffs.heavy ? SHELL_HEAVY : 0) | (ghostGun(t) ? SHELL_GHOST : 0), t.id]);
    if (bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) {
      this.events.push(['pop', r2(x), r2(y)]);
      return true;
    }
    const bounces = t.spec.bounces + (t.buffs.bounce > 0 ? 1 : 0) + (t.kind === 'player' ? this.playerBounces : 0);
    const heavy = t.buffs.heavy ? true : undefined;
    const cork = heavy || (t.ranks && t.ranks[0] >= 3) ? true : undefined;
    const ghost = ghostGun(t) ? 1 : undefined;
    const volley = this.nextId, struck: number[] = [];
    for (const a of marbleAngles(t.turret, t.buffs.fan > 0)) {
      const ex = Math.cos(a), ey = Math.sin(a);
      const fx = t.x + ex * tip, fy = t.y + ey * tip;
      if (bulletBlocked(this.tiles, fx, fy, BULLET_R)) continue;
      this.bullets.push({ id: this.nextId++, owner: t.id, x: fx, y: fy, vx: ex * MARBLE_SPEED, vy: ey * MARBLE_SPEED, bounces, rocket: false, dead: false, volley, cork, heavy, ghost, roll: 0, struck });
    }
    return true;
  }

  // -------------------------------------------------------------- « L’Obusier » (iteration 95)

  /** Cannonballs lobbed by players' Obusiers so far (the tests read it). */
  gunLobs = 0;

  /** Cannonballs of tank t's Obusier still in the air. */
  ownLobs(t: Tank) {
    let n = 0;
    for (const lb of this.lobs) if (lb.gun && lb.owner === t.id) n++;
    return n;
  }

  /**
   * « L’Obusier »: lob a cannonball along the turret, onto the spot the mouse points at (t.aimD tiles out, clamped), over
   * everything. Two in the air at a time; a « Tir en éventail » crate adds two more, side by side.
   */
  lobGun(t: Tank): boolean {
    if (t.fireCd > 0 || this.ownLobs(t) >= t.spec.maxBullets) return false;
    t.fireCd = t.spec.fireCd;
    const aim = t.turret;
    const spot = obusSpot(t.x, t.y, aim, t.aimD);
    const lb = this.lob(t, spot.x, spot.y, OBUS_FLIGHT);
    lb.gun = true;
    t.turret = aim; // (lob() turns the turret to the spot: the same angle, unless the table's edge clamped it)
    this.gunLobs++;
    if (t.buffs.fan > 0) {
      const px = -Math.sin(aim), py = Math.cos(aim);
      for (const k of [-1, 1]) {
        const x = Math.max(0.6, Math.min(W - 0.6, spot.x + px * k * OBUS_FAN)), y = Math.max(0.6, Math.min(H - 0.6, spot.y + py * k * OBUS_FAN));
        const extra = this.lob(t, r2(x), r2(y), OBUS_FLIGHT + 0.08);
        extra.gun = true;
        t.turret = aim;
      }
    }
    return true;
  }

  /** Where an AI-driven Obusier lobs next (undefined: no foe in reach, or only next to its friends or itself). */
  gunSpot(t: Tank): Pt | undefined {
    const foes = this.tanks.filter((o) => {
      if (!o.alive || o.team === t.team || under(o) || !this.canSee(t, o) || o.kind === 'fort') return false;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      return d >= OBUS_MIN + 0.3 && d <= OBUS_MAX;
    });
    if (!foes.length) return undefined;
    // a foe out of the straight line first: that is what the Obusier is for
    foes.sort((a, b) => (this.lineClear(t.x, t.y, a.x, a.y) ? 1 : 0) - (this.lineClear(t.x, t.y, b.x, b.y) ? 1 : 0) || Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y));
    const f = foes[0];
    const lead = Math.random() < 0.5 ? 0.6 * Math.random() : 0;
    const x = r2(Math.max(0.6, Math.min(W - 0.6, f.x + Math.cos(f.body) * lead)));
    const y = r2(Math.max(0.6, Math.min(H - 0.6, f.y + Math.sin(f.body) * lead)));
    const d = Math.hypot(x - t.x, y - t.y);
    if (d < OBUS_MIN || d > OBUS_MAX) return undefined;
    if (this.tanks.some((o) => o.alive && o.team === t.team && Math.hypot(o.x - x, o.y - y) < MORTAR_BLAST + o.r + 0.6)) return undefined;
    return { x, y };
  }

  /** An AI-driven Obusier (a teammate, a rival, a hero of the videos) lobs at (x, y) now. */
  gunAt(t: Tank, x: number, y: number): boolean {
    const keepT = t.turret, keepD = t.aimD;
    t.turret = Math.atan2(y - t.y, x - t.x);
    t.aimD = Math.hypot(x - t.x, y - t.y);
    const ok = this.lobGun(t);
    if (!ok) t.turret = keepT;
    t.aimD = keepD;
    return ok;
  }

  // -------------------------------------------------------------- « Le Boomerang » (iteration 89)

  /** Boomerangs thrown so far, and caught back by their tank (for the tests). */
  boomsThrown = 0;
  boomsCaught = 0;

  /**
   * Make a shell just fired along `aim` a boomerang: a player swings it out in an arc that crosses the aim line where the
   * mouse points; the AI throws it straight out and back (its aim follows straight lines).
   */
  boomify(b: Bullet, t: Tank, aim: number, sp: number, curved = !t.ai || !!t.roo) {
    const th = boomThrow(aim, t.aimD, curved, sp, Math.hypot(b.x - t.x, b.y - t.y), t.roo ? t.roo.side : 1); // « Le Kangourou » (iteration 90): its side of the swing
    b.vx = Math.cos(th.ang) * sp;
    b.vy = Math.sin(th.ang) * sp;
    b.boom = { age: 0, turn: th.turn, out: th.out, back: false };
    this.boomsThrown++;
  }

  /** Throw a boomerang from tank t along `aim`, `reach` tiles out, whatever its cannon (the videos' heroes). */
  throwBoomerang(t: Tank, aim: number, reach: number, curved = true): boolean {
    if (!t.alive) return false;
    const keepW = t.weapon, keepD = t.aimD, keepAi = t.ai;
    t.weapon = 'boomerang'; t.aimD = reach; t.turret = aim; t.fireCd = 0;
    if (curved) t.ai = undefined;
    const n = this.bullets.length;
    const ok = this.tryFire(t);
    t.weapon = keepW; t.aimD = keepD; t.ai = keepAi;
    return ok && this.bullets.length > n;
  }

  /** A boomerang steers: a steady arc on the way out, then home to its tank. True when it dropped (too old). */
  boomSteer(b: Bullet, dt: number): boolean {
    const st = b.boom!;
    st.age += dt;
    if (st.age > BOOM_LIFE) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); return true; }
    let rot = 0;
    if (!st.back) {
      rot = st.turn * dt;
      if (st.age >= st.out) { st.back = true; this.events.push(['boomerang', r2(b.x), r2(b.y), b.owner, 0]); }
    } else {
      const o = this.tankById(b.owner);
      if (o && o.alive) {
        const sp = Math.hypot(b.vx, b.vy);
        const dist = Math.hypot(o.x - b.x, o.y - b.y);
        const want = angDiff(Math.atan2(b.vy, b.vx), Math.atan2(o.y - b.y, o.x - b.x));
        const max = Math.max(BOOM_HOME, (1.6 * sp) / Math.max(0.4, dist)) * dt;
        rot = Math.max(-max, Math.min(max, want));
      }
    }
    if (rot) {
      const c = Math.cos(rot), s = Math.sin(rot);
      const vx = b.vx * c - b.vy * s;
      b.vy = b.vx * s + b.vy * c;
      b.vx = vx;
    }
    return false;
  }

  /** Home: its tank catches it, and may throw it again at once. */
  catchBoom(t: Tank, b: Bullet) {
    b.dead = true;
    t.fireCd = 0;
    this.boomsCaught++;
    this.events.push(['boomerang', r2(b.x), r2(b.y), t.id, 1]);
  }

  // -------------------------------------------------------------- « Le Kangourou » (iteration 90)

  /** Boomerangs the Kangourous threw (the tests read it). */
  rooThrows = 0;
  /** « Le Scarabée » (iteration 94): its trips under the table so far (for the tests). */
  scarabDives = 0;

  /** It looks for a curved throw at one of its nearest foes; none: it turns its gun toward the nearest and keeps driving. */
  private rooThink(t: Tank, foe: Tank) {
    const ai = t.ai!;
    ai.arc = this.rooArc(t);
    if (ai.arc) { ai.aim = ai.arc.aim; ai.aimValid = true; }
    else { ai.aimValid = false; ai.aim = Math.atan2(foe.y - t.y, foe.x - t.x); }
  }

  /**
   * A curved throw that reaches a foe: for each of its nearest foes in sight (between ROO_MIN and BOOM_MAX tiles), the arc
   * swinging out on its favourite side first, then the other one. Undefined: no clean arc this time.
   */
  rooArc(t: Tank): RooArc | undefined {
    const st = t.roo;
    if (!st) return undefined;
    const foes: [Tank, number][] = [];
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || !this.canSee(t, o)) continue;
      if (this.petard && !this.petardFoe(t, o)) continue;
      if (this.chairs && !this.chairFoe(t, o)) continue;
      if (this.hide && !this.hideFoe(t, o)) continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y);
      if (d >= ROO_MIN && d <= BOOM_MAX) foes.push([o, d]);
    }
    foes.sort((a, b) => a[1] - b[1]);
    for (const [o, d] of foes.slice(0, ROO_TRIES)) {
      const aim = Math.atan2(o.y - t.y, o.x - t.x);
      for (const side of [st.side, -st.side]) if (this.arcClear(t, aim, d, side)) return { aim, side, reach: d, foe: o.id };
    }
    return undefined;
  }

  /** Does a boomerang thrown from t along `aim`, `reach` tiles out, swinging to `side`, meet a foe before a wall or a friend? */
  arcClear(t: Tank, aim: number, reach: number, side: number): boolean {
    const tip = t.r + 0.22;
    let x = t.x + Math.cos(aim) * tip, y = t.y + Math.sin(aim) * tip;
    if (bulletBlocked(this.tiles, x, y, BULLET_R)) return false;
    const th = boomThrow(aim, reach, true, BULLET_SPEED, tip, side);
    let ang = th.ang;
    const step = BULLET_SPEED * ROO_STEP;
    for (let s = 0; s < th.out + 0.3; s += ROO_STEP) {
      x += Math.cos(ang) * step; y += Math.sin(ang) * step;
      ang += th.turn * ROO_STEP;
      if (!inTable(x, y) || bulletBlocked(this.tiles, x, y, BULLET_R)) return false;
      for (const o of this.tanks) {
        if (!o.alive || o === t || under(o)) continue;
        const r = o.r + BULLET_R;
        if ((o.x - x) ** 2 + (o.y - y) ** 2 < r * r) return o.team !== t.team;
      }
    }
    return false;
  }

  /** It throws along the arc it found (a little shaky), then swings the next one to the other side. */
  rooThrow(t: Tank, arc: RooArc): boolean {
    const st = t.roo!;
    const keep = t.turret;
    t.aimD = arc.reach;
    st.side = arc.side;
    t.turret = arc.aim + (Math.random() * 2 - 1) * t.spec.aimError;
    const n = this.bullets.length;
    this.tryFire(t);
    t.turret = keep;
    t.aimD = undefined;
    if (this.bullets.length <= n) return false;
    st.thrown++;
    st.side = -st.side;
    this.rooThrows++;
    return true;
  }

  // -------------------------------------------------------------- « Le Pêcheur » (iteration 74)

  /**
   * Does the Pêcheur's barrel point straight at a foe, no wall in between (a net does not bounce)? Otherwise its gun fires
   * a plain shell (a bank shot, say) and the net waits for a straight line.
   */
  netLine(t: Tank): boolean {
    const segs = castRicochet(this.tiles, t.x, t.y, t.turret, 0, 14);
    const s = segs[0];
    if (!s) return false;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || o.chill !== undefined) continue;
      if (segCircle(s, o.x, o.y, o.r + NET_R) >= 0) return true;
    }
    return false;
  }

  /** Its gun casts a net instead of a shell: slow, straight, it snags on the first wall it meets. */
  castNet(t: Tank): boolean {
    t.fireCd = t.spec.fireCd;
    t.fish!.cd = NET_EVERY;
    t.reveal = NIGHT_REVEAL;
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + 0.22;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    this.events.push(['shot', r2(x), r2(y), r2(t.turret), SHELL_NET, t.id]);
    if (bulletBlocked(this.tiles, x, y, BULLET_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, BULLET_R)) {
      this.events.push(['snag', r2(x), r2(y), r2(t.turret)]);
      return true;
    }
    this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * NET_SPEED, vy: dy * NET_SPEED, bounces: 0, rocket: false, dead: false, net: true });
    return true;
  }

  /**
   * A net meets the tank o: it flies on past the Pêcheur's own side (false); a foe is caught in it for NET_TIME seconds,
   * unless a shield tears it (spent) or the foe is still in its grace time. True: the net is spent.
   */
  netTank(o: Tank, b: Bullet): boolean {
    const owner = this.tankById(b.owner);
    if (o.id === b.owner || (owner && owner.team === o.team)) return false;
    b.dead = true;
    if (o.buffs.invuln > 0 || o.boss || o.rail || o.car) { this.events.push(['snag', r2(b.x), r2(b.y), r2(Math.atan2(b.vy, b.vx))]); return true; }
    if (o.buffs.shield) {
      o.buffs.shield = false;
      o.buffs.invuln = 0.5;
      if (o.ranks && o.ranks[2] >= 3) o.reshield = RESHIELD_SECONDS; // « Bouclier qui revient »
      this.events.push(['shield', r2(o.x), r2(o.y), o.id]);
      this.events.push(['snag', r2(b.x), r2(b.y), r2(Math.atan2(b.vy, b.vx))]);
      return true;
    }
    o.chill = Math.max(o.chill ?? 0, NET_TIME); o.dizzy = o.bubbled = undefined;
    o.netted = true;
    o.vx = o.vy = 0;
    if (o.ai) { o.ai.dodgeT = 0; o.ai.path = []; }
    this.events.push(['net', r2(o.x), r2(o.y), o.id, b.owner]);
    return true;
  }

  // -------------------------------------------------------------- « Le Yo-yo » (iteration 80)

  /** Its gun throws the yo-yo straight ahead (on the string: no bounce). True even when the barrel is against a wall (the yo-yo bumps and drops). */
  throwYoyo(t: Tank, pierce = false): boolean {
    t.fireCd = t.spec.fireCd;
    t.reveal = NIGHT_REVEAL;
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + YOYO_R + 0.03;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    this.events.push(['shot', r2(x), r2(y), r2(t.turret), SHELL_YOYO, t.id]);
    if (bulletBlocked(this.tiles, x, y, YOYO_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.6, t.y + dy * t.r * 0.6, YOYO_R)) {
      this.events.push(['pop', r2(x), r2(y)]);
      return true;
    }
    this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * YOYO_SPEED, vy: dy * YOYO_SPEED, bounces: 0, rocket: false, dead: false, yoyo: { back: false, out: 0, life: YOYO_LIFE, hit: [], pierce: pierce || undefined } });
    return true;
  }

  /** Its yo-yo is out: it holds still, the turret following the string (false when the yo-yo is home). */
  yoyoHold(t: Tank): boolean {
    const b = this.bullets.find((o) => o.yoyo && o.owner === t.id && !o.dead);
    if (!b) return false;
    t.turret = rotateToward(t.turret, Math.atan2(b.y - t.y, b.x - t.x), t.spec.turretSpeed * 2 * DT);
    return true;
  }

  /** The string pulls the yo-yo back toward its tank (the same line it flew out on, as long as the tank held still). */
  turnYoyo(b: Bullet) {
    const st = b.yoyo!;
    if (st.back) return;
    st.back = true;
    b.vx = -b.vx; b.vy = -b.vy;
    this.events.push(['yoyo', r2(b.x), r2(b.y), b.owner, 0]);
  }

  /** The yo-yo moves out, or back toward its tank (it does not bounce, nothing bends its way: it is on a string). */
  yoyoStep(b: Bullet, dt: number) {
    const st = b.yoyo!;
    const o = this.tankById(b.owner);
    st.life -= dt;
    if (!o || !o.alive || st.life <= 0) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); return; } // the string is cut: it drops
    if (st.back) {
      const dx = o.x - b.x, dy = o.y - b.y, d = Math.hypot(dx, dy);
      if (d < o.r + YOYO_R + 0.05) { b.dead = true; this.events.push(['yoyo', r2(b.x), r2(b.y), b.owner, 1]); if (st.crate !== undefined) this.landCrate(o, st.crate); return; } // home: caught in the barrel
      b.vx = (dx / d) * YOYO_SPEED; b.vy = (dy / d) * YOYO_SPEED;
    }
    const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
    if (bulletBlocked(this.tiles, nx, ny, YOYO_R)) {
      if (st.back) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); return; } // something rose across its way home: the string snaps
      // it knocks on whatever it meets (switches, lamps, the lighthouse, dominoes, snowmen), like a shell, and comes back
      const axis: 0 | 1 = bulletBlocked(this.tiles, nx, b.y, YOYO_R) ? 0 : 1;
      const hx = axis === 0 ? nx : b.x, hy = axis === 0 ? b.y : ny;
      if (this.gates) this.pressSwitch(hx, hy, b.owner);
      if (this.lamps.length) this.hitLamp(hx, hy, b.owner);
      if (this.beacons.length) this.hitBeacon(hx, hy, b.owner);
      if (this.dominos) this.hitDomino(hx, hy, dominoDir(axis, b.vx, b.vy), b.owner, YOYO_R);
      if (this.snowmen) this.hitSnowman(hx, hy, false);
      this.events.push(['bounce', r2(b.x), r2(b.y)]);
      this.turnYoyo(b);
      return;
    }
    b.x = nx; b.y = ny;
    if (st.crate === undefined && this.bonuses.length) this.hookCrate(b);
    if (!st.back) {
      st.out += YOYO_SPEED * dt;
      if (st.out >= YOYO_REACH) this.turnYoyo(b);
    }
  }

  /** The yo-yo meets the tank o: its own tank is never hurt; a foe is struck (once), and the yo-yo comes back. */
  yoyoTank(o: Tank, b: Bullet) {
    const st = b.yoyo!;
    if (o.id === b.owner || st.hit.includes(o.id)) return;
    st.hit.push(o.id);
    const owner = this.tankById(b.owner);
    const friendly = owner && owner.team === o.team;
    if ((o.kind === 'fort' || o.kind === 'turret') && friendly) { this.turnYoyo(b); return; } // it thuds into a friendly palisade
    if ((o.kind === 'rampart' || o.kind === 'train' || o.kind === 'plow') && this.shieldFaces(o, b.x, b.y)) { this.events.push(['deflect', r2(b.x), r2(b.y), o.id]); this.turnYoyo(b); return; }
    if (o.mag?.on) { this.catchShell(o, b); return; } // the Aimant snatches it off its string
    this.killTank(o, owner, KO_YOYO, st.back ? 1 : 0);
    if (!st.pierce) this.turnYoyo(b); // a player's yo-yo (iteration 81) flies on through
  }

  /** « Le yo-yo de poche » (iteration 81): the yo-yo hooks the first crate it brushes (not one still dropping in). */
  hookCrate(b: Bullet) {
    for (const c of this.bonuses) {
      if (c.dead || c.hook !== undefined || c.t < 0.5) continue;
      if ((c.x - b.x) ** 2 + (c.y - b.y) ** 2 > YOYO_HOOK * YOYO_HOOK) continue;
      c.hook = b.id;
      b.yoyo!.crate = c.id;
      this.events.push(['yoyo', r2(c.x), r2(c.y), b.owner, 2]);
      return;
    }
  }

  /** A hooked crate follows its yo-yo (false: nothing else moves it); the string was cut: it drops where it is (true: a crate on the floor again), or breaks if that is not floor (false). */
  carryCrate(c: Bonus): boolean {
    const b = this.bullets.find((o) => o.id === c.hook && !o.dead);
    if (b) { c.x = b.x; c.y = b.y; return false; }
    c.hook = undefined;
    const cx = Math.floor(c.x), cy = Math.floor(c.y);
    if (cx < 1 || cy < 1 || cx >= W - 1 || cy >= H - 1 || this.tiles[cy * W + cx] !== Tile.Empty) { c.dead = true; this.events.push(['pop', r2(c.x), r2(c.y)]); return false; }
    c.t = Math.min(c.t, BONUS_LIFE - 4); // a few seconds to go and get it
    return true;
  }

  /** The yo-yo is home with its crate: a player gets the bonus (and the point of a hunt), a Yo-yo swallows it. */
  landCrate(t: Tank, id: number) {
    const c = this.bonuses.find((o) => o.id === id && !o.dead);
    if (!c) return;
    c.dead = true;
    c.x = t.x; c.y = t.y;
    if (t.kind !== 'player') { this.events.push(['yoyo', r2(t.x), r2(t.y), t.id, 3]); return; }
    this.giveBonus(t, c.kind);
    if (this.hunt) this.huntScore(t, c);
    this.events.push(['bonus', r2(t.x), r2(t.y), BONUS_KINDS.indexOf(c.kind), t.id]);
  }

  // -------------------------------------------------------------- « Le Quilleur » (iteration 77)

  /** Its gun rolls a bowling ball instead of a shell (false, and a plain shell, when the ball has no room to leave the barrel). */
  rollBall(t: Tank): boolean {
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + BOWL_R + 0.04;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    if (bulletBlocked(this.tiles, x, y, BOWL_R) || bulletBlocked(this.tiles, t.x + dx * t.r * 0.7, t.y + dy * t.r * 0.7, BOWL_R)) return false;
    t.fireCd = t.spec.fireCd;
    t.bowl!.cd = BOWL_EVERY;
    t.reveal = NIGHT_REVEAL;
    this.events.push(['shot', r2(x), r2(y), r2(t.turret), SHELL_BOWL, t.id]);
    this.bullets.push({ id: this.nextId++, owner: t.id, x, y, vx: dx * BOWL_SPEED, vy: dy * BOWL_SPEED, bounces: BOWL_BOUNCES, rocket: false, dead: false, bowl: true, struck: [] });
    return true;
  }

  // -------------------------------------------------------------- « Le Lanceur » (iteration 88)

  /** Where a top launched from t's turret starts (and whether it has room there). */
  private launchSpot(t: Tank): [number, number, boolean] {
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    const tip = t.r + TOP_R + 0.06;
    const x = t.x + dx * tip, y = t.y + dy * tip;
    const free = inTable(x, y) && !this.ballBlocked(x, y, TOP_R) && !this.ballBlocked(t.x + dx * t.r * 0.8, t.y + dy * t.r * 0.8, TOP_R * 0.8);
    return [x, y, free];
  }

  /** It pulls the cord instead of firing (false, and a plain shell, when the table is full of tops or the way is blocked). */
  startLaunch(t: Tank): boolean {
    const st = t.launch!;
    if (this.tops.length >= LAUNCH_ALL || this.tops.filter((p) => p.owner === t.id).length >= LAUNCH_OWN) return false;
    const [x, y, free] = this.launchSpot(t);
    if (!free) return false;
    st.warn = LAUNCH_WARN;
    st.cd = LAUNCH_EVERY;
    t.fireCd = t.spec.fireCd;
    t.vx = t.vy = 0;
    this.events.push(['launch', r2(x), r2(y), t.id, r2(t.turret), 0]);
    return true;
  }

  /** The cord is pulled: it holds still, and when the time is up the top flies down its gun's line, fast. */
  pullCord(t: Tank) {
    const st = t.launch!;
    t.vx = t.vy = 0;
    st.warn -= DT;
    if (st.warn > 0) return;
    st.warn = 0;
    const [x, y, free] = this.launchSpot(t);
    if (!free || this.tops.length >= LAUNCH_ALL) { this.events.push(['launch', r2(x), r2(y), t.id, r2(t.turret), 2]); return; } // the top falls in its cradle
    const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
    this.tops.push({ id: this.nextId++, x, y, vx: dx * TOP_FAST, vy: dy * TOP_FAST, wob: TOP_WOBBLE[0] + Math.random(), last: t.id, life: TOP_LIFE, owner: t.id });
    this.topSafe.set(t.id, Math.max(this.topSafe.get(t.id) ?? 0, LAUNCH_SAFE));
    this.topsLaunched++;
    t.reveal = NIGHT_REVEAL;
    this.events.push(['launch', r2(x), r2(y), t.id, r2(t.turret), 1]);
    if (t.ai) { t.ai.stuckT = 0; t.ai.lastX = t.x; t.ai.lastY = t.y; }
  }

  /** The ball rolls into the tank o: its own side lets it past; a foe is knocked down (once), and the ball rolls on. */
  bowlTank(o: Tank, b: Bullet) {
    const owner = this.tankById(b.owner);
    if (o.id === b.owner || (owner && owner.team === o.team)) return;
    const hit = (b.struck ??= []);
    if (hit.includes(o.id)) return;
    hit.push(o.id);
    const was = o.alive;
    this.killTank(o, owner, KO_BOWL, b.hits ?? 0);
    this.events.push(['strike', r2(o.x), r2(o.y), o.id, was && !o.alive ? hit.length : 0]);
  }

  /** The ball stops and rolls apart (out of bounces, split by a heavy shell, or caught in a mine's blast). */
  splitBall(b: Bullet) {
    b.dead = true;
    this.events.push(b.snow ? ['split', r2(b.x), r2(b.y), 1] : ['split', r2(b.x), r2(b.y)]); // 1: a ball of snow (iteration 107), it bursts into snow
  }

  tryMine(t: Tank): boolean {
    if (t.mineCd > 0) return false;
    // « Détonateur » (iteration 52): with remote mines on the table, the mine key sets them all off instead
    if (this.detonate(t)) { t.mineCd = 0.6; return true; }
    if (this.ownMines(t) >= t.spec.mines) return false;
    for (const m of this.mines) if (!m.dead && Math.hypot(m.x - t.x, m.y - t.y) < MINE_R * 3) return false;
    t.mineCd = 0.6;
    const blast = t.ranks && t.ranks[1] >= 2 ? MINE_BLAST * BIG_BLAST : undefined;
    const remote = t.buffs.remote ? true : undefined;
    this.mines.push({ id: this.nextId++, owner: t.id, team: t.team, x: t.x, y: t.y, t: 0, fuse: -1, dead: false, blast, remote });
    this.events.push(remote ? ['mineSet', r2(t.x), r2(t.y), 1] : ['mineSet', r2(t.x), r2(t.y)]);
    if (this.roll(t.id, 4) === 0) this.botSay(t, EMOTE_ATTENTION); // an AI teammate or rival warns about its own mine
    return true;
  }

  /** « Détonateur » (iteration 52): every remote mine of t still waiting is lit (a very short fuse); false when it had none. */
  detonate(t: Tank): boolean {
    let n = 0;
    for (const m of this.mines) {
      if (m.dead || !m.remote || m.owner !== t.id || m.fuse >= 0) continue;
      m.fuse = REMOTE_FUSE;
      this.events.push(['detonate', r2(m.x), r2(m.y), t.id]);
      n++;
    }
    return n > 0;
  }

  /** A waiting remote mine of t, when setting it off now would catch a foe and spare t and its friends (the AI's trigger finger). */
  remoteWorth(t: Tank): boolean {
    let worth = false;
    for (const m of this.mines) {
      if (m.dead || !m.remote || m.owner !== t.id || m.fuse >= 0) continue;
      const R = (m.blast ?? MINE_BLAST) + 0.1;
      for (const o of this.tanks) {
        if (!o.alive || under(o)) continue;
        const d = Math.hypot(o.x - m.x, o.y - m.y);
        if (o.team === t.team && d < R + 0.5) return false; // never with a friend (or itself) in the blast
        if (o.team !== t.team && d < R - 0.15) worth = true;
      }
    }
    return worth;
  }

  // -------------------------------------------------------------- « Le Tortillard » (iteration 49)

  /** Lay the loop of rails (flat closed [x, y…] points) before the train is put on the table. */
  setRail(pts?: number[]) {
    if (!pts || pts.length < 6) { this.rail = undefined; return; }
    const cum = [0];
    const n = pts.length / 2;
    for (let i = 1; i <= n; i++) {
      const a = (i - 1) % n, b = i % n;
      cum.push(cum[i - 1] + Math.hypot(pts[b * 2] - pts[a * 2], pts[b * 2 + 1] - pts[a * 2 + 1]));
    }
    this.rail = { pts: pts.slice(), cum, len: cum[n] };
  }

  /** The point at arc length s along the rails (any s: it wraps round). */
  railAt(s: number): [number, number] {
    const r = this.rail!;
    const n = r.pts.length / 2;
    s = ((s % r.len) + r.len) % r.len;
    let lo = 0, hi = n; // last i with cum[i] <= s
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (r.cum[mid] <= s) lo = mid; else hi = mid; }
    const a = lo, b = (lo + 1) % n;
    const seg = r.cum[lo + 1] - r.cum[lo] || 1, u = (s - r.cum[lo]) / seg;
    return [r.pts[a * 2] + (r.pts[b * 2] - r.pts[a * 2]) * u, r.pts[a * 2 + 1] + (r.pts[b * 2 + 1] - r.pts[a * 2 + 1]) * u];
  }

  /** Which way the rails run at arc length s (radians), smoothed over the corners. */
  railAngle(s: number): number {
    const [x0, y0] = this.railAt(s - 0.3), [x1, y1] = this.railAt(s + 0.3);
    return Math.atan2(y1 - y0, x1 - x0);
  }

  /** The locomotive is set on the rails at the spot nearest to where it was put. */
  putOnRail(t: Tank) {
    if (!this.rail) return; // no rails on this table: it stands still, a plain (if tough) target
    const r = this.rail;
    let best = 0, bd = Infinity;
    for (let s = 0; s < r.len; s += 0.1) {
      const [x, y] = this.railAt(s);
      const d = (x - t.x) ** 2 + (y - t.y) ** 2;
      if (d < bd) { bd = d; best = s; }
    }
    t.rail = { s: best, dir: 1, v: 0, next: TRAIN_REVERSE_FIRST + Math.random() * 3 };
    [t.x, t.y] = this.railAt(best);
    t.body = t.turret = this.railAngle(best);
    if (t.boss) t.boss.warn = 0.9; // a whistle, and off it goes
  }

  /** A wagon hooks up behind the last car of the latest locomotive. */
  hookWagon(t: Tank) {
    const loco = [...this.tanks].reverse().find((o) => o.rail);
    if (!loco) return;
    const k = this.tanks.filter((o) => o.car?.loco === loco.id).length;
    t.car = { loco: loco.id, k, off: TRAIN_GAP + k * WAGON_GAP };
    this.placeWagon(t);
    t.turret = t.body + Math.PI / 2 * (k % 2 ? 1 : -1); // their little cannons look out on either side
  }

  /** Put a wagon in its slot behind its locomotive (once the locomotive is gone, it stays where it is). */
  placeWagon(t: Tank) {
    const loco = this.tankById(t.car!.loco);
    if (!loco?.rail || !this.rail) return;
    [t.x, t.y] = this.railAt(loco.rail.s - t.car!.off);
    t.body = this.railAngle(loco.rail.s - t.car!.off);
    t.vx = t.vy = 0;
  }

  /** The car at the head of the train the way it is going: the locomotive, or backing up, its last wagon (and the heading). */
  trainLead(loco: Tank): [Tank, number, number] {
    let lead = loco;
    if (loco.rail!.v < 0) {
      for (const o of this.tanks) if (o.alive && o.car?.loco === loco.id && o.car.off > (lead.car?.off ?? 0)) lead = o;
    }
    const a = lead.body + (loco.rail!.v < 0 ? Math.PI : 0);
    return [lead, Math.cos(a), Math.sin(a)];
  }

  /**
   * The Tortillard runs round its rails: it speeds up to its cruising speed, now and then stops whistling and sets off
   * the other way (more often once enraged), pulls its wagons behind it (they close up when one is destroyed) and
   * runs over any foe standing in front of its leading car.
   */
  updateTrain(t: Tank) {
    const rs = t.rail!, bs = t.boss!;
    t.vx = t.vy = 0;
    if (!this.rail) return;
    const rage = bs.rage ? 1 : 0;
    if (bs.warn > 0) {
      // stopped, whistling: once the steam is up, off the other way (or, at the start, forward)
      rs.v = Math.sign(rs.v) * Math.max(0, Math.abs(rs.v) - TRAIN_ACCEL * 2 * DT);
      bs.warn -= DT;
      if (bs.warn <= 0) this.events.push(['toot', r2(t.x), r2(t.y), t.id]);
    } else {
      rs.next -= DT;
      if (rs.next <= 0) {
        // time to reverse: brake and whistle first
        const [a, b] = TRAIN_REVERSE_EVERY[rage];
        rs.next = a + Math.random() * (b - a);
        rs.dir = -rs.dir;
        bs.warn = TRAIN_STOP;
        this.events.push(['toot', r2(t.x), r2(t.y), t.id]);
      } else {
        const want = rs.dir * TRAIN_SPEED[rage];
        rs.v += Math.max(-TRAIN_ACCEL * DT, Math.min(TRAIN_ACCEL * DT, want - rs.v));
      }
    }
    rs.s = ((rs.s + rs.v * DT) % this.rail.len + this.rail.len) % this.rail.len;
    [t.x, t.y] = this.railAt(rs.s);
    t.body = t.turret = this.railAngle(rs.s);
    // the wagons follow: the ones left close the gaps
    const cars = this.tanks.filter((o) => o.alive && o.car?.loco === t.id).sort((a, b) => a.car!.k - b.car!.k);
    cars.forEach((c, i) => {
      const want = TRAIN_GAP + i * WAGON_GAP;
      if (c.car!.off > want) c.car!.off = Math.max(want, c.car!.off - WAGON_CLOSE * DT);
      this.placeWagon(c);
    });
    // and whoever stands on the track in front of it is run over
    if (Math.abs(rs.v) < TRAIN_RAM_SPEED) return;
    const [lead, hx, hy] = this.trainLead(t);
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o)) continue;
      const rx = o.x - lead.x, ry = o.y - lead.y;
      const d = Math.hypot(rx, ry);
      if (d >= lead.r + o.r - 0.04 || rx * hx + ry * hy < d * 0.3) continue;
      this.killTank(o, t, KO_TRAIN);
    }
  }

  /** The locomotive is destroyed: its wagons come off the rails with it (credited to the same shooter). */
  derail(t: Tank, killer: Tank | undefined) {
    for (const o of this.tanks) {
      if (!o.alive || o.car?.loco !== t.id) continue;
      o.buffs.invuln = 0;
      o.buffs.shield = false;
      o.hp = 1;
      this.killTank(o, killer);
    }
  }

  separateTanks() {
    const alive = this.tanks.filter((t) => t.alive && !under(t));
    for (let i = 0; i < alive.length; i++) {
      for (let j = i + 1; j < alive.length; j++) {
        const a = alive[i], b = alive[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        const min = a.r + b.r;
        if (d >= min) continue;
        if (d < 1e-6) { dx = 1; dy = 0; } else { dx /= d; dy /= d; }
        const push = (min - d) / 2;
        // static tanks don't budge, and the big boss shoves the small ones aside
        const aStatic = a.spec.speed === 0 || a.r > b.r + 0.1, bStatic = b.spec.speed === 0 || b.r > a.r + 0.1;
        const ka = aStatic ? 0 : bStatic ? 2 : 1, kb = bStatic ? 0 : aStatic ? 2 : 1;
        a.x -= dx * push * ka; a.y -= dy * push * ka;
        b.x += dx * push * kb; b.y += dy * push * kb;
        [a.x, a.y] = resolveCircle(this.tiles, a.x, a.y, a.r);
        [b.x, b.y] = resolveCircle(this.tiles, b.x, b.y, b.r);
      }
    }
  }

  stepBullets(dt: number) {
    const windy = this.wind !== undefined, [gx, gy] = this.gust;
    const magnets = this.tanks.some((t) => t.alive && t.mag?.on);
    if (magnets) this.magnetPull(dt);
    if (this.tanks.some((t) => t.alive && t.buffs.magnet)) this.repelShells(dt); // « L’Aimant de poche » (iteration 104)
    const rays: Bullet[] = []; // « Le Prisme » (iteration 126): the twins born this step, on the table from the next one
    for (const b of this.bullets) {
      if (b.dead) continue;
      if (b.yoyo) { this.yoyoStep(b, dt); continue; } // « Le Yo-yo » (iteration 80): on its string, nothing else moves it
      if (b.jug === JUG_UP) { this.jugStep(b); continue; } // « Le Jongleur » (iteration 128): in the air over its head, nothing else moves it
      if (b.roll !== undefined) { // « Le Tromblon » (iteration 103): the marble slows down as it rolls, then stops and pops
        b.roll += dt;
        if (b.roll >= MARBLE_LIFE) { b.dead = true; this.events.push(['marble', r2(b.x), r2(b.y), b.owner]); continue; }
        const k = Math.exp(-MARBLE_DRAG * dt);
        b.vx *= k; b.vy *= k;
      }
      if (b.bubble !== undefined) { // « Le Lance-bulles » (iteration 112): it wobbles along its line, then bursts by itself
        const age0 = b.bubble;
        b.bubble += dt;
        if (b.bubble >= BUBBLE_LIFE) { this.burstBubble(b); continue; }
        const sp = Math.hypot(b.vx, b.vy) || 1, sway = bubbleSway(b.bubble, b.id) - bubbleSway(age0, b.id);
        const sx = (-b.vy / sp) * sway, sy = (b.vx / sp) * sway;
        if (!bulletBlocked(this.tiles, b.x + sx, b.y + sy, BULLET_R)) { b.x += sx; b.y += sy; }
      }
      if (b.boom && this.boomSteer(b, dt)) continue; // « Le Boomerang » (iteration 89): it swings round and comes home
      if (b.plane !== undefined && this.planeStep(b, dt)) continue; // « L’Avion en papier » (iteration 121): it flies where its pilot aims
      if (windy && !b.bowl) [b.vx, b.vy] = bend(b.vx, b.vy, gx, gy, dt); // the wind bends it, never speeds it up (not the heavy bowling ball)
      if (b.leap !== undefined) { this.leapStep(b, dt); continue; } // « Les tremplins » (iteration 125): in the air, over everything low
      let bounced = false;
      const ox = b.x, oy = b.y;
      if (b.ghost && this.ghostStep(b, dt)) continue; // « Passe-muraille » (iteration 52): through the wall, not off it
      const nx = b.x + b.vx * dt;
      const R = b.bowl ? BOWL_R : BULLET_R;
      if (bulletBlocked(this.tiles, nx, b.y, R)) {
        if (b.bowl) { // « Le Quilleur » (iteration 77): the ball bounces off whatever stands there (it presses switches and rings lamps, like a shell)
          if (this.gates) this.pressSwitch(nx, b.y, b.owner);
          if (this.lamps.length) this.hitLamp(nx, b.y, b.owner);
          if (this.beacons.length) this.hitBeacon(nx, b.y, b.owner);
          if (this.dominos) this.hitDomino(nx, b.y, dominoDir(0, b.vx, b.vy), b.owner, BOWL_R);
          if (this.kegs) this.hitKeg(nx, b.y, b.owner, BOWL_R); // « Les tonneaux » (iteration 118)
          b.vx = -b.vx; bounced = true;
        } else {
          if (b.mirage && this.mirageStops(nx, b.y)) { this.poofShell(b); continue; } // a mirage flips no switch, knocks down no snowman
          if (b.net) { b.dead = true; this.events.push(['snag', r2(b.x), r2(b.y), r2(Math.atan2(b.vy, b.vx))]); continue; } // « Le Pêcheur »: the net snags on the wall
          if (this.kegs && b.bubble === undefined && this.hitKeg(nx, b.y, b.owner)) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); continue; } // « Les tonneaux » (iteration 118): swallowed, the fuse is lit
          if (this.gates) this.pressSwitch(nx, b.y, b.owner);
          if (this.lamps.length) this.hitLamp(nx, b.y, b.owner);
          if (this.beacons.length) this.hitBeacon(nx, b.y, b.owner);
          if (this.dominos) this.hitDomino(nx, b.y, dominoDir(0, b.vx, b.vy), b.owner);
          if (this.snowmen && this.hitSnowman(nx, b.y, !!b.heavy)) {
            if (!b.heavy || bulletBlocked(this.tiles, nx, b.y, BULLET_R)) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); continue; }
            b.x = nx; // « Gros calibre »: straight through the snow
          } else if (b.cork && this.breakCork(nx, b.y)) {
            if (!b.heavy) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); continue; }
            if (!bulletBlocked(this.tiles, nx, b.y, BULLET_R)) b.x = nx; else { b.vx = -b.vx; bounced = true; } // « Gros calibre »: straight through
          } else { b.vx = -b.vx; bounced = true; }
        }
      } else b.x = nx;
      const ny = b.y + b.vy * dt;
      if (bulletBlocked(this.tiles, b.x, ny, R)) {
        if (b.bowl) {
          if (this.gates) this.pressSwitch(b.x, ny, b.owner);
          if (this.lamps.length) this.hitLamp(b.x, ny, b.owner);
          if (this.beacons.length) this.hitBeacon(b.x, ny, b.owner);
          if (this.dominos) this.hitDomino(b.x, ny, dominoDir(1, b.vx, b.vy), b.owner, BOWL_R);
          if (this.kegs) this.hitKeg(b.x, ny, b.owner, BOWL_R); // « Les tonneaux » (iteration 118)
          b.vy = -b.vy; bounced = true;
        } else {
          if (b.mirage && this.mirageStops(b.x, ny)) { this.poofShell(b); continue; }
          if (b.net) { b.dead = true; this.events.push(['snag', r2(b.x), r2(b.y), r2(Math.atan2(b.vy, b.vx))]); continue; }
          if (this.kegs && b.bubble === undefined && this.hitKeg(b.x, ny, b.owner)) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); continue; }
          if (this.gates) this.pressSwitch(b.x, ny, b.owner);
          if (this.lamps.length) this.hitLamp(b.x, ny, b.owner);
          if (this.beacons.length) this.hitBeacon(b.x, ny, b.owner);
          if (this.dominos) this.hitDomino(b.x, ny, dominoDir(1, b.vx, b.vy), b.owner);
          if (this.snowmen && this.hitSnowman(b.x, ny, !!b.heavy)) {
            if (!b.heavy || bulletBlocked(this.tiles, b.x, ny, BULLET_R)) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); continue; }
            b.y = ny;
          } else if (b.cork && this.breakCork(b.x, ny)) {
            if (!b.heavy) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); continue; }
            if (!bulletBlocked(this.tiles, b.x, ny, BULLET_R)) b.y = ny; else { b.vy = -b.vy; bounced = true; }
          } else { b.vy = -b.vy; bounced = true; }
        }
      } else b.y = ny;
      if (bounced) {
        b.bounces--;
        b.hits = (b.hits ?? 0) + 1;
        if (this.paint) this.paintShell(b); // « La peinture » (iteration 67): a blot of its colour on the wall's foot
        if (b.bounces < 0 && b.bubble !== undefined) { this.burstBubble(b); continue; } // « Le Lance-bulles » (iteration 112)
        if (b.bounces < 0 && b.plane !== undefined) { b.dead = true; if (b.fold) this.foldsCrumpled++; this.events.push(['plane', r2(b.x), r2(b.y), b.owner, 1]); continue; } // « L’Avion en papier » (iteration 121): crumpled on the wall
        if (b.bounces < 0) { if (b.bowl) this.splitBall(b); else { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); } continue; }
        this.events.push(['bounce', r2(b.x), r2(b.y)]);
        if (b.prism === PRISM_WHOLE) this.prismSplit(b, rays); // « Le Prisme » (iteration 126): one beam, three rays
      }
      if (this.hedges && this.hedgeStep(b, ox, oy)) continue; // « Les haies » (iteration 85): swallowed by the leaves
      if (this.mirrors) { const g0 = b.glints; this.mirrorStep(b, ox, oy); if (b.dead) continue; if (b.prism === PRISM_WHOLE && b.glints !== g0) { this.prismSplit(b, rays); this.prismGlints++; } } // « Le Prisme » (iteration 128): a mirror splits its beam too
      if (this.bumpers && b.ghost !== 2) { this.bumperStep(b, ox, oy); if (b.dead) continue; }
      if (this.mills.length && b.ghost !== 2 && this.sailBat(b)) continue; // « Les moulins » (iteration 63): a sail bats it away
      const w = warpTarget(this.tiles, ox, oy, b.x, b.y);
      if (w) {
        this.events.push(['warp', r2(b.x), r2(b.y), w[0], w[1], 0]);
        [b.x, b.y] = w;
      }
      if (b.x < -1 || b.y < -1 || b.x > W + 1 || b.y > H + 1) b.dead = true;
      if (this.ramps && !b.dead) this.rampTakeoff(b);
      if (b.ball !== undefined && !b.dead && b.leap === undefined) this.ballHop(b, Math.hypot(b.vx, b.vy) * dt);
    }
    if (rays.length) this.bullets.push(...rays);
    // bullet vs tank
    for (const b of this.bullets) {
      if (b.dead || b.leap !== undefined) continue; // « Les tremplins » (iteration 125): it flies over the tanks
      for (const t of this.tanks) {
        if (!t.alive || under(t)) continue;
        const rr = t.r + (b.net ? NET_R : b.bowl ? BOWL_R : b.yoyo ? YOYO_R : b.bubble !== undefined ? BUBBLE_R : BULLET_R);
        if ((t.x - b.x) ** 2 + (t.y - b.y) ** 2 < rr * rr) {
          if (b.boom && t.id === b.owner) { // « Le Boomerang » (iteration 89): never its own tank's end; home, it is caught
            if (b.boom.back || b.boom.age > BOOM_SAFE) { this.catchBoom(t, b); break; }
            continue;
          }
          if (b.yoyo) { this.yoyoTank(t, b); if (b.dead) break; continue; } // « Le Yo-yo » (iteration 80): struck, and back it comes
          if (b.jug !== undefined && this.jugTank(t, b)) { if (b.dead) break; continue; } // « Le Jongleur » (iteration 128): its juggling spares its friends, it catches its own balls
          if (b.roll !== undefined && t.id === b.owner) continue; // « Le Tromblon » (iteration 103): its own marbles roll past it (it would drive into them)
          if (b.plane !== undefined && t.id === b.owner) continue; // « L’Avion en papier » (iteration 121): it flies over its pilot's head
          if (b.bowl) { this.bowlTank(t, b); continue; } // « Le Quilleur » (iteration 77): strike! and it rolls on
          if (b.mirage) { this.poofShell(b); break; } // « L’Illusionniste » (iteration 58): only stars
          if (b.candy && t.swing && b.owner === t.id) continue; // « La Grande Piñata » (iteration 102): it swings through its own sweets
          if (t.kind === 'turret' && this.tankById(b.owner)?.team === t.team) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); break; } // « Les renforts » (iteration 78): a friendly shell thuds into the turret's planks
          if (this.siege && b.owner !== t.id && this.tankById(b.owner)?.kind === 'turret' && this.tankById(b.owner)?.team === t.team) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); break; } // and a turret's shell never hurts a defender
          if (t.kind === 'fort' && this.tankById(b.owner)?.team === t.team) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); break; } // « Le siège »: a friendly shell thuds into the palisade
          if (b.net) { if (this.netTank(t, b)) break; continue; } // « Le Pêcheur » (iteration 74): caught!
          if (b.bubble !== undefined) { if (this.bubbleTank(t, b)) break; continue; } // « Le Lance-bulles » (iteration 112): swallowed (or popped)
          if (t.hog && t.hog.curl > 0) { this.spikeBack(t, b); break; } // « Le Hérisson » (iteration 99): it glances off the spines
          if (t.gt && this.gtGlance(t, b)) break; // « La Grande Tortue » (iteration 131): her dome sends back all but what strikes her bare back
          if (t.turtle && t.turtle.hide > 0 && !b.heavy) { this.turtleGlance(t, b); break; } // « La Tortue » (iteration 130): it glances off the dome (a heavy shell pierces it)
          if (t.buffs.umbrella && this.brolly(t, b)) break; // « Le Parapluie » (iteration 110): it bounces off the canopy
          if ((t.kind === 'rampart' || t.kind === 'train' || t.kind === 'plow') && this.deflect(t, b)) break; // the Rempart's shield sends it back (iteration 22), and the Tortillard's cowcatcher (iteration 49)
          if (t.mag?.on && b.owner !== t.id) { this.catchShell(t, b); break; } // the Aimant catches it (iteration 27)
          if (b.roll !== undefined && b.struck) { // « Le Tromblon » (iteration 103): one hit per volley on a tank that takes several
            if (b.struck.includes(t.id)) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); break; }
            b.struck.push(t.id);
            if (t.kind !== 'player' || t.team !== this.tankById(b.owner)?.team) this.marbleHits++;
          }
          if (b.leapt && t.team !== this.tankById(b.owner)?.team) this.leapKills++; // « Les tremplins » (iteration 125)
          if (b.ball !== undefined && t.team !== this.tankById(b.owner)?.team) this.ballKills++; // « La Balle magique » (iteration 127)
          if (b.prism === PRISM_RAY && t.team !== this.tankById(b.owner)?.team) this.prismKills++; // « Le Prisme » (iteration 126)
          if (b.jug !== undefined && t.team !== this.tankById(b.owner)?.team) { if (b.jug === JUG_UP) this.jugFenceKills++; else this.jugKills++; } // « Le Jongleur » (iteration 128)
          if (b.plane !== undefined && t.team !== this.tankById(b.owner)?.team) { if (b.fold) this.foldKills++; else this.planeKills++; } // « L’Avion en papier » (iteration 121), « Le Plieur » (iteration 122)
          b.dead = true;
          this.killTank(t, this.tankById(b.owner), b.jug !== undefined ? KO_JUGGLE : b.prism === PRISM_RAY ? KO_PRISM : b.leapt ? KO_LEAP : b.through ? KO_GHOST : b.batted ? KO_MILL : b.kicks ? KO_BUMP : b.glints ? KO_MIRROR : KO_SHELL, b.hits ?? 0);
          break;
        }
      }
    }
    if (this.decoys.length) this.shootDecoys();
    // bullet vs bullet
    for (let i = 0; i < this.bullets.length; i++) {
      const a = this.bullets[i];
      if (a.dead || a.leap !== undefined) continue; // « Les tremplins » (iteration 125): a shell in the air passes over the others
      for (let j = i + 1; j < this.bullets.length; j++) {
        const b = this.bullets[j];
        if (b.dead || b.leap !== undefined || (a.volley && a.volley === b.volley)) continue;
        if ((a.jug === JUG_UP || b.jug === JUG_UP) && (a.owner === b.owner || this.tankById(a.owner)?.team === this.tankById(b.owner)?.team)) continue; // « La Jonglerie » (iteration 129): a juggled ball lets its own side's shells by
        if (a.plane !== undefined && b.plane !== undefined && (a.owner === b.owner || (a.fold && b.fold))) continue; // « L’Avion en papier » (iteration 121): one pilot's planes fly in formation (« Le Plieur », iteration 122: and all the orange ones)
        const rr = (a.bowl ? BOWL_R : a.yoyo ? YOYO_R : a.bubble !== undefined ? BUBBLE_R : BULLET_R) + (b.bowl ? BOWL_R : b.yoyo ? YOYO_R : b.bubble !== undefined ? BUBBLE_R : BULLET_R) + 0.06;
        if ((a.x - b.x) ** 2 + (a.y - b.y) ** 2 < rr * rr) {
          if (a.bubble !== undefined || b.bubble !== undefined) { // « Le Lance-bulles » (iteration 112): a shell bursts the bubble and flies on; two bubbles of one blower drift past each other
            if (a.bubble !== undefined && b.bubble !== undefined && a.owner === b.owner) continue;
            if (a.bubble !== undefined) this.burstBubble(a);
            if (b.bubble !== undefined) this.burstBubble(b);
            if (a.dead) break;
            continue;
          }
          if (a.bowl || b.bowl) { // « Le Quilleur » (iteration 77): a shell is spent on the ball, which rolls on; a heavy one splits it
            if (a.bowl && b.bowl) { this.splitBall(a); this.splitBall(b); break; }
            const ball = a.bowl ? a : b, sh = a.bowl ? b : a;
            if (sh.mirage) this.poofShell(sh);
            else if (sh.heavy) this.splitBall(ball);
            else { sh.dead = true; this.events.push(['tonk', r2(sh.x), r2(sh.y)]); }
            if (a.dead) break;
            continue;
          }
          // « Gros calibre »: a heavy shell smashes a lighter one and flies on (two heavy ones still cancel out)
          if (a.mirage || b.mirage) { // a shell of stars bursts, a real one flies on
            if (a.mirage) this.poofShell(a);
            if (b.mirage) this.poofShell(b);
            if (a.dead) break;
            continue;
          }
          if (a.heavy !== b.heavy) (a.heavy ? b : a).dead = true;
          else a.dead = b.dead = true;
          if ((a.fold && a.dead) || (b.fold && b.dead)) this.foldsDown++; // « Le Plieur » (iteration 122): shot down
          this.events.push(['pop', r2((a.x + b.x) / 2), r2((a.y + b.y) / 2)]);
          if (a.dead) break;
        }
      }
    }
    // bullet vs mine
    for (const b of this.bullets) {
      if (b.dead || b.leap !== undefined) continue; // « Les tremplins » (iteration 125): and over the mines
      for (const m of this.mines) {
        if (b.net) break; // « Le Pêcheur » (iteration 74): a net flies over the mines
        if (b.bubble !== undefined) break; // « Le Lance-bulles » (iteration 112): and a bubble floats over them
        if (b.jug === JUG_UP) break; // « Le Jongleur » (iteration 128): and a juggled ball goes over them
        if (m.dead || (m.seed !== undefined && m.t < SEED_FLIGHT)) continue; // a seed still in the air: the shell flies under it
        if (Math.hypot(m.x - b.x, m.y - b.y) < (m.seed !== undefined ? SEED_R : m.box !== undefined ? BOX_R : MINE_R) + (b.bowl ? BOWL_R : b.yoyo ? YOYO_R : BULLET_R)) {
          if (b.mirage) { this.poofShell(b); break; } // it sets nothing off
          if (b.bowl) this.splitBall(b); // « Le Quilleur »: the ball is lost in the blast
          b.dead = true;
          m.by = b.owner;
          this.explodeMine(m);
          break;
        }
      }
    }
    this.bullets = this.bullets.filter((b) => !b.dead);
  }

  /**
   * « Les miroirs » (iteration 57): the shell moved from (ox, oy) to where it is; if its centre crossed the glass of a
   * mirror, it is turned a quarter turn there (the rest of its move too), without using up a bounce.
   */
  mirrorStep(b: Bullet, ox: number, oy: number) {
    const h = mirrorHit(this.tiles, ox, oy, b.x, b.y);
    if (!h) return;
    const px = ox + (b.x - ox) * h.s, py = oy + (b.y - oy) * h.s;
    const [rx, ry] = mirrorTurn(h.m, b.x - px, b.y - py);
    b.x = px + rx; b.y = py + ry;
    [b.vx, b.vy] = mirrorTurn(h.m, b.vx, b.vy);
    b.glints = (b.glints ?? 0) + 1;
    this.events.push(['glint', r2(px), r2(py), h.cx, h.cy]);
    if (b.glints > MIRROR_MAX) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); }
  }

  /**
   * « Les champignons » (iteration 69): the shell ran into a bumper's round body on its way from (ox, oy): it is thrown back
   * off it like a pinball, a little faster each time (up to BUMPER_MAX_SPEED). The first BUMPER_FREE kicks of a shell are
   * free; every one after that uses up a bounce, like a wall (two bumpers can never juggle a shell forever).
   */
  bumperStep(b: Bullet, ox: number, oy: number) {
    const h = bumperHit(this.tiles, ox, oy, b.x, b.y);
    if (!h) return;
    const px = ox + (b.x - ox) * h.s, py = oy + (b.y - oy) * h.s;
    const rest = Math.hypot(b.x - ox, b.y - oy) * (1 - h.s);
    let [vx, vy] = kickOff(h.cx + 0.5, h.cy + 0.5, px, py, b.vx, b.vy);
    const sp = Math.hypot(vx, vy) || 1, to = Math.min(BUMPER_MAX_SPEED, Math.max(sp, sp * BUMPER_KICK));
    vx *= to / sp; vy *= to / sp;
    b.vx = vx; b.vy = vy;
    b.kicks = (b.kicks ?? 0) + 1;
    b.hits = (b.hits ?? 0) + 1;
    this.events.push(['bump', r2(px), r2(py), h.cx, h.cy, b.owner]);
    if (this.paint) this.paintShell(b); // « La peinture » (iteration 67): a blot of its colour round the bumper
    if (this.flip && !b.mirage) this.flipBump(b, h.cy * W + h.cx, px, py); // « Le flipper » (iteration 72): points!
    if (b.kicks > BUMPER_FREE && --b.bounces < 0) { b.x = px; b.y = py; b.dead = true; this.events.push(['pop', r2(px), r2(py)]); return; }
    const nx = px + (vx / to) * (rest + 1e-3), ny = py + (vy / to) * (rest + 1e-3);
    if (bulletBlocked(this.tiles, nx, ny, BULLET_R) || bumperHit(this.tiles, px + (vx / to) * 1e-3, py + (vy / to) * 1e-3, nx, ny)) { b.x = px + (vx / to) * 1e-3; b.y = py + (vy / to) * 1e-3; }
    else { b.x = nx; b.y = ny; }
  }

  /** The Aimant's field is on: the shell sticks to its magnet (it will throw it back), the tank is unharmed. */
  catchShell(t: Tank, b: Bullet) {
    b.dead = true;
    const m = t.mag!;
    if (m.held < MAGNET_HOLD) m.held++;
    this.events.push(['catch', r2(b.x), r2(b.y), t.id, m.held]);
  }

  /** Is the point (x, y) in front of the Rempart's shield (within RAMPART_ARC of where its turret points)? */
  shieldFaces(t: Tank, x: number, y: number) {
    if (t.kind === 'train') return Math.abs(angDiff(t.body, Math.atan2(y - t.y, x - t.x))) <= TRAIN_ARC; // its cowcatcher (iteration 49)
    if (t.kind === 'plow') return Math.abs(angDiff(t.body, Math.atan2(y - t.y, x - t.x))) <= PLOW_ARC; // « Le Chasse-neige » (iteration 84): its blade
    return t.kind === 'rampart' && Math.abs(angDiff(t.turret, Math.atan2(y - t.y, x - t.x))) <= RAMPART_ARC;
  }

  /**
   * A shell meets the Rempart (iteration 22): if it struck the shield, it bounces off like off a round wall, now the
   * Rempart's own shell (its bounces left unchanged), and true is returned. From the side or behind, false: it goes down.
   */
  deflect(t: Tank, b: Bullet, canopy = false): boolean {
    if (!canopy && !this.shieldFaces(t, b.x, b.y)) return false;
    let nx = b.x - t.x, ny = b.y - t.y;
    const d = Math.hypot(nx, ny) || 1;
    nx /= d; ny /= d;
    const dot = b.vx * nx + b.vy * ny;
    if (dot < 0) { b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; }
    const out = t.r + BULLET_R + 0.03;
    b.x = t.x + nx * out; b.y = t.y + ny * out;
    b.owner = t.id;
    b.volley = undefined;
    this.events.push(['deflect', r2(b.x), r2(b.y), t.id]);
    return true;
  }

  /**
   * « Le Parapluie » (iteration 110): a shell (or a marble, a sweet, a toy shell of any kind but the rolling ones handled
   * before) strikes the open umbrella of t, within UMBRELLA_ARC of its turret: it bounces off the canopy like off the
   * Rempart's shield, but faster, with one more bounce, and it is now t's own shell. From the side or behind, false.
   */
  brolly(t: Tank, b: Bullet): boolean {
    if (Math.abs(angDiff(t.turret, Math.atan2(b.y - t.y, b.x - t.x))) > UMBRELLA_ARC) return false;
    if ((b.x - t.x) * b.vx + (b.y - t.y) * b.vy >= 0) return true; // already on its way out (just fired, or just sent back)
    const own = b.owner === t.id;
    if (!this.deflect(t, b, true)) return false;
    const sp = Math.hypot(b.vx, b.vy) || 1, k = Math.min(UMBRELLA_MAX_SPEED, sp * UMBRELLA_SPEED) / sp;
    b.vx *= k; b.vy *= k;
    if (!own) b.bounces = Math.min((b.bounces ?? 0) + UMBRELLA_BOUNCE, 4);
    this.events.pop(); // the Rempart's « Clang ! » gives way to the canopy's « Ploc ! »
    this.events.push(['brolly', r2(b.x), r2(b.y), t.id]);
    if (!own) { this.brollies++; this.onBrolly?.(t); }
    return true;
  }

  /**
   * « Le Parapluie » (iteration 110): for an AI with an umbrella, where to turn the turret so that the canopy meets the
   * nearest foe's shell heading at it (within a second or so), or undefined when none is coming.
   */
  brollyAim(t: Tank): number | undefined {
    let best: number | undefined, bt = 1.1;
    for (const b of this.bullets) {
      if (b.dead || b.owner === t.id || b.yoyo || b.boom || b.bowl || b.net || b.mirage || b.jug === JUG_UP) continue;
      const o = this.tankById(b.owner);
      if (o && o.team === t.team) continue; // a friend's shell: no need (it does not hurt, or the canopy would send it back at the friend)
      const rx = t.x - b.x, ry = t.y - b.y, v2 = b.vx * b.vx + b.vy * b.vy;
      if (v2 < 1e-6) continue;
      const tt = (rx * b.vx + ry * b.vy) / v2;
      if (tt <= 0 || tt > bt) continue;
      const cx = rx - b.vx * tt, cy = ry - b.vy * tt;
      if (cx * cx + cy * cy > (t.r + 0.6) ** 2) continue;
      bt = tt; best = Math.atan2(-ry, -rx);
    }
    return best;
  }

  // -------------------------------------------------------------- « Les sables mouvants » (iteration 59)

  /** Can the quicksand swallow this tank? Not the big ones (bosses, the train), nor one under the table or in the air. */
  sinks(t: Tank): boolean {
    return t.r <= PORTAL_MAX_R && !t.boss && !t.rail && !t.car && t.kind !== 'wagon' && !under(t);
  }

  /**
   * A tank whose centre sits on quicksand sinks in (the whirl draws it toward the middle, see beltStep); off it, it
   * climbs back out QUICK_RISE times faster. Sunk QUICK_SINK seconds: swallowed (a shield or a second plate of armour
   * only buys it a fresh start). Half sunk, a « glub » warns everyone.
   */
  stepQuick(dt: number) {
    for (const t of this.tanks) {
      if (!t.alive) { t.sink = undefined; continue; }
      if (this.sinks(t) && onQuick(this.belts, t.x, t.y)) {
        t.sink = (t.sink ?? 0) + dt;
        if (!t.sinkWarned && t.sink >= QUICK_SINK / 2) { t.sinkWarned = true; this.events.push(['gulp', r2(t.x), r2(t.y), 1, t.id]); }
        if (t.sink >= QUICK_SINK) {
          this.killTank(t, undefined, KO_QUICK);
          t.sink = undefined; t.sinkWarned = false; // swallowed, or saved by its shield: either way it starts afresh
        }
      } else if (t.sink) {
        t.sink = Math.max(0, t.sink - dt * QUICK_RISE);
        if (t.sink < QUICK_SINK / 4) t.sinkWarned = false;
        if (!t.sink) t.sink = undefined;
      }
    }
  }

  stepMines(dt: number) {
    for (const m of this.mines) {
      if (m.dead) continue;
      m.t += dt;
      if (this.belts.length) [m.x, m.y] = beltStep(this.tiles, this.belts, m.x, m.y, MINE_R, dt); // mines ride the belts too
      if (this.quick && m.seed === undefined && onQuick(this.belts, m.x, m.y)) {
        // « Les sables mouvants » (iteration 59): the whirl swallows a mine, lit or not, before it can go off
        m.gulp = (m.gulp ?? 0) + dt;
        if (m.gulp >= QUICK_MINE) { m.dead = true; this.events.push(['gulp', r2(m.x), r2(m.y), 0, m.owner]); continue; }
      }
      if (m.box !== undefined) { // « Le Farceur » (iteration 108): a surprise box springs when a foe drives into it, and fizzles out in the end
        if (m.fuse < 0 && m.t > BOX_ARM) {
          for (const t of this.tanks) {
            if (!t.alive || t.team === m.team || under(t) || t.kind === 'fort' || t.kind === 'turret') continue;
            if (Math.hypot(t.x - m.x, t.y - m.y) < BOX_R + t.r) {
              m.fuse = BOX_SPRING;
              this.boxesSprung++;
              this.events.push(['jester', r2(m.x), r2(m.y), 1, m.owner, t.id]);
              break;
            }
          }
        }
        if (m.fuse >= 0) {
          m.fuse -= dt;
          if (m.fuse <= 0) this.explodeMine(m);
        } else if (m.t >= BOX_LIFE) {
          m.dead = true;
          this.events.push(['jester', r2(m.x), r2(m.y), 2, m.owner]);
        }
        continue;
      }
      if (m.fuse < 0 && m.t > 0.4 && m.seed === undefined && !m.remote) {
        for (const t of this.tanks) {
          if (!t.alive || t.team === m.team || t.id === m.owner || under(t)) continue;
          if (t.crane && !t.crane.held) continue; // « Le Ferrailleur » (iteration 68): its magnet lifts the mine before it can go off
          if (Math.hypot(t.x - m.x, t.y - m.y) < MINE_TRIGGER_R + t.r - TANK_R) { m.fuse = t.swing ? GP_MINE_FUSE : 0.55; break; } // « La Grande Piñata » (iteration 102): it sweeps by fast, its tassels set the mine off at once
        }
      }
      if (m.fuse >= 0) {
        m.fuse -= dt;
        if (m.fuse <= 0) this.explodeMine(m);
      } else if (m.t >= (m.seed ?? (m.remote ? REMOTE_LIFE : MINE_FUSE))) this.explodeMine(m);
    }
    this.mines = this.mines.filter((m) => !m.dead);
  }

  /**
   * « Les tremplins » (iteration 125): a plain shell that has just rolled onto a ramp cell (not the one it was fired or
   * bounced on) takes off. Where it will land is worked out now (the first clear floor from LEAP_LEN on); something tall
   * in the way of the arc still stops it in flight (leapStep).
   */
  rampTakeoff(b: Bullet) {
    const c = Math.floor(b.y) * W + Math.floor(b.x);
    const was = b.rc;
    b.rc = c;
    if (was === c || was === undefined || this.tiles[c] !== Tile.Ramp) return;
    if (b.yoyo || b.bowl || b.boom || b.net || b.plane !== undefined || b.bubble !== undefined || b.roll !== undefined || b.ghost === 2) return;
    const sp = Math.hypot(b.vx, b.vy);
    if (sp < 0.5) return;
    const dx = b.vx / sp, dy = b.vy / sp;
    const d = leapLanding(this.tiles, b.x, b.y, dx, dy, BULLET_R, (x, y) => bulletBlocked(this.tiles, x, y, BULLET_R));
    b.leap = 0;
    b.leapLen = d > 0 ? d : LEAP_LEN;
    b.leapt = true;
    this.leaps++;
    this.events.push(['ramp', r2(b.x), r2(b.y), 0, r2(b.x + dx * b.leapLen), r2(b.y + dy * b.leapLen)]);
  }

  // -------------------------------------------------------------- « La Balle magique » (iteration 127)

  /** Rubber balls fired so far, hops they made, and the tanks of the other side they blew up (the tests read them). */
  ballsFired = 0;
  ballSprings = 0;
  ballKills = 0;

  /**
   * « La Balle magique » (iteration 127): rubber ball b rolled `dist` tiles on the ground. Once it has rolled its stretch,
   * it springs into a leap (worked out like a ramp's: over everything low, landing on the first clear floor), or, with
   * no hop left, pops. Something tall in the way of the arc, or no floor to land on: it rolls on and tries again.
   */
  ballHop(b: Bullet, dist: number) {
    b.ball = (b.ball ?? 0) - dist;
    if (b.ball > 0) return;
    if (!b.ballHops) { b.dead = true; this.events.push(['boing', r2(b.x), r2(b.y), 2, 0, 0, b.owner]); return; }
    const sp = Math.hypot(b.vx, b.vy);
    if (sp < 0.5) return;
    const dx = b.vx / sp, dy = b.vy / sp;
    const d = leapLanding(this.tiles, b.x, b.y, dx, dy, BULLET_R, (x, y) => bulletBlocked(this.tiles, x, y, BULLET_R));
    if (d < 0) { b.ball = BALL_RETRY; return; }
    b.leap = 0;
    b.leapLen = d;
    this.ballSprings++;
    this.events.push(['boing', r2(b.x), r2(b.y), 0, r2(b.x + dx * d), r2(b.y + dy * d), b.owner]);
  }

  /**
   * « Les tremplins » (iteration 125): a shell in the air flies straight on (the wind still bends it), bouncing only off
   * what stands tall and off the frame of the table. Once it has flown its leap, it lands where the floor is clear (on
   * a ramp, it takes off again at once); still over a wall at LEAP_MAX, it is lost.
   */
  leapStep(b: Bullet, dt: number) {
    let bounced = false;
    const nx = b.x + b.vx * dt;
    if (leapBlocked(this.tiles, nx, b.y, BULLET_R)) { b.vx = -b.vx; bounced = true; } else b.x = nx;
    const ny = b.y + b.vy * dt;
    if (leapBlocked(this.tiles, b.x, ny, BULLET_R)) { b.vy = -b.vy; bounced = true; } else b.y = ny;
    if (bounced) {
      b.bounces--;
      b.hits = (b.hits ?? 0) + 1;
      if (b.bounces < 0) { b.dead = true; this.events.push(['pop', r2(b.x), r2(b.y)]); return; }
      this.events.push(['bounce', r2(b.x), r2(b.y)]);
    }
    b.leap = (b.leap ?? 0) + Math.hypot(b.vx, b.vy) * dt;
    if (b.leap < (b.leapLen ?? LEAP_LEN)) return;
    if (!bulletBlocked(this.tiles, b.x, b.y, BULLET_R)) {
      b.leap = b.leapLen = undefined;
      b.rc = -1;
      if (b.ball !== undefined) { // « La Balle magique » (iteration 127): boing, it rolls a little before the next hop
        b.ballHops = Math.max(0, (b.ballHops ?? 1) - 1);
        b.ball = ballGap(b.ballHops);
        this.events.push(['boing', r2(b.x), r2(b.y), 1, 0, 0, b.owner]);
      } else this.events.push(['ramp', r2(b.x), r2(b.y), 1, 0, 0]);
      if (this.tiles[Math.floor(b.y) * W + Math.floor(b.x)] === Tile.Ramp) this.rampTakeoff(b);
    } else if (b.leap > LEAP_MAX + 0.4) {
      b.dead = true;
      this.events.push(['pop', r2(b.x), r2(b.y)]);
    }
  }

  /**
   * « Passe-muraille » (iteration 52): a ghost shell about to hit a wall flies straight into it instead, and out the other
   * side (it is a plain shell again from there: the next wall it bounces off). It cannot get through the edge of the
   * table, and fades away inside a wall thicker than GHOST_DEPTH. True when it moved this step (skip the usual bounces).
   */
  ghostStep(b: Bullet, dt: number): boolean {
    const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
    if (b.ghost === 1) {
      if (!bulletBlocked(this.tiles, nx, b.y, BULLET_R) && !bulletBlocked(this.tiles, b.x, ny, BULLET_R) && !bulletBlocked(this.tiles, nx, ny, BULLET_R)) return false;
      if (!inTable(nx, ny)) return false; // the frame of the table: a plain bounce, it keeps its ghost for the next wall
      b.ghost = 2;
      b.depth = 0;
      b.through = true;
      this.events.push(['ghost', r2(b.x), r2(b.y), 0]);
    }
    b.x = nx; b.y = ny;
    b.depth = (b.depth ?? 0) + Math.hypot(b.vx, b.vy) * dt;
    if (!inTable(b.x, b.y) || b.depth > GHOST_DEPTH) {
      b.dead = true;
      this.events.push(['ghost', r2(b.x), r2(b.y), 2]);
      return true;
    }
    if (!bulletBlocked(this.tiles, b.x, b.y, BULLET_R)) {
      b.ghost = b.depth = undefined; // out the other side
      this.events.push(['ghost', r2(b.x), r2(b.y), 1]);
    }
    return true;
  }

  /**
   * « Les bonshommes de neige » (iteration 53): a shell at (x, y) hits the snowmen it touches. A whole one loses its head
   * (it still stands, smaller), a headless one falls into a heap of snow (floor); a heavy shell brings it down at once.
   * False when it touched no snowman (the shell then bounces as usual).
   */
  hitSnowman(x: number, y: number, heavy: boolean): boolean {
    let hit = false;
    for (let cy = Math.floor(y - BULLET_R); cy <= Math.floor(y + BULLET_R); cy++) {
      for (let cx = Math.floor(x - BULLET_R); cx <= Math.floor(x + BULLET_R); cx++) {
        const t = tileAt(this.tiles, cx, cy);
        if (!isSnowman(t)) continue;
        hit = true;
        if (t === Tile.Snowman && !heavy) {
          this.tiles[cy * W + cx] = Tile.SnowLow;
          this.events.push(['snowman', cx, cy, r2(x), r2(y)]);
        } else {
          this.tiles[cy * W + cx] = Tile.Empty;
          this.events.push(['block', cx, cy]);
        }
      }
    }
    return hit;
  }

  /** « Brise-liège »: the cork cells a shell at (x, y) touches are blown away; false when it touched no cork. */
  breakCork(x: number, y: number): boolean {
    let hit = false;
    for (let cy = Math.floor(y - BULLET_R); cy <= Math.floor(y + BULLET_R); cy++) {
      for (let cx = Math.floor(x - BULLET_R); cx <= Math.floor(x + BULLET_R); cx++) {
        if (tileAt(this.tiles, cx, cy) !== Tile.Cork) continue;
        this.tiles[cy * W + cx] = Tile.Empty;
        this.events.push(['block', cx, cy]);
        hit = true;
      }
    }
    return hit;
  }

  explodeMine(m: Mine) {
    if (m.dead) return;
    m.dead = true;
    const R = m.blast ?? MINE_BLAST;
    const ev: GameEvent = ['mboom', r2(m.x), r2(m.y)];
    if (m.seed !== undefined) ev.push(R, m.owner); // a seed of the Semeur: a wider blast (older clients ignore it)
    this.events.push(ev);
    const owner = this.tankById(m.owner);
    const killer = m.by !== undefined ? this.tankById(m.by) ?? owner : owner;
    if (this.paint && m.keg === undefined) { this.paintDisc(m.x, m.y, R, m.owner); this.events.push(['splat', r2(m.x), r2(m.y), m.owner, 1]); } // « La peinture » (iteration 67): a big splash of its owner's colour
    const cause = m.keg !== undefined ? KO_KEG : m.box !== undefined ? KO_BOX : m.seed !== undefined ? KO_MINE : this.sand && onSand(this.belts, m.x, m.y) ? KO_SAND : this.snowy && onSnow(this.belts, m.x, m.y) ? KO_SNOW : KO_MINE; // a buried mine (iterations 36 and 42)
    for (const t of this.tanks) {
      if (t === owner && t.ranks && t.ranks[1] >= 3) continue; // « Sang-froid »: one's own mines spare one
      if (t === owner && m.seed !== undefined && m.by === undefined) continue; // a ripe seed spares the Semeur: only a shot one hurts it
      if (t.alive && Math.hypot(t.x - m.x, t.y - m.y) < R + t.r * 0.4) this.killTank(t, killer, cause, m.keg); // (a keg's rank in its chain, for the replay's words)
    }
    for (const b of this.bullets) {
      if (!b.dead && Math.hypot(b.x - m.x, b.y - m.y) < R) b.dead = true;
    }
    for (const d of this.decoys) if (d.life > 0 && Math.hypot(d.x - m.x, d.y - m.y) < R + TANK_R * 0.4) this.poofDecoy(d);
    if (this.ball) this.blastBall(m.x, m.y, R, m.by ?? m.owner);
    if (this.billard) this.blastBilles(m.x, m.y, R, m.by ?? m.owner); // « Le billard » (iteration 106)
    if (this.tops.length) this.blastTops(m.x, m.y, R); // « Les toupies » (iteration 87)
    if (this.frost.size) this.meltFrost(m.x, m.y, R); // the blast melts the Givré's frost (iteration 31)
    if (this.clouds.length) this.blowFlour(m.x, m.y, R); // and blows the flour away (iteration 64)
    if (this.snowy) this.clearSnow(m.x, m.y, R); // and blows the snow away (iteration 42)
    for (const o of this.mines) {
      if (!o.dead && o !== m && Math.hypot(o.x - m.x, o.y - m.y) < R + 0.3) {
        if (o.fuse < 0 || o.fuse > 0.12) o.fuse = 0.12;
        o.by ??= m.by; // a chain of blasts set off by a shell stays the shooter's
      }
    }
    const minX = Math.floor(m.x - R - 1), maxX = Math.floor(m.x + R + 1);
    const minY = Math.floor(m.y - R - 1), maxY = Math.floor(m.y + R + 1);
    for (let cy = minY; cy <= maxY; cy++) {
      for (let cx = minX; cx <= maxX; cx++) {
        if (!isFragile(tileAt(this.tiles, cx, cy))) continue; // cork, and snowmen (iteration 53)
        if (Math.hypot(cx + 0.5 - m.x, cy + 0.5 - m.y) < R + 0.35) {
          this.tiles[cy * W + cx] = Tile.Empty;
          this.events.push(['block', cx, cy]);
        }
      }
    }
    this.collapseBridges(m.x, m.y, R, killer);
    if (this.dominos) this.blastDominos(m.x, m.y, R, m.by ?? m.owner); // « Les dominos » (iteration 79): knocked over, away from the blast
    if (this.hedges) this.blastHedges(m.x, m.y, R); // « Les haies » (iteration 85): trimmed by the blast
    if (this.kegs) this.blastKegs(m.x, m.y, R, m.by ?? m.owner, (m.keg ?? 0) + 1); // « Les tonneaux » (iteration 118): the kegs around are lit
    // « Les réverbères » (iteration 62): the blast shatters the globes of the lamps around
    for (const i of this.lamps) if (Math.hypot((i % W) + 0.5 - m.x, ((i / W) | 0) + 0.5 - m.y) < R + 0.35) this.breakLamp(i, m.by ?? m.owner);
  }

  /**
   * « Les ponts » (iteration 33): a blast at (x, y) brings down every bridge cell whose centre is within R plus
   * BRIDGE_REACH. The cell becomes a hole; whatever stood on it and survived the blast falls in (the tank is
   * destroyed, credited to whoever set the blast off), mines and crates on it are gone.
   */
  collapseBridges(x: number, y: number, R: number, killer?: Tank) {
    if (this.thinIce) this.crackIce(x, y, R, killer); // « La glace qui craque » (iteration 101): every blast that fells bridges cracks the ice
    const reach = R + BRIDGE_REACH;
    const fallen: number[] = [];
    for (let cy = Math.floor(y - reach); cy <= Math.floor(y + reach); cy++) {
      for (let cx = Math.floor(x - reach); cx <= Math.floor(x + reach); cx++) {
        if (tileAt(this.tiles, cx, cy) !== Tile.Bridge) continue;
        if (Math.hypot(cx + 0.5 - x, cy + 0.5 - y) >= reach) continue;
        this.tiles[cy * W + cx] = Tile.Hole;
        this.events.push(['bridge', cx, cy]);
        fallen.push(cy * W + cx);
      }
    }
    if (!fallen.length) return;
    const on = (px: number, py: number) => fallen.includes(Math.floor(py) * W + Math.floor(px));
    for (const t of this.tanks) if (t.alive && !under(t) && t.r <= PORTAL_MAX_R && on(t.x, t.y)) this.killTank(t, killer, KO_FALL);
    for (const o of this.mines) if (!o.dead && on(o.x, o.y)) o.dead = true;
    for (const c of this.bonuses) if (!c.dead && on(c.x, c.y)) c.dead = true;
  }

  /**
   * « La glace qui craque » (iteration 101): a blast at (x, y) cracks the slabs of the map's ice within crackReach(R);
   * a slab already cracked breaks into a hole of icy water.
   */
  crackIce(x: number, y: number, R: number, killer?: Tank) {
    const reach = crackReach(R);
    const broken: number[] = [];
    for (let cy = Math.floor(y - reach); cy <= Math.floor(y + reach); cy++) {
      for (let cx = Math.floor(x - reach); cx <= Math.floor(x + reach); cx++) {
        if (cx < 0 || cy < 0 || cx >= W || cy >= H) continue;
        const i = cy * W + cx;
        if (this.tiles[i] !== Tile.Empty || this.belts[i] !== ICE || this.frost.has(i)) continue;
        if (Math.hypot(cx + 0.5 - x, cy + 0.5 - y) >= reach) continue;
        if (this.cracks.has(i)) broken.push(i);
        else {
          this.cracks.set(i, 0);
          this.events.push(['ice', cx, cy, ICE_CRACKED]);
        }
      }
    }
    if (broken.length) this.breakIce(broken, killer);
  }

  /** Cracked slabs give way: holes of icy water; whatever stood on them sinks (a tank is lost, credited to `killer`). */
  breakIce(cells: number[], killer?: Tank) {
    for (const i of cells) {
      this.cracks.delete(i);
      this.tiles[i] = Tile.Hole; // the floor layer keeps its ice: the hole is drawn as water
      this.events.push(['ice', i % W, (i / W) | 0, ICE_BROKEN]);
    }
    const on = (px: number, py: number) => px >= 0 && py >= 0 && px < W && py < H && cells.includes(Math.floor(py) * W + Math.floor(px));
    for (const t of this.tanks) {
      if (!t.alive || under(t) || t.r > PORTAL_MAX_R) continue;
      if (on(t.x, t.y)) { t.buffs.shield = false; t.buffs.invuln = 0; this.killTank(t, killer, KO_FALL); } // no shield floats
      else [t.x, t.y] = resolveCircle(this.tiles, t.x, t.y, t.r); // half over the edge: pushed back onto the ice
    }
    for (const o of this.mines) if (!o.dead && on(o.x, o.y)) o.dead = true;
    for (const c of this.bonuses) if (!c.dead && on(c.x, c.y)) c.dead = true;
  }

  /** Cracked slabs creak under the tanks that linger on them, then give way (see craque.ts). */
  stepCracks(dt: number) {
    let gone: number[] | undefined;
    for (const t of this.tanks) {
      if (!t.alive || under(t) || t.x < 0 || t.y < 0 || t.x >= W || t.y >= H) continue;
      if (t.kind === 'fort' || t.kind === 'turret' || t.rail) continue;
      const i = Math.floor(t.y) * W + Math.floor(t.x);
      const w = this.cracks.get(i);
      if (w === undefined) continue;
      const nw = w + dt * (t.r > PORTAL_MAX_R ? HEAVY_HULL : 1);
      this.cracks.set(i, nw);
      if (w < CREAK_AT && nw >= CREAK_AT) this.events.push(['ice', i % W, (i / W) | 0, ICE_CREAKING]);
      if (nw >= BREAK_AT && !(gone ??= []).includes(i)) gone.push(i);
    }
    if (gone?.length) this.breakIce(gone);
  }

  /** The cracked slabs for the level message (a late arrival): flat [cell, stage…], undefined if none. */
  netCracks(): number[] | undefined {
    if (!this.cracks.size) return undefined;
    const out: number[] = [];
    for (const [i, w] of this.cracks) out.push(i, w >= CREAK_AT ? ICE_CREAKING : ICE_CRACKED);
    return out;
  }

  /** cause and n (« Le ralenti », iteration 32): what did it (KO_*) and, for a shell, the walls it bounced off first. */
  killTank(t: Tank, killer: Tank | undefined, cause = KO_SHELL, n = 0) {
    if (!t.alive || t.buffs.invuln > 0 || under(t)) return;
    if (t.hog && t.hog.curl > 0 && cause !== KO_FALL && cause !== KO_QUICK) return; // « Le Hérisson » (iteration 99): rolled up, nothing hurts it
    if (t.gt && t.turtle!.flip <= 0 && TURTLE_BLASTS.includes(cause)) { this.flipTurtle(t); return; } // « La Grande Tortue » (iteration 131): a blast throws her on her back
    if (t.turtle && t.turtle.hide > 0 && TURTLE_BLASTS.includes(cause)) { this.flipTurtle(t); return; } // « La Tortue » (iteration 130): a blast throws it on its back
    if (t.snowy && t.snowy.phase === 0 && cause !== KO_FALL && cause !== KO_QUICK) { this.unmask(t, killer); return; } // « Le Bonhomme » (iteration 105): its snow takes the hit
    if ((t.kind === 'fort' || t.kind === 'turret') && (!killer || killer.team === t.team)) return; // « Le siège » (iteration 76): only the enemies hurt the fort (and its turrets, iteration 78)
    if (this.balloons && t.kind === 'player') {
      // « Les baudruches » (iteration 98): a hit cuts a string (a shield still takes it first); a pit takes them all
      if (cause === KO_FALL || cause === KO_QUICK) {
        this.releaseBalloons(t, t.hp, killer);
        this.events.push(['balloon', r2(t.x), r2(t.y), t.id, 0, 0, killer?.id ?? 0]);
        t.hp = 1;
        t.buffs.shield = false;
      } else if (!t.buffs.shield) {
        this.releaseBalloons(t, 1, killer);
        this.events.push(['balloon', r2(t.x), r2(t.y), t.id, 0, t.hp - 1, killer?.id ?? 0]);
        if (t.hp > 1) {
          t.hp--;
          t.buffs.invuln = BALLOON_GRACE;
          return;
        }
      }
    } else if (t.hp > 1) {
      // tough tanks (the boss) soak up hits, with a short grace so one blast counts once
      t.hp--;
      t.buffs.invuln = t.kind === 'fort' || t.kind === 'turret' ? FORT_GRACE : 0.25; // « Le siège »: a burst of shells counts once on the fort
      this.events.push(['hurt', r2(t.x), r2(t.y), t.id, t.hp, t.maxHp]);
      if (t.boss && t.hp <= t.maxHp / 2) this.enrage(t);
      if (t.kind === 'steel') this.strip(t);
      if (t.kind === 'magus') this.vanish(t);
      if (t.hog) this.curlUp(t, killer); // « Le Hérisson » (iteration 99): it rolls up into a spiny ball
      if (t.kind === 'pinata') this.pinataSpray(t, false); // « La Piñata » (iteration 100): a spray of sweets
      if (t.swing) this.bigPinataHit(t); // « La Grande Piñata » (iteration 102): sweets, and now and then a crate
      if (t.gsnow) this.grandSnowHit(t); // « Le Grand Bonhomme » (iteration 107): its top ball may tumble off and roll
      if (t.sled) this.sleighHit(t); // « Le Traîneau » (iteration 115): a real present may tumble out of its sack
      if (t.clock) this.clockBack(t); // « Le Coucou » (iteration 124): the hit sets its clock back
      if (t.gt) { this.gtHits++; this.events.push(['gturtle', r2(t.x), r2(t.y), 2, t.id, t.hp]); } // « La Grande Tortue » (iteration 131): « Aïe ! »
      return;
    }
    if (t.buffs.shield) {
      t.buffs.shield = false;
      t.buffs.invuln = 0.5;
      if (t.ranks && t.ranks[2] >= 3) t.reshield = RESHIELD_SECONDS; // « Bouclier qui revient »
      this.events.push(['shield', r2(t.x), r2(t.y), t.id]);
      return;
    }
    if (this.petard && t.kind === 'player' && cause !== KO_FALL && cause !== KO_QUICK) { this.petardHit(t, killer, cause, n); return; } // « Le pétard » (iteration 61): only dazed
    if (this.hide && t.kind === 'player' && cause !== KO_FALL && cause !== KO_QUICK) { this.hideHit(t, killer); return; } // « Le cache-cache » (iteration 123): only dazed
    if (this.chairs && t.kind === 'player' && cause !== KO_FALL && cause !== KO_QUICK) { this.chairHit(t, killer); return; } // « Les chaises musicales » (iteration 117): only dazed
    if (t.rail) this.derail(t, killer); // first, so the locomotive's own blast is the last one (the replay shows it)
    t.alive = false;
    t.chill = t.netted = t.dizzy = t.bubbled = undefined;
    if (t.hog) { t.hog.curl = 0; t.hog.grow = 0; }
    if (t.jug?.bonus) { t.jug = undefined; t.buffs.juggle = undefined; } // « La Jonglerie » (iteration 129): its balls drop with it
    if (t.garden && t.garden.snip > 0) { this.events.push(['shear', t.garden.cell % W, (t.garden.cell / W) | 0, t.id, 2]); t.garden.snip = 0; t.garden.cell = -1; } // « Le Jardinier »: the shears drop
    if (t.gnaw && t.gnaw.cell >= 0) { this.events.push(['gnaw', t.gnaw.cell % W, (t.gnaw.cell / W) | 0, t.id, 2]); t.gnaw.cell = -1; } // « Le Castor »: the block is left half-gnawed
    if (t.conj) { t.conj.warn = 0; for (const d of this.decoys) if (d.owner === t.id) this.poofDecoy(d); } // the trick ends with it
    if (t.bugle) this.silenceBugler(t); // « Le Clairon » (iteration 111): the charge stops with it
    if (t.blow) this.hushBlower(t); // « Le Souffleur » (iteration 114): the gust stops with it
    if (t.glaze) this.shatterPanes(t); // « Le Vitrier » (iteration 116): its panes fall apart with it
    if (t.parrot) this.hushParrot(t); // « Le Perroquet » (iteration 119)
    if (t.photo) this.cutPhoto(t); // « Le Photographe » (iteration 120): a picture it was posing for never comes
    if (t.fold) this.cutFold(t); // « Le Plieur » (iteration 122): a plane it was folding never flies
    if (t.kind !== 'player') {
      // « Le Mécano » (iteration 51): an enemy's wreck it can put back together, unless it fell into a pit or was patched already
      t.diedAt = this.tick;
      t.fixable = cause !== KO_FALL && cause !== KO_QUICK && !t.patched && !t.boss && !t.rail && !t.car && t.kind !== 'wagon' && t.kind !== 'fort' && t.kind !== 'turret';
    } else if (this.rescue && !t.rescued && cause !== KO_FALL && cause !== KO_QUICK) {
      // « La relève » (iteration 66): its wreck stays, a teammate can put it back on its tracks
      t.diedAt = this.tick;
      t.rescue = 0;
      t.helped = false;
    } else t.rescue = undefined;
    this.events.push(['boom', r2(t.x), r2(t.y), t.id]);
    this.events.push(['ko', t.id, killer?.id ?? 0, cause, n]);
    if (t.loot && this.bonusOn) this.dropLoot(t, t.loot);
    if (t.kind === 'pinata' && cause !== KO_FALL && cause !== KO_QUICK) this.pinataSpray(t, true); // « La Piñata » (iteration 100): it bursts, and its crate drops
    if (t.swing) this.bigPinataBurst(t); // « La Grande Piñata » (iteration 102): confetti, sweets and two crates
    if (t.gsnow) this.grandSnowMelt(t); // « Le Grand Bonhomme » (iteration 107): a heap of snow and a last crate
    if (t.sled) this.sleighBurst(t); // « Le Traîneau » (iteration 115): its sack bursts, its parcels fizzle out
    if (t.clock) this.cuckooFall(t); // « Le Coucou » (iteration 124): the clock strikes its last, a crate drops
    if (t.gt) this.gtFall(t); // « La Grande Tortue » (iteration 131): her eggs hatch, a crate drops
    if (this.siege) this.dropPlanks(t); // « Les renforts » (iteration 78)
    if (t.crane) this.scrapFall(t, killer);
    if (t.cracker) { this.events.push(['cracker', r2(t.x), r2(t.y), t.id, 7, 0, 0]); t.cracker = undefined; } // « L’Artificier »: gone with its carrier
    if (this.hunt && t.kind === 'player') this.huntDrop(t);
    if (this.flip && t.kind === 'player' && killer && killer !== t && killer.kind === 'player') this.flipScore(killer, FLIP_KILL, t.x, t.y, 2); // « Le flipper » (iteration 72)
    if (this.paint && t.kind === 'player' && killer && killer !== t) { this.paintDisc(t.x, t.y, PAINT_BURST, killer.id); this.events.push(['splat', r2(t.x), r2(t.y), killer.id, 2]); } // bursts into the colour of who did it
    this.onKill?.(t, killer);
    this.quips(t, killer);
  }

  // ---------------------------------------------------------------- « Les bulles » (iteration 30)

  /**
   * A tank shows a quick-chat bubble (index in EMOTES). The players' bubbles come through here from the room;
   * false when the line is unknown or the tank spoke less than EMOTE_GAP seconds ago.
   */
  emote(t: Tank, n: number, gap = EMOTE_GAP): boolean {
    if (!Number.isInteger(n) || n < 0 || n >= EMOTES.length) return false;
    if (t.quip !== undefined && this.tick - t.quip < gap / DT) return false;
    t.quip = this.tick;
    this.events.push(['emote', r2(t.x), r2(t.y), t.id, n]);
    return true;
  }

  /** A die with n faces that leaves the random generator alone (the missions play out exactly as before). */
  private roll(salt: number, n: number) {
    return ((this.tick * 7 + salt * 13) % n + n) % n;
  }

  /** The AI-driven player tanks (teammates, rivals, the heroes of the demo) chat too, but sparingly. */
  private botSay(t: Tank | undefined, n: number) {
    if (!t || !t.alive || t.kind !== 'player' || !t.ai) return false;
    return this.emote(t, n, EMOTE_BOT_GAP);
  }

  /** The round is won: the AI tanks of that team still standing celebrate (« Bravo ! », « Hé hé ! »). */
  cheer(team: number) {
    let k = 0;
    for (const t of this.tanks) {
      if (t.alive && t.ai && t.kind === 'player' && t.team === team) this.emote(t, k++ % 2 ? EMOTE_HEHE : EMOTE_BRAVO, 0);
    }
  }

  /** What the AI tanks say when a tank goes down. */
  private quips(victim: Tank, killer: Tank | undefined) {
    if (!killer || killer === victim) return;
    const r = this.roll(victim.id + killer.id, 10);
    if (killer.kind === 'player' && killer.team === victim.team) { this.botSay(killer, EMOTE_OUPS); return; } // a teammate hit by mistake
    if (killer.ai && killer.kind === 'player') {
      if (r < (victim.kind === 'player' ? 4 : 2)) this.botSay(killer, EMOTE_HEHE);
      return;
    }
    if (killer.kind !== 'player' || r >= 5) return;
    // a player's good shot: the nearest AI teammate cheers, or thanks them when the foe was right on top of it
    let best: Tank | undefined, bd = 9;
    for (const o of this.tanks) {
      if (o === killer || !o.alive || !o.ai || o.kind !== 'player' || o.team !== killer.team) continue;
      const d = Math.hypot(o.x - victim.x, o.y - victim.y);
      if (d < bd) { bd = d; best = o; }
    }
    if (best) this.botSay(best, bd < 3 ? EMOTE_MERCI : EMOTE_BRAVO);
  }

  /** A Pilleur falls: the crate it stole tumbles out of its sack, on the free cell nearest to the wreck. */
  dropLoot(t: Tank, kind: BonusKind, loot = true) {
    t.loot = undefined;
    const cx0 = Math.floor(t.x), cy0 = Math.floor(t.y);
    let best: [number, number] | undefined, bd = Infinity;
    for (let cy = cy0 - 2; cy <= cy0 + 2; cy++) for (let cx = cx0 - 2; cx <= cx0 + 2; cx++) {
      if (cx < 1 || cy < 1 || cx >= W - 1 || cy >= H - 1 || this.tiles[cy * W + cx] !== Tile.Empty) continue;
      const x = cx + 0.5, y = cy + 0.5;
      if (this.mines.some((m) => !m.dead && Math.hypot(m.x - x, m.y - y) < MINE_BLAST)) continue;
      if (this.bonuses.some((o) => Math.hypot(o.x - x, o.y - y) < 0.9)) continue;
      const d = Math.hypot(x - t.x, y - t.y);
      if (d < bd) { bd = d; best = [x, y]; }
    }
    if (!best) return;
    const c: Bonus = { id: this.nextId++, kind, x: best[0], y: best[1], t: 0, dead: false };
    this.bonuses.push(c);
    this.events.push(['crate', c.x, c.y, BONUS_KINDS.indexOf(kind)]);
    if (loot) this.events.push(['loot', c.x, c.y, BONUS_KINDS.indexOf(kind)]);
  }

  /**
   * Direction of a straight run of free ground out of a mine's blast from where tank t stands, the one that heads
   * furthest from the foe; undefined when there is none (then it does not lay the mine).
   */
  mineEscape(t: Tank, foe: Pt): number | undefined {
    let best: number | undefined, bestScore = -Infinity;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4, dx = Math.cos(a), dy = Math.sin(a);
      let ok = true;
      for (let s = 0.4; s <= MINE_BLAST + 0.6 && ok; s += 0.3) {
        const x = t.x + dx * s, y = t.y + dy * s;
        for (const [ox, oy] of [[-dy, dx], [dy, -dx]]) {
          // the hull is wide: check both of its sides, not only its centre line
          const sx = x + ox * t.r * 0.9, sy = y + oy * t.r * 0.9;
          if (isSolidTank(tileAt(this.tiles, Math.floor(sx), Math.floor(sy)))) ok = false;
        }
        if (this.mines.some((m) => !m.dead && Math.hypot(m.x - x, m.y - y) < MINE_BLAST)) ok = false;
      }
      if (!ok) continue;
      const score = -(dx * (foe.x - t.x) + dy * (foe.y - t.y));
      if (score > bestScore) { bestScore = score; best = a; }
    }
    return best;
  }

  /** Is this tank's centre under a tunnel roof? (iteration 13) */
  inTunnel(t: Tank) {
    return isTunnel(tileAt(this.tiles, Math.floor(t.x), Math.floor(t.y)));
  }

  tankById(id: number) {
    return this.tanks.find((t) => t.id === id);
  }

  /**
   * « Suis-moi ! » (iteration 20): the AI teammates of that tank (same team, player-coloured, driven by the AI) come
   * to it for a few seconds, still shooting on the way. Returns how many answered.
   */
  rally(leader: Tank): number {
    if (!leader.alive) return 0;
    let n = 0;
    for (const o of this.tanks) {
      if (o === leader || !o.alive || !o.ai || !o.pid || o.team !== leader.team) continue;
      o.follow = { id: leader.id, t: RALLY_SECONDS };
      o.ai.path = []; // head off at once
      o.ai.pathT = 0;
      n++;
    }
    if (n) this.events.push(['rally', r2(leader.x), r2(leader.y), leader.id, n]);
    return n;
  }

  /** Where a teammate answering « Suis-moi ! » heads: its leader, while still far enough (undefined: fight as usual). */
  private followSpot(t: Tank): Tank | undefined {
    const f = t.follow;
    if (!f) return undefined;
    f.t -= DT;
    const l = this.tanks.find((o) => o.id === f.id);
    if (f.t <= 0 || !l || !l.alive) { t.follow = undefined; return undefined; }
    return Math.hypot(l.x - t.x, l.y - t.y) > RALLY_NEAR ? l : undefined;
  }

  aliveCount(team: number) {
    return this.tanks.filter((t) => t.alive && t.team === team).length;
  }

  netTanks(): NetTank[] {
    return this.tanks.map((t): NetTank => {
      const n: NetTank = [t.id, r2(t.x), r2(t.y), r2(t.body), r2(t.turret), (t.alive ? 1 : 0) | (t.spec.invisible && !this.frozen ? 2 : 0) | this.buffFlags(t)];
      if (t.maxHp > 1) n.push(t.hp);
      if (this.ice) { // the speed it slides at, so the client prediction can replay the ice (iteration 21)
        if (t.maxHp <= 1) n.push(null);
        n.push(r2(t.vx), r2(t.vy));
      }
      return n;
    });
  }
  buffFlags(t: Tank) {
    const b = t.buffs;
    return (b.shield ? BONUS_INFO.shield.flag : 0) | (b.turbo > 0 ? BONUS_INFO.turbo.flag : 0)
      | (b.bounce > 0 ? BONUS_INFO.bounce.flag : 0) | (b.fan > 0 ? BONUS_INFO.fan.flag : 0)
      | (b.heavy ? BONUS_INFO.heavy.flag : 0) | (b.ghost ? BONUS_INFO.ghost.flag : 0) | (b.remote ? BONUS_INFO.remote.flag : 0) | (b.yoyo ? BONUS_INFO.yoyo.flag : 0) | (b.magnet ? BONUS_INFO.magnet.flag : 0) | (b.umbrella ? BONUS_INFO.umbrella.flag : 0) | (t.chill !== undefined ? FLAG_FROZEN | (t.netted ? FLAG_NETTED : 0) | (t.dizzy ? FLAG_DIZZY : 0) | (t.bubbled && !t.netted && !t.dizzy ? FLAG_BUBBLE : 0) : 0)
      | (t.boss && (t.boss.warn > 0 || t.boss.dig === 1) ? FLAG_CHARGING : 0) | (t.mortar && t.mortar.warn > 0 ? FLAG_CHARGING : 0) | (t.launch && t.launch.warn > 0 ? FLAG_CHARGING : 0) | (t.flour && t.flour.warn > 0 ? FLAG_CHARGING : 0) | (t.conj && t.conj.warn > 0 ? FLAG_CHARGING : 0) | (t.boss?.rage ? FLAG_RAGE : 0) | (t.scarab && (t.scarab.phase === 1 || t.scarab.phase === 3) ? FLAG_CHARGING : 0) | (t.skate && t.skate.spin > 0 ? FLAG_CHARGING : 0) | (t.hog && t.hog.curl > 0 ? FLAG_CHARGING : 0) | (t.snowy ? (t.snowy.phase === 0 ? FLAG_BURROW : t.snowy.phase === 2 ? FLAG_CHARGING : 0) : 0) | (under(t) && !t.hop ? FLAG_BURROW : 0) | (t.hop ? (t.hop.air >= 0 ? FLAG_AIR : t.hop.warn > 0 ? FLAG_CHARGING : 0) : 0) | (this.night && t.alert ? FLAG_ALERT : 0) | (t.watch && t.watch.foe ? FLAG_SPOT : 0) | (t.fix && t.fix.t > 0 ? FLAG_REPAIR : 0) | (t.crane && t.crane.held ? FLAG_CHARGING : 0) | (t.art && t.art.warn > 0 ? FLAG_CHARGING : 0) | (t.bugle && t.bugle.warn > 0 ? FLAG_CHARGING : 0) | (t.photo && t.photo.warn > 0 ? FLAG_CHARGING : 0) | (t.fold && t.fold.warn > 0 ? FLAG_CHARGING : 0) | (t.cracker ? FLAG_CRACKER : 0) | (t.patched ? FLAG_PATCHED : 0)
      | (t.blow ? (t.blow.warn > 0 ? FLAG_CHARGING : 0) | (t.blow.blow > 0 && t.chill === undefined ? FLAG_BLOW : 0) : 0) // « Le Souffleur » (iteration 114)
      | (t.sled && t.sled.run > 0 ? FLAG_SLED : 0) // « Le Traîneau » (iteration 115): on its round
      | (t.turtle ? (t.turtle.hide > 0 ? FLAG_SHELLED : 0) | (t.turtle.flip > 0 ? FLAG_FLIPPED : 0) | (t.turtle.ready > 0 && t.turtle.hide <= 0 && t.turtle.flip <= 0 ? FLAG_CHARGING : 0) : 0) // « La Tortue » (iteration 130)
      | (t.plow ? (t.plow.phase === 1 ? FLAG_CHARGING : t.plow.phase === 2 ? FLAG_PLOW : t.plow.phase === 3 ? FLAG_DAZED : 0) : 0)
      | (t.mag ? (t.mag.on ? FLAG_MAGNET | (t.mag.held > 0 && t.mag.t < MAGNET_WARN ? FLAG_CHARGING : 0) : 0) | (Math.min(7, t.mag.held) << MAGNET_HELD_SHIFT) : 0);
  }
  /**
   * « Gel » (iteration 29): every foe of t still on the table (not under it) freezes in an ice cube for FREEZE_TIME
   * seconds (bosses FREEZE_BOSS). Hits still count: a frozen tank shatters with its cube.
   */
  freezeFoes(t: Tank) {
    let n = 0;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o)) continue;
      o.chill = Math.max(o.chill ?? 0, o.boss ? FREEZE_BOSS : FREEZE_TIME);
      o.netted = o.dizzy = o.bubbled = undefined; // the ice takes over from a net (or from the stars of a top)
      if (o.ai) o.ai.dodgeT = 0;
      n++;
    }
    this.events.push(['freeze', r2(t.x), r2(t.y), t.id, n]);
  }
  netBonuses(): NetBonus[] {
    return this.bonuses.map((c): NetBonus => c.gold ? [c.id, r2(c.x), r2(c.y), BONUS_KINDS.indexOf(c.kind), 0, 1] : [c.id, r2(c.x), r2(c.y), BONUS_KINDS.indexOf(c.kind), c.t > BONUS_LIFE - 3 ? 1 : 0]);
  }
  /** « L’Illusionniste » (iteration 58): its mirages, flat [id, owner, x, y, body, turret…] (undefined when there are none). */
  netDecoys(): number[] | undefined {
    if (!this.decoys.length) return undefined;
    const out: number[] = [];
    for (const d of this.decoys) out.push(d.id, d.owner, r2(d.x), r2(d.y), r2(d.body), r2(d.turret));
    return out;
  }
  netBullets(): NetBullet[] {
    return this.bullets.map((b) => [b.id, r2(b.x), r2(b.y), r2(b.vx), r2(b.vy), (b.rocket ? 1 : 0) | (b.heavy ? SHELL_HEAVY : 0) | (b.ghost ? SHELL_GHOST : 0) | (b.net ? SHELL_NET : 0) | (b.bowl ? SHELL_BOWL : 0) | (b.yoyo ? SHELL_YOYO : 0) | (b.boom ? SHELL_BOOM : 0) | (b.candy ? SHELL_CANDY : 0) | (b.roll !== undefined ? SHELL_MARBLE : 0) | (b.snow ? SHELL_SNOW : 0) | (b.bubble !== undefined ? SHELL_BUBBLE : 0) | (b.plane !== undefined ? SHELL_PLANE : 0) | (b.fold ? SHELL_FOLD : 0) | (b.prism ? SHELL_PRISM : 0) | (b.prism === PRISM_RAY ? SHELL_PRISM_RAY : 0) | (b.jug !== undefined ? SHELL_JUGGLE : 0) | (b.jug === JUG_UP ? SHELL_JUG_UP : 0) | (b.ball !== undefined ? SHELL_BALL : 0) | (b.leap !== undefined ? SHELL_LEAP + Math.round((b.leapLen ?? LEAP_LEN) * 4) * (1 << LEAP_SHIFT) : 0), b.owner]);
  }
  netMines(): NetMine[] {
    return this.mines.map((m): NetMine => {
      // « Le réticule » (iteration 44): a player's mine carries its owner (6th field, 5th left at 0) so the reticle can count them; older tabs ignore it
      // « Détonateur » (iteration 52): a remote mine has a 7th field at 1 (and the owner in the 6th, whoever laid it)
      if (m.remote) return [m.id, r2(m.x), r2(m.y), m.fuse >= 0 || m.t > REMOTE_LIFE - 2.5 ? 1 : 0, 0, m.owner, 1];
      // « Le Farceur » (iteration 108): a surprise box has an 8th field, 1 + the crate it pretends to be; « blink » once sprung (older tabs see an enemy mine)
      if (m.box !== undefined) return [m.id, r2(m.x), r2(m.y), m.fuse >= 0 ? 1 : 0, 0, m.owner, 0, 1 + m.box];
      if (m.egg) return [m.id, r2(m.x), r2(m.y), m.fuse >= 0 || m.t > MINE_FUSE - 2.5 ? 1 : 0, 0, m.owner, 0, 0, 1]; // « La Grande Tortue » (iteration 131): an egg, 9th field
      if (m.seed === undefined) return this.tankById(m.owner)?.kind === 'player' ? [m.id, r2(m.x), r2(m.y), m.fuse >= 0 || m.t > MINE_FUSE - 2.5 ? 1 : 0, 0, m.owner] : [m.id, r2(m.x), r2(m.y), m.fuse >= 0 || m.t > MINE_FUSE - 2.5 ? 1 : 0];
      // a seed (iteration 25): fifth field, its age in tenths of a second plus one (older clients ignore it)
      return [m.id, r2(m.x), r2(m.y), m.fuse >= 0 || m.t > m.seed - SEED_BLINK ? 1 : 0, 1 + Math.round(m.t * 10)];
    });
  }

  // -------------------------------------------------------------- AI

  /**
   * First tank a shot fired at `ang` from tank t would hit (or undefined). « Le Perroquet » (iteration 119): a player
   * driven by the computer also checks the echo of its shot, fired from every Perroquet within earshot; a shot whose
   * echo would hit one of its own side first is no use.
   */
  traceShot(t: Tank, ang: number, bounces: number): { hit?: Tank; len: number } {
    const r = this.traceShotRaw(t, ang, bounces);
    if (!r.hit || t.kind !== 'player') return r;
    for (const p of this.tanks) {
      if (!p.parrot || !p.alive || p.team === t.team || p === r.hit || p.chill !== undefined) continue;
      if (Math.hypot(p.x - t.x, p.y - t.y) > PARROT_EAR) continue;
      const echo = this.traceShotRaw(p, ang, p.spec.bounces);
      if (echo.hit && echo.hit.team === t.team) return { len: r.len };
    }
    return r;
  }

  traceShotRaw(t: Tank, ang: number, bounces: number): { hit?: Tank; len: number } {
    const tip = t.r + 0.22;
    const sx = t.x + Math.cos(ang) * tip, sy = t.y + Math.sin(ang) * tip;
    if (bulletBlocked(this.tiles, sx, sy, BULLET_R)) return { len: 0 };
    // in the wind (iteration 23), the AI follows the shell's curve with the gust of the moment (which may change in flight)
    const segs = this.wind !== undefined
      ? castWindy(this.tiles, sx, sy, ang, t.spec.rocket ? ROCKET_SPEED : BULLET_SPEED, bounces, this.gust[0], this.gust[1], 32)
      : castRicochet(this.tiles, sx, sy, ang, bounces, 45, ghostGun(t), this.ramps, t.weapon === 'balle'); // « La Balle magique » (iteration 127): its hops too // a ghost shell (iteration 52) goes through its first wall; « Les tremplins » (iteration 125): the AI knows the leaps
    let acc = 0;
    for (let si = 0; si < segs.length; si++) {
      const s = segs[si];
      let best: Tank | undefined, bestT = 2;
      for (const o of this.tanks) {
        if (s.air) break; // « Les tremplins » (iteration 125): the leap flies over every tank
        if (!o.alive || under(o)) continue;
        if (o === t && si === 0) continue;
        // a ricochet that comes back is checked against a wider self (the shooter keeps moving), and allies get a little
        // margin too: without it the AI could fire a rebound that it then drove into (players saw them self-destruct)
        const pad = o === t ? 0.55 : o.team === t.team ? 0.15 : 0.04;
        const u = segCircle(s, o.x, o.y, o.r + BULLET_R + pad);
        if (u >= 0 && u < bestT) { bestT = u; best = o; }
      }
      // mines also stop bullets: shooting into a mine near us is bad, near foes is fine
      const segLen = Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
      // an Aimant with its field on (iteration 27) catches whatever comes near: the shot is lost (and its own allies know it)
      for (const o of this.tanks) {
        if (o === t || !o.alive || !o.mag?.on) continue;
        const u = segCircle(s, o.x, o.y, o.r + 0.9);
        if (u >= 0 && u < bestT) return { len: acc + segLen * u };
      }
      if (best && best.hog && best.hog.curl > 0 && best !== t) return { len: acc + segLen * bestT }; // « Le Hérisson » (iteration 99): rolled up, its spines send it back
      if (best && best.turtle && best.turtle.hide > 0 && best !== t && !t.buffs.heavy) return { len: acc + segLen * bestT }; // « La Tortue » (iteration 130): in its shell, it would glance off
      if (best && best.gt && best !== t && !t.buffs.heavy && best.turtle!.flip <= 0) { // « La Grande Tortue » (iteration 131): only her bare back
        const hx = s.x0 + (s.x1 - s.x0) * bestT, hy = s.y0 + (s.y1 - s.y0) * bestT;
        if (!strikesBack(best.x, best.y, best.body, hx, hy)) return { len: acc + segLen * bestT };
      }
      if (best && (best.kind === 'rampart' || best.kind === 'train' || best.kind === 'plow') && best !== t) {
        // the shield would send it back: no use (and the AI-driven players learn to go round it)
        const hx = s.x0 + (s.x1 - s.x0) * bestT, hy = s.y0 + (s.y1 - s.y0) * bestT;
        if (this.shieldFaces(best, hx, hy)) return { len: acc + segLen * bestT };
      }
      // « Les moulins » (iteration 63): a sail that will be in the way when the shell gets there stops it
      if (this.mills.length) {
        const sp = t.spec.rocket ? ROCKET_SPEED : BULLET_SPEED;
        const ms = t.kind === 'windmill' ? this.mills.filter((m) => m.owner !== t.id) : this.mills; // its own sails let its shells through
        const u = sailOnFlight(ms, this.millSpin, s.x0, s.y0, s.x1, s.y1, acc / sp, sp);
        if (u >= 0 && (!best || u < bestT)) return { len: acc + segLen * u };
      }
      if (best) return { hit: best, len: acc + segLen * bestT };
      acc += segLen;
    }
    return { len: acc };
  }

  /** Can tank t make out tank o? Always by day; at night only up close, or right after o fired. */
  canSee(t: Tank, o: Tank) {
    if (o.team === t.team) return true;
    if (this.hide && t.kind === 'player' && o.kind === 'player') return this.hideSees(t, o); // « Le cache-cache » (iteration 123): its own rules of sight
    // a tank in a tunnel is out of sight, unless you are right at its door (iteration 13)
    if (this.inTunnel(o) && (o.x - t.x) ** 2 + (o.y - t.y) ** 2 > TUNNEL_SIGHT * TUNNEL_SIGHT) return false;
    // hidden in a hedge (iteration 85), unless right beside it, or its muzzle flash just gave it away
    if (this.hedges && o.reveal <= 0 && inHedge(this.tiles, o.x, o.y) && (o.x - t.x) ** 2 + (o.y - t.y) ** 2 > HEDGE_SIGHT * HEDGE_SIGHT) return false;
    // lost in a bank of mist (iteration 26), unless close by, or its muzzle flash (or a lightning flash) just gave it away
    if (this.fogNow.length && o.reveal <= 0 && this.flash <= 0 && fogHides(this.fogNow, o.x, o.y, t.x, t.y, o.r)) return false;
    // lost in a cloud of the Meunier's flour (iteration 64): just like the mist
    if (this.clouds.length && o.reveal <= 0 && this.flash <= 0 && fogHides(this.clouds, o.x, o.y, t.x, t.y, o.r)) return false;
    // lost in a squall of snow (iteration 54): nobody sees far, unless a muzzle flash (or lightning) gives it away
    if (this.whiteout > 0 && o.reveal <= 0 && this.flash <= 0 && blizzardHides(this.whiteout, o.x, o.y, t.x, t.y, o.r)) return false;
    if (!this.night || o.reveal > 0 || this.flash > 0) return true;
    // « Les réverbères » (iteration 62): under a lit street lamp, a tank is seen from the whole table
    if (this.lamps.length && this.inLamplight(o.x, o.y)) return true;
    const d = NIGHT_SIGHT + o.r;
    return (o.x - t.x) ** 2 + (o.y - t.y) ** 2 < d * d;
  }

  private nearestFoe(t: Tank): Tank | undefined {
    let best: Tank | undefined, bd = Infinity;
    for (const o of this.tanks) {
      if (!o.alive || o.team === t.team || under(o) || !this.canSee(t, o)) continue;
      if (this.petard && !this.petardFoe(t, o)) continue;
      if (this.chairs && !this.chairFoe(t, o)) continue;
      if (this.hide && !this.hideFoe(t, o)) continue;
      const d = Math.hypot(o.x - t.x, o.y - t.y) * (o.bugle && t.kind === 'player' ? 0.6 : 1) // « Le Clairon » (iteration 111): AI-driven players silence it first
        * (o.blow && o.blow.warn > 0 && t.kind === 'player' ? 0.5 : 1); // « Le Souffleur » (iteration 114): and strike while its bellows fill
      if (d < bd) { bd = d; best = o; }
    }
    return best;
  }

  private updateAI(t: Tank) {
    const ai = t.ai!;
    const spec = t.spec;
    ai.think -= DT;
    ai.mineCd -= DT;
    ai.hesitate -= t.rally ? DT * RALLY_REACT : DT; // « Le Clairon » (iteration 111): under the charge, quicker on the trigger
    const foe = this.nearestFoe(t);
    t.alert = !!foe;
    if (!foe) {
      if (this.flip && t.kind === 'player' && this.flipIdle(t)) return; // « Le flipper » (iteration 72): nobody in sight, the golden bumper is
      if ((this.race || this.chairs || this.hide) && t.kind === 'player' && ai.goal !== undefined && spec.speed > 0) { // « Le rallye » (iteration 82): nobody in sight, keep racing (« Les chaises musicales », iteration 117: keep heading for the stool; « Le cache-cache », iteration 123: for its hiding place, or its hunch)
        ai.locked = false;
        this.aiMove(t, { x: (ai.goal % W) + 0.5, y: Math.floor(ai.goal / W) + 0.5 });
        const sweep = this.hide && this.isSeeker(t) ? Math.sin(this.tick * 0.06 + t.id) * 0.75 : 0; // a seeker sweeps its lantern as it goes
        t.turret = rotateToward(t.turret, t.body + sweep, spec.turretSpeed * DT);
        return;
      }
      if (this.hide && t.kind === 'player') return; // (no hunch yet, or the round is over: wait)
      // nobody in sight (night, or everyone hiding in tunnels): go and look for them
      if (this.tanks.some((o) => o.alive && o.team !== t.team && !under(o))) this.aiProwl(t);
      else if (t.follow) { const l = this.followSpot(t); if (l && spec.speed > 0) this.aiMove(t, l); } // the table is clear: still come along
      return;
    }
    ai.seenX = foe.x; ai.seenY = foe.y; ai.seenT = 5;
    // the boss holds still (and holds its fire) while its volley charges
    if (t.boss && t.boss.warn > 0) { if (t.kind !== 'bombard' && t.kind !== 'trawler' && t.kind !== 'spinner') t.turret += DT * 2.5; return; }
    if (t.mortar && t.mortar.warn > 0) return; // the Mortier holds still while it aims (updateMortar turns its barrel)
    if (t.flour && t.flour.warn > 0) return; // and the Meunier while it raises its sack (iteration 64)

    // « Détonateur » (iteration 52): a foe on one of its remote mines, nobody friendly near: boom
    if (this.remoteWorth(t) && t.mineCd <= 0) this.detonate(t);
    if (ai.think <= 0) {
      ai.think = spec.skill >= 2 ? 0.18 : 0.3;
      ai.snow = undefined;
      if (t.roo) this.rooThink(t, foe); // « Le Kangourou » (iteration 90): curved throws only
      else this.aiThinkAim(t, foe);
      ai.seed = t.kind === 'player' ? this.seedTarget(t) : undefined;
      if (ai.seed) { ai.aim = Math.atan2(ai.seed.y - t.y, ai.seed.x - t.x); ai.aimValid = true; }
      // « Le flipper » (iteration 72): the golden bumper in a clear line, when there is no shot at a rival (and now and then anyway)
      ai.pin = this.flip && t.kind === 'player' && !ai.seed && (!ai.aimValid || (t.id + this.tick) % 3 === 0) ? this.flipAim(t) : undefined;
      if (ai.pin !== undefined) { ai.aim = ai.pin; ai.aimValid = true; }
      if (spec.mines > 0 && ai.mineCd <= 0 && !this.race && !(this.billard?.curl && t.kind === 'player') && !(t.kind === 'player' && this.tanks.some((o) => o.plow && o.alive)) && this.ownMines(t) < spec.mines && !this.mines.some((m) => m.remote && m.owner === t.id && !m.dead)) { // « Le rallye » (iteration 82): AI racers keep their eyes on the road, no mines; « Le Chasse-neige » (iteration 84): AI players lay none either, its charges would set them off at their feet
        const d = Math.hypot(foe.x - t.x, foe.y - t.y);
        const allyNear = this.tanks.some((o) => o.alive && o !== t && o.team === t.team && Math.hypot(o.x - t.x, o.y - t.y) < MINE_BLAST + 0.6);
        // never under a foe's nose (it would set it off before we get away), and only with a way out (iteration 13:
        // players watched enemies blow themselves up on their own mines)
        const way = !allyNear && d > 2.4 ? this.mineEscape(t, foe) : undefined;
        if (way !== undefined && (d < 6 ? Math.random() < 0.35 : Math.random() < 0.06)) {
          if (this.tryMine(t)) {
            ai.escape = way;
            ai.mineCd = 3 + Math.random() * 4;
            ai.path = [];
            ai.pathT = 0;
          }
        }
      }
    }

    if (ai.kick !== undefined) { ai.aim = ai.kick; ai.aimValid = true; } // « Le ballon » (iteration 55): the ball first
    // « Le ball-trap » (iteration 96): a cannonball about to fall on a friend comes before anything else
    ai.flak = t.kind === 'player' && this.lobs.length ? this.flakShot(t) : undefined;
    if (ai.flak) { ai.aim = ai.flak.aim; ai.aimValid = true; }
    else if (t.buffs.umbrella) { const a = this.brollyAim(t); if (a !== undefined) { ai.aim = a; ai.aimValid = false; } } // « Le Parapluie » (iteration 110): the canopy toward the shot
    // turret
    if (!ai.aimValid && spec.skill === 0) {
      ai.wanderT -= DT;
      if (ai.wanderT <= 0) {
        ai.wanderT = 1 + Math.random() * 2;
        ai.wanderAim = Math.atan2(foe.y - t.y, foe.x - t.x) + (Math.random() - 0.5) * 2.2;
      }
      ai.aim = ai.wanderAim;
    }
    t.turret = rotateToward(t.turret, ai.aim, spec.turretSpeed * DT);

    // fire
    if (t.fireCd <= 0 && ai.hesitate <= 0 && this.ownBullets(t) < spec.maxBullets) {
      const aligned = spec.skill === 0 || Math.abs(angDiff(t.turret, ai.aim)) < 0.06;
      const res = aligned ? this.traceShot(t, t.turret, yoyoGun(t) ? 0 : spec.bounces) : undefined;
      const seed = ai.seed;
      if (ai.flak) {
        // « Le ball-trap » (iteration 96): hold the fire until the shell will meet the ball low enough, then pull at once
        if (ai.flak.ready && Math.abs(angDiff(t.turret, ai.flak.aim)) < 0.07 && this.tryFire(t)) { ai.locked = false; ai.hesitate = 0.25; }
      } else if (ai.kick !== undefined && Math.abs(angDiff(t.turret, ai.kick)) < 0.07) {
        // « Le ballon » (iteration 55): a shot into the ball, toward the right goal
        if (this.tryFire(t)) { ai.kick = undefined; ai.hesitate = 0.3 + Math.random() * 0.3; }
      } else if (seed && !seed.dead && Math.abs(angDiff(t.turret, Math.atan2(seed.y - t.y, seed.x - t.x))) < 0.05) {
        // the seed is in the sights: no hesitation, it will not dodge
        if (this.tryFire(t)) { ai.seed = undefined; ai.hesitate = 0.3; }
      } else if (ai.pin !== undefined && Math.abs(angDiff(t.turret, ai.pin)) < 0.035) {
        // « Le flipper » (iteration 72): a glancing shot at the golden bumper
        if (this.tryFire(t)) { ai.pin = undefined; ai.hesitate = 0.8 + Math.random() * 0.9; }
      } else if (ai.snow && aligned && !res?.hit) {
        // a snowman in the way (iteration 53): an unhurried shot to clear it
        if (this.tryFire(t)) { ai.snow = undefined; ai.hesitate = 0.5 + Math.random() * 0.5; }
      } else if (t.weapon === 'obusier') {
        // « L’Obusier » (iteration 95): a foe within reach (behind a wall first), a moment to make up its mind, and the cannonball flies
        const spot = this.gunSpot(t);
        if (spot && !ai.locked) { ai.locked = true; ai.hesitate = spec.reaction * (0.6 + Math.random() * 0.8); }
        else if (spot) { this.gunAt(t, spot.x, spot.y); ai.locked = false; ai.hesitate = 0.6 + Math.random() * 0.6; }
        else ai.locked = false;
      } else if (t.roo) {
        // « Le Kangourou » (iteration 90): an arc to a foe in its sights, a moment to make up its mind, and the boomerang flies
        const arc = ai.arc;
        if (arc && Math.abs(angDiff(t.turret, arc.aim)) < 0.06) {
          if (!ai.locked) { ai.locked = true; ai.hesitate = spec.reaction * (0.6 + Math.random() * 0.8); }
          else { this.rooThrow(t, arc); ai.locked = false; ai.arc = undefined; ai.hesitate = ROO_REST + Math.random() * 0.5; }
        } else if (!arc) ai.locked = false;
      } else if (res?.hit && res.hit.team !== t.team && this.canSee(t, res.hit) && (!yoyoGun(t) || Math.hypot(res.hit.x - t.x, res.hit.y - t.y) < YOYO_REACH + 0.8) && (t.weapon !== 'tromblon' || yoyoGun(t) || res.len < MARBLE_REACH - 0.3) && !(this.billard?.curl && t.kind === 'player' && res.len > 3.5)) { // « Le curling » (iteration 109): AI players mind their stones, they only shoot a foe that comes close // « Le Tromblon » (iteration 103): only within its marbles' reach // the Yo-yo (iteration 80): only within its string's reach
        if (!ai.locked) {
          // spotted a shot: take a human-ish moment before pulling the trigger
          ai.locked = true;
          ai.hesitate = spec.reaction * (0.6 + Math.random() * 0.8);
        } else {
          const aim = t.turret;
          t.turret += (Math.random() * 2 - 1) * spec.aimError;
          // the shaky aim must not turn the shot back on itself or a friend: if it would, fire the steady one
          const shaken = this.traceShot(t, t.turret, spec.bounces).hit;
          if (shaken && shaken.team === t.team) t.turret = aim;
          this.tryFire(t);
          t.turret = aim;
          ai.locked = false;
          ai.hesitate = 0.2 + Math.random() * 0.4;
        }
      } else if (aligned) {
        ai.locked = false;
      }
    }

    const hideAt = this.hide && t.kind === 'player' && !this.isSeeker(t) && ai.goal !== undefined ? { x: (ai.goal % W) + 0.5, y: Math.floor(ai.goal / W) + 0.5 } : undefined; // « Le cache-cache » (iteration 123): a hider fires back, but keeps to its hiding place
    if (spec.speed > 0) this.aiMove(t, hideAt || (t.follow && this.followSpot(t)) || foe);
  }

  /**
   * A seed of the Semeur worth shooting (iteration 25): landed, right next to the Semeur so its blast hurts it, far
   * enough from the shooter and its friends, with nothing in the way. Used by AI-driven players (teammates, rivals, demo).
   */
  seedTarget(t: Tank): Mine | undefined {
    let best: Mine | undefined, bd = Infinity;
    for (const sw of this.tanks) {
      if (!sw.alive || sw.kind !== 'sower' || sw.team === t.team) continue;
      for (const m of this.mines) {
        if (m.dead || m.seed === undefined || m.owner !== sw.id || m.t < SEED_FLIGHT + 0.1) continue;
        const R = m.blast ?? SEED_BLAST;
        if (Math.hypot(m.x - sw.x, m.y - sw.y) > R + sw.r * 0.4 - 0.15) continue;
        const d = Math.hypot(m.x - t.x, m.y - t.y);
        if (d < R + 0.9 || d > 12 || d >= bd) continue;
        if (this.tanks.some((o) => o.alive && o.team === t.team && Math.hypot(o.x - m.x, o.y - m.y) < R + 0.6)) continue;
        if (this.traceShot(t, Math.atan2(m.y - t.y, m.x - t.x), 0).len < d - t.r - 0.5) continue; // a wall or a tank in the way
        best = m; bd = d;
      }
    }
    return best;
  }

  /** Night, nobody in sight: sweep the turret and creep toward the last sighting, or prowl around. */
  private aiProwl(t: Tank) {
    const ai = t.ai!;
    if (t.boss && t.boss.warn > 0) { if (t.kind !== 'bombard' && t.kind !== 'trawler' && t.kind !== 'spinner') t.turret += DT * 2.5; return; }
    ai.locked = false;
    ai.aimValid = false;
    ai.seenT -= DT;
    ai.prowlT -= DT;
    let spot: Pt;
    if (ai.seenT > 0) spot = { x: ai.seenX, y: ai.seenY };
    else {
      if (ai.prowlT <= 0) {
        // it can hear engines somewhere out there: head roughly toward a random foe
        const foes = this.tanks.filter((o) => o.alive && o.team !== t.team);
        const f = foes[Math.floor(Math.random() * foes.length)];
        ai.prowlT = 3 + Math.random() * 3;
        ai.prowlX = Math.max(1, Math.min(W - 1, f.x + (Math.random() - 0.5) * 8));
        ai.prowlY = Math.max(1, Math.min(H - 1, f.y + (Math.random() - 0.5) * 8));
      }
      spot = { x: ai.prowlX, y: ai.prowlY };
    }
    ai.wanderT -= DT;
    if (ai.wanderT <= 0) {
      ai.wanderT = 0.8 + Math.random() * 1.4;
      ai.wanderAim = Math.atan2(spot.y - t.y, spot.x - t.x) + (Math.random() - 0.5) * 2.4;
    }
    t.turret = rotateToward(t.turret, ai.wanderAim, t.spec.turretSpeed * 0.6 * DT);
    if (t.spec.speed > 0) this.aiMove(t, (t.follow && this.followSpot(t)) || spot);
  }

  private aiThinkAim(t: Tank, foe: Tank) {
    const ai = t.ai!;
    const spec = t.spec;
    if (spec.skill === 0) { ai.aimValid = false; return; }
    const foes = this.tanks.filter((o) => o.alive && o.team !== t.team && !under(o) && this.canSee(t, o));
    let bestAng = 0, bestScore = -Infinity;
    const bounces = yoyoGun(t) ? 0 : spec.bounces; // a yo-yo never bounces (iteration 81)
    const tryAng = (ang: number, bias: number) => {
      const res = this.traceShot(t, ang, bounces);
      if (!res.hit || res.hit.team === t.team) return;
      if (this.petard && !this.petardFoe(t, res.hit)) return;
      if (this.chairs && !this.chairFoe(t, res.hit)) return;
      if (this.hide && !this.hideFoe(t, res.hit)) return;
      const turn = Math.abs(angDiff(t.turret, ang));
      const score = bias - res.len * 0.08 - turn * 0.6;
      if (score > bestScore) { bestScore = score; bestAng = ang; }
    };
    for (const f of foes) {
      tryAng(Math.atan2(f.y - t.y, f.x - t.x), 1);
    }
    // « Les tremplins » (iteration 125): a shot over a ramp, straight at it, sails over the wall in between
    if (this.ramps && foes.length) {
      for (const c of this.rampCells) {
        const cx = (c % W) + 0.5, cy = Math.floor(c / W) + 0.5, d = Math.hypot(cx - t.x, cy - t.y);
        if (d > 9 || d < 0.9) continue;
        for (const k of [-0.18, 0, 0.18]) tryAng(Math.atan2(cy + k - t.y, cx - k - t.x), 0.3);
      }
    }
    if (bounces > 0 && t.kind !== 'rampart' && (spec.skill >= 2 || Math.random() < 0.5)) { // the Rempart keeps its shield on its foe
      const n = this.wind !== undefined ? (spec.skill >= 2 ? 28 : 12) : spec.skill >= 2 ? 64 : 24; // curved traces cost more
      const off = Math.random() * ((Math.PI * 2) / n);
      for (let i = 0; i < n; i++) tryAng(off + (i * Math.PI * 2) / n, 0);
    }
    // « Le Prisme » (iteration 126): failing a clean shot, one of the two twins out of a ricochet may find the foe
    if (t.kind === 'prism' && bestScore < -0.6 && foes.length) {
      const n = 36, off = Math.random() * ((Math.PI * 2) / n);
      for (let i = 0; i < n; i++) {
        const ang = off + (i * Math.PI * 2) / n;
        const res = this.prismTwinHit(t, ang);
        if (!res.hit || res.hit.team === t.team || !foes.includes(res.hit)) continue;
        if (this.traceShot(t, ang, bounces).hit?.team === t.team) continue;
        const score = -0.4 - res.len * 0.08 - Math.abs(angDiff(t.turret, ang)) * 0.6;
        if (score > bestScore) { bestScore = score; bestAng = ang; }
      }
    }
    // « Les tonneaux » (iteration 118): a keg in a clear line with a foe beside it (and no friend) is worth a shell, more than a long ricochet
    const keg = this.kegs ? this.kegShot(t) : undefined;
    if (keg !== undefined && (bestScore === -Infinity || bestScore < -1.2 || Math.random() < 0.4)) {
      ai.aim = keg + (spec.skill >= 3 ? 0 : (Math.random() - 0.5) * 0.03);
      ai.aimValid = ai.snow = true;
      return;
    }
    if (bestScore > -Infinity) {
      // fine-tune around the best angle so ricochets graze less
      if (spec.skill >= 3) for (const d of [-0.03, 0.03]) tryAng(bestAng + d, 0);
      ai.aim = bestAng + (spec.skill >= 3 ? 0 : (Math.random() - 0.5) * 0.04);
      ai.aimValid = true;
    } else if (this.snowmen && this.snowInTheWay(t, foe)) {
      ai.aim = Math.atan2(foe.y - t.y, foe.x - t.x);
      ai.aimValid = ai.snow = true;
    } else {
      ai.aimValid = false;
      ai.aim = Math.atan2(foe.y - t.y, foe.x - t.x) + (Math.random() - 0.5) * 0.6;
    }
  }

  /**
   * « Les tremplins » (iteration 125): an angle at which a shell from t rolls onto a ramp, leaps and then hits a foe
   * (the demo uses it; with `loose`, failing that, any shot that leaps off a ramp and hits no friend). Undefined: none.
   */
  rampShot(t: Tank, loose = false): number | undefined {
    if (!this.ramps || !t.alive) return undefined;
    const tip = t.r + 0.22;
    let best: number | undefined, bs = Infinity, any: number | undefined, as = Infinity;
    for (const c of this.rampCells) {
      const cx = (c % W) + 0.5, cy = Math.floor(c / W) + 0.5, d = Math.hypot(cx - t.x, cy - t.y);
      if (d > 11 || d < 0.9) continue;
      for (const k of [-0.3, -0.15, 0, 0.15, 0.3]) {
        const ang = Math.atan2(cy + k - t.y, cx - k - t.x);
        const segs = castRicochet(this.tiles, t.x + Math.cos(ang) * tip, t.y + Math.sin(ang) * tip, ang, 0, d + 1, false, true);
        if (!segs.some((sg) => sg.air)) continue; // a wall or the ramp missed
        const res = this.traceShot(t, ang, t.spec.bounces);
        if (res.hit && res.hit.team === t.team) continue;
        if (res.hit && res.len < bs) { bs = res.len; best = ang; }
        else if (!res.hit && d < as) { as = d; any = ang; }
      }
    }
    return best ?? (loose ? any : undefined);
  }

  /**
   * « Les tonneaux » (iteration 118): the angle of a straight shot at a powder keg whose burst would catch a foe (seen, not
   * hiding under the table) and neither this tank nor a friend; the keg with the most foes around it, then the nearest.
   */
  kegShot(t: Tank): number | undefined {
    if (t.spec.skill === 0) return undefined;
    let best: number | undefined, bestScore = -Infinity;
    const reach = KEG_BLAST + 0.25;
    for (let i = 0; i < this.tiles.length; i++) {
      if (this.tiles[i] !== Tile.Keg) continue;
      const kx = (i % W) + 0.5, ky = Math.floor(i / W) + 0.5;
      const d = Math.hypot(kx - t.x, ky - t.y);
      if (d < reach + t.r + 0.6 || d > 13) continue;
      let foes = 0, friend = false;
      for (const o of this.tanks) {
        if (!o.alive || under(o) || Math.hypot(o.x - kx, o.y - ky) > reach + o.r * 0.4) continue;
        if (o.team === t.team) { friend = true; break; }
        if (this.canSee(t, o) || Math.hypot(o.x - t.x, o.y - t.y) < 9) foes++;
      }
      if (friend || !foes) continue;
      const ang = Math.atan2(ky - t.y, kx - t.x);
      if (this.traceShot(t, ang, 0).hit) continue; // a tank in the way
      const tip = t.r + 0.22, sx = t.x + Math.cos(ang) * tip, sy = t.y + Math.sin(ang) * tip;
      if (bulletBlocked(this.tiles, sx, sy, BULLET_R)) continue;
      const seg = castRicochet(this.tiles, sx, sy, ang, 0, 14)[0];
      if (!seg || Math.abs(seg.x1 - kx) > 0.72 || Math.abs(seg.y1 - ky) > 0.72) continue; // a wall or another block in the way
      const score = foes * 10 - d;
      if (score > bestScore) { bestScore = score; best = ang; }
    }
    return best;
  }

  /**
   * « Les bonshommes de neige » (iteration 53): is a snowman all that stands between this tank and its foe (in sight, not
   * too far, no friend in the line)? Then a shell or two will open the way.
   */
  private snowInTheWay(t: Tank, foe: Tank): boolean {
    if (t.spec.skill === 0 || !foe.alive || under(foe) || !this.canSee(t, foe)) return false;
    const d = Math.hypot(foe.x - t.x, foe.y - t.y);
    if (d > 10) return false;
    const ang = Math.atan2(foe.y - t.y, foe.x - t.x);
    const res = this.traceShot(t, ang, 0);
    if (res.hit || res.len < 0.6 || res.len > d) return false; // a tank (friend or foe) first, or no snowman before the foe
    const tip = t.r + 0.22, end = tip + res.len + 0.2;
    const ex = t.x + Math.cos(ang) * end, ey = t.y + Math.sin(ang) * end;
    return isSnowman(tileAt(this.tiles, Math.floor(ex), Math.floor(ey)));
  }

  private aiMove(t: Tank, foe: Pt) {
    const ai = t.ai!;
    // threats: incoming bullets
    let ax = 0, ay = 0, threat = false;
    for (const b of this.bullets) {
      const rx = t.x - b.x, ry = t.y - b.y;
      const v2 = b.vx * b.vx + b.vy * b.vy;
      const tt = (rx * b.vx + ry * b.vy) / v2;
      // simple tanks notice incoming shots late (and not every time)
      const notice = t.spec.skill >= 2 ? 0.9 : 0.5;
      if (tt <= 0 || tt > notice) continue;
      if (t.spec.skill < 2 && (b.id + t.id) % 3 === 0) continue;
      if (t.kind === 'rampart' && this.shieldFaces(t, t.x - b.vx, t.y - b.vy)) continue; // head-on: it trusts its shield
      if (t.mag?.on) continue; // its field will catch it
      if (t.buffs.umbrella && Math.abs(angDiff(t.turret, Math.atan2(-ry, -rx))) < UMBRELLA_ARC * 0.8) continue; // « Le Parapluie » (iteration 110): it trusts its umbrella
      if (this.petard && this.petard.holder === t.id && (b.id + this.tick) % 3 !== 0) continue; // « Le pétard »: the carrier is in too much of a hurry to dodge (most of the time)
      if (this.chairs?.phase === 1 && ai.spot && (b.id + this.tick) % 3 !== 0) continue; // « Les chaises musicales » (iteration 117): racing for a stool, no time to dodge (most of the time)
      const cx = rx - b.vx * tt, cy = ry - b.vy * tt;
      const d = Math.hypot(cx, cy);
      if (d > t.r + 0.55) continue;
      threat = true;
      if (d < 1e-3) { ax += -b.vy; ay += b.vx; } else { ax += (cx / d) * (1.2 - tt); ay += (cy / d) * (1.2 - tt); }
    }
    for (const m of this.mines) {
      if (m.seed !== undefined && m.owner === t.id) continue; // the Semeur strolls among its own seeds
      if (this.hiddenMine(m, t)) continue; // buried in the sand: it does not see it (iteration 36)
      if (this.magnetable(t, m)) continue; // « Le Ferrailleur » (iteration 68): no fear of a mine its magnet will lift
      const dx = t.x - m.x, dy = t.y - m.y;
      const d = Math.hypot(dx, dy);
      // on a bridge, the blast reaches further: the planks give way under it (iteration 33)
      if (d >= (m.blast ?? MINE_BLAST) + (tileAt(this.tiles, Math.floor(t.x), Math.floor(t.y)) === Tile.Bridge ? 1.1 : 0.7)) continue;
      threat = true;
      if (d < 0.08) {
        // sitting right on it (a mine just laid): there is no « away », take the planned way out (iteration 13: they
        // used to freeze on the spot until their own mine went off)
        const a = ai.escape ?? t.body;
        ax += Math.cos(a) * 1.5; ay += Math.sin(a) * 1.5;
      } else { ax += dx / (d + 0.01) * 1.5; ay += dy / (d + 0.01) * 1.5; }
    }
    // « Les tonneaux » (iteration 118): a keg whose fuse burns (everyone hears the hiss): get away from it
    for (const k of this.kegFuses) {
      const dx = t.x - (k.cell % W) - 0.5, dy = t.y - Math.floor(k.cell / W) - 0.5;
      const d = Math.hypot(dx, dy);
      if (d < KEG_BLAST + t.r + 0.5) { threat = true; ax += dx / (d + 0.01) * 2; ay += dy / (d + 0.01) * 2; }
    }
    // announced lightning strikes: get out of the ring (everyone notices the crackling, even simple tanks)
    for (const bo of this.bolts) {
      if (t.kind === 'thunder') break; // its own lightning never touches it
      if (bo.rod !== undefined) continue; // a lightning rod takes it (iteration 70): nothing to fear
      const dx = t.x - bo.x, dy = t.y - bo.y;
      const d = Math.hypot(dx, dy);
      if (d < BOLT_R + t.r + 0.45) { threat = true; ax += dx / (d + 0.01) * 2; ay += dy / (d + 0.01) * 2; }
    }
    // « L’Artificier » (iteration 71): keep away from a foe with a firecracker on its back (and from anyone whose fuse is nearly out)
    if (!t.cracker) {
      for (const o of this.tanks) {
        if (o === t || !o.alive || !o.cracker || (o.team === t.team && o.cracker.fuse > CRACKER_WARN + 0.5)) continue;
        const dx = t.x - o.x, dy = t.y - o.y;
        const d = Math.hypot(dx, dy);
        if (d < t.r + o.r + 1.1) { threat = true; ax += dx / (d + 0.01) * 2; ay += dy / (d + 0.01) * 2; }
      }
    }
    // a cannonball of the Mortier is coming down: everyone sees its ring on the floor and clears it (iteration 34)
    for (const lb of this.lobs) {
      if (lb.cracker) continue; // « L’Artificier »: a firecracker follows its foe anyway (the AI hands it over instead)
      if (lb.gun && lb.team !== t.team && lb.t < lb.dur * 0.4) continue; // « L’Obusier » (iteration 95): a player's ring is spotted a moment late
      const dx = t.x - lb.x1, dy = t.y - lb.y1;
      const d = Math.hypot(dx, dy);
      if (d < MORTAR_BLAST + t.r + 0.5) { threat = true; ax += dx / (d + 0.01) * 2; ay += dy / (d + 0.01) * 2; }
    }
    // the Tortillard is coming (iteration 49): off the track, sideways, before the leading car gets there
    if (this.rail && t.kind !== 'wagon' && t.kind !== 'train') {
      for (const o of this.tanks) {
        if (!o.alive || !o.rail || Math.abs(o.rail.v) < TRAIN_RAM_SPEED) continue;
        const [lead, hx, hy] = this.trainLead(o);
        const rx = t.x - lead.x, ry = t.y - lead.y;
        const along = rx * hx + ry * hy, lat = rx * -hy + ry * hx;
        if (along < -0.3 || along > TRAIN_LOOK || Math.abs(lat) > lead.r + t.r + 0.4) continue;
        threat = true;
        const side = lat >= 0 ? 1 : -1;
        ax += -hy * side * 2.4; ay += hx * side * 2.4;
      }
    }
    // « Le Chasse-neige » (iteration 84): its lane is drawn on the floor while it revs: everyone gets out of it, sideways
    for (const o of this.tanks) {
      if (o === t || !o.alive || !o.plow || (o.plow.phase !== 1 && o.plow.phase !== 2)) continue;
      const hx = Math.cos(o.plow.dir), hy = Math.sin(o.plow.dir);
      const rx = t.x - o.x, ry = t.y - o.y;
      const along = rx * hx + ry * hy, lat = rx * -hy + ry * hx;
      if (along < 0 || along > PLOW_RUN || Math.abs(lat) > o.r + t.r + 0.35) continue;
      threat = true;
      const side = lat >= 0 ? 1 : -1;
      ax += -hy * side * 2.4; ay += hx * side * 2.4;
    }
    // the ground shakes where the Foreur is about to burst out: everyone clears the spot
    for (const o of this.tanks) {
      if (o === t || !o.alive || o.boss?.dig !== 3) continue;
      const dx = t.x - o.x, dy = t.y - o.y;
      const d = Math.hypot(dx, dy);
      if (d < DRILL_BLAST + t.r + 0.5) { threat = true; ax += dx / (d + 0.01) * 2; ay += dy / (d + 0.01) * 2; }
    }
    // « Le puzzle » (iteration 91): the piece under it wobbles: nothing else matters, off it by the shortest way to firm floor
    if (this.puzzle?.loose.size && this.looseCell(Math.floor(t.y) * W + Math.floor(t.x))) {
      const end = ai.path[ai.path.length - 1];
      if (!ai.path.length || end === undefined || this.looseCell(end)) ai.path = this.firmPath(t);
      ai.pathT = 0.5;
      ai.dodgeT = 0;
      const c = ai.path[0];
      if (c !== undefined) {
        const dx = (c % W) + 0.5 - t.x, dy = Math.floor(c / W) + 0.5 - t.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.3) ai.path.shift();
        else this.driveTank(t, dx / d, dy / d, DT);
      }
      return;
    }
    if (threat) {
      const l = Math.hypot(ax, ay) || 1;
      ai.dodgeX = ax / l; ai.dodgeY = ay / l; ai.dodgeT = 0.25;
      ai.path = [];
      // « Les sables mouvants »: never dodge into a whirl, sidestep instead (iteration 85: the dodge used to throw it in)
      if (this.quick && this.sinks(t) && !onQuick(this.belts, t.x, t.y)) {
        const into = (x: number, y: number) => onQuick(this.belts, t.x + x * 0.8, t.y + y * 0.8) || onQuick(this.belts, t.x + x * 0.4, t.y + y * 0.4);
        const dx = ai.dodgeX, dy = ai.dodgeY;
        if (into(dx, dy)) for (const [x, y] of [[-dy, dx], [dy, -dx], [-dx, -dy]]) if (!into(x, y)) { ai.dodgeX = x; ai.dodgeY = y; break; }
      }
    }
    if (ai.dodgeT > 0) {
      ai.dodgeT -= DT;
      this.driveTank(t, ai.dodgeX, ai.dodgeY, DT);
      return;
    }

    // « Le curling » (iteration 109): close to the spot behind its stone, straight there, then hold still and shoot
    if (ai.spot && (this.billard?.curl || this.chairs)) { // « Les chaises musicales » (iteration 117): onto the cushion, and stay there
      const dx = ai.spot[0] - t.x, dy = ai.spot[1] - t.y, d = Math.hypot(dx, dy);
      if (d < (this.chairs ? 0.1 : 0.2)) { ai.path = []; return; }
      if (d < 2.2 && this.lineClear(t.x, t.y, ai.spot[0], ai.spot[1])) { ai.path = []; this.driveTank(t, dx / d, dy / d, DT); return; }
    }
    ai.pathT -= DT;
    if (ai.path.length === 0 || ai.pathT <= 0) {
      this.aiPlan(t, foe);
      // a Pilleur keeps an eye on the crates: a new one and it changes course at once
      ai.pathT = t.kind === 'thief' && this.bonuses.length ? 0.5 + Math.random() * 0.4 : 2 + Math.random() * 2.5;
    }
    if (ai.path.length) {
      const c = ai.path[0];
      const tx = (c % W) + 0.5, ty = Math.floor(c / W) + 0.5;
      const dx = tx - t.x, dy = ty - t.y;
      const d = Math.hypot(dx, dy);
      if (t.gnaw && this.tiles[c] === Tile.Cork && d < BEAVER_REACH && t.gnaw.rest <= 0) this.startGnaw(t, c); // « Le Castor » (iteration 83)
      else if (d < 0.3) ai.path.shift();
      else this.driveTank(t, dx / d, dy / d, DT);
    }
    ai.stuckT += DT;
    if (ai.stuckT > 1) {
      if (Math.hypot(t.x - ai.lastX, t.y - ai.lastY) < 0.15 && ai.path.length) ai.path = [];
      ai.stuckT = 0; ai.lastX = t.x; ai.lastY = t.y;
    }
  }

  /** « Le puzzle » (iteration 91): the shortest way from a loose piece to the nearest firm floor (cells, start excluded). */
  private firmPath(t: Tank): number[] {
    const start = Math.floor(t.y) * W + Math.floor(t.x);
    const prev = new Int32Array(W * H).fill(-2);
    prev[start] = -1;
    const q = [start];
    const free = (c: number) => !isSolidTank(this.tiles[c]);
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi];
      if (c !== start && !this.looseCell(c)) {
        const path: number[] = [];
        for (let k = c; k !== -1 && k !== start; k = prev[k]) path.push(k);
        return path.reverse();
      }
      const x = c % W, y = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const n = ny * W + nx;
        if (prev[n] !== -2 || !free(n)) continue;
        if (dx && dy && (!free(y * W + nx) || !free(ny * W + x))) continue;
        prev[n] = c;
        q.push(n);
      }
    }
    return [];
  }

  private aiPlan(t: Tank, foe: Pt) {
    const ai = t.ai!;
    const start = Math.floor(t.y) * W + Math.floor(t.x);
    const blocked = new Uint8Array(W * H);
    // portals are left out of the plans: tanks that slip into one simply replan from the other side
    // the Foreur drills straight through cork
    const drills = t.kind === 'drill';
    // « Le Castor » (iteration 83): its way goes straight through cork (it gnaws it), but only square on, never across a corner
    const gnaws = !!t.gnaw;
    for (let i = 0; i < W * H; i++) if ((isSolidTank(this.tiles[i]) && !(drills && isFragile(this.tiles[i])) && !(gnaws && this.tiles[i] === Tile.Cork)) || (isPortal(this.tiles[i]) && i !== start && i !== ai.goal)) blocked[i] = 1;
    const shun = this.quick && this.sinks(t); // « Les sables mouvants » (iteration 59): around, never into (but out of it, when caught)
    if (t.r > 0.45) {
      // big tanks only fit through cells whose neighbours are all free
      const solid = blocked.slice();
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (solid[y * W + x]) continue;
        for (let dy = -1; dy <= 1 && !blocked[y * W + x]; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H || solid[ny * W + nx]) { blocked[y * W + x] = 1; break; }
        }
      }
    }
    if (this.puzzle) {
      // « Le puzzle » (iteration 91): never onto a loose piece, nor onto the next ones to come loose
      const p = this.puzzle;
      for (const i of [...p.loose.keys(), ...p.order.slice(p.next, p.next + 3)]) for (const c of pieceCells(i)) if (c !== start) blocked[c] = 1;
    }
    for (const m of this.mines) {
      if (m.seed !== undefined && m.owner === t.id) continue;
      if (this.hiddenMine(m, t)) continue; // buried in the sand (iteration 36)
      if (this.magnetable(t, m)) continue; // « Le Ferrailleur » (iteration 68): it drives right up to the mines it is after
      const R = (m.blast ?? MINE_BLAST) + 0.4, k = Math.ceil(R + BRIDGE_REACH);
      for (let cy = Math.floor(m.y - k); cy <= Math.floor(m.y + k); cy++)
        for (let cx = Math.floor(m.x - k); cx <= Math.floor(m.x + k); cx++)
          if (cx >= 0 && cy >= 0 && cx < W && cy < H && Math.hypot(cx + 0.5 - m.x, cy + 0.5 - m.y) < (this.tiles[cy * W + cx] === Tile.Bridge ? R + BRIDGE_REACH : R)) blocked[cy * W + cx] = 1;
    }
    if (this.ball && !ai.dribble) {
      // « Le ballon » (iteration 55): around the ball, not through it (that would push it the wrong way)
      const b = this.ball;
      for (let cy = Math.floor(b.y - 1.2); cy <= Math.floor(b.y + 1.2); cy++)
        for (let cx = Math.floor(b.x - 1.2); cx <= Math.floor(b.x + 1.2); cx++)
          if (cx >= 0 && cy >= 0 && cx < W && cy < H && cy * W + cx !== start && Math.hypot(cx + 0.5 - b.x, cy + 0.5 - b.y) < BALL_R + 0.75) blocked[cy * W + cx] = 1;
    }
    for (const bo of this.bolts) {
      if (bo.rod !== undefined) continue; // a lightning rod takes it (iteration 70)
      for (let cy = Math.floor(bo.y - 2); cy <= Math.floor(bo.y + 2); cy++)
        for (let cx = Math.floor(bo.x - 2); cx <= Math.floor(bo.x + 2); cx++)
          if (cx >= 0 && cy >= 0 && cx < W && cy < H && Math.hypot(cx + 0.5 - bo.x, cy + 0.5 - bo.y) < BOLT_R + 0.5) blocked[cy * W + cx] = 1;
    }
    for (const lb of this.lobs) {
      for (let cy = Math.floor(lb.y1 - 2); cy <= Math.floor(lb.y1 + 2); cy++)
        for (let cx = Math.floor(lb.x1 - 2); cx <= Math.floor(lb.x1 + 2); cx++)
          if (cx >= 0 && cy >= 0 && cx < W && cy < H && Math.hypot(cx + 0.5 - lb.x1, cy + 0.5 - lb.y1) < MORTAR_BLAST + 0.5) blocked[cy * W + cx] = 1;
    }
    for (const o of this.tanks) {
      if (o === t || !o.alive || o.boss?.dig !== 3) continue;
      for (let cy = Math.floor(o.y - 2); cy <= Math.floor(o.y + 2); cy++)
        for (let cx = Math.floor(o.x - 2); cx <= Math.floor(o.x + 2); cx++)
          if (cx >= 0 && cy >= 0 && cx < W && cy < H && Math.hypot(cx + 0.5 - o.x, cy + 0.5 - o.y) < DRILL_BLAST + 0.5) blocked[cy * W + cx] = 1;
    }
    // the Pilleur looks across the whole table when there is a crate to snatch (iteration 15)
    // and so do the rivals of « La chasse aux caisses » (iteration 37): every crate is a point
    const thief = (t.kind === 'thief' || (!!this.hunt && t.kind === 'player')) && this.bonuses.some((c) => c.t >= 0.3);
    const slowOnBelts = this.belts.length > 0 && this.speedOf(t) < BELT_SPEED + 0.5;
    const prev = new Int32Array(W * H).fill(-2);
    const dist = new Int32Array(W * H);
    prev[start] = -1;
    const q = [start];
    const reach: number[] = [];
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi];
      if (dist[c] > (ai.goal !== undefined || thief ? THIEF_REACH : 9)) continue;
      if (dist[c] <= 9 && !(shun && this.belts[c] === QUICK)) reach.push(c);
      const x = c % W, y = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const n = ny * W + nx;
        if (prev[n] !== -2 || blocked[n]) continue;
        if (dx && dy && (blocked[y * W + nx] || blocked[ny * W + x])) continue;
        if (gnaws && dx && dy && (this.tiles[n] === Tile.Cork || this.tiles[y * W + nx] === Tile.Cork || this.tiles[ny * W + x] === Tile.Cork)) continue;
        if (shun && this.belts[n] === QUICK && this.belts[c] !== QUICK) continue;
        if (slowOnBelts && this.belts[n] && this.belts[n] <= 4) {
          // a tank slower than the belts cannot drive up one: it plans around (or rides it) instead (iteration 16)
          const [bx, by] = BELT_DIRS[this.belts[n]];
          if (bx * dx + by * dy < 0) continue;
        }
        prev[n] = c;
        dist[n] = dist[c] + 1;
        q.push(n);
      }
    }
    if (reach.length < 2) { ai.path = []; return; }
    let best = -1, bestScore = -Infinity;
    if (ai.goal !== undefined && prev[ai.goal] !== -2 && ai.goal !== start) best = ai.goal;
    // « Les baudruches » (iteration 98): a loose balloon low enough to catch is worth more than anything
    if (best < 0 && this.balloons && t.kind === 'player' && t.hp < BALLOON_MAX) {
      let bestD = Infinity;
      for (const b of this.balloons.loose) {
        if (!balloonLow(b) || (b.from === t.id && b.t < BALLOON_OWN - 0.6)) continue;
        const cell = Math.floor(b.y) * W + Math.floor(b.x);
        if (prev[cell] === -2 || dist[cell] > 7) continue;
        if (dist[cell] < bestD) { bestD = dist[cell]; best = cell; }
      }
    }
    // AI-driven player tanks (demo) love bonus crates
    if (best < 0 && (thief || (t.kind === 'player' && this.bonuses.length && Math.random() < 0.8))) {
      let bestD = Infinity;
      for (const c of this.bonuses) {
        const cell = Math.floor(c.y) * W + Math.floor(c.x);
        if (prev[cell] === -2 || dist[cell] > (thief ? THIEF_REACH : 9)) continue;
        const d = dist[cell] - (c.gold ? 12 : 0); // the golden crate is worth a detour
        if (d < bestD) { bestD = d; best = cell; }
      }
    }
    if (best < 0) {
      for (let k = 0; k < 14; k++) {
        const c = reach[1 + Math.floor(Math.random() * (reach.length - 1))];
        const cx = (c % W) + 0.5, cy = Math.floor(c / W) + 0.5;
        const df = Math.hypot(foe.x - cx, foe.y - cy);
        let score = -Math.abs(df - ai.prefDist) + Math.random() * 2.5 + Math.min(dist[c], 6) * 0.15;
        for (const m of this.mines) if (!this.hiddenMine(m, t)) score += Math.min(4, Math.hypot(m.x - cx, m.y - cy)) * 0.8;
        for (const o of this.tanks) if (o.alive && o !== t && o.team === t.team && Math.hypot(o.x - cx, o.y - cy) < 1.5) score -= 2;
        if (t.kind === 'frost' && !this.frost.has(c)) score += 1.5; // the Givré loves fresh floor to frost (iteration 31)
        if (this.puzzle) score += this.puzzle.safe[c] * 6; // « Le puzzle » (iteration 91): the pieces that fall last
        if (score > bestScore) { bestScore = score; best = c; }
      }
    }
    const path: number[] = [];
    for (let c = best; c !== -1 && c !== start; c = prev[c]) path.push(c);
    path.reverse();
    ai.path = path;
  }
}

/** Distance from (px, py) to the segment from (ax, ay) to (bx, by). */
function segPointDist(ax: number, ay: number, bx: number, by: number, px: number, py: number): number {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
  const u = l > 1e-9 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0;
  return Math.hypot(ax + dx * u - px, ay + dy * u - py);
}
