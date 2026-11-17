# Interview INT-01 – anonymisiertes Auswertungsprotokoll

> Grundlage: persönlich geführtes Interview vom 17.11.2026. Antworten sprachlich gestrafft und sinngemäß wiedergegeben, **keine wörtlichen Zitate**. Die Themen „Kandidaten“ und „Offene Punkte“ sind **nachträgliche Auswertung mit ChatGPT**, keine Aussagen der befragten Person.

## Kopfdaten

- **ID:** INT-01
- **Datum / Dauer:** 17.11.2026 / 28 Minuten
- **Form:** persönlich
- **Nutzerrolle:** Teilnehmender
- **Erfahrung:** Teilnahme an drei Turnieren: Vereins-, lokales und Freundschaftsturnier
- **Interviewer / Protokoll:** Projektverfasser (selbst)
- **Tonaufnahme:** nein
- **Einwilligung zur anonymisierten Ablage:** ja
- **Member Checking:** Zusammenfassung am 17.11.2026 bestätigt (laut Interviewprotokoll)

## Antworten – sinngemäße Kurzfassung

### A – Rolle und Erfahrung

- **A1:** Teilnahme an drei Fußballturnieren im Vereins- und Freizeitbereich.
- **A2:** Drei Turniere.
- **A3:** Erlebte Größen: zweimal 4 Mannschaften und einmal 9 Mannschaften.

### B – Ablauf

- **B1:** Bei einem lokalen Turnier meldeten sich vier Mannschaften online mit Teamname und Spielerzahl an. Es wurde mit Hin- und Rückspiel gespielt: jedes Team absolvierte sechs Spiele zu je zehn Minuten. Anschließend gab es eine Siegerehrung.
- **B2:** Spielzeit mit Handytimer, Ergebnisse auf Papier.
- **B3:** Die Organisatoren notierten die Endergebnisse nach jedem Spiel.
- **B4:** Teilnehmende schätzten den Tabellenstand selbst. Die endgültige Tabelle wurde erst nach etwa zehn Minuten Auswertung bei der Siegerehrung bekannt gegeben.

### C – Probleme

- **C1:** Die befragte Person erinnerte sich an Unsicherheit über einen Endstand (5:0 oder 6:0); weitere konkrete Probleme wurden nicht sicher erinnert.
- **C2:** Ergebnisse können vergessen oder falsch erinnert werden, wenn sie nicht rechtzeitig notiert werden; die Person regte eine zeitnahe Erfassung an.
- **C3:** Manuelles Berechnen von Punkten und Tabellenständen dauert am längsten.

### D – Turnierregeln

- **D1:** Vorgeschlagener Bereich: mindestens 4, höchstens 10 Teams.
- **D2:** Auch fünf Mannschaften sind im Liga-Modus möglich; bei Hin- und Rückspiel wären es acht Spiele pro Team.
- **D3:** Bekannt sind Liga mit Hin- und Rückrunde sowie Gruppenphase mit anschließender K.-o.-Runde; Turniere können sich über mehrere Tage erstrecken.
- **D4:** Sieg 3 Punkte, Remis 1 Punkt, Niederlage 0 Punkte.
- **D5:** Als Möglichkeiten nannte die Person Tordifferenz oder ein Entscheidungsspiel mit Verlängerung/Elfmeterschießen; keine einheitliche Regel.
- **D6:** Korrekturen wurden nicht selbst beobachtet. Vermutet wurde eine Klärung zwischen Organisation und Schiedsrichter.
- **D7:** In kleineren Turnieren können Mannschaften hinzukommen oder wegfallen; Organisatoren passen dann Spielanzahl bzw. Modus an.
- **D8:** Bei Hobbyturnieren genügt meist die Spielerzahl. Bei offiziellen Turnieren werden Spieler erfasst und teils Einzelauszeichnungen vergeben.

### E – Nutzung und Qualität

- **E1:** Bevorzugt Smartphone und PC; eine installierbare App wäre wünschenswert, eine Website wurde als Alternative genannt.
- **E2:** Gewünscht sind Spielanzahl, Siege, Remis, Niederlagen, Tore, Gegentore und Punkte in der Übersicht.
- **E3:** Internetverfügbarkeit hängt vom Austragungsort ab; Mobilfunk kann, muss aber nicht verfügbar sein.
- **E4:** Nur den Endstand einzutragen sollte höchstens etwa eine Minute dauern; Spielerstatistiken würden mehr Zeit brauchen.
- **E5:** Die Übersicht soll die wichtigen Spiel- und Tabellenwerte klar zeigen.
- **E6:** Keine konkrete Datenschutzregel genannt; Speicherung für spätere Turniere wurde als mögliche Nutzung erwähnt.

### F – Wünsche und Prioritäten

- **F1:** Automatische Spielplanerstellung mit Berücksichtigung unterschiedlicher Turniermodi.

**F2 – 100-Dollar-Verteilung:**

| Funktionsbereich | Dollar |
|---|---:|
| Turnier anlegen | 15 |
| Mannschaften verwalten | 10 |
| Spielplan automatisch erzeugen | 20 |
| Ergebnisse eintragen und korrigieren | 10 |
| Tabelle automatisch berechnen | 20 |
| Daten bleiben nach dem Neuladen erhalten | 15 |
| Spielerinnen und Spieler je Mannschaft verwalten | 10 |
| **Summe** | **100** |

## Auswertung (analytische Ableitung, nicht Teil der Originalantworten)

### Use-Case-Kandidaten

- Turnier anmelden/anlegen und Mannschaften erfassen
- Liga-Spielplan mit Hin- und Rückrunde erzeugen
- Spielergebnis erfassen und gegebenenfalls korrigieren
- Tabellenstand nach jeder Ergebniseingabe anzeigen

### Beobachtete bzw. benannte Probleme

- Manuelle Auswertung verzögert die Bekanntgabe des Tabellenstands (B4, C3).
- Unklarer Spielstand durch unvollständige Ergebnisnotizen (C1–C2).
- Änderungen an der Mannschaftszahl können Planänderungen erfordern (D7).

### Verbesserungsideen

- Automatische Punkte- und Tabellenberechnung (C3, E2).
- Zeitnahe Eingabe von Toren/Ergebnissen (C2).
- Unterstützung unterschiedlicher Turnierformen als möglicher Ausbau (D3, F1).

### Anforderungskandidaten (noch nicht freigegeben)

| Nr. | Vorschlag | Art | Interviewquelle | Ziel-ID |
|---|---|---|---|---|
| K1 | Liga-Spielplan für eine festgelegte Mannschaftszahl und Hin-/Rückspiele erzeugen | funktional | INT-01: B1, D2, F1 | REQ offen |
| K2 | Ergebnisse je Spiel eingeben und bei Bedarf korrigieren | funktional | INT-01: B3, C1–C2, D6 | REQ offen |
| K3 | Punkte, Torwerte und Tabellenplätze automatisch berechnen | funktional | INT-01: B4, C3, E2 | REQ offen |
| K4 | Bei Punktgleichheit eine eindeutige, vorher festgelegte Sortierregel anwenden | funktional | INT-01: D5 | REQ offen |
| K5 | Tabellenwerte wie Spiele, Siege, Remis, Niederlagen, Tore und Punkte anzeigen | funktional | INT-01: E2, E5 | REQ offen |
| K6 | Die Eingabe eines einfachen Endstands soll in ungefähr einer Minute möglich sein | Qualität | INT-01: E4 | NFR offen |

### Begriffe fürs Glossar (sinngemäß abgeleitet)

| Begriff | Erklärung / Quelle |
|---|---|
| Hin- und Rückspiel | Zwei Spiele zwischen denselben Mannschaften, je ein Hin- und Rückspiel (B1). |
| Tordifferenz | Erzielte Tore abzüglich Gegentore (D5). |
| K.-o.-Runde | Verlierende Mannschaft scheidet aus; Siegerteam erreicht die nächste Runde (D3). |

### Offene Punkte und Unterschiede zwischen Interviews

- Turnierumfang: Diese Person schlägt maximal 10 Teams vor, INT-02 20 und INT-03 32.
- Tie-Breaker: Tordifferenz oder Entscheidungsspiel; eine verbindliche MatchDay-Regel fehlt.
- Verschiedene Turniermodi sind gewünscht, können aber außerhalb des geplanten MVP liegen.
- Smartphone-/App-Wunsch ist eine Nutzerpräferenz, keine bereits beschlossene Implementierung.

## Qualitätshinweis

Die Interviews liefern Nutzerwünsche, noch keine technische Freigabe. Umfang und definitive REQ-/NFR-/RB-IDs werden in der nachfolgenden Anforderungsanalyse festgelegt. Datenschutzannahmen aus Interviews werden nicht als Rechtsgrundlage übernommen.
