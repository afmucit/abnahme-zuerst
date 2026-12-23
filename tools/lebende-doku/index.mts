// Erzeugt die lebende Dokumentation in site/ und ist zugleich das Qualitätstor für die Rückverfolgung.
import { execFileSync } from 'node:child_process';
import {
  appendFileSync,
  cpSync,
  globSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { leseAnforderungen, leseMutanten, lesePlaywright, leseVitest } from './einlesen.mts';
import { baueMatrix } from './matrix.mts';
import * as seiten from './seiten.mts';

const lies = (datei: string) => readFileSync(datei, 'utf8');
const ausgabe = (befehl: string, ...argumente: string[]) =>
  execFileSync(befehl, argumente, { encoding: 'utf8' });

const anforderungen = leseAnforderungen('anforderungen');
const tests = [
  ...leseVitest('berichte/vitest.json'),
  ...lesePlaywright('berichte/playwright.json'),
];
const matrix = baueMatrix(anforderungen, tests);
const zahlen = seiten.kennzahlen(matrix, tests, leseMutanten('berichte/mutation.json'));
const szenarien = globSync('features/*.feature').sort().map(lies);

const commit = ausgabe('git', 'rev-parse', '--short', 'HEAD').trim();
const zeit = new Date().toLocaleString('de-DE', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Europe/Berlin',
});
const lauf = process.env.GITHUB_RUN_ID;
const fuss =
  `Erzeugt am ${zeit} aus Commit <a href="${seiten.REPO}/commit/${commit}">${commit}</a>` +
  (lauf ? `, <a href="${seiten.REPO}/actions/runs/${lauf}">Pipeline-Lauf</a>` : '') +
  '. Versicherung, Tarife und Daten sind erfunden.';

function schreibe(datei: string, inhalt: string) {
  const ziel = join('site', datei);
  const wurzel = '../'.repeat(datei.split('/').length - 1);
  mkdirSync(dirname(ziel), { recursive: true });
  writeFileSync(ziel, seiten.rahmen(inhalt, wurzel, fuss));
}

rmSync('site', { recursive: true, force: true });
schreibe('index.html', seiten.startseite(anforderungen, matrix, tests, zahlen));
schreibe('rueckverfolgung.html', seiten.matrixseite(matrix));
schreibe('schritte.html', seiten.schritteseite(ausgabe('npx', 'bddgen', 'export')));
for (const anforderung of anforderungen) {
  const eigene = szenarien.filter((szenario) => szenario.includes(`@${anforderung.id}`));
  schreibe(
    `anforderungen/${anforderung.id}.html`,
    seiten.anforderungsseite(anforderung, matrix, eigene),
  );
}
for (const datei of globSync('docs/**/*.md')) {
  schreibe(datei.replace('.md', '.html'), seiten.ausMarkdown(lies(datei)));
}
cpSync(join(import.meta.dirname, 'stil.css'), 'site/stil.css');
cpSync('berichte/playwright', 'site/berichte/playwright', { recursive: true });
cpSync('berichte/cucumber.html', 'site/berichte/cucumber.html');
cpSync('berichte/mutation.html', 'site/berichte/mutation.html');

console.table(zahlen);
if (process.env.GITHUB_STEP_SUMMARY) {
  const zeilen = Object.entries(zahlen).map(([name, wert]) => `| ${name} | ${wert} |`);
  appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    ['### Testfortschritt', '', '| Kennzahl | Wert |', '|---|---|', ...zeilen, ''].join('\n'),
  );
}

const maengel = [
  ...matrix.luecken.map((id) => `${id} hat keinen Test`),
  ...matrix.waisen.map((titel) => `Test ohne bekanntes Kriterium: ${titel}`),
];
if (maengel.length > 0) {
  console.error(`Rückverfolgung unvollständig:\n${maengel.join('\n')}`);
  process.exitCode = 1;
}
