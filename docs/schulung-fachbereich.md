# Schulung: Akzeptanzkriterien schreiben, die man prüfen kann

60 Minuten für vier bis acht Personen aus dem Fachbereich, dazu je eine Person aus Entwicklung und Test. Am Ende hat jede Zweiergruppe ein eigenes Szenario geschrieben, das die anderen ohne Rückfrage verstehen.

| Zeit | Inhalt | Material |
|---|---|---|
| 10 min | **Was ein unklarer Satz kostet.** Alle rechnen einzeln aus: „400 € Grundbeitrag, junge Fahrer zahlen 30 % mehr, mit Garage gibt es 5 % Rabatt.“ Danach die Ergebnisse vergleichen: 500 € und 494 € sind beide richtig gerechnet. | Zettel, Stift |
| 20 min | **Beispiele sammeln** (Example Mapping). Die Gruppe legt zu einer Anforderung Karten in vier Farben: Story, Regeln, Beispiele, offene Fragen. Bleiben mehr Fragen als Beispiele übrig, ist die Anforderung noch nicht so weit. | Karten, [REQ-KFZ-001](../anforderungen/REQ-KFZ-001.md) |
| 20 min | **Selbst schreiben.** Zu zweit aus einer Regel zwei Szenarien machen, ein Beispiel und ein Gegenbeispiel. | [Leitfaden](gherkin-leitfaden.md), [Schrittbibliothek](https://afmucit.github.io/abnahme-zuerst/schritte.html) |
| 10 min | **Gegenseitig prüfen** mit der Liste „Vor der Freigabe“ aus dem Leitfaden. | Leitfaden |

## Übung für die Gruppenarbeit

> Wer sein Auto in einer Garage abstellt, bekommt 5 % Rabatt.

Welche Fragen muss der Fachbereich beantworten, bevor sich dazu ein Szenario schreiben lässt?

Zum Vergleich gibt es [die Fragen des KI-Assistenten](https://github.com/afmucit/abnahme-zuerst/issues/6#issuecomment-7997547571) zur selben Anforderung. Den Vergleich erst nach der eigenen Lösung zeigen und fragen: Was hat er übersehen, und was hätten wir übersehen?

## Was hängen bleiben soll

Das Gespräch ist wichtiger als die Schreibweise. Gherkin hält nur fest, worauf sich Fachbereich, Entwicklung und Test geeinigt haben. Wer die Szenarien schreibt, ohne miteinander zu reden, hat am Ende bloß eine umständliche Testsprache.
