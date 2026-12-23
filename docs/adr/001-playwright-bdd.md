# ADR 001: playwright-bdd statt Cucumber-JS

**Ausgangslage.** Die Akzeptanzkriterien stehen in Gherkin, die Browsertests laufen mit Playwright. Dazwischen fehlt etwas, das aus den Schritten Tests macht.

**Entscheidung.** playwright-bdd. Es erzeugt aus den Feature-Dateien gewöhnliche Playwright-Tests.

**Warum nicht Cucumber-JS?** Dort führt Cucumber die Tests aus, und Playwright ist nur eine Bibliothek. Browser, parallele Läufe, Traces und Berichte müsste das Projekt selbst verdrahten. Mit playwright-bdd laufen Abnahme-, System- und Systemintegrationstests zusammen und landen in einem Bericht.

Den Ausschlag gab das Tag `@fail`. Ein Szenario darf damit rot im Hauptzweig stehen, solange es niemand umgesetzt hat. Wird es grün, ohne dass jemand das Tag entfernt, schlägt der Lauf fehl.

**Preis.** Hinter playwright-bdd steht im Kern eine einzelne Person. Schläft das Projekt ein, bleiben die Feature-Dateien gültiges Gherkin und lassen sich mit Cucumber weiterverwenden, nur die Schritte müssten umgebaut werden. In einem Java-Team wäre Cucumber-JVM die naheliegende Wahl, am Vorgehen ändert das nichts.
