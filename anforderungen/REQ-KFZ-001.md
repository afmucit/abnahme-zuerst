---
id: REQ-KFZ-001
titel: Jahresbeitrag berechnen
art: funktional
prioritaet: muss
status: freigegeben
version: 1.0
quelle: Fachbereich Kfz (simuliert)
issue: 1
---

## User Story

Als Interessent für eine Kfz-Versicherung möchte ich meinen Jahresbeitrag aus wenigen Angaben berechnen, damit ich Angebote vergleichen kann.

## Akzeptanzkriterien

- **AK-KFZ-001-01:** Der Grundbeitrag richtet sich nach der Typklasse: 10 bis 14 ergibt 300 €, 15 bis 19 ergibt 400 €, 20 bis 25 ergibt 500 €.
- **AK-KFZ-001-02:** Die Schadenfreiheitsklasse bestimmt den Anteil am Grundbeitrag: SF 0 zahlt 100 %, SF 1 bis 5 zahlt 80 %, SF 6 bis 15 zahlt 60 %, SF 16 bis 35 zahlt 40 %.
- **AK-KFZ-001-03:** Fahrer von 18 bis 24 Jahren zahlen 30 % Zuschlag, Fahrer von 70 bis 99 Jahren 15 %.
- **AK-KFZ-001-04:** Ein Alter unter 18 oder über 99 wird mit dem Hinweis „Bitte ein Alter zwischen 18 und 99 angeben“ abgelehnt.
- **AK-KFZ-001-05:** Bis 6.000 km Fahrleistung im Jahr gibt es 10 % Rabatt, bis 15.000 km weder Zuschlag noch Rabatt, bis 30.000 km 10 % Zuschlag.
- **AK-KFZ-001-06:** Grundbeitrag, SF-Anteil, Zuschläge und Rabatte werden miteinander multipliziert.
- **AK-KFZ-001-07:** Ändert sich nach der Berechnung eine Angabe, verschwindet der alte Jahresbeitrag, bis neu berechnet wird.

## In der Prüfung geklärt

| Frage | Antwort |
|---|---|
| Werden Zuschlag und Rabatt addiert oder multipliziert? | Multipliziert, daher AK-KFZ-001-06. |
| Welcher Beitrag gilt über 30.000 km? | Keiner. Über 30.000 km ist online Schluss, siehe AK-KFZ-002-03. |
| Was passiert mit dem angezeigten Beitrag, wenn man danach das Alter ändert? | Er verschwindet, daher AK-KFZ-001-07. |
