# KI-Protokoll

In diesem Projekt arbeitet Claude Code mit. Hier steht, was die KI beigetragen hat und was ein Mensch daraus gemacht hat. *Offen* heißt: Der Beitrag ist eingebaut, die Durchsicht steht noch aus.

| Datum | Bezug | Beitrag der KI | Entscheidung | Begründung |
|---|---|---|---|---|
| 20.12.2026 | Projektidee | Zwei Konzepte: eine eigene Anwendung für Anforderungen und Tests oder ein schlankes Repo mit Gherkin | schlankes Repo | Zeigt den Testprozess mit Werkzeugen, die Teams wirklich benutzen |
| 20.12.2026 | Teststufen | Alle Grenzwerte in Komponententests, im Abnahmetest nur die Beispiele des Fachbereichs | übernommen | Browsertests sind langsam, und der Fachbereich soll lesen können, was er freigibt |
| 20.12.2026 | Mutationstests | Prüfen, ob die Komponententests Fehler wirklich finden | zurückgestellt | Erst muss der Weg einer Anforderung stehen |
| 23.12.2026 | [352e499](https://github.com/afmucit/abnahme-zuerst/commit/352e499) | Anforderungen REQ-KFZ-001 bis -003 geprüft, Fragen und Antworten stehen in den Dateien | offen | |
| 23.12.2026 | [e48c01b](https://github.com/afmucit/abnahme-zuerst/commit/e48c01b) | Szenarien und Schritte zu REQ-KFZ-001 und -002 | offen | |
| 23.12.2026 | [78449d4](https://github.com/afmucit/abnahme-zuerst/commit/78449d4) | Umsetzung der Antragsstrecke mit Komponenten- und Systemintegrationstests | offen | |
| 23.12.2026 | [9a8adf4](https://github.com/afmucit/abnahme-zuerst/commit/9a8adf4) | Systemtests in drei Browsern, Barrierefreiheit | offen | |
| 23.12.2026 | [Issue 6](https://github.com/afmucit/abnahme-zuerst/issues/6), Klärung | Drei Fragen zum Garagenrabatt, darunter: 500,00 € oder 494,00 €? | übernommen | Fachbereich (simuliert): multiplizieren, kein Carport, keine Pflichtangabe |
| 23.12.2026 | [Issue 6](https://github.com/afmucit/abnahme-zuerst/issues/6), Testfälle | Entscheidungstabelle aus Alterszuschlag und Garage | geändert | Fachbereich (simuliert): „keine Garage“ statt „auf der Straße“, das Rundungsbeispiel kommt als Szenario dazu |
| 23.12.2026 | [Issue 6](https://github.com/afmucit/abnahme-zuerst/issues/6), Umsetzung | Betroffene Stellen, Rundungsrisiko, Auswirkung auf bestehende Kriterien | offen | |
| 23.12.2026 | [Issue 8](https://github.com/afmucit/abnahme-zuerst/issues/8), Fehler | Fokusverlust beim explorativen Test gefunden, Bestätigungstest und Korrektur | offen | |
| 23.12.2026 | [d920851](https://github.com/afmucit/abnahme-zuerst/commit/d920851) | Mutationstests eingerichtet, sechs Lücken in den Komponententests geschlossen | offen | |
| 23.12.2026 | [Issue 12](https://github.com/afmucit/abnahme-zuerst/issues/12), Fehler | Beim Review des Formulars gefunden: Beitrag zu alten Angaben. Bestätigungstest und Korrektur | offen | |
| 23.12.2026 | [Testkonzept](testkonzept.md) | Ausformuliert. Der Umfang kam vom Menschen: funktional ja, Sicherheit und Performance nein. Barrierefreiheit als Ausnahme ist ein Vorschlag der KI | offen | |

Zur Einordnung von Issue 6: Der Fachbereich ist simuliert, seine Antworten hat ebenfalls Claude Code formuliert, nach einem vorher festgelegten Ablauf. Anforderung und Vorschlag stammen aus derselben Sitzung. Der Durchlauf zeigt also das Vorgehen, er beweist nicht, wie gut die KI bei einer fremden Anforderung wäre.

## Regeln

1. Die KI schlägt vor, ein Mensch entscheidet und begründet.
2. Schritte, Beispiele und erwartete Werte in den Feature-Dateien ändert die KI nie ohne Freigabe des Fachbereichs.
3. Ein roter Test wird nicht grün gemacht, bevor die Ursache klar ist: Fehler im Produkt, Fehler im Test oder gewollte Änderung.
4. In Prompts und Testdaten stehen nur erfundene Daten.
5. Zahlen zum Nutzen der KI stehen hier erst, wenn sie gemessen sind.
