import { ermittleBeitrag } from '../../../application/beitrag';
import { formatiereEuro } from '../../../domain/euro';
import { legeAntragAb } from '../../../infrastructure/antragsablage';
import { leseFormular } from '../formular';

export async function POST(anfrage: Request) {
  const ergebnis = await ermittleBeitrag(await leseFormular(anfrage));
  if (!ergebnis.ok) {
    const { hinweise, hinweis, status } = ergebnis;
    return Response.json({ hinweise, hinweis }, { status });
  }

  const { angaben, typklasse, jahresbeitragCent } = ergebnis;
  const antragsnummer = legeAntragAb({ ...angaben, typklasse, jahresbeitragCent });
  const jahresbeitrag = formatiereEuro(jahresbeitragCent);
  return Response.json({ antragsnummer, jahresbeitrag }, { status: 201 });
}
