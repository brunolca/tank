import { GIFT_PAPER, GIFT_SHOUTS, festive, newYear } from '../shared/cadeau';
import { type TankKind, ROD_SHOCK, isLamp, isMirror, isSolidTank as isSolidTankTile, BULLET_SPEED, GATE_COLORS, gateUp, isDrawbridge, isSnowman, reverseBelts, isSolidBullet, MORTAR_MAX, MORTAR_MIN, MORTAR_WARN, EMOTES, EMOTE_GAP, EMOTE_TIME, SEED_BLINK, BONUS_INFO, BONUS_KINDS, ICE, SAND, SNOW, PACKED, QUICK, KO_QUICK, isBossKind, CHECKPOINT_EVERY, DT, ENEMY_COLORS, enemyColor, specOf, FLAG_ALERT, FLAG_CHARGING, FLAG_FROZEN, SHELL_HEAVY, SHELL_GHOST, PLAYER_COLORS, SPECS, TANK_R, TICK_RATE, TURBO_MULT, Tile, W, H, WEAPONS, WEAPON_INFO, isPortal, isTunnel, isWeapon, playerSpec, tankRadius, type BonusKind, type TankSpec, type Weapon } from '../shared/constants';
import { DOMINO_DIRS } from '../shared/domino';
import { ATELIER_LIVES, ATELIER_SAMPLE, atelierKinds, atelierLevel, decodeAtelier, encodeAtelier } from '../shared/atelier';
import { applyTwist, DAILY_STAGES, DAILY_TWISTS, dailyLevel, dailyTwist, dayLabel, dayNumber, formatTicks, TWIST_INFO, type DailyTwist } from '../shared/daily';
import { EXTRA_LEVELS, LEVELS, getMission, nearestFree, versusArena, type ParsedLevel } from '../shared/levels';
import { CTF_RESPAWN, CTF_ROUND, CTF_TARGET, TEAM_COLORS, TEAM_NAMES, TEAM_TANK_COLORS, ctfArena, ctfTeam, newFlags, type NetFlag } from '../shared/drapeau';
import { GOLD_COLOR, HUNT_GOLD, HUNT_GOLD_AT, HUNT_HURRY, HUNT_RESPAWN, HUNT_ROUND, HUNT_TARGET, huntArena, newHunt, HUNT_CRATES } from '../shared/caisses';
import { TOP_SPEED, type Top } from '../shared/toupie';
import { LAUNCH_PINK, LAUNCH_OWN, TOP_TIRED } from '../shared/lanceur';
import { CROWN_COLOR, CROWN_HOLD, CROWN_HURRY, CROWN_RESPAWN, CROWN_RETURN, CROWN_ROUND, CROWN_TARGET, crownArena, newCrown } from '../shared/couronne';
import { BALLOON_COLOR, BALLOON_DEFLATE, BALLOON_GRACE, BALLOON_LIFE, BALLOON_MAX, BALLOON_START, BALLOON_SUDDEN, BALLOON_TARGET, newBalloons } from '../shared/baudruche';
import { PUZZLE_CALM, PUZZLE_COLOR, PUZZLE_STYLE_TXT, PUZZLE_TARGET, newPuzzle, pieceAt, pieceCells, pieceRect, piecesLeft, puzzleArena, puzzleStyle } from '../shared/puzzle';
import { RALLY_COLOR, RALLY_HURRY, RALLY_LAPS, RALLY_RESPAWN, RALLY_ROUND, RALLY_TARGET, RALLY_TOTAL, decodeRally, nearestGate, newRally, rallyArena, rallyLap, rallyLeader, rallyNext } from '../shared/rallye';
import { BILLARD_HURRY, BILLARD_RESPAWN, BILLARD_ROUND, BILLARD_TARGET, BILLARD_BLACK, billardArena, billardLeader, decodeBillard, newBillard } from '../shared/billard';
import { CURL_HURRY, CURL_RESPAWN, CURL_RING_PTS, CURL_ROUND, CURL_STONES, CURL_TALLY, CURL_TARGET, curlArena, housePoints, newCurling } from '../shared/curling';
import { FLIP_COLOR, FLIP_HURRY, FLIP_JACKPOT, FLIP_KILL, FLIP_RESPAWN, FLIP_ROUND, FLIP_TARGET, decodeFlip, flipArena, flipFmt, flipLeader, newFlip } from '../shared/flipper';
import { PAINT_HURRY, PAINT_RESPAWN, PAINT_ROUND, PAINT_TARGET, decodePaint, newPaint, paintArena, paintCounts, paintLeader, paintPct, paintable } from '../shared/peinture';
import { PETARD_COLOR, PETARD_SPEED, PETARD_TARGET, PETARD_WARN, newPetard, petardArena } from '../shared/petard';
import { HIDE_COLOR, HIDE_COUNT, HIDE_HURRY, HIDE_SAFE, HIDE_SEEK, HIDE_TARGET, HIDE_FOUND, HIDE_SPOTTED, HIDE_START, HIDE_SAFE_EV, HIDE_ALL, HIDE_TICK, HIDE_DOUSED, decodeHide, hideArena, hidePoints, newHide, type HideView } from '../shared/cachecache';
import { CHAIR_COLOR, CHAIR_KNOCKED, CHAIR_LEFT, CHAIR_NOBODY, CHAIR_OUT, CHAIR_PLAY, CHAIR_SAT, CHAIR_STOP, CHAIR_STOPPED, CHAIR_TARGET, chairArena, decodeChairs, newChairs } from '../shared/chaises';
import { CRACKER_COLOR } from '../shared/artificier';
import { FLOAT_COLOR, NET_COLOR, NET_SPEED, NET_TIME, SHELL_NET } from '../shared/peche';
import { BOWL_SPEED, PIN_RED, SHELL_BOWL } from '../shared/quille';
import { SHELL_YOYO, YOYO_REACH, YOYO_RED, YOYO_SPEED } from '../shared/yoyo';
import { BOOM_MAX, BOOM_TIP, SHELL_BOOM } from '../shared/boomerang';
import { LOB_GUN, OBUS_MAX, OBUS_MIN, OBUS_REACH, obusSpot } from '../shared/obusier';
import { MARBLE_REACH, SHELL_MARBLE } from '../shared/tromblon';
import { BUBBLE_TRAP, SHELL_BUBBLE } from '../shared/bulles';
import { PLANE_NEAR, SHELL_PLANE } from '../shared/avion';
import { SHELL_BALL } from '../shared/balle';
import { LEAP_SHIFT, SHELL_LEAP } from '../shared/tremplin';
/** « Les tremplins » (iteration 125): the length of the leap a shell is in the middle of (from its flags), or undefined on the ground. */
const leapOf = (f: number) => (f & SHELL_LEAP ? ((f >> LEAP_SHIFT) & 31) / 4 : undefined);
const TURTLE_HIDE_WORDS = ['Toc !', 'Rentrée !', 'À l’abri !']; // « La Tortue » (iteration 130)
const TURTLE_FLIP_WORDS = ['Sur le dos !', 'Cul par-dessus tête !', 'Les pattes en l’air !'];
import { TURTLE_RIM, TURTLE_SKIN } from '../shared/tortue';
import { GT_BELL, GT_EGG, GT_SLIT } from '../shared/grandetortue';
const GT_LAY_WORDS = ['Ponte !', 'Un œuf, deux œufs…', 'Attention, œufs frais !']; // « La Grande Tortue » (iteration 131)
const GT_HIT_WORDS = ['Aïe, dans le dos !', 'Pas par-derrière !', 'Ouille !'];
const PRISM_SHOUTS = ['Arc-en-ciel !', 'Et de trois !', 'Éclats !']; // « Le Prisme » (iteration 126)
const RAMP_SHOUTS = ['Hop !', 'Youpi !', 'Saute-mouton !', 'Et hop !'];
import { FOLD_CUT, FOLD_LAUNCH, FOLD_LIFE, FOLD_ORANGE, FOLD_START, SHELL_FOLD } from '../shared/plieur';
import { PRISM_RAYS, prismOf } from '../shared/prisme';
import { JUG_BALLS, JUG_CAUGHT, JUG_DROP, JUG_ORBIT, JUG_SPIN, JUG_THROW, JUG_TOSSED, SHELL_JUGGLE, jugOf } from '../shared/jongleur';
const JUG_SHOUTS = ['Hop !', 'Et hop !', 'Attrape !', 'À toi !']; // « Le Jongleur » (iteration 128)
import { ROO_RED } from '../shared/kangourou';
import { SCARAB_OCHRE } from '../shared/scarabee';
import { SKATE_PINK } from '../shared/patineuse';
import { HOG_SPINE, HOG_TIP } from '../shared/herisson';
import { BH_SCARF } from '../shared/bonhomme';
import { JESTER_GOLD, JESTER_RED } from '../shared/farceur';
import { BUGLE_RALLY, BUGLER_BRASS, BUGLER_RED } from '../shared/clairon';
import { GLAZIER_GLASS, GLAZIER_SALMON, PANE_BROKEN, PANE_OLD, PANE_SET } from '../shared/vitrier';
import { PHOTO_CUT, PHOTO_FLASH, PHOTO_POSE, PHOTO_BELLOWS, PHOTO_BRASS, inFlash } from '../shared/photographe';
import { PARROT_ECHO, PARROT_EAR, PARROT_GREEN, PARROT_HEARD, PARROT_YELLOW } from '../shared/perroquet';
import { BLOWER_LEATHER, BLOWER_SKY, BLOW_PUSH, BLOW_TIME, FLAG_BLOW, blowVel } from '../shared/souffleur';
import { PIN_PINK, SHELL_CANDY } from '../shared/pinata';
import { GP_PINK } from '../shared/grandepinata';
import { GB_CARROT, GB_SCARF, SHELL_SNOW } from '../shared/grandbonhomme';
import { SL_GOLD, SL_RED } from '../shared/traineau';
import { CK_BIRD, CK_GOLD } from '../shared/coucou';
import { BEAVER_REACH, BEAVER_TOOTH } from '../shared/castor';
import { SHEAR_HANDLE, SHEAR_REACH, SHEAR_TIME } from '../shared/jardinier';
import { PLOW_BEACON } from '../shared/chasse';
import { RESCUE_COLOR } from '../shared/releve';
import { FORT_COLOR, FORT_MEND, PLANK_BLINK, PLANKS_PER_TURRET, SIEGE_BEST_KEY, SIEGE_REPAIR, SIEGE_RESPAWN, fortMaxHp, isSiegeBossWave, isSiegeNight, settleWorks, siegeLevel, siegeWave, turretSites } from '../shared/siege';
import { BALL_CRATES, BALL_HURRY, BALL_RESPAWN, BALL_ROUND, BALL_TARGET, ballArena, goalOf, newBall } from '../shared/ballon';
import { BROLLY_SHOUTS } from '../shared/parapluie';
import { MAX_RIVALS, RIVAL_LEVELS, RIVAL_NAMES, isRivalId, makeRival, rivalLevel, rivalMode } from '../shared/rivals';
import META from '../shared/meta.json';
import { angDiff, beltStep, bulletBlocked, castRicochet, floorSpeed, moveCircle, segCircle } from '../shared/physics';
import { BOSS_NAMES, RUSH_DUO_HP, RUSH_LIVES, RUSH_STAGES, rushLevel, rushOrder, rushDuo, weekLabel, weekNumber } from '../shared/rush';
import type { BossKind } from '../shared/levels';
import type { AtelierMap, BoardDay, ClientMsg, DailyState, RushState, GameEvent, Input, Mode, NetBonus, NetBullet, NetMine, NetTank, Phase, PlayerInfo, Results, ServerMsg, TankInfo } from '../shared/protocol';
import { Game, driveStep, slideDrive, type Tank } from '../shared/sim';
import { CREAK_AT, ICE_CREAKING } from '../shared/craque';
import { BRANCHES, TRAINING_SECONDS, XP_PER_GALON, canBuy, cleanRanks, canBuyAny, freeGalons, trainSpec, type Progress, type Ranks } from '../shared/skills';
import { renderTree } from './skills';
import { COUNCIL_SECONDS, TAUPE_MIN_PLAYERS, TAUPE_STAGES, VERDICT_SECONDS, taupeLevel, type CouncilState } from '../shared/taupe';
import { initAudio, isMusicOn, setMusicCharge, setMusicChairs, setMusicFestive, setMusicIntensity, setRain, setVolume, setWind, sfx, startMusic, toggleMusic, volumes, windGust } from './audio';
import { gustAt, windAngle, windWords } from '../shared/wind';
import { SQUALL_WARN, squallIn, whiteoutAt } from '../shared/blizzard';
import { SAND_WARN, sandIn } from '../shared/fog';
import { setupFeedback, type Region } from './feedback';
import { Controls } from './input';
import { EMOTE_ICONS, hydrateIcons, icon } from './icons';
import { Reticle, plainEnemies, renderEnemyTokens, renderTeam, type EnemyToken, type Mate } from './hud';
import { Workshop, cellImage, drawMap } from './atelier';
import { Renderer, type RBalloon, type RBonus, type RBullet, type RFlag, type RLob, type RMine, type RTank } from './render';
import { Film, REPLAYED, koCaption, type Reel } from './replay';
import { padNav } from './padnav';
import { hideBrief, hideSheet, playSheet, saveStars, sheetLength, sheetWaiting, showBrief, showSheet, starRecord, starTotal, type SheetView } from './bilan';
import { TallyCount, cleanTally, parSeconds, shotBudget, starCount, type Tally } from '../shared/bilan';

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector(sel) as T;

// ring buffers for the feedback context
const errorLog: { t: number; msg: string }[] = [];
const logError = (msg: string) => { errorLog.push({ t: Math.round(performance.now()), msg: msg.slice(0, 400) }); if (errorLog.length > 20) errorLog.shift(); };
addEventListener('error', (e) => logError(`${e.message} @ ${e.filename}:${e.lineno}`));
addEventListener('unhandledrejection', (e) => logError(`rejection: ${String(e.reason)}`));
const origError = console.error.bind(console);
console.error = (...a: unknown[]) => { logError(a.map(String).join(' ')); origError(...a); };
const eventLog: unknown[][] = [];
let fps = 60;

const canvas = $<HTMLCanvasElement>('#game');
const renderer = new Renderer(canvas);
renderer.onFogHorn = () => { if (screen === 'game') sfx.foghorn(); }; // a foghorn far away, on foggy tables (iteration 26)
renderer.onBeamSpot = () => { if (screen === 'game') sfx.beamSpot(); }; // « Le phare » (iteration 73): the beam sweeps over your tank
// « La veillée » (iteration 113): the holidays dress the table up (?fetes=1 or ?fetes=0 forces it either way)
{
  const f = new URLSearchParams(location.search).get('fetes');
  const on = f === null ? festive() : f !== '0';
  renderer.setFestive(on);
  setMusicFestive(on);
  // « Le Coucou » (iteration 124): fireworks over the table on New Year's Eve and New Year's Day (?nouvelan=1 or 0 forces it)
  const ny = new URLSearchParams(location.search).get('nouvelan');
  renderer.setNewYear(ny === null ? newYear() : ny !== '0');
}
const controls = new Controls(canvas, (x, y) => renderer.screenToArena(x, y), $('#mine-btn'));
hydrateIcons(); // « Les finitions » (iteration 46): the SVG icons of the page

// ------------------------------------------------------------------ profile

const FUN_NAMES = ['Obus', 'Chenille', 'Blindé', 'Canon', 'Tourelle', 'Ricochet', 'Panzer', 'Mortier', 'Bazooka', 'Sherman'];
const pid = localStorage.getItem('tanks.pid') ?? crypto.randomUUID();
localStorage.setItem('tanks.pid', pid);
let myName = localStorage.getItem('tanks.name') ?? `${FUN_NAMES[Math.floor(Math.random() * FUN_NAMES.length)]}${Math.floor(Math.random() * 90 + 10)}`;
let myColor = Number(localStorage.getItem('tanks.color') ?? PLAYER_COLORS[0]);
if (!PLAYER_COLORS.includes(myColor)) myColor = PLAYER_COLORS[0];
const storedWeapon = localStorage.getItem('tanks.weapon');
let myWeapon: Weapon = isWeapon(storedWeapon) ? storedWeapon : 'canon';
/** Furthest coop mission reached on this browser: unlocks the campaign checkpoints. */
let bestMission = Math.max(1, Number(localStorage.getItem('tanks.best')) || 1);

const hex = (c: number) => '#' + c.toString(16).padStart(6, '0');
/** The coop campaign and the daily challenge share their rules (lives, enemies, results). */
const coopLike = (m: Mode) => m !== 'cachecache' && m !== 'chaises' && m !== 'versus' && m !== 'billard' && m !== 'curling' && m !== 'baudruche' && m !== 'puzzle' && m !== 'rallye' && m !== 'drapeau' && m !== 'caisses' && m !== 'couronne' && m !== 'ballon' && m !== 'petard' && m !== 'peinture' && m !== 'flipper';
/** Free-for-all modes that need at least two tanks (rivals count). */
const needsTwo = (m: Mode) => m === 'cachecache' || m === 'chaises' || m === 'versus' || m === 'billard' || m === 'curling' || m === 'baudruche' || m === 'puzzle' || m === 'rallye' || m === 'drapeau' || m === 'caisses' || m === 'couronne' || m === 'ballon' || m === 'petard' || m === 'peinture' || m === 'flipper';
/** Modes played Bleus against Rouges: « Drapeaux » (iteration 24) and « Le ballon » (iteration 55). */
const teamPlay = (m: Mode) => m === 'drapeau' || m === 'ballon';

function renderProfile(el: HTMLElement) {
  el.innerHTML = `
    <label class="field"><span>Pseudo</span><input maxlength="16" value="${escapeHtml(myName)}" /></label>
    <div class="swatches">${PLAYER_COLORS.map((c) => `<button class="swatch ${c === myColor ? 'on' : ''}" data-c="${c}" style="--c:${hex(c)}" aria-label="couleur"></button>`).join('')}</div>`;
  const input = el.querySelector('input')!;
  input.addEventListener('change', () => {
    myName = input.value.trim().slice(0, 16) || myName;
    localStorage.setItem('tanks.name', myName);
    sendHello();
  });
  el.querySelectorAll<HTMLButtonElement>('.swatch').forEach((b) =>
    b.addEventListener('click', () => {
      myColor = Number(b.dataset.c);
      localStorage.setItem('tanks.color', String(myColor));
      document.querySelectorAll('.profile').forEach((p) => renderProfile(p as HTMLElement));
      sendHello();
      sfx.click();
    }),
  );
}
document.querySelectorAll('.profile').forEach((p) => renderProfile(p as HTMLElement));

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

// ------------------------------------------------------------------ screens

type Screen = 'home' | 'lobby' | 'game' | 'results' | 'atelier';
let screen: Screen = 'home';
function show(s: Screen) {
  if (s === 'home' && screen !== 'home') void loadDaily();
  screen = s;
  $('#home').hidden = s !== 'home';
  $('#lobby').hidden = s !== 'lobby';
  $('#results').hidden = s !== 'results';
  $('#atelier').hidden = s !== 'atelier';
  $('#hud').hidden = s !== 'game';
  document.body.dataset.screen = s;
  if (s !== 'game') { hideBrief(false); hideSheet(); controls.cancelWheel(); }
  renderer.camScreen(s === 'game' || s === 'atelier' ? 'play' : 'shelf'); // « Les finitions » (iteration 46): the camera flies between the screens
  if (s !== 'game') { $('#menu').hidden = true; $('#council').hidden = true; council = undefined; setRain(false); setWind(false); }
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;
function toast(msg: string, ms = 2600) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), ms);
}

function banner(kicker: string, title: string, sub = '', cls = '') {
  const b = $('#banner');
  b.querySelector('.b-kicker')!.textContent = kicker;
  b.querySelector('.b-title')!.textContent = title;
  b.querySelector('.b-sub')!.textContent = sub;
  b.className = cls;
  b.hidden = false;
  b.style.animation = 'none';
  void b.offsetWidth;
  b.style.animation = '';
}
const hideBanner = () => ($('#banner').hidden = true);

// ------------------------------------------------------------------ networking

let ws: WebSocket | undefined;
let roomCode = '';
let wantOnline = false;
let reconnectTries = 0;
let everOpened = false;
let lobbyPlayers: PlayerInfo[] = [];
let lobbyMode: Mode = 'coop';
let lobbyFrom = 1; // coop checkpoint picked by the host
let wantMode: Mode | undefined; // « Relever le défi » (or « Lancer la ronde », iteration 28) from the home screen: switch the new room to that mode
let quickPlay = false; // « Jouer » on the home screen (iteration 43): the new room starts the campaign at once, with an AI teammate
let quickStarting = false; // … and the lobby stays hidden until the first level arrives
let wantAtelier: AtelierMap | undefined; // « Jouer en ligne » from the workshop: hand the mission to the new room
let lobbyAtelier: AtelierMap | undefined; // the workshop mission of the room (iteration 14)
let phase: Phase = 'lobby';
let ping = 0;

function send(msg: ClientMsg) {
  if (ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg));
}
function sendHello() {
  send({ t: 'hello', name: myName, color: myColor });
  send({ t: 'arm', w: myWeapon });
}

function connect(code: string) {
  roomCode = code;
  wantOnline = true;
  everOpened = false;
  history.replaceState(null, '', `/r/${code}`);
  openSocket();
}

function openSocket() {
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  const sock = new WebSocket(`${proto}://${location.host}/api/room/${roomCode}/ws?pid=${encodeURIComponent(pid)}&v=${META.iteration}`);
  ws = sock;
  sock.onopen = () => {
    everOpened = true;
    reconnectTries = 0;
    sendHello();
  };
  sock.onmessage = (e) => onMessage(JSON.parse(e.data) as ServerMsg);
  sock.onclose = (e) => {
    if (ws !== sock) return;
    ws = undefined;
    if (!wantOnline) return;
    if (e.code === 4000) { toast('Connexion ouverte dans un autre onglet.'); leaveRoom(); return; }
    reconnectTries++;
    if (!everOpened && reconnectTries > 2) {
      toast('Impossible de rejoindre la salle (pleine ou introuvable).');
      leaveRoom();
      return;
    }
    toast('Connexion perdue… reconnexion');
    setTimeout(() => wantOnline && openSocket(), Math.min(4000, 500 * reconnectTries));
  };
}

function leaveRoom() {
  wantOnline = false;
  quickPlay = quickStarting = false;
  ws?.close();
  ws = undefined;
  online = false;
  roomCode = '';
  history.replaceState(null, '', '/');
  hideBanner();
  show('home');
  startAttract();
}

setInterval(() => send({ t: 'ping', c: performance.now() }), 2000);

// ------------------------------------------------------------------ online game state

interface Snap { A?: number[]; X?: number[]; W?: number[]; K?: number[]; S?: number[]; U?: number[]; V?: number[]; R?: number[]; k: number; a: number; T: Map<number, NetTank>; B: Map<number, NetBullet>; M: NetMine[]; P: NetBonus[]; F: NetFlag[]; L: number[][]; C?: number[]; O?: number[]; Y?: number[]; D: Map<number, number[]>; at: number } // D: « L’Illusionniste » (iteration 58), its mirages by id: [owner, x, y, body, turret]

let online = false;
let tiles: number[] = [];
let belts: number[] = []; // conveyor belts of the current level (iteration 16), empty when it has none
let infos = new Map<number, TankInfo>();
let myTankId = -1;
let snaps: Snap[] = [];
let evq: { k: number; e: GameEvent }[] = [];
let renderTick = 0;
/** Wind of the mission being played (iteration 23): where it mainly blows, undefined on a calm table. */
let levelWind: number | undefined;
let windSoundT = 0;
/** Fog (iteration 26): the seed of the banks of mist of the current level, undefined on a clear table. */
let levelFog: number | undefined;
/** « Le blizzard » (iteration 54): squalls on this table, and the squall last announced (its starting tick). */
let levelBlizzard = false;
let squallSaid = -1;
let sandSaid = -1; // « La tempête de sable » (iteration 93): the tick the last wall of sand was announced for
let latestK = 0;
let pending: Input[] = [];
let seq = 0;
let pred = { x: 0, y: 0, body: 0, vx: 0, vy: 0 }; // vx, vy: the speed we slide at on the ice (iteration 21)
let iceMap = false; // some floor cells of the current level are ice (or a Givré may frost them, iteration 31)
let mapIce = false; // the map itself has ice (the « Glace » label and hint)
/** « La neige » (iteration 42): the snow cells of the current level (deep or packed, as the snapshots say). */
let snowCells: number[] = [];
/** « Le Givré » (iteration 31): frost cells currently laid over the floor layer (they are ICE in `belts` while they last). */
let frostCells: number[] = [];
let offset = { x: 0, y: 0 };
let topsHinted = false; // « Les toupies » (iteration 87): the hint shows when the first tops of a mission come in
let tunnelHinted = false; // the « hidden in the tunnel » hint shows once per mission
let netHinted = false; // « Le Pêcheur » (iteration 74): the « caught in the net » hint shows once per page
let bowlHinted = false; // « Le Quilleur » (iteration 77): the « knocked down by the ball » hint shows once per page
let balloonHinted = false; // « Les baudruches » (iteration 98): the « one more balloon » hint, once per page
let trawlHinted = false; // « Le Chalutier » (iteration 75): the « swept up by the trawl » hint, once per page
let aimAng = 0;
let localFireCd = 0;
let mySpec: TankSpec = SPECS.player; // our tank's sheet with its cannon (prediction of speed, ammo, fire rate)
let enemiesLeft = -1; // coop: enemies left according to the last phase message (0: cease-fire)
let currentMode: Mode = 'coop';
let lives = 3;
let scores: Record<string, number> = {};
let teamScores: [number, number] = [0, 0]; // « Drapeaux » (iteration 24): rounds won by the Bleus and the Rouges
let myTeam = 0; // « Drapeaux »: my team (1 Bleus, 2 Rouges), 0 elsewhere
let ctfBases: [number, number][] | undefined; // « Drapeaux »: the bases of the round
let ctfLeft = CTF_ROUND; // « Drapeaux »: seconds left in the round when the last phase message came
let ctfLeftAt = 0;
/** « La chasse aux caisses » (iteration 37): crates of each tank this round (tank id → crates), from the snapshots. */
let huntGot = new Map<number, number>();
let huntKey = '';
const HUNT_RESPAWN_TXT = String(HUNT_RESPAWN).replace('.', ','); // « 2,5 »
/** « La couronne » (iteration 50): its cushion, and each tank's reign this round in tenths of a second (tank id → tenths), from the snapshots. */
/** « Le pétard » (iteration 61): who carries the lit firecracker (0: nobody), its fuse in tenths (when the snapshot came), the fuse it had, and the handovers of each tank this round. */
let petardHudTxt = '';
/** « Les chaises musicales » (iteration 117): the music and the stools, from the snapshots (when it came, what the HUD says). */
let chairView: ReturnType<typeof decodeChairs>;
/** « Le cache-cache » (iteration 123): the round of hide and seek, from the snapshots (when it came, what the HUD says). */
let hideView: HideView | undefined;
let hideAt = 0, hideKey = '', hideHudTxt = '';
let hideBoardTick = 0; // (the demo: when its scoreboard was last drawn)
let chairAt = 0, chairKey = '', chairHudTxt = '';
let chairBoardTick = 0; // (the demo: when its scoreboard was last drawn)
/** « La peinture » (iteration 67): the paint on the floor (tank id per cell), the cells each colour covers, the floor that takes paint. */
let paintGrid: number[] | undefined;
let paintCnt = new Map<number, number>();
let paintOpen = 1;
let paintKey = '';
const PAINT_RESPAWN_TXT = String(PAINT_RESPAWN).replace('.', ',');
/** « Le flipper » (iteration 72): the points of each tank this round (tank id → points) and the golden bumper, from the snapshots. */
let flipPts = new Map<number, number>();
let flipGold = -1;
let flipKey = '';
const FLIP_RESPAWN_TXT = String(FLIP_RESPAWN).replace('.', ',');
/** « Le billard » (iteration 106): the points of each tank this round (tank id → points), from the snapshots, and whether the baize is out. */
let bilPts = new Map<number, number>();
let bilKey = '';
let billardOn = false;
const BILLARD_RESPAWN_TXT = String(BILLARD_RESPAWN).replace('.', ',');
/** « Le curling » (iteration 109): the stones run on the billiard machinery (same snapshot field), on the ice. */
let curlOn = false;
const CURL_RESPAWN_TXT = String(CURL_RESPAWN).replace('.', ',');
/** « Le rallye » (iteration 82): the four checkpoints of the race, and each racer's progress (tank id → passed, next one), from the snapshots. */
let raceGates: [number, number][] | undefined;
let raceProg = new Map<number, { done: number; next: number }>();
let raceKey = '';
/** « Le puzzle » (iteration 91): the round is played on a jigsaw, the pieces still on the table, the HUD's text. */
let puzzleOn = false;
let puzzleLeft = 0;
let puzzleHudTxt = '';
/** « Les baudruches » (iteration 98): balloons over the tanks this round, and the HUD's text. */
let balloonsOn = false;
let balloonHudTxt = '';
/** The loose balloons of a snapshot field X, flat [id, x, y, tank it escaped from, tenths left…], between two snapshots. */
function netBalloonList(xa: number[] | undefined, xb: number[] | undefined, u: number) {
  const out: RBalloon[] = [];
  if (!xa) return out;
  for (let i = 0; i + 4 < xa.length; i += 5) {
    let x = xa[i + 1], y = xa[i + 2];
    if (xb) for (let j = 0; j + 4 < xb.length; j += 5) if (xb[j] === xa[i]) { x = lerp(x, xb[j + 1], u); y = lerp(y, xb[j + 2], u); break; }
    out.push({ id: xa[i], x, y, color: infos.get(xa[i + 3])?.color ?? BALLOON_COLOR, left: xa[i + 4] / 10 });
  }
  return out;
}
const RALLY_RESPAWN_TXT = String(RALLY_RESPAWN).replace('.', ',');
let petardHolder = 0, petardFuse = 0, petardLen = 0, petardAt = 0, petardKey = '';
let petardPasses = new Map<number, number>();
let crownHome: [number, number] | undefined;
let crownHeld = new Map<number, number>();
let crownHolder = 0;
let crownKey = '';
const CROWN_RESPAWN_TXT = String(CROWN_RESPAWN).replace('.', ',');
/** « Le ballon » (iteration 55): there is a ball on the table this round (it comes with the snapshots). */
let ballOn = false;
const BALL_RESPAWN_TXT = String(BALL_RESPAWN).replace('.', ',');
const INTERP = 3;
let lastTanks: RTank[] = [];
let lastBullets: RBullet[] = [];
let lastMines: RMine[] = [];
let currentMission = 0;
let currentLevelName = '';
let dailyState: DailyState | undefined; // daily challenge in progress (stage, fighting time)
let dailyK = 0; // server tick when dailyState arrived, to run the clock between messages
let rushState: RushState | undefined; // « La ronde des boss » in progress (iteration 28): its clock runs like the daily one
let myRole: boolean | undefined; // mole mode: true when this player is the mole
let council: CouncilState | undefined; // mole mode: the vote in progress
let councilAt = 0; // performance.now() when the council state arrived (its timer runs locally)
let myVote: string | undefined; // our ballot in the council in progress
let prog: Record<string, Progress> = {}; // coop campaign (iteration 19): everyone's experience, galons and skills
let training: string[] = []; // end of a mission: players still choosing their skills
let treeOpen = false; // the skill tree card is on screen
let treeDue = 0; // « Le bilan » (iteration 45): when the skill tree opens, once the sheet has counted (0: not waiting)
let treeAuto = false; // it opened by itself at the end of a mission (and closes with it)
let treeEnd = 0; // performance.now() when the end-of-mission choice runs out
let treeFlash: number | undefined; // branch just bought, for a little pop
let treeDemo: Progress | undefined; // the demo shows a made-up tree

function onMessage(msg: ServerMsg) {
  switch (msg.t) {
    case 'welcome':
      roomCode = msg.room || roomCode;
      $('#room-code').textContent = roomCode;
      // the server is newer (or older) than this tab: ask for a reload instead of playing with mismatched rules
      if (msg.v && msg.v !== META.iteration) toast(`Une nouvelle version de Tanks! est en ligne (itération ${msg.v}) : recharge la page pour en profiter.`, 15000);
      break;
    case 'lobby': {
      lobbyPlayers = msg.players;
      lobbyMode = msg.mode;
      lobbyFrom = msg.from ?? 1;
      phase = msg.phase;
      lobbyAtelier = msg.atelier;
      if (wantMode && msg.players.find((p) => p.id === pid)?.host && msg.phase === 'lobby') {
        if (msg.mode !== wantMode) send({ t: 'mode', mode: wantMode });
        wantMode = undefined;
      }
      if (quickPlay && msg.players.find((p) => p.id === pid)?.host && msg.phase === 'lobby') {
        quickPlay = false;
        quickStarting = true;
        if (msg.mode !== 'coop') send({ t: 'mode', mode: 'coop' });
        if (!msg.players.some((p) => isRivalId(p.id))) send({ t: 'rival', op: 'add' });
        send({ t: 'start' });
        break; // the level follows: no flash of the lobby
      }
      if (wantAtelier && msg.players.find((p) => p.id === pid)?.host && msg.phase === 'lobby') {
        send({ t: 'atelier', ...wantAtelier });
        wantAtelier = undefined;
      }
      renderLobby();
      if (msg.phase === 'lobby' && screen !== 'results' && screen !== 'atelier' && !quickStarting) { online = false; show('lobby'); hideBanner(); startAttract(); }
      break;
    }
    case 'level':
      quickStarting = false;
      startLevel(msg);
      break;
    case 'phase':
      onPhase(msg);
      break;
    case 'snap':
      onSnap(msg);
      break;
    case 'pong':
      ping = Math.round(performance.now() - msg.c);
      $('#hud-ping').textContent = `${ping} ms`;
      break;
    case 'error':
      toast(msg.msg);
      if (quickStarting) { quickStarting = false; show('lobby'); }
      break;
    case 'role':
      myRole = msg.mole;
      renderRole();
      if (currentMission <= 1 && phase !== 'playing') showRoleBanner(msg.mole);
      break;
  }
}

function startLevel(msg: Extract<ServerMsg, { t: 'level' }>) {
  stopAttract();
  stopReel();
  film.clear();
  clearBubbles();
  online = true;
  currentMode = msg.mode;
  if (msg.mode !== 'taupe') myRole = undefined;
  tiles = msg.tiles.slice();
  belts = Array.isArray(msg.belts) && msg.belts.length === W * H ? msg.belts.map((b) => b | 0) : [];
  mapIce = belts.includes(ICE);
  snowCells = belts.flatMap((b, i) => (b === SNOW || b === PACKED ? [i] : []));
  frostCells = [];
  const frosty = msg.tanks.some((t) => t.kind === 'frost'); // its frost turns the table into an ice table, as on the server
  if (frosty && !belts.length) belts = new Array(W * H).fill(0);
  iceMap = mapIce || frosty;
  infos = new Map(msg.tanks.map((t) => [t.id, t]));
  myTankId = msg.tanks.find((t) => t.pid === pid)?.id ?? -1;
  const myInfo = msg.tanks.find((t) => t.id === myTankId);
  mySpec = trainSpec(playerSpec(myInfo?.w ?? 'canon'), myInfo?.sk); // skills of the campaign tree count too (more shells)
  myObus = myInfo?.w === 'obusier'; // « L’Obusier » (iteration 95)
  myTromb = myInfo?.w === 'tromblon'; // « Le Tromblon » (iteration 103)
  myBulles = myInfo?.w === 'bulles'; // « Le Lance-bulles » (iteration 112)
  myAvion = myInfo?.w === 'avion'; // « L’Avion en papier » (iteration 121)
  myBalle = myInfo?.w === 'balle'; // « La Balle magique » (iteration 127)
  myBoom = myInfo?.w === 'boomerang'; // « Le Boomerang » (iteration 89): the cannon of this mission (the lobby's pick may differ until the next one)
  enemiesLeft = -1;
  if (msg.mode === 'coop' && msg.mission > bestMission) {
    bestMission = msg.mission;
    try { localStorage.setItem('tanks.best', String(bestMission)); } catch {}
  }
  snaps = [];
  evq = [];
  pending = [];
  tunnelHinted = false;
  topsHinted = false;
  latestK = renderTick = msg.tick;
  offset = { x: 0, y: 0 };
  lives = msg.lives;
  currentMission = msg.mission;
  currentLevelName = msg.name;
  renderer.setLevel(tiles, msg.tanks, belts, msg.rail);
  renderer.setFrost(undefined);
  if (Array.isArray(msg.cracks)) for (let k = 0; k + 1 < msg.cracks.length; k += 2) { const c = msg.cracks[k] | 0; if (c >= 0 && c < W * H) renderer.iceCrack(c % W, (c / W) | 0, msg.cracks[k + 1] | 0, true); } // « La glace qui craque » (iteration 101): a late arrival sees the cracks
  huntGot = new Map(); huntKey = '';
  if (msg.mode === 'caisses') { ctfLeft = HUNT_ROUND; ctfLeftAt = performance.now(); }
  // « La couronne » (iteration 50): the crown on its cushion
  const ch = msg.mode === 'couronne' && Array.isArray(msg.crown) && msg.crown.length >= 2 ? [Number(msg.crown[0]), Number(msg.crown[1])] : undefined;
  crownHome = ch && ch.every(Number.isFinite) ? [ch[0], ch[1]] : undefined;
  crownHeld = new Map(); crownHolder = 0; crownKey = '';
  renderer.setCrown(crownHome);
  if (msg.mode === 'couronne') { ctfLeft = CROWN_ROUND; ctfLeftAt = performance.now(); }
  petardHolder = petardFuse = petardLen = 0; petardKey = ''; petardHudTxt = ''; petardPasses = new Map();
  renderer.setPetard(msg.mode === 'petard');
  chairView = undefined; chairKey = ''; chairHudTxt = '';
  hideView = undefined; hideKey = ''; hideHudTxt = '';
  renderer.setHide(msg.mode === 'cachecache');
  renderer.setChairs(msg.mode === 'chaises');
  setMusicChairs(msg.mode === 'chaises' ? 1 : 0);
  // « La peinture » (iteration 67): a bare floor, the clock
  paintGrid = msg.mode === 'peinture' ? new Array(W * H).fill(0) : undefined;
  paintCnt = new Map(); paintKey = '';
  paintOpen = Math.max(1, tiles.filter(paintable).length);
  renderer.setPaint(!!paintGrid);
  if (msg.mode === 'peinture') { ctfLeft = PAINT_ROUND; ctfLeftAt = performance.now(); }
  // « Le flipper » (iteration 72): the counters at zero, the golden bumper comes with the first snapshot
  flipPts = new Map(); flipGold = -1; flipKey = '';
  renderer.setGold(-1);
  if (msg.mode === 'flipper') { ctfLeft = FLIP_ROUND; ctfLeftAt = performance.now(); }
  // « Le billard » (iteration 106): the baize, the counters at zero, the balls come with the first snapshot
  curlOn = msg.mode === 'curling'; // « Le curling » (iteration 109): the ice and its house instead of the baize
  billardOn = msg.mode === 'billard' || curlOn;
  bilPts = new Map(); bilKey = '';
  renderer.setBillard(billardOn, tiles, curlOn);
  if (billardOn) { ctfLeft = curlOn ? CURL_ROUND : BILLARD_ROUND; ctfLeftAt = performance.now(); }
  // « Le rallye » (iteration 82): the four arches, everyone at the start line
  const rg = msg.mode === 'rallye' && Array.isArray(msg.gates) && msg.gates.length >= 8 ? msg.gates.map(Number) : undefined;
  raceGates = rg && rg.every(Number.isFinite) ? [0, 1, 2, 3].map((i): [number, number] => [rg[i * 2], rg[i * 2 + 1]]) : undefined;
  raceProg = new Map(); raceKey = '';
  renderer.setRace(raceGates);
  if (raceGates) { ctfLeft = RALLY_ROUND; ctfLeftAt = performance.now(); }
  // « Le puzzle » (iteration 91): the cuts of the jigsaw on the floor, and the count of the pieces still on the table
  puzzleOn = msg.mode === 'puzzle';
  renderer.setPuzzle(puzzleOn);
  // « Les baudruches » (iteration 98): balloons over every player tank, the loose ones from the snapshots
  balloonsOn = msg.mode === 'baudruche';
  renderer.setBalloons(balloonsOn);
  balloonHudTxt = '';
  if (balloonsOn) { ctfLeft = BALLOON_SUDDEN; ctfLeftAt = performance.now(); }
  puzzleLeft = puzzleOn ? piecesLeft(tiles) : 0;
  puzzleHudTxt = '';
  // « Drapeaux » (iteration 24): the two bases, and a ring of the team's colour under each tank
  const bs = msg.mode === 'drapeau' && Array.isArray(msg.bases) && msg.bases.length >= 4 ? msg.bases.map(Number) : undefined;
  ctfBases = bs && bs.every(Number.isFinite) ? [[bs[0], bs[1]], [bs[2], bs[3]]] : undefined;
  myTeam = ctfBases || msg.mode === 'ballon' ? (myInfo?.team ?? 0) : 0;
  renderer.setCtf(ctfBases, (id) => infos.get(id)?.team);
  // « Le ballon » (iteration 55): the ball on the kick-off spot, the goals, the lines of the pitch
  ballOn = msg.mode === 'ballon' && msg.ball === 1;
  renderer.setBall(ballOn, (id) => infos.get(id)?.team);
  if (ballOn) { ctfLeft = BALL_ROUND; ctfLeftAt = performance.now(); }
  renderer.setNight(!!msg.night);
  renderer.setStorm(!!msg.storm);
  levelWind = typeof msg.wind === 'number' && Number.isFinite(msg.wind) ? msg.wind : undefined;
  renderer.setWind(levelWind);
  // the fog (iteration 26): you see through it around you, and around your teammates (in coop, or in your flag team)
  levelFog = typeof msg.fog === 'number' && Number.isFinite(msg.fog) ? msg.fog : undefined;
  let lastSkid = 0;
  renderer.onSkid = (side) => { const now = performance.now(); if (now - lastSkid > 240) { lastSkid = now; sfx.skid(side); } }; // the skates squeak on the ice (iteration 70)
  renderer.fogAlly = coopLike(msg.mode) ? (id) => infos.get(id)?.team !== 99 : teamPlay(msg.mode) ? (id) => !!myTeam && infos.get(id)?.team === myTeam : undefined;
  renderer.setFog(levelFog);
  levelBlizzard = msg.blizzard === 1 && levelWind !== undefined;
  renderer.setBlizzard(levelBlizzard);
  squallSaid = -1; sandSaid = -1;
  show('game');
  setRain(!!msg.storm);
  setWind(levelWind !== undefined);
  $('#hud-wind').hidden = levelWind === undefined;
  setMusicIntensity(0);
  dailyState = msg.daily;
  rushState = msg.mode === 'rush' ? msg.rush : undefined;
  dailyK = msg.tick;
  $('#hud-mission').innerHTML = msg.daily
    ? `<b>Défi · étape ${msg.daily.stage}/${msg.daily.stages}</b><span>${escapeHtml(msg.name)}</span>`
    : rushState
    ? `<b>Ronde des boss · ${rushState.stage}/${rushState.stages}</b><span>${escapeHtml(msg.name)}</span>`
    : msg.mode === 'taupe'
    ? `<b>La taupe · étape ${msg.mission}/${TAUPE_STAGES}</b><span>${escapeHtml(msg.name)}</span>`
    : msg.mode === 'coop'
    ? `<b>Mission ${msg.mission}</b><span>${escapeHtml(msg.name)}</span>`
    : msg.mode === 'atelier'
    ? `<b>Atelier</b><span>${escapeHtml(msg.name)}</span>`
    : msg.mode === 'siege'
    ? `<b>Vague ${msg.mission}</b><span>Le siège · ${escapeHtml(msg.name)}</span>`
    : msg.mode === 'drapeau'
    ? `<b>Manche ${msg.mission}</b><span>Drapeaux · premier à ${CTF_TARGET}</span>`
    : msg.mode === 'caisses'
    ? `<b>Manche ${msg.mission}</b><span>Chasse aux caisses · premier à ${HUNT_TARGET}</span>`
    : msg.mode === 'couronne'
    ? `<b>Manche ${msg.mission}</b><span>La couronne · premier à ${CROWN_TARGET}</span>`
    : msg.mode === 'ballon'
    ? `<b>Manche ${msg.mission}</b><span>Le ballon · premier à ${BALL_TARGET} buts</span>`
    : msg.mode === 'petard'
    ? `<b>Manche ${msg.mission}</b><span>Le pétard · premier à ${PETARD_TARGET}</span>`
    : msg.mode === 'cachecache'
    ? `<b>Manche ${msg.mission}</b><span>Le cache-cache · premier à ${HIDE_TARGET} points</span>`
    : msg.mode === 'chaises'
    ? `<b>Manche ${msg.mission}</b><span>Les chaises musicales · premier à ${CHAIR_TARGET}</span>`
    : msg.mode === 'peinture'
    ? `<b>Manche ${msg.mission}</b><span>La peinture · premier à ${PAINT_TARGET}</span>`
    : msg.mode === 'flipper'
    ? `<b>Manche ${msg.mission}</b><span>Le flipper · premier à ${FLIP_TARGET}</span>`
    : msg.mode === 'billard'
    ? `<b>Manche ${msg.mission}</b><span>Le billard · premier à ${BILLARD_TARGET}</span>`
    : msg.mode === 'curling'
    ? `<b>Manche ${msg.mission}</b><span>Le curling · premier à ${CURL_TARGET}</span>`
    : msg.mode === 'rallye'
    ? `<b>Manche ${msg.mission}</b><span>Le rallye · premier à ${RALLY_TARGET}</span>`
    : msg.mode === 'puzzle'
    ? `<b>Manche ${msg.mission}</b><span>Le puzzle · premier à ${PUZZLE_TARGET}</span>`
    : msg.mode === 'baudruche'
    ? `<b>Manche ${msg.mission}</b><span>Les baudruches · premier à ${BALLOON_TARGET}</span>`
    : `<b>Manche ${msg.mission}</b><span>Versus · premier à 5</span>`;
  $('#hud').dataset.mode = msg.mode;
  const enemies = msg.tanks.filter((t) => t.team === 99);
  const wx = `${msg.night ? ' · Nuit' : ''}${msg.storm ? ' · Orage' : ''}${mapIce ? ' · Glace' : ''}${belts.includes(QUICK) ? ' · Sables mouvants' : belts.includes(SAND) ? ' · Sable' : ''}${snowCells.length ? ' · Neige' : ''}${levelWind !== undefined && levelFog !== undefined ? ' · Tempête de sable' : `${levelWind !== undefined ? ' · Vent' : ''}${levelFog !== undefined ? ' · Brouillard' : ''}`}${levelBlizzard ? ' · Blizzard' : ''}`;
  const wxCls = `${msg.night ? ' night' : ''}${msg.storm ? ' storm' : ''}${mapIce ? ' ice' : ''}${levelWind !== undefined ? ' wind' : ''}${levelFog !== undefined ? ' fog' : ''}${levelWind !== undefined && levelFog !== undefined ? ' sandstorm' : ''}${levelBlizzard ? ' blizzard' : ''}`;
  bossFight = enemies.some((e) => isBossKind(e.kind));
  const drillFight = enemies.some((e) => e.kind === 'drill');
  const thunderFight = enemies.some((e) => e.kind === 'thunder');
  const sowerFight = enemies.some((e) => e.kind === 'sower');
  const bombardFight = enemies.some((e) => e.kind === 'bombard');
  const trainFight = enemies.some((e) => e.kind === 'train');
  const magusFight = enemies.some((e) => e.kind === 'magus');
  const millFight = enemies.some((e) => e.kind === 'windmill');
  const trawlFight = enemies.some((e) => e.kind === 'trawler');
  const plowFight = enemies.some((e) => e.kind === 'plow');
  const spinFight = enemies.some((e) => e.kind === 'spinner');
  const gpFight = enemies.some((e) => e.kind === 'bigpinata'); // « La Grande Piñata » (iteration 102)
  const gbFight = enemies.some((e) => e.kind === 'bigsnowman'); // « Le Grand Bonhomme » (iteration 107)
  const slFight = enemies.some((e) => e.kind === 'sleigh'); // « Le Traîneau » (iteration 115)
  const ckFight = enemies.some((e) => e.kind === 'cuckoo'); // « Le Coucou » (iteration 124)
  const gtFight = enemies.some((e) => e.kind === 'bigturtle'); // « La Grande Tortue » (iteration 131)
  if (online && coopLike(msg.mode)) meetEnemies(enemies.map((e) => e.kind));
  if (coopLike(msg.mode)) {
    // « Le bilan » (iteration 45): a full-screen briefing, as in the original, instead of the banner
    const rushSt = rushState?.stage ?? msg.mission;
    const b: { kicker: string; big: string; sub: string; cls: string } = msg.daily
      ? { kicker: 'Défi du jour · étape', big: `${msg.daily.stage}/${msg.daily.stages}`, sub: TWIST_INFO[msg.daily.twist]?.label ?? '', cls: 'daily' }
      : msg.mode === 'rush'
      ? (rushSt >= RUSH_STAGES ? { kicker: 'Ronde des boss · le bouquet final', big: `${rushSt}/${RUSH_STAGES}`, sub: 'Deux boss à la fois : sépare-les, et garde un œil sur chacun !', cls: 'boss rush' }
        : { kicker: 'Ronde des boss · boss', big: `${rushSt}/${RUSH_STAGES}`, sub: bossTip(thunderFight, sowerFight, drillFight, bombardFight, trainFight, magusFight, millFight, trawlFight, plowFight, spinFight, gpFight, gbFight, slFight, ckFight, gtFight), cls: 'boss rush' })
      : msg.mode === 'taupe' ? { kicker: 'La taupe · étape', big: `${msg.mission}/${TAUPE_STAGES}`, sub: '', cls: 'mole' }
      : msg.mode === 'atelier' ? { kicker: 'Atelier · mission maison', big: '', sub: `${ATELIER_LIVES} vies pour en venir à bout`, cls: 'atelier' }
      : msg.mode === 'siege' ? { kicker: bossFight ? 'Le siège · vague du boss' : 'Le siège · vague', big: String(msg.mission), sub: bossFight ? `Un boss mène l’assaut ! ${bossTip(thunderFight, sowerFight, drillFight, bombardFight, trainFight, magusFight, millFight, trawlFight, plowFight, spinFight, gpFight, gbFight, slFight, ckFight, gtFight)}` : siegeFortLine(msg.tanks, msg.fort), cls: `siege${bossFight ? ' boss' : ''}` }
      : bossFight ? { kicker: 'Mission · Boss', big: String(msg.mission), sub: bossTip(thunderFight, sowerFight, drillFight, bombardFight, trainFight, magusFight, millFight, trawlFight, plowFight, spinFight, gpFight, gbFight, slFight, ckFight, gtFight), cls: 'boss' }
      : { kicker: 'Mission', big: String(msg.mission), sub: '', cls: '' };
    hideBanner();
    hideSheet();
    showBrief({ ...b, name: msg.name, wx: weatherWords(!!msg.night, !!msg.storm), kinds: kindCounts(enemies.map((e) => e.kind)), total: enemies.length,
      record: msg.mode === 'coop' ? starRecord(msg.mission) : undefined, cls: `${b.cls}${wxCls}` }, briefArt, kindLabel);
  } else if (msg.mode === 'drapeau') {
    banner(`Drapeaux · manche ${msg.mission}${wx}`, msg.name,
      `${myTeam ? `Tu joues chez les ${TEAM_NAMES[myTeam - 1]} (${myTeam === 1 ? 'à gauche' : 'à droite'}) : ` : ''}rapporte le drapeau adverse à ta base !`, `intro ctf team${myTeam}${wxCls}`);
  } else if (msg.mode === 'ballon') {
    banner(`Le ballon · manche ${msg.mission}${wx}`, msg.name,
      `${myTeam ? `Tu joues chez les ${TEAM_NAMES[myTeam - 1]} : marque dans le but ${myTeam === 1 ? 'de droite' : 'de gauche'}, ` : 'Marque dans le but adverse, '}à coups d’obus ou de chenilles !`, `intro ctf ball team${myTeam}${wxCls}`);
  } else if (msg.mode === 'caisses') {
    banner(`Chasse aux caisses · manche ${msg.mission}${wx}`, 'Ramasse un max de caisses !',
      `Chaque caisse vaut un point, la caisse dorée en vaut ${HUNT_GOLD}. Touché ? Tu en lâches une.`, `intro hunt${wxCls}`);
  } else if (msg.mode === 'couronne') {
    banner(`La couronne · manche ${msg.mission}${wx}`, 'Prends la couronne et garde-la !',
      `Porte-la ${CROWN_HOLD} secondes en tout pour gagner la manche. Touché ? Elle tombe de ta tête.`, `intro crown${wxCls}`);
  } else if (msg.mode === 'cachecache') {
    banner(`Le cache-cache · manche ${msg.mission}${wx}`, 'Cache-toi dans le noir !',
      `Un tank compte jusqu’à ${HIDE_COUNT}, puis part te chercher à la lanterne. Pris dans sa lumière ? Trouvé : tu cherches avec lui. Les obus ne font que sonner (et éteignent une lanterne). Encore caché au bout de ${HIDE_SEEK} secondes : ${HIDE_SAFE} points !`, `intro hide${wxCls}`);
  } else if (msg.mode === 'chaises') {
    banner(`Les chaises musicales · manche ${msg.mission}${wx}`, 'Quand la musique s’arrête, assieds-toi !',
      `Des chaises surgissent, une de moins que de tanks : roule dessus et restes-y. Qui n’en a pas au bout de ${CHAIR_STOP} secondes est éliminé. Les obus ne font que sonner… et font tomber de sa chaise.`, `intro chairs${wxCls}`);
  } else if (msg.mode === 'petard') {
    banner(`Le pétard · manche ${msg.mission}${wx}`, 'Refile le pétard avant qu’il éclate !',
      'Fonce dans un tank ou touche-le d’un obus pour le lui passer. Les obus ne font que sonner. Le dernier debout gagne.', `intro petard${wxCls}`);
  } else if (msg.mode === 'peinture') {
    banner(`La peinture · manche ${msg.mission}${wx}`, 'Peins la table à ta couleur !',
      `Tes chenilles laissent une traînée, tes ricochets et tes mines éclaboussent. Au bout de ${PAINT_ROUND} secondes, la plus grande surface gagne.`, `intro paint${wxCls}`);
  } else if (msg.mode === 'flipper') {
    banner(`Le flipper · manche ${msg.mission}${wx}`, msg.name.replace(/^Le flipper · /, ''),
      `Chaque champignon touché par tes obus rapporte des points, de plus en plus le long d’un même tir. Le champignon d’or, c’est le jackpot ! Au bout de ${FLIP_ROUND} secondes, le plus gros score gagne.`, `intro flip${wxCls}`);
  } else if (msg.mode === 'billard') {
    banner(`Le billard · manche ${msg.mission}${wx}`, msg.name.replace(/^Le billard · /, ''),
      `Tire dans les billes pour les envoyer dans les six poches : chaque bille empochée rapporte un point à qui l’a touchée en dernier, la noire en vaut ${BILLARD_BLACK}. Table vide ou temps écoulé : le plus gros score gagne.`, `intro flip billard${wxCls}`);
  } else if (msg.mode === 'curling') {
    banner(`Le curling · manche ${msg.mission}${wx}`, msg.name.replace(/^Le curling · /, ''),
      `Tire dans tes ${CURL_STONES} pierres pour les faire glisser jusqu’à la maison, au milieu : un obus les pousse d’environ cinq cases. Toutes les ${CURL_TALLY} secondes, la maison compte : ${CURL_RING_PTS.join(', ')} points selon l’anneau. Chasse les pierres des autres !`, `intro flip curling${wxCls}`);
  } else if (msg.mode === 'rallye') {
    banner(`Le rallye · manche ${msg.mission}${wx}`, 'À vos marques…',
      `Passe les quatre arches dans l’ordre, ${RALLY_LAPS} tours : ton arche de départ est ta ligne d’arrivée. Suis la flèche à ta couleur !`, `intro race${wxCls}`);
  } else if (msg.mode === 'puzzle') {
    banner(`Le puzzle · manche ${msg.mission}${wx}`, 'Ne tombe pas !',
      `Les pièces de la table se détachent une à une, ${PUZZLE_STYLE_TXT[msg.puzzle ?? 0] ?? PUZZLE_STYLE_TXT[0]}. Une pièce qui tremble va tomber : quitte-la ! Le dernier tank debout gagne la manche.`, `intro puzzle${wxCls}`);
  } else if (msg.mode === 'baudruche') {
    banner(`Les baudruches · manche ${msg.mission}${wx}`, 'Garde tes ballons !',
      `Chaque coup coupe une ficelle : le ballon s’envole et flotte un moment au ras de la table. Passe dessous pour l’attacher à ta tourelle (jusqu’à ${BALLOON_MAX}) ! Sans ballon, tu es éliminé : le dernier tank debout gagne la manche.`, `intro balloons${wxCls}`);
  } else {
    banner(`Manche ${msg.mission}${wx}`, 'Versus', 'Le dernier tank debout gagne la manche', `intro${wxCls}`);
  }
  if (myTankId < 0) toast('Partie en cours : tu rejoindras à la prochaine manche.', 4000);
  else if (msg.mode === 'siege' && msg.mission === 1) setTimeout(() => toast('Le siège : les ennemis arrivent par les bords de la table et foncent sur le fort. Chaque obus qui le touche lui coûte un point de vie, et s’il tombe, c’est fini ! Toi, tu reviens près du fort quelques secondes après avoir sauté. Tes obus ne lui font rien.', 6400), 2200);
  else if (gtFight) setTimeout(() => toast('La Grande Tortue : sa carapace renvoie tous les obus qui la frappent de face ou de côté, « Toc ! », droit sur toi ! Seul son dos est à nu, là où un anneau rouge brille au-dessus de sa queue : fais le tour, ou vise par la bande. Et quand elle pond, « Ponte ! », tire sur l’œuf tout frais sous sa queue : l’explosion la retourne sur le dos, et là, tout la touche !', 8000), 2200);
  else if (ckFight) setTimeout(() => toast('Le Coucou : son aiguille avance d’une heure toutes les deux secondes. À trois, six et neuf heures, la petite porte s’ouvre, « Coucou ! », et un éventail d’obus part vers toi. À minuit, les douze coups : une couronne de douze obus dans tous les sens ! Chaque coup que tu lui portes recule son horloge de deux heures : tire sans relâche, et minuit ne sonne jamais.', 6400), 2200);
  else if (slFight) setTimeout(() => toast('Le Traîneau : quand ses grelots sonnent, « Ding ding ding ! », il part faire sa tournée à toute allure et lâche des paquets derrière lui. Ils ressemblent à des cadeaux… mais ce sont des pièges : n’y roule pas, tire dessus de loin ! Un vrai cadeau scintille, un paquet piégé jamais. Tous les trois coups, un vrai cadeau tombe de sa hotte, et quand il tombe, tous ses paquets s’éteignent.', 6400), 2200);
  else if (gbFight) setTimeout(() => toast('Le Grand Bonhomme : quand il lève ses deux bras, « Boules de neige ! », un éventail de boules de neige part droit sur toi. Chaque fois que tu lui enlèves un tiers de ses forces, une boule tombe du haut du bonhomme et roule à travers la table : écarte-toi, tes obus s’y perdent ! Sans sa tête, puis sans son ventre, il file de plus en plus vite.', 5600), 2200);
  else if (gpFight) setTimeout(() => toast('La Grande Piñata : suspendue à sa corde, elle se balance au-dessus de la table et te bouscule au passage. Quand elle tourne sur elle-même, « Ça tourne ! », une couronne de bonbons part dans tous les sens : sors de leur chemin ! Chaque coup en secoue d’autres, tous les trois coups une caisse tombe… et une mine posée sous son passage lui saute dessus.', 5600), 2200);
  else if (spinFight) setTimeout(() => toast('Le Grand Lanceur : quand la grosse toupie de sa tourelle s’emballe, « Zzzziiiiip ! », il lâche toute une gerbe de toupies en éventail. Écarte-toi de son canon ! Ses toupies ne lui font rien… sauf celles que TU lui renvoies : tire sur une toupie pour l’envoyer sur lui, elle lui coûte un point de vie et il voit trente-six chandelles.', 7200), 2200);
  else if (plowFight) setTimeout(() => toast('Le Chasse-neige : quand son moteur gronde, « Vroum ! », son couloir s’allume en orange sur la neige… et il fonce tout droit, sans freiner ! Écarte-toi sur le côté. De face, sa lame renvoie tes obus : vise-le de côté, par-derrière, ou attire-le contre un mur, il en reste sonné. Une mine sur son chemin le blesse aussi.', 7000), 2200);
  else if (trawlFight) setTimeout(() => toast('Le Chalutier : il traîne son grand chalut derrière lui, et quand il passe tout près, le filet te ramasse au passage. Ne reste pas dans son sillage ! Quand sa corne sonne, « Tuuut ! », il lance une gerbe de filets droit devant : écarte-toi, ou déchire-les d’un obus.', 6400), 2200);
  else if (millFight) setTimeout(() => toast('Le Grand Moulin : ses quatre grandes ailes renvoient tes obus, « Tac ! ». Vise entre deux ailes, quand elles passent : seule la tour compte. Quand ses ailes grincent, il lâche un obus du bout de chacune. Et ses sacs de farine, abats-les en plein vol !', 6400), 2200);
  else if (magusFight) setTimeout(() => toast('Le Grand Illusionniste : d’un coup de baguette, il devient quatre. Un seul est vrai ! Chaque fois que tu le touches, il échange sa place avec un mirage : regarde bien où il réapparaît. Ton tank traverse les mirages…', 6000), 2200);
  else if (sowerFight) setTimeout(() => toast('Le Semeur : ses graines mûres l’épargnent, mais une graine touchée par ton obus explose aussitôt… et le blesse s’il est à côté !', 4600), 2200);
  else if (trainFight) setTimeout(() => toast('Le Tortillard : « Tchou-tchou ! » Ne reste jamais sur les rails devant lui. Son chasse-pierres renvoie les obus de face : vise ses flancs, son dos… ou pose une mine sur la voie ! Quand il siffle à l’arrêt, il repart en marche arrière.', 6000), 2200);
  else if (bombardFight) setTimeout(() => toast('Le Bombardier : sa rangée de cercles rouges tombe d’un bout à l’autre. Cours vers lui ou recule… et file sous un tunnel ! De près, il n’a qu’un petit canon.', 5200), 2200);
  else if (thunderFight) setTimeout(() => toast('Le Grondeur : sa foudre ne le touche jamais, mais elle frappe ses alliés. Les tunnels sont tes seuls abris !', 4400), 2200);
  else if (belts.includes(QUICK)) setTimeout(() => toast('Sables mouvants ! Les tourbillons t’aspirent vers leur centre et t’engloutissent si tu t’y attardes : traverse-les vite, sans t’arrêter. Ils avalent aussi les mines… et les ennemis les contournent.', 5600), 2200);
  else if (msg.mode === 'coop' && msg.mission === 117) setTimeout(() => toast('Jour de pluie : ici ne tombent que des caisses « Parapluie ». Ouvre-en un, tourne ton canon vers les tirs et renvoie-les à l’envoyeur ! Face aux Remparts, gare au ping-pong : leurs boucliers renvoient aussi !', 6400), 2200);
  else if (msg.mode === 'coop' && msg.mission === 113) setTimeout(() => toast('Le champ magnétique : ici ne tombent que des caisses « Aimant de poche ». Attrape-en une, et pendant 10 secondes les obus ennemis se détournent de toi, et les caisses viennent toutes seules ! Mais un obus tiré à bout portant passe quand même.', 6400), 2200);
  else if (enemies.some((e) => e.kind === 'pinata')) setTimeout(() => toast('La Piñata : elle tient trois coups, et chaque coup la secoue si fort qu’une gerbe de bonbons jaillit tout autour d’elle ! Tire-la de loin… et quand elle éclate, va chercher la caisse bonus cachée dedans.', 6400), 2200); // « La Piñata » (iteration 100)
  else if (tiles.includes(Tile.Ramp)) setTimeout(() => toast('Les tremplins : un obus qui roule sur un tremplin de bois saute par-dessus les murs bas, les tanks et les mines, et retombe plus loin. Seuls les murs hauts l’arrêtent en vol. Vise le tremplin au pied du mur… mais les ennemis savent le faire aussi !', 5600), 2200);
  else if (tiles.includes(Tile.Keg) && msg.mission === 124) setTimeout(() => toast('Les tonneaux de poudre : tire dans un tonneau, « Pschhh… », et il saute comme une grosse mine, en allumant ses voisins ! Vise le tonneau à côté d’un ennemi plutôt que l’ennemi… mais eux aussi savent le faire : ne t’arrête jamais près d’un tonneau.', 7000), 2200); // « Les tonneaux » (iteration 118)
  else if (enemies.some((e) => e.kind === 'turtle')) setTimeout(() => toast('La Tortue : quand un obus arrive sur elle, « Toc ! », elle rentre dans sa carapace et ton obus ricoche… droit sur toi ! Tire au moment où elle ressort la tête : un anneau vert clignote sous elle, elle ne peut pas se cacher tout de suite. Et si une mine ou un tonneau saute pendant qu’elle est cachée, la voilà sur le dos !', 7000), 2200); // « La Tortue » (iteration 130)
  else if (enemies.some((e) => e.kind === 'juggler')) setTimeout(() => toast('Le Jongleur : trois balles de bois tournent au-dessus de sa tête. Elles arrêtent les obus tirés droit sur lui et assomment qui s’approche trop ! Compte ses balles : il les lance une à une quand elles passent devant son canon, et il lui faut un moment pour en relancer une. Tire quand il n’en a plus, ou passe par la bande.', 7000), 2200); // « Le Jongleur » (iteration 128)
  else if (enemies.some((e) => e.kind === 'prism')) setTimeout(() => toast('Le Prisme : ses obus sont des rayons de lumière. Au premier ricochet sur un mur, chacun se divise en trois, en éventail ! Méfie-toi des murs qu’il vise, ne reste pas dans l’axe du rebond… ou prends-le à découvert.', 5200), 2200);
  else if (enemies.some((e) => e.kind === 'folder')) setTimeout(() => toast('Le Plieur : il ne tire jamais, il plie des avions en papier orange qui te prennent en chasse, même derrière les murs ! Un anneau rouge sous ton tank dit que tu es la cible. Cache-toi juste derrière un mur pour que l’avion s’y froisse, ou abats-le en vol d’un obus.', 6400), 2200); // « Le Plieur » (iteration 122)
  else if (enemies.some((e) => e.kind === 'photographer')) setTimeout(() => toast('Le Photographe : quand il te voit, il s’arrête et lève son appareil… « Souriez ! » Son flash éblouit tous ceux qui sont dans le cône dessiné au sol : plus de déplacement, plus de tir, le temps de voir trente-six chandelles. Sors du cône ou cache-toi derrière un mur avant le « Clic-clac ! », ou abats-le pendant qu’il pose.', 7000), 2200); // « Le Photographe » (iteration 120)
  else if (enemies.some((e) => e.kind === 'parrot')) setTimeout(() => toast('Le Perroquet : chaque fois que tu tires près de lui, « Coco ! », il répète ton tir, dans la même direction, depuis là où il est ! Ne tire jamais dans l’axe qui te relie à lui : prends-le de côté, et regarde le pointillé rouge.', 6400), 2200);
  else if (enemies.some((e) => e.kind === 'glazier')) setTimeout(() => toast('Le Vitrier : il plante une vitre à côté de lui et tire aussitôt dessus ! Son obus tourne à angle droit sur le verre et t’arrive par le côté. Ses vitres renvoient aussi tes obus : sers-t’en. Abats-le, et toutes ses vitres volent en éclats.', 6400), 2200); // « Le Vitrier » (iteration 116)
  else if (enemies.some((e) => e.kind === 'blower')) setTimeout(() => toast('Le Souffleur : quand tu passes à sa portée, il remplit son soufflet… et souffle ! Sa rafale te repousse, fait glisser les mines et les caisses, et un obus tiré droit dans son cor fait demi-tour vers toi. Prends-le de côté, ou tire pendant qu’il gonfle son soufflet.', 6400), 2200); // « Le Souffleur » (iteration 114)
  else if (enemies.some((e) => e.kind === 'bugler')) setTimeout(() => toast('Le Clairon : dès qu’il te voit, il lève son clairon et sonne la charge ! Pendant quelques secondes, tous les ennemis de la table foncent sur toi, rechargent plus vite et tirent sans hésiter. Fais-le taire en premier : abattu pendant la charge, la fanfare s’arrête net… et clairon levé, il ne bouge plus !', 7000), 2200); // « Le Clairon » (iteration 111)
  else if (enemies.some((e) => e.kind === 'jester')) setTimeout(() => toast('Le Farceur : il ne pose pas de mines… il laisse derrière lui des boîtes à surprise, déguisées en caisses bonus ! Roule dessus, et elles t’éclatent au nez. Une vraie caisse tourne et scintille ; une boîte à surprise ne scintille jamais et frissonne de temps en temps. Dans le doute, tire dessus !', 7000), 2200); // « Le Farceur » (iteration 108)
  else if (enemies.some((e) => e.kind === 'bonhomme')) setTimeout(() => toast('Le Bonhomme : il se cache dans un bonhomme de neige, parmi les vrais ! Approche-toi trop, et il jaillit en tirant aussitôt. Sa neige avale le premier obus. Regarde bien : un vrai bonhomme ne respire pas… lui, il souffle un petit nuage de vapeur.', 6000), 2200);
  else if (enemies.some((e) => e.kind === 'hedgehog')) setTimeout(() => toast('Le Hérisson : au premier obus, il se roule en boule ! Ses piquants renvoient tes obus, rien ne le blesse, et il fonce sur toi en rebondissant sur les murs : écarte-toi, il t’étourdit. Quand il se déroule, il est tout nu : un obus suffit… avant que ses piquants repoussent !', 6800), 2200); // « Le Hérisson » (iteration 99)
  else if (enemies.some((e) => e.kind === 'skater')) setTimeout(() => toast('La Patineuse : elle glisse partout comme sur la glace et ne s’arrête jamais net. Quand elle freine et tourne sur elle-même, « Pirouette ! », une étoile de six obus va partir tout autour d’elle : sors de ses lignes… ou vise-la, elle ne bouge plus pendant qu’elle tourne !', 6400), 2200); // « La Patineuse » (iteration 97)
  else if (enemies.some((e) => e.kind === 'scarab')) setTimeout(() => toast('Le Scarabée : de temps en temps, il s’enfouit sous la table… et ressort derrière toi, là où ton canon ne regarde pas ! Sous le sable, rien ne le touche. Suis la bosse : là où elle s’arrête et gonfle, il va sortir. Vise l’endroit !', 5800), 2200);
  else if (enemies.some((e) => e.kind === 'kangaroo')) setTimeout(() => toast('Le Kangourou : ses boomerangs partent sur le côté, décrivent une courbe… et contournent les murs ! Un mur ne te protège plus : regarde de quel côté le boomerang s’envole, et écarte-toi de sa courbe. Il revient ensuite vers son lanceur : gare au retour.', 6400), 2200); // « Le Kangourou » (iteration 90)
  else if (enemies.some((e) => e.kind === 'launcher')) setTimeout(() => toast('Le Lanceur : quand il tire sur la ficelle, « Zzziiip ! », il s’arrête un instant… et lâche une grosse toupie droit devant lui. Écarte-toi de son canon ! Une toupie qui te percute t’étourdit. Les siennes s’essoufflent et tombent au bout de quelques secondes ; tire dessus pour les relancer, droit sur lui.', 6400), 2200);
  else if (enemies.some((e) => e.kind === 'gardener')) setTimeout(() => toast('Le Jardinier : derrière lui, une haie pousse toutes les quelques secondes, et elle avale tes obus ! Ne te cache pas dans une haie près de lui : il la taille d’un coup de cisailles, « Clic clac ! ». Pendant qu’il taille, il ne bouge plus et ne tire plus : vise-le !', 6600), 2200); // « Le Jardinier » (iteration 86)
  else if (tiles.includes(Tile.Hedge)) setTimeout(() => toast('Les haies : roule dedans pour t’y cacher, les ennemis ne te voient plus… sauf de tout près, ou quand tu tires. Une haie avale les obus et se fait tailler : elle repousse au bout de douze secondes.', 5600), 2200);
  else if (tiles.includes(Tile.Domino)) setTimeout(() => toast(enemies.some((e) => e.kind === 'bowler') ? 'Dominos : tire dans le premier, toute la ligne tombe, et le dernier écrase ce qu’il y a au bout ! Les boules du Quilleur les renversent aussi : ne reste pas à côté.' : 'Dominos : tire dans le premier, toute la ligne tombe l’un après l’autre, et le dernier écrase ce qu’il y a au bout ! Couchés, on roule dessus… jusqu’à ce qu’ils se relèvent.', 6500), 2200); // « Les dominos » (iteration 79)
  else if (enemies.some((e) => e.kind === 'beaver')) setTimeout(() => toast('Le Castor : le liège, c’est du bois pour lui ! Quand un bloc de liège lui barre la route, il ne fait pas le tour : il le ronge, et le bloc disparaît. Ne compte plus sur ton abri… Pendant qu’il ronge, il ne bouge plus et ne tire plus : vise-le !', 6400), 2200); // « Le Castor » (iteration 83)
  else if (enemies.some((e) => e.kind === 'yoyo')) setTimeout(() => toast('Le Yo-yo : son canon lance un gros yo-yo au bout d’une ficelle. Il file tout droit… et revient par le même chemin : esquive-le deux fois ! Pendant que son yo-yo est parti, il ne bouge plus : c’est le moment de le viser. Un obus coupe la ficelle.', 6400), 2200);
  else if (enemies.some((e) => e.kind === 'bowler')) setTimeout(() => toast('Le Quilleur : de temps en temps, son canon fait rouler une grosse boule de bois. Elle est lente, mais elle rebondit sur les murs et renverse tous ceux qui se trouvent sur son chemin, l’un après l’autre ! Tes obus s’y écrasent : écarte-toi de sa ligne.', 6000), 2200);
  else if (enemies.some((e) => e.kind === 'fisher')) setTimeout(() => toast('Le Pêcheur : de temps en temps, son canon lance un filet au lieu d’un obus. Pris dedans, tu ne bouges plus et tu ne tires plus pendant un instant… et ses amis visent ! Le filet vole lentement : esquive-le, ou déchire-le d’un obus en plein vol.', 6000), 2200);
  else if (enemies.some((e) => e.kind === 'artificer')) setTimeout(() => toast('L’Artificier : il lance des pétards allumés par-dessus les murs, et le cercle doré te suit ! S’il te tombe dessus, le pétard se colle sur ton dos : fonce dans un ennemi pour le lui refiler avant que la mèche ne soit consumée.', 6000), 2200);
  else if (enemies.some((e) => e.kind === 'scrap')) setTimeout(() => toast('Le Ferrailleur : son électroaimant soulève tes mines avant qu’elles ne sautent, et il vient te les reposer sous le nez ! Mais pendant qu’une mine pend sous l’aimant, un seul obus suffit : elle lui tombe dessus. Pose-lui un appât…', 6000), 2200);
  else if (enemies.some((e) => e.kind === 'miller')) setTimeout(() => toast('Le Meunier : dès qu’un de ses amis est à découvert, il lui lance un sac de farine. Dans le nuage blanc, on ne voit plus personne de loin… sauf au moment où il tire ! Le souffle d’une mine chasse la farine, et rien ne t’empêche de t’y cacher toi aussi.', 6000), 2200);
  else if (enemies.some((e) => e.kind === 'conjurer')) setTimeout(() => toast('L’Illusionniste : « Abracadabra ! » Pouf, il se dédouble en trois tanks identiques. Deux sont des mirages : leurs obus ne font que des étoiles… mais lequel est le vrai ? Un obus suffit à dissiper un mirage, et ton tank passe à travers.', 6200), 2200);
  else if (enemies.some((e) => e.kind === 'spectre')) setTimeout(() => toast('Le Spectre : ses obus passent à travers le premier mur qu’ils touchent. Aucun abri ne te protège ! Écoute le « wouuh » d’un obus qui entre dans le mur… et bouge. Il recharge lentement : fonce-lui dessus.', 5600), 2200);
  else if (enemies.some((e) => e.kind === 'watcher')) setTimeout(() => toast(msg.night ? 'Le Veilleur balaie la nuit de son faisceau. S’il t’éclaire, l’alarme sonne, tous les ennemis savent où tu es… et sa fusée suit la lumière : sors du faisceau !' : 'Le Veilleur balaie la table de son faisceau. S’il t’éclaire, l’alarme sonne et sa fusée suit la lumière : sors du faisceau ! Hors de sa lumière, il ne voit rien.', 5400), 2200);
  else if (levelFog !== undefined && levelWind !== undefined) setTimeout(() => toast(coopLike(msg.mode) ? `Tempête de sable : un mur de sable traverse la table ${windWords(levelWind!)}, à intervalles réguliers. Dedans, on ne voit plus que ses voisins… les ennemis non plus ! Regarde le compte à rebours du vent, et profite du passage pour avancer.` : 'Tempête de sable : quand le mur de sable passe, plus personne ne voit loin. Glisse-toi dedans… mais chaque tir te trahit.', 6400), 2200); // « La tempête de sable » (iteration 93)
  else if (levelBlizzard) setTimeout(() => toast(coopLike(msg.mode) ? 'Blizzard : toutes les quinze secondes, une bourrasque blanchit la table. Plus personne ne voit à plus de trois cases… les ennemis non plus ! Profite-en pour avancer, et tire entre deux bourrasques.' : 'Blizzard : pendant les bourrasques, personne ne voit à plus de trois cases. Glisse-toi dans le dos des autres… mais chaque tir te trahit !', 6000), 2200);
  else if (levelFog !== undefined) setTimeout(() => toast(coopLike(msg.mode) ? 'Brouillard : au cœur de la brume, un tank ne se voit que de près… ou quand il tire. Les ennemis aussi te perdent de vue !' : 'Brouillard : cache-toi dans la brume ! Chaque tir trahit ta position.', 4600), 2200);
  else if (tiles.includes(Tile.Beacon)) setTimeout(() => toast(coopLike(msg.mode) ? 'Phare : son faisceau balaie la table. S’il te touche, tous les ennemis te voient, même dans la nuit ou la brume… et toi, tu vois ceux qu’il éclaire. Tire dans la tour pour le faire tourner dans l’autre sens !' : 'Phare : son faisceau trahit tous ceux qu’il éclaire. Tire dans la tour pour le faire tourner dans l’autre sens !', 6500), 2200);
  else if (tiles.includes(Tile.Rod) && msg.storm) setTimeout(() => toast('Paratonnerres : la foudre qui tombe à moins de trois cases d’un paratonnerre file sur sa pointe, sans toucher personne. Abrite-toi à son pied… mais gare aux mines posées tout près : le courant les fait sauter !', 5600), 2200);
  else if (tiles.includes(Tile.Bumper)) setTimeout(() => toast(msg.night ? 'Champignons de flipper : un obus qui les touche rebondit, « Boing ! », et repart plus vite. Et chaque coup les allume dans la nuit !' : 'Champignons de flipper : un obus qui touche leur chapeau rond rebondit, « Boing ! », et repart plus vite. Les trois premiers rebonds sont gratuits : vise en bande !', 5200), 2200);
  else if (tiles.includes(Tile.Mill)) setTimeout(() => toast(levelWind !== undefined ? 'Moulins dans le vent : leurs ailes tournent au-dessus de la table et renvoient les obus qu’elles touchent. Elles traînent dans les accalmies et s’emballent dans les rafales !' : `Moulins : leurs ailes tournent au-dessus de la table et renvoient les obus qu’elles touchent, comme un mur qui tourne. Les tanks, eux, passent dessous.${tiles.includes(Tile.Switch) ? ' Un « Clac ! » d’interrupteur les fait tourner dans l’autre sens.' : ''}`, 5500), 2200);
  else if (levelWind !== undefined) setTimeout(() => toast(`Vent : il souffle ${windWords(levelWind!)} et courbe les obus en vol. Vise en amont… ou tire pendant les accalmies, quand la manche à air retombe !`, 4600), 2200);
  else if (msg.night && tiles.some(isLamp)) setTimeout(() => toast(coopLike(msg.mode) ? 'Réverbères : sous leur lumière, les ennemis te voient de loin… et toi aussi tu les vois. Tire dans le globe pour l’éteindre et file dans le noir : il se rallume au bout de quatorze secondes !' : 'Réverbères : sous leur lumière, tout le monde te voit. Casse le globe d’un obus pour te cacher dans le noir… il se rallume au bout de quatorze secondes !', 6000), 2200);
  else if (msg.storm) setTimeout(() => toast(msg.night ? 'Orage de nuit : quand l’éclair tombe, tout le monde est visible !' : 'Orage : quand le sol crépite, la foudre va tomber. Écarte-toi !', 4000), 2200);
  else if (msg.night) setTimeout(() => toast(coopLike(msg.mode) ? 'Nuit : les ennemis ne te voient que de près… ou quand tu tires !' : 'Nuit : chaque tir trahit ta position.', 4000), 2200);
  else if (tiles.some(isMirror)) setTimeout(() => toast(tiles.includes(Tile.Switch) ? 'Miroirs : un obus qui touche une vitre repart à angle droit, sans perdre de ricochet. Et à chaque « Clac ! » de l’interrupteur, tous les miroirs pivotent d’un quart de tour !' : 'Miroirs : un obus qui touche une vitre repart à angle droit, sans perdre de ricochet. Tire derrière les coins… mais les ennemis le savent aussi !', 5200), 2200);
  else if (tiles.some(isSnowman)) setTimeout(() => toast('Bonshommes de neige : ils avalent les obus sans ricochet. Un obus leur fait perdre la tête, un deuxième les renverse… Abrite-toi derrière les tiens, et ouvre une brèche dans ceux d’en face !', 5600), 2200);
  else if (enemies.some((e) => e.kind === 'mechanic')) setTimeout(() => toast('Le Mécano répare les épaves de ses amis : quelques secondes de clé à molette et le tank repart ! Vise-le en premier… ou pendant qu’il travaille, quand il ne bouge plus.', 5200), 2200);
  else if (enemies.some((e) => e.kind === 'hopper')) setTimeout(() => toast('La Sauterelle se tasse sur ses ressorts… puis bondit par-dessus les murs pour te prendre à revers. Un anneau vert montre où elle va retomber : vise-le ! En l’air, rien ne la touche.', 5200), 2200);
  else if (enemies.some((e) => e.kind === 'mortar')) setTimeout(() => toast('Le Mortier tire en cloche, par-dessus les murs : quand un cercle rouge se resserre sous toi, file ! De près, il ne peut plus rien contre toi.', 5000), 2200);
  else if (enemies.some((e) => e.kind === 'frost')) setTimeout(() => toast('Le Givré patine sans jamais glisser et laisse du givre partout où il passe : là, ton tank dérape ! Une mine fait fondre le givre, et il fond tout seul une fois le Givré détruit.', 5000), 2200);
  else if (enemies.some((e) => e.kind === 'magnet')) setTimeout(() => toast('L’Aimant : quand son champ bleu brille, il attire et avale tes obus… puis te les renvoie tous d’un coup. Tire quand le champ s’éteint, ou pose une mine !', 4800), 2200);
  else if (enemies.some((e) => e.kind === 'rampart')) setTimeout(() => toast('Le Rempart renvoie tous les obus qui frappent son bouclier. Prends-le de côté, par-derrière… ou à la mine !', 4400), 2200);
  else if (enemies.some((e) => e.kind === 'thief')) setTimeout(() => toast('Le Pilleur file droit sur les caisses et garde les bonus pour lui. Détruis-le : il lâche son butin !', 4200), 2200);
  else if (enemies.some((e) => e.kind === 'mason')) setTimeout(() => toast('Le Maçon bâtit des murs de liège pour s’abriter. Une mine ou un ricochet bien placé, et tout s’écroule !', 4200), 2200);
  else if (drillFight) setTimeout(() => toast('Le Foreur : on ne peut le toucher qu’en surface. Il ronge le liège en passant !', 4000), 2200);
  else if (tiles.some(isDrawbridge)) setTimeout(() => toast('Ponts-levis : un obus sur l’interrupteur, « Clac ! », et les ponts rouges et bleus s’abaissent ou se relèvent. Un pont levé laisse passer les obus, pas les tanks.' + (belts.some((b) => b >= 1 && b <= 4) ? ' Et les tapis roulants changent de sens !' : ''), 5200), 2200);
  else if (snowCells.length) setTimeout(() => toast('Neige : on s’y enfonce et on roule moins vite… mais chaque tank y trace une piste tassée, où l’on file à pleine vitesse jusqu’à ce que la neige la recouvre. Une mine posée dans la neige disparaît dessous, et même les tanks blancs y laissent des traces !', 6000), 2200);
  else if (belts.includes(SAND)) setTimeout(() => toast('Sable : on y roule moins vite. Une mine posée dans le sable s’enfouit : les ennemis ne la voient pas venir !', 4600), 2200);
  else if (mapIce) setTimeout(() => toast('Glace : ton tank glisse et garde son élan. Attention, elle est fine : une explosion la fend, une deuxième la perce, et une dalle fendue cède sous qui s’y attarde !', 5200), 2200);
  else if (belts.some(Boolean)) setTimeout(() => toast('Tapis roulants : ils emportent les tanks, les mines et les caisses. Remonter le courant, ça ralentit !', 4200), 2200);
  else if (tiles.some(isTunnel)) setTimeout(() => toast('Tunnels : roule dedans pour disparaître aux yeux de l’ennemi. Les obus rebondissent dessus, mais on ne peut pas tirer de l’intérieur.', 4200), 2200);
  else if (tiles.some(isPortal)) setTimeout(() => toast('Portails : entre dans l’un, ressors par l’autre. Les obus aussi !', 3500), 2200);
}

/** The wind chip of the HUD says « Blizzard » on such a table, and turns white while a squall blows (iteration 54); it counts down to the next one (iteration 55). */
function windChip(tick: number) {
  const el = $('#hud-wind');
  el.classList.toggle('squall', levelBlizzard && whiteoutAt(tick) > 0.2);
  // and counts down to the next squall (iteration 55): time to cross the open ground, or to find cover
  const next = levelBlizzard ? Math.ceil(squallIn(tick)) : 0;
  // « La tempête de sable » (iteration 93): the same countdown, to the next wall of sand
  const sand = levelFog !== undefined && levelWind !== undefined ? Math.ceil(sandIn(levelFog, levelWind, tick)) : -1;
  if (sand >= 0) el.classList.toggle('squall', sand === 0);
  const label = sand >= 0 ? (sand > 0 ? `Tempête · ${sand} s` : 'Tempête !') : !levelBlizzard ? 'Vent' : next > 0 ? `Blizzard · ${next} s` : 'Bourrasque !';
  const sp = el.querySelector('span');
  if (sp && sp.textContent !== label) sp.textContent = label;
}

/**
 * « Le blizzard » (iteration 54): a squall is announced SQUALL_WARN seconds before it rises (« Bourrasque ! » and a howl),
 * once per squall. Everything follows from the tick: no message on the wire.
 */
function squallWatch(tick: number, audible: boolean) {
  const left = squallIn(tick);
  if (left <= 0 || left > SQUALL_WARN) return;
  const start = Math.round(tick + left * TICK_RATE);
  if (Math.abs(start - squallSaid) < TICK_RATE) return;
  squallSaid = start;
  if (!audible || screen !== 'game') return;
  toast('Bourrasque ! Plus personne n’y voit rien…', 2200);
  sfx.squall();
}

/** « La tempête de sable » (iteration 93): the wall of sand is announced SAND_WARN seconds before it reaches the table, once per wall. */
function sandWatch(seed: number, wind: number, tick: number, audible: boolean) {
  const left = sandIn(seed, wind, tick);
  if (left <= 0 || left > SAND_WARN) return;
  const start = Math.round(tick + left * TICK_RATE);
  if (Math.abs(start - sandSaid) < TICK_RATE) return;
  sandSaid = start;
  if (!audible || screen !== 'game') return;
  toast('La tempête de sable arrive !', 2200);
  sfx.sandstorm();
}

/** « Le bilan » (iteration 45): the weather of a table, as words for the briefing. */
function weatherWords(night: boolean | undefined, storm: boolean | undefined, bl: number[] = belts, wind = levelWind, fog = levelFog) {
  const w: string[] = [];
  if (night) w.push('Nuit');
  if (storm) w.push('Orage');
  if (bl.includes(ICE)) w.push('Glace');
  if (bl.includes(SAND)) w.push('Sable');
  if (bl.includes(QUICK)) w.push('Sables mouvants');
  if (bl.includes(SNOW) || bl.includes(PACKED)) w.push('Neige');
  if (wind !== undefined && fog !== undefined) w.push('Tempête de sable'); // iteration 93
  else {
    if (wind !== undefined) w.push(levelBlizzard ? 'Blizzard' : 'Vent');
    if (fog !== undefined) w.push('Brouillard');
  }
  return w;
}
/** Enemy kinds and how many of each, bosses first, then in order of appearance. */
function kindCounts(kinds: string[]): [string, number][] {
  const m = new Map<string, number>();
  for (const k of kinds) m.set(k, (m.get(k) ?? 0) + 1);
  return [...m].sort((a, b) => Number(isBossKind(b[0])) - Number(isBossKind(a[0])));
}
const briefArt = (k: string) => tankSvg(k, true);
const kindLabel = (k: string) => specOf(k).label;
const sheetSfx = { tick: (i: number) => sfx.tally(i), stamp: () => sfx.stamp(), star: (i: number, on: boolean) => sfx.star(i, on) };

/** The end-of-mission sheet (iteration 45): it waits behind the replay, then counts. Campaign stars are kept on this device. */
let runStars = { stars: 0, missions: 0 }; // the stars of the game being played (shown with its results)
function openSheet(v: SheetView, mission?: number) {
  if (mission !== undefined) v.best = saveStars(mission, starCount(v.tally));
  if (online) { runStars.stars += starCount(v.tally); runStars.missions++; }
  hideBanner();
  showSheet(v, briefArt, kindLabel, sheetSfx);
}

// ------------------------------------------------------------------ « Le siège » (iteration 76)

/** The most waves this browser ever held in « Le siège ». */
function siegeBest(): number {
  try { return Math.max(0, Number(localStorage.getItem(SIEGE_BEST_KEY)) | 0); } catch { return 0; }
}
/** A game of « Le siège » is over: keep the record, and say how it compares (a line of the banner and the results). */
function siegeRecordLine(held: number): string {
  const best = siegeBest();
  if (held > best) {
    try { localStorage.setItem(SIEGE_BEST_KEY, String(held)); } catch {}
    return best ? `Nouveau record ! (l’ancien : ${best} vague${best > 1 ? 's' : ''})` : held ? 'Ton premier record !' : '';
  }
  return best ? `Ton record : ${best} vague${best > 1 ? 's' : ''}` : '';
}
/** The record line of the last game of « Le siège » (set when the fort falls, so the results can say « Nouveau record ! »). */
let siegeLine = '';
/** « Le siège » (iteration 76): under the table of the results, the waves held and the record. */
function siegeResultHtml(sg: { held: number; boss: number }): string {
  const held = Math.max(0, sg.held | 0), boss = Math.max(0, sg.boss | 0);
  const line = siegeLine || siegeRecordLine(held);
  siegeLine = '';
  return `<p class="siege-res"><b>${held}</b> vague${held > 1 ? 's' : ''} repoussée${held > 1 ? 's' : ''}${boss ? `, dont ${boss} menée${boss > 1 ? 's' : ''} par un boss` : ''}.${line ? ` <span>${escapeHtml(line)}</span>` : ''}</p>`;
}
/** The fort's state at the start of a wave (the briefing). */
function siegeFortLine(tanks: TankInfo[], hp: unknown): string {
  const max = tanks.find((t) => t.kind === 'fort')?.hp;
  const n = typeof hp === 'number' && Number.isFinite(hp) ? Math.round(hp) : max;
  return max && n ? `Défends le fort ! ${n < max ? `Il lui reste ${n} / ${max} points de vie.` : `Il est tout neuf : ${max} points de vie.`}` : 'Défends le fort !';
}

/** One line on how to beat the boss of the table (the intro banner of a boss fight). */
function bossTip(thunder: boolean, sower: boolean, drill: boolean, bombard = false, train = false, magus = false, mill = false, trawl = false, plow = false, spin = false, gp = false, gb = false, sl = false, ck = false, gt = false) {
  return gt ? 'Sa carapace renvoie tout, sauf dans le dos ! Fais le tour, vise par la bande, ou fais sauter un de ses œufs sous sa queue pour la retourner.'
    : ck ? 'À trois, six et neuf heures, son oiseau lance un éventail d’obus ; à minuit, une couronne de douze. Chaque coup recule son horloge de deux heures !'
    : sl ? 'Quand ses grelots sonnent, il file faire sa tournée et sème des paquets piégés : seuls les vrais cadeaux scintillent ! Tous les trois coups, un vrai cadeau tombe de sa hotte.'
    : gb ? 'Tous les trois coups, une boule de neige tombe de sa tête et roule droit sur toi : écarte-toi de sa ligne ! Plus léger, il file plus vite.'
    : gp ? 'Elle se balance au bout de sa corde et lance des couronnes de bonbons. Chaque coup en secoue d’autres… et tous les trois coups, une caisse tombe !'
    : spin ? 'Il lâche des gerbes de toupies. Tire sur une toupie pour la lui renvoyer : elle le blesse et l’étourdit !'
    : plow ? 'Quand son moteur gronde, il fonce tout droit dans son couloir orange : écarte-toi ! Sa lame renvoie les obus, mais contre un mur, il est sonné.'
    : trawl ? 'Son chalut traîne derrière lui et ramasse qui passe dans son sillage. À sa corne, gare à la gerbe de filets !'
    : mill ? 'Ses grandes ailes renvoient tes obus. Tire entre deux ailes, et file quand elles grincent !'
    : magus ? 'Il devient quatre d’un coup de baguette, et chaque coup reçu l’échange avec un mirage. Garde l’œil sur le vrai !'
    : train ? 'Il fait le tour de la table sur ses rails et écrase tout ce qui traîne sur la voie. Vise-le de côté ou par-derrière !'
    : bombard ? 'Il pilonne des rangées entières de boulets. Ne longe pas la rangée : avance vers lui ou recule !'
    : thunder ? 'Il appelle la foudre sur toi. Quand son nuage gronde, bouge… ou file sous un tunnel !'
    : sower ? 'Il sème des graines géantes qui explosent. Tire sur celles qui poussent à ses pieds !'
    : drill ? 'Il creuse sous la table et jaillit sous tes chenilles. Quand le sol tremble, file !'
    : 'Il encaisse plusieurs coups. Gare à sa salve circulaire !';
}

function onPhase(msg: Extract<ServerMsg, { t: 'phase' }>) {
  const prev = phase;
  phase = msg.phase;
  lives = msg.lives;
  if (msg.scores) scores = msg.scores;
  if (Array.isArray(msg.teams)) teamScores = [msg.teams[0] | 0, msg.teams[1] | 0];
  if (typeof msg.left === 'number' && Number.isFinite(msg.left)) { ctfLeft = msg.left; ctfLeftAt = performance.now(); }
  if (msg.daily) { dailyState = msg.daily; dailyK = latestK; }
  if (msg.rush && currentMode === 'rush') { rushState = msg.rush; dailyK = latestK; }
  enemiesLeft = msg.enemies;
  const tally = msg.phase === 'cleared' ? cleanTally(msg.tally) : undefined;
  if (msg.phase !== 'cleared') hideSheet();
  if (msg.phase !== 'intro') hideBrief(msg.phase === 'playing');
  onProgress(msg, prev, tally);
  renderHud();
  if (msg.phase === 'council' && msg.council) {
    if (!council || prev !== 'council') myVote = undefined;
    const wasDone = prev === 'council' && !!council?.done;
    council = msg.council;
    councilAt = performance.now();
    renderCouncil(council, lobbyPlayers, pid, myVote);
    if (prev !== 'council') { hideBanner(); sfx.jingle('start'); }
    if (msg.council.done && !wasDone) councilVerdictSfx(msg.council);
    return;
  }
  if (council) { council = undefined; $('#council').hidden = true; }
  if (prev === msg.phase && msg.phase === 'playing') return;
  if (prev === 'playing' && ((msg.phase === 'cleared' && currentMode !== 'siege') || msg.phase === 'failed' || (msg.phase === 'roundEnd' && currentMode !== 'caisses' && currentMode !== 'couronne' && currentMode !== 'ballon' && currentMode !== 'peinture' && currentMode !== 'flipper' && currentMode !== 'billard' && currentMode !== 'curling' && currentMode !== 'chaises' && currentMode !== 'cachecache' && currentMode !== 'rallye'))) queueReel(); // (the film has no ball in it: no replay of a goal)
  else if (msg.phase !== 'cleared' && msg.phase !== 'failed' && msg.phase !== 'roundEnd') stopReel();
  switch (msg.phase) {
    case 'intro':
      if (currentMode === 'siege') sfx.siegeDrums(bossFight); // « Le siège » (iteration 76): the drums of the next wave
      else if (currentMode === 'rallye') sfx.race(4, true); // « Le rallye » (iteration 82): the starting lights
      else sfx.jingle('start');
      break;
    case 'playing':
      hideBanner();
      setMusicIntensity(bossFight ? 2 : 1);
      if (currentMode === 'rallye' && prev === 'intro' && myTankId >= 0) toast('Partez !', 1200);
      break;
    case 'cleared': {
      if (prev === 'cleared') break; // the same pause, told again (a galon bought): the sheet is already out
      setMusicIntensity(0);
      sfx.jingle('clear');
      if (treeOpen && treeAuto) break; // the skill tree card opened instead of the banner (iteration 19)
      let c: [string, string, string];
      if (msg.daily) {
        const last = msg.daily.stage >= msg.daily.stages;
        c = ['Bravo !', last ? 'Défi relevé !' : `Étape ${msg.daily.stage} réussie`, `Chrono : ${formatTicks(msg.daily.ticks)}`];
      } else if (msg.rush && currentMode === 'rush') {
        const r = msg.rush;
        const split = r.splits[r.splits.length - 1];
        const last = r.stage >= r.stages;
        const who = r.bosses.map((b) => BOSS_NAMES[b as BossKind] ?? 'le boss');
        c = [last ? 'La ronde est bouclée !' : `Boss ${r.stage}/${r.stages} vaincu !`, last ? 'Les quatre boss sont tombés… et le duo aussi !' : `${cap(who.join(' et '))} ${who.length > 1 ? 'sont tombés' : 'est tombé'}`,
          `${split !== undefined ? `En ${formatTicks(split)} · ` : ''}chrono : ${formatTicks(r.ticks)}${!last && r.stage + 1 >= r.stages ? ' · Prochain : le bouquet final !' : ''}`];
      } else if (currentMode === 'atelier') c = ['Bravo !', 'Mission réussie', currentLevelName];
      else if (currentMode === 'siege') { // « Le siège » (iteration 76): a breather, the fort mended a little, the next wave announced
        const next = msg.mission + 1;
        c = [`Vague ${msg.mission} repoussée !`, 'Le fort tient bon', `Le fort se répare : +${SIEGE_REPAIR} · ${isSiegeBossWave(next) ? `vague ${next} : un boss arrive !` : isSiegeNight(next) ? `vague ${next} : la nuit tombe…` : `vague ${next} : ${siegeWave(next).length} tanks à l’horizon`}`];
        banner(c[0], c[1], c[2], 'good siege');
        break;
      }
      else c = ['Bravo !', 'Mission réussie', msg.mission % 5 === 0 ? 'Vie bonus à la prochaine mission !' : ''];
      // « Le bilan » (iteration 45): the sheet of the mission, when the room sends its count (older rooms: the banner)
      if (tally) {
        const kick = currentMode === 'coop' ? `Mission ${msg.mission} · ${currentLevelName}` : currentMode === 'atelier' ? `Atelier · ${currentLevelName}` : currentLevelName;
        const plain = currentMode === 'coop' || currentMode === 'atelier'; // the stamp says « Réussie »: the level's name is the title
        openSheet({ kicker: plain ? kick.split(' · ')[0] : kick, title: plain ? currentLevelName : c[0] === 'Bravo !' ? c[1] : c[0], sub: plain ? c[2] : c[0] === 'Bravo !' ? c[2] : `${c[1]} · ${c[2]}`, tally }, currentMode === 'coop' ? msg.mission : undefined);
      } else banner(c[0], c[1], c[2], 'good');
      break;
    }
    case 'failed':
      setMusicIntensity(0);
      sfx.jingle('fail');
      if (currentMode === 'siege') { // « Le siège » (iteration 76): the fort has fallen
        const held = msg.mission - 1;
        siegeLine = siegeRecordLine(held);
        banner('Le fort est tombé !', held ? `${held} vague${held > 1 ? 's' : ''} repoussée${held > 1 ? 's' : ''}` : 'Dès la première vague…', siegeLine, 'bad siege');
        break;
      }
      banner('Aïe…', 'Mission échouée', msg.lives > 0 ? `Vies restantes : ${msg.lives}` : 'Plus de vies', 'bad');
      break;
    case 'roundEnd':
      setMusicIntensity(0);
      sfx.jingle('clear');
      if (currentMode === 'drapeau') {
        const w = msg.win ?? 0;
        banner(w ? (w === myTeam ? 'Manche gagnée !' : myTeam ? 'Manche perdue…' : 'Fin de manche') : 'Fin de manche', msg.text ?? '',
          `Bleus ${teamScores[0]} · ${teamScores[1]} Rouges`, `${w && myTeam && w !== myTeam ? 'bad' : 'good'} ctf team${w}`);
      } else if (currentMode === 'ballon') {
        const w = msg.win ?? 0;
        banner(w ? (w === myTeam ? 'But !' : myTeam ? 'But encaissé…' : 'But !') : 'Fin de manche', msg.text ?? '',
          `Bleus ${teamScores[0]} · ${teamScores[1]} Rouges`, `${w && myTeam && w !== myTeam ? 'bad' : 'good'} ctf ball team${w}`);
      } else if (currentMode === 'caisses') {
        const mine = huntGot.get(myTankId);
        banner('Temps écoulé !', msg.text ?? '', mine !== undefined ? `Tu as ramassé ${mine} caisse${mine > 1 ? 's' : ''}` : '', 'good hunt');
      } else if (currentMode === 'couronne') {
        const mine = crownHeld.get(myTankId);
        const won = /règne/.test(msg.text ?? '');
        banner(won ? 'Vive le roi !' : 'Fin du règne', msg.text ?? '', mine !== undefined ? `Tu as porté la couronne ${Math.floor(mine / 10)} s` : '', 'good crown');
      } else if (currentMode === 'cachecache') {
        const all = /Tout le monde/.test(msg.text ?? '');
        const n = hideView?.finds.get(myTankId) ?? 0;
        banner(all ? 'Tous trouvés !' : 'Coucou, me revoilà !', msg.text ?? '', myTankId >= 0 ? (n ? `Tu as trouvé ${n} tank${n > 1 ? 's' : ''}` : hideView?.seekers.includes(myTankId) ? 'Tu as fini par être trouvé' : 'Personne ne t’a trouvé !') : '', 'good hide');
      } else if (currentMode === 'chaises') {
        const mine = chairView?.seats.get(myTankId) ?? 0;
        banner(/dernière chaise/.test(msg.text ?? '') ? 'Dernière chaise !' : 'Fin de manche', msg.text ?? '', myTankId >= 0 ? `Tu as trouvé une chaise ${mine} fois` : '', 'good chairs');
      } else if (currentMode === 'petard') {
        const mine = petardPasses.get(myTankId) ?? 0;
        banner(/dernier/.test(msg.text ?? '') ? 'Boum !' : 'Fin de manche', msg.text ?? '', `Tu as refilé le pétard ${mine} fois`, 'good petard');
      } else if (currentMode === 'peinture') {
        const mine = paintPct(paintCnt.get(myTankId) ?? 0, paintOpen);
        banner('Temps écoulé !', msg.text ?? '', myTankId >= 0 ? `Ta couleur couvre ${mine} % de la table` : '', 'good paint');
      } else if (currentMode === 'rallye') {
        const mine = raceProg.get(myTankId)?.done ?? 0;
        banner(/ligne d’arrivée/.test(msg.text ?? '') ? 'Drapeau à damier !' : 'Temps écoulé !', msg.text ?? '', myTankId >= 0 ? `Tu as passé ${mine} balise${mine > 1 ? 's' : ''} sur ${RALLY_TOTAL}` : '', 'good race');
      } else if (currentMode === 'billard') {
        const mine = bilPts.get(myTankId) ?? 0;
        banner(/Table vide/.test(msg.text ?? '') ? 'Table vide !' : 'Temps écoulé !', msg.text ?? '', myTankId >= 0 ? `Tu as empoché ${mine} point${mine > 1 ? 's' : ''}` : '', 'good flip billard');
      } else if (currentMode === 'curling') {
        const mine = bilPts.get(myTankId) ?? 0;
        banner('Fin de la manche !', msg.text ?? '', myTankId >= 0 ? `Tu as marqué ${mine} point${mine > 1 ? 's' : ''} dans la maison` : '', 'good flip curling');
      } else if (currentMode === 'flipper') {
        const mine = flipPts.get(myTankId) ?? 0;
        banner('Tilt !', msg.text ?? '', myTankId >= 0 ? `Ton score : ${flipFmt(mine)} points` : '', 'good flip');
      } else banner('Fin de manche', msg.text ?? '', '', 'good');
      break;
    case 'gameover':
      setMusicIntensity(0);
      sfx.jingle('over');
      hideBanner();
      if (msg.results) showResults(msg.results);
      break;
    case 'lobby':
      runStars = { stars: 0, missions: 0 };
      online = false;
      if (screen !== 'results') show('lobby');
      break;
  }
}

/** « L’Illusionniste » (iteration 58): the flat list of its mirages, [id, owner, x, y, body, turret…], by id. */
function netDecoys(d: unknown): Map<number, number[]> {
  const out = new Map<number, number[]>();
  if (!Array.isArray(d)) return out;
  for (let i = 0; i + 5 < d.length; i += 6) {
    const r = d.slice(i, i + 6) as number[];
    if (r.every(Number.isFinite)) out.set(r[0], r.slice(1));
  }
  return out;
}
/** « Les toupies » (iteration 87), the videos: a top a hero's shell kicks before this tick heads for the nearest foe. */
let topAimUntil = 0;
let topAtBoss = false; // « Le Grand Lanceur » (iteration 92): the videos' kick goes at the boss instead
function topSteer(g: Game) {
  for (const e of g.events) {
    if (e[0] !== 'top' || e[3] !== 0 || g.tankById(e[4])?.kind !== 'player') continue;
    const p = g.tops.slice().sort((a, b) => Math.hypot(a.x - e[1], a.y - e[2]) - Math.hypot(b.x - e[1], b.y - e[2]))[0];
    const foe = p && g.tanks.filter((t) => t.alive && t.kind !== 'player' && (topAtBoss ? t.kind === 'spinner' : !t.boss)).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
    if (p && foe) g.kickTop(p, foe.x - p.x, foe.y - p.y, e[4]);
    topAimUntil = 0;
    topAtBoss = false;
  }
}
/** « Les toupies » (iteration 87): the tops of two snapshots, flat [id, x, y, fast…], blended at u (a top that just appeared stays put). */
/**
 * « Le curling » (iteration 109): the events of the stones ('cue', the billiard ones: 0 a shell strikes a stone, 1 two
 * stones knock, 2 one sinks in a water hole, 3 off the edge, 4 a blast, 5 a stone comes to rest in the house, 6 the
 * house counts: a stone's points for its owner, a = 0 when the house is empty).
 */
let curlTallyAt = 0;
function curlEvent(x: number, y: number, what: number, a: number, b: number, audible: boolean) {
  const me = online && a === myTankId;
  if (what === 0) {
    renderer.billeKnock(x, y, renderer.tankColor(a));
    if (audible) sfx.curl(0);
  } else if (what === 1) {
    renderer.billeKnock(x, y);
    if (audible) sfx.curl(1, a / 10);
  } else if (what === 2) {
    renderer.stoneSink(x, y, renderer.tankColor(b));
    floater(x, y - 0.3, 'Plouf !', 0xbfe6ff);
    if (audible) sfx.curl(2);
  } else if (what === 3) {
    if (audible) sfx.curl(3, a / 10);
  } else if (what === 5) {
    if (me || (!online && b >= 3)) floater(x, y - 0.4, b >= 3 ? 'En plein cœur !' : 'Dans la maison !', me ? 0xffe9a0 : renderer.tankColor(a));
    if (audible) sfx.curl(5, b, me);
  } else if (what === 6) {
    const now = performance.now();
    if (now - curlTallyAt > 400) {
      curlTallyAt = now;
      renderer.housePulse();
      if (audible) sfx.curl(6, b);
    }
    if (a) floater(x, y - 0.35, `+${b}`, me ? 0xffe9a0 : renderer.tankColor(a));
    if (attract && attractVs?.curling) renderVsBoard();
  }
}

/** « Le billard » (iteration 106): the balls of a snapshot, moved toward the next one. */
function netBilleList(aa: number[] | undefined, ab: number[] | undefined, u: number) {
  const da = decodeBillard(aa), db = decodeBillard(ab);
  if (!da) return [];
  return da.balls.map((b) => { const o = db?.balls.find((x) => x.id === b.id); return o ? { ...b, x: lerp(b.x, o.x, u), y: lerp(b.y, o.y, u) } : b; });
}
function netTopList(ya: number[] | undefined, yb: number[] | undefined, u: number) {
  const out: { id: number; x: number; y: number; fast: boolean; tired: boolean }[] = [];
  if (!ya) return out;
  for (let i = 0; i + 3 < ya.length; i += 4) {
    let x = ya[i + 1], y = ya[i + 2];
    if (yb) for (let j = 0; j + 3 < yb.length; j += 4) if (yb[j] === ya[i]) { x = lerp(x, yb[j + 1], u); y = lerp(y, yb[j + 2], u); break; }
    out.push({ id: ya[i], x, y, fast: ya[i + 3] === 1, tired: ya[i + 3] === 2 }); // 2: « Le Lanceur » (iteration 88), a launched top running down
  }
  return out;
}
function onSnap(msg: Extract<ServerMsg, { t: 'snap' }>) {
  const s: Snap = { k: msg.k, a: msg.a, T: new Map(msg.T.map((t) => [t[0], t])), B: new Map(msg.B.map((b) => [b[0], b])), M: msg.M, P: msg.P ?? [], F: Array.isArray(msg.F) ? msg.F : [], L: Array.isArray(msg.L) ? msg.L.filter((l) => Array.isArray(l) && l.length >= 7) : [], C: Array.isArray(msg.C) && msg.C.length >= 5 ? msg.C : undefined, O: Array.isArray(msg.O) && msg.O.length >= 4 && msg.O.every(Number.isFinite) ? msg.O : undefined, Y: Array.isArray(msg.Y) && msg.Y.every(Number.isFinite) ? msg.Y : undefined, D: netDecoys(msg.D), R: Array.isArray(msg.R) && msg.R.every(Number.isFinite) ? msg.R : undefined, K: Array.isArray(msg.K) && msg.K.every(Number.isFinite) ? msg.K : undefined, U: Array.isArray(msg.U) && msg.U.every(Number.isFinite) ? msg.U : undefined, V: Array.isArray(msg.V) && msg.V.every(Number.isFinite) ? msg.V : undefined, S: Array.isArray(msg.S) && msg.S.every(Number.isFinite) ? msg.S : undefined, W: Array.isArray(msg.W) && msg.W.length >= 2 && msg.W.every(Number.isFinite) ? msg.W : undefined, X: Array.isArray(msg.X) && msg.X.every(Number.isFinite) ? msg.X : undefined, A: Array.isArray(msg.A) && msg.A.every(Number.isFinite) ? msg.A : undefined, at: performance.now() };
  snaps.push(s);
  if (snaps.length > 40) snaps.shift();
  if (s.Y?.length && !topsHinted && myTankId >= 0) { topsHinted = true; setTimeout(() => toast('Les toupies ! Celle qui te percute te laisse étourdi un instant, sans rouler ni tirer. Tire dessus, « Tac ! » : elle repart plus vite dans le sens de ton obus. Envoie-la sur un ennemi !', 5600), 2600); }
  latestK = msg.k;
  applyFrost(msg.I);
  applySnow(msg.N);
  if (Array.isArray(msg.H)) {
    const key = msg.H.join(',');
    if (key !== huntKey) {
      huntKey = key;
      huntGot = new Map();
      for (let k = 0; k + 1 < msg.H.length; k += 2) huntGot.set(msg.H[k] | 0, Math.max(0, msg.H[k + 1] | 0));
      renderHud();
    }
  }
  if (typeof msg.G === 'string' && paintGrid) {
    // « La peinture » (iteration 67): the whole canvas, when it changed
    paintGrid = decodePaint(msg.G);
    paintCnt = paintCounts(paintGrid);
    renderer.syncPaint(paintGrid);
    const key = [...paintCnt].map(([id, n]) => `${id}:${paintPct(n, paintOpen)}`).join(',');
    if (key !== paintKey) { paintKey = key; renderHud(); }
  }
  const rz = currentMode === 'rallye' ? decodeRally(msg.J) : undefined;
  if (rz) {
    // « Le rallye » (iteration 82): who must pass which arch next, and the scoreboard when someone passed one
    const key = [...rz].map(([id, p]) => `${id}:${p.done}:${p.next}`).join(',');
    if (key !== raceKey) { raceKey = key; raceProg = rz; renderHud(); }
  }
  const bz = currentMode === 'billard' || currentMode === 'curling' ? decodeBillard(msg.A) : undefined;
  if (bz) {
    // « Le billard » (iteration 106): the counters when they turned
    const key = [...bz.pts].join(',');
    if (key !== bilKey) { bilKey = key; bilPts = bz.pts; renderHud(); }
  }
  const fz = decodeFlip(msg.Z);
  if (fz && currentMode === 'flipper') {
    // « Le flipper » (iteration 72): the golden bumper, and the counters when they turned
    flipGold = fz.gold;
    renderer.setGold(fz.gold);
    const key = [...fz.pts].join(',');
    if (key !== flipKey) { flipKey = key; flipPts = fz.pts; renderHud(); }
  }
  const hz = currentMode === 'cachecache' ? decodeHide(msg.Hc) : undefined;
  if (hz) {
    // « Le cache-cache » (iteration 123): who counts, who seeks, who is seen, the finds for the scoreboard
    hideView = hz; hideAt = performance.now();
    const key = `${hz.phase}|${hz.seekers.join(',')}|${[...hz.finds].join(',')}|${hz.seen.has(myTankId) ? 1 : 0}`;
    if (key !== hideKey) { hideKey = key; renderHud(); }
  }
  const cz = currentMode === 'chaises' ? decodeChairs(msg.Ch) : undefined;
  if (cz) {
    // « Les chaises musicales » (iteration 117): the stools, who sits on them, and the stools kept for the scoreboard
    chairView = cz; chairAt = performance.now();
    const key = `${cz.phase}|${cz.chairs.map((c) => `${c.cell}:${c.by}`).join(',')}|${[...cz.seats].join(',')}`;
    if (key !== chairKey) { chairKey = key; renderHud(); }
  }
  if (Array.isArray(msg.Q) && msg.Q.length >= 3) {
    // « Le pétard » (iteration 61): who carries it, the fuse, and the handovers for the scoreboard
    petardFuse = Math.max(0, Number(msg.Q[1]) || 0); petardLen = Math.max(1, Number(msg.Q[2]) || 1); petardAt = performance.now();
    const key = msg.Q.filter((_, i) => i !== 1 && i !== 2).join(',');
    if (key !== petardKey) {
      petardKey = key;
      petardHolder = msg.Q[0] | 0;
      petardPasses = new Map();
      for (let k = 3; k + 1 < msg.Q.length; k += 2) petardPasses.set(msg.Q[k] | 0, Math.max(0, msg.Q[k + 1] | 0));
      renderHud();
    }
  }
  if (s.C) {
    // « La couronne » (iteration 50): the scoreboard follows the reigns, second by second
    const key = `${s.C[2]}|${s.C.slice(5).map((v, i) => (i % 2 ? Math.floor(v / 10) : v)).join(',')}`;
    if (key !== crownKey) {
      crownKey = key;
      crownHolder = s.C[3] === 1 ? s.C[2] | 0 : 0;
      crownHeld = new Map();
      for (let k = 5; k + 1 < s.C.length; k += 2) crownHeld.set(s.C[k] | 0, Math.max(0, s.C[k + 1] | 0));
      renderHud();
    }
  }
  for (const e of msg.E) {
    evq.push({ k: msg.k, e });
    if (e[0] === 'block') tiles[e[2] * W + e[1]] = Tile.Empty; // prediction sees the freshest map
    else if (e[0] === 'snowman') tiles[e[2] * W + e[1]] = Tile.SnowLow; // a headless snowman (iteration 53): still in the way
    else if (e[0] === 'build') tiles[e[2] * W + e[1]] = Tile.Cork; // the Maçon's new block stops my tank right away
    else if (e[0] === 'ice' && e[3] === 3) tiles[e[2] * W + e[1]] = Tile.Hole; // « La glace qui craque » (iteration 101): icy water, no driving there
    else if (e[0] === 'bridge') tiles[e[2] * W + e[1]] = Tile.Hole; // a bridge gave way (iteration 33): no driving over it any more
    else if (e[0] === 'piece' && e[2] === 1) for (const c of pieceCells(e[1])) tiles[c] = Tile.Hole; // « Le puzzle » (iteration 91): a piece fell, pits for the prediction
    else if (e[0] === 'gate') tiles[e[2] * W + e[1]] = e[3]; // « Les interrupteurs » (iteration 40): a gate rose or sank
    else if (e[0] === 'lamp' && e[3] !== 2) tiles[e[2] * W + e[1]] = e[3] ? Tile.Lamp : Tile.LampOff; // « Les réverbères » (iteration 62)
    else if (e[0] === 'pane') tiles[e[2] * W + e[1]] = e[3] || Tile.Empty; // « Le Vitrier » (iteration 116): a pane planted (the reticle's ray turns on it) or gone
    else if (e[0] === 'mirror') tiles[e[2] * W + e[1]] = e[3]; // « Les miroirs » (iteration 57): a mirror turned (the reticle's ray follows it)
    else if (e[0] === 'hedge') tiles[e[2] * W + e[1]] = e[3] === 1 ? Tile.Hedge : Tile.HedgeCut; // « Les haies » (iteration 85): trimmed, or grown back (the reticle's ray follows)
    else if (e[0] === 'domino' && e[3] <= 4) tiles[e[2] * W + e[1]] = e[3] === 4 ? Tile.Domino : Tile.DominoDown; // « Les dominos » (iteration 79): it falls flat (floor), or stands up again
    else if (e[0] === 'flip' && belts.length) reverseBelts(belts); // « Les ponts-levis » (iteration 48): the belts turn round, as on the server
  }
  // reconcile own tank
  const me = s.T.get(myTankId);
  if (me) {
    pending = pending.filter((p) => p.s > msg.a);
    let x = me[1], y = me[2], body = me[3], vx = me[7] ?? 0, vy = me[8] ?? 0;
    if (me[5] & 1 && phase === 'playing') {
      for (const p of pending) [x, y, body, vx, vy] = predictStep(x, y, body, vx, vy, p.mx, p.my, s);
    }
    const ex = pred.x + offset.x - x, ey = pred.y + offset.y - y;
    if (Math.hypot(ex, ey) < 1.5) { offset.x = ex; offset.y = ey; } else { offset.x = offset.y = 0; }
    pred = { x, y, body, vx, vy };
  }
}

/** « Le Givré » (iteration 31): lay the frost of the latest snapshot over the floor layer (prediction and drawing). */
function applyFrost(I: unknown) {
  const pairs = Array.isArray(I) ? I : [];
  if (!pairs.length && !frostCells.length) return;
  if (belts.length !== W * H) belts = new Array(W * H).fill(0);
  for (const c of frostCells) if (belts[c] === ICE) belts[c] = 0;
  frostCells = [];
  const shown: [number, number][] = [];
  for (let k = 0; k + 1 < pairs.length; k += 2) {
    const c = pairs[k] | 0, life = +pairs[k + 1] / 10;
    if (c < 0 || c >= W * H || belts[c] || !Number.isFinite(life)) continue; // never over a belt or the map's own ice
    belts[c] = ICE;
    frostCells.push(c);
    shown.push([c, life]);
  }
  if (frostCells.length) iceMap = true;
  renderer.setFrost(shown);
}

/**
 * « La neige » (iteration 42): the packed trails of the latest snapshot (one bit per cell, in hexadecimal) over the
 * floor layer, for the prediction (deep snow slows us down) and the drawing (the snowfall covers the old trails).
 */
function applySnow(N: unknown) {
  if (!snowCells.length || typeof N !== 'string' || belts.length !== W * H) return;
  const packed: number[] = [];
  for (const c of snowCells) {
    const d = parseInt(N[c >> 2] ?? '0', 16) || 0;
    const on = (d >> (c & 3)) & 1;
    belts[c] = on ? PACKED : SNOW;
    if (on) packed.push(c);
  }
  renderer.setPacked(packed);
}

function predictStep(x: number, y: number, body: number, vx: number, vy: number, mx: number, my: number, s?: Snap): [number, number, number, number, number] {
  const snap = s ?? snaps[snaps.length - 1];
  const fl = snap?.T.get(myTankId)?.[5] ?? 0;
  const turbo = fl & BONUS_INFO.turbo.flag;
  const speed = mySpec.speed * (turbo ? TURBO_MULT : 1) * (petardHolder && petardHolder === myTankId && currentMode === 'petard' ? PETARD_SPEED : 1) * (belts.length ? floorSpeed(belts, x, y) : 1); // sand slows us down, as on the server (iteration 36)
  if (fl & FLAG_FROZEN) { // « Gel » (iteration 29): stuck in the ice cube, only a belt moves it, as on the server
    if (belts.length) [x, y] = beltStep(tiles, belts, x, y, TANK_R, DT);
    if (snap) [x, y] = gustStep(snap, x, y); // (and a Souffleur's gust: the cube slides)
    return [x, y, body, 0, 0];
  }
  if (iceMap) [x, y, body, vx, vy] = slideDrive(tiles, belts, x, y, body, vx, vy, mx, my, speed, DT); // the ice keeps our momentum, as on the server
  else [x, y, body] = driveStep(tiles, x, y, body, mx, my, speed, DT);
  if (belts.length) [x, y] = beltStep(tiles, belts, x, y, TANK_R, DT); // the belt carries us after each drive step, as on the server
  // treat other tanks as static obstacles
  if (snap) {
    for (const t of snap.T.values()) {
      if (t[0] === myTankId || !(t[5] & 1)) continue;
      const dx = x - t[1], dy = y - t[2];
      const d = Math.hypot(dx, dy);
      const rr = TANK_R + tankRadius(infos.get(t[0])?.kind ?? 'player');
      if (d < rr && d > 1e-4) { x = t[1] + (dx / d) * rr; y = t[2] + (dy / d) * rr; }
    }
    [x, y] = gustStep(snap, x, y);
  }
  return [x, y, body, vx, vy];
}

/** « Le Souffleur » (iteration 114): the gusts of the snapshot push our tank, as on the server (after the other tanks). */
function gustStep(snap: Snap, x: number, y: number): [number, number] {
  for (const t of snap.T.values()) {
    if (t[0] === myTankId || !(t[5] & 1) || !(t[5] & FLAG_BLOW) || infos.get(t[0])?.kind !== 'blower') continue;
    const [vx, vy] = blowVel(tiles, t[1], t[2], t[4], x, y, BLOW_PUSH);
    if (vx || vy) [x, y] = moveCircle(tiles, x, y, vx * DT, vy * DT, TANK_R);
  }
  return [x, y];
}

/** AI teammates in the coop campaign (iteration 20): in the lobby list, they are the players with a level. */
function hasMates() {
  return online && (currentMode === 'coop' || currentMode === 'siege') && lobbyPlayers.some((p) => p.bot !== undefined);
}

/** « Suis-moi ! »: the AI teammates come to my tank for a few seconds (the room answers with a 'rally' event). */
function callRally() {
  if (!hasMates() || phase !== 'playing') return;
  send({ t: 'order' });
}
$('#hud-rally').addEventListener('click', (e) => { (e.currentTarget as HTMLElement).blur(); callRally(); });

function clientTick() {
  const s = controls.sample();
  if (s.emote >= 0) sayEmote(s.emote); // the d-pad (iteration 30), even from the wreck
  localFireCd -= DT;
  const last = snaps[snaps.length - 1];
  const meNet = last?.T.get(myTankId);
  if (!meNet || !(meNet[5] & 1)) return;
  const px = pred.x + offset.x, py = pred.y + offset.y;
  if (s.aimAng !== null) aimAng = s.aimAng;
  else if (s.aimX !== null && s.aimY !== null) aimAng = Math.atan2(s.aimY - py, s.aimX - px);
  const playing = phase === 'playing';
  if (s.rally && playing) callRally();
  if (playing && !tunnelHinted && isTunnel(tiles[Math.floor(py) * W + Math.floor(px)] ?? 0)) {
    tunnelHinted = true;
    toast('Caché dans le tunnel : l’ennemi te perd de vue… mais ton canon touche le plafond.', 3200);
  }
  const inp: Input = { s: ++seq, mx: +s.mx.toFixed(3), my: +s.my.toFixed(3), a: +aimAng.toFixed(3), f: s.fire && playing ? 1 : 0, m: s.mine && playing ? 1 : 0 };
  // « Le Boomerang » (iteration 89): with the mouse, the boomerang turns where it points
  lastAimAt = s.aimAng === null && s.aimX !== null && s.aimY !== null ? { x: s.aimX, y: s.aimY } : null; // « L’Obusier » (iteration 95): its ring follows the mouse
  if ((myBoom || myObus || myAvion) && s.aimAng === null && s.aimX !== null && s.aimY !== null) inp.d = +Math.hypot(s.aimX - px, s.aimY - py).toFixed(2);
  send({ t: 'in', i: [inp] });
  pending.push(inp);
  if (pending.length > 90) pending.shift();
  if (playing) {
    [pred.x, pred.y, pred.body, pred.vx, pred.vy] = predictStep(pred.x, pred.y, pred.body, pred.vx, pred.vy, inp.mx, inp.my);
    const ceasefire = coopLike(currentMode) && enemiesLeft === 0; // the server no longer lets anyone fire
    const frozen = !!(meNet[5] & FLAG_FROZEN);
    if (inp.f && localFireCd <= 0 && !ceasefire && !frozen) {
      let own = 0, yoyoOut = false;
      const yoyoOn = !!(meNet[5] & BONUS_INFO.yoyo.flag); // « Le yo-yo de poche » (iteration 81): one yo-yo at a time
      for (const b of last.B.values()) if (b[6] === myTankId) { own++; if (b[5] & SHELL_YOYO) yoyoOut = true; }
      if (myObus && !yoyoOn) { own = 0; for (const l of last.L) if (l[7] === LOB_GUN && l[8] === myTankId) own++; } // « L’Obusier » (iteration 95)
      if (yoyoOn && yoyoOut) { /* the yo-yo is still out on its string: the trigger waits for it */ }
      else if (own < mySpec.maxBullets && shellsOut() < mySpec.maxBullets) {
        localFireCd = mySpec.fireCd;
        localShots.push(performance.now());
        if (myObus && !yoyoOn) { sfx.lob(); controls.rumble(0.25, 80); } // « L’Obusier » (iteration 95): the thump of the barrel
        else if (myTromb && !yoyoOn) { sfx.marbles(0); controls.rumble(0.3, 70); } // « Le Tromblon » (iteration 103): pof, and the marbles clink
        else if (myBulles && !yoyoOn) { sfx.bubble(0); controls.rumble(0.12, 50); } // « Le Lance-bulles » (iteration 112): bloup
        else if (myBalle && !yoyoOn) { // « La Balle magique » (iteration 127): pomf
          sfx.boing(3); controls.rumble(0.2, 50);
          if (!balleHinted) { balleHinted = true; setTimeout(() => toast('Ta balle magique avance par bonds, « Boing ! », par-dessus les murs bas, le liège, les tanks et les mines. Elle ne touche que là où elle roule : suis le pointillé à ta couleur, et les anneaux qui disent où elle retombe.'), 500); }
        }
        else if (myAvion && !yoyoOn) { // « L’Avion en papier » (iteration 121): fiouuu
          sfx.plane(0); controls.rumble(0.1, 40);
          if (!planeHinted) { planeHinted = true; setTimeout(() => toast(lastAimAt ? 'Ton avion en papier vole vers ta souris : promène-la pour le piloter, contourner les murs et prendre l’ennemi à revers ! Un mur le froisse, et il se pose tout seul au bout de quelques secondes.' : 'Ton avion en papier suit ton canon : tourne-le pendant le vol pour piloter l’avion, contourner les murs et prendre l’ennemi à revers ! Un mur le froisse, et il se pose tout seul au bout de quelques secondes.', 6400), 250); }
        }
        else if (yoyoOn) sfx.yoyo(0); else if (myBoom) sfx.boomerang(0); else if (meNet[5] & BONUS_INFO.heavy.flag) sfx.heavyShot(); else sfx.shot(mySpec.rocket);
        if (meNet[5] & BONUS_INFO.ghost.flag) sfx.ghostShot(); // « Passe-muraille » (iteration 52)
        const tip = TANK_R + 0.22;
        if (!myObus || yoyoOn) renderer.muzzle(px + Math.cos(aimAng) * tip, py + Math.sin(aimAng) * tip, aimAng, mySpec.rocket, myTankId);
        if (myBulles && !yoyoOn) renderer.bubbleBlow(px + Math.cos(aimAng) * tip, py + Math.sin(aimAng) * tip, aimAng, infos.get(myTankId)?.color ?? 0xffffff); // « Le Lance-bulles » (iteration 112)
        if (myTromb && !yoyoOn) renderer.marbleSpray(px + Math.cos(aimAng) * tip, py + Math.sin(aimAng) * tip, aimAng, infos.get(myTankId)?.color ?? 0xffffff); // « Le Tromblon » (iteration 103)
      } else dryFire();
    }
  }
}

// ------------------------------------------------------------------ « Le réticule » (iteration 44)
// The reticle under the mouse carries the shells ready (an arc of pips), the mines left and the reload ring.
const reticle = new Reticle();
let reticleOn = (() => { try { return localStorage.getItem('tanks.reticle') !== '0'; } catch { return true; } })();
/** Shells fired here that the room has not shown yet (performance.now() of each), so the pips answer at once. */
let localShots: number[] = [];
const seenShells = new Set<number>();
/** My shells in the air: those of the freshest state, plus the ones just fired and not in it yet. */
function shellsOut() {
  const last = snaps[snaps.length - 1];
  if (!last) return 0;
  let own = 0;
  const yoyoOn = !!((last.T.get(myTankId)?.[5] ?? 0) & BONUS_INFO.yoyo.flag);
  const ids: number[] = [];
  if (myObus && !yoyoOn) { for (const l of last.L) if (l[7] === LOB_GUN && l[8] === myTankId) ids.push(l[0]); } // « L’Obusier » (iteration 95): its cannonballs in the air
  else for (const b of last.B.values()) if (b[6] === myTankId) ids.push(b[0]);
  for (const id of ids) {
    own++;
    if (!seenShells.has(id)) { seenShells.add(id); localShots.shift(); } // it arrived: no longer « just fired »
  }
  if (seenShells.size > 64) for (const id of seenShells) if (!ids.includes(id)) seenShells.delete(id);
  const now = performance.now();
  while (localShots.length && now - localShots[0] > ping + 300) localShots.shift();
  return Math.min(mySpec.maxBullets, own + localShots.length);
}
let reticleFrame = false; // the reticle was drawn this frame (otherwise it hides)
let lastDry = 0;
let wasEmpty = false;
/** A shot with every shell out: the trigger clicks, the pips shake. */
function dryFire() {
  const now = performance.now();
  if (now - lastDry < 140) return;
  lastDry = now;
  sfx.dry();
  reticle.dry();
}
/** « La Balle magique » (iteration 127): where my next ball would roll and land, drawn on the floor (from the barrel's tip, as the room fires it). */
function ballGuideFrom(x: number, y: number, ang: number, bounces: number, color: number, map: ArrayLike<number> = tiles) {
  const tip = TANK_R + 0.22;
  const sx = x + Math.cos(ang) * tip, sy = y + Math.sin(ang) * tip;
  if (bulletBlocked(map, sx, sy, 0.09)) return;
  renderer.ballGuide(castRicochet(map, sx, sy, ang, bounces, 40, false, Array.prototype.includes.call(map, Tile.Ramp), true), color);
}
/** « Gare au tir ami » (iteration 54): was the reticle red last frame, and when it last beeped. */
let friendWas = false, friendBeep = 0;
/**
 * « Gare au tir ami » (iteration 53): would a shell fired from (x, y) along `ang` hit a teammate (or come back on its shooter)
 * before any foe? The reticle then turns red. Same ricochet ray as the AI, walls, portals and snowmen included.
 */
function friendlyAim(x: number, y: number, ang: number, bounces: number, meId: number, others: { id: number; x: number; y: number; r: number; foe: boolean }[], ball = false) {
  const segs = castRicochet(tiles, x + Math.cos(ang) * 0.5, y + Math.sin(ang) * 0.5, ang, bounces, 40, false, tiles.includes(Tile.Ramp), ball); // « Les tremplins » (iteration 125): over the ramps too; « La Balle magique » (iteration 127): and its hops
  for (let i = 0; i < segs.length; i++) {
    let best = Infinity, friend = false;
    for (const o of others) {
      if (segs[i].air) break; // a leap flies over everyone
      if (o.id === meId && i === 0) continue; // the first stretch leaves the barrel: it cannot hit its own tank
      const u = segCircle(segs[i], o.x, o.y, o.r + 0.09);
      if (u >= 0 && u < best) { best = u; friend = !o.foe; }
    }
    if (best < Infinity) return friend;
  }
  return false;
}
function reticleAllowed() {
  return reticleOn && screen === 'game' && $('#menu').hidden && !council && !treeOpen && !reel && $('#feedback').hidden && $('#options').hidden;
}
/** Where the reticle goes: under the mouse, or (gamepad, touch) a few cells ahead of the tank along its aim. */
function reticleSpot(x: number, y: number, ang: number, ahead = 2.6) {
  const p = controls.pointer();
  if (p) return p;
  return renderer.arenaToScreen(x + Math.cos(ang) * ahead, y + Math.sin(ang) * ahead, 0.3);
}
function updateReticleOnline(latest: Snap) {
  const me = latest.T.get(myTankId);
  const info = infos.get(myTankId);
  if (!me || !(me[5] & 1) || !info || !reticleAllowed() || (phase !== 'playing' && phase !== 'intro')) { reticle.hide(); return; }
  const out = shellsOut();
  let mines = 0;
  for (const m of latest.M) if (m[5] === myTankId) mines++;
  const ready = mySpec.maxBullets - out;
  if (ready > 0 && wasEmpty) sfx.reload();
  wasEmpty = ready <= 0;
  const spot = reticleSpot(pred.x + offset.x, pred.y + offset.y, aimAng, myObus ? OBUS_REACH : undefined);
  reticleFrame = true;
  if (myObus && !(me[5] & BONUS_INFO.yoyo.flag)) { // « L’Obusier » (iteration 95): where the cannonball would fall, a ring at my colour on the floor
    const p = lastAimAt;
    const ox = pred.x + offset.x, oy = pred.y + offset.y;
    const d = p ? Math.hypot(p.x - ox, p.y - oy) : undefined;
    const at = obusSpot(ox, oy, aimAng, d);
    renderer.obusAim(at.x, at.y, info.color, d !== undefined && (d < OBUS_MIN || d > OBUS_MAX));
  }
  if (myBalle && !(me[5] & BONUS_INFO.yoyo.flag)) ballGuideFrom(pred.x + offset.x, pred.y + offset.y, aimAng, mySpec.bounces, info.color); // « La Balle magique » (iteration 127)
  if (myAvion && lastAimAt && Math.hypot(lastAimAt.x - pred.x - offset.x, lastAimAt.y - pred.y - offset.y) > PLANE_NEAR) { // « L’Avion en papier » (iteration 121): while my planes fly, a little ring where they head (the mouse)
    let flying = false;
    for (const b of latest.B.values()) if (b[6] === myTankId && b[5] & SHELL_PLANE) { flying = true; break; }
    if (flying) renderer.obusAim(lastAimAt.x, lastAimAt.y, info.color, true, 0.45);
  }
  let friend = false;
  if (coopLike(currentMode) && phase === 'playing') {
    const others: { id: number; x: number; y: number; r: number; foe: boolean }[] = [];
    for (const t of latest.T.values()) {
      const ti = infos.get(t[0]);
      if (!ti || !(t[5] & 1)) continue;
      const mine = t[0] === myTankId;
      others.push({ id: t[0], x: mine ? pred.x : t[1], y: mine ? pred.y : t[2], r: tankRadius(ti.kind), foe: ti.team !== info.team || ti.kind === 'fort' || ti.kind === 'turret' }); // (« Le siège »: the fort and its turrets only stop the shell, no warning)
    }
    friend = !myBoom && !myObus && friendlyAim(pred.x, pred.y, aimAng, mySpec.bounces, myTankId, others, myBalle && !(me[5] & BONUS_INFO.yoyo.flag)); // (a boomerang curves: no straight-line warning)
  }
  // and a soft double beep when it turns red (iteration 54), at most every second and a half
  const now = performance.now();
  if (friend && !friendWas && now - friendBeep > 1500) { friendBeep = now; sfx.friendWarn(); }
  friendWas = friend;
  reticle.update({
    x: spot.x, y: spot.y, max: mySpec.maxBullets, ready, mines: mySpec.mines, minesLeft: Math.max(0, mySpec.mines - mines),
    reload: mySpec.fireCd > 0 ? Math.max(0, localFireCd) / mySpec.fireCd : 0,
    off: phase !== 'playing' || (coopLike(currentMode) && enemiesLeft === 0) || !!(me[5] & FLAG_FROZEN), color: info.color, friend,
  });
}
/** The enemies up top (tokens) and the team at the bottom, from what is on the table. */
function updateTeamOnline(a: Snap) {
  if (!coopLike(currentMode)) { renderTeam($('#hud-team'), []); return; }
  const enemies: EnemyToken[] = [];
  const mates: Mate[] = [];
  for (const t of a.T.values()) {
    const info = infos.get(t[0]);
    if (!info) continue;
    const alive = !!(t[5] & 1);
    if (info.team === 99) { if (alive) enemies.push({ color: enemyColor(info.kind), // (the room sends no colour for enemies: the tokens were all black)
      boss: isBossKind(info.kind) }); }
    else if (info.kind === 'player') mates.push({ id: info.id, name: info.name ?? '?', color: info.color, alive, me: info.id === myTankId, bot: isRivalId(info.pid) });
  }
  renderEnemyTokens($('#hud-enemies'), enemies);
  renderTeam($('#hud-team'), mates.length > 1 ? mates : []);
}

function sampleAt(tick: number) {
  // find snapshots bracketing tick
  let a: Snap | undefined, b: Snap | undefined;
  for (let i = snaps.length - 1; i >= 0; i--) {
    if (snaps[i].k <= tick) { a = snaps[i]; b = snaps[i + 1] ?? snaps[i]; break; }
  }
  if (!a) { a = b = snaps[0]; }
  const u = a && b && b.k > a.k ? Math.min(1, (tick - a.k) / (b.k - a.k)) : 0;
  return { a, b, u };
}

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lerpAng = (a: number, b: number, u: number) => a + angDiff(a, b) * u;
/** Interpolation factor between two positions, snapped to 0 or 1 when the move is a portal jump. */
const jumped = (x0: number, y0: number, x1: number, y1: number, u: number) => ((x1 - x0) ** 2 + (y1 - y0) ** 2 > 1.5 ? (u < 0.5 ? 0 : 1) : u);

function onlineFrame(dt: number) {
  if (!snaps.length) return;
  const target = latestK - INTERP;
  renderTick += dt * TICK_RATE;
  if (Math.abs(renderTick - target) > 8) renderTick = target;
  else renderTick += (target - renderTick) * Math.min(1, dt * 3);
  renderer.windTick = renderer.fogTick = renderTick; // the gust is a function of the tick: the same as the server's
  if (levelWind !== undefined && (windSoundT -= dt) <= 0) {
    windSoundT = 0.15;
    const k = gustAt(renderTick);
    windGust(levelBlizzard ? Math.min(1.5, k + whiteoutAt(renderTick) * 0.8) : levelFog !== undefined && sandIn(levelFog, levelWind, renderTick) <= 0 ? Math.min(1.5, k + 0.55) : k); // a squall howls (iteration 54), a wall of sand roars (iteration 93)
    $<HTMLElement>('#hud-wind i').style.transform = `rotate(${((windAngle(levelWind, renderTick) * 180) / Math.PI).toFixed(1)}deg)`;
    $<HTMLElement>('#hud-wind u').style.width = `${Math.round(k * 100)}%`;
    windChip(renderTick);
  }

  if (levelBlizzard) squallWatch(renderTick, true);
  if (levelFog !== undefined && levelWind !== undefined) sandWatch(levelFog, levelWind, renderTick, true);
  // events
  while (evq.length && evq[0].k <= renderTick) handleEvent(evq.shift()!.e, true);

  const { a, b, u } = sampleAt(renderTick);
  if (!a || !b) return;
  const decay = Math.exp(-dt * 12);
  offset.x *= decay; offset.y *= decay;

  const tanks: RTank[] = [];
  let enemiesAlive = 0;
  for (const ta of a.T.values()) {
    const tb = b.T.get(ta[0]) ?? ta;
    const alive = !!(ta[5] & 1);
    if (infos.get(ta[0])?.team === 99 && alive) enemiesAlive++;
    if (ta[0] === myTankId) {
      const latest = snaps[snaps.length - 1].T.get(myTankId)!;
      tanks.push({ id: ta[0], x: pred.x + offset.x, y: pred.y + offset.y, body: pred.body, turret: latest[5] & 1 && !(latest[5] & FLAG_FROZEN) ? aimAng : latest[4], alive, invisible: false, fx: latest[5] });
      continue;
    }
    const tw = jumped(ta[1], ta[2], tb[1], tb[2], u); // through a portal: no sliding across the map
    tanks.push({ id: ta[0], x: lerp(ta[1], tb[1], tw), y: lerp(ta[2], tb[2], tw), body: lerpAng(ta[3], tb[3], u), turret: lerpAng(ta[4], tb[4], u), alive, invisible: !!(ta[5] & 2), fx: ta[5], hp: ta[6] ?? undefined });
  }
  // « L’Illusionniste » (iteration 58): its mirages, drawn like it (and wand raised when it raises its own)
  for (const [id, da] of a.D) {
    const db = b.D.get(id) ?? da;
    const fx = a.T.get(da[0])?.[5] ?? 1;
    tanks.push({ id, x: lerp(da[1], db[1], u), y: lerp(da[2], db[2], u), body: lerpAng(da[3], db[3], u), turret: lerpAng(da[4], db[4], u), alive: true, invisible: false, fx: fx | 1, decoy: da[0] });
  }
  renderer.syncTanks(tanks, myTankId, dt);
  lastTanks = tanks;
  updateBoss(tanks, (id) => a.T.get(id)?.[6] ?? 0, (id) => infos.get(id)?.hp ?? 0);
  if (currentMode === 'drapeau' || currentMode === 'caisses' || currentMode === 'couronne' || currentMode === 'ballon' || currentMode === 'peinture' || currentMode === 'flipper' || currentMode === 'billard' || currentMode === 'curling' || currentMode === 'rallye') {
    // the round clock: it runs while the round is being played (« La chasse aux caisses » too, iteration 37)
    const left = Math.max(0, Math.ceil(phase === 'playing' ? ctfLeft - (performance.now() - ctfLeftAt) / 1000 : ctfLeft));
    const lap = currentMode === 'rallye' && raceProg.has(myTankId) ? `Tour ${rallyLap(raceProg.get(myTankId)!.done)}/${RALLY_LAPS} · ` : ''; // « Le rallye » (iteration 82): my lap too
    $('#hud-enemies').textContent = `${lap}⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    $('#hud-enemies').classList.toggle('hurry', left <= (currentMode === 'caisses' ? HUNT_HURRY : currentMode === 'couronne' ? CROWN_HURRY : currentMode === 'ballon' ? BALL_HURRY : currentMode === 'peinture' ? PAINT_HURRY : currentMode === 'flipper' ? FLIP_HURRY : currentMode === 'billard' ? BILLARD_HURRY : currentMode === 'curling' ? CURL_HURRY : currentMode === 'rallye' ? RALLY_HURRY : 30) && phase === 'playing');
  } else if (currentMode === 'cachecache') {
    // « Le cache-cache » (iteration 123): the count, then the clock of the hunt, and what I am
    const left = hideView ? Math.max(0, hideView.left - (phase === 'playing' && hideView.phase < 2 ? (performance.now() - hideAt) / 1000 : 0)) : 0;
    const txt = hideHud(hideView, left, myTankId);
    if (txt !== hideHudTxt) { hideHudTxt = txt; $('#hud-enemies').innerHTML = `${icon('lantern')} ${escapeHtml(txt)}`; }
    $('#hud-enemies').classList.toggle('hurry', phase === 'playing' && !!hideView && ((hideView.phase === 1 && left <= HIDE_HURRY) || (hideView.catch.get(myTankId) ?? 0) > 0));
  } else if (currentMode === 'chaises') {
    // « Les chaises musicales » (iteration 117): the music plays, or it stopped and the seconds left to sit down
    const left = chairView ? Math.max(0, chairView.left - (phase === 'playing' ? (performance.now() - chairAt) / 1000 : 0)) : 0;
    const sat = !!chairView?.chairs.some((c) => c.by === myTankId);
    const txt = chairHud(chairView?.phase ?? 0, left, chairView?.chairs.length ?? 0, sat);
    if (txt !== chairHudTxt) { chairHudTxt = txt; $('#hud-enemies').innerHTML = `${icon('chair')} ${escapeHtml(txt)}`; }
    $('#hud-enemies').classList.toggle('hurry', chairView?.phase === 1 && !sat && phase === 'playing');
  } else if (currentMode === 'petard') {
    // « Le pétard » (iteration 61): whose back it burns on, and the last seconds of the fuse
    const left = petardHolder ? Math.max(0, petardFuse / 10 - (phase === 'playing' ? (performance.now() - petardAt) / 1000 : 0)) : 0;
    const who = petardHolder === myTankId ? 'sur toi !' : petardHolder ? `chez ${infos.get(petardHolder)?.name ?? '?'}` : '…';
    const txt = `${who}${petardHolder && left <= PETARD_WARN ? ` · ${Math.ceil(left)}` : ''}`;
    if (txt !== petardHudTxt) { petardHudTxt = txt; $('#hud-enemies').innerHTML = `${icon('petard')} ${escapeHtml(txt)}`; }
    $('#hud-enemies').classList.toggle('hurry', !!petardHolder && left <= PETARD_WARN && phase === 'playing');
  } else if (currentMode === 'baudruche') {
    // « Les baudruches » (iteration 98): my balloons, and how many tanks are still in the round
    const mine = a.T.get(myTankId), left = tanks.filter((t) => t.alive && infos.get(t.id)?.kind === 'player').length;
    const n = mine && mine[5] & 1 ? mine[6] ?? 0 : 0;
    const sec = Math.max(0, Math.ceil(phase === 'playing' ? ctfLeft - (performance.now() - ctfLeftAt) / 1000 : ctfLeft));
    const clock = sec > 0 ? `⏱ ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}` : 'ça se dégonfle !';
    const txt = `${mine && mine[5] & 1 ? `${icon('balloon')} ${n} ballon${n > 1 ? 's' : ''} · ` : ''}${left} en lice · ${clock}`;
    if (txt !== balloonHudTxt) { balloonHudTxt = txt; $('#hud-enemies').innerHTML = txt; }
    $('#hud-enemies').classList.toggle('hurry', (n === 1 || sec <= 10) && phase === 'playing');
  } else if (currentMode === 'puzzle') {
    // « Le puzzle » (iteration 91): the pieces still on the table
    const txt = `${icon('puzzle')} ${puzzleLeft} pièce${puzzleLeft > 1 ? 's' : ''}`;
    if (txt !== puzzleHudTxt) { puzzleHudTxt = txt; $('#hud-enemies').innerHTML = txt; }
    $('#hud-enemies').classList.toggle('hurry', puzzleLeft <= 12 && phase === 'playing');
  } else if (!coopLike(currentMode)) {
    plainEnemies($('#hud-enemies'), '');
    $('#hud-enemies').classList.remove('hurry');
  }
  void enemiesAlive; // (the tokens of updateTeamOnline count them)

  /** Player shells take their shooter's colour (enemy shells stay white). */
  function shellColor(owner: number) {
    const i = infos.get(owner);
    return i?.kind === 'player' ? i.color : undefined;
  }
  // bullets: interpolate everyone else's, extrapolate our own from the freshest state
  const bullets: RBullet[] = [];
  const latest = snaps[snaps.length - 1];
  const ahead = Math.min(0.15, (performance.now() - latest.at) / 1000 + ping / 2000);
  for (const bl of latest.B.values()) {
    if (bl[6] !== myTankId) continue;
    bullets.push({ id: bl[0], x: bl[1] + bl[3] * ahead, y: bl[2] + bl[4] * ahead, vx: bl[3], vy: bl[4], rocket: !!(bl[5] & 1), heavy: !!(bl[5] & SHELL_HEAVY), ghost: !!(bl[5] & SHELL_GHOST), net: !!(bl[5] & SHELL_NET), bowl: !!(bl[5] & SHELL_BOWL), yoyo: !!(bl[5] & SHELL_YOYO), boom: !!(bl[5] & SHELL_BOOM), candy: !!(bl[5] & SHELL_CANDY), marble: !!(bl[5] & SHELL_MARBLE), bubble: !!(bl[5] & SHELL_BUBBLE), plane: !!(bl[5] & SHELL_PLANE), fold: !!(bl[5] & SHELL_FOLD), prism: prismOf(bl[5]), jug: jugOf(bl[5]), ball: !!(bl[5] & SHELL_BALL), snow: !!(bl[5] & SHELL_SNOW), leap: leapOf(bl[5]), owner: bl[6], color: shellColor(bl[6]) });
  }
  for (const ba of a.B.values()) {
    if (ba[6] === myTankId) continue;
    const bb = b.B.get(ba[0]);
    if (!bb) { bullets.push({ id: ba[0], x: ba[1] + ba[3] * u * DT * (b.k - a.k), y: ba[2] + ba[4] * u * DT * (b.k - a.k), vx: ba[3], vy: ba[4], rocket: !!(ba[5] & 1), heavy: !!(ba[5] & SHELL_HEAVY), ghost: !!(ba[5] & SHELL_GHOST), net: !!(ba[5] & SHELL_NET), bowl: !!(ba[5] & SHELL_BOWL), yoyo: !!(ba[5] & SHELL_YOYO), boom: !!(ba[5] & SHELL_BOOM), candy: !!(ba[5] & SHELL_CANDY), marble: !!(ba[5] & SHELL_MARBLE), bubble: !!(ba[5] & SHELL_BUBBLE), plane: !!(ba[5] & SHELL_PLANE), fold: !!(ba[5] & SHELL_FOLD), prism: prismOf(ba[5]), jug: jugOf(ba[5]), ball: !!(ba[5] & SHELL_BALL), snow: !!(ba[5] & SHELL_SNOW), leap: leapOf(ba[5]), owner: ba[6], color: shellColor(ba[6]) }); continue; }
    const bw = jumped(ba[1], ba[2], bb[1], bb[2], u);
    bullets.push({ id: ba[0], x: lerp(ba[1], bb[1], bw), y: lerp(ba[2], bb[2], bw), vx: bb[3], vy: bb[4], rocket: !!(ba[5] & 1), heavy: !!(ba[5] & SHELL_HEAVY), ghost: !!(ba[5] & SHELL_GHOST), net: !!(ba[5] & SHELL_NET), bowl: !!(ba[5] & SHELL_BOWL), yoyo: !!(ba[5] & SHELL_YOYO), boom: !!(ba[5] & SHELL_BOOM), candy: !!(ba[5] & SHELL_CANDY), marble: !!(ba[5] & SHELL_MARBLE), bubble: !!(ba[5] & SHELL_BUBBLE), plane: !!(ba[5] & SHELL_PLANE), fold: !!(ba[5] & SHELL_FOLD), prism: prismOf(ba[5]), jug: jugOf(ba[5]), ball: !!(ba[5] & SHELL_BALL), snow: !!(ba[5] & SHELL_SNOW), leap: leapOf(ba[5]), owner: ba[6], color: shellColor(ba[6]) });
  }
  renderer.syncBullets(bullets, dt);
  lastBullets = bullets;
  const mines: RMine[] = a.M.map((m) => ({ id: m[0], x: m[1], y: m[2], blink: !!m[3], seed: m[4] ? (m[4] - 1) / 10 : undefined, remote: m[6] === 1, egg: (m as number[])[8] === 1, box: m[7] ? m[7] - 1 : undefined }));
  renderer.syncMines(mines);
  lastMines = mines;
  const bonuses: RBonus[] = a.P.map((c) => {
    // crates move now and then (belts; « Le yo-yo de poche », iteration 81: hooked on a yo-yo): interpolated like the shells
    const cb = b.P.find((o) => o[0] === c[0]);
    let x = cb ? lerp(c[1], cb[1], u) : c[1], y = cb ? lerp(c[2], cb[2], u) : c[2];
    for (const bl of a.B.values()) { // hooked: it sits on a yo-yo in the snapshot, so it rides that yo-yo as drawn
      if (!(bl[5] & SHELL_YOYO) || Math.hypot(bl[1] - c[1], bl[2] - c[2]) > 0.3) continue;
      const yo = bullets.find((o) => o.id === bl[0]);
      if (yo) { x = yo.x; y = yo.y; }
      break;
    }
    return { id: c[0], x, y, kind: c[3], blink: !!c[4], gold: c[5] === 1 };
  });
  renderer.syncBonuses(bonuses);
  const flags: RFlag[] | undefined = ctfBases ? a.F.map((f) => ({ team: f[0], x: f[1], y: f[2], carrier: f[3], state: f[4], left: f[5] })) : undefined;
  if (flags) renderer.syncFlags(flags);
  if (currentMode === 'cachecache') renderer.syncHide(hideView, myTankId);
  if (currentMode === 'chaises') renderer.syncChairs(chairView?.chairs ?? [], chairView?.phase ?? 0, chairView ? Math.max(0, chairView.left - (phase === 'playing' ? (performance.now() - chairAt) / 1000 : 0)) : 0);
  if (currentMode === 'petard') renderer.syncPetard(petardHolder, petardHolder ? Math.max(0, petardFuse / 10 - (phase === 'playing' ? (performance.now() - petardAt) / 1000 : 0)) : 0, petardLen / 10);
  if (raceGates) {
    // « Le rallye » (iteration 82): my next arch glows in my colour, an arrow beside my tank points the way
    const me = raceProg.get(myTankId);
    renderer.syncRace(me && phase === 'playing' ? me.next : -1, infos.get(myTankId)?.color ?? RALLY_COLOR, myTankId, !!me && me.done === RALLY_TOTAL - 1, dt);
  }
  if (crownHome && a.C) renderer.syncCrown({ x: a.C[0], y: a.C[1], holder: a.C[2], state: a.C[3], left: a.C[4] / 10 });
  if (ballOn && a.O) {
    // « Le ballon » (iteration 55): it rolls between two snapshots like the tanks do
    const o = b.O ?? a.O;
    renderer.syncBall(lerp(a.O[0], o[0], u), lerp(a.O[1], o[1], u), dt);
  }
  if (billardOn) renderer.syncBilles(netBilleList(a.A, b.A, u), dt); // « Le billard » (iteration 106): the balls roll between two snapshots
  // « Les toupies » (iteration 87): they spin between two snapshots like the ball rolls
  renderer.syncTops(netTopList(a.Y, b.Y, u), dt);
  if (balloonsOn) renderer.syncLooseBalloons(netBalloonList(a.X, b.X, u), dt); // « Les baudruches » (iteration 98)
  // « Les moulins » (iteration 63): the sails turn between two snapshots like the turrets do
  if (a.R) { const rb = b.R ?? a.R; renderer.syncMills(a.R.map((v, i) => lerpAng(v, rb[i] ?? v, u)), dt); }
  // « Le phare » (iteration 73): the beams turn between two snapshots too
  if (a.K) { const kb = b.K ?? a.K; renderer.syncBeacons(a.K.map((v, i) => lerpAng(v, kb[i] ?? v, u)), dt); }
  // the Mortier's cannonballs (iteration 34): their time in the air runs on between two snapshots, like everything else
  const lobs: RLob[] = a.L.map((l) => ({ id: l[0], x0: l[1], y0: l[2], x1: l[3], y1: l[4], t: l[5] + u * DT * (b.k - a.k), dur: l[6], k: l[7], c: l[7] === LOB_GUN ? infos.get(l[8])?.color : undefined }));
  renderer.syncLobs(lobs);
  // « Le Meunier » (iteration 64): its clouds of flour, and its sacks in the air (their time runs on like the cannonballs')
  const sacks = a.V ? a.V.map((v, i) => (i % 7 === 5 ? v + u * DT * (b.k - a.k) : v)) : [];
  const flour: [number[], number[]] = [a.U ?? [], sacks];
  renderer.syncFlour(flour[0], flour[1], dt);
  renderer.syncRescues(latest.S ?? []); // « La relève » (iteration 66)
  rescueHint(latest.S, latest.T);
  syncPlanks(latest.W); // « Les renforts » (iteration 78)
  film.frame(dt, tanks, bullets, mines, bonuses, flags, lobs, flour);
  updateNameTags(tanks);
  updateTeamOnline(a);
  updateReticleOnline(latest);
  const myFlags = latest.T.get(myTankId)?.[5] ?? 0;
  renderBuffs(myFlags & 1 ? myFlags : 0);
}

/** « La relève » (iteration 66): tell a fallen player, once per fall, that a teammate can pick them up. */
let rescueSaid = false;
function rescueHint(S: number[] | undefined, T: Map<number, NetTank>) {
  let mine = false;
  if (S) for (let i = 0; i < S.length; i += 2) if (S[i] === myTankId) { mine = true; break; }
  if (mine && ![...T.values()].some((t) => t[0] !== myTankId && t[5] & 1 && infos.get(t[0])?.kind === 'player')) return; // nobody left standing to help
  if (mine && !rescueSaid) toast('Ton épave attend de l’aide : un coéquipier peut te relever en restant tout près !', 3600);
  rescueSaid = mine;
}

// « Les renforts » (iteration 78): the team's pile of planks in « Le siège » (shown on the fort's bar and on the building sites)
let plankPile = -1;
let plankHinted = false;
function syncPlanks(W: number[] | undefined) {
  plankPile = W ? W[0] : -1;
  renderer.syncPlanks(W?.slice(2), Math.max(0, plankPile), W?.[1] ?? PLANKS_PER_TURRET, PLANK_BLINK * 10);
}

const crateTips = new Set<BonusKind>();
/** « La Patineuse » (iteration 97): what you hear as she starts a pirouette. */
/** « Le Hérisson » (iteration 99): what you hear as it rolls up, as it unrolls, and as it dazes someone. */
/** « Le Farceur » (iteration 108): what you hear as a surprise box springs, and as the Farceur leaves one. */
/** « Le Clairon » (iteration 111): what you hear as it sounds the charge, and as it is silenced. */
/** « Le Souffleur » (iteration 114): what you hear as it blows, as a shell turns round in its gust, and as it is shot. */
/** « Le Vitrier » (iteration 116): what you hear as it plants a pane, and as its panes shatter. */
/** « Le Perroquet » (iteration 119): what you hear as it hears your shot, and as it repeats it. */
/** « Le Photographe » (iteration 120): what you hear as it poses, as the flash goes, as it is shot while posing, and the captions of its polaroids. */
/** « Le Plieur » (iteration 122): what you read as it folds, as its plane takes a tank as its prey, and as it is shot while folding. */
const FOLD_WORDS = ['Pli, repli…', 'Et je plie…', 'Un coin, un pli…'];
const FOLD_CHASE_WORDS = ['En chasse !', 'Cible !', 'Vroum…'];
const FOLD_CUT_WORDS = ['Froissé !', 'Pliage raté !', 'Déchiré !'];
const PHOTO_POSE_WORDS = ['Souriez !', 'Ne bougez plus !', 'Ouistiti !', 'Le petit oiseau !'];
const PHOTO_FLASH_WORDS = ['Clic-clac !', 'Flash !', 'Clic !'];
const PHOTO_CUT_WORDS = ['Raté, la photo !', 'Floue !', 'Pfft…'];
const PHOTO_CAPTIONS = ['Souvenir de la table', 'Pris sur le vif\u202f!', 'Ne bougez plus\u202f!', 'Trente-six chandelles', 'Tout sourire\u202f!', 'Clic-clac, merci\u202f!'];
/** The foe each Photographe frames (from its pose), to centre its picture. */
const photoFoes = new Map<number, number>();
let polaroidN = 0;

/** « Le Photographe » (iteration 120): its picture slides in at the right of the screen, as a polaroid that develops, then goes. */
function showPolaroid(x: number, y: number) {
  const shot = renderer.snapshot(x, y, 6);
  if (!shot) return;
  const box = $('#polaroids');
  for (const old of box.querySelectorAll('.polaroid:not(.out)')) { old.classList.add('out'); setTimeout(() => old.remove(), 500); }
  const el = document.createElement('div');
  el.className = 'polaroid';
  el.style.setProperty('--r', `${(polaroidN++ % 2 ? -1 : 1) * (3 + Math.random() * 4)}deg`);
  const img = document.createElement('img');
  img.alt = '';
  img.src = shot.toDataURL('image/jpeg', 0.85);
  const cap = document.createElement('span');
  cap.textContent = PHOTO_CAPTIONS[Math.floor(Math.random() * PHOTO_CAPTIONS.length)];
  el.append(img, cap);
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 500); }, 3400);
}

const PARROT_WORDS = ['Coco !', 'Coco ! Coco !', 'Bang, coco !', 'Répète !'];
const PARROT_ECHO_WORDS = ['Pan !', 'Et pan !', 'Pareil !'];
const PANE_WORDS = ['Clic, une vitre !', 'Et hop, une vitre !', 'Vitrier !'];
const PANE_BREAK_WORDS = ['Cling !', 'Patatras !', 'Gling !'];
const GUST_WORDS = ['Pfffff !', 'Fouuuh !', 'Coup de vent !', 'Ouste !'];
const GUST_TURN_WORDS = ['Demi-tour !', 'Soufflé !', 'Retour !'];
const GUST_CUT_WORDS = ['Pschiit…', 'À bout de souffle !', 'Fff… pfut.'];
const BUGLE_WORDS = ['Taratata !', 'À la charge !', 'Tsoin-tsoin !', 'En avant !'];
const BUGLE_CUT_WORDS = ['Couac !', 'Fin de la fanfare !', 'Couic !'];
const BOX_SPRING_WORDS = ['Surprise !', 'Coucou !', 'Poisson d’avril !', 'Attrapé !'];
/** « Le Traîneau » (iteration 115): what you hear as its bells ring, as it sets off, and as a present tumbles out of its sack. */
/** « Le Coucou » (iteration 124): what you hear as its bird sings, at midnight, and as a hit sets its clock back. */
const CK_SONG_WORDS = ['Coucou !', 'Cou-cou !', 'Coucou, c’est l’heure !'];
const CK_BACK_WORDS = ['Tic… tac… recule !', 'Retour en arrière !', 'On remonte le temps !'];
const SL_BELL_WORDS = ['Ding ding ding !', 'Dring dring !', 'Les grelots !'];
const SL_GO_WORDS = ['En route !', 'C’est la tournée !', 'Hue, les rennes !', 'Place, place !'];
const SL_GIFT_WORDS = ['Un vrai cadeau !', 'Oups, un paquet !', 'La hotte se vide !'];
const BOX_LAID_WORDS = ['Hé hé !', 'Un cadeau…', 'Pour toi !'];
/** « Le Bonhomme » (iteration 105): what you hear as it bursts out of its snowman. */
const SNOWGUY_OUT = ['Coucou !', 'Surprise !', 'Bouh !', 'C’était moi !'];
const HOG_CURL_WORDS = ['Roulé en boule !', 'Piquants !', 'En boule !'];
const HOG_BARE_WORDS = ['Tout nu !', 'Déroulé !', 'Plus de piquants !'];
const HOG_DAZE_WORDS = ['Aïe, ça pique !', 'Ouille !', 'Piqué !'];
/** « La Piñata » (iteration 100): what you hear as it is hit, and as it bursts. */
const GB_ARMS_WORDS = ['Boules de neige !', 'Bataille de neige !', 'Attrape !', 'Hop, hop, hop !'];
const GB_FALL_WORDS = [['Ma tête !', 'Attention, ça roule !', 'Boule perdue !'], ['Mon ventre !', 'Ça roule encore !', 'Gare à la boule !']];
const GP_TWIRL_WORDS = ['Ça tourne !', 'Et que ça tourne !', 'Youpi !', 'Tourne, tourne !'];
const GP_RING_WORDS = ['Bonbons pour tous !', 'Une couronne !', 'Servez-vous !', 'Pluie de bonbons !'];
const PIN_HIT_WORDS = ['Bonbons !', 'Des bonbons !', 'Ça secoue !', 'Encore !'];
const PIN_BURST_WORDS = ['Surprise !', 'Hourra !', 'Youpi !', 'Joyeux centième !'];
const SKATE_SPIN_WORDS = ['Pirouette !', 'Et un tour !', 'Tournez !', 'Hop, pirouette !'];
/** « Le Scarabée » (iteration 94): what you hear as it digs in, and as it comes out. */
const SCARAB_DIG = ['Scrouitch !', 'Il s’enfouit !', 'Fffrrt !'];
const SCARAB_OUT = ['Coucou !', 'Surprise !', 'Pop !'];
/** « Le Kangourou » (iteration 90): what it shouts as it throws. */
const ROO_SHOUTS = ['Boing !', 'Hop là !', 'Et hop !', 'Attrape !'];
let boomHinted = false; // « Le Boomerang » (iteration 89): the first catch explains it
let myBoom = false; // and my tank throws boomerangs this mission
let myObus = false; // « L’Obusier » (iteration 95): my tank lobs cannonballs this mission
const REPEL_SHOUTS = ['Dévié !', 'Zwing !', 'Pas par ici !', 'Repoussé !']; // « L’Aimant de poche » (iteration 104)
const TROMB_SHOUTS = ['Pof !', 'Gerbe !', 'Billes !', 'Tac-tac-tac !'];
let myTromb = false; // « Le Tromblon » (iteration 103): my tank sprays marbles this mission
let trombHinted = false; // and the first spray explains it
let myBulles = false; // « Le Lance-bulles » (iteration 112): my tank blows soap bubbles this mission
let myAvion = false; // « L’Avion en papier » (iteration 121): my tank launches paper planes this mission
let planeHinted = false; // and the first one explains how to fly it
let myBalle = false; // « La Balle magique » (iteration 127): my tank fires rubber balls that go by hops this mission
let balleHinted = false; // and the first one explains where they hit
const BALL_SHOUTS = ['Boing !', 'Boing boing !', 'Hop là !', 'Rebondis !'];
const PLANE_SHOUTS = ['Fiouuu !', 'Décollage !', 'En vol !', 'Zou !'];
const CRUMPLE_SHOUTS = ['Froissé !', 'Crac !', 'Chiffonné !', 'Aïe, le mur !'];
const PLANE_COLOR = 0xf4ecd6;
let bubbleHinted = false; // and the first one that swallows a foe explains it
let bubbledHinted = false; // and the first time I am swallowed myself
const BLOW_SHOUTS = ['Bloup !', 'Plop !', 'Bulle !', 'Fiou !'];
const TRAP_SHOUTS = ['Dans la bulle !', 'Emballé !', 'Bloup ! Coincé !', 'Il flotte !'];
const POP_SHOUTS = ['Pop !', 'Ploc !', 'Éclaté !', 'Pschitt !'];
const BUBBLE_COLOR = 0x8fdcff;
let obusHinted = false; // and the first one that lands explains it
let lastAimAt: { x: number; y: number } | null = null; // where the mouse (or the aiming finger) points on the table
const CATCH_WORDS = ['Rattrapé !', 'Hop !', 'Au bercail !', 'Retour à l’envoyeur !'];
/** « La glace qui craque » (iteration 101): when the last written sound of the ice was shown, and which. */
let iceSaidAt = 0, iceSaid = 0;
function handleEvent(e: GameEvent, audible: boolean) {
  if (!reel) film.event(e); // « Le ralenti » (iteration 32): everything that happens goes on film
  if (online) { eventLog.push([Math.round(renderTick), ...e]); if (eventLog.length > 60) eventLog.shift(); }
  switch (e[0]) {
    case 'shot':
      if (e[5] === myTankId && online) break;
      renderer.muzzle(e[1], e[2], e[3], !!(e[4] & 1), e[5]);
      if (audible) { if (e[4] & SHELL_JUGGLE) sfx.juggle(JUG_THROW); else if (e[4] & SHELL_BALL) sfx.boing(3); else if (e[4] & SHELL_PLANE) sfx.plane(0); else if (e[4] & SHELL_BUBBLE) sfx.bubble(0); else if (e[4] & SHELL_MARBLE) sfx.marbles(0); else if (e[4] & SHELL_BOOM) sfx.boomerang(0); else if (e[4] & SHELL_YOYO) sfx.yoyo(0); else if (e[4] & SHELL_BOWL) sfx.bowl(); else if (e[4] & SHELL_NET) sfx.cast(); else if (e[4] & SHELL_HEAVY) sfx.heavyShot(); else sfx.shot(!!(e[4] & 1)); if (e[4] & SHELL_GHOST) sfx.ghostShot(); }
      if (e[4] & SHELL_BOWL) floater(e[1], e[2], 'Et une boule !', enemyColor('bowler')); // « Le Quilleur » (iteration 77)
      if (e[4] & SHELL_PLANE && Math.random() < 0.3) floater(e[1], e[2], PLANE_SHOUTS[Math.floor(Math.random() * PLANE_SHOUTS.length)], infos.get(e[5])?.color ?? PLANE_COLOR); // « L’Avion en papier » (iteration 121)
      if (e[4] & SHELL_BUBBLE) { renderer.bubbleBlow(e[1], e[2], e[3], infos.get(e[5])?.color ?? 0xffffff); if (Math.random() < 0.3) floater(e[1], e[2], BLOW_SHOUTS[Math.floor(Math.random() * BLOW_SHOUTS.length)], BUBBLE_COLOR); } // « Le Lance-bulles » (iteration 112)
      if (e[4] & SHELL_MARBLE) { renderer.marbleSpray(e[1], e[2], e[3], infos.get(e[5])?.color ?? 0xffffff); if (Math.random() < 0.4) floater(e[1], e[2], TROMB_SHOUTS[Math.floor(Math.random() * TROMB_SHOUTS.length)], infos.get(e[5])?.color ?? FLOAT_COLOR); } // « Le Tromblon » (iteration 103): a puff from the flared barrel, and its written sound
      if (e[4] & SHELL_BOOM && renderer.tankKind(e[5]) === 'kangaroo') { renderer.rooThrow(e[5]); if (audible) sfx.roo(); if (Math.random() < 0.45) floater(e[1], e[2], ROO_SHOUTS[Math.floor(Math.random() * ROO_SHOUTS.length)], ROO_RED); } // « Le Kangourou » (iteration 90)
      if (e[4] & SHELL_YOYO && Math.random() < 0.35) floater(e[1], e[2], Math.random() < 0.5 ? 'Yo !' : 'Yo-yo !', YOYO_RED); // « Le Yo-yo » (iteration 80)
      if (e[4] & SHELL_NET) { const trawl = renderer.tankKind(e[5]) === 'trawler'; floater(e[1], e[2], trawl ? 'Coup de filet !' : 'Hop, le filet !', enemyColor(trawl ? 'trawler' : 'fisher')); }
      break;
    case 'net': { // « Le Pêcheur » (iteration 74): [x, y, tankId, pecheurId] caught in a net
      const me = online && e[3] === myTankId;
      const trawl = e[5] === 1; // « Le Chalutier » (iteration 75): its trawl swept over that tank
      floater(e[1], e[2] - 0.5, trawl ? (me ? 'Pris dans le chalut !' : 'Dans le chalut !') : me ? 'Pris dans le filet !' : 'Dans le filet !', FLOAT_COLOR);
      renderer.bonusBurst(e[1], e[2], NET_COLOR);
      if (audible) sfx.netted(me);
      if (me) {
        controls.rumble(0.6, 220);
        if (trawl && !trawlHinted) { trawlHinted = true; toast('Ramassé par le chalut ! Le Chalutier traîne son filet derrière lui : ne reste pas dans son sillage, passe-lui devant ou sur le côté.', 5200); }
        else if (!trawl && !netHinted) { netHinted = true; toast(`Pris dans le filet du Pêcheur : ${NET_TIME.toLocaleString('fr-FR')} seconde${NET_TIME >= 2 ? 's' : ''} sans bouger ni tirer… et ses amis en profitent ! La prochaine fois, esquive : le filet vole lentement, et un obus le déchire en plein vol.`, 5200); }
      }
      break;
    }
    case 'strike': { // « Le Quilleur » (iteration 77): [x, y, tankId, n] its ball rolls into that tank (n knocked down so far, 0 if it held)
      const me = online && e[3] === myTankId;
      renderer.skittles(e[1], e[2]);
      if (e[4] > 0) floater(e[1], e[2] - 0.6, e[4] >= 3 ? 'Strike !' : e[4] === 2 ? 'Doublé !' : me ? 'Renversé !' : 'Quille !', PIN_RED);
      if (audible) sfx.strike(e[4]);
      if (me && e[4] > 0 && !bowlHinted) { bowlHinted = true; setTimeout(() => toast('Renversé par la boule du Quilleur ! Elle roule lentement mais ne s’arrête pas : écarte-toi de sa ligne, et ne compte pas sur tes obus, elle les avale. Une mine, ou un obus de « Gros calibre », la fend en deux.', 5600), 900); }
      break;
    }
    case 'split':
      if (e[3] === 1) { renderer.snowPuff(e[1], 0.3, e[2], 34); if (audible) sfx.gsnow(4); break; } // « Le Grand Bonhomme » (iteration 107): a ball of snow bursts
      renderer.splitBall(e[1], e[2]);
      if (audible) sfx.split();
      break;
    case 'launch': // « Le Lanceur » (iteration 88): [x, y, tankId, angle, what] 0 it pulls the cord, 1 the top flies, 2 it had no room
      renderer.launchFx(e[1], e[2], e[3], e[5]);
      if (e[5] === 0) { if (audible) sfx.launch(0); if (Math.random() < 0.6) floater(e[1], e[2], 'Zzziiip !', LAUNCH_PINK); }
      else if (e[5] === 1) { if (audible) sfx.launch(1); if (Math.random() < 0.4 || renderer.tankKind(e[3]) === 'spinner') floater(e[1], e[2], renderer.tankKind(e[3]) === 'spinner' ? 'Et que ça tourne… en gerbe !' : 'Et que ça tourne !', LAUNCH_PINK); }
      break;
    case 'shear': // « Le Jardinier » (iteration 86): [cx, cy, tankId, what] 0 its shears open on that hedge, 1 clic clac, 2 dropped
      renderer.shear(e[1], e[2], e[3], e[4]);
      if (e[4] === 0) { if (audible) sfx.shear(0); if (Math.random() < 0.5) floater(e[1] + 0.5, e[2] + 0.5, Math.random() < 0.5 ? 'Je te vois !' : 'Un brin de taille…', SHEAR_HANDLE); }
      else if (e[4] === 1) { if (audible) sfx.shear(1); floater(e[1] + 0.5, e[2] + 0.5, 'Clic clac !', SHEAR_HANDLE); }
      break;
    case 'gnaw': // « Le Castor » (iteration 83): [cx, cy, tankId, what] 0 its teeth go into that cork block, 1 the block is gone, 2 it stopped
      if (e[4] === 0) {
        renderer.gnawStart(e[1], e[2], e[3]);
        if (audible) sfx.gnaw(0);
        if (Math.random() < 0.5) floater(e[1] + 0.5, e[2] + 0.5, Math.random() < 0.5 ? 'Crr crr…' : 'Miam, du liège !', BEAVER_TOOTH);
      } else {
        renderer.gnawStop(e[1], e[2], e[3], e[4] === 1);
        if (e[4] === 1) { if (audible) sfx.gnaw(1); floater(e[1] + 0.5, e[2] + 0.5, 'Crac !', BEAVER_TOOTH); }
      }
      break;
    case 'yoyo': // « Le Yo-yo » (iteration 80): [x, y, tankId, what] 0 its yo-yo turns round on the string, 1 it is back in the barrel
      // « Le yo-yo de poche » (iteration 81): 2 it hooks a bonus crate, 3 a Yo-yo brings one home and swallows it
      if (e[4] >= 2) {
        renderer.yoyoTurn(e[1], e[2]);
        if (audible) sfx.yoyo(3);
        floater(e[1], e[2] - 0.4, e[4] === 2 ? 'Accrochée !' : 'Chipée !', e[4] === 2 ? BONUS_INFO.yoyo.color : enemyColor('yoyo'));
        break;
      }
      if (audible) sfx.yoyo(e[4] === 1 ? 2 : 1);
      if (e[4] === 0) renderer.yoyoTurn(e[1], e[2]);
      break;
    case 'boomerang': { // « Le Boomerang » (iteration 89): [x, y, tankId, what] 0 it turns home, 1 its tank catches it
      const me = online && e[3] === myTankId;
      if (e[4] === 0) { renderer.boomTurn(e[1], e[2]); if (audible) sfx.boomerang(1); break; }
      renderer.boomCatch(e[1], e[2], renderer.tankColor(e[3]));
      if (audible) sfx.boomerang(2);
      if (me || !online || Math.random() < 0.3) floater(e[1], e[2] - 0.4, me && !boomHinted ? 'Rattrapé !' : CATCH_WORDS[Math.floor(Math.random() * CATCH_WORDS.length)], BOOM_TIP);
      if (me && !boomHinted) { boomHinted = true; setTimeout(() => toast('Rattrapé ! Ton boomerang revient toujours vers toi, et il ne peut pas te toucher. Vise avec la souris : il part un peu sur le côté, décrit une courbe et passe exactement sous ton viseur avant de rentrer. Parfait pour frapper derrière un mur !', 6400), 500); }
      break;
    }
    case 'tonk':
      renderer.tonk(e[1], e[2]);
      floater(e[1], e[2] - 0.3, 'Tonk !', enemyColor('bowler'));
      if (audible) sfx.tonk();
      break;
    case 'unnet':
      renderer.unnet(e[1], e[2]);
      floater(e[1], e[2] - 0.5, 'Libre !', NET_COLOR);
      if (audible) sfx.unnet();
      break;
    case 'snag':
      renderer.snag(e[1], e[2], e[3]);
      break;
    case 'abra': // « L’Illusionniste » (iteration 58) raises its wand
      floater(e[1], e[2], 'Abracadabra !', enemyColor('conjurer'));
      if (audible) sfx.abra();
      break;
    case 'conjure':
      renderer.conjure(e[1], e[2], (e as number[]).slice(4));
      if (audible) sfx.conjure();
      break;
    case 'swap': // « Le Grand Illusionniste » (iteration 60): hit, it swaps places with one of its mirages
      renderer.swapPuff(e[1], e[2], e[3], e[4]);
      floater(e[3], e[4], 'Escamoté !', enemyColor('magus'));
      if (audible) sfx.conjure();
      break;
    case 'poof':
      renderer.starPuff(e[1], e[2], e[3] === 0 ? 1 : 0.45);
      if (e[3] === 0) floater(e[1], e[2], 'Pouf !', enemyColor('conjurer'));
      if (audible) sfx.poof(e[3] === 0);
      break;
    case 'bounce':
      renderer.spark(e[1], e[2]);
      if (audible) sfx.bounce();
      break;
    case 'pop':
      renderer.pop(e[1], e[2]);
      if (audible) sfx.pop();
      break;
    case 'brolly': // « Le Parapluie » (iteration 110): [x, y, tankId] a shell bounces off the canopy of an umbrella
      renderer.brolly(e[3], e[1], e[2]);
      if (audible) sfx.brolly();
      floater(e[1], e[2], BROLLY_SHOUTS[Math.floor(Math.random() * BROLLY_SHOUTS.length)], BONUS_INFO.umbrella.color);
      if (online && e[3] === myTankId) controls.rumble(0.35, 80);
      break;
    case 'repel': // « L’Aimant de poche » (iteration 104): [x, y, tankId] a field bends a foe's shell away
      renderer.repelSpark(e[1], e[2]);
      if (audible) sfx.repel();
      if (Math.random() < 0.55) floater(e[1], e[2], REPEL_SHOUTS[Math.floor(Math.random() * REPEL_SHOUTS.length)], BONUS_INFO.magnet.color);
      if (online && e[3] === myTankId) controls.rumble(0.25, 60);
      break;
    case 'plane': { // « L’Avion en papier » (iteration 121): [x, y, tankId, what]
      const [, x, y, who, what] = e;
      const col = infos.get(who)?.color ?? PLANE_COLOR;
      if (what === 0) { renderer.planeLand(x, y, col); if (audible) sfx.plane(2); if (Math.random() < 0.4) floater(x, y - 0.3, 'Atterrissage…', PLANE_COLOR); }
      else if (what === 2) { renderer.planeLand(x, y, col); floater(x, y - 0.3, 'Livraison !', col); } // (iteration 122) it picked up a crate for its pilot
      else { renderer.planeCrumple(x, y, col); if (audible) sfx.plane(1); if (Math.random() < 0.5) floater(x, y - 0.3, CRUMPLE_SHOUTS[Math.floor(Math.random() * CRUMPLE_SHOUTS.length)], PLANE_COLOR); }
      break;
    }
    case 'bubble': { // « Le Lance-bulles » (iteration 112): [x, y, tankId, what, blowerId?]
      const [, x, y, who, what] = e;
      const me = online && who === myTankId;
      if (what === 0) { // that tank is swallowed
        renderer.bubbleBurst(x, y, BUBBLE_COLOR, true);
        floater(x, y - 0.5, me ? 'Pris dans une bulle !' : TRAP_SHOUTS[Math.floor(Math.random() * TRAP_SHOUTS.length)], BUBBLE_COLOR);
        if (audible) sfx.bubble(2);
        if (me) {
          controls.rumble(0.4, 160);
          if (!bubbledHinted) { bubbledHinted = true; toast(`Te voilà dans une bulle de savon : ${BUBBLE_TRAP.toLocaleString('fr-FR')} secondes sans rouler ni tirer… et la moindre bulle ou le moindre obus la fait éclater, toi avec ! Une bulle vole lentement : esquive-la, ou crève-la d’un obus.`, 6200); }
        } else if (online && e[5] === myTankId && !bubbleHinted) {
          bubbleHinted = true;
          setTimeout(() => toast('Emballé ! Ta bulle ne détruit pas : elle emprisonne. Le tank pris flotte sans bouger ni tirer… et ta deuxième bulle (ou n’importe quel obus) le fait éclater pour de bon.', 6400), 300);
        }
      } else if (what === 1) { // a bubble bursts in the air
        renderer.bubbleBurst(x, y, infos.get(who)?.color ?? BUBBLE_COLOR, false);
        if (audible) sfx.bubble(1);
      } else if (what === 2) { // that tank's bubble bursts by itself: free
        renderer.bubbleBurst(x, y, BUBBLE_COLOR, true);
        floater(x, y - 0.5, me ? 'Libre !' : 'Pop… libre !', BUBBLE_COLOR);
        if (audible) sfx.bubble(1);
      } else { // a second bubble pops it for good
        renderer.bubbleBurst(x, y, BUBBLE_COLOR, true);
        floater(x, y - 0.6, POP_SHOUTS[Math.floor(Math.random() * POP_SHOUTS.length)], BUBBLE_COLOR);
        if (audible) sfx.bubble(3);
      }
      break;
    }
    case 'marble': // « Le Tromblon » (iteration 103): [x, y, tankId] a marble rolls to a stop and pops
      renderer.marbleStop(e[1], e[2], infos.get(e[3])?.color ?? 0xffffff);
      if (audible) sfx.marbles(1);
      if (online && e[3] === myTankId && !trombHinted) {
        trombHinted = true;
        setTimeout(() => toast(`Le Tromblon crache une gerbe de billes qui roulent vite… et s’arrêtent au bout de ${Math.round(MARBLE_REACH)} cases environ. Approche-toi pour faire mouche : une seule gerbe à la fois !`, 6400), 400);
      }
      break;
    case 'plank': { // « Les renforts » (iteration 78): [x, y, tankId, pile, what]
      const [, x, y, who, pile, what] = e;
      const me = online && who === myTankId;
      if (what === 0) {
        floater(x, y - 0.4, `Planche ! ${pile} / ${PLANKS_PER_TURRET}`, 0xffd27a);
        if (audible || attract) sfx.plank(Math.max(1, Math.min(3, pile)));
        if (me && !plankHinted) { plankHinted = true; toast(`Une planche ! Chaque ennemi abattu en lâche une (un boss, trois). Avec ${PLANKS_PER_TURRET} planches, l’équipe bâtit une tourelle en bois sur un chantier autour du fort : elle tire toute seule. Ramasse-les vite, elles pourrissent !`, 6000); }
      } else if (what === 1) {
        renderer.raiseBurst(x, y);
        floater(x, y - 0.6, 'Tourelle bâtie !', 0xffd27a);
        if (audible || attract) sfx.raise();
        if (online && audible) toast('Une tourelle se dresse près du fort ! Elle vise et tire toute seule, et encaisse trois coups. Tes obus ne lui font rien.', 3600);
      } else if (what === 2) {
        renderer.raiseBurst(x, y);
        floater(x, y - 0.7, `Le fort est réparé : +${FORT_MEND}`, 0xffd27a);
        if (audible || attract) sfx.mend();
      } else if (what === 4) renderer.pop(x, y);
      break;
    }
    case 'boom':
      if (online && audible && currentMode === 'drapeau' && e[3] === myTankId) toast(`Touché ! Retour à la base dans ${CTF_RESPAWN} secondes…`, 2600);
      if (online && audible && currentMode === 'caisses' && e[3] === myTankId) toast(`Touché ! Retour dans ton coin dans ${HUNT_RESPAWN_TXT} secondes…`, 2400);
      if (online && audible && currentMode === 'couronne' && e[3] === myTankId) toast(`Touché ! Retour dans ton coin dans ${CROWN_RESPAWN_TXT} secondes…`, 2400);
      if (online && audible && currentMode === 'peinture' && e[3] === myTankId) toast(`Touché ! Retour dans ton coin dans ${PAINT_RESPAWN_TXT} secondes… pendant ce temps, ta couleur recule.`, 2600);
      if (online && audible && currentMode === 'rallye' && e[3] === myTankId) toast(`Touché ! Tu repars de ta dernière arche dans ${RALLY_RESPAWN_TXT} secondes…`, 2400);
      if (online && audible && currentMode === 'flipper' && e[3] === myTankId) toast(`Touché ! Retour dans ton coin dans ${FLIP_RESPAWN_TXT} secondes… et ${FLIP_KILL} points pour qui t’a eu.`, 2400);
      if (online && audible && currentMode === 'curling' && e[3] === myTankId) toast(`Touché ! Retour dans ton coin dans ${CURL_RESPAWN_TXT} secondes… tes pierres, elles, restent sur la glace.`, 2400);
      if (online && audible && currentMode === 'billard' && e[3] === myTankId) toast(`Touché ! Retour dans ton coin dans ${BILLARD_RESPAWN_TXT} secondes… tes points, eux, restent au tableau.`, 2400);
      if (online && audible && currentMode === 'ballon' && e[3] === myTankId) toast(`Touché ! Retour sur ton terrain dans ${BALL_RESPAWN_TXT} secondes…`, 2400);
      if (online && audible && currentMode === 'siege' && e[3] === myTankId) toast(`Touché ! Retour près du fort dans ${SIEGE_RESPAWN} secondes… tiens bon !`, 2400);
      if (renderer.tankKind(e[3]) === 'turret') floater(e[1], e[2] - 0.5, 'Tourelle à terre !', 0xff8a5c); // « Les renforts » (iteration 78): its site waits for new planks
      if (renderer.tankKind(e[3]) === 'fort') {
        // « Le siège » (iteration 76): the fort falls in a chain of blasts, its planks fly
        renderer.explosion(e[1], e[2], true, FORT_COLOR);
        for (let i = 1; i <= 4; i++) setTimeout(() => renderer.explosion(e[1] + (Math.random() - 0.5) * 1.8, e[2] + (Math.random() - 0.5) * 1.8, false, i % 2 ? 0xd2483c : FORT_COLOR), i * 200);
        floater(e[1], e[2] - 0.6, 'Le fort est tombé !', 0xff8a5c);
        if (audible || attract) { sfx.boom(true); setTimeout(() => sfx.boom(true), 300); setTimeout(() => sfx.horn(true), 600); }
      } else if (isBossKind(renderer.tankKind(e[3]) ?? '')) {
        // the boss goes down in a chain of blasts
        const kind = renderer.tankKind(e[3])!;
        renderer.explosion(e[1], e[2], true, renderer.tankColor(e[3]));
        for (let i = 1; i <= 3; i++) setTimeout(() => renderer.explosion(e[1] + (Math.random() - 0.5) * 1.4, e[2] + (Math.random() - 0.5) * 1.4, false, kind === 'drill' ? 0x8a5a33 : kind === 'thunder' ? 0x8fc0ff : kind === 'sower' ? 0x7fd05a : kind === 'bombard' ? 0xc9a66b : kind === 'train' ? 0x8a8a8a : kind === 'magus' ? 0xc9a7f2 : kind === 'windmill' ? 0xf2e6c6 : kind === 'trawler' ? 0x9fd8e8 : kind === 'plow' ? 0xffffff : kind === 'spinner' ? 0x3d7bff : 0xf2c14e), i * 180);
        if (kind === 'cuckoo') { renderer.cuckooFall(e[1], e[2]); floater(e[1], e[2] - 0.8, 'Bonne année !', CK_GOLD); if (audible) setTimeout(() => sfx.cuckoo(5), 200); } // « Le Coucou » (iteration 124): its bird flies off, fireworks
        if (kind === 'sleigh') { renderer.sleighFall(e[1], e[2]); if (audible) setTimeout(() => sfx.sleigh(5), 200); } // « Le Traîneau » (iteration 115): its runners fly off, the reindeer bolt
        if (kind === 'bigsnowman') { renderer.gbMelt(e[1], e[2]); if (audible) setTimeout(() => sfx.gsnow(1), 200); } // « Le Grand Bonhomme » (iteration 107): it melts into a heap of snow
        if (kind === 'bigpinata') { renderer.gpFall(e[1], e[2], e[3]); if (audible) setTimeout(() => sfx.pinata(1), 200); } // « La Grande Piñata » (iteration 102): the rope snaps, its cones scatter
        if (kind === 'spinner') { renderer.spinnerFall(e[1], e[2]); if (audible) setTimeout(() => sfx.top(4), 300); } // « Le Grand Lanceur » (iteration 92): its tops scatter, the giant one rolls away
        if (kind === 'plow') { renderer.plowFall(e[1], e[2]); if (audible) setTimeout(() => sfx.plow(3), 250); } // « Le Chasse-neige » (iteration 84): its blade and cab fly apart in the snow
        if (kind === 'trawler') { renderer.trawlerFall(e[1], e[2]); if (audible) setTimeout(() => sfx.horn(true), 300); } // « Le Chalutier » (iteration 75): its floats fly, a last sad toot
        if (kind === 'windmill') { renderer.millFall(e[1], e[2]); if (audible) setTimeout(() => sfx.flour(false), 300); } // « Le Grand Moulin » (iteration 65): its sails fly off, a great puff of flour
        if (kind === 'magus') { renderer.doves(e[1], e[2]); renderer.starPuff(e[1], e[2], 1.6); if (audible) setTimeout(() => sfx.tada(), 420); } // « Le Grand Illusionniste » (iteration 60): doves fly out of its hat
        floater(e[1], e[2], `${specOf(kind).label} ${kind === 'bigpinata' || kind === 'bigturtle' ? 'vaincue' : 'vaincu'} !`, 0xf2c14e);
        if (audible) { sfx.boom(true); setTimeout(() => sfx.boom(false), 250); }
        if (online && bossFight) setMusicIntensity(1);
      } else {
        renderer.explosion(e[1], e[2], false, renderer.tankColor(e[3]));
        if (audible) sfx.boom(false);
        if (renderer.tankKind(e[3]) === 'artificer') { // « L’Artificier » (iteration 71): its rack of rockets goes up in a little firework
          renderer.fireworks(e[1], e[2]);
          if (audible) for (let i = 0; i < 3; i++) setTimeout(() => sfx.firework(), 380 + i * 230);
        }
      }
      if (e[3] === myTankId && online) { toast('Détruit !', 1500); controls.rumble(1, 320); }
      break;
    case 'gulp': // « Les sables mouvants » (iteration 59): 0 a mine swallowed, 1 a tank half sunk
      renderer.gulp(e[1], e[2], e[3]);
      if (e[3] === 1) floater(e[1], e[2], e[4] === myTankId && online ? 'Tu t’enlises !' : 'Glub !', 0xc98a3e);
      else floater(e[1], e[2], 'Avalée !', 0xc98a3e);
      if (audible) sfx.gulp(e[3]);
      if (e[3] === 1 && e[4] === myTankId && online) controls.rumble(0.4, 200);
      break;
    case 'ko': // who did it (iteration 32): the film keeps it for the replay's caption
      if (e[3] === KO_QUICK) { // « Les sables mouvants » (iteration 59)
        const p = renderer.swallow(e[1]);
        if (p) floater(p[0], p[1], 'Englouti !', 0xc98a3e);
        if (audible) sfx.gulp(2);
      }
      if (e[1] === reelWanted && !online) { reelWanted = -1; queueReel(true); }
      break;
    case 'mineSet':
      if (audible) { sfx.mineSet(); if (e[3]) sfx.remoteSet(); }
      break;
    case 'detonate': // « Détonateur » (iteration 52): its owner pressed the button
      renderer.detonate(e[1], e[2]);
      if (audible) sfx.detonate();
      break;
    case 'ghost': // « Passe-muraille » (iteration 52): a ghost shell goes into a wall (0), comes out (1) or fades inside (2)
      renderer.ghostPuff(e[1], e[2], e[3]);
      if (audible && e[3] === 0) sfx.ghostPass();
      break;
    case 'ff': {
      const victim = tankName(e[3]), killer = tankName(e[4]);
      floater(e[1], e[2], e[3] === e[4] ? 'Oups !' : 'Tir ami !', 0xc77dff);
      if (online && victim && killer) toast(e[3] === e[4] ? `${victim} s’est fait sauter tout seul…` : `${killer} a détruit ${victim} !`, 2600);
      break;
    }
    case 'mboom':
      renderer.explosion(e[1], e[2], true);
      if (e[3]) {
        // a seed of the Semeur bursts (iteration 25): a much wider blast
        renderer.seedBurst(e[1], e[2], e[3]);
        floater(e[1], e[2], 'Pataboum !', 0x7fd05a);
        if (audible) sfx.seedBurst();
      } else if (audible) sfx.boom(true);
      break;
    case 'sow':
      renderer.sow(e[1], e[2], e[3]);
      floater(e[1], e[2], 'Il sème !', enemyColor('sower'));
      if (audible) sfx.sow(e[4]);
      break;
    case 'juggle': // « Le Jongleur » (iteration 128): a ball tossed up (0), thrown (1), caught back (2), its balls dropping (3)
      renderer.juggle(e[1], e[2], e[3], e[4]);
      if (e[3] === JUG_THROW && Math.random() < 0.3) floater(e[1], e[2], JUG_SHOUTS[Math.floor(Math.random() * JUG_SHOUTS.length)], JUG_BALLS[Math.floor(Math.random() * 3)]);
      if (e[3] === JUG_CAUGHT) floater(e[1], e[2], 'Rattrapé !', JUG_BALLS[1]);
      if (audible && (e[3] === JUG_TOSSED || e[3] === JUG_CAUGHT || e[3] === JUG_DROP)) sfx.juggle(e[3]);
      break;
    case 'prism': // « Le Prisme » (iteration 126): a beam splits in three at its first ricochet
      renderer.prismSplit(e[1], e[2]);
      if (Math.random() < 0.3) floater(e[1], e[2], PRISM_SHOUTS[Math.floor(Math.random() * PRISM_SHOUTS.length)], PRISM_RAYS[Math.floor(Math.random() * 3)]);
      if (audible) sfx.prism();
      break;
    case 'boing': { // « La Balle magique » (iteration 127): [x, y, what, lx, ly, tankId] a rubber ball springs (0), lands (1), pops (2)
      const c = infos.get(e[6])?.color ?? 0xe84a4a;
      if (e[3] === 0) {
        renderer.ballSpring(e[1], e[2], e[4], e[5], c);
        if (Math.random() < 0.12) floater(e[1], e[2], BALL_SHOUTS[Math.floor(Math.random() * BALL_SHOUTS.length)], c);
      } else renderer.ballTouch(e[1], e[2], c, e[3] === 2);
      if (audible) sfx.boing(e[3]);
      break;
    }
    case 'ramp': // « Les tremplins » (iteration 125): a shell takes off from a ramp (0, it lands at (e[4], e[5])), or lands (1)
      if (e[3] === 0) {
        renderer.rampTakeoff(e[1], e[2], e[4], e[5]);
        if (Math.random() < 0.35) floater(e[1], e[2], RAMP_SHOUTS[Math.floor(Math.random() * RAMP_SHOUTS.length)], 0xffc94a);
      } else renderer.rampLand(e[1], e[2]);
      if (audible) sfx.ramp(e[3]);
      break;
    case 'keg': // « Les tonneaux » (iteration 118): a keg is lit (0), or bursts (1: its cell is floor, the blast comes as an 'mboom')
      if (e[3] === 0) {
        renderer.kegLit(e[1], e[2]);
        if (e[5] <= 1) floater(e[1] + 0.5, e[2] + 0.5, 'Pschhh…', 0xffb43d);
        if (audible) sfx.kegFuse();
      } else {
        renderer.kegBurst(e[1], e[2], e[5]);
        if (e[5] !== 2) floater(e[1] + 0.5, e[2] + 0.5, e[5] >= 3 ? `Badaboum ×${e[5]} !` : 'Badaboum !', 0xff7a3d); // (the second of a chain says nothing: the words would pile up)
        if (audible) sfx.kegBurst(e[5]);
      }
      break;
    case 'block':
      if (renderer.hasSnowman(e[1], e[2])) { // « Les bonshommes de neige » (iteration 53): it falls into a heap of snow
        renderer.removeBlock(e[1], e[2]);
        if (audible) sfx.snowFall();
        break;
      }
      renderer.removeBlock(e[1], e[2]);
      if (audible) sfx.block();
      break;
    case 'snowman': // a shell knocked its head off (iteration 53)
      renderer.knockSnowman(e[1], e[2], e[3], e[4]);
      floater(e[1] + 0.5, e[2] + 0.5, 'Pouf !', 0xbfe3ff);
      if (audible) sfx.snowHit();
      break;
    case 'sack': // « Le Meunier » (iteration 64): it throws a sack of flour
      if (audible) sfx.sack();
      break;
    case 'sackhit': // « Le Grand Moulin » (iteration 65): a shell bursts a sack of flour in the air
      floater(e[1], e[2] - 0.5, 'En plein vol !', 0xfff6de);
      if (audible) sfx.bounce();
      break;
    case 'flour': // the sack bursts into a cloud (1: a blast blows a cloud away)
      renderer.flourBurst(e[1], e[2], e[3] === 1);
      if (e[3] !== 1) floater(e[1], e[2], 'Pouf !', 0xfff6de);
      else if (Math.random() < 0.6) floater(e[1], e[2], 'Envolée !', 0xfff6de);
      if (audible) sfx.flour(e[3] === 1);
      break;
    case 'lob': // « Le Mortier » (iteration 34): the barrel thumps, the cannonball is on its way (its ring shows where)
      renderer.lobShot(e[6], e[1], e[2], e[3], e[4]);
      // the Bombardier's barrage (iteration 35) fires a whole row in one go: one thump is enough
      if (audible && !(online && myObus && e[6] === myTankId) && performance.now() - lastLobSound > 90) { sfx.lob(); lastLobSound = performance.now(); } // (« L’Obusier », iteration 95: my own thump was heard at the trigger)
      if (audible) whistleFor(e[3], e[4], e[5]); // « Le ball-trap » (iteration 96): it whistles as it comes down
      break;
    case 'lobhit': { // « Le ball-trap » (iteration 96): [x, y, shooterId, height, lobOwnerId] a shell bursts a cannonball in flight
      const [, x, y, by, h] = e;
      renderer.lobBurst(x, y, h);
      cutWhistle(x, y);
      const who = infos.get(by);
      const me = online && by === myTankId;
      const col = who?.kind === 'player' ? who.color : enemyColor(who?.kind ?? 'mortar');
      flakRun = performance.now() - flakAt < 2500 ? flakRun + 1 : 1;
      flakAt = performance.now();
      floater(x, y - 0.4, flakRun >= 3 ? `Ball-trap ×${flakRun} !` : me ? 'Abattu en vol !' : Math.random() < 0.5 ? 'Abattu en vol !' : 'Pof ! En plein ciel !', col);
      if (audible) sfx.flak(me);
      if (me) controls.rumble(0.35, 90);
      if (!flakHinted && audible) {
        flakHinted = true;
        setTimeout(() => toast('Ball-trap ! Un boulet qui retombe peut être abattu d’un obus : vise sous lui, dans son cercle, juste avant qu’il ne touche le sol.', 5200), 500);
      }
      break;
    }
    case 'toss': // « L’Artificier » (iteration 71): a lit firecracker flies off, its golden ring follows its foe
      renderer.lobShot(e[6], e[1], e[2], e[3], e[4]);
      floater(e[1], e[2], 'Tsss…', enemyColor('artificer'));
      if (audible) sfx.toss();
      break;
    case 'cracker': {
      // [x, y, tankId, what, otherId, fuseTenths] 0 stuck on a back, 1 handed over, 3 fuse nearly out, 6 bang, 7 gone with its carrier, 8 on the floor
      const [, x, y, who, what, other, fuse] = e;
      const me = online ? who === myTankId : false;
      const col = enemyColor('artificer');
      if (what === 0 || what === 1) {
        renderer.crackerLit(who, fuse / 10);
        renderer.bonusBurst(x, y, CRACKER_COLOR);
        const mine = online && other === myTankId;
        floater(x, y - 0.5, what === 0 ? (me ? 'Un pétard sur ton dos !' : 'Collé !') : me ? 'Refilé ! À toi !' : mine ? 'Refilé ! Bon débarras !' : 'Refilé !', what === 1 ? 0xffd45a : col);
        if (audible) sfx.petard(what === 0 ? 0 : 1, me || mine);
        if (me) {
          controls.rumble(0.4, 140);
          if (audible) toast('Un pétard est collé sur ton dos ! Fonce dans un ennemi pour le lui refiler avant que la mèche ne soit consumée.', 3400);
        }
      } else if (what === 3) {
        floater(x, y - 0.6, 'Tsss…', 0xff6a4a);
        if (audible) sfx.petard(3, me);
        if (me && audible) toast('La mèche est presque consumée : refile-le, vite !', 2000);
      } else if (what === 6) {
        renderer.explosion(x, y, true, CRACKER_COLOR);
        renderer.bonusBurst(x, y, 0xffd45a, true);
        floater(x, y - 0.7, 'BOUM !', CRACKER_COLOR);
        if (audible) sfx.petard(6, me);
        if (me) controls.rumble(1, 300);
      } else if (what === 8) {
        floater(x, y, 'Raté !', col);
      }
      break;
    }
    case 'land': {
      renderer.lobLand(e[1], e[2]);
      const by = infos.get(e[3]);
      const gun = by?.kind === 'player' && by.w === 'obusier'; // « L’Obusier » (iteration 95): a player's cannonball, in its colour
      floater(e[1], e[2], gun ? (Math.random() < 0.5 ? 'Badaboum !' : 'Boum en cloche !') : 'Badaboum !', gun ? by.color : enemyColor('mortar'));
      if (audible) sfx.lobLand();
      if (gun && online && e[3] === myTankId && !obusHinted) {
        obusHinted = true;
        setTimeout(() => toast('L’Obusier tire en cloche, par-dessus les murs : le boulet tombe là où pointe ta souris (à la manette, quelques cases devant toi). Son cercle prévient tout le monde, toi compris : ne roule pas dessous !', 6400), 600);
      }
      break;
    }
    case 'hop': // « La Sauterelle » (iteration 41): it leaps, a ring shows where it will land
      renderer.hopShot(e[6], e[1], e[2], e[3], e[4]);
      if (audible) sfx.hop();
      break;
    case 'hopLand':
      renderer.hopLand(e[3], e[1], e[2]);
      floater(e[1], e[2], 'Boing !', enemyColor('hopper'));
      if (audible) sfx.hopLand();
      break;
    case 'crane': // « Le Ferrailleur » (iteration 68): its magnet lifts a mine (0), sets it down (1), or drops it as it is hit (2)
      renderer.craneSpark(e[1], e[2], e[4]);
      if (e[4] === 0) floater(e[1], e[2], e[5] === myTankId ? 'Ma mine !' : 'Clang !', enemyColor('scrap'));
      else if (e[4] === 1) floater(e[1], e[2], 'Cadeau !', enemyColor('scrap'));
      else floater(e[1], e[2], 'Patatras !', enemyColor('scrap'));
      if (audible) { if (e[4] === 0) sfx.craneLift(); else if (e[4] === 1) sfx.craneDrop(); }
      break;
    case 'fix': // « Le Mécano » (iteration 51): it starts work on a wreck, a ring fills up around it
      renderer.startRepair(e[3], e[4], e[1], e[2], e[5]);
      floater(e[1], e[2], 'Clic, clac…', enemyColor('mechanic'));
      if (audible) sfx.ratchet();
      break;
    case 'rescue': // « La relève » (iteration 66): a teammate at work on a player wreck, then it rolls again
      if (e[4] === 1) {
        floater(e[1], e[2], e[5] === myTankId ? 'Je te relève !' : 'Tiens bon !', RESCUE_COLOR);
        if (audible || attract) sfx.rescueStart();
      } else if (e[4] === 2) {
        renderer.repaired(e[3], e[1], e[2]);
        floater(e[1], e[2], 'Relevé !', RESCUE_COLOR);
        if (audible || attract) sfx.rescued(e[3] === myTankId);
        if (online && e[3] === myTankId) toast(`${tankName(e[5]) ?? 'Un coéquipier'} t’a relevé : te revoilà sur tes chenilles !`, 3000);
        else if (online && e[5] === myTankId) toast(`Tu as relevé ${tankName(e[3]) ?? 'ton coéquipier'} !`, 2400);
      }
      break;
    case 'fixed': // the wreck rolls again
      renderer.repaired(e[3], e[1], e[2]);
      floater(e[1], e[2], 'Réparé !', 0xffc040);
      if (audible) sfx.fixed();
      break;
    case 'spot': // « Le Veilleur » (iteration 47): it caught someone in its light, the alarm rings
      floater(e[1], e[2], 'Repéré !', 0xff4a30);
      if (audible) sfx.spot(e[4] === myTankId);
      break;
    case 'flip': // « Les interrupteurs » (iteration 40): a shell hit a switch, every gate flips
      renderer.flipSwitches(e[1], e[2], e[3]);
      renderer.reverseBelts();
      floater(e[1] + 0.5, e[2] + 0.5, 'Clac !', GATE_COLORS[e[3] ? 1 : 0]);
      if (audible) sfx.flip(e[3]);
      break;
    case 'lamp': // « Les réverbères » (iteration 62): a globe breaks, a dark lamp flickers, then it lights up again
      renderer.setLamp(e[1], e[2], e[3]);
      if (e[3] === 0) floater(e[1] + 0.5, e[2] + 0.5, 'Tchink !', 0xffd27a);
      if (audible) (e[3] === 0 ? sfx.lampBreak() : e[3] === 2 ? sfx.lampBuzz() : sfx.lampOn());
      break;
    case 'top': { // « Les toupies » (iteration 87): [x, y, what, tankId] 0 a shell kicks a top, 1 a top dazes a tank, 2 a clack, 3 the stars fade
      const what = e[3], who = e[4];
      if (what === 3) break;
      if (what === 4) { // « Le Lanceur » (iteration 88): a launched top ran down and falls over (who: the top's id)
        renderer.topFall(e[1], e[2], who);
        if (Math.random() < 0.5) floater(e[1], e[2], 'Toc… toc… tac.', 0xe8d6b0);
        if (audible) sfx.top(4);
        break;
      }
      const me = online && who === myTankId;
      const col = what === 0 ? (online ? infos.get(who)?.color : attract?.tankById(who)?.color) : undefined;
      renderer.topHit(e[1], e[2], what, col);
      if (what === 0 && Math.random() < 0.6) floater(e[1], e[2], 'Tac !', 0xffe2a8);
      if (what === 1) {
        const back = renderer.tankKind(who) === 'spinner'; // « Le Grand Lanceur » (iteration 92): its own top, sent back at it
        floater(e[1], e[2] - 0.4, me ? 'Tu vois trente-six chandelles !' : back ? 'Retour à l’envoyeur !' : 'Bing !', back ? 0xff7eb6 : 0xffd34a);
        if (me) controls.rumble(0.5, 180);
      }
      if (audible && (what !== 2 || Math.random() < 0.6)) sfx.top(what, me);
      break;
    }
    case 'bump': // « Les champignons » (iteration 69): a bumper throws a shell back
      renderer.bump(e[3], e[4], e[1], e[2]);
      if (Math.random() < 0.55 && currentMode !== 'flipper' && !(attract && attractVs?.flip)) floater(e[1], e[2], 'Boing !', 0xffcf4a); // (« Le flipper »: the points say it already)
      if (audible) sfx.bump();
      break;
    case 'hedge': // « Les haies » (iteration 85): a shell (or a blast) trims a hedge, or it grows back
      if (e[3] === 2) { // « Le Jardinier » (iteration 86): a sapling sprouts
        renderer.hedgeSprout(e[1], e[2]);
        if (audible) sfx.sprout();
        if (Math.random() < 0.25) floater(e[1] + 0.5, e[2] + 0.5, 'Pousse !', 0x7fd05a);
        break;
      }
      renderer.hedgeTrim(e[1], e[2], e[3] === 1, e[4], e[5]);
      if (e[3] !== 1 && Math.random() < 0.5) floater(e[1] + 0.5, e[2] + 0.5, 'Frrt !', 0x7fd05a);
      if (audible) { if (e[3] === 1) sfx.hedgeGrow(); else sfx.hedge(); }
      break;
    case 'domino': // « Les dominos » (iteration 79): one falls, one stands up again, or the last one of a chain lands
      if (e[3] <= 3) {
        renderer.dominoFall(e[1], e[2], e[3]);
        if (e[4] === 1) floater(e[1] + 0.5, e[2] + 0.5, 'Toc !', 0xf6efdc);
        if (audible) sfx.domino(e[4]);
      } else if (e[3] === 4) {
        renderer.dominoRise(e[1], e[2]);
        if (audible) sfx.dominoUp();
      } else {
        renderer.dominoLand(e[1], e[2]);
        if (e[4] >= 3) floater(e[1] + 0.5, e[2] + 0.5, `Dominos ×${e[4]} : badaboum !`, 0xffb43d);
        if (audible) sfx.dominoLand(e[4]);
      }
      break;
    case 'beacon': // « Le phare » (iteration 73): a shell turns a lighthouse's lantern round
      renderer.beaconFlip(e[1], e[2], e[3]);
      floater(e[1] + 0.5, e[2] + 0.5, 'Clong !', 0xfff0b0);
      if (audible) sfx.beacon();
      break;
    case 'sail': // « Les moulins » (iteration 63): a sail bats a shell away
      renderer.sailHit(e[1], e[2], e[3]);
      if (Math.random() < 0.5) floater(e[1], e[2], 'Tac !', 0xf2e6c6);
      if (audible) sfx.sail();
      break;
    case 'glint': // « Les miroirs » (iteration 57): a shell turned on the glass
      renderer.glint(e[1], e[2], e[3], e[4]);
      if (audible) sfx.glint();
      break;
    case 'fold': { // « Le Plieur » (iteration 122): 0 it starts folding a plane, 1 it launches it at its prey (a red ring under that tank), 2 shot while folding
      const [, fx, fy, , what, , prey] = e;
      if (what === FOLD_START) {
        renderer.foldBurst(fx, fy, 0);
        if (Math.random() < 0.6) floater(fx, fy, FOLD_WORDS[Math.floor(Math.random() * FOLD_WORDS.length)], FOLD_ORANGE);
      } else if (what === FOLD_LAUNCH && prey) {
        renderer.foldMark(prey, FOLD_LIFE);
        const pt = renderer.tankAt(prey);
        if (pt) floater(pt.x, pt.y - 0.4, prey === myTankId ? 'Pris en chasse !' : FOLD_CHASE_WORDS[Math.floor(Math.random() * FOLD_CHASE_WORDS.length)], FOLD_ORANGE);
        if (prey === myTankId) controls.rumble(0.15, 60);
      } else if (what === FOLD_CUT) {
        renderer.foldBurst(fx, fy, 2);
        floater(fx, fy, FOLD_CUT_WORDS[Math.floor(Math.random() * FOLD_CUT_WORDS.length)], FOLD_ORANGE);
      }
      if (audible) sfx.fold(what);
      break;
    }
    case 'photo': { // « Le Photographe » (iteration 120): 0 it poses (its cone on the floor), 1 the flash (a polaroid when it caught someone), 2 shot while posing
      const [, fx, fy, fid, what, ang, n] = e;
      renderer.photoBurst(fid, fx, fy, what, ang);
      if (what === PHOTO_POSE) {
        photoFoes.set(fid, n);
        floater(fx, fy, PHOTO_POSE_WORDS[Math.floor(Math.random() * PHOTO_POSE_WORDS.length)], PHOTO_BRASS);
      } else if (what === PHOTO_FLASH) {
        floater(fx, fy, PHOTO_FLASH_WORDS[Math.floor(Math.random() * PHOTO_FLASH_WORDS.length)], 0xffffff);
        // the white of the flash on the screen of whoever stands in its cone in a clear line
        const me = myTankId >= 0 ? renderer.tankAt(myTankId) : undefined;
        if (me && inFlash(fx, fy, ang, me.x, me.y, 0.2)) {
          const d = Math.hypot(me.x - fx, me.y - fy), a = Math.atan2(me.y - fy, me.x - fx);
          const segs = castRicochet(tiles, fx, fy, a, 0, d);
          if (segs.length === 1 && Math.hypot(segs[0].x1 - segs[0].x0, segs[0].y1 - segs[0].y0) >= d - 0.35) {
            const dz = $('#dazzle'), sp = renderer.arenaToScreen(fx, fy, 0.8);
            dz.style.setProperty('--x', `${sp.x}px`);
            dz.style.setProperty('--y', `${sp.y}px`);
            dz.classList.remove('on');
            void dz.offsetWidth;
            dz.classList.add('on');
          }
        }
        if (n > 0) {
          const foe = renderer.tankAt(photoFoes.get(fid) ?? -1);
          const cx = foe && Math.hypot(foe.x - fx, foe.y - fy) < 10 ? (foe.x + fx) / 2 : fx + Math.cos(ang) * 2.5;
          const cy = foe && Math.hypot(foe.x - fx, foe.y - fy) < 10 ? (foe.y + fy) / 2 : fy + Math.sin(ang) * 2.5;
          setTimeout(() => showPolaroid(cx, cy), 60); // a frame later: the flash is in the picture
        }
        photoFoes.delete(fid);
      } else if (what === PHOTO_CUT) {
        photoFoes.delete(fid);
        floater(fx, fy, PHOTO_CUT_WORDS[Math.floor(Math.random() * PHOTO_CUT_WORDS.length)], PHOTO_BELLOWS);
      }
      if (audible) sfx.photo(what);
      break;
    }
    case 'parrot': { // « Le Perroquet » (iteration 119): 0 it heard a shot and will repeat it (the dotted path of the echo), 1 it repeats it
      const [, px, py, pid, what, ang] = e;
      if (what === PARROT_HEARD) {
        const segs = castRicochet(tiles, px + Math.cos(ang) * 0.5, py + Math.sin(ang) * 0.5, ang, specOf('parrot').bounces, 16);
        const pts = segs.length ? [{ x: px, y: py }, ...segs.map((s) => ({ x: s.x1, y: s.y1 }))] : [];
        renderer.parrotHeard(pid, pts);
        floater(px, py, PARROT_WORDS[Math.floor(Math.random() * PARROT_WORDS.length)], PARROT_GREEN);
      } else if (what === PARROT_ECHO) {
        renderer.parrotEcho(pid, px, py);
        if (Math.random() < 0.5) floater(px, py, PARROT_ECHO_WORDS[Math.floor(Math.random() * PARROT_ECHO_WORDS.length)], PARROT_YELLOW);
      }
      if (audible) sfx.parrot(what);
      break;
    }
    case 'pane': // « Le Vitrier » (iteration 116): 0 it plants a pane, 1 a pane cracks at the end of its time, 2 it shatters with its Vitrier
      if (e[5] === PANE_SET) {
        renderer.plantPane(e[1], e[2], e[3]);
        floater(e[1] + 0.5, e[2] + 0.5, PANE_WORDS[Math.floor(Math.random() * PANE_WORDS.length)], GLAZIER_SALMON); // the sounds, written: readable without them
      } else {
        renderer.breakPane(e[1], e[2], e[5] === PANE_BROKEN);
        if (e[5] === PANE_BROKEN || Math.random() < 0.5) floater(e[1] + 0.5, e[2] + 0.5, e[5] === PANE_OLD ? 'Crac…' : PANE_BREAK_WORDS[Math.floor(Math.random() * PANE_BREAK_WORDS.length)], GLAZIER_GLASS);
      }
      if (audible) sfx.pane(e[5]);
      break;
    case 'mirror': // every mirror turns a quarter turn on its pivot (one sound for the whole table)
      renderer.turnMirror(e[1], e[2], e[3]);
      if (audible && performance.now() - lastMirrorSound > 150) { lastMirrorSound = performance.now(); sfx.mirrorTurn(); }
      break;
    case 'gate':
      renderer.setGate(e[1], e[2], e[3]);
      // a whole row moves at once: one sound is enough
      if (audible && performance.now() - lastGateSound > 150) { lastGateSound = performance.now(); if (isDrawbridge(e[3])) sfx.drawbridge(gateUp(e[3])); else sfx.gate(gateUp(e[3])); }
      break;
    case 'balloon': { // « Les baudruches » (iteration 98): [x, y, tankId, what (0 escaped, 1 caught), balloons now, other tank]
      const me = e[3] === myTankId && (online || !!reel);
      const col = infos.get(e[3])?.color ?? attract?.tankById(e[3])?.color ?? BALLOON_COLOR;
      if (e[4] === 3) { // the balloons start to deflate
        toast(`Les ballons se dégonflent ! Plus moyen de les rattraper, et chacun en perd un toutes les ${BALLOON_DEFLATE} secondes jusqu’au dernier.`, 4200);
        if (audible || attract) sfx.balloon(2);
        break;
      }
      if (e[4] === 2) { // one balloon deflates and flies off
        renderer.balloonCut(e[3], e[1], e[2], col, 0);
        if (Math.random() < 0.6 || me) floater(e[1], e[2] - 0.5, me && e[5] === 1 ? 'Plus qu’un ballon !' : 'Pfff…', col);
        if (audible) sfx.balloon(2);
        break;
      }
      if (e[4] === 0) {
        renderer.balloonCut(e[3], e[1], e[2], col, BALLOON_GRACE);
        if (e[5] > 0) floater(e[1], e[2] - 0.5, me ? (e[5] === 1 ? 'Plus qu’un ballon !' : 'Ta ficelle !') : e[5] === 1 ? 'Plus qu’un !' : 'Clac ! Envolé !', col);
        if (audible) sfx.balloon(0);
        if (me && online) controls.rumble(0.45, 140);
      } else {
        renderer.balloonCatch(e[3], e[1], e[2], col);
        floater(e[1], e[2] - 0.5, e[6] === e[3] ? 'Rattrapé !' : e[6] && Math.random() < 0.5 ? 'Merci pour le ballon !' : 'Attrapé !', col);
        if (audible) sfx.balloon(1);
        if (me && online && !balloonHinted) { balloonHinted = true; toast(`Un ballon de plus ! Tu peux en porter ${BALLOON_MAX} : chacun est un coup de plus à encaisser.`, 3600); }
      }
      break;
    }
    case 'piece': // « Le puzzle » (iteration 91): a piece of the table wobbles (0), or falls into the dark (1)
      if (e[2] === 0) {
        renderer.loosenPiece(e[1]);
        if (audible) sfx.puzzle(0);
      } else {
        const [px, py] = renderer.dropPiece(e[1]);
        if (puzzleOn) puzzleLeft = Math.max(0, puzzleLeft - 1);
        if (Math.random() < 0.35) floater(px, py, 'Patatras !', PUZZLE_COLOR);
        if (audible) sfx.puzzle(1);
      }
      break;
    case 'ice': { // « La glace qui craque » (iteration 101): a slab cracks (1), creaks (2) or breaks into icy water (3)
      const st = e[3] | 0;
      renderer.iceCrack(e[1], e[2], st);
      const now = performance.now();
      if (now - iceSaidAt > 500 || (st === 3 && iceSaid !== 3)) { // one written sound for a whole blast of cracks
        iceSaidAt = now; iceSaid = st;
        floater(e[1] + 0.5, e[2] + 0.5, st === 1 ? 'Crrac !' : st === 2 ? 'Ça craque…' : 'Plouf !', st === 3 ? 0x3f8fc4 : 0x9fd4ee);
        if (audible) sfx.ice(st);
      }
      break;
    }
    case 'bridge': // « Les ponts » (iteration 33): the planks fall into the pit
      if (renderer.collapseBridge(e[1], e[2])) floater(e[1] + 0.5, e[2] + 0.5, 'Crac !', 0xc98f55);
      if (audible) sfx.bridge();
      break;
    case 'build':
      renderer.addBlock(e[1], e[2], e[3]);
      floater(e[1] + 0.5, e[2] + 0.5, 'Hop, un mur !', 0xc98f55); // the knock, written: readable without the sound
      if (audible) sfx.build();
      break;
    case 'crate':
      if (audible) sfx.crate();
      break;
    case 'hunt': {
      // « La chasse aux caisses » (iteration 37): [x, y, tankId, points, total]
      const [, x, y, who, pts, total] = e;
      if (!who) {
        renderer.bonusBurst(x, y, GOLD_COLOR, true);
        floater(x, y, 'La caisse dorée !', GOLD_COLOR);
        if (audible) sfx.gold();
        if ((online && audible) || (attractHunt && document.body.classList.contains('demo') && screen === 'game')) toast(`La caisse dorée est tombée : elle vaut ${HUNT_GOLD} points !`, 3000);
        break;
      }
      const me = online && who === myTankId;
      if (attract) renderAttractHunt();
      if (pts < 0) {
        floater(x, y - 0.4, me ? 'Tu perds une caisse !' : '−1 caisse', 0xff8a5c);
        if (audible) sfx.hunt(-1, me);
        break;
      }
      const color = online ? infos.get(who)?.color : attract?.tankById(who)?.color;
      floater(x, y - 0.5, pts > 1 ? `+${pts} ! (${total})` : `+1 (${total})`, pts > 1 ? GOLD_COLOR : color ?? 0xffffff);
      if (audible) sfx.hunt(pts, me);
      break;
    }
    case 'ball': {
      // « Le ballon » (iteration 55): [x, y, what, a, b] 0 a shell kicks it, 1 a goal, 2 back to the middle, 3 off a wall, 4 a blast throws it
      const [, x, y, what, a, bb] = e;
      if (what === 0) {
        renderer.ballKick(x, y, renderer.tankColor(a));
        if (audible) sfx.ball(0);
      } else if (what === 1) {
        const team = a === 1 || a === 2 ? a : 0;
        const color = team ? TEAM_COLORS[team - 1] : 0xffffff;
        renderer.goal(team, x, y);
        const who = online ? infos.get(bb)?.name : attract?.tankById(bb)?.name;
        const scorerTeam = online ? infos.get(bb)?.team : attract?.tankById(bb)?.team;
        const own = scorerTeam !== undefined && scorerTeam !== team; // the last touch was the other team's
        floater(x + (x < W / 2 ? 2.2 : -2.2), y - 0.6, 'BUT !', color);
        if (who && !own) setTimeout(() => floater(x + (x < W / 2 ? 2.2 : -2.2), y + 0.4, who, color), 260);
        else if (own) setTimeout(() => floater(x + (x < W / 2 ? 2.2 : -2.2), y + 0.4, 'contre son camp', color), 260);
        if (audible) sfx.ball(1, !!myTeam && team === myTeam);
        if (online && audible && myTeam) toast(team === myTeam ? 'Buuut ! Ton équipe marque !' : 'Aïe, but pour l’équipe d’en face…', 2600);
      } else if (what === 2) {
        renderer.bonusBurst(a, bb, 0xfff4dc);
        floater(a, bb - 0.7, 'Remise en jeu', 0xfff4dc);
        if (audible) sfx.ball(2);
      } else if (what === 3) {
        if (audible) sfx.ball(3, false, a / 10);
      }
      break;
    }
    case 'crown': {
      // « La couronne » (iteration 50): [x, y, tankId, what] 0 put on, 1 knocked off, 2 back on its cushion, 3 a full reign, 4 five seconds left
      const [, x, y, who, what] = e;
      const me = online && who === myTankId;
      const demoOn = !!attractCrown && document.body.classList.contains('demo') && screen === 'game';
      const name = (online ? infos.get(who)?.name : attract?.tankById(who)?.name) ?? '';
      const color = (online ? infos.get(who)?.color : attract?.tankById(who)?.color) ?? CROWN_COLOR;
      if (what === 0) {
        renderer.bonusBurst(x, y, CROWN_COLOR, true);
        floater(x, y - 0.5, me ? 'À toi la couronne !' : name ? `La couronne pour ${name} !` : 'La couronne est prise !', CROWN_COLOR);
        if (audible) sfx.crown(0, me);
        if (online && audible && me) toast(`Tu as la couronne ! Garde-la ${CROWN_HOLD} secondes en tout… tout le monde va te courir après.`, 3200);
        if (me) controls.rumble(0.4, 120);
      } else if (what === 1) {
        renderer.bonusBurst(x, y, color);
        floater(x, y - 0.4, me ? 'Ta couronne tombe !' : 'La couronne tombe !', 0xff8a5c);
        if (audible) sfx.crown(1, me);
      } else if (what === 2) {
        renderer.bonusBurst(x, y, CROWN_COLOR);
        floater(x, y - 0.5, 'Retour sur le coussin', CROWN_COLOR);
        if (audible) sfx.crown(2, false);
      } else if (what === 3) {
        renderer.bonusBurst(x, y, CROWN_COLOR, true);
        renderer.explosion(x, y, false, CROWN_COLOR);
        floater(x, y - 0.6, 'Vive le roi !', CROWN_COLOR);
        if (audible) sfx.crown(3, me);
      } else if (what === 4) {
        floater(x, y - 0.6, 'Plus que 5 s !', 0xff6a4a);
        if (audible) sfx.crown(4, me);
        if ((online && audible) || demoOn) toast(me ? 'Plus que 5 secondes de règne : tiens bon !' : `${name || 'Le roi'} n’est plus qu’à 5 secondes du trône : arrêtez-le !`, 2600);
      }
      if (attract) renderAttractCrown();
      break;
    }
    case 'race': {
      // « Le rallye » (iteration 82): [x, y, tankId, what, passed] 0 a checkpoint, 1 a lap, 2 the finish line
      const [, x, y, who, what, n] = e;
      const me = online && who === myTankId;
      const gates = online ? raceGates : attract?.race?.gates;
      if (gates) renderer.racePop(nearestGate(gates, x, y));
      const name = (online ? infos.get(who)?.name : attract?.tankById(who)?.name) ?? '';
      const color = (online ? infos.get(who)?.color : attract?.tankById(who)?.color) ?? RALLY_COLOR;
      const lap = Math.floor(n / 4);
      if (what === 2) {
        renderer.bonusBurst(x, y, RALLY_COLOR, true);
        renderer.bonusBurst(x, y, color, true);
        floater(x, y - 0.6, me ? 'Arrivée ! Tu gagnes !' : name ? `${name} arrive !` : 'Arrivée !', RALLY_COLOR);
        if (audible) sfx.race(2, me || !online);
        if (me) controls.rumble(0.5, 200);
      } else if (what === 1) {
        renderer.bonusBurst(x, y, color);
        const last = lap === RALLY_LAPS - 1;
        floater(x, y - 0.5, last ? (me ? 'Dernier tour !' : `${name || 'Quelqu’un'} : dernier tour !`) : `Tour ${lap} bouclé !`, me ? 0xffe9a0 : color);
        if (audible && (me || !online)) sfx.race(last ? 3 : 1, true);
        else if (audible && last) sfx.race(3, false); // everyone hears the bell of someone else's last lap
        if (me && last) toast('Dernier tour ! Ton arche de départ est la ligne d’arrivée.', 2600);
      } else {
        renderer.bonusBurst(x, y, color);
        floater(x, y - 0.4, `${n}/${RALLY_TOTAL}`, me ? 0xffe9a0 : color);
        if (audible && (me || !online)) sfx.race(0, me || !online, n);
      }
      if (attract && attractVs?.race) renderVsBoard();
      break;
    }
    case 'cue': {
      // « Le billard » (iteration 106): [x, y, what, a, b] 0 a shell strikes a ball, 1 two balls knock, 2 into a pocket, 3 off a cushion, 4 a blast
      const [, x, y, what, a, b] = e;
      if (curlOn) { curlEvent(x, y, what, a, b, audible); break; } // « Le curling » (iteration 109): the same events, on the ice
      if (what === 0) {
        renderer.billeKnock(x, y, renderer.tankColor(a));
        if (audible) sfx.cue(0);
      } else if (what === 1) {
        renderer.billeKnock(x, y);
        if (audible) sfx.cue(1, a / 10);
      } else if (what === 2) {
        const me = online && a === myTankId;
        renderer.billePot(x, y, b);
        const pts = b === 0 ? BILLARD_BLACK : 1;
        floater(x, y - 0.3, a ? (b === 0 ? `La noire ! +${pts}` : `+${pts}`) : 'Plouf !', b === 0 ? 0xffd34a : me ? 0xffe9a0 : a ? renderer.tankColor(a) : 0xffffff);
        if (audible) sfx.cue(2, 3, me || (!online && b === 0));
        if (me && b === 0) toast(`La noire ! ${BILLARD_BLACK} points d’un coup.`, 2000);
        if (attract && attractVs?.billard) renderVsBoard();
      } else if (what === 3) {
        if (audible) sfx.cue(3, a / 10);
      }
      break;
    }
    case 'pinball': {
      // « Le flipper » (iteration 72): [x, y, tankId, points, what] 0 a bumper, 1 the jackpot, 2 a tank destroyed
      const [, x, y, who, pts, what] = e;
      const me = online && who === myTankId;
      if (what === 1) {
        floater(x, y - 0.3, `Jackpot ! +${flipFmt(pts)}`, FLIP_COLOR);
        if (audible) sfx.jackpot();
        if (me) toast(`Jackpot ! Le champignon d’or vaut ${FLIP_JACKPOT} fois plus… et il s’allume ailleurs.`, 2200);
      } else {
        floater(x, y - (what === 2 ? 0.5 : 0.2), `+${flipFmt(pts)}`, what === 2 ? 0xff8a5a : me ? 0xffe9a0 : renderer.tankColor(who));
        if (audible && what === 0 && (me || !online)) sfx.flipDing(Math.round(pts / 10));
      }
      if (attract && attractVs?.flip) renderVsBoard();
      break;
    }
    case 'splat': {
      // « La peinture » (iteration 67): [x, y, tankId, what] a splash of that tank's colour: 0 a ricochet, 1 a mine, 2 a tank it destroyed
      const [, x, y, who, what] = e;
      const color = renderer.tankColor(who);
      renderer.splat(x, y, color, what > 0);
      if (audible) sfx.splat(what, online && who === myTankId);
      if (what === 2) floater(x, y - 0.5, online && who === myTankId ? 'Splash !' : 'Splotch !', color);
      break;
    }
    case 'hide':
      hideEvent(e[1], e[2], e[3], e[4], e[5], audible);
      break;
    case 'chair':
      chairEvent(e[1], e[2], e[3], e[4], e[5], audible);
      break;
    case 'petard': {
      // « Le pétard » (iteration 61): [x, y, tankId, what, fromId] 0 lit, 1-2-4 handed over, 3 fuse nearly out, 5 dazed, 6 bang
      const [, x, y, who, what, from] = e;
      const me = online && who === myTankId;
      const tankOf = (id: number) => (online ? infos.get(id) : attract?.tankById(id));
      const name = tankOf(who)?.name ?? '';
      const fromName = tankOf(from)?.name ?? '';
      const demoOn = !!attractVs?.petard && document.body.classList.contains('demo') && screen === 'game';
      if (what === 0) {
        renderer.bonusBurst(x, y, PETARD_COLOR, true);
        floater(x, y - 0.5, me ? 'Le pétard est sur toi !' : name ? `Pétard allumé chez ${name} !` : 'Pétard allumé !', PETARD_COLOR);
        if (audible) sfx.petard(0, me);
        if (online && audible && me) toast('Le pétard est allumé sur ton dos ! Fonce dans un tank ou touche-le d’un obus pour le lui refiler.', 3200);
        if (me) controls.rumble(0.3, 120);
      } else if (what === 1 || what === 2 || what === 4) {
        renderer.bonusBurst(x, y, PETARD_COLOR);
        const how = what === 4 ? 'En bande !' : what === 2 ? 'Passe !' : 'Refilé !';
        floater(x, y - 0.5, me ? `${how} À toi le pétard !` : online && from === myTankId ? `${how} Bon débarras !` : how, what === 4 ? 0xffd45a : PETARD_COLOR);
        if (audible) sfx.petard(what, me || (online && from === myTankId));
        if (me) controls.rumble(0.5, 140);
        if (demoOn && what === 4 && fromName) toast(`${fromName} le refile en bande à ${name || 'un rival'} !`, 2000);
      } else if (what === 3) {
        floater(x, y - 0.6, 'Tsss…', 0xff6a4a);
        if (audible) sfx.petard(3, me);
        if (online && audible && me) toast('La mèche est presque consumée : refile-le, vite !', 2200);
      } else if (what === 5) {
        renderer.starPuff(x, y, 0.5);
        floater(x, y - 0.4, me ? 'Sonné !' : 'Bing !', 0xffe27a);
        if (audible) sfx.petard(5, me);
        if (me) controls.rumble(0.4, 160);
      } else if (what === 6) {
        renderer.explosion(x, y, true, PETARD_COLOR);
        renderer.bonusBurst(x, y, 0xffd45a, true);
        floater(x, y - 0.7, 'BOUM !', PETARD_COLOR);
        if (audible) sfx.petard(6, me);
        if (online && audible && me) toast(fromName ? `Le pétard t’éclate au nez ! Merci qui ? Merci ${fromName}…` : 'Le pétard t’éclate au nez ! Tu es hors de la manche.', 3000);
        else if ((online && audible) || demoOn) toast(name ? `${name} saute avec le pétard !` : 'Boum !', 2000);
        if (me) controls.rumble(1, 300);
      }
      if (attract && (attractVs?.petard || attractVs?.chairs)) renderVsBoard(); // (« Les chaises musicales », iteration 117: the same dazes)
      else renderHud();
      break;
    }
    case 'bonus': {
      const kind = BONUS_KINDS[e[3]];
      if (!kind) break;
      const info = BONUS_INFO[kind];
      renderer.bonusBurst(e[1], e[2], info.color);
      if (renderer.tankKind(e[4]) === 'thief') {
        // a Pilleur got there first (iteration 15)
        renderer.steal(e[4]);
        floater(e[1], e[2], `Volé : ${info.label.toLowerCase()} !`, enemyColor('thief'));
        if (audible) sfx.steal();
        break;
      }
      if (kind === 'gift') break; // « Le Cadeau » (iteration 113): its own event tells what was inside
      floater(e[1], e[2], `${info.label} !`, info.color);
      if (audible && kind !== 'freeze') sfx.bonus(); // the frost and the gift have their own sound
      // the two crates of iteration 52 explain themselves the first time one is grabbed
      if (online && e[4] === myTankId && (kind === 'ghost' || kind === 'remote' || kind === 'yoyo' || kind === 'magnet' || kind === 'umbrella' || kind === 'juggle') && !crateTips.has(kind)) {
        crateTips.add(kind);
        toast(kind === 'ghost' ? 'Passe-muraille : pendant 10 secondes, tes obus traversent le premier mur qu’ils touchent !'
          : kind === 'juggle' ? 'Jonglerie : pendant 12 secondes, trois balles tournent au-dessus de ton tank. Elles font éclater les obus ennemis et assomment qui s’approche ; une balle perdue remonte vite en l’air. Tes obus passent à travers.'
          : kind === 'umbrella' ? 'Parapluie : pendant 9 secondes, un parapluie s’ouvre devant ton canon. Tourne-le vers les tirs : les obus rebondissent dessus et repartent vers leur tireur ! Par-derrière, il ne te protège pas.'
          : kind === 'magnet' ? 'Aimant de poche : pendant 10 secondes, ton champ détourne les obus ennemis qui arrivent sur toi, et les caisses des environs glissent jusqu’à toi ! Méfie-toi des tirs à bout portant.'
          : kind === 'yoyo' ? 'Yo-yo : pendant 10 secondes, ton canon lance un yo-yo ! Il traverse les ennemis à l’aller comme au retour, revient vers toi où que tu sois, et rapporte les caisses qu’il frôle.'
          : 'Détonateur : tes mines ne sautent plus au passage… Rappuie sur la touche des mines pour les faire sauter !', 5200);
      }
      break;
    }
    case 'gift': { // « Le Cadeau » (iteration 113): [x, y, tankId, kindA, kindB] the paper tears, two bonuses pop out
      const a = BONUS_KINDS[e[4]], b = BONUS_KINDS[e[5]];
      renderer.giftBurst(e[1], e[2]);
      if (audible) sfx.gift();
      floater(e[1], e[2] - 0.55, GIFT_SHOUTS[Math.floor(Math.random() * GIFT_SHOUTS.length)], GIFT_PAPER);
      if (a && b) setTimeout(() => floater(e[1], e[2] - 1.1, `${BONUS_INFO[a].label} + ${BONUS_INFO[b].label}`, BONUS_INFO[a].color), 260);
      if (online && e[3] === myTankId && a && b && !crateTips.has('gift')) {
        crateTips.add('gift');
        toast(`Un cadeau ! Dedans : ${BONUS_INFO[a].label} et ${BONUS_INFO[b].label}. Chaque paquet cache deux bonus différents, tirés au hasard.`, 4600);
      }
      break;
    }
    case 'freeze': // « Gel » (iteration 29): a wave of frost from the one who grabbed it
      renderer.frostWave(e[1], e[2]);
      if (audible) sfx.freeze();
      if (e[4] > 0) floater(e[1], e[2] - 0.6, e[4] > 1 ? `${e[4]} tanks gelés !` : 'Un tank gelé !', BONUS_INFO.freeze.color);
      if (renderer.tankKind(e[3]) !== 'player' && online) toast('Brrr ! Un ennemi a pris le gel : te voilà pris dans la glace.', 3000);
      break;
    case 'thaw':
      if (renderer.petardOn || renderer.chairsOn) break; // « Le pétard »: the dazed tank comes to its senses (no ice cube to break)
      renderer.thaw(e[1], e[2]);
      if (audible) sfx.thaw();
      break;
    case 'loot': {
      const kind = BONUS_KINDS[e[3]];
      floater(e[1], e[2], 'Le butin !', kind ? BONUS_INFO[kind].color : 0xffc94a);
      break;
    }
    case 'shield':
      renderer.bonusBurst(e[1], e[2], BONUS_INFO.shield.color, true);
      floater(e[1], e[2], 'Bouclier brisé !', BONUS_INFO.shield.color);
      if (audible) sfx.shieldBreak();
      if (e[3] === myTankId && online) controls.rumble(0.5, 140);
      break;
    case 'hurt':
      if (renderer.tankKind(e[3]) === 'steel') {
        // a steel tank loses its armour (the plates fly off when the snapshot says so)
        floater(e[1], e[2], 'Clang ! Blindage arraché', 0x3f6fae);
        if (audible) sfx.clang();
        break;
      }
      if (renderer.tankKind(e[3]) === 'fort') {
        // « Le siège » (iteration 76): a hit on the fort, and a warning when it is about to fall
        renderer.hurt(e[3], e[1], e[2]);
        floater(e[1], e[2] - 0.6, `Le fort : ${e[4]} / ${e[5]}`, 0xff8a5c);
        if (audible || attract) sfx.fortHit(e[4] / e[5]);
        if (online && e[4] === Math.ceil(e[5] / 4)) toast('Le fort vacille ! Encore quelques coups et il tombe : chasse les ennemis qui le serrent de près.', 3200);
        break;
      }
      renderer.hurt(e[3], e[1], e[2]);
      floater(e[1], e[2], `${e[4]} / ${e[5]}`, enemyColor(renderer.tankKind(e[3]) ?? 'boss'));
      if (audible) sfx.bossHit();
      break;
    case 'flag': {
      // « Drapeaux » (iteration 24): [x, y, flagTeam, tankId, what] what: 0 grabbed, 1 dropped, 2 sent home, 3 brought home
      const [, x, y, team, who, what] = e;
      if (what === 5) { if (online && audible) { toast('Plus que 30 secondes pour rapporter un drapeau !', 3000); sfx.alert(); } break; }
      const color = TEAM_COLORS[team - 1] ?? 0xffffff;
      if (what === 4) {
        // a destroyed tank is back at its base (or its corner, in a hunt)
        renderer.bonusBurst(x, y, currentMode === 'siege' || attractOpts.siege || currentMode === 'caisses' || currentMode === 'couronne' || currentMode === 'peinture' || attractHunt || attractCrown || (attractOpts.versus && attractVs?.paint) ? renderer.tankColor(who) ?? color : color);
        if (online && who === myTankId) floaterOnMe('De retour !');
        break;
      }
      const ours = online && team === myTeam;
      renderer.bonusBurst(x, y, what === 3 ? TEAM_COLORS[2 - team] ?? color : color, what === 3);
      floater(x, y, ['Drapeau pris !', 'Drapeau lâché !', 'Drapeau rentré', 'Capturé !'][what] ?? '', what === 3 ? TEAM_COLORS[2 - team] ?? color : color);
      if (audible) sfx.flag(what, ours);
      if (online && audible) {
        if (what === 0 && who === myTankId) toast('Tu as le drapeau ! Rapporte-le à ta base, sans te faire toucher.', 3200);
        else if (what === 0 && ours) toast('Alerte : ils ont pris notre drapeau !', 2600);
        else if (what === 1 && ours) toast('Notre drapeau est à terre : touche-le pour le renvoyer à la base !', 3000);
        else if (what === 1 && myTeam) toast('Leur drapeau est à terre : reprends-le avant qu’il ne rentre !', 2800);
      }
      break;
    }
    case 'catch':
      // the Aimant's magnet caught a shell (iteration 27)
      renderer.magnetCatch(e[3], e[1], e[2]);
      if (e[4] === 1) floater(e[1], e[2], 'Clac !', 0x6fbaff);
      if (audible) sfx.magnetCatch(e[4]);
      break;
    case 'unload':
      // and throws them all back (iteration 27)
      renderer.magnetUnload(e[3], e[1], e[2]);
      if (e[4] > 0) floater(e[1], e[2], e[4] > 1 ? `Retour à l’envoyeur ×${e[4]} !` : 'Retour à l’envoyeur !', 0x6fbaff);
      if (audible) sfx.magnetUnload(e[4]);
      break;
    case 'deflect':
      // a shell bounced off the Rempart's shield (iteration 22)
      renderer.deflect(e[3], e[1], e[2]);
      { const k = online ? infos.get(e[3])?.kind : attract?.tankById(e[3])?.kind;
        floater(e[1], e[2], k === 'hedgehog' ? 'Boing !' : k === 'turtle' || k === 'bigturtle' ? 'Toc !' : 'Clang !', k === 'turtle' ? TURTLE_RIM : k === 'bigturtle' ? GT_BELL : 0xd9a441); // « Le Hérisson » (iteration 99): off its spines; « La Tortue » (iteration 130): off its shell
        if (audible) { if (k === 'turtle' || k === 'bigturtle') sfx.turtle(4); else sfx.deflect(); } }
      break;
    case 'volley':
      renderer.volley(e[1], e[2]);
      if (audible) sfx.volley();
      break;
    case 'warp':
      renderer.warp(e[1], e[2], e[3], e[4], e[5] > 0);
      if (audible) sfx.warp(e[5] > 0);
      break;
    case 'zap':
      renderer.zap(e[1], e[2], e[3]);
      if (audible) sfx.zap();
      break;
    case 'rodzap': // « Les paratonnerres » (iteration 70): a strike is announced on a rod
      renderer.rodZap(e[1], e[2], e[3]);
      if (audible) sfx.zap();
      break;
    case 'rodbolt': // the lightning falls on the rod: harmless, but the current sets the mines round its foot off
      renderer.rodBolt(e[1], e[2]);
      floater(e[1] + 0.5, e[2] + 0.5, e[3] > 1 ? `Bzzz ! ${e[3]} mines sautent !` : e[3] ? 'Bzzz ! La mine saute !' : 'Bzzz… capté !', 0x9fd0ff);
      if (audible) { sfx.thunder(); sfx.rodHum(); }
      break;
    case 'bolt':
      renderer.bolt(e[1], e[2]);
      floater(e[1], e[2], 'Craac !', 0xcfe0ff); // the thunder, written: readable without the sound
      if (audible) sfx.thunder();
      break;
    case 'dig':
      renderer.dig(e[1], e[2]);
      floater(e[1], e[2], 'Il creuse !', 0xd9822b);
      if (audible) sfx.dig();
      break;
    case 'quake':
      renderer.quake(e[1], e[2], e[3]);
      floater(e[1], e[2], 'Le sol tremble !', 0xff8a2a); // the rumble, written: readable without the sound
      if (audible) sfx.quake(e[3]);
      break;
    case 'snowguy': // « Le Bonhomme » (iteration 105): 0 bursts out of its snowman, 1 packs a new one, 2 hidden again
      renderer.snowguyBurst(e[1], e[2], e[3]);
      if (e[3] === 0) floater(e[1], e[2], SNOWGUY_OUT[Math.floor(Math.random() * SNOWGUY_OUT.length)], BH_SCARF); // the sounds, written: readable without them
      else if (e[3] === 1) floater(e[1], e[2], 'Il se cache…', 0xdfe9f3);
      if (audible && e[3] !== 2) sfx.snowguy(e[3]);
      break;
    case 'gust': // « Le Souffleur » (iteration 114): 0 it fills its bellows, 1 it blows, 2 the gust dies down, 3 a shell turns round, 4 it is shot
      renderer.gustBurst(e[1], e[2], e[3], e[4], e[5], BLOW_TIME);
      if (e[3] === 0) floater(e[1], e[2], 'Fff…', BLOWER_SKY); // the sounds, written: readable without them
      else if (e[3] === 1) floater(e[1], e[2], GUST_WORDS[Math.floor(Math.random() * GUST_WORDS.length)], 0x3d8fd6);
      else if (e[3] === 3) { if (Math.random() < 0.7) floater(e[1], e[2], GUST_TURN_WORDS[Math.floor(Math.random() * GUST_TURN_WORDS.length)], 0x3d8fd6); }
      else if (e[3] === 4) floater(e[1], e[2], GUST_CUT_WORDS[Math.floor(Math.random() * GUST_CUT_WORDS.length)], BLOWER_LEATHER);
      if (audible) sfx.gust(e[3]);
      break;
    case 'bugle': // « Le Clairon » (iteration 111): 0 it raises its bugle, 1 it sounds the charge, 2 it is silenced
      renderer.bugleBurst(e[1], e[2], e[3], e[4], BUGLE_RALLY);
      if (e[3] === 0) floater(e[1], e[2], '!', BUGLER_BRASS); // the sounds, written: readable without them
      else if (e[3] === 1) floater(e[1], e[2], BUGLE_WORDS[Math.floor(Math.random() * BUGLE_WORDS.length)], BUGLER_BRASS);
      else floater(e[1], e[2], BUGLE_CUT_WORDS[Math.floor(Math.random() * BUGLE_CUT_WORDS.length)], BUGLER_RED);
      if (audible) sfx.bugle(e[3]);
      break;
    case 'jester': // « Le Farceur » (iteration 108): 0 it leaves a surprise box, 1 a foe springs one, 2 one fizzles out
      renderer.jesterBurst(e[1], e[2], e[3]);
      if (e[3] === 0) { if (Math.random() < 0.5) floater(e[1], e[2], BOX_LAID_WORDS[Math.floor(Math.random() * BOX_LAID_WORDS.length)], JESTER_GOLD); } // the sounds, written: readable without them
      else if (e[3] === 1) floater(e[1], e[2], BOX_SPRING_WORDS[Math.floor(Math.random() * BOX_SPRING_WORDS.length)], JESTER_RED);
      else floater(e[1], e[2], 'Pfff…', 0xb9c3cc);
      if (audible) sfx.jester(e[3]);
      break;
    case 'hog': // « Le Hérisson » (iteration 99): 0 rolls up, 1 unrolls bare, 2 dazes a foe, 3 bounces off a wall, 4 spines back
      if (e[3] !== 3 || Math.random() < 0.5) renderer.hogBurst(e[1], e[2], e[3]);
      if (e[3] === 0) floater(e[1], e[2], HOG_CURL_WORDS[Math.floor(Math.random() * HOG_CURL_WORDS.length)], HOG_SPINE); // the sounds, written: readable without them
      else if (e[3] === 1) floater(e[1], e[2], HOG_BARE_WORDS[Math.floor(Math.random() * HOG_BARE_WORDS.length)], 0xd9a05b);
      else if (e[3] === 2) floater(e[1], e[2], HOG_DAZE_WORDS[Math.floor(Math.random() * HOG_DAZE_WORDS.length)], 0xffb43d);
      else if (e[3] === 4) floater(e[1], e[2], 'Les piquants repoussent !', HOG_TIP);
      if (e[3] === 2 && online && e[4] === myTankId) controls.rumble(0.5, 220);
      if (audible) sfx.hog(e[3]);
      break;
    case 'turtle': // « La Tortue » (iteration 130): 0 into its shell, 1 its head out, 2 thrown on its back, 3 back on its feet
      renderer.turtleFx(e[1], e[2], e[3], e[4]);
      if (e[3] === 0) { if (Math.random() < 0.6) floater(e[1], e[2], TURTLE_HIDE_WORDS[Math.floor(Math.random() * TURTLE_HIDE_WORDS.length)], TURTLE_RIM); } // the sounds, written: readable without them
      else if (e[3] === 1) { if (Math.random() < 0.4) floater(e[1], e[2], 'Coucou !', TURTLE_SKIN); }
      else if (e[3] === 2) floater(e[1], e[2], TURTLE_FLIP_WORDS[Math.floor(Math.random() * TURTLE_FLIP_WORDS.length)], 0xffb43d);
      else if (e[3] === 3) floater(e[1], e[2], 'Hop, sur ses pattes !', TURTLE_SKIN);
      if (audible) sfx.turtle(e[3]);
      break;
    case 'gturtle': // « La Grande Tortue » (iteration 131): 0 « Ponte ! », 1 the eggs drop, 2 a shell strikes her bare back, 3 she falls, 4 an egg hatches
      renderer.gturtleFx(e[1], e[2], e[3], e[4]);
      if (e[3] === 0) floater(e[1], e[2], GT_LAY_WORDS[Math.floor(Math.random() * GT_LAY_WORDS.length)], GT_EGG); // the sounds, written: readable without them
      else if (e[3] === 2) floater(e[1], e[2], GT_HIT_WORDS[Math.floor(Math.random() * GT_HIT_WORDS.length)], GT_SLIT);
      else if (e[3] === 3) floater(e[1], e[2] - 0.8, 'Bonne nuit, mamie !', GT_BELL);
      else if (e[3] === 4 && Math.random() < 0.5) floater(e[1], e[2], 'Éclos !', GT_EGG);
      if (audible) sfx.gturtle(e[3]);
      break;
    case 'cuckoo': // « Le Coucou » (iteration 124): 0 the hour hand ticks on, 1 the bird comes out, 2 a fan flies, 3 midnight, 4 a hit sets the clock back, 5 it falls
      renderer.cuckooFx(e[1], e[2], e[3], e[4], e[5]);
      if (e[3] === 1) floater(e[1], e[2], e[5] === 12 ? 'Minuit !' : `${e[5]} heures…`, e[5] === 12 ? 0xff6fae : CK_GOLD); // the sounds, written: readable without them
      else if (e[3] === 2) floater(e[1], e[2], CK_SONG_WORDS[Math.floor(Math.random() * CK_SONG_WORDS.length)], CK_BIRD);
      else if (e[3] === 3) floater(e[1], e[2], 'Les douze coups !', 0xff6fae);
      else if (e[3] === 4) floater(e[1], e[2], CK_BACK_WORDS[Math.floor(Math.random() * CK_BACK_WORDS.length)], CK_BIRD);
      if (audible && e[3] !== 5) sfx.cuckoo(e[3], e[5]);
      break;
    case 'sleigh': // « Le Traîneau » (iteration 115): 0 its bells ring, 1 it sets off, 2 a present tumbles out, 3 the round is over, 4 a parcel drops, 5 its sack bursts
      renderer.sleighFx(e[1], e[2], e[3], e[4]);
      if (e[3] === 0) floater(e[1], e[2], SL_BELL_WORDS[Math.floor(Math.random() * SL_BELL_WORDS.length)], SL_GOLD); // the sounds, written: readable without them
      else if (e[3] === 1) floater(e[1], e[2], SL_GO_WORDS[Math.floor(Math.random() * SL_GO_WORDS.length)], SL_RED);
      else if (e[3] === 2) floater(e[1], e[2], SL_GIFT_WORDS[Math.floor(Math.random() * SL_GIFT_WORDS.length)], SL_GOLD);
      else if (e[3] === 5) floater(e[1], e[2], 'Tout le sac est vidé !', SL_GOLD);
      if (audible) sfx.sleigh(e[3]);
      break;
    case 'gsnow': // « Le Grand Bonhomme » (iteration 107): 0 a ball tumbles off and rolls, 1 it melts, 2 it raises its arms, 3 a fan of snowballs flies
      renderer.gbFx(e[1], e[2], e[3], e[4], e[5], e[6]);
      if (e[3] === 0) floater(e[1], e[2], GB_FALL_WORDS[e[5] >= 2 ? 0 : 1][Math.floor(Math.random() * 3)], GB_CARROT); // the sounds, written: readable without them
      else if (e[3] === 2) floater(e[1], e[2], GB_ARMS_WORDS[Math.floor(Math.random() * GB_ARMS_WORDS.length)], GB_SCARF);
      if (audible && e[3] !== 1) sfx.gsnow(e[3]);
      break;
    case 'pinata': // « La Piñata » (iteration 100): 0 a hit, a spray of sweets; 1 it bursts (its crate drops); « La Grande Piñata » (iteration 102): 2 it twirls, 3 a ring of sweets flies
      renderer.pinataBurst(e[1], e[2], e[3], e[4], e[5]);
      if (e[3] >= 2) {
        floater(e[1], e[2], (e[3] === 2 ? GP_TWIRL_WORDS : GP_RING_WORDS)[Math.floor(Math.random() * 4)], e[3] === 2 ? GP_PINK : 0xffd23f); // the sounds, written: readable without them
        if (audible) sfx.pinata(e[3]);
        break;
      }
      floater(e[1], e[2], (e[3] === 1 ? PIN_BURST_WORDS : PIN_HIT_WORDS)[Math.floor(Math.random() * (e[3] === 1 ? PIN_BURST_WORDS : PIN_HIT_WORDS).length)], e[3] === 1 ? 0xffd23f : PIN_PINK); // the sounds, written: readable without them
      if (audible) sfx.pinata(e[3]);
      break;
    case 'skate': // « La Patineuse » (iteration 97): 0 a pirouette starts, 1 the star flies
      if (e[3] === 0) floater(e[1], e[2], SKATE_SPIN_WORDS[Math.floor(Math.random() * SKATE_SPIN_WORDS.length)], SKATE_PINK); // the sound, written: readable without it
      else { renderer.skateStar(e[1], e[2], e[5] ?? 0); floater(e[1], e[2], 'Étoile !', SKATE_PINK); }
      if (audible) sfx.skate(e[3]);
      break;
    case 'scarab': // « Le Scarabée » (iteration 94): 0 digs in, 1 under, 2 the sand bulges, 3 out
      if (e[3] === 1 || e[3] === 3) renderer.scarabBurst(e[1], e[2], e[3]);
      if (e[3] === 0) floater(e[1], e[2], SCARAB_DIG[Math.floor(Math.random() * SCARAB_DIG.length)], SCARAB_OCHRE); // the sounds, written: readable without them
      if (e[3] === 2) floater(e[1], e[2], 'Ça bouge !', SCARAB_OCHRE);
      if (e[3] === 3) floater(e[1], e[2], SCARAB_OUT[Math.floor(Math.random() * SCARAB_OUT.length)], SCARAB_OCHRE);
      if (audible) sfx.scarab(e[3]);
      break;
    case 'erupt':
      renderer.erupt(e[1], e[2]);
      floater(e[1], e[2], 'Broum !', 0xd9822b);
      if (audible) sfx.erupt();
      break;
    case 'emote':
      // « Les bulles » (iteration 30): a quick-chat bubble above the tank
      showBubble(e[3], e[4], e[1], e[2]);
      if (audible || attract) sfx.emote(e[4]);
      break;
    case 'rally': {
      // « Suis-moi ! » (iteration 20): a horn, a ring around the leader, and the teammates answer
      // the demo has no tank list from a room: its own game knows the teams
      const who = (id: number): { team: number; pid?: string; color: number } | undefined => attract?.tanks.find((t) => t.id === id) ?? infos.get(id);
      const lead = who(e[3]);
      rallies++;
      floater(e[1], e[2], 'Suis-moi !', lead?.color ?? 0xffd23a);
      renderer.bonusBurst(e[1], e[2], lead?.color ?? 0xffd23a, false);
      if (audible || attract) sfx.rally();
      const mates = lastTanks.filter((t) => t.id !== e[3] && t.alive && who(t.id)?.team === lead?.team && isRivalId(who(t.id)?.pid));
      mates.forEach((t, k) => setTimeout(() => floater(t.x, t.y - 0.3, MATE_LINES[(e[4] + k + e[3]) % MATE_LINES.length], who(t.id)?.color ?? 0xffffff), 380 + k * 220));
      break;
    }
    case 'call':
      renderer.call(e[3], e[1], e[2]);
      floater(e[1], e[2], 'Il appelle la foudre !', 0x8fc0ff);
      if (audible) sfx.call();
      break;
    case 'plow': // « Le Chasse-neige » (iteration 84): [x, y, tankId, angle, what] 0 it revs, 1 it charges, 2 into a wall, 3 it brakes, 4 it comes to
      if (e[5] === 0) { floater(e[1], e[2] - 0.7, 'Vroum !', PLOW_BEACON); if (audible || attract) sfx.plow(0); }
      else if (e[5] === 1) { if (audible || attract) sfx.plow(1); }
      else if (e[5] === 2) { renderer.plowCrash(e[1], e[2], e[4], true); floater(e[1], e[2] - 0.7, 'Bing ! Sonné !', 0xffe14a); if (audible || attract) sfx.plow(2); }
      else if (e[5] === 3) { renderer.plowCrash(e[1], e[2], e[4], false); if (audible) sfx.plow(3); }
      break;
    case 'horn':
      // « Le Chalutier » (iteration 75) sounds its horn: a fan of nets is coming (written for those playing without the sound)
      floater(e[1], e[2] - 0.6, 'Tuuut !', 0xffffff);
      renderer.horn(e[3]);
      if (audible || attract) sfx.horn();
      break;
    case 'toot':
      // « Le Tortillard » (iteration 49): the whistle, written for those playing without the sound
      floater(e[1], e[2], 'Tchou-tchou !', 0xffffff);
      if (audible || attract) sfx.whistle();
      break;
    case 'rage':
      renderer.hurt(e[3], e[1], e[2]);
      floater(e[1], e[2], 'En colère !', 0xff3b2f);
      if (audible) sfx.rage();
      if (!$('#boss-bar').classList.contains('fort')) $('#boss-bar').classList.add('rage'); // (« Le siège »: the bar is the fort's)
      break;
  }
}

// ------------------------------------------------------------------ bonus: floating labels and HUD chips

const floatLayer = $('#floaters');
let rallies = 0; // « Suis-moi ! » calls seen (the smoke test checks the round trip)
const MATE_LINES = ['Compris !', 'J’arrive !', 'Je te couvre !', 'En route !', 'À tes ordres !'];

function floater(x: number, y: number, text: string, color: number) {
  const p = renderer.arenaToScreen(x, y, 1.1);
  const el = document.createElement('div');
  el.className = 'floater';
  el.textContent = text;
  el.style.setProperty('--c', hex(color));
  el.style.left = `${p.x}px`;
  el.style.top = `${p.y}px`;
  floatLayer.appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

let buffKey = -1;
function renderBuffs(flags: number) {
  const mask = flags & ~3;
  if (mask === buffKey) return;
  buffKey = mask;
  $('#hud-buffs').innerHTML = (Object.keys(BONUS_INFO) as BonusKind[])
    .filter((k) => mask & BONUS_INFO[k].flag)
    .map((k) => `<span class="buff" style="--c:${hex(BONUS_INFO[k].color)}">${BONUS_INFO[k].label}</span>`)
    .join('');
}

// ------------------------------------------------------------------ boss health bar

let bossFight = false;
let bossKey = '';
let lastLobSound = 0;
// « Le ball-trap » (iteration 96): the whistles of the cannonballs in the air (by landing spot), the run of balls shot down
const whistles: { x: number; y: number; at: number; stop: () => void }[] = [];
let lastWhistle = 0, flakRun = 0, flakAt = 0, flakHinted = false;
function whistleFor(x: number, y: number, dur: number) {
  const now = performance.now();
  for (let i = whistles.length - 1; i >= 0; i--) if (whistles[i].at < now) whistles.splice(i, 1);
  if (now - lastWhistle < 150 || whistles.length >= 4) return; // a whole barrage: a few whistles are enough
  lastWhistle = now;
  whistles.push({ x, y, at: now + dur * 1000, stop: sfx.fallWhistle(dur * 0.45, dur * 0.55) });
}
function cutWhistle(x: number, y: number) {
  let best = -1, bd = 3;
  whistles.forEach((w, i) => { const d = Math.hypot(w.x - x, w.y - y); if (d < bd) { bd = d; best = i; } });
  if (best >= 0) { whistles[best].stop(); whistles.splice(best, 1); }
}
let lastGateSound = 0; // « Les interrupteurs » (iteration 40)
let lastMirrorSound = 0; // « Les miroirs » (iteration 57)
const charging = new Set<number>();
const alerted = new Set<number>();
let lastAlert = 0;
/** Health bar of the toughest enemy on the table, and the warning whine when the boss charges a volley. */
function updateBoss(tanks: RTank[], hpOf: (id: number) => number, maxOf: (id: number) => number) {
  // the finale of « La ronde des boss » (iteration 28) has two bosses: the bar adds them up
  const bosses = tanks.filter((t) => t.alive && maxOf(t.id) > 1 && isBossKind(renderer.tankKind(t.id) ?? ''));
  const boss: RTank | undefined = bosses[0];
  const bar = $('#boss-bar');
  for (const t of tanks) {
    const on = !!((t.fx ?? 0) & FLAG_CHARGING) && t.alive;
    if (on && !charging.has(t.id) && online && (renderer.tankKind(t.id) === 'boss' || renderer.tankKind(t.id) === 'sower' || renderer.tankKind(t.id) === 'bombard')) sfx.bossCharge();
    if (on) charging.add(t.id); else charging.delete(t.id);
    const seen = !!((t.fx ?? 0) & FLAG_ALERT) && t.alive;
    if (seen && !alerted.has(t.id) && online && performance.now() - lastAlert > 400) { sfx.alert(); lastAlert = performance.now(); }
    if (seen) alerted.add(t.id); else alerted.delete(t.id);
  }
  // « Le siège » (iteration 76): the bar follows the fort, not the boss (whose hits still show as floaters)
  const fort = tanks.find((t) => renderer.tankKind(t.id) === 'fort');
  if (fort && screen === 'game') {
    const max = maxOf(fort.id), hp = fort.alive ? Math.min(max, hpOf(fort.id)) : 0;
    const key = `fort:${hp}/${max}:${plankPile}`;
    if (key === bossKey) return;
    bossKey = key;
    bar.hidden = false;
    bar.className = `fort${hp <= max / 4 ? ' rage' : ''}`;
    bar.classList.toggle('fallen', hp <= 0);
    $('#boss-name').textContent = plankPile >= 0 ? `Le fort · planches ${plankPile} / ${PLANKS_PER_TURRET}` : 'Le fort'; // « Les renforts » (iteration 78)
    $('#boss-hp').textContent = `${hp} / ${max}`;
    $('#boss-fill').style.width = `${max ? (100 * hp) / max : 0}%`;
    return;
  }
  if (!boss || screen !== 'game') {
    if (bossKey) { bar.hidden = true; bar.className = ''; bossKey = ''; }
    return;
  }
  bar.classList.remove('fort', 'fallen');
  let hp = 0, max = 0;
  for (const b of bosses) { hp += hpOf(b.id); max += maxOf(b.id); }
  const ckHour = renderer.cuckooHour(boss.id); // « Le Coucou » (iteration 124): the bar tells the time on its clock
  const key = `${bosses.map((b) => b.id).join('+')}:${hp}/${max}:${ckHour ?? ''}`;
  if (key === bossKey) return;
  bossKey = key;
  bar.hidden = false;
  bar.classList.toggle('rage', bosses.some((b) => hpOf(b.id) <= maxOf(b.id) / 2));
  const bossKind = renderer.tankKind(boss.id) ?? 'boss';
  $('#boss-name').textContent = bosses.map((b) => specOf(renderer.tankKind(b.id) ?? 'boss').label).join(' + ') + (ckHour === undefined || bosses.length > 1 ? '' : ckHour === 12 ? ' · minuit !' : ` · ${ckHour} h`);
  bar.classList.toggle('late', ckHour !== undefined && ckHour >= 11);
  bar.classList.toggle('duo', bosses.length > 1);
  bar.classList.toggle('drill', bossKind === 'drill');
  bar.classList.toggle('thunder', bossKind === 'thunder');
  bar.classList.toggle('sower', bossKind === 'sower');
  bar.classList.toggle('bombard', bossKind === 'bombard');
  bar.classList.toggle('train', bossKind === 'train');
  bar.classList.toggle('magus', bossKind === 'magus');
  bar.classList.toggle('windmill', bossKind === 'windmill');
  bar.classList.toggle('trawler', bossKind === 'trawler');
  bar.classList.toggle('plow', bossKind === 'plow');
  bar.classList.toggle('spinner', bossKind === 'spinner');
  bar.classList.toggle('bigpinata', bossKind === 'bigpinata');
  bar.classList.toggle('bigsnowman', bossKind === 'bigsnowman');
  bar.classList.toggle('sleigh', bossKind === 'sleigh');
  bar.classList.toggle('cuckoo', bossKind === 'cuckoo');
  bar.classList.toggle('bigturtle', bossKind === 'bigturtle');
  $('#boss-hp').textContent = `${hp} / ${max}`;
  $('#boss-fill').style.width = `${(100 * hp) / max}%`;
}

// ------------------------------------------------------------------ « Les bulles » (iteration 30): quick chat

const bubbles = new Map<number, { el: HTMLDivElement; until: number; x: number; y: number }>();
let bubblesShown = 0;

/** A comic-strip bubble above a tank, in its colour, that follows it for EMOTE_TIME seconds. */
function showBubble(id: number, n: number, x: number, y: number) {
  const text = EMOTES[n];
  if (!text) return;
  bubbles.get(id)?.el.remove();
  const el = document.createElement('div');
  el.className = 'bubble';
  el.style.setProperty('--c', hex(attract?.tankById(id)?.color ?? renderer.tankColor(id) ?? infos.get(id)?.color ?? 0xffffff));
  const inner = document.createElement('span');
  inner.className = `e${n}`;
  inner.innerHTML = `${icon(EMOTE_ICONS[n] ?? 'chat')} ${escapeHtml(text)}`; // « Les finitions » (iteration 46): each line has its icon
  el.appendChild(inner);
  floatLayer.appendChild(el);
  bubbles.set(id, { el, until: performance.now() + EMOTE_TIME * 1000, x, y });
  bubblesShown++;
  placeBubbles();
}

function placeBubbles() {
  if (!bubbles.size) return;
  const now = performance.now();
  for (const [id, b] of bubbles) {
    if (now > b.until) { b.el.remove(); bubbles.delete(id); continue; }
    const t = lastTanks.find((k) => k.id === id);
    if (t) { b.x = t.x; b.y = t.y; }
    if (renderer.hideOn) b.el.style.visibility = renderer.tankShown(id) ? '' : 'hidden'; // « Le cache-cache » (iteration 123): a hidden tank's bubble stays hidden too
    const p = renderer.arenaToScreen(b.x, b.y, 1.2);
    b.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
    if (now > b.until - 300) b.el.classList.add('out');
  }
}

function clearBubbles() {
  for (const b of bubbles.values()) b.el.remove();
  bubbles.clear();
}

let lastEmoteAt = 0;
/** Ask the room to show line n above my tank (keys 1 to 6, the d-pad or the « Bulles » button). */
function sayEmote(n: number) {
  closeEmotePad();
  if (!online || screen !== 'game' || !EMOTES[n]) return;
  const now = performance.now();
  if (now - lastEmoteAt < EMOTE_GAP * 1000) return;
  lastEmoteAt = now;
  send({ t: 'emote', n });
}

const emotePad = $('#emote-pad');
emotePad.innerHTML = EMOTES.map((t, i) => `<button data-emote="${i}" class="e${i}"><kbd>${i + 1}</kbd>${icon(EMOTE_ICONS[i])} ${t}</button>`).join('');
function closeEmotePad() { $('#emote-pad').hidden = true; } // (safe before the pad is filled)
$('#hud-emote').addEventListener('click', (e) => {
  (e.currentTarget as HTMLElement).blur();
  emotePad.hidden = !emotePad.hidden;
  if (!emotePad.hidden) sfx.click();
});
emotePad.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-emote]');
  if (b) { b.blur(); sayEmote(Number(b.dataset.emote)); }
});

// « La roue des bulles » (iteration 46): hold the right button over the table, slide toward a line, let go.
// A quick right click still lays a mine. The wheel stays on the screen side of the pointer, never outside the window.
const WHEEL_R = 96;
const wheelEl = document.createElement('div');
wheelEl.id = 'emote-wheel';
wheelEl.hidden = true;
wheelEl.innerHTML = `<div class="w-disc"></div><div class="w-pointer"></div>${EMOTES.map((t, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / EMOTES.length;
  return `<div class="w-item e${i}" style="--x:${(Math.cos(a) * WHEEL_R).toFixed(1)}px;--y:${(Math.sin(a) * WHEEL_R).toFixed(1)}px">${icon(EMOTE_ICONS[i])}<span>${t}</span></div>`;
}).join('')}<div class="w-hub">${icon('chat')}</div>`;
document.body.appendChild(wheelEl);
const wheel = { x: 0, y: 0, sel: -1, opened: 0 };
/** Which line the pointer points at, -1 in the middle of the wheel. */
function wheelPick(px: number, py: number) {
  const dx = px - wheel.x, dy = py - wheel.y;
  if (Math.hypot(dx, dy) < 26) return -1;
  const step = (2 * Math.PI) / EMOTES.length;
  return ((Math.round((Math.atan2(dy, dx) + Math.PI / 2) / step) % EMOTES.length) + EMOTES.length) % EMOTES.length;
}
function wheelSelect(n: number) {
  if (n === wheel.sel) return;
  wheel.sel = n;
  wheelEl.querySelectorAll('.w-item').forEach((el, i) => el.classList.toggle('on', i === n));
  wheelEl.classList.toggle('picked', n >= 0);
  if (n >= 0) { wheelEl.style.setProperty('--a', `${(n * 360) / EMOTES.length}deg`); sfx.wheelTick(n); }
}
function openWheel(x: number, y: number) {
  const m = WHEEL_R + 62;
  wheel.x = Math.max(m, Math.min(innerWidth - m, x));
  wheel.y = Math.max(m - 20, Math.min(innerHeight - m + 20, y));
  wheel.sel = -2;
  wheelSelect(-1);
  wheelEl.style.left = `${wheel.x}px`;
  wheelEl.style.top = `${wheel.y}px`;
  wheelEl.hidden = false;
  wheelEl.classList.remove('out');
  wheel.opened = performance.now();
  document.body.classList.add('wheel-open');
  sfx.wheelOpen();
}
function closeWheel(say: boolean) {
  if (wheelEl.hidden) return -1;
  const n = wheel.sel;
  document.body.classList.remove('wheel-open');
  wheelEl.classList.add('out');
  setTimeout(() => { if (wheelEl.classList.contains('out')) wheelEl.hidden = true; }, 160);
  if (!say || n < 0) { sfx.wheelClose(); return -1; }
  return n;
}
controls.wheel = (phase, x, y) => {
  if (phase === 'open') {
    if (!online || screen !== 'game' || council || treeOpen || reel || !$('#menu').hidden) return false;
    closeEmotePad();
    openWheel(x, y);
    return true;
  }
  if (phase === 'move') { wheelSelect(wheelPick(x, y)); return true; }
  const n = closeWheel(phase === 'close');
  if (n >= 0) sayEmote(n);
  return true;
};

addEventListener('keydown', (e) => {
  const tag = (e.target as HTMLElement)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || e.repeat || council || treeOpen || !online || screen !== 'game') return;
  const m = e.code.match(/^(?:Digit|Numpad)([1-6])$/);
  if (m) sayEmote(Number(m[1]) - 1);
});

// ------------------------------------------------------------------ name tags

const tagLayer = $('#names');
const tagEls = new Map<number, HTMLDivElement>();
function updateNameTags(tanks: RTank[]) {
  const seen = new Set<number>();
  for (const t of tanks) {
    const info = infos.get(t.id);
    if (!info?.pid || !t.alive || !online) continue;
    if (renderer.hideOn && !renderer.tankShown(t.id)) continue; // « Le cache-cache » (iteration 123): a hidden tank's name stays hidden too
    seen.add(t.id);
    let el = tagEls.get(t.id);
    if (!el) {
      el = document.createElement('div');
      el.className = 'tag';
      el.style.setProperty('--c', hex(info.color));
      el.textContent = info.pid === pid ? `${info.name} (toi)` : info.name ?? '';
      tagLayer.appendChild(el);
      tagEls.set(t.id, el);
    }
    const p = renderer.arenaToScreen(t.x, t.y, 0.95);
    el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
  }
  for (const [id, el] of tagEls) if (!seen.has(id)) { el.remove(); tagEls.delete(id); }
}

// ------------------------------------------------------------------ HUD / lobby / results

/** Player name of a tank (online: from the level infos; demo: from the local game). */
function tankName(id: number) {
  return infos.get(id)?.name ?? attract?.tankById(id)?.name;
}

// ------------------------------------------------------------------ mole mode (iteration 8)

function renderRole() {
  const el = $('#hud-role');
  el.hidden = myRole === undefined || !online || currentMode !== 'taupe';
  el.className = myRole ? 'mole' : 'loyal';
  el.innerHTML = myRole ? `${icon('mask')} Tu es la taupe` : `${icon('shield')} Loyal`;
}

function showRoleBanner(mole: boolean) {
  if (mole) banner('Rôle secret', 'Tu es la taupe !', 'Fais échouer les missions sans te faire démasquer. Un ricochet « malheureux » est vite arrivé…', 'intro mole');
  else banner('Rôle secret', 'Tu es loyal', 'Une taupe se cache parmi vous : finissez les 3 missions ou démasquez-la au conseil.', 'intro loyal');
}

/** The council card: vote buttons while it runs, then the ballots and the verdict. Also used by the demo with made-up players. */
function renderCouncil(c: CouncilState, players: PlayerInfo[], me: string, vote: string | undefined) {
  const el = $('#council');
  el.hidden = false;
  el.dataset.done = c.done ? '1' : '';
  const byId = new Map(players.map((p) => [p.id, p]));
  const canVote = !c.done && c.voters.includes(me);
  el.querySelector('.c-kicker')!.textContent = `Conseil · ${c.why === 'cleared' ? 'mission réussie' : 'mission échouée'}`;
  el.querySelector('.c-title')!.textContent = c.done ? 'Le conseil a tranché' : 'Qui est la taupe ?';
  el.querySelector('.c-sub')!.textContent = c.done
    ? ''
    : canVote ? 'Accuse un joueur (touches 1 à 4) ou personne (0). Une erreur coûte une vie !' : 'Les joueurs votent…';
  const tally = new Map<string, string[]>();
  if (c.done && c.votes) for (const [v, t] of Object.entries(c.votes)) if (t) tally.set(t, [...(tally.get(t) ?? []), v]);
  const row = (id: string, i: number) => {
    const p = byId.get(id);
    const name = p ? escapeHtml(p.name) : '?';
    const cls = [vote === id && !c.done ? 'on' : '', c.done && c.accused === id ? (c.wasMole ? 'unmasked' : 'accused') : ''].join(' ');
    const by = (tally.get(id) ?? []).map((v) => `<i class="dot" style="--c:${hex(byId.get(v)?.color ?? 0x888888)}"></i>`).join('');
    const right = c.done ? `<span class="by">${by}</span>` : c.voted.includes(id) ? '<span class="ok">✓ a voté</span>' : '<span class="tally">réfléchit…</span>';
    return `<button data-v="${escapeHtml(id)}" class="${cls}" ${!canVote || id === me ? 'disabled' : ''}><i class="dot" style="--c:${hex(p?.color ?? 0x888888)}"></i><span class="nm">${name}${id === me ? ' <em>(toi)</em>' : ''}</span>${canVote && id !== me ? `<kbd>${i + 1}</kbd>` : ''}${right}</button>`;
  };
  const nobody = c.done ? '' : `<button data-v="" class="${vote === '' ? 'on' : ''}" ${canVote ? '' : 'disabled'}><span class="nm">Personne</span>${canVote ? '<kbd>0</kbd>' : ''}</button>`;
  el.querySelector('.c-votes')!.innerHTML = c.voters.map(row).join('') + nobody;
  $<HTMLElement>('#council .c-timer i').style.width = `${(100 * c.left) / (c.done ? VERDICT_SECONDS : COUNCIL_SECONDS)}%`;
  const v = el.querySelector('.c-verdict')!;
  if (!c.done) { v.textContent = ''; v.className = 'c-verdict'; return; }
  const acc = c.accused ? byId.get(c.accused)?.name ?? '?' : '';
  v.className = `c-verdict ${c.accused ? (c.wasMole ? 'good' : 'bad') : ''}`;
  v.textContent = !c.accused
    ? 'Pas de majorité : personne n’est accusé.'
    : c.wasMole ? `${acc} était la taupe ! Démasquée !` : `${acc} était loyal… Vous perdez une vie.`;
}

function councilVerdictSfx(c: CouncilState) {
  if (!c.accused) sfx.click();
  else if (c.wasMole) sfx.jingle('clear');
  else sfx.jingle('fail');
}

/** Council timer bar, run locally between messages. */
function updateCouncilTimer() {
  if (!council || $('#council').hidden) return;
  const total = council.done ? VERDICT_SECONDS : COUNCIL_SECONDS;
  const left = Math.max(0, council.left - (performance.now() - councilAt) / 1000);
  $<HTMLElement>('#council .c-timer i').style.width = `${(100 * left) / total}%`;
}

function castVote(who: string) {
  if (!council || council.done || !council.voters.includes(pid) || who === pid) return;
  myVote = who;
  sfx.click();
  send({ t: 'vote', who });
  renderCouncil(council, lobbyPlayers, pid, myVote);
}
$('#council').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-v]');
  if (b && !b.disabled && online) castVote(b.dataset.v ?? '');
});
// a gamepad plugged in mid-game: say how it plays (iteration 13, players asked for it)
addEventListener('gamepadconnected', () => {
  toast('Manette prête : stick gauche pour rouler, stick droit pour viser, gâchette droite (ou X) pour tirer, gâchette gauche (ou A) pour une mine.', 5000);
});

addEventListener('keydown', (e) => {
  if (!council || !online || (e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
  const m = e.code.match(/^(?:Digit|Numpad)([0-4])$/);
  if (!m) return;
  const n = Number(m[1]);
  if (n === 0) castVote('');
  else if (council.voters[n - 1]) castVote(council.voters[n - 1]);
});

// ------------------------------------------------------------------ coop campaign: galons and the skill tree (iteration 19)

function myProg(): Progress | undefined {
  return treeDemo ?? prog[pid];
}

function onProgress(msg: Extract<ServerMsg, { t: 'phase' }>, prev: Phase, tally?: Tally) {
  const before = prog[pid];
  prog = msg.prog ?? {};
  training = msg.training ?? [];
  const now = prog[pid];
  if (now && before && now.g > before.g) {
    const free = freeGalons(now);
    floaterOnMe(now.g - before.g > 1 ? `+${now.g - before.g} galons !` : '+1 galon !');
    if (msg.phase === 'playing') toast(`Nouveau galon ! ${free} à dépenser : touche K ou bouton ★ (effet à la mission suivante).`, 3200);
    sfx.bonus();
  }
  if (!now && !treeDemo) { if (treeOpen) closeTree(); return; }
  if (msg.phase === 'cleared' && training.includes(pid) && prev !== 'cleared') {
    // « Le bilan » (iteration 45): the sheet first (the room gave it the time), then the skill tree
    const wait = tally ? sheetLength() + 600 : 0;
    treeEnd = performance.now() + TRAINING_SECONDS * 1000 + wait;
    if (wait) treeDue = performance.now() + wait;
    else openTree(true);
  } else if (msg.phase !== 'cleared' && (treeAuto || treeDue)) { treeDue = 0; closeTree(); }
  else if (treeOpen) drawTree();
}

function floaterOnMe(text: string) {
  const me = lastTanks.find((t) => t.id === myTankId);
  if (me) floater(me.x, me.y - 0.4, text, 0xffd23a);
}

function drawTree() {
  const p = myProg();
  if (!p) return;
  const isTraining = treeAuto && (training.includes(pid) || !!treeDemo) && (phase === 'cleared' || !!treeDemo);
  renderTree($('#skills'), { prog: p, training: isTraining, left: Math.max(0, (treeEnd - performance.now()) / 1000), total: TRAINING_SECONDS, flash: treeFlash });
  treeFlash = undefined;
}

function openTree(auto = false) {
  if (!myProg()) return;
  treeOpen = true;
  treeAuto = auto;
  if (auto) hideBanner(); // the card says « Mission réussie » itself
  drawTree();
  if (!auto) sfx.click();
}

function closeTree() {
  treeOpen = false;
  treeAuto = false;
  $('#skills').hidden = true;
}

function buySkill(b: number) {
  const p = myProg();
  if (!p || !canBuy(p, b)) return;
  sfx.build();
  treeFlash = b;
  if (treeDemo) { treeDemo.r[b]++; drawTree(); return; }
  send({ t: 'skill', b });
}

function treeReady() {
  if (!treeDemo && training.includes(pid)) send({ t: 'skill', b: -1 });
  closeTree();
}

function updateTreeTimer() {
  if (!treeOpen || !treeAuto) return;
  const bar = document.querySelector<HTMLElement>('#skills .s-timer i');
  if (bar) bar.style.width = `${(100 * Math.max(0, treeEnd - performance.now())) / (TRAINING_SECONDS * 1000)}%`;
}

$('#skills').addEventListener('click', (e) => {
  const el = e.target as HTMLElement;
  const node = el.closest<HTMLButtonElement>('button[data-b]');
  if (node && !node.disabled) { buySkill(Number(node.dataset.b)); return; }
  if (el.closest('button[data-ready]')) treeReady();
});
$('#hud-galons').addEventListener('click', () => (treeOpen ? treeReady() : openTree()));
addEventListener('keydown', (e) => {
  const tag = (e.target as HTMLElement)?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || council) return;
  if (e.code === 'KeyK' && !e.repeat && (online && currentMode === 'coop' || treeDemo)) { if (treeOpen) treeReady(); else openTree(); return; }
  if (!treeOpen) return;
  const m = e.code.match(/^(?:Digit|Numpad)([1-3])$/);
  if (m) buySkill(Number(m[1]) - 1);
});

function renderGalons() {
  const el = $<HTMLButtonElement>('#hud-galons');
  const p = prog[pid];
  el.hidden = !(online && currentMode === 'coop' && p);
  if (!p || el.hidden) return;
  const free = freeGalons(p);
  el.classList.toggle('has', canBuyAny(p));
  el.innerHTML = `★ <b>${free}</b><i style="width:${(100 * (p.xp % XP_PER_GALON)) / XP_PER_GALON}%"></i>`;
  el.title = `${free} galon${free > 1 ? 's' : ''} à dépenser · ${p.xp} XP (touche K : l’arbre des galons)`;
}

function renderHud() {
  renderGalons();
  const livesEl = $('#hud-lives');
  const lived = coopLike(currentMode) && currentMode !== 'siege'; // (« Le siège »: no lives, only the fort counts)
  livesEl.innerHTML = lived ? `<span class="tank-ico"></span> × ${lives}` : '';
  livesEl.title = lived ? `${lives} vie${lives > 1 ? 's' : ''} pour toute l’équipe` : '';
  const myColor = infos.get(myTankId)?.color;
  if (myColor !== undefined) $('#hud').style.setProperty('--me', hex(myColor));
  renderRole();
  $('#hud-rally').hidden = !hasMates();
  $('#hud-emote').hidden = !online;
  if (!online) closeEmotePad();
  const sb = $('#scoreboard');
  if (teamPlay(currentMode)) {
    sb.innerHTML = TEAM_NAMES.map((n, i) => `<div class="sb-row ctf${myTeam === i + 1 ? ' mine' : ''}"><i style="--c:${hex(TEAM_COLORS[i])}"></i><span>${n}</span><b>${teamScores[i]}</b></div>`).join('');
  } else if (currentMode === 'caisses') {
    // « La chasse aux caisses » (iteration 37): crates this round, then rounds won
    sb.innerHTML = [...infos.values()]
      .filter((t) => t.kind === 'player')
      .map((t) => ({ t, n: huntGot.get(t.id) ?? 0 }))
      .sort((a, b) => b.n - a.n)
      .map(({ t, n }) => `<div class="sb-row hunt${t.id === myTankId ? ' mine' : ''}"><i style="--c:${hex(t.color)}"></i><span>${escapeHtml(t.name ?? '?')}${isRivalId(t.pid ?? '') ? ' <em>IA</em>' : ''}</span><em class="crates" title="Caisses de la manche">▣ ${n}</em><b title="Manches gagnées">${scores[t.pid ?? ''] ?? 0}</b></div>`)
      .join('');
  } else if (currentMode === 'couronne') {
    // « La couronne » (iteration 50): the reign of each tank this round (a gauge up to the throne), then rounds won
    sb.innerHTML = crownRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      id: t.id, name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), tenths: crownHeld.get(t.id) ?? 0, rounds: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId, king: t.id === crownHolder,
    })));
  } else if (currentMode === 'cachecache') {
    // « Le cache-cache » (iteration 123): who counts and who seeks, finds this round, then points
    sb.innerHTML = hideRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), finds: hideView?.finds.get(t.id) ?? 0, points: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId,
      first: hideView?.first === t.id, seeker: !!hideView?.seekers.includes(t.id), seen: !!hideView?.seen.has(t.id),
    })));
  } else if (currentMode === 'chaises') {
    // « Les chaises musicales » (iteration 117): who sits, who is out, stools kept this round, then rounds won
    const snap = snaps[snaps.length - 1];
    sb.innerHTML = chairRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), seats: chairView?.seats.get(t.id) ?? 0, rounds: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId,
      sat: !!chairView?.chairs.some((c) => c.by === t.id), out: !!snap && !((snap.T.get(t.id)?.[5] ?? 1) & 1),
    })));
  } else if (currentMode === 'petard') {
    // « Le pétard » (iteration 61): who carries it, who is out, handovers this round, then rounds won
    const snap = snaps[snaps.length - 1];
    sb.innerHTML = petardRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), passes: petardPasses.get(t.id) ?? 0, rounds: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId,
      hot: t.id === petardHolder, out: !!snap && !((snap.T.get(t.id)?.[5] ?? 1) & 1),
    })));
  } else if (currentMode === 'peinture') {
    // « La peinture » (iteration 67): the share of the table each colour covers (a gauge), then rounds won
    sb.innerHTML = paintRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), pct: paintPct(paintCnt.get(t.id) ?? 0, paintOpen), rounds: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId,
    })));
  } else if (currentMode === 'rallye') {
    // « Le rallye » (iteration 82): the lap of each racer and a gauge of its checkpoints, then rounds won
    sb.innerHTML = raceRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), done: raceProg.get(t.id)?.done ?? 0, rounds: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId,
    })));
  } else if (currentMode === 'billard' || currentMode === 'curling') {
    // « Le billard » (iteration 106): the points of the round, then rounds won (the same rows as the pinball counters); « Le curling » (iteration 109) too
    sb.innerHTML = flipRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), pts: bilPts.get(t.id) ?? 0, rounds: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId,
    })));
  } else if (currentMode === 'flipper') {
    // « Le flipper » (iteration 72): the counters of the round, then rounds won
    sb.innerHTML = flipRows([...infos.values()].filter((t) => t.kind === 'player').map((t) => ({
      name: t.name ?? '?', color: t.color, bot: isRivalId(t.pid ?? ''), pts: flipPts.get(t.id) ?? 0, rounds: scores[t.pid ?? ''] ?? 0, mine: t.id === myTankId,
    })));
  } else if (currentMode === 'versus') {
    sb.innerHTML = lobbyPlayers
      .filter((p) => scores[p.id] !== undefined)
      .sort((a, b) => (scores[b.id] ?? 0) - (scores[a.id] ?? 0))
      .map((p) => `<div class="sb-row"><i style="--c:${hex(p.color)}"></i><span>${escapeHtml(p.name)}${p.bot !== undefined ? ' <em>IA</em>' : ''}</span><b>${scores[p.id] ?? 0}</b></div>`)
      .join('');
  } else sb.innerHTML = '';
  const isHost = lobbyPlayers.find((p) => p.id === pid)?.host;
  $('#menu-lobby').hidden = !isHost;
}

/** « Le rallye » (iteration 82): the scoreboard rows, the furthest along first: the lap, over a gauge of the checkpoints passed. */
function raceRows(rows: { name: string; color: number; bot: boolean; done: number; rounds: number; mine: boolean }[]) {
  const top = Math.max(0, ...rows.map((r) => r.done));
  return rows.sort((a, b) => b.done - a.done || b.rounds - a.rounds)
    .map((r) => `<div class="sb-row race${r.mine ? ' mine' : ''}${r.done > 0 && r.done === top ? ' lead' : ''}" style="--c:${hex(r.color)}"><i style="--c:${hex(r.color)}"></i><span>${escapeHtml(r.name)}${r.bot ? ' <em>IA</em>' : ''}</span><em class="laps" title="${r.done} balise${r.done > 1 ? 's' : ''} sur ${RALLY_TOTAL}"><u style="width:${Math.round((100 * Math.min(RALLY_TOTAL, r.done)) / RALLY_TOTAL)}%"></u>${r.done >= RALLY_TOTAL ? 'Arrivé !' : `Tour ${rallyLap(r.done)}/${RALLY_LAPS}`}</em><b title="Manches gagnées">${r.rounds}</b></div>`)
    .join('');
}

/** « Le flipper » (iteration 72): the scoreboard rows, the highest score first, its counter in big digits. */
function flipRows(rows: { name: string; color: number; bot: boolean; pts: number; rounds: number; mine: boolean }[]) {
  const top = Math.max(0, ...rows.map((r) => r.pts));
  return rows.sort((a, b) => b.pts - a.pts || b.rounds - a.rounds)
    .map((r) => `<div class="sb-row flip${r.mine ? ' mine' : ''}${r.pts > 0 && r.pts === top ? ' lead' : ''}" style="--c:${hex(r.color)}"><i style="--c:${hex(r.color)}"></i><span>${escapeHtml(r.name)}${r.bot ? ' <em>IA</em>' : ''}</span><em class="pts" title="Points de la manche">${flipFmt(r.pts)}</em><b title="Manches gagnées">${r.rounds}</b></div>`)
    .join('');
}

/** « La peinture » (iteration 67): the scoreboard rows, the widest colour first, each with a gauge of paint. */
function paintRows(rows: { name: string; color: number; bot: boolean; pct: number; rounds: number; mine: boolean }[]) {
  const top = Math.max(0, ...rows.map((r) => r.pct));
  return rows.sort((a, b) => b.pct - a.pct || b.rounds - a.rounds)
    .map((r) => `<div class="sb-row paint${r.mine ? ' mine' : ''}${r.pct > 0 && r.pct === top ? ' lead' : ''}" style="--c:${hex(r.color)}"><i style="--c:${hex(r.color)}"></i><span>${escapeHtml(r.name)}${r.bot ? ' <em>IA</em>' : ''}</span><em class="pct" title="Part de la table à sa couleur">${r.pct} %</em><b title="Manches gagnées">${r.rounds}</b><u style="width:${Math.min(100, r.pct)}%"></u></div>`)
    .join('');
}

/** « Le cache-cache » (iteration 123): the scoreboard rows, most points first; the seekers carry a lantern, the one who counted a star. */
function hideRows(rows: { name: string; color: number; bot: boolean; finds: number; points: number; mine: boolean; first: boolean; seeker: boolean; seen: boolean }[]) {
  return rows.sort((a, b) => b.points - a.points || Number(b.seeker) - Number(a.seeker))
    .map((r) => `<div class="sb-row hide${r.mine ? ' mine' : ''}${r.seeker ? ' seek' : ''}${r.seen ? ' seen' : ''}"><i style="--c:${hex(r.color)}"></i><span>${r.seeker ? `${icon('lantern')} ` : ''}${escapeHtml(r.name)}${r.bot ? ' <em>IA</em>' : ''}</span><em class="passes" title="${r.first ? 'Compte et cherche' : r.seeker ? 'Trouvé : cherche à son tour' : 'Caché'}">${r.first ? 'compte' : r.seeker ? 'trouvé' : 'caché'}${r.finds ? ` · ${r.finds}` : ''}</em><b title="Points">${r.points}</b></div>`)
    .join('');
}

/** « Le cache-cache » (iteration 123): what the HUD says, from my side of the game. */
function hideHud(v: HideView | undefined, left: number, me: number) {
  if (!v) return 'Cache-cache';
  const s = Math.ceil(left);
  const seeking = v.seekers.includes(me), first = v.first === me;
  const hidden = v.seekers.length ? [...infos.values()].filter((t) => t.kind === 'player' && !v.seekers.includes(t.id)).length : 0;
  if (v.phase === 0) return first ? `Tu comptes… ${s}` : `Cache-toi ! ${s}`;
  if (v.phase === 2) return 'Coucou !';
  const clock = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  if (seeking) return `${first ? 'Cherche' : 'Trouvé : cherche à ton tour'} · ${hidden} caché${hidden > 1 ? 's' : ''} · ${clock}`;
  if ((v.catch.get(me) ?? 0) > 0) return `On t’a vu ! File ! · ${clock}`;
  return `${v.seen.has(me) ? 'Repéré !' : 'Caché'} · ${clock}`;
}

/** « Le cache-cache » (iteration 123): the events of the game (see HIDE_START… in cachecache.ts). */
function hideEvent(x: number, y: number, what: number, a: number, b: number, audible: boolean) {
  const me = online && a === myTankId;
  const tankOf = (id: number) => (online ? infos.get(id) : attract?.tankById(id));
  const name = tankOf(a)?.name ?? '';
  const demoOn = !!attractVs?.hide && document.body.classList.contains('demo') && screen === 'game';
  const color = (id: number) => (online ? infos.get(id)?.color : attract?.tankById(id)?.color) ?? renderer.tankColor(id) ?? HIDE_COLOR;
  if (what === HIDE_TICK) {
    if (audible) sfx.hide(b ? 6 : 0, a);
    const seeker = online ? hideView?.first : attract?.hide?.first;
    const t = seeker ? (online ? lastTanks.find((k) => k.id === seeker) : attract?.tankById(seeker)) : undefined;
    if (!b && t) floater(t.x, t.y - 0.7, `${HIDE_COUNT + 1 - a}…`, HIDE_COLOR);
    else if (b && a <= 5) floater(W / 2, 1.2, `${a}`, 0xff8a70);
  } else if (what === HIDE_START) {
    if (audible) sfx.hide(1);
    floater(x, y - 0.8, 'J’arrive !', HIDE_COLOR);
    if (online && audible && phase === 'playing') toast(me ? 'À toi de chercher ! Promène ta lanterne : qui reste dans sa lumière est trouvé.' : `${name || 'Le chercheur'} a fini de compter : il arrive avec sa lanterne !`, 2400);
    if (me) controls.rumble(0.4, 160);
  } else if (what === HIDE_FOUND) {
    renderer.hideFound(x, y, color(a));
    if (audible) sfx.hide(2, online && (me || b === myTankId) ? 1 : 0);
    floater(x, y - 0.7, me ? 'Trouvé !' : online && b === myTankId ? 'Je t’ai vu !' : 'Trouvé !', me ? 0xff8a70 : HIDE_COLOR);
    if (online && audible && me) toast('Trouvé ! À ton tour de chercher avec ta lanterne.', 2400);
    else if ((online && audible) || demoOn) toast(name ? `${name} est trouvé${tankOf(b)?.name ? ` par ${tankOf(b)!.name}` : ''} !` : 'Trouvé !', 1800);
    if (me) controls.rumble(0.7, 220);
  } else if (what === HIDE_SPOTTED) {
    if (me) { floater(x, y - 0.7, 'Oups, la lumière !', 0xff8a70); if (audible) sfx.hide(3); controls.rumble(0.3, 120); }
  } else if (what === HIDE_SAFE_EV) {
    renderer.starPuff(x, y, 0.6);
    floater(x, y - 0.7, `Coucou ! +${HIDE_SAFE}`, color(a));
    if (audible && (me || !online)) sfx.hide(4);
  } else if (what === HIDE_ALL) {
    if (audible) sfx.hide(5);
    floater(W / 2, H / 2 - 1, 'Tout le monde est trouvé !', HIDE_COLOR);
  } else if (what === HIDE_DOUSED) {
    floater(x, y - 0.8, me ? 'Ta lanterne s’éteint !' : 'Lanterne éteinte !', 0x9fb4ff);
  }
  if (attract && attractVs?.hide) renderVsBoard();
  else renderHud();
}

/** « Les chaises musicales » (iteration 117): the scoreboard rows, most rounds first; the seated glow, the ones out are struck out. */
function chairRows(rows: { name: string; color: number; bot: boolean; seats: number; rounds: number; mine: boolean; sat: boolean; out: boolean }[]) {
  return rows.sort((a, b) => b.rounds - a.rounds || Number(a.out) - Number(b.out))
    .map((r) => `<div class="sb-row chairs${r.mine ? ' mine' : ''}${r.sat ? ' sat' : ''}${r.out ? ' out' : ''}"><i style="--c:${hex(r.color)}"></i><span>${r.sat ? `${icon('chair')} ` : ''}${escapeHtml(r.name)}${r.bot ? ' <em>IA</em>' : ''}</span><em class="passes" title="Chaises trouvées cette manche">${icon('chair')} ${r.seats}</em><b title="Manches gagnées">${r.rounds}</b></div>`)
    .join('');
}

/** « Les chaises musicales » (iteration 117): what the HUD says, the music playing or the seconds left to sit down. */
function chairHud(ph: number, left: number, n: number, sat: boolean) {
  if (ph !== 1) return '♪ La musique joue…';
  const s = Math.ceil(left);
  return sat ? `Assis ! Tiens bon · ${s}` : `Stop ! ${n} chaise${n > 1 ? 's' : ''} · ${s}`;
}

/** « Les chaises musicales » (iteration 117): the events of the stools (see CHAIR_STOPPED… in chaises.ts). */
function chairEvent(x: number, y: number, what: number, a: number, b: number, audible: boolean) {
  const me = online && a === myTankId;
  const tankOf = (id: number) => (online ? infos.get(id) : attract?.tankById(id));
  const name = tankOf(a)?.name ?? '';
  const demoOn = !!attractVs?.chairs && document.body.classList.contains('demo') && screen === 'game';
  if (what === CHAIR_STOPPED) {
    setMusicChairs(2);
    if (audible) sfx.chair(0);
    renderer.chairsStop();
    floater(W / 2, H / 2 - 1, 'STOP !', CHAIR_COLOR);
    if (online && audible && phase === 'playing') toast(`La musique s’arrête ! ${a} chaise${a > 1 ? 's' : ''} : vite, assieds-toi !`, 1800);
    if (online) controls.rumble(0.4, 160);
  } else if (what === CHAIR_SAT) {
    renderer.chairSit(x, y, renderer.tankColor(a));
    if (audible) sfx.chair(1, me);
    floater(x, y - 0.6, me ? 'Assis !' : 'Pouf !', me ? 0xffe9a0 : renderer.tankColor(a));
  } else if (what === CHAIR_KNOCKED) {
    if (audible) sfx.chair(2, me);
    floater(x, y - 0.8, me ? 'Éjecté !' : online && b === myTankId ? 'Place libre !' : 'Éjecté !', 0xffd45a);
    if (me) controls.rumble(0.6, 180);
  } else if (what === CHAIR_LEFT) {
    if (me) floater(x, y - 0.6, 'Tu te lèves !', 0xffd45a);
  } else if (what === CHAIR_OUT) {
    renderer.bonusBurst(x, y, CHAIR_COLOR, true);
    renderer.starPuff(x, y, 0.8);
    floater(x, y - 0.6, 'Pas de chaise !', CHAIR_COLOR);
    if (audible) sfx.chair(3, me);
    if (online && audible && me) toast('Pas de chaise pour toi : tu es éliminé de la manche !', 2600);
    else if ((online && audible) || demoOn) toast(name ? `${name} reste debout : éliminé !` : 'Éliminé !', 1800);
    if (me) controls.rumble(0.8, 260);
  } else if (what === CHAIR_PLAY) {
    setMusicChairs(1);
    if (audible) sfx.chair(4);
    floater(W / 2, H / 2 - 1, `♪ C’est reparti ! ${a} en lice`, 0xffe9a0);
  } else if (what === CHAIR_NOBODY) {
    setMusicChairs(1);
    floater(W / 2, H / 2 - 1, 'Personne d’assis : on rejoue !', 0xffe9a0);
  }
  if (attract && attractVs?.chairs) renderVsBoard();
  else renderHud();
}

/** « Le pétard » (iteration 61): the scoreboard rows, most rounds first; the carrier's row burns, the blown-up ones are struck out. */
function petardRows(rows: { name: string; color: number; bot: boolean; passes: number; rounds: number; mine: boolean; hot: boolean; out: boolean }[]) {
  return rows.sort((a, b) => b.rounds - a.rounds || Number(a.out) - Number(b.out))
    .map((r) => `<div class="sb-row petard${r.mine ? ' mine' : ''}${r.hot ? ' hot' : ''}${r.out ? ' out' : ''}"><i style="--c:${hex(r.color)}"></i><span>${r.hot ? `${icon('petard')} ` : ''}${escapeHtml(r.name)}${r.bot ? ' <em>IA</em>' : ''}</span><em class="passes" title="Pétards refilés cette manche">⇄ ${r.passes}</em><b title="Manches gagnées">${r.rounds}</b></div>`)
    .join('');
}

/** « La couronne » (iteration 50): the scoreboard rows, longest reign first; the crowned tank's row glows. */
function crownRows(rows: { id: number; name: string; color: number; bot: boolean; tenths: number; rounds: number; mine: boolean; king: boolean }[]) {
  return rows.sort((a, b) => b.tenths - a.tenths)
    .map((r) => `<div class="sb-row crown${r.mine ? ' mine' : ''}${r.king ? ' king' : ''}"><i style="--c:${hex(r.color)}"></i><span>${escapeHtml(r.name)}${r.bot ? ' <em>IA</em>' : ''}</span><em class="reign" title="Secondes de règne (${CROWN_HOLD} pour gagner la manche)"><u style="width:${Math.min(100, r.tenths / (CROWN_HOLD * 10) * 100).toFixed(1)}%"></u>${Math.floor(r.tenths / 10)} s</em><b title="Manches gagnées">${r.rounds}</b></div>`)
    .join('');
}

function renderLobby() {
  const me = lobbyPlayers.find((p) => p.id === pid);
  const isHost = !!me?.host;
  $('#room-code').textContent = roomCode;
  // « Drapeaux » (iteration 24): the tanks of the list take turns, one for the Bleus, one for the Rouges
  const order = lobbyPlayers.filter((p) => p.connected);
  const teamTag = (p: PlayerInfo) => {
    if (!teamPlay(lobbyMode)) return '';
    const k = order.indexOf(p);
    return k < 0 ? '' : `<b class="team-tag" style="--c:${hex(TEAM_COLORS[ctfTeam(k) - 1])}">${TEAM_NAMES[ctfTeam(k) - 1]}</b>`;
  };
  $('#lobby-players').innerHTML = Array.from({ length: 4 }, (_, i) => {
    const p = lobbyPlayers[i];
    if (!p) return `<li class="empty"><i></i><span>En attente d'un joueur…</span></li>`;
    const w = p.id === pid ? myWeapon : p.weapon ?? 'canon';
    if (p.bot !== undefined) {
      // a versus rival (iteration 17) or a coop teammate (iteration 20): the host changes its level with a click, or sends it home
      const lvl = RIVAL_LEVELS[rivalLevel(p.bot)];
      const who = lobbyMode === 'coop' || lobbyMode === 'siege' ? 'ce coéquipier' : 'ce rival';
      return `<li style="--c:${hex(p.color)}" class="rival"><i></i><span>${escapeHtml(p.name)} <em>(IA)</em></span>${teamTag(p)}<b class="wpn">${WEAPON_INFO[w].label}</b>`
        + `<button class="rival-lvl lv${rivalLevel(p.bot)}" data-rival-lvl="${escapeHtml(p.id)}" ${isHost ? '' : 'disabled'} title="${lvl.desc}${isHost ? ' (clique pour changer)' : ''}">${lvl.label}</button>`
        + (isHost ? `<button class="rival-del" data-rival-del="${escapeHtml(p.id)}" title="Retirer ${who}" aria-label="Retirer ${who}">×</button>` : '') + '</li>';
    }
    return `<li style="--c:${hex(p.color)}" class="${p.connected ? '' : 'off'}"><i></i><span>${escapeHtml(p.name)}${p.id === pid ? ' <em>(toi)</em>' : ''}</span>${teamTag(p)}<b class="wpn">${WEAPON_INFO[w].label}</b>${p.host ? '<b class="host">Hôte</b>' : ''}</li>`;
  }).join('');
  const rivalBox = $('#rival-select');
  rivalBox.hidden = !rivalMode(lobbyMode) || !isHost;
  const mates = lobbyMode === 'coop' || lobbyMode === 'siege'; // « Le siège » (iteration 76): teammates too
  rivalBox.querySelector('.kicker')!.textContent = mates ? 'Coéquipiers' : 'Rivaux';
  $('#btn-rival').textContent = mates ? '+ Ajouter un coéquipier (IA)' : '+ Ajouter un rival (IA)';
  const full = lobbyPlayers.filter((p) => p.connected).length >= 4 || lobbyPlayers.filter((p) => p.bot !== undefined).length >= MAX_RIVALS;
  $<HTMLButtonElement>('#btn-rival').disabled = full || phase !== 'lobby';
  document.querySelectorAll<HTMLButtonElement>('#mode-select button').forEach((b) => {
    b.classList.toggle('on', b.dataset.mode === lobbyMode);
    b.disabled = !isHost;
  });
  const start = $<HTMLButtonElement>('#btn-start');
  start.hidden = !isHost;
  $('#lobby-wait').hidden = isHost;
  const n = lobbyPlayers.filter((p) => p.connected).length;
  const need = needsTwo(lobbyMode) ? 2 : lobbyMode === 'taupe' ? TAUPE_MIN_PLAYERS : 1;
  const noMap = lobbyMode === 'atelier' && !lobbyAtelier;
  start.disabled = n < need || noMap;
  start.textContent = n < need ? (needsTwo(lobbyMode) ? 'Ajoute un rival ou invite un ami' : `Il faut ${need} joueurs`) : noMap ? 'Dessine d’abord ta mission' : phase === 'lobby' ? 'Lancer la partie' : 'Partie en cours…';
  renderLobbyAtelier(isHost);
  const today = dayNumber();
  $('#mode-desc').textContent = lobbyMode === 'daily'
    ? `Défi du jour (${dayLabel(today)}) : ${DAILY_STAGES} missions générées, les mêmes pour tout le monde aujourd’hui, avec 3 vies et sans vie bonus. Consigne du jour : ${TWIST_INFO[dailyTwist(today)].label.toLowerCase()}. ${TWIST_INFO[dailyTwist(today)].desc} Le chrono décide du classement.`
    : lobbyMode === 'rush'
    ? `La ronde des boss : ${cap(rushOrder(weekNumber(today)).map((b) => BOSS_NAMES[b]).join(', '))}, l’un après l’autre, puis le bouquet final : ${BOSS_NAMES[rushDuo(weekNumber(today))[0]]} et ${BOSS_NAMES[rushDuo(weekNumber(today))[1]]} ensemble. ${RUSH_LIVES} vies, sans vie bonus ; les coups portés restent acquis quand on recommence. L’ordre change chaque lundi, et le chrono décide du classement de la semaine.`
    : lobbyMode === 'taupe'
    ? `La taupe (${TAUPE_MIN_PLAYERS} ou 4 joueurs) : ${TAUPE_STAGES} missions en coop… mais l’un de vous, tiré au sort en secret, veut les faire échouer. Après chaque mission, le conseil vote : démasquez la taupe pour gagner, mais accuser un innocent coûte une vie. La taupe gagne si vous perdez vos 3 vies.`
    : lobbyMode === 'atelier'
    ? (lobbyAtelier
      ? `Atelier : « ${lobbyAtelier.name} », une mission dessinée par l’hôte, à jouer en coop avec ${ATELIER_LIVES} vies.${lobbyAtelier.night ? ' De nuit.' : ''}${lobbyAtelier.storm ? ' Sous l’orage.' : ''}${lobbyAtelier.wind ? ' Dans le vent.' : ''}${lobbyAtelier.fog ? ' Dans le brouillard.' : ''}`
      : 'Atelier : l’hôte dessine sa propre mission (murs, liège, trous, tunnels, portails, ennemis et même un boss), puis vous la jouez en coop.')
    : lobbyMode === 'siege'
    ? `Le siège : en coop, un fort en bois au milieu de la table, et des vagues de tanks ennemis qui arrivent par les bords pour l’assiéger. Chaque obus qui le touche lui coûte un point de vie (${fortMaxHp(1)} au départ, plus quand vous êtes nombreux) ; s’il tombe, la partie est finie. Toi, tu reviens près du fort ${SIEGE_RESPAWN} secondes après avoir sauté, et tes obus ne lui font rien. Chaque vague repoussée le répare un peu. Chaque ennemi abattu lâche une planche (un boss, trois) : ${PLANKS_PER_TURRET} planches ramassées bâtissent une tourelle en bois sur l’un des quatre chantiers autour du fort, qui vise et tire toute seule ; quand les quatre sont debout, les planches réparent le fort. Toutes les 5 vagues, un boss mène l’assaut et la table change. Combien de vagues tiendrez-vous ?${siegeBest() ? ` Ton record : ${siegeBest()} vague${siegeBest() > 1 ? 's' : ''}.` : ''} Pas assez de monde ? Ajoute des coéquipiers pilotés par l’ordinateur.`
    : lobbyMode === 'coop'
    ? `Campagne coopérative : ${LEVELS.length + Object.keys(EXTRA_LEVELS).length} missions faites main, mêlées aux missions générées à l’infini, avec un boss toutes les 10 missions. Vies partagées, +1 vie toutes les 5 missions. Des caisses bonus tombent pendant les missions. Pas assez de monde ? Ajoute jusqu’à 3 coéquipiers pilotés par l’ordinateur.`
    : lobbyMode === 'drapeau'
    ? `Drapeaux : les Bleus contre les Rouges (les tanks de la liste sont répartis un sur deux). Chaque équipe a son drapeau planté à sa base : file prendre celui d’en face et rapporte-le chez toi pour gagner la manche. Un tank touché revient à sa base ${CTF_RESPAWN} secondes plus tard ; le porteur touché lâche le drapeau, et un coéquipier le renvoie à la base d’un simple contact. Sans drapeau rapporté en ${Math.floor(CTF_ROUND / 60)} min ${CTF_ROUND % 60}, c’est l’égalité. Première équipe à ${CTF_TARGET} manches. Les rivaux pilotés par l’ordinateur complètent les équipes.`
    : lobbyMode === 'caisses'
    ? `La chasse aux caisses : chacun pour soi, ${HUNT_ROUND} secondes par manche, et les caisses pleuvent. Chaque caisse ramassée vaut un point (et son bonus). Un tank touché lâche une de ses caisses et revient dans son coin ${HUNT_RESPAWN_TXT} secondes plus tard. À ${HUNT_GOLD_AT} secondes de la fin tombe la caisse dorée : ${HUNT_GOLD} points d’un coup ! Le plus gros tas gagne la manche, premier à ${HUNT_TARGET} manches. Ajoute des rivaux pilotés par l’ordinateur si vous êtes peu.`
    : lobbyMode === 'ballon'
    ? `Le ballon : les Bleus contre les Rouges (les tanks de la liste sont répartis un sur deux), un gros ballon de plage au milieu de la table et un but de chaque côté. Chaque obus qui frappe le ballon le fait rouler, chaque tank qui fonce dedans le pousse, et le souffle d’une mine l’envoie valser. Un but gagne la manche, et la première équipe à ${BALL_TARGET} buts remporte le match. Un tank touché revient sur son terrain ${BALL_RESPAWN_TXT} secondes plus tard. Gare aux ricochets : le tir ami compte ! Pas assez de joueurs ? Ajoute des rivaux.`
    : lobbyMode === 'baudruche'
    ? `Les baudruches : chacun pour soi, et chaque tank part avec ${BALLOON_START} ballons attachés à sa tourelle. Chaque coup (obus, mine, ricochet) coupe une ficelle : le ballon s’envole et flotte quelques secondes au ras de la table. Passe dessous pour l’attacher à ta tourelle, jusqu’à ${BALLOON_MAX} ! Sans ballon, tu es éliminé. Au bout d’une minute, les ballons se dégonflent un à un. Le dernier tank debout gagne la manche, premier à ${BALLOON_TARGET}. Seul ? Ajoute des rivaux.`
    : lobbyMode === 'puzzle'
    ? `Le puzzle : chacun pour soi sur une table découpée comme un puzzle en bois. Après quelques secondes de calme, les pièces se détachent une à une, du bord vers le centre (ou des côtés vers le milieu) : une pièce qui tremble tombe dans le noir un instant plus tard, avec tout ce qu’il y a dessus, murs, mines… et tanks ! Les obus détruisent toujours. Le dernier tank debout gagne la manche, premier à ${PUZZLE_TARGET}. Seul ? Ajoute des rivaux pilotés par l’ordinateur.`
    : lobbyMode === 'rallye'
    ? `Le rallye : chacun pour soi, une course de ${RALLY_LAPS} tours entre quatre arches de bois plantées autour de la table. Chacun part de l’arche devant son coin et doit passer les quatre dans l’ordre, dans le sens des aiguilles d’une montre : son arche de départ est sa ligne d’arrivée, et une flèche à sa couleur montre la suivante. Les obus et les mines sont toujours là : un tank touché repart de la dernière arche qu’il a passée, ${RALLY_RESPAWN_TXT} secondes plus tard. Le premier arrivé gagne la manche (au bout de ${RALLY_ROUND} secondes, le plus avancé), premier à ${RALLY_TARGET}. Les caisses « Turbo » tombent plus souvent !`
    : lobbyMode === 'curling'
    ? `Le curling : chacun pour soi sur un étang gelé, avec une grande cible peinte au milieu de la glace, la maison. Chaque tank part avec ${CURL_STONES} pierres à sa couleur, alignées devant lui. Un obus fait glisser une pierre d’environ cinq cases, puis elle s’arrête net : dose tes tirs ! Les pierres s’entrechoquent, tes chenilles les poussent, tes mines les dispersent et les trous d’eau les avalent. Toutes les ${CURL_TALLY} secondes, la maison compte : chaque pierre rapporte à son propriétaire ${CURL_RING_PTS[0]} points au cœur, ${CURL_RING_PTS[1]} au deuxième anneau, ${CURL_RING_PTS[2]} au bord. Place tes pierres tôt, garde-les, chasse celles des autres. Au bout de ${CURL_ROUND} secondes, le plus gros score gagne la manche, premier à ${CURL_TARGET} manches. Seul ? Ajoute des rivaux pilotés par l’ordinateur.`
    : lobbyMode === 'billard'
    ? `Le billard : chacun pour soi sur un tapis vert à six poches, avec dix billes rangées en triangle au milieu. Tes obus frappent les billes comme une queue de billard, tes chenilles les poussent, tes mines les dispersent, et les billes s’entrechoquent. Chaque bille qui tombe dans une poche rapporte un point à qui l’a touchée en dernier ; la noire en vaut ${BILLARD_BLACK}. Quand la table est vide (ou au bout de ${BILLARD_ROUND} secondes), le plus gros score gagne la manche, premier à ${BILLARD_TARGET} manches. Seul ? Ajoute des rivaux pilotés par l’ordinateur.`
    : lobbyMode === 'flipper'
    ? `Le flipper : chacun pour soi, ${FLIP_ROUND} secondes par manche sur une table de flipper couverte de champignons. Chaque champignon que touchent tes obus rapporte 10 points, puis 20, 30… le long d’un même tir. Le champignon d’or rapporte ${FLIP_JACKPOT} fois plus (le jackpot !), puis il s’allume ailleurs. Un tank touché vaut ${FLIP_KILL} points et revient dans son coin. Le plus gros score gagne la manche, premier à ${FLIP_TARGET} manches. Seul ? Ajoute des rivaux pilotés par l’ordinateur.`
    : lobbyMode === 'peinture'
    ? `La peinture : chacun pour soi, ${PAINT_ROUND} secondes par manche sur une table toute nue. Tes chenilles peignent le sol à ta couleur, chaque ricochet de tes obus laisse une tache au pied du mur, tes mines éclaboussent large, et un tank que tu touches éclate en une flaque à ta couleur. La peinture recouvre la peinture : à la fin du chrono, la plus grande surface gagne la manche. Premier à ${PAINT_TARGET} manches. Seul ou à deux ? Ajoute des rivaux pilotés par l’ordinateur.`
    : lobbyMode === 'cachecache'
    ? `Le cache-cache : chacun pour soi, sur une table plongée dans la nuit. À chaque manche, un tank compte jusqu’à ${HIDE_COUNT} sans bouger, pendant que les autres filent se cacher : derrière un mur, au fond d’une haie, dans un tunnel. Puis il part chercher avec sa lanterne. Qui reste un instant dans sa lumière (ou se fait frôler) est trouvé, et cherche à son tour avec une lanterne. Chaque tank trouvé rapporte un point à celui qui l’a trouvé ; au bout de ${HIDE_SEEK} secondes, chaque tank encore caché marque ${HIDE_SAFE} points. Les obus ne détruisent personne : ils sonnent, et éteignent une lanterne un moment. Tirer, c’est aussi se trahir ! Chacun compte à son tour ; premier à ${HIDE_TARGET} points.`
    : lobbyMode === 'chaises'
    ? `Les chaises musicales : chacun pour soi, au son d’un orgue de barbarie. Tant que la musique joue, roule, tire, place-toi : ici, les obus ne détruisent personne, ils sonnent une seconde. Quand la musique s’arrête, des chaises surgissent du plancher, une de moins que de tanks : roule sur l’une d’elles pour t’y asseoir et restes-y. Un obus fait tomber de sa chaise, et la place est à prendre ! Au bout de ${CHAIR_STOP} secondes, qui n’a pas de chaise est éliminé, puis la musique repart avec une chaise de moins. Le dernier assis gagne la manche, premier à ${CHAIR_TARGET} manches.`
    : lobbyMode === 'petard'
    ? `Le pétard : chacun pour soi, et un pétard allumé sur le dos de l’un des tanks. Ici, les obus ne détruisent personne : ils sonnent une seconde. Pour te débarrasser du pétard, fonce dans un autre tank ou touche-le d’un obus (en bande, c’est plus beau). Quand la mèche est consumée : boum, son porteur sort de la manche et un nouveau pétard s’allume. Le dernier debout gagne. Premier à ${PETARD_TARGET} manches. Seul ou à deux ? Ajoute des rivaux pilotés par l’ordinateur.`
    : lobbyMode === 'couronne'
    ? `La couronne : chacun pour soi, et une seule couronne posée sur son coussin au milieu de la table. Roule dessus pour la mettre : chaque seconde passée couronné compte, et ${CROWN_HOLD} secondes en tout font gagner la manche. Touché ? Elle tombe là où tu es, et le premier qui passe la ramasse ; laissée à terre ${CROWN_RETURN} secondes, elle rentre sur son coussin. Un tank touché revient dans son coin ${CROWN_RESPAWN_TXT} secondes plus tard. Au bout de ${Math.floor(CROWN_ROUND / 60)} min ${CROWN_ROUND % 60}, le plus long règne l’emporte. Premier à ${CROWN_TARGET} manches. Ajoute des rivaux pilotés par l’ordinateur si vous êtes peu.`
    : 'Chacun pour soi : le dernier tank debout marque un point. Premier à 5 manches. Les caisses bonus tombent plus souvent : fonce les chercher ! Seul ou à deux ? Ajoute des rivaux pilotés par l’ordinateur.';
  renderWeapons();
  renderCheckpoints(isHost);
  renderHud();
}

/** Top view of a cannon, for the arsenal cards. */
function weaponIcon(w: Weapon, color: number) {
  const c = hex(color), dark = '#2a2b33';
  const hull = `<rect x="4" y="7" width="26" height="16" rx="4" fill="${c}" opacity=".55"/><rect x="3" y="4" width="28" height="4" rx="2" fill="${dark}"/><rect x="3" y="22" width="28" height="4" rx="2" fill="${dark}"/>`;
  const dome = `<circle cx="16" cy="15" r="6.5" fill="${c}" stroke="${dark}" stroke-width="1.2"/>`;
  const parts: Record<Weapon, string> = {
    canon: `<rect x="18" y="13" width="18" height="4" rx="1.5" fill="${dark}"/><rect x="34" y="12" width="4" height="6" rx="1" fill="${dark}"/>`,
    ricochet: `<rect x="18" y="13.5" width="21" height="3" rx="1.2" fill="${dark}"/><rect x="25" y="12" width="2" height="6" rx="1" fill="#ffb43d"/><rect x="31" y="12" width="2" height="6" rx="1" fill="#ffb43d"/><path d="M38 9 l3 3 -3 3" fill="none" stroke="#ffb43d" stroke-width="1.6" stroke-linecap="round"/>`,
    fusee: `<rect x="17" y="11.5" width="17" height="7" rx="3" fill="${dark}"/><path d="M34 11.5 l6 3.5 -6 3.5z" fill="#ff7a1a"/>`,
    sapeur: `<rect x="18" y="13" width="13" height="4" rx="1.5" fill="${dark}"/><circle cx="5" cy="9.5" r="2.6" fill="#f4c542"/><circle cx="5" cy="15" r="2.6" fill="#f4c542"/><circle cx="5" cy="20.5" r="2.6" fill="#f4c542"/>`,
    tromblon: `<path d="M18 13.2 h10 l9 -5 v14 l-9 -5 h-10z" fill="${dark}"/><circle cx="40" cy="9" r="1.9" fill="#7ec8e3"/><circle cx="41.5" cy="15" r="1.9" fill="#f4c542"/><circle cx="40" cy="21" r="1.9" fill="#e86a8a"/>`,
    avion: `<rect x="18" y="13" width="12" height="4" rx="1.5" fill="${dark}"/><path d="M29 15 q5 -7 9 -6" fill="none" stroke="${dark}" stroke-width="1" stroke-dasharray="1.6 1.6"/><path d="M35 5 l8 3.6 -8 2.2 1.2 -2.2z" fill="#fbf7ec" stroke="#8a7a5a" stroke-width=".8" stroke-linejoin="round"/><path d="M35 5 l1.2 3.6" stroke="#8a7a5a" stroke-width=".6"/><rect x="2" y="10" width="8" height="10" rx="1" fill="#fbf7ec" stroke="#b9a988" stroke-width=".8"/><path d="M3 13 h6 M3 15.5 h6 M3 18 h6" stroke="#d8cbb0" stroke-width=".7"/>`,
    bulles: `<path d="M18 12.6 h9 l4 -2.6 v10 l-4 -2.6 h-9z" fill="${dark}"/><circle cx="38.5" cy="10" r="4.4" fill="#bfeaff" fill-opacity=".55" stroke="#7fc8ef" stroke-width="1"/><circle cx="37" cy="8.6" r="1.1" fill="#fff"/><circle cx="40.5" cy="21" r="2.6" fill="#ffd6f2" fill-opacity=".6" stroke="#e8a0d8" stroke-width=".8"/><rect x="2" y="9.5" width="7" height="11" rx="2" fill="#7fc8ef"/><rect x="2" y="9.5" width="7" height="3" rx="1.2" fill="#e8f7ff"/>`,
    obusier: `<circle cx="27" cy="15" r="7" fill="${dark}"/><circle cx="27" cy="15" r="4.6" fill="#11121a"/><circle cx="27" cy="15" r="7" fill="none" stroke="#d9a441" stroke-width="1.4"/><circle cx="38" cy="7" r="2.6" fill="#3a3b44"/><circle cx="41" cy="12" r="1.6" fill="#3a3b44" opacity=".6"/>`,
    boomerang: `<rect x="18" y="13.5" width="12" height="3" rx="1.2" fill="${dark}"/><path d="M31 4.5 Q41 7 40 15 Q39 23 31 25.5" fill="none" stroke="#7a4a22" stroke-width="5" stroke-linecap="round"/><path d="M31 4.5 Q41 7 40 15 Q39 23 31 25.5" fill="none" stroke="#c98a4b" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="4.5" r="1.6" fill="#ffb43d"/><circle cx="31" cy="25.5" r="1.6" fill="#ffb43d"/>`,
    balle: `<rect x="18" y="12.5" width="12" height="5" rx="2.4" fill="${dark}"/><path d="M30 15 q3 -9 6 0 q2 -6 4 0" fill="none" stroke="${dark}" stroke-width="1" stroke-dasharray="1.4 1.4"/><circle cx="40" cy="12" r="3.4" fill="${c}" stroke="${dark}" stroke-width=".9"/><path d="M36.8 11 q3.2 2 6.4 0" fill="none" stroke="#fff4d6" stroke-width="1.3"/><rect x="2" y="10" width="8" height="10" rx="2" fill="none" stroke="#c9a46a" stroke-width="1" stroke-dasharray="1.6 1"/><circle cx="6" cy="15" r="2.6" fill="${c}"/>`,
  };
  return `<svg viewBox="0 0 44 30" aria-hidden="true">${hull}${parts[w]}${dome}</svg>`;
}

function renderWeapons() {
  $('#weapon-select').innerHTML = WEAPONS.map((w) =>
    `<button data-w="${w}" class="${w === myWeapon ? 'on' : ''}" title="${WEAPON_INFO[w].desc}">${weaponIcon(w, myColor)}<span>${WEAPON_INFO[w].label}</span><small>${WEAPON_INFO[w].desc}</small></button>`).join('');
}
$('#weapon-select').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-w]');
  if (!b || !isWeapon(b.dataset.w)) return;
  sfx.click();
  myWeapon = b.dataset.w;
  try { localStorage.setItem('tanks.weapon', myWeapon); } catch {}
  send({ t: 'arm', w: myWeapon });
  renderLobby();
});

// versus rivals (iteration 17): add one, change its level, send it home
$('#btn-rival').addEventListener('click', () => { sfx.click(); send({ t: 'rival', op: 'add' }); });
$('#lobby-players').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-rival-lvl], button[data-rival-del]');
  if (!b || b.disabled) return;
  sfx.click();
  if (b.dataset.rivalLvl) send({ t: 'rival', op: 'lvl', id: b.dataset.rivalLvl });
  else send({ t: 'rival', op: 'del', id: b.dataset.rivalDel });
});

/** Coop checkpoints (mission 1, 6, 11…): the host picks among those reached on their browser. */
function renderCheckpoints(isHost: boolean) {
  const box = $('#from-select');
  box.hidden = lobbyMode !== 'coop';
  if (box.hidden) return;
  const last = Math.floor((bestMission - 1) / CHECKPOINT_EVERY) * CHECKPOINT_EVERY + 1;
  const list: number[] = [];
  for (let n = 1; n <= Math.max(last, lobbyFrom) + CHECKPOINT_EVERY && list.length < 9; n += CHECKPOINT_EVERY) list.push(n);
  if (list.length >= 9 && !list.includes(lobbyFrom)) list.push(lobbyFrom);
  box.querySelector('.chips')!.innerHTML = list.map((n) => {
    const locked = n > last && n !== lobbyFrom;
    return `<button data-n="${n}" class="${n === lobbyFrom ? 'on' : ''}" ${!isHost || locked ? 'disabled' : ''} title="${locked ? 'Atteins cette mission pour la débloquer' : `Commencer à la mission ${n}`}">${locked ? '🔒 ' : ''}${n}</button>`;
  }).join('');
}
$('#from-select').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-n]');
  if (!b || b.disabled) return;
  sfx.click();
  send({ t: 'from', n: Number(b.dataset.n) });
});

// ------------------------------------------------------------------ the workshop (iteration 14)

let workshopBack: Screen = 'home'; // where « Fermer » goes back to
const workshop = new Workshop($('#atelier'), {
  click: () => sfx.click(),
  place: (ch) => (ch === '.' ? sfx.click() : sfx.build()),
  close: () => { sfx.click(); show(roomCode ? 'lobby' : workshopBack === 'atelier' ? 'home' : workshopBack); },
  share: async (a) => {
    sfx.click();
    const url = `${location.origin}/#atelier=${encodeAtelier(a)}`;
    try {
      if (navigator.share && controls.touchMode) await navigator.share({ title: `Tanks! · ${a.name}`, url });
      else { await navigator.clipboard.writeText(url); toast('Lien de la mission copié : envoie-le à tes amis !'); }
    } catch {}
  },
  play: (a) => {
    sfx.click();
    const me = lobbyPlayers.find((p) => p.id === pid);
    if (roomCode && ws?.readyState === WebSocket.OPEN) {
      if (!me?.host) { toast('Seul l’hôte de la salle choisit la mission. Copie le lien pour la partager !'); return; }
      if (phase !== 'lobby') { toast('Une partie est en cours : attends le retour au salon.'); return; }
      send({ t: 'atelier', ...a });
      show('lobby');
      return;
    }
    wantAtelier = a;
    void createRoom($<HTMLButtonElement>('#btn-atelier'));
  },
});

function openWorkshop(a?: AtelierMap) {
  if (screen !== 'atelier') workshopBack = screen;
  if (a) workshop.set(a);
  show('atelier');
  workshop.open();
}

/** Lobby: preview of the room's workshop mission, with a button to edit it (host) or copy it (others). */
function renderLobbyAtelier(isHost: boolean) {
  const box = $('#lobby-atelier');
  box.hidden = lobbyMode !== 'atelier';
  if (box.hidden) return;
  const cv = box.querySelector('canvas')!;
  cv.hidden = !lobbyAtelier;
  if (lobbyAtelier) {
    requestAnimationFrame(() => drawMap(cv, lobbyAtelier!.map));
    const kinds = atelierKinds(lobbyAtelier.map);
    box.querySelector('.la-tanks')!.innerHTML = kinds.map((k) => `<span style="--c:${hex(enemyColor(k))}">${specOf(k).label}</span>`).join('');
  } else box.querySelector('.la-tanks')!.innerHTML = '';
  const btn = box.querySelector<HTMLButtonElement>('button')!;
  btn.textContent = isHost ? (lobbyAtelier ? 'Modifier dans l’atelier' : 'Ouvrir l’atelier') : 'Copier dans mon atelier';
  btn.disabled = !isHost && !lobbyAtelier;
}
$('#lobby-atelier button').addEventListener('click', () => {
  sfx.click();
  const host = lobbyPlayers.find((p) => p.id === pid)?.host;
  openWorkshop(lobbyAtelier);
  if (!host && lobbyAtelier) toast('Copie gardée dans ton atelier : tu peux la modifier et la partager.');
});
$('#btn-atelier').addEventListener('click', () => { sfx.click(); openWorkshop(); });


// ------------------------------------------------------------------ daily challenge

/** Running time of the daily run, ticking locally while the fight is on. */
function updateClock() {
  const el = $('#hud-clock');
  const st = dailyState ?? rushState;
  el.hidden = !st || !online;
  if (el.hidden || !st) return;
  const extra = phase === 'playing' ? Math.max(0, latestK - dailyK) : 0;
  const label = dailyState ? TWIST_INFO[dailyState.twist]?.label ?? '' : `Semaine du ${weekLabel(rushState!.week)}`;
  el.innerHTML = `⏱ ${formatTicks(st.ticks + extra)}<span>${escapeHtml(label)}</span>`;
}

function cap(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }

const ordinal = (n: number) => `${n}<sup>${n === 1 ? 'er' : 'e'}</sup>`;

function boardHtml(b: BoardDay | undefined, highlight?: number, stages = DAILY_STAGES, rush = false) {
  if (!b) return '<li class="empty">Classement indisponible pour l’instant.</li>';
  if (!b.entries.length) return !rush ? '<li class="empty">Personne n’a encore relevé ce défi : à toi l’honneur !</li>' : '<li class="empty">Personne n’a encore bouclé la ronde cette semaine : à toi l’honneur !</li>';
  return b.entries
    .map((e, i) => `<li class="${i + 1 === highlight ? 'me' : ''}"><span class="who">${e.team
      .map((p) => `<i style="--c:${hex(p.color)}"></i>${escapeHtml(p.name)}`)
      .join(', ')}</span><span class="stg">${e.cleared}/${stages}</span><span class="time">${formatTicks(e.ticks)}</span></li>`)
    .join('');
}

function dailyResultHtml(d: NonNullable<Results['daily']>) {
  const b = d.board;
  const rank = d.cleared > 0 && b?.rank
    ? `${ordinal(b.rank)} sur ${b.total} équipe${b.total > 1 ? 's' : ''} aujourd’hui`
    : d.cleared === 0 ? 'Aucune étape réussie : pas de chrono au classement. Retente ta chance !' : '';
  return `<div class="daily-result">
    <div class="big">${d.cleared}/${d.state.stages} étapes · <em>${formatTicks(d.state.ticks)}</em></div>
    ${rank ? `<p class="muted center">${rank}</p>` : ''}
    <ol class="board">${boardHtml(b, d.cleared > 0 ? b?.rank : undefined)}</ol>
  </div>`;
}

/** « La ronde des boss » (iteration 28): the time of each boss, then the weekly board. */
function rushResultHtml(d: NonNullable<Results['rush']>) {
  const b = d.board;
  const rank = d.cleared > 0 && b?.rank
    ? `${ordinal(b.rank)} sur ${b.total} équipe${b.total > 1 ? 's' : ''} cette semaine`
    : d.cleared === 0 ? 'Aucun boss vaincu : pas de chrono au classement. Retente ta chance !' : '';
  const order = rushStagesOf(d.state.week);
  const splits = order.map((bosses, i) => {
    const t = d.state.splits[i];
    return `<li class="${t === undefined ? 'todo' : 'done'}">${rushChip(bosses)}<span>${escapeHtml(cap(bosses.map((k) => BOSS_NAMES[k]).join(' et ')))}</span><em>${t === undefined ? '—' : formatTicks(t)}</em></li>`;
  }).join('');
  return `<div class="daily-result rush-result">
    <div class="big">${d.cleared}/${d.state.stages} boss · <em>${formatTicks(d.state.ticks)}</em></div>
    <ol class="rush-splits">${splits}</ol>
    ${rank ? `<p class="muted center">${rank}</p>` : ''}
    <ol class="board">${boardHtml(b, d.cleared > 0 ? b?.rank : undefined, RUSH_STAGES, true)}</ol>
  </div>`;
}

/** The bosses of each stage of a week: one by one, then the duo. */
function rushStagesOf(week: number): BossKind[][] { return [...rushOrder(week).map((b) => [b]), rushDuo(week)]; }
/** A round badge in the colours of the boss (two halves for the duo). */
function rushChip(bosses: BossKind[]) {
  const [a, b = a] = bosses.map((k) => hex(enemyColor(k)));
  return `<i class="rush-chip${bosses.length > 1 ? ' duo' : ''}" style="--a:${a};--b:${b}"></i>`;
}

/** The home screen card of « La ronde des boss »: this week's order and best runs. */
async function loadRush() {
  const week = weekNumber(dayNumber());
  $('#rush-week').textContent = `Semaine du ${weekLabel(week)}`;
  $('#rush-order').innerHTML = rushStagesOf(week).map((bs, i) =>
    `<li title="${escapeHtml(cap(bs.map((k) => BOSS_NAMES[k]).join(' et ')))}">${rushChip(bs)}<span>${i < 4 ? escapeHtml(specOf(bs[0]).label) : 'Duo'}</span></li>`).join('<li class="arrow">›</li>');
  try {
    const b = await fetch('/api/rush').then((r) => (r.ok ? (r.json() as Promise<BoardDay>) : undefined));
    $('#rush-board').innerHTML = boardHtml(b?.entries ? { ...b, entries: b.entries.slice(0, 3) } : undefined, undefined, RUSH_STAGES, true);
  } catch {
    $('#rush-board').innerHTML = boardHtml(undefined, undefined, RUSH_STAGES, true);
  }
}

/** The home screen card: today's twist and best runs. */
async function loadDaily() {
  void loadRush();
  const day = dayNumber();
  const tw = TWIST_INFO[dailyTwist(day)];
  $('#daily-date').textContent = dayLabel(day);
  $('#daily-twist').textContent = tw.label;
  $('#daily-desc').textContent = `${DAILY_STAGES} missions, les mêmes pour tout le monde aujourd’hui. ${tw.desc} 3 vies, seul ou à plusieurs : le chrono décide.`;
  try {
    const b = await fetch('/api/daily').then((r) => (r.ok ? (r.json() as Promise<BoardDay>) : undefined));
    $('#daily-board').innerHTML = boardHtml(b?.entries ? { ...b, entries: b.entries.slice(0, 5) } : undefined);
  } catch {
    $('#daily-board').innerHTML = boardHtml(undefined);
  }
}

function taupeResultHtml(t: NonNullable<Results['taupe']>, players: Results['players']) {
  const mole = players.find((p) => p.id === t.mole);
  const why = t.why === 'demasquee' ? 'Le conseil l’a démasquée !'
    : t.why === 'missions' ? `Les ${t.stages} missions sont accomplies malgré elle.`
    : `Plus de vies : le sabotage a réussi (${t.cleared}/${t.stages} missions).`;
  const mine = t.mole === pid;
  const verdict = (t.winner === 'taupe') === mine ? 'Victoire !' : 'Défaite…';
  return `<div class="taupe-result">
    <div class="kicker">La taupe était</div>
    <div class="reveal"><i class="dot" style="--c:${hex(mole?.color ?? 0x888888)}"></i>${escapeHtml(mole?.name ?? '?')}${mine ? ' (toi)' : ''}</div>
    <p class="muted">${why}</p>
    ${online || mole ? `<p class="win">${verdict}</p>` : ''}
  </div>`;
}

/** « Le bilan » (iteration 45): the stars of the game, and (campaign) all those kept on this device. */
function starsResultHtml(campaign: boolean) {
  const all = starTotal();
  return `<p class="run-stars"><span class="st">★</span> <b>${runStars.stars}</b> étoile${runStars.stars > 1 ? 's' : ''} sur ${3 * runStars.missions} possibles pendant cette partie${campaign && all.missions ? ` · ton carnet en compte <b>${all.stars}</b> sur ${all.missions} mission${all.missions > 1 ? 's' : ''}` : ''}</p>`;
}

function showResults(r: Results) {
  const kinds = Object.keys(SPECS).filter((k) => k !== 'player' && k !== 'fort' && k !== 'turret') as (keyof typeof SPECS)[];
  const title = r.daily
    ? (r.daily.cleared >= r.daily.state.stages ? 'Défi du jour relevé !' : `Défi du jour · ${r.daily.cleared}/${r.daily.state.stages} étapes`)
    : r.rush ? (r.rush.cleared >= r.rush.state.stages ? 'La ronde des boss est bouclée !' : `Ronde des boss · ${r.rush.cleared}/${r.rush.state.stages} boss`)
    : r.taupe ? (r.taupe.winner === 'taupe' ? 'La taupe l’emporte !' : 'Les loyaux l’emportent !')
    : r.atelier ? (r.atelier.won ? `« ${r.atelier.name} » réussie !` : `« ${r.atelier.name} » : plus de vies…`)
    : r.mode === 'ballon' && r.drapeau ? (r.drapeau.winner ? `Les ${TEAM_NAMES[r.drapeau.winner - 1]} remportent le match ! (${r.drapeau.teams[0]} à ${r.drapeau.teams[1]})` : `Match nul (${r.drapeau.teams[0]} à ${r.drapeau.teams[1]})`)
    : r.drapeau ? (r.drapeau.winner ? `Les ${TEAM_NAMES[r.drapeau.winner - 1]} remportent les drapeaux ! (${r.drapeau.teams[0]} à ${r.drapeau.teams[1]})` : `Égalité aux drapeaux (${r.drapeau.teams[0]} à ${r.drapeau.teams[1]})`)
    : r.mode === 'caisses' ? `${r.players[0]?.name ?? ''} remporte la chasse aux caisses !`
    : r.mode === 'couronne' ? `${r.players[0]?.name ?? ''} règne sur la table !`
    : r.mode === 'petard' ? `${r.players[0]?.name ?? ''} n’a jamais sauté !`
    : r.mode === 'cachecache' ? `${r.players[0]?.name ?? ''} est le roi du cache-cache !`
    : r.mode === 'chaises' ? `${r.players[0]?.name ?? ''} ne reste jamais debout !`
    : r.mode === 'peinture' ? `${r.players[0]?.name ?? ''} repeint la table à sa couleur !`
    : r.mode === 'flipper' ? `${r.players[0]?.name ?? ''} fait sauter la banque du flipper !`
    : r.mode === 'billard' ? `${r.players[0]?.name ?? ''} rafle le tapis vert !`
    : r.mode === 'curling' ? `${r.players[0]?.name ?? ''} règne sur la glace !`
    : r.mode === 'rallye' ? `${r.players[0]?.name ?? ''} remporte le rallye !`
    : r.mode === 'puzzle' ? `${r.players[0]?.name ?? ''} garde les pieds sur le puzzle !`
    : r.mode === 'baudruche' ? `${r.players[0]?.name ?? ''} s’envole avec la victoire !`
    : r.siege ? (r.siege.held ? `Le fort a tenu ${r.siege.held} vague${r.siege.held > 1 ? 's' : ''} !` : 'Le fort est tombé dès la première vague…')
    : r.mode === 'coop' ? `Partie terminée · Mission ${r.mission}` : `${r.players[0]?.name ?? ''} remporte le versus !`;
  const ctf = !!r.drapeau;
  const hunt = r.mode === 'caisses';
  const reign = r.mode === 'couronne';
  const pin = r.mode === 'flipper'; // « Le flipper » (iteration 72): the best score in a round
  const race = r.mode === 'rallye'; // « Le rallye » (iteration 82): checkpoints passed over the game
  const cue = r.mode === 'billard'; // « Le billard » (iteration 106): points potted over the game
  const curl = r.mode === 'curling'; // « Le curling » (iteration 109): points scored in the house over the game
  const daub = r.mode === 'peinture'; // « La peinture » (iteration 67): the best share of the table in a round
  const hot = r.mode === 'petard'; // « Le pétard » (iteration 61): firecrackers handed over
  const seat = r.mode === 'chaises'; // « Les chaises musicales » (iteration 117): stools kept
  const seek = r.mode === 'cachecache'; // « Le cache-cache » (iteration 123): hiders found
  const coop = coopLike(r.mode);
  const ff = coop && r.players.some((p) => p.ff !== undefined);
  const gal = r.players.some((p) => p.g !== undefined);
  $('#results-title').textContent = title;
  $('#results-body').innerHTML = `
    <table>
      <thead><tr><th>Joueur</th>${coop ? kinds.map((k) => `<th title="${specOf(k).label}"><i class="dot" style="--c:${hex(enemyColor(k))}"></i></th>`).join('') : '<th>Kills</th>'}${ff ? '<th title="Coéquipiers détruits">Tirs amis</th>' : ''}${gal ? '<th title="Galons gagnés pendant la campagne">★</th>' : ''}${ctf ? (r.mode === 'ballon' ? '<th title="Buts marqués">Buts</th>' : '<th title="Drapeaux rapportés à la base">Drapeaux</th>') : ''}${hunt ? '<th title="Caisses ramassées pendant la partie">Caisses</th>' : ''}${reign ? '<th title="Secondes passées couronné pendant la partie">Règne</th>' : ''}${hot ? '<th title="Pétards refilés pendant la partie">Passes</th>' : ''}${seat ? '<th title="Chaises trouvées pendant la partie">Chaises</th>' : ''}${seek ? '<th title="Tanks trouvés pendant la partie">Trouvés</th>' : ''}${daub ? '<th title="Meilleure part de la table peinte en une manche">Peinture</th>' : ''}${pin ? '<th title="Meilleur score en une manche">Record</th>' : ''}${race ? '<th title="Balises passées pendant la partie">Balises</th>' : ''}${cue ? '<th title="Points empochés pendant la partie">Billes</th>' : ''}${curl ? '<th title="Points marqués dans la maison pendant la partie">Maison</th>' : ''}<th>Morts</th><th>${coop ? 'Total' : seek ? 'Points' : 'Manches'}</th></tr></thead>
      <tbody>${r.players
        .map((p) => {
          const kills = Object.values(p.kills).reduce((s, v) => s + (v ?? 0), 0);
          const team = ctf && (p.team === 1 || p.team === 2) ? ` <em class="ia" style="color:${hex(TEAM_COLORS[p.team - 1])}">${TEAM_NAMES[p.team - 1]}</em>` : '';
          return `<tr><td><i class="dot" style="--c:${hex(p.color)}"></i>${escapeHtml(p.name)}${team}${p.bot !== undefined ? ` <em class="ia">IA ${RIVAL_LEVELS[rivalLevel(p.bot)].label.toLowerCase()}</em>` : ''}</td>${
            coop ? kinds.map((k) => `<td>${p.kills[k] ?? '·'}</td>`).join('') : `<td>${kills}</td>`
          }${ff ? `<td>${p.ff || '·'}</td>` : ''}${gal ? `<td>${p.g ?? '·'}</td>` : ''}${ctf ? `<td>${p.caps || '·'}</td>` : ''}${hunt ? `<td>${p.crates || '·'}</td>` : ''}${reign ? `<td>${p.crown ? `${p.crown} s` : '·'}</td>` : ''}${hot ? `<td>${p.passes || '·'}</td>` : ''}${seat ? `<td>${p.seats || '·'}</td>` : ''}${seek ? `<td>${p.finds || '·'}</td>` : ''}${daub ? `<td>${p.paint ? `${p.paint} %` : '·'}</td>` : ''}${pin ? `<td>${p.flip ? flipFmt(p.flip) : '·'}</td>` : ''}${race ? `<td>${p.rally || '·'}</td>` : ''}${cue || curl ? `<td>${p.pots || '·'}</td>` : ''}<td>${p.deaths}</td><td><b>${p.score}</b></td></tr>`;
        })
        .join('')}</tbody>
    </table>${coop && runStars.missions ? starsResultHtml(r.mode === 'coop') : ''}${r.daily ? dailyResultHtml(r.daily) : ''}${r.rush ? rushResultHtml(r.rush) : ''}${r.taupe ? taupeResultHtml(r.taupe, r.players) : ''}${r.siege ? siegeResultHtml(r.siege) : ''}`;
  runStars = { stars: 0, missions: 0 };
  const over = online && phase === 'gameover';
  $('#btn-results-ok').textContent = over ? 'Retour au salon' : 'Continuer';
  const again = $<HTMLButtonElement>('#btn-results-again');
  again.hidden = !over || !lobbyPlayers.find((p) => p.id === pid)?.host;
  again.disabled = false;
  show('results');
}

// ------------------------------------------------------------------ attract mode (background demo)

let attract: Game | undefined;
/** « La glace qui craque » (iteration 101): where the demo's last mine on the ice went off. */
let iceSpot: [number, number] | undefined;
let attractEnd = 0;
let demoBilan = false; // « Le bilan » (iteration 45): the videos show the briefing and the sheet around the demo missions
let attractTally: TallyCount | undefined;
let attractBriefUntil = 0;
let attractName = '';
let attractPrev = new Map<number, { x: number; y: number; body: number; turret: number }>();

/** A versus of AI rivals (iteration 17): the videos, and now and then the home-screen background. */
interface AttractVersus { hide?: boolean; count?: number; chairs?: boolean; music?: number; curling?: boolean; billard?: boolean; balloons?: boolean; held?: number[]; round: number; levels?: number[]; scores?: number[]; chain?: boolean; petard?: boolean; fuse?: number; paint?: boolean; flip?: boolean; race?: boolean; lead?: number; seconds?: number; puzzle?: boolean; calm?: number; fallen?: number } // puzzle: « Le puzzle » (iteration 91), its rules on its arenas; calm: seconds before the first piece comes loose, fallen: pieces already gone at the start (videos) // flip: « Le flipper » (iteration 72), its rules on its tables; // paint: « La peinture » (iteration 67), its rules on its arenas; seconds: how long its round lasts (videos) // petard: « Le pétard » (iteration 61), its rules on its arenas; fuse: seconds of the first fuse (videos)
/** « Drapeaux » (iteration 24): two teams of AI rivals, for the videos and the home-screen background. */
interface AttractFlags { round: number; levels?: number[]; teams?: [number, number]; chain?: boolean; carry?: boolean } // carry: the round opens with a Bleu already holding the red flag, by the Rouges' base (videos)
/** « La chasse aux caisses » (iteration 37): four AI rivals racing for the crates, for the videos and the home-screen background. */
interface AttractHunt { round: number; levels?: number[]; scores?: number[]; chain?: boolean; seconds?: number } // seconds: how long the round lasts (videos)
/** « La couronne » (iteration 50): four AI rivals fighting over the crown, for the videos and the home-screen background. */
interface AttractCrown { round: number; levels?: number[]; scores?: number[]; chain?: boolean; seconds?: number; head?: number } // seconds: how long the round lasts at most (videos); head: seconds of reign every rival starts with
/** « Le ballon » (iteration 55): two AI rivals against two, a ball and two goals, for the videos and the home-screen background. */
interface AttractBall { round: number; levels?: number[]; teams?: [number, number]; chain?: boolean; seconds?: number } // seconds: how long the round lasts at most (videos)
/** « Le siège » (iteration 76): AI heroes defend the fort against a wave (and, chained, the next ones), for the videos and the home-screen background. */
interface AttractSiege { wave: number; hp?: number; chain?: boolean; boss?: number; n?: number; up?: boolean[]; pile?: number } // up, pile: « Les renforts » (iteration 78), the turrets standing and the planks in the pile at the start; hp: the fort's hit points at the start; boss: the boss's hit points (videos); n: how many heroes
interface AttractOpts { siege?: AttractSiege; ballon?: AttractBall; couronne?: AttractCrown; caisses?: AttractHunt; drapeau?: AttractFlags; versus?: AttractVersus; atelier?: AtelierMap; mission?: number; heroes?: boolean; rich?: boolean; bossHp?: number; night?: boolean; storm?: boolean; daily?: { day: number; stage: number }; rush?: { week: number; stage: number }; arms?: Weapon[]; taupe?: { seed: number; stage: number }; ranks?: Ranks }
let attractOpts: AttractOpts = {};

function attractMission() {
  const r = Math.random();
  // the flea market of the Pilleurs too (iteration 15), and the toy factory's belts (iteration 16)
  // and the ice of the rink and the frozen lake (iteration 21)
  return r < 0.1 ? 21 : r < 0.2 ? 22 + Math.floor(Math.random() * 2) : r < 0.28 ? 24 : r < 0.4 ? 25 + Math.floor(Math.random() * 2) : r < 0.54 ? 27 + Math.floor(Math.random() * 2) : 2 + Math.floor(Math.random() * 14);
}

function startAttract(opts: AttractOpts = attractOpts) {
  if (attract) return;
  stopReel();
  hideSheet();
  hideBrief(false);
  attractTally = undefined;
  attractBriefUntil = 0;
  reelWanted = -1;
  film.clear();
  clearBubbles();
  renderer.setPetard(false);
  renderer.setPaint(false);
  attractOpts = opts;
  // now and then, the home-screen background is a versus of AI rivals (iteration 17)
  if (!opts.siege && !opts.versus && !opts.drapeau && !opts.caisses && !opts.couronne && !opts.ballon && !opts.heroes && opts.mission === undefined && !opts.atelier && !opts.daily && !opts.taupe && !opts.rush) {
    const r = Math.random();
    if (r < 0.1) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2] }); return; }
    if (r < 0.2) { startAttractFlags({ round: Math.floor(Math.random() * 12), levels: [1, 2, 2, 1] }); return; } // and, from iteration 24, a flag round
    if (r < 0.3) { startAttractHunt({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2] }); return; } // and, from iteration 37, a crate hunt
    if (r < 0.4) { startAttractCrown({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2] }); return; } // and, from iteration 50, a fight over the crown
    if (r < 0.86 && r >= 0.8) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], race: true }); return; } // and, from iteration 82, a race
    if (r < 0.92 && r >= 0.86) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], puzzle: true }); return; } // and, from iteration 91, a jigsaw
    if (r < 0.96 && r >= 0.92) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], balloons: true }); return; } // and, from iteration 98, balloons
    if (r >= 0.96 && r < 0.98) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], billard: true }); return; } // and, from iteration 106, a game of billiards
    if (r >= 0.98 && r < 0.99) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], curling: true }, ['canon']); return; } // and, from iteration 109, a game of curling
    if (r >= 0.99 || (r < 0.5 && r >= 0.47)) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], chairs: true }); return; } // and, from iteration 117, musical chairs
    if (r < 0.47 && r >= 0.44) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], hide: true }); return; } // and, from iteration 123, hide and seek
    if (r < 0.8 && r >= 0.74) { startAttract({ siege: { wave: 1 + Math.floor(Math.random() * 9), chain: true }, heroes: true, arms: VS_ARMS }); return; } // and, from iteration 76, a siege
    if (r < 0.74 && r >= 0.66) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], flip: true }); return; } // and, from iteration 72, a pinball round
    if (r < 0.66 && r >= 0.58) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], paint: true }); return; } // and, from iteration 67, a paint round
    if (r < 0.58 && r >= 0.5) { startAttractVersus({ round: Math.floor(Math.random() * 12), levels: [1, 2, 1, 2], petard: true }); return; } // and, from iteration 61, a firecracker
    if (r < 0.5) { startAttractBall({ round: Math.floor(Math.random() * 12), levels: [2, 2, 1, 2] }); return; } // and, from iteration 55, a match
  }
  if (opts.ballon) { startAttractBall(opts.ballon, opts.arms); return; }
  attractBall = undefined;
  if (opts.couronne) { startAttractCrown(opts.couronne, opts.arms); return; }
  attractCrown = undefined;
  renderer.setCrown(undefined);
  if (opts.caisses) { startAttractHunt(opts.caisses, opts.arms); return; }
  attractHunt = undefined;
  if (opts.versus) { attractHunt = undefined; startAttractVersus(opts.versus, opts.arms); return; }
  if (opts.drapeau) { attractHunt = undefined; startAttractFlags(opts.drapeau, opts.arms); return; }
  attractCtf = undefined;
  if (document.body.classList.contains('vs-demo')) { document.body.classList.remove('vs-demo'); $('#hud').hidden = true; }
  const sl = opts.siege ? siegeLevel(opts.siege.wave) : undefined; // « Le siège » (iteration 76)
  if (sl && opts.siege?.n) sl.spawns = sl.spawns.slice(0, Math.max(1, opts.siege.n));
  const lvl: ParsedLevel = sl ? sl : opts.atelier ? atelierLevel(opts.atelier) : opts.taupe ? taupeLevel(opts.taupe.seed, opts.taupe.stage) : opts.daily ? dailyLevel(opts.daily.day, opts.daily.stage) : opts.rush ? rushLevel(opts.rush.week, opts.rush.stage) : getMission(opts.mission ?? attractMission()); // now and then, the Maçon's building site or the tunnels
  const g = new Game(lvl.tiles, lvl.belts);
  g.setRail(lvl.rail); // « Le Tortillard » (iteration 49)
  g.setTops(lvl.tops); // « Les toupies » (iteration 87)
  g.bonusOn = true;
  // the home-screen background sometimes plays in the dark, as a teaser
  g.night = opts.night ?? (!!lvl.night || (!opts.heroes && opts.mission === undefined && Math.random() < 0.25));
  // and sometimes under a storm
  g.storm = opts.storm ?? (!!lvl.storm || (!opts.heroes && opts.mission === undefined && Math.random() < 0.18));
  // the wind (iteration 23): its own setting, and sometimes on the home screen
  g.wind = lvl.wind ?? (!opts.heroes && opts.mission === undefined && !opts.atelier && Math.random() < 0.16 ? Math.floor(Math.random() * 8) * (Math.PI / 4) : undefined);
  g.blizzard = !!lvl.blizzard && g.wind !== undefined; // « Le blizzard » (iteration 54)
  // the fog (iteration 26): its own setting, and sometimes on the home screen (on calm, daylit tables)
  g.fog = lvl.fog ?? (!opts.heroes && opts.mission === undefined && !opts.atelier && !g.night && g.wind === undefined && Math.random() < 0.16 ? 1 + Math.floor(Math.random() * 999) : undefined);
  if (lvl.crates?.length) { g.bonusKinds = lvl.crates; g.bonusNext = 3; g.bonusEvery = [7, 10]; } // a mission's own crates (iteration 52)
  if (opts.rich) { g.bonusNext = 1.2; g.bonusEvery = [2.5, 4]; g.bonusCap = 3; }
  if (opts.daily) applyTwist(g, dailyTwist(opts.daily.day));
  if (opts.heroes) {
    // player-coloured tanks driven by the AI: used by the gameplay videos
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', 1, x, y, PLAYER_COLORS[i % PLAYER_COLORS.length]);
      if (opts.arms?.length) g.arm(t, opts.arms[i % opts.arms.length]);
      if (opts.ranks) g.train(t, opts.ranks); // skills of the campaign tree (iteration 19): chevrons, starting shield…
      g.enableAI(t, { skill: 2, turretSpeed: 5, fireCd: Math.max(0.4, t.spec.fireCd) });
    });
  } else {
    const left = ['pink', 'violet', 'ash'] as const;
    lvl.spawns.forEach(([x, y], i) => g.addTank(left[i % left.length], 1, x, y, 0));
  }
  if (sl && opts.siege) {
    // « Le siège »: the fort in the middle, as tough as online for this many heroes
    const max = fortMaxHp(g.tanks.filter((t) => t.kind === 'player').length);
    const f = g.addTank('fort', 1, sl.fort[0], sl.fort[1], 0);
    g.setHp(f, Math.min(max, opts.siege.hp ?? max), max);
    g.siege = true;
    g.siegeWorks(turretSites(g.tiles, sl.fort, g.tanks.filter((t) => t.kind === 'player').map((t): [number, number] => [t.x, t.y])), opts.siege.up ?? [], opts.siege.pile ?? 0); // « Les renforts » (iteration 78)
  }
  lvl.enemies.forEach((e) => {
    const t = g.addTank(e.kind === 'white' && !opts.heroes ? 'ash' : e.kind, 2, e.x, e.y, 0);
    if (opts.siege?.boss && t.boss) g.setHp(t, opts.siege.boss, opts.siege.boss);
    else if (opts.bossHp && t.maxHp > 1) g.setHp(t, opts.bossHp, t.maxHp);
    else if (opts.rush && opts.rush.stage >= RUSH_STAGES && t.boss) g.setHp(t, RUSH_DUO_HP, RUSH_DUO_HP); // the finale's lighter bosses
  });
  // friendly fire between heroes: the same « Tir ami ! » as online
  g.onKill = (v, k) => {
    if (v.kind === 'player' && k?.kind === 'player') g.events.push(['ff', v.x, v.y, v.id, k.id]);
    if (attractTally && !attractEnd) { if (v.team === 2) attractTally.kill(v.kind); else if (v.kind === 'player') attractTally.falls++; } // « Le bilan » (iteration 45)
  };
  // « La relève » (iteration 66): the heroes pick each other up, as online
  g.rescue = !!opts.heroes && !opts.daily && !opts.rush && !opts.taupe && !opts.siege;
  g.onRescue = () => { if (attractTally && !attractEnd) attractTally.up++; };
  g.onFlak = (by) => { if (attractTally && !attractEnd && by.kind === 'player') attractTally.flak++; }; // « Le ball-trap » (iteration 96)
  g.onRepel = (t) => { if (attractTally && !attractEnd && t.kind === 'player') attractTally.repel++; }; // « L’Aimant de poche » (iteration 104)
  g.onBrolly = (t) => { if (attractTally && !attractEnd && t.kind === 'player') attractTally.brolly++; }; // « Le Parapluie » (iteration 110)
  g.frozen = false;
  attract = g;
  if (demoBilan && opts.siege) {
    // « Le siège » in the videos: the briefing of the wave, as online (no sheet between waves)
    const foes = g.tanks.filter((t) => t.team === 2);
    const boss = foes.some((t) => !!t.boss);
    const f = g.tanks.find((t) => t.kind === 'fort');
    attractName = lvl.name;
    g.frozen = true;
    attractBriefUntil = performance.now() + 2600;
    showBrief({ kicker: boss ? 'Le siège · vague du boss' : 'Le siège · vague', big: String(opts.siege.wave), name: lvl.name,
      sub: boss ? 'Un boss mène l’assaut !' : f && f.hp < f.maxHp ? `Défends le fort ! Il lui reste ${f.hp} / ${f.maxHp} points de vie.` : `Défends le fort ! Il est tout neuf : ${f?.maxHp ?? 0} points de vie.`,
      wx: weatherWords(g.night, g.storm), kinds: kindCounts(foes.map((t) => t.kind)), total: foes.length, cls: `siege${boss ? ' boss' : ''}${g.night ? ' night' : ''}` }, briefArt, kindLabel);
    sfx.siegeDrums(boss);
  } else if (demoBilan && opts.heroes) {
    // « Le bilan » (iteration 45), in the videos: the briefing over a frozen table, then the count of the mission
    const foes = g.tanks.filter((t) => t.team === 2);
    const heroes = g.tanks.filter((t) => t.team === 1).length;
    attractTally = new TallyCount(opts.mission ?? 0, parSeconds(foes.map((t) => ({ boss: !!t.boss }))), shotBudget(foes.reduce((n, t) => n + t.maxHp, 0), heroes));
    attractName = lvl.name;
    g.frozen = true;
    attractBriefUntil = performance.now() + 3000;
    const boss = foes.some((t) => !!t.boss);
    showBrief({ kicker: boss ? 'Mission · Boss' : 'Mission', big: String(opts.mission ?? 1), name: lvl.name, sub: boss ? bossTip(foes.some((t) => t.kind === 'thunder'), foes.some((t) => t.kind === 'sower'), foes.some((t) => t.kind === 'drill'), foes.some((t) => t.kind === 'bombard'), foes.some((t) => t.kind === 'train'), foes.some((t) => t.kind === 'magus'), foes.some((t) => t.kind === 'windmill'), foes.some((t) => t.kind === 'trawler'), foes.some((t) => t.kind === 'plow'), foes.some((t) => t.kind === 'spinner')) : '',
      wx: weatherWords(g.night, g.storm, g.belts, g.wind, g.fog), kinds: kindCounts(foes.map((t) => t.kind)), total: foes.length, cls: `${boss ? 'boss' : ''}${g.night ? ' night' : ''}${g.storm ? ' storm' : ''}` }, briefArt, kindLabel);
  }
  attractEnd = 0;
  attractPrev.clear();
  renderer.setLevel(g.tiles, g.tankInfos(), g.belts, lvl.rail);
  renderer.setNight(g.night);
  renderer.setStorm(g.storm);
  renderer.setWind(g.wind);
  renderer.fogAlly = (id) => g.tankById(id)?.team === 1; // the camera sees through the mist around the heroes
  renderer.setFog(g.fog);
  renderer.setBlizzard(g.blizzard); squallSaid = -1; sandSaid = -1;
}
function stopAttract() {
  attract = undefined;
  attractCrown = undefined;
}

const VS_ARMS: Weapon[] = ['ricochet', 'canon', 'fusee', 'sapeur', 'obusier', 'tromblon', 'bulles', 'avion', 'balle']; // « L’Obusier » (iteration 95) joins the videos and the home screen's matches, « Le Tromblon » (iteration 103) too
let attractVs: (AttractVersus & { scores: number[]; names: string[] }) | undefined;
/** « Le pétard » in the videos: the fuse the first firecracker gets once it is lit (0: a normal one). */
let petardFirstFuse = 0;

/** Four rivals, one team each, on a versus arena: the last one standing scores (and, in the videos, the next round follows). */
function startAttractVersus(vs: AttractVersus, arms?: Weapon[]) {
  const rl = vs.race ? rallyArena(vs.round) : undefined; // « Le rallye » (iteration 82)
  const lvl = rl ? rl : vs.hide ? hideArena(vs.round) : vs.chairs ? chairArena(vs.round) : vs.curling ? curlArena(vs.round) : vs.billard ? billardArena(vs.round) : vs.puzzle ? puzzleArena(vs.round) : vs.flip ? flipArena(vs.round) : vs.paint ? paintArena(vs.round) : vs.petard ? petardArena(vs.round) : versusArena(vs.round);
  const g = new Game(lvl.tiles, lvl.belts);
  g.bonusOn = true;
  g.bonusNext = 3; g.bonusEvery = [6, 9];
  if (vs.petard) {
    // « Le pétard » (iteration 61): the same rules as online
    g.petard = newPetard();
    g.bonusKinds = ['shield', 'bounce', 'fan', 'heavy'];
    if (vs.fuse) { g.petard.wait = 0.8; petardFirstFuse = vs.fuse; } else petardFirstFuse = 0;
  }
  if (vs.hide) {
    // « Le cache-cache » (iteration 123): the same rules as online (count: a shorter count, in the videos)
    g.hide = newHide(vs.round);
    if (vs.count) g.hide.t = vs.count;
    g.bonusKinds = ['shield', 'turbo'];
    g.bonusNext = 12; g.bonusEvery = [12, 16];
  }
  if (vs.chairs) {
    // « Les chaises musicales » (iteration 117): the same rules as online (music: a shorter first tune, in the videos)
    g.chairs = newChairs();
    if (vs.music) g.chairs.t = vs.music;
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan'];
  }
  if (vs.paint) {
    // « La peinture » (iteration 67): the same rules as online (a shorter round in the videos)
    g.paint = newPaint(g.tiles);
    g.paint.time = Math.max(0, PAINT_ROUND - (vs.seconds ?? PAINT_ROUND));
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
  }
  if (vs.flip) {
    // « Le flipper » (iteration 72): the same rules as online (a shorter round in the videos)
    g.flip = newFlip(g.tiles);
    g.flip.time = Math.max(0, FLIP_ROUND - (vs.seconds ?? FLIP_ROUND));
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
  }
  if (rl) {
    // « Le rallye » (iteration 82): the same rules as online (a shorter round in the videos, or racers already well along)
    g.race = newRally(rl.gates);
    g.race.time = Math.max(0, RALLY_ROUND - (vs.seconds ?? RALLY_ROUND));
    g.bonusKinds = ['turbo', 'turbo', 'shield', 'bounce', 'fan', 'heavy'];
  }
  if (vs.billard) { // « Le billard » (iteration 106): the same rules as online (a shorter round in the videos)
    g.billard = newBillard(g.tiles, 900000);
    g.billard.time = Math.max(0, BILLARD_ROUND - (vs.seconds ?? BILLARD_ROUND));
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
  }
  if (vs.balloons) { // « Les baudruches » (iteration 98): the same rules as online (held: balloons of each tank at the start, for the videos)
    g.balloons = newBalloons();
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy', 'ghost'];
  }
  let spawns = lvl.spawns;
  if (vs.puzzle) {
    // « Le puzzle » (iteration 91): the same rules as online (a shorter calm in the videos, or a table already well eaten)
    const p = (g.puzzle = newPuzzle(vs.round));
    for (let k = 0; k < Math.min(Math.max(0, vs.fallen ?? 0), p.order.length - 6); k++) {
      const i = p.order[p.next++];
      p.gone.add(i);
      for (const c of pieceCells(i)) g.tiles[c] = Tile.Hole;
    }
    p.nextAt = Math.max(0.5, vs.calm ?? PUZZLE_CALM);
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    const used: [number, number][] = [];
    spawns = lvl.spawns.map(([x, y]) => { const s = nearestFree(g.tiles, Math.floor(x + (x < W / 2 ? 2 : -2)), Math.floor(y + (y < H / 2 ? 2 : -2)), used); used.push(s); return s; });
  }
  renderer.setPetard(!!vs.petard);
  renderer.setChairs(!!vs.chairs);
  renderer.setHide(!!vs.hide);
  renderer.setPaint(!!vs.paint);
  attractPaintSec = -1;
  g.night = !!lvl.night;
  g.storm = !!lvl.storm;
  g.wind = lvl.wind;
  g.fog = lvl.fog;
  g.blizzard = !!lvl.blizzard && g.wind !== undefined;
  const names = [0, 1, 2, 3].map((i) => RIVAL_NAMES[(vs.round + i * 3) % RIVAL_NAMES.length]);
  spawns.slice(0, 4).forEach(([x, y], i) => {
    const t = g.addTank('player', i + 1, x, y, PLAYER_COLORS[i], `ia:${i + 1}`, names[i]);
    g.arm(t, (arms?.length ? arms : VS_ARMS)[i % (arms?.length || VS_ARMS.length)]);
    t.body = t.turret = Math.atan2(8.5 - y, 11 - x);
    makeRival(g, t, vs.levels?.[i] ?? 2);
    if (g.balloons) g.setHp(t, Math.max(1, Math.min(BALLOON_MAX, vs.held?.[i] ?? BALLOON_START)), BALLOON_MAX);
    if (g.race) { g.race.start.set(t.id, nearestGate(g.race.gates, x, y)); g.race.done.set(t.id, Math.max(0, Math.min(RALLY_TOTAL - 1, vs.lead ?? 0))); }
  });
  curlOn = !!vs.curling;
  if (vs.curling) { // « Le curling » (iteration 109): the same rules as online, once the tanks are on the ice (a shorter round in the videos)
    g.billard = newCurling(g.tiles, g.tanks.filter((t) => t.kind === 'player'), 900000);
    g.billard.time = Math.max(0, CURL_ROUND - (vs.seconds ?? CURL_ROUND));
    g.billard.tallies = Math.floor(g.billard.time / CURL_TALLY + 1e-6);
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
  }
  g.frozen = false;
  attract = g;
  attractOpts = { versus: vs, arms };
  attractCtf = undefined;
  attractVs = { ...vs, scores: vs.scores ?? [0, 0, 0, 0], names };
  attractEnd = 0;
  attractPrev.clear();
  renderer.setLevel(g.tiles, g.tankInfos(), g.belts);
  renderer.setNight(g.night);
  renderer.setStorm(g.storm);
  renderer.setWind(g.wind);
  renderer.fogAlly = () => true; // the camera follows everybody: the mist only hides them from each other
  renderer.setFog(g.fog);
  renderer.setBlizzard(g.blizzard); squallSaid = -1; sandSaid = -1;
  renderer.setGold(g.flip?.gold ?? -1);
  renderer.setRace(rl?.gates);
  renderer.setPuzzle(!!g.puzzle);
  renderer.setBalloons(!!g.balloons);
  renderer.setBillard(!!g.billard, g.tiles, !!vs.curling);
  if (vs.hide && document.body.classList.contains('demo') && screen === 'game') {
    banner(`Le cache-cache · manche ${vs.round + 1}`, 'Cache-toi dans le noir !', `Un tank compte, les autres se cachent… puis la lanterne part à leur recherche !`, 'intro hide');
    setTimeout(hideBanner, 2600);
  } else if (vs.chairs && document.body.classList.contains('demo') && screen === 'game') {
    banner(`Les chaises musicales · manche ${vs.round + 1}`, 'Quand la musique s’arrête, assieds-toi !', `Une chaise de moins que de tanks : qui reste debout est éliminé !`, 'intro chairs');
    setTimeout(hideBanner, 2600);
  } else if (vs.curling && document.body.classList.contains('demo') && screen === 'game') {
    banner(`Le curling · manche ${vs.round + 1}`, lvl.name.replace(/^Le curling · /, ''), `Fais glisser tes pierres jusqu’à la maison : toutes les ${CURL_TALLY} secondes, elle compte !`, 'intro flip curling');
    setTimeout(hideBanner, 2600);
  } else if (g.billard && document.body.classList.contains('demo') && screen === 'game') {
    banner(`Le billard · manche ${vs.round + 1}`, lvl.name.replace(/^Le billard · /, ''), `Tire dans les billes pour les empocher : un point chacune, ${BILLARD_BLACK} pour la noire !`, 'intro flip billard');
    setTimeout(hideBanner, 2600);
  }
  if (g.balloons && document.body.classList.contains('demo') && screen === 'game') {
    banner(`Les baudruches · manche ${vs.round + 1}`, 'Garde tes ballons !', 'Un coup coupe une ficelle : attrape les ballons qui s’envolent ! Le dernier debout gagne.', 'intro balloons');
    setTimeout(hideBanner, 2600);
  }
  if (g.puzzle && document.body.classList.contains('demo') && screen === 'game') {
    const st = puzzleStyle(vs.round);
    banner(`Le puzzle · manche ${vs.round + 1}`, 'Ne tombe pas !', `Les pièces se détachent ${PUZZLE_STYLE_TXT[st]}. Le dernier debout gagne !`, 'intro puzzle');
    setTimeout(hideBanner, 2600);
  }
  renderVsBoard();
}

let attractCtf: (AttractFlags & { teams: [number, number] }) | undefined;
let attractHunt: (AttractHunt & { scores: number[]; names: string[] }) | undefined;

/** « La chasse aux caisses » (iteration 37): four rivals, one per corner, racing for the crates until the clock runs out. */
function startAttractHunt(h: AttractHunt, arms?: Weapon[]) {
  const lvl = huntArena(h.round);
  const g = new Game(lvl.tiles, lvl.belts);
  g.bonusOn = true;
  g.bonusNext = HUNT_CRATES.first; g.bonusEvery = HUNT_CRATES.every; g.bonusCap = HUNT_CRATES.cap;
  g.night = !!lvl.night;
  g.wind = lvl.wind;
  g.hunt = newHunt();
  // a shorter round for the videos: the clock starts part-way (the golden crate still drops HUNT_GOLD_AT seconds before the end)
  g.hunt.time = Math.max(0, HUNT_ROUND - (h.seconds ?? HUNT_ROUND));
  const names = [0, 1, 2, 3].map((i) => RIVAL_NAMES[(h.round + i * 3 + 1) % RIVAL_NAMES.length]);
  lvl.spawns.slice(0, 4).forEach(([x, y], i) => {
    const t = g.addTank('player', i + 1, x, y, PLAYER_COLORS[i], `ia:${i + 1}`, names[i]);
    g.arm(t, (arms?.length ? arms : VS_ARMS)[i % (arms?.length || VS_ARMS.length)]);
    t.body = t.turret = Math.atan2(8.5 - y, 11 - x);
    makeRival(g, t, h.levels?.[i] ?? 2);
  });
  g.frozen = false;
  attract = g;
  attractOpts = { caisses: h, arms };
  attractVs = undefined;
  attractCtf = undefined;
  attractHunt = { ...h, scores: h.scores ?? [0, 0, 0, 0], names };
  attractEnd = 0;
  attractPrev.clear();
  renderer.setLevel(g.tiles, g.tankInfos(), g.belts);
  renderer.setNight(g.night);
  renderer.setStorm(false);
  renderer.setWind(g.wind);
  renderer.fogAlly = () => true;
  renderer.setFog(undefined);
  renderer.setBlizzard(false);
  renderAttractHunt();
}

function renderAttractHunt() {
  const h = attractHunt, g = attract;
  if (!h || !g?.hunt || !document.body.classList.contains('demo') || screen !== 'game') return;
  document.body.classList.add('vs-demo');
  $('#hud').hidden = false;
  $('#scoreboard').innerHTML = g.tanks
    .filter((t) => t.kind === 'player')
    .map((t, i) => ({ t, i, n: g.hunt!.got.get(t.id) ?? 0 }))
    .sort((a, b) => b.n - a.n)
    .map(({ t, i, n }) => `<div class="sb-row hunt"><i style="--c:${hex(t.color)}"></i><span>${escapeHtml(t.name ?? '')} <em>IA</em></span><em class="crates">▣ ${n}</em><b>${h.scores[i]}</b></div>`)
    .join('');
}

/** The hunt's clock in the demo (the scoreboard follows the crates as they are picked up). */
function attractHuntClock(g: Game) {
  const left = Math.max(0, Math.ceil(HUNT_ROUND - (g.hunt?.time ?? 0)));
  const el = $('#hud-enemies');
  el.textContent = `Chasse aux caisses · ⏱ 0:${String(left).padStart(2, '0')}`;
  el.classList.toggle('hurry', left <= HUNT_HURRY && !attractEnd);
}

function endAttractHunt(g: Game) {
  const h = attractHunt!;
  const tanks = g.tanks.filter((t) => t.kind === 'player');
  let best = 0, w = -1, tie = false;
  tanks.forEach((t, i) => {
    const n = g.hunt?.got.get(t.id) ?? 0;
    if (n > best) { best = n; w = i; tie = false; } else if (n === best && n > 0) tie = true;
  });
  if (tie) w = -1;
  if (w >= 0) { h.scores[w]++; g.cheer(tanks[w].team); }
  renderAttractHunt();
  if (document.body.classList.contains('demo') && screen === 'game') {
    banner(`Chasse aux caisses · manche ${h.round + 1}`, w >= 0 ? `${h.names[w]} gagne la manche !` : 'Égalité !', w >= 0 ? `${best} caisse${best > 1 ? 's' : ''} ramassée${best > 1 ? 's' : ''}` : '', 'intro hunt');
    setTimeout(hideBanner, 2400);
  }
}

let attractCrown: (AttractCrown & { scores: number[]; names: string[] }) | undefined;

/** « La couronne » (iteration 50): four rivals, one per corner, and the crown on its cushion in the middle. */
function startAttractCrown(c: AttractCrown, arms?: Weapon[]) {
  const lvl = crownArena(c.round);
  const g = new Game(lvl.tiles, lvl.belts);
  g.setRail(lvl.rail);
  g.bonusOn = true;
  g.bonusNext = 4; g.bonusEvery = [7, 10];
  g.night = !!lvl.night;
  g.wind = lvl.wind;
  g.crown = newCrown(lvl.crown[0], lvl.crown[1]);
  g.crown.time = Math.max(0, CROWN_ROUND - (c.seconds ?? CROWN_ROUND)); // a shorter round for the videos
  const names = [0, 1, 2, 3].map((i) => RIVAL_NAMES[(c.round + i * 3 + 2) % RIVAL_NAMES.length]);
  lvl.spawns.slice(0, 4).forEach(([x, y], i) => {
    const t = g.addTank('player', i + 1, x, y, PLAYER_COLORS[i], `ia:${i + 1}`, names[i]);
    g.arm(t, (arms?.length ? arms : VS_ARMS)[i % (arms?.length || VS_ARMS.length)]);
    t.body = t.turret = Math.atan2(8.5 - y, 11 - x);
    makeRival(g, t, c.levels?.[i] ?? 2);
  });
  if (c.head) for (const t of g.tanks) g.crown.held.set(t.id, Math.min(CROWN_HOLD - 1, c.head)); // the videos: a reign that ends within the shot
  g.frozen = false;
  attract = g;
  attractOpts = { couronne: c, arms };
  attractVs = undefined;
  attractCtf = undefined;
  attractHunt = undefined;
  attractCrown = { ...c, scores: c.scores ?? [0, 0, 0, 0], names };
  attractEnd = 0;
  attractPrev.clear();
  renderer.setLevel(g.tiles, g.tankInfos(), g.belts, lvl.rail);
  renderer.setCrown(lvl.crown);
  renderer.setNight(g.night);
  renderer.setStorm(false);
  renderer.setWind(g.wind);
  renderer.fogAlly = () => true;
  renderer.setFog(undefined);
  renderer.setBlizzard(false);
  renderAttractCrown();
}

function renderAttractCrown() {
  const c = attractCrown, g = attract;
  if (!c || !g?.crown || !document.body.classList.contains('demo') || screen !== 'game') return;
  document.body.classList.add('vs-demo');
  $('#hud').hidden = false;
  const cr = g.crown;
  $('#scoreboard').innerHTML = crownRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
    id: t.id, name: t.name ?? '', color: t.color, bot: true, tenths: Math.floor((cr.held.get(t.id) ?? 0) * 10), rounds: c.scores[i], mine: false, king: cr.state === 1 && cr.holder === t.id,
  })));
}

/** The crown's clock in the demo (and the scoreboard, once a second). */
let attractCrownSec = -1;
function attractCrownClock(g: Game) {
  const left = Math.max(0, Math.ceil(CROWN_ROUND - (g.crown?.time ?? 0)));
  const el = $('#hud-enemies');
  el.textContent = `La couronne · ⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  el.classList.toggle('hurry', left <= CROWN_HURRY && !attractEnd);
  const sec = Math.floor(g.crown?.time ?? 0);
  if (sec !== attractCrownSec) { attractCrownSec = sec; renderAttractCrown(); }
}

function endAttractCrown(g: Game) {
  const c = attractCrown!, cr = g.crown!;
  const tanks = g.tanks.filter((t) => t.kind === 'player');
  let best = 0, w = -1, tie = false;
  tanks.forEach((t, i) => {
    const n = Math.floor((cr.held.get(t.id) ?? 0) * 10);
    if (cr.winner === t.id) { best = n; w = i; tie = false; return; }
    if (cr.winner) return;
    if (n > best) { best = n; w = i; tie = false; } else if (n === best && n > 0) tie = true;
  });
  if (tie) w = -1;
  if (w >= 0) { c.scores[w]++; g.cheer(tanks[w].team); }
  renderAttractCrown();
  if (document.body.classList.contains('demo') && screen === 'game') {
    banner(`La couronne · manche ${c.round + 1}`, w >= 0 ? (cr.winner ? `${c.names[w]} règne ${CROWN_HOLD} secondes !` : `${c.names[w]} gagne la manche !`) : 'Égalité !', w >= 0 ? `${Math.floor(best / 10)} secondes de règne` : '', 'intro crown');
    setTimeout(hideBanner, 2400);
  }
}

let attractBall: (AttractBall & { teams: [number, number] }) | undefined;
let attractBallPrev: [number, number] = [W / 2, H / 2];
let attractMillPrev: number[] = [];
let attractBeaconPrev: number[] = []; // « Le phare » (iteration 73)

/** « Le ballon » (iteration 55): two AI rivals against two on a pitch, the ball on the kick-off spot. */
function startAttractBall(c: AttractBall, arms?: Weapon[]) {
  const lvl = ballArena(c.round);
  const g = new Game(lvl.tiles, lvl.belts);
  g.bonusOn = true;
  g.bonusNext = 5; g.bonusEvery = [8, 12]; g.bonusKinds = BALL_CRATES;
  g.ball = newBall();
  g.ball.time = Math.max(0, BALL_ROUND - (c.seconds ?? BALL_ROUND)); // a shorter round for the videos
  attractBallPrev = [g.ball.x, g.ball.y];
  lvl.spawns.slice(0, 4).forEach(([x, y], i) => {
    const team = ctfTeam(i);
    const t = g.addTank('player', team, x, y, TEAM_TANK_COLORS[team - 1][Math.floor(i / 2) % 2], `ia:${i + 1}`, RIVAL_NAMES[(c.round + i * 3 + 1) % RIVAL_NAMES.length]);
    g.arm(t, (arms?.length ? arms : VS_ARMS)[i % (arms?.length || VS_ARMS.length)]);
    t.body = t.turret = Math.atan2(8.5 - y, 11 - x);
    makeRival(g, t, c.levels?.[i] ?? 2);
  });
  g.frozen = false;
  attract = g;
  attractOpts = { ballon: c, arms };
  attractVs = undefined;
  attractCtf = undefined;
  attractBall = { ...c, teams: c.teams ?? [0, 0] };
  attractEnd = 0;
  attractPrev.clear();
  renderer.setLevel(g.tiles, g.tankInfos(), g.belts);
  renderer.setBall(true, (id) => g.tankById(id)?.team);
  renderer.setNight(false);
  renderer.setStorm(false);
  renderer.setWind(undefined);
  renderer.setFog(undefined);
  renderer.setBlizzard(false);
  renderBallBoard(g);
}

/** The score of the demo match and its clock (once a second). */
let ballBoardKey = '';
function renderBallBoard(g?: Game) {
  const c = attractBall;
  if (!c || !document.body.classList.contains('demo') || screen !== 'game') return;
  const left = Math.max(0, Math.ceil(BALL_ROUND - (g?.ball?.time ?? 0)));
  const key = `${c.round}|${c.teams.join(',')}|${left}`;
  if (key === ballBoardKey && document.body.classList.contains('vs-demo')) return;
  ballBoardKey = key;
  document.body.classList.add('vs-demo');
  $('#hud').hidden = false;
  $('#hud-enemies').textContent = `Le ballon · manche ${c.round + 1} · ⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  $('#hud-enemies').classList.toggle('hurry', left <= BALL_HURRY && !attractEnd);
  $('#scoreboard').innerHTML = TEAM_NAMES.map((n, i) => `<div class="sb-row ctf"><i style="--c:${hex(TEAM_COLORS[i])}"></i><span>${n} <em>IA</em></span><b>${c.teams[i]}</b></div>`).join('');
}

function endAttractBall(g: Game) {
  const c = attractBall!, b = g.ball!;
  const w = b.scored;
  if (w) { c.teams[w - 1]++; g.cheer(w); } // the scorers celebrate
  ballBoardKey = '';
  renderBallBoard(g);
  if (document.body.classList.contains('demo') && screen === 'game') {
    const scorer = g.tankById(b.scorer);
    banner(w ? 'But !' : `Le ballon · manche ${c.round + 1}`, w ? (scorer?.name ? `${scorer.name} marque pour les ${TEAM_NAMES[w - 1]} !` : `Un point pour les ${TEAM_NAMES[w - 1]} !`) : 'Pas de but : égalité !',
      `Bleus ${c.teams[0]} · ${c.teams[1]} Rouges`, `intro ctf ball team${w}`);
    setTimeout(hideBanner, 2400);
  }
}

/** Two AI rivals against two on a flag arena (iteration 24): a flag brought home takes the round (tanks come back at their base). */
function startAttractFlags(c: AttractFlags, arms?: Weapon[]) {
  const lvl = ctfArena(c.round);
  const g = new Game(lvl.tiles, lvl.belts);
  g.bonusOn = true;
  g.bonusNext = 4; g.bonusEvery = [7, 10];
  g.night = !!lvl.night;
  g.wind = lvl.wind;
  g.flags = newFlags(lvl.bases);
  lvl.spawns.slice(0, 4).forEach(([x, y], i) => {
    const team = ctfTeam(i);
    const t = g.addTank('player', team, x, y, TEAM_TANK_COLORS[team - 1][Math.floor(i / 2) % 2], `ia:${i + 1}`, RIVAL_NAMES[(c.round + i * 3) % RIVAL_NAMES.length]);
    g.arm(t, (arms?.length ? arms : VS_ARMS)[i % (arms?.length || VS_ARMS.length)]);
    t.body = t.turret = Math.atan2(8.5 - y, 11 - x);
    makeRival(g, t, c.levels?.[i] ?? 2);
  });
  if (c.carry && g.tanks[0] && g.flags[1]) {
    const t = g.tanks[0], [bx, by] = lvl.bases[1];
    [t.x, t.y] = nearestFree(g.tiles, Math.floor(bx) - 2, Math.floor(by), g.tanks.map((o): [number, number] => [o.x, o.y]));
    t.body = t.turret = Math.PI;
    Object.assign(g.flags[1], { state: 1, carrier: t.id, x: t.x, y: t.y });
  }
  g.frozen = false;
  attract = g;
  attractOpts = { drapeau: c, arms };
  attractVs = undefined;
  attractCtf = { ...c, teams: c.teams ?? [0, 0] };
  attractEnd = 0;
  attractPrev.clear();
  renderer.setLevel(g.tiles, g.tankInfos(), g.belts);
  renderer.setCtf(lvl.bases, (id) => g.tankById(id)?.team);
  renderer.setNight(g.night);
  renderer.setStorm(false);
  renderer.setWind(g.wind);
  renderer.setFog(undefined);
  renderer.setBlizzard(false);
  renderCtfBoard();
}

function renderCtfBoard() {
  const c = attractCtf;
  if (!c || !document.body.classList.contains('demo') || screen !== 'game') return;
  document.body.classList.add('vs-demo');
  $('#hud').hidden = false;
  $('#hud-enemies').textContent = `Drapeaux · manche ${c.round + 1} · premier à ${CTF_TARGET}`;
  $('#scoreboard').innerHTML = TEAM_NAMES.map((n, i) => `<div class="sb-row ctf"><i style="--c:${hex(TEAM_COLORS[i])}"></i><span>${n} <em>IA</em></span><b>${c.teams[i]}</b></div>`).join('');
}

function endAttractFlags(g: Game) {
  const c = attractCtf!;
  const standing = [1, 2].filter((k) => g.aliveCount(k) > 0);
  const w = g.ctfWinner || (standing.length === 1 ? standing[0] : 0);
  if (w) { c.teams[w - 1]++; g.cheer(w); } // the winners celebrate (iteration 30)
  renderCtfBoard();
  if (document.body.classList.contains('demo') && screen === 'game') {
    const carrier = g.ctfWinner ? g.tankById(g.flags?.find((f) => f.team !== w)?.carrier ?? -1) : undefined;
    banner(`Drapeaux · manche ${c.round + 1}`, w ? `Les ${TEAM_NAMES[w - 1]} gagnent la manche !` : 'Égalité !', carrier?.name ? `${carrier.name} rapporte le drapeau` : w ? 'Plus personne en face' : '', `intro ctf team${w}`);
    setTimeout(hideBanner, 2200);
  }
}

function renderVsBoard() {
  const vs = attractVs;
  if (!vs || !document.body.classList.contains('demo') || screen !== 'game') return;
  document.body.classList.add('vs-demo');
  $('#hud').hidden = false;
  const g = attract;
  if (vs.hide && g?.hide) {
    const h = g.hide;
    const left = Math.ceil(h.t);
    const txt = h.phase === 0 ? `On compte… ${left}` : h.phase === 2 ? 'Coucou !' : `${g.tanks.filter((t) => t.kind === 'player' && t.alive && !h.seekers.includes(t.id)).length} cachés · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    $('#hud-enemies').innerHTML = `${icon('lantern')} ${escapeHtml(`${txt} · manche ${vs.round + 1}`)}`;
    $('#scoreboard').innerHTML = hideRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
      name: t.name ?? '', color: t.color, bot: true, finds: h.finds.get(t.id) ?? 0, points: vs.scores[i] ?? 0, mine: false, first: h.first === t.id, seeker: h.seekers.includes(t.id), seen: h.seen.has(t.id),
    })));
    return;
  }
  if (vs.chairs && g?.chairs) {
    const c = g.chairs;
    const txt = chairHud(c.phase, c.t, c.chairs.length, false);
    $('#hud-enemies').innerHTML = `${icon('chair')} ${escapeHtml(c.phase === 1 ? txt : `${txt} · manche ${vs.round + 1}`)}`;
    $('#scoreboard').innerHTML = chairRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
      name: t.name ?? '', color: t.color, bot: true, seats: c.seats.get(t.id) ?? 0, rounds: vs.scores[i] ?? 0, mine: false, sat: c.chairs.some((h) => h.by === t.id), out: !t.alive,
    })));
    return;
  }
  if (vs.petard && g?.petard) {
    const p = g.petard;
    const holder = p.holder ? g.tankById(p.holder) : undefined;
    $('#hud-enemies').innerHTML = `${icon('petard')} ${escapeHtml(holder ? `chez ${holder.name ?? '?'}` : `Le pétard · manche ${vs.round + 1}`)}`;
    $('#scoreboard').innerHTML = petardRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
      name: t.name ?? '', color: t.color, bot: true, passes: p.passes.get(t.id) ?? 0, rounds: vs.scores[i] ?? 0, mine: false, hot: t.id === p.holder, out: !t.alive,
    })));
    return;
  }
  if (vs.race && g?.race) {
    const r = g.race;
    $('#scoreboard').innerHTML = raceRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
      name: t.name ?? '', color: t.color, bot: true, done: r.done.get(t.id) ?? 0, rounds: vs.scores[i] ?? 0, mine: false,
    })));
    return;
  }
  if ((vs.billard || vs.curling) && g?.billard) {
    const bl = g.billard;
    $('#scoreboard').innerHTML = flipRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
      name: t.name ?? '', color: t.color, bot: true, pts: bl.pts.get(t.id) ?? 0, rounds: vs.scores[i] ?? 0, mine: false,
    })));
    return;
  }
  if (vs.flip && g?.flip) {
    const f = g.flip;
    $('#scoreboard').innerHTML = flipRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
      name: t.name ?? '', color: t.color, bot: true, pts: f.pts.get(t.id) ?? 0, rounds: vs.scores[i] ?? 0, mine: false,
    })));
    return;
  }
  if (vs.paint && g?.paint) {
    const p = g.paint, counts = paintCounts(p.grid);
    $('#scoreboard').innerHTML = paintRows(g.tanks.filter((t) => t.kind === 'player').map((t, i) => ({
      name: t.name ?? '', color: t.color, bot: true, pct: paintPct(counts.get(t.id) ?? 0, p.open), rounds: vs.scores[i] ?? 0, mine: false,
    })));
    return;
  }
  $('#hud-enemies').textContent = `Manche ${vs.round + 1} · premier à ${vs.puzzle ? PUZZLE_TARGET : vs.balloons ? BALLOON_TARGET : 5}`;
  $('#scoreboard').innerHTML = vs.names
    .map((n, i) => ({ n, i, s: vs.scores[i] }))
    .sort((a, b) => b.s - a.s)
    .map((e) => `<div class="sb-row"><i style="--c:${hex(PLAYER_COLORS[e.i])}"></i><span>${escapeHtml(e.n)} <em>IA</em></span><b>${e.s}</b></div>`)
    .join('');
}

/** « La peinture » (iteration 67) in the demo: the clock, and the scoreboard twice a second. */
let attractPaintSec = -1;
function attractPaintClock(g: Game) {
  const left = Math.max(0, Math.ceil(PAINT_ROUND - (g.paint?.time ?? 0)));
  const el = $('#hud-enemies');
  el.innerHTML = `${icon('paint')} La peinture · ⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  el.classList.toggle('hurry', left <= PAINT_HURRY && !attractEnd);
  const half = Math.floor((g.paint?.time ?? 0) * 2);
  if (half !== attractPaintSec) { attractPaintSec = half; renderVsBoard(); }
}

/** « Le puzzle » (iteration 91) in the demo: the pieces still on the table. */
function attractPuzzleCount(g: Game) {
  const n = piecesLeft(g.tiles);
  const el = $('#hud-enemies');
  const txt = `${icon('puzzle')} Le puzzle · ${n} pièce${n > 1 ? 's' : ''}`;
  if (el.innerHTML !== txt) el.innerHTML = txt;
  el.classList.toggle('hurry', n <= 12 && !attractEnd);
}

/** « Le flipper » (iteration 72) in the demo: the clock (the counters follow the points as they come). */
function attractFlipClock(g: Game) {
  const left = Math.max(0, Math.ceil(FLIP_ROUND - (g.flip?.time ?? 0)));
  const el = $('#hud-enemies');
  const txt = `${icon('flipper')} Le flipper · ⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (el.innerHTML !== txt) el.innerHTML = txt;
  el.classList.toggle('hurry', left <= FLIP_HURRY && !attractEnd);
}

/** « Le billard » (iteration 106) in the demo: the clock and the balls left on the table. */
function attractBillardClock(g: Game) {
  const left = Math.max(0, Math.ceil(BILLARD_ROUND - (g.billard?.time ?? 0)));
  const n = g.billard?.balls.length ?? 0;
  const el = $('#hud-enemies');
  const txt = `${icon('billard')} Le billard · ${n} bille${n > 1 ? 's' : ''} · ⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (el.innerHTML !== txt) el.innerHTML = txt;
  el.classList.toggle('hurry', left <= BILLARD_HURRY && !attractEnd);
}

/** « Le curling » (iteration 109) in the demo: the clock and what the house is worth right now. */
function attractCurlClock(g: Game) {
  const left = Math.max(0, Math.ceil(CURL_ROUND - (g.billard?.time ?? 0)));
  const n = g.billard ? [...housePoints(g.billard.balls).values()].reduce((a, b) => a + b, 0) : 0;
  const el = $('#hud-enemies');
  const txt = `${icon('curling')} Le curling · maison : ${n} point${n > 1 ? 's' : ''} · ⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (el.innerHTML !== txt) el.innerHTML = txt;
  el.classList.toggle('hurry', left <= CURL_HURRY && !attractEnd);
}

/** « Le rallye » (iteration 82) in the demo: the clock and the leader's lap. */
function attractRaceClock(g: Game) {
  const r = g.race!;
  const left = Math.max(0, Math.ceil(RALLY_ROUND - r.time));
  const el = $('#hud-enemies');
  const top = Math.max(0, ...r.done.values());
  const txt = `${icon('race')} Le rallye · tour ${rallyLap(top)}/${RALLY_LAPS} · ⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (el.innerHTML !== txt) el.innerHTML = txt;
  el.classList.toggle('hurry', left <= RALLY_HURRY && !attractEnd);
}

/** End of a rivals' round: the winner scores, then the next round (videos) or another background. */
function endAttractVersus(g: Game) {
  const vs = attractVs!;
  const alive = g.tanks.filter((t) => t.alive && t.kind === 'player');
  if (g.hide) for (const t of g.tanks) if (t.kind === 'player' && t.team >= 1) vs.scores[t.team - 1] = (vs.scores[t.team - 1] ?? 0) + hidePoints(g.hide, t.id); // « Le cache-cache » (iteration 123): everyone's points
  const lead = g.hide ? undefined : g.race ? g.tankById(g.race.winner || rallyLeader(g.race)) : g.flip ? g.tankById(flipLeader(g.flip.pts)) : g.billard ? g.tankById(billardLeader(g.billard.pts)) : g.paint ? g.tankById(paintLeader(paintCounts(g.paint.grid))) : alive.length === 1 ? alive[0] : undefined;
  const w = lead ? lead.team - 1 : -1;
  if (lead) { vs.scores[w]++; g.cheer(lead.team); }
  if (g.paint || g.flip || g.race || g.billard) { g.frozen = true; g.bullets = []; }
  renderVsBoard();
  if (document.body.classList.contains('demo') && screen === 'game') {
    if (vs.race && g.race) {
      const n = lead ? g.race.done.get(lead.id) ?? 0 : 0;
      banner(`Le rallye · manche ${vs.round + 1}`, w >= 0 ? (g.race.winner ? `${vs.names[w]} franchit la ligne d’arrivée !` : `${vs.names[w]} mène la course !`) : 'Personne n’a bougé !', w >= 0 ? `${n} balise${n > 1 ? 's' : ''} sur ${RALLY_TOTAL}` : '', 'intro race');
    } else if (vs.curling && g.billard) {
      const n = lead ? g.billard.pts.get(lead.id) ?? 0 : 0;
      banner(`Le curling · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} règne sur la glace !` : 'Égalité dans la maison !', w >= 0 ? `${n} point${n > 1 ? 's' : ''} dans la maison` : '', 'intro flip curling');
    } else if (vs.billard && g.billard) {
      const n = lead ? g.billard.pts.get(lead.id) ?? 0 : 0;
      banner(`Le billard · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} rafle le tapis vert !` : 'Égalité au tableau !', w >= 0 ? `${n} point${n > 1 ? 's' : ''} empoché${n > 1 ? 's' : ''}` : '', 'intro flip billard');
    } else if (vs.flip && g.flip) {
      const n = lead ? g.flip.pts.get(lead.id) ?? 0 : 0;
      banner(`Le flipper · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} fait sauter la banque !` : 'Égalité au compteur !', w >= 0 ? `${flipFmt(n)} points` : '', 'intro flip');
    } else if (vs.paint && g.paint) {
      const pct = lead ? paintPct(paintCounts(g.paint.grid).get(lead.id) ?? 0, g.paint.open) : 0;
      banner(`La peinture · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} repeint la table !` : 'Égalité de peinture !', w >= 0 ? `${pct} % de la table à sa couleur` : '', 'intro paint');
    } else if (vs.balloons) banner(`Les baudruches · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} garde ses ballons !` : 'Plus un ballon en l’air !', w >= 0 ? `${lead?.hp ?? 1} ballon${(lead?.hp ?? 1) > 1 ? 's' : ''} au bout de la ficelle` : '', 'intro balloons');
    else if (vs.puzzle) banner(`Le puzzle · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} est le dernier sur le puzzle !` : 'Tout le monde est tombé !', w >= 0 ? `${vs.scores[w]} manche${vs.scores[w] > 1 ? 's' : ''} gagnée${vs.scores[w] > 1 ? 's' : ''}` : '', 'intro puzzle');
    else if (vs.hide && g.hide) {
      const found = [...g.hide.finds.values()].reduce((a, b) => a + b, 0);
      banner(`Le cache-cache · manche ${vs.round + 1}`, g.hide.over === 1 ? 'Tout le monde est trouvé !' : g.hide.safe.length ? `${g.hide.safe.length > 1 ? `${g.hide.safe.length} tanks restent cachés` : `${g.tankById(g.hide.safe[0])?.name ?? ''} reste caché`} !` : 'Temps écoulé !', `${found} trouvé${found > 1 ? 's' : ''}`, 'intro hide');
    } else if (vs.chairs) banner(`Les chaises musicales · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} garde la dernière chaise !` : 'Égalité !', w >= 0 ? `${vs.scores[w]} manche${vs.scores[w] > 1 ? 's' : ''} gagnée${vs.scores[w] > 1 ? 's' : ''}` : '', 'intro chairs');
    else if (vs.petard) banner(`Le pétard · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} est le dernier debout !` : 'Égalité !', w >= 0 ? `${vs.scores[w]} manche${vs.scores[w] > 1 ? 's' : ''} gagnée${vs.scores[w] > 1 ? 's' : ''}` : '', 'intro petard');
    else banner(`Versus · manche ${vs.round + 1}`, w >= 0 ? `${vs.names[w]} gagne la manche !` : 'Égalité !', w >= 0 ? `${vs.scores[w]} point${vs.scores[w] > 1 ? 's' : ''}` : '', 'intro');
    setTimeout(hideBanner, 2200);
  }
}

/**
 * The demo's bridge trap (« Les ponts », iteration 33): until that tick, the first enemy seen in the middle of a
 * bridge gets a mine with a short fuse beside it in the pit, just out of its blast: the planks give way under it.
 */
let bridgeTrapUntil = 0;
function bridgeTrap(g: Game) {
  const hero = g.tanks.find((t) => t.alive && t.kind === 'player');
  if (!hero) return;
  for (const f of g.tanks) {
    if (!f.alive || f.team === hero.team || isBossKind(f.kind)) continue;
    const cx = Math.floor(f.x), cy = Math.floor(f.y), i = cy * W + cx;
    if (g.tiles[i] !== Tile.Bridge || Math.hypot(f.x - cx - 0.5, f.y - cy - 0.5) > 0.3) continue;
    const across = g.tiles[i - 1] === Tile.Hole || g.tiles[i + 1] === Tile.Hole;
    for (const k of [-1, 1]) {
      const mx = cx + 0.5 + (across ? k * 1.85 : 0), my = cy + 0.5 + (across ? 0 : k * 1.85);
      if (mx < 0.5 || my < 0.5 || mx > W - 0.5 || my > H - 0.5) continue;
      g.mines.push({ id: 920000 + g.tick, owner: hero.id, team: hero.team, x: mx, y: my, t: 0, fuse: 0.08, dead: false });
      reelWanted = f.id;
      bridgeTrapUntil = 0;
      return;
    }
  }
}

// « Le réticule » (iteration 44), for the videos: the HUD of a coop mission over the demo, the first hero playing « me »
let demoHud = false;
const demoAim = { x: 0, y: 0, d: 4, set: false };
/** « Gare au tir ami » (iteration 53): until then (performance.now()), the demo reticle shows red, for the film. */
let demoFriend = 0;
function updateDemoHud(g: Game, tanks: RTank[], dt: number) {
  if (screen !== 'game' || !attractOpts.heroes || attractOpts.versus || attractOpts.drapeau || attractOpts.caisses) return;
  const heroes = g.tanks.filter((t) => t.kind === 'player');
  const me = heroes[0];
  if (!me) return;
  $('#hud').hidden = false;
  const lvl = attractOpts.mission;
  const ticket = attractOpts.siege ? `<b>Vague ${attractOpts.siege.wave}</b><span>Le siège · ${escapeHtml(attractName || siegeLevel(attractOpts.siege.wave).name)}</span>` : `<b>Mission ${lvl ?? 1}</b><span>${escapeHtml(getMission(lvl ?? 1).name)}</span>`;
  const mission = $('#hud-mission');
  if (mission.innerHTML !== ticket) mission.innerHTML = ticket;
  $('#hud').style.setProperty('--me', hex(me.color));
  const lives = attractOpts.siege ? '' : `<span class="tank-ico"></span> × 3`;
  if ($('#hud-lives').innerHTML !== lives) $('#hud-lives').innerHTML = lives;
  $('#hud-galons').hidden = true;
  $('#hud-rally').hidden = heroes.length < 2;
  $('#hud-emote').hidden = false;
  renderEnemyTokens($('#hud-enemies'), g.tanks.filter((t) => t.alive && t.team !== me.team).map((t) => ({ color: enemyColor(t.kind), boss: isBossKind(t.kind) })));
  renderTeam($('#hud-team'), heroes.length > 1 ? heroes.map((t, i) => ({ id: t.id, name: t.name ?? (i ? FUN_NAMES[(i * 7) % FUN_NAMES.length] + (20 + i * 13) : myName), color: t.color, alive: t.alive, me: i === 0, bot: false })) : []);
  const rt = tanks.find((t) => t.id === me.id);
  if (!me.alive || !rt || g.frozen || reel) return;
  // the reticle follows the turret, out to the enemy it is looking at
  let d = 4;
  let best = Infinity;
  for (const f of g.tanks) {
    if (!f.alive || f.team === me.team) continue;
    const dd = Math.hypot(f.x - me.x, f.y - me.y);
    const off = Math.abs(angDiff(Math.atan2(f.y - me.y, f.x - me.x), rt.turret));
    if (off < 0.5 && dd < best) { best = dd; d = dd; }
  }
  demoAim.d += (Math.min(9, Math.max(2, d)) - demoAim.d) * Math.min(1, dt * 4);
  const p = renderer.arenaToScreen(rt.x + Math.cos(rt.turret) * demoAim.d, rt.y + Math.sin(rt.turret) * demoAim.d, 0.3);
  if (!demoAim.set) { demoAim.x = p.x; demoAim.y = p.y; demoAim.set = true; }
  demoAim.x += (p.x - demoAim.x) * Math.min(1, dt * 14);
  demoAim.y += (p.y - demoAim.y) * Math.min(1, dt * 14);
  const obus = me.weapon === 'obusier'; // « L’Obusier » (iteration 95): its cannonballs, and the ring where the next one would fall
  const out = obus ? g.ownLobs(me) : g.bullets.filter((b) => b.owner === me.id).length;
  const mines = g.mines.filter((m) => m.owner === me.id && !m.dead).length;
  reticleFrame = true;
  if (obus) { const at = obusSpot(rt.x, rt.y, rt.turret, demoAim.d); renderer.obusAim(at.x, at.y, me.color, false); }
  if (me.weapon === 'balle') ballGuideFrom(rt.x, rt.y, rt.turret, me.spec.bounces, me.color, g.tiles); // « La Balle magique » (iteration 127)
  reticle.update({
    x: demoAim.x, y: demoAim.y, max: me.spec.maxBullets, ready: Math.max(0, me.spec.maxBullets - out), mines: me.spec.mines, minesLeft: Math.max(0, me.spec.mines - mines),
    reload: me.spec.fireCd > 0 ? Math.max(0, Math.min(1, me.fireCd / me.spec.fireCd)) : 0, off: false, color: me.color,
    friend: demoFriend > performance.now() || (!obus && friendlyAim(me.x, me.y, rt.turret, me.spec.bounces, me.id, g.tanks.filter((t) => t.alive).map((t) => ({ id: t.id, x: t.x, y: t.y, r: t.r, foe: t.team !== me.team || t.kind === 'fort' || t.kind === 'turret' })))),
  });
}

let attractAcc = 0;
let attractState: Record<string, unknown> = {};
function attractFrame(dt: number) {
  const g = attract!;
  if (attractBriefUntil && performance.now() >= attractBriefUntil) { attractBriefUntil = 0; g.frozen = false; hideBrief(); }
  attractAcc += dt;
  while (attractAcc >= DT) {
    attractAcc -= DT;
    for (const t of g.tanks) attractPrev.set(t.id, { x: t.x, y: t.y, body: t.body, turret: t.turret });
    for (const d of g.decoys) attractPrev.set(d.id, { x: d.x, y: d.y, body: d.body, turret: d.turret });
    if (g.ball) attractBallPrev = [g.ball.x, g.ball.y];
    for (const p of g.tops) attractPrev.set(p.id, { x: p.x, y: p.y, body: 0, turret: 0 }); // « Les toupies » (iteration 87)
    if (g.billard) for (const b of g.billard.balls) attractPrev.set(b.id, { x: b.x, y: b.y, body: 0, turret: 0 }); // « Le billard » (iteration 106)
    if (g.mills.length) attractMillPrev = g.mills.map((m) => m.a);
    if (g.beacons.length) attractBeaconPrev = g.beacons.map((b) => b.a);
    g.step(new Map());
    if (attractTally && !g.frozen && !attractEnd) {
      attractTally.ticks++;
      for (const e of g.events) if (e[0] === 'shot' && g.tankById(e[5] as number)?.team === 1) attractTally.shots++;
    }
    if (topAimUntil && g.tick <= topAimUntil) topSteer(g); // « Les toupies » (iteration 87): the videos' kick goes at a foe
    for (const e of g.events) handleEvent(e, false);
    g.events = [];
    if (bridgeTrapUntil && g.tick <= bridgeTrapUntil) bridgeTrap(g);
  }
  const u = attractAcc / DT;
  renderer.windTick = renderer.fogTick = g.tick + u;
  if (g.blizzard) squallWatch(g.tick + u, document.body.classList.contains('demo') && screen === 'game');
  if (g.fog !== undefined && g.wind !== undefined) sandWatch(g.fog, g.wind, g.tick + u, document.body.classList.contains('demo') && screen === 'game');
  const tanks: RTank[] = g.tanks.map((t) => {
    const p = attractPrev.get(t.id) ?? t;
    const w = jumped(p.x, p.y, t.x, t.y, u);
    return { id: t.id, x: lerp(p.x, t.x, w), y: lerp(p.y, t.y, w), body: lerpAng(p.body, t.body, u), turret: lerpAng(p.turret, t.turret, u), alive: t.alive, invisible: false, fx: g.buffFlags(t), hp: t.maxHp > 1 ? t.hp : undefined };
  });
  for (const d of g.decoys) { // « L’Illusionniste » (iteration 58): its mirages
    const p = attractPrev.get(d.id) ?? d;
    const o = g.tankById(d.owner);
    tanks.push({ id: d.id, x: lerp(p.x, d.x, u), y: lerp(p.y, d.y, u), body: lerpAng(p.body, d.body, u), turret: lerpAng(p.turret, d.turret, u), alive: true, invisible: false, fx: (o ? g.buffFlags(o) : 0) | 1, decoy: d.owner });
  }
  renderer.syncTanks(tanks, -1, dt);
  renderer.setFrost(g.frost.size || renderer.frostShown ? [...g.frost] : undefined); // the Givré's frost (iteration 31)
  if (g.snowy) renderer.setPacked(g.packed.keys()); // the trails in the snow (iteration 42)
  lastTanks = tanks;
  updateBoss(tanks, (id) => g.tankById(id)?.hp ?? 0, (id) => g.tankById(id)?.maxHp ?? 0);
  const bullets: RBullet[] = g.bullets.map((b) => {
    const o = g.tankById(b.owner);
    return { id: b.id, x: b.x, y: b.y, vx: b.vx, vy: b.vy, rocket: b.rocket, heavy: b.heavy, ghost: !!b.ghost, net: !!b.net, bowl: !!b.bowl, yoyo: !!b.yoyo, boom: !!b.boom, candy: !!b.candy, marble: b.roll !== undefined, bubble: b.bubble !== undefined, plane: b.plane !== undefined, fold: !!b.fold, snow: !!b.snow, owner: b.owner, color: o?.kind === 'player' ? o.color : undefined, prism: b.prism, leap: b.leap !== undefined ? b.leapLen : undefined, ball: b.ball !== undefined, jug: b.jug }; // « La Balle magique » (iteration 127): the hops show in the demo too (and the leaps off ramps, the Prisme's beams; iteration 128: the Jongleur's balls)
  });
  renderer.syncBullets(bullets, dt);
  const mines: RMine[] = g.mines.map((m) => ({ id: m.id, x: m.x, y: m.y, blink: m.fuse >= 0 || (m.seed !== undefined && m.t > m.seed - SEED_BLINK), seed: m.seed !== undefined ? m.t : undefined, remote: !!m.remote, egg: !!m.egg, box: m.box }));
  renderer.syncMines(mines);
  const bonuses: RBonus[] = g.bonuses.map((c): RBonus => ({ id: c.id, x: c.x, y: c.y, kind: BONUS_KINDS.indexOf(c.kind), blink: c.t > 13 && !c.gold, gold: c.gold }));
  renderer.syncBonuses(bonuses);
  const flags: RFlag[] | undefined = g.flags ? g.netFlags()!.map((f): RFlag => ({ team: f[0], x: f[1], y: f[2], carrier: f[3], state: f[4], left: f[5] })) : undefined;
  if (flags) renderer.syncFlags(flags);
  if (g.hide) {
    renderer.syncHide({ phase: g.hide.phase, first: g.hide.first, seekers: g.hide.seekers, seen: g.hide.seen, catch: new Map([...g.hide.catch].map(([k, v]) => [k, Math.min(1, v / 1.1)])) }, -1);
    if (attractVs?.hide && Math.abs(g.tick - hideBoardTick) >= 6) { hideBoardTick = g.tick; renderVsBoard(); }
  }
  if (g.chairs) {
    renderer.syncChairs(g.chairs.chairs, g.chairs.phase, g.chairs.t);
    if (attractVs?.chairs && Math.abs(g.tick - chairBoardTick) >= 6) { chairBoardTick = g.tick; renderVsBoard(); } // the countdown (a frame may step several ticks)
  }
  if (g.petard) {
    if (petardFirstFuse && g.petard.holder) { g.petard.fuse = g.petard.len = petardFirstFuse; petardFirstFuse = 0; } // the videos: a shorter first fuse
    renderer.syncPetard(g.petard.holder, g.petard.fuse, g.petard.len);
  }
  if (g.paint) renderer.syncPaint(g.paint.grid);
  if (g.flip) renderer.setGold(g.flip.gold);
  if (g.billard) renderer.syncBilles(g.billard.balls.map((b) => { const o = attractPrev.get(b.id); return { id: b.id, kind: b.kind, x: o ? lerp(o.x, b.x, u) : b.x, y: o ? lerp(o.y, b.y, u) : b.y }; }), dt); // « Le billard » (iteration 106)
  if (g.race) {
    // « Le rallye » (iteration 82) in the demo: the leader's next arch and its arrow
    const lid = rallyLeader(g.race) || (g.tanks.find((t) => t.kind === 'player')?.id ?? 0);
    const s = g.race.start.get(lid), d = g.race.done.get(lid) ?? 0;
    renderer.syncRace(s === undefined || g.race.winner || g.frozen ? -1 : rallyNext(s, d), g.tankById(lid)?.color ?? RALLY_COLOR, lid, d === RALLY_TOTAL - 1, dt);
  }
  if (g.crown) renderer.syncCrown({ x: g.crown.x, y: g.crown.y, holder: g.crown.holder, state: g.crown.state, left: CROWN_RETURN - g.crown.dropT });
  if (g.ball) renderer.syncBall(lerp(attractBallPrev[0], g.ball.x, u), lerp(attractBallPrev[1], g.ball.y, u), dt);
  if (g.balloons) renderer.syncLooseBalloons(g.balloons.loose.map((b): RBalloon => ({ id: b.id, x: b.x, y: b.y, color: g.tankById(b.from)?.color ?? BALLOON_COLOR, left: BALLOON_LIFE - b.t })), dt); // « Les baudruches » (iteration 98)
  renderer.syncTops(g.tops.map((p) => { const o = attractPrev.get(p.id); return { id: p.id, x: o ? lerp(o.x, p.x, u) : p.x, y: o ? lerp(o.y, p.y, u) : p.y, fast: Math.hypot(p.vx, p.vy) > TOP_SPEED + 0.4, tired: p.life !== undefined && p.life < TOP_TIRED }; }), dt); // « Les toupies » (iteration 87), « Le Lanceur » (iteration 88)
  if (g.mills.length) renderer.syncMills(g.mills.map((m, i) => lerpAng(attractMillPrev[i] ?? m.a, m.a, u)), dt); // « Les moulins » (iteration 63)
  if (g.beacons.length) renderer.syncBeacons(g.beacons.map((b, i) => lerpAng(attractBeaconPrev[i] ?? b.a, b.a, u)), dt); // « Le phare » (iteration 73)
  const lobs: RLob[] = g.lobs.map((l) => ({ id: l.id, x0: l.x0, y0: l.y0, x1: l.x1, y1: l.y1, t: l.t + u * DT, dur: l.dur, k: l.cracker ? 1 : l.gun ? LOB_GUN : 0, c: l.gun ? g.tankById(l.owner)?.color : undefined }));
  renderer.syncLobs(lobs);
  const flour: [number[], number[]] = [g.clouds.flatMap((c) => [c.x, c.y, c.r]), g.sacks.flatMap((k) => [k.id, k.x0, k.y0, k.x1, k.y1, k.t + u * DT, k.dur])]; // « Le Meunier » (iteration 64)
  renderer.syncFlour(flour[0], flour[1], dt);
  renderer.syncRescues(g.netRescues() ?? []); // « La relève » (iteration 66)
  syncPlanks(g.netPlanks()); // « Les renforts » (iteration 78)
  film.frame(dt, tanks, bullets, mines, bonuses, flags, lobs, flour);
  if (demoHud) updateDemoHud(g, tanks, dt);
  const ended = !!attractEnd;
  if (attractOpts.drapeau && attractCtf) {
    const standing = [1, 2].filter((k) => g.aliveCount(k) > 0).length;
    if (!attractEnd && (g.ctfWinner || standing <= 1 || g.tick > TICK_RATE * 75)) { attractEnd = g.tick + TICK_RATE * 2.5; g.frozen = !!g.ctfWinner; endAttractFlags(g); }
    if (attractEnd && g.tick > attractEnd) { // a frozen table still counts its ticks
      const c = attractCtf;
      attract = undefined;
      if (c.chain && Math.max(...c.teams) < CTF_TARGET) startAttract({ drapeau: { ...c, round: c.round + 1, teams: c.teams, carry: false }, arms: attractOpts.arms });
      else { attractOpts = {}; startAttract({}); }
    }
  } else if (attractOpts.ballon && attractBall) {
    renderBallBoard(g);
    if (!attractEnd && g.ball && (g.ball.scored || g.ball.time >= BALL_ROUND)) { attractEnd = g.tick + TICK_RATE * 3; g.frozen = true; endAttractBall(g); }
    if (attractEnd && g.tick > attractEnd) {
      const c = attractBall;
      attract = undefined;
      if (c.chain && Math.max(...c.teams) < BALL_TARGET) startAttract({ ballon: { ...c, round: c.round + 1, teams: c.teams }, arms: attractOpts.arms });
      else { attractOpts = {}; attractBall = undefined; startAttract({}); }
    }
  } else if (attractOpts.couronne && attractCrown) {
    attractCrownClock(g);
    if (!attractEnd && (g.crown?.winner || (g.crown?.time ?? 0) >= CROWN_ROUND)) { attractEnd = g.tick + TICK_RATE * 3; endAttractCrown(g); }
    if (attractEnd && g.tick > attractEnd) {
      const c = attractCrown;
      attract = undefined;
      if (c.chain && Math.max(...c.scores) < CROWN_TARGET) startAttract({ couronne: { ...c, round: c.round + 1, scores: c.scores, head: 0 }, arms: attractOpts.arms });
      else { attractOpts = {}; attractCrown = undefined; startAttract({}); }
    }
  } else if (attractOpts.caisses && attractHunt) {
    attractHuntClock(g);
    if (!attractEnd && (g.hunt?.time ?? 0) >= HUNT_ROUND) { attractEnd = g.tick + TICK_RATE * 2.5; g.frozen = true; endAttractHunt(g); }
    if (attractEnd && g.tick > attractEnd) {
      const h = attractHunt;
      attract = undefined;
      if (h.chain && Math.max(...h.scores) < HUNT_TARGET) startAttract({ caisses: { ...h, round: h.round + 1, scores: h.scores }, arms: attractOpts.arms });
      else { attractOpts = {}; attractHunt = undefined; startAttract({}); }
    }
  } else if (attractOpts.versus) {
    const alive = g.tanks.filter((t) => t.alive && t.kind === 'player').length;
    if (attractVs?.paint && g.paint) attractPaintClock(g);
    if (attractVs?.flip && g.flip) attractFlipClock(g);
    if (attractVs?.billard && g.billard) attractBillardClock(g);
    if (attractVs?.curling && g.billard) attractCurlClock(g);
    if (attractVs?.race && g.race) attractRaceClock(g);
    if (attractVs?.puzzle && g.puzzle && g.tick % 6 === 0) attractPuzzleCount(g);
    if (!attractEnd && (attractVs?.race ? !!g.race?.winner || (g.race?.time ?? 0) >= RALLY_ROUND : attractVs?.flip ? (g.flip?.time ?? 0) >= FLIP_ROUND : attractVs?.curling ? (g.billard?.time ?? 0) >= CURL_ROUND : attractVs?.billard ? !g.billard?.balls.length || (g.billard?.time ?? 0) >= BILLARD_ROUND : attractVs?.paint ? (g.paint?.time ?? 0) >= PAINT_ROUND : attractVs?.hide ? !!g.hide?.over : alive <= 1 || g.tick > TICK_RATE * (attractVs?.puzzle ? 150 : attractVs?.petard || attractVs?.chairs ? 90 : 60))) { attractEnd = g.tick + TICK_RATE * 2.5; endAttractVersus(g); }
    if (attractEnd && g.tick > attractEnd) {
      const vs = attractVs!;
      attract = undefined;
      if (vs.chain && Math.max(...vs.scores) < (vs.hide ? HIDE_TARGET : vs.chairs ? CHAIR_TARGET : vs.puzzle ? PUZZLE_TARGET : vs.balloons ? BALLOON_TARGET : vs.curling ? CURL_TARGET : vs.billard ? BILLARD_TARGET : 5)) startAttract({ versus: { ...vs, round: vs.round + 1, scores: vs.scores }, arms: attractOpts.arms });
      else { attractOpts = {}; startAttract({}); }
    }
  } else if (attractOpts.siege) {
    // « Le siège » (iteration 76): the wave pushed back, the fort mended, the next one (in the videos and on the home screen)
    const c = attractOpts.siege;
    const f = g.tanks.find((t) => t.kind === 'fort');
    if (!attractEnd && !g.frozen && (!f?.alive || g.aliveCount(2) === 0 || g.tick > TICK_RATE * 150)) {
      attractEnd = g.tick + TICK_RATE * (f?.alive ? 2.6 : 4);
      const shown = document.body.classList.contains('demo') && screen === 'game'; // (not over the home screen)
      if (f?.alive && !g.aliveCount(2)) {
        g.cheer(1);
        if (!shown) { /* the home screen: no banner */ } else {
        sfx.jingle('clear');
        const next = c.wave + 1;
        banner(`Vague ${c.wave} repoussée !`, 'Le fort tient bon', `Le fort se répare : +${SIEGE_REPAIR} · ${isSiegeBossWave(next) ? `vague ${next} : un boss arrive !` : isSiegeNight(next) ? `vague ${next} : la nuit tombe…` : `vague ${next} : ${siegeWave(next).length} tanks à l’horizon`}`, 'good siege');
        }
      } else if (!f?.alive && shown) banner('Le fort est tombé !', `${c.wave - 1} vague${c.wave > 2 ? 's' : ''} repoussée${c.wave > 2 ? 's' : ''}`, '', 'bad siege');
    }
    if (attractEnd && g.tick > attractEnd) {
      attract = undefined;
      if (document.body.classList.contains('demo') && screen === 'game') hideBanner();
      const works = settleWorks(g.turretsUp(), g.plankStock, g.planks.length); // « Les renforts » (iteration 78): the turrets carry over
      if (c.chain && f?.alive && !g.aliveCount(2)) startAttract({ ...attractOpts, siege: { ...c, wave: c.wave + 1, hp: f.hp + SIEGE_REPAIR, boss: undefined, ...works } });
      else if (c.chain && f?.alive) startAttract({ ...attractOpts, siege: { ...c, hp: f.hp, boss: undefined, up: g.turretsUp(), pile: g.plankStock } }); // (out of time: the same wave again)
      else { attractOpts = {}; startAttract({}); }
    }
  } else {
    if (!attractEnd && (g.aliveCount(1) === 0 || g.aliveCount(2) === 0 || g.tick > TICK_RATE * 90)) {
      attractEnd = g.tick + TICK_RATE * 2.5;
      if (g.aliveCount(2) === 0) g.cheer(1); // the heroes cheer the mission won (iteration 30)
      if (attractTally && g.aliveCount(2) === 0) {
        attractEnd = g.tick + TICK_RATE * 8; // the replay, then the sheet
        openSheet({ kicker: `Mission ${attractOpts.mission ?? 1}`, title: attractName, sub: '', tally: attractTally.sheet(TICK_RATE) });
      }
    }
    if (attractEnd && g.tick > attractEnd) { attract = undefined; startAttract(); }
  }
  if (!ended && attractEnd && attract === g && !attractOpts.siege && !attractOpts.couronne && !attractOpts.ballon && !(attractOpts.versus && (attractVs?.paint || attractVs?.flip || attractVs?.race || attractVs?.billard || attractVs?.curling))) queueReel(); // a crown round does not end on a shot: no replay (nor a goal: the film has no ball)
  attractState = { tick: g.tick, heroes: g.aliveCount(1), enemies: g.aliveCount(2), mission: attractOpts.mission, wave: attractOpts.siege?.wave, fort: g.tanks.find((t) => t.kind === 'fort')?.hp, flags: g.flags?.map((f) => f.state), teams: attractCtf?.teams, replays };
}

// ------------------------------------------------------------------ « Le ralenti » (iteration 32)

const film = new Film();
let reel: Reel | undefined;
let reelDue = 0; // performance.now() when the queued replay starts (0: none)
let replays = 0; // replays played (the smoke test and the videos check it)
let reelWanted = -1; // the demo's trick shot: replay as soon as this tank falls
let replayOn = (() => { try { return localStorage.getItem('tanks.ralenti') !== '0'; } catch { return true; } })();

/** The mission (or round) is over: the replay starts a moment later, once the last snapshots have been drawn. */
function queueReel(force = false) {
  if ((!replayOn && !force) || reel || screen !== 'game' || treeDue) return; // not behind the home screen or the lobby (nor before the skill tree)
  reelDue = performance.now() + (online ? 350 : 450);
  reelTries = 0;
}
let reelTries = 0;

function reelName(id: number) {
  const info = infos.get(id);
  if (online && info) return info.kind === 'player' ? info.name : enemyName(info.kind);
  const t = attract?.tankById(id);
  if (t) return t.kind === 'player' ? t.name : enemyName(t.kind);
  const kind = renderer.tankKind(id);
  return kind ? enemyName(kind) : undefined;
}
/** An enemy as the replay names it (iteration 49): « le tank gris », « l’Aimant », « la Sauterelle », « un wagon »… */
const COLOUR_KINDS = new Set(['brown', 'ash', 'marine', 'yellow', 'pink', 'green', 'violet', 'white', 'black']);
function enemyName(kind: string) {
  const label = specOf(kind).label;
  if (COLOUR_KINDS.has(kind)) return `le tank ${label.toLowerCase()}`;
  if (kind === 'steel') return 'le tank d’acier';
  if (kind === 'wagon') return 'un wagon';
  if (kind === 'hopper') return 'la Sauterelle';
  if (kind === 'skater') return 'la Patineuse';
  if (kind === 'hedgehog') return 'le Hérisson';
  if (kind === 'bonhomme') return 'le Bonhomme';
  if (kind === 'jester') return 'le Farceur';
  if (kind === 'bugler') return 'le Clairon';
  if (kind === 'glazier') return 'le Vitrier';
  if (kind === 'parrot') return 'le Perroquet';
  if (kind === 'photographer') return 'le Photographe';
  if (kind === 'folder') return 'le Plieur';
  if (kind === 'prism') return 'le Prisme';
  if (kind === 'juggler') return 'le Jongleur';
  if (kind === 'turtle') return 'la Tortue';
  if (kind === 'bigturtle') return 'la Grande Tortue';
  if (kind === 'blower') return 'le Souffleur';
  if (kind === 'pinata') return 'la Piñata';
  if (kind === 'bigpinata') return 'la Grande Piñata';
  if (kind === 'magnet') return 'l’Aimant';
  if (kind === 'mechanic') return 'le Mécano';
  if (kind === 'spectre') return 'le Spectre';
  if (kind === 'conjurer') return 'l’Illusionniste';
  return `le ${label}`;
}

function startReel(force = false) {
  reelDue = 0;
  if (reel || (!force && !replayOn) || (treeOpen && treeAuto) || treeDue || screen === 'results') return false;
  const r = film.reel(force ? 4.5 : 3.5);
  if (!r) {
    // the last blast may not be drawn yet (the table runs a few ticks behind the server): look again a little later
    if (!force && reelTries++ < 8) reelDue = performance.now() + 200;
    return false;
  }
  reel = r;
  replays++;
  const [big, small] = koCaption(r, reelName, (id) => isBossKind(renderer.tankKind(id) ?? ''));
  const el = $('#replay');
  el.querySelector('b')!.textContent = big;
  el.querySelector('span')!.textContent = small;
  el.hidden = false;
  el.classList.remove('on');
  void el.offsetWidth; // restart the bars' animation
  el.classList.add('on');
  document.body.classList.add('replaying');
  sfx.rewind();
  return true;
}

function stopReel() {
  reelDue = 0;
  if (!reel) return;
  reel = undefined;
  renderer.replayCam = undefined;
  $('#replay').hidden = true;
  $('#replay').classList.remove('on');
  document.body.classList.remove('replaying');
  renderTick = latestK - INTERP; // online: back to the live table at once
  const b = $('#banner');
  if (!b.hidden) { b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; } // the banner pops in now
}

/** One frame of the replay; returns the (slowed down) time step for the effects. */
function reelFrame(dt: number): number {
  const r = reel!;
  const f = r.step(dt);
  const wasOnline = online;
  online = false; // what was said (toasts, rumble, counters) is not said twice
  try {
    for (const e of f.events) if (REPLAYED.has(e[0])) handleEvent(e, wasOnline);
  } finally { online = wasOnline; }
  renderer.syncTanks(f.tanks, wasOnline ? myTankId : -1, f.dt);
  renderer.syncBullets(f.bullets, f.dt);
  renderer.syncMines(f.mines);
  renderer.syncLobs(f.lobs);
  renderer.syncFlour(f.flour?.[0] ?? [], f.flour?.[1] ?? [], f.dt);
  renderer.syncBonuses(f.bonuses);
  if (f.flags) renderer.syncFlags(f.flags);
  updateNameTags(f.tanks);
  renderer.replayCam = { x: r.x, y: r.y, k: r.zoom() };
  if (r.done) stopReel();
  return f.dt;
}

// « Passer › » (iteration 33): the replay can be skipped with a tap, Space, Enter, Escape or B on a gamepad
function skipReel() {
  if (!reel || screen !== 'game') return false;
  stopReel();
  return true;
}
$('#replay .r-skip').addEventListener('click', (e) => { (e.currentTarget as HTMLElement).blur(); skipReel(); });
addEventListener('keydown', (e) => {
  if (e.repeat || !reel || (e.code !== 'Space' && e.code !== 'Enter' && e.code !== 'NumpadEnter' && e.code !== 'Escape')) return;
  if (skipReel()) { e.preventDefault(); e.stopImmediatePropagation(); }
}, { capture: true });
let padSkipHeld = true; // a button already down when the replay starts does not skip it
function padSkip() {
  const pads = navigator.getGamepads?.() ?? [];
  let down = false;
  for (const p of pads) if (p && (p.buttons[1]?.pressed || p.buttons[9]?.pressed)) down = true;
  if (down && !padSkipHeld) skipReel();
  padSkipHeld = down;
}

const replayLabel = () => ($('#menu-replay').textContent = `Ralenti des fins de manche : ${replayOn ? 'oui' : 'non'}`);
/** The replay switch lives in the pause menu and in the options (iteration 43). */
function setReplayOn(on: boolean) {
  replayOn = on;
  try { localStorage.setItem('tanks.ralenti', replayOn ? '1' : '0'); } catch {}
  if (!replayOn) stopReel();
  replayLabel();
}
replayLabel();
$('#menu-replay').addEventListener('click', () => setReplayOn(!replayOn));

// ------------------------------------------------------------------ main loop

let lastT = performance.now();
const demoMode = new URLSearchParams(location.search).has('demo');
let acc = 0;
function frame(now: number) {
  const lastT0 = lastT;
  const dt = Math.min(0.05, (now - lastT) / 1000);
  if (now > lastT) fps += (1000 / (now - lastT) - fps) * 0.05;
  lastT = now;
  if (reelDue && now >= reelDue) startReel();
  if (sheetWaiting() && !reel && !reelDue) playSheet(); // « Le bilan » (iteration 45): the count starts once the replay is over
  if (treeDue && now >= treeDue) { treeDue = 0; if (phase === 'cleared' && training.includes(pid)) { hideSheet(); openTree(true); } }
  let rdt = dt;
  if (reel) padSkip();
  else padSkipHeld = true;
  if (reel) rdt = reelFrame(demoMode ? Math.min(0.25, Math.max(0, (now - lastT0) / 1000)) : dt); // the videos: real time, as for the demo
  if (online) {
    acc += dt;
    let n = 0;
    while (acc >= DT && n++ < 4) { acc -= DT; clientTick(); }
    if (acc > DT) acc = 0;
    if (!reel) onlineFrame(dt);
    updateClock();
    updateCouncilTimer();
    updateTreeTimer();
  } else if (attract && !reel) {
    updateTreeTimer();
    // the videos are filmed on machines without a GPU: let the demo catch up on slow frames so it plays in real time
    attractFrame(demoMode ? Math.min(0.25, Math.max(0, (now - lastT0) / 1000)) : dt);
    updateNameTags([]);
  }
  if (!reticleFrame) reticle.hide();
  reticleFrame = false;
  placeBubbles();
  controls.padMenu = screen === 'game' && !$('#menu').hidden;
  if (!demoMode) navStep(now);
  setMusicCharge(renderer.charging); // « Le Clairon » (iteration 111): the march hurries during a charge
  setMusicChairs(renderer.chairsOn && (screen === 'game' || attract) ? (renderer.chairsStopped ? 2 : 1) : 0); // « Les chaises musicales » (iteration 117): the barrel organ, or silence
  renderer.render(rdt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ------------------------------------------------------------------ wiring

function unlockAudio() {
  initAudio();
  startMusic();
}
addEventListener('pointerdown', unlockAudio, { once: false });
addEventListener('keydown', unlockAudio, { once: false });

async function createRoom(btn: HTMLButtonElement, mode?: Mode, quick = false) {
  sfx.click();
  btn.disabled = true;
  try {
    const r = await fetch('/api/new').then((r) => r.json() as Promise<{ room: string }>);
    wantMode = mode;
    quickPlay = quick;
    connect(r.room);
    if (quick) {
      // the campaign starts by itself; if it does not (an error, a slow server), the lobby shows up after a moment
      btn.classList.add('busy');
      setTimeout(() => { btn.classList.remove('busy'); if (roomCode && screen === 'home') { quickPlay = quickStarting = false; show('lobby'); } }, 4000);
      return;
    }
    show('lobby');
  } catch {
    toast('Serveur injoignable');
  } finally {
    btn.disabled = false;
  }
}
$('#btn-create').addEventListener('click', () => createRoom($<HTMLButtonElement>('#btn-create')));
$('#btn-play').addEventListener('click', () => createRoom($<HTMLButtonElement>('#btn-play'), undefined, true));
$('#btn-daily').addEventListener('click', () => createRoom($<HTMLButtonElement>('#btn-daily'), 'daily'));
$('#btn-rush').addEventListener('click', () => createRoom($<HTMLButtonElement>('#btn-rush'), 'rush'));

function joinFromInput() {
  const code = $<HTMLInputElement>('#join-code').value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length < 4) { toast('Code de salle invalide'); return; }
  connect(code);
  show('lobby');
}
$('#btn-join').addEventListener('click', joinFromInput);
$('#join-code').addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') joinFromInput(); });

$('#btn-copy').addEventListener('click', async () => {
  const url = `${location.origin}/r/${roomCode}`;
  try {
    if (navigator.share && controls.touchMode) await navigator.share({ title: 'Tanks!', url });
    else { await navigator.clipboard.writeText(url); toast('Lien copié !'); }
  } catch {}
});
document.querySelectorAll<HTMLButtonElement>('#mode-select button').forEach((b) =>
  b.addEventListener('click', () => {
    sfx.click();
    // the workshop without a mission yet: open the editor, « Jouer en ligne » hands the mission over
    if (b.dataset.mode === 'atelier' && !lobbyAtelier) openWorkshop();
    else send({ t: 'mode', mode: b.dataset.mode as Mode });
  }),
);
$('#btn-start').addEventListener('click', () => { sfx.click(); send({ t: 'start' }); });
$('#btn-leave').addEventListener('click', () => leaveRoom());
// the end of a game (iteration 30, players asked for it): no more waiting on the frozen table, straight back to the lobby
$('#btn-results-ok').addEventListener('click', () => {
  if (online && phase === 'gameover') { send({ t: 'stop' }); show('lobby'); return; }
  show(online ? 'game' : roomCode ? 'lobby' : 'home');
});
$('#btn-results-again').addEventListener('click', () => {
  sfx.click();
  send({ t: 'again' });
  $<HTMLButtonElement>('#btn-results-again').disabled = true;
});

function toggleMenu(force?: boolean) {
  if (screen !== 'game') return;
  const m = $('#menu');
  m.hidden = force !== undefined ? !force : !m.hidden;
}
$('#btn-menu').addEventListener('click', () => toggleMenu());
$('#menu-resume').addEventListener('click', () => toggleMenu(false));
$('#menu-lobby').addEventListener('click', () => { send({ t: 'stop' }); toggleMenu(false); });
$('#menu-quit').addEventListener('click', () => leaveRoom());
$('#menu-options').addEventListener('click', () => openOptions());
addEventListener('keydown', (e) => {
  if (e.code === 'Escape') { if (closeOptions()) return; if (treeOpen) { treeReady(); return; } toggleMenu(); }
  if (e.code === 'KeyM' && (e.target as HTMLElement)?.tagName !== 'INPUT') updateMusicBtn(toggleMusic());
});
function updateMusicBtn(on = isMusicOn()) {
  $('#btn-music').innerHTML = icon(on ? 'music' : 'mute');
  $('#btn-music').classList.toggle('off', !on);
}
$('#btn-music').addEventListener('click', () => updateMusicBtn(toggleMusic()));
updateMusicBtn();

// ------------------------------------------------------------------ full screen (iteration 15, a player's report: the big address bar in landscape on iPhone)
{
  const doc = document as Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void; webkitFullscreenEnabled?: boolean };
  const root = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
  const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  // an iPhone has no full-screen mode for web pages: only a shortcut on the home screen hides the address bar
  const canFull = !!(doc.fullscreenEnabled || doc.webkitFullscreenEnabled) && !!(root.requestFullscreen || root.webkitRequestFullscreen);
  const howTo = 'Sur iPhone, la barre d’adresse ne se cache pas dans le navigateur. Pour jouer en plein écran : bouton Partager, puis « Sur l’écran d’accueil », et lance Tanks! depuis l’icône.';
  const btn = $('#btn-full');
  if (installed || new URLSearchParams(location.search).has('demo')) btn.hidden = true;
  btn.addEventListener('click', async () => {
    if (!canFull) { toast(howTo, 7000); return; }
    try {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) await (document.exitFullscreen?.() ?? doc.webkitExitFullscreen?.());
      else {
        await (root.requestFullscreen?.({ navigationUI: 'hide' }) ?? root.webkitRequestFullscreen?.());
        await (window.screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> })?.lock?.('landscape').catch(() => {});
      }
    } catch { toast('Le plein écran n’est pas disponible ici.', 3000); }
  });
  // in landscape on a phone, say it once per visit
  let told = false;
  const hint = () => {
    if (told || installed || canFull || !(controls.touchMode || matchMedia('(pointer: coarse)').matches) || innerWidth <= innerHeight || innerHeight > 520) return;
    told = true;
    setTimeout(() => toast(howTo, 7000), 1200);
  };
  addEventListener('resize', hint);
  addEventListener('touchstart', hint, { once: true, passive: true });
}

// ------------------------------------------------------------------ iteration stamp, journal

function renderJournal() {
  $('#journal-list').innerHTML = [...META.journal].reverse().map((j) => `
    <article>
      <header><span class="stamp small${j.iteration % 100 === 0 ? ' gold' : ''}">N° ${j.iteration}</span><b>${escapeHtml(j.title)}</b><time>${j.date}</time></header>
      <ul>${j.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
    </article>`).join('');
}
// the bestiary (iteration 25): every enemy, in the order players meet them, and what its colour says
const BESTIARY: [TankKind, string][] = [
  ['brown', 'immobile, il tire lentement'],
  ['ash', 'roule et tire tout droit'],
  ['marine', 'lance des fusées rapides, sans rebond'],
  ['yellow', 'sème des mines en fuyant'],
  ['pink', 'tire en rafale et vise les ricochets'],
  ['green', 'immobile, fusées à deux rebonds : un tireur d’élite'],
  ['violet', 'rapide, mines et rafales'],
  ['white', 'invisible ! seules ses traces le trahissent, même sur la glace'],
  ['black', 'le plus rapide de tous, fusées sans rebond'],
  ['steel', 'son blindage encaisse un coup, puis il s’énerve'],
  ['mason', 'bâtit des murs de liège entre toi et lui'],
  ['thief', 'file voler les caisses bonus avant toi'],
  ['rampart', 'son bouclier renvoie les obus : prends-le de côté'],
  ['magnet', 'son champ avale les obus et te les renvoie : tire quand il s’éteint'],
  ['frost', 'patine et givre le sol derrière lui : là, tout le monde dérape'],
  ['mortar', 'tire en cloche par-dessus les murs : fuis le cercle rouge, fonce-lui dessus'],
  ['hopper', 'saute par-dessus les murs pour te prendre à revers : vise l’anneau vert où elle va retomber'],
  ['watcher', 'son faisceau balaie la table : s’il t’éclaire, sa fusée suit la lumière ; hors du faisceau, il ne voit rien'],
  ['mechanic', 'répare les épaves de ses amis, qui repartent rafistolés : abats-le en premier, ou pendant qu’il travaille'],
  ['spectre', 'ses obus traversent le premier mur qu’ils touchent : aucun abri ne tient, alors bouge, et fonce pendant qu’il recharge'],
  ['conjurer', 'd’un coup de baguette, il devient trois : deux mirages aux obus d’étoiles et un seul vrai tank ; ton tank traverse les mirages'],
  ['miller', 'lance des sacs de farine sur ses amis à découvert : dans le nuage, plus personne ne se voit de loin ; une mine chasse la farine'],
  ['fisher', 'de temps en temps, son canon lance un filet lent au lieu d’un obus : pris dedans, tu restes figé un instant sous le feu de ses amis ; un obus déchire le filet en vol'],
  ['bowler', 'de temps en temps, son canon fait rouler une grosse boule de bois qui rebondit trois fois et renverse tous ceux qu’elle croise ; tes obus s’y écrasent, une mine la fend'],
  ['gardener', 'derrière lui, une haie pousse toutes les quelques secondes ; une haie près de lui ne te cache plus : il la taille d’un coup de cisailles, et pendant ce temps il ne bouge plus et ne tire plus'],
  ['pinata', 'elle tient trois coups. À chaque coup, une gerbe de bonbons jaillit tout autour d’elle : tire de loin ! Plus légère, elle roule plus vite. Au troisième, elle éclate en confettis et lâche la caisse bonus cachée dedans'],
  ['glazier', 'toutes les cinq secondes environ, il plante une vitre sur une case libre à côté de lui et tire aussitôt dessus : l’obus tourne à angle droit sur le verre et t’arrive par le côté. Faute de tir à préparer, il plante sa vitre entre vous deux, en bouclier. Ses vitres renvoient aussi tes obus, durent quatorze secondes (elles clignotent avant de tomber) et volent toutes en éclats quand il est abattu'],
  ['turtle', 'lente et prudente : dès qu’un obus arrive sur elle, « Toc ! », elle rentre la tête, les pattes et le canon dans sa carapace. Là-dessous, plus rien ne la touche : les obus ricochent sur le dôme et repartent vers qui les a tirés. Elle ressort la tête au bout d’une seconde et demie, et pendant un instant (un anneau vert clignote sous elle) elle ne peut plus se cacher : c’est le moment de tirer. Le gros calibre perce sa carapace, et une mine ou un tonneau qui saute pendant qu’elle est cachée la retourne sur le dos, les pattes en l’air : un seul obus l’achève alors'],
  ['juggler', 'il ne tire jamais d’obus : trois balles de bois tournent sans cesse au-dessus de sa tête, par-dessus les murs et les mines. Elles font éclater les obus qui les croisent et assomment le tank qui s’approche trop près. Quand il te tient dans sa ligne, il attend qu’une balle passe devant son canon et te la lance : elle vole comme un obus, avec un rebond, et s’il la voit revenir, il la rattrape. Il lui faut un moment pour relancer une balle en l’air : compte-les, et tire quand il n’en a plus, ou par la bande'],
  ['prism', 'ses obus sont des rayons de lumière : au premier ricochet sur un mur, chacun se divise en trois, un au milieu et deux en éventail de part et d’autre. Il cherche les tirs en bande, et sait où partent ses éclats. Un tir direct reste un seul obus : prends-le à découvert, loin des murs'],
  ['folder', 'il ne tire jamais d’obus : il plie des avions en papier. Dès que tu passes à sa portée, même derrière un mur, il s’arrête et plie une feuille orange, puis la lance sur toi. Son avion plane moins vite que les tiens et tourne moins sec, mais il te suit partout pendant six secondes, en contournant les coins. Cache-toi juste derrière un mur pour qu’il s’y froisse, abats-le en vol d’un obus, ou fais-le tourner jusqu’à ce qu’il se pose. Deux de ses avions au plus volent à la fois, et un anneau rouge sous ton tank dit que tu es la cible'],
  ['photographer', 'piètre tireur, mais il adore les photos : dès qu’il te voit, il s’arrête et lève son appareil (« Souriez ! »). Un cône pâle se dessine au sol et se resserre vers lui ; une seconde plus tard, « Clic-clac ! » : son flash éblouit tous ceux qui sont dans le cône, sans mur entre vous, et ils voient trente-six chandelles : ni déplacement ni tir pendant plus d’une seconde. Sors du cône, cache-toi derrière un mur, ou abats-le pendant qu’il pose'],
  ['parrot', 'un copieur : chaque fois qu’un de vous tire près de lui, il crie « Coco ! », s’arrête, tourne son canon dans la même direction et, un instant plus tard, répète le même tir depuis là où il est. Un pointillé rouge montre le chemin de son écho. Ne tire jamais dans l’axe qui te relie à lui : prends-le de côté. Il tire aussi tout seul, mais mal'],
  ['blower', 'quand tu passes à sa portée, il s’arrête et remplit son soufflet, puis souffle deux bonnes secondes : sa rafale te repousse, fait glisser les mines et les caisses, et ralentit tes obus jusqu’à les renvoyer d’où ils viennent. Les murs coupent le vent, les tunnels t’en abritent, une roquette passe. Prends-le de côté !'],
  ['bugler', 'piètre tireur, mais il a l’œil : dès qu’il te voit, il s’arrête, lève son clairon et sonne la charge. Pendant six secondes, tous les ennemis de la table foncent sur toi, rechargent plus vite et tirent sans hésiter. Abats-le pendant la charge et la fanfare s’arrête net ; clairon levé, il ne bouge plus : c’est le moment !'],
  ['jester', 'il ne pose pas de mines : il laisse derrière lui des boîtes à surprise, déguisées en caisses bonus. Roule dessus, et la boîte t’éclate au nez comme une mine. Une vraie caisse scintille ; une boîte à surprise jamais, et elle frissonne de temps en temps : dans le doute, tire dessus !'],
  ['bonhomme', 'il se déguise en bonhomme de neige, parmi les vrais : approche-toi trop, et il jaillit en tirant aussitôt ; sa neige avale le premier obus. Un vrai bonhomme ne respire pas… lui souffle un petit nuage de vapeur. Une fois seul, il se refait un déguisement ailleurs.'],
  ['hedgehog', 'il tient deux coups. Au premier, il se roule en boule : tes obus ricochent sur ses piquants et te reviennent, rien ne le blesse, et il fonce en rebondissant sur les murs ; s’il te percute, tu es étourdi. Déroulé, il est tout nu : vise-le avant que ses piquants repoussent !'],
  ['skater', 'elle glisse partout comme sur la glace et ne s’arrête jamais net ; de temps en temps, elle freine et fait une pirouette, puis lance une étoile de six obus tout autour d’elle. Pendant qu’elle tourne, elle ne bouge plus : vise-la !'],
  ['scarab', 'de temps en temps, il s’enfouit sous la table : rien ne le touche, seule une bosse de sable glisse ; il ressort derrière toi et tire aussitôt. Là où la bosse s’arrête et gonfle, vise !'],
  ['kangaroo', 'il avance par bonds et lance des boomerangs en courbe : ils contournent les murs pour te frapper, puis reviennent vers lui ; un mur ne t’abrite plus, écarte-toi de la courbe'],
  ['launcher', 'de temps en temps, il tire sur sa ficelle et lâche une grosse toupie droit devant lui : elle t’étourdit si elle te percute, puis s’essouffle et tombe ; tire dessus pour la relancer vers lui'],
  ['beaver', 'le liège, c’est du bois pour lui : quand un bloc lui barre la route, il le ronge au lieu de faire le tour ; pendant qu’il ronge, il ne bouge plus et ne tire plus'],
  ['yoyo', 'son canon lance un gros yo-yo au bout d’une ficelle : il file tout droit et revient par le même chemin ; il ne bouge plus tant que son yo-yo est parti, et un obus coupe la ficelle'],
  ['artificer', 'lance des pétards allumés par-dessus les murs ; collé sur ton dos, refile-le en fonçant dans un ennemi avant qu’il n’éclate'],
  ['scrap', 'soulève tes mines avec son électroaimant et te les repose sous le nez ; touché pendant qu’il en porte une, elle lui saute dessus'],
  ['boss', 'boss : salves d’obus tout autour de lui'],
  ['drill', 'boss : creuse sous la table et jaillit sous toi'],
  ['thunder', 'boss : appelle la foudre sur ta tête'],
  ['sower', 'boss : sème des graines géantes qui explosent'],
  ['bombard', 'boss : pilonne des rangées entières de boulets, d’un bout à l’autre'],
  ['wagon', 'accroché derrière le Tortillard, son petit canon tire sur les côtés de la voie'],
  ['train', 'boss : fait le tour de la table sur ses rails et écrase tout ce qui est sur la voie ; de face, son chasse-pierres renvoie les obus'],
  ['magus', 'boss : devient quatre d’un coup de baguette, et chaque coup reçu l’échange avec un de ses mirages'],
  ['bigturtle', 'boss : la grand-mère des Tortues, sous un énorme dôme d’écailles dorées coiffé d’une clochette ; elle ne se cache jamais, sa carapace renvoie tous les obus qui la frappent de face ou de côté ; seul son dos est à nu (un anneau rouge au-dessus de sa queue) ; de temps en temps elle s’arrête et pond des œufs-mines derrière elle ; une explosion (un œuf, une mine, un tonneau, un boulet) la retourne sur le dos, et là, tous les coups portent ; le gros calibre perce son dôme'],
  ['cuckoo', 'boss : une grande pendule à coucou en noyer ; son aiguille avance d’une heure toutes les deux secondes ; à trois, six et neuf heures, son oiseau sort et lance un éventail d’obus ; à minuit, une couronne de douze obus ; chaque coup qu’on lui porte recule son horloge de deux heures'],
  ['sleigh', 'boss : un grand traîneau rouge tiré par deux rennes de bois ; quand ses grelots sonnent, il file faire sa tournée à toute allure et sème derrière lui des paquets qui ressemblent à des cadeaux, mais qui sautent quand on roule dessus ; un vrai cadeau scintille, un paquet piégé jamais ; tous les trois coups, un vrai cadeau tombe de sa hotte, et à sa chute, tous ses paquets s’éteignent'],
  ['bigsnowman', 'boss : un bonhomme de neige géant en trois boules ; il lève les bras et lance un éventail de boules de neige ; tous les trois coups, une boule tombe de son sommet et roule à travers la table en renversant tout, et il file plus vite sans elle'],
  ['bigpinata', 'boss : suspendue à une corde, elle se balance au-dessus de la table et bouscule qui elle croise ; elle tourne sur elle-même et lance une couronne de bonbons ; chaque coup en secoue d’autres, et tous les trois coups une caisse tombe ; une mine sous son passage lui saute dessus'],
  ['spinner', 'boss : la grosse toupie de sa tourelle s’emballe, et il lâche une gerbe de toupies en éventail ; ses toupies ne lui font rien, sauf celles que tes obus lui renvoient : elles le blessent et l’étourdissent'],
  ['plow', 'boss : quand son moteur gronde, il fonce tout droit dans son couloir et renverse tout ce qui s’y trouve ; sa lame renvoie les obus de face, et contre un mur, il reste sonné'],
  ['trawler', 'boss : traîne derrière lui un grand chalut qui ramasse ceux qui croisent son sillage ; à sa corne, il lance une gerbe de filets'],
  ['windmill', 'boss : ses quatre grandes ailes renvoient les obus ; du bout de chacune, il lâche un obus en tournant, et il se cache dans sa farine'],
];
// the crates (iteration 29): what each bonus does, in its colour
const CRATES: [BonusKind, string][] = [
  ['shield', 'une bulle encaisse un coup à ta place'],
  ['bounce', 'tes obus rebondissent une fois de plus'],
  ['turbo', 'tes chenilles vont bien plus vite'],
  ['fan', 'trois obus d’un coup, en éventail'],
  ['freeze', 'tous tes adversaires gèlent sur place, pris dans un cube de glace'],
  ['heavy', 'de gros obus qui traversent le liège et brisent les obus d’en face'],
  ['ghost', 'tes obus passent à travers le premier mur qu’ils touchent, puis ricochent comme d’habitude'],
  ['remote', 'tes mines ne sautent plus au passage : elles attendent que tu rappuies sur la touche des mines'],
  ['yoyo', 'ton canon lance un yo-yo : il traverse tous les ennemis à l’aller comme au retour, revient vers toi et rapporte les caisses qu’il frôle'],
  ['umbrella', 'un parapluie rayé s’ouvre devant ton canon et tourne avec lui : les obus qui le frappent rebondissent et repartent vers leur tireur (ils deviennent les tiens) ; par le côté ou par-derrière, il ne protège pas'],
  ['magnet', 'un aimant flotte au-dessus de ton tank : son champ détourne les obus ennemis (pas ceux tirés à bout portant) et attire les caisses des environs'],
  ['juggle', 'trois balles de bois tournent au-dessus de ton tank pendant 12 secondes : elles font éclater les obus ennemis et assomment les ennemis qu’elles frôlent, puis remontent en l’air ; tes obus et ceux de tes alliés passent à travers'],
  ['gift', 'un paquet-cadeau enrubanné : on ne sait jamais ce qu’il cache… En l’ouvrant, deux bonus différents en sortent d’un coup, tirés au hasard'],
];
// enemies met in the campaign, the challenges, the boss rush… (iteration 35): the others are greyed out in the bestiary
const MET_KEY = 'tanks.vus';
const metKinds = new Set<string>((() => { try { const v = JSON.parse(localStorage.getItem(MET_KEY) ?? '[]'); return Array.isArray(v) ? v.map(String) : []; } catch { return []; } })());
function meetEnemies(kinds: string[]) {
  const fresh: string[] = [];
  for (const k of kinds) if (BESTIARY.some(([b]) => b === k) && !metKinds.has(k)) { metKinds.add(k); fresh.push(k); }
  if (!fresh.length) return;
  try { localStorage.setItem(MET_KEY, JSON.stringify([...metKinds])); } catch {}
  renderBestiary();
  // the first ever met (an empty notebook) needs no fanfare: everybody is new on the first mission
  if (metKinds.size > fresh.length) newcomerCards(fresh);
}
/** « Nouveau au bestiaire ! » (iteration 38): a paper card pinned on the side of the table for each enemy met for the first time. */
function newcomerCards(kinds: string[], delay = 1800) {
  kinds.slice(0, 3).forEach((k, i) => setTimeout(() => {
    const line = BESTIARY.find(([b]) => b === k)?.[1] ?? '';
    const el = document.createElement('div');
    el.className = 'newcomer';
    el.style.setProperty('--c', hex(enemyColor(k)));
    el.innerHTML = `<small>Nouveau au bestiaire !</small><b><i></i>${escapeHtml(specOf(k).label)}</b><span>${escapeHtml(line)}</span>`;
    let box = document.getElementById('newcomers');
    if (!box) { box = document.createElement('div'); box.id = 'newcomers'; document.body.appendChild(box); }
    box.appendChild(el);
    if (i === 0) sfx.newcomer();
    setTimeout(() => el.classList.add('out'), 5200);
    setTimeout(() => el.remove(), 5800);
  }, delay + i * 450));
}
// ------------------------------------------------------------------ « Le manuel » (iteration 39)
// A player asked for menus without drop-down panels: the controls, the modes, the crates and the bestiary now live in a ring binder
// with paper tabs, opened on the right page straight from the home screen. Keyboard: ← → to turn the pages, Échap to close;
// gamepad: LB / RB, and B to close (see padnav.ts).
type ManualTab = 'commandes' | 'modes' | 'caisses' | 'bestiaire' | 'terrain';
const MANUAL_TABS: ManualTab[] = ['commandes', 'modes', 'caisses', 'bestiaire', 'terrain'];
const MANUAL_TITLES: Record<ManualTab, string> = { commandes: 'Prendre les commandes', modes: 'Les modes de jeu', caisses: 'Les caisses bonus', bestiaire: 'Le bestiaire', terrain: 'Le terrain' };
let manualTab: ManualTab = 'commandes';
const metOrDemo = (k: string) => demoMode || metKinds.has(k);

/** Top view of a wooden tank in the colour of its kind, for the bestiary cards (a dark silhouette when not met yet). */
function tankSvg(kind: string, known: boolean) {
  const boss = isBossKind(kind);
  const c = known ? hex(enemyColor(kind)) : '#2a1d12';
  const dark = known ? '#2a1d12' : '#1a120b';
  const ring = boss && known ? '<circle cx="24" cy="24" r="21" fill="none" stroke="#f2c14e" stroke-width="2" stroke-dasharray="4 3"/>' : '';
  const s = specOf(kind);
  const barrel = s.maxBullets === 0
    ? `<circle cx="24" cy="24" r="5" fill="${dark}"/><circle cx="24" cy="24" r="3" fill="${c}" opacity=".6"/>` // a mortar: a wide round mouth
    : `<rect x="24" y="${s.rocket ? 21 : 22}" width="${s.rocket ? 19 : 17}" height="${s.rocket ? 6 : 4}" rx="2" fill="${dark}"/>`;
  if (kind === 'bigturtle' && known) {
    // « La Grande Tortue » (iteration 131): seen from above, her big dome of golden scutes, the bell on top, the red ring of her bare back, head and feet
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${ring}<g fill="#8fae5c" stroke="${dark}" stroke-width=".8"><ellipse cx="12" cy="9" rx="4" ry="3"/><ellipse cx="32" cy="9" rx="4" ry="3"/><ellipse cx="12" cy="39" rx="4" ry="3"/><ellipse cx="32" cy="39" rx="4" ry="3"/><ellipse cx="42" cy="24" rx="5.5" ry="4.5"/></g><circle cx="44.5" cy="22.2" r=".9" fill="#141414"/><circle cx="44.5" cy="25.8" r=".9" fill="#141414"/><ellipse cx="22" cy="24" rx="17" ry="14" fill="#6b4a2b" stroke="${dark}" stroke-width="1.2"/><g fill="#d9a441" stroke="#4a3018" stroke-width=".7"><path d="M22 18 l5 3 v6 l-5 3 l-5 -3 v-6 z"/><path d="M11 17 l4 2 v5 l-4 2 l-4 -2 v-5 z"/><path d="M33 17 l4 2 v5 l-4 2 l-4 -2 v-5 z"/><path d="M22 10 l4 2 v4 l-4 2 l-4 -2 v-4 z"/><path d="M22 30 l4 2 v4 l-4 2 l-4 -2 v-4 z"/></g><path d="M5 24 a17 14 0 0 1 3 -8 M5 24 a17 14 0 0 0 3 8" stroke="#e0483c" stroke-width="2.2" fill="none"/><circle cx="22" cy="24" r="2.4" fill="#f2c14e" stroke="${dark}" stroke-width=".7"/><path d="M5 24 L1 24" stroke="#8fae5c" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  }
  if (kind === 'cuckoo' && known) {
    // « Le Coucou » (iteration 124): its walnut clock, gable roof, dial and gold hands, the bird at its door, the pendulum
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${ring}<path d="M24 18 V40" stroke="#f2c14e" stroke-width="1.2"/><circle cx="24" cy="41" r="3" fill="#f2c14e" stroke="${dark}" stroke-width=".8"/><path d="M10 15 L24 5 L38 15 Z" fill="#3b2416" stroke="${dark}" stroke-width="1.2" stroke-linejoin="round"/><rect x="13" y="13" width="22" height="22" rx="2" fill="#5b3a24" stroke="${dark}" stroke-width="1.2"/><circle cx="24" cy="25" r="7.5" fill="#f7eedb" stroke="#f2c14e" stroke-width="1.4"/><path d="M24 25 V20 M24 25 L28 27" stroke="#3b2416" stroke-width="1.4" stroke-linecap="round"/><rect x="21.5" y="9.5" width="5" height="4.5" fill="#3b2416"/><circle cx="24" cy="11" r="2.4" fill="#6fa8dc"/><path d="M26 11 L28.5 10.6 L26 12" fill="#ffa531"/><circle cx="24" cy="5" r="1.4" fill="#f2c14e"/></svg>`;
  }
  if (kind === 'sleigh' && known) {
    // « Le Traîneau » (iteration 115): seen from above, the red sleigh and its sack, two reindeer ahead with their antlers
    const deer = (y: number) => `<path d="M30 ${y} L35 ${y}" stroke="#6b4526" stroke-width="1"/><ellipse cx="38" cy="${y}" rx="4.2" ry="2.4" fill="#9a6a3e" stroke="${dark}" stroke-width="1"/><circle cx="42.6" cy="${y}" r="1.7" fill="#9a6a3e" stroke="${dark}" stroke-width=".8"/><path d="M42 ${y - 1.5} l-1 -2.6 m1 2.6 l1.6 -2.2 M42 ${y + 1.5} l-1 2.6 m1 -2.6 l1.6 2.2" stroke="#6b4526" stroke-width=".9" fill="none"/><circle cx="35" cy="${y}" r="1" fill="#f2c14e"/>`;
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${ring}<path d="M6 12 H30 Q34 12 34 15 M6 36 H30 Q34 36 34 33" fill="none" stroke="#f2c14e" stroke-width="2" stroke-linecap="round"/><rect x="7" y="14" width="23" height="20" rx="5" fill="#c8322f" stroke="${dark}" stroke-width="1.4"/><rect x="9.5" y="16.5" width="18" height="15" rx="3.5" fill="none" stroke="#f2c14e" stroke-width="1.2"/><circle cx="15" cy="24" r="6.5" fill="#8c6a45" stroke="${dark}" stroke-width="1"/><path d="M11 21 Q15 19 19 21" stroke="#5e4329" stroke-width="1" fill="none"/><rect x="19" y="18" width="6" height="5" fill="#2ec4b6" stroke="${dark}" stroke-width=".6"/><rect x="20" y="26" width="5" height="4.5" fill="#ffd23f" stroke="${dark}" stroke-width=".6"/>${deer(19)}${deer(29)}</svg>`;
  }
  if (kind === 'bigsnowman' && known) {
    // « Le Grand Bonhomme » (iteration 107): seen from above, its three balls one inside the other, its hat in the middle, a carrot
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${ring}<path d="M8 30 L2 38 M40 30 L46 38" stroke="#6b4526" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="24" r="17" fill="#f4f8fd" stroke="${dark}" stroke-width="1.4"/><circle cx="24" cy="24" r="12.5" fill="#eaf2fb" stroke="#b9cde3" stroke-width="1"/><path d="M14 31 Q24 38 34 31" fill="none" stroke="#e2453c" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="24" r="9" fill="#f4f8fd" stroke="#b9cde3" stroke-width="1"/><circle cx="24" cy="24" r="6.2" fill="#23242c"/><circle cx="24" cy="24" r="4.2" fill="#2f3038" stroke="#e2453c" stroke-width="1.2"/><path d="M33 22.5 L43 24 L33 25.5 Z" fill="#ff8a2a" stroke="${dark}" stroke-width=".6"/></svg>`;
  }
  if (kind === 'bigpinata' && known) {
    // « La Grande Piñata » (iteration 102): a star piñata seen from above, its rope knot in the middle
    const cones = ['#2ec4b6', '#ffd23f', '#8e6cef', '#ff8a3d', '#7bd389', '#4cc9f0'];
    const pts = cones.map((col, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
      const tip = [24 + ca * 21, 24 + sa * 21], l = [24 + Math.cos(a - 0.42) * 9, 24 + Math.sin(a - 0.42) * 9], r = [24 + Math.cos(a + 0.42) * 9, 24 + Math.sin(a + 0.42) * 9];
      return `<path d="M${l[0].toFixed(1)} ${l[1].toFixed(1)} L${tip[0].toFixed(1)} ${tip[1].toFixed(1)} L${r[0].toFixed(1)} ${r[1].toFixed(1)} Z" fill="${col}" stroke="${dark}" stroke-width="1.1"/><circle cx="${tip[0].toFixed(1)}" cy="${tip[1].toFixed(1)}" r="2.1" fill="#f2c14e"/>`;
    }).join('');
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${ring}${pts}<circle cx="24" cy="24" r="10" fill="${c}" stroke="${dark}" stroke-width="1.4"/><path d="M16 21 h16 M15 25 h18 M16 29 h16" stroke="#fff" stroke-width="1.2" opacity=".55"/><circle cx="24" cy="24" r="2.2" fill="#e8d6a2" stroke="${dark}" stroke-width=".8"/></svg>`;
  }
  const extra = !known ? '<text x="24" y="29" text-anchor="middle" font-size="15" font-weight="900" fill="#c9b391">?</text>'
    : kind === 'rampart' ? '<path d="M37 13 q6 11 0 22" fill="none" stroke="#e8b04a" stroke-width="3" stroke-linecap="round"/>'
    : kind === 'magnet' ? '<path d="M36 17 v-4 h4 v4 m0 14 v4 h-4 v-4" fill="none" stroke="#d8392f" stroke-width="2.4"/>'
    : kind === 'hopper' ? '<path d="M14 9 l-7 -5 l-4 7 M14 39 l-7 5 l-4 -7" fill="none" stroke="#2a1d12" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="29" cy="20" r="2.6" fill="#fff"/><circle cx="29" cy="28" r="2.6" fill="#fff"/>'
    : kind === 'train' ? '<rect x="10" y="17" width="18" height="14" rx="3" fill="#2a1d12" opacity=".35"/><circle cx="31" cy="24" r="3.4" fill="#2a1d12"/><path d="M40 14 l5 10 l-5 10" fill="none" stroke="#f2c14e" stroke-width="2.6" stroke-linejoin="round"/>'
    : kind === 'wagon' ? '<rect x="7" y="22" width="4" height="4" fill="#2a1d12"/><rect x="37" y="22" width="4" height="4" fill="#2a1d12"/>'
    : kind === 'mechanic' ? '<path d="M14 24 H34" stroke="#dfe5ea" stroke-width="4" stroke-linecap="round"/><path d="M36 19.5 a5 5 0 1 0 0 9" fill="none" stroke="#dfe5ea" stroke-width="3.4"/><rect x="5" y="19" width="7" height="10" rx="1.5" fill="#d8392f" stroke="#2a1d12" stroke-width="1"/>'
    : kind === 'spectre' ? '<path d="M15 31 V20 a9 9 0 0 1 18 0 V31 l-3 -2.5 l-3 2.5 l-3 -2.5 l-3 2.5 l-3 -2.5 Z" fill="#f4fffb" stroke="#2a1d12" stroke-width="1.1" opacity=".92"/><ellipse cx="21" cy="21" rx="1.6" ry="2.4" fill="#1d2b28"/><ellipse cx="27" cy="21" rx="1.6" ry="2.4" fill="#1d2b28"/><circle cx="24" cy="26.5" r="1.4" fill="#1d2b28"/>'
    : kind === 'plow' ? '<path d="M38 9 Q44 24 38 39" fill="none" stroke="#22211f" stroke-width="5" stroke-linecap="round"/><path d="M38 9 Q44 24 38 39" fill="none" stroke="#f2b705" stroke-width="5" stroke-dasharray="3 3"/><rect x="11" y="16" width="14" height="16" rx="2.5" fill="#2a1d12" opacity=".4"/><circle cx="18" cy="24" r="3.2" fill="#ff7a1a" stroke="#2a1d12" stroke-width="1"/>'
    : kind === 'trawler' ? '<g stroke="#e8d6a2" stroke-width="1" fill="none"><path d="M10 18 L5 15 M10 30 L5 33"/><path d="M5 15 L1 20 L1 28 L5 33 Z" fill="#e8d6a2" fill-opacity=".25"/><path d="M1 22 L5 18 M1 26 L5 22 M1 30 L5 26 M3 17 V31"/></g><circle cx="5" cy="15" r="1.6" fill="#ff6a2e"/><circle cx="5" cy="33" r="1.6" fill="#ff6a2e"/><rect x="11" y="17" width="10" height="14" rx="1.5" fill="#f4efe2" stroke="#2a1d12" stroke-width="1"/><rect x="18.5" y="19" width="1.8" height="10" fill="#2a1d12" opacity=".7"/><circle cx="15" cy="24" r="3" fill="#d33a2c" stroke="#2a1d12" stroke-width=".9"/><circle cx="15" cy="24" r="1.3" fill="#2a1d12"/>'
    : kind === 'windmill' ? '<g transform="rotate(20 24 24)"><path d="M24 24 V2" stroke="#6e4628" stroke-width="1.8"/><rect x="25" y="3" width="5.5" height="16" fill="#f2e6c6" stroke="#6e4628" stroke-width="1"/><rect x="25" y="7" width="5.5" height="4" fill="#d2483c"/><rect x="25" y="15" width="5.5" height="4" fill="#d2483c"/></g><g transform="rotate(110 24 24)"><path d="M24 24 V2" stroke="#6e4628" stroke-width="1.8"/><rect x="25" y="3" width="5.5" height="16" fill="#f2e6c6" stroke="#6e4628" stroke-width="1"/><rect x="25" y="7" width="5.5" height="4" fill="#d2483c"/><rect x="25" y="15" width="5.5" height="4" fill="#d2483c"/></g><g transform="rotate(200 24 24)"><path d="M24 24 V2" stroke="#6e4628" stroke-width="1.8"/><rect x="25" y="3" width="5.5" height="16" fill="#f2e6c6" stroke="#6e4628" stroke-width="1"/><rect x="25" y="7" width="5.5" height="4" fill="#d2483c"/><rect x="25" y="15" width="5.5" height="4" fill="#d2483c"/></g><g transform="rotate(290 24 24)"><path d="M24 24 V2" stroke="#6e4628" stroke-width="1.8"/><rect x="25" y="3" width="5.5" height="16" fill="#f2e6c6" stroke="#6e4628" stroke-width="1"/><rect x="25" y="7" width="5.5" height="4" fill="#d2483c"/><rect x="25" y="15" width="5.5" height="4" fill="#d2483c"/></g><circle cx="24" cy="24" r="7" fill="#b8473a" stroke="#2a1d12" stroke-width="1.2"/><circle cx="24" cy="24" r="2" fill="#7a5232"/>'
    : kind === 'magus' ? '<path d="M5 14 Q2 24 5 34 L13 30 V18 Z" fill="#2c1d4a" opacity=".85"/><rect x="17" y="12" width="14" height="14" rx="1.5" fill="#1e1a26"/><rect x="14" y="25" width="20" height="3" rx="1.5" fill="#1e1a26"/><rect x="17" y="21.5" width="14" height="2.6" fill="#f2c14e"/><path d="M34 11 L43 4" stroke="#1e1a26" stroke-width="2.2" stroke-linecap="round"/><path d="M43 1.5 l1.2 2.6 l2.8 .3 l-2.1 1.9 l.6 2.8 l-2.5 -1.4 l-2.5 1.4 l.6 -2.8 l-2.1 -1.9 l2.8 -.3 Z" fill="#ffd34d"/>'
    : kind === 'pinata' ? '<g stroke-width="2.2" stroke-linecap="round"><path d="M6 10 V14 M10 10 V14 M14 10 V14 M18 10 V14 M22 10 V14 M26 10 V14 M30 10 V14 M34 10 V14 M38 10 V14 M6 34 V38 M10 34 V38 M14 34 V38 M18 34 V38 M22 34 V38 M26 34 V38 M30 34 V38 M34 34 V38 M38 34 V38" stroke="#2ec4b6"/><path d="M8 7 V11 M12 7 V11 M16 7 V11 M20 7 V11 M24 7 V11 M28 7 V11 M32 7 V11 M36 7 V11 M8 37 V41 M12 37 V41 M16 37 V41 M20 37 V41 M24 37 V41 M28 37 V41 M32 37 V41 M36 37 V41" stroke="#ffd23f"/></g><path d="M17 17 L31 24 L17 31 Z" fill="#8e6cef" stroke="#2a1d12" stroke-width="1"/><path d="M21 19 V29 M26 21.5 V26.5" stroke="#ffd23f" stroke-width="1.6"/><circle cx="32" cy="24" r="2.4" fill="#ffd23f"/><circle cx="43" cy="14" r="2" fill="#2ec4b6"/><circle cx="45" cy="33" r="2" fill="#ffd23f"/><circle cx="41" cy="40" r="1.6" fill="#8e6cef"/>'
    : kind === 'turtle' ? '<g fill="#9cbf6a" stroke="#2a1d12" stroke-width=".8"><ellipse cx="11" cy="11" rx="3.4" ry="2.6"/><ellipse cx="33" cy="11" rx="3.4" ry="2.6"/><ellipse cx="11" cy="37" rx="3.4" ry="2.6"/><ellipse cx="33" cy="37" rx="3.4" ry="2.6"/><ellipse cx="41" cy="24" rx="5.5" ry="4.2"/></g><circle cx="43.5" cy="22.3" r=".9" fill="#141414"/><circle cx="43.5" cy="25.7" r=".9" fill="#141414"/><ellipse cx="22" cy="24" rx="15" ry="12.5" fill="#4a3520" stroke="#2a1d12" stroke-width="1"/><path d="M22 14 L27 19 L27 29 L22 34 L17 29 L17 19 Z" fill="#6b4c2c" stroke="#c9a45c" stroke-width="1"/><path d="M17 19 L10 16 M27 19 L34 16 M17 29 L10 32 M27 29 L34 32 M22 14 V11.5 M22 34 V36.5" stroke="#c9a45c" stroke-width="1"/>'
    : kind === 'juggler' ? '<path d="M12 15 L18 24 L12 33 L6 24 Z" fill="#d8343c"/><path d="M24 15 L30 24 L24 33 L18 24 Z" fill="#f2b632"/><path d="M36 15 L42 24 L36 33 L30 24 Z" fill="#2f6fd6"/><circle cx="22" cy="24" r="7.5" fill="#fbf6ea" stroke="#2a1d12" stroke-width=".8"/><path d="M22 24 H45" stroke="#2a1d12" stroke-width="2.4" stroke-linecap="round"/><circle cx="22" cy="24" r="13" fill="none" stroke="#2a1d12" stroke-width=".7" stroke-dasharray="2 2.5" opacity=".6"/><circle cx="22" cy="11" r="3.4" fill="#d8343c" stroke="#2a1d12" stroke-width=".7"/><circle cx="33.3" cy="30.5" r="3.4" fill="#f2b632" stroke="#2a1d12" stroke-width=".7"/><circle cx="10.7" cy="30.5" r="3.4" fill="#2f6fd6" stroke="#2a1d12" stroke-width=".7"/>'
    : kind === 'prism' ? '<path d="M30 24 L47 15 M30 24 L47 24 M30 24 L47 33" stroke-width="2.6" stroke-linecap="round" fill="none" stroke="#ff4d6d"/><path d="M30 24 L47 24" stroke="#ffd23f" stroke-width="2.6" stroke-linecap="round"/><path d="M30 24 L47 33" stroke="#3fa2ff" stroke-width="2.6" stroke-linecap="round"/><path d="M11 15 h26 M11 33 h26" stroke="#ff4d6d" stroke-width="1.6"/><path d="M11 16.6 h26 M11 31.4 h26" stroke="#3fa2ff" stroke-width="1.4"/><path d="M24 17 L31 29 H17 Z" fill="#e9fbff" stroke="#2a1d12" stroke-width="1" stroke-linejoin="round"/><path d="M24 17 L26 29" stroke="#9fd8e8" stroke-width=".8"/>'
    : kind === 'folder' ? '<g stroke="#2a1d12" stroke-width=".7"><rect x="5" y="15" width="12" height="18" rx="1" fill="#7ed957" transform="rotate(-8 11 24)"/><rect x="5" y="15" width="12" height="18" rx="1" fill="#3fb6e8" transform="rotate(5 11 24)"/><rect x="5" y="15" width="12" height="18" rx="1" fill="#ffd23f"/></g><path d="M18 24 L44 24" stroke="#8a5a2e" stroke-width="2.4" stroke-linecap="round"/><path d="M44 24 L20 13 L25 24 L20 35 Z" fill="#ff9a3c" stroke="#2a1d12" stroke-width=".9" stroke-linejoin="round"/><path d="M44 24 L25 24" stroke="#c8281e" stroke-width="1.1"/><path d="M20 13 L22.5 18.5 M20 35 L22.5 29.5" stroke="#c8281e" stroke-width="1.6"/>'
    : kind === 'photographer' ? '<path d="M27 15 L46 7 V41 L27 33 Z" fill="#fff3b8" opacity=".55"/><g stroke="#1d1b1f" stroke-width=".8"><rect x="9" y="15" width="11" height="18" rx="1.5" fill="#1d1b1f"/><rect x="20" y="17" width="3" height="14" fill="#a8322c"/><rect x="23" y="18" width="3" height="12" fill="#6e1f1b"/><rect x="26" y="16" width="3" height="16" fill="#1d1b1f"/><circle cx="31" cy="24" r="3.6" fill="#d6a540"/><circle cx="31" cy="24" r="2" fill="#223344"/></g><path d="M12 15 V9" stroke="#1d1b1f" stroke-width="1.4"/><path d="M6 4 Q12 12 18 4 Z" fill="#d9dde3" stroke="#6a6e74" stroke-width=".8"/><circle cx="12" cy="7" r="1.8" fill="#fffbe0"/>'
    : kind === 'parrot' ? '<g stroke="#2a1d12" stroke-width=".8"><path d="M9 33 H23" stroke="#8a5a2e" stroke-width="2.4" stroke-linecap="round"/><path d="M12 31 L5 40 L9 41 L14 32 Z" fill="#2a6fe0"/><ellipse cx="16" cy="24" rx="6.5" ry="8.5" fill="#e2332b"/><path d="M12 21 Q9 28 14 32 L18 30 Z" fill="#2a6fe0"/><path d="M12.5 21 Q11 25 13.5 27 L16 25 Z" fill="#ffcf2e"/><circle cx="20" cy="14" r="5" fill="#e2332b"/><path d="M24 12 Q29 14 25 19 L23.5 16 Z" fill="#f3ead6"/><ellipse cx="20.5" cy="13.5" rx="2.2" ry="1.6" fill="#fbf7ee" stroke-width=".4"/><circle cx="21" cy="13.4" r=".8" fill="#141414" stroke="none"/></g><g fill="none" stroke="#ffcf2e" stroke-width="1.6" stroke-dasharray="2.5 2"><path d="M29 22 H44"/><path d="M29 28 H44"/></g>'
    : kind === 'glazier' ? '<g fill="#d9b98a" stroke="#6e4628" stroke-width=".8"><rect x="5" y="13" width="14" height="22" rx="1"/></g><g fill="#cfeaf6" stroke="#6e4628" stroke-width=".6"><rect x="7" y="15" width="3" height="18"/><rect x="11" y="15" width="3" height="18"/><rect x="15" y="15" width="2.5" height="18"/></g><path d="M27 36 L41 12" stroke="#9fd8f0" stroke-width="3" stroke-linecap="round"/><path d="M28 33 L38 16" stroke="#ffffff" stroke-width="1" opacity=".8"/>'
    : kind === 'blower' ? '<g fill="#b8402e" stroke="#2a1d12" stroke-width=".8"><rect x="6" y="15" width="4" height="18" rx="1"/><rect x="11" y="14" width="4" height="20" rx="1"/><rect x="16" y="15" width="4" height="18" rx="1"/></g><path d="M24 21 L36 15 V33 L24 27 Z" fill="#d9a93a" stroke="#2a1d12" stroke-width=".8"/><path d="M39 17 Q43 24 39 31 M42 14 Q47 24 42 34" fill="none" stroke="#eaf6ff" stroke-width="1.6" stroke-linecap="round"/>'
    : kind === 'bugler' ? '<rect x="13" y="15" width="14" height="18" rx="2" fill="#d8323c" stroke="#2a1d12" stroke-width="1"/><rect x="13" y="27" width="14" height="3" fill="#e8b830"/><ellipse cx="20" cy="12" rx="4" ry="5" fill="#f6f3ea" stroke="#2a1d12" stroke-width=".7"/><path d="M27 36 H40" stroke="#e8b830" stroke-width="2.2"/><path d="M38 31 L46 28 V44 L38 41 Z" fill="#e8b830" stroke="#8a6a10" stroke-width=".8"/><circle cx="31" cy="39" r="3" fill="none" stroke="#e8b830" stroke-width="1.6"/><text x="40" y="14" font-size="11" fill="#e8b830" font-family="serif">\u266B</text>'
    : kind === 'jester' ? '<path d="M14 16 L24 24 L14 32 M18 13 L24 24 L18 35" fill="none" stroke="#ffd23f" stroke-width="1.6"/><path d="M22 24 L8 8 L18 21 Z" fill="#e8413c" stroke="#2a1d12" stroke-width=".8"/><path d="M22 24 L8 40 L18 27 Z" fill="#ffd23f" stroke="#2a1d12" stroke-width=".8"/><circle cx="8" cy="8" r="2.6" fill="#ffd23f" stroke="#2a1d12" stroke-width=".6"/><circle cx="8" cy="40" r="2.6" fill="#e8413c" stroke="#2a1d12" stroke-width=".6"/><rect x="36" y="38" width="9" height="9" fill="#c8975a" stroke="#6e4628" stroke-width="1"/><path d="M40.5 38 V34 M38.5 34 Q40.5 30 42.5 34" stroke="#e8413c" stroke-width="1.4" fill="none"/>'
    : kind === 'bonhomme' ? '<circle cx="24" cy="24" r="9.5" fill="none" stroke="#2e9e6a" stroke-width="3.2"/><path d="M15 29 L6 36" stroke="#2e9e6a" stroke-width="3" stroke-linecap="round"/><path d="M31 22 L42 24 L31 26 Z" fill="#ff8a2a"/><circle cx="22" cy="24" r="4.2" fill="#23242c"/>'
    : kind === 'hedgehog' ? '<g stroke="#5a3f2c" stroke-width="2.4" stroke-linecap="round"><path d="M12 9 L6 3 M18 7 L16 0 M24 7 L26 0 M10 15 L2 11 M9 22 L1 21 M9 28 L1 29 M10 34 L2 38 M12 40 L6 46 M18 41 L16 48 M24 41 L26 48"/></g><g fill="#f4e6c8"><circle cx="6" cy="3" r="1.2"/><circle cx="16" cy="0.8" r="1.2"/><circle cx="26" cy="0.8" r="1.2"/><circle cx="2" cy="11" r="1.2"/><circle cx="1.2" cy="21" r="1.2"/><circle cx="1.2" cy="29" r="1.2"/><circle cx="2" cy="38" r="1.2"/><circle cx="6" cy="46" r="1.2"/><circle cx="16" cy="47.2" r="1.2"/><circle cx="26" cy="47.2" r="1.2"/></g><circle cx="41" cy="24" r="2.6" fill="#1e1612"/><circle cx="27" cy="20.5" r="1.4" fill="#1e1612"/><circle cx="27" cy="27.5" r="1.4" fill="#1e1612"/>'
    : kind === 'skater' ? '<path d="M3 12 H40 Q45 12 44 8 M3 36 H40 Q45 36 44 40" fill="none" stroke="#dfe6ee" stroke-width="1.8" stroke-linecap="round"/><path d="M14 22 L2 17 L3 21 L14 24 Z M14 26 L3 31 L2 27 L14 24 Z" fill="#fbeedb" stroke="#c2185b" stroke-width=".8"/><circle cx="22" cy="24" r="5" fill="#fbeedb" stroke="#c2185b" stroke-width="1.4"/><circle cx="22" cy="24" r="2" fill="#c2185b"/>'
    : kind === 'scarab' ? '<path d="M11 14 Q21 13 23 23.4 L11 23.4 Z M11 34 Q21 35 23 24.6 L11 24.6 Z" fill="#3b2a4a" stroke="#2a1d12" stroke-width="1"/><path d="M13 16.5 Q18 16.5 20 21 M13 31.5 Q18 31.5 20 27" stroke="#8d7aa6" stroke-width="1" fill="none" opacity=".8"/><path d="M38 15 Q47 15 46 22 M38 33 Q47 33 46 26" stroke="#2a1d12" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M27 20 L33 10 M27 28 L33 38" stroke="#2a1d12" stroke-width="1.2"/><circle cx="33" cy="10" r="1.7" fill="#2a1d12"/><circle cx="33" cy="38" r="1.7" fill="#2a1d12"/>'
    : kind === 'kangaroo' ? '<path d="M14 20 L4 11 L9 22 Z M14 28 L4 37 L9 26 Z" fill="' + c + '" stroke="#2a1d12" stroke-width="1"/><path d="M12 20 L7 15 M12 28 L7 33" stroke="#f2d9b8" stroke-width="1.6" stroke-linecap="round"/><path d="M7 24 Q-1 24 1 33" fill="none" stroke="#2a1d12" stroke-width="3.2" stroke-linecap="round"/><path d="M34 31 Q41 34 44 29 Q41 38 34 36 Z" fill="#c98a4b" stroke="#7a4a22" stroke-width="1"/><circle cx="44" cy="29" r="1.4" fill="#ffb43d"/>'
    : kind === 'spinner' ? '<path d="M12 10 V38 M19 9 V39 M33 10 V38" stroke="#f2c14e" stroke-width="2.6" opacity=".9"/><circle cx="23" cy="24" r="10" fill="none" stroke="#d8a640" stroke-width="2.4"/><circle cx="23" cy="24" r="7.2" fill="#e0b07a"/><circle cx="23" cy="24" r="5" fill="#3d7bff"/><circle cx="23" cy="24" r="2" fill="#ffc93a"/><circle cx="42" cy="12" r="3" fill="#ff7eb6" stroke="#2a1d12" stroke-width=".8"/><circle cx="44" cy="24" r="3" fill="#ffc93a" stroke="#2a1d12" stroke-width=".8"/><circle cx="42" cy="36" r="3" fill="#3fbf6a" stroke="#2a1d12" stroke-width=".8"/>'
    : kind === 'launcher' ? '<path d="M14 12 V36 M30 12 V36" stroke="#fff3f8" stroke-width="3" opacity=".9"/><circle cx="22" cy="24" r="8.5" fill="none" stroke="#d8a640" stroke-width="2.2"/><circle cx="22" cy="24" r="6" fill="#e0b07a"/><circle cx="22" cy="24" r="4.2" fill="#ff7eb6"/><circle cx="22" cy="24" r="1.6" fill="#ffc93a"/><path d="M22 32 V42" stroke="#fbf3e0" stroke-width="1"/><rect x="16" y="41" width="12" height="3.4" rx="1.5" fill="#e2453c" stroke="#2a1d12" stroke-width=".8"/>'
    : kind === 'gardener' ? '<circle cx="9" cy="24" r="6.5" fill="#c4643c" stroke="#2a1d12" stroke-width="1"/><circle cx="9" cy="24" r="4.4" fill="#3a7d3c"/><circle cx="7.5" cy="22.5" r="1.6" fill="#5aa04f"/><path d="M33 22 L46 15 M33 26 L46 33" stroke="#d5dde2" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="24" r="1.8" fill="#2a1d12"/>'
    : kind === 'beaver' ? '<ellipse cx="6" cy="24" rx="5.5" ry="8" fill="#3b2a20" stroke="#2a1d12" stroke-width="1"/><path d="M2.5 19 l7 10 M2.5 29 l7 -10 M1.5 24 h9" stroke="#6a5240" stroke-width=".9"/><rect x="38.5" y="27" width="3.2" height="6" rx="1" fill="#f0a23a" stroke="#2a1d12" stroke-width=".8"/><rect x="42" y="27" width="3.2" height="6" rx="1" fill="#f0a23a" stroke="#2a1d12" stroke-width=".8"/><circle cx="20" cy="14" r="3" fill="' + c + '" stroke="#2a1d12" stroke-width=".9"/><circle cx="20" cy="34" r="3" fill="' + c + '" stroke="#2a1d12" stroke-width=".9"/>'
    : kind === 'yoyo' ? '<path d="M38 24 Q41 29 41 33" stroke="#fbf3e0" stroke-width="1.1" fill="none"/><circle cx="41" cy="37" r="6.5" fill="#e2453c" stroke="#2a1d12" stroke-width="1"/><path d="M34.5 37 H47.5" stroke="#8e1f18" stroke-width="1.4"/><circle cx="41" cy="37" r="1.8" fill="#fbf3e0"/>'
    : kind === 'bowler' ? '<circle cx="36" cy="33" r="9" fill="#5a3a22" stroke="#2a1d12" stroke-width="1"/><circle cx="33" cy="29.5" r="1.4" fill="#1d130b"/><circle cx="37.5" cy="28.5" r="1.4" fill="#1d130b"/><circle cx="35.5" cy="32.5" r="1.4" fill="#1d130b"/><path d="M13 30 C9 24 11 17 13.5 14 C12 11 12.5 7 15 6 C17.5 7 18 11 16.5 14 C19 17 21 24 17 30 Z" fill="#fbf7ee" stroke="#2a1d12" stroke-width="1"/><path d="M13.6 12 h2.8 M13.2 14.6 h3.6" stroke="#c8283c" stroke-width="1.4"/>'
    : kind === 'fisher' ? '<path d="M15 30 L43 6" stroke="#7a5230" stroke-width="2" stroke-linecap="round"/><path d="M43 6 Q45 16 42 22" stroke="#f4f0e6" stroke-width=".9" fill="none"/><circle cx="42" cy="24" r="2.8" fill="#ff6a2e" stroke="#2a1d12" stroke-width=".7"/><path d="M39.3 24 a2.7 2.7 0 0 1 5.4 0 Z" fill="#f6f2ea"/><ellipse cx="22" cy="24" rx="8.5" ry="8" fill="#f2c230" stroke="#2a1d12" stroke-width="1"/><circle cx="22" cy="24" r="4.6" fill="#f2c230" stroke="#c99a1a" stroke-width="1"/><g stroke="#e8d6a2" stroke-width=".9" fill="none" opacity=".9"><path d="M3 34 L13 44 M3 40 L9 46 M3 34 L3 46 M7 34 L7 46 M11 36 L11 46 M3 38 L13 38 M3 42 L13 42"/></g>'
    : kind === 'artificer' ? '<g transform="rotate(-25 10 24)"><rect x="3" y="15" width="4" height="13" rx="1" fill="#e03a2e" stroke="#2a1d12" stroke-width=".8"/><path d="M3 15 L5 11 L7 15 Z" fill="#f6efe0"/><rect x="8" y="16" width="4" height="13" rx="1" fill="#ffc93a" stroke="#2a1d12" stroke-width=".8"/><path d="M8 16 L10 12 L12 16 Z" fill="#f6efe0"/></g><g transform="rotate(30 38 12)"><rect x="35" y="8" width="6" height="12" rx="1.2" fill="#e03a2e" stroke="#2a1d12" stroke-width=".9"/><rect x="35" y="11" width="6" height="1.8" fill="#ffc93a"/><rect x="35" y="16" width="6" height="1.8" fill="#ffc93a"/><path d="M38 8 Q39 5 41 4" stroke="#4a3a2a" stroke-width="1" fill="none"/></g><circle cx="41.5" cy="3.5" r="2.2" fill="#ffd34d"/><circle cx="24" cy="24" r="7.5" fill="none" stroke="#f2c14e" stroke-width="1.6"/>'
    : kind === 'scrap' ? '<path d="M14 14 L6 8" stroke="#4a4f57" stroke-width="2.6" stroke-linecap="round"/><path d="M6 8 V15" stroke="#2a1d12" stroke-width="1"/><rect x="1.5" y="15" width="9" height="3.6" rx="1" fill="#4a4f57" stroke="#c8322e" stroke-width="1.2"/><g transform="translate(6 21.5)"><ellipse rx="3.6" ry="1.8" fill="#f4c542" stroke="#2a1d12" stroke-width=".8"/><circle cy="1.6" r="0.9" fill="#ff3b2f"/></g><circle cx="38" cy="34" r="4" fill="none" stroke="#24252a" stroke-width="2.6"/>'
    : kind === 'miller' ? '<ellipse cx="12" cy="24" rx="6" ry="7" fill="#cfae74" stroke="#2a1d12" stroke-width="1"/><path d="M10 16.5 h4" stroke="#8a6436" stroke-width="2"/><path d="M18 21 a7 6 0 0 1 14 0 Z" fill="#fffdf6" stroke="#2a1d12" stroke-width="1"/><circle cx="40" cy="12" r="4" fill="#fffdf6" opacity=".9"/><circle cx="44" cy="16" r="3.2" fill="#fffdf6" opacity=".9"/><circle cx="37" cy="16.5" r="3" fill="#fffdf6" opacity=".9"/>'
    : kind === 'conjurer' ? '<rect x="18" y="15" width="12" height="11" rx="1.5" fill="#1e1a26"/><rect x="15" y="25" width="18" height="3" rx="1.5" fill="#1e1a26"/><rect x="18" y="22" width="12" height="2.4" fill="#c9a7f2"/><path d="M33 12 L41 6" stroke="#1e1a26" stroke-width="2"/><path d="M42 2.5 l1.2 2.6 l2.8 .3 l-2.1 1.9 l.6 2.8 l-2.5 -1.4 l-2.5 1.4 l.6 -2.8 l-2.1 -1.9 l2.8 -.3 Z" fill="#ffd34d"/>'
    : kind === 'watcher' ? '<path d="M24 24 L46 15 L46 33 Z" fill="#ffd648" opacity=".55"/><circle cx="24" cy="24" r="4" fill="#ffe680" stroke="#2a1d12" stroke-width="1.2"/>'
    : kind === 'steel' ? '<rect x="12" y="13" width="24" height="22" rx="4" fill="none" stroke="#dfe6ee" stroke-width="1.6" stroke-dasharray="3 2"/>'
    : '';
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${ring}
    <rect x="9" y="9" width="30" height="5" rx="2.5" fill="${dark}"/><rect x="9" y="34" width="30" height="5" rx="2.5" fill="${dark}"/>
    <rect x="10" y="12" width="28" height="24" rx="5" fill="${c}" stroke="${dark}" stroke-width="1.4"${s.invisible && known ? ' opacity=".55" stroke-dasharray="3 2"' : ''}/>
    ${known ? barrel : ''}<circle cx="24" cy="24" r="${known ? 7.5 : 8}" fill="${c}" stroke="${dark}" stroke-width="1.4" style="filter:brightness(1.12)"/>${extra}</svg>`;
}
const pips = (n: number, of = 5) => `<span class="pips" aria-label="${n} sur ${of}">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(Math.max(0, of - n))}</span>`;
/** The sheet of an enemy: what its colour says, in a few pips and labels. */
function enemySheet(kind: string) {
  const s = specOf(kind);
  const speed = kind === 'train' || kind === 'wagon' || kind === 'bigpinata' ? 3 : s.speed <= 0 ? 0 : Math.max(1, Math.min(5, Math.round((s.speed / 3.3) * 5))); // the Tortillard's rails drive it (iteration 49)
  const rate = Math.max(1, Math.min(5, Math.round(5 - (s.fireCd - 0.65) / 0.6)));
  const tags: string[] = [];
  if (kind === 'train' || kind === 'bigpinata') tags.push('Pas de canon');
  else if (s.maxBullets === 0 && kind !== 'folder') tags.push('Tirs en cloche'); // (« Le Plieur », iteration 122, throws planes, not lobs)
  else tags.push(`${s.maxBullets} obus à la fois`, s.rocket ? `Fusées${s.bounces ? ` · ${s.bounces} rebond${s.bounces > 1 ? 's' : ''}` : ' sans rebond'}` : `${s.bounces} rebond${s.bounces > 1 ? 's' : ''}`);
  if (s.mines) tags.push(`${s.mines} mine${s.mines > 1 ? 's' : ''}`);
  if (isBossKind(kind)) tags.push(`Boss : ${s.hp ?? 1} coups`);
  else if ((s.hp ?? 1) > 1) tags.push(`Blindé : ${s.hp} coups`);
  if (s.invisible) tags.push('Invisible');
  if (kind === 'hopper') tags.push('Saute les murs');
  if (kind === 'watcher') tags.push('Phare tournant');
  if (kind === 'mechanic') tags.push('Répare les épaves', 'Une fois par tank');
  if (kind === 'spectre') tags.push('Obus fantômes', 'Traverse les murs');
  if (kind === 'conjurer') tags.push('Deux mirages', 'Obus d’étoiles');
  if (kind === 'miller') tags.push('Sacs de farine', 'Cache ses amis');
  if (kind === 'scrap') tags.push('Électroaimant', 'Vole tes mines');
  if (kind === 'fisher') tags.push('Filets lents', 'Te fige sur place');
  if (kind === 'bowler') tags.push('Boule de bowling', 'Renverse tout');
  if (kind === 'gardener') tags.push('Plante des haies', 'Taille les cachettes', 'Immobile en taillant');
  if (kind === 'pinata') tags.push('Trois coups', 'Gerbes de bonbons', 'Lâche une caisse');
  if (kind === 'turtle') tags.push('Se cache dans sa carapace', 'Renvoie tes obus', 'Tire quand elle ressort');
  if (kind === 'juggler') tags.push('Trois balles en l’air', 'Arrêtent tes obus', 'Ne t’approche pas');
  if (kind === 'prism') tags.push('Se divise au ricochet', 'Trois éclats en éventail', 'Tirs en bande');
  if (kind === 'folder') tags.push('Avions qui te suivent', 'Contournent les coins', 'Se froissent sur les murs');
  if (kind === 'photographer') tags.push('Flash qui éblouit', 'Un cône au sol', 'Les murs font de l’ombre');
  if (kind === 'parrot') tags.push('Répète tes tirs', 'Même direction', 'Prends-le de côté');
  if (kind === 'glazier') tags.push('Plante des vitres', 'Tire à angle droit', 'Ses vitres cassent avec lui');
  if (kind === 'blower') tags.push('Rafale qui repousse', 'Renvoie les obus de face', 'Fait glisser les mines');
  if (kind === 'bugler') tags.push('Sonne la charge', 'Toute la table accélère', 'À faire taire en premier');
  if (kind === 'jester') tags.push('Fausses caisses', 'Elles éclatent au contact', 'Ne scintillent pas');
  if (kind === 'bonhomme') tags.push('Déguisé en bonhomme de neige', 'Embuscade', 'Il respire');
  if (kind === 'hedgehog') tags.push('Roulé en boule', 'Renvoie les obus', 'T’étourdit');
  if (kind === 'skater') tags.push('Glisse partout', 'Pirouette en étoile', 'Immobile en tournant');
  if (kind === 'scarab') tags.push('S’enfouit sous la table', 'Ressort derrière toi', 'Intouchable sous le sable');
  if (kind === 'kangaroo') tags.push('Boomerangs en courbe', 'Contourne les murs', 'Ils reviennent');
  if (kind === 'launcher') tags.push('Lance des toupies', 'Immobile en tirant la ficelle');
  if (kind === 'beaver') tags.push('Ronge le liège', 'Immobile en rongeant');
  if (kind === 'yoyo') tags.push('Yo-yo à ficelle', 'Aller et retour', 'Immobile au lancer');
  if (kind === 'artificer') tags.push('Pétards collants', 'Par-dessus les murs');
  if (kind === 'magus') tags.push('Trois mirages', 'Escamotage');
  if (kind === 'bigturtle') tags.push('Renvoie les obus de face', 'Vulnérable dans le dos', 'Pond des œufs-mines', 'Une explosion la retourne');
  if (kind === 'cuckoo') tags.push('Tic-tac', 'Coucou à 3, 6 et 9 heures', 'Douze obus à minuit', 'Chaque coup recule l’horloge');
  if (kind === 'sleigh') tags.push('Tournée à toute allure', 'Paquets piégés', 'Un vrai cadeau tous les trois coups');
  if (kind === 'bigsnowman') tags.push('Trois boules de neige', 'Éventails de boules', 'Une boule qui roule tous les trois coups');
  if (kind === 'bigpinata') tags.push('Se balance au bout d’une corde', 'Couronnes de bonbons', 'Une caisse tous les trois coups');
  if (kind === 'spinner') tags.push('Gerbes de toupies', 'Renvoie-lui ses toupies', 'Étourdi au retour');
  if (kind === 'plow') tags.push('Charge en ligne droite', 'Lame qui renvoie', 'Sonné contre un mur');
  if (kind === 'trawler') tags.push('Chalut traînant', 'Coup de filet', 'Corne de brume');
  if (kind === 'windmill') tags.push('Ailes qui renvoient', 'La moisson', 'Sacs de farine');
  if (kind === 'train') tags.push('Roule sur des rails', 'Chasse-pierres');
  if (kind === 'wagon') tags.push('Suit la locomotive');
  return `<dl><dt>Vitesse</dt><dd>${speed ? pips(speed) : '<em>immobile</em>'}</dd><dt>Cadence</dt><dd>${pips(rate)}</dd></dl><p class="tags">${tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</p>`;
}
const MODES: [string, string, string, string][] = [
  ['tank', 'Campagne coop', '1 à 4', 'Des missions faites main puis générées à l’infini, un boss toutes les 10 missions, des vies partagées. Chaque mission réussie rapporte jusqu’à trois étoiles : personne ne tombe, sous le chrono, sans gaspiller ses obus. Des coéquipiers pilotés par l’ordinateur complètent l’équipe. Un coéquipier tombe ? Reste près de son épave pour le relever (une fois par mission).'],
  ['calendar', 'Défi du jour', '1 à 4', `${DAILY_STAGES} missions, les mêmes pour tout le monde aujourd’hui, avec une consigne qui change chaque jour. Le chrono fait le classement.`],
  ['crown', 'Ronde des boss', '1 à 4', 'Les boss l’un après l’autre, puis deux à la fois. L’ordre change chaque lundi : le meilleur chrono de la semaine gagne.'],
  ['fort', 'Le siège', '1 à 4', `Un fort en bois au milieu de la table, et des vagues de tanks qui arrivent par les bords pour l’assiéger. Tu reviens près du fort quelques secondes après avoir sauté, mais s’il tombe, c’est fini. Chaque ennemi abattu lâche une planche : ${PLANKS_PER_TURRET} planches bâtissent une tourelle en bois qui tire toute seule. Un boss toutes les 5 vagues : combien en tiendrez-vous ?`],
  ['swords', 'Versus', '2 à 4', 'Chacun pour soi : le dernier tank debout marque un point, premier à 5 manches. Seul ? Ajoute des rivaux pilotés par l’ordinateur.'],
  ['flag', 'Drapeaux', '2 à 4', `Les Bleus contre les Rouges : prends le drapeau d’en face et rapporte-le chez toi. Première équipe à ${CTF_TARGET} manches.`],
  ['ball', 'Le ballon', '2 à 4', `Les Bleus contre les Rouges, un ballon de plage et deux buts : pousse-le à coups d’obus, de chenilles ou de mines. Première équipe à ${BALL_TARGET} buts.`],
  ['crate', 'La chasse aux caisses', '2 à 4', `Les caisses pleuvent, chacune vaut un point, et la caisse dorée en vaut ${HUNT_GOLD}. Premier à ${HUNT_TARGET} manches.`],
  ['lantern', 'Le cache-cache', '2 à 4', `De nuit, un tank compte jusqu’à ${HIDE_COUNT} pendant que les autres se cachent, puis il cherche à la lanterne. Pris dans sa lumière ? Trouvé : tu cherches avec lui. Les obus ne font que sonner, et éteignent une lanterne. Un point par tank trouvé, ${HIDE_SAFE} pour qui reste caché jusqu’au bout. Premier à ${HIDE_TARGET} points.`],
  ['chair', 'Les chaises musicales', '2 à 4', `Un orgue de barbarie joue : quand il s’arrête, des chaises surgissent, une de moins que de tanks. Roule sur l’une d’elles et restes-y ! Les obus ne font que sonner… et font tomber de sa chaise. Qui reste debout au bout de ${CHAIR_STOP} secondes est éliminé, et la musique repart avec une chaise de moins. Premier à ${CHAIR_TARGET} manches.`],
  ['petard', 'Le pétard', '2 à 4', `Un pétard allumé à refiler : fonce dans un tank ou touche-le d’un obus. Les obus ne font que sonner. Quand la mèche est consumée, son porteur saute ! Le dernier debout gagne, premier à ${PETARD_TARGET} manches.`],
  ['balloon', 'Les baudruches', '2 à 4', `Chaque tank porte ${BALLOON_START} ballons : un coup coupe une ficelle et le ballon s’envole au ras de la table. Attrape ceux qui flottent (les tiens comme ceux des autres), jusqu’à ${BALLOON_MAX}. Sans ballon, éliminé ! Au bout d’une minute, ils se dégonflent un à un. Premier à ${BALLOON_TARGET} manches.`],
  ['puzzle', 'Le puzzle', '2 à 4', `La table est un puzzle en bois : ses pièces se détachent une à une et tombent dans le noir, avec tout ce qu’il y a dessus. Une pièce qui tremble va tomber : quitte-la ! Le dernier tank debout gagne, premier à ${PUZZLE_TARGET} manches.`],
  ['race', 'Le rallye', '2 à 4', `Une course de ${RALLY_LAPS} tours entre quatre arches, obus et mines compris : passe-les dans l’ordre, ton arche de départ est ta ligne d’arrivée. Touché ? Tu repars de la dernière arche passée. Premier à ${RALLY_TARGET} manches.`],
  ['billard', 'Le billard', '2 à 4', `Un tapis vert à six poches et dix billes en triangle : tes obus les frappent comme une queue de billard, tes chenilles les poussent, tes mines les dispersent. Chaque bille empochée rapporte un point à qui l’a touchée en dernier, la noire en vaut ${BILLARD_BLACK}. Table vide ou temps écoulé : le plus gros score gagne. Premier à ${BILLARD_TARGET} manches.`],
  ['curling', 'Le curling', '2 à 4', `Un étang gelé, une cible peinte au milieu (la maison) et ${CURL_STONES} pierres à ta couleur : un obus les fait glisser d’environ cinq cases, puis elles s’arrêtent net. Toutes les ${CURL_TALLY} secondes, chaque pierre dans la maison rapporte ${CURL_RING_PTS.join(', ')} points selon l’anneau. Chasse les pierres des autres ! Premier à ${CURL_TARGET} manches.`],
  ['flipper', 'Le flipper', '2 à 4', `Une table de flipper couverte de champignons : chaque coup de champignon rapporte des points, de plus en plus le long d’un même tir, et le champignon d’or rapporte le jackpot. Au bout de ${FLIP_ROUND} secondes, le plus gros score gagne. Premier à ${FLIP_TARGET} manches.`],
  ['paint', 'La peinture', '2 à 4', `Peins la table à ta couleur : tes chenilles laissent une traînée, tes ricochets et tes mines éclaboussent, un tank touché éclate en flaque. Au bout de ${PAINT_ROUND} secondes, la plus grande surface gagne. Premier à ${PAINT_TARGET} manches.`],
  ['crown', 'La couronne', '2 à 4', `Une seule couronne au milieu de la table : mets-la et garde-la ${CROWN_HOLD} secondes. Touché ? Elle tombe de ta tête. Premier à ${CROWN_TARGET} manches.`],
  ['mask', 'La taupe', `${TAUPE_MIN_PLAYERS} ou 4`, 'Une campagne coop… avec un traître tiré au sort en secret. Après chaque mission, le conseil vote pour le démasquer.'],
  ['hammer', 'L’atelier', '1 à 4', 'Dessine ta mission case par case (murs, liège, tunnels, portails, ennemis, météo), puis jouez-la ensemble.'],
];
/** « Le Boomerang » (iteration 89): the cannons, told in the manual (six since « L’Obusier », iteration 95, seven since « Le Tromblon », iteration 103). */
const ARSENAL_LINES: Record<Weapon, string> = {
  canon: 'Le canon de série : cinq obus à la fois, qui ricochent une fois, et deux mines. Bon partout.',
  ricochet: 'Long et fin : trois obus seulement, mais chacun rebondit deux fois. Le roi des tirs par la bande.',
  fusee: 'Trois missiles presque deux fois plus rapides qu’un obus… qui éclatent au premier mur.',
  sapeur: 'Trois obus et cinq mines : de quoi piéger les couloirs et tenir une position.',
  boomerang: 'Deux boomerangs en bois : ils partent un peu sur le côté, passent pile sous ton viseur et reviennent vers toi. Ils ne te touchent jamais, et un boomerang rattrapé repart aussitôt.',
  obusier: 'Un gros tube levé vers le ciel : ses boulets volent en cloche par-dessus les murs et tombent là où pointe ta souris, dans un cercle à ta couleur. Deux boulets à la fois, une seule mine… et gare à ne pas rouler dessous !',
  tromblon: 'Un canon court évasé comme une trompette : chaque tir crache une gerbe de cinq billes de verre qui roulent vite, ralentissent et s’arrêtent à quelques cases. Redoutable de près, inutile de loin. Tes billes ne te touchent jamais, une seule gerbe à la fois, et un boss ne prend qu’un coup par gerbe.',
  avion: 'Un lance-avions et une pile de feuilles sur le dos du tank : chaque tir lance un avion en papier que l’on pilote en plein vol ! À la souris, il vole vers le pointeur (et tourne autour) ; à la manette ou au clavier, il suit ton canon. Il plane moins vite qu’un obus, passe au-dessus de ton propre tank et contourne les murs si tu le guides bien… mais un mur le froisse, et il se pose tout seul au bout de quelques secondes. Deux avions en vol à la fois.',
  bulles: 'Une large buse et un bac d’eau savonneuse : chaque tir souffle une grosse bulle qui flotte lentement, ondule et rebondit deux fois en douceur. Elle ne détruit pas : elle emprisonne ! Le tank pris flotte sans bouger ni tirer, et une deuxième bulle (ou n’importe quel obus) le fait éclater. Les bulles survolent les mines, un obus les crève, et sur un boss, trop lourd pour s’envoler, la bulle éclate et le touche comme un obus.',
  balle: 'Un lance-balles en caoutchouc et un filet de balles rayées sur le dos : chaque balle roule un peu, puis avance par bonds, « Boing ! », par-dessus les murs bas, le liège, les tanks et les mines. Elle ne touche que là où elle retombe et roule entre deux bonds : un pointillé à ta couleur montre où. Trois balles à la fois, deux rebonds sur les murs.',
};
const KEYS: [string, [string, string][]][] = [
  ['Clavier et souris', [
    ['<kbd>ZQSD</kbd> <kbd>WASD</kbd> <kbd>↑←↓→</kbd>', 'rouler'],
    ['Souris', 'viser : le réticule compte tes obus prêts (en haut), tes mines (en bas) et la recharge (l’anneau)'],
    ['<kbd>Clic</kbd> <kbd>E</kbd> <kbd>Maj</kbd> <kbd>Entrée</kbd>', 'tirer'],
    ['<kbd>Espace</kbd> clic droit', 'poser une mine'],
    ['<kbd>K</kbd> puis <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>', 'l’arbre des galons (campagne)'],
    ['<kbd>T</kbd>', '« Suis-moi ! » aux coéquipiers'],
    ['<kbd>1</kbd> à <kbd>6</kbd>', 'une bulle au-dessus de ton tank'],
    ['Clic droit maintenu', 'la roue des bulles : glisse vers une bulle et lâche (un clic droit bref pose toujours la mine)'],
    ['<kbd>M</kbd> · <kbd>F</kbd> · <kbd>Échap</kbd>', 'musique · ton avis · menu'],
  ]],
  ['Manette', [
    ['Stick gauche', 'rouler'],
    ['Stick droit', 'viser'],
    ['<kbd>RT</kbd> ou <kbd>X</kbd>', 'tirer'],
    ['<kbd>LT</kbd> ou <kbd>A</kbd>', 'poser une mine'],
    ['<kbd>Y</kbd> · croix', '« Suis-moi ! » · les bulles'],
    ['Dans les menus', 'croix ou stick pour choisir, A pour valider, B pour revenir, LB et RB pour les onglets'],
  ]],
  ['Écran tactile', [
    ['Pouce gauche', 'le joystick pour rouler'],
    ['Pouce droit', 'touche pour viser et tirer'],
    ['Bouton MINE', 'poser une mine'],
  ]],
];
/** « Le terrain » (iteration 40): every kind of cell of the table, drawn as in the workshop. */
const TERRAIN: [string, string, string, boolean?][] = [
  ['#', 'Mur', 'Arrête les tanks, et les obus y ricochent.'],
  ['H', 'Mur haut', 'Comme un mur, en plus haut : il cache ce qu’il y a derrière.'],
  ['o', 'Liège', 'Un bloc tendre : une mine le fait voler en éclats, et certains obus aussi.'],
  ['_', 'Trou', 'Les tanks n’y passent pas, mais les obus volent au-dessus.'],
  [':', 'Pont', 'On roule dessus pour franchir un trou. Une mine tout près le fait tomber… avec ceux qui sont dessus !'],
  ['=', 'Tunnel', 'Un passage couvert : on s’y cache, les obus rebondissent sur son toit.'],
  ['*+', 'Portails', 'Entre dans l’un, ressors par l’autre de la même couleur. Les obus aussi.'],
  ['>', 'Tapis roulant', 'Il emporte les tanks, les mines et les caisses dans le sens de la flèche.'],
  ['~', 'Glace', 'On y glisse : pour tourner, il faut s’y prendre tôt. Une explosion la fend ; une deuxième la perce, et la dalle fendue cède aussi sous un tank qui s’y attarde : plouf, dans l’eau glacée !'],
  [',', 'Sable', 'On y roule moins vite, et une mine posée dans le sable s’y enfouit.'],
  ['&', 'Neige', 'On s’y enfonce et on y roule moins vite, mais chaque tank y trace une piste tassée, rapide, que la neige finit par recouvrir. Une mine posée dans la neige disparaît dessous, et les tanks blancs y laissent des traces.'],
  ['%', 'Interrupteur', 'Tire dessus : toutes les barrières basculent. Les ennemis aussi peuvent le toucher…'],
  ['[]', 'Barrières', 'Les rouges sont levées au départ, les bleues baissées. Une barrière levée arrête tout ; elle attend que la place soit libre pour monter.'],
  ['{}', 'Ponts-levis', 'Au-dessus d’un trou. Les rouges sont levés au départ, les bleus baissés, et l’interrupteur les fait basculer. Levé, il laisse passer les obus mais pas les tanks. Et à chaque « Clac ! », les tapis roulants changent de sens.'],
  ['8', 'Bonhomme de neige', 'Il arrête les tanks et avale les obus, sans ricochet. Le premier obus lui fait perdre la tête, le deuxième le renverse dans la neige. Une mine le fait tomber d’un coup. Et il te suit des yeux…'],
  ['/', 'Miroir', 'Il arrête les tanks, mais un obus qui touche sa vitre repart à angle droit, sans perdre de ricochet : de quoi tirer derrière les coins. À chaque « Clac ! » d’un interrupteur, tous les miroirs pivotent d’un quart de tour.'],
  ['@', 'Sables mouvants', 'Un tourbillon de sable : on y roule deux fois moins vite, il t’aspire vers son centre et t’engloutit si tu t’y attardes trois secondes. Traverse sans t’arrêter ! Les mines qu’on y pose disparaissent, les obus passent au-dessus, et les caisses s’y laissent attirer.'],
  ['!', 'Réverbère', 'Il arrête les tanks et les obus. La nuit, sa lumière trahit tous ceux qui s’y tiennent, de près comme de loin. Un obus ou une mine casse son globe : le coin plonge dans le noir… et se rallume au bout de quatorze secondes, après un grésillement.'],
  ['O', 'Champignon', 'Un champignon de flipper. Il arrête les tanks, mais un obus qui touche son chapeau rond rebondit, « Boing ! », et repart plus vite. Les trois premiers rebonds sur les champignons ne coûtent aucun ricochet : de quoi tirer en bande… ou se faire surprendre.'],
  ['Z', 'Phare', 'Sa tour arrête les tanks et les obus. Son faisceau tourne au-dessus de la table, par-dessus les murs : tous ceux qu’il balaie sont vus de partout un instant, même la nuit, dans la brume ou la farine. Seul un tunnel t’en cache. Tire dans la tour, « Clong ! », et il tourne dans l’autre sens.'],
  ['T', 'Paratonnerre', 'Il arrête les tanks et les obus. Sous l’orage, toute la foudre qui devait tomber à moins de trois cases de lui file sur sa pointe de cuivre : personne n’est touché, c’est un abri. Mais le courant court dans le sol et fait sauter les mines posées à son pied… pose-en une, attire un ennemi, et attends l’éclair !'],
  [';', 'Haie', 'Une haie de buis bien taillée : les tanks roulent dedans et s’y cachent. Les ennemis ne t’y voient que de tout près, ou quand tu tires. Un obus qui y entre est avalé, « Frrt ! », et la taille en petit buisson que les obus survolent, le temps qu’elle repousse. Tire depuis le bord de la haie : l’obus traverse ta case, mais pas la suivante. Une mine taille toutes les haies autour d’elle.'],
  ['`', 'Tremplin', 'Une petite bosse de bois peinte de chevrons, à plat sur le sol : les tanks roulent dessus sans s’en apercevoir. Mais un obus qui y roule saute, « Hop ! », par-dessus les murs bas, le liège, les tonneaux, les tanks et les mines, et retombe deux cases et demie plus loin, où il redevient un obus comme les autres. Un cercle jaune montre où il va retomber. Seuls les murs hauts, les réverbères, les phares, les moulins, les paratonnerres et les dominos l’arrêtent en vol. Les ennemis savent s’en servir !', true],
  ['0', 'Tonneau de poudre', 'Un tonneau de bois cerclé de laiton, sa mèche sur le couvercle : il arrête les tanks et les obus. Un obus qui le touche allume la mèche, « Pschhh… », et une demi-seconde plus tard, « Badaboum ! » : il saute comme une grosse mine et allume tous les tonneaux autour de lui. Une mine, la foudre, un boulet ou un domino l’allument aussi. Les ennemis savent viser le tonneau à côté de toi !'],
  ['|', 'Domino', 'Un domino géant debout sur la tranche : il arrête les tanks et les obus. Tire dedans et il tombe, sur le suivant, qui tombe à son tour… Le dernier de la ligne écrase ce qu’il y a au bout : tank, mine ou liège. Une mine ou une boule de bowling les renverse aussi. Couché, on roule dessus, et il se relève au bout de quatorze secondes.'],
  ['6', 'Toupie', 'Une grosse toupie en bois qui file tout droit et rebondit partout. Un tank qu’elle percute est bousculé et voit trente-six chandelles : il ne roule plus et ne tire plus un instant. Tire dessus, « Tac ! » : elle repart plus vite dans le sens de ton obus. Vise un ennemi avec ! Elle fait aussi sauter les mines.'],
  ['Y', 'Moulin', 'Sa tour arrête les tanks et les obus. Ses quatre ailes tournent au-dessus de la table : les tanks passent dessous, mais un obus qui touche une aile est renvoyé, comme par un mur qui tourne (un ricochet en moins). Dans le vent, elles traînent pendant les accalmies et s’emballent dans les rafales, et un « Clac ! » d’interrupteur les fait tourner dans l’autre sens.'],
];
/** « Le temps qu’il fait » (iteration 41): the weathers of the table, on the same page as the terrain. */
const WEATHER: [string, string, string, boolean?][] = [
  ['moon', 'Nuit', 'Les ennemis ne te voient que de près… ou quand tu tires. Tes phares éclairent devant toi.'],
  ['bolt', 'Orage', 'Quand le sol crépite, la foudre va tomber : écarte-toi, ou abrite-toi près d’un paratonnerre ! Chaque éclair montre tout le monde.'],
  ['wind', 'Vent', 'Il courbe les obus en vol : vise en amont, ou tire quand la manche à air retombe.'],
  ['fog', 'Brouillard', 'Des bancs de brume dérivent sur la table : on n’y voit que ses voisins proches.'],
  ['wind', 'Tempête de sable', 'Brouillard et vent : un mur de sable doré traverse la table dans le sens du vent, à intervalles réguliers. Dedans, on ne voit que ses voisins proches ; la jauge du vent compte les secondes avant le prochain.'],
  ['snowflake', 'Blizzard', 'Neige et vent : toutes les quinze secondes, une bourrasque blanchit la table. Plus personne ne voit à plus de trois cases, le vent redouble et les pistes se comblent vite.'],
];
function manualPage(tab: ManualTab) {
  if (tab === 'commandes') return `<div class="keys">${KEYS.map(([h, rows]) => `<section><h3>${escapeHtml(h)}</h3><ul>${rows.map(([k, v]) => `<li><span>${k}</span><b>${escapeHtml(v)}</b></li>`).join('')}</ul></section>`).join('')}</div>
    <h3 class="weather-h">L’arsenal</h3>
    <ul class="terrain arsenal-list">${WEAPONS.map((w) => `<li class="${w === 'balle' ? 'new' : ''}"><i>${weaponIcon(w, PLAYER_COLORS[0])}</i><div><b>${escapeHtml(WEAPON_INFO[w].label)}</b><span>${escapeHtml(ARSENAL_LINES[w])}</span></div></li>`).join('')}</ul>
    <p class="tip">Les obus rebondissent une fois sur les murs : attention à tes propres ricochets ! Ton canon se choisit dans le salon, avant chaque partie.</p>`;
  if (tab === 'modes') return `<ul class="modes">${MODES.map(([i, n, p, d]) => `<li><i>${icon(i)}</i><div><b>${escapeHtml(n)}</b><small>${escapeHtml(p)} joueurs</small><span>${escapeHtml(d)}</span></div></li>`).join('')}</ul>
    <p class="tip">Crée une salle, choisis le mode dans le salon et partage le code : tes amis n’ont qu’à le taper.</p>`;
  if (tab === 'caisses') return `<ul class="crates">${CRATES.map(([k, line]) => `<li class="${k === 'juggle' ? 'new' : ''}" style="--c:${hex(BONUS_INFO[k].color)}"><i></i><div><b>${escapeHtml(BONUS_INFO[k].label)}</b><span>${escapeHtml(line)}</span></div></li>`).join('')}</ul>
    <p class="tip">Les caisses tombent du ciel pendant les missions : roule dessus pour les ouvrir. Le Pilleur, lui aussi, les convoite.</p>`;
  if (tab === 'terrain') return `<ul class="terrain">${TERRAIN.map(([chs, n, d, fresh]) => `<li class="${fresh ? 'new' : ''}">${[...chs].map((c) => `<img src="${cellImage(c)}" alt="">`).join('')}<div><b>${escapeHtml(n)}</b><span>${escapeHtml(d)}</span></div></li>`).join('')}</ul>
    <h3 class="weather-h">Le temps qu’il fait</h3>
    <ul class="terrain weather">${WEATHER.map(([i, n, d, fresh]) => `<li class="${fresh ? 'new' : ''}"><i class="wx">${icon(i)}</i><div><b>${escapeHtml(n)}</b><span>${escapeHtml(d)}</span></div></li>`).join('')}</ul>
    <p class="tip">Tous ces terrains t’attendent aussi dans l’atelier, pour dessiner tes propres missions, avec la météo de ton choix.</p>`;
  const n = BESTIARY.filter(([k]) => metOrDemo(k)).length;
  return `<p class="count">${n >= BESTIARY.length ? 'Collection complète' : 'Rencontrés'} : <b>${n} / ${BESTIARY.length}</b></p>
    <ul class="fiches">${BESTIARY.map(([k, line], i) => {
      const known = metOrDemo(k);
      return `<li data-k="${k}" class="${isBossKind(k) ? 'boss' : ''}${known ? '' : ' unmet'}" style="--c:${hex(enemyColor(k))}"><small class="num">N° ${String(i + 1).padStart(2, '0')}</small>${tankSvg(k, known)}
        <div><b>${known ? escapeHtml(specOf(k).label) : '???'}</b><span>${known ? escapeHtml(line) : 'Pas encore croisé : il t’attend plus loin.'}</span>${known ? enemySheet(k) : ''}</div></li>`;
    }).join('')}</ul>`;
}
function renderManual(tab = manualTab) {
  manualTab = tab;
  $('#manual-title').textContent = MANUAL_TITLES[tab];
  document.querySelectorAll<HTMLButtonElement>('#manual-tabs button').forEach((b) => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', String(on));
  });
  const page = $('#manual-page');
  page.innerHTML = manualPage(tab);
  page.scrollTop = 0;
  page.classList.remove('turn');
  void page.offsetWidth;
  page.classList.add('turn');
}
function openManual(tab: ManualTab = manualTab) {
  renderManual(tab);
  $('#manual').hidden = false;
  // with a gamepad, the frame jumps onto the open tab (the shelf behind no longer has the gamepad)
  if (document.body.classList.contains('pad-nav')) $<HTMLButtonElement>(`#manual-tabs button[data-tab="${tab}"]`).focus({ preventScroll: true });
}
function closeManual() {
  if ($('#manual').hidden) return false;
  $('#manual').hidden = true;
  if (screen === 'home') $<HTMLButtonElement>('#btn-manual').focus({ preventScroll: true });
  return true;
}
function turnManual(dir: number) {
  if ($('#manual').hidden) return;
  renderManual(MANUAL_TABS[(MANUAL_TABS.indexOf(manualTab) + dir + MANUAL_TABS.length) % MANUAL_TABS.length]);
  if ((document.activeElement as HTMLElement | null)?.closest('#manual-tabs')) $<HTMLButtonElement>(`#manual-tabs button[data-tab="${manualTab}"]`).focus({ preventScroll: true });
  sfx.page();
}
$('#btn-manual').addEventListener('click', () => openManual());
document.querySelectorAll<HTMLButtonElement>('#manual-tabs button').forEach((b) => b.addEventListener('click', () => { sfx.page(); renderManual(b.dataset.tab as ManualTab); }));
$('#btn-manual-close').addEventListener('click', () => closeManual());
$('#manual').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeManual(); }); // a tap beside the binder closes it
addEventListener('keydown', (e) => {
  if ($('#manual').hidden) return;
  if (e.code === 'Escape') { closeManual(); e.stopImmediatePropagation(); }
  else if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') { turnManual(e.code === 'ArrowRight' ? 1 : -1); e.preventDefault(); }
}, { capture: true });
// ------------------------------------------------------------------ « Les options » (iteration 43)
// A real settings board: the profile moves here from the home screen, with the volumes, the quality of the picture, the shake and the replays.
const readPref = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const writePref = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };
let quality: 'auto' | 'eco' = readPref('tanks.quality') === 'eco' ? 'eco' : 'auto';
let shakeOn = readPref('tanks.shake') !== '0';
renderer.setQuality(quality);
renderer.shakeScale = shakeOn ? 1 : 0;
const pickSeg = (id: string, v: string) => document.querySelectorAll<HTMLButtonElement>(`#${id} button`).forEach((b) => b.classList.toggle('on', b.dataset.v === v));
function renderOptions() {
  for (const k of ['music', 'sfx'] as const) {
    const v = Math.round(volumes()[k] * 100);
    $<HTMLInputElement>(`#opt-${k}`).value = String(v);
    $(`#opt-${k}-v`).textContent = `${v} %`;
  }
  pickSeg('opt-quality', quality);
  pickSeg('opt-shake', shakeOn ? '1' : '0');
  pickSeg('opt-reticle', reticleOn ? '1' : '0');
  pickSeg('opt-replay', replayOn ? '1' : '0');
  pickSeg('opt-camfx', renderer.camFx ? '1' : '0');
  pickSeg('opt-wheel', controls.wheelOn ? '1' : '0');
}
function openOptions() {
  renderOptions();
  $('#options').hidden = false;
  if (document.body.classList.contains('pad-nav')) $<HTMLInputElement>('#options .profile input').focus({ preventScroll: true });
}
function closeOptions() {
  if ($('#options').hidden) return false;
  $('#options').hidden = true;
  if (screen === 'home') $<HTMLButtonElement>('#btn-options').focus({ preventScroll: true });
  return true;
}
for (const k of ['music', 'sfx'] as const) {
  const input = $<HTMLInputElement>(`#opt-${k}`);
  input.addEventListener('input', () => {
    const v = Number(input.value) / 100;
    setVolume(k, v);
    if (k === 'music' && v > 0 && !isMusicOn()) updateMusicBtn(toggleMusic()); // raising the music switches it back on
    $(`#opt-${k}-v`).textContent = `${input.value} %`;
  });
  if (k === 'sfx') input.addEventListener('change', () => sfx.click()); // hear the new volume
}
$('#opt-quality').addEventListener('click', (e) => {
  const v = (e.target as HTMLElement).closest('button')?.dataset.v;
  if (v !== 'auto' && v !== 'eco') return;
  quality = v;
  writePref('tanks.quality', v);
  renderer.setQuality(v);
  sfx.click();
  renderOptions();
});
$('#opt-shake').addEventListener('click', (e) => {
  const v = (e.target as HTMLElement).closest('button')?.dataset.v;
  if (!v) return;
  shakeOn = v === '1';
  writePref('tanks.shake', v);
  renderer.shakeScale = shakeOn ? 1 : 0;
  sfx.toggle(shakeOn);
  renderOptions();
});
$('#opt-reticle').addEventListener('click', (e) => {
  const v = (e.target as HTMLElement).closest('button')?.dataset.v;
  if (!v) return;
  reticleOn = v === '1';
  writePref('tanks.reticle', v);
  if (!reticleOn) reticle.hide();
  sfx.toggle(reticleOn);
  renderOptions();
});
$('#opt-replay').addEventListener('click', (e) => {
  const v = (e.target as HTMLElement).closest('button')?.dataset.v;
  if (!v) return;
  setReplayOn(v === '1');
  sfx.toggle(v === '1');
  renderOptions();
});
// « Les finitions » (iteration 46): the camera that flies between the screens, and the wheel of the right button
renderer.camFx = readPref('tanks.camfx') === '1' || (readPref('tanks.camfx') === null && !matchMedia?.('(prefers-reduced-motion: reduce)').matches); // follows the system's « reduce motion » until chosen
controls.wheelOn = readPref('tanks.wheel') !== '0';
$('#opt-camfx').addEventListener('click', (e) => {
  const v = (e.target as HTMLElement).closest('button')?.dataset.v;
  if (!v) return;
  renderer.camFx = v === '1';
  writePref('tanks.camfx', v);
  sfx.toggle(v === '1');
  renderOptions();
});
$('#opt-wheel').addEventListener('click', (e) => {
  const v = (e.target as HTMLElement).closest('button')?.dataset.v;
  if (!v) return;
  controls.wheelOn = v === '1';
  writePref('tanks.wheel', v);
  sfx.toggle(v === '1');
  renderOptions();
});
// the panels slide out of the box and back in with a rustle of paper (whoever opens them)
for (const id of ['manual', 'options', 'journal', 'menu', 'feedback']) {
  const el = document.getElementById(id);
  if (!el) continue;
  let was = el.hidden;
  new MutationObserver(() => {
    if (el.hidden === was) return;
    was = el.hidden;
    if (el.hidden) sfx.paperOut(); else sfx.paperIn();
  }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
}
$('#btn-options').addEventListener('click', openOptions);
$('#btn-options-close').addEventListener('click', () => closeOptions());
$('#btn-options-ok').addEventListener('click', () => { sfx.clac(); closeOptions(); });
$('#options').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeOptions(); });
// « Le nouvel accueil » (iteration 43): the planks knock softly under the pointer
{
  let lastToc = 0;
  document.querySelectorAll<HTMLElement>('.planks .plank').forEach((b) => b.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || performance.now() - lastToc < 70) return;
    lastToc = performance.now();
    sfx.toc();
  }));
}

// the scenes of the videos on the home screen (iteration 39): a new scene cancels the timers of the one before,
// so a late « back to the table » of the previous scene never hides the next one on a slow machine
let sceneTimers: ReturnType<typeof setTimeout>[] = [];
let sceneRoll = () => {};
const later = (f: () => void, ms: number) => { sceneTimers.push(setTimeout(f, ms)); };
function clearScene() {
  sceneTimers.forEach(clearTimeout);
  sceneTimers = [];
  closeWheel(false);
  sceneRoll();
  $('#manual').hidden = true;
  $('#options').hidden = true;
  document.body.classList.remove('pad-nav', 'caption-side');
}
// « Les menus à la manette » (iteration 39): which panel the gamepad drives, and what B does there
const navStep = padNav({
  root() {
    if (!$('#feedback').hidden) return $('#feedback');
    if (!$('#options').hidden) return $('#options');
    if (!$('#manual').hidden) return $('#manual');
    if (!$('#journal').hidden) return $('#journal');
    if (treeOpen || reel) return null; // the skill tree and the replay have their own buttons
    if (screen === 'game') return $('#menu').hidden ? null : $('#menu');
    return $(`#${screen}`);
  },
  back() {
    if (!$('#feedback').hidden) { $<HTMLButtonElement>('#fb-cancel').click(); return true; }
    if (closeOptions()) return true;
    if (closeManual()) return true;
    if (!$('#journal').hidden) { $('#journal').hidden = true; return true; }
    if (screen === 'game' && !$('#menu').hidden) { toggleMenu(false); return true; }
    return false;
  },
  tab(dir) {
    if (!$('#manual').hidden) turnManual(dir);
  },
  start() {
    if (screen === 'game' && !reel && !treeOpen) toggleMenu(true);
  },
});
function renderBestiary() {
  const n = BESTIARY.filter(([k]) => metOrDemo(k)).length;
  $('#bestiary-count').textContent = `${n} / ${BESTIARY.length}`;
  if (!$('#manual').hidden && manualTab === 'bestiaire') renderManual('bestiaire');
}
renderBestiary();
$('#iteration-stamp').textContent = `Itération ${META.iteration}`;
$('#iteration-stamp').title = `${META.title} : ouvrir le carnet de bord`;
$('#iteration-stamp').addEventListener('click', () => $<HTMLButtonElement>('#btn-journal').click());
// « La fête du centième » (iteration 100): on every hundredth iteration, the home screen throws a party: a string of paper
// bunting over the card, a golden stamp with its ribbon, and paper confetti drifting down (still under « reduced motion »)
if (META.iteration % 100 === 0) {
  const hero = $('#home .hero');
  hero.classList.add('jubilee');
  $('#iteration-stamp').classList.add('gold');
  const party = ['#f25c9a', '#2ec4b6', '#ffd23f', '#8e6cef', '#7bd389', '#ff8a3d'];
  const sag = (x: number) => 5 + 12 * (1 - ((x - 200) / 200) ** 2);
  let flags = '';
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 26, y = sag(x), y2 = sag(x + 18);
    flags += `<path d="M${x} ${y.toFixed(1)} L${x + 18} ${y2.toFixed(1)} L${x + 9} ${((y + y2) / 2 + 17).toFixed(1)} Z" fill="${party[i % party.length]}"/>`;
  }
  const bunting = document.createElement('div');
  bunting.className = 'bunting';
  bunting.setAttribute('aria-hidden', 'true');
  bunting.innerHTML = `<svg viewBox="0 0 400 40" preserveAspectRatio="none"><path d="M0 4 Q200 30 400 4" fill="none" stroke="#f4e6c8" stroke-width="1.6"/>${flags}</svg>`;
  const ribbon = document.createElement('div');
  ribbon.className = 'jubilee-ribbon';
  ribbon.textContent = META.iteration === 100 ? 'Joyeux centième !' : `Joyeuse ${META.iteration}ᵉ !`;
  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 34; i++) {
    const s = document.createElement('i');
    s.style.cssText = `left:${(i * 37) % 100}%;background:${party[i % party.length]};animation-delay:${-((i * 1.37) % 9).toFixed(2)}s;animation-duration:${(7 + ((i * 2.3) % 5)).toFixed(1)}s;--r:${(i * 47) % 360}deg;--x:${((i % 5) - 2) * 14}px`;
    confetti.append(s);
  }
  hero.prepend(confetti, bunting);
  $('#iteration-stamp').after(ribbon);
}
$('#btn-journal').addEventListener('click', () => { renderJournal(); $('#journal').hidden = false; });
$('#btn-journal-close').addEventListener('click', () => ($('#journal').hidden = true));
// Échap closes the journal too (iteration 39)
addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && !$('#journal').hidden) { $('#journal').hidden = true; e.stopImmediatePropagation(); }
}, { capture: true });

// ------------------------------------------------------------------ feedback

const TILE_NAMES = ['vide', 'mur', 'mur haut', 'liège', 'trou', 'portail bleu', 'portail rose', 'tunnel'];
function tankLabel(id: number) {
  const info = infos.get(id) ?? attract?.tanks.find((t) => t.id === id);
  if (!info) return { id };
  const kind = info.kind;
  return { id, kind, label: kind === 'player' ? (info.name ?? 'joueur') : specOf(kind).label, team: info.team, me: id === myTankId || undefined };
}
const r2 = (v: number) => Math.round(v * 100) / 100;

setupFeedback({
  capture: () => renderer.capture(),
  toast,
  onOpen: () => { controls.suspended = true; controls.release(); },
  onClose: () => { controls.suspended = false; },
  describeRegion(r: Region) {
    const inside = (x: number, y: number, h = 0.3) => {
      const p = renderer.arenaToScreen(x, y, h);
      return p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1;
    };
    const map = online ? tiles : attract?.tiles ?? [];
    const cells: { x: number; y: number; type: string }[] = [];
    for (let i = 0; i < map.length; i++) {
      if (!map[i]) continue;
      const x = i % W, y = Math.floor(i / W);
      if (inside(x + 0.5, y + 0.5, 0.4)) cells.push({ x, y, type: TILE_NAMES[map[i]] ?? String(map[i]) });
    }
    const center = renderer.screenToArena((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2);
    return {
      arenaCenter: center && { x: r2(center.x), y: r2(center.y) },
      tanks: lastTanks.filter((t) => inside(t.x, t.y)).map((t) => ({ ...tankLabel(t.id), x: r2(t.x), y: r2(t.y), alive: t.alive, invisible: t.invisible || undefined, mirage: t.decoy ? true : undefined })),
      bullets: lastBullets.filter((b) => inside(b.x, b.y, 0.45)).map((b) => ({ x: r2(b.x), y: r2(b.y), rocket: b.rocket || undefined })),
      mines: lastMines.filter((m) => inside(m.x, m.y, 0.1)).map((m) => ({ x: r2(m.x), y: r2(m.y), blinking: m.blink })),
      tiles: cells.slice(0, 40),
    };
  },
  context() {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const pads = [...(navigator.getGamepads?.() ?? [])].filter(Boolean).map((p) => p!.id);
    const me = lastTanks.find((t) => t.id === myTankId);
    return {
      game: {
        iteration: META.iteration,
        iterationTitle: META.title,
        screen,
        online,
        room: roomCode || undefined,
        mode: online ? currentMode : 'démo',
        phase: online ? phase : undefined,
        mission: online ? currentMission : attractOpts.mission,
        level: online ? currentLevelName : undefined,
        lives: online && coopLike(currentMode) ? lives : undefined,
        daily: online ? dailyState : undefined,
        scores: online && needsTwo(currentMode) ? scores : undefined,
        teams: online && currentMode === 'drapeau' ? teamScores : undefined,
        players: lobbyPlayers.map((p) => ({ name: p.name, host: p.host, connected: p.connected, me: p.id === pid || undefined })),
        me: me ? { x: r2(me.x), y: r2(me.y), alive: me.alive, pendingInputs: pending.length } : undefined,
        tanks: lastTanks.map((t) => ({ ...tankLabel(t.id), x: r2(t.x), y: r2(t.y), alive: t.alive, mirage: t.decoy ? true : undefined })),
        bullets: lastBullets.length,
        mines: lastMines.length,
        tick: online ? latestK : undefined,
        recentEvents: eventLog.slice(-40),
      },
      network: { pingMs: ping, snapshotsBuffered: snaps.length, socket: ws ? ['connexion', 'ouvert', 'fermeture', 'fermé'][ws.readyState] : 'aucun' },
      perf: { fps: Math.round(fps) },
      device: {
        userAgent: navigator.userAgent,
        language: navigator.language,
        viewport: `${innerWidth}x${innerHeight}`,
        screen: `${screen_.width}x${screen_.height}`,
        dpr: devicePixelRatio,
        touch: controls.touchMode,
        gamepads: pads,
        memoryGb: nav.deviceMemory,
        cores: navigator.hardwareConcurrency,
        gl: renderer.glInfo(),
      },
      errors: errorLog.slice(),
      url: location.href,
      time: new Date().toISOString(),
    };
  },
});
const screen_ = window.screen;

// ------------------------------------------------------------------ debug + demo hooks (smoke tests and videos)

const params = new URLSearchParams(location.search);
/** How far the other tanks went over the buffered snapshots (about a second): the smoke test checks that the rivals drive. */
function debugMoved() {
  const a = snaps[0], b = snaps[snaps.length - 1];
  if (!a || !b) return 0;
  let best = 0;
  for (const [id, t] of b.T) {
    const o = a.T.get(id);
    if (o && id !== myTankId) best = Math.max(best, Math.hypot(t[1] - o[1], t[2] - o[2]));
  }
  return r2(best);
}
(window as unknown as { __debug: unknown }).__debug = {
  get state() {
    return { marbles: renderer.marblesDrawn(), soap: renderer.soapDrawn(), planes: renderer.planesDrawn(), screen, phase, online, replays, replaying: !!reel, snaps: snaps.length, latestK, myTankId, room: roomCode, iteration: META.iteration, attract: attractState, mole: myRole, lives, mission: currentMission, council, belts: belts.filter(Boolean).length, ice: belts.filter((b) => b === ICE).length, slide: Math.hypot(pred.vx, pred.vy), pred: { x: pred.x + offset.x, y: pred.y + offset.y }, tanks: infos.size, moved: debugMoved(), galons: prog[pid], tree: treeOpen, rallies, bubbles: bubblesShown, emoteBtn: !$('#hud-emote').hidden, rallyBtn: !$('#hud-rally').hidden, reticle: reticleFrame || $('#reticle').classList.contains('on') ? { out: shellsOut(), max: mySpec.maxBullets, pips: document.querySelectorAll('#reticle .shells rect.full').length, mines: document.querySelectorAll('#reticle .mines circle.full').length } : undefined, ctf: currentMode === 'drapeau' ? { bases: !!ctfBases, team: myTeam, flags: snaps[snaps.length - 1]?.F.length ?? 0, teams: teamScores, board: $('#scoreboard').children.length } : undefined, crown: currentMode === 'couronne' || attractCrown ? { home: !!crownHome || !!attract?.crown, holder: attract?.crown ? attract.crown.holder : crownHolder, state: attract?.crown ? attract.crown.state : snaps[snaps.length - 1]?.C?.[3], held: Object.fromEntries(attract?.crown ? [...attract.crown.held].map(([k, v]) => [k, Math.floor(v * 10)]) : crownHeld), board: $('#scoreboard').children.length } : undefined, hunt: currentMode === 'caisses' || attractHunt ? { got: Object.fromEntries(attractHunt && attract?.hunt ? attract.hunt.got : huntGot), board: $('#scoreboard').children.length, gold: (attract?.bonuses ?? []).some((c) => c.gold) || (snaps[snaps.length - 1]?.P ?? []).some((c) => c[5] === 1) } : undefined, ball: currentMode === 'ballon' || attractBall ? { on: ballOn || !!attract?.ball, team: myTeam, teams: attractBall ? attractBall.teams : teamScores, pos: attract?.ball ? [attract.ball.x, attract.ball.y] : snaps[snaps.length - 1]?.O?.slice(0, 2), board: $('#scoreboard').children.length } : undefined, flip: currentMode === 'flipper' || (attract && attractVs?.flip) ? { on: !!(attract?.flip ?? currentMode === 'flipper'), gold: attract?.flip?.gold ?? flipGold, total: [...(attract?.flip?.pts ?? flipPts).values()].reduce((a, b) => a + b, 0), jackpots: attract?.flip?.jackpots, board: $('#scoreboard').children.length, hud: $('#hud-enemies').textContent ?? '' } : undefined, paint: currentMode === 'peinture' || (attract && attractVs?.paint) ? { on: !!(attract?.paint ?? paintGrid), cells: attract?.paint ? paintCounts(attract.paint.grid).size ? [...paintCounts(attract.paint.grid).values()].reduce((a, b) => a + b, 0) : 0 : [...paintCnt.values()].reduce((a, b) => a + b, 0), colours: attract?.paint ? paintCounts(attract.paint.grid).size : paintCnt.size, board: $('#scoreboard').children.length, hud: $('#hud-enemies').innerText } : undefined, petard: currentMode === 'petard' || (attract && attractVs?.petard) ? { on: renderer.petardOn, holder: attract?.petard ? attract.petard.holder : petardHolder, fuse: attract?.petard ? attract.petard.fuse : petardFuse / 10, passes: Object.fromEntries(attract?.petard ? attract.petard.passes : petardPasses), bangs: attract?.petard?.bangs, board: $('#scoreboard').children.length, hud: $('#hud-enemies').innerText } : undefined, hide: currentMode === 'cachecache' || (attract && attractVs?.hide) ? { on: renderer.hideOn, phase: attract?.hide ? attract.hide.phase : hideView?.phase ?? -1, first: attract?.hide ? attract.hide.first : hideView?.first ?? 0, seekers: attract?.hide ? attract.hide.seekers.length : hideView?.seekers.length ?? 0, found: [...(attract?.hide ? attract.hide.finds : hideView?.finds ?? new Map<number, number>()).values()].reduce((a, b) => a + b, 0), lanterns: renderer.hideLanterns(), drawn: renderer.tanksDrawn(), board: $('#scoreboard').children.length, hud: $('#hud-enemies').textContent ?? '' } : undefined, chairs: currentMode === 'chaises' || (attract && attractVs?.chairs) ? { on: renderer.chairsOn, phase: attract?.chairs ? attract.chairs.phase : chairView?.phase ?? -1, stools: attract?.chairs ? attract.chairs.chairs.length : chairView?.chairs.length ?? 0, sat: attract?.chairs ? attract.chairs.chairs.filter((c) => c.by).length : chairView?.chairs.filter((c) => c.by).length ?? 0, seats: [...(attract?.chairs ? attract.chairs.seats : chairView?.seats ?? new Map<number, number>()).values()].reduce((a, b) => a + b, 0), drawn: renderer.chairsDrawn(), alive: attract ? attract.tanks.filter((t) => t.kind === 'player' && t.alive).length : [...(snaps[snaps.length - 1]?.T.values() ?? [])].filter((t) => (t[5] ?? 0) & 1).length, board: $('#scoreboard').children.length, hud: $('#hud-enemies').textContent ?? '' } : undefined, siege: currentMode === 'siege' ? { pile: plankPile, sites: [...infos.values()].filter((t) => t.kind === 'turret').length, fort: [...infos.values()].some((t) => t.kind === 'fort'), bar: $('#boss-name').textContent ?? '' } : undefined, race: currentMode === 'rallye' || (attract && attractVs?.race) ? { gates: (attract?.race?.gates ?? raceGates)?.length ?? 0, done: Object.fromEntries(attract?.race ? attract.race.done : [...raceProg].map(([k, v]) => [k, v.done])), winner: attract?.race?.winner, board: $('#scoreboard').children.length, hud: $('#hud-enemies').textContent ?? '' } : undefined, balloons: currentMode === 'baudruche' || (attract && attractVs?.balloons) ? { on: balloonsOn || !!attract?.balloons, loose: attract?.balloons ? attract.balloons.loose.length : Math.floor((snaps[snaps.length - 1]?.X?.length ?? 0) / 5), held: attract?.balloons ? attract.tanks.filter((t) => t.kind === 'player').map((t) => (t.alive ? t.hp : 0)) : [snaps[snaps.length - 1]?.T.get(myTankId)?.[6] ?? 0], drawn: renderer.balloonsDrawn(), hud: $('#hud-enemies').textContent ?? '' } : undefined, curling: currentMode === 'curling' || (attract && attractVs?.curling) ? { on: curlOn && billardOn, stones: attract?.billard ? attract.billard.balls.length : decodeBillard(snaps[snaps.length - 1]?.A)?.balls.length ?? 0, pts: Object.fromEntries(attract?.billard ? attract.billard.pts : bilPts), drawn: renderer.stonesDrawn(), board: $('#scoreboard').children.length, hud: $('#hud-enemies').textContent ?? '' } : undefined, billard: currentMode === 'billard' || (attract && attractVs?.billard) ? { on: billardOn || !!attract?.billard, balls: attract?.billard ? attract.billard.balls.length : decodeBillard(snaps[snaps.length - 1]?.A)?.balls.length ?? 0, pts: Object.fromEntries(attract?.billard ? attract.billard.pts : bilPts), potted: attract?.billard?.potted, board: $('#scoreboard').children.length, hud: $('#hud-enemies').textContent ?? '' } : undefined, puzzle: currentMode === 'puzzle' || (attract && attractVs?.puzzle) ? { on: !!(attract?.puzzle ?? puzzleOn), left: attract?.puzzle ? piecesLeft(attract.tiles) : puzzleLeft, holes: (attract?.tiles ?? tiles).filter((t) => t === Tile.Hole).length, board: $('#scoreboard').children.length, hud: $('#hud-enemies').textContent ?? '' } : undefined, rush: currentMode === 'rush' && rushState ? { stage: rushState.stage, bosses: rushState.bosses, clock: !$('#hud-clock').hidden, bar: !$('#boss-bar').hidden } : undefined };
  },
};
if (params.has('demo')) {
  document.body.classList.add('demo');
  const demo = {
    meta: META,
    /** `night`: force the mission into the dark (true) or daylight (false); its own setting when omitted. Same for `storm`. */
    /** « Le siège » (iteration 76): AI heroes defend the fort against wave `wave` (and the next ones when `chain`); hp: the fort's hit points; boss: the boss's; up, pile: turrets standing and planks in the pile (iteration 78). */
    siege(wave = 1, arms?: Weapon[], hp?: number, chain = true, boss?: number, n?: number, up?: number, pile?: number) {
      attract = undefined;
      hideBanner(); // (the « Vague repoussée ! » of a previous shot)
      // up, pile: « Les renforts » (iteration 78), that many turrets already standing, that many planks in the pile
      const ups = up ? [0, 1, 2, 3].map((i) => i < up) : undefined;
      startAttract({ siege: { wave: Math.max(1, Math.floor(wave)), hp, chain, boss, n, up: ups, pile }, heroes: true, arms: arms?.filter(isWeapon) });
      return attractOpts.siege?.wave;
    },
    /** « Le siège » (iteration 76): every enemy with a clear line to the fort fires at it at once (for the videos). Returns how many fired. */
    fortShot() {
      const g = attract;
      const f = g?.tanks.find((t) => t.kind === 'fort' && t.alive);
      if (!g || !f) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.team === f.team || t.kind === 'fort' || !t.spec.maxBullets || !g.lineClear(t.x, t.y, f.x, f.y)) continue;
        t.turret = Math.atan2(f.y - t.y, f.x - t.x);
        t.fireCd = 0;
        if (g.tryFire(t)) n++;
      }
      return n;
    },
    play(mission: number, heroes = true, rich = false, bossHp?: number, night?: boolean, arms?: Weapon[], storm?: boolean, ranks?: number[]) {
      attract = undefined;
      startAttract({ mission, heroes, rich, bossHp, night, arms: arms?.filter(isWeapon), storm, ranks: ranks ? cleanRanks(ranks) : undefined });
    },
    /**
     * The skill tree of the campaign (iteration 19), as it opens between two missions: a made-up player with galons
     * to spend buys `buys` (branch indices) one by one, then the card closes after `ms`.
     */
    skills(ms = 8000, start: number[] = [1, 0, 0], galons = 7, buys: number[] = [2, 0, 1, 2]) {
      treeDemo = { xp: 5 * galons - 2 + 3, g: galons, r: cleanRanks(start) };
      treeEnd = performance.now() + ms;
      openTree(true);
      const step = (ms * 0.7) / Math.max(1, buys.length);
      buys.forEach((b, k) => setTimeout(() => buySkill(b), step * (k + 0.8)));
      setTimeout(() => { closeTree(); treeDemo = undefined; }, ms);
      return BRANCHES.map((b) => b.label);
    },
    /**
     * Versus with AI rivals (iteration 17): four rivals on the arena of that round, one team each.
     * `levels`: their level (0 Novice, 1 Malin, 2 Redoutable), `chain`: the next rounds follow, with the scores.
     */
    versus(round = 0, levels?: number[], arms?: Weapon[], chain = true) {
      show('game');
      attract = undefined;
      startAttract({ versus: { round, levels, chain }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    /**
     * « Drapeaux » (iteration 24): two AI rivals against two on the flag arena of that round. `levels`: their level
     * (0 Novice, 1 Malin, 2 Redoutable), `chain`: the next rounds follow, with the team scores.
     */
    /**
     * « Le ballon » (iteration 55): two AI rivals against two on the pitch of that round. `seconds`: how long the round
     * lasts at most (shorter for the videos), `chain`: the next rounds follow, with the score.
     */
    ballon(round = 0, levels?: number[], arms?: Weapon[], seconds?: number, chain = false) {
      show('game');
      attract = undefined;
      startAttract({ ballon: { round, levels, chain, seconds }, arms: arms?.filter(isWeapon) });
      return ballArena(round).name;
    },
    /**
     * « Le ballon »: a Bleu lines up a shot, the ball between it and the goal on the right, and fires (for the videos).
     * Returns the striker's tank id (0: no match on the table).
     */
    goalShot() {
      const g = attract;
      const b = g?.ball;
      if (!g || !b || b.scored) return 0;
      const t = g.tanks.find((o) => o.alive && o.kind === 'player' && o.team === 1);
      if (!t) return 0;
      const [gx, gy] = goalOf(1);
      const busy = g.tanks.filter((o) => o !== t && o.alive).map((o): [number, number] => [o.x, o.y]);
      const [bx, by] = nearestFree(g.tiles, Math.floor(gx - 6), Math.floor(gy), busy);
      b.x = bx; b.y = by; b.vx = b.vy = 0;
      [t.x, t.y] = nearestFree(g.tiles, Math.floor(bx - 2.6), Math.floor(by), busy);
      t.vx = t.vy = 0;
      t.body = t.turret = Math.atan2(by - t.y, bx - t.x);
      t.fireCd = 0;
      if (t.ai) { t.ai.kick = t.turret; t.ai.hesitate = 0; }
      g.tryFire(t);
      return t.id;
    },
    drapeau(round = 0, levels?: number[], arms?: Weapon[], chain = true, carry = false) {
      show('game');
      attract = undefined;
      startAttract({ drapeau: { round, levels, chain, carry }, arms: arms?.filter(isWeapon) });
      return ctfArena(round).name;
    },
    /**
     * « La chasse aux caisses » (iteration 37): four AI rivals racing for the crates on the arena of that round.
     * `seconds`: how long the round lasts (shorter for the videos; the golden crate still drops near the end),
     * `chain`: the next rounds follow, with the scores.
     */
    caisses(round = 0, levels?: number[], arms?: Weapon[], seconds?: number, chain = false) {
      show('game');
      attract = undefined;
      startAttract({ caisses: { round, levels, chain, seconds }, arms: arms?.filter(isWeapon) });
      return huntArena(round).name;
    },
    /**
     * « La couronne » (iteration 50): four AI rivals fighting over the crown on the arena of that round. `seconds`: how
     * long the round lasts at most (shorter for the videos), `head`: seconds of reign every rival starts with,
     * `chain`: the next rounds follow, with the scores.
     */
    couronne(round = 0, levels?: number[], arms?: Weapon[], seconds?: number, chain = false, head = 0) {
      show('game');
      attract = undefined;
      startAttract({ couronne: { round, levels, chain, seconds, head }, arms: arms?.filter(isWeapon) });
      return attractCrown?.names;
    },
    /** « La couronne »: the crown goes straight onto the head of the rival nearest to it (for the videos). */
    crown() {
      const g = attract;
      if (!g?.crown || g.crown.state === 1) return 0;
      const t = g.tanks.filter((o) => o.alive && o.kind === 'player').sort((a, b) => Math.hypot(a.x - g.crown!.x, a.y - g.crown!.y) - Math.hypot(b.x - g.crown!.x, b.y - g.crown!.y))[0];
      if (!t) return 0;
      g.crown.x = t.x; g.crown.y = t.y; g.crown.cool = 0;
      return t.id;
    },
    /**
     * « Suis-moi ! » (iteration 20): the first hero of the demo calls the others, who drop everything and come along
     * (they become AI teammates for the occasion). Returns how many answered.
     */
    /**
     * « Les bulles » (iteration 30): a tank of the demo says line n (or each AI tank in turn says a line, n omitted).
     * Returns how many bubbles went up.
     */
    emote(n?: number) {
      const g = attract;
      if (!g) return 0;
      const talkers = g.tanks.filter((t) => t.kind === 'player' && t.alive);
      let k = 0;
      talkers.forEach((t, i) => {
        if (n !== undefined && i > 0) return;
        if (g.emote(t, n ?? [0, 3, 5, 1][i % 4], 0)) k++;
      });
      return k;
    },
    rally() {
      const g = attract;
      if (!g) return 0;
      const heroes = g.tanks.filter((t) => t.kind === 'player' && t.alive && t.team === 1);
      if (heroes.length < 2) return 0;
      for (const t of heroes.slice(1)) {
        t.pid ??= `ia:h${t.id}`;
        const info = infos.get(t.id);
        if (info) info.pid = t.pid;
      }
      return g.rally(heroes[0]);
    },
    /**
     * « Le pétard » (iteration 61): four AI rivals handing a lit firecracker round on the arena of that round. `fuse`:
     * seconds of the first fuse (a short one for the videos). Returns the rivals' names.
     */
    cachecache(round = 0, levels?: number[], arms?: Weapon[], count = 0, chain = false) {
      // « Le cache-cache » (iteration 123): four AI rivals play hide and seek (count: seconds the seeker counts). Returns their names.
      show('game');
      attract = undefined;
      hideBanner();
      startAttract({ versus: { round, levels, chain, hide: true, count: Number(count) > 0 ? Number(count) : undefined }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    chaises(round = 0, levels?: number[], arms?: Weapon[], music = 0, chain = false) {
      // « Les chaises musicales » (iteration 117): four AI rivals and the barrel organ (music: seconds before the first stop). Returns their names.
      show('game');
      attract = undefined;
      hideBanner();
      startAttract({ versus: { round, levels, chain, chairs: true, music: Number(music) > 0 ? Number(music) : undefined }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    petard(round = 0, levels?: number[], arms?: Weapon[], fuse = 0, chain = false) {
      show('game');
      attract = undefined;
      startAttract({ versus: { round, levels, chain, petard: true, fuse }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    /**
     * « La peinture » (iteration 67): four AI rivals painting the table on the arena of that round. `seconds`: how long
     * the round lasts (a short one for the videos). Returns the rivals' names.
     */
    peinture(round = 0, levels?: number[], arms?: Weapon[], seconds = PAINT_ROUND, chain = false) {
      show('game');
      attract = undefined;
      startAttract({ versus: { round, levels, chain, paint: true, seconds: Math.max(5, Math.min(PAINT_ROUND, Number(seconds) || PAINT_ROUND)) }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    /**
     * « Le flipper » (iteration 72): four AI rivals on a pinball table (the three in turn by round). `seconds`: how long
     * the round lasts (a short one for the videos). Returns the rivals' names.
     */
    billard(round = 0, levels?: number[], arms?: Weapon[], seconds = BILLARD_ROUND, chain = false) {
      // « Le billard » (iteration 106): four AI rivals on a baize table (the three in turn by round). Returns their names.
      show('game');
      attract = undefined;
      hideBanner();
      startAttract({ versus: { round, levels, chain, billard: true, seconds: Math.max(5, Math.min(BILLARD_ROUND, Number(seconds) || BILLARD_ROUND)) }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    curling(round = 0, levels?: number[], arms?: Weapon[], seconds = CURL_ROUND, chain = false) {
      // « Le curling » (iteration 109): four AI rivals on a frozen pond (the three in turn by round), canons only unless told. Returns their names.
      show('game');
      attract = undefined;
      hideBanner();
      startAttract({ versus: { round, levels, chain, curling: true, seconds: Math.max(5, Math.min(CURL_ROUND, Number(seconds) || CURL_ROUND)) }, arms: arms?.length ? arms.filter(isWeapon) : ['canon'] });
      return attractVs?.names;
    },
    flipper(round = 0, levels?: number[], arms?: Weapon[], seconds = FLIP_ROUND, chain = false) {
      show('game');
      attract = undefined;
      startAttract({ versus: { round, levels, chain, flip: true, seconds: Math.max(5, Math.min(FLIP_ROUND, Number(seconds) || FLIP_ROUND)) }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    /**
     * « Le rallye » (iteration 82): four AI rivals racing round the arches of that round's arena. `seconds`: how long the
     * round lasts at most (videos); `lead`: checkpoints every racer has already passed (a finish within the shot).
     */
    rallye(round = 0, levels?: number[], arms?: Weapon[], seconds = RALLY_ROUND, chain = false, lead = 0) {
      show('game');
      attract = undefined;
      hideBanner();
      startAttract({ versus: { round, levels, chain, race: true, lead: Math.max(0, Number(lead) || 0), seconds: Math.max(5, Math.min(RALLY_ROUND, Number(seconds) || RALLY_ROUND)) }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    /**
     * « Le puzzle » (iteration 91): four AI rivals on a jigsaw table whose pieces fall one by one. `calm`: seconds before
     * the first piece comes loose; `fallen`: pieces already gone at the start (videos). Returns the rivals' names.
     */
    puzzle(round = 0, levels?: number[], arms?: Weapon[], calm = PUZZLE_CALM, fallen = 0, chain = false) {
      show('game');
      attract = undefined;
      hideBanner();
      startAttract({ versus: { round, levels, chain, puzzle: true, calm: Math.max(0.5, Math.min(30, Number(calm) || PUZZLE_CALM)), fallen: Math.max(0, Math.min(60, Number(fallen) || 0)) }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    /**
     * « Le puzzle » (iteration 91), for the videos: the piece under the rival standing deepest inside its own comes loose
     * at once, with a short wobble (will it get off in time?). Returns 1 when done.
     */
    puzzleTrap(warn = 0.7) {
      const g = attract;
      const p = g?.puzzle;
      if (!g || !p) return 0;
      let best = -1, depth = -1;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'player') continue;
        const i = pieceAt(t.x, t.y);
        if (i < 0 || p.loose.has(i) || p.gone.has(i)) continue;
        const [x0, y0, x1, y1] = pieceRect(i);
        const d = Math.min(t.x - x0, x1 - t.x, t.y - y0, y1 - t.y);
        if (d > depth) { depth = d; best = i; }
      }
      if (best < 0) return 0;
      p.loose.set(best, Math.max(0.2, Number(warn) || 0.7));
      g.events.push(['piece', best, 0]);
      return 1;
    },
    /**
     * « Les baudruches » (iteration 98): four AI rivals with balloons on their turrets. `held`: balloons of each rival at
     * the start (videos). Returns the rivals' names.
     */
    baudruche(round = 0, levels?: number[], arms?: Weapon[], held?: number[], chain = false) {
      show('game');
      attract = undefined;
      hideBanner();
      const h = Array.isArray(held) ? held.map((n) => Math.max(1, Math.min(BALLOON_MAX, Math.round(Number(n) || BALLOON_START)))) : undefined;
      startAttract({ versus: { round, levels, chain, balloons: true, held: h }, arms: arms?.filter(isWeapon) });
      return attractVs?.names;
    },
    /**
     * « Les baudruches », for the videos: the rival with the most balloons loses one to its nearest foe, as if shot, so
     * the loose balloon drifts off and the others chase it. Returns 1 when done.
     */
    balloonCut() {
      const g = attract;
      if (!g?.balloons) return 0;
      const live = g.tanks.filter((t) => t.alive && t.kind === 'player' && t.buffs.invuln <= 0 && !t.buffs.shield);
      const t = live.sort((a, b) => b.hp - a.hp)[0];
      if (!t || t.hp < 2) return 0;
      const foe = live.filter((o) => o !== t).sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y))[0];
      g.killTank(t, foe);
      return 1;
    },
    /** « Le flipper »: the rival with the cleanest line fires at the golden bumper right now (for the videos). Returns 1 when done. */
    jackpot() {
      const g = attract;
      if (!g?.flip) return 0;
      for (const t of g.tanks.filter((o) => o.alive && o.kind === 'player' && o.fireCd <= 0)) {
        const ang = g.flipAim(t);
        if (ang === undefined) continue;
        t.turret = ang;
        t.fireCd = 0;
        return g.tryFire(t) ? 1 : 0;
      }
      return 0;
    },
    /** « La peinture »: a rival's mine goes off on a patch of floor away from every tank, a big splash of its colour (for the videos). Returns 1 when done. */
    splash() {
      const g = attract;
      if (!g?.paint) return 0;
      const rivals = g.tanks.filter((t) => t.alive && t.kind === 'player');
      if (!rivals.length) return 0;
      const counts = paintCounts(g.paint.grid);
      const who = rivals.sort((a, b) => (counts.get(a.id) ?? 0) - (counts.get(b.id) ?? 0))[0]; // the one behind catches up a little
      let best = -1, bs = -Infinity;
      for (let i = 0; i < W * H; i++) {
        if (!paintable(g.tiles[i])) continue;
        const x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
        const near = Math.min(...g.tanks.filter((t) => t.alive).map((t) => Math.hypot(t.x - x, t.y - y)));
        if (near < 2.4) continue;
        const s = -Math.hypot(x - who.x, y - who.y) + (g.paint.grid[i] !== who.id ? 2 : 0);
        if (s > bs) { bs = s; best = i; }
      }
      if (best < 0) return 0;
      const m = { id: 900000 + g.tick, owner: who.id, team: who.team, x: (best % W) + 0.5, y: Math.floor(best / W) + 0.5, t: 0, fuse: -1, dead: false };
      g.mines.push(m);
      g.explodeMine(m);
      return 1;
    },
    /** « Le pétard »: the carrier hands it over at once to the tank nearest to it, by a ricochet if `bank` (for the videos). Returns 1 when done. */
    pass(bank = true) {
      const g = attract;
      const p = g?.petard;
      if (!g || !p || !p.holder) return 0;
      const from = g.tankById(p.holder)!;
      const to = g.tanks.filter((o) => o.alive && o.kind === 'player' && o !== from).sort((a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y))[0];
      if (!to) return 0;
      p.holder = to.id; p.last = from.id; p.cool = 0.9;
      p.passes.set(from.id, (p.passes.get(from.id) ?? 0) + 1);
      g.events.push(['petard', to.x, to.y, to.id, bank ? 4 : 1, from.id]);
      return 1;
    },
    /** Show a versus lobby (or, iteration 20, a coop one) with a player and AI tanks for a moment, the host adding them one by one (for the videos). */
    rivals(ms = 6000, mode: Mode = 'versus') {
      const keep = { players: lobbyPlayers, mode: lobbyMode, room: roomCode, phase };
      const me: PlayerInfo = { id: pid, name: myName, color: PLAYER_COLORS[0], host: true, connected: true, score: 0, weapon: myWeapon };
      const bots: PlayerInfo[] = [0, 1, 2].map((i) => ({ id: `ia:${i + 1}`, name: RIVAL_NAMES[i * 3], color: PLAYER_COLORS[i + 1], host: false, connected: true, score: 0, weapon: VS_ARMS[i], bot: i }));
      lobbyPlayers = [me];
      lobbyMode = mode === 'coop' || mode === 'drapeau' || mode === 'caisses' || mode === 'couronne' || mode === 'ballon' || mode === 'petard' || mode === 'peinture' || mode === 'flipper' || mode === 'siege' || mode === 'rallye' || mode === 'puzzle' || mode === 'baudruche' || mode === 'billard' || mode === 'curling' || mode === 'chaises' || mode === 'cachecache' ? mode : 'versus';
      roomCode = 'SOLO7';
      phase = 'lobby';
      renderLobby();
      show('lobby');
      const step = Math.max(600, ms / 5);
      bots.forEach((b, i) => setTimeout(() => { lobbyPlayers = [...lobbyPlayers, b]; renderLobby(); sfx.click(); }, step * (i + 0.6)));
      setTimeout(() => {
        lobbyPlayers = keep.players; lobbyMode = keep.mode; roomCode = keep.room; phase = keep.phase;
        show('game');
        if (attractOpts.versus) renderVsBoard(); else if (attractOpts.ballon) { ballBoardKey = ''; renderBallBoard(attract); } else if (attractOpts.drapeau) renderCtfBoard(); else if (attractOpts.caisses) renderAttractHunt(); else if (attractOpts.couronne) renderAttractCrown(); else $('#hud').hidden = true;
      }, ms);
    },
    /** « Le réticule » (iteration 44): the coop HUD and the reticle over the demo mission (the first hero is « me »). */
    hud(on = true) {
      demoHud = on;
      demoAim.set = false;
      if (!on && !document.body.classList.contains('vs-demo')) $('#hud').hidden = true;
      return demoHud;
    },
    /** « Le bilan » (iteration 45): the next demo missions open on their briefing and close on their sheet. */
    bilan(on = true) {
      demoBilan = on;
      return on;
    },
    /** A dry shot for the videos: the trigger clicks on an empty barrel. */
    dry() { dryFire(); },
    /**
     * « La roue des bulles » (iteration 46): the first hero of the demo holds the right button: the wheel opens beside
     * its tank, the pointer goes round the lines, then lands on line n (« Bravo ! » by default) and the bubble goes up.
     * Returns whether the wheel opened.
     */
    wheel(ms = 2600, n = 0) {
      const g = attract;
      const hero = g?.tanks.find((t) => t.kind === 'player' && t.alive);
      if (!g || !hero) return false;
      const p = renderer.arenaToScreen(hero.x, hero.y, 0.5);
      openWheel(p.x, p.y);
      const path = [3, 4, 5, 0, 1, 2, 3, 4, 5].slice(0, 6).concat([n]);
      const step = Math.max(120, (ms - 500) / path.length);
      path.forEach((k, i) => later(() => {
        const a = -Math.PI / 2 + (k * 2 * Math.PI) / EMOTES.length;
        wheelSelect(wheelPick(wheel.x + Math.cos(a) * 60, wheel.y + Math.sin(a) * 60));
      }, 250 + i * step));
      later(() => { closeWheel(true); if (attract === g) g.emote(hero, n, 0); }, 250 + path.length * step + 350);
      return true;
    },
    /** Storm: announce a lightning strike right next to the first enemy still standing (or any tank). */
    bolt() {
      const g = attract;
      if (!g) return false;
      const t = g.tanks.find((o) => o.alive && o.kind !== 'player') ?? g.tanks.find((o) => o.alive);
      return !!g.spawnBolt(t ? { x: t.x + 0.6, y: t.y } : undefined);
    },
    /** Show the lobby and its arsenal for a moment, flipping through the cannons (for the videos). */
    arsenal(ms = 6000) {
      const keep = { players: lobbyPlayers, weapon: myWeapon, best: bestMission, room: roomCode };
      const fake = ['canon', 'fusee', 'ricochet', 'sapeur'] as const;
      lobbyPlayers = fake.map((w, i) => ({ id: i ? `demo${i}` : pid, name: i ? FUN_NAMES[(i * 7) % FUN_NAMES.length] + (20 + i * 13) : myName, color: PLAYER_COLORS[i], host: !i, connected: true, score: 0, weapon: w }));
      lobbyMode = 'coop';
      bestMission = 16;
      roomCode = 'DEMO7';
      renderLobby();
      show('lobby');
      // « Le Tromblon » (iteration 103): the cannons go by and the last flip lands on the newest one, scrolled into view
      const flips = Math.max(1, Math.floor(ms / Math.max(700, ms / 6)) - 1);
      let k = (((WEAPONS.length - 1 - flips) % WEAPONS.length) + WEAPONS.length) % WEAPONS.length;
      setTimeout(() => $('#weapon-select').scrollIntoView({ block: 'center', behavior: 'smooth' }), 300);
      const flip = setInterval(() => { if (k === WEAPONS.length - 1) return; myWeapon = WEAPONS[++k % WEAPONS.length]; renderLobby(); }, Math.max(700, ms / 6));
      setTimeout(() => {
        clearInterval(flip);
        lobbyPlayers = keep.players; myWeapon = keep.weapon; bestMission = keep.best; roomCode = keep.room;
        show('game');
        $('#hud').hidden = true;
      }, ms);
    },
    /** Play a stage of a daily challenge: today's, or the nearest day that has the given twist. */
    daily(stage = 1, twist?: DailyTwist) {
      let day = dayNumber();
      if (twist) for (let k = 0; k < DAILY_TWISTS.length && dailyTwist(day) !== twist; k++) day++;
      attract = undefined;
      startAttract({ heroes: true, daily: { day, stage } });
      const lvl = dailyLevel(day, stage);
      banner(`Défi du jour · étape ${stage}/${DAILY_STAGES}`, lvl.name, TWIST_INFO[dailyTwist(day)].label, `intro daily${lvl.night ? ' night' : ''}`);
      setTimeout(hideBanner, 2600);
      return day;
    },
    /**
     * « La ronde des boss » (iteration 28): play a stage of this week's run (or of `week`) with the heroes,
     * with its banner and the HUD clock. Stage 5 is the finale, two bosses at once.
     */
    rush(stage = 1, arms?: Weapon[], week = weekNumber(dayNumber()), bossHp?: number) {
      attract = undefined;
      startAttract({ heroes: true, rush: { week, stage }, arms: arms?.filter(isWeapon), bossHp });
      const lvl = rushLevel(week, stage);
      const finale = stage >= RUSH_STAGES;
      banner(finale ? 'Ronde des boss · le bouquet final' : `Ronde des boss · boss ${stage}/${RUSH_STAGES}`, lvl.name,
        finale ? 'Deux boss à la fois : sépare-les, et garde un œil sur chacun !' : `Puis ${stage + 1 >= RUSH_STAGES ? 'le bouquet final' : `boss ${stage + 1}`} : le chrono tourne`, `intro boss rush${lvl.night ? ' night' : ''}`);
      setTimeout(hideBanner, 2600);
      return lvl.name;
    },
    /** « La ronde des boss »: made-up results over the demo (the time of each boss and the weekly board), for the videos. */
    rushResults(ms = 5000, week = weekNumber(dayNumber())) {
      const splits = [1712, 2380, 1954, 2655, 4120];
      const ticks = splits.reduce((n, v) => n + v, 0);
      const team = (k: number) => [0, 1].map((i) => ({ name: FUN_NAMES[(k * 3 + i * 5) % FUN_NAMES.length] + (11 + k * 17 + i * 23), color: PLAYER_COLORS[(k + i * 2) % PLAYER_COLORS.length] }));
      const entries = [ticks - 1460, ticks, ticks + 905, ticks + 2210].map((t, k) => ({ team: k === 1 ? [{ name: myName, color: myColor }, team(9)[1]] : team(k), cleared: RUSH_STAGES, ticks: t, lives: 1 + (k % 2) }));
      showResults({
        mode: 'rush', mission: RUSH_STAGES,
        players: [{ id: pid, name: myName, color: myColor, kills: { thunder: 1, boss: 1, sower: 1, violet: 2, pink: 1 }, deaths: 1, score: 6, ff: 0 },
          { id: 'demo2', name: team(9)[1].name, color: team(9)[1].color, kills: { drill: 2, sower: 1, green: 2, black: 1 }, deaths: 1, score: 6, ff: 0 }],
        rush: { state: { week, stage: RUSH_STAGES, stages: RUSH_STAGES, ticks, splits, bosses: rushDuo(week) }, cleared: RUSH_STAGES, board: { day: week, twist: dailyTwist(0), entries, total: 23, rank: 2 } },
      });
      setTimeout(() => { show('game'); $('#hud').hidden = true; }, ms);
    },
    /** Mole mode: play a stage of a mole game (heroes driven by the AI, arsenal optional). */
    taupe(stage = 1, seed = 8, arms?: Weapon[]) {
      attract = undefined;
      startAttract({ heroes: true, taupe: { seed, stage }, arms: arms?.filter(isWeapon) });
      return taupeLevel(seed, stage).name;
    },
    /** Mole mode: the secret role card (as the mole, or as a loyal player). */
    role(mole = true, ms = 3500) {
      showRoleBanner(mole);
      setTimeout(hideBanner, ms);
    },
    /**
     * Mole mode: a made-up council over the demo. The ballots come in one by one, then the verdict:
     * `accused` (index of the player put aside, -1 for nobody), `wasMole` whether they were the mole.
     */
    council(ms = 9000, accused = 2, wasMole = true, why: 'cleared' | 'failed' = 'failed') {
      const names = ['Chenille42', 'Obus27', 'Mortier61', 'Tourelle88'];
      const players: PlayerInfo[] = names.map((name, i) => ({ id: `demo${i}`, name, color: PLAYER_COLORS[i], host: !i, connected: true, score: 0 }));
      const voters = players.map((p) => p.id);
      // ballots: everyone points at the accused (who points elsewhere), or a split vote
      const target = (i: number) => accused < 0 ? voters[(i + 1) % 4] : i === accused ? voters[(i + 1) % 4] : voters[accused];
      const c: CouncilState = { why, left: COUNCIL_SECONDS, voters, voted: [] };
      const me = 'demo0';
      hideBanner();
      renderCouncil(c, players, me, undefined);
      const voteAt = (ms * 0.62) / 4;
      const order = [3, 1, 0, 2];
      order.forEach((i, k) => setTimeout(() => {
        c.voted = [...c.voted, voters[i]];
        c.left = COUNCIL_SECONDS * (1 - (k + 1) / 5);
        renderCouncil(c, players, me, i === 0 ? target(0) : undefined);
        sfx.click();
      }, voteAt * (k + 1)));
      setTimeout(() => {
        c.done = true;
        c.left = VERDICT_SECONDS * 0.7;
        c.votes = Object.fromEntries(voters.map((v, i) => [v, target(i)]));
        c.accused = accused >= 0 ? voters[accused] : undefined;
        c.wasMole = c.accused !== undefined && wasMole;
        renderCouncil(c, players, me, undefined);
        councilVerdictSfx(c);
      }, ms * 0.7);
      setTimeout(() => ($('#council').hidden = true), ms);
    },
    /** The workshop: paint the showcase mission cell by cell in the editor, for `ms`, then leave it on screen. */
    atelier(ms = 9000, a: AtelierMap = ATELIER_SAMPLE) {
      clearScene(); // a manual still open from the shot before (iteration 48) would hide the workshop when it closes
      attract = undefined; // the table behind stays still: all the machine's time goes to the painting
      openWorkshop();
      workshop.animate(a, ms);
      return a.name;
    },
    /** The showcase mission of the workshop. */
    atelierSample: () => ({ ...ATELIER_SAMPLE, map: ATELIER_SAMPLE.map.slice() }),
    /** A handmade mission as a workshop map (iteration 48: the montage paints « L’usine à bascule » in the workshop). */
    missionAtelier(n: number): AtelierMap | undefined {
      const def = n >= 1 && n <= LEVELS.length ? LEVELS[n - 1] : EXTRA_LEVELS[n];
      return def ? { name: def.name, map: def.map.slice(), night: def.night || undefined, wind: def.wind !== undefined || undefined } : undefined; // the wind (iteration 63): the workshop's blows to the right
    },
    /** Play a workshop mission (the showcase one by default) with the heroes. */
    playAtelier(a: AtelierMap = ATELIER_SAMPLE, arms?: Weapon[]) {
      show('game');
      $('#hud').hidden = true;
      attract = undefined;
      startAttract({ heroes: true, atelier: a, arms: arms?.filter(isWeapon) });
      const wx = `${a.night ? ' · Nuit' : ''}${a.storm ? ' · Orage' : ''}${a.wind && a.fog ? ' · Tempête de sable' : `${a.wind ? ' · Vent' : ''}${a.fog ? ' · Brouillard' : ''}`}`;
      banner(`Atelier · mission maison${wx}`, a.name, `Tanks ennemis : ${atelierLevel(a).enemies.length}`, `intro atelier${a.night ? ' night' : ''}${a.storm ? ' storm' : ''}${a.wind ? ' wind' : ''}${a.fog ? ' fog' : ''}`);
      setTimeout(hideBanner, 2600);
      return a.name;
    },
    /** « Nouveau au bestiaire ! » (iteration 38): pin the cards of these enemies on the side of the table. */
    newcomer(kinds: TankKind[] = ['white']) {
      newcomerCards(kinds, 0);
    },
    /** « Le manuel » (iteration 39): the home screen, then the manual opened on `tabs` one after the other (the bestiary page scrolls slowly). */
    manual(ms = 8000, tabs: ManualTab[] = ['bestiaire'], focusKind = 'spectre') {
      clearScene();
      show('home');
      const lead = Math.min(1500, ms / 4), each = (ms - lead - 400) / tabs.length;
      let roll: ReturnType<typeof setInterval> | undefined;
      tabs.forEach((t, i) => later(() => {
        clearInterval(roll);
        openManual(t);
        const page = $('#manual-page');
        // the bestiary jumps to the newest card (« Le Tortillard », iteration 49), the terrain page rolls down to the weather
        if (t === 'bestiaire') later(() => page.querySelector(`[data-k="${focusKind}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 900);
        else if (t === 'commandes') later(() => page.querySelector('.arsenal-list li.new')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 900); // « Le Boomerang » (iteration 89), « L’Obusier » (iteration 95): the arsenal
        else if (t === 'caisses') later(() => page.querySelector('.crates li.new')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 900); // « L’Aimant de poche » (iteration 104): the newest crate
        else if (t === 'modes') later(() => [...page.querySelectorAll('.modes li')].find((li) => /cache-cache/i.test(li.textContent ?? ''))?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 900); // the newest mode (« Le cache-cache », iteration 123; « Les chaises musicales » before)
        else if (t === 'terrain') {
          // the newest cell (« Les ponts-levis », iteration 48) comes into view; without one, the page rolls down to the weather
          const fresh = page.querySelector('li.new');
          if (fresh) later(() => fresh.scrollIntoView({ block: 'center', behavior: 'smooth' }), 900);
          else later(() => (roll = setInterval(() => (page.scrollTop += 2), 24)), 1200);
        }
      }, lead + i * each));
      sceneRoll = () => clearInterval(roll);
      later(() => { clearInterval(roll); $('#manual').hidden = true; show('game'); $('#hud').hidden = true; }, ms - 200);
    },
    /** « Les menus à la manette » (iteration 39): the golden frame hops along the home screen as with a gamepad, opens the bestiary and turns the pages back. */
    padTour(ms = 9000) {
      clearScene();
      show('home');
      document.body.classList.add('pad-nav', 'caption-side'); // the caption moves aside: the shelf of the home screen stays in sight
      const steps: (() => void)[] = [
        () => $('#btn-play').focus(),
        () => $('#btn-create').focus(),
        () => $('#btn-atelier').focus(),
        () => $('#btn-manual').focus(),
        () => { sfx.click(); openManual('bestiaire'); },
        () => turnManual(-1),
        () => turnManual(-1),
      ];
      const gap = (ms - 1200) / steps.length;
      steps.forEach((f, i) => later(f, 600 + i * gap));
      later(() => { $('#manual').hidden = true; document.body.classList.remove('pad-nav', 'caption-side'); (document.activeElement as HTMLElement | null)?.blur(); show('game'); $('#hud').hidden = true; }, ms - 200);
    },
    /** The bestiary of the manual for a moment (iteration 25, a page of the manual since iteration 39). */
    bestiary(ms = 5000) {
      this.manual(ms, ['bestiaire']);
    },
    /** The crates page of the manual for a moment (iteration 29). */
    crates(ms = 5000) {
      this.manual(ms, ['caisses']);
    },
    /** « Gel » (iteration 29): the first hero grabs the frost, every enemy freezes on camera. */
    freeze() {
      const h = attract?.tanks.find((t) => t.alive && t.kind === 'player');
      if (!attract || !h) return 0;
      attract.giveBonus(h, 'freeze');
      return attract.tanks.filter((t) => t.chill !== undefined).length;
    },
    /** Show the home screen (and its daily challenge card) over the demo for a moment. */
    home(ms = 4000) {
      show('home');
      setTimeout(() => { show('game'); $('#hud').hidden = true; }, ms);
    },
    /** « La boîte à jouets » (iteration 38): the home screen, then the journal opened on it, for a moment. */
    journal(ms = 6000) {
      show('home');
      setTimeout(() => { renderJournal(); $('#journal').hidden = false; }, Math.min(2500, ms / 2));
      setTimeout(() => { $('#journal').hidden = true; show('game'); $('#hud').hidden = true; }, ms);
    },
    /** « Le nouvel accueil » (iteration 43): the home screen, the pointer runs down the planks, then the options board opens. */
    options(ms = 8000) {
      clearScene();
      stopReel(); // the replay of the shot before must not run on behind the home screen
      show('home');
      document.body.classList.add('caption-side');
      const planks = ['#btn-play', '#btn-create', '#btn-atelier', '#btn-manual', '#btn-options'];
      planks.forEach((id, i) => later(() => { document.querySelectorAll('.plank.hover').forEach((e) => e.classList.remove('hover')); $(id).classList.add('hover'); sfx.toc(); }, 500 + i * 450));
      later(() => { document.querySelectorAll('.plank.hover').forEach((e) => e.classList.remove('hover')); openOptions(); }, 500 + planks.length * 450 + 200);
      later(() => { $('#options').hidden = true; document.body.classList.remove('caption-side'); show('game'); $('#hud').hidden = true; }, ms - 200);
    },
    /** Land a hit on the boss (to show its health bar and its anger on camera). */
    hitBoss() {
      for (const t of attract?.tanks ?? []) if (t.alive && t.boss) { t.buffs.invuln = 0; attract!.killTank(t, undefined); }
    },
    /** Blow the armour off the steel tanks still wearing it (to show it on camera). */
    armor() {
      let n = 0;
      for (const t of attract?.tanks ?? []) if (t.alive && t.kind === 'steel' && t.hp > 1) { t.buffs.invuln = 0; attract!.killTank(t, undefined); n++; }
      return n;
    },
    /**
     * The Aimant (iteration 27): its field comes on, every hero fires a shell just beside it (to show the shells
     * bending into the magnet), and the field drops a couple of seconds later, throwing them back on camera.
     */
    magnetShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const m of g.tanks) {
        if (!m.alive || !m.mag) continue;
        if (!m.mag.on) m.mag.on = true;
        m.mag.t = 2.6;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player' || Math.hypot(h.x - m.x, h.y - m.y) > 12) continue;
          const keep = h.turret;
          const d = Math.hypot(m.x - h.x, m.y - h.y);
          h.turret = Math.atan2(m.y - h.y, m.x - h.x) + Math.min(0.35, 1.3 / Math.max(1, d)) * (n % 2 ? 1 : -1);
          h.fireCd = 0;
          if (g.tryFire(h)) n++;
          h.turret = keep;
        }
      }
      return n;
    },
    /**
     * The Givré (iteration 31): a mine with a short fuse on the thickest patch of frost away from the heroes, to show
     * a blast melting it on camera. Returns the number of frost cells it sits on (0: no mine).
     */
    frostMine() {
      const g = attract;
      if (!g || !g.frost.size) return 0;
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      let best = -1, score = 0;
      for (const i of g.frost.keys()) {
        const x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
        if (heroes.some((h) => Math.hypot(h.x - x, h.y - y) < 2.6)) continue;
        let n = 0;
        for (const j of g.frost.keys()) if (Math.hypot((j % W) + 0.5 - x, Math.floor(j / W) + 0.5 - y) < 1.6) n++;
        if (n > score) { score = n; best = i; }
      }
      if (best < 0 || !heroes.length) return 0;
      g.mines.push({ id: 900000 + g.tick, owner: heroes[0].id, team: heroes[0].team, x: (best % W) + 0.5, y: Math.floor(best / W) + 0.5, t: 0, fuse: 0.9, dead: false });
      return score;
    },
    /**
     * « Les ponts » (iteration 33): a mine with a short fuse at the end of the bridge nearest to an enemy (on it, if one
     * is crossing), away from the heroes: the bridge comes down on camera. Returns the distance to that enemy (0: no mine).
     */
    /** Watch the bridges for the next few seconds: the first enemy to cross one falls (see bridgeTrap). */
    bridgeTrap(seconds = 8) { if (attract) bridgeTrapUntil = attract.tick + Math.round(seconds / DT); return !!attract; },
    /**
     * « Les dunes » (iteration 36), and « La neige » (iteration 42): a hero's mine is buried in the sand (or the snow) just ahead of a moving enemy, on its way: it does
     * not see it and drives into the trap (its fall plays again in slow motion). Returns how far ahead it lies (0: none).
     */
    /**
     * « Les sables mouvants » (iteration 59): the moving enemy nearest to a whirl drives into it and stays there (the
     * hook keeps steering it back for a few seconds), until the sand swallows it. Returns its id (0: none).
     */
    quickLure(hold = 4.5) {
      const g = attract;
      if (!g) return 0;
      const cells = g.belts.flatMap((b, i) => (b === QUICK && g.tiles[i] === Tile.Empty ? [i] : []));
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      const foes = g.tanks.filter((t) => t.alive && t.ai && t.team !== heroes[0]?.team && g.sinks(t) && t.spec.speed > 0 && !t.watch && !t.rail);
      let best: { foe: (typeof foes)[number]; c: number; d: number } | undefined;
      for (const f of foes) for (const c of cells) {
        const d = Math.hypot(f.x - (c % W) - 0.5, f.y - Math.floor(c / W) - 0.5);
        if (!best || d < best.d) best = { foe: f, c, d };
      }
      if (!best) return 0;
      const { foe, c } = best;
      const until = performance.now() + hold * 1000;
      const iv = setInterval(() => {
        if (attract !== g || !foe.alive || performance.now() > until || !foe.ai) { clearInterval(iv); return; }
        foe.ai.path = [c]; foe.ai.pathT = 1; foe.ai.dodgeT = 0; foe.ai.goal = undefined;
      }, 15);
      reelWanted = foe.id;
      return foe.id;
    },
    /** « Les sables mouvants »: a hero's mine laid in the whirl nearest to the heroes (it is swallowed, harmlessly). */
    quickMine() {
      const g = attract;
      if (!g) return 0;
      const hero = g.tanks.find((t) => t.alive && t.kind === 'player');
      if (!hero) return 0;
      const cells = g.belts.flatMap((b, i) => (b === QUICK && g.tiles[i] === Tile.Empty ? [i] : []));
      cells.sort((a, b) => Math.hypot(hero.x - (a % W), hero.y - Math.floor(a / W)) - Math.hypot(hero.x - (b % W), hero.y - Math.floor(b / W)));
      const c = cells[0];
      if (c === undefined) return 0;
      g.mines.push({ id: 921000 + g.tick, owner: hero.id, team: hero.team, x: (c % W) + 0.35, y: Math.floor(c / W) + 0.6, t: 0.5, fuse: -1, dead: false });
      return 1;
    },
    sandTrap() {
      const g = attract;
      if (!g) return 0;
      const sandAt = (c: number) => c >= 0 && c < W * H && (g.belts[c] === SAND || g.belts[c] === SNOW || g.belts[c] === PACKED) && g.tiles[c] === Tile.Empty; // the snow buries mines too (iteration 42)
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      const foes = g.tanks.filter((t) => t.alive && t.team !== heroes[0]?.team && !isBossKind(t.kind) && t.spec.speed > 0);
      if (!heroes.length || !foes.length) return 0;
      let best: { x: number; y: number; d: number; foe: number } | undefined;
      for (const f of foes) {
        const cands = (f.ai?.path ?? []).slice(0, 4);
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) cands.push((Math.floor(f.y) + dy) * W + Math.floor(f.x) + dx);
        for (const c of cands) {
          if (!sandAt(c)) continue;
          const x = (c % W) + 0.5, y = Math.floor(c / W) + 0.5, d = Math.hypot(f.x - x, f.y - y);
          if (d < 0.6 || d > 1.5 || heroes.some((h) => Math.hypot(h.x - x, h.y - y) < 2.6)) continue;
          if (g.mines.some((m) => Math.hypot(m.x - x, m.y - y) < 1)) continue;
          const onWay = (f.ai?.path ?? []).includes(c) ? -1 : 0; // on its planned way first
          if (!best || d + onWay < best.d) best = { x, y, d: d + onWay, foe: f.id };
        }
      }
      if (!best) return 0;
      g.mines.push({ id: 920000 + g.tick, owner: heroes[0].id, team: heroes[0].team, x: best.x, y: best.y, t: 0.3, fuse: -1, dead: false });
      reelWanted = best.foe;
      return Math.max(0.01, best.d + 1);
    },
    bridgeMine() {
      const g = attract;
      if (!g) return 0;
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      const foes = g.tanks.filter((t) => t.alive && t.team !== heroes[0]?.team && !isBossKind(t.kind));
      if (!heroes.length || !foes.length) return 0;
      let best: { x: number; y: number; d: number; foe: number } | undefined;
      for (let i = 0; i < W * H; i++) {
        if (g.tiles[i] !== Tile.Bridge) continue;
        const bx = (i % W) + 0.5, by = Math.floor(i / W) + 0.5;
        // the mine sits in the pit next to the bridge (beside it, along the ravine): the blast reaches the planks, not too far round
        const side = g.tiles[i - 1] === Tile.Hole || g.tiles[i + 1] === Tile.Hole ? [1, 0] : [0, 1];
        for (const k of [-1, 1]) {
          const mx = bx + side[0] * k * 1.2, my = by + side[1] * k * 1.2;
          if (heroes.some((h) => Math.hypot(h.x - mx, h.y - my) < 2.8)) continue;
          for (const f of foes) {
            const d = Math.hypot(f.x - bx, f.y - by);
            if (!best || d < best.d) best = { x: mx, y: my, d, foe: f.id };
          }
        }
      }
      if (!best) return 0;
      g.mines.push({ id: 910000 + g.tick, owner: heroes[0].id, team: heroes[0].team, x: best.x, y: best.y, t: 0, fuse: 0.7, dead: false });
      if (best.d < 0.6) reelWanted = best.foe; // it is on the bridge: its fall plays again in slow motion
      return Math.max(0.01, best.d);
    },
    /**
     * The Mortier (iteration 34): each Mortier on the table lobs a cannonball at once, a little ahead of the nearest hero
     * in its range (so the ring, the flight and the dodge show on camera). Returns the number of cannonballs.
     */
    lob() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const m of g.tanks) {
        if (!m.alive || !m.mortar || m.mortar.warn > 0) continue;
        let best: Tank | undefined, bd = Infinity;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player') continue;
          const d = Math.hypot(h.x - m.x, h.y - m.y);
          if (d >= MORTAR_MIN && d <= MORTAR_MAX && d < bd) { bd = d; best = h; }
        }
        if (!best) continue;
        m.mortar.x = Math.max(0.6, Math.min(W - 0.6, best.x + Math.cos(best.body) * 0.6));
        m.mortar.y = Math.max(0.6, Math.min(H - 0.6, best.y + Math.sin(best.body) * 0.6));
        m.mortar.warn = MORTAR_WARN;
        n++;
      }
      return n;
    },
    /**
     * « Le Veilleur » (iteration 47): every Veilleur still sweeping turns its beam just short of the nearest hero it could
     * light up (so the beam sweeps onto it, turns red and the alarm rings on camera). Returns how many.
     */
    /** « Le Tortillard » (iteration 49): the train stops whistling, then sets off the other way. */
    reverse() {
      for (const t of attract?.tanks ?? []) if (t.alive && t.rail && t.boss && t.boss.warn <= 0) { t.rail.next = 0; return 1; }
      return 0;
    },
    /** And a hero lays a mine on the track a little ahead of the locomotive: the train runs onto it. */
    trainMine() {
      const g = attract;
      const loco = g?.tanks.find((t) => t.alive && t.rail);
      const hero = g?.tanks.find((t) => t.alive && t.kind === 'player');
      if (!g || !loco?.rail || !hero) return 0;
      const ahead = Math.sign(loco.rail.v || loco.rail.dir) * (Math.abs(loco.rail.v) * 1.1 + 1.6);
      const [x, y] = g.railAt(loco.rail.s + ahead);
      g.mines.push({ id: 900000 + g.tick, owner: hero.id, team: hero.team, x, y, t: 1, fuse: -1, dead: false });
      g.events.push(['mineSet', x, y]);
      return 1;
    },
    watch() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const w of g.tanks) {
        if (!w.alive || !w.watch || w.watch.foe || w.chill !== undefined) continue;
        let best: (typeof g.tanks)[number] | undefined, bd = Infinity;
        for (const o of g.tanks) {
          if (!o.alive || o.team === w.team) continue;
          const d = Math.hypot(o.x - w.x, o.y - w.y);
          if (d < bd && d < 8 && g.lineClear(w.x, w.y, o.x, o.y)) { bd = d; best = o; }
        }
        if (!best) continue;
        w.turret = Math.atan2(best.y - w.y, best.x - w.x) - w.watch.dir * 0.55;
        n++;
      }
      return n;
    },
    /** « La relève » (iteration 66): the heroes of the demo table, for the tools (alive, wreck work done, picked up already). */
    heroes() {
      return (attract?.tanks ?? []).filter((t) => t.kind === 'player').map((t) => ({ id: t.id, alive: t.alive, x: +t.x.toFixed(2), y: +t.y.toFixed(2), rescue: t.rescue, rescued: !!t.rescued, invuln: +t.buffs.invuln.toFixed(2), goal: t.ai?.goal, helping: t.ai?.rescue }));
    },
    fall(safe = 6) {
      // « La relève » (iteration 66): the hero standing nearest to a teammate is blown up (a big boom), and that teammate
      // is untouchable for a few seconds, so the drive over, the white flag, the ring that fills up and « Relevé ! » all
      // show on camera. Returns the fallen hero's id (0: no pair of heroes standing).
      const g = attract;
      if (!g || !g.rescue) return 0;
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player' && !t.rescued);
      let best: [Tank, Tank] | undefined, bd = Infinity;
      for (const a of heroes) for (const b of g.tanks) {
        if (a === b || !b.alive || b.kind !== 'player' || b.team !== a.team) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < bd) { bd = d; best = [a, b]; }
      }
      if (!best) return 0;
      const [down, help] = best;
      down.buffs.invuln = 0; down.buffs.shield = false; down.hp = 1;
      g.killTank(down, undefined);
      help.buffs.invuln = Math.max(help.buffs.invuln, safe);
      if (help.ai) help.ai.rescueLook = 0;
      return down.id;
    },
    /**
     * « Le Mécano » (iteration 51): the nearest friend of every Mécano on the table is moved next to it and blown up,
     * and the Mécano is untouchable for a few seconds, so the drive there, the spanner and the ring that
     * fills up all show on camera. Returns how many.
     */
    wreck(safe = 6) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const m of g.tanks) {
        if (!m.alive || m.kind !== 'mechanic') continue;
        let best: (typeof g.tanks)[number] | undefined, bd = Infinity;
        for (const o of g.tanks) {
          if (!o.alive || o === m || o.team !== m.team || o.boss || o.rail || o.car || o.patched) continue;
          const d = Math.hypot(o.x - m.x, o.y - m.y);
          if (d < bd) { bd = d; best = o; }
        }
        if (!best) continue;
        // for the camera: the friend is moved right next to the Mécano first (the work starts at once)
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
          const cx = Math.floor(m.x) + dx, cy = Math.floor(m.y) + dy;
          if (cx < 1 || cy < 1 || cx >= W - 1 || cy >= H - 1 || isSolidTankTile(g.tiles[cy * W + cx])) continue;
          if (g.tanks.some((o) => o.alive && o !== best && Math.hypot(o.x - cx - 0.5, o.y - cy - 0.5) < 0.8)) continue;
          best.x = cx + 0.5; best.y = cy + 0.5;
          break;
        }
        best.buffs.invuln = 0;
        best.buffs.shield = false;
        best.hp = 1;
        g.killTank(best, undefined);
        if (best.alive) continue;
        m.buffs.invuln = Math.max(m.buffs.invuln, safe);
        if (m.fix) m.fix.look = 0;
        n++;
      }
      return n;
    },
    /** « Le Mécano » (iteration 51): where each Mécano of the table is and how its work goes (for the tools). */
    repairs() {
      return (attract?.tanks ?? []).filter((m) => m.kind === 'mechanic').map((m) => ({ alive: m.alive, x: +m.x.toFixed(2), y: +m.y.toFixed(2), wreck: m.fix?.wreck ?? 0, t: +(m.fix?.t ?? 0).toFixed(2) }));
    },
    /**
     * « La Sauterelle » (iteration 41): every Sauterelle on the table on the ground crouches at once for a leap at the
     * nearest hero it can find a spot for (so the crouch, the ring and the flight show on camera). Returns how many.
     */
    hop() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || !h.hop || h.hop.air >= 0 || h.hop.warn > 0 || h.chill !== undefined) continue;
        const spot = g.hopSpot(h, true);
        if (!spot) continue;
        g.crouch(h, spot.x, spot.y, spot.foe);
        n++;
      }
      return n;
    },
    /** A hero fires straight into each Rempart's shield (to catch the shell bouncing back on camera). */
    /**
     * « Les interrupteurs » (iteration 40): the hero nearest to a switch with a clear line fires at it; when no hero has
     * one, a hero's shell is sent in from the side of the switch facing the heroes. Returns 1 when a shell is on its way.
     */
    switchShot() {
      const g = attract;
      if (!g || !g.gates) return 0;
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      if (!heroes.length) return 0;
      const sws: [number, number][] = [];
      g.tiles.forEach((t, i) => { if (t === Tile.Switch) sws.push([(i % W) + 0.5, Math.floor(i / W) + 0.5]); });
      let best: { h: (typeof heroes)[number]; x: number; y: number; d: number } | undefined;
      for (const h of heroes) for (const [x, y] of sws) {
        const ang = Math.atan2(y - h.y, x - h.x);
        const seg = castRicochet(g.tiles, h.x, h.y, ang, 0)[0];
        const d = Math.hypot(x - h.x, y - h.y);
        if (seg && Math.hypot(seg.x1 - x, seg.y1 - y) < 0.75 && (!best || d < best.d)) best = { h, x, y, d };
      }
      if (best) {
        const { h } = best;
        const keep = h.turret;
        h.turret = Math.atan2(best.y - h.y, best.x - h.x);
        h.fireCd = 0;
        const ok = g.tryFire(h);
        h.turret = keep;
        if (ok) return 1;
      }
      // no clear line: a shell of the nearest hero comes in from the side of the switch facing it
      const h = heroes[0];
      const [x, y] = sws.reduce((a, b) => (Math.hypot(a[0] - h.x, a[1] - h.y) <= Math.hypot(b[0] - h.x, b[1] - h.y) ? a : b));
      const dirs: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      const free = dirs.filter(([dx, dy]) => !isSolidBullet(g.tiles[(Math.floor(y) + dy) * W + Math.floor(x) + dx] ?? Tile.Wall));
      if (!free.length) return 0;
      const [dx, dy] = free.reduce((a, b) => ((h.x - x) * b[0] + (h.y - y) * b[1] > (h.x - x) * a[0] + (h.y - y) * a[1] ? b : a));
      g.bullets.push({ id: 900000 + g.tick, owner: h.id, x: x + dx * 1.3, y: y + dy * 1.3, vx: -dx * BULLET_SPEED, vy: -dy * BULLET_SPEED, bounces: 0, rocket: false, dead: false });
      return 1;
    },
    shieldShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const r of g.tanks) {
        if (!r.alive || r.kind !== 'rampart') continue;
        const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
        if (!heroes.length) break;
        const h = heroes.reduce((a, b) => (Math.hypot(a.x - r.x, a.y - r.y) <= Math.hypot(b.x - r.x, b.y - r.y) ? a : b));
        r.turret = Math.atan2(h.y - r.y, h.x - r.x);
        const keep = h.turret;
        h.turret = Math.atan2(r.y - h.y, r.x - h.x);
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
        h.turret = keep;
      }
      return n;
    },
    /**
     * The wind (iteration 23): every hero fires one shell straight across the wind, toward the middle of the table,
     * so the video shows the shells bending. Returns the number of shells fired (0 on a calm table).
     */
    gustShot() {
      const g = attract;
      if (!g || g.wind === undefined) return 0;
      let n = 0;
      const across = g.wind + Math.PI / 2;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const toMid = Math.atan2(H / 2 - h.y, W / 2 - h.x);
        const keep = h.turret;
        h.turret = Math.abs(angDiff(across, toMid)) < Math.PI / 2 ? across : across + Math.PI;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
        h.turret = keep;
      }
      return n;
    },
    /** Make every Maçon lay its next block right now (to catch the masonry on camera). */
    build() {
      let n = 0;
      for (const t of attract?.tanks ?? []) if (t.alive && t.build) { t.build.t = 0; n++; }
      return n;
    },
    /** Make the Foreur dig in right now (to catch its trip under the table on camera). */
    dig() {
      let n = 0;
      for (const t of attract?.tanks ?? []) if (t.alive && t.kind === 'drill' && t.boss && t.boss.dig === 0) { t.boss.digT = 0; n++; }
      return n;
    },
    /** Make the Semeur sow right now (iteration 25, to catch its seeds flying on camera). */
    sow() {
      let n = 0;
      for (const t of attract?.tanks ?? []) if (t.alive && t.kind === 'sower' && t.boss && t.boss.warn <= 0) { t.boss.volleyT = 0; n++; }
      return n;
    },
    /**
     * A hero shoots the landed seed nearest to the Semeur (iteration 25, to film the blast that hurts it).
     * Returns true when a shell left.
     */
    seedShot() {
      const g = attract;
      const sw = g?.tanks.find((t) => t.alive && t.kind === 'sower');
      if (!g || !sw) return false;
      const seeds = g.mines.filter((m) => !m.dead && m.seed !== undefined && m.t > 0.6);
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      if (!seeds.length || !heroes.length) return false;
      const m = seeds.reduce((a, b) => (Math.hypot(a.x - sw.x, a.y - sw.y) <= Math.hypot(b.x - sw.x, b.y - sw.y) ? a : b));
      for (const h of heroes.sort((a, b) => Math.hypot(a.x - m.x, a.y - m.y) - Math.hypot(b.x - m.x, b.y - m.y))) {
        const ang = Math.atan2(m.y - h.y, m.x - h.x);
        if (g.traceShot(h, ang, 0).len + 0.4 < Math.hypot(m.x - h.x, m.y - h.y) - h.r) continue; // a wall in the way
        const keep = h.turret;
        h.turret = ang;
        h.fireCd = 0;
        const ok = g.tryFire(h);
        h.turret = keep;
        if (ok) return true;
      }
      return false;
    },
    /** Make the boss charge its ring of shells right now (to catch it on camera). */
    volley() {
      for (const t of attract?.tanks ?? []) if (t.alive && t.boss && t.boss.warn <= 0) t.boss.volleyT = 0;
    },
    /** Send every hero tank to the nearest portal (to show a jump on camera). */
    portal() {
      if (!attract) return;
      const g = attract;
      const cells = g.tiles.map((t, i) => (isPortal(t) ? i : -1)).filter((i) => i >= 0);
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'player' || !t.ai || !cells.length) continue;
        const d = (c: number) => Math.hypot((c % W) + 0.5 - t.x, Math.floor(c / W) + 0.5 - t.y);
        t.ai.goal = cells.reduce((a, b) => (d(a) <= d(b) ? a : b));
        t.ai.path = [];
        t.ai.pathT = 0;
      }
    },
    /** Send every hero tank into the nearest tunnel (to show them hiding on camera). */
    tunnel() {
      if (!attract) return 0;
      const g = attract;
      const cells = g.tiles.map((t, i) => (isTunnel(t) ? i : -1)).filter((i) => i >= 0);
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'player' || !t.ai || !cells.length) continue;
        const d = (c: number) => Math.hypot((c % W) + 0.5 - t.x, Math.floor(c / W) + 0.5 - t.y);
        t.ai.goal = cells.reduce((a, b) => (d(a) <= d(b) ? a : b));
        t.ai.path = [];
        t.ai.pathT = 0;
        n++;
      }
      return n;
    },
    /** Drop a bonus crate (random kind if omitted) somewhere free in the demo arena. */
    crate(kind?: BonusKind) {
      return !!attract?.spawnBonus(kind && BONUS_KINDS.includes(kind) ? kind : undefined);
    },
    /** Drop a crate a few steps from a Pilleur, on the far side from the heroes (to film the theft). */
    bait(kind?: BonusKind) {
      const th = attract?.tanks.find((t) => t.alive && t.kind === 'thief');
      const c = attract?.spawnBonus(kind && BONUS_KINDS.includes(kind) ? kind : undefined);
      if (!th || !c || !attract) return !!c;
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2, x = Math.floor(th.x + Math.cos(a) * 2.6) + 0.5, y = Math.floor(th.y + Math.sin(a) * 2.6) + 0.5;
        if (x < 1 || y < 1 || x > W - 1 || y > H - 1 || attract.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty) continue;
        c.x = x; c.y = y;
        break;
      }
      return true;
    },
    /** Drop a crate right onto a conveyor belt, away from the tanks (to film it riding along). */
    beltCrate(kind?: BonusKind) {
      const g = attract;
      if (!g || !g.belts.length) return false;
      const cells = g.belts.map((b, i) => (b && g.tiles[i] === Tile.Empty ? i : -1)).filter((i) => i >= 0);
      for (let k = 0; k < 30 && cells.length; k++) {
        const i = cells[Math.floor(Math.random() * cells.length)];
        const x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
        if (g.tanks.some((t) => t.alive && Math.hypot(t.x - x, t.y - y) < 2.5) || g.bonuses.some((c) => Math.hypot(c.x - x, c.y - y) < 2)) continue;
        const c = g.spawnBonus(kind && BONUS_KINDS.includes(kind) ? kind : undefined);
        if (!c) return false;
        c.x = x; c.y = y;
        return true;
      }
      return false;
    },
    /** Hand a bonus straight to every hero tank (to show it on camera). */
    buff(kind: BonusKind) {
      if (!attract || !BONUS_KINDS.includes(kind)) return;
      for (const t of attract.tanks) if (t.alive && t.kind === 'player') attract.giveBonus(t, kind);
    },
    /** « Le ralenti » (iteration 32): play the last destruction again now (true when there was one in the last seconds). */
    replay() { stopReel(); return startReel(true); },
    /** A hero fires a ricochet (two bounces if it can) at a foe it cannot hit straight; its fall plays again in slow motion. */
    /** « Passe-muraille » (iteration 52): a hero fires a ghost shell straight through a wall at a foe hidden behind it. */
    ghostShot() {
      const g = attract;
      if (!g) return 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const had = h.buffs.ghost;
        h.buffs.ghost = undefined;
        let best: { ang: number; d: number; foe: number } | undefined;
        for (const f of g.tanks) {
          if (!f.alive || f.team === h.team || f.kind === 'train') continue;
          const ang = Math.atan2(f.y - h.y, f.x - h.x), d = Math.hypot(f.x - h.x, f.y - h.y);
          if (g.traceShot(h, ang, 0).hit === f) continue; // in plain sight: no need for a ghost
          h.buffs.ghost = 1;
          const through = g.traceShot(h, ang, 0).hit === f;
          h.buffs.ghost = undefined;
          if (through && (!best || d < best.d)) best = { ang, d, foe: f.id };
        }
        h.buffs.ghost = Math.max(had ?? 0, 2);
        if (!best) continue;
        const keep = h.turret;
        h.turret = best.ang;
        h.fireCd = 0;
        const fired = g.tryFire(h);
        h.turret = keep;
        if (fired) { reelWanted = best.foe; return 1; }
      }
      return 0;
    },
    /** « L’Illusionniste » (iteration 58): every Illusionniste with no mirage out raises its wand now (the trick follows). */
    conjure() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const c of g.tanks) {
        if (!c.alive || !c.conj || c.conj.warn > 0 || g.decoys.some((d) => d.owner === c.id)) continue;
        c.conj.t = 0;
        c.conj.warn = 0.7;
        g.events.push(['abra', Math.round(c.x * 100) / 100, Math.round(c.y * 100) / 100, c.id]);
        n++;
      }
      return n;
    },
    /**
     * « Le Grand Illusionniste » (iteration 60): the hero with the best clear line to the real one fires at it (it swaps
     * places with a mirage, « Escamoté ! »); with no clear line, it just takes the hit (to show the swap on camera).
     */
    magusShot() {
      const g = attract;
      if (!g) return 0;
      const m = g.tanks.find((t) => t.alive && t.kind === 'magus');
      if (!m) return 0;
      let best: { h: Tank; ang: number; d: number } | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || h.fireCd > 0.3) continue;
        const dist = Math.hypot(m.x - h.x, m.y - h.y);
        if (dist > 13 || !g.lineClear(h.x, h.y, m.x, m.y)) continue;
        if (!best || dist < best.d) best = { h, ang: Math.atan2(m.y - h.y, m.x - h.x), d: dist };
      }
      if (best) {
        best.h.turret = best.ang;
        if (best.h.ai) best.h.ai.aim = best.ang;
        best.h.fireCd = 0;
        if (g.tryFire(best.h)) return 1;
      }
      m.buffs.invuln = 0;
      g.killTank(m, undefined);
      return 2;
    },
    /** « L’Illusionniste » (iteration 58): the hero with the best clear line to a mirage fires at it (« Pouf ! »). */
    decoyShot() {
      const g = attract;
      if (!g) return 0;
      let best: { h: Tank; ang: number; d: number } | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || h.fireCd > 0.3) continue;
        for (const d of g.decoys) {
          const dist = Math.hypot(d.x - h.x, d.y - h.y);
          if (dist > 12 || !g.lineClear(h.x, h.y, d.x, d.y)) continue;
          if (!best || dist < best.d) best = { h, ang: Math.atan2(d.y - h.y, d.x - h.x), d: dist };
        }
      }
      if (!best) return 0;
      best.h.turret = best.ang;
      if (best.h.ai) best.h.ai.aim = best.ang;
      best.h.fireCd = 0;
      return g.tryFire(best.h) ? 1 : 0;
    },
    /**
     * « Le Ferrailleur » (iteration 68): the nearest hero of every Ferrailleur with a free magnet « forgets » a mine on
     * its way (a couple of tiles from it, toward the hero), and the Ferrailleur goes for it at once.
     */
    scrapBait() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const s of g.tanks) {
        if (!s.alive || !s.crane || s.crane.held) continue;
        const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
        if (!heroes.length) break;
        const h = heroes.reduce((a, b) => (Math.hypot(a.x - s.x, a.y - s.y) <= Math.hypot(b.x - s.x, b.y - s.y) ? a : b));
        const ang = Math.atan2(h.y - s.y, h.x - s.x);
        let spot: [number, number] | undefined;
        for (const k of [1.8, 1.4, 2.4, 1.1]) for (const da of [0, 0.6, -0.6, 1.2, -1.2]) {
          if (spot) break;
          const x = s.x + Math.cos(ang + da) * k, y = s.y + Math.sin(ang + da) * k;
          const cell = g.tiles[Math.floor(y) * W + Math.floor(x)];
          if (x < 0.5 || y < 0.5 || x > W - 0.5 || y > H - 0.5 || cell === undefined || isSolidTankTile(cell)) continue;
          if (!g.lineClear(s.x, s.y, x, y) || g.mines.some((m) => Math.hypot(m.x - x, m.y - y) < 0.9)) continue;
          spot = [x, y];
        }
        if (!spot) continue;
        const m = g.layMineAt(h, spot[0], spot[1]);
        s.crane.mine = m.id;
        s.crane.look = 0.5;
        n++;
      }
      return n;
    },
    /**
     * « L’Artificier » (iteration 71): every Artificier with no firecracker out raises one now, aimed right at its
     * nearest hero (it tosses it ART_WARN seconds later, and the firecracker follows that hero in the air).
     */
    toss() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.art || a.art.warn > 0) continue;
        if (g.lobs.some((l) => l.cracker && l.owner === a.id) || g.tanks.some((o) => o.alive && o.cracker?.by === a.id)) continue;
        const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player' && !t.cracker);
        if (!heroes.length) break;
        const h = heroes.reduce((p, q) => (Math.hypot(p.x - a.x, p.y - a.y) <= Math.hypot(q.x - a.x, q.y - a.y) ? p : q));
        a.art.x = h.x; a.art.y = h.y; a.art.foe = h.id;
        a.art.warn = 0.5;
        n++;
      }
      return n;
    },
    /**
     * « Le Quilleur » (iteration 77): every Quilleur rolls a bowling ball now, at its nearest hero in a clear line (or its
     * nearest hero at all, off the walls), with a little lead on where that hero is driving.
     */
    bowl() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.bowl) continue;
        const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
        if (!heroes.length) break;
        const dist = (t: { x: number; y: number }) => Math.hypot(t.x - a.x, t.y - a.y);
        const clear = heroes.filter((h) => g.lineClear(a.x, a.y, h.x, h.y));
        const h = (clear.length ? clear : heroes).reduce((p, q) => (dist(p) <= dist(q) ? p : q));
        const lead = Math.min(1.2, dist(h) / BOWL_SPEED) * 0.5;
        a.turret = Math.atan2(h.y + Math.sin(h.body) * lead - a.y, h.x + Math.cos(h.body) * lead - a.x);
        if (g.rollBall(a)) n++;
      }
      return n;
    },
    /** « Les toupies » (iteration 87): the hero nearest a top fires at it (leading it), and the kicked top heads for the nearest foe. */
    topShot() {
      const g = attract;
      if (!g || !g.tops.length) return 0;
      let best: [Tank, Top, number] | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || h.chill !== undefined) continue;
        for (const p of g.tops) { const d = Math.hypot(p.x - h.x, p.y - h.y); if (d > 1.2 && d < 9 && (!best || d < best[2])) best = [h, p, d]; }
      }
      if (!best) return 0;
      const [h, p, d] = best;
      const lead = d / BULLET_SPEED;
      h.turret = Math.atan2(p.y + p.vy * lead - h.y, p.x + p.vx * lead - h.x);
      h.fireCd = 0;
      g.tryFire(h);
      topAimUntil = g.tick + 60;
      topAtBoss = false;
      return 1;
    },
    /** « Le Grand Lanceur » (iteration 92): the hero nearest a top fires at it, and the kicked top heads back for the Grand Lanceur. */
    spinBack() {
      const g = attract;
      if (!g || !g.tops.length || !g.tanks.some((t) => t.alive && t.kind === 'spinner')) return 0;
      const n = this.topShot();
      if (n) topAtBoss = true;
      return n;
    },
    /** « Le Grand Lanceur » (iteration 92): every Grand Lanceur spins its giant top up now (the fan flies SPIN_WARN later). Returns how many. */
    spinFan() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'spinner' || !t.boss || t.boss.warn > 0 || t.chill !== undefined) continue;
        t.boss.volleyT = 0;
        n++;
      }
      return n;
    },
    /** « Les toupies »: the top nearest a foe spins straight at it, fast. */
    topRam() {
      const g = attract;
      if (!g || !g.tops.length) return 0;
      let best: [Top, Tank, number] | undefined;
      for (const p of g.tops) for (const t of g.tanks) {
        if (!t.alive || t.kind === 'player' || t.boss) continue;
        const d = Math.hypot(t.x - p.x, t.y - p.y);
        if (!best || d < best[2]) best = [p, t, d];
      }
      if (!best) return 0;
      g.kickTop(best[0], best[1].x - best[0].x, best[1].y - best[0].y, 0);
      return 1;
    },
    /**
     * « Le Castor » (iteration 83): every Castor at rest with a cork block right against it sinks its teeth into it now
     * (the one toward its nearest hero first).
     */
    /**
     * « Le Jardinier » (iteration 86): every Jardinier at rest opens its shears on the whole hedge within reach closest to
     * its nearest hero (the one hiding that hero first). Returns how many.
     */
    /** « Le Lanceur » (iteration 88): every Lanceur turns to its nearest hero and pulls its cord now (a top flies LAUNCH_WARN later). Returns how many. */
    launch() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.launch || a.launch.warn > 0 || a.chill !== undefined) continue;
        if (g.tops.filter((p) => p.owner === a.id).length >= LAUNCH_OWN) continue;
        const hero = g.tanks.filter((t) => t.alive && t.kind === 'player').sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0];
        if (!hero) continue;
        a.turret = Math.atan2(hero.y - a.y, hero.x - a.x);
        a.fireCd = 0;
        a.launch.cd = 0;
        if (g.startLaunch(a)) n++;
      }
      return n;
    },
    shear() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.garden || a.garden.snip > 0) continue;
        const hero = g.tanks.filter((t) => t.alive && t.kind === 'player').sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0];
        let best = -1, bs = Infinity;
        for (let cy = Math.floor(a.y) - 4; cy <= Math.floor(a.y) + 4; cy++) for (let cx = Math.floor(a.x) - 4; cx <= Math.floor(a.x) + 4; cx++) {
          if (cx < 0 || cy < 0 || cx >= W || cy >= H || g.tiles[cy * W + cx] !== Tile.Hedge) continue;
          const d = Math.hypot(cx + 0.5 - a.x, cy + 0.5 - a.y);
          if (d > SHEAR_REACH || d < 0.8) continue;
          const sc = d * 0.3 + (hero ? Math.hypot(cx + 0.5 - hero.x, cy + 0.5 - hero.y) : 0);
          if (sc < bs) { bs = sc; best = cy * W + cx; }
        }
        if (best < 0) continue;
        a.garden.cell = best;
        a.garden.snip = SHEAR_TIME;
        g.events.push(['shear', best % W, Math.floor(best / W), a.id, 0]);
        n++;
      }
      return n;
    },
    gnaw() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.gnaw || a.gnaw.cell >= 0) continue;
        const hero = g.tanks.filter((t) => t.alive && t.kind === 'player').sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0];
        let best = -1, bs = Infinity;
        for (let cy = Math.floor(a.y) - 1; cy <= Math.floor(a.y) + 1; cy++) for (let cx = Math.floor(a.x) - 1; cx <= Math.floor(a.x) + 1; cx++) {
          if (cx < 0 || cy < 0 || cx >= W || cy >= H || g.tiles[cy * W + cx] !== Tile.Cork) continue;
          const d = Math.hypot(cx + 0.5 - a.x, cy + 0.5 - a.y);
          if (d > BEAVER_REACH) continue;
          const sc = d + (hero ? Math.hypot(cx + 0.5 - hero.x, cy + 0.5 - hero.y) * 0.1 : 0);
          if (sc < bs) { bs = sc; best = cy * W + cx; }
        }
        if (best < 0) continue;
        a.gnaw.rest = 0;
        g.startGnaw(a, best);
        n++;
      }
      return n;
    },
    /**
     * « Le Yo-yo » (iteration 80): every Yo-yo whose yo-yo is home throws it now, straight at its nearest hero in a clear
     * line (or its nearest hero at all), with a little lead on where that hero is driving.
     */
    yoyo() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || a.kind !== 'yoyo' || g.ownBullets(a) > 0) continue;
        const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
        if (!heroes.length) break;
        const dist = (t: { x: number; y: number }) => Math.hypot(t.x - a.x, t.y - a.y);
        const clear = heroes.filter((h) => g.lineClear(a.x, a.y, h.x, h.y));
        const h = (clear.length ? clear : heroes).reduce((p, q) => (dist(p) <= dist(q) ? p : q));
        const lead = Math.min(1, dist(h) / YOYO_SPEED) * 0.6;
        a.turret = Math.atan2(h.y + Math.sin(h.body) * lead - a.y, h.x + Math.cos(h.body) * lead - a.x);
        a.fireCd = 0;
        if (g.tryFire(a)) n++;
      }
      return n;
    },
    /**
     * « Le Boomerang » (iteration 89): every hero throws a boomerang in a curve that passes right over its nearest foe
     * within reach (as a player would, the mouse on that foe), whatever its cannon. A foe hidden behind a wall is preferred:
     * that is what the curve is for. `straight`: out and back in a line instead.
     */
    boomerang(straight = false) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || g.bullets.filter((b) => b.boom && b.owner === h.id && !b.dead).length >= 2) continue;
        let best: { f: Tank; score: number } | undefined;
        for (const f of g.tanks) {
          if (!f.alive || f.team === h.team || f.kind === 'fort') continue;
          const d = Math.hypot(f.x - h.x, f.y - h.y);
          if (d > BOOM_MAX + 0.5 || d < 1.5) continue;
          const score = (g.lineClear(h.x, h.y, f.x, f.y) ? 0 : 4) - d * 0.5;
          if (!best || score > best.score) best = { f, score };
        }
        if (!best) continue;
        const ang = Math.atan2(best.f.y - h.y, best.f.x - h.x);
        if (g.throwBoomerang(h, ang, Math.hypot(best.f.x - h.x, best.f.y - h.y), !straight)) n++;
      }
      return n;
    },
    /**
     * « Le Tromblon » (iteration 103): every hero with a foe in sight close enough sprays a fan of marbles at it now,
     * whatever its cannon (the nearest foe first; `reach` tiles at most, a little past the marbles' own). Returns how many.
     */
    /**
     * « Le Lance-bulles » (iteration 112): every hero with a foe in sight (`reach` tiles at most) blows a soap bubble at it
     * now, whatever its cannon (a foe already floating in a bubble first: the second bubble pops it). Returns how many.
     */
    bubble(reach = 7.5) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        let best: Tank | undefined, bd = Infinity;
        for (const f of g.tanks) {
          if (!f.alive || f.team === h.team || f.kind === 'fort') continue;
          const d = Math.hypot(f.x - h.x, f.y - h.y) - (f.bubbled && f.chill !== undefined ? 4 : 0);
          if (d < bd && Math.hypot(f.x - h.x, f.y - h.y) < reach && g.lineClear(h.x, h.y, f.x, f.y)) { best = f; bd = d; }
        }
        if (!best) continue;
        const keepW = h.weapon, keepCd = h.fireCd, keepSpec = h.spec, keepT = h.turret;
        h.weapon = 'bulles'; h.fireCd = 0; h.spec = { ...h.spec, maxBullets: 99 };
        h.turret = Math.atan2(best.y - h.y, best.x - h.x);
        if (g.tryFire(h)) n++;
        h.weapon = keepW; h.spec = keepSpec;
        if (keepW !== 'bulles') { h.fireCd = keepCd; h.turret = keepT; }
      }
      return n;
    },
    /**
     * « L’Avion en papier » (iteration 121): every hero launches a paper plane at its nearest foe now, whatever its cannon
     * (one in sight within `reach` tiles first, else the nearest anywhere: the plane chases it round the walls). Returns how many.
     */
    plane(reach = 9) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        let best: Tank | undefined, bd = Infinity;
        for (const f of g.tanks) {
          if (!f.alive || f.team === h.team || f.kind === 'fort') continue;
          const dist = Math.hypot(f.x - h.x, f.y - h.y);
          const d = dist + (dist < reach && g.lineClear(h.x, h.y, f.x, f.y) ? 0 : 50);
          if (d < bd) { best = f; bd = d; }
        }
        if (!best) continue;
        const keepW = h.weapon, keepCd = h.fireCd, keepSpec = h.spec, keepT = h.turret;
        h.weapon = 'avion'; h.fireCd = 0; h.spec = { ...h.spec, maxBullets: 99, bounces: 0 };
        h.turret = Math.atan2(best.y - h.y, best.x - h.x);
        const before = g.bullets.length;
        if (g.tryFire(h)) n++;
        for (let i = before; i < g.bullets.length; i++) if (g.bullets[i].plane !== undefined) g.bullets[i].prey = best.id;
        h.weapon = keepW; h.spec = keepSpec;
        if (keepW !== 'avion') { h.fireCd = keepCd; h.turret = keepT; }
      }
      return n;
    },
    /**
     * « La Balle magique » (iteration 127): every hero fires a rubber ball now, whatever its cannon: along an angle whose
     * hops land on a foe if it finds one (the nearest such foe first), else straight at its nearest foe. Returns how many.
     */
    ball() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const keepW = h.weapon, keepCd = h.fireCd, keepSpec = h.spec, keepT = h.turret;
        h.weapon = 'balle'; h.fireCd = 0; h.spec = { ...h.spec, maxBullets: 99, bounces: WEAPON_INFO.balle.spec.bounces ?? 2 };
        let aim: number | undefined, bl = Infinity;
        for (let k = 0; k < 240; k++) {
          const a = (k / 240) * Math.PI * 2;
          const r = g.traceShot(h, a, h.spec.bounces);
          if (r.hit && r.hit.team !== h.team && r.hit.kind !== 'fort' && r.len < bl) { bl = r.len; aim = a; }
        }
        if (aim === undefined) {
          let bd = Infinity;
          for (const f of g.tanks) {
            if (!f.alive || f.team === h.team || f.kind === 'fort') continue;
            const d = Math.hypot(f.x - h.x, f.y - h.y);
            if (d < bd) { bd = d; aim = Math.atan2(f.y - h.y, f.x - h.x); }
          }
        }
        if (aim !== undefined) { h.turret = aim; if (g.tryFire(h)) n++; }
        h.weapon = keepW; h.spec = keepSpec;
        if (keepW !== 'balle') { h.fireCd = keepCd; h.turret = keepT; }
      }
      return n;
    },
    spray(reach = MARBLE_REACH + 1.2) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        let best: Tank | undefined, bd = reach;
        for (const f of g.tanks) {
          if (!f.alive || f.team === h.team || f.kind === 'fort') continue;
          const d = Math.hypot(f.x - h.x, f.y - h.y);
          if (d < bd && g.lineClear(h.x, h.y, f.x, f.y)) { best = f; bd = d; }
        }
        if (!best) continue;
        const keepW = h.weapon, keepCd = h.fireCd, keepSpec = h.spec, keepT = h.turret;
        h.weapon = 'tromblon'; h.fireCd = 0; h.spec = { ...h.spec, maxBullets: 99 };
        h.turret = Math.atan2(best.y - h.y, best.x - h.x);
        if (g.tryFire(h)) n++;
        h.weapon = keepW; h.spec = keepSpec;
        if (keepW !== 'tromblon') { h.fireCd = keepCd; h.turret = keepT; }
      }
      return n;
    },
    /**
     * « L’Obusier » (iteration 95): every hero lobs a cannonball now onto its best target within reach (a foe hidden
     * behind a wall first), whatever its cannon, as a player would with the mouse on that foe. Returns how many.
     */
    obus() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        let best: { f: Tank; score: number } | undefined;
        for (const f of g.tanks) {
          if (!f.alive || f.team === h.team || f.kind === 'fort') continue;
          const d = Math.hypot(f.x - h.x, f.y - h.y);
          if (d > OBUS_MAX || d < OBUS_MIN + 0.3) continue;
          if (g.tanks.some((o) => o.alive && o.team === h.team && Math.hypot(o.x - f.x, o.y - f.y) < 1.9)) continue; // never on a friend
          const score = (g.lineClear(h.x, h.y, f.x, f.y) ? 0 : 4) - d * 0.3;
          if (!best || score > best.score) best = { f, score };
        }
        if (!best) continue;
        const keepW = h.weapon, keepCd = h.fireCd, keepSpec = h.spec;
        h.weapon = 'obusier'; h.fireCd = 0;
        if (keepW !== 'obusier') h.spec = { ...h.spec, maxBullets: Math.max(2, h.spec.maxBullets) };
        if (g.gunAt(h, best.f.x, best.f.y)) n++;
        if (keepW !== 'obusier') { h.weapon = keepW; h.fireCd = keepCd; h.spec = keepSpec; }
      }
      return n;
    },
    /**
     * « Le Kangourou » (iteration 90): every Kangourou with a boomerang at hand throws one now: along the arc it would pick
     * (round a wall, at a foe in sight), or else in a curve at its nearest hero within reach. Returns how many.
     */
    /**
     * « Le Scarabée » (iteration 94): every Scarabée on the surface digs itself in now, at its nearest hero (it comes out
     * behind the hero's gun if there is room). Returns how many.
     */
    /**
     * « La Patineuse » (iteration 97): every Patineuse that is not already spinning starts a pirouette now, at her nearest
     * hero in sight (her star flies at the end of the spin). Returns how many.
     */
    /**
     * « Le Hérisson » (iteration 99): every Hérisson not rolled up yet rolls up now and rolls at its nearest hero (as if
     * hit: it loses its spines). Returns how many.
     */
    /**
     * « La Piñata » (iteration 100): every Piñata with more than one ring of fringes left is shaken as if hit (a spray of
     * sweets bursts out); pop: the nearest one to the heroes bursts for good instead (confetti, its crate drops). Returns how many.
     */
    pinata(pop = false) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      if (pop) {
        let best: Tank | undefined, bd = Infinity;
        for (const a of g.tanks) {
          if (!a.alive || a.kind !== 'pinata') continue;
          for (const h of g.tanks) if (h.alive && h.kind === 'player') { const d = Math.hypot(h.x - a.x, h.y - a.y); if (d < bd) { bd = d; best = a; } }
        }
        if (!best) return 0;
        best.hp = 1;
        best.buffs.invuln = 0;
        best.buffs.shield = false;
        const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
        g.killTank(best, hero);
        return best.alive ? 0 : 1;
      }
      for (const a of g.tanks) {
        if (!a.alive || a.kind !== 'pinata' || a.hp <= 1) continue;
        a.hp--;
        g.pinataSpray(a, false);
        n++;
      }
      return n;
    },
    /** « La Grande Piñata » (iteration 102): every Grande Piñata starts twirling now (a ring of sweets flies GP_WARN later). */
    gpRing() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.swing || !t.boss || t.boss.warn > 0 || t.chill !== undefined) continue;
        t.boss.volleyT = 0;
        n++;
      }
      return n;
    },
    /** « La Jonglerie » (iteration 129): every hero standing opens a « Jonglerie » crate (renewed). */
    juggle() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'player') continue;
        g.giveBonus(t, 'juggle');
        g.events.push(['bonus', t.x, t.y, BONUS_KINDS.indexOf('juggle'), t.id]);
        n++;
      }
      return n;
    },
    /** « Le Parapluie » (iteration 110): every hero standing gets the « Parapluie » bonus (renewed). */
    umbrella() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'player') continue;
        if (!t.buffs.umbrella) g.events.push(['bonus', t.x, t.y, BONUS_KINDS.indexOf('umbrella'), t.id]);
        t.buffs.umbrella = BONUS_INFO.umbrella.duration;
        n++;
      }
      return n;
    },
    /** And the downpour: every foe with a clear line to an umbrella hero within `reach` tiles fires a plain shell straight at it. */
    brollyVolley(reach = 12) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const f of g.tanks) {
        if (!f.alive || f.kind === 'player' || f.kind === 'fort' || f.team === 0) continue;
        let best: Tank | undefined, bd = reach;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player' || !h.buffs.umbrella) continue;
          const d = Math.hypot(h.x - f.x, h.y - f.y);
          if (d < bd && d > 3.5 && g.lineClear(f.x, f.y, h.x, h.y)) { best = h; bd = d; }
        }
        if (best && g.plainShell(f, Math.atan2(best.y - f.y, best.x - f.x))) n++;
      }
      return n;
    },
    /** « La Jonglerie » (iteration 129): every foe with a clear line to a juggling hero fires a plain shell at the ball that will be facing it (so it pops there). */
    juggleVolley(reach = 12) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const f of g.tanks) {
        if (!f.alive || f.kind === 'player' || f.kind === 'fort' || f.team === 0) continue;
        let best: Tank | undefined, bd = reach;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player' || !h.jug?.bonus || !g.jugBalls(h)) continue;
          const d = Math.hypot(h.x - f.x, h.y - f.y);
          if (d < bd && d > 3.5 && g.lineClear(f.x, f.y, h.x, h.y)) { best = h; bd = d; }
        }
        if (!best) continue;
        const h = best, j = h.jug!;
        // where will a ball be when the shell gets there? (a few rounds of guessing, with the hero's drift)
        let ax = h.x, ay = h.y;
        for (let k = 0; k < 4; k++) {
          const t = Math.max(0, Math.hypot(ax - f.x, ay - f.y) - f.r - 0.2) / BULLET_SPEED;
          const hx = h.x + h.vx * t, hy = h.y + h.vy * t, face = Math.atan2(f.y - hy, f.x - hx);
          let pick = 0, pd = 9;
          for (let i = 0; i < j.slots.length; i++) {
            if (!j.slots[i]) continue;
            const a = j.ph + JUG_SPIN * t + (i * Math.PI * 2) / j.slots.length;
            const dd = Math.abs(Math.atan2(Math.sin(a - face), Math.cos(a - face)));
            if (dd < pd) { pd = dd; pick = a; }
          }
          ax = hx + Math.cos(pick) * JUG_ORBIT; ay = hy + Math.sin(pick) * JUG_ORBIT;
        }
        if (g.plainShell(f, Math.atan2(ay - f.y, ax - f.x))) n++;
      }
      return n;
    },
    /** « L’Aimant de poche » (iteration 104): every hero standing gets the « Aimant de poche » bonus (renewed). */
    magnet() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'player') continue;
        if (!t.buffs.magnet) g.events.push(['bonus', t.x, t.y, BONUS_KINDS.indexOf('magnet'), t.id]);
        t.buffs.magnet = BONUS_INFO.magnet.duration;
        n++;
      }
      return n;
    },
    /** And the crossfire: every foe with a clear line to a magnet hero within `reach` tiles fires a plain shell straight at it. */
    magnetVolley(reach = 11) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const f of g.tanks) {
        if (!f.alive || f.kind === 'player' || f.kind === 'fort' || f.team === 0) continue;
        let best: Tank | undefined, bd = reach;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player' || !h.buffs.magnet) continue;
          const d = Math.hypot(h.x - f.x, h.y - f.y);
          if (d < bd && d > 3 && g.lineClear(f.x, f.y, h.x, h.y)) { best = h; bd = d; }
        }
        if (best && g.plainShell(f, Math.atan2(best.y - f.y, best.x - f.x))) n++;
      }
      return n;
    },
    /** And a crate or two drop a few tiles from a magnet hero, in a clear line: they slide to it across the floor. */
    magnetCrates(kinds: BonusKind[] = ['shield', 'turbo']) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || !h.buffs.magnet || n >= kinds.length) continue;
        for (let k = 0; k < 24 && n < kinds.length; k++) {
          const a = h.body + Math.PI / 2 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 12);
          const x = Math.floor(h.x + Math.cos(a) * 3.6) + 0.5, y = Math.floor(h.y + Math.sin(a) * 3.6) + 0.5;
          if (x < 1 || y < 1 || x > W - 1 || y > H - 1 || g.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty || !g.lineClear(h.x, h.y, x, y)) continue;
          if (g.tanks.some((o) => o.alive && Math.hypot(o.x - x, o.y - y) < 1.4)) continue;
          const c = g.spawnBonus(kinds[n]);
          if (!c) return n;
          c.x = x; c.y = y;
          n++;
          break;
        }
      }
      return n;
    },
    /** « La veillée » (iteration 113): dress the table for the holidays (or undress it), whatever the date. */
    festive(on = true) {
      renderer.setFestive(on);
      setMusicFestive(on);
      return renderer.festiveShown;
    },
    /** « Le Coucou » (iteration 124): fireworks over the table, whatever the date (the first one bursts at once). */
    newYear(on = true) {
      renderer.setNewYear(on, true);
      return on;
    },
    /** « Le Cadeau » (iteration 113): a gift drops a couple of tiles in front of each hero, in a clear line (one per hero, `max` in all). */
    gifts(max = 4) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || n >= max) continue;
        for (let k = 0; k < 24; k++) {
          const a = h.body + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 12);
          const x = Math.floor(h.x + Math.cos(a) * 2.2) + 0.5, y = Math.floor(h.y + Math.sin(a) * 2.2) + 0.5;
          if (x < 1 || y < 1 || x > W - 1 || y > H - 1 || g.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty || !g.lineClear(h.x, h.y, x, y)) continue;
          if (g.bonuses.some((c) => Math.hypot(c.x - x, c.y - y) < 1.2)) continue;
          const c = g.spawnBonus('gift');
          if (!c) return n;
          c.x = x; c.y = y;
          n++;
          break;
        }
      }
      return n;
    },
    /** And the hero nearest to each gift on the table drives over it: the paper tears. */
    giftGrab() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const c of g.bonuses) {
        if (c.dead || c.kind !== 'gift') continue;
        let best: Tank | undefined, bd = Infinity;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player') continue;
          const d = Math.hypot(h.x - c.x, h.y - c.y);
          if (d < bd) { best = h; bd = d; }
        }
        if (best) { c.x = best.x; c.y = best.y; n++; }
      }
      return n;
    },
    /** Every hero standing gets a shield bubble, as from a crate (the videos: the heroes last a long scene under the sweets). */
    heroShields() {
      let n = 0;
      for (const t of attract?.tanks ?? []) if (t.alive && t.kind === 'player' && !t.buffs.shield) { t.buffs.shield = true; attract!.events.push(['bonus', t.x, t.y, BONUS_KINDS.indexOf('shield'), t.id]); n++; }
      return n;
    },
    /**
     * « Le Clairon » (iteration 111): every Clairon with a hero in sight raises its bugle now (the charge sounds
     * BUGLE_WARN later, as in the room), whatever its timer says. Returns how many.
     */
    bugleCall() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.bugle || t.bugle.warn > 0) continue;
        t.bugle.t = 0;
        if (g.updateBugler(t)) n++;
      }
      return n;
    },
    /**
     * « Le Souffleur » (iteration 114): every Souffleur with a hero in a clear line fills its bellows now (the gust comes
     * BLOW_WARN later, as in the room), whatever its timer says; the nearest hero in sight is its foe. Returns how many.
     */
    glazierPane() {
      // « Le Vitrier » (iteration 116): every Vitrier looks for a pane to plant right now, whatever its timer says (as in
      // the room, it plants one only if it finds a shot to set up, or a foe to shield from). Returns how many planted.
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.glaze || t.glaze.aim > 0) continue;
        const before = t.glaze.set;
        t.glaze.t = 0;
        g.updateGlazier(t);
        if (t.glaze.set > before) n++;
      }
      return n;
    },
    /**
     * « Les tremplins » (iteration 125): every hero (or, with foes true, every enemy) with a ramp in a clear line fires
     * over it: a leap that hits a foe if it can, else any leap that hits no friend. Returns how many fired.
     */
    rampShot(foes = false) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || (t.kind === 'player') === foes) continue;
        const ang = g.rampShot(t, true);
        if (ang === undefined) continue;
        t.turret = ang;
        t.fireCd = 0;
        if (g.tryFire(t)) n++;
      }
      return n;
    },
    /**
     * « Les tonneaux » (iteration 118): every hero (or, with foes true, every enemy) with a powder keg in a clear line and
     * a foe beside it fires a real shell at the keg. When nobody has such a shot, the keg nearest to a foe of the heroes
     * is lit at once, as if shot. Returns how many kegs were aimed at (or lit).
     */
    kegShot(foes = false) {
      const g = attract;
      if (!g || !g.kegs) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || (t.kind === 'player') === foes) continue;
        const ang = g.kegShot(t);
        if (ang === undefined) continue;
        t.turret = ang;
        t.fireCd = 0;
        if (g.tryFire(t)) n++;
      }
      if (n || foes) return n;
      const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
      let best = -1, bd = Infinity;
      for (let i = 0; i < W * H; i++) {
        if (g.tiles[i] !== Tile.Keg || g.kegFuses.some((k) => k.cell === i)) continue;
        for (const e of g.tanks) {
          if (!e.alive || e.kind === 'player') continue;
          const d = Math.hypot(e.x - (i % W) - 0.5, e.y - Math.floor(i / W) - 0.5);
          if (d < bd) { bd = d; best = i; }
        }
      }
      if (best < 0) return 0;
      g.lightKeg(best, hero?.id ?? 0, 0.55, 1);
      return 1;
    },
    /**
     * « Le Perroquet » (iteration 119): every hero within earshot of a Perroquet fires a real shell, picked so that the
     * Perroquet's echo (the same shot from where it stands) hits another enemy first, or, with back true, comes back at
     * the hero itself (give it a shield first). Failing that, any shot that does not hit a friend. Returns how many fired.
     */
    /**
     * « Le Photographe » (iteration 120): every Photographe with a hero in a clear line poses now (the flash follows a
     * moment later, as in a game). Returns how many posed.
     */
    /** « Le Jongleur » (iteration 128): every Jongleur with a ball over its head throws one now, at a hero in a clear line if it has one (the ball flies off as it comes round). Returns how many throw. */
    juggleShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'juggler' || !g.jugBalls(t)) continue;
        let ang: number | undefined, any: number | undefined;
        for (const h of g.tanks) {
          if (!h.alive || h.team === t.team) continue;
          const a = Math.atan2(h.y - t.y, h.x - t.x);
          if (g.traceShot(t, a, t.spec.bounces).hit === h) { ang = a; break; }
        }
        for (let i = 0; ang === undefined && any === undefined && i < 24; i++) {
          const a = (i * Math.PI * 2) / 24;
          const hit = g.traceShot(t, a, t.spec.bounces).hit;
          if (!hit || hit.team !== t.team) any = a;
        }
        const aim = ang ?? any;
        if (aim === undefined) continue;
        t.turret = aim;
        t.fireCd = 0;
        if (g.tryFire(t)) n++;
      }
      return n;
    },
    /** « La Grande Tortue » (iteration 131): every hero with a Grande Tortue in a clear line fires straight at her (her dome sends it back; on her back, it hurts). Returns how many fired. */
    gtShoot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (const t of g.tanks) {
          if (!t.alive || !t.gt) continue;
          const a = Math.atan2(t.y - h.y, t.x - h.x);
          if (g.traceShot(h, a, 0).len < Math.hypot(t.x - h.x, t.y - h.y) - t.r - 0.3) continue; // a wall in the way
          h.turret = a;
          h.fireCd = 0;
          if (g.tryFire(h)) n++;
          break;
        }
      }
      return n;
    },
    /** Every Grande Tortue with a foe in sight stops now, « Ponte ! », and lays her eggs GT_WARN later. Returns how many. */
    gtLay() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.gt || !t.boss || t.boss.warn > 0 || t.turtle!.flip > 0) continue;
        t.boss.volleyT = 0;
        n++;
      }
      return n;
    },
    /** The freshest egg of each Grande Tortue bursts (as if a hero's shell had struck it): she is thrown on her back if it lies under her. */
    gtEggPop() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.gt) continue;
        const egg = g.mines.filter((m) => !m.dead && m.egg && m.owner === t.id && m.fuse < 0).sort((a, b) => a.t - b.t)[0];
        const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
        if (!egg) continue;
        if (hero) egg.by = hero.id;
        egg.fuse = 0.05;
        n++;
      }
      return n;
    },
    /** And a hero's hit in her back: one hit point off; pop: she falls (her eggs hatch, a crate drops). */
    gtHit(pop = false) {
      const g = attract;
      if (!g) return 0;
      const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.gt) continue;
        if (pop) t.hp = 1;
        t.buffs.invuln = 0;
        t.buffs.shield = false;
        g.killTank(t, hero);
        n++;
      }
      return n;
    },
    /** « La Tortue » (iteration 130): every hero with a Tortue in a clear line fires straight at it (it hides and the shell glances back, or, just out or on its back, it is hit). Returns how many fired. */
    turtleShoot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (const t of g.tanks) {
          if (!t.alive || t.kind !== 'turtle') continue;
          const a = Math.atan2(t.y - h.y, t.x - h.x);
          if (g.traceShot(h, a, 0).hit !== t) continue;
          h.turret = a;
          h.fireCd = 0;
          if (g.tryFire(h)) n++;
          break;
        }
      }
      return n;
    },
    /** « La Tortue » (iteration 130): beside every Tortue hiding in its shell, the nearest hero's mine goes off at once (it is thrown on its back). Returns how many blew. */
    turtleMine() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.turtle || !(t.turtle.hide > 0)) continue;
        const hero = g.tanks.filter((h) => h.alive && h.kind === 'player').sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y))[0];
        if (!hero || Math.hypot(hero.x - t.x, hero.y - t.y) < 2.6) continue; // never in the hero's own face
        const a = Math.atan2(hero.y - t.y, hero.x - t.x);
        g.mines.push({ id: 950000 + g.tick * 8 + n, owner: hero.id, team: hero.team, x: t.x + Math.cos(a) * 0.75, y: t.y + Math.sin(a) * 0.75, t: 0, fuse: 0.05, dead: false });
        n++;
      }
      return n;
    },
    /** « Le Jongleur » (iteration 128): every hero with a Jongleur in a clear line fires straight at it (its juggling often pops the shell). Returns how many fired. */
    juggleShoot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (const t of g.tanks) {
          if (!t.alive || t.kind !== 'juggler') continue;
          const a = Math.atan2(t.y - h.y, t.x - h.x);
          if (g.traceShot(h, a, 0).hit !== t) continue;
          h.turret = a;
          h.fireCd = 0;
          if (g.tryFire(h)) n++;
          break;
        }
      }
      return n;
    },
    /** « Le Prisme » (iteration 126): every Prisme fires now a shell that banks off a wall and splits (at a hero if it can). Returns how many fired. */
    prismShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || t.kind !== 'prism') continue;
        const ang = g.prismAim(t);
        if (ang === undefined) continue;
        t.turret = ang;
        t.fireCd = 0;
        if (g.tryFire(t)) n++;
      }
      return n;
    },
    /** « Le Plieur » (iteration 122): every Plieur with a hero in reach folds a plane now (it flies off a moment later, as in a game). Returns how many fold. */
    foldNow() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.fold || t.fold.warn > 0) continue;
        t.fold.t = 0;
        if (g.updateFold(t)) n++;
      }
      return n;
    },
    photoPose() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.photo || t.photo.warn > 0 || t.photo.wind > 0) continue;
        t.photo.t = 0;
        if (g.updatePhoto(t)) n++;
      }
      return n;
    },
    /** « Le Photographe » (iteration 120): every hero with a posing Photographe in a clear line shoots it (the picture never comes). Returns how many fired. */
    photoShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || h.chill !== undefined) continue;
        const c = g.tanks.find((t) => t.alive && t.photo && t.photo.warn > 0 && g.lineClear(h.x, h.y, t.x, t.y));
        if (!c) continue;
        const ang = Math.atan2(c.y - h.y, c.x - h.x);
        h.turret = ang;
        if (h.ai) h.ai.aim = ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    parrotShot(back = false) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const p = g.tanks.find((t) => t.alive && t.parrot && !t.parrot.echoes.length && t.parrot.rest <= 0 && Math.hypot(t.x - h.x, t.y - h.y) < PARROT_EAR);
        if (!p) continue;
        let best: number | undefined, plain: number | undefined;
        for (let k = 0; k < 96 && best === undefined; k++) {
          const ang = (k / 96) * Math.PI * 2;
          const mine = castRicochet(g.tiles, h.x + Math.cos(ang) * 0.5, h.y + Math.sin(ang) * 0.5, ang, h.spec.bounces, 30);
          if (mine.some((s, i) => g.tanks.some((o) => o.alive && o.team === h.team && (o !== h || i > 0) && segCircle(s, o.x, o.y, o.r + 0.1) >= 0))) continue;
          plain ??= ang;
          const echo = castRicochet(g.tiles, p.x + Math.cos(ang) * 0.5, p.y + Math.sin(ang) * 0.5, ang, p.spec.bounces, 30);
          let hit: (typeof g.tanks)[number] | undefined, near = Infinity;
          for (const s of echo) {
            for (const o of g.tanks) {
              if (!o.alive || o === p) continue;
              const u = segCircle(s, o.x, o.y, o.r + 0.05);
              if (u >= 0 && u < near) { near = u; hit = o; }
            }
            if (hit) break;
          }
          if (hit && (back ? hit === h : hit.team === p.team)) best = ang;
        }
        const ang = best ?? plain;
        if (ang === undefined) continue;
        h.turret = ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    /** « Le Vitrier » (iteration 116): the hero nearest to a Vitrier with panes on the table knocks it out (all its panes shatter). Returns how many fell. */
    glazierDown() {
      const g = attract;
      if (!g) return 0;
      const v = g.tanks.find((t) => t.alive && t.glaze && t.glaze.panes.length > 0);
      const hero = g.tanks.find((t) => t.alive && t.kind === 'player');
      if (!v || !hero) return 0;
      v.buffs.shield = false;
      g.killTank(v, hero);
      return 1;
    },
    blowerFill() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.blow || t.blow.warn > 0 || t.blow.blow > 0) continue;
        let best: typeof t | undefined, bd = 11;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player' || !g.lineClear(t.x, t.y, h.x, h.y)) continue;
          const d = Math.hypot(h.x - t.x, h.y - t.y);
          if (d < bd) { bd = d; best = h; }
        }
        if (!best) continue;
        t.blow.warn = 0.75;
        t.blow.foe = best.id;
        t.blow.dir = t.turret;
        g.events.push(['gust', Math.round(t.x * 100) / 100, Math.round(t.y * 100) / 100, 0, t.id, Math.atan2(best.y - t.y, best.x - t.x)]);
        n++;
      }
      return n;
    },
    /** « Le Souffleur » (iteration 114): every hero with a blowing Souffleur in a clear line fires straight down its horn (the shell turns round). Returns how many fired. */
    blowerShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const c = g.tanks.find((t) => t.alive && t.blow && (t.blow.blow > 0 || t.blow.warn > 0) && g.lineClear(h.x, h.y, t.x, t.y));
        if (!c) continue;
        const ang = Math.atan2(c.y - h.y, c.x - h.x);
        h.turret = ang;
        if (h.ai) h.ai.aim = ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    /** « Le Clairon » (iteration 111): every hero with a Clairon in a clear line shoots it (« Couac ! »). Returns how many fired. */
    /** « Les chaises musicales » (iteration 117): the music stops now (the stools pop up). Returns 1 if it did. */
    /** « Le cache-cache » (iteration 123): the count ends now (the hunt starts). Returns 1 if it did. */
    hideGo() {
      const h = attract?.hide;
      if (!h || h.phase !== 0) return 0;
      h.t = 0.01;
      const c = attract!.tankById(h.first);
      if (c && c.chill !== undefined) c.chill = 0.02;
      return 1;
    },
    /** A seeker turns its lantern on the nearest hider it has a clear line to (to film a find). Returns 1 if one did. */
    hideFind() {
      const g = attract;
      const h = g?.hide;
      if (!g || !h || h.phase !== 1) return 0;
      let best: [Tank, Tank, number] | undefined;
      for (const k of g.tanks) {
        if (!k.alive || !h.seekers.includes(k.id) || k.chill !== undefined) continue;
        for (const o of g.tanks) {
          if (!o.alive || o.kind !== 'player' || h.seekers.includes(o.id)) continue;
          const d = Math.hypot(o.x - k.x, o.y - k.y);
          if (d < 5.2 && g.lineClear(k.x, k.y, o.x, o.y) && (!best || d < best[2])) best = [k, o, d];
        }
      }
      if (!best) {
        // nobody in a clear line: the hider nearest a seeker slips out of its hiding place into the open, a few tiles in front of it (the videos)
        const k = g.tanks.find((t) => t.alive && h.seekers.includes(t.id) && t.chill === undefined);
        const hiders = g.tanks.filter((o) => o.alive && o.kind === 'player' && !h.seekers.includes(o.id));
        if (!k || !hiders.length) return 0;
        const o = hiders.reduce((a, b) => (Math.hypot(a.x - k.x, a.y - k.y) <= Math.hypot(b.x - k.x, b.y - k.y) ? a : b));
        for (let tries = 0; tries < 40 && !best; tries++) {
          const a = k.turret + (Math.random() - 0.5) * (tries < 20 ? 0.6 : 6.28), d = 2 + Math.random() * 2;
          const x: number = k.x + Math.cos(a) * d, y: number = k.y + Math.sin(a) * d;
          const c = Math.floor(y) * W + Math.floor(x);
          if (x < 0.5 || y < 0.5 || x > W - 0.5 || y > H - 0.5 || g.tiles[c] !== Tile.Empty || !g.lineClear(k.x, k.y, x, y)) continue;
          o.x = Math.floor(x) + 0.5; o.y = Math.floor(y) + 0.5;
          best = [k, o, d];
        }
        if (!best) return 0;
      }
      const [k, o] = best;
      const ang = Math.atan2(o.y - k.y, o.x - k.x);
      k.turret = ang;
      if (k.ai) { k.ai.aim = ang; k.ai.goal = Math.floor(o.y) * W + Math.floor(o.x); k.ai.path = []; }
      if (o.ai) { o.chill = 1.6; o.dizzy = true; } // caught napping (the videos)
      return 1;
    },
    chairStop() {
      const c = attract?.chairs;
      if (!c || c.phase !== 0) return 0;
      c.t = 0.01;
      return 1;
    },
    /** And a tank with a clear line to a seated rival fires at it: off the cushion! Returns how many shots went. */
    chairKnock() {
      const g = attract;
      const c = g?.chairs;
      if (!g || !c || c.phase !== 1) return 0;
      let n = 0;
      for (const ch of c.chairs) {
        if (!ch.by || n) continue;
        const h = g.tanks.find((t) => t.alive && t.kind === 'player' && t.id !== ch.by && t.chill === undefined && !c.chairs.some((o) => o.by === t.id) && g.lineClear(t.x, t.y, ch.x, ch.y));
        if (!h) continue;
        const ang = Math.atan2(ch.y - h.y, ch.x - h.x);
        h.turret = ang;
        if (h.ai) h.ai.aim = ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    bugleShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const c = g.tanks.find((t) => t.alive && t.bugle && g.lineClear(h.x, h.y, t.x, t.y));
        if (!c) continue;
        const ang = Math.atan2(c.y - h.y, c.x - h.x);
        h.turret = ang;
        if (h.ai) h.ai.aim = ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    /**
     * « Le Farceur » (iteration 108): every Farceur leaves a surprise box now, a little behind itself (on bare floor, clear
     * of the other boxes, mines and crates). Returns how many.
     */
    jesterBox() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.jest) continue;
        for (const back of [0.9, 0.5, 1.4, 0]) {
          const x = t.x - Math.cos(t.body) * back, y = t.y - Math.sin(t.body) * back;
          if (g.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty) continue;
          if (g.mines.some((m) => !m.dead && Math.hypot(m.x - x, m.y - y) < 1) || g.bonuses.some((c) => !c.dead && Math.hypot(c.x - x, c.y - y) < 1)) continue;
          g.mines.push({ id: 940000 + g.tick * 8 + n, owner: t.id, team: t.team, x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, t: 0, fuse: -1, dead: false, box: Math.floor(Math.random() * 4) });
          g.events.push(['jester', Math.round(x * 100) / 100, Math.round(y * 100) / 100, 0, t.id]);
          t.jest.t = 4;
          n++;
          break;
        }
      }
      return n;
    },
    /**
     * « Le Farceur » (iteration 108): the hero nearest to a surprise box drives into it (the box slides into its path, a
     * little ahead of it): it springs, « Surprise ! ». With a shield bubble (see heroShields), the hero lives. Returns 1 or 0.
     */
    boxTrap() {
      const g = attract;
      if (!g) return 0;
      let best: { h: (typeof g.tanks)[number]; m: (typeof g.mines)[number]; d: number } | undefined;
      for (const m of g.mines) {
        if (m.dead || m.box === undefined || m.fuse >= 0) continue;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player') continue;
          const d = Math.hypot(h.x - m.x, h.y - m.y);
          if (!best || d < best.d) best = { h, m, d };
        }
      }
      if (!best) return 0;
      const { h, m } = best;
      const x = h.x + Math.cos(h.body) * (h.r + 0.2), y = h.y + Math.sin(h.body) * (h.r + 0.2);
      if (g.tiles[Math.floor(y) * W + Math.floor(x)] === Tile.Empty) { m.x = Math.round(x * 100) / 100; m.y = Math.round(y * 100) / 100; }
      else { m.x = Math.round(h.x * 100) / 100; m.y = Math.round(h.y * 100) / 100; }
      m.t = Math.max(m.t, 1); // armed: it springs at the next step
      return 1;
    },
    /** « Le Farceur » (iteration 108): every hero with a surprise box in clear sight (and not too close) shoots it. Returns how many fired. */
    boxShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const m = g.mines.filter((b) => !b.dead && b.box !== undefined && b.fuse < 0 && Math.hypot(b.x - h.x, b.y - h.y) > 2.2 && g.lineClear(h.x, h.y, b.x, b.y)).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0];
        if (!m) continue;
        const ang = Math.atan2(m.y - h.y, m.x - h.x);
        h.turret = ang;
        if (h.ai) h.ai.aim = ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    /** « Le Traîneau » (iteration 115): every Traîneau rings its bells now (it sets off on its round SL_WARN later). */
    /** « Le Coucou » (iteration 124): every Coucou's clock jumps to `hour` − 1, so the next tick (now) shows `hour` (3, 6, 9: its bird sings; 12: midnight). */
    ckHour(hour = 3) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.clock || !t.boss || t.boss.warn > 0) continue;
        t.clock.hour = ((hour + 10) % 12) + 1;
        t.clock.t = 0;
        t.buffs.invuln = 2; // the video: no stray shell sets the clock back before the bird sings
        n++;
      }
      return n;
    },
    /** And a hero's hit: one hit point off, its clock set back two hours (and its bird shut in); pop: it falls. */
    ckHit(pop = false) {
      const g = attract;
      if (!g) return 0;
      const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.clock) continue;
        if (pop) t.hp = 1;
        t.buffs.invuln = 0;
        t.buffs.shield = false;
        g.killTank(t, hero);
        n++;
      }
      return n;
    },
    slRound() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.sled || !t.boss || t.boss.warn > 0 || t.sled.run > 0 || t.chill !== undefined) continue;
        t.boss.volleyT = 0;
        n++;
      }
      return n;
    },
    /** And a hero's hit costs it a third of its hit points (a real Cadeau tumbles out); pop: it falls, its sack bursts. */
    slHit(pop = false) {
      const g = attract;
      if (!g) return 0;
      const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.sled) continue;
        t.hp = pop ? 1 : Math.max(2, t.maxHp - Math.floor((t.sled.prizes + 1) * t.maxHp / 3) + 1);
        t.buffs.invuln = 0;
        t.buffs.shield = false;
        g.killTank(t, hero);
        n++;
      }
      return n;
    },
    /** « Le Grand Bonhomme » (iteration 107): every Grand Bonhomme raises its arms now (a fan of snowballs flies GB_WARN later). */
    gbFan() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.gsnow || !t.boss || t.boss.warn > 0 || t.chill !== undefined) continue;
        t.boss.volleyT = 0;
        n++;
      }
      return n;
    },
    /** And a hero's hit knocks its top ball off (it rolls at the nearest hero, a crate falls); pop: the last ball falls, it melts. */
    gbHit(pop = false) {
      const g = attract;
      if (!g) return 0;
      const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.gsnow) continue;
        t.hp = pop ? 1 : Math.max(2, Math.floor(((t.gsnow.balls - 1) * t.maxHp) / 3) + 1);
        t.buffs.invuln = 0;
        t.buffs.shield = false;
        g.killTank(t, hero);
        n++;
      }
      return n;
    },
    /** « La Grande Piñata »: a hero's hit lands on it (sweets, and a crate every third); pop: it bursts. */
    gpHit(pop = false) {
      const g = attract;
      if (!g) return 0;
      const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.swing) continue;
        if (pop) t.hp = 1;
        t.buffs.invuln = 0;
        g.killTank(t, hero);
        n++;
      }
      return n;
    },
    /**
     * « Le Bonhomme » (iteration 105): every disguised Bonhomme bursts out of its snowman now (as if a hero came close);
     * hide: every Bonhomme out starts packing a new snowman round itself instead. Returns how many.
     */
    snowguy(hide = false) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.snowy || a.chill !== undefined) continue;
        if (!hide && a.snowy.phase === 0) { g.unmask(a); n++; }
        else if (hide && a.snowy.phase === 1) {
          a.snowy.phase = 2;
          a.snowy.t = 1.6;
          a.vx = a.vy = 0;
          g.events.push(['snowguy', Math.round(a.x * 100) / 100, Math.round(a.y * 100) / 100, 1, a.id]);
          n++;
        }
      }
      return n;
    },
    hog() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.hog || a.hog.curl > 0 || a.chill !== undefined) continue;
        if (a.hp > 1) a.hp--;
        g.curlUp(a);
        n++;
      }
      return n;
    },
    skate() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.skate || a.skate.spin > 0 || a.chill !== undefined) continue;
        a.skate.t = 0;
        if (g.updateSkate(a)) n++;
      }
      return n;
    },
    scarab() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.scarab || a.scarab.phase !== 0 || a.chill !== undefined) continue;
        a.scarab.t = 0;
        if (g.updateScarab(a)) n++;
      }
      return n;
    },
    roo() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.roo || a.chill !== undefined || g.ownBullets(a) >= a.spec.maxBullets) continue;
        let arc = g.rooArc(a);
        if (!arc) {
          const hero = g.tanks.filter((t) => t.alive && t.kind === 'player').map((t) => ({ t, d: Math.hypot(t.x - a.x, t.y - a.y) })).filter((o) => o.d <= BOOM_MAX && o.d >= 2).sort((p, q) => p.d - q.d)[0];
          if (!hero) continue;
          arc = { aim: Math.atan2(hero.t.y - a.y, hero.t.x - a.x), side: a.roo.side, reach: hero.d, foe: hero.t.id };
        }
        a.fireCd = 0;
        if (g.rooThrow(a, arc)) n++;
      }
      return n;
    },
    /**
     * « Le yo-yo de poche » (iteration 81): every hero gets the « Yo-yo » bonus (renewed) and, if its yo-yo is home, throws
     * it now along the clear line that strings the most foes within reach (the nearest first on a tie).
     */
    pocketYoyo() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        h.buffs.yoyo = Math.max(h.buffs.yoyo ?? 0, BONUS_INFO.yoyo.duration);
        if (g.bullets.some((b) => b.yoyo && b.owner === h.id && !b.dead)) continue;
        let best: { ang: number; score: number } | undefined;
        for (const f of g.tanks) {
          if (!f.alive || f.team === h.team) continue;
          const d = Math.hypot(f.x - h.x, f.y - h.y);
          if (d > YOYO_REACH + 0.6 || !g.lineClear(h.x, h.y, f.x, f.y)) continue;
          const ang = Math.atan2(f.y - h.y, f.x - h.x), ux = Math.cos(ang), uy = Math.sin(ang);
          let strung = 0;
          for (const o of g.tanks) {
            if (!o.alive || o.team === h.team) continue;
            const along = (o.x - h.x) * ux + (o.y - h.y) * uy, side = Math.abs((o.y - h.y) * ux - (o.x - h.x) * uy);
            if (along > 0 && along < YOYO_REACH + 0.6 && side < o.r + 0.15) strung++;
          }
          const score = strung * 10 - d;
          if (!best || score > best.score) best = { ang, score };
        }
        if (!best) continue;
        h.turret = best.ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    /** And a crate fetched: a crate drops in a clear line a few tiles from a hero, who hooks it with its yo-yo a moment later. */
    yoyoHook(kind: BonusKind = 'shield') {
      const g = attract;
      if (!g) return false;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player' || g.bullets.some((b) => b.yoyo && b.owner === h.id && !b.dead)) continue;
        for (let k = 0; k < 24; k++) {
          const a = h.turret + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 12);
          const x = Math.floor(h.x + Math.cos(a) * 3.6) + 0.5, y = Math.floor(h.y + Math.sin(a) * 3.6) + 0.5;
          if (x < 1 || y < 1 || x > W - 1 || y > H - 1 || g.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty || !g.lineClear(h.x, h.y, x, y)) continue;
          if (g.tanks.some((o) => o.alive && o !== h && Math.hypot(o.x - x, o.y - y) < 1.2)) continue;
          const c = g.spawnBonus(BONUS_KINDS.includes(kind) ? kind : 'shield');
          if (!c) return false;
          c.x = x; c.y = y;
          h.buffs.yoyo = Math.max(h.buffs.yoyo ?? 0, BONUS_INFO.yoyo.duration);
          if (h.ai) { h.ai.path = []; h.ai.pathT = 1; }
          setTimeout(() => {
            if (attract !== g || !h.alive || c.dead || c.hook !== undefined) return;
            h.turret = Math.atan2(c.y - h.y, c.x - h.x);
            h.fireCd = 0;
            g.tryFire(h);
          }, 700);
          return true;
        }
      }
      return false;
    },
    /**
     * « Le Pêcheur » (iteration 74): every Pêcheur casts a net now, straight at its nearest hero in a clear line, with a little lead on where that hero is driving.
     */
    cast() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const a of g.tanks) {
        if (!a.alive || !a.fish || a.chill !== undefined) continue;
        const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player' && t.chill === undefined);
        if (!heroes.length) break;
        const dist = (t: { x: number; y: number }) => Math.hypot(t.x - a.x, t.y - a.y);
        const clear = heroes.filter((h) => g.lineClear(a.x, a.y, h.x, h.y));
        if (!clear.length) continue; // a net does not bounce: no straight line, no net
        const h = clear.reduce((p, q) => (dist(p) <= dist(q) ? p : q));
        const lead = Math.min(0.8, dist(h) / NET_SPEED) * 0.6;
        a.turret = Math.atan2(h.y + Math.sin(h.body) * lead - a.y, h.x + Math.cos(h.body) * lead - a.x);
        a.fireCd = 0;
        if (g.castNet(a)) n++;
      }
      return n;
    },
    /** « Le Chalutier » (iteration 75): every Chalutier sounds its horn now (the fan of nets follows), or sets off on a sweep. */
    /** For the videos: every boss on the table gets that many hit points (so a scene lasts long enough to show it off). */
    toughen(hp: number, kind?: string) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      // (iteration 86: or every tank of one kind, so the newcomer of the video lasts the scene)
      for (const t of g.tanks) if (t.alive && (kind ? t.kind === kind : t.boss)) { g.setHp(t, hp, hp); n++; }
      return n;
    },
    /** « Le Chasse-neige » (iteration 84): every Chasse-neige that is driving picks its lane now (it revs, then charges). */
    plow() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.plow || t.plow.phase !== 0) continue;
        t.plow.t = 0;
        n++;
      }
      return n;
    },
    haul(sweep = false) {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const t of g.tanks) {
        if (!t.alive || !t.trawl || !t.boss || t.boss.warn > 0) continue;
        if (sweep) t.trawl.sweepT = 0; else t.boss.volleyT = 0;
        n++;
      }
      return n;
    },
    /** « Le Ferrailleur »: a hero with a clear shot fires at every Ferrailleur carrying a mine (« Patatras ! »). */
    scrapShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const s of g.tanks) {
        if (!s.alive || !s.crane?.held) continue;
        const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player' && g.lineClear(t.x, t.y, s.x, s.y)).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y));
        const h = heroes.find((t) => Math.hypot(t.x - s.x, t.y - s.y) > (s.crane!.held ?? 1.55) + 0.8) ?? heroes[0];
        if (!h) continue;
        const ang = Math.atan2(s.y - h.y, s.x - h.x);
        h.turret = ang;
        if (h.ai) h.ai.aim = ang;
        h.fireCd = 0;
        if (g.tryFire(h)) n++;
      }
      return n;
    },
    /** « Le Meunier » (iteration 64): every Meunier throws a sack of flour now, onto its most exposed friend (or at its own feet). */
    flourShot() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const s of g.tanks) {
        if (!s.alive || !s.flour) continue;
        const a = g.flourFriend(s) ?? s;
        g.throwSack(s, a.x, a.y);
        s.flour.warn = 0;
        s.flour.t = 4;
        n++;
      }
      return n;
    },
    /** « Le Spectre » (iteration 56): every Spectre fires now, straight through a wall, at the nearest hero hidden behind it. */
    spook() {
      const g = attract;
      if (!g) return 0;
      let n = 0;
      for (const s of g.tanks) {
        if (!s.alive || s.kind !== 'spectre') continue;
        let best: { ang: number; d: number } | undefined;
        for (const h of g.tanks) {
          if (!h.alive || h.team === s.team) continue;
          const ang = Math.atan2(h.y - s.y, h.x - s.x), d = Math.hypot(h.x - s.x, h.y - s.y);
          const seg = castRicochet(g.tiles, s.x, s.y, ang, 0, 45, false)[0];
          if (!seg || Math.hypot(seg.x1 - seg.x0, seg.y1 - seg.y0) > d - h.r) continue; // in plain sight: no wall to go through
          if (g.traceShot(s, ang, 0).hit !== h) continue;
          if (!best || d < best.d) best = { ang, d };
        }
        if (!best) continue;
        s.turret = best.ang;
        if (s.ai) s.ai.aim = best.ang;
        s.fireCd = 0;
        if (g.tryFire(s)) n++;
      }
      return n;
    },
    /** « Les bonshommes de neige » (iteration 53): a hero fires straight at the nearest snowman in its line (its head flies off). */
    snowShot() {
      const g = attract;
      if (!g) return 0;
      let best: { h: Tank; ang: number; d: number } | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (let c = 0; c < W * H; c++) {
          if (!isSnowman(g.tiles[c])) continue;
          const x = (c % W) + 0.5, y = Math.floor(c / W) + 0.5, d = Math.hypot(x - h.x, y - h.y);
          if (d > 9 || (best && d >= best.d)) continue;
          const ang = Math.atan2(y - h.y, x - h.x);
          const res = g.traceShot(h, ang, 0);
          if (res.hit) continue;
          const end = h.r + 0.22 + res.len + 0.2;
          if (Math.floor(h.y + Math.sin(ang) * end) * W + Math.floor(h.x + Math.cos(ang) * end) !== c) continue; // something else in the way
          best = { h, ang, d };
        }
      }
      if (!best) return 0;
      const keep = best.h.turret;
      best.h.turret = best.ang;
      best.h.fireCd = 0;
      const fired = g.tryFire(best.h);
      best.h.turret = keep;
      return fired ? 1 : 0;
    },
    /**
     * « Les dominos » (iteration 79): a hero knocks over the end of the domino line that points at an enemy (or the
     * longest one), straight down the line, as if its shell had just hit it (the number of dominoes in that line, 0 if none).
     */
    domino() {
      const g = attract;
      if (!g || !g.dominos) return 0;
      const hero = g.tanks.find((h) => h.alive && h.kind === 'player');
      if (!hero) return 0;
      let best: { cell: number; dir: number; score: number; len: number } | undefined;
      for (let i = 0; i < W * H; i++) {
        if (g.tiles[i] !== Tile.Domino) continue;
        for (let dir = 0; dir < 4; dir++) {
          const [dx, dy] = DOMINO_DIRS[dir];
          const px = (i % W) - dx, py = Math.floor(i / W) - dy;
          if (px >= 0 && py >= 0 && px < W && py < H && g.tiles[py * W + px] === Tile.Domino) continue; // not the end of its line
          let x = i % W, y = Math.floor(i / W), len = 0;
          while (x >= 0 && y >= 0 && x < W && y < H && g.tiles[y * W + x] === Tile.Domino) { x += dx; y += dy; len++; }
          if (len < 2) continue;
          const foe = g.tanks.some((t) => t.alive && t.team !== hero.team && Math.floor(t.x) === x && Math.floor(t.y) === y);
          const score = len + (foe ? 100 : 0);
          if (!best || score > best.score) best = { cell: i, dir, score, len };
        }
      }
      if (!best) return 0;
      g.toppleDomino(best.cell, best.dir, hero.id, 1);
      return best.len;
    },
    /**
     * « Les haies » (iteration 85): a hero with a clear shot fires into a hedge, the one hiding an enemy first (else the
     * nearest), trimming it (1 if a shell flies).
     */
    hedgeShot() {
      const g = attract;
      if (!g || !g.hedges) return 0;
      let best: { h: Tank; ang: number; score: number } | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (let c = 0; c < W * H; c++) {
          if (g.tiles[c] !== Tile.Hedge) continue;
          const cx = (c % W) + 0.5, cy = Math.floor(c / W) + 0.5, d = Math.hypot(cx - h.x, cy - h.y);
          if (d < 1.5 || d > 11) continue;
          const foe = g.tanks.some((t) => t.alive && t.team !== h.team && Math.floor(t.x) + Math.floor(t.y) * W === c);
          const score = (foe ? 100 : 0) - d;
          if (best && score <= best.score) continue;
          const ang = Math.atan2(cy - h.y, cx - h.x);
          const res = g.traceShot(h, ang, 0);
          if (res.hit) continue;
          const end = h.r + 0.22 + res.len + 0.25;
          if (Math.floor(h.y + Math.sin(ang) * end) * W + Math.floor(h.x + Math.cos(ang) * end) !== c) continue; // something else in the way
          best = { h, ang, score };
        }
      }
      if (!best) return 0;
      const keep = best.h.turret;
      best.h.turret = best.ang;
      best.h.fireCd = 0;
      const fired = g.tryFire(best.h);
      best.h.turret = keep;
      return fired ? 1 : 0;
    },
    /** « Le phare » (iteration 73): every lighthouse's beam jumps to just short of its nearest hero, so that it sweeps over it a moment later (how many). */
    beamHero() {
      const g = attract;
      if (!g || !g.beacons.length) return 0;
      let n = 0;
      for (const bc of g.beacons) {
        let best: Tank | undefined, bd = Infinity;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player') continue;
          const d = Math.hypot(h.x - bc.x, h.y - bc.y);
          if (d > 1 && d < 10.5 && d < bd) { bd = d; best = h; }
        }
        if (!best) continue;
        bc.a = Math.atan2(best.y - bc.y, best.x - bc.x) - bc.dir * 0.55;
        n++;
      }
      return n;
    },
    /** « Le phare » (iteration 73): the hero with a clear shot at a lighthouse fires into its tower, turning its lantern round (1 if a shell flies). */
    beaconShot() {
      const g = attract;
      if (!g || !g.beacons.length) return 0;
      let best: { h: Tank; ang: number; d: number } | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (const bc of g.beacons) {
          const c = bc.cell, d = Math.hypot(bc.x - h.x, bc.y - h.y);
          if (d > 12 || (best && d >= best.d)) continue;
          for (const off of [0, 0.25, -0.25]) {
            const ang = Math.atan2(bc.y + off - h.y, bc.x - off - h.x);
            const res = g.traceShot(h, ang, 0);
            if (res.hit) continue;
            const end = h.r + 0.22 + res.len + 0.2;
            if (Math.floor(h.y + Math.sin(ang) * end) * W + Math.floor(h.x + Math.cos(ang) * end) !== c) continue; // something else in the way
            best = { h, ang, d };
            break;
          }
        }
      }
      if (!best) return 0;
      const keep = best.h.turret;
      best.h.turret = best.ang;
      best.h.fireCd = 0;
      const fired = g.tryFire(best.h);
      best.h.turret = keep;
      return fired ? 1 : 0;
    },
    /** « Les réverbères » (iteration 62): the hero nearest to a lit street lamp shoots its globe out (1 if a shell flies). */
    lampShot() {
      const g = attract;
      if (!g) return 0;
      let best: { h: Tank; ang: number; d: number } | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (const c of g.lamps) {
          if (g.tiles[c] !== Tile.Lamp) continue;
          const x = (c % W) + 0.5, y = Math.floor(c / W) + 0.5, d = Math.hypot(x - h.x, y - h.y);
          if (d > 11 || (best && d >= best.d)) continue;
          const ang = Math.atan2(y - h.y, x - h.x);
          const res = g.traceShot(h, ang, 0);
          if (res.hit) continue;
          const end = h.r + 0.22 + res.len + 0.2;
          if (Math.floor(h.y + Math.sin(ang) * end) * W + Math.floor(h.x + Math.cos(ang) * end) !== c) continue; // something else in the way
          best = { h, ang, d };
        }
      }
      if (!best) return 0;
      const keep = best.h.turret;
      best.h.turret = best.ang;
      best.h.fireCd = 0;
      const fired = g.tryFire(best.h);
      best.h.turret = keep;
      return fired ? 1 : 0;
    },
    /** « Les moulins » (iteration 63): the hero with the clearest shot at a windmill fires into its sails (1 if a shell flies). */
    millShot() {
      const g = attract;
      if (!g || !g.mills.length) return 0;
      let best: { h: Tank; ang: number; d: number } | undefined;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        for (const m of g.mills) {
          const d = Math.hypot(m.x - h.x, m.y - h.y);
          if (d < 2.6 || d > 12 || (best && d >= best.d)) continue;
          for (const side of [1, -1]) {
            // aim beside the tower, through the circle of the sails
            const ang = Math.atan2(m.y - h.y, m.x - h.x) + side * Math.asin(Math.min(0.9, 1.05 / d));
            const segs = castRicochet(g.tiles, h.x, h.y, ang, 0, d + 1);
            const s0 = segs[0];
            if (!s0 || Math.hypot(s0.x1 - s0.x0, s0.y1 - s0.y0) < d - 1.4) continue; // a wall before the sails
            best = { h, ang, d };
            break;
          }
        }
      }
      if (!best) return 0;
      const keep = best.h.turret;
      best.h.turret = best.ang;
      best.h.fireCd = 0;
      const fired = g.tryFire(best.h);
      best.h.turret = keep;
      return fired ? 1 : 0;
    },
    /**
     * « Le Grand Moulin » (iteration 65): a flour thrower (the Grand Moulin or a Meunier) throws a sack toward the
     * nearest hero in a clear line, and that hero fires straight back along the same line: the shell bursts the sack in
     * the air, « En plein vol ! ». Returns 1 when it is on its way.
     */
    sackShot() {
      const g = attract;
      if (!g) return 0;
      let best: { s: Tank; h: Tank; d: number } | undefined;
      for (const s of g.tanks) {
        if (!s.alive || !s.flour) continue;
        for (const h of g.tanks) {
          if (!h.alive || h.kind !== 'player' || h.team === s.team) continue;
          const d = Math.hypot(h.x - s.x, h.y - s.y);
          if (d < 4.5 || d > 11 || (best && d >= best.d) || !g.lineClear(h.x, h.y, s.x, s.y)) continue;
          best = { s, h, d };
        }
      }
      if (!best) return 0;
      const { s, h, d } = best;
      const ux = (h.x - s.x) / d, uy = (h.y - s.y) / d, reach = Math.min(d - 0.8, 8.5);
      g.throwSack(s, s.x + ux * reach, s.y + uy * reach);
      s.flour!.warn = 0;
      s.flour!.t = 4;
      const keep = h.turret;
      h.turret = Math.atan2(-uy, -ux);
      h.fireCd = 0;
      const fired = g.tryFire(h);
      h.turret = keep;
      return fired ? 1 : 0;
    },
    /** « Gare au tir ami » (iteration 53): the demo reticle shows red for that long (as when a teammate is in the line). */
    friendAim(ms = 2500) { demoFriend = performance.now() + ms; },
    /**
     * « Le blizzard » (iteration 54): on a blizzard table, the next squall rises in `inS` seconds (for the videos: the
     * cycle is moved on, never back). Returns the seconds it had to wait, or -1 when the table has no blizzard.
     */
    squall(inS = 1.8) {
      const g = attract;
      if (!g?.blizzard) return -1;
      const wait = squallIn(g.tick);
      if (wait > inS) g.tick += Math.round((wait - inS) * TICK_RATE);
      return wait;
    },
    /** « Le blizzard »: the squall of this frame, as the screen draws it (0 clear, 1 white). */
    get whiteout() { return renderer.whiteNow; },
    /** « Détonateur » (iteration 52): a hero's remote mine on the way of the nearest enemy (the hero sets it off when it rolls on). */
    remoteTrap() {
      const g = attract;
      if (!g) return 0;
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      const foes = g.tanks.filter((t) => t.alive && t.team !== heroes[0]?.team && !isBossKind(t.kind) && t.spec.speed > 0 && !t.car);
      if (!heroes.length || !foes.length) return 0;
      let best: { x: number; y: number; d: number; foe: number; hero: Tank } | undefined;
      for (const f of foes) {
        const cands = (f.ai?.path ?? []).slice(1, 5);
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) cands.push((Math.floor(f.y) + dy) * W + Math.floor(f.x) + dx);
        for (const c of cands) {
          if (c < 0 || c >= W * H || g.tiles[c] !== Tile.Empty) continue;
          const x = (c % W) + 0.5, y = Math.floor(c / W) + 0.5, d = Math.hypot(f.x - x, f.y - y);
          if (d < 1.3 || d > 2.6 || heroes.some((h) => Math.hypot(h.x - x, h.y - y) < 3.2)) continue;
          if (g.mines.some((m) => Math.hypot(m.x - x, m.y - y) < 1)) continue;
          const onWay = (f.ai?.path ?? []).includes(c) ? -2 : 0; // on its planned way first
          const hero = heroes.reduce((a, b) => (Math.hypot(a.x - x, a.y - y) <= Math.hypot(b.x - x, b.y - y) ? a : b));
          if (!best || d + onWay < best.d) best = { x, y, d: d + onWay, foe: f.id, hero };
        }
      }
      if (!best) return 0;
      g.giveBonus(best.hero, 'remote');
      g.mines.push({ id: 930000 + g.tick, owner: best.hero.id, team: best.hero.team, x: best.x, y: best.y, t: 0.5, fuse: -1, dead: false, remote: true });
      g.events.push(['mineSet', best.x, best.y, 1]);
      reelWanted = best.foe;
      return 1;
    },
    trickShot() {
      const g = attract;
      if (!g) return 0;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        let best: { ang: number; n: number; foe: number } | undefined;
        const most = Math.min(2, h.spec.bounces);
        for (let i = 0; i < 720; i++) {
          const ang = (i / 720) * Math.PI * 2;
          for (let n = most; n >= 1; n--) {
            if (best && n <= best.n) break;
            const hit = g.traceShot(h, ang, n).hit;
            if (!hit || hit.team === h.team || g.traceShot(h, ang, n - 1).hit === hit) continue;
            best = { ang, n, foe: hit.id };
          }
        }
        if (!best) continue;
        const keep = h.turret;
        h.turret = best.ang;
        h.fireCd = 0;
        const fired = g.tryFire(h);
        h.turret = keep;
        if (fired) { reelWanted = best.foe; return best.n; }
      }
      return 0;
    },
    /** « Les miroirs » (iteration 57): a hero fires a shell that a mirror turns onto an enemy (and the slow motion shows it). */
    mirrorShot() {
      const g = attract;
      if (!g) return false;
      for (const h of g.tanks) {
        if (!h.alive || h.kind !== 'player') continue;
        const tip = h.r + 0.22;
        for (let i = 0; i < 1440; i++) {
          const ang = (i / 1440) * Math.PI * 2;
          const hit = g.traceShot(h, ang, 0).hit;
          if (!hit || hit.team === h.team) continue;
          if (castRicochet(g.tiles, h.x + Math.cos(ang) * tip, h.y + Math.sin(ang) * tip, ang, 0).length < 2) continue; // straight at it: no mirror on the way
          const keep = h.turret;
          h.turret = ang;
          h.fireCd = 0;
          const fired = g.tryFire(h);
          h.turret = keep;
          if (fired) { reelWanted = hit.id; return true; }
        }
      }
      return false;
    },
    /**
     * « Les champignons » (iteration 69): a hero fires a shell off a bumper, onto an enemy when it can find such a shot
     * (the slow motion shows it), or else just at the nearest bumper, to hear it « Boing ! ».
     */
    bumpShot() {
      const g = attract;
      if (!g) return false;
      const fire = (h: Tank, ang: number) => {
        const keep = h.turret;
        h.turret = ang;
        h.fireCd = 0;
        const fired = g.tryFire(h);
        h.turret = keep;
        return fired;
      };
      const heroes = g.tanks.filter((h) => h.alive && h.kind === 'player');
      for (const h of heroes) {
        const tip = h.r + 0.22;
        for (let i = 0; i < 1440; i++) {
          const ang = (i / 1440) * Math.PI * 2;
          const hit = g.traceShot(h, ang, 0).hit;
          if (!hit || hit.team === h.team) continue;
          const seg = castRicochet(g.tiles, h.x + Math.cos(ang) * tip, h.y + Math.sin(ang) * tip, ang, 0)[0];
          if (!seg || g.tiles[Math.floor(seg.y1) * W + Math.floor(seg.x1)] !== Tile.Bumper) continue; // straight at it: no bumper on the way
          if (fire(h, ang)) { reelWanted = hit.id; return true; }
        }
      }
      for (const h of heroes) {
        let best = -1, bestD = Infinity;
        for (let i = 0; i < W * H; i++) {
          if (g.tiles[i] !== Tile.Bumper) continue;
          const bx = (i % W) + 0.5, by = Math.floor(i / W) + 0.5, d = Math.hypot(bx - h.x, by - h.y);
          if (d >= bestD) continue;
          const seg = castRicochet(g.tiles, h.x, h.y, Math.atan2(by - h.y, bx - h.x), 0, d)[0];
          if (seg && Math.floor(seg.x1) === i % W && Math.floor(seg.y1) === Math.floor(i / W)) { best = i; bestD = d; }
        }
        if (best >= 0 && fire(h, Math.atan2(Math.floor(best / W) + 0.5 - h.y, (best % W) + 0.5 - h.x))) return true;
      }
      return false;
    },
    /**
     * « La glace qui craque » (iteration 101): a mine goes off on the ice, away from every tank (the slabs around it
     * crack); again (true): a second one at the same spot, and the cracked slabs break into icy water.
     */
    iceBoom(again = false) {
      const g = attract;
      if (!g || !g.thinIce) return false;
      let spot = again ? iceSpot : undefined;
      if (!spot) {
        let best = -1, bd = -1;
        for (let i = 0; i < W * H; i++) {
          if (g.belts[i] !== ICE || g.tiles[i] !== Tile.Empty) continue;
          const x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
          const near = Math.min(...g.tanks.filter((t) => t.alive).map((t) => Math.hypot(t.x - x, t.y - y)));
          const d = Math.min(near, 3.2) - Math.hypot(x - W / 2, y - H / 2) * 0.08; // clear of the tanks, near the middle
          if (d > bd) { bd = d; best = i; }
        }
        if (best < 0) return false;
        spot = [(best % W) + 0.5, Math.floor(best / W) + 0.5];
      }
      iceSpot = spot;
      const hero = g.tanks.find((t) => t.alive && t.kind === 'player');
      g.mines.push({ id: 90000 + g.tick, owner: hero?.id ?? 0, team: hero?.team ?? 0, x: spot[0], y: spot[1], t: 1, fuse: 0.05, dead: false });
      return true;
    },
    /**
     * And the trap: the slab under an enemy on the ice cracks, groans, then gives way under it, « Plouf ! ».
     */
    iceTrap() {
      const g = attract;
      if (!g || !g.thinIce) return false;
      const cellOf = (t: Tank) => Math.floor(t.y) * W + Math.floor(t.x);
      const foe = g.tanks.find((t) => t.alive && t.kind !== 'player' && t.r <= TANK_R + 0.05 && g.belts[cellOf(t)] === ICE && g.tiles[cellOf(t)] === Tile.Empty);
      if (!foe) return false;
      const crack = () => { const c = cellOf(foe); if (foe.alive && g.belts[c] === ICE && g.tiles[c] === Tile.Empty) g.crackIce((c % W) + 0.5, Math.floor(c / W) + 0.5, 0.45); };
      crack();
      setTimeout(() => { // it groans…
        const c = cellOf(foe);
        if (attract !== g || !foe.alive || !g.cracks.has(c)) return;
        g.cracks.set(c, CREAK_AT);
        g.events.push(['ice', c % W, Math.floor(c / W), ICE_CREAKING]);
      }, 650);
      setTimeout(() => { // … and gives way (wherever it slid meanwhile)
        if (attract !== g || !foe.alive) return;
        if (!g.cracks.has(cellOf(foe))) crack();
        crack();
      }, 1300);
      return true;
    },
    /**
     * « Les paratonnerres » (iteration 70): the storm strikes right by the rod nearest to a hero: the lightning goes for
     * the rod's tip instead, and nobody is hurt.
     */
    rodStrike() {
      const g = attract;
      if (!g || !g.rods.length) return false;
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      let best = -1, bd = Infinity;
      for (const i of g.rods) for (const h of heroes.length ? heroes : g.tanks.filter((t) => t.alive)) {
        const d = Math.hypot((i % W) + 0.5 - h.x, Math.floor(i / W) + 0.5 - h.y);
        if (d < bd) { bd = d; best = i; }
      }
      if (best < 0) best = g.rods[0];
      return !!g.boltAt((best % W) + 0.5 + 0.8, Math.floor(best / W) + 0.5);
    },
    /**
     * And the trap: a hero's mine at the foot of the rod nearest to an enemy (as close to the enemy as the current
     * reaches), then the storm strikes that rod: the current sets the mine off under the enemy's tracks.
     */
    rodTrap() {
      const g = attract;
      if (!g || !g.rods.length) return false;
      const heroes = g.tanks.filter((t) => t.alive && t.kind === 'player');
      const foes = g.tanks.filter((t) => t.alive && t.team !== heroes[0]?.team && !isBossKind(t.kind));
      if (!heroes.length || !foes.length) return false;
      let pick: { rod: number; foe: Tank; d: number } | undefined;
      for (const i of g.rods) for (const f of foes) {
        const d = Math.hypot((i % W) + 0.5 - f.x, Math.floor(i / W) + 0.5 - f.y);
        if (!pick || d < pick.d) pick = { rod: i, foe: f, d };
      }
      if (!pick) return false;
      const rx = (pick.rod % W) + 0.5, ry = Math.floor(pick.rod / W) + 0.5;
      // along the line from the rod to the enemy, within the reach of the current, on open floor
      for (let k = 0; k < 12; k++) {
        const u = Math.min(ROD_SHOCK - 0.3, Math.max(0.75, pick.d - 0.3)) - k * 0.12;
        const a = Math.atan2(pick.foe.y - ry, pick.foe.x - rx) + (k % 2 ? 1 : -1) * Math.floor(k / 2) * 0.25;
        const x = rx + Math.cos(a) * u, y = ry + Math.sin(a) * u;
        if (g.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty || g.mines.some((m) => Math.hypot(m.x - x, m.y - y) < 0.8)) continue;
        g.mines.push({ id: 930000 + g.tick, owner: heroes[0].id, team: heroes[0].team, x, y, t: 0.3, fuse: -1, dead: false });
        if (pick.d < ROD_SHOCK + 1.2) reelWanted = pick.foe.id;
        return !!g.boltAt(rx, ry);
      }
      return !!g.boltAt(rx, ry);
    },
    caption(text: string, sub = '') {
      const c = $('#demo-caption');
      c.innerHTML = text ? `<b>${escapeHtml(text)}</b>${sub ? `<span>${escapeHtml(sub)}</span>` : ''}` : '';
      c.hidden = !text;
    },
    title() {
      banner(`Itération ${META.iteration}`, 'TANKS!', META.title, 'intro');
      setTimeout(hideBanner, 3000);
    },
    get state() { return attractState; },
  };
  (window as unknown as { __demo: unknown }).__demo = demo;
  show('game');
  $('#hud').hidden = true;
  demo.play(Number(params.get('mission')) || 1);
} else {
// boot
const m = location.pathname.match(/^\/r\/([A-Za-z0-9]{4,8})/);
startAttract();
void loadDaily();
const shared = location.hash.startsWith('#atelier=') ? decodeAtelier(location.hash.slice(9)) : undefined;
if (m) {
  connect(m[1].toUpperCase());
  show('lobby');
} else if (shared) {
  // a mission shared by link: open it in the workshop, ready to play
  history.replaceState(null, '', '/');
  show('home');
  openWorkshop(shared);
  toast(`Mission partagée : « ${shared.name} ». Clique sur « Jouer en ligne » !`, 4500);
} else show('home');
}
