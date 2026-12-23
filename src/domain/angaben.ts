import { z } from 'zod';

const pflichtfeld = (muster: RegExp, hinweis: string) =>
  z.string('Bitte ausfüllen').trim().min(1, 'Bitte ausfüllen').regex(muster, hinweis);

const ganzzahl = (von: number, bis: number, hinweis: string) =>
  pflichtfeld(/^\d+$/, hinweis)
    .transform(Number)
    .refine((zahl) => zahl >= von && zahl <= bis, hinweis);

const angabenSchema = z.object({
  hsn: pflichtfeld(/^\d{4}$/, 'Bitte 4 Ziffern angeben'),
  tsn: pflichtfeld(/^[a-z\d]{3}$/i, 'Bitte 3 Buchstaben oder Ziffern angeben').toUpperCase(),
  alter: ganzzahl(18, 99, 'Bitte ein Alter zwischen 18 und 99 angeben'),
  sfKlasse: ganzzahl(0, 35, 'Bitte eine Schadenfreiheitsklasse zwischen 0 und 35 angeben'),
  fahrleistung: pflichtfeld(
    /^(\d+|\d{1,3}(\.\d{3})+)$/,
    'Bitte ganze Kilometer angeben, zum Beispiel 10.000',
  ).transform((text) => Number(text.replaceAll('.', ''))),
  // Ein Kästchen ohne Häkchen fehlt in den Formulardaten.
  garage: z.literal('ja', 'Bitte „ja“ angeben oder weglassen').optional().transform(Boolean),
});

export type Angaben = z.infer<typeof angabenSchema>;
export type Hinweise = Partial<Record<keyof Angaben, string>>;

export function pruefeAngaben(
  eingabe: unknown,
): { ok: true; angaben: Angaben } | { ok: false; hinweise: Hinweise } {
  const pruefung = angabenSchema.safeParse(eingabe);
  if (pruefung.success) return { ok: true, angaben: pruefung.data };

  // Je Feld zählt der erste Hinweis: Ein leeres Feld fehlt, es hat kein falsches Format.
  const jeFeld = z.flattenError(pruefung.error).fieldErrors;
  const hinweise = Object.fromEntries(
    Object.entries(jeFeld).map(([feld, meldungen]) => [feld, meldungen[0]]),
  );
  return { ok: false, hinweise };
}
