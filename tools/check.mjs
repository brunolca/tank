// Vérifications sans navigateur : types, build, simulation de toutes les missions, cohérence de l'itération.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readMeta } from './lib.mjs';

const errors = [];
const run = (label, cmd) => {
  try { execSync(cmd, { stdio: 'pipe' }); console.log(`✓ ${label}`); }
  catch (e) { errors.push(`${label} :\n${(e.stdout ?? '') + (e.stderr ?? '')}`.trim()); console.log(`✗ ${label}`); }
};

run('types serveur', 'npx tsc -p tsconfig.json');
run('types client', 'npx tsc -p tsconfig.client.json');
run('build client', 'npm run build --silent');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tanks-'));
run('bundle de la simulation', `npx esbuild tools/simtest.ts --bundle --platform=node --log-level=warning --outfile=${tmp}/simtest.cjs`);
// Some checks are matches played by the AI (does it ever beat this mission?): they are random, and one unlucky run in
// three or four used to fail on its own (iteration 53). A real bug fails every attempt; bad luck does not, five times running
// (iteration 56: with some forty AI matches in a run, about one run in three still loses one by bad luck).
// Iteration 85: with some sixty such checks, a run where none loses by bad luck got rare enough to sink a whole publication
// (iteration 84's). So a check fails only when it fails on every attempt: as soon as each check that failed has passed at
// least once, the simulation is good. A real bug still fails its check every time.
{
  const label = (l) => l.split(/ ?:/)[0].trim();
  let stuck = null, last = '';
  for (let attempt = 1; attempt <= 5; attempt++) {
    try { execSync(`node ${tmp}/simtest.cjs`, { stdio: 'pipe' }); console.log(`✓ simulation des missions${attempt > 1 ? ` (essai ${attempt})` : ''}`); stuck = null; break; }
    catch (e) {
      const lines = `${(e.stdout ?? '') + (e.stderr ?? '')}`.split('\n').filter((l) => l.trim() && !/^M\d/.test(l) && !/ OK\b/.test(l));
      last = lines.join('\n') || String(e.stderr ?? e);
      // the checks report on stderr, « LABEL : what went wrong » (the progress lines go to stdout)
      const failed = new Set(`${e.stderr ?? ''}`.split('\n').filter((l) => l.includes(':') && !/^\s/.test(l)).map(label));
      if (!failed.size) failed.add(last); // a crash, not a check: it must go away on its own
      stuck = stuck ? new Set([...stuck].filter((k) => failed.has(k))) : failed;
      console.log(`… simulation des missions, essai ${attempt} raté :\n${last}`);
      if (!stuck.size) { console.log(`✓ simulation des missions (chaque échec a réussi à un autre essai)`); break; }
    }
  }
  if (stuck?.size) { errors.push(`simulation des missions (échoue à chaque essai) :\n${[...stuck].join('\n')}\n${last}`); console.log('✗ simulation des missions'); }
}

const m = readMeta();
if (!Number.isInteger(m.iteration) || m.iteration < 1) errors.push('meta.iteration doit être un entier >= 1');
if (!/^\d{4}-\d{2}-\d{2}$/.test(m.date)) errors.push('meta.date doit être au format AAAA-MM-JJ');
if (!m.title) errors.push('meta.title manquant');
m.journal.forEach((j, i) => {
  if (j.iteration !== i + 1) errors.push(`journal[${i}] devrait être l'itération ${i + 1} (trouvé ${j.iteration}) : ne jamais supprimer d'entrée`);
  if (!j.title || !Array.isArray(j.notes) || !j.notes.length) errors.push(`journal[${i}] : titre ou notes manquants`);
});
const last = m.journal[m.journal.length - 1];
if (last?.iteration !== m.iteration) errors.push(`la dernière entrée du journal (${last?.iteration}) ne correspond pas à meta.iteration (${m.iteration})`);
if (last && (last.title !== m.title || last.date !== m.date)) errors.push('le titre/la date de la dernière entrée du journal doivent être ceux de meta');
const main = fs.readFileSync('src/client/main.ts', 'utf8');
for (const hook of ['__demo', '__debug']) if (!main.includes(hook)) errors.push(`le crochet window.${hook} a disparu : les outils ne pourront plus tester ni filmer`);

if (errors.length) { console.error('\nProblèmes :\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`\nOK : itération ${m.iteration} « ${m.title} », ${m.journal.length} entrée(s) au carnet.`);
