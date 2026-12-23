# ADR 002: Deutsch als Fachsprache, auch im Code

**Ausgangslage.** Der Fachbereich spricht von Typklasse, Schadenfreiheitsklasse und Fahrleistung. Im Code stehen dafür oft englische Übersetzungen, die jeder ein wenig anders wählt.

**Entscheidung.** Anforderungen, Szenarien, Testnamen und die Fachbegriffe im Code sind deutsch und werden so geschrieben wie im [Glossar](../glossar.md). Englisch bleibt, was Sprache und Framework vorgeben.

**Warum?** Für „Schadenfreiheitsklasse“ gibt es keine gute Übersetzung. Jeder Versuch wäre eine Stelle mehr, an der Fachbereich und Entwicklung aneinander vorbeireden. Gherkin bringt die deutschen Schlüsselwörter von Haus aus mit.

**Preis.** Für international besetzte Teams taugt das nicht. Außerdem brauchen deutsche Zahlen und Beträge eigene Parametertypen, weil Gherkin „10.000“ sonst als 10 versteht. Sie stehen in `tests/abnahme/schritte.ts`.
