import { expect, test } from '@playwright/test';
import { Antragsstrecke } from '../antragsstrecke';
import { standardangaben } from '../testdaten';

let antrag: Antragsstrecke;

test.beforeEach(async ({ page }) => {
  antrag = new Antragsstrecke(page);
  await antrag.oeffne();
  await antrag.gibEin(standardangaben);
});

test('AK-KFZ-002-01: Von der Eingabe bis zur Antragsnummer', async () => {
  await antrag.berechneBeitrag();
  await expect(antrag.jahresbeitrag).toHaveText('400,00 €');
  await antrag.sendeAb();
  await expect(antrag.antragsnummer).toHaveText(/^KFZ-\d{4}-\d{6}$/);
});

test('AK-KFZ-002-01: Ein Doppelklick sendet nur einen Antrag', async ({ page }) => {
  let gesendet = 0;
  page.on('request', (anfrage) => {
    if (anfrage.url().endsWith('/api/antraege')) gesendet += 1;
  });
  await page.getByRole('button', { name: 'Antrag absenden' }).dblclick();
  await expect(antrag.antragsnummer).toBeVisible();
  expect(gesendet).toBe(1);
});

test('AK-KFZ-001-07: Auch ein Häkchen bei Garage verwirft den alten Beitrag', async () => {
  await antrag.berechneBeitrag();
  await expect(antrag.jahresbeitrag).toBeVisible();
  await antrag.gibGarageAn(true);
  await expect(antrag.jahresbeitrag).toBeHidden();
});

test('AK-KFZ-002-02: Mehrere Lücken auf einmal, der Fokus steht auf der ersten', async () => {
  await antrag.gibEin({ Alter: '', Fahrleistung: '' });
  await antrag.sendeAb();
  await expect(antrag.hinweis('Bitte ausfüllen')).toHaveCount(2);
  await expect(antrag.feld('Alter')).toBeFocused();
});

test('AK-KFZ-002-02: Eine leere Anfrage an die Schnittstelle legt keinen Antrag an', async ({
  request,
}) => {
  const antwort = await request.post('/api/antraege');
  expect(antwort.status()).toBe(422);
  expect(Object.keys((await antwort.json()).hinweise)).toHaveLength(5);
});

for (const fahrleistung of ['5000', '5.000']) {
  test(`AK-KFZ-R01-03: Fahrleistung ${fahrleistung}`, async () => {
    await antrag.gibEin({ Fahrleistung: fahrleistung });
    await antrag.berechneBeitrag();
    await expect(antrag.jahresbeitrag).toHaveText('360,00 €');
  });
}
