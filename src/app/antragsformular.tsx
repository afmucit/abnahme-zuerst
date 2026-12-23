'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { flushSync } from 'react-dom';

const FELDER = [
  { name: 'hsn', label: 'HSN', hilfe: '4 Ziffern, Feld 2.1 im Fahrzeugschein' },
  { name: 'tsn', label: 'TSN', hilfe: 'Die ersten 3 Zeichen aus Feld 2.2' },
  { name: 'alter', label: 'Alter', hilfe: 'Alter des Fahrers in Jahren' },
  {
    name: 'sfKlasse',
    label: 'Schadenfreiheitsklasse',
    hilfe: '0 bis 35, steht auf Ihrer Beitragsrechnung',
  },
  { name: 'fahrleistung', label: 'Fahrleistung', hilfe: 'Kilometer im Jahr, zum Beispiel 10.000' },
];

interface Rueckmeldung {
  hinweise?: Record<string, string | undefined>;
  hinweis?: string;
  typklasse?: number;
  jahresbeitrag?: string;
  antragsnummer?: string;
}

async function sende(adresse: string, formular: HTMLFormElement): Promise<Rueckmeldung> {
  try {
    const antwort = await fetch(adresse, { method: 'POST', body: new FormData(formular) });
    return await antwort.json();
  } catch {
    return { hinweis: 'Das hat nicht geklappt. Bitte später erneut versuchen.' };
  }
}

export function Antragsformular() {
  const [rueckmeldung, setRueckmeldung] = useState<Rueckmeldung>({});
  const [laeuft, setLaeuft] = useState(false);
  const geaendert = useRef(false);
  const { hinweise = {}, hinweis, typklasse, jahresbeitrag, antragsnummer } = rueckmeldung;

  async function abschicken(ereignis: FormEvent<HTMLFormElement>) {
    ereignis.preventDefault();
    if (laeuft) return;
    const formular = ereignis.currentTarget;
    const knopf = (ereignis.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;

    setLaeuft(true);
    geaendert.current = false;
    const antwort = await sende(knopf.value, formular);
    // Wer während der Berechnung etwas ändert, darf keinen Beitrag zu den alten Angaben sehen.
    if (geaendert.current && knopf.value === '/api/beitrag') return setLaeuft(false);

    flushSync(() => {
      setRueckmeldung(antwort);
      setLaeuft(false);
    });
    formular.querySelector<HTMLInputElement>('[aria-invalid=true]')?.focus();
  }

  /** Ein alter Beitrag passt nicht mehr zu den neuen Angaben, deshalb verschwindet er. */
  function verwirfErgebnis({ target }: ChangeEvent<HTMLInputElement>) {
    geaendert.current = true;
    setRueckmeldung({ hinweise: { ...hinweise, [target.name]: undefined } });
  }

  if (antragsnummer) {
    return (
      <section className="karte">
        <h2 tabIndex={-1} ref={(ueberschrift) => ueberschrift?.focus()}>
          Vielen Dank, Ihr Antrag ist eingegangen.
        </h2>
        <div className="ergebnis">
          <label htmlFor="antragsnummer">Antragsnummer</label>
          <output id="antragsnummer">{antragsnummer}</output>
        </div>
        <p>Ihr Jahresbeitrag: {jahresbeitrag}</p>
      </section>
    );
  }

  return (
    <form className="karte" noValidate onSubmit={abschicken}>
      <p>Bitte füllen Sie alle Felder aus. Nur die Garage ist freiwillig.</p>

      {FELDER.map(({ name, label, hilfe }) => (
        <div className="feld" key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            name={name}
            required
            autoComplete="off"
            inputMode={name === 'tsn' ? 'text' : 'numeric'}
            aria-invalid={Boolean(hinweise[name])}
            aria-describedby={hinweise[name] ? `${name}-hinweis ${name}-hilfe` : `${name}-hilfe`}
            onChange={verwirfErgebnis}
          />
          <p id={`${name}-hilfe`} className="hilfe">
            {hilfe}
          </p>
          {hinweise[name] && (
            <p id={`${name}-hinweis`} className="hinweis">
              {hinweise[name]}
            </p>
          )}
        </div>
      ))}

      <div className="feld">
        <div className="kaestchen">
          <input
            id="garage"
            name="garage"
            type="checkbox"
            value="ja"
            aria-describedby="garage-hilfe"
            onChange={verwirfErgebnis}
          />
          <label htmlFor="garage">Garage</label>
        </div>
        <p id="garage-hilfe" className="hilfe">
          Einzelgarage oder Tiefgarage, kein Carport
        </p>
      </div>

      <div role="status">
        {hinweis && <p className="hinweis">{hinweis}</p>}
        {jahresbeitrag && (
          <div className="ergebnis">
            <label htmlFor="jahresbeitrag">Jahresbeitrag</label>
            <output id="jahresbeitrag">{jahresbeitrag}</output>
            <p className="hilfe">Typklasse {typklasse}</p>
          </div>
        )}
      </div>

      {/* aria-disabled statt disabled: Ein gesperrter Knopf verliert den Fokus. */}
      <div className="knoepfe">
        <button value="/api/beitrag" aria-disabled={laeuft}>
          Beitrag berechnen
        </button>
        <button value="/api/antraege" aria-disabled={laeuft} className="haupt">
          Antrag absenden
        </button>
      </div>
    </form>
  );
}
