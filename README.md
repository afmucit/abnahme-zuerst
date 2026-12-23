# Abnahme zuerst

[![CI](https://github.com/afmucit/abnahme-zuerst/actions/workflows/ci.yml/badge.svg)](https://github.com/afmucit/abnahme-zuerst/actions/workflows/ci.yml)

**[Zur lebenden Dokumentation](https://afmucit.github.io/abnahme-zuerst/)**

Der Fachbereich beschreibt an Beispielen, woran er eine gute Lösung erkennt. Aus diesen Beispielen werden Tests, bevor der Code entsteht, und danach laufen sie bei jeder Änderung mit. Dieses Repo zeigt das an einem kleinen Online-Antrag für eine Kfz-Versicherung. Das Ganze ist eine Arbeitsprobe: Versicherung, Tarife und Daten sind erfunden.

So sah der Garagenrabatt in der lebenden Dokumentation aus:

| Freigegeben, noch nicht umgesetzt | Umgesetzt |
|---|---|
| ![Garagenrabatt vor der Umsetzung, drei von vier Kriterien sind erwartet rot](docs/bilder/erwartet-rot.png) | ![Garagenrabatt nach der Umsetzung, alle vier Kriterien sind bestanden](docs/bilder/bestanden.png) |

## Eine Anforderung von Anfang bis Ende

Am Garagenrabatt lässt sich jeder Schritt nachlesen:

1. Der Fachbereich wünscht sich [5 % Rabatt für Autos mit Garage](https://github.com/afmucit/abnahme-zuerst/issues/6).
2. Der KI-Assistent [fragt nach](https://github.com/afmucit/abnahme-zuerst/issues/6#issuecomment-7997547571): „Verrechnet“ kann 500,00 € oder 494,00 € bedeuten.
3. Der Fachbereich [entscheidet](https://github.com/afmucit/abnahme-zuerst/issues/6#issuecomment-7997549200): 494,00 €. Bis hierhin hat niemand programmiert.
4. Die [Spezifikation](https://github.com/afmucit/abnahme-zuerst/pull/7) kommt mit ihren Szenarien in den Hauptzweig. Sie sind rot, und das ist so gewollt.
5. Die [Umsetzung](https://github.com/afmucit/abnahme-zuerst/pull/10) macht sie grün.
6. Die Dokumentation zeigt [jedes Kriterium mit seinen Tests](https://afmucit.github.io/abnahme-zuerst/anforderungen/REQ-KFZ-004.html).

Unterwegs fiel beim explorativen Testen [ein Fehler](https://github.com/afmucit/abnahme-zuerst/issues/8) auf, den kein automatisierter Test gemeldet hatte. Die [Korrektur](https://github.com/afmucit/abnahme-zuerst/pull/9) kam mit einem Bestätigungstest.

## Ein Text für zwei Leser

Der Fachbereich gibt ihn frei, die Pipeline führt ihn aus:

```gherkin
Szenariogrundriss: Garagenrabatt mit und ohne Alterszuschlag
  Angenommen ich bin <alter> Jahre alt
  Und ich habe <garage> Garage
  Wenn ich meinen Beitrag berechne
  Dann beträgt mein Jahresbeitrag <beitrag> €

  Beispiele:
    | alter | garage | beitrag |
    | 30    | keine  | 400,00  |
    | 30    | eine   | 380,00  |
    | 24    | keine  | 520,00  |
    | 24    | eine   | 494,00  |
```

Im Browser sieht die zweite Zeile so aus:

<img src="docs/bilder/antrag.png" width="340" alt="Online-Antrag der Musterversicherung mit Alter 30 und Häkchen bei Garage, Jahresbeitrag 380,00 €">

## Teststufen

| Stufe | Welche Frage sie beantwortet | Ordner |
|---|---|---|
| Komponententest | Rechnet der Tarif an jeder Grenze richtig? | `tests/komponente` |
| Systemtest | Funktioniert die Strecke in drei Browsern und auch ohne Maus? | `tests/system` |
| Systemintegrationstest | Was passiert, wenn der Typklassen-Dienst trödelt oder ausfällt? | `tests/systemintegration` |
| Abnahmetest | Bekommt der Fachbereich, was er freigegeben hat? | `features`, `tests/abnahme` |

Hat ein Muss-Kriterium keinen Test oder gehört ein Test zu keinem Kriterium, bricht die Pipeline ab. Mutationstests prüfen außerdem die Tests selbst: Ein Werkzeug baut Fehler in den Tarif ein, und die Komponententests müssen mindestens 90 % davon finden.

## Zum Nachlesen

- [Testkonzept](docs/testkonzept.md) und [Testabschlussbericht](docs/abnahme/testabschlussbericht.md) nach ISTQB CTFL 4.0
- [Anforderungen](anforderungen) und [Glossar](docs/glossar.md) nach IREB CPRE FL 3.2
- [Gherkin-Leitfaden](docs/gherkin-leitfaden.md) und [60-Minuten-Schulung](docs/schulung-fachbereich.md) für den Fachbereich
- Architekturentscheidungen: [playwright-bdd](docs/adr/001-playwright-bdd.md), [Deutsch als Fachsprache](docs/adr/002-deutsch-als-fachsprache.md), [Anforderungen in Git](docs/adr/003-anforderungen-in-git.md), [eigener Generator](docs/adr/004-eigener-generator.md)

## KI im Projekt

Das Projekt ist mit Claude Code entstanden. Die KI entwirft Fragen, Testfälle, Code und Texte. Was gebaut wird und was davon bleibt, entscheide ich. Der Stand jeder Entscheidung steht im [KI-Protokoll](docs/ki-protokoll.md).

Dem Fachbereich hilft ein [KI-Assistent](.claude/skills/ki-assistent/SKILL.md). Zu einer neuen Anforderung stellt er Fragen mit ausgerechneten Beispielen, schlägt Testfälle vor und zeigt, welche bestehenden Kriterien betroffen sind.

## Selbst ausführen

Voraussetzung ist Node 24.

```bash
npm ci
npx playwright install
npm run test:komponente
npm run test:mutation
npm run test:e2e
npm run doku
```

Die Dokumentation liegt danach in `site/`. Für den Antrag selbst `npm run build`, dann `npm run stub` und `npm start` in zwei Terminals. Er läuft auf `http://localhost:3210`, ein Testfahrzeug ist HSN 9999 mit TSN T15.

## Grenzen

- Der Fachbereich ist simuliert, seine Fragen und Antworten sind ausgedacht.
- GitHub lässt niemanden den eigenen Pull Request freigeben. Die Freigabe des Garagenrabatts steht deshalb als Kommentar im Issue.
- Den Typklassen-Dienst spielt ein Stub.
- Die [Abnahme von Hand](docs/abnahme/charter-1.0.md) steht noch aus, deshalb gibt es noch keine Version 1.0.

---

*In English: Business examples written in German Gherkin become automated acceptance tests before any code exists. Playwright runs them on every change, and the living documentation links each acceptance criterion to its tests and their latest result. Built with Claude Code: the AI suggests, a human decides.*
