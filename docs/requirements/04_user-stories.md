# Epics, User Stories und Akzeptanzkriterien – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Stand:** 02.12.2026 · **Status:** Phase-3-Abgleich der Akzeptanzkriterien, noch nicht implementiert oder getestet  
**Ablage:** `docs/requirements/04_user-stories.md`  
**Grundlagen:** [Vision](01_vision.md) · [Zielbaum](03_ziele.md) · [Stakeholder/Nutzerrollen](02_stakeholder.md) · [Interviews](erhebung/interview-gesamtauswertung-fuer-claude.md)

> **Endstand (09.12.2026):** Umgesetzt und getestet. Die Nachweise stehen in der [Traceability-Matrix](../03_traceability.md) und den [Akzeptanztests](../testing/03_akzeptanztests.md); der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Was bedeuten die Begriffe?

- **Epic:** Großer Funktionsbereich, der aus mehreren kleineren Nutzerwünschen besteht.
- **User Story:** Ein Nutzerwunsch im Muster **„Als [Rolle] möchte ich [Funktion], damit [Nutzen].“**
- **Akzeptanzkriterium (AK):** Eine beobachtbare Bedingung, anhand der wir prüfen können, ob eine User Story erfüllt ist.

**Wichtige Abgrenzung:** Die folgenden Geschichten sind *fachliche Entwürfe*, keine bereits programmierten Funktionen. Die inzwischen bestätigten Grenzen und Sonderregeln sind in `05_anforderungen.md` als `REQ-xx` präzisiert. Die Akzeptanzkriterien hier sind ein Ausgangspunkt für spätere Tests.

## 2. Übersicht der Epics

| Epic-ID | Funktionsbereich | Enthaltene User Stories | Zielbezug | Beleg |
|---|---|---|---|---|
| **EP-01** | Turnier und Mannschaften vorbereiten | US-01, US-02 | Z1, Z1.1, Z1.2 | Projektkonzept; INT-02 B1/D7 |
| **EP-02** | Spielplan automatisch erzeugen | US-03 | Z2, Z2.1 | INT-02 C3/D2/F1; INT-01 D2 |
| **EP-03** | Ergebnisse erfassen und korrigieren | US-04, US-05 | Z2, Z2.2 | INT-01 C1–C2; INT-02 C2/D6 |
| **EP-04** | Tabelle berechnen und Turnierstand anzeigen | US-06, US-07, US-08 | Z3, Z3.1, Z3.2 | INT-01 B4/C3; INT-02 C2/F1; alle D4 |
| **EP-05** | Turnierdaten lokal erhalten | US-09 | Z4, Z4.1 | Projektkonzept; Vision; INT-01–03 F2 |

## 3. User Stories und Akzeptanzkriterien

### US-01 – Turnier anlegen (EP-01)

**Zusammengeführt am 06.12.2026:** User Story, Anforderung und die Akzeptanzkriterien **AK-01-01 bis AK-01-04** stehen jetzt an einer Stelle in [`05_anforderungen.md` → REQ-01](05_anforderungen.md#req-01--turnier-anlegen-zusammengeführt-mit-us-01-und-akzeptanzkriterien). Grund: Der Professor hat die doppelte Beschreibung von „Turnier anlegen“ in beiden Dokumenten bemängelt. Kein Inhalt und keine ID ist entfallen.

### US-02 – Mannschaften verwalten (EP-01)

**User Story:** Als **Turnierleitung** möchte ich **Mannschaften hinzufügen, umbenennen und entfernen**, damit **die teilnehmenden Teams korrekt erfasst sind**.

**Akzeptanzkriterien:**
- **AK-02-01:** Vor der Spielplanerstellung kann eine Mannschaft hinzugefügt werden. Rand-Leerzeichen werden entfernt; leere und bei ignorierter Groß-/Kleinschreibung bereits vorhandene Namen werden abgewiesen. Die gewählte Schreibweise bleibt bei der Anzeige erhalten (D-03).
- **AK-02-02:** Der Name einer vorhandenen Mannschaft kann vor der Spielplanerstellung geändert werden; die gleichen Namensregeln gelten auch beim Umbenennen.
- **AK-02-03:** Eine Mannschaft kann vor der Spielplanerstellung entfernt werden; sie erscheint anschließend nicht mehr in der Liste.
- **AK-02-04:** Nach der Spielplanerstellung sind Hinzufügen, Umbenennen und Entfernen von Teams gesperrt; das System erklärt den Grund (`REQ-15`).

**Zielbezug:** Z1.2 · **Quelle/Begründung:** Projektkonzept; INT-01 D7; INT-02 D7; Teamsperre nach Spielplanerstellung am 18.11.2026 bestätigt (OFF-04)

### US-03 – Liga-Spielplan erzeugen (EP-02)

**User Story:** Als **Turnierleitung** möchte ich **aus den erfassten Mannschaften automatisch einen Jeder-gegen-jeden-Spielplan erzeugen**, damit **ich die Begegnungen nicht selbst zusammenstellen muss**.

**Akzeptanzkriterien:**
- **AK-03-01:** Bei 4 Mannschaften erzeugt die App genau 6 unterschiedliche Begegnungen.
- **AK-03-02:** Bei 5 Mannschaften erzeugt die App genau 10 unterschiedliche Begegnungen.
- **AK-03-03:** Jedes mögliche Mannschaftspaar tritt genau einmal gegeneinander an; eine Mannschaft spielt nicht gegen sich selbst.
- **AK-03-04:** Bei 3 oder 9 Teams wird die Spielplanerstellung abgelehnt; zulässig sind 4 bis 8 Teams (`REQ-05`).
- **AK-03-05:** Die Begegnungen sind in organisatorische Spielrunden eingeteilt. Pro Runde spielt eine Mannschaft höchstens einmal; bei 5 Teams sind es 5 Runden mit jeweils genau einer spielfreien Mannschaft. Eine Runde ist kein Datum oder Kalender-„Spieltag“ (D-04).

**Zielbezug:** Z2.1 · **Quelle/Begründung:** Projektkonzept; INT-02 C3/D2; INT-01 D2; eine Einfachrunde (jede Paarung einmal) im MVP; organisatorische Spielrunden ohne Datums-/Pausenoptimierung (D-04)

### US-04 – Spielergebnis eintragen (EP-03)

**User Story:** Als **Turnierleitung** möchte ich **den Endstand eines Spiels erfassen**, damit **die Ergebnisse zuverlässig dokumentiert sind**.

**Akzeptanzkriterien:**
- **AK-04-01:** Für ein noch nicht gewertetes Spiel können zwei Torzahlen als Ergebnis eingegeben werden.
- **AK-04-02:** 0:0 wird als gültiges Ergebnis akzeptiert; negative oder nicht ganzzahlige Torzahlen werden zurückgewiesen.
- **AK-04-03:** Nach dem Speichern zeigt die Begegnung den eingetragenen Endstand an.

**Zielbezug:** Z2.2 · **Quelle/Begründung:** Projektkonzept REQ-04 (Entwurf); INT-01 C1/C2; INT-02 C2

### US-05 – Ergebnis korrigieren (EP-03)

**User Story:** Als **Turnierleitung** möchte ich **ein bereits gespeichertes Ergebnis nachträglich ändern**, damit **ich falsche Einträge berichtigen kann**.

**Akzeptanzkriterien:**
- **AK-05-01:** Ein gespeichertes Spielergebnis kann erneut geöffnet und bearbeitet werden.
- **AK-05-02:** Nach dem Speichern wird der zuvor angezeigte Endstand durch den neuen ersetzt.
- **AK-05-03:** Punkte, Tore und Tabellenstand werden anhand des korrigierten Ergebnisses neu berechnet.

**Zielbezug:** Z2.2 · **Quelle/Begründung:** Projektkonzept REQ-04 (Entwurf); INT-02 D6; INT-01 C2

### US-06 – Ligawerte berechnen (EP-04)

**User Story:** Als **Turnierleitung** möchte ich **Punkte und Torwerte automatisch aus Spielergebnissen berechnen lassen**, damit **ich nicht selbst rechnen muss**.

**Akzeptanzkriterien:**
- **AK-06-01:** Für einen Sieg erhält ein Team 3, für ein Unentschieden 1 und für eine Niederlage 0 Punkte.
- **AK-06-02:** Erzielte Tore, Gegentore und Tordifferenz (= erzielte Tore minus Gegentore) werden aus gewerteten Spielen berechnet.
- **AK-06-03:** Ein Spiel ohne gespeichertes Ergebnis verändert weder Punkte noch Torwerte.

**Zielbezug:** Z3.1 · **Quelle/Begründung:** INT-01/02/03 D4; INT-01 B4; INT-02 C2

### US-07 – Ligatabelle sortieren (EP-04)

**User Story:** Als **Turnierleitung** möchte ich **Mannschaften nach einer eindeutigen Regel in einer Tabelle ordnen**, damit **ich den aktuellen Tabellenstand nachvollziehen kann**.

**Akzeptanzkriterien:**
- **AK-07-01:** Mannschaften mit mehr Punkten stehen vor Mannschaften mit weniger Punkten.
- **AK-07-02:** Bei gleicher Punktzahl wird zunächst nach Tordifferenz und danach nach erzielten Toren sortiert.
- **AK-07-03:** Bei vollständiger Gleichheit von Punkten, Tordifferenz und erzielten Toren wird derselbe Tabellenplatz angezeigt; der nächste Rang überspringt entsprechend viele Plätze (`1, 1, 3`). Kein Entscheidungsspiel wird automatisch angelegt (`REQ-12`, D-01).
- **AK-07-04:** Teams mit vollständig gleichen Sortierwerten werden innerhalb ihrer gemeinsamen Ranggruppe alphabetisch angezeigt; sie erhalten dadurch keine unterschiedlichen Platznummern.

**Zielbezug:** Z3.2 · **Quelle/Begründung:** Projektkonzept REQ-05 (Entwurf); INT-01/02/03 D5; Gleichstandsregel am 18.11.2026 bestätigt (OFF-03)

### US-08 – Spielplan, Ergebnisse und Tabelle ansehen (EP-04)

**User Story:** Als **Turnierleitung** möchte ich **Spielplan, Ergebnisse und Tabelle auf meinem Gerät anzeigen**, damit **ich den Turnierverlauf verfolgen kann**.

**Akzeptanzkriterien:**
- **AK-08-01:** Die Anwendung zeigt den erzeugten Spielplan nach Spielrunden gruppiert mit den Begegnungen an; Runden sind keine Kalendertage (`REQ-07`, D-04).
- **AK-08-02:** Erfasste Endstände und die aktuelle Tabelle sind sichtbar.
- **AK-08-03:** Das Anzeigen am Gerät der Turnierleitung erfordert keinen eigenen Benutzeraccount; ein öffentliches Live-Portal wird nicht zugesagt.

**Zielbezug:** Z3.2, Z4.2 · **Quelle/Begründung:** Projektkonzept; INT-01 B4/E2; INT-03 B4/E5; 02_stakeholder.md NR-02

### US-09 – Turnierdaten nach Neuladen behalten (EP-05)

**User Story:** Als **Turnierleitung** möchte ich **ein begonnenes Turnier nach einem Neuladen auf demselben Gerät weiterverwenden**, damit **meine Eingaben nicht verloren gehen**.

**Akzeptanzkriterien:**
- **AK-09-01:** Nach dem Neuladen im gleichen unterstützten Browser sind Turniername und Mannschaften wieder vorhanden.
- **AK-09-02:** Ein bereits erzeugter Spielplan und gespeicherte Endstände bleiben nach dem Neuladen verfügbar.
- **AK-09-03:** Die daraus berechnete Tabelle entspricht nach dem Neuladen weiterhin den gespeicherten Ergebnissen.
- **AK-09-05:** Es wird genau ein Turnier im Browser gespeichert. Beim abgebrochenen Ersetzen bleiben der bisherige Turnierzustand und seine Spielrunden erhalten (`REQ-01`, `REQ-14`, D-02).
- **AK-09-04:** Nach dem lokalen Start sind die Kernfunktionen ohne aktive Internetverbindung nutzbar (`REQ-17`); eine Synchronisierung zwischen Geräten wird nicht zugesagt.

**Zielbezug:** Z4.1 · **Quelle/Begründung:** Projektkonzept NFR-02 (Entwurf); Vision; INT-01/02/03 F2


### Präzisierungen aus Phase 3 (01.12.2026)

Die Ergänzungen zu `AK-01-04`, `AK-03-05`, `AK-07-04` und `AK-09-05` sowie die präzisierten Kriterien sind **fachliche Entscheidungen des Projektverfassers**, keine neuen Interviewaussagen. Die Interviewprotokolle und 100-Dollar-Auswertung bleiben unverändert. Technische Umsetzung und Tests sind noch offen.

## 4. Bewusst nicht als feste MVP-User-Stories aufgenommen

- Vollständiges K.-o.-System, Gruppenphase und Hin-/Rückrunde: wurden in Interviews genannt, sind für die erste Version aber **nicht zugesagt** (OFF-02).
- Spielerlisten, persönliche Torjäger- und Kartenstatistiken: besonders in offiziellen Turnieren interessant, bei den interviewten Hobbyturnieren aber weniger wichtig (OFF-06; Ø 8,3 Dollar für Spielerverwaltung).
- Öffentliche Online-Plattform, eigene Benutzerkonten oder App-Store-Veröffentlichung: außerhalb der aktuellen Produktvision.
- Live-Eingabe jedes Tores während des Spiels: Wunsch aus INT-02 C2, jedoch noch nicht verbindlich (OFF-06).

## 5. Status der früher offenen Entscheidungen und Review

| ID | Entscheidung / Status | Bezug |
|---|---|---|
| **OFF-01** | **Bestätigt 18.11.2026:** 4 bis 8 Mannschaften | REQ-05, AK-03-04 |
| **OFF-02** | **MVP-Umfang festgelegt:** eine Jeder-gegen-jeden-Runde; keine verpflichtende Rückrunde oder Pausenoptimierung | REQ-06 |
| **OFF-03** | **Bestätigt 18.11.2026:** Punkte → Tordifferenz → Tore; bei vollständiger Gleichheit geteilter Rang | REQ-12, AK-07-03 |
| **OFF-04** | **Bestätigt 18.11.2026:** Teamliste nach Spielplanerstellung gesperrt | REQ-15, AK-02-04 |
| **OFF-05** | Qualitätsziel für Desktop in `07_nichtfunktional.md` beschrieben; Smartphone-Unterstützung im MVP nicht zugesagt | NFR-01, RB-01 |
| **OFF-06** | Zusätzliche Spielerstatistiken und Live-Torereignisse gehören nicht zum Liga-MVP | Abgrenzung des Umfangs |

**Review-Hinweis:** Die Rolle in US-08 ist für das **MVP** als Turnierleitung präzisiert. Zuschauende Personen bleiben Stakeholder, solange sie nicht selbst mit der App interagieren. Die drei Interviewprotokolle und die 100-Dollar-Auswertung bleiben unverändert. Neue bzw. präzisierte Akzeptanzkriterien müssen später den Tests zugeordnet werden.

**Nächster Schritt:** `11_review-v0.1.md` und `docs/03_traceability.md` mit den aktuellen REQ-, NFR-, UC- und AK-IDs abgleichen. Bis zur Durchführung und Dokumentation der Tests sind die Akzeptanzkriterien **geplant**, nicht als bestanden nachgewiesen.

**Transparenz zur KI-Nutzung:** Die Stories und Akzeptanzkriterien sind von ChatGPT anhand des Projektkonzepts, der Interviews und der bisher erstellten MatchDay-Unterlagen als **Vorschläge** formuliert. Sie wurden nicht wortwörtlich von den Befragten vorgegeben und müssen vom Projektverfasser geprüft werden.
