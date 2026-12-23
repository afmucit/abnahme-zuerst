import { pruefeAngaben, type Angaben, type Hinweise } from '../domain/angaben';
import { berechneJahresbeitrag } from '../domain/tarif';
import { ermittleTypklasse } from '../infrastructure/typklassen-dienst';

const HOECHSTE_FAHRLEISTUNG_ONLINE = 30_000;

export type Beitrag = { ok: true; angaben: Angaben; typklasse: number; jahresbeitragCent: number };
export type Ablehnung = { ok: false; status: 422 | 503; hinweise?: Hinweise; hinweis?: string };

export async function ermittleBeitrag(eingabe: unknown): Promise<Beitrag | Ablehnung> {
  const pruefung = pruefeAngaben(eingabe);
  if (!pruefung.ok) return { ok: false, status: 422, hinweise: pruefung.hinweise };

  const { angaben } = pruefung;
  if (angaben.fahrleistung > HOECHSTE_FAHRLEISTUNG_ONLINE) {
    return { ok: false, status: 422, hinweis: 'Bitte lassen Sie sich beraten' };
  }

  const typklasse = await ermittleTypklasse(angaben.hsn, angaben.tsn);
  if (typklasse === 'unbekannt') {
    return { ok: false, status: 422, hinweise: { tsn: 'Fahrzeug nicht gefunden' } };
  }
  if (typklasse === 'nicht erreichbar') {
    const hinweis =
      'Die Typklasse kann gerade nicht ermittelt werden. Bitte später erneut versuchen.';
    return { ok: false, status: 503, hinweis };
  }

  const jahresbeitragCent = berechneJahresbeitrag({ ...angaben, typklasse });
  return { ok: true, angaben, typklasse, jahresbeitragCent };
}
