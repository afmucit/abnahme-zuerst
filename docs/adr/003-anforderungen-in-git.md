# ADR 003: Anforderungen liegen in Git

**Ausgangslage.** In vielen Häusern liegen Anforderungen in einem ALM-Werkzeug, der Code in Git und die Testergebnisse an einem dritten Ort. Die Rückverfolgung zwischen ihnen pflegt jemand von Hand.

**Entscheidung.** Jede Anforderung ist eine Markdown-Datei neben dem Code. Der Fachbereich meldet sie über ein Issue-Formular an, freigegeben wird im Pull Request.

**Warum?** Anforderung, Szenario und Code haben denselben Verlauf. Ob jedes Kriterium einen Test hat, prüft die Pipeline, ohne ein zweites System zu fragen. Was IREB für die Verwaltung von Anforderungen verlangt, ist damit vorhanden:

| IREB CPRE FL 3.2 | Im Repo |
|---|---|
| Lebenszyklus (6.2) | Feld `status` im Kopf der Anforderung |
| Versionen (6.3) | Feld `version` und der Git-Verlauf der Datei |
| Konfigurationen und Basislinien (6.4) | Git-Tag je Release |
| Rückverfolgbarkeit (6.6) | Kennungen `REQ-…` und `AK-…` in Anforderung, Szenario und Test |
| Änderungen (6.7) | Pull Request mit Begründung und Freigabe |

**Preis.** Der Fachbereich muss mit Issues und Pull Requests umgehen können. Auswertungen über viele Projekte hinweg gibt es so nicht. Wo ein ALM-Werkzeug gesetzt ist, würde der Generator die Anforderungen von dort holen, die Kennungen in Szenarien und Tests blieben gleich.
