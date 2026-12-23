import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import type { Anforderung, Stufe, Testergebnis, Testfall } from './matrix.mts';

const kopfSchema = z.object({
  id: z.string(),
  titel: z.string(),
  art: z.enum(['funktional', 'qualitaet', 'randbedingung']),
  prioritaet: z.enum(['muss', 'soll', 'kann', 'nicht-jetzt']),
  status: z.enum(['entwurf', 'freigegeben', 'in-entwicklung', 'in-test', 'abgenommen']),
  version: z.string(),
  issue: z.string(),
});

export type Anforderungsdatei = Anforderung & z.infer<typeof kopfSchema> & { text: string };
export type GelesenerTest = Testfall & { browser?: string; berichtId?: string };

const kriterienIn = (text: string) => [...new Set(text.match(/AK-KFZ-\w+-\d+/g))];
const ohneId = (titel: string) => titel.replace(/^AK-KFZ-[\w-]+: /, '');
const leseJson = (datei: string) => JSON.parse(readFileSync(datei, 'utf8'));

export function leseAnforderungen(ordner: string): Anforderungsdatei[] {
  return readdirSync(ordner)
    .sort()
    .map((datei) => {
      const [, kopf, text] = readFileSync(join(ordner, datei), 'utf8').split(/^---$/m);
      const felder = kopf
        .trim()
        .split('\n')
        .map((zeile) => zeile.split(/: (.*)/));
      const kriterien = [...text.matchAll(/^- \*\*(AK-[\w-]+):\*\* (.+)$/gm)];
      return {
        ...kopfSchema.parse(Object.fromEntries(felder)),
        kriterien: kriterien.map(([, id, inhalt]) => ({ id, text: inhalt })),
        text: text.trim(),
      };
    });
}

interface PlaywrightSuite {
  title: string;
  suites?: PlaywrightSuite[];
  specs: {
    id: string;
    title: string;
    tags: string[];
    tests: { projectName: string; expectedStatus: string; status: string }[];
  }[];
}

export function lesePlaywright(datei: string): GelesenerTest[] {
  const sammle = (suite: PlaywrightSuite, pfad: string[]): GelesenerTest[] => [
    ...suite.specs.flatMap((spec) =>
      spec.tests.map((test, nummer) => {
        const [stufe, browser] = test.projectName.split('-');
        return {
          // Bei Szenarien stehen Funktionalität und Regel vorn, beide zeigt schon die Anforderung.
          titel: ohneId([...pfad.slice(2), spec.title].join(', ')),
          stufe: stufeZu(stufe),
          browser,
          berichtId: nummer === 0 ? spec.id : undefined,
          kriterien: kriterienIn(`${spec.title} ${spec.tags.join(' ')}`),
          ergebnis: ergebnisZu(test.status, test.expectedStatus),
        };
      }),
    ),
    ...(suite.suites ?? []).flatMap((kind) => sammle(kind, [...pfad, kind.title])),
  ];
  return leseJson(datei).suites.flatMap((suite: PlaywrightSuite) => sammle(suite, []));
}

function stufeZu(projekt: string): Stufe {
  if (projekt === 'abnahme') return 'Abnahmetest';
  if (projekt === 'systemintegration') return 'Systemintegrationstest';
  return 'Systemtest';
}

function ergebnisZu(status: string, erwartet: string): Testergebnis {
  if (status === 'skipped') return 'nicht gelaufen';
  if (status !== 'expected') return 'fehlgeschlagen';
  return erwartet === 'passed' ? 'bestanden' : 'erwartet rot';
}

interface VitestDatei {
  assertionResults: { fullName: string; status: string }[];
}

/** Komponententests ohne Kriterium prüfen das Werkzeug, nicht das Produkt, und zählen nicht mit. */
export function leseVitest(datei: string): GelesenerTest[] {
  return leseJson(datei)
    .testResults.flatMap(({ assertionResults }: VitestDatei) => assertionResults)
    .map(({ fullName, status }: VitestDatei['assertionResults'][number]) => ({
      titel: ohneId(fullName),
      stufe: 'Komponententest',
      kriterien: kriterienIn(fullName),
      ergebnis: status === 'passed' ? 'bestanden' : 'fehlgeschlagen',
    }))
    .filter(({ kriterien }: GelesenerTest) => kriterien.length > 0);
}

/** Mutanten sind absichtlich eingebaute Fehler. Gefunden heißt: Ein Komponententest wurde rot. */
export function leseMutanten(datei: string) {
  const dateien: { mutants: { status: string }[] }[] = Object.values(leseJson(datei).files);
  const status = dateien.flatMap(({ mutants }) => mutants.map((mutant) => mutant.status));
  const anzahl = (...gesucht: string[]) => status.filter((einer) => gesucht.includes(einer)).length;
  const gefunden = anzahl('Killed', 'Timeout');
  return { gefunden, gesamt: gefunden + anzahl('Survived', 'NoCoverage') };
}
