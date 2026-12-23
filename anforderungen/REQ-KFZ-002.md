---
id: REQ-KFZ-002
titel: Antrag absenden
art: funktional
prioritaet: muss
status: freigegeben
version: 1.0
quelle: Fachbereich Kfz (simuliert)
issue: 2
---

## User Story

Als Interessent möchte ich meinen Antrag online absenden, damit mein Versicherungsschutz ohne Papier beginnen kann.

## Akzeptanzkriterien

- **AK-KFZ-002-01:** Sind alle Pflichtangaben vollständig, wird der Antrag gespeichert und eine Antragsnummer angezeigt, zum Beispiel `KFZ-2026-000001`.
- **AK-KFZ-002-02:** Fehlt eine Pflichtangabe, steht der Hinweis „Bitte ausfüllen“ direkt am Feld und der Antrag wird nicht abgesendet.
- **AK-KFZ-002-03:** Bei mehr als 30.000 km Fahrleistung im Jahr gibt es online weder Beitrag noch Abschluss. Es erscheint der Hinweis „Bitte lassen Sie sich beraten“.

## In der Prüfung geklärt

| Frage | Antwort |
|---|---|
| Was sind die Pflichtangaben? | HSN, TSN, Alter, Schadenfreiheitsklasse und Fahrleistung. |
| Beginnt die laufende Nummer jedes Jahr neu? | Nein, sie läuft durch. Nur die Jahreszahl wechselt. |
