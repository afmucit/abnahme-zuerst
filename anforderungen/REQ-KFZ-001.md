---
id: REQ-KFZ-001
titel: Jahresbeitrag berechnen
art: funktional
prioritaet: muss
status: entwurf
version: 0.1
quelle: Fachbereich Kfz-Produkt (fiktiv), Issue folgt
---

## User Story

Als Interessent für eine Kfz-Versicherung möchte ich meinen Jahresbeitrag aus wenigen Angaben berechnen, damit ich Angebote vergleichen kann.

## Akzeptanzkriterien (regelorientiert)

- **AK-KFZ-001-01:** Der Grundbeitrag richtet sich nach der Typklasse: 10–14 ergibt 300 €, 15–19 ergibt 400 €, 20–25 ergibt 500 €.
- **AK-KFZ-001-02:** Die Schadenfreiheitsklasse bestimmt den Anteil am Grundbeitrag: SF 0 100 %, SF 1–5 80 %, SF 6–15 60 %, SF 16–35 40 %.
- **AK-KFZ-001-03:** Fahrer von 18 bis 24 Jahren zahlen 30 % Zuschlag, Fahrer von 70 bis 99 Jahren 15 % Zuschlag.
- **AK-KFZ-001-04:** Ein Alter unter 18 oder über 99 wird mit dem Hinweis „Bitte ein Alter zwischen 18 und 99 angeben“ abgelehnt.
- **AK-KFZ-001-05:** Fahrleistung bis 6.000 km im Jahr ergibt 10 % Rabatt, bis 15.000 km keinen Zu- oder Abschlag, bis 30.000 km 10 % Zuschlag.

## Beispiele

| Typklasse | SF | Alter | Fahrleistung | Jahresbeitrag |
|---|---|---|---|---|
| 15 | 0 | 24 | 10.000 km | 520,00 € |
| 15 | 0 | 25 | 10.000 km | 400,00 € |

## Offene Fragen

- *(werden in der Prüfung ergänzt)*
