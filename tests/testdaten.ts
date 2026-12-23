/** Erfundene Schlüsselnummern: Der Stub kennt unter HSN 9999 die TSN T10 bis T25, die Zahl ist die Typklasse. */
export const fahrzeugMitTypklasse = (typklasse: number) => ({ HSN: '9999', TSN: `T${typklasse}` });

/** Ergibt ohne Zuschlag und Rabatt genau 400,00 €. */
export const standardangaben = {
  ...fahrzeugMitTypklasse(15),
  Alter: '40',
  Schadenfreiheitsklasse: '0',
  Fahrleistung: '10.000',
};
