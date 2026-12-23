import { describe, expect, test } from 'vitest';
import { pruefeAngaben } from '../../src/domain/angaben';

const vollstaendig = {
  hsn: '9999',
  tsn: 'T15',
  alter: '40',
  sfKlasse: '0',
  fahrleistung: '10.000',
};

const hinweise = (aenderung: Record<string, string>) => {
  const ergebnis = pruefeAngaben({ ...vollstaendig, ...aenderung });
  return ergebnis.ok ? {} : ergebnis.hinweise;
};

test('AK-KFZ-002-01: Vollständige Angaben werden in Zahlen umgewandelt', () => {
  expect(pruefeAngaben(vollstaendig)).toEqual({
    ok: true,
    angaben: {
      hsn: '9999',
      tsn: 'T15',
      alter: 40,
      sfKlasse: 0,
      fahrleistung: 10_000,
      garage: false,
    },
  });
});

describe('AK-KFZ-004-03: Garage ist freiwillig', () => {
  test('angekreuzt', () => {
    expect(pruefeAngaben({ ...vollstaendig, garage: 'ja' })).toMatchObject({
      angaben: { garage: true },
    });
  });

  test('ein unbekannter Wert wird nicht stillschweigend übergangen', () => {
    expect(hinweise({ garage: 'Carport' })).toEqual({
      garage: 'Bitte „ja“ angeben oder weglassen',
    });
  });
});

test.each(['18', '99'])('AK-KFZ-001-04: Alter %s ist gültig', (alter) => {
  expect(hinweise({ alter })).toEqual({});
});

test.each(['17', '100', '24,5', 'abc', '2e1'])('AK-KFZ-001-04: Alter %s ist ungültig', (alter) => {
  expect(hinweise({ alter })).toEqual({ alter: 'Bitte ein Alter zwischen 18 und 99 angeben' });
});

test('AK-KFZ-001-02: Schadenfreiheitsklassen enden bei 35', () => {
  expect(hinweise({ sfKlasse: '35' })).toEqual({});
  expect(hinweise({ sfKlasse: '36' })).toEqual({
    sfKlasse: 'Bitte eine Schadenfreiheitsklasse zwischen 0 und 35 angeben',
  });
});

describe('AK-KFZ-002-02: Pflichtangaben', () => {
  test.each(Object.keys(vollstaendig))('%s ist leer', (feld) => {
    expect(hinweise({ [feld]: ' ' })).toEqual({ [feld]: 'Bitte ausfüllen' });
  });

  test('alles fehlt', () => {
    const alle = Object.keys(vollstaendig).map((feld) => [feld, 'Bitte ausfüllen']);
    expect(pruefeAngaben({})).toEqual({ ok: false, hinweise: Object.fromEntries(alle) });
  });
});

describe('AK-KFZ-003-01: Schlüsselnummern', () => {
  test('Kleinbuchstaben in der TSN sind erlaubt', () => {
    expect(pruefeAngaben({ ...vollstaendig, tsn: 't15' })).toMatchObject({
      angaben: { tsn: 'T15' },
    });
  });

  test.each(['999', '99999', '99X9'])('HSN %s wird abgelehnt', (hsn) => {
    expect(hinweise({ hsn })).toEqual({ hsn: 'Bitte 4 Ziffern angeben' });
  });

  test.each(['T1', 'T155', 'T/5'])('TSN %s wird abgelehnt', (tsn) => {
    expect(hinweise({ tsn })).toEqual({ tsn: 'Bitte 3 Buchstaben oder Ziffern angeben' });
  });
});

describe('AK-KFZ-R01-03: Tausenderpunkt', () => {
  test.each([
    ['10000', 10_000],
    ['10.000', 10_000],
    ['900', 900],
    ['1.250.000', 1_250_000],
  ])('%s sind %i km', (fahrleistung, kilometer) => {
    expect(pruefeAngaben({ ...vollstaendig, fahrleistung })).toMatchObject({
      angaben: { fahrleistung: kilometer },
    });
  });

  test.each(['10.00', '10,5', '1.0000', '-500'])('%s wird abgelehnt', (fahrleistung) => {
    expect(hinweise({ fahrleistung })).toEqual({
      fahrleistung: 'Bitte ganze Kilometer angeben, zum Beispiel 10.000',
    });
  });
});
