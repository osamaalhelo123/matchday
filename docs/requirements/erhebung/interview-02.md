# Interview INT-02 – anonymisiertes Auswertungsprotokoll

> Grundlage: persönlich geführtes Interview vom 17.11.2026. Antworten sprachlich gestrafft und sinngemäß wiedergegeben, **keine wörtlichen Zitate**. Die Themen „Kandidaten“ und „Offene Punkte“ sind **nachträgliche Auswertung mit ChatGPT**, keine Aussagen der befragten Person.

## Kopfdaten

- **ID:** INT-02
- **Datum / Dauer:** 17.11.2026 / 24 Minuten
- **Form:** persönlich
- **Nutzerrolle:** Teilnehmender und Organisator
- **Erfahrung:** Turnierteilnahme und Organisation von Fußballturnieren in einem Kurs
- **Interviewer / Protokoll:** Projektverfasser (selbst)
- **Tonaufnahme:** nein
- **Einwilligung zur anonymisierten Ablage:** ja
- **Member Checking:** Zusammenfassung am 17.11.2026 bestätigt (laut Interviewprotokoll)

## Antworten – sinngemäße Kurzfassung

### A – Rolle und Erfahrung

- **A1:** Erfahrung als Spieler und als Organisator in einem Fußballkurs.
- **A2:** Drei Turniere.
- **A3:** Typischerweise vier bis fünf Mannschaften.

### B – Ablauf

- **B1:** In einem Fußballkurs mit etwa 26 Personen werden vier bis fünf Teams mit sechs bis sieben Spielern gebildet. Im Ligasystem spielt jedes Team zweimal gegen jedes andere; das Team mit den meisten Punkten gewinnt.
- **B2:** Spielpläne und Ergebnisse werden auf Papier oder in der Handy-Notiz-App geführt.
- **B3:** Die Kursleitung erfasst Ergebnisse; wenn sie selbst spielt, übernimmt eine gerade spielfreie Person.
- **B4:** Mitspielende fragen den Organisator oder schauen auf dessen Handy.

### C – Probleme

- **C1:** Bei einem Turnier hatten zwei Teams gleich viele Punkte; die Turnierleitung organisierte ein zusätzliches Entscheidungsspiel.
- **C2:** Nachträglich festgehaltene Ergebnisse verursachen manchmal Diskussionen über den richtigen Endstand. Gewünscht wird auch eine laufende Ergebniseingabe.
- **C3:** Bei fünf Teams ist die Planung der Begegnungen mit fairen Pausen zeitaufwendig.

### D – Turnierregeln

- **D1:** Vorgeschlagener Bereich: mindestens 4, höchstens 20 Teams.
- **D2:** Eine ungerade Mannschaftszahl ist beim Jeder-gegen-jeden-System möglich; für K.-o.-Formate werden zusätzliche Regeln benötigt.
- **D3:** Liga mit Hin- und Rückrunde, Gruppenphase mit K.-o.-Runde und direktes K.-o.-System.
- **D4:** Sieg 3 Punkte, Unentschieden 1 Punkt, Niederlage 0 Punkte.
- **D5:** In der Praxis wurde ein Entscheidungsspiel genutzt; die Person nannte Tordifferenz als sinnvolle Alternative.
- **D6:** Seltene Korrekturen; falsch eingetragene Ergebnisse würden geändert.
- **D7:** Bei zusätzlicher Teilnahme können Mannschaften im Fußballkurs neu aufgeteilt oder ergänzt werden.
- **D8:** Bei spontanen Kurs-Turnieren wird meist nur die Spielerzahl erfasst, keine Namensliste.

### E – Nutzung und Qualität

- **E1:** Nutzung auf Handy, Tablet und Laptop; die geringe Smartphone-Bildfläche kann ein Problem sein.
- **E2:** Gewünscht wird eine klassische Fußball-Ligatabelle.
- **E3:** In einer Halle ist WLAN verfügbar, an anderer Stelle wird Mobilfunk genutzt.
- **E4:** Ein Ergebnis sollte ungefähr innerhalb einer Minute eingetragen sein.
- **E5:** Die Tabellenanzeige soll etablierten Fußballtabellen ähneln.
- **E6:** Die Person vermutet eine Zustimmung zur Erfassung von Namen durch Teilnahme. Das ist eine persönliche Annahme, keine geprüfte Rechtsgrundlage.

### F – Wünsche und Prioritäten

- **F1:** Automatische Tabellenberechnung und automatische Spielplanerstellung erscheinen ungefähr gleich wichtig.

**F2 – 100-Dollar-Verteilung:**

| Funktionsbereich | Dollar |
|---|---:|
| Turnier anlegen | 14 |
| Mannschaften verwalten | 12 |
| Spielplan automatisch erzeugen | 20 |
| Ergebnisse eintragen und korrigieren | 14 |
| Tabelle automatisch berechnen | 23 |
| Daten bleiben nach dem Neuladen erhalten | 12 |
| Spielerinnen und Spieler je Mannschaft verwalten | 5 |
| **Summe** | **100** |

## Auswertung (analytische Ableitung, nicht Teil der Originalantworten)

### Use-Case-Kandidaten

- Teams für ein Freizeitturnier zusammenstellen
- Liga-Spielplan mit Pausen planen
- Spielstand eingeben/aktualisieren
- Tabelle mit Tordifferenz und Punkten abrufen

### Beobachtete bzw. benannte Probleme

- Gleichstand bei Punkten ohne vorab definierte Entscheidungsregel (C1, D5).
- Diskussionen über den korrekten Spielstand, wenn erst am Ende notiert wird (C2).
- Zeitaufwand für die Planung fairer Spielpausen (C3).

### Verbesserungsideen

- Punkte und Tordifferenz automatisch anzeigen (C2, F1).
- Ergebnisse bei Bedarf noch während eines Spiels aktualisieren (C2).
- Bei ungeraden Teamzahlen Pausen in einem Spielplan berücksichtigen (C3, D2).

### Anforderungskandidaten (noch nicht freigegeben)

| Nr. | Vorschlag | Art | Interviewquelle | Ziel-ID |
|---|---|---|---|---|
| K1 | Für eine ungerade Mannschaftszahl einen Liga-Spielplan mit spielfreien Runden erzeugen | funktional | INT-02: C3, D2 | REQ offen |
| K2 | Eine Ligatabelle aus Ergebnissen und 3/1/0-Punkten berechnen | funktional | INT-02: C1, D4, F1 | REQ offen |
| K3 | Bei Punktgleichheit die Platzierung anhand einer festgelegten Zusatzregel bestimmen | funktional | INT-02: C1, D5 | REQ offen |
| K4 | Ergebnisse nachtragen oder korrigieren können | funktional | INT-02: C2, D6 | REQ offen |
| K5 | Tabellenstand mit Punkten und Tordifferenz übersichtlich anzeigen | funktional | INT-02: C2, E2, E5 | REQ offen |
| K6 | Eine einfache Ergebniseingabe soll ungefähr eine Minute dauern | Qualität | INT-02: E4 | NFR offen |

### Begriffe fürs Glossar (sinngemäß abgeleitet)

| Begriff | Erklärung / Quelle |
|---|---|
| Hin- und Rückrunde | Jedes Team spielt zweimal gegen die anderen Teams (B1). |
| Jeder-gegen-jeden | Alle Mannschaften treten gegeneinander an (B1, D2). |
| Tordifferenz | Zusätzliches Kriterium bei Punktgleichheit, basierend auf Toren (C2, D5). |

### Offene Punkte und Unterschiede zwischen Interviews

- Mindest- und Höchstzahl unterscheiden sich in den Interviews (10 / 20 / 32 Teams).
- Ist laufendes Tor-für-Tor-Aktualisieren für das MVP nötig oder reicht Endstand/Korrektur?
- Wie werden Spielpausen bei ungerader Mannschaftszahl garantiert?
- Die geäußerte Annahme zur Erlaubnis der Datenspeicherung ist keine rechtlich belastbare Einwilligung.

## Qualitätshinweis

Die Interviews liefern Nutzerwünsche, noch keine technische Freigabe. Umfang und definitive REQ-/NFR-/RB-IDs werden in der nachfolgenden Anforderungsanalyse festgelegt. Datenschutzannahmen aus Interviews werden nicht als Rechtsgrundlage übernommen.
