import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeEach, describe, expect, test } from 'vitest';
import { legeAntragAb } from '../../src/infrastructure/antragsablage';

const antrag = {
  hsn: '9999',
  tsn: 'T15',
  alter: 40,
  sfKlasse: 0,
  fahrleistung: 10_000,
  garage: false,
  typklasse: 15,
  jahresbeitragCent: 40_000,
};

describe('AK-KFZ-002-01: Antrag speichern', () => {
  let datei: string;

  beforeEach(() => {
    datei = join(mkdtempSync(join(tmpdir(), 'antraege-')), 'neu', 'antraege.jsonl');
  });

  test('vergibt fortlaufende Nummern, auch über den Jahreswechsel', () => {
    expect(legeAntragAb(antrag, datei, new Date(2026, 11, 31))).toBe('KFZ-2026-000001');
    expect(legeAntragAb(antrag, datei, new Date(2027, 0, 1))).toBe('KFZ-2027-000002');
  });

  test('speichert den Antrag mit seiner Nummer', () => {
    const antragsnummer = legeAntragAb(antrag, datei);
    expect(JSON.parse(readFileSync(datei, 'utf8'))).toEqual({ antragsnummer, ...antrag });
  });
});
