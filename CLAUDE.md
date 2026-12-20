# Abnahme zuerst – Regeln für Claude Code

Portfolio-Projekt: Akzeptanzkriterien des Fachbereichs werden vor dem Code zu ausführbaren Abnahmetests (ATDD), nach ISTQB CTFL 4.0 und IREB CPRE FL 3.2.

## Leitplanken für KI-Beiträge

1. Die KI schlägt vor, ein Mensch entscheidet, immer mit Begründung.
2. Inhalt von Feature-Dateien (Schritte, Beispiele, erwartete Werte) nie ohne Freigabe des Fachbereichs ändern. Einen roten Test nie grün „reparieren“, bevor die Ursache klar ist.
3. Nur fiktive Daten. Keine echten Marken, Personen oder Schlüsselnummern.
4. Jeder Vorschlag kommt ins KI-Protokoll (`docs/ki-protokoll.md`).
5. Zahlen zum KI-Nutzen nur aus echten Läufen.

## Technik

- TypeScript strict. package.json **ohne** `"type": "module"` (sonst scheitert der Cucumber-Reporter von playwright-bdd).
- Fachbegriffe genau wie in `docs/glossar.md`.
