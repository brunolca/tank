import { LOB_HIT, LOB_LOW, lobHeight } from '../shared/balltrap';
import { BOOM_TIP, BOOM_WOOD } from '../shared/boomerang';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PETARD_WARN } from '../shared/petard';
import { CHAIR_COLOR, CHAIR_STOP, CHAIR_WOOD } from '../shared/chaises';
import { HIDE_COLOR, HIDE_HALF, HIDE_RANGE } from '../shared/cachecache';
import { CRACKER_COLOR, CRACKER_FUSE, CRACKER_STICK, CRACKER_WARN } from '../shared/artificier';
import { FLAG_CRACKER } from '../shared/constants';
import { FLAG_NETTED, FLOAT_COLOR, NET_COLOR } from '../shared/peche';
import { BUBBLE_R, BUBBLE_TINT, FLAG_BUBBLE } from '../shared/bulles';
import { PLANE_PAPER } from '../shared/avion';
import { FOLD_PAPER, FOLD_SHEETS, FOLD_TIP, FOLD_WARN } from '../shared/plieur';
import { BOWL_COLOR, BOWL_R, PIN_RED } from '../shared/quille';
import { YOYO_R, YOYO_RED, YOYO_STRING } from '../shared/yoyo';
import { BEAVER_GNAW, BEAVER_TAIL, BEAVER_TOOTH, SHAVING } from '../shared/castor';
import { GARDEN_POT, SHEAR_BLADE, SHEAR_HANDLE, SHEAR_TIME } from '../shared/jardinier';
import { FLAG_DAZED, FLAG_PLOW, PLOW_BEACON, PLOW_BLACK, PLOW_YELLOW, plowLane } from '../shared/chasse';
import { DERRICK_COLOR, FUNNEL_COLOR, TRAWL_LEN, TRAWL_MOUTH, WHEELHOUSE_COLOR, trawlStern, trawlTail } from '../shared/chalut';
import { RESCUE_COLOR, RESCUE_REACH } from '../shared/releve';
import { REPEL_R } from '../shared/aimant';
import { BILLES, BILLE_NUMBERS, BILLE_R } from '../shared/billard';
import { CURL_RINGS, HOUSE_X, HOUSE_Y } from '../shared/curling';
import { SEED_BLAST, SEED_FLIGHT, SEED_RIPEN, BELT_SPEED, ICE, SAND, SNOW, PACKED, QUICK, QUICK_SINK, QUICK_RISE, RAMPART_ARC, BOLT_R, BONUS_INFO, DRILL_BLAST, FLAG_BURROW, BONUS_KINDS, ENEMY_COLORS, enemyColor, FLAG_ALERT, FLAG_CHARGING, FLAG_RAGE, FLAG_MAGNET, FLAG_FROZEN, FLAG_AIR, FLAG_SPOT, FLAG_REPAIR, FLAG_PATCHED, WATCH_HALF, WATCH_RANGE, HOP_HEIGHT, HOP_MAX, MAGNET_HELD_SHIFT, MAGNET_R, H, MINE_BLAST, MORTAR_BLAST, PORTAL_COLORS, TANK_R, Tile, W, isPit, isPortal, isTunnel, tankRadius, type BonusKind } from '../shared/constants';
import { bridgeAxis, castRicochet, tunnelAxis } from '../shared/physics';
import { GRAND_MILL_HUB, GRAND_MILL_R, MILL_HALF, MILL_R, MILL_SAILS } from '../shared/moulin';
import { LAMP_R, ROD_REACH, ROD_SHOCK, isLamp, GATE_COLORS, gateColor, gateUp, isDrawbridge, isGate, isMirror, isSnowman, mirrorOf, reverseBelts } from '../shared/constants';
import { gustAt, windAngle } from '../shared/wind';
import { FOG_HIDE, FOG_MAX, FOG_SIGHT, fogDensity, stormBanks, type FogBank } from '../shared/fog';
import { FLOUR_R } from '../shared/farine';
import { DOMINO_DIRS, DOMINO_FALL, dominoAxis } from '../shared/domino';
import { HEDGE_SIGHT } from '../shared/haie';
import { FLAG_DIZZY, TOP_COLORS, TOP_R } from '../shared/toupie';
import { LAUNCH_BRASS, LAUNCH_HANDLE, LAUNCH_PINK, LAUNCH_STRIPE } from '../shared/lanceur';
import { SPIN_FUCHSIA, SPIN_GOLD, SPIN_TOP } from '../shared/manege';
import { ROO_CREAM, ROO_HOP, ROO_NOSE, ROO_RED, ROO_STRIDE } from '../shared/kangourou';
import { SCARAB_CASE, SCARAB_HORN } from '../shared/scarabee';
import { SKATE_CREAM, SKATE_PINK, SKATE_SILVER } from '../shared/patineuse';
import { PIN_FRINGES, PIN_HAT, PIN_PINK, PIN_SWEETS } from '../shared/pinata';
import { GP_CONES, GP_GOLD, GP_HANG, GP_PINK, GP_ROPE_TOP } from '../shared/grandepinata';
import { GB_CARROT, GB_SCARF, ballsFor } from '../shared/grandbonhomme';
import { FLAG_SLED, SL_DEER, SL_GOLD, SL_RED, SL_SACK } from '../shared/traineau';
import { CK_BIRD, CK_FACE, CK_GOLD, CK_START, CK_WOOD } from '../shared/coucou';
import { BH_CARROT, BH_SCARF } from '../shared/bonhomme';
import { JESTER_GOLD, JESTER_RED } from '../shared/farceur';
import { BUGLER_BRASS, BUGLER_RED } from '../shared/clairon';
import { GLAZIER_GLASS, GLAZIER_WOOD, PANE_BLINK, PANE_LIFE } from '../shared/vitrier';
import { PHOTO_BELLOWS, PHOTO_BLACK, PHOTO_BRASS, PHOTO_HALF, PHOTO_REACH, PHOTO_SILVER, PHOTO_WARN } from '../shared/photographe';
import { PARROT_BLUE, PARROT_DELAY, PARROT_PERCH, PARROT_RED, PARROT_YELLOW } from '../shared/perroquet';
import { PRISM_CUT, PRISM_RAYS } from '../shared/prisme';
import { FLAG_FLIPPED, FLAG_SHELLED, TURTLE_RIM, TURTLE_SCUTE, TURTLE_SKIN } from '../shared/tortue';
import { GT_BELL, GT_EGG, GT_REAR, GT_SCUTE, GT_SKIN, GT_SLIT, GT_WOOD } from '../shared/grandetortue';
import { JUG_BALLS, JUG_BLUE, JUG_CAUGHT, JUG_DROP, JUG_GOLD, JUG_ORBIT, JUG_RUFF, JUG_THROW, JUG_TOSSED } from '../shared/jongleur';
import { BLOWER_BRASS, BLOWER_LEATHER, BLOW_HALF, BLOW_REACH, FLAG_BLOW } from '../shared/souffleur';
import { HOG_BISCUIT, HOG_SNOUT, HOG_SPINE, HOG_TIP } from '../shared/herisson';
import { BEACON_HALF, BEACON_HUB, BEACON_REACH, BEACON_REVEAL, inAnyBeam } from '../shared/phare';
import { BLIZZARD_HIDE, BLIZZARD_SIGHT, whiteoutAt } from '../shared/blizzard';
import { isRivalId } from '../shared/rivals';
import { PUZZLE_COLOR, PUZZLE_COLS, PUZZLE_ROWS, PUZZLE_XS, PUZZLE_YS, pieceRect } from '../shared/puzzle';
import { CTF_RETURN, TEAM_COLORS } from '../shared/drapeau';
import { GOLD_COLOR as GOLD } from '../shared/caisses';
import { CROWN_RETURN } from '../shared/couronne';
import { BALL_COLORS, BALL_R, GOAL_BOTTOM, GOAL_LINE, GOAL_TOP } from '../shared/ballon';
import type { TankInfo } from '../shared/protocol';
import { leapHeight } from '../shared/tremplin';

export interface RTank { id: number; x: number; y: number; body: number; turret: number; alive: boolean; invisible: boolean; fx?: number; hp?: number; decoy?: number } // hp: hit points left (tough tanks only); decoy: a mirage of that Illusionniste (iteration 58)
export interface RBonus { id: number; x: number; y: number; kind: number; blink: boolean; gold?: boolean } // gold: « La chasse aux caisses » (iteration 37), the golden crate
export interface RBullet { jug?: number; ball?: boolean; prism?: number; leap?: number; id: number; x: number; y: number; vx: number; vy: number; rocket: boolean; heavy?: boolean; ghost?: boolean; net?: boolean; bowl?: boolean; yoyo?: boolean; boom?: boolean; candy?: boolean; marble?: boolean; snow?: boolean; bubble?: boolean; plane?: boolean; fold?: boolean; owner?: number; color?: number } // fold: an orange plane of « Le Plieur » (iteration 122) // plane: a paper plane of « L’Avion en papier » (iteration 121) // bubble: a soap bubble of « Le Lance-bulles » (iteration 112) // snow: a snowball of the Grand Bonhomme (iteration 107), with bowl a fallen ball of snow rolling // marble: a glass marble of « Le Tromblon » (iteration 103) // candy: a sweet of the Piñata (iteration 100) // bowl: a bowling ball of the Quilleur (iteration 77) // net: a net of the Pêcheur (iteration 74) // ghost: a shell of the « Passe-muraille » not yet through its wall (iteration 52) // color: the shooter's, for player shells
export interface RMine { id: number; x: number; y: number; blink: boolean; seed?: number; remote?: boolean; box?: number; egg?: boolean } // egg: « La Grande Tortue » (iteration 131), one of her egg-mines // box: a surprise box of the Farceur (iteration 108), the crate it pretends to be (index in BONUS_KINDS) // remote: a mine of the « Détonateur » (iteration 52) // seed: a seed of the Semeur (iteration 25), its age in seconds
/** « Drapeaux » (iteration 24): a flag, state 0 at home, 1 carried by `carrier`, 2 dropped (`left` seconds before it flies home). */
/** « Le Mortier » (iteration 34): a cannonball in the air, from (x0, y0) to (x1, y1), t seconds into its dur-second flight. */
/** « Les baudruches » (iteration 98): a balloon that escaped and floats over the table (left: seconds before it flies away). */
export interface RBalloon { id: number; x: number; y: number; color: number; left: number }
export interface RLob { id: number; x0: number; y0: number; x1: number; y1: number; t: number; dur: number; k?: number; c?: number } // c (iteration 95): « L’Obusier », its player's colour // k (iteration 71): 1 for a firecracker of the Artificier
export interface RFlag { team: number; x: number; y: number; carrier: number; state: number; left: number }
/** « La couronne » (iteration 50): where the crown is, who wears it (0: nobody), 0 on its cushion / 1 worn / 2 dropped, seconds before it flies home. */
export interface RCrown { x: number; y: number; holder: number; state: number; left: number }

/** « La peinture » (iteration 67): pixels per cell of the coat of paint. */
const PAINT_PX = 32;
const PX = 64; // floor texture pixels per tile
const SPX = 32; // skate scratch texture pixels per tile (iteration 38)
const RAIN_DROPS = 700;
const WALL_H = 0.8;
const TALL_H = 1.5;

// ------------------------------------------------------------------ particles

interface Particle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number; max: number;
  s0: number; s1: number;
  c0: THREE.Color; c1: THREE.Color;
  grav: number; drag: number;
}

class ParticleSystem {
  mesh: THREE.InstancedMesh;
  private parts: Particle[] = [];
  private free: number[] = [];
  private active = new Set<number>();
  private m = new THREE.Matrix4();
  private col = new THREE.Color();
  constructor(scene: THREE.Scene, max: number, material: THREE.Material, castShadow = false) {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    this.mesh = new THREE.InstancedMesh(geo, material, max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = castShadow;
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < max; i++) {
      this.mesh.setMatrixAt(i, zero);
      this.mesh.setColorAt(i, new THREE.Color(1, 1, 1));
      this.free.push(i);
      this.parts.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, s0: 0, s1: 0, c0: new THREE.Color(), c1: new THREE.Color(), grav: 0, drag: 0 });
    }
    scene.add(this.mesh);
  }
  emit(o: { x: number; y: number; z: number; vx?: number; vy?: number; vz?: number; life: number; s0: number; s1: number; c0: THREE.ColorRepresentation; c1?: THREE.ColorRepresentation; grav?: number; drag?: number }) {
    const i = this.free.pop();
    if (i === undefined) return;
    const p = this.parts[i];
    p.x = o.x; p.y = o.y; p.z = o.z;
    p.vx = o.vx ?? 0; p.vy = o.vy ?? 0; p.vz = o.vz ?? 0;
    p.life = 0; p.max = o.life; p.s0 = o.s0; p.s1 = o.s1;
    p.c0.set(o.c0); p.c1.set(o.c1 ?? o.c0);
    p.grav = o.grav ?? 0; p.drag = o.drag ?? 0;
    this.active.add(i);
  }
  update(dt: number) {
    for (const i of this.active) {
      const p = this.parts[i];
      p.life += dt;
      if (p.life >= p.max) {
        this.active.delete(i);
        this.free.push(i);
        this.m.makeScale(0, 0, 0);
        this.mesh.setMatrixAt(i, this.m);
        continue;
      }
      const k = Math.exp(-p.drag * dt);
      p.vx *= k; p.vy *= k; p.vz *= k;
      p.vy -= p.grav * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.02) { p.y = 0.02; p.vy *= -0.3; }
      const u = p.life / p.max;
      const s = p.s0 + (p.s1 - p.s0) * u;
      this.m.makeScale(s, s, s);
      this.m.setPosition(p.x, p.y, p.z);
      this.mesh.setMatrixAt(i, this.m);
      this.col.copy(p.c0).lerp(p.c1, u);
      this.mesh.setColorAt(i, this.col);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
  clear() {
    for (const i of this.active) {
      this.free.push(i);
      this.m.makeScale(0, 0, 0);
      this.mesh.setMatrixAt(i, this.m);
    }
    this.active.clear();
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ------------------------------------------------------------------ textures

function noiseCanvas(w: number, h: number, base: string, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  draw(g);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function woodTexture(base: string, grain: string) {
  return noiseCanvas(128, 128, base, (g) => {
    for (let i = 0; i < 40; i++) {
      g.strokeStyle = grain;
      g.globalAlpha = 0.08 + Math.random() * 0.12;
      g.lineWidth = 1 + Math.random() * 2;
      const y = Math.random() * 128;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 128; x += 16) g.lineTo(x, y + Math.sin(x / 20 + i) * 3);
      g.stroke();
    }
    g.globalAlpha = 1;
  });
}

function corkTexture() {
  return noiseCanvas(128, 128, '#c98f55', (g) => {
    for (let i = 0; i < 900; i++) {
      g.fillStyle = Math.random() < 0.5 ? 'rgba(90,50,20,0.35)' : 'rgba(255,220,170,0.25)';
      const s = 1 + Math.random() * 3;
      g.fillRect(Math.random() * 128, Math.random() * 128, s, s);
    }
  });
}

function shade(hex: number, k: number) {
  const c = new THREE.Color(hex);
  if (k > 0) c.lerp(new THREE.Color(0xffffff), k); else c.lerp(new THREE.Color(0x000000), -k);
  return c;
}

// ------------------------------------------------------------------ tank model

/** « Drapeaux » (iteration 24): one flag and its base. */
interface FlagView {
  root: THREE.Group;
  cloth: THREE.Mesh;
  base: Float32Array; // the cloth's vertices at rest
  halo: THREE.Mesh;
  rim: THREE.Mesh;
  foot: THREE.Mesh;
  ang: number; // where the cloth points
  px: number; // last position, to see it move
  py: number;
  carried: boolean;
  phase: number;
}

interface TankView {
  info: TankInfo;
  /** « Le Grand Bonhomme » (iteration 107): its stack of balls (bottom up), the face and hat that sit on the top one, its arms, the balls shown, how far its arms are raised, a shake after a hit. */
  ck?: { clock: THREE.Group; hourHand: THREE.Object3D; minHand: THREE.Object3D; bird: THREE.Object3D; door: THREE.Object3D; pend: THREE.Object3D; dial: THREE.MeshStandardMaterial; hour: number; shown: number; min: number; out: number; hold: number; shake: number; spin: number }; // « Le Coucou » (iteration 124)
  sled?: { deer: THREE.Group[]; legs: THREE.Object3D[][]; heads: THREE.Object3D[]; bells: THREE.Object3D[]; sack: THREE.Object3D; ring: number; ph: number; puff: number; lx: number; ly: number }; // « Le Traîneau » (iteration 115)
  gb?: { stack: THREE.Group; balls: THREE.Object3D[]; face: THREE.Group; arms: THREE.Object3D[]; scarf: THREE.Object3D; shown: number; arms01: number; shake: number; look: number };
  /** « Le siège » (iteration 76): the fort's four tower roofs (they fall off as it takes hits), its flag, the last hit points shown. */
  fort?: { roofs: THREE.Object3D[]; flag: THREE.Object3D; shown: number };
  /** « Les renforts » (iteration 78): a turret's building site, shown while it is not standing (its planks in userData.planks). */
  site?: THREE.Group;
  /** « Les sables mouvants » (iteration 59): seconds sunk into the quicksand, as the server counts them. */
  sink?: number;
  root: THREE.Group;
  hull: THREE.Group;
  turret: THREE.Group;
  ring?: THREE.Mesh;
  lastMarkX: number;
  lastMarkY: number;
  wasAlive: boolean;
  recoil: number;
  seenT?: number; // fog (iteration 26): seconds during which its last muzzle flash shows it through the mist
  materials: THREE.MeshStandardMaterial[];
  bubble?: THREE.Mesh;
  scale: number; // hull radius / TANK_R (the boss is drawn bigger)
  hit: number; // white flash after a hit, fades out
  lamp: THREE.Mesh; // little headlamp on the turret, lit at night
  lampMat: THREE.MeshBasicMaterial;
  alert?: THREE.Sprite; // « ! » above an enemy that has spotted someone (night)
  alertT: number;
  armor?: THREE.Group; // steel tanks (iteration 10): plates that fly off at the first hit
  armorSeen?: boolean; // the plates' state has been synced once (no burst for a tank that starts the mission bare)
  bit?: THREE.Group; // the Foreur (iteration 11): its spinning drill bit
  mound?: THREE.Group; // the Foreur under the table: a moving bump of earth
  crane?: THREE.Group; // the Maçon (iteration 12): its crane swings when it lays a block
  teeth?: THREE.Group; // « Le Castor » (iteration 83): its two big teeth (they chomp while it gnaws)
  tail?: THREE.Group; // and its flat tail (it wags, and slaps the floor while it gnaws)
  shears?: THREE.Group[]; // « Le Jardinier » (iteration 86): its two blades (they open wide on a hedge, then snap shut)
  shrub?: THREE.Group; // and the little shrub in its pot (it sways as it drives)
  skater?: { tails: THREE.Group[]; spin: number; lx: number; ly: number }; // « La Patineuse » (iteration 97): her scarf's two tails, how fast she whirls
  pinata?: { bands: THREE.Object3D[]; hat: THREE.Group; shake: number; hp: number };
  /** « La Grande Piñata » (iteration 102): the hanging star (leaning with its rope), its spinning heart, the rope, where the rope is tied (the middle of its swings, learnt as it goes), a shake after a hit, its cones (they fall off as it takes hits). */
  gp?: { hang: THREE.Group; spin: THREE.Group; rope: THREE.Mesh; ax: number; ay: number; seen: number; shake: number; cones: THREE.Object3D[]; shown: number }; // « La Piñata » (iteration 100): its rings of fringes (bottom up), its party hat, how hard it shakes
  /** « Le Souffleur » (iteration 114): its bellows (squeezed and filled), its horn, the cone of its gust on the floor and its travelling wind waves, how full the bellows are, how much the cone shows. */
  blower?: { bellows: THREE.Group; horn: THREE.Mesh; cone: THREE.Group; fan: THREE.Mesh; waves: THREE.Mesh[]; fill: number; k: number; puff: number };
  bugler?: { horn: THREE.Group; plume: THREE.Object3D; up: number }; // « Le Clairon » (iteration 111): its bugle (raised while FLAG_CHARGING), the plume of its shako, how far the bugle is up
  /** « Le Clairon » (iteration 111): the note that bobs over a tank under the charge, and how much it shows. */
  charge?: { note: THREE.Sprite; k: number };
  /** « Le Perroquet » (iteration 119): the bird on its perch, its head, its two wings, how much it still flaps (a squawk). */
  parrot?: { bird: THREE.Group; head: THREE.Group; wings: THREE.Group[]; flap: number };
  jug?: { ruff: THREE.Object3D; ring: THREE.Mesh; bob: number }; // « Le Jongleur » (iteration 128): its ruff (it bobs as it throws), the dotted circle of its juggling on the floor
  prism?: THREE.Object3D; // « Le Prisme » (iteration 126): the cut-glass prism on its turret, slowly turning
  /** « La Tortue » (iteration 130): its head, four feet, tail, domed shell, the ring of its open moment; how far it is tucked in (k) and turned over (f), a shake. */
  turtle?: { head: THREE.Group; feet: THREE.Object3D[]; tail: THREE.Object3D; shell: THREE.Group; ring: THREE.Mesh; k: number; f: number; shake: number };
  /** « Le Photographe » (iteration 120): its camera, the bellows (they stretch as it poses), the flash bulb, the cone of its flash on the floor, how much the cone shows, how long it has posed. */
  /** « Le Plieur » (iteration 122): its stack of sheets, its launching ramp, the plane it folds on it, how long it has folded. */
  fold?: { stack: THREE.Group; ramp: THREE.Group; plane: THREE.Group; k: number };
  photo?: { cam: THREE.Group; bellows: THREE.Group; bulb: THREE.Mesh; cone: THREE.Group; fan: THREE.Mesh; rim: THREE.Mesh; k: number; pose: number };
  jester?: { horns: THREE.Object3D[] }; // « Le Farceur » (iteration 108): the two horns of its cap, which jingle as it drives
  snowguy?: { disguise: THREE.Group; head: THREE.Group; hidden: boolean; build: number; puff: number; twig: THREE.Object3D[] }; // « Le Bonhomme » (iteration 105): its snowman disguise, its head
  hog?: { spines: THREE.Group; ball: THREE.Group; curled: boolean; lx: number; ly: number; bare: boolean }; // « Le Hérisson » (iteration 99): its spines, its rolled-up ball
  scarab?: { mound: THREE.Group; feelers: THREE.Group[]; under: boolean; dig: number }; // « Le Scarabée » (iteration 94): its bump of sand, its antennae
  roo?: { ears: THREE.Group[]; tail: THREE.Group; phase: number; amp: number; lx: number; ly: number; flick: number; landed: boolean }; // « Le Kangourou » (iteration 90): its ears, its tail, its hops
  launcher?: { mini: THREE.Group; handle: THREE.Group; cord: THREE.Mesh; gone: number; pull: number; base?: number }; // « Le Lanceur » (iteration 88): the little top in its cradle, its pull cord
  sack?: THREE.Group; // the Pilleur (iteration 15): its loot sack swells with each crate it steals
  boomRest?: THREE.Object3D; // « Le Boomerang » (iteration 89): the boomerang waiting on the back deck
  yoyo?: THREE.Object3D; // « Le Yo-yo » (iteration 80): the yo-yo hanging at its muzzle (hidden while it is out on its string)
  key?: THREE.Group; // a versus rival (iteration 17): its wind-up key
  cloud?: THREE.Group; // the Grondeur (iteration 18): its own little storm cloud, floating above
  rodBall?: THREE.MeshStandardMaterial; // and the ball of its lightning rod, which glows as it calls
  hopper?: THREE.Group; // the Semeur (iteration 25): its seed hopper, which shakes as it sows
  shieldMat?: THREE.MeshStandardMaterial; // the Rempart (iteration 22): its brass shield, which flares when a shell bounces off
  shieldGlow?: number;
  magnet?: MagnetView; // the Aimant (iteration 27)
  pmag?: { shoe: THREE.Group; field: THREE.Mesh; ripple: THREE.Mesh; on: number }; // « L’Aimant de poche » (iteration 104): the bonus's horseshoe and field
  umb?: { g: THREE.Group; canopy: THREE.Group; on: number; spin: number; wob: number }; // « Le Parapluie » (iteration 110): the umbrella held in front of the turret
  flake?: THREE.Group; // the Givré (iteration 31): the snowflake of ice crystals spinning on its turret
  tube?: THREE.Group; // the Mortier (iteration 34): its stubby barrel raised toward the sky
  under?: boolean;
  legs?: HopperLeg[]; // « La Sauterelle » (iteration 41): its two big folded hind legs
  leap?: { x0: number; y0: number; x1: number; y1: number }; // the leap it is in (from its « hop » event)
  leapRing?: THREE.Mesh; // and the ring on the floor where it will land
  squash?: number; // the bounce of its landing, fading out
  sheet?: THREE.Group; // « Le Spectre » (iteration 56): its ghost sheet, floating over the turret (it puffs up when it fires)
  hat?: THREE.Group; // « L’Illusionniste » (iteration 58): its top hat (it jumps off the turret for a trick), and its wand
  wand?: THREE.Group;
  decoy?: boolean; // one of its mirages: drawn exactly like it (removed as soon as the snapshots drop it)
  rockets?: THREE.Group; // « L’Artificier » (iteration 71): its rack of rockets (userData.held: the lit firecracker it raises before a throw)
  hook?: THREE.Group; // « Le Ferrailleur » (iteration 68): the cable and electromagnet hanging from its crane (userData.mine: the mine it carries)
  flourSack?: THREE.Group; // « Le Meunier » (iteration 64): the sack on its back deck (it rises when it is about to throw one)
  spanner?: THREE.Group; // « Le Mécano » (iteration 51): the big spanner on its turret (it turns while it works)
  patch?: THREE.Group; // a tank put back together by a Mécano: two crossed strips of plaster on its hull
  rescuing?: boolean; // « La relève » (iteration 66): a player wreck waiting for help (drawn tilted, with its white flag)
  fixing?: boolean; // its wreck is being repaired right now (drawn half sunk and tilted, rising as the work goes on)
  lantern?: LanternView; // « Le Veilleur » (iteration 47): its lighthouse lamp and the beam it throws on the table
  wheels?: THREE.Mesh[]; // « Le Tortillard » (iteration 49): the wheels of the locomotive and its wagons (they turn as it runs)
  chimney?: THREE.Object3D; // and the locomotive's chimney, where the smoke puffs out
  trainX?: number; // where it was last frame (how far the wheels turned)
  trainY?: number;
  net?: THREE.Group; // « Le Pêcheur » (iteration 74): the net it is caught in (in the scene, like the ice cube)
  netT?: number;
  soap?: THREE.Group; // « Le Lance-bulles » (iteration 112): the soap bubble it floats in (in the scene, like the ice cube)
  soapT?: number;
  soapRock?: boolean;
  bob?: THREE.Group; // the Pêcheur's float, bobbing at the end of its line
  ice?: THREE.Group; // « Gel » (iteration 29): the ice cube it is frozen in (in the scene, not the tank: it gives away invisible tanks)
  iceT?: number; // seconds since it froze
  bigSails?: THREE.Group; // « Le Grand Moulin » (iteration 65): its giant sails (in the scene, not the tank: they show above its flour)
  bigKick?: number; // they shudder when they bat a shell away
  trawl?: TrawlView; // « Le Chalutier » (iteration 75): its trawl (in the scene, behind it)
  blade?: THREE.Group; // « Le Chasse-neige » (iteration 84): its striped blade (it drops a little while it revs)
  beacon?: THREE.Group; // its orange beacon on the cab roof (it turns, faster while it revs and charges)
  lane?: THREE.Mesh; // the lane it is about to charge down, drawn on the floor in chevrons
  dazed?: THREE.Group; // little stars circling over it while it is dazed
  laneA?: number; // how visible the lane is (it fades in and out)
  funnel?: THREE.Object3D; // and its funnel, where the smoke puffs out
}

/**
 * « Le Veilleur » (iteration 47): the glass of its lamp and its lens (they glow yellow, red once it has caught someone),
 * and the beam: a fan on the floor, cut short by the walls, fading out with distance (in the scene, not the tank).
 */
interface LanternView {
  glass: THREE.MeshStandardMaterial;
  lens: THREE.MeshBasicMaterial;
  beam: THREE.Mesh;
  pos: Float32Array;
  col: Float32Array;
  red: number; // 0 sweeping … 1 alarm, eased
  reach: number; // length of the middle ray (the night spotlight stops there, not through the wall)
}
/** Rays of the Veilleur's beam (the fan has BEAM_RAYS + 1 edge points). */
const BEAM_RAYS = 28;

/** « La Sauterelle » (iteration 41): a hind leg, a thigh rising behind the hull and a shin folded back down to the floor. */
interface HopperLeg { thigh: THREE.Group; knee: THREE.Group }

/** The Aimant (iteration 27): its field on the floor, a ripple running inward, and the shells it holds above its turret. */
interface MagnetView {
  field: THREE.Mesh;
  ripple: THREE.Mesh;
  orbit: THREE.Group;
  held: THREE.Mesh[];
  horseshoe: THREE.MeshStandardMaterial;
  on: number; // eased 0..1
  flash: number;
}

/** Red « ! » bubble shown above enemies that have spotted a foe at night. */
function alertTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e2453c';
  g.beginPath(); g.arc(32, 30, 24, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(24, 48); g.lineTo(32, 62); g.lineTo(40, 48); g.fill();
  g.lineWidth = 4; g.strokeStyle = '#fff4e0';
  g.beginPath(); g.arc(32, 30, 24, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#fff4e0';
  g.font = '900 34px Rubik, system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('!', 32, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const alertMat = new THREE.SpriteMaterial({ map: alertTexture(), depthWrite: false, depthTest: false, transparent: true });
const LAMP_PLAYER = 0xfff1c8, LAMP_ENEMY = 0xffb050, LAMP_ALERT = 0xff3020;

// ------------------------------------------------------------------ bonus crates

/** Wooden crate face with the bonus emblem, drawn once per kind. */
function crateTexture(kind: BonusKind) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  if (kind === 'gift') {
    // « Le Cadeau » (iteration 113): red wrapping paper with cream stripes and little stars, a green ribbon across
    g.fillStyle = '#d8323c';
    g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#f6efe0';
    for (let k = -128; k < 256; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 12, 0); g.lineTo(k + 12 + 128, 128); g.lineTo(k + 128, 128); g.closePath(); g.fill(); }
    g.fillStyle = '#ffd45a';
    for (const [x, y] of [[22, 30], [92, 22], [30, 100], [100, 96], [64, 64]]) {
      g.beginPath();
      for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 ? 3.2 : 7.5; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
      g.closePath(); g.fill();
    }
    g.fillStyle = '#2f9a52';
    g.fillRect(52, 0, 24, 128); g.fillRect(0, 52, 128, 24);
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.fillRect(56, 0, 4, 128); g.fillRect(0, 56, 128, 4);
    g.strokeStyle = 'rgba(80,10,15,0.5)'; g.lineWidth = 4; g.strokeRect(2, 2, 124, 124);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  g.fillStyle = '#c9965a';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(90,55,20,0.55)';
  g.lineWidth = 3;
  for (let y = 0; y < 128; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke(); }
  g.fillStyle = '#7a4a1e';
  g.fillRect(0, 0, 128, 12); g.fillRect(0, 116, 128, 12); g.fillRect(0, 0, 12, 128); g.fillRect(116, 0, 12, 128);
  const col = '#' + BONUS_INFO[kind].color.toString(16).padStart(6, '0');
  g.fillStyle = col;
  g.beginPath(); g.arc(64, 64, 44, 0, Math.PI * 2); g.fill();
  g.lineWidth = 5; g.strokeStyle = '#fff8e8'; g.stroke();
  g.fillStyle = '#fff8e8'; g.strokeStyle = '#fff8e8';
  g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 8;
  g.beginPath();
  if (kind === 'shield') {
    g.moveTo(64, 40); g.lineTo(84, 48); g.lineTo(82, 68); g.quadraticCurveTo(78, 82, 64, 90); g.quadraticCurveTo(50, 82, 46, 68); g.lineTo(44, 48); g.closePath(); g.fill();
  } else if (kind === 'bounce') {
    g.moveTo(42, 46); g.lineTo(58, 80); g.lineTo(72, 50); g.lineTo(86, 82); g.stroke();
  } else if (kind === 'turbo') {
    for (const ox of [-10, 10]) { g.moveTo(52 + ox, 44); g.lineTo(70 + ox, 64); g.lineTo(52 + ox, 84); }
    g.stroke();
  } else if (kind === 'freeze') {
    // a snowflake (iteration 29)
    g.lineWidth = 6;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3, ca = Math.cos(a), sa = Math.sin(a);
      g.moveTo(64, 64); g.lineTo(64 + ca * 32, 64 + sa * 32);
      for (const sgn of [-1, 1]) {
        const b = a + sgn * 0.7;
        g.moveTo(64 + ca * 20, 64 + sa * 20); g.lineTo(64 + ca * 20 + Math.cos(b) * 10, 64 + sa * 20 + Math.sin(b) * 10);
      }
    }
    g.stroke();
  } else if (kind === 'ghost') {
    // « Passe-muraille » (iteration 52): a shell flying through a brick wall, three speed lines behind it
    g.fillStyle = 'rgba(255,248,232,0.45)';
    g.fillRect(56, 34, 16, 60);
    g.fillStyle = '#fff8e8';
    g.moveTo(74, 56); g.lineTo(92, 56); g.quadraticCurveTo(104, 64, 92, 72); g.lineTo(74, 72); g.closePath(); g.fill();
    g.lineWidth = 6;
    g.beginPath();
    for (const yy of [52, 64, 76]) { g.moveTo(32, yy); g.lineTo(48, yy); }
    g.stroke();
  } else if (kind === 'remote') {
    // « Détonateur » (iteration 52): a plunger box with its handle, two radio waves above
    g.fillRect(42, 62, 44, 28);
    g.fillRect(61, 42, 6, 20);
    g.fillRect(50, 38, 28, 7);
    g.lineWidth = 5;
    g.beginPath(); g.arc(64, 40, 18, -2.4, -0.74); g.stroke();
    g.beginPath(); g.arc(64, 40, 28, -2.3, -0.84); g.stroke();
  } else if (kind === 'magnet') {
    // « L’Aimant de poche » (iteration 104): a horseshoe magnet, its two silver tips, and two little arcs of its field
    g.lineWidth = 14; g.lineCap = 'butt';
    g.beginPath(); g.arc(64, 60, 20, Math.PI, 0); g.moveTo(44, 60); g.lineTo(44, 80); g.moveTo(84, 60); g.lineTo(84, 80); g.stroke();
    g.fillStyle = '#c9ced6'; g.fillRect(37, 80, 14, 10); g.fillRect(77, 80, 14, 10);
    g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.arc(64, 60, 34, -2.5, -0.64); g.stroke();
  } else if (kind === 'juggle') {
    // « La Jonglerie » (iteration 129): three juggling balls of the Jongleur's colours up in an arc, a dotted path, a hand
    g.lineWidth = 4; g.setLineDash([2, 9]);
    g.arc(64, 74, 26, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.setLineDash([]);
    const balls: [number, number, number][] = [[40, 64, JUG_BALLS[0]], [64, 44, JUG_BALLS[1]], [88, 64, JUG_BALLS[2]]];
    for (const [bx, by, bc] of balls) {
      g.beginPath(); g.arc(bx, by, 10, 0, Math.PI * 2);
      g.fillStyle = '#' + bc.toString(16).padStart(6, '0'); g.fill();
      g.lineWidth = 3; g.strokeStyle = '#fff8e8'; g.stroke();
    }
    g.fillStyle = '#fff8e8'; g.strokeStyle = '#fff8e8'; g.lineWidth = 8;
    g.beginPath(); g.moveTo(48, 86); g.quadraticCurveTo(64, 96, 80, 86); g.stroke();
  } else if (kind === 'umbrella') {
    // « Le Parapluie » (iteration 110): an open umbrella, its scalloped edge, its shaft and hooked handle
    g.moveTo(34, 64); g.quadraticCurveTo(36, 36, 64, 34); g.quadraticCurveTo(92, 36, 94, 64);
    for (let i = 0; i < 4; i++) g.quadraticCurveTo(94 - i * 15 - 7.5, 56, 94 - (i + 1) * 15, 64);
    g.closePath(); g.fill();
    g.lineWidth = 6;
    g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 86); g.arc(56, 86, 8, 0, Math.PI); g.stroke();
    g.fillStyle = col;
    g.beginPath(); g.moveTo(64, 36); g.quadraticCurveTo(58, 48, 56, 62); g.lineTo(72, 62); g.quadraticCurveTo(70, 48, 64, 36); g.fill();
  } else if (kind === 'yoyo') {
    // « Le yo-yo de poche » (iteration 81): a yo-yo seen from the side, its string curling up to a finger loop
    g.beginPath(); g.arc(64, 72, 20, 0, Math.PI * 2); g.fill();
    g.fillStyle = col; g.fillRect(42, 70, 44, 5);
    g.fillStyle = '#fff8e8';
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(64, 52); g.bezierCurveTo(64, 40, 80, 42, 76, 32); g.stroke();
    g.beginPath(); g.arc(72, 30, 6, 0, Math.PI * 2); g.stroke();
  } else if (kind === 'heavy') {
    // a big fat shell, nose up (iteration 29)
    g.moveTo(48, 92); g.lineTo(48, 58); g.quadraticCurveTo(48, 34, 64, 30); g.quadraticCurveTo(80, 34, 80, 58); g.lineTo(80, 92); g.closePath(); g.fill();
    g.fillStyle = col; g.fillRect(48, 70, 32, 7);
  } else {
    for (const a of [-0.55, 0, 0.55]) { g.moveTo(64, 86); g.lineTo(64 + Math.sin(a) * 40, 86 - Math.cos(a) * 40); }
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** « Le Cadeau » (iteration 113): the ribbon bow on a gift's lid (two loops, two tails, a knot), shared geometry and material. */
let bowParts: { loop: THREE.BufferGeometry; tail: THREE.BufferGeometry; knot: THREE.BufferGeometry; mat: THREE.Material } | undefined;
function giftBow() {
  bowParts ??= {
    loop: new THREE.TorusGeometry(0.1, 0.032, 8, 16),
    tail: new THREE.BoxGeometry(0.06, 0.012, 0.2),
    knot: new THREE.SphereGeometry(0.055, 10, 8),
    mat: new THREE.MeshStandardMaterial({ color: 0x2f9a52, roughness: 0.45, metalness: 0.1 }),
  };
  const g = new THREE.Group();
  for (const sgn of [-1, 1]) {
    const loop = new THREE.Mesh(bowParts.loop, bowParts.mat);
    loop.position.set(sgn * 0.1, 0.07, 0);
    loop.rotation.z = -sgn * 0.45; // leaning out, like a bow tied tight
    loop.scale.set(1, 0.8, 1.6);
    const tail = new THREE.Mesh(bowParts.tail, bowParts.mat);
    tail.position.set(sgn * 0.06, 0.005, 0.1 * sgn);
    tail.rotation.y = sgn * 0.5;
    g.add(loop, tail);
  }
  const knot = new THREE.Mesh(bowParts.knot, bowParts.mat);
  knot.position.y = 0.05;
  g.add(knot);
  g.position.y = 0.29;
  g.traverse((o) => { o.castShadow = true; });
  return g;
}

/** Spiral swirl painted once and shared by every portal (tinted by the material colour). */
/** Rubber of a conveyor belt (iteration 16): orange chevrons pointing along +u, wooden rails on both edges. */
function beltTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#3b3f4b';
  g.fillRect(0, 0, 128, 128);
  // ribs of the rubber
  g.fillStyle = 'rgba(255,255,255,0.06)';
  for (let x = 0; x < 128; x += 16) g.fillRect(x, 14, 6, 100);
  // two chevrons per tile
  g.strokeStyle = '#ffb43d';
  g.lineWidth = 11;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  for (const x0 of [14, 78]) {
    g.beginPath();
    g.moveTo(x0, 34);
    g.lineTo(x0 + 26, 64);
    g.lineTo(x0, 94);
    g.stroke();
  }
  // rails along both edges
  for (const y0 of [0, 116]) {
    g.fillStyle = '#b98a55';
    g.fillRect(0, y0, 128, 12);
    g.fillStyle = 'rgba(70,40,15,0.45)';
    g.fillRect(0, y0 === 0 ? 10 : 116, 128, 2);
    g.fillStyle = '#6b4a2c';
    for (let x = 8; x < 128; x += 32) { g.beginPath(); g.arc(x, y0 + 6, 2.2, 0, Math.PI * 2); g.fill(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Ice (iteration 21): pale blue, a few white scratches from skates and a frosty rim. */
const SNOW_FLAKES = 320;
/** Wind (iteration 23): leaves blown across the table, and quick white streaks when it gusts. */
const LEAVES = 80;
const GUSTS = 40;
const LEAF_COLORS = [0xe8892c, 0xd9542b, 0xf2c14e, 0x9bbf4a, 0xc76a2a, 0xf0a33a];
/** « La tempête de sable » (iteration 93): the wind carries grains of sand instead. */
const SAND_GRAINS = [0xe0b46a, 0xc99446, 0xf0d08a, 0xb98140, 0xd8a55a];

/** Red and white stripes of the windsock (iteration 23). */
function sockTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 8;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#f6efe2' : '#e2453c'; g.fillRect((i * 64) / 5, 0, 64 / 5 + 1, 8); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function iceTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 128, 128);
  grad.addColorStop(0, '#bfe6fa'); grad.addColorStop(0.5, '#93d0f0'); grad.addColorStop(1, '#b3e0f7');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  g.lineCap = 'round';
  for (let k = 0; k < 12; k++) {
    g.strokeStyle = `rgba(255,255,255,${0.5 + rnd() * 0.45})`;
    g.lineWidth = 1 + rnd() * 1.6;
    const x = rnd() * 128, y = rnd() * 128, a = rnd() * Math.PI, l = 18 + rnd() * 40;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 6, y + Math.sin(a) * l * 0.5 - 6, x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  // a couple of hairline cracks
  g.strokeStyle = 'rgba(70,130,175,0.45)';
  g.lineWidth = 1;
  for (let k = 0; k < 2; k++) {
    let x = rnd() * 128, y = rnd() * 128;
    g.beginPath(); g.moveTo(x, y);
    for (let j = 0; j < 4; j++) { x += (rnd() - 0.5) * 34; y += (rnd() - 0.5) * 34; g.lineTo(x, y); }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function swirlTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.lineCap = 'round';
  for (let arm = 0; arm < 3; arm++) {
    g.lineWidth = 6;
    g.beginPath();
    for (let k = 0; k <= 40; k++) {
      const u = k / 40, a = arm * ((Math.PI * 2) / 3) + u * Math.PI * 2.2, r = 6 + u * 54;
      if (k === 0) g.moveTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
      else g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
    }
    g.stroke();
  }
  return new THREE.CanvasTexture(c);
}

/** « Les sables mouvants » (iteration 59): a whirl of wet sand, darker toward its heart, three arms of grains turning in. */
function quickTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, 'rgba(55,28,8,0.95)');
  grad.addColorStop(0.45, 'rgba(110,64,24,0.7)');
  grad.addColorStop(0.85, 'rgba(150,95,40,0.35)');
  grad.addColorStop(1, 'rgba(150,95,40,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  g.lineCap = 'round';
  for (let arm = 0; arm < 3; arm++) {
    for (const [col, lw, off] of [['rgba(70,36,10,0.95)', 8, 0], ['rgba(255,226,160,0.8)', 3, 0.14]] as const) {
      g.strokeStyle = col; g.lineWidth = lw;
      g.beginPath();
      for (let k = 0; k <= 40; k++) {
        const u = k / 40, a = arm * ((Math.PI * 2) / 3) + u * Math.PI * 2.4 + off, r = 5 + u * 55;
        if (k === 0) g.moveTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
        else g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
      }
      g.stroke();
    }
  }
  return new THREE.CanvasTexture(c);
}

interface PortalView { root: THREE.Group; swirl: THREE.Mesh; ring: THREE.Mesh; color: number; x: number; y: number; phase: number }

interface CrateView { root: THREE.Group; box: THREE.Mesh; halo: THREE.Mesh; beam: THREE.Mesh; born: number; x: number; y: number; kind: BonusKind }

const geo = {
  body: new RoundedBoxGeometry(0.8, 0.24, 0.6, 3, 0.07),
  tread: new RoundedBoxGeometry(0.86, 0.2, 0.17, 3, 0.07),
  dome: new THREE.CylinderGeometry(0.19, 0.23, 0.15, 24),
  cap: new THREE.SphereGeometry(0.19, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
  barrel: new THREE.CylinderGeometry(0.052, 0.058, 0.48, 14),
  muzzle: new THREE.CylinderGeometry(0.072, 0.072, 0.08, 14),
  ring: new THREE.RingGeometry(0.46, 0.54, 40),
  bullet: new THREE.CapsuleGeometry(0.075, 0.14, 4, 10),
  mineBase: new THREE.CylinderGeometry(0.2, 0.24, 0.08, 24),
  mineTop: new THREE.SphereGeometry(0.15, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  mineLed: new THREE.SphereGeometry(0.045, 10, 8),
  antenna: new THREE.CylinderGeometry(0.012, 0.016, 0.34, 6), // « Détonateur » (iteration 52)
  shock: new THREE.RingGeometry(0.85, 1, 48),
  disc: new THREE.CircleGeometry(1, 40),
  crate: new RoundedBoxGeometry(0.58, 0.58, 0.58, 2, 0.06),
  beam: new THREE.CylinderGeometry(0.3, 0.36, 1.8, 24, 1, true),
  halo: new THREE.CircleGeometry(0.5, 36),
  bubble: new THREE.SphereGeometry(0.62, 28, 16),
  ice: new RoundedBoxGeometry(1.02, 0.78, 0.9, 2, 0.1),
  spike: new THREE.ConeGeometry(0.05, 0.13, 8),
  band: new THREE.TorusGeometry(0.205, 0.022, 8, 28),
  stud: new THREE.SphereGeometry(0.045, 10, 8),
  sideGun: new THREE.CylinderGeometry(0.03, 0.035, 0.26, 10),
  lamp: new THREE.SphereGeometry(0.055, 12, 8),
  // arsenal (iteration 7): each cannon has its own silhouette
  longBarrel: new THREE.CylinderGeometry(0.04, 0.046, 0.6, 12),
  collar: new THREE.TorusGeometry(0.058, 0.018, 8, 18),
  tube: new THREE.CylinderGeometry(0.085, 0.09, 0.44, 16),
  tubeTip: new THREE.ConeGeometry(0.085, 0.12, 16),
  fin: new THREE.BoxGeometry(0.12, 0.012, 0.09),
  shortBarrel: new THREE.CylinderGeometry(0.058, 0.064, 0.3, 14),
  rackMine: new THREE.CylinderGeometry(0.075, 0.085, 0.05, 16),
  // steel tank (iteration 10): bolted armour plates
  glacis: new RoundedBoxGeometry(0.14, 0.22, 0.66, 2, 0.03),
  skirt: new RoundedBoxGeometry(0.9, 0.17, 0.05, 2, 0.02),
  mantlet: new THREE.CylinderGeometry(0.27, 0.29, 0.1, 8),
  rivet: new THREE.SphereGeometry(0.025, 8, 6),
  // the Foreur (iteration 11): a drill bit in front, exhaust stacks behind, and a bump of earth when it is under
  bit: new THREE.ConeGeometry(0.21, 0.5, 18, 1),
  bitRidge: new THREE.TorusGeometry(1, 0.028, 6, 22),
  stack: new THREE.CylinderGeometry(0.045, 0.055, 0.26, 10),
  mound: new THREE.SphereGeometry(0.62, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  clod: new THREE.DodecahedronGeometry(0.09, 0),
  // the Maçon (iteration 12): a little crane on the back deck, a hod of cork bricks, a trowel
  post: new THREE.CylinderGeometry(0.03, 0.035, 0.42, 8),
  boom: new THREE.BoxGeometry(0.5, 0.035, 0.035),
  brick: new RoundedBoxGeometry(0.15, 0.09, 0.11, 2, 0.015),
  hookBlock: new RoundedBoxGeometry(0.13, 0.13, 0.13, 2, 0.02),
  cable: new THREE.CylinderGeometry(0.006, 0.006, 0.16, 4),
  trowel: new THREE.BoxGeometry(0.2, 0.012, 0.11),
};
const masonCorkMat = new THREE.MeshStandardMaterial({ color: 0xc98f55, roughness: 0.95 });
const craneMat = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.5, metalness: 0.2 });
// the Pilleur (iteration 15): a burlap sack on the back deck, a rope knot, a black mask round the turret, a gold coin peeking out
const sackGeo = new THREE.SphereGeometry(0.2, 18, 12);
const knotGeo = new THREE.TorusGeometry(0.05, 0.02, 6, 14);
const maskGeo = new THREE.CylinderGeometry(0.236, 0.236, 0.05, 24, 1, true);
const coinGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.015, 16);
const sackMat = new THREE.MeshStandardMaterial({ color: 0xb08a5a, roughness: 1 });
const ropeMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 });
const maskMat = new THREE.MeshStandardMaterial({ color: 0x17171c, roughness: 0.6, side: THREE.DoubleSide });
// the Rempart (iteration 22): a curved brass shield on its turret, as wide as the arc that sends shells back
// the Semeur (iteration 25): a wooden seed hopper on its back deck, a sprout on its turret, and its giant seeds
const sowerGeo = {
  hopper: new THREE.CylinderGeometry(0.24, 0.13, 0.28, 14, 1, true),
  hopperBottom: new THREE.CircleGeometry(0.13, 14),
  grain: new THREE.SphereGeometry(0.06, 10, 8),
  leaf: new THREE.SphereGeometry(0.1, 12, 8),
  stem: new THREE.CylinderGeometry(0.015, 0.02, 0.2, 6),
  seed: new THREE.SphereGeometry(0.3, 22, 14),
  seam: new THREE.TorusGeometry(0.27, 0.025, 6, 28),
};
const hopperMat = new THREE.MeshStandardMaterial({ color: 0xb77a3e, roughness: 0.7, side: THREE.DoubleSide });
const grainMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.5, emissive: 0x5a3200, emissiveIntensity: 0.3 });
const leafMat = new THREE.MeshStandardMaterial({ color: 0x5fc24a, roughness: 0.5 });
const seedMat = new THREE.MeshStandardMaterial({ color: 0xc98a3a, roughness: 0.55, metalness: 0.05, emissive: 0xff5a10, emissiveIntensity: 0 });
// « Les miroirs » (iteration 57): a wooden plinth and frame, a pale glass that lights up when a shell turns on it
const mirrorGeo = {
  plinth: new THREE.CylinderGeometry(0.2, 0.25, 0.1, 18),
  pivot: new THREE.CylinderGeometry(0.045, 0.045, 0.2, 8),
  frame: new THREE.BoxGeometry(1.3, 0.62, 0.08),
  glass: new THREE.BoxGeometry(1.2, 0.5, 0.1),
  shine: new THREE.BoxGeometry(0.08, 0.42, 0.104),
  knob: new THREE.SphereGeometry(0.06, 10, 8),
};
const mirrorWoodMat = new THREE.MeshStandardMaterial({ color: 0x8a5a2e, roughness: 0.75 });
const mirrorPlinthMat = new THREE.MeshStandardMaterial({ color: 0xc49360, roughness: 0.85 });
const mirrorShineMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 });
const mirrorBrassMat = new THREE.MeshStandardMaterial({ color: 0xe0b44a, roughness: 0.35, metalness: 0.6 });
const seamMat = new THREE.MeshStandardMaterial({ color: 0x7a4a1c, roughness: 0.7 });

const rampartGeo = {
  plate: new THREE.CylinderGeometry(0.5, 0.5, 0.4, 22, 1, true, Math.PI / 2 - RAMPART_ARC, RAMPART_ARC * 2),
  // a flat brass lip on top, so the shield reads from the camera high above the table
  lip: new THREE.RingGeometry(0.38, 0.53, 22, 1, -RAMPART_ARC, RAMPART_ARC * 2),
  rim: new THREE.TorusGeometry(0.5, 0.028, 6, 22, RAMPART_ARC * 2),
  boss: new THREE.SphereGeometry(0.065, 12, 8),
  stud: new THREE.SphereGeometry(0.026, 8, 6),
  crest: new THREE.ConeGeometry(0.05, 0.16, 4),
};
const rampartRimMat = new THREE.MeshStandardMaterial({ color: 0x8a5a26, roughness: 0.4, metalness: 0.7 });
// the Aimant (iteration 27): a red horseshoe magnet with silver poles on its turret
const magnetGeo = {
  shoe: new THREE.TorusGeometry(0.15, 0.055, 10, 18, Math.PI),
  pole: new THREE.BoxGeometry(0.11, 0.11, 0.11),
  field: new THREE.RingGeometry(MAGNET_R - 0.06, MAGNET_R, 64),
  ripple: new THREE.RingGeometry(0.92, 1, 48),
  shell: new THREE.SphereGeometry(0.065, 10, 8),
};
const magnetPoleMat = new THREE.MeshStandardMaterial({ color: 0xdfe5ea, roughness: 0.2, metalness: 0.9, emissive: 0x1a2028, emissiveIntensity: 0.4 });
const magnetShellMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.3, metalness: 0.6, emissive: 0x7fc8ff, emissiveIntensity: 0.5 });
// « L’Aimant de poche » (iteration 104): a little horseshoe magnet floating over the tank, its field a red ring on the floor
// « Le Parapluie » (iteration 110): a big striped umbrella, eight panels round a wooden shaft, a hooked handle
const UMB_R = 0.62, UMB_H = 0.26;
const umbGeo = {
  panels: Array.from({ length: 8 }, (_, i) => new THREE.ConeGeometry(UMB_R, UMB_H, 3, 1, true, (i * Math.PI) / 4, Math.PI / 4)),
  shaft: new THREE.CylinderGeometry(0.022, 0.022, 0.62, 6),
  tip: new THREE.SphereGeometry(0.04, 8, 6),
  hook: new THREE.TorusGeometry(0.06, 0.022, 6, 10, Math.PI),
  rib: new THREE.SphereGeometry(0.022, 5, 4),
};
const umbBlueMat = new THREE.MeshStandardMaterial({ color: 0x2f8cff, roughness: 0.55, side: THREE.DoubleSide, emissive: 0x1a4fb0, emissiveIntensity: 0.15 });
const umbWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfff6e6, roughness: 0.6, side: THREE.DoubleSide });
const umbWoodMat = new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.7 });
function buildUmbrella() {
  const g = new THREE.Group(); // in the turret's frame: +x is where the gun points
  const tilt = new THREE.Group();
  tilt.rotation.z = -1.05; // its point leans toward the gun: the canopy faces the shots
  const canopy = new THREE.Group();
  umbGeo.panels.forEach((geo, i) => {
    const m = new THREE.Mesh(geo, i % 2 ? umbWhiteMat : umbBlueMat);
    canopy.add(m);
  });
  for (let i = 0; i < 8; i++) { // the little beads at the end of the ribs
    const a = (i * Math.PI) / 4, bead = new THREE.Mesh(umbGeo.rib, umbWoodMat);
    bead.position.set(Math.sin(a) * UMB_R, -UMB_H / 2, Math.cos(a) * UMB_R);
    canopy.add(bead);
  }
  const tip = new THREE.Mesh(umbGeo.tip, umbWoodMat);
  tip.position.y = UMB_H / 2 + 0.03;
  canopy.add(tip);
  const shaft = new THREE.Mesh(umbGeo.shaft, umbWoodMat);
  shaft.position.y = -0.18;
  const hook = new THREE.Mesh(umbGeo.hook, umbWoodMat);
  hook.position.set(0.06, -0.49, 0);
  hook.rotation.z = Math.PI;
  tilt.add(canopy, shaft, hook);
  g.add(tilt);
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  return { g, canopy };
}

const pmagGeo = {
  shoe: new THREE.TorusGeometry(0.13, 0.045, 10, 18, Math.PI),
  leg: new THREE.BoxGeometry(0.09, 0.1, 0.09),
  tip: new THREE.BoxGeometry(0.092, 0.06, 0.092),
  field: new THREE.RingGeometry(REPEL_R - 0.07, REPEL_R, 64),
};
const pmagRedMat = new THREE.MeshStandardMaterial({ color: 0xe23a4e, roughness: 0.3, metalness: 0.3, emissive: 0xff5a6a, emissiveIntensity: 0.35 });
function buildPocketMagnet() {
  const g = new THREE.Group();
  const shoe = new THREE.Mesh(pmagGeo.shoe, pmagRedMat);
  g.add(shoe);
  for (const x of [-0.13, 0.13]) {
    const leg = new THREE.Mesh(pmagGeo.leg, pmagRedMat);
    leg.position.set(x, -0.05, 0);
    const tip = new THREE.Mesh(pmagGeo.tip, magnetPoleMat);
    tip.position.set(x, -0.125, 0);
    g.add(leg, tip);
  }
  g.rotation.x = -Math.PI / 2 + 0.5; // lying almost flat, tilted toward the camera: a red « U » seen from above
  const holder = new THREE.Group();
  holder.add(g);
  return holder;
}
// the Givré (iteration 31): a snowflake of ice crystals on its turret, skate blades along its treads
const frostGeo = {
  arm: new THREE.BoxGeometry(0.58, 0.035, 0.05),
  twig: new THREE.BoxGeometry(0.12, 0.03, 0.035),
  gem: new THREE.OctahedronGeometry(0.085),
  blade: new THREE.BoxGeometry(0.86, 0.03, 0.035),
  icicle: new THREE.ConeGeometry(0.035, 0.16, 6),
};
const frostCrystalMat = new THREE.MeshStandardMaterial({ color: 0xeaf8ff, roughness: 0.08, metalness: 0.2, emissive: 0x7fd0ff, emissiveIntensity: 0.55, transparent: true, opacity: 0.92 });
// the Mortier (iteration 34): a stubby wide barrel raised toward the sky, a little pyramid of cannonballs on its back deck
const MORTAR_TILT = 0.9; // elevation of the barrel (radians)
// « Le Tromblon » (iteration 103): the flared barrel, and the glass marbles it sprays (a coloured swirl inside each)
// « Le Souffleur » (iteration 114): a wide brass horn for a gun, red leather bellows between two wooden boards on its back
// deck, and on the floor the cone of its gust (a pale fan, and wind waves running out along it)
const blowGeo = {
  pipe: new THREE.CylinderGeometry(0.045, 0.05, 0.22, 12),
  horn: new THREE.CylinderGeometry(0.05, 0.2, 0.3, 20, 1, true),
  rim: new THREE.TorusGeometry(0.2, 0.02, 8, 24),
  board: new THREE.BoxGeometry(0.035, 0.3, 0.44),
  fold: new THREE.BoxGeometry(0.06, 0.26, 0.4),
  handle: new THREE.CylinderGeometry(0.018, 0.018, 0.16, 6),
  fan: new THREE.CircleGeometry(BLOW_REACH, 28, -BLOW_HALF, BLOW_HALF * 2).rotateX(-Math.PI / 2),
  wave: new THREE.RingGeometry(0.93, 1, 20, 1, -BLOW_HALF * 0.92, BLOW_HALF * 1.84).rotateX(-Math.PI / 2),
};
const blowBrassMat = new THREE.MeshStandardMaterial({ color: BLOWER_BRASS, roughness: 0.25, metalness: 0.8, side: THREE.DoubleSide });
const blowLeatherMat = new THREE.MeshStandardMaterial({ color: BLOWER_LEATHER, roughness: 0.75 });
const blowLeatherDark = new THREE.MeshStandardMaterial({ color: 0x7e2a1e, roughness: 0.8 });
const blowWoodMat = new THREE.MeshStandardMaterial({ color: 0xc89a62, roughness: 0.7 });
// « Le Jongleur » (iteration 128): harlequin diamonds (gold and blue on its red) along both sides of the deck, a white
// pleated ruff round its turret, a faint dotted circle on the floor where its balls go round; its balls are lacquered
// wood, red, gold or blue, a cream band round each
const jugGeo = {
  diamond: new THREE.BoxGeometry(0.11, 0.012, 0.11),
  pleat: new THREE.SphereGeometry(0.045, 8, 6),
  ball: new THREE.SphereGeometry(0.13, 16, 12),
  band: new THREE.TorusGeometry(0.13, 0.018, 6, 20),
  ring: (() => {
    // a dotted circle: short arcs round the juggling's radius
    const g = new THREE.BufferGeometry();
    const pos: number[] = [];
    const n = 24, r0 = JUG_ORBIT - 0.025, r1 = JUG_ORBIT + 0.025;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = a0 + ((Math.PI * 2) / n) * 0.55;
      const p = (a: number, r: number) => [Math.cos(a) * r, 0, Math.sin(a) * r];
      pos.push(...p(a0, r0), ...p(a1, r1), ...p(a1, r0), ...p(a0, r0), ...p(a0, r1), ...p(a1, r1));
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    return g;
  })(),
};
const jugDiamondMats = [JUG_GOLD, JUG_BLUE].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 }));
const jugRuffMat = new THREE.MeshStandardMaterial({ color: JUG_RUFF, roughness: 0.7 });
const jugBallMats = JUG_BALLS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.3, metalness: 0.05 }));
const jugBandMat = new THREE.MeshStandardMaterial({ color: 0xfbf3e0, roughness: 0.5 });
const jugRingMat = new THREE.MeshBasicMaterial({ color: 0xd8343c, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });

// « Le Prisme » (iteration 126): a rainbow (red, gold, blue) painted along both sides of its deck, a brass stand on the turret and a
// triangular prism of cut glass on it; its shells glitter white, then take the three colours when they split
// « La Balle magique » (iteration 127): the rubber ball (two cream stripes round the shooter's colour) and the launcher
const balleGeo = {
  ball: new THREE.SphereGeometry(0.15, 18, 12),
  stripe: new THREE.TorusGeometry(0.152, 0.022, 6, 22),
  pipe: new THREE.CylinderGeometry(0.075, 0.085, 0.28, 16),
  lip: new THREE.TorusGeometry(0.08, 0.025, 8, 18),
  net: new THREE.SphereGeometry(0.14, 10, 6, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65),
  spot: new THREE.RingGeometry(0.16, 0.22, 18),
  dot: new THREE.CircleGeometry(0.035, 8),
};
const balleStripeMat = new THREE.MeshStandardMaterial({ color: 0xfff4d6, roughness: 0.5 });
const balleRubberMats = new Map<number, THREE.MeshStandardMaterial>();
function balleMat(c: number) {
  let m = balleRubberMats.get(c);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.05 }); balleRubberMats.set(c, m); }
  return m;
}
const balleNetMat = new THREE.MeshStandardMaterial({ color: 0xc9a46a, roughness: 0.9, wireframe: true });
// « La Tortue » (iteration 130): a domed shell of dark wood with lighter six-sided scutes and a golden rim, over a moss
// hull; a little green head with two black eyes at the front, four stubby feet and a tail
const turtleGeo = {
  dome: new THREE.SphereGeometry(0.44, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2),
  rim: new THREE.TorusGeometry(0.44, 0.025, 8, 36),
  scute: new THREE.CylinderGeometry(0.12, 0.13, 0.03, 6),
  head: new THREE.SphereGeometry(0.1, 16, 12),
  neck: new THREE.CylinderGeometry(0.06, 0.07, 0.16, 10),
  eye: new THREE.SphereGeometry(0.022, 8, 6),
  foot: new THREE.SphereGeometry(0.08, 12, 8),
  tail: new THREE.ConeGeometry(0.04, 0.13, 8),
  ring: new THREE.RingGeometry(0.56, 0.64, 40),
};
const turtleShellMat = new THREE.MeshStandardMaterial({ color: TURTLE_SCUTE, roughness: 0.55, metalness: 0.05 });
const turtleScuteMat = new THREE.MeshStandardMaterial({ color: 0x9c6d3c, roughness: 0.5 });
const turtleRimMat = new THREE.MeshStandardMaterial({ color: TURTLE_RIM, roughness: 0.45, metalness: 0.2 });
const turtleSkinMat = new THREE.MeshStandardMaterial({ color: TURTLE_SKIN, roughness: 0.6 });
const turtleEyeMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.3 });
// « La Grande Tortue » (iteration 131): old dark wood, golden scutes, a brass bell on top, the red ring of her bare back
const gtShellMat = new THREE.MeshStandardMaterial({ color: GT_WOOD, roughness: 0.6, metalness: 0.05 });
const gtScuteMat = new THREE.MeshStandardMaterial({ color: GT_SCUTE, roughness: 0.35, metalness: 0.35 });
const gtSkinMat = new THREE.MeshStandardMaterial({ color: GT_SKIN, roughness: 0.7 });
const gtBellMat = new THREE.MeshStandardMaterial({ color: GT_BELL, roughness: 0.25, metalness: 0.7 });
const gtSlitMat = new THREE.MeshBasicMaterial({ color: GT_SLIT, transparent: true, opacity: 0.9, depthWrite: false });
const gtGeo = {
  bell: new THREE.SphereGeometry(0.07, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6),
  knob: new THREE.SphereGeometry(0.025, 8, 6),
  slit: new THREE.TorusGeometry(0.47, 0.035, 6, 24, GT_REAR * 2),
  egg: new THREE.SphereGeometry(0.13, 16, 12),
  spot: new THREE.SphereGeometry(0.025, 6, 5),
};
const gtEggMat = new THREE.MeshStandardMaterial({ color: GT_EGG, roughness: 0.55 });
const gtSpotMat = new THREE.MeshStandardMaterial({ color: 0x9b7a52, roughness: 0.8 });
const turtleRingMat = new THREE.MeshBasicMaterial({ color: 0x7dff6a, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });

const prismGeo = {
  stripe: new THREE.BoxGeometry(0.7, 0.012, 0.03),
  gem: new THREE.CylinderGeometry(0.13, 0.13, 0.26, 3),
  edge: new THREE.CylinderGeometry(0.01, 0.01, 0.26, 4),
  stand: new THREE.CylinderGeometry(0.035, 0.05, 0.08, 10),
  shell: new THREE.OctahedronGeometry(0.1, 0),
};
const prismStripeMats = [0xff4d6d, 0xffd23f, 0x3fa2ff].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.4 }));
const prismGemMat = new THREE.MeshStandardMaterial({ color: PRISM_CUT, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.72, emissive: 0x9fd8e8, emissiveIntensity: 0.35 });
const prismEdgeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.6 });
const prismWholeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdff6ff, emissiveIntensity: 0.9, roughness: 0.1 });
const prismRayMats = PRISM_RAYS.map((c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.75, roughness: 0.2 }));
const PRISM_TRAIL = [0xff4d6d, 0xff9a3c, 0xffd23f, 0x5fd17a, 0x3fa2ff, 0x8a6cf0];

// « Le Perroquet » (iteration 119): a wooden perch on the back of its turret and a big parrot of painted wood on it
const parrotGeo = {
  post: new THREE.CylinderGeometry(0.018, 0.022, 0.16, 6),
  bar: new THREE.CylinderGeometry(0.016, 0.016, 0.26, 6),
  body: new THREE.SphereGeometry(0.085, 12, 10),
  head: new THREE.SphereGeometry(0.062, 12, 10),
  beak: new THREE.ConeGeometry(0.03, 0.08, 8),
  eye: new THREE.SphereGeometry(0.013, 6, 5),
  patch: new THREE.SphereGeometry(0.03, 8, 6),
  wing: new THREE.BoxGeometry(0.15, 0.025, 0.07),
  tail: new THREE.BoxGeometry(0.2, 0.02, 0.05),
};
const parrotRedMat = new THREE.MeshStandardMaterial({ color: PARROT_RED, roughness: 0.5 });
const parrotYellowMat = new THREE.MeshStandardMaterial({ color: PARROT_YELLOW, roughness: 0.5 });
const parrotBlueMat = new THREE.MeshStandardMaterial({ color: PARROT_BLUE, roughness: 0.5 });
const parrotPerchMat = new THREE.MeshStandardMaterial({ color: PARROT_PERCH, roughness: 0.75 });
const parrotBeakMat = new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.4 });
const parrotEyeMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.3 });
const parrotFaceMat = new THREE.MeshStandardMaterial({ color: 0xfbf7ee, roughness: 0.6 });
// « Le Photographe » (iteration 120): an old box camera on its turret (black body, red leather bellows, a brass lens), a
// silver flash dish on a stick above it, and on the floor while it poses the cone of its flash
const photoGeo = {
  body: new THREE.BoxGeometry(0.17, 0.2, 0.24),
  fold: new THREE.BoxGeometry(0.035, 1, 1),
  plate: new THREE.BoxGeometry(0.035, 0.2, 0.22),
  lens: new THREE.CylinderGeometry(0.055, 0.065, 0.08, 16),
  glass: new THREE.CircleGeometry(0.045, 16),
  knob: new THREE.CylinderGeometry(0.025, 0.025, 0.03, 10),
  stick: new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6),
  dish: new THREE.CylinderGeometry(0.11, 0.025, 0.06, 18, 1, true),
  bulb: new THREE.SphereGeometry(0.034, 10, 8),
  fan: new THREE.CircleGeometry(PHOTO_REACH, 32, -PHOTO_HALF, PHOTO_HALF * 2).rotateX(-Math.PI / 2),
  rim: new THREE.RingGeometry(0.95, 1, 32, 1, -PHOTO_HALF, PHOTO_HALF * 2).rotateX(-Math.PI / 2),
  edge: new THREE.PlaneGeometry(PHOTO_REACH - 0.5, 0.07).rotateX(-Math.PI / 2).translate(PHOTO_REACH / 2 + 0.25, 0, 0),
};
const photoBlackMat = new THREE.MeshStandardMaterial({ color: PHOTO_BLACK, roughness: 0.45 });
const photoBellowsMat = new THREE.MeshStandardMaterial({ color: PHOTO_BELLOWS, roughness: 0.7 });
const photoBellowsDark = new THREE.MeshStandardMaterial({ color: 0x6e1f1b, roughness: 0.75 });
const photoBrassMat = new THREE.MeshStandardMaterial({ color: PHOTO_BRASS, roughness: 0.25, metalness: 0.8 });
const photoSilverMat = new THREE.MeshStandardMaterial({ color: PHOTO_SILVER, roughness: 0.15, metalness: 0.9, side: THREE.DoubleSide });
const photoGlassMat = new THREE.MeshStandardMaterial({ color: 0x223344, roughness: 0.05, metalness: 0.4, emissive: 0x4a6f9a, emissiveIntensity: 0.35 });
// « Le Vitrier » (iteration 116): a wooden rack on its back deck holding three tall glass panes, a putty knife by its gun
const glazGeo = {
  base: new THREE.BoxGeometry(0.3, 0.05, 0.46),
  post: new THREE.BoxGeometry(0.035, 0.36, 0.035),
  pane: new THREE.BoxGeometry(0.015, 0.3, 0.38),
  blade: new THREE.BoxGeometry(0.12, 0.012, 0.09),
  grip: new THREE.CylinderGeometry(0.022, 0.022, 0.12, 8),
};
const glazWoodMat = new THREE.MeshStandardMaterial({ color: GLAZIER_WOOD, roughness: 0.7 });
const glazGlassMat = new THREE.MeshStandardMaterial({ color: GLAZIER_GLASS, roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.72, emissive: 0x9fd8f0, emissiveIntensity: 0.25 });
const glazSteelMat = new THREE.MeshStandardMaterial({ color: 0xc8ced6, roughness: 0.3, metalness: 0.8 });
const trombGeo = {
  pipe: new THREE.CylinderGeometry(0.06, 0.055, 0.26, 14),
  bell: new THREE.CylinderGeometry(0.13, 0.065, 0.16, 18, 1, true),
  rim: new THREE.TorusGeometry(0.125, 0.018, 8, 22),
  marble: new THREE.SphereGeometry(0.14, 16, 12),
  swirl: new THREE.TorusGeometry(0.136, 0.024, 6, 20),
  bag: new THREE.SphereGeometry(0.12, 12, 8),
};
const MARBLE_TINTS = [0x7ec8e3, 0xf4c542, 0xe86a8a, 0x8fd16a, 0xb08cf0];
const marbleGlass = new Map<number, THREE.MeshStandardMaterial>();
const marbleSwirls = new Map<number, THREE.MeshStandardMaterial>();
function marbleMat(color: number) {
  let m = marbleGlass.get(color);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: 0.06, metalness: 0.25, emissive: color, emissiveIntensity: 0.35 }); marbleGlass.set(color, m); }
  return m;
}
function swirlMat(color: number) {
  let m = marbleSwirls.get(color);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: 0.3, emissive: color, emissiveIntensity: 0.25 }); marbleSwirls.set(color, m); }
  return m;
}
// « Le Lance-bulles » (iteration 112): the wide nozzle, the tub of soapy water on the back deck, and the soap bubbles
const soapGeo = {
  nozzle: new THREE.CylinderGeometry(0.075, 0.055, 0.24, 14),
  ring: new THREE.TorusGeometry(0.1, 0.022, 8, 22),
  tub: new THREE.CylinderGeometry(0.12, 0.1, 0.12, 16),
  suds: new THREE.SphereGeometry(0.055, 10, 8),
  ball: new THREE.SphereGeometry(1, 24, 16),
  band: new THREE.TorusGeometry(0.97, 0.035, 6, 40),
  glint: new THREE.SphereGeometry(0.16, 10, 8),
  rim: new THREE.TorusGeometry(1, 0.06, 6, 40),
};
const soapFilm = new THREE.MeshStandardMaterial({ color: BUBBLE_TINT, roughness: 0.02, metalness: 0.35, emissive: 0x9fd8ff, emissiveIntensity: 0.22, transparent: true, opacity: 0.42, depthWrite: false });
const soapRim = new THREE.MeshBasicMaterial({ color: 0x3f9fe0, transparent: true, opacity: 0.75, depthWrite: false });
const soapGlint = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false });
const soapBands = [0xff9ad8, 0x9affc8, 0xffe08a].map((c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55, depthWrite: false }));
const soapTags = new Map<number, THREE.MeshBasicMaterial>(); // the blowers' colours, one material each
const soapTub = new THREE.MeshStandardMaterial({ color: 0x5fb6e6, roughness: 0.4 });
const soapSuds = new THREE.MeshStandardMaterial({ color: 0xf4fbff, roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0.15 });
/** A soap bubble of radius 1 (scale it): a thin film, two swirling bands of colour and a glint of light. */
function buildSoap(): THREE.Group {
  const g = new THREE.Group();
  const film = new THREE.Mesh(soapGeo.ball, soapFilm);
  film.renderOrder = 4;
  const swirl = new THREE.Group();
  soapBands.slice(0, 2).forEach((m, i) => {
    const b = new THREE.Mesh(soapGeo.band, m);
    b.rotation.set(Math.PI / 2 + (i ? 0.7 : -0.5), i ? 0.9 : 0, 0);
    b.renderOrder = 4;
    swirl.add(b);
  });
  const glint = new THREE.Mesh(soapGeo.glint, soapGlint);
  glint.position.set(-0.42, 0.5, -0.38);
  glint.scale.set(1, 0.7, 1);
  glint.renderOrder = 5;
  const rim = new THREE.Mesh(soapGeo.rim, soapRim); // an outline, turned toward the camera each frame (it reads on the cream paper)
  rim.renderOrder = 5;
  g.add(film, swirl, glint, rim);
  g.userData.swirl = swirl;
  g.userData.rim = rim;
  return g;
}
// « L’Avion en papier » (iteration 121): folded paper planes, and a stack of sheets on the back deck of the launcher
function planeGeometry(): THREE.BufferGeometry {
  // a dart folded from one sheet: two wings with a slight dihedral and a keel under the fold, nose toward +x
  const n = [0.24, 0, 0], tl = [-0.2, 0.035, -0.18], tr = [-0.2, 0.035, 0.18], tc = [-0.2, 0, 0], kb = [-0.2, -0.075, 0], km = [0.02, -0.03, 0];
  const v = [...n, ...tl, ...tc, ...n, ...tc, ...tr, ...n, ...tc, ...kb, ...n, ...kb, ...km];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}
function planeTipGeometry(): THREE.BufferGeometry {
  // the two wing tips, a narrow band along each trailing corner (painted in the pilot's colour)
  const v = [-0.11, 0.037, -0.1, -0.2, 0.037, -0.18, -0.2, 0.037, -0.12, -0.11, 0.037, 0.1, -0.2, 0.037, 0.12, -0.2, 0.037, 0.18];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}
const planeGeo = { body: planeGeometry(), tips: planeTipGeometry(), sheet: new THREE.BoxGeometry(0.2, 0.012, 0.15), slot: new THREE.BoxGeometry(0.22, 0.05, 0.12), crumple: new THREE.IcosahedronGeometry(0.07, 0) };
const planePaper = new THREE.MeshStandardMaterial({ color: PLANE_PAPER, roughness: 0.85, side: THREE.DoubleSide });
const planeTips = new Map<number, THREE.MeshStandardMaterial>();
/** « Le Plieur » (iteration 122): the orange paper of its planes, and the coloured sheets of its stack. */
const foldPaper = new THREE.MeshStandardMaterial({ color: FOLD_PAPER, roughness: 0.8, side: THREE.DoubleSide, emissive: FOLD_PAPER, emissiveIntensity: 0.12 });
const foldSheetMats = FOLD_SHEETS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
const foldRampMat = new THREE.MeshStandardMaterial({ color: 0x8a5a2e, roughness: 0.7 });
function planeTipMat(color: number) {
  let m = planeTips.get(color);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: 0.7, side: THREE.DoubleSide }); planeTips.set(color, m); }
  return m;
}
/** A paper plane (nose toward +x), its wing tips in `color`. */
function buildPlane(color: number, k = 1, paper: THREE.Material = planePaper): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(planeGeo.body, paper);
  body.castShadow = true;
  const tips = new THREE.Mesh(planeGeo.tips, planeTipMat(color));
  g.add(body, tips);
  g.scale.setScalar(k);
  return g;
}
const mortarGeo = {
  tube: new THREE.CylinderGeometry(0.105, 0.125, 0.4, 16),
  lip: new THREE.TorusGeometry(0.105, 0.03, 8, 18),
  hoop: new THREE.TorusGeometry(0.125, 0.018, 6, 18),
  ball: new THREE.SphereGeometry(0.085, 14, 10),
  flight: new THREE.SphereGeometry(0.17, 18, 12),
};
const cannonballMat = new THREE.MeshStandardMaterial({ color: 0x3b2f27, roughness: 0.55, metalness: 0.25 });
// « La Sauterelle » (iteration 41): two big spring legs folded along its hull, feelers and bulging eyes on its turret
const HOP_THIGH = 0.44, HOP_SHIN = 0.54;
const HOP_POSE = { rest: [2.48, 1.85], crouch: [2.78, 1.35], air: [2.05, 2.75] };
const hopperGeo = {
  thigh: new THREE.BoxGeometry(HOP_THIGH, 0.1, 0.075),
  shin: new THREE.BoxGeometry(HOP_SHIN, 0.055, 0.05),
  joint: new THREE.SphereGeometry(0.055, 10, 8),
  foot: new THREE.BoxGeometry(0.12, 0.035, 0.08),
  feeler: new THREE.CylinderGeometry(0.012, 0.016, 0.42, 6),
  tip: new THREE.SphereGeometry(0.03, 8, 6),
  eye: new THREE.SphereGeometry(0.065, 12, 10),
  pupil: new THREE.SphereGeometry(0.032, 8, 6),
};
// « Les bonshommes de neige » (iteration 53): two balls of snow, coal eyes and buttons, a carrot, a top hat, a red scarf, twig arms
// « Les réverbères » (iteration 62): the street lamp's parts, shared by every lamp
const lampGeo = {
  plinth: new RoundedBoxGeometry(0.72, 0.3, 0.72, 2, 0.05),
  foot: new THREE.CylinderGeometry(0.13, 0.17, 0.16, 12),
  post: new THREE.CylinderGeometry(0.045, 0.06, 1.05, 10),
  ring: new THREE.TorusGeometry(0.07, 0.018, 6, 14),
  globe: new THREE.SphereGeometry(0.17, 16, 12),
  cap: new THREE.ConeGeometry(0.15, 0.12, 12),
  knob: new THREE.SphereGeometry(0.03, 8, 6),
};
// « Les paratonnerres » (iteration 70): a lightning rod's parts, shared by every rod (on the street lamp's stone)
const rodGeo = {
  plinth: new RoundedBoxGeometry(0.66, 0.26, 0.66, 2, 0.05),
  foot: new THREE.CylinderGeometry(0.1, 0.15, 0.14, 10),
  post: new THREE.CylinderGeometry(0.03, 0.045, 1.45, 8),
  bar: new THREE.CylinderGeometry(0.018, 0.018, 0.42, 6),
  ball: new THREE.SphereGeometry(0.05, 10, 8),
  tip: new THREE.ConeGeometry(0.06, 0.26, 10),
  cable: new THREE.CylinderGeometry(0.012, 0.012, 1.2, 5),
  ring: new THREE.RingGeometry(ROD_REACH - 0.05, ROD_REACH, 64),
  shock: new THREE.RingGeometry(ROD_SHOCK - 0.04, ROD_SHOCK, 48),
};
const rodCopper = new THREE.MeshStandardMaterial({ color: 0xc8743a, roughness: 0.35, metalness: 0.8 });
// « Les toupies » (iteration 87): the turned wood of a spinning top, its painted rings (one material per colour, shared)
const topGeo: { body?: THREE.LatheGeometry; cap?: THREE.LatheGeometry; ring?: THREE.TorusGeometry; stem?: THREE.CylinderGeometry; knob?: THREE.SphereGeometry; stripe?: THREE.BoxGeometry } = {};
const topWood = new THREE.MeshStandardMaterial({ color: 0xe0b07a, roughness: 0.55, metalness: 0.02 });
const topPaints = new Map<number, THREE.MeshStandardMaterial>();
const topPaint = (c: number) => { let m = topPaints.get(c); if (!m) { m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: 0.05 }); topPaints.set(c, m); } return m; };

// « Le Lanceur » (iteration 88): a brass gear cradle on the turret holding a little top, a pull cord with a red T-handle,
// candy stripes across the deck
const launchGeo = {
  ring: new THREE.TorusGeometry(0.1, 0.022, 6, 18),
  tooth: new THREE.BoxGeometry(0.035, 0.03, 0.035),
  miniBody: new THREE.LatheGeometry([[0.001, 0], [0.03, 0.025], [0.08, 0.07], [0.115, 0.115], [0.12, 0.125]].map(([r, h]) => new THREE.Vector2(r, h)), 14),
  miniCap: new THREE.LatheGeometry([[0.12, 0.125], [0.11, 0.145], [0.07, 0.17], [0.001, 0.18]].map(([r, h]) => new THREE.Vector2(r, h)), 14),
  miniKnob: new THREE.SphereGeometry(0.03, 8, 6),
  cord: new THREE.CylinderGeometry(0.008, 0.008, 1, 5),
  tbar: new RoundedBoxGeometry(0.15, 0.035, 0.035, 2, 0.012),
  stripe: new THREE.BoxGeometry(0.055, 0.012, 0.6),
};
const launchBrassMat = new THREE.MeshStandardMaterial({ color: LAUNCH_BRASS, roughness: 0.3, metalness: 0.75 });
const launchHandleMat = new THREE.MeshStandardMaterial({ color: LAUNCH_HANDLE, roughness: 0.45 });
const launchCordMat = new THREE.MeshStandardMaterial({ color: 0xfbf3e0, roughness: 0.8 });
const launchStripeMat = new THREE.MeshStandardMaterial({ color: LAUNCH_STRIPE, roughness: 0.5 });
const spinGoldMat = new THREE.MeshStandardMaterial({ color: SPIN_GOLD, roughness: 0.3, metalness: 0.7 }); // « Le Grand Lanceur » (iteration 92)

// « Le Kangourou » (iteration 90): two tall ears on the turret (cream inside), two little black eyes, a long thick tail
// trailing from the back of the hull, a cream pouch on its nose and a boomerang waiting on the back deck
const rooGeo = {
  ear: new THREE.ConeGeometry(0.09, 0.42, 10),
  inner: new THREE.ConeGeometry(0.055, 0.32, 8),
  eye: new THREE.SphereGeometry(0.026, 8, 6),
  tail: new THREE.ConeGeometry(0.075, 0.56, 10),
  pouch: new THREE.SphereGeometry(0.15, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
};
const rooRedMat = new THREE.MeshStandardMaterial({ color: ROO_RED, roughness: 0.6 });
const rooCreamMat = new THREE.MeshStandardMaterial({ color: ROO_CREAM, roughness: 0.7 });
const rooNoseMat = new THREE.MeshStandardMaterial({ color: ROO_NOSE, roughness: 0.3 });

// « La Patineuse » (iteration 97): two silver skate blades under the treads (curled up at the toe), a knitted hat with a
// pompom on her turret, and a striped scarf round its foot, two tails flying behind
// « Le Bonhomme » (iteration 105): its scarf, carrot nose and little hat (the snowman disguise uses snowmanGeo)
const bhGeo = {
  scarf: new THREE.TorusGeometry(0.21, 0.05, 8, 22).rotateX(Math.PI / 2),
  tail: new THREE.BoxGeometry(0.26, 0.03, 0.085),
  nose: new THREE.ConeGeometry(0.04, 0.2, 10).rotateZ(-Math.PI / 2),
  brim: new THREE.CylinderGeometry(0.13, 0.13, 0.025, 18),
  crown: new THREE.CylinderGeometry(0.085, 0.09, 0.15, 16),
};
const bhScarfMat = new THREE.MeshStandardMaterial({ color: BH_SCARF, roughness: 0.75 });
// « Le Farceur » (iteration 108): a collar of red and yellow points round its turret, a two-horned jester's cap with a
// golden bell at each tip, yellow harlequin diamonds on its hull; and the jack-in-the-box of its surprise boxes
const jestGeo = {
  point: new THREE.ConeGeometry(0.05, 0.16, 8).rotateZ(-Math.PI / 2).translate(0.08, 0, 0),
  horn: new THREE.ConeGeometry(0.075, 0.34, 10).translate(0, 0.17, 0),
  bell: new THREE.SphereGeometry(0.045, 10, 8),
  diamond: new THREE.BoxGeometry(0.11, 0.012, 0.11).rotateY(Math.PI / 4),
  spring: new THREE.TorusGeometry(0.07, 0.014, 6, 16).rotateX(Math.PI / 2),
  head: new THREE.SphereGeometry(0.13, 16, 12),
  nose: new THREE.SphereGeometry(0.035, 8, 6),
  eye: new THREE.SphereGeometry(0.02, 6, 5),
  hat: new THREE.ConeGeometry(0.1, 0.2, 10),
};
const jestRedMat = new THREE.MeshStandardMaterial({ color: JESTER_RED, roughness: 0.5 });
const jestGoldMat = new THREE.MeshStandardMaterial({ color: JESTER_GOLD, roughness: 0.4, metalness: 0.25 });
const jestBellMat = new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.25, metalness: 0.7 });
const jestSpringMat = new THREE.MeshStandardMaterial({ color: 0xc9ced6, roughness: 0.3, metalness: 0.8 });
const jestFaceMat = new THREE.MeshStandardMaterial({ color: 0xfbeedb, roughness: 0.6 });
const jestInkMat = new THREE.MeshStandardMaterial({ color: 0x1e1a26, roughness: 0.6 });
// « Le Clairon » (iteration 111): a red shako with a black peak, a golden band and a white plume; a brass bugle slung by
// its gun (a coiled tube and a flared bell); golden epaulettes of braid on its hull
const bugleGeo = {
  shako: new THREE.CylinderGeometry(0.115, 0.1, 0.17, 18),
  band: new THREE.CylinderGeometry(0.104, 0.104, 0.03, 18),
  peak: new THREE.CylinderGeometry(0.11, 0.11, 0.012, 18, 1, false, -Math.PI / 2, Math.PI),
  plume: new THREE.SphereGeometry(0.055, 12, 10),
  pompom: new THREE.SphereGeometry(0.03, 8, 6),
  tube: new THREE.CylinderGeometry(0.016, 0.016, 0.3, 8).rotateZ(Math.PI / 2),
  loop: new THREE.TorusGeometry(0.05, 0.013, 6, 18),
  bell: new THREE.CylinderGeometry(0.07, 0.016, 0.12, 14, 1, true).rotateZ(-Math.PI / 2),
  braid: new THREE.BoxGeometry(0.24, 0.02, 0.05),
  fringe: new THREE.CylinderGeometry(0.008, 0.008, 0.07, 5),
};
const bugleRedMat = new THREE.MeshStandardMaterial({ color: BUGLER_RED, roughness: 0.5 });
const bugleBrassMat = new THREE.MeshStandardMaterial({ color: BUGLER_BRASS, roughness: 0.22, metalness: 0.85, side: THREE.DoubleSide });
const bugleInkMat = new THREE.MeshStandardMaterial({ color: 0x15161c, roughness: 0.35, metalness: 0.2, side: THREE.DoubleSide });
const bugleWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf6f3ea, roughness: 0.85 });
/** A golden note on a dark round badge, for the tanks under the Clairon's charge. */
let chargeTex: THREE.CanvasTexture | undefined;
function chargeNoteTexture() {
  if (chargeTex) return chargeTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = 'rgba(40,24,10,0.78)';
  g.beginPath(); g.arc(32, 32, 29, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#e8b830'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#ffd34d';
  g.font = 'bold 40px serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('\u266B', 31, 35);
  chargeTex = new THREE.CanvasTexture(c);
  chargeTex.colorSpace = THREE.SRGBColorSpace;
  return chargeTex;
}
const bhCarrotMat = new THREE.MeshStandardMaterial({ color: BH_CARROT, roughness: 0.55 });
const skateGeo = {
  blade: new THREE.BoxGeometry(0.98, 0.05, 0.035),
  toe: new THREE.TorusGeometry(0.075, 0.018, 6, 10, Math.PI * 0.9),
  beanie: new THREE.SphereGeometry(0.15, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2),
  brim: new THREE.TorusGeometry(0.145, 0.035, 8, 18),
  pompom: new THREE.IcosahedronGeometry(0.07, 1),
  wrap: new THREE.TorusGeometry(0.22, 0.045, 8, 20),
  strip: new THREE.BoxGeometry(0.1, 0.022, 0.085),
};
const skateSilverMat = new THREE.MeshStandardMaterial({ color: SKATE_SILVER, roughness: 0.15, metalness: 0.85 });
const skateCreamMat = new THREE.MeshStandardMaterial({ color: SKATE_CREAM, roughness: 0.9 });
const skatePinkMat = new THREE.MeshStandardMaterial({ color: SKATE_PINK, roughness: 0.85 });

// « La Piñata » (iteration 100): three rings of paper fringes round the hull (one instanced mesh each), a striped party
// hat with a pompom on the turret and a little string loop on top; its sweets are wrapped balls of colour
const pinGeo = {
  strip: new THREE.BoxGeometry(0.07, 0.12, 0.014),
  hat: new THREE.ConeGeometry(0.13, 0.3, 18),
  band: new THREE.TorusGeometry(0.085, 0.014, 6, 18),
  pompom: new THREE.SphereGeometry(0.05, 10, 8),
  loop: new THREE.TorusGeometry(0.045, 0.008, 6, 14),
  sweet: new THREE.SphereGeometry(0.085, 12, 8),
  wrap: new THREE.ConeGeometry(0.065, 0.09, 8),
};
const pinFringeMats = PIN_FRINGES.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, side: THREE.DoubleSide }));
const pinHatMat = new THREE.MeshStandardMaterial({ color: PIN_HAT, roughness: 0.8 });
const pinGoldMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, roughness: 0.7 });
const pinStringMat = new THREE.MeshStandardMaterial({ color: 0xf4e6c8, roughness: 0.9 });
// « La Grande Piñata » (iteration 102): a star piñata of papier-mâché: a round pink heart ringed with paper fringes, six
// striped cones of paper around it with a golden tassel and streamers at each tip, hung from a long rope
const gpGeo = {
  heart: new THREE.SphereGeometry(0.42, 22, 14),
  band: new THREE.TorusGeometry(0.42, 0.035, 6, 28),
  cone: new THREE.ConeGeometry(0.15, 0.5, 14),
  stripe: new THREE.TorusGeometry(0.1, 0.022, 6, 14),
  tassel: new THREE.SphereGeometry(0.055, 10, 8),
  streamer: new THREE.BoxGeometry(0.03, 0.2, 0.012),
  knot: new THREE.TorusGeometry(0.07, 0.022, 6, 14),
  rope: new THREE.CylinderGeometry(0.018, 0.018, 1, 6),
};
/** How much bigger than its geometry the star is drawn (its heart then fills its hit circle, its cones reach past it). */
const GP_LOOK = 1.2;
const gpHeartMat = new THREE.MeshStandardMaterial({ color: GP_PINK, roughness: 0.9 });
const gpConeMats = GP_CONES.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
const gpGoldMat = new THREE.MeshStandardMaterial({ color: GP_GOLD, roughness: 0.5, metalness: 0.3 });
const gpWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfff6e8, roughness: 0.9 });
const gpRopeMat = new THREE.MeshStandardMaterial({ color: 0xe8d6a2, roughness: 0.95 });
const pinSweetMats = PIN_SWEETS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, emissive: c, emissiveIntensity: 0.25 }));
/** One ring of fringes round the hull's rim, at height y: thin paper strips side by side, each a little askew. */
function pinFringeRing(y: number, mat: THREE.Material, seed: number): THREE.InstancedMesh {
  const hx = 0.45, hz = 0.4, step = 0.075; // just outside the hull and its treads
  const spots: [number, number, number][] = []; // x, z, turn about the vertical (the strip faces out)
  for (let x = -hx; x <= hx + 1e-6; x += step) { spots.push([x, hz, 0]); spots.push([x, -hz, Math.PI]); }
  for (let z = -hz + step; z < hz - 1e-6; z += step) { spots.push([hx, z, Math.PI / 2]); spots.push([-hx, z, -Math.PI / 2]); }
  const mesh = new THREE.InstancedMesh(pinGeo.strip, mat, spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  spots.forEach(([x, z, a], i) => {
    const r = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
    const j = r - Math.floor(r); // a steady little randomness per strip
    e.set(-(0.55 + j * 0.3), a, (j - 0.5) * 0.35, 'YXZ'); // flared out like a skirt (seen from above, the paper shows)
    q.setFromEuler(e);
    p.set(x, y - j * 0.02, z);
    s.set(1, 0.85 + j * 0.3, 1);
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
  });
  mesh.castShadow = true;
  return mesh;
}

// « Le Hérisson » (iteration 99): a crown of dark wooden spines with cream tips round its hull and over the back of its
// turret, a little black snout and two beady eyes at the front; rolled up, a spiny ball
const hogGeo = {
  spine: new THREE.ConeGeometry(0.05, 0.24, 6),
  tip: new THREE.ConeGeometry(0.022, 0.07, 6),
  snout: new THREE.SphereGeometry(0.055, 10, 8),
  eye: new THREE.SphereGeometry(0.03, 8, 6),
  ball: new THREE.SphereGeometry(0.34, 20, 14),
};
const hogSpineMat = new THREE.MeshStandardMaterial({ color: HOG_SPINE, roughness: 0.75 });
const hogTipMat = new THREE.MeshStandardMaterial({ color: HOG_TIP, roughness: 0.6 });
const hogSnoutMat = new THREE.MeshStandardMaterial({ color: HOG_SNOUT, roughness: 0.25, metalness: 0.1 });
const hogBallMat = new THREE.MeshStandardMaterial({ color: HOG_BISCUIT, roughness: 0.6 });
/** One spine standing at (x, y, z) of its parent, pointing along (dx, dy, dz). */
function hogSpine(x: number, y: number, z: number, dx: number, dy: number, dz: number, len = 1): THREE.Group {
  const g = new THREE.Group();
  const sp = new THREE.Mesh(hogGeo.spine, hogSpineMat);
  sp.position.y = 0.12;
  const tip = new THREE.Mesh(hogGeo.tip, hogTipMat);
  tip.position.y = 0.255;
  g.add(sp, tip);
  g.position.set(x, y, z);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz).normalize());
  g.scale.setScalar(len);
  return g;
}

// « Le Scarabée » (iteration 94): a shiny dark wing case in two halves on the back of the hull, two curved mandibles at the
// front, two antennae with little balls on the turret; under the table, a bump of sand
const scarabGeo = {
  wing: new THREE.SphereGeometry(0.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  jaw: new THREE.TorusGeometry(0.15, 0.032, 6, 12, Math.PI * 0.75),
  feeler: new THREE.CylinderGeometry(0.012, 0.016, 0.34, 5),
  tip: new THREE.SphereGeometry(0.035, 8, 6),
  hump: new THREE.SphereGeometry(0.46, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2),
  grain: new THREE.DodecahedronGeometry(0.07, 0),
};
const scarabCaseMat = new THREE.MeshStandardMaterial({ color: SCARAB_CASE, roughness: 0.15, metalness: 0.45 });
const scarabHornMat = new THREE.MeshStandardMaterial({ color: SCARAB_HORN, roughness: 0.35 });
const sandHumpMat = new THREE.MeshStandardMaterial({ color: 0xdcbc7c, roughness: 1, flatShading: true });
const sandGrainMat = new THREE.MeshStandardMaterial({ color: 0xc49a55, roughness: 1, flatShading: true });

// « Les haies » (iteration 85): a box hedge cut square, a rounded block of dark leaves crowned with a few leafy puffs.
// Around your own tank (and your teammates') it turns see-through, so you always see where you are in it.
const HEDGE_H = 0.74, HEDGE_STUMP = 0.26;
const hedgeGeo = new RoundedBoxGeometry(0.98, HEDGE_H, 0.98, 2, 0.14);
const hedgePuffGeo = new THREE.IcosahedronGeometry(0.24, 0);
const hedgeTones = [0x2f6b34, 0x3a7d3c, 0x47894a, 0x35723a];
const hedgeSolid = hedgeTones.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, flatShading: true }));
const hedgeGlass = hedgeTones.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, flatShading: true, transparent: true, opacity: 0.32, depthWrite: false }));
const hedgeTwigMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 });

// « Les tonneaux » (iteration 118): a toy powder keg, its bulging staves of honey wood, two brass hoops, a red band round
// its belly with a little white star, a dark lid and a short fuse sticking out of it
const KEG_H = 0.72;
/**
 * « Les tremplins » (iteration 125): a ramp seen from above, painted on its wooden hump: honey wood with its grain, a red
 * rim, and four yellow chevrons pointing out from the middle (a shell leaps off whichever way it comes).
 */
function rampTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d9a35a';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(120,70,30,0.28)';
  g.lineWidth = 2;
  for (let k = 0; k < 9; k++) { g.beginPath(); g.ellipse(64, 64, 8 + k * 7, 5 + k * 6.5, 0.3, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = '#d8443a';
  g.beginPath(); g.arc(64, 64, 64, 0, Math.PI * 2); g.arc(64, 64, 54, 0, Math.PI * 2, true); g.fill();
  g.fillStyle = '#ffd04a';
  g.strokeStyle = '#7a4a22';
  g.lineWidth = 2.5;
  g.lineJoin = 'round';
  for (let a = 0; a < 4; a++) {
    g.save();
    g.translate(64, 64);
    g.rotate((a * Math.PI) / 2 + Math.PI / 4);
    g.beginPath(); g.moveTo(14, -13); g.lineTo(44, 0); g.lineTo(14, 13); g.lineTo(22, 0); g.closePath();
    g.fill(); g.stroke();
    g.restore();
  }
  g.fillStyle = '#7a4a22';
  g.beginPath(); g.arc(64, 64, 6, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
/** The hump: a low cap of a sphere, its texture laid flat from above (planar UVs), and a dark wooden lip round its foot. */
const rampGeo = (() => {
  const R = 0.46, H0 = 0.13, r = (R * R + H0 * H0) / (2 * H0), th = Math.asin(R / r);
  const cap = new THREE.SphereGeometry(r, 28, 6, 0, Math.PI * 2, 0, th);
  cap.translate(0, H0 - r, 0);
  const pos = cap.attributes.position, uv = cap.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * R) + 0.5, 0.5 - pos.getZ(i) / (2 * R));
  const lip = new THREE.TorusGeometry(R, 0.03, 6, 28);
  lip.rotateX(Math.PI / 2);
  return { cap, lip };
})();
let rampMats: { top: THREE.MeshStandardMaterial; lip: THREE.MeshStandardMaterial; mark: THREE.MeshBasicMaterial } | undefined;
const rampMat = () => (rampMats ??= {
  top: new THREE.MeshStandardMaterial({ map: rampTexture(), roughness: 0.62 }),
  lip: new THREE.MeshStandardMaterial({ color: 0x8a5a2e, roughness: 0.8 }),
  mark: new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }),
});

const kegGeo = (() => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push(new THREE.Vector2(0.3 + 0.07 * Math.sin(Math.PI * u), u * KEG_H)); }
  return new THREE.LatheGeometry(pts, 14);
})();
const kegLidGeo = new THREE.CircleGeometry(0.3, 14);
const kegHoopGeo = new THREE.TorusGeometry(0.335, 0.025, 5, 18);
const kegBandGeo = new THREE.CylinderGeometry(0.375, 0.375, 0.13, 18, 1, true);
const kegFuseGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.2, 5);
const kegStarGeo = new THREE.CircleGeometry(0.06, 5);
const kegStaveGeo = new THREE.BoxGeometry(0.12, 0.6, 0.035);
const kegWoodMat = new THREE.MeshStandardMaterial({ color: 0xcf8f4c, roughness: 0.85, flatShading: true });
const kegLidMat = new THREE.MeshStandardMaterial({ color: 0xe0ac6c, roughness: 0.85 });
const kegRingGeo = new THREE.RingGeometry(0.17, 0.25, 18);
const kegHoopMat = new THREE.MeshStandardMaterial({ color: 0xd2a640, roughness: 0.4, metalness: 0.6 });
const kegBandMat = new THREE.MeshStandardMaterial({ color: 0xd8443a, roughness: 0.7, side: THREE.DoubleSide });
const kegFuseMat = new THREE.MeshStandardMaterial({ color: 0x3a2f28, roughness: 0.9 });
const kegStarMat = new THREE.MeshBasicMaterial({ color: 0xfff3dc });

// « Les dominos » (iteration 79): a giant domino, an ivory slab standing on its edge, its two faces painted with a dark
// middle line, a brass pin and two rows of pips (random per cell, the faces cached by their pair of numbers)
const DOMINO_H = 1.0, DOMINO_T = 0.3, DOMINO_W = 0.84;
const dominoIvory = new THREE.MeshStandardMaterial({ color: 0xf2ead4, roughness: 0.45 });
// its wooden stand, the size of the whole cell: it shows where the domino stops tanks and shells, and stays when it falls
const dominoBaseGeo = new THREE.BoxGeometry(0.94, 0.05, 0.94);
const dominoBaseMat = new THREE.MeshStandardMaterial({ color: 0xa87a4c, roughness: 0.8 });
const dominoFaces = new Map<string, THREE.MeshStandardMaterial>();
function dominoFace(a: number, b: number): THREE.MeshStandardMaterial {
  const key = `${a}-${b}`;
  let m = dominoFaces.get(key);
  if (m) return m;
  const cv = document.createElement('canvas');
  cv.width = 64; cv.height = 128;
  const g = cv.getContext('2d')!;
  g.fillStyle = '#f2ead4'; g.fillRect(0, 0, 64, 128);
  g.strokeStyle = 'rgba(120,95,60,0.35)'; g.lineWidth = 3; g.strokeRect(3, 3, 58, 122);
  g.fillStyle = '#2a2620'; g.fillRect(8, 62, 48, 4);
  const spots: Record<number, [number, number][]> = {
    0: [], 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
  };
  for (const [n, cy] of [[a, 32], [b, 96]] as const) for (const [dx, dy] of spots[n]) { g.beginPath(); g.arc(32 + dx * 15, cy + dy * 15, 6, 0, 7); g.fill(); }
  g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(32, 64, 4.5, 0, 7); g.fill();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 });
  dominoFaces.set(key, m);
  return m;
}

// « Le phare » (iteration 73): a lighthouse's parts, shared by every lighthouse: a rock, a tower in red and white rings,
// a gallery, the glass lantern and its red cap
const BEACON_TOP = 1.95; // height of the lamp inside the lantern
const beaconGeo = {
  rock: new THREE.DodecahedronGeometry(0.5, 0),
  ring: (k: number) => new THREE.CylinderGeometry(0.31 - (k + 1) * 0.022, 0.31 - k * 0.022, 0.34, 20),
  gallery: new THREE.CylinderGeometry(0.3, 0.3, 0.05, 20),
  rail: new THREE.TorusGeometry(0.28, 0.015, 5, 24),
  lantern: new THREE.CylinderGeometry(0.15, 0.15, 0.24, 14),
  cap: new THREE.ConeGeometry(0.2, 0.18, 14),
  knob: new THREE.SphereGeometry(0.04, 8, 6),
  lens: new THREE.BoxGeometry(0.08, 0.14, 0.2),
  door: new THREE.BoxGeometry(0.02, 0.2, 0.12),
};
const beaconRock = new THREE.MeshStandardMaterial({ color: 0x8c8a86, roughness: 0.95, flatShading: true });
const beaconWhite = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.6 });
const beaconRed = new THREE.MeshStandardMaterial({ color: 0xd2373a, roughness: 0.55 });
const beaconDark = new THREE.MeshStandardMaterial({ color: 0x2c2f38, roughness: 0.5, metalness: 0.5 });
/** The floor fan's material: vertex colours with their alpha, cut at the frame of the table. */
const beaconFanMat = () => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: { uAmt: { value: 0.3 } },
  vertexShader: `
    attribute vec4 color;
    varying vec4 vC;
    varying vec2 vW;
    void main() {
      vC = color;
      vec4 w = modelMatrix * vec4(position, 1.0);
      vW = w.xz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: `
    uniform float uAmt;
    varying vec4 vC;
    varying vec2 vW;
    void main() {
      if (vW.x < 0.0 || vW.y < 0.0 || vW.x > ${W}.0 || vW.y > ${H}.0) discard;
      gl_FragColor = vec4(vC.rgb * vC.a * uAmt, 1.0);
    }`,
});
/** The floor fan of a beam (along +x, from the hub to the reach), its alpha fading out with distance. */
function beaconFanGeo(): THREE.BufferGeometry {
  const n = 12, pos: number[] = [], col: number[] = [], idx: number[] = [];
  for (let i = 0; i <= n; i++) {
    const a = -BEACON_HALF + (i / n) * BEACON_HALF * 2;
    pos.push(Math.cos(a) * BEACON_HUB, 0, Math.sin(a) * BEACON_HUB, Math.cos(a) * BEACON_REACH, 0, Math.sin(a) * BEACON_REACH);
    const edge = 1 - Math.abs(i / n - 0.5) * 2; // brighter in the middle of the beam
    const e = 0.45 + 0.55 * Math.sqrt(edge);
    col.push(1, 0.95, 0.75, 0.9 * e, 1, 0.95, 0.75, 0.05 * e);
    if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(idx);
  return g;
}
/** The shaft of light in the air, from the lantern down to the far end of the beam (a cone, brighter near the lamp). */
function beaconShaftGeo(): THREE.BufferGeometry {
  const len = Math.hypot(BEACON_REACH, BEACON_TOP);
  const g = new THREE.ConeGeometry(Math.tan(BEACON_HALF) * len, len, 20, 1, true);
  g.translate(0, -len / 2, 0); // apex at the origin, opening down −y
  g.rotateZ(Math.PI / 2 + Math.atan2(BEACON_TOP, BEACON_REACH)); // pointing along +x, down to the floor at the reach
  return g;
}
const beaconShaftMat = () => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
  uniforms: { uAmt: { value: 0.1 } },
  vertexShader: `
    varying float vD;
    varying vec2 vW;
    void main() {
      vD = length(position) / ${(Math.hypot(BEACON_REACH, BEACON_TOP) / Math.cos(BEACON_HALF)).toFixed(3)};
      vec4 w = modelMatrix * vec4(position, 1.0);
      vW = w.xz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: `
    uniform float uAmt;
    varying float vD;
    varying vec2 vW;
    void main() {
      if (vW.x < 0.0 || vW.y < 0.0 || vW.x > ${W}.0 || vW.y > ${H}.0) discard; // the light stops at the frame of the table
      float k = pow(1.0 - clamp(vD, 0.0, 1.0), 1.6);
      gl_FragColor = vec4(vec3(1.0, 0.93, 0.7) * uAmt * k, 1.0);
    }`,
});
// « Les champignons » (iteration 69): a pinball bumper's parts, shared by every bumper (the body's radius matches BUMPER_R)
const bumperGeo = {
  skirt: new THREE.CylinderGeometry(0.47, 0.48, 0.05, 28),
  body: new THREE.CylinderGeometry(0.36, 0.37, 0.3, 28),
  rubber: new THREE.TorusGeometry(0.37, 0.035, 8, 32),
  rim: new THREE.TorusGeometry(0.33, 0.03, 8, 28),
  cap: new THREE.SphereGeometry(0.3, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  star: new THREE.CircleGeometry(0.09, 5),
};
const bumperSkirt = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.45 });
const bumperBody = new THREE.MeshStandardMaterial({ color: 0xd8343a, roughness: 0.35 });
const bumperRubber = new THREE.MeshStandardMaterial({ color: 0x2a2a30, roughness: 0.8 });
const bumperGold = new THREE.MeshStandardMaterial({ color: 0xffcf4a, roughness: 0.3, metalness: 0.5 });
// « Les moulins » (iteration 63): the windmill's parts, shared by every mill (sails at SAIL_Y, flat, above the tanks)
const SAIL_Y = 0.78;
const millGeo = {
  tower: new THREE.CylinderGeometry(0.34, 0.45, 0.78, 18),
  band: new THREE.CylinderGeometry(0.355, 0.355, 0.05, 18),
  roof: new THREE.ConeGeometry(0.43, 0.5, 18),
  door: new THREE.BoxGeometry(0.15, 0.24, 0.05),
  window: new THREE.BoxGeometry(0.09, 0.09, 0.04),
  hub: new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12),
  spar: new THREE.BoxGeometry(MILL_R - 0.25, 0.035, 0.045),
  cloth: new THREE.BoxGeometry(MILL_R - 0.55, 0.012, MILL_HALF * 2),
  ring: new THREE.RingGeometry(MILL_R - 0.03, MILL_R + 0.01, 72),
};
// « Le Grand Moulin » (iteration 65): its stone tower (the turret, in the hull's units) and its giant sails (in tiles)
const GRAND_SAIL_Y = 1.22;
const grandGeo = {
  tower: new THREE.CylinderGeometry(0.19, 0.24, 0.36, 18),
  band: new THREE.CylinderGeometry(0.2, 0.2, 0.03, 18),
  roof: new THREE.ConeGeometry(0.25, 0.24, 18),
  door: new THREE.BoxGeometry(0.03, 0.12, 0.08),
  hub: new THREE.CylinderGeometry(0.2, 0.2, 0.1, 14),
  spar: new THREE.BoxGeometry(GRAND_MILL_R - 0.15, 0.05, 0.07),
  cloth: new THREE.BoxGeometry(GRAND_MILL_R - GRAND_MILL_HUB - 0.12, 0.016, 0.46),
  ring: new THREE.RingGeometry(GRAND_MILL_R - 0.04, GRAND_MILL_R + 0.02, 96),
};
// « Le siège » (iteration 76): a wooden toy fort, in tank-local units (the hull is scaled up to FORT_R)
const fortGeo = {
  rock: new RoundedBoxGeometry(0.72, 0.05, 0.72, 2, 0.022),
  wall: new THREE.BoxGeometry(0.5, 0.14, 0.5),
  merlon: new THREE.BoxGeometry(0.055, 0.05, 0.055),
  tower: new THREE.CylinderGeometry(0.078, 0.088, 0.25, 12),
  roof: new THREE.ConeGeometry(0.1, 0.21, 12),
  keep: new THREE.BoxGeometry(0.2, 0.15, 0.2),
  keepRoof: new THREE.ConeGeometry(0.16, 0.13, 4),
  door: new THREE.BoxGeometry(0.02, 0.09, 0.09),
  pole: new THREE.CylinderGeometry(0.007, 0.007, 0.2, 6),
  flag: new THREE.BoxGeometry(0.11, 0.06, 0.006).translate(0.055, 0, 0),
};
const fortWood = new THREE.MeshStandardMaterial({ color: 0xd9ae72, roughness: 0.8 });
const fortDark = new THREE.MeshStandardMaterial({ color: 0x8c6239, roughness: 0.85 });
const fortStone = new THREE.MeshStandardMaterial({ color: 0x9a948a, roughness: 0.95 });
const fortRoof = new THREE.MeshStandardMaterial({ color: 0xd2483c, roughness: 0.6 });
const fortFlag = new THREE.MeshStandardMaterial({ color: 0xffb43d, roughness: 0.6, side: THREE.DoubleSide });
// « Les renforts » (iteration 78): a wooden turret on its stone footing (tank-local units, scaled up to its radius), its
// building site (a chalk ring and the planks still missing), and the planks the fallen enemies leave on the table
const turretGeo = {
  foot: new RoundedBoxGeometry(0.66, 0.06, 0.66, 2, 0.025),
  tower: new THREE.CylinderGeometry(0.25, 0.29, 0.3, 8),
  band: new THREE.CylinderGeometry(0.265, 0.27, 0.07, 8),
  merlon: new THREE.BoxGeometry(0.07, 0.06, 0.07),
  drum: new THREE.CylinderGeometry(0.15, 0.16, 0.09, 10),
};
const plankGeo = new RoundedBoxGeometry(0.46, 0.05, 0.13, 1, 0.015);
const siteGeo = {
  ring: new THREE.RingGeometry(0.5, 0.56, 40),
  stake: new THREE.CylinderGeometry(0.018, 0.018, 0.34, 6),
  pennant: new THREE.BoxGeometry(0.12, 0.07, 0.006).translate(0.06, 0, 0),
};
const turretWood = new THREE.MeshStandardMaterial({ color: 0xa8743f, roughness: 0.8 });
const turretPennant = new THREE.MeshStandardMaterial({ color: 0xffb43d, roughness: 0.6, side: THREE.DoubleSide });
const plankMat = new THREE.MeshStandardMaterial({ color: 0xdcae6e, roughness: 0.8 });
const plankGhostMat = new THREE.MeshBasicMaterial({ color: 0xfff1d6, transparent: true, opacity: 0.22, depthWrite: false });
const siteRingMat = new THREE.MeshBasicMaterial({ color: 0xffb43d, transparent: true, opacity: 0.55, depthWrite: false });
const plankHaloMat = new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.35, depthWrite: false });
const millWall = new THREE.MeshStandardMaterial({ color: 0xe6dac0, roughness: 0.92 });
const millRoof = new THREE.MeshStandardMaterial({ color: 0xb8473a, roughness: 0.7 });
const millWood = new THREE.MeshStandardMaterial({ color: 0x7a5232, roughness: 0.8 });
let millClothMat: THREE.MeshStandardMaterial | undefined;
/** The canvas of the sails: cream cloth on a wooden lattice (drawn once). */
function millCloth(): THREE.MeshStandardMaterial {
  if (millClothMat) return millClothMat;
  const cv = document.createElement('canvas');
  cv.width = 128; cv.height = 32;
  const g = cv.getContext('2d')!;
  g.fillStyle = '#f2e6c6'; g.fillRect(0, 0, 128, 32);
  g.fillStyle = '#d2483c'; // a toy's checkered sails: they show up on the cream of the table
  for (let x = 0; x < 8; x++) for (let y = 0; y < 2; y++) if ((x + y) % 2) g.fillRect(x * 16, y * 16, 16, 16);
  g.strokeStyle = '#6e4628'; g.lineWidth = 3;
  g.strokeRect(1.5, 1.5, 125, 29);
  g.lineWidth = 2;
  for (let x = 16; x < 128; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 32); g.stroke(); }
  g.beginPath(); g.moveTo(0, 16); g.lineTo(128, 16); g.stroke();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  millClothMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
  return millClothMat;
}
const lampStone = new THREE.MeshStandardMaterial({ color: 0x9a948a, roughness: 0.9 });
const lampIron = new THREE.MeshStandardMaterial({ color: 0x2c2f38, roughness: 0.45, metalness: 0.6 });
const snowmanGeo = {
  body: new THREE.SphereGeometry(0.36, 22, 16),
  head: new THREE.SphereGeometry(0.235, 20, 14),
  coal: new THREE.SphereGeometry(0.032, 8, 6),
  nose: new THREE.ConeGeometry(0.045, 0.2, 10).rotateZ(-Math.PI / 2),
  brim: new THREE.CylinderGeometry(0.2, 0.2, 0.03, 20),
  crown: new THREE.CylinderGeometry(0.13, 0.14, 0.22, 18),
  band: new THREE.CylinderGeometry(0.143, 0.143, 0.045, 18),
  scarf: new THREE.TorusGeometry(0.2, 0.055, 8, 22).rotateX(Math.PI / 2),
  tail: new THREE.BoxGeometry(0.09, 0.2, 0.035),
  twig: new THREE.CylinderGeometry(0.016, 0.022, 0.36, 6).rotateZ(Math.PI / 2),
};
const snowMat = new THREE.MeshStandardMaterial({ color: 0xf6f9fd, roughness: 0.85, emissive: 0x4a5a70, emissiveIntensity: 0.12 });
const coalMat = new THREE.MeshStandardMaterial({ color: 0x1d1d22, roughness: 0.5 });
const carrotMat = new THREE.MeshStandardMaterial({ color: 0xff8a2a, roughness: 0.55 });
const hatMat = new THREE.MeshStandardMaterial({ color: 0x23242c, roughness: 0.45 });
const scarfMat = new THREE.MeshStandardMaterial({ color: 0xe2453c, roughness: 0.7 });
const twigMat = new THREE.MeshStandardMaterial({ color: 0x6b4526, roughness: 0.9 });
// « Le Grand Bonhomme » (iteration 107): three balls of snow stacked up (radius, height of the middle), a face and a top hat
// that ride on the top one, a long red scarf, two twig arms with little twig fingers; its snowballs and its fallen balls
const GB_STACK: [number, number][] = [[0.52, 0.47], [0.38, 1.18], [0.28, 1.68]];
/** How much bigger than GB_STACK the snowman is drawn. */
const GB_LOOK = 1.18;
const gbGeo = {
  ball: new THREE.SphereGeometry(1, 26, 18),
  eye: new THREE.SphereGeometry(0.035, 8, 6),
  nose: new THREE.ConeGeometry(0.055, 0.28, 10).rotateZ(-Math.PI / 2),
  brim: new THREE.CylinderGeometry(0.27, 0.27, 0.035, 22),
  crown: new THREE.CylinderGeometry(0.17, 0.18, 0.3, 20),
  band: new THREE.CylinderGeometry(0.185, 0.185, 0.06, 20),
  button: new THREE.SphereGeometry(0.045, 8, 6),
  scarf: new THREE.TorusGeometry(0.3, 0.075, 8, 24).rotateX(Math.PI / 2),
  tail: new THREE.BoxGeometry(0.12, 0.42, 0.05),
  arm: new THREE.CylinderGeometry(0.022, 0.032, 0.62, 6).rotateZ(Math.PI / 2),
  finger: new THREE.CylinderGeometry(0.012, 0.016, 0.16, 5).rotateZ(Math.PI / 2),
  snowball: new THREE.SphereGeometry(0.11, 12, 9),
};
const gbScarfMat = new THREE.MeshStandardMaterial({ color: GB_SCARF, roughness: 0.75 });
// « Le Traîneau » (iteration 115): a red wooden sleigh with gold trim on two curled runners, a bulging sack of presents,
// two wooden reindeer in harness with antlers and a bell on the collar (in hull units, before the boss scale)
const slGeo = {
  runner: new THREE.BoxGeometry(0.84, 0.03, 0.035),
  curl: new THREE.TorusGeometry(0.09, 0.016, 6, 14, Math.PI * 1.2),
  strut: new THREE.BoxGeometry(0.03, 0.1, 0.03),
  body: new THREE.BoxGeometry(0.6, 0.2, 0.5),
  back: new THREE.BoxGeometry(0.1, 0.34, 0.52),
  nose: new THREE.CylinderGeometry(0.1, 0.1, 0.5, 14, 1, false, 0, Math.PI),
  trim: new THREE.BoxGeometry(0.62, 0.03, 0.03),
  trimSide: new THREE.BoxGeometry(0.03, 0.03, 0.52),
  sack: new THREE.SphereGeometry(0.2, 16, 12),
  knot: new THREE.ConeGeometry(0.06, 0.12, 10),
  present: new THREE.BoxGeometry(0.1, 0.1, 0.1),
  shaft: new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6).rotateZ(Math.PI / 2),
  barrel: new THREE.CylinderGeometry(0.035, 0.045, 0.3, 10).rotateZ(Math.PI / 2),
  deerBody: new THREE.CapsuleGeometry(0.06, 0.16, 4, 10).rotateZ(Math.PI / 2),
  leg: new THREE.CylinderGeometry(0.014, 0.012, 0.15, 6).translate(0, -0.075, 0),
  neck: new THREE.CylinderGeometry(0.03, 0.04, 0.13, 8),
  head: new THREE.BoxGeometry(0.1, 0.06, 0.06),
  antler: new THREE.CylinderGeometry(0.007, 0.01, 0.11, 5).translate(0, 0.055, 0),
  tine: new THREE.CylinderGeometry(0.005, 0.007, 0.05, 4).translate(0, 0.025, 0),
  tail: new THREE.SphereGeometry(0.025, 8, 6),
  bell: new THREE.SphereGeometry(0.022, 10, 8),
  collar: new THREE.TorusGeometry(0.04, 0.01, 6, 14),
};
const slRedMat = new THREE.MeshStandardMaterial({ color: SL_RED, roughness: 0.4, metalness: 0.05 });
const slGoldMat = new THREE.MeshStandardMaterial({ color: SL_GOLD, roughness: 0.3, metalness: 0.6, emissive: 0x3a2a05, emissiveIntensity: 0.3 });
const slDeerMat = new THREE.MeshStandardMaterial({ color: SL_DEER, roughness: 0.75 });
const slSackMat = new THREE.MeshStandardMaterial({ color: SL_SACK, roughness: 0.95 });
const slDarkMat = new THREE.MeshStandardMaterial({ color: 0x4a2f1c, roughness: 0.85 });
const slTailMat = new THREE.MeshStandardMaterial({ color: 0xf3ead8, roughness: 0.9 });
const slPresentMats = [0x2ec4b6, 0xffd23f, 0xff6fae, 0x7bd389].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55 }));
// « Le Coucou » (iteration 124): an upright cuckoo clock of dark walnut that always faces the camera, a gable roof, a round
// white dial with gold hands, a little door over the dial for the bird, a pendulum and two pine-cone weights below, on a
// low walnut plinth that walks with the tank (in hull units, before the boss scale)
const ckGeo = {
  plinth: new THREE.BoxGeometry(0.5, 0.1, 0.38),
  foot: new THREE.BoxGeometry(0.1, 0.06, 0.1),
  case: new THREE.BoxGeometry(0.46, 0.62, 0.24),
  gable: new THREE.CylinderGeometry(0.3, 0.3, 0.26, 3).rotateX(-Math.PI / 2),
  roof: new THREE.BoxGeometry(0.36, 0.04, 0.32),
  ridge: new THREE.SphereGeometry(0.035, 10, 8),
  dial: new THREE.CylinderGeometry(0.17, 0.17, 0.02, 32).rotateX(Math.PI / 2),
  rim: new THREE.TorusGeometry(0.175, 0.014, 8, 32),
  mark: new THREE.BoxGeometry(0.014, 0.035, 0.012).translate(0, 0.14, 0),
  hourHand: new THREE.BoxGeometry(0.026, 0.1, 0.01).translate(0, 0.045, 0),
  minHand: new THREE.BoxGeometry(0.016, 0.145, 0.01).translate(0, 0.065, 0),
  hub: new THREE.CylinderGeometry(0.018, 0.018, 0.02, 10).rotateX(Math.PI / 2),
  door: new THREE.BoxGeometry(0.1, 0.1, 0.015).translate(0.05, 0, 0),
  hole: new THREE.BoxGeometry(0.1, 0.1, 0.01),
  birdBody: new THREE.SphereGeometry(0.045, 12, 9),
  birdHead: new THREE.SphereGeometry(0.03, 10, 8),
  beak: new THREE.ConeGeometry(0.012, 0.035, 6).rotateX(Math.PI / 2),
  wing: new THREE.BoxGeometry(0.05, 0.012, 0.035),
  leaf: new THREE.ConeGeometry(0.04, 0.11, 5),
  rod: new THREE.CylinderGeometry(0.008, 0.008, 0.17, 6).translate(0, -0.085, 0),
  bob: new THREE.CylinderGeometry(0.045, 0.045, 0.012, 16).rotateX(Math.PI / 2),
  chain: new THREE.CylinderGeometry(0.004, 0.004, 0.14, 4).translate(0, -0.07, 0),
  cone: new THREE.ConeGeometry(0.035, 0.1, 8).rotateX(Math.PI),
  barrel: new THREE.CylinderGeometry(0.035, 0.045, 0.32, 10).rotateZ(Math.PI / 2),
};
const ckWoodMat = new THREE.MeshStandardMaterial({ color: CK_WOOD, roughness: 0.7 });
const ckDarkMat = new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: 0.8 });
const ckGoldMat = new THREE.MeshStandardMaterial({ color: CK_GOLD, roughness: 0.3, metalness: 0.6, emissive: 0x3a2a05, emissiveIntensity: 0.3 });
const ckBirdMat = new THREE.MeshStandardMaterial({ color: CK_BIRD, roughness: 0.5 });
const ckBeakMat = new THREE.MeshStandardMaterial({ color: 0xffa531, roughness: 0.5 });
const ckLeafMat = new THREE.MeshStandardMaterial({ color: 0x4f7a3a, roughness: 0.8 });
const ckRedMat = new THREE.MeshStandardMaterial({ color: 0xe2453c, roughness: 0.5 });
const gbCarrotMat = new THREE.MeshStandardMaterial({ color: GB_CARROT, roughness: 0.55 });
const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
const pupilMat = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.2 });
const hopRingMat = new THREE.MeshBasicMaterial({ color: 0x4a8a0e, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
const hopRingGeo = new THREE.RingGeometry(0.66, 1, 48);
// « Le Veilleur » (iteration 47): a little lighthouse on its turret, striped tower, glass lantern room, brass roof
const watchGeo = {
  tower: new THREE.CylinderGeometry(0.15, 0.2, 0.36, 20),
  band: new THREE.CylinderGeometry(0.172, 0.185, 0.08, 20),
  deck: new THREE.CylinderGeometry(0.22, 0.22, 0.035, 20),
  glass: new THREE.CylinderGeometry(0.14, 0.14, 0.17, 16),
  roof: new THREE.ConeGeometry(0.2, 0.17, 16),
  knob: new THREE.SphereGeometry(0.045, 10, 8),
  lens: new THREE.BoxGeometry(0.05, 0.12, 0.15),
};
const watchBandMat = new THREE.MeshStandardMaterial({ color: 0xf1e6cf, roughness: 0.5 });
// « Le Mécano » (iteration 51): a big chrome spanner on its turret, a red toolbox on its back deck; the plaster strips of
// a patched tank; the ring of little ticks that fills up around a wreck under repair
const mechGeo = {
  handle: new THREE.BoxGeometry(0.4, 0.05, 0.075),
  jaw: new THREE.TorusGeometry(0.075, 0.03, 8, 16, Math.PI * 1.45),
  ring: new THREE.TorusGeometry(0.05, 0.022, 8, 14),
  post: new THREE.CylinderGeometry(0.025, 0.03, 0.14, 8),
  box: new THREE.BoxGeometry(0.2, 0.12, 0.3),
  lid: new THREE.BoxGeometry(0.215, 0.03, 0.315),
  grip: new THREE.TorusGeometry(0.055, 0.013, 6, 12, Math.PI),
  strip: new THREE.BoxGeometry(0.36, 0.014, 0.075),
  tick: new THREE.BoxGeometry(0.14, 0.03, 0.07),
};
const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdfe5ea, roughness: 0.22, metalness: 0.85 });
const toolboxMat = new THREE.MeshStandardMaterial({ color: 0xd8392f, roughness: 0.45, metalness: 0.15 });
const plasterMat = new THREE.MeshStandardMaterial({ color: 0xf6e7c8, roughness: 0.85 });
const tickOnMat = new THREE.MeshBasicMaterial({ color: 0xffd648 });
const tickOffMat = new THREE.MeshBasicMaterial({ color: 0x6b5236, transparent: true, opacity: 0.7 });
/** Ticks of the repair ring (one lights up every 1/REPAIR_TICKS of the work). */
const REPAIR_TICKS = 16;
// « La relève » (iteration 66): a white flag waving over a player's wreck, the circle where a teammate must stand,
// and green ticks that light up as the work goes on
const rescueGeo = {
  pole: new THREE.CylinderGeometry(0.02, 0.02, 0.95, 6),
  cloth: (() => { const g = new THREE.PlaneGeometry(0.36, 0.24, 4, 1); g.translate(0.15, 0, 0); return g; })(),
  zone: new THREE.RingGeometry(RESCUE_REACH - 0.06, RESCUE_REACH, 48),
};
const rescuePoleMat = new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.8 });
const rescueClothMat = new THREE.MeshStandardMaterial({ color: 0xfbf8f0, roughness: 0.9, side: THREE.DoubleSide });
const rescueOnMat = new THREE.MeshBasicMaterial({ color: RESCUE_COLOR });

/** The Mécano's spanner: a handle, an open jaw at one end and a ring at the other, raised on a little post. */
function buildSpanner(): THREE.Group {
  const g = new THREE.Group();
  const post = new THREE.Mesh(mechGeo.post, chromeMat);
  post.position.y = 0.07;
  const arm = new THREE.Group();
  arm.position.y = 0.16;
  const handle = new THREE.Mesh(mechGeo.handle, chromeMat);
  const jaw = new THREE.Mesh(mechGeo.jaw, chromeMat);
  jaw.rotation.x = -Math.PI / 2;
  jaw.rotation.z = Math.PI * 0.275;
  jaw.position.x = 0.25;
  const ring = new THREE.Mesh(mechGeo.ring, chromeMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.x = -0.22;
  arm.add(handle, jaw, ring);
  g.add(post, arm);
  g.userData.arm = arm;
  return g;
}
// « Le Spectre » (iteration 56): a little ghost sheet over its turret (a dome with a wavy hem), two big dark eyes and a
// round mouth, the barrel poking out of a hole in the front
function spectreSheetGeo(): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 12; i++) {
    const u = i / 12; // 0 top … 1 hem
    const r = u < 0.55 ? 0.27 * Math.sin((u / 0.55) * Math.PI / 2) : 0.27 + (u - 0.55) * 0.12;
    pts.push(new THREE.Vector2(Math.max(0.001, r), 0.34 - u * 0.36));
  }
  const g = new THREE.LatheGeometry(pts, 28);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y > 0.06) continue;
    const a = Math.atan2(pos.getZ(i), pos.getX(i));
    pos.setY(i, y + Math.sin(a * 7) * 0.035 * (0.06 - y) / 0.08); // the hem waves
  }
  g.computeVertexNormals();
  return g;
}
const spectreGeo = {
  sheet: spectreSheetGeo(),
  eye: new THREE.SphereGeometry(0.05, 10, 8),
  mouth: new THREE.TorusGeometry(0.035, 0.014, 6, 12),
};
// « L’Illusionniste » (iteration 58): a black top hat with a lilac ribbon on its turret, and a magic wand (black, white tip)
const conjGeo = {
  brim: new THREE.CylinderGeometry(0.2, 0.2, 0.025, 20),
  crown: new THREE.CylinderGeometry(0.13, 0.14, 0.24, 18),
  ribbon: new THREE.CylinderGeometry(0.142, 0.142, 0.05, 18),
  wand: new THREE.CylinderGeometry(0.016, 0.016, 0.34, 8).rotateZ(Math.PI / 2).translate(0.17, 0, 0),
  tip: new THREE.CylinderGeometry(0.019, 0.019, 0.07, 8).rotateZ(Math.PI / 2).translate(0.34, 0, 0),
  star: starGeo(0.07, 0.03),
};
function starGeo(R: number, r: number): THREE.BufferGeometry {
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2, k = i % 2 ? r : R;
    if (i === 0) sh.moveTo(Math.cos(a) * k, Math.sin(a) * k); else sh.lineTo(Math.cos(a) * k, Math.sin(a) * k);
  }
  return new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }).translate(0, 0, -0.01);
}
// « Le Grand Illusionniste » (iteration 60): a starry indigo cape over its back deck, and the doves of its last trick
const magusGeo = {
  cape: new THREE.CylinderGeometry(0.4, 0.5, 0.34, 18, 1, true, Math.PI * 1.08, Math.PI * 0.84),
  collar: new THREE.TorusGeometry(0.15, 0.02, 6, 18, Math.PI),
  star: starGeo(0.045, 0.02),
  tall: new THREE.CylinderGeometry(0.13, 0.145, 0.34, 18),
};
// « Le Meunier » (iteration 64): a burlap sack of flour tied on its back deck, a floppy white miller's cap on the
// turret; the sacks it throws; and its clouds of flour, a heap of white puffs that hide what is inside
const millerGeo = {
  sack: new THREE.SphereGeometry(0.15, 12, 10).scale(1, 1.15, 1.25),
  knot: new THREE.CylinderGeometry(0.035, 0.06, 0.07, 8),
  cap: new THREE.SphereGeometry(0.15, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.15, 0.75, 1.15),
  band: new THREE.CylinderGeometry(0.155, 0.16, 0.04, 16),
  flying: new THREE.SphereGeometry(0.13, 10, 8).scale(1, 1.1, 1.3),
  puff: new THREE.IcosahedronGeometry(1, 1),
};
// « Le Ferrailleur » (iteration 68): a little crane on its back deck, its boom reaching backward, and a big red-rimmed
// electromagnet on a cable; a mine it carries clings under the magnet; a spare tyre and a few bolts of scrap on the deck
const scrapGeo = {
  post: new THREE.CylinderGeometry(0.035, 0.045, 0.42, 8),
  boom: new THREE.BoxGeometry(0.46, 0.05, 0.05),
  cable: new THREE.CylinderGeometry(0.008, 0.008, 1, 5).translate(0, -0.5, 0),
  magnet: new THREE.CylinderGeometry(0.13, 0.13, 0.07, 18),
  rim: new THREE.TorusGeometry(0.13, 0.018, 6, 20),
  tyre: new THREE.TorusGeometry(0.1, 0.04, 8, 16),
  bolt: new THREE.CylinderGeometry(0.03, 0.03, 0.05, 6),
};
// « Le Quilleur » (iteration 77): a white skittle with two red stripes on its turret, two spare balls on a rack on its
// back deck, and the big walnut bowling balls it rolls (three finger holes, so the roll shows)
function skittleGeo(h: number) {
  const pts: THREE.Vector2[] = [];
  const prof: [number, number][] = [[0, 0], [0.32, 0], [0.42, 0.12], [0.46, 0.3], [0.38, 0.5], [0.2, 0.64], [0.17, 0.72], [0.22, 0.84], [0.2, 0.94], [0.1, 1], [0, 1]];
  for (const [r, y] of prof) pts.push(new THREE.Vector2(r * h * 0.42, y * h));
  return new THREE.LatheGeometry(pts, 14);
}
const bowlGeo = {
  pin: skittleGeo(0.34),
  stripe: new THREE.CylinderGeometry(0.068, 0.07, 0.018, 14),
  ball: new THREE.SphereGeometry(BOWL_R, 22, 16),
  spare: new THREE.SphereGeometry(0.085, 14, 10),
  hole: new THREE.CircleGeometry(0.045, 10),
  rack: new THREE.BoxGeometry(0.16, 0.05, 0.3),
};
const pinMat = new THREE.MeshStandardMaterial({ color: 0xfbf7ee, roughness: 0.35 });
// « Le Jardinier » (iteration 86): a pair of garden shears on the nose (steel blades, red handles), a terracotta pot on the back
const gardenGeo = {
  blade: new THREE.BoxGeometry(0.3, 0.018, 0.045),
  handle: new RoundedBoxGeometry(0.16, 0.04, 0.05, 2, 0.015),
  pivot: new THREE.CylinderGeometry(0.03, 0.03, 0.06, 10),
  pot: new THREE.CylinderGeometry(0.1, 0.075, 0.13, 14),
  rim: new THREE.TorusGeometry(0.1, 0.018, 6, 16),
  leaf: new THREE.IcosahedronGeometry(0.085, 0),
};
const bladeMat = new THREE.MeshStandardMaterial({ color: SHEAR_BLADE, roughness: 0.25, metalness: 0.7 });
const handleMat = new THREE.MeshStandardMaterial({ color: SHEAR_HANDLE, roughness: 0.5 });
const potMat = new THREE.MeshStandardMaterial({ color: GARDEN_POT, roughness: 0.85 });
const shrubMat = new THREE.MeshStandardMaterial({ color: 0x3a7d3c, roughness: 0.95, flatShading: true });
const shrubMat2 = new THREE.MeshStandardMaterial({ color: 0x5aa04f, roughness: 0.95, flatShading: true });

// « Le Castor » (iteration 83): two big orange teeth, a flat leathery tail with a criss-cross of scales, little round ears
const beaverGeo = {
  tooth: new RoundedBoxGeometry(0.055, 0.12, 0.06, 2, 0.015),
  paddle: new THREE.CylinderGeometry(0.15, 0.15, 0.04, 20),
  scale: new THREE.BoxGeometry(0.012, 0.012, 0.25),
  ear: new THREE.SphereGeometry(0.05, 12, 8),
  nose: new THREE.SphereGeometry(0.045, 12, 8),
};
const toothMat = new THREE.MeshStandardMaterial({ color: BEAVER_TOOTH, roughness: 0.3, emissive: 0x3a1800, emissiveIntensity: 0.25 });
const tailMat = new THREE.MeshStandardMaterial({ color: BEAVER_TAIL, roughness: 0.75 });
const tailScaleMat = new THREE.MeshBasicMaterial({ color: 0x6a5240 });
const noseMat = new THREE.MeshStandardMaterial({ color: 0x1d1410, roughness: 0.3 });
// « Le Chasse-neige » (iteration 84): a wide blade striped black and yellow, a cab with dark windows, an orange beacon
const plowGeo = {
  blade: new THREE.BoxGeometry(0.06, 0.36, 1.04),
  wing: new THREE.BoxGeometry(0.06, 0.36, 0.2),
  arm: new THREE.BoxGeometry(0.22, 0.05, 0.05),
  cab: new RoundedBoxGeometry(0.36, 0.28, 0.46, 3, 0.05),
  roof: new RoundedBoxGeometry(0.4, 0.04, 0.5, 2, 0.015),
  pane: new THREE.BoxGeometry(0.01, 0.11, 0.36),
  side: new THREE.BoxGeometry(0.22, 0.11, 0.01),
  beaconFoot: new THREE.CylinderGeometry(0.06, 0.07, 0.04, 14),
  beaconGlass: new THREE.CylinderGeometry(0.05, 0.055, 0.09, 14),
  beaconMirror: new THREE.BoxGeometry(0.005, 0.07, 0.07),
  pipe: new THREE.CylinderGeometry(0.03, 0.03, 0.26, 10),
  star: new THREE.OctahedronGeometry(0.07, 0),
  lane: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
};
const plowBlackMat = new THREE.MeshStandardMaterial({ color: PLOW_BLACK, roughness: 0.55, metalness: 0.2 });
const plowPaneMat = new THREE.MeshStandardMaterial({ color: 0x24323f, roughness: 0.15, metalness: 0.4 });
const plowGlassMat = new THREE.MeshStandardMaterial({ color: PLOW_BEACON, roughness: 0.25, emissive: PLOW_BEACON, emissiveIntensity: 0.6, transparent: true, opacity: 0.9 });
const plowMirrorMat = new THREE.MeshBasicMaterial({ color: 0xfff2c0 });
const plowStarMat = new THREE.MeshBasicMaterial({ color: 0xffe14a });
/** Black and yellow hazard stripes (the blade's face). */
function hazardTexture(): THREE.CanvasTexture {
  return noiseCanvas(128, 32, '#f2b705', (g) => {
    g.fillStyle = '#22211f';
    for (let x = -32; x < 160; x += 32) { g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 16, 32); g.lineTo(x + 32, 0); g.lineTo(x + 16, 0); g.closePath(); g.fill(); }
  });
}
let hazardTex: THREE.CanvasTexture | undefined;
/** Orange chevrons pointing down the lane (one per tile, repeated along it). */
function chevronCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(255, 122, 26, 0.32)';
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(255, 236, 200, 0.9)';
  g.beginPath(); g.moveTo(14, 6); g.lineTo(34, 6); g.lineTo(56, 32); g.lineTo(34, 58); g.lineTo(14, 58); g.lineTo(36, 32); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255, 122, 26, 0.95)';
  g.fillRect(0, 0, 64, 4); g.fillRect(0, 60, 64, 4);
  return c;
}
let chevronSrc: HTMLCanvasElement | undefined;
// « Le Yo-yo » (iteration 80): a big red lacquered yo-yo (two discs on an axle, a cream star on each face) and its string
const yoyoGeo = {
  half: new THREE.CylinderGeometry(YOYO_R * 1.15, YOYO_R * 0.9, 0.055, 22).rotateX(Math.PI / 2),
  face: new THREE.CircleGeometry(YOYO_R * 0.42, 5),
  axle: new THREE.CylinderGeometry(0.025, 0.025, 0.04, 8).rotateX(Math.PI / 2),
  string: new THREE.CylinderGeometry(0.012, 0.012, 1, 5).translate(0, 0.5, 0),
  spool: new THREE.CylinderGeometry(0.07, 0.07, 0.12, 14),
};
const yoyoMat = new THREE.MeshStandardMaterial({ color: YOYO_RED, roughness: 0.25, metalness: 0.05 });
const yoyoFaceMat = new THREE.MeshStandardMaterial({ color: YOYO_STRING, roughness: 0.4, side: THREE.DoubleSide });
const yoyoStringMat = new THREE.MeshBasicMaterial({ color: YOYO_STRING });
const yoyoTints = new Map<number, THREE.MeshStandardMaterial>();
function yoyoTint(color: number) {
  let m = yoyoTints.get(color);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.05 }); yoyoTints.set(color, m); }
  return m;
}
/** A yo-yo: its two discs turn together in the child group named 'spin' (about the local z axle). */
function buildYoyo(scale = 1, color?: number) {
  const g = new THREE.Group();
  const mat = color === undefined ? yoyoMat : yoyoTint(color); // « Le yo-yo de poche » (iteration 81): a player's yo-yo wears its colour
  const spin = new THREE.Group();
  spin.name = 'spin';
  for (const z of [-1, 1]) {
    const h = new THREE.Mesh(yoyoGeo.half, mat);
    h.position.z = z * 0.04;
    h.scale.z = z;
    const f = new THREE.Mesh(yoyoGeo.face, yoyoFaceMat);
    f.position.z = z * 0.069;
    if (z < 0) f.rotation.y = Math.PI;
    spin.add(h, f);
  }
  spin.add(new THREE.Mesh(yoyoGeo.axle, yoyoFaceMat));
  g.add(spin);
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  g.scale.setScalar(scale);
  return g;
}
const pinRedMat = new THREE.MeshStandardMaterial({ color: PIN_RED, roughness: 0.4 });
const ballMat = new THREE.MeshStandardMaterial({ color: BOWL_COLOR, roughness: 0.28, metalness: 0.05 });
const holeMat = new THREE.MeshBasicMaterial({ color: 0x1a110a, side: THREE.DoubleSide });
/** A bowling ball: the sphere and its three finger holes (the group turns as it rolls). */
function buildBall(scale = 1) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(bowlGeo.ball, ballMat);
  b.castShadow = true;
  g.add(b);
  for (const [a, e] of [[0, 0.55], [0.42, 0.78], [-0.42, 0.78]] as [number, number][]) {
    const h = new THREE.Mesh(bowlGeo.hole, holeMat);
    const n = new THREE.Vector3(Math.sin(e) * Math.cos(a), Math.cos(e), Math.sin(e) * Math.sin(a));
    h.position.copy(n.clone().multiplyScalar(BOWL_R + 0.002));
    h.lookAt(n.clone().multiplyScalar(2));
    g.add(h);
  }
  g.scale.setScalar(scale);
  return g;
}
/** « Le Grand Bonhomme » (iteration 107): a fallen ball of snow, a few coal pebbles and a carrot stuck in it (it turns as it rolls). */
function buildSnowBall() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(gbGeo.ball, snowMat);
  b.scale.setScalar(BOWL_R);
  b.castShadow = true;
  g.add(b);
  for (const [a, e] of [[0, 0.6], [0.5, 0.9], [-0.5, 0.9], [2.4, 1.6], [3.6, 2.2]] as [number, number][]) {
    const n = new THREE.Vector3(Math.sin(e) * Math.cos(a), Math.cos(e), Math.sin(e) * Math.sin(a));
    const c = new THREE.Mesh(gbGeo.button, coalMat);
    c.position.copy(n.multiplyScalar(BOWL_R * 0.97));
    g.add(c);
  }
  const nose = new THREE.Mesh(gbGeo.nose, gbCarrotMat);
  nose.position.set(BOWL_R + 0.08, 0, 0.08);
  g.add(nose);
  return g;
}

// « Le Pêcheur » (iteration 74): a fishing rod on its turret, the line and its orange float; a yellow oilskin hat; and
// the nets it casts: a disc of rope with cork floats round its rim (in flight, snagged on a wall), a dome over a caught tank
const fishGeo = {
  rod: new THREE.CylinderGeometry(0.011, 0.02, 0.86, 6).translate(0, 0.43, 0),
  reel: new THREE.CylinderGeometry(0.045, 0.045, 0.035, 12),
  line: new THREE.CylinderGeometry(0.005, 0.005, 1, 4).translate(0, -0.5, 0),
  float: new THREE.SphereGeometry(0.055, 12, 8),
  floatTop: new THREE.SphereGeometry(0.056, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2),
  brim: new THREE.CylinderGeometry(0.21, 0.23, 0.02, 18),
  crown: new THREE.SphereGeometry(0.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
  bar: new THREE.BoxGeometry(2, 0.03, 0.03),
  cork: new THREE.SphereGeometry(0.09, 8, 6),
};
const fishRodMat = new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.7 });
const fishReelMat = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.4, metalness: 0.5 });
const fishLineMat = new THREE.MeshBasicMaterial({ color: 0xf4f0e6 });
const floatMat = new THREE.MeshStandardMaterial({ color: FLOAT_COLOR, roughness: 0.5, emissive: 0x5a1a00, emissiveIntensity: 0.3 });
const floatTopMat = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.6 });
const oilskinMat = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.45, metalness: 0.05 });
const netRopeMat = new THREE.MeshStandardMaterial({ color: NET_COLOR, roughness: 0.9 });
/** Rope rings and half rings of the nets, by size (a handful of sizes, built once). */
const ropeRings = new Map<string, THREE.TorusGeometry>();
function ropeRing(r: number, half = false) {
  const key = `${r.toFixed(3)}:${half ? 1 : 0}`;
  let g = ropeRings.get(key);
  if (!g) { g = new THREE.TorusGeometry(r, 0.022, 5, half ? 18 : 28, half ? Math.PI : Math.PI * 2); ropeRings.set(key, g); }
  return g;
}
/** A flat net of radius r: two rope rings, four crossing ropes, six cork floats round the rim. */
function buildNetDisc(r: number): THREE.Group {
  const g = new THREE.Group();
  for (const k of [1, 0.55]) {
    const ring = new THREE.Mesh(ropeRing(r * k), netRopeMat);
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
  }
  for (let i = 0; i < 4; i++) {
    const bar = new THREE.Mesh(fishGeo.bar, netRopeMat);
    bar.scale.x = r;
    bar.rotation.y = (i * Math.PI) / 4;
    g.add(bar);
  }
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(fishGeo.cork, floatMat);
    const a = (i * Math.PI) / 3 + Math.PI / 6;
    c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    c.scale.setScalar(r / 0.32);
    g.add(c);
  }
  return g;
}
/** The net over a caught tank: a dome of rope (three half rings across, two rings round) and its floats on the floor. */
function buildNetDome(r: number): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const arc = new THREE.Mesh(ropeRing(r, true), netRopeMat);
    arc.rotation.y = (i * Math.PI) / 3;
    g.add(arc);
  }
  for (const [h, k] of [[0.45, 0.89], [0.8, 0.6]]) {
    const ring = new THREE.Mesh(ropeRing(r * k), netRopeMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = r * h;
    g.add(ring);
  }
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(fishGeo.cork, floatMat);
    const a = (i * Math.PI) / 3;
    c.position.set(Math.cos(a) * r, 0.06, Math.sin(a) * r);
    g.add(c);
  }
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  return g;
}
// « Le Chalutier » (iteration 75): a boat hull with a red waterline and a white rail, a white wheelhouse with a red
// funnel, a yellow gantry at the stern; and its trawl (in the scene): two warps from the gantry to a bag of net on the floor
function boatShape(k: number) {
  const sh = new THREE.Shape();
  sh.moveTo(-0.42 * k, -0.29 * k);
  sh.lineTo(0.2 * k, -0.29 * k);
  sh.quadraticCurveTo(0.42 * k, -0.2 * k, 0.48 * k, 0);
  sh.quadraticCurveTo(0.42 * k, 0.2 * k, 0.2 * k, 0.29 * k);
  sh.lineTo(-0.42 * k, 0.29 * k);
  sh.closePath();
  return sh;
}
/** The white rail along the gunwale: the outline of the deck only (seen from above, the hull shows through). */
function railShape() {
  const sh = boatShape(1.04);
  sh.holes.push(new THREE.Path(boatShape(0.9).getPoints(24).reverse()));
  return sh;
}
const boatGeo = (k: number, depth: number, shape = boatShape(k)) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2, curveSegments: 10 }).rotateX(-Math.PI / 2);
const NET_BAG = TRAWL_LEN * (1 - TRAWL_MOUTH);
const trawlGeo = {
  hull: boatGeo(1, 0.2),
  rail: boatGeo(1.04, 0.05, railShape()),
  keel: boatGeo(1.03, 0.05),
  house: new RoundedBoxGeometry(0.25, 0.2, 0.34, 2, 0.03),
  roof: new RoundedBoxGeometry(0.29, 0.035, 0.38, 2, 0.012),
  pane: new THREE.BoxGeometry(0.012, 0.07, 0.08),
  funnel: new THREE.CylinderGeometry(0.055, 0.065, 0.17, 14),
  funnelTop: new THREE.CylinderGeometry(0.058, 0.058, 0.035, 14),
  mount: new THREE.CylinderGeometry(0.11, 0.13, 0.07, 18),
  post: new THREE.CylinderGeometry(0.018, 0.022, 0.3, 8),
  beam: new THREE.CylinderGeometry(0.018, 0.018, 0.44, 8),
  warp: new THREE.CylinderGeometry(0.018, 0.018, 1, 5).translate(0, 0.5, 0),
  bag: new THREE.ConeGeometry(0.42, NET_BAG, 10, 5, true).rotateZ(-Math.PI / 2).translate(NET_BAG / 2, 0, 0),
  cod: new THREE.SphereGeometry(0.1, 10, 8),
  float: new THREE.SphereGeometry(0.085, 10, 8),
  shadow: new THREE.PlaneGeometry(NET_BAG, 0.8).rotateX(-Math.PI / 2).translate(NET_BAG / 2, 0, 0),
};
const houseMat = new THREE.MeshStandardMaterial({ color: WHEELHOUSE_COLOR, roughness: 0.5 });
const funnelMat = new THREE.MeshStandardMaterial({ color: FUNNEL_COLOR, roughness: 0.45 });
const derrickMat = new THREE.MeshStandardMaterial({ color: DERRICK_COLOR, roughness: 0.5, metalness: 0.15 });
const paneMat = new THREE.MeshStandardMaterial({ color: 0x23364a, roughness: 0.2, metalness: 0.3 });
// a dark green net and tarred ropes: they must show on the cream paper of the table
const TRAWL_NET = 0x1e4d4a;
const bagMat = new THREE.MeshBasicMaterial({ color: TRAWL_NET, wireframe: true, transparent: true, opacity: 0.95 });
const bagFill = new THREE.MeshStandardMaterial({ color: 0x2c6b66, transparent: true, opacity: 0.38, roughness: 1, depthWrite: false, side: THREE.DoubleSide });
const warpMat = new THREE.MeshStandardMaterial({ color: 0x5a3f28, roughness: 0.9 });
const bagShadow = new THREE.MeshBasicMaterial({ color: 0x3a2a18, transparent: true, opacity: 0.16, depthWrite: false });
/** The trawl of a Chalutier, in the scene: two warps and the bag of net that follows them along the floor. */
interface TrawlView {
  group: THREE.Group;
  bag: THREE.Group;
  warps: THREE.Mesh[];
  tx: number;
  ty: number;
  set: boolean;
  puff: number;
}
function buildTrawl(): TrawlView {
  const group = new THREE.Group();
  const bag = new THREE.Group();
  const net = new THREE.Mesh(trawlGeo.bag, bagMat);
  const fill = new THREE.Mesh(trawlGeo.bag, bagFill);
  net.scale.set(1, 0.42, 1);
  fill.scale.set(1, 0.42, 1);
  net.position.y = fill.position.y = 0.12;
  const cod = new THREE.Mesh(trawlGeo.cod, warpMat);
  cod.position.set(NET_BAG, 0.1, 0);
  const shade = new THREE.Mesh(trawlGeo.shadow, bagShadow);
  shade.position.y = 0.02;
  shade.renderOrder = 1;
  bag.add(shade, fill, net, cod);
  for (let i = 0; i < 5; i++) {
    const f = new THREE.Mesh(trawlGeo.float, floatMat);
    f.position.set(0.02, 0.27, (i - 2) * 0.17);
    f.castShadow = true;
    bag.add(f);
  }
  const ring = new THREE.Mesh(ropeRing(0.42), warpMat);
  ring.rotation.y = Math.PI / 2;
  ring.scale.set(1, 0.42, 1);
  ring.position.y = 0.12;
  bag.add(ring);
  group.add(bag);
  const warps = [0, 1].map(() => { const w = new THREE.Mesh(trawlGeo.warp, warpMat); w.castShadow = true; group.add(w); return w; });
  return { group, bag, warps, tx: 0, ty: 0, set: false, puff: 0 };
}
const UP = new THREE.Vector3(0, 1, 0);
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
/** Stretch a unit rope (along +y from its foot) between two points. */
function stretch(m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
  tmpB.subVectors(b, a);
  const len = tmpB.length() || 1e-3;
  m.position.copy(a);
  m.quaternion.setFromUnitVectors(UP, tmpB.multiplyScalar(1 / len));
  m.scale.set(1, len, 1);
}
const craneSteelMat = new THREE.MeshStandardMaterial({ color: 0x4a4f57, roughness: 0.5, metalness: 0.45 });
const craneYellowMat = new THREE.MeshStandardMaterial({ color: 0xf0b83a, roughness: 0.55, metalness: 0.15 });
const magnetRimMat = new THREE.MeshStandardMaterial({ color: 0xc8322e, roughness: 0.4, metalness: 0.3 });
const tyreMat = new THREE.MeshStandardMaterial({ color: 0x24252a, roughness: 0.9 });
const heldMineMat = new THREE.MeshStandardMaterial({ color: 0xf4c542, roughness: 0.5, metalness: 0.2 });
const heldMineTopMat = new THREE.MeshStandardMaterial({ color: 0x3a3a40, roughness: 0.6 });
const heldLedMat = new THREE.MeshBasicMaterial({ color: 0xff3b2f });
/** Where the Ferrailleur's hook hangs, in its hull's frame (the tip of the boom). */
const HOOK_AT = { x: -0.62, y: 0.86, z: 0.16 };
const HOOK_CABLE = 0.3;
// « L’Artificier » (iteration 71): a rack of three rockets on its back deck, a golden band round the turret, and the lit
// firecracker it raises before a throw; the firecrackers on the tanks' backs and in the air share the same paper stick
const artGeo = {
  tube: new THREE.CylinderGeometry(0.04, 0.04, 0.3, 10),
  cone: new THREE.ConeGeometry(0.05, 0.1, 10),
  stick: new THREE.CylinderGeometry(0.006, 0.006, 0.26, 4),
  rack: new THREE.BoxGeometry(0.2, 0.05, 0.3),
  band: new THREE.TorusGeometry(0.24, 0.025, 6, 24),
  cracker: new THREE.CylinderGeometry(0.06, 0.06, 0.24, 12),
  crackerBand: new THREE.CylinderGeometry(0.063, 0.063, 0.035, 12),
  crackerCap: new THREE.CylinderGeometry(0.058, 0.06, 0.02, 12),
  wick: new THREE.CylinderGeometry(0.01, 0.01, 1, 5).translate(0, 0.5, 0),
};
const rocketMats = [0xe03a2e, 0xffc93a, 0x3d8bff].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.1 }));
const artTipMat = new THREE.MeshStandardMaterial({ color: 0xf6efe0, roughness: 0.6 });
const goldBandMat = new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.35, metalness: 0.5, emissive: 0x6a4a00, emissiveIntensity: 0.2 });
const rackMat = new THREE.MeshStandardMaterial({ color: 0x6e4628, roughness: 0.85 });
const crackerPaperMat = new THREE.MeshStandardMaterial({ color: 0xe03a2e, roughness: 0.7, emissive: 0x5a0a04, emissiveIntensity: 0.6 });
const crackerBandMat = new THREE.MeshStandardMaterial({ color: 0xffc93a, roughness: 0.5, emissive: 0x6a4a00, emissiveIntensity: 0.5 });
const crackerCapMat = new THREE.MeshStandardMaterial({ color: 0xf6efe0, roughness: 0.8 });
const wickMat = new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 1 });
/** A firecracker: a red paper stick, two yellow bands, a white cap and its wick (the paper material may be its own, to blink). */
function buildCracker(paper: THREE.Material = crackerPaperMat): { stick: THREE.Group; wick: THREE.Mesh } {
  const stick = new THREE.Group();
  const body = new THREE.Mesh(artGeo.cracker, paper);
  body.castShadow = true;
  const b1 = new THREE.Mesh(artGeo.crackerBand, crackerBandMat); b1.position.y = 0.065;
  const b2 = new THREE.Mesh(artGeo.crackerBand, crackerBandMat); b2.position.y = -0.065;
  const cap = new THREE.Mesh(artGeo.crackerCap, crackerCapMat); cap.position.y = 0.13;
  const wick = new THREE.Mesh(artGeo.wick, wickMat);
  wick.position.y = 0.135;
  wick.rotation.z = 0.35;
  wick.scale.y = 0.14;
  stick.add(body, b1, b2, cap, wick);
  return { stick, wick };
}
const burlapMat = new THREE.MeshStandardMaterial({ color: 0xcfae74, roughness: 0.95 });
const twineMat = new THREE.MeshStandardMaterial({ color: 0x8a6436, roughness: 0.9 });
const millerCapMat = new THREE.MeshStandardMaterial({ color: 0xfffdf6, roughness: 0.8 });
/** The heap of puffs of one cloud of flour, for a cloud of radius FLOUR_R: [x, y, z, radius] around its centre. */
const FLOUR_PUFFS: [number, number, number, number][] = [
  [0, 0.75, 0, 1.0], [0.95, 0.6, 0.25, 0.78], [-0.85, 0.62, 0.45, 0.8], [0.3, 0.6, -0.95, 0.76], [-0.45, 0.58, -0.8, 0.72],
  [0.7, 0.55, 0.95, 0.62], [-1.25, 0.5, -0.2, 0.6], [1.3, 0.5, -0.55, 0.58], [0.05, 1.15, 0.2, 0.62], [-0.2, 0.5, 1.25, 0.58],
];
const capeMat = new THREE.MeshStandardMaterial({ color: 0x2c1d4a, roughness: 0.7, side: THREE.DoubleSide });
const doveGeo = {
  body: new THREE.SphereGeometry(0.07, 10, 8).scale(1.6, 0.85, 0.85),
  head: new THREE.SphereGeometry(0.042, 8, 6),
  beak: new THREE.ConeGeometry(0.014, 0.04, 6).rotateZ(-Math.PI / 2),
  wing: new THREE.BoxGeometry(0.1, 0.008, 0.16).translate(0, 0, 0.08),
  tail: new THREE.BoxGeometry(0.08, 0.008, 0.07).translate(-0.04, 0, 0),
};
const doveMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, emissive: 0xeeeeff, emissiveIntensity: 0.15 });
const beakMat = new THREE.MeshStandardMaterial({ color: 0xf0a040, roughness: 0.5 });
const topHatMat = new THREE.MeshStandardMaterial({ color: 0x1e1a26, roughness: 0.55, metalness: 0.05 });
const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xc9a7f2, roughness: 0.4, emissive: 0x7a4fd0, emissiveIntensity: 0.15 });
const wandTipMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
const sheetMat = new THREE.MeshStandardMaterial({ color: 0xf4fffb, emissive: 0x9fe8d8, emissiveIntensity: 0.25, roughness: 0.55, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
const spookEyeMat = new THREE.MeshStandardMaterial({ color: 0x1d2b28, emissive: 0x3dffc0, emissiveIntensity: 0, roughness: 0.3 });
// « Le Tortillard » (iteration 49): a toy steam locomotive (boiler, cab, chimney, cowcatcher, red wheels) and its flat
// wagons, each with a little cannon; its rails on the floor (sleepers and two steel rails)
const trainGeo = {
  chassis: new THREE.BoxGeometry(0.98, 0.08, 0.46),
  wheel: new THREE.CylinderGeometry(0.11, 0.11, 0.05, 16),
  hub: new THREE.CylinderGeometry(0.035, 0.035, 0.06, 8),
  boiler: new THREE.CylinderGeometry(0.17, 0.17, 0.56, 18),
  band: new THREE.CylinderGeometry(0.178, 0.178, 0.035, 18),
  front: new THREE.CylinderGeometry(0.15, 0.15, 0.03, 18),
  chimney: new THREE.CylinderGeometry(0.075, 0.05, 0.2, 12),
  lip: new THREE.CylinderGeometry(0.095, 0.095, 0.04, 12),
  dome: new THREE.SphereGeometry(0.075, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
  cab: new THREE.BoxGeometry(0.3, 0.3, 0.44),
  roof: new THREE.BoxGeometry(0.38, 0.04, 0.5),
  window: new THREE.BoxGeometry(0.12, 0.1, 0.45),
  catcher: new THREE.BoxGeometry(0.16, 0.025, 0.44),
  lampBox: new THREE.CylinderGeometry(0.045, 0.045, 0.07, 10),
  bed: new THREE.BoxGeometry(0.78, 0.07, 0.46),
  side: new THREE.BoxGeometry(0.78, 0.08, 0.03),
  hook: new THREE.BoxGeometry(0.12, 0.03, 0.05),
  sleeper: new THREE.BoxGeometry(0.11, 0.025, 0.62),
  rail: new THREE.BoxGeometry(1, 0.03, 0.045),
};
const wheelMat = new THREE.MeshStandardMaterial({ color: 0xc8402e, roughness: 0.45, metalness: 0.1 });
const sootMat = new THREE.MeshStandardMaterial({ color: 0x24252b, roughness: 0.6, metalness: 0.3 });
const cabWindowMat = new THREE.MeshStandardMaterial({ color: 0xfff2c0, roughness: 0.3, emissive: 0xffc860, emissiveIntensity: 0.5 });
const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x6b4426, roughness: 0.9 });
const railMat = new THREE.MeshStandardMaterial({ color: 0xaeb6be, roughness: 0.3, metalness: 0.85 });
const lobShadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false });
const skateMat = new THREE.MeshStandardMaterial({ color: 0xe8eef2, roughness: 0.15, metalness: 0.95, emissive: 0x16222c, emissiveIntensity: 0.4 });
const coinMat = new THREE.MeshStandardMaterial({ color: 0xffc94a, roughness: 0.25, metalness: 0.85, emissive: 0x4a3000, emissiveIntensity: 0.5 });
const steelBitMat = new THREE.MeshStandardMaterial({ color: 0xc9d2da, roughness: 0.25, metalness: 0.9, emissive: 0x15181c, emissiveIntensity: 0.4 });
const dirtMat = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 1, flatShading: true });
const dirtDarkMat = new THREE.MeshStandardMaterial({ color: 0x5e3b20, roughness: 1, flatShading: true });
const plateMat = new THREE.MeshStandardMaterial({ color: 0x9fb2c8, roughness: 0.28, metalness: 0.85, emissive: 0x101820, emissiveIntensity: 0.4 });
const rivetMat = new THREE.MeshStandardMaterial({ color: 0x3c4552, roughness: 0.4, metalness: 0.7 });
const brassMat = new THREE.MeshStandardMaterial({ color: 0xffb43d, roughness: 0.35, metalness: 0.6, emissive: 0x3a2000, emissiveIntensity: 0.3 });
const rocketTipMat = new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.4, emissive: 0x7a2a00, emissiveIntensity: 0.5 });
const rackMineMat = new THREE.MeshStandardMaterial({ color: 0xf4c542, roughness: 0.5, metalness: 0.2 });
// « Le Boomerang » (iteration 89): a little varnished wooden boomerang, its tips painted
const boomGeo = { arm: new THREE.BoxGeometry(0.27, 0.035, 0.075), tip: new THREE.BoxGeometry(0.06, 0.04, 0.08) };
const boomWoodMat = new THREE.MeshStandardMaterial({ color: BOOM_WOOD, roughness: 0.45, metalness: 0.05, emissive: 0x2a1406, emissiveIntensity: 0.25 });
const boomTipMats = new Map<number, THREE.MeshStandardMaterial>();
/** A boomerang lying flat (its elbow at the origin, both arms swept back along −x), `s` times the size of a thrown one. */
function buildBoomerang(s = 1, tip = BOOM_TIP) {
  const g = new THREE.Group();
  let tm = boomTipMats.get(tip);
  if (!tm) { tm = new THREE.MeshStandardMaterial({ color: tip, roughness: 0.4 }); boomTipMats.set(tip, tm); }
  for (const side of [-1, 1]) {
    const a = side * 0.95; // the two arms open ~110° apart
    const arm = new THREE.Mesh(boomGeo.arm, boomWoodMat);
    arm.rotation.y = a;
    arm.position.set(-Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12);
    const end = new THREE.Mesh(boomGeo.tip, tm);
    end.rotation.y = a;
    end.position.set(-Math.cos(a) * 0.245, 0.002, Math.sin(a) * 0.245);
    g.add(arm, end);
  }
  g.scale.setScalar(s);
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  return g;
}
const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.3, metalness: 0.75, emissive: 0x3a2400, emissiveIntensity: 0.4 });

const treadMat = new THREE.MeshStandardMaterial({ color: 0x24252b, roughness: 0.9 });
// the Grondeur (iteration 18): a copper lightning rod on the turret, yellow lightning stripes, a cotton cloud above
const thunderGeo = {
  rod: new THREE.CylinderGeometry(0.022, 0.03, 0.56, 8),
  ball: new THREE.SphereGeometry(0.075, 14, 10),
  coil: new THREE.TorusGeometry(0.05, 0.014, 6, 14),
  stripe: new THREE.BoxGeometry(0.16, 0.05, 0.02),
  puff: new THREE.SphereGeometry(1, 16, 10),
};
const copperMat = new THREE.MeshStandardMaterial({ color: 0xd9824a, roughness: 0.3, metalness: 0.8, emissive: 0x2a1000, emissiveIntensity: 0.4 });
const stripeMat = new THREE.MeshStandardMaterial({ color: 0xffd23a, roughness: 0.4, emissive: 0x5a4000, emissiveIntensity: 0.6 });
// versus rivals (iteration 17): antenna, bead and wind-up key
const rivalGeo = {
  post: new THREE.CylinderGeometry(0.012, 0.016, 0.3, 6),
  bead: new THREE.SphereGeometry(0.05, 12, 8),
  shaft: new THREE.CylinderGeometry(0.022, 0.022, 0.14, 8),
  loop: new THREE.TorusGeometry(0.06, 0.018, 6, 14),
};
const rivalMetalMat = new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.3, metalness: 0.8 });
const rivalBeadMat = new THREE.MeshStandardMaterial({ color: 0xff4d3d, roughness: 0.3, emissive: 0xff2a1a, emissiveIntensity: 0.9 });

// the stripes of the coop campaign (iteration 19): gold chevrons on the front deck, one per three skills bought
const chevronGeo = new THREE.BoxGeometry(0.15, 0.03, 0.045);
const chevronMat = new THREE.MeshStandardMaterial({ color: 0xffd23a, roughness: 0.3, metalness: 0.4, emissive: 0xc08a00, emissiveIntensity: 0.9 });

/** Fold the Sauterelle's legs: [thigh angle, knee angle] (radians, around the hull's side axis). */
function poseLegs(v: TankView, pose: number[]) {
  for (const l of v.legs ?? []) { l.thigh.rotation.z = pose[0]; l.knee.rotation.z = pose[1]; }
}

function buildTank(info: TankInfo): TankView {
  const color = info.kind === 'player' ? info.color : enemyColor(info.kind);
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.08 });
  const topMat = new THREE.MeshStandardMaterial({ color: shade(color, 0.18), roughness: 0.4, metalness: 0.08 });
  const barrelMat = new THREE.MeshStandardMaterial({ color: shade(color, -0.35), roughness: 0.5, metalness: 0.3 });
  const root = new THREE.Group();
  const hull = new THREE.Group();
  const body = new THREE.Mesh(geo.body, bodyMat);
  body.position.y = 0.25;
  hull.add(body);
  for (const z of [-0.3, 0.3]) {
    const tr = new THREE.Mesh(geo.tread, treadMat);
    tr.position.set(0, 0.12, z);
    hull.add(tr);
  }
  const turret = new THREE.Group();
  turret.position.y = 0.37;
  const dome = new THREE.Mesh(geo.dome, topMat);
  dome.position.y = 0.06;
  const cap = new THREE.Mesh(geo.cap, topMat);
  cap.position.y = 0.13;
  cap.scale.y = 0.55;
  const barrel = new THREE.Mesh(geo.barrel, barrelMat);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.32, 0.09, 0);
  const muzzle = new THREE.Mesh(geo.muzzle, barrelMat);
  muzzle.rotation.z = Math.PI / 2;
  muzzle.position.set(0.56, 0.09, 0);
  const w = info.kind === 'player' ? info.w : undefined;
  let boomRest: THREE.Group | undefined;
  if (w === 'ricochet') {
    // long thin barrel with two brass collars
    barrel.geometry = geo.longBarrel;
    barrel.position.x = 0.38;
    muzzle.position.x = 0.68;
    muzzle.scale.set(0.8, 1, 0.8);
    for (const x of [0.3, 0.48]) {
      const c = new THREE.Mesh(geo.collar, brassMat);
      c.rotation.y = Math.PI / 2;
      c.position.set(x, 0.09, 0);
      turret.add(c);
    }
  } else if (w === 'fusee') {
    // fat launch tube with an orange warhead peeking out and little fins
    barrel.geometry = geo.tube;
    barrel.position.x = 0.3;
    muzzle.geometry = geo.tubeTip;
    muzzle.material = rocketTipMat;
    muzzle.rotation.z = -Math.PI / 2;
    muzzle.position.x = 0.57;
    for (const s of [-1, 1]) {
      const f = new THREE.Mesh(geo.fin, barrelMat);
      f.position.set(0.14, 0.09, s * 0.1);
      turret.add(f);
    }
  } else if (w === 'boomerang') {
    // « Le Boomerang » (iteration 89): a short barrel, and a boomerang waiting on the back deck (it hides while its twins are out)
    barrel.geometry = geo.shortBarrel;
    barrel.position.x = 0.26;
    muzzle.position.x = 0.42;
    boomRest = buildBoomerang(0.95, info.color);
    boomRest.position.set(-0.26, 0.4, 0);
    hull.add(boomRest);
  } else if (w === 'tromblon') {
    // « Le Tromblon » (iteration 103): a short brass-hooped pipe flaring into a trumpet bell, and a little bag of marbles on the back deck
    barrel.geometry = trombGeo.pipe;
    barrel.position.x = 0.27;
    muzzle.geometry = trombGeo.bell;
    muzzle.rotation.z = Math.PI / 2;
    muzzle.position.x = 0.47;
    const rim = new THREE.Mesh(trombGeo.rim, brassMat);
    rim.rotation.y = Math.PI / 2;
    rim.position.set(0.55, 0.09, 0);
    const hoop = new THREE.Mesh(geo.collar, brassMat);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.set(0.2, 0.09, 0);
    turret.add(rim, hoop);
    const bag = new THREE.Mesh(trombGeo.bag, new THREE.MeshStandardMaterial({ color: 0xb98a55, roughness: 0.9 }));
    bag.scale.set(1, 0.75, 1);
    bag.position.set(-0.3, 0.42, 0.12);
    hull.add(bag);
    MARBLE_TINTS.slice(0, 3).forEach((c, i) => {
      const m = new THREE.Mesh(trombGeo.marble, marbleMat(c));
      m.scale.setScalar(0.6);
      m.position.set(-0.26 + i * 0.05, 0.5, 0.06 + i * 0.05);
      hull.add(m);
    });
  } else if (w === 'bulles') {
    // « Le Lance-bulles » (iteration 112): a wide nozzle ringed in the player's colour, and a tub of soapy water on the back deck
    barrel.geometry = soapGeo.nozzle;
    barrel.position.x = 0.27;
    muzzle.visible = false;
    const ring = new THREE.Mesh(soapGeo.ring, new THREE.MeshStandardMaterial({ color: info.color, roughness: 0.45 }));
    ring.rotation.y = Math.PI / 2;
    ring.position.set(0.41, 0.09, 0);
    turret.add(ring);
    const tub = new THREE.Mesh(soapGeo.tub, soapTub);
    tub.position.set(-0.28, 0.42, 0);
    hull.add(tub);
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(soapGeo.suds, soapSuds);
      f.position.set(-0.28 + Math.cos(i * 1.6) * 0.06, 0.5 + (i % 2) * 0.02, Math.sin(i * 1.6) * 0.06);
      f.scale.setScalar(0.8 + (i % 3) * 0.2);
      hull.add(f);
    }
    const tiny = buildSoap();
    tiny.scale.setScalar(0.07);
    tiny.position.set(-0.25, 0.62, 0.05);
    hull.add(tiny);
  } else if (w === 'balle') {
    // « La Balle magique » (iteration 127): a short fat launcher with a rubber lip at the player's colour, and a string net of striped balls on the back deck
    barrel.geometry = balleGeo.pipe;
    barrel.position.x = 0.25;
    muzzle.visible = false;
    const lip = new THREE.Mesh(balleGeo.lip, balleMat(info.color));
    lip.rotation.y = Math.PI / 2;
    lip.position.set(0.39, 0.09, 0);
    turret.add(lip);
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(balleGeo.ball, balleMat(info.color));
      const st = new THREE.Mesh(balleGeo.stripe, balleStripeMat);
      st.rotation.x = Math.PI / 2 + i;
      b.add(st);
      b.scale.setScalar(0.62);
      b.position.set(-0.3 + (i === 2 ? 0.05 : 0), 0.47 + (i === 2 ? 0.08 : 0), i === 2 ? 0 : (i ? 0.06 : -0.06));
      b.castShadow = i === 0;
      hull.add(b);
    }
    const net = new THREE.Mesh(balleGeo.net, balleNetMat);
    net.scale.set(1.15, 0.9, 1.15);
    net.position.set(-0.29, 0.5, 0);
    hull.add(net);
  } else if (w === 'avion') {
    // « L’Avion en papier » (iteration 121): a short flat launcher (a slot ringed in the player's colour), a stack of sheets on the back deck and a plane ready on top
    barrel.scale.set(1, 0.75, 1);
    barrel.position.x = 0.27;
    muzzle.visible = false;
    const slot = new THREE.Mesh(planeGeo.slot, new THREE.MeshStandardMaterial({ color: info.color, roughness: 0.5 }));
    slot.position.set(0.46, 0.09, 0);
    turret.add(slot);
    for (let i = 0; i < 5; i++) {
      const sh = new THREE.Mesh(planeGeo.sheet, planePaper);
      sh.position.set(-0.27, 0.41 + i * 0.014, 0);
      sh.rotation.y = (i % 2 ? 1 : -1) * 0.08 * (i % 3);
      sh.castShadow = i === 0;
      hull.add(sh);
    }
    const ready = buildPlane(info.color, 0.55);
    ready.position.set(-0.26, 0.5, 0);
    ready.rotation.y = 0.3;
    hull.add(ready);
  } else if (w === 'obusier') {
    // « L’Obusier » (iteration 95): no straight barrel, a fat tube raised toward the sky (brass hoops, the player's colour on its lip) and two cannonballs on the back deck
    barrel.visible = false;
    muzzle.visible = false;
    const pivot = new THREE.Group();
    pivot.position.set(0.06, 0.1, 0);
    pivot.rotation.z = MORTAR_TILT * 0.85;
    const pipe = new THREE.Mesh(mortarGeo.tube, barrelMat);
    pipe.rotation.z = -Math.PI / 2;
    pipe.position.x = 0.18;
    pipe.scale.set(0.9, 0.85, 0.9);
    const lip = new THREE.Mesh(mortarGeo.lip, new THREE.MeshStandardMaterial({ color: info.color, roughness: 0.5 }));
    lip.rotation.y = Math.PI / 2;
    lip.position.x = 0.35;
    lip.scale.setScalar(0.9);
    pivot.add(pipe, lip);
    const hoop = new THREE.Mesh(mortarGeo.hoop, brassMat);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.x = 0.12;
    hoop.scale.setScalar(0.9);
    pivot.add(hoop);
    turret.add(pivot);
    for (const z of [-0.09, 0.09]) {
      const b = new THREE.Mesh(mortarGeo.ball, cannonballMat);
      b.position.set(-0.32, 0.43, z);
      hull.add(b);
    }
  } else if (w === 'sapeur') {
    // stubby barrel, and a rack of spare mines on the back deck
    barrel.geometry = geo.shortBarrel;
    barrel.position.x = 0.26;
    muzzle.position.x = 0.42;
    for (const z of [-0.17, 0, 0.17]) {
      const m = new THREE.Mesh(geo.rackMine, rackMineMat);
      m.position.set(-0.3, 0.39, z);
      hull.add(m);
    }
  }
  const ranks = info.kind === 'player' && Array.isArray(info.sk) ? info.sk.reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  for (let i = 0; i < Math.min(3, Math.ceil(ranks / 3)); i++) {
    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(chevronGeo, chevronMat);
      arm.rotation.y = s * 0.7;
      arm.position.set(0.25 + i * 0.065, 0.385, s * 0.05);
      hull.add(arm);
    }
  }
  let armorGroup: THREE.Group | undefined;
  const lampMat = new THREE.MeshBasicMaterial({ color: info.kind === 'player' ? LAMP_PLAYER : LAMP_ENEMY });
  const lamp = new THREE.Mesh(geo.lamp, lampMat);
  lamp.position.set(0.2, 0.1, 0.12);
  lamp.visible = false;
  turret.add(dome, cap, barrel, muzzle, lamp);
  let rivalKey: THREE.Group | undefined;
  if (info.kind === 'player' && isRivalId(info.pid)) {
    // a versus rival driven by the computer (iteration 17): a wind-up robot's antenna with a glowing bead, and a key in its back
    const post = new THREE.Mesh(rivalGeo.post, rivalMetalMat);
    post.position.set(-0.08, 0.32, 0);
    const bead = new THREE.Mesh(rivalGeo.bead, rivalBeadMat);
    bead.position.set(-0.08, 0.5, 0);
    turret.add(post, bead);
    const key = new THREE.Group();
    const shaft = new THREE.Mesh(rivalGeo.shaft, rivalMetalMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = -0.06;
    key.add(shaft);
    for (const s of [-1, 1]) {
      const loop = new THREE.Mesh(rivalGeo.loop, rivalMetalMat);
      loop.position.set(-0.14, 0, s * 0.08);
      key.add(loop);
    }
    key.position.set(-0.46, 0.3, 0);
    hull.add(key);
    rivalKey = key;
  }
  root.add(hull, turret);
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; }
  });
  const scale = tankRadius(info.kind) / TANK_R;
  const view: TankView = { info, root, hull, turret, lastMarkX: NaN, lastMarkY: NaN, wasAlive: true, recoil: 0, materials: [bodyMat, topMat, barrelMat], scale, hit: 0, lamp, lampMat, alertT: 0, key: rivalKey, boomRest };
  if (info.kind !== 'player') {
    const alert = new THREE.Sprite(alertMat);
    alert.position.y = 0.95 * scale + 0.35;
    alert.visible = false;
    alert.renderOrder = 5;
    root.add(alert);
    view.alert = alert;
  }
  if (info.kind === 'steel') {
    // a toy ironclad: a sloped front plate, side skirts and an octagonal collar, all riveted
    const armor = new THREE.Group();
    const front = new THREE.Mesh(geo.glacis, plateMat);
    front.position.set(0.42, 0.26, 0);
    front.rotation.z = -0.35;
    armor.add(front);
    for (const z of [-0.41, 0.41]) {
      const sk = new THREE.Mesh(geo.skirt, plateMat);
      sk.position.set(0, 0.2, z);
      armor.add(sk);
      for (const x of [-0.32, -0.1, 0.12, 0.34]) {
        const rv = new THREE.Mesh(geo.rivet, rivetMat);
        rv.position.set(x, 0.24, z + Math.sign(z) * 0.03);
        armor.add(rv);
      }
    }
    for (const z of [-0.22, 0, 0.22]) {
      const rv = new THREE.Mesh(geo.rivet, rivetMat);
      rv.position.set(0.5, 0.31, z);
      armor.add(rv);
    }
    hull.add(armor);
    const collar = new THREE.Mesh(geo.mantlet, plateMat);
    collar.position.y = 0.03;
    collar.name = 'collar';
    turret.add(collar);
    armorGroup = armor;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'boss') {
    // a big toy general: golden crown on the turret, studs and two little side guns on the hull
    const band = new THREE.Mesh(geo.band, goldMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.13;
    turret.add(band);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const sp = new THREE.Mesh(geo.spike, goldMat);
      sp.position.set(Math.cos(a) * 0.2, 0.2, Math.sin(a) * 0.2);
      turret.add(sp);
    }
    for (const [sx, sz] of [[0.36, 0.26], [0.36, -0.26], [-0.36, 0.26], [-0.36, -0.26]]) {
      const st = new THREE.Mesh(geo.stud, goldMat);
      st.position.set(sx, 0.37, sz);
      hull.add(st);
    }
    for (const z of [-0.2, 0.2]) {
      const g = new THREE.Mesh(geo.sideGun, barrelMat);
      g.rotation.z = Math.PI / 2;
      g.position.set(0.48, 0.3, z);
      hull.add(g);
    }
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'drill') {
    // a toy mining machine: a big steel drill bit at the front, exhaust stacks at the back, a miner's lamp
    const bit = new THREE.Group();
    const cone = new THREE.Mesh(geo.bit, steelBitMat);
    cone.rotation.z = -Math.PI / 2;
    bit.add(cone);
    for (let i = 0; i < 4; i++) {
      // little ridges that make the spin readable
      const r = new THREE.Mesh(geo.bitRidge, barrelMat);
      const u = (i + 0.5) / 4;
      r.scale.setScalar(0.21 * (1 - u) + 0.01);
      r.position.x = -0.25 + u * 0.5;
      r.rotation.y = Math.PI / 2 + 0.35;
      bit.add(r);
    }
    bit.position.set(0.62, 0.22, 0);
    hull.add(bit);
    for (const z of [-0.18, 0.18]) {
      const st = new THREE.Mesh(geo.stack, barrelMat);
      st.position.set(-0.32, 0.45, z);
      hull.add(st);
    }
    lamp.visible = true;
    lampMat.color.setHex(0xfff1a0);
    lamp.position.set(0.2, 0.2, 0);
    const mound = new THREE.Group();
    const hump = new THREE.Mesh(geo.mound, dirtMat);
    hump.scale.set(1, 0.38, 1);
    mound.add(hump);
    for (let i = 0; i < 7; i++) {
      const c = new THREE.Mesh(geo.clod, i % 2 ? dirtDarkMat : dirtMat);
      const a = (i / 7) * Math.PI * 2;
      c.position.set(Math.cos(a) * 0.55, 0.05, Math.sin(a) * 0.55);
      c.rotation.set(a, a * 2, 0);
      mound.add(c);
    }
    mound.visible = false;
    root.add(mound);
    view.bit = bit;
    view.mound = mound;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'thunder') {
    const rod = new THREE.Mesh(thunderGeo.rod, copperMat);
    rod.position.set(-0.08, 0.36, 0);
    turret.add(rod);
    for (const h of [0.22, 0.32, 0.42]) {
      const c = new THREE.Mesh(thunderGeo.coil, copperMat);
      c.rotation.x = Math.PI / 2;
      c.position.set(-0.08, h, 0);
      turret.add(c);
    }
    const ballMat = new THREE.MeshStandardMaterial({ color: 0xbfe0ff, roughness: 0.2, metalness: 0.3, emissive: 0x4f8dff, emissiveIntensity: 0.5 });
    const ball = new THREE.Mesh(thunderGeo.ball, ballMat);
    ball.position.set(-0.08, 0.68, 0);
    turret.add(ball);
    // zigzag stripes on both flanks: a lightning bolt painted on the toy
    for (const z of [-0.305, 0.305]) {
      [[-0.2, 0.26, 0.5], [-0.06, 0.22, -0.5], [0.08, 0.26, 0.5], [0.22, 0.22, -0.5]].forEach(([x, y, r]) => {
        const st = new THREE.Mesh(thunderGeo.stripe, stripeMat);
        st.position.set(x, y + 0.02, z);
        st.rotation.z = r;
        hull.add(st);
      });
    }
    const cloud = new THREE.Group();
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xdde4f0, roughness: 1, transparent: true, opacity: 0.94 });
    for (const [x, y, z, r] of [[0, 0, 0, 0.34], [0.3, -0.06, 0.08, 0.25], [-0.3, -0.05, -0.05, 0.27], [0.08, 0.1, -0.22, 0.22], [-0.1, -0.02, 0.25, 0.23]]) {
      const p = new THREE.Mesh(thunderGeo.puff, cloudMat);
      p.position.set(x, y, z);
      p.scale.set(r, r * 0.8, r);
      p.castShadow = true;
      cloud.add(p);
    }
    cloud.position.y = 2.2;
    cloud.userData.mat = cloudMat;
    root.add(cloud);
    view.cloud = cloud;
    view.rodBall = ballMat;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'sower') {
    // a toy seed drill: a wooden hopper full of golden grains on the back deck, a green sprout on the turret
    const hopper = new THREE.Group();
    const bin = new THREE.Mesh(sowerGeo.hopper, hopperMat);
    const bottom = new THREE.Mesh(sowerGeo.hopperBottom, hopperMat);
    bottom.rotation.x = Math.PI / 2;
    bottom.position.y = -0.14;
    hopper.add(bin, bottom);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4, r = i ? 0.1 + (i % 3) * 0.035 : 0;
      const g = new THREE.Mesh(sowerGeo.grain, grainMat);
      g.position.set(Math.cos(a) * r, 0.1 + (i % 2) * 0.03, Math.sin(a) * r);
      hopper.add(g);
    }
    hopper.position.set(-0.28, 0.6, 0);
    hull.add(hopper);
    const stem = new THREE.Mesh(sowerGeo.stem, leafMat);
    stem.position.set(-0.05, 0.25, 0);
    turret.add(stem);
    for (const z of [-1, 1]) {
      const leaf = new THREE.Mesh(sowerGeo.leaf, leafMat);
      leaf.scale.set(0.5, 0.25, 1);
      leaf.position.set(-0.05, 0.35, z * 0.08);
      leaf.rotation.x = z * 0.5;
      turret.add(leaf);
    }
    view.hopper = hopper;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'mason') {
    // a toy builder: bricks of cork stacked on the back deck, a yellow crane with a block on its hook, a trowel up front
    for (const [x, y, z] of [[-0.3, 0.42, -0.13], [-0.3, 0.42, 0.03], [-0.3, 0.51, -0.05]]) {
      const b = new THREE.Mesh(geo.brick, masonCorkMat);
      b.position.set(x, y, z);
      hull.add(b);
    }
    const crane = new THREE.Group();
    crane.position.set(-0.2, 0.37, 0.2);
    const post = new THREE.Mesh(geo.post, craneMat);
    post.position.y = 0.21;
    const boom = new THREE.Mesh(geo.boom, craneMat);
    boom.position.set(0.18, 0.41, 0);
    const cable = new THREE.Mesh(geo.cable, barrelMat);
    cable.position.set(0.4, 0.33, 0);
    const hook = new THREE.Mesh(geo.hookBlock, masonCorkMat);
    hook.position.set(0.4, 0.2, 0);
    hook.name = 'hook';
    crane.add(post, boom, cable, hook);
    hull.add(crane);
    const trowel = new THREE.Mesh(geo.trowel, steelBitMat);
    trowel.position.set(0.5, 0.2, 0);
    trowel.rotation.z = -0.3;
    hull.add(trowel);
    view.crane = crane;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'thief') {
    const sack = new THREE.Group();
    sack.position.set(-0.32, 0.44, 0);
    const bag = new THREE.Mesh(sackGeo, sackMat);
    bag.scale.set(1, 0.85, 1.1);
    const knot = new THREE.Mesh(knotGeo, ropeMat);
    knot.position.y = 0.17;
    knot.rotation.x = Math.PI / 2;
    const coin = new THREE.Mesh(coinGeo, coinMat);
    coin.position.set(0.03, 0.2, 0.04);
    coin.rotation.set(0.9, 0, 0.4);
    sack.add(bag, knot, coin);
    hull.add(sack);
    const mask = new THREE.Mesh(maskGeo, maskMat);
    mask.position.y = 0.07;
    turret.add(mask);
    view.sack = sack;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'rampart') {
    const shieldMat = new THREE.MeshStandardMaterial({ color: 0xf0b445, roughness: 0.3, metalness: 0.6, side: THREE.DoubleSide, emissive: 0xffc850, emissiveIntensity: 0.2 });
    const plate = new THREE.Mesh(rampartGeo.plate, shieldMat);
    plate.position.y = 0.04;
    const lip = new THREE.Mesh(rampartGeo.lip, shieldMat);
    lip.rotation.x = -Math.PI / 2;
    lip.position.y = 0.24;
    turret.add(plate, lip);
    for (const y of [-0.16, 0.245]) {
      // a bronze rim along the top and the bottom edge
      const holder = new THREE.Group();
      holder.rotation.y = RAMPART_ARC;
      holder.position.y = y;
      const rim = new THREE.Mesh(rampartGeo.rim, rampartRimMat);
      rim.rotation.x = Math.PI / 2;
      holder.add(rim);
      turret.add(holder);
    }
    const boss = new THREE.Mesh(rampartGeo.boss, rampartRimMat);
    boss.position.set(0.51, 0.04, 0);
    turret.add(boss);
    for (const a of [-0.8, -0.4, 0.4, 0.8]) {
      const stud = new THREE.Mesh(rampartGeo.stud, rampartRimMat);
      stud.position.set(Math.cos(a) * 0.51, 0.04 + (Math.abs(a) > 0.5 ? 0.1 : -0.1), Math.sin(a) * 0.51);
      turret.add(stud);
    }
    const crest = new THREE.Mesh(rampartGeo.crest, shieldMat);
    crest.position.set(-0.05, 0.27, 0);
    turret.add(crest);
    view.shieldMat = shieldMat;
    view.shieldGlow = 0;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'magnet') {
    const horseshoe = new THREE.MeshStandardMaterial({ color: 0xe03a32, roughness: 0.35, metalness: 0.3, emissive: 0x7fc8ff, emissiveIntensity: 0 });
    const g = new THREE.Group();
    g.position.set(-0.04, 0.29, 0);
    g.scale.setScalar(1.45);
    const inner = new THREE.Group();
    inner.rotation.y = Math.PI / 2;
    const shoe = new THREE.Mesh(magnetGeo.shoe, horseshoe);
    shoe.rotation.x = -Math.PI / 2;
    inner.add(shoe);
    g.add(inner);
    for (const z of [-0.15, 0.15]) {
      const pole = new THREE.Mesh(magnetGeo.pole, magnetPoleMat);
      pole.position.set(0.05, 0, z);
      g.add(pole);
    }
    turret.add(g);
    const fieldMat = new THREE.MeshBasicMaterial({ color: 0x2f8cff, transparent: true, opacity: 0, depthWrite: false });
    const field = new THREE.Mesh(magnetGeo.field, fieldMat);
    field.rotation.x = -Math.PI / 2;
    field.position.y = 0.03;
    const ripple = new THREE.Mesh(magnetGeo.ripple, fieldMat.clone());
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.y = 0.035;
    const orbit = new THREE.Group();
    orbit.position.y = 0.95;
    const held: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(magnetGeo.shell, magnetShellMat);
      m.position.set(Math.cos((i / 6) * Math.PI * 2) * 0.3, 0, Math.sin((i / 6) * Math.PI * 2) * 0.3);
      m.visible = false;
      orbit.add(m);
      held.push(m);
    }
    root.add(field, ripple, orbit);
    view.magnet = { field, ripple, orbit, held, horseshoe, on: 0, flash: 0 };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh && o !== field && o !== ripple) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'frost') {
    const flake = new THREE.Group();
    flake.position.set(-0.03, 0.27, 0);
    for (let k = 0; k < 3; k++) {
      const arm = new THREE.Group();
      arm.rotation.y = (k * Math.PI) / 3;
      arm.add(new THREE.Mesh(frostGeo.arm, frostCrystalMat));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        // little twigs near each tip, as on a real snowflake
        const tw = new THREE.Mesh(frostGeo.twig, frostCrystalMat);
        tw.position.set(sx * 0.19, 0, sz * 0.035);
        tw.rotation.y = sx * sz * 0.8;
        arm.add(tw);
      }
      flake.add(arm);
    }
    const gem = new THREE.Mesh(frostGeo.gem, frostCrystalMat);
    gem.position.y = 0.05;
    flake.add(gem);
    turret.add(flake);
    for (const z of [-0.38, 0.38]) {
      const blade = new THREE.Mesh(frostGeo.blade, skateMat);
      blade.position.set(0, 0.03, z);
      hull.add(blade);
    }
    for (const x of [-0.3, -0.1, 0.1, 0.3]) {
      // icicles hanging along the front and back of the hull
      for (const z of [-0.29, 0.29]) {
        const ic = new THREE.Mesh(frostGeo.icicle, frostCrystalMat);
        ic.rotation.z = Math.PI;
        ic.position.set(x, 0.3, z * 1.12);
        ic.scale.y = 0.7 + ((x * 7 + z * 3) % 0.3);
        hull.add(ic);
      }
    }
    view.flake = flake;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'mortar') {
    // no straight gun: a stubby tube raised toward the sky, bound with brass hoops, and spare cannonballs on the back
    barrel.visible = false;
    muzzle.visible = false;
    const tube = new THREE.Group();
    tube.position.set(0.04, 0.1, 0);
    const pivot = new THREE.Group();
    pivot.rotation.z = MORTAR_TILT;
    const pipe = new THREE.Mesh(mortarGeo.tube, barrelMat);
    pipe.rotation.z = -Math.PI / 2;
    pipe.position.x = 0.2;
    const lip = new THREE.Mesh(mortarGeo.lip, barrelMat);
    lip.rotation.y = Math.PI / 2;
    lip.position.x = 0.4;
    pivot.add(pipe, lip);
    for (const x of [0.08, 0.28]) {
      const hoop = new THREE.Mesh(mortarGeo.hoop, brassMat);
      hoop.rotation.y = Math.PI / 2;
      hoop.position.x = x;
      pivot.add(hoop);
    }
    tube.add(pivot);
    turret.add(tube);
    for (const [x, y, z] of [[-0.33, 0.43, -0.09], [-0.33, 0.43, 0.09], [-0.2, 0.43, 0], [-0.28, 0.57, 0]]) {
      const b = new THREE.Mesh(mortarGeo.ball, cannonballMat);
      b.position.set(x, y, z);
      hull.add(b);
    }
    view.tube = tube;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'watcher') {
    // a short rocket tube under a lighthouse: the tower, a cream band, the deck, the lantern room and its lens, a brass roof
    barrel.geometry = geo.tube;
    barrel.position.x = 0.28;
    muzzle.visible = false;
    dome.visible = false;
    cap.visible = false;
    const tower = new THREE.Group();
    const tw = new THREE.Mesh(watchGeo.tower, bodyMat);
    tw.position.y = 0.2;
    const band = new THREE.Mesh(watchGeo.band, watchBandMat);
    band.position.y = 0.2;
    const deck = new THREE.Mesh(watchGeo.deck, barrelMat);
    deck.position.y = 0.395;
    const glass = new THREE.MeshStandardMaterial({ color: 0xfff2b8, emissive: 0xffd860, emissiveIntensity: 1.2, roughness: 0.15, transparent: true, opacity: 0.92 });
    const room = new THREE.Mesh(watchGeo.glass, glass);
    room.position.y = 0.495;
    const roof = new THREE.Mesh(watchGeo.roof, brassMat);
    roof.position.y = 0.665;
    const knob = new THREE.Mesh(watchGeo.knob, brassMat);
    knob.position.y = 0.77;
    const lensMat = new THREE.MeshBasicMaterial({ color: 0xfff6c8 });
    const lens = new THREE.Mesh(watchGeo.lens, lensMat);
    lens.position.set(0.14, 0.495, 0);
    tower.add(tw, band, deck, room, roof, knob, lens);
    tower.scale.setScalar(1.2);
    turret.add(tower);
    // the beam on the floor: a fan of triangles around the tank, rebuilt each frame (see tankWatcher)
    const pos = new Float32Array((BEAM_RAYS + 2) * 3), col = new Float32Array((BEAM_RAYS + 2) * 4);
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    bg.setAttribute('color', new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage));
    const idx: number[] = [];
    for (let i = 1; i <= BEAM_RAYS; i++) idx.push(0, i + 1, i);
    bg.setIndex(idx);
    const beam = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
    beam.renderOrder = 3;
    beam.frustumCulled = false;
    view.lantern = { glass, lens: lensMat, beam, pos, col, red: 0, reach: WATCH_RANGE };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh && o !== room) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'spectre') {
    // a ghost sheet floating over the turret, its eyes and round mouth facing the barrel
    const g = new THREE.Group();
    g.position.set(-0.02, 0.1, 0);
    const sheet = new THREE.Mesh(spectreGeo.sheet, sheetMat);
    const eyes = spookEyeMat.clone(); // its own: they flash when it fires
    g.userData.eyes = eyes;
    g.add(sheet);
    for (const z of [-0.09, 0.09]) {
      const eye = new THREE.Mesh(spectreGeo.eye, eyes);
      eye.scale.set(0.6, 1.25, 1);
      eye.position.set(0.235, 0.2, z);
      g.add(eye);
    }
    const mouth = new THREE.Mesh(spectreGeo.mouth, eyes);
    mouth.rotation.y = Math.PI / 2;
    mouth.position.set(0.255, 0.09, 0);
    g.add(mouth);
    turret.add(g);
    view.sheet = g;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'conjurer' || info.kind === 'magus') {
    // a top hat on the turret, and a wand held up on its left, a golden star at its tip
    const magus = info.kind === 'magus'; // « Le Grand Illusionniste » (iteration 60): a taller hat with a golden band, and a cape
    const hat = new THREE.Group();
    const brim = new THREE.Mesh(conjGeo.brim, topHatMat);
    const crown = new THREE.Mesh(magus ? magusGeo.tall : conjGeo.crown, topHatMat);
    crown.position.y = magus ? 0.18 : 0.13;
    const ribbon = new THREE.Mesh(conjGeo.ribbon, magus ? goldMat : ribbonMat);
    ribbon.position.y = 0.04;
    hat.add(brim, crown, ribbon);
    if (magus) {
      const badge = new THREE.Mesh(magusGeo.star, goldMat);
      badge.position.set(0.145, 0.05, 0);
      badge.rotation.y = Math.PI / 2;
      hat.add(badge);
      const cape = new THREE.Group();
      cape.add(new THREE.Mesh(magusGeo.cape, capeMat));
      for (const [a, y] of [[1.25, 0.06], [1.5, -0.08], [1.75, 0.04], [1.38, -0.02], [1.62, 0.1]]) {
        const st = new THREE.Mesh(magusGeo.star, goldMat);
        const th = a * Math.PI;
        st.position.set(Math.sin(th) * 0.47, y, Math.cos(th) * 0.47);
        st.rotation.y = th;
        cape.add(st);
      }
      const collar = new THREE.Mesh(magusGeo.collar, goldMat);
      collar.rotation.set(Math.PI / 2, 0, Math.PI / 2);
      collar.position.set(-0.02, 0.17, 0);
      cape.add(collar);
      cape.position.set(-0.04, 0.33, 0);
      hull.add(cape);
    }
    hat.position.set(-0.05, 0.16, 0);
    turret.add(hat);
    const wand = new THREE.Group();
    const stick = new THREE.Mesh(conjGeo.wand, topHatMat);
    const tip = new THREE.Mesh(conjGeo.tip, wandTipMat);
    const starMat = new THREE.MeshStandardMaterial({ color: 0xffd34d, emissive: 0xffb000, emissiveIntensity: 0.3, roughness: 0.35, metalness: 0.3 });
    const star = new THREE.Mesh(conjGeo.star, starMat);
    star.position.x = 0.4;
    star.rotation.y = Math.PI / 2;
    wand.add(stick, tip, star);
    wand.userData.star = star;
    wand.userData.mat = starMat;
    wand.position.set(0, 0.12, -0.24);
    wand.rotation.y = 0.5;
    wand.rotation.z = 0.5;
    turret.add(wand);
    view.hat = hat;
    view.wand = wand;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'miller') {
    // the sack of flour on the back deck, tied with twine, and a floppy white cap on the turret
    const sack = new THREE.Group();
    const bag = new THREE.Mesh(millerGeo.sack, burlapMat);
    const knot = new THREE.Mesh(millerGeo.knot, twineMat);
    knot.position.y = 0.17;
    sack.add(bag, knot);
    sack.position.set(-0.3, 0.47, 0);
    sack.rotation.z = 0.25;
    hull.add(sack);
    view.flourSack = sack;
    const capG = new THREE.Group();
    const top = new THREE.Mesh(millerGeo.cap, millerCapMat);
    top.position.set(-0.02, 0.0, 0);
    const band = new THREE.Mesh(millerGeo.band, millerCapMat);
    capG.add(top, band);
    capG.position.set(-0.04, 0.15, 0);
    capG.rotation.z = 0.18;
    turret.add(capG);
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'scrap') {
    // the crane: a yellow post on the back deck, its steel boom reaching backward, and the magnet on its cable
    const post = new THREE.Mesh(scrapGeo.post, craneYellowMat);
    post.position.set(-0.24, 0.62, HOOK_AT.z);
    const boom = new THREE.Mesh(scrapGeo.boom, craneSteelMat);
    boom.position.set((-0.24 + HOOK_AT.x) / 2, (0.8 + HOOK_AT.y) / 2, HOOK_AT.z);
    boom.rotation.z = -Math.atan2(HOOK_AT.y - 0.8, HOOK_AT.x + 0.24);
    boom.scale.x = Math.hypot(HOOK_AT.x + 0.24, HOOK_AT.y - 0.8) / 0.46 + 0.1;
    const hook = new THREE.Group();
    hook.position.set(HOOK_AT.x, HOOK_AT.y, HOOK_AT.z);
    const cable = new THREE.Mesh(scrapGeo.cable, craneSteelMat);
    cable.scale.y = HOOK_CABLE;
    const mag = new THREE.Group();
    mag.position.y = -HOOK_CABLE - 0.035;
    const disc = new THREE.Mesh(scrapGeo.magnet, craneSteelMat);
    const rim = new THREE.Mesh(scrapGeo.rim, magnetRimMat);
    rim.rotation.x = Math.PI / 2;
    mag.add(disc, rim);
    // the mine it carries, stuck under the magnet (shown while it holds one)
    const mine = new THREE.Group();
    const base = new THREE.Mesh(geo.mineBase, heldMineMat);
    base.position.y = -0.09;
    const top = new THREE.Mesh(geo.mineTop, heldMineTopMat);
    top.rotation.x = Math.PI;
    top.scale.y = 0.6;
    top.position.y = -0.13;
    const led = new THREE.Mesh(geo.mineLed, heldLedMat);
    led.position.y = -0.2;
    mine.add(base, top, led);
    mine.visible = false;
    mag.add(mine);
    hook.add(cable, mag);
    hook.userData.mine = mine;
    hook.userData.mag = mag;
    hull.add(post, boom, hook);
    // a spare tyre and a few bolts of scrap on the front deck
    const tyre = new THREE.Mesh(scrapGeo.tyre, tyreMat);
    tyre.rotation.x = Math.PI / 2;
    tyre.position.set(-0.22, 0.45, -0.17);
    hull.add(tyre);
    for (const [x, z, a] of [[0.3, 0.2, 0.4], [0.33, -0.18, 1.2]]) {
      const b = new THREE.Mesh(scrapGeo.bolt, craneSteelMat);
      b.position.set(x, 0.43, z);
      b.rotation.set(Math.PI / 2, 0, a);
      hull.add(b);
    }
    view.hook = hook;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'fisher') {
    // a fishing rod raised over the turret, its reel, the line and the float bobbing at the end; a yellow oilskin hat
    const rod = new THREE.Group();
    const pole = new THREE.Mesh(fishGeo.rod, fishRodMat);
    const reel = new THREE.Mesh(fishGeo.reel, fishReelMat);
    reel.rotation.x = Math.PI / 2;
    reel.position.set(0, 0.12, 0.03);
    rod.add(pole, reel);
    rod.position.set(-0.14, 0.16, 0.17);
    rod.rotation.z = -0.75;
    turret.add(rod);
    const bob = new THREE.Group();
    const line = new THREE.Mesh(fishGeo.line, fishLineMat);
    line.scale.y = 0.42;
    const fl = new THREE.Group();
    const low = new THREE.Mesh(fishGeo.float, floatMat);
    const top = new THREE.Mesh(fishGeo.floatTop, floatTopMat);
    top.position.y = 0.002;
    fl.add(low, top);
    fl.position.y = -0.46;
    bob.add(line, fl);
    bob.position.set(0, 0.86, 0);
    rod.add(bob);
    view.bob = bob;
    const hat = new THREE.Group();
    const brim = new THREE.Mesh(fishGeo.brim, oilskinMat);
    const crown = new THREE.Mesh(fishGeo.crown, oilskinMat);
    crown.position.y = 0.01;
    hat.add(brim, crown);
    hat.position.set(-0.05, 0.2, 0);
    hat.rotation.z = 0.12;
    turret.add(hat);
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'gardener') {
    // « Le Jardinier » (iteration 86): garden shears on the nose of the hull (two blades on a pivot, their red handles
    // tucked under the front), a terracotta pot on the back with a little box shrub in it
    const blades: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(0.4, 0.29 + side * 0.012, 0);
      const bl = new THREE.Mesh(gardenGeo.blade, bladeMat);
      bl.position.x = 0.15;
      g.add(bl);
      const hd = new THREE.Mesh(gardenGeo.handle, handleMat);
      hd.position.x = -0.05;
      g.add(hd);
      g.userData.side = side;
      g.rotation.y = side * 0.12;
      hull.add(g);
      blades.push(g);
    }
    const pv = new THREE.Mesh(gardenGeo.pivot, bladeMat);
    pv.position.set(0.4, 0.29, 0);
    hull.add(pv);
    view.shears = blades;
    const pot = new THREE.Group();
    pot.position.set(-0.3, 0.37, 0);
    const pt = new THREE.Mesh(gardenGeo.pot, potMat);
    pt.position.y = 0.065;
    const rim = new THREE.Mesh(gardenGeo.rim, potMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.13;
    pot.add(pt, rim);
    const shrub = new THREE.Group();
    shrub.position.y = 0.14;
    for (const [x, y, z, sc, m] of [[0, 0.07, 0, 1.15, shrubMat], [0.05, 0.12, 0.04, 0.8, shrubMat2], [-0.04, 0.13, -0.04, 0.75, shrubMat], [0.01, 0.18, -0.01, 0.6, shrubMat2]] as const) {
      const lf = new THREE.Mesh(gardenGeo.leaf, m);
      lf.position.set(x, y, z);
      lf.scale.setScalar(sc);
      shrub.add(lf);
    }
    pot.add(shrub);
    hull.add(pot);
    view.shrub = shrub;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'launcher' || info.kind === 'spinner') {
    // « Le Lanceur » (iteration 88): candy stripes across the deck, a brass gear cradle on the turret with a little top in
    // it (pink cap, blue ring), and the pull cord coming out of the cradle's side, a red T-handle at its end.
    // « Le Grand Lanceur » (iteration 92): golden stripes, a giant top (blue cap, pink band) under a golden crown, and
    // three spare tops waiting on its back deck
    const grand = info.kind === 'spinner';
    for (const x of grand ? [-0.26, -0.13, 0.13] : [-0.2, 0.2]) {
      const st = new THREE.Mesh(launchGeo.stripe, grand ? spinGoldMat : launchStripeMat);
      st.position.set(x, 0.385, 0);
      hull.add(st);
    }
    const cradle = new THREE.Group();
    cradle.position.set(-0.05, 0.19, 0);
    const ring = new THREE.Mesh(launchGeo.ring, launchBrassMat);
    ring.rotation.x = Math.PI / 2;
    cradle.add(ring);
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const tt = new THREE.Mesh(launchGeo.tooth, launchBrassMat);
      tt.position.set(Math.cos(a) * 0.125, 0, Math.sin(a) * 0.125);
      tt.rotation.y = -a;
      cradle.add(tt);
    }
    const mini = new THREE.Group();
    mini.add(new THREE.Mesh(launchGeo.miniBody, topWood), new THREE.Mesh(launchGeo.miniCap, topPaint(grand ? SPIN_TOP : LAUNCH_PINK)));
    const band = new THREE.Mesh(launchGeo.ring, topPaint(grand ? LAUNCH_PINK : 0x3d7bff));
    band.rotation.x = Math.PI / 2;
    band.scale.set(1.2, 1.2, 0.6);
    band.position.y = 0.125;
    mini.add(band);
    const knob = new THREE.Mesh(launchGeo.miniKnob, topPaint(0xffc93a));
    knob.position.y = 0.2;
    mini.add(knob);
    mini.position.y = -0.03;
    cradle.add(mini);
    turret.add(cradle);
    if (grand) {
      for (let i = 0; i < 6; i++) { // a golden crown of spikes round the cradle
        const a = (i / 6) * Math.PI * 2;
        const sp = new THREE.Mesh(geo.spike, spinGoldMat);
        sp.scale.setScalar(0.7);
        sp.position.set(Math.cos(a) * 0.17, 0.08, Math.sin(a) * 0.17);
        cradle.add(sp);
      }
      [LAUNCH_PINK, 0xffc93a, 0x3fbf6a].forEach((c, i) => { // three spare tops on the back deck
        const spare = new THREE.Group();
        spare.add(new THREE.Mesh(launchGeo.miniBody, topWood), new THREE.Mesh(launchGeo.miniCap, topPaint(c)));
        spare.scale.setScalar(0.7);
        spare.position.set(-0.36, 0.37, (i - 1) * 0.19);
        hull.add(spare);
      });
    }
    const cord = new THREE.Mesh(launchGeo.cord, launchCordMat);
    cord.rotation.x = Math.PI / 2;
    turret.add(cord);
    const handle = new THREE.Group();
    handle.add(new THREE.Mesh(launchGeo.tbar, launchHandleMat));
    turret.add(handle);
    view.launcher = { mini, handle, cord, gone: 0, pull: 0, base: grand ? 1.35 : 1 };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'kangaroo') {
    // « Le Kangourou » (iteration 90): tall ears and little eyes on the turret, a tail trailing behind, a pouch on its nose,
    // a boomerang on the back deck (it hides while its boomerangs are out, like the players')
    const ears: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(-0.06, 0.15, side * 0.09);
      const ear = new THREE.Mesh(rooGeo.ear, rooRedMat);
      ear.scale.z = 0.5;
      ear.position.y = 0.2;
      const inner = new THREE.Mesh(rooGeo.inner, rooCreamMat);
      inner.scale.z = 0.35;
      inner.position.set(0.03, 0.18, 0);
      g.add(ear, inner);
      g.userData.side = side;
      g.rotation.set(side * 0.62, 0, 0.35); // splayed out and swept back, so they show from above
      turret.add(g);
      ears.push(g);
      const eye = new THREE.Mesh(rooGeo.eye, rooNoseMat);
      eye.position.set(0.13, 0.13, side * 0.075);
      turret.add(eye);
    }
    const tail = new THREE.Group();
    tail.position.set(-0.4, 0.3, 0);
    const tl = new THREE.Mesh(rooGeo.tail, rooRedMat);
    tl.rotation.z = Math.PI / 2;
    tl.position.x = -0.26;
    tail.add(tl);
    tail.rotation.z = 0.3;
    hull.add(tail);
    const pouch = new THREE.Mesh(rooGeo.pouch, rooCreamMat);
    pouch.rotation.z = -Math.PI / 2;
    pouch.scale.set(0.75, 0.55, 1.1);
    pouch.position.set(0.38, 0.2, 0);
    hull.add(pouch);
    const rest = buildBoomerang(0.9);
    rest.position.set(-0.2, 0.4, 0);
    hull.add(rest);
    view.boomRest = rest;
    view.roo = { ears, tail, phase: 0, amp: 0, lx: NaN, ly: NaN, flick: 0, landed: true };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'skater') {
    // « La Patineuse » (iteration 97): blades, hat and scarf
    for (const z of [-0.3, 0.3]) {
      const bl = new THREE.Mesh(skateGeo.blade, skateSilverMat);
      bl.position.set(0, 0.025, z);
      hull.add(bl);
      const toe = new THREE.Mesh(skateGeo.toe, skateSilverMat);
      toe.position.set(0.49, 0.095, z);
      toe.rotation.z = -Math.PI * 0.45;
      hull.add(toe);
    }
    const beanie = new THREE.Mesh(skateGeo.beanie, skateCreamMat);
    beanie.position.set(-0.04, 0.16, 0);
    const brim = new THREE.Mesh(skateGeo.brim, skatePinkMat);
    brim.rotation.x = Math.PI / 2;
    brim.position.set(-0.04, 0.17, 0);
    const pom = new THREE.Mesh(skateGeo.pompom, skatePinkMat);
    pom.position.set(-0.04, 0.33, 0);
    const wrap = new THREE.Mesh(skateGeo.wrap, skateCreamMat);
    wrap.rotation.x = Math.PI / 2;
    wrap.position.y = 0.02;
    turret.add(beanie, brim, pom, wrap);
    const tails: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(-0.2, 0.03, side * 0.07);
      for (let i = 0; i < 5; i++) {
        const st = new THREE.Mesh(skateGeo.strip, i % 2 ? skatePinkMat : skateCreamMat);
        st.position.x = -0.05 - i * 0.095;
        g.add(st);
      }
      g.userData.side = side;
      turret.add(g);
      tails.push(g);
    }
    view.skater = { tails, spin: 0, lx: NaN, ly: NaN };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'pinata') {
    // « La Piñata » (iteration 100): three rings of fringes (turquoise at the bottom, then yellow, then pink), a party hat
    const bands = [0.17, 0.26, 0.35].map((y, i) => pinFringeRing(y, pinFringeMats[i], i + 1));
    for (const b of bands) hull.add(b);
    const hat = new THREE.Group();
    hat.position.set(-0.02, 0.2, 0);
    const cone = new THREE.Mesh(pinGeo.hat, pinHatMat);
    cone.position.y = 0.15;
    hat.add(cone);
    for (const [y, s] of [[0.07, 1.25], [0.17, 0.85]] as const) {
      const ring = new THREE.Mesh(pinGeo.band, pinGoldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      ring.scale.setScalar(s);
      hat.add(ring);
    }
    const pompom = new THREE.Mesh(pinGeo.pompom, pinGoldMat);
    pompom.position.y = 0.31;
    const loop = new THREE.Mesh(pinGeo.loop, pinStringMat);
    loop.position.y = 0.39;
    hat.add(pompom, loop);
    turret.add(hat);
    view.pinata = { bands, hat, shake: 0, hp: 3 };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'bigpinata') {
    // « La Grande Piñata » (iteration 102): no tank at all, a star piñata hanging from a rope
    for (const c of [...hull.children, ...turret.children]) c.visible = false;
    const hang = new THREE.Group();
    const spin = new THREE.Group();
    spin.position.y = GP_HANG;
    const heartMat = gpHeartMat.clone();
    const heart = new THREE.Mesh(gpGeo.heart, heartMat);
    heart.scale.set(1, 0.92, 1);
    spin.add(heart);
    for (const [y, c] of [[-0.2, 0], [0, 1], [0.2, 2]] as const) {
      const band = new THREE.Mesh(gpGeo.band, gpConeMats[c * 2]);
      band.rotation.x = Math.PI / 2;
      band.position.y = y;
      band.scale.setScalar(Math.sqrt(1 - (y / 0.44) ** 2) * 1.02);
      spin.add(band);
    }
    const cones: THREE.Object3D[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const arm = new THREE.Group();
      arm.rotation.y = -a;
      const cone = new THREE.Mesh(gpGeo.cone, gpConeMats[i]);
      cone.rotation.z = -Math.PI / 2;
      cone.position.x = 0.6;
      arm.add(cone);
      for (const x of [0.48, 0.66]) {
        const st = new THREE.Mesh(gpGeo.stripe, gpWhiteMat);
        st.rotation.y = Math.PI / 2;
        st.position.x = x;
        st.scale.setScalar(x === 0.48 ? 1.05 : 0.6);
        arm.add(st);
      }
      const tassel = new THREE.Mesh(gpGeo.tassel, gpGoldMat);
      tassel.position.x = 0.87;
      arm.add(tassel);
      for (let k = 0; k < 3; k++) {
        const sm = new THREE.Mesh(gpGeo.streamer, gpConeMats[(i + k + 1) % 6]);
        sm.position.set(0.87 + (k - 1) * 0.03, -0.12, (k - 1) * 0.03);
        sm.rotation.z = (k - 1) * 0.25;
        arm.add(sm);
      }
      spin.add(arm);
      cones.push(arm);
    }
    const knot = new THREE.Mesh(gpGeo.knot, gpRopeMat);
    knot.position.y = 0.44;
    spin.add(knot);
    spin.scale.setScalar(GP_LOOK);
    hang.add(spin);
    const rope = new THREE.Mesh(gpGeo.rope, gpRopeMat);
    rope.castShadow = true;
    root.add(hang, rope);
    hang.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    view.gp = { hang, spin, rope, ax: NaN, ay: NaN, seen: 0, shake: 0, cones, shown: 6 };
    view.materials = [heartMat];
  }
  if (info.kind === 'bigsnowman') {
    // « Le Grand Bonhomme » (iteration 107): no tank to see, a giant snowman of three balls, upright whatever the hull does
    for (const c of [...hull.children, ...turret.children]) c.visible = false;
    const stack = new THREE.Group();
    const balls: THREE.Object3D[] = [];
    for (const [r, y] of GB_STACK) {
      const b = new THREE.Mesh(gbGeo.ball, snowMat);
      b.scale.set(r, r * 0.94, r);
      b.position.y = y;
      stack.add(b);
      balls.push(b);
    }
    // coal buttons down the front of the middle ball, three pebbles on the bottom one
    for (const [i, h] of [[1, 0.12], [1, -0.08], [0, 0.28], [0, 0.08]] as const) {
      const [r, y] = GB_STACK[i];
      const bt = new THREE.Mesh(gbGeo.button, coalMat);
      bt.position.set(Math.sqrt(Math.max(0, r * r - h * h)) * 0.98, y + h, 0);
      balls[i].attach(bt);
    }
    const scarf = new THREE.Group();
    const ring = new THREE.Mesh(gbGeo.scarf, gbScarfMat);
    const tail = new THREE.Mesh(gbGeo.tail, gbScarfMat);
    tail.position.set(-0.12, -0.2, 0.26);
    tail.rotation.set(0.25, 0.3, 0.12);
    scarf.add(ring, tail);
    stack.add(scarf);
    const face = new THREE.Group();
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(gbGeo.eye, coalMat);
      eye.position.set(0.88, 0.3, side * 0.3);
      face.add(eye);
    }
    for (let k = 0; k < 5; k++) { // a coal smile
      const m = new THREE.Mesh(gbGeo.eye, coalMat);
      const a = (k - 2) * 0.28;
      m.position.set(0.86, -0.32 + Math.abs(k - 2) * 0.06, Math.sin(a) * 0.55);
      m.scale.setScalar(0.75);
      face.add(m);
    }
    const nose = new THREE.Mesh(gbGeo.nose, gbCarrotMat);
    nose.position.set(1.05, 0.02, 0);
    nose.scale.setScalar(1 / 0.28);
    face.add(nose);
    const hat = new THREE.Group();
    hat.add(new THREE.Mesh(gbGeo.brim, hatMat));
    const crown = new THREE.Mesh(gbGeo.crown, hatMat);
    crown.position.y = 0.16;
    const band = new THREE.Mesh(gbGeo.band, gbScarfMat);
    band.position.y = 0.05;
    hat.add(crown, band);
    hat.position.y = 0.9;
    hat.rotation.z = -0.12;
    face.add(hat);
    face.userData.hat = hat;
    stack.add(face);
    const arms: THREE.Object3D[] = [];
    for (const side of [-1, 1]) {
      const arm = new THREE.Group();
      const stick = new THREE.Mesh(gbGeo.arm, twigMat);
      stick.position.x = 0.31;
      arm.add(stick);
      for (const [fx, fa] of [[0.6, 0.6], [0.6, -0.5], [0.42, 0.8]] as const) {
        const f = new THREE.Mesh(gbGeo.finger, twigMat);
        f.position.x = fx + 0.06;
        f.rotation.y = fa;
        f.position.z = Math.sin(fa) * -0.05;
        arm.add(f);
      }
      arm.position.set(0, GB_STACK[1][1] + 0.05, side * (GB_STACK[1][0] - 0.04));
      arm.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2; // pointing out sideways
      arm.userData.side = side;
      stack.add(arm);
      arms.push(arm);
    }
    stack.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
    stack.scale.setScalar(GB_LOOK); // its bottom ball then fills its hit circle
    root.add(stack);
    view.gb = { stack, balls, face, arms, scarf, shown: -1, arms01: 0, shake: 0, look: NaN }; // shown -1: placed on the first frame
  }
  if (info.kind === 'cuckoo') {
    // « Le Coucou » (iteration 124): no tank to see, a walnut plinth that walks, and the clock standing on it, facing the camera
    for (const c of [...hull.children, ...turret.children]) c.visible = false;
    const plinth = new THREE.Mesh(ckGeo.plinth, ckWoodMat);
    plinth.position.y = 0.09;
    hull.add(plinth);
    for (const [fx, fz] of [[0.18, 0.13], [0.18, -0.13], [-0.18, 0.13], [-0.18, -0.13]]) { const f = new THREE.Mesh(ckGeo.foot, ckDarkMat); f.position.set(fx, 0.03, fz); hull.add(f); }
    const gun = new THREE.Mesh(ckGeo.barrel, ckGoldMat);
    gun.position.set(0.16, -0.12, 0);
    turret.add(gun);
    const clock = new THREE.Group();
    const box = new THREE.Mesh(ckGeo.case, ckWoodMat);
    box.position.y = 0.48;
    const gable = new THREE.Mesh(ckGeo.gable, ckWoodMat);
    gable.scale.set(0.95, 0.62, 1);
    gable.position.y = 0.79 + 0.09;
    clock.add(box, gable);
    for (const side of [-1, 1]) {
      const r = new THREE.Mesh(ckGeo.roof, ckDarkMat);
      r.position.set(side * 0.135, 0.9, 0.01);
      r.rotation.z = -side * 0.62;
      clock.add(r);
      for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(ckGeo.leaf, ckLeafMat); l.position.set(side * (0.12 + k * 0.035), 0.3 + k * 0.03, 0.13); l.rotation.z = side * (1.1 + k * 0.35); clock.add(l); } // carved leaves at the bottom corners
    }
    const ridge = new THREE.Mesh(ckGeo.ridge, ckGoldMat);
    ridge.position.set(0, 1.03, 0.02);
    clock.add(ridge);
    const dialMat = new THREE.MeshStandardMaterial({ color: CK_FACE, roughness: 0.5, emissive: 0x000000 });
    const dial = new THREE.Mesh(ckGeo.dial, dialMat);
    dial.position.set(0, 0.49, 0.125);
    const rim = new THREE.Mesh(ckGeo.rim, ckGoldMat);
    rim.position.copy(dial.position);
    clock.add(dial, rim);
    for (let h = 0; h < 12; h++) { const m = new THREE.Mesh(ckGeo.mark, h === 0 ? ckRedMat : ckDarkMat); m.position.set(0, 0.49, 0.137); m.rotation.z = (-h * Math.PI) / 6; clock.add(m); }
    const hourHand = new THREE.Mesh(ckGeo.hourHand, ckDarkMat);
    hourHand.position.set(0, 0.49, 0.142);
    const minHand = new THREE.Mesh(ckGeo.minHand, ckGoldMat);
    minHand.position.set(0, 0.49, 0.149);
    const hub = new THREE.Mesh(ckGeo.hub, ckGoldMat);
    hub.position.set(0, 0.49, 0.152);
    clock.add(hourHand, minHand, hub);
    const hole = new THREE.Mesh(ckGeo.hole, ckDarkMat);
    hole.position.set(0, 0.8, 0.118);
    const door = new THREE.Mesh(ckGeo.door, ckWoodMat);
    door.position.set(-0.05, 0.8, 0.127);
    clock.add(hole, door);
    const bird = new THREE.Group();
    const bb = new THREE.Mesh(ckGeo.birdBody, ckBirdMat);
    bb.scale.set(1, 0.85, 1.2);
    const bh = new THREE.Mesh(ckGeo.birdHead, ckBirdMat);
    bh.position.set(0, 0.04, 0.04);
    const beak = new THREE.Mesh(ckGeo.beak, ckBeakMat);
    beak.position.set(0, 0.035, 0.08);
    bird.add(bb, bh, beak);
    for (const side of [-1, 1]) { const w = new THREE.Mesh(ckGeo.wing, ckBirdMat); w.position.set(side * 0.045, 0.005, -0.005); w.rotation.z = side * 0.4; w.name = 'wing'; bird.add(w); }
    bird.position.set(0, 0.8, 0.04);
    bird.scale.setScalar(1.5); // big enough to read from above
    bird.visible = false;
    clock.add(bird);
    const pend = new THREE.Group();
    const rod = new THREE.Mesh(ckGeo.rod, ckGoldMat);
    const bob = new THREE.Mesh(ckGeo.bob, ckGoldMat);
    bob.position.y = -0.17;
    pend.add(rod, bob);
    pend.position.set(0, 0.24, 0.16);
    clock.add(pend);
    for (const side of [-1, 1]) {
      const ch = new THREE.Mesh(ckGeo.chain, ckGoldMat);
      ch.position.set(side * 0.13, 0.18, 0.08);
      const cone = new THREE.Mesh(ckGeo.cone, ckDarkMat);
      cone.position.set(side * 0.13, 0.03 + (side > 0 ? 0.04 : 0), 0.08);
      ch.position.y += side > 0 ? 0.04 : 0;
      clock.add(ch, cone);
    }
    clock.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
    clock.scale.setScalar(scale * 1.2);
    clock.position.y = 0.2; // standing on its plinth
    root.add(clock);
    view.ck = { clock, hourHand, minHand, bird, door, pend, dial: dialMat, hour: CK_START, shown: CK_START, min: 0, out: 0, hold: 0, shake: 0, spin: 0 };
  }
  if (info.kind === 'sleigh') {
    // « Le Traîneau » (iteration 115): no tank to see, a sleigh in harness; its little gold cannon peeps out of the sack
    for (const c of [...hull.children, ...turret.children]) c.visible = false;
    const sled = new THREE.Group();
    for (const z of [-0.24, 0.24]) {
      const run = new THREE.Mesh(slGeo.runner, slGoldMat);
      run.position.set(-0.04, 0.02, z);
      const curl = new THREE.Mesh(slGeo.curl, slGoldMat);
      curl.position.set(0.38, 0.11, z);
      curl.rotation.z = -Math.PI * 0.55;
      sled.add(run, curl);
      for (const x of [-0.3, 0.1]) { const st = new THREE.Mesh(slGeo.strut, slGoldMat); st.position.set(x, 0.08, z); sled.add(st); }
    }
    const body = new THREE.Mesh(slGeo.body, slRedMat);
    body.position.set(-0.06, 0.22, 0);
    const nose = new THREE.Mesh(slGeo.nose, slRedMat);
    nose.rotation.x = Math.PI / 2;
    nose.rotation.y = -Math.PI / 2;
    nose.position.set(0.24, 0.22, 0);
    const back = new THREE.Mesh(slGeo.back, slRedMat);
    back.position.set(-0.36, 0.37, 0);
    sled.add(body, nose, back);
    for (const z of [-0.255, 0.255]) { const tr = new THREE.Mesh(slGeo.trim, slGoldMat); tr.position.set(-0.06, 0.32, z); sled.add(tr); }
    const tb = new THREE.Mesh(slGeo.trimSide, slGoldMat);
    tb.position.set(-0.36, 0.55, 0);
    sled.add(tb);
    const sack = new THREE.Group();
    const bag = new THREE.Mesh(slGeo.sack, slSackMat);
    bag.scale.set(1, 1.05, 1.15);
    const knot = new THREE.Mesh(slGeo.knot, slSackMat);
    knot.position.y = 0.22;
    sack.add(bag, knot);
    for (const [x, y, z, i, r] of [[0.08, 0.15, 0.11, 0, 0.4], [0.02, 0.18, -0.12, 1, -0.3], [-0.1, 0.16, 0.02, 2, 0.8]] as const) {
      const p = new THREE.Mesh(slGeo.present, slPresentMats[i]);
      p.position.set(x, y, z);
      p.rotation.set(r, r * 1.3, r * 0.5);
      sack.add(p);
    }
    sack.position.set(-0.14, 0.42, 0);
    sled.add(sack);
    for (const z of [-0.1, 0.1]) { const sh = new THREE.Mesh(slGeo.shaft, slDarkMat); sh.position.set(0.52, 0.17, z * 1.6); sled.add(sh); }
    const deer: THREE.Group[] = [], legs: THREE.Object3D[][] = [], heads: THREE.Object3D[] = [], bells: THREE.Object3D[] = [];
    for (const z of [-0.16, 0.16]) {
      const d = new THREE.Group();
      const b = new THREE.Mesh(slGeo.deerBody, slDeerMat);
      b.position.y = 0.22;
      d.add(b);
      const tail = new THREE.Mesh(slGeo.tail, slTailMat);
      tail.position.set(-0.15, 0.25, 0);
      d.add(tail);
      const ls: THREE.Object3D[] = [];
      for (const [lx, lz] of [[0.09, 0.035], [0.09, -0.035], [-0.09, 0.035], [-0.09, -0.035]]) {
        const l = new THREE.Mesh(slGeo.leg, slDeerMat);
        l.position.set(lx, 0.2, lz);
        d.add(l);
        ls.push(l);
      }
      const head = new THREE.Group();
      const neck = new THREE.Mesh(slGeo.neck, slDeerMat);
      neck.position.set(0, 0.05, 0);
      neck.rotation.z = -0.5;
      const hd = new THREE.Mesh(slGeo.head, slDeerMat);
      hd.position.set(0.06, 0.12, 0);
      const snout = new THREE.Mesh(slGeo.tail, slDarkMat);
      snout.position.set(0.115, 0.115, 0);
      head.add(neck, hd, snout);
      for (const side of [-1, 1]) {
        const an = new THREE.Group();
        const main = new THREE.Mesh(slGeo.antler, slDarkMat);
        an.add(main);
        for (const [h, a] of [[0.05, 0.9], [0.085, -0.8]] as const) { const t = new THREE.Mesh(slGeo.tine, slDarkMat); t.position.y = h; t.rotation.z = a; an.add(t); }
        an.position.set(0.04, 0.15, side * 0.025);
        an.rotation.x = side * 0.45;
        an.rotation.z = 0.25;
        head.add(an);
      }
      const collar = new THREE.Mesh(slGeo.collar, slRedMat);
      collar.rotation.y = Math.PI / 2;
      collar.rotation.x = 0.4;
      collar.position.set(0.01, 0.03, 0);
      const bell = new THREE.Mesh(slGeo.bell, slGoldMat);
      bell.position.set(0.035, -0.015, 0);
      head.add(collar, bell);
      head.position.set(0.1, 0.25, 0);
      d.add(head);
      d.position.set(0.68, 0, z);
      d.scale.setScalar(1.25); // a little bigger than life, to read from above
      sled.add(d);
      deer.push(d); legs.push(ls); heads.push(head); bells.push(bell);
    }
    sled.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
    hull.add(sled);
    const gun = new THREE.Mesh(slGeo.barrel, slGoldMat);
    gun.position.set(0.12, 0.2, 0);
    gun.castShadow = true;
    turret.add(gun);
    view.sled = { deer, legs, heads, bells, sack, ring: 0, ph: 0, puff: 0, lx: NaN, ly: NaN };
  }
  if (info.kind === 'jester') {
    // « Le Farceur » (iteration 108): its collar of points, its jester's cap (the horns droop and jingle), its diamonds
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.31;
      const pt = new THREE.Mesh(jestGeo.point, i % 2 ? jestGoldMat : jestRedMat);
      pt.rotation.y = -a;
      pt.position.set(Math.cos(a) * 0.19, 0.03, Math.sin(a) * 0.19);
      pt.rotation.z = -0.35;
      turret.add(pt);
    }
    const horns: THREE.Object3D[] = [];
    for (const side of [-1, 1]) {
      const horn = new THREE.Group();
      horn.add(new THREE.Mesh(jestGeo.horn, side < 0 ? jestRedMat : jestGoldMat));
      const bell = new THREE.Mesh(jestGeo.bell, jestBellMat);
      bell.position.y = 0.35;
      horn.add(bell);
      horn.position.set(-0.04, 0.16, side * 0.07);
      horn.rotation.x = side * 1.05;
      horn.userData.side = side;
      turret.add(horn);
      horns.push(horn);
    }
    for (const [dx, dz] of [[-0.3, -0.19], [-0.3, 0.19], [0.3, -0.19], [0.3, 0.19], [-0.3, 0], [0.3, 0]]) {
      const d = new THREE.Mesh(jestGeo.diamond, jestGoldMat);
      d.position.set(dx, 0.374, dz);
      hull.add(d);
    }
    view.jester = { horns };
  }
  if (info.kind === 'parrot') {
    // « Le Perroquet » (iteration 119): a perch on the back of its turret, a scarlet parrot on it looking where the gun points
    const perch = new THREE.Group();
    for (const pz of [-0.11, 0.11]) {
      const post = new THREE.Mesh(parrotGeo.post, parrotPerchMat);
      post.position.set(0, 0.08, pz);
      perch.add(post);
    }
    const bar = new THREE.Mesh(parrotGeo.bar, parrotPerchMat);
    bar.rotation.x = Math.PI / 2;
    bar.position.y = 0.16;
    perch.add(bar);
    const bird = new THREE.Group();
    const body = new THREE.Mesh(parrotGeo.body, parrotRedMat);
    body.scale.set(1.05, 1.3, 0.9);
    body.position.y = 0.1;
    bird.add(body);
    const tail = new THREE.Group();
    const t1 = new THREE.Mesh(parrotGeo.tail, parrotRedMat);
    t1.position.x = -0.1;
    const t2 = new THREE.Mesh(parrotGeo.tail, parrotBlueMat);
    t2.position.set(-0.09, -0.012, 0);
    t2.scale.set(0.9, 1, 0.8);
    tail.add(t1, t2);
    tail.position.set(-0.05, 0.05, 0);
    tail.rotation.z = 0.75;
    bird.add(tail);
    const wings: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const w = new THREE.Group();
      const blue = new THREE.Mesh(parrotGeo.wing, parrotBlueMat);
      blue.position.x = -0.05;
      const yellow = new THREE.Mesh(parrotGeo.wing, parrotYellowMat);
      yellow.scale.set(0.55, 1.1, 1.05);
      yellow.position.set(0.0, 0.004, 0);
      w.add(blue, yellow);
      w.position.set(0.0, 0.12, side * 0.075);
      w.rotation.z = 0.5;
      w.userData.side = side;
      bird.add(w);
      wings.push(w);
    }
    const head = new THREE.Group();
    head.add(new THREE.Mesh(parrotGeo.head, parrotRedMat));
    const beak = new THREE.Mesh(parrotGeo.beak, parrotBeakMat);
    beak.rotation.z = -Math.PI / 2 - 0.5;
    beak.position.set(0.065, -0.012, 0);
    head.add(beak);
    for (const side of [-1, 1]) {
      const face = new THREE.Mesh(parrotGeo.patch, parrotFaceMat);
      face.position.set(0.03, 0.005, side * 0.042);
      face.scale.set(1, 0.8, 0.4);
      const eye = new THREE.Mesh(parrotGeo.eye, parrotEyeMat);
      eye.position.set(0.035, 0.012, side * 0.055);
      head.add(face, eye);
    }
    head.position.set(0.05, 0.23, 0);
    bird.add(head);
    bird.position.y = 0.17;
    perch.add(bird);
    bird.scale.setScalar(1.2);
    perch.scale.setScalar(1.5);
    perch.position.set(-0.16, 0.1, 0);
    perch.traverse((o) => { o.castShadow = true; });
    turret.add(perch);
    view.parrot = { bird, head, wings, flap: 0 };
  }
  if (info.kind === 'juggler') {
    // « Le Jongleur » (iteration 128): harlequin diamonds along its sides, a pleated ruff round its turret, the circle of its juggling on the floor
    for (const sz of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const d = new THREE.Mesh(jugGeo.diamond, jugDiamondMats[(i + (sz > 0 ? 1 : 0)) % 2]);
        d.position.set(-0.22 + i * 0.22, 0.374, sz * 0.19);
        d.rotation.y = Math.PI / 4;
        hull.add(d);
      }
    }
    const ruff = new THREE.Group();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const pl = new THREE.Mesh(jugGeo.pleat, jugRuffMat);
      pl.position.set(Math.cos(a) * 0.16, 0, Math.sin(a) * 0.16);
      pl.scale.set(1, 0.7, 1);
      ruff.add(pl);
    }
    ruff.position.y = 0.03;
    turret.add(ruff);
    const ring = new THREE.Mesh(jugGeo.ring, jugRingMat);
    ring.position.y = 0.025;
    ring.renderOrder = 2;
    root.add(ring);
    view.jug = { ruff, ring, bob: 0 };
  }
  if (info.kind === 'prism') {
    // « Le Prisme » (iteration 126): the rainbow along its sides, and its prism of cut glass turning on a brass stand
    for (const sz of [-1, 1]) {
      prismStripeMats.forEach((m, i) => {
        const st = new THREE.Mesh(prismGeo.stripe, m);
        st.position.set(0, 0.374, sz * (0.165 + i * 0.03)); // flat on the deck, from the turret out to the rounded edge
        hull.add(st);
      });
    }
    const stand = new THREE.Mesh(prismGeo.stand, brassMat);
    stand.position.set(-0.08, 0.2, 0);
    turret.add(stand);
    const gem = new THREE.Group();
    const g0 = new THREE.Mesh(prismGeo.gem, prismGemMat);
    g0.castShadow = true;
    gem.add(g0);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const e = new THREE.Mesh(prismGeo.edge, prismEdgeMat);
      e.position.set(Math.sin(a) * 0.13, 0, Math.cos(a) * 0.13);
      gem.add(e);
    }
    gem.rotation.z = Math.PI / 2;
    const spin = new THREE.Group();
    spin.position.set(-0.08, 0.35, 0);
    spin.add(gem);
    turret.add(spin);
    view.prism = spin;
  }
  if (info.kind === 'turtle' || info.kind === 'bigturtle') {
    const big = info.kind === 'bigturtle'; // « La Grande Tortue » (iteration 131): the same body, in old wood and gold
    const shellMat = big ? gtShellMat : turtleShellMat, scuteMat = big ? gtScuteMat : turtleScuteMat, skinMat = big ? gtSkinMat : turtleSkinMat;
    // « La Tortue » (iteration 130): its domed shell over the hull (the turret's own dome hidden under it, only the gun pokes
    // out), six-sided scutes, a golden rim; head, feet and tail that pull in when it hides
    dome.visible = cap.visible = false;
    const shell = new THREE.Group();
    shell.position.y = 0.3;
    const d = new THREE.Group();
    d.scale.set(1.04, 0.56, 0.88);
    d.add(new THREE.Mesh(turtleGeo.dome, shellMat));
    const up = new THREE.Vector3(0, 1, 0);
    const plates: THREE.Vector3[] = [new THREE.Vector3(0, 1, 0)];
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + Math.PI / 6; plates.push(new THREE.Vector3(Math.cos(a) * Math.sin(0.95), Math.cos(0.95), Math.sin(a) * Math.sin(0.95))); }
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; plates.push(new THREE.Vector3(Math.cos(a) * Math.sin(1.38), Math.cos(1.38), Math.sin(a) * Math.sin(1.38))); }
    plates.forEach((n, i) => {
      const sc = new THREE.Mesh(turtleGeo.scute, scuteMat);
      sc.position.copy(n).multiplyScalar(0.436);
      sc.quaternion.setFromUnitVectors(up, n);
      if (i > 6) sc.scale.set(0.62, 1, 0.62);
      d.add(sc);
    });
    shell.add(d);
    const rim = new THREE.Mesh(turtleGeo.rim, turtleRimMat);
    rim.rotation.x = Math.PI / 2;
    rim.scale.set(1.04, 0.88, 1);
    shell.add(rim);
    hull.add(shell);
    const head = new THREE.Group();
    head.position.set(0.46, 0.26, 0);
    const neck = new THREE.Mesh(turtleGeo.neck, skinMat);
    neck.rotation.z = Math.PI / 2;
    neck.position.x = -0.06;
    head.add(neck);
    const hd = new THREE.Mesh(turtleGeo.head, skinMat);
    hd.scale.set(1.25, 0.9, 1);
    hd.position.x = 0.04;
    head.add(hd);
    for (const z of [-0.055, 0.055]) {
      const eye = new THREE.Mesh(turtleGeo.eye, turtleEyeMat);
      eye.position.set(0.1, 0.045, z);
      head.add(eye);
    }
    hull.add(head);
    const feet: THREE.Object3D[] = [];
    for (const [x, z] of [[0.28, -0.37], [0.28, 0.37], [-0.28, -0.37], [-0.28, 0.37]]) {
      const f = new THREE.Mesh(turtleGeo.foot, skinMat);
      f.scale.set(1.3, 0.6, 1);
      f.position.set(x, 0.1, z);
      hull.add(f);
      feet.push(f);
    }
    const tail = new THREE.Mesh(turtleGeo.tail, skinMat);
    tail.rotation.z = Math.PI / 2;
    tail.position.set(-0.47, 0.2, 0);
    hull.add(tail);
    const ring = new THREE.Mesh(turtleGeo.ring, turtleRingMat.clone());
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    ring.visible = false;
    root.add(ring);
    hull.rotation.order = 'YXZ'; // so it turns over along its own length
    if (big) {
      // her brass bell on top of the dome, and the red ring round her bare back (above her tail)
      const bell = new THREE.Mesh(gtGeo.bell, gtBellMat);
      bell.position.y = 0.24;
      const knob = new THREE.Mesh(gtGeo.knob, gtBellMat);
      knob.position.y = 0.32;
      shell.add(bell, knob);
      const slit = new THREE.Mesh(gtGeo.slit, gtSlitMat.clone());
      slit.rotation.x = Math.PI / 2;
      slit.rotation.z = Math.PI - GT_REAR;
      slit.scale.set(1.04, 0.88, 1);
      slit.position.y = 0.035;
      slit.name = 'slit';
      shell.add(slit);
    }
    view.turtle = { head, feet, tail, shell, ring, k: 0, f: 0, shake: 0 };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh && o !== ring) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'folder') {
    // « Le Plieur » (iteration 122): a stack of coloured sheets on the back deck, a little wooden ramp on the turret, and
    // the plane it folds on the ramp (it shows, spins and takes shape while it folds, then flies off)
    const stack = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const sh = new THREE.Mesh(planeGeo.sheet, foldSheetMats[i % foldSheetMats.length]);
      sh.position.y = i * 0.018;
      sh.rotation.y = (i % 3 - 1) * 0.18;
      stack.add(sh);
    }
    stack.position.set(-0.32, 0.4, 0);
    stack.scale.setScalar(1.25);
    hull.add(stack);
    const ramp = new THREE.Group();
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(planeGeo.slot, foldRampMat);
      rail.scale.set(1.5, 0.5, 0.18);
      rail.position.set(0.12, 0.05, side * 0.07);
      rail.rotation.z = 0.18;
      ramp.add(rail);
    }
    const plane = buildPlane(FOLD_TIP, 1.25, foldPaper);
    plane.position.set(0.12, 0.13, 0);
    plane.visible = false;
    ramp.add(plane);
    ramp.position.set(0, 0.2, 0);
    ramp.traverse((o) => { o.castShadow = true; });
    turret.add(ramp);
    view.fold = { stack, ramp, plane, k: 0 };
  }
  if (info.kind === 'photographer') {
    // « Le Photographe » (iteration 120): a box camera sits on its turret, lens forward over the gun: the black body at the
    // back, red leather bellows (they stretch out as it poses), the front plate with its brass lens; a silver flash dish
    // on a stick above the body, its bulb lit while it poses
    const cam = new THREE.Group();
    const body = new THREE.Mesh(photoGeo.body, photoBlackMat);
    cam.add(body);
    const knob = new THREE.Mesh(photoGeo.knob, photoBrassMat);
    knob.position.set(-0.03, 0.115, 0.07);
    cam.add(knob);
    const bellows = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(photoGeo.fold, i % 2 ? photoBellowsDark : photoBellowsMat);
      const k = 1 - i * 0.07;
      f.scale.set(1, 0.19 * k, 0.21 * k);
      f.position.x = 0.018 + i * 0.033;
      bellows.add(f);
    }
    bellows.position.x = 0.085;
    cam.add(bellows);
    const front = new THREE.Group();
    front.add(new THREE.Mesh(photoGeo.plate, photoBlackMat));
    const lens = new THREE.Mesh(photoGeo.lens, photoBrassMat);
    lens.rotation.z = -Math.PI / 2;
    lens.position.x = 0.05;
    const glass = new THREE.Mesh(photoGeo.glass, photoGlassMat);
    glass.rotation.y = Math.PI / 2;
    glass.position.x = 0.091;
    front.add(lens, glass);
    front.position.x = 0.23;
    front.userData.base = 0.23;
    bellows.userData.front = front;
    cam.add(front);
    const stick = new THREE.Mesh(photoGeo.stick, photoBlackMat);
    stick.position.set(-0.02, 0.2, 0);
    const dish = new THREE.Mesh(photoGeo.dish, photoSilverMat);
    dish.rotation.z = -Math.PI / 2 + 0.35;
    dish.position.set(0.01, 0.31, 0);
    const bulb = new THREE.Mesh(photoGeo.bulb, new THREE.MeshStandardMaterial({ color: 0xf4f6ff, roughness: 0.2, emissive: 0xfff6c8, emissiveIntensity: 0.1 }));
    bulb.position.set(-0.005, 0.305, 0);
    cam.add(stick, dish, bulb);
    cam.position.set(-0.02, 0.22, 0);
    cam.scale.setScalar(1.35);
    cam.traverse((o) => { o.castShadow = true; });
    turret.add(cam);
    const cone = new THREE.Group();
    const fan = new THREE.Mesh(photoGeo.fan, new THREE.MeshBasicMaterial({ color: 0xffc63a, transparent: true, opacity: 0, depthWrite: false }));
    fan.position.y = 0.03;
    fan.renderOrder = 2;
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0xe8742a, transparent: true, opacity: 0, depthWrite: false });
    const rim = new THREE.Mesh(photoGeo.rim, edgeMat);
    rim.position.y = 0.04;
    rim.renderOrder = 3;
    cone.add(fan, rim);
    for (const side of [-1, 1]) { // the two sides of the cone, so its shape reads on a pale floor
      const edge = new THREE.Mesh(photoGeo.edge, edgeMat);
      edge.rotation.y = side * PHOTO_HALF;
      edge.position.y = 0.04;
      edge.renderOrder = 3;
      cone.add(edge);
    }
    cone.visible = false;
    root.add(cone);
    view.photo = { cam, bellows, bulb, cone, fan, rim, k: 0, pose: 0 };
  }
  if (info.kind === 'glazier') {
    // « Le Vitrier » (iteration 116): its rack of panes on the back deck (they catch the light), a putty knife on the turret
    const rack = new THREE.Group();
    const base = new THREE.Mesh(glazGeo.base, glazWoodMat);
    rack.add(base);
    for (const pz of [-0.21, 0.21]) for (const px of [-0.12, 0.12]) {
      const post = new THREE.Mesh(glazGeo.post, glazWoodMat);
      post.position.set(px, 0.18, pz);
      rack.add(post);
    }
    for (let i = 0; i < 3; i++) {
      const pane = new THREE.Mesh(glazGeo.pane, glazGlassMat);
      pane.position.set(-0.08 + i * 0.08, 0.18, 0);
      pane.rotation.z = (i - 1) * 0.06;
      rack.add(pane);
    }
    rack.position.set(-0.14, 0.5, 0);
    rack.traverse((o) => { o.castShadow = true; });
    hull.add(rack);
    const knife = new THREE.Group();
    const blade = new THREE.Mesh(glazGeo.blade, glazSteelMat);
    blade.position.x = 0.08;
    const grip = new THREE.Mesh(glazGeo.grip, glazWoodMat);
    grip.rotation.z = Math.PI / 2;
    knife.add(blade, grip);
    knife.position.set(0.05, 0.16, 0.2);
    turret.add(knife);
  }
  if (info.kind === 'blower') {
    // « Le Souffleur » (iteration 114): its gun is a short pipe flaring into a wide brass horn; the bellows sit on the back
    // deck, folds of red leather between two boards (they swell as it fills them and squeeze flat as it blows)
    barrel.geometry = blowGeo.pipe;
    barrel.position.x = 0.24;
    const horn = new THREE.Mesh(blowGeo.horn, blowBrassMat);
    horn.rotation.z = Math.PI / 2;
    horn.position.set(0.48, 0.09, 0);
    muzzle.visible = false;
    const rim = new THREE.Mesh(blowGeo.rim, blowBrassMat);
    rim.rotation.y = Math.PI / 2;
    rim.position.set(0.63, 0.09, 0);
    turret.add(horn, rim);
    const bellows = new THREE.Group();
    const front = new THREE.Mesh(blowGeo.board, blowWoodMat);
    bellows.add(front);
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Mesh(blowGeo.fold, i % 2 ? blowLeatherDark : blowLeatherMat);
      f.position.x = -0.05 - i * 0.06;
      f.scale.y = i % 2 ? 0.86 : 1;
      bellows.add(f);
    }
    const back = new THREE.Mesh(blowGeo.board, blowWoodMat);
    back.position.x = -0.22;
    const handle = new THREE.Mesh(blowGeo.handle, blowWoodMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(-0.3, 0.1, 0);
    bellows.add(back, handle);
    bellows.position.set(-0.12, 0.52, 0);
    bellows.traverse((o) => { o.castShadow = true; });
    hull.add(bellows);
    const cone = new THREE.Group();
    const fan = new THREE.Mesh(blowGeo.fan, new THREE.MeshBasicMaterial({ color: 0x5aa9e6, transparent: true, opacity: 0, depthWrite: false }));
    fan.position.y = 0.03;
    fan.renderOrder = 2;
    cone.add(fan);
    const waves: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const w2 = new THREE.Mesh(blowGeo.wave, new THREE.MeshBasicMaterial({ color: 0x2f86d0, transparent: true, opacity: 0, depthWrite: false }));
      w2.position.y = 0.04;
      w2.renderOrder = 3;
      cone.add(w2);
      waves.push(w2);
    }
    cone.visible = false;
    root.add(cone);
    view.blower = { bellows, horn, cone, fan, waves, fill: 0, k: 0, puff: 0 };
  }
  if (info.kind === 'bugler') {
    // « Le Clairon » (iteration 111): its shako (red, black peak toward the gun, golden band, white plume), its bugle
    // slung beside the gun (it swings up to its « mouth » when it sounds the charge), golden braid on its shoulders
    const shako = new THREE.Group();
    const crown = new THREE.Mesh(bugleGeo.shako, bugleRedMat);
    crown.position.y = 0.085;
    const band = new THREE.Mesh(bugleGeo.band, bugleBrassMat);
    band.position.y = 0.02;
    const peak = new THREE.Mesh(bugleGeo.peak, bugleInkMat);
    peak.position.set(0.04, 0.005, 0);
    peak.rotation.z = -0.25;
    const plume = new THREE.Group();
    const puff = new THREE.Mesh(bugleGeo.plume, bugleWhiteMat);
    puff.scale.set(0.8, 1.6, 0.8);
    puff.position.y = 0.07;
    const pom = new THREE.Mesh(bugleGeo.pompom, bugleRedMat);
    plume.add(puff, pom);
    plume.position.set(0.02, 0.17, 0);
    shako.add(crown, band, peak, plume);
    shako.position.y = 0.16;
    shako.scale.setScalar(1.25); // read from above: a big red disc with a white plume
    turret.add(shako);
    const horn = new THREE.Group();
    const tube = new THREE.Mesh(bugleGeo.tube, bugleBrassMat);
    tube.position.x = 0.12;
    const loop = new THREE.Mesh(bugleGeo.loop, bugleBrassMat);
    loop.position.set(0.02, 0, 0);
    const bell = new THREE.Mesh(bugleGeo.bell, bugleBrassMat);
    bell.position.x = 0.31;
    const cord = new THREE.Mesh(bugleGeo.fringe, bugleRedMat);
    cord.position.set(0.12, -0.04, 0);
    horn.add(tube, loop, bell, cord);
    horn.position.set(0, 0.1, 0.17);
    turret.add(horn);
    for (const side of [-1, 1]) {
      const braid = new THREE.Mesh(bugleGeo.braid, bugleBrassMat);
      braid.position.set(-0.05, 0.38, side * 0.3);
      hull.add(braid);
      for (let i = 0; i < 4; i++) {
        const f = new THREE.Mesh(bugleGeo.fringe, bugleBrassMat);
        f.position.set(-0.14 + i * 0.06, 0.345, side * 0.33);
        hull.add(f);
      }
    }
    view.bugler = { horn, plume, up: 0 };
  }
  if (info.kind === 'bonhomme') {
    // « Le Bonhomme » (iteration 105): a knitted green scarf round its turret, a carrot nose and a little top hat; its
    // snowman disguise (a twin of the real ones) waits at the root, the head turning with its gun
    const scarf = new THREE.Mesh(bhGeo.scarf, bhScarfMat);
    scarf.position.y = 0.02;
    const tail = new THREE.Mesh(bhGeo.tail, bhScarfMat);
    tail.position.set(-0.3, 0.0, 0.09);
    tail.rotation.set(0.2, 0.25, -0.35);
    const nose = new THREE.Mesh(bhGeo.nose, bhCarrotMat);
    nose.position.set(0.2, 0.1, 0.11);
    const brim = new THREE.Mesh(bhGeo.brim, hatMat);
    brim.position.set(-0.04, 0.16, 0);
    const crown = new THREE.Mesh(bhGeo.crown, hatMat);
    crown.position.set(-0.04, 0.24, 0);
    turret.add(scarf, tail, nose, brim, crown);
    const disguise = new THREE.Group();
    const part = (g: THREE.BufferGeometry, m: THREE.Material, px: number, py: number, pz: number) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(px, py, pz);
      o.castShadow = true;
      return o;
    };
    const body = part(snowmanGeo.body, snowMat, 0, 0.33, 0);
    body.scale.y = 0.92;
    disguise.add(body);
    const twig: THREE.Object3D[] = [];
    for (const side of [-1, 1]) {
      const tw = part(snowmanGeo.twig, twigMat, 0, 0.47, side * 0.42);
      tw.rotation.set(0, Math.PI / 2, side * 0.5);
      disguise.add(tw);
      twig.push(tw);
    }
    const head = new THREE.Group();
    head.position.y = 0.8;
    head.add(part(snowmanGeo.head, snowMat, 0, 0, 0));
    for (const side of [-1, 1]) head.add(part(snowmanGeo.coal, coalMat, 0.208, 0.07, side * 0.085));
    head.add(part(snowmanGeo.nose, carrotMat, 0.3, -0.01, 0));
    head.add(part(snowmanGeo.brim, hatMat, 0, 0.2, 0), part(snowmanGeo.crown, hatMat, 0, 0.32, 0), part(snowmanGeo.band, scarfMat, 0, 0.25, 0));
    head.rotation.z = 0.05;
    disguise.add(head);
    const coat = new THREE.Group(); // the buttons and the scarf turn with the head, as a real one's face the way it looks
    for (const [bx, by] of [[0.352, 0.36], [0.31, 0.51]]) coat.add(part(snowmanGeo.coal, coalMat, bx, by, 0));
    const ring = part(snowmanGeo.scarf, scarfMat, 0, 0.6, 0);
    const end = part(snowmanGeo.tail, scarfMat, -0.06, 0.5, 0.2);
    end.rotation.set(0.25, 0.3, 0.15);
    coat.add(ring, end);
    disguise.add(coat);
    disguise.userData.coat = coat;
    disguise.visible = false;
    root.add(disguise);
    view.snowguy = { disguise, head, hidden: false, build: 0, puff: 1 + Math.random() * 2, twig };
  }
  if (info.kind === 'hedgehog') {
    // « Le Hérisson » (iteration 99): spines on the hull's rim (none at the front, where the gun is) and over the back of
    // the turret, a snout and two eyes; its spiny ball waits hidden at the root
    const spines = new THREE.Group();
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * 0.3 + (i / 12) * Math.PI * 1.4;
      const c = Math.cos(a), sn = Math.sin(a);
      spines.add(hogSpine(c * 0.31, 0.36, sn * 0.31, c * 0.9 - 0.25, 0.75, sn * 0.9, 0.9 + (i % 2) * 0.15));
    }
    hull.add(spines);
    const back = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 0.55 + (i / 6) * Math.PI * 0.9;
      back.add(hogSpine(Math.cos(a) * 0.12, 0.1, Math.sin(a) * 0.12, Math.cos(a) * 0.8 - 0.3, 0.9, Math.sin(a) * 0.8, 0.85));
    }
    back.add(hogSpine(-0.05, 0.15, 0, -0.5, 1, 0, 0.9));
    turret.add(back);
    spines.userData.back = back;
    const snout = new THREE.Mesh(hogGeo.snout, hogSnoutMat);
    snout.position.set(0.39, 0.3, 0);
    hull.add(snout);
    for (const z of [-0.075, 0.075]) {
      const eye = new THREE.Mesh(hogGeo.eye, hogSnoutMat);
      eye.position.set(0.13, 0.14, z);
      turret.add(eye);
    }
    const ball = new THREE.Group();
    ball.position.y = 0.36;
    ball.add(new THREE.Mesh(hogGeo.ball, hogBallMat));
    const n = 30, gold = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) { // spines spread evenly over the ball (a Fibonacci sphere)
      const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * gold;
      const dx = Math.cos(a) * r, dz = Math.sin(a) * r;
      ball.add(hogSpine(dx * 0.3, y * 0.3, dz * 0.3, dx, y, dz, 0.85));
    }
    ball.visible = false;
    root.add(ball);
    view.hog = { spines, ball, curled: false, lx: NaN, ly: NaN, bare: false };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'scarab') {
    // « Le Scarabée » (iteration 94): its wing case (two shiny halves split down the middle), mandibles, antennae
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(scarabGeo.wing, scarabCaseMat);
      wing.scale.set(1.3, 0.62, 0.62);
      wing.position.set(-0.14, 0.34, side * 0.16);
      wing.rotation.x = side * 0.12;
      hull.add(wing);
      const jaw = new THREE.Mesh(scarabGeo.jaw, scarabHornMat);
      jaw.rotation.x = Math.PI / 2;
      jaw.rotation.z = side > 0 ? -Math.PI * 0.05 : Math.PI * 0.3;
      jaw.scale.z = 1.4;
      jaw.position.set(0.42, 0.2, side * 0.12);
      if (side < 0) jaw.scale.y = -1;
      hull.add(jaw);
    }
    const feelers: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(0.1, 0.16, side * 0.08);
      const f = new THREE.Mesh(scarabGeo.feeler, scarabHornMat);
      f.position.y = 0.17;
      const tip = new THREE.Mesh(scarabGeo.tip, scarabHornMat);
      tip.position.y = 0.35;
      g.add(f, tip);
      g.rotation.set(side * 0.5, 0, -0.75); // swept forward and out
      g.userData.side = side;
      turret.add(g);
      feelers.push(g);
    }
    const mound = new THREE.Group();
    const hump = new THREE.Mesh(scarabGeo.hump, sandHumpMat);
    hump.scale.set(1, 0.42, 1);
    mound.add(hump);
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Mesh(scarabGeo.grain, i % 2 ? sandGrainMat : sandHumpMat);
      const a = (i / 6) * Math.PI * 2;
      c.position.set(Math.cos(a) * 0.42, 0.04, Math.sin(a) * 0.42);
      c.rotation.set(a, a * 2, 0);
      mound.add(c);
    }
    mound.visible = false;
    root.add(mound);
    view.scarab = { mound, feelers, under: false, dig: 0 };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'beaver') {
    // « Le Castor » (iteration 83): two big orange teeth under a black nose at the front of the hull, little ears on the
    // turret, and a flat tail with a criss-cross of scales trailing behind
    const teeth = new THREE.Group();
    teeth.position.set(0.415, 0.3, 0);
    for (const z of [-0.032, 0.032]) {
      const t = new THREE.Mesh(beaverGeo.tooth, toothMat);
      t.position.set(0, -0.05, z);
      teeth.add(t);
    }
    hull.add(teeth);
    view.teeth = teeth;
    const nose = new THREE.Mesh(beaverGeo.nose, noseMat);
    nose.position.set(0.42, 0.36, 0);
    hull.add(nose);
    const tail = new THREE.Group();
    tail.position.set(-0.4, 0.1, 0);
    const paddle = new THREE.Mesh(beaverGeo.paddle, tailMat);
    paddle.scale.set(1.45, 1, 1);
    paddle.position.x = -0.2;
    tail.add(paddle);
    for (const a of [0.7, -0.7]) for (const o of [-0.1, 0, 0.1]) {
      const sc = new THREE.Mesh(beaverGeo.scale, tailScaleMat);
      sc.position.set(-0.2 + o, 0.022, 0);
      sc.rotation.y = a;
      tail.add(sc);
    }
    hull.add(tail);
    view.tail = tail;
    for (const z of [-0.17, 0.17]) {
      const ear = new THREE.Mesh(beaverGeo.ear, bodyMat);
      ear.position.set(-0.04, 0.15, z);
      ear.scale.set(0.8, 1, 0.6);
      turret.add(ear);
    }
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'yoyo') {
    // « Le Yo-yo » (iteration 80): its yo-yo hangs just past the muzzle, and a spool of string sits on the back deck
    const yo = buildYoyo(0.8);
    yo.position.set(0.68, 0.02, 0);
    turret.add(yo);
    view.yoyo = yo;
    const spool = new THREE.Mesh(yoyoGeo.spool, yoyoFaceMat);
    spool.rotation.x = Math.PI / 2;
    spool.position.set(-0.3, 0.42, 0);
    hull.add(spool);
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'bowler') {
    // a white skittle with two red stripes standing on the turret, and two spare balls on a rack on the back deck
    const pin = new THREE.Group();
    pin.add(new THREE.Mesh(bowlGeo.pin, pinMat));
    for (const y of [0.215, 0.245]) {
      const st = new THREE.Mesh(bowlGeo.stripe, pinRedMat);
      st.position.y = y;
      st.scale.setScalar(y > 0.23 ? 0.92 : 1);
      pin.add(st);
    }
    pin.position.set(-0.08, 0.17, 0);
    turret.add(pin);
    const rack = new THREE.Mesh(bowlGeo.rack, rackMat);
    rack.position.set(-0.3, 0.36, 0);
    hull.add(rack);
    for (const z of [-0.08, 0.08]) {
      const sp = buildBall(0.085 / BOWL_R);
      sp.position.set(-0.3, 0.46, z);
      sp.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      hull.add(sp);
    }
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'artificer') {
    // a wooden rack of three rockets on the back deck, leaning back; a golden band round the turret
    const rack = new THREE.Group();
    const base = new THREE.Mesh(artGeo.rack, rackMat);
    rack.add(base);
    for (let i = 0; i < 3; i++) {
      const r = new THREE.Group();
      const tube = new THREE.Mesh(artGeo.tube, rocketMats[i]);
      const cone = new THREE.Mesh(artGeo.cone, artTipMat);
      cone.position.y = 0.2;
      const st = new THREE.Mesh(artGeo.stick, rackMat);
      st.position.set(0, -0.2, 0.045);
      r.add(tube, cone, st);
      r.position.set(0, 0.17, (i - 1) * 0.1);
      r.rotation.z = 0.45;
      rack.add(r);
    }
    rack.position.set(-0.3, 0.45, 0);
    hull.add(rack);
    const band = new THREE.Mesh(artGeo.band, goldBandMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.04;
    turret.add(band);
    // the lit firecracker it raises over its turret before a throw (FLAG_CHARGING)
    const { stick, wick } = buildCracker();
    stick.position.set(-0.05, 0.42, 0);
    stick.scale.setScalar(1.3);
    stick.visible = false;
    stick.userData.wick = wick;
    turret.add(stick);
    rack.userData.held = stick;
    view.rockets = rack;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'mechanic') {
    // a short barrel, the spanner on the turret, the toolbox on the back deck
    barrel.geometry = geo.shortBarrel;
    barrel.position.x = 0.26;
    muzzle.position.x = 0.42;
    const sp = buildSpanner();
    sp.position.set(-0.02, 0.13, 0);
    turret.add(sp);
    view.spanner = sp;
    const box = new THREE.Group();
    const b = new THREE.Mesh(mechGeo.box, toolboxMat);
    const lid = new THREE.Mesh(mechGeo.lid, toolboxMat);
    lid.position.y = 0.075;
    const grip = new THREE.Mesh(mechGeo.grip, chromeMat);
    grip.position.y = 0.09;
    box.add(b, lid, grip);
    box.position.set(-0.29, 0.43, 0);
    hull.add(box);
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'hopper') {
    const legMat = new THREE.MeshStandardMaterial({ color: shade(enemyColor('hopper'), -0.28), roughness: 0.5, metalness: 0.1 });
    view.legs = [];
    for (const s of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(0.08, 0.3, s * 0.43);
      const thigh = new THREE.Group();
      const tm = new THREE.Mesh(hopperGeo.thigh, legMat);
      tm.position.x = HOP_THIGH / 2;
      const knee = new THREE.Group();
      knee.position.x = HOP_THIGH;
      const kj = new THREE.Mesh(hopperGeo.joint, brassMat);
      const sm = new THREE.Mesh(hopperGeo.shin, legMat);
      sm.position.x = HOP_SHIN / 2;
      const foot = new THREE.Mesh(hopperGeo.foot, barrelMat);
      foot.position.x = HOP_SHIN;
      knee.add(kj, sm, foot);
      thigh.add(tm, knee);
      hip.add(new THREE.Mesh(hopperGeo.joint, brassMat), thigh);
      hull.add(hip);
      view.legs.push({ thigh, knee });
    }
    for (const s of [-1, 1]) {
      const fl = new THREE.Group();
      fl.position.set(0.1, 0.14, s * 0.06);
      fl.rotation.set(s * 0.35, 0, -0.75);
      const stalk = new THREE.Mesh(hopperGeo.feeler, barrelMat);
      stalk.position.y = 0.21;
      const tip = new THREE.Mesh(hopperGeo.tip, brassMat);
      tip.position.y = 0.43;
      fl.add(stalk, tip);
      const eye = new THREE.Mesh(hopperGeo.eye, eyeMat);
      eye.position.set(0.12, 0.1, s * 0.1);
      const pupil = new THREE.Mesh(hopperGeo.pupil, pupilMat);
      pupil.position.set(0.17, 0.11, s * 0.1);
      turret.add(fl, eye, pupil);
    }
    poseLegs(view, HOP_POSE.rest);
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'bombard') {
    // the Bombardier (iteration 35): a giant toy mortar on a gun carriage, bound with gold hoops, a short straight gun in
    // front for close quarters, a pyramid of cannonballs and two ammunition crates on the back deck
    barrel.geometry = geo.shortBarrel;
    barrel.position.x = 0.3;
    muzzle.position.x = 0.46;
    const mount = new THREE.Group();
    mount.position.set(-0.06, 0.05, 0);
    mount.scale.setScalar(1.35);
    const tube = new THREE.Group();
    tube.position.set(0.04, 0.1, 0);
    const pivot = new THREE.Group();
    pivot.rotation.z = MORTAR_TILT + 0.12;
    const pipe = new THREE.Mesh(mortarGeo.tube, barrelMat);
    pipe.rotation.z = -Math.PI / 2;
    pipe.position.x = 0.2;
    const lip = new THREE.Mesh(mortarGeo.lip, goldMat);
    lip.rotation.y = Math.PI / 2;
    lip.position.x = 0.4;
    pivot.add(pipe, lip);
    for (const x of [0.04, 0.16, 0.28]) {
      const hoop = new THREE.Mesh(mortarGeo.hoop, goldMat);
      hoop.rotation.y = Math.PI / 2;
      hoop.position.x = x;
      pivot.add(hoop);
    }
    tube.add(pivot);
    mount.add(tube);
    turret.add(mount);
    for (const [x, y, z] of [[-0.36, 0.43, -0.1], [-0.36, 0.43, 0.1], [-0.2, 0.43, -0.1], [-0.2, 0.43, 0.1], [-0.28, 0.56, 0]]) {
      const b = new THREE.Mesh(mortarGeo.ball, cannonballMat);
      b.position.set(x, y, z);
      hull.add(b);
    }
    for (const z of [-0.27, 0.27]) {
      const crate = new THREE.Mesh(geo.stud, goldMat);
      crate.scale.set(1.6, 1.2, 1.6);
      crate.position.set(0.36, 0.37, z);
      hull.add(crate);
    }
    view.tube = tube;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'train' || info.kind === 'wagon') {
    // « Le Tortillard » (iteration 49): no treads, a chassis on red wheels
    body.visible = false;
    hull.children.forEach((c) => { if (c !== body) c.visible = false; });
    view.wheels = [];
    const loco = info.kind === 'train';
    for (const x of loco ? [-0.3, 0, 0.3] : [-0.24, 0.24]) {
      for (const z of [-0.25, 0.25]) {
        const wh = new THREE.Mesh(trainGeo.wheel, wheelMat);
        wh.rotation.x = Math.PI / 2;
        wh.position.set(x, 0.11, z);
        const hub = new THREE.Mesh(trainGeo.hub, goldMat);
        hub.position.y = Math.sign(z) * 0.01;
        wh.add(hub);
        hull.add(wh);
        view.wheels.push(wh);
      }
    }
    for (const x of loco ? [-0.52] : [-0.44, 0.44]) {
      const hk = new THREE.Mesh(trainGeo.hook, sootMat);
      hk.position.set(x, 0.14, 0);
      hull.add(hk);
    }
    if (loco) {
      dome.visible = cap.visible = barrel.visible = muzzle.visible = false;
      const ch = new THREE.Mesh(trainGeo.chassis, sootMat);
      ch.position.y = 0.17;
      const boiler = new THREE.Mesh(trainGeo.boiler, bodyMat);
      boiler.rotation.z = Math.PI / 2;
      boiler.position.set(0.12, 0.38, 0);
      const face = new THREE.Mesh(trainGeo.front, sootMat);
      face.rotation.z = Math.PI / 2;
      face.position.set(0.41, 0.38, 0);
      hull.add(ch, boiler, face);
      for (const x of [-0.04, 0.16, 0.34]) {
        const b = new THREE.Mesh(trainGeo.band, goldMat);
        b.rotation.z = Math.PI / 2;
        b.position.set(x, 0.38, 0);
        hull.add(b);
      }
      const chim = new THREE.Mesh(trainGeo.chimney, sootMat);
      chim.position.set(0.3, 0.63, 0);
      const lip = new THREE.Mesh(trainGeo.lip, sootMat);
      lip.position.set(0.3, 0.74, 0);
      const steam = new THREE.Mesh(trainGeo.dome, goldMat);
      steam.position.set(0.08, 0.54, 0);
      const cab = new THREE.Mesh(trainGeo.cab, bodyMat);
      cab.position.set(-0.3, 0.42, 0);
      const win = new THREE.Mesh(trainGeo.window, cabWindowMat);
      win.position.set(-0.27, 0.48, 0);
      const roof = new THREE.Mesh(trainGeo.roof, sootMat);
      roof.position.set(-0.3, 0.59, 0);
      const catcher = new THREE.Mesh(trainGeo.catcher, goldMat);
      catcher.rotation.z = -0.75;
      catcher.position.set(0.5, 0.13, 0);
      const lampBox = new THREE.Mesh(trainGeo.lampBox, goldMat);
      lampBox.rotation.z = Math.PI / 2;
      lampBox.position.set(0.44, 0.54, 0);
      hull.add(chim, lip, steam, cab, win, roof, catcher, lampBox);
      view.chimney = lip;
      // the headlamp sits on the front of the boiler (the turret follows the hull for the locomotive)
      lamp.position.set(0.49, 0.54 - 0.37, 0);
    } else {
      const bed = new THREE.Mesh(trainGeo.bed, bodyMat);
      bed.position.y = 0.19;
      hull.add(bed);
      for (const z of [-0.22, 0.22]) {
        const sd = new THREE.Mesh(trainGeo.side, barrelMat);
        sd.position.set(0, 0.26, z);
        hull.add(sd);
      }
      const post = new THREE.Mesh(trainGeo.lip, barrelMat);
      post.scale.set(1.3, 2.4, 1.3);
      post.position.y = 0.27;
      hull.add(post);
    }
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'plow') {
    // « Le Chasse-neige » (iteration 84): its turret is a cab with dark windows and an orange beacon on the roof, the
    // barrel poking out of its front; a wide blade striped black and yellow rides in front of the hull on two arms
    dome.visible = cap.visible = false;
    const cab = new THREE.Mesh(plowGeo.cab, bodyMat);
    cab.position.set(-0.06, 0.1, 0);
    const roof = new THREE.Mesh(plowGeo.roof, plowBlackMat);
    roof.position.set(-0.06, 0.25, 0);
    const pane = new THREE.Mesh(plowGeo.pane, plowPaneMat);
    pane.position.set(0.125, 0.15, 0);
    turret.add(cab, roof, pane);
    for (const z of [-0.232, 0.232]) {
      const sd = new THREE.Mesh(plowGeo.side, plowPaneMat);
      sd.position.set(-0.05, 0.15, z);
      turret.add(sd);
    }
    const beacon = new THREE.Group();
    beacon.position.set(-0.06, 0.29, 0);
    const foot = new THREE.Mesh(plowGeo.beaconFoot, plowBlackMat);
    const glass = new THREE.Mesh(plowGeo.beaconGlass, plowGlassMat.clone());
    glass.position.y = 0.06;
    const mirror = new THREE.Mesh(plowGeo.beaconMirror, plowMirrorMat);
    mirror.position.set(0.02, 0.06, 0);
    beacon.add(foot, glass, mirror);
    turret.add(beacon);
    view.beacon = beacon;
    barrel.position.y = muzzle.position.y = 0.06;
    const blade = new THREE.Group();
    blade.position.set(0.52, 0.2, 0);
    hazardTex ??= hazardTexture();
    const face = new THREE.MeshStandardMaterial({ map: hazardTex, roughness: 0.45, metalness: 0.1 });
    const plate = new THREE.Mesh(plowGeo.blade, [face, plowBlackMat, face, plowBlackMat, plowBlackMat, plowBlackMat]);
    plate.rotation.z = 0.8;
    blade.add(plate);
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(plowGeo.wing, [face, plowBlackMat, face, plowBlackMat, plowBlackMat, plowBlackMat]);
      wing.rotation.set(0, s * 0.6, 0.8);
      wing.position.set(0.04, 0, s * 0.57);
      blade.add(wing);
      const arm = new THREE.Mesh(plowGeo.arm, plowBlackMat);
      arm.position.set(-0.11, -0.04, s * 0.22);
      blade.add(arm);
    }
    hull.add(blade);
    view.blade = blade;
    const pipe = new THREE.Mesh(plowGeo.pipe, plowBlackMat);
    pipe.position.set(-0.33, 0.48, 0.21);
    hull.add(pipe);
    chevronSrc ??= chevronCanvas();
    const tex = new THREE.CanvasTexture(chevronSrc);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    const lane = new THREE.Mesh(plowGeo.lane, new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false }));
    lane.position.y = 0.025;
    lane.visible = false;
    lane.renderOrder = 1;
    hull.add(lane);
    view.lane = lane;
    view.laneA = 0;
    const stars = new THREE.Group();
    for (let k = 0; k < 4; k++) {
      const st = new THREE.Mesh(plowGeo.star, plowStarMat);
      const a = (k * Math.PI) / 2;
      st.position.set(Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36);
      stars.add(st);
    }
    stars.position.y = 0.95;
    stars.visible = false;
    root.add(stars);
    view.dazed = stars;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh && o !== lane) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'trawler') {
    // « Le Chalutier » (iteration 75): a boat on its tracks, a small deck gun for a turret, the wheelhouse behind it
    body.visible = false;
    dome.visible = cap.visible = false;
    const boat = new THREE.Mesh(trawlGeo.hull, bodyMat);
    boat.position.y = 0.14;
    const keel = new THREE.Mesh(trawlGeo.keel, funnelMat);
    keel.position.y = 0.12;
    const rail = new THREE.Mesh(trawlGeo.rail, houseMat);
    rail.position.y = 0.34;
    const house = new THREE.Mesh(trawlGeo.house, houseMat);
    house.position.set(-0.27, 0.47, 0);
    const roof = new THREE.Mesh(trawlGeo.roof, topMat);
    roof.position.set(-0.27, 0.585, 0);
    hull.add(boat, keel, rail, house, roof);
    for (const z of [-0.1, 0, 0.1]) {
      const pane = new THREE.Mesh(trawlGeo.pane, paneMat);
      pane.position.set(-0.14, 0.5, z);
      hull.add(pane);
    }
    const funnel = new THREE.Group();
    const fu = new THREE.Mesh(trawlGeo.funnel, funnelMat);
    const ft = new THREE.Mesh(trawlGeo.funnelTop, treadMat);
    ft.position.y = 0.095;
    funnel.add(fu, ft);
    funnel.position.set(-0.32, 0.69, 0);
    funnel.rotation.z = 0.12;
    hull.add(funnel);
    view.funnel = funnel;
    for (const z of [-0.21, 0.21]) {
      const post = new THREE.Mesh(trawlGeo.post, derrickMat);
      post.position.set(-0.45, 0.49, z);
      post.rotation.z = -0.25;
      hull.add(post);
    }
    const beam = new THREE.Mesh(trawlGeo.beam, derrickMat);
    beam.rotation.x = Math.PI / 2;
    beam.position.set(-0.49, 0.63, 0);
    hull.add(beam);
    const mount = new THREE.Mesh(trawlGeo.mount, topMat);
    mount.position.y = 0.02;
    turret.add(mount);
    barrel.position.y = muzzle.position.y = 0.06;
    view.trawl = buildTrawl();
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'windmill') {
    // « Le Grand Moulin » (iteration 65): its turret is a stone tower with a red roof (it turns to aim, like a mill's cap),
    // the barrel peeking out at its foot; its giant sails are a group of their own (see syncTanks)
    for (const o of turret.children) if (o !== barrel && o !== muzzle) o.visible = false;
    const tw = new THREE.Mesh(grandGeo.tower, millWall);
    tw.position.y = 0.2;
    const bd = new THREE.Mesh(grandGeo.band, millWood);
    bd.position.y = 0.38;
    const rf = new THREE.Mesh(grandGeo.roof, millRoof);
    rf.position.y = 0.5;
    const dr = new THREE.Mesh(grandGeo.door, millWood);
    dr.position.set(-0.23, 0.08, 0);
    turret.add(tw, bd, rf, dr);
    barrel.position.y = muzzle.position.y = 0.05;
    const sails = new THREE.Group();
    const hub = new THREE.Mesh(grandGeo.hub, millWood);
    sails.add(hub);
    const cloth = millCloth();
    for (let k = 0; k < MILL_SAILS; k++) {
      const arm = new THREE.Group();
      arm.rotation.y = (-k * Math.PI * 2) / MILL_SAILS;
      const sp = new THREE.Mesh(grandGeo.spar, millWood);
      sp.position.set((GRAND_MILL_R - 0.15) / 2, 0.018, 0);
      const cl = new THREE.Mesh(grandGeo.cloth, cloth);
      cl.position.set((GRAND_MILL_R + GRAND_MILL_HUB + 0.12) / 2, 0, 0.06);
      arm.add(sp, cl);
      sails.add(arm);
    }
    sails.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    // the circle its sails sweep, faintly drawn on the floor (it rolls with it)
    const ring = new THREE.Mesh(grandGeo.ring, new THREE.MeshBasicMaterial({ color: 0x5a3f28, transparent: true, opacity: 0.2, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.025 - GRAND_SAIL_Y;
    ring.renderOrder = 1;
    ring.name = 'ring';
    sails.add(ring);
    sails.position.y = GRAND_SAIL_Y;
    view.bigSails = sails;
    view.bigKick = 0;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'turret') {
    // « Les renforts » (iteration 78): no tracks, a wooden tower on its stone footing, a red band and battlements, with a
    // little cannon on a drum that turns on top
    for (const o of hull.children) o.visible = false;
    const foot = new THREE.Mesh(turretGeo.foot, fortStone);
    foot.position.y = 0.03;
    const tower = new THREE.Mesh(turretGeo.tower, turretWood);
    tower.position.y = 0.2;
    const band = new THREE.Mesh(turretGeo.band, fortRoof);
    band.position.y = 0.29;
    const pole = new THREE.Mesh(siteGeo.stake, fortDark);
    pole.position.set(-0.2, 0.5, -0.2);
    const flag = new THREE.Mesh(siteGeo.pennant, turretPennant);
    flag.position.set(-0.2, 0.62, -0.2);
    hull.add(foot, tower, band, pole, flag);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const m = new THREE.Mesh(turretGeo.merlon, fortWood);
      m.position.set(Math.cos(a) * 0.24, 0.37, Math.sin(a) * 0.24);
      m.rotation.y = -a;
      hull.add(m);
    }
    dome.geometry = turretGeo.drum;
    dome.material = fortDark;
    cap.visible = false;
    const site = new THREE.Group();
    const ring = new THREE.Mesh(siteGeo.ring, siteRingMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    ring.renderOrder = 1;
    site.add(ring);
    const planks: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const pl = new THREE.Mesh(plankGeo, plankGhostMat);
      pl.position.set(0, 0.035 + i * 0.055, 0);
      pl.rotation.y = i * 0.9 + 0.3;
      site.add(pl);
      planks.push(pl);
    }
    const stake = new THREE.Mesh(siteGeo.stake, fortDark);
    stake.position.set(0.42, 0.17, -0.2);
    const pennant = new THREE.Mesh(siteGeo.pennant, fortRoof);
    pennant.position.set(0.42, 0.3, -0.2);
    site.add(stake, pennant);
    site.userData.planks = planks;
    site.userData.pennant = pennant;
    site.visible = false;
    view.site = site;
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (info.kind === 'fort') {
    // « Le siège » (iteration 76): no tank at all, a wooden fort on its rock: a palisade with battlements, four towers
    // with red pointed roofs, a keep in the middle and its orange pennant
    for (const o of hull.children) o.visible = false;
    turret.visible = false;
    const fort = new THREE.Group();
    fort.scale.y = 0.78;
    const rock = new THREE.Mesh(fortGeo.rock, fortStone);
    rock.position.y = 0.025;
    const wall = new THREE.Mesh(fortGeo.wall, fortWood);
    wall.position.y = 0.12;
    fort.add(rock, wall);
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      for (const u of [-0.12, -0.04, 0.04, 0.12]) {
        const m = new THREE.Mesh(fortGeo.merlon, fortWood);
        m.position.set(ca * 0.225 - sa * u, 0.215, sa * 0.225 + ca * u);
        fort.add(m);
      }
    }
    const door = new THREE.Mesh(fortGeo.door, fortDark);
    door.position.set(0.252, 0.095, 0);
    fort.add(door);
    const roofs: THREE.Object3D[] = [];
    for (const [x, z] of [[0.25, 0.25], [-0.25, 0.25], [-0.25, -0.25], [0.25, -0.25]]) {
      const tw = new THREE.Mesh(fortGeo.tower, fortWood);
      tw.position.set(x, 0.175, z);
      const rf = new THREE.Mesh(fortGeo.roof, fortRoof);
      rf.position.set(x, 0.4, z);
      fort.add(tw, rf);
      roofs.push(rf);
    }
    const keep = new THREE.Mesh(fortGeo.keep, fortDark);
    keep.position.y = 0.26;
    const kr = new THREE.Mesh(fortGeo.keepRoof, fortRoof);
    kr.rotation.y = Math.PI / 4;
    kr.position.y = 0.4;
    const pole = new THREE.Mesh(fortGeo.pole, fortDark);
    pole.position.y = 0.55;
    const flag = new THREE.Mesh(fortGeo.flag, fortFlag);
    flag.position.set(0, 0.62, 0);
    fort.add(keep, kr, pole, flag);
    hull.add(fort);
    view.fort = { roofs, flag, shown: info.hp ?? 0 };
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
  }
  if (armorGroup) {
    view.armor = armorGroup;
    const collar = turret.getObjectByName('collar');
    if (collar) armorGroup.userData.collar = collar;
  }
  hull.scale.setScalar(scale);
  turret.scale.setScalar(scale);
  if (info.kind === 'player') {
    const ring = new THREE.Mesh(geo.ring, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.015;
    root.add(ring);
    view.ring = ring;
  }
  return view;
}

// ------------------------------------------------------------------ renderer

/** « Les chaises musicales » (iteration 117): one stool on the table, and where it is in its animations. */
interface Stool { root: THREE.Group; seat: THREE.Group; cushion: THREE.Mesh; halo: THREE.Mesh; haloMat: THREE.MeshBasicMaterial; clock: THREE.Mesh; clockMat: THREE.MeshBasicMaterial; pop: number; gone: number; by: number; squash: number; lift: number }

export class Renderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  private camTarget = new THREE.Vector3(W / 2, 0, H / 2 + 0.4);
  private shake = 0;
  /** « Les options » (iteration 43): 0 turns the screen shake off, for players who feel sick with it. */
  shakeScale = 1;
  private floorCanvas!: HTMLCanvasElement;
  private floorCtx!: CanvasRenderingContext2D;
  private floorTex!: THREE.CanvasTexture;
  private floorDirty = false;
  private floorTimer = 0;
  private levelGroup = new THREE.Group();
  private blocks = new Map<number, THREE.Mesh>();
  private portals: PortalView[] = [];
  // tunnels (iteration 13): an arched toy-train tunnel per cell, its roof fades while a tank is inside
  /** Conveyor belts (iteration 16): one instanced slab per belt cell, a single texture scrolls them all along. */
  private beltTex = beltTexture();
  private beltMat = new THREE.MeshStandardMaterial({ map: this.beltTex, roughness: 0.85 });
  private beltGeo = new THREE.PlaneGeometry(1, 0.94).rotateX(-Math.PI / 2);
  private beltMesh?: THREE.InstancedMesh;
  /** Ice (iteration 21): one glossy slab per ice cell, snow falls over the table while the level has some. */
  private iceMat = new THREE.MeshStandardMaterial({ map: iceTexture(), roughness: 0.1, metalness: 0.25 });
  private iceGeo = new THREE.BoxGeometry(1, 0.03, 1);
  private iceMesh?: THREE.InstancedMesh;
  private iceCells = new Set<number>();
  /** « La glace qui craque » (iteration 101): which instance of the ice mesh each slab is, and the holes of icy water. */
  private iceIndex = new Map<number, number>();
  private waterCells = new Set<number>();
  private sinkingSlabs: { mesh: THREE.Mesh; t: number; spin: number }[] = [];
  /** Skate scratches (iteration 38): the ice slabs hide the floor's tread marks, so the tanks scratch a layer of their own above
   * the ice. That is how a white (invisible) tank gives itself away on the ice, as it does on the bare floor. */
  private scratchCanvas?: HTMLCanvasElement;
  private scratchCtx?: CanvasRenderingContext2D;
  private scratchTex?: THREE.CanvasTexture;
  private scratchMesh?: THREE.Mesh;
  private scratchDirty = false;
  private scratchFade = 0;
  private scratchTimer = 0;
  /**
   * « La neige » (iteration 42): a layer of snow over the floor, on a canvas of its own. The tanks plough trails into it
   * (packed snow, a little grey-blue), the blasts blow it away, and the snowfall slowly covers it all again.
   */
  private snowCells = new Set<number>();
  private snowCanvas?: HTMLCanvasElement;
  private snowCtx?: CanvasRenderingContext2D;
  private snowBase?: HTMLCanvasElement;
  private snowTex?: THREE.CanvasTexture;
  private snowMesh?: THREE.Mesh;
  private snowDirty = false;
  private snowTimer = 0;
  private snowFall = 0;
  private snowPacked = new Set<number>();
  /** « Les dunes » (iteration 36): the sand cells of the table, painted into the floor texture. */
  private sandCells = new Set<number>();
  /** « Les sables mouvants » (iteration 59): the quicksand cells, and the whirls turning on them. */
  private quickCells = new Set<number>();
  private quickSwirls: THREE.Mesh[] = [];
  private quickTex?: THREE.CanvasTexture;
  private quickGeo = new THREE.CircleGeometry(0.6, 32);
  /** « Le Givré » (iteration 31): its frost, slabs of ice laid and melted as the snapshots say. */
  private frostMat = new THREE.MeshStandardMaterial({ map: iceTexture(), color: 0xe6f6ff, roughness: 0.18, metalness: 0.15, emissive: 0x5fa8d8, emissiveIntensity: 0.18, transparent: true, opacity: 0.88 });
  private frostMesh?: THREE.InstancedMesh;
  private frostCells = new Map<number, { life: number; born: number }>();
  private snow?: THREE.Points;
  private snowPos = new Float32Array(SNOW_FLAKES * 3);
  private snowSeed = new Float32Array(SNOW_FLAKES);
  /** Wind (iteration 23): where it mainly blows (undefined on a calm table), and the tick the gust is read at (set every frame). */
  private windBase?: number;
  windTick = 0;
  private leaves?: THREE.InstancedMesh;
  private leafSt = new Float32Array(LEAVES * 5); // x, height, z, spin phase, own speed
  private gustLines?: THREE.LineSegments;
  private gustPos = new Float32Array(GUSTS * 6);
  private gustLife = new Float32Array(GUSTS);
  private sock?: THREE.Group;
  private sockPivot?: THREE.Group;
  private windDummy = new THREE.Object3D();
  /** Fog (iteration 26): the seed of the banks of mist (undefined on a clear table), the tick they are read at (set every frame). */
  private fogSeed?: number;
  fogTick = 0;
  /** « La tempête de sable » (iteration 93): fog in the wind is a sandstorm; where the wind mainly blows (undefined otherwise). */
  private sandWind?: number;
  /** Who sees through the mist around them: set by the game (teammates in coop, only oneself in versus). */
  fogAlly?: (id: number) => boolean;
  /** « Les paratonnerres » (iteration 70, the small one): my tank drifts sideways on the ice (how much, 0 to 1): the skates squeak. */
  onSkid?: (side: number) => void;
  private fogMesh?: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private fogNow: FogBank[] = [];
  private fogSeers: { x: number; y: number }[] = [];
  private fogAmt = 0;
  private fogStart = 0;
  private fogHorn = 0;
  /** « Le blizzard » (iteration 54): squalls on this table (read at windTick), the veil of snow, and the squall of this frame. */
  private blizzOn = false;
  private blizzMesh?: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  /** Thickness of the squall this frame (0 clear, 1 its heart). */
  whiteNow = 0;
  /** Called now and then on a foggy table (for the foghorn). */
  onFogHorn?: () => void;
  private tunnels: { cell: number; root: THREE.Group; mats: THREE.Material[]; geos: THREE.BufferGeometry[]; op: number }[] = [];
  private tunnelBusy = new Set<number>();
  private tunnelGeo = {
    shell: new THREE.CylinderGeometry(0.5, 0.5, 1, 20, 1, true, 0, Math.PI),
    inner: new THREE.CylinderGeometry(0.44, 0.44, 1, 20, 1, true, 0, Math.PI),
    rim: new THREE.TorusGeometry(0.47, 0.055, 8, 22, Math.PI),
    key: new THREE.BoxGeometry(0.12, 0.13, 0.1),
  };
  private swirlTex = swirlTexture();
  private portalGeo = { ring: new THREE.TorusGeometry(0.4, 0.055, 10, 40), swirl: new THREE.CircleGeometry(0.38, 36), rim: new THREE.CylinderGeometry(0.46, 0.48, 0.05, 36) };
  private portalRimMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2c, roughness: 0.7 });
  private tanks = new Map<number, TankView>();
  private bullets = new Map<number, THREE.Mesh>();
  private mines = new Map<number, THREE.Group>();
  private crates = new Map<number, CrateView>();
  private crateMats = new Map<BonusKind | 'gold', THREE.MeshStandardMaterial>();
  private cubeMat = new THREE.MeshStandardMaterial({ color: 0xd6f2ff, emissive: 0x6fb8e0, emissiveIntensity: 0.35, transparent: true, opacity: 0.55, roughness: 0.08, metalness: 0.1, depthWrite: false });
  private iceEdgeMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
  private bubbleMat = new THREE.MeshStandardMaterial({ color: 0x4fd1ff, emissive: 0x2a9fd0, emissiveIntensity: 0.6, transparent: true, opacity: 0.4, roughness: 0.15, depthWrite: false });
  private glow: ParticleSystem;
  private smoke: ParticleSystem;
  private debris: ParticleSystem;
  private shocks: { mesh: THREE.Mesh; t: number; max: number; size: number }[] = [];
  /** « Le Mécano » (iteration 51): the repairs going on, by Mécano id (the wreck, where it lies, when the work began). */
  private repairs = new Map<number, { wreck: number; x: number; y: number; t0: number; dur: number; ring: THREE.Group }>();
  /** « La relève » (iteration 66): player wrecks waiting for help (tank id → share of the work done, 0 to 1), and their props. */
  private rescueK = new Map<number, number>();
  private rescueProps = new Map<number, { g: THREE.Group; zone: THREE.Mesh; zoneMat: THREE.MeshBasicMaterial; cloth: THREE.Mesh; ticks: THREE.Mesh[]; k: number }>();
  private flash: THREE.PointLight;
  private flashT = 0;
  private bulletMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d0, emissiveIntensity: 0.6, roughness: 0.3 });
  private rocketMat = new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xff7a1a, emissiveIntensity: 1.2, roughness: 0.3 });
  private mineMat = new THREE.MeshStandardMaterial({ color: 0xf4c542, roughness: 0.5, metalness: 0.2 });
  private mineTopMat = new THREE.MeshStandardMaterial({ color: 0x3a3a40, roughness: 0.6 });
  private ledOn = new THREE.MeshBasicMaterial({ color: 0xff3030 });
  private ledOff = new THREE.MeshBasicMaterial({ color: 0x551515 });
  // « Détonateur » (iteration 52): the remote mine's antenna and its green light (red once it is set off)
  private antennaMat = new THREE.MeshStandardMaterial({ color: 0x2c2c32, roughness: 0.4, metalness: 0.6 });
  private remoteOn = new THREE.MeshBasicMaterial({ color: 0x5dff7a });
  private remoteOff = new THREE.MeshBasicMaterial({ color: 0x1c4a24 });
  // « Passe-muraille » (iteration 52): a pale see-through shell, drawn over the walls it flies through
  private ghostMat = new THREE.MeshStandardMaterial({ color: 0xe6fff8, emissive: 0x9fe8d8, emissiveIntensity: 0.9, roughness: 0.2, transparent: true, opacity: 0.6, depthTest: false, depthWrite: false });
  private wallGeo = new RoundedBoxGeometry(0.98, WALL_H, 0.98, 3, 0.06);
  private tallGeo = new RoundedBoxGeometry(0.98, TALL_H, 0.98, 3, 0.06);
  private wallMat = new THREE.MeshStandardMaterial({ map: woodTexture('#d9b98a', '#8a5a2b'), roughness: 0.75 });
  private tallMat = new THREE.MeshStandardMaterial({ map: woodTexture('#c9a46f', '#6e4520'), roughness: 0.75 });
  private corkMat = new THREE.MeshStandardMaterial({ map: corkTexture(), roughness: 0.95 });
  private raycaster = new THREE.Raycaster();
  private aimPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.45);
  // night: the daylight fades out, tanks drive with headlights and shells light up the walls
  private hemi: THREE.HemisphereLight;
  private sun: THREE.DirectionalLight;
  private rim: THREE.DirectionalLight;
  private heads: THREE.SpotLight[] = [];
  private beamLights: THREE.SpotLight[] = [];
  /** The live map (main.ts and the demo keep it up to date in place): the Veilleur's beam stops at its walls. */
  private beamTiles: ArrayLike<number> = [];
  private shellLights: THREE.PointLight[] = [];
  private night = 0;
  private nightTarget = 0;
  private nightApplied = -1;
  private nightStart = 0;
  private tmpColor = new THREE.Color();
  // storm (iteration 9): rain, a darker sky, announced strikes and lightning that lights up the whole table
  private storm = 0;
  private stormTarget = 0;
  private rain: THREE.LineSegments;
  private rainPos: Float32Array;
  private rainSpeed: Float32Array;
  private zaps: { mesh: THREE.Mesh; core: THREE.Mesh; x: number; y: number; t: number; max: number }[] = [];
  private rising: { mesh: THREE.Mesh; t: number }[] = [];
  // « Les ponts » (iteration 33): the deck of each bridge cell, and the planks of fallen ones tumbling into the pit
  private bridges = new Map<number, THREE.Group>();
  private falling: { obj: THREE.Object3D; vy: number; spin: THREE.Vector3; t: number; vx?: number; vz?: number; life?: number }[] = [];
  /** « Les bonshommes de neige » (iteration 53): the snowmen of the table, by cell; the head (with its hat) looks at the nearest tank. */
  /** « Les tonneaux » (iteration 118): the powder kegs by cell, and those whose fuse burns (seconds since it was lit). */
  private kegs = new Map<number, { root: THREE.Group; fuse: THREE.Object3D; lit: number }>();
  private snowmen = new Map<number, { root: THREE.Group; head?: THREE.Group; x: number; y: number; look: number; wobble: number }>();
  /** « Les miroirs » (iteration 57): the mirrors of the table, by cell; each turns toward its angle and flashes on a glint. */
  private mirrors = new Map<number, { root: THREE.Group; pane: THREE.Group; glass: THREE.MeshStandardMaterial; angle: number; flash: number }>();
  /** « Les réverbères » (iteration 62): the street lamps of the table, by cell; state 1 lit, 0 broken, 2 flickering back on. */
  private lamps = new Map<number, { root: THREE.Group; globe: THREE.MeshStandardMaterial; pool: THREE.Mesh; x: number; y: number; on: number; state: number; flick: number }>();
  /** A fixed pool of lights for the first lamps of the table (shown at night only, so the shaders compile once per level). */
  private lampLights: THREE.PointLight[] = [];
  /** « Les moulins » (iteration 63): the windmills of the table, in the order of their cells (the order of the snapshot's R). */
  private mills: { root: THREE.Group; sails: THREE.Group; x: number; y: number; kick: number }[] = [];
  /** « Le phare » (iteration 73): the lighthouses, their turning lens, their beam (fan on the floor, shaft in the air). */
  private beacons: { root: THREE.Group; lens: THREE.Group; glass: THREE.MeshStandardMaterial; beam: THREE.Group; fan: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; shaft: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; x: number; y: number; kick: number }[] = [];
  /** Where their beams point right now (radians, one per lighthouse). */
  private beaconAngles: number[] = [];
  /** Was our own tank in a beam on the previous frame? */
  private meInBeam = false;
  /** The beam sweeps over our own tank (the enemies see it now). */
  onBeamSpot?: () => void;
  /** « Les champignons » (iteration 69): the bumpers, by cell; `kick` 1 right after a shell bounced off it, fading. */
  private bumpers = new Map<number, { root: THREE.Group; body: THREE.Object3D; cap: THREE.Mesh; lit: THREE.MeshStandardMaterial; kick: number; x: number; y: number }>();
  /** « Le flipper » (iteration 72): the golden bumper's marks (a glowing ring on the floor, a crown of stars above) and its cell. */
  private goldMark?: { root: THREE.Group; ring: THREE.Mesh; halo: THREE.Mesh; stars: THREE.Group };
  private goldCell = -1;
  private goldT = 0;
  /** « Les paratonnerres » (iteration 70): the lightning rods, by cell; `warn` counts down a strike announced on it, `hum` fades after one. */
  /** « Les dominos » (iteration 79): each domino turns on a pivot at the foot of the face it falls toward. */
  /** « Les haies » (iteration 85): each hedge cell, its height now and wanted (1 whole, HEDGE_STUMP trimmed), its rustle, see-through or not. */
  private hedges = new Map<number, { root: THREE.Group; parts: THREE.Mesh[]; tones: number[]; h: number; want: number; shake: number; glass: boolean; seed: number }>();
  private hedgeLast = new Map<number, [number, number]>();
  private hedgeSeers: { x: number; y: number }[] = [];
  private dominoes = new Map<number, { root: THREE.Group; pivot: THREE.Group; slab: THREE.Mesh; dir: number; a: number; from: number; to: number; t: number; dur: number; landed: boolean }>();
  private rods = new Map<number, { root: THREE.Group; tip: THREE.MeshStandardMaterial; reach: THREE.Mesh; shock: THREE.Mesh; x: number; y: number; warn: number; max: number; hum: number }>();
  private lampPoolTex?: THREE.CanvasTexture;
  private plankGeo = new RoundedBoxGeometry(0.9, 0.05, 0.155, 2, 0.015);
  private railGeo = new THREE.BoxGeometry(0.06, 0.05, 1);
  private postGeo = new THREE.CylinderGeometry(0.035, 0.04, 0.26, 8);
  private ropeGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 5);
  private plankMats = [
    new THREE.MeshStandardMaterial({ map: woodTexture('#c79a62', '#6e4520'), roughness: 0.8 }),
    new THREE.MeshStandardMaterial({ map: woodTexture('#b3854f', '#5e3b20'), roughness: 0.8 }),
  ];
  private ropeMat = new THREE.MeshStandardMaterial({ color: 0xe6d3a3, roughness: 0.9 });
  private quakes: { mesh: THREE.Mesh; core: THREE.Mesh; x: number; y: number; t: number; max: number }[] = [];
  private bolts: { meshes: THREE.Mesh[]; t: number; max: number }[] = [];
  private boltMat = new THREE.MeshBasicMaterial({ color: 0xeef4ff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
  private boltGlowMat = new THREE.MeshBasicMaterial({ color: 0x7fa8ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
  /** 1 right when the lightning falls, then fades: the sky lights up and invisible tanks show for an instant. */
  lightning = 0;
  private baseHemi = 1.1;
  private baseSun = 2.4;
  time = 0;

  /** « Les options » (iteration 43): « eco » draws fewer pixels and no soft shadows, for small laptops and old phones. */
  setQuality(q: 'auto' | 'eco') {
    const eco = q === 'eco';
    this.renderer.setPixelRatio(eco ? 1 : Math.min(devicePixelRatio, 2));
    const type = eco ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
    if (this.renderer.shadowMap.type !== type) { this.renderer.shadowMap.type = type; this.renderer.shadowMap.needsUpdate = true; }
  }

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.5, 200);

    const hemi = (this.hemi = new THREE.HemisphereLight(0xfff3e0, 0x5a4a3c, 1.1));
    this.scene.add(hemi);
    const sun = (this.sun = new THREE.DirectionalLight(0xfff0d8, 2.4));
    sun.position.set(W / 2 - 7, 20, H / 2 - 9);
    sun.target.position.set(W / 2, 0, H / 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -17; sc.right = 17; sc.top = 15; sc.bottom = -15; sc.near = 1; sc.far = 60;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 4;
    this.scene.add(sun, sun.target);
    const rim = (this.rim = new THREE.DirectionalLight(0x9ec5ff, 0.5));
    rim.position.set(W / 2 + 10, 8, H / 2 + 12);
    this.scene.add(rim);

    this.flash = new THREE.PointLight(0xffa040, 0, 7, 1.6);
    this.scene.add(this.flash);
    // a fixed pool of night lights (hidden by day) so the shaders compile once per level, not per shot
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.SpotLight(0xffe9c0, 0, 9, 0.48, 0.65, 1.3);
      sp.visible = false;
      this.scene.add(sp, sp.target);
      this.heads.push(sp);
    }
    // « Le Veilleur » (iteration 47): two more spotlights for its beam at night
    for (let i = 0; i < 2; i++) {
      const sp = new THREE.SpotLight(0xfff0c0, 0, WATCH_RANGE + 1, WATCH_HALF * 1.1, 0.35, 1.1);
      sp.visible = false;
      this.scene.add(sp, sp.target);
      this.beamLights.push(sp);
    }
    // « Les réverbères » (iteration 62): six warm lights for the street lamps
    for (let i = 0; i < 6; i++) {
      const pl = new THREE.PointLight(0xffc870, 0, LAMP_R * 2.1, 1.3);
      pl.visible = false;
      this.scene.add(pl);
      this.lampLights.push(pl);
    }
    for (let i = 0; i < 3; i++) {
      const pl = new THREE.PointLight(0xffd9a0, 0, 3, 1.5);
      pl.visible = false;
      this.scene.add(pl);
      this.shellLights.push(pl);
    }

    // table under the arena
    const table = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120),
      new THREE.MeshStandardMaterial({ color: 0x23262f, roughness: 0.95 }),
    );
    table.rotation.x = -Math.PI / 2;
    table.position.set(W / 2, -0.02, H / 2);
    table.receiveShadow = true;
    this.scene.add(table);

    // border frame
    const frameMat = new THREE.MeshStandardMaterial({ map: woodTexture('#8a5a36', '#4a2a12'), roughness: 0.7 });
    const add = (w: number, d: number, x: number, z: number) => {
      const m = new THREE.Mesh(new RoundedBoxGeometry(w, WALL_H + 0.1, d, 3, 0.08), frameMat);
      m.position.set(x, (WALL_H + 0.1) / 2 - 0.02, z);
      m.castShadow = m.receiveShadow = true;
      this.scene.add(m);
    };
    add(W + 1.2, 0.6, W / 2, -0.3);
    add(W + 1.2, 0.6, W / 2, H + 0.3);
    add(0.6, H, -0.3, H / 2);
    add(0.6, H, W + 0.3, H / 2);

    // floor
    this.floorCanvas = document.createElement('canvas');
    this.floorCanvas.width = W * PX;
    this.floorCanvas.height = H * PX;
    this.floorCtx = this.floorCanvas.getContext('2d')!;
    this.floorTex = new THREE.CanvasTexture(this.floorCanvas);
    this.floorTex.colorSpace = THREE.SRGBColorSpace;
    this.floorTex.anisotropy = 8;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: this.floorTex, roughness: 0.92 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(W / 2, 0, H / 2);
    floor.receiveShadow = true;
    this.scene.add(floor);
    this.scene.add(this.levelGroup);

    this.glow = new ParticleSystem(this.scene, 900, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.smoke = new ParticleSystem(this.scene, 1400, new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.32, depthWrite: false }));
    this.debris = new ParticleSystem(this.scene, 300, new THREE.MeshStandardMaterial({ roughness: 0.6 }), true);

    // rain: a pool of streaks falling over the table (hidden unless it storms)
    const N = RAIN_DROPS;
    this.rainPos = new Float32Array(N * 6);
    this.rainSpeed = new Float32Array(N);
    for (let i = 0; i < N; i++) this.resetDrop(i, Math.random() * 9);
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xb8cdf5, transparent: true, opacity: 0.42, depthWrite: false }));
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.scene.add(this.rain);

    this.resize();
    addEventListener('resize', () => this.resize());
    // iPhone (player feedback #24): after a rotation, the resize event can come before the page has its new size,
    // and the table stayed stretched; the frame loop also checks the canvas size (see render)
    addEventListener('orientationchange', () => setTimeout(() => this.resize(), 250));
    visualViewport?.addEventListener('resize', () => this.resize());
  }
  private sizeW = 0;
  private sizeH = 0;

  private resetDrop(i: number, h: number) {
    const x = -1 + Math.random() * (W + 2), z = -1 + Math.random() * (H + 2);
    const p = this.rainPos, o = i * 6;
    p[o] = x; p[o + 1] = h; p[o + 2] = z;
    p[o + 3] = x - 0.06; p[o + 4] = h - 0.45; p[o + 5] = z + 0.1;
    this.rainSpeed[i] = 11 + Math.random() * 5;
  }

  /** Storm: rain and a heavier sky come in, like the night does. */
  setStorm(on: boolean) {
    this.stormTarget = on ? 1 : 0;
    if (!on) { this.storm = 0; this.lightning = 0; }
    this.rain.visible = on;
    this.nightApplied = -1;
    for (const z of this.zaps) { this.scene.remove(z.mesh, z.core); (z.mesh.material as THREE.Material).dispose(); (z.core.material as THREE.Material).dispose(); }
    this.zaps = [];
  }
  get isStorm() { return this.stormTarget > 0; }

  /** A strike is announced: a crackling ring that tightens on the spot until the lightning falls. */
  zap(x: number, y: number, warn: number) {
    const mesh = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xbcd4ff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.04, y);
    mesh.scale.setScalar(BOLT_R);
    const core = new THREE.Mesh(geo.disc, new THREE.MeshBasicMaterial({ color: 0x9fbfff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    core.rotation.x = -Math.PI / 2;
    core.position.set(x, 0.03, y);
    core.scale.setScalar(BOLT_R);
    this.scene.add(mesh, core);
    this.zaps.push({ mesh, core, x, y, t: 0, max: warn });
  }

  /** One jagged stroke of lightning (a thin core and its glow), from (x0, h0, z0) to (x1, h1, z1). */
  private boltBranch(meshes: THREE.Mesh[], x0: number, h0: number, z0: number, x1: number, z1: number, h1: number, n: number, rad: number) {
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= n; k++) {
      const u = k / n, j = k === 0 || k === n ? 0 : 0.45 * (1 - u * 0.5);
      pts.push(new THREE.Vector3(x0 + (x1 - x0) * u + (Math.random() - 0.5) * j, h0 + (h1 - h0) * u, z0 + (z1 - z0) * u + (Math.random() - 0.5) * j));
    }
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let k = 0; k < n; k++) path.add(new THREE.LineCurve3(pts[k], pts[k + 1]));
    meshes.push(new THREE.Mesh(new THREE.TubeGeometry(path, n * 2, rad, 4, false), this.boltMat));
    meshes.push(new THREE.Mesh(new THREE.TubeGeometry(path, n * 2, rad * 3.2, 5, false), this.boltGlowMat));
    return pts;
  }

  /** The Grondeur calls the lightning (iteration 18): a stroke shoots up from its rod into its cloud, a blue shock wave. */
  call(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    const meshes: THREE.Mesh[] = [];
    this.boltBranch(meshes, x, 0.95, y, x + (Math.random() - 0.5) * 0.3, y + (Math.random() - 0.5) * 0.3, 2.15, 6, 0.035);
    this.boltBranch(meshes, x, 2.3, y, x + (Math.random() - 0.5) * 4, y - 3 - Math.random() * 2, 14, 9, 0.03);
    for (const m of meshes) this.scene.add(m);
    this.bolts.push({ meshes, t: 0, max: 0.28 });
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0x8fc0ff, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.08, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.45, size: 2 });
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.6;
      this.glow.emit({ x, y: 2.1, z: y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.35 + Math.random() * 0.3, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: 0x6f9dff, grav: 4, drag: 1.5 });
    }
    if (v?.cloud) v.cloud.userData.boom = 1;
    this.lightning = Math.max(this.lightning, 0.5);
    this.flash.color.setHex(0xa9c8ff);
    this.flash.position.set(x, 2, y);
    this.flash.intensity = 40;
    this.flashT = 0.2;
    this.shake = Math.max(this.shake, 0.15);
  }

  /** The lightning falls: a jagged bolt from the sky, a white flash over everything, a blast and a star-shaped scorch. */
  bolt(x: number, y: number) {
    for (let i = this.zaps.length - 1; i >= 0; i--) {
      const z = this.zaps[i];
      if (Math.hypot(z.x - x, z.y - y) > 0.3) continue;
      this.scene.remove(z.mesh, z.core);
      (z.mesh.material as THREE.Material).dispose(); (z.core.material as THREE.Material).dispose();
      this.zaps.splice(i, 1);
    }
    const meshes: THREE.Mesh[] = [];
    const branch = (x0: number, h0: number, z0: number, x1: number, z1: number, h1: number, n: number, rad: number) => this.boltBranch(meshes, x0, h0, z0, x1, z1, h1, n, rad);
    const top = branch(x + (Math.random() - 0.5) * 3, 16, y - 4 - Math.random() * 2, x, y, 0, 12, 0.05);
    for (let b = 0; b < 2; b++) {
      const p = top[3 + Math.floor(Math.random() * 6)];
      branch(p.x, p.y, p.z, p.x + (Math.random() - 0.5) * 3, p.z + (Math.random() - 0.5) * 3, p.y * (0.2 + Math.random() * 0.4), 5, 0.025);
    }
    for (const m of meshes) this.scene.add(m);
    this.bolts.push({ meshes, t: 0, max: 0.32 });
    this.lightning = 1;
    this.explosion(x, y, false);
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 4;
      this.glow.emit({ x, y: 0.15, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 4, vz: Math.sin(a) * sp, life: 0.3 + Math.random() * 0.3, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: 0x6f9dff, grav: 8, drag: 1.5 });
    }
    this.flash.color.setHex(0xcfe0ff);
    this.flash.position.set(x, 2, y);
    this.flash.intensity = 70;
    this.flashT = 0.3;
    this.shake = Math.max(this.shake, 0.4);
    this.floorMark((g) => {
      g.save();
      g.translate(x * PX, y * PX);
      g.strokeStyle = 'rgba(20,24,40,0.5)';
      g.lineCap = 'round';
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * Math.PI * 2 + Math.random() * 0.4, l = PX * (0.5 + Math.random() * 0.6);
        g.lineWidth = 2 + Math.random() * 4;
        g.beginPath(); g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * l * 0.5 + (Math.random() - 0.5) * 8, Math.sin(a) * l * 0.5 + (Math.random() - 0.5) * 8);
        g.lineTo(Math.cos(a) * l, Math.sin(a) * l);
        g.stroke();
      }
      g.restore();
    });
  }

  private animateStorm(dt: number) {
    if (this.storm !== this.stormTarget) { this.storm = Math.min(this.stormTarget, this.storm + dt / 1.2); this.nightApplied = -1; }
    if (this.lightning > 0) this.lightning = Math.max(0, this.lightning - dt * 2.2);
    if (this.flashT <= 0 && this.flash.color.getHex() !== 0xffa040) this.flash.color.setHex(0xffa040);
    // the sky: a far-off flicker now and then (no strike), and the big flash of a real one
    if (this.storm > 0.5 && Math.random() < dt * 0.12) this.lightning = Math.max(this.lightning, 0.35);
    const fl = this.lightning > 0 ? this.lightning * (0.7 + 0.3 * Math.sin(this.time * 70)) : 0;
    this.hemi.intensity = this.baseHemi + fl * 3.2;
    this.sun.intensity = this.baseSun + fl * 2;
    if (this.rain.visible) {
      const p = this.rainPos, N = RAIN_DROPS;
      const k = this.storm;
      for (let i = 0; i < N; i++) {
        const o = i * 6, d = this.rainSpeed[i] * dt;
        p[o + 1] -= d; p[o + 4] -= d;
        p[o] -= d * 0.13; p[o + 3] -= d * 0.13;
        p[o + 2] += d * 0.22; p[o + 5] += d * 0.22;
        if (p[o + 4] <= 0) {
          if (Math.random() < 0.08 * k && p[o] > 0 && p[o] < W && p[o + 2] > 0 && p[o + 2] < H) {
            this.glow.emit({ x: p[o], y: 0.05, z: p[o + 2], vy: 0.6, life: 0.16, s0: 0.05, s1: 0.01, c0: 0xdbe7ff, c1: 0x8fb0ff, grav: 6 });
          }
          this.resetDrop(i, 7 + Math.random() * 2);
        }
      }
      (this.rain.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (this.rain.material as THREE.LineBasicMaterial).opacity = 0.42 * k;
    }
    for (let i = this.zaps.length - 1; i >= 0; i--) {
      const z = this.zaps[i];
      z.t += dt;
      const u = Math.min(1, z.t / z.max);
      if (z.t > z.max + 0.4) {
        this.scene.remove(z.mesh, z.core);
        (z.mesh.material as THREE.Material).dispose(); (z.core.material as THREE.Material).dispose();
        this.zaps.splice(i, 1);
        continue;
      }
      // flickers faster and faster, and the ring breathes in as the strike gets close
      const flick = 0.5 + 0.5 * Math.sin(this.time * (10 + u * 40));
      (z.mesh.material as THREE.MeshBasicMaterial).opacity = (0.35 + 0.55 * u) * (0.6 + 0.4 * flick);
      z.mesh.scale.setScalar(BOLT_R * (1.25 - 0.25 * u + 0.04 * flick));
      (z.core.material as THREE.MeshBasicMaterial).opacity = 0.08 + 0.22 * u * flick;
      if (Math.random() < dt * (6 + u * 30)) {
        const a = Math.random() * Math.PI * 2, r = BOLT_R * Math.random();
        this.glow.emit({ x: z.x + Math.cos(a) * r, y: 0.05, z: z.y + Math.sin(a) * r, vy: 1.5 + Math.random() * 2, life: 0.25, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0x7fa8ff });
      }
    }
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.t += dt;
      const vis = b.t < b.max && (b.t < 0.08 || Math.sin(b.t * 90) > -0.3);
      for (const m of b.meshes) m.visible = vis;
      if (b.t >= b.max) {
        for (const m of b.meshes) { this.scene.remove(m); m.geometry.dispose(); }
        this.bolts.splice(i, 1);
      }
    }
  }

  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight;
    this.sizeW = w; this.sizeH = h;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    this.camera.aspect = aspect;
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const elev = THREE.MathUtils.degToRad(64);
    const needH = (H + 2.2) * Math.sin(elev) + 1.2;
    const needW = (W + 2.2) / aspect;
    const dist = Math.max(needH, needW) / (2 * Math.tan(fov / 2)) * 1.04;
    this.camera.position.set(this.camTarget.x, Math.sin(elev) * dist, this.camTarget.z + Math.cos(elev) * dist);
    this.camera.lookAt(this.camTarget);
    this.camera.updateProjectionMatrix();
    this.basePos.copy(this.camera.position);
  }
  private basePos = new THREE.Vector3();
  // « Les finitions » (iteration 46): the camera flies between the screens. In a game it sits where it always has
  // (the play pose); behind the menus (home, lobby, results) it backs off, dips and sways slowly, like a toy in a shop
  // window (the shelf pose). The blend between the two eases out, so entering a game is a dive onto the table.
  /** Off in the options: the camera never moves between the screens. */
  camFx = true;
  private camMode: 'play' | 'shelf' = 'play';
  private camBlend = 0; // 0: play pose, 1: shelf pose
  private camClock = 0;
  private posePos = new THREE.Vector3();
  private poseLook = new THREE.Vector3();
  camScreen(kind: 'play' | 'shelf') {
    this.camMode = kind;
  }
  /** Where the camera stands this frame, and where it looks, before the replay lean and the shake. */
  private cameraPose(dt: number) {
    const goal = this.camFx && this.camMode === 'shelf' ? 1 : 0;
    if (!this.camFx) this.camBlend = 0;
    this.camBlend += (goal - this.camBlend) * (1 - Math.exp(-dt * (goal ? 1.6 : 2.6)));
    if (Math.abs(goal - this.camBlend) < 0.0005) this.camBlend = goal;
    this.camClock += dt;
    const k = this.camBlend;
    this.poseLook.copy(this.camTarget);
    if (k <= 0) { this.posePos.copy(this.basePos); return; }
    const s = k * k * (3 - 2 * k);
    const ox = this.basePos.x - this.camTarget.x, oy = this.basePos.y - this.camTarget.y, oz = this.basePos.z - this.camTarget.z;
    const r = Math.hypot(ox, oy, oz);
    const elev = Math.asin(oy / r) - s * 0.2;
    const yaw = s * (0.16 * Math.sin(this.camClock * 0.11) + 0.05 * Math.sin(this.camClock * 0.37));
    const rr = r * (1 + 0.1 * s);
    this.poseLook.z += s * -0.6;
    this.posePos.set(
      this.poseLook.x + Math.sin(yaw) * Math.cos(elev) * rr,
      this.poseLook.y + Math.sin(elev) * rr,
      this.poseLook.z + Math.cos(yaw) * Math.cos(elev) * rr,
    );
  }
  /** « Le ralenti » (iteration 32): where the replay camera leans (arena x, y) and how far (0: not at all, 1: close up). */
  replayCam?: { x: number; y: number; k: number };
  private camLook = new THREE.Vector3();
  private camLeaned = false;
  private camWasMoving = false;

  // ---------------------------------------------------------------- level

  /** Night falls in a little over a second; daylight comes back at once (on the next level). */
  setNight(on: boolean) {
    this.nightTarget = on ? 1 : 0;
    this.nightStart = performance.now() - this.night * 1200;
    if (!on) this.night = 0;
    for (const l of [...this.heads, ...this.shellLights, ...this.beamLights]) l.visible = on;
  }
  get isNight() { return this.nightTarget > 0; }

  private applyNight() {
    const k = this.night, st = this.storm;
    if (Math.abs(k - this.nightApplied) < 0.002) return;
    this.nightApplied = k;
    const mix = (a: number, b: number) => new THREE.Color(a).lerp(new THREE.Color(b), k);
    // a storm greys the light (less so at night, which is already dark)
    const dim = 1 - st * (0.45 - 0.25 * k);
    this.baseHemi = (1.1 + (0.18 - 1.1) * k) * dim;
    this.hemi.color.copy(mix(0xfff3e0, 0x6f86c8)).lerp(this.tmpColor.setHex(0xa9b6cf), st * 0.6);
    this.hemi.groundColor.copy(mix(0x5a4a3c, 0x16142a));
    this.baseSun = (2.4 + (0.32 - 2.4) * k) * (1 - st * (0.6 - 0.3 * k));
    this.sun.color.copy(mix(0xfff0d8, 0x8aa4ff)).lerp(this.tmpColor.setHex(0x9fb0d0), st * 0.5);
    this.rim.intensity = 0.5 + (0.28 - 0.5) * k;
    for (const v of this.tanks.values()) v.lamp.visible = k > 0.05;
  }

  /** Night: headlights for the players' tanks (they follow the turret, so you light where you aim). */
  private headlights(list: RTank[]) {
    let n = 0;
    if (this.night > 0) {
      for (const t of list) {
        if (n >= this.heads.length) break;
        const v = this.tanks.get(t.id);
        if (!v || !t.alive || v.info.kind !== 'player') continue;
        const sp = this.heads[n++];
        const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
        sp.position.set(t.x + dx * 0.3, 0.62, t.y + dy * 0.3);
        sp.target.position.set(t.x + dx * 4.5, 0, t.y + dy * 4.5);
        sp.color.setHex(0xffe9c0).lerp(this.tmpColor.setHex(v.info.color), 0.15);
        sp.intensity = 15 * this.night;
      }
    }
    for (let i = n; i < this.heads.length; i++) this.heads[i].intensity = 0;
  }

  setLevel(tiles: number[], infos: TankInfo[], belts: number[] = [], rail?: number[]) {
    this.beamTiles = tiles;
    this.clearPuzzle(); // « Le puzzle » (iteration 91)
    this.setRail(rail);
    this.nightApplied = -1; // the new tanks' lamps follow the current light
    for (const m of this.blocks.values()) this.levelGroup.remove(m);
    this.blocks.clear();
    this.gnaws.clear();
    this.gnawers.clear();
    this.snips.clear();
    this.rising = [];
    for (const b of this.bridges.values()) this.levelGroup.remove(b);
    this.bridges.clear();
    for (const gt of this.gates.values()) this.levelGroup.remove(gt.mesh);
    this.gates.clear();
    for (const lf of this.lifts.values()) this.levelGroup.remove(lf.root);
    this.lifts.clear();
    for (const sw of this.switches) this.levelGroup.remove(sw.root);
    this.switches = [];
    for (const f of this.falling) this.levelGroup.remove(f.obj);
    this.falling = [];
    for (const sm of this.snowmen.values()) this.levelGroup.remove(sm.root);
    this.snowmen.clear();
    for (const kg of this.kegs.values()) this.levelGroup.remove(kg.root);
    this.kegs.clear();
    for (const rp of this.ramps.values()) this.levelGroup.remove(rp);
    this.ramps.clear(); // « Les tremplins » (iteration 125)
    for (const mr of this.mirrors.values()) { this.levelGroup.remove(mr.root); mr.glass.dispose(); }
    this.mirrors.clear();
    this.panes.clear();
    for (const lp of this.lamps.values()) { this.levelGroup.remove(lp.root); this.levelGroup.remove(lp.pool); lp.globe.dispose(); (lp.pool.material as THREE.Material).dispose(); }
    this.lamps.clear();
    for (const m of this.mills) this.levelGroup.remove(m.root);
    this.mills = [];
    for (const bp of this.bumpers.values()) { this.levelGroup.remove(bp.root); bp.lit.dispose(); }
    this.bumpers.clear();
    this.setGold(-1);
    for (const bc of this.beacons) { this.levelGroup.remove(bc.root, bc.beam); bc.glass.dispose(); bc.fan.material.dispose(); bc.shaft.material.dispose(); bc.fan.geometry.dispose(); bc.shaft.geometry.dispose(); }
    this.beacons = [];
    this.beaconAngles = [];
    this.meInBeam = false;
    for (const rd of this.rods.values()) { this.levelGroup.remove(rd.root, rd.reach, rd.shock); rd.tip.dispose(); (rd.reach.material as THREE.Material).dispose(); (rd.shock.material as THREE.Material).dispose(); }
    this.rods.clear();
    for (const dm of this.dominoes.values()) { this.levelGroup.remove(dm.root); dm.slab.geometry.dispose(); }
    this.dominoes.clear();
    for (const hg of this.hedges.values()) this.levelGroup.remove(hg.root);
    this.hedges.clear();
    this.syncTops([], 0); // « Les toupies » (iteration 87)
    this.setBalloons(false); // « Les baudruches » (iteration 98): the mode turns them back on after the level
    for (const f of this.fallen) this.levelGroup.remove(f.root); // « Le Lanceur » (iteration 88)
    this.fallen = [];
    this.hedgeLast.clear();
    for (const r of this.repairs.values()) this.scene.remove(r.ring);
    this.repairs.clear();
    for (const r of this.rescueProps.values()) this.scene.remove(r.g);
    this.rescueProps.clear();
    this.rescueK.clear();
    for (const t of this.tanks.values()) { this.scene.remove(t.root); if (t.ice) this.scene.remove(t.ice); if (t.net) this.scene.remove(t.net); if (t.soap) this.scene.remove(t.soap); if (t.leapRing) this.scene.remove(t.leapRing); if (t.lantern) this.scene.remove(t.lantern.beam); if (t.bigSails) this.scene.remove(t.bigSails); if (t.trawl) this.scene.remove(t.trawl.group); if (t.site) this.scene.remove(t.site); if (t.charge) this.scene.remove(t.charge.note); }
    this.tanks.clear();
    this.charges.clear(); // « Le Clairon » (iteration 111)
    this.decoyViews.clear();
    for (const b of this.bullets.values()) this.scene.remove(b);
    this.bullets.clear();
    for (const g of this.netShots.values()) this.scene.remove(g);
    this.netShots.clear();
    for (const v of this.balls.values()) this.scene.remove(v.g);
    this.balls.clear();
    for (const sn of this.snags) this.scene.remove(sn.g);
    this.snags = [];
    for (const m of this.mines.values()) { this.scene.remove(m); if (m.userData.ring) this.scene.remove(m.userData.ring); }
    this.mines.clear();
    this.syncLobs([]);
    this.syncFlour([], [], 1);
    for (const c of this.crates.values()) this.removeCrate(c);
    this.crates.clear();
    for (const p of this.portals) {
      this.levelGroup.remove(p.root);
      (p.swirl.material as THREE.Material).dispose();
      (p.ring.material as THREE.Material).dispose();
    }
    this.portals = [];
    for (const tn of this.tunnels) {
      this.levelGroup.remove(tn.root);
      for (const m of tn.mats) m.dispose();
      for (const g of tn.geos) g.dispose();
    }
    this.tunnels = [];
    this.glow.clear(); this.smoke.clear(); this.debris.clear();
    for (let i = this.quakes.length - 1; i >= 0; i--) this.dropQuake(i);
    this.setCtf(undefined);
    this.setCrown(undefined);
    this.setRace(undefined);
    this.setBall(false);
    this.setBillard(false); // « Le billard » (iteration 106): the mode puts its baize back after the level

    this.sandCells = new Set(belts.flatMap((b, i) => (b === SAND && tiles[i] === Tile.Empty ? [i] : [])));
    this.setQuick(tiles, belts);
    this.waterCells = new Set(belts.flatMap((b, i) => (b === ICE && tiles[i] === Tile.Hole ? [i] : []))); // (iteration 101) ice already broken
    for (const s of this.sinkingSlabs) { this.levelGroup.remove(s.mesh); (s.mesh.material as THREE.Material).dispose(); }
    this.sinkingSlabs = [];
    this.paintFloor(tiles);
    this.addBelts(belts);
    this.addIce(tiles, belts);
    this.addSnow(tiles, belts);
    this.setFrost(undefined);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const t = tiles[y * W + x];
        if (t === Tile.Wall || t === Tile.Tall || t === Tile.Cork) {
          const h = t === Tile.Tall ? TALL_H : WALL_H;
          const m = new THREE.Mesh(t === Tile.Tall ? this.tallGeo : this.wallGeo, t === Tile.Tall ? this.tallMat : t === Tile.Cork ? this.corkMat : this.wallMat);
          m.position.set(x + 0.5, h / 2, y + 0.5);
          if (t === Tile.Cork) m.scale.set(0.96, 0.92, 0.96), (m.position.y = (h * 0.92) / 2);
          m.castShadow = m.receiveShadow = true;
          this.levelGroup.add(m);
          this.blocks.set(y * W + x, m);
        } else if (isPortal(t)) this.addPortal(x, y, PORTAL_COLORS[t - Tile.PortalA]);
        else if (isTunnel(t)) this.addTunnel(tiles, x, y);
        else if (t === Tile.Bridge) this.addBridge(tiles, x, y);
        else if (isGate(t)) this.addGate(x, y, t);
        else if (isDrawbridge(t)) this.addDrawbridge(tiles, x, y, t);
        else if (t === Tile.Switch) this.addSwitch(x, y);
        else if (isSnowman(t)) this.addSnowman(x, y, t === Tile.Snowman);
        else if (isMirror(t)) this.addMirror(x, y, t);
        else if (isLamp(t)) this.addLamp(x, y, t === Tile.Lamp);
        else if (t === Tile.Mill) this.addMill(x, y);
        else if (t === Tile.Bumper) this.addBumper(x, y);
        else if (t === Tile.Rod) this.addRod(x, y);
        else if (t === Tile.Beacon) this.addBeacon(x, y);
        else if (t === Tile.Domino || t === Tile.DominoDown) this.addDomino(tiles, x, y, t === Tile.DominoDown);
        else if (t === Tile.Hedge || t === Tile.HedgeCut) this.addHedge(x, y, t === Tile.Hedge);
        else if (t === Tile.Keg) this.addKeg(x, y);
        else if (t === Tile.Ramp) this.addRamp(x, y); // « Les tremplins » (iteration 125)
      }
    }
    // the switches show which gates stand (red at the start); a late arrival reads it off the map
    this.gatePhase = (tiles.includes(Tile.BlueUp) || tiles.includes(Tile.BlueLift)) && !tiles.includes(Tile.RedUp) && !tiles.includes(Tile.RedLift) ? 1 : 0;
    for (const sw of this.switches) this.paintSwitch(sw);
    for (const info of infos) {
      const v = buildTank(info);
      this.tanks.set(info.id, v);
      this.scene.add(v.root);
      if (v.lantern) this.scene.add(v.lantern.beam);
      if (v.bigSails) this.scene.add(v.bigSails);
      if (v.trawl) this.scene.add(v.trawl.group);
      if (v.site) this.scene.add(v.site);
    }
  }

  /** The belt codes the slabs were laid from (iteration 48: a flip of the switches turns them round). */
  private beltCodes: number[] = [];
  /** « Les ponts-levis » (iteration 48): every belt turns round, its chevrons point the other way, with a puff of sawdust. */
  /** « Le Tortillard » (iteration 49): lay its loop of rails on the floor (sleepers, two steel rails), or take it up. */
  private railGroup?: THREE.Group;
  setRail(pts?: number[]) {
    if (this.railGroup) {
      this.levelGroup.remove(this.railGroup);
      this.railGroup.traverse((o) => { if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose(); });
      this.railGroup = undefined;
    }
    if (!pts || pts.length < 6) return;
    const n = pts.length / 2;
    const segs: { x0: number; y0: number; x1: number; y1: number; len: number }[] = [];
    let total = 0;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const x0 = pts[i * 2], y0 = pts[i * 2 + 1], x1 = pts[j * 2], y1 = pts[j * 2 + 1];
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 1e-3) continue;
      segs.push({ x0, y0, x1, y1, len });
      total += len;
    }
    const g = new THREE.Group();
    const gap = 0.42, count = Math.floor(total / gap);
    const sleepers = new THREE.InstancedMesh(trainGeo.sleeper, sleeperMat, count);
    const rails = new THREE.InstancedMesh(trainGeo.rail, railMat, segs.length * 2);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
    let k = 0, acc = 0, si = 0;
    for (const sg of segs) {
      const ang = Math.atan2(sg.y1 - sg.y0, sg.x1 - sg.x0);
      q.setFromAxisAngle(up, -ang);
      // sleepers every `gap` along the loop
      while (k < count && k * gap < acc + sg.len) {
        const u = (k * gap - acc) / sg.len;
        pos.set(sg.x0 + (sg.x1 - sg.x0) * u, 0.013, sg.y0 + (sg.y1 - sg.y0) * u);
        sleepers.setMatrixAt(k++, m.compose(pos, q, sc));
      }
      acc += sg.len;
      // the two rails, a little longer than the segment so the corners join up
      for (const side of [-1, 1]) {
        const ox = -Math.sin(ang) * 0.19 * side, oy = Math.cos(ang) * 0.19 * side;
        pos.set((sg.x0 + sg.x1) / 2 + ox, 0.04, (sg.y0 + sg.y1) / 2 + oy);
        rails.setMatrixAt(si++, m.compose(pos, q, new THREE.Vector3(sg.len + 0.05, 1, 1)));
      }
    }
    sleepers.count = k;
    sleepers.receiveShadow = rails.receiveShadow = true;
    rails.castShadow = true;
    g.add(sleepers, rails);
    this.levelGroup.add(g);
    this.railGroup = g;
  }

  reverseBelts() {
    if (!this.beltMesh) return;
    const b = this.beltCodes.slice();
    reverseBelts(b);
    this.addBelts(b);
    b.forEach((c, i) => {
      if (c < 1 || c > 4 || Math.random() > 0.35) return;
      this.smoke.emit({ x: (i % W) + 0.5, y: 0.06, z: Math.floor(i / W) + 0.5, vx: (Math.random() - 0.5) * 0.8, vy: 0.4, vz: (Math.random() - 0.5) * 0.8, life: 0.45, s0: 0.08, s1: 0.2, c0: 0xffb15a, c1: 0xefdcb8, drag: 3 });
    });
  }

  private addBelts(belts: number[]) {
    if (this.beltMesh) { this.levelGroup.remove(this.beltMesh); this.beltMesh.dispose(); this.beltMesh = undefined; }
    this.beltCodes = belts.slice();
    const cells: number[] = [];
    belts.forEach((b, i) => { if (b >= 1 && b <= 4) cells.push(i); });
    if (!cells.length) return;
    const mesh = new THREE.InstancedMesh(this.beltGeo, this.beltMat, cells.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    // the texture runs along local x: turn each slab so that x points down its belt (right, left, up the grid = -z, down = +z)
    const ANG = [0, 0, Math.PI, Math.PI / 2, -Math.PI / 2];
    cells.forEach((i, k) => {
      q.setFromAxisAngle(up, ANG[belts[i]]);
      m.compose(new THREE.Vector3((i % W) + 0.5, 0.014, Math.floor(i / W) + 0.5), q, one);
      mesh.setMatrixAt(k, m);
    });
    mesh.receiveShadow = true;
    this.levelGroup.add(mesh);
    this.beltMesh = mesh;
  }

  private addIce(tiles: number[], belts: number[]) {
    if (this.iceMesh) { this.levelGroup.remove(this.iceMesh); this.iceMesh.dispose(); this.iceMesh = undefined; }
    this.iceCells.clear();
    belts.forEach((b, i) => { if (b === ICE && tiles[i] === Tile.Empty) this.iceCells.add(i); });
    this.flakes(this.iceCells.size > 0 || this.snowCells.size > 0);
    if (!this.iceCells.size) return;
    const cells = [...this.iceCells];
    this.iceIndex = new Map(cells.map((c, k) => [c, k]));
    const mesh = new THREE.InstancedMesh(this.iceGeo, this.iceMat, cells.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    cells.forEach((i, k) => {
      q.setFromAxisAngle(up, ((i * 7) % 4) * Math.PI / 2); // the scratches turn from slab to slab
      m.compose(new THREE.Vector3((i % W) + 0.5, 0.012, Math.floor(i / W) + 0.5), q, one);
      mesh.setMatrixAt(k, m);
    });
    mesh.receiveShadow = true;
    this.levelGroup.add(mesh);
    this.iceMesh = mesh;
  }

  /** Snowflakes fall over the table while it has ice (iteration 21) or snow (iteration 42). */
  private flakes(on: boolean) {
    on ||= this.festiveOn; // « La veillée » (iteration 113): it snows over the table all through the holidays
    if (!on) { if (this.snow) this.snow.visible = false; return; }
    if (!this.snow) {
      for (let k = 0; k < SNOW_FLAKES; k++) {
        this.snowPos[k * 3] = -2 + Math.random() * (W + 4);
        this.snowPos[k * 3 + 1] = Math.random() * 7;
        this.snowPos[k * 3 + 2] = -2 + Math.random() * (H + 4);
        this.snowSeed[k] = Math.random() * 100;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(this.snowPos, 3));
      this.snow = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.11, transparent: true, opacity: 0.9, depthWrite: false }));
      this.snow.frustumCulled = false;
      this.scene.add(this.snow);
    }
    this.snow.visible = true;
  }

  /** Wind (iteration 23): leaves fly across the table, streaks show the gusts and a windsock on the frame shows where it blows. */
  setWind(base?: number) {
    this.windBase = base;
    const on = base !== undefined;
    if (on && !this.leaves) {
      const geo = new THREE.PlaneGeometry(0.26, 0.15);
      const mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
      this.leaves = new THREE.InstancedMesh(geo, mat, LEAVES);
      this.leaves.frustumCulled = false;
      const c = new THREE.Color();
      for (let i = 0; i < LEAVES; i++) {
        this.leaves.setColorAt(i, c.setHex(LEAF_COLORS[i % LEAF_COLORS.length]));
        const o = i * 5;
        this.leafSt[o] = -2 + Math.random() * (W + 4);
        this.leafSt[o + 1] = 0.2 + Math.random() * 1.4;
        this.leafSt[o + 2] = -2 + Math.random() * (H + 4);
        this.leafSt[o + 3] = Math.random() * 10;
        this.leafSt[o + 4] = 0.7 + Math.random() * 0.6;
      }
      this.scene.add(this.leaves);
      const lg = new THREE.BufferGeometry();
      lg.setAttribute('position', new THREE.BufferAttribute(this.gustPos, 3).setUsage(THREE.DynamicDrawUsage));
      this.gustLines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
      this.gustLines.frustumCulled = false;
      this.scene.add(this.gustLines);
      // the windsock: a wooden pole on the far right corner of the frame, a striped sock that swings with the wind
      const sock = new THREE.Group();
      sock.position.set(W + 0.3, WALL_H + 0.08, -0.3);
      const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a36, roughness: 0.7 });
      sock.scale.setScalar(1.35);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.95, 10), wood);
      pole.position.y = 0.475;
      pole.castShadow = true;
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshStandardMaterial({ color: 0xffb43d, roughness: 0.4, metalness: 0.3 }));
      knob.position.y = 0.98;
      const pivot = new THREE.Group();
      pivot.position.y = 0.88;
      pivot.rotation.order = 'YZX';
      const cloth = new THREE.CylinderGeometry(0.17, 0.08, 0.95, 16, 1, true).rotateZ(Math.PI / 2).translate(0.5, 0, 0); // along +x, wide at the pole
      const sm = new THREE.Mesh(cloth, new THREE.MeshStandardMaterial({ map: sockTexture(), roughness: 0.8, side: THREE.DoubleSide }));
      sm.castShadow = true;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 6, 18).rotateY(Math.PI / 2), wood);
      ring.position.x = 0.03;
      pivot.add(sm, ring);
      sock.add(pole, knob, pivot);
      this.scene.add(sock);
      this.sock = sock; this.sockPivot = pivot;
    }
    if (this.leaves) this.leaves.visible = on && !this.blizzOn; // (a blizzard blows snow, not leaves: iteration 54)
    if (this.gustLines) this.gustLines.visible = on;
    if (this.sock) this.sock.visible = on;
  }
  get windOn() { return this.windBase !== undefined; }

  /** Fog (iteration 26): banks of mist drift over the table, a clearing opens around you and your teammates. */
  setFog(seed?: number) {
    this.fogSeed = seed;
    this.sandWind = seed !== undefined ? this.windBase : undefined; // (setWind always comes first; like the simulation, fog in the wind is sand)
    if (seed !== undefined && !this.fogMesh) {
      const banks = Array.from({ length: FOG_MAX }, () => new THREE.Vector3(-99, -99, 1));
      const seers = Array.from({ length: 4 }, () => new THREE.Vector3(0, 0, 0));
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uBank: { value: banks }, uSeer: { value: seers }, uTime: { value: 0 }, uAmt: { value: 0 }, uSight: { value: FOG_SIGHT }, uSand: { value: 0 }, uDir: { value: new THREE.Vector2(1, 0) }, uBeam: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] } },
        vertexShader: `
          varying vec2 vP;
          void main() {
            vec4 w = modelMatrix * vec4(position, 1.0);
            vP = w.xz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }`,
        fragmentShader: `
          uniform vec3 uBank[${FOG_MAX}];
          uniform vec3 uSeer[4];
          uniform vec4 uBeam[2];
          uniform float uTime, uAmt, uSight, uSand;
          uniform vec2 uDir;
          varying vec2 vP;
          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float noise(vec2 p) {
            vec2 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
          }
          float fbm(vec2 p) {
            float v = 0.0, a = 0.5;
            for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
            return v;
          }
          void main() {
            float d = 0.0;
            for (int i = 0; i < ${FOG_MAX}; i++) {
              vec3 b = uBank[i];
              d = max(d, (b.z - length(vP - b.xy)) / (b.z * 0.55));
            }
            d = clamp(d, 0.0, 1.0);
            // in a sandstorm (iteration 93), the swirls race downwind in long streaks
            vec2 q = mix(vP, vec2(dot(vP, uDir), dot(vP, vec2(-uDir.y, uDir.x)) * 2.4), uSand);
            vec2 flow = mix(vec2(uTime * 0.06, uTime * 0.035), vec2(-uTime * 1.3, 0.0), uSand);
            float n = fbm(q * 0.42 + flow);
            float m = fbm(q * 0.9 - mix(vec2(uTime * 0.04, -uTime * 0.05), vec2(uTime * 2.2, 0.0), uSand));
            float dd = clamp(d * 1.2 + (n - 0.5) * 0.8, 0.0, 1.0);
            float a = smoothstep(0.0, 1.0, dd) * (0.78 + 0.18 * m) + 0.05 + 0.05 * n;
            for (int i = 0; i < 4; i++) {
              vec3 s = uSeer[i];
              float c = smoothstep(uSight * 0.45, uSight * 1.05, length(vP - s.xy));
              a *= mix(1.0, 0.25 + 0.75 * c, s.z);
            }
            vec3 col = mix(vec3(0.74, 0.76, 0.78), vec3(0.98, 0.97, 0.94), n * 0.6 + m * 0.4);
            col = mix(col, mix(vec3(0.78, 0.55, 0.28), vec3(0.98, 0.84, 0.56), n * 0.7 + m * 0.3), uSand);
            // « Le phare » (iteration 73): a lighthouse's beam cuts a glowing lane through the mist
            for (int i = 0; i < 2; i++) {
              vec4 b = uBeam[i];
              if (b.w < 0.5) continue;
              vec2 q = vP - b.xy;
              float dist = length(q);
              float rel = abs(atan(sin(atan(q.y, q.x) - b.z), cos(atan(q.y, q.x) - b.z)));
              float k = (1.0 - smoothstep(${(BEACON_HALF * 0.55).toFixed(3)}, ${(BEACON_HALF * 1.15).toFixed(3)}, rel)) * (1.0 - smoothstep(${(BEACON_REACH - 2).toFixed(1)}, ${BEACON_REACH.toFixed(1)}, dist)) * step(0.4, dist);
              a *= 1.0 - 0.55 * k;
              col = mix(col, vec3(1.0, 0.94, 0.72), 0.7 * k);
            }
            gl_FragColor = vec4(col, clamp(a, 0.0, 0.94) * uAmt);
          }`,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W + 2, H + 2).rotateX(-Math.PI / 2), mat);
      mesh.position.set(W / 2, 1.25, H / 2);
      mesh.renderOrder = 5;
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      this.fogMesh = mesh;
    }
    if (seed === undefined) this.fogAmt = 0;
    else if (this.fogAmt <= 0) this.fogStart = performance.now();
    if (this.fogMesh) {
      this.fogMesh.visible = seed !== undefined;
      const u = this.fogMesh.material.uniforms;
      u.uSand.value = this.sandWind !== undefined ? 1 : 0;
      for (let i = 0; i < FOG_MAX; i++) (u.uBank.value as THREE.Vector3[])[i].set(-99, -99, 1);
    }
    // the wind carries grains of sand instead of dead leaves
    if (this.leaves) {
      const c = new THREE.Color();
      for (let i = 0; i < LEAVES; i++) this.leaves.setColorAt(i, c.setHex(this.sandWind !== undefined ? SAND_GRAINS[i % SAND_GRAINS.length] : LEAF_COLORS[i % LEAF_COLORS.length]));
      if (this.leaves.instanceColor) this.leaves.instanceColor.needsUpdate = true;
    }
    this.fogHorn = 1.2;
  }
  get fogOn() { return this.fogSeed !== undefined; }

  /**
   * « Le blizzard » (iteration 54): now and then a squall turns the table white. A veil of driven snow streams along the
   * wind, thick everywhere but in a small clearing around you (and your teammates), where you still see BLIZZARD_SIGHT tiles.
   */
  // ---------------------------------------------------------------- « La veillée » (iteration 113): the table dressed for the holidays
  private festiveOn = false;
  private festiveGroup?: THREE.Group;
  private bulbs?: THREE.InstancedMesh;
  private bulbPhase: number[] = [];
  private bulbTick = 0;
  private treeStars: THREE.Mesh[] = [];
  /** Garlands of lights scalloped along the frame, two wooden fir trees with their presents at the far corners, and snow. */
  setFestive(on: boolean) {
    this.festiveOn = on;
    if (on && !this.festiveGroup) this.buildFestive();
    if (this.festiveGroup) this.festiveGroup.visible = on;
    this.flakes(this.iceCells.size > 0 || this.snowCells.size > 0);
  }
  get festiveShown() { return this.festiveOn; }
  /** « Le Coucou » (iteration 124): on New Year's Eve and New Year's Day, fireworks burst high over the table now and then. */
  private newYearOn = false;
  private newYearT = 0;
  setNewYear(on: boolean, now = false) {
    this.newYearOn = on;
    this.newYearT = now ? 0.3 : 2 + Math.random() * 3;
  }
  private animateNewYear(dt: number) {
    this.newYearT -= dt;
    if (this.newYearT > 0) return;
    this.newYearT = 5 + Math.random() * 5;
    // over the far half of the table, high up: the rockets never hide the fight
    const x = 2 + Math.random() * (W - 4), z = 1 + Math.random() * 4;
    this.fireworks(x, z);
  }

  private buildFestive() {
    const g = (this.festiveGroup = new THREE.Group());
    // the garlands: a dark green wire sagging between pegs on the outer face of the frame, a bulb every third of a span
    const top = WALL_H + 0.34, sag = 0.18, span = 1.45; // on top of the frame: every side shows from the camera
    const wireMat = new THREE.MeshStandardMaterial({ color: 0x1f4a2a, roughness: 0.6 });
    const bulbAt: THREE.Vector3[] = [];
    const side = (x0: number, z0: number, x1: number, z1: number) => {
      const len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / span));
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= n * 8; k++) {
        const u = k / (n * 8), f = (u * n) % 1;
        pts.push(new THREE.Vector3(x0 + (x1 - x0) * u, top - sag * 4 * f * (1 - f), z0 + (z1 - z0) * u));
      }
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 16, 0.018, 4, false), wireMat));
      for (let k = 0; k < n; k++) for (const f of [0.25, 0.5, 0.75]) {
        const u = (k + f) / n;
        bulbAt.push(new THREE.Vector3(x0 + (x1 - x0) * u, top - sag * 4 * f * (1 - f) - 0.06, z0 + (z1 - z0) * u));
      }
      // a little wooden peg holds the wire up at each end of a scallop
      for (let k = 0; k <= n; k++) {
        const peg = new THREE.Mesh(pegGeo, pegMat);
        peg.position.set(x0 + ((x1 - x0) * k) / n, top - 0.17, z0 + ((z1 - z0) * k) / n);
        g.add(peg);
      }
    };
    const pegGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.36, 6), pegMat = new THREE.MeshStandardMaterial({ color: 0x5a3418, roughness: 0.7 });
    const o = 0.3; // the middle of the frame's top
    side(-o, -o, W + o, -o);
    side(W + o, -o, W + o, H + o);
    side(W + o, H + o, -o, H + o);
    side(-o, H + o, -o, -o);
    const bulbGeo = new THREE.SphereGeometry(0.075, 10, 8);
    bulbGeo.scale(1, 1.45, 1);
    const bulbs = (this.bulbs = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), bulbAt.length));
    const m = new THREE.Matrix4();
    bulbAt.forEach((p, i) => { m.makeTranslation(p.x, p.y, p.z); bulbs.setMatrixAt(i, m); this.bulbPhase.push(Math.random() * Math.PI * 2); });
    this.paintBulbs(0);
    g.add(bulbs);
    // two wooden fir trees beyond the far corners: three painted cones, a trunk, baubles, a golden star, presents at the foot
    const wood = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.65 });
    const green = wood(0x2f7d46), dark = wood(0x245f37), trunk = wood(0x7a4a26);
    const starShape = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 + Math.PI / 2, r = i % 2 ? 0.07 : 0.17; if (i) starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r); else starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const starGeo = new THREE.ExtrudeGeometry(starShape, { depth: 0.05, bevelEnabled: false }).translate(0, 0, -0.025);
    const starMat = new THREE.MeshStandardMaterial({ color: 0xffd45a, emissive: 0xb07a10, emissiveIntensity: 0.7, metalness: 0.4, roughness: 0.35 });
    const baubleGeo = new THREE.SphereGeometry(0.06, 10, 8);
    const baubleMats = [0xd8323c, 0xffd45a, 0x4fa3ff, 0xf6efe0].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, metalness: 0.35 }));
    const boxGeo = new RoundedBoxGeometry(1, 1, 1, 2, 0.08);
    // beside the table, on the dark tabletop: a big one and a small one on each side (the tops stay clear of the play area)
    for (const [tx, tz, sc] of [[-2.3, 3.2, 1.7], [W + 2.3, 3.2, 1.7], [-1.9, H - 3.4, 1.15], [W + 1.9, H - 3.4, 1.15]] as const) {
      const tree = new THREE.Group();
      const t0 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.3, 10), trunk);
      t0.position.y = 0.15;
      tree.add(t0);
      [[0.62, 0.55, 0.52], [0.48, 0.5, 0.88], [0.32, 0.44, 1.2]].forEach(([r, h, y], k) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 12), k % 2 ? dark : green);
        cone.position.y = y;
        cone.castShadow = true;
        tree.add(cone);
        for (let b = 0; b < 5 - k; b++) {
          const a = b * 2.4 + k, rr = r * 0.82, yy = y - h * 0.32;
          const ball = new THREE.Mesh(baubleGeo, baubleMats[(b + k) % baubleMats.length]);
          ball.position.set(Math.cos(a) * rr, yy, Math.sin(a) * rr);
          tree.add(ball);
        }
      });
      const star = new THREE.Mesh(starGeo, starMat);
      star.position.y = 1.5;
      tree.add(star);
      this.treeStars.push(star);
      ([[0.42, 0.1, 0.24, 0xd8323c], [-0.4, 0.22, 0.2, 0x4fa3ff], [0.1, 0.48, 0.18, 0xffd45a]] as const).forEach(([x, z, sz, c]) => {
        const box = new THREE.Mesh(boxGeo, wood(c));
        box.scale.setScalar(sz);
        box.position.set(x, sz / 2, z);
        box.rotation.y = x * 2;
        box.castShadow = true;
        const ribbon = new THREE.Mesh(boxGeo, wood(c === 0xd8323c ? 0x2f9a52 : 0xd8323c));
        ribbon.scale.set(1.02, 1.02, 0.22);
        box.add(ribbon);
        tree.add(box);
      });
      tree.position.set(tx, 0, tz);
      tree.scale.setScalar(sc);
      tree.rotation.y = tx * 0.7;
      tree.traverse((o) => { if (o instanceof THREE.Mesh) o.castShadow = true; });
      g.add(tree);
    }
    this.scene.add(g);
  }

  /** The garland's colours this frame: each bulb glows its colour, twinkling slowly on its own beat. */
  private paintBulbs(time: number) {
    const b = this.bulbs;
    if (!b) return;
    const COLS = [0xff4040, 0xffc93a, 0x3fd46a, 0x4fa3ff, 0xfff1c8];
    const c = new THREE.Color();
    for (let i = 0; i < b.count; i++) {
      const k = 0.55 + 0.45 * Math.max(0, Math.sin(time * 1.7 + this.bulbPhase[i]));
      c.setHex(COLS[i % COLS.length]).multiplyScalar(0.35 + 0.75 * k);
      b.setColorAt(i, c);
    }
    if (b.instanceColor) b.instanceColor.needsUpdate = true;
  }

  private animateFestive(dt: number) {
    this.bulbTick -= dt;
    if (this.bulbTick <= 0) { this.bulbTick = 0.08; this.paintBulbs(this.time); }
    for (const s of this.treeStars) s.rotation.y += dt * 0.9;
  }

  /** « Le Cadeau » (iteration 113): a gift torn open: scraps of paper and ribbon fly, golden sparkles, a little ring. */
  giftBurst(x: number, y: number) {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.2 + Math.random() * 2.6, r = Math.random();
      this.debris.emit({ x, y: 0.5, z: y, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 3, vz: Math.sin(a) * sp, life: 0.9 + Math.random() * 0.5, s0: 0.07 + Math.random() * 0.04, s1: 0.03, c0: r < 0.5 ? 0xd8323c : r < 0.78 ? 0xf6efe0 : 0x2f9a52, c1: r < 0.5 ? 0xb02a32 : 0xd8cfb8, grav: 7, drag: 1.4 });
    }
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.8;
      this.glow.emit({ x, y: 0.6, z: y, vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.6 + Math.random() * 0.4, s0: 0.09, s1: 0.01, c0: 0xffffff, c1: 0xffd45a, drag: 2, grav: 1.5 });
    }
    this.bonusBurst(x, y, 0xffd45a, true);
  }

  setBlizzard(on: boolean) {
    this.blizzOn = on;
    this.whiteNow = 0;
    if (on && !this.blizzMesh) {
      const seers = Array.from({ length: 4 }, () => new THREE.Vector3(0, 0, 0));
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uSeer: { value: seers }, uTime: { value: 0 }, uAmt: { value: 0 }, uSight: { value: BLIZZARD_SIGHT }, uDir: { value: new THREE.Vector2(1, 0) }, uNight: { value: 0 } },
        vertexShader: `
          varying vec2 vP;
          void main() {
            vec4 w = modelMatrix * vec4(position, 1.0);
            vP = w.xz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }`,
        fragmentShader: `
          uniform vec3 uSeer[4];
          uniform float uTime, uAmt, uSight, uNight;
          uniform vec2 uDir;
          varying vec2 vP;
          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float noise(vec2 p) {
            vec2 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
          }
          void main() {
            // along the wind (u) and across it (v): long streaks of snow racing downwind
            vec2 q = vec2(dot(vP, uDir), dot(vP, vec2(-uDir.y, uDir.x)));
            float s1 = noise(vec2(q.x * 0.35 - uTime * 2.6, q.y * 2.2));
            float s2 = noise(vec2(q.x * 0.8 - uTime * 4.1, q.y * 4.5 + 7.0));
            float s3 = noise(vec2(q.x * 0.18 - uTime * 0.9, q.y * 0.6 + 3.0));
            float a = 0.62 + 0.22 * s3 + 0.16 * s1 + 0.12 * s2;
            float clear = 1.0;
            for (int i = 0; i < 4; i++) {
              vec3 s = uSeer[i];
              float c = smoothstep(uSight * 0.4, uSight * 1.05, length(vP - s.xy));
              clear = min(clear, mix(1.0, 0.12 + 0.88 * c, s.z));
            }
            vec3 col = mix(vec3(0.86, 0.9, 0.97), vec3(1.0), s1 * 0.6 + s2 * 0.4);
            col = mix(col, vec3(0.13, 0.17, 0.27) + 0.12 * s1, uNight * 0.82); // a dark squall at night
            gl_FragColor = vec4(col, clamp(a * clear, 0.0, 0.93) * uAmt);
          }`,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W + 6, H + 6).rotateX(-Math.PI / 2), mat);
      mesh.position.set(W / 2, 1.62, H / 2); // above the tall walls: the squall swallows everything
      mesh.renderOrder = 6;
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      this.blizzMesh = mesh;
    }
    if (this.blizzMesh) { this.blizzMesh.visible = false; this.blizzMesh.material.uniforms.uAmt.value = 0; }
    if (this.leaves) this.leaves.visible = !on && this.windBase !== undefined; // snow flies instead of leaves
  }
  get blizzardOn() { return this.blizzOn; }

  private animateBlizzard() {
    const m = this.blizzMesh;
    if (!m || !this.blizzOn) { this.whiteNow = 0; return; }
    const w = whiteoutAt(this.windTick);
    this.whiteNow = w;
    m.visible = w > 0.001;
    if (!m.visible) return;
    const u = m.material.uniforms;
    u.uAmt.value = w;
    u.uTime.value = this.time;
    u.uNight.value = this.night;
    const ang = windAngle(this.windBase ?? 0, this.windTick);
    (u.uDir.value as THREE.Vector2).set(Math.cos(ang), Math.sin(ang));
    const seers = u.uSeer.value as THREE.Vector3[];
    for (let i = 0; i < seers.length; i++) {
      const s = this.fogSeers[i];
      if (s) seers[i].set(s.x, s.y, 1); else seers[i].set(0, 0, 0);
    }
  }

  /** Is that tank lost in the mist for us? Never ourselves, our teammates, a tank close to one of us, or one that just fired. */
  private lostInFog(t: RTank, v: TankView) {
    if (!t.alive || (v.seenT ?? 0) > 0 || this.lightning > 0.45) return false;
    // lost in a squall (iteration 54): farther than BLIZZARD_SIGHT from all of us
    if (this.blizzOn && this.whiteNow >= BLIZZARD_HIDE) {
      const rb = BLIZZARD_SIGHT + v.scale * TANK_R;
      if (!this.fogSeers.some((s) => (s.x - t.x) ** 2 + (s.y - t.y) ** 2 < rb * rb)) return true;
    }
    // in a cloud of the Meunier's flour (iteration 64): just like in a bank of mist
    if (this.flourNow.length && fogDensity(this.flourNow, t.x, t.y) >= FOG_HIDE) {
      const rf = FOG_SIGHT + v.scale * TANK_R;
      if (!this.fogSeers.some((s) => (s.x - t.x) ** 2 + (s.y - t.y) ** 2 < rf * rf)) return true;
    }
    if (this.fogSeed === undefined) return false;
    const r = FOG_SIGHT + v.scale * TANK_R;
    for (const s of this.fogSeers) if ((s.x - t.x) ** 2 + (s.y - t.y) ** 2 < r * r) return false;
    return fogDensity(this.fogNow, t.x, t.y) >= FOG_HIDE;
  }

  private animateFog(dt: number) {
    const m = this.fogMesh;
    if (!m || this.fogSeed === undefined) return;
    this.fogAmt = Math.min(1, (performance.now() - this.fogStart) / 900); // real time, even at a low frame rate
    const u = m.material.uniforms;
    u.uAmt.value = this.fogAmt;
    u.uTime.value = this.time;
    stormBanks(this.fogSeed, this.sandWind, this.fogTick, this.fogNow);
    const banks = u.uBank.value as THREE.Vector3[];
    for (let i = 0; i < banks.length; i++) {
      const b = this.fogNow[i];
      if (b) banks[i].set(b.x, b.y, b.r); else banks[i].set(-99, -99, 1);
    }
    const seers = u.uSeer.value as THREE.Vector3[];
    for (let i = 0; i < seers.length; i++) {
      const s = this.fogSeers[i];
      if (s) seers[i].set(s.x, s.y, 1); else seers[i].set(0, 0, 0);
    }
    const beams = u.uBeam.value as THREE.Vector4[];
    for (let i = 0; i < beams.length; i++) {
      const bc = this.beacons[i], a = this.beaconAngles[i];
      if (bc && a !== undefined) beams[i].set(bc.x, bc.y, a, 1); else beams[i].set(0, 0, 0, 0);
    }
    if (this.sandWind !== undefined) { const a = this.sandWind; (u.uDir.value as THREE.Vector2).set(Math.cos(a), Math.sin(a)); }
    // a foghorn now and then, far away (not in a sandstorm)
    if (this.sandWind === undefined && (this.fogHorn -= dt) <= 0) { this.fogHorn = 16 + Math.random() * 10; this.onFogHorn?.(); }
  }

  private animateWind(dt: number) {
    if (this.windBase === undefined || !this.leaves) return;
    const ang = windAngle(this.windBase, this.windTick), k = gustAt(this.windTick);
    const dx = Math.cos(ang), dz = Math.sin(ang);
    const px = -dz, pz = dx; // across the wind
    const d = this.windDummy;
    const st = this.leafSt;
    // a point that left the table comes back in from the side the wind blows from
    const respawn = (o: number, stride: number, arr: Float32Array) => {
      const u = Math.random();
      let x: number, z: number;
      if (Math.abs(dx) > Math.abs(dz)) { x = dx > 0 ? -1.5 : W + 1.5; z = -1.5 + u * (H + 3); } else { z = dz > 0 ? -1.5 : H + 1.5; x = -1.5 + u * (W + 3); }
      arr[o] = x; arr[o + stride] = z;
    };
    for (let i = 0; i < LEAVES; i++) {
      const o = i * 5;
      const sp = (0.6 + 4.4 * k) * st[o + 4];
      const fl = Math.sin(this.time * 3 + st[o + 3]) * 0.6;
      st[o] += (dx * sp + px * fl) * dt;
      st[o + 2] += (dz * sp + pz * fl) * dt;
      st[o + 1] = Math.max(0.06, st[o + 1] + (Math.sin(this.time * 1.7 + st[o + 3] * 2) * 0.5 + (k - 0.45) * 0.6) * dt);
      if (st[o + 1] > 1.8) st[o + 1] = 1.8;
      if (st[o] < -2 || st[o] > W + 2 || st[o + 2] < -2 || st[o + 2] > H + 2) { respawn(o, 2, st); st[o + 1] = 0.3 + Math.random() * 1.2; }
      d.position.set(st[o], st[o + 1], st[o + 2]);
      const spin = this.time * (2 + 4 * k) * st[o + 4] + st[o + 3];
      d.rotation.set(-Math.PI / 2 + Math.sin(spin) * 0.9, -ang + spin * 0.3, Math.cos(spin * 1.3) * 0.6);
      d.scale.setScalar(this.sandWind !== undefined ? 0.42 : 1); // grains of sand (iteration 93)
      d.updateMatrix();
      this.leaves.setMatrixAt(i, d.matrix);
    }
    this.leaves.instanceMatrix.needsUpdate = true;
    // gust streaks: only when it really blows
    const g = this.gustPos;
    const len = 0.5 + 1.3 * k, sp = 3 + 8 * k;
    for (let i = 0; i < GUSTS; i++) {
      const o = i * 6;
      this.gustLife[i] -= dt;
      if (this.gustLife[i] <= 0) {
        this.gustLife[i] = 0.5 + Math.random() * 0.9;
        g[o] = -1 + Math.random() * (W + 2); g[o + 1] = 0.35 + Math.random() * 1.2; g[o + 2] = -1 + Math.random() * (H + 2);
      }
      g[o] += dx * sp * dt; g[o + 2] += dz * sp * dt;
      g[o + 3] = g[o] - dx * len; g[o + 4] = g[o + 1]; g[o + 5] = g[o + 2] - dz * len;
    }
    (this.gustLines!.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.gustLines!.material as THREE.LineBasicMaterial).opacity = Math.max(0, (k - 0.35) * 0.75) * (1 - this.night * 0.5);
    // the windsock swings round and stands out in a gust, droops in a lull
    if (this.sockPivot) {
      this.sockPivot.rotation.y = -ang + Math.sin(this.time * 7) * 0.08 * k;
      this.sockPivot.rotation.z = -(1 - k) * 1.05 + Math.sin(this.time * 11) * 0.05 * k;
    }
  }

  /** Is this point of the table on sand? (iteration 36: deep tread marks, dust, buried mines) */
  onSand(x: number, y: number) {
    if (!this.sandCells.size || x < 0 || y < 0 || x >= W || y >= H) return false;
    return this.sandCells.has(Math.floor(y) * W + Math.floor(x));
  }

  /**
   * « Les dunes » (iteration 36): the sand is painted right into the floor texture, so the tread marks dig into it.
   * Rounded patches that run into each other, grains, and wind ripples across them.
   */
  private paintSand(g: CanvasRenderingContext2D) {
    if (!this.sandCells.size && !this.quickCells.size) return;
    const cells = [...this.sandCells, ...this.quickCells]; // the quicksand sits in the dunes (iteration 59)
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    // cell by cell, with simple shapes only (one big clipped or blurred path brings accelerated canvases to their knees)
    const disc = (cx: number, cy: number, r: number) => { g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); };
    // a darker rim, then the sand: overlapping discs and squares give the patch soft, rounded edges
    g.fillStyle = 'rgba(170,110,40,0.35)';
    for (const i of cells) disc((i % W) * PX + PX / 2, Math.floor(i / W) * PX + PX / 2, PX * 0.74);
    g.fillStyle = '#e6b866';
    for (const i of cells) {
      const x = (i % W) * PX, y = Math.floor(i / W) * PX;
      disc(x + PX / 2, y + PX / 2, PX * 0.68);
      g.fillRect(x, y, PX, PX);
    }
    for (const i of cells) {
      const x0 = (i % W) * PX, y0 = Math.floor(i / W) * PX;
      g.save();
      g.beginPath();
      g.rect(x0, y0, PX, PX);
      g.clip();
      // a warmer heart, grains, and wind ripples (a dark crest line and its sunlit edge just above), continuous from cell to cell
      const hg = g.createRadialGradient(x0 + PX / 2, y0 + PX / 2, 4, x0 + PX / 2, y0 + PX / 2, PX * 0.7);
      hg.addColorStop(0, 'rgba(240,196,110,0.7)');
      hg.addColorStop(1, 'rgba(240,196,110,0)');
      g.fillStyle = hg;
      g.fillRect(x0, y0, PX, PX);
      for (let k = 0; k < 60; k++) {
        g.fillStyle = rnd() < 0.55 ? 'rgba(140,90,30,0.28)' : 'rgba(255,240,200,0.45)';
        g.fillRect(x0 + rnd() * PX, y0 + rnd() * PX, 1.5, 1.5);
      }
      g.lineCap = 'round';
      for (let yy = Math.floor(y0 / 11) * 11 - 11; yy < y0 + PX + 11; yy += 11) {
        for (const [dy, col, lw] of [[0, 'rgba(150,95,30,0.3)', 2], [-2, 'rgba(255,236,190,0.5)', 1.2]] as const) {
          g.strokeStyle = col; g.lineWidth = lw;
          g.beginPath();
          for (let xx = x0 - 8; xx <= x0 + PX + 8; xx += 8) {
            const y = yy + dy + Math.sin(xx * 0.045 + yy * 0.7) * 3.5 + Math.sin(xx * 0.013 + yy) * 2;
            if (xx === x0 - 8) g.moveTo(xx, y); else g.lineTo(xx, y);
          }
          g.stroke();
        }
      }
      g.restore();
    }
    // « Les sables mouvants » (iteration 59): a darker, wet heart under each whirl
    for (const i of this.quickCells) {
      const cx = (i % W) * PX + PX / 2, cy = Math.floor(i / W) * PX + PX / 2;
      const hg = g.createRadialGradient(cx, cy, 2, cx, cy, PX * 0.56);
      hg.addColorStop(0, 'rgba(80,44,14,0.85)');
      hg.addColorStop(0.6, 'rgba(140,88,34,0.6)');
      hg.addColorStop(1, 'rgba(170,110,40,0)');
      g.fillStyle = hg;
      g.fillRect(cx - PX, cy - PX, PX * 2, PX * 2);
    }
  }

  /**
   * « Les sables mouvants » (iteration 59): a tank on quicksand sinks in as the server counts it (QUICK_SINK seconds to
   * be swallowed, climbing out QUICK_RISE times faster), wobbling, throwing up sand; the floor hides what is under it.
   */
  private tankSink(v: TankView, t: RTank, dt: number, visible: boolean) {
    const big = tankRadius(v.info.kind) > 0.45 || v.info.kind === 'wagon' || v.info.kind === 'train';
    if (!big && this.onQuick(t.x, t.y)) v.sink = (v.sink ?? 0) + dt >= QUICK_SINK + 0.25 ? 0.01 : (v.sink ?? 0) + dt; // still there past the end: a shield saved it, a fresh start as on the server
    else if (v.sink) v.sink = Math.max(0, v.sink - dt * QUICK_RISE);
    const k = Math.min(1, (v.sink ?? 0) / QUICK_SINK);
    if (!k) { if (v.sink === 0) { v.root.rotation.x = v.root.rotation.z = 0; v.sink = undefined; } return; }
    v.root.position.y = -k * 0.3 * v.scale;
    v.root.rotation.x = Math.sin(this.time * 9 + t.id) * 0.06 * k;
    v.root.rotation.z = Math.cos(this.time * 7 + t.id) * 0.06 * k;
    if (visible && Math.random() < (4 + k * 10) * dt) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({ x: t.x + Math.cos(a) * 0.35, y: 0.05, z: t.y + Math.sin(a) * 0.35, vx: Math.cos(a) * 0.5, vy: 1 + Math.random(), vz: Math.sin(a) * 0.5, life: 0.5, s0: 0.05, s1: 0.02, c0: 0xa86f34, c1: 0xe2b56a, grav: 7 });
    }
  }

  /** Is this point of the table on quicksand? (iteration 59) */
  onQuick(x: number, y: number) {
    if (!this.quickCells.size || x < 0 || y < 0 || x >= W || y >= H) return false;
    return this.quickCells.has(Math.floor(y) * W + Math.floor(x));
  }

  /** « Les sables mouvants » (iteration 59): the quicksand cells of a new table, each with its whirl turning slowly. */
  private setQuick(tiles: number[], belts: number[]) {
    for (const m of this.quickSwirls) { this.levelGroup.remove(m); (m.material as THREE.Material).dispose(); }
    this.quickSwirls = [];
    this.quickCells = new Set(belts.flatMap((b, i) => (b === QUICK && tiles[i] === Tile.Empty ? [i] : [])));
    if (!this.quickCells.size) return;
    this.quickTex ??= quickTexture();
    for (const i of this.quickCells) {
      const m = new THREE.Mesh(this.quickGeo, new THREE.MeshBasicMaterial({ map: this.quickTex, transparent: true, opacity: 1, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      m.position.set((i % W) + 0.5, 0.012, Math.floor(i / W) + 0.5);
      m.userData.phase = (i * 2.399) % (Math.PI * 2);
      m.rotation.z = m.userData.phase;
      m.renderOrder = 1;
      this.levelGroup.add(m);
      this.quickSwirls.push(m);
    }
  }

  private animateQuick(dt: number) {
    for (const m of this.quickSwirls) {
      m.rotation.z += dt * 1.3;
      const k = 0.96 + Math.sin(this.time * 1.7 + m.userData.phase) * 0.04;
      m.scale.set(k, k, k);
      if (Math.random() < 1.2 * dt) {
        // now and then a bubble of air bursts at the heart
        this.smoke.emit({ x: m.position.x + (Math.random() - 0.5) * 0.25, y: 0.04, z: m.position.z + (Math.random() - 0.5) * 0.25, vy: 0.25, life: 0.5, s0: 0.05, s1: 0.13, c0: 0x8a5a2a, c1: 0xd9b27a, drag: 2 });
      }
    }
  }

  /** « Les sables mouvants »: 0 a mine is swallowed (a puff of sand), 1 a tank is half sunk (bubbles and spatters). */
  gulp(x: number, y: number, what: number) {
    const n = what === 1 ? 10 : 8;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, sp = 0.5 + Math.random() * 0.9;
      this.debris.emit({ x: x + Math.cos(a) * 0.15, y: 0.08, z: y + Math.sin(a) * 0.15, vx: Math.cos(a) * sp, vy: 1.4 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.6, s0: 0.06, s1: 0.03, c0: 0xb07a3c, c1: 0xe2b56a, grav: 7 });
    }
    for (let k = 0; k < 4; k++) this.smoke.emit({ x: x + (Math.random() - 0.5) * 0.4, y: 0.06, z: y + (Math.random() - 0.5) * 0.4, vy: 0.4, life: 0.7, s0: 0.1, s1: 0.28, c0: 0xc9944e, c1: 0xf1dcae, drag: 2 });
  }

  /** « Les sables mouvants »: a tank swallowed whole, a geyser of sand where it went down. Its position, if known. */
  swallow(id: number): [number, number] | undefined {
    const v = this.tanks.get(id);
    if (!v) return;
    const x = v.root.position.x, y = v.root.position.z;
    for (let k = 0; k < 22; k++) {
      const a = Math.random() * Math.PI * 2, sp = 0.3 + Math.random() * 1.2;
      this.debris.emit({ x, y: 0.1, z: y, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 2.2, vz: Math.sin(a) * sp, life: 0.9, s0: 0.07, s1: 0.03, c0: 0xa86f34, c1: 0xe8c27e, grav: 8 });
    }
    v.sink = undefined;
    v.root.rotation.x = v.root.rotation.z = 0;
    return [x, y];
  }

  /** Is this point of the table on ice? (tread marks turn to frost, sliding throws ice shavings) */
  onIce(x: number, y: number) {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    const i = Math.floor(y) * W + Math.floor(x);
    return (this.iceCells.size > 0 && this.iceCells.has(i)) || this.frostCells.has(i);
  }

  /** Some frost is on the table (the demo keeps sending it until it is all gone). */
  get frostShown() { return this.frostCells.size > 0; }

  /**
   * « Le Givré » (iteration 31): the frost cells and the seconds before each melts. New slabs grow in with a puff of
   * frost, slabs shrink away in their last second, gone ones vanish.
   */
  setFrost(cells: Iterable<[number, number]> | undefined) {
    const seen = new Set<number>();
    for (const [i, life] of cells ?? []) {
      if (i < 0 || i >= W * H) continue;
      seen.add(i);
      const f = this.frostCells.get(i);
      if (f) f.life = life;
      else {
        this.frostCells.set(i, { life, born: this.time });
        if (Math.random() < 0.5) this.glow.emit({ x: (i % W) + 0.5 + (Math.random() - 0.5) * 0.6, y: 0.08, z: Math.floor(i / W) + 0.5 + (Math.random() - 0.5) * 0.6, vy: 0.5 + Math.random() * 0.4, life: 0.5, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0xa8e0ff, drag: 2 });
      }
    }
    let puffs = 0;
    for (const i of [...this.frostCells.keys()]) {
      if (seen.has(i)) continue;
      this.frostCells.delete(i);
      // a slab melts away (or a blast melts it): a little cloud of glittering mist
      if (puffs++ < 24) for (let k = 0; k < 2; k++) this.smoke.emit({ x: (i % W) + 0.2 + Math.random() * 0.6, y: 0.05, z: Math.floor(i / W) + 0.2 + Math.random() * 0.6, vx: (Math.random() - 0.5) * 0.4, vy: 0.3 + Math.random() * 0.3, vz: (Math.random() - 0.5) * 0.4, life: 0.6, s0: 0.08, s1: 0.2, c0: 0xf4fbff, c1: 0xcfe9ff, drag: 2 });
    }
    if (!this.frostCells.size) { if (this.frostMesh) this.frostMesh.count = 0; return; }
    if (!this.frostMesh) {
      this.frostMesh = new THREE.InstancedMesh(this.iceGeo, this.frostMat, W * H);
      this.frostMesh.receiveShadow = true;
      this.frostMesh.frustumCulled = false;
      this.scene.add(this.frostMesh);
    }
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(), pos = new THREE.Vector3();
    let k = 0;
    for (const [i, f] of this.frostCells) {
      const grow = Math.min(1, (this.time - f.born) / 0.25);
      const s = Math.max(0.05, Math.min(grow, f.life / 1.2)) * 0.96;
      q.setFromAxisAngle(up, ((i * 5) % 4) * Math.PI / 2);
      m.compose(pos.set((i % W) + 0.5, 0.016, Math.floor(i / W) + 0.5), q, sc.set(s, 1, s));
      this.frostMesh.setMatrixAt(k++, m);
    }
    this.frostMesh.count = k;
    this.frostMesh.instanceMatrix.needsUpdate = true;
  }

  // ---------------------------------------------------------------- « La neige » (iteration 42)

  /** Is this point of the table on snow (deep or packed)? (deep tread marks, puffs of snow, buried mines) */
  onSnowR(x: number, y: number) {
    if (!this.snowCells.size || x < 0 || y < 0 || x >= W || y >= H) return false;
    return this.snowCells.has(Math.floor(y) * W + Math.floor(x));
  }

  /** The layer of snow of a new level: soft white drifts with rounded edges over every snow cell (none: hidden). */
  private addSnow(tiles: number[], belts: number[]) {
    this.snowCells = new Set(belts.flatMap((b, i) => ((b === SNOW || b === PACKED) && (tiles[i] === Tile.Empty || isSnowman(tiles[i])) ? [i] : []))); // a snowman stands in the snow (iteration 53)
    this.snowPacked.clear();
    this.flakes(this.iceCells.size > 0 || this.snowCells.size > 0);
    if (!this.snowCells.size) { if (this.snowMesh) this.snowMesh.visible = false; return; }
    if (!this.snowCtx) {
      const c = (this.snowCanvas = document.createElement('canvas'));
      c.width = W * SPX; c.height = H * SPX;
      this.snowCtx = c.getContext('2d')!;
      this.snowBase = document.createElement('canvas');
      this.snowBase.width = W * SPX; this.snowBase.height = H * SPX;
      this.snowTex = new THREE.CanvasTexture(c);
      this.snowTex.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshLambertMaterial({ map: this.snowTex, transparent: true, depthWrite: false }));
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(W / 2, 0.006, H / 2);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      this.snowMesh = mesh;
    }
    this.snowMesh!.visible = true;
    const b = this.snowBase!.getContext('2d')!;
    b.clearRect(0, 0, W * SPX, H * SPX);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const cells = [...this.snowCells];
    const disc = (cx: number, cy: number, r: number) => { b.beginPath(); b.arc(cx, cy, r, 0, Math.PI * 2); b.fill(); };
    // a blue shade along the edges, then the snow itself: discs and squares that run into soft rounded drifts
    b.fillStyle = 'rgba(150,180,220,0.5)';
    for (const i of cells) disc((i % W) * SPX + SPX / 2, Math.floor(i / W) * SPX + SPX / 2 + 2, SPX * 0.64);
    b.fillStyle = '#eef4fa';
    for (const i of cells) {
      const x = (i % W) * SPX, y = Math.floor(i / W) * SPX;
      disc(x + SPX / 2, y + SPX / 2, SPX * 0.6);
      b.fillRect(x, y, SPX, SPX);
    }
    // soft lumps (a lighter top, a bluish underside) and a sparkle here and there
    for (const i of cells) {
      const x0 = (i % W) * SPX, y0 = Math.floor(i / W) * SPX;
      for (let k = 0; k < 3; k++) {
        const cx = x0 + rnd() * SPX, cy = y0 + rnd() * SPX, r = 4 + rnd() * 7;
        b.fillStyle = 'rgba(170,195,225,0.1)'; disc(cx, cy + 1.5, r);
        b.fillStyle = 'rgba(255,255,255,0.4)'; disc(cx, cy - 0.5, r * 0.8);
      }
      for (let k = 0; k < 5; k++) {
        b.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,1)' : 'rgba(160,200,240,0.7)';
        b.fillRect(x0 + rnd() * SPX, y0 + rnd() * SPX, 1.2, 1.2);
      }
    }
    const g = this.snowCtx!;
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, W * SPX, H * SPX);
    g.drawImage(this.snowBase!, 0, 0);
    this.snowDirty = true;
  }

  /** A tank ploughs through the snow: a trail of packed snow, its two treads pressed a little deeper. */
  private snowTrack(x: number, y: number, ang: number, len: number, r: number) {
    const g = this.snowCtx;
    if (!g) return;
    g.save();
    g.translate(x * SPX, y * SPX);
    g.rotate(ang);
    const l = Math.min(0.5, len + 0.08) * SPX, w = r * 2.1 * SPX;
    g.fillStyle = 'rgba(196,212,230,0.9)';
    g.fillRect(-l, -w / 2, l + 2, w);
    g.fillStyle = 'rgba(150,172,200,0.9)';
    for (const off of [-0.3, 0.3]) for (let k = 0; k < 2; k++) g.fillRect(-l + k * l / 2, off * SPX * (r / TANK_R) - 3, l / 2 - 2, 6);
    // the ridges of snow pushed aside along the trail
    g.fillStyle = 'rgba(255,255,255,0.95)';
    g.fillRect(-l, -w / 2 - 2, l + 2, 2.5);
    g.fillRect(-l, w / 2 - 0.5, l + 2, 2.5);
    g.restore();
    this.snowDirty = true;
  }

  /** A blast blows the snow away (the scorched floor shows), until the snowfall covers it again. */
  private snowBlast(x: number, y: number, R: number) {
    const g = this.snowCtx;
    if (!g || !this.snowCells.size) return;
    let near = false;
    for (const i of this.snowCells) if (Math.hypot((i % W) + 0.5 - x, Math.floor(i / W) + 0.5 - y) < R + 1) { near = true; break; }
    if (!near) return;
    const gr = g.createRadialGradient(x * SPX, y * SPX, 0, x * SPX, y * SPX, R * SPX);
    gr.addColorStop(0, 'rgba(0,0,0,1)');
    gr.addColorStop(0.75, 'rgba(0,0,0,0.85)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = gr;
    g.beginPath(); g.arc(x * SPX, y * SPX, R * SPX, 0, Math.PI * 2); g.fill();
    g.globalCompositeOperation = 'source-over';
    for (let k = 0; k < 26; k++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3;
      this.smoke.emit({ x, y: 0.2, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 2.2, vz: Math.sin(a) * sp, life: 0.9 + Math.random() * 0.5, s0: 0.12, s1: 0.4, c0: 0xffffff, c1: 0xe4eef8, drag: 2.2, grav: 2 });
    }
    this.snowDirty = true;
  }

  /**
   * The trails the server says are packed (online: the snapshots; the demo: the simulation). A trail that is no longer
   * packed was covered by the snowfall: its cell turns fresh white again.
   */
  setPacked(cells: Iterable<number>) {
    if (!this.snowCtx || !this.snowCells.size) return;
    const now = new Set(cells);
    const g = this.snowCtx;
    for (const i of this.snowPacked) {
      if (now.has(i)) continue;
      const x = (i % W) * SPX, y = Math.floor(i / W) * SPX;
      g.clearRect(x, y, SPX, SPX);
      g.drawImage(this.snowBase!, x, y, SPX, SPX, x, y, SPX, SPX);
      this.snowDirty = true;
    }
    this.snowPacked = now;
  }

  private stepSnowLayer(dt: number) {
    if (!this.snowCtx || !this.snowCells.size) return;
    // the snowfall slowly blurs the trails before covering them for good
    this.snowFall += dt;
    if (this.snowFall > 0.6) {
      this.snowFall = 0;
      const g = this.snowCtx;
      g.globalAlpha = 0.035;
      g.drawImage(this.snowBase!, 0, 0);
      g.globalAlpha = 1;
      this.snowDirty = true;
    }
    this.snowTimer -= dt;
    if (this.snowDirty && this.snowTimer <= 0) { this.snowTex!.needsUpdate = true; this.snowDirty = false; this.snowTimer = 0.1; }
  }

  private animateSnow(dt: number) {
    if (!this.snow?.visible) return;
    const p = this.snowPos;
    // in a blizzard (iteration 54) the flakes fly along the wind, faster and faster as a squall comes
    let bx = 0, bz = 0;
    if (this.blizzOn && this.windBase !== undefined) {
      const ang = windAngle(this.windBase, this.windTick), k = 1.2 + gustAt(this.windTick) * 1.5 + whiteoutAt(this.windTick) * 7;
      bx = Math.cos(ang) * k; bz = Math.sin(ang) * k;
    }
    for (let k = 0; k < SNOW_FLAKES; k++) {
      const o = k * 3, sd = this.snowSeed[k];
      p[o] += Math.sin(this.time * 0.9 + sd) * 0.35 * dt + (bx ? bx * (0.7 + (sd % 1) * 0.6) : 0.12) * dt;
      p[o + 1] -= (0.55 + (sd % 1) * 0.4) * dt;
      p[o + 2] += Math.cos(this.time * 0.7 + sd) * 0.25 * dt + bz * (0.7 + (sd % 1) * 0.6) * dt;
      if (bx || bz) { // blown off the table: back in on the other side
        if (p[o] > W + 2) p[o] -= W + 4; else if (p[o] < -2) p[o] += W + 4;
        if (p[o + 2] > H + 2) p[o + 2] -= H + 4; else if (p[o + 2] < -2) p[o + 2] += H + 4;
      }
      if (p[o + 1] < 0.02) { p[o] = -2 + Math.random() * (W + 4); p[o + 1] = 6 + Math.random(); p[o + 2] = -2 + Math.random() * (H + 4); }
    }
    (this.snow.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  }

  /**
   * A bridge cell (iteration 33): five planks laid across the way over the pit, two stringers under them, and a
   * rope handrail on the open sides, held by posts where the bridge meets the board.
   */
  private addBridge(tiles: number[], x: number, y: number) {
    const cell = y * W + x;
    const axis = bridgeAxis(tiles, cell);
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    if (axis === 0) root.rotation.y = Math.PI / 2; // built running up-down (along z), turned for left-right bridges
    const deck = new THREE.Group();
    deck.name = 'deck';
    for (let k = 0; k < 5; k++) {
      const p = new THREE.Mesh(this.plankGeo, this.plankMats[(x + y + k) % 2]);
      p.position.set((Math.random() - 0.5) * 0.04, 0.045, -0.4 + k * 0.2);
      p.rotation.y = (Math.random() - 0.5) * 0.06;
      p.castShadow = p.receiveShadow = true;
      deck.add(p);
    }
    for (const sx of [-0.3, 0.3]) {
      const r = new THREE.Mesh(this.railGeo, this.plankMats[1]);
      r.position.set(sx, 0.012, 0);
      r.receiveShadow = true;
      deck.add(r);
    }
    root.add(deck);
    // the way runs along local z: the cells before and after are where the bridge meets the board (or more bridge)
    const along = (d: number) => {
      const nx = axis === 1 ? x : x + d, ny = axis === 1 ? y + d : y;
      return nx >= 0 && ny >= 0 && nx < W && ny < H ? tiles[ny * W + nx] : Tile.Wall;
    };
    for (const sx of [-0.46, 0.46]) {
      const rope = new THREE.Mesh(this.ropeGeo, this.ropeMat);
      rope.rotation.x = Math.PI / 2;
      rope.position.set(sx, 0.2, 0);
      root.add(rope);
      for (const d of [-1, 1]) {
        if (along(d) === Tile.Bridge) continue;
        const post = new THREE.Mesh(this.postGeo, this.plankMats[1]);
        post.position.set(sx, 0.13, d * 0.47);
        post.castShadow = true;
        root.add(post);
      }
    }
    this.levelGroup.add(root);
    this.bridges.set(cell, root);
  }

  // -------------------------------------------------------------- « Le puzzle » (iteration 91)

  /** The pieces wobbling before they fall, and those falling into the dark. */
  private loosePieces = new Map<number, { root: THREE.Group; cx: number; cz: number; t: number; top: THREE.Mesh; rim: THREE.MeshBasicMaterial; tex: THREE.CanvasTexture }>();
  private sinkingPieces: { root: THREE.Group; t: number; spin: number; top: THREE.Mesh; tex: THREE.CanvasTexture }[] = [];

  private clearPuzzle() {
    for (const p of this.loosePieces.values()) this.disposePiece(p.root, p.top, p.tex, p.rim);
    this.loosePieces.clear();
    for (const p of this.sinkingPieces) this.disposePiece(p.root, p.top, p.tex);
    this.sinkingPieces = [];
  }

  private disposePiece(root: THREE.Group, top: THREE.Mesh, tex: THREE.CanvasTexture, rim?: THREE.MeshBasicMaterial) {
    root.removeFromParent();
    top.geometry.dispose();
    (top.material as THREE.Material).dispose();
    tex.dispose();
    rim?.dispose();
  }

  /** The table is a jigsaw: each piece faintly tinted, the cuts engraved on the floor, with their round tabs. */
  setPuzzle(on: boolean) {
    if (!on) return;
    const g = this.floorCtx;
    g.save();
    for (let r = 0; r < PUZZLE_ROWS; r++) for (let c = 0; c < PUZZLE_COLS; c++) {
      const [x0, y0, x1, y1] = pieceRect(r * PUZZLE_COLS + c);
      g.fillStyle = (r + c) % 2 ? 'rgba(255,246,222,0.16)' : 'rgba(150,100,50,0.07)';
      g.fillRect(x0 * PX, y0 * PX, (x1 - x0) * PX, (y1 - y0) * PX);
    }
    const knob = (a: number, b0: number, b1: number, vertical: boolean, dir: number) => {
      // a cut along x = a (vertical) or y = a, from b0 to b1, with a round tab bulging towards dir in the middle
      const m = (b0 + b1) / 2, n = 0.13, o = 0.17, rr = Math.hypot(n, o);
      const P = (u: number, v: number): [number, number] => (vertical ? [u * PX, v * PX] : [v * PX, u * PX]);
      g.beginPath();
      g.moveTo(...P(a, b0));
      g.lineTo(...P(a, m - n));
      const [cx, cy] = P(a + dir * o, m);
      const s0 = vertical ? Math.atan2(-n, -dir * o) : Math.atan2(-dir * o, -n);
      const s1 = vertical ? Math.atan2(n, -dir * o) : Math.atan2(-dir * o, n);
      g.arc(cx, cy, rr * PX, s0, s1, vertical ? dir < 0 : dir > 0);
      g.lineTo(...P(a, b1));
      g.stroke();
    };
    const cuts = (style: string, width: number, off: number) => {
      g.strokeStyle = style;
      g.lineWidth = width;
      g.lineJoin = g.lineCap = 'round';
      g.save();
      g.translate(off, off);
      for (let c = 1; c < PUZZLE_COLS; c++) for (let r = 0; r < PUZZLE_ROWS; r++) knob(PUZZLE_XS[c], PUZZLE_YS[r], PUZZLE_YS[r + 1], true, (c * 7 + r * 3) % 2 ? 1 : -1);
      for (let r = 1; r < PUZZLE_ROWS; r++) for (let c = 0; c < PUZZLE_COLS; c++) knob(PUZZLE_YS[r], PUZZLE_XS[c], PUZZLE_XS[c + 1], false, (c * 5 + r * 3) % 2 ? 1 : -1);
      g.restore();
    };
    cuts('rgba(255,250,235,0.55)', 2, 1.5); // the light catching the far lip of the cut
    cuts('rgba(85,50,20,0.62)', 2.4, 0);
    g.restore();
    this.paintHoles(g, this.beamTiles as number[]); // the pits of the arena stay pits
    this.floorTex.needsUpdate = true;
  }

  /** A piece comes loose: a copy of the floor under it lifts a hair, glows orange at the edges and starts to wobble (its walls too). */
  loosenPiece(i: number) {
    if (this.loosePieces.has(i)) return;
    const [x0, y0, x1, y1] = pieceRect(i);
    const w = x1 - x0, h = y1 - y0;
    const cv = document.createElement('canvas');
    cv.width = w * PX / 2; cv.height = h * PX / 2;
    cv.getContext('2d')!.drawImage(this.floorCanvas, x0 * PX, y0 * PX, w * PX, h * PX, 0, 0, cv.width, cv.height);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const root = new THREE.Group();
    const cx = x0 + w / 2, cz = y0 + h / 2;
    root.position.set(cx, 0, cz);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 }));
    top.rotation.x = -Math.PI / 2;
    top.position.y = 0.007;
    top.receiveShadow = true;
    root.add(top);
    // the glowing rim: four thin strips just inside its edges
    const rim = new THREE.MeshBasicMaterial({ color: PUZZLE_COLOR, transparent: true, opacity: 0.8, depthWrite: false });
    for (const [sx, sz, px, pz] of [[w, 0.07, 0, -h / 2 + 0.035], [w, 0.07, 0, h / 2 - 0.035], [0.07, h, -w / 2 + 0.035, 0], [0.07, h, w / 2 - 0.035, 0]]) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), rim);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(px, 0.012, pz);
      root.add(strip);
    }
    this.levelGroup.add(root);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const b = this.blocks.get(y * W + x);
      if (b) root.attach(b);
    }
    this.loosePieces.set(i, { root, cx, cz, t: 0, top, rim, tex });
  }

  /** The piece falls into the dark: its cells are pits on the floor, it shrinks away spinning, splinters fly. Returns its middle. */
  dropPiece(i: number): [number, number] {
    this.loosenPiece(i); // (a late arrival never saw it wobble)
    const p = this.loosePieces.get(i)!;
    this.loosePieces.delete(i);
    const [x0, y0, x1, y1] = pieceRect(i);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) this.blocks.delete(y * W + x);
    // the pit, painted on the floor around it (its neighbours' rims follow)
    const g = this.floorCtx;
    g.save();
    g.beginPath();
    g.rect((x0 - 1) * PX, (y0 - 1) * PX, (x1 - x0 + 2) * PX, (y1 - y0 + 2) * PX);
    g.clip();
    this.paintHoles(g, this.beamTiles as number[]);
    g.restore();
    this.floorTex.needsUpdate = true;
    p.rim.dispose();
    p.root.children.filter((o) => (o as THREE.Mesh).material === p.rim).forEach((o) => { o.removeFromParent(); (o as THREE.Mesh).geometry.dispose(); });
    p.root.position.set(p.cx, 0, p.cz);
    this.sinkingPieces.push({ root: p.root, t: 0, spin: (Math.random() - 0.5) * 1.6, top: p.top, tex: p.tex });
    for (let k = 0; k < 26; k++) {
      const a = Math.random() * Math.PI * 2;
      const ex = x0 + Math.random() * (x1 - x0), ez = y0 + Math.random() * (y1 - y0);
      this.debris.emit({
        x: ex, y: 0.08 + Math.random() * 0.15, z: ez,
        vx: Math.cos(a) * (0.5 + Math.random() * 1.4), vy: 1.2 + Math.random() * 2.2, vz: Math.sin(a) * (0.5 + Math.random() * 1.4),
        life: 0.9 + Math.random() * 0.5, s0: 0.05 + Math.random() * 0.05, s1: 0.02, c0: 0xd9b27c, c1: 0x6b4423, grav: 10, drag: 0.5,
      });
    }
    return [p.cx, p.cz];
  }

  private animatePuzzle(dt: number) {
    for (const p of this.loosePieces.values()) {
      p.t += dt;
      const a = 0.012 + 0.035 * Math.min(1, p.t / 1.7);
      p.root.position.set(p.cx + Math.sin(p.t * 47) * a, 0, p.cz + Math.cos(p.t * 39) * a);
      p.root.rotation.set(Math.cos(p.t * 27) * a * 0.5, 0, Math.sin(p.t * 31) * a * 0.5);
      p.rim.opacity = 0.45 + 0.45 * Math.abs(Math.sin(p.t * 9));
    }
    for (let k = this.sinkingPieces.length - 1; k >= 0; k--) {
      const p = this.sinkingPieces[k];
      p.t += dt;
      const u = Math.min(1, p.t / 0.95);
      const s = Math.max(0.01, 1 - u * u);
      p.root.scale.setScalar(s);
      p.root.rotation.set(0, p.spin * u, 0);
      (p.top.material as THREE.MeshStandardMaterial).color.setScalar(Math.max(0, 1 - u * 1.2));
      if (u >= 1) { this.disposePiece(p.root, p.top, p.tex); this.sinkingPieces.splice(k, 1); }
    }
  }

  /** A bridge cell gives way (iteration 33): its planks tumble into the pit in a shower of splinters. False if it was already gone. */
  collapseBridge(cx: number, cy: number): boolean {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({
        x: cx + 0.5 + (Math.random() - 0.5) * 0.8, y: 0.15 + Math.random() * 0.2, z: cy + 0.5 + (Math.random() - 0.5) * 0.8,
        vx: Math.cos(a) * (0.6 + Math.random() * 1.6), vy: 1.5 + Math.random() * 2.5, vz: Math.sin(a) * (0.6 + Math.random() * 1.6),
        life: 1 + Math.random() * 0.6, s0: 0.05 + Math.random() * 0.06, s1: 0.02, c0: 0xc79a62, c1: 0x5e3b20, grav: 10, drag: 0.5,
      });
    }
    const key = cy * W + cx;
    const root = this.bridges.get(key);
    if (!root) return false;
    this.bridges.delete(key);
    // each piece falls on its own: taken out of the bridge, kept where it was in the world
    root.updateMatrixWorld(true);
    const parts: THREE.Object3D[] = [];
    root.traverse((o) => { if ((o as THREE.Mesh).isMesh) parts.push(o); });
    for (const o of parts) {
      this.levelGroup.attach(o);
      this.falling.push({ obj: o, vy: 0.6 + Math.random() * 1.4, spin: new THREE.Vector3((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 7), t: Math.random() * -0.12 });
    }
    this.levelGroup.remove(root);
    return true;
  }

  private animateFalling(dt: number) {
    for (let i = this.falling.length - 1; i >= 0; i--) {
      const f = this.falling[i];
      f.t += dt;
      if (f.t < 0) continue; // a short ripple along the bridge: not every plank lets go at once
      f.vy -= 11 * dt;
      f.obj.position.y += f.vy * dt;
      if (f.vx) f.obj.position.x += f.vx * dt;
      if (f.vz) f.obj.position.z += f.vz * dt;
      if (f.life !== undefined) {
        // a snowman's head (iteration 53): it bounces once on the table, rolls a little, then melts away
        if (f.obj.position.y < 0.2 && f.vy < 0) { f.obj.position.y = 0.2; f.vy = -f.vy * 0.35; f.vx = (f.vx ?? 0) * 0.6; f.vz = (f.vz ?? 0) * 0.6; f.spin.multiplyScalar(0.6); }
        f.obj.rotation.x += f.spin.x * dt; f.obj.rotation.y += f.spin.y * dt; f.obj.rotation.z += f.spin.z * dt;
        const k = Math.min(1, (f.life - f.t) / 0.5);
        f.obj.scale.setScalar(Math.max(0.01, k));
        if (k <= 0) { this.levelGroup.remove(f.obj); this.falling.splice(i, 1); }
        continue;
      }
      f.obj.rotation.x += f.spin.x * dt;
      f.obj.rotation.y += f.spin.y * dt;
      f.obj.rotation.z += f.spin.z * dt;
      // down in the dark of the pit, it shrinks away (the board is a painted floor: no real depth to fall into)
      const k = Math.max(0, 1 - f.t / 0.9);
      f.obj.scale.setScalar(Math.max(0.01, k));
      if (k <= 0) { this.levelGroup.remove(f.obj); this.falling.splice(i, 1); }
    }
  }

  /** A piece of toy-train tunnel (iteration 13): a painted arch, dark inside, with a cream rim at each mouth. */
  private addTunnel(tiles: number[], x: number, y: number) {
    const cell = y * W + x;
    const axis = tunnelAxis(tiles, cell);
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    if (axis === 1) root.rotation.y = Math.PI / 2; // built along x, turned for up-down tunnels
    const paint = new THREE.MeshStandardMaterial({ color: 0xc4573f, roughness: 0.65, transparent: true });
    const dark = new THREE.MeshStandardMaterial({ color: 0x4a2c1a, roughness: 0.9, side: THREE.BackSide, transparent: true });
    const cream = new THREE.MeshStandardMaterial({ color: 0xf3e2bf, roughness: 0.55, transparent: true });
    const shell = new THREE.Mesh(this.tunnelGeo.shell, paint);
    const inner = new THREE.Mesh(this.tunnelGeo.inner, dark);
    for (const m of [shell, inner]) { m.rotation.z = Math.PI / 2; m.castShadow = true; m.receiveShadow = true; root.add(m); }
    // stripes of paint every cell, like a wooden toy
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.505, 0.02, 4, 18, Math.PI), cream);
    band.rotation.y = Math.PI / 2;
    root.add(band);
    // a rim and a keystone at each open end
    const run = (d: number) => {
      const nx = axis === 1 ? x : x + d, ny = axis === 1 ? y + d : y;
      return nx >= 0 && ny >= 0 && nx < W && ny < H && isTunnel(tiles[ny * W + nx]);
    };
    for (const d of [-1, 1]) {
      if (run(d)) continue;
      const rim = new THREE.Mesh(this.tunnelGeo.rim, cream);
      rim.rotation.y = Math.PI / 2;
      rim.position.x = d * 0.48;
      rim.castShadow = true;
      const key = new THREE.Mesh(this.tunnelGeo.key, cream);
      key.position.set(d * 0.48, 0.5, 0);
      key.rotation.y = Math.PI / 2;
      root.add(rim, key);
    }
    this.levelGroup.add(root);
    this.tunnels.push({ cell, root, mats: [paint, dark, cream], geos: [band.geometry], op: 1 });
  }

  /** A tunnel's roof turns see-through while a tank drives inside it. */
  private animateTunnels(dt: number) {
    for (const tn of this.tunnels) {
      const target = this.tunnelBusy.has(tn.cell) ? 0.3 : 1;
      if (tn.op === target) continue;
      tn.op = target < tn.op ? Math.max(target, tn.op - dt * 5) : Math.min(target, tn.op + dt * 3);
      for (const m of tn.mats) { m.opacity = tn.op; m.depthWrite = tn.op > 0.99; }
    }
  }

  /** A wooden hoop on the floor with a glowing swirl inside. */
  private addPortal(x: number, y: number, color: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const rim = new THREE.Mesh(this.portalGeo.rim, this.portalRimMat);
    rim.position.y = 0.025;
    rim.receiveShadow = true;
    const ring = new THREE.Mesh(this.portalGeo.ring, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.8, roughness: 0.4 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.07;
    ring.castShadow = true;
    const swirl = new THREE.Mesh(this.portalGeo.swirl, new THREE.MeshBasicMaterial({ map: this.swirlTex, color, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
    swirl.rotation.x = -Math.PI / 2;
    swirl.position.y = 0.06;
    root.add(rim, ring, swirl);
    this.levelGroup.add(root);
    this.portals.push({ root, swirl, ring, color, x: x + 0.5, y: y + 0.5, phase: Math.random() * 6 });
  }

  private animatePortals(dt: number) {
    for (const p of this.portals) {
      p.swirl.rotation.z += dt * 3.2;
      const k = 1 + Math.sin(this.time * 3 + p.phase) * 0.06;
      p.swirl.scale.set(k, k, k);
      (p.ring.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.6 + Math.sin(this.time * 4 + p.phase) * 0.3;
      if (Math.random() < 14 * dt) {
        const a = Math.random() * Math.PI * 2, r = 0.15 + Math.random() * 0.25;
        this.glow.emit({ x: p.x + Math.cos(a) * r, y: 0.1, z: p.y + Math.sin(a) * r, vx: -Math.sin(a) * 0.6, vy: 0.6 + Math.random() * 0.6, vz: Math.cos(a) * 0.6, life: 0.7, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: p.color, drag: 1 });
      }
    }
  }

  /** Something went through a portal: a puff of colour where it went in and a ring where it came out. */
  warp(x0: number, y0: number, x1: number, y1: number, tank: boolean) {
    const p = this.portals.find((o) => Math.abs(o.x - x1) < 0.6 && Math.abs(o.y - y1) < 0.6);
    const color = p?.color ?? PORTAL_COLORS[0];
    for (const [x, y, out] of [[x0, y0, 0], [x1, y1, 1]]) {
      for (let i = 0; i < (tank ? 26 : 10); i++) {
        const a = Math.random() * Math.PI * 2, s = (out ? 1.5 : -1.2) * (0.6 + Math.random());
        const r = out ? 0.05 : 0.6;
        this.glow.emit({ x: x + Math.cos(a) * r, y: 0.3 + Math.random() * 0.3, z: y + Math.sin(a) * r, vx: Math.cos(a) * s, vy: out ? 1 + Math.random() * 1.5 : 0.3, vz: Math.sin(a) * s, life: 0.35 + Math.random() * 0.2, s0: tank ? 0.1 : 0.06, s1: 0.01, c0: 0xffffff, c1: color, drag: 2 });
      }
    }
    if (tank) {
      const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x1, 0.08, y1);
      this.scene.add(ring);
      this.shocks.push({ mesh: ring, t: 0, max: 0.45, size: 1.2 });
    }
  }

  private paintFloor(tiles: number[]) {
    const g = this.floorCtx;
    const cw = this.floorCanvas.width, ch = this.floorCanvas.height;
    const grad = g.createLinearGradient(0, 0, cw, ch);
    grad.addColorStop(0, '#efdcb8');
    grad.addColorStop(1, '#e3cba0');
    g.fillStyle = grad;
    g.fillRect(0, 0, cw, ch);
    // paper fibres
    for (let i = 0; i < 5000; i++) {
      g.fillStyle = Math.random() < 0.5 ? 'rgba(120,80,40,0.05)' : 'rgba(255,255,255,0.08)';
      g.fillRect(Math.random() * cw, Math.random() * ch, 1 + Math.random() * 3, 1);
    }
    // grid
    g.strokeStyle = 'rgba(140,100,60,0.12)';
    g.lineWidth = 1;
    for (let x = 1; x < W; x++) { g.beginPath(); g.moveTo(x * PX, 0); g.lineTo(x * PX, ch); g.stroke(); }
    for (let y = 1; y < H; y++) { g.beginPath(); g.moveTo(0, y * PX); g.lineTo(cw, y * PX); g.stroke(); }
    this.paintSand(g);
    // vignette near the border
    const vg = g.createRadialGradient(cw / 2, ch / 2, ch * 0.3, cw / 2, ch / 2, cw * 0.62);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(80,50,20,0.18)');
    g.fillStyle = vg;
    g.fillRect(0, 0, cw, ch);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const t = tiles[y * W + x];
        if (t === Tile.Wall || t === Tile.Tall) {
          // soft contact shadow (walls are permanent)
          g.save();
          g.shadowColor = 'rgba(40,20,0,0.45)';
          g.shadowBlur = 18;
          g.fillStyle = 'rgba(60,30,10,0.35)';
          g.fillRect(x * PX + 4, y * PX + 4, PX - 8, PX - 8);
          g.restore();
        } else if (isPortal(t)) {
          // a coloured halo on the paper around the hoop
          const cx = x * PX + PX / 2, cy = y * PX + PX / 2;
          const col = '#' + PORTAL_COLORS[t - Tile.PortalA].toString(16).padStart(6, '0');
          const hg = g.createRadialGradient(cx, cy, PX * 0.3, cx, cy, PX * 0.9);
          hg.addColorStop(0, col + '66');
          hg.addColorStop(1, col + '00');
          g.fillStyle = hg;
          g.fillRect(cx - PX, cy - PX, PX * 2, PX * 2);
        } else if (isTunnel(t)) {
          // the dusky floor under the arch
          g.fillStyle = 'rgba(60,35,20,0.4)';
          g.fillRect(x * PX + 2, y * PX + 2, PX - 4, PX - 4);
        } else if (isGate(t)) {
          // « Les interrupteurs » (iteration 40): the slot of a gate, painted in its colour with hazard stripes (what a lowered gate looks like)
          const col = '#' + GATE_COLORS[t <= Tile.RedDown ? 0 : 1].toString(16).padStart(6, '0');
          const X = x * PX, Y = y * PX;
          g.save();
          g.beginPath(); g.rect(X + 3, Y + 3, PX - 6, PX - 6); g.clip();
          g.fillStyle = col + '40'; g.fillRect(X, Y, PX, PX);
          g.strokeStyle = col + 'a0'; g.lineWidth = 7;
          for (let k = -PX; k < PX * 2; k += 18) { g.beginPath(); g.moveTo(X + k, Y); g.lineTo(X + k - PX, Y + PX); g.stroke(); }
          g.restore();
          g.strokeStyle = 'rgba(60,35,15,0.55)'; g.lineWidth = 2.5;
          g.strokeRect(X + 3, Y + 3, PX - 6, PX - 6);
        } else if (t === Tile.Switch) {
          g.save();
          g.shadowColor = 'rgba(40,20,0,0.45)'; g.shadowBlur = 14;
          g.fillStyle = 'rgba(60,30,10,0.35)';
          g.fillRect(x * PX + 6, y * PX + 6, PX - 12, PX - 12);
          g.restore();
        }
      }
    }
    this.paintHoles(g, tiles);
    for (const i of this.waterCells) this.paintWater(g, i % W, (i / W) | 0);
    this.floorTex.needsUpdate = true;
    if (this.scratchCtx) { this.scratchCtx.clearRect(0, 0, W * SPX, H * SPX); this.scratchDirty = true; }
  }

  /**
   * « La glace qui craque » (iteration 101): a slab of ice cracks (1: a white star of cracks), groans under the tracks
   * (2: the star spreads and darkens, chips jump) or breaks (3: the slab tips and sinks, a splash, a hole of icy water).
   * quiet: a late arrival catching up (no splash, no chips).
   */
  iceCrack(cx: number, cy: number, stage: number, quiet = false) {
    const i = cy * W + cx;
    if (cx < 0 || cy < 0 || cx >= W || cy >= H) return;
    if (stage === 3) {
      if (this.waterCells.has(i)) return;
      this.waterCells.add(i);
      const k = this.iceIndex.get(i);
      if (this.iceMesh && k !== undefined) {
        const m = new THREE.Matrix4().makeScale(0, 0, 0);
        this.iceMesh.setMatrixAt(k, m);
        this.iceMesh.instanceMatrix.needsUpdate = true;
        // the slab itself tips over and sinks into the water
        const slab = new THREE.Mesh(this.iceGeo, this.iceMat.clone());
        (slab.material as THREE.MeshStandardMaterial).transparent = true;
        slab.position.set(cx + 0.5, 0.012, cy + 0.5);
        slab.scale.setScalar(0.94);
        this.levelGroup.add(slab);
        this.sinkingSlabs.push({ mesh: slab, t: 0, spin: Math.random() < 0.5 ? -1 : 1 });
      }
      this.iceCells.delete(i);
      if (this.scratchCtx) { this.scratchCtx.clearRect(cx * SPX, cy * SPX, SPX, SPX); this.scratchDirty = true; }
      this.paintWater(this.floorCtx, cx, cy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (this.waterCells.has((cy + dy) * W + cx + dx) && cx + dx >= 0 && cx + dx < W) this.paintWater(this.floorCtx, cx + dx, cy + dy); // the pool grows into one
      this.floorTex.needsUpdate = true;
      if (quiet) return;
      for (let n = 0; n < 26; n++) {
        const a = Math.random() * Math.PI * 2, sp = 0.5 + Math.random() * 1.6;
        const water = n % 2 === 0;
        this.debris.emit({
          x: cx + 0.5 + (Math.random() - 0.5) * 0.7, y: 0.06, z: cy + 0.5 + (Math.random() - 0.5) * 0.7,
          vx: Math.cos(a) * sp, vy: 1.8 + Math.random() * 2.2, vz: Math.sin(a) * sp,
          life: 0.6 + Math.random() * 0.4, s0: water ? 0.07 : 0.06, s1: 0.02, c0: water ? 0x7fc4ec : 0xffffff, c1: water ? 0x2f6f9f : 0xbfe6fb, grav: 9, drag: 0.4,
        });
      }
      return;
    }
    if (!this.iceCells.has(i)) return;
    const g = this.scratch();
    // a star of cracks from a point inside the slab, each branch zig-zagging and forking once
    let seed = (i * 9301 + 49297 + stage * 233) % 233280;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const ox = (cx + 0.3 + rnd() * 0.4) * SPX, oy = (cy + 0.3 + rnd() * 0.4) * SPX;
    g.save();
    g.beginPath(); g.rect(cx * SPX, cy * SPX, SPX, SPX); g.clip();
    g.lineCap = 'round'; g.lineJoin = 'round';
    const arms = stage === 1 ? 5 : 7;
    for (let pass = 0; pass < 2; pass++) {
      seed = (i * 9301 + 49297 + stage * 233) % 233280; rnd(); rnd(); // the same branches for the edge and the light
      g.strokeStyle = pass === 0 ? (stage === 1 ? 'rgba(60,110,150,0.55)' : 'rgba(30,70,110,0.8)') : 'rgba(255,255,255,0.95)';
      g.lineWidth = pass === 0 ? (stage === 1 ? 2.2 : 3) : 1;
      for (let a = 0; a < arms; a++) {
        let ang = (a / arms) * Math.PI * 2 + rnd() * 0.7, x = ox, y = oy;
        g.beginPath(); g.moveTo(x, y);
        const len = (stage === 1 ? 0.45 : 0.75) * SPX;
        for (let d = 0; d < len; ) {
          const step = 3 + rnd() * 5;
          ang += (rnd() - 0.5) * 0.9;
          x += Math.cos(ang) * step; y += Math.sin(ang) * step; d += step;
          g.lineTo(x, y);
          if (rnd() < 0.18) { g.moveTo(x, y); g.lineTo(x + Math.cos(ang + 0.9) * step * 1.4, y + Math.sin(ang + 0.9) * step * 1.4); g.moveTo(x, y); }
        }
        g.stroke();
      }
      if (stage === 2) { g.beginPath(); g.arc(ox, oy, SPX * 0.18, 0, Math.PI * 2); g.stroke(); } // a ring where the slab sags
    }
    g.restore();
    this.scratchDirty = true;
    if (quiet) return;
    for (let n = 0; n < (stage === 1 ? 6 : 10); n++) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({ x: cx + 0.5 + (Math.random() - 0.5) * 0.6, y: 0.05, z: cy + 0.5 + (Math.random() - 0.5) * 0.6, vx: Math.cos(a) * 0.6, vy: 0.9 + Math.random() * 1.2, vz: Math.sin(a) * 0.6, life: 0.45, s0: 0.045, s1: 0.015, c0: 0xffffff, c1: 0xbfe6fb, grav: 8 });
    }
  }

  /** A hole of icy water where a slab broke (iteration 101): dark blue water, a jagged rim of ice, floating shards. */
  private paintWater(g: CanvasRenderingContext2D, x: number, y: number) {
    const X = x * PX, Y = y * PX;
    let seed = ((y * W + x) * 7919 + 17) % 233280;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const wet = (dx: number, dy: number) => { const nx = x + dx, ny = y + dy; return nx >= 0 && ny >= 0 && nx < W && ny < H && this.waterCells.has(ny * W + nx); };
    g.save();
    g.beginPath(); g.rect(X, Y, PX, PX); g.clip();
    // the slab's own broken edge, pale ice, under the water
    g.fillStyle = '#d3e9f5';
    g.fillRect(X, Y, PX, PX);
    // the jagged outline of the broken ice; it runs out of the cell where the next one is water too (one pool)
    const pts: [number, number][] = [];
    const N = 16;
    for (let k = 0; k < N; k++) {
      const a = (k / N) * Math.PI * 2;
      const sx = Math.cos(a), sy = Math.sin(a);
      const m = Math.max(Math.abs(sx), Math.abs(sy)); // squarish: a broken slab, not a round hole
      const ux = sx / m, uy = sy / m;
      const open = (Math.abs(ux) > 0.99 && wet(Math.sign(ux), 0) && (Math.abs(uy) < 0.99 || wet(0, Math.sign(uy)))) || (Math.abs(uy) > 0.99 && wet(0, Math.sign(uy)) && (Math.abs(ux) < 0.99 || wet(Math.sign(ux), 0)));
      const r = open ? PX * 0.6 : PX * (0.4 + rnd() * 0.08);
      pts.push([X + PX / 2 + ux * r, Y + PX / 2 + uy * r]);
    }
    const path = new Path2D();
    pts.forEach(([px, py], k) => (k ? path.lineTo(px, py) : path.moveTo(px, py)));
    path.closePath();
    g.shadowColor = 'rgba(10,40,70,0.6)'; g.shadowBlur = 8;
    const wg = g.createRadialGradient(X + PX * 0.45, Y + PX * 0.4, 2, X + PX / 2, Y + PX / 2, PX * 0.6);
    wg.addColorStop(0, '#1d5c8a');
    wg.addColorStop(0.6, '#123f66');
    wg.addColorStop(1, '#0a2744');
    g.fillStyle = wg;
    g.fill(path);
    g.shadowBlur = 0;
    g.clip(path);
    // ripples and a glint of sky
    g.strokeStyle = 'rgba(160,215,245,0.35)'; g.lineWidth = 1.5;
    for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(X + PX * (0.35 + rnd() * 0.3), Y + PX * (0.35 + rnd() * 0.3), PX * (0.08 + k * 0.07), PX * (0.04 + k * 0.035), 0, 0, Math.PI * 2); g.stroke(); }
    // shards of ice afloat
    for (let k = 0; k < 4; k++) {
      const sx = X + PX * (0.2 + rnd() * 0.6), sy = Y + PX * (0.2 + rnd() * 0.6), r = PX * (0.05 + rnd() * 0.06);
      g.beginPath();
      for (let q = 0; q < 4; q++) { const a = q * 1.57 + rnd() * 0.8; g[q ? 'lineTo' : 'moveTo'](sx + Math.cos(a) * r, sy + Math.sin(a) * r); }
      g.closePath();
      g.fillStyle = 'rgba(230,246,255,0.85)'; g.fill();
      g.strokeStyle = 'rgba(90,150,190,0.7)'; g.lineWidth = 1; g.stroke();
    }
    g.restore();
    // the white broken edge of the ice
    g.save();
    g.beginPath(); g.rect(X, Y, PX, PX); g.clip();
    g.lineWidth = 3; g.strokeStyle = 'rgba(240,250,255,0.95)'; g.stroke(path);
    g.lineWidth = 1; g.strokeStyle = 'rgba(70,130,170,0.8)'; g.stroke(path);
    g.restore();
  }

  private animateSlabs(dt: number) {
    for (let k = this.sinkingSlabs.length - 1; k >= 0; k--) {
      const s = this.sinkingSlabs[k];
      s.t += dt;
      const u = Math.min(1, s.t / 1.1);
      s.mesh.rotation.x = s.spin * 0.5 * Math.min(1, u * 3);
      s.mesh.position.y = 0.012 - u * u * 0.35;
      s.mesh.scale.setScalar(0.94 * (1 - u * 0.5));
      (s.mesh.material as THREE.MeshStandardMaterial).opacity = 1 - u;
      if (u >= 1) { this.levelGroup.remove(s.mesh); (s.mesh.material as THREE.Material).dispose(); this.sinkingSlabs.splice(k, 1); }
    }
  }

  /** The canvas of the skate scratches and of the cracks, made on first use. */
  private scratch(): CanvasRenderingContext2D {
    if (!this.scratchCtx) {
      const c = (this.scratchCanvas = document.createElement('canvas'));
      c.width = W * SPX;
      c.height = H * SPX;
      this.scratchCtx = c.getContext('2d')!;
      this.scratchTex = new THREE.CanvasTexture(c);
      this.scratchTex.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshLambertMaterial({ map: this.scratchTex, transparent: true, depthWrite: false }));
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(W / 2, 0.031, H / 2); // just above the slabs of ice (0.027) and of frost
      mesh.renderOrder = 1;
      this.scene.add(mesh);
      this.scratchMesh = mesh;
    }
    return this.scratchCtx;
  }

  /** Two thin skate scratches under the tracks of a tank sliding on the ice (iteration 38). */
  private iceScratch(x: number, y: number, ang: number, len: number) {
    const g = this.scratch();
    g.save();
    g.translate(x * SPX, y * SPX);
    g.rotate(ang);
    g.lineCap = 'round';
    const l = Math.min(0.5, len + 0.06) * SPX;
    for (const off of [-0.3, 0.3]) {
      // a pale groove with a darker blue edge: readable on the white-blue ice
      g.strokeStyle = 'rgba(70,120,160,0.42)';
      g.lineWidth = 2.6;
      g.beginPath(); g.moveTo(-l, off * SPX + 1); g.lineTo(0, off * SPX + 1); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(-l, off * SPX); g.lineTo(0, off * SPX); g.stroke();
    }
    g.restore();
    this.scratchDirty = true;
  }

  /**
   * Holes (redrawn in iteration 13): neighbouring hole cells merge into one pit cut in the board, with rounded
   * outer corners, a sawn rim and the far wall of the pit lit, so they read as depth instead of black dots.
   */
  private paintHoles(g: CanvasRenderingContext2D, tiles: number[]) {
    const hole = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && isPit(tiles[y * W + x]) && !this.waterCells.has(y * W + x); // (icy water is painted on its own, iteration 101) // a bridge spans a pit (iteration 33)
    const I = 4, R = 12; // inset on open sides, radius of the outer corners
    const path = new Path2D();
    let any = false;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!hole(x, y)) continue;
      any = true;
      const l = !hole(x - 1, y), r = !hole(x + 1, y), u = !hole(x, y - 1), d = !hole(x, y + 1);
      const x0 = x * PX + (l ? I : 0), x1 = (x + 1) * PX - (r ? I : 0);
      const y0 = y * PX + (u ? I : 0), y1 = (y + 1) * PX - (d ? I : 0);
      path.roundRect(x0, y0, x1 - x0, y1 - y0, [u && l ? R : 0, u && r ? R : 0, d && r ? R : 0, d && l ? R : 0]);
    }
    if (!any) return;
    // a soft shadow of the cut on the paper around it
    g.save();
    g.shadowColor = 'rgba(50,25,5,0.55)';
    g.shadowBlur = 10;
    g.fillStyle = '#120b07';
    g.fill(path);
    g.restore();
    g.save();
    g.clip(path);
    // the depths: darker towards the middle of each cell
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!hole(x, y)) continue;
      const cx = x * PX + PX / 2, cy = y * PX + PX / 2;
      const hg = g.createRadialGradient(cx, cy + PX * 0.1, 2, cx, cy, PX * 0.8);
      hg.addColorStop(0, '#050302');
      hg.addColorStop(1, '#22150c');
      g.fillStyle = hg;
      g.fillRect(x * PX - 1, y * PX - 1, PX + 2, PX + 2);
    }
    // the walls of the pit: the far (top) one catches the light, the sides a little, the near one is hidden
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!hole(x, y)) continue;
      const X = x * PX, Y = y * PX;
      if (!hole(x, y - 1)) {
        const wg = g.createLinearGradient(0, Y + I, 0, Y + PX * 0.42);
        wg.addColorStop(0, '#a8784a');
        wg.addColorStop(0.35, '#6e4526');
        wg.addColorStop(1, 'rgba(30,18,10,0)');
        g.fillStyle = wg;
        g.fillRect(X - 1, Y, PX + 2, PX * 0.42);
        // wood grain on the sawn face
        g.strokeStyle = 'rgba(60,30,10,0.35)';
        g.lineWidth = 1;
        for (let k = 0; k < 3; k++) { const yy = Y + I + 3 + k * 5; g.beginPath(); g.moveTo(X, yy); g.lineTo(X + PX, yy + (k % 2 ? 1 : -1)); g.stroke(); }
      }
      for (const [side, dx] of [[!hole(x - 1, y), 1], [!hole(x + 1, y), -1]] as const) {
        if (!side) continue;
        const ex = dx > 0 ? X + I : X + PX - I;
        const sg = g.createLinearGradient(ex, 0, ex + dx * PX * 0.2, 0);
        sg.addColorStop(0, 'rgba(120,80,45,0.75)');
        sg.addColorStop(1, 'rgba(40,25,12,0)');
        g.fillStyle = sg;
        g.fillRect(Math.min(ex, ex + dx * PX * 0.2), Y - 1, PX * 0.2, PX + 2);
      }
    }
    g.restore();
    // the sawn rim of the board, drawn outside the pit only (the cells' shared edges stay invisible)
    g.save();
    const outside = new Path2D();
    outside.rect(0, 0, g.canvas.width, g.canvas.height);
    outside.addPath(path);
    g.clip(outside, 'evenodd');
    g.lineWidth = 6;
    g.strokeStyle = 'rgba(255,244,220,0.6)';
    g.stroke(path);
    g.lineWidth = 2.5;
    g.strokeStyle = 'rgba(90,55,25,0.85)';
    g.stroke(path);
    g.restore();
  }

  // -------------------------------------------------------------- « Les interrupteurs » (iteration 40)
  private gateGeo = new RoundedBoxGeometry(0.9, WALL_H * 0.92, 0.9, 2, 0.05).translate(0, (WALL_H * 0.92) / 2, 0);
  private gateMats = GATE_COLORS.map((c) => new THREE.MeshStandardMaterial({ map: woodTexture('#' + c.toString(16).padStart(6, '0'), '#' + new THREE.Color(c).multiplyScalar(0.55).getHexString()), roughness: 0.55, emissive: c, emissiveIntensity: 0.12 }));
  private gates = new Map<number, { mesh: THREE.Mesh; color: number; up: number; target: number; wait: boolean }>();
  private switches: { root: THREE.Group; cap: THREE.Mesh; capMat: THREE.MeshStandardMaterial; lever: THREE.Group; x: number; y: number; press: number }[] = [];
  /** Which gates stand: 0 the red ones, 1 the blue ones. */
  gatePhase = 0;

  private addGate(x: number, y: number, t: number) {
    const color = t <= Tile.RedDown ? 0 : 1;
    const m = new THREE.Mesh(this.gateGeo, this.gateMats[color]);
    m.position.set(x + 0.5, 0, y + 0.5);
    m.castShadow = m.receiveShadow = true;
    const up = gateUp(t) ? 1 : 0;
    m.scale.y = Math.max(0.02, up);
    m.visible = up > 0;
    this.levelGroup.add(m);
    this.gates.set(y * W + x, { mesh: m, color, up, target: up, wait: false });
  }

  private addSwitch(x: number, y: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const base = new THREE.Mesh(this.wallGeo, this.wallMat);
    base.position.y = WALL_H / 2;
    base.castShadow = base.receiveShadow = true;
    root.add(base);
    // a big round push button on top, in the colour of the gates that stand, and a little lever pointing at it
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.08, 24), new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.6 }));
    ring.position.y = WALL_H + 0.04;
    root.add(ring);
    const capMat = new THREE.MeshStandardMaterial({ color: GATE_COLORS[0], roughness: 0.35, emissive: GATE_COLORS[0], emissiveIntensity: 0.35 });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.14, 24), capMat);
    cap.position.y = WALL_H + 0.12;
    cap.castShadow = true;
    root.add(cap);
    const lever = new THREE.Group();
    lever.position.set(0, WALL_H + 0.05, 0);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0xf2e2c4, roughness: 0.5 }));
    stick.position.set(0.36, 0.14, 0);
    stick.rotation.z = -0.5;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), capMat);
    knob.position.set(0.44, 0.29, 0);
    lever.add(stick, knob);
    root.add(lever);
    this.levelGroup.add(root);
    this.switches.push({ root, cap, capMat, lever, x, y, press: 0 });
  }

  private paintSwitch(sw: { capMat: THREE.MeshStandardMaterial; lever: THREE.Group }) {
    const c = GATE_COLORS[this.gatePhase];
    sw.capMat.color.setHex(c);
    sw.capMat.emissive.setHex(c);
    sw.lever.rotation.y = this.gatePhase ? Math.PI : 0;
  }

  /** A shell hit a switch: every button flips colour and clicks down, the gates that should rise get ready. */
  flipSwitches(cx: number, cy: number, phase: number) {
    this.gatePhase = phase ? 1 : 0;
    for (const sw of this.switches) {
      this.paintSwitch(sw);
      sw.press = 1;
      if (sw.x === cx && sw.y === cy) {
        for (let i = 0; i < 14; i++) {
          const a = Math.random() * Math.PI * 2;
          this.glow.emit({ x: cx + 0.5, y: WALL_H + 0.2, z: cy + 0.5, vx: Math.cos(a) * 2.2, vy: 1 + Math.random() * 1.5, vz: Math.sin(a) * 2.2, life: 0.45, s0: 0.12, s1: 0.02, c0: GATE_COLORS[this.gatePhase], c1: 0xffffff, grav: 4, drag: 1.5 });
        }
      }
    }
    for (const gt of this.gates.values()) gt.wait = gt.color === this.gatePhase && gt.target === 0;
    for (const lf of this.lifts.values()) lf.wait = lf.color === this.gatePhase && lf.target === 0;
  }

  /** A gate rises or sinks (its new tile from the room). */
  setGate(cx: number, cy: number, tile: number) {
    const lf = this.lifts.get(cy * W + cx);
    if (lf) { lf.target = gateUp(tile) ? 1 : 0; lf.wait = false; return; }
    const gt = this.gates.get(cy * W + cx);
    if (!gt) return;
    gt.target = gateUp(tile) ? 1 : 0;
    gt.wait = false;
    gt.mesh.visible = true;
    if (gt.target) {
      for (let i = 0; i < 8; i++) {
        const a = Math.random() * Math.PI * 2;
        this.smoke.emit({ x: cx + 0.5 + Math.cos(a) * 0.45, y: 0.08, z: cy + 0.5 + Math.sin(a) * 0.45, vx: Math.cos(a) * 1.1, vy: 0.3 + Math.random() * 0.3, vz: Math.sin(a) * 1.1, life: 0.5, s0: 0.1, s1: 0.26, c0: 0xd9b48a, c1: 0xefdcb8, drag: 3 });
      }
    }
  }

  /** Is there a standing gate in this cell? (for the demo's camera work) */
  gateStanding(cx: number, cy: number) { return (this.gates.get(cy * W + cx)?.target ?? 0) > 0; }

  // -------------------------------------------------------------- « Les ponts-levis » (iteration 48)
  private chainGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 5).translate(0, 0.5, 0);
  private chainMat = new THREE.MeshStandardMaterial({ color: 0x55504a, roughness: 0.4, metalness: 0.7 });
  private liftPostGeo = new THREE.BoxGeometry(0.11, 0.62, 0.11).translate(0, 0.31, 0);
  private lifts = new Map<number, { root: THREE.Group; pivot: THREE.Group; chains: THREE.Mesh[]; d: number; color: number; up: number; target: number; wait: boolean }>();

  /**
   * A drawbridge over a pit: planks in the colour of its switches, hinged on the side of the board, two posts and two
   * chains that haul its far end up (raised: the pit stops the tanks, shells fly over) or let it down (a bridge).
   */
  private addDrawbridge(tiles: number[], x: number, y: number, t: number) {
    const cell = y * W + x;
    const axis = bridgeAxis(tiles, cell);
    const color = gateColor(t);
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    if (axis === 0) root.rotation.y = Math.PI / 2; // as addBridge: built running along local z
    const along = (k: number) => {
      // local +z is grid +y when the way runs up-down; turned by +90° about y, local +z becomes grid +x
      const nx = axis === 1 ? x : x + k, ny = axis === 1 ? y + k : y;
      return nx >= 0 && ny >= 0 && nx < W && ny < H ? tiles[ny * W + nx] : Tile.Wall;
    };
    // the hinge sits where the bridge meets the board (or on the -z end when both ends do)
    const d = isPit(along(-1)) && !isPit(along(1)) ? 1 : -1;
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.03, d * 0.5);
    for (let k = 0; k < 5; k++) {
      const p = new THREE.Mesh(this.plankGeo, k % 2 ? this.gateMats[color] : this.plankMats[(x + y) % 2]);
      p.position.set(0, 0.015, -d * (0.1 + k * 0.2));
      p.castShadow = p.receiveShadow = true;
      pivot.add(p);
    }
    for (const sx of [-0.3, 0.3]) {
      const r = new THREE.Mesh(this.railGeo, this.gateMats[color]);
      r.position.set(sx, -0.015, -d * 0.5);
      pivot.add(r);
    }
    root.add(pivot);
    const chains: THREE.Mesh[] = [];
    for (const sx of [-0.44, 0.44]) {
      const post = new THREE.Mesh(this.liftPostGeo, this.plankMats[1]);
      post.position.set(sx, 0, d * 0.47);
      post.castShadow = true;
      root.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), this.gateMats[color]);
      cap.position.set(sx, 0.66, d * 0.47);
      root.add(cap);
      const ch = new THREE.Mesh(this.chainGeo, this.chainMat);
      root.add(ch);
      chains.push(ch);
    }
    this.levelGroup.add(root);
    const up = gateUp(t) ? 1 : 0;
    const lf = { root, pivot, chains, d, color, up, target: up, wait: false };
    this.lifts.set(cell, lf);
    this.poseDrawbridge(lf, up);
  }

  private poseDrawbridge(lf: { pivot: THREE.Group; chains: THREE.Mesh[]; d: number }, k: number) {
    const a = k * 1.2; // raised: about 70°
    lf.pivot.rotation.x = lf.d * a;
    // the far end of the deck, in the bridge's own space: the pivot turned about x
    const L = 0.95, ty = 0.03 + L * Math.sin(a), tz = lf.d * 0.5 - lf.d * L * Math.cos(a);
    const v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    lf.chains.forEach((ch, i) => {
      const sx = i ? 0.44 : -0.44;
      const from = new THREE.Vector3(sx, 0.64, lf.d * 0.47), to = new THREE.Vector3(sx * 0.75, ty, tz);
      v.subVectors(to, from);
      ch.position.copy(from);
      ch.scale.set(1, v.length(), 1);
      ch.quaternion.setFromUnitVectors(up, v.normalize());
    });
  }

  private animateGates(dt: number) {
    for (const lf of this.lifts.values()) {
      if (lf.up === lf.target && !lf.wait) continue;
      const sp = lf.target ? 2.2 : 3;
      lf.up = lf.target ? Math.min(1, lf.up + dt * sp) : Math.max(0, lf.up - dt * sp);
      // lowering: it drops faster at the end and bounces once on the far bank; waiting for a tank to move off: it tugs at its chains
      const k = !lf.target && lf.up < 0.25 ? lf.up * lf.up * 4 * 0.25 + Math.abs(Math.sin(lf.up * 25)) * 0.03 : lf.up;
      this.poseDrawbridge(lf, lf.wait ? 0.05 + Math.abs(Math.sin(this.time * 20)) * 0.05 : k);
    }
    for (const gt of this.gates.values()) {
      if (gt.up !== gt.target) {
        const sp = gt.target ? 4.2 : 6;
        gt.up = gt.target ? Math.min(1, gt.up + dt * sp) : Math.max(0, gt.up - dt * sp);
      }
      // rising: a little overshoot like a toy block snapping up; waiting for a tank to move off: it trembles in its slot
      const k = gt.target && gt.up < 1 ? 1 - (1 - gt.up) ** 3 + Math.sin(gt.up * Math.PI) * 0.1 : gt.up;
      const shiver = gt.wait ? 0.06 + Math.sin(this.time * 38 + gt.mesh.position.x * 3) * 0.04 : 0;
      gt.mesh.scale.y = Math.max(0.02, k + shiver);
      gt.mesh.visible = gt.up > 0.01 || gt.wait;
    }
    for (const sw of this.switches) {
      if (sw.press <= 0) continue;
      sw.press = Math.max(0, sw.press - dt * 3.5);
      const d = Math.sin(sw.press * Math.PI);
      sw.cap.position.y = WALL_H + 0.12 - d * 0.09;
      sw.capMat.emissiveIntensity = 0.35 + d * 0.9;
    }
  }

  // ---------------------------------------------------------------- « Le Castor » (iteration 83)

  /** The cork blocks being gnawed (by cell), with the block's own size to come back to if the Castor stops. */
  private gnaws = new Map<number, { by: number; t: number; sx: number; sz: number }>();
  /** The Castors at work (their teeth chomp). */
  private gnawers = new Set<number>();

  /** A Castor sinks its teeth into the cork block (cx, cy). */
  gnawStart(cx: number, cy: number, by: number) {
    const key = cy * W + cx;
    const m = this.blocks.get(key);
    if (!m) return;
    const old = this.gnaws.get(key);
    this.gnaws.set(key, { by, t: 0, sx: old?.sx ?? m.scale.x, sz: old?.sz ?? m.scale.z });
    this.gnawers.add(by);
  }

  /** It stops (done: the block is gone, eaten: a last spray of shavings). */
  gnawStop(cx: number, cy: number, by: number, done: boolean) {
    const key = cy * W + cx;
    const g = this.gnaws.get(key);
    this.gnawers.delete(by);
    if (!g) return;
    this.gnaws.delete(key);
    const m = this.blocks.get(key);
    if (m) { m.scale.x = g.sx; m.scale.z = g.sz; m.position.x = cx + 0.5; m.position.z = cy + 0.5; }
    if (done) this.shavings(cx + 0.5, cy + 0.5, 0, 0, 26);
  }

  /** Curls of pale cork flying off a block (toward the gnawing teeth when dx, dy are given). */
  private shavings(x: number, z: number, dx: number, dz: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.6;
      this.debris.emit({
        x: x + dx * 0.5 + (Math.random() - 0.5) * 0.3, y: 0.25 + Math.random() * 0.35, z: z + dz * 0.5 + (Math.random() - 0.5) * 0.3,
        vx: Math.cos(a) * sp + dx * 1.2, vy: 1.2 + Math.random() * 2.2, vz: Math.sin(a) * sp + dz * 1.2,
        life: 0.6 + Math.random() * 0.5, s0: 0.035 + Math.random() * 0.04, s1: 0.015, c0: SHAVING, c1: 0xc98f55, grav: 9, drag: 0.8,
      });
    }
  }

  /** The gnawed blocks shiver and narrow, shedding shavings on the Castor's side. */
  private animateGnaws(dt: number) {
    for (const [key, g] of this.gnaws) {
      g.t += dt;
      const m = this.blocks.get(key);
      const cx = key % W, cy = Math.floor(key / W);
      if (!m || g.t > BEAVER_GNAW + 1.5) { this.gnaws.delete(key); this.gnawers.delete(g.by); if (m) { m.scale.x = g.sx; m.scale.z = g.sz; m.position.x = cx + 0.5; m.position.z = cy + 0.5; } continue; }
      const u = Math.min(1, g.t / BEAVER_GNAW);
      const tv = this.tanks.get(g.by);
      let dx = 0, dz = 0;
      if (tv) {
        dx = tv.root.position.x - (cx + 0.5); dz = tv.root.position.z - (cy + 0.5);
        const d = Math.hypot(dx, dz) || 1;
        dx /= d; dz /= d;
      }
      // it narrows from the Castor's side: the side it bites
      const bite = 1 - u * 0.45;
      m.scale.x = g.sx * (Math.abs(dx) > 0.5 ? bite : 1 - u * 0.12);
      m.scale.z = g.sz * (Math.abs(dz) > 0.5 ? bite : 1 - u * 0.12);
      const shake = Math.sin(this.time * 47 + key) * 0.025 * (0.4 + u);
      m.position.x = cx + 0.5 - dx * (1 - bite) * 0.5 + shake;
      m.position.z = cy + 0.5 - dz * (1 - bite) * 0.5 - shake * 0.6;
      if (Math.random() < dt * 22) this.shavings(cx + 0.5, cy + 0.5, dx, dz, 1);
    }
  }

  /** The Maçon lays a cork block (iteration 12): it pops out of the floor with a puff of sawdust. */
  addBlock(cx: number, cy: number, by?: number) {
    const key = cy * W + cx;
    if (this.blocks.has(key)) return;
    const m = new THREE.Mesh(this.wallGeo, this.corkMat);
    m.position.set(cx + 0.5, 0, cy + 0.5);
    m.scale.set(0.96, 0.01, 0.96);
    m.castShadow = m.receiveShadow = true;
    this.levelGroup.add(m);
    this.blocks.set(key, m);
    this.rising.push({ mesh: m, t: 0 });
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2;
      this.smoke.emit({ x: cx + 0.5 + Math.cos(a) * 0.45, y: 0.1, z: cy + 0.5 + Math.sin(a) * 0.45, vx: Math.cos(a) * 1.4, vy: 0.4 + Math.random() * 0.4, vz: Math.sin(a) * 1.4, life: 0.7, s0: 0.12, s1: 0.32, c0: 0xd9b48a, c1: 0xefdcb8, drag: 3 });
      this.debris.emit({ x: cx + 0.5, y: 0.3, z: cy + 0.5, vx: Math.cos(a) * (0.8 + Math.random()), vy: 2 + Math.random() * 2, vz: Math.sin(a) * (0.8 + Math.random()), life: 0.8, s0: 0.05, s1: 0.02, c0: 0xc98f55, c1: 0x8a5a2b, grav: 9, drag: 0.5 });
    }
    const v = by !== undefined ? this.tanks.get(by) : undefined;
    if (v?.crane) v.crane.userData.swing = 1;
  }

  private animateRising(dt: number) {
    for (let i = this.rising.length - 1; i >= 0; i--) {
      const r = this.rising[i];
      r.t += dt;
      const u = Math.min(1, r.t / 0.32);
      // a little overshoot, like a toy block snapping in place
      const k = u < 1 ? 1 - (1 - u) ** 3 + Math.sin(u * Math.PI) * 0.12 : 1;
      r.mesh.scale.y = Math.max(0.01, 0.92 * k);
      r.mesh.position.y = (WALL_H * r.mesh.scale.y) / 2;
      if (u >= 1) this.rising.splice(i, 1);
    }
    for (const v of this.tanks.values()) {
      if (v.key) v.key.rotation.x += dt * 3.2; // the rival's wind-up key turns
      if (v.shears) { // « Le Jardinier » (iteration 86): wide open on a hedge, then clic clac; a lazy snip now and then otherwise
        const sn = this.snips.get(v.info.id);
        let open: number;
        if (sn) {
          sn.t += dt;
          open = sn.t < SHEAR_TIME ? Math.min(1, sn.t / 0.25) * 0.75 : sn.t < SHEAR_TIME + 0.3 ? Math.abs(Math.sin((sn.t - SHEAR_TIME) * Math.PI * 6.6)) * 0.5 : 0.08;
          if (sn.t > SHEAR_TIME + 0.6) this.snips.delete(v.info.id);
        } else {
          const ph = (this.time * 0.7 + v.info.id * 0.37) % 3;
          open = 0.1 + (ph < 0.4 ? Math.sin((ph / 0.4) * Math.PI) * 0.3 : 0);
        }
        for (const b of v.shears) b.rotation.y = (b.userData.side as number) * open;
        if (v.shrub) v.shrub.rotation.z = Math.sin(this.time * 3.1 + v.info.id) * 0.12;
      }
      if (v.teeth) { // « Le Castor » (iteration 83): chomp chomp while it gnaws, a lazy wag of the tail otherwise
        const busy = this.gnawers.has(v.info.id);
        v.teeth.scale.y = busy ? 0.65 + Math.abs(Math.sin(this.time * 20)) * 0.4 : 1;
        v.teeth.rotation.z = busy ? Math.sin(this.time * 20) * 0.25 : 0;
        if (v.tail) {
          v.tail.rotation.y = Math.sin(this.time * (busy ? 9 : 2.6) + v.info.id) * (busy ? 0.35 : 0.22);
          v.tail.rotation.z = busy ? Math.max(0, Math.sin(this.time * 7)) * 0.45 : 0;
        }
      }
      const sk = v.sack;
      if (sk) {
        // it wobbles as it drives, and gulps (a quick swell) each time it steals a crate
        const g = (sk.userData.gulp as number | undefined) ?? 0;
        const full = 1 + Math.min(3, (sk.userData.loot as number | undefined) ?? 0) * 0.12;
        const s0 = full + Math.sin(g * Math.PI) * 0.45;
        sk.scale.set(s0, s0 * (1 + Math.sin(this.time * 9 + v.info.id) * 0.04), s0);
        if (g > 0) sk.userData.gulp = Math.max(0, g - dt * 2.2);
      }
      const c = v.crane;
      if (!c) continue;
      const sw = (c.userData.swing as number | undefined) ?? 0;
      c.rotation.y = Math.sin(this.time * 1.3 + v.info.id) * 0.25 + Math.sin(sw * Math.PI * 3) * sw * 0.9;
      const hook = c.getObjectByName('hook');
      if (hook) hook.visible = sw < 0.4; // the block leaves the hook, a new one comes back
      if (sw > 0) c.userData.swing = Math.max(0, sw - dt * 1.4);
    }
  }

  // ---------------------------------------------------------------- « Les miroirs » (iteration 57)

  /** The angle (about the vertical) of a mirror's pane: '/' runs from the bottom left to the top right of its cell. */
  private static mirrorAngle(tile: number) {
    return mirrorOf(tile) > 0 ? Math.PI / 4 : -Math.PI / 4;
  }

  private addMirror(x: number, y: number, tile: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const part = (g: THREE.BufferGeometry, m: THREE.Material, py: number, parent: THREE.Object3D, px = 0) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(px, py, 0);
      o.castShadow = true;
      o.receiveShadow = true;
      parent.add(o);
      return o;
    };
    part(mirrorGeo.plinth, mirrorPlinthMat, 0.05, root);
    part(mirrorGeo.pivot, mirrorBrassMat, 0.15, root);
    const pane = new THREE.Group();
    pane.rotation.y = Renderer.mirrorAngle(tile);
    root.add(pane);
    const glass = new THREE.MeshStandardMaterial({ color: 0xd9eef8, roughness: 0.12, metalness: 0.35, emissive: 0x9fd8f0, emissiveIntensity: 0.18 });
    part(mirrorGeo.frame, mirrorWoodMat, 0.48, pane);
    part(mirrorGeo.glass, glass, 0.48, pane).castShadow = false;
    for (const sx of [-0.32, -0.18]) {
      const sh = part(mirrorGeo.shine, mirrorShineMat, 0.48, pane, sx);
      sh.rotation.z = 0.5;
      sh.castShadow = false;
    }
    for (const sx of [-0.67, 0.67]) part(mirrorGeo.knob, mirrorBrassMat, 0.79, pane, sx);
    this.levelGroup.add(root);
    this.mirrors.set(y * W + x, { root, pane, glass, angle: pane.rotation.y, flash: 0 });
  }

  /** « Le Vitrier » (iteration 116): its panes on the table (cell → seconds since planted), for the pop-in and the blink at the end. */
  private panes = new Map<number, number>();

  /** « Le Vitrier » (iteration 116): a pane planted on that cell (it springs up out of the floor, with a glint). */
  plantPane(cx: number, cy: number, tile: number) {
    const i = cy * W + cx;
    const old = this.mirrors.get(i);
    if (old) { this.levelGroup.remove(old.root); old.glass.dispose(); this.mirrors.delete(i); }
    this.addMirror(cx, cy, tile);
    const mr = this.mirrors.get(i)!;
    mr.root.scale.set(1, 0.05, 1);
    mr.flash = 1;
    this.panes.set(i, 0);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      this.smoke.emit({ x: cx + 0.5 + Math.cos(a) * 0.3, y: 0.1, z: cy + 0.5 + Math.sin(a) * 0.3, vx: Math.cos(a) * 0.8, vy: 0.4, vz: Math.sin(a) * 0.8, life: 0.45, s0: 0.08, s1: 0.18, c0: 0xeaf6fb, c1: 0xbfe2f2, drag: 2 });
    }
  }

  /** « Le Vitrier » (iteration 116): a pane falls apart (broken: its Vitrier is out, a shower of glass; or its time is out, a few shards). */
  breakPane(cx: number, cy: number, broken: boolean) {
    const i = cy * W + cx;
    const mr = this.mirrors.get(i);
    this.panes.delete(i);
    if (!mr) return;
    this.levelGroup.remove(mr.root);
    mr.glass.dispose();
    this.mirrors.delete(i);
    const n = broken ? 22 : 10;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, sp = (broken ? 1.5 : 0.7) + Math.random() * 2;
      this.debris.emit({ x: cx + 0.5, y: 0.3 + Math.random() * 0.4, z: cy + 0.5, vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.7 + Math.random() * 0.5, s0: 0.05 + Math.random() * 0.04, s1: 0.02, c0: Math.random() < 0.7 ? 0xdff3fb : 0xffffff, c1: 0x9fd8f0, grav: 8, drag: 1.2 });
    }
    if (broken) this.shake = Math.max(this.shake, 0.05);
  }

  /** « Le Vitrier » (iteration 116): its panes spring up, then blink before they fall apart. */
  private animatePanes(dt: number) {
    for (const [i, age0] of this.panes) {
      const mr = this.mirrors.get(i);
      if (!mr) { this.panes.delete(i); continue; }
      const age = age0 + dt;
      this.panes.set(i, age);
      const k = Math.min(1, age / 0.22);
      mr.root.scale.set(1, 0.05 + 0.95 * (1 - (1 - k) * (1 - k)), 1);
      mr.root.visible = age < PANE_LIFE - PANE_BLINK || Math.floor(age * 8) % 2 === 0;
    }
  }

  /** A flip of the switches: that mirror turns a quarter turn on its pivot (always the same way round). */
  turnMirror(cx: number, cy: number, tile: number) {
    const mr = this.mirrors.get(cy * W + cx);
    if (!mr) return;
    const want = Renderer.mirrorAngle(tile);
    let d = want - mr.angle;
    d = ((d % Math.PI) + Math.PI) % Math.PI; // the pane looks the same both ways round: a quarter turn forward
    mr.angle += d || Math.PI / 2;
    mr.flash = Math.max(mr.flash, 0.5);
    this.snowPuffLike(cx + 0.5, cy + 0.5);
  }

  /** A shell turned on the glass at (x, y): a burst of light, and the pane flashes. */
  glint(x: number, y: number, cx: number, cy: number) {
    const mr = this.mirrors.get(cy * W + cx);
    if (mr) mr.flash = 1;
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2, v = 1.2 + Math.random() * 2.4;
      this.glow.emit({ x, y: 0.45 + (Math.random() - 0.5) * 0.2, z: y, vx: Math.cos(a) * v, vy: Math.random() * 1.6, vz: Math.sin(a) * v, life: 0.25 + Math.random() * 0.2, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: 0x8fd8ff, grav: 2 });
    }
    this.glow.emit({ x, y: 0.45, z: y, life: 0.22, s0: 0.5, s1: 0.05, c0: 0xffffff, c1: 0xbfeaff });
  }

  /** « Le Grand Moulin » (iteration 65): the angle of its first sail, from the snapshots (undefined: none on the table). */
  private grandAngle: number | undefined;

  /** Its giant sails ride on it, turn to the simulation's angle, creak and shake before « la moisson », shudder when they bat a shell. */
  private tankGrandMill(v: TankView, t: RTank, dt: number) {
    const s = v.bigSails!;
    s.visible = t.alive && this.grandAngle !== undefined;
    if (!s.visible) return;
    const charging = !!((t.fx ?? 0) & FLAG_CHARGING);
    v.bigKick = Math.max(0, (v.bigKick ?? 0) - dt * 4);
    const shake = charging ? 0.05 + Math.sin(this.time * 40) * 0.03 : 0;
    s.position.set(t.x, GRAND_SAIL_Y + v.bigKick * 0.04 + (charging ? Math.abs(Math.sin(this.time * 30)) * 0.03 : 0), t.y);
    s.rotation.set(Math.sin(v.bigKick * 40) * v.bigKick * 0.05 + shake * 0.4, -this.grandAngle!, shake * 0.3);
    if (charging && Math.random() < 20 * dt) {
      // a puff of flour off a sail tip
      const a = this.grandAngle! + Math.floor(Math.random() * 4) * (Math.PI / 2);
      this.smoke.emit({ x: t.x + Math.cos(a) * (GRAND_MILL_R - 0.3), y: GRAND_SAIL_Y, z: t.y + Math.sin(a) * (GRAND_MILL_R - 0.3), vx: 0, vy: 0.4, vz: 0, life: 0.6, s0: 0.1, s1: 0.3, c0: 0xffffff, c1: 0xf2ead8, drag: 2 });
    }
  }

  /**
   * « Le Chalutier » (iteration 75): its trawl follows it like a rope (the same rule as the simulation's, from the drawn
   * positions), the warps run from its gantry down to the mouth of the net, the bag ripples; its funnel smokes, harder
   * while its horn sounds.
   */
  private tankTrawler(v: TankView, t: RTank, dt: number, visible: boolean) {
    const tw = v.trawl!;
    const [sx, sy] = trawlStern(t.x, t.y, t.body, v.scale * TANK_R);
    if (!tw.set) { [tw.tx, tw.ty] = trawlTail(sx, sy, sx - Math.cos(t.body), sy - Math.sin(t.body), t.body, W, H); tw.set = true; }
    [tw.tx, tw.ty] = trawlTail(sx, sy, tw.tx, tw.ty, t.body, W, H);
    tw.group.visible = visible;
    if (!visible) return;
    const a = Math.atan2(tw.ty - sy, tw.tx - sx);
    const mx = sx + (tw.tx - sx) * TRAWL_MOUTH, my = sy + (tw.ty - sy) * TRAWL_MOUTH;
    tw.bag.position.set(mx, 0, my);
    tw.bag.rotation.set(0, -a, Math.sin(this.time * 3 + t.id) * 0.03);
    const wob = 1 + Math.sin(this.time * 4.2 + t.id) * 0.04;
    tw.bag.scale.set(1, wob, 1 / wob);
    // the warps: from the two ends of the gantry down to the two ends of the mouth
    const k = v.scale, cb = Math.cos(t.body), sb = Math.sin(t.body), ca = Math.cos(a), sa = Math.sin(a);
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      tmpA.set(t.x - cb * 0.5 * k - sb * side * 0.2 * k, 0.64 * k, t.y - sb * 0.5 * k + cb * side * 0.2 * k);
      const end = new THREE.Vector3(mx - sa * side * 0.4, 0.14, my + ca * side * 0.4);
      stretch(tw.warps[i], tmpA, end);
    }
    const charging = !!((t.fx ?? 0) & FLAG_CHARGING);
    tw.puff -= dt;
    if (tw.puff <= 0 && v.funnel) {
      tw.puff = charging ? 0.07 : 0.45 + Math.random() * 0.3;
      v.funnel.getWorldPosition(tmpA);
      this.smoke.emit({ x: tmpA.x, y: tmpA.y + 0.15, z: tmpA.z, vx: (Math.random() - 0.5) * 0.2, vy: charging ? 1.2 : 0.6, vz: (Math.random() - 0.5) * 0.2, life: charging ? 0.9 : 1.2, s0: 0.08, s1: charging ? 0.32 : 0.22, c0: charging ? 0xffffff : 0xd8d8d8, c1: 0x8a8a8a, drag: 1.5 });
    }
    if (v.funnel) v.funnel.scale.y = charging ? 1 + Math.abs(Math.sin(this.time * 22)) * 0.18 : 1;
  }

  /** « Le Chalutier » (iteration 75) sounds its horn: a ring of sound round it, its funnel puffs hard. */
  horn(id: number) {
    const v = this.tanks.get(id);
    if (!v || !v.funnel || !v.root.visible) return;
    v.funnel.getWorldPosition(tmpA);
    for (let i = 0; i < 8; i++) this.smoke.emit({ x: tmpA.x, y: tmpA.y + 0.15, z: tmpA.z, vx: (Math.random() - 0.5) * 0.6, vy: 1.4 + Math.random(), vz: (Math.random() - 0.5) * 0.6, life: 1.1, s0: 0.12, s1: 0.4, c0: 0xffffff, c1: 0x9a9a9a, drag: 1.4 });
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(v.root.position.x, 0.08, v.root.position.z);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.7, size: 2.6 });
  }

  /** « Le Chalutier » (iteration 75) goes down: a great splash of spray, its floats and bits of net fly off. */
  trawlerFall(x: number, y: number) {
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.8;
      const kind = i % 5;
      this.debris.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.8 + Math.random() * 0.6, s0: kind === 0 ? 0.1 : 0.06, s1: 0.03, c0: kind === 0 ? FLOAT_COLOR : kind === 1 ? NET_COLOR : kind === 2 ? WHEELHOUSE_COLOR : 0xbfe6f2, c1: kind === 0 ? 0xc0451c : 0x7fb8cc, grav: 7, drag: 0.5 });
    }
    for (let i = 0; i < 10; i++) this.smoke.emit({ x: x + (Math.random() - 0.5), y: 0.3, z: y + (Math.random() - 0.5), vx: 0, vy: 0.8, vz: 0, life: 1.2, s0: 0.2, s1: 0.6, c0: 0xffffff, c1: 0xbfe6f2, drag: 2 });
  }

  // ---------------------------------------------------------------- « Le Chasse-neige » (iteration 84)

  /**
   * The beacon turns (faster when it is about to charge, and while it charges); revving (FLAG_CHARGING), its hull shakes,
   * its blade drops and its lane shows on the floor in orange chevrons running toward the end; charging (FLAG_PLOW),
   * snow and sparks fly off both ends of the blade; dazed (FLAG_DAZED), little stars circle over its cab.
   */
  private tankPlow(v: TankView, t: RTank, dt: number, visible: boolean) {
    const fx = t.fx ?? 0, rev = t.alive && !!(fx & FLAG_CHARGING), go = t.alive && !!(fx & FLAG_PLOW), daze = t.alive && !!(fx & FLAG_DAZED);
    if (v.beacon) {
      v.beacon.rotation.y += dt * (rev || go ? 16 : daze ? 1.5 : 5);
      const glass = v.beacon.children[1] as THREE.Mesh;
      (glass.material as THREE.MeshStandardMaterial).emissiveIntensity = t.alive ? 0.45 + (rev || go ? 0.55 + Math.sin(this.time * 30) * 0.4 : Math.sin(this.time * 9) * 0.25) : 0;
    }
    if (v.blade) v.blade.position.y += ((rev || go ? 0.13 : 0.2) - v.blade.position.y) * Math.min(1, dt * 10);
    v.hull.position.x = rev ? Math.sin(this.time * 70) * 0.012 : 0;
    v.hull.position.z = rev ? Math.cos(this.time * 53) * 0.012 : 0;
    if (v.lane) {
      v.laneA = Math.max(0, Math.min(1, (v.laneA ?? 0) + dt * (rev ? 5 : -4)));
      const a = v.laneA;
      v.lane.visible = a > 0.01 && visible;
      if (v.lane.visible) {
        if (rev) {
          const len = Math.max(0.5, plowLane(this.beamTiles, t.x, t.y, tankRadius('plow'), t.body));
          const L = len / v.scale;
          v.lane.scale.set(L, 1, 1.02);
          v.lane.position.x = L / 2 + 0.1;
          const tex = (v.lane.material as THREE.MeshBasicMaterial).map!;
          tex.repeat.x = len;
          tex.offset.x = -this.time * 2.2;
        }
        (v.lane.material as THREE.MeshBasicMaterial).opacity = a * (0.65 + Math.sin(this.time * 14) * 0.2);
      }
    }
    if (v.dazed) {
      v.dazed.visible = daze && visible;
      if (daze) { v.dazed.rotation.y += dt * 4.5; v.dazed.position.y = 0.95 + Math.sin(this.time * 6) * 0.04; }
    }
    if (!visible || !t.alive) return;
    const c = Math.cos(t.body), s = Math.sin(t.body), R = tankRadius('plow');
    if (rev && Math.random() < 26 * dt) {
      // black puffs from the exhaust as it revs
      const ex = t.x - c * 0.33 * v.scale - s * 0.21 * v.scale, ez = t.y - s * 0.33 * v.scale + c * 0.21 * v.scale;
      this.smoke.emit({ x: ex, y: 0.55 * v.scale, z: ez, vx: (Math.random() - 0.5) * 0.3, vy: 1.3, vz: (Math.random() - 0.5) * 0.3, life: 0.6, s0: 0.07, s1: 0.28, c0: 0x3a3a3a, c1: 0x9a9a9a, drag: 1.5 });
    }
    if (go) {
      // snow thrown off both ends of the blade, a spray of white, and the odd spark where it scrapes the floor
      for (let k = 0; k < 4; k++) {
        const side = k % 2 ? 1 : -1;
        const bx = t.x + c * (R + 0.15) - s * side * R * 0.85, bz = t.y + s * (R + 0.15) + c * side * R * 0.85;
        const sp = 2 + Math.random() * 2.5;
        this.debris.emit({ x: bx, y: 0.25, z: bz, vx: -s * side * sp + c * 2.5, vy: 1.6 + Math.random() * 2, vz: c * side * sp + s * 2.5, life: 0.45 + Math.random() * 0.3, s0: 0.05 + Math.random() * 0.05, s1: 0.02, c0: 0xffffff, c1: 0xdbe9f5, grav: 8, drag: 0.6 });
      }
      if (Math.random() < 0.5) this.smoke.emit({ x: t.x - c * R, y: 0.15, z: t.y - s * R, vx: 0, vy: 0.3, vz: 0, life: 0.8, s0: 0.2, s1: 0.5, c0: 0xffffff, c1: 0xeef4f8, drag: 2 });
      if (Math.random() < 0.3) this.glow.emit({ x: t.x + c * (R + 0.1), y: 0.08, z: t.y + s * (R + 0.1), vx: (Math.random() - 0.5) * 2, vy: 1, vz: (Math.random() - 0.5) * 2, life: 0.25, s0: 0.05, s1: 0.01, c0: 0xffe080, c1: 0xff8a20 });
    }
  }

  /** It slams into a wall (dazed: a burst of snow, chips of paint and sparks against the wall), or brakes (a spray of snow). */
  plowCrash(x: number, y: number, ang: number, wall: boolean) {
    const R = tankRadius('plow');
    const fx = x + Math.cos(ang) * (R + 0.2), fz = y + Math.sin(ang) * (R + 0.2);
    const n = wall ? 40 : 16;
    for (let i = 0; i < n; i++) {
      const a = ang + Math.PI + (Math.random() - 0.5) * 2.6, sp = 1 + Math.random() * (wall ? 3 : 1.8);
      this.debris.emit({ x: fx, y: 0.3, z: fz, vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.6 + Math.random() * 0.5, s0: 0.05 + Math.random() * 0.06, s1: 0.02, c0: i % 6 === 0 ? PLOW_YELLOW : 0xffffff, c1: 0xcfe0ee, grav: 8, drag: 0.5 });
    }
    if (wall) for (let i = 0; i < 14; i++) this.glow.emit({ x: fx, y: 0.35, z: fz, vx: (Math.random() - 0.5) * 4, vy: 1 + Math.random() * 2, vz: (Math.random() - 0.5) * 4, life: 0.35, s0: 0.07, s1: 0.01, c0: 0xffe080, c1: 0xff8a20 });
    for (let i = 0; i < (wall ? 8 : 4); i++) this.smoke.emit({ x: fx + (Math.random() - 0.5) * 0.8, y: 0.25, z: fz + (Math.random() - 0.5) * 0.8, vx: 0, vy: 0.6, vz: 0, life: 1, s0: 0.2, s1: 0.6, c0: 0xffffff, c1: 0xe6eef4, drag: 2 });
  }

  /** The Chasse-neige falls: its blade and cab fly apart in yellow and black pieces, in a cloud of snow. */
  plowFall(x: number, y: number) {
    for (let i = 0; i < 44; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.8;
      const k = i % 4;
      this.debris.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.8 + Math.random() * 0.6, s0: k === 3 ? 0.1 : 0.06, s1: 0.03, c0: k === 0 ? PLOW_YELLOW : k === 1 ? PLOW_BLACK : k === 2 ? PLOW_BEACON : 0xffffff, c1: 0xbfd2e0, grav: 7, drag: 0.5 });
    }
    for (let i = 0; i < 10; i++) this.smoke.emit({ x: x + (Math.random() - 0.5), y: 0.3, z: y + (Math.random() - 0.5), vx: 0, vy: 0.8, vz: 0, life: 1.2, s0: 0.2, s1: 0.6, c0: 0xffffff, c1: 0xe6eef4, drag: 2 });
  }

  /** « Le Grand Lanceur » (iteration 92) falls: its tops scatter in a burst of fuchsia, gold and painted splinters. */
  spinnerFall(x: number, y: number) {
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.2 + Math.random() * 2.6;
      this.debris.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.8 + Math.random() * 0.6, s0: 0.06 + Math.random() * 0.04, s1: 0.03, c0: TOP_COLORS[i % TOP_COLORS.length], c1: i % 2 ? SPIN_FUCHSIA : SPIN_GOLD, grav: 7, drag: 0.5 });
    }
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      this.glow.emit({ x, y: 0.35, z: y, vx: Math.cos(a) * 3, vy: 0.6, vz: Math.sin(a) * 3, life: 0.5, s0: 0.1, s1: 0.02, c0: 0xffffff, c1: SPIN_GOLD, drag: 2.5, grav: 1 });
    }
  }

  /** « Le Grand Moulin » (iteration 65) falls: its sails fly apart in splinters and a great cloud of flour bursts out. */
  millFall(x: number, y: number) {
    this.flourBurst(x, y, false);
    this.flourBurst(x + 0.6, y - 0.4, true);
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() * GRAND_MILL_R, sp = 1 + Math.random() * 2.5;
      this.debris.emit({ x: x + Math.cos(a) * d, y: GRAND_SAIL_Y, z: y + Math.sin(a) * d, vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.9 + Math.random() * 0.5, s0: 0.07 + Math.random() * 0.05, s1: 0.03, c0: i % 3 ? 0xf2e6c6 : 0xd2483c, c1: 0x8a5d38, grav: 7, drag: 0.5 });
    }
  }

  /** A little puff of sawdust at the foot of a mirror that turns. */
  private snowPuffLike(x: number, z: number) {
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({ x: x + Math.cos(a) * 0.2, y: 0.1, z: z + Math.sin(a) * 0.2, vx: Math.cos(a) * 1.2, vy: 1 + Math.random(), vz: Math.sin(a) * 1.2, life: 0.5, s0: 0.04, s1: 0.015, c0: 0xd9b77e, c1: 0xa07040, grav: 6, drag: 0.6 });
    }
  }

  private animateMirrors(dt: number) {
    for (const mr of this.mirrors.values()) {
      const cur = mr.pane.rotation.y;
      if (Math.abs(mr.angle - cur) > 1e-3) mr.pane.rotation.y = cur + (mr.angle - cur) * Math.min(1, dt * 9);
      if (mr.flash > 0) mr.flash = Math.max(0, mr.flash - dt * 2.5);
      mr.glass.emissiveIntensity = 0.18 + mr.flash * 1.6;
    }
  }

  // ---------------------------------------------------------------- « Les haies » (iteration 85)

  private addHedge(x: number, y: number, whole: boolean) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const seed = ((x * 73856093) ^ (y * 19349663)) >>> 0;
    const parts: THREE.Mesh[] = [], tones: number[] = [];
    const add = (geo: THREE.BufferGeometry, tone: number, px: number, py: number, pz: number, sc: number) => {
      const m = new THREE.Mesh(geo, hedgeSolid[tone]);
      m.position.set(px, py, pz);
      m.scale.setScalar(sc);
      m.castShadow = m.receiveShadow = true;
      root.add(m);
      parts.push(m); tones.push(tone);
      return m;
    };
    add(hedgeGeo, seed % 2, 0, HEDGE_H / 2, 0, 1);
    // a few leafy puffs on top, each cell its own way
    for (let k = 0; k < 4; k++) {
      const h = (seed >> (k * 5)) & 31;
      const p = add(hedgePuffGeo, 1 + ((h + k) % 3), (k % 2 ? 0.22 : -0.22) + ((h % 7) - 3) * 0.02, HEDGE_H - 0.02 + (h % 5) * 0.015, (k < 2 ? -0.22 : 0.22) + ((h % 5) - 2) * 0.02, 0.85 + (h % 4) * 0.08);
      p.rotation.set(h * 0.4, h * 0.7, 0);
    }
    // the trunk peeks out under the stump
    const twig = new THREE.Mesh(this.wallGeo, hedgeTwigMat);
    twig.scale.set(0.12, 0.25, 0.12);
    twig.position.y = 0.1;
    root.add(twig);
    const h = whole ? 1 : HEDGE_STUMP;
    root.scale.y = h;
    this.levelGroup.add(root);
    this.hedges.set(y * W + x, { root, parts, tones, h, want: h, shake: 0, glass: false, seed });
  }

  /** « Les tonneaux » (iteration 118): a powder keg on its cell, each one turned its own way. */
  /** « Les tremplins » (iteration 125): the wooden hump of a ramp, flat on the floor (the tanks drive over it). */
  private addRamp(x: number, y: number) {
    const m = rampMat();
    const cap = new THREE.Mesh(rampGeo.cap, m.top);
    cap.position.set(x + 0.5, 0.004, y + 0.5);
    cap.receiveShadow = true;
    const lip = new THREE.Mesh(rampGeo.lip, m.lip);
    lip.position.y = 0.008;
    lip.receiveShadow = true;
    cap.add(lip);
    this.levelGroup.add(cap);
    this.ramps.set(y * W + x, cap);
  }
  /** The ramps of the table (their cap bounces when a shell takes off). */
  private ramps = new Map<number, THREE.Mesh>();
  /** Rings shrinking onto where a leaping shell will land. */
  private leapMarks: { mesh: THREE.Mesh; t: number; max: number }[] = [];

  /** A shell takes off from the ramp at (x, y): the hump springs, a puff of sawdust, and a ring shrinks onto (lx, ly), where it will land. */
  rampTakeoff(x: number, y: number, lx: number, ly: number) {
    const cap = this.ramps.get(Math.floor(y) * W + Math.floor(x));
    if (cap) cap.userData.kick = 1;
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 0.8;
      this.debris.emit({ x, y: 0.12, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random(), vz: Math.sin(a) * sp, life: 0.45, s0: 0.05, s1: 0.02, c0: 0xe8c48a, c1: 0xb98a52, grav: 5, drag: 1.5 });
    }
    const ring = new THREE.Mesh(geo.shock, rampMat().mark.clone());
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(lx, 0.05, ly);
    this.scene.add(ring);
    this.leapMarks.push({ mesh: ring, t: 0, max: 0.45 });
  }

  /** A leaping shell lands at (x, y): a little ring of dust. */
  rampLand(x: number, y: number) {
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2, sp = 0.9 + Math.random() * 0.4;
      this.smoke.emit({ x, y: 0.08, z: y, vx: Math.cos(a) * sp, vy: 0.25, vz: Math.sin(a) * sp, life: 0.4, s0: 0.07, s1: 0.16, c0: 0xf1e2c2, c1: 0xe3cba0, drag: 3 });
    }
  }

  // « La Balle magique » (iteration 127)
  /** A rubber ball springs at (x, y): a puff of dust, and a ring at its colour shrinking onto where it will land. */
  ballSpring(x: number, y: number, lx: number, ly: number, color: number) {
    for (let i = 0; i < 5; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.5 + Math.random() * 0.6;
      this.smoke.emit({ x, y: 0.06, z: y, vx: Math.cos(a) * sp, vy: 0.3, vz: Math.sin(a) * sp, life: 0.35, s0: 0.05, s1: 0.12, c0: 0xf1e2c2, c1: 0xe3cba0, drag: 3 });
    }
    const ring = new THREE.Mesh(balleGeo.spot, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(lx, 0.05, ly);
    ring.renderOrder = 3;
    this.scene.add(ring);
    this.leapMarks.push({ mesh: ring, t: 0, max: 0.5 });
  }

  /** A rubber ball lands (0) or pops at the end of its last roll (1). */
  ballTouch(x: number, y: number, color: number, pop: boolean) {
    const n = pop ? 9 : 5;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, sp = (pop ? 1.4 : 0.8) + Math.random() * 0.4;
      if (pop) this.glow.emit({ x, y: 0.2, z: y, vx: Math.cos(a) * sp, vy: 0.8, vz: Math.sin(a) * sp, life: 0.35, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: color });
      else this.smoke.emit({ x, y: 0.06, z: y, vx: Math.cos(a) * sp, vy: 0.2, vz: Math.sin(a) * sp, life: 0.3, s0: 0.05, s1: 0.12, c0: 0xf1e2c2, c1: 0xe3cba0, drag: 3 });
    }
  }

  /** My next ball's path, while armed with the Balle magique: dots where it rolls (and can hit), rings where it lands. */
  private ballGuideMeshes?: { dots: THREE.Mesh[]; rings: THREE.Mesh[]; mat: THREE.MeshBasicMaterial };
  private ballGuideSeen = false;
  ballGuide(segs: readonly { x0: number; y0: number; x1: number; y1: number; air?: boolean }[], color: number) {
    if (!this.ballGuideMeshes) {
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
      const mk = (g: THREE.BufferGeometry) => { const m = new THREE.Mesh(g, mat); m.rotation.x = -Math.PI / 2; m.renderOrder = 3; m.visible = false; this.scene.add(m); return m; };
      this.ballGuideMeshes = { dots: Array.from({ length: 48 }, () => mk(balleGeo.dot)), rings: Array.from({ length: 8 }, () => mk(balleGeo.spot)), mat };
    }
    const G = this.ballGuideMeshes;
    G.mat.color.setHex(color);
    G.mat.opacity = 0.42 + 0.12 * Math.sin(this.time * 5);
    let di = 0, ri = 0;
    const phase = (this.time * 1.6) % 1;
    for (const s of segs) {
      const len = Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
      if (s.air) {
        if (ri < G.rings.length) { const r = G.rings[ri++]; r.visible = true; r.position.set(s.x1, 0.05, s.y1); r.scale.setScalar(0.9 + 0.1 * Math.sin(this.time * 6 + ri)); }
        continue;
      }
      for (let d = phase * 0.3; d < len && di < G.dots.length; d += 0.3) {
        const u = d / Math.max(1e-6, len), m = G.dots[di++];
        m.visible = true;
        m.position.set(s.x0 + (s.x1 - s.x0) * u, 0.045, s.y0 + (s.y1 - s.y0) * u);
      }
    }
    for (; di < G.dots.length; di++) G.dots[di].visible = false;
    for (; ri < G.rings.length; ri++) G.rings[ri].visible = false;
    this.ballGuideSeen = true;
  }

  private animateRamps(dt: number) {
    for (const cap of this.ramps.values()) {
      const k = cap.userData.kick as number | undefined;
      if (!k) continue;
      const nk = Math.max(0, k - dt * 4);
      cap.userData.kick = nk;
      cap.scale.set(1 + Math.sin(nk * Math.PI) * 0.08, 1 + Math.sin(nk * Math.PI * 2) * 0.5, 1 + Math.sin(nk * Math.PI) * 0.08);
    }
    for (let i = this.leapMarks.length - 1; i >= 0; i--) {
      const m = this.leapMarks[i];
      m.t += dt;
      const u = m.t / m.max;
      if (u >= 1.3) { this.scene.remove(m.mesh); (m.mesh.material as THREE.Material).dispose(); this.leapMarks.splice(i, 1); continue; }
      const k = Math.max(0.25, 1.1 - Math.min(1, u) * 0.85);
      m.mesh.scale.set(k, k, k);
      (m.mesh.material as THREE.MeshBasicMaterial).opacity = 0.85 * Math.min(1, 1.3 - u);
    }
  }

  private addKeg(x: number, y: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    root.rotation.y = (((x * 73856093) ^ (y * 19349663)) >>> 0) % 628 / 100;
    const body = new THREE.Mesh(kegGeo, kegWoodMat);
    body.castShadow = body.receiveShadow = true;
    root.add(body);
    const lid = new THREE.Mesh(kegLidGeo, kegLidMat);
    lid.rotation.x = -Math.PI / 2;
    lid.position.y = KEG_H - 0.005;
    root.add(lid);
    const ring = new THREE.Mesh(kegRingGeo, kegBandMat); // a red ring painted on the lid: a keg reads as one from above
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = KEG_H;
    root.add(ring);
    for (const hy of [0.1, KEG_H - 0.1]) {
      const hoop = new THREE.Mesh(kegHoopGeo, kegHoopMat);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = hy;
      hoop.scale.setScalar(0.97);
      root.add(hoop);
    }
    const band = new THREE.Mesh(kegBandGeo, kegBandMat);
    band.position.y = KEG_H / 2;
    root.add(band);
    for (const a of [0, Math.PI]) {
      const star = new THREE.Mesh(kegStarGeo, kegStarMat);
      star.position.set(Math.sin(a) * 0.378, KEG_H / 2, Math.cos(a) * 0.378);
      star.rotation.y = a;
      root.add(star);
    }
    const fuse = new THREE.Mesh(kegFuseGeo, kegFuseMat);
    fuse.position.set(0.1, KEG_H + 0.08, 0.04);
    fuse.rotation.z = -0.5;
    root.add(fuse);
    this.levelGroup.add(root);
    this.kegs.set(y * W + x, { root, fuse, lit: -1 });
  }

  /** « Les tonneaux »: the fuse of that keg is lit (it sparkles and the keg trembles until it bursts). */
  kegLit(cx: number, cy: number) {
    const kg = this.kegs.get(cy * W + cx);
    if (kg && kg.lit < 0) kg.lit = 0;
  }

  /** The burning fuses spit sparks, their kegs tremble and swell a little. */
  private animateKegs(dt: number) {
    for (const [key, kg] of this.kegs) {
      if (kg.lit < 0) continue;
      kg.lit += dt;
      const u = Math.min(1, kg.lit / 0.55);
      kg.root.rotation.z = Math.sin(this.time * 55 + key) * 0.05 * (0.3 + u);
      kg.root.rotation.x = Math.cos(this.time * 47 + key) * 0.04 * (0.3 + u);
      const sw = 1 + 0.08 * u + Math.sin(this.time * 40) * 0.02;
      kg.root.scale.set(sw, 1 + 0.05 * u, sw);
      kg.fuse.scale.y = Math.max(0.15, 1 - u * 0.85);
      const tip = new THREE.Vector3(0.18, KEG_H + 0.16 - u * 0.12, 0.04).applyMatrix4(kg.root.matrixWorld);
      for (let i = 0; i < 3; i++) {
        const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.4;
        this.glow.emit({
          x: tip.x, y: tip.y, z: tip.z, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.6, vz: Math.sin(a) * sp,
          life: 0.18 + Math.random() * 0.2, s0: 0.07 + Math.random() * 0.05, s1: 0.01, c0: Math.random() < 0.5 ? 0xfff6b0 : 0xffb43d, c1: 0xff5a1e, grav: 4, drag: 2,
        });
      }
    }
  }

  /**
   * « Badaboum ! »: the keg bursts. Its staves and hoops fly out over the table and bounce, with a burst of paper confetti
   * and a puff of black powder smoke (the blast itself comes with the 'mboom' event). n: its rank in the chain.
   */
  kegBurst(cx: number, cy: number, n: number) {
    const key = cy * W + cx;
    const kg = this.kegs.get(key);
    const x = cx + 0.5, z = cy + 0.5;
    if (kg) {
      this.kegs.delete(key);
      this.levelGroup.remove(kg.root);
      // a dozen staves, the two hoops and the lid tumble out
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + Math.random() * 0.3;
        const stave = new THREE.Mesh(kegStaveGeo, kegWoodMat);
        stave.position.set(x + Math.cos(a) * 0.3, 0.36, z + Math.sin(a) * 0.3);
        stave.rotation.y = -a;
        stave.castShadow = true;
        this.levelGroup.add(stave);
        const sp = 2 + Math.random() * 2.5;
        this.falling.push({ obj: stave, vy: 3 + Math.random() * 3, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, spin: new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 14), t: 0, life: 1.1 + Math.random() * 0.5 });
      }
      for (let i = 0; i < 3; i++) {
        const part = new THREE.Mesh(i < 2 ? kegHoopGeo : kegLidGeo, i < 2 ? kegHoopMat : kegLidMat);
        part.position.set(x, 0.3 + i * 0.2, z);
        part.rotation.x = Math.PI / 2;
        this.levelGroup.add(part);
        const a = Math.random() * Math.PI * 2;
        this.falling.push({ obj: part, vy: 4 + Math.random() * 2.5, vx: Math.cos(a) * 1.4, vz: Math.sin(a) * 1.4, spin: new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 4), t: 0, life: 1.3 + Math.random() * 0.4 });
      }
    }
    const confetti = [0xffd84a, 0xff5a8c, 0x4ac8ff, 0x7be36a, 0xfff3dc, 0xd8443a];
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3.2;
      this.debris.emit({
        x, y: 0.6, z, vx: Math.cos(a) * sp, vy: 3 + Math.random() * 4.5, vz: Math.sin(a) * sp,
        life: 1.4 + Math.random() * 1, s0: 0.06 + Math.random() * 0.04, s1: 0.04, c0: confetti[i % confetti.length], c1: confetti[(i + 2) % confetti.length], grav: 4.5, drag: 1.8,
      });
    }
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, sp = Math.random() * 1.4;
      this.smoke.emit({
        x, y: 0.5, z, vx: Math.cos(a) * sp, vy: 1.2 + Math.random() * 1.6, vz: Math.sin(a) * sp,
        life: 1.4 + Math.random(), s0: 0.3, s1: 0.8 + Math.random() * 0.3, c0: 0x2a2624, c1: 0x8d8780, drag: 1.8,
      });
    }
    this.shake = Math.max(this.shake, Math.min(0.6, 0.38 + n * 0.04));
  }

  /** « Le Jardinier » (iteration 86): a sapling sprouts on that cell, a little stump of leaves rising out of a ring of earth. */
  hedgeSprout(cx: number, cy: number) {
    const cell = cy * W + cx;
    const old = this.hedges.get(cell);
    if (old) { old.want = HEDGE_STUMP; return; }
    this.addHedge(cx, cy, false);
    const hg = this.hedges.get(cell)!;
    hg.h = 0.02;
    hg.root.scale.y = hg.h;
    hg.shake = 1;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2, sp = 0.6 + Math.random() * 0.8;
      this.debris.emit({
        x: cx + 0.5 + Math.cos(a) * 0.3, y: 0.06, z: cy + 0.5 + Math.sin(a) * 0.3,
        vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.2, vz: Math.sin(a) * sp,
        life: 0.5 + Math.random() * 0.4, s0: 0.05 + Math.random() * 0.04, s1: 0.02, c0: i % 3 ? 0x7a5636 : 0x5aa04f, c1: 0x5a3e26, grav: 7, drag: 1.4,
      });
    }
  }

  /** « Le Jardinier » (iteration 86): its shears on a hedge (what 0 open, 1 clic clac, 2 dropped), by tank id. */
  private snips = new Map<number, { t: number }>();
  shear(cx: number, cy: number, by: number, what: number) {
    if (what === 0) this.snips.set(by, { t: 0 });
    else if (what === 2) this.snips.delete(by);
    else {
      const sn = this.snips.get(by);
      if (sn) sn.t = Math.max(sn.t, SHEAR_TIME);
      const hg = this.hedges.get(cy * W + cx);
      if (hg) hg.shake = 1;
    }
  }

  /** A shell or a blast trims the hedge of that cell (leaves burst from (x, y)), or it grows back (whole). */
  hedgeTrim(cx: number, cy: number, whole: boolean, x = cx + 0.5, y = cy + 0.5) {
    const hg = this.hedges.get(cy * W + cx);
    if (!hg) return;
    hg.want = whole ? 1 : HEDGE_STUMP;
    hg.shake = 1;
    const n = whole ? 10 : 30;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = whole ? 0.5 : 1 + Math.random() * 2.4;
      const ox = whole ? cx + 0.5 : x, oz = whole ? cy + 0.5 : y;
      this.debris.emit({
        x: ox + (Math.random() - 0.5) * 0.6, y: (whole ? 0.5 : 0.45) + Math.random() * 0.3, z: oz + (Math.random() - 0.5) * 0.6,
        vx: Math.cos(a) * sp, vy: 1.4 + Math.random() * 2.4, vz: Math.sin(a) * sp,
        life: 0.9 + Math.random() * 0.7, s0: 0.05 + Math.random() * 0.06, s1: 0.02, c0: [0x3a7d3c, 0x5aa04f, 0x2f6b34][i % 3], c1: 0x2a5a2c, grav: 5, drag: 1.6,
      });
    }
  }

  /** Is this tank hidden in a whole hedge from me: a foe, far from me and my teammates, that has not fired lately? */
  private hiddenInHedge(t: RTank, v: TankView, myId: number): boolean {
    if (!this.hedges.size || !t.alive || t.id === myId || this.fogAlly?.(t.id) || (v.seenT ?? 0) > 0 || this.lightning > 0.45) return false;
    const hg = this.hedges.get(Math.floor(t.y) * W + Math.floor(t.x));
    if (!hg || hg.want < 1) return false;
    return !this.hedgeSeers.some((s) => (s.x - t.x) ** 2 + (s.y - t.y) ** 2 < HEDGE_SIGHT * HEDGE_SIGHT);
  }

  /** Hedges grow back or get trimmed smoothly, rustle when a tank drives through, and turn see-through around me. */
  private animateHedges(list: RTank[], myId: number, dt: number) {
    this.hedgeSeers.length = 0;
    for (const t of list) if (t.alive && (t.id === myId || this.fogAlly?.(t.id))) this.hedgeSeers.push({ x: t.x, y: t.y });
    for (const t of list) {
      if (!t.alive) continue;
      const last = this.hedgeLast.get(t.id);
      const moved = !last || Math.abs(last[0] - t.x) + Math.abs(last[1] - t.y) > 0.004;
      this.hedgeLast.set(t.id, [t.x, t.y]);
      if (!moved) continue;
      for (const [ox, oy] of [[0, 0], [-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) {
        const hg = this.hedges.get(Math.floor(t.y + oy) * W + Math.floor(t.x + ox));
        if (hg) hg.shake = Math.max(hg.shake, 0.55);
      }
    }
    const now = performance.now() / 1000;
    for (const [cell, hg] of this.hedges) {
      if (hg.h !== hg.want) {
        const k = hg.want > hg.h ? dt * 0.9 : dt * 6; // it grows back slowly, it is trimmed at once
        hg.h = hg.want > hg.h ? Math.min(hg.want, hg.h + k) : Math.max(hg.want, hg.h - k);
        hg.root.scale.y = hg.h;
      }
      if (hg.shake > 0) {
        hg.shake = Math.max(0, hg.shake - dt * 2.2);
        const w = Math.sin(now * 38 + hg.seed) * hg.shake;
        hg.root.rotation.z = w * 0.06;
        hg.root.rotation.x = Math.cos(now * 31 + hg.seed) * hg.shake * 0.05;
      } else if (hg.root.rotation.z) hg.root.rotation.set(0, 0, 0);
      const cx = (cell % W) + 0.5, cy = Math.floor(cell / W) + 0.5;
      const glass = this.hedgeSeers.some((s) => Math.abs(s.x - cx) < 1.25 && Math.abs(s.y - cy) < 1.25);
      if (glass !== hg.glass) {
        hg.glass = glass;
        hg.parts.forEach((m, i) => { m.material = (glass ? hedgeGlass : hedgeSolid)[hg.tones[i]]; m.castShadow = !glass; });
      }
    }
  }

  // ---------------------------------------------------------------- « Les dominos » (iteration 79)

  private addDomino(tiles: ArrayLike<number>, x: number, y: number, down: boolean) {
    const axis = dominoAxis(tiles, y * W + x);
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const base = new THREE.Mesh(dominoBaseGeo, dominoBaseMat);
    base.position.y = 0.025;
    base.receiveShadow = true;
    root.add(base);
    const pivot = new THREE.Group();
    pivot.position.y = 0.05;
    root.add(pivot);
    // the pips, from the cell: the same faces on every screen
    const h = (x * 73 + y * 151) % 49;
    const face = dominoFace(h % 7, Math.floor(h / 7));
    const geo = axis === 0 ? new THREE.BoxGeometry(DOMINO_T, DOMINO_H, DOMINO_W) : new THREE.BoxGeometry(DOMINO_W, DOMINO_H, DOMINO_T);
    const mats = axis === 0 ? [face, face, dominoIvory, dominoIvory, dominoIvory, dominoIvory] : [dominoIvory, dominoIvory, dominoIvory, dominoIvory, face, face];
    const slab = new THREE.Mesh(geo, mats);
    slab.castShadow = slab.receiveShadow = true;
    pivot.add(slab);
    this.levelGroup.add(root);
    const dir = axis === 0 ? 0 : 1;
    const dm = { root, pivot, slab, dir, a: down ? Math.PI / 2 : 0, from: 0, to: down ? Math.PI / 2 : 0, t: 1, dur: 1, landed: true };
    this.dominoes.set(y * W + x, dm);
    this.poseDomino(dm);
  }

  /** Put the pivot on the foot of the face it falls toward, and tip the slab by its angle. */
  private poseDomino(dm: { pivot: THREE.Group; slab: THREE.Mesh; dir: number; a: number }) {
    const [dx, dz] = DOMINO_DIRS[dm.dir];
    const p = (dm.slab.geometry as THREE.BoxGeometry).parameters;
    const half = dx ? p.width / 2 : p.depth / 2;
    dm.pivot.position.set(dx * half, 0.05, dz * half);
    dm.slab.position.set(-dx * half, DOMINO_H / 2, -dz * half);
    if (dx) dm.pivot.rotation.set(0, 0, -dx * dm.a);
    else dm.pivot.rotation.set(dz * dm.a, 0, 0);
  }

  /** The domino of cell (cx, cy) tips over toward dir, faster and faster, and lies flat DOMINO_FALL later. */
  dominoFall(cx: number, cy: number, dir: number) {
    const dm = this.dominoes.get(cy * W + cx);
    if (!dm) return;
    dm.dir = dir;
    dm.from = dm.a = 0;
    dm.to = Math.PI / 2;
    dm.t = 0;
    dm.dur = DOMINO_FALL;
    dm.landed = false;
    this.poseDomino(dm);
  }

  /** A fallen domino stands up again, with a little hop. */
  dominoRise(cx: number, cy: number) {
    const dm = this.dominoes.get(cy * W + cx);
    if (!dm) return;
    dm.from = dm.a;
    dm.to = 0;
    dm.t = 0;
    dm.dur = 0.45;
    dm.landed = true;
    this.dustPuff(cx + 0.5, cy + 0.5, 6, 0xd9c7a0);
  }

  /** The last domino of a chain lands on cell (cx, cy): a cloud of dust, and the table shakes a little. */
  dominoLand(cx: number, cy: number) {
    this.dustPuff(cx + 0.5, cy + 0.5, 22, 0xe0cfa8);
    this.shake = Math.max(this.shake, 0.18);
  }

  private dustPuff(x: number, z: number, n: number, color: number) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.8 + Math.random() * 1.8;
      this.debris.emit({ x: x + Math.cos(a) * 0.25, y: 0.08, z: z + Math.sin(a) * 0.25, vx: Math.cos(a) * sp, vy: 0.6 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.4, s0: 0.06 + Math.random() * 0.05, s1: 0.02, c0: color, c1: 0x9a8566, grav: 3, drag: 1.4 });
    }
  }

  private animateDominoes(dt: number) {
    for (const [cell, dm] of this.dominoes) {
      if (dm.t >= dm.dur) continue;
      dm.t = Math.min(dm.dur, dm.t + dt);
      const u = dm.t / dm.dur;
      // falling: slow at first, then faster and faster (a real topple); standing up: quick, then easing in
      const k = dm.to > dm.from ? u * u : 1 - (1 - u) ** 3;
      dm.a = dm.from + (dm.to - dm.from) * k;
      if (dm.to > dm.from && u >= 1 && !dm.landed) {
        dm.landed = true;
        const [dx, dz] = DOMINO_DIRS[dm.dir];
        this.dustPuff((cell % W) + 0.5 + dx * 0.9, Math.floor(cell / W) + 0.5 + dz * 0.9, 5, 0xd9c7a0);
      }
      this.poseDomino(dm);
    }
  }

  // ---------------------------------------------------------------- « Les paratonnerres » (iteration 70)

  private addRod(x: number, y: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, px: number, py: number, pz: number) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(px, py, pz);
      o.castShadow = true;
      root.add(o);
      return o;
    };
    add(rodGeo.plinth, lampStone, 0, 0.13, 0).receiveShadow = true;
    add(rodGeo.foot, lampIron, 0, 0.32, 0);
    add(rodGeo.post, lampIron, 0, 1.08, 0);
    add(rodGeo.bar, lampIron, 0, 1.45, 0).rotation.z = Math.PI / 2;
    add(rodGeo.ball, rodCopper, 0.21, 1.45, 0);
    add(rodGeo.ball, rodCopper, -0.21, 1.45, 0);
    add(rodGeo.ball, rodCopper, 0, 1.68, 0);
    const tip = new THREE.MeshStandardMaterial({ color: 0xd9803a, emissive: 0x6fb8ff, emissiveIntensity: 0, roughness: 0.3, metalness: 0.7 });
    add(rodGeo.tip, tip, 0, 1.84, 0);
    // the copper cable down the post, into the ground
    const cable = add(rodGeo.cable, rodCopper, 0.06, 0.82, 0.03);
    cable.castShadow = false;
    this.levelGroup.add(root);
    // its reach, faintly drawn on the floor (only under a storm): the shelter
    const reach = new THREE.Mesh(rodGeo.ring, new THREE.MeshBasicMaterial({ color: 0xc8743a, transparent: true, opacity: 0, depthWrite: false }));
    reach.rotation.x = -Math.PI / 2;
    reach.position.set(x + 0.5, 0.026, y + 0.5);
    reach.renderOrder = 1;
    // and the reach of its current (the mines inside go off), blue, while a strike is coming
    const shock = new THREE.Mesh(rodGeo.shock, new THREE.MeshBasicMaterial({ color: 0x8fc8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    shock.rotation.x = -Math.PI / 2;
    shock.position.set(x + 0.5, 0.03, y + 0.5);
    shock.renderOrder = 2;
    this.levelGroup.add(reach, shock);
    this.rods.set(y * W + x, { root, tip, reach, shock, x: x + 0.5, y: y + 0.5, warn: 0, max: 1, hum: 0 });
  }

  /** A strike is announced on the rod of cell (cx, cy): its tip glows brighter and brighter, sparks crawl up the post. */
  rodZap(cx: number, cy: number, warn: number) {
    const rd = this.rods.get(cy * W + cx);
    if (!rd) return;
    rd.warn = warn;
    rd.max = Math.max(0.1, warn);
  }

  /** The lightning falls on the rod: a jagged bolt onto its tip, a white flash, a blue ripple along the floor, no blast. */
  rodBolt(cx: number, cy: number) {
    const rd = this.rods.get(cy * W + cx);
    const x = cx + 0.5, y = cy + 0.5;
    if (rd) { rd.warn = 0; rd.hum = 1; }
    const meshes: THREE.Mesh[] = [];
    const top = this.boltBranch(meshes, x + (Math.random() - 0.5) * 3, 16, y - 4 - Math.random() * 2, x, y, 1.95, 12, 0.055);
    for (let b = 0; b < 2; b++) {
      const p = top[3 + Math.floor(Math.random() * 6)];
      this.boltBranch(meshes, p.x, p.y, p.z, p.x + (Math.random() - 0.5) * 3, p.z + (Math.random() - 0.5) * 3, p.y * (0.3 + Math.random() * 0.4), 5, 0.025);
    }
    // the current runs out along the floor in little forks
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + Math.random() * 0.8, l = ROD_SHOCK * (0.6 + Math.random() * 0.4);
      this.boltBranch(meshes, x, 0.05, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 0.04, 5, 0.018);
    }
    for (const m of meshes) this.scene.add(m);
    this.bolts.push({ meshes, t: 0, max: 0.36 });
    this.lightning = 1;
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0x8fc8ff, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.06, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.5, size: ROD_SHOCK });
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.8 + Math.random() * 2.5;
      this.glow.emit({ x, y: 1.9, z: y, vx: Math.cos(a) * sp, vy: Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.3 + Math.random() * 0.35, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: 0x6f9dff, grav: 6, drag: 1.4 });
    }
    this.glow.emit({ x, y: 1.9, z: y, life: 0.3, s0: 1.3, s1: 0.2, c0: 0xffffff, c1: 0x8fc8ff });
    this.flash.color.setHex(0xcfe0ff);
    this.flash.position.set(x, 2.2, y);
    this.flash.intensity = 70;
    this.flashT = 0.3;
    this.shake = Math.max(this.shake, 0.25);
    this.floorMark((g) => {
      g.save();
      g.translate(x * PX, y * PX);
      g.strokeStyle = 'rgba(30,40,70,0.28)';
      g.lineCap = 'round';
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2 + Math.random() * 0.5, l = PX * (0.5 + Math.random() * 0.5);
        g.lineWidth = 1.5 + Math.random() * 2;
        g.beginPath(); g.moveTo(Math.cos(a) * PX * 0.36, Math.sin(a) * PX * 0.36);
        g.lineTo(Math.cos(a) * l + (Math.random() - 0.5) * 6, Math.sin(a) * l + (Math.random() - 0.5) * 6);
        g.stroke();
      }
      g.restore();
    });
  }

  // ---------------------------------------------------------------- « Le phare » (iteration 73)

  private addBeacon(x: number, y: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, px: number, py: number, pz: number, parent: THREE.Object3D = root) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(px, py, pz);
      o.castShadow = true;
      parent.add(o);
      return o;
    };
    const rock = add(beaconGeo.rock, beaconRock, 0, 0.1, 0);
    rock.scale.set(1.0, 0.45, 1.0);
    rock.rotation.y = (x * 7 + y * 3) % 6;
    rock.receiveShadow = true;
    for (let k = 0; k < 5; k++) add(beaconGeo.ring(k), k % 2 ? beaconRed : beaconWhite, 0, 0.3 + k * 0.34, 0);
    add(beaconGeo.door, beaconDark, 0.3, 0.42, 0);
    add(beaconGeo.gallery, beaconDark, 0, 1.82, 0);
    add(beaconGeo.rail, beaconDark, 0, 1.92, 0).rotation.x = Math.PI / 2;
    const glass = new THREE.MeshStandardMaterial({ color: 0xfff4c8, emissive: 0xffd977, emissiveIntensity: 0.8, roughness: 0.15, transparent: true, opacity: 0.85 });
    add(beaconGeo.lantern, glass, 0, BEACON_TOP, 0).castShadow = false;
    add(beaconGeo.cap, beaconRed, 0, BEACON_TOP + 0.21, 0);
    add(beaconGeo.knob, beaconDark, 0, BEACON_TOP + 0.32, 0);
    // the lens turns inside the lantern: a bright block facing the beam
    const lens = new THREE.Group();
    lens.position.set(0, BEACON_TOP, 0);
    const lensMat = new THREE.MeshBasicMaterial({ color: 0xfffbe0 });
    add(beaconGeo.lens, lensMat, 0.07, 0, 0, lens).castShadow = false;
    root.add(lens);
    this.levelGroup.add(root);
    // the beam: a fan of light on the floor and a shaft in the air, above the mist (renderOrder 6)
    const beam = new THREE.Group();
    beam.position.set(x + 0.5, 0, y + 0.5);
    const fan = new THREE.Mesh(beaconFanGeo(), beaconFanMat());
    fan.position.y = 0.04;
    fan.renderOrder = 6;
    const shaft = new THREE.Mesh(beaconShaftGeo(), beaconShaftMat());
    shaft.position.y = BEACON_TOP;
    shaft.renderOrder = 6;
    shaft.frustumCulled = false;
    beam.add(fan, shaft);
    this.levelGroup.add(beam);
    this.beacons.push({ root, lens, glass, beam, fan, shaft, x: x + 0.5, y: y + 0.5, kick: 0 });
  }

  /** The beams point where the server says (interpolated by the caller); brighter by night and in the mist. */
  syncBeacons(angles: ArrayLike<number> | undefined, dt: number) {
    if (!angles || !this.beacons.length) return;
    const dark = Math.max(this.night, this.fogSeed !== undefined ? 0.6 : 0, this.storm * 0.4);
    for (let i = 0; i < this.beacons.length && i < angles.length; i++) {
      const bc = this.beacons[i], a = angles[i];
      this.beaconAngles[i] = a;
      bc.beam.rotation.y = -a;
      bc.lens.rotation.y = -a;
      if (bc.kick > 0) bc.kick = Math.max(0, bc.kick - dt * 2.5);
      bc.lens.position.y = BEACON_TOP + Math.sin(bc.kick * 30) * bc.kick * 0.03;
      const flick = 1 - bc.kick * 0.6 * (0.5 + 0.5 * Math.sin(this.time * 70));
      bc.fan.material.uniforms.uAmt.value = (0.16 + dark * 0.42) * flick;
      bc.shaft.material.uniforms.uAmt.value = (0.05 + dark * 0.2) * flick;
      bc.glass.emissiveIntensity = (0.7 + dark * 1.6) * flick;
    }
  }

  /** A shell turned the lantern of the lighthouse of cell (cx, cy) round: it shudders, sparks fly off the gallery. */
  beaconFlip(cx: number, cy: number, _dir: number) {
    const bc = this.beacons.find((b) => Math.floor(b.x) === cx && Math.floor(b.y) === cy);
    if (!bc) return;
    bc.kick = 1;
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.6;
      this.glow.emit({ x: bc.x + Math.cos(a) * 0.3, y: 1.85, z: bc.y + Math.sin(a) * 0.3, vx: Math.cos(a) * sp, vy: 0.5 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.3 + Math.random() * 0.3, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0xffc860, grav: 6, drag: 1.2 });
    }
    this.glow.emit({ x: bc.x, y: BEACON_TOP, z: bc.y, life: 0.25, s0: 0.9, s1: 0.2, c0: 0xffffff, c1: 0xffd977 });
  }

  /** Is (x, y) in the beam of a lighthouse right now (as drawn)? */
  private inBeacon(x: number, y: number, r = 0): boolean {
    return this.beacons.length > 0 && inAnyBeam(this.beacons, this.beaconAngles, x, y, r);
  }

  /** The rods: their reach drawn under a storm, the tip glowing while a strike is coming, a blue hum after one. */
  private animateRods(dt: number) {
    const storm = this.storm;
    for (const rd of this.rods.values()) {
      let k = 0;
      if (rd.warn > 0) {
        rd.warn = Math.max(0, rd.warn - dt);
        k = 1 - rd.warn / rd.max;
        if (Math.random() < dt * (6 + k * 30)) {
          const h = 0.3 + Math.random() * 1.5, a = Math.random() * Math.PI * 2;
          this.glow.emit({ x: rd.x + Math.cos(a) * 0.06, y: h, z: rd.y + Math.sin(a) * 0.06, vx: Math.cos(a) * 0.4, vy: 0.6 + Math.random(), vz: Math.sin(a) * 0.4, life: 0.2 + Math.random() * 0.2, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0x6fb8ff, drag: 1 });
        }
      }
      if (rd.hum > 0) rd.hum = Math.max(0, rd.hum - dt * 0.9);
      const flick = 0.75 + 0.25 * Math.sin(this.time * 55 + rd.x * 3);
      rd.tip.emissiveIntensity = (k * k * 2.6 + rd.hum * 1.8) * flick + storm * 0.12;
      (rd.reach.material as THREE.MeshBasicMaterial).opacity = storm * (0.34 + k * 0.3);
      rd.reach.visible = storm > 0.02;
      (rd.shock.material as THREE.MeshBasicMaterial).opacity = (k * 0.55 + rd.hum * 0.4) * flick;
      rd.shock.visible = k > 0 || rd.hum > 0;
    }
  }

  // ---------------------------------------------------------------- « Les champignons » (iteration 69)

  private addBumper(x: number, y: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, py: number) => {
      const o = new THREE.Mesh(g, m);
      o.position.y = py;
      o.castShadow = true;
      parent.add(o);
      return o;
    };
    add(root, bumperGeo.skirt, bumperSkirt, 0.025).receiveShadow = true;
    const body = new THREE.Group();
    root.add(body);
    add(body, bumperGeo.body, bumperBody, 0.2);
    add(body, bumperGeo.rubber, bumperRubber, 0.2).rotation.x = Math.PI / 2;
    add(body, bumperGeo.rim, bumperGold, 0.35).rotation.x = Math.PI / 2;
    const lit = new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0xffc23a, emissiveIntensity: 0.15, roughness: 0.25 });
    const cap = add(body, bumperGeo.cap, lit, 0.33);
    cap.scale.y = 0.45;
    const star = add(body, bumperGeo.star, bumperBody, 0.47);
    star.rotation.x = -Math.PI / 2;
    star.castShadow = false;
    this.levelGroup.add(root);
    this.bumpers.set(y * W + x, { root, body, cap, lit, kick: 0, x: x + 0.5, y: y + 0.5 });
  }

  /** A shell bounced off the bumper of cell (cx, cy), at (x, y): it lights up, its body jumps, a ring of sparks flies off. */
  bump(cx: number, cy: number, x: number, y: number) {
    const bp = this.bumpers.get(cy * W + cx);
    if (bp) bp.kick = 1;
    const a0 = Math.atan2(y - (cy + 0.5), x - (cx + 0.5));
    for (let i = 0; i < 8; i++) {
      const a = a0 + (Math.random() - 0.5) * 1.8, sp = 1 + Math.random() * 1.6;
      this.glow.emit({ x, y: 0.25, z: y, vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 0.8, vz: Math.sin(a) * sp, life: 0.25 + Math.random() * 0.2, s0: 0.09, s1: 0.02, c0: 0xfff2b0, c1: 0xff7a2a, grav: 3, drag: 1.5 });
    }
    this.glow.emit({ x: cx + 0.5, y: 0.5, z: cy + 0.5, life: 0.25, s0: 0.9, s1: 0.2, c0: 0xfff2c8, c1: 0xffb43d });
  }

  /**
   * « Le flipper » (iteration 72): the golden bumper (a cell, -1 none). Its cap glows gold, a ring of light turns on the
   * floor round it and a crown of little stars spins above; when it moves, the marks jump to the new one with a flash.
   */
  setGold(cell: number) {
    if (cell === this.goldCell) return;
    const old = this.bumpers.get(this.goldCell);
    if (old) { old.lit.color.setHex(0xfff6d8); old.lit.emissive.setHex(0xffc23a); }
    this.goldCell = cell;
    const bp = this.bumpers.get(cell);
    if (!bp) { if (this.goldMark) this.goldMark.root.visible = false; return; }
    if (!this.goldMark) {
      const root = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.66, 40), new THREE.MeshBasicMaterial({ color: 0xffcf4a, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.035;
      ring.renderOrder = 2;
      root.add(ring);
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.78, 40), new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide }));
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.036;
      halo.renderOrder = 2;
      root.add(halo);
      const stars = new THREE.Group();
      stars.position.y = 0.72;
      const starMat = new THREE.MeshBasicMaterial({ color: 0xffd84a, side: THREE.DoubleSide });
      const starGeo = new THREE.CircleGeometry(0.09, 5);
      for (let i = 0; i < 5; i++) {
        const st = new THREE.Mesh(starGeo, starMat);
        const a = (i / 5) * Math.PI * 2;
        st.position.set(Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3);
        st.rotation.x = -Math.PI / 2;
        stars.add(st);
      }
      root.add(stars);
      this.goldMark = { root, ring, halo, stars }; // (no light of its own: a new light would make every material recompile)
    }
    const m = this.goldMark;
    if (m.root.parent !== this.levelGroup) this.levelGroup.add(m.root);
    m.root.visible = true;
    m.root.position.set(bp.x, 0, bp.y);
    bp.lit.color.setHex(0xffc21a);
    bp.lit.emissive.setHex(0xff9a00);
    this.goldT = 0;
    this.glow.emit({ x: bp.x, y: 0.5, z: bp.y, life: 0.45, s0: 0.4, s1: 1.8, c0: 0xfff2c8, c1: 0xffb43d });
  }

  /** The golden bumper's marks breathe and spin (the ring swells in a beat, the halo spreads, the stars turn). */
  private animateGold(dt: number) {
    const m = this.goldMark;
    if (!m || !m.root.visible) return;
    this.goldT += dt;
    const t = this.goldT;
    const beat = 0.5 + 0.5 * Math.sin(t * 6);
    m.ring.scale.setScalar(1 + beat * 0.08 + Math.max(0, 0.6 - t) * 1.2);
    (m.ring.material as THREE.MeshBasicMaterial).opacity = 0.55 + beat * 0.35;
    const h = (t * 0.9) % 1;
    m.halo.scale.setScalar(1 + h * 0.9);
    (m.halo.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - h);
    m.stars.rotation.y = t * 2.2;
    m.stars.position.y = 0.72 + Math.sin(t * 3) * 0.04;
  }

  /** The bumpers glow (brighter by night), and the one just hit flashes and bounces back into shape. */
  private animateBumpers(dt: number) {
    const idle = 0.15 + this.night * 0.5;
    this.animateGold(dt);
    for (const bp of this.bumpers.values()) {
      if (bp.kick > 0) bp.kick = Math.max(0, bp.kick - dt * 3.2);
      const k = bp.kick;
      bp.lit.emissiveIntensity = (idle + k * (2.2 + this.night * 1.5)) * (bp === this.bumpers.get(this.goldCell) ? 1.5 : 1) + (bp === this.bumpers.get(this.goldCell) ? 0.35 : 0);
      bp.body.position.y = Math.sin(k * Math.PI) * 0.05;
      const sq = 1 + Math.sin(k * 14) * k * 0.08;
      bp.body.scale.set(sq, 1 / sq, sq);
    }
  }

  // ---------------------------------------------------------------- « Les moulins » (iteration 63)

  private addMill(x: number, y: number) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, px: number, py: number, pz: number) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(px, py, pz);
      o.castShadow = true;
      parent.add(o);
      return o;
    };
    add(root, millGeo.tower, millWall, 0, 0.39, 0).receiveShadow = true;
    add(root, millGeo.band, millWood, 0, 0.74, 0);
    add(root, millGeo.roof, millRoof, 0, 1.02, 0);
    add(root, millGeo.door, millWood, 0, 0.12, 0.43).rotation.x = -0.1; // the door faces the players' side of the table
    add(root, millGeo.window, millWood, 0, 0.5, 0.385).rotation.x = -0.1;
    const sails = new THREE.Group();
    sails.position.y = SAIL_Y;
    add(sails, millGeo.hub, millWood, 0, 0, 0);
    const cloth = millCloth();
    for (let k = 0; k < MILL_SAILS; k++) {
      const arm = new THREE.Group();
      arm.rotation.y = (-k * Math.PI * 2) / MILL_SAILS;
      add(arm, millGeo.spar, millWood, (MILL_R + 0.25) / 2, 0.012, 0);
      add(arm, millGeo.cloth, cloth, (MILL_R + 0.55) / 2, 0, 0);
      sails.add(arm);
    }
    root.add(sails);
    // the circle the sails sweep, faintly drawn on the floor
    const ring = new THREE.Mesh(millGeo.ring, new THREE.MeshBasicMaterial({ color: 0x5a3f28, transparent: true, opacity: 0.16, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.025;
    ring.renderOrder = 1;
    root.add(ring);
    this.levelGroup.add(root);
    this.mills.push({ root, sails, x: x + 0.5, y: y + 0.5, kick: 0 });
  }

  /** The sails turn to the angles of the simulation (one per mill, in the order of their cells); a batted sail shudders. */
  syncMills(angles: ArrayLike<number> | undefined, dt: number) {
    if (!angles) return;
    this.grandAngle = angles.length > this.mills.length ? angles[this.mills.length] : undefined; // « Le Grand Moulin » (iteration 65): its sails come after the table's mills
    if (!this.mills.length) return;
    for (let i = 0; i < this.mills.length && i < angles.length; i++) {
      const m = this.mills[i];
      m.sails.rotation.y = -angles[i];
      if (m.kick > 0) m.kick = Math.max(0, m.kick - dt * 4);
      m.sails.rotation.x = Math.sin(m.kick * 40) * m.kick * 0.06;
      m.sails.position.y = SAIL_Y + m.kick * 0.03;
    }
  }

  /** A sail bats a shell away at (x, y): a puff of dust and splinters, the sails shudder. */
  sailHit(x: number, y: number, k: number) {
    const m = this.mills[k];
    if (m) m.kick = 1;
    else for (const v of this.tanks.values()) if (v.bigSails) v.bigKick = 1; // the Grand Moulin's (iteration 65)
    for (let i = 0; i < 9; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.5 + Math.random() * 1.4;
      this.debris.emit({ x, y: 0.35, z: y, vx: Math.cos(a) * sp, vy: 0.6 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.3, s0: 0.04 + Math.random() * 0.03, s1: 0.015, c0: 0xf2e6c6, c1: 0x8a5d38, grav: 8, drag: 0.8 });
    }
    this.glow.emit({ x, y: 0.35, z: y, life: 0.2, s0: 0.35, s1: 0.05, c0: 0xfff2c8, c1: 0xffb43d });
  }

  // ---------------------------------------------------------------- « Les réverbères » (iteration 62)

  private addLamp(x: number, y: number, lit: boolean) {
    const root = new THREE.Group();
    root.position.set(x + 0.5, 0, y + 0.5);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, py: number) => {
      const o = new THREE.Mesh(g, m);
      o.position.y = py;
      o.castShadow = true;
      root.add(o);
      return o;
    };
    add(lampGeo.plinth, lampStone, 0.15).receiveShadow = true;
    add(lampGeo.foot, lampIron, 0.38);
    add(lampGeo.post, lampIron, 0.98);
    add(lampGeo.ring, lampIron, 1.38).rotation.x = Math.PI / 2;
    const globe = new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffc060, emissiveIntensity: lit ? 1 : 0.05, roughness: 0.2, transparent: true, opacity: 0.92 });
    add(lampGeo.globe, globe, 1.55).castShadow = false;
    add(lampGeo.cap, lampIron, 1.75);
    add(lampGeo.knob, lampIron, 1.83);
    this.levelGroup.add(root);
    // the pool of light on the floor (night only): a soft warm disc
    if (!this.lampPoolTex) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 128;
      const c2 = cv.getContext('2d')!;
      const gr = c2.createRadialGradient(64, 64, 4, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,214,140,1)'); gr.addColorStop(0.55, 'rgba(255,190,100,0.45)'); gr.addColorStop(1, 'rgba(255,170,80,0)');
      c2.fillStyle = gr; c2.fillRect(0, 0, 128, 128);
      this.lampPoolTex = new THREE.CanvasTexture(cv);
      this.lampPoolTex.colorSpace = THREE.SRGBColorSpace;
    }
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(LAMP_R * 2, LAMP_R * 2), new THREE.MeshBasicMaterial({ map: this.lampPoolTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(x + 0.5, 0.03, y + 0.5);
    pool.renderOrder = 2;
    this.levelGroup.add(pool);
    this.lamps.set(y * W + x, { root, globe, pool, x: x + 0.5, y: y + 0.5, on: lit ? 1 : 0, state: lit ? 1 : 0, flick: 0 });
  }

  /** A lamp's globe breaks (0, shards of glass), flickers before coming back (2) or lights up again (1). */
  setLamp(cx: number, cy: number, state: number) {
    const lp = this.lamps.get(cy * W + cx);
    if (!lp) return;
    lp.state = state;
    if (state === 0) {
      lp.on = 0;
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.8;
        this.debris.emit({ x: lp.x, y: 1.55, z: lp.y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random() * 1.5, vz: Math.sin(a) * sp, life: 0.7 + Math.random() * 0.4, s0: 0.035 + Math.random() * 0.03, s1: 0.015, c0: 0xf4fbff, c1: 0xbfd6e6, grav: 9, drag: 0.6 });
      }
      this.glow.emit({ x: lp.x, y: 1.55, z: lp.y, life: 0.35, s0: 0.6, s1: 0.05, c0: 0xfff0c0, c1: 0xffa040 });
    } else if (state === 1) lp.on = 1;
  }

  /** The lamps glow (and light the night), the broken ones stay dark, the flickering ones stutter; moths dance round the lit ones. */
  private animateLamps(dt: number) {
    let n = 0;
    const night = this.night;
    for (const lp of this.lamps.values()) {
      if (lp.state === 2) {
        lp.flick -= dt;
        if (lp.flick <= 0) { lp.flick = 0.04 + Math.random() * 0.16; lp.on = lp.on > 0.5 ? Math.random() * 0.2 : 0.6 + Math.random() * 0.4; }
      }
      const k = lp.on;
      lp.globe.emissiveIntensity = 0.05 + k * (0.8 + night * 1.8);
      (lp.pool.material as THREE.MeshBasicMaterial).opacity = night * k * 0.3;
      lp.pool.visible = night > 0.02 && k > 0.01;
      if (n < this.lampLights.length) {
        const pl = this.lampLights[n++];
        pl.position.set(lp.x, 1.45, lp.y);
        pl.intensity = night * k * 3.4;
      }
      if (night > 0.5 && k > 0.9 && Math.random() < 2.2 * dt) {
        const a = Math.random() * Math.PI * 2;
        this.glow.emit({ x: lp.x + Math.cos(a) * 0.25, y: 1.4 + Math.random() * 0.35, z: lp.y + Math.sin(a) * 0.25, vx: -Math.sin(a) * 0.5, vy: (Math.random() - 0.5) * 0.3, vz: Math.cos(a) * 0.5, life: 0.9 + Math.random() * 0.6, s0: 0.035, s1: 0.012, c0: 0xfff6d8, c1: 0xffc870, drag: 0.3 });
      }
    }
    const show = this.nightTarget > 0;
    for (let i = 0; i < this.lampLights.length; i++) {
      const pl = this.lampLights[i];
      const want = show && i < n;
      if (pl.visible !== want) pl.visible = want;
      if (!want) pl.intensity = 0;
    }
  }

  // ---------------------------------------------------------------- « Les bonshommes de neige » (iteration 53)

  private addSnowman(x: number, y: number, whole: boolean) {
    const root = new THREE.Group();
    // a little variety: each one turned and sized its own way, from its cell
    const h = ((x * 73856093) ^ (y * 19349663)) >>> 0;
    root.position.set(x + 0.5, 0, y + 0.5);
    root.rotation.y = (h % 628) / 100;
    root.scale.setScalar(0.94 + ((h >> 10) % 12) / 100);
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, px: number, py: number, pz: number) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(px, py, pz);
      o.castShadow = true;
      return o;
    };
    const body = mesh(snowmanGeo.body, snowMat, 0, 0.33, 0);
    body.scale.y = 0.92;
    body.receiveShadow = true;
    root.add(body);
    for (const [bx, by] of [[0.352, 0.36], [0.31, 0.51]]) root.add(mesh(snowmanGeo.coal, coalMat, bx, by, 0));
    const scarf = mesh(snowmanGeo.scarf, scarfMat, 0, 0.6, 0);
    const tail = mesh(snowmanGeo.tail, scarfMat, -0.06, 0.5, 0.2);
    tail.rotation.set(0.25, 0.3, 0.15);
    root.add(scarf, tail);
    for (const side of [-1, 1]) {
      const twig = mesh(snowmanGeo.twig, twigMat, 0, 0.47, side * 0.42);
      twig.rotation.set(0, Math.PI / 2, side * 0.5);
      root.add(twig);
    }
    let head: THREE.Group | undefined;
    if (whole) {
      head = new THREE.Group();
      head.position.y = 0.8;
      head.add(mesh(snowmanGeo.head, snowMat, 0, 0, 0));
      for (const side of [-1, 1]) head.add(mesh(snowmanGeo.coal, coalMat, 0.208, 0.07, side * 0.085));
      head.add(mesh(snowmanGeo.nose, carrotMat, 0.3, -0.01, 0));
      head.add(mesh(snowmanGeo.brim, hatMat, 0, 0.2, 0), mesh(snowmanGeo.crown, hatMat, 0, 0.32, 0), mesh(snowmanGeo.band, scarfMat, 0, 0.25, 0));
      head.rotation.z = 0.05;
      root.add(head);
    }
    this.levelGroup.add(root);
    this.snowmen.set(y * W + x, { root, head, x: x + 0.5, y: y + 0.5, look: root.rotation.y, wobble: 0 });
  }

  /** Is there a snowman on that cell (whole or headless)? */
  hasSnowman(cx: number, cy: number) {
    return this.snowmen.has(cy * W + cx);
  }

  /** A shell at (x, y) knocks the head off a snowman: it flies off with its hat, the body wobbles, a puff of snow. */
  knockSnowman(cx: number, cy: number, x: number, y: number) {
    const sm = this.snowmen.get(cy * W + cx);
    this.snowPuff(cx + 0.5, 0.85, cy + 0.5, 22);
    if (!sm) return;
    sm.wobble = 1;
    const head = sm.head;
    if (!head) return;
    sm.head = undefined;
    sm.root.updateMatrixWorld(true);
    this.levelGroup.attach(head);
    let dx = sm.x - x, dy = sm.y - y;
    const d = Math.hypot(dx, dy) || 1;
    dx /= d; dy /= d;
    this.falling.push({ obj: head, vy: 2.6, vx: dx * 1.6, vz: dy * 1.6, spin: new THREE.Vector3(dy * 6, (Math.random() - 0.5) * 4, -dx * 6), t: 0, life: 2.2 });
  }

  snowPuff(x: number, y: number, z: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({
        x: x + (Math.random() - 0.5) * 0.5, y: y + Math.random() * 0.3, z: z + (Math.random() - 0.5) * 0.5,
        vx: Math.cos(a) * (0.8 + Math.random() * 2.2), vy: 1.5 + Math.random() * 2.8, vz: Math.sin(a) * (0.8 + Math.random() * 2.2),
        life: 0.8 + Math.random() * 0.6, s0: 0.06 + Math.random() * 0.07, s1: 0.02, c0: 0xffffff, c1: 0xbcd4ec, grav: 8, drag: 0.8,
      });
    }
  }

  /** The heads look at the nearest tank (and the bodies wobble after a hit). */
  private animateSnowmen(list: RTank[], dt: number) {
    for (const sm of this.snowmen.values()) {
      if (sm.wobble > 0) {
        sm.wobble = Math.max(0, sm.wobble - dt * 1.6);
        sm.root.rotation.z = Math.sin(sm.wobble * 22) * sm.wobble * 0.18;
      }
      if (!sm.head) continue;
      let best = 49, tx = 0, ty = 0;
      for (const t of list) {
        if (!t.alive || t.invisible) continue;
        const d = (t.x - sm.x) ** 2 + (t.y - sm.y) ** 2;
        if (d < best) { best = d; tx = t.x; ty = t.y; }
      }
      if (best < 49) sm.look = Math.atan2(-(ty - sm.y), tx - sm.x);
      // the head turns in the snowman's own frame: world angle minus the body's turn
      const want = sm.look - sm.root.rotation.y;
      const cur = sm.head.rotation.y;
      let dlt = want - cur;
      dlt = Math.atan2(Math.sin(dlt), Math.cos(dlt));
      sm.head.rotation.y = cur + dlt * Math.min(1, dt * 3);
    }
  }

  removeBlock(cx: number, cy: number) {
    const key = cy * W + cx;
    if (this.kegs.has(key)) { this.kegBurst(cx, cy, 1); return; } // « Les tonneaux » (iteration 118): it bursts (the 'keg' event follows)
    const sm = this.snowmen.get(key);
    if (sm) {
      // « Les bonshommes de neige » (iteration 53): it falls into a heap of snow, its twigs and scarf tumble down
      this.snowmen.delete(key);
      this.snowPuff(cx + 0.5, 0.45, cy + 0.5, 40);
      sm.root.updateMatrixWorld(true);
      const parts: THREE.Object3D[] = [];
      sm.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) parts.push(o); });
      for (const o of parts) {
        this.levelGroup.attach(o);
        const a = Math.random() * Math.PI * 2;
        this.falling.push({ obj: o, vy: 1 + Math.random() * 1.6, vx: Math.cos(a) * 0.8, vz: Math.sin(a) * 0.8, spin: new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 6), t: 0, life: 0.9 + Math.random() * 0.4 });
      }
      this.levelGroup.remove(sm.root);
      return;
    }
    const m = this.blocks.get(key);
    if (!m) return;
    m.removeFromParent(); // (« Le puzzle », iteration 91: it may stand on a loose piece, shaking with it)
    this.blocks.delete(key);
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({
        x: cx + 0.5 + (Math.random() - 0.5) * 0.6, y: 0.4 + Math.random() * 0.4, z: cy + 0.5 + (Math.random() - 0.5) * 0.6,
        vx: Math.cos(a) * (1 + Math.random() * 2.5), vy: 2 + Math.random() * 3, vz: Math.sin(a) * (1 + Math.random() * 2.5),
        life: 1.2 + Math.random() * 0.6, s0: 0.07 + Math.random() * 0.06, s1: 0.03, c0: 0xc98f55, c1: 0x8a5a2b, grav: 9, drag: 0.5,
      });
    }
  }

  private floorMark(fn: (g: CanvasRenderingContext2D) => void) {
    fn(this.floorCtx);
    this.floorDirty = true;
  }

  // ---------------------------------------------------------------- per-frame state

  /** « L’Illusionniste » (iteration 58): the mirages on screen, by id (their views also sit in `tanks`, so a shot recoils them). */
  private decoyViews = new Set<number>();
  /** Build a view for each new mirage (a copy of its Illusionniste), take away those the snapshots no longer have. */
  private syncDecoys(list: RTank[]) {
    const seen = new Set<number>();
    for (const t of list) {
      if (!t.decoy) continue;
      seen.add(t.id);
      if (this.tanks.has(t.id)) continue;
      const owner = this.tanks.get(t.decoy);
      if (!owner) continue;
      const v = buildTank({ ...owner.info, id: t.id });
      v.decoy = true;
      if (v.hat) v.hat.rotation.z = 0.22; // a tell for the sharp-eyed (iteration 60): a mirage wears its hat askew
      this.tanks.set(t.id, v);
      this.scene.add(v.root);
      this.decoyViews.add(t.id);
    }
    for (const id of this.decoyViews) {
      if (seen.has(id)) continue;
      const v = this.tanks.get(id);
      if (v) { this.scene.remove(v.root); for (const m of v.materials) m.dispose(); }
      this.tanks.delete(id);
      this.decoyViews.delete(id);
    }
  }

  syncTanks(list: RTank[], myId: number, dt: number) {
    this.fogSeers.length = 0;
    if (this.fogSeed !== undefined || this.blizzOn || this.flourNow.length) {
      if (this.fogSeed !== undefined) stormBanks(this.fogSeed, this.sandWind, this.fogTick, this.fogNow);
      this.whiteNow = this.blizzOn ? whiteoutAt(this.windTick) : 0;
      for (const t of list) if (t.alive && (t.id === myId || this.fogAlly?.(t.id)) && this.fogSeers.length < 4) this.fogSeers.push({ x: t.x, y: t.y });
    }
    this.tunnelBusy.clear();
    if (this.tunnels.length) {
      for (const t of list) {
        if (!t.alive) continue;
        // every cell the hull overlaps: the roof clears as soon as a tank noses in
        for (const [ox, oy] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) this.tunnelBusy.add(Math.floor(t.y + oy) * W + Math.floor(t.x + ox));
      }
    }
    if (this.snowmen.size) this.animateSnowmen(list, dt);
    if (this.gnaws.size) this.animateGnaws(dt);
    if (this.mirrors.size) this.animateMirrors(dt);
    if (this.panes.size) this.animatePanes(dt);
    if (this.echoes.length) this.animateEchoes(dt); // « Le Perroquet » (iteration 119)
    if (this.bumpers.size) this.animateBumpers(dt);
    if (this.rods.size) this.animateRods(dt);
    if (this.dominoes.size) this.animateDominoes(dt);
    if (this.hedges.size) this.animateHedges(list, myId, dt);
    this.animateLamps(dt);
    if (this.decoyViews.size || list.some((t) => t.decoy)) this.syncDecoys(list);
    for (const t of list) {
      const v = this.tanks.get(t.id);
      if (!v) continue;
      // a lightning flash shows invisible tanks for an instant
      // and, in the fog (iteration 26), the tanks lost in a bank of mist far from you and your teammates
      if (v.seenT) v.seenT = Math.max(0, v.seenT - dt);
      // « Le phare » (iteration 73): a beam sweeping over a tank shows it through the mist for a moment, and lights up the invisible ones
      const beamLit = this.beacons.length > 0 && t.alive && !this.tunnelBusy.has(Math.floor(t.y) * W + Math.floor(t.x)) && this.inBeacon(t.x, t.y, v.scale * TANK_R * 0.6);
      if (beamLit) v.seenT = Math.max(v.seenT ?? 0, BEACON_REVEAL);
      if (t.id === myId) { if (beamLit && !this.meInBeam) this.onBeamSpot?.(); this.meInBeam = beamLit; }
      // « Le Veilleur » (iteration 47): its beam lights up the invisible tanks too
      const visible = t.alive && !(t.invisible && t.id !== myId && this.lightning < 0.45 && !beamLit && !this.inLight(list, t)) && !this.lostInFog(t, v) && !this.hiddenInHedge(t, v, myId) && !this.hideHidden(t, myId); // « Le cache-cache » (iteration 123): not spotted, not drawn
      v.root.visible = visible;
      this.tankIce(v, t, dt);
      if (v.lantern) this.tankWatcher(v, t, dt);
      if (v.site) this.turretSite(v, t);
      if (!t.alive) {
        if (v.bigSails) v.bigSails.visible = false;
        if (v.trawl) v.trawl.group.visible = false;
        if (v.wasAlive) this.deathMark(t.x, t.y, v.info);
        v.wasAlive = false;
        this.wreckUnderRepair(v, t);
        this.wreckAwaiting(v, t, dt);
        continue;
      }
      v.wasAlive = true;
      if (v.fixing) { v.fixing = false; v.root.rotation.set(0, 0, 0); }
      if (v.rescuing) { v.rescuing = false; v.root.rotation.set(0, 0, 0); }
      if (!v.patch && (t.fx ?? 0) & FLAG_PATCHED) this.addPatch(v);
      if (v.spanner) this.tankMechanic(v, t, dt, visible);
      if (v.sheet) this.tankSpectre(v, t, dt, visible);
      if (v.flourSack) this.tankMiller(v, t, dt, visible);
      if (v.hook) this.tankScrap(v, t, dt, visible);
      if (v.rockets) this.tankArtificer(v, t, visible);
      if (v.launcher) this.tankLauncher(v, t, dt);
      if (v.bob) { // « Le Pêcheur » (iteration 74): the float swings at the end of its line
        v.bob.rotation.z = 0.75 + Math.sin(this.time * 2.2 + t.id) * 0.18;
        v.bob.rotation.x = Math.sin(this.time * 1.7 + t.id * 2) * 0.15;
      }
      if (v.wand) this.tankConjurer(v, t, dt, visible);
      if (v.bigSails) this.tankGrandMill(v, t, dt);
      if (v.trawl) this.tankTrawler(v, t, dt, visible);
      if (v.blade) this.tankPlow(v, t, dt, visible);
      if (v.fort) this.tankFort(v, t, dt);
      v.root.position.set(t.x, 0, t.y);
      if (v.soap?.visible) { v.root.position.y = this.soapLift(v); v.hull.rotation.z = Math.sin(this.time * 2.3 + t.id) * 0.12; v.hull.rotation.x = Math.cos(this.time * 1.9 + t.id) * 0.1; v.soapRock = true; } // « Le Lance-bulles » (iteration 112): it floats up and rocks gently
      else if (v.soapRock) { v.hull.rotation.z = v.hull.rotation.x = 0; v.soapRock = false; } // and lands back flat
      if (this.quickCells.size) this.tankSink(v, t, dt, visible);
      if (v.roo) this.tankKangaroo(v, t, dt, visible);
      if (v.skater) this.tankSkater(v, t, dt, visible);
      if (v.pinata) this.tankPinata(v, t, dt);
      if (v.gp) this.tankGrandPinata(v, t, dt);
      if (v.gb) this.tankGrandSnow(v, t, dt, visible);
      if (v.sled) this.tankSleigh(v, t, dt, visible);
      if (v.ck) this.tankCuckoo(v, t, dt, visible);
      if (v.blower) this.tankBlower(v, t, dt, visible);
      if (v.bugler) this.tankBugler(v, t, dt, visible);
      if (this.charges.size || v.charge) this.tankCharge(v, t, dt, visible);
      if (v.parrot) this.tankParrot(v, t, dt);
      if (v.photo) this.tankPhoto(v, t, dt, visible);
      if (v.fold) this.tankFold(v, t, dt);
      if (v.jester) for (const h of v.jester.horns) h.rotation.x = h.userData.side * (1.05 + Math.sin(this.time * 7 + h.userData.side) * 0.12); // « Le Farceur » (iteration 108): its cap jingles
      v.hull.rotation.y = -t.body;
      v.turret.rotation.y = -t.turret;
      v.recoil = Math.max(0, v.recoil - dt * 4);
      v.turret.position.x = -Math.cos(t.turret) * v.recoil * 0.12;
      v.turret.position.z = -Math.sin(t.turret) * v.recoil * 0.12;
      v.turret.position.y = 0.37 * v.scale;
      if (v.turtle) this.tankTurtle(v, t, dt, visible);
      this.tankGlow(v, t, dt);
      if (v.cloud) this.tankThunder(v, t, dt);
      if (v.magnet) this.tankMagnet(v.magnet, t, dt);
      if (v.flake && t.alive) {
        // the Givré's snowflake spins, and a few frost sparkles drift off it (iteration 31)
        v.flake.rotation.y += dt * (t.fx && t.fx & FLAG_FROZEN ? 0 : 1.4);
        if (visible && Math.random() < 6 * dt) this.glow.emit({ x: t.x + (Math.random() - 0.5) * 0.6, y: 0.7, z: t.y + (Math.random() - 0.5) * 0.6, vx: (Math.random() - 0.5) * 0.3, vy: 0.35, vz: (Math.random() - 0.5) * 0.3, life: 0.7, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: 0x9fdcff, drag: 1 });
      }
      if (v.jug) {
        // « Le Jongleur » (iteration 128): its ruff bobs a little after a throw; the circle of its juggling turns slowly
        v.jug.bob = Math.max(0, v.jug.bob - dt * 3);
        v.jug.ruff.position.y = 0.03 + Math.sin(v.jug.bob * Math.PI) * 0.05;
        v.jug.ruff.rotation.y += dt * 1.5;
        v.jug.ring.visible = t.alive;
        v.jug.ring.rotation.y -= dt * 0.6;
      }
      if (v.prism && t.alive) {
        // « Le Prisme » (iteration 126): its prism turns slowly and throws a few coloured glints
        v.prism.rotation.y += dt * 0.9;
        if (visible && Math.random() < 4 * dt) {
          const a = Math.random() * Math.PI * 2;
          this.glow.emit({ x: t.x + Math.cos(a) * 0.2, y: 0.78, z: t.y + Math.sin(a) * 0.2, vx: Math.cos(a) * 0.5, vy: 0.25, vz: Math.sin(a) * 0.5, life: 0.5, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: PRISM_TRAIL[Math.floor(Math.random() * PRISM_TRAIL.length)], drag: 1 });
        }
      }
      if (v.tube) {
        // the Mortier (iteration 34): aiming, its barrel trembles and swells; it kicks back when it fires
        const charging = !!((t.fx ?? 0) & FLAG_CHARGING);
        const k = 1 + (charging ? 0.06 + Math.sin(this.time * 34) * 0.04 : 0) + v.recoil * 0.12;
        v.tube.scale.set(1, k, k);
        v.tube.position.x = 0.04 - v.recoil * 0.08;
      }
      if (v.hopper) {
        const sh = (v.hopper.userData.shake = Math.max(0, (v.hopper.userData.shake ?? 0) - dt * 2.5));
        const charging = !!((t.fx ?? 0) & FLAG_CHARGING);
        v.hopper.rotation.z = Math.sin(this.time * 38) * (sh * 0.25 + (charging ? 0.08 : 0));
        v.hopper.position.y = 0.6 + sh * 0.12;
        if (charging && Math.random() < 30 * dt) this.glow.emit({ x: t.x, y: 1.1, z: t.y, vx: (Math.random() - 0.5) * 0.8, vy: 1.2, vz: (Math.random() - 0.5) * 0.8, life: 0.4, s0: 0.06, s1: 0.02, c0: 0xffe080, c1: 0xffa020 });
      }
      if (v.ring) {
        (v.ring.material as THREE.MeshBasicMaterial).opacity = 0.55 + Math.sin(this.time * 4) * 0.25;
      }
      this.tankBuffs(v, t, visible, dt);
      this.tankAlert(v, t, dt);
      if (v.armor) this.tankArmor(v, t, visible, dt);
      if (v.wheels) { this.tankTrain(v, t, visible, dt); continue; } // « Le Tortillard »: on rails, no tread marks
      if (v.gp) continue; // « La Grande Piñata » (iteration 102): it hangs, no tread marks
      if (v.gb) continue; // « Le Grand Bonhomme » (iteration 107): its trail is drawn by tankGrandSnow
      if (v.sled) continue; // « Le Traîneau » (iteration 115): its runner tracks are drawn by tankSleigh
      if (v.mound && this.tankDrill(v, t, dt)) continue;
      if (v.snowguy && this.tankSnowguy(v, t, dt, visible)) continue;
      if (v.hog && this.tankHog(v, t, dt, visible)) continue;
      if (v.scarab && this.tankScarab(v, t, dt, visible)) continue;
      if (v.legs && this.tankHopper(v, t, dt)) continue;
      // tread marks
      if (Number.isNaN(v.lastMarkX)) { v.lastMarkX = t.x; v.lastMarkY = t.y; }
      const d = Math.hypot(t.x - v.lastMarkX, t.y - v.lastMarkY);
      if (d > 0.22 && this.onIce(t.x, t.y)) {
        // on the ice (iteration 21): no tread marks, a spray of ice shavings, more when the tank drifts sideways
        const mvx = t.x - v.lastMarkX, mvy = t.y - v.lastMarkY;
        const side = Math.abs(Math.sin(Math.atan2(mvy, mvx) - t.body));
        v.lastMarkX = t.x; v.lastMarkY = t.y;
        this.iceScratch(t.x, t.y, Math.atan2(mvy, mvx), Math.hypot(mvx, mvy));
        if (t.id === myId && side > 0.45) this.onSkid?.(side);
        if (!(t.invisible && t.id !== myId)) {
          for (let k = 0, n = side > 0.35 ? 3 : 1; k < n; k++) {
            this.smoke.emit({ x: t.x - mvx * 1.5 + (Math.random() - 0.5) * 0.5, y: 0.06, z: t.y - mvy * 1.5 + (Math.random() - 0.5) * 0.5, vx: -mvx * 3 + (Math.random() - 0.5) * 0.6, vy: 0.5 + Math.random() * 0.4, vz: -mvy * 3 + (Math.random() - 0.5) * 0.6, life: 0.5, s0: 0.05, s1: 0.12, c0: 0xffffff, c1: 0xdff3ff, drag: 2.5 });
          }
        }
      } else if (d > 0.18 && this.onSnowR(t.x, t.y)) {
        // in the snow (iteration 42): a trail of packed snow, even behind a white (invisible) tank, and puffs of powder
        const mvx = t.x - v.lastMarkX, mvy = t.y - v.lastMarkY;
        v.lastMarkX = t.x; v.lastMarkY = t.y;
        this.snowTrack(t.x, t.y, Math.atan2(mvy, mvx), Math.hypot(mvx, mvy), tankRadius(v.info.kind));
        if (!(t.invisible && t.id !== myId) && Math.random() < 0.7) {
          this.smoke.emit({ x: t.x - Math.cos(t.body) * 0.4 + (Math.random() - 0.5) * 0.5, y: 0.08, z: t.y - Math.sin(t.body) * 0.4 + (Math.random() - 0.5) * 0.5, vx: (Math.random() - 0.5) * 0.8, vy: 0.5 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.8, life: 0.7, s0: 0.08, s1: 0.26, c0: 0xffffff, c1: 0xeaf2fa, drag: 2 });
        }
      } else if (d > 0.22 && v.skater && !this.onSand(t.x, t.y)) {
        // « La Patineuse » (iteration 97): no tread marks, two thin pale scratches of her blades (arabesques as she drifts)
        const ax = v.lastMarkX, ay = v.lastMarkY, bx = t.x, by = t.y;
        const mv = Math.atan2(by - ay, bx - ax), nx = -Math.sin(t.body), ny = Math.cos(t.body);
        v.lastMarkX = t.x; v.lastMarkY = t.y;
        if (d < 1.5) this.floorMark((g) => {
          g.lineCap = 'round';
          for (const off of [-0.3, 0.3]) {
            g.strokeStyle = 'rgba(90,60,30,0.22)';
            g.lineWidth = 2.4;
            g.beginPath(); g.moveTo((ax + nx * off) * PX, (ay + ny * off) * PX + 1); g.lineTo((bx + nx * off) * PX, (by + ny * off) * PX + 1); g.stroke();
            g.strokeStyle = 'rgba(255,248,232,0.55)';
            g.lineWidth = 1.2;
            g.beginPath(); g.moveTo((ax + nx * off) * PX, (ay + ny * off) * PX); g.lineTo((bx + nx * off) * PX, (by + ny * off) * PX); g.stroke();
          }
        });
        if (visible && !(t.invisible && t.id !== myId) && Math.abs(Math.sin(mv - t.body)) > 0.4) {
          // drifting sideways: a spray of wood shavings off her blades
          for (let k = 0; k < 2; k++) this.smoke.emit({ x: t.x + (Math.random() - 0.5) * 0.5, y: 0.06, z: t.y + (Math.random() - 0.5) * 0.5, vx: (Math.random() - 0.5) * 1.2, vy: 0.5 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 1.2, life: 0.45, s0: 0.04, s1: 0.1, c0: 0xfff4e0, c1: 0xe8d8bc, drag: 2.5 });
        }
      } else if (d > 0.22) {
        const bx = t.x, by = t.y, ang = t.body;
        const sand = this.onSand(t.x, t.y); // in the dunes (iteration 36): deeper tracks and a cloud of dust
        this.floorMark((g) => {
          g.save();
          g.translate(bx * PX, by * PX);
          g.rotate(ang);
          g.fillStyle = sand ? 'rgba(120,70,20,0.3)' : 'rgba(90,60,30,0.16)';
          for (const off of [-0.3, 0.3]) for (let k = -1; k <= 1; k++) g.fillRect(k * 5 - 2, off * PX - 5, 4, 10);
          if (sand) {
            g.fillStyle = 'rgba(255,236,190,0.35)';
            for (const off of [-0.3, 0.3]) g.fillRect(-8, off * PX + 5, 16, 2);
          }
          g.restore();
        });
        v.lastMarkX = t.x; v.lastMarkY = t.y;
        if ((sand || Math.random() < 0.5) && !(t.invisible && t.id !== myId)) {
          for (let k = 0, n = sand ? 2 : 1; k < n; k++) {
            this.smoke.emit(sand
              ? { x: t.x - Math.cos(t.body) * 0.4 + (Math.random() - 0.5) * 0.5, y: 0.1, z: t.y - Math.sin(t.body) * 0.4 + (Math.random() - 0.5) * 0.5, vx: (Math.random() - 0.5) * 0.7, vy: 0.45 + Math.random() * 0.3, vz: (Math.random() - 0.5) * 0.7, life: 0.9, s0: 0.1, s1: 0.32, c0: 0xe2b56a, c1: 0xf1dcae, drag: 1.6 }
              : { x: t.x - Math.cos(t.body) * 0.4, y: 0.08, z: t.y - Math.sin(t.body) * 0.4, vy: 0.3, life: 0.6, s0: 0.06, s1: 0.16, c0: 0xd9c4a0, c1: 0xe8dcc8, drag: 2 });
          }
        }
      }
    }
    if (this.balloonsOn) this.syncTankBalloons(list, dt);
    if (this.hideOn) { this.animateHide(list, dt); this.hideLights(list); } else this.headlights(list); // « Le cache-cache » (iteration 123): the lanterns
    this.watchLights(list);
    this.syncCrackers(list);
  }

  // -------------------------------------------------------------- « Les renforts » (iteration 78)

  /** Planks in the team's pile (shown on every building site) and planks a turret takes. */
  private plankPile = 0;
  private plankViews = new Map<number, { g: THREE.Group; seed: number }>();

  /** A turret's building site shows while the turret is not standing: a chalk ring, the pile so far, a little pennant. */
  private turretSite(v: TankView, t: RTank) {
    const site = v.site!;
    site.visible = !t.alive;
    if (t.alive) return;
    site.position.set(t.x, 0, t.y);
    const planks = site.userData.planks as THREE.Mesh[];
    planks.forEach((p, i) => { p.material = i < this.plankPile ? plankMat : plankGhostMat; p.castShadow = i < this.plankPile; });
    (site.userData.pennant as THREE.Object3D).rotation.y = Math.sin(this.time * 3 + t.id) * 0.4;
    site.children[0].scale.setScalar(1 + Math.sin(this.time * 2.4) * 0.04);
  }

  /** The planks lying on the table, flat [id, x, y, tenths left…], and the team's pile (from the snapshots). */
  syncPlanks(flat: number[] | undefined, pile: number, need: number, blinkTenths: number) {
    this.plankPile = pile;
    void need;
    const seen = new Set<number>();
    if (flat) for (let i = 0; i + 3 < flat.length; i += 4) {
      const id = flat[i], x = flat[i + 1], y = flat[i + 2], left = flat[i + 3];
      seen.add(id);
      let p = this.plankViews.get(id);
      if (!p) {
        const g = new THREE.Group();
        const halo = new THREE.Mesh(siteGeo.ring, plankHaloMat);
        halo.rotation.x = -Math.PI / 2;
        halo.scale.setScalar(0.62);
        halo.position.y = 0.025;
        halo.renderOrder = 1;
        const a = new THREE.Mesh(plankGeo, plankMat);
        a.position.y = 0.05;
        a.castShadow = true;
        const b = new THREE.Mesh(plankGeo, plankMat);
        b.position.set(0.02, 0.1, 0.03);
        b.rotation.y = 0.5;
        b.castShadow = true;
        g.add(halo, a, b);
        g.rotation.y = id * 1.7;
        this.scene.add(g);
        p = { g, seed: id * 0.37 };
        this.plankViews.set(id, p);
        for (let k = 0; k < 8; k++) this.smoke.emit({ x, y: 0.2, z: y, vx: (Math.random() - 0.5) * 1.2, vy: 0.5 + Math.random() * 0.6, vz: (Math.random() - 0.5) * 1.2, life: 0.5, s0: 0.05, s1: 0.02, c0: 0xdcae6e, c1: 0x8c6239, drag: 1.5 });
      }
      p.g.position.set(x, 0, y);
      p.g.children[1].position.y = 0.05 + Math.max(0, Math.sin(this.time * 4 + p.seed)) * 0.03;
      p.g.visible = left > blinkTenths || Math.floor(this.time * 6) % 2 === 0;
    }
    for (const [id, p] of this.plankViews) if (!seen.has(id)) { this.scene.remove(p.g); this.plankViews.delete(id); }
  }

  /** A turret rises from its site: a puff of sawdust, wood chips flying, a ring of light. */
  raiseBurst(x: number, y: number) {
    for (let k = 0; k < 22; k++) {
      const a = Math.random() * Math.PI * 2, s = 0.6 + Math.random() * 1.8;
      this.smoke.emit({ x, y: 0.2, z: y, vx: Math.cos(a) * s, vy: 0.8 + Math.random() * 1.6, vz: Math.sin(a) * s, life: 0.7, s0: 0.06, s1: 0.02, c0: 0xdcae6e, c1: 0x8c6239, drag: 1.4 });
    }
    this.bonusBurst(x, y, 0xffd27a);
  }

  // -------------------------------------------------------------- « Le siège » (iteration 76)

  /** The fort's pennant flutters; a tower roof flies off for every quarter of its hit points lost (and comes back once mended). */
  private tankFort(v: TankView, t: RTank, dt: number) {
    const f = v.fort!;
    f.flag.rotation.y = Math.sin(this.time * 3.1 + t.id) * 0.35;
    f.flag.rotation.z = Math.sin(this.time * 5.3) * 0.08;
    const max = v.info.hp ?? 0;
    const hp = t.hp ?? max;
    if (!max) return;
    const lost = Math.min(f.roofs.length, Math.floor((1 - hp / max) * 4 + 0.001));
    f.roofs.forEach((r, i) => {
      const on = i >= lost;
      if (r.visible && !on) {
        // the roof goes flying, in splinters of red wood
        const wp = new THREE.Vector3();
        r.getWorldPosition(wp);
        for (let k = 0; k < 10; k++) this.smoke.emit({ x: wp.x, y: wp.y, z: wp.z, vx: (Math.random() - 0.5) * 2.4, vy: 1.2 + Math.random() * 1.4, vz: (Math.random() - 0.5) * 2.4, life: 0.8, s0: 0.07, s1: 0.03, c0: 0xd2483c, c1: 0x8c6239, drag: 1.2 });
      }
      r.visible = on;
    });
    f.shown = hp;
    void dt;
  }

  // -------------------------------------------------------------- « Le Scarabée » (iteration 94)

  /**
   * The Scarabée: its antennae twitch; digging in, it shakes and throws sand about; under the table, only a bump of sand
   * slides along, leaving a furrow; where it is about to come out, the bump swells and the sand boils. True while under.
   */
  private tankScarab(v: TankView, t: RTank, dt: number, visible: boolean): boolean {
    const sc = v.scarab!, fx = t.fx ?? 0;
    const under = !!(fx & FLAG_BURROW), busy = !!(fx & FLAG_CHARGING);
    for (const f of sc.feelers) f.rotation.x = (f.userData.side as number) * (0.5 + Math.sin(this.time * (busy ? 30 : 5) + t.id + (f.userData.side as number)) * (busy ? 0.25 : 0.1));
    if (sc.under !== under) {
      sc.under = under;
      v.hull.visible = v.turret.visible = !under;
      sc.mound.visible = under;
      if (v.ring) v.ring.visible = !under;
      sc.dig = 0;
    }
    const sandy = (n: number, x: number, y: number, up: number) => {
      if (!visible) return;
      for (let k = 0; k < n; k++) {
        const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.6;
        this.debris.emit({ x: x + Math.cos(a) * 0.3, y: 0.12, z: y + Math.sin(a) * 0.3, vx: Math.cos(a) * sp, vy: up + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.6, s0: 0.04 + Math.random() * 0.04, s1: 0.02, c0: 0xdcbc7c, c1: 0xb88a48, grav: 10, drag: 0.5 });
      }
    };
    if (!under) {
      if (busy) {
        // digging in: it sinks a little, shaking, and the sand flies
        sc.dig = Math.min(1, sc.dig + dt * 1.8);
        v.root.position.y -= sc.dig * 0.18;
        v.root.position.x += Math.sin(this.time * 47) * 0.03;
        if (Math.random() < 40 * dt) sandy(1, t.x, t.y, 2);
      } else sc.dig = 0;
      return false;
    }
    if (v.alert) v.alert.visible = false;
    if (busy) {
      // about to come out: the bump swells and the sand boils
      sc.dig = Math.min(1, sc.dig + dt * 1.7);
      sc.mound.scale.setScalar(1 + sc.dig * 0.45 + Math.sin(this.time * 26) * 0.07);
      sc.mound.position.y = Math.abs(Math.sin(this.time * 20)) * 0.05;
      if (Math.random() < 50 * dt) sandy(1, t.x, t.y, 2.6);
      return true;
    }
    sc.mound.scale.setScalar(1 + Math.sin(this.time * 11) * 0.06);
    sc.mound.position.y = Math.sin(this.time * 17) * 0.02;
    sc.mound.rotation.y = -t.body;
    if (Math.random() < 14 * dt) sandy(1, t.x, t.y, 1.2);
    if (Number.isNaN(v.lastMarkX)) { v.lastMarkX = t.x; v.lastMarkY = t.y; }
    if (Math.hypot(t.x - v.lastMarkX, t.y - v.lastMarkY) > 0.2) {
      const bx = t.x, by = t.y;
      // a furrow of loose sand on the paper
      this.floorMark((g) => {
        g.fillStyle = 'rgba(176,132,64,0.32)';
        for (let k = 0; k < 3; k++) {
          g.beginPath();
          g.arc(bx * PX + (Math.random() - 0.5) * 22, by * PX + (Math.random() - 0.5) * 22, 3 + Math.random() * 6, 0, Math.PI * 2);
          g.fill();
        }
      });
      v.lastMarkX = t.x; v.lastMarkY = t.y;
    }
    return true;
  }

  /** The Scarabée digs in (what 1: a ring of sand and a hole) or comes out (what 3: a burst of sand, a little shake). */
  scarabBurst(x: number, y: number, what: number) {
    const n = what === 3 ? 34 : 22;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.6;
      this.debris.emit({ x, y: 0.15, z: y, vx: Math.cos(a) * sp, vy: 2.4 + Math.random() * 3, vz: Math.sin(a) * sp, life: 0.9 + Math.random() * 0.4, s0: 0.05 + Math.random() * 0.06, s1: 0.03, c0: 0xdcbc7c, c1: 0xa87a3c, grav: 11, drag: 0.4 });
    }
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      this.smoke.emit({ x, y: 0.15, z: y, vx: Math.cos(a) * 1.1, vy: 0.5, vz: Math.sin(a) * 1.1, life: 1, s0: 0.16, s1: 0.4, c0: 0xd8bf8c, c1: 0xefe0bd, drag: 2 });
    }
    if (what === 3) this.shake = Math.max(this.shake, 0.1);
    this.floorMark((g) => this.paintHole(g, x, y, 0.42));
  }

  // -------------------------------------------------------------- « La Piñata » (iteration 100)

  /** Its rings of fringes: one per hit point left (the top one goes first); a hit shakes the whole tank; its hat sways. */
  private tankPinata(v: TankView, t: RTank, dt: number) {
    const p = v.pinata!;
    const hp = t.alive ? Math.max(1, Math.min(3, t.hp ?? 3)) : 3;
    if (hp !== p.hp) {
      p.hp = hp;
      p.bands.forEach((b, i) => { b.visible = i < hp; });
    }
    p.shake = Math.max(0, p.shake - dt * 1.6);
    const k = p.shake * p.shake;
    v.root.rotation.x = Math.sin(this.time * 31) * 0.22 * k;
    v.root.rotation.z = Math.cos(this.time * 27) * 0.22 * k;
    p.hat.rotation.z = Math.sin(this.time * 4 + t.id) * 0.12 + Math.sin(this.time * 40) * 0.35 * k;
    p.hat.rotation.x = Math.cos(this.time * 3.3 + t.id) * 0.08;
  }

  /**
   * « La Grande Piñata » (iteration 102): the rope is tied above the middle of its swing (where it hung at first, then
   * the average of where it goes); the star leans along its rope, its heart turns with it (fast in a twirl); a hit shakes
   * it, and its cones fall off one by one as it loses hit points.
   */
  private tankGrandPinata(v: TankView, t: RTank, dt: number) {
    const g = v.gp!;
    if (Number.isNaN(g.ax)) { g.ax = t.x; g.ay = t.y; }
    g.seen += dt;
    const k = Math.min(1, dt / (g.seen < 3 ? 1.5 : 12)); // the middle of the swing, learnt slowly (a tab that joins mid-fight)
    g.ax += (t.x - g.ax) * k;
    g.ay += (t.y - g.ay) * k;
    const top = GP_HANG + 0.44 * GP_LOOK;
    const dx = g.ax - t.x, dz = g.ay - t.y, dy = GP_ROPE_TOP - top;
    const len = Math.hypot(dx, dy, dz);
    const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    g.rope.quaternion.copy(q);
    g.rope.scale.y = len;
    g.rope.position.set(dx / 2, top + dy / 2, dz / 2);
    // the star leans with its rope (pivoting on its knot), and shakes after a hit
    g.shake = Math.max(0, g.shake - dt * 1.5);
    const sk = g.shake * g.shake;
    g.hang.position.set(0, top, 0);
    g.hang.quaternion.copy(q);
    g.hang.rotateX(Math.sin(this.time * 29) * 0.25 * sk);
    g.hang.rotateZ(Math.cos(this.time * 23) * 0.25 * sk);
    g.spin.position.y = -0.44 * GP_LOOK;
    g.spin.rotation.y = -t.body;
    const max = v.info.hp ?? 9, hp = Math.max(1, t.hp ?? max);
    const shown = Math.max(1, Math.min(6, Math.ceil((6 * hp) / max)));
    if (shown !== g.shown) {
      g.shown = shown;
      g.cones.forEach((c, i) => { c.visible = i < shown; });
    }
  }

  // -------------------------------------------------------------- « Le Grand Bonhomme » (iteration 107)

  /**
   * The Grand Bonhomme: its stack shows one ball per third of its hit points (the face and the hat ride on the top one),
   * it faces its gun, sways as it drives, raises both arms while a fan of snowballs is coming (FLAG_CHARGING), and leaves
   * a furrow of snow behind it.
   */
  private tankGrandSnow(v: TankView, t: RTank, dt: number, visible: boolean) {
    const g = v.gb!;
    const max = v.info.hp ?? 9, hp = Math.max(1, t.hp ?? max);
    const shown = t.alive ? ballsFor(hp, max) : 0;
    if (shown !== g.shown) {
      g.shown = shown;
      g.balls.forEach((b, i) => { b.visible = i < shown; });
      g.stack.visible = shown > 0;
      if (shown > 0) {
        const [r, y] = GB_STACK[shown - 1];
        g.face.position.y = y;
        g.face.scale.setScalar(r);
        (g.face.userData.hat as THREE.Object3D).scale.setScalar(1 / r); // the same hat whichever ball wears it
        // the scarf sits on the neck under the top ball (or round the last ball, low)
        const neck = shown >= 2 ? GB_STACK[shown - 2] : GB_STACK[0];
        g.scarf.position.y = shown >= 2 ? (neck[1] + neck[0] * 0.75 + (y - r) * 1) / 2 + 0.02 : neck[1] + neck[0] * 0.55;
        g.scarf.scale.setScalar(shown >= 2 ? Math.max(0.8, r / 0.3) : 1.35);
        for (const a of g.arms) { a.position.y = (shown >= 2 ? GB_STACK[1][1] : GB_STACK[0][1] + 0.12) + 0.05; a.position.z = a.userData.side * ((shown >= 2 ? GB_STACK[1][0] : GB_STACK[0][0]) - 0.04); }
      }
    }
    if (!shown) return;
    // it faces its gun, turning smoothly
    const look = -t.turret;
    if (Number.isNaN(g.look)) g.look = look;
    g.look += Math.atan2(Math.sin(look - g.look), Math.cos(look - g.look)) * Math.min(1, dt * 5);
    g.stack.rotation.y = g.look;
    const charging = !!((t.fx ?? 0) & FLAG_CHARGING);
    g.arms01 += ((charging ? 1 : 0) - g.arms01) * Math.min(1, dt * (charging ? 9 : 4));
    for (const a of g.arms) {
      const side = a.userData.side as number;
      a.rotation.x = side * (0.35 + g.arms01 * 0.95) + Math.sin(this.time * 2 + side) * 0.05; // up for the throw, a little wave otherwise
    }
    // it sways as it drives, and shakes after a hit
    const sp = Math.hypot(t.x - v.lastMarkX, t.y - v.lastMarkY) / Math.max(dt, 1e-3);
    g.shake = Math.max(0, g.shake - dt * 2);
    const moving = Number.isFinite(sp) && sp > 0.2 ? 1 : 0;
    g.stack.rotation.z = Math.sin(this.time * 7) * 0.04 * moving + Math.sin(this.time * 31) * 0.12 * g.shake * g.shake;
    g.stack.rotation.x = Math.cos(this.time * 7) * 0.03 * moving;
    // a furrow of snow behind it
    if (Number.isNaN(v.lastMarkX)) { v.lastMarkX = t.x; v.lastMarkY = t.y; }
    const d = Math.hypot(t.x - v.lastMarkX, t.y - v.lastMarkY);
    if (d > 0.3) {
      const x0 = v.lastMarkX, y0 = v.lastMarkY, w = GB_STACK[0][0] * PX * 0.9;
      this.floorMark((c) => {
        c.strokeStyle = 'rgba(255,255,255,0.32)';
        c.lineCap = 'round';
        c.lineWidth = w;
        c.beginPath();
        c.moveTo(x0 * PX, y0 * PX);
        c.lineTo(t.x * PX, t.y * PX);
        c.stroke();
      });
      if (visible && Math.random() < 0.5) this.snowPuff(t.x, 0.1, t.y, 2);
      v.lastMarkX = t.x; v.lastMarkY = t.y;
    }
  }

  /**
   * « Le Traîneau » (iteration 115): the reindeer gallop (faster on its round, FLAG_SLED), their heads bob and their bells
   * shake when its bells ring (FLAG_CHARGING); two thin runner tracks behind it, snow and golden sparkles on its round.
   */
  private tankSleigh(v: TankView, t: RTank, dt: number, visible: boolean) {
    const g = v.sled!;
    const fx = t.fx ?? 0, run = !!(fx & FLAG_SLED), ring = !!(fx & FLAG_CHARGING);
    if (Number.isNaN(g.lx)) { g.lx = t.x; g.ly = t.y; }
    const sp = Math.min(8, Math.hypot(t.x - g.lx, t.y - g.ly) / Math.max(dt, 1e-3));
    const moving = t.alive && sp > 0.15;
    g.ph += dt * (moving ? 6 + sp * 2.6 : 0);
    g.ring = Math.max(ring ? 1 : 0, g.ring - dt * 2);
    for (let i = 0; i < g.deer.length; i++) {
      const ph = g.ph + i * 1.3;
      const amp = moving ? Math.min(0.9, 0.35 + sp * 0.12) : 0;
      g.legs[i].forEach((l, k) => { l.rotation.z = Math.sin(ph + (k < 2 ? 0 : Math.PI)) * amp; });
      g.deer[i].position.y = moving ? Math.abs(Math.sin(ph)) * 0.03 * (run ? 1.6 : 1) : 0;
      g.heads[i].rotation.z = Math.sin(ph * 0.5) * 0.08 + g.ring * Math.sin(this.time * 18 + i) * 0.22;
      g.bells[i].rotation.x = Math.sin(this.time * (ring ? 30 : 8) + i) * (ring ? 0.8 : 0.2);
    }
    g.sack.rotation.z = Math.sin(this.time * 3.1) * 0.04 + (moving ? Math.sin(g.ph * 0.5) * 0.05 : 0);
    if (visible && t.alive && ring && Math.random() < 20 * dt) {
      const b = (t.body ?? 0), fxp = t.x + Math.cos(b) * 1.15, fyp = t.y + Math.sin(b) * 1.15;
      this.glow.emit({ x: fxp + (Math.random() - 0.5) * 0.5, y: 0.75, z: fyp + (Math.random() - 0.5) * 0.5, vx: (Math.random() - 0.5) * 0.8, vy: 0.9, vz: (Math.random() - 0.5) * 0.8, life: 0.5, s0: 0.06, s1: 0.02, c0: 0xfff2b0, c1: SL_GOLD, drag: 1.2 });
    }
    if (visible && t.alive && run) {
      g.puff += dt;
      if (g.puff > 0.05) {
        g.puff = 0;
        const b = t.body ?? 0, bx = t.x - Math.cos(b) * 0.7, by = t.y - Math.sin(b) * 0.7;
        this.snowPuff(bx, 0.08, by, 2);
        this.glow.emit({ x: bx + (Math.random() - 0.5) * 0.6, y: 0.35 + Math.random() * 0.3, z: by + (Math.random() - 0.5) * 0.6, vx: (Math.random() - 0.5) * 0.4, vy: 0.4, vz: (Math.random() - 0.5) * 0.4, life: 0.7, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: SL_GOLD, drag: 1 });
      }
    }
    // two thin runner tracks
    if (Number.isNaN(v.lastMarkX)) { v.lastMarkX = t.x; v.lastMarkY = t.y; }
    const d = Math.hypot(t.x - v.lastMarkX, t.y - v.lastMarkY);
    if (d > 0.25 && d < 2) {
      const x0 = v.lastMarkX, y0 = v.lastMarkY, a = Math.atan2(t.y - y0, t.x - x0), nx = -Math.sin(a) * 0.4, ny = Math.cos(a) * 0.4;
      this.floorMark((c) => {
        c.strokeStyle = 'rgba(70,50,35,0.2)';
        c.lineCap = 'round';
        c.lineWidth = 2.2;
        c.beginPath();
        for (const k of [-1, 1]) { c.moveTo((x0 + nx * k) * PX, (y0 + ny * k) * PX); c.lineTo((t.x + nx * k) * PX, (t.y + ny * k) * PX); }
        c.stroke();
      });
      v.lastMarkX = t.x; v.lastMarkY = t.y;
    } else if (d >= 2) { v.lastMarkX = t.x; v.lastMarkY = t.y; }
    g.lx = t.x; g.ly = t.y;
  }

  private tankCuckoo(v: TankView, t: RTank, dt: number, visible: boolean) {
    const g = v.ck!;
    const fx = t.fx ?? 0, singing = !!(fx & FLAG_CHARGING), rage = !!(fx & FLAG_RAGE);
    g.clock.visible = v.hull.visible;
    // the hour hand: it jumps to the new hour with a little bounce, or spins back after a hit
    let d = g.hour - g.shown;
    if (Math.abs(d) > 6) d -= Math.sign(d) * 12; // 12 → 1 goes forward one hour, not back eleven
    g.shown += d * Math.min(1, dt * (g.spin > 0 ? 6 : 14));
    if (Math.abs(g.hour - g.shown) < 1e-3) g.shown = g.hour;
    g.hourHand.rotation.z = (-g.shown * Math.PI) / 6;
    // the minute hand goes round once an hour (spinning backward while the clock is set back)
    g.spin = Math.max(0, g.spin - dt);
    g.min += dt * (g.spin > 0 ? -14 : (Math.PI * 2) / (rage ? 1.7 : 2.3));
    g.minHand.rotation.z = -g.min;
    // the bird: out while it sings, a moment after
    g.hold = Math.max(0, g.hold - dt);
    const want = t.alive && (singing || g.hold > 0) ? 1 : 0;
    g.out += (want - g.out) * Math.min(1, dt * 12);
    g.bird.visible = g.out > 0.05;
    g.bird.position.z = 0.04 + g.out * 0.11;
    g.bird.rotation.x = singing ? Math.sin(this.time * 22) * 0.25 : 0;
    g.bird.children.forEach((c) => { if (c.name === 'wing') c.rotation.y = Math.sin(this.time * 30) * 0.6 * g.out; });
    g.door.rotation.y = -g.out * 1.9;
    // the pendulum swings, faster when enraged; the dial glows red as midnight draws near
    g.pend.rotation.z = Math.sin(this.time * (rage ? 4.2 : 3.1) + t.id) * 0.38;
    const late = g.hour >= 11 ? 0.35 + 0.25 * Math.sin(this.time * 10) : g.hour >= 10 ? 0.12 : 0;
    g.dial.emissive.setRGB(late, late * 0.12, late * 0.05);
    g.shake = Math.max(0, g.shake - dt * 3);
    g.clock.rotation.z = Math.sin(this.time * 40) * 0.05 * g.shake + (t.alive ? Math.sin(this.time * 6 + t.id) * 0.02 : 0);
    if (visible && t.alive && singing && Math.random() < 10 * dt) {
      this.glow.emit({ x: t.x + (Math.random() - 0.5) * 0.4, y: 1.5, z: t.y + 0.25, vx: (Math.random() - 0.5) * 0.6, vy: 0.9, vz: 0.2, life: 0.7, s0: 0.07, s1: 0.02, c0: 0xffffff, c1: CK_GOLD, drag: 1 });
    }
  }

  /** « Le Coucou » (iteration 124): the hour its clock shows (undefined: not a Coucou). */
  cuckooHour(id: number): number | undefined { return this.tanks.get(id)?.ck?.hour; }

  /** « Le Coucou » (iteration 124): 0 the hour hand ticks on, 1 the bird comes out, 2 a fan flies, 3 midnight, 4 a hit sets the clock back, 5 it falls. */
  cuckooFx(x: number, y: number, what: number, id: number, hour: number) {
    const v = this.tanks.get(id), g = v?.ck;
    if (g && hour >= 1 && hour <= 12) {
      if (what === 0 && g.hour === 12 && hour === 1) g.shown -= 12; // past midnight: carry on round the dial
      g.hour = hour;
      if (what === 0) g.min = 0;
    }
    if (what === 0) { if (g) g.shake = Math.max(g.shake, 0.25); return; }
    if (what === 1) { if (g) { g.hold = 0.4; g.shake = 0.6; } return; }
    if (what === 2 || what === 3) {
      if (g) { g.hold = 0.7; g.shake = 1; }
      const n = what === 3 ? 30 : 12;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.2;
        this.glow.emit({ x, y: 1.35, z: y + 0.2, vx: Math.cos(a) * sp, vy: 0.8 + Math.random(), vz: Math.sin(a) * sp, life: 0.7, s0: 0.08, s1: 0.02, c0: 0xffffff, c1: what === 3 ? 0xff6fae : CK_GOLD, drag: 1.4 });
      }
      if (what === 3) { this.fireworks(x, y); this.shake = Math.max(this.shake, 0.25); }
      return;
    }
    if (what === 4) {
      if (g) { g.spin = 0.45; g.shake = 0.8; }
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        this.glow.emit({ x: x + Math.cos(a) * 0.45, y: 0.9, z: y + 0.2 + Math.sin(a) * 0.45, vx: -Math.sin(a) * 1.2, vy: 0.3, vz: Math.cos(a) * 1.2, life: 0.5, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: CK_BIRD, drag: 1.5 });
      }
    }
  }

  /** « Le Coucou » (iteration 124) falls: walnut splinters, gold cogs, its bird flies off, and fireworks for the New Year. */
  cuckooFall(x: number, y: number) {
    for (let i = 0; i < 22; i++) this.debris.emit({ x, y: 0.8, z: y, vx: (Math.random() - 0.5) * 4, vy: 2.5 + Math.random() * 2.5, vz: (Math.random() - 0.5) * 4, life: 1.2, s0: 0.08, s1: 0.06, c0: i % 3 ? CK_WOOD : CK_GOLD, c1: i % 3 ? CK_WOOD : CK_GOLD, grav: 8, drag: 0.4 });
    this.fireworks(x, y);
    setTimeout(() => this.fireworks(x + 1.5, y - 1), 700);
    setTimeout(() => this.fireworks(x - 1.5, y - 0.5), 1300);
    const bird = new THREE.Mesh(ckGeo.birdBody, ckBirdMat);
    bird.scale.setScalar(2);
    bird.position.set(x, 1.2, y);
    this.levelGroup.add(bird);
    this.falling.push({ obj: bird, vy: 4.5, vx: 1.2, vz: -1.6, spin: new THREE.Vector3(0, 6, 0), t: 0, life: 1.6 });
    this.shake = Math.max(this.shake, 0.3);
  }

  /** « Le Traîneau » (iteration 115): 0 its bells ring, 1 it sets off, 2 a present tumbles out of its sack, 4 a parcel drops, 5 its sack bursts. */
  sleighFx(x: number, y: number, what: number, id: number) {
    const v = this.tanks.get(id);
    if (what === 0) {
      if (v?.sled) v.sled.ring = 1;
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        this.glow.emit({ x: x + Math.cos(a) * 0.8, y: 0.9, z: y + Math.sin(a) * 0.8, vx: Math.cos(a) * 0.9, vy: 0.7, vz: Math.sin(a) * 0.9, life: 0.7, s0: 0.08, s1: 0.02, c0: 0xfff2b0, c1: SL_GOLD, drag: 1.4 });
      }
      return;
    }
    if (what === 1) { this.snowPuff(x, 0.15, y, 16); return; }
    if (what === 2 || what === 5) {
      const n = what === 5 ? 40 : 18;
      const cols = [0x2ec4b6, 0xffd23f, 0xff6fae, 0x7bd389, 0xffffff, SL_RED];
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s2 = 1 + Math.random() * (what === 5 ? 3.5 : 2);
        const c = cols[i % cols.length];
        this.debris.emit({ x, y: 0.7, z: y, vx: Math.cos(a) * s2, vy: 2 + Math.random() * 2.5, vz: Math.sin(a) * s2, life: 1.1, s0: 0.06, s1: 0.04, c0: c, c1: c, grav: 7, drag: 0.6 });
      }
      for (let k = 0; k < 10; k++) this.glow.emit({ x: x + (Math.random() - 0.5), y: 0.8, z: y + (Math.random() - 0.5), vx: 0, vy: 0.8, vz: 0, life: 0.8, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: SL_GOLD, drag: 1 });
      return;
    }
    if (what === 4) this.snowPuff(x, 0.1, y, 4);
  }

  /** « Le Traîneau » (iteration 115) falls: splinters of red and gold, presents fly out of the burst sack, a puff of snow. */
  sleighFall(x: number, y: number) {
    this.snowPuff(x, 0.4, y, 50);
    for (let i = 0; i < 16; i++) this.debris.emit({ x, y: 0.5, z: y, vx: (Math.random() - 0.5) * 4, vy: 2.5 + Math.random() * 2.5, vz: (Math.random() - 0.5) * 4, life: 1.2, s0: 0.08, s1: 0.06, c0: i % 3 ? SL_RED : SL_GOLD, c1: i % 3 ? SL_RED : SL_GOLD, grav: 8, drag: 0.4 });
    for (let i = 0; i < 5; i++) {
      const p = new THREE.Mesh(slGeo.present, slPresentMats[i % slPresentMats.length]);
      p.scale.setScalar(1.6);
      p.position.set(x, 0.8, y);
      this.levelGroup.add(p);
      const a = (i / 5) * Math.PI * 2 + Math.random() * 0.5;
      this.falling.push({ obj: p, vy: 3 + Math.random() * 1.5, vx: Math.cos(a) * 1.6, vz: Math.sin(a) * 1.6, spin: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6), t: 0, life: 1.8 });
    }
    this.shake = Math.max(this.shake, 0.3);
  }

  /** « Le Grand Bonhomme » (iteration 107): 0 a ball tumbles off its top (snow flies), 2 it raises its arms, 3 a fan of snowballs flies. */
  gbFx(x: number, y: number, what: number, id: number, n: number, ang?: number) {
    const v = this.tanks.get(id);
    if (what === 0) {
      if (v?.gb) v.gb.shake = 1;
      const top = GB_STACK[Math.min(2, Math.max(0, n))];
      this.snowPuff(x, top[1] * GB_LOOK, y, 40);
      if (ang !== undefined && ang !== 9) {
        for (let i = 0; i < 14; i++) {
          const a = ang + (Math.random() - 0.5) * 0.8, sp = 1.5 + Math.random() * 2;
          this.debris.emit({ x, y: top[1] * GB_LOOK, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.8, s0: 0.08, s1: 0.03, c0: 0xffffff, c1: 0xcfe0f2, grav: 8, drag: 0.8 });
        }
      } else this.snowPuff(x, 0.3, y, 30);
      this.shake = Math.max(this.shake, 0.18);
      return;
    }
    if (what === 2) {
      // a sparkle of frost round its raised arms
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        this.glow.emit({ x: x + Math.cos(a) * 0.7, y: 1.3, z: y + Math.sin(a) * 0.7, vx: -Math.sin(a) * 1.4, vy: 0.5, vz: Math.cos(a) * 1.4, life: 0.6, s0: 0.08, s1: 0.02, c0: 0xffffff, c1: 0x9fdcff, drag: 1.5 });
      }
      return;
    }
    if (what === 3) {
      if (v) v.recoil = 1;
      this.snowPuff(x, 1.2, y, 14);
    }
  }

  /** « Le Grand Bonhomme » (iteration 107) melts: a great burst of snow, its hat flies off, a heap of snow stays on the floor. */
  gbMelt(x: number, y: number) {
    this.snowPuff(x, 0.5, y, 70);
    this.snowPuff(x, 1, y, 30);
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      this.smoke.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * 1.6, vy: 0.6, vz: Math.sin(a) * 1.6, life: 1.1, s0: 0.25, s1: 0.6, c0: 0xffffff, c1: 0xdfe9f3, drag: 2 });
    }
    for (let i = 0; i < 6; i++) this.debris.emit({ x, y: 0.8, z: y, vx: (Math.random() - 0.5) * 3, vy: 3 + Math.random() * 2, vz: (Math.random() - 0.5) * 3, life: 1.2, s0: 0.07, s1: 0.06, c0: i < 2 ? GB_CARROT : 0x1d1d22, c1: i < 2 ? GB_CARROT : 0x1d1d22, grav: 8, drag: 0.4 });
    const hat = new THREE.Group();
    hat.add(new THREE.Mesh(gbGeo.brim, hatMat));
    const crown = new THREE.Mesh(gbGeo.crown, hatMat);
    crown.position.y = 0.16;
    const band = new THREE.Mesh(gbGeo.band, gbScarfMat);
    band.position.y = 0.05;
    hat.add(crown, band);
    hat.position.set(x, 1.2, y);
    this.levelGroup.add(hat);
    const a = Math.random() * Math.PI * 2;
    this.falling.push({ obj: hat, vy: 3.2, vx: Math.cos(a) * 1.2, vz: Math.sin(a) * 1.2, spin: new THREE.Vector3(Math.sin(a) * 5, 2, -Math.cos(a) * 5), t: 0, life: 2.4 });
    this.floorMark((g) => {
      g.fillStyle = 'rgba(255,255,255,0.7)';
      for (let k = 0; k < 16; k++) {
        const b = Math.random() * Math.PI * 2, d = Math.random() * 0.55;
        g.beginPath();
        g.arc((x + Math.cos(b) * d) * PX, (y + Math.sin(b) * d) * PX, 6 + Math.random() * 9, 0, Math.PI * 2);
        g.fill();
      }
    });
    this.shake = Math.max(this.shake, 0.3);
  }

  /** « La Grande Piñata » (iteration 102) bursts: the rope snaps and falls, its cones scatter, a fountain of confetti. */
  gpFall(x: number, y: number, id: number) {
    const v = this.tanks.get(id);
    const ax = v?.gp && !Number.isNaN(v.gp.ax) ? v.gp.ax : x, ay = v?.gp && !Number.isNaN(v.gp.ay) ? v.gp.ay : y;
    for (let i = 0; i < 24; i++) {
      const f = i / 23; // the rope, falling from where it was tied
      this.debris.emit({ x: x + (ax - x) * f, y: GP_HANG + (GP_ROPE_TOP - GP_HANG) * f * 0.5, z: y + (ay - y) * f, vx: 0, vy: -1, vz: 0, life: 1 + f, s0: 0.04, s1: 0.04, c0: 0xe8d6a2, c1: 0xc9b07a, grav: 6, drag: 0.2 });
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      for (let k = 0; k < 8; k++) this.debris.emit({ x: x + Math.cos(a) * 0.6, y: GP_HANG, z: y + Math.sin(a) * 0.6, vx: Math.cos(a) * (2 + k * 0.3), vy: 2.5 + Math.random() * 2, vz: Math.sin(a) * (2 + k * 0.3), life: 1.2, s0: 0.09, s1: 0.05, c0: GP_CONES[i], c1: GP_CONES[i], grav: 6, drag: 0.6 });
    }
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.5 + Math.random() * 2;
      this.debris.emit({ x, y: GP_HANG + 0.3, z: y, vx: Math.cos(a) * sp, vy: 3.5 + Math.random() * 3.5, vz: Math.sin(a) * sp, life: 2 + Math.random(), s0: 0.06, s1: 0.05, c0: PIN_SWEETS[i % PIN_SWEETS.length], c1: PIN_SWEETS[(i + 2) % PIN_SWEETS.length], grav: 3, drag: 1.6 });
    }
    this.shake = Math.max(this.shake, 0.35);
  }

  /** A hit (0): a handful of torn fringes and confetti fly off, the tank shakes; it bursts (1): a cloud of confetti; « La Grande Piñata » (iteration 102): it twirls (2), a ring of sweets flies (3). */
  pinataBurst(x: number, y: number, what: number, id: number, hpLeft: number) {
    const v = this.tanks.get(id);
    if (v?.pinata) v.pinata.shake = 1;
    if (v?.gp && what <= 1) v.gp.shake = 1;
    if (what === 2) {
      // a twirl starts: streamers of light spin round it
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        this.glow.emit({ x: x + Math.cos(a) * 0.9, y: GP_HANG, z: y + Math.sin(a) * 0.9, vx: -Math.sin(a) * 2.2, vy: 0.4, vz: Math.cos(a) * 2.2, life: 0.6, s0: 0.1, s1: 0.02, c0: 0xfff2a8, c1: GP_CONES[k % GP_CONES.length], drag: 1.5 });
      }
      return;
    }
    if (what === 3) {
      // a ring of sweets flies: a flash of gold and a ring of glitter
      for (let k = 0; k < 28; k++) {
        const a = (k / 28) * Math.PI * 2;
        this.glow.emit({ x, y: 0.55, z: y, vx: Math.cos(a) * 3.4, vy: 0.5, vz: Math.sin(a) * 3.4, life: 0.55, s0: 0.12, s1: 0.02, c0: 0xffffff, c1: PIN_SWEETS[k % PIN_SWEETS.length], drag: 1.8 });
      }
      return;
    }
    const n = what === 1 ? 70 : 22;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, sp = (what === 1 ? 1.5 : 1) + Math.random() * (what === 1 ? 3.2 : 1.8);
      const c = what === 0 && k < 12 ? PIN_FRINGES[Math.max(0, Math.min(2, hpLeft))] : PIN_SWEETS[k % PIN_SWEETS.length];
      this.debris.emit({ x: x + Math.cos(a) * 0.2, y: 0.5, z: y + Math.sin(a) * 0.2, vx: Math.cos(a) * sp, vy: 2.2 + Math.random() * (what === 1 ? 4 : 2.2), vz: Math.sin(a) * sp, life: what === 1 ? 1.6 + Math.random() * 0.6 : 0.9, s0: 0.06, s1: 0.045, c0: c, c1: c, grav: 4.5, drag: 1.4 });
    }
    if (what === 1) {
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        this.glow.emit({ x, y: 0.55, z: y, vx: Math.cos(a) * 2.4, vy: 1.2, vz: Math.sin(a) * 2.4, life: 0.5, s0: 0.12, s1: 0.02, c0: 0xfff2a8, c1: PIN_PINK, drag: 2 });
      }
    }
  }

  // -------------------------------------------------------------- « Le Bonhomme » (iteration 105)

  /**
   * The Bonhomme: disguised (FLAG_BURROW), only its snowman shows, its head turning with its gun, a little cloud of steam
   * now and then (the tell: a real snowman never breathes); packing its snow (FLAG_CHARGING), the snowman grows round the
   * tank. True while disguised (no tread marks).
   */
  private tankSnowguy(v: TankView, t: RTank, dt: number, visible: boolean): boolean {
    const sg = v.snowguy!, fx = t.fx ?? 0;
    const hidden = t.alive && !!(fx & FLAG_BURROW), packing = t.alive && !hidden && !!(fx & FLAG_CHARGING);
    if (hidden !== sg.hidden) {
      sg.hidden = hidden;
      v.hull.visible = v.turret.visible = !hidden;
      if (v.ring) v.ring.visible = !hidden;
      if (hidden) sg.build = 1;
    }
    if (packing) sg.build = Math.min(1, sg.build + dt / 1.6);
    else if (!hidden) sg.build = 0;
    const k = sg.build;
    sg.disguise.visible = hidden || (packing && k > 0.02);
    if (!sg.disguise.visible) return false;
    if (v.alert) v.alert.visible = false;
    // the snowman, upright in the world whatever the hull does; it grows from the floor while packed
    sg.disguise.scale.set(0.55 + 0.45 * k, Math.max(0.02, k), 0.55 + 0.45 * k);
    const look = -t.turret;
    sg.head.rotation.y += Math.atan2(Math.sin(look - sg.head.rotation.y), Math.cos(look - sg.head.rotation.y)) * Math.min(1, dt * 3);
    (sg.disguise.userData.coat as THREE.Group).rotation.y = sg.head.rotation.y;
    for (const [i, tw] of sg.twig.entries()) tw.rotation.x = Math.sin(this.time * 1.3 + i * 2 + t.id) * 0.03;
    if (packing && visible && Math.random() < 30 * dt) this.snowPuff(t.x, 0.2 + k * 0.6, t.y, 1);
    if (hidden && visible) {
      sg.puff -= dt;
      if (sg.puff <= 0) {
        sg.puff = 1.6 + Math.random() * 1.6;
        // a little cloud of steam from under its carrot: it breathes
        const a = sg.head.rotation.y, fxw = Math.cos(-a), fzw = Math.sin(-a);
        for (let i = 0; i < 5; i++) this.smoke.emit({ x: t.x + fxw * 0.3, y: 0.78, z: t.y + fzw * 0.3, vx: fxw * (0.5 + Math.random() * 0.3) + (Math.random() - 0.5) * 0.2, vy: 0.25 + Math.random() * 0.2, vz: fzw * (0.5 + Math.random() * 0.3) + (Math.random() - 0.5) * 0.2, life: 0.9, s0: 0.05, s1: 0.2, c0: 0xffffff, c1: 0xdfe9f3, drag: 1.6 });
      }
    }
    v.lastMarkX = t.x; v.lastMarkY = t.y;
    return hidden;
  }

  /** It bursts out of its snowman (0: snow flies, its head tumbles off), starts packing a new one (1), is hidden again (2). */
  snowguyBurst(x: number, y: number, what: number) {
    if (what === 0) {
      this.snowPuff(x, 0.45, y, 46);
      this.snowPuff(x, 0.85, y, 18);
      for (let i = 0; i < 8; i++) {
        const a = Math.random() * Math.PI * 2;
        this.smoke.emit({ x, y: 0.3, z: y, vx: Math.cos(a) * 1.3, vy: 0.5, vz: Math.sin(a) * 1.3, life: 0.9, s0: 0.18, s1: 0.45, c0: 0xffffff, c1: 0xdfe9f3, drag: 2 });
      }
      this.shake = Math.max(this.shake, 0.08);
      // a ring of snow left on the floor where it stood
      this.floorMark((g) => {
        g.fillStyle = 'rgba(255,255,255,0.55)';
        for (let k = 0; k < 9; k++) {
          const a = (k / 9) * Math.PI * 2 + Math.random() * 0.4, d = 0.3 + Math.random() * 0.25;
          g.beginPath();
          g.arc((x + Math.cos(a) * d) * PX, (y + Math.sin(a) * d) * PX, 4 + Math.random() * 6, 0, Math.PI * 2);
          g.fill();
        }
      });
    } else this.snowPuff(x, what === 2 ? 0.8 : 0.3, y, what === 2 ? 10 : 6);
  }

  // -------------------------------------------------------------- « Le Hérisson » (iteration 99)

  /**
   * The Hérisson: bare (one hit left), its spines are gone; rolled up (FLAG_CHARGING), the tank gives way to a spiny ball
   * that rolls along the floor, throwing up dust. True while rolled up (no tread marks).
   */
  private tankHog(v: TankView, t: RTank, dt: number, visible: boolean): boolean {
    const h = v.hog!;
    const curled = t.alive && !!((t.fx ?? 0) & FLAG_CHARGING);
    const bare = t.alive && !curled && (t.hp ?? 2) < 2;
    if (h.bare !== bare) {
      h.bare = bare;
      h.spines.visible = !bare;
      (h.spines.userData.back as THREE.Group).visible = !bare;
    }
    if (h.curled !== curled) {
      h.curled = curled;
      v.hull.visible = v.turret.visible = !curled;
      h.ball.visible = curled;
      h.lx = t.x; h.ly = t.y;
    }
    if (!curled) return false;
    const mx = t.x - h.lx, my = t.y - h.ly, d = Math.hypot(mx, my);
    h.lx = t.x; h.ly = t.y;
    if (d > 1e-4 && d < 1) {
      // it rolls: turn the ball about the axis across its path, by the distance over its radius
      h.ball.rotateOnWorldAxis(new THREE.Vector3(my / d, 0, -mx / d), d / 0.36);
      if (visible && Math.random() < 30 * dt) {
        this.smoke.emit({ x: t.x - (mx / d) * 0.35 + (Math.random() - 0.5) * 0.3, y: 0.06, z: t.y - (my / d) * 0.35 + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 0.8, vy: 0.4 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.8, life: 0.5, s0: 0.06, s1: 0.18, c0: 0xe8d6b4, c1: 0xcfb894, drag: 2 });
      }
    }
    v.lastMarkX = t.x; v.lastMarkY = t.y;
    return true;
  }

  /** A puff as it rolls up (0) or unrolls (1), a burst of stars on a foe it dazes (2), a thud on a wall (3), its spines back (4). */
  hogBurst(x: number, y: number, what: number) {
    if (what === 3) {
      for (let k = 0; k < 5; k++) this.smoke.emit({ x, y: 0.15, z: y, vx: (Math.random() - 0.5) * 1.6, vy: 0.6 + Math.random() * 0.6, vz: (Math.random() - 0.5) * 1.6, life: 0.4, s0: 0.05, s1: 0.14, c0: 0xf4e6c8, c1: 0xcfb894, drag: 2.5 });
      return;
    }
    const n = what === 2 ? 14 : 10;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + Math.random() * 0.3, sp = 1.2 + Math.random() * 1.4;
      if (what === 2) this.glow.emit({ x, y: 0.6, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random(), vz: Math.sin(a) * sp, life: 0.55, s0: 0.09, s1: 0.02, c0: 0xfff2a8, c1: 0xffb43d, grav: 3, drag: 1.5 });
      else this.debris.emit({ x: x + Math.cos(a) * 0.3, y: 0.35, z: y + Math.sin(a) * 0.3, vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * 1.5, vz: Math.sin(a) * sp, life: 0.6, s0: 0.05, s1: 0.03, c0: what === 4 ? HOG_TIP : HOG_SPINE, c1: what === 4 ? HOG_SPINE : HOG_BISCUIT, grav: 9, drag: 0.6 });
    }
  }

  // -------------------------------------------------------------- « La Patineuse » (iteration 97)

  /** Her scarf flies behind her as she glides; while she spins (FLAG_CHARGING), it whirls out and silver sparkles fly off her blades. */
  private tankSkater(v: TankView, t: RTank, dt: number, visible: boolean) {
    const sk = v.skater!;
    if (Number.isNaN(sk.lx)) { sk.lx = t.x; sk.ly = t.y; }
    const moved = Math.hypot(t.x - sk.lx, t.y - sk.ly);
    sk.lx = t.x; sk.ly = t.y;
    const speed = moved < 0.5 && dt > 0 ? moved / dt : 0;
    const spinning = t.alive && !!((t.fx ?? 0) & FLAG_CHARGING) && !((t.fx ?? 0) & FLAG_FROZEN);
    sk.spin += ((spinning ? 1 : 0) - sk.spin) * Math.min(1, dt * 6);
    const lift = Math.min(1, speed / 2.5) * 0.5 + sk.spin;
    for (const g of sk.tails) {
      const side = g.userData.side as number;
      g.rotation.y = side * (0.12 + sk.spin * 0.5) + Math.sin(this.time * (9 + speed * 3) + t.id + side) * (0.1 + 0.15 * lift);
      g.rotation.z = 0.2 * lift; // up off the deck as the wind takes it
    }
    if (spinning && visible && Math.random() < 40 * dt) {
      const a = Math.random() * Math.PI * 2;
      this.glow.emit({ x: t.x + Math.cos(a) * 0.45, y: 0.1, z: t.y + Math.sin(a) * 0.45, vx: -Math.sin(a) * 2.2, vy: 0.8 + Math.random(), vz: Math.cos(a) * 2.2, life: 0.4, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0xffc0dc, grav: 3, drag: 1.5 });
    }
  }

  /** The star flies: a ring of pink and white sparkles bursts out along its six spokes, a twirl of ribbon on the floor. */
  skateStar(x: number, y: number, aim: number) {
    for (let k = 0; k < 6; k++) {
      const a = aim + (k * Math.PI) / 3;
      for (let i = 0; i < 6; i++) {
        const sp = 1.5 + i * 0.7;
        this.glow.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 0.6, vz: Math.sin(a) * sp, life: 0.35 + Math.random() * 0.2, s0: 0.08, s1: 0.01, c0: i % 2 ? 0xffffff : 0xff8ac0, c1: 0xc2185b, grav: 2, drag: 1.8 });
      }
    }
    this.floorMark((g) => {
      g.save();
      g.translate(x * PX, y * PX);
      g.strokeStyle = 'rgba(255,248,232,0.5)';
      g.lineWidth = 1.4;
      g.beginPath();
      for (let i = 0; i <= 40; i++) { const a = i * 0.32, r = (0.12 + i * 0.008) * PX; if (i) g.lineTo(Math.cos(a) * r, Math.sin(a) * r); else g.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.stroke();
      g.restore();
    });
  }

  // -------------------------------------------------------------- « Le Kangourou » (iteration 90)

  /** The Kangourou bounds along as it drives (on the screen only): its tail swings, its ears flop, a puff of dust as it lands. */
  private tankKangaroo(v: TankView, t: RTank, dt: number, visible: boolean) {
    const r = v.roo!;
    if (Number.isNaN(r.lx)) { r.lx = t.x; r.ly = t.y; }
    const moved = Math.hypot(t.x - r.lx, t.y - r.ly);
    r.lx = t.x; r.ly = t.y;
    const going = t.alive && moved > 0.002 && moved < 0.5 && !((t.fx ?? 0) & FLAG_FROZEN);
    r.amp += ((going ? 1 : 0) - r.amp) * Math.min(1, dt * 6);
    if (going) r.phase += moved * ROO_STRIDE * Math.PI;
    else if (r.amp < 0.05) r.phase = 0;
    r.flick = Math.max(0, r.flick - dt * 3);
    const s = Math.abs(Math.sin(r.phase));
    const h = t.alive ? s * ROO_HOP * r.amp + r.flick * r.flick * 0.12 : 0;
    v.root.position.y += h;
    r.tail.rotation.z = 0.3 - s * 0.45 * r.amp + Math.sin(this.time * 2 + t.id) * 0.05;
    for (const e of r.ears) e.rotation.x = (e.userData.side as number) * (0.62 + s * 0.2 * r.amp + r.flick * 0.35) + Math.sin(this.time * 3.3 + t.id) * 0.04;
    // a puff of dust each time it lands
    const low = s < 0.2;
    if (low && !r.landed && r.amp > 0.5 && visible) {
      for (let k = 0; k < 3; k++) this.smoke.emit({ x: t.x + (Math.random() - 0.5) * 0.4, y: 0.06, z: t.y + (Math.random() - 0.5) * 0.4, vx: (Math.random() - 0.5) * 0.9, vy: 0.3, vz: (Math.random() - 0.5) * 0.9, life: 0.45, s0: 0.06, s1: 0.16, c0: 0xd9c4a0, c1: 0xe8dcc8, drag: 2.5 });
    }
    r.landed = low;
  }

  /** It throws: a little jump, its ears flick back. */
  rooThrow(id: number) {
    const v = this.tanks.get(id);
    if (v?.roo) v.roo.flick = 1;
  }

  // -------------------------------------------------------------- « Le Lanceur » (iteration 88)

  /** The Lanceur's little top spins in its cradle (fast while it pulls the cord, FLAG_CHARGING), the T-handle pulled out; gone a moment after a launch. */
  private tankLauncher(v: TankView, t: RTank, dt: number) {
    const l = v.launcher!;
    const on = t.alive && !!((t.fx ?? 0) & FLAG_CHARGING);
    l.pull += ((on ? 1 : 0) - l.pull) * Math.min(1, dt * (on ? 5 : 14)); // pulled slowly, snaps back
    l.gone = Math.max(0, l.gone - dt);
    l.mini.visible = l.gone <= 0;
    l.mini.scale.setScalar(l.gone > 0 ? 0.01 : (l.base ?? 1) * Math.min(1, 0.6 + (1 - l.gone) * 0.4));
    l.mini.rotation.y += dt * (on ? 40 : 3);
    l.mini.rotation.z = on ? Math.sin(this.time * 31) * 0.06 : 0;
    // the cord runs from the cradle out of the turret's right side; the handle hangs at its end
    const len = 0.1 + l.pull * 0.22, z0 = 0.13;
    l.cord.scale.y = len;
    l.cord.position.set(-0.05, 0.19, z0 + len / 2);
    l.handle.position.set(-0.05, 0.19, z0 + len + 0.015);
    l.handle.rotation.z = on ? Math.sin(this.time * 18) * 0.15 : 0;
  }

  /** A Lanceur's moment (what 0 it pulls the cord, 1 the top flies from (x, y), 2 it drops back): a burst of brass sparks. */
  launchFx(x: number, y: number, by: number, what: number) {
    const v = this.tanks.get(by);
    if (what === 1 || what === 3) { // 3: « Le Grand Lanceur » (iteration 92), one more top of its fan
      if (v?.launcher) v.launcher.gone = v.info.kind === 'spinner' ? 0.7 : 1.4;
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2;
        this.glow.emit({ x, y: 0.3, z: y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.25 + Math.random() * 0.2, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: i % 2 ? LAUNCH_PINK : LAUNCH_BRASS, drag: 3, grav: 2 });
      }
      for (let i = 0; i < 6; i++) this.smoke.emit({ x, y: 0.05, z: y, vx: (Math.random() - 0.5) * 1.2, vy: 0.3, vz: (Math.random() - 0.5) * 1.2, life: 0.4, s0: 0.07, s1: 0.18, c0: 0xcbb08a, c1: 0xe8dcc8, drag: 2 });
    } else if (what === 2) this.spark(x, y);
  }

  // -------------------------------------------------------------- « L’Artificier » (iteration 71)

  /** The Artificier raises its lit firecracker over the turret while it gets ready to throw (FLAG_CHARGING), sparks flying. */
  private tankArtificer(v: TankView, t: RTank, visible: boolean) {
    const held = v.rockets!.userData.held as THREE.Group;
    const on = !!((t.fx ?? 0) & FLAG_CHARGING);
    held.visible = on;
    if (!on || !visible) return;
    held.rotation.set(0.25 * Math.sin(this.time * 9), 0, 0.5 + 0.1 * Math.sin(this.time * 13));
    held.updateMatrixWorld();
    const tip = new THREE.Vector3(0, 1, 0).applyMatrix4((held.userData.wick as THREE.Mesh).matrixWorld);
    for (let i = 0; i < 2; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.4;
      this.glow.emit({ x: tip.x, y: tip.y, z: tip.z, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.4, vz: Math.sin(a) * sp, life: 0.15 + Math.random() * 0.2, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: Math.random() < 0.5 ? 0xffb43d : 0xff5a2a, grav: 5, drag: 1.5 });
    }
  }

  /** The fuses of the firecrackers on the tanks' backs, as the events told them: tank id → [time it goes off, seconds it had]. */
  private crackerFuse = new Map<number, [number, number]>();
  private crackerViews = new Map<number, { stick: THREE.Group; wick: THREE.Mesh; paper: THREE.MeshStandardMaterial; ring: THREE.Mesh; pop: number }>();

  /** A firecracker was stuck on, or handed over to, that tank with that many seconds of fuse (out of len). */
  crackerLit(id: number, left: number, len = CRACKER_FUSE) {
    this.crackerFuse.set(id, [this.time + left, len]);
    const v = this.crackerViews.get(id);
    if (v) v.pop = 1;
  }

  /** The firecrackers on the tanks' backs (FLAG_CRACKER): the wick burns down, the paper blinks once it hisses, a red ring at the tank's feet. */
  private syncCrackers(list: RTank[]) {
    const seen = new Set<number>();
    for (const t of list) {
      if (!t.alive || !((t.fx ?? 0) & FLAG_CRACKER)) continue;
      const tv = this.tanks.get(t.id);
      if (!tv) continue;
      seen.add(t.id);
      let v = this.crackerViews.get(t.id);
      if (!v) {
        const paper = crackerPaperMat.clone();
        const { stick, wick } = buildCracker(paper);
        stick.rotation.order = 'YXZ';
        const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: CRACKER_COLOR, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2;
        this.scene.add(stick, ring);
        v = { stick, wick, paper, ring, pop: 1 };
        this.crackerViews.set(t.id, v);
      }
      let f = this.crackerFuse.get(t.id);
      if (!f) { f = [this.time + CRACKER_FUSE, CRACKER_FUSE]; this.crackerFuse.set(t.id, f); }
      const left = Math.max(0, f[0] - this.time), u = Math.max(0, Math.min(1, left / f[1]));
      const hot = left <= CRACKER_WARN;
      const shown = tv.root.visible;
      v.stick.visible = v.ring.visible = shown;
      v.pop = Math.max(0, v.pop - 1 / 30);
      const x = tv.root.position.x, z = tv.root.position.z;
      v.stick.position.set(x, tv.root.position.y + 0.85 * tv.scale + v.pop * 0.25 + Math.sin(this.time * 4 + t.id) * 0.03, z);
      v.stick.scale.setScalar(2.8 * (1 + v.pop * 0.5) * (hot ? 1 + 0.08 * Math.sin(this.time * 30) : 1));
      v.stick.rotation.set(1.05 + 0.15 * Math.sin(this.time * 5), this.time * 1.4 + t.id, 0);
      v.wick.scale.y = 0.03 + 0.15 * u;
      v.paper.emissiveIntensity = hot ? 0.6 + 1.4 * (Math.sin(this.time * (10 + (1 - left / CRACKER_WARN) * 22)) > 0 ? 1 : 0) : 0.6;
      v.ring.position.set(x, 0.035, z);
      v.ring.scale.setScalar(0.75 * tv.scale * (1 + 0.1 * Math.sin(this.time * (hot ? 14 : 5))));
      (v.ring.material as THREE.MeshBasicMaterial).opacity = hot ? 0.75 : 0.4;
      if (!shown) continue;
      v.stick.updateMatrixWorld();
      const tip = new THREE.Vector3(0, 1, 0).applyMatrix4(v.wick.matrixWorld);
      const n = hot ? 3 : Math.random() < 0.6 ? 1 : 0;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * (hot ? 2.2 : 1.2);
        this.glow.emit({ x: tip.x, y: tip.y, z: tip.z, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.5, vz: Math.sin(a) * sp, life: 0.18 + Math.random() * 0.2, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: Math.random() < 0.5 ? 0xffb43d : 0xff5a2a, grav: 5, drag: 1.5 });
      }
    }
    for (const [id, v] of this.crackerViews) {
      if (seen.has(id)) continue;
      this.scene.remove(v.stick, v.ring);
      v.paper.dispose();
      (v.ring.material as THREE.Material).dispose();
      this.crackerViews.delete(id);
      this.crackerFuse.delete(id);
    }
  }

  /**
   * « La Sauterelle » (iteration 41): it crouches on its springs (FLAG_CHARGING), then flies along an arc to the ring
   * that marks its landing (the height comes from how far along its leap it is), legs stretched out, nose up then down.
   * Returns true in the air (no tread marks).
   */
  /**
   * « Le Veilleur » (iteration 47): its beam fans out on the floor from the lens, each ray stopped by the first wall,
   * warm yellow while it sweeps, red once it has caught someone (FLAG_SPOT); the lantern glows the same colour.
   */
  private tankWatcher(v: TankView, t: RTank, dt: number) {
    const L = v.lantern!;
    const on = t.alive && !(t.fx && t.fx & FLAG_FROZEN);
    L.beam.visible = on;
    const spot = !!((t.fx ?? 0) & FLAG_SPOT);
    L.red += ((spot ? 1 : 0) - L.red) * Math.min(1, dt * (spot ? 14 : 4));
    const r = L.red, pulse = spot ? 0.75 + Math.sin(this.time * 22) * 0.25 : 1;
    const c = this.tmpColor.setHex(0xffd648).lerp(new THREE.Color(0xff3a26), r);
    L.glass.emissive.copy(c);
    L.glass.emissiveIntensity = (1 + this.night * 1.2) * pulse;
    L.lens.color.copy(c).lerp(new THREE.Color(0xffffff), 0.35 * (1 - r));
    if (!on) return;
    const pos = L.pos, col = L.col, tiles = this.beamTiles;
    const ox = t.x + Math.cos(t.turret) * 0.18, oy = t.y + Math.sin(t.turret) * 0.18;
    const yb = 0.035;
    pos[0] = ox; pos[1] = yb; pos[2] = oy;
    // brighter by night, and much stronger once it has caught someone
    const a0 = (0.5 + 0.2 * r) * (1 + this.night * 0.3), a1 = 0.06 + 0.08 * r;
    col[0] = c.r; col[1] = c.g; col[2] = c.b; col[3] = Math.min(0.85, a0);
    for (let i = 0; i <= BEAM_RAYS; i++) {
      const ang = t.turret - WATCH_HALF + (i / BEAM_RAYS) * WATCH_HALF * 2;
      let len = WATCH_RANGE;
      if (tiles.length) {
        const seg = castRicochet(tiles, ox, oy, ang, 0, WATCH_RANGE)[0];
        if (seg) len = Math.min(WATCH_RANGE, Math.hypot(seg.x1 - seg.x0, seg.y1 - seg.y0) + 0.08);
      }
      if (i === BEAM_RAYS >> 1) L.reach = len;
      const k = (i + 1) * 3, kc = (i + 1) * 4;
      pos[k] = ox + Math.cos(ang) * len; pos[k + 1] = yb; pos[k + 2] = oy + Math.sin(ang) * len;
      // the light fades with distance: a ray cut short by a wall ends brighter
      const f = len / WATCH_RANGE;
      col[kc] = c.r; col[kc + 1] = c.g; col[kc + 2] = c.b; col[kc + 3] = a0 + (a1 - a0) * f;
    }
    const g = L.beam.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.color.needsUpdate = true;
  }

  /**
   * « Le Tortillard » (iteration 49): the wheels turn with the distance run, the chimney puffs smoke (more at speed),
   * and while it stands whistling (FLAG_CHARGING) clouds of white steam burst out at its feet.
   */
  private tankTrain(v: TankView, t: RTank, visible: boolean, dt: number) {
    if (v.trainX === undefined) { v.trainX = t.x; v.trainY = t.y; }
    const mx = t.x - v.trainX, my = t.y - (v.trainY ?? t.y);
    v.trainX = t.x; v.trainY = t.y;
    const run = (mx * Math.cos(t.body) + my * Math.sin(t.body)) / v.scale;
    for (const w of v.wheels!) w.rotation.y -= run / 0.11;
    if (!visible || !v.chimney || dt <= 0) return;
    const speed = Math.hypot(mx, my) / dt;
    const fx = t.fx ?? 0;
    const cx = t.x + Math.cos(t.body) * 0.3 * v.scale, cy = t.y + Math.sin(t.body) * 0.3 * v.scale;
    if (Math.random() < (2 + speed * 5) * dt) {
      this.smoke.emit({ x: cx, y: 0.78 * v.scale, z: cy, vx: -Math.cos(t.body) * speed * 0.3 + (Math.random() - 0.5) * 0.2, vy: 0.9 + Math.random() * 0.3, vz: -Math.sin(t.body) * speed * 0.3 + (Math.random() - 0.5) * 0.2, life: 1.1, s0: 0.12, s1: 0.42, c0: 0x9a9a9a, c1: 0xe6e6e6, drag: 1.2 });
    }
    if (fx & FLAG_CHARGING && Math.random() < 40 * dt) {
      const s = Math.random() < 0.5 ? -1 : 1;
      const px = -Math.sin(t.body) * s, py = Math.cos(t.body) * s;
      this.smoke.emit({ x: t.x + px * 0.45 + (Math.random() - 0.5) * 0.6, y: 0.12, z: t.y + py * 0.45 + (Math.random() - 0.5) * 0.6, vx: px * 1.6, vy: 0.4 + Math.random() * 0.4, vz: py * 1.6, life: 0.7, s0: 0.1, s1: 0.38, c0: 0xffffff, c1: 0xf2f2f2, drag: 2.4 });
    }
  }

  /** Is this tank in the beam of a Veilleur (any of them, whatever its side)? */
  private inLight(list: RTank[], o: RTank): boolean {
    for (const t of list) {
      if (t === o || !t.alive || !this.tanks.get(t.id)?.lantern) continue;
      const dx = o.x - t.x, dy = o.y - t.y, d = Math.hypot(dx, dy);
      if (d > WATCH_RANGE + 0.3 || d < 0.3) continue;
      let a = Math.atan2(dy, dx) - t.turret;
      a = Math.atan2(Math.sin(a), Math.cos(a));
      if (Math.abs(a) > WATCH_HALF + Math.asin(Math.min(1, 0.4 / d))) continue;
      const seg = this.beamTiles.length ? castRicochet(this.beamTiles, t.x, t.y, Math.atan2(dy, dx), 0, d)[0] : undefined;
      if (!seg || Math.hypot(seg.x1 - seg.x0, seg.y1 - seg.y0) >= d - 0.4) return true;
    }
    return false;
  }

  /** At night the Veilleurs' beams light the table for real (two spotlights, for the first two of them). */
  private watchLights(list: RTank[]) {
    let n = 0;
    if (this.night > 0) {
      // « Le phare » (iteration 73): the lighthouses' beams light the table for real
      for (let i = 0; i < this.beacons.length && n < this.beamLights.length; i++) {
        const bc = this.beacons[i], a = this.beaconAngles[i];
        if (a === undefined) continue;
        const sp = this.beamLights[n++];
        const dx = Math.cos(a), dy = Math.sin(a);
        sp.position.set(bc.x + dx * 0.2, BEACON_TOP, bc.y + dy * 0.2);
        sp.target.position.set(bc.x + dx * BEACON_REACH * 0.8, 0, bc.y + dy * BEACON_REACH * 0.8);
        sp.distance = BEACON_REACH + 2;
        sp.angle = BEACON_HALF * 0.85;
        sp.color.setHex(0xfff0c8);
        sp.intensity = 30 * this.night;
      }
      for (const t of list) {
        if (n >= this.beamLights.length) break;
        const v = this.tanks.get(t.id);
        if (!v?.lantern || !t.alive || !v.lantern.beam.visible) continue;
        const sp = this.beamLights[n++];
        sp.angle = WATCH_HALF * 1.1;
        const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
        sp.position.set(t.x + dx * 0.2, 0.9, t.y + dy * 0.2);
        const reach = v.lantern.reach;
        sp.target.position.set(t.x + dx * reach, 0, t.y + dy * reach);
        sp.distance = reach + 1.2; // the light stops at the wall it hits
        sp.color.setHex(0xfff0c0).lerp(this.tmpColor.setHex(0xff4a30), v.lantern.red);
        sp.intensity = 26 * this.night;
      }
      // « Le Tortillard » (iteration 49): the locomotive's headlamp lights the track ahead of it
      for (const t of list) {
        if (n >= this.beamLights.length) break;
        const v = this.tanks.get(t.id);
        if (!v?.chimney || !t.alive || !v.root.visible) continue;
        const sp = this.beamLights[n++];
        const dx = Math.cos(t.body), dy = Math.sin(t.body);
        sp.position.set(t.x + dx * 0.8, 0.85, t.y + dy * 0.8);
        sp.target.position.set(t.x + dx * 5, 0, t.y + dy * 5);
        sp.distance = 7;
        sp.angle = WATCH_HALF * 1.1;
        sp.color.setHex(0xffe2a0);
        sp.intensity = 24 * this.night;
      }
    }
    for (let i = n; i < this.beamLights.length; i++) this.beamLights[i].intensity = 0;
  }

  // ---------------------------------------------------------------- « Le Mécano » (iteration 51)

  /** A Mécano starts work on a wreck: a ring of ticks around it fills up as the work goes on. */
  startRepair(mech: number, wreck: number, x: number, y: number, dur: number) {
    this.stopRepair(mech);
    const ring = new THREE.Group();
    for (let i = 0; i < REPAIR_TICKS; i++) {
      const a = (i / REPAIR_TICKS) * Math.PI * 2 - Math.PI / 2;
      const m = new THREE.Mesh(mechGeo.tick, tickOffMat);
      m.position.set(Math.cos(a) * 0.62, 0.04, Math.sin(a) * 0.62);
      m.rotation.y = -a;
      ring.add(m);
    }
    ring.position.set(x, 0, y);
    this.scene.add(ring);
    this.repairs.set(mech, { wreck, x, y, t0: this.time, dur: Math.max(0.5, dur), ring });
  }

  stopRepair(mech: number) {
    const r = this.repairs.get(mech);
    if (!r) return;
    this.scene.remove(r.ring);
    this.repairs.delete(mech);
  }

  /** The wreck rolls again: a puff of dust, a little star of sparks, the ring goes. */
  repaired(wreck: number, x: number, y: number) {
    for (const [id, r] of this.repairs) if (r.wreck === wreck) this.stopRepair(id);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      this.smoke.emit({ x: x + Math.cos(a) * 0.3, y: 0.08, z: y + Math.sin(a) * 0.3, vx: Math.cos(a) * 1.3, vy: 0.3 + Math.random() * 0.3, vz: Math.sin(a) * 1.3, life: 0.5, s0: 0.08, s1: 0.22, c0: 0xd9c4a0, c1: 0xefe4cf, drag: 3 });
    }
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.5;
      this.glow.emit({ x, y: 0.5, z: y, vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.3, s0: 0.07, s1: 0.01, c0: 0xfff2a0, c1: 0xff9a30, drag: 1.5, grav: 6 });
    }
  }

  /** « La relève » (iteration 66): the player wrecks waiting for help, flat [tankId, percent…] from the snapshot. */
  syncRescues(flat: number[]) {
    const seen = new Set<number>();
    for (let i = 0; i + 1 < flat.length; i += 2) {
      seen.add(flat[i]);
      this.rescueK.set(flat[i], Math.max(0, Math.min(1, flat[i + 1] / 100)));
    }
    for (const id of [...this.rescueK.keys()]) if (!seen.has(id)) this.rescueK.delete(id);
    for (const [id, r] of this.rescueProps) if (!seen.has(id)) { this.scene.remove(r.g); r.zoneMat.dispose(); this.rescueProps.delete(id); }
  }

  /** Is this tank a wreck waiting for help right now (the HUD says so to its owner)? */
  awaitingRescue(id: number) { return this.rescueK.has(id); }

  /**
   * A player's wreck waiting for help: tilted and half sunk, a white flag waving over it, a pulsing circle in its colour
   * where a teammate must stand, and the green ticks lighting up as the work goes on (it straightens up with them).
   */
  private wreckAwaiting(v: TankView, t: RTank, dt: number) {
    const k = this.rescueK.get(t.id);
    if (k === undefined || v.fixing) {
      if (v.rescuing) { v.rescuing = false; v.root.rotation.set(0, 0, 0); }
      return;
    }
    let r = this.rescueProps.get(t.id);
    if (!r) {
      const g = new THREE.Group();
      const zoneMat = new THREE.MeshBasicMaterial({ color: v.info.color || RESCUE_COLOR, transparent: true, opacity: 0.5, depthWrite: false });
      const zone = new THREE.Mesh(rescueGeo.zone, zoneMat);
      zone.rotation.x = -Math.PI / 2;
      zone.position.y = 0.03;
      g.add(zone);
      const ticks: THREE.Mesh[] = [];
      for (let i = 0; i < REPAIR_TICKS; i++) {
        const a = (i / REPAIR_TICKS) * Math.PI * 2 - Math.PI / 2;
        const m = new THREE.Mesh(mechGeo.tick, tickOffMat);
        m.position.set(Math.cos(a) * 0.62, 0.04, Math.sin(a) * 0.62);
        m.rotation.y = -a;
        g.add(m);
        ticks.push(m);
      }
      const pole = new THREE.Mesh(rescueGeo.pole, rescuePoleMat);
      pole.position.set(0.12, 0.475, -0.1);
      g.add(pole);
      const cloth = new THREE.Mesh(rescueGeo.cloth, rescueClothMat);
      cloth.position.set(0.12, 0.82, -0.1);
      g.add(cloth);
      this.scene.add(g);
      r = { g, zone, zoneMat, cloth, ticks, k };
      this.rescueProps.set(t.id, r);
    }
    const busy = k > r.k + 1e-4; // the work goes on right now
    r.k = k;
    r.g.position.set(t.x, 0, t.y);
    r.g.visible = true;
    r.zoneMat.opacity = busy ? 0.75 : 0.32 + 0.22 * Math.sin(this.time * 5);
    r.zone.scale.setScalar(busy ? 1 : 1 + 0.04 * Math.sin(this.time * 5));
    r.cloth.rotation.y = Math.sin(this.time * 6 + t.id) * 0.5;
    r.cloth.position.y = 0.82 - 0.45 * k; // the flag comes down as the tank comes back
    const lit = Math.floor(k * REPAIR_TICKS + 1e-6);
    r.ticks.forEach((m, i) => { m.material = i < lit ? rescueOnMat : tickOffMat; });
    v.rescuing = true;
    v.root.visible = true;
    const shake = busy ? Math.sin(this.time * 32) * 0.035 : 0;
    v.root.position.set(t.x, -0.14 * (1 - k), t.y);
    v.root.rotation.set(0.42 * (1 - k) + shake, 0, 0.22 * (1 - k));
    if (busy && Math.random() < 0.4 * Math.min(1, dt * 60)) {
      const a = Math.random() * Math.PI * 2;
      this.glow.emit({ x: t.x + Math.cos(a) * 0.3, y: 0.3, z: t.y + Math.sin(a) * 0.3, vx: Math.cos(a) * 1.4, vy: 1 + Math.random() * 1.2, vz: Math.sin(a) * 1.4, life: 0.35, s0: 0.05, s1: 0.01, c0: 0xc8ffd8, c1: RESCUE_COLOR, drag: 1, grav: 5 });
    }
  }

  /** A dead tank: drawn half sunk and tilted while a Mécano works on it, straightening up as the ring fills. */
  private wreckUnderRepair(v: TankView, t: RTank) {
    let rep: { x: number; y: number; t0: number; dur: number; ring: THREE.Group } | undefined;
    for (const r of this.repairs.values()) if (r.wreck === t.id) { rep = r; break; }
    if (!rep) {
      if (v.fixing) { v.fixing = false; v.root.rotation.set(0, 0, 0); }
      return;
    }
    const k = Math.max(0, Math.min(1, (this.time - rep.t0) / rep.dur));
    v.fixing = true;
    v.root.visible = true;
    v.root.position.set(rep.x, -0.16 * (1 - k), rep.y);
    v.root.rotation.set(0.45 * (1 - k) + Math.sin(this.time * 30) * 0.03 * (1 - k), 0, 0.25 * (1 - k));
    const lit = Math.floor(k * REPAIR_TICKS);
    rep.ring.children.forEach((m, i) => { (m as THREE.Mesh).material = i < lit ? tickOnMat : tickOffMat; });
    if (Math.random() < 0.45) {
      const a = Math.random() * Math.PI * 2;
      this.glow.emit({ x: rep.x + Math.cos(a) * 0.25, y: 0.35, z: rep.y + Math.sin(a) * 0.25, vx: Math.cos(a) * 1.8, vy: 1.2 + Math.random() * 1.5, vz: Math.sin(a) * 1.8, life: 0.3 + Math.random() * 0.2, s0: 0.05, s1: 0.01, c0: 0xfff6c0, c1: 0xffa030, drag: 1, grav: 7 });
    }
  }

  /**
   * « L’Illusionniste » (iteration 58): its wand sways as it drives; wand raised (FLAG_CHARGING), it waves it in
   * circles, the star glows and sparkles, the hat lifts off the turret. Its mirages do exactly the same.
   */
  private tankConjurer(v: TankView, t: RTank, dt: number, visible: boolean) {
    const charging = !!((t.fx ?? 0) & FLAG_CHARGING);
    const w = v.wand!, hat = v.hat!;
    const ph = (v.decoy ? 0 : t.id) * 0.9; // (a mirage sways in step with... nobody in particular)
    const k = (w.userData.k = (w.userData.k ?? 0) + ((charging ? 1 : 0) - (w.userData.k ?? 0)) * Math.min(1, dt * 8)) as number;
    w.rotation.z = 0.5 + k * (0.7 + Math.sin(this.time * 16) * 0.35) + Math.sin(this.time * 3 + ph) * 0.06;
    w.rotation.y = 0.5 + k * Math.cos(this.time * 16) * 0.4;
    const star = w.userData.star as THREE.Mesh;
    star.rotation.x += dt * (1.5 + k * 12);
    (w.userData.mat as THREE.MeshStandardMaterial).emissiveIntensity = 0.3 + k * 1.6 + this.night * 0.6;
    hat.position.y = 0.16 + k * (0.12 + Math.abs(Math.sin(this.time * 9)) * 0.06);
    hat.rotation.x = k * Math.sin(this.time * 7) * 0.2;
    if (visible && charging && Math.random() < dt * 30) {
      const a = t.turret - Math.PI / 2;
      this.glow.emit({ x: t.x + Math.cos(a) * 0.3 + Math.cos(t.turret) * 0.3, y: 0.95, z: t.y + Math.sin(a) * 0.3 + Math.sin(t.turret) * 0.3, vx: (Math.random() - 0.5) * 1.6, vy: 0.6 + Math.random(), vz: (Math.random() - 0.5) * 1.6, life: 0.5, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: Math.random() < 0.5 ? 0xffd34d : 0xc9a7f2, drag: 1.5 });
    }
  }

  /** « L’Illusionniste » (iteration 58): the puff of the trick, where it stood, and a burst of stars on each of the three spots. */
  conjure(x: number, y: number, spots: number[]) {
    this.starPuff(x, y, 1.3);
    for (let i = 0; i + 1 < spots.length; i += 2) this.starPuff(spots[i], spots[i + 1], 1);
  }

  /** « Le Grand Illusionniste » (iteration 60): hit, it swaps places with a mirage, a trail of stars from one spot to the other. */
  swapPuff(x0: number, y0: number, x1: number, y1: number) {
    this.starPuff(x0, y0, 0.9);
    this.starPuff(x1, y1, 0.9);
    const n = Math.max(6, Math.round(Math.hypot(x1 - x0, y1 - y0) * 6));
    for (let i = 0; i <= n; i++) {
      const k = i / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
      const h = 0.6 + Math.sin(k * Math.PI) * 1.2;
      this.glow.emit({ x, y: h, z: y, vx: (Math.random() - 0.5) * 0.6, vy: 0.2 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.6, life: 0.5 + k * 0.35, s0: 0.1, s1: 0.01, c0: 0xffffff, c1: i % 2 ? 0xffd34d : 0xc9a7f2, drag: 1.5 });
    }
  }

  /** And when it falls, doves fly out of its hat, flapping off in every direction. */
  private doveList: { g: THREE.Group; wl: THREE.Object3D; wr: THREE.Object3D; vx: number; vy: number; vz: number; age: number; ph: number }[] = [];
  doves(x: number, y: number) {
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(doveGeo.body, doveMat);
      const head = new THREE.Mesh(doveGeo.head, doveMat);
      head.position.set(0.1, 0.045, 0);
      const beak = new THREE.Mesh(doveGeo.beak, beakMat);
      beak.position.set(0.15, 0.04, 0);
      const tail = new THREE.Mesh(doveGeo.tail, doveMat);
      tail.position.set(-0.09, 0.01, 0);
      const wl = new THREE.Group(), wr = new THREE.Group();
      wl.add(new THREE.Mesh(doveGeo.wing, doveMat));
      const m = new THREE.Mesh(doveGeo.wing, doveMat);
      m.rotation.y = Math.PI;
      wr.add(m);
      wl.position.set(0, 0.03, 0.03);
      wr.position.set(0, 0.03, -0.03);
      g.add(body, head, beak, tail, wl, wr);
      const a = (i / 8) * Math.PI * 2 + Math.random() * 0.5, sp = 1.4 + Math.random() * 1.2;
      g.position.set(x, 1.4, y);
      g.rotation.y = -a;
      g.scale.setScalar(2.6);
      this.scene.add(g);
      this.doveList.push({ g, wl, wr, vx: Math.cos(a) * sp, vy: 1.6 + Math.random() * 1, vz: Math.sin(a) * sp, age: 0, ph: Math.random() * 6 });
    }
  }

  private animateDoves(dt: number) {
    for (const d of this.doveList) {
      d.age += dt;
      d.g.position.x += d.vx * dt;
      d.g.position.y += d.vy * dt;
      d.g.position.z += d.vz * dt;
      d.vy = Math.max(0.3, d.vy - dt * 0.4);
      const f = Math.sin(d.age * 24 + d.ph) * 0.9;
      d.wl.rotation.x = -f;
      d.wr.rotation.x = f;
      d.g.position.y += Math.sin(d.age * 24 + d.ph) * dt * 0.4;
      if (d.age > 2.4) d.g.scale.setScalar(Math.max(0.01, 2.6 * (3 - d.age) / 0.6));
    }
    if (this.doveList.some((d) => d.age >= 3)) {
      for (const d of this.doveList) if (d.age >= 3) this.scene.remove(d.g);
      this.doveList = this.doveList.filter((d) => d.age < 3);
    }
  }

  /** A mirage dispelled (big) or a shell of stars bursting (small): lilac smoke and a shower of little stars. */
  starPuff(x: number, y: number, k: number) {
    for (let i = 0; i < 14 * k; i++) {
      const a = Math.random() * Math.PI * 2, sp = (0.5 + Math.random() * 1.6) * k;
      this.smoke.emit({ x: x + Math.cos(a) * 0.15, y: 0.35 + Math.random() * 0.3, z: y + Math.sin(a) * 0.15, vx: Math.cos(a) * sp, vy: 0.3 + Math.random() * 0.6, vz: Math.sin(a) * sp, life: 0.55 + Math.random() * 0.35, s0: 0.12 * k, s1: 0.4 * k, c0: 0xe9dcff, c1: 0xfaf6ff, drag: 3 });
    }
    for (let i = 0; i < 18 * k; i++) {
      const a = Math.random() * Math.PI * 2, sp = (1 + Math.random() * 2.4) * k;
      this.glow.emit({ x, y: 0.5, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.4 + Math.random() * 0.35, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: Math.random() < 0.5 ? 0xffd34d : 0xc9a7f2, drag: 2, grav: 4 });
    }
  }

  /** « Le Spectre » (iteration 56): its sheet floats and sways, puffs up when it fires (« Bouh ! »), and trails pale wisps. */
  private tankSpectre(v: TankView, t: RTank, dt: number, visible: boolean) {
    const g = v.sheet!;
    const ph = t.id * 1.7;
    const puff = v.recoil; // 1 right after a shot, fading out
    g.position.y = 0.1 + Math.sin(this.time * 2.6 + ph) * 0.035 + puff * 0.06;
    g.rotation.x = Math.sin(this.time * 1.9 + ph) * 0.08;
    g.rotation.z = Math.sin(this.time * 2.3 + ph * 0.5) * 0.06;
    g.scale.set(1 + puff * 0.12, 1 + puff * 0.22, 1 + puff * 0.12);
    const eyes = g.userData.eyes as THREE.MeshStandardMaterial;
    eyes.emissiveIntensity = Math.max(puff * 1.4, this.night * 0.7);
    if (visible && Math.random() < dt * 7) {
      this.glow.emit({ x: t.x + (Math.random() - 0.5) * 0.4, y: 0.6 + Math.random() * 0.2, z: t.y + (Math.random() - 0.5) * 0.4, vy: 0.25 + Math.random() * 0.3, life: 0.7, s0: 0.09, s1: 0.01, c0: 0xffffff, c1: 0x9fe8d8 });
    }
  }

  /** The Mécano's spanner: it bobs as it drives, and spins round while it works (a repair lost: its ring goes). */
  private tankMechanic(v: TankView, t: RTank, dt: number, visible: boolean) {
    const working = !!((t.fx ?? 0) & FLAG_REPAIR);
    const arm = v.spanner!.userData.arm as THREE.Group;
    if (working) arm.rotation.y += dt * 9;
    else {
      arm.rotation.y = arm.rotation.y % (Math.PI * 2);
      arm.rotation.y += -arm.rotation.y * Math.min(1, dt * 6);
      const r = this.repairs.get(t.id);
      if (r && this.time - r.t0 > 0.5) this.stopRepair(t.id); // driven off, or the wreck came back some other way
    }
    arm.position.y = 0.16 + (working ? Math.abs(Math.sin(this.time * 18)) * 0.05 : Math.sin(this.time * 4) * 0.012);
    if (working && visible && Math.random() < 0.5) {
      const a = t.turret;
      this.glow.emit({ x: t.x + Math.cos(a) * 0.35, y: 0.75, z: t.y + Math.sin(a) * 0.35, vx: (Math.random() - 0.5) * 1.5, vy: 1 + Math.random(), vz: (Math.random() - 0.5) * 1.5, life: 0.3, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: 0xffc040, drag: 1, grav: 6 });
    }
  }

  /** A patched tank (put back together by a Mécano): two crossed strips of plaster on its hull. */
  private addPatch(v: TankView) {
    const g = new THREE.Group();
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(mechGeo.strip, plasterMat);
      m.rotation.y = s * 0.7;
      g.add(m);
    }
    g.position.set(0.24, 0.38, 0.16);
    g.scale.setScalar(0.62);
    v.hull.add(g);
    v.patch = g;
  }

  private tankHopper(v: TankView, t: RTank, dt: number): boolean {
    const fx = t.fx ?? 0, air = !!(fx & FLAG_AIR), crouch = !!(fx & FLAG_CHARGING);
    let z = 0, p = 0;
    const L = v.leap;
    if (air && L) {
      const dx = L.x1 - L.x0, dy = L.y1 - L.y0, l2 = dx * dx + dy * dy;
      p = l2 > 0.01 ? Math.max(0, Math.min(1, ((t.x - L.x0) * dx + (t.y - L.y0) * dy) / l2)) : 0.5;
      z = Math.sin(Math.PI * p) * HOP_HEIGHT * (0.6 + 0.4 * Math.min(1, Math.sqrt(l2) / HOP_MAX));
    } else if (air) z = 0.5;
    v.root.position.y = z;
    v.squash = Math.max(0, (v.squash ?? 0) - dt * 4);
    const sy = crouch ? 0.8 + Math.sin(this.time * 34) * 0.025 : air ? 1.1 : 1 - Math.sin(v.squash * Math.PI) * 0.22;
    const sx = 1 + (1 - sy) * 0.6;
    v.root.scale.set(sx, sy, sx);
    poseLegs(v, air ? HOP_POSE.air : crouch ? HOP_POSE.crouch : HOP_POSE.rest);
    const pitch = air ? (0.5 - p) * 0.6 : 0;
    v.hull.rotation.z = pitch;
    v.turret.rotation.z = pitch;
    if (v.leapRing) {
      v.leapRing.visible = air;
      if (air) {
        const k = 0.85 - p * 0.35;
        v.leapRing.scale.set(k, k, k);
        (v.leapRing.material as THREE.MeshBasicMaterial).opacity = 0.7 + Math.sin(this.time * 18) * 0.2;
      }
    }
    if (crouch && Math.random() < 14 * dt) {
      const a = Math.random() * Math.PI * 2;
      this.smoke.emit({ x: t.x + Math.cos(a) * 0.4, y: 0.06, z: t.y + Math.sin(a) * 0.4, vx: Math.cos(a) * 0.5, vy: 0.3, vz: Math.sin(a) * 0.5, life: 0.4, s0: 0.05, s1: 0.13, c0: 0xd9c4a0, c1: 0xe8dcc8, drag: 2 });
    }
    if (!air) return false;
    v.lastMarkX = t.x; v.lastMarkY = t.y;
    if (v.alert) v.alert.visible = false;
    return true;
  }

  /** « La Sauterelle » (iteration 41) leaps: a puff of dust where it took off, and a ring where it will land. */
  hopShot(id: number, x0: number, y0: number, x1: number, y1: number) {
    const v = this.tanks.get(id);
    if (v) {
      v.leap = { x0, y0, x1, y1 };
      if (!v.leapRing) {
        v.leapRing = new THREE.Mesh(hopRingGeo, hopRingMat.clone());
        v.leapRing.rotation.x = -Math.PI / 2;
        v.leapRing.renderOrder = 2;
        this.scene.add(v.leapRing);
      }
      v.leapRing.position.set(x1, 0.05, y1);
      v.leapRing.visible = true;
    }
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.2;
      this.smoke.emit({ x: x0 + Math.cos(a) * 0.3, y: 0.08, z: y0 + Math.sin(a) * 0.3, vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 0.4, vz: Math.sin(a) * sp, life: 0.6, s0: 0.08, s1: 0.24, c0: 0xd9c4a0, c1: 0xefe4cf, drag: 2.5 });
    }
  }

  /** It lands: a bounce, a ring of dust and a little shake. */
  hopLand(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    if (v) { v.squash = 1; v.leap = undefined; if (v.leapRing) v.leapRing.visible = false; }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xe8d6b0, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.05, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.35, size: 0.9 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      this.smoke.emit({ x: x + Math.cos(a) * 0.35, y: 0.06, z: y + Math.sin(a) * 0.35, vx: Math.cos(a) * 1.6, vy: 0.25 + Math.random() * 0.3, vz: Math.sin(a) * 1.6, life: 0.55, s0: 0.08, s1: 0.22, c0: 0xd9c4a0, c1: 0xefe4cf, drag: 3 });
    }
    this.shake = Math.max(this.shake, 0.12);
  }

  /** The Grondeur: its cloud bobs and drifts; antenna up (charging), the cloud darkens, the rod ball blazes and sparks fly. */
  private tankThunder(v: TankView, t: RTank, dt: number) {
    const c = v.cloud!, charging = !!((t.fx ?? 0) & FLAG_CHARGING), rage = !!((t.fx ?? 0) & FLAG_RAGE);
    const boom = (c.userData.boom as number | undefined) ?? 0;
    c.position.y = 2.2 + Math.sin(this.time * 1.7 + t.id) * 0.08 + (charging ? 0.15 : 0);
    c.rotation.y = this.time * 0.25; // the cloud does not turn with the hull
    const k = 1 + boom * 0.25 + (charging ? Math.sin(this.time * 24) * 0.04 : 0);
    c.scale.set(k, k, k);
    if (boom > 0) c.userData.boom = Math.max(0, boom - dt * 3);
    const dark = charging ? 1 : rage ? 0.45 : 0;
    const cur = (c.userData.dark as number | undefined) ?? 0;
    const nd = cur + (dark - cur) * Math.min(1, dt * 6);
    c.userData.dark = nd;
    (c.userData.mat as THREE.MeshStandardMaterial).color.setRGB(0.87 - nd * 0.55, 0.89 - nd * 0.53, 0.94 - nd * 0.46);
    v.rodBall!.emissiveIntensity = charging ? 1.6 + Math.sin(this.time * 40) * 0.8 : 0.5 + Math.sin(this.time * 3) * 0.2;
    if ((charging || rage) && Math.random() < (charging ? 40 : 6) * dt) {
      const a = Math.random() * Math.PI * 2;
      this.glow.emit({ x: t.x + Math.cos(a) * 0.35, y: c.position.y - 0.2, z: t.y + Math.sin(a) * 0.35, vx: Math.cos(a) * 0.3, vy: -2.5 - Math.random() * 2, vz: Math.sin(a) * 0.3, life: 0.25, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: 0x7fb2ff, drag: 1 });
    }
  }

  /** The Foreur: the bit spins (wildly while it digs in); under the table only a bump of earth shows, ploughing a furrow. */
  private tankDrill(v: TankView, t: RTank, dt: number): boolean {
    const fx = t.fx ?? 0;
    const under = !!(fx & FLAG_BURROW), spinning = !!(fx & FLAG_CHARGING);
    v.bit!.rotation.x += dt * (spinning ? 40 : 9);
    if (spinning && Math.random() < 50 * dt) {
      // earth thrown up around the hull as it digs in
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.5;
      this.debris.emit({ x: t.x + Math.cos(a) * 0.5, y: 0.1, z: t.y + Math.sin(a) * 0.5, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 3, vz: Math.sin(a) * sp, life: 0.8, s0: 0.06 + Math.random() * 0.05, s1: 0.03, c0: 0x8a5a33, c1: 0x5e3b20, grav: 10, drag: 0.5 });
    }
    if (v.under !== under) {
      v.under = under;
      v.hull.visible = v.turret.visible = !under;
      v.mound!.visible = under;
      if (v.ring) v.ring.visible = !under;
    }
    if (!under) return false;
    if (v.alert) v.alert.visible = false;
    v.mound!.rotation.y += dt * 2;
    v.mound!.position.y = Math.sin(this.time * 18) * 0.03;
    v.mound!.scale.setScalar(1 + Math.sin(this.time * 9) * 0.06);
    this.shake = Math.max(this.shake, 0.05);
    if (Math.random() < 30 * dt) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({ x: t.x + Math.cos(a) * 0.4, y: 0.15, z: t.y + Math.sin(a) * 0.4, vx: Math.cos(a) * 1.2, vy: 1.5 + Math.random() * 2, vz: Math.sin(a) * 1.2, life: 0.6, s0: 0.05 + Math.random() * 0.05, s1: 0.03, c0: 0x8a5a33, c1: 0x5e3b20, grav: 10, drag: 0.5 });
    }
    if (Number.isNaN(v.lastMarkX)) { v.lastMarkX = t.x; v.lastMarkY = t.y; }
    if (Math.hypot(t.x - v.lastMarkX, t.y - v.lastMarkY) > 0.18) {
      const bx = t.x, by = t.y;
      // a furrow of loose earth on the paper
      this.floorMark((g) => {
        g.fillStyle = 'rgba(100,62,30,0.38)';
        for (let k = 0; k < 4; k++) {
          g.beginPath();
          g.arc(bx * PX + (Math.random() - 0.5) * 34, by * PX + (Math.random() - 0.5) * 34, 4 + Math.random() * 9, 0, Math.PI * 2);
          g.fill();
        }
      });
      v.lastMarkX = t.x; v.lastMarkY = t.y;
    }
    return true;
  }

  /** The Foreur goes under: a spray of earth and a hole on the paper. */
  dig(x: number, y: number) {
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3;
      this.debris.emit({ x, y: 0.2, z: y, vx: Math.cos(a) * sp, vy: 2.5 + Math.random() * 3.5, vz: Math.sin(a) * sp, life: 1 + Math.random() * 0.5, s0: 0.07 + Math.random() * 0.07, s1: 0.03, c0: 0x8a5a33, c1: 0x4a2d16, grav: 11, drag: 0.4 });
    }
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2;
      this.smoke.emit({ x, y: 0.2, z: y, vx: Math.cos(a) * 1.2, vy: 0.6, vz: Math.sin(a) * 1.2, life: 1.2, s0: 0.2, s1: 0.5, c0: 0x9a7650, c1: 0xcdb08a, drag: 2 });
    }
    this.shake = Math.max(this.shake, 0.2);
    this.floorMark((g) => this.paintHole(g, x, y, 0.55));
  }

  private paintHole(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
    const hg = g.createRadialGradient(x * PX, y * PX, 2, x * PX, y * PX, r * PX);
    hg.addColorStop(0, 'rgba(40,24,10,0.7)');
    hg.addColorStop(0.6, 'rgba(90,58,30,0.45)');
    hg.addColorStop(1, 'rgba(110,70,35,0)');
    g.fillStyle = hg;
    g.beginPath(); g.arc(x * PX, y * PX, r * PX, 0, Math.PI * 2); g.fill();
  }

  /** The ground shakes where the Foreur is about to burst out: a ring of cracks that tightens, earth hopping about. */
  quake(x: number, y: number, warn: number) {
    const mesh = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.04, y);
    mesh.scale.setScalar(DRILL_BLAST);
    const core = new THREE.Mesh(geo.disc, new THREE.MeshBasicMaterial({ color: 0x6b3f1c, transparent: true, opacity: 0, depthWrite: false }));
    core.rotation.x = -Math.PI / 2;
    core.position.set(x, 0.03, y);
    core.scale.setScalar(DRILL_BLAST);
    this.scene.add(mesh, core);
    this.quakes.push({ mesh, core, x, y, t: 0, max: warn });
  }

  private animateQuakes(dt: number) {
    for (let i = this.quakes.length - 1; i >= 0; i--) {
      const q = this.quakes[i];
      q.t += dt;
      const u = Math.min(1, q.t / q.max);
      if (q.t > q.max + 0.3) { this.dropQuake(i); continue; }
      const flick = 0.5 + 0.5 * Math.sin(this.time * (8 + u * 30));
      (q.mesh.material as THREE.MeshBasicMaterial).opacity = (0.35 + 0.5 * u) * (0.6 + 0.4 * flick);
      q.mesh.scale.setScalar(DRILL_BLAST * (1.2 - 0.2 * u + 0.03 * flick));
      (q.core.material as THREE.MeshBasicMaterial).opacity = 0.15 + 0.35 * u;
      this.shake = Math.max(this.shake, 0.06 + 0.12 * u);
      if (Math.random() < dt * (10 + u * 40)) {
        const a = Math.random() * Math.PI * 2, r = DRILL_BLAST * Math.random();
        this.debris.emit({ x: q.x + Math.cos(a) * r, y: 0.05, z: q.y + Math.sin(a) * r, vy: 1.5 + Math.random() * 2.5, life: 0.5, s0: 0.05 + Math.random() * 0.04, s1: 0.03, c0: 0x8a5a33, c1: 0x5e3b20, grav: 12 });
      }
    }
  }
  private dropQuake(i: number) {
    const q = this.quakes[i];
    this.scene.remove(q.mesh, q.core);
    (q.mesh.material as THREE.Material).dispose(); (q.core.material as THREE.Material).dispose();
    this.quakes.splice(i, 1);
  }

  /** It bursts out: a fountain of earth and wood, a big shock wave, a crater on the paper. */
  erupt(x: number, y: number) {
    for (let i = this.quakes.length - 1; i >= 0; i--) if (Math.hypot(this.quakes[i].x - x, this.quakes[i].y - y) < 0.6) this.dropQuake(i);
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 4.5;
      this.debris.emit({ x: x + Math.cos(a) * 0.3, y: 0.2, z: y + Math.sin(a) * 0.3, vx: Math.cos(a) * sp, vy: 4 + Math.random() * 6, vz: Math.sin(a) * sp, life: 1.3 + Math.random() * 0.8, s0: 0.07 + Math.random() * 0.1, s1: 0.04, c0: Math.random() < 0.2 ? 0xc98f55 : 0x8a5a33, c1: 0x4a2d16, grav: 12, drag: 0.35 });
    }
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2, s = Math.random() * 2.5;
      this.smoke.emit({ x, y: 0.3, z: y, vx: Math.cos(a) * s, vy: 0.8 + Math.random() * 1.5, vz: Math.sin(a) * s, life: 1.4 + Math.random(), s0: 0.25, s1: 0.7, c0: 0x8a6a48, c1: 0xcdb08a, drag: 2.2 });
    }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xffc080, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.08, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.5, size: DRILL_BLAST * 1.5 });
    this.flash.position.set(x, 1.2, y);
    this.flash.intensity = 35;
    this.flashT = 0.25;
    this.shake = Math.max(this.shake, 0.45);
    this.floorMark((g) => {
      this.paintHole(g, x, y, DRILL_BLAST);
      g.save();
      g.translate(x * PX, y * PX);
      g.strokeStyle = 'rgba(50,30,12,0.55)';
      g.lineCap = 'round';
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + Math.random() * 0.5, l = PX * (DRILL_BLAST * 0.8 + Math.random() * 0.5);
        g.lineWidth = 2 + Math.random() * 3;
        g.beginPath(); g.moveTo(Math.cos(a) * PX * 0.4, Math.sin(a) * PX * 0.4);
        g.lineTo(Math.cos(a + 0.2) * l * 0.6, Math.sin(a + 0.2) * l * 0.6);
        g.lineTo(Math.cos(a - 0.1) * l, Math.sin(a - 0.1) * l);
        g.stroke();
      }
      g.restore();
    });
  }

  /** Night: the enemy's lamp turns red and a « ! » pops above it while it has someone in sight. */
  private tankAlert(v: TankView, t: RTank, dt: number) {
    if (!v.alert) return;
    const on = this.night > 0.3 && !!((t.fx ?? 0) & FLAG_ALERT);
    if (on && !v.alert.visible) v.alertT = 0;
    v.alert.visible = on;
    v.lampMat.color.setHex(on ? LAMP_ALERT : LAMP_ENEMY);
    if (!on) return;
    v.alertT += dt;
    const u = Math.min(1, v.alertT / 0.25);
    const s = 0.62 * (u < 1 ? Math.sin(u * Math.PI * 0.75) * 1.25 : 1) * (1 + Math.sin(this.time * 6) * 0.04);
    v.alert.scale.set(s, s, s);
  }

  /** Hit flash, the boss's charging glow and its angry smoke. */
  private tankGlow(v: TankView, t: RTank, dt: number) {
    const fx = t.fx ?? 0;
    if (v.shieldMat) {
      v.shieldGlow = Math.max(0, (v.shieldGlow ?? 0) - dt * 3);
      v.shieldMat.emissiveIntensity = 0.2 + v.shieldGlow * 1.4;
    }
    v.hit = Math.max(0, v.hit - dt * 4);
    let glow = v.hit, col = 0xffffff;
    if (fx & FLAG_CHARGING) {
      glow = Math.max(glow, 0.45 + Math.sin(this.time * 30) * 0.35);
      col = v.wheels ? 0xfff0d0 : v.legs ? 0xb8e840 : v.cloud ? 0x4f8dff : v.hopper ? 0xffc040 : v.magnet ? 0x5fb0ff : v.tube ? 0xffa040 : 0xff5a20;
      if (v.wheels) glow *= 0.4; // the Tortillard whistles (its steam is drawn in tankTrain)
      else if (!v.legs && Math.random() < 60 * dt) {
        // sparks sucked into the hull
        const a = Math.random() * Math.PI * 2, d = 1.4 + Math.random() * 0.6;
        this.glow.emit({ x: t.x + Math.cos(a) * d, y: 0.5, z: t.y + Math.sin(a) * d, vx: -Math.cos(a) * d * 2.2, vz: -Math.sin(a) * d * 2.2, life: 0.4, s0: 0.03, s1: 0.1, c0: v.cloud ? 0xdcebff : 0xffd060, c1: v.cloud ? 0x3f7dff : 0xff4010 });
      }
    } else if (fx & FLAG_RAGE) {
      glow = Math.max(glow, 0.12 + Math.sin(this.time * 8) * 0.1);
      col = v.hit > 0.2 ? 0xffffff : 0xff2010;
      if (Math.random() < 12 * dt) {
        this.smoke.emit({ x: t.x + (Math.random() - 0.5) * 0.6, y: 0.7, z: t.y + (Math.random() - 0.5) * 0.6, vy: 0.9, life: 0.9, s0: 0.1, s1: 0.35, c0: 0x2a2a2a, c1: 0x777777, drag: 1.5 });
      }
    }
    if (glow <= 0.001 && !v.materials[0].emissiveIntensity) return;
    for (const m of v.materials) {
      m.emissive.setHex(col);
      m.emissiveIntensity = glow;
    }
  }

  /** The Aimant (iteration 27): its field glows on the floor while it is on, a ripple runs inward, caught shells circle above. */
  private tankMagnet(m: MagnetView, t: RTank, dt: number) {
    const fx = t.fx ?? 0;
    const on = fx & FLAG_MAGNET ? 1 : 0;
    const held = (fx >> MAGNET_HELD_SHIFT) & 7;
    m.on += (on - m.on) * Math.min(1, dt * 8);
    m.flash = Math.max(0, m.flash - dt * 3);
    const fm = m.field.material as THREE.MeshBasicMaterial, rm = m.ripple.material as THREE.MeshBasicMaterial;
    fm.opacity = m.on * (0.6 + Math.sin(this.time * 5) * 0.15) + m.flash * 0.3;
    const u = (this.time * 0.9 + t.id * 0.37) % 1;
    const rs = MAGNET_R * (1 - u * 0.85);
    m.ripple.scale.set(rs, rs, rs);
    rm.opacity = m.on * 0.55 * Math.sin(u * Math.PI);
    m.field.visible = m.ripple.visible = m.on > 0.02 || m.flash > 0.02;
    m.horseshoe.emissiveIntensity = m.on * (0.25 + Math.sin(this.time * 9) * 0.12) + m.flash;
    m.orbit.rotation.y += dt * (2 + held);
    for (let i = 0; i < m.held.length; i++) m.held[i].visible = i < held;
    m.orbit.position.y = 0.95 + Math.sin(this.time * 3) * 0.05;
    if (on && Math.random() < 22 * dt) {
      // blue sparks drawn in from the edge of the field
      const a = Math.random() * Math.PI * 2, d = MAGNET_R * (0.8 + Math.random() * 0.2);
      this.glow.emit({ x: t.x + Math.cos(a) * d, y: 0.12, z: t.y + Math.sin(a) * d, vx: -Math.cos(a) * d * 1.6, vz: -Math.sin(a) * d * 1.6, life: 0.5, s0: 0.05, s1: 0.015, c0: 0xffffff, c1: 0x5fb0ff, drag: 0.6 });
    }
  }

  /** The Aimant caught a shell: a blue snap where it struck. */
  magnetCatch(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    if (v?.magnet) v.magnet.flash = 1;
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 2.5;
      this.glow.emit({ x, y: 0.45, z: y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.25 + Math.random() * 0.2, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: 0x6fbaff, grav: 4, drag: 1.2 });
    }
  }

  /** The Aimant throws its shells back: a ring of blue light bursts from it. */
  magnetUnload(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    if (v) { v.recoil = 1; if (v.magnet) v.magnet.flash = 1; }
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2, sp = 4 + Math.random() * 1.5;
      this.glow.emit({ x, y: 0.3, z: y, vx: Math.cos(a) * sp, vy: 0.3, vz: Math.sin(a) * sp, life: 0.35, s0: 0.08, s1: 0.02, c0: 0xffffff, c1: 0x4f9dff, drag: 2 });
    }
    this.shake = Math.max(this.shake, 0.12);
  }

  /** A shell bounced off the Rempart's shield (iteration 22): the brass flares, a fan of sparks flies off. */
  deflect(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    if (v) { v.shieldGlow = 1; v.recoil = Math.max(v.recoil, 0.5); }
    const t = v ? v.root.position : undefined;
    const out = t ? Math.atan2(y - t.z, x - t.x) : Math.random() * Math.PI * 2;
    for (let i = 0; i < 16; i++) {
      const a = out + (Math.random() - 0.5) * 1.8, sp = 2.5 + Math.random() * 3;
      this.glow.emit({ x, y: 0.45, z: y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.22 + Math.random() * 0.2, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0xffc040, grav: 8, drag: 1 });
    }
    this.shake = Math.max(this.shake, 0.08);
  }

  /** A tough tank (the boss) took a hit. */
  hurt(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    if (v) { v.hit = 1; v.recoil = 1; }
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({
        x, y: 0.6, z: y, vx: Math.cos(a) * (1 + Math.random() * 2), vy: 2 + Math.random() * 3, vz: Math.sin(a) * (1 + Math.random() * 2),
        life: 1 + Math.random() * 0.5, s0: 0.05 + Math.random() * 0.04, s1: 0.02, c0: Math.random() < 0.3 ? 0xf2c14e : v ? enemyColor(v.info.kind) : ENEMY_COLORS.boss, c1: 0x2a2a2a, grav: 10, drag: 0.4,
      });
    }
    this.spark(x, y);
    this.shake = Math.max(this.shake, 0.15);
  }

  /** The boss's ring of shells: a flash and a shock wave. */
  volley(x: number, y: number) {
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.08, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.5, size: 2.2 });
    this.flash.position.set(x, 1.4, y);
    this.flash.intensity = 30;
    this.flashT = 0.2;
    this.shake = Math.max(this.shake, 0.2);
  }

  private tankBuffs(v: TankView, t: RTank, visible: boolean, dt: number) {
    const fx = t.fx ?? 0;
    const shield = !!(fx & BONUS_INFO.shield.flag);
    if (shield && !v.bubble) {
      v.bubble = new THREE.Mesh(geo.bubble, this.bubbleMat);
      v.bubble.position.y = 0.3;
      v.bubble.renderOrder = 2;
      v.root.add(v.bubble);
    }
    if (v.bubble) {
      v.bubble.visible = shield;
      const k = 1 + Math.sin(this.time * 5 + t.id) * 0.04;
      v.bubble.scale.set(k, k * 0.8, k);
    }
    this.tankPocketMagnet(v, t, visible, dt);
    this.tankUmbrella(v, t, visible, dt);
    if (!visible) return;
    if (fx & BONUS_INFO.turbo.flag && Math.random() < 40 * dt) {
      const bx = t.x - Math.cos(t.body) * 0.42, by = t.y - Math.sin(t.body) * 0.42;
      this.glow.emit({ x: bx + (Math.random() - 0.5) * 0.3, y: 0.15, z: by + (Math.random() - 0.5) * 0.3, vy: 0.4, life: 0.3, s0: 0.09, s1: 0.01, c0: 0xb8ff9a, c1: BONUS_INFO.turbo.color });
    }
    for (const kind of ['bounce', 'fan', 'heavy', 'ghost', 'remote', 'yoyo'] as const) {
      if (!(fx & BONUS_INFO[kind].flag) || Math.random() > 18 * dt) continue;
      const a = this.time * 3 + (kind === 'fan' ? Math.PI : kind === 'heavy' ? Math.PI / 2 : kind === 'ghost' ? -Math.PI / 2 : kind === 'remote' ? Math.PI / 4 : kind === 'yoyo' ? -Math.PI * 0.75 : 0);
      this.glow.emit({ x: t.x + Math.cos(a) * 0.5, y: 0.55, z: t.y + Math.sin(a) * 0.5, vy: 0.5, life: 0.45, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: BONUS_INFO[kind].color });
    }
  }

  /**
   * « L’Aimant de poche » (iteration 104): while the bonus lasts, a red horseshoe floats and turns over the tank, its field
   * glows as a red ring on the floor, ripples run outward (the opposite of the Aimant's) and sparks fly off its edge.
   */
  private tankPocketMagnet(v: TankView, t: RTank, visible: boolean, dt: number) {
    const on = (t.fx ?? 0) & BONUS_INFO.magnet.flag ? 1 : 0;
    if (!on && !v.pmag) return;
    if (!v.pmag) {
      const shoe = buildPocketMagnet();
      shoe.position.y = 1.0;
      const field = new THREE.Mesh(pmagGeo.field, new THREE.MeshBasicMaterial({ color: BONUS_INFO.magnet.color, transparent: true, opacity: 0, depthWrite: false }));
      field.rotation.x = -Math.PI / 2;
      field.position.y = 0.04;
      const ripple = new THREE.Mesh(magnetGeo.ripple, new THREE.MeshBasicMaterial({ color: 0xff8a96, transparent: true, opacity: 0, depthWrite: false }));
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.y = 0.045;
      v.root.add(shoe, field, ripple);
      v.pmag = { shoe, field, ripple, on: 0 };
    }
    const m = v.pmag;
    m.on += (on - m.on) * Math.min(1, dt * 8);
    const show = visible && m.on > 0.02;
    m.shoe.visible = m.field.visible = m.ripple.visible = show;
    if (!show) return;
    m.shoe.scale.setScalar(m.on);
    m.shoe.rotation.y += dt * 2.2;
    m.shoe.position.y = 1.0 + Math.sin(this.time * 3 + t.id) * 0.06;
    (m.field.material as THREE.MeshBasicMaterial).opacity = m.on * (0.5 + Math.sin(this.time * 6) * 0.15);
    const u = (this.time * 0.8 + t.id * 0.29) % 1;
    const rs = REPEL_R * (0.2 + u * 0.8);
    m.ripple.scale.set(rs, rs, rs);
    (m.ripple.material as THREE.MeshBasicMaterial).opacity = m.on * 0.5 * Math.sin(u * Math.PI);
    if (on && Math.random() < 16 * dt) {
      const a = Math.random() * Math.PI * 2, d = REPEL_R * (0.9 + Math.random() * 0.1);
      this.glow.emit({ x: t.x + Math.cos(a) * d, y: 0.12, z: t.y + Math.sin(a) * d, vx: Math.cos(a) * 1.4, vz: Math.sin(a) * 1.4, life: 0.4, s0: 0.05, s1: 0.012, c0: 0xffffff, c1: BONUS_INFO.magnet.color, drag: 0.8 });
    }
  }

  /**
   * « Le Parapluie » (iteration 110): while the bonus lasts, a striped umbrella opens in front of the turret (it turns
   * with it), a little drizzle falls on it, and it spins and wobbles when a shell bounces off.
   */
  private tankUmbrella(v: TankView, t: RTank, visible: boolean, dt: number) {
    const on = t.alive && (t.fx ?? 0) & BONUS_INFO.umbrella.flag ? 1 : 0;
    if (!on && !v.umb) return;
    if (!v.umb) {
      const { g, canopy } = buildUmbrella();
      g.position.set(0.34, 0.32, 0);
      v.turret.add(g);
      v.umb = { g, canopy, on: 0, spin: 0, wob: 0 };
    }
    const u = v.umb;
    u.on += (on - u.on) * Math.min(1, dt * (on ? 7 : 10));
    u.g.visible = visible && u.on > 0.02;
    if (!u.g.visible) return;
    // it opens like a real one: the panels spread out from a closed bundle, then a little bounce
    const open = Math.min(1, u.on * 1.15);
    u.canopy.scale.set(0.15 + open * 0.85, 1 + (1 - open) * 1.4, 0.15 + open * 0.85);
    u.g.scale.setScalar(Math.min(1, u.on * 1.6));
    u.spin = Math.max(0, u.spin - dt * 1.6);
    u.wob = Math.max(0, u.wob - dt * 3);
    u.canopy.rotation.y += dt * (0.6 + u.spin * 14);
    u.g.rotation.x = Math.sin(this.time * 22) * u.wob * 0.35;
    u.g.rotation.y = Math.sin(this.time * 2.3 + t.id) * 0.06;
    if (on && Math.random() < 14 * dt) { // a little drizzle that bounces off the canopy
      const a = t.turret + (Math.random() - 0.5) * 1.6, d = 0.2 + Math.random() * 0.5;
      this.glow.emit({ x: t.x + Math.cos(a) * d, y: 1.9, z: t.y + Math.sin(a) * d, vy: -3.2, life: 0.42, s0: 0.035, s1: 0.025, c0: 0xcfe6ff, c1: 0x6fb2ff });
    }
  }

  /** « Le Parapluie » (iteration 110): a shell bounces off an umbrella's canopy, a splash of blue and white drops. */
  brolly(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    if (v?.umb) { v.umb.spin = 1; v.umb.wob = 1; }
    if (v) v.recoil = Math.max(v.recoil, 0.6);
    const t = v ? v.root.position : undefined;
    const out = t ? Math.atan2(y - t.z, x - t.x) : Math.random() * Math.PI * 2;
    for (let i = 0; i < 18; i++) {
      const a = out + (Math.random() - 0.5) * 2.4, sp = 1.5 + Math.random() * 3;
      this.glow.emit({ x, y: 0.55, z: y, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 2.6, vz: Math.sin(a) * sp, life: 0.3 + Math.random() * 0.25, s0: 0.07, s1: 0.015, c0: i % 2 ? 0xffffff : 0x9ccdff, c1: BONUS_INFO.umbrella.color, grav: 7, drag: 1 });
    }
    this.shake = Math.max(this.shake, 0.06);
  }

  /** « L’Aimant de poche » (iteration 104): a shell bends away from a field, a crackle of red and white sparks where it was. */
  repelSpark(x: number, y: number) {
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.2 + Math.random() * 2;
      this.glow.emit({ x, y: 0.45, z: y, vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 1.6, vz: Math.sin(a) * sp, life: 0.25 + Math.random() * 0.2, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: BONUS_INFO.magnet.color, grav: 4, drag: 1.2 });
    }
  }

  /**
   * « Gel » (iteration 29): a frozen tank sits in an ice cube that pops up around it, glints, and shatters when the tank is
   * destroyed. The cube lives in the scene, not in the tank, so it shows even an invisible tank (or one hidden in a tunnel).
   */
  private tankIce(v: TankView, t: RTank, dt: number) {
    const frozen = t.alive && !!((t.fx ?? 0) & FLAG_FROZEN) && !v.under && !this.lostInFog(t, v);
    if (this.petardOn || this.chairsOn || this.hideOn || (frozen && !!((t.fx ?? 0) & FLAG_DIZZY))) {
      // « Le pétard » (iteration 61), « Les toupies » (iteration 87): no ice cube, a dazed tank sees stars (a little ring of them spins round its turret)
      if (frozen && v.root.visible) {
        for (let k = 0; k < 2; k++) {
          const a = this.time * 9 + t.id + k * Math.PI;
          this.glow.emit({ x: v.root.position.x + Math.cos(a) * 0.34 * v.scale, y: 0.78 * v.scale + Math.sin(this.time * 6 + k) * 0.04, z: v.root.position.z + Math.sin(a) * 0.34 * v.scale, life: 0.22, s0: 0.11, s1: 0.02, c0: 0xffffff, c1: k ? 0xffd34d : 0xfff3a0 });
        }
      }
      if (v.ice) v.ice.visible = false;
      return;
    }
    // « Le Lance-bulles » (iteration 112): floating in a soap bubble, not an ice cube
    const soaped = frozen && !!((t.fx ?? 0) & FLAG_BUBBLE);
    if (soaped && !v.soap) { v.soap = buildSoap(); this.scene.add(v.soap); }
    if (v.soap) {
      if (soaped) {
        if (!v.soap.visible || v.soapT === undefined) { v.soapT = 0; v.soap.visible = true; }
        v.soapT += dt;
        const grow = Math.min(1, v.soapT / 0.16), k = v.scale * 0.62 * (0.6 + 0.4 * grow) * (1 + Math.sin(this.time * 7 + t.id) * 0.03);
        v.soap.scale.set(k, k * (1 - Math.sin(this.time * 7 + t.id) * 0.04), k);
        v.soap.position.set(t.x, 0.3 * v.scale + this.soapLift(v), t.y);
        (v.soap.userData.swirl as THREE.Group).rotation.y += dt * 1.4;
        (v.soap.userData.rim as THREE.Mesh).quaternion.copy(this.camera.quaternion);
      } else if (v.soap.visible) { v.soap.visible = false; v.soapT = undefined; }
    }
    if (soaped) { if (v.ice) v.ice.visible = false; if (v.net) v.net.visible = false; return; }
    // « Le Pêcheur » (iteration 74): caught in a net, not an ice cube
    const netted = frozen && !!((t.fx ?? 0) & FLAG_NETTED);
    if (netted && !v.net) { v.net = buildNetDome(0.55); this.scene.add(v.net); }
    if (v.net) {
      if (netted) {
        if (!v.net.visible || v.netT === undefined) { v.netT = 0; v.net.visible = true; v.net.rotation.y = Math.random() * Math.PI; }
        v.netT += dt;
        const k = v.scale * (v.netT < 0.18 ? 1.6 - v.netT * 3.3 : 1 + Math.sin(this.time * 14 + t.id) * 0.025); // it drops over the tank, then shakes as it struggles
        v.net.scale.set(k, k * (v.netT < 0.18 ? 0.6 + v.netT * 2.2 : 1), k);
        v.net.position.set(t.x, 0, t.y);
      } else if (v.net.visible) { v.net.visible = false; v.netT = undefined; }
    }
    if (netted) { if (v.ice) v.ice.visible = false; return; }
    if (frozen && !v.ice) {
      const g = new THREE.Group();
      const cube = new THREE.Mesh(geo.ice, this.cubeMat);
      cube.renderOrder = 3;
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo.ice, 30), this.iceEdgeMat);
      g.add(cube, edges);
      g.position.y = 0.36;
      this.scene.add(g);
      v.ice = g;
    }
    if (!v.ice) return;
    if (frozen) {
      if (!v.ice.visible || v.iceT === undefined) {
        v.iceT = 0;
        v.ice.visible = true;
        v.ice.rotation.y = Math.random() * 0.6 - 0.3;
      }
      v.iceT += dt;
      const k = v.scale * Math.min(1, 0.3 + v.iceT * 5) * (1 + Math.sin(this.time * 3 + t.id) * 0.015);
      v.ice.scale.set(k, k, k);
      v.ice.position.x = t.x; v.ice.position.z = t.y;
      if (Math.random() < 5 * dt) this.glow.emit({ x: t.x + (Math.random() - 0.5) * 0.8 * v.scale, y: 0.3 + Math.random() * 0.5, z: t.y + (Math.random() - 0.5) * 0.7 * v.scale, life: 0.35, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: 0x9fdcff });
    } else if (v.ice.visible) {
      v.ice.visible = false;
      v.iceT = undefined;
      if (!t.alive) this.thaw(v.ice.position.x, v.ice.position.z, true); // shattered with its tank
    }
  }

  /** Frost spreading from the one who grabbed the « Gel » crate. */
  frostWave(x: number, y: number) {
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xbfeaff, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.07, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.7, size: 7 });
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 7;
      this.glow.emit({ x, y: 0.3 + Math.random() * 0.4, z: y, vx: Math.cos(a) * sp, vy: Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.6 + Math.random() * 0.5, s0: 0.1, s1: 0.02, c0: 0xffffff, c1: 0x8fd0ff, drag: 2.5 });
    }
    this.flashT = Math.max(this.flashT, 0.12);
  }

  /** An ice cube cracks: shards and glitter (more of them when it shatters with its tank). */
  thaw(x: number, y: number, big = false) {
    for (let i = 0; i < (big ? 30 : 16); i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * (big ? 3.5 : 2);
      this.debris.emit({
        x: x + Math.cos(a) * 0.3, y: 0.4, z: y + Math.sin(a) * 0.3, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 3, vz: Math.sin(a) * sp,
        life: 0.7 + Math.random() * 0.5, s0: 0.06 + Math.random() * 0.06, s1: 0.03, c0: 0xeaf8ff, c1: 0x9fd6f5, grav: 10, drag: 0.4,
      });
    }
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.5 + Math.random() * 2;
      this.glow.emit({ x, y: 0.5, z: y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random() * 1.5, vz: Math.sin(a) * sp, life: 0.4, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: 0xbfeaff, drag: 2 });
    }
  }

  /** Steel tanks: the plates stay on while they have two hit points, fly off at the first hit, then the bare tank smokes. */
  private tankArmor(v: TankView, t: RTank, visible: boolean, dt: number) {
    const on = (t.hp ?? 2) > 1;
    const armor = v.armor!;
    const collar = armor.userData.collar as THREE.Object3D | undefined;
    if (armor.visible !== on) {
      armor.visible = on;
      if (collar) collar.visible = on;
      if (!on && v.armorSeen) this.shedArmor(t.x, t.y, t.body);
    }
    v.armorSeen = true;
    if (!on && visible && Math.random() < 9 * dt) {
      this.smoke.emit({ x: t.x + (Math.random() - 0.5) * 0.3, y: 0.5, z: t.y + (Math.random() - 0.5) * 0.3, vy: 0.7, life: 0.9, s0: 0.06, s1: 0.2, c0: 0x6b6f78, c1: 0xa9adb5, drag: 1.2 });
    }
  }

  /** The armour of a steel tank flies off: shiny plates, rivets and sparks. */
  shedArmor(x: number, y: number, body: number) {
    for (let i = 0; i < 22; i++) {
      const a = body + (Math.random() - 0.5) * Math.PI * 2;
      const sp = 1.5 + Math.random() * 2.8;
      this.debris.emit({
        x, y: 0.35, z: y, vx: Math.cos(a) * sp, vy: 2.5 + Math.random() * 3.5, vz: Math.sin(a) * sp,
        life: 1.2 + Math.random() * 0.6, s0: 0.07 + Math.random() * 0.07, s1: 0.04, c0: Math.random() < 0.25 ? 0x3c4552 : 0xb9c8da, c1: 0x6d7a8a, grav: 11, drag: 0.3,
      });
    }
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 4;
      this.glow.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 3, vz: Math.sin(a) * sp, life: 0.25 + Math.random() * 0.3, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0xffc060, grav: 9, drag: 1.2 });
    }
    this.shake = Math.max(this.shake, 0.2);
  }

  syncBonuses(list: RBonus[]) {
    const seen = new Set<number>();
    for (const b of list) {
      const kind = BONUS_KINDS[b.kind];
      if (!kind) continue; // unknown kind from a newer server: just don't draw it
      seen.add(b.id);
      let c = this.crates.get(b.id);
      const tint = b.gold ? GOLD : BONUS_INFO[kind].color;
      if (!c) {
        let mat = this.crateMats.get(b.gold ? 'gold' : kind);
        if (!mat) {
          // the golden crate (iteration 37): gilded wood that shines
          mat = b.gold ? new THREE.MeshStandardMaterial({ color: 0xffd45a, emissive: 0x8a5a00, emissiveIntensity: 0.55, metalness: 0.6, roughness: 0.3, map: crateTexture(kind) })
            : new THREE.MeshStandardMaterial({ map: crateTexture(kind), roughness: 0.7 });
          this.crateMats.set(b.gold ? 'gold' : kind, mat);
        }
        const root = new THREE.Group();
        const box = new THREE.Mesh(geo.crate, mat);
        box.castShadow = true;
        if (b.gold) box.scale.setScalar(1.35);
        if (kind === 'gift') box.add(giftBow()); // « Le Cadeau » (iteration 113): a big ribbon bow on the lid
        const halo = new THREE.Mesh(geo.halo, new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.7, depthWrite: false }));
        halo.rotation.x = -Math.PI / 2;
        halo.position.y = 0.02;
        if (b.gold) halo.scale.setScalar(1.6);
        const beam = new THREE.Mesh(geo.beam, new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
        beam.position.y = 0.9;
        if (b.gold) beam.scale.set(1.6, 2.2, 1.6);
        root.add(box, halo, beam);
        root.position.set(b.x, 0, b.y);
        this.scene.add(root);
        c = { root, box, halo, beam, born: this.time, x: b.x, y: b.y, kind };
        this.crates.set(b.id, c);
      }
      const far = Math.abs(b.x - c.root.position.x) + Math.abs(b.y - c.root.position.z) > 1; // and so do the crates
      c.root.position.x += (b.x - c.root.position.x) * (far ? 1 : 0.5);
      c.root.position.z += (b.y - c.root.position.z) * (far ? 1 : 0.5);
      c.x = b.x; c.y = b.y;
      const age = this.time - c.born;
      const fall = Math.max(0, 1 - age / 0.45);
      c.box.position.y = 0.36 + Math.sin(this.time * 2.6 + b.id) * 0.05 + fall * fall * 4;
      c.box.rotation.y = this.time * 1.4 + b.id;
      c.box.rotation.x = fall * 1.5;
      const pulse = 0.5 + Math.sin(this.time * 4 + b.id) * 0.2;
      (c.halo.material as THREE.MeshBasicMaterial).opacity = b.blink ? (Math.sin(this.time * 18) > 0 ? 0.7 : 0.1) : pulse;
      (c.beam.material as THREE.MeshBasicMaterial).opacity = (b.blink ? 0.08 : b.gold ? 0.3 : 0.16) * (1 - fall);
      c.box.visible = !b.blink || Math.sin(this.time * 18) > -0.6;
      if (Math.random() < (b.gold ? 0.4 : 0.06)) this.glow.emit({ x: b.x + (Math.random() - 0.5) * (b.gold ? 1 : 0.5), y: 0.2, z: b.y + (Math.random() - 0.5) * (b.gold ? 1 : 0.5), vy: b.gold ? 1.4 : 0.8, life: 0.6, s0: b.gold ? 0.08 : 0.05, s1: 0.01, c0: 0xffffff, c1: tint });
    }
    for (const [id, c] of this.crates) {
      if (!seen.has(id)) { this.removeCrate(c); this.crates.delete(id); }
    }
  }

  private removeCrate(c: CrateView) {
    this.scene.remove(c.root);
    (c.halo.material as THREE.Material).dispose();
    (c.beam.material as THREE.Material).dispose();
  }

  /** Burst of colour when a crate is picked up (or a shield breaks). */
  /** « L’Artificier » (iteration 71) is destroyed: its three rockets shoot up and burst into stars of red, gold and blue. */
  fireworks(x: number, y: number) {
    const cols = [0xff4b3a, 0xffc93a, 0x5aa8ff];
    for (let k = 0; k < 3; k++) {
      const bx = x + (k - 1) * 0.9 + (Math.random() - 0.5) * 0.4, bz = y + (Math.random() - 0.5) * 0.8, by = 3.2 + Math.random() * 0.9;
      // the trail of the rocket going up
      for (let i = 0; i < 8; i++) this.glow.emit({ x: x + ((bx - x) * i) / 8, y: 0.6 + ((by - 0.6) * i) / 8, z: y + ((bz - y) * i) / 8, vy: 0.2, life: 0.15 + i * 0.045, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: 0xffd080, drag: 1 });
      setTimeout(() => {
        for (let i = 0; i < 34; i++) {
          const a = Math.random() * Math.PI * 2, e = Math.acos(2 * Math.random() - 1), sp = 2.2 + Math.random() * 0.6;
          this.glow.emit({ x: bx, y: by, z: bz, vx: Math.cos(a) * Math.sin(e) * sp, vy: Math.cos(e) * sp, vz: Math.sin(a) * Math.sin(e) * sp, life: 0.7 + Math.random() * 0.4, s0: 0.12, s1: 0.02, c0: 0xffffff, c1: cols[k], drag: 2.2, grav: 1.5 });
        }
      }, 380 + k * 230);
    }
  }

  bonusBurst(x: number, y: number, color: number, big = false) {
    for (let i = 0; i < (big ? 36 : 26); i++) {
      const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 2.5;
      this.glow.emit({ x, y: 0.45, z: y, vx: Math.cos(a) * s, vy: 1 + Math.random() * 2.5, vz: Math.sin(a) * s, life: 0.4 + Math.random() * 0.3, s0: 0.1, s1: 0.01, c0: 0xffffff, c1: color, drag: 3, grav: 3 });
    }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.06, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.4, size: big ? 1.4 : 0.9 });
    if (big) this.shake = Math.max(this.shake, 0.12);
  }

  private shellMats = new Map<string, THREE.MeshStandardMaterial>();
  /** Player shells wear their shooter's colour (rockets keep a hot orange core). */
  private shellMat(color: number, rocket: boolean) {
    const key = `${color}:${rocket ? 1 : 0}`;
    let m = this.shellMats.get(key);
    if (!m) {
      const base = new THREE.Color(0xffffff).lerp(new THREE.Color(color), 0.7);
      m = new THREE.MeshStandardMaterial({ color: base, emissive: rocket ? new THREE.Color(0xff7a1a).lerp(new THREE.Color(color), 0.4) : new THREE.Color(color), emissiveIntensity: rocket ? 1.1 : 0.75, roughness: 0.3 });
      this.shellMats.set(key, m);
    }
    return m;
  }

  // « Le Pêcheur » (iteration 74): nets in flight, and the nets snagged on walls (they shrink away after a while)
  private netShots = new Map<number, THREE.Group>();
  private snags: { g: THREE.Group; t: number }[] = [];
  /** A net snags on a wall (or tears) at (x, y), flying at angle a: it hangs there a moment, then is gone. */
  snag(x: number, y: number, a: number) {
    const g = buildNetDisc(0.3);
    g.position.set(x - Math.cos(a) * 0.08, 0.35, y - Math.sin(a) * 0.08);
    g.rotation.set(0, -a, Math.PI / 2 - 0.25); // flattened against the wall it hit
    this.scene.add(g);
    this.snags.push({ g, t: 0 });
    for (let i = 0; i < 8; i++) {
      const b = Math.random() * Math.PI * 2, sp = 0.5 + Math.random() * 1.2;
      this.debris.emit({ x, y: 0.4, z: y, vx: Math.cos(b) * sp, vy: 1 + Math.random() * 1.5, vz: Math.sin(b) * sp, life: 0.5, s0: 0.04, s1: 0.02, c0: NET_COLOR, c1: 0xc9b37a, grav: 8, drag: 0.6 });
    }
  }
  /** A tank gets out of its net: bits of rope fly off. */
  unnet(x: number, y: number) {
    for (let i = 0; i < 14; i++) {
      const b = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2;
      this.debris.emit({ x: x + Math.cos(b) * 0.3, y: 0.4, z: y + Math.sin(b) * 0.3, vx: Math.cos(b) * sp, vy: 1.5 + Math.random() * 2, vz: Math.sin(b) * sp, life: 0.6 + Math.random() * 0.3, s0: 0.05, s1: 0.02, c0: i % 4 ? NET_COLOR : FLOAT_COLOR, c1: 0xc9b37a, grav: 9, drag: 0.5 });
    }
  }
  private syncNets(list: RBullet[], dt: number) {
    const seen = new Set<number>();
    for (const b of list) {
      if (!b.net) continue;
      seen.add(b.id);
      let g = this.netShots.get(b.id);
      if (!g) {
        g = buildNetDisc(0.34);
        g.userData.age = 0;
        this.scene.add(g);
        this.netShots.set(b.id, g);
      }
      g.userData.age += dt;
      const k = Math.min(1, 0.35 + g.userData.age * 4); // it opens as it leaves the barrel
      g.scale.setScalar(k);
      g.position.set(b.x, 0.5 + Math.sin(g.userData.age * 9) * 0.03, b.y);
      g.rotation.y += dt * 5;
      g.rotation.x = Math.sin(g.userData.age * 7) * 0.18;
    }
    for (const [id, g] of this.netShots) if (!seen.has(id)) { this.scene.remove(g); this.netShots.delete(id); }
    for (let i = this.snags.length - 1; i >= 0; i--) {
      const s = this.snags[i];
      s.t += dt;
      if (s.t > 2.6) s.g.scale.setScalar(Math.max(0.01, 1 - (s.t - 2.6) / 0.4));
      if (s.t > 3) { this.scene.remove(s.g); this.snags.splice(i, 1); }
    }
  }

  // « Le Quilleur » (iteration 77): the bowling balls rolling over the table
  private balls = new Map<number, { g: THREE.Group; x: number; y: number }>();
  private syncBalls(list: RBullet[]) {
    const seen = new Set<number>();
    for (const b of list) {
      if (!b.bowl) continue;
      seen.add(b.id);
      let v = this.balls.get(b.id);
      if (!v) {
        const g = b.snow ? buildSnowBall() : buildBall(); // « Le Grand Bonhomme » (iteration 107): a fallen ball of snow
        g.rotation.set(Math.random() * 3, Math.random() * 3, 0);
        this.scene.add(g);
        v = { g, x: b.x, y: b.y };
        this.balls.set(b.id, v);
      }
      const dx = b.x - v.x, dy = b.y - v.y, d = Math.hypot(dx, dy);
      if (d > 1e-4 && d < 1.5) {
        // roll: turn about the floor axis across its way, by the distance over the radius
        const axis = new THREE.Vector3(dy / d, 0, -dx / d);
        v.g.rotateOnWorldAxis(axis, -d / BOWL_R);
        if (b.snow) { if (Math.random() < d * 8) this.snowPuff(b.x - dx / d * BOWL_R, 0.05, b.y - dy / d * BOWL_R, 1); }
        else if (Math.random() < d * 6) this.smoke.emit({ x: b.x - dx / d * BOWL_R, y: 0.05, z: b.y - dy / d * BOWL_R, vy: 0.15, life: 0.5, s0: 0.08, s1: 0.2, c0: 0xd9c39a, c1: 0xefe3c8, drag: 2 });
      }
      v.x = b.x; v.y = b.y;
      v.g.position.set(b.x, BOWL_R, b.y);
    }
    for (const [id, v] of this.balls) if (!seen.has(id)) { this.scene.remove(v.g); this.balls.delete(id); }
  }
  /** A ball rolls into a tank: white and red skittle chips fly, a ring on the floor. */
  skittles(x: number, y: number) {
    for (let i = 0; i < 22; i++) {
      const b = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 2.5;
      this.debris.emit({ x, y: 0.4, z: y, vx: Math.cos(b) * sp, vy: 2 + Math.random() * 3, vz: Math.sin(b) * sp, life: 0.7 + Math.random() * 0.4, s0: 0.08, s1: 0.04, c0: i % 3 ? 0xfbf7ee : PIN_RED, c1: 0xe8e0d0, grav: 9, drag: 0.4 });
    }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: PIN_RED, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.06, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.35, size: 1.1 });
    this.shake = Math.max(this.shake, 0.08);
  }
  /** A ball stops and rolls apart: chunks of walnut. */
  splitBall(x: number, y: number) {
    for (let i = 0; i < 16; i++) {
      const b = Math.random() * Math.PI * 2, sp = 0.8 + Math.random() * 1.8;
      this.debris.emit({ x, y: BOWL_R, z: y, vx: Math.cos(b) * sp, vy: 1 + Math.random() * 2, vz: Math.sin(b) * sp, life: 0.6 + Math.random() * 0.4, s0: 0.09, s1: 0.05, c0: BOWL_COLOR, c1: 0x3a2414, grav: 9, drag: 0.5 });
    }
    this.smoke.emit({ x, y: 0.15, z: y, vy: 0.3, life: 0.8, s0: 0.25, s1: 0.5, c0: 0xd9c39a, c1: 0xefe3c8, drag: 2 });
  }
  /** A shell is spent on a ball: a little spark. */
  tonk(x: number, y: number) {
    for (let i = 0; i < 8; i++) {
      const b = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 1.5;
      this.glow.emit({ x, y: 0.35, z: y, vx: Math.cos(b) * sp, vy: 0.8 + Math.random(), vz: Math.sin(b) * sp, life: 0.25, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: 0xffc060, drag: 3 });
    }
  }

  // « Le Yo-yo » (iteration 80): the yo-yos out on their strings
  private yoyos = new Map<number, { g: THREE.Group; line: THREE.Mesh }>();
  private yoyoOwners = new Set<number>();
  private syncYoyos(list: RBullet[], dt: number) {
    const seen = new Set<number>();
    const owners = new Set<number>();
    for (const b of list) {
      if (!b.yoyo) continue;
      seen.add(b.id);
      let v = this.yoyos.get(b.id);
      if (!v) {
        const g = buildYoyo(1.3, b.color);
        g.rotation.x = -Math.PI / 2 + 0.35; // its face up toward the camera (a slight tilt): from above a yo-yo seen edge-on is a thin line
        const line = new THREE.Mesh(yoyoGeo.string, yoyoStringMat);
        this.scene.add(g, line);
        v = { g, line };
        this.yoyos.set(b.id, v);
      }
      v.g.position.set(b.x, 0.42, b.y);
      const spin = v.g.getObjectByName('spin');
      if (spin) spin.rotation.z -= dt * 26;
      const tank = b.owner !== undefined ? this.tanks.get(b.owner) : undefined;
      if (tank && tank.root.visible) {
        owners.add(b.owner!);
        const tp = tank.root.position;
        let dx = b.x - tp.x, dz = b.y - tp.z;
        const d = Math.hypot(dx, dz) || 1;
        dx /= d; dz /= d;
        const from = new THREE.Vector3(tp.x + dx * 0.55 * tank.scale, 0.46, tp.z + dz * 0.55 * tank.scale);
        const dir = new THREE.Vector3(b.x, 0.42, b.y).sub(from);
        const len = dir.length();
        v.line.visible = len > 0.05;
        v.line.position.copy(from);
        v.line.scale.set(1, Math.max(0.01, len), 1);
        v.line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      } else v.line.visible = false;
    }
    for (const [id, v] of this.yoyos) if (!seen.has(id)) { this.scene.remove(v.g, v.line); this.yoyos.delete(id); }
    // the yo-yo at the muzzle shows only when it is home
    if (owners.size || this.yoyoOwners.size) {
      for (const id of new Set([...owners, ...this.yoyoOwners])) {
        const tv = this.tanks.get(id);
        if (tv?.yoyo) tv.yoyo.visible = !owners.has(id);
      }
    }
    this.yoyoOwners = owners;
  }
  /** A yo-yo turns round at the end of its string: a little puff and a few cream sparks. */
  yoyoTurn(x: number, y: number) {
    for (let i = 0; i < 7; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.8 + Math.random() * 1.2;
      this.glow.emit({ x, y: 0.42, z: y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random(), vz: Math.sin(a) * sp, life: 0.3, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: YOYO_RED, drag: 3 });
    }
  }

  // « Le Boomerang » (iteration 89): the boomerangs in flight, spinning flat, a wisp of air behind
  private booms = new Map<number, THREE.Group>();
  private boomOwners = new Set<number>();
  private syncBooms(list: RBullet[], dt: number) {
    const seen = new Set<number>();
    const owners = new Set<number>();
    for (const b of list) {
      if (!b.boom) continue;
      seen.add(b.id);
      if (b.owner !== undefined) owners.add(b.owner);
      let g = this.booms.get(b.id);
      if (!g) {
        g = buildBoomerang(1.25, b.color ?? BOOM_TIP);
        this.scene.add(g);
        this.booms.set(b.id, g);
      }
      g.position.set(b.x, 0.42 + Math.sin(this.time * 9 + b.id) * 0.03, b.y);
      g.rotation.y += dt * 24;
      g.rotation.x = Math.sin(this.time * 5 + b.id) * 0.12; // a slight wobble, like a real one
      if (Math.random() < 40 * dt) this.smoke.emit({ x: b.x, y: 0.42, z: b.y, life: 0.3, s0: 0.05, s1: 0.015, c0: 0xf3e6cc, c1: b.color ?? BOOM_TIP });
    }
    for (const [id, g] of this.booms) if (!seen.has(id)) { this.scene.remove(g); this.booms.delete(id); }
    if (owners.size || this.boomOwners.size) {
      for (const id of new Set([...owners, ...this.boomOwners])) {
        const tv = this.tanks.get(id);
        if (tv?.boomRest) tv.boomRest.visible = !owners.has(id);
      }
    }
    this.boomOwners = owners;
  }
  /** A boomerang turns home: a little swirl of air. */
  boomTurn(x: number, y: number) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      this.glow.emit({ x: x + Math.cos(a) * 0.2, y: 0.42, z: y + Math.sin(a) * 0.2, vx: -Math.sin(a) * 1.4, vy: 0.3, vz: Math.cos(a) * 1.4, life: 0.3, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: 0xf3e6cc, drag: 3 });
    }
  }
  /** Caught: a burst of wood-coloured sparks in the thrower's colour. */
  boomCatch(x: number, y: number, color = BOOM_TIP) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 1.6;
      this.glow.emit({ x, y: 0.45, z: y, vx: Math.cos(a) * sp, vy: 0.9 + Math.random(), vz: Math.sin(a) * sp, life: 0.35, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: i % 2 ? color : BOOM_WOOD, drag: 3 });
    }
  }

  // « Le Lance-bulles » (iteration 112): soap bubbles floating over the table
  private soaps = new Map<number, THREE.Group>();
  /** How many soap bubbles are drawn right now, in the air or round a tank (the tools read it). */
  soapDrawn() { let n = this.soaps.size; for (const v of this.tanks.values()) if (v.soap?.visible) n++; return n; }
  /** How high a tank floats in its bubble (it rises as the bubble closes, then bobs). */
  private soapLift(v: TankView) {
    const t = v.soapT ?? 0;
    return v.scale * (Math.min(1, t / 0.35) * 0.22 + Math.sin(this.time * 2.6 + v.info.id) * 0.04);
  }
  private syncSoaps(list: RBullet[], dt: number) {
    const seen = new Set<number>();
    for (const b of list) {
      if (!b.bubble) continue;
      seen.add(b.id);
      let g = this.soaps.get(b.id);
      if (!g) {
        g = buildSoap();
        g.userData.age = 0;
        if (b.color !== undefined) { // a little ring of the blower's colour round its waist
          let tm = soapTags.get(b.color);
          if (!tm) { tm = new THREE.MeshBasicMaterial({ color: b.color, transparent: true, opacity: 0.45, depthWrite: false }); soapTags.set(b.color, tm); }
          const tag = new THREE.Mesh(soapGeo.band, tm);
          tag.rotation.x = Math.PI / 2;
          tag.scale.setScalar(1.01);
          g.add(tag);
        }
        this.scene.add(g);
        this.soaps.set(b.id, g);
      }
      const age = (g.userData.age as number) += dt;
      const r = BUBBLE_R * 1.2 * Math.min(1, 0.4 + age * 5) * (b.heavy ? 1.35 : 1);
      const wob = Math.sin(this.time * 9 + b.id) * 0.06;
      g.scale.set(r * (1 + wob), r * (1 - wob), r * (1 + wob * 0.5));
      g.position.set(b.x, 0.42 + Math.sin(this.time * 3 + b.id) * 0.05, b.y);
      (g.userData.swirl as THREE.Group).rotation.y += dt * 2;
      (g.userData.rim as THREE.Mesh).quaternion.copy(this.camera.quaternion);
      g.visible = !b.ghost || Math.floor(this.time * 20) % 2 === 0;
    }
    for (const [id, g] of this.soaps) if (!seen.has(id)) { this.scene.remove(g); this.soaps.delete(id); }
  }
  /** The Lance-bulles blows: a puff of suds out of its nozzle. */
  bubbleBlow(x: number, y: number, ang: number, color: number) {
    for (let i = 0; i < 7; i++) {
      const a = ang + (Math.random() - 0.5) * 1.2, sp = 0.6 + Math.random() * 1.2;
      this.glow.emit({ x, y: 0.42, z: y, vx: Math.cos(a) * sp, vy: 0.3 + Math.random() * 0.6, vz: Math.sin(a) * sp, life: 0.45, s0: 0.07, s1: 0.02, c0: 0xffffff, c1: i % 3 ? BUBBLE_TINT : color, drag: 3 });
    }
  }
  /** A bubble bursts (big: round a tank): a ring of droplets and a fine spray of suds. */
  bubbleBurst(x: number, y: number, color: number, big: boolean) {
    const n = big ? 22 : 12, h = big ? 0.45 : 0.42, rad = big ? 0.42 : BUBBLE_R;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.3, sp = (big ? 1.6 : 1) + Math.random();
      this.glow.emit({ x: x + Math.cos(a) * rad, y: h + (Math.random() - 0.5) * rad, z: y + Math.sin(a) * rad, vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.35 + Math.random() * 0.2, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: i % 3 === 0 ? color : i % 3 === 1 ? 0xff9ad8 : BUBBLE_TINT, grav: 3, drag: 2 });
    }
  }

  // « Le Tromblon » (iteration 103): glass marbles rolling on the table, a swirl of colour turning inside each
  private marbles = new Map<number, THREE.Group>();
  /** How many marbles are drawn right now (the tools read it). */
  marblesDrawn() { return this.marbles.size; }
  private syncMarbles(list: RBullet[], dt: number) {
    const seen = new Set<number>();
    for (const b of list) {
      if (!b.marble) continue;
      seen.add(b.id);
      let g = this.marbles.get(b.id);
      if (!g) {
        g = new THREE.Group();
        const roll = new THREE.Group();
        const tint = b.color ?? MARBLE_TINTS[b.id % MARBLE_TINTS.length];
        const ball = new THREE.Mesh(trombGeo.marble, marbleMat(tint));
        ball.castShadow = true;
        const swirl = new THREE.Mesh(trombGeo.swirl, swirlMat(MARBLE_TINTS[b.id % MARBLE_TINTS.length]));
        const swirl2 = new THREE.Mesh(trombGeo.swirl, swirlMat(0xffffff));
        swirl2.rotation.y = Math.PI / 2;
        swirl2.scale.setScalar(0.99);
        roll.add(ball, swirl, swirl2);
        if (b.heavy) roll.scale.setScalar(1.45); // « Gros calibre »
        g.add(roll);
        g.userData.roll = roll;
        this.scene.add(g);
        this.marbles.set(b.id, g);
      }
      const sp = Math.hypot(b.vx, b.vy);
      g.position.set(b.x, 0.14 + Math.max(0, Math.sin(this.time * 31 + b.id) * 0.015 * Math.min(1, sp / 6)), b.y);
      if (sp > 0.05) g.rotation.y = -Math.atan2(b.vy, b.vx);
      const roll = g.userData.roll as THREE.Group;
      roll.rotation.z -= (sp * dt) / 0.14; // it really rolls along
      if (b.ghost) roll.visible = Math.floor(this.time * 20) % 2 === 0;
      else roll.visible = true;
      if (sp > 4 && Math.random() < 14 * dt) this.glow.emit({ x: b.x, y: 0.12, z: b.y, life: 0.2, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: b.color ?? 0xbfe6ff }); // a glint of glass behind it
    }
    for (const [id, g] of this.marbles) if (!seen.has(id)) { this.scene.remove(g); this.marbles.delete(id); }
  }
  /** The Tromblon goes off: a puff of smoke out of its bell and a spray of glints along the fan. */
  marbleSpray(x: number, y: number, ang: number, color: number) {
    for (let i = 0; i < 6; i++) {
      const a = ang + (Math.random() - 0.5) * 0.9, sp = 1.2 + Math.random() * 1.8;
      this.smoke.emit({ x, y: 0.42, z: y, vx: Math.cos(a) * sp, vy: 0.3 + Math.random() * 0.5, vz: Math.sin(a) * sp, life: 0.4, s0: 0.08, s1: 0.2, c0: 0xe9e2d4, c1: 0xf6f3ee, drag: 5 });
    }
    for (let i = 0; i < 8; i++) {
      const a = ang + (Math.random() - 0.5) * 0.7, sp = 2 + Math.random() * 3;
      this.glow.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * sp, vy: 0.5 + Math.random(), vz: Math.sin(a) * sp, life: 0.25, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: i % 2 ? color : MARBLE_TINTS[i % MARBLE_TINTS.length], drag: 3 });
    }
  }
  /** A marble rolls to a stop: a tiny burst of glass glints. */
  marbleStop(x: number, y: number, color: number) {
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 0.9;
      this.glow.emit({ x, y: 0.12, z: y, vx: Math.cos(a) * sp, vy: 0.6 + Math.random() * 0.8, vz: Math.sin(a) * sp, life: 0.3, s0: 0.05, s1: 0.01, c0: 0xffffff, c1: i % 2 ? color : 0xbfe6ff, drag: 3 });
    }
  }

  // « L’Avion en papier » (iteration 121): paper planes gliding over the table, banking in their turns
  private planes = new Map<number, THREE.Group>();
  /** How many paper planes are drawn right now (the tools read it). */
  planesDrawn() { return this.planes.size; }
  private syncPlanes(list: RBullet[], dt: number) {
    const seen = new Set<number>();
    for (const b of list) {
      if (!b.plane) continue;
      seen.add(b.id);
      let g = this.planes.get(b.id);
      const head = Math.atan2(b.vy, b.vx);
      if (!g) {
        g = new THREE.Group();
        const p = b.fold ? buildPlane(FOLD_TIP, 1.6, foldPaper) : buildPlane(b.color ?? 0x9a8a6a, b.heavy ? 2 : 1.5); // « Le Plieur » (iteration 122): orange paper, red tips
        p.rotation.order = 'YXZ';
        g.add(p);
        g.userData.p = p;
        g.userData.head = head;
        g.userData.bank = 0;
        this.scene.add(g);
        this.planes.set(b.id, g);
      }
      const p = g.userData.p as THREE.Group;
      let turn = head - (g.userData.head as number);
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      g.userData.head = head;
      const rate = dt > 0 ? turn / dt : 0;
      const bank = (g.userData.bank as number) + (Math.max(-0.9, Math.min(0.9, rate * 0.3)) - (g.userData.bank as number)) * Math.min(1, dt * 8);
      g.userData.bank = bank;
      g.position.set(b.x, 0.5 + Math.sin(this.time * 4 + b.id) * 0.04, b.y);
      p.rotation.y = -head;
      p.rotation.x = bank; // it leans into its turns
      p.rotation.z = Math.sin(this.time * 6 + b.id) * 0.05;
      p.visible = !b.ghost || Math.floor(this.time * 20) % 2 === 0;
      if (Math.random() < 30 * dt) this.smoke.emit({ x: b.x - Math.cos(head) * 0.2, y: 0.5, z: b.y - Math.sin(head) * 0.2, life: b.fold ? 0.7 : 0.45, s0: b.fold ? 0.05 : 0.035, s1: 0.01, c0: 0xffffff, c1: b.fold ? FOLD_PAPER : b.color ?? 0xe8dcc0 }); // a faint trail of air behind it
    }
    if (this.foldMarks.size) {
      if (!list.some((b) => b.fold)) for (const m of this.foldMarks.values()) m.t = Math.min(m.t, 0.3); // no orange plane left in the air: the rings fade
      this.animateFoldMarks(dt);
    }
    for (const [id, g] of this.planes) if (!seen.has(id)) { this.scene.remove(g); this.planes.delete(id); }
  }
  /** A plane lands by itself: it glides down to the paper and a little puff of dust rises. */
  planeLand(x: number, y: number, color: number) {
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.4 + Math.random() * 0.6;
      this.smoke.emit({ x, y: 0.08, z: y, vx: Math.cos(a) * sp, vy: 0.2 + Math.random() * 0.3, vz: Math.sin(a) * sp, life: 0.5, s0: 0.06, s1: 0.16, c0: 0xf6efe0, c1: i % 3 ? 0xe8dcc0 : color, drag: 3 });
    }
  }
  /** A plane crumples on a wall: scraps of paper flutter down. */
  planeCrumple(x: number, y: number, color: number) {
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.8 + Math.random() * 1.6;
      this.glow.emit({ x, y: 0.5, z: y, vx: Math.cos(a) * sp, vy: 0.6 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.3, s0: 0.07, s1: 0.03, c0: 0xffffff, c1: i % 4 ? PLANE_PAPER : color, grav: 4, drag: 2 });
    }
  }

  syncBullets(list: RBullet[], dt: number) {
    this.syncPlanes(list, dt);
    this.syncNets(list, dt);
    this.syncBalls(list);
    this.syncYoyos(list, dt);
    this.syncBooms(list, dt);
    this.syncMarbles(list, dt);
    this.syncSoaps(list, dt);
    const seen = new Set<number>();
    for (const b of list) {
      if (b.net || b.bowl || b.yoyo || b.boom || b.marble || b.bubble || b.plane) continue;
      seen.add(b.id);
      let m = this.bullets.get(b.id);
      if (!m && b.candy) {
        // « La Piñata » (iteration 100): a wrapped sweet, its colour picked by its id, the wrapper twisted at both ends
        const mat = pinSweetMats[b.id % pinSweetMats.length];
        m = new THREE.Mesh(pinGeo.sweet, mat);
        for (const s of [-1, 1]) {
          const w = new THREE.Mesh(pinGeo.wrap, mat);
          w.position.y = s * 0.11;
          w.rotation.z = s > 0 ? Math.PI : 0;
          m.add(w);
        }
        m.castShadow = true;
        m.rotation.order = 'YXZ';
        m.userData.mat = m.material;
        m.userData.candy = true;
        this.scene.add(m);
        this.bullets.set(b.id, m);
      }
      if (!m && b.jug) {
        // « Le Jongleur » (iteration 128): a juggling ball of lacquered wood, a cream band round it
        m = new THREE.Mesh(jugGeo.ball, jugBallMats[b.id % 3]);
        const band = new THREE.Mesh(jugGeo.band, jugBandMat);
        m.add(band);
        m.castShadow = true;
        m.rotation.order = 'YXZ';
        m.userData.mat = m.material;
        m.userData.jug = true;
        m.userData.h = 0.95;
        this.scene.add(m);
        this.bullets.set(b.id, m);
      }
      if (m && b.prism && m.userData.prism !== b.prism) { this.scene.remove(m); this.bullets.delete(b.id); m = undefined; } // « Le Prisme »: the beam has split
      if (!m && b.prism) {
        // « Le Prisme » (iteration 126): a little glittering crystal, white while whole, of its colour once split
        m = new THREE.Mesh(prismGeo.shell, b.prism === 1 ? prismWholeMat : prismRayMats[b.id % 3]);
        m.castShadow = true;
        m.rotation.order = 'YXZ';
        m.userData.mat = m.material;
        m.userData.prism = b.prism;
        this.scene.add(m);
        this.bullets.set(b.id, m);
      }
      if (!m && b.ball) {
        // « La Balle magique » (iteration 127): a bouncy rubber ball at the shooter's colour, two cream stripes round it
        m = new THREE.Mesh(balleGeo.ball, balleMat(b.color ?? 0xe84a4a));
        const s1 = new THREE.Mesh(balleGeo.stripe, balleStripeMat);
        s1.rotation.y = Math.PI / 2;
        const s2 = new THREE.Mesh(balleGeo.stripe, balleStripeMat);
        s2.rotation.x = Math.PI / 2;
        m.add(s1, s2);
        m.castShadow = true;
        m.rotation.order = 'YXZ';
        m.userData.mat = m.material;
        m.userData.rubber = true;
        m.userData.roll = 0;
        this.scene.add(m);
        this.bullets.set(b.id, m);
      }
      if (!m && b.snow) {
        // « Le Grand Bonhomme » (iteration 107): a snowball
        m = new THREE.Mesh(gbGeo.snowball, snowMat);
        m.castShadow = true;
        m.rotation.order = 'YXZ';
        m.userData.mat = m.material;
        m.userData.snow = true;
        this.scene.add(m);
        this.bullets.set(b.id, m);
      }
      if (!m) {
        m = new THREE.Mesh(geo.bullet, b.color === undefined ? (b.rocket ? this.rocketMat : this.bulletMat) : this.shellMat(b.color, b.rocket));
        m.castShadow = true;
        if (b.heavy) m.scale.setScalar(1.75); // « Gros calibre » (iteration 29)
        m.rotation.order = 'YXZ';
        m.userData.mat = m.material;
        this.scene.add(m);
        this.bullets.set(b.id, m);
      }
      // « Passe-muraille » (iteration 52): see-through until it is out the other side of its wall
      if (!!b.ghost !== !!m.userData.ghost) {
        m.userData.ghost = !!b.ghost;
        m.material = b.ghost ? this.ghostMat : m.userData.mat;
        m.renderOrder = b.ghost ? 4 : 0;
      }
      if (b.ghost && Math.random() < 45 * dt) this.glow.emit({ x: b.x, y: 0.45, z: b.y, vy: 0.3, life: 0.45, s0: 0.12, s1: 0.02, c0: 0xffffff, c1: BONUS_INFO.ghost.color });
      // « Les tremplins » (iteration 125): in the middle of a leap, it rides a hump over the low walls (how far it has flown, counted here)
      let hy = 0.45;
      if (b.leap !== undefined) {
        const lx = m.userData.lx as number | undefined, ly = m.userData.ly as number | undefined;
        m.userData.leapD = (m.userData.leapD ?? 0) + (lx === undefined || ly === undefined ? 0 : Math.min(0.6, Math.hypot(b.x - lx, b.y - ly)));
        hy += leapHeight(m.userData.leapD, b.leap);
      } else m.userData.leapD = 0;
      if (m.userData.rubber) { // « La Balle magique » (iteration 127): it rolls along the floor (a hint of squash as it touches down), spins in the air
        const step = m.userData.lx === undefined ? 0 : Math.min(0.6, Math.hypot(b.x - m.userData.lx, b.y - m.userData.ly));
        m.userData.lx = b.x; m.userData.ly = b.y;
        m.userData.roll += step / 0.15;
        const up = hy - 0.45;
        const squash = b.leap === undefined ? Math.max(0, 1 - (m.userData.down ?? 1) * 6) * 0.22 : 0;
        m.userData.down = b.leap === undefined ? (m.userData.down ?? 1) + dt : 0;
        m.position.set(b.x, 0.15 + up + Math.sin(Math.min(1, (m.userData.down ?? 0) * 3) * Math.PI) * 0.04, b.y);
        m.scale.set(1 + squash * 0.6, 1 - squash, 1 + squash * 0.6);
        m.rotation.set(0, -Math.atan2(b.vy, b.vx), -m.userData.roll);
        if (up > 0.15 && Math.random() < 30 * dt) this.glow.emit({ x: b.x, y: 0.15 + up, z: b.y, life: 0.3, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: b.color ?? 0xffd070 });
        continue;
      }
      if (m.userData.jug) { // juggled high over its tank's head (each ball on its own arc), or flying low like a shell once thrown
        const up = b.jug === 1;
        const target = up ? 0.92 + Math.sin(this.time * 5.5 + b.id * 2.1) * 0.16 : hy;
        m.userData.h += (target - m.userData.h) * Math.min(1, dt * (up ? 6 : 9));
        m.position.set(b.x, m.userData.h, b.y);
        m.rotation.set(this.time * 7 + b.id, this.time * 3, 0);
        if (!up && Math.random() < 40 * dt) this.glow.emit({ x: b.x, y: m.userData.h, z: b.y, life: 0.28, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: JUG_BALLS[b.id % 3] });
        continue;
      }
      m.userData.lx = b.x; m.userData.ly = b.y;
      m.position.set(b.x, hy, b.y);
      m.rotation.y = -Math.atan2(b.vy, b.vx);
      m.rotation.z = Math.PI / 2;
      if (m.userData.snow) { // a few flakes of snow behind it
        if (Math.random() < 30 * dt) this.debris.emit({ x: b.x, y: 0.45, z: b.y, vx: (Math.random() - 0.5) * 0.4, vy: 0.2, vz: (Math.random() - 0.5) * 0.4, life: 0.4, s0: 0.05, s1: 0.02, c0: 0xffffff, c1: 0xcfe0f2, grav: 2, drag: 1 });
        continue;
      }
      if (m.userData.prism) { // it spins and trails a ribbon of light (the rainbow while whole, its own colour once split)
        m.rotation.x = this.time * 9 + b.id;
        if (Math.random() < 70 * dt) {
          const c = m.userData.prism === 1 ? PRISM_TRAIL[Math.floor(this.time * 20 + b.id) % PRISM_TRAIL.length] : PRISM_RAYS[b.id % 3];
          this.glow.emit({ x: b.x, y: hy, z: b.y, life: 0.32, s0: 0.1, s1: 0.015, c0: 0xffffff, c1: c });
        }
        continue;
      }
      if (m.userData.candy) { // it tumbles as it flies, a few sparkles of its colour behind
        m.rotation.x = this.time * 13 + b.id;
        if (Math.random() < 40 * dt) this.glow.emit({ x: b.x, y: 0.45, z: b.y, life: 0.3, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: PIN_SWEETS[b.id % PIN_SWEETS.length] });
        continue;
      }
      // trails
      if (b.heavy && Math.random() < 50 * dt) this.glow.emit({ x: b.x, y: 0.45, z: b.y, life: 0.3, s0: 0.14, s1: 0.03, c0: 0xd8c8ff, c1: BONUS_INFO.heavy.color });
      if (b.rocket) {
        const back = 0.18 / Math.hypot(b.vx, b.vy);
        this.glow.emit({ x: b.x - b.vx * back, y: 0.45, z: b.y - b.vy * back, life: 0.18, s0: 0.1, s1: 0.02, c0: 0xffb040, c1: 0xff4010 });
        if (Math.random() < 0.8) this.smoke.emit({ x: b.x - b.vx * back, y: 0.45, z: b.y - b.vy * back, vy: 0.2, life: 0.9, s0: 0.08, s1: 0.26, c0: 0xcfcfcf, c1: 0xf2f2f2, drag: 1.5 });
      } else if (Math.random() < 60 * dt) {
        this.smoke.emit({ x: b.x, y: hy, z: b.y, life: 0.35, s0: 0.06, s1: 0.02, c0: b.color ?? 0xffffff, c1: 0xe8e2d8 });
        if (this.night > 0.3) this.glow.emit({ x: b.x, y: hy, z: b.y, life: 0.25, s0: 0.07, s1: 0.01, c0: 0xffe0a0, c1: 0xff7020 });
      }
    }
    // at night the first few shells carry a little light along the walls
    for (let i = 0; i < this.shellLights.length; i++) {
      const pl = this.shellLights[i], b = list[i];
      if (!b || this.night <= 0) { pl.intensity = 0; continue; }
      pl.position.set(b.x, 0.5, b.y);
      pl.color.setHex(b.rocket ? 0xff9a40 : 0xffd9a0);
      pl.intensity = 2.6 * this.night;
    }
    for (const [id, m] of this.bullets) {
      if (!seen.has(id)) { this.scene.remove(m); this.bullets.delete(id); }
    }
  }

  syncMines(list: RMine[]) {
    const seen = new Set<number>();
    for (const mn of list) {
      seen.add(mn.id);
      let g = this.mines.get(mn.id);
      if (!g && mn.seed !== undefined) g = this.newSeed(mn);
      if (!g && mn.box !== undefined && BONUS_KINDS[mn.box]) g = this.newBox(mn); // « Le Farceur » (iteration 108)
      if (!g) {
        g = new THREE.Group();
        const base = new THREE.Mesh(geo.mineBase, this.mineMat);
        base.position.y = 0.04;
        const top = new THREE.Mesh(geo.mineTop, this.mineTopMat);
        top.position.y = 0.08;
        top.scale.y = 0.6;
        const led = new THREE.Mesh(geo.mineLed, this.ledOff);
        led.position.y = 0.17;
        led.name = 'led';
        if (mn.egg) {
          // « La Grande Tortue » (iteration 131): a big speckled egg standing in the sand, its fuse light on top
          const egg = new THREE.Mesh(gtGeo.egg, gtEggMat);
          egg.scale.set(0.9, 1.25, 0.9);
          egg.position.y = 0.15;
          g.add(egg);
          for (let k = 0; k < 7; k++) {
            const a = k * 2.4 + mn.id, h = 0.08 + (k % 3) * 0.06;
            const sp = new THREE.Mesh(gtGeo.spot, gtSpotMat);
            const rr = 0.115 * Math.sqrt(Math.max(0.2, 1 - ((h - 0.15) / 0.16) ** 2));
            sp.position.set(Math.cos(a) * rr, h, Math.sin(a) * rr);
            sp.scale.set(1, 0.6, 1);
            g.add(sp);
          }
          led.position.y = 0.32;
          g.add(led);
          for (let k = 0; k < 6; k++) this.smoke.emit({ x: mn.x + (Math.random() - 0.5) * 0.3, y: 0.06, z: mn.y + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 1.2, vy: 0.4 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 1.2, life: 0.4, s0: 0.05, s1: 0.13, c0: 0xe8d6b4, c1: 0xcfb894, drag: 2.5 });
        } else g.add(base, top, led);
        if (mn.remote) {
          // « Détonateur » (iteration 52): a little antenna with a green light on top, the mine never blinks red by itself
          const ant = new THREE.Mesh(geo.antenna, this.antennaMat);
          ant.position.set(0.09, 0.3, -0.05);
          ant.rotation.z = -0.25;
          const tip = new THREE.Mesh(geo.mineLed, this.remoteOff);
          tip.position.set(0.13, 0.47, -0.05);
          tip.name = 'tip';
          g.add(ant, tip);
          g.userData.remote = true;
        }
        g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
        g.position.set(mn.x, 0, mn.y);
        this.scene.add(g);
        this.mines.set(mn.id, g);
      }
      if (g.userData.seed) { this.syncSeed(g, mn); continue; }
      if (g.userData.box) { this.syncBox(g, mn); continue; }
      // mines ride the belts (iteration 16): glide to the new spot, jump when a portal took them
      const far = Math.abs(mn.x - g.position.x) + Math.abs(mn.y - g.position.z) > 1;
      g.position.x += (mn.x - g.position.x) * (far ? 1 : 0.5);
      g.position.z += (mn.y - g.position.z) * (far ? 1 : 0.5);
      // « Les dunes » (iteration 36): laid in the sand, a mine sinks in until only its cap shows; it pops up when its fuse is lit
      // « La neige » (iteration 42): under the snow, the same
      const snowy = this.onSnowR(mn.x, mn.y);
      const buried = !mn.blink && (snowy || this.onSand(mn.x, mn.y));
      const quick = this.onQuick(mn.x, mn.y); // « Les sables mouvants » (iteration 59): the whirl drags it down, lit or not
      const depth = quick ? -0.24 : buried ? -0.115 : 0;
      if (buried && !g.userData.buried && g.position.y > -0.01) {
        for (let k = 0; k < 6; k++) this.smoke.emit({ x: mn.x + (Math.random() - 0.5) * 0.3, y: 0.06, z: mn.y + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 1.2, vy: 0.5 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 1.2, life: 0.7, s0: 0.08, s1: 0.22, c0: snowy ? 0xffffff : 0xe2b56a, c1: snowy ? 0xe4eef8 : 0xf1dcae, drag: 2 });
      }
      g.userData.buried = buried;
      g.position.y += (depth - g.position.y) * (quick ? 0.035 : buried ? 0.06 : 0.35);
      const led = g.getObjectByName('led') as THREE.Mesh;
      const on = mn.blink ? Math.sin(this.time * 22) > 0 : Math.sin(this.time * 3) > 0.6;
      led.material = on ? this.ledOn : this.ledOff;
      if (g.userData.remote) {
        const tip = g.getObjectByName('tip') as THREE.Mesh;
        tip.material = mn.blink ? (on ? this.ledOn : this.ledOff) : Math.sin(this.time * 4 + mn.id) > 0.3 ? this.remoteOn : this.remoteOff;
        if (!mn.blink) led.material = this.ledOff; // quiet: only its antenna says it is waiting
      }
      if (on && mn.blink && Math.random() < 0.3) this.glow.emit({ x: mn.x, y: 0.2, z: mn.y, life: 0.12, s0: 0.12, s1: 0.02, c0: 0xff3030 });
    }
    for (const [id, g] of this.mines) {
      if (!seen.has(id)) {
        this.scene.remove(g);
        if (g.userData.ring) this.scene.remove(g.userData.ring);
        g.userData.dispose?.();
        this.mines.delete(id);
      }
    }
  }

  // ---------------------------------------------------------------- « Le Mortier » (iteration 34)

  private lobs = new Map<number, { ball: THREE.Object3D; shadow: THREE.Mesh; ring: THREE.Mesh; core: THREE.Mesh; mark: THREE.Mesh; puffT: number; k: number }>();

  /**
   * The cannonballs in the air: each flies in a high arc toward its target, its shadow growing on the floor, while a
   * red ring tightens on the spot where it will land (the warning everyone can read, sound or not).
   */
  syncLobs(list: RLob[]) {
    const seen = new Set<number>();
    for (const l of list) {
      seen.add(l.id);
      let v = this.lobs.get(l.id);
      if (!v) {
        let ball: THREE.Object3D;
        if (l.k === 1) { ball = buildCracker().stick; ball.scale.setScalar(2.4); } // « L’Artificier » (iteration 71): a lit firecracker tumbling through the air
        else { ball = new THREE.Mesh(mortarGeo.flight, cannonballMat); ball.castShadow = true; }
        const shadow = new THREE.Mesh(geo.disc, lobShadowMat.clone());
        shadow.rotation.x = -Math.PI / 2;
        const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: l.k === 1 ? 0xffb43d : l.c ?? 0xff3a24, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(l.x1, 0.045, l.y1);
        const core = new THREE.Mesh(geo.disc, new THREE.MeshBasicMaterial({ color: 0xff5a30, transparent: true, opacity: 0, depthWrite: false }));
        core.rotation.x = -Math.PI / 2;
        core.position.set(l.x1, 0.04, l.y1);
        core.scale.setScalar(l.k === 1 ? CRACKER_STICK : MORTAR_BLAST);
        // « Le ball-trap » (iteration 96): a thin white target round its shadow once it is low enough to be shot down
        const mark = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
        mark.rotation.x = -Math.PI / 2;
        mark.visible = false;
        this.scene.add(ball, shadow, ring, core, mark);
        v = { ball, shadow, ring, core, mark, puffT: 0, k: l.k ?? 0 };
        this.lobs.set(l.id, v);
      }
      const u = Math.min(1, Math.max(0, l.t / l.dur));
      const d = Math.hypot(l.x1 - l.x0, l.y1 - l.y0);
      const peak = 1.6 + d * 0.2;
      const x = l.x0 + (l.x1 - l.x0) * u, z = l.y0 + (l.y1 - l.y0) * u;
      const h = lobHeight(u, d);
      v.mark.visible = v.k !== 1 && u >= LOB_LOW;
      if (v.mark.visible) {
        v.mark.position.set(x, 0.05, z);
        v.mark.scale.setScalar(LOB_HIT * (1.25 - 0.25 * Math.min(1, (u - LOB_LOW) / (1 - LOB_LOW))));
        (v.mark.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.3 * Math.sin(this.time * 30);
      }
      v.ball.position.set(x, h, z);
      v.ball.rotation.x += 0.15;
      if (v.k === 1) v.ball.rotation.z += 0.21;
      v.ring.position.set(l.x1, 0.045, l.y1); // a firecracker's spot drifts after its foe
      v.core.position.set(l.x1, 0.04, l.y1);
      v.shadow.position.set(x, 0.03, z);
      v.shadow.scale.setScalar(0.12 + 0.1 * (1 - h / (peak + 0.6)));
      (v.shadow.material as THREE.MeshBasicMaterial).opacity = 0.12 + 0.25 * u;
      // the ring closes in on the blast's edge, flickering faster and faster
      const flick = 0.5 + 0.5 * Math.sin(this.time * (8 + u * 36));
      v.ring.scale.setScalar((v.k === 1 ? CRACKER_STICK : MORTAR_BLAST) * (1 + (1 - u) * 0.9));
      (v.ring.material as THREE.MeshBasicMaterial).opacity = (0.35 + 0.55 * u) * (0.65 + 0.35 * flick);
      (v.core.material as THREE.MeshBasicMaterial).opacity = 0.06 + 0.2 * u * u;
      // a thin trail of smoke behind the ball
      v.puffT -= 1 / 60;
      if (v.k === 1 && u < 0.97) this.glow.emit({ x, y: h, z, vx: (Math.random() - 0.5) * 0.8, vy: 0.3, vz: (Math.random() - 0.5) * 0.8, life: 0.3, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: 0xffb43d, grav: 3, drag: 1.5 });
      else if (v.puffT <= 0 && u < 0.97) {
        v.puffT = 0.05;
        this.smoke.emit({ x, y: h, z, vy: 0.1, life: 0.5, s0: 0.06, s1: 0.16, c0: 0x9a8f80, c1: 0xd8d0c4, drag: 2 });
      }
    }
    for (const [id, v] of this.lobs) {
      if (seen.has(id)) continue;
      this.scene.remove(v.ball, v.shadow, v.ring, v.core, v.mark);
      (v.mark.material as THREE.Material).dispose();
      (v.shadow.material as THREE.Material).dispose();
      (v.ring.material as THREE.Material).dispose();
      (v.core.material as THREE.Material).dispose();
      this.lobs.delete(id);
    }
  }

  // ---------------------------------------------------------------- « Le Meunier » (iteration 64)

  /** The clouds of flour this frame (as banks of mist: who is inside is hidden from afar), for lostInFog. */
  private flourNow: FogBank[] = [];
  private flourViews: { x: number; y: number; r: number; grow: number; gone: number; root: THREE.Group; mat: THREE.MeshLambertMaterial; spin: number }[] = [];
  private sackViews = new Map<number, { bag: THREE.Mesh; shadow: THREE.Mesh; dustT: number }>();

  /** The Meunier: the sack on its back sways as it drives, and lifts, trembling, while it is about to throw one. */
  /**
   * « Le Ferrailleur » (iteration 68): its magnet swings on the cable as it drives (more when it turns or stops); while it
   * carries a mine (FLAG_CHARGING), the mine clings under the magnet, its light blinking, and blue sparks crackle.
   */
  private tankScrap(v: TankView, t: RTank, dt: number, visible: boolean) {
    const h = v.hook!, held = !!((t.fx ?? 0) & FLAG_CHARGING);
    const mine = h.userData.mine as THREE.Group, mag = h.userData.mag as THREE.Group;
    const px = (h.userData.px as number | undefined) ?? t.x, py = (h.userData.py as number | undefined) ?? t.y;
    const sp = dt > 0 ? Math.min(4, Math.hypot(t.x - px, t.y - py) / dt) : 0;
    h.userData.px = t.x; h.userData.py = t.y;
    const sw = (h.userData.sw = ((h.userData.sw as number | undefined) ?? 0) + (sp * 0.12 - ((h.userData.sw as number | undefined) ?? 0)) * Math.min(1, dt * 3)) as number;
    h.rotation.z = -sw + Math.sin(this.time * 3.1 + t.id) * (0.05 + sw * 0.3);
    h.rotation.x = Math.sin(this.time * 2.3 + t.id * 1.7) * (0.05 + sw * 0.2);
    if (held && !mine.visible && visible) this.scrapSparks(t, 10);
    mine.visible = held;
    if (held) {
      const led = mine.children[2] as THREE.Mesh;
      led.visible = Math.sin(this.time * 14) > 0;
      mag.position.y = -HOOK_CABLE - 0.035 + Math.sin(this.time * 9) * 0.006;
      if (visible && Math.random() < 5 * dt) this.scrapSparks(t, 1);
    }
  }

  /** Little blue sparks at the Ferrailleur's magnet (it hums, a mine stuck under it). */
  private scrapSparks(t: RTank, n: number) {
    const c = Math.cos(t.body), s = Math.sin(t.body);
    const lx = HOOK_AT.x, lz = HOOK_AT.z;
    const x = t.x + lx * c - lz * s, y = t.y + lx * s + lz * c;
    for (let i = 0; i < n; i++) this.glow.emit({ x: x + (Math.random() - 0.5) * 0.2, y: HOOK_AT.y - HOOK_CABLE - 0.05, z: y + (Math.random() - 0.5) * 0.2, vx: (Math.random() - 0.5) * 1.6, vy: 0.4 + Math.random() * 0.8, vz: (Math.random() - 0.5) * 1.6, life: 0.3, s0: 0.05, s1: 0.01, c0: 0xcfe9ff, c1: 0x3d8bff });
  }

  /** « Le Ferrailleur »: a burst of sparks where its magnet takes or lets go of a mine (the event's spot). */
  craneSpark(x: number, y: number, what: number) {
    for (let i = 0; i < (what === 2 ? 6 : 12); i++) this.glow.emit({ x: x + (Math.random() - 0.5) * 0.3, y: 0.25, z: y + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 2, vy: 0.8 + Math.random(), vz: (Math.random() - 0.5) * 2, life: 0.35, s0: 0.06, s1: 0.01, c0: 0xe8f4ff, c1: 0x3d8bff });
  }

  private tankMiller(v: TankView, t: RTank, dt: number, visible: boolean) {
    const s = v.flourSack!, charging = !!((t.fx ?? 0) & FLAG_CHARGING);
    const lift = (s.userData.lift = (s.userData.lift ?? 0) + ((charging ? 1 : 0) - (s.userData.lift ?? 0)) * Math.min(1, dt * 10));
    s.position.y = 0.47 + lift * 0.28;
    s.position.x = -0.3 + lift * 0.12;
    s.rotation.z = 0.25 - lift * 0.6 + Math.sin(this.time * (charging ? 30 : 5)) * (charging ? 0.08 : 0.04);
    // a little flour dust puffs off it now and then
    if (visible && Math.random() < (charging ? 18 : 2.5) * dt) {
      this.smoke.emit({ x: t.x - Math.cos(t.body) * 0.3, y: 0.6 + lift * 0.3, z: t.y - Math.sin(t.body) * 0.3, vx: (Math.random() - 0.5) * 0.4, vy: 0.25, vz: (Math.random() - 0.5) * 0.4, life: 0.8, s0: 0.05, s1: 0.16, c0: 0xffffff, c1: 0xf4ecd8, drag: 2 });
    }
  }

  /**
   * The clouds of flour (flat [x, y, radius…], from the snapshot) and the sacks in the air (flat [id, x0, y0, x1, y1,
   * seconds in the air, flight time…]). A cloud is a heap of white puffs that swell and churn; it grows out of its sack,
   * drifts with the wind, thins out and vanishes. It turns see-through over your own tank (and your teammates').
   */
  syncFlour(clouds: number[], sacks: number[], dt: number) {
    const fresh: FogBank[] = [];
    for (let i = 0; i + 2 < clouds.length; i += 3) fresh.push({ x: clouds[i], y: clouds[i + 1], r: clouds[i + 2] });
    this.flourNow = fresh;
    const taken = new Set<number>();
    for (const c of fresh) {
      let best = -1, bd = 1.4;
      this.flourViews.forEach((fv, k) => {
        if (taken.has(k) || fv.gone > 0) return;
        const d = Math.hypot(fv.x - c.x, fv.y - c.y);
        if (d < bd) { bd = d; best = k; }
      });
      if (best < 0) {
        const root = new THREE.Group();
        const mat = new THREE.MeshLambertMaterial({ color: 0xfbf8ef, transparent: true, opacity: 0.9, depthWrite: false });
        for (const [x, y, z, r] of FLOUR_PUFFS) {
          const m = new THREE.Mesh(millerGeo.puff, mat);
          m.position.set(x, y, z);
          m.scale.setScalar(r);
          m.userData.base = [x, y, z, r, Math.random() * 6.28];
          root.add(m);
        }
        root.renderOrder = 5;
        root.position.set(c.x, 0, c.y);
        this.scene.add(root);
        this.flourViews.push({ x: c.x, y: c.y, r: c.r, grow: 0, gone: 0, root, mat, spin: (Math.random() - 0.5) * 0.3 });
        best = this.flourViews.length - 1;
      }
      taken.add(best);
      const fv = this.flourViews[best];
      fv.x = c.x; fv.y = c.y; fv.r = c.r;
    }
    const keep: typeof this.flourViews = [];
    this.flourViews.forEach((fv, k) => {
      if (!taken.has(k)) fv.gone += dt;
      if (fv.gone > 0.45) { this.scene.remove(fv.root); fv.mat.dispose(); return; }
      keep.push(fv);
      fv.grow = Math.min(1, fv.grow + dt * 4);
      const k0 = fv.r / FLOUR_R;
      const g = (0.35 + 0.65 * (1 - (1 - fv.grow) ** 3)) * k0 * (1 - fv.gone / 0.45) * (FLOUR_R / 2.1);
      fv.root.position.x += (fv.x - fv.root.position.x) * Math.min(1, dt * 8);
      fv.root.position.z += (fv.y - fv.root.position.z) * Math.min(1, dt * 8);
      fv.root.scale.set(Math.max(0.001, g), Math.max(0.001, g * 0.62), Math.max(0.001, g));
      fv.root.rotation.y += fv.spin * dt;
      for (const m of fv.root.children) {
        const [x, y, z, r, ph] = m.userData.base as number[];
        const w = Math.sin(this.time * 1.3 + ph);
        m.position.set(x + Math.cos(this.time * 0.7 + ph) * 0.06, y + w * 0.05, z + Math.sin(this.time * 0.8 + ph) * 0.06);
        m.scale.setScalar(r * (1 + w * 0.05));
      }
      // see-through over our own tanks: we always see where we are
      const inside = this.fogSeers.some((s) => Math.hypot(s.x - fv.x, s.y - fv.y) < fv.r * 0.9);
      const target = (inside ? 0.42 : 0.9) * (1 - fv.gone / 0.45);
      fv.mat.opacity += (target - fv.mat.opacity) * Math.min(1, dt * 6);
      fv.mat.color.setHex(this.night > 0.5 ? 0xb9bccb : 0xfbf8ef);
    });
    this.flourViews = keep;
    // the sacks: a high little arc, spilling a trail of flour, its shadow growing on the floor
    const seen = new Set<number>();
    for (let i = 0; i + 6 < sacks.length; i += 7) {
      const id = sacks[i], x0 = sacks[i + 1], y0 = sacks[i + 2], x1 = sacks[i + 3], y1 = sacks[i + 4], tt = sacks[i + 5], dur = sacks[i + 6];
      seen.add(id);
      let sv = this.sackViews.get(id);
      if (!sv) {
        const bag = new THREE.Mesh(millerGeo.flying, burlapMat);
        bag.castShadow = true;
        const shadow = new THREE.Mesh(geo.disc, lobShadowMat.clone());
        shadow.rotation.x = -Math.PI / 2;
        this.scene.add(bag, shadow);
        sv = { bag, shadow, dustT: 0 };
        this.sackViews.set(id, sv);
      }
      const u = Math.min(1, Math.max(0, tt / Math.max(0.05, dur)));
      const d = Math.hypot(x1 - x0, y1 - y0);
      const peak = 0.9 + d * 0.15;
      const x = x0 + (x1 - x0) * u, z = y0 + (y1 - y0) * u;
      const h = 0.7 * (1 - u) + 4 * peak * u * (1 - u) + 0.15 * u;
      sv.bag.position.set(x, h, z);
      sv.bag.rotation.x += dt * 9;
      sv.bag.rotation.z += dt * 5;
      sv.shadow.position.set(x, 0.03, z);
      sv.shadow.scale.setScalar(0.1 + 0.08 * u);
      (sv.shadow.material as THREE.MeshBasicMaterial).opacity = 0.1 + 0.22 * u;
      sv.dustT -= dt;
      if (sv.dustT <= 0 && u < 0.96) {
        sv.dustT = 0.04;
        this.smoke.emit({ x, y: h, z, vy: -0.1, life: 0.6, s0: 0.05, s1: 0.14, c0: 0xffffff, c1: 0xefe6d2, drag: 2 });
      }
    }
    for (const [id, sv] of this.sackViews) {
      if (seen.has(id)) continue;
      this.scene.remove(sv.bag, sv.shadow);
      (sv.shadow.material as THREE.Material).dispose();
      this.sackViews.delete(id);
    }
  }

  /** A sack bursts into a cloud (blown: a blast scatters a cloud): a ring of white puffs rolls out along the floor. */
  flourBurst(x: number, y: number, blown: boolean) {
    const n = blown ? 26 : 34;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.3, sp = (blown ? 3.2 : 2.2) * (0.6 + Math.random() * 0.6);
      this.smoke.emit({ x: x + Math.cos(a) * 0.2, y: 0.25 + Math.random() * 0.5, z: y + Math.sin(a) * 0.2, vx: Math.cos(a) * sp, vy: 0.3 + Math.random() * 0.6, vz: Math.sin(a) * sp, life: blown ? 0.9 : 1.1, s0: 0.18, s1: 0.5, c0: 0xffffff, c1: 0xf2ead8, drag: 3 });
    }
  }

  // « L’Obusier » (iteration 95): where my cannonball would fall, a dashed ring at my colour that follows the mouse
  private obusRing?: THREE.Group;
  private obusSeen = false;
  obusAim(x: number, y: number, color: number, clamped: boolean, scale = 1) { // scale: « L’Avion en papier » (iteration 121) borrows a smaller one, where its planes fly
    if (!this.obusRing) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide });
      const seg = new THREE.RingGeometry(MORTAR_BLAST - 0.06, MORTAR_BLAST, 6, 1, 0, (Math.PI * 2) / 24);
      for (let i = 0; i < 12; i++) {
        const m = new THREE.Mesh(seg, mat);
        m.rotation.z = (i * Math.PI * 2) / 12;
        g.add(m);
      }
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.07, 12), mat);
      g.add(dot);
      g.rotation.x = -Math.PI / 2;
      g.renderOrder = 4;
      this.scene.add(g);
      this.obusRing = g;
    }
    const g = this.obusRing;
    g.visible = true;
    g.position.set(x, 0.05, y);
    g.scale.setScalar(scale);
    g.rotation.z = this.time * 0.8;
    const mat = (g.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial;
    mat.color.setHex(color);
    mat.opacity = clamped ? 0.38 : 0.62 + 0.15 * Math.sin(this.time * 5);
    this.obusSeen = true;
  }

  /** The Mortier fires (iteration 34): its barrel kicks back and a puff of smoke rises from it. */
  lobShot(id: number, x: number, y: number, tx: number, ty: number) {
    const v = this.tanks.get(id);
    if (v) { v.recoil = 1; v.seenT = 1.6; }
    const a = Math.atan2(ty - y, tx - x);
    const mx = x + Math.cos(a) * 0.3, mz = y + Math.sin(a) * 0.3;
    for (let i = 0; i < 12; i++) {
      this.smoke.emit({ x: mx, y: 0.85, z: mz, vx: Math.cos(a) * 0.6 + (Math.random() - 0.5) * 0.6, vy: 1 + Math.random() * 1.2, vz: Math.sin(a) * 0.6 + (Math.random() - 0.5) * 0.6, life: 0.7 + Math.random() * 0.4, s0: 0.08, s1: 0.28, c0: 0xcfc6b8, c1: 0xf2ede6, drag: 2.5 });
    }
    this.glow.emit({ x: mx, y: 0.85, z: mz, life: 0.12, s0: 0.35, s1: 0.1, c0: 0xffd080 });
  }

  /**
   * « Le ball-trap » (iteration 96): a cannonball shot down bursts in the air at height h, like a clay pigeon: a flash, a
   * puff of smoke, wooden splinters raining down (harmless), and its ring on the floor goes out in a quick white flash.
   */
  lobBurst(x: number, y: number, h: number) {
    const hy = Math.max(0.3, h);
    this.glow.emit({ x, y: hy, z: y, life: 0.16, s0: 0.6, s1: 0.15, c0: 0xfff2c0 });
    for (let i = 0; i < 14; i++) {
      this.smoke.emit({ x, y: hy, z: y, vx: (Math.random() - 0.5) * 2.2, vy: (Math.random() - 0.3) * 1.6, vz: (Math.random() - 0.5) * 2.2, life: 0.6 + Math.random() * 0.4, s0: 0.1, s1: 0.32, c0: 0xd8cfc2, c1: 0xf4efe8, drag: 3 });
    }
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 3;
      this.debris.emit({ x, y: hy, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.8 + Math.random() * 0.5, s0: 0.05, s1: 0.03, c0: Math.random() < 0.6 ? 0x4a3a2c : 0xb88a5a, c1: 0x2a1e14, grav: 9, drag: 0.6 });
    }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.06, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.3, size: 0.8 });
    this.shake = Math.max(this.shake, 0.08);
  }

  /** A cannonball lands: a burst, a shock ring as wide as its reach, splinters and dust. */
  lobLand(x: number, y: number) {
    this.explosion(x, y, false, 0xc9a66b);
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.06, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.4, size: MORTAR_BLAST * 1.2 });
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.5;
      this.debris.emit({ x, y: 0.2, z: y, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 3, vz: Math.sin(a) * sp, life: 0.9 + Math.random() * 0.5, s0: 0.05, s1: 0.03, c0: Math.random() < 0.5 ? 0xb88a5a : 0x5a4636, c1: 0x3a2a1a, grav: 9, drag: 0.8 });
    }
    this.shake = Math.max(this.shake, 0.3);
  }

  /** Where the Semeur last sowed: its new seeds fly out of there (iteration 25). */
  private sowFrom?: { x: number; y: number; at: number };

  /**
   * « Le Farceur » (iteration 108): a surprise box, the twin of a bonus crate (same wood and picture, same halo and beam
   * of light, same bobbing spin), with a jack-in-the-box folded inside. The tells: it never sparkles, and every few
   * seconds it shivers and hops, as if something inside were impatient.
   */
  private newBox(mn: RMine): THREE.Group {
    const kind = BONUS_KINDS[mn.box!];
    const tint = BONUS_INFO[kind].color;
    let mat = this.crateMats.get(kind);
    if (!mat) { mat = new THREE.MeshStandardMaterial({ map: crateTexture(kind), roughness: 0.7 }); this.crateMats.set(kind, mat); }
    const g = new THREE.Group();
    const box = new THREE.Mesh(geo.crate, mat);
    box.castShadow = true;
    if (kind === 'gift') box.add(giftBow()); // « Le Traîneau » (iteration 115): its parcels wear the Cadeau's bow too
    const haloMat = new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.7, depthWrite: false });
    const halo = new THREE.Mesh(geo.halo, haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.02;
    const beamMat = new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    const beam = new THREE.Mesh(geo.beam, beamMat);
    beam.position.y = 0.9;
    // the jack: a spring, a round face with a red nose and a little pointed hat, folded away until it springs
    const jack = new THREE.Group();
    const coils: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(jestGeo.spring, jestSpringMat); coils.push(c); jack.add(c); }
    const head = new THREE.Group();
    head.add(new THREE.Mesh(jestGeo.head, jestFaceMat));
    const nose = new THREE.Mesh(jestGeo.nose, jestRedMat);
    nose.position.set(0.125, 0, 0);
    head.add(nose);
    for (const side of [-1, 1]) { const e = new THREE.Mesh(jestGeo.eye, jestInkMat); e.position.set(0.11, 0.05, side * 0.05); head.add(e); }
    const hat = new THREE.Mesh(jestGeo.hat, jestRedMat);
    hat.position.y = 0.17;
    hat.rotation.z = 0.25;
    const bell = new THREE.Mesh(jestGeo.bell, jestBellMat);
    bell.position.set(-0.05, 0.27, 0);
    head.add(hat, bell);
    jack.add(head);
    jack.visible = false;
    g.add(box, halo, beam, jack);
    g.position.set(mn.x, 0, mn.y);
    this.scene.add(g);
    this.mines.set(mn.id, g);
    g.userData = { box: { box, halo, beam, jack, coils, head, born: this.time, sprung: -1 }, dispose: () => { haloMat.dispose(); beamMat.dispose(); } };
    return g;
  }

  private syncBox(g: THREE.Group, mn: RMine) {
    const v = g.userData.box as { box: THREE.Mesh; halo: THREE.Mesh; beam: THREE.Mesh; jack: THREE.Group; coils: THREE.Mesh[]; head: THREE.Group; born: number; sprung: number };
    const far = Math.abs(mn.x - g.position.x) + Math.abs(mn.y - g.position.z) > 1;
    g.position.x += (mn.x - g.position.x) * (far ? 1 : 0.5);
    g.position.z += (mn.y - g.position.z) * (far ? 1 : 0.5);
    const age = this.time - v.born;
    const fall = Math.max(0, 1 - age / 0.45);
    if (mn.blink && v.sprung < 0) {
      v.sprung = this.time;
      for (let i = 0; i < 22; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2;
        this.glow.emit({ x: mn.x, y: 0.7, z: mn.y, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.6, s0: 0.07, s1: 0.03, c0: [JESTER_RED, JESTER_GOLD, 0x5ad1ff, 0x7be37b][i % 4], drag: 2.5, grav: 4 });
      }
    }
    if (v.sprung >= 0) {
      // sprung: the box stops spinning and rattles, the jack bounces out of it on its spring
      const u = this.time - v.sprung;
      v.box.position.y = 0.32 + Math.abs(Math.sin(u * 40)) * 0.04;
      v.box.rotation.z = Math.sin(u * 55) * 0.1;
      v.jack.visible = true;
      const ext = Math.min(1, u / 0.12) * (1 + Math.sin(u * 30) * Math.exp(-u * 6) * 0.35);
      const top = 0.62;
      v.coils.forEach((c, i) => { c.position.y = top + ext * 0.09 * (i + 0.5); });
      v.head.position.y = top + ext * 0.62;
      v.head.rotation.z = Math.sin(u * 18) * 0.25;
      v.jack.position.set(0, 0, 0);
      v.jack.rotation.y = v.box.rotation.y;
      (v.halo.material as THREE.MeshBasicMaterial).opacity = Math.sin(this.time * 24) > 0 ? 0.8 : 0.1;
      (v.beam.material as THREE.MeshBasicMaterial).opacity = 0;
      return;
    }
    // waiting: the very twin of a crate… but every few seconds it shivers and hops a little
    const cycle = (this.time + mn.id * 0.37) % 3.1;
    const shiver = cycle < 0.38 ? Math.sin((cycle / 0.38) * Math.PI) : 0;
    v.box.position.y = 0.36 + Math.sin(this.time * 2.6 + mn.id) * 0.05 + fall * fall * 4 + shiver * 0.08;
    v.box.rotation.y = this.time * 1.4 + mn.id;
    v.box.rotation.x = fall * 1.5;
    v.box.rotation.z = shiver * Math.sin(this.time * 70) * 0.13;
    (v.halo.material as THREE.MeshBasicMaterial).opacity = 0.5 + Math.sin(this.time * 4 + mn.id) * 0.2;
    (v.beam.material as THREE.MeshBasicMaterial).opacity = 0.16 * (1 - fall);
  }

  /** « Le Farceur » (iteration 108): 0 a surprise box lands behind it (a puff of paper confetti), 1 one springs, 2 one fizzles out (grey smoke). */
  /** « Le Clairon » (iteration 111): the Clairons whose charge is on, and until when (renderer time). */
  private charges = new Map<number, number>();
  /** Is a charge on right now? (main.ts reads it for the music). */
  get charging() { return this.charges.size > 0; }

  /**
   * « Le Clairon » (iteration 111): 0 it raises its bugle (a ring of golden sparks), 1 it sounds the charge (notes burst
   * out of its bell, a golden shock ring; every enemy of the table shows the note for BUGLE_RALLY seconds), 2 it is
   * silenced (a puff of dull smoke, the charge it sounded stops).
   */
  /**
   * « Le Souffleur » (iteration 114): 0 it fills its bellows (a little swirl of air drawn in at the back), 1 it blows (a
   * burst of white puffs out of the horn), 2 the gust dies down, 3 a shell turns round in it (a puff where it turns),
   * 4 it is shot (the bellows deflate in a grey puff).
   */
  gustBurst(x: number, y: number, what: number, _id: number, ang: number, _seconds: number) {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    if (what === 0) {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2, r = 0.9;
        this.smoke.emit({ x: x + Math.cos(a) * r, y: 0.55, z: y + Math.sin(a) * r, vx: -Math.cos(a) * 1.4, vy: 0, vz: -Math.sin(a) * 1.4, life: 0.5, s0: 0.12, s1: 0.03, c0: 0xd6ebfa, c1: 0x9fcbee, drag: 1 });
      }
    } else if (what === 1) {
      for (let i = 0; i < 18; i++) {
        const a = ang + (Math.random() - 0.5) * BLOW_HALF * 1.6, sp = 3 + Math.random() * 3;
        this.smoke.emit({ x: x + ca * 0.6, y: 0.45, z: y + sa * 0.6, vx: Math.cos(a) * sp, vy: 0.1 + Math.random() * 0.3, vz: Math.sin(a) * sp, life: 0.7 + Math.random() * 0.4, s0: 0.14, s1: 0.4, c0: 0xd6ebfa, c1: 0xa9d1f0, drag: 1.6 });
      }
      this.shake = Math.max(this.shake, 0.04);
    } else if (what === 3) {
      for (let i = 0; i < 6; i++) this.smoke.emit({ x, y: 0.3, z: y, vx: (Math.random() - 0.5) * 1.2 + ca * 0.8, vy: 0.3, vz: (Math.random() - 0.5) * 1.2 + sa * 0.8, life: 0.4, s0: 0.08, s1: 0.22, c0: 0xd6ebfa, c1: 0x9fcbee, drag: 2 });
    } else if (what === 4) {
      for (let k = 0; k < 10; k++) this.smoke.emit({ x: x + (Math.random() - 0.5) * 0.3, y: 0.6, z: y + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 0.6, vy: 0.6 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.6, life: 0.9, s0: 0.08, s1: 0.3, c0: 0x9a8f86, c1: 0xc9c2ba, drag: 2 });
    }
  }

  /**
   * « Le Souffleur » (iteration 114): its bellows swell while it fills them (FLAG_CHARGING) and squeeze flat as it blows
   * (FLAG_BLOW); while it blows, the cone of its gust shows on the floor, wind waves run out along it and white puffs
   * stream from the horn. The cone follows the horn (the snapshot's turret angle, as the gust itself).
   */
  private tankBlower(v: TankView, t: RTank, dt: number, visible: boolean) {
    const b = v.blower!;
    const fx = t.alive ? t.fx ?? 0 : 0;
    const filling = !!(fx & FLAG_CHARGING), blowing = !!(fx & FLAG_BLOW);
    const target = filling ? 1.45 : blowing ? 0.55 : 1 + Math.sin(this.time * 2.2 + t.id) * 0.05;
    b.fill += (target - b.fill) * Math.min(1, dt * (filling ? 4 : blowing ? 1.6 : 6));
    b.bellows.scale.set(b.fill, 0.85 + b.fill * 0.15, 1);
    b.horn.scale.setScalar(blowing ? 1 + Math.sin(this.time * 30) * 0.04 : 1);
    b.k += ((blowing && visible ? 1 : filling && visible ? 0.35 : 0) - b.k) * Math.min(1, dt * 7);
    b.cone.visible = b.k > 0.02;
    if (!b.cone.visible) return;
    b.cone.rotation.y = -t.turret;
    (b.fan.material as THREE.MeshBasicMaterial).opacity = 0.2 * b.k;
    b.waves.forEach((w, i) => {
      const r = 0.6 + ((this.time * 5 + (i * BLOW_REACH) / 4) % (BLOW_REACH - 0.6));
      w.scale.set(r, 1, r);
      (w.material as THREE.MeshBasicMaterial).opacity = 0.75 * b.k * (1 - 0.7 * r / BLOW_REACH) * (blowing ? 1 : 0.4);
    });
    if (blowing && visible && (b.puff -= dt) <= 0) {
      b.puff = 0.035;
      const a = t.turret + (Math.random() - 0.5) * BLOW_HALF * 1.7, sp = 4 + Math.random() * 2.5;
      const hx = t.x + Math.cos(t.turret) * 0.6, hz = t.y + Math.sin(t.turret) * 0.6;
      this.smoke.emit({ x: hx, y: 0.45, z: hz, vx: Math.cos(a) * sp, vy: 0.05, vz: Math.sin(a) * sp, life: 0.9, s0: 0.1, s1: 0.32, c0: 0xd6ebfa, c1: 0xa9d1f0, drag: 1.4 });
    }
  }

  bugleBurst(x: number, y: number, what: number, id: number, seconds: number) {
    if (what === 1) {
      this.charges.set(id, this.time + seconds);
      for (let i = 0; i < 28; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1.4 + Math.random() * 2.2;
        this.glow.emit({ x, y: 0.7, z: y, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.6, vz: Math.sin(a) * sp, life: 0.6 + Math.random() * 0.4, s0: 0.08, s1: 0.02, c0: i % 3 ? BUGLER_BRASS : 0xfff2b0, c1: BUGLER_RED, drag: 2.2 });
      }
      this.shake = Math.max(this.shake, 0.05);
    } else if (what === 0) {
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        this.glow.emit({ x: x + Math.cos(a) * 0.55, y: 0.5, z: y + Math.sin(a) * 0.55, vx: Math.cos(a) * 0.4, vy: 0.9, vz: Math.sin(a) * 0.4, life: 0.5, s0: 0.06, s1: 0.02, c0: 0xfff2b0, c1: BUGLER_BRASS, drag: 1.5 });
      }
    } else {
      this.charges.delete(id);
      for (let k = 0; k < 10; k++) this.smoke.emit({ x: x + (Math.random() - 0.5) * 0.3, y: 0.6, z: y + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 0.5, vy: 0.5 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.5, life: 0.9, s0: 0.08, s1: 0.28, c0: 0x8a7a5a, c1: 0xb8b0a0, drag: 2 });
    }
  }

  /**
   * « Le Photographe » (iteration 120): while it poses (FLAG_CHARGING), the bellows stretch, the bulb glows brighter and
   * brighter and the cone of its flash shows on the floor, a pale fan with a rim that closes in toward the camera as the
   * flash nears. The cone follows the camera (the snapshot's turret angle, which the flash takes).
   */
  /** « Le Plieur » (iteration 122): while it folds, the plane on its ramp grows out of a flat sheet, spinning, and nods; then it is gone (it flew). */
  private tankFold(v: TankView, t: RTank, dt: number) {
    const f = v.fold!;
    const folding = t.alive && !!((t.fx ?? 0) & FLAG_CHARGING);
    f.k = folding ? f.k + dt : 0;
    f.plane.visible = folding;
    if (!folding) return;
    const u = Math.min(1, f.k / FOLD_WARN);
    // a sheet (wide and flat) that folds into a dart (narrow, with its dihedral)
    f.plane.scale.set(1.25 * (0.6 + 0.4 * u), 1.25 * (0.3 + 0.7 * u), 1.25 * (1.9 - 0.9 * u));
    f.plane.rotation.x = (1 - u) * Math.sin(this.time * 14) * 0.8;
    f.plane.rotation.z = 0.18 + Math.sin(this.time * 9) * 0.05 * u;
    f.ramp.position.y = 0.2 + Math.sin(this.time * 20) * 0.01;
  }

  /** « Le Plieur » (iteration 122): the red rings under the tanks its planes chase, and how long each still shows. */
  private foldMarks = new Map<number, { ring: THREE.Mesh; t: number }>();
  /** Its plane is after tank `id`: a red ring shows under that tank for `seconds`. */
  foldMark(id: number, seconds: number) {
    let m = this.foldMarks.get(id);
    if (!m) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 32), new THREE.MeshBasicMaterial({ color: FOLD_TIP, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.renderOrder = 3;
      this.scene.add(ring);
      m = { ring, t: 0 };
      this.foldMarks.set(id, m);
    }
    m.t = Math.max(m.t, seconds);
  }
  /** How many tanks show a red ring right now (the tools read it). */
  foldMarksShown() { return this.foldMarks.size; }
  private animateFoldMarks(dt: number) {
    for (const [id, m] of this.foldMarks) {
      m.t -= dt;
      const v = this.tanks.get(id);
      if (m.t <= 0 || !v) { this.scene.remove(m.ring); m.ring.geometry.dispose(); (m.ring.material as THREE.Material).dispose(); this.foldMarks.delete(id); continue; }
      m.ring.visible = v.root.visible;
      m.ring.position.set(v.root.position.x, 0.04, v.root.position.z);
      const pulse = 1 + 0.18 * Math.sin(this.time * 10);
      m.ring.scale.setScalar(pulse * (v.scale ?? 1));
      (m.ring.material as THREE.MeshBasicMaterial).opacity = Math.min(1, m.t * 2) * (0.55 + 0.35 * Math.sin(this.time * 10));
    }
  }
  /** « Le Plieur » (iteration 122): 0 it starts folding (a flutter of coloured scraps off its stack), 2 shot while folding (the sheet torn to confetti). */
  foldBurst(x: number, y: number, what: number) {
    const n = what === 2 ? 22 : 8;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = (what === 2 ? 1.2 : 0.5) + Math.random() * 1.2;
      this.glow.emit({ x, y: 0.55, z: y, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.4, vz: Math.sin(a) * sp, life: 0.6 + Math.random() * 0.4, s0: 0.07, s1: 0.04, c0: 0xffffff, c1: FOLD_SHEETS[i % FOLD_SHEETS.length], grav: 4, drag: 2 });
    }
  }

  private tankPhoto(v: TankView, t: RTank, dt: number, visible: boolean) {
    const p = v.photo!;
    const posing = t.alive && !!((t.fx ?? 0) & FLAG_CHARGING);
    p.pose = posing ? p.pose + dt : 0;
    const u = Math.min(1, p.pose / PHOTO_WARN);
    const front = p.bellows.userData.front as THREE.Object3D;
    const stretch = posing ? 0.25 + u * 0.55 : 0;
    p.bellows.scale.x += (1 + stretch - p.bellows.scale.x) * Math.min(1, dt * 10);
    front.position.x = (front.userData.base as number) + (p.bellows.scale.x - 1) * 0.13;
    const bm = p.bulb.material as THREE.MeshStandardMaterial;
    bm.emissiveIntensity = posing ? 0.4 + u * 2.4 * (0.75 + 0.25 * Math.sin(this.time * (10 + u * 30))) : Math.max(0.1, bm.emissiveIntensity - dt * 4);
    p.k += ((posing && visible ? 1 : 0) - p.k) * Math.min(1, dt * 9);
    p.cone.visible = p.k > 0.02;
    if (!p.cone.visible) return;
    p.cone.rotation.y = -t.turret;
    (p.fan.material as THREE.MeshBasicMaterial).opacity = (0.2 + 0.22 * u) * p.k * (0.8 + 0.2 * Math.sin(this.time * 18));
    const r = PHOTO_REACH * (1 - 0.85 * u) + 0.6;
    p.rim.scale.set(r, 1, r);
    (p.rim.material as THREE.MeshBasicMaterial).opacity = 0.9 * p.k; // the sides share its material
  }

  /**
   * « Le Photographe » (iteration 120): 0 it raises its camera (a little puff of sparks round the bulb), 1 the flash (a
   * blinding white light over its cone, sparks out of the dish, a puff of smoke from the bulb), 2 shot while posing (the
   * bulb fizzles out in a grey puff).
   */
  photoBurst(id: number, x: number, y: number, what: number, ang: number) {
    const v = this.tanks.get(id);
    const hx = x - Math.cos(ang) * 0.05, hz = y - Math.sin(ang) * 0.05;
    if (what === 1) {
      this.flash.color.setHex(0xffffff);
      this.flash.position.set(x + Math.cos(ang) * 2.5, 1.6, y + Math.sin(ang) * 2.5);
      this.flash.intensity = 60;
      this.flashT = 0.22;
      this.lightning = Math.max(this.lightning, 0.35);
      for (let i = 0; i < 26; i++) {
        const a = ang + (Math.random() - 0.5) * PHOTO_HALF * 2, sp = 2 + Math.random() * 5;
        this.glow.emit({ x: hx, y: 0.85, z: hz, vx: Math.cos(a) * sp, vy: (Math.random() - 0.3) * 1.2, vz: Math.sin(a) * sp, life: 0.25 + Math.random() * 0.25, s0: 0.12, s1: 0.02, c0: 0xffffff, c1: 0xfff1a8, drag: 2.5 });
      }
      for (let k = 0; k < 5; k++) this.smoke.emit({ x: hx, y: 0.9, z: hz, vx: (Math.random() - 0.5) * 0.3, vy: 0.5 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.3, life: 1.1, s0: 0.06, s1: 0.22, c0: 0xf2f0ea, c1: 0xc8c4bc, drag: 2 });
      if (v?.photo) (v.photo.bulb.material as THREE.MeshStandardMaterial).emissiveIntensity = 4;
    } else if (what === 0) {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        this.glow.emit({ x: hx + Math.cos(a) * 0.2, y: 0.85, z: hz + Math.sin(a) * 0.2, vx: Math.cos(a) * 0.3, vy: 0.6, vz: Math.sin(a) * 0.3, life: 0.45, s0: 0.05, s1: 0.015, c0: 0xfff6c8, c1: PHOTO_BRASS, drag: 1.5 });
      }
    } else {
      for (let k = 0; k < 8; k++) this.smoke.emit({ x: hx + (Math.random() - 0.5) * 0.2, y: 0.85, z: hz + (Math.random() - 0.5) * 0.2, vx: (Math.random() - 0.5) * 0.5, vy: 0.4 + Math.random() * 0.4, vz: (Math.random() - 0.5) * 0.5, life: 0.9, s0: 0.06, s1: 0.24, c0: 0x8a8580, c1: 0xb8b4ae, drag: 2 });
    }
  }

  /** Where tank `id` is drawn now (undefined when it is not on the table). */
  tankAt(id: number): { x: number; y: number } | undefined {
    const v = this.tanks.get(id);
    return v ? { x: v.root.position.x, y: v.root.position.z } : undefined;
  }

  /**
   * « Le Photographe » (iteration 120): the picture it just took, a square of the current frame around (x, y) on the
   * table (about `size` tiles across), drawn into a small canvas (the drawing buffer is only valid right after a render).
   */
  snapshot(x: number, y: number, size = 6, px = 220): HTMLCanvasElement | undefined {
    try {
      this.renderer.render(this.scene, this.camera);
      const c = this.renderer.domElement;
      const ctr = new THREE.Vector3(x, 0.3, y).project(this.camera);
      const edge = new THREE.Vector3(x + size / 2, 0.3, y).project(this.camera);
      const cx = ((ctr.x + 1) / 2) * c.width, cy = ((1 - ctr.y) / 2) * c.height;
      const half = Math.max(40, Math.abs(((edge.x - ctr.x) / 2) * c.width));
      const sx = Math.max(0, Math.min(c.width - half * 2, cx - half)), sy = Math.max(0, Math.min(c.height - half * 2, cy - half));
      const out = document.createElement('canvas');
      out.width = out.height = px;
      const g = out.getContext('2d');
      if (!g) return;
      g.drawImage(c, sx, sy, half * 2, half * 2, 0, 0, px, px);
      // a warm old-photo tint and a soft vignette
      g.globalCompositeOperation = 'multiply';
      g.fillStyle = 'rgba(255, 226, 180, 0.35)';
      g.fillRect(0, 0, px, px);
      g.globalCompositeOperation = 'source-over';
      const vg = g.createRadialGradient(px / 2, px / 2, px * 0.3, px / 2, px / 2, px * 0.72);
      vg.addColorStop(0, 'rgba(255,255,255,0.18)');
      vg.addColorStop(1, 'rgba(40,24,10,0.45)');
      g.fillStyle = vg;
      g.fillRect(0, 0, px, px);
      return out;
    } catch {
      return undefined;
    }
  }

  /** « Le Perroquet » (iteration 119): its head bobs as it drives; after a squawk, it flaps its wings and bows. */
  private tankParrot(v: TankView, t: RTank, dt: number) {
    const p = v.parrot!;
    p.flap = Math.max(0, p.flap - dt);
    const f = p.flap > 0 && t.alive ? Math.min(1, p.flap * 3) : 0;
    p.head.rotation.z = Math.sin(this.time * 4 + t.id) * 0.12 - f * 0.35 * (0.5 + 0.5 * Math.sin(this.time * 30));
    p.head.position.x = 0.05 + Math.sin(this.time * 2.5 + t.id) * 0.012;
    for (const w of p.wings) w.rotation.x = w.userData.side * (f * (0.6 + 0.6 * Math.sin(this.time * 34)));
    p.bird.position.y = 0.17 + f * 0.04 * Math.abs(Math.sin(this.time * 17));
  }

  /** « Le Perroquet » (iteration 119): dotted paths on the floor of the echoes a Perroquet is about to fire, until it fires. */
  private echoes: { line: THREE.Group; mat: THREE.MeshBasicMaterial; t: number; id: number }[] = [];
  private static echoDot = new THREE.CircleGeometry(0.09, 10).rotateX(-Math.PI / 2);

  /**
   * « Le Perroquet » (iteration 119): it heard a shot. It squawks and flaps, and the path its echo will take (pts, cast by
   * the caller from where it stands) shows on the floor as a line of red dots until it fires.
   */
  /** « Le Prisme » (iteration 126): a shell splits on a wall there, a burst of white light breaking into the colours. */
  /** « Le Jongleur » (iteration 128): a ball tossed up, thrown, caught back, or all its balls dropping (see JUG_TOSSED…). */
  juggle(x: number, y: number, what: number, id: number) {
    const v = this.tanks.get(id);
    if (what === JUG_TOSSED) {
      for (let i = 0; i < 6; i++) this.glow.emit({ x: x + (Math.random() - 0.5) * 0.3, y: 0.55, z: y + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 0.4, vy: 1 + Math.random(), vz: (Math.random() - 0.5) * 0.4, life: 0.45, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: JUG_BALLS[i % 3], drag: 1.5 });
    } else if (what === JUG_THROW) {
      if (v?.jug) v.jug.bob = 1;
      for (let i = 0; i < 8; i++) {
        const a = Math.random() * Math.PI * 2;
        this.glow.emit({ x, y: 0.6, z: y, vx: Math.cos(a) * 0.9, vy: 0.5 + Math.random() * 0.6, vz: Math.sin(a) * 0.9, life: 0.35, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: JUG_BALLS[i % 3], drag: 2 });
      }
    } else if (what === JUG_CAUGHT) {
      if (v?.jug) v.jug.bob = 0.6;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        this.glow.emit({ x, y: 0.6, z: y, vx: Math.cos(a) * 1.2, vy: 0.6, vz: Math.sin(a) * 1.2, life: 0.4, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: JUG_BALLS[1], drag: 2.5 });
      }
    } else if (what === JUG_DROP) {
      // the ball tumbles down and bounces on the table
      for (let i = 0; i < 5; i++) {
        const a = Math.random() * Math.PI * 2, sp = 0.4 + Math.random() * 0.8;
        this.debris.emit({ x, y: 0.8, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 1.5, vz: Math.sin(a) * sp, life: 0.8, s0: 0.08, s1: 0.04, c0: JUG_BALLS[i % 3], c1: JUG_BALLS[(i + 1) % 3], grav: 7, drag: 1 });
      }
    }
  }

  // -------------------------------------------------------------- « La Tortue » (iteration 130)

  /**
   * The Tortue: in its shell (FLAG_SHELLED), head, feet, tail and gun slide in and the dome shakes; on its back
   * (FLAG_FLIPPED), it turns over along its length, rocks on its dome and waves its feet in the air; just out and unable
   * to hide (FLAG_CHARGING), a green ring blinks on the floor under it.
   */
  private tankTurtle(v: TankView, t: RTank, dt: number, visible: boolean) {
    const tu = v.turtle!, fx = t.fx ?? 0;
    const hide = t.alive && !!(fx & FLAG_SHELLED), flip = t.alive && !!(fx & FLAG_FLIPPED), open = t.alive && !!(fx & FLAG_CHARGING);
    tu.k += ((hide ? 1 : 0) - tu.k) * Math.min(1, dt * 16);
    const f0 = tu.f;
    tu.f += ((flip ? 1 : 0) - tu.f) * Math.min(1, dt * (flip ? 7 : 4));
    if (Math.abs(tu.f - (flip ? 1 : 0)) < 0.002) tu.f = flip ? 1 : 0;
    const out = 1 - tu.k;
    tu.head.position.x = 0.3 + 0.16 * out;
    tu.head.scale.setScalar(0.3 + 0.7 * out);
    tu.tail.scale.setScalar(Math.max(0.01, out));
    for (let i = 0; i < tu.feet.length; i++) {
      const ft = tu.feet[i];
      ft.scale.set(1.3 * Math.max(0.01, out), 0.6 * Math.max(0.01, out), Math.max(0.01, out));
      ft.rotation.x = tu.f * Math.sin(this.time * 15 + i * 1.7) * 0.7; // on its back, the feet paddle in the air
    }
    const gun = Math.max(0, 1 - Math.max(tu.k, tu.f) * 1.4);
    v.turret.visible = gun > 0.03;
    if (v.turret.visible) v.turret.scale.setScalar(v.scale * (0.35 + 0.65 * gun));
    tu.shake = Math.max(0, tu.shake - dt * 3);
    tu.shell.position.x = Math.sin(this.time * 60) * 0.02 * tu.shake;
    tu.shell.position.y = 0.3 - 0.03 * tu.k;
    if (tu.f > 0 || f0 > 0) {
      v.hull.rotation.x = Math.PI * tu.f;
      v.hull.rotation.z = tu.f * Math.sin(this.time * 5 + t.id) * 0.14;
      v.hull.position.y = 0.56 * tu.f + Math.sin(Math.PI * tu.f) * 0.35;
    }
    const slit = tu.shell.getObjectByName('slit') as THREE.Mesh | undefined;
    if (slit) { // « La Grande Tortue » (iteration 131): her bare back glows, brighter for a moment when struck
      const fl = (slit.userData.flash = Math.max(0, (slit.userData.flash ?? 0) - dt * 2.5));
      (slit.material as THREE.MeshBasicMaterial).opacity = Math.min(1, 0.55 + 0.25 * Math.sin(this.time * 5) + fl);
      slit.scale.set(1.04 * (1 + 0.08 * fl), 0.88 * (1 + 0.08 * fl), 1);
    }
    tu.ring.visible = open && visible;
    if (tu.ring.visible) (tu.ring.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.35 * (0.5 + 0.5 * Math.sin(this.time * 18));
  }

  /** The Tortue: a puff of dust as it pulls in (0), a little « pop » out (1), a jolt of wood chips and stars as it turns over (2), dust as it lands back on its feet (3). */
  /** « La Grande Tortue » (iteration 131): 0 she stops to lay (dust, a wobble), 1 the eggs drop, 2 a shell in her back (red sparks and the ring flashes), 3 she falls (golden scutes fly), 4 an egg hatches (shell bits). */
  gturtleFx(x: number, y: number, what: number, id: number) {
    const v = this.tanks.get(id);
    if (v?.turtle && (what === 0 || what === 2)) v.turtle.shake = 1;
    if (what === 2 && v) {
      const slit = v.turtle?.shell.getObjectByName('slit') as THREE.Mesh | undefined;
      if (slit) slit.userData.flash = 1;
      for (let k = 0; k < 14; k++) { const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2; this.glow.emit({ x, y: 0.55, z: y, vx: Math.cos(a) * sp, vy: 1 + Math.random() * 1.5, vz: Math.sin(a) * sp, life: 0.45, s0: 0.1, s1: 0.02, c0: 0xffd0a0, c1: GT_SLIT, grav: 3, drag: 1.5 }); }
      return;
    }
    if (what === 3 || what === 4) {
      const n = what === 3 ? 26 : 8;
      for (let k = 0; k < n; k++) this.debris.emit({ x, y: what === 3 ? 0.5 : 0.15, z: y, vx: (Math.random() - 0.5) * (what === 3 ? 5 : 2), vy: 1.5 + Math.random() * (what === 3 ? 3 : 1.5), vz: (Math.random() - 0.5) * (what === 3 ? 5 : 2), life: 0.8, s0: 0.07, s1: 0.03, c0: what === 3 ? GT_SCUTE : GT_EGG, c1: what === 3 ? GT_BELL : 0xe8dcc0, grav: 9, drag: 0.6 });
      return;
    }
    for (let k = 0; k < (what === 1 ? 10 : 6); k++) {
      const a = (k / 6) * Math.PI * 2 + Math.random() * 0.4, sp = 0.6 + Math.random() * 0.8;
      this.smoke.emit({ x: x + Math.cos(a) * 0.5, y: 0.08, z: y + Math.sin(a) * 0.5, vx: Math.cos(a) * sp, vy: 0.3 + Math.random() * 0.3, vz: Math.sin(a) * sp, life: 0.5, s0: 0.06, s1: 0.16, c0: 0xe8d6b4, c1: 0xcfb894, drag: 2.5 });
    }
  }

  turtleFx(x: number, y: number, what: number, id: number) {
    const v = this.tanks.get(id);
    if (v?.turtle && what === 0) v.turtle.shake = 1;
    const n = what === 2 ? 14 : what === 1 ? 3 : 7;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + Math.random() * 0.4, sp = 0.8 + Math.random() * (what === 2 ? 1.8 : 0.8);
      if (what === 2) this.glow.emit({ x, y: 0.6, z: y, vx: Math.cos(a) * sp, vy: 1.2 + Math.random(), vz: Math.sin(a) * sp, life: 0.6, s0: 0.09, s1: 0.02, c0: 0xfff2a8, c1: 0xffb43d, grav: 3, drag: 1.5 });
      else this.smoke.emit({ x: x + Math.cos(a) * 0.4, y: 0.08, z: y + Math.sin(a) * 0.4, vx: Math.cos(a) * sp, vy: 0.3 + Math.random() * 0.3, vz: Math.sin(a) * sp, life: 0.45, s0: 0.05, s1: 0.14, c0: 0xe8d6b4, c1: 0xcfb894, drag: 2.5 });
    }
    if (what === 2) for (let k = 0; k < 8; k++) this.debris.emit({ x, y: 0.3, z: y, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 1.5, vz: (Math.random() - 0.5) * 3, life: 0.6, s0: 0.05, s1: 0.03, c0: TURTLE_RIM, c1: TURTLE_SCUTE, grav: 9, drag: 0.6 });
  }

  prismSplit(x: number, y: number) {
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.8 + Math.random() * 1.6;
      this.glow.emit({ x, y: 0.45, z: y, vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 0.8, vz: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.25, s0: 0.1, s1: 0.01, c0: 0xffffff, c1: PRISM_TRAIL[i % PRISM_TRAIL.length], drag: 2 });
    }
    this.glow.emit({ x, y: 0.45, z: y, life: 0.25, s0: 0.6, s1: 0.05, c0: 0xffffff, c1: 0xdff6ff });
  }

  parrotHeard(id: number, pts: { x: number; y: number }[]) {
    const v = this.tanks.get(id);
    if (v?.parrot) v.parrot.flap = 0.7;
    if (pts.length < 2) return;
    const mat = new THREE.MeshBasicMaterial({ color: PARROT_RED, transparent: true, opacity: 0.95, depthWrite: false });
    const line = new THREE.Group();
    let carry = 0.45, n = 0; // the first dot clears its hull
    for (let i = 1; i < pts.length && n < 80; i++) {
      const a = pts[i - 1], b = pts[i], len = Math.hypot(b.x - a.x, b.y - a.y);
      let d = carry;
      for (; d < len && n < 80; d += 0.32, n++) {
        const dot = new THREE.Mesh(Renderer.echoDot, mat);
        dot.position.set(a.x + ((b.x - a.x) * d) / len, 0.05, a.y + ((b.y - a.y) * d) / len);
        dot.renderOrder = 3;
        line.add(dot);
      }
      carry = d - len;
    }
    this.scene.add(line);
    this.echoes.push({ line, mat, t: PARROT_DELAY + 0.15, id });
  }

  /** « Le Perroquet » (iteration 119): it fires its echo (its dotted path goes, a puff of red and yellow feathers). */
  parrotEcho(id: number, x: number, y: number) {
    const v = this.tanks.get(id);
    if (v?.parrot) v.parrot.flap = Math.max(v.parrot.flap, 0.4);
    const i = this.echoes.findIndex((e) => e.id === id);
    if (i >= 0) { this.dropEcho(this.echoes[i]); this.echoes.splice(i, 1); }
    for (let k = 0; k < 6; k++) {
      const a = Math.random() * Math.PI * 2;
      this.debris.emit({ x: x + Math.cos(a) * 0.1, y: 0.75, z: y + Math.sin(a) * 0.1, vx: Math.cos(a) * 0.7, vy: 0.9 + Math.random(), vz: Math.sin(a) * 0.7, life: 0.8, s0: 0.05, s1: 0.03, c0: k % 3 === 0 ? PARROT_YELLOW : k % 3 === 1 ? PARROT_RED : PARROT_BLUE, c1: 0xffffff, grav: 2.5, drag: 2.5 });
    }
  }

  private dropEcho(e: { line: THREE.Group; mat: THREE.Material }) {
    this.scene.remove(e.line);
    e.mat.dispose();
  }

  private animateEchoes(dt: number) {
    this.echoes = this.echoes.filter((e) => {
      e.t -= dt;
      if (e.t <= 0) { this.dropEcho(e); return false; }
      e.mat.opacity = 0.95 * Math.min(1, e.t * 4) * (0.65 + 0.35 * Math.sin(this.time * 24));
      return true;
    });
  }

  /** « Le Clairon » (iteration 111): its bugle swings up to its mouth while it calls (FLAG_CHARGING), its plume nods. */
  private tankBugler(v: TankView, t: RTank, dt: number, visible: boolean) {
    const b = v.bugler!;
    const raised = t.alive && !!((t.fx ?? 0) & FLAG_CHARGING);
    b.up += ((raised ? 1 : 0) - b.up) * Math.min(1, dt * 10);
    b.horn.rotation.z = b.up * 0.9;
    b.horn.position.set(-b.up * 0.08, 0.1 + b.up * 0.14, 0.17 - b.up * 0.1);
    b.plume.rotation.x = Math.sin(this.time * 5 + t.id) * 0.12 + (raised ? Math.sin(this.time * 24) * 0.1 : 0);
    if (raised && visible && Math.random() < 10 * dt) {
      const a = t.turret, bx = t.x + Math.cos(a) * 0.35, bz = t.y + Math.sin(a) * 0.35;
      this.glow.emit({ x: bx, y: 0.85, z: bz, vx: Math.cos(a) * 0.8, vy: 0.6, vz: Math.sin(a) * 0.8, life: 0.45, s0: 0.05, s1: 0.015, c0: 0xfff2b0, c1: BUGLER_BRASS });
    }
  }

  /**
   * « Le Clairon » (iteration 111): an enemy under the charge carries a golden note that bobs over it, and kicks up a
   * little golden dust as it hurries. The charge is over when its time is up or its Clairon fell (bugleBurst 2).
   */
  private tankCharge(v: TankView, t: RTank, dt: number, visible: boolean) {
    for (const [id, until] of this.charges) if (until <= this.time) this.charges.delete(id);
    const on = this.charges.size > 0 && t.alive && visible && v.info.kind !== 'player' && v.info.kind !== 'fort' && v.info.kind !== 'turret' && v.info.kind !== 'bugler';
    if (on && !v.charge) {
      const note = new THREE.Sprite(new THREE.SpriteMaterial({ map: chargeNoteTexture(), transparent: true, depthWrite: false }));
      note.renderOrder = 5;
      this.scene.add(note);
      v.charge = { note, k: 0 };
    }
    const c = v.charge;
    if (!c) return;
    c.k += ((on ? 1 : 0) - c.k) * Math.min(1, dt * 8);
    const s = 0.52 * c.k * (1 + Math.sin(this.time * 9 + t.id) * 0.06);
    c.note.scale.set(s, s, s);
    c.note.position.set(t.x, 1.25 * v.scale + 0.15 + Math.sin(this.time * 6 + t.id) * 0.06, t.y);
    c.note.visible = c.k > 0.02;
    if (on && Math.random() < 8 * dt) this.glow.emit({ x: t.x - Math.cos(t.body) * 0.4, y: 0.08, z: t.y - Math.sin(t.body) * 0.4, vx: -Math.cos(t.body) * 0.5, vy: 0.4, vz: -Math.sin(t.body) * 0.5, life: 0.35, s0: 0.05, s1: 0.01, c0: 0xfff2b0, c1: BUGLER_BRASS });
    if (!on && c.k < 0.02) { this.scene.remove(c.note); c.note.material.dispose(); v.charge = undefined; }
  }

  jesterBurst(x: number, y: number, what: number) {
    if (what === 2) {
      for (let k = 0; k < 10; k++) this.smoke.emit({ x: x + (Math.random() - 0.5) * 0.3, y: 0.4, z: y + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 0.6, vy: 0.6 + Math.random() * 0.5, vz: (Math.random() - 0.5) * 0.6, life: 1, s0: 0.1, s1: 0.3, c0: 0xc9ced6, c1: 0xeef1f4, drag: 2 });
      return;
    }
    const n = what === 1 ? 26 : 12;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = (what === 1 ? 1.5 : 0.8) + Math.random() * 1.5;
      this.glow.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * sp, vy: 1.2 + Math.random() * 2, vz: Math.sin(a) * sp, life: 0.55 + Math.random() * 0.3, s0: 0.07, s1: 0.03, c0: [JESTER_RED, JESTER_GOLD, 0x5ad1ff, 0xff6fb0][i % 4], drag: 2.5, grav: 4 });
    }
    if (what === 1) this.shake = Math.max(this.shake, 0.06);
  }

  /** A giant seed of the Semeur: a striped wooden seed with a sprout, and a ring on the floor that shows its reach. */
  private newSeed(mn: RMine): THREE.Group {
    const g = new THREE.Group();
    const body = new THREE.Group();
    const shell = new THREE.Mesh(sowerGeo.seed, seedMat.clone());
    shell.scale.set(1, 0.78, 0.86);
    shell.position.y = 0.24;
    const seam = new THREE.Mesh(sowerGeo.seam, seamMat);
    seam.position.y = 0.24;
    seam.scale.set(1, 0.86, 1);
    const stem = new THREE.Mesh(sowerGeo.stem, leafMat);
    stem.position.y = 0.5;
    const leaf = new THREE.Mesh(sowerGeo.leaf, leafMat);
    leaf.scale.set(0.9, 0.3, 0.45);
    leaf.position.set(0.07, 0.6, 0);
    leaf.rotation.z = 0.4;
    const led = new THREE.Mesh(geo.mineLed, this.ledOff);
    led.position.set(0, 0.47, 0.12);
    led.name = 'led';
    body.add(shell, seam, stem, leaf, led);
    body.traverse((o) => { o.castShadow = true; });
    g.add(body);
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xff9a3a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.scale.setScalar(SEED_BLAST);
    ring.position.set(mn.x, 0.035, mn.y);
    this.scene.add(ring);
    const age = mn.seed ?? 0;
    const from = this.sowFrom && this.time - this.sowFrom.at < 0.6 && age < SEED_FLIGHT ? this.sowFrom : undefined;
    g.userData = { seed: true, body, shell: shell.material, ring, born: this.time - age, fx: from?.x ?? mn.x, fy: from?.y ?? mn.y };
    g.position.set(mn.x, 0, mn.y);
    this.scene.add(g);
    this.mines.set(mn.id, g);
    return g;
  }

  private syncSeed(g: THREE.Group, mn: RMine) {
    const ud = g.userData as { body: THREE.Group; shell: THREE.MeshStandardMaterial; ring: THREE.Mesh; born: number; fx: number; fy: number };
    const age = this.time - ud.born;
    const u = Math.min(1, age / SEED_FLIGHT);
    // in the air: an arc from the hopper to where it lands, spinning
    if (u < 1) {
      g.position.set(ud.fx + (mn.x - ud.fx) * u, Math.sin(Math.PI * u) * 1.6, ud.fy + (mn.y - ud.fy) * u);
      ud.body.rotation.z = u * 7;
    } else {
      if (ud.body.rotation.z) {
        ud.body.rotation.z = 0;
        for (let i = 0; i < 8; i++) {
          const a = Math.random() * Math.PI * 2;
          this.smoke.emit({ x: mn.x, y: 0.1, z: mn.y, vx: Math.cos(a) * 1.4, vy: 0.3, vz: Math.sin(a) * 1.4, life: 0.5, s0: 0.08, s1: 0.2, c0: 0xc9a77a, c1: 0xefe0c4, drag: 3 });
        }
      }
      g.position.x += (mn.x - g.position.x) * 0.5;
      g.position.z += (mn.y - g.position.z) * 0.5;
      g.position.y = 0;
    }
    // it swells as it ripens, glows, then blinks fast before it bursts
    const ripe = Math.min(1, Math.max(0, age - SEED_FLIGHT) / (SEED_RIPEN[0] - SEED_FLIGHT));
    const pulse = mn.blink ? 0.5 + 0.5 * Math.sin(this.time * 24) : 0.5 + 0.5 * Math.sin(this.time * (3 + ripe * 6));
    const sc = 0.9 + ripe * 0.22 + (mn.blink ? pulse * 0.08 : 0);
    ud.body.scale.set(sc, sc * (1 + (mn.blink ? pulse * 0.06 : 0)), sc);
    ud.shell.emissiveIntensity = ripe * 0.25 + (mn.blink ? pulse * 0.9 : 0);
    const ring = ud.ring;
    ring.position.set(g.position.x, 0.035, g.position.z);
    (ring.material as THREE.MeshBasicMaterial).opacity = u < 1 ? 0 : 0.18 + ripe * 0.25 + (mn.blink ? pulse * 0.35 : 0);
    (ring.material as THREE.MeshBasicMaterial).color.setHex(mn.blink ? 0xff4020 : 0xff9a3a);
    const led = g.getObjectByName('led') as THREE.Mesh;
    led.material = (mn.blink ? pulse > 0.5 : pulse > 0.85) ? this.ledOn : this.ledOff;
  }

  /** The Semeur sows (iteration 25): its hopper shakes, a puff of chaff, and the seeds fly out of it. */
  sow(x: number, y: number, id: number) {
    this.sowFrom = { x, y, at: this.time };
    const v = this.tanks.get(id);
    if (v?.hopper) v.hopper.userData.shake = 1;
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, s = 0.6 + Math.random() * 2;
      this.debris.emit({ x, y: 1, z: y, vx: Math.cos(a) * s, vy: 2 + Math.random() * 3, vz: Math.sin(a) * s, life: 0.9 + Math.random() * 0.5, s0: 0.05, s1: 0.03, c0: Math.random() < 0.5 ? 0xe8b04a : 0x7fd05a, c1: 0x8a6a2a, grav: 9, drag: 0.6 });
    }
  }

  /** A seed bursts: a wide shock wave, a shower of leaves and chaff. */
  seedBurst(x: number, y: number, r: number) {
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.06, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.55, size: r * 1.15 });
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 3.5;
      this.debris.emit({ x, y: 0.4, z: y, vx: Math.cos(a) * s, vy: 2 + Math.random() * 4, vz: Math.sin(a) * s, life: 1.2 + Math.random() * 0.8, s0: 0.06 + Math.random() * 0.05, s1: 0.03, c0: Math.random() < 0.6 ? 0x6fcf4f : 0xe8b04a, c1: 0x3a5a1a, grav: 6, drag: 1.2 });
    }
    this.shake = Math.max(this.shake, 0.45);
  }

  // ---------------------------------------------------------------- effects

  muzzle(x: number, y: number, ang: number, rocket: boolean, shooterId: number) {
    const v = this.tanks.get(shooterId);
    if (v) { v.recoil = 1; v.seenT = 1.6; }
    if (this.night > 0.3 && this.flashT <= 0) {
      // the muzzle flash lights up the night (and gives the shooter away)
      this.flash.position.set(x, 0.8, y);
      this.flash.intensity = 9;
      this.flashT = 0.09;
    }
    const dx = Math.cos(ang), dy = Math.sin(ang);
    for (let i = 0; i < 8; i++) {
      const s = 1 + Math.random() * 2.5;
      this.glow.emit({ x, y: 0.45, z: y, vx: dx * s + (Math.random() - 0.5), vy: Math.random() * 0.6, vz: dy * s + (Math.random() - 0.5), life: 0.12 + Math.random() * 0.08, s0: 0.12, s1: 0.02, c0: rocket ? 0xffc060 : 0xfff0c0, c1: 0xff6020, drag: 6 });
    }
    for (let i = 0; i < 5; i++) {
      this.smoke.emit({ x, y: 0.45, z: y, vx: dx * (0.5 + Math.random()), vy: 0.3 + Math.random() * 0.4, vz: dy * (0.5 + Math.random()), life: 0.5 + Math.random() * 0.3, s0: 0.06, s1: 0.2, c0: 0xf0ece4, c1: 0xffffff, drag: 3 });
    }
  }

  /** « Détonateur » (iteration 52): its owner presses the button, a ring of radio waves pulses out of the mine. */
  detonate(x: number, y: number) {
    for (const k of [0, 1]) {
      const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: BONUS_INFO.remote.color, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.5 + k * 0.15, y);
      this.scene.add(ring);
      this.shocks.push({ mesh: ring, t: 0, max: 0.22 + k * 0.1, size: 0.5 + k * 0.4 });
    }
    for (let i = 0; i < 8; i++) this.glow.emit({ x, y: 0.5, z: y, vx: (Math.random() - 0.5) * 1.5, vy: 1.5 + Math.random(), vz: (Math.random() - 0.5) * 1.5, life: 0.25, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: BONUS_INFO.remote.color, grav: 4 });
  }

  /** « Passe-muraille » (iteration 52): a puff of pale wisps where a ghost shell goes into a wall (0), out of it (1) or fades inside (2). */
  ghostPuff(x: number, y: number, phase: number) {
    const n = phase === 1 ? 10 : 14;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.4 + Math.random() * (phase === 2 ? 0.8 : 1.4);
      this.glow.emit({ x, y: 0.5, z: y, vx: Math.cos(a) * sp, vy: 0.6 + Math.random() * 0.8, vz: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.3, s0: 0.12, s1: 0.02, c0: 0xffffff, c1: BONUS_INFO.ghost.color, drag: 2 });
    }
    if (phase !== 1) for (let i = 0; i < 4; i++) this.smoke.emit({ x: x + (Math.random() - 0.5) * 0.2, y: 0.55, z: y + (Math.random() - 0.5) * 0.2, vy: 0.5, life: 0.7, s0: 0.1, s1: 0.28, c0: 0xe8fff8, c1: 0xf6fffc, drag: 2 });
  }

  spark(x: number, y: number) {
    for (let i = 0; i < 7; i++) {
      const a = Math.random() * Math.PI * 2;
      this.glow.emit({ x, y: 0.45, z: y, vx: Math.cos(a) * 2.5, vy: Math.random() * 2, vz: Math.sin(a) * 2.5, life: 0.18, s0: 0.05, s1: 0.01, c0: 0xffe6a0, c1: 0xff8020, grav: 6 });
    }
  }

  pop(x: number, y: number) {
    this.spark(x, y);
    for (let i = 0; i < 6; i++) {
      this.smoke.emit({ x: x + (Math.random() - 0.5) * 0.2, y: 0.45, z: y + (Math.random() - 0.5) * 0.2, vy: 0.4, life: 0.6, s0: 0.08, s1: 0.22, c0: 0xdedad2, c1: 0xf4f2ee, drag: 2 });
    }
  }

  explosion(x: number, y: number, big: boolean, tint?: number) {
    const n = big ? 60 : 40;
    const radius = big ? MINE_BLAST : 1;
    this.snowBlast(x, y, radius); // the blast blows the snow away (iteration 42)
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (0.5 + Math.random() * 3.5) * (big ? 1.4 : 1);
      this.glow.emit({
        x, y: 0.35, z: y, vx: Math.cos(a) * s, vy: 0.5 + Math.random() * 3, vz: Math.sin(a) * s,
        life: 0.35 + Math.random() * 0.4, s0: 0.22 + Math.random() * 0.2, s1: 0.02, c0: Math.random() < 0.5 ? 0xfff0a0 : 0xffa040, c1: 0xc02000, drag: 3, grav: -1,
      });
    }
    for (let i = 0; i < n * 0.7; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * 1.8 * radius;
      this.smoke.emit({
        x: x + Math.cos(a) * 0.2, y: 0.3, z: y + Math.sin(a) * 0.2, vx: Math.cos(a) * s, vy: 0.6 + Math.random() * 1.5, vz: Math.sin(a) * s,
        life: 1.2 + Math.random() * 1.2, s0: 0.2, s1: 0.55 + Math.random() * 0.3, c0: 0x3a3a3a, c1: 0xb8b4ae, drag: 2.2,
      });
    }
    if (tint !== undefined) {
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2;
        this.debris.emit({
          x, y: 0.4, z: y, vx: Math.cos(a) * (1 + Math.random() * 3), vy: 2 + Math.random() * 4, vz: Math.sin(a) * (1 + Math.random() * 3),
          life: 1.4 + Math.random(), s0: 0.06 + Math.random() * 0.06, s1: 0.03, c0: tint, c1: 0x2a2a2a, grav: 10, drag: 0.4,
        });
      }
    }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xfff1d0, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.05, y);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.45, size: radius * 1.2 });
    this.flash.position.set(x, 1.2, y);
    this.flash.intensity = big ? 40 : 25;
    this.flashT = 0.25;
    this.shake = Math.max(this.shake, big ? 0.35 : 0.22);
    this.floorMark((g) => {
      const r = (big ? 1.3 : 0.85) * PX;
      const sg = g.createRadialGradient(x * PX, y * PX, 2, x * PX, y * PX, r);
      sg.addColorStop(0, 'rgba(30,20,10,0.55)');
      sg.addColorStop(1, 'rgba(30,20,10,0)');
      g.fillStyle = sg;
      g.beginPath();
      g.arc(x * PX, y * PX, r, 0, Math.PI * 2);
      g.fill();
    });
  }

  private deathMark(x: number, y: number, info: TankInfo) {
    const color = '#' + new THREE.Color(info.kind === 'player' ? info.color : enemyColor(info.kind)).getHexString();
    const big = tankRadius(info.kind) / TANK_R;
    this.floorMark((g) => {
      g.save();
      g.translate(x * PX, y * PX);
      g.rotate(0.2);
      g.strokeStyle = 'rgba(25,15,8,0.75)';
      g.lineCap = 'round';
      g.lineWidth = 9 * big;
      const s = PX * 0.3 * big;
      g.beginPath(); g.moveTo(-s, -s); g.lineTo(s, s); g.moveTo(s, -s); g.lineTo(-s, s); g.stroke();
      g.strokeStyle = color;
      g.globalAlpha = 0.5;
      g.lineWidth = 4 * big;
      g.stroke();
      g.restore();
    });
  }

  // ---------------------------------------------------------------- frame

  render(dt: number) {
    if ((this.canvas.clientWidth || innerWidth) !== this.sizeW || (this.canvas.clientHeight || innerHeight) !== this.sizeH) this.resize();
    this.time += dt;
    if (this.obusRing) { if (!this.obusSeen) this.obusRing.visible = false; this.obusSeen = false; }
    if (this.ballGuideMeshes) { if (!this.ballGuideSeen) for (const m of [...this.ballGuideMeshes.dots, ...this.ballGuideMeshes.rings]) m.visible = false; this.ballGuideSeen = false; } // « La Balle magique » (iteration 127): only while drawn // « L’Obusier » (iteration 95): only while drawn
    this.glow.update(dt);
    this.smoke.update(dt);
    this.debris.update(dt);
    if (this.doveList.length) this.animateDoves(dt);
    this.animatePortals(dt);
    if (this.quickSwirls.length) this.animateQuick(dt);
    this.animateTunnels(dt);
    this.animateSnow(dt);
    if (this.festiveGroup?.visible) this.animateFestive(dt);
    if (this.newYearOn) this.animateNewYear(dt);
    this.animateWind(dt);
    this.animateFog(dt);
    this.animateBlizzard();
    this.animateFlags(dt);
    this.animateCrown(dt);
    this.animatePetard(dt);
    if (this.beltMesh) this.beltTex.offset.x = (this.beltTex.offset.x - dt * BELT_SPEED) % 1;
    if (this.night !== this.nightTarget) this.night = Math.min(this.nightTarget, (performance.now() - this.nightStart) / 1200); // real time, even at a low frame rate
    this.applyNight();
    this.animateStorm(dt);
    this.animateQuakes(dt);
    this.animateRising(dt);
    if (this.gates.size || this.lifts.size || this.switches.length) this.animateGates(dt);
    this.animateFalling(dt);
    if (this.kegs.size) this.animateKegs(dt); // « Les tonneaux » (iteration 118)
    if (this.ramps.size || this.leapMarks.length) this.animateRamps(dt); // « Les tremplins » (iteration 125)
    if (this.loosePieces.size || this.sinkingPieces.length) this.animatePuzzle(dt); // « Le puzzle » (iteration 91)
    if (this.sinkingSlabs.length) this.animateSlabs(dt); // « La glace qui craque » (iteration 101)
    if (this.night > 0.5 && Math.random() < 5 * dt) {
      // fireflies drifting over the table
      this.glow.emit({
        x: 1 + Math.random() * (W - 2), y: 0.3 + Math.random() * 0.7, z: 1 + Math.random() * (H - 2),
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.3) * 0.2, vz: (Math.random() - 0.5) * 0.5,
        life: 2.5 + Math.random() * 1.5, s0: 0.05, s1: 0.01, c0: 0xf0ff9a, c1: 0x5cff8a, drag: 0.1,
      });
    }
    for (let i = this.shocks.length - 1; i >= 0; i--) {
      const s = this.shocks[i];
      s.t += dt;
      const u = s.t / s.max;
      if (u >= 1) {
        this.scene.remove(s.mesh);
        (s.mesh.material as THREE.Material).dispose();
        this.shocks.splice(i, 1);
        continue;
      }
      const k = 0.2 + (1 - Math.pow(1 - u, 3)) * s.size;
      s.mesh.scale.set(k, k, k);
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - u);
    }
    if (this.flashT > 0) {
      this.flashT -= dt;
      this.flash.intensity *= Math.exp(-dt * 14);
      if (this.flashT <= 0) this.flash.intensity = 0;
    }
    this.floorTimer -= dt;
    if (this.floorDirty && this.floorTimer <= 0) {
      this.floorTex.needsUpdate = true;
      this.floorDirty = false;
      this.floorTimer = 0.1;
    }
    this.stepSnowLayer(dt);
    if (this.scratchCtx) {
      // the skate scratches fade slowly (a few seconds), as the ice smooths over
      this.scratchFade += dt;
      if (this.scratchFade > 0.5) {
        this.scratchFade = 0;
        const g = this.scratchCtx;
        g.globalCompositeOperation = 'destination-out';
        g.fillStyle = 'rgba(0,0,0,0.06)';
        g.fillRect(0, 0, W * SPX, H * SPX);
        g.globalCompositeOperation = 'source-over';
        this.scratchDirty = true;
      }
      this.scratchTimer -= dt;
      if (this.scratchDirty && this.scratchTimer <= 0) { this.scratchTex!.needsUpdate = true; this.scratchDirty = false; this.scratchTimer = 0.1; }
    }
    this.shake *= Math.exp(-dt * 8);
    this.cameraPose(dt);
    this.camera.position.copy(this.posePos);
    const rc = this.replayCam;
    if (rc && rc.k > 0.001) {
      // « Le ralenti » (iteration 32): the camera leans toward the decisive moment and comes closer
      const k = Math.min(1, rc.k);
      this.camLook.set(this.poseLook.x + (rc.x - this.poseLook.x) * k * 0.8, 0, this.poseLook.z + (rc.y - this.poseLook.z) * k * 0.8);
      this.camera.position.subVectors(this.posePos, this.poseLook).multiplyScalar(1 - 0.5 * k).add(this.camLook);
      this.camera.lookAt(this.camLook);
      this.camLeaned = true;
    } else if (this.camLeaned || this.camBlend > 0 || this.camWasMoving) {
      this.camLeaned = false;
      this.camWasMoving = this.camBlend > 0;
      this.camera.lookAt(this.poseLook);
    }
    if (this.shake * this.shakeScale > 0.005) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake * this.shakeScale;
      this.camera.position.z += (Math.random() - 0.5) * this.shake * this.shakeScale;
    }
    this.renderer.render(this.scene, this.camera);
  }

  // -------------------------------------------------------------- « La couronne » (iteration 50)

  private crown?: { group: THREE.Group; cushion: THREE.Group; jewel: THREE.Group; halo: THREE.Mesh; aura: THREE.Mesh; mats: THREE.Material[]; geos: THREE.BufferGeometry[]; hx: number; hy: number; state: number; spin: number; pop: number; tilt: number };

  /** The crown on its red cushion at (x, y) (undefined: no crown on this table). */
  setCrown(home: [number, number] | undefined) {
    if (this.crown) {
      this.scene.remove(this.crown.group);
      for (const m of this.crown.mats) m.dispose();
      for (const g of this.crown.geos) g.dispose();
      this.crown = undefined;
    }
    if (!home) return;
    const [hx, hy] = home;
    const gold = new THREE.MeshStandardMaterial({ color: 0xffc93a, roughness: 0.25, metalness: 0.7, emissive: 0xb07800, emissiveIntensity: 0.9, side: THREE.DoubleSide }); // it glows a little: seen at night too
    const velvet = new THREE.MeshStandardMaterial({ color: 0xc0283a, roughness: 0.95 });
    const ruby = new THREE.MeshStandardMaterial({ color: 0xff3b5c, roughness: 0.15, metalness: 0.2, emissive: 0x7a0018, emissiveIntensity: 0.6 });
    const sapphire = new THREE.MeshStandardMaterial({ color: 0x3d7bff, roughness: 0.15, metalness: 0.2, emissive: 0x0a2a80, emissiveIntensity: 0.6 });
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xffd45a, transparent: true, opacity: 0, depthWrite: false });
    const auraMat = new THREE.MeshBasicMaterial({ color: 0xffd45a, transparent: true, opacity: 0.55, depthWrite: false });
    const geos: THREE.BufferGeometry[] = [
      new THREE.CylinderGeometry(0.17, 0.155, 0.1, 24, 1, true),
      new THREE.ConeGeometry(0.045, 0.13, 8),
      new THREE.SphereGeometry(0.03, 10, 8),
      new THREE.SphereGeometry(0.038, 10, 8),
      new RoundedBoxGeometry(0.72, 0.16, 0.72, 3, 0.07),
      new THREE.SphereGeometry(0.045, 8, 6),
      new THREE.RingGeometry(0.5, 0.6, 40).rotateX(-Math.PI / 2),
      new THREE.RingGeometry(0.42, 0.56, 40).rotateX(-Math.PI / 2),
      new THREE.TorusGeometry(0.16, 0.018, 6, 24),
    ];
    const [bandG, spikeG, tipG, gemG, padG, tasselG, haloG, auraG, rimG] = geos;
    const jewel = new THREE.Group();
    const band = new THREE.Mesh(bandG, gold);
    band.position.y = 0.05;
    const rim = new THREE.Mesh(rimG, gold);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.005;
    jewel.add(band, rim);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const sp = new THREE.Mesh(spikeG, gold);
      sp.position.set(Math.cos(a) * 0.15, 0.16, Math.sin(a) * 0.15);
      const tip = new THREE.Mesh(tipG, gold);
      tip.position.set(Math.cos(a) * 0.15, 0.235, Math.sin(a) * 0.15);
      const gem = new THREE.Mesh(gemG, i % 2 ? sapphire : ruby);
      gem.position.set(Math.cos(a + Math.PI / 5) * 0.168, 0.05, Math.sin(a + Math.PI / 5) * 0.168);
      jewel.add(sp, tip, gem);
    }
    jewel.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    const cushion = new THREE.Group();
    const pad = new THREE.Mesh(padG, velvet);
    pad.position.y = 0.09;
    pad.castShadow = pad.receiveShadow = true;
    cushion.add(pad);
    for (const [cx, cz] of [[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34]]) {
      const ts = new THREE.Mesh(tasselG, gold);
      ts.position.set(cx, 0.1, cz);
      cushion.add(ts);
    }
    cushion.position.set(hx, 0, hy);
    const halo = new THREE.Mesh(haloG, haloMat);
    halo.position.y = 0.03;
    const aura = new THREE.Mesh(auraG, auraMat);
    aura.position.y = 0.028;
    const group = new THREE.Group();
    group.add(cushion, jewel, halo, aura);
    this.scene.add(group);
    this.crown = { group, cushion, jewel, halo, aura, mats: [gold, velvet, ruby, sapphire, haloMat, auraMat], geos, hx, hy, state: 0, spin: 0, pop: 0, tilt: 0 };
    this.syncCrown({ x: hx, y: hy, holder: 0, state: 0, left: 0 });
  }

  /** Place the crown: on its cushion, on its wearer's turret (as drawn this frame), or dropped on the floor where it fell. */
  syncCrown(c: RCrown | undefined) {
    const v = this.crown;
    if (!v || !c) return;
    if (c.state !== v.state) { v.pop = 1; v.state = c.state; }
    const halo = v.halo.material as THREE.MeshBasicMaterial;
    v.aura.visible = false;
    if (c.state === 1) {
      const t = this.tanks.get(c.holder);
      const shown = !!t && t.root.visible;
      v.jewel.visible = shown;
      halo.opacity = 0;
      if (t && shown) {
        // on its wearer's head, a little above the turret; a golden ring follows it on the floor
        v.jewel.position.set(t.root.position.x, t.root.position.y + 0.62 * t.scale + Math.sin(this.time * 3) * 0.03, t.root.position.z);
        v.jewel.scale.setScalar(1.9 + v.pop * 0.8);
        v.tilt = 0;
        v.aura.visible = true;
        v.aura.position.set(t.root.position.x, 0.028, t.root.position.z);
        v.aura.scale.setScalar(t.scale * (1 + 0.08 * Math.sin(this.time * 4)));
      }
    } else {
      v.jewel.visible = true;
      const home = c.state === 0;
      v.jewel.position.set(c.x, home ? 0.2 + Math.sin(this.time * 2) * 0.03 : 0.03, c.y);
      v.jewel.scale.setScalar(home ? 2 + v.pop * 0.6 : 1.8);
      v.tilt = home ? 0 : 0.5;
      v.halo.position.set(c.x, 0.03, c.y);
      if (c.state === 2) {
        // dropped: a ring that blinks faster as it is about to fly home
        const u = Math.max(0, Math.min(1, c.left / CROWN_RETURN));
        halo.opacity = 0.35 + 0.45 * (Math.sin(this.time * (6 + (1 - u) * 14)) > 0 ? 1 : 0.2);
        v.halo.scale.setScalar(0.7 + u * 0.6);
      } else {
        halo.opacity = 0.25 + 0.15 * Math.sin(this.time * 2.5);
        v.halo.scale.setScalar(1);
      }
    }
  }

  // -------------------------------------------------------------- « Le rallye » (iteration 82)

  private race?: { group: THREE.Group; arches: { root: THREE.Group; ring: THREE.Mesh; flag: THREE.Mesh; x: number; y: number; pop: number }[]; chevron: THREE.Mesh; arrow: THREE.Mesh; tex: THREE.CanvasTexture; mats: THREE.Material[]; geos: THREE.BufferGeometry[] };

  /**
   * The four checkpoints of a race: wooden arches (two striped posts, a beam, a chequered banner) set across the way
   * round the table, a ring on the floor under each (undefined: no race on this table).
   */
  setRace(gates: [number, number][] | undefined) {
    const v = this.race;
    if (v) {
      this.scene.remove(v.group);
      for (const m of v.mats) m.dispose();
      for (const g of v.geos) g.dispose();
      v.tex.dispose();
      this.race = undefined;
    }
    if (!gates?.length) return;
    // the chequered banner, drawn once
    const canvas = document.createElement('canvas');
    canvas.width = 128; canvas.height = 32;
    const ctx = canvas.getContext('2d')!;
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j) % 2 ? '#1d1d22' : '#fbf6ea'; ctx.fillRect(i * 8, j * 8, 8, 8); }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const wood = new THREE.MeshStandardMaterial({ color: 0xd9a35f, roughness: 0.8 });
    const red = new THREE.MeshStandardMaterial({ color: 0xe2453c, roughness: 0.6 });
    const cloth = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide, emissive: 0x333333, emissiveIntensity: 0.6, emissiveMap: tex }); // a little glow: seen at night too
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffb43d, transparent: true, opacity: 0.45, depthWrite: false });
    const lineMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); // the chequered line on the floor
    const chevMat = new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide });
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide });
    const chevShape = new THREE.Shape();
    chevShape.moveTo(-0.22, 0.16); chevShape.lineTo(0, -0.12); chevShape.lineTo(0.22, 0.16); chevShape.lineTo(0.12, 0.16); chevShape.lineTo(0, 0.02); chevShape.lineTo(-0.12, 0.16); chevShape.closePath();
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 0.17); arrowShape.lineTo(0.13, -0.05); arrowShape.lineTo(0, 0); arrowShape.lineTo(-0.13, -0.05); arrowShape.closePath();
    const geos: THREE.BufferGeometry[] = [
      new THREE.CylinderGeometry(0.085, 0.1, 1.25, 10),
      new THREE.CylinderGeometry(0.105, 0.105, 0.14, 10),
      new RoundedBoxGeometry(1.5, 0.13, 0.13, 2, 0.04),
      new THREE.PlaneGeometry(1.3, 0.42),
      new THREE.RingGeometry(0.7, 0.86, 40).rotateX(-Math.PI / 2),
      new THREE.ShapeGeometry(chevShape),
      new THREE.ShapeGeometry(arrowShape).rotateX(-Math.PI / 2),
      new THREE.CylinderGeometry(0.15, 0.17, 0.1, 12),
      new THREE.PlaneGeometry(1.24, 0.31).rotateX(-Math.PI / 2),
    ];
    const [postG, bandG, beamG, flagG, ringG, chevG, arrowG, footG, lineG] = geos;
    const group = new THREE.Group();
    const arches = gates.map(([x, y]) => {
      const root = new THREE.Group();
      // across the way round: the posts lie on the line from the middle of the table, the tanks drive between them
      const a = Math.atan2(y - H / 2, x - W / 2);
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(postG, wood);
        post.position.set(side * 0.68, 0.625, 0);
        post.castShadow = true;
        const foot = new THREE.Mesh(footG, red);
        foot.position.set(side * 0.68, 0.05, 0);
        root.add(post, foot);
        for (const h of [0.35, 0.75]) { const b = new THREE.Mesh(bandG, red); b.position.set(side * 0.68, h, 0); root.add(b); }
      }
      const beam = new THREE.Mesh(beamG, wood);
      beam.position.y = 1.25;
      beam.castShadow = true;
      const flag = new THREE.Mesh(flagG, cloth);
      flag.position.y = 1.0;
      const line = new THREE.Mesh(lineG, lineMat);
      line.position.y = 0.014;
      root.add(beam, flag, line);
      root.position.set(x, 0, y);
      root.rotation.y = -a; // local x along the radius
      const ring = new THREE.Mesh(ringG, ringMat.clone());
      ring.position.set(x, 0.025, y);
      group.add(root, ring);
      return { root, ring, flag, x, y, pop: 0 };
    });
    const chevron = new THREE.Mesh(chevG, chevMat);
    chevron.visible = false;
    const arrow = new THREE.Mesh(arrowG, arrowMat);
    arrow.visible = false;
    group.add(chevron, arrow);
    this.scene.add(group);
    this.race = { group, arches, chevron, arrow, tex, mats: [wood, red, cloth, ringMat, lineMat, chevMat, arrowMat, ...arches.map((r) => r.ring.material as THREE.Material)], geos };
  }

  /** A checkpoint just passed: its banner jumps, its ring flashes. */
  racePop(gate: number) {
    const a = this.race?.arches[gate];
    if (a) a.pop = 1;
  }

  /**
   * The checkpoint the local racer must pass next glows in its colour (a ring that breathes, a chevron bobbing over the
   * arch), and a little arrow on the floor beside its tank points that way. `next` -1: nobody to guide (a spectator).
   */
  syncRace(next: number, color: number, tankId: number, finish: boolean, dt: number) {
    const v = this.race;
    if (!v) return;
    v.arches.forEach((a, i) => {
      a.pop = Math.max(0, a.pop - dt * 2.2);
      const on = i === next;
      const m = a.ring.material as THREE.MeshBasicMaterial;
      m.color.setHex(on ? color : 0xffb43d);
      m.opacity = on ? 0.6 + 0.3 * Math.sin(this.time * 5) : 0.4;
      a.ring.scale.setScalar(on ? 1 + 0.08 * Math.sin(this.time * 5) + a.pop * 0.5 : 1 + a.pop * 0.5);
      a.flag.position.y = 1.0 + a.pop * 0.12;
      a.flag.rotation.x = Math.sin(this.time * 3 + i) * 0.12 + a.pop * 0.6;
    });
    const g = next >= 0 ? v.arches[next] : undefined;
    v.chevron.visible = !!g;
    v.arrow.visible = false;
    if (!g) return;
    (v.chevron.material as THREE.MeshBasicMaterial).color.setHex(finish ? 0xffffff : color);
    v.chevron.position.set(g.x, 1.7 + Math.sin(this.time * 4) * 0.08, g.y);
    v.chevron.scale.setScalar(finish ? 1.9 : 1.5);
    v.chevron.quaternion.copy(this.camera.quaternion); // always faces the camera
    const t = this.tanks.get(tankId);
    if (!t || !t.root.visible) return;
    const tx = t.root.position.x, tz = t.root.position.z;
    const d = Math.hypot(g.x - tx, g.y - tz);
    if (d < 1.4) return;
    const ang = Math.atan2(g.y - tz, g.x - tx);
    v.arrow.visible = true;
    (v.arrow.material as THREE.MeshBasicMaterial).color.setHex(color);
    v.arrow.position.set(tx + Math.cos(ang) * 0.72 * t.scale, 0.04, tz + Math.sin(ang) * 0.72 * t.scale);
    v.arrow.rotation.y = -ang - Math.PI / 2;
  }

  // -------------------------------------------------------------- « La peinture » (iteration 67)

  private paintView?: { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; mesh: THREE.Mesh; key: string };

  /** Lay (or take away) the coat of paint: a transparent canvas just above the floor, one blot per painted cell. */
  setPaint(on: boolean) {
    const v = this.paintView;
    if (v) {
      this.scene.remove(v.mesh);
      v.tex.dispose();
      (v.mesh.material as THREE.Material).dispose();
      v.mesh.geometry.dispose();
      this.paintView = undefined;
    }
    if (!on) return;
    const canvas = document.createElement('canvas');
    canvas.width = W * PAINT_PX;
    canvas.height = H * PAINT_PX;
    const ctx = canvas.getContext('2d')!;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshLambertMaterial({ map: tex, transparent: true, depthWrite: false }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(W / 2, 0.029, H / 2); // on the floor, under the skate scratches (0.031)
    mesh.renderOrder = 1;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    this.paintView = { canvas, ctx, tex, mesh, key: '' };
  }

  /**
   * Repaint the coat from the grid (tank id per cell). Each cell is a round blot of its colour with a few drops around
   * it, always the same for a cell (seeded by its index): neighbours of one colour run together into one big puddle.
   */
  syncPaint(grid: number[]) {
    const v = this.paintView;
    if (!v) return;
    const key = grid.join('');
    if (key === v.key) return;
    v.key = key;
    const g = v.ctx, P = PAINT_PX;
    g.clearRect(0, 0, v.canvas.width, v.canvas.height);
    const cols = new Map<number, string>();
    const colOf = (id: number) => {
      let c = cols.get(id);
      if (!c) { c = '#' + this.tankColor(id).toString(16).padStart(6, '0'); cols.set(id, c); }
      return c;
    };
    // two passes: a darker rim first (the edge of a puddle), then the paint itself, slightly smaller
    for (const pass of [0, 1]) {
      for (let i = 0; i < grid.length; i++) {
        const id = grid[i];
        if (!id) continue;
        const cx = (i % W) + 0.5, cy = Math.floor(i / W) + 0.5;
        const h = (i * 2654435761) >>> 0;
        g.fillStyle = colOf(id);
        g.globalAlpha = pass ? 0.82 : 0.5;
        const grow = pass ? 0 : 0.07;
        g.beginPath();
        g.arc(cx * P, cy * P, (0.64 + grow + ((h & 7) / 7) * 0.08) * P, 0, Math.PI * 2);
        g.fill();
        for (let k = 0; k < 3; k++) {
          const a = (((h >>> (4 + k * 6)) & 63) / 64) * Math.PI * 2, d = 0.5 + (((h >>> (8 + k * 5)) & 7) / 7) * 0.22;
          const r = 0.09 + (((h >>> (3 + k * 7)) & 3) / 3) * 0.08 + grow * 0.5;
          g.beginPath();
          g.arc((cx + Math.cos(a) * d) * P, (cy + Math.sin(a) * d) * P, r * P, 0, Math.PI * 2);
          g.fill();
        }
      }
    }
    g.globalAlpha = 1;
    v.tex.needsUpdate = true;
  }

  /** A splash of paint: droplets of that colour thrown up from (x, y), a few more for a mine or a burst tank. */
  splat(x: number, y: number, color: number, big = false) {
    const n = big ? 26 : 9;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = (0.8 + Math.random() * 2.2) * (big ? 1.5 : 1);
      this.debris.emit({ x, y: 0.2, z: y, vx: Math.cos(a) * s, vy: 1.5 + Math.random() * 2.5, vz: Math.sin(a) * s, life: 0.35 + Math.random() * 0.25, s0: 0.06 + Math.random() * 0.05, s1: 0.025, c0: color, c1: color, drag: 1.5, grav: 12 });
    }
    if (big) {
      const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.05, y);
      this.scene.add(ring);
      this.shocks.push({ mesh: ring, t: 0, max: 0.35, size: 1.6 });
    }
  }

  // -------------------------------------------------------------- « Le cache-cache » (iteration 123)

  /** The round of hide and seek is on (a dazed tank sees stars, no ice cube; the hiders vanish from a seeker's screen). */
  hideOn = false;
  private hideState?: { phase: number; first: number; seekers: Set<number>; seen: Set<number>; catch: Map<number, number> };
  private hideMe = -1;
  private hideFx?: {
    group: THREE.Group; mats: THREE.Material[]; geos: THREE.BufferGeometry[];
    /** Seeker id → its lantern (on the turret) and its beam on the floor. */
    lamps: Map<number, { lamp: THREE.Group; beam: THREE.Mesh; pos: Float32Array; col: Float32Array; reach: number; on: number }>;
    /** Hider id → the ring that fills up under it while a lantern holds it. */
    rings: Map<number, { ring: THREE.Mesh; mat: THREE.MeshBasicMaterial }>;
    glass: THREE.MeshStandardMaterial;
  };

  /** Build (or take away) the lanterns, their beams and the rings of the hiders. */
  setHide(on: boolean) {
    this.hideOn = on;
    this.hideState = undefined;
    const v = this.hideFx;
    if (v) {
      this.scene.remove(v.group);
      for (const l of v.lamps.values()) { l.lamp.parent?.remove(l.lamp); l.beam.geometry.dispose(); }
      for (const r of v.rings.values()) r.mat.dispose();
      for (const m of v.mats) m.dispose();
      for (const g of v.geos) g.dispose();
      this.hideFx = undefined;
    }
    if (!on) return;
    const brass = new THREE.MeshStandardMaterial({ color: 0xc9a24a, metalness: 0.6, roughness: 0.35 });
    const glass = new THREE.MeshStandardMaterial({ color: 0xfff2b8, emissive: HIDE_COLOR, emissiveIntensity: 1.6, roughness: 0.15, transparent: true, opacity: 0.95 });
    const beamMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });
    const geos: THREE.BufferGeometry[] = [
      new THREE.CylinderGeometry(0.075, 0.085, 0.05, 12), // the base of the lantern
      new THREE.CylinderGeometry(0.065, 0.065, 0.13, 12), // its glass
      new THREE.ConeGeometry(0.085, 0.07, 12), // its little roof
      new THREE.TorusGeometry(0.05, 0.008, 6, 14, Math.PI), // its handle
      new THREE.CylinderGeometry(0.05, 0.075, 0.12, 12, 1, true).rotateZ(-Math.PI / 2), // the reflector, pointing down the barrel
      new THREE.RingGeometry(0.46, 0.56, 36).rotateX(-Math.PI / 2), // the ring under a hider in the light
    ];
    const group = new THREE.Group();
    this.scene.add(group);
    this.hideFx = { group, mats: [brass, glass, beamMat], geos, lamps: new Map(), rings: new Map(), glass };
  }

  /** What the snapshots say of the round (who seeks, who is seen, who is being found), and whose screen this is. */
  syncHide(view: { phase: number; first: number; seekers: number[]; seen: Set<number>; catch: Map<number, number> } | undefined, myId: number) {
    this.hideMe = myId;
    this.hideState = view ? { phase: view.phase, first: view.first, seekers: new Set(view.seekers), seen: view.seen, catch: view.catch } : undefined;
  }

  /** Is this tank one of the seekers of the round? */
  hideSeeker(id: number) {
    return !!this.hideState?.seekers.has(id);
  }

  /** On a seeker's screen, the hiders it has not spotted are not drawn (during the count, none at all: its eyes are shut). */
  private hideHidden(t: RTank, myId: number) {
    const s = this.hideState;
    if (!this.hideOn || !s || myId < 0 || t.id === myId || s.phase === 2 || !s.seekers.has(myId) || s.seekers.has(t.id)) return false;
    return s.phase === 0 || !s.seen.has(t.id);
  }

  private buildLantern(): { lamp: THREE.Group; beam: THREE.Mesh; pos: Float32Array; col: Float32Array; reach: number; on: number } {
    const v = this.hideFx!;
    const [baseG, glassG, roofG, handleG, reflG] = v.geos;
    const lamp = new THREE.Group();
    const base = new THREE.Mesh(baseG, v.mats[0]);
    const glass = new THREE.Mesh(glassG, v.glass);
    glass.position.y = 0.09;
    const roof = new THREE.Mesh(roofG, v.mats[0]);
    roof.position.y = 0.19;
    const handle = new THREE.Mesh(handleG, v.mats[0]);
    handle.position.y = 0.23;
    const refl = new THREE.Mesh(reflG, v.mats[0]);
    refl.position.set(0.1, 0.09, 0);
    lamp.add(base, glass, roof, handle, refl);
    lamp.position.set(-0.04, 0.3, 0);
    const pos = new Float32Array((BEAM_RAYS + 2) * 3), col = new Float32Array((BEAM_RAYS + 2) * 4);
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    bg.setAttribute('color', new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage));
    const idx: number[] = [];
    for (let i = 1; i <= BEAM_RAYS; i++) idx.push(0, i + 1, i);
    bg.setIndex(idx);
    const beam = new THREE.Mesh(bg, v.mats[2]);
    beam.renderOrder = 3;
    beam.frustumCulled = false;
    v.group.add(beam);
    return { lamp, beam, pos, col, reach: HIDE_RANGE, on: 0 };
  }

  /**
   * Each frame: a lantern on every seeker's turret, its beam fanned out on the floor (cut by the walls, out while the
   * seeker counts or is dazed), and under each hider a red ring that glows as a lantern holds it.
   */
  private animateHide(list: RTank[], dt: number) {
    const v = this.hideFx, s = this.hideState;
    if (!v) return;
    const tiles = this.beamTiles;
    const keep = new Set<number>();
    for (const t of list) {
      if (!s || !s.seekers.has(t.id) || !t.alive) continue;
      const tv = this.tanks.get(t.id);
      if (!tv) continue;
      keep.add(t.id);
      let L = v.lamps.get(t.id);
      if (!L) { L = this.buildLantern(); v.lamps.set(t.id, L); this.starPuff(t.x, t.y, 0.5); }
      if (L.lamp.parent !== tv.turret) { L.lamp.parent?.remove(L.lamp); tv.turret.add(L.lamp); }
      const lit = s.phase === 1 && !((t.fx ?? 0) & FLAG_FROZEN);
      L.on += ((lit ? 1 : 0) - L.on) * Math.min(1, dt * (lit ? 6 : 10));
      L.beam.visible = L.on > 0.02;
      if (!L.beam.visible) continue;
      const pos = L.pos, col = L.col;
      const ox = t.x + Math.cos(t.turret) * 0.2, oy = t.y + Math.sin(t.turret) * 0.2, yb = 0.034;
      pos[0] = ox; pos[1] = yb; pos[2] = oy;
      const c = this.tmpColor.setHex(HIDE_COLOR);
      const a0 = 0.55 * L.on, a1 = 0.05 * L.on;
      col[0] = c.r; col[1] = c.g; col[2] = c.b; col[3] = a0;
      for (let i = 0; i <= BEAM_RAYS; i++) {
        const ang = t.turret - HIDE_HALF + (i / BEAM_RAYS) * HIDE_HALF * 2;
        let len = HIDE_RANGE;
        if (tiles.length) {
          const seg = castRicochet(tiles, ox, oy, ang, 0, HIDE_RANGE)[0];
          if (seg) len = Math.min(HIDE_RANGE, Math.hypot(seg.x1 - seg.x0, seg.y1 - seg.y0) + 0.08);
        }
        if (i === BEAM_RAYS >> 1) L.reach = len;
        const k = (i + 1) * 3, kc = (i + 1) * 4;
        pos[k] = ox + Math.cos(ang) * len; pos[k + 1] = yb; pos[k + 2] = oy + Math.sin(ang) * len;
        col[kc] = c.r; col[kc + 1] = c.g; col[kc + 2] = c.b; col[kc + 3] = a0 + (a1 - a0) * (len / HIDE_RANGE);
      }
      L.beam.geometry.attributes.position.needsUpdate = true;
      L.beam.geometry.attributes.color.needsUpdate = true;
    }
    for (const [id, L] of v.lamps) {
      if (keep.has(id)) continue;
      L.lamp.parent?.remove(L.lamp);
      v.group.remove(L.beam);
      L.beam.geometry.dispose();
      v.lamps.delete(id);
    }
    v.glass.emissiveIntensity = 1.2 + 0.4 * Math.sin(this.time * 9) * 0.3 + this.night * 0.8;
    // the rings of the hiders being found (drawn only where the tank is drawn)
    const ringKeep = new Set<number>();
    for (const t of list) {
      const k = s?.catch.get(t.id) ?? 0;
      const tv = this.tanks.get(t.id);
      if (!s || k <= 0 || !t.alive || !tv?.root.visible || s.seekers.has(t.id)) continue;
      ringKeep.add(t.id);
      let r = v.rings.get(t.id);
      if (!r) {
        const mat = new THREE.MeshBasicMaterial({ color: 0xff3a30, transparent: true, opacity: 0, depthWrite: false });
        const ring = new THREE.Mesh(v.geos[5], mat);
        v.group.add(ring);
        r = { ring, mat };
        v.rings.set(t.id, r);
      }
      r.ring.position.set(t.x, 0.03, t.y);
      r.ring.scale.setScalar(1.25 - 0.5 * k);
      r.mat.opacity = 0.35 + 0.5 * k * (0.75 + 0.25 * Math.sin(this.time * 20));
    }
    for (const [id, r] of v.rings) if (!ringKeep.has(id)) { v.group.remove(r.ring); r.mat.dispose(); v.rings.delete(id); }
  }

  /** The seekers' lanterns light the table for real: they take the headlights' spotlights (the hiders drive without). */
  private hideLights(list: RTank[]) {
    let n = 0;
    const s = this.hideState;
    if (this.night > 0 && s) {
      for (const t of list) {
        if (n >= this.heads.length) break;
        const L = this.hideFx?.lamps.get(t.id);
        if (!L || !t.alive || L.on < 0.05) continue;
        const sp = this.heads[n++];
        const dx = Math.cos(t.turret), dy = Math.sin(t.turret);
        sp.position.set(t.x + dx * 0.2, 0.95, t.y + dy * 0.2);
        sp.target.position.set(t.x + dx * L.reach, 0, t.y + dy * L.reach);
        sp.distance = L.reach + 1.4;
        sp.angle = HIDE_HALF * 1.1;
        sp.color.setHex(0xfff0c0);
        sp.intensity = 28 * this.night * L.on;
      }
      // a hider sees a little way round itself on its own screen (a dim glow, nobody else's screen gets it)
      const me = list.find((t) => t.id === this.hideMe);
      if (me && me.alive && !s.seekers.has(me.id) && n < this.heads.length) {
        const sp = this.heads[n++];
        const dx = Math.cos(me.turret), dy = Math.sin(me.turret);
        sp.position.set(me.x + dx * 0.3, 0.62, me.y + dy * 0.3);
        sp.target.position.set(me.x + dx * 3, 0, me.y + dy * 3);
        sp.distance = 5;
        sp.angle = 0.6;
        sp.color.setHex(0xc8d4ff);
        sp.intensity = 6 * this.night;
      }
    }
    for (let i = n; i < this.heads.length; i++) this.heads[i].intensity = 0;
  }

  /** How many tanks are drawn right now (the smoke test reads it). */
  tanksDrawn() {
    let n = 0;
    for (const v of this.tanks.values()) if (v.root.visible) n++;
    return n;
  }

  /** Is this tank drawn right now? (« Le cache-cache »: its quick-chat bubble must not give a hidden tank away.) */
  tankShown(id: number) {
    return this.tanks.get(id)?.root.visible ?? true;
  }

  /** Lanterns on the table right now (the smoke test reads it). */
  hideLanterns() {
    return this.hideFx ? [...this.hideFx.lamps.values()].filter((l) => l.lamp.parent).length : 0;
  }

  /** A hider is found: a burst of warm light and a ring of stars round it. */
  hideFound(x: number, y: number, color: number) {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.8 + Math.random() * 2.2;
      this.glow.emit({ x: x + Math.cos(a) * 0.2, y: 0.45, z: y + Math.sin(a) * 0.2, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.6, vz: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.4, s0: 0.12, s1: 0.02, c0: 0xffffff, c1: i % 2 ? HIDE_COLOR : color, drag: 1.8, grav: 1.2 });
    }
    this.starPuff(x, y, 0.8);
  }

  // -------------------------------------------------------------- « Les chaises musicales » (iteration 117)

  /** The musical round is on (a dazed tank sees stars, no ice cube), and the music is stopped right now. */
  chairsOn = false;
  chairsStopped = false;
  private chairsView?: {
    group: THREE.Group; mats: THREE.Material[]; geos: THREE.BufferGeometry[];
    wood: THREE.MeshStandardMaterial; cushion: THREE.MeshStandardMaterial;
    stools: Map<number, Stool>;
    last: number;
    /** Tank id → how far it is raised onto its stool (0 to 1), so it climbs on and off smoothly. */
    lifts: Map<number, number>;
  };

  /** Build (or take away) the parts of the stools: four turned legs, a round seat, a red cushion, rings on the floor. */
  setChairs(on: boolean) {
    this.chairsOn = on;
    this.chairsStopped = false;
    const v = this.chairsView;
    if (v) {
      this.scene.remove(v.group);
      for (const s of v.stools.values()) { s.haloMat.dispose(); s.clockMat.dispose(); }
      for (const m of v.mats) m.dispose();
      for (const g of v.geos) g.dispose();
      this.chairsView = undefined;
    }
    if (!on) return;
    const wood = new THREE.MeshStandardMaterial({ color: CHAIR_WOOD, roughness: 0.75 });
    const cushion = new THREE.MeshStandardMaterial({ color: CHAIR_COLOR, roughness: 0.9, emissive: 0x3a0508, emissiveIntensity: 0.5 });
    const button = new THREE.MeshStandardMaterial({ color: 0xf3e6c8, roughness: 0.6 });
    const geos: THREE.BufferGeometry[] = [
      new THREE.CylinderGeometry(0.03, 0.022, 0.2, 8).translate(0, 0.1, 0), // a leg
      new THREE.CylinderGeometry(0.31, 0.3, 0.045, 24).translate(0, 0.2, 0), // the seat
      new THREE.SphereGeometry(0.27, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.32, 1).translate(0, 0.222, 0), // the cushion
      new THREE.CylinderGeometry(0.035, 0.035, 0.02, 10).translate(0, 0.31, 0), // its button
      new THREE.TorusGeometry(0.2, 0.012, 6, 24).rotateX(Math.PI / 2).translate(0, 0.08, 0), // the stretcher between the legs
      new THREE.RingGeometry(0.4, 0.5, 40).rotateX(-Math.PI / 2), // the halo of the tank sitting on it
      new THREE.RingGeometry(0.52, 0.58, 40).rotateX(-Math.PI / 2), // the countdown ring
    ];
    const group = new THREE.Group();
    this.scene.add(group);
    this.chairsView = { group, mats: [wood, cushion, button], geos, wood, cushion, stools: new Map(), last: this.time, lifts: new Map() };
  }

  private buildStool(): Stool {
    const v = this.chairsView!;
    const [legG, seatG, cushG, buttonG, ringG, haloG, clockG] = v.geos;
    const root = new THREE.Group();
    const seat = new THREE.Group();
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + (k * Math.PI) / 2;
      const leg = new THREE.Mesh(legG, v.wood);
      leg.position.set(Math.cos(a) * 0.21, 0, Math.sin(a) * 0.21);
      leg.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12);
      leg.castShadow = true;
      seat.add(leg);
    }
    const top = new THREE.Mesh(seatG, v.wood);
    top.castShadow = true;
    const cushion = new THREE.Mesh(cushG, v.cushion);
    cushion.castShadow = true;
    const btn = new THREE.Mesh(buttonG, v.mats[2]);
    const ring = new THREE.Mesh(ringG, v.wood);
    seat.add(top, cushion, btn, ring);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
    const halo = new THREE.Mesh(haloG, haloMat);
    halo.position.y = 0.025;
    const clockMat = new THREE.MeshBasicMaterial({ color: CHAIR_COLOR, transparent: true, opacity: 0.6, depthWrite: false });
    const clock = new THREE.Mesh(clockG, clockMat);
    clock.position.y = 0.022;
    root.add(seat, halo, clock);
    v.group.add(root);
    return { root, seat, cushion, halo, haloMat, clock, clockMat, pop: 0, gone: 0, by: 0, squash: 0, lift: 0 };
  }

  /**
   * The stools of the stop, as the snapshots tell them: a new one springs up out of the floor, a taken one glows in the
   * colour of the tank on it (raised onto the cushion), the ring round each one shrinks with the seconds left; once the
   * music plays again they sink back into the floor.
   */
  syncChairs(list: { cell: number; by: number }[], ph: number, left: number) {
    const v = this.chairsView;
    if (!v) return;
    const dt = Math.max(0, Math.min(0.1, this.time - v.last));
    v.last = this.time;
    this.chairsStopped = ph === 1;
    const seen = new Set<number>();
    for (const c of ph === 1 ? list : []) {
      seen.add(c.cell);
      let s = v.stools.get(c.cell);
      if (!s || s.gone > 0) {
        if (s) { v.group.remove(s.root); s.haloMat.dispose(); s.clockMat.dispose(); }
        s = this.buildStool();
        s.root.position.set((c.cell % W) + 0.5, 0, Math.floor(c.cell / W) + 0.5);
        s.root.rotation.y = (c.cell * 1.7) % (Math.PI * 2);
        v.stools.set(c.cell, s);
        this.starPuff(s.root.position.x, s.root.position.z, 0.45);
      }
      if (c.by !== s.by) { s.squash = c.by ? 1 : 0.5; s.by = c.by; if (c.by) s.haloMat.color.setHex(this.tankColor(c.by)); }
      s.pop = Math.min(1, s.pop + dt * 3.2);
      s.squash = Math.max(0, s.squash - dt * 3);
      // springs up with a little overshoot
      const p = s.pop, k = p >= 1 ? 1 : 1 - Math.pow(1 - p, 3) * Math.cos(p * 7);
      s.seat.scale.set(1, Math.max(0.01, k * (1 - s.squash * 0.25)), 1);
      s.seat.position.y = (k - 1) * 0.3;
      s.haloMat.opacity = s.by ? 0.75 + 0.2 * Math.sin(this.time * 6) : Math.max(0, s.haloMat.opacity - dt * 4);
      const u = Math.max(0, Math.min(1, left / CHAIR_STOP));
      s.clock.scale.setScalar(0.8 + 0.9 * u);
      s.clockMat.opacity = (s.by ? 0.25 : 0.65) * (u < 0.3 ? 0.6 + 0.4 * Math.sin(this.time * 18) : 1);
      s.clock.visible = left > 0.05;
    }
    for (const [cell, s] of v.stools) {
      if (seen.has(cell)) continue;
      // folded away: it sinks into the floor
      if (s.gone === 0) { s.gone = 0.001; s.by = 0; s.clock.visible = false; }
      s.gone += dt * 2.5;
      s.haloMat.opacity = Math.max(0, s.haloMat.opacity - dt * 4);
      s.seat.position.y = -s.gone * 0.32;
      s.seat.scale.y = Math.max(0.01, 1 - s.gone);
      if (s.gone >= 1) { v.group.remove(s.root); s.haloMat.dispose(); s.clockMat.dispose(); v.stools.delete(cell); }
    }
    // the tanks on a stool sit up on its cushion
    const on = new Map<number, number>();
    for (const s of v.stools.values()) if (s.by && s.gone === 0) on.set(s.by, s.pop);
    for (const [id, tv] of this.tanks) {
      const was = v.lifts.get(id) ?? 0;
      const want = on.has(id) ? 1 : 0;
      const now = want > was ? Math.min(want, was + dt * 6) : Math.max(want, was - dt * 5);
      if (now > 0) v.lifts.set(id, now); else v.lifts.delete(id);
      if (now > 0 && tv.root.visible) tv.root.position.y += 0.2 * now;
    }
  }

  /** Stools standing on the table right now (the smoke test reads it). */
  chairsDrawn() {
    return this.chairsView ? [...this.chairsView.stools.values()].filter((s) => s.gone === 0).length : 0;
  }

  /** The music stops: a red flash runs round the table's frame. */
  chairsStop() {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3;
      this.glow.emit({ x: W / 2, y: 0.6, z: H / 2, vx: Math.cos(a) * sp * 2, vy: 0.5 + Math.random(), vz: Math.sin(a) * sp * 1.5, life: 0.5 + Math.random() * 0.3, s0: 0.12, s1: 0.02, c0: 0xffffff, c1: CHAIR_COLOR, drag: 1.5 });
    }
  }

  /** A tank lands on a cushion: a puff of feathers in its colour. */
  chairSit(x: number, y: number, color: number) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.4;
      this.glow.emit({ x: x + Math.cos(a) * 0.2, y: 0.4, z: y + Math.sin(a) * 0.2, vx: Math.cos(a) * sp, vy: 0.6 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.3, s0: 0.09, s1: 0.03, c0: 0xffffff, c1: color, drag: 2.5, grav: 1.5 });
    }
  }

  // -------------------------------------------------------------- « Le pétard » (iteration 61)

  /** The firecracker round is on (it changes how a dazed tank is drawn: stars instead of an ice cube). */
  petardOn = false;
  private petardView?: { group: THREE.Group; stick: THREE.Group; wick: THREE.Mesh; ring: THREE.Mesh; paper: THREE.MeshStandardMaterial; mats: THREE.Material[]; geos: THREE.BufferGeometry[]; pop: number; holder: number };

  /** Build (or take away) the firecracker: a red paper stick with yellow bands, a white cap, a wick, and a red ring on the floor. */
  setPetard(on: boolean) {
    this.petardOn = on;
    const v = this.petardView;
    if (v) {
      this.scene.remove(v.group);
      for (const m of v.mats) m.dispose();
      for (const g of v.geos) g.dispose();
      this.petardView = undefined;
    }
    if (!on) return;
    const paper = new THREE.MeshStandardMaterial({ color: 0xe03a2e, roughness: 0.7, emissive: 0x5a0a04, emissiveIntensity: 0.6 });
    const band = new THREE.MeshStandardMaterial({ color: 0xffc93a, roughness: 0.5, emissive: 0x6a4a00, emissiveIntensity: 0.5 });
    const cap = new THREE.MeshStandardMaterial({ color: 0xf6efe0, roughness: 0.8 });
    const cord = new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 1 });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff4b3a, transparent: true, opacity: 0.5, depthWrite: false });
    const geos: THREE.BufferGeometry[] = [
      new THREE.CylinderGeometry(0.09, 0.09, 0.36, 16),
      new THREE.CylinderGeometry(0.094, 0.094, 0.05, 16),
      new THREE.CylinderGeometry(0.088, 0.09, 0.03, 16),
      new THREE.CylinderGeometry(0.012, 0.012, 1, 6).translate(0, 0.5, 0),
      new THREE.RingGeometry(0.6, 0.76, 40).rotateX(-Math.PI / 2),
    ];
    const [bodyG, bandG, capG, wickG, ringG] = geos;
    const stick = new THREE.Group();
    stick.rotation.order = 'YXZ'; // spun round the vertical, then tipped over: seen from above, it shows its whole length
    const body = new THREE.Mesh(bodyG, paper);
    body.castShadow = true;
    const b1 = new THREE.Mesh(bandG, band); b1.position.y = 0.1;
    const b2 = new THREE.Mesh(bandG, band); b2.position.y = -0.1;
    const top = new THREE.Mesh(capG, cap); top.position.y = 0.19;
    const wick = new THREE.Mesh(wickG, cord);
    wick.position.y = 0.2;
    wick.rotation.z = 0.35;
    stick.add(body, b1, b2, top, wick);
    const ring = new THREE.Mesh(ringG, ringMat);
    ring.position.y = 0.03;
    const group = new THREE.Group();
    group.add(stick, ring);
    group.visible = false;
    this.scene.add(group);
    this.petardView = { group, stick, wick, ring, paper, mats: [paper, band, cap, cord, ringMat], geos, pop: 0, holder: 0 };
  }

  /** Put the firecracker on its carrier's back (as drawn this frame), the wick burnt down to what is left of the fuse. */
  syncPetard(holder: number, left: number, len: number) {
    const v = this.petardView;
    if (!v) return;
    const t = holder ? this.tanks.get(holder) : undefined;
    if (!t || !t.root.visible) { v.group.visible = false; v.holder = 0; return; }
    if (holder !== v.holder) { v.pop = 1; v.holder = holder; }
    v.group.visible = true;
    const x = t.root.position.x, z = t.root.position.z;
    const u = Math.max(0, Math.min(1, len > 0 ? left / len : 0));
    const hot = left <= PETARD_WARN;
    v.stick.position.set(x, t.root.position.y + 0.85 * t.scale + v.pop * 0.25 + Math.sin(this.time * 4) * 0.03, z);
    v.stick.scale.setScalar(1.75 * (1 + v.pop * 0.5) * (hot ? 1 + 0.08 * Math.sin(this.time * 30) : 1));
    v.stick.rotation.set(1.05 + 0.15 * Math.sin(this.time * 5), this.time * 1.4, 0);
    v.wick.scale.y = 0.04 + 0.22 * u;
    v.paper.emissiveIntensity = hot ? 0.6 + 1.4 * (Math.sin(this.time * (10 + (1 - left / PETARD_WARN) * 22)) > 0 ? 1 : 0) : 0.6;
    v.ring.position.set(x, 0.03, z);
    v.ring.scale.setScalar(t.scale * (1 + 0.1 * Math.sin(this.time * (hot ? 14 : 5))));
    (v.ring.material as THREE.MeshBasicMaterial).opacity = hot ? 0.75 : 0.45;
    // sparks off the end of the wick, faster as it burns down
    v.stick.updateMatrixWorld();
    const tip = new THREE.Vector3(0, 1, 0).applyMatrix4(v.wick.matrixWorld);
    const n = hot ? 3 : 1 + (Math.random() < 0.5 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * (hot ? 2.2 : 1.2);
      this.glow.emit({ x: tip.x, y: tip.y, z: tip.z, vx: Math.cos(a) * sp, vy: 0.8 + Math.random() * 1.5, vz: Math.sin(a) * sp, life: 0.18 + Math.random() * 0.2, s0: 0.06, s1: 0.01, c0: 0xffffff, c1: Math.random() < 0.5 ? 0xffb43d : 0xff5a2a, grav: 5, drag: 1.5 });
    }
  }

  private animatePetard(dt: number) {
    const v = this.petardView;
    if (v) v.pop = Math.max(0, v.pop - dt * 4);
  }

  private animateCrown(dt: number) {
    const v = this.crown;
    if (!v) return;
    v.spin += dt * (v.state === 1 ? 1.6 : v.state === 0 ? 0.9 : 0);
    v.pop = Math.max(0, v.pop - dt * 3);
    v.jewel.rotation.set(v.tilt, v.spin, v.tilt * 0.4);
  }

  // -------------------------------------------------------------- « Drapeaux » (iteration 24)

  // ------------------------------------------------------------ « Le billard » (iteration 106)

  private billardView?: {
    group: THREE.Group; mats: THREE.Material[]; geos: THREE.BufferGeometry[]; tex: THREE.Texture[];
    skins: THREE.MeshStandardMaterial[]; ball: THREE.SphereGeometry;
    balls: Map<number, { mesh: THREE.Object3D; x: number; y: number }>;
    sinking: { mesh: THREE.Object3D; t: number; x: number; y: number }[];
    /** « Le curling » (iteration 109): the stones' parts, a granite skin per owner colour, the ring that pulses when the house counts. */
    curl?: { body: THREE.BufferGeometry; cap: THREE.BufferGeometry; handle: THREE.BufferGeometry; granite: THREE.MeshStandardMaterial; band: THREE.MeshStandardMaterial; tops: Map<number, THREE.MeshStandardMaterial>; pulse: THREE.Mesh; pulseT: number };
  };

  /** The green baize over the table (the pockets stay open, leather rims round them), and the skins of the ten balls. */
  setBillard(on: boolean, tiles?: number[], curl = false) {
    const v = this.billardView;
    if (v) {
      this.scene.remove(v.group);
      for (const m of v.mats) m.dispose();
      for (const g of v.geos) g.dispose();
      for (const t of v.tex) t.dispose();
      this.billardView = undefined;
    }
    if (!on || !tiles) return;
    if (curl) { this.setPond(tiles); return; }
    const geos: THREE.BufferGeometry[] = [], mats: THREE.Material[] = [], tex: THREE.Texture[] = [];
    const group = new THREE.Group();
    // the baize: a felt texture, transparent over the pockets
    const S = 24;
    const cv = document.createElement('canvas');
    cv.width = W * S; cv.height = H * S;
    const c2 = cv.getContext('2d')!;
    c2.fillStyle = '#1f7a4a';
    c2.fillRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < 2600; i++) { // the nap of the cloth
      c2.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)';
      c2.fillRect(Math.random() * cv.width, Math.random() * cv.height, 2, 2);
    }
    const grad = c2.createRadialGradient(cv.width / 2, cv.height / 2, 40, cv.width / 2, cv.height / 2, cv.width * 0.62);
    grad.addColorStop(0, 'rgba(255,255,255,0.08)'); grad.addColorStop(1, 'rgba(0,0,0,0.18)');
    c2.fillStyle = grad;
    c2.fillRect(0, 0, cv.width, cv.height);
    // the head string, the foot spot, and the little diamonds along the cushions
    c2.strokeStyle = 'rgba(255,255,255,0.22)'; c2.lineWidth = 2;
    c2.beginPath(); c2.moveTo(5.5 * S, 1.5 * S); c2.lineTo(5.5 * S, (H - 1.5) * S); c2.stroke();
    c2.fillStyle = 'rgba(255,255,255,0.35)';
    c2.beginPath(); c2.arc((W / 2 - 1.3) * S, (H / 2) * S, 3, 0, Math.PI * 2); c2.fill();
    c2.fillStyle = 'rgba(255,248,220,0.7)';
    const diamond = (x: number, y: number) => { c2.beginPath(); c2.moveTo(x, y - 4); c2.lineTo(x + 3, y); c2.lineTo(x, y + 4); c2.lineTo(x - 3, y); c2.closePath(); c2.fill(); };
    for (const fx of [0.25, 0.375, 0.625, 0.75]) { diamond(fx * W * S, 0.3 * S); diamond(fx * W * S, (H - 0.3) * S); }
    for (const fy of [0.3, 0.5, 0.7]) { diamond(0.3 * S, fy * H * S); diamond((W - 0.3) * S, fy * H * S); }
    for (let i = 0; i < tiles.length; i++) if (tiles[i] === Tile.Hole) c2.clearRect((i % W) * S, Math.floor(i / W) * S, S, S);
    const felt = new THREE.CanvasTexture(cv);
    felt.colorSpace = THREE.SRGBColorSpace;
    tex.push(felt);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: felt, transparent: true, roughness: 0.95, metalness: 0, depthWrite: false }));
    geos.push(cloth.geometry); mats.push(cloth.material as THREE.Material);
    cloth.rotation.x = -Math.PI / 2;
    cloth.position.set(W / 2, 0.012, H / 2);
    cloth.receiveShadow = true;
    group.add(cloth);
    // a dark leather rim round each pocket cell that borders the baize
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x3a2516, roughness: 0.6 });
    mats.push(rimMat);
    const rimH = new THREE.BoxGeometry(1, 0.05, 0.08), rimV = new THREE.BoxGeometry(0.08, 0.05, 1);
    geos.push(rimH, rimV);
    const hole = (cx: number, cy: number) => cx < 0 || cy < 0 || cx >= W || cy >= H || tiles[cy * W + cx] === Tile.Hole;
    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i] !== Tile.Hole) continue;
      const cx = i % W, cy = Math.floor(i / W);
      for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || hole(nx, ny)) continue;
        const r = new THREE.Mesh(dy ? rimH : rimV, rimMat);
        r.position.set(cx + 0.5 + dx * 0.5, 0.03, cy + 0.5 + dy * 0.5);
        group.add(r);
      }
    }
    // the skins: a colour, a white disc with the ball's number on both sides (the black one is the 8)
    const skins = BILLES.map((col, k) => {
      const sv = document.createElement('canvas');
      sv.width = 128; sv.height = 64;
      const s2 = sv.getContext('2d')!;
      s2.fillStyle = `#${col.toString(16).padStart(6, '0')}`;
      s2.fillRect(0, 0, 128, 64);
      for (const cx of [32, 96]) {
        s2.fillStyle = '#fffaf0';
        s2.beginPath(); s2.ellipse(cx, 32, 11, 15, 0, 0, Math.PI * 2); s2.fill();
        s2.fillStyle = '#1d1d22';
        s2.font = 'bold 15px sans-serif'; s2.textAlign = 'center'; s2.textBaseline = 'middle';
        s2.fillText(String(BILLE_NUMBERS[k]), cx, 33);
      }
      const t = new THREE.CanvasTexture(sv);
      t.colorSpace = THREE.SRGBColorSpace;
      tex.push(t);
      const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.18, metalness: 0.05 });
      mats.push(m);
      return m;
    });
    const ball = new THREE.SphereGeometry(BILLE_R, 20, 14);
    geos.push(ball);
    this.scene.add(group);
    this.billardView = { group, mats, geos, tex, skins, ball, balls: new Map(), sinking: [] };
  }

  /**
   * « Le curling » (iteration 109): a frozen pond over the table, its holes full of dark water, the house painted in
   * the middle (blue, white, red rings round a white button), and the parts of the granite stones.
   */
  private setPond(tiles: number[]) {
    const geos: THREE.BufferGeometry[] = [], mats: THREE.Material[] = [], tex: THREE.Texture[] = [];
    const group = new THREE.Group();
    const S = 24;
    const cv = document.createElement('canvas');
    cv.width = W * S; cv.height = H * S;
    const c2 = cv.getContext('2d')!;
    const sheet = c2.createLinearGradient(0, 0, cv.width, cv.height);
    sheet.addColorStop(0, '#e9f3fb'); sheet.addColorStop(0.5, '#f6fbff'); sheet.addColorStop(1, '#dcebf6');
    c2.fillStyle = sheet;
    c2.fillRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < 420; i++) { // skate marks and frost
      const x = Math.random() * cv.width, y = Math.random() * cv.height, a = Math.random() * Math.PI, l = 6 + Math.random() * 30;
      c2.strokeStyle = `rgba(150,180,205,${0.06 + Math.random() * 0.1})`; c2.lineWidth = 1;
      c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c2.stroke();
    }
    for (let i = 0; i < 1600; i++) { c2.fillStyle = 'rgba(255,255,255,0.5)'; c2.fillRect(Math.random() * cv.width, Math.random() * cv.height, 1.5, 1.5); }
    // the lines of the sheet: the centre line, the tee line, the hog lines on both sides
    const hx = HOUSE_X * S, hy = HOUSE_Y * S;
    c2.strokeStyle = 'rgba(40,70,130,0.35)'; c2.lineWidth = 2;
    c2.beginPath(); c2.moveTo(0, hy); c2.lineTo(cv.width, hy); c2.stroke();
    c2.beginPath(); c2.moveTo(hx, 0); c2.lineTo(hx, cv.height); c2.stroke();
    c2.strokeStyle = 'rgba(200,50,50,0.4)'; c2.lineWidth = 4;
    for (const fx of [HOUSE_X - 5.5, HOUSE_X + 5.5]) { c2.beginPath(); c2.moveTo(fx * S, 0.6 * S); c2.lineTo(fx * S, (H - 0.6) * S); c2.stroke(); }
    // the house
    const ring = (r: number, col: string) => { c2.fillStyle = col; c2.beginPath(); c2.arc(hx, hy, r * S, 0, Math.PI * 2); c2.fill(); };
    ring(CURL_RINGS[2] + 0.1, '#2c64d6');
    ring(CURL_RINGS[1] + 0.05, '#f8fbff');
    ring(CURL_RINGS[0] + 0.05, '#d8343a');
    ring(0.32, '#f8fbff');
    c2.strokeStyle = 'rgba(20,30,60,0.35)'; c2.lineWidth = 1.5;
    for (const r of [CURL_RINGS[2] + 0.1, CURL_RINGS[1] + 0.05, CURL_RINGS[0] + 0.05, 0.32]) { c2.beginPath(); c2.arc(hx, hy, r * S, 0, Math.PI * 2); c2.stroke(); }
    c2.globalAlpha = 0.18; // the ice over the paint
    c2.fillStyle = '#ffffff';
    c2.beginPath(); c2.arc(hx, hy, (CURL_RINGS[2] + 0.1) * S, 0, Math.PI * 2); c2.fill();
    c2.globalAlpha = 1;
    // the holes: dark water, a rim of broken ice
    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i] !== Tile.Hole) continue;
      const x = (i % W) * S, y = Math.floor(i / W) * S;
      c2.fillStyle = '#183b5e'; c2.fillRect(x, y, S, S);
      c2.fillStyle = 'rgba(120,190,240,0.25)'; c2.fillRect(x + 3, y + 3, S - 10, 3);
    }
    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i] !== Tile.Hole) continue;
      const cx = i % W, cy = Math.floor(i / W);
      c2.strokeStyle = 'rgba(255,255,255,0.85)'; c2.lineWidth = 2.5;
      for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || tiles[ny * W + nx] === Tile.Hole) continue;
        c2.beginPath();
        if (dy) { const yy = (dy > 0 ? cy + 1 : cy) * S; c2.moveTo(cx * S, yy); for (let k = 1; k <= 4; k++) c2.lineTo(cx * S + (k * S) / 4, yy + (k % 2 ? 2 : -1) * dy); }
        else { const xx = (dx > 0 ? cx + 1 : cx) * S; c2.moveTo(xx, cy * S); for (let k = 1; k <= 4; k++) c2.lineTo(xx + (k % 2 ? 2 : -1) * dx, cy * S + (k * S) / 4); }
        c2.stroke();
      }
    }
    const ice = new THREE.CanvasTexture(cv);
    ice.colorSpace = THREE.SRGBColorSpace;
    tex.push(ice);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: ice, roughness: 0.45, metalness: 0.05 }));
    geos.push(plate.geometry); mats.push(plate.material as THREE.Material);
    plate.rotation.x = -Math.PI / 2;
    plate.position.set(W / 2, 0.012, H / 2);
    plate.receiveShadow = true;
    group.add(plate);
    // the ring that lights up when the house counts
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfff1a8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const pulseGeo = new THREE.RingGeometry(CURL_RINGS[2] - 0.05, CURL_RINGS[2] + 0.2, 48);
    mats.push(pulseMat); geos.push(pulseGeo);
    const pulse = new THREE.Mesh(pulseGeo, pulseMat);
    pulse.rotation.x = -Math.PI / 2;
    pulse.position.set(HOUSE_X, 0.03, HOUSE_Y);
    group.add(pulse);
    // the stones: a granite body with a darker band, a cap and a handle of the owner's colour
    const body = new THREE.CylinderGeometry(BILLE_R * 0.86, BILLE_R, 0.2, 22);
    const cap = new THREE.CylinderGeometry(BILLE_R * 0.62, BILLE_R * 0.8, 0.05, 20);
    const handle = new THREE.BoxGeometry(BILLE_R * 1.15, 0.07, 0.09);
    const granite = new THREE.MeshStandardMaterial({ color: 0x8e939c, roughness: 0.55, metalness: 0.05 });
    const band = new THREE.MeshStandardMaterial({ color: 0x5c616b, roughness: 0.5 });
    geos.push(body, cap, handle); mats.push(granite, band);
    this.scene.add(group);
    const ball = new THREE.SphereGeometry(BILLE_R, 8, 6); // unused on the ice (kept for the shape of the view)
    geos.push(ball);
    this.billardView = { group, mats, geos, tex, skins: [], ball, balls: new Map(), sinking: [], curl: { body, cap, handle, granite, band, tops: new Map(), pulse, pulseT: 0 } };
  }

  /** « Le curling » (iteration 109): how many stones are drawn on the ice (for the tests). */
  stonesDrawn() {
    return this.billardView?.curl ? this.billardView.balls.size : 0;
  }

  /** « Le curling » (iteration 109): the house counts, its outer ring lights up. */
  housePulse() {
    const c = this.billardView?.curl;
    if (c) c.pulseT = 1;
  }

  /** « Le curling » (iteration 109): a stone sinks in a hole of the pond, a splash of water and bits of ice. */
  stoneSink(x: number, y: number, color: number) {
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, s = 0.5 + Math.random() * 1.8;
      this.glow.emit({ x, y: 0.1, z: y, vx: Math.cos(a) * s, vy: 1.4 + Math.random() * 2, vz: Math.sin(a) * s, life: 0.4 + Math.random() * 0.3, s0: 0.08, s1: 0.02, c0: 0xffffff, c1: i % 3 ? 0x8fd0ff : color, drag: 2, grav: 6 });
    }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(Math.floor(x) + 0.5, 0.05, Math.floor(y) + 0.5);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.5, size: 1.1 });
  }

  /** « Le curling » (iteration 109): a new stone, granite and the owner's colour. */
  private makeStone(owner: number): THREE.Object3D {
    const c = this.billardView!.curl!;
    const col = this.tankColor(owner);
    let top = c.tops.get(col);
    if (!top) { top = new THREE.MeshStandardMaterial({ color: col, roughness: 0.4, metalness: 0.05 }); c.tops.set(col, top); this.billardView!.mats.push(top); }
    const g = new THREE.Group();
    const body = new THREE.Mesh(c.body, c.granite);
    body.position.y = 0.1;
    body.castShadow = true;
    g.add(body);
    const band = new THREE.Mesh(c.cap, c.band);
    band.scale.set(1.28, 0.6, 1.28);
    band.position.y = 0.1;
    g.add(band);
    const cap = new THREE.Mesh(c.cap, top);
    cap.position.y = 0.225;
    g.add(cap);
    const handle = new THREE.Mesh(c.handle, top);
    handle.position.set(BILLE_R * 0.15, 0.28, 0);
    handle.castShadow = true;
    g.add(handle);
    g.rotation.y = Math.random() * Math.PI * 2;
    return g;
  }

  /** The balls where they are (rolling on themselves as they go); the ones in the pockets sink out of sight. */
  syncBilles(list: { id: number; x: number; y: number; kind: number }[], dt: number) {
    const v = this.billardView;
    if (!v) return;
    if (v.curl) { this.syncStones(list, dt); return; }
    const seen = new Set<number>();
    for (const b of list) {
      seen.add(b.id);
      let o = v.balls.get(b.id);
      if (!o) {
        const mesh = new THREE.Mesh(v.ball, v.skins[b.kind] ?? v.skins[1]);
        mesh.castShadow = true;
        mesh.rotation.set(Math.random() * 6, Math.random() * 6, 0);
        v.group.add(mesh);
        o = { mesh, x: b.x, y: b.y };
        v.balls.set(b.id, o);
      }
      const dx = b.x - o.x, dz = b.y - o.y, d = Math.hypot(dx, dz);
      if (d > 1e-4 && d < 2) o.mesh.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(dz / d, 0, -dx / d), d / BILLE_R));
      o.x = b.x; o.y = b.y;
      o.mesh.position.set(b.x, BILLE_R + 0.012, b.y);
    }
    for (const [id, o] of v.balls) {
      if (seen.has(id)) continue;
      // gone from the table: it drops into the pocket it was over
      v.balls.delete(id);
      v.sinking.push({ mesh: o.mesh, t: 0, x: o.x, y: o.y });
    }
    for (let i = v.sinking.length - 1; i >= 0; i--) {
      const s = v.sinking[i];
      s.t += dt;
      const cx = Math.floor(s.x) + 0.5, cy = Math.floor(s.y) + 0.5, k = Math.min(1, s.t / 0.45);
      s.mesh.position.set(s.x + (cx - s.x) * k, BILLE_R + 0.012 - k * k * 0.9, s.y + (cy - s.y) * k);
      s.mesh.scale.setScalar(1 - k * 0.5);
      if (s.t > 0.5) { v.group.remove(s.mesh); v.sinking.splice(i, 1); }
    }
  }

  /** « Le curling » (iteration 109): the stones glide (turning slowly on themselves, the curl), the sunk ones go down. */
  private syncStones(list: { id: number; x: number; y: number; kind: number }[], dt: number) {
    const v = this.billardView!, c = v.curl!;
    const seen = new Set<number>();
    for (const b of list) {
      seen.add(b.id);
      let o = v.balls.get(b.id);
      if (!o) {
        const mesh = this.makeStone(b.kind);
        v.group.add(mesh);
        o = { mesh, x: b.x, y: b.y };
        v.balls.set(b.id, o);
      }
      const d = Math.hypot(b.x - o.x, b.y - o.y);
      if (d > 1e-4 && d < 2) o.mesh.rotation.y += d * 1.6;
      o.x = b.x; o.y = b.y;
      o.mesh.position.set(b.x, 0.012, b.y);
    }
    for (const [id, o] of v.balls) {
      if (seen.has(id)) continue;
      v.balls.delete(id);
      v.sinking.push({ mesh: o.mesh, t: 0, x: o.x, y: o.y });
    }
    for (let i = v.sinking.length - 1; i >= 0; i--) {
      const s = v.sinking[i];
      s.t += dt;
      const k = Math.min(1, s.t / 0.7);
      s.mesh.position.set(s.x, 0.012 - k * 0.6, s.y);
      s.mesh.rotation.z = k * 0.6;
      if (s.t > 0.75) { v.group.remove(s.mesh); v.sinking.splice(i, 1); }
    }
    c.pulseT = Math.max(0, c.pulseT - dt * 1.8);
    const pm = c.pulse.material as THREE.MeshBasicMaterial;
    pm.opacity = c.pulseT * 0.9;
    c.pulse.scale.setScalar(1 + (1 - c.pulseT) * 0.12);
  }

  /** A ball drops into a pocket: a puff of chalk dust and a ring of its colour. */
  billePot(x: number, y: number, kind: number) {
    const c = BILLES[kind] ?? 0xffffff;
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, s = 0.6 + Math.random() * 1.6;
      this.glow.emit({ x, y: 0.15, z: y, vx: Math.cos(a) * s, vy: 0.8 + Math.random() * 1.4, vz: Math.sin(a) * s, life: 0.35 + Math.random() * 0.25, s0: 0.09, s1: 0.01, c0: 0xffffff, c1: kind === 0 ? 0xffd34a : c, drag: 3, grav: 2 });
    }
    const ring = new THREE.Mesh(geo.shock, new THREE.MeshBasicMaterial({ color: kind === 0 ? 0xffd34a : c, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(Math.floor(x) + 0.5, 0.05, Math.floor(y) + 0.5);
    this.scene.add(ring);
    this.shocks.push({ mesh: ring, t: 0, max: 0.4, size: kind === 0 ? 1.4 : 0.9 });
    if (kind === 0) this.shake = Math.max(this.shake, 0.12);
  }

  /** Two balls knock together (or a shell strikes one): a little white flash. */
  billeKnock(x: number, y: number, color?: number) {
    for (let i = 0; i < (color !== undefined ? 8 : 4); i++) {
      const a = Math.random() * Math.PI * 2, s = 0.8 + Math.random() * 1.6;
      this.glow.emit({ x, y: BILLE_R, z: y, vx: Math.cos(a) * s, vy: 0.3 + Math.random() * 1.2, vz: Math.sin(a) * s, life: 0.18 + Math.random() * 0.15, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: color ?? 0xfff4d8, drag: 3, grav: 2 });
    }
  }

  // ------------------------------------------------------------ « Le ballon » (iteration 55)

  private ballView?: {
    group: THREE.Group; ball: THREE.Mesh; nets: THREE.MeshBasicMaterial[]; mats: THREE.Material[]; geos: THREE.BufferGeometry[]; tex: THREE.Texture[];
    rings: THREE.Mesh[]; x: number; y: number; placed: boolean; pop: number; flash: [number, number];
  };

  /** The beach ball (six painted segments and two white caps), the two goals with their nets, and the lines of the pitch. */
  setBall(on: boolean, teamOf?: (id: number) => number | undefined) {
    const v = this.ballView;
    if (v) {
      this.scene.remove(v.group);
      for (const r of v.rings) r.parent?.remove(r);
      for (const m of v.mats) m.dispose();
      for (const g of v.geos) g.dispose();
      for (const t of v.tex) t.dispose();
      this.ballView = undefined;
    }
    if (!on) return;
    const geos: THREE.BufferGeometry[] = [], mats: THREE.Material[] = [], tex: THREE.Texture[] = [];
    const G = <T extends THREE.BufferGeometry>(g: T) => (geos.push(g), g);
    const M = <T extends THREE.Material>(m: T) => (mats.push(m), m);
    // the ball's skin: six coloured segments around it, white caps at the poles
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 128;
    const c2 = cv.getContext('2d')!;
    BALL_COLORS.forEach((col, i) => { c2.fillStyle = `#${col.toString(16).padStart(6, '0')}`; c2.fillRect((i * 256) / 6, 0, 256 / 6 + 1, 128); });
    c2.fillStyle = '#fffaf0';
    c2.fillRect(0, 0, 256, 18); c2.fillRect(0, 110, 256, 18);
    c2.strokeStyle = 'rgba(0,0,0,0.18)'; c2.lineWidth = 2;
    for (let i = 0; i < 6; i++) { c2.beginPath(); c2.moveTo((i * 256) / 6, 18); c2.lineTo((i * 256) / 6, 110); c2.stroke(); }
    const skin = new THREE.CanvasTexture(cv);
    skin.colorSpace = THREE.SRGBColorSpace;
    tex.push(skin);
    const ball = new THREE.Mesh(G(new THREE.SphereGeometry(BALL_R, 28, 18)), M(new THREE.MeshStandardMaterial({ map: skin, roughness: 0.35, metalness: 0, emissive: 0x222222, emissiveIntensity: 0.25 })));
    ball.castShadow = true;
    ball.rotation.set(0.6, 0, 0.4);
    const group = new THREE.Group();
    group.add(ball);
    // the nets: a white mesh drawn on a transparent canvas
    const nv = document.createElement('canvas');
    nv.width = nv.height = 64;
    const n2 = nv.getContext('2d')!;
    n2.strokeStyle = 'rgba(255,255,255,0.9)'; n2.lineWidth = 3;
    n2.strokeRect(0, 0, 64, 64);
    const netTex = new THREE.CanvasTexture(nv);
    netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping;
    tex.push(netTex);
    const mouth = GOAL_BOTTOM - GOAL_TOP, depth = GOAL_LINE + 0.05, tall = 0.8, mid = (GOAL_TOP + GOAL_BOTTOM) / 2;
    const nets: THREE.MeshBasicMaterial[] = [];
    const lineMat = M(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }));
    for (const side of [0, 1]) {
      const team = side + 1; // the goal on the left is the Bleus', the one on the right the Rouges'
      const color = TEAM_COLORS[side];
      const x0 = side === 0 ? 0 : W, dir = side === 0 ? 1 : -1;
      const post = M(new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: color, emissiveIntensity: 0.25 }));
      const netMat = M(new THREE.MeshBasicMaterial({ map: netTex, color: 0xffffff, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }));
      nets.push(netMat);
      const back = new THREE.Mesh(G(new THREE.PlaneGeometry(mouth, tall)), netMat);
      back.rotation.y = Math.PI / 2;
      back.position.set(x0 + dir * 0.04, tall / 2, mid);
      (back.geometry.attributes.uv as THREE.BufferAttribute).array.forEach((_, i, a) => { (a as Float32Array)[i] *= i % 2 ? 3 : 18; });
      const top = new THREE.Mesh(G(new THREE.PlaneGeometry(depth, mouth)), netMat);
      top.rotation.x = -Math.PI / 2;
      top.position.set(x0 + dir * depth / 2, tall, mid);
      (top.geometry.attributes.uv as THREE.BufferAttribute).array.forEach((_, i, a) => { (a as Float32Array)[i] *= i % 2 ? 18 : 3; });
      group.add(back, top);
      for (const z of [GOAL_TOP + 0.04, GOAL_BOTTOM - 0.04]) {
        const wing = new THREE.Mesh(G(new THREE.PlaneGeometry(depth, tall)), netMat);
        wing.position.set(x0 + dir * depth / 2, tall / 2, z);
        (wing.geometry.attributes.uv as THREE.BufferAttribute).array.forEach((_, i, a) => { (a as Float32Array)[i] *= 3; });
        const p = new THREE.Mesh(G(new THREE.CylinderGeometry(0.06, 0.06, tall, 10)), post);
        p.position.set(x0 + dir * depth, tall / 2, z);
        p.castShadow = true;
        group.add(wing, p);
      }
      const bar = new THREE.Mesh(G(new THREE.CylinderGeometry(0.055, 0.055, mouth, 10)), post);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(x0 + dir * depth, tall, mid);
      bar.castShadow = true;
      const floor = new THREE.Mesh(G(new THREE.PlaneGeometry(depth, mouth)), M(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22, depthWrite: false })));
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(x0 + dir * depth / 2, 0.015, mid);
      group.add(bar, floor);
      // the goal area: three white lines in front of the goal
      const box = 3.2, wide = mouth + 2;
      for (const [w, h, x, z] of [[0.06, wide, x0 + dir * box, mid], [box, 0.06, x0 + dir * box / 2, mid - wide / 2], [box, 0.06, x0 + dir * box / 2, mid + wide / 2]] as const) {
        const l = new THREE.Mesh(G(new THREE.PlaneGeometry(w, h)), lineMat);
        l.rotation.x = -Math.PI / 2;
        l.position.set(x, 0.034, z);
        group.add(l);
      }
      void team;
    }
    // the halfway line and the centre circle
    const half = new THREE.Mesh(G(new THREE.PlaneGeometry(0.06, H)), lineMat);
    half.rotation.x = -Math.PI / 2;
    half.position.set(W / 2, 0.034, H / 2);
    const circle = new THREE.Mesh(G(new THREE.RingGeometry(1.75, 1.82, 48).rotateX(-Math.PI / 2)), lineMat);
    circle.position.set(W / 2, 0.034, H / 2);
    const spot = new THREE.Mesh(G(new THREE.CircleGeometry(0.1, 16).rotateX(-Math.PI / 2)), lineMat);
    spot.position.set(W / 2, 0.034, H / 2);
    group.add(half, circle, spot);
    // a ring of its team's colour under each tank, as in « Drapeaux »
    const rings: THREE.Mesh[] = [];
    if (teamOf) {
      const ringMats = TEAM_COLORS.map((c) => M(new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, depthWrite: false })));
      for (const [id, tv] of this.tanks) {
        const team = teamOf(id);
        if (team !== 1 && team !== 2) continue;
        const r = new THREE.Mesh(this.flagGeo.teamRing, ringMats[team - 1]);
        r.position.y = 0.026;
        tv.root.add(r);
        rings.push(r);
      }
    }
    this.scene.add(group);
    this.ballView = { group, ball, nets, mats, geos, tex, rings, x: W / 2, y: H / 2, placed: false, pop: 0, flash: [0, 0] };
    this.syncBall(W / 2, H / 2, 0);
  }

  /** Put the ball where it is (it rolls on itself as it goes), and let the nets and the bounce of a kick fade. */
  // « Les toupies » (iteration 87): the big wooden spinning tops, by id
  private tops = new Map<number, { root: THREE.Group; tilt: THREE.Group; spin: THREE.Group; x: number; y: number; fast: number; pop: number; tired: number; seen: boolean }>();
  /** « Le Lanceur » (iteration 88): the launched tops that ran down, toppling over on their side, then sinking away. */
  private fallen: { root: THREE.Group; tilt: THREE.Group; spin: THREE.Group; t: number; dir: number }[] = [];

  /** A launched top ran down at (x, y) (top id): it topples over on its side, rolls round once on its rim, and sinks into the table. */
  topFall(x: number, y: number, id: number) {
    const old = this.tops.get(id);
    if (old) { this.levelGroup.remove(old.root); this.tops.delete(id); }
    const v = this.buildTop(id);
    v.root.position.set(x, 0, y);
    const dir = old ? old.root.rotation.y : Math.random() * Math.PI * 2;
    v.root.rotation.y = dir;
    if (old) v.spin.rotation.y = old.spin.rotation.y;
    this.fallen.push({ root: v.root, tilt: v.tilt, spin: v.spin, t: 0, dir });
    for (let i = 0; i < 6; i++) this.smoke.emit({ x, y: 0.05, z: y, vx: (Math.random() - 0.5) * 1, vy: 0.25, vz: (Math.random() - 0.5) * 1, life: 0.5, s0: 0.06, s1: 0.16, c0: 0xcbb08a, c1: 0xe8dcc8, drag: 2 });
  }

  private stepFallenTops(dt: number) {
    for (let i = this.fallen.length - 1; i >= 0; i--) {
      const f = this.fallen[i];
      f.t += dt;
      // 0 to 0.45 s: it leans further and further and falls (with a little bounce), 0.45 to 1.6 s: it rocks on its rim, slowing; then it sinks away
      const u = Math.min(1, f.t / 0.45);
      const fallA = 1.25 * (u * u) - (u >= 1 ? Math.sin(Math.min(1, (f.t - 0.45) / 0.3) * Math.PI) * 0.12 : 0);
      f.tilt.rotation.set(0, 0, -fallA);
      f.spin.rotation.y += dt * Math.max(0, 14 - f.t * 10);
      f.root.rotation.y = f.dir + Math.max(0, f.t - 0.45) * 1.2 * Math.max(0, 1 - (f.t - 0.45) / 1.2);
      f.root.position.y = f.t > 1.6 ? -(f.t - 1.6) * 0.5 : 0.08 * u;
      if (f.t > 2.4) { this.levelGroup.remove(f.root); this.fallen.splice(i, 1); }
    }
  }

  /** A wooden spinning top: a turned body on its point, a painted shoulder with a thick ring round its edge, a knob on its stem, white stripes on top so the spin shows (its own colours, from its id). */
  private buildTop(id: number) {
    const root = new THREE.Group(), tilt = new THREE.Group(), spin = new THREE.Group();
    const k = TOP_R / 0.3 * 1.12; // a little wider than its hull, so it reads from above
    const lower = [[0.001, 0], [0.05, 0.04], [0.17, 0.14], [0.27, 0.25], [0.3, 0.3]].map(([r, h]) => new THREE.Vector2(r * k, h * 1.1));
    const upper = [[0.3, 0.3], [0.28, 0.35], [0.2, 0.41], [0.1, 0.45], [0.001, 0.46]].map(([r, h]) => new THREE.Vector2(r * k, h * 1.1));
    const c0 = TOP_COLORS[id % TOP_COLORS.length];
    let c1 = TOP_COLORS[(id * 7 + 3) % TOP_COLORS.length];
    if (c1 === c0) c1 = TOP_COLORS[(id + 1) % TOP_COLORS.length];
    spin.add(new THREE.Mesh(topGeo.body ??= new THREE.LatheGeometry(lower, 20), topWood));
    spin.add(new THREE.Mesh(topGeo.cap ??= new THREE.LatheGeometry(upper, 20), topPaint(c0)));
    const ring = new THREE.Mesh(topGeo.ring ??= new THREE.TorusGeometry(0.3 * k, 0.045, 6, 24), topPaint(c1));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.3 * 1.1;
    spin.add(ring);
    const stem = new THREE.Mesh(topGeo.stem ??= new THREE.CylinderGeometry(0.045, 0.055, 0.2, 8), topWood);
    stem.position.y = 0.5 * 1.1 + 0.04;
    spin.add(stem);
    const knob = new THREE.Mesh(topGeo.knob ??= new THREE.SphereGeometry(0.075, 10, 8), topPaint(c1));
    knob.position.y = 0.5 * 1.1 + 0.15;
    spin.add(knob);
    // white stripes painted on the shoulder, from the stem to the rim: the spin shows from above
    for (let q = 0; q < 3; q++) {
      const a = (q * Math.PI * 2) / 3;
      const st = new THREE.Mesh(topGeo.stripe ??= new THREE.BoxGeometry(0.2 * k, 0.02, 0.05), topPaint(0xfff6e4));
      st.position.set(Math.cos(a) * 0.17 * k, 0.385 * 1.1, Math.sin(a) * 0.17 * k);
      st.rotation.set(0, -a, 0.42);
      spin.add(st);
    }
    spin.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    tilt.add(spin);
    root.add(tilt);
    this.levelGroup.add(root);
    return { root, tilt, spin, x: 0, y: 0, fast: 0, pop: 0, tired: 0, seen: false };
  }

  /** The tops where the snapshots (or the demo) put them: spinning, leaning and circling on their point, faster when kicked. */
  syncTops(list: { id: number; x: number; y: number; fast: boolean; tired?: boolean }[], dt: number) {
    this.stepFallenTops(dt);
    const live = new Set<number>();
    for (const o of list) {
      live.add(o.id);
      let v = this.tops.get(o.id);
      if (!v) { v = this.buildTop(o.id); this.tops.set(o.id, v); v.x = o.x; v.y = o.y; }
      const moved = Math.hypot(o.x - v.x, o.y - v.y);
      if (moved > 0.0001 && moved < 1.5) v.root.rotation.y = Math.atan2(-(o.y - v.y), o.x - v.x); // the lean follows the way it goes
      v.x = o.x; v.y = o.y;
      v.fast += ((o.fast ? 1 : 0) - v.fast) * Math.min(1, dt * 6);
      v.pop = Math.max(0, v.pop - dt * 3);
      v.tired += ((o.tired ? 1 : 0) - v.tired) * Math.min(1, dt * 3); // « Le Lanceur » (iteration 88): a launched top running down
      v.spin.rotation.y += dt * (24 + 26 * v.fast - 16 * v.tired);
      // a slow wobble on its point (precession), wider when it was just knocked, and wide and lazy when it runs down
      const lean = 0.07 + 0.05 * v.fast + 0.25 * v.pop + 0.3 * v.tired;
      const ph = this.time * (5 - 2 * v.tired) + o.id;
      v.tilt.rotation.set(Math.sin(ph) * lean, 0, Math.cos(ph) * lean);
      v.root.position.set(o.x, Math.sin(v.pop * Math.PI) * 0.12, o.y);
      if (v.fast > 0.4 && Math.random() < dt * 30) this.smoke.emit({ x: o.x, y: 0.04, z: o.y, vx: (Math.random() - 0.5) * 0.6, vy: 0.3, vz: (Math.random() - 0.5) * 0.6, life: 0.35, s0: 0.06, s1: 0.14, c0: 0xcbb08a, c1: 0xe8dcc8, drag: 2 });
    }
    for (const [id, v] of this.tops) if (!live.has(id)) { this.levelGroup.remove(v.root); this.tops.delete(id); }
  }

  // -------------------------------------------------------------- « Les baudruches » (iteration 98)

  private balloonsOn = false;
  /** The bunch of balloons tied to each tank's turret, and how long it still blinks (out of reach). */
  private bunches = new Map<number, { g: THREE.Group; items: { ball: THREE.Group; line: THREE.Line; ph: number; grow: number }[]; blink: number; lx: number; ly: number; sx: number; sy: number }>();
  /** The balloons floating loose over the table. */
  private looseViews = new Map<number, { g: THREE.Group; ball: THREE.Group; line: THREE.Line; shadow: THREE.Mesh; ph: number }>();
  private balloonMats = new Map<number, THREE.MeshStandardMaterial>();
  private balloonGeo?: { body: THREE.SphereGeometry; knot: THREE.ConeGeometry; shine: THREE.SphereGeometry; shadow: THREE.CircleGeometry };
  private static readonly STRING_MAT = new THREE.LineBasicMaterial({ color: 0x6b5a48 });
  private static readonly SHINE_MAT = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
  private static readonly SHADOW_MAT = new THREE.MeshBasicMaterial({ color: 0x3a2410, transparent: true, opacity: 0.2, depthWrite: false });

  setBalloons(on: boolean) {
    this.balloonsOn = on;
    if (on) return;
    for (const b of this.bunches.values()) { this.scene.remove(b.g); for (const it of b.items) it.line.geometry.dispose(); }
    this.bunches.clear();
    this.syncLooseBalloons([], 0);
  }

  /** How many balloons are drawn (tied and loose), for the tests. */
  balloonsDrawn() {
    let n = this.looseViews.size;
    for (const b of this.bunches.values()) if (b.g.visible) n += b.items.length;
    return n;
  }

  /** A pastel rubber balloon of that colour: a stretched sphere, its knot and a glint. */
  private buildBalloon(color: number) {
    const geo = (this.balloonGeo ??= {
      body: new THREE.SphereGeometry(0.25, 18, 14),
      knot: new THREE.ConeGeometry(0.05, 0.08, 8),
      shine: new THREE.SphereGeometry(0.06, 8, 6),
      shadow: new THREE.CircleGeometry(0.28, 20),
    });
    let mat = this.balloonMats.get(color);
    if (!mat) {
      const c = new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.08);
      mat = new THREE.MeshStandardMaterial({ color: c, roughness: 0.28, metalness: 0.05, emissive: c.clone().multiplyScalar(0.12) });
      this.balloonMats.set(color, mat);
    }
    const g = new THREE.Group();
    const body = new THREE.Mesh(geo.body, mat);
    body.scale.set(1, 1.18, 1);
    body.castShadow = true;
    const knot = new THREE.Mesh(geo.knot, mat);
    knot.position.y = -0.31;
    const shine = new THREE.Mesh(geo.shine, Renderer.SHINE_MAT);
    shine.position.set(-0.09, 0.12, 0.15);
    shine.scale.set(1, 1.6, 0.6);
    g.add(body, knot, shine);
    return g;
  }

  private stringLine() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
    const line = new THREE.Line(geo, Renderer.STRING_MAT);
    line.frustumCulled = false;
    return line;
  }

  /** A string from (ax, ay, az) to (bx, by, bz), sagging a little through its middle. */
  private setString(line: THREE.Line, ax: number, ay: number, az: number, bx: number, by: number, bz: number, sway: number) {
    const p = line.geometry.getAttribute('position') as THREE.BufferAttribute;
    p.setXYZ(0, ax, ay, az);
    p.setXYZ(1, (ax + bx) / 2 + sway, (ay + by) / 2, (az + bz) / 2 + sway * 0.6);
    p.setXYZ(2, bx, by, bz);
    p.needsUpdate = true;
  }

  /** Every player tank carries its bunch (as many balloons as it has hit points), swaying and trailing as it drives. */
  private syncTankBalloons(list: RTank[], dt: number) {
    const live = new Set<number>();
    for (const t of list) {
      const v = this.tanks.get(t.id);
      if (!v || v.info.kind !== 'player' || t.decoy) continue;
      live.add(t.id);
      let b = this.bunches.get(t.id);
      if (!b) { b = { g: new THREE.Group(), items: [], blink: 0, lx: t.x, ly: t.y, sx: 0, sy: 0 }; this.scene.add(b.g); this.bunches.set(t.id, b); }
      const n = t.alive ? Math.max(0, Math.min(8, t.hp ?? 1)) : 0;
      while (b.items.length < n) {
        const ball = this.buildBalloon(v.info.color);
        const line = this.stringLine();
        b.g.add(ball, line);
        b.items.push({ ball, line, ph: Math.random() * 6.28, grow: b.items.length < n && b.g.userData.seen ? 0 : 1 });
      }
      while (b.items.length > n) { const it = b.items.pop()!; b.g.remove(it.ball, it.line); it.line.geometry.dispose(); }
      b.g.userData.seen = true;
      // the bunch trails behind the way the tank goes
      const k = Math.min(1, dt * 5);
      const vx = dt > 0 ? (t.x - b.lx) / dt : 0, vy = dt > 0 ? (t.y - b.ly) / dt : 0;
      if (Math.hypot(t.x - b.lx, t.y - b.ly) < 1) { b.sx += (Math.max(-3, Math.min(3, vx)) - b.sx) * k; b.sy += (Math.max(-3, Math.min(3, vy)) - b.sy) * k; }
      b.lx = t.x; b.ly = t.y;
      b.blink = Math.max(0, b.blink - dt);
      const shown = v.root.visible && t.alive;
      b.g.visible = shown && !(b.blink > 0 && Math.floor(this.time * 14) % 2 === 0);
      if (b.blink > 0 && Math.floor(this.time * 14) % 2 === 0) v.root.visible = false; // out of reach: the tank blinks too
      if (!b.g.visible) continue;
      const tx = t.x, tz = t.y, ty = 0.62 * v.scale;
      b.items.forEach((it, i) => {
        it.grow = Math.min(1, it.grow + dt * 3);
        const fan = (i - (n - 1) / 2) * 0.34;
        const sway = Math.sin(this.time * 1.6 + it.ph) * 0.05;
        const bx = tx + fan - b.sx * 0.09 + sway, bz = tz - 0.12 - b.sy * 0.09 + Math.cos(this.time * 1.3 + it.ph) * 0.04 - Math.abs(fan) * 0.25;
        const by = 1.55 + Math.sin(this.time * 2.1 + it.ph) * 0.05 - Math.abs(fan) * 0.2;
        const sc = it.grow < 1 ? 0.3 + 0.7 * Math.sin(it.grow * Math.PI * 0.5) * (1 + 0.15 * Math.sin(it.grow * Math.PI)) : 1;
        it.ball.position.set(bx, by, bz);
        it.ball.scale.setScalar(sc);
        it.ball.rotation.set((bz - tz) * 0.5, 0, -(bx - tx) * 0.5);
        this.setString(it.line, tx, ty, tz, bx, by - 0.33 * sc, bz, sway * 0.6);
      });
    }
    for (const [id, b] of this.bunches) if (!live.has(id)) { this.scene.remove(b.g); for (const it of b.items) it.line.geometry.dispose(); this.bunches.delete(id); }
  }

  /** A string snaps: the tank blinks for its grace, a few fibres and a puff at the knot. */
  balloonCut(tankId: number, x: number, y: number, color: number, grace: number) {
    const b = this.bunches.get(tankId);
    if (b) b.blink = grace;
    for (let i = 0; i < 9; i++) {
      const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.6;
      this.glow.emit({ x, y: 1.1, z: y, vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 1.2, vz: Math.sin(a) * sp, life: 0.35 + Math.random() * 0.2, s0: 0.07, s1: 0.01, c0: 0xffffff, c1: color, drag: 2.5, grav: 1.5 });
    }
  }

  /** A loose balloon is caught: a ring of sparkles in its colour. */
  balloonCatch(_tankId: number, x: number, y: number, color: number) {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      this.glow.emit({ x, y: 1.2, z: y, vx: Math.cos(a) * 1.8, vy: 0.3 + Math.random() * 0.5, vz: Math.sin(a) * 1.8, life: 0.45, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: color, drag: 3 });
    }
  }

  /** The loose balloons: they bob low over the table, their string dangling and their shadow on the floor, then rise and shrink away. */
  syncLooseBalloons(list: RBalloon[], dt: number) {
    void dt;
    const live = new Set<number>();
    for (const o of list) {
      live.add(o.id);
      let v = this.looseViews.get(o.id);
      if (!v) {
        const g = new THREE.Group();
        const ball = this.buildBalloon(o.color);
        const line = this.stringLine();
        const shadow = new THREE.Mesh(this.balloonGeo!.shadow, Renderer.SHADOW_MAT);
        shadow.rotation.x = -Math.PI / 2;
        g.add(ball, line);
        this.levelGroup.add(g, shadow);
        v = { g, ball, line, shadow, ph: o.id * 1.7 };
        this.looseViews.set(o.id, v);
      }
      const away = Math.max(0, 1 - o.left / 1.6); // 0 while it can be caught, then up to 1 as it flies off
      const bob = Math.sin(this.time * 2.4 + v.ph) * 0.07;
      const h = 1.15 + bob + away * away * 2.2;
      const sc = 1 - away * 0.75;
      const sway = Math.sin(this.time * 1.9 + v.ph) * 0.12;
      v.ball.position.set(o.x, h, o.y);
      v.ball.scale.setScalar(sc);
      v.ball.rotation.set(Math.sin(this.time * 1.5 + v.ph) * 0.15, 0, Math.cos(this.time * 1.2 + v.ph) * 0.15);
      this.setString(v.line, o.x, h - 0.3 * sc, o.y, o.x + sway, Math.max(0.3, h - 0.85), o.y + sway * 0.5, sway * 0.3);
      v.shadow.position.set(o.x, 0.03, o.y);
      v.shadow.scale.setScalar(Math.max(0.2, 1 - away) * (1 - bob));
      v.shadow.visible = away < 0.95;
    }
    for (const [id, v] of this.looseViews) if (!live.has(id)) { this.levelGroup.remove(v.g, v.shadow); v.line.geometry.dispose(); this.looseViews.delete(id); }
  }

  /** A top's moment (what 0 kicked by a shell, 1 it knocks a tank, 2 a clack): a hop, a wobble, chips of paint and sparks. */
  topHit(x: number, y: number, what: number, color?: number) {
    let best: { pop: number } | undefined, d0 = 1.2;
    for (const v of this.tops.values()) { const d = Math.hypot(v.x - x, v.y - y); if (d < d0) { d0 = d; best = v; } }
    if (best) best.pop = what === 2 ? Math.max(best.pop, 0.4) : 1;
    if (what === 2) { this.spark(x, y); return; }
    const c = color ?? (what === 1 ? 0xffd34a : 0xffffff);
    for (let i = 0; i < (what === 1 ? 12 : 8); i++) {
      const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 2.2;
      this.glow.emit({ x, y: 0.35, z: y, vx: Math.cos(a) * s, vy: 0.6 + Math.random() * 1.6, vz: Math.sin(a) * s, life: 0.25 + Math.random() * 0.25, s0: 0.09, s1: 0.01, c0: 0xffffff, c1: c, drag: 3, grav: 2 });
    }
    if (what === 1) this.shake = Math.max(this.shake, 0.12);
  }

  syncBall(x: number, y: number, dt: number) {
    const v = this.ballView;
    if (!v) return;
    const dx = x - v.x, dz = y - v.y, d = Math.hypot(dx, dz);
    if (v.placed && d > 1e-4 && d < 2) {
      // rolling without sliding: a turn of d / r around the axis lying across the way it goes
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(dz / d, 0, -dx / d), d / BALL_R);
      v.ball.quaternion.premultiply(q);
    }
    v.x = x; v.y = y; v.placed = true;
    v.pop = Math.max(0, v.pop - dt * 4);
    const squash = 1 + Math.sin(v.pop * Math.PI) * 0.18;
    v.ball.scale.set(squash, 2 - squash, squash);
    v.ball.position.set(x, BALL_R * (2 - squash) + Math.sin(v.pop * Math.PI) * 0.25, y);
    for (let i = 0; i < 2; i++) {
      v.flash[i] = Math.max(0, v.flash[i] - dt * 0.8);
      const f = v.flash[i];
      v.nets[i].color.setHex(0xffffff).lerp(new THREE.Color(TEAM_COLORS[i === 0 ? 1 : 0]), Math.min(1, f * 1.5));
      v.nets[i].opacity = 0.75 + f * 0.25;
    }
  }

  /** A shell hits the ball: a little hop, and sparks of the shooter's colour. */
  ballKick(x: number, y: number, color?: number) {
    const v = this.ballView;
    if (v) v.pop = 1;
    this.spark(x, y);
    if (color !== undefined) for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 2;
      this.glow.emit({ x, y: 0.35, z: y, vx: Math.cos(a) * s, vy: 0.5 + Math.random() * 1.5, vz: Math.sin(a) * s, life: 0.25 + Math.random() * 0.2, s0: 0.08, s1: 0.01, c0: 0xffffff, c1: color, drag: 3, grav: 2 });
    }
  }

  /** A goal: the net glows in the colours of the team that scored, and confetti fly out of it. */
  goal(team: number, x: number, y: number) {
    const v = this.ballView;
    const side = x < W / 2 ? 0 : 1;
    if (v) v.flash[side] = 1.2;
    const color = team === 1 || team === 2 ? TEAM_COLORS[team - 1] : 0xffffff;
    this.bonusBurst(x, y, color, true);
    for (let i = 0; i < 3; i++) setTimeout(() => {
      this.bonusBurst(x + (side === 0 ? 1.2 : -1.2) * (i + 1), y + (Math.random() - 0.5) * 3, i % 2 ? 0xffc93a : color, true);
    }, 120 * (i + 1));
    this.shake = Math.max(this.shake, 0.3);
  }

  private ctf?: { group: THREE.Group; flags: FlagView[]; rings: THREE.Mesh[]; mats: THREE.Material[] };
  private flagGeo = {
    pole: new THREE.CylinderGeometry(0.035, 0.04, 1.3, 8),
    knob: new THREE.SphereGeometry(0.065, 12, 8),
    foot: new THREE.CylinderGeometry(0.13, 0.18, 0.08, 16),
    pad: new THREE.CircleGeometry(0.9, 40).rotateX(-Math.PI / 2),
    rim: new THREE.RingGeometry(0.8, 0.92, 48).rotateX(-Math.PI / 2),
    halo: new THREE.RingGeometry(0.42, 0.52, 40).rotateX(-Math.PI / 2),
    teamRing: new THREE.RingGeometry(0.43, 0.53, 32).rotateX(-Math.PI / 2),
  };
  private poleMat = new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.7 });

  /** The bases of a flag round (undefined: none), and a ring of its team's colour under each tank. */
  setCtf(bases: [number, number][] | undefined, teamOf?: (id: number) => number | undefined) {
    if (this.ctf) {
      this.scene.remove(this.ctf.group);
      for (const r of this.ctf.rings) r.parent?.remove(r);
      for (const f of this.ctf.flags) f.cloth.geometry.dispose();
      for (const m of this.ctf.mats) m.dispose();
      this.ctf = undefined;
    }
    if (!bases) return;
    const group = new THREE.Group();
    const mats: THREE.Material[] = [];
    const flags = bases.slice(0, 2).map(([x, y], i): FlagView => {
      const color = TEAM_COLORS[i];
      const padMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.2, depthWrite: false });
      const rimMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false });
      const clothMat = new THREE.MeshStandardMaterial({ color, roughness: 0.75, side: THREE.DoubleSide, emissive: color, emissiveIntensity: 0.18 });
      const haloMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false });
      mats.push(padMat, rimMat, clothMat, haloMat);
      const pad = new THREE.Mesh(this.flagGeo.pad, padMat);
      pad.position.set(x, 0.018, y);
      const rim = new THREE.Mesh(this.flagGeo.rim, rimMat);
      rim.position.set(x, 0.02, y);
      const root = new THREE.Group();
      const foot = new THREE.Mesh(this.flagGeo.foot, this.poleMat);
      foot.position.y = 0.04;
      const pole = new THREE.Mesh(this.flagGeo.pole, this.poleMat);
      pole.position.y = 0.65;
      const knob = new THREE.Mesh(this.flagGeo.knob, goldMat);
      knob.position.y = 1.32;
      const clothGeo = new THREE.PlaneGeometry(0.62, 0.4, 10, 2);
      clothGeo.translate(0.31 + 0.03, 1.08, 0);
      const cloth = new THREE.Mesh(clothGeo, clothMat);
      pole.castShadow = cloth.castShadow = true;
      root.add(foot, pole, knob, cloth);
      root.position.set(x, 0, y);
      const halo = new THREE.Mesh(this.flagGeo.halo, haloMat);
      halo.position.y = 0.03;
      root.add(halo);
      group.add(pad, rim, root);
      return { root, cloth, base: Float32Array.from(clothGeo.attributes.position.array as ArrayLike<number>), halo, rim, foot, ang: i === 0 ? 0 : Math.PI, px: x, py: y, carried: false, phase: i * 2.1 };
    });
    const rings: THREE.Mesh[] = [];
    if (teamOf) {
      const ringMats = TEAM_COLORS.map((c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, depthWrite: false }));
      mats.push(...ringMats);
      for (const [id, v] of this.tanks) {
        const team = teamOf(id);
        if (team !== 1 && team !== 2) continue;
        const r = new THREE.Mesh(this.flagGeo.teamRing, ringMats[team - 1]);
        r.position.y = 0.026;
        v.root.add(r);
        rings.push(r);
      }
    }
    this.scene.add(group);
    this.ctf = { group, flags, rings, mats };
  }

  /** Place the flags: at home, on the back of their carrier (as drawn this frame), or dropped where it fell. */
  syncFlags(list: RFlag[]) {
    if (!this.ctf) return;
    this.ctf.flags.forEach((v, i) => {
      const f = list.find((o) => o.team === i + 1);
      v.root.visible = !!f;
      if (!f) return;
      let x = f.x, y = f.y;
      v.carried = false;
      if (f.state === 1) {
        const t = this.tanks.get(f.carrier);
        if (t && t.root.visible) {
          const back = -t.hull.rotation.y + Math.PI;
          x = t.root.position.x + Math.cos(back) * 0.2 * t.scale;
          y = t.root.position.z + Math.sin(back) * 0.2 * t.scale;
          v.carried = true;
        } else v.root.visible = false; // a carrier out of sight (an invisible tank, at night under a tunnel): its flag hides too
      }
      v.root.position.set(x, v.carried ? 0.32 : 0, y);
      v.root.scale.setScalar(v.carried ? 0.72 : 1);
      v.foot.visible = !v.carried;
      const halo = v.halo.material as THREE.MeshBasicMaterial;
      if (f.state === 2) {
        // dropped: a ring that blinks faster as it is about to fly home
        const u = Math.max(0, Math.min(1, f.left / CTF_RETURN));
        halo.opacity = 0.35 + 0.45 * (Math.sin(this.time * (6 + (1 - u) * 14)) > 0 ? 1 : 0.2);
        v.halo.scale.setScalar(0.7 + u * 0.6);
      } else halo.opacity = 0;
      // the base rim glows while its flag is at home
      (v.rim.material as THREE.MeshBasicMaterial).opacity = f.state === 0 ? 0.8 : 0.25 + 0.2 * Math.sin(this.time * 5);
    });
  }

  private animateFlags(dt: number) {
    if (!this.ctf) return;
    for (const v of this.ctf.flags) {
      // the cloth trails behind a moving flag, and drifts in the breeze otherwise
      const dx = v.root.position.x - v.px, dy = v.root.position.z - v.py;
      v.px = v.root.position.x; v.py = v.root.position.z;
      const moving = Math.hypot(dx, dy) > 0.004 && Math.hypot(dx, dy) < 0.5;
      const want = moving ? Math.atan2(dy, -dx) : v.ang + Math.sin(this.time * 0.7 + v.phase) * 0.004;
      let d = want - v.ang;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      v.ang += d * Math.min(1, dt * (moving ? 6 : 1));
      v.root.rotation.y = v.ang;
      const pos = v.cloth.geometry.attributes.position as THREE.BufferAttribute;
      const a = pos.array as Float32Array;
      const speed = moving ? 13 : 6;
      for (let k = 0; k < a.length; k += 3) {
        const u = (v.base[k] - 0.03) / 0.62; // 0 at the pole, 1 at the tip
        a[k + 2] = Math.sin(this.time * speed - u * 5 + v.phase) * 0.07 * u;
        a[k + 1] = v.base[k + 1] - u * u * 0.04;
      }
      pos.needsUpdate = true;
      v.cloth.geometry.computeVertexNormals();
    }
  }

  /** JPEG of the current frame (the drawing buffer is only valid right after a render). */
  capture(): string {
    this.renderer.render(this.scene, this.camera);
    return this.canvas.toDataURL('image/jpeg', 0.9);
  }

  glInfo() {
    const gl = this.renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      vendor: ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR),
      webgl2: this.renderer.capabilities.isWebGL2,
      pixelRatio: this.renderer.getPixelRatio(),
    };
  }

  /** Ground point (arena coords) under a screen position, on the turret-height plane. */
  screenToArena(clientX: number, clientY: number): { x: number; y: number } | null {
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const p = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.aimPlane, p)) return null;
    return { x: p.x, y: p.z };
  }

  arenaToScreen(x: number, y: number, h = 1): { x: number; y: number } {
    const v = new THREE.Vector3(x, h, y).project(this.camera);
    const r = this.canvas.getBoundingClientRect();
    return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
  }

  /** A Pilleur snatches a crate: its sack gulps and grows a little fatter. */
  steal(id: number) {
    const sk = this.tanks.get(id)?.sack;
    if (!sk) return;
    sk.userData.gulp = 1;
    sk.userData.loot = ((sk.userData.loot as number | undefined) ?? 0) + 1;
  }

  tankKind(id: number) {
    return this.tanks.get(id)?.info.kind;
  }

  tankColor(id: number) {
    const v = this.tanks.get(id);
    if (!v) return 0xffffff;
    return v.info.kind === 'player' ? v.info.color : enemyColor(v.info.kind);
  }
}
