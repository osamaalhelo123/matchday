# Interview INT-03 – anonymisiertes Auswertungsprotokoll

> Grundlage: persönlich geführtes Interview vom 17.11.2026. Antworten sprachlich gestrafft und sinngemäß wiedergegeben, **keine wörtlichen Zitate**. Die Themen „Kandidaten“ und „Offene Punkte“ sind **nachträgliche Auswertung mit ChatGPT**, keine Aussagen der befragten Person.

## Kopfdaten

- **ID:** INT-03
- **Datum / Dauer:** 17.11.2026 / 22 Minuten
- **Form:** persönlich
- **Nutzerrolle:** Teilnehmender (zeitweise bei Kurs-Turnieren mitorganisiert)
- **Erfahrung:** Teilnahme an etwa fünf Vereins- und Hobbyturnieren
- **Interviewer / Protokoll:** Projektverfasser (selbst)
- **Tonaufnahme:** nein
- **Einwilligung zur anonymisierten Ablage:** ja
- **Member Checking:** Zusammenfassung am 17.11.2026 bestätigt (laut Interviewprotokoll)

## Antworten – sinngemäße Kurzfassung

### A – Rolle und Erfahrung

- **A1:** Mehrfache Turnierteilnahme; einzelne Turniere im Fußballkurs wurden mitgeleitet.
- **A2:** Fünf Turniere.
- **A3:** Vereinsturniere etwa 8–12 Teams, Hobbyturniere meistens 4–5 Teams.

### B – Ablauf

- **B1:** Bei einem größeren Vereinsturnier mit geschätzt 16 Teams wurde über rund einen Monat im K.-o.-System gespielt: Auslosung, Achtel-, Viertel-, Halbfinale und Finale.
- **B2:** Spielplan und Turnierdaten wurden über eine Fußball-Website verwaltet.
- **B3:** Verantwortliche übertrugen Schiedsrichterberichte nach Spielende in das Online-System.
- **B4:** Teilnehmende konnten Spielrunden, Ergebnisse und weitere Turnierinformationen online einsehen.

### C – Probleme

- **C1:** Die Person erinnerte sich an keine größeren organisatorischen Probleme.
- **C2:** Gelegentlich werden Tor- oder Kartenereignisse versehentlich dem falschen Spieler zugeordnet.
- **C3:** Daten nach Spielen eintragen und Tabellen aktualisieren kostet Zeit.

### D – Turnierregeln

- **D1:** Vorgeschlagener Bereich: mindestens 4, höchstens 32 Teams.
- **D2:** Im Liga-Modus ist eine ungerade Teamzahl unproblematisch; K.-o.-Runden erfordern besondere Planung.
- **D3:** Nicht separat beantwortet. K.-o.-Turnier in B1 beschrieben; Liga-/Gruppenaspekte in D4 erwähnt.
- **D4:** Liga/Gruppenphase: 3 Punkte für Sieg, 1 für Remis, 0 für Niederlage; K.-o.-Spiele entscheiden über Weiterkommen.
- **D5:** Als Kriterien wurden Torverhältnis und, bei erneutem Gleichstand, weniger gelbe/rote Karten genannt. Die genaue Berechnung von „Torverhältnis“ blieb offen.
- **D6:** Ergebniskorrekturen sind selten; Eintrag erfolgt in der Regel anhand des abschließenden Schiedsrichterberichts.
- **D7:** Ausfälle sind möglicherweise durch Disqualifikation denkbar; keine konkrete Handhabung bekannt.
- **D8:** Bei offiziellen Turnieren werden Spielernamen, Einsätze, Tore sowie Kartenereignisse erfasst.

### E – Nutzung und Qualität

- **E1:** Handy, Tablet und PC sollten grundsätzlich genutzt werden können.
- **E2:** Bei Online-Turnieren sind Spielplan, Tabelle, Ergebnisse und Punkte abrufbar.
- **E3:** WLAN ist nicht überall verfügbar; Mobilfunk wird als mögliche Alternative vermutet.
- **E4:** Für ein kleines Hobbyturnier hält die Person zwei bis vier Minuten je Ergebniserfassung für akzeptabel; größere Turniere können mehr Zeit benötigen.
- **E5:** Wichtige Angaben sind Tore, Tabellenplatz, bisherige Ergebnisse sowie Siege/Remis/Niederlagen.
- **E6:** Die Person beschreibt die öffentlich einsehbare Historie von Vereinsdaten; keine eigene rechtliche Bewertung der Datenverarbeitung.

### F – Wünsche und Prioritäten

- **F1:** Automatische Tabellenberechnung.

**F2 – 100-Dollar-Verteilung:**

| Funktionsbereich | Dollar |
|---|---:|
| Turnier anlegen | 15 |
| Mannschaften verwalten | 15 |
| Spielplan automatisch erzeugen | 15 |
| Ergebnisse eintragen und korrigieren | 10 |
| Tabelle automatisch berechnen | 20 |
| Daten bleiben nach dem Neuladen erhalten | 15 |
| Spielerinnen und Spieler je Mannschaft verwalten | 10 |
| **Summe** | **100** |

## Auswertung (analytische Ableitung, nicht Teil der Originalantworten)

### Use-Case-Kandidaten

- K.-o.-Spielrunden und Begegnungen anzeigen
- Spielberichte und Ergebnisse erfassen
- Aktuellen Tabellen- oder Turnierstand abrufen
- Ergebnis- und Verlaufsdaten darstellen

### Beobachtete bzw. benannte Probleme

- Fehlzuordnung von Toren oder Karten zu Spielern im Spielbericht (C2).
- Manuelle Dateneingabe und Aktualisierung nach Spielen kann aufwendig sein (C3).
- Für Team-Ausfälle wurde kein konkreter Ablauf genannt (D7).

### Verbesserungsideen

- Ergebnisse und Tabelleninformationen leicht zugänglich anzeigen (E1, E2, E5).
- Dateneingabe und Aktualisierung möglichst unkompliziert gestalten (C3).
- Spieler- und Kartenstatistiken ggf. für spätere Ausbaustufe berücksichtigen (C2, D8).

### Anforderungskandidaten (noch nicht freigegeben)

| Nr. | Vorschlag | Art | Interviewquelle | Ziel-ID |
|---|---|---|---|---|
| K1 | Ergebnisse und Turnierstand verständlich anzeigen | funktional | INT-03: B4, E2, E5 | REQ offen |
| K2 | Punkte und Tabellenplatz aus Ergebnissen automatisch berechnen | funktional | INT-03: C3, F1 | REQ offen |
| K3 | Ergebniseingaben auf verschiedenen Bildschirmgrößen bedienbar machen | Qualität | INT-03: E1 | NFR offen |
| K4 | Für Ligaspiele die 3/1/0-Punkteregel verwenden | funktional | INT-03: D4 | REQ offen |
| K5 | Die Regeln zur Sortierung bei Punktgleichheit eindeutig dokumentieren | Randbedingung / Regel | INT-03: D5 | RB/REQ offen |
| K6 | Eine Ergebniseingabe im Hobbyturnier soll in wenigen Minuten möglich sein | Qualität | INT-03: E4 | NFR offen |

### Begriffe fürs Glossar (sinngemäß abgeleitet)

| Begriff | Erklärung / Quelle |
|---|---|
| K.-o.-System | Siegerteam erreicht die nächste Runde; im Beispiel Achtel- bis Finalrunde (B1). |
| Spielbericht | Dokument des Schiedsrichters mit Angaben zum Spiel, das später übertragen wird (B3). |
| Torverhältnis | Genanntes Wertungskriterium bei Gleichstand; genaue Formel blieb unklar (D5). |

### Offene Punkte und Unterschiede zwischen Interviews

- D3 wurde nicht separat beantwortet; kein erfundener Wert ergänzt.
- „Torverhältnis“ ist nicht eindeutig; Verhältnis und Differenz dürfen nicht ohne Klärung gleichgesetzt werden.
- Als letztes Kriterium nennt INT-03 Karten; INT-01/02 erwähnen Entscheidungsspiel bzw. Tordifferenz.
- Akzeptierte Dauer für Ergebniseingabe liegt hier bei 2–4 Minuten gegenüber ca. 1 Minute in INT-01/02.
- Spielerstatistiken betreffen eher offizielle Wettbewerbe und stehen in Spannung zum kleinen Hobby-MVP.

## Qualitätshinweis

Die Interviews liefern Nutzerwünsche, noch keine technische Freigabe. Umfang und definitive REQ-/NFR-/RB-IDs werden in der nachfolgenden Anforderungsanalyse festgelegt. Datenschutzannahmen aus Interviews werden nicht als Rechtsgrundlage übernommen.
