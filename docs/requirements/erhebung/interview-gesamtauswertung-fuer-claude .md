# MatchDay – Interview-Gesamtauswertung (Arbeitsgrundlage für Claude)

**Datum:** 17.11.2026  
**Quellen:** INT-01 (28 Min.; Teilnehmer), INT-02 (24 Min.; Teilnehmer und Organisator), INT-03 (22 Min.; Teilnehmer mit gelegentlicher Mitorganisation).  
**Methodik:** Drei persönliche, leitfadengestützte Interviews; Tonaufnahmen nein, Einwilligung zur anonymisierten Ablage ja. Member Checking am 17.11.2026 laut Einzelprotokollen bestätigt.  
**Transparenz:** Diese Auswertung ist eine nachträgliche, KI-unterstützte Verdichtung. Verbindliche Anforderungen und der Implementierungsumfang sind noch **nicht** festgelegt.

## Zentrale Beobachtungen

- **Manuelle Tabellenberechnung kostet Zeit.** INT-01 beschreibt Verzögerungen bis zur Siegerehrung, INT-02 und INT-03 wünschen automatische und nachvollziehbare Tabellenwerte.
- **Ergebnisse müssen zuverlässig erfasst werden.** INT-01 nennt einen strittigen Endstand; INT-02 berichtet von Diskussionen nach später Erfassung; INT-03 kennt Fehler bei Spielerereignissen auf offiziellen Spielberichten.
- **Spielplanerstellung ist zentral.** Für Freizeitturniere sind vor allem Jeder-gegen-jeden/Liga und zum Teil Hin- und Rückrunde relevant. INT-02 hebt faire Pausen bei fünf Teams hervor.
- **Die Nutzung sollte unkompliziert und auf verschiedenen Geräten möglich sein.** Alle drei Befragten sprechen Handy-/PC-/Tablet-Nutzung an; konkrete Plattform- oder App-Store-Wünsche sind Wünsche, nicht automatisch Teil des MVP.
- **Spielerstatistiken werden in Hobbyturnieren weniger benötigt.** INT-01/02 nennen häufig nur die Spieleranzahl, INT-03 beschreibt die differenziertere Datenerfassung in offiziellen Wettbewerben.

## 100-Dollar-Methode (arithmetischer Mittelwert aus 3 Interviews)

| Funktionsbereich | INT-01 | INT-02 | INT-03 | Durchschnitt ($) |
|---|---:|---:|---:|---:|
| Turnier anlegen | 15 | 14 | 15 | 14.7 |
| Mannschaften verwalten | 10 | 12 | 15 | 12.3 |
| Spielplan automatisch erzeugen | 20 | 20 | 15 | 18.3 |
| Ergebnisse eintragen und korrigieren | 10 | 14 | 10 | 11.3 |
| Tabelle automatisch berechnen | 20 | 23 | 20 | 21.0 |
| Daten bleiben nach dem Neuladen erhalten | 15 | 12 | 15 | 14.0 |
| Spielerinnen und Spieler je Mannschaft verwalten | 10 | 5 | 10 | 8.3 |
| **Summe** | **100** | **100** | **100** | **100,0** |

**Höchste Durchschnittswerte:** automatische Tabellenberechnung (21,0), automatische Spielplanerstellung (18,3). Die Daten basieren auf drei Personen und sind keine repräsentative Befragung. Die Interviewprioritäten ergänzen, aber ersetzen nicht die Vorgaben des Professors.

## Fachliche Übereinstimmungen

- 3/1/0-Punktesystem für Ligaspiele nennen alle drei (D4).
- Ungerade Teamzahlen sind im Liga-Modus grundsätzlich möglich (D2).
- Tabellenstände, Spiele, Punkte und Torwerte sollen verständlich sichtbar sein (E2/E5).

## Offene Konflikte / Entscheidungen für Requirements Engineering

1. **Mannschaftszahl:** Obergrenze wird mit 10 / 20 / 32 unterschiedlich eingeschätzt. Als MVP-Grenze eigenständig begründen.
2. **Punktgleichheit:** Tordifferenz / Entscheidungsspiel / Karten werden genannt. Klare, implementierbare Sortierregel definieren. Dabei „Torverhältnis“ begrifflich klären.
3. **Turniermodi:** Liga mit Hin-/Rückrunde vs. K.-o.- oder kombinierte Formate. Mehrere Modi bedeuten höheren Entwicklungsaufwand; MVP bisher auf einfache Liga begrenzt.
4. **Nachträgliche Teamänderung:** Regeln festlegen für Team entfernen/ergänzen nach erzeugtem Spielplan bzw. bereits erfassten Ergebnissen.
5. **Ergebniseingabe:** INT-01/02 nennen rund eine Minute; INT-03 für Hobbyturniere zwei bis vier Minuten. Konkrete messbare Qualitätsanforderung festlegen.
6. **Spieler-/Personendaten:** Rechtsgrundlage, Datensparsamkeit und Speicherung nicht aus Aussagen der Interviewten ableiten. Kleine Hobbyturniere benötigen oft keine Namens-/Kartenstatistik.
7. **Internet & Geräte:** Es besteht nicht an jedem Spielort zuverlässiges WLAN. Welche Geräte und Offline-Nutzung ein MVP tatsächlich unterstützt, als bewusste Entscheidung dokumentieren.
8. **INT-03 D3:** Nicht separat beantwortet; K.-o.-Modus nur aus B1 belegt.

## Für die Weiterarbeit

Claude soll anhand der Einzelprotokolle und dieser Zusammenfassung Produktvision, Stakeholder, User Stories, überprüfbare REQ-/NFR-/RB-Anforderungen und Priorisierung **als Entwürfe** erstellen. Quelle jeder Ableitung: INT-01/02/03 mit Fragecode. Die Entscheidung über Must/Should/Could liegt beim Projektverfasser anhand der Aufgabenstellung und des Zeitbudgets.
