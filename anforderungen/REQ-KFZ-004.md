---
id: REQ-KFZ-004
titel: Garagenrabatt
art: funktional
prioritaet: muss
status: freigegeben
version: 1.0
quelle: Fachbereich Kfz (simuliert)
issue: 6
---

## User Story

Als Interessent für eine Kfz-Versicherung möchte ich angeben, dass ich eine Garage habe, damit ich weniger Beitrag zahle.

## Akzeptanzkriterien

- **AK-KFZ-004-01:** Wer eine Garage angibt, bekommt 5 % Rabatt.
- **AK-KFZ-004-02:** Der Garagenrabatt wird mit Zuschlägen und anderen Rabatten multipliziert, nicht mit ihnen zusammengezählt.
- **AK-KFZ-004-03:** Die Garage ist keine Pflichtangabe. Wer nichts angibt, hat keine Garage.
- **AK-KFZ-004-04:** Am Feld steht, was zählt: Einzelgarage oder Tiefgarage, kein Carport.

## In der Prüfung geklärt

| Frage | Antwort |
|---|---|
| Der Rabatt wird mit dem Zuschlag „verrechnet“. Heißt das 500,00 € oder 494,00 € für 24 Jahre mit Garage? | 494,00 €. Es wird multipliziert wie in AK-KFZ-001-06, daher AK-KFZ-004-02. |
| Zählt ein Carport als Garage? | Nein, daher AK-KFZ-004-04. |
| Muss man die Garage angeben? | Nein, daher AK-KFZ-004-03. |
| Ab hier entstehen Bruchteile von Cent. Wie wird gerundet? | Kaufmännisch, das Kriterium AK-KFZ-R01-02 kommt zurück. |
