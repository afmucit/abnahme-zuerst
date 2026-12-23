const format = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });

export const formatiereEuro = (cent: number) => format.format(cent / 100);
