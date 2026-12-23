import { z } from 'zod';

const ADRESSE = process.env.TYPKLASSEN_DIENST ?? 'http://localhost:4010';
const ZEITGRENZE_MS = 3_000;

const antwortSchema = z.object({ typklasse: z.int().min(10).max(25) });

/** Vertrag: anforderungen/REQ-KFZ-003.md. Jede Störung zählt als „nicht erreichbar“. */
export async function ermittleTypklasse(
  hsn: string,
  tsn: string,
): Promise<number | 'unbekannt' | 'nicht erreichbar'> {
  try {
    const antwort = await fetch(`${ADRESSE}/typklassen/${hsn}/${tsn}`, {
      signal: AbortSignal.timeout(ZEITGRENZE_MS),
    });
    if (antwort.status === 404) return 'unbekannt';
    if (!antwort.ok) return 'nicht erreichbar';
    return antwortSchema.parse(await antwort.json()).typklasse;
  } catch {
    return 'nicht erreichbar';
  }
}
