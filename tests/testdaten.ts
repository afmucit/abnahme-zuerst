/** Erfundene Schlüsselnummern: Der Stub kennt unter HSN 9999 die TSN T10 bis T25, die Zahl ist die Typklasse. */
export const fahrzeugMitTypklasse = (typklasse: number) => ({ HSN: '9999', TSN: `T${typklasse}` });

/** TSN, mit denen der Stub eine Störung spielt. */
export const stoerung = {
  langsam: 'LAN',
  serverfehler: 'ERR',
  falscherTyp: 'DEF',
  keinJson: 'HTM',
};

/** Ergibt ohne Zuschlag und Rabatt genau 400,00 €. */
export const standardangaben = {
  ...fahrzeugMitTypklasse(15),
  Alter: '40',
  Schadenfreiheitsklasse: '0',
  Fahrleistung: '10.000',
};

/** Dieselben Angaben, wie die Schnittstelle sie erwartet. */
export const formulardaten = {
  hsn: standardangaben.HSN,
  tsn: standardangaben.TSN,
  alter: standardangaben.Alter,
  sfKlasse: standardangaben.Schadenfreiheitsklasse,
  fahrleistung: standardangaben.Fahrleistung,
};
