// Tourne la vidéo de gameplay de l'itération : videos/iteration-N.mp4 (45 à 90 s).
// Le serveur local sert le jeu en mode démo (?demo=1) : des tanks aux couleurs des joueurs, pilotés par l'IA,
// affrontent les ennemis d'une mission. Adapter le MONTAGE à chaque itération pour montrer les nouveautés.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { launchBrowser, readMeta, sleep, startServer } from './lib.mjs';

// ------------------------------------------------------------------ montage (à adapter à chaque itération)
const MONTAGE = [
  { mission: 134, toughen: 30, toughenKind: 'bigturtle', seconds: 22, hud: true, shields: [0.4, 8, 15.5], gtShots: [1.5, 3.5, 11, 18.5], gtLays: [5, 13], gtEggPops: [6.3, 14.3], gtHits: [7.5, 8.5, 15.5, 16.5], caption: 'Itération 131 : la Grande Tortue', sub: 'Un seizième boss : son dôme d’écailles dorées renvoie tous tes obus, « Toc ! »… sauf dans le dos' },
  { mission: 134, toughen: 30, toughenKind: 'bigturtle', seconds: 16, shields: [0.4, 7.5], gtLays: [1.5, 9], gtEggPops: [2.8, 10.3], gtShots: [3.6, 4.6, 11.1, 12.1], caption: '« Ponte ! »', sub: 'Elle pond des œufs-mines derrière elle : fais-en sauter un sous sa queue, et la voilà sur le dos !' },
  { mission: 134, seconds: 12, shields: [0.4, 6], gtShots: [1.5], gtHits: [3.5], gtPops: [7], caption: 'La Grande Tortue, 134ᵉ mission', sub: 'Vise son dos par la bande… Elle revient aux 290ᵉ, 490ᵉ, 690ᵉ missions' },
  { manual: [7, ['bestiaire'], 'bigturtle'], seconds: 7, caption: 'Au bestiaire', sub: 'La Grande Tortue a sa fiche, et son pinceau dans l’atelier' },
];// ------------------------------------------------------------------

const meta = readMeta();
const tag = `iteration-${meta.iteration}`;
fs.mkdirSync('videos', { recursive: true });
const server = await startServer(Number(process.env.PORT) || 8791);
const browser = await launchBrowser();
const errors = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${server.url}/?demo=1&mission=${MONTAGE[0].mission ?? 1}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__demo?.state?.tick > 0, null, { timeout: 30000 });

  // CDP screencast -> system ffmpeg at a constant 30 fps (frames are duplicated to fill the gaps)
  const out = `videos/${tag}.mp4`;
  const FPS = 30;
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-vf', 'scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'veryfast', '-crf', '23', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffDone = new Promise((res, rej) => ff.on('exit', (c) => (c === 0 ? res() : rej(new Error('ffmpeg a échoué')))));
  const cdp = await ctx.newCDPSession(page);
  let last = null, t0 = null, written = 0;
  cdp.on('Page.screencastFrame', async (f) => {
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    const buf = Buffer.from(f.data, 'base64');
    const ts = f.metadata.timestamp;
    if (t0 === null) t0 = ts;
    const target = Math.round((ts - t0) * FPS);
    while (last && written < target) { ff.stdin.write(last); written++; }
    last = buf;
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 85, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1 });

  await page.evaluate(() => window.__demo.title());
  await sleep(3200);
  for (const shot of MONTAGE) {
    await page.evaluate((shot) => {
      const d = window.__demo;
      if (!shot.still) d.bilan?.(!!shot.bilan); // « Le bilan » (iteration 45): the briefing before the mission, the sheet after it
      if (shot.still) { /* the table of the previous shot goes on */ }
      else if (shot.home) d.home(shot.home * 1000);
      else if (shot.options) d.options(shot.options * 1000); // « Le nouvel accueil » (iteration 43): the planks, then the options
      else if (shot.manual) d.manual(shot.manual[0] * 1000, shot.manual[1], shot.manual[2]); // « Le manuel » (iteration 39): the pages one after the other
      else if (shot.padTour) d.padTour(shot.padTour * 1000); // « Les menus à la manette » (iteration 39)
      else if (shot.journal) d.journal(shot.journal * 1000); // « La boîte à jouets » (iteration 38): the home screen and the journal
      else if (shot.cratesHelp) d.crates(shot.cratesHelp * 1000); // the list of crates on the home screen (iteration 29)
      else if (shot.bestiary) d.bestiary(shot.bestiary * 1000); // the bestiary on the home screen (iteration 25)
      else if (shot.atelier) d.atelier(shot.atelier * 1000, shot.atelierMission ? d.missionAtelier?.(shot.atelierMission) : undefined); // « Les ponts-levis » (iteration 48): a handmade mission painted in the workshop
      else if (shot.playAtelier) { const a = d.atelierSample(); d.playAtelier({ ...a, ...shot.playAtelier }, shot.arms); }
      else if (shot.arsenal) { d.play(3, true, false, undefined, undefined, ['canon', 'fusee']); d.arsenal(shot.arsenal * 1000); }
      else if (shot.versus) d.versus(shot.versus[0], shot.versus[1], shot.arms);
      else if (shot.cachecache) d.cachecache(shot.cachecache[0], shot.cachecache[1], shot.arms, shot.cachecache[2], true); // « Le cache-cache » (iteration 123): [round, levels, seconds of the count]
      else if (shot.chaises) d.chaises(shot.chaises[0], shot.chaises[1], shot.arms, shot.chaises[2], true); // « Les chaises musicales » (iteration 117): [round, levels, seconds before the first stop]
      else if (shot.curling) d.curling(shot.curling[0], shot.curling[1], shot.arms, shot.curling[2], true); // « Le curling » (iteration 109): [round, levels, seconds]
      else if (shot.billard) d.billard(shot.billard[0], shot.billard[1], shot.arms, shot.billard[2], true); // « Le billard » (iteration 106): [round, levels, seconds]
      else if (shot.baudruche) d.baudruche(shot.baudruche[0], shot.baudruche[1], shot.arms, shot.baudruche[2], true); // « Les baudruches » (iteration 98): [round, levels, balloons of each rival at the start]
      else if (shot.puzzle) d.puzzle(shot.puzzle[0], shot.puzzle[1], shot.arms, shot.puzzle[2], shot.puzzle[3], true); // « Le puzzle » (iteration 91): [round, levels, seconds of calm, pieces already fallen]
      else if (shot.rallye) d.rallye(shot.rallye[0], shot.rallye[1], shot.arms, shot.rallye[2], !!shot.rallye[3], shot.rallye[4]); // « Le rallye » (iteration 82): [round, levels, seconds, chain, checkpoints already passed]
      else if (shot.flipper) d.flipper(shot.flipper[0], shot.flipper[1], shot.arms, shot.flipper[2], !!shot.flipper[3]); // « Le flipper » (iteration 72)
      else if (shot.peinture) d.peinture(shot.peinture[0], shot.peinture[1], shot.arms, shot.peinture[2], !!shot.peinture[3]); // « La peinture » (iteration 67)
      else if (shot.petard) d.petard(shot.petard[0], shot.petard[1], shot.arms, shot.petard[2], !!shot.petard[3]); // « Le pétard » (iteration 61)
      else if (shot.ballon) d.ballon(shot.ballon[0], shot.ballon[1], shot.arms, shot.ballon[2], !!shot.ballon[3]); // « Le ballon » (iteration 55)
      else if (shot.couronne) d.couronne(shot.couronne[0], shot.couronne[1], shot.arms, shot.couronne[2], !!shot.couronne[4], shot.couronne[3]); // « La couronne » (iteration 50)
      else if (shot.caisses) d.caisses(shot.caisses[0], shot.caisses[1], shot.arms, shot.caisses[2], !!shot.caisses[3]); // « La chasse aux caisses » (iteration 37)
      else if (shot.drapeau) d.drapeau(shot.drapeau[0], shot.drapeau[1], shot.arms, true, !!shot.drapeau[2]); // « Drapeaux » (iteration 24)
      else if (shot.rivals) d.rivals(shot.rivals * 1000, shot.lobby); // the game goes on behind the lobby (versus, or coop teammates)
      else if (shot.daily) d.daily(shot.daily[0], shot.daily[1]);
      else if (shot.rushResults) d.rushResults(shot.rushResults * 1000); // « La ronde des boss » (iteration 28): the results
      else if (shot.rush) d.rush(shot.rush, shot.arms, shot.rushWeek === undefined ? undefined : 2940 + shot.rushWeek); // a stage (2940 % 6 = 0: rushWeek picks the duo)
      else if (shot.siege) d.siege(shot.siege[0], shot.arms, shot.siege[1], true, shot.siege[2], shot.siege[3], shot.siege[4], shot.siege[5]); // « Le siège » (iteration 76): a wave, then the next ones (« Les renforts », iteration 78: turrets standing, planks in the pile)
      else if (shot.taupe) { if (!shot.keep) d.taupe(shot.taupe, 8, shot.arms); } // keep: the stage goes on behind
      else d.play(shot.mission, true, !!shot.rich, shot.bossHp, shot.night, shot.arms, shot.storm, shot.ranks);
      d.hud?.(!!shot.hud); // « Le réticule » (iteration 44): the coop HUD and the reticle of the first hero over the demo
      for (const s of shot.drys ?? []) setTimeout(() => d.dry?.(), s * 1000);
      for (const [s, n] of shot.wheels ?? []) setTimeout(() => d.wheel?.(2400, n), s * 1000); // « La roue des bulles » (iteration 46)
      if (shot.skills) d.skills(shot.skills[0] * 1000, shot.skills[1], shot.skills[2], shot.skills[3]); // the skill tree over the table (iteration 19)
      if (shot.role) setTimeout(() => d.role(true, 4000), 400); // after the title banner has gone
      if (shot.council) d.council(shot.council[0] * 1000, shot.council[1], shot.council[2], shot.council[3]);
      if (shot.volley) setTimeout(() => d.volley?.(), 2500);
      for (const s of shot.volleys ?? []) setTimeout(() => d.volley?.(), s * 1000); // the Bombardier's barrages (iteration 35)
      for (const s of shot.hits ?? []) setTimeout(() => d.hitBoss?.(), s * 1000);
      for (const s of shot.portals ?? []) setTimeout(() => d.portal?.(), s * 1000);
      for (const s of shot.bolts ?? []) setTimeout(() => d.bolt?.(), s * 1000);
      for (const s of shot.armor ?? []) setTimeout(() => d.armor?.(), s * 1000);
      for (const s of shot.digs ?? []) setTimeout(() => d.dig?.(), s * 1000);
      for (const s of shot.builds ?? []) setTimeout(() => d.build?.(), s * 1000);
      for (const s of shot.tunnels ?? []) setTimeout(() => d.tunnel?.(), s * 1000);
      for (const s of shot.baits ?? []) setTimeout(() => d.bait?.(), s * 1000);
      for (const s of shot.beltCrates ?? []) setTimeout(() => d.beltCrate?.(), s * 1000);
      for (const s of shot.rallies ?? []) setTimeout(() => d.rally?.(), s * 1000); // « Suis-moi ! » (iteration 20)
      for (const s of shot.shieldShots ?? []) setTimeout(() => d.shieldShot?.(), s * 1000); // the Rempart's shield (iteration 22)
      for (const s of shot.magnetShots ?? []) setTimeout(() => d.magnetShot?.(), s * 1000); // the Aimant (iteration 27)
      for (const s of shot.goalShots ?? []) setTimeout(() => d.goalShot?.(), s * 1000); // « Le ballon » (iteration 55): a Bleu lines up a shot at the goal
      for (const s of shot.fortShots ?? []) setTimeout(() => d.fortShot?.(), s * 1000); // « Le siège » (iteration 76): every enemy in sight of the fort fires at it
      if (shot.toughen) setTimeout(() => d.toughen?.(shot.toughen, shot.toughenKind), 100); // a boss with enough hit points to last the scene
      for (const s of shot.plows ?? []) setTimeout(() => d.plow?.(), s * 1000); // « Le Chasse-neige » (iteration 84): it revs, then charges
      for (const s of shot.hauls ?? []) setTimeout(() => d.haul?.(), s * 1000); // « Le Chalutier » (iteration 75): its horn, then a fan of nets
      for (const s of shot.sweeps ?? []) setTimeout(() => d.haul?.(true), s * 1000); // and a run past a hero, its trawl behind it
      for (const s of shot.bowls ?? []) setTimeout(() => d.bowl?.(), s * 1000);
      for (const s of shot.yoyos ?? []) setTimeout(() => d.yoyo?.(), s * 1000);
      for (const s of shot.topShots ?? []) setTimeout(() => d.topShot?.(), s * 1000); // « Les toupies » (iteration 87): a hero fires at a top, which heads for a foe
      for (const s of shot.topRams ?? []) setTimeout(() => d.topRam?.(), s * 1000); // and a top spins straight at the nearest foe
      for (const s of shot.spinFans ?? []) setTimeout(() => d.spinFan?.(), s * 1000); // « Le Grand Lanceur » (iteration 92): its giant top spins up, a fan of tops flies
      for (const s of shot.spinBacks ?? []) setTimeout(() => d.spinBack?.(), s * 1000); // and a hero shoots a top back at it
      for (const s of shot.umbrellas ?? []) setTimeout(() => d.umbrella?.(), s * 1000); // « Le Parapluie » (iteration 110): every hero gets the bonus (renewed)
      for (const s of shot.juggles ?? []) setTimeout(() => d.juggle?.(), s * 1000); // « La Jonglerie » (iteration 129): every hero opens the crate (renewed)
      for (const s of shot.juggleVolleys ?? []) setTimeout(() => d.juggleVolley?.(), s * 1000); // and every foe in sight fires a plain shell at the ball facing it
      for (const s of shot.brollyVolleys ?? []) setTimeout(() => d.brollyVolley?.(), s * 1000); // and every foe in sight fires a plain shell straight at an umbrella hero
      for (const s of shot.magnets ?? []) setTimeout(() => d.magnet?.(), s * 1000); // « L’Aimant de poche » (iteration 104): every hero gets the bonus (renewed)
      for (const s of shot.magnetVolleys ?? []) setTimeout(() => d.magnetVolley?.(), s * 1000); // and every foe in sight fires a plain shell straight at a magnet hero
      for (const s of shot.magnetCrates ?? []) setTimeout(() => d.magnetCrates?.(), s * 1000); // and crates drop near a magnet hero, which draws them in
      if (shot.newYear !== undefined) d.newYear?.(shot.newYear); // « Le Coucou » (iteration 124): fireworks over the table, whatever the date
      if (shot.festive !== undefined) d.festive?.(shot.festive); // « La veillée » (iteration 113): the table dressed for the holidays, whatever the date
      for (const s of shot.gifts ?? []) setTimeout(() => d.gifts?.(), s * 1000); // « Le Cadeau » (iteration 113): a gift drops in front of each hero
      for (const s of shot.giftGrabs ?? []) setTimeout(() => d.giftGrab?.(), s * 1000); // and the nearest hero drives over it: the paper tears
      for (const s of shot.balls ?? []) setTimeout(() => d.ball?.(), s * 1000); // « La Balle magique » (iteration 127): every hero fires a rubber ball whose hops land on a foe (else straight at the nearest)
      for (const s of shot.planes ?? []) setTimeout(() => d.plane?.(), s * 1000); // « L’Avion en papier » (iteration 121): every hero launches a paper plane at its nearest foe (one in sight first), which chases it
      for (const s of shot.bubbles ?? []) setTimeout(() => d.bubble?.(), s * 1000); // « Le Lance-bulles » (iteration 112): every hero with a foe in sight blows a soap bubble at it (one already floating first)
      for (const s of shot.sprays ?? []) setTimeout(() => d.spray?.(), s * 1000); // « Le Tromblon » (iteration 103): every hero with a foe close enough in sight sprays a fan of marbles at it
      for (const s of shot.obusShots ?? []) setTimeout(() => d.obus?.(), s * 1000); // « L’Obusier » (iteration 95): every hero lobs a cannonball onto its best target (a hidden one first)
      for (const s of shot.booms ?? []) setTimeout(() => d.boomerang?.(), s * 1000); // « Le Boomerang » (iteration 89): every hero throws a boomerang in a curve over its nearest foe (a hidden one first)
      for (const s of shot.iceBooms ?? []) setTimeout(() => d.iceBoom?.(), s * 1000); // « La glace qui craque » (iteration 101): a mine goes off on the ice, clear of the tanks
      for (const s of shot.iceAgain ?? []) setTimeout(() => d.iceBoom?.(true), s * 1000); // a second one at the same spot: the cracked slabs break
      for (const s of shot.iceTraps ?? []) setTimeout(() => d.iceTrap?.(), s * 1000); // the slab under an enemy cracks, groans and gives way
      for (const s of shot.shields ?? []) setTimeout(() => d.heroShields?.(), s * 1000); // every hero standing gets a shield bubble (a long scene under fire)
      for (const s of shot.rampShots ?? []) setTimeout(() => d.rampShot?.(), s * 1000); // « Les tremplins » (iteration 125): every hero with a ramp in a clear line fires over it (at a foe if it can)
      for (const s of shot.rampTraps ?? []) setTimeout(() => d.rampShot?.(true), s * 1000); // and every enemy with a ramp in a clear line
      for (const s of shot.kegShots ?? []) setTimeout(() => d.kegShot?.(), s * 1000); // « Les tonneaux » (iteration 118): every hero with a keg beside a foe in a clear line shoots it (else the keg nearest a foe is lit)
      for (const s of shot.kegTraps ?? []) setTimeout(() => d.kegShot?.(true), s * 1000); // and every enemy with a keg beside a hero in sight shoots it
      for (const s of shot.jesterBoxes ?? []) setTimeout(() => d.jesterBox?.(), s * 1000); // « Le Farceur » (iteration 108): every Farceur leaves a surprise box behind it
      for (const s of shot.boxTraps ?? []) setTimeout(() => d.boxTrap?.(), s * 1000); // and the hero nearest to a box drives into it: « Surprise ! »
      for (const s of shot.boxShots ?? []) setTimeout(() => d.boxShot?.(), s * 1000); // or every hero with a box in sight shoots it from afar
      for (const s of shot.chairStops ?? []) setTimeout(() => d.chairStop?.(), s * 1000); // « Les chaises musicales » (iteration 117): the music stops now
      for (const s of shot.chairKnocks ?? []) setTimeout(() => d.chairKnock?.(), s * 1000); // and a tank fires at a seated rival: off the cushion!
      for (const s of shot.hideFinds ?? []) setTimeout(() => d.hideFind?.(), s * 1000); // « Le cache-cache » (iteration 123): a seeker turns its lantern on the nearest hider in a clear line
      for (const s of shot.juggleShots ?? []) setTimeout(() => d.juggleShot?.(), s * 1000); // « Le Jongleur » (iteration 128): every Jongleur throws a ball (at a hero in a clear line if it can)
      for (const s of shot.juggleShoots ?? []) setTimeout(() => d.juggleShoot?.(), s * 1000); // and every hero with a Jongleur in a clear line fires straight at it
      for (const s of shot.gtShots ?? []) setTimeout(() => d.gtShoot?.(), s * 1000); // « La Grande Tortue » (iteration 131): every hero in a clear line fires at her (her dome sends it back)
      for (const s of shot.gtLays ?? []) setTimeout(() => d.gtLay?.(), s * 1000); // she stops, « Ponte ! », and lays her eggs
      for (const s of shot.gtEggPops ?? []) setTimeout(() => d.gtEggPop?.(), s * 1000); // her freshest egg bursts under her tail: she turns over
      for (const s of shot.gtHits ?? []) setTimeout(() => d.gtHit?.(), s * 1000); // a hero's shell in her back
      for (const s of shot.gtPops ?? []) setTimeout(() => d.gtHit?.(true), s * 1000); // and she falls
      for (const s of shot.turtleShoots ?? []) setTimeout(() => d.turtleShoot?.(), s * 1000); // « La Tortue » (iteration 130): every hero with a Tortue in a clear line fires straight at it
      for (const s of shot.turtleMines ?? []) setTimeout(() => d.turtleMine?.(), s * 1000); // and beside every Tortue hiding in its shell, a hero's mine goes off (it turns over)
      for (const s of shot.prismShots ?? []) setTimeout(() => d.prismShot?.(), s * 1000); // « Le Prisme » (iteration 126): every Prisme banks a shell off a wall, and it splits in three
      for (const s of shot.foldNows ?? []) setTimeout(() => d.foldNow?.(), s * 1000); // « Le Plieur » (iteration 122): every Plieur with a hero in reach folds a plane now
      for (const s of shot.photoPoses ?? []) setTimeout(() => d.photoPose?.(), s * 1000); // « Le Photographe » (iteration 120): every Photographe with a hero in a clear line poses now (the flash follows)
      for (const s of shot.photoShots ?? []) setTimeout(() => d.photoShot?.(), s * 1000); // and every hero with a posing Photographe in sight shoots it
      for (const s of shot.parrotShots ?? []) setTimeout(() => d.parrotShot?.(), s * 1000); // « Le Perroquet » (iteration 119): every hero within earshot of a Perroquet fires a shot whose echo hits an enemy
      for (const s of shot.parrotBacks ?? []) setTimeout(() => d.parrotShot?.(true), s * 1000); // or whose echo comes back at the hero itself (shielded)
      for (const s of shot.glazierPanes ?? []) setTimeout(() => d.glazierPane?.(), s * 1000); // « Le Vitrier » (iteration 116): every Vitrier plants a pane now if it finds a shot to set up, and fires at the glass
      for (const s of shot.glazierDowns ?? []) setTimeout(() => d.glazierDown?.(), s * 1000); // and a hero knocks out a Vitrier with panes standing: they all shatter
      for (const s of shot.blowerFills ?? []) setTimeout(() => d.blowerFill?.(), s * 1000); // « Le Souffleur » (iteration 114): every Souffleur with a hero in sight fills its bellows, the gust follows
      for (const s of shot.blowerShots ?? []) setTimeout(() => d.blowerShot?.(), s * 1000); // and every hero with a blowing Souffleur in a clear line fires down its horn: the shell turns round
      for (const s of shot.bugleCalls ?? []) setTimeout(() => d.bugleCall?.(), s * 1000); // « Le Clairon » (iteration 111): every Clairon with a hero in sight raises its bugle, the charge follows
      for (const s of shot.bugleShots ?? []) setTimeout(() => d.bugleShot?.(), s * 1000); // and every hero with a Clairon in a clear line shoots it: « Couac ! »
      for (const [s, h] of shot.ckHours ?? []) setTimeout(() => d.ckHour?.(h), s * 1000); // « Le Coucou » (iteration 124): its clock jumps to that hour (3, 6, 9: its bird sings a fan; 12: midnight, a ring)
      for (const s of shot.ckHits ?? []) setTimeout(() => d.ckHit?.(), s * 1000); // a hero's hit sets its clock back two hours
      for (const s of shot.ckPops ?? []) setTimeout(() => d.ckHit?.(true), s * 1000); // and it falls: « Bonne année ! », fireworks
      for (const s of shot.slRounds ?? []) setTimeout(() => d.slRound?.(), s * 1000); // « Le Traîneau » (iteration 115): its bells ring, then it dashes off on its round, dropping parcels
      for (const s of shot.slHits ?? []) setTimeout(() => d.slHit?.(), s * 1000); // a hero's hit costs it a third of its hit points: a real Cadeau tumbles out
      for (const s of shot.slPops ?? []) setTimeout(() => d.slHit?.(true), s * 1000); // and it falls: its sack bursts, its parcels fizzle out
      for (const s of shot.gbFans ?? []) setTimeout(() => d.gbFan?.(), s * 1000); // « Le Grand Bonhomme » (iteration 107): it raises its arms, then a fan of snowballs flies
      for (const s of shot.gbHits ?? []) setTimeout(() => d.gbHit?.(), s * 1000); // a hero's hit knocks its top ball off: it rolls across the table
      for (const s of shot.gbPops ?? []) setTimeout(() => d.gbHit?.(true), s * 1000); // and the last ball falls: it melts
      for (const s of shot.gpRings ?? []) setTimeout(() => d.gpRing?.(), s * 1000); // « La Grande Piñata » (iteration 102): it twirls on its rope, then a ring of sweets flies
      for (const s of shot.gpHits ?? []) setTimeout(() => d.gpHit?.(), s * 1000); // a hero's shell lands on it: sweets, and a crate every third hit
      for (const s of shot.gpPops ?? []) setTimeout(() => d.gpHit?.(true), s * 1000); // and it bursts: confetti, sweets, two crates
      for (const s of shot.pinatas ?? []) setTimeout(() => d.pinata?.(), s * 1000); // « La Piñata » (iteration 100): every Piñata is shaken as if hit, a spray of sweets bursts out
      for (const s of shot.pinataPops ?? []) setTimeout(() => d.pinata?.(true), s * 1000); // and the one nearest to the heroes bursts, its crate drops
      for (const s of shot.snowguys ?? []) setTimeout(() => d.snowguy?.(), s * 1000); // « Le Bonhomme » (iteration 105): every disguised Bonhomme bursts out of its snowman
      for (const s of shot.snowHides ?? []) setTimeout(() => d.snowguy?.(true), s * 1000); // and every Bonhomme out packs a new snowman round itself
      for (const s of shot.hogs ?? []) setTimeout(() => d.hog?.(), s * 1000); // « Le Hérisson » (iteration 99): every Hérisson rolls up and rolls at its nearest hero
      for (const s of shot.skates ?? []) setTimeout(() => d.skate?.(), s * 1000); // « La Patineuse » (iteration 97): every Patineuse starts a pirouette at her nearest hero
      for (const s of shot.scarabs ?? []) setTimeout(() => d.scarab?.(), s * 1000); // « Le Scarabée » (iteration 94): every Scarabée on the surface digs in at its nearest hero
      for (const s of shot.roos ?? []) setTimeout(() => d.roo?.(), s * 1000); // « Le Kangourou » (iteration 90): every Kangourou throws a boomerang in a curve, round a wall if it can
      for (const s of shot.launches ?? []) setTimeout(() => d.launch?.(), s * 1000); // « Le Lanceur » (iteration 88): every Lanceur pulls its cord, aimed at its nearest hero
      for (const s of shot.shears ?? []) setTimeout(() => d.shear?.(), s * 1000); // « Le Jardinier » (iteration 86): every Jardinier opens its shears on a hedge near its nearest hero
      for (const s of shot.gnaws ?? []) setTimeout(() => d.gnaw?.(), s * 1000); // « Le Castor » (iteration 83): every Castor against a cork block sinks its teeth in
      for (const s of shot.pocketYoyos ?? []) setTimeout(() => d.pocketYoyo?.(), s * 1000); // « Le yo-yo de poche » (iteration 81): every hero throws its yo-yo down the most crowded line
      for (const s of shot.yoyoHooks ?? []) setTimeout(() => d.yoyoHook?.(), s * 1000); // and a crate drops near a hero, who fetches it with its yo-yo // « Le Yo-yo » (iteration 80): every Yo-yo throws its yo-yo at its nearest hero
      for (const s of shot.cuts ?? []) setTimeout(() => d.balloonCut?.(), s * 1000); // « Les baudruches » (iteration 98): a rival loses a balloon, the others chase it
      for (const s of shot.traps ?? []) setTimeout(() => d.puzzleTrap?.(), s * 1000); // « Le puzzle » (iteration 91): the piece under a rival comes loose at once
      for (const s of shot.hedgeShots ?? []) setTimeout(() => d.hedgeShot?.(), s * 1000); // « Les haies » (iteration 85): a hero fires into a hedge, the one hiding an enemy first
      for (const s of shot.dominos ?? []) setTimeout(() => d.domino?.(), s * 1000); // « Les dominos » (iteration 79): a hero knocks a line over, the one pointing at an enemy first // « Le Quilleur » (iteration 77): every Quilleur rolls a ball at its nearest hero
      for (const s of shot.casts ?? []) setTimeout(() => d.cast?.(), s * 1000); // « Le Pêcheur » (iteration 74): every Pêcheur casts a net at its nearest hero
      for (const s of shot.tosses ?? []) setTimeout(() => d.toss?.(), s * 1000); // « L’Artificier » (iteration 71): every Artificier tosses a firecracker at its nearest hero
      for (const s of shot.scrapBaits ?? []) setTimeout(() => d.scrapBait?.(), s * 1000); // « Le Ferrailleur » (iteration 68): a hero « forgets » a mine on its way
      for (const s of shot.scrapShots ?? []) setTimeout(() => d.scrapShot?.(), s * 1000); // and a hero shoots it while the mine hangs from its magnet
      for (const s of shot.jackpots ?? []) setTimeout(() => d.jackpot?.(), s * 1000); // « Le flipper » (iteration 72): a rival fires at the golden bumper
      for (const s of shot.splashes ?? []) setTimeout(() => d.splash?.(), s * 1000); // « La peinture » (iteration 67): a rival's mine splashes a big puddle
      for (const s of shot.passes ?? []) setTimeout(() => d.pass?.(true), s * 1000); // « Le pétard » (iteration 61): the carrier hands it over to its nearest rival, « en bande ! »
      for (const s of shot.crowns ?? []) setTimeout(() => d.crown?.(), s * 1000); // « La couronne » (iteration 50): the crown onto the nearest rival's head
      for (const s of shot.trainMines ?? []) setTimeout(() => d.trainMine?.(), s * 1000); // « Le Tortillard » (iteration 49): a mine on the track ahead of the train
      for (const s of shot.reverses ?? []) setTimeout(() => d.reverse?.(), s * 1000); // and it stops whistling, then backs up
      for (const s of shot.falls ?? []) setTimeout(() => d.fall?.(), s * 1000); // « La relève » (iteration 66): a hero falls beside a teammate, who picks it up
      for (const s of shot.wrecks ?? []) setTimeout(() => d.wreck?.(), s * 1000); // « Le Mécano » (iteration 51): a friend of each Mécano blows up, it repairs it
      for (const s of shot.watches ?? []) setTimeout(() => d.watch?.(), s * 1000); // « Le Veilleur » (iteration 47): every beam swings onto a hero
      for (const s of shot.hops ?? []) setTimeout(() => d.hop?.(), s * 1000); // « La Sauterelle » (iteration 41): every Sauterelle leaps at once
      for (const s of shot.lobs ?? []) setTimeout(() => d.lob?.(), s * 1000); // « Le Mortier » (iteration 34): every Mortier fires at once
      for (const s of shot.frostMines ?? []) setTimeout(() => d.frostMine?.(), s * 1000); // a blast melts the Givré's frost (iteration 31)
      for (const s of shot.gusts ?? []) setTimeout(() => d.gustShot?.(), s * 1000); // shells across the wind (iteration 23)
      for (const s of shot.sows ?? []) setTimeout(() => d.sow?.(), s * 1000); // the Semeur sows (iteration 25)
      for (const s of shot.freezes ?? []) setTimeout(() => d.freeze?.(), s * 1000); // « Gel » (iteration 29)
      for (const s of shot.emotes ?? []) setTimeout(() => d.emote?.(), s * 1000); // « Les bulles » (iteration 30): each tank says a line
      for (const [s, n] of shot.lines ?? []) setTimeout(() => d.emote?.(n), s * 1000); // or the first one says that line
      for (const s of shot.trickShots ?? []) setTimeout(() => d.trickShot?.(), s * 1000);
      for (const s of shot.beamHeroes ?? []) setTimeout(() => d.beamHero?.(), s * 1000); // « Le phare » (iteration 73): the beams swing round onto the heroes
      for (const s of shot.beaconShots ?? []) setTimeout(() => d.beaconShot?.(), s * 1000); // and a hero fires into a tower, turning its lantern round
      for (const s of shot.rodStrikes ?? []) setTimeout(() => d.rodStrike?.(), s * 1000); // « Les paratonnerres » (iteration 70): a strike by the rod nearest to a hero
      for (const s of shot.rodTraps ?? []) setTimeout(() => d.rodTrap?.(), s * 1000); // and a mine at the foot of a rod, set off by the current under an enemy
      for (const s of shot.bumpShots ?? []) setTimeout(() => d.bumpShot?.(), s * 1000); // « Les champignons » (iteration 69): a shell off a bumper, onto an enemy if possible
      for (const s of shot.mirrorShots ?? []) setTimeout(() => d.mirrorShot?.(), s * 1000); // « Les miroirs » (iteration 57): a shell turned by a mirror onto an enemy
      for (const s of shot.quickLures ?? []) setTimeout(() => d.quickLure?.(), s * 1000); // « Les sables mouvants » (iteration 59): an enemy into a whirl, until it is swallowed
      for (const s of shot.quickMines ?? []) setTimeout(() => d.quickMine?.(), s * 1000); // and a hero's mine swallowed by one
      for (const s of shot.conjures ?? []) setTimeout(() => d.conjure?.(), s * 1000); // « L’Illusionniste » (iteration 58): every Illusionniste does its trick
      for (const s of shot.magusShots ?? []) setTimeout(() => d.magusShot?.(), s * 1000); // « Le Grand Illusionniste » (iteration 60): a hero shoots the real one, it swaps with a mirage
      for (const s of shot.decoyShots ?? []) setTimeout(() => d.decoyShot?.(), s * 1000); // and a hero shoots a mirage (« Pouf ! »)
      for (const s of shot.spooks ?? []) setTimeout(() => d.spook?.(), s * 1000); // « Le Spectre » (iteration 56): every Spectre fires through a wall at a hero
      for (const s of shot.ghostShots ?? []) setTimeout(() => d.ghostShot?.(), s * 1000); // « Passe-muraille » (iteration 52): a shell through a wall
      for (const s of shot.remoteTraps ?? []) setTimeout(() => d.remoteTrap?.(), s * 1000); // « Détonateur » (iteration 52): a remote mine on an enemy's way
      for (const s of shot.squalls ?? []) setTimeout(() => d.squall?.(), s * 1000); // « Le blizzard » (iteration 54): the next squall rises within two seconds
      for (const s of shot.flourShots ?? []) setTimeout(() => d.flourShot?.(), s * 1000); // « Le Meunier » (iteration 64): every Meunier throws a sack of flour
      for (const s of shot.sackShots ?? []) setTimeout(() => d.sackShot?.(), s * 1000); // « Le Grand Moulin » (iteration 65): a sack thrown at a hero, burst in the air by its shell
      for (const s of shot.millShots ?? []) setTimeout(() => d.millShot?.(), s * 1000); // « Les moulins » (iteration 63): a hero fires into the sails
      for (const s of shot.lampShots ?? []) setTimeout(() => d.lampShot?.(), s * 1000); // « Les réverbères » (iteration 62): a hero shoots a lamp's globe out
      for (const s of shot.snowShots ?? []) setTimeout(() => d.snowShot?.(), s * 1000); // « Les bonshommes de neige » (iteration 53): a shell into a snowman
      if (shot.friend) setTimeout(() => d.friendAim?.(shot.friend[1] * 1000), shot.friend[0] * 1000); // « Gare au tir ami » (iteration 53): the red reticle
      for (const [s, kinds] of shot.newcomers ?? []) setTimeout(() => d.newcomer?.(kinds), s * 1000); // « Nouveau au bestiaire ! » (iteration 38)
      for (const s of shot.sandTraps ?? []) setTimeout(() => d.sandTrap?.(), s * 1000); // « Les dunes » (iteration 36): a buried mine on an enemy's way
      for (const s of shot.bridgeTraps ?? []) setTimeout(() => d.bridgeTrap?.(8), s * 1000); // « Les ponts » (iteration 33): the next enemy on a bridge falls
      for (const s of shot.bridgeMines ?? []) setTimeout(() => d.bridgeMine?.(), s * 1000); // a mine beside the bridge nearest to an enemy // « Le ralenti » (iteration 32): a ricochet, then its replay
      for (const s of shot.replays ?? []) setTimeout(() => d.replay?.(), s * 1000);
      for (const s of shot.switchShots ?? []) setTimeout(() => d.switchShot?.(), s * 1000); // « Les interrupteurs » (iteration 40): a shell on a switch
      for (const s of shot.seedShots ?? []) setTimeout(() => d.seedShot?.(), s * 1000); // and a hero shoots a seed next to it
      d.caption(shot.caption, shot.sub);
      for (const k of shot.crates ?? []) d.crate?.(k);
      for (const k of shot.buffs ?? []) d.buff?.(k);
    }, shot);
    await sleep(shot.seconds * 1000);
  }
  await page.evaluate(() => window.__demo.caption(''));
  await page.evaluate(() => window.__demo.title());
  await sleep(3000);
  await cdp.send('Page.stopScreencast');
  if (last) { ff.stdin.write(last); written++; }
  ff.stdin.end();
  await ffDone;
  await ctx.close();
  if (written < FPS * 20) errors.push(`vidéo trop courte (${written} images)`);
  console.log(`OK : ${out} (${(written / FPS).toFixed(0)} s, ${(fs.statSync(out).size / 1e6).toFixed(1)} Mo)`);
} finally {
  await browser.close();
  server.stop();
}
if (errors.length) { console.error('Erreurs pendant le tournage :\n- ' + errors.join('\n- ')); process.exit(1); }
process.exit(0);
