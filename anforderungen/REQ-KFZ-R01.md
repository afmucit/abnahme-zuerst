---
id: REQ-KFZ-R01
titel: Beträge und Zahlen im deutschen Format
art: randbedingung
prioritaet: muss
status: in-test
version: 1.2
quelle: Fachbereich Kfz (simuliert)
issue: 5
---

## Anforderung

Beträge und Zahlen folgen der deutschen Schreibweise.

## Akzeptanzkriterien

- **AK-KFZ-R01-01:** Beträge stehen in Euro mit Dezimalkomma und zwei Nachkommastellen, zum Beispiel 520,00 €.
- **AK-KFZ-R01-02:** Der Jahresbeitrag wird einmal am Ende der Berechnung kaufmännisch auf ganze Cent gerundet. Aus 294,975 € werden 294,98 €.
- **AK-KFZ-R01-03:** Die Fahrleistung darf mit oder ohne Tausenderpunkt eingegeben werden. 10.000 und 10000 sind dieselbe Zahl.

## In der Prüfung geklärt

| Frage | Antwort |
|---|---|
| Wann wird gerundet? | Einmal am Ende. Das Kriterium AK-KFZ-R01-02 war bis Version 1.1 zurückgestellt, weil es erst mit dem Garagenrabatt (REQ-KFZ-004) Bruchteile von Cent gibt. |
