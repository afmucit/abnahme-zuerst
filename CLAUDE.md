# Abnahme zuerst

Portfolio-Projekt: Akzeptanzkriterien des Fachbereichs werden vor dem Code zu ausführbaren Abnahmetests (ATDD). Testbegriffe nach ISTQB CTFL 4.0, Anforderungen nach IREB CPRE FL 3.2, Fachbegriffe nach `docs/glossar.md`.

Es gelten die Regeln im KI-Protokoll: @docs/ki-protokoll.md

## Reihenfolge

1. Anforderung in `anforderungen/`, jedes Kriterium mit eigener ID.
2. Szenarien in `features/` mit `@fail` (erwartet rot), Pull Request „Spezifikation“.
3. Nach der Freigabe Code und Komponententests, `@fail` entfernen, Pull Request „Umsetzung“.

## Befehle

- `npm run pruefen`: Format, Lint, Typen
- `npm run test:komponente`, danach `npm run test:mutation`
- `npm run test:e2e`: Abnahme, System, Systemintegration. Baut die Anwendung und startet den Stub selbst.
- `npm run doku`: baut `site/` und prüft die Rückverfolgung, braucht vorher alle drei Testläufe

## Technik

- package.json bleibt ohne `"type": "module"`, sonst scheitert der Cucumber-Bericht von playwright-bdd.
- In `src/` zeigen Abhängigkeiten nur nach innen: app, application, infrastructure, domain. ESLint prüft das.
- Die Oberfläche kennt in den Tests nur `tests/antragsstrecke.ts`, Locatoren gehen über Rolle und Beschriftung.
