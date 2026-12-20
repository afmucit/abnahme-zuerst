---
id: REQ-KFZ-003
titel: Typklasse über den Typklassen-Dienst ermitteln
art: funktional
prioritaet: muss
status: entwurf
version: 0.1
quelle: Fachbereich Kfz-Produkt (fiktiv), Issue folgt
---

## User Story

Als Interessent möchte ich nur die Schlüsselnummern meines Fahrzeugs (HSN/TSN) eingeben, damit ich die Typklasse nicht selbst suchen muss.

## Akzeptanzkriterien (regelorientiert)

- **AK-KFZ-003-01:** Für eine bekannte HSN/TSN übernimmt der Antrag die Typklasse vom Typklassen-Dienst.
- **AK-KFZ-003-02:** Antwortet der Dienst nicht innerhalb von 3 Sekunden, erscheint der Hinweis „Die Typklasse kann gerade nicht ermittelt werden. Bitte später erneut versuchen.“
- **AK-KFZ-003-03:** Für eine unbekannte HSN/TSN erscheint der Hinweis „Fahrzeug nicht gefunden“.
- **AK-KFZ-003-04:** Liefert der Dienst eine unbrauchbare Antwort, bleibt der Antrag bedienbar und zeigt denselben Hinweis wie bei AK-KFZ-003-02.

## Hinweis

Der Typklassen-Dienst ist im Projekt ein Stub mit erfundenen Schlüsselnummern (z. B. HSN 9999, TSN TST). Teststufe: Systemintegrationstest.

## Offene Fragen

- *(werden in der Prüfung ergänzt)*
