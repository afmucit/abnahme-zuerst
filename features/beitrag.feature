# language: de
@REQ-KFZ-001 @fail
Funktionalität: Jahresbeitrag berechnen
  Als Interessent für eine Kfz-Versicherung
  möchte ich meinen Jahresbeitrag aus wenigen Angaben berechnen,
  damit ich Angebote vergleichen kann.

  Grundlage:
    Angenommen mein Fahrzeug hat die Typklasse 15
    Und ich bin 40 Jahre alt
    Und ich habe die Schadenfreiheitsklasse 0
    Und ich fahre 10.000 km im Jahr

  Regel: Der Grundbeitrag richtet sich nach der Typklasse

    @AK-KFZ-001-01
    Szenariogrundriss: Grundbeitrag je Typklasse
      Angenommen mein Fahrzeug hat die Typklasse <typklasse>
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag <beitrag> €

      Beispiele:
        | typklasse | beitrag |
        | 14        | 300,00  |
        | 15        | 400,00  |
        | 20        | 500,00  |

  Regel: Wer länger schadenfrei fährt, zahlt weniger

    @AK-KFZ-001-02
    Szenariogrundriss: Anteil je Schadenfreiheitsklasse
      Angenommen ich habe die Schadenfreiheitsklasse <sf>
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag <beitrag> €

      Beispiele:
        | sf | beitrag |
        | 0  | 400,00  |
        | 1  | 320,00  |
        | 6  | 240,00  |
        | 16 | 160,00  |

  Regel: Junge und ältere Fahrer zahlen einen Zuschlag

    @AK-KFZ-001-03
    Szenariogrundriss: Zuschlag nach Alter
      Angenommen ich bin <alter> Jahre alt
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag <beitrag> €

      Beispiele:
        | alter | beitrag |
        | 24    | 520,00  |
        | 25    | 400,00  |
        | 70    | 460,00  |

    @AK-KFZ-001-04
    Szenariogrundriss: Ungültiges Alter
      Angenommen ich bin <alter> Jahre alt
      Wenn ich meinen Beitrag berechne
      Dann sehe ich den Hinweis „Bitte ein Alter zwischen 18 und 99 angeben“
      Und es erscheint kein Jahresbeitrag

      Beispiele:
        | alter |
        | 17    |
        | 100   |

  Regel: Wer weniger fährt, zahlt weniger

    @AK-KFZ-001-05
    Szenariogrundriss: Rabatt und Zuschlag nach Fahrleistung
      Angenommen ich fahre <km> km im Jahr
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag <beitrag> €

      Beispiele:
        | km     | beitrag |
        | 6.000  | 360,00  |
        | 15.000 | 400,00  |
        | 30.000 | 440,00  |

  Regel: Alle Zuschläge und Rabatte werden multipliziert

    @AK-KFZ-001-06
    Szenario: Junger Wenigfahrer mit Schadenfreiheitsklasse 3
      Angenommen ich bin 24 Jahre alt
      Und ich habe die Schadenfreiheitsklasse 3
      Und ich fahre 5.000 km im Jahr
      Wenn ich meinen Beitrag berechne
      Dann beträgt mein Jahresbeitrag 374,40 €

  Regel: Ein alter Beitrag bleibt nicht stehen

    @AK-KFZ-001-07
    Szenario: Angabe nach der Berechnung ändern
      Angenommen ich habe meinen Beitrag berechnet
      Wenn ich mein Alter auf 24 ändere
      Dann erscheint kein Jahresbeitrag
