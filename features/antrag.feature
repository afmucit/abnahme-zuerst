# language: de
@REQ-KFZ-002 @fail
Funktionalität: Antrag absenden
  Als Interessent
  möchte ich meinen Antrag online absenden,
  damit mein Versicherungsschutz ohne Papier beginnen kann.

  Grundlage:
    Angenommen ich habe alle Pflichtangaben gemacht

  Regel: Ein vollständiger Antrag wird angenommen

    @AK-KFZ-002-01
    Szenario: Vollständiger Antrag
      Wenn ich meinen Antrag absende
      Dann erhalte ich eine Antragsnummer

  Regel: Fehlt eine Pflichtangabe, wird der Antrag nicht abgesendet

    @AK-KFZ-002-02
    Szenariogrundriss: Fehlende Pflichtangabe
      Angenommen die Angabe <angabe> fehlt
      Wenn ich meinen Antrag absende
      Dann steht bei <angabe> der Hinweis „Bitte ausfüllen“
      Und es erscheint keine Antragsnummer

      Beispiele:
        | angabe                 |
        | HSN                    |
        | TSN                    |
        | Alter                  |
        | Schadenfreiheitsklasse |
        | Fahrleistung           |

  Regel: Über 30.000 km im Jahr gibt es keinen Online-Abschluss

    @AK-KFZ-002-03
    Szenario: Vielfahrer
      Angenommen ich fahre 30.001 km im Jahr
      Wenn ich meinen Antrag absende
      Dann sehe ich den Hinweis „Bitte lassen Sie sich beraten“
      Und es erscheint keine Antragsnummer
