import { expect } from '@playwright/test';
import { createBdd, defineParameterType, test as basis } from 'playwright-bdd';
import { Antragsstrecke } from '../antragsstrecke';
import { fahrzeugMitTypklasse, standardangaben } from '../testdaten';

export const test = basis.extend<{ antrag: Antragsstrecke }>({
  antrag: async ({ page }, use) => {
    const antrag = new Antragsstrecke(page);
    await antrag.oeffne();
    await use(antrag);
  },
});

const { Given: Angenommen, When: Wenn, Then: Dann } = createBdd(test);

const alsText = (treffer: string) => treffer;
defineParameterType({ name: 'zahl', regexp: /\d{1,3}(?:\.\d{3})*/, transformer: alsText });
defineParameterType({ name: 'betrag', regexp: /\d{1,3}(?:\.\d{3})*,\d{2}/, transformer: alsText });
defineParameterType({ name: 'zitat', regexp: /„([^“]+)“/, transformer: alsText });

defineParameterType({
  name: 'garage',
  regexp: /eine|keine/,
  transformer: (treffer: string) => treffer === 'eine',
});

Angenommen('mein Fahrzeug hat die Typklasse {int}', async ({ antrag }, typklasse: number) => {
  await antrag.gibEin(fahrzeugMitTypklasse(typklasse));
});

Angenommen('ich bin {zahl} Jahre alt', async ({ antrag }, alter: string) => {
  await antrag.gibEin({ Alter: alter });
});

Angenommen('ich habe die Schadenfreiheitsklasse {zahl}', async ({ antrag }, sfKlasse: string) => {
  await antrag.gibEin({ Schadenfreiheitsklasse: sfKlasse });
});

Angenommen('ich fahre {zahl} km im Jahr', async ({ antrag }, fahrleistung: string) => {
  await antrag.gibEin({ Fahrleistung: fahrleistung });
});

Angenommen('ich habe {garage} Garage', async ({ antrag }, garage: boolean) => {
  await antrag.gibGarageAn(garage);
});

Angenommen('ich habe alle Pflichtangaben gemacht', async ({ antrag }) => {
  await antrag.gibEin(standardangaben);
});

Angenommen('die Angabe {word} fehlt', async ({ antrag }, angabe: string) => {
  await antrag.gibEin({ [angabe]: '' });
});

Angenommen('ich habe meinen Beitrag berechnet', async ({ antrag }) => {
  await antrag.berechneBeitrag();
  await expect(antrag.jahresbeitrag).toBeVisible();
});

Wenn('ich meinen Beitrag berechne', async ({ antrag }) => {
  await antrag.berechneBeitrag();
});

Wenn('ich mein Alter auf {zahl} ändere', async ({ antrag }, alter: string) => {
  await antrag.gibEin({ Alter: alter });
});

Wenn('ich meinen Antrag absende', async ({ antrag }) => {
  await antrag.sendeAb();
});

Dann('beträgt mein Jahresbeitrag {betrag} €', async ({ antrag }, betrag: string) => {
  await expect(antrag.jahresbeitrag).toHaveText(`${betrag} €`);
});

Dann('(es )erscheint kein Jahresbeitrag', async ({ antrag }) => {
  await expect(antrag.jahresbeitrag).toBeHidden();
});

Dann('sehe ich den Hinweis {zitat}', async ({ antrag }, hinweis: string) => {
  await expect(antrag.hinweis(hinweis)).toBeVisible();
});

Dann(
  'steht bei {word} der Hinweis {zitat}',
  async ({ antrag }, angabe: string, hinweis: string) => {
    await expect(antrag.feld(angabe)).toHaveAccessibleDescription(new RegExp(hinweis));
  },
);

Dann('erhalte ich eine Antragsnummer', async ({ antrag }) => {
  await expect(antrag.antragsnummer).toHaveText(/^KFZ-\d{4}-\d{6}$/);
});

Dann('(es )erscheint keine Antragsnummer', async ({ antrag }) => {
  await expect(antrag.antragsnummer).toBeHidden();
});
