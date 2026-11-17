# Interviewleitfaden – Anforderungserhebung MatchDay

| Feld | Inhalt |
| --- | --- |
| Datei | `docs/requirements/erhebung/interview-leitfaden.md` |
| Lernziel | LZ1 – Anforderungen erheben |
| Grundlage | Folien „Requirements Engineering“, Abschnitt 5 „Erhebung planen und durchführen“ |
| Interviewart | Semi-strukturiert: fester Leitfaden mit Freiraum für Nachfragen |
| Dauer | ca. 25–30 Minuten je Interview |
| Ergebnis je Interview | Protokoll `interview-0X.md` nach `interview-protokoll-vorlage.md` |
| Erstellt | 17.11.2026, Entwurf mit KI-Unterstützung (Claude), siehe `docs/ki-nutzung.md` |

Das Skript empfiehlt für die Praxis semi-strukturierte Interviews. Sie verbinden vergleichbare Antworten (fester Leitfaden) mit der Tiefe offener Gespräche.

---

## 1. Vorbereitung (sechs Schritte nach dem Skript)

### Schritt 1 – Teilnehmer identifizieren

Geplant sind 2 bis 4 Interviews mit Personen aus dem Umfeld von Hobby- und Amateurfußball. Mindestens eine Person je Nutzerrolle aus dem Projektkonzept:

| Kürzel | Nutzerrolle | Wer kommt infrage? |
| --- | --- | --- |
| INT-01, INT-02 | Turnierorganisator/in (primäre Rolle) | Personen, die schon ein Freizeit-, Firmen-, Schul- oder Vereinsturnier organisiert haben |
| INT-03, INT-04 | Teilnehmende/Zuschauer (sekundäre Rolle) | Personen, die bei solchen Turnieren mitgespielt oder zugeschaut haben |

### Schritt 2 – Teilnehmer kennenlernen

Vor dem Interview kurz klären: Rolle, Erfahrung mit Turnieren, typische Turniergröße. Diese Angaben kommen anonymisiert in den Kopf des Protokolls. Namen werden nicht notiert.

### Schritt 3 – Vorarbeiten sichten

Vor dem ersten Interview lesen:

- Projektkonzept MatchDay mit den Entwürfen REQ-01 bis REQ-05 und NFR-01, NFR-02
- die offenen Punkte aus dem Abgleich im Projektfahrplan (Abschnitt 3)
- erste Notizen aus dem Systemvergleich `systemvergleich.md`

### Schritt 4 – Ziele des Interviews festlegen

| Ziel | Inhalt | Kontextfacette (Skript) |
| --- | --- | --- |
| Z1 | Heutigen Ablauf der Turnierorganisation verstehen | Nutzung |
| Z2 | Probleme und Fehlerquellen sammeln | Nutzung |
| Z3 | Offene fachliche Regeln klären: Teamzahl, ungerade Anzahl, Punkte, Sortierung, Korrekturen, Spieler | Objekt |
| Z4 | Qualitätsanforderungen und Randbedingungen konkretisieren: Gerät, Browser, Internet, Datenschutz | IT-System, Nutzung |
| Z5 | Prioritäten der Befragten erfassen (100-Dollar-Methode) | – |

### Schritt 5 – Erwartete Ergebnisse definieren

Laut Skript liefert ein Interview eine **Liste von Use Cases, Problemen und Verbesserungsideen**. Dazu kommen hier:

- Antworten auf die offenen Regeln D1–D8
- eine 100-Dollar-Verteilung je Person (Grundlage für `priorisierung.md`)
- Anforderungskandidaten mit Quelle (Grundlage für die Traceability: Quelle → REQ)

### Schritt 6 – Leitfaden erstellen

Dieses Dokument.

### Organisation

- **Rollen:** Das Skript sieht zwei Personen vor: Interviewer und Protokollant. Im Einzelprojekt: eine Kommilitonin oder ein Kommilitone schreibt mit. Geht das nicht, wird das Gespräch aufgezeichnet, aber nur mit Einwilligung.
- **Ort:** persönlich oder per Video.
- **Material:** dieser Leitfaden, die Protokollvorlage, die Liste für die 100-Dollar-Methode (Frage F2).

---

## 2. Ablauf des Interviews

Das Skript gliedert ein Interview in **Einleitung, Hauptteil und Abschluss**.

### Einleitung (ca. 3 Minuten)

1. Begrüßen und für die Zeit danken.
2. Ziel erklären: „Ich entwickle im Modul Software Engineering eine kleine Web-App, mit der eine Turnierleitung ein Hobby-Fußballturnier organisieren kann. Ich möchte verstehen, wie Turniere heute organisiert werden und was eine solche App können muss.“
3. Begründen, warum die Person ausgewählt wurde (Rolle und Erfahrung).
4. Verwendung erklären: Die Antworten werden nur für das Studienprojekt genutzt und anonymisiert im Projekt-Repository abgelegt. Der Lehrende kann sie lesen.
5. Einwilligungen einholen und im Protokoll vermerken:
    - Aufzeichnung ja oder nein
    - anonymisierte Ablage im Repository ja oder nein
6. Hinweis: Es gibt keine richtigen oder falschen Antworten.

### Hauptteil (ca. 20 Minuten)

Offene Fragen (W-Fragen) kommen zuerst. Geschlossene Fragen dienen nur zum Konkretisieren. In Klammern steht, wozu die Frage dient; diese Angaben werden nicht vorgelesen.

#### Block A – Person und Erfahrung

- **A1** In welcher Rolle haben Sie mit Hobby- oder Amateurturnieren zu tun? *(Nutzerrolle)*
- **A2** An wie vielen Turnieren waren Sie in den letzten zwei Jahren beteiligt? *(geschlossen, Erfahrung)*
- **A3** Wie viele Mannschaften nehmen bei diesen Turnieren typischerweise teil? *(REQ-01, REQ-03)*

#### Block B – Heutiger Ablauf

- **B1** Beschreiben Sie bitte, wie das letzte Turnier ablief: von der Anmeldung der Mannschaften bis zur Siegerehrung. *(Z1, Use-Case-Kandidaten)*
- **B2** Womit wurden Spielplan und Tabelle geführt? *(Z1, Systemvergleich)*
- **B3** Wer hat die Ergebnisse eingetragen, und wann? *(Akteure, REQ-04)*
- **B4** Wie haben die Teilnehmenden den aktuellen Tabellenstand erfahren? *(sekundäre Rolle)*

#### Block C – Probleme

- **C1** Wann gab es zuletzt Probleme mit Spielplan, Ergebnissen oder Tabelle? Was ist passiert? *(Z2)*
- **C2** Welche Fehler passieren beim Eintragen oder Ausrechnen? *(Z2, REQ-05)*
- **C3** Was kostet bei der Organisation am meisten Zeit? *(Z2, Nutzen für die Vision)*

#### Block D – Fachliche Regeln

Diese Fragen klären offene Punkte aus dem Projektkonzept.

- **D1** Mit wie vielen Mannschaften muss ein Turnier mindestens und höchstens funktionieren? *(REQ-01, REQ-03)*
- **D2** Was passiert, wenn die Zahl der Mannschaften ungerade ist? *(REQ-03)*
- **D3** Welche Turniermodi kennen Sie aus Hobbyturnieren? *(REQ-03, Abgrenzung des MVP)*
- **D4** Wie werden bei Ihren Turnieren Punkte für ein Spiel vergeben? *(REQ-05)*
- **D5** Wie wird die Reihenfolge bestimmt, wenn Mannschaften punktgleich sind? Und wenn danach immer noch Gleichstand herrscht? *(REQ-05, Sortierregel)*
- **D6** Kommt es vor, dass ein Ergebnis nachträglich korrigiert wird? Wie läuft das ab? *(REQ-04)*
- **D7** Kommt es vor, dass eine Mannschaft während des Turniers ausfällt oder nachrückt? Was passiert dann mit ihren Spielen? *(REQ-01, REQ-02)*
- **D8** Welche Angaben über Spielerinnen und Spieler werden bei Ihren Turnieren erfasst, falls überhaupt? Wofür werden sie gebraucht? *(Umfang „Spieler verwalten“)*

#### Block E – Nutzung und Qualität

- **E1** Auf welchem Gerät würden Sie eine solche App während des Turniers bedienen, und mit welchem Browser? *(NFR-01)*
- **E2** Wie wird die Tabelle heute den Teilnehmenden gezeigt? *(sekundäre Rolle, Usability)*
- **E3** Gibt es am Turnierort normalerweise Internet? *(Randbedingung, NFR-02)*
- **E4** Wie lange darf das Eintragen eines Ergebnisses höchstens dauern, damit es den Turnierablauf nicht stört? *(messbare Qualitätsanforderung)*
- **E5** Was müsste eine App zeigen, damit Sie ihrer Tabelle vertrauen? *(Korrektheit, Usability)*
- **E6** Welche Daten über Mannschaften oder Personen sollten aus Ihrer Sicht gespeichert werden und welche nicht? *(Datenschutz, Randbedingung DSGVO)*

#### Block F – Wünsche und Prioritäten

- **F1** Wenn die App nur eine Sache wirklich gut können dürfte: welche, und warum? *(Z5)*
- **F2** **100-Dollar-Methode:** Bitte verteilen Sie 100 $ auf diese Funktionsbereiche. Mehr Geld bedeutet: wichtiger für Sie. Unwichtiges bekommt 0 $. *(Z5, Priorisierung)*

| Funktionsbereich | $ |
| --- | --- |
| Turnier anlegen | |
| Mannschaften verwalten | |
| Spielplan automatisch erzeugen | |
| Ergebnisse eintragen und korrigieren | |
| Tabelle automatisch berechnen | |
| Daten bleiben nach dem Neuladen erhalten | |
| Spielerinnen und Spieler je Mannschaft verwalten | |
| **Summe** | **100** |

Hinweis aus dem Skript: Bei sieben Bereichen liegt der Durchschnitt bei gut 14 $. Mehr als 14 $ bedeutet überdurchschnittliche Wichtigkeit.

### Abschluss (ca. 3 Minuten)

1. **Member Checking:** Die wichtigsten Punkte zusammenfassen und bestätigen lassen: „Habe ich richtig verstanden, dass …?“
2. Fragen der befragten Person beantworten.
3. Danken und zu späterem Feedback einladen, z. B. für einen kurzen Test der fertigen App.
4. Anbieten, die Protokollzusammenfassung zur Bestätigung zu schicken.

---

## 3. Hinweise zur Gesprächsführung (aus dem Skript)

- Die befragte Person hat den größten Redeanteil.
- Offen und neugierig bleiben, Rückmeldung zum Gehörten geben.
- **Keine Suggestivfragen.** Nicht: „Eine automatische Tabelle wäre doch praktisch, oder?“ Sondern: „Wie wird die Tabelle heute geführt?“
- Begriffe abstimmen: Wenn die Person andere Wörter benutzt (z. B. „Begegnung“ statt „Spiel“), notieren. Sie kommen ins Glossar.
- Aufzeichnung nur mit Einwilligung.
- Nach dem Gespräch das Protokoll noch am selben Tag schreiben.
