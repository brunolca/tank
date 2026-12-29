// Test de fumée bout en bout : serveur local, deux navigateurs, une vraie partie coop en ligne, puis le mode démo.
import { launchBrowser, readMeta, sleep, startServer } from './lib.mjs';

const meta = readMeta();
const server = await startServer(Number(process.env.PORT) || 8790);
const browser = await launchBrowser();
const errors = [];
const fail = (msg) => { errors.push(msg); };

try {
  const v = await fetch(server.url + '/api/version').then((r) => r.json());
  if (v.iteration !== meta.iteration) fail(`/api/version renvoie ${v.iteration}, attendu ${meta.iteration}`);
  const daily = await fetch(server.url + '/api/daily').then((r) => r.json());
  if (!Array.isArray(daily.entries) || !daily.twist) fail(`/api/daily ne renvoie pas de classement : ${JSON.stringify(daily).slice(0, 200)}`);

  const rushBoard = await fetch(server.url + '/api/rush').then((r) => r.json());
  if (!Array.isArray(rushBoard.entries)) fail(`/api/rush ne renvoie pas de classement : ${JSON.stringify(rushBoard).slice(0, 200)}`);

  const page = async (name, url) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => fail(`${name} : ${e.message}`));
    p.on('console', (m) => { if (m.type() === 'error') fail(`${name} console : ${m.text()}`); });
    p.setDefaultTimeout(60000);
    await p.goto(url, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => window.__debug, null, { timeout: 60000 });
    return p;
  };
  const state = (p) => p.evaluate(() => window.__debug.state);

  const a = await page('A', server.url + '/');
  await sleep(1500);
  await a.click('#btn-create');
  await a.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  const b = await page('B', a.url());
  await sleep(1500);
  const lobbyCount = await a.locator('#lobby-players li:not(.empty)').count();
  if (lobbyCount !== 2) fail(`le salon devrait afficher 2 joueurs, il en affiche ${lobbyCount}`);
  await a.click('#btn-start');
  await sleep(4500); // intro
  await a.mouse.move(900, 400);
  await a.keyboard.down('KeyD');
  await b.keyboard.down('KeyS');
  for (let i = 0; i < 6; i++) { await a.mouse.down(); await a.mouse.up(); await sleep(300); }
  await a.keyboard.up('KeyD');
  await b.keyboard.up('KeyS');
  await sleep(1000);
  for (const [name, p] of [['A', a], ['B', b]]) {
    const s = await state(p);
    if (!s.online) fail(`${name} n'est pas en partie (écran ${s.screen}, phase ${s.phase})`);
    if (s.myTankId < 0) fail(`${name} n'a pas de tank`);
    if (s.snaps < 30) fail(`${name} reçoit trop peu d'états du serveur (${s.snaps})`);
    if (!['playing', 'failed', 'cleared'].includes(s.phase)) fail(`${name} : phase inattendue ${s.phase}`);
  }

  // « Le réticule » (iteration 44): the reticle exists, the enemies up top are counted with their tokens, the team strip is at the bottom
  if ((await a.locator('#reticle').count()) !== 1) fail('le réticule n’existe pas');
  if (!(await a.locator('#hud-enemies b').count())) fail('le compteur d’ennemis (avec ses jetons) n’apparaît pas en coop');
  if ((await a.locator('.hud-bottom #hud-emote').count()) !== 1) fail('le bouton des bulles n’est pas dans la barre du bas');

  // « Les bulles » (iteration 30): A says « Bravo ! » with the key 1, both players see the bubble
  const bubblesB = (await state(b)).bubbles ?? 0;
  if (!(await state(a)).emoteBtn) fail('le bouton « Bulles » n’apparaît pas en partie');
  const bubbled = async (p, n) => p.waitForFunction((n) => (window.__debug.state.bubbles ?? 0) > n, n, { timeout: 4000 }).then(() => true, () => false);
  await a.keyboard.press('Digit1');
  if (!(await bubbled(a, 0))) { await sleep(1300); await a.keyboard.press('Digit2'); } // a mission that restarts just then drops its events: once more
  if (!(await bubbled(a, 0))) fail('la touche 1 n’affiche pas de bulle au-dessus de son tank');
  if (!(await bubbled(b, bubblesB))) fail('l’autre joueur ne voit pas la bulle');

  // « La roue des bulles » (iteration 46): right button held, slide toward « Merci ! » (up and to the right), let go
  const wheelOnce = async () => {
    await sleep(1400); // the gap between two bubbles of one tank
    const before = (await state(a)).bubbles ?? 0;
    await a.mouse.move(640, 380);
    await a.mouse.down({ button: 'right' });
    const open = await a.waitForFunction(() => !document.getElementById('emote-wheel')?.hidden, null, { timeout: 2500 }).then(() => true, () => false);
    await a.mouse.move(640 + 80, 380 - 46, { steps: 4 });
    await a.mouse.up({ button: 'right' });
    const said = open && (await bubbled(a, before));
    if (!said) { const s = await state(a); wheelWhy = `roue ${open ? 'ouverte' : 'fermée'}, écran ${s.screen}, phase ${s.phase}, ralenti ${s.replaying}`; }
    return said;
  };
  let wheelWhy = '';
  if (!(await wheelOnce()) && !(await wheelOnce())) fail(`la roue des bulles (clic droit maintenu) ne s’ouvre pas ou n’envoie pas la bulle (${wheelWhy})`);

  // the skill tree of the campaign (iteration 19): both players have their progress, K opens and closes the card
  for (const [name, p] of [['A', a], ['B', b]]) {
    const s = await state(p);
    if (!s.galons || !Array.isArray(s.galons.r)) fail(`${name} : pas de progression de campagne (galons)`);
  }
  await a.keyboard.press('KeyK');
  await sleep(300);
  if (!(await a.locator('#skills:not([hidden])').count())) fail('la touche K n’ouvre pas l’arbre des galons');
  if ((await a.locator('#skills .node').count()) !== 9) fail('l’arbre des galons devrait avoir 9 compétences');
  await a.keyboard.press('KeyK');
  await sleep(300);
  if (await a.locator('#skills:not([hidden])').count()) fail('la touche K ne referme pas l’arbre des galons');

  // feedback: open with F, highlight a zone, send
  await a.keyboard.press('KeyF');
  await a.waitForSelector('#feedback:not([hidden])');
  const box = await a.locator('#fb-canvas').boundingBox();
  await a.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.3);
  await a.mouse.down();
  await a.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.6, { steps: 5 });
  await a.mouse.up();
  await a.fill('#fb-text', 'Test de fumée automatique : ce retour vérifie le formulaire.');
  const ctxText = await a.locator('#fb-context').textContent();
  if (!ctxText.includes('"regions"') || !ctxText.includes('"contents"')) fail('le contexte du feedback ne décrit pas la zone entourée');
  const [resp] = await Promise.all([a.waitForResponse((r) => r.url().endsWith('/api/feedback')), a.click('#fb-send')]);
  if (resp.status() !== 200) fail(`envoi du feedback : HTTP ${resp.status()} ${await resp.text()}`);
  try { await a.waitForSelector('#feedback', { state: 'hidden', timeout: 15000 }); }
  catch { fail('la fenêtre de feedback ne se ferme pas après envoi'); }
  // free the (software-rendered, on CI) GPU before the demo page
  await a.context().close();
  await b.context().close();

  // versus alone against AI rivals (iteration 17): add two, start, they must have their tanks
  const solo = await page('solo', server.url + '/');
  await sleep(1500);
  await solo.click('#btn-create');
  await solo.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await solo.click('#mode-select button[data-mode="versus"]');
  await solo.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await solo.click('#btn-rival');
  await sleep(500);
  await solo.click('#btn-rival');
  await sleep(1000);
  const seats = await solo.locator('#lobby-players li.rival').count();
  if (seats !== 2) fail(`le salon devrait afficher 2 rivaux, il en affiche ${seats}`);
  if (await solo.locator('#btn-start').isDisabled()) fail('impossible de lancer un versus seul contre des rivaux');
  await solo.click('#btn-start');
  await sleep(6500); // intro, then the rivals start fighting
  const vs = await state(solo);
  if (!vs.online || vs.myTankId < 0) fail(`versus contre les rivaux : pas en partie (écran ${vs.screen}, phase ${vs.phase})`);
  if (vs.tanks !== 3) fail(`versus contre les rivaux : ${vs.tanks} tank(s) au lieu de 3`);
  if (vs.moved < 0.3) fail(`les rivaux ne bougent pas (${vs.moved})`);
  await solo.context().close();

  // « Drapeaux » (iteration 24): alone against one rival, each on a team, with the two flags on the table
  const ctf = await page('drapeaux', server.url + '/');
  await sleep(1500);
  await ctf.click('#btn-create');
  await ctf.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await ctf.click('#mode-select button[data-mode="drapeau"]');
  await ctf.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await ctf.click('#btn-rival');
  await sleep(1000);
  if ((await ctf.locator('#lobby-players .team-tag').count()) !== 2) fail('le salon des drapeaux devrait montrer l’équipe des 2 tanks');
  await ctf.click('#btn-start');
  await sleep(6500);
  const cf = await state(ctf);
  if (!cf.online || cf.myTankId < 0) fail(`drapeaux : pas en partie (écran ${cf.screen}, phase ${cf.phase})`);
  if (cf.tanks !== 2) fail(`drapeaux : ${cf.tanks} tank(s) au lieu de 2`);
  if (!cf.ctf?.bases || cf.ctf.team !== 1 || cf.ctf.flags !== 2) fail(`drapeaux : bases, équipe ou drapeaux absents (${JSON.stringify(cf.ctf)})`);
  if (cf.ctf?.board !== 2) fail('drapeaux : le tableau des scores ne montre pas les deux équipes');
  if (cf.moved < 0.3) fail(`drapeaux : le rival ne bouge pas (${cf.moved})`);
  await ctf.context().close();

  // « La chasse aux caisses » (iteration 37): alone against two rivals, crates on the table, a scoreboard of 3 rows and a clock
  const hunt = await page('caisses', server.url + '/');
  await sleep(1500);
  await hunt.click('#btn-create');
  await hunt.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await hunt.click('#mode-select button[data-mode="caisses"]');
  await hunt.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await hunt.click('#btn-rival');
  await sleep(500);
  await hunt.click('#btn-rival');
  await sleep(1000);
  await hunt.click('#btn-start');
  await sleep(9000); // intro, then a few seconds of crates
  const hs = await state(hunt);
  if (!hs.online || hs.myTankId < 0) fail(`chasse aux caisses : pas en partie (écran ${hs.screen}, phase ${hs.phase})`);
  if (hs.tanks !== 3) fail(`chasse aux caisses : ${hs.tanks} tank(s) au lieu de 3`);
  if (!hs.hunt || Object.keys(hs.hunt.got).length !== 3) fail(`chasse aux caisses : compteur de caisses absent (${JSON.stringify(hs.hunt)})`);
  if (hs.hunt?.board !== 3) fail('chasse aux caisses : le tableau ne montre pas les 3 tanks');
  if (!/⏱/.test(await hunt.locator('#hud-enemies').innerText())) fail('chasse aux caisses : pas de chrono');
  if (hs.moved < 0.3) fail(`chasse aux caisses : les rivaux ne bougent pas (${hs.moved})`);
  await hunt.context().close();

  // « La couronne » (iteration 50): alone against two rivals, the crown on its cushion, a scoreboard of 3 reigns and a clock
  const king = await page('couronne', server.url + '/');
  await sleep(1500);
  await king.click('#btn-create');
  await king.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await king.click('#mode-select button[data-mode="couronne"]');
  await king.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await king.click('#btn-rival');
  await sleep(500);
  await king.click('#btn-rival');
  await sleep(1000);
  await king.click('#btn-start');
  await sleep(12000); // intro, then the rivals race for the crown
  let ks = await state(king);
  // a slow machine, or rivals busy fighting each other: give them up to ten more seconds before calling it a failure (iteration 55)
  for (let i = 0; i < 20 && ks.crown && ks.crown.state === 0 && !Object.values(ks.crown.held ?? {}).some((v) => v > 0); i++) { await sleep(500); ks = await state(king); }
  if (!ks.online || ks.myTankId < 0) fail(`couronne : pas en partie (écran ${ks.screen}, phase ${ks.phase})`);
  if (ks.tanks !== 3) fail(`couronne : ${ks.tanks} tank(s) au lieu de 3`);
  if (!ks.crown?.home || Object.keys(ks.crown.held ?? {}).length !== 3) fail(`couronne : couronne ou règnes absents (${JSON.stringify(ks.crown)})`);
  if (ks.crown?.board !== 3) fail('couronne : le tableau ne montre pas les 3 tanks');
  if (ks.crown && ks.crown.state === 0 && !Object.values(ks.crown.held).some((v) => v > 0)) fail('couronne : personne n’a pris la couronne en 18 secondes');
  if (!/⏱/.test(await king.locator('#hud-enemies').innerText())) fail('couronne : pas de chrono');
  if (ks.moved < 0.3) fail(`couronne : les rivaux ne bougent pas (${ks.moved})`);
  await king.context().close();

  // « Le pétard » (iteration 61): alone against two rivals, a firecracker lit on somebody's back, shells that only daze
  const pet = await page('pétard', server.url + '/');
  await sleep(1500);
  await pet.click('#btn-create');
  await pet.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await pet.click('#mode-select button[data-mode="petard"]');
  await pet.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await pet.click('#btn-rival');
  await sleep(500);
  await pet.click('#btn-rival');
  await sleep(1000);
  await pet.click('#btn-start');
  await sleep(9000); // intro, then the first firecracker is lit
  let ps = await state(pet);
  for (let i = 0; i < 16 && ps.petard && !ps.petard.holder && !ps.petard.bangs; i++) { await sleep(500); ps = await state(pet); }
  if (!ps.online || ps.myTankId < 0) fail(`pétard : pas en partie (écran ${ps.screen}, phase ${ps.phase})`);
  if (ps.tanks !== 3) fail(`pétard : ${ps.tanks} tank(s) au lieu de 3`);
  if (!ps.petard?.on) fail(`pétard : le mode n’est pas affiché (${JSON.stringify(ps.petard)})`);
  if (ps.petard && !ps.petard.holder && ps.phase === 'playing') fail('pétard : aucun pétard allumé après l’intro');
  if (ps.petard?.board !== 3) fail('pétard : le tableau ne montre pas les 3 tanks');
  if (ps.moved < 0.3) fail(`pétard : les rivaux ne bougent pas (${ps.moved})`);
  await pet.context().close();

  // « La peinture » (iteration 67): alone against two rivals, the floor takes their colours, the clock runs
  const daub = await page('peinture', server.url + '/');
  await sleep(1500);
  await daub.click('#btn-create');
  await daub.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await daub.click('#mode-select button[data-mode="peinture"]');
  await daub.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await daub.click('#btn-rival');
  await sleep(500);
  await daub.click('#btn-rival');
  await sleep(1000);
  await daub.click('#btn-start');
  await sleep(10000); // intro, then a few seconds of painting
  let ds = await state(daub);
  for (let i = 0; i < 16 && ds.paint && ds.paint.colours < 2; i++) { await sleep(500); ds = await state(daub); }
  if (!ds.online || ds.myTankId < 0) fail(`peinture : pas en partie (écran ${ds.screen}, phase ${ds.phase})`);
  if (ds.tanks !== 3) fail(`peinture : ${ds.tanks} tank(s) au lieu de 3`);
  if (!ds.paint?.on) fail(`peinture : le mode n’est pas affiché (${JSON.stringify(ds.paint)})`);
  if (ds.paint && ds.paint.colours < 2) fail(`peinture : le sol ne prend pas les couleurs des rivaux (${JSON.stringify(ds.paint)})`);
  if (ds.paint?.board !== 3) fail('peinture : le tableau ne montre pas les 3 tanks');
  if (!/\d:\d\d/.test(ds.paint?.hud ?? '')) fail(`peinture : pas de chrono (${ds.paint?.hud})`);
  if (ds.moved < 0.3) fail(`peinture : les rivaux ne bougent pas (${ds.moved})`);
  await daub.context().close();

  // « Le flipper » (iteration 72): alone against two rivals, the counters turn, the golden bumper glows, the clock runs
  const pin = await page('flipper', server.url + '/');
  await sleep(1500);
  await pin.click('#btn-create');
  await pin.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await pin.click('#mode-select button[data-mode="flipper"]');
  await pin.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await pin.click('#btn-rival');
  await sleep(500);
  await pin.click('#btn-rival');
  await sleep(1000);
  await pin.click('#btn-start');
  await sleep(10000); // intro, then a few seconds of pinball
  let fl = await state(pin);
  for (let i = 0; i < 20 && fl.flip && fl.flip.total <= 0; i++) { await sleep(500); fl = await state(pin); }
  if (!fl.online || fl.myTankId < 0) fail(`flipper : pas en partie (écran ${fl.screen}, phase ${fl.phase})`);
  if (fl.tanks !== 3) fail(`flipper : ${fl.tanks} tank(s) au lieu de 3`);
  if (!fl.flip?.on) fail(`flipper : le mode n’est pas affiché (${JSON.stringify(fl.flip)})`);
  if ((fl.flip?.gold ?? -1) < 0) fail(`flipper : pas de champignon d’or (${JSON.stringify(fl.flip)})`);
  if ((fl.flip?.total ?? 0) <= 0) fail(`flipper : personne ne marque (${JSON.stringify(fl.flip)})`);
  if (fl.flip?.board !== 3) fail('flipper : le tableau ne montre pas les 3 tanks');
  if (!/\d:\d\d/.test(fl.flip?.hud ?? '')) fail(`flipper : pas de chrono (${fl.flip?.hud})`);
  if (fl.moved < 0.3) fail(`flipper : les rivaux ne bougent pas (${fl.moved})`);
  await pin.context().close();

  // « Le rallye » (iteration 82): alone against two rivals, four arches on the table, the racers pass checkpoints, a lap
  // and the clock show in the HUD
  const rac = await page('rallye', server.url + '/');
  await sleep(1500);
  await rac.click('#btn-create');
  await rac.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await rac.click('#mode-select button[data-mode="rallye"]');
  await rac.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  if (!/arche/.test(await rac.locator('#mode-desc').innerText())) fail('rallye : le salon ne décrit pas la course');
  await rac.click('#btn-rival');
  await sleep(500);
  await rac.click('#btn-rival');
  await sleep(1000);
  await rac.click('#btn-start');
  await sleep(12000); // intro, then the rivals race to their first arches
  let rs = await state(rac);
  const passed = (st) => Object.values(st.race?.done ?? {}).reduce((a, b) => a + b, 0);
  for (let i = 0; i < 24 && passed(rs) <= 0; i++) { await sleep(500); rs = await state(rac); }
  if (!rs.online || rs.myTankId < 0) fail(`rallye : pas en partie (écran ${rs.screen}, phase ${rs.phase})`);
  if (rs.tanks !== 3) fail(`rallye : ${rs.tanks} tank(s) au lieu de 3`);
  if (rs.race?.gates !== 4) fail(`rallye : ${rs.race?.gates} arche(s) au lieu de 4`);
  if (Object.keys(rs.race?.done ?? {}).length !== 3) fail(`rallye : la course ne suit pas les 3 tanks (${JSON.stringify(rs.race)})`);
  if (passed(rs) <= 0) fail(`rallye : personne ne passe une arche en 24 secondes (${JSON.stringify(rs.race)})`);
  if (rs.race?.board !== 3) fail('rallye : le tableau ne montre pas les 3 tanks');
  if (!/Tour \d\/\d/.test(rs.race?.hud ?? '') || !/\d:\d\d/.test(rs.race?.hud ?? '')) fail(`rallye : pas de tour ni de chrono (${rs.race?.hud})`);
  if (rs.moved < 0.3) fail(`rallye : les rivaux ne bougent pas (${rs.moved})`);
  await rac.context().close();

  // « Le puzzle » (iteration 91): alone against two rivals on a jigsaw table, the pieces come loose and fall (pits in the
  // tiles), the HUD counts the pieces left
  const pz = await page('puzzle', server.url + '/');
  await sleep(1500);
  await pz.click('#btn-create');
  await pz.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await pz.click('#mode-select button[data-mode="puzzle"]');
  await pz.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  if (!/puzzle/.test(await pz.locator('#mode-desc').innerText())) fail('puzzle : le salon ne décrit pas le mode');
  await pz.click('#btn-rival');
  await sleep(500);
  await pz.click('#btn-rival');
  await sleep(1000);
  await pz.click('#btn-start');
  await sleep(4000);
  let pzs = await state(pz);
  const holes0 = pzs.puzzle?.holes ?? 0, left0 = pzs.puzzle?.left ?? 0;
  for (let i = 0; i < 40 && (pzs.puzzle?.left ?? 0) >= left0 && pzs.phase === 'playing'; i++) { await sleep(500); pzs = await state(pz); }
  if (!pzs.online) fail(`puzzle : pas en partie (écran ${pzs.screen}, phase ${pzs.phase})`);
  if (!pzs.puzzle?.on) fail('puzzle : le mode n’est pas reconnu par le client');
  if (left0 < 60) fail(`puzzle : ${left0} pièces au départ`);
  if (pzs.phase === 'playing' && !((pzs.puzzle?.left ?? 0) < left0 && (pzs.puzzle?.holes ?? 0) > holes0)) fail(`puzzle : aucune pièce ne tombe en 20 secondes (${JSON.stringify(pzs.puzzle)}, ${holes0} trous au départ)`);
  if (!/pièce/.test(pzs.puzzle?.hud ?? '')) fail(`puzzle : le HUD ne compte pas les pièces (${pzs.puzzle?.hud})`);
  await pz.context().close();

  // « Les baudruches » (iteration 98): alone against two rivals, every tank carries three balloons (in the snapshots,
  // drawn over the tanks), the HUD counts mine
  const bd = await page('baudruche', server.url + '/');
  await sleep(1500);
  await bd.click('#btn-create');
  await bd.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await bd.click('#mode-select button[data-mode="baudruche"]');
  await bd.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  if (!/ballons/.test(await bd.locator('#mode-desc').innerText())) fail('baudruches : le salon ne décrit pas le mode');
  await bd.click('#btn-rival');
  await sleep(500);
  await bd.click('#btn-rival');
  await sleep(1000);
  await bd.click('#btn-start');
  await sleep(4500);
  let bds = await state(bd);
  for (let i = 0; i < 10 && bds.phase !== 'playing'; i++) { await sleep(500); bds = await state(bd); }
  if (!bds.online || bds.myTankId < 0) fail(`baudruches : pas en partie (écran ${bds.screen}, phase ${bds.phase})`);
  if (!bds.balloons?.on) fail('baudruches : le mode n’est pas reconnu par le client');
  if (!(bds.balloons?.held?.[0] >= 1)) fail(`baudruches : mon tank n’a pas de ballon (${JSON.stringify(bds.balloons)})`);
  if (!(bds.balloons?.drawn >= 3)) fail(`baudruches : les ballons ne sont pas dessinés (${JSON.stringify(bds.balloons)})`);
  if (!/ballon/.test(bds.balloons?.hud ?? '') || !/en lice/.test(bds.balloons?.hud ?? '')) fail(`baudruches : le HUD ne compte pas les ballons (${bds.balloons?.hud})`);
  await bd.context().close();

  // « Le billard » (iteration 106): alone against two rivals on a baize table, ten balls in the snapshots, the rivals pot
  // some of them, the scoreboard and the clock show
  const bl = await page('billard', server.url + '/');
  await sleep(1500);
  await bl.click('#btn-create');
  await bl.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await bl.click('#mode-select button[data-mode="billard"]');
  await bl.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  if (!/billes/.test(await bl.locator('#mode-desc').innerText())) fail('billard : le salon ne décrit pas le mode');
  await bl.click('#btn-rival');
  await sleep(500);
  await bl.click('#btn-rival');
  await sleep(1000);
  await bl.click('#btn-start');
  await sleep(4500);
  let bls = await state(bl);
  for (let i = 0; i < 10 && bls.phase !== 'playing'; i++) { await sleep(500); bls = await state(bl); }
  if (!bls.online || bls.myTankId < 0) fail(`billard : pas en partie (écran ${bls.screen}, phase ${bls.phase})`);
  if (!bls.billard?.on) fail('billard : le mode n’est pas reconnu par le client');
  if (bls.billard?.balls !== 10) fail(`billard : ${bls.billard?.balls} bille(s) sur la table au départ`);
  if (bls.billard?.board !== 3) fail('billard : le tableau ne montre pas les 3 tanks');
  if (!/\d:\d\d/.test(bls.billard?.hud ?? '')) fail(`billard : pas de chrono (${bls.billard?.hud})`);
  for (let i = 0; i < 80 && (bls.billard?.balls ?? 10) >= 10 && bls.phase === 'playing'; i++) { await sleep(500); bls = await state(bl); }
  if (bls.phase === 'playing' && (bls.billard?.balls ?? 10) >= 10) fail(`billard : aucune bille empochée en 40 secondes (${JSON.stringify(bls.billard)})`);
  await bl.context().close();

  // « Le curling » (iteration 109): alone against two rivals on a frozen pond, three stones each in the snapshots and on
  // the ice, the house counts (somebody scores), the scoreboard and the clock show
  const cu = await page('curling', server.url + '/');
  await sleep(1500);
  await cu.click('#btn-create');
  await cu.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await cu.click('#mode-select button[data-mode="curling"]');
  await cu.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  if (!/maison/.test(await cu.locator('#mode-desc').innerText())) fail('curling : le salon ne décrit pas le mode');
  await cu.click('#btn-rival');
  await sleep(500);
  await cu.click('#btn-rival');
  await sleep(1000);
  await cu.click('#btn-start');
  await sleep(4500);
  let cus = await state(cu);
  for (let i = 0; i < 10 && cus.phase !== 'playing'; i++) { await sleep(500); cus = await state(cu); }
  if (!cus.online || cus.myTankId < 0) fail(`curling : pas en partie (écran ${cus.screen}, phase ${cus.phase})`);
  if (!cus.curling?.on) fail('curling : le mode n’est pas reconnu par le client');
  if (cus.curling?.stones !== 9) fail(`curling : ${cus.curling?.stones} pierre(s) sur la glace au départ`);
  if (!(cus.curling?.drawn >= 9)) fail(`curling : les pierres ne sont pas dessinées (${cus.curling?.drawn})`);
  if (cus.curling?.board !== 3) fail('curling : le tableau ne montre pas les 3 tanks');
  if (!/\d:\d\d/.test(cus.curling?.hud ?? '')) fail(`curling : pas de chrono (${cus.curling?.hud})`);
  const curlSum = (s) => Object.values(s.curling?.pts ?? {}).reduce((a, b) => a + b, 0);
  for (let i = 0; i < 90 && !curlSum(cus) && cus.phase === 'playing'; i++) { await sleep(500); cus = await state(cu); }
  if (!curlSum(cus) && cus.phase === 'playing') fail(`curling : personne ne marque dans la maison en 45 secondes (${JSON.stringify(cus.curling)})`);
  await cu.context().close();

  // « Les chaises musicales » (iteration 117): alone against two rivals; the music stops, two stools pop up (in the
  // snapshots and on the table), somebody sits down, and somebody is out at the end of the stop
  const mc = await page('chaises', server.url + '/');
  await sleep(1500);
  await mc.click('#btn-create');
  await mc.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await mc.click('#mode-select button[data-mode="chaises"]');
  await mc.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  if (!/chaise/.test(await mc.locator('#mode-desc').innerText())) fail('chaises : le salon ne décrit pas le mode');
  await mc.click('#btn-rival');
  await sleep(500);
  await mc.click('#btn-rival');
  await sleep(1000);
  await mc.click('#btn-start');
  await sleep(4500);
  let mcs = await state(mc);
  for (let i = 0; i < 30 && mcs.chairs?.phase !== 1; i++) { await sleep(400); mcs = await state(mc); }
  if (!mcs.online || mcs.myTankId < 0) fail(`chaises : pas en partie (écran ${mcs.screen}, phase ${mcs.phase})`);
  if (!mcs.chairs?.on) fail('chaises : le mode n’est pas reconnu par le client');
  if (mcs.chairs?.phase !== 1) fail(`chaises : la musique ne s’arrête jamais (${JSON.stringify(mcs.chairs)})`);
  else {
    if (mcs.chairs.stools !== 2) fail(`chaises : ${mcs.chairs.stools} chaise(s) pour 3 tanks`);
    await sleep(600);
    mcs = await state(mc);
    if (mcs.chairs?.phase === 1 && !(mcs.chairs.drawn >= 2)) fail(`chaises : les chaises ne sont pas dessinées (${mcs.chairs.drawn})`);
    if (!/Stop|Assis/.test(mcs.chairs?.hud ?? '')) fail(`chaises : le HUD n’annonce pas l’arrêt (${mcs.chairs?.hud})`);
  }
  if (mcs.chairs?.board !== 3) fail('chaises : le tableau ne montre pas les 3 tanks');
  for (let i = 0; i < 40 && (mcs.chairs?.alive ?? 3) >= 3 && mcs.phase === 'playing'; i++) { await sleep(400); mcs = await state(mc); }
  if ((mcs.chairs?.alive ?? 3) >= 3 && mcs.phase === 'playing') fail(`chaises : personne n’est éliminé après l’arrêt (${JSON.stringify(mcs.chairs)})`);
  await mc.context().close();

  // « Le cache-cache » (iteration 123): alone against two rivals; I count first (the hiders vanish from my screen), then
  // my lantern lights up and the hunt is on
  const kk = await page('cachecache', server.url + '/');
  await sleep(1500);
  await kk.click('#btn-create');
  await kk.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await kk.click('#mode-select button[data-mode="cachecache"]');
  await kk.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  if (!/cache-cache/i.test(await kk.locator('#mode-desc').innerText())) fail('cache-cache : le salon ne décrit pas le mode');
  await kk.click('#btn-rival');
  await sleep(500);
  await kk.click('#btn-rival');
  await sleep(1000);
  await kk.click('#btn-start');
  await sleep(2500);
  // (the home-screen background may be a game of hide and seek too: only the online game counts)
  const live = (s) => s.online && s.screen === 'game' && s.myTankId >= 0;
  let kks = await state(kk);
  for (let i = 0; i < 80 && !(live(kks) && kks.hide?.phase === 0); i++) { await sleep(250); kks = await state(kk); }
  if (!kks.online || kks.myTankId < 0) fail(`cache-cache : pas en partie (écran ${kks.screen}, phase ${kks.phase})`);
  if (!kks.hide?.on) fail('cache-cache : le mode n’est pas reconnu par le client');
  if (kks.hide?.phase === 0) {
    if (kks.hide.first !== kks.myTankId) fail(`cache-cache : je ne compte pas à la première manche (${JSON.stringify(kks.hide)})`);
    await sleep(500);
    kks = await state(kk);
    if (kks.hide?.phase === 0 && kks.hide.drawn !== 1) fail(`cache-cache : les cachés se voient pendant que je compte (${kks.hide.drawn} tanks dessinés)`);
    if (kks.hide?.phase === 0 && !/compte/.test(kks.hide.hud)) fail(`cache-cache : le HUD n’annonce pas le compte (${kks.hide.hud})`);
  }
  for (let i = 0; i < 60 && !(live(kks) && kks.hide?.phase === 1); i++) { await sleep(300); kks = await state(kk); }
  if (kks.hide?.phase !== 1) fail(`cache-cache : la chasse ne commence jamais (${JSON.stringify(kks.hide)})`);
  else {
    await sleep(600);
    kks = await state(kk);
    if (!(kks.hide.lanterns >= 1)) fail(`cache-cache : pas de lanterne sur le chercheur (${kks.hide.lanterns})`);
    if (!/Cherche/.test(kks.hide.hud)) fail(`cache-cache : le HUD n’annonce pas la chasse (${kks.hide.hud})`);
  }
  if (kks.hide?.board !== 3) fail('cache-cache : le tableau ne montre pas les 3 tanks');
  await kk.context().close();

  // « Le ballon » (iteration 55): alone with three rivals, Bleus against Rouges, the ball leaves the kick-off spot
  const foot = await page('ballon', server.url + '/');
  await sleep(1500);
  await foot.click('#btn-create');
  await foot.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await foot.click('#mode-select button[data-mode="ballon"]');
  await foot.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  for (let i = 0; i < 3; i++) { await foot.click('#btn-rival'); await sleep(500); }
  if ((await foot.locator('#lobby-players .team-tag').count()) !== 4) fail('ballon : le salon ne répartit pas les 4 tanks en deux équipes');
  await foot.click('#btn-start');
  await sleep(12000); // intro, then the rivals go for the ball
  const fs2 = await state(foot);
  if (!fs2.online || fs2.myTankId < 0) fail(`ballon : pas en partie (écran ${fs2.screen}, phase ${fs2.phase})`);
  if (fs2.tanks !== 4) fail(`ballon : ${fs2.tanks} tank(s) au lieu de 4`);
  if (!fs2.ball?.on || fs2.ball.team !== 1) fail(`ballon : pas de ballon ou mauvaise équipe (${JSON.stringify(fs2.ball)})`);
  if (fs2.ball?.board !== 2) fail('ballon : le tableau ne montre pas les deux équipes');
  const [bx, by] = fs2.ball?.pos ?? [11, 8.5];
  if (Math.hypot(bx - 11, by - 8.5) < 0.2 && !(fs2.ball?.teams ?? []).some((n) => n > 0) && fs2.phase === 'playing') fail('ballon : personne n’a touché le ballon en 8 secondes');
  if (!/⏱/.test(await foot.locator('#hud-enemies').innerText())) fail('ballon : pas de chrono');
  await foot.context().close();

  // coop campaign alone with an AI teammate (iteration 20): add one, start, call it with T
  const mate = await page('coéquipier', server.url + '/');
  await sleep(1500);
  await mate.click('#btn-create');
  await mate.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await mate.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await mate.click('#btn-rival');
  await sleep(1000);
  if ((await mate.locator('#lobby-players li.rival').count()) !== 1) fail('le salon coop devrait afficher 1 coéquipier');
  await mate.click('#btn-start');
  await sleep(4500); // intro
  await mate.keyboard.press('KeyT');
  await sleep(1500);
  const co = await state(mate);
  if (!co.online || co.myTankId < 0) fail(`coop avec un coéquipier : pas en partie (écran ${co.screen}, phase ${co.phase})`);
  if (co.tanks < 3) fail(`coop avec un coéquipier : ${co.tanks} tank(s) seulement`);
  if (!co.rallyBtn) fail('le bouton « Suis-moi » n’apparaît pas en coop avec un coéquipier');
  if (co.phase === 'playing' && !co.rallies) fail('la touche T n’a pas appelé le coéquipier (« Suis-moi ! »)');
  await mate.context().close();

  // « Le siège » with « Les renforts » (iteration 78): alone with an AI teammate, the fort, its four building sites, the pile of planks
  const fort = await page('siège', server.url + '/');
  await sleep(1500);
  await fort.click('#btn-create');
  await fort.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  await sleep(1000);
  await fort.click('#mode-select button[data-mode="siege"]');
  await fort.waitForSelector('#rival-select:not([hidden])', { timeout: 10000 });
  await fort.click('#btn-rival');
  await sleep(800);
  await fort.click('#btn-start');
  await sleep(6000); // the drums, then the first wave
  let sg = await state(fort);
  for (let i = 0; i < 16 && (!sg.siege?.fort || sg.siege.sites !== 4); i++) { await sleep(500); sg = await state(fort); } // a slow machine: the level may land late (iteration 109)
  if (!sg.online || sg.myTankId < 0) fail(`siège : pas en partie (écran ${sg.screen}, phase ${sg.phase})`);
  if (!sg.siege?.fort || sg.siege.sites !== 4) fail(`siège : pas de fort ou pas quatre chantiers (${JSON.stringify(sg.siege)})`);
  if (sg.phase === 'playing' && (sg.siege?.pile ?? -1) < 0) fail('siège : la pile de planches n’arrive pas avec les instantanés');
  if (sg.phase === 'playing' && !/planches/.test(sg.siege?.bar ?? '')) fail(`siège : la barre du fort ne compte pas les planches (${sg.siege?.bar})`);
  await fort.context().close();

  // « La ronde des boss » (iteration 28): from the home card, the first boss of the week, its health bar and the clock
  const rush = await page('ronde', server.url + '/');
  await sleep(1500);
  if (!(await rush.locator('#rush-order li .rush-chip').count())) fail('la carte de la ronde des boss ne montre pas l’ordre de la semaine');
  await rush.click('#btn-rush');
  await rush.waitForURL(/\/r\/[A-Z0-9]+/, { timeout: 20000 });
  // the mode switch is a server round trip: give the slow CI runner time
  const rushOn = await rush.locator('#mode-select button[data-mode="rush"].on').waitFor({ timeout: 15000 }).then(() => true, () => false);
  if (!rushOn) fail('« Lancer la ronde » ne passe pas la salle en mode ronde des boss');
  await rush.click('#btn-start');
  await sleep(5000); // intro
  const ru = await state(rush);
  if (!ru.online || ru.myTankId < 0) fail(`ronde des boss : pas en partie (écran ${ru.screen}, phase ${ru.phase})`);
  if (!ru.rush || ru.rush.stage !== 1 || ru.rush.bosses?.length !== 1) fail(`ronde des boss : état absent (${JSON.stringify(ru.rush)})`);
  else {
    if (!ru.rush.clock) fail('ronde des boss : le chrono n’est pas affiché');
    if (!ru.rush.bar && ru.phase === 'playing') fail('ronde des boss : pas de barre de vie du boss');
  }
  await rush.context().close();

  const d = await page('démo', server.url + '/?demo=1&mission=3');
  await sleep(1500);
  const t0 = (await d.evaluate(() => window.__demo.state)).tick;
  await sleep(1500);
  const t1 = (await d.evaluate(() => window.__demo.state)).tick;
  if (!(t1 > t0)) fail('le mode démo ne tourne pas');
} catch (e) {
  fail(e.stack || String(e));
} finally {
  await browser.close();
  server.stop();
}

if (errors.length) { console.error('Test de fumée en échec :\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('OK : test de fumée (partie en ligne à 2, arbre des galons, feedback, versus contre les rivaux, drapeaux, chasse aux caisses, couronne, pétard, peinture, flipper, rallye, puzzle, baudruches, billard, curling, chaises musicales, cache-cache, ballon, coop avec un coéquipier, siège et renforts, ronde des boss, mode démo).');
process.exit(0);
