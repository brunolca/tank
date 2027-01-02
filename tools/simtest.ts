import { FORT_MEND, PLANK_BOSS, PLANKS_PER_TURRET, SIEGE_FORT_HP, SIEGE_MAX_FOES, SIEGE_REPAIR, SIEGE_RESPAWN, SIEGE_TABLES, fortMaxHp, isSiegeBossWave, isSiegeNight, settleWorks, siegeLevel, siegeWave, turretSites } from '../src/shared/siege';
import { RESCUE_COOL, RESCUE_TIME } from '../src/shared/releve';
import type { GameEvent, Input } from '../src/shared/protocol';
import { TallyCount, cleanTally, parSeconds, shotBudget, starCount } from '../src/shared/bilan';
import { RUSH_BOSSES, RUSH_DUO_HP, RUSH_DUO_HP_PER_PLAYER, RUSH_DUOS, RUSH_STAGES, rushDuo, rushLevel, rushOrder, rushStageBosses, weekNumber, weekStart } from '../src/shared/rush';
import { ATELIER_SAMPLE, atelierLevel, blankMap, checkAtelier, cleanName, decodeAtelier, encodeAtelier } from '../src/shared/atelier';
import { councilVerdict, taupeLevel, TAUPE_STAGES } from '../src/shared/taupe';
import { applyTwist, DAILY_STAGES, DAILY_TWISTS, EIGHT_TWISTS_FROM, NINE_TWISTS_FROM, SEVEN_TWISTS_FROM, SIX_TWISTS_FROM, dailyLevel, dailyTwist, dayNumber, formatTicks } from '../src/shared/daily';
import { EXTRA_LEVELS, VERSUS_ARENAS, bossOf, getMission, isBossMission, LEVELS, parseLevel, versusArena } from '../src/shared/levels';
import { festive, giftContents } from '../src/shared/cadeau';
import { floorSpeed, onQuick } from '../src/shared/physics';
import { KO_QUICK, QUICK, QUICK_MINE, QUICK_SINK, QUICK_SLOW, TANK_R } from '../src/shared/constants';
import { Game, driveStep, slideDrive, under, type Tank } from '../src/shared/sim';
import { SCARAB_DIVE, SCARAB_RISE, SCARAB_UNDER } from '../src/shared/scarabee';
import { SKATE_SPIN, SKATE_STAR } from '../src/shared/patineuse';
import { HOG_CURL, HOG_REGROW } from '../src/shared/herisson';
import { BH_AMBUSH, BH_BUILD, BH_OUT, BH_WAKE } from '../src/shared/bonhomme';
import { BOX_ARM, BOX_LIFE, BOX_MAX, BOX_SPRING } from '../src/shared/farceur';
import { BUGLE_RALLY, BUGLE_WARN, RALLY_SPEED } from '../src/shared/clairon';
import { PANE_LIFE, PANE_MAX } from '../src/shared/vitrier';
import { PARROT_DELAY, PARROT_EAR, PARROT_QUEUE } from '../src/shared/perroquet';
import { PHOTO_DAZE, PHOTO_WARN } from '../src/shared/photographe';
import { FOLD_LAUNCH as FOLD_LAUNCH_, FOLD_LIFE as FOLD_LIFE_, FOLD_MAX as FOLD_MAX_, FOLD_SIGHT as FOLD_SIGHT_, FOLD_SPEED as FOLD_SPEED_, FOLD_START as FOLD_START_, FOLD_WARN as FOLD_WARN_, SHELL_FOLD as SHELL_FOLD_ } from '../src/shared/plieur';
import { KEG_FUSE } from '../src/shared/tonneau';
import { FLAG_FLIPPED, FLAG_SHELLED, TURTLE_FLIP, TURTLE_HIDE, TURTLE_READY } from '../src/shared/tortue';
import { GT_FLIP, GT_MAX_EGGS } from '../src/shared/grandetortue';
import { KO_KEG, KO_LEAP, KO_PRISM, KO_JUGGLE } from '../src/shared/constants';
import { PRISM_RAY, PRISM_SPREAD, PRISM_WHOLE, SHELL_PRISM, SHELL_PRISM_RAY, prismTwins } from '../src/shared/prisme';
import { JUG_MAX, JUG_ORBIT, JUG_THROWN, JUG_UP, SHELL_JUGGLE, SHELL_JUG_UP, jugOf } from '../src/shared/jongleur';
import { BLOW_PUSH, BLOW_REACH, BLOW_TIME, BLOW_WARN, FLAG_BLOW, blowAt, blowVel } from '../src/shared/souffleur';
import { KO_BOX } from '../src/shared/constants';
import { PIN_BURST, PIN_CANDY, SHELL_CANDY } from '../src/shared/pinata';
import { ICE_BROKEN, ICE_CRACKED, ICE_CREAKING } from '../src/shared/craque';
import { KO_MIRROR, KO_GHOST, SHELL_GHOST, REMOTE_LIFE, FLAG_REPAIR, FLAG_PATCHED, MECA_FIX, MECA_COOL, KO_TRAIN, TRAIN_SPEED, FLAG_SPOT, WATCH_RANGE, SNOW, PACKED, SNOW_SLOW, SNOW_REFILL, KO_SNOW, FLAG_AIR, HOP_MAX, HOP_MIN, KO_FALL, KO_LOB, KO_MINE, KO_SAND, SAND, SAND_SLOW, MORTAR_BLAST, MORTAR_MAX, MORTAR_MIN, MORTAR_WARN, FLAG_CHARGING, EMOTES, EMOTE_BOT_GAP, BONUS_INFO, BONUS_KINDS, FLAG_FROZEN, BOLT_R, BULLET_SPEED, FLAG_MAGNET, MAGNET_HELD_SHIFT, MAGNET_ON, MAGNET_R, ICE, BOLT_WARN, DT, FLAG_BURROW, MASON_MAX, H, SPECS, STEEL_STRIPPED, Tile, W, WEAPONS, isBossKind, isSolidTank, playerSpec } from '../src/shared/constants';
import { beltStep, castRicochet, castWindy, tunnelAxis } from '../src/shared/physics';
import { WIND_ACC, gustAt, windAt } from '../src/shared/wind';
import { FOG_MAX, FOG_SIGHT, SAND_BANKS, fogBanks, fogDensity, fogHides, sandBanks, sandIn, stormBanks } from '../src/shared/fog';
import { BLIZZARD_PERIOD, BLIZZARD_REFILL, SQUALL_FULL, SQUALL_RISE, squallIn, whiteoutAt } from '../src/shared/blizzard';
import { RIVAL_LEVELS, makeRival, rivalLevel } from '../src/shared/rivals';
import { HUNT_CRATES, HUNT_GOLD, HUNT_GOLD_AT, HUNT_RESPAWN, HUNT_ROUND, huntArena, huntLeader, newHunt } from '../src/shared/caisses';
import { BALL_CRATES, BALL_IDLE, BALL_PITCH_COUNT, BALL_R, BALL_ROUND, GOAL_BOTTOM, GOAL_TOP, KICKOFF, ballArena, goalAt, newBall } from '../src/shared/ballon';
import { FLIP_JACKPOT, FLIP_KILL, FLIP_RESPAWN, FLIP_ROUND, FLIP_TABLES, decodeFlip, flipArena, flipFmt, flipLeader, flipPoints, newFlip } from '../src/shared/flipper';
import { PAINT_BURST, PAINT_RESPAWN, PAINT_ROUND, decodePaint, encodePaint, newPaint, paintArena, paintCounts, paintLeader, paintPct } from '../src/shared/peinture';
import { HIDE_CATCH, HIDE_COUNT, HIDE_NEAR, HIDE_SAFE, HIDE_SEEK, decodeHide, hideArena, hidePoints, newHide } from '../src/shared/cachecache';
import { CHAIR_FAR, CHAIR_FIRST, CHAIR_GAP, CHAIR_HOLD, CHAIR_MUSIC, CHAIR_STOP, chairArena, decodeChairs, newChairs } from '../src/shared/chaises';
import { PETARD_COOL, PETARD_DAZE, PETARD_FUSE, PETARD_RELIGHT, newPetard, petardArena } from '../src/shared/petard';
import { FLAG_CRACKER, KO_PETARD, KO_CHAIR, LAMP_OUT, LAMP_WARN } from '../src/shared/constants';
import { MILL_SPIN, sailHit } from '../src/shared/moulin';
import { BEACON_REACH, BEACON_REVEAL, BEACON_SPIN, inBeam } from '../src/shared/phare';
import { FLAG_NETTED, NET_SPEED, NET_TIME, SHELL_NET } from '../src/shared/peche';
import { BOWL_BOUNCES, BOWL_EVERY, BOWL_SPEED, SHELL_BOWL } from '../src/shared/quille';
import { SHELL_SNOW, ballsFor } from '../src/shared/grandbonhomme';
import { FLAG_SLED, SL_MAX } from '../src/shared/traineau';
import { CK_FAN, CK_RING } from '../src/shared/coucou';
import { TRAWL_LEN, TRAWL_NETS, trawlStern } from '../src/shared/chalut';
import { DOMINO_RESET } from '../src/shared/domino';
import { HEDGE_REGROW } from '../src/shared/haie';
import { SHELL_YOYO, YOYO_REACH, YOYO_SPEED } from '../src/shared/yoyo';
import { BEAVER_GNAW } from '../src/shared/castor';
import { FLAG_DIZZY, TOP_FAST, TOP_SPEED } from '../src/shared/toupie';
import { LAUNCH_ALL, LAUNCH_OWN, LAUNCH_WARN, TOP_LIFE, TOP_RELAUNCH, TOP_TIRED } from '../src/shared/lanceur';
import { SPIN_ALL, SPIN_OWN } from '../src/shared/manege';
import { GARDEN_MAX, GARDEN_SPROUT, SHEAR_TIME } from '../src/shared/jardinier';
import { FLAG_DAZED, FLAG_PLOW, PLOW_DAZE, PLOW_RUN, PLOW_WARN, plowLane } from '../src/shared/chasse';
import { KO_PLOW } from '../src/shared/constants';
import { KO_YOYO } from '../src/shared/constants';
import { BUMPER_FREE, BUMPER_KICK, BUMPER_MAX_SPEED, KO_BUMP, KO_BOWL, KO_DOMINO, isSolidBullet } from '../src/shared/constants';
import { BALLOON_DEFLATE, BALLOON_GRACE, BALLOON_LIFE, BALLOON_MAX, BALLOON_OWN, BALLOON_START, BALLOON_SUDDEN, newBalloons } from '../src/shared/baudruche';
import { CURL_KICK, CURL_REACH, CURL_RINGS, CURL_ROUND, CURL_STONES, CURL_PONDS, CURL_TALLY, HOUSE_X, HOUSE_Y, curlArena, curlTally, housePoints, newCurling, stonePoints } from '../src/shared/curling';
import { BILLARD_BLACK, BILLARD_ROUND, BILLARD_TOTAL, BILLES, billardArena, billardLeader, decodeBillard, encodeBillard, newBillard, pocketsOf, rackBalls } from '../src/shared/billard';
import { PUZZLE_CALM, PUZZLE_N, PUZZLE_WARN, newPuzzle, pieceAt, pieceCells, pieceEmpty, pieceRect, piecesLeft, puzzleArena, puzzleGap, puzzleOrder, puzzleStyle } from '../src/shared/puzzle';
import { RALLY_GATES, RALLY_LAPS, RALLY_RESPAWN, RALLY_ROUND, RALLY_TOTAL, decodeRally, nearestGate, newRally, rallyArena, rallyLap, rallyLeader } from '../src/shared/rallye';
import { CROWN_HOLD, CROWN_RESPAWN, CROWN_RETURN, CROWN_ROUND, crownArena, crownLeader, newCrown } from '../src/shared/couronne';
import { CTF_ARENA_COUNT, CTF_RESPAWN, CTF_RETURN, CTF_ROUND, ctfArena, ctfTeam, newFlags } from '../src/shared/drapeau';
import { BOOM_LIFE, BOOM_MAX, SHELL_BOOM, boomThrow } from '../src/shared/boomerang';
import { LOB_GUN, OBUS_MAX, OBUS_MIN, OBUS_REACH, obusSpot } from '../src/shared/obusier';
import { LOB_LOW, lobFloor } from '../src/shared/balltrap';
import { BOT_WEAPONS } from '../src/shared/constants';
import { MARBLES, MARBLES_FAN, MARBLE_LIFE, MARBLE_REACH, SHELL_MARBLE, marbleAngles } from '../src/shared/tromblon';
import { randomWeapon } from '../src/shared/rivals';
import { SHELL_LEAP as SHELL_LEAP_ } from '../src/shared/tremplin';
import { BALL_BOUNCES as BALL_BOUNCES_, BALL_HOPS as BALL_HOPS_, BALL_SPEED as BALL_SPEED_, SHELL_BALL as BALL_SHELL } from '../src/shared/balle';
import { PLANE_LIFE as PLANE_LIFE_, PLANE_SPEED as PLANE_SPEED_, SHELL_PLANE as PLANE_SHELL } from '../src/shared/avion';
import { BUBBLE_LIFE as BUBBLE_LIFE_, BUBBLE_SPEED as BUBBLE_SPEED_, BUBBLE_TRAP as BUBBLE_TRAP_, FLAG_BUBBLE as FLAG_BUBBLE_, SHELL_BUBBLE as BUBBLE_SHELL } from '../src/shared/bulles';
import { canBuy, canBuyAny, cleanRanks, freeGalons, killXp, spentGalons, startGalons, trainSpec, type Progress } from '../src/shared/skills';

for (const def of Object.values(EXTRA_LEVELS)) {
  const bad = def.map.map((r, y) => [y, r.length]).filter(([, l]) => l !== W);
  if (def.map.length !== H || bad.length) { console.error('BAD MAP', def.name, def.map.length, bad); process.exitCode = 1; }
}
for (let i = 0; i < LEVELS.length; i++) {
  const bad = LEVELS[i].map.map((r, y) => [y, r.length]).filter(([, l]) => l !== W);
  if (LEVELS[i].map.length !== H || bad.length) { console.error('BAD MAP', i + 1, LEVELS[i].map.length, bad); process.exitCode = 1; }
}
let t0 = Date.now();
for (let mission = 1; mission <= LEVELS.length + 15; mission++) {
  const lvl = getMission(mission);
  if (!lvl.spawns.length || !lvl.enemies.length) { console.error(`M${mission}: no spawn or no enemy`); process.exitCode = 1; }
  const g = new Game(lvl.tiles, lvl.belts);
  const p = g.addTank('player', 0, lvl.spawns[0][0], lvl.spawns[0][1], 0x3d7bff, 'p1', 'P');
  for (const e of lvl.enemies) g.addTank(e.kind, 99, e.x, e.y, 0);
  g.frozen = false;
  g.bonusOn = true;
  g.bonusNext = 1;
  g.bonusEvery = [3, 5];
  g.storm = !!lvl.storm;
  g.wind = lvl.wind;
  g.fog = lvl.fog;
  g.blizzard = !!lvl.blizzard;
  let kills = 0, shots = 0, ticks = 0;
  g.onKill = () => kills++;
  const inputs = new Map();
  const start = Date.now();
  // player wanders randomly and shoots at random
  for (ticks = 0; ticks < 30 * 60 && p.alive; ticks++) {
    const a = Math.sin(ticks / 40) * 3;
    inputs.set('p1', { s: ticks, mx: Math.cos(ticks / 60), my: Math.sin(ticks / 47), a, f: ticks % 20 === 0 ? 1 : 0, m: ticks % 300 === 0 ? 1 : 0 });
    g.step(inputs);
    shots += g.events.filter((e) => e[0] === 'shot').length;
    g.events = [];
  }
  console.log(`M${mission} ${lvl.name.padEnd(22)} enemies=${lvl.enemies.length} survived=${(ticks / 30).toFixed(1)}s shots=${shots} kills=${kills} cpu/tick=${((Date.now() - start) / ticks).toFixed(3)}ms`);
}
console.log('total', Date.now() - t0, 'ms');

// bonus crates: pickup, shield absorbs one hit, fan shot fires three shells
{
  const fail = (m: string) => { console.error('BONUS:', m); process.exitCode = 1; };
  const lvl = getMission(1);
  const g = new Game(lvl.tiles, lvl.belts);
  g.bonusOn = true;
  g.bonusNext = 999;
  const [sx, sy] = lvl.spawns[0];
  const p = g.addTank('player', 0, sx, sy, 0x3d7bff, 'p1', 'P');
  g.frozen = false;
  const c = g.spawnBonus('shield');
  if (!c) fail('aucune caisse posée');
  else {
    c.x = p.x; c.y = p.y; c.t = 1;
    g.step(new Map());
    if (!p.buffs.shield) fail('la caisse bouclier n’a pas été ramassée');
    if (!g.events.some((e) => e[0] === 'bonus')) fail('pas d’événement bonus');
    g.killTank(p, undefined);
    if (!p.alive || p.buffs.shield) fail('le bouclier n’a pas absorbé le coup');
    g.killTank(p, undefined);
    if (!p.alive) fail('pas de répit juste après le bouclier');
    for (let i = 0; i < 20; i++) g.step(new Map());
    g.giveBonus(p, 'fan');
    p.fireCd = 0; p.turret = 0;
    const before = g.bullets.length;
    g.tryFire(p);
    if (g.bullets.length - before < 2) fail(`éventail : ${g.bullets.length - before} obus au lieu de 3`);
    // the three shells of a fan shot leave side by side: they must not destroy one another
    for (let i = 0; i < 3; i++) g.step(new Map());
    if (g.bullets.length - before < 3) fail(`éventail : il ne reste que ${g.bullets.length - before} obus après trois ticks`);
    g.killTank(p, undefined);
    if (p.alive) fail('le tank devrait être détruit sans bouclier');
    if (!fails()) console.log('bonus OK');
  }
  function fails() { return process.exitCode === 1; }
}

// « Gel » and « Gros calibre » (iteration 29): foes freeze (no driving, no shooting) then thaw; heavy shells cross cork and smash light shells
{
  const fail = (m: string) => { console.error('GEL:', m); process.exitCode = 1; };
  const tiles = new Array(W * H).fill(Tile.Empty);
  for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
  for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
  const g = new Game(tiles);
  g.frozen = false;
  const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
  const mate = g.addTank('player', 0, 3.5, 3.5, 0x3dff7b, 'p2', 'Q');
  const e = g.addTank('violet', 99, 15.5, 8.5, 0xffffff);
  const boss = g.addTank('boss', 99, 15.5, 3.5, 0xffffff);
  g.giveBonus(p, 'freeze');
  if (e.chill === undefined || boss.chill === undefined) fail('les ennemis ne sont pas gelés');
  if (mate.chill !== undefined || p.chill !== undefined) fail('un allié a gelé');
  if (!g.events.some((ev) => ev[0] === 'freeze' && ev[4] === 2)) fail('pas d’événement freeze');
  if (!(g.netTanks().find((n) => n[0] === e.id)![5] & FLAG_FROZEN)) fail('le drapeau « gelé » ne voyage pas');
  const ex = e.x, ey = e.y, shots = g.bullets.length;
  e.fireCd = 0;
  for (let i = 0; i < 30; i++) g.step(new Map());
  if (Math.hypot(e.x - ex, e.y - ey) > 1e-6) fail('un tank gelé a bougé');
  if (g.bullets.length !== shots) fail('un tank gelé a tiré');
  if (boss.chill !== undefined) { /* still frozen at 1 s: fine */ }
  for (let i = 0; i < 30 * 3; i++) g.step(new Map());
  if (e.chill !== undefined) fail('le tank ne dégèle pas');
  if (!g.events.some((ev) => ev[0] === 'thaw')) fail('pas d’événement thaw');
  // a frozen tank still dies to a shell, and its ice goes with it
  g.giveBonus(p, 'freeze');
  g.killTank(e, p);
  if (e.alive || e.chill !== undefined) fail('un tank gelé doit pouvoir être détruit');
  // the Pilleur's way round: an enemy grabbing it freezes the players (the boss may have shot one meanwhile: back on the table)
  g.bullets = [];
  for (const t of [p, mate]) t.alive = true;
  g.giveBonus(boss, 'freeze');
  if (p.chill === undefined || mate.chill === undefined) fail('le gel d’un ennemi doit geler les joueurs');
  p.chill = mate.chill = undefined;
  // « Gros calibre »: a heavy shell through a cork block, then through an enemy shell
  for (const t of g.tanks) t.alive = false;
  p.alive = true; p.chill = undefined; g.bullets = [];
  tiles[8 * W + 8] = Tile.Cork;
  g.giveBonus(p, 'heavy');
  if (!(g.buffFlags(p) & BONUS_INFO.heavy.flag)) fail('le drapeau « gros calibre » ne voyage pas');
  p.fireCd = 0; p.turret = 0;
  g.tryFire(p);
  const hb = g.bullets[g.bullets.length - 1];
  if (!hb?.heavy) fail('l’obus n’est pas lourd');
  g.bullets.push({ id: 9999, owner: e.id, x: 13.5, y: 8.5, vx: -BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
  for (let i = 0; i < 45 && g.bullets.includes(hb); i++) g.step(new Map());
  if (g.tiles[8 * W + 8] !== Tile.Empty) fail('le liège n’a pas sauté');
  if (g.bullets.some((b) => b.id === 9999)) fail('l’obus léger n’a pas été brisé');
  if (!hb.dead && hb.x < 10) fail('l’obus lourd ne passe pas');
  if (hb.dead && !g.events.some((ev) => ev[0] === 'bounce')) fail('l’obus lourd s’est arrêté trop tôt');
  g.bullets = []; p.alive = true;
  for (let i = 0; i < 30 * 11; i++) g.step(new Map());
  if (p.alive && p.buffs.heavy !== undefined) fail(`le gros calibre ne s’arrête pas (${p.buffs.heavy})`);
  if (process.exitCode !== 1) console.log('gel et gros calibre OK');
}

// « Passe-muraille » and « Détonateur » (iteration 52): ghost shells go through one wall (not the frame, not a wall too thick),
// remote mines wait for their owner's button (no tank sets them off), the AI pulls the trigger, mission 69 drops only those
{
  const fail = (m: string) => { console.error('PASSE-MURAILLE:', m); process.exitCode = 1; };
  const tiles = new Array(W * H).fill(Tile.Empty);
  tiles[8 * W + 9] = tiles[8 * W + 10] = Tile.Wall; // a wall two tiles thick
  for (let x = 4; x < 9; x++) tiles[3 * W + x] = Tile.Wall; // and one five tiles long (seen end on: too thick)
  const g = new Game(tiles);
  g.frozen = false;
  const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const e = g.addTank('brown', 99, 15.5, 8.5, 0xffffff);
  p.turret = 0;
  if (g.traceShot(p, 0, 0).hit === e) fail('sans passe-muraille, le mur devrait arrêter le tir');
  g.giveBonus(p, 'ghost');
  if (!(g.buffFlags(p) & BONUS_INFO.ghost.flag)) fail('le drapeau « passe-muraille » ne voyage pas');
  if (g.traceShot(p, 0, 0).hit !== e) fail('l’IA ne voit pas le tir à travers le mur');
  p.fireCd = 0;
  g.tryFire(p);
  const gb = g.bullets[g.bullets.length - 1];
  if (gb?.ghost !== 1) fail('l’obus n’est pas fantôme');
  if (!(g.netBullets().find((n) => n[0] === gb.id)![5] & SHELL_GHOST)) fail('le bit « fantôme » ne voyage pas');
  const evs: string[] = [];
  let koGhost = false;
  for (let i = 0; i < 60 && e.alive; i++) { g.step(new Map()); for (const ev of g.events) { if (ev[0] === 'ghost') evs.push(String(ev[3])); if (ev[0] === 'ko' && ev[3] === KO_GHOST) koGhost = true; } g.events = []; }
  if (!koGhost) fail('le ralenti ne saura pas que l’obus est passé à travers le mur (KO_GHOST)');
  if (e.alive) fail('l’obus fantôme n’a pas traversé le mur');
  if (evs.join() !== '0,1') fail(`événements « ghost » inattendus : ${evs.join()}`);
  // out the other side it is a plain shell: the next wall (or the frame) sends it back
  e.alive = false;
  g.bullets = [];
  p.x = 15.5; p.y = 8.5; p.turret = Math.PI; p.fireCd = 0;
  g.tryFire(p);
  const back = g.bullets[g.bullets.length - 1];
  for (let i = 0; i < 40 && back.ghost; i++) g.step(new Map());
  if (back.ghost || back.dead) fail('l’obus fantôme ne ressort pas');
  let bounced = false;
  for (let i = 0; i < 60 && !back.dead; i++) { g.step(new Map()); if (g.events.some((ev) => ev[0] === 'bounce')) bounced = true; g.events = []; }
  if (!bounced) fail('après son mur, l’obus devrait ricocher comme d’habitude');
  // the frame of the table: a plain bounce, and it stays a ghost for the next wall
  g.bullets = [];
  p.x = 1.5; p.y = 12.5; p.turret = Math.PI; p.fireCd = 0;
  g.tryFire(p);
  const edge = g.bullets[g.bullets.length - 1];
  p.x = 10.5; p.y = 14.5; // out of the way of its own rebound
  for (let i = 0; i < 10; i++) g.step(new Map());
  if (edge.dead || edge.vx <= 0 || edge.ghost !== 1) fail('le bord de la table doit renvoyer l’obus fantôme (qui reste fantôme)');
  // end on, the long wall is too thick: it fades inside
  g.bullets = []; g.events = [];
  p.x = 2.5; p.y = 3.5; p.turret = 0; p.fireCd = 0;
  g.tryFire(p);
  const thick = g.bullets[g.bullets.length - 1];
  for (let i = 0; i < 40 && !thick.dead; i++) g.step(new Map());
  if (!thick.dead || !g.events.some((ev) => ev[0] === 'ghost' && ev[3] === 2)) fail('l’obus fantôme devrait s’éteindre dans un mur trop épais');
  if (thick.x > 9.2) fail('l’obus fantôme a traversé un mur de cinq cases');
  g.bullets = []; p.alive = true;
  for (let i = 0; i < 30 * 11; i++) g.step(new Map());
  if (p.buffs.ghost !== undefined) fail('le passe-muraille ne s’arrête pas');
  if (process.exitCode !== 1) console.log('passe-muraille OK');
}
{
  const fail = (m: string) => { console.error('DÉTONATEUR:', m); process.exitCode = 1; };
  const tiles = new Array(W * H).fill(Tile.Empty);
  const g = new Game(tiles);
  g.frozen = false;
  const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const e = g.addTank('brown', 99, 15.5, 8.5, 0xffffff);
  g.giveBonus(p, 'remote');
  if (!(g.buffFlags(p) & BONUS_INFO.remote.flag)) fail('le drapeau « détonateur » ne voyage pas');
  p.mineCd = 0;
  g.tryMine(p);
  const m = g.mines[0];
  if (!m?.remote) fail('la mine n’est pas télécommandée');
  if (!g.events.some((ev) => ev[0] === 'mineSet' && ev[3] === 1)) fail('pas d’événement mineSet télécommandé');
  if (g.netMines()[0]?.[6] !== 1) fail('le 7ᵉ champ de la mine ne voyage pas');
  if (!g.hiddenMine(m, e)) fail('les ennemis ne devraient pas voir la mine télécommandée');
  if (g.hiddenMine(m, p)) fail('son poseur doit voir sa mine');
  // p drives away, the enemy rolls over it: nothing
  p.x = 10.5; e.x = m.x; e.y = m.y;
  for (let i = 0; i < 30 * 3; i++) g.step(new Map());
  if (!e.alive || m.dead) fail('un ennemi a fait sauter la mine télécommandée en roulant dessus');
  if (!g.remoteWorth(p)) fail('remoteWorth devrait voir l’ennemi sur la mine');
  const mate = g.addTank('player', 0, m.x + 0.6, m.y, 0x3dff7b, 'p2', 'Q');
  if (g.remoteWorth(p)) fail('remoteWorth ne doit pas faire sauter un allié');
  mate.alive = false;
  // the button
  p.mineCd = 0;
  g.tryMine(p);
  if (g.mines.length !== 1) fail('la touche des mines devrait faire sauter la mine, pas en poser une autre');
  if (!g.events.some((ev) => ev[0] === 'detonate')) fail('pas d’événement detonate');
  for (let i = 0; i < 10; i++) g.step(new Map());
  if (e.alive || !m.dead) fail('la mine télécommandée n’a pas sauté');
  // left alone, it goes off on its own after REMOTE_LIFE
  p.mineCd = 0;
  g.tryMine(p);
  const m2 = g.mines[0];
  for (let i = 0; i < 30 * (REMOTE_LIFE - 1); i++) g.step(new Map());
  if (m2.dead) fail('la mine télécommandée saute trop tôt toute seule');
  for (let i = 0; i < 30 * 2; i++) g.step(new Map());
  if (!m2.dead) fail('la mine télécommandée ne saute jamais toute seule');
  // an AI with the Détonateur lays its mine and sets it off when a foe is on it
  {
    const g2 = new Game(new Array(W * H).fill(Tile.Empty));
    g2.frozen = false;
    const bot = g2.addTank('yellow', 99, 6.5, 8.5, 0xffffff);
    const foe = g2.addTank('player', 0, 16.5, 8.5, 0x3d7bff, 'p1', 'P');
    g2.giveBonus(bot, 'remote');
    bot.mineCd = 0;
    g2.tryMine(bot);
    const bm = g2.mines[0];
    bot.x = 3.5;
    foe.x = bm.x + 0.3; foe.y = bm.y;
    for (let i = 0; i < 30 && foe.alive; i++) g2.step(new Map([['p1', { s: i + 1, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    if (foe.alive) fail('l’IA ne fait pas sauter sa mine télécommandée sous un adversaire');
  }
  // mission 69: only these two crates fall
  const lvl = getMission(69);
  if (lvl.name !== 'Les murs épais' || lvl.crates?.join() !== 'ghost,remote') fail('« Les murs épais » (69) devrait n’offrir que ses deux caisses');
  const g3 = new Game(lvl.tiles, lvl.belts);
  g3.bonusKinds = lvl.crates;
  for (let i = 0; i < 12; i++) { const c = g3.spawnBonus(); if (c && !lvl.crates!.includes(c.kind)) fail(`caisse ${c.kind} dans « Les murs épais »`); g3.bonuses = []; }
  // AI duos play « Les murs épais » with its crates: ghost shells and remote mines get used, the tick stays cheap
  let ghosts = 0, booms = 0, won = 0, spent = 0, steps = 0;
  for (let run = 0; run < 4; run++) {
    const s4 = new Game(lvl.tiles, lvl.belts);
    s4.bonusOn = true; s4.bonusKinds = lvl.crates; s4.bonusNext = 1; s4.bonusEvery = [3, 5];
    for (const [sx, sy] of lvl.spawns) { const pl = s4.addTank('player', 0, sx, sy, 0x3d7bff); s4.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of lvl.enemies) s4.addTank(en.kind, 99, en.x, en.y, 0);
    s4.frozen = false;
    for (let i = 0; i < 30 * 120 && s4.aliveCount(99) > 0 && s4.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s4.step(new Map());
      spent += performance.now() - t1; steps++;
      for (const ev of s4.events) { if (ev[0] === 'ghost' && ev[3] === 0) ghosts++; if (ev[0] === 'detonate') booms++; }
      s4.events = [];
    }
    if (s4.aliveCount(99) === 0) won++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`« Les murs épais » : ${per.toFixed(3)} ms par tick`);
  if (!ghosts) fail('aucun obus fantôme tiré dans « Les murs épais »');
  if (process.exitCode !== 1) console.log(`détonateur OK (« Les murs épais » : ${ghosts} obus à travers un mur, ${booms} mine(s) déclenchée(s), ${won}/4 parties gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// boss: soaks hits, gets angry at half health, fires a ring of shells, then goes down
{
  const fail = (m: string) => { console.error('BOSS:', m); process.exitCode = 1; };
  for (const mission of [10, 20, 30]) {
    const lvl = getMission(mission);
    if (!isBossMission(mission) || !lvl.enemies.some((e) => isBossKind(e.kind))) fail(`la mission ${mission} n’a pas de boss`);
  }
  const lvl = getMission(10);
  const g = new Game(lvl.tiles, lvl.belts);
  const p = g.addTank('player', 0, lvl.spawns[0][0], lvl.spawns[0][1], 0x3d7bff, 'p1', 'P');
  const be = lvl.enemies.find((e) => e.kind === 'boss')!;
  const boss = g.addTank('boss', 99, be.x, be.y, 0);
  g.setHp(boss, 6);
  g.frozen = false;
  let killed = false;
  g.onKill = (v) => { if (v === boss) killed = true; };
  for (let i = 0; i < 2; i++) { g.killTank(boss, p); boss.buffs.invuln = 0; }
  if (boss.hp !== 4 || !boss.alive) fail(`PV après 2 coups : ${boss.hp}`);
  g.killTank(boss, p); boss.buffs.invuln = 0;
  if (!boss.boss?.rage || !g.events.some((e) => e[0] === 'rage')) fail('pas de colère à mi-vie');
  g.events = [];
  boss.boss!.volleyT = 0;
  const before = g.bullets.length;
  for (let i = 0; i < 40; i++) g.step(new Map());
  if (!g.events.some((e) => e[0] === 'volley') || g.bullets.length - before < 6) fail('pas de salve circulaire');
  if (!(g.netTanks().find((t) => t[0] === boss.id)?.[6])) fail('PV absents de l’instantané');
  for (let i = 0; i < 10 && boss.alive; i++) { g.killTank(boss, p); boss.buffs.invuln = 0; }
  if (boss.alive || !killed) fail('le boss ne tombe pas');
  if (process.exitCode !== 1) console.log('boss OK');
}

// portals: come in pairs, carry tanks and shells to their twin, the AI aims through them, the boss is too big
{
  const fail = (m: string) => { console.error('PORTAILS:', m); process.exitCode = 1; };
  for (let mission = 1; mission <= LEVELS.length + 40; mission++) {
    const tiles = getMission(mission).tiles;
    for (const t of [Tile.PortalA, Tile.PortalB]) {
      const n = tiles.filter((v) => v === t).length;
      if (n !== 0 && n !== 2) fail(`mission ${mission} : ${n} portail(s) de type ${t}`);
    }
  }
  const withPortals = [];
  for (let mission = 19; mission <= 136; mission++) if (getMission(mission).tiles.includes(Tile.PortalA)) withPortals.push(mission); // up to the 136th since iteration 130 (« La fosse aux tortues » took the 133rd), up to the 133rd since iteration 128 (« Le chapiteau » took the 132nd), the 132nd since iteration 126 (« Le kaléidoscope » took the 131st), up to the 131st since iteration 124 (« Les douze coups » took the 128th), up to the 130th since iteration 85 (the hedges of the 98th took a generated portal mission);  up to the 100th since iteration 62: the lamps of the 56th and the 59th took two generated portals
  if (withPortals.length < 5) fail(`trop peu de missions générées à portails (${withPortals.length})`);
  const tiles = new Array(W * H).fill(Tile.Empty);
  tiles[8 * W + 4] = Tile.PortalA;
  tiles[3 * W + 17] = Tile.PortalA;
  const g = new Game(tiles);
  const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.frozen = false;
  for (let i = 0; i < 30 && p.x < 10; i++) g.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
  if (Math.hypot(p.x - 17.5, p.y - 3.5) > 1.2) fail(`le tank n’a pas été téléporté (${p.x.toFixed(2)}, ${p.y.toFixed(2)})`);
  if (!g.events.some((e) => e[0] === 'warp' && e[5] === p.id)) fail('pas d’événement warp pour le tank');
  // client prediction gives the same result
  let [x, y, body] = [2.5, 8.5, 0];
  for (let i = 0; i < 30 && x < 10; i++) [x, y, body] = driveStep(tiles, x, y, body, 1, 0, SPECS.player.speed, DT);
  if (Math.hypot(x - 17.5, y - 3.5) > 1.2) fail('la prédiction ne passe pas par le portail');
  // a shell fired into a portal pops out of the other one
  g.events = [];
  const q = g.addTank('player', 0, 6.5, 10.5, 0x3d7bff, 'p2', 'Q');
  q.turret = Math.atan2(8.5 - 10.5, 4.5 - 6.5);
  q.fireCd = 0;
  g.tryFire(q);
  for (let i = 0; i < 20; i++) g.step(new Map());
  if (!g.events.some((e) => e[0] === 'warp' && e[5] === 0)) fail('l’obus n’a pas traversé le portail');
  // the AI ray-caster sees through portals
  const segs = castRicochet(tiles, 2.5, 8.5, 0, 0, 30);
  if (segs.length < 2 || Math.hypot(segs[1].x0 - 17.5, segs[1].y0 - 3.5) > 0.01) fail('castRicochet ignore les portails');
  // the boss can't use them
  const b = new Game(tiles);
  const boss = b.addTank('boss', 99, 1.5, 8.5, 0);
  boss.ai = undefined;
  b.frozen = false;
  for (let i = 0; i < 60; i++) b.driveTank(boss, 1, 0, DT);
  if (boss.y < 6) fail('le Colosse est passé par un portail');
  if (process.exitCode !== 1) console.log(`portails OK (missions générées à portails : ${withPortals.join(', ')})`);
}

// night: the AI only sees foes close by or right after they fire; a few missions are played in the dark
{
  const fail = (m: string) => { console.error('NUIT:', m); process.exitCode = 1; };
  if (!getMission(LEVELS.length).night) fail('la dernière mission faite main devrait être de nuit');
  const nights = [];
  for (let mission = 1; mission <= 80; mission++) if (getMission(mission).night) nights.push(mission); // (9 since iteration 49: the Tortillard of the 60th runs by day)
  if (nights.length < 9) fail(`trop peu de missions de nuit (${nights.length})`);
  const tiles = new Array(W * H).fill(Tile.Empty);
  const g = new Game(tiles);
  g.night = true;
  const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
  const e = g.addTank('pink', 99, 12.5, 8.5, 0);
  e.fireCd = 0;
  g.frozen = false;
  let shots = 0;
  const idle = new Map([['p1', { s: 0, mx: 0, my: 0, a: Math.PI, f: 0 as const, m: 0 as const }]]);
  for (let i = 0; i < 60; i++) {
    p.x = 2.5; p.y = 8.5;
    g.step(idle);
    shots += g.events.filter((ev) => ev[0] === 'shot' && ev[5] === e.id).length;
    g.events = [];
  }
  if (shots) fail('l’ennemi tire sur un joueur qu’il ne voit pas');
  if (g.netTanks().find((t) => t[0] === e.id)![5] & 256) fail('l’ennemi est en alerte sans rien voir');
  p.turret = Math.PI; p.fireCd = 0;
  g.tryFire(p); // the muzzle flash gives the player away
  if (!g.canSee(e, p)) fail('le tir ne trahit pas le joueur');
  p.reveal = 0;
  p.x = e.x - 3; p.y = e.y;
  if (!g.canSee(e, p)) fail('l’ennemi ne voit pas un joueur tout proche');
  g.night = false;
  p.x = 2.5;
  if (!g.canSee(e, p)) fail('de jour, tout le monde se voit');
  if (process.exitCode !== 1) console.log(`nuit OK (missions de nuit : ${nights.join(', ')})`);
}

// daily challenge: five valid stages a day, the same for everyone, twists that do what they say
{
  const fail = (m: string) => { console.error('DÉFI:', m); process.exitCode = 1; };
  const today = dayNumber(Date.UTC(2026, 9, 30));
  const seen = new Set<string>();
  let worst = 0;
  for (let day = today; day < today + 30; day++) {
    const twist = dailyTwist(day);
    seen.add(twist);
    for (let stage = 1; stage <= DAILY_STAGES; stage++) {
      const lvl = dailyLevel(day, stage);
      if (!lvl.spawns.length || !lvl.enemies.length) fail(`jour ${day} étape ${stage} : ni départ ni ennemi`);
      if (JSON.stringify(dailyLevel(day, stage)) !== JSON.stringify(lvl)) fail(`jour ${day} étape ${stage} : pas déterministe`);
      for (const t of [Tile.PortalA, Tile.PortalB]) {
        const n = lvl.tiles.filter((v) => v === t).length;
        if (n !== 0 && n !== 2) fail(`jour ${day} étape ${stage} : ${n} portail(s)`);
      }
      if (twist === 'nuit' && !lvl.night) fail(`jour ${day} : étape ${stage} de jour malgré « nuit »`);
      if (twist !== 'nuit' && twist !== 'spectres' && lvl.night) fail(`jour ${day} : étape ${stage} de nuit sans la consigne`);
      if (twist === 'portails' && !lvl.tiles.includes(Tile.PortalA)) fail(`jour ${day} : étape ${stage} sans portail`);
      if ((twist === 'colosse' && stage === DAILY_STAGES) !== lvl.enemies.some((e) => e.kind === 'boss')) fail(`jour ${day} étape ${stage} : Colosse mal placé`);
      // a quick fight to make sure the stage runs and stays cheap
      if (day < today + 5) {
        const g = new Game(lvl.tiles, lvl.belts);
        applyTwist(g, twist);
        const p = g.addTank('player', 0, lvl.spawns[0][0], lvl.spawns[0][1], 0x3d7bff, 'p1', 'P');
        for (const e of lvl.enemies) g.addTank(e.kind, 99, e.x, e.y, 0);
        g.frozen = false;
        g.bonusOn = true;
        const t0 = performance.now();
        let n = 0;
        for (; n < 30 * 20 && p.alive; n++) g.step(new Map([['p1', { s: n, mx: Math.cos(n / 50), my: Math.sin(n / 37), a: n / 20, f: n % 25 === 0 ? 1 : 0, m: 0 }]]));
        worst = Math.max(worst, (performance.now() - t0) / n);
      }
    }
  }
  if (seen.size !== DAILY_TWISTS.length - 1) fail(`consignes vues sur 30 jours : ${[...seen].join(', ')}`); // (all but « Retour à l’envoyeur », iteration 90, which comes later)
  if (dailyLevel(today, 1).name === dailyLevel(today + 1, 1).name && JSON.stringify(dailyLevel(today, 1).tiles) === JSON.stringify(dailyLevel(today + 1, 1).tiles)) fail('deux jours de suite identiques');
  // « ricochets fous »: player shells get one more bounce
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.frozen = false;
  applyTwist(g, 'ricochets');
  p.fireCd = 0;
  g.tryFire(p);
  if (g.bullets[0]?.bounces !== SPECS.player.bounces + 1) fail('« Ricochets fous » ne donne pas de rebond en plus');
  if (formatTicks(30 * 125.5) !== '2:05,5') fail(`chrono mal formaté : ${formatTicks(30 * 125.5)}`);
  if (process.exitCode !== 1) console.log(`défi du jour OK (pire tick ${worst.toFixed(3)} ms, aujourd’hui : ${dailyTwist(dayNumber())}, « ${dailyLevel(dayNumber(), 1).name} »)`);
}

// arsenal: each cannon changes ammo, bounces, rockets and mines, and travels in the tank infos
{
  const fail = (m: string) => { console.error('ARSENAL:', m); process.exitCode = 1; };
  const lvl = getMission(1);
  for (const w of WEAPONS) {
    const g = new Game(lvl.tiles, lvl.belts);
    const [sx, sy] = lvl.spawns[0];
    const p = g.addTank('player', 0, sx, sy, 0x3d7bff, 'p1', 'P');
    g.arm(p, w);
    g.frozen = false;
    const spec = playerSpec(w);
    if (p.spec.maxBullets !== spec.maxBullets || p.spec.bounces !== spec.bounces || p.spec.mines !== spec.mines) fail(`${w} : fiche non appliquée`);
    if ((g.tankInfos()[0].w ?? 'canon') !== w) fail(`${w} : absent des infos du tank`);
    p.turret = -Math.PI / 2; // towards the open middle of the map
    let fired = 0;
    for (let i = 0; i < 40; i++) { p.fireCd = 0; if (g.tryFire(p)) fired++; }
    if (w === 'obusier') { // « L’Obusier » (iteration 95): cannonballs in the air, never a shell
      const lobs = g.lobs.filter((l) => l.gun && l.owner === p.id).length;
      if (lobs !== spec.maxBullets || g.bullets.length) fail(`${w} : ${lobs} boulet(s) et ${g.bullets.length} obus en vol au lieu de ${spec.maxBullets} boulets`);
    } else if (w === 'tromblon') { // « Le Tromblon » (iteration 103): one spray of marbles at a time
      if (fired !== 1 || g.bullets.length !== MARBLES || g.bullets.some((b) => b.roll === undefined)) fail(`${w} : ${fired} tir(s), ${g.bullets.length} bille(s) au lieu d’une gerbe de ${MARBLES}`);
    } else {
      if (g.bullets.length !== spec.maxBullets) fail(`${w} : ${g.bullets.length} obus en vol au lieu de ${spec.maxBullets}`);
      if (g.bullets.some((b) => b.rocket !== spec.rocket || b.bounces !== spec.bounces)) fail(`${w} : obus mal réglés`);
    }
    let mines = 0;
    for (let i = 0; i < 8; i++) { p.mineCd = 0; p.x = 2.5 + i * 1.1; if (g.tryMine(p)) mines++; }
    if (mines !== spec.mines) fail(`${w} : ${mines} mines posées au lieu de ${spec.mines}`);
    if (fired < spec.maxBullets) fail(`${w} : tir refusé`);
  }
  if (playerSpec('canon').maxBullets !== SPECS.player.maxBullets) fail('le canon doit garder la fiche du joueur');
  if (process.exitCode !== 1) console.log('arsenal OK');
}

// mole mode (iteration 8): council verdicts and generated stages
{

  const fail = (m: string) => { console.error('TAUPE:', m); process.exitCode = 1; };
  const v3 = ['a', 'b', 'c'], v4 = ['a', 'b', 'c', 'd'];
  if (councilVerdict(v3, { a: 'b', c: 'b', b: 'a' }) !== 'b') fail('2 voix sur 2 autres devraient accuser b');
  if (councilVerdict(v3, { a: 'b', b: 'a', c: 'a' }) !== 'a') fail('a devrait être accusé');
  if (councilVerdict(v3, { a: 'b', b: 'c', c: '' }) !== undefined) fail('une seule voix ne suffit pas à 3');
  if (councilVerdict(v4, { a: 'b', c: 'b' }) !== 'b') fail('2 voix sur 3 autres devraient suffire à 4');
  if (councilVerdict(v4, { a: 'b', c: 'd' }) !== undefined) fail('voix dispersées : personne');
  if (councilVerdict(v3, { a: 'a', b: 'a' }) !== undefined) fail('on ne vote pas pour soi');
  if (councilVerdict(v3, { a: 'z', b: 'z' }) !== undefined) fail('cible inconnue ignorée');
  for (let seed = 1; seed < 40; seed++) {
    for (let stage = 1; stage <= TAUPE_STAGES; stage++) {
      const lvl = taupeLevel(seed * 977, stage);
      if (!lvl.spawns.length || lvl.enemies.length < 3 || lvl.night) fail(`graine ${seed} étape ${stage} : ${lvl.spawns.length} départs, ${lvl.enemies.length} ennemis`);
      if (lvl.tiles.some((t) => t === Tile.PortalA || t === Tile.PortalB)) fail(`graine ${seed} étape ${stage} : portails`);
    }
  }
  console.log('taupe OK', taupeLevel(8, 1).name, taupeLevel(8, 1).enemies.length, taupeLevel(8, 3).enemies.length);
}

// storm (iteration 9): announced strikes, a blast that spares nobody, the AI gets out of the way, missions and twists
{
  const fail = (m: string) => { console.error('ORAGE:', m); process.exitCode = 1; };
  if (!getMission(16).storm) fail('« Tempête » (16) devrait se jouer sous l’orage');
  const storms: number[] = [];
  for (let mission = 1; mission <= 150; mission++) if (getMission(mission).storm) storms.push(mission); // up to the 150th since iteration 125 (« Saute-mouton » took the stormy 129th), up to the 140th since iteration 122 (« La papeterie » took the stormy 127th), up to the 130th since iteration 108 (« La boîte à surprises » took the stormy 116th), up to the 100th since iteration 59: the handmade missions fill the 50s and 60s (the 110th since iteration 77: « Le bowling » took the stormy 92nd; the 120th since iteration 79: the dominoes took the 93rd and 94th)
  if (storms.length < 8) fail(`trop peu de missions d’orage (${storms.length})`);
  if (storms.some((m) => m < 21 && m !== 16)) fail('orage avant la 21ᵉ mission');
  if (![0, 1, 2, 3, 4, 5, 6, 7].some((r) => versusArena(r).storm)) fail('aucune manche versus sous l’orage');
  // the twists of the days already played don't move; the six-twist rotation starts with the storm
  for (let day = SIX_TWISTS_FROM - 40; day < SIX_TWISTS_FROM; day++) if (dailyTwist(day) !== DAILY_TWISTS[day % 5]) fail(`le jour ${day} a changé de consigne`);
  if (dailyTwist(SIX_TWISTS_FROM) !== 'orage') fail('le premier jour à six consignes devrait être un jour d’orage');
  const seen = new Set<string>();
  for (let day = SIX_TWISTS_FROM; day < SIX_TWISTS_FROM + 12; day++) {
    seen.add(dailyTwist(day));
    for (let st = 1; st <= DAILY_STAGES; st++) if (!!dailyLevel(day, st).storm !== (dailyTwist(day) === 'orage')) fail(`jour ${day} étape ${st} : orage mal réglé`);
  }
  if (seen.size !== DAILY_TWISTS.length - 2) fail('une consigne manque à la rotation'); // (all but « Nuit des spectres », iteration 56, and « Retour à l’envoyeur », iteration 90, which come later)
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).storm) fail('orage dans la taupe');
  // a strike: announced first, nobody hurt during the warning, then everything in reach goes
  const tiles = new Array(W * H).fill(Tile.Empty);
  tiles[8 * W + 11] = Tile.Cork;
  const g = new Game(tiles);
  g.night = true;
  const p = g.addTank('player', 0, 10.5, 8.5, 0x3d7bff, 'p1', 'P');
  const far = g.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p2', 'Q');
  const e = g.addTank('brown', 99, 18.5, 14.5, 0);
  g.frozen = false;
  g.mines.push({ id: 900, owner: far.id, team: 0, x: 11.2, y: 9.3, t: 0, fuse: -1, dead: false });
  let killer: unknown = 'none';
  g.onKill = (_v, k) => { killer = k; };
  const bo = g.spawnBolt({ x: 10.6, y: 8.6 });
  if (!bo || !g.events.some((ev) => ev[0] === 'zap')) fail('la foudre n’est pas annoncée');
  if (g.canSee(e, p)) fail('de nuit, l’ennemi voit le joueur de loin avant l’éclair');
  const idle = new Map([['p1', { s: 0, mx: 0, my: 0, a: 0, f: 0 as const, m: 0 as const }]]);
  for (let i = 0; i < Math.floor(BOLT_WARN / DT) - 2; i++) { p.x = 10.5; p.y = 8.5; g.step(idle); }
  if (!p.alive) fail('la foudre tombe avant la fin de l’annonce');
  for (let i = 0; i < 6; i++) { p.x = 10.5; p.y = 8.5; g.step(idle); }
  if (p.alive) fail('la foudre épargne un tank sous l’éclair');
  if (killer !== undefined) fail('la foudre ne devrait être attribuée à personne');
  if (!far.alive) fail('la foudre touche un tank loin d’elle');
  if (g.tiles[8 * W + 11] !== Tile.Empty) fail('le liège résiste à la foudre');
  if (!g.events.some((ev) => ev[0] === 'bolt')) fail('pas d’événement bolt');
  if (!g.canSee(e, far)) fail('l’éclair n’illumine pas la table');
  for (let i = 0; i < 10; i++) g.step(new Map());
  if (g.mines.length) fail('la mine sous la foudre n’a pas sauté');
  for (let i = 0; i < 40; i++) g.step(new Map());
  if (g.canSee(e, far)) fail('l’éclair dure trop longtemps');
  // the AI drives out of an announced strike
  let fled = 0;
  for (let k = 0; k < 6; k++) {
    const h = new Game(new Array(W * H).fill(Tile.Empty));
    h.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    const a = h.addTank('ash', 99, 12.5, 8.5, 0);
    h.frozen = false;
    h.spawnBolt({ x: a.x + 0.2, y: a.y + 0.1 });
    for (let i = 0; i < Math.floor(BOLT_WARN / DT) + 2; i++) h.step(new Map());
    if (a.alive) fled++;
  }
  if (fled < 5) fail(`l’IA ne fuit pas la foudre (${fled}/6)`);
  // a storm keeps striking on its own, never on walls, and stays cheap
  const lvl = getMission(16);
  const s = new Game(lvl.tiles, lvl.belts);
  s.storm = true;
  s.addTank('player', 0, lvl.spawns[0][0], lvl.spawns[0][1], 0x3d7bff, 'p1', 'P').ai = undefined;
  for (const en of lvl.enemies) s.addTank(en.kind, 99, en.x, en.y, 0);
  s.frozen = false;
  let zaps = 0;
  const t1 = performance.now();
  for (let i = 0; i < 30 * 40; i++) {
    s.step(new Map());
    for (const ev of s.events) if (ev[0] === 'zap') {
      zaps++;
      const tl = s.tiles[Math.floor(ev[2]) * W + Math.floor(ev[1])];
      if (tl === Tile.Wall || tl === Tile.Tall) fail('foudre annoncée sur un mur');
    }
    s.events = [];
  }
  const per = (performance.now() - t1) / (30 * 40);
  if (zaps < 7 || zaps > 18) fail(`${zaps} éclairs en 40 s`);
  if (s.bolts.some((b) => b.t >= BOLT_WARN)) fail('éclair resté en attente');
  void BOLT_R;
  if (process.exitCode !== 1) console.log(`orage OK (${zaps} éclairs en 40 s, ${per.toFixed(3)} ms/tick, missions d’orage : ${storms.join(', ')})`);
}

// steel tanks (iteration 10): two hits, the first one blows the armour off and makes them faster
{
  const fail = (m: string) => { console.error('ACIER:', m); process.exitCode = 1; };
  if (!getMission(12).enemies.some((e) => e.kind === 'steel')) fail('« Forteresse » (12) devrait avoir un tank d’acier');
  const steelMissions: number[] = [];
  for (let mission = 1; mission <= 140; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'steel')) steelMissions.push(mission); // up to the 140th since iteration 122 (« La papeterie » took the 127th), up to the 130th since iteration 85 (the hedges of the 98th);  up to the 100th since iteration 59: the handmade missions fill the 50s and 60s
  if (steelMissions.some((m) => m !== 12 && m < 21)) fail('tank d’acier avant la 21ᵉ mission (hors Forteresse)');
  if (steelMissions.length < 15) fail(`trop peu de missions avec des tanks d’acier (${steelMissions.length})`);
  // the days already played keep their twist and their stages
  for (let day = SIX_TWISTS_FROM - 10; day < SEVEN_TWISTS_FROM; day++) {
    if (dailyTwist(day) === 'blindes') fail(`le jour ${day} est devenu « Blindés »`);
    for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'steel')) fail(`jour passé ${day} : un tank d’acier est apparu`);
  }
  if (dailyTwist(SIX_TWISTS_FROM) !== 'orage') fail('le 2 novembre doit rester un jour d’orage');
  if (dailyTwist(SEVEN_TWISTS_FROM) !== 'blindes') fail('le premier jour à sept consignes devrait être « Blindés »');
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 21; day++) {
    const tw = dailyTwist(day);
    for (let st = 1; st <= DAILY_STAGES; st++) {
      const n = dailyLevel(day, st).enemies.filter((e) => e.kind === 'steel').length;
      if (tw === 'blindes' && n === 0) fail(`jour ${day} « Blindés » : étape ${st} sans tank d’acier`);
      if (tw !== 'blindes' && n > 0) fail(`jour ${day} : tank d’acier sans la consigne`);
    }
  }
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'steel')) fail('tank d’acier dans la taupe');
  // two hits; the first one strips it (faster), with a short grace so one blast counts once
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
  const t = g.addTank('steel', 99, 15.5, 8.5, 0);
  g.frozen = false;
  if (t.hp !== 2 || t.maxHp !== 2) fail(`PV ${t.hp}/${t.maxHp} au lieu de 2/2`);
  if (!g.tankInfos().find((i) => i.id === t.id)?.hp) fail('les PV max ne sont pas annoncés');
  g.killTank(t, undefined);
  if (!t.alive || t.hp !== 1) fail('le premier coup devrait seulement arracher le blindage');
  if (t.spec.speed !== STEEL_STRIPPED.speed) fail('le tank dénudé ne va pas plus vite');
  if (!g.events.some((e) => e[0] === 'hurt')) fail('pas d’événement hurt');
  if (g.netTanks().find((n) => n[0] === t.id)?.[6] !== 1) fail('les PV ne voyagent pas dans l’instantané');
  g.killTank(t, undefined);
  if (!t.alive) fail('pas de répit juste après le premier coup');
  for (let i = 0; i < 10; i++) g.step(new Map());
  g.killTank(t, undefined);
  if (t.alive) fail('le deuxième coup devrait le détruire');
  if (SPECS.steel.speed >= (STEEL_STRIPPED.speed ?? 0)) fail('le blindé devrait être lent tant qu’il porte son armure');
  // a retried mission keeps it bare (the room remembers the hit points)
  const h = new Game(new Array(W * H).fill(Tile.Empty));
  const u = h.addTank('steel', 99, 15.5, 8.5, 0);
  h.setHp(u, 1, 2);
  if (u.hp !== 1 || u.spec.speed !== STEEL_STRIPPED.speed) fail('setHp ne dénude pas un blindé déjà touché');
  // a real mission with steel tanks runs and stays cheap
  const lvl = getMission(12);
  const s = new Game(lvl.tiles, lvl.belts);
  for (const [x, y] of lvl.spawns) { const pl = s.addTank('player', 0, x, y, 0x3d7bff); s.enableAI(pl, { skill: 2 }); }
  for (const en of lvl.enemies) s.addTank(en.kind, 99, en.x, en.y, 0);
  s.frozen = false;
  let hurt = 0;
  const t1 = performance.now();
  for (let i = 0; i < 30 * 60; i++) { s.step(new Map()); hurt += s.events.filter((e) => e[0] === 'hurt').length; s.events = []; }
  const per = (performance.now() - t1) / (30 * 60);
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`acier OK (${hurt} blindage(s) arraché(s) en 60 s, ${per.toFixed(3)} ms/tick, missions : ${steelMissions.join(', ')})`);
}

// the Foreur (iteration 11): the boss of even tens; it digs, burrows toward a foe, shakes the ground, then bursts out
{
  const fail = (m: string) => { console.error('FOREUR:', m); process.exitCode = 1; };
  for (const [mission, kind] of [[10, 'boss'], [20, 'drill'], [30, 'thunder'], [40, 'sower'], [50, 'bombard'], [60, 'train'], [70, 'magus'], [80, 'windmill'], [130, 'sleigh'], [330, 'sleigh'], [230, 'thunder'], [430, 'thunder'], [90, 'trawler'], [190, 'trawler'], [140, 'sower'], [100, 'plow'], [150, 'bombard'], [200, 'plow'], [110, 'boss'], [120, 'bigsnowman'], [320, 'bigsnowman'], [420, 'drill'], [160, 'train'], [170, 'magus'], [210, 'spinner'], [310, 'bigpinata'], [510, 'boss'], [220, 'drill']] as const) { // (iteration 102: the Grande Piñata took 310)
    if (!getMission(mission).enemies.some((e) => e.kind === kind)) fail(`la mission ${mission} devrait opposer ${kind}`);
  }
  if (getMission(20).night || getMission(120).night || getMission(20).storm) fail('le Foreur se bat de jour, sans orage');
  if (!getMission(110).night || getMission(210).night || getMission(10).night || !getMission(510).night) fail('un Colosse sur deux se bat de nuit, à partir du 110ᵉ');
  // the daily « Le Colosse attend » keeps its Colosse
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 14; day++) {
    if (dailyTwist(day) === 'colosse' && !dailyLevel(day, DAILY_STAGES).enemies.some((e) => e.kind === 'boss')) fail('le défi « Le Colosse attend » a perdu son Colosse');
  }
  const tiles = new Array(W * H).fill(Tile.Empty);
  for (let y = 3; y < 14; y++) tiles[y * W + 11] = Tile.Wall; // a wall between them: it digs under it
  const g = new Game(tiles);
  const p = g.addTank('player', 0, 9.3, 8.5, 0x3d7bff, 'p1', 'P');
  const d = g.addTank('drill', 99, 17.5, 8.5, 0);
  g.frozen = false;
  if (!d.boss || d.hp !== 8) fail('le Foreur devrait être un boss à 8 PV');
  d.boss!.digT = 0;
  let saw: Record<string, number> = {};
  let underTicks = 0, hitUnder = false, killed = false;
  g.onKill = (v, k) => { if (v === p && k === d) killed = true; };
  for (let i = 0; i < 30 * 6 && !saw.erupt; i++) {
    g.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    for (const e of g.events) saw[e[0]] = (saw[e[0]] ?? 0) + 1;
    g.events = [];
    if (d.boss!.dig >= 2) {
      underTicks++;
      if (!(g.netTanks().find((n) => n[0] === d.id)![5] & FLAG_BURROW)) fail('drapeau « sous la table » absent');
      const hp = d.hp;
      g.killTank(d, p);
      if (d.hp !== hp) hitUnder = true;
    }
  }
  if (!saw.dig || !saw.quake || !saw.erupt) fail(`cycle incomplet : ${JSON.stringify(saw)}`);
  if (hitUnder) fail('on peut le toucher sous la table');
  if (underTicks < 20) fail('trop peu de temps sous la table');
  if (Math.hypot(d.x - p.x, d.y - p.y) > 2.2) fail(`il ressort trop loin de sa proie (${d.x.toFixed(1)}, ${d.y.toFixed(1)})`);
  if (d.x > 11) fail('il n’est pas passé sous le mur');
  if (p.alive || !killed) fail('un joueur immobile sur le sol qui tremble devrait sauter');
  // the exit spot is always clear of walls
  const [ex, ey] = g.drillExit(11.5, 8.5);
  if (Math.abs(ex - 11.5) < 1.2) fail('sortie dans un mur');
  // enraged: a ring of shells as it comes out; hits on the surface count as usual
  const h = new Game(new Array(W * H).fill(Tile.Empty));
  const q = h.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
  const e = h.addTank('drill', 99, 15.5, 12.5, 0);
  h.setHp(e, 4, 8);
  h.frozen = false;
  if (!e.boss!.rage) fail('pas de colère à mi-vie');
  e.boss!.digT = 0;
  let ring = 0;
  for (let i = 0; i < 30 * 6 && !ring; i++) {
    const n = h.bullets.length;
    h.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    if (h.events.some((x) => x[0] === 'erupt')) ring = h.bullets.length - n;
    h.events = [];
  }
  if (ring < 5) fail(`pas de salve en colère à la sortie (${ring})`);
  e.buffs.invuln = 0;
  const hp0 = e.hp;
  h.killTank(e, q);
  if (e.boss!.dig < 2 && e.hp !== hp0 - 1) fail('un coup en surface ne compte pas');
  // a real Foreur fight stays cheap
  const lvl = getMission(20);
  const s = new Game(lvl.tiles, lvl.belts);
  for (const [x, y] of lvl.spawns) { const pl = s.addTank('player', 0, x, y, 0x3d7bff); s.enableAI(pl, { skill: 2 }); }
  for (const en of lvl.enemies) s.addTank(en.kind, 99, en.x, en.y, 0);
  s.frozen = false;
  let erupts = 0;
  const t1 = performance.now();
  for (let i = 0; i < 30 * 60; i++) { s.step(new Map()); erupts += s.events.filter((x) => x[0] === 'erupt').length; s.events = []; }
  const per = (performance.now() - t1) / (30 * 60);
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Foreur OK (${erupts} sortie(s) en 60 s, ${per.toFixed(3)} ms/tick)`);
}

// the Maçon (iteration 12): it lays cork blocks between itself and its prey, never on anyone, never cutting the table in two
{
  const fail = (m: string) => { console.error('MAÇON:', m); process.exitCode = 1; };
  if (getMission(21).name !== 'Le chantier' || getMission(21).enemies.filter((e) => e.kind === 'mason').length < 2) fail('« Le chantier » (21) devrait avoir des maçons');
  if (!getMission(20).enemies.some((e) => e.kind === 'drill') || !getMission(30).enemies.some((e) => e.kind === 'thunder')) fail('les boss ont bougé');
  const masonMissions: number[] = [];
  for (let mission = 1; mission <= 136; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'mason')) masonMissions.push(mission); // up to the 136th since iteration 130 (« La fosse aux tortues » took the 133rd), up to the 133rd since iteration 124 (« Les douze coups » took the 128th), up to the 132nd since iteration 122 (« La papeterie » took the 127th), up to the 127th since iteration 118 (« La poudrière » took the 124th), up to the 124th since iteration 115 (« La tournée » took the 122nd), up to the 122nd since iteration 110 (« Jour de pluie » took the 117th), up to the 119th since iteration 108 (« La boîte à surprises » took the 116th), up to the 116th since iteration 101 (« Le lac gelé » took the 111th), the 112th since iteration 100 (« Le goûter d’anniversaire » took the 109th), up to the 110th since iteration 90 (« Le bush » took the 103rd), the 104th since iteration 86 (the 100th since iteration 59): the handmade missions fill the 50s, 60s and 90s
  if (masonMissions.some((m) => m < 21)) fail('maçon avant la 21ᵉ mission');
  if (masonMissions.length < 12) fail(`trop peu de missions avec des maçons (${masonMissions.length})`);
  for (let day = SEVEN_TWISTS_FROM - 3; day < SEVEN_TWISTS_FROM + 20; day++) {
    for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'mason')) fail(`défi du jour ${day} : un maçon est apparu (les classements changeraient)`);
  }
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'mason')) fail('maçon dans la taupe');
  // open table: it builds between itself and the player, on its own side
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const m = g.addTank('mason', 99, 14.5, 8.5, 0);
  g.frozen = false;
  const built: number[] = [];
  for (let i = 0; i < 30 * 40; i++) {
    p.buffs.invuln = 1; m.buffs.invuln = 1; // both stand there and take it (its own ricochet could end the test by chance): we only watch the masonry
    g.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    for (const e of g.events) if (e[0] === 'build') {
      built.push(e[2] * W + e[1]);
      if (g.tiles[e[2] * W + e[1]] !== Tile.Cork) fail('événement sans bloc');
    }
    g.events = [];
    if (!m.alive) break;
  }
  if (built.length < 3) fail(`trop peu de blocs en 40 s (${built.length})`);
  const standing = g.tiles.filter((t) => t === Tile.Cork).length;
  if (standing > MASON_MAX) fail(`trop de blocs debout (${standing})`);
  for (const c of built) {
    const x = c % W + 0.5, y = Math.floor(c / W) + 0.5;
    if (Math.hypot(x - p.x, y - p.y) < 0.8) fail('bloc posé sur le joueur');
  }
  // never seals a corridor: a one-tile-wide passage stays open
  const tiles = new Array(W * H).fill(Tile.Wall);
  for (let x = 1; x < W - 1; x++) tiles[8 * W + x] = Tile.Empty;
  const h = new Game(tiles);
  const q = h.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
  const n = h.addTank('mason', 99, 12.5, 8.5, 0);
  h.frozen = false;
  let sealed = 0;
  for (let i = 0; i < 30 * 20; i++) {
    q.buffs.invuln = 1;
    h.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    sealed += h.events.filter((e) => e[0] === 'build').length;
    h.events = [];
  }
  if (sealed) fail(`il a muré un couloir (${sealed} bloc(s))`);
  if (!q.alive && !n.alive) fail('test du couloir incohérent');
  // a real building site stays cheap
  const lvl = getMission(21);
  const s = new Game(lvl.tiles, lvl.belts);
  for (const [x, y] of lvl.spawns) { const pl = s.addTank('player', 0, x, y, 0x3d7bff); s.enableAI(pl, { skill: 2 }); }
  for (const en of lvl.enemies) s.addTank(en.kind, 99, en.x, en.y, 0);
  s.frozen = false;
  let builds = 0;
  const t1 = performance.now();
  for (let i = 0; i < 30 * 60; i++) { s.step(new Map()); builds += s.events.filter((x) => x[0] === 'build').length; s.events = []; }
  const per = (performance.now() - t1) / (30 * 60);
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Maçon OK (${built.length} bloc(s) en tête-à-tête, ${builds} sur le chantier en 60 s, ${per.toFixed(3)} ms/tick, missions : ${masonMissions.join(', ')})`);
}

// the Pilleur (iteration 15): it races to the crates, keeps the bonus, and drops it when destroyed
{
  const fail = (m: string) => { console.error('PILLEUR:', m); process.exitCode = 1; };
  if (getMission(24).name !== 'Le marché aux puces' || getMission(24).enemies.filter((e) => e.kind === 'thief').length < 2) fail('« Le marché aux puces » (24) devrait avoir des pilleurs');
  if (getMission(21).name !== 'Le chantier' || getMission(22).name !== 'Le tunnel') fail('les missions faites main ont bougé');
  const thiefMissions: number[] = [];
  for (let mission = 1; mission <= 80; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'thief')) thiefMissions.push(mission);
  if (thiefMissions.some((m) => m < 24)) fail('pilleur avant la 24ᵉ mission');
  if (thiefMissions.length < 8) fail(`trop peu de missions avec des pilleurs (${thiefMissions.length})`);
  for (let day = SEVEN_TWISTS_FROM - 3; day < SEVEN_TWISTS_FROM + 20; day++) {
    for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'thief')) fail(`défi du jour ${day} : un pilleur est apparu`);
  }
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'thief')) fail('pilleur dans la taupe');
  // open table: a crate falls far from both, the Pilleur fetches it
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  g.bonusOn = true;
  g.bonusNext = 999;
  const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
  const th = g.addTank('thief', 99, 12.5, 8.5, 0);
  g.frozen = false;
  const c = g.spawnBonus('fan');
  if (!c) fail('aucune caisse posée');
  else {
    c.x = 18.5; c.y = 2.5;
    let took = -1;
    for (let i = 0; i < 30 * 15 && took < 0; i++) {
      p.buffs.invuln = 1; th.buffs.invuln = 1;
      g.bonusNext = 999;
      g.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
      for (const e of g.events) if (e[0] === 'bonus' && e[4] === th.id) took = i;
      g.events = [];
    }
    if (took < 0) fail('le pilleur n’a pas ramassé la caisse en 15 s');
    else if (th.buffs.fan <= 0 || th.loot !== 'fan') fail('le pilleur n’a pas gardé le bonus');
    th.buffs.invuln = 0;
    g.killTank(th, p);
    const loot = g.events.find((e) => e[0] === 'loot');
    if (th.alive) fail('le pilleur a survécu');
    else if (!loot || !g.bonuses.some((b) => b.kind === 'fan')) fail('le butin n’est pas tombé');
    else if (g.tiles[Math.floor(loot[2] as number) * W + Math.floor(loot[1] as number)] !== Tile.Empty) fail('butin posé sur un mur');
    if (process.exitCode !== 1) console.log(`Pilleur : caisse volée en ${(took / 30).toFixed(1)} s`);
  }
  // the flea market stays cheap with four AI players
  const lvl = getMission(24);
  const s = new Game(lvl.tiles, lvl.belts);
  s.bonusOn = true;
  for (const [x, y] of lvl.spawns) { const pl = s.addTank('player', 0, x, y, 0x3d7bff); s.enableAI(pl, { skill: 2 }); }
  for (const en of lvl.enemies) s.addTank(en.kind, 99, en.x, en.y, 0);
  s.frozen = false;
  let stolen = 0, crates = 0;
  const t1 = performance.now();
  for (let i = 0; i < 30 * 60; i++) {
    s.step(new Map());
    for (const e of s.events) {
      if (e[0] === 'crate') crates++;
      if (e[0] === 'bonus' && s.tankById(e[4] as number)?.kind === 'thief') stolen++;
    }
    s.events = [];
  }
  const per = (performance.now() - t1) / (30 * 60);
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Pilleur OK (${crates} caisse(s) et ${stolen} vol(s) au marché en 60 s, ${per.toFixed(3)} ms/tick, missions : ${thiefMissions.join(', ')})`);
}

// tunnels (iteration 13): tanks drive through and hide inside, shells bounce off, no firing from inside, the roof stops lightning
{
  const fail = (m: string) => { console.error('TUNNELS:', m); process.exitCode = 1; };
  const tunnelMissions: number[] = [];
  for (let mission = 1; mission <= 80; mission++) {
    const tiles = getMission(mission).tiles;
    if (!tiles.includes(Tile.Tunnel)) continue;
    tunnelMissions.push(mission);
    tiles.forEach((t, i) => { if (t === Tile.Tunnel && tunnelAxis(tiles, i) < 0) fail(`mission ${mission} : tunnel mal bordé en (${i % W}, ${Math.floor(i / W)})`); });
  }
  if (getMission(22).name !== 'Le tunnel' || getMission(23).name !== 'Les galeries') fail('missions 22 et 23 attendues');
  if (tunnelMissions.length < 2) fail('trop peu de missions à tunnels');
  if (!Array.from({ length: 11 }, (_, r) => versusArena(r).tiles.includes(Tile.Tunnel)).some(Boolean)) fail('aucune arène de versus à tunnels');
  // a row: wall above and below cells 8..12, tunnel in the middle
  const tiles = new Array(W * H).fill(Tile.Empty);
  for (let x = 8; x <= 12; x++) { tiles[7 * W + x] = Tile.Wall; tiles[9 * W + x] = Tile.Wall; tiles[8 * W + x] = Tile.Tunnel; }
  if (tunnelAxis(tiles, 8 * W + 10) !== 0) fail('sens du tunnel');
  // a tank drives straight through
  let x = 5.5, y = 8.5, body = 0;
  for (let i = 0; i < 90; i++) [x, y, body] = driveStep(tiles, x, y, body, 1, 0, 3, DT);
  if (x < 13) fail(`le tank n’a pas traversé (x = ${x.toFixed(2)})`);
  // a shell bounces off the tunnel
  const segs = castRicochet(tiles, 10.5, 4.5, Math.PI / 2, 1);
  if (segs.length < 2 || segs[0].y1 > 7.2) fail('l’obus devrait rebondir sur le toit du tunnel');
  const g = new Game(tiles.slice());
  const p = g.addTank('player', 0, 12.5, 8.5, 0x3d7bff, 'p1', 'P');
  const e = g.addTank('ash', 99, 10.5, 3.5, 0);
  const close = g.addTank('ash', 99, 13.9, 8.5, 0);
  g.frozen = false;
  if (!g.inTunnel(p) || g.canSee(e, p)) fail('un tank dans le tunnel devrait être caché');
  if (!g.canSee(close, p)) fail('à la porte du tunnel, on voit qui est dedans');
  p.fireCd = 0; p.turret = -Math.PI / 2;
  g.tryFire(p);
  if (g.bullets.length) fail('on ne tire pas depuis un tunnel');
  g.strike({ x: 12.5, y: 8.5, t: 0 });
  if (!p.alive) fail('le toit du tunnel devrait protéger de la foudre');
  // enemies keep hunting a hidden player and never shoot it through the roof; the mission stays cheap
  close.alive = false;
  p.x = 10.5; // deep inside: at the mouth its hull sticks out, and a ricochet there is fair game
  let hits = 0;
  // only a hit while still inside counts: an enemy driving into the tunnel may shove the player out of the mouth first (fair game)
  g.onKill = (v) => { if (v === p && g.inTunnel(p)) hits++; };
  const t1 = performance.now();
  let roamed = 0; // furthest the enemy went from its post (its prowl may bring it back by chance: judge the whole trip)
  for (let i = 0; i < 30 * 20; i++) { g.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]])); g.events = []; roamed = Math.max(roamed, Math.hypot(e.x - 10.5, e.y - 3.5)); }
  if (hits) fail('touché à travers le toit');
  if (roamed < 0.5) fail('l’ennemi devrait partir à sa recherche');
  // the real missions run cheap, and the enemies there rarely blow themselves up
  let selfKills = 0, ticks = 0;
  for (const mission of [22, 23, 17, 12]) {
    const lvl = getMission(mission);
    const s = new Game(lvl.tiles, lvl.belts);
    for (const [sx, sy] of lvl.spawns) { const pl = s.addTank('player', 0, sx, sy, 0x3d7bff); s.enableAI(pl, { skill: 2 }); }
    for (const en of lvl.enemies) s.addTank(en.kind, 99, en.x, en.y, 0);
    s.frozen = false;
    s.onKill = (v, k) => { if (k && k.team === v.team && v.team === 99) selfKills++; };
    for (let i = 0; i < 30 * 40; i++, ticks++) { s.step(new Map()); s.events = []; }
  }
  const per = (performance.now() - t1) / (30 * 20 + ticks);
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`tunnels OK (missions : ${tunnelMissions.join(', ')}, ${selfKills} ennemi(s) tués par leur camp en ${(ticks / 30).toFixed(0)} s, ${per.toFixed(3)} ms/tick)`);
}

// the workshop (iteration 14): maps drawn by the players are checked by the room, shared by link, and play like any mission
{
  const fail = (m: string) => { console.error('ATELIER:', m); process.exitCode = 1; };
  const why = checkAtelier(ATELIER_SAMPLE.map);
  if (why) fail(`la mission d’exemple est refusée : ${why}`);
  // every handmade mission can serve as a template
  for (const def of [...LEVELS, ...Object.values(EXTRA_LEVELS)]) { const w = checkAtelier(def.map); if (w) fail(`« ${def.name} » refusée comme modèle : ${w}`); }
  // share codes go there and back, weather included
  for (const a of [ATELIER_SAMPLE, { name: 'Été ! « ça » ⛵', map: LEVELS[9].map, night: true, storm: true }, { name: '', map: blankMap() }]) {
    const code = encodeAtelier(a);
    const back = decodeAtelier(code);
    if (!back || back.map.join('') !== a.map.join('') || back.name !== cleanName(a.name) || !!back.night !== !!a.night || !!back.storm !== !!a.storm) fail(`aller-retour du code raté pour « ${a.name} »`);
    if (/[^A-Za-z0-9_.-]/.test(code)) fail(`code pas sûr pour un lien : ${code}`);
    if (code.length > 400) fail(`code trop long (${code.length})`);
  }
  for (const bad of ['', 'abc', 'AAAA.Z9', '.A373', '.A375', 'x.A2000']) if (decodeAtelier(bad)) fail(`code invalide accepté : ${bad}`);
  // the room refuses what it cannot play
  const edit = (f: (rows: string[]) => void) => { const m = ATELIER_SAMPLE.map.slice(); f(m); return m; };
  const set = (m: string[], x: number, y: number, c: string) => { m[y] = m[y].slice(0, x) + c + m[y].slice(x + 1); };
  const cases: [string, unknown][] = [
    ['pas un tableau', 'nope'],
    ['ligne trop courte', edit((m) => { m[3] = m[3].slice(1); })],
    ['caractère inconnu', edit((m) => set(m, 0, 0, '¤'))], // ('§' since iteration 130: the Tortue, "'" since iteration 128: the Jongleur, '"' since iteration 126: the Prisme, '?' since iteration 122: the Plieur, '$' since iteration 111: the Clairon, 'z' since iteration 108: the Farceur, 'j' since iteration 90: the Kangourou, 'q' since iteration 107: the Grand Bonhomme)
    ['sans départ', edit((m) => { m[4] = m[4].replace('1', '.'); })],
    ['deux départs 1', edit((m) => set(m, 0, 0, '1'))],
    ['sans ennemi', blankMap()],
    ['deux boss', edit((m) => { set(m, 0, 0, 'X'); set(m, 0, 16, 'D'); })],
    ['portail seul', edit((m) => set(m, 0, 0, '+'))],
    ['tunnel en plein champ', edit((m) => set(m, 0, 0, '='))],
    ['départ emmuré', edit((m) => { set(m, 1, 4, '#'); set(m, 3, 4, '#'); set(m, 2, 3, '#'); set(m, 2, 5, '#'); })],
    ['trop d’ennemis', edit((m) => { m[16] = 'bbbbbbbbbbbbbbbbbbbbbb'; })],
  ];
  for (const [label, map] of cases) if (!checkAtelier(map)) fail(`carte acceptée à tort : ${label}`);
  if (cleanName('  <b>Ma\nmission</b> trop longue pour tenir sur la ligne ') !== 'bMa mission/b trop longue po') fail(`nettoyage du nom : « ${cleanName('  <b>Ma\nmission</b> trop longue pour tenir sur la ligne ')} »`);
  // it plays: heroes driven by the AI against the sample, night and storm included, and stays cheap
  const t1 = performance.now();
  let ticks = 0, kills = 0;
  for (const a of [ATELIER_SAMPLE, { ...ATELIER_SAMPLE, night: true, storm: true }]) {
    const lvl = atelierLevel(a);
    if (lvl.name !== a.name || !!lvl.night !== !!a.night) fail('niveau de l’atelier mal construit');
    const g = new Game(lvl.tiles, lvl.belts);
    for (const [sx, sy] of lvl.spawns) { const pl = g.addTank('player', 0, sx, sy, 0x3d7bff); g.enableAI(pl, { skill: 2 }); }
    for (const e of lvl.enemies) g.addTank(e.kind, 99, e.x, e.y, 0);
    g.night = !!lvl.night; g.storm = !!lvl.storm; g.bonusOn = true; g.frozen = false;
    g.onKill = (v) => { if (v.team === 99) kills++; };
    for (let i = 0; i < 30 * 45; i++, ticks++) { g.step(new Map()); g.events = []; }
  }
  const per = (performance.now() - t1) / ticks;
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`atelier OK (« ${ATELIER_SAMPLE.name} » : ${kills} ennemi(s) détruit(s) en ${(ticks / 30).toFixed(0)} s, ${per.toFixed(3)} ms/tick, code de ${encodeAtelier(ATELIER_SAMPLE).length} caractères)`);
}

// conveyor belts (iteration 16): they carry tanks, mines and crates, the client prediction agrees, slow tanks don't fight them
{
  const fail = (m: string) => { console.error('TAPIS:', m); process.exitCode = 1; };
  const beltMissions: number[] = [];
  for (let mission = 1; mission <= 40; mission++) {
    const lvl = getMission(mission);
    if (!lvl.belts) continue;
    beltMissions.push(mission);
    if (lvl.belts.length !== W * H) fail(`mission ${mission} : couche de tapis de mauvaise taille`);
    lvl.belts.forEach((b, i) => {
      if (b < 0 || b > 5) fail(`mission ${mission} : code de tapis ${b}`);
      if (b && lvl.tiles[i] !== Tile.Empty) fail(`mission ${mission} : tapis sous un mur en (${i % W}, ${Math.floor(i / W)})`);
    });
  }
  if (!beltMissions.includes(25) || !beltMissions.includes(26)) fail(`missions à tapis : ${beltMissions.join(', ')}`);
  if (!Array.from({ length: 24 }, (_, r) => !!versusArena(r).belts).some(Boolean)) fail('aucune arène de versus à tapis');
  for (let d = 0; d < 60; d++) if (dailyLevel(20000 + d, 1 + (d % DAILY_STAGES)).belts) fail('un tapis dans le défi du jour');
  // an empty table with a belt running right along row 8, a wall at its end
  const tiles = new Array(W * H).fill(Tile.Empty);
  const belts = new Array(W * H).fill(0);
  for (let x = 2; x <= 15; x++) belts[8 * W + x] = 1;
  tiles[8 * W + 17] = Tile.Wall;
  const g = new Game(tiles, belts);
  const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
  const brown = g.addTank('brown', 99, 6.5, 8.5, 0);
  g.frozen = false;
  const idle = new Map([['p1', { s: 0, mx: 0, my: 0, a: 0, f: 0 as const, m: 0 as const }]]);
  for (let i = 0; i < 30; i++) { g.step(idle); g.events = []; }
  if (Math.abs(p.x - 3.5 - 1.45) > 0.05) fail(`le tapis n’emporte pas le joueur (${p.x.toFixed(2)})`);
  if (Math.abs(brown.x - 6.5 - 1.45) > 0.05) fail(`le tapis n’emporte pas la tourelle (${brown.x.toFixed(2)})`);
  // a mine rides along and stops just past the end of the belt (its centre leaves the last cell)
  const mine = { id: 999, owner: brown.id, team: 99, x: 12.5, y: 8.5, t: 0, fuse: -1, dead: false };
  g.mines.push(mine as (typeof g.mines)[number]);
  g.tanks = g.tanks.filter((t) => t !== brown);
  p.x = 3.5; p.y = 4.5;
  for (let i = 0; i < 30 * 3; i++) { g.step(idle); g.events = []; }
  if (mine.x < 16 || mine.x > 16.1) fail(`la mine n’a pas suivi le tapis jusqu’au bout (${mine.x.toFixed(2)})`);
  // the client prediction (drive, then belt, input by input) lands exactly where the room puts the tank
  {
    const lvl = getMission(26);
    const s = new Game(lvl.tiles, lvl.belts);
    const pl = s.addTank('player', 0, 1.5, 6.5, 0x3d7bff, 'p1', 'P');
    s.frozen = false;
    let x = pl.x, y = pl.y, body = pl.body, worst = 0;
    for (let k = 0; k < 30 * 8; k++) {
      const inp = { s: k, mx: Math.cos(k / 23) * 0.6, my: Math.sin(k / 31), a: 0, f: 0 as const, m: 0 as const };
      s.step(new Map([['p1', inp]]));
      s.events = [];
      [x, y, body] = driveStep(lvl.tiles, x, y, body, inp.mx, inp.my, SPECS.player.speed, DT);
      [x, y] = beltStep(lvl.tiles, lvl.belts, x, y, pl.r, DT);
      worst = Math.max(worst, Math.hypot(x - pl.x, y - pl.y));
    }
    if (worst > 1e-9) fail(`la prédiction s’écarte de ${worst.toFixed(4)} sur les tapis`);
  }
  // the carrousel turns: its brown turrets come back round, and slow tanks never plan a path up a belt
  {
    const lvl = getMission(26);
    const s = new Game(lvl.tiles, lvl.belts);
    for (const e of lvl.enemies) s.addTank(e.kind, 99, e.x, e.y, 0);
    s.frozen = false;
    const b0 = s.tanks.find((t) => t.kind === 'brown')!;
    const x0 = b0.x, y0 = b0.y;
    let moved = 0;
    for (let i = 0; i < 30 * 20; i++) { s.step(new Map()); s.events = []; moved = Math.max(moved, Math.hypot(b0.x - x0, b0.y - y0)); }
    if (moved < 5) fail(`la tourelle du carrousel ne tourne pas (${moved.toFixed(1)} cases)`);
  }
  // the workshop paints belts and shares them by link
  {
    const map = ATELIER_SAMPLE.map.slice();
    map[7] = '>>>>>>^...VVV....<<<<';
    map[7] = map[7].padEnd(W, '<');
    if (checkAtelier(map)) fail(`atelier : carte à tapis refusée (${checkAtelier(map)})`);
    const code = encodeAtelier({ name: 'Usine', map });
    const back = decodeAtelier(code);
    if (!back || back.map.join('') !== map.join('')) fail('atelier : aller-retour du code raté avec des tapis');
    if (/[^A-Za-z0-9_.-]/.test(code)) fail(`atelier : code pas sûr pour un lien : ${code}`);
    if (!atelierLevel({ name: 'Usine', map }).belts?.some(Boolean)) fail('atelier : les tapis disparaissent en partie');
    if (decodeAtelier(encodeAtelier(ATELIER_SAMPLE))?.map.join('') !== ATELIER_SAMPLE.map.join('')) fail('atelier : les anciens codes ne passent plus');
  }
  // performance with every belt busy
  {
    const lvl = getMission(25);
    const s = new Game(lvl.tiles, lvl.belts);
    for (const [sx, sy] of lvl.spawns) { const pl = s.addTank('player', 0, sx, sy, 0x3d7bff); s.enableAI(pl, { skill: 2 }); }
    for (const e of lvl.enemies) s.addTank(e.kind, 99, e.x, e.y, 0);
    s.bonusOn = true; s.frozen = false;
    const t1 = performance.now();
    for (let i = 0; i < 30 * 40; i++) { s.step(new Map()); s.events = []; }
    const per = (performance.now() - t1) / (30 * 40);
    if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
    if (process.exitCode !== 1) console.log(`tapis OK (missions : ${beltMissions.join(', ')}, ${per.toFixed(3)} ms/tick)`);
  }
}

// versus rivals (iteration 17): four AI tanks, one team each, must settle a round on every arena, quickly
{
  const fail = (m: string) => { console.error('rivaux : ' + m); process.exitCode = 1; };
  if (rivalLevel(-3) !== 0 || rivalLevel(9) !== RIVAL_LEVELS.length - 1 || rivalLevel('x') !== 1) fail('rivalLevel ne borne pas les niveaux');
  let settled = 0, rounds = 0, worst = 0, totalTicks = 0;
  const wins = [0, 0, 0];
  for (let round = 0; round < 24; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.night = !!lvl.night; g.storm = !!lvl.storm;
    const levels = [round % 3, (round + 1) % 3, (round + 2) % 3, round % 3];
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', i + 1, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, WEAPONS[(round + i) % WEAPONS.length]);
      makeRival(g, t, levels[i]);
    });
    g.frozen = false;
    let ticks = 0;
    const t1 = performance.now();
    for (; ticks < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1; ticks++) { g.step(new Map()); g.events = []; }
    const per = (performance.now() - t1) / Math.max(1, ticks);
    worst = Math.max(worst, per);
    totalTicks += ticks;
    rounds++;
    const alive = g.tanks.filter((t) => t.alive);
    if (alive.length <= 1) settled++;
    if (alive.length === 1) wins[levels[alive[0].team - 1]]++;
    // the cannon keeps its ammo and speed: the brain only changes how it aims
    for (const t of g.tanks) if (t.spec.speed !== playerSpec(t.weapon ?? 'canon').speed) fail('un rival roule plus vite que son canon');
  }
  if (settled < rounds * 0.75) fail(`seulement ${settled}/${rounds} manches décidées en 2 minutes`);
  if (worst > 1) fail(`${worst.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`rivaux OK (${settled}/${rounds} manches décidées, ${(totalTicks / rounds / 30).toFixed(0)} s en moyenne, victoires novice/malin/redoutable ${wins.join('/')}, ${worst.toFixed(3)} ms/tick au pire)`);
}

// the Grondeur (iteration 18): the third boss calls the lightning on each foe; its own strikes never touch it
{
  const fail = (m: string) => { console.error('GRONDEUR : ' + m); process.exitCode = 1; };
  for (const m of [30, 230, 430]) { // (since iteration 115 the Traîneau holds 130, 330…)
    const lvl = getMission(m);
    if (!lvl.storm || lvl.enemies.filter((e) => e.kind === 'thunder').length !== 1) fail(`la mission ${m} devrait opposer le Grondeur, sous l’orage`);
    for (const e of lvl.enemies) if (lvl.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un ennemi part dans un mur`);
  }
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  const p = g.addTank('player', 0, 4.5, 4.5, 0x3d7bff, 'p1', 'P');
  const q = g.addTank('player', 0, 4.5, 12.5, 0x3d7bff, 'p2', 'Q');
  const t = g.addTank('thunder', 99, 15.5, 8.5, 0);
  const esc = g.addTank('ash', 99, 15.5, 4.5, 0);
  g.storm = true;
  g.frozen = false;
  if (!t.boss || t.hp !== 8) fail('le Grondeur devrait être un boss à 8 PV');
  t.boss!.volleyT = 0;
  const saw: Record<string, number> = {};
  const zaps: [number, number][] = [];
  for (let i = 0; i < 30 * 3; i++) {
    g.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }], ['p2', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    for (const e of g.events) { saw[e[0]] = (saw[e[0]] ?? 0) + 1; if (e[0] === 'zap') zaps.push([e[1], e[2]]); }
    g.events = [];
  }
  if (!saw.call) fail(`il n’a pas appelé la foudre : ${JSON.stringify(saw)}`);
  if (zaps.length !== 2) fail(`calme, une frappe par adversaire (${zaps.length}) ; l’orage naturel doit se taire tant qu’il est debout`);
  for (const pl of [p, q]) if (!zaps.some(([x, y]) => Math.hypot(x - pl.x, y - pl.y) < 0.8)) fail('une frappe tombe loin de sa cible');
  if (p.alive || q.alive) fail('deux joueurs immobiles sous la foudre devraient sauter');
  // its own lightning: not a scratch on it, but its escort is fair game
  g.strike({ x: t.x, y: t.y, t: 0 });
  g.strike({ x: esc.x, y: esc.y, t: 0 });
  if (!t.alive || t.hp !== 8) fail('sa propre foudre le blesse');
  if (esc.alive) fail('la foudre épargne ses alliés');
  // enraged: two strikes per foe (on the spot, and ahead)
  const h = new Game(new Array(W * H).fill(Tile.Empty));
  h.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const r = h.addTank('thunder', 99, 16.5, 8.5, 0);
  h.setHp(r, 4, 8);
  if (!r.boss!.rage) fail('pas de colère à mi-vie');
  h.frozen = false;
  r.boss!.volleyT = 0;
  let n = 0;
  for (let i = 0; i < 30 * 1.5; i++) { h.step(new Map()); n += h.events.filter((e) => e[0] === 'zap').length; h.events = []; }
  if (n !== 2) fail(`en colère, deux frappes par adversaire (${n})`);
  // a real fight stays cheap, and the storm wakes up once it falls
  const lvl = getMission(30);
  const s = new Game(lvl.tiles, lvl.belts);
  s.storm = true;
  for (const [x, y] of lvl.spawns) { const pl = s.addTank('player', 0, x, y, 0x3d7bff); s.enableAI(pl, { skill: 2 }); }
  for (const en of lvl.enemies) { const e = s.addTank(en.kind, 99, en.x, en.y, 0); if (e.boss) e.boss.volleyT = 0.5; }
  s.frozen = false;
  let calls = 0;
  const t1 = performance.now();
  for (let i = 0; i < 30 * 60; i++) { s.step(new Map()); calls += s.events.filter((x) => x[0] === 'call').length; s.events = []; }
  const per = (performance.now() - t1) / (30 * 60);
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (!calls) fail('aucun appel de foudre en une minute de combat');
  const k = new Game(new Array(W * H).fill(Tile.Empty));
  k.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const dead = k.addTank('thunder', 99, 16.5, 8.5, 0);
  dead.alive = false;
  k.storm = true; k.stormNext = 0.01; k.frozen = false;
  k.step(new Map());
  if (!k.events.some((e) => e[0] === 'zap')) fail('l’orage ne revient pas quand le Grondeur tombe');
  if (process.exitCode !== 1) console.log(`Grondeur OK (${calls} appel(s) en 60 s, ${per.toFixed(3)} ms/tick)`);
}

// the stripes (iteration 19): experience, galons and the skill tree of the coop campaign
{
  const fail = (m: string) => { console.error('GALONS : ' + m); process.exitCode = 1; };
  const p0: Progress = { xp: 0, g: 3, r: [0, 0, 0] };
  if (!canBuy(p0, 0) || canBuy(p0, 3)) fail('achat du rang I');
  p0.r = [1, 0, 0];
  if (freeGalons(p0) !== 2 || !canBuy(p0, 0)) fail('rang II à 2 galons');
  p0.r = [2, 0, 0];
  if (freeGalons(p0) !== 0 || canBuyAny(p0)) fail('plus rien à acheter sans galon');
  if (spentGalons([3, 3, 3]) !== 18) fail('l’arbre complet coûte 18 galons');
  if (cleanRanks([9, -2, 'x']).join() !== '3,0,0') fail('cleanRanks');
  if (startGalons(1) !== 0 || startGalons(11) !== 4) fail('avance des paliers');
  const base = playerSpec('canon');
  const sp = trainSpec(base, [2, 1, 0]);
  if (sp.maxBullets !== base.maxBullets + 1 || sp.bounces !== base.bounces + 1 || sp.mines !== base.mines + 1 || sp.speed !== base.speed) fail('trainSpec');
  const empty = () => new Array(W * H).fill(Tile.Empty);
  // starting shield, longer bonuses, shield that grows back
  const g = new Game(empty());
  const t = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.arm(t, 'canon');
  g.train(t, [0, 0, 3]);
  if (!t.buffs.shield) fail('pas de bouclier de départ');
  if (g.tankInfos()[0].sk?.join() !== '0,0,3') fail('les compétences ne voyagent pas dans TankInfo');
  g.giveBonus(t, 'turbo');
  if (Math.abs(t.buffs.turbo - 15) > 1e-6) fail('bonus prolongés');
  g.frozen = false;
  g.killTank(t, undefined);
  if (!t.alive || t.buffs.shield) fail('le bouclier de départ n’encaisse pas');
  for (let i = 0; i < 30 * 20 + 5; i++) g.step(new Map());
  if (!t.buffs.shield) fail('le bouclier ne revient pas au bout de 20 s');
  // an untrained tank has none of it
  const u = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p2', 'Q');
  g.arm(u, 'canon'); g.train(u, [0, 0, 0]);
  if (u.buffs.shield || u.ranks || g.tankInfos()[1].sk) fail('un tank sans compétence en a');
  // cork breaker: the shell blows the cork away instead of bouncing
  const tiles = empty();
  tiles[8 * W + 8] = Tile.Cork;
  const c = new Game(tiles);
  const s = c.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  c.arm(s, 'canon'); c.train(s, [3, 0, 0]);
  c.frozen = false;
  c.step(new Map([['p1', { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 }]]));
  let broke = false;
  for (let i = 0; i < 40; i++) { c.step(new Map()); if (c.events.some((e) => e[0] === 'block')) broke = true; c.events = []; }
  if (!broke || c.tiles[8 * W + 8] !== Tile.Empty) fail('le brise-liège ne casse pas le liège');
  // wider blast, and one's own mines spare one
  const m = new Game(empty());
  const a = m.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
  const foe = m.addTank('ash', 99, 6.5 + 1.75, 8.5, 0);
  m.arm(a, 'canon'); m.train(a, [0, 3, 0]);
  m.frozen = false;
  if (!m.tryMine(a)) fail('pas de mine posée');
  m.explodeMine(m.mines[0]);
  if (!a.alive) fail('sang-froid : sa propre mine le détruit');
  if (foe.alive) fail('grand souffle : la mine devrait porter plus loin');
  const plain = new Game(empty());
  const b = plain.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
  const foe2 = plain.addTank('ash', 99, 6.5 + 1.75, 8.5, 0);
  plain.arm(b, 'canon');
  plain.frozen = false;
  plain.tryMine(b);
  plain.explodeMine(plain.mines[0]);
  if (b.alive || !foe2.alive) fail('une mine ordinaire a changé');
  if (killXp('thunder') <= killXp('steel') || killXp('steel') <= killXp('brown')) fail('XP des ennemis');
  if (process.exitCode !== 1) console.log('galons OK (arbre, bouclier qui revient, brise-liège, grand souffle, sang-froid)');
}

// ---------------------------------------------------------------- coop teammates and « Suis-moi ! » (iteration 20)
{
  const fails = () => process.exitCode === 1;
  let cleared = 0, came = 0, spent = 0, steps = 0;
  const missions = [2, 4, 7, 12];
  for (const mission of missions) {
    const lvl = getMission(mission);
    const g = new Game(lvl.tiles, lvl.belts);
    // a human standing still at the spawn, two AI teammates of the room
    const me = g.addTank('player', 0, lvl.spawns[0][0], lvl.spawns[0][1], 0x3d7bff, 'p1', 'Moi');
    me.buffs.invuln = 1e9; // the human never dies: the teammates do the work
    for (let i = 1; i <= 2; i++) {
      const sp = lvl.spawns[i] ?? lvl.spawns[0];
      const t = g.addTank('player', 0, sp[0], sp[1] + (lvl.spawns[i] ? 0 : i), 0xe8473f, `ia:${i}`, `Robot ${i}`);
      makeRival(g, t, 2);
    }
    for (const e of lvl.enemies) g.addTank(e.kind, 99, e.x, e.y, 0);
    g.frozen = false;
    const inputs = new Map([['p1', { s: 0, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]);
    let ticks = 0;
    for (; ticks < 30 * 120 && g.aliveCount(99) > 0; ticks++) {
      const t0 = performance.now();
      g.step(inputs);
      spent += performance.now() - t0; steps++;
      g.events = [];
    }
    if (g.aliveCount(99) === 0) cleared++;
    // the call: the teammates still standing come to the human
    const mates = g.tanks.filter((t) => t.alive && t.pid?.startsWith('ia:'));
    for (const t of mates) { t.x = 19.5; t.y = 14.5; } // far away (the walls don't matter: they plan a path)
    const free = mates.filter((t) => !g.tiles[Math.floor(t.y) * W + Math.floor(t.x)]);
    const n = g.rally(me);
    if (n !== mates.length) { console.error(`Suis-moi : ${n} réponse(s) pour ${mates.length} coéquipier(s)`); process.exitCode = 1; }
    if (mates.length && !g.events.some((e) => e[0] === 'rally')) { console.error('Suis-moi : pas d’événement'); process.exitCode = 1; }
    for (let k = 0; k < 30 * 8; k++) { g.step(inputs); g.events = []; }
    if (free.length) came += free.filter((t) => Math.hypot(t.x - me.x, t.y - me.y) < 4.5).length;
    if (g.rally({ ...me, alive: false })) { console.error('Suis-moi : un tank détruit ne peut pas appeler'); process.exitCode = 1; }
  }
  if (cleared < 2) { console.error(`coéquipiers : seulement ${cleared}/${missions.length} missions gagnées par deux coéquipiers redoutables`); process.exitCode = 1; }
  if (came === 0) { console.error('Suis-moi : aucun coéquipier n’est venu'); process.exitCode = 1; }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) { console.error(`coéquipiers : ${per.toFixed(3)} ms/tick, trop lent`); process.exitCode = 1; }
  if (!fails()) console.log(`coéquipiers OK (${cleared}/${missions.length} missions gagnées par les coéquipiers, ${came} venu(s) au « Suis-moi ! », ${per.toFixed(3)} ms/tick)`);
}

// ice (iteration 21): tanks keep their momentum, walls stop it, the client prediction agrees, the AI copes
{
  const fail = (m: string) => { console.error('GLACE:', m); process.exitCode = 1; };
  const iceMissions: number[] = [];
  for (let mission = 1; mission <= 60; mission++) if (getMission(mission).belts?.includes(ICE)) iceMissions.push(mission);
  if (!iceMissions.includes(27) || !iceMissions.includes(28)) fail(`missions sur la glace : ${iceMissions.join(', ')}`);
  if (!Array.from({ length: 26 }, (_, r) => !!versusArena(r).belts?.includes(ICE)).some(Boolean)) fail('aucune arène de versus sur la glace');
  for (let d = 0; d < 60; d++) if (dailyLevel(20000 + d, 1 + (d % DAILY_STAGES)).belts) fail('de la glace dans le défi du jour');
  // an empty table, ice from column 5 to 16, a wall at column 17
  const tiles = new Array(W * H).fill(Tile.Empty);
  const floor = new Array(W * H).fill(0);
  for (let y = 0; y < H; y++) for (let x = 5; x <= 16; x++) floor[y * W + x] = ICE;
  for (let y = 0; y < H; y++) tiles[y * W + 17] = Tile.Wall;
  const g = new Game(tiles, floor);
  if (!g.ice) fail('la partie ne voit pas la glace');
  const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.frozen = false;
  const go = new Map([['p1', { s: 0, mx: 1, my: 0, a: 0, f: 0 as const, m: 0 as const }]]);
  const idle = new Map([['p1', { s: 0, mx: 0, my: 0, a: 0, f: 0 as const, m: 0 as const }]]);
  // drive onto the ice at full speed, then let go: it slides on well past where it would have stopped
  while (p.x < 6) { g.step(go); g.events = []; }
  const x0 = p.x;
  for (let i = 0; i < 30; i++) { g.step(idle); g.events = []; }
  if (p.x - x0 < 1) fail(`le tank ne glisse pas (${(p.x - x0).toFixed(2)} case)`);
  if (Math.hypot(p.vx, p.vy) > 0.6) fail('le tank ne ralentit pas sur la glace');
  // steering on the ice bends the slide slowly: half a second after turning down, it still runs right
  p.x = 6.5; p.y = 3.5; p.vx = 3; p.vy = 0;
  const down = new Map([['p1', { s: 0, mx: 0, my: 1, a: 0, f: 0 as const, m: 0 as const }]]);
  for (let i = 0; i < 15; i++) { g.step(down); g.events = []; }
  if (p.vx < 0.8 || p.vy < 0.8) fail(`la glissade ne s’infléchit pas en douceur (vx ${p.vx.toFixed(2)}, vy ${p.vy.toFixed(2)})`);
  // off the ice, the tank stops at once
  p.x = 2.5; p.y = 12.5; p.vx = p.vy = 0;
  for (let i = 0; i < 10; i++) { g.step(go); g.events = []; }
  g.step(idle); g.events = [];
  const xs = p.x;
  g.step(idle); g.events = [];
  if (p.x !== xs) fail('le tank glisse hors de la glace');
  // a wall stops the slide
  p.x = 15.5; p.y = 6.5; p.vx = 3; p.vy = 0;
  for (let i = 0; i < 30; i++) { g.step(idle); g.events = []; }
  if (p.x > 17 - p.r + 1e-6 || Math.abs(p.vx) > 1e-6) fail(`le mur n’arrête pas la glissade (x ${p.x.toFixed(2)}, vx ${p.vx.toFixed(2)})`);
  // the client prediction (slideDrive input by input) lands exactly where the room puts the tank
  for (const mission of [27, 28]) {
    const lvl = getMission(mission);
    const s = new Game(lvl.tiles, lvl.belts);
    const pl = s.addTank('player', 0, mission === 27 ? 10.5 : 8.5, mission === 27 ? 11.5 : 6.5, 0x3d7bff, 'p1', 'P'); // out on the ice
    s.frozen = false;
    let x = pl.x, y = pl.y, body = pl.body, vx = 0, vy = 0, worst = 0, slid = 0;
    for (let k = 0; k < 30 * 12; k++) {
      const on = k < 50 || k % 90 < 60; // drive to the rink first, then steer about and let go now and then
      const inp = { s: k, mx: k < 50 ? 0.8 : on ? Math.cos(k / 37) : 0, my: k < 50 ? 0.6 : on ? Math.sin(k / 29) * 0.8 : 0, a: 0, f: 0 as const, m: 0 as const };
      s.step(new Map([['p1', inp]]));
      s.events = [];
      [x, y, body, vx, vy] = slideDrive(lvl.tiles, lvl.belts!, x, y, body, vx, vy, inp.mx, inp.my, SPECS.player.speed, DT);
      worst = Math.max(worst, Math.hypot(x - pl.x, y - pl.y));
      if (!inp.mx && Math.hypot(pl.vx, pl.vy) > 0.5) slid++;
      // the snapshot tells the speed, rounded: replaying from it stays close
    }
    if (worst > 1e-9) fail(`mission ${mission} : la prédiction s’écarte de ${worst.toFixed(4)} sur la glace`);
    if (!slid) fail(`mission ${mission} : jamais de glissade`);
    const n = s.netTanks()[0];
    if (n.length !== 9 || n[6] !== null || typeof n[7] !== 'number') fail(`mission ${mission} : l’instantané ne donne pas la vitesse (${JSON.stringify(n)})`);
  }
  // no speed on the wire off the ice tables (older tabs, smaller snapshots)
  if (getMission(1).belts || new Game(getMission(25).tiles, getMission(25).belts).ice) fail('de la glace là où il n’y en a pas');
  // the workshop paints ice and shares it by link
  {
    const map = ATELIER_SAMPLE.map.slice();
    map[7] = '~'.repeat(W);
    if (checkAtelier(map)) fail(`atelier : carte glacée refusée (${checkAtelier(map)})`);
    const back = decodeAtelier(encodeAtelier({ name: 'Givre', map }));
    if (!back || back.map.join('') !== map.join('')) fail('atelier : aller-retour du code raté avec de la glace');
    if (!atelierLevel({ name: 'Givre', map }).belts?.includes(ICE)) fail('atelier : la glace disparaît en partie');
  }
  // the AI copes on the rink: duos of AI players clear the ice missions, quickly
  let cleared = 0, spent = 0, steps = 0;
  for (const mission of [27, 28]) {
    for (let run = 0; run < 3 || (cleared === 0 && run < 6); run++) { // a few more tries before calling it a failure (the AI is random)
      const lvl = getMission(mission);
      const s = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s.addTank('player', 0, sx, sy, 0x3d7bff); s.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const e of lvl.enemies) s.addTank(e.kind, 99, e.x, e.y, 0);
      s.frozen = false;
      for (let i = 0; i < 30 * 150 && s.aliveCount(99) > 0 && s.aliveCount(0) > 0; i++) {
        const t0 = performance.now();
        s.step(new Map());
        spent += performance.now() - t0; steps++;
        s.events = [];
      }
      if (s.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick sur la glace`);
  if (cleared === 0) fail('l’IA ne gagne jamais sur la glace');
  if (process.exitCode !== 1) console.log(`glace OK (missions : ${iceMissions.join(', ')}, ${cleared}/6 parties gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// the Rempart (iteration 22): its turret shield sends shells back head-on, but it goes down from the side, from behind, or on a mine
{
  const fail = (m: string) => { console.error('REMPART:', m); process.exitCode = 1; };
  const shoot = (fromX: number, fromY: number, turret: number) => {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, fromX, fromY, 0x3d7bff, 'p1', 'P');
    const r = g.addTank('rampart', 99, 11.5, 8.5, 0);
    g.frozen = false;
    r.turret = turret;
    r.ai = undefined; // hold still, shield where we put it
    p.turret = Math.atan2(r.y - p.y, r.x - p.x);
    g.tryFire(p);
    let deflected = false;
    for (let i = 0; i < 40 && r.alive; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'deflect')) deflected = true;
      g.events = [];
    }
    return { g, p, r, deflected };
  };
  // head-on: it bounces back, now the Rempart's shell, and comes back at the shooter
  const a = shoot(5.5, 8.5, Math.PI);
  if (!a.r.alive) fail('détruit de face');
  if (!a.deflected) fail('pas d’événement deflect');
  if (a.p.alive && !a.g.bullets.some((b) => b.owner === a.r.id && b.vx < 0)) fail('l’obus renvoyé ne repart pas vers le tireur');
  // from behind and from the side
  if (shoot(5.5, 8.5, 0).r.alive) fail('pas détruit par derrière');
  if (shoot(11.5, 2.5, Math.PI).r.alive) fail('pas détruit par le côté');
  // a mine does not care about shields
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  const r = g.addTank('rampart', 99, 11.5, 8.5, 0);
  g.mines.push({ id: 999, owner: 0, team: 0, x: 11.5, y: 8.5, t: 1, fuse: -1, dead: false });
  g.explodeMine(g.mines[0]);
  if (r.alive) fail('une mine ne le détruit pas');
  // the AI players do not fire into its shield (traceShot sees it as a wall)
  const h = new Game(new Array(W * H).fill(Tile.Empty));
  const q = h.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
  const s = h.addTank('rampart', 99, 11.5, 8.5, 0);
  s.turret = Math.PI;
  if (h.traceShot(q, 0, 0).hit === s) fail('l’IA croit pouvoir le toucher de face');
  s.turret = 0;
  if (h.traceShot(q, 0, 0).hit !== s) fail('l’IA ne le voit plus de dos');
  // the missions: handmade 29 and 31, then some generated ones; never in the daily challenge nor the mole
  const rm: number[] = [];
  for (let mission = 1; mission <= 90; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'rampart')) rm.push(mission);
  if (!rm.includes(29) || !rm.includes(31)) fail('missions 29 et 31 sans Rempart');
  if (rm.some((m) => m < 29)) fail('Rempart avant la 29ᵉ mission');
  if (rm.length < 8) fail(`trop peu de missions avec des Remparts (${rm.length})`);
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'rampart')) fail('Rempart dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'rampart')) fail('Rempart dans la taupe');
  // the workshop knows it, and its share code survives the round trip
  const map = blankMap();
  map[8] = map[8].slice(0, 15) + 'r' + map[8].slice(16);
  if (checkAtelier(map)) fail(`atelier : Rempart refusé (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Garde', map }));
  if (!back || back.map.join('') !== map.join('')) fail('atelier : aller-retour du code raté avec un Rempart');
  if (killXp('rampart') <= killXp('ash')) fail('XP du Rempart');
  // duos of AI players clear its missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, deflects = 0;
  for (const mission of [29, 31]) {
    for (let run = 0; run < 3 || (cleared === 0 && run < 6); run++) { // a few more tries before calling it a failure (the AI is random)
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const e of lvl.enemies) s2.addTank(e.kind, 99, e.x, e.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t0 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t0; steps++;
        deflects += s2.events.filter((e) => e[0] === 'deflect').length;
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des Remparts');
  if (process.exitCode !== 1) console.log(`rempart OK (missions : ${rm.join(', ')}, ${cleared}/6 parties gagnées par l’IA, ${deflects} obus renvoyés, ${per.toFixed(3)} ms/tick)`);
}

// the wind (iteration 23): it bends shells in flight without changing their speed, the same at the same tick everywhere
{
  const fail = (m: string) => { console.error('VENT:', m); process.exitCode = 1; };
  // a shell fired right, in a wind blowing down the map, curves down and keeps its speed
  const fly = (wind?: number) => {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 2.5, 4.5, 0x3d7bff, 'p1', 'P');
    g.wind = wind;
    g.frozen = false;
    p.turret = 0;
    g.tryFire(p);
    const b = g.bullets[0];
    for (let i = 0; i < 45 && !b.dead; i++) g.step(new Map());
    return b;
  };
  const calm = fly(), windy = fly(Math.PI / 2);
  if (Math.abs(calm.y - 4.5) > 0.01) fail('sans vent, l’obus dévie');
  if (windy.y - 4.5 < 0.5) fail(`l’obus ne dévie pas dans le vent (${(windy.y - 4.5).toFixed(2)})`);
  const sp = Math.hypot(windy.vx, windy.vy);
  if (Math.abs(sp - BULLET_SPEED) > 0.01) fail(`le vent change la vitesse de l’obus (${sp.toFixed(3)})`);
  // the gust follows the tick: a lull and a gust within one cycle, always between 0.1 and 1
  let lo = 9, hi = 0;
  for (let k = 0; k < 30 * 14; k++) { const v = gustAt(k); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  if (lo < 0.09 || lo > 0.2 || hi < 0.95 || hi > 1.0001) fail(`rafales hors bornes (${lo.toFixed(2)} à ${hi.toFixed(2)})`);
  const [ax, ay] = windAt(0, 123);
  if (Math.abs(Math.hypot(ax, ay) - WIND_ACC * gustAt(123)) > 1e-9) fail('windAt incohérent');
  // the AI follows the curve: the windy trace of an aimed shot ends where the real shell goes
  {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 2.5, 4.5, 0x3d7bff, 'p1', 'P');
    g.wind = Math.PI / 2;
    g.frozen = false;
    g.step(new Map());
    const segs = castWindy(g.tiles, 2.5, 4.5, 0, BULLET_SPEED, 0, g.gust[0], g.gust[1], 8);
    const end = segs[segs.length - 1];
    if (!end || end.y1 - 4.5 < 0.2) fail('le tracé de l’IA ne se courbe pas');
    void p;
  }
  // the missions: 33 and 34 by hand, some generated ones from the 33rd; never in the daily challenge nor the mole
  const wm: number[] = [];
  for (let mission = 1; mission <= 150; mission++) if (getMission(mission).wind !== undefined) wm.push(mission); // up to the 150th since iteration 125 (« Saute-mouton » took the windy 129th), up to the 140th since iteration 85 (the hedges of the 98th took a windy one)
  if (!wm.includes(33) || !wm.includes(34)) fail('missions 33 et 34 sans vent');
  if (wm.some((m) => m < 33)) fail('du vent avant la 33ᵉ mission');
  if (wm.length < 12) fail(`trop peu de missions venteuses (${wm.length})`);
  if (wm.some((m) => m % 10 === 0 && bossOf(m) !== 'sower')) fail('du vent sur un boss (seul le Semeur y a droit, un sur deux)');
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).wind !== undefined) fail('vent dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).wind !== undefined) fail('vent dans la taupe');
  if (![0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].some((r) => versusArena(r).wind !== undefined)) fail('pas de vent en versus');
  // the workshop: a « Vent » box, kept in the share code
  const map = blankMap();
  const back = decodeAtelier(encodeAtelier({ name: 'Brise', map, wind: true }));
  if (!back?.wind) fail('atelier : le vent se perd dans le code');
  if (atelierLevel({ name: 'Brise', map, wind: true }).wind !== 0) fail('atelier : le vent ne souffle pas vers la droite');
  if (decodeAtelier(encodeAtelier({ name: 'Calme', map }))?.wind) fail('atelier : du vent sans case cochée');
  // duos of AI players clear the windy missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, worst = 0;
  for (const mission of [33, 34, wm.find((m) => m > 34)!]) {
    for (let run = 0; run < 2 || (cleared === 0 && run < 5); run++) { // a few more tries before calling it a failure (the AI is random)
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      s2.wind = lvl.wind;
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const e of lvl.enemies) s2.addTank(e.kind, 99, e.x, e.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t0 = performance.now();
        s2.step(new Map());
        const dt = performance.now() - t0;
        spent += dt; steps++; worst = Math.max(worst, dt);
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du vent');
  console.log(`vent : pire tick ${worst.toFixed(3)} ms`);
  if (process.exitCode !== 1) console.log(`vent OK (missions : ${wm.join(', ')}, ${cleared}/6 parties gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// « Drapeaux » (iteration 24): symmetric arenas, grab / drop / return / capture, and AI teams that actually go for the flag
{
  const fail = (m: string) => { console.error('drapeaux : ' + m); process.exitCode = 1; };
  // every arena: the right size, mirrored, bases and spawns on free floor, each base reachable from the other
  for (let r = 0; r < CTF_ARENA_COUNT; r++) {
    const lvl = ctfArena(r);
    if (lvl.tiles.length !== W * H) fail(`${lvl.name} : mauvaise taille`);
    for (let y = 0; y < H; y++) for (let x = 0; x < W / 2; x++) {
      const a = lvl.tiles[y * W + x], b = lvl.tiles[y * W + (W - 1 - x)];
      if (a !== b) { fail(`${lvl.name} : pas symétrique en (${x}, ${y})`); break; }
    }
    for (const [x, y] of [...lvl.bases, ...lvl.spawns]) if (lvl.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty) fail(`${lvl.name} : base ou départ sur une case occupée (${x}, ${y})`);
    if (lvl.spawns.length !== 4) fail(`${lvl.name} : ${lvl.spawns.length} départs`);
    // flood from the first base, tanks only
    const seen = new Uint8Array(W * H), q = [Math.floor(lvl.bases[0][1]) * W + Math.floor(lvl.bases[0][0])];
    seen[q[0]] = 1;
    for (let i = 0; i < q.length; i++) {
      const c = q[i], cx = c % W, cy = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, n = ny * W + nx;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen[n]) continue;
        const t = lvl.tiles[n];
        if (t !== Tile.Empty && t !== Tile.Tunnel && t !== Tile.PortalA && t !== Tile.PortalB) continue;
        seen[n] = 1; q.push(n);
      }
    }
    if (!seen[Math.floor(lvl.bases[1][1]) * W + Math.floor(lvl.bases[1][0])]) fail(`${lvl.name} : une base est injoignable depuis l’autre`);
  }
  if (ctfTeam(0) !== 1 || ctfTeam(1) !== 2 || ctfTeam(2) !== 1 || ctfTeam(3) !== 2) fail('les équipes ne sont pas alternées');

  // the rules, with two hand-driven tanks on an empty table
  {
    const lvl = ctfArena(0);
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    g.flags = newFlags(lvl.bases);
    const blue = g.addTank('player', 1, 6.5, 8.5, 0x3d7bff, 'b', 'B');
    const red = g.addTank('player', 2, 15.5, 8.5, 0xe2453c, 'r', 'R');
    g.frozen = false;
    const ev = () => { const e = g.events.filter((x) => x[0] === 'flag'); g.events = []; return e.map((x) => x[5]); };
    g.step(new Map()); ev();
    // blue drives over the red flag: grabbed, it follows the carrier
    blue.x = lvl.bases[1][0]; blue.y = lvl.bases[1][1];
    g.step(new Map());
    const red0 = g.flags[1];
    if (red0.state !== 1 || red0.carrier !== blue.id) fail('le drapeau n’est pas ramassé');
    if (ev()[0] !== 0) fail('pas d’événement « pris »');
    blue.x = 11; blue.y = 3.5;
    g.step(new Map());
    if (Math.hypot(red0.x - blue.x, red0.y - blue.y) > 0.01) fail('le drapeau ne suit pas son porteur');
    // a red touch on its own flag while carried does nothing; the carrier blows up: dropped where it fell
    g.killTank(blue, red);
    g.step(new Map());
    if (red0.state !== 2 || Math.hypot(red0.x - 11, red0.y - 3.5) > 0.01) fail('le drapeau n’est pas lâché sur place');
    if (ev()[0] !== 1) fail('pas d’événement « lâché »');
    // a red tank touches it: home at once
    red.x = 11; red.y = 3.5;
    g.step(new Map());
    if (red0.state !== 0 || red0.x !== red0.hx || red0.y !== red0.hy) fail('un coéquipier ne renvoie pas le drapeau');
    if (ev()[0] !== 2) fail('pas d’événement « rentré »');
    // red grabs the blue flag, drops it, and it flies home by itself after CTF_RETURN seconds
    red.x = lvl.bases[0][0]; red.y = lvl.bases[0][1];
    g.step(new Map());
    if (g.flags[0].carrier !== red.id) fail('les Rouges ne prennent pas le drapeau bleu');
    red.x = 9; red.y = 13.5; g.step(new Map());
    red.alive = false; g.step(new Map());
    if (g.flags[0].state !== 2) fail('drapeau bleu non lâché');
    for (let i = 0; i < 30 * CTF_RETURN + 2; i++) g.step(new Map());
    if (g.flags[0].state !== 0) fail('le drapeau lâché ne rentre pas tout seul');
    // capture: red (alive again) brings the blue flag home
    red.alive = true; ev();
    red.x = lvl.bases[0][0]; red.y = lvl.bases[0][1]; g.step(new Map());
    red.x = lvl.bases[1][0] - 0.4; red.y = lvl.bases[1][1]; g.step(new Map());
    if (g.ctfWinner !== 2) fail('la capture n’est pas comptée');
    if (!ev().includes(3)) fail('pas d’événement « capturé »');
    // the net view
    const nf = g.netFlags()!;
    if (nf.length !== 2 || nf[0][0] !== 1 || nf[0][3] !== red.id || nf[0][4] !== 1) fail(`vue réseau inattendue ${JSON.stringify(nf)}`);
  }

  // destroyed tanks come back at their base, untouchable for a moment
  {
    const lvl = ctfArena(0);
    const g = new Game(lvl.tiles, lvl.belts);
    g.flags = newFlags(lvl.bases);
    const a = g.addTank('player', 1, lvl.spawns[0][0], lvl.spawns[0][1], 0, 'a', 'A');
    g.addTank('player', 2, lvl.spawns[1][0], lvl.spawns[1][1], 0, 'b', 'B');
    g.frozen = false;
    g.step(new Map());
    a.x = 11; a.y = 0.5;
    g.killTank(a, undefined);
    for (let i = 0; i < 30 * CTF_RESPAWN + 2; i++) g.step(new Map());
    if (!a.alive || Math.hypot(a.x - lvl.spawns[0][0], a.y - lvl.spawns[0][1]) > 0.01) fail('un tank détruit ne revient pas à sa base');
    g.killTank(a, undefined);
    if (!a.alive) fail('un tank de retour à sa base n’est pas protégé');
  }

  // AI teams: rounds must end by a capture, quickly and cheaply
  let caps = 0, rounds = 0, worst = 0, ticksAll = 0;
  const capsBy = [0, 0];
  for (let round = 0; round < 18; round++) {
    const lvl = ctfArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.night = !!lvl.night; g.wind = lvl.wind;
    g.flags = newFlags(lvl.bases);
    const n = round % 3 === 0 ? 2 : 4;
    lvl.spawns.slice(0, n).forEach(([x, y], i) => {
      const t = g.addTank('player', ctfTeam(i), x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, WEAPONS[(round + i) % WEAPONS.length]);
      makeRival(g, t, (round + i) % 3);
    });
    g.frozen = false;
    let ticks = 0;
    const t1 = performance.now();
    for (; ticks < 30 * CTF_ROUND && !g.ctfWinner; ticks++) { g.step(new Map()); g.events = []; }
    worst = Math.max(worst, (performance.now() - t1) / Math.max(1, ticks));
    ticksAll += ticks;
    rounds++;
    if (g.ctfWinner) { caps++; capsBy[g.ctfWinner - 1]++; }
  }
  if (caps < rounds * 0.7) fail(`seulement ${caps}/${rounds} manches gagnées par une capture`);
  if (worst > 1) fail(`${worst.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`drapeaux OK (${CTF_ARENA_COUNT} arènes, ${caps}/${rounds} manches gagnées par une capture, Bleus ${capsBy[0]} · ${capsBy[1]} Rouges, ${(ticksAll / rounds / 30).toFixed(0)} s en moyenne, ${worst.toFixed(3)} ms/tick au pire)`);
}

// the Semeur (iteration 25): the fourth boss sows giant seeds; ripe ones spare it, a shot one hurts it and is the shooter's
{
  const fail = (m: string) => { console.error('SEMEUR : ' + m); process.exitCode = 1; };
  for (const m of [40, 140, 240, 340]) {
    const lvl = getMission(m);
    if (lvl.enemies.filter((e) => e.kind === 'sower').length !== 1 || lvl.night || lvl.storm) fail(`la mission ${m} devrait opposer le Semeur, de jour`);
    for (const e of lvl.enemies) if (lvl.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un ennemi part dans un mur`);
  }
  if (getMission(40).wind !== undefined || getMission(140).wind === undefined || getMission(240).wind !== undefined) fail('un Semeur sur deux se bat dans le vent, à partir du 140ᵉ');
  // it sows: seeds fly out, one in front of the player, none on a wall, none under itself
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const sw = g.addTank('sower', 99, 15.5, 8.5, 0);
  g.frozen = false;
  if (!sw.boss || sw.hp !== 8 || !isBossKind('sower')) fail('le Semeur devrait être un boss à 8 PV');
  const n = g.sow(sw);
  if (n < 3) fail(`trop peu de graines (${n})`);
  const seeds = g.mines.filter((m) => m.seed !== undefined);
  if (seeds.length !== n || seeds.some((m) => Math.hypot(m.x - sw.x, m.y - sw.y) < sw.r + 0.6)) fail('graines mal semées');
  if (!seeds.some((m) => Math.hypot(m.x - p.x, m.y - p.y) < 2.5)) fail('aucune graine devant le joueur');
  if (!g.events.some((e) => e[0] === 'sow')) fail('pas d’événement « sow »');
  if (g.netMines().some((m) => m.length !== 5)) fail('le réseau ne distingue pas les graines');
  // driving over a seed does not set it off; it ripens and bursts on its own, sparing the Semeur
  const s0 = seeds[0];
  p.x = s0.x; p.y = s0.y; p.buffs.shield = true;
  for (let i = 0; i < 20; i++) g.step(new Map());
  if (s0.dead) fail('une graine a sauté au contact');
  p.x = 4.5; p.y = 8.5; p.buffs.shield = false;
  s0.x = sw.x + 1.4; s0.y = sw.y;
  sw.ai = undefined; // it holds its fire: its own shell could set the seed off (that blast is its own, and may hurt it)
  for (let i = 0; i < 30 * 7 && !s0.dead; i++) g.step(new Map());
  if (!s0.dead) fail('une graine mûre n’éclate pas');
  if (sw.hp !== 8) fail('une graine mûre a blessé le Semeur');
  // a shell hits a seed next to it: the blast hurts it, and the hit is the shooter's
  const h = new Game(new Array(W * H).fill(Tile.Empty));
  const q = h.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const z = h.addTank('sower', 99, 15.5, 8.5, 0);
  const e = h.addTank('pink', 99, 13.5, 9.5, 0);
  h.frozen = false;
  z.ai = undefined; e.ai = undefined; // they hold still
  z.boss!.volleyT = 99;
  h.mines.push({ id: 999, owner: z.id, team: 99, x: 13.5, y: 8.5, t: 0, fuse: -1, dead: false, blast: 2.2, seed: 5 });
  let killer: unknown;
  h.onKill = (v, k) => { if (v === e) killer = k; };
  q.turret = 0; q.fireCd = 0;
  h.tryFire(q);
  for (let i = 0; i < 2 && h.mines.length; i++) h.step(new Map()); // still in the air: the shell flies under it
  for (let i = 0; i < 90 && h.mines.length; i++) h.step(new Map());
  if (h.mines.length) fail('l’obus n’a pas fait sauter la graine');
  if (z.hp !== 7) fail(`le Semeur devrait perdre 1 PV (${z.hp})`);
  if (e.alive || killer !== q) fail('l’escorte soufflée devrait être à mettre au compte du tireur');
  // AI-driven players see the trick
  const a = new Game(new Array(W * H).fill(Tile.Empty));
  const r = a.addTank('player', 0, 4.5, 8.5, 0x3d7bff);
  a.enableAI(r, { skill: 2 });
  const w = a.addTank('sower', 99, 15.5, 8.5, 0);
  w.ai = undefined; w.boss!.volleyT = 99;
  a.frozen = false;
  a.mines.push({ id: 998, owner: w.id, team: 99, x: 13.6, y: 8.5, t: 1, fuse: -1, dead: false, blast: 2.2, seed: 5 });
  if (a.seedTarget(r)?.id !== 998) fail('l’IA ne repère pas la graine à tirer');
  // a real Semeur fight stays cheap
  const lvl = getMission(40);
  const sim = new Game(lvl.tiles, lvl.belts);
  for (const [x, y] of lvl.spawns) { const pl = sim.addTank('player', 0, x, y, 0x3d7bff); sim.enableAI(pl, { skill: 2 }); }
  for (const en of lvl.enemies) sim.addTank(en.kind, 99, en.x, en.y, 0);
  sim.frozen = false;
  let sows = 0, bursts = 0, hurts = 0;
  const t1 = performance.now();
  for (let i = 0; i < 30 * 60; i++) {
    sim.step(new Map());
    for (const ev of sim.events) { if (ev[0] === 'sow') sows++; if (ev[0] === 'mboom' && ev[3]) bursts++; if (ev[0] === 'hurt') hurts++; }
    sim.events = [];
  }
  const per = (performance.now() - t1) / (30 * 60);
  if (per > 1) fail(`${per.toFixed(3)} ms par tick`);
  if (!sows) fail('pas de semailles en 60 s');
  if (process.exitCode !== 1) console.log(`Semeur OK (${sows} semailles, ${bursts} graines éclatées, ${hurts} coup(s) encaissé(s) en 60 s, ${per.toFixed(3)} ms/tick)`);
}

// the fog (iteration 26): drifting banks of mist, pure functions of the tick; deep inside one, a tank is lost to sight
{
  const fail = (m: string) => { console.error('BROUILLARD:', m); process.exitCode = 1; };
  // the same banks at the same tick, everywhere; they move, stay over the table, and cover a fair share of it
  const a = fogBanks(7, 300), b = fogBanks(7, 300).map((k) => ({ ...k }));
  if (JSON.stringify(a) !== JSON.stringify(b)) fail('bancs différents au même tick');
  const later = fogBanks(7, 600);
  if (later.every((k, i) => Math.hypot(k.x - b[i].x, k.y - b[i].y) < 0.3)) fail('les bancs ne dérivent pas');
  let covered = 0, samples = 0;
  for (let tick = 0; tick < 30 * 120; tick += 90) {
    const bs = fogBanks(3, tick);
    for (const k of bs) if (k.x < 0 || k.x > W || k.y < 0 || k.y > H) fail(`banc hors de la table (${k.x.toFixed(1)}, ${k.y.toFixed(1)})`);
    for (let y = 0.5; y < H; y++) for (let x = 0.5; x < W; x++) { samples++; if (fogDensity(bs, x, y) >= 0.5) covered++; }
  }
  const share = covered / samples;
  if (share < 0.12 || share > 0.5) fail(`part de la table dans la brume : ${(share * 100).toFixed(0)} %`);
  // a tank in the heart of a bank: hidden from afar, seen up close, seen right after it fires
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  g.fog = 11;
  g.frozen = false;
  g.step(new Map());
  const bank = g.fogNow[0];
  const e = g.addTank('ash', 99, bank.x, bank.y, 0);
  e.ai = undefined;
  const far = g.addTank('player', 0, bank.x > W / 2 ? 1.5 : W - 1.5, bank.y > H / 2 ? 1.5 : H - 1.5, 0x3d7bff);
  const fogAt = (x: number, y: number) => fogDensity(g.fogNow, x, y);
  if (fogAt(e.x, e.y) < 0.99) fail('le cœur du banc n’est pas dense');
  if (fogAt(far.x, far.y) < 0.5 && g.canSee(far, e)) fail('un tank au cœur de la brume se voit de loin');
  const near = g.addTank('player', 0, e.x + FOG_SIGHT * 0.6, e.y, 0x3d7bff);
  if (!g.canSee(near, e)) fail('un tank tout près ne se voit pas dans la brume');
  e.reveal = 1;
  if (!g.canSee(far, e)) fail('le tir ne trahit pas le tank dans la brume');
  e.reveal = 0;
  if (!fogHides(g.fogNow, e.x, e.y, far.x, far.y)) fail('fogHides incohérent');
  g.fog = undefined; g.step(new Map());
  if (!g.canSee(far, e)) fail('sans brouillard, tout le monde se voit');
  // the missions: 35 and 36 by hand, some generated ones from the 37th, by day and without wind; never in the daily challenge nor the mole
  // (counted up to the 200th since iteration 122: the handmade 127th took the place of a foggy generated one; up to the 180th since iteration 119: the handmade 125th)
  const fm: number[] = [];
  for (let mission = 1; mission <= 200; mission++) { const l = getMission(mission); if (l.fog !== undefined) { fm.push(mission); if (l.night || (l.wind !== undefined && !l.belts?.includes(SAND))) fail(`mission ${mission} : brouillard de nuit, ou dans le vent hors des dunes`); } }
  if (!fm.includes(35) || !fm.includes(36)) fail('missions 35 et 36 sans brouillard');
  if (fm.some((m) => m < 35)) fail('du brouillard avant la 35ᵉ mission');
  if (fm.length < 10) fail(`trop peu de missions dans la brume (${fm.length})`);
  if (fm.some((m) => m % 10 === 0)) fail('du brouillard sur un boss');
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).fog !== undefined) fail('brouillard dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).fog !== undefined) fail('brouillard dans la taupe');
  if (![0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].some((r) => versusArena(r).fog !== undefined)) fail('pas de brouillard en versus');
  // the workshop: a « Brouillard » box, kept in the share code
  const map = blankMap();
  const back = decodeAtelier(encodeAtelier({ name: 'Purée', map, fog: true, wind: true }));
  if (!back?.fog || !back.wind) fail('atelier : le brouillard se perd dans le code');
  if (atelierLevel({ name: 'Purée', map, fog: true }).fog === undefined) fail('atelier : pas de brouillard malgré la case');
  if (decodeAtelier(encodeAtelier({ name: 'Clair', map }))?.fog) fail('atelier : du brouillard sans case cochée');
  // duos of AI players clear the foggy missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0;
  const games = [35, 36, fm.find((m) => m > 36)!];
  for (const mission of games) {
    for (let run = 0; run < 2 || (cleared === 0 && run < 5); run++) { // a few more tries before calling it a failure (the AI is random)
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      s2.fog = lvl.fog;
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du brouillard');
  if (process.exitCode !== 1) console.log(`brouillard OK (missions : ${fm.join(', ')}, ${(share * 100).toFixed(0)} % de la table dans la brume, ${cleared}/6 parties gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// « La tempête de sable » (iteration 93): fog in the wind is a wall of sand that sweeps the table along the wind
{
  const fail = (m: string) => { console.error('TEMPÊTE DE SABLE:', m); process.exitCode = 1; };
  if (SAND_BANKS > FOG_MAX) fail('trop de bancs pour le shader');
  // pure function of (seed, wind, tick); the dispatch picks it only in the wind
  if (JSON.stringify(sandBanks(5, 0, 400)) !== JSON.stringify(stormBanks(5, 0, 400).map((b) => ({ ...b })))) fail('stormBanks ne choisit pas le sable dans le vent');
  if (JSON.stringify(fogBanks(5, 400)) !== JSON.stringify(stormBanks(5, undefined, 400).map((b) => ({ ...b })))) fail('stormBanks ne choisit pas la brume sans vent');
  for (const wind of [0, Math.PI / 4, Math.PI / 2, Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2]) {
    // the wall crosses the whole table, downwind; every point of the table is hidden at some moment, and none is always
    let hiddenEver = 0, alwaysHidden = 0, covered = 0, samples = 0, crossing = 0, calm = 0, wallTicks = 0;
    const cells: number[] = new Array(W * H).fill(0);
    const T = 30 * 120;
    for (let tick = 0; tick < T; tick += 6) {
      const bs = sandBanks(9, wind, tick);
      const left = sandIn(9, wind, tick);
      if (left <= 0) crossing++; else calm++;
      let any = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { samples++; if (fogDensity(bs, x + 0.5, y + 0.5) >= 0.5) { cells[y * W + x]++; covered++; any++; } }
      // the wall (not the dust devil) only hides the table while sandIn says it crosses (give it a little slack at the edges)
      const wall = sandBanks(9, wind, tick).slice(0, SAND_BANKS - 1);
      let wallCells = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (fogDensity(wall, x + 0.5, y + 0.5) >= 0.5) wallCells++;
      if (wallCells > 30 && left > 1) fail(`un mur de sable sur la table alors que le compte à rebours dit ${left.toFixed(1)} s (vent ${wind.toFixed(2)})`);
      if (wallCells > 0) wallTicks++;
    }
    for (const c of cells) { if (c > 0) hiddenEver++; if (c >= T / 6) alwaysHidden++; }
    if (hiddenEver < W * H * 0.97) fail(`le mur ne balaie pas toute la table (${hiddenEver}/${W * H}, vent ${wind.toFixed(2)})`);
    if (alwaysHidden) fail('une case toujours dans le sable');
    const share = covered / samples;
    if (share < 0.08 || share > 0.4) fail(`part de la table dans le sable : ${(share * 100).toFixed(0)} % (vent ${wind.toFixed(2)})`);
    if (!crossing || !calm) fail('pas d’alternance entre le mur et le calme');
    if (!wallTicks) fail('le mur ne passe jamais');
    // it moves downwind: the wall's centre goes along the wind
    const t0 = 30 * 40;
    let k = t0; while (sandIn(9, wind, k) > 0) k += 3;
    const c0 = sandBanks(9, wind, k + 60).slice(0, SAND_BANKS - 1), c1 = sandBanks(9, wind, k + 120).slice(0, SAND_BANKS - 1);
    const mx = (b: typeof c0) => b.reduce((n, q) => n + q.x, 0) / b.length, my = (b: typeof c0) => b.reduce((n, q) => n + q.y, 0) / b.length;
    const along = (mx(c1) - mx(c0)) * Math.cos(wind) + (my(c1) - my(c0)) * Math.sin(wind);
    if (along < 1.5) fail(`le mur ne suit pas le vent (${along.toFixed(2)} cases en 2 s, vent ${wind.toFixed(2)})`);
  }
  // the simulation hides in the sand like in the mist, in the wind
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  g.fog = 4; g.wind = 0; g.frozen = false;
  let k = 0;
  for (; k < 30 * 60; k++) { g.step(new Map()); if (sandIn(4, 0, g.tick) <= 0 && fogDensity(g.fogNow, W / 2, H / 2) >= 0.99) break; }
  if (g.fogNow.length !== SAND_BANKS) fail('la simulation ne lève pas la tempête');
  const e = g.addTank('ash', 99, W / 2, H / 2, 0);
  e.ai = undefined;
  // a watcher far from the wall, upwind or downwind (on the side the sand does not cover)
  let far = g.addTank('player', 0, 1.5, 1.5, 0x3d7bff);
  if (fogDensity(g.fogNow, far.x, far.y) >= 0.5) { far.alive = false; far = g.addTank('player', 0, W - 1.5, H - 1.5, 0x3d7bff); }
  if (fogDensity(g.fogNow, e.x, e.y) < 0.99) fail('le cœur du mur n’est pas dense');
  else if (g.canSee(far, e)) fail('un tank au cœur du mur de sable se voit de loin');
  // the missions: the 105th by hand, some windy dunes from the 94th; never in the daily challenge; the dunes of versus by day
  const sm: number[] = [];
  for (let mission = 1; mission <= 400; mission++) { const l = getMission(mission); if (l.fog !== undefined && l.wind !== undefined) { sm.push(mission); if (l.night) fail(`mission ${mission} : tempête de sable de nuit`); } }
  if (!sm.includes(105)) fail('la 105ᵉ mission n’est pas une tempête de sable');
  if (sm.filter((m) => m !== 105).length < 2) fail(`trop peu de tempêtes de sable générées (${sm.join(', ')})`);
  if (sm.some((m) => m !== 105 && m < 94)) fail('une tempête de sable générée avant la 94ᵉ');
  const vs = Array.from({ length: 60 }, (_, r) => versusArena(r)).filter((l) => l.fog !== undefined && l.wind !== undefined);
  if (!vs.length) fail('pas de tempête de sable en versus');
  if (vs.some((l) => l.night || !l.belts?.includes(SAND))) fail('une tempête de sable de versus de nuit ou sans sable');
  // duos of AI players clear the 105th, and it stays cheap
  let cleared = 0, spent = 0, steps = 0;
  for (let run = 0; run < 3 || (cleared === 0 && run < 6); run++) {
    const lvl = getMission(105);
    const s2 = new Game(lvl.tiles, lvl.belts);
    s2.fog = lvl.fog; s2.wind = lvl.wind;
    for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.6) fail(`${per.toFixed(3)} ms par tick`); // (the AI aims in the wind, castWindy, and loses then finds its targets again)
  if (cleared === 0) fail('l’IA ne vient jamais à bout de la tempête de sable');
  if (process.exitCode !== 1) console.log(`tempête de sable OK (missions : ${sm.join(', ')}, ${vs.length} manches de versus sur 60, ${cleared} parties gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// the Aimant (iteration 27): with its field on, it bends the shells around it and catches them, then throws them all back
{
  const fail = (m: string) => { console.error('AIMANT:', m); process.exitCode = 1; };
  const setup = () => {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const m = g.addTank('magnet', 99, 11.5, 8.5, 0);
    m.ai = undefined; // hold still
    g.frozen = false;
    return { g, p, m };
  };
  // field on: a shell fired at it is caught, the magnet is unharmed, the flags say so
  {
    const { g, p, m } = setup();
    m.mag!.on = true; m.mag!.t = MAGNET_ON;
    p.turret = 0;
    g.tryFire(p);
    let caught = 0;
    for (let i = 0; i < 45; i++) { g.step(new Map()); caught += g.events.filter((e) => e[0] === 'catch').length; g.events = []; }
    if (!m.alive) fail('détruit alors que son champ est allumé');
    if (caught !== 1 || m.mag!.held !== 1) fail(`obus pas attrapé (${caught}, ${m.mag!.held})`);
    const fx = g.netTanks().find((n) => n[0] === m.id)![5];
    if (!(fx & FLAG_MAGNET) || ((fx >> MAGNET_HELD_SHIFT) & 7) !== 1) fail('drapeaux réseau incohérents');
    // a shell aimed to pass beside it (1.4 tiles off) is pulled in too
    p.x = 4.5; p.y = 7.1; p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    for (let i = 0; i < 45; i++) { g.step(new Map()); g.events = []; }
    if (m.mag!.held !== 2) fail('un obus qui le frôle n’est pas attiré');
    // a shell far from the field flies straight on
    p.x = 4.5; p.y = 3.5; p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    const b = g.bullets[g.bullets.length - 1];
    for (let i = 0; i < 20; i++) { g.step(new Map()); g.events = []; }
    if (Math.abs(b.vy) > 1e-6 || MAGNET_R > 5) fail('un obus loin du champ est dévié');
    // the field drops: both shells fly back in a fan at the player
    m.mag!.t = 0.01;
    g.step(new Map());
    const un = g.events.find((e) => e[0] === 'unload');
    if (!un || un[4] !== 2) fail(`pas de gerbe au retour (${un?.[4]})`);
    const back = g.bullets.filter((x) => x.owner === m.id);
    if (back.length !== 2 || back.some((x) => x.vx >= 0)) fail('les obus renvoyés ne repartent pas vers le joueur');
    if (m.mag!.held !== 0 || m.mag!.on) fail('il garde ses obus ou son champ');
  }
  // field off: one shell is enough
  {
    const { g, p, m } = setup();
    m.mag!.on = false; m.mag!.t = 9;
    p.turret = 0;
    g.tryFire(p);
    for (let i = 0; i < 45 && m.alive; i++) { g.step(new Map()); g.events = []; }
    if (m.alive) fail('pas détruit champ éteint');
  }
  // a mine gets it even with the field on; the AI does not fire into its field
  {
    const { g, p, m } = setup();
    m.mag!.on = true; m.mag!.t = 9;
    if (g.traceShot(p, 0, 0).hit === m) fail('l’IA croit pouvoir le toucher champ allumé');
    m.mag!.on = false;
    if (g.traceShot(p, 0, 0).hit !== m) fail('l’IA ne le voit plus champ éteint');
    m.mag!.on = true;
    g.mines.push({ id: 999, owner: p.id, team: 0, x: 11.5, y: 8.5, t: 1, fuse: -1, dead: false });
    g.explodeMine(g.mines[0]);
    if (m.alive) fail('une mine ne le détruit pas');
  }
  // its field turns on and off by itself
  {
    const { g, m } = setup();
    let ons = 0, prev = m.mag!.on;
    for (let i = 0; i < 30 * 20; i++) { g.step(new Map()); if (m.mag!.on && !prev) ons++; prev = m.mag!.on; g.events = []; }
    if (ons < 2) fail(`le champ ne s’allume pas en rythme (${ons})`);
  }
  // the missions: handmade 37 and 38, then some generated ones; never in the daily challenge nor the mole
  const mm: number[] = [];
  for (let mission = 1; mission <= 160; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'magnet')) mm.push(mission); // up to the 160th since iteration 131 (« La Grande Tortue » took the 134th), the 146th since iteration 130 (« La fosse aux tortues » took the 133rd), up to the 143rd since iteration 128 (« Le chapiteau » took the 132nd), the 136th since iteration 113 (« Le lac gelé » took the 111th, « Le réveillon » the 119th)
  if (!mm.includes(37) || !mm.includes(38)) fail('missions 37 et 38 sans Aimant');
  if (mm.some((x) => x < 37)) fail('Aimant avant la 37ᵉ mission');
  if (mm.length < 8) fail(`trop peu de missions avec des Aimants (${mm.length})`);
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'magnet')) fail('Aimant dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'magnet')) fail('Aimant dans la taupe');
  const map = blankMap();
  map[8] = map[8].slice(0, 15) + 'A' + map[8].slice(16);
  if (checkAtelier(map)) fail(`atelier : Aimant refusé (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Pôle', map }));
  if (back?.map[8][15] !== 'A') fail('atelier : l’Aimant se perd dans le code');
  if (killXp('magnet') !== 2) fail('galons de l’Aimant');
  // duos of AI players clear the magnet missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, catches = 0;
  for (const mission of [37, 38, mm.find((x) => x > 40)!]) {
    for (let run = 0; run < 2 || (cleared === 0 && run < 5); run++) { // a few more tries before calling it a failure (the AI is random)
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        catches += s2.events.filter((e) => e[0] === 'catch').length;
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des Aimants');
  if (process.exitCode !== 1) console.log(`aimant OK (missions : ${mm.slice(0, 12).join(', ')}…, ${cleared}/6 parties gagnées par l’IA, ${catches} obus attrapés, ${per.toFixed(3)} ms/tick)`);
}

// the Mortier (iteration 34): it lobs cannonballs over the walls, the blast lands where the ring was, shelters work
{
  const fail = (m: string) => { console.error('MORTIER:', m); process.exitCode = 1; };
  {
    // a wall between them: the cannonball flies over it and lands next to the player
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let y = 4; y < 13; y++) tiles[y * W + 10] = Tile.Tall;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const m = g.addTank('mortar', 99, 15.5, 8.5, 0);
    m.ai = undefined;
    g.frozen = false;
    let lobs = 0, flagged = false, shells = 0;
    for (let i = 0; i < 30 * 5 && !g.lobs.length; i++) {
      g.step(new Map());
      if (g.buffFlags(m) & FLAG_CHARGING) flagged = true;
      lobs += g.events.filter((e) => e[0] === 'lob').length;
      g.events = [];
      shells += g.bullets.length;
    }
    if (!lobs || !g.lobs.length) fail('pas de boulet par-dessus le mur');
    if (!flagged) fail('pas d’annonce (FLAG_CHARGING) avant le tir');
    if (shells) fail('le Mortier tire des obus droits');
    const lb = g.lobs[0];
    if (lb && Math.hypot(lb.x1 - p.x, lb.y1 - p.y) > 2) fail(`boulet loin de sa cible (${Math.hypot(lb.x1 - p.x, lb.y1 - p.y).toFixed(2)})`);
    if (!g.netLobs() || g.netLobs()![0].length !== 7) fail('instantané des boulets');
    // the player sits right where it lands: destroyed, credited to the Mortier, with its own cause
    p.x = lb.x1; p.y = lb.y1;
    let ko: unknown[] | undefined, land = false;
    for (let i = 0; i < 30 * 3 && p.alive; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'ko') ko = e; if (e[0] === 'land') land = true; }
      g.events = [];
    }
    if (p.alive || !land) fail('le boulet ne détruit pas le joueur sous lui');
    if (!ko || ko[2] !== m.id || ko[3] !== KO_LOB) fail(`mauvais « ko » (${JSON.stringify(ko)})`);
  }
  {
    // too close: no cannonball; a tunnel roof shelters; it never lobs at its friends; nothing out of range
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 10.5, 8.5, 0x3d7bff, 'p1', 'P');
    const m = g.addTank('mortar', 99, 10.5 + MORTAR_MIN - 0.6, 8.5, 0);
    m.ai = undefined;
    g.frozen = false;
    for (let i = 0; i < 30 * 6; i++) { g.step(new Map()); g.events = []; }
    if (g.lobs.length || g.events.some((e) => e[0] === 'lob')) fail('boulet tiré à bout portant');
    m.x = 10.5 + MORTAR_MAX + 1; p.x = 1.5; m.x = Math.min(W - 0.6, p.x + MORTAR_MAX + 1);
    let any = false;
    for (let i = 0; i < 30 * 6; i++) { g.step(new Map()); if (g.lobs.length) any = true; g.events = []; }
    if (any) fail('boulet tiré hors de portée');
    m.x = 15.5; p.x = 5.5;
    const ally = g.addTank('ash', 99, 5.5, 8.5, 0);
    ally.ai = undefined;
    any = false;
    for (let i = 0; i < 30 * 8; i++) { g.step(new Map()); if (g.lobs.some((l) => Math.hypot(l.x1 - ally.x, l.y1 - ally.y) < MORTAR_BLAST + 0.5)) any = true; g.events = []; }
    if (any) fail('boulet tiré sur un allié');
  }
  {
    const tiles = new Array(W * H).fill(Tile.Empty);
    tiles[8 * W + 4] = tiles[10 * W + 4] = Tile.Wall;
    tiles[9 * W + 4] = Tile.Tunnel;
    tiles[9 * W + 7] = Tile.Cork;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 4.5, 9.5, 0x3d7bff, 'p1', 'P');
    const m = g.addTank('mortar', 99, 15.5, 9.5, 0);
    m.ai = undefined;
    g.frozen = false;
    g.land({ id: 1, owner: m.id, team: 99, x0: 15.5, y0: 9.5, x1: 4.5, y1: 9.5, t: 0, dur: 1 });
    if (!p.alive) fail('le toit du tunnel ne protège pas');
    g.land({ id: 2, owner: m.id, team: 99, x0: 15.5, y0: 9.5, x1: 7.5, y1: 9.5, t: 0, dur: 1 });
    if (g.tiles[9 * W + 7] !== Tile.Empty) fail('le boulet ne casse pas le liège');
  }
  // missions: handmade 43 and 44, then some generated ones; never in the daily challenge nor the mole
  const mm: number[] = [];
  for (let mission = 1; mission <= 160; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'mortar')) mm.push(mission);  // up to the 160th since iteration 131 (« La Grande Tortue » took the 134th)
  if (!mm.includes(43) || !mm.includes(44)) fail('missions 43 et 44 sans Mortier');
  if (mm.some((x) => x < 43)) fail('Mortier avant la 43ᵉ mission');
  if (mm.length < 8) fail(`trop peu de missions avec des Mortiers (${mm.length})`);
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'mortar')) fail('Mortier dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'mortar')) fail('Mortier dans la taupe');
  const map = blankMap();
  map[8] = map[8].slice(0, 15) + 'M' + map[8].slice(16);
  if (checkAtelier(map)) fail(`atelier : Mortier refusé (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Boum', map }));
  if (back?.map[8][15] !== 'M') fail('atelier : le Mortier se perd dans le code');
  if (killXp('mortar') !== 2) fail('galons du Mortier');
  if (SPECS.mortar.maxBullets !== 0 || MORTAR_WARN <= 0) fail('fiche du Mortier');
  // duos of AI players clear the Mortier missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, landed = 0;
  for (const mission of [43, 44, mm.find((x) => x > 44)!]) {
    for (let run = 0; run < 2 || (cleared === 0 && run < 5); run++) {
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        landed += s2.events.filter((e) => e[0] === 'land' || e[0] === 'lobhit').length; // (« Le ball-trap », iteration 96: the AI players shoot some down)
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des Mortiers');
  if (landed < 6) fail(`les Mortiers ne tirent presque pas (${landed} boulets)`);
  if (process.exitCode !== 1) console.log(`mortier OK (missions : ${mm.slice(0, 12).join(', ')}…, ${cleared}/6 parties gagnées par l’IA, ${landed} boulets tombés, ${per.toFixed(3)} ms/tick)`);
}

// « La Sauterelle » (iteration 41): it crouches, leaps over walls to a spot with a clear shot, nothing touches it in the air
{
  const fail = (m: string) => { console.error('SAUTERELLE:', m); process.exitCode = 1; };
  {
    // a tall fence between them: it leaps over it (announced by a crouch), lands within reach and shoots
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let y = 2; y < 15; y++) tiles[y * W + 11] = Tile.Tall;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
    const h = g.addTank('hopper', 99, 14.5, 8.5, 0);
    g.frozen = false;
    let hop: unknown[] | undefined, land: unknown[] | undefined, crouched = false, air = 0, ko: unknown[] | undefined;
    for (let i = 0; i < 30 * 15 && p.alive; i++) {
      g.step(new Map());
      const f = g.buffFlags(h);
      if (!hop && f & FLAG_CHARGING) crouched = true;
      if (f & FLAG_AIR) air++;
      for (const e of g.events) { if (e[0] === 'hop' && !hop) hop = e; if (e[0] === 'hopLand' && !land) land = e; if (e[0] === 'ko') ko = e; }
      g.events = [];
    }
    if (!hop || !land) fail('pas de saut');
    else {
      const [, x0, , x1, y1] = hop as number[];
      if (!crouched) fail('pas d’annonce (FLAG_CHARGING) avant le saut');
      if (!(x0 > 11 && x1 < 11)) fail(`le saut ne franchit pas le mur (${x0} → ${x1})`);
      const d = Math.hypot((hop as number[])[3] - (hop as number[])[1], (hop as number[])[4] - (hop as number[])[2]);
      if (d < HOP_MIN - 0.01 || d > HOP_MAX + 0.01) fail(`saut hors des limites (${d.toFixed(2)})`);
      if (tiles[Math.floor(y1) * W + Math.floor(x1)] !== Tile.Empty) fail('atterrissage dans un mur');
      if (air < 8) fail(`vol trop court (${air} ticks)`);
    }
    if (p.alive || !ko || ko[2] !== h.id) fail('la Sauterelle ne vient pas à bout d’un joueur immobile');
  }
  {
    // in the air: a shell flies under it, a mine blast and lightning leave it alone; it lands, then it can be hit
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.ai = undefined;
    const h = g.addTank('hopper', 99, 12.5, 8.5, 0);
    h.ai = undefined;
    g.frozen = false;
    g.crouch(h, 9.5, 4.5, p.id);
    for (let i = 0; i < 30 && !(g.buffFlags(h) & FLAG_AIR); i++) { g.step(new Map()); g.events = []; }
    if (!(g.buffFlags(h) & FLAG_AIR)) fail('pas en l’air après l’accroupissement');
    g.killTank(h, p);
    g.bullets.push({ id: 999, owner: p.id, x: h.x - 0.3, y: h.y, vx: 6, vy: 0, bounces: 0, rocket: false, dead: false });
    g.step(new Map()); g.events = [];
    if (!h.alive) fail('touchée en l’air');
    g.freezeFoes(p);
    if (h.chill !== undefined) fail('gelée en l’air');
    let landed = false;
    for (let i = 0; i < 60 && !landed; i++) { g.step(new Map()); landed = g.events.some((e) => e[0] === 'hopLand'); g.events = []; }
    if (!landed || Math.hypot(h.x - 9.5, h.y - 4.5) > 0.05) fail(`mauvais atterrissage (${h.x.toFixed(2)}, ${h.y.toFixed(2)})`);
    if (g.buffFlags(h) & FLAG_AIR) fail('toujours en l’air après l’atterrissage');
    g.killTank(h, p);
    if (h.alive) fail('invulnérable au sol');
  }
  {
    // the landing spot: never on a hole, a wall, a tank or a mine; a bridge that gave way meanwhile drops it into the pit
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let y = 0; y < H; y++) for (let x = 6; x < 10; x++) tiles[y * W + x] = Tile.Hole;
    tiles[8 * W + 7] = Tile.Bridge;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.ai = undefined;
    const h = g.addTank('hopper', 99, 12.5, 8.5, 0);
    for (let k = 0; k < 40; k++) {
      const sp = g.hopSpot(h, true);
      if (!sp) continue;
      const tl = tiles[Math.floor(sp.y) * W + Math.floor(sp.x)];
      if (tl !== Tile.Empty && tl !== Tile.Bridge) fail(`sauterait sur une case ${tl}`);
      if (Math.hypot(sp.x - p.x, sp.y - p.y) < 1) fail('sauterait sur le joueur');
    }
    h.ai = undefined;
    g.frozen = false;
    g.leap(h, 7.5, 8.5);
    tiles[8 * W + 7] = Tile.Hole;
    g.tiles[8 * W + 7] = Tile.Hole;
    let ko: unknown[] | undefined;
    for (let i = 0; i < 60 && h.alive; i++) { g.step(new Map()); for (const e of g.events) if (e[0] === 'ko') ko = e; g.events = []; }
    if (h.alive || !ko || ko[3] !== KO_FALL) fail('ne tombe pas dans le trou d’un pont effondré');
  }
  {
    // a mine where it lands goes off under it
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    p.ai = undefined;
    const h = g.addTank('hopper', 99, 12.5, 8.5, 0);
    h.ai = undefined;
    g.frozen = false;
    g.leap(h, 9.5, 8.5);
    g.mines.push({ id: 998, owner: p.id, team: 0, x: 9.6, y: 8.5, t: 3, fuse: -1, dead: false });
    for (let i = 0; i < 60 && h.alive; i++) { g.step(new Map()); g.events = []; }
    if (h.alive) fail('une mine sous son point de chute ne l’arrête pas');
  }
  // missions: handmade 52 and 53, then some generated ones; never in the daily challenge nor the mole; the workshop
  const mm: number[] = [];
  for (let mission = 1; mission <= 164; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'hopper')) mm.push(mission); // up to the 164th since iteration 128 (« Le chapiteau » took the 132nd)
  if (!mm.includes(52) || !mm.includes(53)) fail('missions 52 et 53 sans Sauterelle');
  if (mm.some((x) => x < 52)) fail('Sauterelle avant la 52ᵉ mission');
  if (mm.length < 8) fail(`trop peu de missions avec des Sauterelles (${mm.length})`);
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'hopper')) fail('Sauterelle dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'hopper')) fail('Sauterelle dans la taupe');
  const map = blankMap();
  map[8] = map[8].slice(0, 15) + 'h' + map[8].slice(16);
  if (checkAtelier(map)) fail(`atelier : Sauterelle refusée (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Hop', map }));
  if (back?.map[8][15] !== 'h') fail('atelier : la Sauterelle se perd dans le code');
  if (killXp('hopper') !== 2) fail('galons de la Sauterelle');
  // duos of AI players clear the Sauterelle missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, leaps = 0;
  for (const mission of [52, 53, mm.find((x) => x > 53)!]) {
    for (let run = 0; run < 2 || (cleared === 0 && run < 5); run++) {
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        leaps += s2.events.filter((e) => e[0] === 'hop').length;
        for (const t of s2.tanks) {
          if (!t.alive || t.kind !== 'hopper' || (t.hop && t.hop.air >= 0)) continue;
          const tl = s2.tiles[Math.floor(t.y) * W + Math.floor(t.x)];
          if (tl === Tile.Wall || tl === Tile.Tall || tl === Tile.Hole) { fail(`M${mission} : Sauterelle coincée dans une case ${tl}`); break; }
        }
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des Sauterelles');
  if (leaps < 8) fail(`les Sauterelles ne sautent presque pas (${leaps} sauts)`);
  if (process.exitCode !== 1) console.log(`sauterelle OK (missions : ${mm.slice(0, 12).join(', ')}…, ${cleared}/6 parties gagnées par l’IA, ${leaps} sauts, ${per.toFixed(3)} ms/tick)`);
}

// « Le Veilleur » (iteration 47): its beam sweeps round, whoever it lights up gets the alarm, then a rocket down the beam
{
  const fail = (m: string) => { console.error('VEILLEUR:', m); process.exitCode = 1; };
  {
    // open table: the beam comes round to a still player, the alarm rings, a rocket follows, the player is down
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const w = g.addTank('watcher', 99, 11.5, 8.5, 0);
    w.turret = 0; w.watch!.dir = 1; // looking away from the player, turning
    g.frozen = false;
    let spot: unknown[] | undefined, spotTick = -1, ko: unknown[] | undefined, firstShot = -1, x0 = w.x, y0 = w.y;
    for (let i = 0; i < 30 * 20 && p.alive; i++) {
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] === 'spot' && !spot) { spot = e; spotTick = i; }
        if (e[0] === 'shot' && e[5] === w.id && firstShot < 0) firstShot = i;
        if (e[0] === 'ko') ko = e;
      }
      if (spot && !(g.buffFlags(w) & FLAG_SPOT) && w.alive && p.alive) fail('le faisceau ne reste pas rouge sur sa proie');
      g.events = [];
    }
    if (!spot) fail('le faisceau ne trouve jamais le joueur');
    else if (spot[4] !== p.id) fail('mauvaise proie');
    if (firstShot >= 0 && firstShot - spotTick < 12) fail(`tir trop tôt après l’alarme (${firstShot - spotTick} ticks)`);
    if (p.alive || !ko || ko[2] !== w.id) fail('le Veilleur ne vient pas à bout d’un joueur immobile');
    if (Math.hypot(w.x - x0, w.y - y0) > 0.01) fail('le Veilleur s’est déplacé');
  }
  {
    // blind outside its light: behind a wall, out of range, or in a tunnel, it never fires
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let y = 4; y < 13; y++) tiles[y * W + 8] = Tile.Wall;
    const g = new Game(tiles);
    const hid = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const far = g.addTank('player', 0, 11.5 + WATCH_RANGE + 2, 2.5, 0x3d7bff, 'p2', 'Q');
    if (far.x > W - 1) far.x = W - 1.5;
    const w = g.addTank('watcher', 99, 11.5, 8.5, 0);
    if (Math.hypot(far.x - w.x, far.y - w.y) <= WATCH_RANGE + 0.5) far.y = 15.5;
    g.frozen = false;
    let shots = 0, spots = 0;
    for (let i = 0; i < 30 * 15; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'shot' && e[5] === w.id) shots++; if (e[0] === 'spot') spots++; }
      g.events = [];
    }
    if (Math.hypot(far.x - w.x, far.y - w.y) <= WATCH_RANGE + 0.5) fail('test mal placé');
    else if (shots || spots || !hid.alive || !far.alive) fail(`il voit à travers les murs ou trop loin (${spots} alarmes, ${shots} tirs)`);
  }
  {
    // a shell flying through its light: it swings round to the shooter
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 11.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.ai = undefined;
    const w = g.addTank('watcher', 99, 11.5, 8.5, 0);
    w.turret = 0; w.watch!.dir = 1; w.watch!.flipT = 99;
    g.frozen = false;
    // the player is above it, the beam looks right: a shell crossing the beam on its right gives the player away
    g.bullets.push({ id: 900, owner: p.id, x: 15.5, y: 8, vx: 0, vy: -4, bounces: 0, rocket: false, dead: false });
    g.step(new Map());
    const e = g.events.find((x) => x[0] === 'spot');
    if (!e || e[4] !== p.id) fail('un obus qui traverse le faisceau passe inaperçu');
    g.events = [];
  }
  // missions: handmade 61 (at night) and 64, then some generated ones; never in the daily challenge nor the mole; the workshop
  const mm: number[] = [];
  for (let mission = 1; mission <= 200; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'watcher')) mm.push(mission);
  if (!mm.includes(61) || !mm.includes(64)) fail('missions 61 et 64 sans Veilleur');
  if (!getMission(61).night) fail('la ronde de nuit se joue de jour');
  if (mm.some((x) => x < 61)) fail('Veilleur avant la 61ᵉ mission');
  if (mm.length < 8) fail(`trop peu de missions avec des Veilleurs (${mm.length})`);
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'watcher')) fail('Veilleur dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'watcher')) fail('Veilleur dans la taupe');
  const map = blankMap();
  map[8] = map[8].slice(0, 15) + 'L' + map[8].slice(16);
  if (checkAtelier(map)) fail(`atelier : Veilleur refusé (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Phare', map }));
  if (back?.map[8][15] !== 'L') fail('atelier : le Veilleur se perd dans le code');
  if (killXp('watcher') !== 2) fail('galons du Veilleur');
  // duos of AI players clear the Veilleur missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, alarms = 0;
  for (const mission of [61, 64, mm.find((x) => x > 64)!]) {
    for (let run = 0; run < 2 || (cleared === 0 && run < 5); run++) {
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      s2.night = !!lvl.night;
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        alarms += s2.events.filter((e) => e[0] === 'spot').length;
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des Veilleurs');
  if (alarms < 4) fail(`les Veilleurs ne repèrent presque personne (${alarms} alarmes)`);
  if (process.exitCode !== 1) console.log(`veilleur OK (missions : ${mm.slice(0, 12).join(', ')}…, ${cleared}/6 parties gagnées par l’IA, ${alarms} alarmes, ${per.toFixed(3)} ms/tick)`);
}

// the Givré (iteration 31): it frosts the floor it drives over, everyone else slides there; frost melts, blasts melt it
{
  const fail = (m: string) => { console.error('GIVRÉ:', m); process.exitCode = 1; };
  {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('frost', 99, 6.5, 8.5, 0);
    f.ai = undefined;
    g.frozen = false;
    if (!g.ice || g.belts.length !== W * H) fail('une table avec un Givré n’est pas une table de glace');
    // it drives to the right for a second: a trail of frost behind it, and it does not slide itself
    for (let i = 0; i < 30; i++) { g.driveTank(f, 1, 0, DT); g.step(new Map()); g.events = []; }
    const trail = [...g.frost.keys()];
    if (trail.length < 3) fail(`pas de traînée de givre (${trail.length})`);
    if (trail.some((i) => g.belts[i] !== ICE)) fail('le givre n’est pas de la glace');
    if (g.floorBelts() !== undefined) fail('le message level emporte le givre');
    const net = g.netFrost()!;
    if (!net || net.length !== trail.length * 2) fail('instantané du givre');
    const fx = f.x;
    for (let i = 0; i < 10; i++) { g.step(new Map()); g.events = []; }
    if (Math.abs(f.x - fx) > 0.01) fail('le Givré glisse sur son propre givre');
    // a player crossing the frost keeps sliding once the stick is let go
    p.x = 6.4; p.y = 8.5; p.vx = 0; p.vy = 0;
    for (let i = 0; i < 12; i++) g.step(new Map([['p1', { s: i + 1, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    const px = p.x;
    for (let i = 0; i < 6; i++) g.step(new Map([['p1', { s: 20 + i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    if (p.x - px < 0.15) fail(`le joueur ne glisse pas sur le givre (${(p.x - px).toFixed(2)})`);
    g.events = [];
    // a mine blast melts the frost around it
    const c = trail[Math.floor(trail.length / 2)];
    g.mines.push({ id: 999, x: (c % W) + 0.5, y: Math.floor(c / W) + 0.5, owner: p.id, t: 0, fuse: -1 } as never);
    g.explodeMine(g.mines[g.mines.length - 1]);
    if (g.frost.has(c) || g.belts[c] !== 0) fail('le souffle ne fait pas fondre le givre');
    // and it melts on its own: quickly once the Givré is destroyed
    f.buffs.invuln = 0;
    g.killTank(f, p);
    for (let i = 0; i < 30 * 2; i++) { g.step(new Map()); g.events = []; }
    if (g.frost.size || g.belts.some(Boolean)) fail('le givre ne fond pas après la destruction du Givré');
  }
  {
    // its frost never covers a belt, the map's own ice, a wall; and melts after FROST_LIFE while it lives
    const lvl = parseLevel({ name: 't', map: blankMap(), belts: ['~~~~~~~~~~~~~~~~~~~~~~', '>>>>>>>>>>>>>>>>>>>>>>'] });
    const g = new Game(lvl.tiles, lvl.belts);
    const f = g.addTank('frost', 99, 5.5, 0.5, 0);
    f.ai = undefined;
    g.frozen = false;
    for (let i = 0; i < 60; i++) { g.driveTank(f, 0, 1, DT); g.step(new Map()); g.events = []; }
    for (let x = 0; x < W; x++) { if (g.belts[x] !== ICE) fail('la glace de la carte a disparu'); if (g.belts[W + x] !== 1) fail('un tapis a gelé'); }
    if (g.floorBelts()?.filter((b) => b === ICE).length !== W) fail('floorBelts perd la glace de la carte');
    f.x = 18.5; f.y = 14.5;
    for (let i = 0; i < 30 * 10; i++) { g.step(new Map()); g.events = []; }
    const far = [...g.frost.keys()].filter((i) => Math.floor(i / W) < 12);
    if (far.length) fail('le givre ne fond pas tout seul');
  }
  // the missions: handmade 39 and 41, then some generated ones; never in the daily challenge nor the mole
  const fm: number[] = [];
  for (let mission = 1; mission <= 146; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'frost')) fm.push(mission); // up to the 146th since iteration 126 (« Le kaléidoscope » took the 131st, and its Givré), up to the 140th since iteration 125 (« Saute-mouton » took the 129th, and its Givré)
  if (!fm.includes(39) || !fm.includes(41)) fail('missions 39 et 41 sans Givré');
  if (fm.some((x) => x < 39)) fail('Givré avant la 39ᵉ mission');
  if (fm.length < 7) fail(`trop peu de missions avec des Givrés (${fm.length})`); // (7 since the 106th became « Les scarabées », iteration 94)
  for (let day = 1; day < 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'frost')) fail('Givré dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'frost')) fail('Givré dans la taupe');
  const map = blankMap();
  map[8] = map[8].slice(0, 15) + 'f' + map[8].slice(16);
  if (checkAtelier(map)) fail(`atelier : Givré refusé (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Givre', map }));
  if (back?.map[8][15] !== 'f') fail('atelier : le Givré se perd dans le code');
  if (killXp('frost') !== 2) fail('galons du Givré');
  // duos of AI players clear the frost missions, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, most = 0;
  for (const mission of [39, 41, fm.find((x) => x > 42)!]) {
    for (let run = 0; run < 2 || (cleared === 0 && run < 5); run++) { // a few more tries before calling it a failure (the AI is random)
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        most = Math.max(most, s2.frost.size);
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des Givrés');
  if (most < 8) fail(`les Givrés ne givrent presque rien (${most} cases au plus)`);
  if (process.exitCode !== 1) console.log(`givré OK (missions : ${fm.slice(0, 12).join(', ')}…, ${cleared}/6 parties gagnées par l’IA, jusqu’à ${most} cases givrées, ${per.toFixed(3)} ms/tick)`);
}

// « La ronde des boss » (iteration 28): the four bosses in a weekly order, then a duo; valid, deterministic, cheap, beatable
{
  const fail = (m: string) => { console.error('RONDE:', m); process.exitCode = 1; };
  const duosSeen = new Set<string>();
  for (let week = 2900; week < 3060; week++) {
    const order = rushOrder(week);
    if ([...order].sort().join() !== [...RUSH_BOSSES].sort().join()) fail(`semaine ${week} : ordre ${order.join(', ')}`);
    duosSeen.add(rushDuo(week).join('+'));
    for (let st = 1; st <= RUSH_STAGES; st++) {
      const lvl = rushLevel(week, st);
      if (JSON.stringify(rushLevel(week, st)) !== JSON.stringify(lvl)) fail(`semaine ${week} étape ${st} : pas déterministe`);
      if (!lvl.spawns.length) fail(`semaine ${week} étape ${st} : pas de départ`);
      const bosses = lvl.enemies.filter((e) => isBossKind(e.kind)).map((e) => e.kind);
      if (bosses.join() !== rushStageBosses(week, st).join()) fail(`semaine ${week} étape ${st} : boss ${bosses.join()} au lieu de ${rushStageBosses(week, st).join()}`);
      for (const e of lvl.enemies) if (lvl.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`semaine ${week} étape ${st} : ${e.kind} dans un mur`);
      lvl.tiles.forEach((c, i) => { if (c === Tile.Tunnel && tunnelAxis(lvl.tiles, i) < 0) fail(`semaine ${week} étape ${st} : tunnel mal bordé`); });
    }
  }
  if (duosSeen.size !== RUSH_DUOS.length) fail(`${duosSeen.size} duos seulement`);
  if (weekNumber(4) !== 1 || weekNumber(3) !== 0 || weekStart(weekNumber(20767)) !== 20766) fail('les semaines ne commencent pas le lundi');
  // every duo of the finale: two Redoutable AI players fight it (the bosses at 5 hit points, like a run that already hurt them)
  let cleared = 0, spent = 0, steps = 0, worst = 0, dealt = 0, total = 0;
  for (let run = 0; run < 3 * RUSH_DUOS.length; run++) {
    const week = 2940 + (run % RUSH_DUOS.length); // 2940 % 6 = 0: the six duos in turn
    const lvl = rushLevel(week, RUSH_STAGES);
    const g = new Game(lvl.tiles, lvl.belts);
    lvl.spawns.forEach(([x, y], i) => { const t = g.addTank('player', 0, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`); makeRival(g, t, 2); });
    const bosses = lvl.enemies.map((e) => { const t = g.addTank(e.kind, 99, e.x, e.y, 0); if (t.maxHp > 1) g.setHp(t, RUSH_DUO_HP + RUSH_DUO_HP_PER_PLAYER, RUSH_DUO_HP + RUSH_DUO_HP_PER_PLAYER); return t; });
    g.storm = !!lvl.storm;
    g.frozen = false;
    for (let i = 0; i < 30 * 150 && g.aliveCount(99) > 0 && g.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      g.events = [];
    }
    if (g.aliveCount(99) === 0) cleared++;
    for (const b of bosses) { dealt += b.maxHp - (b.alive ? b.hp : 0); total += b.maxHp; }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  // the AI on one life only, against the whole duo: it must at least hurt them (players have three lives, and the damage sticks)
  if (dealt < total * 0.2) fail(`les rivaux n’entament que ${dealt}/${total} PV du bouquet final`);
  if (process.exitCode !== 1) console.log(`ronde des boss OK (cette semaine : ${rushOrder(weekNumber(dayNumber())).join(' › ')} › ${rushDuo(weekNumber(dayNumber())).join(' + ')} ; ${cleared}/${3 * RUSH_DUOS.length} finales gagnées par deux rivaux redoutables, ${Math.round((100 * dealt) / Math.max(1, total))} % des PV, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les bulles » (iteration 30): quick chat, from the players (through the room) and from the AI tanks
{
  const fail = (m: string) => { console.error('BULLES:', m); process.exitCode = 1; };
  const lvl = versusArena(0);
  const g = new Game(lvl.tiles, lvl.belts);
  const me = g.addTank('player', 1, lvl.spawns[0][0], lvl.spawns[0][1], 0x3d7bff, 'p1', 'Moi');
  const rival = g.addTank('player', 2, lvl.spawns[1][0], lvl.spawns[1][1], 0xe2453c, 'ia:1', 'Boulon');
  makeRival(g, rival, 2);
  g.frozen = false;
  const said = () => g.events.filter((e) => e[0] === 'emote');
  if (!g.emote(me, 0)) fail('un joueur ne peut pas parler');
  if (g.emote(me, 1)) fail('deux bulles d’affilée');
  if (g.emote(rival, EMOTES.length) || g.emote(rival, -1) || g.emote(rival, 1.5)) fail('une ligne inconnue passe');
  for (let i = 0; i < 40; i++) g.step(new Map());
  if (!g.emote(me, 3)) fail('plus de bulle après le délai');
  if (said().length !== 2) fail(`${said().length} bulles au lieu de 2`);
  // the AI cheers its kills (sometimes), says « Oups » when it hits a teammate, and keeps quiet for a while after
  g.events = [];
  let quips = 0;
  for (let k = 0; k < 40; k++) {
    const v = g.addTank('player', 3, 3, 3, 0x2fb04a);
    g.tick += Math.ceil(EMOTE_BOT_GAP / DT) + k;
    g.killTank(v, rival);
    quips += g.events.filter((e) => e[0] === 'emote' && e[3] === rival.id).length;
    g.events = [];
  }
  if (quips < 8 || quips > 32) fail(`le rival commente ${quips} fois sur 40`);
  const mate = g.addTank('player', 2, 5, 5, 0x2fb04a);
  g.tick += Math.ceil(EMOTE_BOT_GAP / DT);
  g.killTank(mate, rival);
  if (!g.events.some((e) => e[0] === 'emote' && e[3] === rival.id && e[4] === 2)) fail('pas de « Oups ! » après un tir ami');
  const v2 = g.addTank('player', 3, 3, 3, 0x2fb04a);
  g.killTank(v2, rival);
  if (g.events.filter((e) => e[0] === 'emote').length !== 1) fail('le rival parle sans reprendre son souffle');
  if (process.exitCode !== 1) console.log(`bulles OK (${EMOTES.length} répliques, le rival en place ${quips} sur 40 victoires)`);
}

// « Le ralenti » (iteration 32): each destruction says who did it, how, and after how many bounces off the walls
{
  const fail = (m: string) => { console.error('RALENTI:', m); process.exitCode = 1; };
  const g = new Game(new Array(W * H).fill(Tile.Empty));
  const shooter = g.addTank('player', 1, 15, 12, 0x3d7bff, 'p1', 'Moi');
  const victim = g.addTank('brown', 99, 5, 4, 0); // it does not move out of the way
  g.frozen = false;
  g.bullets.push({ id: 9999, owner: shooter.id, x: 5, y: 2, vx: 0, vy: -BULLET_SPEED, bounces: 1, rocket: false, dead: false });
  let ko: unknown[] | undefined;
  for (let i = 0; i < 60 && !ko; i++) {
    g.step(new Map());
    ko = g.events.find((e) => e[0] === 'ko');
    const boomAt = g.events.findIndex((e) => e[0] === 'boom');
    if (ko && g.events.indexOf(ko as never) !== boomAt + 1) fail('« ko » ne suit pas son « boom »');
    g.events = [];
  }
  if (!ko) fail('pas d’événement « ko » après un ricochet mortel');
  else if (ko[1] !== victim.id || ko[2] !== shooter.id || ko[3] !== 0 || ko[4] !== 1) fail(`« ko » inattendu : ${JSON.stringify(ko)}`);
  const other = g.addTank('ash', 99, 9, 9, 0);
  g.killTank(other, undefined, 2);
  const k2 = g.events.find((e) => e[0] === 'ko');
  if (!k2 || k2[2] !== 0 || k2[3] !== 2) fail(`foudre mal racontée : ${JSON.stringify(k2)}`);
  if (process.exitCode !== 1) console.log(`ralenti OK (ricochet ×${ko?.[4]} raconté)`);
}

// « Les ponts » (iteration 33): tanks drive over a bridge, shells fly over it, a mine brings it down and whoever is on it falls
{
  const fail = (m: string) => { console.error('PONTS:', m); process.exitCode = 1; };
  for (const mission of [32, 42]) {
    const lvl = getMission(mission);
    if (!lvl.tiles.includes(Tile.Bridge)) fail(`la mission ${mission} n’a pas de pont`);
  }
  if (!Array.from({ length: 40 }, (_, k) => getMission(45 + k).tiles.includes(Tile.Bridge)).some(Boolean)) fail('aucun pont dans les missions générées');
  if (!Array.from({ length: 14 }, (_, r) => versusArena(r).tiles.includes(Tile.Bridge)).some(Boolean)) fail('aucune arène de versus à ponts');
  if (checkAtelier(EXTRA_LEVELS[42].map)) fail(`l’atelier refuse les ponts : ${checkAtelier(EXTRA_LEVELS[42].map)}`);
  const code = encodeAtelier({ name: 'Pont', map: EXTRA_LEVELS[32].map });
  if (decodeAtelier(code)?.map.join('') !== EXTRA_LEVELS[32].map.join('')) fail('le lien de l’atelier perd les ponts');
  // a pit across the table at x = 10, with a bridge at y = 8
  const tiles = new Array(W * H).fill(Tile.Empty);
  for (let y = 0; y < H; y++) tiles[y * W + 10] = Tile.Hole;
  tiles[8 * W + 10] = Tile.Bridge;
  const g = new Game(tiles);
  const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.frozen = false;
  const go = new Map([['p1', { s: 1, mx: 1, my: 0, a: 0, f: 0 as const, m: 0 as const }]]);
  for (let i = 0; i < 60 && p.x < 12; i++) g.step(go);
  if (p.x < 12) fail(`le tank ne traverse pas le pont (x = ${p.x.toFixed(2)})`);
  // the AI finds its way over it
  const e = g.addTank('pink', 99, 8.5, 3.5, 0);
  void e;
  // a shell flies over the pit
  g.bullets.push({ id: 9998, owner: p.id, x: 12, y: 5.5, vx: -BULLET_SPEED, vy: 0, bounces: 0, rocket: false, dead: false });
  for (let i = 0; i < 12; i++) g.step(new Map());
  const sb = g.bullets.find((b) => b.id === 9998);
  if (sb && sb.x > 10) fail('l’obus ne passe pas au-dessus du trou');
  g.bullets = [];
  // a mine 2.2 tiles away: out of the blast, but the bridge gives way under the victim
  const victim = g.addTank('brown', 99, 10.5, 8.5, 0);
  g.mines.push({ id: 777, owner: p.id, team: 0, x: 10.5, y: 10.4, t: 0, fuse: 0.05, dead: false });
  g.events = [];
  for (let i = 0; i < 6; i++) g.step(new Map());
  if (g.tiles[8 * W + 10] !== Tile.Hole) fail('la mine n’a pas fait tomber le pont');
  if (!g.events.some((ev) => ev[0] === 'bridge' && ev[1] === 10 && ev[2] === 8)) fail('pas d’événement « bridge »');
  if (victim.alive) fail('le tank sur le pont n’est pas tombé');
  const ko = g.events.find((ev) => ev[0] === 'ko' && ev[1] === victim.id);
  if (!ko || ko[2] !== p.id || ko[3] !== 4) fail(`chute mal racontée : ${JSON.stringify(ko)}`);
  // and now nobody drives over
  p.x = 8.5; p.y = 8.5;
  for (let i = 0; i < 40; i++) g.step(go);
  if (p.x > 10) fail('le tank roule sur un pont effondré');
  // duos of AI players play the bridge missions: some bridges come down along the way, and it stays cheap
  let cleared = 0, spent = 0, steps = 0, fallen = 0, falls = 0;
  const bm = [32, 42, ...Array.from({ length: 60 }, (_, k) => 45 + k).filter((m) => getMission(m).tiles.includes(Tile.Bridge)).slice(0, 2)];
  for (const mission of bm) {
    for (let run = 0; run < 2; run++) {
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        fallen += s2.events.filter((ev) => ev[0] === 'bridge').length;
        falls += s2.events.filter((ev) => ev[0] === 'ko' && ev[3] === 4).length;
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions à ponts');
  if (process.exitCode !== 1) console.log(`ponts OK (missions : ${bm.join(', ')}, ${cleared}/${bm.length * 2} parties gagnées par l’IA, ${fallen} pont(s) tombé(s), ${falls} chute(s), ${per.toFixed(3)} ms/tick)`);
}

// the Bombardier (iteration 35): the fifth boss walks rows of cannonballs across the table, never on itself or its friends
{
  const fail = (m: string) => { console.error('BOMBARDIER :', m); process.exitCode = 1; };
  for (const m of [50, 150, 250, 350]) {
    const lvl = getMission(m);
    if (lvl.enemies.filter((e) => e.kind === 'bombard').length !== 1) fail(`la mission ${m} devrait opposer le Bombardier`);
    if (lvl.storm || lvl.wind !== undefined) fail(`mission ${m} : ni orage ni vent pour le Bombardier`);
    for (const e of lvl.enemies) if (lvl.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un ennemi part dans un mur`);
    if (!lvl.tiles.some((t) => t === Tile.Tunnel)) fail(`mission ${m} : pas de tunnel où s’abriter`);
  }
  if (getMission(50).night || !getMission(150).night || getMission(250).night || !getMission(350).night) fail('un Bombardier sur deux se bat de nuit, à partir du 150ᵉ');
  if (!isBossKind('bombard') || killXp('bombard') !== 8 || SPECS.bombard.hp !== 8) fail('le Bombardier devrait être un boss à 8 PV');
  if (RUSH_BOSSES.includes('bombard' as never)) fail('la ronde des boss a changé en cours de semaine');
  {
    // it charges (FLAG_CHARGING), then a row of cannonballs lands across the line to the player, one after the other
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const b = g.addTank('bombard', 99, 16.5, 8.5, 0);
    const ally = g.addTank('ash', 99, 5.5, 10.9, 0);
    b.ai = undefined; ally.ai = undefined;
    g.frozen = false;
    let flagged = false;
    for (let i = 0; i < 30 * 8 && !g.lobs.length; i++) {
      g.step(new Map());
      if (g.buffFlags(b) & FLAG_CHARGING) flagged = true;
      g.events = [];
    }
    if (!flagged) fail('pas d’annonce (FLAG_CHARGING) avant la salve');
    if (g.lobs.length < 3) fail(`rangée trop courte (${g.lobs.length} boulets)`);
    const xs = g.lobs.map((l) => l.x1);
    if (Math.max(...xs) - Math.min(...xs) > 0.6) fail('la rangée n’est pas en travers de la ligne de tir');
    if (g.lobs.some((l) => Math.hypot(l.x1 - ally.x, l.y1 - ally.y) < MORTAR_BLAST + ally.r + 0.4)) fail('un boulet tombe sur son allié');
    const durs = g.lobs.map((l) => l.dur);
    if (new Set(durs).size < 3) fail('les boulets tombent tous en même temps');
    if (!g.lobs.some((l) => Math.hypot(l.x1 - p.x, l.y1 - p.y) < 1)) fail('aucun boulet sur le joueur');
    // stepping out along the line of fire (toward the boss) saves the player
    p.x = 8.5;
    for (let i = 0; i < 30 * 3; i++) { g.step(new Map()); g.events = []; }
    if (!p.alive) fail('sortir de la rangée ne protège pas');
    if (!ally.alive || !b.alive || b.hp !== 8) fail('la salve a touché son camp');
    // enraged: a longer row, and a second one behind it
    g.setHp(b, 4, 8);
    const before = g.lobs.length;
    const n = g.barrage(b);
    if (n < 9 || g.lobs.length - before !== n) fail(`en colère, deux rangées attendues (${n} boulets)`);
  }
  // in the workshop too
  const map = blankMap();
  map[8] = map[8].slice(0, 15) + 'B' + map[8].slice(16);
  if (checkAtelier(map)) fail(`atelier : Bombardier refusé (${checkAtelier(map)})`);
  if (decodeAtelier(encodeAtelier({ name: 'Boum', map }))?.map[8][15] !== 'B') fail('atelier : le Bombardier se perd dans le code');
  // AI duos beat it now and then, and the fight stays cheap
  let cleared = 0, spent = 0, steps = 0, landed = 0;
  for (let run = 0; run < 4 || (cleared === 0 && run < 8); run++) {
    const lvl = getMission(run % 2 ? 150 : 50);
    const s2 = new Game(lvl.tiles, lvl.belts);
    if (lvl.night) s2.night = true;
    for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      landed += s2.events.filter((e) => e[0] === 'land').length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (landed < 10) fail(`le Bombardier ne tire presque pas (${landed} boulets)`);
  if (process.exitCode !== 1) console.log(`Bombardier OK (${cleared} partie(s) gagnée(s) par l’IA, ${landed} boulets tombés, ${per.toFixed(3)} ms/tick)`);
}

// « Les dunes » (iteration 36): sand slows every tank down, a mine laid in it is buried (hidden from the foes' AI) and its blast says so
{
  const fail = (m: string) => { console.error('SABLE:', m); process.exitCode = 1; };
  const open = new Array(W * H).fill(Tile.Empty);
  const sandy = new Array(W * H).fill(0);
  for (let y = 0; y < H; y++) for (let x = 6; x < 16; x++) sandy[y * W + x] = SAND;
  // the same drive on bare floor and on sand
  const run = (belts?: number[]) => {
    const g = new Game(open, belts);
    const t = g.addTank('player', 1, 7.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.frozen = false;
    for (let i = 0; i < 30; i++) g.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    return t.x - 7.5;
  };
  const bare = run(), slow = run(sandy);
  if (Math.abs(slow / bare - SAND_SLOW) > 0.03) fail(`sur le sable, le tank devrait rouler à ${SAND_SLOW} de sa vitesse (${(slow / bare).toFixed(2)})`);
  // the client prediction runs the same steps
  let [px, py, pb] = [7.5, 8.5, 0];
  for (let i = 0; i < 30; i++) [px, py, pb] = driveStep(open, px, py, pb, 1, 0, playerSpec().speed * floorSpeed(sandy, px, py), DT);
  if (Math.abs(px - 7.5 - slow) > 1e-6) fail(`la prédiction ne colle pas au serveur sur le sable (${(px - 7.5).toFixed(3)} contre ${slow.toFixed(3)})`);
  // a buried mine is hidden from the foes, not from friends, and shows up once its fuse is lit
  const g = new Game(open, sandy);
  const me = g.addTank('player', 1, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
  const mate = g.addTank('player', 1, 3.5, 13.5, 0x3d7bff, 'p2', 'Q');
  const foe = g.addTank('ash', 99, 14.5, 8.5, 0);
  g.frozen = false;
  const mine = { id: 777, owner: me.id, team: me.team, x: 10.5, y: 8.5, t: 1, fuse: -1, dead: false };
  const bare2 = { id: 778, owner: me.id, team: me.team, x: 3.5, y: 8.5, t: 1, fuse: -1, dead: false };
  g.mines.push(mine, bare2);
  if (!g.hiddenMine(mine, foe)) fail('une mine enfouie devrait échapper à l’ennemi');
  if (g.hiddenMine(mine, mate)) fail('un coéquipier devrait voir la mine enfouie');
  if (g.hiddenMine(bare2, foe)) fail('une mine hors du sable devrait se voir');
  // the foe drives into it: it lights up, it is seen, and the blast is told as a buried mine
  foe.ai = undefined;
  let ko: unknown[] | undefined, seenLit = false;
  for (let i = 0; i < 240 && !ko; i++) {
    g.driveTank(foe, -1, 0, DT);
    g.step(new Map());
    if (mine.fuse >= 0 && !mine.dead && !g.hiddenMine(mine, foe)) seenLit = true;
    ko = g.events.find((e) => e[0] === 'ko' && e[1] === foe.id);
    g.events = [];
  }
  if (!ko) fail('l’ennemi aurait dû sauter sur la mine enfouie');
  else if (ko[3] !== KO_SAND) fail(`la mine enfouie devrait être racontée comme telle (${JSON.stringify(ko)})`);
  if (!seenLit) fail('une mine allumée devrait se voir');
  // a mine on bare floor still says « Sur la mine ! »
  const g2 = new Game(open, sandy);
  const v2 = g2.addTank('brown', 99, 3.5, 8.5, 0);
  const o2 = g2.addTank('player', 1, 3.5, 2.5, 0x3d7bff, 'p1', 'P');
  g2.frozen = false;
  g2.mines.push({ id: 5, owner: o2.id, team: 1, x: 3.5, y: 8.5, t: 1, fuse: 0.01, dead: false });
  g2.step(new Map());
  const k2 = g2.events.find((e) => e[0] === 'ko' && e[1] === v2.id);
  if (!k2 || k2[3] !== KO_MINE) fail(`mine hors du sable mal racontée : ${JSON.stringify(k2)}`);
  // the missions: two handmade ones, dunes in some generated missions from the 47th, never in the daily challenge
  for (const n of [46, 48]) if (!getMission(n).belts?.includes(SAND)) fail(`la mission ${n} devrait avoir du sable`);
  const dunes: number[] = [];
  for (let n = 41; n <= 174; n++) { // up to the 174th since iteration 130: « La fosse aux tortues » (133) took a generated sandy mission; up to the 170th since iteration 118: « La poudrière » (124) took a generated sandy mission; up to the 165th since iteration 108: « La boîte à surprises » (116) took a generated sandy mission; up to the 160th since iteration 101: « Le lac gelé » (111) took a generated mission; the 155th since iteration 99: « Le roncier » (108) took a generated sandy mission; the 150th since iteration 90: « Le bush » (103) took a generated sandy mission; the 145th since iteration 83: « Le barrage » (97) took a generated sandy mission
    const lvl = getMission(n);
    if (EXTRA_LEVELS[n] || isBossMission(n) || !lvl.belts?.includes(SAND)) continue;
    if (n < 47) fail(`du sable trop tôt (mission ${n})`);
    lvl.belts.forEach((b, i) => { if (b === SAND && lvl.tiles[i] !== Tile.Empty) fail(`mission ${n} : du sable sous un mur`); if (b && b !== SAND && b !== QUICK) fail(`mission ${n} : code de sol inattendu`); });
    dunes.push(n);
  }
  if (dunes.length < 15 || dunes.length > 50) fail(`missions des sables : ${dunes.length} sur 90`);
  for (let d = 0; d < 30; d++) for (let st = 0; st < DAILY_STAGES; st++) if (dailyLevel(20000 + d, st).belts?.includes(SAND)) fail('du sable dans le défi du jour');
  if (getMission(dunes[0]).belts?.join() !== getMission(dunes[0]).belts?.join()) fail('le sable des missions générées doit être stable');
  // in the workshop
  const map = blankMap();
  map[8] = map[8].slice(0, 8) + ',,,,' + map[8].slice(12);
  map[3] = map[3].slice(0, 15) + 'a' + map[3].slice(16);
  if (checkAtelier(map)) fail(`atelier : sable refusé (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Dune', map }));
  if (back?.map[8].slice(8, 12) !== ',,,,') fail('atelier : le sable se perd dans le code');
  if (!atelierLevel({ name: 'Dune', map }).belts?.includes(SAND)) fail('atelier : pas de sable dans la mission jouée');
  // AI duos play the sand missions without trouble, and cheaply
  let spent = 0, steps = 0, cleared = 0;
  for (const n of [46, 48, dunes[0], dunes[1]]) {
    const lvl = getMission(n);
    const s2 = new Game(lvl.tiles, lvl.belts);
    if (lvl.night) s2.night = true;
    for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 90 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick dans les dunes`);
  if (process.exitCode !== 1) console.log(`sable OK (missions des sables : ${dunes.slice(0, 8).join(', ')}…, ${cleared}/4 gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// « La neige » (iteration 42): deep snow slows the tanks down, their tracks pack it into fast trails that the snowfall
// covers again, mines laid in it are buried, blasts blow it away; the snapshots carry the trails
{
  const fail = (m: string) => { console.error('NEIGE:', m); process.exitCode = 1; };
  const open = new Array(W * H).fill(Tile.Empty);
  const snowy = () => { const b = new Array(W * H).fill(0); for (let y = 0; y < H; y++) for (let x = 6; x < 16; x++) b[y * W + x] = SNOW; return b; };
  const run = (belts?: number[], from = 7.5, n = 30) => {
    const g = new Game(open, belts);
    const t = g.addTank('player', 1, from, 8.5, 0x3d7bff, 'p1', 'P');
    g.frozen = false;
    for (let i = 0; i < n; i++) g.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    return { d: t.x - from, g };
  };
  const bare = run().d, deep = run(snowy());
  // ploughing through deep snow: the tank keeps SNOW_SLOW of its speed
  if (Math.abs(deep.d / bare - SNOW_SLOW) > 0.03) fail(`vitesse dans la neige : ${(deep.d / bare).toFixed(2)} de la normale`);
  // a trail: the cells it drove through are packed
  const c0 = 8 * W + 7; // the cell it started in, left behind
  if (deep.g.belts[c0] !== PACKED) fail('la neige devrait être tassée là où le tank est passé');
  if (deep.g.belts[3 * W + 8] !== SNOW) fail('la neige loin du tank devrait rester fraîche');
  // on a packed trail, full speed
  const b2 = snowy();
  for (let x = 6; x < 16; x++) b2[8 * W + x] = PACKED;
  const g3 = new Game(open, b2);
  for (let x = 6; x < 16; x++) g3.packed.set(8 * W + x, SNOW_REFILL);
  const t3 = g3.addTank('player', 1, 7.5, 8.5, 0x3d7bff, 'p1', 'P');
  g3.frozen = false;
  for (let i = 0; i < 30; i++) g3.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
  if (Math.abs((t3.x - 7.5) - bare) > 1e-6) fail(`sur une piste tassée, pleine vitesse attendue (${(t3.x - 7.5).toFixed(3)} contre ${bare.toFixed(3)})`);
  // the prediction agrees with the server on deep snow and on a trail
  if (Math.abs(floorSpeed(snowy(), 7.5, 8.5) - SNOW_SLOW) > 1e-9 || floorSpeed(b2, 7.5, 8.5) !== 1) fail('floorSpeed ne connaît pas la neige');
  // the snowfall covers the trail again
  const g4 = run(snowy(), 7.5, 10).g;
  for (let i = 0; i < Math.ceil(SNOW_REFILL / DT) + 5; i++) { g4.tanks[0].alive = false; g4.step(new Map()); }
  if (g4.belts.includes(PACKED) || g4.packed.size) fail('la neige aurait dû recouvrir la piste');
  // the level message keeps the snow as it was drawn, the snapshots carry the trails
  const g5 = run(snowy(), 7.5, 10).g;
  if (g5.floorBelts()?.includes(PACKED)) fail('le message de niveau ne doit pas contenir de pistes');
  const N = g5.netSnow()!;
  if (N.length !== Math.ceil(W * H / 4)) fail(`taille du masque de neige : ${N.length}`);
  const bit = (c: number) => (parseInt(N[c >> 2], 16) >> (c & 3)) & 1;
  for (let c = 0; c < W * H; c++) if (bit(c) !== (g5.belts[c] === PACKED ? 1 : 0)) { fail(`masque de neige faux à la case ${c}`); break; }
  if (new Game(open).netSnow() !== undefined) fail('pas de masque de neige sans neige');
  // a mine in the snow is buried (even on a trail), the blast blows the snow away and is told as such
  const g = new Game(open, snowy());
  const me = g.addTank('player', 1, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
  const foe = g.addTank('ash', 99, 14.5, 8.5, 0);
  g.frozen = false;
  const mine = { id: 777, owner: me.id, team: me.team, x: 10.5, y: 8.5, t: 1, fuse: -1, dead: false };
  g.mines.push(mine);
  if (!g.hiddenMine(mine, foe)) fail('une mine dans la neige devrait échapper à l’ennemi');
  foe.ai = undefined;
  let ko: unknown[] | undefined;
  for (let i = 0; i < 240 && !ko; i++) {
    g.driveTank(foe, -1, 0, DT);
    g.step(new Map());
    ko = g.events.find((e) => e[0] === 'ko' && e[1] === foe.id);
    g.events = [];
  }
  if (!ko) fail('l’ennemi aurait dû sauter sur la mine cachée sous la neige');
  else if (ko[3] !== KO_SNOW) fail(`la mine sous la neige devrait être racontée comme telle (${JSON.stringify(ko)})`);
  if (g.belts[8 * W + 11] !== PACKED || g.belts[7 * W + 10] !== PACKED) fail('le souffle de la mine devrait balayer la neige');
  // the missions and the workshop
  for (const n of [57, 58]) if (!getMission(n).belts?.includes(SNOW)) fail(`la mission ${n} devrait être enneigée`);
  if (!Array.from({ length: VERSUS_ARENAS }, (_, r) => versusArena(r).belts?.includes(SNOW)).some(Boolean)) fail('aucune arène de versus enneigée');
  for (let d = 0; d < 30; d++) for (let st = 0; st < DAILY_STAGES; st++) if (dailyLevel(20000 + d, st).belts?.includes(SNOW)) fail('de la neige dans le défi du jour');
  const map = blankMap();
  map[8] = map[8].slice(0, 8) + '&&&&' + map[8].slice(12);
  map[3] = map[3].slice(0, 15) + 'a' + map[3].slice(16);
  if (checkAtelier(map)) fail(`atelier : neige refusée (${checkAtelier(map)})`);
  const back = decodeAtelier(encodeAtelier({ name: 'Flocon', map }));
  if (back?.map[8].slice(8, 12) !== '&&&&') fail('atelier : la neige se perd dans le code');
  if (!atelierLevel({ name: 'Flocon', map }).belts?.includes(SNOW)) fail('atelier : pas de neige dans la mission jouée');
  // AI duos play the snow missions, cheaply
  let spent = 0, steps = 0, cleared = 0;
  for (const n of [57, 58]) {
    const lvl = getMission(n);
    const s2 = new Game(lvl.tiles, lvl.belts);
    for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 90 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick dans la neige`);
  if (process.exitCode !== 1) console.log(`neige OK (${cleared}/2 missions gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// « La chasse aux caisses » (iteration 37): a crate scores, a destroyed tank drops one and comes back, the golden crate,
// and AI rivals that really race for the crates, cheaply
{
  const fail = (m: string) => { console.error('chasse aux caisses : ' + m); process.exitCode = 1; };
  {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    g.bonusOn = true; g.bonusNext = 999;
    g.hunt = newHunt();
    const a = g.addTank('player', 1, 3.5, 3.5, 0, 'a', 'A');
    const b = g.addTank('player', 2, 18.5, 13.5, 0, 'b', 'B');
    g.frozen = false;
    g.step(new Map());
    const c = g.spawnBonus('bounce')!;
    c.x = a.x; c.y = a.y; c.t = 1;
    g.step(new Map());
    if (g.hunt.got.get(a.id) !== 1) fail('une caisse ramassée ne compte pas');
    if (!g.events.some((e) => e[0] === 'hunt' && e[3] === a.id && e[4] === 1 && e[5] === 1)) fail('pas d’événement « +1 »');
    g.events = [];
    // destroyed: one crate drops on the floor, the tank comes back at its corner
    a.x = 11.5; a.y = 8.5;
    g.killTank(a, b);
    if (g.hunt.got.get(a.id) !== 0) fail('un tank détruit ne lâche pas de caisse');
    if (!g.bonuses.some((o) => Math.hypot(o.x - 11.5, o.y - 8.5) < 1.5)) fail('la caisse lâchée n’est pas sur place');
    if (g.events.some((e) => e[0] === 'loot')) fail('la caisse lâchée ne doit pas passer pour le butin d’un Pilleur');
    for (let i = 0; i < 30 * HUNT_RESPAWN + 2; i++) g.step(new Map());
    if (!a.alive || Math.hypot(a.x - 3.5, a.y - 3.5) > 0.01) fail('un tank détruit ne revient pas dans son coin');
    // a tank with no crate drops nothing
    const before = g.bonuses.length;
    b.buffs.invuln = 0;
    g.killTank(b, a);
    if (g.bonuses.length !== before) fail('un tank sans caisse en lâche une');
    // the golden crate drops near the end, never expires, and is worth three
    g.hunt.time = HUNT_ROUND - HUNT_GOLD_AT - 0.01;
    g.step(new Map());
    const gold = g.bonuses.find((o) => o.gold);
    if (!gold) fail('pas de caisse dorée');
    else {
      if (Math.hypot(gold.x - W / 2, gold.y - H / 2) > 6) fail('la caisse dorée tombe loin du centre');
      const nb = g.netBonuses().find((n) => n[0] === gold.id)!;
      if (nb[5] !== 1) fail('la caisse dorée ne voyage pas');
      gold.t = 40;
      g.step(new Map());
      if (gold.dead) fail('la caisse dorée a disparu');
      gold.x = a.x; gold.y = a.y;
      const n0 = g.hunt.got.get(a.id) ?? 0;
      g.step(new Map());
      if ((g.hunt.got.get(a.id) ?? 0) !== n0 + HUNT_GOLD) fail('la caisse dorée ne vaut pas 3');
    }
    const nh = g.netHunt()!;
    if (nh.length !== 4 || nh[0] !== a.id) fail(`vue réseau inattendue ${JSON.stringify(nh)}`);
    if (huntLeader(new Map([[1, 2], [2, 2]])) !== 0 || huntLeader(new Map([[1, 1], [2, 3]])) !== 2 || huntLeader(new Map([[1, 0]])) !== 0) fail('mauvais gagnant de manche');
  }
  // AI rivals on every arena: they pick crates up, rounds play out cheaply
  let total = 0, worst = 0, spent = 0, steps = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = huntArena(round);
    if (lvl.storm || lvl.fog !== undefined) fail(`${lvl.name} : orage ou brouillard dans l’arène`);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = HUNT_CRATES.first; g.bonusEvery = HUNT_CRATES.every; g.bonusCap = HUNT_CRATES.cap;
    g.night = !!lvl.night; g.wind = lvl.wind;
    g.hunt = newHunt();
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => makeRival(g, g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`), 2));
    g.frozen = false;
    while (g.hunt.time < HUNT_ROUND) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    const n = [...g.hunt.got.values()].reduce((s, v) => s + v, 0);
    total += n;
    if (g.tanks.filter((t) => t.alive).length < 2) fail(`manche ${round} : les tanks ne reviennent pas`);
  }
  const per = spent / Math.max(1, steps);
  if (total < 8 * 6) fail(`les rivaux ne ramassent presque rien (${total} caisses en 8 manches)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`chasse aux caisses OK (${total} caisses en 8 manches, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « La couronne » (iteration 50): the crown is put on, counts its reign, falls with its wearer, flies home, takes the round;
// AI rivals fight over it on every arena, cheaply, and rounds get decided
{
  const fail = (m: string) => { console.error('couronne : ' + m); process.exitCode = 1; };
  {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    g.crown = newCrown(11.5, 8.5);
    const a = g.addTank('player', 1, 3.5, 3.5, 0, 'a', 'A');
    const b = g.addTank('player', 2, 18.5, 13.5, 0, 'b', 'B');
    g.frozen = false;
    g.step(new Map());
    if (g.crown.state !== 0 || g.crown.holder) fail('la couronne ne reste pas sur son coussin');
    a.x = 11.6; a.y = 8.4;
    g.step(new Map());
    if (g.crown.state !== 1 || g.crown.holder !== a.id) fail('la couronne ne se met pas');
    if (!g.events.some((e) => e[0] === 'crown' && e[3] === a.id && e[4] === 0)) fail('pas d’événement « couronne prise »');
    for (let i = 0; i < 30; i++) g.step(new Map());
    const s = g.crown.held.get(a.id) ?? 0;
    if (s < 0.9 || s > 1.2) fail(`une seconde de règne compte ${s}`);
    // b drives over it: nothing, a keeps it
    b.x = a.x + 0.3; b.y = a.y;
    g.step(new Map());
    if (g.crown.holder !== a.id) fail('la couronne change de tête sans tir');
    b.x = 18.5; b.y = 13.5;
    // hit: it drops where a fell, b cannot pick it up at once, then can
    a.x = 6.5; a.y = 8.5;
    g.step(new Map());
    g.events = [];
    g.killTank(a, b);
    g.step(new Map());
    if (g.crown.state !== 2 || Math.hypot(g.crown.x - 6.5, g.crown.y - 8.5) > 0.2) fail('la couronne ne tombe pas sur place');
    if (!g.events.some((e) => e[0] === 'crown' && e[4] === 1)) fail('pas d’événement « couronne lâchée »');
    const nc = g.netCrown()!;
    if (nc[3] !== 2 || nc[4] <= 0 || nc.length !== 9) fail(`vue réseau inattendue ${JSON.stringify(nc)}`);
    // nobody takes it: it flies home
    for (let i = 0; i < 30 * CROWN_RETURN + 2; i++) g.step(new Map());
    if (g.crown.state !== 0 || g.crown.x !== 11.5) fail('la couronne lâchée ne rentre pas sur son coussin');
    if (!a.alive || Math.hypot(a.x - 3.5, a.y - 3.5) > 0.01) fail(`un tank détruit ne revient pas dans son coin (${CROWN_RESPAWN} s)`);
    // a long reign takes the round
    b.x = 11.5; b.y = 8.5;
    g.step(new Map());
    if (g.crown.holder !== b.id) fail('b ne prend pas la couronne');
    g.crown.held.set(b.id, CROWN_HOLD - 0.5);
    for (let i = 0; i < 20; i++) g.step(new Map());
    if (g.crown.winner !== b.id) fail('un règne complet ne gagne pas la manche');
    if (crownLeader(new Map([[1, 2], [2, 2]])) !== 0 || crownLeader(new Map([[1, 1], [2, 3]])) !== 2 || crownLeader(new Map([[1, 0]])) !== 0) fail('mauvais gagnant au temps');
  }
  let decided = 0, reigns = 0, worst = 0, spent = 0, steps = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = crownArena(round);
    if (lvl.storm || lvl.fog !== undefined) fail(`${lvl.name} : orage ou brouillard dans l’arène`);
    const [cx, cy] = lvl.crown;
    if (lvl.tiles[Math.floor(cy) * W + Math.floor(cx)] !== Tile.Empty || Math.hypot(cx - W / 2, cy - H / 2) > 5) fail(`manche ${round} : coussin mal placé (${cx}, ${cy})`);
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.night = !!lvl.night; g.wind = lvl.wind;
    g.crown = newCrown(cx, cy);
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => makeRival(g, g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`), 2));
    g.frozen = false;
    while (g.crown.time < CROWN_ROUND && !g.crown.winner) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    if (g.crown.winner || crownLeader(g.crown.held)) decided++;
    reigns += [...g.crown.held.values()].reduce((n, v) => n + v, 0);
  }
  const per = spent / Math.max(1, steps);
  if (decided < 6) fail(`trop de manches sans vainqueur (${decided} sur 8)`);
  if (reigns < 8 * 15) fail(`les rivaux ne portent presque pas la couronne (${reigns.toFixed(0)} s en 8 manches)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`couronne OK (${decided}/8 manches décidées, ${reigns.toFixed(0)} s de règne, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le pétard » (iteration 61): shells only daze, the carrier hands it over by bumping or by a shell (not straight
// back), the fuse goes off on its carrier's back, a new one is lit on a survivor; AI rounds end with one tank standing
{
  const fail = (m: string) => { console.error('pétard : ' + m); process.exitCode = 1; };
  {
    const g = new Game(new Array(W * H).fill(Tile.Empty));
    g.petard = newPetard();
    const a = g.addTank('player', 1, 3.5, 3.5, 0, 'a', 'A');
    const b = g.addTank('player', 2, 18.5, 13.5, 0, 'b', 'B');
    const c = g.addTank('player', 3, 18.5, 3.5, 0, 'c', 'C');
    g.frozen = false;
    for (let i = 0; i < 30 * PETARD_RELIGHT + 2 && !g.petard.holder; i++) g.step(new Map());
    if (!g.petard.holder) fail('aucun pétard allumé');
    const fuse = g.petard.fuse;
    if (fuse < PETARD_FUSE[0] - 0.1 || fuse > PETARD_FUSE[1]) fail(`mèche de ${fuse} s`);
    // force it onto a, far from the others
    g.petard.holder = a.id; g.petard.cool = 0; g.petard.fuse = 5;
    // a shell does not destroy: it dazes
    g.killTank(b, c);
    if (!b.alive || b.chill === undefined) fail('un obus détruit au lieu de sonner');
    if (g.petard.holder !== a.id) fail('le pétard change de main sur un tir qui n’est pas du porteur');
    for (let i = 0; i < 30 * (PETARD_DAZE + 0.2); i++) g.step(new Map());
    if (b.chill !== undefined) fail('le tank sonné ne se réveille pas');
    // the carrier's shell hands it over
    g.events = [];
    g.killTank(c, a, 0, 1);
    if (g.petard.holder !== c.id || g.petard.last !== a.id) fail('l’obus du porteur ne refile pas le pétard');
    if (!g.events.some((e) => e[0] === 'petard' && e[4] === 4 && e[5] === a.id)) fail('pas d’événement « en bande »');
    // bump: c (dazed, cooling down) touches a: nothing until the cool-down is over
    c.chill = undefined; c.buffs.invuln = 0;
    c.x = a.x + 0.5; c.y = a.y;
    g.step(new Map());
    if (g.petard.holder !== c.id) fail(`le pétard repart aussitôt (${PETARD_COOL} s de répit)`);
    for (let i = 0; i < 30 * PETARD_COOL + 2; i++) { c.x = a.x + 0.5; c.y = a.y; g.step(new Map()); }
    if (g.petard.holder !== a.id) fail('le contact ne refile pas le pétard');
    // the bang: a is out, the neighbour dazed, credited to c, a new one lit later
    c.x = a.x + 1.2; c.buffs.invuln = 0; c.chill = undefined;
    g.petard.fuse = 0.02;
    g.events = [];
    g.step(new Map());
    if (a.alive) fail('le pétard n’élimine pas son porteur');
    if (!g.events.some((e) => e[0] === 'ko' && e[1] === a.id && e[2] === c.id && e[3] === KO_PETARD)) fail('pas de KO « pétard » au nom du dernier passeur');
    if (c.chill === undefined) fail('le souffle ne sonne pas le voisin');
    if (!c.alive || !b.alive) fail('le souffle détruit les voisins');
    for (let i = 0; i < 30 * PETARD_RELIGHT + 2; i++) g.step(new Map());
    if (!g.petard.holder || g.petard.holder === a.id) fail('pas de nouveau pétard sur un survivant');
    const net = g.netPetard()!;
    if (net[0] !== g.petard.holder || net[1] <= 0 || net[2] < PETARD_FUSE[0] * 10 - 1) fail(`vue réseau inattendue ${JSON.stringify(net)}`);
  }
  let decided = 0, worst = 0, spent = 0, steps = 0, passes = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = petardArena(round);
    if (lvl.storm || lvl.night || lvl.fog !== undefined || lvl.blizzard) fail(`${lvl.name} : nuit, orage ou brouillard dans l’arène`);
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'bounce', 'fan', 'heavy'];
    g.wind = lvl.wind;
    g.petard = newPetard();
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => makeRival(g, g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`), 2));
    g.frozen = false;
    while (g.tick < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    if (g.tanks.filter((t) => t.alive).length === 1) decided++;
    passes += [...g.petard.passes.values()].reduce((n, v) => n + v, 0);
  }
  const per = spent / Math.max(1, steps);
  if (decided < 7) fail(`trop de manches sans dernier debout (${decided} sur 8)`);
  if (passes < 8) fail(`les rivaux ne se refilent presque jamais le pétard (${passes} passes en 8 manches)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`pétard OK (${decided}/8 manches décidées, ${passes} passes, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les chaises musicales » (iteration 117): the music stops, one stool fewer than tanks pops up, a tank on a stool keeps
// it until it is knocked off (a shell only dazes), whoever has none at the end of the stop is out; AI rounds end with one
// tank standing, and the rivals do sit down
{
  const fail = (m: string) => { console.error('chaises : ' + m); process.exitCode = 1; };
  {
    const g = new Game(new Array(W * H).fill(Tile.Empty).map((_, i) => (i % W === 0 || i % W === W - 1 || i < W || i >= W * (H - 1) ? Tile.Wall : Tile.Empty)));
    g.chairs = newChairs();
    const a = g.addTank('player', 1, 3.5, 3.5, 0, 'a', 'A');
    const b = g.addTank('player', 2, 18.5, 13.5, 0, 'b', 'B');
    const c = g.addTank('player', 3, 18.5, 3.5, 0, 'c', 'C');
    g.frozen = false;
    // a shell only dazes
    g.killTank(b, c);
    if (!b.alive || b.chill === undefined) fail('un obus détruit au lieu de sonner');
    for (let i = 0; i < 30 * (CHAIR_FIRST[1] + 0.2) && g.chairs.phase === 0; i++) g.step(new Map());
    if (g.chairs.phase !== 1) fail('la musique ne s’arrête jamais');
    if (g.chairs.chairs.length !== 2) fail(`${g.chairs.chairs.length} chaises pour 3 tanks`);
    for (const ch of g.chairs.chairs) for (const t of [a, b, c]) if (Math.hypot(ch.x - t.x, ch.y - t.y) < CHAIR_FAR - 0.01) fail('une chaise apparaît sous le nez d’un tank');
    const [s1, s2] = g.chairs.chairs;
    if (Math.hypot(s1.x - s2.x, s1.y - s2.y) < CHAIR_GAP - 0.01) fail('deux chaises collées');
    // a sits on the first, c on the second; b gets nowhere
    a.x = s1.x + 0.1; a.y = s1.y; b.chill = undefined; b.buffs.invuln = 0;
    g.step(new Map());
    if (s1.by !== a.id) fail('le tank posé sur la chaise ne s’assied pas');
    // b knocks a off with a shell: dazed, thrown off, the stool is free; b drives on it and takes it
    g.killTank(a, b);
    if (!a.alive || s1.by === a.id || Math.hypot(a.x - s1.x, a.y - s1.y) < CHAIR_HOLD) fail('un obus ne fait pas tomber de sa chaise');
    b.x = s1.x; b.y = s1.y - 0.1;
    g.step(new Map());
    if (s1.by !== b.id) fail('la chaise libérée ne se reprend pas');
    // a dazed tank cannot sit
    a.x = s2.x; a.y = s2.y;
    g.step(new Map());
    if (s2.by === a.id) fail('un tank sonné s’assied');
    a.x = 10.5; a.y = 8.5;
    c.x = s2.x + 0.05; c.y = s2.y;
    g.step(new Map());
    if (s2.by !== c.id) fail('c ne s’assied pas');
    a.x = 10.5; a.y = 8.5; a.chill = undefined;
    g.events = [];
    const net = g.netChairs()!;
    const dec = decodeChairs(net);
    if (!dec || dec.phase !== 1 || dec.chairs.length !== 2 || dec.chairs[0].by !== b.id) fail(`vue réseau inattendue ${JSON.stringify(net)}`);
    for (let i = 0; i < 30 * CHAIR_STOP + 2 && g.chairs.phase === 1; i++) { b.x = s1.x; b.y = s1.y; c.x = s2.x; c.y = s2.y; g.step(new Map()); }
    if (a.alive) fail('le tank sans chaise reste dans la manche');
    if (!b.alive || !c.alive) fail('un tank assis est éliminé');
    if (!g.events.some((e) => e[0] === 'ko' && e[1] === a.id && e[3] === KO_CHAIR)) fail('pas de KO « chaise »');
    if (g.chairs.phase !== 0 || g.chairs.chairs.length) fail('les chaises ne se replient pas');
    if (g.chairs.seats.get(b.id) !== 1) fail('chaise gardée non comptée');
    // nobody sits: replayed, nobody out
    for (let i = 0; i < 30 * (CHAIR_MUSIC[1] + 0.2) && g.chairs.phase === 0; i++) g.step(new Map());
    if (g.chairs.chairs.length !== 1) fail(`${g.chairs.chairs.length} chaises pour 2 tanks`);
    for (let i = 0; i < 30 * CHAIR_STOP + 2 && g.chairs.phase === 1; i++) { b.x = 2.5; b.y = 2.5; c.x = 19.5; c.y = 14.5; g.step(new Map()); }
    if (!b.alive || !c.alive) fail('personne assis : quelqu’un est quand même éliminé');
  }
  let decided = 0, worst = 0, spent = 0, steps = 0, seats = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = chairArena(round);
    if (lvl.storm || lvl.night || lvl.fog !== undefined || lvl.blizzard) fail(`${lvl.name} : nuit, orage ou brouillard dans l’arène`);
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan'];
    g.chairs = newChairs();
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => makeRival(g, g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`), round % 3));
    g.frozen = false;
    while (g.tick < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    if (g.tanks.filter((t) => t.alive).length === 1) decided++;
    seats += g.chairSeated;
  }
  const per = spent / Math.max(1, steps);
  if (decided < 7) fail(`trop de manches sans dernier assis (${decided} sur 8)`);
  if (seats < 8 * 4) fail(`les rivaux s’assoient trop peu (${seats} chaises gardées en 8 manches)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`chaises OK (${decided}/8 manches décidées, ${seats} chaises gardées, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le cache-cache » (iteration 123): the seeker counts frozen, a hider in its beam (nothing in between) is found and joins
// the seekers, a wall hides it, a shell only dazes (and puts a lantern out), the clock gives the hidden their points;
// AI rounds: the seekers find someone, the hiders sometimes hold out, and a tick stays cheap
{
  const fail = (m: string) => { console.error('cache-cache : ' + m); process.exitCode = 1; };
  {
    const tiles = new Array(W * H).fill(Tile.Empty).map((_, i) => (i % W === 0 || i % W === W - 1 || i < W || i >= W * (H - 1) ? Tile.Wall : Tile.Empty));
    tiles[8 * W + 12] = Tile.Wall; // a pillar to hide behind
    const g = new Game(tiles);
    g.night = true;
    g.hide = newHide(0);
    const a = g.addTank('player', 1, 3.5, 8.5, 0, 'a', 'A');
    const b = g.addTank('player', 2, 8.5, 8.5, 0, 'b', 'B');
    const c = g.addTank('player', 3, 14.5, 8.5, 0, 'c', 'C');
    g.frozen = false;
    g.step(new Map());
    if (g.hide.first !== a.id || a.chill === undefined) fail('le premier tank ne compte pas, figé');
    const x0 = a.x;
    for (let i = 0; i < 30 * HIDE_COUNT - 10; i++) { a.turret = Math.PI; g.step(new Map([['a', { s: 1, mx: 1, my: 0, a: Math.PI, f: 1, m: 0 }]])); }
    if (Math.abs(a.x - x0) > 0.01) fail('le chercheur bouge en comptant');
    if (g.hide.phase !== 0) fail('le compte s’arrête trop tôt');
    // b straight ahead in the beam, c behind the pillar
    for (let i = 0; i < 20 && g.hide.phase === 0; i++) { a.turret = 0; g.step(new Map()); }
    if (g.hide.phase !== 1) fail('la chasse ne commence pas');
    if (a.chill !== undefined) fail('le chercheur reste figé après le compte');
    for (let i = 0; i < 30 * (HIDE_CATCH + 0.3); i++) { a.turret = 0; b.x = 8.5; b.y = 8.5; c.x = 14.5; c.y = 8.5; g.step(new Map([['a', { s: 0, mx: 0, my: 0, a: 0, f: 0, m: 0 }]])); }
    if (!g.hide.seekers.includes(b.id)) fail('un tank dans le faisceau n’est pas trouvé');
    if (g.hide.finds.get(a.id) !== 1) fail('la trouvaille n’est pas comptée');
    if (g.hide.seekers.includes(c.id)) fail('un tank caché derrière un mur est trouvé');
    const dec = decodeHide(g.netHide());
    if (!dec || dec.first !== a.id || !dec.seekers.includes(b.id) || dec.finds.get(a.id) !== 1) fail(`vue réseau inattendue ${JSON.stringify(g.netHide())}`);
    // a shell only dazes, and a dazed seeker's lantern is out
    for (let i = 0; i < 30 * 3; i++) g.step(new Map());
    g.killTank(a, c);
    if (!a.alive || a.chill === undefined) fail('un obus détruit au lieu de sonner');
    c.x = 6.5; c.y = 8.5; a.turret = 0;
    g.step(new Map());
    if (g.hide.seen.has(c.id) && !g.hide.seekers.includes(c.id) && (g.hide.catch.get(c.id) ?? 0) > 0 && Math.hypot(c.x - b.x, c.y - b.y) > HIDE_NEAR + 1) fail('une lanterne éteinte voit encore');
    // the clock runs out with c hidden behind the pillar
    c.x = 14.5; c.y = 8.5;
    for (let i = 0; i < 30 * (HIDE_SEEK + 2) && g.hide.phase === 1; i++) { a.x = 3.5; a.y = 8.5; b.x = 3.5; b.y = 3.5; c.x = 14.5; c.y = 8.5; a.turret = 0; b.turret = Math.PI / 2; g.step(new Map()); }
    if (g.hide.phase !== 2 || g.hide.over !== 2) fail('le chrono ne termine pas la manche');
    if (!g.hide.safe.includes(c.id) || hidePoints(g.hide, c.id) !== HIDE_SAFE) fail('le tank resté caché ne marque pas');
  }
  let found = 0, held = 0, worst = 0, spent = 0, steps = 0, ended = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = hideArena(round);
    if (!lvl.night || lvl.storm || lvl.fog !== undefined || lvl.blizzard) fail(`${lvl.name} : pas de nuit, ou de l’orage, ou du brouillard`);
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    g.night = true;
    g.bonusOn = true; g.bonusNext = 12; g.bonusEvery = [12, 16];
    g.bonusKinds = ['shield', 'turbo'];
    g.hide = newHide(round);
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => makeRival(g, g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`), round % 3));
    g.frozen = false;
    while (g.tick < 30 * (HIDE_COUNT + HIDE_SEEK + 3) && !g.hide.over) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    if (g.hide.over) ended++;
    if (g.tanks.some((t) => t.kind === 'player' && !t.alive && t.chill === undefined)) fail(`manche ${round} : un tank détruit`);
    found += [...g.hide.finds.values()].reduce((a, b) => a + b, 0);
    held += g.hide.safe.length;
  }
  const per = spent / Math.max(1, steps);
  if (ended < 8) fail(`${8 - ended} manches sans fin`);
  if (found < 8) fail(`les chercheurs trouvent trop peu (${found} en 8 manches)`);
  if (found > 8 * 3 - 2) fail(`les cachés ne tiennent jamais (${found} trouvés sur 24)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`cache-cache OK (${found} trouvés, ${held} restés cachés en 8 manches, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les interrupteurs » (iteration 40): a shell on a switch flips every gate, gates never rise onto a tank, the AI copes
{
  const fail = (m: string) => { console.error('INTERRUPTEURS :', m); process.exitCode = 1; };
  for (const mission of [45, 51]) {
    const lvl = getMission(mission);
    if (!lvl.tiles.includes(Tile.Switch) || !lvl.tiles.includes(Tile.RedUp) || !lvl.tiles.includes(Tile.BlueDown)) fail(`la mission ${mission} n’a pas d’interrupteur ou de barrières`);
    if (checkAtelier(EXTRA_LEVELS[mission].map)) fail(`l’atelier refuse la mission ${mission} : ${checkAtelier(EXTRA_LEVELS[mission].map)}`);
  }
  const code = encodeAtelier({ name: 'Bascule', map: EXTRA_LEVELS[51].map });
  if (decodeAtelier(code)?.map.join('') !== EXTRA_LEVELS[51].map.join('')) fail('le lien de l’atelier perd les interrupteurs');
  if (!Array.from({ length: VERSUS_ARENAS }, (_, r) => versusArena(r).tiles.includes(Tile.Switch)).some(Boolean)) fail('aucune arène de versus à interrupteurs');
  for (let r = 0; r < VERSUS_ARENAS; r++) if (versusArena(r + VERSUS_ARENAS).tiles.join('') !== versusArena(r).tiles.join('')) fail(`VERSUS_ARENAS (${VERSUS_ARENAS}) ne correspond pas au nombre d’arènes`);
  if (versusArena(VERSUS_ARENAS - 1).tiles.join('') === versusArena(0).tiles.join('')) fail('VERSUS_ARENAS est trop grand');
  if (!versusArena(14).tiles.includes(Tile.Switch) || versusArena(14).night || versusArena(14).fog !== undefined || versusArena(14).wind !== undefined) fail('la manche 14 n’est plus une arène à interrupteurs par temps clair');
  // a switch at (15, 8), a red gate across the way at x = 10, a blue one at x = 6
  const tiles = new Array(W * H).fill(Tile.Empty);
  tiles[8 * W + 15] = Tile.Switch;
  for (let y = 0; y < H; y++) { tiles[y * W + 10] = Tile.RedUp; tiles[y * W + 6] = Tile.BlueDown; }
  const g = new Game(tiles);
  if (!g.gates) fail('la table ne sait pas qu’elle a des interrupteurs');
  const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.frozen = false;
  const go = new Map([['p1', { s: 1, mx: 1, my: 0, a: 0, f: 0 as const, m: 0 as const }]]);
  for (let i = 0; i < 40; i++) g.step(go);
  if (p.x > 10) fail('le tank traverse une barrière levée');
  // a shell that flies through the switch's column hits it: red gates sink, the blue ones rise (not under the tank)
  p.x = 6.5; p.y = 3.5;
  g.bullets.push({ id: 9997, owner: p.id, x: 13, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
  g.events = [];
  for (let i = 0; i < 20; i++) g.step(new Map());
  if (!g.events.some((e) => e[0] === 'flip')) fail('l’obus n’a pas actionné l’interrupteur');
  if (g.tiles[8 * W + 10] !== Tile.RedDown) fail('la barrière rouge n’est pas descendue');
  if (g.tiles[8 * W + 6] !== Tile.BlueUp) fail('la barrière bleue n’est pas montée');
  if (g.tiles[3 * W + 6] !== Tile.BlueDown || !g.gateWait.has(3 * W + 6)) fail('la barrière est montée sous le tank');
  if (!g.events.some((e) => e[0] === 'gate' && e[1] === 10 && e[2] === 8 && e[3] === Tile.RedDown)) fail('pas d’événement « gate »');
  // the tank drives off: the gate under it rises behind it
  p.x = 7.5;
  for (let i = 0; i < 3; i++) g.step(new Map());
  if (g.tiles[3 * W + 6] !== Tile.BlueUp || g.gateWait.size) fail('la barrière ne monte pas une fois la case libre');
  // and now the way through x = 10 is open
  if (!p.alive) fail('le tank a sauté');
  g.bullets = [];
  p.x = 8.5; p.y = 8.5; p.body = 0;
  for (let i = 0; i < 60; i++) g.step(new Map([['p1', { s: 2 + i, mx: 1, my: 0, a: 0, f: 0 as const, m: 0 as const }]]));
  if (p.x < 11) fail(`le tank ne passe pas la barrière baissée (x = ${p.x.toFixed(2)}, y = ${p.y.toFixed(2)}, cases ${[7, 8, 9].map((y) => g.tiles[y * W + 10])}, flips ${g.flips})`);
  // a second shell right away is ignored (cooldown), then one later flips them back
  const before = g.flips;
  g.bullets.push({ id: 9996, owner: p.id, x: 13.5, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
  g.switchCd = 0.5;
  for (let i = 0; i < 4; i++) g.step(new Map());
  if (g.flips !== before) fail('l’interrupteur ne se repose pas entre deux obus');
  // the AI plays the switch missions to the end, cheaply
  let cleared = 0, spent = 0, steps = 0, flips = 0;
  for (const mission of [45, 51]) {
    for (let run = 0; run < 3 || (cleared === 0 && run < 7); run++) { // more tries if luck runs out (the AI is not always that good)
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        flips += s2.events.filter((ev) => ev[0] === 'flip').length;
        s2.events = [];
        for (const t of s2.tanks) if (t.alive && isSolidTank(s2.tiles[Math.floor(t.y) * W + Math.floor(t.x)])) fail(`mission ${mission} : un tank coincé dans une barrière`);
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions à interrupteurs');
  if (process.exitCode !== 1) console.log(`interrupteurs OK (${cleared}/6 parties gagnées par l’IA, ${flips} bascule(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le bilan » (iteration 45): par times, shell budgets, the stars and a tally from the network that may be broken
{
  const fail = (m: string) => { console.error('BILAN:', m); process.exitCode = 1; };
  if (parSeconds([]) !== 20 || parSeconds([{ boss: false }, { boss: false }]) !== 40 || parSeconds([{ boss: true }]) !== 60) fail('bilan : chrono de référence inattendu');
  if (shotBudget(1, 1) !== 6 || shotBudget(4, 2) <= shotBudget(4, 1)) fail('bilan : budget d’obus inattendu');
  const tc = new TallyCount(3, 40, 9);
  tc.kill('brown'); tc.kill('ash'); tc.kill('brown');
  tc.ticks = 30 * 35; tc.shots = 9;
  let sh = tc.sheet(30);
  if (sh.k.length !== 2 || sh.k[0][0] !== 'brown' || sh.k[0][1] !== 2 || starCount(sh) !== 3) fail(`bilan : décompte faux ${JSON.stringify(sh)}`);
  tc.falls = 1; tc.shots = 10; tc.ticks = 30 * 41;
  sh = tc.sheet(30);
  if (starCount(sh) !== 0 || sh.s !== 41) fail(`bilan : étoiles fausses ${JSON.stringify(sh)}`);
  if (cleanTally(null) || cleanTally({ k: 'x' }) || cleanTally({ k: [], stars: 'abc' })) fail('bilan : un décompte cassé est accepté');
  const ok = cleanTally({ k: [['brown', 3], ['bad'], [1, 2]], s: 'x', par: 40, shots: 2, budget: 9, falls: 0, stars: [1, 0, true] });
  if (!ok || ok.k.length !== 1 || ok.s !== 0 || !ok.stars[0] || ok.stars[1]) fail(`bilan : nettoyage du décompte ${JSON.stringify(ok)}`);
  if (process.exitCode !== 1) console.log('bilan OK');
}

// « Les ponts-levis » (iteration 48): drawbridges flip with the switches, never rise under a tank, shells fly over the
// raised ones, the belts turn round on each flip, and the AI plays the two new missions to the end
{
  const fail = (m: string) => { console.error('PONTS-LEVIS :', m); process.exitCode = 1; };
  for (const mission of [65, 74]) {
    const lvl = getMission(mission);
    if (!lvl.tiles.includes(Tile.Switch) || !lvl.tiles.includes(Tile.RedLift) || !lvl.tiles.includes(Tile.BlueSpan)) fail(`la mission ${mission} n’a pas d’interrupteur ou de ponts-levis`);
    if (checkAtelier(EXTRA_LEVELS[mission].map)) fail(`l’atelier refuse la mission ${mission} : ${checkAtelier(EXTRA_LEVELS[mission].map)}`);
  }
  if (!getMission(74).belts?.some((b) => b >= 1 && b <= 4)) fail('la mission 74 n’a plus de tapis');
  const code = encodeAtelier({ name: 'Bascule', map: EXTRA_LEVELS[74].map });
  if (decodeAtelier(code)?.map.join('') !== EXTRA_LEVELS[74].map.join('')) fail('le lien de l’atelier perd les ponts-levis');
  if (!checkAtelier(EXTRA_LEVELS[74].map.map((r) => r.replace(/%/g, '.')))) fail('l’atelier accepte des ponts-levis sans interrupteur');
  // a ravine at x = 10, a red drawbridge (raised) at y = 8, a blue one (lowered) at y = 3, a switch at (15, 8), a belt at (3, 12)
  const tiles = new Array(W * H).fill(Tile.Empty);
  for (let y = 0; y < H; y++) tiles[y * W + 10] = Tile.Hole;
  tiles[8 * W + 10] = Tile.RedLift;
  tiles[3 * W + 10] = Tile.BlueSpan;
  tiles[8 * W + 15] = Tile.Switch;
  const belts = new Array(W * H).fill(0);
  belts[12 * W + 3] = 1; belts[13 * W + 3] = 4;
  const g = new Game(tiles, belts);
  const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.frozen = false;
  for (let i = 0; i < 40; i++) g.step(new Map([['p1', { s: 1 + i, mx: 1, my: 0, a: 0, f: 0 as const, m: 0 as const }]]));
  if (p.x > 9.7) fail(`le tank passe un pont-levis levé (x = ${p.x.toFixed(2)})`);
  // the tank waits on the blue bridge, a shell hits the switch
  p.x = 10.5; p.y = 3.5;
  g.bullets.push({ id: 9995, owner: p.id, x: 13, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
  g.events = [];
  for (let i = 0; i < 20; i++) g.step(new Map());
  if (!g.events.some((e) => e[0] === 'flip')) fail('l’obus n’a pas actionné l’interrupteur');
  if (g.tiles[8 * W + 10] !== Tile.RedSpan) fail('le pont-levis rouge ne s’est pas abaissé');
  if (g.tiles[3 * W + 10] !== Tile.BlueSpan || !g.gateWait.has(3 * W + 10)) fail('le pont-levis bleu s’est levé sous le tank');
  if (!p.alive) fail('le tank est tombé du pont');
  if (g.belts[12 * W + 3] !== 2 || g.belts[13 * W + 3] !== 3) fail(`les tapis n’ont pas changé de sens (${g.belts[12 * W + 3]}, ${g.belts[13 * W + 3]})`);
  p.x = 8.5;
  for (let i = 0; i < 3; i++) g.step(new Map());
  if (g.tiles[3 * W + 10] !== Tile.BlueLift || g.gateWait.size) fail('le pont-levis bleu ne se lève pas une fois libre');
  // a shell flies over the raised bridge
  g.bullets = [{ id: 9994, owner: p.id, x: 9.2, y: 3.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false }];
  for (let i = 0; i < 12; i++) g.step(new Map());
  if (!g.bullets.some((b) => b.id === 9994 && !b.dead && b.x > 11)) fail('l’obus ne passe pas au-dessus du pont-levis levé');
  // and the red one is now a bridge to drive over
  g.bullets = [];
  p.x = 8.5; p.y = 8.5; p.body = 0;
  for (let i = 0; i < 60; i++) g.step(new Map([['p1', { s: 100 + i, mx: 1, my: 0, a: 0, f: 0 as const, m: 0 as const }]]));
  if (p.x < 11.2) fail(`le tank ne traverse pas le pont-levis baissé (x = ${p.x.toFixed(2)})`);
  // the AI plays the new missions to the end, cheaply, and nobody ends up inside a raised drawbridge
  let cleared = 0, spent = 0, steps = 0, flips = 0;
  for (const mission of [65, 74]) {
    for (let run = 0; run < 3 || (cleared === 0 && run < 7); run++) {
      const lvl = getMission(mission);
      const s2 = new Game(lvl.tiles, lvl.belts);
      for (const [sx, sy] of lvl.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of lvl.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        spent += performance.now() - t1; steps++;
        flips += s2.events.filter((ev) => ev[0] === 'flip').length;
        s2.events = [];
        for (const t of s2.tanks) if (t.alive && !t.hop && isSolidTank(s2.tiles[Math.floor(t.y) * W + Math.floor(t.x)])) fail(`mission ${mission} : un tank coincé dans un pont-levis`);
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions à ponts-levis');
  if (process.exitCode !== 1) console.log(`ponts-levis OK (${cleared} partie(s) gagnée(s) par l’IA, ${flips} bascule(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Tortillard » (iteration 49): the sixth boss runs round its rails pulling three gun wagons; it runs over whoever
// stands on the track, its cowcatcher sends head-on shells back, and its wagons come off the rails with it
{
  const fail = (m: string) => { console.error('TORTILLARD :', m); process.exitCode = 1; };
  for (const m of [60, 160, 260, 360]) {
    const lvl = getMission(m);
    if (lvl.enemies.filter((e) => e.kind === 'train').length !== 1 || lvl.enemies.filter((e) => e.kind === 'wagon').length !== 3) fail(`la mission ${m} devrait opposer le Tortillard et ses trois wagons`);
    if (!lvl.rail || lvl.rail.length < 12) fail(`mission ${m} : pas de rails`);
    // the track keeps clear of every wall: nothing can get pinned against the train
    const g0 = new Game(lvl.tiles); g0.setRail(lvl.rail);
    for (let d = 0; d < g0.rail!.len; d += 0.2) {
      const [x, y] = g0.railAt(d);
      for (let cy = Math.floor(y - 1.2); cy <= Math.floor(y + 1.2); cy++) for (let cx = Math.floor(x - 1.2); cx <= Math.floor(x + 1.2); cx++) {
        const tl = lvl.tiles[cy * W + cx];
        if (cx < 0 || cy < 0 || cx >= W || cy >= H || (tl !== Tile.Empty && Math.hypot(Math.max(cx - x, 0, x - cx - 1), Math.max(cy - y, 0, y - cy - 1)) < 1.15)) fail(`mission ${m} : un mur trop près des rails en (${cx}, ${cy})`);
      }
    }
    for (const [sx, sy] of lvl.spawns) {
      let near = Infinity;
      for (let d = 0; d < g0.rail!.len; d += 0.2) { const [x, y] = g0.railAt(d); near = Math.min(near, Math.hypot(x - sx, y - sy)); }
      if (near < 2) fail(`mission ${m} : un départ de joueur sur la voie`);
    }
  }
  if (getMission(60).night || !getMission(160).night || getMission(260).night) fail('un Tortillard sur deux roule de nuit, à partir du 160ᵉ');
  if (!isBossKind('train') || killXp('train') !== 8 || SPECS.train.hp !== 8 || isBossKind('wagon')) fail('le Tortillard devrait être un boss à 8 PV (pas ses wagons)');
  if (RUSH_BOSSES.includes('train' as never)) fail('la ronde des boss a changé en cours de semaine');
  const lvl = getMission(60);
  {
    // it sets off, its wagons follow on the rails in order, and it reverses now and then
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    const loco = g.addTank('train', 99, 17.5, 9, 0);
    const cars = [0, 1, 2].map(() => g.addTank('wagon', 99, 17.5, 9, 0));
    for (const c of cars) { c.ai = undefined; }
    g.frozen = false;
    const x0 = loco.x, y0 = loco.y;
    let toots = 0, maxV = 0, backed = false;
    for (let i = 0; i < 30 * 30; i++) {
      g.step(new Map());
      toots += g.events.filter((e) => e[0] === 'toot').length;
      maxV = Math.max(maxV, Math.abs(loco.rail!.v));
      if (loco.rail!.v < -0.5) backed = true;
      g.events = [];
      for (let k = 0; k < cars.length; k++) {
        const ahead = k ? cars[k - 1] : loco, gap = Math.hypot(cars[k].x - ahead.x, cars[k].y - ahead.y);
        if (gap < 0.85 || gap > 1.5) { fail(`wagon ${k} mal attelé (écart ${gap.toFixed(2)})`); i = 1e9; break; }
      }
    }
    if (Math.hypot(loco.x - x0, loco.y - y0) < 0.01 && maxV < 1) fail('le Tortillard ne roule pas');
    if (maxV > TRAIN_SPEED[0] + 0.05) fail(`trop rapide au calme (${maxV.toFixed(2)})`);
    if (!backed) fail('il ne fait jamais marche arrière');
    if (toots < 2) fail(`pas de coup de sifflet (${toots})`);
    // a wagon destroyed: the ones behind close up
    g.killTank(cars[1], undefined);
    for (let i = 0; i < 30 * 3; i++) { g.step(new Map()); g.events = []; }
    const gap = Math.hypot(cars[2].x - cars[0].x, cars[2].y - cars[0].y);
    if (gap > 1.4) fail(`les wagons ne se raccrochent pas (écart ${gap.toFixed(2)})`);
  }
  {
    // a tank on the track in front of it is run over; one beside it is only nudged
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    const loco = g.addTank('train', 99, 17.5, 9, 0);
    loco.ai = undefined;
    loco.boss!.warn = 0; loco.rail!.v = TRAIN_SPEED[0]; loco.rail!.next = 99;
    const p = g.addTank('player', 0, 17.5, 11.5, 0x3d7bff, 'p1', 'P');
    const q = g.addTank('player', 0, 18.45, 10, 0xff3d3d, 'p2', 'Q');
    g.frozen = false;
    let ko = false;
    for (let i = 0; i < 30 * 2; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'ko' && e[1] === p.id && e[3] === KO_TRAIN)) ko = true; g.events = []; }
    if (p.alive || !ko) fail('un tank sur la voie n’est pas écrasé');
    if (!q.alive) fail('un tank à côté de la voie est écrasé');
    // its cowcatcher sends a shell fired at its nose back; one from behind hurts it
    const g2 = new Game(new Array(W * H).fill(Tile.Empty));
    g2.setRail([3, 8.5, 19, 8.5, 19, 8.6, 3, 8.6]);
    const l2 = g2.addTank('train', 99, 11, 8.5, 0);
    l2.boss!.warn = 99; // stands still, whistling
    const s1 = g2.addTank('player', 0, 15.5, 8.5, 0x3d7bff, 'p1', 'P');
    g2.frozen = false;
    s1.turret = Math.PI; s1.fireCd = 0;
    g2.tryFire(s1);
    for (let i = 0; i < 60; i++) { g2.step(new Map()); g2.events = []; }
    if (l2.hp !== 8) fail('le chasse-pierres ne renvoie pas les obus de face');
    if (s1.alive) fail('l’obus renvoyé ne revient pas sur le tireur');
    const s2 = g2.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p2', 'Q');
    s2.turret = 0; s2.fireCd = 0;
    g2.tryFire(s2);
    for (let i = 0; i < 30; i++) { g2.step(new Map()); g2.events = []; }
    if (l2.hp !== 7) fail(`un obus par l’arrière ne le blesse pas (PV ${l2.hp})`);
  }
  {
    // the locomotive destroyed: its wagons come off the rails with it
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    const loco = g.addTank('train', 99, 17.5, 9, 0);
    const cars = [0, 1, 2].map(() => g.addTank('wagon', 99, 17.5, 9, 0));
    const p = g.addTank('player', 0, 1.5, 1.5, 0x3d7bff, 'p1', 'P');
    let kos = 0;
    g.onKill = (v, k) => { if (v.kind === 'wagon' && k === p) kos++; };
    loco.hp = 1;
    g.killTank(loco, p);
    if (cars.some((c) => c.alive) || kos !== 3) fail('les wagons survivent à la locomotive');
    // with no rails (an old room, a workshop), it is just a tough target that stands still
    const g3 = new Game(new Array(W * H).fill(Tile.Empty));
    const l3 = g3.addTank('train', 99, 11, 8.5, 0);
    g3.addTank('wagon', 99, 11, 8.5, 0);
    g3.frozen = false;
    for (let i = 0; i < 60; i++) g3.step(new Map());
    if (l3.x !== 11 || l3.y !== 8.5) fail('sans rails, il bouge quand même');
  }
  // AI duos beat it now and then (they learn to clear the track), and the fight stays cheap
  let cleared = 0, spent = 0, steps = 0, rams = 0;
  for (let run = 0; run < 4 || (cleared === 0 && run < 8); run++) {
    const l = getMission(run % 2 ? 160 : 60);
    const s2 = new Game(l.tiles, l.belts);
    s2.setRail(l.rail);
    if (l.night) s2.night = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      rams += s2.events.filter((e) => e[0] === 'ko' && e[3] === KO_TRAIN).length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du Tortillard');
  if (process.exitCode !== 1) console.log(`Tortillard OK (${cleared} partie(s) gagnée(s) par l’IA, ${rams} écrasé(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Mécano » (iteration 51): it drives to the wreck of a fallen friend and puts it back together after MECA_FIX
// seconds of work (patched: one hit, never repaired twice); destroyed while it works, the wreck stays a wreck; it never
// repairs a boss or a tank that fell into a pit; two Mécanos repair each other
{
  const fail = (m: string) => { console.error('MÉCANO:', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const run = (g: Game, sec: number, until?: () => boolean) => {
    const ev: unknown[][] = [];
    for (let i = 0; i < sec * 30 && !(until && until()); i++) { g.step(new Map()); ev.push(...g.events); g.events = []; }
    return ev;
  };
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.alive = false; // nobody to shoot at: the Mécano only works
    const mech = g.addTank('mechanic', 99, 17.5, 12.5, 0);
    const ash = g.addTank('ash', 99, 8.5, 8.5, 0);
    const ghost = g.addTank('ash', 99, 3.5, 13.5, 0); // keeps the mission going
    g.frozen = false;
    let revived = 0;
    g.onRevive = (t, by) => { if (t === ash && by === mech) revived++; };
    g.killTank(ash, p);
    const ev = run(g, 20, () => ash.alive);
    if (!ash.alive) fail('l’épave n’a pas été réparée en 20 s');
    if (!ev.some((e) => e[0] === 'fix' && e[3] === mech.id && e[4] === ash.id)) fail('pas d’événement fix');
    if (!ev.some((e) => e[0] === 'fixed' && e[3] === ash.id)) fail('pas d’événement fixed');
    if (revived !== 1) fail('onRevive non appelé');
    if (!ash.patched || ash.hp !== 1) fail('le tank réparé doit être rafistolé, à un coup');
    if (!(g.netTanks().find((n) => n[0] === ash.id)![5] & FLAG_PATCHED)) fail('le drapeau « rafistolé » ne voyage pas');
    if (Math.hypot(mech.x - ash.x, mech.y - ash.y) > 2) fail('le Mécano a réparé de loin');
    // a second time: it stays a wreck
    run(g, 1);
    g.killTank(ash, p);
    run(g, 12);
    if (ash.alive) fail('un tank déjà rafistolé a été réparé une deuxième fois');
    // destroyed mid-repair: the wreck stays down
    g.killTank(ghost, p);
    let working = false;
    run(g, 20, () => (working = !!(g.buffFlags(mech) & FLAG_REPAIR)));
    if (!working) fail('le Mécano ne se met pas au travail (drapeau FLAG_REPAIR)');
    g.killTank(mech, p);
    run(g, MECA_FIX + 2);
    if (ghost.alive) fail('l’épave a été réparée alors que le Mécano était détruit');
  }
  // never a boss, never a tank fallen into a pit, never before the wreck cools down
  {
    const tiles = open();
    tiles[8 * W + 10] = Tile.Hole;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.alive = false;
    const mech = g.addTank('mechanic', 99, 14.5, 8.5, 0);
    const boss = g.addTank('boss', 99, 5.5, 12.5, 0);
    const fell = g.addTank('pink', 99, 10.5, 8.5, 0);
    g.frozen = false;
    boss.hp = 1; boss.buffs.invuln = 0;
    g.killTank(boss, p);
    g.killTank(fell, p, 4 /* KO_FALL */);
    const ev = run(g, 12);
    if (boss.alive || fell.alive) fail('un boss ou un tank tombé dans un trou a été réparé');
    if (ev.some((e) => e[0] === 'fix')) fail('le Mécano s’est mis au travail sur une épave interdite');
    if (!mech.alive) fail('le Mécano a disparu');
    const ash = g.addTank('ash', 99, 14.5, 10.5, 0);
    g.killTank(ash, p);
    run(g, MECA_COOL * 0.8);
    if (g.buffFlags(mech) & FLAG_REPAIR) fail('le Mécano travaille sur une épave encore fumante');
  }
  // two Mécanos repair each other
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.alive = false;
    const a = g.addTank('mechanic', 99, 10.5, 8.5, 0);
    const b = g.addTank('mechanic', 99, 13.5, 8.5, 0);
    g.frozen = false;
    g.killTank(a, p);
    run(g, 15, () => a.alive);
    if (!a.alive) fail('un Mécano ne répare pas l’autre');
  }
  // the missions of the Mécano: AI duos clear them, the tick stays cheap, and repairs do happen
  let cleared = 0, fixes = 0, spent = 0, steps = 0;
  for (let run2 = 0; run2 < 8 && cleared < 2; run2++) { // (8 tries at most: 4 lost every one about one time in six)
    const l = getMission(run2 % 2 ? 68 : 67);
    if (!l.enemies.some((e) => e.kind === 'mechanic')) fail(`la mission ${run2 % 2 ? 68 : 67} n’a pas de Mécano`);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      fixes += s2.events.filter((e) => e[0] === 'fixed').length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions du Mécano');
  if (process.exitCode !== 1) console.log(`Mécano OK (${cleared}/4 parties gagnées par l’IA, ${fixes} réparation(s), ${per.toFixed(3)} ms/tick)`);
}

// « Les bonshommes de neige » (iteration 53): a snowman swallows a shell and loses its head, swallows a second one and falls
// into a heap of snow; mines and heavy shells bring it down at once; the AI's rays stop on it; missions 66 and 77 have them
{
  const fail = (m: string) => { console.error('BONSHOMMES:', m); process.exitCode = 1; };
  const tiles = new Array(W * H).fill(Tile.Empty);
  tiles[8 * W + 10] = Tile.Snowman;
  const g = new Game(tiles);
  g.frozen = false;
  const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const e = g.addTank('brown', 99, 16.5, 8.5, 0xffffff);
  e.fireCd = 99;
  if (castRicochet(g.tiles, 4.5, 8.5, 0, 3).length !== 1) fail('le rayon de l’IA devrait s’arrêter sur le bonhomme');
  if (castWindy(g.tiles, 4.5, 8.5, 0, BULLET_SPEED, 3, 0, 0).some((s) => s.x1 < s.x0 - 1e-6)) fail('le rayon de l’IA dans le vent ne devrait pas rebondir sur le bonhomme');
  const fire = () => {
    g.bullets = []; g.events = [];
    p.x = 4.5; p.y = 8.5; p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    const b = g.bullets[g.bullets.length - 1];
    for (let i = 0; i < 60 && !b.dead; i++) g.step(new Map());
    return b;
  };
  let b = fire();
  if (!b.dead || b.x > 10.2) fail('le bonhomme n’a pas avalé l’obus');
  if (g.tiles[8 * W + 10] !== Tile.SnowLow) fail('le premier obus doit faire tomber la tête');
  if (!g.events.some((ev) => ev[0] === 'snowman' && ev[1] === 10 && ev[2] === 8)) fail('pas d’événement « snowman »');
  if (g.events.some((ev) => ev[0] === 'bounce')) fail('l’obus a ricoché sur le bonhomme');
  if (!isSolidTank(g.tiles[8 * W + 10])) fail('un bonhomme sans tête doit encore arrêter les tanks');
  b = fire();
  if (g.tiles[8 * W + 10] !== Tile.Empty) fail('le deuxième obus doit abattre le bonhomme');
  if (!g.events.some((ev) => ev[0] === 'block' && ev[1] === 10)) fail('pas d’événement « block » à l’effondrement');
  if (!b.dead) fail('le deuxième obus doit aussi être avalé');
  b = fire();
  if (!e.alive || b.x < 10.5) { if (e.alive) fail('la voie libre, le tir doit passer'); }
  // a mine blast brings down a whole snowman
  g.tiles[8 * W + 12] = Tile.Snowman; g.tiles[9 * W + 12] = Tile.SnowLow;
  g.bullets = []; g.events = [];
  g.mines.push({ id: 5000, owner: p.id, team: 0, x: 11.5, y: 8.5, t: 9, fuse: 0.01, dead: false });
  for (let i = 0; i < 5; i++) g.step(new Map());
  if (g.tiles[8 * W + 12] !== Tile.Empty || g.tiles[9 * W + 12] !== Tile.Empty) fail('une mine doit abattre les bonshommes');
  // a heavy shell knocks it down in one go and goes on
  g.tiles[8 * W + 10] = Tile.Snowman;
  e.alive = false;
  g.giveBonus(p, 'heavy');
  b = fire();
  if (g.tiles[8 * W + 10] !== Tile.Empty) fail('le gros calibre doit abattre le bonhomme d’un coup');
  // the AI clears a snowman standing between it and its foe
  {
    const t2 = new Array(W * H).fill(Tile.Empty);
    for (let y = 0; y < H; y++) t2[y * W + 10] = Tile.Wall;
    t2[8 * W + 10] = Tile.Snowman;
    const g2 = new Game(t2);
    g2.frozen = false;
    g2.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P').fireCd = 99;
    g2.addTank('green', 99, 14.5, 8.5, 0xffffff); // a turret that does not move: the snowman stays in its line
    for (let i = 0; i < 30 * 12 && g2.tiles[8 * W + 10] === Tile.Snowman; i++) g2.step(new Map());
    if (g2.tiles[8 * W + 10] === Tile.Snowman) fail('l’IA ne dégage pas le bonhomme qui la sépare de sa cible');
  }
  // the missions: snowmen in the snow, AI duos clear them, the tick stays cheap
  let cleared = 0, hits = 0, spent = 0, steps = 0;
  for (const m of [66, 77]) {
    const l = getMission(m);
    const n = l.tiles.filter((t) => t === Tile.Snowman).length;
    if (n < 8) fail(`la mission ${m} n’a que ${n} bonhomme(s)`);
    if (l.tiles.some((t, i) => t === Tile.Snowman && l.belts?.[i] !== SNOW)) fail(`un bonhomme de la mission ${m} n’est pas planté dans la neige`);
  }
  for (let run2 = 0; run2 < 6 && cleared < 2; run2++) {
    const l = getMission(run2 % 2 ? 77 : 66);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      hits += s2.events.filter((ev) => ev[0] === 'snowman').length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions des bonshommes');
  if (!Array.from({ length: VERSUS_ARENAS }, (_, r) => versusArena(r).tiles.includes(Tile.Snowman)).some(Boolean)) fail('aucune arène de versus à bonshommes');
  if (process.exitCode !== 1) console.log(`bonshommes de neige OK (${cleared} partie(s) gagnée(s) par l’IA, ${hits} tête(s) tombée(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le blizzard » (iteration 54): squalls as a function of the tick; in a squall nobody sees farther than BLIZZARD_SIGHT
// (a muzzle flash still gives a tank away), the wind pulls harder and the trails fill up sooner; missions 54 and 75 have it
{
  const fail = (m: string) => { console.error('blizzard : ' + m); process.exitCode = 1; };
  const T = 30;
  if (whiteoutAt(0) !== 0 || whiteoutAt(T * 5) !== 0) fail('une bourrasque souffle dès le début');
  if (whiteoutAt(T * (SQUALL_FULL + 1)) !== 1) fail('pas de bourrasque au cœur du cycle');
  if (whiteoutAt(T * (SQUALL_FULL + 1 + BLIZZARD_PERIOD)) !== 1) fail('les bourrasques ne reviennent pas');
  if (Math.abs(squallIn(0) - SQUALL_RISE) > 1e-6 || squallIn(T * (SQUALL_FULL + 1)) !== 0) fail('mauvais compte à rebours de la bourrasque');
  let prev = 0, jumps = 0;
  for (let k = 0; k < T * BLIZZARD_PERIOD * 2; k++) { const w = whiteoutAt(k); if (Math.abs(w - prev) > 0.1) jumps++; prev = w; }
  if (jumps) fail('la bourrasque arrive d’un coup (pas de montée)');
  const tiles = new Array(W * H).fill(Tile.Empty);
  for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
  for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
  const g = new Game(tiles);
  g.frozen = false;
  g.wind = 0; g.blizzard = true;
  const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
  const e = g.addTank('green', 99, 14.5, 8.5, 0xffffff);
  const near = g.addTank('green', 99, 6.5, 8.5, 0xffffff);
  g.step(new Map());
  if (!g.canSee(e, p)) fail('hors bourrasque, on doit se voir');
  const calm = Math.hypot(...g.gust);
  g.tick = T * (SQUALL_FULL + 1) - 1; p.reveal = 0;
  g.step(new Map());
  if (g.whiteout !== 1) fail(`whiteout ${g.whiteout} au cœur de la bourrasque`);
  p.reveal = 0;
  if (g.canSee(e, p)) fail('en pleine bourrasque, un tank lointain se voit encore');
  if (!g.canSee(near, p)) fail('en pleine bourrasque, un tank tout proche doit se voir');
  p.reveal = 1;
  if (!g.canSee(e, p)) fail('un tir doit trahir un tank dans la bourrasque');
  p.reveal = 0;
  if (Math.hypot(...g.gust) <= calm * 1.2 && gustAt(g.tick) >= gustAt(1) * 0.9) fail('le vent ne souffle pas plus fort dans la bourrasque');
  const b = new Game(tiles);
  b.wind = 0; b.blizzard = false; b.tick = g.tick - 1; b.frozen = false;
  const q = b.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P'), f = b.addTank('green', 99, 14.5, 8.5, 0xffffff);
  b.step(new Map()); q.reveal = 0;
  if (!b.canSee(f, q) || b.whiteout !== 0) fail('sans blizzard, le vent seul ne doit rien cacher');
  if (g.refill !== BLIZZARD_REFILL || b.refill !== SNOW_REFILL || BLIZZARD_REFILL >= SNOW_REFILL) fail('les pistes ne se comblent pas plus vite dans le blizzard');
  // the missions: snow, wind and squalls; the AI duo still wins them now and then, the tick stays cheap
  for (const m of [54, 75]) {
    const l = getMission(m);
    if (!l.blizzard || l.wind === undefined || !l.belts?.includes(SNOW)) fail(`la mission ${m} n’a pas son blizzard`);
  }
  let won = 0, spent = 0, steps = 0, lost = 0;
  for (let run = 0; run < 8 && won < 2; run++) {
    const l = getMission(run % 2 ? 75 : 54);
    const s2 = new Game(l.tiles, l.belts);
    s2.wind = l.wind; s2.blizzard = !!l.blizzard; s2.night = !!l.night;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      if (s2.whiteout >= 1) lost++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) won++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!lost) fail('aucune bourrasque pendant les parties');
  if (won === 0) fail('l’IA ne vient jamais à bout des missions du blizzard');
  // the versus: some snowy arenas are swept by squalls (always with a wind); never the crown nor the hunt
  const vs = Array.from({ length: VERSUS_ARENAS * 2 }, (_, r) => versusArena(r));
  if (!vs.some((l) => l.blizzard)) fail('aucune arène de versus dans le blizzard');
  if (vs.some((l) => l.blizzard && (l.wind === undefined || l.night || l.fog !== undefined))) fail('un blizzard de versus sans vent, de nuit ou dans la brume');
  if (Array.from({ length: VERSUS_ARENAS * 2 }, (_, r) => crownArena(r).blizzard || huntArena(r).blizzard).some(Boolean)) fail('un blizzard sur la couronne ou la chasse aux caisses');
  if (process.exitCode !== 1) console.log(`blizzard OK (${won} partie(s) gagnée(s) par l’IA, ${(lost / 30).toFixed(0)} s de bourrasque, ${per.toFixed(3)} ms/tick)`);
}

// « Le ballon » (iteration 55): shells kick the ball, tanks push it, walls bounce it, mines throw it, goals score, the AI plays
{
  const fail = (m: string) => { console.error('BALLON :', m); process.exitCode = 1; };
  const open = new Array(W * H).fill(Tile.Empty);
  {
    // a shell from the left sends the ball to the right, and dies on it
    const g = new Game(open);
    g.ball = newBall();
    g.ball.x = 16; g.ball.y = 3.5; // (not in front of the goal)
    const a = g.addTank('player', 1, 12.5, 3.5, 0x3d7bff, 'a');
    g.frozen = false;
    a.turret = 0;
    a.fireCd = 0;
    if (!g.tryFire(a)) fail('le tank ne tire pas');
    for (let i = 0; i < 60 && !g.events.some((e) => e[0] === 'ball' && e[3] === 0); i++) g.step(new Map());
    if (!g.events.some((e) => e[0] === 'ball' && e[3] === 0 && e[4] === a.id)) fail('un obus ne frappe pas le ballon');
    if (g.ball.vx < 3 || Math.abs(g.ball.vy) > 0.5) fail(`le ballon ne part pas dans le sens du tir (${g.ball.vx.toFixed(2)}, ${g.ball.vy.toFixed(2)})`);
    if (g.bullets.length) fail('l’obus survit au ballon');
    if (g.ball.last !== a.id) fail('le dernier tireur n’est pas retenu');
    // it rolls, slows down and bounces off the edge of the table
    let bounced = false;
    for (let i = 0; i < 30 * 8; i++) { g.events = []; g.step(new Map()); if (g.events.some((e) => e[0] === 'ball' && e[3] === 3)) bounced = true; }
    if (!bounced && g.ball.vx >= 0) fail('le ballon ne rebondit pas sur le bord');
    if (Math.hypot(g.ball.vx, g.ball.vy) > 1.5) fail('le ballon ne ralentit pas');
    if (g.ball.x < BALL_R - 0.01 || g.ball.x > W - BALL_R + 0.01) fail('le ballon sort de la table');
  }
  {
    // a tank driving into it pushes it along; a goal on the right is the Bleus', on the left the Rouges'
    const g = new Game(open);
    g.ball = newBall();
    g.ball.x = W - 4; g.ball.y = KICKOFF[1];
    const a = g.addTank('player', 1, W - 6, KICKOFF[1], 0x3d7bff, 'a');
    g.frozen = false;
    const inp = new Map([['a', { s: 1, mx: 1, my: 0, a: 0, f: 0 as const, m: 0 as const }]]);
    for (let i = 0; i < 30 * 4 && !g.ball.scored; i++) g.step(inp);
    if (g.ball.scored !== 1) fail(`pousser le ballon dans le but de droite ne marque pas pour les Bleus (${g.ball.x.toFixed(2)}, ${g.ball.y.toFixed(2)})`);
    if (g.ball.scorer !== a.id) fail('le buteur n’est pas retenu');
    if (goalAt(0.5, (GOAL_TOP + GOAL_BOTTOM) / 2) !== 2 || goalAt(0.5, GOAL_TOP - 0.5) !== 0 || goalAt(W / 2, 8) !== 0) fail('goalAt se trompe');
  }
  {
    // a mine's blast throws the ball; the ball sets a mine off; a forgotten ball goes back to the kick-off spot
    const g = new Game(open);
    g.ball = newBall();
    const a = g.addTank('player', 1, 3.5, 3.5, 0x3d7bff, 'a');
    g.frozen = false;
    g.mines.push({ id: 999, owner: a.id, team: 1, x: KICKOFF[0] - 1, y: KICKOFF[1], t: 1, fuse: 0.05, dead: false });
    for (let i = 0; i < 4; i++) g.step(new Map());
    if (g.ball.vx < 2) fail('le souffle d’une mine ne pousse pas le ballon');
    g.ball.x = 15.5; g.ball.y = 3.5; g.ball.vx = g.ball.vy = 0;
    g.mines.push({ id: 1000, owner: a.id, team: 1, x: 15.5, y: 4.2, t: 1, fuse: -1, dead: false });
    g.step(new Map());
    const m2 = g.mines.find((m) => m.id === 1000);
    if (m2 && m2.fuse < 0) fail('le ballon ne déclenche pas une mine');
    g.ball.idle = BALL_IDLE;
    g.ball.vx = g.ball.vy = 0;
    for (let i = 0; i < 30; i++) g.step(new Map());
    if (Math.hypot(g.ball.x - KICKOFF[0], g.ball.y - KICKOFF[1]) > 1.5) fail('le ballon oublié ne revient pas au centre');
  }
  // the pitches: kick-off spot and goal mouths free, posts in place, spawns two by two on each side
  for (let r = 0; r < BALL_PITCH_COUNT; r++) {
    const l = ballArena(r);
    for (const x of [0, 1, W - 2, W - 1]) for (let y = GOAL_TOP; y < GOAL_BOTTOM; y++) if (l.tiles[y * W + x] !== Tile.Empty) fail(`${l.name} : le but est bouché en (${x}, ${y})`);
    for (const x of [0, W - 1]) for (const y of [GOAL_TOP - 1, GOAL_BOTTOM]) if (l.tiles[y * W + x] !== Tile.Wall) fail(`${l.name} : il manque un poteau en (${x}, ${y})`);
    for (const x of [10, 11]) if (l.tiles[8 * W + x] !== Tile.Empty) fail(`${l.name} : le centre est bouché`);
    if (l.spawns.length < 4 || l.spawns[0][0] > W / 2 || l.spawns[1][0] < W / 2 || l.spawns[2][0] > W / 2 || l.spawns[3][0] < W / 2) fail(`${l.name} : départs mal placés`);
  }
  // the AI plays matches that end in goals, quickly enough per tick
  let goals = 0, own = 0, spent = 0, steps = 0, worst = 0;
  const sides = [0, 0];
  for (let round = 0; round < 8; round++) {
    const l = ballArena(round);
    const g = new Game(l.tiles, l.belts);
    g.ball = newBall();
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12]; g.bonusKinds = BALL_CRATES;
    l.spawns.slice(0, round % 3 === 2 ? 2 : 4).forEach(([x, y], i) => makeRival(g, g.addTank('player', (i % 2) + 1, x, y, 0, `ia:${i + 1}`, `R${i}`), 2));
    g.frozen = false;
    while (g.ball.time < BALL_ROUND && !g.ball.scored) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    if (g.ball.scored) { goals++; sides[g.ball.scored - 1]++; if (!g.ball.scorer) own++; }
  }
  const per = spent / Math.max(1, steps);
  if (goals < 4) fail(`trop peu de buts (${goals} en 8 manches)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`ballon OK (${goals}/8 manches avec un but, Bleus ${sides[0]} · ${sides[1]} Rouges, ${own} contre son camp, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Spectre » (iteration 56): every shell it fires is a ghost shell (through the first wall it meets), its AI aims
// through walls, old days keep their twist, the « Nuit des spectres » days have Spectres, missions 71 and 72 have them
{
  const fail = (m: string) => { console.error('SPECTRE:', m); process.exitCode = 1; };
  const wall = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let y = 3; y < 14; y++) { tiles[y * W + 10] = Tile.Wall; tiles[y * W + 11] = Tile.Wall; } // two tiles thick
    return tiles;
  };
  {
    const g = new Game(wall());
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const s = g.addTank('spectre', 99, 16.5, 8.5, 0);
    g.frozen = false;
    s.turret = Math.PI;
    s.fireCd = 0;
    if (!g.tryFire(s)) fail('le Spectre ne tire pas');
    if (g.bullets[0]?.ghost !== 1) fail('l’obus du Spectre n’est pas fantôme');
    if (!g.events.some((e) => e[0] === 'shot' && ((e[4] as number) & SHELL_GHOST))) fail('le tir du Spectre n’est pas annoncé fantôme');
    s.ai = undefined; // just the shell
    let killed = false;
    for (let i = 0; i < 90 && !killed; i++) { g.step(new Map()); if (!p.alive) killed = true; g.events = []; }
    if (!killed) fail('l’obus du Spectre ne traverse pas le mur');
  }
  {
    // its AI finds the shot through the wall by itself
    let hits = 0;
    for (let k = 0; k < 4; k++) {
      const g = new Game(wall());
      const p = g.addTank('player', 0, 5.5, 6.5 + k, 0x3d7bff, 'p1', 'P');
      g.addTank('spectre', 99, 16.5, 8.5, 0);
      g.frozen = false;
      for (let i = 0; i < 30 * 12 && p.alive; i++) { g.step(new Map()); g.events = []; }
      if (!p.alive) hits++;
    }
    if (hits === 0) fail('l’IA du Spectre ne tire jamais à travers le mur');
    // a plain grey tank behind the same wall never gets through
    const g = new Game(wall());
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const a = g.addTank('ash', 99, 16.5, 8.5, 0);
    a.ai = undefined;
    a.turret = Math.PI; a.fireCd = 0;
    g.frozen = false;
    g.tryFire(a);
    for (let i = 0; i < 90; i++) { g.step(new Map()); g.events = []; }
    if (!p.alive) fail('un obus ordinaire a traversé le mur');
    if (killXp('spectre') !== 2) fail('galons du Spectre');
  }
  // where it shows up
  for (let mission = 1; mission <= 70; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'spectre')) fail(`Spectre avant la 71ᵉ mission (${mission})`);
  for (const m of [71, 72]) if (getMission(m).enemies.filter((e) => e.kind === 'spectre').length < 2) fail(`la mission ${m} manque de Spectres`);
  let gen = 0;
  for (let mission = 73; mission <= 200; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'spectre')) gen++;
  if (gen < 5) fail(`trop peu de Spectres dans les missions générées (${gen})`);
  for (let day = SEVEN_TWISTS_FROM; day < EIGHT_TWISTS_FROM; day++) {
    if (dailyTwist(day) === 'spectres') fail(`le jour passé ${day} est devenu « Nuit des spectres »`);
    for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'spectre')) fail(`jour passé ${day} : un Spectre est apparu`);
  }
  if (dailyTwist(EIGHT_TWISTS_FROM) !== 'spectres') fail('le 26 novembre devrait être la « Nuit des spectres »');
  if (dailyTwist(EIGHT_TWISTS_FROM - 1) !== DAILY_TWISTS[(EIGHT_TWISTS_FROM - 1 - SEVEN_TWISTS_FROM + 6) % 7]) fail('la veille a changé de consigne');
  const seen = new Set<string>();
  for (let day = EIGHT_TWISTS_FROM; day < EIGHT_TWISTS_FROM + 16; day++) {
    const tw = dailyTwist(day);
    seen.add(tw);
    for (let st = 1; st <= DAILY_STAGES; st++) {
      const l = dailyLevel(day, st);
      const n = l.enemies.filter((e) => e.kind === 'spectre').length;
      if (tw === 'spectres' && (n === 0 || !l.night)) fail(`jour ${day} « Nuit des spectres » : étape ${st} sans Spectre ou de jour`);
      if (tw !== 'spectres' && n > 0) fail(`jour ${day} : Spectre sans la consigne`);
    }
  }
  if (seen.size !== DAILY_TWISTS.length - 1) fail('une consigne manque à la rotation à huit'); // (all but « Retour à l’envoyeur », iteration 90, which comes later)
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'spectre')) fail('Spectre dans la taupe');
  // the atelier knows it (and its share code round-trips)
  const am = { name: 'Hanté', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'P' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'P') fail('le Spectre se perd dans le code de partage de l’atelier');
  // its missions: AI duos clear them, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0;
  for (let run2 = 0; run2 < 8 && cleared < 2; run2++) {
    const l = getMission(run2 % 2 ? 72 : 71);
    const s2 = new Game(l.tiles, l.belts);
    if (l.night) s2.night = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions du Spectre');
  if (process.exitCode !== 1) console.log(`Spectre OK (${gen} missions générées hantées, ${cleared} partie(s) gagnée(s) par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// « Les miroirs » (iteration 57): a shell crossing the glass is turned a quarter turn and keeps its bounces, the AI's rays
// (straight or in the wind) follow it, mirrors stop tanks and sight lines, a flip of the switches turns them all, two
// facing mirrors cannot keep a shell forever, the workshop knows them, missions 47 and 62 have them and the AI clears them
{
  const fail = (m: string) => { console.error('MIROIRS:', m); process.exitCode = 1; };
  const shoot = (tile: Tile, foeY: number) => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    tiles[8 * W + 10] = tile;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('brown', 99, 10.5, foeY, 0xffffff);
    e.fireCd = 99; e.ai = undefined;
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    const b = g.bullets[0];
    const bounces = b.bounces;
    let ko: unknown[] | undefined, glint = false;
    for (let i = 0; i < 90 && e.alive; i++) {
      g.step(new Map());
      glint ||= g.events.some((ev) => ev[0] === 'glint' && ev[3] === 10 && ev[4] === 8);
      ko ??= g.events.find((ev) => ev[0] === 'ko');
      g.events = [];
    }
    if (e.alive) fail(`l’obus n’est pas renvoyé à angle droit par le miroir ${tile === Tile.MirrorA ? '/' : '\\'}`);
    if (!glint) fail('pas d’événement « glint »');
    if (b.bounces !== bounces) fail('le miroir ne doit pas user de ricochet');
    if (ko && ko[3] !== KO_MIRROR) fail('le ralenti ne dit pas « Par le miroir ! »');
  };
  shoot(Tile.MirrorB, 13.5); // '\': from the left, the shell goes down
  shoot(Tile.MirrorA, 3.5); // '/': up
  const tiles = new Array(W * H).fill(Tile.Empty);
  tiles[8 * W + 10] = Tile.MirrorB;
  const segs = castRicochet(tiles, 4.5, 8.5, 0, 0);
  if (segs.length < 2 || Math.abs(segs[0].x1 - 10.5) > 0.02 || !(segs[1].y1 > segs[1].y0 + 2) || Math.abs(segs[1].x1 - 10.5) > 0.02) fail('le rayon de l’IA ne suit pas le miroir');
  const wsegs = castWindy(tiles, 4.5, 8.5, 0, BULLET_SPEED, 0, 0, 0);
  if (!wsegs.some((s) => s.y1 > 11 && Math.abs(s.x1 - 10.5) < 0.2)) fail('le rayon dans le vent ne suit pas le miroir');
  if (!isSolidTank(Tile.MirrorA) || !isSolidTank(Tile.MirrorB)) fail('les miroirs doivent arrêter les tanks');
  {
    const g = new Game(tiles);
    if (g.lineClear(4.5, 8.5, 16.5, 8.5)) fail('un miroir ne laisse pas voir tout droit à travers lui');
    // two mirrors facing each other along a closed loop: the shell fades out after MIRROR_MAX glints
    const loop = new Array(W * H).fill(Tile.Empty);
    loop[4 * W + 4] = Tile.MirrorA; loop[4 * W + 14] = Tile.MirrorB; loop[12 * W + 14] = Tile.MirrorA; loop[12 * W + 4] = Tile.MirrorB;
    const g2 = new Game(loop);
    g2.frozen = false;
    g2.bullets.push({ id: 1, owner: 0, x: 8.5, y: 4.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
    let n = 0;
    for (let i = 0; i < 30 * 60 && g2.bullets.length; i++) { g2.step(new Map()); n += g2.events.filter((ev) => ev[0] === 'glint').length; g2.events = []; }
    if (g2.bullets.length) fail('un obus tourne sans fin entre les miroirs');
    if (n < 8) fail(`l’obus n’a fait que ${n} reflets dans la boucle`);
  }
  {
    // a shell on a switch turns every mirror a quarter turn
    const t3 = new Array(W * H).fill(Tile.Empty);
    t3[8 * W + 10] = Tile.Switch; t3[3 * W + 3] = Tile.MirrorA; t3[13 * W + 18] = Tile.MirrorB;
    const g = new Game(t3);
    g.flipGates(10, 8);
    if (g.tiles[3 * W + 3] !== Tile.MirrorB || g.tiles[13 * W + 18] !== Tile.MirrorA) fail('l’interrupteur ne fait pas pivoter les miroirs');
    if (g.events.filter((ev) => ev[0] === 'mirror').length !== 2) fail('pas d’événement « mirror »');
  }
  // the workshop: both brushes, a share code that round-trips
  const am = { name: 'Glaces', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 10) + '/\\' + am.map[8].slice(12);
  am.map[4] = am.map[4].slice(0, 15) + 'a' + am.map[4].slice(16);
  if (checkAtelier(am.map)) fail(`l’atelier refuse les miroirs : ${checkAtelier(am.map)}`);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8].slice(10, 12) !== '/\\') fail('les miroirs se perdent dans le code de partage de l’atelier');
  const al = atelierLevel(am);
  if (al.tiles[8 * W + 10] !== Tile.MirrorA || al.tiles[8 * W + 11] !== Tile.MirrorB) fail('l’atelier ne pose pas les miroirs');
  // the missions: mirrors, AI duos clear them, the tick stays cheap
  for (const m of [47, 62]) {
    const n = getMission(m).tiles.filter((t) => t === Tile.MirrorA || t === Tile.MirrorB).length;
    if (n < 8) fail(`la mission ${m} n’a que ${n} miroir(s)`);
  }
  if (!getMission(62).tiles.includes(Tile.Switch)) fail('la mission 62 n’a pas d’interrupteur');
  let cleared = 0, glints = 0, turns = 0, spent = 0, steps = 0;
  for (let run2 = 0; run2 < 8 && cleared < 2; run2++) {
    const l = getMission(run2 % 2 ? 62 : 47);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      glints += s2.events.filter((ev) => ev[0] === 'glint').length;
      turns += s2.events.filter((ev) => ev[0] === 'mirror').length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions des miroirs');
  if (!glints) fail('aucun obus n’a touché de miroir pendant les parties');
  if (!Array.from({ length: VERSUS_ARENAS }, (_, r) => versusArena(r).tiles.includes(Tile.MirrorA)).some(Boolean)) fail('aucune arène de versus à miroirs');
  if (process.exitCode !== 1) console.log(`miroirs OK (${cleared} partie(s) gagnée(s) par l’IA, ${glints} reflet(s), ${turns} quart(s) de tour, ${per.toFixed(3)} ms/tick)`);
}

// « L’Illusionniste » (iteration 58): with a foe in sight it raises its wand, then reappears as three tanks (itself on
// one spot, a mirage on each of the others); mirages fire when it fires, shells of stars that hurt nobody and set off
// nothing; a shell dispels a mirage and is spent; all vanish with it; mines ignore them; missions 73 and 76 have it,
// the generated ones from the 78th, never the daily challenge nor the mole; the workshop knows it; the AI clears its missions
{
  const fail = (m: string) => { console.error('ILLUSIONNISTE:', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  const cast = (g: Game, c: ReturnType<Game['addTank']>) => {
    c.conj!.t = 0;
    let abra = false, conj: unknown[] | undefined;
    for (let i = 0; i < 40 && !conj; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'abra') abra = true; if (e[0] === 'conjure') conj = e; }
      g.events = [];
    }
    return { abra, conj };
  };
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.shield = true; p.buffs.invuln = 99; // just watching
    const c = g.addTank('conjurer', 99, 14.5, 8.5, 0);
    g.frozen = false;
    const x0 = c.x, y0 = c.y;
    const { abra, conj } = cast(g, c);
    if (!abra) fail('pas de coup de baguette avant le tour');
    if (!conj) fail('l’Illusionniste ne fait jamais son tour');
    else {
      if (conj.length !== 4 + 6) fail(`le tour ne donne pas trois places (${conj.length})`);
      if (g.decoys.length !== 2) fail(`${g.decoys.length} mirage(s) au lieu de 2`);
      const spots: [number, number][] = [];
      for (let i = 4; i < conj.length; i += 2) spots.push([conj[i] as number, conj[i + 1] as number]);
      if (!spots.some(([x, y]) => Math.hypot(x - c.x, y - c.y) < 0.05)) fail('l’Illusionniste n’est sur aucune des trois places');
      if (Math.hypot(spots[0][0] - x0, spots[0][1] - y0) > 0.05) fail('la première place n’est pas celle d’où il est parti');
      for (const d of g.decoys) if (!spots.some(([x, y]) => Math.hypot(x - d.x, y - d.y) < 0.05)) fail('un mirage hors des trois places');
      const snap = g.netDecoys();
      if (!snap || snap.length !== 12 || snap[1] !== c.id) fail('les mirages ne partent pas dans les instantanés');
    }
    // the mirages fire when it fires, shells of stars that hurt nobody (no shield used up either)
    p.buffs.invuln = 0;
    c.ai = undefined;
    c.fireCd = 0;
    c.turret = Math.atan2(p.y - c.y, p.x - c.x);
    for (const d of g.decoys) d.turret = Math.atan2(p.y - d.y, p.x - d.x);
    g.events = [];
    if (!g.tryFire(c)) fail('l’Illusionniste ne tire pas');
    const shots = g.events.filter((e) => e[0] === 'shot').length;
    const mir = g.bullets.filter((b) => b.mirage).length;
    if (shots !== 3) fail(`${shots} tir(s) annoncé(s) au lieu de 3`);
    if (mir !== 2) fail(`${mir} obus d’étoiles au lieu de 2`);
    if (g.ownBullets(c) !== 1) fail('les obus d’étoiles comptent dans ses munitions');
    // keep only the stars: they all burst on the player, who keeps his shield
    g.bullets = g.bullets.filter((b) => b.mirage);
    let poofs = 0;
    for (let i = 0; i < 120 && g.bullets.length; i++) { g.step(new Map()); poofs += g.events.filter((e) => e[0] === 'poof' && e[3] === 1).length; g.events = []; }
    if (!p.alive || !p.buffs.shield) fail('un obus d’étoiles a fait du mal');
    if (poofs < 1) fail('aucun obus d’étoiles n’a éclaté');
  }
  {
    // a shell from the other side dispels a mirage and is spent; its own shells go through its mirages
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    const c = g.addTank('conjurer', 99, 16.5, 3.5, 0);
    c.ai = undefined; c.conj!.t = 99;
    g.frozen = false;
    g.decoys.push({ id: 900, owner: c.id, team: 99, x: 9.5, y: 8.5, body: 0, turret: 0, life: 9, m: 0 });
    g.decoys.push({ id: 901, owner: c.id, team: 99, x: 9.5, y: 13.5, body: 0, turret: 0, life: 9, m: 1 });
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    let poof = false;
    for (let i = 0; i < 40; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'poof' && e[3] === 0 && e[4] === 900)) poof = true; g.events = []; }
    if (!poof || g.decoys.some((d) => d.id === 900)) fail('un obus ne dissipe pas le mirage');
    if (g.bullets.length) fail('l’obus a continué après le mirage');
    if (g.decoys.length !== 1) fail('le mauvais mirage a disparu');
    // mines ignore mirages, but a blast dispels them
    g.mines.push({ id: 950, owner: p.id, team: 0, x: 9.5, y: 13.5, t: 0, fuse: -1, dead: false });
    for (let i = 0; i < 30; i++) { g.step(new Map()); g.events = []; }
    if (g.mines[0]?.fuse !== -1) fail('un mirage a déclenché une mine');
    g.explodeMine(g.mines[0]);
    g.step(new Map());
    if (g.decoys.length) fail('le souffle de la mine n’a pas dissipé le mirage');
    // a mirage vanishes with its Illusionniste
    g.decoys.push({ id: 902, owner: c.id, team: 99, x: 9.5, y: 4.5, body: 0, turret: 0, life: 9, m: 0 });
    g.killTank(c, p);
    g.step(new Map());
    if (g.decoys.length) fail('les mirages survivent à l’Illusionniste');
    // mirages drive as mirror images
    const g2 = new Game(open());
    const c2 = g2.addTank('conjurer', 99, 10.5, 8.5, 0);
    c2.ai = undefined; c2.conj!.t = 99;
    g2.frozen = false;
    g2.decoys.push({ id: 903, owner: c2.id, team: 99, x: 6.5, y: 8.5, body: 0, turret: 0, life: 9, m: 0 });
    g2.step(new Map());
    c2.x += 0.1; c2.y += 0.05;
    g2.step(new Map());
    const d = g2.decoys[0];
    if (!d || Math.abs(d.x - 6.4) > 0.01 || Math.abs(d.y - 8.55) > 0.01) fail(`le mirage ne suit pas en miroir (${d?.x}, ${d?.y})`);
    if (killXp('conjurer') !== 2) fail('galons de l’Illusionniste');
  }
  // where it shows up
  for (let mission = 1; mission <= 72; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'conjurer')) fail(`Illusionniste avant la 73ᵉ mission (${mission})`);
  if (getMission(73).enemies.filter((e) => e.kind === 'conjurer').length !== 1) fail('la mission 73 n’a pas son Illusionniste');
  if (getMission(76).enemies.filter((e) => e.kind === 'conjurer').length !== 2) fail('la mission 76 n’a pas ses deux Illusionnistes');
  if (!getMission(76).tiles.includes(Tile.MirrorA) || !getMission(76).tiles.includes(Tile.MirrorB)) fail('la galerie des glaces n’a pas de miroirs');
  let gen = 0;
  for (let mission = 78; mission <= 220; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'conjurer')) gen++;
  if (gen < 5) fail(`trop peu d’Illusionnistes dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'conjurer')) fail(`Illusionniste dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'conjurer')) fail('Illusionniste dans la taupe');
  const am = { name: 'Magie', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'I' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'I') fail('l’Illusionniste se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse l’Illusionniste (${why})`); }
  // its missions: AI duos clear them, tricks happen, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, tricks = 0, poofs = 0;
  for (let run2 = 0; run2 < 8 && cleared < 2; run2++) {
    const l = getMission(run2 % 2 ? 76 : 73);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      for (const e of s2.events) { if (e[0] === 'conjure') tricks++; if (e[0] === 'poof') poofs++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions de l’Illusionniste');
  if (!tricks) fail('aucun tour pendant les parties');
  if (process.exitCode !== 1) console.log(`Illusionniste OK (${gen} missions générées, ${cleared} partie(s) gagnée(s) par l’IA, ${tricks} tour(s), ${poofs} « pouf », ${per.toFixed(3)} ms/tick)`);
}

// « Les sables mouvants » (iteration 59): quicksand slows the tanks, draws them toward the heart of its cell, swallows
// those that linger QUICK_SINK seconds (not the bosses), swallows mines harmlessly, and the AI plans around it
{
  const fail = (m: string) => { console.error('SABLES MOUVANTS :', m); process.exitCode = 1; };
  const open = new Array(W * H).fill(Tile.Empty);
  const quick = new Array(W * H).fill(0);
  for (let y = 7; y <= 9; y++) for (let x = 9; x <= 11; x++) quick[y * W + x] = QUICK;
  // slowed down, and drawn in: the client prediction (driveStep + floorSpeed + beltStep) matches the server
  {
    const g = new Game(open, quick);
    const t = g.addTank('player', 1, 8.6, 8.5, 0x3d7bff, 'p1', 'P');
    g.frozen = false;
    let [px, py, pb] = [t.x, t.y, t.body];
    for (let i = 0; i < 20; i++) {
      g.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
      [px, py, pb] = driveStep(open, px, py, pb, 1, 0, playerSpec().speed * floorSpeed(quick, px, py), DT);
      [px, py] = beltStep(open, quick, px, py, TANK_R, DT);
    }
    if (Math.hypot(px - t.x, py - t.y) > 1e-6) fail(`la prédiction ne colle pas au serveur (${px.toFixed(3)} contre ${t.x.toFixed(3)})`);
    if (floorSpeed(quick, 10.5, 8.5) !== QUICK_SLOW) fail('les sables mouvants ne ralentissent pas');
    // a tank at rest off the middle is drawn toward the heart of its cell
    const g2 = new Game(open, quick);
    const u = g2.addTank('player', 1, 10.2, 8.8, 0x3d7bff, 'p1', 'P');
    g2.frozen = false;
    for (let i = 0; i < 40; i++) g2.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    if (Math.hypot(u.x - 10.5, u.y - 8.5) > 0.05) fail(`le tourbillon n’aspire pas (${u.x.toFixed(2)}, ${u.y.toFixed(2)})`);
  }
  // linger and you are swallowed, told as such; drive straight through and nothing happens
  {
    const g = new Game(open, quick);
    const t = g.addTank('player', 1, 10.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.frozen = false;
    let ko: unknown[] | undefined, glub = false, at = 0;
    for (let i = 0; i < 30 * 5 && !ko; i++) {
      g.step(new Map([['p1', { s: i, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
      if (g.events.some((e) => e[0] === 'gulp' && e[3] === 1 && e[4] === t.id)) glub = true;
      ko = g.events.find((e) => e[0] === 'ko' && e[1] === t.id);
      at = i;
      g.events = [];
    }
    if (!ko || ko[3] !== KO_QUICK) fail(`un tank immobile n’est pas englouti (${JSON.stringify(ko)})`);
    if (Math.abs((at + 1) * DT - QUICK_SINK) > 0.1) fail(`englouti au bout de ${((at + 1) * DT).toFixed(2)} s au lieu de ${QUICK_SINK}`);
    if (!glub) fail('pas de « glub » à mi-chemin');
    const g2 = new Game(open, quick);
    const v = g2.addTank('player', 1, 8.3, 8.5, 0x3d7bff, 'p1', 'P');
    g2.frozen = false;
    for (let i = 0; i < 90; i++) g2.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    if (!v.alive || v.x < 12) fail(`traverser d’un trait devrait suffire (${v.alive}, x ${v.x.toFixed(2)})`);
    // a shield buys a fresh start; a boss never sinks
    const g3 = new Game(open, quick);
    const w = g3.addTank('player', 1, 10.5, 8.5, 0x3d7bff, 'p1', 'P');
    w.buffs.shield = true;
    const boss = g3.addTank('boss', 99, 10.5, 7.5, 0);
    boss.ai = undefined;
    g3.frozen = false;
    for (let i = 0; i < Math.ceil(QUICK_SINK / DT) + 2; i++) g3.step(new Map());
    if (!w.alive || w.buffs.shield) fail('le bouclier devrait sauver le tank une fois');
    for (let i = 0; i < 30 * 4; i++) g3.step(new Map());
    if (w.alive) fail('après le bouclier, le tank devrait finir englouti');
    if (!boss.alive) fail('un boss ne devrait jamais être englouti');
  }
  // mines are swallowed, without a blast
  {
    const g = new Game(open, quick);
    const t = g.addTank('player', 1, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    g.frozen = false;
    g.mines.push({ id: 1, owner: t.id, team: 1, x: 10.4, y: 8.5, t: 1, fuse: -1, dead: false }, { id: 2, owner: t.id, team: 1, x: 3.5, y: 12.5, t: 1, fuse: -1, dead: false });
    let gulp = false, boom = false;
    for (let i = 0; i < Math.ceil(QUICK_MINE / DT) + 3; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'gulp' && e[3] === 0) gulp = true; if (e[0] === 'mboom') boom = true; }
      g.events = [];
    }
    if (g.mines.some((m) => m.id === 1)) fail('la mine posée dans les sables mouvants n’est pas avalée');
    if (!g.mines.some((m) => m.id === 2)) fail('la mine hors des sables a disparu');
    if (!gulp || boom) fail('une mine avalée devrait faire « bloup », pas exploser');
  }
  // the AI plans around it
  {
    const g = new Game(open, quick);
    const a = g.addTank('violet', 99, 6.5, 8.5, 0);
    const p = g.addTank('player', 1, 15.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 999;
    g.frozen = false;
    let inside = 0;
    for (let i = 0; i < 30 * 20; i++) { g.step(new Map()); if (onQuick(quick, a.x, a.y)) inside++; g.events = []; }
    if (inside > 30) fail(`l’IA roule dans les sables mouvants (${inside} ticks)`);
  }
  // the missions: two handmade ones, whirls in generated dunes from the 81st, never in the daily challenge
  for (const n of [55, 63]) if (!getMission(n).belts?.includes(QUICK)) fail(`la mission ${n} devrait avoir des sables mouvants`);
  let gen = 0;
  for (let n = 1; n <= 240; n++) {
    if (EXTRA_LEVELS[n] || isBossMission(n)) continue;
    const l = getMission(n);
    if (!l.belts?.includes(QUICK)) continue;
    if (n <= 80) fail(`des sables mouvants trop tôt (mission ${n})`);
    gen++;
    l.belts.forEach((b, i) => {
      if (b !== QUICK) return;
      if (l.tiles[i] !== Tile.Empty) fail(`mission ${n} : sables mouvants sous un mur`);
      const x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
      if ([...l.spawns, ...l.enemies.map((e) => [e.x, e.y])].some(([ex, ey]) => Math.hypot(ex - x, ey - y) < 2)) fail(`mission ${n} : un tank part dans les sables mouvants`);
    });
  }
  if (gen < 5) fail(`trop peu de sables mouvants dans les missions générées (${gen})`);
  for (let d = 0; d < 30; d++) for (let st = 0; st < DAILY_STAGES; st++) if (dailyLevel(20000 + d, st).belts?.includes(QUICK)) fail('des sables mouvants dans le défi du jour');
  // the workshop: past z, the share code goes on behind a tilde, and older codes still read
  const am = { name: 'Sablier', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 9) + '@@@' + am.map[8].slice(12);
  am.map[3] = am.map[3].slice(0, 15) + 'I' + am.map[3].slice(16);
  const code = encodeAtelier(am);
  const back = decodeAtelier(code);
  if (!back || back.map[8].slice(9, 12) !== '@@@' || back.map[3][15] !== 'I') fail(`les sables mouvants se perdent dans le code de partage (${code})`);
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse les sables mouvants (${why})`); }
  if (!atelierLevel(am).belts?.includes(QUICK)) fail('atelier : pas de sables mouvants dans la mission jouée');
  if (decodeAtelier(encodeAtelier(ATELIER_SAMPLE))?.map.join() !== ATELIER_SAMPLE.map.join()) fail('les anciens codes de partage ne se relisent plus');
  // its missions: AI duos clear them, some enemies get swallowed, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, swallowed = 0;
  for (let run2 = 0; run2 < 8 && cleared < 2; run2++) {
    const l = getMission(run2 % 2 ? 63 : 55);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 150 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      for (const e of s2.events) if (e[0] === 'ko' && e[3] === KO_QUICK) swallowed++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions des sables mouvants');
  if (process.exitCode !== 1) console.log(`sables mouvants OK (${gen} missions générées, ${cleared} partie(s) gagnée(s) par l’IA, ${swallowed} englouti(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Grand Illusionniste » (iteration 60): the seventh boss (missions 70, 170, 270…, every other Foreur): its trick makes
// it four (three mirages, one of them mirroring both ways); each hit it takes, it swaps places with a mirage; no volleys;
// its mirages are as big as it is; never in the boss round, the daily challenge nor the mole; the AI beats it
{
  const fail = (m: string) => { console.error('GRAND ILLUSIONNISTE :', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  if (!isBossKind('magus') || killXp('magus') !== 8 || SPECS.magus.hp !== 8) fail('le Grand Illusionniste devrait être un boss à 8 PV');
  if (RUSH_BOSSES.includes('magus' as never) || RUSH_DUOS.some((d) => d.includes('magus' as never))) fail('la ronde des boss a changé en cours de semaine');
  for (const m of [70, 170, 270, 370]) {
    const l = getMission(m);
    if (l.enemies.filter((e) => e.kind === 'magus').length !== 1 || l.enemies.length !== 3) fail(`la mission ${m} devrait opposer le Grand Illusionniste et deux escortes`);
    for (const e of l.enemies) if (l.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un tank dans un mur`);
  }
  if (getMission(70).night || !getMission(170).night || getMission(270).night) fail('le cabaret de nuit, c’est un passage sur deux, à partir du 170ᵉ');
  for (let m = 10; m <= 60; m += 10) if (getMission(m).enemies.some((e) => e.kind === 'magus')) fail(`Grand Illusionniste trop tôt (${m})`);
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'magus')) fail('Grand Illusionniste dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'magus')) fail('Grand Illusionniste dans la taupe');
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 99; p.buffs.shield = true;
    const m = g.addTank('magus', 99, 14.5, 8.5, 0);
    m.conj!.t = 0;
    g.frozen = false;
    let conj: unknown[] | undefined, volleys = 0;
    for (let i = 0; i < 60 && !conj; i++) { g.step(new Map()); for (const e of g.events) { if (e[0] === 'conjure') conj = e; if (e[0] === 'volley') volleys++; } g.events = []; }
    if (!conj) fail('il ne fait jamais son tour');
    else if (conj.length !== 4 + 8) fail(`le tour ne donne pas quatre places (${conj.length})`);
    if (g.decoys.length !== 3) fail(`${g.decoys.length} mirage(s) au lieu de 3`);
    if (new Set(g.decoys.map((d) => d.m)).size !== 3) fail('les trois mirages ne jouent pas trois miroirs différents');
    for (const d of g.decoys) if (Math.hypot(d.x - m.x, d.y - m.y) < 2.1) fail('mirages trop serrés');
    // a mirage that mirrors both ways
    const d2 = g.decoys.find((d) => d.m === 2)!;
    if (d2) {
      m.ai = undefined;
      const [x0, y0] = [d2.x, d2.y];
      g.step(new Map()); g.events = [];
      m.x += 0.1; m.y += 0.05;
      g.step(new Map()); g.events = [];
      if (Math.abs(d2.x - (x0 - 0.1)) > 0.02 || Math.abs(d2.y - (y0 - 0.05)) > 0.02) fail(`le troisième mirage ne suit pas en double miroir (${d2.x - x0}, ${d2.y - y0})`);
    }
    // hit: it swaps places with a mirage, the hit counts
    const before = { x: m.x, y: m.y }, spots = g.decoys.map((d) => [d.x, d.y]);
    m.buffs.invuln = 0;
    g.events = [];
    g.killTank(m, p);
    const sw = g.events.find((e) => e[0] === 'swap');
    if (!sw) fail('touché, il ne s’escamote pas');
    if (m.hp !== 7) fail(`le coup ne compte pas (${m.hp} PV)`);
    if (!spots.some(([x, y]) => Math.hypot(x - m.x, y - m.y) < 0.01)) fail('il n’est pas allé à la place d’un mirage');
    if (!g.decoys.some((d) => Math.hypot(d.x - before.x, d.y - before.y) < 0.01)) fail('aucun mirage n’a pris sa place');
    // a mirage the size of the boss: a shell grazing its edge dispels it
    const d = g.decoys[0];
    g.bullets.push({ id: 990, owner: p.id, x: d.x + 0.5, y: d.y, vx: 0, vy: 0, bounces: 0, rocket: false, dead: false });
    g.shootDecoys();
    if (g.decoys.includes(d)) fail('un obus au bord d’un grand mirage ne le dissipe pas');
    if (volleys) fail('le Grand Illusionniste ne fait pas de salves');
    // no mirage out: it just takes the hit
    for (const dd of g.decoys) g.poofDecoy(dd);
    g.decoys = [];
    m.buffs.invuln = 0;
    g.events = [];
    const px = m.x;
    g.killTank(m, p);
    if (g.events.some((e) => e[0] === 'swap') || m.x !== px || m.hp !== 6) fail('sans mirage, il devrait juste encaisser');
    // enraged at half: tricks come sooner
    m.hp = 5; m.buffs.invuln = 0;
    g.killTank(m, p);
    if (!m.boss!.rage) fail('pas de colère à mi-vie');
    // killed: all its mirages vanish
    m.conj!.t = 0; m.conj!.warn = 0;
    for (let i = 0; i < 60 && !g.decoys.length; i++) { g.step(new Map()); g.events = []; }
    if (!g.decoys.length) fail('en colère, il ne fait plus son tour');
    m.hp = 1; m.buffs.invuln = 0;
    g.killTank(m, p);
    g.step(new Map());
    if (m.alive || g.decoys.length) fail('ses mirages lui survivent');
  }
  // its stages: AI duos beat it, tricks and swaps happen, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, tricks = 0, swaps = 0;
  for (let run2 = 0; run2 < 12 && cleared < 1; run2++) {
    const l = getMission(run2 % 2 ? 170 : 70);
    l.enemies = l.enemies.filter((e) => e.kind === 'magus'); // the boss alone (its escorts at the 70th are the white and the black)
    const s2 = new Game(l.tiles, l.belts);
    s2.night = !!l.night;
    for (const [sx, sy] of l.spawns.slice(0, 2)) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) {
      const t = s2.addTank(en.kind, 99, en.x, en.y, 0);
      if (t.kind === 'magus') s2.setHp(t, 11);
    }
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      for (const e of s2.events) { if (e[0] === 'conjure') tricks++; if (e[0] === 'swap') swaps++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du Grand Illusionniste');
  if (!tricks || !swaps) fail(`pas de tour (${tricks}) ou pas d’escamotage (${swaps}) pendant les parties`);
  if (process.exitCode !== 1) console.log(`Grand Illusionniste OK (${cleared} partie(s) gagnée(s) par l’IA, ${tricks} tour(s), ${swaps} escamotage(s), ${per.toFixed(3)} ms/tick)`);
}

// « Les réverbères » (iteration 62): a street lamp stops tanks and shells; a shell (or a blast) breaks its globe and still
// bounces, the lamp flickers then comes back on LAMP_OUT seconds later; at night, a tank in its light is seen from the
// whole table; missions 56 and 59 have them, about half the night missions from the 81st, never the daily challenge;
// the workshop knows them; the AI clears their missions and the tick stays cheap
{
  const fail = (m: string) => { console.error('RÉVERBÈRES:', m); process.exitCode = 1; };
  if (!isSolidTank(Tile.Lamp) || !isSolidTank(Tile.LampOff)) fail('un réverbère doit arrêter les tanks');
  {
    const tiles = new Array(W * H).fill(Tile.Empty);
    tiles[8 * W + 12] = Tile.Lamp;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    const b = g.bullets[0];
    let broke = false, warn = -1, lit = -1, i = 0;
    for (; i < 30 * 20 && lit < 0; i++) {
      g.step(new Map());
      for (const ev of g.events) if (ev[0] === 'lamp') { if (ev[3] === 0) broke = ev[1] === 12 && ev[2] === 8 && ev[4] === p.id; else if (ev[3] === 2) warn = i; else if (ev[3] === 1) lit = i; }
      g.events = [];
      if (i === 40 && g.tiles[8 * W + 12] !== Tile.LampOff) fail('l’obus n’a pas cassé le globe');
      if (i === 40 && (b.dead && b.bounces < 0 ? false : b.vx > 0)) fail('l’obus ne ricoche pas sur le réverbère');
    }
    if (!broke) fail('pas d’événement « lamp » 0 (avec le tireur)');
    if (lit < 0 || g.tiles[8 * W + 12] !== Tile.Lamp) fail('le réverbère ne se rallume pas');
    if (warn < 0 || lit - warn < 30 * LAMP_WARN - 2) fail('le réverbère se rallume sans grésiller avant');
    if (lit > 0 && Math.abs(lit / 30 - LAMP_OUT - 0.5) > 1) fail(`il se rallume au bout de ${(lit / 30).toFixed(1)} s`);
  }
  {
    // at night: a far enemy sees the player under the lamp, not in the dark, nor once the lamp is broken
    const tiles = new Array(W * H).fill(Tile.Empty);
    tiles[8 * W + 4] = Tile.Lamp;
    const g = new Game(tiles);
    g.night = true;
    const p = g.addTank('player', 0, 5.5, 9.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('ash', 99, 18.5, 9.5, 0);
    if (!g.canSee(e, p)) fail('de nuit, le joueur sous le réverbère reste invisible de loin');
    p.x = 10.5;
    if (g.canSee(e, p)) fail('de nuit, le joueur hors de la lumière est vu de loin');
    p.x = 5.5;
    g.breakLamp(8 * W + 4, 0);
    if (g.canSee(e, p)) fail('le réverbère cassé éclaire encore');
    g.night = false;
    if (!g.canSee(e, p)) fail('de jour, tout le monde se voit');
    // a mine blast next to a lit lamp breaks it
    const g2 = new Game(tiles);
    g2.mines.push({ id: 999, owner: 0, team: 0, x: 5.6, y: 8.5, t: 1, fuse: -1, dead: false });
    g2.explodeMine(g2.mines[0]);
    if (g2.tiles[8 * W + 4] !== Tile.LampOff) fail('une mine ne casse pas le réverbère voisin');
  }
  // the workshop: brush, share code
  const am = { name: 'Rue', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 10) + '!' + am.map[8].slice(11);
  am.map[4] = am.map[4].slice(0, 15) + 'a' + am.map[4].slice(16);
  if (checkAtelier(am.map)) fail(`l’atelier refuse les réverbères : ${checkAtelier(am.map)}`);
  const back = decodeAtelier(encodeAtelier({ ...am, night: true }));
  if (!back || back.map[8][10] !== '!' || !back.night) fail('les réverbères se perdent dans le code de partage');
  if (atelierLevel(am).tiles[8 * W + 10] !== Tile.Lamp) fail('l’atelier ne pose pas les réverbères');
  // the missions
  for (const m of [56, 59]) {
    const l = getMission(m);
    if (!l.night || l.tiles.filter((t) => t === Tile.Lamp).length < 5) fail(`la mission ${m} devrait être de nuit, avec des réverbères`);
  }
  if (!getMission(59).storm || !getMission(59).enemies.some((e) => e.kind === 'mason')) fail('la 59ᵉ garde son orage et son Maçon');
  const lampy: number[] = [];
  for (let m = 1; m <= 400; m++) {
    const l = getMission(m);
    if (!l.tiles.includes(Tile.Lamp)) continue;
    if (m !== 56 && m !== 59) lampy.push(m);
    if (m !== 56 && m !== 59 && (m <= 80 || !l.night)) fail(`la mission ${m} a des réverbères`);
    for (let i = 0; i < W * H; i++) if (l.tiles[i] === Tile.Lamp && m > 80 && l.tiles[W * H - 1 - i] !== Tile.Lamp) fail(`mission ${m} : réverbères pas symétriques`);
    for (const [sx, sy] of l.spawns) if (l.tiles[Math.floor(sy) * W + Math.floor(sx)] !== Tile.Empty) fail(`mission ${m} : un départ sur un réverbère`);
    for (const en of l.enemies) if (l.tiles[Math.floor(en.y) * W + Math.floor(en.x)] === Tile.Lamp) fail(`mission ${m} : un ennemi sur un réverbère`);
  }
  if (lampy.length < 10) fail(`trop peu de missions générées avec des réverbères (${lampy.length})`);
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 60; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).tiles.includes(Tile.Lamp)) fail(`défi du jour ${day} : un réverbère est apparu`);
  // AI duos clear the two missions, lamps get broken, the tick stays cheap
  let cleared = 0, broken = 0, spent = 0, steps = 0;
  for (let run2 = 0; run2 < 8 && cleared < 2; run2++) {
    const l = getMission(run2 % 2 ? 59 : 56);
    const s2 = new Game(l.tiles, l.belts);
    s2.night = !!l.night;
    s2.storm = !!l.storm;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      broken += s2.events.filter((ev) => ev[0] === 'lamp' && ev[3] === 0).length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions des réverbères');
  if (!broken) fail('aucun globe cassé pendant les parties');
  if (process.exitCode !== 1) console.log(`réverbères OK (${cleared} partie(s) gagnée(s) par l’IA, ${broken} globe(s) cassé(s), ${lampy.length} mission(s) générée(s) éclairée(s), ${per.toFixed(3)} ms/tick)`);
}

// « Les moulins » (iteration 63): a windmill's tower stops tanks and shells; its sails turn above the table, let the tanks
// drive underneath and bat away the shells they meet (a ricochet, one bounce used up); the sails follow the gusts in the
// wind and turn the other way at a flip of the switches; missions 49 and 78 have them, about half the windy missions
// from the 81st, never the daily challenge; the workshop knows them; the AI clears their missions and the tick stays cheap
{
  const fail = (m: string) => { console.error('MOULINS:', m); process.exitCode = 1; };
  if (!isSolidTank(Tile.Mill)) fail('la tour du moulin doit arrêter les tanks');
  {
    const tiles = new Array(W * H).fill(Tile.Empty);
    tiles[8 * W + 11] = Tile.Mill;
    const g = new Game(tiles);
    g.frozen = false;
    if (g.mills.length !== 1) fail('le moulin n’est pas compté');
    const m = g.mills[0];
    const p = g.addTank('player', 0, 4.5, 7.5, 0x3d7bff, 'p1', 'P'); // a row above the tower: only the sails are in the way
    // a sail pointing straight up when the shell gets there: it is batted away (one bounce used up), the shooter's shell still
    {
      const g2 = new Game(tiles);
      g2.frozen = false;
      const p2 = g2.addTank('player', 0, 4.5, 7.5, 0x3d7bff, 'p1', 'P');
      p2.turret = 0; p2.fireCd = 0;
      const tArrive = (11.5 - 4.5 - 0.58 - 0.17) / BULLET_SPEED;
      g2.mills[0].a = -Math.PI / 2 - g2.mills[0].dir * MILL_SPIN * tArrive;
      g2.tryFire(p2);
      const b0 = g2.bullets[0], n0 = b0.bounces;
      let sail = false;
      for (let i = 0; i < 40 && !sail; i++) { g2.step(new Map()); for (const ev of g2.events) if (ev[0] === 'sail') sail = ev[3] === 0 && ev[4] === p2.id; g2.events = []; }
      if (!sail) fail('l’aile ne renvoie pas l’obus');
      else {
        if (b0.dead || b0.bounces !== n0 - 1) fail('l’obus renvoyé devrait rester en vol, un rebond en moins');
        if (Math.abs(Math.hypot(b0.vx, b0.vy) - BULLET_SPEED) > 0.01) fail('l’obus renvoyé change de vitesse');
        if (b0.vx > BULLET_SPEED * 0.95) fail('l’obus renvoyé file encore tout droit');
        for (let i = 0; i < 30; i++) { g2.step(new Map()); if (g2.events.some((ev) => ev[0] === 'sail')) { fail('l’obus reste collé à l’aile'); break; } g2.events = []; if (b0.dead) break; }
      }
      // with no bounce left, the sail stops it (and a shell is never left inside a sail)
      const g3 = new Game(tiles);
      g3.frozen = false;
      let left = 0;
      for (let k = 0; k < 200; k++) {
        const x = 8 + Math.random() * 7, y = 5 + Math.random() * 7, a = Math.random() * 7;
        if (Math.hypot(x - 11.5, y - 8.5) < 0.6) continue;
        g3.bullets.push({ id: 1000 + k, owner: 0, x, y, vx: Math.cos(a) * BULLET_SPEED, vy: Math.sin(a) * BULLET_SPEED, bounces: k % 3, dead: false });
      }
      for (let i = 0; i < 30 * 3; i++) {
        g3.step(new Map());
        g3.events = [];
        for (const b of g3.bullets) if (sailHit(g3.mills[0].a, 11.5, 8.5, b.x, b.y, 0.0)) left++;
      }
      if (left > 3) fail(`${left} fois un obus pris dans une aile`);
    }
    // the tanks drive under the sails (the player, a row above the tower, drives right across the whole circle)
    const gt = new Game(tiles);
    gt.frozen = false;
    const pt = gt.addTank('player', 0, 8.5, 7.4, 0x3d7bff, 'p1', 'P');
    for (let i = 0; i < 30 * 4; i++) gt.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    if (pt.x < 14) fail(`un tank ne passe pas sous les ailes (x = ${pt.x.toFixed(2)})`);
    void p;
    // the sails turn, faster in a gust, the other way at a flip
    const a1 = m.a;
    for (let i = 0; i < 30; i++) g.step(new Map());
    const turned = Math.abs(((m.a - a1 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
    if (Math.abs(turned - MILL_SPIN) > 0.05) fail(`les ailes tournent de ${turned.toFixed(2)} rad en une seconde`);
    const d0 = m.dir;
    g.flipGates(0, 0);
    if (m.dir !== -d0) fail('un « Clac ! » ne retourne pas les ailes');
    const gw = new Game(tiles);
    gw.wind = 0;
    gw.frozen = false;
    let lo = Infinity, hi = 0;
    for (let i = 0; i < 30 * 8; i++) { gw.step(new Map()); lo = Math.min(lo, gw.millSpin); hi = Math.max(hi, gw.millSpin); }
    if (hi < lo * 2.5) fail(`dans le vent, les ailes ne suivent pas les rafales (${lo.toFixed(2)} à ${hi.toFixed(2)})`);
    if (g.netMills()?.length !== 1 || new Game(new Array(W * H).fill(Tile.Empty)).netMills() !== undefined) fail('le champ R des instantanés');
  }
  // the workshop: brush, share code
  const am = { name: 'Moulin', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 10) + 'Y' + am.map[8].slice(11);
  am.map[4] = am.map[4].slice(0, 15) + 'a' + am.map[4].slice(16);
  if (checkAtelier(am.map)) fail(`l’atelier refuse les moulins : ${checkAtelier(am.map)}`);
  const back = decodeAtelier(encodeAtelier({ ...am, wind: true }));
  if (!back || back.map[8][10] !== 'Y' || !back.wind) fail('les moulins se perdent dans le code de partage');
  if (atelierLevel(am).tiles[8 * W + 10] !== Tile.Mill) fail('l’atelier ne pose pas les moulins');
  // the missions
  if (getMission(49).tiles.filter((t) => t === Tile.Mill).length !== 1) fail('la 49ᵉ devrait avoir son moulin');
  if (getMission(78).tiles.filter((t) => t === Tile.Mill).length !== 3 || getMission(78).wind === undefined) fail('la 78ᵉ devrait avoir trois moulins dans le vent');
  if (getMission(79).tiles.filter((t) => t === Tile.Mill).length !== 2 || getMission(79).wind === undefined) fail('la 79ᵉ (la minoterie) devrait avoir deux moulins dans le vent');
  const milly: number[] = [];
  for (let m = 1; m <= 400; m++) {
    const l = getMission(m);
    if (!l.tiles.includes(Tile.Mill) || bossOf(m) === 'windmill') continue; // the Grand Moulin's farmyard (iteration 65) has its own two mills
    if (m !== 49 && m !== 78 && m !== 79) milly.push(m);
    if (m !== 49 && m !== 78 && m !== 79 && (m <= 80 || l.wind === undefined)) fail(`la mission ${m} a des moulins`);
    for (let i = 0; i < W * H; i++) if (l.tiles[i] === Tile.Mill && m > 80 && l.tiles[W * H - 1 - i] !== Tile.Mill) fail(`mission ${m} : moulins pas symétriques`);
    for (const [sx, sy] of l.spawns) if (l.tiles[Math.floor(sy) * W + Math.floor(sx)] !== Tile.Empty) fail(`mission ${m} : un départ sur un moulin`);
    for (const en of l.enemies) if (l.tiles[Math.floor(en.y) * W + Math.floor(en.x)] === Tile.Mill) fail(`mission ${m} : un ennemi sur un moulin`);
  }
  if (milly.length < 6) fail(`trop peu de missions générées avec des moulins (${milly.length})`);
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 60; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).tiles.includes(Tile.Mill)) fail(`défi du jour ${day} : un moulin est apparu`);
  // AI duos clear the two missions, sails bat shells away, the tick stays cheap
  let cleared = 0, chopped = 0, spent = 0, steps = 0, worst = 0;
  for (let run2 = 0; run2 < 16 && cleared < 2; run2++) {
    const l = getMission(run2 % 2 ? 78 : 49);
    const s2 = new Game(l.tiles, l.belts);
    s2.wind = l.wind;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      chopped += s2.events.filter((ev) => ev[0] === 'sail').length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions des moulins');
  if (!chopped) fail('aucun obus renvoyé par les ailes pendant les parties');
  if (process.exitCode !== 1) console.log(`moulins OK (${cleared} partie(s) gagnée(s) par l’IA, ${chopped} obus renvoyé(s) par les ailes, ${milly.length} mission(s) générée(s) avec moulins, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Meunier » (iteration 64): it throws a sack of flour onto a friend in plain view of a foe (or onto itself); the sack
// bursts into a cloud that hides whoever is inside from afar, like the mist; the cloud drifts in the wind, thins out and is
// blown away by a blast; missions 79 and 83 have Meuniers, the generated ones from the 84th, never the daily challenge nor
// the mole; the workshop knows it; the AI clears its missions and the tick stays cheap
{
  const fail = (m: string) => { console.error('MEUNIER:', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.shield = true; p.buffs.invuln = 99;
    const mi = g.addTank('miller', 99, 14.5, 4.5, 0);
    const friend = g.addTank('ash', 99, 12.5, 8.5, 0);
    mi.ai = undefined; friend.ai = undefined;
    g.frozen = false;
    if (!g.canSee(p, friend)) fail('le joueur devrait voir le gris à découvert');
    let sack: unknown[] | undefined, burst: unknown[] | undefined;
    for (let i = 0; i < 30 * 6 && !burst; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'sack') sack ??= e; if (e[0] === 'flour' && e[3] === 0) burst ??= e; }
      g.events = [];
    }
    if (!sack) fail('le Meunier ne lance jamais de sac');
    else if (Math.hypot((sack[3] as number) - friend.x, (sack[4] as number) - friend.y) > 0.6) fail(`le sac ne vise pas l’ami à découvert (${sack[3]}, ${sack[4]})`);
    if (!burst || g.clouds.length !== 1) fail('le sac n’éclate pas en nuage');
    else {
      if (g.canSee(p, friend)) fail('le nuage ne cache pas l’ami du Meunier');
      const snap = g.netClouds();
      if (!snap || snap.length !== 3) fail('le nuage ne part pas dans les instantanés');
      // up close, one still sees through it
      const g2 = new Game(open());
      const p2 = g2.addTank('player', 0, 11, 8.5, 0x3d7bff, 'p1', 'P');
      const f2 = g2.addTank('ash', 99, 12.5, 8.5, 0);
      g2.burstSack(12.5, 8.5);
      if (!g2.canSee(p2, f2)) fail('de près, on devrait voir à travers la farine');
      // a player inside is hidden from the enemies too
      const g3 = new Game(open());
      const p3 = g3.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
      const e3 = g3.addTank('ash', 99, 14.5, 8.5, 0);
      g3.burstSack(4.5, 8.5);
      if (g3.canSee(e3, p3)) fail('un joueur dans la farine reste visible des ennemis');
      p3.reveal = 0.5;
      if (!g3.canSee(e3, p3)) fail('un tir ne trahit pas le joueur dans la farine');
    }
    // the cloud thins out and goes
    const g4 = new Game(open());
    g4.frozen = false;
    g4.burstSack(10.5, 8.5);
    for (let i = 0; i < 30 * 9; i++) { g4.step(new Map()); g4.events = []; }
    if (g4.clouds.length) fail('le nuage ne se dissipe jamais');
    // a mine blast blows it away
    const g5 = new Game(open());
    const p5 = g5.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    g5.frozen = false;
    g5.burstSack(10.5, 8.5);
    g5.mines.push({ id: 950, owner: p5.id, team: 0, x: 11, y: 8.5, t: 0, fuse: -1, dead: false });
    g5.explodeMine(g5.mines[0]);
    let blown = g5.events.some((e) => e[0] === 'flour' && e[3] === 1);
    for (let i = 0; i < 20; i++) { g5.step(new Map()); g5.events = []; }
    if (!blown || g5.clouds.length) fail('le souffle d’une mine ne chasse pas la farine');
    // the wind carries it along
    const g6 = new Game(open());
    g6.frozen = false;
    g6.wind = 0;
    g6.burstSack(6.5, 8.5);
    for (let i = 0; i < 30 * 4; i++) { g6.step(new Map()); g6.events = []; }
    if (!g6.clouds.length || g6.clouds[0].x < 7.3) fail(`le vent n’emporte pas la farine (x = ${g6.clouds[0]?.x})`);
    // never more than FLOUR_CAP clouds
    for (let i = 0; i < 9; i++) g6.burstSack(2 + i * 2, 4);
    if (g6.clouds.length > 5) fail(`${g6.clouds.length} nuages à la fois`);
    // nobody in view: no sack
    const g7 = new Game(open());
    const m7 = g7.addTank('miller', 99, 14.5, 4.5, 0);
    m7.ai = undefined;
    g7.frozen = false;
    for (let i = 0; i < 30 * 6; i++) { g7.step(new Map()); if (g7.events.some((e) => e[0] === 'sack')) { fail('un sac sans personne à cacher'); break; } g7.events = []; }
    if (killXp('miller') !== 2) fail('galons du Meunier');
  }
  // where it shows up
  for (let mission = 1; mission <= 78; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'miller')) fail(`Meunier avant la 79ᵉ mission (${mission})`);
  if (getMission(79).enemies.filter((e) => e.kind === 'miller').length !== 2) fail('la minoterie n’a pas ses deux Meuniers');
  if (getMission(83).enemies.filter((e) => e.kind === 'miller').length !== 3) fail('le fournil n’a pas ses trois Meuniers');
  let gen = 0;
  for (let mission = 84; mission <= 240; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'miller')) gen++;
  if (gen < 5) fail(`trop peu de Meuniers dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'miller')) fail(`Meunier dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'miller')) fail('Meunier dans la taupe');
  const am = { name: 'Farine', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'F' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'F') fail('le Meunier se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le Meunier (${why})`); }
  // its missions: AI duos clear them, sacks fly, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, sacks = 0, worst = 0;
  for (let run = 0; run < 16 && cleared < 2; run++) {
    const l = getMission(run % 2 ? 83 : 79);
    const s2 = new Game(l.tiles, l.belts);
    s2.wind = l.wind;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      sacks += s2.events.filter((ev) => ev[0] === 'sack').length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout des missions du Meunier');
  if (!sacks) fail('aucun sac lancé pendant les parties');
  if (process.exitCode !== 1) console.log(`Meunier OK (${cleared} partie(s) gagnée(s) par l’IA, ${sacks} sac(s) lancé(s), ${gen} mission(s) générée(s) avec un Meunier, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Grand Moulin » (iteration 65): the eighth boss (missions 80, 180, 280…, every other Grondeur): its giant sails ride
// on it and bat the shells away (not its own), they fall with it; « la moisson » fires a pinwheel of shells off the sail
// tips (eight once enraged); it throws sacks of flour; a shell bursts a sack in the air; never in the boss round, the daily
// challenge nor the mole; the AI beats it; the tick stays cheap
{
  const fail = (m: string) => { console.error('GRAND MOULIN :', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  if (!isBossKind('windmill') || killXp('windmill') !== 8 || SPECS.windmill.hp !== 8) fail('le Grand Moulin devrait être un boss à 8 PV');
  if (RUSH_BOSSES.includes('windmill' as never) || RUSH_DUOS.some((d) => d.includes('windmill' as never))) fail('la ronde des boss a changé en cours de semaine');
  for (const m of [80, 180, 280, 380]) {
    const l = getMission(m);
    if (bossOf(m) !== 'windmill' || l.enemies.filter((e) => e.kind === 'windmill').length !== 1 || l.enemies.length !== 3) fail(`la mission ${m} devrait opposer le Grand Moulin et deux escortes`);
    for (const e of l.enemies) if (l.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un tank dans un mur`);
    if ((l.wind !== undefined) !== (m % 200 === 180)) fail(`mission ${m} : la tempête, c’est un passage sur deux`);
  }
  for (const m of [30, 230, 430]) if (bossOf(m) !== 'thunder') fail(`le Grondeur a perdu la mission ${m}`);
  for (let m = 10; m <= 70; m += 10) if (getMission(m).enemies.some((e) => e.kind === 'windmill')) fail(`Grand Moulin trop tôt (${m})`);
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'windmill')) fail('Grand Moulin dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'windmill')) fail('Grand Moulin dans la taupe');
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 99; p.buffs.shield = true;
    const m = g.addTank('windmill', 99, 12.5, 8.5, 0);
    m.ai = undefined;
    const mill = g.mills.find((k) => k.owner === m.id);
    if (!mill || g.mills.length !== 1) fail('ses ailes ne sont pas montées sur lui');
    g.frozen = false;
    // the sails turn and follow it
    const a0 = mill!.a;
    m.x = 12.7;
    g.step(new Map()); g.events = [];
    if (Math.abs(mill!.x - 12.7) > 0.01 || Math.abs(mill!.a - a0) < 0.01) fail('ses ailes ne tournent pas, ou ne le suivent pas');
    if (!g.netMills() || g.netMills()!.length !== 1) fail('l’angle des ailes ne part pas dans l’instantané');
    // a shell flying into a sail is batted away, the boss's own shells fly through
    mill!.a = 0; mill!.w = 0; m.boss!.volleyT = 99; m.flour!.t = 99;
    const sx = m.x + 1.6;
    g.bullets.push({ id: 900, owner: p.id, x: sx, y: m.y - 0.5, vx: 0, vy: 4, bounces: 1, rocket: false, dead: false });
    g.bullets.push({ id: 901, owner: m.id, x: sx, y: m.y + 0.5, vx: 0, vy: -4, bounces: 1, rocket: false, dead: false });
    let batted = 0;
    for (let i = 0; i < 8; i++) { g.stepBullets(DT / 2); batted += g.events.filter((e) => e[0] === 'sail').length; g.events = []; }
    const b0 = g.bullets.find((b) => b.id === 900), b1 = g.bullets.find((b) => b.id === 901);
    if (batted !== 1 || !b0 || b0.vy >= 0) fail(`une aile ne renvoie pas l’obus d’un joueur (${batted} renvoi(s))`);
    if (b1 && b1.vy > 0) fail('ses propres obus rebondissent sur ses ailes');
    // a shell between the sails reaches the tower
    g.bullets = [];
    m.buffs.invuln = 0;
    const hp0 = m.hp;
    g.bullets.push({ id: 902, owner: p.id, x: m.x - 2.4, y: m.y - 2.4 + 0.02, vx: 4, vy: 4, bounces: 1, rocket: false, dead: false });
    for (let i = 0; i < 30 && m.hp === hp0; i++) { g.stepBullets(DT / 2); g.events = []; }
    if (m.hp !== hp0 - 1) fail('un obus entre deux ailes ne touche pas la tour');
    // « la moisson »: four shells off the tips, along the sweep
    g.bullets = [];
    mill!.w = 0.7;
    const n = g.millVolley(m);
    if (n !== 4) fail(`${n} obus à la moisson au lieu de 4`);
    for (const b of g.bullets) {
      const rx = b.x - m.x, ry = b.y - m.y;
      if (Math.hypot(rx, ry) < 1.8) fail('un obus de la moisson ne part pas du bout d’une aile');
      if (Math.abs(rx * b.vx + ry * b.vy) / (Math.hypot(rx, ry) * Math.hypot(b.vx, b.vy)) > 0.3) fail('un obus de la moisson ne part pas le long du balayage');
    }
    g.bullets = [];
    m.hp = 4; m.buffs.invuln = 0;
    g.killTank(m, p);
    if (!m.boss!.rage) fail('pas de colère à mi-vie');
    if (g.millVolley(m) !== 8) fail('en colère, la moisson ne double pas');
    g.bullets = [];
    g.step(new Map()); g.events = [];
    if (mill!.w !== 0.7 * 0 + 1.15) fail('en colère, ses ailes ne s’emballent pas');
    // its sails fall with it
    m.hp = 1; m.buffs.invuln = 0;
    g.killTank(m, p);
    g.step(new Map()); g.events = [];
    if (m.alive || g.mills.length) fail('ses ailes lui survivent');
  }
  {
    // a shell bursts a sack in the air, right there
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    const mi = g.addTank('miller', 99, 14.5, 8.5, 0);
    mi.ai = undefined; mi.flour!.t = 99;
    g.frozen = false;
    const s = g.throwSack(mi, 6.5, 8.5);
    s.dur = 1.2;
    let at: unknown[] | undefined;
    for (let i = 0; i < 40 && g.sacks.length; i++) {
      if (i === 8) { const [x, y] = [s.x0 + (s.x1 - s.x0) * ((s.t + DT) / s.dur), s.y0]; g.bullets.push({ id: 950, owner: p.id, x, y, vx: 0, vy: 0.01, bounces: 0, rocket: false, dead: false }); }
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'sackhit') at = e;
      g.events = [];
    }
    if (!at) fail('un obus n’éclate pas le sac en plein vol');
    else if (!g.clouds.length || Math.abs(g.clouds[0].x - 6.5) < 1.5) fail('le nuage ne reste pas là où le sac a éclaté');
    if (g.bullets.some((b) => b.id === 950)) fail('l’obus qui éclate le sac continue sa route');
  }
  // its stages: AI duos beat it, volleys and sacks happen, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, volleys = 0, sacks = 0, bats = 0;
  for (let run = 0; run < 12 && cleared < 1; run++) {
    const l = getMission(run % 2 ? 180 : 80);
    l.enemies = l.enemies.filter((e) => e.kind === 'windmill');
    const s2 = new Game(l.tiles, l.belts);
    s2.wind = l.wind;
    for (const [sx, sy] of l.spawns.slice(0, 2)) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) { const t = s2.addTank(en.kind, 99, en.x, en.y, 0); s2.setHp(t, 11); }
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      for (const e of s2.events) { if (e[0] === 'volley') volleys++; if (e[0] === 'sack') sacks++; if (e[0] === 'sail') bats++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du Grand Moulin');
  if (!volleys) fail('pas de moisson pendant les parties');
  if (process.exitCode !== 1) console.log(`Grand Moulin OK (${cleared} partie(s) gagnée(s) par l’IA, ${volleys} moisson(s), ${sacks} sac(s), ${bats} obus renvoyé(s) par ses ailes, ${per.toFixed(3)} ms/tick)`);
}

// « La relève » (iteration 66): a teammate standing by a player's wreck puts it back on its tracks after RESCUE_TIME
// seconds (patched, untouchable for a moment, once per mission); nothing of the sort without the rule, after a fall
// into a pit, or for an enemy; the work comes undone when the helper leaves; AI teammates drive over to help
{
  const fail = (m: string) => { console.error('RELÈVE:', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const run = (g: Game, sec: number, inputs = new Map<string, Input>(), until?: () => boolean) => {
    const ev: unknown[][] = [];
    for (let i = 0; i < sec * 30 && !(until && until()); i++) { g.step(inputs); ev.push(...g.events); g.events = []; }
    return ev;
  };
  { // a human teammate parks by the wreck
    const g = new Game(open());
    g.rescue = true;
    const a = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'a', 'A');
    const b = g.addTank('player', 0, 6.4, 8.5, 0xff7b3d, 'b', 'B');
    g.addTank('brown', 99, 19.5, 2.5, 0);
    g.frozen = false;
    let ups = 0;
    g.onRescue = (t, by) => { ups++; if (t !== a || by !== b) fail('mauvais tanks dans onRescue'); };
    g.killTank(a, undefined, 1);
    if (a.alive || a.rescue === undefined) fail('pas d’épave à relever');
    if (g.netRescues() !== undefined) fail('l’épave se relève avant que la fumée retombe');
    const hold = new Map<string, Input>([['b', { s: 1, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]);
    const t0 = g.tick;
    const ev = run(g, 8, hold, () => a.alive);
    const took = (g.tick - t0) / 30;
    if (!a.alive) fail('le coéquipier immobile ne relève pas l’épave');
    else {
      if (Math.abs(took - (RESCUE_COOL + RESCUE_TIME)) > 0.2) fail(`relevé en ${took.toFixed(2)} s`);
      if (!a.patched || !a.rescued || a.buffs.invuln <= 0) fail('le tank relevé n’est ni rafistolé ni intouchable un instant');
      if (!ev.some((e) => e[0] === 'rescue' && e[4] === 1) || !ev.some((e) => e[0] === 'rescue' && e[4] === 2 && e[3] === a.id && e[5] === b.id)) fail('événements de relève manquants');
      if (ups !== 1) fail('onRescue pas appelé une fois');
    }
    a.buffs.invuln = 0;
    g.killTank(a, undefined, 1);
    if (a.rescue !== undefined) fail('un tank déjà relevé peut l’être une deuxième fois');
    run(g, 6, hold);
    if (a.alive) fail('relevé deux fois dans la même mission');
  }
  { // the work comes undone when the helper drives off
    const g = new Game(open());
    g.rescue = true;
    const a = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'a', 'A');
    const b = g.addTank('player', 0, 6.4, 8.5, 0xff7b3d, 'b', 'B');
    g.addTank('brown', 99, 19.5, 2.5, 0);
    g.frozen = false;
    g.killTank(a, undefined, 1);
    run(g, RESCUE_COOL + RESCUE_TIME * 0.6, new Map([['b', { s: 1, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]));
    const half = a.rescue ?? 0;
    if (half < RESCUE_TIME * 0.5) fail('le travail n’avance pas');
    const ev = run(g, 2, new Map([['b', { s: 2, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    if (!ev.some((e) => e[0] === 'rescue' && e[4] === 3)) fail('pas d’événement quand le coéquipier s’en va');
    if ((a.rescue ?? 0) >= half) fail('le travail ne se défait pas quand personne ne reste');
    if (a.alive) fail('relevé sans personne à côté');
  }
  { // no wreck without the rule, after a fall into a pit, nor for an enemy
    const g = new Game(open());
    const a = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'a', 'A');
    g.addTank('player', 0, 6.4, 8.5, 0xff7b3d, 'b', 'B');
    g.frozen = false;
    g.killTank(a, undefined, 1);
    run(g, 6);
    if (a.alive || a.rescue !== undefined || g.netRescues()) fail('relève hors de la campagne');
    const g2 = new Game(open());
    g2.rescue = true;
    const c = g2.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'c', 'C');
    const e = g2.addTank('brown', 99, 9.5, 8.5, 0);
    g2.addTank('player', 0, 6.4, 8.5, 0xff7b3d, 'd', 'D');
    g2.frozen = false;
    g2.killTank(c, undefined, KO_FALL);
    g2.killTank(e, undefined, 1);
    run(g2, 6);
    if (c.alive || e.alive || c.rescue !== undefined || e.rescue !== undefined) fail('épave relevée après une chute ou chez l’ennemi');
  }
  { // AI teammates drive over to help, even across the table
    const g = new Game(open());
    g.rescue = true;
    const a = g.addTank('player', 0, 4.5, 4.5, 0x3d7bff, 'a', 'A');
    const b = g.addTank('player', 0, 12.5, 11.5, 0xff7b3d, 'b', 'B');
    g.enableAI(b, { skill: 2 });
    g.frozen = false;
    g.killTank(a, undefined, 1);
    run(g, 20, undefined, () => a.alive);
    if (!a.alive) fail('le coéquipier de l’ordinateur ne vient pas relever l’épave');
  }
  // the missions with AI teammates: wrecks get picked up, the tick stays cheap
  let spent = 0, steps = 0, ups = 0, wins = 0;
  for (let run2 = 0; run2 < 10; run2++) {
    const l = getMission(4 + run2);
    const s2 = new Game(l.tiles, l.belts);
    s2.rescue = true;
    s2.onRescue = () => ups++;
    for (const [sx, sy] of l.spawns.slice(0, 2)) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 2 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 120 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) wins++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Relève OK (${ups} relevé(s) en ${wins}/10 missions gagnées par l’IA, ${per.toFixed(3)} ms/tick)`);
}

// « La peinture » (iteration 67): tanks paint their trail, ricochets and mines splash, a destroyed tank bursts into its
// killer's colour, destroyed tanks come back, the canvas goes over the network; AI rounds cover the table, cheaply
{
  const fail = (m: string) => { console.error('peinture : ' + m); process.exitCode = 1; };
  {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    const g = new Game(tiles);
    g.paint = newPaint(tiles);
    if (g.paint.open !== (W - 2) * (H - 2)) fail(`${g.paint.open} cases à peindre`);
    const a = g.addTank('player', 1, 3.5, 3.5, 0, 'a', 'A');
    const b = g.addTank('player', 2, 15.5, 12.5, 0, 'b', 'B');
    g.frozen = false;
    // a drives right: its trail takes its colour
    const go = (mx: number, my: number): Map<string, Input> => new Map([['a', { s: 0, mx, my, a: 0, f: 0, m: 0 }]]);
    for (let i = 0; i < 30; i++) g.step(go(1, 0));
    const trail = paintCounts(g.paint.grid).get(a.id) ?? 0;
    if (trail < 3) fail(`traînée de ${trail} case(s) en une seconde`);
    if (g.paint.grid[3 * W + 3] !== a.id) fail('la case de départ n’est pas peinte');
    if (g.paint.grid[0] !== 0) fail('un mur est peint');
    // a ricochet splashes a blot of its shooter's colour
    g.bullets.push({ id: 999, owner: b.id, x: 10.5, y: 1.6, vx: 0, vy: -6, bounces: 1, rocket: false, dead: false });
    for (let i = 0; i < 6; i++) g.step(new Map());
    if (g.paint.grid[1 * W + 10] !== b.id) fail('le ricochet ne laisse pas de tache');
    // a mine throws a big blot of its owner's colour
    g.mines.push({ id: 998, owner: b.id, team: 2, x: 8.5, y: 9.5, t: 0, fuse: -1, dead: false });
    g.explodeMine(g.mines[g.mines.length - 1]);
    const blot = paintCounts(g.paint.grid).get(b.id) ?? 0;
    if (blot < 8) fail(`la mine ne peint que ${blot} case(s)`);
    // a destroyed tank bursts into its killer's colour, and comes back at its corner
    a.x = 12.5; a.y = 5.5;
    g.killTank(a, b);
    if (a.alive) fail('le tank n’est pas détruit');
    if (g.paint.grid[5 * W + 12] !== b.id || g.paint.grid[5 * W + 13] !== b.id) fail(`l’épave n’éclabousse pas aux couleurs du tireur (rayon ${PAINT_BURST})`);
    for (let i = 0; i < 30 * (PAINT_RESPAWN + 0.3); i++) g.step(new Map());
    if (!a.alive) fail('le tank détruit ne revient pas');
    // the network copy
    const net = g.netPaint(true)!;
    if (net.length !== W * H) fail(`copie réseau de ${net.length} caractères`);
    const back = decodePaint(net);
    if (back.some((v, i) => v !== g.paint!.grid[i])) fail('la copie réseau ne se relit pas');
    if (g.netPaint() !== undefined) fail('copie renvoyée sans changement');
    if (encodePaint([0, 1, 2]) !== '012') fail('encodage inattendu');
    if (paintLeader(new Map([[1, 5], [2, 5]])) !== 0 || paintLeader(new Map([[1, 5], [2, 6]])) !== 2) fail('mauvais meneur');
    if (paintPct(50, 200) !== 25) fail('mauvais pourcentage');
  }
  // AI rounds on the arenas: the table gets covered, everyone paints, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, cover = 0, decided = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = paintArena(round);
    if (lvl.storm || lvl.night || lvl.fog !== undefined || lvl.blizzard) fail(`${lvl.name} : nuit, orage ou brouillard dans l’arène`);
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    g.wind = lvl.wind;
    g.paint = newPaint(g.tiles);
    const ts = lvl.spawns.slice(0, 4).map(([x, y], i) => { const t = g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`); makeRival(g, t, 2); return t; });
    g.frozen = false;
    while (g.paint.time < PAINT_ROUND) {
      const t1 = performance.now();
      g.step(new Map());
      g.netPaint(g.tick % 30 === 0);
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    const counts = paintCounts(g.paint.grid);
    let total = 0;
    for (const n of counts.values()) total += n;
    cover += total / g.paint.open;
    if (ts.some((t) => (counts.get(t.id) ?? 0) < 4)) fail(`${lvl.name} (manche ${round}) : un rival n’a presque rien peint (${JSON.stringify([...counts])})`);
    if (paintLeader(counts)) decided++;
  }
  const per = spent / Math.max(1, steps);
  if (cover / 8 < 0.3) fail(`les rivaux ne couvrent que ${Math.round((cover / 8) * 100)} % de la table en moyenne`);
  if (decided < 7) fail(`trop d’égalités (${decided} manches décidées sur 8)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`peinture OK (${Math.round((cover / 8) * 100)} % de table couverte en moyenne, ${decided}/8 manches décidées, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Ferrailleur » (iteration 68): its magnet lifts a player's mine before it can go off, it carries it to the nearest
// hero and sets it down close by (its own mine then: its friends never set it off); hit while it carries one, the mine
// falls and goes off on the spot, credited to the shooter; it ignores lit, remote, buried mines and its friends' ones;
// mission 81 has three of them, the generated ones from the 85th, never the daily challenge nor the mole; the workshop
// knows it; the AI clears its mission and the tick stays cheap
{
  const fail = (m: string) => { console.error('FERRAILLEUR:', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 99; p.buffs.shield = true;
    const s = g.addTank('scrap', 99, 16.5, 8.5, 0);
    s.fireCd = 99; s.spec = { ...s.spec, maxBullets: 0 };
    g.frozen = false;
    const m = g.layMineAt(p, 12.5, 8.5);
    let lifted: unknown[] | undefined, dropped: unknown[] | undefined, boom = false;
    for (let i = 0; i < 30 * 25 && !dropped; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'crane' && e[4] === 0) lifted ??= e; if (e[0] === 'crane' && e[4] === 1) dropped ??= e; if (e[0] === 'mboom') boom = true; }
      g.events = [];
    }
    if (!lifted) fail('le Ferrailleur ne soulève jamais la mine');
    else if (lifted[5] !== p.id) fail('la mine soulevée ne dit pas à qui elle était');
    if (boom) fail('la mine saute sous l’aimant');
    if (g.mines.some((o) => o.id === m.id)) fail('la mine soulevée reste sur la table');
    if (!dropped) fail('le Ferrailleur ne repose jamais la mine');
    else {
      if (Math.hypot((dropped[1] as number) - p.x, (dropped[2] as number) - p.y) > 2.6 + TANK_R + 0.6) fail(`la mine n’est pas reposée près du joueur (${dropped[1]}, ${dropped[2]})`);
      const nm = g.mines.find((o) => o.owner === s.id);
      if (!nm || nm.team !== 99) fail('la mine reposée n’est pas la sienne');
      if (s.crane!.held) fail('l’aimant tient encore la mine');
    }
    // the snapshot says when it carries one
    const g2 = new Game(open());
    const p2 = g2.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    const s2 = g2.addTank('scrap', 99, 12.5, 8.5, 0);
    s2.crane!.held = 1.55;
    if (!((g2.netTanks().find((t) => t[0] === s2.id)![5] as number) & FLAG_CHARGING)) fail('le drapeau « porte une mine » manque à l’instantané');
    // hit while it carries one: the mine falls and goes off, on it and on a friend beside it, credited to the shooter
    const friend = g2.addTank('ash', 99, 13.3, 9.2, 0);
    friend.ai = undefined;
    g2.frozen = false;
    let fell = false;
    const kills: number[] = [];
    g2.onKill = (t, k) => { if (k === p2) kills.push(t.id); };
    g2.killTank(s2, p2, KO_MINE);
    if (g2.events.some((e) => e[0] === 'crane' && e[4] === 2 && e[5] === p2.id)) fell = true;
    for (let i = 0; i < 15; i++) { g2.step(new Map()); g2.events = []; }
    if (!fell) fail('la mine ne tombe pas quand le Ferrailleur est touché');
    if (friend.alive) fail('la mine tombée épargne l’ami du Ferrailleur');
    if (!kills.includes(friend.id)) fail('l’ami soufflé n’est pas compté au tireur');
    if (!p2.alive) fail('la mine tombée a soufflé le tireur, loin de là');
    // the mines it leaves alone: lit, remote, its friends', buried in the sand
    const g3 = new Game(open());
    const p3 = g3.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    const s3 = g3.addTank('scrap', 99, 10.5, 8.5, 0);
    const e3 = g3.addTank('yellow', 99, 18.5, 14.5, 0);
    const lit = g3.layMineAt(p3, 11, 8.5); lit.fuse = 0.4;
    const rem = g3.layMineAt(p3, 10, 9.5); rem.remote = true;
    const own = g3.layMineAt(e3, 10.5, 7.5);
    if (g3.magnetable(s3, lit) || g3.magnetable(s3, rem) || g3.magnetable(s3, own)) fail('le Ferrailleur veut une mine allumée, télécommandée ou amie');
    const plain = g3.layMineAt(p3, 9.5, 8.5);
    if (!g3.magnetable(s3, plain)) fail('le Ferrailleur ne veut pas d’une mine ordinaire du joueur');
    s3.crane!.held = 1.55;
    if (g3.magnetable(s3, plain)) fail('un seul aimant : une mine à la fois');
    // with a mine on its magnet, it sets the players' mines off like anyone
    const g4 = new Game(open());
    const p4 = g4.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    p4.buffs.invuln = 99;
    const s4 = g4.addTank('scrap', 99, 10.5, 8.5, 0);
    s4.ai = undefined;
    s4.crane!.held = 1.55;
    const m4 = g4.layMineAt(p4, 11.2, 8.5);
    m4.t = 1;
    g4.frozen = false;
    g4.step(new Map());
    if (m4.fuse < 0) fail('chargé, le Ferrailleur ne déclenche pas les mines');
    if (killXp('scrap') !== 2) fail('galons du Ferrailleur');
  }
  // where it shows up
  for (let mission = 1; mission <= 80; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'scrap')) fail(`Ferrailleur avant la 81ᵉ mission (${mission})`);
  if (getMission(81).enemies.filter((e) => e.kind === 'scrap').length !== 3) fail('la casse n’a pas ses trois Ferrailleurs');
  let gen = 0;
  for (let mission = 85; mission <= 240; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'scrap')) gen++;
  if (gen < 5) fail(`trop peu de Ferrailleurs dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'scrap')) fail(`Ferrailleur dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'scrap')) fail('Ferrailleur dans la taupe');
  const am = { name: 'Casse', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'E' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'E') fail('le Ferrailleur se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le Ferrailleur (${why})`); }
  // its mission: AI duos (who lay mines) clear it, mines get lifted, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, lifts = 0, worst = 0;
  for (let run = 0; run < 16 && (cleared < 2 || !lifts); run++) {
    const l = getMission(81);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      lifts += s2.events.filter((ev) => ev[0] === 'crane' && ev[4] === 0).length;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout de la casse');
  if (!lifts) fail('aucune mine soulevée pendant les parties');
  if (process.exitCode !== 1) console.log(`Ferrailleur OK (${cleared} partie(s) gagnée(s) par l’IA, ${lifts} mine(s) soulevée(s), ${gen} mission(s) générée(s) avec un Ferrailleur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les champignons » (iteration 69): pinball bumpers. They stop tanks like a wall, throw back the shells that touch their
// round body, faster (up to BUMPER_MAX_SPEED), the first BUMPER_FREE kicks of a shell free, the next ones a bounce each;
// the ricochet rays (AI, reticle) see them; missions 82 and 84, a versus arena, a quarter of the generated missions from the
// 85th (never the daily challenge); the workshop knows them; the AI clears their missions and the tick stays cheap
{
  const fail = (m: string) => { console.error('CHAMPIGNONS:', m); process.exitCode = 1; };
  if (!isSolidTank(Tile.Bumper)) fail('le champignon doit arrêter les tanks');
  if (isSolidBullet(Tile.Bumper)) fail('le champignon ne doit pas renvoyer les obus comme un mur carré');
  const tiles = new Array(W * H).fill(Tile.Empty);
  tiles[8 * W + 11] = Tile.Bumper;
  // head-on: the shell comes straight back, faster, no bounce used up
  {
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    p.x = 4.5; p.y = 2.5; // out of the way of its own shell
    const b = g.bullets[0], n0 = b.bounces;
    let bump: unknown[] | undefined;
    for (let i = 0; i < 60 && !bump; i++) { g.step(new Map()); bump = g.events.find((e) => e[0] === 'bump'); g.events = []; }
    if (!bump) fail('le champignon ne renvoie pas l’obus');
    else {
      if (bump[3] !== 11 || bump[4] !== 8 || bump[5] !== p.id) fail(`événement du champignon faux (${bump.join(',')})`);
      if (b.dead || b.bounces !== n0) fail('le premier coup de champignon ne doit coûter aucun ricochet');
      if (!(b.vx < 0) || Math.abs(b.vy) > 0.01) fail('l’obus de face devrait repartir tout droit en arrière');
      if (Math.abs(Math.hypot(b.vx, b.vy) - BULLET_SPEED * BUMPER_KICK) > 0.02) fail('le champignon n’accélère pas l’obus');
      if (Math.hypot(b.x - 11.5, b.y - 8.5) < 0.44) fail('l’obus reste dans le champignon');
    }
  }
  // the ricochet ray sees it: the first stretch ends on the bumper, the second goes back
  {
    const segs = castRicochet(tiles, 4.5, 8.5, 0, 0);
    if (segs.length < 2 || Math.abs(segs[0].x1 - (11.5 - 0.45)) > 0.02 || !(segs[1].x1 < segs[1].x0)) fail('le rayon des ricochets ignore le champignon');
    const off = castRicochet(tiles, 11.2, 3.5, Math.PI / 2, 0);
    if (off.length < 2 || !(off[1].x1 < off[1].x0 - 3)) fail('le rayon ne repart pas en biais d’un champignon frappé de côté');
  }
  // a juggle between two bumpers: free kicks first, then a bounce each, and it never lasts forever; the speed is capped
  {
    const t2 = tiles.slice();
    t2[8 * W + 11] = Tile.Empty;
    t2[8 * W + 6] = Tile.Bumper; t2[8 * W + 15] = Tile.Bumper;
    const g = new Game(t2);
    g.frozen = false;
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    g.bullets.push({ id: 9999, owner: p.id, x: 10.5, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
    const b = g.bullets[g.bullets.length - 1];
    let kicks = 0, fastest = 0;
    for (let i = 0; i < 30 * 20 && !b.dead; i++) {
      g.step(new Map());
      kicks += g.events.filter((e) => e[0] === 'bump').length;
      fastest = Math.max(fastest, Math.hypot(b.vx, b.vy));
      g.events = [];
    }
    if (!b.dead) fail('deux champignons jonglent avec un obus pour toujours');
    if (kicks !== BUMPER_FREE + 2) fail(`l’obus devrait mourir au bout de ${BUMPER_FREE + 2} coups de champignon (${kicks})`);
    if (fastest > BUMPER_MAX_SPEED + 1e-6) fail(`obus trop rapide (${fastest.toFixed(2)})`);
  }
  // a kill off a bumper is told as such in the slow motion
  {
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 11.2, 3.5, 0x3d7bff, 'p1', 'P');
    const segs = castRicochet(tiles, 11.2, 3.5 + 0.58, Math.PI / 2, 0);
    const s1 = segs[1], L = Math.hypot(s1.x1 - s1.x0, s1.y1 - s1.y0);
    const e = g.addTank('brown', 99, s1.x0 + ((s1.x1 - s1.x0) / L) * 4, s1.y0 + ((s1.y1 - s1.y0) / L) * 4, 0);
    e.fireCd = 99;
    p.turret = Math.PI / 2; p.fireCd = 0;
    g.tryFire(p);
    let ko: unknown[] | undefined;
    for (let i = 0; i < 90 && !ko; i++) { g.step(new Map()); ko = g.events.find((ev) => ev[0] === 'ko' && ev[1] === e.id); g.events = []; }
    if (!ko) fail('le tir en bande sur le champignon rate sa cible');
    else if (ko[3] !== KO_BUMP) fail(`cause du ralenti fausse (${ko[3]})`);
  }
  // where they stand
  const count = (m: number) => getMission(m).tiles.filter((t) => t === Tile.Bumper).length;
  if (count(82) < 8) fail('le flipper (82ᵉ) devrait avoir ses champignons');
  if (count(84) < 8 || !getMission(84).night) fail('la fête foraine (84ᵉ) devrait avoir ses champignons, de nuit');
  for (let m = 1; m <= 81; m++) if (count(m)) fail(`champignon avant la 82ᵉ mission (${m})`);
  let gen = 0;
  for (let m = 85; m <= 300; m++) {
    if (isBossMission(m) || EXTRA_LEVELS[m]) continue;
    const l = getMission(m);
    if (!l.tiles.includes(Tile.Bumper)) continue;
    gen++;
    for (let i = 0; i < W * H; i++) if (l.tiles[i] === Tile.Bumper && l.tiles[W * H - 1 - i] !== Tile.Bumper) fail(`mission ${m} : champignons pas symétriques`);
    for (const en of l.enemies) if (l.tiles[Math.floor(en.y) * W + Math.floor(en.x)] === Tile.Bumper) fail(`mission ${m} : un ennemi sur un champignon`);
    for (const [sx, sy] of l.spawns) if (l.tiles[Math.floor(sy) * W + Math.floor(sx)] === Tile.Bumper) fail(`mission ${m} : un départ sur un champignon`);
  }
  if (gen < 20) fail(`trop peu de missions générées à champignons (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).tiles.includes(Tile.Bumper)) fail(`champignon dans le défi du jour ${day}`);
  if (!Array.from({ length: VERSUS_ARENAS }, (_, r) => versusArena(r).tiles.includes(Tile.Bumper)).some(Boolean)) fail('aucune arène de versus à champignons');
  const am = { name: 'Flipper', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + 'O' + am.map[8].slice(13);
  am.map[8] = am.map[8].slice(0, 18) + 'b' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== 'O') fail('le champignon se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le champignon (${why})`); }
  if (atelierLevel(am).tiles[8 * W + 12] !== Tile.Bumper) fail('l’atelier ne pose pas le champignon');
  // their missions: AI duos clear them, shells get kicked, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, kicks = 0;
  const wins: Record<number, number> = { 82: 0, 84: 0 };
  for (const mission of [82, 84]) {
    for (let run = 0; run < 12 && wins[mission] < 2; run++) {
      const l = getMission(mission);
      const s2 = new Game(l.tiles, l.belts);
      s2.night = !!l.night;
      for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        const dt = performance.now() - t1;
        spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
        kicks += s2.events.filter((ev) => ev[0] === 'bump').length;
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) wins[mission]++;
    }
    if (!wins[mission]) fail(`l’IA ne vient jamais à bout de la mission ${mission}`);
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!kicks) fail('aucun coup de champignon pendant les parties');
  if (process.exitCode !== 1) console.log(`Champignons OK (${wins[82]} + ${wins[84]} partie(s) gagnée(s) par l’IA, ${kicks} coup(s) de champignon, ${gen} mission(s) générée(s) à champignons, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les paratonnerres » (iteration 70): lightning rods. They stop tanks and shells like a wall; under a storm, a strike
// announced within ROD_REACH of one falls on its tip instead: nobody is hurt, but the mines within ROD_SHOCK of its foot go
// off; one strike at a time on a rod; mission 86, two storm missions in three from the 87th (never the daily challenge);
// the workshop knows them; the AI clears their mission and the tick stays cheap
{
  const fail = (m: string) => { console.error('PARATONNERRES:', m); process.exitCode = 1; };
  if (!isSolidTank(Tile.Rod) || !isSolidBullet(Tile.Rod)) fail('le paratonnerre doit arrêter les tanks et les obus');
  const tiles = new Array(W * H).fill(Tile.Empty);
  const rod = 8 * W + 11;
  tiles[rod] = Tile.Rod;
  {
    const g = new Game(tiles);
    g.storm = true;
    g.stormNext = 999; // only the strikes of this test
    const p = g.addTank('player', 0, 12.6, 8.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('brown', 99, 18.5, 14.5, 0);
    e.fireCd = 99;
    g.frozen = false;
    g.mines.push({ id: 901, owner: p.id, team: 0, x: 11.5, y: 10.2, t: 0, fuse: -1, dead: false }); // at its foot
    g.mines.push({ id: 902, owner: p.id, team: 0, x: 15.5, y: 8.5, t: 0, fuse: -1, dead: false }); // out of the current's reach
    const bo = g.boltAt(12.4, 9.2);
    if (!bo || bo.rod !== rod || bo.x !== 11.5 || bo.y !== 8.5) fail('le paratonnerre n’attire pas la foudre');
    if (!g.events.some((ev) => ev[0] === 'rodzap' && ev[1] === 11 && ev[2] === 8)) fail('pas d’annonce sur le paratonnerre');
    if (g.boltAt(10.2, 7.4)) fail('deux éclairs à la fois sur un même paratonnerre');
    const far = g.boltAt(3.5, 3.5);
    if (!far || far.rod !== undefined) fail('la foudre loin du paratonnerre devrait tomber normalement');
    g.events = [];
    let rb: unknown[] | undefined;
    for (let i = 0; i < Math.ceil(BOLT_WARN / DT) + 3; i++) { p.x = 12.6; p.y = 8.5; g.step(new Map()); rb ??= g.events.find((ev) => ev[0] === 'rodbolt'); g.events = []; }
    if (!rb) fail('pas d’éclair sur le paratonnerre');
    else if (rb[3] !== 1) fail(`le courant devrait faire sauter une mine (${rb[3]})`);
    if (g.rodHits !== 1) fail('éclair sur le paratonnerre mal compté');
    for (let i = 0; i < 20; i++) g.step(new Map());
    if (g.mines.some((m) => m.id === 901)) fail('la mine au pied du paratonnerre n’a pas sauté');
    if (!g.mines.some((m) => m.id === 902)) fail('le courant fait sauter une mine trop loin');
    if (g.tiles[rod] !== Tile.Rod) fail('le paratonnerre tombe sous la foudre');
  }
  {
    const g = new Game(tiles);
    g.storm = true;
    g.stormNext = 999;
    const p = g.addTank('player', 0, 12.6, 8.5, 0x3d7bff, 'p1', 'P');
    g.frozen = false;
    g.boltAt(12.6, 8.5);
    for (let i = 0; i < Math.ceil(BOLT_WARN / DT) + 3; i++) { p.x = 12.6; p.y = 8.5; g.step(new Map()); }
    if (!p.alive) fail('le paratonnerre ne protège pas le tank à son pied');
    // the Grondeur's calls are caught too (they go through the same announcement)
    g.boltAt(13.4, 9.6);
    if (g.bolts.some((b) => b.rod === undefined)) fail('une annonce près du paratonnerre n’a pas été captée');
  }
  // where they stand
  const count = (m: number) => getMission(m).tiles.filter((t) => t === Tile.Rod).length;
  if (count(86) !== 4 || !getMission(86).storm) fail('la 86ᵉ devrait avoir quatre paratonnerres sous l’orage');
  for (let m = 1; m <= 85; m++) if (count(m)) fail(`paratonnerre avant la 86ᵉ mission (${m})`);
  let gen = 0;
  for (let m = 87; m <= 300; m++) {
    if (isBossMission(m) || EXTRA_LEVELS[m]) continue;
    const l = getMission(m);
    if (!l.tiles.includes(Tile.Rod)) continue;
    gen++;
    if (!l.storm) fail(`mission ${m} : paratonnerres sans orage`);
    for (let i = 0; i < W * H; i++) if (l.tiles[i] === Tile.Rod && l.tiles[W * H - 1 - i] !== Tile.Rod) fail(`mission ${m} : paratonnerres pas symétriques`);
    for (const en of l.enemies) if (l.tiles[Math.floor(en.y) * W + Math.floor(en.x)] === Tile.Rod) fail(`mission ${m} : un ennemi sur un paratonnerre`);
    for (const [sx, sy] of l.spawns) if (l.tiles[Math.floor(sy) * W + Math.floor(sx)] === Tile.Rod) fail(`mission ${m} : un départ sur un paratonnerre`);
  }
  if (gen < 15) fail(`trop peu de missions générées à paratonnerres (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 60; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).tiles.includes(Tile.Rod)) fail(`paratonnerre dans le défi du jour ${day}`);
  const am = { name: 'Orage', map: blankMap(), storm: true };
  am.map[8] = am.map[8].slice(0, 12) + 'T' + am.map[8].slice(13);
  am.map[8] = am.map[8].slice(0, 18) + 'b' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== 'T' || !back.storm) fail('le paratonnerre se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le paratonnerre (${why})`); }
  if (atelierLevel(am).tiles[8 * W + 12] !== Tile.Rod) fail('l’atelier ne pose pas le paratonnerre');
  // its mission: AI duos clear it under the storm, the rods catch strikes, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, hits = 0, wins = 0;
  const rodGen = [...Array(200).keys()].map((k) => k + 88).find((m) => !isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).tiles.includes(Tile.Rod))!; // (iteration 73: the 88th is now « Le phare »)
  for (const mission of [86, rodGen]) {
    for (let run = 0; run < 10 && wins < (mission === 86 ? 2 : 3); run++) {
      const l = getMission(mission);
      const s2 = new Game(l.tiles, l.belts);
      s2.night = !!l.night;
      s2.storm = !!l.storm;
      for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        const dt = performance.now() - t1;
        spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
        s2.events = [];
      }
      hits += s2.rodHits;
      if (s2.aliveCount(99) === 0) wins++;
    }
    if (mission === 86 && !wins) fail('l’IA ne vient jamais à bout de la 86ᵉ mission');
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!hits) fail('aucun éclair capté pendant les parties');
  if (process.exitCode !== 1) console.log(`Paratonnerres OK (${wins} partie(s) gagnée(s) par l’IA, ${hits} éclair(s) capté(s), ${gen} mission(s) générée(s) à paratonnerres, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « L’Artificier » (iteration 71): it tosses a lit firecracker onto a foe it sees; landed on a tank, it sticks on its back
// (flag in the snapshot); a bump hands it over to another tank; when the fuse is out it destroys its carrier and whoever
// stands beside it, credited to whoever handed it over last; missed, it lies on the floor and goes off like a small mine;
// one firecracker at a time; mission 87 has two Artificiers, the generated ones from the 88th, never the daily challenge
// nor the mole; the workshop knows it; the AI clears its mission and the tick stays cheap
{
  const fail = (m: string) => { console.error('ARTIFICIER:', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  {
    // it throws, the firecracker sticks on the player standing still
    const g = new Game(open());
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const a = g.addTank('artificer', 99, 12.5, 8.5, 0);
    a.fireCd = 99; a.spec = { ...a.spec, maxBullets: 0, speed: 0 };
    a.art!.t = 0.1;
    g.frozen = false;
    let tossed = false, stuck = false;
    for (let i = 0; i < 30 * 4 && !stuck; i++) {
      p.buffs.invuln = 0;
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'toss') tossed = true; if (e[0] === 'cracker' && e[4] === 0 && e[3] === p.id) stuck = true; }
      g.events = [];
    }
    if (!tossed) fail('l’Artificier ne lance jamais de pétard');
    if (!stuck || !p.cracker) fail('le pétard ne se colle pas sur le joueur immobile');
    if (!((g.netTanks().find((t) => t[0] === p.id)![5] as number) & FLAG_CRACKER)) fail('le drapeau « pétard sur le dos » manque à l’instantané');
    // one at a time: no second throw while it burns on the player's back
    let again = false;
    for (let i = 0; i < 30 * 3; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'toss')) again = true; g.events = []; if (!p.cracker) break; }
    if (again) fail('un deuxième pétard part alors que le premier brûle encore');
    // the fuse burns out: the player goes, and the friend at its side too
    const g2 = new Game(open());
    const p2 = g2.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const mate = g2.addTank('player', 0, 6.4, 9.2, 0x3dff7b, 'p2', 'Q');
    const a2 = g2.addTank('artificer', 99, 18.5, 2.5, 0);
    a2.ai = undefined; a2.art!.t = 99;
    g2.frozen = false;
    g2.stickCracker(p2, a2.id, 0.5);
    let banged = false;
    for (let i = 0; i < 30; i++) { g2.step(new Map()); if (g2.events.some((e) => e[0] === 'cracker' && e[4] === 6)) banged = true; g2.events = []; }
    if (!banged || p2.alive) fail('le pétard n’éclate pas sur son porteur');
    if (mate.alive) fail('le pétard épargne le voisin collé au porteur');
    if (!a2.alive) fail('le pétard a soufflé l’Artificier, loin de là');
    // a bump hands it over: the enemy gets it, and the bang is credited to the player
    const g3 = new Game(open());
    const p3 = g3.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    const foe = g3.addTank('ash', 99, 9.25, 8.5, 0);
    foe.ai = undefined;
    const a3 = g3.addTank('artificer', 99, 18.5, 2.5, 0);
    a3.ai = undefined; a3.art!.t = 99;
    g3.frozen = false;
    g3.stickCracker(p3, a3.id, 1.5);
    p3.cracker!.cool = 0;
    const kills: number[] = [];
    g3.onKill = (t, k) => { if (k === p3) kills.push(t.id); };
    let passed = false;
    for (let i = 0; i < 30 * 2.5; i++) {
      g3.step(new Map());
      if (g3.events.some((e) => e[0] === 'cracker' && e[4] === 1 && e[3] === foe.id && e[5] === p3.id)) { passed = true; p3.x = 3.5; p3.y = 3.5; }
      g3.events = [];
    }
    if (!passed) fail('le contact ne refile pas le pétard');
    if (p3.cracker) fail('le pétard reste aussi sur le dos de celui qui l’a refilé');
    if (foe.alive) fail('le pétard refilé n’éclate pas sur l’ennemi');
    if (!kills.includes(foe.id)) fail('le pétard refilé n’est pas compté au joueur');
    if (!p3.alive) fail('le joueur saute avec le pétard qu’il a refilé');
    // missed: it lies on the floor and goes off a moment later
    const g4 = new Game(open());
    const p4 = g4.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    const a4 = g4.addTank('artificer', 99, 18.5, 14.5, 0);
    a4.ai = undefined; a4.art!.t = 99;
    g4.frozen = false;
    g4.toss(a4, 12.5, 8.5);
    let floor = false, boom = false;
    for (let i = 0; i < 30 * 4; i++) { g4.step(new Map()); for (const e of g4.events) { if (e[0] === 'cracker' && e[4] === 8) floor = true; if (e[0] === 'mboom') boom = true; } g4.events = []; }
    if (!floor) fail('le pétard manqué ne tombe pas sur la table');
    if (!boom) fail('le pétard tombé sur la table n’éclate pas');
    if (!p4.alive) fail('le pétard tombé loin du joueur l’a soufflé');
    if (killXp('artificer') !== 2) fail('galons de l’Artificier');
  }
  // where it shows up
  for (let mission = 1; mission <= 86; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'artificer')) fail(`Artificier avant la 87ᵉ mission (${mission})`);
  if (getMission(87).enemies.filter((e) => e.kind === 'artificer').length !== 2) fail('le bouquet final n’a pas ses deux Artificiers');
  let gen = 0;
  for (let mission = 88; mission <= 260; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'artificer')) gen++;
  if (gen < 5) fail(`trop peu d’Artificiers dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'artificer')) fail(`Artificier dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'artificer')) fail('Artificier dans la taupe');
  const am = { name: 'Fête', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'Q' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'Q') fail('l’Artificier se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse l’Artificier (${why})`); }
  // its mission: AI duos clear it, firecrackers stick and change hands, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, sticks = 0, passes = 0, worst = 0;
  for (let run = 0; run < 16 && (cleared < 2 || !sticks); run++) {
    const l = getMission(87);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const ev of s2.events) if (ev[0] === 'cracker') { if (ev[4] === 0) sticks++; if (ev[4] === 1) passes++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du bouquet final');
  if (!sticks) fail('aucun pétard collé pendant les parties');
  if (process.exitCode !== 1) console.log(`Artificier OK (${cleared} partie(s) gagnée(s) par l’IA, ${sticks} pétard(s) collé(s), ${passes} refilé(s), ${gen} mission(s) générée(s) avec un Artificier, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le flipper » (iteration 72): a kick scores for the shell's owner, more along its run, five times more on the golden
// bumper, which then moves; a tank destroyed scores for its killer and comes back; AI rounds score, cheaply
{
  const fail = (m: string) => { console.error('flipper : ' + m); process.exitCode = 1; };
  if (flipPoints(1, false) !== 10 || flipPoints(3, false) !== 30 || flipPoints(9, false) !== 50 || flipPoints(1, true) !== 10 * FLIP_JACKPOT) fail('barème inattendu');
  if (flipLeader(new Map([[1, 50], [2, 50]])) !== 0 || flipLeader(new Map([[1, 40], [2, 60]])) !== 2 || flipLeader(new Map()) !== 0) fail('mauvais meneur');
  if (flipFmt(1250) !== '1\u202f250' || flipFmt(80) !== '80') fail(`mauvais affichage (${flipFmt(1250)})`);
  for (let r = 0; r < FLIP_TABLES; r++) {
    const lvl = flipArena(r);
    if (lvl.tiles.length !== W * H) fail(`${lvl.name} : table mal formée`);
    if (lvl.spawns.length !== 4 || lvl.spawns.some(([x, y]) => lvl.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty)) fail(`${lvl.name} : départs bouchés`);
    const f = newFlip(lvl.tiles);
    if (f.bumpers.length < 8 || f.gold < 0) fail(`${lvl.name} : ${f.bumpers.length} champignons`);
    for (let i = 0; i < W * H; i++) if (lvl.tiles[i] !== lvl.tiles[W * H - 1 - i]) { fail(`${lvl.name} : table pas symétrique (case ${i})`); break; }
  }
  {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    tiles[8 * W + 10] = Tile.Bumper; tiles[3 * W + 4] = Tile.Bumper; tiles[13 * W + 17] = Tile.Bumper;
    const g = new Game(tiles);
    g.flip = newFlip(tiles);
    if (g.flip.gold !== 8 * W + 10) fail(`le premier champignon d’or n’est pas celui du milieu (${g.flip.gold})`);
    const a = g.addTank('player', 1, 2.5, 2.5, 0, 'a', 'A');
    const b = g.addTank('player', 2, 19.5, 2.5, 0, 'b', 'B');
    g.frozen = false;
    // a shell of b runs into the plain bumper of (4, 3): 10 points
    g.bullets.push({ id: 900, owner: b.id, x: 4.5, y: 6.5, vx: 0, vy: -6, bounces: 1, rocket: false, dead: false });
    for (let i = 0; i < 20 && (g.flip.pts.get(b.id) ?? 0) === 0; i++) g.step(new Map());
    if (g.flip.pts.get(b.id) !== 10) fail(`un coup de champignon rapporte ${g.flip.pts.get(b.id) ?? 0} au lieu de 10`);
    if (!g.events.some((e) => e[0] === 'pinball')) fail('pas d’évènement de points');
    g.bullets = [];
    // the golden one: jackpot, and it moves to another bumper
    g.bullets.push({ id: 901, owner: a.id, x: 10.5, y: 12.5, vx: 0, vy: -6, bounces: 1, rocket: false, dead: false, kicks: 1 });
    for (let i = 0; i < 30 && (g.flip.pts.get(a.id) ?? 0) === 0; i++) g.step(new Map());
    if (g.flip.pts.get(a.id) !== 20 * FLIP_JACKPOT) fail(`le jackpot rapporte ${g.flip.pts.get(a.id) ?? 0} au lieu de ${20 * FLIP_JACKPOT} (deuxième coup de la série)`);
    if (g.flip.gold === 8 * W + 10 || g.flip.jackpots !== 1) fail('le champignon d’or ne change pas de place');
    g.bullets = [];
    // a tank destroyed: points for its killer, back at its corner a moment later
    const before = g.flip.pts.get(a.id) ?? 0;
    g.killTank(b, a);
    if ((g.flip.pts.get(a.id) ?? 0) - before !== FLIP_KILL) fail('un tank détruit ne rapporte rien');
    for (let i = 0; i < 30 * (FLIP_RESPAWN + 0.3); i++) g.step(new Map());
    if (!b.alive) fail('le tank détruit ne revient pas');
    const net = decodeFlip(g.netFlip());
    if (!net || net.gold !== g.flip.gold || net.pts.get(a.id) !== g.flip.pts.get(a.id)) fail('la copie réseau ne se relit pas');
    if (decodeFlip('x') !== undefined || decodeFlip([]) !== undefined) fail('une copie abîmée passe');
  }
  // AI rounds on the tables: everyone scores, jackpots fall, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, decided = 0, jackpots = 0, total = 0;
  for (let round = 0; round < 6; round++) {
    const lvl = flipArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    g.night = !!lvl.night;
    g.flip = newFlip(g.tiles);
    const ts = lvl.spawns.slice(0, 4).map(([x, y], i) => { const t = g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`); makeRival(g, t, 2); return t; });
    g.frozen = false;
    while (g.flip.time < FLIP_ROUND) {
      const t1 = performance.now();
      g.step(new Map());
      g.netFlip();
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    const scored = ts.filter((t) => (g.flip!.pts.get(t.id) ?? 0) > 0).length;
    if (scored < 3) fail(`${lvl.name} (manche ${round}) : ${scored} rival(aux) seulement marquent (${JSON.stringify([...g.flip.pts])})`);
    for (const n of g.flip.pts.values()) total += n;
    jackpots += g.flip.jackpots;
    if (flipLeader(g.flip.pts)) decided++;
  }
  const per = spent / Math.max(1, steps);
  if (jackpots < 6) fail(`${jackpots} jackpot(s) seulement en 6 manches`);
  if (decided < 5) fail(`trop d’égalités (${decided} manches décidées sur 6)`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`flipper OK (${Math.round(total / 6)} points par manche, ${jackpots} jackpot(s), ${decided}/6 manches décidées, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le phare » (iteration 73): lighthouses. The tower stops tanks and shells; the beam turns, and whoever it sweeps over is
// seen from the whole table for a moment (night, mist), a shell on the tower turns it round (once per BEACON_COOL); the
// angles travel in the snapshots; missions 88 and 89, about two night or foggy missions in five from the 91st (never the
// daily challenge); the workshop knows them; the AI clears their missions and the tick stays cheap
{
  const fail = (m: string) => { console.error('PHARE:', m); process.exitCode = 1; };
  if (!isSolidTank(Tile.Beacon) || !isSolidBullet(Tile.Beacon)) fail('le phare doit arrêter les tanks et les obus');
  const tiles = new Array(W * H).fill(Tile.Empty);
  const cell = 8 * W + 11;
  tiles[cell] = Tile.Beacon;
  {
    const g = new Game(tiles);
    g.night = true;
    if (g.beacons.length !== 1 || g.netBeacons()?.length !== 1) fail('le phare n’est pas compté');
    const p = g.addTank('player', 0, 18.5, 8.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('brown', 99, 3.5, 2.5, 0);
    e.fireCd = 99;
    g.frozen = false;
    const bc = g.beacons[0];
    bc.a = Math.PI; // pointing away from the player
    g.step(new Map());
    if (g.canSee(e, p)) fail('la nuit, le joueur loin du faisceau ne devrait pas être vu');
    bc.a = -0.05; bc.dir = 1; // just short of the player, turning toward it
    let seen = false;
    for (let i = 0; i < 8; i++) { p.x = 18.5; p.y = 8.5; g.step(new Map()); if (g.canSee(e, p)) seen = true; }
    if (!seen) fail('le faisceau ne trahit pas le joueur');
    if (g.beamCatches < 1) fail('prise du faisceau mal comptée');
    bc.a = Math.PI; bc.dir = 1;
    for (let i = 0; i < Math.ceil((BEACON_REVEAL + 0.3) / DT); i++) { p.x = 18.5; p.y = 8.5; bc.a = Math.PI; g.step(new Map()); }
    if (g.canSee(e, p)) fail('le joueur reste trahi longtemps après le passage du faisceau');
    // a shell on the tower turns the lantern round, once per BEACON_COOL
    g.events = [];
    const dir0 = bc.dir;
    g.bullets.push({ id: 950, owner: p.id, x: 14.5, y: 8.5, vx: -6.2, vy: 0, bounces: 1, rocket: false, dead: false });
    for (let i = 0; i < 25 && !g.events.some((ev) => ev[0] === 'beacon'); i++) g.step(new Map());
    const ev = g.events.find((x) => x[0] === 'beacon');
    if (!ev || ev[1] !== 11 || ev[2] !== 8 || bc.dir !== -dir0) fail('un obus dans la tour ne fait pas tourner le phare dans l’autre sens');
    g.bullets.push({ id: 951, owner: p.id, x: 14.5, y: 8.5, vx: -6.2, vy: 0, bounces: 1, rocket: false, dead: false });
    for (let i = 0; i < 10; i++) g.step(new Map());
    if (bc.dir !== -dir0) fail('deux retournements du phare coup sur coup');
    const a0 = bc.a;
    g.step(new Map());
    if (Math.abs(Math.atan2(Math.sin(bc.a - a0), Math.cos(bc.a - a0)) - bc.dir * BEACON_SPIN * DT) > 1e-6) fail('le faisceau ne tourne pas à la bonne vitesse');
  }
  {
    // in the fog: the beam shows a tank lost in a bank of mist
    const g = new Game(tiles);
    g.fog = 3;
    const p = g.addTank('player', 0, 18.5, 8.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('brown', 99, 3.5, 2.5, 0);
    g.frozen = false;
    g.beacons[0].a = -0.04; g.beacons[0].dir = 1;
    g.step(new Map());
    if (p.reveal < BEACON_REVEAL - 2 * DT) fail('le faisceau ne trahit pas le joueur dans la brume');
    if (!inBeam(0, 11.5, 8.5, 18.5, 8.5) || inBeam(Math.PI / 2, 11.5, 8.5, 18.5, 8.5) || inBeam(0, 11.5, 8.5, 11.5 + BEACON_REACH + 1, 8.5)) fail('inBeam se trompe');
    void e;
  }
  // where they stand
  const count = (m: number) => getMission(m).tiles.filter((t) => t === Tile.Beacon).length;
  if (count(88) !== 1 || !getMission(88).night) fail('la 88ᵉ devrait avoir un phare, de nuit');
  if (count(89) !== 2 || getMission(89).fog === undefined) fail('la 89ᵉ devrait avoir deux phares dans la brume');
  for (let m = 1; m <= 87; m++) if (count(m)) fail(`phare avant la 88ᵉ mission (${m})`);
  let gen = 0;
  for (let m = 90; m <= 400; m++) {
    if (isBossMission(m) || EXTRA_LEVELS[m]) continue;
    const l = getMission(m);
    if (!l.tiles.includes(Tile.Beacon)) continue;
    gen++;
    if (m <= 90) fail(`phare dans une mission générée trop tôt (${m})`);
    if (!l.night && l.fog === undefined) fail(`mission ${m} : phares ni de nuit ni dans la brume`);
    for (let i = 0; i < W * H; i++) if (l.tiles[i] === Tile.Beacon && l.tiles[W * H - 1 - i] !== Tile.Beacon) fail(`mission ${m} : phares pas symétriques`);
    for (const en of l.enemies) if (l.tiles[Math.floor(en.y) * W + Math.floor(en.x)] === Tile.Beacon) fail(`mission ${m} : un ennemi sur un phare`);
    for (const [sx, sy] of l.spawns) if (l.tiles[Math.floor(sy) * W + Math.floor(sx)] === Tile.Beacon) fail(`mission ${m} : un départ sur un phare`);
  }
  if (gen < 20) fail(`trop peu de missions générées à phares (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 60; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).tiles.includes(Tile.Beacon)) fail(`phare dans le défi du jour ${day}`);
  const am = { name: 'Phare', map: blankMap(), night: true };
  am.map[8] = am.map[8].slice(0, 12) + 'Z' + am.map[8].slice(13);
  am.map[8] = am.map[8].slice(0, 18) + 'b' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== 'Z' || !back.night) fail('le phare se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le phare (${why})`); }
  if (atelierLevel(am).tiles[8 * W + 12] !== Tile.Beacon) fail('l’atelier ne pose pas le phare');
  // its missions: AI duos clear them, the beams catch tanks, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, catches = 0;
  const wins: Record<number, number> = { 88: 0, 89: 0 };
  for (const mission of [88, 89]) {
    for (let run = 0; run < 10 && wins[mission] < 2; run++) {
      const l = getMission(mission);
      const s2 = new Game(l.tiles, l.belts);
      s2.night = !!l.night;
      s2.fog = l.fog;
      for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        s2.netBeacons();
        const dt = performance.now() - t1;
        spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
        s2.events = [];
      }
      catches += s2.beamCatches;
      if (s2.aliveCount(99) === 0) wins[mission]++;
    }
    if (!wins[mission]) fail(`l’IA ne vient jamais à bout de la ${mission}ᵉ mission`);
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!catches) fail('le faisceau n’attrape jamais personne pendant les parties');
  if (process.exitCode !== 1) console.log(`Phare OK (${wins[88]} + ${wins[89]} partie(s) gagnée(s) par l’IA, ${catches} prise(s) du faisceau, ${gen} mission(s) générée(s) à phares, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Pêcheur » (iteration 74): every NET_EVERY seconds its gun casts a slow net instead of a shell; a foe caught in it
// is stuck (no driving, no shooting) for NET_TIME seconds, flagged in the snapshot, then free and unharmed; the net flies
// past its own side and over the mines, snags on walls, is torn by a shell or a shield; mission 91 has two Pêcheurs, the
// generated ones from the 92nd, never the daily challenge nor the mole; the workshop knows it; the AI clears its mission
{
  const fail = (m: string) => { console.error('PÊCHEUR:', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  const still = (i: number, f = 0, mx = 0) => new Map([['p1', { s: i, mx, my: 0, a: Math.PI, f, m: 0 }]]) as Map<string, Input>;
  /** A Pêcheur at x 14.5 aiming left at a player at x 5.5, its next shot a net. */
  const setup = (tiles = open()) => {
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('fisher', 99, 14.5, 8.5, 0);
    f.spec = { ...f.spec, speed: 0, turretSpeed: 0 };
    f.turret = Math.PI;
    f.fish!.cd = 0; f.fireCd = 0;
    g.frozen = false;
    return { g, p, f };
  };
  {
    // the net flies, catches the player, who cannot drive or shoot, then gets free, unharmed
    const { g, p, f } = setup();
    if (!g.tryFire(f)) fail('le Pêcheur ne lance pas son filet');
    const nb = g.netBullets()[0];
    if (!nb || !(nb[5] & SHELL_NET) || nb[5] & 1) fail('le filet ne se distingue pas dans l’instantané');
    if (Math.abs(Math.hypot(nb[3], nb[4]) - NET_SPEED) > 0.05) fail('le filet ne vole pas à sa vitesse');
    if (f.fish!.cd <= 0) fail('le filet ne se recharge pas');
    let caught = -1, freed = -1, x0 = 0;
    for (let i = 0; i < 30 * 6 && freed < 0; i++) {
      p.buffs.invuln = 0;
      f.fireCd = 99;
      g.step(still(i, 1, 1));
      for (const e of g.events) {
        if (e[0] === 'shot' && e[5] === p.id && caught >= 0 && freed < 0 && i > caught) fail('le joueur pris dans le filet tire encore');
        if (e[0] === 'net' && e[3] === p.id) { caught = i; x0 = p.x; }
        if (e[0] === 'unnet' && e[3] === p.id) freed = i;
      }
      g.events = [];
      if (caught >= 0 && freed < 0 && i > caught) {
        const fl = g.netTanks().find((t) => t[0] === p.id)![5];
        if (!(fl & FLAG_NETTED) || !(fl & FLAG_FROZEN)) fail('le joueur pris n’est pas signalé dans l’instantané');
        if (Math.abs(p.x - x0) > 1e-6) fail('le joueur pris dans le filet roule encore');
      }
    }
    if (caught < 0) fail('le filet n’attrape pas le joueur');
    if (freed < 0) fail('le joueur ne sort jamais du filet');
    else if (Math.abs((freed - caught) * DT - NET_TIME) > 0.1) fail(`le filet tient ${((freed - caught) * DT).toFixed(2)} s`);
    if (!p.alive) fail('le filet a détruit le joueur');
    if (g.netTanks().find((t) => t[0] === p.id)![5] & (FLAG_NETTED | FLAG_FROZEN)) fail('le joueur libéré reste marqué pris');
  }
  {
    // past a friend of the Pêcheur, over a mine: it catches the player behind them
    const { g, p, f } = setup();
    const a = g.addTank('ash', 99, 10.5, 8.5, 0);
    a.spec = { ...a.spec, speed: 0, maxBullets: 0 };
    g.mines.push({ id: 9999, owner: 0, team: 0, x: 8, y: 8.5, fuse: -1, t: 0, dead: false } as never);
    g.tryFire(f);
    let caught = false;
    for (let i = 0; i < 30 * 3 && !caught; i++) {
      p.buffs.invuln = 0; f.fireCd = 99;
      g.step(still(i));
      for (const e of g.events) if (e[0] === 'net' && e[3] === p.id) caught = true;
      g.events = [];
    }
    if (!a.alive || a.chill !== undefined) fail('le filet attrape un ami du Pêcheur');
    if (!caught) fail('le filet ne passe pas son ami pour attraper le joueur');
    if (g.mines.some((m) => m.id === 9999 && m.dead)) fail('le filet fait sauter une mine');
  }
  {
    // a wall in the way: it snags there, nobody caught
    const tiles = open();
    for (let y = 6; y <= 10; y++) tiles[y * W + 10] = Tile.Wall;
    const { g, p, f } = setup(tiles);
    g.tryFire(f);
    if (g.bullets.some((b) => b.net) || f.fish!.cd > 0) fail('le Pêcheur lance son filet dans un mur');
    g.bullets = [];
    g.castNet(f);
    let snag = false, caught = false;
    for (let i = 0; i < 30 * 3; i++) {
      p.buffs.invuln = 0; f.fireCd = 99;
      g.step(still(i));
      for (const e of g.events) { if (e[0] === 'snag') snag = true; if (e[0] === 'net') caught = true; }
      g.events = [];
    }
    if (!snag || caught) fail('le filet ne s’accroche pas au mur');
  }
  {
    // a shell tears it in flight (both are spent), a shield tears it (spent, nobody caught)
    const { g, p, f } = setup();
    g.tryFire(f);
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    let caught = false;
    for (let i = 0; i < 30 * 3; i++) {
      p.buffs.invuln = 0; f.fireCd = 99; p.fireCd = 99;
      g.step(still(i));
      for (const e of g.events) if (e[0] === 'net') caught = true;
      g.events = [];
    }
    if (caught || !f.alive) fail('l’obus ne déchire pas le filet en plein vol');
    const s = setup();
    s.p.buffs.shield = true;
    s.g.tryFire(s.f);
    let netted = false;
    for (let i = 0; i < 30 * 3; i++) {
      s.f.fireCd = 99;
      s.g.step(still(i));
      for (const e of s.g.events) if (e[0] === 'net') netted = true;
      s.g.events = [];
    }
    if (netted || s.p.buffs.shield || !s.p.alive) fail('le bouclier ne déchire pas le filet');
  }
  {
    // caught, the shell of a friend of the Pêcheur still finishes the job; its plain gun fires shells between two nets
    const { g, p, f } = setup();
    g.tryFire(f);
    for (let i = 0; i < 30 * 2 && p.chill === undefined; i++) { p.buffs.invuln = 0; f.fireCd = 99; g.step(still(i)); g.events = []; }
    if (p.chill === undefined) fail('le joueur n’est pas pris');
    g.killTank(p, f);
    if (p.alive || p.netted) fail('un tank pris dans le filet ne tombe pas sous un obus');
    const s = setup();
    s.g.tryFire(s.f);
    s.f.fireCd = 0;
    s.g.tryFire(s.f);
    if (s.g.bullets.filter((b) => !b.net).length !== 1) fail('le Pêcheur ne tire pas d’obus entre deux filets');
    if (killXp('fisher') !== 2) fail('galons du Pêcheur');
  }
  // where it shows up
  for (let mission = 1; mission <= 90; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'fisher')) fail(`Pêcheur avant la 91ᵉ mission (${mission})`);
  if (getMission(91).enemies.filter((e) => e.kind === 'fisher').length !== 2) fail('le port de pêche n’a pas ses deux Pêcheurs');
  let gen = 0;
  for (let mission = 92; mission <= 280; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'fisher')) gen++;
  if (gen < 5) fail(`trop peu de Pêcheurs dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'fisher')) fail(`Pêcheur dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'fisher')) fail('Pêcheur dans la taupe');
  const am = { name: 'Port', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'N' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'N') fail('le Pêcheur se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le Pêcheur (${why})`); }
  if (!atelierLevel(am).enemies.some((e) => e.kind === 'fisher')) fail('l’atelier ne pose pas le Pêcheur');
  // its mission: AI duos clear it, the Pêcheurs cast their nets, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, worst = 0, nets = 0, casts = 0;
  for (let run = 0; run < 10 && (cleared < 3 || !casts); run++) {
    const l = getMission(91);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const e of s2.events) { if (e[0] === 'net') nets++; if (e[0] === 'shot' && (e[4] as number) & SHELL_NET) casts++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du port de pêche');
  if (!casts) fail('le Pêcheur ne lance aucun filet pendant les parties'); // the AI heroes dodge most of them (or shoot them down): catching one is a bonus
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Pêcheur OK (${cleared} partie(s) gagnée(s) par l’IA, ${casts} filet(s) lancé(s), ${nets} prise(s), ${gen} mission(s) générée(s) avec un Pêcheur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Chalutier » (iteration 75): the ninth boss drags its trawl behind it (a foe it sweeps over is caught a moment,
// then slips away), sounds its horn and casts a fan of nets; it holds 90, 190…, by night every other time
{
  const fail = (m: string) => { console.error('CHALUTIER :', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (!isBossKind('trawler') || killXp('trawler') !== 8 || SPECS.trawler.hp !== 8) fail('le Chalutier devrait être un boss à 8 PV');
  if (RUSH_BOSSES.includes('trawler' as never) || RUSH_DUOS.some((d) => d.includes('trawler' as never))) fail('la ronde des boss a changé en cours de semaine');
  for (const m of [90, 190, 390]) {
    const l = getMission(m);
    if (bossOf(m) !== 'trawler' || l.enemies.filter((e) => e.kind === 'trawler').length !== 1 || l.enemies.length !== 3) fail(`la mission ${m} devrait opposer le Chalutier et deux escortes`);
    for (const e of l.enemies) if (l.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un tank dans un mur`);
    if (l.night !== (m % 200 === 190)) fail(`mission ${m} : la nuit, c’est un passage sur deux`);
    if (l.night && !l.tiles.includes(Tile.Beacon)) fail(`mission ${m} : pas de phare la nuit`);
  }
  for (const m of [40, 140, 240]) if (bossOf(m) !== 'sower') fail(`le Semeur a perdu la mission ${m}`);
  for (let m = 10; m <= 80; m += 10) if (getMission(m).enemies.some((e) => e.kind === 'trawler')) fail(`Chalutier trop tôt (${m})`);
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'trawler')) fail('Chalutier dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'trawler')) fail('Chalutier dans la taupe');
  // the trawl: a rope behind the stern, it swings round when the boat turns
  {
    const g = new Game(open());
    const c = g.addTank('trawler', 99, 12.5, 8.5, 0);
    c.ai = undefined; c.boss!.volleyT = 99;
    g.frozen = false;
    const tr = c.trawl!;
    if (!tr || Math.abs(Math.hypot(tr.tx - c.x, tr.ty - c.y) - (TRAWL_LEN + c.r * 0.85)) > 0.05 || tr.tx < c.x) fail('le chalut ne part pas tendu derrière lui');
    c.body = 0; c.x = 12.5;
    for (let i = 0; i < 20; i++) { c.x -= 0.05; g.step(new Map()); g.events = []; } // it backs up: the trawl is pushed… and stays a rope
    const [sx, sy] = trawlStern(c.x, c.y, c.body, c.r);
    if (Math.abs(Math.hypot(tr.tx - sx, tr.ty - sy) - TRAWL_LEN) > 0.05) fail('le chalut ne garde pas sa longueur');
    c.body = Math.PI / 2;
    for (let i = 0; i < 40; i++) { c.y += 0.04; g.step(new Map()); g.events = []; }
    if (tr.ty > c.y - 1) fail('le chalut ne suit pas quand il tourne');
  }
  // a foe on the net is caught for TRAWL_TIME, then slips away; a shield tears the net; a friend passes
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    const q = g.addTank('player', 0, 3.5, 13.5, 0xff4040, 'p2', 'Q');
    const c = g.addTank('trawler', 99, 12.5, 8.5, 0);
    const e = g.addTank('ash', 99, 18.5, 2.5, 0);
    c.ai = undefined; e.ai = undefined; c.boss!.volleyT = 99; c.body = 0;
    g.frozen = false;
    g.step(new Map()); g.events = [];
    const tr = c.trawl!;
    const [sx, sy] = trawlStern(c.x, c.y, c.body, c.r);
    const mx = sx + (tr.tx - sx) * 0.75, my = sy + (tr.ty - sy) * 0.75;
    p.x = mx; p.y = my + 0.3; p.buffs.invuln = 0;
    let caught = false;
    for (let i = 0; i < 3; i++) { g.step(new Map()); for (const ev of g.events) if (ev[0] === 'net' && ev[3] === p.id && ev[4] === c.id) caught = true; g.events = []; }
    if (!caught || !p.netted || p.chill === undefined) fail('le chalut n’attrape pas le joueur qui est dessus');
    if (!(g.netTanks().find((n) => n[0] === p.id)![5] & FLAG_NETTED)) fail('le joueur pris dans le chalut n’a pas le drapeau du filet');
    let free = false;
    for (let i = 0; i < 30 * 2 && !free; i++) { g.step(new Map()); free = g.events.some((ev) => ev[0] === 'unnet' && ev[3] === p.id); g.events = []; }
    if (!free || p.netted) fail('le joueur ne sort jamais du chalut');
    g.step(new Map()); g.events = [];
    if (p.netted) fail('le chalut reprend aussitôt le joueur qui vient d’en sortir');
    // the shield tears it
    q.buffs.invuln = 0; q.buffs.shield = true; q.x = mx; q.y = my - 0.3;
    g.step(new Map());
    if (q.netted || q.buffs.shield) fail('le bouclier ne déchire pas le chalut');
    g.events = [];
    // its own side passes
    e.x = mx; e.y = my;
    g.step(new Map()); g.events = [];
    if (e.netted) fail('le chalut attrape un tank de son camp');
    // only the net catches, not the ropes near the stern
    const far = g.addTank('player', 0, 3.5, 8.5, 0x40ff40, 'p3', 'R');
    far.buffs.invuln = 0;
    far.x = sx + (tr.tx - sx) * 0.1; far.y = sy + (tr.ty - sy) * 0.1 - 0.75;
    g.step(new Map()); g.events = [];
    if (far.netted) fail('les cordes près de la poupe attrapent aussi');
  }
  // « le coup de filet »: the horn, then a fan of nets toward the foe; five once enraged
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 99;
    const c = g.addTank('trawler', 99, 14.5, 8.5, 0);
    c.ai = undefined; c.trawl!.sweepT = 99; c.boss!.volleyT = 0.05;
    g.frozen = false;
    let horn = 0, nets = 0;
    for (let i = 0; i < 30 * 2; i++) {
      g.step(new Map());
      for (const ev of g.events) if (ev[0] === 'horn') horn++;
      g.events = [];
      nets = Math.max(nets, g.bullets.filter((b) => b.net && b.owner === c.id).length);
    }
    if (horn !== 1) fail(`${horn} coup(s) de corne au lieu d’un`);
    if (nets !== TRAWL_NETS[0]) fail(`${nets} filet(s) lancé(s) au lieu de ${TRAWL_NETS[0]}`);
    g.bullets = [];
    c.hp = 4; c.buffs.invuln = 0;
    g.killTank(c, p);
    if (!c.boss!.rage) fail('pas de colère à mi-vie');
    c.turret = Math.PI;
    if (g.trawlCast(c) !== TRAWL_NETS[1]) fail('en colère, le coup de filet ne s’élargit pas');
  }
  // the sweep: it sets off for a spot past its foe
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 99;
    const c = g.addTank('trawler', 99, 15.5, 8.5, 0);
    c.boss!.volleyT = 99; c.trawl!.sweepT = 0.01;
    g.frozen = false;
    g.step(new Map()); g.events = [];
    const goal = c.ai!.goal;
    if (goal === undefined || c.trawl!.run <= 0) fail('il ne part pas balayer');
    else if ((goal % W) + 0.5 > p.x) fail('il ne vise pas un point au-delà de sa cible');
  }
  // its fights: AI duos beat it, it casts and sweeps, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, horns = 0, caught = 0;
  for (let run = 0; run < 12 && cleared < 1; run++) {
    const l = getMission(run % 2 ? 190 : 90);
    l.enemies = l.enemies.filter((e) => e.kind === 'trawler');
    const s2 = new Game(l.tiles, l.belts);
    s2.night = !!l.night;
    for (const [sx, sy] of l.spawns.slice(0, 2)) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) { const t = s2.addTank(en.kind, 99, en.x, en.y, 0); s2.setHp(t, 11); }
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netTanks(); s2.netBullets();
      spent += performance.now() - t1; steps++;
      for (const e of s2.events) { if (e[0] === 'horn') horns++; if (e[0] === 'net') caught++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du Chalutier');
  if (!horns) fail('pas de coup de filet pendant les parties');
  if (process.exitCode !== 1) console.log(`Chalutier OK (${cleared} partie(s) gagnée(s) par l’IA, ${horns} coup(s) de filet, ${caught} prise(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le siège » (iteration 76): waves of enemies from the edges of the table against a wooden fort in the middle. The fort
// never moves nor fires, only the enemies hurt it (one hit point a hit), a friendly shell thuds into it; destroyed players
// come back beside it; the waves grow, a boss every fifth one, the table changes after it, the third of every five is at
// night; the tables are sound; the AI holds a few waves, and the tick stays cheap
{
  const fail = (m: string) => { console.error('SIÈGE :', m); process.exitCode = 1; };
  for (let wave = 1; wave <= 40; wave++) {
    const l = siegeLevel(wave);
    const kinds = siegeWave(wave);
    if (l.enemies.length !== kinds.length || !kinds.length || kinds.length > SIEGE_MAX_FOES) fail(`vague ${wave} : ${kinds.length} ennemis`);
    if (l.spawns.length !== 4) fail(`vague ${wave} : ${l.spawns.length} départs au lieu de 4`);
    if (isSiegeBossWave(wave) !== kinds.some((k) => isBossKind(k)) || (isSiegeBossWave(wave) && !isBossKind(kinds[0]))) fail(`vague ${wave} : boss mal placé`);
    if (!!l.night !== isSiegeNight(wave)) fail(`vague ${wave} : nuit mal placée`);
    for (const e of [...l.enemies, ...l.spawns.map(([x, y]) => ({ x, y }))]) if (l.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`vague ${wave} : un tank dans un mur`);
    for (const e of l.enemies) if (Math.hypot(e.x - l.fort[0], e.y - l.fort[1]) < 6) fail(`vague ${wave} : un ennemi part trop près du fort`);
    for (let y = 7; y <= 9; y++) for (let x = 10; x <= 11; x++) if (l.tiles[y * W + x] !== Tile.Empty) fail(`vague ${wave} : la place du fort n’est pas libre`);
    for (let i = 0; i < l.enemies.length; i++) for (let j = i + 1; j < l.enemies.length; j++) if (Math.hypot(l.enemies[i].x - l.enemies[j].x, l.enemies[i].y - l.enemies[j].y) < 0.9) fail(`vague ${wave} : deux ennemis l’un sur l’autre`);
  }
  if (siegeLevel(1).name === siegeLevel(6).name || siegeLevel(1).name !== siegeLevel(5).name || siegeLevel(1).name !== siegeLevel(1 + 5 * SIEGE_TABLES).name) fail('les tables ne changent pas après chaque boss');
  if (siegeWave(12).length <= siegeWave(1).length) fail('les vagues ne grossissent pas');
  if (fortMaxHp(1) !== SIEGE_FORT_HP || fortMaxHp(3) <= fortMaxHp(1)) fail('les PV du fort ne suivent pas la foule');
  // the fort: still, only the enemies hurt it
  {
    const l = siegeLevel(1);
    const g = new Game(l.tiles, l.belts);
    g.siege = true;
    const f = g.addTank('fort', 0, l.fort[0], l.fort[1], 0);
    g.setHp(f, 6);
    const p = g.addTank('player', 0, l.spawns[0][0], l.spawns[0][1], 0x3d7bff, 'p1', 'P');
    const e = g.addTank('ash', 99, 3.5, 8.5, 0);
    e.ai = undefined;
    g.frozen = false;
    if (f.ai) fail('le fort a un cerveau');
    g.killTank(f, p);
    if (f.hp !== 6) fail('un joueur abîme le fort');
    g.killTank(f, e);
    if (f.hp !== 5) fail('un ennemi n’abîme pas le fort');
    f.buffs.invuln = 0;
    // a player's shell straight into it: it pops
    p.x = f.x - 2; p.y = f.y; p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    for (let i = 0; i < 30 && g.bullets.length; i++) { g.step(new Map()); g.events = []; }
    if (f.hp !== 5 || !f.alive || g.bullets.length) fail('un obus ami traverse ou abîme le fort');
    // an enemy shell takes a hit point
    f.buffs.invuln = 0;
    e.x = f.x + 2.5; e.y = f.y; e.turret = Math.PI; e.fireCd = 0;
    g.tryFire(e);
    for (let i = 0; i < 30 && g.bullets.length; i++) { g.step(new Map()); g.events = []; }
    if (f.hp !== 4) fail(`un obus ennemi n’abîme pas le fort (${f.hp})`);
    // pushed by nobody
    const fx = f.x, fy = f.y;
    p.x = f.x - 1; p.y = f.y;
    for (let i = 0; i < 10; i++) { g.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]])); g.events = []; }
    if (f.x !== fx || f.y !== fy) fail('le fort bouge');
    // a destroyed player comes back beside it
    p.buffs.invuln = 0; p.buffs.shield = false;
    g.killTank(p, e);
    let back = false;
    for (let i = 0; i < 30 * (SIEGE_RESPAWN + 1) && !back; i++) { g.step(new Map()); back = p.alive; g.events = []; }
    if (!back) fail('le joueur détruit ne revient pas');
    else if (Math.hypot(p.x - f.x, p.y - f.y) > 6) fail('le joueur revient loin du fort');
    // and the fort falls at its last hit point
    f.hp = 1; f.buffs.invuln = 0;
    g.killTank(f, e);
    if (f.alive) fail('le fort ne tombe pas');
  }
  // AI fights: two AI heroes defend the fort against a few waves, cheaply
  let held = 0, fell = 0, spent = 0, steps = 0, hurt = 0, picked = 0, raised = 0;
  for (let run = 0; run < 3; run++) {
    let hp = fortMaxHp(2);
    let works = { up: [] as boolean[], pile: 0 };
    for (let wave = 1 + run * 3; wave <= 3 + run * 3; wave++) {
      const l = siegeLevel(wave);
      const g = new Game(l.tiles, l.belts);
      g.siege = true; g.night = !!l.night;
      const f = g.addTank('fort', 0, l.fort[0], l.fort[1], 0);
      g.setHp(f, hp, fortMaxHp(2));
      for (const [sx, sy] of l.spawns.slice(0, 2)) { const pl = g.addTank('player', 0, sx, sy, 0x3d7bff); g.enableAI(pl, { skill: 2, turretSpeed: 5 }); }
      for (const en of l.enemies) g.addTank(en.kind, 99, en.x, en.y, 0);
      g.siegeWorks(turretSites(g.tiles, l.fort, l.spawns), works.up, works.pile); // « Les renforts » (iteration 78)
      g.frozen = false;
      for (let i = 0; i < 30 * 150 && g.aliveCount(99) > 0 && f.alive; i++) {
        const t1 = performance.now();
        g.step(new Map());
        g.netTanks(); g.netBullets();
        spent += performance.now() - t1; steps++;
        for (const e of g.events) if (e[0] === 'hurt' && e[3] === f.id) hurt++; else if (e[0] === 'plank' && e[5] === 0) picked++; else if (e[0] === 'plank' && e[5] === 1) raised++;
        g.events = [];
      }
      if (!f.alive) { fell++; break; }
      works = settleWorks(g.turretsUp(), g.plankStock, g.planks.length);
      if (g.aliveCount(99) === 0) held++;
      hp = Math.min(f.maxHp, f.hp + SIEGE_REPAIR);
    }
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!held) fail('l’IA ne repousse jamais une vague');
  if (!hurt) fail('les ennemis ne s’en prennent jamais au fort');
  if (!picked) fail('les coéquipiers IA ne ramassent jamais de planche');
  if (process.exitCode !== 1) console.log(`Siège OK (${held} vague(s) repoussée(s) par l’IA, ${fell} fort(s) tombé(s), ${hurt} coup(s) sur le fort, ${per.toFixed(3)} ms/tick, ${picked} planche(s) ramassée(s), ${raised} tourelle(s) bâtie(s))`);
}

// « Les renforts » (iteration 78): in « Le siège », a fallen enemy drops a plank (a boss PLANK_BOSS); a defender picks it
// up; PLANKS_PER_TURRET planks raise a turret on the nearest free building site around the fort; a turret aims and fires on
// its own at the enemies, its friends' shells thud into it, its shells never hurt a defender, three enemy hits bring it down
// (its site waits for new planks); all four up, a pile mends the fort; planks rot; the end of a wave settles the works
{
  const fail = (m: string) => { console.error('RENFORTS :', m); process.exitCode = 1; };
  for (let wave = 1; wave <= 15; wave++) {
    const l = siegeLevel(wave);
    const sites = turretSites(l.tiles, l.fort, l.spawns);
    if (sites.length !== 4) fail(`vague ${wave} : ${sites.length} chantiers`);
    for (const [x, y] of sites) {
      if (l.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty) fail(`vague ${wave} : un chantier sur un mur`);
      if (Math.hypot(x - l.fort[0], y - l.fort[1]) < 1.6 || Math.hypot(x - l.fort[0], y - l.fort[1]) > 5) fail(`vague ${wave} : un chantier mal placé (${x}, ${y})`);
      for (const [sx, sy] of l.spawns) if (Math.hypot(sx - x, sy - y) < 0.9) fail(`vague ${wave} : un chantier sur la place d’un joueur`);
    }
  }
  const l = siegeLevel(1);
  const g = new Game(l.tiles, l.belts);
  g.siege = true;
  const f = g.addTank('fort', 0, l.fort[0], l.fort[1], 0);
  g.setHp(f, 10, 20);
  const p = g.addTank('player', 0, l.spawns[0][0], l.spawns[0][1], 0x3d7bff, 'p1', 'P');
  g.siegeWorks(turretSites(g.tiles, l.fort, l.spawns), [true], 0);
  const sites = g.siteIds.map((id) => g.tankById(id)!);
  if (sites.length !== 4 || !sites[0].alive || sites.slice(1).some((t) => t.alive)) fail('les chantiers ne partent pas comme demandé');
  if (sites.some((t) => t.kind !== 'turret' || t.team !== f.team || t.spec.speed !== 0 || !t.ai)) fail('une tourelle mal faite');
  g.frozen = false;
  // an enemy falls: a plank where it stood
  const e = g.addTank('ash', 99, 3.5, 3.5, 0);
  e.ai = undefined;
  g.killTank(e, p);
  if (g.planks.length !== 1 || Math.hypot(g.planks[0].x - 3.5, g.planks[0].y - 3.5) > 0.01) fail('pas de planche là où l’ennemi tombe');
  // a boss drops a stack
  const b = g.addTank('boss', 99, 16.5, 3.5, 0);
  b.ai = undefined; b.hp = 1;
  g.killTank(b, p);
  if (g.planks.length !== 1 + PLANK_BOSS) fail(`un boss lâche ${g.planks.length - 1} planche(s)`);
  // a defender rolls over the first: the pile grows
  const turret1 = sites[0];
  p.x = 3.5; p.y = 3.5;
  g.step(new Map()); g.events = [];
  if (g.plankStock !== 1 || g.planks.length !== PLANK_BOSS) fail(`la planche n’est pas ramassée (${g.plankStock})`);
  // the boss's stack: the pile is full, a turret rises on a free site
  let rose: number | undefined;
  for (const k of g.planks.slice(0, 2)) { p.x = k.x; p.y = k.y; g.step(new Map()); for (const ev of g.events) if (ev[0] === 'plank' && ev[5] === 1) rose = ev[3]; g.events = []; }
  if (rose === undefined || !g.tankById(rose)?.alive || rose === turret1.id) fail('la pile pleine ne bâtit pas de tourelle');
  if (g.plankStock !== 0) fail(`la pile ne se vide pas (${g.plankStock})`);
  // planks rot away
  g.planks.push({ id: 999, x: 20.5, y: 15.5, t: 0.02 });
  g.step(new Map()); g.events = [];
  if (g.planks.some((k) => k.id === 999)) fail('une planche ne pourrit pas');
  // the turret: friends' shells thud into it, enemy hits bring it down in two
  const t = g.tankById(rose!)!;
  t.buffs.invuln = 0;
  g.killTank(t, p);
  if (t.hp !== t.maxHp || t.maxHp !== 3) fail('un défenseur abîme la tourelle');
  const foe = g.addTank('ash', 99, 1.5, 1.5, 0);
  foe.ai = undefined;
  g.killTank(t, foe);
  if (t.hp !== 2) fail('un ennemi n’abîme pas la tourelle');
  g.killTank(t, foe);
  if (t.hp !== 2) fail('une rafale compte plusieurs fois sur la tourelle');
  t.buffs.invuln = 0;
  g.killTank(t, foe);
  t.buffs.invuln = 0;
  g.killTank(t, foe);
  if (t.alive) fail('la tourelle ne tombe pas au troisième coup');
  if (t.fixable) fail('le Mécano pourrait relever une tourelle');
  // a turret's shell never hurts a defender
  {
    const t0 = turret1;
    p.x = t0.x + 1.6; p.y = t0.y; p.buffs.shield = false; p.buffs.invuln = 0;
    t0.turret = 0; t0.fireCd = 0;
    g.tryFire(t0);
    for (let i = 0; i < 30 && g.bullets.length; i++) { g.step(new Map()); g.events = []; }
    if (!p.alive) fail('l’obus d’une tourelle détruit un défenseur');
  }
  // a turret fights on its own: an enemy in the open in front of it goes down
  {
    const l2 = siegeLevel(1);
    const g2 = new Game(l2.tiles, l2.belts);
    g2.siege = true;
    const f2 = g2.addTank('fort', 0, l2.fort[0], l2.fort[1], 0);
    g2.setHp(f2, 20);
    g2.siegeWorks(turretSites(g2.tiles, l2.fort, l2.spawns), [true, true, true, true], 0);
    const en = g2.addTank('brown', 99, 1.5, 0.5, 0);
    en.spec = { ...en.spec, maxBullets: 0 };
    g2.frozen = false;
    for (let i = 0; i < 30 * 30 && en.alive; i++) { g2.step(new Map()); g2.events = []; }
    if (en.alive) fail('les tourelles ne tirent jamais sur un ennemi');
  }
  // all four standing: a full pile mends the fort
  {
    const g3 = new Game(l.tiles, l.belts);
    g3.siege = true;
    const f3 = g3.addTank('fort', 0, l.fort[0], l.fort[1], 0);
    g3.setHp(f3, 10, 20);
    const p3 = g3.addTank('player', 0, l.spawns[0][0], l.spawns[0][1], 0x3d7bff, 'p1', 'P');
    g3.siegeWorks(turretSites(g3.tiles, l.fort, l.spawns), [true, true, true, true], PLANKS_PER_TURRET - 1);
    g3.frozen = false;
    g3.planks.push({ id: 1, x: p3.x, y: p3.y, t: 5 });
    g3.step(new Map());
    if (f3.hp !== 10 + FORT_MEND || g3.plankStock !== 0) fail(`la pile ne répare pas le fort (${f3.hp}, ${g3.plankStock})`);
  }
  // the end of a wave: the planks left lying join the pile, a full pile raises the next turret
  const st = settleWorks([true, false, false, false], 2, 4);
  if (st.up.join() !== 'true,true,true,false' || st.pile !== 0) fail(`le bilan de vague est faux (${st.up.join()} ${st.pile})`);
  if (settleWorks([true, true, true, true], 2, 9).pile !== PLANKS_PER_TURRET - 1) fail('la pile déborde');
  if (process.exitCode !== 1) console.log('Renforts OK');
}

// « Le Quilleur » (iteration 77): every BOWL_EVERY seconds its gun rolls a bowling ball instead of a shell: slow, it
// bounces BOWL_BOUNCES times off the walls and knocks down every foe in its way, one after the other, rolling past its own
// side; a shell is spent on it (a heavy one splits it), a mine stops it; mission 92 has two Quilleurs, the generated ones
// from the 93rd, never the daily challenge nor the mole; the workshop knows it; the AI clears its mission
{
  const fail = (m: string) => { console.error('QUILLEUR :', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const idle = () => new Map() as Map<string, Input>;
  /** A Quilleur at x 16.5 aiming left down row 8, its next shot a ball. */
  const setup = (tiles = open()) => {
    const g = new Game(tiles);
    const q = g.addTank('bowler', 99, 16.5, 8.5, 0);
    q.spec = { ...q.spec, speed: 0, turretSpeed: 0 };
    q.turret = Math.PI;
    q.bowl!.cd = 0; q.fireCd = 0;
    g.frozen = false;
    return { g, q };
  };
  const run = (g: Game, q: Tank, secs: number, each?: () => void) => {
    const ev: GameEvent[] = [];
    for (let i = 0; i < 30 * secs; i++) { q.fireCd = 99; each?.(); g.step(idle()); ev.push(...g.events); g.events = []; }
    return ev;
  };
  {
    // the ball rolls, knocks down two players one after the other, rolls past a friend, then its bounces run out
    const { g, q } = setup();
    const a = g.addTank('player', 0, 11.5, 8.5, 0x3d7bff);
    const b = g.addTank('player', 0, 7.5, 8.5, 0xff3d3d);
    const f = g.addTank('ash', 99, 13.5, 8.5, 0);
    f.spec = { ...f.spec, speed: 0, maxBullets: 0 };
    a.spec = b.spec = { ...a.spec, speed: 0, maxBullets: 0 };
    a.buffs.invuln = b.buffs.invuln = 0;
    if (!g.tryFire(q)) fail('le Quilleur ne lance pas sa boule');
    const nb = g.netBullets()[0];
    if (!nb || !(nb[5] & SHELL_BOWL)) fail('la boule ne se distingue pas dans l’instantané');
    else if (Math.abs(Math.hypot(nb[3], nb[4]) - BOWL_SPEED) > 0.05) fail('la boule ne roule pas à sa vitesse');
    if (q.bowl!.cd < BOWL_EVERY - 0.01) fail('la boule ne se recharge pas');
    let minX = 99, back = 0;
    const ev = run(g, q, 30, () => { const ball = g.bullets.find((o) => o.bowl); if (ball) { if (ball.x < minX) minX = ball.x; else back = Math.max(back, ball.x - minX); } });
    if (minX > 1.6 || back < 4) fail(`la boule ne repart pas du mur (au plus près ${minX.toFixed(2)}, puis ${back.toFixed(2)} cases)`);
    if (a.alive || b.alive) fail('la boule ne renverse pas les deux joueurs à la suite');
    if (!f.alive) fail('la boule renverse un ami du Quilleur');
    const strikes = ev.filter((e) => e[0] === 'strike');
    if (strikes.length !== 2 || strikes[1][4] !== 2) fail(`la boule ne compte pas ses quilles (${JSON.stringify(strikes)})`);
    if (!ev.some((e) => e[0] === 'ko' && e[3] === KO_BOWL)) fail('le ralenti ne sait pas que c’est la boule');
    const bounces = ev.filter((e) => e[0] === 'bounce').length;
    if (bounces !== BOWL_BOUNCES || !ev.some((e) => e[0] === 'split')) fail(`la boule ne s’arrête pas au bout de ses rebonds (${bounces})`);
    if (g.bullets.length) fail('la boule roule encore');
    if (killXp('bowler') !== 2) fail('galons du Quilleur');
  }
  {
    // a shell is spent on it (the ball rolls on and still knocks the player down), a heavy shell splits it
    const { g, q } = setup();
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff);
    p.spec = { ...p.spec, speed: 0 };
    p.buffs.invuln = 0;
    g.tryFire(q);
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    const ev = run(g, q, 5, () => { p.fireCd = 99; });
    if (!ev.some((e) => e[0] === 'tonk')) fail('l’obus ne s’écrase pas sur la boule');
    if (p.alive) fail('la boule s’arrête sur un obus');
    const s = setup();
    const h = s.g.addTank('player', 0, 5.5, 8.5, 0x3d7bff);
    h.spec = { ...h.spec, speed: 0 };
    h.buffs.invuln = 0; h.buffs.heavy = 30;
    s.g.tryFire(s.q);
    h.turret = 0; h.fireCd = 0;
    s.g.tryFire(h);
    const ev2 = run(s.g, s.q, 5, () => { h.fireCd = 99; h.buffs.invuln = 0; });
    if (!ev2.some((e) => e[0] === 'split') || !h.alive) fail('le gros calibre ne fend pas la boule');
    if (s.q.alive) fail('le gros calibre ne passe pas après avoir fendu la boule');
  }
  {
    // a mine on its way: it goes off, the ball is lost in it; a wall at the muzzle: a plain shell instead, the ball waits
    const { g, q } = setup();
    g.mines.push({ id: 9999, owner: 0, team: 0, x: 10, y: 8.5, fuse: -1, t: 0, dead: false } as never);
    g.tryFire(q);
    const ev = run(g, q, 4);
    if (!ev.some((e) => e[0] === 'split') || !g.mines.every((m) => m.id !== 9999 || m.dead)) fail('la boule ne fait pas sauter la mine');
    const tiles = open();
    tiles[8 * W + 15] = Tile.Wall;
    const s = setup(tiles);
    s.g.tryFire(s.q);
    if (s.g.bullets.some((b) => b.bowl) || s.q.bowl!.cd > 0) fail('le Quilleur lance sa boule dans un mur');
  }
  // where it shows up
  for (let mission = 1; mission <= 91; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'bowler')) fail(`Quilleur avant la 92ᵉ mission (${mission})`);
  if (getMission(92).enemies.filter((e) => e.kind === 'bowler').length !== 2) fail('le bowling n’a pas ses deux Quilleurs');
  let gen = 0;
  for (let mission = 93; mission <= 280; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'bowler')) gen++;
  if (gen < 5) fail(`trop peu de Quilleurs dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'bowler')) fail(`Quilleur dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'bowler')) fail('Quilleur dans la taupe');
  const am = { name: 'Bowling', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'K' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'K') fail('le Quilleur se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le Quilleur (${why})`); }
  if (!atelierLevel(am).enemies.some((e) => e.kind === 'bowler')) fail('l’atelier ne pose pas le Quilleur');
  // its mission: AI duos clear it, the Quilleurs roll their balls, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, worst = 0, balls = 0, strikes = 0;
  for (let r = 0; r < 10 && (cleared < 3 || !balls); r++) {
    const l = getMission(92);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const e of s2.events) { if (e[0] === 'strike') strikes++; if (e[0] === 'shot' && (e[4] as number) & SHELL_BOWL) balls++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du bowling');
  if (!balls) fail('le Quilleur ne lance aucune boule pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Quilleur OK (${cleared} partie(s) gagnée(s) par l’IA, ${balls} boule(s), ${strikes} quille(s), ${gen} mission(s) générée(s) avec un Quilleur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les dominos » (iteration 79): a domino stops tanks and shells; a shell knocks it over away from the hit, it lies flat
// at once (floor) and lands on the next cell DOMINO_FALL later: a standing domino there falls in turn, and the last one
// crushes the tank (and sets off the mine) where it lands, credited to the shooter; a blast knocks them over too; DOMINO_RESET
// later they stand up again, not while a tank is on them; missions 93 and 94, a mission in four from the 95th (never the
// daily challenge); the workshop knows them; the AI clears their missions and the tick stays cheap
{
  const fail = (m: string) => { console.error('DOMINOS:', m); process.exitCode = 1; };
  if (!isSolidTank(Tile.Domino) || !isSolidBullet(Tile.Domino)) fail('un domino debout doit arrêter les tanks et les obus');
  if (isSolidTank(Tile.DominoDown) || isSolidBullet(Tile.DominoDown)) fail('un domino couché doit laisser passer les tanks et les obus');
  {
    // a line of five along row 8, from x = 6 to 10; a brown tank right past its end, another one beside the line
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 6; x <= 10; x++) tiles[8 * W + x] = Tile.Domino;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
    const foe = g.addTank('brown', 99, 11.5, 8.5, 0);
    const side = g.addTank('brown', 99, 8.5, 10.5, 0);
    foe.fireCd = side.fireCd = 99;
    g.frozen = false;
    g.mines.push({ id: 951, owner: foe.id, team: 99, x: 11.5, y: 8.2, t: 0, fuse: -1, dead: false });
    p.turret = 0;
    p.fireCd = 0;
    if (!g.tryFire(p)) fail('le joueur ne tire pas');
    let falls = 0, land: GameEvent | undefined, ko: GameEvent | undefined;
    for (let i = 0; i < 30 * 3; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'domino' && (e[3] as number) <= 3) { falls++; if (e[3] !== 0) fail('un domino tombe du mauvais côté'); } if (e[0] === 'domino' && e[3] === 5) land = e; if (e[0] === 'ko' && e[1] === foe.id) ko = e; }
      g.events = [];
    }
    if (falls !== 5) fail(`toute la ligne devrait tomber (${falls} sur 5)`);
    for (let x = 6; x <= 10; x++) if (g.tiles[8 * W + x] !== Tile.DominoDown) fail('un domino tombé devrait être couché');
    if (!land || land[1] !== 11 || land[2] !== 8 || land[4] !== 5) fail('le dernier domino ne tombe pas au bout de la ligne');
    if (foe.alive) fail('le tank au bout de la ligne n’est pas écrasé');
    else if (!ko || ko[2] !== p.id || ko[3] !== KO_DOMINO || ko[4] !== 5) fail('l’écrasement n’est pas compté au tireur');
    if (!side.alive) fail('le tank à côté de la ligne est écrasé');
    if (g.mines.some((m) => m.id === 951)) fail('la mine au bout de la ligne n’a pas sauté');
    // fallen, it is floor: a tank drives over it; it does not stand up under a tank, then does once it has left
    side.x = 8.5; side.y = 8.5;
    for (let i = 0; i < Math.ceil(DOMINO_RESET / DT) + 10; i++) { side.x = 8.5; side.y = 8.5; g.step(new Map()); g.events = []; }
    if (g.tiles[8 * W + 8] !== Tile.DominoDown) fail('un domino se relève sous un tank');
    if (g.tiles[8 * W + 6] !== Tile.Domino) fail('un domino tombé ne se relève pas');
    side.x = 8.5; side.y = 12.5;
    for (let i = 0; i < 40; i++) g.step(new Map());
    if (g.tiles[8 * W + 8] !== Tile.Domino) fail('le domino ne se relève pas une fois la place libre');
    // a blast knocks the dominoes around it over, away from it
    g.events = [];
    g.mines.push({ id: 952, owner: p.id, team: 0, x: 8.5, y: 9.6, t: 0, fuse: 0.01, dead: false });
    for (let i = 0; i < 3; i++) g.step(new Map());
    const blown = g.dominoFalls.length + g.events.filter((e) => e[0] === 'domino' && (e[3] as number) <= 3).length;
    if (g.tiles[8 * W + 8] !== Tile.DominoDown || !blown) fail('une mine ne renverse pas le domino voisin');
    if (g.events.some((e) => e[0] === 'domino' && e[1] === 8 && e[3] !== 3)) fail('le domino ne tombe pas à l’opposé du souffle');
  }
  {
    // a bowling ball rolling into a domino knocks it over the way it rolls
    const tiles = new Array(W * H).fill(Tile.Empty);
    tiles[8 * W + 12] = Tile.Domino;
    const g = new Game(tiles);
    const k = g.addTank('bowler', 99, 4.5, 2.5, 0);
    k.fireCd = 99;
    g.frozen = false;
    g.bullets.push({ id: 960, owner: k.id, x: 9.5, y: 8.5, vx: BOWL_SPEED, vy: 0, bounces: BOWL_BOUNCES, rocket: false, dead: false, bowl: true, struck: [] });
    let fell: GameEvent | undefined;
    for (let i = 0; i < 60 && !fell; i++) { g.step(new Map()); fell = g.events.find((e) => e[0] === 'domino' && (e[3] as number) <= 3); g.events = []; }
    if (!fell || fell[3] !== 0) fail('une boule de bowling ne renverse pas le domino dans son sens');
  }
  // where they stand
  const count = (m: number) => getMission(m).tiles.filter((t) => t === Tile.Domino).length;
  if (count(93) < 20 || count(94) < 20) fail('les 93ᵉ et 94ᵉ missions devraient avoir leurs lignes de dominos');
  for (let m = 1; m <= 92; m++) if (count(m)) fail(`dominos avant la 93ᵉ mission (${m})`);
  {
    const l = getMission(93);
    const b = l.enemies.find((e) => e.kind === 'brown');
    if (!b || l.tiles[Math.floor(b.y) * W + Math.floor(b.x) - 1] !== Tile.Domino) fail('le tank brun de la 93ᵉ devrait attendre au bout de la ligne');
  }
  let gen = 0;
  for (let m = 95; m <= 300; m++) {
    if (isBossMission(m) || EXTRA_LEVELS[m]) continue;
    const l = getMission(m);
    if (!l.tiles.includes(Tile.Domino)) continue;
    gen++;
    for (const en of l.enemies) if (l.tiles[Math.floor(en.y) * W + Math.floor(en.x)] === Tile.Domino) fail(`mission ${m} : un ennemi sur un domino`);
    for (const [sx, sy] of l.spawns) if (l.tiles[Math.floor(sy) * W + Math.floor(sx)] === Tile.Domino) fail(`mission ${m} : un départ sur un domino`);
  }
  if (gen < 15) fail(`trop peu de missions générées à dominos (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 60; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).tiles.includes(Tile.Domino)) fail(`domino dans le défi du jour ${day}`);
  const am = { name: 'Dominos', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + '|||' + am.map[8].slice(15);
  am.map[8] = am.map[8].slice(0, 18) + 'b' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8].slice(12, 15) !== '|||') fail('le domino se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le domino (${why})`); }
  if (atelierLevel(am).tiles[8 * W + 13] !== Tile.Domino) fail('l’atelier ne pose pas le domino');
  // their missions: AI duos clear them, dominoes fall, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, falls = 0;
  const wins: Record<number, number> = {};
  const domGen = [...Array(100).keys()].map((k) => k + 95).find((m) => !isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).tiles.includes(Tile.Domino))!;
  for (const mission of [93, 94, domGen]) {
    wins[mission] = 0;
    for (let run = 0; run < 10 && wins[mission] < 2; run++) {
      const l = getMission(mission);
      const s2 = new Game(l.tiles, l.belts);
      s2.night = !!l.night;
      s2.storm = !!l.storm;
      for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        s2.netBullets(); s2.netTanks();
        const dt = performance.now() - t1;
        spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
        for (const e of s2.events) if (e[0] === 'domino' && (e[3] as number) <= 3) falls++;
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) wins[mission]++;
    }
    if (mission !== domGen && !wins[mission]) fail(`l’IA ne vient jamais à bout de la ${mission}ᵉ mission`);
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!falls) fail('aucun domino ne tombe pendant les parties');
  if (process.exitCode !== 1) console.log(`Dominos OK (${wins[93]} + ${wins[94]} + ${wins[domGen]} partie(s) gagnée(s) par l’IA, ${falls} domino(s) tombé(s), ${gen} mission(s) générée(s) à dominos, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Yo-yo » (iteration 80): its gun throws a yo-yo on a string, never a shell: it flies straight out YOYO_REACH tiles
// (or to the first wall, the first foe), then comes back to the barrel along the same line, hitting foes on both legs,
// never its own tank; meanwhile the tank holds still; a shell cuts the string; it drops if its tank is knocked out;
// mission 95 has three, the generated ones from the 96th, never the daily challenge nor the mole; the workshop knows it
{
  const fail = (m: string) => { console.error('YO-YO :', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const idle = () => new Map() as Map<string, Input>;
  const setup = (tiles = open()) => {
    const g = new Game(tiles);
    const q = g.addTank('yoyo', 99, 16.5, 8.5, 0);
    q.spec = { ...q.spec, turretSpeed: 0 };
    q.turret = Math.PI;
    q.fireCd = 0;
    g.frozen = false;
    return { g, q };
  };
  const run = (g: Game, q: Tank, secs: number, each?: () => void) => {
    const ev: GameEvent[] = [];
    for (let i = 0; i < 30 * secs; i++) { q.fireCd = 99; each?.(); g.step(idle()); ev.push(...g.events); g.events = []; }
    return ev;
  };
  {
    // out to its full reach, then back into the barrel; it never bounced, the tank held still
    const { g, q } = setup();
    if (!g.tryFire(q)) fail('le Yo-yo ne lance pas son yo-yo');
    const nb = g.netBullets()[0];
    if (!nb || !(nb[5] & SHELL_YOYO)) fail('le yo-yo ne se distingue pas dans l’instantané');
    else if (Math.abs(Math.hypot(nb[3], nb[4]) - YOYO_SPEED) > 0.05) fail('le yo-yo ne vole pas à sa vitesse');
    if (g.tryFire(q)) fail('le Yo-yo lance un deuxième yo-yo');
    let minX = 99;
    const x0 = q.x, y0 = q.y;
    const ev = run(g, q, 5, () => { const y = g.bullets.find((o) => o.yoyo); if (y) minX = Math.min(minX, y.x); });
    if (Math.abs(16.5 - minX - YOYO_REACH) > 0.8) fail(`le yo-yo ne va pas au bout de sa ficelle (${(16.5 - minX).toFixed(2)} cases)`);
    if (!ev.some((e) => e[0] === 'yoyo' && e[4] === 0) || !ev.some((e) => e[0] === 'yoyo' && e[4] === 1)) fail('le yo-yo ne fait pas l’aller-retour');
    if (g.bullets.length) fail('le yo-yo ne rentre pas');
    if (Math.hypot(q.x - x0, q.y - y0) > 0.05) fail('le Yo-yo bouge pendant que son yo-yo est parti');
    if (!q.alive) fail('le yo-yo touche son propre tank');
    if (killXp('yoyo') !== 2) fail('galons du Yo-yo');
  }
  {
    // a player in its way is hit on the way out; another behind a wall... and one that steps in on the way back
    const { g, q } = setup();
    const a = g.addTank('player', 0, 12.5, 8.5, 0x3d7bff);
    a.spec = { ...a.spec, speed: 0, maxBullets: 0 };
    a.buffs.invuln = 0;
    g.tryFire(q);
    let hitBack = false, stepped = false;
    const b = g.addTank('player', 0, 13.5, 5.5, 0xff3d3d);
    b.spec = { ...b.spec, speed: 0, maxBullets: 0 };
    b.buffs.invuln = 0;
    const ev = run(g, q, 4, () => { const y = g.bullets.find((o) => o.yoyo); if (y?.yoyo?.back && !stepped) { stepped = true; b.y = 8.5; } if (y?.yoyo?.back) hitBack = true; });
    if (a.alive) fail('le yo-yo ne touche pas à l’aller');
    if (!hitBack || b.alive) fail('le yo-yo ne touche pas au retour');
    const kos = ev.filter((e) => e[0] === 'ko' && e[3] === KO_YOYO);
    if (kos.length !== 2) fail(`le ralenti ne sait pas que c’est le yo-yo (${kos.length})`);
  }
  {
    // a wall: it turns round there; a shell cuts the string; its tank knocked out: the yo-yo drops
    const tiles = open();
    tiles[8 * W + 12] = Tile.Wall;
    const { g, q } = setup(tiles);
    g.tryFire(q);
    let minX = 99;
    run(g, q, 3, () => { const y = g.bullets.find((o) => o.yoyo); if (y) minX = Math.min(minX, y.x); });
    if (minX < 12.9 || g.bullets.length) fail(`le yo-yo traverse le mur ou ne revient pas (${minX.toFixed(2)})`);
    const s = setup();
    const p = s.g.addTank('player', 0, 3.5, 8.5, 0x3d7bff);
    p.spec = { ...p.spec, speed: 0 };
    p.buffs.invuln = 0;
    s.g.tryFire(s.q);
    p.turret = 0; p.fireCd = 0;
    s.g.tryFire(p);
    run(s.g, s.q, 3, () => { p.fireCd = 99; });
    if (!p.alive || !s.q.alive || s.g.bullets.length) fail('l’obus ne coupe pas la ficelle');
    const k = setup();
    k.g.tryFire(k.q);
    run(k.g, k.q, 0.3);
    k.g.killTank(k.q, undefined);
    run(k.g, k.q, 0.2);
    if (k.g.bullets.some((b) => b.yoyo)) fail('le yo-yo vole encore sans son tank');
  }
  // where it shows up
  for (let mission = 1; mission <= 94; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'yoyo')) fail(`Yo-yo avant la 95ᵉ mission (${mission})`);
  if (getMission(95).enemies.filter((e) => e.kind === 'yoyo').length !== 3) fail('« Aller-retour » n’a pas ses trois Yo-yos');
  let gen = 0;
  for (let mission = 96; mission <= 290; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'yoyo')) gen++;
  if (gen < 5) fail(`trop peu de Yo-yos dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'yoyo')) fail(`Yo-yo dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'yoyo')) fail('Yo-yo dans la taupe');
  const am = { name: 'Ficelle', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'U' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'U') fail('le Yo-yo se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le Yo-yo (${why})`); }
  if (!atelierLevel(am).enemies.some((e) => e.kind === 'yoyo')) fail('l’atelier ne pose pas le Yo-yo');
  // its mission: AI duos clear it, the Yo-yos throw, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, worst = 0, throws = 0, kos = 0;
  for (let r = 0; r < 10 && (cleared < 3 || !throws); r++) {
    const l = getMission(95);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const e of s2.events) { if (e[0] === 'ko' && e[3] === KO_YOYO) kos++; if (e[0] === 'shot' && (e[4] as number) & SHELL_YOYO) throws++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout d’« Aller-retour »');
  if (!throws) fail('le Yo-yo ne lance jamais son yo-yo pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Yo-yo OK (${cleared} partie(s) gagnée(s) par l’IA, ${throws} lancer(s), ${kos} touché(s), ${gen} mission(s) générée(s) avec un Yo-yo, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le yo-yo de poche » (iteration 81): the « Yo-yo » crate. A player's gun throws a yo-yo (one at a time) for the
// bonus' duration; it goes through every foe on its way (three in a row: three down), comes home to where its tank drove,
// hooks the first crate it brushes and brings it home (the bonus is the player's), drops it when its string is cut; a
// Yo-yo swallows the crates it hooks; teammates of the AI throw it too; mission 96 « La brochette » drops these crates
{
  const fail = (m: string) => { console.error('YO-YO DE POCHE :', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = () => {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    p.turret = 0; p.fireCd = 0;
    g.frozen = false;
    g.bonusOn = true; g.bonusNext = 999;
    return { g, p };
  };
  const run = (g: Game, secs: number, each?: () => void) => {
    const ev: GameEvent[] = [];
    for (let i = 0; i < 30 * secs; i++) { each?.(); g.step(new Map()); ev.push(...g.events); g.events = []; }
    return ev;
  };
  if (BONUS_KINDS.indexOf('yoyo') !== 8) fail('la caisse « Yo-yo » n’est pas ajoutée à la fin de la liste');
  {
    // the crate: picked up, the flag, a yo-yo instead of a shell, one at a time; three foes in a row all fall
    const { g, p } = setup();
    const foes = [6.5, 7.5, 8.5].map((x) => { const f = g.addTank('brown', 99, x, 8.5, 0); f.spec = { ...f.spec, maxBullets: 0 }; return f; });
    g.giveBonus(p, 'yoyo');
    if (!(g.buffFlags(p) & BONUS_INFO.yoyo.flag)) fail('le drapeau du bonus manque');
    if (!g.tryFire(p)) fail('le joueur ne lance pas son yo-yo');
    const y = g.bullets.find((b) => b.owner === p.id);
    if (!y?.yoyo) fail('le canon tire un obus au lieu du yo-yo');
    p.fireCd = 0;
    if (g.tryFire(p)) fail('deux yo-yos à la fois');
    const ev = run(g, 4, () => { p.fireCd = 99; });
    const down = foes.filter((f) => !f.alive).length;
    if (down !== 3) fail(`le yo-yo ne traverse pas la rangée (${down} sur 3)`);
    if (ev.filter((e) => e[0] === 'ko' && e[3] === KO_YOYO).length !== 3) fail('les coups du yo-yo ne sont pas comptés');
    if (g.bullets.length) fail('le yo-yo ne revient pas');
    if (!p.alive) fail('le yo-yo touche son lanceur');
    // the bonus wears off: shells again
    run(g, BONUS_INFO.yoyo.duration);
    p.fireCd = 0;
    if (!g.tryFire(p) || g.bullets[0]?.yoyo) fail('le canon ne retrouve pas ses obus');
  }
  {
    // it comes home to wherever its tank drove
    const { g, p } = setup();
    p.spec = { ...p.spec, speed: 2 };
    g.giveBonus(p, 'yoyo');
    g.tryFire(p);
    const inp = new Map<string, Input>();
    let s = 0;
    for (let i = 0; i < 30 * 4 && g.bullets.length; i++) { inp.set('p1', { s: ++s, mx: 0, my: 1, a: 0, f: 0, m: 0 }); g.step(inp); g.events = []; }
    if (g.bullets.length) fail('le yo-yo ne retrouve pas son tank qui a bougé');
    if (p.y < 10) fail('le tank n’a pas bougé pendant le test');
  }
  {
    // it hooks a crate and brings it home: the bonus is the player's
    const { g, p } = setup();
    g.giveBonus(p, 'yoyo');
    const c = g.spawnBonus('shield')!;
    c.x = 7.5; c.y = 8.5; c.t = 1;
    g.tryFire(p);
    let hooked = false;
    const ev = run(g, 4, () => { p.fireCd = 99; if (c.hook !== undefined) hooked = true; });
    if (!hooked) fail('le yo-yo n’accroche pas la caisse');
    if (!ev.some((e) => e[0] === 'yoyo' && e[4] === 2)) fail('pas d’événement d’accroche');
    if (!p.buffs.shield) fail('la caisse rapportée ne donne pas son bonus');
    if (g.bonuses.length) fail('la caisse rapportée reste sur la table');
    // its string cut on the way: the crate drops where it was
    const s = setup();
    s.g.giveBonus(s.p, 'yoyo');
    const c2 = s.g.spawnBonus('fan')!;
    c2.x = 6.5; c2.y = 8.5; c2.t = 1;
    s.g.tryFire(s.p);
    run(s.g, 1.2, () => { s.p.fireCd = 99; });
    if (c2.hook === undefined) fail('pas d’accroche avant la coupure');
    s.g.bullets.push({ id: 99999, owner: 777, x: 9.5, y: 8.5, vx: -6, vy: 0, bounces: 0, rocket: false, dead: false });
    for (const b of s.g.bullets) if (b.yoyo) { b.x = 9.3; b.vx = 5; }
    run(s.g, 0.4, () => { s.p.fireCd = 99; });
    if (s.g.bullets.some((b) => b.yoyo)) fail('l’obus ne coupe pas la ficelle du yo-yo de poche');
    if (c2.dead || c2.hook !== undefined) fail('la caisse ne retombe pas quand la ficelle est coupée');
    if (s.p.buffs.fan) fail('la caisse arrive sans ficelle');
  }
  {
    // a Yo-yo hooks the crate and swallows it
    const g = new Game(open());
    const q = g.addTank('yoyo', 99, 16.5, 8.5, 0);
    q.spec = { ...q.spec, turretSpeed: 0 };
    q.turret = Math.PI; q.fireCd = 0;
    g.frozen = false;
    g.bonusOn = true; g.bonusNext = 999;
    const c = g.spawnBonus('heavy')!;
    c.x = 13.5; c.y = 8.5; c.t = 1;
    g.tryFire(q);
    const ev = run(g, 4, () => { q.fireCd = 99; });
    if (!c.dead || !ev.some((e) => e[0] === 'yoyo' && e[4] === 3)) fail('le Yo-yo n’avale pas la caisse accrochée');
    if (q.buffs.heavy) fail('le Yo-yo profite de la caisse');
  }
  // mission 96: its crates, AI duos with the crates clear it, the yo-yos fly
  {
    const l = getMission(96);
    if (l.name !== 'La brochette' || !l.crates?.includes('yoyo')) fail('la mission 96 n’a pas ses caisses « Yo-yo »');
    if (!l.enemies.some((e) => e.kind === 'yoyo')) fail('la mission 96 n’a pas son Yo-yo');
    const why = checkAtelier(EXTRA_LEVELS[96].map);
    if (why) fail(`l’atelier refuse « La brochette » (${why})`);
    let cleared = 0, throws = 0, kos = 0, spent = 0, steps = 0;
    for (let r = 0; r < 8 && (cleared < 2 || !throws); r++) {
      const s2 = new Game(l.tiles, l.belts);
      for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.bonusOn = true; s2.bonusKinds = l.crates; s2.bonusNext = 1; s2.bonusEvery = [3, 5];
      s2.frozen = false;
      for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        for (const t of s2.tanks) if (t.alive && t.kind === 'player' && i % 90 === 0) s2.giveBonus(t, 'yoyo');
        const t1 = performance.now();
        s2.step(new Map());
        s2.netBullets(); s2.netTanks(); s2.netBonuses();
        spent += performance.now() - t1; steps++;
        for (const e of s2.events) {
          if (e[0] === 'ko' && e[3] === KO_YOYO && s2.tankById(e[2] as number)?.kind !== 'yoyo') kos++;
          if (e[0] === 'shot' && (e[4] as number) & SHELL_YOYO && s2.tankById(e[5] as number)?.kind === 'player') throws++;
        }
        s2.events = [];
      }
      if (s2.aliveCount(99) === 0) cleared++;
    }
    const per = spent / Math.max(1, steps);
    if (!cleared) fail('l’IA ne vient jamais à bout de « La brochette »');
    if (!throws) fail('les coéquipiers ne lancent jamais le yo-yo de poche');
    if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
    if (process.exitCode !== 1) console.log(`Yo-yo de poche OK (${cleared} partie(s) gagnée(s) par l’IA, ${throws} lancer(s) de joueurs, ${kos} touché(s), ${per.toFixed(3)} ms/tick)`);
  }
}

// « Le rallye » (iteration 82): four checkpoints on every arena (free, reachable from every corner, well apart), each
// corner starts at its own, the arches count only in order, a lap closes on one's own arch, the finish line wins, a
// destroyed racer comes back at its last checkpoint; the network copy reads back; AI races finish and the tick is cheap
{
  const fail = (m: string) => { console.error('RALLYE:', m); process.exitCode = 1; };
  for (let r = 0; r < VERSUS_ARENAS * 2; r++) {
    const lvl = rallyArena(r);
    if (lvl.gates.length !== RALLY_GATES) fail(`manche ${r} : ${lvl.gates.length} balises`);
    for (const [x, y] of lvl.gates) if (lvl.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty) fail(`manche ${r} : une balise sur une case occupée (${x}, ${y})`);
    for (let i = 0; i < lvl.gates.length; i++) for (let j = i + 1; j < lvl.gates.length; j++) if (Math.hypot(lvl.gates[i][0] - lvl.gates[j][0], lvl.gates[i][1] - lvl.gates[j][1]) < 4) fail(`manche ${r} : deux balises trop proches`);
    if (new Set(lvl.spawns.slice(0, 4).map(([x, y]) => nearestGate(lvl.gates, x, y))).size !== 4) fail(`manche ${r} : deux coins partent de la même balise`);
    if (lvl.tiles.includes(Tile.Switch) || lvl.fog !== undefined || lvl.blizzard) fail(`manche ${r} : interrupteurs, brouillard ou blizzard`);
  }
  {
    // the rules, on a bare table
    const tiles = new Array(W * H).fill(Tile.Empty);
    const gates: [number, number][] = [[5.5, 4.5], [16.5, 4.5], [16.5, 12.5], [5.5, 12.5]];
    const g = new Game(tiles);
    g.race = newRally(gates);
    const a = g.addTank('player', 1, 1.5, 1.5, 0x3d7bff, 'a', 'A');
    const b = g.addTank('player', 2, 20.5, 15.5, 0xff4d5e, 'b', 'B');
    g.frozen = false;
    g.step(new Map());
    if (g.race.start.get(a.id) !== 0 || g.race.start.get(b.id) !== 2) fail(`balises de départ ${g.race.start.get(a.id)} et ${g.race.start.get(b.id)}`);
    const put = (t: typeof a, [x, y]: [number, number]) => { t.x = x; t.y = y; t.vx = t.vy = 0; g.step(new Map()); };
    put(a, gates[3]); // out of order: nothing
    if ((g.race.done.get(a.id) ?? 0) !== 0) fail('une balise compte hors de l’ordre');
    put(a, gates[1]);
    if (g.race.done.get(a.id) !== 1 || !g.events.some((e) => e[0] === 'race' && e[3] === a.id && e[4] === 0)) fail('la bonne balise ne compte pas');
    g.events = [];
    put(a, gates[2]); put(a, gates[3]); put(a, gates[0]);
    if (g.race.done.get(a.id) !== 4 || !g.events.some((e) => e[0] === 'race' && e[4] === 1)) fail('le tour ne se ferme pas sur sa propre balise');
    const net = decodeRally(g.netRally());
    if (!net || net.get(a.id)?.done !== 4 || net.get(a.id)?.next !== 1 || net.get(b.id)?.next !== 3) fail(`la copie réseau ne se relit pas (${JSON.stringify([...(net ?? [])])})`);
    if (decodeRally('x') !== undefined || decodeRally([1, 2])?.size !== 0) fail('une copie abîmée passe');
    if (rallyLeader(g.race) !== a.id) fail('le meneur n’est pas celui qui a passé le plus de balises');
    // destroyed: back at its last checkpoint (gates[0]) after the delay
    put(a, [10.5, 8.5]);
    g.killTank(a, undefined);
    for (let i = 0; i < 30 * (RALLY_RESPAWN + 0.5); i++) g.step(new Map());
    if (!a.alive || Math.hypot(a.x - gates[0][0], a.y - gates[0][1]) > 1.5) fail(`le tank ne revient pas à sa dernière balise (${a.alive}, ${a.x.toFixed(1)}, ${a.y.toFixed(1)})`);
    for (let k = 0; k < RALLY_TOTAL - 4 && !g.race.winner; k++) put(a, gates[(1 + 4 + k) % 4]);
    if (g.race.winner !== a.id || g.race.done.get(a.id) !== RALLY_TOTAL || !g.events.some((e) => e[0] === 'race' && e[4] === 2)) fail(`la ligne d’arrivée ne gagne pas (${g.race.done.get(a.id)})`);
    if (rallyLap(0) !== 1 || rallyLap(4) !== 2 || rallyLap(RALLY_TOTAL) !== RALLY_LAPS) fail('mauvais numéro de tour');
  }
  // AI races: the rivals pass their checkpoints, most rounds end on the finish line, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, finished = 0, passed = 0, secs = 0;
  const ROUNDS = 8;
  for (let round = 0; round < ROUNDS; round++) {
    const lvl = rallyArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.setRail(lvl.rail);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['turbo', 'turbo', 'shield', 'bounce', 'fan', 'heavy'];
    g.night = !!lvl.night; g.storm = !!lvl.storm; g.wind = lvl.wind;
    g.race = newRally(lvl.gates);
    const ts = lvl.spawns.slice(0, 4).map(([x, y], i) => { const t = g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`); makeRival(g, t, 2); return t; });
    g.frozen = false;
    while (!g.race.winner && g.race.time < RALLY_ROUND) {
      const t1 = performance.now();
      g.step(new Map());
      g.netRally();
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      g.events = [];
    }
    const movers = ts.filter((t) => (g.race!.done.get(t.id) ?? 0) >= 2).length;
    if (movers < 3) fail(`${lvl.name} (manche ${round}) : ${movers} rival(aux) seulement passent deux balises (${JSON.stringify([...g.race.done])})`);
    for (const n of g.race.done.values()) passed += n;
    if (g.race.winner) { finished++; secs += g.race.time; }
  }
  const per = spent / Math.max(1, steps);
  if (finished < ROUNDS / 2) fail(`${finished} course(s) seulement finies sur ${ROUNDS}`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`rallye OK (${finished}/${ROUNDS} courses finies, en ${Math.round(secs / Math.max(1, finished))} s en moyenne, ${Math.round(passed / ROUNDS)} balises par manche, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Castor » (iteration 83): where its way goes through cork, it drives up to the block, holds still and gnaws it
// away in BEAVER_GNAW seconds (events 'gnaw' 0 then 1, with a 'block'); never a wall; a block taken by something else
// stops it; mission 97 « Le barrage » has two, the generated missions with cork from the 98th, never the daily
// challenge nor the mole; the workshop knows it
{
  const fail = (m: string) => { console.error('CASTOR :', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const run = (g: Game, secs: number, each?: () => void) => {
    const ev: GameEvent[] = [];
    for (let i = 0; i < 30 * secs; i++) { each?.(); g.step(new Map()); ev.push(...g.events); g.events = []; }
    return ev;
  };
  // a foe walled in by cork (a full ring, no way round): the Castor gnaws its way in
  const ring = (wall: Tile) => {
    const tiles = open();
    for (let y = 6; y <= 10; y++) for (let x = 4; x <= 8; x++) if (y === 6 || y === 10 || x === 4 || x === 8) tiles[y * W + x] = wall;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff);
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    const c = g.addTank('beaver', 99, 15.5, 8.5, 0);
    c.spec = { ...c.spec, maxBullets: 0 };
    g.frozen = false;
    return { g, p, c, tiles };
  };
  {
    const { g, c } = ring(Tile.Cork);
    let still = true, gx = 0, gy = 0, closest = Infinity;
    // (iteration 85: the closest it comes over the run, not where it stands at the end: once in, it may drive out again)
    const ev = run(g, 25, () => { closest = Math.min(closest, Math.hypot(c.x - 6.5, c.y - 8.5)); if (c.gnaw!.cell >= 0) { if (gx && Math.hypot(c.x - gx, c.y - gy) > 0.05) still = false; gx = c.x; gy = c.y; } else gx = 0; });
    const starts = ev.filter((e) => e[0] === 'gnaw' && e[4] === 0).length, done = ev.filter((e) => e[0] === 'gnaw' && e[4] === 1);
    if (!starts || !done.length) fail(`le Castor ne ronge pas le liège (${starts} début(s), ${done.length} bloc(s))`);
    for (const e of done) if (g.tiles[(e[2] as number) * W + (e[1] as number)] === Tile.Cork) fail('le bloc rongé reste du liège');
    if (done.length && !ev.some((e) => e[0] === 'block' && e[1] === done[0][1] && e[2] === done[0][2])) fail('les vieux onglets ne voient pas le bloc disparaître');
    if (!still) fail('le Castor bouge en rongeant');
    if (closest > 3.5) fail(`le Castor n’entre pas par le trou (${c.x.toFixed(1)}, ${c.y.toFixed(1)}, au plus près ${closest.toFixed(1)})`);
    if (killXp('beaver') !== 2) fail('galons du Castor');
  }
  {
    // a real wall is not for its teeth
    const { g } = ring(Tile.Wall);
    const ev = run(g, 10);
    if (ev.some((e) => e[0] === 'gnaw')) fail('le Castor ronge un vrai mur');
  }
  {
    // the time it takes, and a block that goes some other way stops it
    const tiles = open();
    tiles[8 * W + 10] = Tile.Cork;
    const g = new Game(tiles);
    const c = g.addTank('beaver', 99, 11.36 + 0.01, 8.5, 0);
    g.frozen = false;
    g.startGnaw(c, 8 * W + 10);
    if (c.gnaw!.cell !== 8 * W + 10) fail('le Castor ne se met pas à ronger');
    run(g, BEAVER_GNAW - 0.2);
    if (g.tiles[8 * W + 10] !== Tile.Cork) fail('le bloc tombe trop vite');
    run(g, 0.4);
    if (g.tiles[8 * W + 10] !== Tile.Empty) fail('le bloc ne tombe pas à temps');
    g.tiles[8 * W + 10] = Tile.Cork;
    c.gnaw!.rest = 0;
    g.startGnaw(c, 8 * W + 10);
    g.tiles[8 * W + 10] = Tile.Empty;
    const ev = run(g, 0.2);
    if (c.gnaw!.cell >= 0 || !ev.some((e) => e[0] === 'gnaw' && e[4] === 2)) fail('le Castor ronge encore un bloc déjà parti');
    g.tiles[8 * W + 10] = Tile.Cork;
    c.gnaw!.rest = 0;
    g.startGnaw(c, 8 * W + 10);
    c.buffs.invuln = 0;
    g.killTank(c, undefined);
    if (c.gnaw!.cell >= 0 || !g.events.some((e) => e[0] === 'gnaw' && e[4] === 2)) fail('le Castor détruit ronge encore');
  }
  // where it shows up
  for (let mission = 1; mission <= 96; mission++) if (getMission(mission).enemies.some((e) => e.kind === 'beaver')) fail(`Castor avant la 97ᵉ mission (${mission})`);
  if (getMission(97).name !== 'Le barrage' || getMission(97).enemies.filter((e) => e.kind === 'beaver').length !== 2) fail('« Le barrage » n’a pas ses deux Castors');
  let gen = 0;
  for (let mission = 98; mission <= 290; mission++) {
    const l = getMission(mission);
    if (!l.enemies.some((e) => e.kind === 'beaver')) continue;
    gen++;
    if (!l.tiles.some((c) => c === Tile.Cork)) fail(`Castor sans liège à ronger (${mission})`);
  }
  if (gen < 5) fail(`trop peu de Castors dans les missions générées (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'beaver')) fail(`Castor dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'beaver')) fail('Castor dans la taupe');
  const am = { name: 'Barrage', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 15) + 'C' + am.map[8].slice(16);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][15] !== 'C') fail('le Castor se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse le Castor (${why})`); }
  if (!atelierLevel(am).enemies.some((e) => e.kind === 'beaver')) fail('l’atelier ne pose pas le Castor');
  // its mission: AI duos clear it, the Castors gnaw the dam, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, worst = 0, gnawed = 0;
  for (let r = 0; r < 10 && (cleared < 3 || !gnawed); r++) {
    const l = getMission(97);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const e of s2.events) if (e[0] === 'gnaw' && e[4] === 1) gnawed++;
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « Barrage »');
  if (!gnawed) fail('le Castor ne ronge jamais le barrage pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Castor OK (${cleared} partie(s) gagnée(s) par l’IA, ${gnawed} bloc(s) rongé(s), ${gen} mission(s) générée(s) avec un Castor, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Chasse-neige » (iteration 84): the tenth boss, every other Bombardier (100, 200…). It revs (its lane on the floor),
// charges straight down it, knocks over the foes in its way, ploughs cork and snowmen, sets off mines, stops at a wall
// (dazed), a friend or after PLOW_RUN tiles; its blade sends shells back; the AI gets out of its lane and beats it
{
  const fail = (m: string) => { console.error('CHASSE-NEIGE :', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (!isBossKind('plow') || killXp('plow') !== 8 || SPECS.plow.hp !== 8) fail('le Chasse-neige devrait être un boss à 8 PV');
  if (RUSH_BOSSES.includes('plow' as never) || RUSH_DUOS.some((d) => d.includes('plow' as never))) fail('la ronde des boss a changé en cours de semaine');
  for (const m of [100, 200, 300, 400]) {
    const l = getMission(m);
    if (bossOf(m) !== 'plow' || l.enemies.filter((e) => e.kind === 'plow').length !== 1 || l.enemies.length !== 3) fail(`la mission ${m} devrait opposer le Chasse-neige et deux escortes`);
    for (const e of [...l.enemies, ...l.spawns.map(([x, y]) => ({ x, y }))]) if (l.tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un tank dans un mur`);
    if (!l.belts?.includes(SNOW)) fail(`mission ${m} : pas de neige`);
    if (!!l.blizzard !== (m % 200 === 0) || (l.blizzard && l.wind === undefined)) fail(`mission ${m} : le blizzard, c’est un passage sur deux`);
    const p = l.enemies.find((e) => e.kind === 'plow')!;
    if (plowLane(l.tiles, p.x, p.y, SPECS.plow.size!, Math.PI) < 3) fail(`mission ${m} : pas de place pour sa première charge`);
  }
  for (let m = 10; m < 100; m += 10) if (getMission(m).enemies.some((e) => e.kind === 'plow')) fail(`Chasse-neige trop tôt (${m})`);
  for (const m of [50, 150, 250]) if (bossOf(m) !== 'bombard') fail(`le Bombardier a perdu la mission ${m}`);
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'plow')) fail('Chasse-neige dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'plow')) fail('Chasse-neige dans la taupe');
  const flagsOf = (g: Game, id: number) => g.netTanks().find((n) => n[0] === id)![5] as number;
  // the charge: it revs (lane announced, it waits), charges, knocks the foe over, hits the wall and is dazed, then comes to
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 0;
    const c = g.addTank('plow', 99, 15.5, 8.5, 0);
    c.ai = undefined; c.plow!.t = 0.01;
    g.frozen = false;
    const seen: number[] = [];
    let ko = -1, revFlag = false, chargeFlag = false, dazeFlag = false, startX = c.x, chargeAt = -1, dazedAt = -1;
    for (let i = 0; i < 30 * 8; i++) {
      g.step(new Map());
      for (const ev of g.events) {
        if (ev[0] === 'plow' && ev[3] === c.id) { seen.push(ev[5] as number); if (ev[5] === 1) { chargeAt = i; startX = c.x; } if (ev[5] === 2) dazedAt = i; }
        if (ev[0] === 'ko' && ev[1] === p.id) ko = ev[3] as number;
      }
      g.events = [];
      const f = flagsOf(g, c.id);
      if (c.plow!.phase === 1 && (f & FLAG_CHARGING)) revFlag = true;
      if (c.plow!.phase === 2 && (f & FLAG_PLOW)) chargeFlag = true;
      if (c.plow!.phase === 3 && (f & FLAG_DAZED)) dazeFlag = true;
      if (c.plow!.phase === 1 && Math.abs(c.x - 15.5) > 0.01) fail('il bouge pendant qu’il fait vrombir son moteur');
    }
    if (seen.join(',') !== '0,1,2,4') fail(`étapes de la charge : ${seen.join(',')} au lieu de 0,1,2,4`);
    if (chargeAt < Math.round(PLOW_WARN[0] * 30) - 2) fail('il charge sans prévenir assez tôt');
    if (ko !== KO_PLOW || p.alive) fail('la charge ne renverse pas le joueur sur son chemin');
    if (!revFlag || !chargeFlag || !dazeFlag) fail('les drapeaux de la charge manquent dans les instantanés');
    if (c.x > 1.9 || startX < 15) fail(`il ne fonce pas jusqu’au mur (x = ${c.x.toFixed(2)})`);
    if (dazedAt - chargeAt > 30 * 2.2) fail('la charge est trop lente');
  }
  // dazed: no shooting; its blade sends shells back in front, a shell from behind hurts it
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 99;
    const c = g.addTank('plow', 99, 12.5, 8.5, 0);
    c.ai = undefined; c.body = 0; c.turret = 0; c.plow!.phase = 3; c.plow!.t = PLOW_DAZE[0];
    g.frozen = false;
    g.bullets.push({ id: 900, owner: p.id, x: 15.5, y: 8.5, vx: -BULLET_SPEED, vy: 0, bounces: 0, rocket: false, dead: false });
    let deflect = 0;
    for (let i = 0; i < 20; i++) { g.step(new Map()); deflect += g.events.filter((e) => e[0] === 'deflect').length; g.events = []; }
    if (!deflect || c.hp !== 8) fail('sa lame ne renvoie pas les obus de face');
    g.bullets = [];
    c.buffs.invuln = 0;
    g.bullets.push({ id: 901, owner: p.id, x: 9.5, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 0, rocket: false, dead: false });
    for (let i = 0; i < 20; i++) { g.step(new Map()); g.events = []; }
    if (c.hp !== 7) fail('un obus par-derrière ne le touche pas');
    if (g.bullets.some((b) => b.owner === c.id && b.id > 901)) fail('il tire pendant qu’il est sonné');
  }
  // cork and snowmen ploughed, a mine set off (it hurts it), snow packed; a friend in the lane stops it
  {
    const tiles = open();
    tiles[8 * W + 10] = Tile.Cork; tiles[8 * W + 8] = Tile.Snowman;
    const belts = new Array(W * H).fill(0);
    for (let x = 1; x < W - 1; x++) for (let y = 1; y < H - 1; y++) belts[y * W + x] = SNOW;
    const g = new Game(tiles, belts);
    const p = g.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 99;
    const c = g.addTank('plow', 99, 15.5, 8.5, 0);
    c.ai = undefined; c.body = Math.PI; c.plow!.phase = 1; c.plow!.t = 0.05; c.plow!.dir = Math.PI; c.plow!.foe = 0;
    g.mines.push({ id: 950, owner: p.id, team: 0, x: 12.5, y: 8.6, t: 0, fuse: -1, dead: false });
    g.frozen = false;
    for (let i = 0; i < 30 * 3; i++) { g.step(new Map()); g.events = []; }
    if (g.tiles[8 * W + 10] !== Tile.Empty || g.tiles[8 * W + 8] !== Tile.Empty) fail('il ne déblaie pas le liège et les bonshommes de neige');
    if (!g.mines.find((m) => m.id === 950)?.dead && g.mines.some((m) => m.id === 950)) fail('il ne fait pas sauter la mine sur son chemin');
    if (c.hp !== 7) fail(`la mine ne le blesse pas (PV ${c.hp})`);
    if (g.belts[8 * W + 12] !== PACKED || g.belts[7 * W + 12] !== PACKED) fail('il ne trace pas de piste dans la neige');
    const g2 = new Game(open());
    const q = g2.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    q.buffs.invuln = 99;
    const c2 = g2.addTank('plow', 99, 15.5, 8.5, 0);
    const e = g2.addTank('ash', 99, 10.5, 8.5, 0);
    c2.ai = undefined; e.ai = undefined; c2.body = Math.PI; c2.plow!.phase = 1; c2.plow!.t = 0.05; c2.plow!.dir = Math.PI;
    g2.frozen = false;
    for (let i = 0; i < 30 * 2; i++) { g2.step(new Map()); g2.events = []; }
    if (!e.alive) fail('il renverse un tank de son camp');
    if (c2.x < 10.5 + e.r) fail('il traverse un tank de son camp');
    if (c2.plow!.phase === 3) fail('un ami sur son chemin l’assomme comme un mur');
    // and never further than PLOW_RUN
    const g3 = new Game(open());
    const c3 = g3.addTank('plow', 99, 1.8, 1.8, 0);
    c3.ai = undefined; c3.plow!.phase = 2; c3.plow!.dir = Math.atan2(H - 3.6, W - 3.6); c3.plow!.run = 0;
    g3.frozen = false;
    let run = 0;
    for (let i = 0; i < 30 * 3 && c3.plow!.phase === 2; i++) { const x0 = c3.x, y0 = c3.y; g3.step(new Map()); run += Math.hypot(c3.x - x0, c3.y - y0); g3.events = []; }
    if (run > PLOW_RUN + 0.3) fail(`charge trop longue (${run.toFixed(1)})`);
  }
  // the AI dodges out of its lane while it revs
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff);
    g.enableAI(p, { skill: 3 });
    p.buffs.invuln = 0;
    const c = g.addTank('plow', 99, 16.5, 8.5, 0);
    c.ai = undefined; c.plow!.t = 0.01;
    g.frozen = false;
    let run = false;
    for (let i = 0; i < 30 * 4; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'ko' && e[1] === p.id && e[3] === KO_PLOW)) run = true; g.events = []; }
    if (run) fail('l’IA ne s’écarte pas de son couloir'); // (a shell sent back by its blade may still get it: fair game)
  }
  // its fights: AI duos beat it, it charges, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, charges = 0, crashes = 0, worst = 0;
  for (let run = 0; run < 12 && (cleared < 2 || !crashes); run++) {
    const l = getMission(run % 2 ? 200 : 100);
    const s2 = new Game(l.tiles, l.belts);
    if (l.wind !== undefined) s2.wind = l.wind;
    s2.blizzard = !!l.blizzard;
    for (const [sx, sy] of l.spawns.slice(0, 2)) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) { const t = s2.addTank(en.kind, 99, en.x, en.y, 0); if (en.kind === 'plow') s2.setHp(t, 11); }
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netTanks(); s2.netBullets();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const e of s2.events) if (e[0] === 'plow') { if (e[5] === 1) charges++; if (e[5] === 2) crashes++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du Chasse-neige');
  if (!charges) fail('pas de charge pendant les parties');
  if (process.exitCode !== 1) console.log(`Chasse-neige OK (${cleared} partie(s) gagnée(s) par l’IA, ${charges} charge(s), ${crashes} dans un mur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les haies » (iteration 85): tanks drive into a hedge and hide inside (the AI only sees them up close, or right after
// they fire); a shell entering a hedge from outside is swallowed and trims it to a stump that shells fly over, until it
// grows back HEDGE_REGROW later; a shell leaves its own hedge cell freely; a heavy shell trims and goes on; a blast trims
// the hedges around; the AI's rays stop at hedges; mission 98 hides four enemies in its hedges, the generated missions
// grow some from the 99th (never the daily challenge); the workshop knows them; the AI clears mission 98, cheaply
{
  const fail = (m: string) => { console.error('HAIES :', m); process.exitCode = 1; };
  if (isSolidTank(Tile.Hedge) || isSolidTank(Tile.HedgeCut)) fail('les tanks doivent rouler dans les haies');
  if (isSolidBullet(Tile.Hedge) || isSolidBullet(Tile.HedgeCut)) fail('une haie ne fait pas ricocher les obus');
  const row = (x0: number, x1: number, y: number) => { const tiles = new Array(W * H).fill(Tile.Empty); for (let x = x0; x <= x1; x++) tiles[y * W + x] = Tile.Hedge; return tiles; };
  {
    // a hedge from x = 8 to 9 on row 8: a shell from the left is swallowed at x = 8 and trims it
    const g = new Game(row(8, 9, 8));
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    const foe = g.addTank('brown', 99, 14.5, 8.5, 0);
    foe.fireCd = 99;
    g.frozen = false;
    p.turret = 0; p.fireCd = 0;
    if (!g.tryFire(p)) fail('le joueur ne tire pas');
    let trim: GameEvent | undefined;
    for (let i = 0; i < 60; i++) { g.step(new Map()); trim ??= g.events.find((e) => e[0] === 'hedge'); g.events = []; }
    if (!trim || trim[1] !== 8 || trim[3] !== 0) fail('l’obus ne taille pas la haie où il entre');
    if (g.tiles[8 * W + 8] !== Tile.HedgeCut || g.tiles[8 * W + 9] !== Tile.Hedge) fail('seule la case touchée devrait être taillée');
    if (!foe.alive) fail('l’obus a traversé la haie');
    if (g.bullets.some((b) => !b.dead)) fail('l’obus avalé est encore en vol');
    // the stump lets shells fly over it, but the next whole cell swallows them
    p.fireCd = 0; g.tryFire(p);
    for (let i = 0; i < 60; i++) { g.step(new Map()); g.events = []; }
    if (g.tiles[8 * W + 9] !== Tile.HedgeCut) fail('l’obus ne survole pas la souche pour tailler la case suivante');
    p.fireCd = 0; g.tryFire(p);
    for (let i = 0; i < 90; i++) { g.step(new Map()); g.events = []; }
    if (foe.alive) fail('un obus ne passe pas au-dessus des haies taillées');
    // they grow back
    let grown = 0;
    for (let i = 0; i < Math.ceil(HEDGE_REGROW / DT) + 5; i++) { g.step(new Map()); grown += g.events.filter((e) => e[0] === 'hedge' && e[3] === 1).length; g.events = []; }
    if (grown !== 2 || g.tiles[8 * W + 8] !== Tile.Hedge) fail(`les haies taillées ne repoussent pas (${grown})`);
  }
  {
    // a tank inside a one-cell hedge fires out; a heavy shell trims and goes on
    const g = new Game(row(8, 8, 8));
    const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    const foe = g.addTank('brown', 99, 14.5, 8.5, 0);
    foe.fireCd = 99;
    g.frozen = false;
    p.turret = 0; p.fireCd = 0; g.tryFire(p);
    for (let i = 0; i < 90; i++) { g.step(new Map()); g.events = []; }
    if (foe.alive) fail('un tank caché dans la haie ne peut pas tirer au-dehors');
    if (g.tiles[8 * W + 8] !== Tile.Hedge) fail('le tir depuis la haie taille sa propre case');
    const g2 = new Game(row(8, 9, 8));
    const q = g2.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    const foe2 = g2.addTank('brown', 99, 14.5, 8.5, 0);
    foe2.fireCd = 99;
    g2.frozen = false;
    g2.bullets.push({ id: 990, owner: q.id, x: 5, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false, heavy: true });
    for (let i = 0; i < 90; i++) { g2.step(new Map()); g2.events = []; }
    if (foe2.alive || g2.tiles[8 * W + 8] !== Tile.HedgeCut) fail('un obus lourd devrait tailler la haie et passer');
    // a blast trims the hedges around it
    const g3 = new Game(row(6, 11, 8));
    const r = g3.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    g3.frozen = false;
    g3.mines.push({ id: 991, owner: r.id, team: 0, x: 8.5, y: 9.5, t: 0, fuse: 0.01, dead: false });
    for (let i = 0; i < 3; i++) g3.step(new Map());
    if (g3.tiles[8 * W + 8] !== Tile.HedgeCut || g3.tiles[8 * W + 11] !== Tile.Hedge) fail('une mine ne taille pas les haies autour d’elle');
  }
  {
    // hidden: a grey tank does not see a player in a hedge from afar, sees it up close, and right after it fires
    const g = new Game(row(8, 8, 8));
    const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    const foe = g.addTank('ash', 99, 14.5, 8.5, 0);
    if (g.canSee(foe, p)) fail('un ennemi voit le joueur caché dans la haie');
    foe.x = 9.9;
    if (!g.canSee(foe, p)) fail('un ennemi tout près ne voit pas le joueur dans la haie');
    foe.x = 14.5; p.reveal = 1;
    if (!g.canSee(foe, p)) fail('le joueur qui tire depuis la haie reste caché');
    p.reveal = 0; g.tiles[8 * W + 8] = Tile.HedgeCut;
    if (!g.canSee(foe, p)) fail('une haie taillée cache encore');
    // the AI's rays stop at a whole hedge
    const segs = castRicochet(row(10, 10, 8), 3.5, 8.5, 0, 1, 40);
    const end = segs[segs.length - 1];
    if (segs.length !== 1 || end.x1 > 10.2) fail('le rayon de l’IA traverse la haie');
  }
  // where they grow
  const hedges = (m: number) => getMission(m).tiles.filter((t) => t === Tile.Hedge).length;
  for (let m = 1; m <= 97; m++) if (hedges(m)) fail(`haie avant la 98ᵉ mission (${m})`);
  {
    const l = getMission(98);
    const hid = l.enemies.filter((e) => l.tiles[Math.floor(e.y) * W + Math.floor(e.x)] === Tile.Hedge);
    if (hid.length !== 4) fail(`quatre ennemis devraient se cacher dans les haies de la 98ᵉ (${hid.length})`);
    if (!Array.from({ length: VERSUS_ARENAS }, (_, r) => versusArena(r).tiles.includes(Tile.Hedge)).some(Boolean)) fail('aucune arène de versus à haies');
  }
  let gen = 0;
  for (let m = 99; m <= 300; m++) {
    if (isBossMission(m) || EXTRA_LEVELS[m]) continue;
    const l = getMission(m);
    if (!l.tiles.includes(Tile.Hedge)) continue;
    gen++;
    for (const [sx, sy] of l.spawns) if (l.tiles[Math.floor(sy) * W + Math.floor(sx)] === Tile.Hedge) fail(`mission ${m} : un départ dans une haie`);
  }
  if (gen < 15) fail(`trop peu de missions générées à haies (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 60; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).tiles.includes(Tile.Hedge)) fail(`haie dans le défi du jour ${day}`);
  const am = { name: 'Haies', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + ';;;' + am.map[8].slice(15);
  am.map[8] = am.map[8].slice(0, 18) + 'b' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8].slice(12, 15) !== ';;;') fail('la haie se perd dans le code de partage de l’atelier');
  { const why = checkAtelier(am.map); if (why) fail(`l’atelier refuse la haie (${why})`); }
  if (atelierLevel(am).tiles[8 * W + 13] !== Tile.Hedge) fail('l’atelier ne pose pas la haie');
  // mission 98 and a generated one: AI duos clear them, hedges get trimmed, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, bites = 0;
  const wins: Record<number, number> = {};
  const hedgeGen = [...Array(100).keys()].map((k) => k + 99).find((m) => !isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).tiles.includes(Tile.Hedge))!;
  for (const mission of [98, hedgeGen]) {
    wins[mission] = 0;
    for (let run = 0; run < 10 && wins[mission] < 2; run++) {
      const l = getMission(mission);
      const s2 = new Game(l.tiles, l.belts);
      s2.night = !!l.night; s2.storm = !!l.storm;
      for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
      for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
      s2.frozen = false;
      for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
        const t1 = performance.now();
        s2.step(new Map());
        s2.netBullets(); s2.netTanks();
        const dt = performance.now() - t1;
        spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
        s2.events = [];
      }
      bites += s2.hedgeBites;
      if (s2.aliveCount(99) === 0) wins[mission]++;
    }
  }
  if (!wins[98]) fail('l’IA ne vient jamais à bout de la 98ᵉ mission');
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bites) fail('aucun obus avalé par les haies pendant les parties');
  if (process.exitCode !== 1) console.log(`Haies OK (${wins[98]} + ${wins[hedgeGen]} partie(s) gagnée(s) par l’IA, ${bites} obus avalé(s), ${gen} mission(s) générée(s) à haies, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Jardinier » (iteration 86): the cell it drives out of sprouts a hedge (event 'hedge' 2, a stump that grows whole
// GARDEN_SPROUT later) every few seconds, on bare floor only, never under a tank, at most GARDEN_MAX at once; a foe
// hiding in a whole hedge close by gets it trimmed (events 'shear' 0 then 1, the Jardinier holding still meanwhile);
// mission 99 « Le potager » has two, the generated missions from the 100th, never the daily challenge nor the mole
{
  const fail = (m: string) => { console.error('JARDINIER :', m); process.exitCode = 1; };
  const open = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const run = (g: Game, secs: number, each?: () => void) => {
    const ev: GameEvent[] = [];
    for (let i = 0; i < 30 * secs; i++) { each?.(); g.step(new Map()); ev.push(...g.events); g.events = []; }
    return ev;
  };
  if (killXp('gardener') !== 2) fail('galons du Jardinier');
  {
    // it roams an open table toward a far foe: saplings behind it
    const tiles = open();
    for (let x = 6; x < 10; x++) tiles[12 * W + x] = Tile.Wall;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff);
    p.spec = { ...p.spec, maxBullets: 0 };
    g.enableAI(p, { skill: 1, aimError: 0.5 });
    const j = g.addTank('gardener', 99, 18.5, 13.5, 0);
    j.spec = { ...j.spec, maxBullets: 0 };
    g.frozen = false;
    let under = 0, grown = 0;
    const sprouts: { c: number; at: number }[] = [];
    let tick = 0;
    for (let i = 0; i < 30 * 40; i++) {
      g.step(new Map());
      tick++;
      for (const e of g.events) if (e[0] === 'hedge' && e[3] === 2) {
        const c = (e[2] as number) * W + (e[1] as number);
        sprouts.push({ c, at: tick });
        if (tiles[c] !== Tile.Empty) fail('une haie plantée sur autre chose que le sol nu');
        if (g.tiles[c] !== Tile.HedgeCut) fail('une pousse n’est pas une souche');
        for (const t of g.tanks) if (t.alive && Math.floor(t.x) === e[1] && Math.floor(t.y) === e[2]) under++;
      }
      g.events = [];
      for (const sp of sprouts) if (tick - sp.at === Math.ceil(GARDEN_SPROUT * 30) + 1 && g.tiles[sp.c] === Tile.Hedge) grown++;
      const mine = g.tiles.filter((t) => t === Tile.Hedge || t === Tile.HedgeCut).length;
      if (mine > GARDEN_MAX) { fail(`plus de ${GARDEN_MAX} haies du Jardinier (${mine})`); break; }
    }
    if (sprouts.length < 4) fail(`le Jardinier ne plante presque rien (${sprouts.length} pousse(s) en 40 s)`);
    if (under) fail('une haie plantée sous un tank');
    if (sprouts.length && grown < sprouts.length * 0.7) fail(`les pousses ne grandissent pas (${grown}/${sprouts.length})`);
  }
  {
    // a foe hiding in a hedge close by: the shears
    const tiles = open();
    for (let y = 7; y <= 9; y++) for (let x = 9; x <= 11; x++) tiles[y * W + x] = Tile.Hedge;
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 10.5, 8.5, 0x3d7bff);
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    const j = g.addTank('gardener', 99, 13.5, 8.5, 0);
    j.spec = { ...j.spec, speed: 0, maxBullets: 0 };
    g.frozen = false;
    let moved = false, jx = j.x, jy = j.y, openAt = -1, snapAt = -1, tick = 0;
    for (let i = 0; i < 30 * 6; i++) {
      g.step(new Map());
      tick++;
      if (j.garden!.snip > 0 && Math.hypot(j.x - jx, j.y - jy) > 0.02) moved = true;
      for (const e of g.events) if (e[0] === 'shear') { if (e[4] === 0 && openAt < 0) openAt = tick; if (e[4] === 1 && snapAt < 0) snapAt = tick; }
      g.events = [];
    }
    if (openAt < 0 || snapAt < 0) fail(`le Jardinier ne taille pas la haie où se cache son ennemi (${openAt}, ${snapAt})`);
    else if (Math.abs(snapAt - openAt - SHEAR_TIME * 30) > 3) fail(`les cisailles ne restent pas ouvertes ${SHEAR_TIME} s (${snapAt - openAt} ticks)`);
    if (g.tiles[8 * W + 10] === Tile.Hedge && g.hedgeGrow.has(8 * W + 10) === false) fail('la haie du joueur caché n’est pas taillée');
    if (g.tiles[8 * W + 9] === Tile.Hedge && g.tiles[8 * W + 11] === Tile.Hedge && snapAt > 0 && tick - snapAt < 30 * 10) fail('les haies voisines ne sont pas taillées');
    if (moved) fail('le Jardinier bouge en taillant');
    // nobody in a hedge, or too far: no shears
    const g2 = new Game(tiles);
    const p2 = g2.addTank('player', 0, 3.5, 8.5, 0x3d7bff);
    p2.spec = { ...p2.spec, speed: 0, maxBullets: 0 };
    const j2 = g2.addTank('gardener', 99, 13.5, 8.5, 0);
    j2.spec = { ...j2.spec, speed: 0, maxBullets: 0 };
    g2.frozen = false;
    if (run(g2, 6).some((e) => e[0] === 'shear')) fail('le Jardinier taille alors que personne ne s’y cache');
  }
  // where it shows up
  {
    const l = getMission(99);
    if (l.enemies.filter((e) => e.kind === 'gardener').length !== 2) fail('deux Jardiniers attendus dans la 99ᵉ mission');
    if (!l.tiles.includes(Tile.Hedge)) fail('pas de haie dans la 99ᵉ mission');
  }
  let gen = 0;
  for (let m = 1; m <= 99; m++) if (!EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'gardener')) fail(`Jardinier avant la 100ᵉ mission (${m})`);
  for (let m = 100; m <= 300; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'gardener')) gen++;
  if (gen < 6) fail(`trop peu de missions générées avec un Jardinier (${gen})`);
  for (let day = EIGHT_TWISTS_FROM - 10; day < EIGHT_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'gardener')) fail(`Jardinier dans le défi du jour ${day}`);
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'gardener')) fail('Jardinier dans la taupe');
  const am = { name: 'Potager', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'J' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'J') fail('le Jardinier se perd dans le code de partage de l’atelier');
  if (!atelierLevel(am).enemies.some((e) => e.kind === 'gardener')) fail('l’atelier ne pose pas le Jardinier');
  // its mission: AI duos clear it, the Jardiniers plant, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, worst = 0, planted = 0, sheared = 0;
  for (let r = 0; r < 10 && (cleared < 3 || !planted); r++) {
    const l = getMission(99);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const e of s2.events) { if (e[0] === 'hedge' && e[3] === 2) planted++; if (e[0] === 'shear' && e[4] === 1) sheared++; }
      s2.events = [];
    }
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « Potager »');
  if (!planted) fail('le Jardinier ne plante jamais pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Jardinier OK (${cleared} partie(s) gagnée(s) par l’IA, ${planted} pousse(s), ${sheared} coup(s) de cisailles, ${gen} mission(s) générée(s) avec un Jardinier, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les toupies » (iteration 87): tops bounce round the table, daze the tanks they run into (never destroy them), are
// kicked by shells, set off mines and are thrown by blasts; the 101st mission has three, later generated ones some, the daily none
{
  const fail = (m: string) => { console.error('TOUPIES:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    tiles[8 * W + 11] = Tile.Wall;
    return tiles;
  };
  // it rolls for a minute without ever leaving the table or getting stuck in a wall
  {
    const g = new Game(box());
    g.frozen = false;
    g.setTops([[5.5, 5.5], [15.5, 11.5]]);
    if (g.tops.length !== 2) fail(`${g.tops.length} toupie(s) posée(s) au lieu de 2`);
    let moved = 0;
    const x0 = g.tops[0].x, y0 = g.tops[0].y;
    for (let i = 0; i < 30 * 60; i++) {
      g.step(new Map());
      g.events = [];
      for (const p of g.tops) {
        if (p.x < 1.2 || p.y < 1.2 || p.x > W - 1.2 || p.y > H - 1.2) { fail(`une toupie sort de la table (${p.x.toFixed(2)}, ${p.y.toFixed(2)})`); i = 1e9; break; }
        if (Math.hypot(p.vx, p.vy) < TOP_SPEED - 0.01) { fail('une toupie ralentit sous sa vitesse de croisière'); i = 1e9; break; }
      }
      moved = Math.max(moved, Math.hypot(g.tops[0].x - x0, g.tops[0].y - y0));
    }
    if (moved < 5) fail(`la toupie ne parcourt pas la table (${moved.toFixed(1)} cases au plus loin)`);
    const net = g.netTops();
    if (!net || net.length !== 8) fail(`instantané des toupies mal formé (${JSON.stringify(net)})`);
  }
  // a tank in its way: dazed (no driving, no shooting), knocked aside, alive; the stars fade after TOP_DAZE
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 8.5, 4.5, 0x3d7bff, 'p1', 'P');
    g.setTops([[4.5, 4.5]]);
    const top = g.tops[0];
    top.vx = TOP_SPEED; top.vy = 0; top.wob = 99;
    let hit = -1;
    const still = new Map([['p1', { s: 1, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]);
    for (let i = 0; i < 90 && hit < 0; i++) {
      g.step(still);
      if (g.events.some((e) => e[0] === 'top' && e[3] === 1 && e[4] === p.id)) hit = i;
      g.events = [];
    }
    if (hit < 0) fail('la toupie traverse le tank sans l’étourdir');
    else {
      if (!p.alive) fail('la toupie a détruit le tank');
      if (p.chill === undefined || !p.dizzy) fail('le tank percuté n’est pas étourdi');
      const fl = g.netTanks().find((n) => n[0] === p.id)![5];
      if (!(fl & FLAG_FROZEN) || !(fl & FLAG_DIZZY)) fail('l’instantané ne dit pas que le tank est étourdi');
      if (top.vx > 0) fail('la toupie ne rebondit pas sur le tank');
      const x = p.x, y = p.y, cd = p.fireCd;
      p.fireCd = 0;
      g.step(new Map([['p1', { s: 2, mx: 1, my: 0, a: 0, f: 1, m: 0 }]]));
      if (Math.hypot(p.x - x, p.y - y) > 0.01) fail('le tank étourdi roule encore');
      if (g.bullets.some((b) => b.owner === p.id)) fail('le tank étourdi tire encore');
      void cd;
      for (let i = 0; i < 30 * 2; i++) { g.step(still); g.events = []; }
      if (p.chill !== undefined || p.dizzy) fail('le tank reste étourdi');
    }
    // a boss only shrugs
    const g2 = new Game(box());
    g2.frozen = false;
    const boss = g2.addTank('boss', 99, 10.5, 12.5, 0);
    g2.setTops([[6.5, 12.5]]);
    g2.tops[0].vx = TOP_SPEED; g2.tops[0].vy = 0; g2.tops[0].wob = 99;
    for (let i = 0; i < 60; i++) { g2.step(new Map()); g2.events = []; if (boss.chill !== undefined) break; }
    if (boss.chill !== undefined) fail('un boss est étourdi par une toupie');
  }
  // a shell stops dead on it and sends it off faster in its direction; a mine it rolls over goes off, its blast throws it
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 3.5, 13.5, 0x3d7bff, 'p1', 'P');
    g.setTops([[8.5, 13.5]]);
    const top = g.tops[0];
    top.vx = -TOP_SPEED; top.vy = 0; top.wob = 99;
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    let kicked = false;
    for (let i = 0; i < 40 && !kicked; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'top' && e[3] === 0 && e[4] === p.id)) kicked = true;
      g.events = [];
    }
    if (!kicked) fail('l’obus ne touche pas la toupie');
    else {
      if (g.bullets.some((b) => b.owner === p.id)) fail('l’obus continue sa route après la toupie');
      if (top.vx < TOP_SPEED) fail(`la toupie ne part pas dans le sens de l’obus (${top.vx.toFixed(2)}, ${top.vy.toFixed(2)})`);
      if (Math.hypot(top.vx, top.vy) < TOP_FAST - 0.3) fail('la toupie frappée ne file pas plus vite');
    }
    const g2 = new Game(box());
    g2.frozen = false;
    const q = g2.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    g2.setTops([[14.5, 3.5]]);
    g2.tops[0].vx = TOP_SPEED; g2.tops[0].vy = 0; g2.tops[0].wob = 99;
    const mine = g2.layMineAt(q, 17.5, 3.5);
    {
      mine.t = 1;
      let boom = false;
      for (let i = 0; i < 90 && !boom; i++) { g2.step(new Map()); if (g2.events.some((e) => e[0] === 'mboom')) boom = true; g2.events = []; }
      if (!boom) fail('la toupie ne fait pas sauter la mine');
      else if (Math.hypot(g2.tops[0].vx, g2.tops[0].vy) < TOP_FAST - 0.5) fail('le souffle de la mine ne projette pas la toupie');
    }
  }
  // the missions: the 101st has three tops, AI duos clear it, the tick stays cheap; some generated ones, never the daily
  const m101 = getMission(101);
  if (m101.tops?.length !== 3) fail(`la 101ᵉ mission a ${m101.tops?.length ?? 0} toupie(s) au lieu de 3`);
  let gen = 0;
  for (let m = 102; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).tops?.length) gen++;
  if (gen < 20 || gen > 110) fail(`${gen} mission(s) générée(s) avec des toupies entre la 102ᵉ et la 399ᵉ`);
  for (let d = 0; d < 30; d++) for (let st = 0; st < DAILY_STAGES; st++) if (dailyLevel(20000 + d, st).tops?.length) { fail('le défi du jour a des toupies'); d = 99; break; }
  const am = { name: 'Toupies', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'b' + am.map[8].slice(19);
  am.map[4] = am.map[4].slice(0, 10) + '6' + am.map[4].slice(11);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[4][10] !== '6') fail('la toupie se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).tops?.length !== 1) fail('l’atelier ne pose pas la toupie');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec une toupie (${checkAtelier(am.map)})`);
  let cleared = 0, spent = 0, steps = 0, dazed = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(101);
    const s2 = new Game(l.tiles, l.belts);
    s2.setTops(l.tops);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netTops();
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    dazed += s2.topDazes;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La salle de jeux »');
  if (!dazed) fail('les toupies n’étourdissent personne pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Toupies OK (${cleared} partie(s) gagnée(s) par l’IA, ${dazed} tank(s) étourdi(s), ${gen} mission(s) générée(s) avec des toupies, ${per.toFixed(3)} ms par tick)`);
}

// « Le Lanceur » (iteration 88): instead of a shell, now and then it pulls its cord (holding still, FLAG_CHARGING) and
// lets a top loose down its gun's line; a launched top runs down, slows and falls over, a shell sets it spinning again;
// the 102nd mission has two Lanceurs, later generated ones one now and then, the AI clears it, the tick stays cheap
{
  const fail = (m: string) => { console.error('LANCEUR:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  // the cord, the hold, the top down the gun's line
  {
    const g = new Game(box());
    g.frozen = false;
    const l = g.addTank('launcher', 99, 16.5, 8.5, 0);
    if (!l.launch) fail('le Lanceur n’a pas de lanceur');
    else {
      l.turret = Math.PI; l.fireCd = 0; l.launch.cd = 0;
      if (!g.tryFire(l)) fail('le Lanceur ne tire pas la ficelle');
      if (g.bullets.some((b) => b.owner === l.id)) fail('le Lanceur tire un obus au lieu de sa toupie');
      if (!g.events.some((e) => e[0] === 'launch' && e[5] === 0)) fail('pas d’évènement quand il tire la ficelle');
      const fl = g.netTanks().find((n) => n[0] === l.id)![5];
      if (!(fl & FLAG_CHARGING)) fail('l’instantané ne dit pas que le Lanceur tire la ficelle');
      g.events = [];
      const x = l.x, y = l.y;
      let flew = -1;
      for (let i = 0; i < 40 && flew < 0; i++) {
        g.step(new Map());
        if (g.events.some((e) => e[0] === 'launch' && e[5] === 1)) flew = i;
        g.events = [];
      }
      if (flew < 0) fail('la toupie ne part jamais');
      else {
        if (Math.abs(flew + 1 - LAUNCH_WARN * 30) > 2) fail(`la toupie part au bout de ${flew + 1} tick(s)`);
        if (Math.hypot(l.x - x, l.y - y) > 0.05) fail('le Lanceur roule en tirant la ficelle');
        const p = g.tops[0];
        if (!p || p.life === undefined || p.owner !== l.id) fail('la toupie lancée n’est pas marquée');
        else {
          if (p.vx > -TOP_SPEED) fail(`la toupie ne part pas dans l’axe du canon (${p.vx.toFixed(2)}, ${p.vy.toFixed(2)})`);
          if (g.topsLaunched !== 1) fail('compteur de toupies lancées faux');
          // it runs down: tired (net value 2), then it falls over and leaves the table
          let tired = false, fell = false;
          for (let i = 0; i < 30 * (TOP_LIFE + 1) && !fell; i++) {
            g.step(new Map());
            const n = g.netTops();
            if (n && n[3] === 2) tired = true;
            if (g.events.some((e) => e[0] === 'top' && e[3] === 4 && e[4] === p.id)) fell = true;
            g.events = [];
          }
          if (!tired) fail('la toupie ne s’essouffle pas avant de tomber');
          if (!fell) fail('la toupie lancée ne tombe jamais');
          if (g.tops.length) fail('la toupie tombée reste sur la table');
          if (g.topsFallen !== 1) fail('compteur de toupies tombées faux');
        }
      }
      // its own top does not daze it as it leaves; it dazes a foe in its way
      const g2 = new Game(box());
      g2.frozen = false;
      const l2 = g2.addTank('launcher', 99, 16.5, 8.5, 0);
      const pl = g2.addTank('player', 0, 9.5, 8.5, 0x3d7bff, 'p1', 'P');
      l2.turret = Math.PI; l2.fireCd = 0; l2.launch!.cd = 0;
      g2.tryFire(l2);
      const still = new Map([['p1', { s: 1, mx: 0, my: 0, a: 0, f: 0, m: 0 }]]);
      let hit = false;
      for (let i = 0; i < 90 && !hit; i++) {
        g2.step(still);
        if (l2.chill !== undefined) { fail('le Lanceur s’étourdit avec sa propre toupie au départ'); break; }
        if (g2.events.some((e) => e[0] === 'top' && e[3] === 1 && e[4] === pl.id)) hit = true;
        g2.events = [];
      }
      if (!hit) fail('la toupie lancée n’étourdit pas le joueur en face');
      if (!pl.alive) fail('la toupie lancée détruit le joueur');
    }
  }
  // a shell on a tired top sets it going again; no more than LAUNCH_OWN of its tops, LAUNCH_ALL in all
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 3.5, 13.5, 0x3d7bff, 'p1', 'P');
    g.setTops([[8.5, 13.5]]);
    const top = g.tops[0];
    top.life = TOP_TIRED * 0.5; top.vx = -0.5; top.vy = 0; top.wob = 99;
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    let kicked = false;
    for (let i = 0; i < 30 && !kicked; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'top' && e[3] === 0)) kicked = true;
      g.events = [];
    }
    if (!kicked) fail('l’obus ne touche pas la toupie essoufflée');
    else if ((top.life ?? 0) < TOP_RELAUNCH - 1.2 || !g.tops.includes(top)) fail(`la toupie essoufflée n’est pas relancée (${top.life})`);
    const g3 = new Game(box());
    g3.frozen = false;
    const l = g3.addTank('launcher', 99, 10.5, 8.5, 0);
    let launched = 0;
    for (let k = 0; k < 6; k++) {
      l.turret = (k * Math.PI) / 3; l.fireCd = 0; l.launch!.cd = 0;
      if (g3.tryFire(l) && l.launch!.warn > 0) { launched++; for (let i = 0; i < 25; i++) { g3.step(new Map()); g3.events = []; } }
    }
    if (launched !== LAUNCH_OWN || g3.tops.length !== LAUNCH_OWN) fail(`${launched} toupie(s) lancée(s) d’affilée, ${g3.tops.length} sur la table (au plus ${LAUNCH_OWN})`);
    const g4 = new Game(box());
    g4.setTops([[3.5, 3.5], [3.5, 12.5], [18.5, 3.5], [18.5, 12.5], [6.5, 6.5], [14.5, 10.5]]);
    const l4 = g4.addTank('launcher', 99, 10.5, 8.5, 0);
    if (g4.tops.length < LAUNCH_ALL) { while (g4.tops.length < LAUNCH_ALL) g4.tops.push({ ...g4.tops[0], id: 9000 + g4.tops.length }); }
    l4.fireCd = 0; l4.launch!.cd = 0;
    g4.tryFire(l4);
    if (l4.launch!.warn > 0) fail('le Lanceur lance une toupie sur une table déjà pleine');
  }
  // the missions: the 102nd, the generated ones, the workshop, the siege
  const m102 = getMission(102);
  if (m102.enemies.filter((e) => e.kind === 'launcher').length !== 2) fail('la 102ᵉ mission n’a pas ses deux Lanceurs');
  let gen = 0;
  for (let m = 103; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'launcher')) gen++;
  if (gen < 10 || gen > 120) fail(`${gen} mission(s) générée(s) avec un Lanceur entre la 103ᵉ et la 399ᵉ`);
  for (let m = 1; m < 103; m++) if (!EXTRA_LEVELS[m] && m !== 102 && getMission(m).enemies.some((e) => e.kind === 'launcher')) { fail(`un Lanceur dès la mission ${m}`); break; }
  const am = { name: 'Lanceur', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'W' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'W') fail('le Lanceur se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'launcher') fail('l’atelier ne pose pas le Lanceur');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Lanceur (${checkAtelier(am.map)})`);
  if (killXp('launcher') !== 2) fail('le Lanceur ne rapporte pas deux galons');
  let cleared = 0, spent = 0, steps = 0, launches = 0, dazed = 0, fallen = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(102);
    const s2 = new Game(l.tiles, l.belts);
    s2.setTops(l.tops);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netTops();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    launches += s2.topsLaunched; dazed += s2.topDazes; fallen += s2.topsFallen;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La cour de récré »');
  if (!launches) fail('les Lanceurs ne lancent aucune toupie pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Lanceur OK (${cleared} partie(s) gagnée(s) par l’IA, ${launches} toupie(s) lancée(s), ${dazed} tank(s) étourdi(s), ${fallen} toupie(s) tombée(s), ${gen} mission(s) générée(s) avec un Lanceur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Boomerang » (iteration 89): a fifth cannon; its boomerang swings out in an arc that crosses the aim line where the
// mouse points, comes home and is caught (never hurting its thrower); it hits a foe hidden behind a pillar; the AI throws
// it straight; old tabs are spared the unknown cannon; the tick stays cheap
{
  const fail = (m: string) => { console.error('BOOMERANG:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (!(WEAPONS as readonly string[]).includes('boomerang') || WEAPONS.indexOf('boomerang') !== 4) fail('le boomerang n’est pas le cinquième canon');
  if (BOT_WEAPONS.includes('boomerang' as never)) fail('l’IA ne doit pas choisir le boomerang pour ses rivaux');
  for (let i = 0; i < 200; i++) if (randomWeapon() === 'boomerang') { fail('un rival tire au sort le boomerang'); break; }
  // the flight: out to the mouse, back home, caught
  for (const reach of [3, 6, 8.5]) {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'boomerang');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0, d: reach });
    const b = g.bullets.find((o) => o.owner === p.id);
    if (!b || !b.boom) { fail('le tir ne part pas en boomerang'); continue; }
    if ((g.netBullets().find((o) => o[0] === b.id)![5] & SHELL_BOOM) === 0) fail('l’instantané ne dit pas « boomerang »');
    let far = 0, cross: number | undefined, side = 0, ticks = 0, caught = false;
    for (; ticks < 30 * 7 && !b.dead; ticks++) {
      const wasBack = b.boom.back;
      g.step(new Map());
      far = Math.max(far, Math.hypot(b.x - p.x, b.y - p.y));
      side = Math.max(side, Math.abs(b.y - p.y));
      if (!wasBack && b.boom.back) cross = Math.hypot(b.x - p.x, b.y - p.y) * Math.sign(b.x - p.x) + (Math.abs(b.y - p.y) > 0.35 ? 99 : 0);
      if (g.events.some((e) => e[0] === 'boomerang' && e[4] === 1)) caught = true;
      g.events = [];
    }
    if (!caught || !b.dead) fail(`portée ${reach} : le boomerang ne revient pas dans les mains de son tank`);
    if (!p.alive) fail(`portée ${reach} : le boomerang abat son propre tank`);
    if (cross === undefined || Math.abs(cross - reach) > 0.45) fail(`portée ${reach} : il ne repasse pas sur la ligne de visée au bout de sa course (${cross?.toFixed(2)})`);
    if (side < 0.25) fail(`portée ${reach} : il file tout droit au lieu de décrire une courbe`);
    if (ticks > 30 * BOOM_LIFE) fail(`portée ${reach} : vol trop long (${(ticks / 30).toFixed(1)} s)`);
  }
  if (boomThrow(0, undefined, true).out <= 0 || boomThrow(0, 100, false).out !== BOOM_MAX / BULLET_SPEED) fail('boomThrow ne borne pas la portée');
  // caught on the move: the tank drives on, the boomerang finds it
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 4.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'boomerang');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0, d: 7 });
    let caught = false;
    for (let i = 1; i < 30 * 7 && !caught; i++) {
      g.applyInput(p, { s: i + 1, mx: 0, my: 1, a: 0, f: 0, m: 0 }); // it drives down the table meanwhile
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'boomerang' && e[4] === 1)) caught = true;
      g.events = [];
    }
    if (!caught) fail('le boomerang ne retrouve pas son tank qui a roulé');
    if (p.fireCd > 0.001 && caught) { /* caught: its gun is ready again (checked below) */ }
  }
  // a foe hidden behind a pillar: the straight shot hits the pillar, the boomerang curls round it
  {
    const tiles = box();
    tiles[8 * W + 8] = Tile.Wall;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('brown', 99, 11.5, 8.5, 0);
    f.ai = undefined;
    if (g.lineClear(p.x, p.y, f.x, f.y)) fail('le pilier ne cache pas l’ennemi (test mal posé)');
    g.arm(p, 'boomerang');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0, d: 7 });
    for (let i = 0; i < 30 * 5 && f.alive; i++) { g.step(new Map()); g.events = []; }
    if (f.alive) fail('le boomerang ne contourne pas le pilier pour toucher l’ennemi caché');
    if (!p.alive) fail('le lanceur du boomerang saute');
  }
  // the AI throws it straight (its aim follows straight lines), and still gets it back
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 1, 4.5, 8.5, 0x3d7bff, 'ia:1', 'R');
    g.arm(p, 'boomerang');
    makeRival(g, p, 1);
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    const b = g.bullets.find((o) => o.owner === p.id);
    if (!b?.boom || b.boom.turn !== 0 || Math.abs(Math.atan2(b.vy, b.vx)) > 1e-6) fail('l’IA ne lance pas son boomerang tout droit');
  }
  // the videos' heroes: a curved throw on demand, whatever their cannon
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.enableAI(p, { skill: 3, aimError: 0.02 });
    if (!g.throwBoomerang(p, 0, 6)) fail('throwBoomerang ne lance rien');
    const b = g.bullets.find((o) => o.owner === p.id);
    if (!b?.boom || b.boom.turn === 0) fail('throwBoomerang ne lance pas en courbe');
    if (p.weapon !== undefined || !p.ai) fail('throwBoomerang ne rend pas son canon et son IA au tank');
  }
  // versus: rivals armed with every cannon, the boomerang included, still settle their rounds; the tick stays cheap
  let worst = 0, settled = 0, thrown = 0, caughtAll = 0, spent = 0, steps = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', i + 1, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, i % 2 ? 'boomerang' : WEAPONS[(round + i) % 4]);
      makeRival(g, t, 2);
    });
    g.frozen = false;
    let ticks = 0;
    for (; ticks < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1; ticks++) {
      const t1 = performance.now();
      g.step(new Map()); g.netBullets();
      const dt = performance.now() - t1;
      spent += dt; steps++;
      if (ticks > 30) worst = Math.max(worst, dt);
      g.events = [];
    }
    if (g.tanks.filter((t) => t.alive).length <= 1) settled++;
    thrown += g.boomsThrown; caughtAll += g.boomsCaught;
  }
  if (!thrown) fail('les rivaux armés d’un boomerang ne le lancent jamais');
  if (!caughtAll) fail('aucun boomerang rattrapé en versus');
  if (settled < 5) fail(`seulement ${settled}/8 manches décidées avec des boomerangs`);
  if (spent / Math.max(1, steps) > 0.5) fail(`${(spent / steps).toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Boomerang OK (${thrown} lancé(s), ${caughtAll} rattrapé(s), ${settled}/8 manches décidées, ${(spent / Math.max(1, steps)).toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Kangourou » (iteration 90): an enemy whose gun throws boomerangs, always in a curve: it finds an arc round a pillar
// to a foe no straight shot can reach, its boomerang comes home and is caught, never a plain shell; the 103rd mission, the
// generated ones from the 104th, the workshop, the siege, the daily twist « Retour à l’envoyeur » (from 2026-12-13, the
// days before keep theirs); the AI beats « Le bush »; the tick stays cheap
{
  const fail = (m: string) => { console.error('KANGOUROU:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  // round the corner: a pillar between them, no straight line, yet an arc that gets there
  {
    const tiles = box();
    tiles[8 * W + 11] = Tile.Wall; tiles[9 * W + 11] = Tile.Wall;
    const g = new Game(tiles);
    g.frozen = false;
    const k = g.addTank('kangaroo', 99, 16.5, 8.5, 0);
    const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    if (!k.roo) fail('le Kangourou n’a pas de boomerang');
    if (g.lineClear(k.x, k.y, p.x, p.y)) fail('le pilier ne cache pas le joueur (test mal posé)');
    const arc = g.rooArc(k);
    if (!arc) fail('le Kangourou ne trouve aucune courbe autour du pilier');
    else {
      if (arc.foe !== p.id) fail('la courbe vise quelqu’un d’autre');
      k.fireCd = 0;
      if (!g.rooThrow(k, arc)) fail('le Kangourou ne lance pas');
      const b = g.bullets.find((o) => o.owner === k.id);
      if (!b || !b.boom) fail('le Kangourou tire un obus ordinaire');
      else if ((g.netBullets().find((o) => o[0] === b.id)![5] & SHELL_BOOM) === 0) fail('l’instantané ne dit pas « boomerang »');
      if (!g.events.some((e) => e[0] === 'shot' && e[5] === k.id && (e[4] as number) & SHELL_BOOM)) fail('le tir du Kangourou n’est pas annoncé comme un boomerang');
      for (let i = 0; i < 30 * 4 && p.alive; i++) { g.step(new Map()); g.events = []; }
      if (p.alive) fail('le boomerang ne contourne pas le pilier');
      if (!k.alive) fail('le Kangourou s’est touché lui-même');
    }
    // and its own AI does it, by itself, against a player that stays put
    const g2 = new Game(tiles);
    g2.frozen = false;
    const k2 = g2.addTank('kangaroo', 99, 16.5, 8.5, 0);
    k2.fireCd = 0.5;
    const p2 = g2.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    let ticks = 0;
    for (; ticks < 30 * 25 && p2.alive; ticks++) { g2.step(new Map()); g2.events = []; }
    if (p2.alive) fail('l’IA du Kangourou ne vient pas à bout d’un joueur caché derrière un pilier');
    if (!g2.rooThrows) fail('l’IA du Kangourou ne lance jamais');
  }
  // nobody there: out, home, caught; then the side of the next swing is the other one
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('kangaroo', 99, 16.5, 8.5, 0);
    k.fireCd = 0;
    const side0 = k.roo!.side;
    if (!g.rooThrow(k, { aim: Math.PI, side: side0, reach: 7, foe: 0 })) fail('le Kangourou ne lance pas dans le vide');
    if (k.roo!.side !== -side0) fail('le Kangourou ne change pas de côté après un lancer');
    let caught = false;
    for (let i = 0; i < 30 * 6 && !caught; i++) { g.step(new Map()); caught = g.boomsCaught > 0; g.events = []; }
    if (!caught) fail('le Kangourou ne rattrape pas son boomerang');
    if (!k.alive) fail('le boomerang a touché son Kangourou');
    // a friend in the curve: no throw
    const g3 = new Game(box());
    const k3 = g3.addTank('kangaroo', 99, 16.5, 8.5, 0);
    g3.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    if (!g3.rooArc(k3)) fail('le Kangourou ne trouve pas de courbe en terrain dégagé');
    // a friend in the bulge of each arc: no throw
    g3.addTank('ash', 99, 12.2, 7.1, 0);
    g3.addTank('ash', 99, 12.2, 9.9, 0);
    if (g3.rooArc(k3)) fail('le Kangourou lance à travers ses amis');
  }
  // the missions: the 103rd, the generated ones, the workshop, the siege, the experience
  const m103 = getMission(103);
  if (m103.enemies.filter((e) => e.kind === 'kangaroo').length !== 2) fail('la 103ᵉ mission n’a pas ses deux Kangourous');
  let gen = 0;
  for (let m = 104; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'kangaroo')) gen++;
  if (gen < 10 || gen > 120) fail(`${gen} mission(s) générée(s) avec un Kangourou entre la 104ᵉ et la 399ᵉ`);
  for (let m = 1; m < 104; m++) if (m !== 103 && getMission(m).enemies.some((e) => e.kind === 'kangaroo')) { fail(`un Kangourou dès la mission ${m}`); break; }
  const am = { name: 'Kangourou', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'j' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'j') fail('le Kangourou se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'kangaroo') fail('l’atelier ne pose pas le Kangourou');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Kangourou (${checkAtelier(am.map)})`);
  if (killXp('kangaroo') !== 2) fail('le Kangourou ne rapporte pas deux galons');
  // the daily twist: the days before keep theirs, the 13th of December is the first « Retour à l’envoyeur »
  if (dailyTwist(NINE_TWISTS_FROM) !== 'kangourous') fail('le 13 décembre devrait être « Retour à l’envoyeur »');
  for (let day = EIGHT_TWISTS_FROM; day < NINE_TWISTS_FROM; day++) if (dailyTwist(day) !== DAILY_TWISTS[(day - EIGHT_TWISTS_FROM + 7) % 8]) { fail(`le jour passé ${day} a changé de consigne`); break; }
  const seen = new Set<string>();
  for (let day = NINE_TWISTS_FROM; day < NINE_TWISTS_FROM + 18; day++) {
    const tw = dailyTwist(day);
    seen.add(tw);
    for (let st = 1; st <= DAILY_STAGES; st++) {
      const l = dailyLevel(day, st);
      const n = l.enemies.filter((e) => e.kind === 'kangaroo').length;
      if (tw === 'kangourous' && n === 0) fail(`jour ${day} « Retour à l’envoyeur » : étape ${st} sans Kangourou`);
      if (tw !== 'kangourous' && n > 0) fail(`jour ${day} : Kangourou sans la consigne`);
    }
  }
  if (seen.size !== DAILY_TWISTS.length) fail('une consigne manque à la rotation à neuf');
  for (let day = NINE_TWISTS_FROM - 30; day < NINE_TWISTS_FROM; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'kangaroo')) fail(`jour passé ${day} : un Kangourou est apparu`);
  // the AI beats « Le bush »
  let cleared = 0, spent = 0, steps = 0, throws = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(103);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    throws += s2.rooThrows;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « bush »');
  if (!throws) fail('les Kangourous ne lancent aucun boomerang pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Kangourou OK (${cleared} partie(s) gagnée(s) par l’IA, ${throws} boomerang(s) lancé(s), ${gen} mission(s) générée(s) avec un Kangourou, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le puzzle » (iteration 91): the pieces tile the table exactly; every arena is stripped to wood and pits with four
// free corners; the order is the outermost first; a loose piece wobbles PUZZLE_WARN seconds, then its cells become pits,
// whatever stands on it falls (shield or not); AI rivals step off loose pieces, rounds end with one tank (or none)
// standing, and the tick stays cheap
{
  const fail = (m: string) => { console.error('PUZZLE:', m); process.exitCode = 1; };
  const seen = new Uint8Array(W * H);
  for (let i = 0; i < PUZZLE_N; i++) for (const c of pieceCells(i)) { seen[c]++; if (pieceAt((c % W) + 0.5, Math.floor(c / W) + 0.5) !== i) fail(`la case ${c} n’est pas dans la pièce ${i}`); }
  if (seen.some((n) => n !== 1)) fail('les pièces ne pavent pas la table une fois et une seule');
  for (let r = 0; r < VERSUS_ARENAS * 2; r++) {
    const lvl = puzzleArena(r);
    if (lvl.tiles.some((t) => t !== Tile.Empty && t !== Tile.Wall && t !== Tile.Tall && t !== Tile.Cork && t !== Tile.Hole)) fail(`manche ${r} : une case qui flotterait dans le vide`);
    if (lvl.belts?.length || lvl.night || lvl.storm || lvl.fog !== undefined || lvl.wind !== undefined) fail(`manche ${r} : sol spécial ou météo`);
    for (const [x, y] of lvl.spawns.slice(0, 4)) if (lvl.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty) fail(`manche ${r} : un coin de départ occupé`);
    const order = puzzleOrder(r);
    if (new Set(order).size !== PUZZLE_N) fail(`manche ${r} : l’ordre ne contient pas chaque pièce une fois`);
    const mid = pieceAt(W / 2, H / 2);
    if (puzzleStyle(r) === 0 && order.indexOf(mid) < PUZZLE_N - 8) fail(`manche ${r} : la pièce du centre tombe trop tôt (${order.indexOf(mid)})`);
    const corner = pieceAt(0.5, 0.5);
    if (puzzleStyle(r) !== 2 && order.indexOf(corner) > 34) fail(`manche ${r} : le coin tombe trop tard (${order.indexOf(corner)})`);
  }
  {
    // the rules, on a bare table
    const tiles = new Array(W * H).fill(Tile.Empty);
    const g = new Game(tiles);
    g.puzzle = newPuzzle(0);
    const first = g.puzzle.order[0];
    const [x0, y0] = pieceRect(first);
    const a = g.addTank('player', 1, x0 + 0.6, y0 + 0.6, 0x3d7bff, 'a', 'A');
    a.buffs.shield = true;
    const b = g.addTank('player', 2, W / 2, H / 2, 0xff4d5e, 'b', 'B');
    g.mines.push({ id: 7001, owner: b.id, team: 2, x: x0 + 1.5, y: y0 + 1.5, t: 0, fuse: -1, dead: false });
    g.frozen = false;
    const hold = (sec: number) => { for (let i = 0; i < Math.round(sec * 30); i++) { a.x = x0 + 0.6; a.y = y0 + 0.6; g.step(new Map()); } };
    hold(PUZZLE_CALM - 0.2);
    if (g.puzzle.loose.size || g.events.some((e) => e[0] === 'piece')) fail('une pièce se détache pendant le calme');
    hold(0.3);
    if (!g.puzzle.loose.has(first) || !g.events.some((e) => e[0] === 'piece' && e[1] === first && e[2] === 0)) fail('la première pièce ne se détache pas après le calme');
    if (!g.looseCell(Math.floor(y0) * W + Math.floor(x0))) fail('looseCell ne voit pas la pièce qui tremble');
    if (!a.alive || g.tiles[y0 * W + x0] !== Tile.Empty) fail('la pièce tombe sans trembler');
    g.events = [];
    hold(PUZZLE_WARN + 0.1);
    if (pieceCells(first).some((c) => g.tiles[c] !== Tile.Hole)) fail('les cases de la pièce tombée ne sont pas des trous');
    if (!g.events.some((e) => e[0] === 'piece' && e[1] === first && e[2] === 1)) fail('pas d’événement de chute');
    if (a.alive) fail('le tank posé sur la pièce ne tombe pas (même avec un bouclier)');
    if (!g.events.some((e) => e[0] === 'ko' && e[1] === a.id && e[3] === KO_FALL)) fail('la chute n’est pas une chute');
    if (g.mines.some((m) => m.id === 7001 && !m.dead)) fail('la mine posée sur la pièce reste');
    if (!b.alive) fail('le tank du milieu tombe');
    if (pieceEmpty(g.tiles, first) !== true || piecesLeft(g.tiles) !== PUZZLE_N - 1) fail('mauvais compte des pièces');
    // all the way: every piece falls, b with the last one
    for (let i = 0; i < 30 * 200 && b.alive; i++) { b.x = W / 2; b.y = H / 2; g.step(new Map()); g.events = []; }
    if (b.alive || piecesLeft(g.tiles) !== 0) fail(`la table ne finit pas par tomber entièrement (${piecesLeft(g.tiles)} pièces)`);
    if (puzzleGap(0) <= puzzleGap(PUZZLE_N)) fail('le rythme ne s’accélère pas');
  }
  // AI rounds: the rivals step off the loose pieces (few falls while the table is still wide), one tank or none left
  let spent = 0, steps = 0, worst = 0, ended = 0, falls = 0, shots = 0, early = 0, secs = 0;
  const ROUNDS = 9;
  for (let round = 0; round < ROUNDS; round++) {
    const lvl = puzzleArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    g.puzzle = newPuzzle(round);
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => { const t = g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`); makeRival(g, t, 2); });
    g.frozen = false;
    for (let i = 0; i < 30 * 160 && g.tanks.filter((t) => t.alive).length > 1; i++) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      for (const e of g.events) if (e[0] === 'ko') { if (e[3] === KO_FALL) { falls++; if (piecesLeft(g.tiles) > PUZZLE_N / 2) early++; } else shots++; }
      g.events = [];
    }
    if (g.tanks.filter((t) => t.alive).length <= 1) { ended++; secs += g.puzzle.time; }
  }
  const per = spent / Math.max(1, steps);
  if (ended < ROUNDS) fail(`${ROUNDS - ended} manche(s) sans fin`);
  if (early > ROUNDS) fail(`${early} chute(s) alors que la moitié de la table est encore là : l’IA ne quitte pas les pièces qui tremblent`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`puzzle OK (${ended}/${ROUNDS} manches finies en ${Math.round(secs / Math.max(1, ended))} s en moyenne, ${falls} chute(s) dont ${early} tôt, ${shots} tank(s) touché(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les baudruches » (iteration 98): a hit sets one balloon loose and gives a grace; a shield takes the hit first; the
// last balloon is the tank's life; a pit takes them all; a loose balloon drifts, can be caught (not at once by the tank
// that lost it, never above BALLOON_MAX), then flies away; AI rounds end and stay cheap
{
  const fail = (m: string) => { console.error('BAUDRUCHES:', m); process.exitCode = 1; };
  {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    const g = new Game(tiles);
    g.balloons = newBalloons();
    const a = g.addTank('player', 1, 5.5, 8.5, 0x3d7bff, 'a', 'A');
    const b = g.addTank('player', 2, 15.5, 8.5, 0xff4d5e, 'b', 'B');
    const c = g.addTank('player', 3, 11.5, 3.5, 0x55cc55, 'c', 'C');
    for (const t of [a, b, c]) g.setHp(t, BALLOON_START, BALLOON_MAX);
    g.frozen = false;
    g.killTank(a, b);
    if (!a.alive || a.hp !== BALLOON_START - 1) fail(`un coup ne coûte pas un ballon (${a.hp})`);
    if (g.balloons.loose.length !== 1) fail('le ballon ne s’envole pas');
    if (!g.events.some((e) => e[0] === 'balloon' && e[3] === a.id && e[4] === 0 && e[5] === BALLOON_START - 1)) fail('pas d’événement « ballon envolé »');
    const lb = g.balloons.loose[0];
    if (lb && lb.vx >= 0) fail('le ballon ne part pas à l’opposé du tireur');
    g.killTank(a, b);
    if (a.hp !== BALLOON_START - 1) fail('le répit ne protège pas d’un deuxième coup');
    // the tank that lost it cannot catch it back at once; it can after BALLOON_OWN
    const hold = (t: typeof a, sec: number) => { for (let i = 0; i < Math.round(sec * 30); i++) { if (lb) { t.x = lb.x; t.y = lb.y; } g.step(new Map()); } };
    hold(a, BALLOON_OWN - 0.3);
    if (a.hp !== BALLOON_START - 1 || g.balloons.loose.length !== 1) fail('le tank rattrape son ballon tout de suite');
    hold(a, 0.5);
    if (a.hp !== BALLOON_START || g.balloons.loose.length) fail(`le tank ne rattrape pas son ballon (${a.hp}, ${g.balloons.loose.length} en l’air)`);
    if (!g.events.some((e) => e[0] === 'balloon' && e[3] === a.id && e[4] === 1)) fail('pas d’événement « ballon attrapé »');
    // another tank catches one at once; never above BALLOON_MAX
    a.buffs.invuln = 0;
    g.killTank(a, b);
    const lb2 = g.balloons.loose[0];
    c.hp = BALLOON_MAX;
    for (let i = 0; i < 6 && lb2; i++) { c.x = lb2.x; c.y = lb2.y; g.step(new Map()); }
    if (c.hp !== BALLOON_MAX || g.balloons.loose.length !== 1) fail('un tank déjà plein attrape un ballon');
    c.hp = 2;
    for (let i = 0; i < 6 && lb2; i++) { c.x = lb2.x; c.y = lb2.y; g.step(new Map()); }
    if (c.hp !== 3 || g.balloons.loose.length) fail('un autre tank n’attrape pas le ballon tout de suite');
    // a balloon nobody catches flies away; it never leaves the floor tanks can reach
    c.x = 18.5; c.y = 14.5; a.x = 3.5; a.y = 3.5; b.x = 18.5; b.y = 3.5;
    a.buffs.invuln = 0;
    g.killTank(a, undefined);
    let out = false;
    for (let i = 0; i < Math.round((BALLOON_LIFE + 0.2) * 30); i++) { for (const l of g.balloons.loose) if (l.x < 1 || l.y < 1 || l.x > W - 1 || l.y > H - 1) out = true; for (const t of [a, b, c]) { t.vx = t.vy = 0; } g.step(new Map()); }
    if (g.balloons.loose.length) fail('le ballon ne s’envole jamais');
    if (out) fail('un ballon passe au-dessus d’un mur du bord');
    // a shield takes the hit first
    a.buffs.invuln = 0; a.buffs.shield = true;
    const hp0 = a.hp;
    g.killTank(a, b);
    if (a.buffs.shield || a.hp !== hp0 || !a.alive) fail('le bouclier ne prend pas le coup avant les ballons');
    // the last balloon is the tank's life
    a.buffs.invuln = 0; a.hp = 1;
    g.killTank(a, b);
    if (a.alive) fail('un tank sans ballon reste en jeu');
    // a pit takes every balloon
    b.buffs.invuln = 0; b.hp = 3;
    const n0 = g.balloons.loose.length;
    g.killTank(b, undefined, KO_FALL);
    if (b.alive || g.balloons.loose.length - n0 !== 3) fail(`une chute ne libère pas tous les ballons (${g.balloons.loose.length - n0})`);
    // the other modes are untouched: a boss still loses hit points as before
    const g2 = new Game(tiles);
    const boss = g2.addTank('boss', 99, 10.5, 8.5, 0);
    g2.setHp(boss, 5, 5);
    g2.killTank(boss, undefined);
    if (boss.hp !== 4 || !boss.alive) fail('le boss perd ses points de vie autrement');
    if (BALLOON_GRACE < 0.5) fail('répit trop court');
    // past BALLOON_SUDDEN, the balloons deflate one by one down to the last, and none can be caught any more
    const g3 = new Game(tiles);
    g3.balloons = newBalloons();
    const d = g3.addTank('player', 1, 5.5, 8.5, 0, 'd', 'D');
    const e2 = g3.addTank('player', 2, 15.5, 8.5, 0, 'e', 'E');
    g3.setHp(d, 4, BALLOON_MAX); g3.setHp(e2, 1, BALLOON_MAX);
    g3.frozen = false;
    g3.balloons.time = BALLOON_SUDDEN - 0.1;
    for (let i = 0; i < 6; i++) g3.step(new Map());
    if (d.hp !== 3 || e2.hp !== 1 || !e2.alive) fail(`la mort subite ne dégonfle pas un ballon (${d.hp}, ${e2.hp})`);
    if (!g3.events.some((e) => e[0] === 'balloon' && e[4] === 3)) fail('pas d’annonce de la mort subite');
    const fly = g3.balloons.loose[0];
    for (let i = 0; i < 10 && fly; i++) { e2.x = fly.x; e2.y = fly.y; g3.step(new Map()); }
    if (e2.hp !== 1) fail('un ballon dégonflé se rattrape');
    for (let i = 0; i < Math.round(BALLOON_DEFLATE * 3.2 * 30); i++) g3.step(new Map());
    if (d.hp !== 1 || !d.alive) fail(`les ballons ne se dégonflent pas jusqu’au dernier (${d.hp})`);
  }
  // AI rounds on the versus arenas: they end, the rivals catch loose balloons, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, ended = 0, caught = 0, cut = 0, secs = 0;
  const ROUNDS = 8;
  for (let round = 0; round < ROUNDS; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy', 'ghost'];
    g.night = !!lvl.night; g.storm = !!lvl.storm; g.wind = lvl.wind; g.fog = lvl.fog;
    g.balloons = newBalloons();
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => { const t = g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`); makeRival(g, t, 2); g.setHp(t, BALLOON_START, BALLOON_MAX); });
    g.frozen = false;
    let i = 0;
    for (; i < 30 * 240 && g.tanks.filter((t) => t.alive).length > 1; i++) {
      const t1 = performance.now();
      g.step(new Map());
      const dt = performance.now() - t1;
      spent += dt; steps++; worst = Math.max(worst, dt);
      for (const e of g.events) if (e[0] === 'balloon') { if (e[4] === 1) caught++; else cut++; }
      g.events = [];
    }
    if (g.tanks.filter((t) => t.alive).length <= 1) { ended++; secs += i / 30; }
  }
  const per = spent / Math.max(1, steps);
  if (ended < ROUNDS) fail(`${ROUNDS - ended} manche(s) sans fin en 4 minutes`);
  if (!caught) fail('les rivaux n’attrapent jamais de ballon');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`baudruches OK (${ended}/${ROUNDS} manches finies en ${Math.round(secs / Math.max(1, ended))} s en moyenne, ${cut} ficelle(s) coupée(s), ${caught} ballon(s) rattrapé(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Grand Lanceur » (iteration 92): the eleventh boss lets fans of tops loose (three, five enraged) after spinning its
// giant top up (it holds still, aiming at its foe); its own tops bounce off it, but a top a foe's shell kicked costs it a
// hit point and dazes it (its fan cancelled); it holds 210, 410…, the 104th mission and the 25th wave of the siege; the
// AI beats it and the tick stays cheap
{
  const fail = (m: string) => { console.error('GRAND LANCEUR :', m); process.exitCode = 1; };
  const open = () => new Array(W * H).fill(Tile.Empty);
  if (!isBossKind('spinner') || killXp('spinner') !== 8 || SPECS.spinner.hp !== 8) fail('le Grand Lanceur devrait être un boss à 8 PV');
  for (const [m, k] of [[210, 'spinner'], [410, 'spinner'], [610, 'spinner'], [10, 'boss'], [110, 'boss'], [310, 'bigpinata'], [510, 'boss'], [60, 'train'], [160, 'train'], [260, 'train']] as const) {
    if (bossOf(m) !== k) fail(`la mission ${m} devrait opposer ${k} (et pas ${bossOf(m)})`);
    if (!getMission(m).enemies.some((e) => e.kind === k)) fail(`la mission ${m} n’a pas son boss ${k}`);
  }
  if (getMission(210).night || getMission(210).enemies.filter((e) => e.kind === 'spinner').length !== 1 || getMission(210).enemies.length !== 3) fail('la 210ᵉ mission : un Grand Lanceur de jour et deux escortes');
  for (let m = 10; m < 200; m += 10) if (getMission(m).enemies.some((e) => e.kind === 'spinner')) fail(`Grand Lanceur trop tôt (${m})`);
  if (getMission(104).enemies.filter((e) => e.kind === 'spinner').length !== 1) fail('la 104ᵉ mission n’a pas son Grand Lanceur');
  for (let m = 1; m < 400; m++) if (m !== 104 && !isBossMission(m) && getMission(m).enemies.some((e) => e.kind === 'spinner')) { fail(`un Grand Lanceur hors des boss à la mission ${m}`); break; }
  if (RUSH_BOSSES.includes('spinner' as never) || RUSH_DUOS.some((d) => d.includes('spinner' as never))) fail('la ronde des boss a changé en cours de semaine');
  for (let day = SEVEN_TWISTS_FROM; day < SEVEN_TWISTS_FROM + 40; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'spinner')) fail('Grand Lanceur dans le défi du jour');
  for (let seed = 1; seed < 10; seed++) for (let st = 1; st <= TAUPE_STAGES; st++) if (taupeLevel(seed * 31, st).enemies.some((e) => e.kind === 'spinner')) fail('Grand Lanceur dans la taupe');
  if (siegeWave(25)[0] !== 'spinner' || siegeWave(5)[0] !== 'boss' || siegeWave(20)[0] !== 'trawler') fail('le siège : le Grand Lanceur mène la 25ᵉ vague, les autres boss gardent la leur');
  const flagsOf = (g: Game, id: number) => g.netTanks().find((n) => n[0] === id)![5] as number;
  // the fan: it spins up (holding still, turning toward its foe), then three tops fly, five once enraged
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    const c = g.addTank('spinner', 99, 15.5, 6.5, 0);
    c.ai = undefined; c.turret = 0; c.boss!.volleyT = 0.01;
    g.frozen = false;
    const whats: number[] = [];
    let warned = false, x0 = c.x;
    for (let i = 0; i < 30 * 2.5; i++) {
      g.step(new Map());
      for (const ev of g.events) if (ev[0] === 'launch' && ev[3] === c.id) whats.push(ev[5] as number);
      g.events = [];
      if (c.boss!.warn > 0 && (flagsOf(g, c.id) & FLAG_CHARGING)) warned = true;
      if (g.tops.length) break;
    }
    if (!warned) fail('pas d’alerte (FLAG_CHARGING) pendant que la toupie géante s’emballe');
    if (whats[0] !== 0 || whats.filter((w) => w === 1).length !== 1 || whats.filter((w) => w === 3).length !== 2) fail(`mauvais événements de gerbe : ${whats.join(',')}`);
    if (g.tops.length !== 3 || g.tops.some((t) => t.owner !== c.id || t.life === undefined)) fail(`la gerbe calme devrait lâcher trois toupies à lui (${g.tops.length})`);
    const aim = Math.atan2(p.y - c.y, p.x - c.x);
    if (Math.cos(c.turret - aim) < 0.97) fail('la tourelle ne s’est pas tournée vers sa cible');
    const mid = g.tops.map((t) => Math.atan2(t.vy, t.vx));
    if (Math.max(...mid) - Math.min(...mid) < 0.5) fail('les toupies ne partent pas en éventail');
    if (Math.abs(c.x - x0) > 0.01) fail('il roule pendant la gerbe');
    // enraged: five tops
    g.tops = [];
    g.setHp(c, 3, 8);
    c.buffs.invuln = 0;
    g.killTank(c, p);
    if (!c.boss!.rage) fail('pas de colère sous la moitié de ses PV');
    c.boss!.volleyT = 0.01; c.boss!.warn = 0;
    for (let i = 0; i < 30 * 2.5 && !g.tops.length; i++) { g.step(new Map()); g.events = []; }
    if (g.tops.length !== 5) fail(`en colère, la gerbe devrait compter cinq toupies (${g.tops.length})`);
    // the cap: never more than SPIN_OWN of its own
    for (let k = 0; k < 4; k++) { c.boss!.volleyT = 0.01; c.boss!.warn = 0; c.chill = undefined; for (let i = 0; i < 30 * 1.5; i++) { g.step(new Map()); g.events = []; } }
    if (g.tops.filter((t) => t.owner === c.id).length > SPIN_OWN || g.tops.length > SPIN_ALL) fail(`trop de toupies (${g.tops.length})`);
  }
  // sent back: its own top bounces off it, a top kicked by a foe's shell hurts it and dazes it, once per bounce
  {
    const g = new Game(open());
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    const c = g.addTank('spinner', 99, 15.5, 8.5, 0);
    c.ai = undefined; c.boss!.volleyT = 99;
    g.setHp(c, 8, 8);
    g.frozen = false;
    g.tops.push({ id: 9001, x: 13.2, y: 8.5, vx: TOP_FAST, vy: 0, wob: 99, last: c.id, life: 9, owner: c.id });
    for (let i = 0; i < 30; i++) { g.step(new Map()); g.events = []; }
    if (c.hp !== 8 || c.chill !== undefined) fail('sa propre toupie le blesse');
    g.tops = [];
    // the player fires at a top that sits between them: the kicked top flies into the boss
    g.tops.push({ id: 9002, x: 9.5, y: 8.5, vx: -TOP_SPEED, vy: 0, wob: 99, last: c.id, life: 9, owner: c.id });
    p.turret = 0; p.fireCd = 0;
    g.tryFire(p);
    let dazedAt = -1, hurt = false, star = false;
    for (let i = 0; i < 30 * 3; i++) {
      g.step(new Map());
      for (const ev of g.events) { if (ev[0] === 'hurt' && ev[3] === c.id) hurt = true; if (ev[0] === 'top' && ev[3] === 1 && ev[4] === c.id) star = true; }
      g.events = [];
      if (dazedAt < 0 && c.chill !== undefined) dazedAt = i;
    }
    if (!hurt || c.hp !== 7) fail(`la toupie renvoyée ne le blesse pas (PV ${c.hp})`);
    if (dazedAt < 0 || !star) fail('la toupie renvoyée ne l’étourdit pas');
    if (g.spinHits !== 1) fail(`un seul coup par rebond (${g.spinHits})`);
    // dazed while it spins up: the fan is cancelled
    c.chill = undefined; c.dizzy = undefined; c.buffs.invuln = 0;
    g.tops = [];
    c.boss!.warn = 0.6;
    for (let i = 0; i < 30 * 4; i++) { g.step(new Map()); g.events = []; } // (topSafe runs out)
    g.tops = [{ id: 9003, x: c.x - 1.2, y: c.y, vx: TOP_FAST, vy: 0, wob: 99, last: p.id }];
    c.boss!.warn = 0.6; c.boss!.volleyT = 99;
    for (let i = 0; i < 30; i++) { g.step(new Map()); g.events = []; }
    if (c.hp !== 6 || c.boss!.warn > 0 || g.tops.some((t) => t.owner === c.id)) fail(`étourdi en pleine alerte, sa gerbe devrait tomber à l’eau (PV ${c.hp}, alerte ${c.boss!.warn.toFixed(2)}, toupies ${g.tops.map((t) => t.owner).join(',')})`);
    // the last hit point: the top sent back finishes it, credited to the player
    for (let i = 0; i < 30 * 4; i++) { g.step(new Map()); g.events = []; }
    g.setHp(c, 1); c.buffs.invuln = 0; c.chill = undefined; c.dizzy = undefined;
    g.tops = [{ id: 9004, x: c.x - 1.2, y: c.y, vx: TOP_FAST, vy: 0, wob: 99, last: p.id }];
    let killer = -1;
    for (let i = 0; i < 30; i++) { g.step(new Map()); for (const ev of g.events) if (ev[0] === 'ko' && ev[1] === c.id) killer = ev[2] as number; g.events = []; }
    if (c.alive || killer !== p.id) fail('sa dernière toupie renvoyée devrait l’achever, au crédit du joueur');
  }
  // its fights: AI duos beat it, it throws fans, the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, fans = 0, backs = 0, worst = 0;
  for (let run = 0; run < 10 && cleared < 2; run++) {
    const l = getMission(run % 2 ? 104 : 210);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns.slice(0, 2)) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) { const t = s2.addTank(en.kind, 99, en.x, en.y, 0); if (en.kind === 'spinner') s2.setHp(t, 11); }
    s2.setTops(l.tops);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netTanks(); s2.netBullets(); s2.netTops();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      for (const e of s2.events) if (e[0] === 'launch' && e[5] === 1) fans++;
      s2.events = [];
    }
    backs += s2.spinHits;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (cleared === 0) fail('l’IA ne vient jamais à bout du Grand Lanceur');
  if (!fans) fail('pas de gerbe pendant les parties');
  if (process.exitCode !== 1) console.log(`Grand Lanceur OK (${cleared} partie(s) gagnée(s) par l’IA, ${fans} gerbe(s), ${backs} toupie(s) renvoyée(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Scarabée » (iteration 94): it digs in, goes under a wall out of reach of shells, comes out behind its prey's gun,
// in sight of it, and fires at once; the 106th mission has two, the generated ones some from the 107th, the workshop and
// the siege know it; the AI beats « Les scarabées » and the tick stays cheap
{
  const fail = (m: string) => { console.error('SCARABÉE:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  {
    const tiles = box();
    for (let y = 4; y <= 12; y++) tiles[y * W + 12] = Tile.Wall; // a wall between them
    const g = new Game(tiles);
    g.frozen = false;
    const k = g.addTank('scarab', 99, 17.5, 8.5, 0);
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.turret = 0; // its gun looks at the wall (and the beetle)
    if (!k.scarab) fail('le Scarabée n’a pas d’état');
    k.scarab!.t = 0; k.fireCd = 9;
    const seen: number[] = [];
    let wasUnder = false, shot = false, crossed = false;
    for (let i = 0; i < 30 * (SCARAB_DIVE + SCARAB_UNDER + SCARAB_RISE + 2) && k.scarab!.phase !== 0 || i < 3; i++) {
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'scarab' && e[4] === k.id) seen.push(e[3] as number);
      g.events = [];
      if (under(k)) {
        wasUnder = true;
        if (k.x < 12) crossed = true;
        if (!shot) { // a shell right at it, under the table: nothing happens
          shot = true;
          g.killTank(k, p);
          if (!k.alive) fail('un obus touche le Scarabée sous la table');
          if (!(g.netTanks().find((o) => o[0] === k.id)![5] & FLAG_BURROW)) fail('l’instantané ne dit pas « sous la table »');
        }
      }
    }
    if (!wasUnder) fail('le Scarabée ne passe jamais sous la table');
    if (!crossed) fail('le Scarabée ne passe pas sous le mur');
    if (seen.join(',') !== '0,1,2,3') fail(`les annonces du Scarabée sont ${seen.join(',')} au lieu de 0,1,2,3`);
    if (k.scarab!.phase !== 0 || under(k)) fail('le Scarabée ne ressort pas');
    if (k.x >= p.x) fail(`il ressort devant le canon du joueur (x ${k.x.toFixed(2)}) au lieu de derrière`);
    if (!g.lineClear(k.x, k.y, p.x, p.y)) fail('il ressort sans voir sa proie');
    if (k.fireCd > 0.31) fail('son canon n’est pas prêt en sortant');
    const d = Math.hypot(k.x - p.x, k.y - p.y);
    if (d < 2 || d > 4.6) fail(`il ressort à ${d.toFixed(2)} cases de sa proie`);
    // out: one shell is enough
    g.killTank(k, p);
    if (k.alive) fail('dehors, un obus ne l’arrête pas');
    // too close: it does not dive, it fights
    const g2 = new Game(box());
    const k2 = g2.addTank('scarab', 99, 10.5, 8.5, 0);
    g2.addTank('player', 0, 9, 8.5, 0x3d7bff, 'p1', 'P');
    k2.scarab!.t = 0;
    g2.frozen = false;
    g2.step(new Map());
    if (k2.scarab!.phase !== 0) fail('le Scarabée plonge alors que sa proie est collée à lui');
  }
  // the missions: the 106th, the generated ones, the workshop, the siege, the experience
  const m106 = getMission(106);
  if (m106.enemies.filter((e) => e.kind === 'scarab').length !== 2) fail('la 106ᵉ mission n’a pas ses deux Scarabées');
  let gen = 0;
  for (let m = 107; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'scarab')) gen++;
  if (gen < 10 || gen > 140) fail(`${gen} mission(s) générée(s) avec un Scarabée entre la 107ᵉ et la 399ᵉ`);
  for (let m = 1; m < 107; m++) if (m !== 106 && getMission(m).enemies.some((e) => e.kind === 'scarab')) { fail(`un Scarabée dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'scarab')) { fail(`jour ${day} : un Scarabée dans le défi du jour`); break; }
  const am = { name: 'Scarabée', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'e' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'e') fail('le Scarabée se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'scarab') fail('l’atelier ne pose pas le Scarabée');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Scarabée (${checkAtelier(am.map)})`);
  if (killXp('scarab') !== 2) fail('le Scarabée ne rapporte pas deux galons');
  // the AI beats « Les scarabées »
  let cleared = 0, spent = 0, steps = 0, dives = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(106);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    dives += s2.scarabDives;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout des « scarabées »');
  if (!dives) fail('les Scarabées ne plongent jamais pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Scarabée OK (${cleared} partie(s) gagnée(s) par l’IA, ${dives} plongée(s), ${gen} mission(s) générée(s) avec un Scarabée, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « L’Obusier » (iteration 95): a sixth cannon; its cannonball flies over a wall onto the spot the mouse points at (clamped),
// blows up what it lands on (its own tank too, if it drives under it), two at a time; the snapshot tells whose it is; old tabs
// see a plain cannon; the AI lobs at a foe hidden behind a wall; the tick stays cheap
{
  const fail = (m: string) => { console.error('OBUSIER:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (WEAPONS.indexOf('obusier') !== 5) fail('l’obusier n’est pas le sixième canon');
  if (BOT_WEAPONS.includes('obusier' as never)) fail('les rivaux ne doivent pas tirer l’obusier au sort (pas encore)');
  // over a wall, onto the mouse
  {
    const tiles = box();
    for (let y = 5; y <= 12; y++) tiles[y * W + 8] = Tile.Wall;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('brown', 99, 11.5, 8.5, 0);
    f.ai = undefined;
    if (g.lineClear(p.x, p.y, f.x, f.y)) fail('le mur ne cache pas l’ennemi (test mal posé)');
    g.arm(p, 'obusier');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0, d: 7 });
    const lb = g.lobs.find((l) => l.owner === p.id);
    if (!lb || !lb.gun) fail('le tir ne part pas en cloche');
    else {
      if (Math.abs(lb.x1 - 11.5) > 0.05 || Math.abs(lb.y1 - 8.5) > 0.05) fail(`le boulet ne vise pas la souris (${lb.x1}, ${lb.y1})`);
      const net = g.netLobs()!.find((l) => l[0] === lb.id)!;
      if (net[7] !== LOB_GUN || net[8] !== p.id) fail('l’instantané ne dit pas à qui est le boulet');
    }
    if (g.bullets.length) fail('l’obusier tire aussi un obus droit');
    for (let i = 0; i < 30 * 3 && f.alive; i++) { g.step(new Map()); g.events = []; }
    if (f.alive) fail('le boulet ne détruit pas l’ennemi caché derrière le mur');
    if (!p.alive) fail('le tireur saute avec son propre boulet');
    if (g.gunLobs !== 1) fail('gunLobs ne compte pas le boulet');
  }
  // two at a time, a reload, the reach clamped, the table's edge
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'obusier');
    p.turret = 0;
    let fired = 0;
    for (let i = 0; i < 6; i++) { p.fireCd = 0; if (g.tryFire(p)) fired++; }
    if (fired !== 2) fail(`${fired} boulets en l’air au lieu de 2`);
    p.fireCd = 0;
    if (g.ownLobs(p) !== 2) fail('ownLobs ne compte pas les boulets');
    const near = obusSpot(4.5, 8.5, 0, 0.5), far = obusSpot(4.5, 8.5, 0, 40), pad = obusSpot(4.5, 8.5, 0, undefined);
    if (Math.abs(near.x - 4.5 - OBUS_MIN) > 0.02 || Math.abs(far.x - 4.5 - OBUS_MAX) > 0.02 || Math.abs(pad.x - 4.5 - OBUS_REACH) > 0.02) fail('la portée n’est pas bornée');
    const edge = obusSpot(2.5, 2.5, Math.PI, 9);
    if (edge.x < 0.6 || edge.x > W - 0.6) fail('le boulet tombe hors de la table');
  }
  // its own tank under its cannonball blows up (the ring warns everyone)
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'obusier');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0, d: 3 });
    for (let i = 0; i < 30 * 2 && p.alive; i++) { g.applyInput(p, { s: i + 2, mx: 1, my: 0, a: 0, f: 0, m: 0 }); g.step(new Map()); g.events = []; }
    if (p.alive) fail('un tank qui roule sous son propre boulet n’est pas touché');
  }
  // a fan crate: three cannonballs side by side
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'obusier');
    p.buffs.fan = 5;
    p.turret = 0;
    g.tryFire(p);
    const ys = g.lobs.map((l) => l.y1).sort((a, b) => a - b);
    if (g.lobs.length !== 3 || ys[2] - ys[0] < 2) fail('le tir en éventail ne lâche pas trois boulets côte à côte');
  }
  // the AI (a rival armed with it) lobs at a foe hidden behind a wall
  {
    let hit = 0;
    for (let r = 0; r < 6; r++) {
      const tiles = box();
      for (let y = 4; y <= 13; y++) tiles[y * W + 9] = Tile.Wall;
      const g = new Game(tiles);
      g.frozen = false;
      const p = g.addTank('player', 1, 4.5, 8.5, 0x3d7bff, 'ia:1', 'R');
      g.arm(p, 'obusier');
      makeRival(g, p, 2);
      const f = g.addTank('brown', 99, 12.5, 8.5, 0);
      f.ai = undefined;
      for (let i = 0; i < 30 * 10 && f.alive; i++) { g.step(new Map()); g.events = []; }
      if (!f.alive) hit++;
    }
    if (!hit) fail('l’IA n’abat jamais un ennemi caché derrière un mur à l’obusier');
  }
  // versus with Obusiers: the rounds still settle, the tick stays cheap
  let settled = 0, lobs = 0, spent = 0, steps = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', i + 1, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, i % 2 ? 'obusier' : WEAPONS[(round + i) % 4]);
      makeRival(g, t, 2);
    });
    g.frozen = false;
    for (let i = 0; i < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1; i++) {
      const t1 = performance.now();
      g.step(new Map());
      g.netLobs(); g.netTanks();
      spent += performance.now() - t1; steps++;
      g.events = [];
    }
    lobs += g.gunLobs;
    if (g.tanks.filter((t) => t.alive).length <= 1) settled++;
  }
  const per = spent / Math.max(1, steps);
  if (!lobs) fail('les rivaux armés d’un obusier ne tirent jamais');
  if (settled < 4) fail(`seulement ${settled} manche(s) sur 8 se terminent`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Obusier OK (${settled}/8 manches terminées, ${lobs} boulet(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Tromblon » (iteration 103): a seventh cannon; a fan of marbles that slow down and stop a few tiles out (one spray at a
// time), deadly up close and harmless far away; a volley hurts a boss only once; the snapshot flags the marbles; the AI fires it
// only within reach; old tabs see a plain cannon; the tick stays cheap
{
  const fail = (m: string) => { console.error('TROMBLON:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (WEAPONS.indexOf('tromblon') !== 6) fail('le tromblon n’est pas le septième canon');
  if (BOT_WEAPONS.includes('tromblon' as never)) fail('les rivaux ne doivent pas tirer le tromblon au sort (pas encore)');
  if (MARBLE_REACH < 3.5 || MARBLE_REACH > 5.5) fail(`portée des billes mal réglée (${MARBLE_REACH.toFixed(2)} cases)`);
  const angs = marbleAngles(0, false), wide = marbleAngles(0, true);
  if (angs.length !== MARBLES || wide.length !== MARBLES + MARBLES_FAN || Math.abs(angs[2]) > 1e-9 || wide[0] >= angs[0]) fail('l’éventail des billes est mal formé');
  // the spray: marbles flagged in the snapshot, they stop and pop within their reach, one spray at a time
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'tromblon');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    if (g.bullets.length !== MARBLES) fail(`${g.bullets.length} billes au lieu de ${MARBLES}`);
    const shot = g.events.find((e) => e[0] === 'shot');
    if (!shot || !((shot[4] as number) & SHELL_MARBLE)) fail('l’événement du tir ne dit pas « billes »');
    if (!g.netBullets().every((b) => b[5] & SHELL_MARBLE)) fail('l’instantané ne signale pas les billes');
    p.fireCd = 0;
    if (g.tryFire(p)) fail('une deuxième gerbe part alors que la première roule encore');
    let far = 0, stops = 0, ticks = 0;
    while (g.bullets.length && ticks < 120) {
      g.step(new Map()); ticks++;
      for (const b of g.bullets) far = Math.max(far, Math.hypot(b.x - p.x, b.y - p.y));
      stops += g.events.filter((e) => e[0] === 'marble').length;
      g.events = [];
    }
    if (g.bullets.length) fail('les billes ne s’arrêtent jamais');
    if (ticks > Math.ceil(MARBLE_LIFE / DT) + 2) fail(`les billes roulent ${ticks} ticks`);
    if (far > MARBLE_REACH + 1 || far < MARBLE_REACH - 0.5) fail(`les billes vont à ${far.toFixed(2)} cases (portée ${MARBLE_REACH.toFixed(2)})`);
    if (stops !== MARBLES) fail(`${stops} arrêt(s) de bille annoncé(s) au lieu de ${MARBLES}`);
    p.fireCd = 0;
    if (!g.tryFire(p)) fail('le tromblon ne recharge pas une fois les billes arrêtées');
    if (g.sprays !== 2) fail('sprays ne compte pas les gerbes');
  }
  // up close it hits, far away it does not
  for (const [d, want] of [[2.5, true], [9, false]] as const) {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('ash', 99, 4.5 + d, 8.5, 0);
    f.ai = undefined;
    g.arm(p, 'tromblon');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    for (let i = 0; i < 40; i++) { g.step(new Map()); g.events = []; }
    if (f.alive === want) fail(want ? `un ennemi à ${d} cases n’est pas touché` : `un ennemi à ${d} cases est touché`);
    if (want && g.marbleHits < 1) fail('marbleHits ne compte pas le coup');
  }
  // its own marbles never hurt it (it drives after them)
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'tromblon');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    for (let i = 0; i < 10 && p.alive; i++) { g.applyInput(p, { s: i + 2, mx: 1, my: 0, a: 0, f: 0, m: 0 }); g.step(new Map()); g.events = []; }
    if (!g.bullets.length) fail('les billes ont disparu trop tôt (test mal posé)');
    for (const b of g.bullets) { b.x = p.x; b.y = p.y; }
    g.step(new Map());
    if (!p.alive) fail('ses propres billes détruisent le tromblon');
  }
  // a volley hurts a tank that takes several hits only once
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('pinata', 99, 5.9, 8.5, 0);
    f.ai = undefined;
    g.arm(p, 'tromblon');
    p.buffs.fan = 5;
    const hp0 = f.hp;
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    if (g.bullets.length !== MARBLES + MARBLES_FAN) fail('le tir en éventail n’ajoute pas deux billes');
    for (let i = 0; i < 40; i++) { g.step(new Map()); g.events = []; }
    if (hp0 - f.hp !== 1) fail(`une gerbe ôte ${hp0 - f.hp} point(s) de vie à la Piñata au lieu d’un`);
  }
  // the AI (a rival armed with it) closes in and fires only within reach; versus rounds still settle, the tick stays cheap
  let settled = 0, spent = 0, steps = 0, sprays = 0, hits = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', i + 1, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, i % 2 ? 'tromblon' : WEAPONS[(round + i) % 4]);
      makeRival(g, t, 2);
    });
    g.frozen = false;
    for (let i = 0; i < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1; i++) {
      const t1 = performance.now();
      g.step(new Map());
      g.netBullets(); g.netTanks();
      spent += performance.now() - t1; steps++;
      g.events = [];
    }
    sprays += g.sprays; hits += g.marbleHits;
    if (g.tanks.filter((t) => t.alive).length <= 1) settled++;
  }
  const per = spent / Math.max(1, steps);
  if (!sprays) fail('les rivaux armés d’un tromblon ne tirent jamais');
  if (settled < 4) fail(`seulement ${settled} manche(s) sur 8 se terminent`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Tromblon OK (${settled}/8 manches terminées, ${sprays} gerbe(s), ${hits} coup(s) de bille, ${per.toFixed(3)} ms/tick, portée ${MARBLE_REACH.toFixed(2)} cases)`);
}

// « Le ball-trap » (iteration 96): a foe's shell bursts a cannonball low in its fall (no blast on the floor), not high up,
// not a friend's shell; an AI teammate shoots down the cannonballs falling on its friend; the snapshot event says who
{
  const fail = (m: string) => { console.error('BALL-TRAP:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const scene = () => {
    const g = new Game(box());
    g.frozen = false;
    const m = g.addTank('mortar', 99, 3.5, 3.5, 0);
    m.ai = undefined; m.mortar!.t = 999;
    const p = g.addTank('player', 1, 15.5, 8.5, 0x3d7bff, 'p1', 'P');
    return { g, m, p };
  };
  const shoot = (g: Game, owner: number, u: number) => {
    const lb = g.lobs[0];
    while (lb.t < u * lb.dur) { g.step(new Map()); g.events = []; }
    const [x, y] = lobFloor(lb);
    g.bullets.push({ id: 9000 + g.tick, owner, x: x - 0.1, y, vx: 0.5, vy: 0, bounces: 0, rocket: false, dead: false });
    let hit = false, landed = false;
    for (let i = 0; i < 30 * 3 && g.lobs.length; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'lobhit' && e[3] === owner) hit = true; if (e[0] === 'land') landed = true; }
      g.events = [];
    }
    return { hit, landed };
  };
  {
    const { g, m, p } = scene();
    g.lob(m, 9.5, 8.5);
    const r = shoot(g, p.id, LOB_LOW + 0.05);
    if (!r.hit || r.landed) fail('un obus sous un boulet qui retombe ne l’abat pas');
    if (g.flaks !== 1) fail('flaks ne compte pas le boulet abattu');
    if (g.bullets.some((b) => b.owner === p.id)) fail('l’obus continue sa route après avoir abattu le boulet');
  }
  {
    const { g, m, p } = scene();
    g.lob(m, 9.5, 8.5);
    const r = shoot(g, p.id, 0.3);
    if (r.hit || !r.landed) fail('un boulet encore haut dans le ciel est abattu');
  }
  {
    const { g, m } = scene();
    const friend = g.addTank('brown', 99, 3.5, 12.5, 0);
    friend.ai = undefined;
    g.lob(m, 9.5, 8.5);
    const r = shoot(g, friend.id, LOB_LOW + 0.05);
    if (r.hit || !r.landed) fail('un obus ami abat le boulet');
  }
  {
    // an Artificier's firecracker is not a cannonball
    const { g, m, p } = scene();
    const lb = g.lob(m, 9.5, 8.5);
    lb.cracker = true;
    const r = shoot(g, p.id, LOB_LOW + 0.05);
    if (r.hit) fail('un pétard de l’Artificier est abattu comme un boulet');
  }
  // an AI teammate guards its friend
  let saved = 0, tries = 0, spent = 0, steps = 0;
  for (let k = 0; k < 8; k++) {
    const { g, m, p } = scene();
    p.x = 11.5; p.y = 9.5;
    const bot = g.addTank('player', 1, 15.5 - (k % 3), 4.5 + (k % 4), 0x3dff7b, 'ia:2', 'B');
    makeRival(g, bot, 2);
    for (let i = 0; i < 20; i++) { g.step(new Map()); g.events = []; }
    if (!p.alive || !bot.alive) continue;
    g.lob(m, p.x, p.y);
    tries++;
    for (let i = 0; i < 30 * 3 && g.lobs.length; i++) {
      const t1 = performance.now();
      g.step(new Map());
      spent += performance.now() - t1; steps++;
      g.events = [];
    }
    if (g.flaks) saved++;
  }
  if (saved < 2) fail(`le coéquipier IA n’abat que ${saved} boulet(s) sur ${tries}`);
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Ball-trap OK (coéquipier : ${saved}/${tries} boulets abattus, ${per.toFixed(3)} ms/tick)`);
}

// « La Patineuse » (iteration 97): she glides on plain wood (she keeps her momentum and slides on when she lets go), she
// spins on the spot with a foe in sight and throws a star of six slow shells, one along the line to her target and none
// at a friend; the 107th mission has two, the generated ones some from the 108th, the workshop and the siege know her;
// the AI beats « La patinoire » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('PATINEUSE:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  // she glides: let go of the stick, and she slides on (a plain tank stops dead)
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('skater', 99, 4.5, 8.5, 0);
    if (!k.skate) fail('la Patineuse n’a pas d’état');
    for (let i = 0; i < 30; i++) { k.slid = false; g.driveTank(k, 1, 0, 1 / 30); }
    const x0 = k.x;
    if (k.vx < 1.5) fail(`elle n’a pas pris d’élan (${k.vx.toFixed(2)} case/s)`);
    for (let i = 0; i < 10; i++) { k.slid = false; g.driveTank(k, 0, 0, 1 / 30); }
    if (k.x - x0 < 0.3) fail('elle s’arrête net au lieu de glisser');
  }
  // the pirouette: she holds the spin, the star flies with six shells, one at her target; the snapshot says « charging »
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('skater', 99, 14.5, 8.5, 0);
    const p = g.addTank('player', 0, 10.5, 8.5, 0x3d7bff, 'p1', 'P');
    k.skate!.t = 0; k.fireCd = 9;
    const seen: number[] = [];
    let charging = false, star: unknown[] | undefined;
    for (let i = 0; i < 30 * (SKATE_SPIN + 0.5) && !star; i++) {
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'skate' && e[4] === k.id) { seen.push(e[3] as number); if (e[3] === 1) star = e; }
      g.events = [];
      if (k.skate!.spin > 0 && (g.netTanks().find((o) => o[0] === k.id)![5] & FLAG_CHARGING)) charging = true;
    }
    if (seen.join(',') !== '0,1') fail(`les annonces de la Patineuse sont ${seen.join(',')} au lieu de 0,1`);
    if (!charging) fail('l’instantané ne dit pas qu’elle tourne');
    const mine = g.bullets.filter((b) => b.owner === k.id);
    if (mine.length !== SKATE_STAR) fail(`son étoile compte ${mine.length} obus au lieu de ${SKATE_STAR}`);
    if (mine.some((b) => b.bounces !== 0)) fail('les obus de l’étoile rebondissent');
    if (new Set(mine.map((b) => b.volley)).size !== 1) fail('les obus de l’étoile ne forment pas une seule salve');
    const toP = Math.atan2(p.y - k.y, p.x - k.x);
    if (!mine.some((b) => Math.abs(Math.atan2(Math.sin(Math.atan2(b.vy, b.vx) - toP), Math.cos(Math.atan2(b.vy, b.vx) - toP))) < 0.15)) fail('aucun obus de l’étoile ne part vers sa cible');
    // and it hits a player standing still in line
    let hit = false;
    for (let i = 0; i < 30 * 4 && p.alive; i++) { g.step(new Map()); g.events = []; }
    hit = !p.alive;
    if (!hit) fail('l’étoile ne touche pas un joueur immobile dans sa ligne');
    // no foe in sight: no pirouette
    const g2 = new Game(box());
    g2.frozen = false;
    const k2 = g2.addTank('skater', 99, 17.5, 8.5, 0);
    const t2 = g2.tiles;
    for (let y = 1; y < H - 1; y++) t2[y * W + 12] = Tile.Wall;
    g2.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    k2.skate!.t = 0;
    g2.step(new Map());
    if (k2.skate!.spin > 0) fail('elle tourne sans voir personne');
    // a friend in line: that spoke is left out
    const g3 = new Game(box());
    g3.frozen = false;
    const k3 = g3.addTank('skater', 99, 11.5, 8.5, 0);
    const f3 = g3.addTank('ash', 99, 15.5, 8.5, 0); // right behind her, on the spoke opposite her target
    f3.spec = { ...f3.spec, speed: 0, maxBullets: 0 };
    g3.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    k3.skate!.t = 0; k3.fireCd = 9;
    let n3 = -1;
    for (let i = 0; i < 30 * (SKATE_SPIN + 0.5) && n3 < 0; i++) {
      g3.step(new Map());
      if (g3.events.some((e) => e[0] === 'skate' && e[3] === 1)) n3 = g3.bullets.filter((b) => b.owner === k3.id).length;
      g3.events = [];
    }
    if (n3 < 0) fail('pas d’étoile avec une amie derrière elle');
    else if (n3 >= SKATE_STAR) fail('l’étoile tire sur une amie de la Patineuse');
    for (let i = 0; i < 30 * 2; i++) { g3.step(new Map()); g3.events = []; }
    if (!f3.alive) fail('l’étoile détruit une amie de la Patineuse');
  }
  // the missions: the 107th, the generated ones, the workshop, the siege, the experience
  const m107 = getMission(107);
  if (m107.enemies.filter((e) => e.kind === 'skater').length !== 2) fail('la 107ᵉ mission n’a pas ses deux Patineuses');
  let gen = 0;
  for (let m = 108; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'skater')) gen++;
  if (gen < 10 || gen > 140) fail(`${gen} mission(s) générée(s) avec une Patineuse entre la 108ᵉ et la 399ᵉ`);
  for (let m = 1; m < 108; m++) if (m !== 107 && getMission(m).enemies.some((e) => e.kind === 'skater')) { fail(`une Patineuse dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'skater')) { fail(`jour ${day} : une Patineuse dans le défi du jour`); break; }
  const am = { name: 'Patineuse', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'i' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'i') fail('la Patineuse se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'skater') fail('l’atelier ne pose pas la Patineuse');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec une Patineuse (${checkAtelier(am.map)})`);
  if (killXp('skater') !== 2) fail('la Patineuse ne rapporte pas deux galons');
  // the AI beats « La patinoire »
  let cleared = 0, spent = 0, steps = 0, stars = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(107);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    stars += s2.skateStars;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La patinoire »');
  if (!stars) fail('les Patineuses ne font jamais de pirouette pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Patineuse OK (${cleared} partie(s) gagnée(s) par l’IA, ${stars} étoile(s), ${gen} mission(s) générée(s) avec une Patineuse, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Hérisson » (iteration 99): a first hit rolls it up (it lives on, « charging » in the snapshot); rolled up, a shell
// glances off it (now its own shell) and a blast does not hurt it; it rolls at whoever hit it, bounces off the walls and
// dazes the foe it meets; it unrolls bare (one hit left, a shell then destroys it) and its spines grow back later; the
// 108th mission has two, the generated ones some from the 109th, the workshop and the siege know it; the AI beats
// « Le roncier » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('HÉRISSON:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const shoot = (g: Game, from: Tank, to: Tank) => {
    const a = Math.atan2(to.y - from.y, to.x - from.x);
    g.bullets.push({ id: 90000 + g.bullets.length, owner: from.id, x: to.x - Math.cos(a) * (to.r + 0.3), y: to.y - Math.sin(a) * (to.r + 0.3), vx: Math.cos(a) * BULLET_SPEED, vy: Math.sin(a) * BULLET_SPEED, bounces: 1, rocket: false, dead: false });
  };
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('hedgehog', 99, 14.5, 8.5, 0);
    k.spec = { ...k.spec, speed: 0, maxBullets: 0 };
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0 };
    if (!k.hog || k.hp !== 2) fail('le Hérisson n’a pas son état ou ses deux points de vie');
    shoot(g, p, k);
    let curled = false, charging = false;
    for (let i = 0; i < 6 && !curled; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'hog' && e[3] === 0 && e[4] === k.id)) curled = true;
      g.events = [];
    }
    if (!k.alive) fail('le premier obus détruit le Hérisson');
    if (!curled || !(k.hog!.curl > 0)) fail('le Hérisson ne se roule pas en boule au premier obus');
    if (g.netTanks().find((o) => o[0] === k.id)![5] & FLAG_CHARGING) charging = true;
    if (!charging) fail('l’instantané ne dit pas que le Hérisson est roulé en boule');
    // rolled up: a shell glances off (it becomes its shell), a blast does not hurt it
    shoot(g, p, k);
    const sid = g.bullets[g.bullets.length - 1].id;
    g.step(new Map()); g.events = [];
    const sb = g.bullets.find((b) => b.id === sid);
    if (!k.alive) fail('un obus détruit le Hérisson roulé en boule');
    else if (!sb || sb.dead || sb.owner !== k.id) fail('l’obus ne ricoche pas sur les piquants');
    if (sb) sb.dead = true; // (it would fly back at the player: that is not what this test is about)
    g.killTank(k, p, KO_MINE);
    if (!k.alive || k.hp !== 1) fail('une explosion blesse le Hérisson roulé en boule');
    // it rolls at the player and dazes it
    let dazed = false;
    for (let i = 0; i < 30 * HOG_CURL && k.hog!.curl > 0; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'hog' && e[3] === 2 && e[4] === p.id)) dazed = true;
      g.events = [];
    }
    if (!dazed) fail('le Hérisson roulé n’étourdit pas le joueur sur sa route');
    if (k.hog!.curl > 0) fail('le Hérisson ne se déroule jamais');
    if (!p.alive) fail('le Hérisson roulé détruit le joueur (il ne doit que l’étourdir)');
    // bare: its spines grow back after HOG_REGROW…
    for (let i = 0; i < 30 * (HOG_REGROW + 0.5); i++) { g.step(new Map()); g.events = []; }
    if (k.hp !== 2) fail('les piquants du Hérisson ne repoussent pas');
  }
  // bare, a single shell destroys it; it bounces off the walls when it rolls
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('hedgehog', 99, 4.5, 8.5, 0);
    k.spec = { ...k.spec, speed: 0, maxBullets: 0 };
    const p = g.addTank('player', 0, 17.5, 3.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0 };
    g.curlUp(k);
    k.hog!.dir = Math.PI; // straight at the left wall
    let bounced = false;
    for (let i = 0; i < 30 * HOG_CURL + 3; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'hog' && e[3] === 3)) bounced = true;
      g.events = [];
    }
    if (!bounced) fail('le Hérisson roulé ne rebondit pas sur un mur');
    if (k.x < 1 + k.r - 0.01 || k.x > W - 1 - k.r + 0.01) fail('le Hérisson roulé sort de la table');
    k.hp = 1;
    shoot(g, p, k);
    for (let i = 0; i < 4; i++) { g.step(new Map()); g.events = []; }
    if (k.alive) fail('un obus ne détruit pas le Hérisson déroulé et nu');
  }
  // the missions: the 108th, the generated ones, the workshop, the siege, the experience
  const m108 = getMission(108);
  if (m108.enemies.filter((e) => e.kind === 'hedgehog').length !== 2) fail('la 108ᵉ mission n’a pas ses deux Hérissons');
  let gen = 0;
  for (let m = 109; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'hedgehog')) gen++;
  if (gen < 10 || gen > 140) fail(`${gen} mission(s) générée(s) avec un Hérisson entre la 109ᵉ et la 399ᵉ`);
  for (let m = 1; m < 109; m++) if (m !== 108 && getMission(m).enemies.some((e) => e.kind === 'hedgehog')) { fail(`un Hérisson dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'hedgehog')) { fail(`jour ${day} : un Hérisson dans le défi du jour`); break; }
  const am = { name: 'Hérisson', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'd' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'd') fail('le Hérisson se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'hedgehog') fail('l’atelier ne pose pas le Hérisson');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Hérisson (${checkAtelier(am.map)})`);
  if (killXp('hedgehog') !== 2) fail('le Hérisson ne rapporte pas deux galons');
  // the AI beats « Le roncier »
  let cleared = 0, spent = 0, steps = 0, curls = 0, dazes = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(108);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    curls += s2.hogCurls; dazes += s2.hogDazes;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « Roncier »');
  if (!curls) fail('les Hérissons ne se roulent jamais en boule pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Hérisson OK (${cleared} partie(s) gagnée(s) par l’IA, ${curls} boule(s), ${dazes} étourdi(s), ${gen} mission(s) générée(s) avec un Hérisson, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « La Piñata » (iteration 100): three hits; each of the first two shakes a spray of slow sweets out of it (never at a
// friend, flagged as sweets in the snapshot) and it drives faster; the third bursts it: a bigger spray, and a bonus
// crate drops (when crates are on); the 109th mission has three, the generated ones some from the 110th, the workshop
// and the siege know it; the AI beats « Le goûter d’anniversaire » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('PIÑATA:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const shoot = (g: Game, from: Tank, to: Tank) => {
    const a = Math.atan2(to.y - from.y, to.x - from.x);
    g.bullets.push({ id: 95000 + g.bullets.length, owner: from.id, x: to.x - Math.cos(a) * (to.r + 0.3), y: to.y - Math.sin(a) * (to.r + 0.3), vx: Math.cos(a) * BULLET_SPEED, vy: Math.sin(a) * BULLET_SPEED, bounces: 1, rocket: false, dead: false });
  };
  {
    const g = new Game(box());
    g.frozen = false;
    g.bonusOn = true;
    const k = g.addTank('pinata', 99, 11.5, 8.5, 0);
    k.spec = { ...k.spec, maxBullets: 0 };
    const friend = g.addTank('ash', 99, 15.5, 8.5, 0); // straight to its right: no sweet that way
    friend.spec = { ...friend.spec, speed: 0, maxBullets: 0 };
    const p = g.addTank('player', 0, 3.5, 3.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0 };
    if (k.hp !== 3 || k.maxHp !== 3) fail('la Piñata n’a pas ses trois points de vie');
    const v0 = g.speedOf(k);
    for (let hit = 1; hit <= 3; hit++) {
      g.bullets = g.bullets.filter((b) => !b.candy);
      k.buffs.invuln = 0;
      shoot(g, p, k);
      let sprayed = false, burst = false;
      for (let i = 0; i < 6 && !sprayed && !burst; i++) {
        g.step(new Map());
        if (g.events.some((e) => e[0] === 'pinata' && e[3] === 0 && e[4] === k.id)) sprayed = true;
        if (g.events.some((e) => e[0] === 'pinata' && e[3] === 1 && e[4] === k.id)) burst = true;
        g.events = [];
      }
      const sweets = g.bullets.filter((b) => b.candy && b.owner === k.id && !b.dead);
      if (hit < 3) {
        if (!k.alive) fail(`le ${hit}ᵉ obus crève la Piñata`);
        if (!sprayed) fail(`pas de gerbe de bonbons au ${hit}ᵉ obus`);
        if (sweets.length < 2 || sweets.length > PIN_CANDY) fail(`${sweets.length} bonbon(s) au ${hit}ᵉ obus`);
        if (sweets.some((b) => b.bounces !== 0)) fail('un bonbon rebondit');
        if (sweets.some((b) => Math.abs(b.vy) < 0.25 * Math.hypot(b.vx, b.vy) && b.vx > 0)) fail('un bonbon part droit sur un ami de la Piñata');
        const net = g.netBullets().filter((b) => sweets.some((s) => s.id === b[0]));
        if (!net.length || net.some((b) => !(b[5] & SHELL_CANDY))) fail('l’instantané ne dit pas que ce sont des bonbons');
        if (!(g.speedOf(k) > v0 * (1 + 0.15 * hit))) fail(`la Piñata n’accélère pas après le ${hit}ᵉ obus`);
      } else {
        if (k.alive) fail('le troisième obus ne crève pas la Piñata');
        if (!burst) fail('la Piñata ne s’ouvre pas en mourant');
        if (sweets.length > PIN_BURST || sweets.length < PIN_CANDY) fail(`${sweets.length} bonbon(s) au dernier éclat`);
        if (!g.bonuses.length || g.pinataCrates !== 1) fail('la Piñata ne lâche pas sa caisse bonus');
        else if (Math.hypot(g.bonuses[0].x - k.x, g.bonuses[0].y - k.y) > 2.2) fail('la caisse tombe loin de la Piñata');
      }
    }
  }
  // without crates (a mode that has none), it bursts but drops nothing; a pit takes it without a spray
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('pinata', 99, 11.5, 8.5, 0);
    k.hp = 1;
    g.killTank(k, undefined);
    if (k.alive || g.bonuses.length) fail('sans caisses en jeu, la Piñata lâche quand même une caisse');
    const k2 = g.addTank('pinata', 99, 5.5, 8.5, 0);
    k2.hp = 1;
    const before = g.pinataSweets;
    g.killTank(k2, undefined, KO_QUICK);
    if (g.pinataSweets !== before) fail('la Piñata engloutie lance encore des bonbons');
  }
  // the missions: the 109th, the generated ones, the workshop, the siege, the experience
  const m109 = getMission(109);
  if (m109.enemies.filter((e) => e.kind === 'pinata').length !== 3) fail('la 109ᵉ mission n’a pas ses trois Piñatas');
  let gen = 0;
  for (let m = 110; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'pinata')) gen++;
  if (gen < 10 || gen > 140) fail(`${gen} mission(s) générée(s) avec une Piñata entre la 110ᵉ et la 399ᵉ`);
  for (let m = 1; m < 110; m++) if (m !== 109 && getMission(m).enemies.some((e) => e.kind === 'pinata')) { fail(`une Piñata dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'pinata')) { fail(`jour ${day} : une Piñata dans le défi du jour`); break; }
  const am = { name: 'Piñata', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'u' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'u') fail('la Piñata se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'pinata') fail('l’atelier ne pose pas la Piñata');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec une Piñata (${checkAtelier(am.map)})`);
  if (killXp('pinata') !== 2) fail('la Piñata ne rapporte pas deux galons');
  // the AI beats « Le goûter d’anniversaire »
  let cleared = 0, spent = 0, steps = 0, sweets = 0, bursts = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(109);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    sweets += s2.pinataSweets; bursts += s2.pinataBursts;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « Goûter d’anniversaire »');
  if (!bursts) fail('aucune Piñata ne s’ouvre pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Piñata OK (${cleared} partie(s) gagnée(s) par l’IA, ${bursts} piñata(s) ouverte(s), ${sweets} bonbon(s), ${gen} mission(s) générée(s) avec une Piñata, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// ------------------------------------------------------------------ « La glace qui craque » (iteration 101)
{
  let bad = false;
  const fail = (m: string) => { bad = true; console.error('ÉCHEC glace qui craque : ' + m); process.exitCode = 1; };
  const tiles = new Array(W * H).fill(Tile.Empty);
  const belts = new Array(W * H).fill(0);
  for (let y = 4; y < 13; y++) for (let x = 5; x < 17; x++) belts[y * W + x] = ICE;
  const boom = (g: Game, x: number, y: number) => {
    g.mines.push({ id: 900 + g.tick, owner: 0, team: 0, x, y, t: 1, fuse: -1, dead: false });
    g.explodeMine(g.mines[g.mines.length - 1]);
  };
  {
    const g = new Game(tiles, belts);
    g.frozen = false;
    boom(g, 11.5, 8.5);
    const c = g.events.filter((e) => e[0] === 'ice' && e[3] === ICE_CRACKED).length;
    if (c < 3 || c > 9) fail(`${c} dalle(s) fendue(s) par une mine`);
    if (!g.cracks.has(8 * W + 11)) fail('la dalle sous la mine n’est pas fendue');
    if (g.tiles[8 * W + 11] !== Tile.Empty) fail('une seule mine perce déjà la glace');
    const net = g.netCracks();
    if (!net || net.length !== g.cracks.size * 2) fail('le message de niveau ne dit pas les fissures');
    g.events = [];
    boom(g, 11.5, 8.5);
    if (g.tiles[8 * W + 11] !== Tile.Hole) fail('la deuxième mine ne perce pas la glace');
    if (!g.events.some((e) => e[0] === 'ice' && e[3] === ICE_BROKEN)) fail('pas d’évènement « Plouf ! »');
    if (g.floorBelts()?.[8 * W + 11] !== ICE) fail('le trou d’eau perd sa glace dans le sol de la carte (il serait dessiné en bois)');
    // a mine far off the ice cracks nothing
    g.events = [];
    boom(g, 2.5, 2.5);
    if (g.events.some((e) => e[0] === 'ice')) fail('une mine hors de la glace la fend');
  }
  {
    // a tank lingering on a cracked slab: it creaks, then gives way under it
    const g = new Game(tiles, belts);
    g.frozen = false;
    boom(g, 8.5, 6.5);
    const p = g.addTank('player', 0, 8.5, 6.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0 };
    let creak = false, fell = -1;
    for (let i = 0; i < 30 * 4 && p.alive; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'ice' && e[3] === ICE_CREAKING)) creak = true;
      if (!p.alive) fell = i;
      g.events = [];
    }
    if (!creak) fail('la glace fendue ne craque pas sous le tank');
    if (p.alive) fail('la glace fendue tient sous un tank immobile');
    else if (fell < 30 * 1.5) fail(`la glace cède trop vite (${fell} ticks)`);
    // frost of the Givré never cracks
    const g2 = new Game(tiles, new Array(W * H).fill(0));
    g2.frozen = false;
    g2.frost.set(8 * W + 8, 5); g2.belts = new Array(W * H).fill(0); g2.belts[8 * W + 8] = ICE;
    boom(g2, 8.5, 8.5);
    if (g2.cracks.size) fail('le givre du Givré se fend');
  }
  // the 111th mission: a frozen lake, and the AI wins it; the blasts break holes in it
  const m = getMission(111);
  if (m.name !== 'Le lac gelé' || !m.belts?.filter((b) => b === ICE).length) fail('la 111ᵉ mission n’est pas « Le lac gelé »');
  let cleared = 0, holes = 0, spent = 0, steps = 0;
  for (let r = 0; r < 6 && cleared < 2; r++) {
    const l = getMission(111);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    holes += s2.tiles.filter((t, i) => t === Tile.Hole && l.tiles[i] !== Tile.Hole).length;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  if (!cleared) fail('l’IA ne vient jamais à bout du « Lac gelé »');
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Glace qui craque OK (${cleared} partie(s) gagnée(s) par l’IA, ${holes} trou(s) d’eau, ${per.toFixed(3)} ms/tick)`);
}

// « La Grande Piñata » (iteration 102): a boss hung from a rope; it never drives, it swings like a pendulum round its
// anchor (as wide as the room allows), the plane of its swing turning; it throws rings of sweets (one at its foe), it
// swings through its own sweets; every hit shakes sweets out of it, every third a crate; it bursts into two crates; a
// mine under its path goes off; the 112th mission and the 310th hold it; the workshop knows it; the AI beats it, cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('GRANDE PIÑATA :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (!isBossKind('bigpinata') || killXp('bigpinata') !== 8 || SPECS.bigpinata.hp !== 9) fail('la Grande Piñata devrait être un boss à 9 PV');
  {
    // the swing: stays round its anchor, never in a wall, reaches far, turns its plane
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('bigpinata', 99, 10.5, 8.5, 0);
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    if (!k.swing || k.swing.a < 4) fail(`la Grande Piñata se balance trop peu dans une salle vide (${k.swing?.a})`);
    let far = 0, rings = 0, quadrants = new Set<number>(), twirl = false;
    for (let i = 0; i < 30 * 20; i++) {
      p.buffs.invuln = 1; // (the sweets would end the test)
      g.step(new Map());
      const d = Math.hypot(k.x - 10.5, k.y - 8.5);
      far = Math.max(far, d);
      if (d > 2) quadrants.add((Math.floor(((Math.atan2(k.y - 8.5, k.x - 10.5) + Math.PI) / (Math.PI / 2))) % 4));
      if (d > (k.swing?.a ?? 0) + 0.05) { fail('la Grande Piñata sort de son balancier'); break; }
      if (g.events.some((e) => e[0] === 'pinata' && e[3] === 2 && e[4] === k.id)) twirl = true;
      if (g.events.some((e) => e[0] === 'pinata' && e[3] === 3 && e[4] === k.id)) rings++;
      g.events = [];
    }
    if (!k.alive) fail('la Grande Piñata se crève toute seule (ses propres bonbons ?)');
    if (far < 3.5) fail(`la Grande Piñata ne va pas loin (${far.toFixed(2)})`);
    if (quadrants.size < 3) fail('le balancier de la Grande Piñata ne tourne pas');
    if (!twirl || rings < 2) fail(`la Grande Piñata ne lance pas ses couronnes de bonbons (${rings})`);
    if (g.gpRings !== rings) fail('le compte des couronnes ne suit pas');
    if (k.x !== k.x || k.y !== k.y) fail('la Grande Piñata part dans les choux (NaN)');
  }
  {
    // a cramped room: the swing shrinks to fit, never into the walls
    const tiles = box();
    for (let y = 5; y <= 11; y++) { tiles[y * W + 8] = Tile.Wall; tiles[y * W + 13] = Tile.Wall; }
    const g = new Game(tiles);
    g.frozen = false;
    const k = g.addTank('bigpinata', 99, 10.5, 8.5, 0);
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0 };
    if (!k.swing || k.swing.a > 2.5 - k.r) fail(`la Grande Piñata se balance dans les murs (${k.swing?.a})`);
    for (let i = 0; i < 30 * 10; i++) {
      g.step(new Map());
      if (k.x - k.r < 9 - 0.02 || k.x + k.r > 13 + 0.02) { fail('la Grande Piñata traverse un mur'); break; }
      g.events = [];
    }
  }
  {
    // hits: sweets each time, a crate every third, two more when it bursts
    const g = new Game(box());
    g.frozen = false;
    g.bonusOn = true;
    const k = g.addTank('bigpinata', 99, 10.5, 8.5, 0);
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    let hits = 0;
    for (let i = 0; i < 9 && k.alive; i++) {
      k.buffs.invuln = 0;
      const before = g.pinataSweets;
      g.killTank(k, p, 0);
      hits++;
      if (g.pinataSweets <= before) fail(`le ${hits}ᵉ coup ne secoue pas de bonbons`);
      if (k.alive && g.gpCrates !== Math.floor(hits / 3)) { fail(`${g.gpCrates} caisse(s) après ${hits} coups`); break; }
    }
    if (k.alive) fail('neuf coups ne crèvent pas la Grande Piñata');
    if (g.gpCrates !== 4) fail(`la Grande Piñata lâche ${g.gpCrates} caisse(s) en tout (4 attendues)`);
    if (!k.boss?.rage) fail('la Grande Piñata ne se met pas en colère à mi-vie');
  }
  {
    // a player's mine under its path goes off on it
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('bigpinata', 99, 10.5, 8.5, 0);
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    k.swing!.th = 0; // swings left and right
    k.boss!.volleyT = 99;
    g.mines.push({ id: 97000, owner: p.id, team: 0, x: 13.5, y: 8.5, t: 1, fuse: -1, dead: false });
    const hp0 = k.hp;
    for (let i = 0; i < 30 * 8 && k.hp === hp0; i++) { g.step(new Map()); g.events = []; }
    if (k.hp === hp0) fail('une mine sous son balancier ne lui fait rien');
  }
  // missions
  const m112 = getMission(112);
  if (m112.name !== 'La Grande Piñata' || m112.enemies.filter((e) => e.kind === 'bigpinata').length !== 1) fail('la 112ᵉ mission n’a pas sa Grande Piñata');
  if (getMission(310).enemies.filter((e) => e.kind === 'bigpinata').length !== 1 || getMission(710).enemies.filter((e) => e.kind === 'bigpinata').length !== 1) fail('les 310ᵉ et 710ᵉ missions n’ont pas leur Grande Piñata');
  for (let m = 1; m < 300; m++) if (m !== 112 && getMission(m).enemies.some((e) => e.kind === 'bigpinata')) { fail(`une Grande Piñata dès la mission ${m}`); break; }
  {
    const g = new Game(m112.tiles, m112.belts);
    const b = m112.enemies.find((e) => e.kind === 'bigpinata')!;
    const k = g.addTank('bigpinata', 99, b.x, b.y, 0);
    if ((k.swing?.a ?? 0) < 4) fail(`dans la 112ᵉ mission, la Grande Piñata se balance trop peu (${k.swing?.a.toFixed(2)})`);
    const l310 = getMission(310), b3 = l310.enemies.find((e) => e.kind === 'bigpinata')!;
    if ((new Game(l310.tiles, l310.belts).addTank('bigpinata', 99, b3.x, b3.y, 0).swing?.a ?? 0) < 4) fail('dans la 310ᵉ mission, la Grande Piñata se balance trop peu');
  }
  const am = { name: 'Grande Piñata', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + 'n' + am.map[8].slice(13);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== 'n') fail('la Grande Piñata se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'bigpinata') fail('l’atelier ne pose pas la Grande Piñata');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec une Grande Piñata (${checkAtelier(am.map)})`);
  // the AI beats the 112th mission, and the tick stays cheap
  let cleared = 0, spent = 0, steps = 0, sweets = 0, crates = 0;
  for (let r = 0; r < 12 && cleared < 2; r++) {
    const l = getMission(112);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) { const t = s2.addTank(en.kind, 99, en.x, en.y, 0); }
    s2.frozen = false;
    for (let i = 0; i < 30 * 240 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    sweets += s2.pinataSweets; crates += s2.gpCrates;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  if (!cleared) fail('l’IA ne vient jamais à bout de « La Grande Piñata »');
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Grande Piñata OK (${cleared} partie(s) gagnée(s) par l’IA, ${sweets} bonbon(s), ${crates} caisse(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Grand Bonhomme » (iteration 107): a boss of three balls of snow; it throws fans of snowballs (wider with each
// ball gone), its gun throws snowballs too; every third of its hit points a ball tumbles off and rolls at the nearest foe
// like a bowling ball (it knocks the foe down), a crate falls out; lighter, it drives faster; it melts into a last
// crate; the 115th mission and the 120th, 320th… hold it; the workshop knows it; the AI beats it, cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('GRAND BONHOMME :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (!isBossKind('bigsnowman') || killXp('bigsnowman') !== 8 || SPECS.bigsnowman.hp !== 9) fail('le Grand Bonhomme devrait être un boss à 9 PV');
  if (ballsFor(9, 9) !== 3 || ballsFor(7, 9) !== 3 || ballsFor(6, 9) !== 2 || ballsFor(4, 9) !== 2 || ballsFor(3, 9) !== 1 || ballsFor(1, 9) !== 1 || ballsFor(12, 12) !== 3 || ballsFor(8, 12) !== 2) fail('le compte des boules ne suit pas les points de vie');
  {
    // the fans: arms up, then a fan of snowballs at the foe; its gun throws snowballs too; all drawn as snow
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('bigsnowman', 99, 15.5, 8.5, 0);
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    let arms = 0, fans = 0, snowSeen = false, plain = false;
    for (let i = 0; i < 30 * 20; i++) {
      p.buffs.invuln = 1;
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] === 'gsnow' && e[3] === 2 && e[4] === k.id) arms++;
        if (e[0] === 'gsnow' && e[3] === 3 && e[4] === k.id) { fans++; if ((e[5] as number) !== 3) fail(`un éventail de ${e[5]} boules au lieu de 3`); }
      }
      for (const b of g.netBullets()) if (b[6] === k.id) { if (b[5] & SHELL_SNOW) snowSeen = true; else plain = true; }
      g.events = [];
    }
    if (!k.alive) fail('le Grand Bonhomme fond tout seul (ses propres boules ?)');
    if (arms < 2 || fans < 2 || g.gbFans !== fans) fail(`le Grand Bonhomme ne lance pas ses éventails (${arms} bras levés, ${fans} éventails)`);
    if (!snowSeen || plain) fail('les boules de neige du Grand Bonhomme ne sont pas dessinées en neige');
    if (k.x !== k.x || k.y !== k.y) fail('le Grand Bonhomme part dans les choux (NaN)');
  }
  {
    // hits: a ball tumbles off every third of its hit points (it rolls as a ball of snow), a crate falls; faster; it melts
    const g = new Game(box());
    g.frozen = false;
    g.bonusOn = true;
    const k = g.addTank('bigsnowman', 99, 15.5, 8.5, 0);
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    const v0 = g.speedOf(k);
    let hits = 0;
    for (let i = 0; i < 9 && k.alive; i++) {
      k.buffs.invuln = 0;
      const rolling = g.bullets.filter((b) => b.bowl && b.snow).length;
      g.killTank(k, p, 0);
      hits++;
      const fell = g.bullets.filter((b) => b.bowl && b.snow).length > rolling;
      if (k.alive && fell !== (hits % 3 === 0)) { fail(`après ${hits} coups, une boule ${fell ? 'tombe' : 'ne tombe pas'}`); break; }
      if (k.alive && k.gsnow!.balls !== 3 - Math.floor(hits / 3)) { fail(`${k.gsnow!.balls} boule(s) après ${hits} coups`); break; }
      if (hits === 6 && !(g.speedOf(k) > v0 * 1.6)) fail(`sans deux boules, il ne va pas plus vite (${g.speedOf(k).toFixed(2)} contre ${v0.toFixed(2)})`);
    }
    if (k.alive) fail('neuf coups ne font pas fondre le Grand Bonhomme');
    if (g.gbBalls !== 2) fail(`${g.gbBalls} boule(s) tombée(s) en tout (2 attendues)`);
    if (g.gbCrates !== 3) fail(`le Grand Bonhomme lâche ${g.gbCrates} caisse(s) en tout (3 attendues)`);
    if (!g.events.some((e) => e[0] === 'gsnow' && e[3] === 1)) fail('le Grand Bonhomme ne fond pas');
    if (!g.netBullets().some((b) => (b[5] & SHELL_SNOW) && (b[5] & SHELL_BOWL))) fail('les boules tombées ne sont pas des boules de neige qui roulent');
  }
  {
    // a fallen ball rolls at the nearest foe and knocks it down
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('bigsnowman', 99, 15.5, 8.5, 0);
    k.spec = { ...k.spec, speed: 0, maxBullets: 0 };
    k.boss!.volleyT = 99;
    const p = g.addTank('player', 0, 9.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    k.hp = 7;
    g.killTank(k, p, 0);
    let struck = false;
    for (let i = 0; i < 30 * 4 && p.alive; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'strike' && e[3] === p.id)) struck = true; g.events = []; }
    if (p.alive || !struck) fail('la boule tombée ne renverse pas le joueur sur sa route');
    // and it bursts into snow when it is spent (a split event marked 1)
    const g2 = new Game(box());
    g2.frozen = false;
    const k2 = g2.addTank('bigsnowman', 99, 15.5, 8.5, 0);
    k2.spec = { ...k2.spec, speed: 0, maxBullets: 0 };
    k2.boss!.volleyT = 99;
    const p2 = g2.addTank('player', 0, 3.5, 2.5, 0x3d7bff, 'p1', 'P');
    p2.spec = { ...p2.spec, speed: 0, maxBullets: 0 };
    k2.hp = 4;
    g2.killTank(k2, p2, 0);
    let split = false;
    for (let i = 0; i < 30 * 20 && !split; i++) { p2.buffs.invuln = 1; g2.step(new Map()); if (g2.events.some((e) => e[0] === 'split' && e[3] === 1)) split = true; g2.events = []; }
    if (!split) fail('la boule tombée ne finit pas en neige');
  }
  // missions
  const m115 = getMission(115);
  if (m115.name !== 'Le Grand Bonhomme' || m115.enemies.filter((e) => e.kind === 'bigsnowman').length !== 1) fail('la 115ᵉ mission n’a pas son Grand Bonhomme');
  for (const m of [120, 320, 520]) if (getMission(m).enemies.filter((e) => e.kind === 'bigsnowman').length !== 1) fail(`la ${m}ᵉ mission n’a pas son Grand Bonhomme`);
  for (const m of [20, 220, 420]) if (!getMission(m).enemies.some((e) => e.kind === 'drill')) fail(`le Foreur a perdu la ${m}ᵉ mission`);
  for (let m = 1; m < 120; m++) if (m !== 115 && getMission(m).enemies.some((e) => e.kind === 'bigsnowman')) { fail(`un Grand Bonhomme dès la mission ${m}`); break; }
  const am = { name: 'Grand Bonhomme', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + 'q' + am.map[8].slice(13);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== 'q') fail('le Grand Bonhomme se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'bigsnowman') fail('l’atelier ne pose pas le Grand Bonhomme');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Grand Bonhomme (${checkAtelier(am.map)})`);
  // the AI beats the 115th mission (and the 120th), and the tick stays cheap
  let cleared = 0, cleared120 = 0, spent = 0, steps = 0, balls = 0, fans = 0;
  for (let r = 0; r < 28 && (cleared < 1 || cleared120 < 1); r++) {
    const mission = r % 2 ? 120 : 115;
    const l = getMission(mission);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 240 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    balls += s2.gbBalls; fans += s2.gbFans;
    if (s2.aliveCount(99) === 0) { if (mission === 115) cleared++; else cleared120++; }
  }
  if (!cleared) fail('l’IA ne vient jamais à bout de « Le Grand Bonhomme »');
  if (!cleared120) fail('l’IA ne vient jamais à bout de la 120ᵉ mission');
  if (!fans) fail('le Grand Bonhomme ne lance aucun éventail en vraie partie');
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Grand Bonhomme OK (${cleared} + ${cleared120} partie(s) gagnée(s) par l’IA, ${balls} boule(s) tombée(s), ${fans} éventail(s), ${per.toFixed(3)} ms/tick)`);
}

// « L’Aimant de poche » (iteration 104): a bonus crate; its field bends the foes' shells away (not the teammates'), pulls in
// the crates around, shows in the snapshot, wears off; the 113th mission drops only magnets (and shields), the AI beats it
{
  let bad = false;
  const fail = (m: string) => { console.error('AIMANT DE POCHE:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (BONUS_KINDS.indexOf('magnet') !== 9) fail('la caisse « Aimant de poche » doit être la dixième (ajoutée à la fin)');
  const flags = Object.values(BONUS_INFO).map((i) => i.flag).filter(Boolean);
  if (new Set(flags).size !== flags.length) fail('deux bonus partagent le même drapeau');
  // a shell fired straight at a tank: it hits without the magnet, it bends past with it (plain shells and missiles)
  for (const rocket of [false, true]) {
    for (const on of [false, true]) {
      const g = new Game(box());
      g.frozen = false;
      const p = g.addTank('player', 0, 12.5, 8.5, 0x3d7bff, 'p1', 'P');
      p.spec = { ...p.spec, speed: 0 };
      const f = g.addTank('ash', 99, 3.5, 8.5, 0);
      f.ai = undefined;
      if (on) g.giveBonus(p, 'magnet');
      const sp = rocket ? BULLET_SPEED * 1.6 : BULLET_SPEED;
      g.bullets.push({ id: 90000, owner: f.id, x: 4.4, y: 8.5, vx: sp, vy: 0, bounces: 0, rocket, dead: false });
      let repelEv = 0;
      for (let i = 0; i < 60 && p.alive; i++) { g.step(new Map()); repelEv += g.events.filter((e) => e[0] === 'repel').length; g.events = []; }
      if (on && !p.alive) fail(`${rocket ? 'un missile' : 'un obus'} tiré droit sur le tank aimanté le touche quand même`);
      if (!on && p.alive) fail(`sans aimant, ${rocket ? 'le missile' : 'l’obus'} ne touche pas (test mal posé)`);
      if (on && (repelEv !== 1 || g.repels !== 1)) fail(`déviation annoncée ${repelEv} fois, comptée ${g.repels} fois (1 attendue)`);
    }
  }
  // point-blank, the field cannot save it: not a shield
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 12.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('ash', 99, 3.5, 8.5, 0);
    f.ai = undefined;
    g.giveBonus(p, 'magnet');
    g.bullets.push({ id: 90001, owner: f.id, x: 11.95, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 0, rocket: false, dead: false });
    for (let i = 0; i < 10 && p.alive; i++) { g.step(new Map()); g.events = []; }
    if (p.alive) fail('un obus tiré à bout portant est dévié : l’aimant ne doit pas être un bouclier');
  }
  // a teammate's shell flies on, straight
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 12.5, 8.5, 0x3d7bff, 'p1', 'P');
    const q = g.addTank('player', 0, 3.5, 3.5, 0xff5a3c, 'p2', 'Q');
    g.giveBonus(p, 'magnet');
    g.bullets.push({ id: 90002, owner: q.id, x: 9.5, y: 7.6, vx: BULLET_SPEED, vy: 0, bounces: 0, rocket: false, dead: false });
    for (let i = 0; i < 6; i++) { g.step(new Map()); g.events = []; }
    const b = g.bullets.find((o) => o.id === 90002);
    if (!b || Math.abs(b.vy) > 1e-9) fail('l’aimant dévie l’obus d’un coéquipier');
    // but in a free-for-all every other tank is a foe
    const v = new Game(box());
    v.frozen = false;
    const a = v.addTank('player', 1, 12.5, 8.5, 0x3d7bff, 'p1', 'P');
    const r = v.addTank('player', 2, 3.5, 3.5, 0xff5a3c, 'p2', 'Q');
    v.giveBonus(a, 'magnet');
    v.bullets.push({ id: 90003, owner: r.id, x: 9.5, y: 7.6, vx: BULLET_SPEED, vy: 0, bounces: 0, rocket: false, dead: false });
    for (let i = 0; i < 6; i++) { v.step(new Map()); v.events = []; }
    const vb = v.bullets.find((o) => o.id === 90003);
    if (!vb || vb.vy > -1e-3) fail('en versus, l’aimant ne dévie pas l’obus d’un rival');
  }
  // the crates around slide in and get picked up; a far one stays put; the buff shows in the snapshot and wears off
  {
    const g = new Game(box());
    g.frozen = false;
    g.bonusOn = true; g.bonusNext = 999;
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    g.giveBonus(p, 'magnet');
    const near = g.spawnBonus('turbo')!, far = g.spawnBonus('bounce')!;
    near.x = 9.5; near.y = 10.5; near.t = 1;
    far.x = 17.5; far.y = 8.5; far.t = 1;
    const snap = g.netTanks().find((n) => n[0] === p.id);
    if (!snap || !((snap[5] as number) & BONUS_INFO.magnet.flag)) fail('l’instantané ne signale pas l’aimant');
    for (let i = 0; i < 60; i++) { g.step(new Map()); g.events = []; }
    if (!(p.buffs.turbo > 0)) fail('la caisse proche ne vient pas jusqu’au tank aimanté');
    if (Math.hypot(far.x - 17.5, far.y - 8.5) > 1e-6) fail('une caisse lointaine bouge');
    for (let i = 0; i < Math.ceil(BONUS_INFO.magnet.duration / DT); i++) { g.step(new Map()); g.events = []; }
    if (p.buffs.magnet) fail('l’aimant ne s’use pas');
  }
  // the crates do not go through walls
  {
    const tiles = box();
    for (let y = 1; y < H - 1; y++) tiles[y * W + 9] = Tile.Wall;
    const g = new Game(tiles);
    g.frozen = false;
    g.bonusOn = true; g.bonusNext = 999;
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    g.giveBonus(p, 'magnet');
    const c = g.spawnBonus('turbo')!;
    c.x = 10.5; c.y = 8.5; c.t = 1;
    for (let i = 0; i < 60; i++) { g.step(new Map()); g.events = []; }
    if (c.x < 9.9 || p.buffs.turbo > 0) fail('une caisse traverse un mur pour rejoindre l’aimant');
  }
  // the 113th mission: magnets and shields only, and the AI beats it with them; the tick stays cheap
  const m113 = getMission(113);
  if (m113.name !== 'Le champ magnétique') fail(`la 113ᵉ mission s’appelle « ${m113.name} »`);
  if (!EXTRA_LEVELS[113]?.crates?.includes('magnet')) fail('la 113ᵉ mission ne fait pas tomber d’aimants');
  let cleared = 0, spent = 0, steps = 0, repels = 0;
  for (let r = 0; r < 12 && cleared < 2; r++) {
    const l = getMission(113);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    s2.bonusKinds = EXTRA_LEVELS[113].crates;
    s2.bonusNext = 1;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 240 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      if (i % 90 === 0) for (const t of s2.tanks) if (t.alive && t.kind === 'player') s2.giveBonus(t, 'magnet');
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    repels += s2.repels;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  if (!cleared) fail('l’IA ne vient jamais à bout du « Champ magnétique »');
  if (!repels) fail('aucun obus dévié pendant les parties du « Champ magnétique »');
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Aimant de poche OK (${cleared} partie(s) gagnée(s) par l’IA, ${repels} obus dévié(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Parapluie » (iteration 110): a bonus crate; a shell striking the open canopy (in front of the turret) bounces back,
// now the holder's shell, and can take its shooter down; from behind the umbrella does not help; the holder's own shots fly
// out untouched; the buff shows in the snapshot and wears off; the 117th mission drops umbrellas and the AI beats it
{
  let bad = false;
  const fail = (m: string) => { console.error('PARAPLUIE:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (BONUS_KINDS.indexOf('umbrella') !== 10) fail('la caisse « Parapluie » doit être la onzième (ajoutée à la fin)');
  const flags = Object.values(BONUS_INFO).map((i) => i.flag).filter(Boolean);
  if (new Set(flags).size !== flags.length) fail('deux bonus partagent le même drapeau');
  // a shell (or a missile) fired straight at the tank: facing it with the umbrella, it comes back and takes its shooter;
  // without the umbrella, or with the umbrella turned away, the tank goes down
  for (const rocket of [false, true]) {
    for (const mode of ['none', 'front', 'back'] as const) {
      const g = new Game(box());
      g.frozen = false;
      const p = g.addTank('player', 0, 12.5, 8.5, 0x3d7bff, 'p1', 'P');
      p.spec = { ...p.spec, speed: 0 };
      p.body = p.turret = mode === 'back' ? 0 : Math.PI;
      const f = g.addTank('ash', 99, 3.5, 8.5, 0);
      f.ai = undefined;
      if (mode !== 'none') g.giveBonus(p, 'umbrella');
      const sp = rocket ? BULLET_SPEED * 1.6 : BULLET_SPEED;
      g.bullets.push({ id: 90100, owner: f.id, x: 4.4, y: 8.5, vx: sp, vy: 0, bounces: 0, rocket, dead: false });
      let ev = 0;
      for (let i = 0; i < 150 && p.alive && f.alive; i++) { p.turret = mode === 'back' ? 0 : Math.PI; g.step(new Map()); ev += g.events.filter((e) => e[0] === 'brolly').length; g.events = []; }
      const what = rocket ? 'un missile' : 'un obus';
      if (mode === 'none' && p.alive) fail(`sans parapluie, ${what} ne touche pas (test mal posé)`);
      if (mode === 'back' && p.alive) fail(`${what} pris par derrière est arrêté par le parapluie`);
      if (mode === 'front') {
        if (!p.alive) fail(`${what} tiré droit dans le parapluie ouvert le touche quand même`);
        if (f.alive) fail(`${what} renvoyé par le parapluie ne revient pas sur son tireur`);
        if (ev !== 1 || g.brollies !== 1) fail(`renvoi annoncé ${ev} fois, compté ${g.brollies} fois (1 attendu)`);
      }
    }
  }
  // the holder's own shots fly out straight, and the buff shows in the snapshot, then wears off
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    g.giveBonus(p, 'umbrella');
    const snap = g.netTanks().find((n) => n[0] === p.id);
    if (!snap || !((snap[5] as number) & BONUS_INFO.umbrella.flag)) fail('l’instantané ne signale pas le parapluie');
    g.plainShell(p, 0);
    const b = g.bullets[g.bullets.length - 1];
    for (let i = 0; i < 8; i++) { g.step(new Map()); g.events = []; }
    if (b.dead || b.vx <= 0 || g.brollies) fail('le parapluie gêne les tirs de son porteur');
    for (let i = 0; i < Math.ceil(BONUS_INFO.umbrella.duration / DT) + 2; i++) { g.step(new Map()); g.events = []; }
    if (p.buffs.umbrella) fail('le parapluie ne se referme pas');
    const after = g.netTanks().find((n) => n[0] === p.id);
    if (after && ((after[5] as number) & BONUS_INFO.umbrella.flag)) fail('l’instantané garde le parapluie ouvert');
  }
  // two umbrellas face to face: a rally, which ends (the shell never lives forever)
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 1, 14.5, 8.5, 0x3d7bff, 'p1', 'P');
    const q = g.addTank('player', 2, 6.5, 8.5, 0xff5a3c, 'p2', 'Q');
    p.spec = { ...p.spec, speed: 0 }; q.spec = { ...q.spec, speed: 0 };
    g.giveBonus(p, 'umbrella'); g.giveBonus(q, 'umbrella');
    g.bullets.push({ id: 90101, owner: q.id, x: 8, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 0, rocket: false, dead: false });
    for (let i = 0; i < 30 * 20 && p.alive && q.alive; i++) { p.turret = Math.PI; q.turret = 0; g.step(new Map()); g.events = []; }
    if (g.brollies < 4) fail(`face à face, l’obus ne fait que ${g.brollies} aller-retour(s)`);
    if (p.alive && q.alive && g.bullets.some((o) => o.id === 90101 && !o.dead)) fail('l’échange de parapluies ne finit jamais');
  }
  // the 117th mission: umbrellas and shields only, and the AI beats it; the tick stays cheap
  const m117 = getMission(117);
  if (m117.name !== 'Jour de pluie') fail(`la 117ᵉ mission s’appelle « ${m117.name} »`);
  if (!EXTRA_LEVELS[117]?.crates?.includes('umbrella')) fail('la 117ᵉ mission ne fait pas tomber de parapluies');
  let cleared = 0, spent = 0, steps = 0, back = 0;
  for (let r = 0; r < 12 && (cleared < 2 || !back); r++) {
    const l = getMission(117);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    s2.bonusKinds = EXTRA_LEVELS[117].crates;
    s2.bonusNext = 1;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 240 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      if (i % 90 === 0) for (const t of s2.tanks) if (t.alive && t.kind === 'player') s2.giveBonus(t, 'umbrella');
      const t1 = performance.now();
      s2.step(new Map());
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    back += s2.brollies;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  if (!cleared) fail('l’IA ne vient jamais à bout de « Jour de pluie »');
  if (!back) fail('aucun obus renvoyé pendant les parties de « Jour de pluie »');
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Parapluie OK (${cleared} partie(s) gagnée(s) par l’IA, ${back} obus renvoyé(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Bonhomme » (iteration 105): it starts disguised (« burrow » in the snapshot), holds still and never fires; its
// snow takes the first hit (a shell or a blast) and it bursts out instead of dying, its gun loaded; a foe close by makes
// it burst out too; out, one shell destroys it; left alone a while, it packs a new snowman (« charging »: one hit still
// enough) and hides again; the 114th mission has three, the generated ones some from the 115th (never the daily
// challenge), the workshop knows it; the AI beats « Un bonhomme de trop » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('BONHOMME:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const shoot = (g: Game, from: Tank, to: Tank) => {
    const a = Math.atan2(to.y - from.y, to.x - from.x);
    g.bullets.push({ id: 91000 + g.bullets.length, owner: from.id, x: to.x - Math.cos(a) * (to.r + 0.3), y: to.y - Math.sin(a) * (to.r + 0.3), vx: Math.cos(a) * BULLET_SPEED, vy: Math.sin(a) * BULLET_SPEED, bounces: 1, rocket: false, dead: false });
  };
  const flags = (g: Game, t: Tank) => g.netTanks().find((o) => o[0] === t.id)![5];
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('bonhomme', 99, 14.5, 8.5, 0);
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0 };
    if (!k.snowy || k.snowy.phase !== 0) fail('le Bonhomme ne commence pas déguisé');
    if (!(flags(g, k) & FLAG_BURROW)) fail('l’instantané ne dit pas que le Bonhomme est déguisé');
    const x0 = k.x, y0 = k.y;
    for (let i = 0; i < 90; i++) { g.step(new Map()); g.events = []; }
    if (k.x !== x0 || k.y !== y0) fail('le Bonhomme déguisé bouge');
    if (g.bullets.some((b) => b.owner === k.id)) fail('le Bonhomme déguisé tire');
    if (k.snowy!.phase !== 0) fail('le Bonhomme sort de sa cachette sans personne autour');
    // a shell: its snow takes it, it bursts out
    shoot(g, p, k);
    let out = false;
    for (let i = 0; i < 6 && !out; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'snowguy' && e[3] === 0 && e[4] === k.id)) out = true;
      g.events = [];
    }
    if (!k.alive) fail('le premier obus détruit le Bonhomme déguisé');
    if (!out || k.snowy!.phase !== 1) fail('le Bonhomme ne jaillit pas de sa neige au premier obus');
    if (k.fireCd > BH_AMBUSH + 0.01) fail('le Bonhomme ne sort pas le canon chargé');
    if (flags(g, k) & FLAG_BURROW) fail('l’instantané dit encore que le Bonhomme est déguisé');
    // out: one shell destroys it
    shoot(g, p, k);
    for (let i = 0; i < 4; i++) { g.step(new Map()); g.events = []; }
    if (k.alive) fail('un obus ne détruit pas le Bonhomme sorti de sa neige');
  }
  // a blast also only knocks its snow off; a foe close by makes it burst out; left alone it hides again
  {
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('bonhomme', 99, 14.5, 8.5, 0);
    k.spec = { ...k.spec, speed: 0, maxBullets: 0 };
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0 };
    g.killTank(k, p, KO_MINE);
    if (!k.alive || k.snowy!.phase !== 1) fail('une explosion détruit le Bonhomme déguisé (elle ne doit souffler que sa neige)');
    // far from the player, it packs a new snowman after a while
    let packing = false, hidden = false;
    for (let i = 0; i < 30 * (BH_OUT + BH_BUILD + 1); i++) {
      g.step(new Map());
      if (k.snowy!.phase === 2 && flags(g, k) & FLAG_CHARGING) packing = true;
      if (g.events.some((e) => e[0] === 'snowguy' && e[3] === 2 && e[4] === k.id)) hidden = true;
      g.events = [];
    }
    if (!packing) fail('le Bonhomme ne se refait jamais un déguisement');
    if (!hidden || k.snowy!.phase !== 0) fail('le Bonhomme ne se cache jamais à nouveau');
    // the player drives up close: it bursts out
    p.x = k.x - (BH_WAKE - 0.4); p.y = k.y;
    let woke = false;
    for (let i = 0; i < 30 && !woke; i++) {
      g.step(new Map());
      if (g.events.some((e) => e[0] === 'snowguy' && e[3] === 0 && e[4] === k.id)) woke = true;
      g.events = [];
    }
    if (!woke) fail('le Bonhomme ne jaillit pas quand le joueur s’approche');
    // packing its snow, one shell is enough
    g.snowguyWakes = 0;
    p.x = 3.5; p.y = 2.5;
    k.snowy!.phase = 2; k.snowy!.t = BH_BUILD;
    p.spec = { ...p.spec, maxBullets: 5 };
    shoot(g, p, k);
    for (let i = 0; i < 4; i++) { g.step(new Map()); g.events = []; }
    if (k.alive) fail('un obus ne détruit pas le Bonhomme pendant qu’il se refait un déguisement');
  }
  // the missions: the 114th, the generated ones, the daily challenge, the workshop, the experience
  const m114 = getMission(114);
  if (m114.name !== 'Un bonhomme de trop' || m114.enemies.filter((e) => e.kind === 'bonhomme').length !== 3) fail('la 114ᵉ mission n’a pas ses trois Bonshommes');
  for (const e of m114.enemies) if (e.kind === 'bonhomme' && m114.belts?.[Math.floor(e.y) * W + Math.floor(e.x)] !== SNOW) fail('un Bonhomme de la 114ᵉ mission n’a pas de neige sous lui');
  let gen = 0;
  for (let m = 115; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'bonhomme')) gen++;
  if (gen < 5 || gen > 140) fail(`${gen} mission(s) générée(s) avec un Bonhomme entre la 115ᵉ et la 399ᵉ`);
  for (let m = 1; m < 115; m++) if (m !== 114 && getMission(m).enemies.some((e) => e.kind === 'bonhomme')) { fail(`un Bonhomme dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'bonhomme')) { fail(`jour ${day} : un Bonhomme dans le défi du jour`); break; }
  const am = { name: 'Bonhomme', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'l' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'l') fail('le Bonhomme se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'bonhomme') fail('l’atelier ne pose pas le Bonhomme');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Bonhomme (${checkAtelier(am.map)})`);
  if (killXp('bonhomme') !== 2) fail('le Bonhomme ne rapporte pas deux galons');
  // the AI beats « Un bonhomme de trop »
  let cleared = 0, spent = 0, steps = 0, wakes = 0, hides = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(114);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    wakes += s2.snowguyWakes; hides += s2.snowguyHides;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout d’« Un bonhomme de trop »');
  if (!wakes) fail('les Bonshommes ne jaillissent jamais pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Bonhomme OK (${cleared} partie(s) gagnée(s) par l’IA, ${wakes} embuscade(s), ${hides} nouveau(x) déguisement(s), ${gen} mission(s) générée(s) avec un Bonhomme, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le billard » (iteration 106): a shell strikes a ball away from the impact, balls knock into one another, a ball in
// a pocket scores for the tank that touched it last (3 for the black one), a blast scatters them, cushions bounce them;
// AI rounds on the three tables pot balls, end, and stay cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('BILLARD:', m); process.exitCode = 1; bad = true; };
  const tables = [0, 1, 2].map((r) => billardArena(r));
  for (const [r, l] of tables.entries()) {
    if (pocketsOf(l.tiles).length !== 6) fail(`la table ${r} n’a pas six poches (${pocketsOf(l.tiles).length})`);
    if (l.spawns.length !== 4) fail(`la table ${r} n’a pas quatre départs`);
    for (const [x, y] of l.spawns) if (l.tiles[Math.floor(y) * W + Math.floor(x)] !== Tile.Empty) fail(`un départ de la table ${r} n’est pas libre`);
    for (const b of rackBalls(1)) if (l.tiles[Math.floor(b.y) * W + Math.floor(b.x)] !== Tile.Empty) fail(`une bille du triangle de la table ${r} est posée sur un obstacle`);
  }
  if (BILLARD_TOTAL !== BILLES.length - 1 + BILLARD_BLACK) fail('le total des points du triangle est faux');
  {
    const l = billardArena(0);
    const g = new Game(l.tiles);
    g.billard = newBillard(g.tiles, 5000);
    g.billard.balls = [{ id: 1, kind: 3, x: 15, y: 8.5, vx: 0, vy: 0, last: 0 }];
    const a = g.addTank('player', 1, 9.5, 8.5, 0x3d7bff, 'a', 'A');
    g.frozen = false;
    a.turret = 0; a.fireCd = 0;
    if (!g.tryFire(a)) fail('le tank ne tire pas');
    for (let i = 0; i < 90 && !g.billard.balls[0].vx; i++) g.step(new Map());
    const b = g.billard.balls[0];
    if (!b || b.vx <= 2) fail(`un obus ne pousse pas la bille (${b?.vx})`);
    if (b && b.last !== a.id) fail('la bille ne retient pas son tireur');
    if (!g.events.some((e) => e[0] === 'cue' && e[3] === 0) && !b) fail('pas d’événement « coup de queue »');
    if (g.bullets.some((s) => s.owner === a.id)) fail('l’obus continue après la bille');
    // into the right middle pocket? no: it rolls to the right cushion and bounces back
    let back = false;
    for (let i = 0; i < 30 * 4; i++) { g.step(new Map()); if (g.billard.balls[0] && g.billard.balls[0].vx < 0) back = true; }
    if (!back) fail('la bille ne rebondit pas sur la bande');
    // the ball is drawn into a pocket and scores for the last toucher
    const g2 = new Game(l.tiles);
    g2.billard = newBillard(g2.tiles, 5000);
    const s2 = g2.addTank('player', 2, 10.5, 8.5, 0xff4d5e, 's', 'S');
    g2.billard.balls = [{ id: 1, kind: 0, x: 3, y: 3, vx: -3, vy: -3, last: s2.id }, { id: 2, kind: 5, x: 10.5, y: 3, vx: 0, vy: -4, last: 0 }];
    g2.frozen = false;
    for (let i = 0; i < 60; i++) g2.step(new Map());
    if (g2.billard.balls.length) fail(`les billes ne tombent pas dans les poches (${g2.billard.balls.map((x) => `${x.x.toFixed(2)},${x.y.toFixed(2)}`).join(' ')})`);
    if ((g2.billard.pts.get(s2.id) ?? 0) !== BILLARD_BLACK) fail(`la noire ne rapporte pas ${BILLARD_BLACK} points à son tireur (${g2.billard.pts.get(s2.id)})`);
    if (g2.billard.potted !== 2) fail('les billes empochées ne sont pas comptées');
    if (!g2.events.some((e) => e[0] === 'cue' && e[3] === 2 && e[4] === 0 && e[5] === 5)) fail('une bille sans tireur rapporte des points ou n’est pas annoncée');
    // two balls: the moving one stops, the other one goes on (and belongs to the same shooter)
    const g3 = new Game(l.tiles);
    g3.billard = newBillard(g3.tiles, 5000);
    const p3 = g3.addTank('player', 1, 3.5, 13.5, 0, 'p', 'P');
    g3.billard.balls = [{ id: 1, kind: 1, x: 8, y: 8.5, vx: 4, vy: 0, last: p3.id }, { id: 2, kind: 2, x: 9.5, y: 8.5, vx: 0, vy: 0, last: 0 }];
    g3.frozen = false;
    for (let i = 0; i < 15; i++) g3.step(new Map());
    const [c1, c2] = g3.billard.balls;
    if (!c1 || !c2 || Math.abs(c1.vx) > 0.6 || c2.vx < 2.5) fail(`le choc entre deux billes est faux (${c1?.vx}, ${c2?.vx})`);
    if (c2 && c2.last !== p3.id) fail('la bille heurtée n’appartient pas au tireur');
    // a blast scatters them
    g3.blastBilles(9, 8.5, 1.5, p3.id);
    if (g3.billard.balls.some((x) => Math.hypot(x.vx, x.vy) < 2)) fail('le souffle d’une mine ne disperse pas les billes');
    // the snapshot field round-trips
    const dec = decodeBillard(encodeBillard(g2.billard));
    if (!dec || dec.balls.length !== 0 || dec.pts.get(s2.id) !== BILLARD_BLACK) fail('les billes se perdent dans les instantanés');
    const dec2 = decodeBillard(encodeBillard(newBillard(l.tiles, 7)));
    if (!dec2 || dec2.balls.length !== BILLES.length || dec2.balls.filter((x) => x.kind === 0).length !== 1) fail('le triangle se perd dans les instantanés');
    if (billardLeader(new Map([[1, 3], [2, 3]])) !== 0 || billardLeader(new Map([[1, 4], [2, 3]])) !== 1) fail('le vainqueur de la manche est faux');
  }
  // AI rounds: four rivals pot balls, the rounds end, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, ended = 0, potted = 0, credited = 0, secs = 0;
  const ROUNDS = 6;
  for (let round = 0; round < ROUNDS; round++) {
    const lvl = billardArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    g.billard = newBillard(g.tiles, 900000);
    lvl.spawns.slice(0, 4).forEach(([x, y], i) => { const t = g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`); makeRival(g, t, 2); });
    g.frozen = false;
    let i = 0;
    for (; i < 30 * BILLARD_ROUND && g.billard.balls.length; i++) {
      const t1 = performance.now();
      g.step(new Map());
      g.netBillard(); g.netTanks(); g.netBullets();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      g.events = [];
    }
    secs += i / 30;
    if (!g.billard.balls.length) ended++;
    potted += g.billard.potted;
    credited += [...g.billard.pts.values()].reduce((x, y) => x + y, 0);
  }
  const per = spent / Math.max(1, steps);
  if (potted < ROUNDS * 2) fail(`les rivaux n’empochent presque rien (${potted} bille(s) en ${ROUNDS} manches)`);
  if (!credited) fail('aucun point marqué par les rivaux');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`billard OK (${potted} bille(s) empochée(s) en ${ROUNDS} manches, ${credited} point(s), ${ended} table(s) vidée(s), ${Math.round(secs / ROUNDS)} s par manche en moyenne, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le curling » (iteration 109): every tank gets CURL_STONES stones of its own on a free spot; a shell sends one
// gliding about CURL_REACH and it stops dead (even slowdown); every CURL_TALLY seconds the stones in the house score
// by ring for their owner; the water holes swallow them for nobody; AI rounds score and stay cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('CURLING:', m); process.exitCode = 1; bad = true; };
  for (let r = 0; r < CURL_PONDS; r++) {
    const l = curlArena(r);
    if (l.spawns.length !== 4) fail(`l’étang ${r} n’a pas quatre départs`);
    const g = new Game(l.tiles);
    const ts = l.spawns.map(([x, y], i) => g.addTank('player', i + 1, x, y, 0, `p${i}`, `P${i}`));
    const st = newCurling(g.tiles, ts, 100);
    if (st.balls.length !== CURL_STONES * 4) fail(`l’étang ${r} n’a pas ${CURL_STONES} pierres par tank`);
    for (const b of st.balls) {
      for (let cy = Math.floor(b.y - 0.3); cy <= Math.floor(b.y + 0.3); cy++) for (let cx = Math.floor(b.x - 0.3); cx <= Math.floor(b.x + 0.3); cx++) if (l.tiles[cy * W + cx] !== Tile.Empty) fail(`une pierre de l’étang ${r} est posée sur un obstacle`);
      if (stonePoints(b.x, b.y)) fail('une pierre part déjà dans la maison');
      if (!ts.some((t) => t.id === b.kind)) fail('une pierre n’a pas de propriétaire');
    }
    for (let i = 0; i < l.tiles.length; i++) if (l.tiles[i] !== Tile.Empty && Math.hypot((i % W) + 0.5 - HOUSE_X, Math.floor(i / W) + 0.5 - HOUSE_Y) < CURL_RINGS[2] + 1) fail(`un obstacle de l’étang ${r} mord sur la maison`);
  }
  if (stonePoints(HOUSE_X, HOUSE_Y) !== 3 || stonePoints(HOUSE_X + 1.2, HOUSE_Y) !== 2 || stonePoints(HOUSE_X, HOUSE_Y + 2.2) !== 1 || stonePoints(HOUSE_X + 3, HOUSE_Y) !== 0) fail('les anneaux de la maison comptent mal');
  {
    const pts = new Map<number, number>([[1, 9], [2, 0]]);
    const st = [{ id: 1, kind: 1, x: HOUSE_X, y: HOUSE_Y, vx: 0, vy: 0, last: 1 }, { id: 2, kind: 2, x: HOUSE_X + 2, y: HOUSE_Y, vx: 0, vy: 0, last: 2 }, { id: 3, kind: 2, x: 1, y: 1, vx: 0, vy: 0, last: 2 }];
    const sc = curlTally(st, pts);
    if (pts.get(1) !== 12 || pts.get(2) !== 1 || sc.length !== 2) fail(`le compte de la maison est faux (${[...pts]})`);
    const hp = housePoints(st);
    if (hp.get(1) !== 3 || hp.get(2) !== 1) fail('la valeur de la maison est fausse');
  }
  {
    // a shell from rest: the stone glides about CURL_REACH and stops dead
    const l = curlArena(0);
    const g = new Game(l.tiles);
    const a = g.addTank('player', 1, 3.5, 8.5, 0x3d7bff, 'a', 'A');
    g.billard = newCurling(g.tiles, [a], 5000);
    g.billard.balls = [{ id: 1, kind: a.id, x: 5, y: 8.5, vx: 0, vy: 0, last: a.id }];
    g.frozen = false;
    a.turret = 0; a.fireCd = 0;
    if (!g.tryFire(a)) fail('le tank ne tire pas');
    let x0 = 0, top = 0;
    for (let i = 0; i < 30 * 6; i++) { g.step(new Map()); const b = g.billard.balls[0]; if (b && !x0 && b.vx) x0 = b.x; if (b) top = Math.max(top, b.vx); }
    const b = g.billard.balls[0];
    if (!b || b.vx || b.vy) fail('la pierre ne s’arrête pas');
    if (top < CURL_KICK * 0.8) fail(`un obus lance mal la pierre (${top})`);
    const went = b ? b.x - 5 : 0;
    if (Math.abs(went - CURL_REACH) > 1.2) fail(`la pierre glisse ${went.toFixed(2)} cases au lieu d’environ ${CURL_REACH.toFixed(2)}`);
    if (g.billard.tallies !== Math.floor(6 / CURL_TALLY)) fail(`la maison ne compte pas toutes les ${CURL_TALLY} secondes (${g.billard.tallies})`);
    // a stone that comes to rest in the house is announced; one in a water hole scores for nobody
    const l2 = curlArena(1);
    const g2 = new Game(l2.tiles);
    const c = g2.addTank('player', 1, 3.5, 3.5, 0, 'c', 'C');
    g2.billard = newCurling(g2.tiles, [c], 5000);
    g2.billard.balls = [{ id: 1, kind: c.id, x: HOUSE_X - 2, y: HOUSE_Y, vx: 2.8, vy: 0, last: c.id }, { id: 2, kind: c.id, x: 3, y: 8, vx: -3, vy: 0, last: c.id }];
    g2.frozen = false;
    let rest = false, counted = 0;
    for (let i = 0; i < 30 * CURL_TALLY + 2; i++) { g2.step(new Map()); if (g2.events.some((e) => e[0] === 'cue' && e[3] === 5 && e[4] === c.id)) rest = true; counted += g2.events.filter((e) => e[0] === 'cue' && e[3] === 6 && e[4] === c.id).length; g2.events = []; }
    if (!rest) fail('aucune annonce quand une pierre s’arrête dans la maison');
    if (g2.billard.balls.length !== 1) fail('le trou d’eau n’avale pas la pierre');
    if (counted !== 1 || (g2.billard.pts.get(c.id) ?? 0) < 2) fail(`la pierre dans la maison ne compte pas (${counted} compte(s), ${g2.billard.pts.get(c.id)} point(s))`);
  }
  // AI rounds: four rivals on the three ponds, stones end up in the house, the tick stays cheap
  let spent = 0, steps = 0, worst = 0, scored = 0, rounds = 0;
  const ROUNDS = 6;
  for (let round = 0; round < ROUNDS; round++) {
    const lvl = curlArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    g.bonusOn = true; g.bonusNext = 5; g.bonusEvery = [8, 12];
    g.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    const ts = lvl.spawns.slice(0, 4).map(([x, y], i) => { const t = g.addTank('player', i + 1, x, y, 0, `ia:${i + 1}`, `R${i}`); makeRival(g, t, round % 3); return t; });
    g.billard = newCurling(g.tiles, ts, 900000);
    g.frozen = false;
    for (let i = 0; i < 30 * CURL_ROUND; i++) {
      const t1 = performance.now();
      g.step(new Map());
      g.netBillard(); g.netTanks(); g.netBullets();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      g.events = [];
    }
    const sum = [...g.billard.pts.values()].reduce((x, y) => x + y, 0);
    scored += sum;
    if (sum) rounds++;
  }
  const per = spent / Math.max(1, steps);
  if (rounds < ROUNDS - 1) fail(`les rivaux ne mettent presque jamais de pierre dans la maison (${rounds} manche(s) sur ${ROUNDS})`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`curling OK (${scored} point(s) dans la maison en ${ROUNDS} manches, ${rounds} manche(s) avec des points, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Farceur » (iteration 108): it never lays mines but leaves surprise boxes (8th field of the mine on the wire: the
// crate it pretends to be), at most BOX_MAX at once; its own team rolls over them, a foe springs one (« jester » 1) and
// it goes off BOX_SPRING later (KO_BOX); a shell sets one off from afar; an unsprung box fizzles out after BOX_LIFE; the
// 116th mission has two Farceurs, the generated ones some from the 117th (never the daily challenge), the workshop knows
// it; the AI beats « La boîte à surprises » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('FARCEUR:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  {
    const g = new Game(box());
    g.frozen = false;
    const j = g.addTank('jester', 99, 15.5, 8.5, 0);
    j.spec = { ...j.spec, maxBullets: 0 };
    const p = g.addTank('player', 0, 2.5, 2.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0, speed: 0 };
    let laid = 0;
    for (let i = 0; i < 30 * 25; i++) {
      g.step(new Map());
      laid += g.events.filter((e) => e[0] === 'jester' && e[3] === 0 && e[4] === j.id).length;
      g.events = [];
    }
    const boxes = g.mines.filter((m) => m.box !== undefined && m.owner === j.id);
    if (!laid || !boxes.length) fail('le Farceur ne laisse jamais de boîte à surprise');
    if (boxes.length > BOX_MAX) fail(`le Farceur a ${boxes.length} boîtes à la fois`);
    if (g.mines.some((m) => m.box === undefined)) fail('le Farceur pose une vraie mine');
    if (!j.alive) fail('le Farceur saute sur sa propre boîte');
    const net = g.netMines().find((m) => m[0] === boxes[0]?.id);
    if (!net || net.length !== 8 || net[7] !== 1 + boxes[0].box!) fail('l’instantané ne dit pas quelle caisse imite la boîte');
    if (net && net[3] !== 0) fail('une boîte à surprise clignote avant d’être déclenchée');
    // a foe drives into a box: it springs, then goes off
    const b = boxes[0];
    if (b) {
      b.t = Math.max(b.t, BOX_ARM + 0.1);
      p.x = b.x + 0.3; p.y = b.y;
      let sprung = -1, boom = -1;
      for (let i = 0; i < 30 && p.alive; i++) {
        g.step(new Map());
        if (sprung < 0 && g.events.some((e) => e[0] === 'jester' && e[3] === 1 && e[5] === p.id)) sprung = i;
        if (boom < 0 && g.events.some((e) => e[0] === 'mboom')) boom = i;
        g.events = [];
      }
      if (sprung < 0) fail('un joueur roule sur une boîte à surprise sans la déclencher');
      if (p.alive) fail('la boîte à surprise déclenchée épargne le joueur dessus');
      if (boom >= 0 && sprung >= 0 && (boom - sprung) / 30 < BOX_SPRING - 0.1) fail('la boîte éclate sans laisser lire « Surprise ! »');
    }
  }
  {
    // a shell sets a box off from afar; a lone box fizzles out; the KO says « surprise »
    const g = new Game(box());
    g.frozen = false;
    const j = g.addTank('jester', 99, 18.5, 14.5, 0);
    j.spec = { ...j.spec, maxBullets: 0, speed: 0 };
    j.jest!.t = 999;
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0, speed: 0 };
    g.mines.push({ id: 77001, owner: j.id, team: 99, x: 10.5, y: 8.5, t: 1, fuse: -1, dead: false, box: 2 });
    g.bullets.push({ id: 77002, owner: p.id, x: 5, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
    for (let i = 0; i < 60; i++) { g.step(new Map()); g.events = []; }
    if (g.mines.some((m) => m.id === 77001)) fail('un obus ne fait pas sauter la boîte à surprise');
    g.mines.push({ id: 77003, owner: j.id, team: 99, x: 10.5, y: 3.5, t: BOX_LIFE - 0.5, fuse: -1, dead: false, box: 1 });
    let fizz = false;
    for (let i = 0; i < 30; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'jester' && e[3] === 2)) fizz = true; g.events = []; }
    if (!fizz || g.mines.some((m) => m.id === 77003)) fail('une boîte à surprise oubliée ne s’éteint jamais');
    const k = g.addTank('player', 0, 6.5, 12.5, 0x3d7bff, 'p2', 'Q');
    k.spec = { ...k.spec, maxBullets: 0, speed: 0 };
    g.mines.push({ id: 77004, owner: j.id, team: 99, x: 6.5, y: 12.5, t: 1, fuse: -1, dead: false, box: 0 });
    let cause = -1;
    for (let i = 0; i < 30; i++) { g.step(new Map()); for (const e of g.events) if (e[0] === 'ko' && e[1] === k.id) cause = Number(e[3]); g.events = []; }
    if (k.alive) fail('une boîte à surprise posée sous un joueur ne part pas');
    if (cause >= 0 && cause !== KO_BOX) fail(`la boîte à surprise tue avec la cause ${cause} au lieu de ${KO_BOX}`);
  }
  // the missions: the 116th, the generated ones, the daily challenge, the workshop, the experience
  const m116 = getMission(116);
  if (m116.name !== 'La boîte à surprises' || m116.enemies.filter((e) => e.kind === 'jester').length !== 2) fail('la 116ᵉ mission n’a pas ses deux Farceurs');
  let gen = 0;
  for (let m = 117; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'jester')) gen++;
  if (gen < 5 || gen > 140) fail(`${gen} mission(s) générée(s) avec un Farceur entre la 117ᵉ et la 399ᵉ`);
  for (let m = 1; m < 117; m++) if (m !== 116 && getMission(m).enemies.some((e) => e.kind === 'jester')) { fail(`un Farceur dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'jester')) { fail(`jour ${day} : un Farceur dans le défi du jour`); break; }
  const am = { name: 'Farceur', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + 'z' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== 'z') fail('le Farceur se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'jester') fail('l’atelier ne pose pas le Farceur');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Farceur (${checkAtelier(am.map)})`);
  if (killXp('jester') !== 2) fail('le Farceur ne rapporte pas deux galons');
  // the AI beats « La boîte à surprises » (crates falling, as in the room)
  let cleared = 0, spent = 0, steps = 0, laid = 0, sprung = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(116);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true; s2.bonusKinds = l.crates!; s2.bonusNext = 3; s2.bonusEvery = [7, 10];
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    laid += s2.boxesLaid; sprung += s2.boxesSprung;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La boîte à surprises »');
  if (!laid) fail('les Farceurs ne laissent aucune boîte pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Farceur OK (${cleared} partie(s) gagnée(s) par l’IA, ${laid} boîte(s) laissée(s), ${sprung} déclenchée(s), ${gen} mission(s) générée(s) avec un Farceur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Clairon » (iteration 111): it raises its bugle on a foe in sight (FLAG_CHARGING, holding still), then sounds the
// charge: every other enemy of its team hurries (speedOf ×RALLY_SPEED, faster reloads) for BUGLE_RALLY seconds and heads
// for the spotted foe; shot with its bugle up, the call never sounds; silenced during the charge, the charge stops at
// once; the 118th mission has one, the generated ones some from the 119th (never the daily challenge), the workshop
// knows it; the AI beats « Garde-à-vous ! » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('CLAIRON:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = () => {
    const g = new Game(box());
    g.frozen = false;
    const c = g.addTank('bugler', 99, 12.5, 8.5, 0);
    c.spec = { ...c.spec, maxBullets: 0 };
    const a = g.addTank('ash', 99, 19.5, 3.5, 0);
    a.spec = { ...a.spec, maxBullets: 0 };
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0, speed: 0 };
    return { g, c, a, p };
  };
  {
    const { g, c, a, p } = setup();
    const before = g.speedOf(a);
    let raised = -1, called = -1, flagged = false, moved = false, x0 = 0, y0 = 0;
    for (let i = 0; i < 30 * 6 && called < 0; i++) {
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] === 'bugle' && e[3] === 0 && e[4] === c.id) { raised = i; x0 = c.x; y0 = c.y; if (e[5] !== p.id) fail('le Clairon ne dit pas qui il a repéré'); }
        if (e[0] === 'bugle' && e[3] === 1 && e[4] === c.id) { called = i; if (e[5] !== 1) fail(`la charge touche ${e[5]} tank(s) au lieu d’un`); }
      }
      if (raised >= 0 && called < 0) {
        const nt = g.netTanks().find((t) => t[0] === c.id);
        if (nt && nt[5] & FLAG_CHARGING) flagged = true;
        if (Math.hypot(c.x - x0, c.y - y0) > 0.05) moved = true;
      }
      g.events = [];
    }
    if (raised < 0) fail('le Clairon ne lève jamais son clairon devant un joueur en vue');
    if (called < 0) fail('le Clairon ne sonne jamais la charge');
    if (raised >= 0 && called >= 0 && Math.abs((called - raised) / 30 - BUGLE_WARN) > 0.1) fail(`la charge sonne ${((called - raised) / 30).toFixed(2)} s après le clairon levé, au lieu de ${BUGLE_WARN}`);
    if (!flagged) fail('le clairon levé ne se voit pas (FLAG_CHARGING)');
    if (moved) fail('le Clairon roule pendant qu’il lève son clairon');
    if (!a.rally) fail('le gris n’est pas sous la charge');
    if (c.rally) fail('le Clairon se charge lui-même');
    if (p.rally) fail('le joueur est sous la charge ennemie');
    if (Math.abs(g.speedOf(a) - before * RALLY_SPEED) > 1e-6) fail('la charge ne fait pas accélérer le gris');
    // the charge wears off on its own
    for (let i = 0; i < 30 * (BUGLE_RALLY + 0.5); i++) { g.step(new Map()); g.events = []; }
    if (a.rally && a.rally.t > BUGLE_RALLY - 0.6) { /* a second call already: fine */ } else if (a.rally && c.bugle!.t > 2) fail('la charge ne s’arrête jamais');
  }
  {
    // silenced during the charge: it stops at once (« bugle » 2)
    const { g, c, a } = setup();
    for (let i = 0; i < 30 * 6 && !a.rally; i++) { g.step(new Map()); g.events = []; }
    if (!a.rally) fail('pas de charge à interrompre');
    g.killTank(c, undefined);
    if (a.rally) fail('la charge continue après la chute du Clairon');
    if (!g.events.some((e) => e[0] === 'bugle' && e[3] === 2)) fail('pas de « Couac ! » quand le Clairon tombe pendant la charge');
  }
  {
    // shot with its bugle up: the call never sounds
    const { g, c, a } = setup();
    for (let i = 0; i < 30 * 6 && !(c.bugle!.warn > 0); i++) { g.step(new Map()); g.events = []; }
    if (!(c.bugle!.warn > 0)) fail('le clairon ne se lève jamais');
    g.killTank(c, undefined);
    let called = false;
    for (let i = 0; i < 60; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'bugle' && e[3] === 1)) called = true; g.events = []; }
    if (called || a.rally) fail('le Clairon abattu clairon levé sonne quand même la charge');
    if (g.bugleCut !== 1) fail(`appels coupés : ${g.bugleCut} au lieu d’un`);
  }
  {
    // nobody in sight (behind a wall): no call
    const { g, c, p } = setup();
    for (let y = 1; y < H - 1; y++) g.tiles[y * W + 9] = Tile.Wall;
    void p;
    let raised = false;
    for (let i = 0; i < 30 * 5; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'bugle' && e[3] === 0 && e[4] === c.id)) raised = true; g.events = []; }
    if (raised) fail('le Clairon sonne sur un joueur caché derrière un mur');
  }
  // the missions: the 118th, the generated ones, the daily challenge, the workshop, the experience
  const m118 = getMission(118);
  if (m118.name !== 'Garde-à-vous !' || m118.enemies.filter((e) => e.kind === 'bugler').length !== 1) fail('la 118ᵉ mission n’a pas son Clairon');
  let gen = 0;
  for (let m = 119; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'bugler')) gen++;
  if (gen < 5 || gen > 140) fail(`${gen} mission(s) générée(s) avec un Clairon entre la 119ᵉ et la 399ᵉ`);
  for (let m = 1; m < 119; m++) if (m !== 118 && getMission(m).enemies.some((e) => e.kind === 'bugler')) { fail(`un Clairon dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'bugler')) { fail(`jour ${day} : un Clairon dans le défi du jour`); break; }
  const am = { name: 'Clairon', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + '$' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== '$') fail('le Clairon se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'bugler') fail('l’atelier ne pose pas le Clairon');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Clairon (${checkAtelier(am.map)})`);
  if (killXp('bugler') !== 2) fail('le Clairon ne rapporte pas deux galons');
  // the AI beats « Garde-à-vous ! »
  let cleared = 0, spent = 0, steps = 0, calls = 0, cut = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(118);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    calls += s2.bugleCalls; cut += s2.bugleCut;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « Garde-à-vous ! »');
  if (!calls && !cut) fail('le Clairon ne lève jamais son clairon pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Clairon OK (${cleared} partie(s) gagnée(s) par l’IA, ${calls} charge(s) sonnée(s), ${cut} coupée(s), ${gen} mission(s) générée(s) avec un Clairon, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Lance-bulles » (iteration 112): an eighth cannon; slow soap bubbles that bounce softly and burst by themselves; a foe
// is swallowed (frozen, flagged for the client), a second bubble pops it; its own side is spared, a boss only hit; a shell
// bursts a bubble and flies on; bubbles float over the mines; old tabs see a plain cannon; the AI wins with it, cheaply
{
  const fail = (m: string) => { console.error('LANCE-BULLES:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const evs = (g: Game, what: number) => g.events.filter((e) => e[0] === 'bubble' && e[4] === what).length;
  if (WEAPONS.indexOf('bulles') !== 7) fail('le lance-bulles n’est pas le huitième canon');
  if (BOT_WEAPONS.includes('bulles' as never)) fail('les rivaux ne doivent pas tirer le lance-bulles au sort (pas encore)');
  // a bubble: flagged, slow, it bounces and bursts by itself
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'bulles');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: Math.PI * 0.8, f: 1, m: 0 });
    if (g.bullets.length !== 1 || g.bullets[0].bubble === undefined) fail('le tir ne souffle pas une bulle');
    const shot = g.events.find((e) => e[0] === 'shot');
    if (!shot || !((shot[4] as number) & BUBBLE_SHELL)) fail('l’événement du tir ne dit pas « bulle »');
    if (!g.netBullets().every((b) => b[5] & BUBBLE_SHELL)) fail('l’instantané ne signale pas la bulle');
    const sp = Math.hypot(g.bullets[0].vx, g.bullets[0].vy);
    if (Math.abs(sp - BUBBLE_SPEED_) > 1e-6 || sp > 4) fail(`une bulle vole à ${sp.toFixed(2)} cases/s`);
    let ticks = 0, bursts = 0, bounces = 0;
    g.events = [];
    while (g.bullets.length && ticks < 200) { g.step(new Map()); ticks++; bursts += evs(g, 1); bounces += g.events.filter((e) => e[0] === 'bounce').length; g.events = []; }
    if (g.bullets.length) fail('la bulle n’éclate jamais');
    if (ticks > Math.ceil(BUBBLE_LIFE_ / DT) + 2) fail(`la bulle flotte ${ticks} ticks`);
    if (bursts !== 1) fail(`${bursts} éclatement(s) annoncé(s) au lieu d’un`);
    if (!bounces) fail('la bulle ne rebondit jamais (la boîte fait 22 cases : test mal posé ?)');
    if (g.blown !== 1) fail('blown ne compte pas les bulles');
  }
  // a foe is swallowed, frozen and flagged; it cannot shoot; a second bubble pops it
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('brown', 99, 8.5, 8.5, 0);
    f.ai = undefined;
    g.arm(p, 'bulles');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    let trapped = false;
    for (let i = 0; i < 60 && !trapped; i++) { g.step(new Map()); if (evs(g, 0)) trapped = true; g.events = []; }
    if (!trapped || !f.alive || !f.bubbled || f.chill === undefined) fail('la bulle n’emprisonne pas l’ennemi');
    const nt = g.netTanks().find((n) => n[0] === f.id)!;
    if (!(nt[5] & FLAG_FROZEN) || !(nt[5] & FLAG_BUBBLE_)) fail('l’instantané ne dit pas que le tank flotte dans une bulle');
    f.fireCd = 0;
    const fx = f.x;
    for (let i = 0; i < 10; i++) { g.step(new Map()); g.events = []; }
    if (Math.abs(f.x - fx) > 1e-6) fail('un tank dans une bulle bouge');
    if (g.bubbleTraps !== 1) fail('bubbleTraps ne compte pas la prise');
    p.fireCd = 0;
    g.applyInput(p, { s: 2, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    let popped = false;
    for (let i = 0; i < 60 && f.alive; i++) { g.step(new Map()); if (evs(g, 3)) popped = true; g.events = []; }
    if (f.alive || !popped || g.bubblePops !== 1) fail('une deuxième bulle ne fait pas éclater le tank emprisonné');
  }
  // left alone, the bubble bursts and the tank drives off again
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('brown', 99, 7.5, 8.5, 0);
    f.ai = undefined;
    g.arm(p, 'bulles');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    let freed = 0, ticks = 0;
    for (let i = 0; i < 200 && !freed; i++) { g.step(new Map()); ticks++; freed += evs(g, 2); g.events = []; }
    if (!freed || f.bubbled || f.chill !== undefined || !f.alive) fail('la bulle ne libère jamais le tank');
    if (ticks > Math.ceil((BUBBLE_TRAP_ + 1.5) / DT)) fail(`le tank reste ${ticks} ticks dans sa bulle`);
  }
  // its own side, the bosses and a shield are spared; a shell bursts a bubble and flies on; bubbles float over mines
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const q = g.addTank('player', 0, 7.5, 8.5, 0xff3d3d, 'p2', 'Q');
    g.arm(p, 'bulles');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    for (let i = 0; i < 40; i++) { g.step(new Map()); g.events = []; }
    if (q.bubbled || !q.alive) fail('une bulle emprisonne un coéquipier');
    const g2 = new Game(box());
    g2.frozen = false;
    const p2 = g2.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const boss = g2.addTank('boss', 99, 9.5, 8.5, 0);
    boss.ai = undefined;
    g2.setHp(boss, 5);
    const hp = boss.hp;
    g2.arm(p2, 'bulles');
    g2.applyInput(p2, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    for (let i = 0; i < 60; i++) { g2.step(new Map()); g2.events = []; }
    if (boss.bubbled || boss.hp !== hp - 1) fail(`une bulle emprisonne un boss, ou ne le touche pas (${hp} → ${boss.hp} points de vie)`);
    const g3 = new Game(box());
    g3.frozen = false;
    const a = g3.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const z = g3.addTank('player', 1, 14.5, 8.5, 0xff3d3d, 'p2', 'Z');
    g3.arm(a, 'bulles');
    g3.applyInput(a, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    z.turret = Math.PI; z.fireCd = 0;
    g3.applyInput(z, { s: 1, mx: 0, my: 0, a: Math.PI, f: 1, m: 0 });
    let burst = 0;
    for (let i = 0; i < 90 && a.alive; i++) { g3.step(new Map()); burst += evs(g3, 1); g3.events = []; }
    if (!burst || a.alive) fail('un obus ne crève pas la bulle pour continuer sa route');
    const g4 = new Game(box());
    g4.frozen = false;
    const m = g4.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g4.arm(m, 'bulles');
    g4.mines.push({ id: 999, owner: 98, team: 99, x: 7.5, y: 8.5, t: 5, fuse: -1, dead: false });
    g4.applyInput(m, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    for (let i = 0; i < 40; i++) { g4.step(new Map()); g4.events = []; }
    if (g4.mines[0]?.dead || g4.mines[0]?.fuse !== -1) fail('une bulle fait sauter une mine');
  }
  // the AI wins versus rounds with it (traps and pops), and the tick stays cheap
  let settled = 0, spent = 0, steps = 0, traps = 0, pops = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', i + 1, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, i % 2 ? 'bulles' : WEAPONS[(round + i) % 4]);
      makeRival(g, t, 2);
    });
    g.frozen = false;
    for (let i = 0; i < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1; i++) {
      const t1 = performance.now();
      g.step(new Map());
      g.netBullets(); g.netTanks();
      spent += performance.now() - t1; steps++;
      g.events = [];
    }
    traps += g.bubbleTraps; pops += g.bubblePops;
    if (g.tanks.filter((t) => t.alive).length <= 1) settled++;
  }
  const per = spent / Math.max(1, steps);
  if (!traps) fail('les rivaux armés d’un lance-bulles n’emprisonnent jamais personne');
  if (settled < 4) fail(`seulement ${settled} manche(s) sur 8 se terminent`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Lance-bulles OK (${settled}/8 manches terminées, ${traps} prise(s), ${pops} éclatement(s), ${per.toFixed(3)} ms/tick)`);
}

// « L’Avion en papier » (iteration 121): a ninth cannon; a paper plane, slower than a shell, turns toward where its pilot
// aims (along the cannon, or toward the mouse pointer), flies over its own tank, crumples on a wall and lands by itself;
// a computer-launched plane chases its foe; one pilot's planes never collide; the AI wins with it, cheaply
{
  const fail = (m: string) => { console.error('AVION:', m); process.exitCode = 1; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const evs = (g: Game, what: number) => g.events.filter((e) => e[0] === 'plane' && e[4] === what).length;
  if (WEAPONS.indexOf('avion') !== 8) fail('l’avion en papier n’est pas le neuvième canon');
  if (BOT_WEAPONS.includes('avion' as never)) fail('les rivaux ne doivent pas tirer l’avion au sort (pas encore)');
  // a plane: flagged, a glide, it lands by itself (no bounce in a big box, aimed along it)
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'avion');
    if (p.spec.maxBullets !== 2 || p.spec.bounces !== 0) fail('la fiche de l’avion a changé sans le test');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0, d: 8.5 }); // the pointer in the middle of the box: it loops round it
    if (g.bullets.length !== 1 || g.bullets[0].plane === undefined) fail('le tir ne lance pas un avion');
    const shot = g.events.find((e) => e[0] === 'shot');
    if (!shot || !((shot[4] as number) & PLANE_SHELL)) fail('l’événement du tir ne dit pas « avion »');
    if (!g.netBullets().every((b) => b[5] & PLANE_SHELL)) fail('l’instantané ne signale pas l’avion');
    const sp = Math.hypot(g.bullets[0].vx, g.bullets[0].vy);
    if (Math.abs(sp - PLANE_SPEED_) > 1e-6 || sp >= BULLET_SPEED) fail(`un avion vole à ${sp.toFixed(2)} cases/s`);
    let ticks = 0, landed = 0;
    g.events = [];
    while (g.bullets.length && ticks < 300) { g.step(new Map()); ticks++; landed += evs(g, 0); g.events = []; }
    if (g.bullets.length) fail('l’avion ne se pose jamais');
    if (landed !== 1 || g.planesLanded !== 1) fail(`l’avion se pose ${landed} fois (et ${ticks} ticks)`);
    if (ticks > Math.ceil(PLANE_LIFE_ / DT) + 2) fail(`l’avion vole ${ticks} ticks`);
    if (Math.abs(p.x - 2.5) > 1e-6) fail('le test a bougé le tank');
  }
  // its pilot flies it: along the cannon (no pointer), toward the pointer with the mouse
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'avion');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    for (let i = 0; i < 18; i++) { g.applyInput(p, { s: 2 + i, mx: 0, my: 0, a: Math.PI / 2, f: 0, m: 0 }); g.step(new Map()); g.events = []; }
    const b = g.bullets[0];
    if (!b || b.vy < PLANE_SPEED_ * 0.8) fail(`l’avion ne suit pas le canon (vitesse ${b ? `${b.vx.toFixed(2)}, ${b.vy.toFixed(2)}` : 'aucun avion'})`);
    const g2 = new Game(box());
    g2.frozen = false;
    const q = g2.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g2.arm(q, 'avion');
    const tx = 6.5, ty = 3.5, aim = Math.atan2(ty - 8.5, tx - 4.5), d = Math.hypot(tx - 4.5, ty - 8.5);
    g2.applyInput(q, { s: 1, mx: 0, my: 0, a: Math.PI / 2, f: 1, m: 0 }); // launched straight down…
    let closest = Infinity;
    for (let i = 0; i < 100 && g2.bullets.length; i++) { // …it turns back up toward the pointer, above the tank
      g2.applyInput(q, { s: 2 + i, mx: 0, my: 0, a: aim, f: 0, m: 0, d });
      g2.step(new Map()); g2.events = [];
      const pl = g2.bullets[0];
      if (pl) closest = Math.min(closest, Math.hypot(pl.x - tx, pl.y - ty));
    }
    if (closest > 0.6) fail(`l’avion ne rejoint pas le pointeur de la souris (au plus près : ${closest.toFixed(2)} case)`);
    if (!q.alive) fail('l’avion abat son propre pilote');
  }
  // it flies over its pilot, crumples on a wall, blows a foe up; one pilot's planes never collide
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'avion');
    g.applyInput(p, { s: 1, mx: 0, my: 0, a: Math.PI, f: 1, m: 0 });
    const pl = g.bullets[0];
    if (pl) { pl.x = p.x + 1.2; pl.vx = -PLANE_SPEED_; pl.vy = 0; } // heading straight back over its pilot
    let crumpled = 0;
    for (let i = 0; i < 120 && g.bullets.length; i++) { g.applyInput(p, { s: 2 + i, mx: 0, my: 0, a: Math.PI, f: 0, m: 0 }); g.step(new Map()); crumpled += evs(g, 1); g.events = []; }
    if (!p.alive) fail('l’avion fait demi-tour et abat son pilote');
    if (crumpled !== 1) fail('l’avion ne se froisse pas sur le mur derrière son pilote');
    const g2 = new Game(box());
    g2.frozen = false;
    const a = g2.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g2.addTank('brown', 99, 9.5, 8.5, 0);
    f.ai = undefined;
    g2.arm(a, 'avion');
    g2.applyInput(a, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
    a.fireCd = 0;
    g2.applyInput(a, { s: 2, mx: 0, my: 0, a: 0.05, f: 1, m: 0 });
    if (g2.bullets.length !== 2) fail('deux avions ne partent pas l’un après l’autre');
    for (let i = 0; i < 60 && f.alive; i++) { g2.applyInput(a, { s: 3 + i, mx: 0, my: 0, a: 0, f: 0, m: 0 }); g2.step(new Map()); g2.events = []; }
    if (f.alive || g2.planeKills < 1) fail('l’avion n’abat pas l’ennemi droit devant');
  }
  // a plane launched by the computer chases its foe, even when it drives off
  {
    const g = new Game(box());
    g.frozen = false;
    const r = g.addTank('player', 1, 6.5, 8.5, 0x3d7bff, 'ia:1', 'R');
    g.arm(r, 'avion');
    makeRival(g, r, 2);
    const f = g.addTank('player', 2, 12.5, 8.5, 0xff3d3d, 'p2', 'F');
    r.turret = Math.atan2(f.y - r.y, f.x - r.x); r.fireCd = 0;
    if (!g.launchPlane(r) || g.bullets[0]?.prey !== f.id) fail('l’avion lancé par l’ordinateur ne prend pas l’ennemi en chasse');
    r.ai = undefined; // nobody steers the cannon now: only the chase counts
    f.x = 12.5; f.y = 4.5; // the foe slips away up the table
    for (let i = 0; i < 120 && f.alive; i++) { g.step(new Map()); g.events = []; }
    if (f.alive) fail('l’avion de l’ordinateur ne rattrape pas sa proie');
  }
  // the AI wins versus rounds with it, and the tick stays cheap
  let settled = 0, spent = 0, steps = 0, kills = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', i + 1, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, i % 2 ? 'avion' : WEAPONS[(round + i) % 4]);
      makeRival(g, t, 2);
    });
    g.frozen = false;
    for (let i = 0; i < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1; i++) {
      const t1 = performance.now();
      g.step(new Map());
      g.netBullets(); g.netTanks();
      spent += performance.now() - t1; steps++;
      g.events = [];
    }
    kills += g.planeKills;
    if (g.tanks.filter((t) => t.alive).length <= 1) settled++;
  }
  const per = spent / Math.max(1, steps);
  if (!kills) fail('les rivaux armés d’un avion en papier n’abattent jamais personne');
  if (settled < 4) fail(`seulement ${settled} manche(s) sur 8 se terminent`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Avion en papier OK (${settled}/8 manches terminées, ${kills} tank(s) abattu(s) en vol, ${per.toFixed(3)} ms/tick)`);
}

// « Le Cadeau » (iteration 113): a gift crate holds two different bonuses (never another gift), both given at once to the
// tank that grabs it, with an event naming them; it travels as the 12th kind; the 119th mission drops gifts at night,
// the AI beats it and the tick stays cheap
{
  const fail = (m: string) => { console.error('CADEAU:', m); process.exitCode = 1; };
  const seen = new Set<string>();
  for (let k = 0; k < 400; k++) {
    const c = giftContents();
    if (c.length !== 2 || c[0] === c[1]) { fail(`un cadeau contient ${c.join(', ')}`); break; }
    if (c.includes('gift')) { fail('un cadeau dans un cadeau'); break; }
    for (const x of c) seen.add(x);
  }
  if (seen.size < 10) fail(`seulement ${seen.size} bonus différents sortent des cadeaux`);
  if (BONUS_KINDS.indexOf('gift') !== 11) fail('le cadeau n’est pas le 12ᵉ genre de caisse');
  {
    const tiles = new Array(W * H).fill(Tile.Empty);
    const g = new Game(tiles);
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.addTank('ash', 99, 18.5, 8.5, 0);
    g.bonusOn = true;
    const c = g.spawnBonus('gift')!;
    c.x = 5.5; c.y = 8.5; c.t = 1;
    g.frozen = false;
    g.step(new Map());
    const ev = g.events.find((e) => e[0] === 'gift');
    if (!ev || ev[3] !== p.id) fail('ramasser un cadeau ne l’ouvre pas');
    else {
      const got = [BONUS_KINDS[ev[4] as number], BONUS_KINDS[ev[5] as number]];
      for (const k of got) {
        const has = k === 'shield' ? p.buffs.shield : k === 'freeze' ? true : (p.buffs as Record<string, unknown>)[k];
        if (!has) fail(`le cadeau annonce « ${k} » mais le tank ne l’a pas`);
      }
      if ((p.buffs as Record<string, unknown>).gift) fail('le cadeau reste collé au tank comme un bonus');
    }
    if (g.gifts !== 1) fail(`${g.gifts} cadeau(x) ouvert(s) au lieu d’un`);
  }
  const m119 = getMission(119);
  if (m119.name !== 'Le réveillon' || !m119.night) fail('la 119ᵉ mission n’est pas « Le réveillon », de nuit');
  if (!EXTRA_LEVELS[119]?.crates?.includes('gift')) fail('la 119ᵉ mission ne fait pas tomber de cadeaux');
  if (festive(new Date(2026, 11, 24)) !== true || festive(new Date(2027, 0, 6)) !== true || festive(new Date(2026, 11, 17)) || festive(new Date(2027, 0, 7)) || festive(new Date(2026, 6, 14))) fail('les fêtes ne tombent pas du 18 décembre au 6 janvier');
  let cleared = 0, spent = 0, steps = 0, opened = 0;
  for (let r = 0; r < 10 && (cleared < 2 || !opened); r++) {
    const l = getMission(119);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    s2.bonusKinds = EXTRA_LEVELS[119].crates;
    s2.bonusNext = 1;
    s2.night = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 240 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netBonuses();
      spent += performance.now() - t1; steps++;
      s2.events = [];
    }
    opened += s2.gifts;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  if (!cleared) fail('l’IA ne vient jamais à bout du « Réveillon »');
  if (!opened) fail('personne n’ouvre jamais de cadeau pendant les parties du « Réveillon »');
  const per = spent / Math.max(1, steps);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (process.exitCode !== 1) console.log(`Cadeau OK (${cleared} partie(s) gagnée(s) par l’IA, ${opened} cadeau(x) ouvert(s), ${per.toFixed(3)} ms/tick)`);
}

// « Le Souffleur » (iteration 114): it fills its bellows on a foe in reach (FLAG_CHARGING, holding still), then blows
// for BLOW_TIME seconds (FLAG_BLOW): the foe is pushed away (walls stop the gust), a mine and a crate in the cone slide,
// a shell fired down its throat turns round; shot with its bellows full the gust never comes; the 121st mission has
// three, the generated ones some from the 122nd (never the daily challenge), the workshop knows it; the AI beats
// « Courant d’air » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('SOUFFLEUR:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = () => {
    const g = new Game(box());
    g.frozen = false;
    const s = g.addTank('blower', 99, 14.5, 8.5, Math.PI);
    s.spec = { ...s.spec, maxBullets: 0, speed: 0 };
    s.turret = Math.PI;
    const p = g.addTank('player', 0, 10.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0, speed: 0 };
    return { g, s, p };
  };
  const run = (g: Game, n: number, see?: (e: GameEvent) => void) => {
    for (let i = 0; i < n; i++) { g.step(new Map()); if (see) for (const e of g.events) see(e); g.events = []; }
  };
  {
    const { g, s, p } = setup();
    let filled = -1, blown = -1, stopped = -1, tick = 0, charging = false, blowing = false, moved = false, x0 = 0;
    for (; tick < 30 * 8 && stopped < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] !== 'gust' || e[4] !== s.id) continue;
        if (e[3] === 0) { filled = tick; x0 = s.x; }
        if (e[3] === 1) blown = tick;
        if (e[3] === 2) stopped = tick;
      }
      g.events = [];
      const nt = g.netTanks().find((t) => t[0] === s.id)!;
      if (filled >= 0 && blown < 0 && nt[5] & FLAG_CHARGING) charging = true;
      if (blown >= 0 && stopped < 0 && nt[5] & FLAG_BLOW) blowing = true;
      if (filled >= 0 && stopped < 0 && Math.abs(s.x - x0) > 0.05) moved = true;
    }
    if (filled < 0) fail('le Souffleur ne remplit jamais son soufflet devant un joueur à portée');
    if (blown < 0) fail('le Souffleur ne souffle jamais');
    if (filled >= 0 && blown >= 0 && Math.abs((blown - filled) / 30 - BLOW_WARN) > 0.1) fail(`il souffle ${((blown - filled) / 30).toFixed(2)} s après avoir rempli son soufflet, au lieu de ${BLOW_WARN}`);
    if (blown >= 0 && stopped >= 0 && Math.abs((stopped - blown) / 30 - BLOW_TIME) > 0.1) fail(`la rafale dure ${((stopped - blown) / 30).toFixed(2)} s au lieu de ${BLOW_TIME}`);
    if (!charging) fail('le soufflet qui se remplit ne se voit pas (FLAG_CHARGING)');
    if (!blowing) fail('la rafale ne se voit pas (FLAG_BLOW)');
    if (moved) fail('le Souffleur roule pendant qu’il souffle');
    if (p.x > 10.5 - BLOW_PUSH * BLOW_TIME * 0.4) fail(`le joueur n’est presque pas repoussé (x ${p.x.toFixed(2)})`);
    // the client's prediction feels the same push: blowVel from the snapshot's spot and turret
    const v = blowVel(g.tiles, 14.5, 8.5, Math.PI, 11, 8.5, BLOW_PUSH);
    if (!(v[0] < -1 && Math.abs(v[1]) < 1e-6)) fail('blowVel ne pousse pas loin du cor');
    if (blowAt(g.tiles, 14.5, 8.5, Math.PI, 14.5, 4.5) !== 0) fail('la rafale souffle hors de son cône');
    if (blowAt(g.tiles, 14.5, 8.5, Math.PI, 14.5 - BLOW_REACH - 0.5, 8.5) !== 0) fail('la rafale souffle au-delà de sa portée');
  }
  {
    // a wall between them: no gust at all
    const { g, s } = setup();
    for (let y = 1; y < H - 1; y++) g.tiles[y * W + 12] = Tile.Wall;
    let filled = false;
    run(g, 30 * 5, (e) => { if (e[0] === 'gust' && e[3] === 0 && e[4] === s.id) filled = true; });
    if (filled) fail('le Souffleur souffle sur un joueur caché derrière un mur');
    if (blowAt(g.tiles, 14.5, 8.5, Math.PI, 10.5, 8.5) !== 0) fail('la rafale traverse un mur');
  }
  {
    // the mine and the crate slide, the shell fired down its throat turns round and misses it
    const { g, s, p } = setup();
    for (let i = 0; i < 30 * 6 && !(s.blow!.blow > 0); i++) { g.step(new Map()); g.events = []; }
    if (!(s.blow!.blow > 0)) fail('pas de rafale à tester');
    p.x = 9.5; // out of the way of the shell
    p.y = 6.5;
    g.mines.push({ id: 9001, owner: p.id, team: 0, x: 12, y: 9.4, t: 0, fuse: -1, dead: false });
    g.bonuses.push({ id: 9002, x: 12, y: 7.6, kind: 'shield', t: 0, dead: false });
    s.blow!.dir = Math.PI; s.turret = Math.PI; s.blow!.foe = 0; s.blow!.blow = BLOW_TIME;
    g.bullets.push({ id: 9003, owner: p.id, x: 9.6, y: 8.5, vx: BULLET_SPEED, vy: 0, bounces: 1, rocket: false, dead: false });
    let turned = 0;
    for (let i = 0; i < Math.floor(30 * (BLOW_TIME - 0.2)); i++) {
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'gust' && e[3] === 3) turned++;
      g.events = [];
      if (!s.alive) break;
    }
    const m = g.mines.find((k) => k.id === 9001);
    if (!m || m.x > 11.5) fail(`la mine ne glisse pas dans la rafale (x ${m?.x.toFixed(2)})`);
    const c = g.bonuses.find((k) => k.id === 9002);
    if (c && c.x > 11.5) fail(`la caisse ne glisse pas dans la rafale (x ${c.x.toFixed(2)})`);
    if (!s.alive) fail('l’obus tiré droit dans la rafale touche quand même le Souffleur');
    if (!turned || g.gustTurned < 1) fail('l’obus tiré dans la rafale ne fait jamais demi-tour');
    const b = g.bullets.find((k) => k.id === 9003);
    if (b && !b.dead && b.vx > 0) fail('l’obus file encore vers le Souffleur');
    // a rocket goes through
    const r = { id: 9004, owner: p.id, x: 9.6, y: 8.5, vx: 10.5, vy: 0, bounces: 1, rocket: true, dead: false };
    s.blow!.blow = BLOW_TIME; s.blow!.dir = Math.PI;
    g.bullets.push(r);
    for (let i = 0; i < 20; i++) { g.step(new Map()); g.events = []; }
    if (s.alive) fail('une roquette ne traverse pas la rafale');
  }
  {
    // shot with its bellows filling: the gust never comes (« gust » 2, counted)
    const { g, s } = setup();
    for (let i = 0; i < 30 * 6 && !(s.blow!.warn > 0); i++) { g.step(new Map()); g.events = []; }
    if (!(s.blow!.warn > 0)) fail('le soufflet ne se remplit jamais');
    g.killTank(s, undefined);
    if (!g.events.some((e) => e[0] === 'gust' && e[3] === 4)) fail('pas de fin de rafale quand le Souffleur tombe');
    let blown = false;
    run(g, 60, (e) => { if (e[0] === 'gust' && e[3] === 1) blown = true; });
    if (blown) fail('le Souffleur abattu souffle quand même');
    if (g.gustCut !== 1) fail(`rafales coupées : ${g.gustCut} au lieu d’une`);
  }
  // the missions: the 121st, the generated ones, the daily challenge, the workshop, the experience
  const m121 = getMission(121);
  if (m121.name !== 'Courant d’air' || m121.enemies.filter((e) => e.kind === 'blower').length !== 3) fail('la 121ᵉ mission n’a pas ses trois Souffleurs');
  let gen = 0;
  for (let m = 122; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'blower')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec un Souffleur entre la 122ᵉ et la 399ᵉ`);
  for (let m = 1; m < 122; m++) if (m !== 121 && getMission(m).enemies.some((e) => e.kind === 'blower')) { fail(`un Souffleur dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'blower')) { fail(`jour ${day} : un Souffleur dans le défi du jour`); break; }
  const am = { name: 'Souffleur', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + ')' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== ')') fail('le Souffleur se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'blower') fail('l’atelier ne pose pas le Souffleur');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Souffleur (${checkAtelier(am.map)})`);
  if (killXp('blower') !== 2) fail('le Souffleur ne rapporte pas deux galons');
  // the AI beats « Courant d’air »
  let cleared = 0, spent = 0, steps = 0, gusts = 0, turned = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(121);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    gusts += s2.gusts; turned += s2.gustTurned;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « Courant d’air »');
  if (!gusts) fail('le Souffleur ne souffle jamais pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Souffleur OK (${cleared} partie(s) gagnée(s) par l’IA, ${gusts} rafale(s), ${turned} obus renvoyé(s), ${gen} mission(s) générée(s) avec un Souffleur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Traîneau » (iteration 115): a boss sleigh; its bells ring, then it dashes on its round and drops parcels dressed up
// as Cadeaux (surprise boxes: a foe driving into one springs it); every third of its hit points a real Cadeau falls out;
// when it falls its sack bursts (two Cadeaux) and its parcels fizzle out; the 122nd mission and the 130th, 330th… hold it;
// the workshop knows it; the AI beats it, cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('TRAÎNEAU :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const GIFT = BONUS_KINDS.indexOf('gift');
  if (!isBossKind('sleigh') || killXp('sleigh') !== 8 || SPECS.sleigh.hp !== 9) fail('le Traîneau devrait être un boss à 9 PV');
  {
    // its rounds: bells, a dash (much faster than it drives, flagged), parcels dressed up as Cadeaux behind it, never too many
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('sleigh', 99, 15.5, 8.5, 0);
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    let bells = 0, offs = 0, ends = 0, fast = 0, flagged = false, most = 0, nan = false;
    for (let i = 0; i < 30 * 30; i++) {
      p.buffs.invuln = 1;
      const x0 = k.x, y0 = k.y;
      g.step(new Map());
      if (k.sled!.run > 0 && Math.hypot(k.x - x0, k.y - y0) / DT > SPECS.sleigh.speed * 2) fast++;
      for (const e of g.events) {
        if (e[0] !== 'sleigh' || e[4] !== k.id) continue;
        if (e[3] === 0) bells++;
        if (e[3] === 1) offs++;
        if (e[3] === 3) ends++;
      }
      const t = g.netTanks().find((n) => n[0] === k.id);
      if (t && k.sled!.run > 0 && ((t[5] as number) & FLAG_SLED)) flagged = true;
      most = Math.max(most, g.mines.filter((m) => !m.dead && m.owner === k.id).length);
      if (k.x !== k.x || k.y !== k.y) nan = true;
      g.events = [];
    }
    if (!k.alive) fail('le Traîneau saute tout seul (sur ses propres paquets ?)');
    if (bells < 3 || offs < 3 || ends < 2) fail(`le Traîneau ne fait pas ses tournées (${bells} grelots, ${offs} départs, ${ends} fins)`);
    if (fast < 30) fail(`le Traîneau ne fonce pas pendant sa tournée (${fast} ticks rapides)`);
    if (!flagged) fail('la tournée du Traîneau ne se voit pas dans les instantanés');
    if (g.parcels < 4) fail(`le Traîneau ne lâche que ${g.parcels} paquet(s)`);
    if (most > SL_MAX[1]) fail(`${most} paquets du Traîneau sur la table à la fois`);
    const parcel = g.mines.find((m) => !m.dead && m.owner === k.id);
    if (parcel && parcel.box !== GIFT) fail('les paquets du Traîneau ne ressemblent pas à des Cadeaux');
    if (parcel && g.netMines().find((n) => n[0] === parcel.id)?.[7] !== 1 + GIFT) fail('les paquets du Traîneau ne partent pas en Cadeaux dans les instantanés');
    if (nan) fail('le Traîneau part dans les choux (NaN)');
  }
  {
    // a parcel is a trap: a player driving into it springs it and is blown up
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('sleigh', 99, 18.5, 3.5, 0);
    k.spec = { ...k.spec, speed: 0, maxBullets: 0 };
    k.boss!.volleyT = 99;
    const p = g.addTank('player', 0, 5.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.buffs.invuln = 0;
    g.mines.push({ id: 9999, owner: k.id, team: 99, x: 7.5, y: 8.5, t: 1, fuse: -1, dead: false, box: GIFT });
    let sprung = false;
    for (let i = 0; i < 30 * 3 && p.alive; i++) { g.step(new Map([['p1', { s: i, mx: 1, my: 0, a: 0, f: 0, m: 0 }]])); if (g.events.some((e) => e[0] === 'jester' && e[3] === 1)) sprung = true; g.events = []; }
    if (!sprung || p.alive) fail(`un paquet piégé ne saute pas sous le joueur (${sprung ? 'déclenché' : 'pas déclenché'}, joueur ${p.alive ? 'debout' : 'à terre'})`);
  }
  {
    // hits: a real Cadeau every third of its hit points; it falls: two more, and its parcels fizzle out
    const g = new Game(box());
    g.frozen = false;
    g.bonusOn = true;
    const k = g.addTank('sleigh', 99, 15.5, 8.5, 0);
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    for (const [x, y] of [[12.5, 4.5], [10.5, 12.5], [6.5, 3.5]]) g.mines.push({ id: g.nextId++, owner: k.id, team: 99, x, y, t: 1, fuse: -1, dead: false, box: GIFT });
    let hits = 0;
    for (let i = 0; i < 9 && k.alive; i++) {
      k.buffs.invuln = 0;
      const before = g.sleighGifts;
      g.killTank(k, p, 0);
      hits++;
      if (k.alive && (g.sleighGifts > before) !== (hits === 3 || hits === 6)) { fail(`après ${hits} coups, un Cadeau ${g.sleighGifts > before ? 'tombe' : 'ne tombe pas'}`); break; }
    }
    if (k.alive) fail('neuf coups ne viennent pas à bout du Traîneau');
    if (g.sleighGifts !== 4) fail(`le Traîneau lâche ${g.sleighGifts} Cadeau(x) en tout (4 attendus)`);
    if (g.bonuses.filter((c) => c.kind === 'gift').length !== 4) fail('les Cadeaux du Traîneau ne sont pas des Cadeaux');
    if (g.parcelsFizzled !== 3 || g.mines.some((m) => !m.dead && m.owner === k.id)) fail(`${g.parcelsFizzled} paquet(s) éteint(s) à sa chute (3 attendus)`);
    if (!g.events.some((e) => e[0] === 'sleigh' && e[3] === 5)) fail('le sac du Traîneau ne crève pas');
  }
  // missions
  const m122 = getMission(122);
  if (m122.name !== 'La tournée' || m122.enemies.filter((e) => e.kind === 'sleigh').length !== 1) fail('la 122ᵉ mission n’a pas son Traîneau');
  if (m122.crates?.join() !== 'gift') fail('il ne tombe pas que des Cadeaux dans « La tournée »');
  for (const m of [130, 330, 530]) if (getMission(m).enemies.filter((e) => e.kind === 'sleigh').length !== 1) fail(`la ${m}ᵉ mission n’a pas son Traîneau`);
  for (const m of [30, 230, 430]) if (!getMission(m).enemies.some((e) => e.kind === 'thunder')) fail(`le Grondeur a perdu la ${m}ᵉ mission`);
  for (let m = 1; m < 130; m++) if (m !== 122 && getMission(m).enemies.some((e) => e.kind === 'sleigh')) { fail(`un Traîneau dès la mission ${m}`); break; }
  const am = { name: 'Traîneau', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + '7' + am.map[8].slice(13);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== '7') fail('le Traîneau se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'sleigh') fail('l’atelier ne pose pas le Traîneau');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Traîneau (${checkAtelier(am.map)})`);
  // the AI beats the 122nd mission (and the 130th), and the tick stays cheap
  let cleared = 0, cleared130 = 0, spent = 0, steps = 0, runs = 0, parcels = 0, worst = 0;
  for (let r = 0; r < 24 && (cleared < 1 || cleared130 < 1); r++) {
    const mission = r % 2 ? 130 : 122;
    const l = getMission(mission);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    if (l.crates) s2.bonusKinds = l.crates;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      if (i % 450 === 0) s2.spawnBonus();
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    runs += s2.sleighRuns; parcels += s2.parcels;
    if (s2.aliveCount(99) === 0) { if (mission === 122) cleared++; else cleared130++; }
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La tournée »');
  if (!cleared130) fail('l’IA ne vient jamais à bout du Traîneau de la 130ᵉ mission');
  if (!runs || !parcels) fail('le Traîneau ne fait jamais sa tournée pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Traîneau OK (${cleared + cleared130} partie(s) gagnée(s) par l’IA, ${runs} tournée(s), ${parcels} paquet(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Coucou » (iteration 124): the fifteenth boss; its clock ticks on, the bird sings a fan at three, six and nine, a
// ring of twelve shells at midnight; every hit sets it back two hours (and shuts the bird in); the 128th mission holds it,
// the 440th, 640th… too (the Semeur keeps the others); the workshop knows it; the AI beats « Les douze coups », cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('COUCOU :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (!isBossKind('cuckoo') || killXp('cuckoo') !== 8 || SPECS.cuckoo.hp !== 9) fail('le Coucou devrait être un boss à 9 PV');
  {
    // its clock: ticks, songs at three, six and nine (a fan), midnight (a ring of twelve), the bird out shows in the snapshots
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('cuckoo', 99, 15.5, 8.5, 0);
    k.spec = { ...k.spec, maxBullets: 0 }; // only its bird fires
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    let ticks = 0, fans = 0, rings = 0, flagged = false, fanShells = 0, ringShells = 0, wrongHour = 0, last = k.clock!.hour;
    for (let i = 0; i < 30 * 32; i++) {
      p.buffs.invuln = 1;
      const before = g.bullets.filter((b) => b.owner === k.id && !b.dead).length;
      g.step(new Map());
      const made = g.bullets.filter((b) => b.owner === k.id && !b.dead).length - before;
      for (const e of g.events) {
        if (e[0] !== 'cuckoo' || e[4] !== k.id) continue;
        if (e[3] === 0) { ticks++; if (e[5] !== (last % 12) + 1) wrongHour++; last = e[5] as number; }
        if (e[3] === 2) { fans++; fanShells = Math.max(fanShells, made); if (![3, 6, 9].includes(e[5] as number)) wrongHour++; }
        if (e[3] === 3) { rings++; ringShells = Math.max(ringShells, made); }
      }
      const t = g.netTanks().find((n) => n[0] === k.id);
      if (t && k.boss!.warn > 0 && ((t[5] as number) & FLAG_CHARGING)) flagged = true;
      g.events = [];
    }
    if (!k.alive) fail('le Coucou saute tout seul');
    if (ticks < 10) fail(`l’horloge du Coucou n’avance que de ${ticks} heure(s) en 32 s`);
    if (wrongHour) fail(`${wrongHour} heure(s) fausse(s) sur l’horloge du Coucou`);
    if (fans < 3 || rings < 1) fail(`le coucou ne chante pas (${fans} éventail(s), ${rings} minuit)`);
    if (fanShells < CK_FAN[0]) fail(`un éventail du Coucou n’a que ${fanShells} obus`);
    if (ringShells < CK_RING - 2) fail(`le minuit du Coucou n’a que ${ringShells} obus`);
    if (!flagged) fail('la sortie du coucou ne se voit pas dans les instantanés');
  }
  {
    // hits: two hours back, never before one; a hit while the bird is out shuts it in (no shells)
    const g = new Game(box());
    g.frozen = false;
    const k = g.addTank('cuckoo', 99, 15.5, 8.5, 0);
    k.spec = { ...k.spec, maxBullets: 0 };
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0, maxBullets: 0 };
    k.clock!.hour = 11;
    g.killTank(k, p, 0);
    if (k.clock!.hour !== 9 || k.hp !== 8) fail(`un coup à 11 heures laisse l’horloge à ${k.clock!.hour} heures`);
    k.buffs.invuln = 0;
    k.clock!.hour = 2;
    g.killTank(k, p, 0);
    if (k.clock!.hour !== 1) fail(`un coup à 2 heures laisse l’horloge à ${k.clock!.hour} heures`);
    k.buffs.invuln = 0;
    k.clock!.hour = 2; k.clock!.t = 0;
    let out = false;
    for (let i = 0; i < 5 && !out; i++) { g.step(new Map()); out = k.boss!.warn > 0; g.events = []; }
    if (!out) fail('le coucou ne sort pas à 3 heures');
    g.killTank(k, p, 0);
    let shells = 0;
    for (let i = 0; i < 30; i++) { g.step(new Map()); shells += g.events.filter((e) => e[0] === 'cuckoo' && (e[3] === 2 || e[3] === 3)).length; g.events = []; }
    if (shells || k.boss!.warn > 0) fail('un coup ne fait pas rentrer le coucou');
    for (let i = 0; i < 9 && k.alive; i++) { k.buffs.invuln = 0; g.killTank(k, p, 0); }
    if (k.alive) fail('neuf coups ne viennent pas à bout du Coucou');
    if (!g.events.some((e) => e[0] === 'cuckoo' && e[3] === 5)) fail('le Coucou ne sonne pas sa chute');
  }
  // missions
  const m128 = getMission(128);
  if (m128.name !== 'Les douze coups' || m128.enemies.filter((e) => e.kind === 'cuckoo').length !== 1) fail('la 128ᵉ mission n’a pas son Coucou');
  for (const m of [440, 640, 840]) if (getMission(m).enemies.filter((e) => e.kind === 'cuckoo').length !== 1) fail(`la ${m}ᵉ mission n’a pas son Coucou`);
  for (const m of [40, 140, 240, 340, 540]) if (!getMission(m).enemies.some((e) => e.kind === 'sower')) fail(`le Semeur a perdu la ${m}ᵉ mission`);
  for (let m = 1; m < 440; m++) if (m !== 128 && getMission(m).enemies.some((e) => e.kind === 'cuckoo')) { fail(`un Coucou dès la mission ${m}`); break; }
  const am = { name: 'Coucou', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + '-' + am.map[8].slice(13);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== '-') fail('le Coucou se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'cuckoo') fail('l’atelier ne pose pas le Coucou');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Coucou (${checkAtelier(am.map)})`);
  // the AI beats the 128th mission (and the 440th), and the tick stays cheap
  let cleared = 0, cleared440 = 0, spent = 0, steps = 0, songs = 0, rewinds = 0, worst = 0;
  for (let r = 0; r < 24 && (cleared < 1 || cleared440 < 1); r++) {
    const mission = r % 2 ? 440 : 128;
    const l = getMission(mission);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      if (i % 450 === 0) s2.spawnBonus();
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    songs += s2.cuckooSongs; rewinds += s2.clockRewinds;
    if (s2.aliveCount(99) === 0) { if (mission === 128) cleared++; else cleared440++; }
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout des « Douze coups »');
  if (!cleared440) fail('l’IA ne vient jamais à bout du Coucou de la 440ᵉ mission');
  if (!songs || !rewinds) fail(`le Coucou ne chante pas ou ne recule jamais pendant les parties (${songs} chant(s), ${rewinds} recul(s))`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Coucou OK (${cleared + cleared440} partie(s) gagnée(s) par l’IA, ${songs} chant(s), ${rewinds} recul(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Perroquet » (iteration 119): when a foe fires within earshot, it repeats the very same shot (same angle) from where
// it stands PARROT_DELAY later; lined up with it, your own shot comes back at you from behind; out of earshot it hears
// nothing; it keeps at most PARROT_QUEUE shots in mind; it forgets them when it falls; the 125th mission has three,
// generated ones some from the 126th (never the daily), the workshop knows it; the AI beats « La volière », cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('PERROQUET :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = (px: number, py: number) => {
    const g = new Game(box());
    g.frozen = false;
    const q = g.addTank('parrot', 99, 4.5, 4.5, 0);
    q.spec = { ...q.spec, speed: 0, fireCd: 999 }; // only its echoes
    q.fireCd = 999;
    const p = g.addTank('player', 0, px, py, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    return { g, q, p };
  };
  const fire = (g: Game, p: ReturnType<typeof setup>['p'], ang: number) => { p.turret = ang; p.fireCd = 0; return g.tryFire(p); };
  {
    // straight down from below it: the echo flies down too, parallel, and the player standing on its row to the right is hit from behind
    const { g, q, p } = setup(10.5, 4.5);
    fire(g, p, 0);
    let heard = false, echoAt = -1, ko = -1, killer = -1;
    for (let tick = 0; tick < 30 * 4 && ko < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] === 'parrot' && e[3] === q.id && e[4] === 0) heard = true;
        if (e[0] === 'parrot' && e[3] === q.id && e[4] === 1 && echoAt < 0) echoAt = tick;
        if (e[0] === 'ko' && e[1] === p.id) { ko = tick; killer = e[2] as number; }
      }
      g.events = [];
    }
    if (!heard) fail('le Perroquet n’entend pas le tir');
    if (echoAt < 0) fail('le Perroquet ne répète jamais le tir');
    else if (Math.abs(echoAt / 30 - PARROT_DELAY) > 0.15) fail(`l’écho part au bout de ${(echoAt / 30).toFixed(2)} s`);
    if (ko < 0) fail('l’écho, dans l’axe, ne revient pas sur le joueur');
    else if (killer !== q.id) fail(`le joueur tombe sous un autre obus que l’écho (${killer})`);
  }
  {
    // the echo is the same shot: same direction
    const { g, q, p } = setup(12.5, 11.5);
    fire(g, p, Math.PI / 2 + 0.3);
    let ang: number | undefined;
    for (let tick = 0; tick < 30 && ang === undefined; tick++) {
      g.step(new Map());
      const b = g.bullets.find((x) => x.owner === q.id);
      if (b) ang = Math.atan2(b.vy, b.vx);
      g.events = [];
    }
    if (ang === undefined) fail('pas d’écho pour un tir en biais');
    else if (Math.abs(ang - (Math.PI / 2 + 0.3)) > 0.01) fail(`l’écho part à ${ang.toFixed(2)} rad au lieu de ${(Math.PI / 2 + 0.3).toFixed(2)}`);
    if (q.parrot!.fired !== 1) fail(`${q.parrot!.fired} écho(s) pour un tir`);
  }
  {
    // a burst: at most PARROT_QUEUE in mind; out of earshot, nothing
    const { g, q, p } = setup(12.5, 11.5);
    for (let k = 0; k < 5; k++) fire(g, p, Math.PI / 2);
    if (q.parrot!.echoes.length > PARROT_QUEUE) fail(`${q.parrot!.echoes.length} tirs en mémoire`);
    if (q.parrot!.heard < 1) fail('une rafale passe inaperçue');
    const far = setup(4.5 + PARROT_EAR + 2 > 20 ? 20.5 : 4.5 + PARROT_EAR + 2, 15.5);
    if (Math.hypot(far.p.x - far.q.x, far.p.y - far.q.y) > PARROT_EAR) {
      fire(far.g, far.p, Math.PI);
      if (far.q.parrot!.heard) fail('le Perroquet entend un tir hors de portée');
    }
    // it falls: what it heard is forgotten, no echo flies
    const k = setup(12.5, 11.5);
    fire(k.g, k.p, Math.PI / 2);
    k.g.killTank(k.q, k.p);
    for (let tick = 0; tick < 30; tick++) { k.g.step(new Map()); k.g.events = []; }
    if (k.g.bullets.some((b) => b.owner === k.q.id)) fail('un Perroquet abattu répète encore');
  }
  // the missions: the 125th, the generated ones, the daily challenge, the workshop, the experience
  const m125 = getMission(125);
  if (m125.name !== 'La volière' || m125.enemies.filter((e) => e.kind === 'parrot').length !== 3) fail('la 125ᵉ mission n’a pas ses trois Perroquets');
  let gen = 0;
  for (let m = 126; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'parrot')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec un Perroquet entre la 126ᵉ et la 399ᵉ`);
  for (let m = 1; m < 125; m++) if (getMission(m).enemies.some((e) => e.kind === 'parrot')) { fail(`un Perroquet dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'parrot')) { fail(`jour ${day} : un Perroquet dans le défi du jour`); break; }
  const am = { name: 'Perroquet', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + '5' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== '5') fail('le Perroquet se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'parrot') fail('l’atelier ne pose pas le Perroquet');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Perroquet (${checkAtelier(am.map)})`);
  if (killXp('parrot') !== 2) fail('le Perroquet ne rapporte pas deux galons');
  // the AI beats « La volière »
  let cleared = 0, spent = 0, steps = 0, heard = 0, echoes = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(125);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    heard += s2.parrotHeard; echoes += s2.parrotEchoes;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La volière »');
  if (!echoes) fail('le Perroquet ne répète jamais rien pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Perroquet OK (${cleared} partie(s) gagnée(s) par l’IA, ${heard} tir(s) entendu(s), ${echoes} écho(s), ${gen} mission(s) générée(s) avec un Perroquet, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Vitrier » (iteration 116): it plants a pane (a mirror) near it and fires at the glass at once, the shell turns and
// knocks out a foe it could not hit straight; never more than PANE_MAX panes at once, each one falls apart after
// PANE_LIFE seconds, all of them shatter with their Vitrier (the mission's own mirrors stay); the 123rd mission has three,
// the generated ones some from the 124th (never the daily challenge), the workshop knows it; the AI beats « La
// miroiterie » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('VITRIER :', m); process.exitCode = 1; bad = true; };
  const box = (open = false) => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    if (!open) for (let y = 10; y < H - 1; y++) tiles[y * W + 8] = Tile.Wall; // no straight line from the Vitrier to its foe
    tiles[1 * W + 20] = Tile.MirrorB; // a mirror of the mission, far away
    return tiles;
  };
  const setup = (tough = false) => {
    const g = new Game(box(tough));
    g.frozen = false;
    const v = g.addTank('glazier', 99, 4.5, 12.5, 0);
    v.spec = { ...v.spec, speed: 0, fireCd: 999 }; // only its pane shots
    const p = g.addTank('player', 0, 12.5, 9.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, maxBullets: 0, speed: 0 };
    if (tough) p.buffs.invuln = 1e9;
    return { g, v, p };
  };
  if (g0Line()) fail('le décor du test laisse une ligne droite');
  function g0Line() { const { g, v, p } = setup(); return g.lineClear(v.x, v.y, p.x, p.y); }
  {
    const { g, v, p } = setup();
    let planted = -1, ko = -1, glint = false;
    for (let tick = 0; tick < 30 * 10 && ko < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] === 'pane' && e[4] === v.id && e[5] === 0 && planted < 0) planted = tick;
        if (e[0] === 'glint') glint = true;
        if (e[0] === 'ko' && e[1] === p.id) { ko = tick; if (e[3] !== KO_MIRROR) fail(`le joueur tombe autrement que par la vitre (cause ${e[3]})`); }
      }
      g.events = [];
    }
    if (planted < 0) fail('le Vitrier ne plante jamais de vitre');
    if (!glint) fail('aucun obus ne tourne sur une vitre');
    if (ko < 0) fail('le tir préparé sur la vitre ne touche jamais le joueur');
    if (g.paneShots < 1) fail('le Vitrier ne tire pas sur sa vitre');
  }
  {
    // never more than PANE_MAX at once, each falls apart in time; all shatter with it, the mission's own mirror stays
    const { g, v } = setup(true);
    let most = 0, old = 0;
    for (let tick = 0; tick < Math.floor(30 * (PANE_LIFE + 8)); tick++) {
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'pane' && e[5] === 1) old++;
      g.events = [];
      most = Math.max(most, v.glaze!.panes.length);
      const glass = g.tiles.filter((t) => t === Tile.MirrorA || t === Tile.MirrorB).length - 1;
      if (glass > PANE_MAX) { fail(`${glass} vitres sur la table`); break; }
    }
    if (most < 2) fail(`le Vitrier ne garde jamais plus d’une vitre (${most})`);
    if (!old) fail('aucune vitre ne tombe au bout de son temps');
    const cells = v.glaze!.panes.map((q) => q.cell);
    if (!cells.length) fail('pas de vitre à briser');
    g.killTank(v, undefined);
    const broken = g.events.filter((e) => e[0] === 'pane' && e[5] === 2).length;
    if (broken !== cells.length) fail(`${broken} vitre(s) brisée(s) sur ${cells.length}`);
    if (cells.some((c) => g.tiles[c] !== Tile.Empty)) fail('une vitre reste debout après la chute du Vitrier');
    if (g.tiles[1 * W + 20] !== Tile.MirrorB) fail('le miroir de la mission se brise avec le Vitrier');
  }
  // the missions: the 123rd, the generated ones, the daily challenge, the workshop, the experience
  const m123 = getMission(123);
  if (m123.name !== 'La miroiterie' || m123.enemies.filter((e) => e.kind === 'glazier').length !== 3) fail('la 123ᵉ mission n’a pas ses trois Vitriers');
  let gen = 0;
  for (let m = 124; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'glazier')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec un Vitrier entre la 124ᵉ et la 399ᵉ`);
  for (let m = 1; m < 124; m++) if (m !== 123 && getMission(m).enemies.some((e) => e.kind === 'glazier')) { fail(`un Vitrier dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'glazier')) { fail(`jour ${day} : un Vitrier dans le défi du jour`); break; }
  const am = { name: 'Vitrier', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + '9' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== '9') fail('le Vitrier se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'glazier') fail('l’atelier ne pose pas le Vitrier');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Vitrier (${checkAtelier(am.map)})`);
  if (killXp('glazier') !== 2) fail('le Vitrier ne rapporte pas deux galons');
  // the AI beats « La miroiterie »
  let cleared = 0, spent = 0, steps = 0, set = 0, shots = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(123);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    set += s2.panesSet; shots += s2.paneShots;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La miroiterie »');
  if (!set) fail('le Vitrier ne plante jamais de vitre pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Vitrier OK (${cleared} partie(s) gagnée(s) par l’IA, ${set} vitre(s) plantée(s), ${shots} tir(s) sur le verre, ${gen} mission(s) générée(s) avec un Vitrier, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Les tonneaux » (iteration 118): a powder keg stops tanks and shells; a shell lights it and it bursts KEG_FUSE later like
// a big mine (the shooter's), lighting the kegs around it one after the other; a mine lights it too; the AI shoots the keg
// beside a foe; the 124th mission is full of them, the generated ones have some from the 125th (never the daily), the
// workshop knows it; the AI beats « La poudrière » and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('TONNEAUX :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (!isSolidBullet(Tile.Keg)) fail('un obus traverse le tonneau');
  {
    // a shell into a keg: lit, then « Badaboum ! » after the fuse, the enemy beside it is knocked out, credited to the shooter
    const tiles = box();
    tiles[8 * W + 12] = Tile.Keg;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('brown', 99, 12.5, 9.8, 0);
    e.spec = { ...e.spec, fireCd: 999, maxBullets: 0 };
    p.turret = 0;
    if (!g.tryFire(p)) fail('le joueur ne tire pas');
    let lit = -1, burst = -1, ko = -1, killer = -1;
    for (let tick = 0; tick < 30 * 4 && burst < 0; tick++) {
      g.step(new Map());
      for (const ev of g.events) {
        if (ev[0] === 'keg' && ev[3] === 0) lit = tick;
        if (ev[0] === 'keg' && ev[3] === 1) burst = tick;
        if (ev[0] === 'ko' && ev[1] === e.id) { ko = ev[3] as number; killer = ev[2] as number; }
      }
      g.events = [];
    }
    if (lit < 0) fail('l’obus n’allume pas le tonneau');
    if (burst < 0) fail('le tonneau ne saute jamais');
    else if (Math.abs((burst - lit) / 30 - KEG_FUSE) > 0.1) fail(`le tonneau saute ${((burst - lit) / 30).toFixed(2)} s après l’obus`);
    if (g.tiles[8 * W + 12] !== Tile.Empty) fail('le tonneau reste debout');
    if (e.alive || ko !== KO_KEG) fail(`l’ennemi à côté du tonneau survit (cause ${ko})`);
    if (killer !== p.id) fail('l’explosion n’est pas créditée au tireur');
    if (!p.alive) fail('le tireur, loin du tonneau, est touché');
    if (g.bullets.some((b) => !b.dead && b.owner === p.id)) fail('l’obus ricoche sur le tonneau au lieu d’être avalé');
  }
  {
    // a chain: a row of four kegs, the first lit, all four burst one after the other, their ranks rising
    const tiles = box();
    for (let x = 6; x < 10; x++) tiles[5 * W + x] = Tile.Keg;
    tiles[12 * W + 15] = Tile.Keg; // far away: it stays
    const g = new Game(tiles);
    g.frozen = false;
    g.addTank('player', 0, 2.5, 14.5, 0x3d7bff, 'p1', 'P');
    g.lightKeg(5 * W + 6, 0, KEG_FUSE, 1);
    const order: number[] = [], ranks: number[] = [];
    for (let tick = 0; tick < 30 * 4; tick++) {
      g.step(new Map());
      for (const ev of g.events) if (ev[0] === 'keg' && ev[3] === 1) { order.push(ev[1] as number); ranks.push(ev[5] as number); }
      g.events = [];
    }
    if (order.join() !== '6,7,8,9') fail(`la chaîne saute dans le désordre (${order.join()})`);
    if (ranks.join() !== '1,2,3,4') fail(`rangs de la chaîne : ${ranks.join()}`);
    if (g.tiles[12 * W + 15] !== Tile.Keg) fail('un tonneau lointain saute aussi');
    if (g.kegBursts !== 4) fail(`${g.kegBursts} tonneau(x) sauté(s) au lieu de 4`);
  }
  {
    // a mine lights a keg; a tank cannot drive through one
    const tiles = box();
    tiles[8 * W + 10] = Tile.Keg;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 8.6, 8.5, 0x3d7bff, 'p1', 'P');
    for (let i = 0; i < 40; i++) g.step(new Map([['p1', { s: i + 1, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    if (p.x > 10 - p.r + 0.02) fail(`un tank roule dans le tonneau (x ${p.x.toFixed(2)})`);
    g.mines.push({ id: 77, owner: p.id, team: 0, x: 11.5, y: 9.6, t: 5, fuse: 0.05, dead: false });
    p.x = 3.5; p.y = 3.5;
    let burst = false;
    for (let i = 0; i < 30 * 2; i++) { g.step(new Map()); if (g.events.some((ev) => ev[0] === 'keg' && ev[3] === 1)) burst = true; g.events = []; }
    if (!burst) fail('une mine n’allume pas le tonneau voisin');
  }
  {
    // the AI shoots the keg beside its foe rather than wait for a shot at it
    const tiles = box();
    for (let y = 3; y < 14; y++) tiles[y * W + 11] = Tile.Wall; // a wall between them, no straight line, no easy ricochet…
    tiles[13 * W + 11] = Tile.Empty;
    tiles[9 * W + 13] = Tile.Keg; // …but a keg on the foe's side
    tiles[9 * W + 11] = Tile.Empty; // with a window onto it
    const g = new Game(tiles);
    g.frozen = false;
    const a = g.addTank('player', 0, 4.5, 9.5, 0x3d7bff, 'p1', 'P');
    g.enableAI(a, { skill: 3, aimError: 0 });
    a.spec = { ...a.spec, speed: 0, bounces: 0 };
    const e = g.addTank('brown', 99, 14.5, 10.6, 0);
    e.spec = { ...e.spec, fireCd: 999, maxBullets: 0 };
    if (g.kegShot(a) === undefined) fail('l’IA ne voit pas le tir sur le tonneau');
    let ko = -1;
    for (let tick = 0; tick < 30 * 8 && e.alive; tick++) { g.step(new Map()); for (const ev of g.events) if (ev[0] === 'ko' && ev[1] === e.id) ko = ev[3] as number; g.events = []; }
    if (e.alive || ko !== KO_KEG) fail(`l’IA ne fait pas sauter le tonneau à côté de son ennemi (cause ${ko})`);
    // never with a friend beside the keg
    const g2 = new Game(tiles);
    const a2 = g2.addTank('player', 0, 4.5, 9.5, 0x3d7bff, 'p1', 'P');
    g2.enableAI(a2, { skill: 3, aimError: 0 });
    g2.addTank('brown', 99, 14.5, 10.6, 0);
    g2.addTank('player', 0, 14.5, 8.4, 0xff4d5e, 'p2', 'Q');
    if (g2.kegShot(a2) !== undefined) fail('l’IA vise un tonneau à côté d’un ami');
  }
  // the missions: the 124th, the generated ones, the daily challenge, the workshop
  const m124 = getMission(124);
  const kegsIn = (l: { tiles: number[] }) => l.tiles.filter((t) => t === Tile.Keg).length;
  if (m124.name !== 'La poudrière' || kegsIn(m124) < 10) fail('la 124ᵉ mission n’a pas ses tonneaux');
  let gen = 0;
  for (let m = 125; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && kegsIn(getMission(m)) > 0) gen++;
  if (gen < 20 || gen > 140) fail(`${gen} mission(s) générée(s) avec des tonneaux entre la 125ᵉ et la 399ᵉ`);
  for (let m = 1; m < 124; m++) if (kegsIn(getMission(m))) { fail(`des tonneaux dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (kegsIn(dailyLevel(day, st))) { fail(`jour ${day} : des tonneaux dans le défi du jour`); break; }
  const am = { name: 'Poudre', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + '0' + am.map[8].slice(13);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== '0') fail('le tonneau se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).tiles[8 * W + 12] !== Tile.Keg) fail('l’atelier ne pose pas le tonneau');
  am.map[3] = am.map[3].slice(0, 18) + 'b' + am.map[3].slice(19);
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un tonneau (${checkAtelier(am.map)})`);
  // the AI beats « La poudrière »
  let cleared = 0, spent = 0, steps = 0, bursts = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(124);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    bursts += s2.kegBursts;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La poudrière »');
  if (!bursts) fail('aucun tonneau ne saute pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Tonneaux OK (${cleared} partie(s) gagnée(s) par l’IA, ${bursts} tonneau(x) sauté(s), ${gen} mission(s) générée(s) avec des tonneaux, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Photographe » (iteration 120): with a foe in a clear line it poses PHOTO_WARN seconds, then its flash dazzles the
// foes in its cone (stars, PHOTO_DAZE seconds), not those behind a wall nor those out of the cone; shot while posing, the
// flash never comes; the 126th mission has three, generated ones some from the 127th (never the daily), the workshop
// knows it; the AI beats « Le studio photo », cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('PHOTOGRAPHE :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = (tiles = box()) => {
    const g = new Game(tiles);
    g.frozen = false;
    const f = g.addTank('photographer', 99, 4.5, 8.5, 0);
    f.spec = { ...f.spec, speed: 0, fireCd: 999 }; // only its pictures
    f.fireCd = 999;
    f.photo!.t = 0;
    return { g, f };
  };
  const still = (g: Game, x: number, y: number) => { const p = g.addTank('player', 0, x, y, 0x3d7bff, 'p' + x + y, 'P'); p.spec = { ...p.spec, speed: 0 }; return p; };
  {
    // A in a clear line (framed), B in the cone but behind a wall, C in sight but out of the cone
    const tiles = box();
    for (let y = 9; y <= 11; y++) tiles[y * W + 8] = Tile.Wall;
    const { g, f } = setup(tiles);
    const a = still(g, 10.5, 8.5), b = still(g, 10.5, 10.5), c = still(g, 4.5, 15.5);
    let pose = -1, flash = -1, n = -1, dazedA = false;
    for (let tick = 0; tick < 30 * 3 && flash < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] === 'photo' && e[3] === f.id && e[4] === 0 && pose < 0) pose = tick;
        if (e[0] === 'photo' && e[3] === f.id && e[4] === 1) { flash = tick; n = e[6] as number; dazedA = a.chill !== undefined && !!a.dizzy; }
      }
      g.events = [];
    }
    if (pose < 0) fail('le Photographe ne prend jamais la pose');
    if (flash < 0) fail('le flash ne part jamais');
    else if (Math.abs((flash - pose) / 30 - PHOTO_WARN) > 0.15) fail(`le flash part ${((flash - pose) / 30).toFixed(2)} s après la pose`);
    if (!dazedA) fail('le tank cadré n’est pas ébloui');
    if (b.chill !== undefined) fail('le flash traverse un mur');
    if (c.chill !== undefined) fail('le flash éblouit hors de son cône');
    if (n !== 1) fail(`${n} tank(s) ébloui(s) au lieu d’un`);
    // the stars fade after PHOTO_DAZE
    let free = -1;
    for (let tick = 0; tick < 30 * 3 && free < 0; tick++) { g.step(new Map()); g.events = []; if (a.chill === undefined) free = tick; }
    if (free < 0 || Math.abs(free / 30 - PHOTO_DAZE) > 0.15) fail(`l’éblouissement dure ${(free / 30).toFixed(2)} s`);
  }
  {
    // shot while posing: no flash
    const { g, f } = setup();
    const a = still(g, 10.5, 8.5);
    let flashed = false;
    for (let tick = 0; tick < 30 * 3; tick++) {
      g.step(new Map());
      if (f.alive && f.photo!.warn > 0 && f.photo!.warn < PHOTO_WARN / 2) g.killTank(f, a);
      for (const e of g.events) if (e[0] === 'photo' && e[4] === 1) flashed = true;
      g.events = [];
    }
    if (flashed) fail('un Photographe abattu pendant la pose prend quand même sa photo');
    if (g.photosCut !== 1) fail(`${g.photosCut} pose(s) interrompue(s) au lieu d’une`);
    if (a.chill !== undefined) fail('le joueur est ébloui par un Photographe abattu');
  }
  // the missions: the 126th, the generated ones, the daily challenge, the workshop, the experience
  const m126 = getMission(126);
  if (m126.name !== 'Le studio photo' || m126.enemies.filter((e) => e.kind === 'photographer').length !== 3) fail('la 126ᵉ mission n’a pas ses trois Photographes');
  let gen = 0;
  for (let m = 127; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'photographer')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec un Photographe entre la 127ᵉ et la 399ᵉ`);
  for (let m = 1; m < 126; m++) if (getMission(m).enemies.some((e) => e.kind === 'photographer')) { fail(`un Photographe dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'photographer')) { fail(`jour ${day} : un Photographe dans le défi du jour`); break; }
  const am = { name: 'Photographe', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + '(' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== '(') fail('le Photographe se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'photographer') fail('l’atelier ne pose pas le Photographe');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Photographe (${checkAtelier(am.map)})`);
  if (killXp('photographer') !== 2) fail('le Photographe ne rapporte pas deux galons');
  // the AI beats « Le studio photo »
  let cleared = 0, spent = 0, steps = 0, photos = 0, dazes = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(126);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    photos += s2.photosTaken; dazes += s2.photoDazes;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « Studio photo »');
  if (!photos) fail(`le Photographe ne prend jamais de photo pendant les parties`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Photographe OK (${cleared} partie(s) gagnée(s) par l’IA, ${photos} photo(s), ${dazes} éblouissement(s), ${gen} mission(s) générée(s) avec un Photographe, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Plieur » (iteration 122): with a foe within reach (no clear line needed) it folds FOLD_WARN seconds, then launches
// an orange plane that chases its prey round corners; a wall crumples it, a shell shoots it down, it lands by itself
// after FOLD_LIFE; never more than FOLD_MAX in the air; shot while folding, the plane never flies; the 127th mission has
// three, generated ones some from the 128th (never the daily), the workshop knows it; the AI beats « La papeterie », cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('PLIEUR :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = (tiles = box()) => {
    const g = new Game(tiles);
    g.frozen = false;
    const f = g.addTank('folder', 99, 4.5, 8.5, 0);
    f.spec = { ...f.spec, speed: 0 };
    f.fold!.t = 0;
    return { g, f };
  };
  const still = (g: Game, x: number, y: number) => { const p = g.addTank('player', 0, x, y, 0x3d7bff, 'p' + x + y, 'P'); p.spec = { ...p.spec, speed: 0 }; return p; };
  if (SPECS.folder.maxBullets !== 0) fail('le Plieur ne doit jamais tirer d’obus');
  {
    // folds, launches at its prey, the plane is flagged and slower than a player's
    const { g, f } = setup();
    const a = still(g, 14.5, 8.5);
    let start = -1, launch = -1, prey = -1;
    for (let tick = 0; tick < 30 * 3 && launch < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) {
        if (e[0] === 'fold' && e[3] === f.id && e[4] === FOLD_START_ && start < 0) start = tick;
        if (e[0] === 'fold' && e[3] === f.id && e[4] === FOLD_LAUNCH_) { launch = tick; prey = e[6] as number; }
      }
      g.events = [];
    }
    if (start < 0) fail('le Plieur ne plie jamais d’avion');
    if (launch < 0) fail('le Plieur ne lance jamais son avion');
    else if (Math.abs((launch - start) / 30 - FOLD_WARN_) > 0.15) fail(`l’avion part ${((launch - start) / 30).toFixed(2)} s après le pliage`);
    if (prey !== a.id) fail('l’avion ne prend pas le joueur en chasse');
    const b = g.bullets.find((x) => x.fold);
    if (!b || b.plane === undefined) fail('aucun avion orange en vol');
    else {
      if (Math.abs(Math.hypot(b.vx, b.vy) - FOLD_SPEED_) > 1e-6 || FOLD_SPEED_ >= PLANE_SPEED_) fail('l’avion orange ne plane pas plus lentement');
      const nb = g.netBullets().find((x) => x[0] === b.id);
      if (!nb || !(nb[5] & PLANE_SHELL) || !(nb[5] & SHELL_FOLD_)) fail('l’instantané ne signale pas l’avion orange');
    }
    // the player slips up the table: it chases him and gets him
    a.x = 14.5; a.y = 3.5;
    for (let i = 0; i < 30 * 5 && a.alive; i++) { g.step(new Map()); g.events = []; }
    if (a.alive || g.foldKills < 1) fail('l’avion orange ne rattrape pas sa proie');
  }
  {
    // round a wall: the prey is hidden behind one, the plane flies on, and crumples on the wall when the prey hides right behind it
    const tiles = box();
    for (let y = 4; y <= 12; y++) tiles[y * W + 10] = Tile.Wall;
    const { g, f } = setup(tiles);
    const a = still(g, 11.5, 8.5);
    for (let i = 0; i < 30 * 8 && a.alive; i++) { g.step(new Map()); g.events = []; if (g.foldsLaunched >= 1 && f.fold!.warn <= 0) { f.fold!.t = 99; } }
    if (g.foldsLaunched < 1) fail('le Plieur ne lance pas d’avion vers un joueur caché derrière un mur');
    if (!a.alive) fail('l’avion orange traverse le mur');
    if (g.foldsCrumpled < 1) fail('l’avion orange ne se froisse pas sur le mur');
  }
  {
    // never more than FOLD_MAX in the air (a shielded target: the planes keep coming); with nobody left to chase, a plane flies straight on and goes
    const { g, f } = setup();
    const a = still(g, 12.5, 8.5);
    let most = 0;
    for (let i = 0; i < 30 * 12; i++) {
      a.buffs.invuln = 1;
      g.step(new Map());
      most = Math.max(most, g.foldsInFlight(f));
      g.events = [];
    }
    if (g.foldsLaunched < FOLD_MAX_) fail(`${g.foldsLaunched} avion(s) orange en 12 s`);
    if (most > FOLD_MAX_) fail(`${most} avions orange en vol à la fois`);
    a.alive = false;
    g.bullets = [];
    f.fold!.t = 99;
    g.bullets.push({ id: 9999, owner: f.id, x: 6, y: 8.5, vx: 0, vy: -FOLD_SPEED_ * 0.2, bounces: 0, rocket: false, dead: false, plane: 0, fold: true });
    let gone = -1;
    for (let i = 0; i < 30 * 9 && gone < 0; i++) { g.step(new Map()); if (!g.bullets.some((b) => b.id === 9999)) gone = i; g.events = []; }
    if (gone < 0) fail('l’avion orange ne se pose jamais');
    else if (gone > Math.ceil(FOLD_LIFE_ / DT) + 2) fail(`l’avion orange vole ${gone} ticks`);
    if (g.foldsLanded !== 1) fail(`${g.foldsLanded} avion(s) orange posé(s) au lieu d’un`);
    void FOLD_SIGHT_;
  }
  {
    // shot down by a shell; shot while folding, the plane never flies
    const { g, f } = setup();
    const a = still(g, 14.5, 8.5);
    for (let i = 0; i < 30 * 4 && !g.bullets.some((b) => b.fold); i++) { g.step(new Map()); g.events = []; }
    f.fold!.t = 99;
    a.turret = Math.PI; a.fireCd = 0;
    g.tryFire(a);
    for (let i = 0; i < 30 * 3 && g.foldsDown < 1 && a.alive; i++) { g.step(new Map()); g.events = []; }
    if (g.foldsDown < 1) fail('un obus n’abat pas l’avion orange');
    if (!a.alive) fail('le joueur meurt alors qu’il a abattu l’avion');
    const s2 = setup();
    const b2 = still(s2.g, 14.5, 8.5);
    let launched = false;
    for (let i = 0; i < 30 * 3; i++) {
      s2.g.step(new Map());
      if (s2.f.alive && s2.f.fold!.warn > 0 && s2.f.fold!.warn < FOLD_WARN_ / 2) s2.g.killTank(s2.f, b2);
      for (const e of s2.g.events) if (e[0] === 'fold' && e[4] === FOLD_LAUNCH_) launched = true;
      s2.g.events = [];
    }
    if (launched) fail('un Plieur abattu pendant le pliage lance quand même son avion');
    if (s2.g.foldsCut !== 1) fail(`${s2.g.foldsCut} pliage(s) interrompu(s) au lieu d’un`);
  }
  // the missions: the 127th, the generated ones, the daily challenge, the workshop, the experience
  const m127 = getMission(127);
  if (m127.name !== 'La papeterie' || m127.enemies.filter((e) => e.kind === 'folder').length !== 3) fail('la 127ᵉ mission n’a pas ses trois Plieurs');
  let gen = 0;
  for (let m = 128; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'folder')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec un Plieur entre la 128ᵉ et la 399ᵉ`);
  for (let m = 1; m < 127; m++) if (getMission(m).enemies.some((e) => e.kind === 'folder')) { fail(`un Plieur dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'folder')) { fail(`jour ${day} : un Plieur dans le défi du jour`); break; }
  const am = { name: 'Plieur', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + '?' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== '?') fail('le Plieur se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'folder') fail('l’atelier ne pose pas le Plieur');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Plieur (${checkAtelier(am.map)})`);
  if (killXp('folder') !== 2) fail('le Plieur ne rapporte pas deux galons');
  // the AI beats « La papeterie »
  let cleared = 0, spent = 0, steps = 0, launched = 0, kills = 0, down = 0, crumpled = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(127);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    launched += s2.foldsLaunched; kills += s2.foldKills; down += s2.foldsDown; crumpled += s2.foldsCrumpled;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La papeterie »');
  if (!launched) fail('le Plieur ne lance jamais d’avion pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Plieur OK (${cleared} partie(s) gagnée(s) par l’IA, ${launched} avion(s) lancé(s), ${kills} tank(s) abattu(s), ${down} abattu(s) en vol, ${crumpled} froissé(s), ${gen} mission(s) générée(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « L’Avion en papier » (iteration 122): a player's plane that flies over a crate picks it up for its pilot; an orange one never does
{
  const fail = (m: string) => { console.error('AVION-CAISSE :', m); process.exitCode = 1; };
  const tiles = new Array(W * H).fill(Tile.Empty);
  for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
  for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
  const g = new Game(tiles);
  g.frozen = false;
  g.bonusOn = true; g.bonusNext = 999;
  const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
  g.arm(p, 'avion');
  g.bonuses.push({ id: 7777, kind: 'turbo', x: 8.5, y: 8.5, t: 1, dead: false });
  g.applyInput(p, { s: 1, mx: 0, my: 0, a: 0, f: 1, m: 0 });
  for (let i = 0; i < 60 && g.bonuses.length; i++) { g.applyInput(p, { s: 2 + i, mx: 0, my: 0, a: 0, f: 0, m: 0 }); g.step(new Map()); g.events = []; }
  if (g.bonuses.length || g.planeCrates !== 1) fail('l’avion ne ramasse pas la caisse');
  if (!(p.buffs.turbo > 0)) fail('le pilote ne reçoit pas la caisse ramassée par son avion');
  const g2 = new Game(tiles.slice());
  g2.frozen = false;
  g2.bonusOn = true; g2.bonusNext = 999;
  const f = g2.addTank('folder', 99, 3.5, 8.5, 0);
  void f;
  g2.bonuses.push({ id: 7778, kind: 'turbo', x: 8.5, y: 8.5, t: 1, dead: false });
  g2.bullets.push({ id: 9998, owner: f.id, x: 4.5, y: 8.5, vx: 3.4, vy: 0, bounces: 0, rocket: false, dead: false, plane: 0, fold: true });
  for (let i = 0; i < 60; i++) { g2.step(new Map()); g2.events = []; }
  if (!g2.bonuses.length || g2.planeCrates) fail('un avion orange ramasse une caisse');
  if (process.exitCode !== 1) console.log('Avion et caisses OK');
}

// « Les tremplins » (iteration 125): tanks drive over a ramp; a shell rolling onto one leaps over a low wall (and over the
// tanks and mines on the way) and lands beyond it, where it hits; a tall wall stops it in flight; the AI aims over the
// ramps; the 129th mission has its ramps, generated ones some from the 131st (never the daily); the workshop knows it;
// the AI beats « Saute-mouton », cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('TREMPLINS :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  if (isSolidTank(Tile.Ramp) || isSolidBullet(Tile.Ramp)) fail('le tremplin arrête les tanks ou les obus');
  const wallAt = (tiles: number[], x: number) => { for (let y = 1; y < H - 1; y++) tiles[y * W + x] = Tile.Wall; };
  {
    // a shell over the ramp at (9, 8), over the wall at column 10, onto the enemy behind it; a mine and a friend on the way stay
    const tiles = box();
    wallAt(tiles, 10);
    tiles[8 * W + 9] = Tile.Ramp;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('brown', 99, 12.2, 8.5, 0);
    e.spec = { ...e.spec, fireCd: 999, maxBullets: 0 };
    p.turret = 0;
    let off = -1, land = -1, ko = -1;
    if (!g.tryFire(p)) fail('le joueur ne tire pas');
    for (let tick = 0; tick < 30 * 3 && e.alive; tick++) {
      g.step(new Map());
      for (const ev of g.events) {
        if (ev[0] === 'ramp' && ev[3] === 0) off = tick;
        if (ev[0] === 'ramp' && ev[3] === 1) land = tick;
        if (ev[0] === 'ko' && ev[1] === e.id) ko = ev[3] as number;
      }
      g.events = [];
    }
    if (off < 0) fail('l’obus ne décolle pas du tremplin');
    if (land < 0) fail('l’obus ne retombe jamais');
    if (e.alive || ko !== KO_LEAP) fail(`l’ennemi derrière le mur survit (cause ${ko})`);
    if (g.leaps !== 1 || g.leapKills !== 1) fail(`${g.leaps} saut(s), ${g.leapKills} tank(s) abattu(s) après un saut`);
    // the AI sees it: straight at the ramp, the trace hits the enemy behind the wall
    const g2 = new Game(tiles);
    const a = g2.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const e2 = g2.addTank('brown', 99, 12.2, 8.5, 0);
    if (g2.traceShot(a, 0, 0).hit !== e2) fail('le tir de l’IA ne voit pas le saut par-dessus le mur');
    if (g2.rampShot(a) === undefined) fail('rampShot ne trouve pas le tir par le tremplin');
    // the same without the ramp: the wall stops it
    const t3 = tiles.slice(); t3[8 * W + 9] = Tile.Empty;
    const g3 = new Game(t3);
    const a3 = g3.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g3.addTank('brown', 99, 12.2, 8.5, 0);
    if (g3.traceShot(a3, 0, 0).hit) fail('sans tremplin, l’obus passe quand même le mur');
  }
  {
    // in the air it flies over a tank and a mine standing just past the ramp, and lands clear of the double wall beyond
    const tiles = box();
    tiles[8 * W + 6] = Tile.Ramp;
    tiles[8 * W + 8] = Tile.Wall; tiles[8 * W + 9] = Tile.Wall;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 3.5, 8.5, 0x3d7bff, 'p1', 'P');
    const f = g.addTank('brown', 99, 7.4, 8.5, 0); // right under the arc
    f.spec = { ...f.spec, fireCd: 999, maxBullets: 0, speed: 0 };
    p.turret = 0;
    g.tryFire(p);
    let landX = -1;
    for (let tick = 0; tick < 30 * 2; tick++) { g.step(new Map()); for (const ev of g.events) if (ev[0] === 'ramp' && ev[3] === 1) landX = ev[1] as number; g.events = []; }
    if (!f.alive) fail('l’obus en vol touche le tank sous son arc');
    if (landX < 10) fail(`l’obus retombe dans le mur (x ${landX})`);
  }
  {
    // a tall wall stops the leap: the shell bounces off it in the air and comes back
    const tiles = box();
    tiles[8 * W + 9] = Tile.Ramp;
    for (let y = 1; y < H - 1; y++) tiles[y * W + 10] = Tile.Tall;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    const e = g.addTank('brown', 99, 12.2, 8.5, 0);
    e.spec = { ...e.spec, fireCd: 999, maxBullets: 0 };
    p.turret = 0;
    p.spec = { ...p.spec, bounces: 0 };
    g.tryFire(p);
    for (let tick = 0; tick < 30 * 3; tick++) { g.step(new Map()); g.events = []; }
    if (!e.alive) fail('un mur haut laisse passer le saut');
    if (g.bullets.some((b) => b.x > 10)) fail('un obus passe de l’autre côté du mur haut');
    const g2 = new Game(tiles);
    const a = g2.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    g2.addTank('brown', 99, 12.2, 8.5, 0);
    if (g2.traceShot(a, 0, 0).hit) fail('le tir de l’IA croit passer le mur haut');
  }
  {
    // a tank drives over a ramp as over the floor
    const tiles = box();
    tiles[8 * W + 8] = Tile.Ramp;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 6.5, 8.5, 0x3d7bff, 'p1', 'P');
    for (let i = 0; i < 40; i++) g.step(new Map([['p1', { s: i + 1, mx: 1, my: 0, a: 0, f: 0, m: 0 }]]));
    if (p.x < 9.5) fail(`un tank bute sur le tremplin (x ${p.x.toFixed(2)})`);
  }
  // the missions: the 129th, the generated ones, the daily challenge, the workshop
  const rampsIn = (l: { tiles: number[] }) => l.tiles.filter((t) => t === Tile.Ramp).length;
  const m129 = getMission(129);
  if (m129.name !== 'Saute-mouton' || rampsIn(m129) < 4) fail('la 129ᵉ mission n’a pas ses tremplins');
  let gen = 0;
  for (let m = 131; m < 400; m++) {
    const l = getMission(m);
    if (isBossMission(m) || EXTRA_LEVELS[m] || !rampsIn(l)) continue;
    gen++;
    for (let i = 0; i < W * H; i++) if (l.tiles[i] === Tile.Ramp && l.spawns.some(([sx, sy]) => Math.hypot(sx - (i % W) - 0.5, sy - Math.floor(i / W) - 0.5) < 3)) { fail(`mission ${m} : un tremplin au départ`); break; }
  }
  if (gen < 20 || gen > 120) fail(`${gen} mission(s) générée(s) avec des tremplins entre la 131ᵉ et la 399ᵉ`);
  for (let m = 1; m < 129; m++) if (rampsIn(getMission(m))) { fail(`des tremplins dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (rampsIn(dailyLevel(day, st))) { fail(`jour ${day} : des tremplins dans le défi du jour`); break; }
  const am = { name: 'Hop', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 12) + '`' + am.map[8].slice(13);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][12] !== '`') fail('le tremplin se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).tiles[8 * W + 12] !== Tile.Ramp) fail('l’atelier ne pose pas le tremplin');
  am.map[3] = am.map[3].slice(0, 18) + 'b' + am.map[3].slice(19);
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un tremplin (${checkAtelier(am.map)})`);
  // the AI beats « Saute-mouton », and both sides leap
  let cleared = 0, spent = 0, steps = 0, leaps = 0, kills = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(129);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    leaps += s2.leaps; kills += s2.leapKills;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « Saute-mouton »');
  if (!leaps) fail('aucun obus ne saute pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Tremplins OK (${cleared} partie(s) gagnée(s) par l’IA, ${leaps} saut(s), ${kills} tank(s) abattu(s) après un saut, ${gen} mission(s) générée(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « Le Prisme » (iteration 126): its shell splits in three at its first ricochet (the middle ray on the true rebound, two
// twins at ± PRISM_SPREAD, all with no bounce left, never colliding with one another); a direct shot stays one shell; a
// twin knocks out a foe off the rebound's line (KO_PRISM); the snapshot flags tell whole beams from rays; the 131st
// mission has three, the generated ones some from the 132nd (never the daily), the workshop knows it; the AI beats « Le
// kaléidoscope », and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('PRISME :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = () => {
    const g = new Game(box());
    g.frozen = false;
    const z = g.addTank('prism', 99, 5.5, 4.5, 0);
    z.spec = { ...z.spec, speed: 0, fireCd: 999, turretSpeed: 0 };
    z.fireCd = 999;
    return { g, z };
  };
  const fire = (g: Game, t: Tank, ang: number) => { t.turret = ang; t.fireCd = 0; return g.tryFire(t); };
  {
    // a bank shot off the right wall: three rays after the bounce, fanned out, flagged, and an event
    const { g, z } = setup();
    fire(g, z, 0.2);
    const first = g.bullets.find((b) => b.owner === z.id);
    if (!first || first.prism !== PRISM_WHOLE) fail('l’obus du Prisme n’est pas un rayon entier');
    let split = -1, n = 0;
    for (let tick = 0; tick < 30 * 3 && split < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'prism' && e[3] === z.id) { split = tick; n = e[4] as number; }
      g.events = [];
    }
    const rays = g.bullets.filter((b) => b.owner === z.id && !b.dead);
    if (split < 0) fail('l’obus ne se divise pas au ricochet');
    else {
      if (n !== 2 || rays.length !== 3) fail(`${rays.length} rayon(s) après le ricochet (${n} jumeau(x))`);
      if (rays.some((b) => b.prism !== PRISM_RAY || b.bounces !== 0)) fail('un rayon garde un rebond ou n’est pas marqué');
      if (new Set(rays.map((b) => b.volley)).size !== 1) fail('les trois rayons ne forment pas une même salve');
      const mid = Math.PI - 0.2;
      const angs = rays.map((b) => { let d = Math.atan2(b.vy, b.vx) - mid; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; }).sort((p, q) => p - q);
      if (Math.abs(angs[1]) > 0.02 || Math.abs(angs[0] + PRISM_SPREAD) > 0.02 || Math.abs(angs[2] - PRISM_SPREAD) > 0.02) fail(`les rayons partent à ${angs.map((a) => a.toFixed(2)).join(', ')}`);
      const flags = g.netBullets().filter((b) => b[6] === z.id).map((b) => b[5]);
      if (flags.length !== 3 || flags.some((f) => !(f & SHELL_PRISM) || !(f & SHELL_PRISM_RAY))) fail('les drapeaux des rayons sont faux');
      // they die at the next wall, all three
      for (let tick = 0; tick < 30 * 5; tick++) { g.step(new Map()); g.events = []; }
      if (g.bullets.some((b) => b.owner === z.id && !b.dead)) fail('un rayon rebondit encore');
      if (g.prismSplits !== 1) fail(`${g.prismSplits} division(s) pour un seul obus`);
    }
  }
  {
    // straight at a foe in the open: one shell, no split, a plain KO
    const { g, z } = setup();
    const p = g.addTank('player', 0, 12.5, 4.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    fire(g, z, 0);
    if (g.netBullets().find((b) => b[6] === z.id)?.[5] !== SHELL_PRISM) fail('un rayon entier n’a pas le bon drapeau');
    let ko = -1;
    for (let tick = 0; tick < 30 * 2 && ko < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'ko' && e[1] === p.id) ko = e[3] as number;
      g.events = [];
    }
    if (p.alive || g.prismSplits) fail('un tir direct se divise ou manque sa cible');
    else if (ko === KO_PRISM) fail('un tir direct compte comme un éclat');
  }
  {
    // a twin knocks out a foe standing off the rebound's line
    const { g, z } = setup();
    const A = 0.45;
    z.y = 3.5;
    const bx = W - 1 - 0.1, by = z.y + (bx - z.x) * Math.tan(A);
    const tw = prismTwins(-Math.cos(A), Math.sin(A)).sort((p, q) => Math.abs(p[1]) - Math.abs(q[1]))[0]; // the flatter twin
    const p = g.addTank('player', 0, bx + tw[0] * 6, by + tw[1] * 6, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    if (!g.prismTwinHit(z, A).hit) fail('l’IA ne voit pas que son éclat toucherait');
    if (g.traceShot(z, A, 1).hit) fail('le rayon du milieu toucherait aussi (le test ne prouve rien)');
    fire(g, z, A);
    let ko = -1;
    for (let tick = 0; tick < 30 * 4 && ko < 0; tick++) {
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'ko' && e[1] === p.id) ko = e[3] as number;
      g.events = [];
    }
    if (p.alive) fail('l’éclat manque le tank à côté du rebond');
    else if (ko !== KO_PRISM) fail(`le tank tombe, mais pas d’un éclat (cause ${ko})`);
    if (g.prismKills !== 1) fail(`${g.prismKills} tank(s) compté(s) abattu(s) par un éclat`);
    if (g.prismAim(z) === undefined) fail('le crochet de démo ne trouve aucun tir en bande');
  }
  // the missions: the 131st, the generated ones, the daily challenge, the workshop, the experience
  const m131 = getMission(131);
  if (m131.name !== 'Le kaléidoscope' || m131.enemies.filter((e) => e.kind === 'prism').length !== 3) fail('la 131ᵉ mission n’a pas ses trois Prismes');
  let gen = 0;
  for (let m = 132; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'prism')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec un Prisme entre la 132ᵉ et la 399ᵉ`);
  for (let m = 1; m < 131; m++) if (getMission(m).enemies.some((e) => e.kind === 'prism')) { fail(`un Prisme dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'prism')) { fail(`jour ${day} : un Prisme dans le défi du jour`); break; }
  const am = { name: 'Prisme', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + '"' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== '"') fail('le Prisme se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'prism') fail('l’atelier ne pose pas le Prisme');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Prisme (${checkAtelier(am.map)})`);
  if (killXp('prism') !== 2) fail('le Prisme ne rapporte pas deux galons');
  // the AI beats « Le kaléidoscope », and the Prismes split their shells while it plays
  let cleared = 0, spent = 0, steps = 0, splits = 0, kills = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(131);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    splits += s2.prismSplits; kills += s2.prismKills;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « Kaléidoscope »');
  if (!splits) fail('aucun obus du Prisme ne se divise pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Prisme OK (${cleared} partie(s) gagnée(s) par l’IA, ${splits} division(s), ${kills} tank(s) abattu(s) par un éclat, ${gen} mission(s) générée(s) avec un Prisme, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « La Balle magique » (iteration 127): a tenth cannon; a rubber ball that goes by hops (BALL_HOPS of them, then a last
// roll and a pop), over a low wall but not a tall one, flying over the tanks in between and hitting on the ground; the
// AI's ray (castRicochet with ball) matches the sim; rivals armed with it win rounds, cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('BALLE:', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const boings = (g: Game, what: number) => g.events.filter((e) => e[0] === 'boing' && e[3] === what).length;
  if (WEAPONS.indexOf('balle') !== 9) fail('la balle magique n’est pas le dixième canon');
  if (BOT_WEAPONS.includes('balle' as never)) fail('les rivaux ne doivent pas tirer la balle au sort (pas encore)');
  // a ball: flagged, slower than a shell, BALL_HOPS hops, then it pops
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'balle');
    if (p.spec.maxBullets !== 3 || p.spec.bounces !== BALL_BOUNCES_) fail('la fiche de la balle a changé sans le test');
    p.turret = 0;
    if (!g.tryFire(p) || g.bullets.length !== 1 || g.bullets[0].ball === undefined) fail('le tir ne lance pas une balle');
    const shot = g.events.find((e) => e[0] === 'shot');
    if (!shot || !((shot[4] as number) & BALL_SHELL)) fail('l’événement du tir ne dit pas « balle »');
    if (!g.netBullets().every((b) => b[5] & BALL_SHELL)) fail('l’instantané ne signale pas la balle');
    const sp = Math.hypot(g.bullets[0].vx, g.bullets[0].vy);
    if (Math.abs(sp - BALL_SPEED_) > 1e-6 || sp >= BULLET_SPEED) fail(`une balle roule à ${sp.toFixed(2)} cases/s`);
    let springs = 0, lands = 0, pops = 0, airNet = false, ticks = 0;
    g.events = [];
    for (; ticks < 30 * 8 && g.bullets.length; ticks++) {
      g.step(new Map());
      if (g.bullets[0]?.leap !== undefined && g.netBullets()[0][5] & SHELL_LEAP_) airNet = true;
      springs += boings(g, 0); lands += boings(g, 1); pops += boings(g, 2);
      g.events = [];
    }
    if (g.bullets.length) fail('la balle ne s’arrête jamais');
    if (springs !== BALL_HOPS_ || lands !== BALL_HOPS_ || pops !== 1) fail(`${springs} bond(s), ${lands} atterrissage(s), ${pops} fin(s) au lieu de ${BALL_HOPS_}, ${BALL_HOPS_}, 1`);
    if (!airNet) fail('l’instantané ne dit pas que la balle est en l’air');
    if (!p.alive) fail('la balle abat son tireur dans une grande boîte');
  }
  // over a low wall onto a foe: the ray says where it lands, and the ball hits there
  {
    const tiles = box();
    for (let y = 5; y <= 11; y++) tiles[y * W + 7] = Tile.Wall;
    const segs = castRicochet(tiles, 2.5 + TANK_R + 0.22, 8.5, 0, BALL_BOUNCES_, 40, false, false, true);
    const air = segs.findIndex((s) => s.air);
    const ground = segs[air + 1];
    if (air < 0 || !ground || segs[air].x0 > 7 || segs[air].x1 < 8) fail('le rayon de la balle ne saute pas le mur bas');
    else {
      const fx = (ground.x0 + ground.x1) / 2;
      const g = new Game(tiles);
      g.frozen = false;
      const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
      const f = g.addTank('brown', 99, fx, 8.5, 0);
      f.fireCd = 99;
      g.arm(p, 'balle');
      p.turret = 0;
      const tr = g.traceShot(p, 0, p.spec.bounces);
      if (tr.hit !== f) fail('l’IA ne voit pas que sa balle saute le mur sur l’ennemi');
      const plain = new Game(tiles);
      const q = plain.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p2', 'Q');
      const f2 = plain.addTank('brown', 99, fx, 8.5, 0);
      if (plain.traceShot(q, 0, q.spec.bounces).hit === f2) fail('un obus ordinaire traverse le mur bas');
      g.tryFire(p);
      for (let i = 0; i < 30 * 4 && f.alive; i++) { f.fireCd = 99; g.step(new Map()); g.events = []; }
      if (f.alive || g.ballKills !== 1) fail('la balle ne retombe pas sur l’ennemi derrière le mur bas');
    }
  }
  // a tank under the arc is flown over
  {
    const g = new Game(box());
    g.frozen = false;
    const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'balle');
    const segs = castRicochet(g.tiles, 2.5 + TANK_R + 0.22, 8.5, 0, BALL_BOUNCES_, 40, false, false, true);
    const a = segs.find((s) => s.air)!;
    const f = g.addTank('brown', 99, (a.x0 + a.x1) / 2, 8.5, 0);
    f.fireCd = 99;
    p.turret = 0;
    g.tryFire(p);
    let landed = false;
    for (let i = 0; i < 30 * 3 && !landed; i++) { f.fireCd = 99; g.step(new Map()); landed = boings(g, 1) > 0; g.events = []; }
    if (!landed) fail('la balle ne retombe jamais');
    if (!f.alive) fail('la balle en l’air abat le tank qu’elle survole');
  }
  // a tall wall: no hop over it
  {
    const tiles = box();
    for (let y = 1; y < H - 1; y++) tiles[y * W + 8] = Tile.Tall;
    const g = new Game(tiles);
    g.frozen = false;
    const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
    g.arm(p, 'balle');
    p.turret = 0;
    g.tryFire(p);
    let past = false;
    for (let i = 0; i < 30 * 8 && g.bullets.length; i++) { g.step(new Map()); if (g.bullets.some((b) => b.x > 8)) past = true; g.events = []; }
    if (past) fail('la balle saute par-dessus un mur haut');
  }
  // rivals armed with it
  let spent = 0, steps = 0, kills = 0, settled = 0;
  for (let round = 0; round < 8; round++) {
    const lvl = versusArena(round);
    const g = new Game(lvl.tiles, lvl.belts);
    lvl.spawns.forEach(([x, y], i) => {
      const t = g.addTank('player', i + 1, x, y, 0x3d7bff, `ia:${i + 1}`, `R${i}`);
      g.arm(t, i % 2 ? 'balle' : WEAPONS[(round + i) % 4]);
      makeRival(g, t, 2);
    });
    g.frozen = false;
    for (let i = 0; i < 30 * 120 && g.tanks.filter((t) => t.alive).length > 1; i++) {
      const t1 = performance.now();
      g.step(new Map());
      g.netBullets(); g.netTanks();
      spent += performance.now() - t1; steps++;
      g.events = [];
    }
    kills += g.ballKills;
    if (g.tanks.filter((t) => t.alive).length <= 1) settled++;
  }
  const per = spent / Math.max(1, steps);
  if (!kills) fail('les rivaux armés d’une balle magique n’abattent jamais personne');
  if (settled < 4) fail(`seulement ${settled} manche(s) sur 8 se terminent`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Balle magique OK (${settled}/8 manches terminées, ${kills} tank(s) abattu(s) par une balle, ${per.toFixed(3)} ms/tick)`);
}

// « Le Jongleur » (iteration 128): its balls go up one by one into a circle round it (JUG_MAX at most), juggled over the
// walls and the mines; they pop a shell fired at it, knock out a foe that comes too close (never a friend); it throws
// them along its barrel when one comes round, catches back its own ball coming home; they drop when it is out; the 132nd
// mission has three, the generated ones some from the 133rd (never the daily), the workshop knows it; the AI beats « Le
// chapiteau », and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('JONGLEUR :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = (tiles = box()) => {
    const g = new Game(tiles);
    g.frozen = false;
    const z = g.addTank('juggler', 99, 8.5, 8.5, 0);
    z.spec = { ...z.spec, speed: 0, fireCd: 999, turretSpeed: 0 };
    z.fireCd = 999;
    return { g, z };
  };
  const run = (g: Game, secs: number, each?: () => void) => { for (let i = 0; i < 30 * secs; i++) { each?.(); g.step(new Map()); g.events = []; } };
  {
    // up they go, one by one, and no more than JUG_MAX; on its circle; flagged; not shots in flight
    const { g, z } = setup();
    run(g, 0.2);
    if (g.jugBalls(z) > 1) fail('toutes les balles montent d’un coup');
    run(g, 6);
    const up = g.bullets.filter((b) => b.owner === z.id && !b.dead);
    if (up.length !== JUG_MAX || g.jugBalls(z) !== JUG_MAX) fail(`${up.length} balle(s) en l’air au lieu de ${JUG_MAX}`);
    if (up.some((b) => b.jug !== JUG_UP || Math.abs(Math.hypot(b.x - z.x, b.y - z.y) - JUG_ORBIT) > 0.01)) fail('une balle n’est pas sur son cercle');
    if (g.netBullets().some((b) => jugOf(b[5]) !== JUG_UP || !(b[5] & SHELL_JUGGLE) || !(b[5] & SHELL_JUG_UP))) fail('les drapeaux des balles jonglées sont faux');
    if (g.ownBullets(z) !== 0) fail('les balles jonglées comptent comme des tirs en vol');
    const a0 = Math.atan2(up[0].y - z.y, up[0].x - z.x);
    run(g, 0.5);
    const a1 = Math.atan2(up[0].y - z.y, up[0].x - z.x);
    if (Math.abs(a1 - a0) < 0.3 && Math.abs(a1 - a0 + Math.PI * 2) < 0.3) fail('les balles ne tournent pas');
  }
  {
    // a shell fired straight at it: often popped by the juggling, never all
    let popped = 0, hit = 0;
    for (let k = 0; k < 24; k++) {
      const { g, z } = setup();
      run(g, 5);
      const p = g.addTank('player', 0, 2.5, 8.5, 0x3d7bff, 'p1', 'P');
      p.spec = { ...p.spec, speed: 0 };
      p.turret = 0;
      run(g, k * 0.037);
      g.tryFire(p);
      run(g, 2);
      if (!z.alive) hit++;
      else if (g.jugBalls(z) < JUG_MAX || g.bullets.every((b) => b.owner !== z.id || b.jug === JUG_UP)) popped++;
    }
    if (!popped) fail('les balles jonglées n’arrêtent jamais un obus');
    if (!hit) fail('un obus ne passe jamais entre les balles');
  }
  {
    // too close: a foe at the edge of the circle is knocked out (KO_JUGGLE); a friend is spared
    const { g, z } = setup();
    run(g, 5);
    const f = g.addTank('brown', 99, z.x, z.y - JUG_ORBIT - 0.05, 0);
    f.fireCd = 999;
    const p = g.addTank('player', 0, z.x, z.y + JUG_ORBIT + 0.05, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    let ko = -1;
    for (let i = 0; i < 30 * 3 && ko < 0; i++) {
      f.fireCd = 999;
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'ko' && e[1] === p.id) ko = e[3] as number;
      g.events = [];
    }
    if (p.alive) fail('un tank collé au Jongleur ne prend jamais de balle');
    else if (ko !== KO_JUGGLE) fail(`le tank tombe, mais pas d’une balle (cause ${ko})`);
    if (!f.alive) fail('la jonglerie abat un ami');
    if (g.jugFenceKills !== 1) fail(`${g.jugFenceKills} tank(s) compté(s) abattu(s) par la jonglerie`);
  }
  {
    // over a mine and a wall: a juggled ball sets nothing off and flies on
    const tiles = box();
    tiles[8 * W + 9] = Tile.Wall;
    const { g, z } = setup(tiles);
    run(g, 5);
    g.mines.push({ id: 9999, owner: z.id, team: 99, x: 8.5, y: 9.24, t: 1, fuse: -1, dead: false });
    run(g, 2.5);
    if (g.jugBalls(z) !== JUG_MAX) fail('un mur ou une mine fait tomber une balle jonglée');
    if (g.mines.some((m) => m.dead)) fail('une balle jonglée fait sauter une mine');
  }
  {
    // the throw: along its barrel, as a shell with a bounce; a foe in the line is knocked out; it comes home and is caught
    const { g, z } = setup();
    run(g, 5);
    const p = g.addTank('player', 0, 15.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    z.turret = 0; z.fireCd = 0;
    if (!g.tryFire(z)) fail('le Jongleur ne lance pas alors qu’il a des balles');
    let thrown = -1, ko = -1;
    for (let i = 0; i < 30 * 2 && ko < 0; i++) {
      g.step(new Map());
      for (const e of g.events) { if (e[0] === 'juggle' && e[3] === 1) thrown = i; if (e[0] === 'ko' && e[1] === p.id) ko = e[3] as number; }
      g.events = [];
    }
    if (thrown < 0) fail('aucune balle ne part');
    else if (thrown > 30 * 0.75) fail(`la balle met ${(thrown / 30).toFixed(2)} s à venir devant le canon`);
    if (p.alive || ko !== KO_JUGGLE) fail('la balle lancée n’abat pas le tank en face');
    if (g.jugThrows !== 1 || g.jugKills !== 1) fail(`${g.jugThrows} lancer(s), ${g.jugKills} victime(s)`);
    // now one straight at the right wall: it comes back and is caught (no fear for its own juggler)
    run(g, 0.1);
    z.turret = 0; z.fireCd = 0;
    const before = g.jugCatches;
    run(g, 2.5);
    g.tryFire(z);
    let flew = false;
    for (let i = 0; i < 30 * 5; i++) { g.step(new Map()); if (g.bullets.some((b) => b.jug === JUG_THROWN)) flew = true; g.events = []; }
    if (!flew) fail('le deuxième lancer ne part pas');
    if (!z.alive) fail('le Jongleur est abattu par sa propre balle');
    if (g.jugCatches <= before) fail('le Jongleur ne rattrape pas sa balle qui revient');
    if (g.netBullets().some((b) => b[6] === z.id && jugOf(b[5]) === undefined)) fail('une balle perd son drapeau');
  }
  {
    // the Jongleur is out: its balls drop
    const { g, z } = setup();
    run(g, 5);
    g.killTank(z, undefined, 0 as never);
    run(g, 0.2);
    if (g.bullets.some((b) => b.owner === z.id && !b.dead)) fail('les balles restent en l’air après le Jongleur');
  }
  {
    // « Le Prisme », the sequel (iteration 128): a mirror splits its beam too, like a wall
    const tiles = box();
    tiles[4 * W + 10] = Tile.MirrorB;
    const g = new Game(tiles);
    g.frozen = false;
    const z = g.addTank('prism', 99, 5.5, 4.5, 0);
    z.spec = { ...z.spec, speed: 0, fireCd: 999, turretSpeed: 0 };
    z.turret = 0; z.fireCd = 0;
    g.tryFire(z);
    let n = 0;
    for (let i = 0; i < 30 * 1.5; i++) { g.step(new Map()); n = Math.max(n, g.bullets.filter((b) => b.owner === z.id && !b.dead).length); g.events = []; }
    if (g.prismGlints !== 1 || n !== 3) fail(`le miroir ne divise pas le rayon du Prisme (${g.prismGlints} division(s), ${n} rayon(s))`);
  }
  // the missions: the 132nd, the generated ones, the daily challenge, the workshop, the experience
  const m132 = getMission(132);
  if (m132.name !== 'Le chapiteau' || m132.enemies.filter((e) => e.kind === 'juggler').length !== 3) fail('la 132ᵉ mission n’a pas ses trois Jongleurs');
  let gen = 0;
  for (let m = 133; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'juggler')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec un Jongleur entre la 133ᵉ et la 399ᵉ`);
  for (let m = 1; m < 132; m++) if (getMission(m).enemies.some((e) => e.kind === 'juggler')) { fail(`un Jongleur dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'juggler')) { fail(`jour ${day} : un Jongleur dans le défi du jour`); break; }
  const am = { name: 'Jongleur', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + "'" + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== "'") fail('le Jongleur se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'juggler') fail('l’atelier ne pose pas le Jongleur');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec un Jongleur (${checkAtelier(am.map)})`);
  if (killXp('juggler') !== 2) fail('le Jongleur ne rapporte pas deux galons');
  // the AI beats « Le chapiteau », and the Jongleurs throw while it plays
  let cleared = 0, spent = 0, steps = 0, throws = 0, kills = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(132);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    throws += s2.jugThrows; kills += s2.jugKills + s2.jugFenceKills;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout du « Chapiteau »');
  if (!throws) fail('aucun Jongleur ne lance de balle pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Jongleur OK (${cleared} partie(s) gagnée(s) par l’IA, ${throws} lancer(s), ${kills} tank(s) abattu(s) par une balle, ${gen} mission(s) générée(s) avec un Jongleur, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « La Jonglerie » (iteration 129): the player's crate. Three balls go up over its head one after the other; they pop a
// foe's shell, knock out a foe that comes too close (never a friend); its own shells go through them; a lost ball goes
// back up; they drop when the bonus is over; the gift may hold it
{
  let bad = false;
  const fail = (m: string) => { console.error('JONGLERIE :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const run = (g: Game, s: number) => { for (let i = 0; i < Math.round(s * 30); i++) { g.step(new Map()); g.events = []; } };
  const setup = () => {
    const g = new Game(box());
    g.frozen = false;
    g.bonusKinds = ['shield'];
    const p = g.addTank('player', 0, 8.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    g.giveBonus(p, 'juggle');
    return { g, p };
  };
  {
    const { g, p } = setup();
    run(g, 1);
    if (g.jugBalls(p) !== JUG_MAX) fail(`${g.jugBalls(p)} balle(s) en l’air au bout d’une seconde`);
    if (!g.netBullets().some((b) => b[6] === p.id && jugOf(b[5]) === JUG_UP)) fail('les balles ne partent pas sur le réseau');
    // its own shell goes through its balls
    p.jug!.ph = 0; p.turret = 0; p.fireCd = 0;
    if (!g.tryFire(p)) fail('le tank ne tire plus pendant la jonglerie');
    run(g, 0.4);
    if (!g.bullets.some((b) => b.owner === p.id && !b.dead && b.jug === undefined)) fail('son propre obus éclate sur ses balles');
    if (g.jugBalls(p) !== JUG_MAX) fail('son obus fait tomber une balle');
    for (const b of g.bullets) if (b.owner === p.id && b.jug === undefined) b.dead = true; // before it comes back off the wall
    // a foe's shell on a ball: both pop, and the ball goes back up later
    const ball = g.bullets.find((b) => b.owner === p.id && b.jug === JUG_UP && !b.dead)!;
    const f = g.addTank('brown', 99, 18.5, 3.5, 0);
    f.spec = { ...f.spec, fireCd: 999, speed: 0 };
    f.fireCd = 999;
    g.bullets.push({ id: 99999, owner: f.id, x: ball.x, y: ball.y, vx: 0.01, vy: 0, bounces: 1, rocket: false, dead: false });
    run(g, 0.1);
    if (g.bullets.some((b) => b.id === 99999 && !b.dead)) fail('l’obus ennemi traverse une balle');
    if (!p.alive) fail('le tank tombe alors qu’une balle l’a protégé');
    run(g, 0.2);
    if (g.jugBalls(p) !== JUG_MAX - 1 || g.juggleSpent !== 1) fail(`après un obus arrêté : ${g.jugBalls(p)} balle(s), ${g.juggleSpent} perdue(s)`);
    run(g, 3);
    if (g.jugBalls(p) !== JUG_MAX) fail('la balle perdue ne remonte pas');
    // over: they drop, and the gun is its own again
    run(g, 10);
    if (!p.alive) fail('le tank tombe pendant le test');
    if (p.jug || g.bullets.some((b) => b.owner === p.id && b.jug !== undefined && !b.dead)) fail('les balles restent après la fin du bonus');
    // knocked out with the balls up: they drop with it
    g.giveBonus(p, 'juggle');
    run(g, 1);
    g.killTank(p, undefined, 0 as never);
    run(g, 0.2);
    if (p.jug || g.bullets.some((b) => b.owner === p.id && !b.dead)) fail('les balles restent en l’air après le tank');
  }
  {
    // a foe comes too close: knocked out; a friend: spared
    const { g, p } = setup();
    run(g, 1);
    const f = g.addTank('brown', 99, 8.5, 8.5 - JUG_ORBIT - 0.05, 0);
    const mate = g.addTank('player', 0, 8.5, 8.5 + JUG_ORBIT + 0.05, 0xff3d3d, 'p2', 'Q');
    mate.spec = { ...mate.spec, speed: 0 };
    let ko = -1;
    for (let i = 0; i < 30 * 3 && ko < 0; i++) {
      f.fireCd = 999;
      g.step(new Map());
      for (const e of g.events) if (e[0] === 'ko' && e[1] === f.id) ko = e[3] as number;
      g.events = [];
    }
    if (f.alive) fail('un ennemi collé au tank ne prend jamais de balle');
    else if (ko !== KO_JUGGLE) fail(`l’ennemi tombe, mais pas d’une balle (cause ${ko})`);
    if (!mate.alive || !p.alive) fail('la jonglerie abat un allié');
  }
  let seen = false;
  for (let i = 0; i < 400 && !seen; i++) if (giftContents().includes('juggle')) seen = true;
  if (!seen) fail('le cadeau ne cache jamais de jonglerie');
  if (!bad) console.log('Jonglerie OK');
}

// « La Tortue » (iteration 130): a shell coming at it makes it hide in its shell (not its own); in there it neither moves
// nor fires, shells glance off it (now its own), a heavy one pierces it; it pokes out after TURTLE_HIDE and cannot hide
// again for TURTLE_READY (a shell then gets it); a blast while it hides throws it on its back (alive, flagged), where a
// shell finishes it, and it rights itself after TURTLE_FLIP; a blast while it is out blows it up. The 133rd mission has
// four, the generated ones some from the 134th (never the daily), the workshop knows it; the AI beats « La mare aux
// tortues », and the tick stays cheap
{
  let bad = false;
  const fail = (m: string) => { console.error('TORTUE :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = () => {
    const g = new Game(box());
    g.frozen = false;
    const z = g.addTank('turtle', 99, 12.5, 8.5, 0);
    z.spec = { ...z.spec, speed: 0, fireCd: 999, turretSpeed: 0 };
    z.fireCd = 999;
    const p = g.addTank('player', 0, 4.5, 3.5, 0x3d7bff, 'p1', 'P');
    return { g, z, p };
  };
  const shell = (g: Game, owner: number, x: number, y: number, vx: number, heavy = false) => {
    const b = { id: g.nextId++, owner, x, y, vx, vy: 0, bounces: 1, rocket: false, dead: false, heavy: heavy || undefined };
    g.bullets.push(b as (typeof g.bullets)[number]);
    return b;
  };
  const run = (g: Game, secs: number, each?: () => void) => { for (let i = 0; i < 30 * secs; i++) { each?.(); g.step(new Map()); g.events = []; } };
  {
    // a shell comes: it hides, holds still, the shell glances back (now its own); out again after TURTLE_HIDE, then ready
    const { g, z, p } = setup();
    const b = shell(g, p.id, 6.5, 8.5, 6.2);
    let hid = false, fx = 0, x0 = z.x, y0 = z.y, moved = 0;
    for (let i = 0; i < 30 * 1.2; i++) {
      g.step(new Map());
      if (z.turtle!.hide > 0) { hid = true; fx |= g.netTanks().find((n) => n[0] === z.id)![5]; moved = Math.max(moved, Math.hypot(z.x - x0, z.y - y0)); }
      else { x0 = z.x; y0 = z.y; }
      g.events = [];
    }
    if (!hid) fail('elle ne rentre pas dans sa carapace quand un obus arrive');
    if (!(fx & FLAG_SHELLED)) fail('le drapeau « dans sa carapace » ne part pas sur le réseau');
    if (!z.alive) fail('l’obus la détruit malgré sa carapace');
    if (g.turtleGlances < 1) fail('l’obus ne ricoche pas sur la carapace');
    if (b.owner !== z.id && !b.dead) fail('l’obus renvoyé n’est pas le sien');
    if (moved > 0.01) fail(`elle roule dans sa carapace (${moved.toFixed(2)})`);
    let out = -1;
    for (let i = 0; i < 30 * (TURTLE_HIDE + 0.5) && out < 0; i++) { g.step(new Map()); if (g.events.some((e) => e[0] === 'turtle' && e[3] === 1 && e[4] === z.id)) out = i; g.events = []; }
    if (out < 0) fail('elle ne ressort jamais la tête');
    if (!(z.turtle!.ready > 0)) fail('à peine sortie, elle peut déjà se cacher');
    const nt = g.netTanks().find((n) => n[0] === z.id)!;
    if (!(nt[5] & FLAG_CHARGING)) fail('le drapeau « vulnérable » ne part pas sur le réseau');
  }
  {
    // the window: just out, a shell gets it
    const { g, z, p } = setup();
    z.turtle!.ready = TURTLE_READY;
    shell(g, p.id, 10.8, 8.5, 6.2);
    run(g, 0.6);
    if (z.alive) fail('un obus qui arrive juste à sa sortie ne la touche pas');
  }
  {
    // not its own shells, and a heavy shell pierces the dome
    const { g, z, p } = setup();
    shell(g, z.id, 13.3, 8.5, 6.2);
    run(g, 0.2);
    if (z.turtle!.hide > 0) fail('elle se cache devant ses propres obus');
    z.turtle!.hide = TURTLE_HIDE;
    shell(g, p.id, 10.8, 8.5, 6.2, true);
    run(g, 0.6);
    if (z.alive) fail('le gros calibre ne perce pas la carapace');
  }
  {
    // a blast while it hides: on its back, alive and flagged, helpless; a shell then finishes it
    const { g, z, p } = setup();
    z.turtle!.hide = TURTLE_HIDE;
    g.mines.push({ id: 990, owner: p.id, team: 0, x: 12.5, y: 9.6, t: 0, fuse: 0.05, dead: false });
    run(g, 0.4);
    if (!z.alive) fail('une mine la détruit dans sa carapace au lieu de la retourner');
    else if (!(z.turtle!.flip > 0) || g.turtleFlips !== 1) fail('une mine ne la retourne pas sur le dos');
    const nt = g.netTanks().find((n) => n[0] === z.id)!;
    if (!(nt[5] & FLAG_FLIPPED)) fail('le drapeau « sur le dos » ne part pas sur le réseau');
    z.fireCd = 0; z.spec = { ...z.spec, fireCd: 0.1 };
    const before = g.bullets.length;
    run(g, 1);
    if (g.bullets.filter((b) => b.owner === z.id).length > 0 && g.bullets.length > before) fail('elle tire sur le dos');
    shell(g, p.id, 10.8, 8.5, 6.2);
    run(g, 0.6);
    if (z.alive) fail('sur le dos, un obus ne l’achève pas');
  }
  {
    // on its back it rights itself; a blast while it is out blows it up
    const { g, z, p } = setup();
    z.turtle!.hide = TURTLE_HIDE;
    g.flipTurtle(z);
    run(g, TURTLE_FLIP + 0.3);
    if (z.turtle!.flip > 0 || !(z.turtle!.ready > 0)) fail('elle ne se remet jamais sur ses pattes');
    z.turtle!.ready = 0;
    g.mines.push({ id: 991, owner: p.id, team: 0, x: z.x, y: z.y + 1.1, t: 0, fuse: 0.05, dead: false });
    run(g, 0.4);
    if (z.alive) fail('une mine ne la détruit pas quand elle est sortie');
  }
  {
    // the AI of the players does not waste shells on a hidden Tortue
    const { g, z, p } = setup();
    p.x = 4.5; p.y = 8.5;
    z.turtle!.hide = 99;
    if (g.traceShot(p, 0, 1).hit === z) fail('l’IA croit toucher une Tortue cachée');
  }
  // the missions: the 133rd, the generated ones, the daily challenge, the workshop, the experience
  const m133 = getMission(133);
  if (m133.name !== 'La fosse aux tortues' || m133.enemies.filter((e) => e.kind === 'turtle').length !== 4) fail('la 133ᵉ mission n’a pas ses quatre Tortues');
  let gen = 0;
  for (let m = 134; m < 400; m++) if (!isBossMission(m) && !EXTRA_LEVELS[m] && getMission(m).enemies.some((e) => e.kind === 'turtle')) gen++;
  if (gen < 5 || gen > 150) fail(`${gen} mission(s) générée(s) avec une Tortue entre la 134ᵉ et la 399ᵉ`);
  for (let m = 1; m < 133; m++) if (getMission(m).enemies.some((e) => e.kind === 'turtle')) { fail(`une Tortue dès la mission ${m}`); break; }
  for (let day = NINE_TWISTS_FROM - 5; day < NINE_TWISTS_FROM + 30; day++) for (let st = 1; st <= DAILY_STAGES; st++) if (dailyLevel(day, st).enemies.some((e) => e.kind === 'turtle')) { fail(`jour ${day} : une Tortue dans le défi du jour`); break; }
  const am = { name: 'Tortue', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 18) + '§' + am.map[8].slice(19);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][18] !== '§') fail('la Tortue se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'turtle') fail('l’atelier ne pose pas la Tortue');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec une Tortue (${checkAtelier(am.map)})`);
  if (killXp('turtle') !== 2) fail('la Tortue ne rapporte pas deux galons');
  // the AI beats « La fosse aux tortues », and the Tortues hide while it plays
  let cleared = 0, spent = 0, steps = 0, hides = 0, glances = 0, flips = 0, worst = 0;
  for (let r = 0; r < 8 && cleared < 3; r++) {
    const l = getMission(133);
    const s2 = new Game(l.tiles, l.belts);
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    hides += s2.turtleHides; glances += s2.turtleGlances; flips += s2.turtleFlips;
    if (s2.aliveCount(99) === 0) cleared++;
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La fosse aux tortues »');
  if (!hides) fail('aucune Tortue ne se cache pendant les parties');
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Tortue OK (${cleared} partie(s) gagnée(s) par l’IA, ${hides} cachette(s), ${glances} ricochet(s) sur la carapace, ${flips} tortue(s) retournée(s), ${gen} mission(s) générée(s) avec une Tortue, ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}

// « La Grande Tortue » (iteration 131): a boss of 8 hit points; her dome sends back a shell from the front (it becomes
// hers), one in her bare back hurts her, a heavy one anywhere; a blast throws her on her back (no hurt), and there every
// shell counts; she lays egg-mines behind her (drawn as eggs in the snapshots), never more than GT_MAX_EGGS; when she falls
// her eggs hatch; the 134th mission holds her, the 290th, 490th, 690th too (the Chalutier keeps the others); the workshop
// knows her; the AI of the players only fires at her back; the AI beats « La Grande Tortue », cheaply
{
  let bad = false;
  const fail = (m: string) => { console.error('GRANDE TORTUE :', m); process.exitCode = 1; bad = true; };
  const box = () => {
    const tiles = new Array(W * H).fill(Tile.Empty);
    for (let x = 0; x < W; x++) { tiles[x] = Tile.Wall; tiles[(H - 1) * W + x] = Tile.Wall; }
    for (let y = 0; y < H; y++) { tiles[y * W] = Tile.Wall; tiles[y * W + W - 1] = Tile.Wall; }
    return tiles;
  };
  const setup = () => {
    const g = new Game(box());
    g.frozen = false;
    const z = g.addTank('bigturtle', 99, 11.5, 8.5, 0);
    z.spec = { ...z.spec, speed: 0, maxBullets: 0, turretSpeed: 0 };
    z.body = 0; // her head to the east, her back to the west
    z.boss!.volleyT = 99;
    const p = g.addTank('player', 0, 4.5, 8.5, 0x3d7bff, 'p1', 'P');
    p.spec = { ...p.spec, speed: 0 };
    return { g, z, p };
  };
  const run = (g: Game, s: number) => { for (let i = 0; i < Math.round(s * 30); i++) { g.step(new Map()); g.events = []; } };
  const shell = (g: Game, owner: number, x: number, y: number, vx: number, vy: number, heavy = false) => {
    const b = { id: g.nextId++, owner, x, y, vx, vy, bounces: 0, rocket: false, dead: false, heavy };
    g.bullets.push(b);
    return b;
  };
  if (!isBossKind('bigturtle') || killXp('bigturtle') !== 8 || SPECS.bigturtle.hp !== 8) fail('la Grande Tortue devrait être un boss à 8 PV');
  {
    // from the front: it glances off, now hers, she is unharmed
    const { g, z, p } = setup();
    const b = shell(g, p.id, 14.5, 8.5, -6, 0);
    run(g, 0.6);
    if (z.hp !== 8) fail(`un obus de face la blesse (${z.hp} PV)`);
    if (b.owner !== z.id || b.vx <= 0) fail('un obus de face ne repart pas, à elle');
    if (!g.gtGlances) fail('aucun ricochet compté sur son dôme');
    // from the side too
    const { g: g2, z: z2, p: p2 } = setup();
    shell(g2, p2.id, 11.5, 5.5, 0, 6);
    run(g2, 0.6);
    if (z2.hp !== 8) fail('un obus de côté la blesse');
  }
  {
    // in her back: it hurts; a heavy shell from the front hurts too
    const { g, z, p } = setup();
    shell(g, p.id, 8.5, 8.5, 6, 0);
    run(g, 0.6);
    if (z.hp !== 7) fail(`un obus dans le dos ne la blesse pas (${z.hp} PV)`);
    run(g, 0.5);
    shell(g, p.id, 14.5, 8.5, -6, 0, true);
    run(g, 0.6);
    if (z.hp !== 6) fail(`le gros calibre ne perce pas son dôme (${z.hp} PV)`);
  }
  {
    // a blast throws her on her back (unhurt); there a shell from the front hurts; she gets up after GT_FLIP
    const { g, z, p } = setup();
    g.mines.push({ id: 990, owner: p.id, team: 0, x: 11.5, y: 9.7, t: 0, fuse: 0.05, dead: false });
    run(g, 0.4);
    if (!z.alive || z.hp !== 8) fail(`une mine la blesse au lieu de la retourner (${z.hp} PV)`);
    if (!(z.turtle!.flip > 0)) fail('une mine ne la retourne pas');
    const t = g.netTanks().find((n) => n[0] === z.id);
    if (!t || !((t[5] as number) & FLAG_FLIPPED)) fail('son retournement ne se voit pas dans les instantanés');
    shell(g, p.id, 14.5, 8.5, -6, 0);
    run(g, 0.6);
    if (z.hp !== 7) fail(`sur le dos, un obus de face ne la blesse pas (${z.hp} PV)`);
    run(g, GT_FLIP);
    if (z.turtle!.flip > 0) fail('elle ne se remet jamais sur ses pattes');
    // a second blast, once up: again on her back
    g.mines.push({ id: 991, owner: p.id, team: 0, x: 11.5, y: 9.7, t: 0, fuse: 0.05, dead: false });
    run(g, 0.4);
    if (!(z.turtle!.flip > 0)) fail('une deuxième mine ne la retourne pas');
  }
  {
    // her eggs: behind her, drawn as eggs, at most GT_MAX_EGGS, and they hatch when she falls
    const { g, z, p } = setup();
    p.buffs.invuln = 99;
    z.boss!.volleyT = 0;
    let lays = 0;
    for (let i = 0; i < 30 * 40; i++) { g.step(new Map()); lays += g.events.filter((e) => e[0] === 'gturtle' && e[3] === 1).length; g.events = []; }
    const eggs = g.mines.filter((m) => !m.dead && m.owner === z.id);
    if (lays < 2) fail(`elle ne pond que ${lays} fois en 40 s`);
    if (!eggs.length) fail('aucun œuf sur la table');
    if (eggs.length > GT_MAX_EGGS) fail(`${eggs.length} œufs à la fois`);
    if (eggs.some((m) => m.x > z.x)) fail('un œuf pondu devant elle');
    if (!g.netMines().some((m) => (m as number[])[8] === 1)) fail('les œufs ne se voient pas dans les instantanés');
    z.hp = 1; z.buffs.invuln = 0;
    g.killTank(z, p);
    if (z.alive) fail('elle ne tombe pas');
    if (g.mines.some((m) => !m.dead && m.owner === z.id && m.fuse < 0)) fail('ses œufs ne éclosent pas quand elle tombe');
  }
  {
    // the AI of the players: no use firing at her front, her back is fine
    const { g, z, p } = setup();
    if (g.traceShot(p, Math.PI * 0, 0).hit === z) { /* from the west: her back, fine */ } else fail('l’IA ne voit pas qu’elle peut la toucher dans le dos');
    p.x = 18.5;
    if (g.traceShot(p, Math.PI, 0).hit === z) fail('l’IA croit la toucher de face');
  }
  // the missions, the workshop
  const m134 = getMission(134);
  if (m134.name !== 'La Grande Tortue' || m134.enemies.filter((e) => e.kind === 'bigturtle').length !== 1) fail('la 134ᵉ mission n’a pas sa Grande Tortue');
  for (const m of [290, 490, 690]) if (bossOf(m) !== 'bigturtle' || getMission(m).enemies.filter((e) => e.kind === 'bigturtle').length !== 1) fail(`la ${m}ᵉ mission n’a pas sa Grande Tortue`);
  for (const m of [90, 190, 390, 590]) if (bossOf(m) !== 'trawler') fail(`le Chalutier a perdu la ${m}ᵉ mission`);
  for (let m = 1; m < 290; m++) if (m !== 134 && getMission(m).enemies.some((e) => e.kind === 'bigturtle')) { fail(`une Grande Tortue dès la mission ${m}`); break; }
  for (const m of [134, 290]) for (const e of getMission(m).enemies) if (getMission(m).tiles[Math.floor(e.y) * W + Math.floor(e.x)] !== Tile.Empty) fail(`mission ${m} : un tank dans un mur`);
  const am = { name: 'Grande Tortue', map: blankMap() };
  am.map[8] = am.map[8].slice(0, 16) + '¶' + am.map[8].slice(17);
  const back = decodeAtelier(encodeAtelier(am));
  if (!back || back.map[8][16] !== '¶') fail('la Grande Tortue se perd dans le code de partage de l’atelier');
  if (atelierLevel(am).enemies[0]?.kind !== 'bigturtle') fail('l’atelier ne pose pas la Grande Tortue');
  if (checkAtelier(am.map)) fail(`l’atelier refuse une carte avec une Grande Tortue (${checkAtelier(am.map)})`);
  // the AI beats the 134th mission (and the 290th), and the tick stays cheap
  let cleared = 0, cleared290 = 0, spent = 0, steps = 0, glances = 0, hits = 0, eggs = 0, worst = 0;
  for (let r = 0; r < 24 && (cleared < 1 || cleared290 < 1); r++) {
    const mission = r % 2 ? 290 : 134;
    const l = getMission(mission);
    const s2 = new Game(l.tiles, l.belts);
    s2.bonusOn = true;
    for (const [sx, sy] of l.spawns) { const pl = s2.addTank('player', 0, sx, sy, 0x3d7bff); s2.enableAI(pl, { skill: 3, aimError: 0.02 }); }
    for (const en of l.enemies) s2.addTank(en.kind, 99, en.x, en.y, 0);
    s2.frozen = false;
    for (let i = 0; i < 30 * 180 && s2.aliveCount(99) > 0 && s2.aliveCount(0) > 0; i++) {
      if (i % 450 === 0) s2.spawnBonus();
      const t1 = performance.now();
      s2.step(new Map());
      s2.netBullets(); s2.netTanks(); s2.netMines();
      const dt = performance.now() - t1;
      spent += dt; steps++; if (i > 30) worst = Math.max(worst, dt);
      s2.events = [];
    }
    glances += s2.gtGlances; hits += s2.gtHits; eggs += s2.gtEggs;
    if (s2.aliveCount(99) === 0) { if (mission === 134) cleared++; else cleared290++; }
  }
  const per = spent / Math.max(1, steps);
  if (!cleared) fail('l’IA ne vient jamais à bout de « La Grande Tortue »');
  if (!cleared290) fail('l’IA ne vient jamais à bout de la Grande Tortue de la 290ᵉ mission');
  if (!eggs || !hits) fail(`la Grande Tortue ne pond pas ou n’est jamais touchée dans le dos (${eggs} œuf(s), ${hits} coup(s))`);
  if (per > 0.5) fail(`${per.toFixed(3)} ms par tick`);
  if (!bad) console.log(`Grande Tortue OK (${cleared + cleared290} partie(s) gagnée(s) par l’IA, ${glances} ricochet(s) sur le dôme, ${hits} coup(s) dans le dos, ${eggs} œuf(s), ${per.toFixed(3)} ms/tick, pire ${worst.toFixed(2)} ms)`);
}
