# Testkonzept

Gliederung nach dem Testplan in ISTQB CTFL 4.0, Abschnitt 5.1.1.

## 1. Kontext

**Testobjekt** ist der Online-Antrag der Musterversicherung (fiktiv), eine Webanwendung. Getestet werden die funktionalen Anforderungen, die der Fachbereich definiert.

**Nicht getestet** werden nicht-funktionale Eigenschaften wie Sicherheit (Security Testing) und Performance (Last- und Performancetests). Einzige Ausnahme ist die Barrierefreiheit: Wer Verbrauchern Verträge online anbietet, muss das seit dem 28. Juni 2025 barrierefrei tun (BFSG § 1 Abs. 3 Nr. 5). Deshalb steht sie als [REQ-KFZ-Q01](../anforderungen/REQ-KFZ-Q01.md) in den Anforderungen.

**Testbasis** sind die Anforderungen mit ihren Akzeptanzkriterien, das [Glossar](glossar.md) und der Schnittstellenvertrag zum Typklassen-Dienst in [REQ-KFZ-003](../anforderungen/REQ-KFZ-003.md).

**Testziele**

- Der Jahresbeitrag stimmt auf den Cent.
- Kein Antrag geht verloren, keiner kommt doppelt an.
- Zu jedem Muss-Kriterium gibt es einen Test, und das lässt sich jederzeit nachweisen.

## 2. Annahmen und Einschränkungen

- Den Fachbereich gibt es hier nur als Rolle. Fragen und Antworten sind trotzdem festgehalten, in den Anforderungen unter „In der Prüfung geklärt“ und beim Garagenrabatt auch als Gespräch im [Issue](https://github.com/afmucit/abnahme-zuerst/issues/6).
- Den Typklassen-Dienst spielt ein Stub. Er kann auch trödeln, abstürzen und Unsinn antworten. Ob sich der echte Dienst an den Vertrag hält, zeigt erst ein Test in dessen Testumgebung.
- Einen eigenen Komponentenintegrationstest gibt es nicht. Prüfung, Dienst und Tarif hängen in einem einzigen Ablauf zusammen, und den decken die Systemintegrationstests ab.
- Eine Person übernimmt mehrere Rollen, das kostet Unabhängigkeit (ISTQB 1.5.3). In einem Team würde niemand die eigenen Szenarien freigeben. GitHub lässt das bei Pull Requests auch nicht zu, deshalb steht die Freigabe des Garagenrabatts als Kommentar im Issue.

## 3. Rollen

| Rolle | Aufgabe |
|---|---|
| Fachbereich (simuliert) | stellt Anforderungen, beantwortet Fragen, gibt Szenarien frei, nimmt ab |
| Requirements Engineering | formuliert Kriterien, pflegt Glossar und Versionen |
| Testmanagement | Testkonzept, Risiken, Fortschritt, Abschlussbericht |
| Test | Szenarien, System- und Systemintegrationstests, explorative Sitzungen |
| Entwicklung | Code und Komponententests |

Claude Code arbeitet allen Rollen zu und schlägt Fragen, Testfälle und Code vor. Entscheiden und freigeben darf es nicht. Was vorgeschlagen und was daraus wurde, steht im [KI-Protokoll](ki-protokoll.md).

## 4. Kommunikation

| Worum es geht | Wo |
|---|---|
| Neue Anforderung, Rückfragen, Antworten | Issue „Neue Anforderung“ |
| Freigabe der Szenarien | Pull Request „Spezifikation“ |
| Freigabe der Umsetzung | Pull Request „Umsetzung“ |
| Fehler | Issue „Fehler melden“ mit den Feldern nach ISTQB 5.5 |
| Teststand für alle | [lebende Dokumentation](https://afmucit.github.io/abnahme-zuerst/), nach jeder Änderung neu erzeugt |
| Testfortschritt | Zusammenfassung in jedem Pipeline-Lauf |
| Testabschluss | [Testabschlussbericht](abnahme/testabschlussbericht.md) vor jedem Release |

## 5. Risiken

Je höher die Stufe, desto früher und gründlicher wird getestet (ISTQB 5.2).

| Risiko | Eintritt | Auswirkung | Stufe | Maßnahme |
|---|---|---|---|---|
| Fachbereich und Entwicklung verstehen eine Regel verschieden | hoch | hoch | hoch | Beispiele mit Beträgen vor dem Code, Freigabe durch den Fachbereich |
| Falscher Jahresbeitrag | mittel | hoch | hoch | alle Grenzwerte als Komponententest, Rechnung ohne Fließkommazahlen, Mutationstests |
| Ein KI-Vorschlag wird ungeprüft übernommen | mittel | hoch | hoch | Entscheidung mit Begründung im KI-Protokoll, Haken im Pull Request |
| Antrag geht verloren oder kommt doppelt an | gering | hoch | mittel | Tests für Speichern, Doppelklick und leere Anfragen |
| Typklassen-Dienst fällt aus oder antwortet falsch | mittel | mittel | mittel | Systemintegrationstests mit Zeitüberschreitung, Serverfehler und unbrauchbaren Antworten |
| Antragsstrecke ist nicht barrierearm | mittel | mittel | mittel | axe und Tastaturtest in drei Browsern, dazu eine Prüfung von Hand |

## 6. Testvorgehen

### 6.1 Teststufen

| Stufe | Welche Frage sie beantwortet | Werkzeug |
|---|---|---|
| Komponententest | Rechnet der Tarif an jeder Grenze richtig? | Vitest |
| Systemtest | Funktioniert die ganze Strecke, in jedem Browser und auch ohne Maus? | Playwright, axe |
| Systemintegrationstest | Was passiert, wenn der Typklassen-Dienst antwortet, trödelt oder ausfällt? | Playwright mit Stub |
| Abnahmetest | Bekommt der Fachbereich, was er freigegeben hat? | Gherkin, Playwright |

Ein Grenzwert wird auf der untersten Stufe geprüft, auf der er auffallen kann. Im Abnahmetest stehen nur die Beispiele, die der Fachbereich lesen soll. So bleibt es bei wenigen langsamen Browsertests (Testpyramide, ISTQB 5.1.6).

Automatisierte Abnahmetests ersetzen keine Abnahme durch Menschen (ISTQB 5.1.7). Vor einem Release gibt es deshalb eine explorative Sitzung nach [Charter](abnahme/charter-1.0.md).

### 6.2 Statischer Test und Testarten

Einiges findet man, ohne etwas auszuführen (ISTQB 3.1). Anforderungen werden vor der Umsetzung auf Lücken und Widersprüche geprüft, Änderungen am Code im Pull Request gelesen, Format und Typen prüft die Pipeline. [Issue 12](https://github.com/afmucit/abnahme-zuerst/issues/12) fiel beim Lesen auf, nicht in einem Testlauf.

Ausgeführt werden funktionale Tests und Tests der Barrierefreiheit: der automatisch prüfbare Teil von WCAG 2.1 AA und die Bedienung mit der Tastatur. Bei jeder Änderung laufen alle Tests als Regressionstest. Zu jedem behobenen Fehler gehört ein Bestätigungstest, der vor der Korrektur rot war, zum Beispiel bei [Issue 8](https://github.com/afmucit/abnahme-zuerst/issues/8).

### 6.3 Testverfahren

| Verfahren | Beispiel |
|---|---|
| Äquivalenzklassen | Typklasse 10 bis 14, 15 bis 19, 20 bis 25 |
| Grenzwertanalyse | Alter 17 und 18, 24 und 25, 69 und 70, 99 und 100 |
| Entscheidungstabelle | mit und ohne Garage, mit und ohne Alterszuschlag: vier Fälle |
| Exploratives Testen | Was ändert sich an der Bedienung durch das neue Feld „Garage“? Dabei fiel Issue 8 auf |

### 6.4 Eintritts- und Endekriterien

Eine Anforderung geht in die Entwicklung (*Definition of Ready*), wenn

- jede Regel ein Beispiel mit Werten und ein Gegenbeispiel hat,
- keine Frage aus der Prüfung offen ist,
- der Fachbereich die Szenarien freigegeben hat und sie „erwartet rot“ im Hauptzweig stehen.

Eine Anforderung ist fertig (*Definition of Done*), wenn

- alle Tests grün sind und kein Szenario mehr als „erwartet rot“ markiert ist,
- jedes Muss-Kriterium einen Test und jeder Test ein Kriterium hat, beides prüft die Pipeline,
- die Komponententests mindestens 90 % der Mutanten finden (6.5),
- kein Fehler mit hohem Schweregrad offen ist,
- die KI-Anteile durchgesehen sind.

### 6.5 Metriken

Die lebende Dokumentation zeigt Kriterien mit bestandenem Test, Ergebnisse je Teststufe, noch „erwartet rote“ Szenarien und Kriterien ohne Test. Offene Fehler stehen in den Issues.

Zeilenabdeckung fehlt mit Absicht. Sie sagt, welcher Code gelaufen ist, aber nicht, ob jemand das Ergebnis geprüft hat. Das zeigen Mutationstests: Stryker baut Fehler in Tarif und Eingabeprüfung ein, macht zum Beispiel aus „unter 25“ ein „bis 25“, und die Komponententests müssen es merken. Finden sie weniger als 90 %, wird die Pipeline rot.

### 6.6 Testdaten und Umgebung

Alle Daten sind erfunden und stehen in `tests/testdaten.ts`. Jeder Test bringt seine Daten mit und hängt von keinem anderen ab.

Browsertests laufen in Chromium, die Systemtests zusätzlich in Firefox und WebKit. Maßgeblich ist die Pipeline auf Linux. Wiederholungen sind abgeschaltet: Ein Test, der nur manchmal grün ist, soll auffallen. Auf dem Mac gehen Klicks in WebKit ins Leere, solange der Bildschirm aus ist. Das sieht nach vielen Fehlern aus, ist aber die Umgebung.

## 7. Aufwand und Zeitplan

Die Reihenfolge folgt den Risiken: erst Beitrag und Antrag, dann der Typklassen-Dienst, dann die Barrierefreiheit. Jede Anforderung läuft einzeln von der Spezifikation bis zum grünen Abnahmetest durch, deshalb ist der Hauptzweig jederzeit lieferbar. Wird die Zeit knapp, fallen Soll- und Kann-Anforderungen weg, nicht die Tests einer Muss-Anforderung.
