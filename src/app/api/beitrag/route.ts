import { ermittleBeitrag } from '../../../application/beitrag';
import { formatiereEuro } from '../../../domain/euro';
import { leseFormular } from '../formular';

export async function POST(anfrage: Request) {
  const ergebnis = await ermittleBeitrag(await leseFormular(anfrage));
  if (!ergebnis.ok) {
    const { hinweise, hinweis, status } = ergebnis;
    return Response.json({ hinweise, hinweis }, { status });
  }

  const { typklasse, jahresbeitragCent } = ergebnis;
  return Response.json({ typklasse, jahresbeitrag: formatiereEuro(jahresbeitragCent) });
}
