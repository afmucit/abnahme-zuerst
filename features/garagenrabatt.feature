# language: de
@REQ-KFZ-004
Funktionalität: Garagenrabatt
  Als Interessent für eine Kfz-Versicherung
  möchte ich angeben, dass ich eine Garage habe,
  damit ich weniger Beitrag zahle.

  Grundlage:
    Angenommen mein Fahrzeug hat die Typklasse 15
    Und ich bin 30 Jahre alt
    Und ich habe die Schadenfreiheitsklasse 0
    Und ich fahre 10.000 km im Jahr

  Regel: Wer eine Garage hat, zahlt 5 % weniger

    @AK-KFZ-004-01 @AK-KFZ-004-02 @fail
    Szenariogrundriss: Garagenrabatt mit und ohne Alterszuschlag
      Angenommen ich bin <alter> Jahre alt
      Und ich habe <garage> Garage
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag <beitrag> €

      Beispiele:
        | alter | garage | beitrag |
        | 30    | keine  | 400,00  |
        | 30    | eine   | 380,00  |
        | 24    | keine  | 520,00  |
        | 24    | eine   | 494,00  |

    @AK-KFZ-004-03
    Szenario: Keine Angabe zur Garage
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag 400,00 €

    @AK-KFZ-004-04 @fail
    Szenario: Ein Carport zählt nicht
      Angenommen ich habe keine Garage
      Wenn ich meinen Beitrag berechne
      Dann steht bei Garage der Hinweis „Einzelgarage oder Tiefgarage, kein Carport“

  Regel: Bruchteile von Cent werden kaufmännisch gerundet

    @AK-KFZ-R01-02 @fail
    Szenario: Aus 294,975 € werden 294,98 €
      Angenommen mein Fahrzeug hat die Typklasse 10
      Und ich bin 70 Jahre alt
      Und ich fahre 5.000 km im Jahr
      Und ich habe eine Garage
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag 294,98 €
