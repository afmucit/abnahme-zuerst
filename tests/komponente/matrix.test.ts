import { describe, expect, test } from 'vitest';
import {
  baueMatrix,
  gesamtergebnis,
  type Testergebnis,
  type Testfall,
} from '../../tools/lebende-doku/matrix.mts';

const anforderung = (prioritaet: string, ...ids: string[]) => ({
  id: 'REQ-1',
  prioritaet,
  kriterien: ids.map((id) => ({ id, text: '' })),
});

const testfall = (ergebnis: Testergebnis, ...kriterien: string[]): Testfall => ({
  titel: `Test zu ${kriterien.join(', ') || 'nichts'}`,
  stufe: 'Abnahmetest',
  kriterien,
  ergebnis,
});

describe('baueMatrix', () => {
  test('ordnet Tests ihren Kriterien zu', () => {
    const passend = testfall('bestanden', 'AK-1');
    const { zeilen, luecken, waisen } = baueMatrix(
      [anforderung('muss', 'AK-1')],
      [passend, testfall('bestanden', 'AK-1', 'AK-1')],
    );
    expect(zeilen).toHaveLength(1);
    expect(zeilen[0].tests).toContain(passend);
    expect(zeilen[0].tests).toHaveLength(2);
    expect(luecken).toEqual([]);
    expect(waisen).toEqual([]);
  });

  test('meldet ein Muss-Kriterium ohne Test als Lücke', () => {
    const { zeilen, luecken } = baueMatrix(
      [anforderung('muss', 'AK-1', 'AK-2')],
      [testfall('bestanden', 'AK-2')],
    );
    expect(luecken).toEqual(['AK-1']);
    expect(zeilen[0].ergebnis).toBe('ohne Test');
  });

  test('lässt ein Kann-Kriterium ohne Test zu', () => {
    expect(baueMatrix([anforderung('kann', 'AK-1')], []).luecken).toEqual([]);
  });

  test('meldet Tests ohne oder mit unbekanntem Kriterium', () => {
    const { waisen } = baueMatrix(
      [anforderung('muss', 'AK-1')],
      [testfall('bestanden', 'AK-1'), testfall('bestanden'), testfall('bestanden', 'AK-1', 'AK-9')],
    );
    expect(waisen).toEqual(['Test zu nichts', 'Test zu AK-1, AK-9']);
  });
});

test.each<[Testergebnis[], string]>([
  [['bestanden', 'bestanden'], 'bestanden'],
  [['bestanden', 'nicht gelaufen'], 'nicht gelaufen'],
  [['nicht gelaufen', 'erwartet rot'], 'erwartet rot'],
  [['bestanden', 'erwartet rot', 'fehlgeschlagen'], 'fehlgeschlagen'],
  [[], 'ohne Test'],
])('gesamtergebnis: aus %o wird „%s“', (ergebnisse, erwartet) => {
  expect(gesamtergebnis(ergebnisse.map((ergebnis) => testfall(ergebnis)))).toBe(erwartet);
});
