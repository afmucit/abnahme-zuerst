import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import type { Angaben } from '../domain/angaben';

export type Antrag = Angaben & { typklasse: number; jahresbeitragCent: number };

const STANDARDDATEI = process.env.ANTRAEGE_DATEI ?? 'daten/antraege.jsonl';

/** Hängt den Antrag als eine Zeile an die Datei an. Die laufende Nummer ist die Zeilennummer. */
export function legeAntragAb(antrag: Antrag, datei = STANDARDDATEI, eingang = new Date()): string {
  mkdirSync(dirname(datei), { recursive: true });
  const vorhandene = existsSync(datei) ? readFileSync(datei, 'utf8').split('\n').length - 1 : 0;
  const laufendeNummer = String(vorhandene + 1).padStart(6, '0');
  const antragsnummer = `KFZ-${eingang.getFullYear()}-${laufendeNummer}`;
  appendFileSync(datei, `${JSON.stringify({ antragsnummer, ...antrag })}\n`);
  return antragsnummer;
}
