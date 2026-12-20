# Abnahme zuerst

**Akzeptanzkriterien des Fachbereichs werden vor dem Code zu ausführbaren Abnahmetests – nachweisbar bei jedem Commit.**

> Stand: Tag 1 von 7. Die Pipeline, die lebende Dokumentation und das GIF folgen in den nächsten Tagen.

## Was das Projekt zeigt

1. **Testprozess nach ISTQB:** Teststufen, Testbasis, Rückverfolgbarkeit von der Anforderung bis zum Testergebnis.
2. **Fachbereich und Test zusammen:** Anforderungen nach IREB, Akzeptanzkriterien als deutsches Gherkin, Abnahmetests vor dem Code (ATDD) – und ein Leitfaden, mit dem ich Fachbereiche schule.
3. **KI mit Freigabe:** Claude Code prüft und schlägt vor. Ein Mensch entscheidet, alles steht im KI-Protokoll.

## Der Weg einer Anforderung

1. Der Fachbereich erfasst eine Anforderung über das Formular **„Neue Anforderung“** (GitHub Issue).
2. Auf Wunsch schlägt ein KI-Assistent Klärungsfragen, Testfälle und einen Umsetzungsweg vor. Jede Rolle entscheidet über ihren Teil.
3. Anforderung und Gherkin-Szenarien kommen per **Pull Request**, der Fachbereich gibt per Review frei.
4. Das Szenario steht zuerst als **„erwartet rot“** im Hauptzweig, dann wird es durch die Umsetzung grün.
5. Die **lebende Dokumentation** zeigt Anforderung, Szenario und Ergebnis nebeneinander.

## Beispieldomäne (fiktiv)

Ein stark vereinfachter Online-Antrag für die Kfz-Haftpflicht der **Musterversicherung (fiktiv)**. Alle Tarife, Zahlen und Daten sind erfunden.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `anforderungen/` | Anforderungen als Dateien (Story, Kriterien, Status) |
| `features/` | Akzeptanzkriterien als deutsches Gherkin *(ab Tag 2)* |
| `docs/` | Testkonzept, Glossar, Leitfaden, Architekturentscheidungen |
| `.github/ISSUE_TEMPLATE/` | Formulare für Fachbereich und Fehler |

## Grenzen

Der Fachbereich ist simuliert. Automatisierte Akzeptanztests ersetzen keine Benutzerabnahme, deshalb gibt es pro Release eine kurze Abnahme von Hand (ISTQB 5.1.7).

---

*English summary: A small portfolio project showing acceptance-test-driven development with German Gherkin, Playwright and living documentation, following ISTQB and IREB. AI (Claude Code) suggests, humans decide.*
