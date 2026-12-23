import type { Locator, Page } from '@playwright/test';

/** Die einzige Stelle in den Tests, die die Oberfläche kennt. Ändert sich die Seite, ändert sich nur diese Datei. */
export class Antragsstrecke {
  readonly jahresbeitrag: Locator;
  readonly antragsnummer: Locator;

  constructor(private readonly page: Page) {
    this.jahresbeitrag = page.getByLabel('Jahresbeitrag');
    this.antragsnummer = page.getByLabel('Antragsnummer');
  }

  async oeffne() {
    await this.page.goto('/');
  }

  feld(name: string) {
    return this.page.getByLabel(name, { exact: true });
  }

  async gibEin(angaben: Record<string, string>) {
    for (const [name, wert] of Object.entries(angaben)) {
      await this.feld(name).fill(wert);
    }
  }

  async gibGarageAn(vorhanden: boolean) {
    await this.feld('Garage').setChecked(vorhanden);
  }

  async berechneBeitrag() {
    await this.page.getByRole('button', { name: 'Beitrag berechnen' }).click();
  }

  async sendeAb() {
    await this.page.getByRole('button', { name: 'Antrag absenden' }).click();
  }

  hinweis(text: string) {
    return this.page.getByText(text, { exact: true });
  }
}
