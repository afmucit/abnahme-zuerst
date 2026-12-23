---
id: REQ-KFZ-003
titel: Typklasse über den Typklassen-Dienst ermitteln
art: funktional
prioritaet: muss
status: freigegeben
version: 1.0
quelle: Fachbereich Kfz (simuliert)
issue: 3
---

## User Story

Als Interessent möchte ich nur die Schlüsselnummern meines Fahrzeugs (HSN/TSN) eingeben, damit ich die Typklasse nicht selbst suchen muss.

## Akzeptanzkriterien

- **AK-KFZ-003-01:** Für eine bekannte HSN/TSN übernimmt der Antrag die Typklasse vom Typklassen-Dienst.
- **AK-KFZ-003-02:** Antwortet der Dienst nicht innerhalb von 3 Sekunden, erscheint der Hinweis „Die Typklasse kann gerade nicht ermittelt werden. Bitte später erneut versuchen.“
- **AK-KFZ-003-03:** Für eine unbekannte HSN/TSN erscheint der Hinweis „Fahrzeug nicht gefunden“.
- **AK-KFZ-003-04:** Meldet der Dienst einen Fehler oder liefert er eine unbrauchbare Antwort, erscheint derselbe Hinweis wie bei AK-KFZ-003-02. Die eingegebenen Angaben bleiben erhalten.

## Schnittstellenvertrag

`GET /typklassen/{hsn}/{tsn}`

| Status | Antwort |
|---|---|
| 200 | `{ "typklasse": 15 }`, ganze Zahl von 10 bis 25 |
| 404 | Fahrzeug unbekannt |

Im Projekt antwortet statt des echten Dienstes ein Stub mit erfundenen Schlüsselnummern (`stubs/typklassen-dienst.mjs`).
