---
id: REQ-KFZ-R01
titel: Beträge und Zahlen im deutschen Format
art: randbedingung
prioritaet: muss
status: freigegeben
version: 1.1
quelle: Fachbereich Kfz (simuliert)
issue: 5
---

## Anforderung

Beträge und Zahlen folgen der deutschen Schreibweise.

## Akzeptanzkriterien

- **AK-KFZ-R01-01:** Beträge stehen in Euro mit Dezimalkomma und zwei Nachkommastellen, zum Beispiel 520,00 €.
- **AK-KFZ-R01-03:** Die Fahrleistung darf mit oder ohne Tausenderpunkt eingegeben werden. 10.000 und 10000 sind dieselbe Zahl.

## In der Prüfung geklärt

| Frage | Antwort |
|---|---|
| Wann wird gerundet? | Kaufmännisch auf ganze Cent, einmal am Ende der Berechnung (AK-KFZ-R01-02). Zurückgestellt: Kein Tarifmerkmal erzeugt heute Bruchteile von Cent, das Kriterium wäre nicht prüfbar. Es kommt mit der ersten Regel zurück, die welche erzeugt. |
