import { Antragsformular } from './antragsformular';

export default function Startseite() {
  return (
    <>
      <header>Musterversicherung (fiktiv)</header>
      <main>
        <h1>Kfz-Haftpflicht online beantragen</h1>
        <Antragsformular />
      </main>
      <footer>
        Demo mit erfundenen Tarifen und Daten. Testfahrzeuge: HSN 9999, TSN T10 bis T25. Die Zahl
        ist die Typklasse.
      </footer>
    </>
  );
}
