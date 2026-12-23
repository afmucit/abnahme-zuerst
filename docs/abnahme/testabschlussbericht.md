# Testabschlussbericht zu Version 1.0 (Entwurf)

Stand 23.12.2026, Commit [3a6e9f5](https://github.com/afmucit/abnahme-zuerst/commit/3a6e9f5). Gliederung nach ISTQB CTFL 4.0, Abschnitt 5.3.2.

## 1. Zusammenfassung

Alle 23 Akzeptanzkriterien sind getestet, alle 144 Tests sind bestanden. Zwei Fehler wurden gefunden und behoben, offen ist keiner. Aus Sicht der automatisierten Tests spricht nichts gegen Version 1.0. Es fehlen noch die [Abnahme von Hand](charter-1.0.md) und die Durchsicht der KI-Anteile. Bis dahin bleibt dieser Bericht ein Entwurf.

## 2. Bewertung nach dem Testkonzept

| Endekriterium | Stand |
|---|---|
| Alle Tests grün, kein Szenario mehr „erwartet rot“ | erfüllt |
| Jedes Muss-Kriterium hat einen Test, jeder Test ein Kriterium | erfüllt |
| Komponententests finden mindestens 90 % der Mutanten | erfüllt |
| Kein Fehler mit hohem Schweregrad offen | erfüllt |
| KI-Anteile durchgesehen | offen |
| Explorative Sitzung nach Charter | offen |

## 3. Ergebnisse

| Stufe | Tests | bestanden |
|---|---|---|
| Komponententest | 69 | 69 |
| Systemtest (12 Tests in drei Browsern) | 36 | 36 |
| Systemintegrationstest | 8 | 8 |
| Abnahmetest | 31 | 31 |

Die Mutationstests haben 143 Fehler eingebaut, die Komponententests haben alle gefunden. Im ersten Lauf waren es noch 138 von 144. Mit einem der sechs unbemerkten Fehler wäre „2e1“ als Alter 20 durchgegangen.

| Fehler | Schweregrad | Gefunden durch | Stand |
|---|---|---|---|
| [Issue 8](https://github.com/afmucit/abnahme-zuerst/issues/8): Nach dem Berechnen mit der Tastatur ist der Fokus weg | mittel | exploratives Testen | behoben, Bestätigungstest grün |
| [Issue 12](https://github.com/afmucit/abnahme-zuerst/issues/12): Wer während der Berechnung etwas ändert, sieht den Beitrag zu den alten Angaben | hoch | Review des Codes | behoben, Bestätigungstest grün |

## 4. Abweichungen vom Testkonzept

Die Rundung auf ganze Cent (AK-KFZ-R01-02) war zunächst zurückgestellt. Ohne Garagenrabatt gibt es im ganzen Tarif keinen Beitrag mit Bruchteilen von Cent, also auch nichts zu testen. Seit REQ-KFZ-004 ist sie dabei.

## 5. Hindernisse

Auf dem Mac waren zwischendurch sechs Systemtests in WebKit rot. Ursache war der ausgeschaltete Bildschirm, dann gehen dort Klicks ins Leere. In der Pipeline trat das nie auf.

## 6. Restrisiken

- Der Typklassen-Dienst war immer ein Stub. Vor einem echten Einsatz braucht es einen Test in seiner Testumgebung.
- Sicherheit und Last sind nicht geprüft.
- axe findet nur einen Teil der Barrieren. Wie gut der Antrag mit Bildschirmvorlesen bedienbar ist, zeigt erst die Abnahme von Hand.
- Anträge landen in einer Datei. Für eine Vorführung reicht das, für den Betrieb nicht.

## 7. Erkenntnisse

- Exploratives Testen lohnt sich auch dort, wo schon ein automatisierter Test läuft. Der Tastaturtest drückte Enter im Feld „Fahrleistung“ und nie auf dem Knopf. Deshalb blieb Issue 8 unbemerkt.
- Issue 12 fiel beim Lesen des Codes auf, nicht beim Ausführen. Eine Berechnung dauert sonst nur Millisekunden, kein Testlauf wäre zufällig in diese Lücke geraten. Der Bestätigungstest hält die Anfrage deshalb an.
- „5 % Rabatt“ klingt eindeutig. Erst beim Rechnen mit einem Beispiel kamen zwei Beträge heraus, 500,00 € und 494,00 €.
- Alle sechs Lücken steckten in Code, den die Tests schon ausführten. Eine Zeilenabdeckung hätte sie nicht gezeigt.
