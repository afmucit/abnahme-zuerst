# ADR 004: Eigener Generator für die lebende Dokumentation

**Ausgangslage.** Der Playwright-Bericht beantwortet die Frage „Was ist mit diesem Test?“. Der Fachbereich fragt andersherum: „Was ist mit meiner Anforderung?“

**Entscheidung.** Ein kleines Skript in `tools/lebende-doku` liest Anforderungen, Szenarien und die Testberichte aller Stufen und schreibt daraus einfache HTML-Seiten.

**Warum kein fertiges Werkzeug?** Berichtswerkzeuge gehen vom Test aus. Ein Kriterium, zu dem es keinen Test gibt, taucht dort nicht auf, und genau diese Lücke soll die Pipeline finden.

Für die Seiten selbst war zuerst VitePress vorgesehen. `npm audit` meldete dafür am 23.12.2026 drei Schwachstellen, eine davon kritisch, ohne verfügbare Korrektur. Für gut ein Dutzend statische Seiten lohnt sich das nicht. Geblieben ist eine Abhängigkeit, die Markdown in HTML umwandelt.

**Preis.** Den Generator pflegt das Projekt selbst. Sein Kern, die Zuordnung von Kriterien und Tests, hat deshalb eigene Komponententests.
