# Gherkin-Leitfaden für den Fachbereich

Ein Szenario zeigt an einem Beispiel, was herauskommen soll. Es entsteht vor der Entwicklung, der Fachbereich gibt es frei, und danach prüft es die Pipeline bei jeder Änderung.

```gherkin
Angenommen ich bin 24 Jahre alt
Wenn ich meinen Beitrag berechne
Dann beträgt mein Jahresbeitrag 520,00 €
```

## Zehn Regeln

1. **Ein Szenario prüft eine Regel.** Schlägt es fehl, weiß jeder sofort, welche Regel verletzt ist.
2. **Was, nicht wie.** „Wenn ich meinen Beitrag berechne“ stimmt auch dann noch, wenn der Knopf anders heißt. „Wenn ich auf den blauen Knopf klicke“ stimmt nach der nächsten Überarbeitung der Seite nicht mehr.
3. **Wörter aus dem [Glossar](glossar.md).** Steht einmal Beitrag und einmal Prämie da, fragt sich die Entwicklung zu Recht, ob zweierlei gemeint ist.
4. **Jedes Schlüsselwort hat eine Aufgabe.** *Angenommen* beschreibt die Ausgangslage, *Wenn* genau eine Handlung, *Dann* ein sichtbares Ergebnis.
5. **Werte statt Adjektive.** „520,00 €“ lässt sich prüfen, „ein höherer Beitrag“ nicht.
6. **Zu jeder Regel ein Gegenbeispiel.** Mit 24 Jahren fällt der Zuschlag an, mit 25 nicht mehr.
7. **Grenzen gehören in eine Tabelle.** Zwei bis vier Zeilen direkt an der Grenze genügen. Alle übrigen Grenzwerte sichert die Entwicklung mit Komponententests ab.
8. **Vorhandene Sätze wiederverwenden.** Sie stehen in der [Schrittbibliothek](https://afmucit.github.io/abnahme-zuerst/schritte.html). Ein neuer Satz kommt nur dazu, wenn keiner passt.
9. **Kurz bleiben.** Ab acht Schritten stecken meistens zwei Regeln in einem Szenario. Was für alle gilt, steht einmal in der *Grundlage*.
10. **Die Kennung des Kriteriums darüberschreiben,** zum Beispiel `@AK-KFZ-001-03`. Sie verbindet das Szenario mit der Anforderung. Ohne sie bricht die Pipeline ab.

## Vorher und nachher

So kommen Kriterien oft an:

> Junge Fahrer zahlen einen angemessenen Zuschlag. Nach Klick auf „Berechnen“ erscheint der Beitrag schnell unten auf der Seite.

Was heißt jung, angemessen, schnell? Nach dem Gespräch steht dort:

```gherkin
@AK-KFZ-001-03
Szenariogrundriss: Zuschlag nach Alter
  Angenommen ich bin <alter> Jahre alt
  Wenn ich meinen Beitrag berechne
  Dann beträgt mein Jahresbeitrag <beitrag> €

  Beispiele:
    | alter | beitrag |
    | 24    | 520,00  |
    | 25    | 400,00  |
```

## Vor der Freigabe

- Jeden Betrag einmal selbst nachgerechnet?
- Ist jedes Szenario ohne Rückfrage verständlich, auch für jemanden aus der Nachbarabteilung?
- Fehlt ein Fall, der in der Praxis ständig vorkommt?
- Steht etwas da, das niemand gefordert hat?
