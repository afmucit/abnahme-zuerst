import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { Antragsstrecke } from '../antragsstrecke';
import { standardangaben } from '../testdaten';

test('AK-KFZ-Q01-01: Keine Verstöße gegen WCAG 2.1 AA', async ({ page }) => {
  const antrag = new Antragsstrecke(page);
  const pruefe = (ansicht: string) =>
    test.step(ansicht, async () => {
      const axe = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);
      expect((await axe.analyze()).violations).toEqual([]);
    });

  await antrag.oeffne();
  await pruefe('Leeres Formular');

  await antrag.sendeAb();
  await expect(antrag.hinweis('Bitte ausfüllen')).toHaveCount(5);
  await pruefe('Hinweise an den Feldern');

  await antrag.gibEin(standardangaben);
  await antrag.berechneBeitrag();
  await expect(antrag.jahresbeitrag).toBeVisible();
  await pruefe('Berechneter Beitrag');

  await antrag.sendeAb();
  await expect(antrag.antragsnummer).toBeVisible();
  await pruefe('Bestätigung');
});

test('AK-KFZ-Q01-02: Antrag nur mit der Tastatur', async ({ page, browserName }) => {
  // Safari überspringt auf dem Mac mit Tab alle Knöpfe, dort führt Wahl+Tab weiter.
  const weiter = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  const antrag = new Antragsstrecke(page);
  await antrag.oeffne();

  for (const wert of Object.values(standardangaben)) {
    await page.keyboard.press(weiter);
    await page.keyboard.type(wert);
  }
  await page.keyboard.press('Enter');
  await expect(antrag.jahresbeitrag).toHaveText('400,00 €');

  await page.keyboard.press(weiter);
  await page.keyboard.press('Space');
  await page.keyboard.press(weiter);
  await page.keyboard.press('Enter');
  await expect(antrag.jahresbeitrag).toHaveText('380,00 €');

  await page.keyboard.press(weiter);
  await page.keyboard.press('Enter');
  await expect(antrag.antragsnummer).toBeVisible();
});

test('AK-KFZ-Q01-02: Nach dem Berechnen bleibt der Fokus auf dem Knopf', async ({ page }) => {
  const antrag = new Antragsstrecke(page);
  await antrag.oeffne();
  await antrag.gibEin(standardangaben);

  const knopf = page.getByRole('button', { name: 'Beitrag berechnen' });
  await knopf.press('Enter');
  await expect(antrag.jahresbeitrag).toBeVisible();
  await expect(knopf).toBeFocused();
});
