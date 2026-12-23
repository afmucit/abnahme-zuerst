export const STUFEN = [
  'Komponententest',
  'Systemtest',
  'Systemintegrationstest',
  'Abnahmetest',
] as const;

export type Stufe = (typeof STUFEN)[number];
export type Testergebnis = 'fehlgeschlagen' | 'erwartet rot' | 'nicht gelaufen' | 'bestanden';

export interface Kriterium {
  id: string;
  text: string;
}

export interface Anforderung {
  id: string;
  prioritaet: string;
  kriterien: Kriterium[];
}

export interface Testfall {
  titel: string;
  stufe: Stufe;
  kriterien: string[];
  ergebnis: Testergebnis;
}

/** Verbindet Kriterien und Tests über die IDs und meldet, was auf einer der beiden Seiten fehlt. */
export function baueMatrix<A extends Anforderung, T extends Testfall>(
  anforderungen: A[],
  testfaelle: T[],
) {
  const zeilen = anforderungen.flatMap((anforderung) =>
    anforderung.kriterien.map((kriterium) => {
      const tests = testfaelle.filter((test) => test.kriterien.includes(kriterium.id));
      return { anforderung, kriterium, tests, ergebnis: gesamtergebnis(tests) };
    }),
  );
  const bekannt = new Set(zeilen.map(({ kriterium }) => kriterium.id));

  return {
    zeilen,
    luecken: zeilen
      .filter(({ anforderung, tests }) => anforderung.prioritaet === 'muss' && tests.length === 0)
      .map(({ kriterium }) => kriterium.id),
    waisen: testfaelle
      .filter(({ kriterien }) => kriterien.length === 0 || kriterien.some((id) => !bekannt.has(id)))
      .map(({ titel }) => titel),
  };
}

/** Das schlechteste Ergebnis zählt. */
export function gesamtergebnis(tests: Testfall[]): Testergebnis | 'ohne Test' {
  const reihenfolge = ['fehlgeschlagen', 'erwartet rot', 'nicht gelaufen', 'bestanden'] as const;
  const gefunden = reihenfolge.find((ergebnis) => tests.some((test) => test.ergebnis === ergebnis));
  return gefunden ?? 'ohne Test';
}
