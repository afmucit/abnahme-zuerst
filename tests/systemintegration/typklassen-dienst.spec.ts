import { expect, test } from '@playwright/test';
import { Antragsstrecke } from '../antragsstrecke';
import { formulardaten, standardangaben, stoerung } from '../testdaten';

const nichtErreichbar =
  'Die Typklasse kann gerade nicht ermittelt werden. Bitte später erneut versuchen.';

for (const typklasse of [10, 25]) {
  test(`AK-KFZ-003-01: Typklasse ${typklasse} kommt vom Dienst`, async ({ request }) => {
    const antwort = await request.post('/api/beitrag', {
      form: { ...formulardaten, tsn: `T${typklasse}` },
    });
    expect(antwort.status()).toBe(200);
    expect(await antwort.json()).toMatchObject({ typklasse });
  });
}

test('AK-KFZ-003-02: Nach 3 Sekunden ohne Antwort ist Schluss', async ({ request }) => {
  const beginn = Date.now();
  const antwort = await request.post('/api/beitrag', {
    form: { ...formulardaten, tsn: stoerung.langsam },
  });
  const sekunden = (Date.now() - beginn) / 1000;

  expect(antwort.status()).toBe(503);
  expect(await antwort.json()).toEqual({ hinweis: nichtErreichbar });
  expect(sekunden).toBeGreaterThanOrEqual(3);
  expect(sekunden).toBeLessThan(4);
});

test('AK-KFZ-003-03: Unbekanntes Fahrzeug', async ({ request }) => {
  const antwort = await request.post('/api/beitrag', { form: { ...formulardaten, tsn: 'XXX' } });
  expect(antwort.status()).toBe(422);
  expect(await antwort.json()).toEqual({ hinweise: { tsn: 'Fahrzeug nicht gefunden' } });
});

for (const art of ['serverfehler', 'falscherTyp', 'keinJson'] as const) {
  test(`AK-KFZ-003-04: Unbrauchbare Antwort (${art})`, async ({ request }) => {
    const antwort = await request.post('/api/antraege', {
      form: { ...formulardaten, tsn: stoerung[art] },
    });
    expect(antwort.status()).toBe(503);
    expect(await antwort.json()).toEqual({ hinweis: nichtErreichbar });
  });
}

test('AK-KFZ-003-04: Nach einer Störung bleiben die Angaben stehen', async ({ page }) => {
  const antrag = new Antragsstrecke(page);
  await antrag.oeffne();
  await antrag.gibEin({ ...standardangaben, TSN: stoerung.serverfehler });
  await antrag.berechneBeitrag();
  await expect(antrag.hinweis(nichtErreichbar)).toBeVisible();

  // Nur das Fahrzeug ändern: Die übrigen Angaben müssen noch da sein, sonst gäbe es keinen Beitrag.
  await antrag.gibEin({ TSN: standardangaben.TSN });
  await antrag.berechneBeitrag();
  await expect(antrag.jahresbeitrag).toHaveText('400,00 €');
});
