// Tarif der Musterversicherung (fiktiv), Regeln in anforderungen/REQ-KFZ-001.md und REQ-KFZ-004.md

export interface Tarifmerkmale {
  typklasse: number;
  sfKlasse: number;
  alter: number;
  fahrleistung: number;
  garage: boolean;
}

/** Jahresbeitrag in Cent. Rechnet mit ganzen Prozenten, weil Fließkommazahlen beim Runden einen Cent verlieren können. */
export function berechneJahresbeitrag(merkmale: Tarifmerkmale): number {
  const prozentsaetze = [
    sfAnteil(merkmale.sfKlasse),
    alterssatz(merkmale.alter),
    fahrleistungssatz(merkmale.fahrleistung),
    merkmale.garage ? 95 : 100,
  ];
  const produkt = prozentsaetze.reduce(
    (zwischenstand, prozent) => zwischenstand * prozent,
    grundbeitrag(merkmale.typklasse),
  );
  return Math.round(produkt / 100 ** prozentsaetze.length);
}

function grundbeitrag(typklasse: number) {
  if (typklasse <= 14) return 300_00;
  if (typklasse <= 19) return 400_00;
  return 500_00;
}

function sfAnteil(sfKlasse: number) {
  if (sfKlasse === 0) return 100;
  if (sfKlasse <= 5) return 80;
  if (sfKlasse <= 15) return 60;
  return 40;
}

function alterssatz(alter: number) {
  if (alter < 25) return 130;
  if (alter < 70) return 100;
  return 115;
}

function fahrleistungssatz(kilometer: number) {
  if (kilometer <= 6_000) return 90;
  if (kilometer <= 15_000) return 100;
  return 110;
}
