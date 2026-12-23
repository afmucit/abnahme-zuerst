import { describe, expect, test } from 'vitest';
import { formatiereEuro } from '../../src/domain/euro';
import { berechneJahresbeitrag } from '../../src/domain/tarif';

// Ergibt ohne Zuschlag und Rabatt 400,00 €. Jeder Test ändert nur das Merkmal, um das es geht.
const standard = { typklasse: 15, sfKlasse: 0, alter: 40, fahrleistung: 10_000 };

const euro = (merkmale: Partial<typeof standard>) =>
  berechneJahresbeitrag({ ...standard, ...merkmale }) / 100;

test.each([
  [10, 300],
  [14, 300],
  [15, 400],
  [19, 400],
  [20, 500],
  [25, 500],
])('AK-KFZ-001-01: Typklasse %i ergibt %i €', (typklasse, beitrag) => {
  expect(euro({ typklasse })).toBe(beitrag);
});

test.each([
  [0, 400],
  [1, 320],
  [5, 320],
  [6, 240],
  [15, 240],
  [16, 160],
  [35, 160],
])('AK-KFZ-001-02: SF %i ergibt %i €', (sfKlasse, beitrag) => {
  expect(euro({ sfKlasse })).toBe(beitrag);
});

test.each([
  [18, 520],
  [24, 520],
  [25, 400],
  [69, 400],
  [70, 460],
  [99, 460],
])('AK-KFZ-001-03: %i Jahre ergibt %i €', (alter, beitrag) => {
  expect(euro({ alter })).toBe(beitrag);
});

test.each([
  [0, 360],
  [6_000, 360],
  [6_001, 400],
  [15_000, 400],
  [15_001, 440],
  [30_000, 440],
])('AK-KFZ-001-05: %i km ergibt %i €', (fahrleistung, beitrag) => {
  expect(euro({ fahrleistung })).toBe(beitrag);
});

describe('AK-KFZ-001-06: Alles wird multipliziert', () => {
  test('junger Wenigfahrer mit SF 3', () => {
    expect(euro({ alter: 24, sfKlasse: 3, fahrleistung: 5_000 })).toBe(374.4);
  });

  test('höchster Beitrag im Tarif', () => {
    expect(euro({ typklasse: 25, alter: 18, fahrleistung: 30_000 })).toBe(715);
  });
});

test.each([
  [52_000, '520,00 €'],
  [37_440, '374,40 €'],
  [5, '0,05 €'],
])('AK-KFZ-R01-01: %i Cent steht als %s da', (cent, text) => {
  // Intl trennt Betrag und Währung mit einem geschützten Leerzeichen.
  expect(formatiereEuro(cent).replace('\u00a0', ' ')).toBe(text);
});
