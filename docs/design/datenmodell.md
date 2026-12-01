# MatchDay – Datenmodell und JSON-Speicherformat

**Projekt:** MatchDay · Software Engineering · Phase 3 (LZ3)  
**Stand:** 01.12.2026 · **Status:** Detailentwurf; noch kein implementierter oder getesteter Code  
**Ablage:** `docs/design/datenmodell.md`  
**Grundlage:** [Klassendiagramm](klassendiagramm.md), [Spielplan-Ablauf](ablauf-spielplan.md), [Ergebniseingabe](ablauf-ergebnis-eintragen.md), [funktionale Anforderungen](../requirements/anforderungen.md), [ADR-02](../architecture/adr/ADR-02-lokale-speicherung.md)

## 1. Zweck und verbindliche Entscheidungen

MatchDay speichert auf dem Gerät der Turnierleitung **genau ein Liga-Turnier** in `localStorage`. Das Datenmodell enthält den Turniernamen, die Mannschaften und – nach Erstellung – die Spielrunden mit Begegnungen und Ergebnissen. **Es wird keine Datenbank und kein Server benötigt.**

Die vier am 01.12.2026 bestätigten Detailregeln gelten auch hier:

1. Vollständiger Gleichstand in Punkten, Tordifferenz und erzielten Toren bedeutet denselben Rang, z. B. **1, 1, 3**. Innerhalb des gemeinsamen Rangs erfolgt die Anzeige alphabetisch.
2. **Nur ein Turnier** wird gespeichert. Ein neues Turnier darf das alte erst nach **ausdrücklicher Bestätigung** ersetzen; bei Abbruch bleibt das alte unverändert.
3. Namen werden an Anfang und Ende von Leerzeichen bereinigt; doppelte Teamnamen werden ohne Unterscheidung von Groß-/Kleinschreibung abgewiesen. Die gewählte Schreibweise bleibt bei der Anzeige erhalten.
4. Paarungen gehören zu **Spielrunden**, nicht zu Kalendertagen. Pro Runde spielt jedes Team höchstens einmal. Bei ungerader Mannschaftszahl ist je Runde eine Mannschaft spielfrei.

## 2. ER-Diagramm (fachliches Datenmodell)

```mermaid
erDiagram
    TURNIER ||--o{ MANNSCHAFT : enthaelt
    TURNIER ||--o{ SPIEL : enthaelt
    MANNSCHAFT ||--o{ SPIEL : ist_heimteam_in
    MANNSCHAFT ||--o{ SPIEL : ist_gastteam_in

    TURNIER {
        string id PK
        string name
        string status
    }
    MANNSCHAFT {
        string id PK
        string turnierId FK
        string name
    }
    SPIEL {
        string id PK
        string turnierId FK
        int runde
        string heimTeamId FK
        string gastTeamId FK
        int heimTore "null bis Ergebnis vorliegt"
        int gastTore "null bis Ergebnis vorliegt"
    }
```

**Leseregeln:** Ein Turnier enthält eine geordnete Liste von Mannschaften und eine Liste von Spielen. Jedes Spiel verweist per stabiler ID auf genau ein Heimteam und ein anderes Gastteam. `turnierId` ist im Diagramm ein **logischer Fremdschlüssel**; im JSON wird die Turnierzugehörigkeit bereits durch die Einbettung in `turnier.mannschaften` und `turnier.spiele` dargestellt. Es muss daher **kein zusätzliches `turnierId`-Feld** in jeder eingebetteten Mannschaft oder jedem Spiel gespeichert werden.

**Keine eigenen Tabellen** für Rundennummern oder Ligatabellen: `runde` ist eine Eigenschaft von `Spiel`; die `TabellenZeile` aus dem Klassendiagramm wird aus Teams und gewerteten Spielen **neu berechnet**, nicht persistent abgelegt.

## 3. JSON-Speicherstruktur

**Vorgeschlagener stabiler LocalStorage-Schlüssel:** `matchday.turnier.v1`  
**Schema-Version:** `1` (für spätere Formatänderungen; keine bereits implementierte Migration)

```json
{
  "schemaVersion": 1,
  "turnier": {
    "id": "turnier-001",
    "name": "Freitagscup",
    "status": "spielplan_erstellt",
    "mannschaften": [
      { "id": "team-a", "name": "Team Rot" },
      { "id": "team-b", "name": "Team Blau" },
      { "id": "team-c", "name": "Team Gruen" },
      { "id": "team-d", "name": "Team Gelb" }
    ],
    "spiele": [
      { "id": "spiel-01", "runde": 1, "heimTeamId": "team-a", "gastTeamId": "team-d", "heimTore": 2, "gastTore": 1 },
      { "id": "spiel-02", "runde": 1, "heimTeamId": "team-b", "gastTeamId": "team-c", "heimTore": null, "gastTore": null },
      { "id": "spiel-03", "runde": 2, "heimTeamId": "team-a", "gastTeamId": "team-c", "heimTore": null, "gastTore": null },
      { "id": "spiel-04", "runde": 2, "heimTeamId": "team-d", "gastTeamId": "team-b", "heimTore": null, "gastTore": null },
      { "id": "spiel-05", "runde": 3, "heimTeamId": "team-a", "gastTeamId": "team-b", "heimTore": null, "gastTore": null },
      { "id": "spiel-06", "runde": 3, "heimTeamId": "team-c", "gastTeamId": "team-d", "heimTore": null, "gastTore": null }
    ]
  }
}
```

Dieses Beispiel zeigt **vier Teams, drei Runden und sechs Spiele**. Die Paarungen sind nur ein gültiges Beispiel; die spätere Implementierung darf eine andere ebenso gültige und reproduzierbare Rundeneinteilung erzeugen.

Wenn noch kein Turnier angelegt wurde, existiert der Schlüssel noch nicht und `laden()` liefert fachlich **kein Turnier** (`null`). Wenn ein Turnier vorbereitet, aber sein Spielplan noch nicht erzeugt ist, steht `status` auf `vorbereitung` und `spiele` ist ein leeres Array.

## 4. Felder und Gültigkeitsregeln

| Feld | Typ | Regel |
|---|---|---|
| `schemaVersion` | Integer | Für dieses Entwurfsformat genau `1`. |
| `turnier.id` | String | Eindeutige, stabile ID innerhalb des gespeicherten Zustands. |
| `turnier.name` | String | Nach Entfernen äußerer Leerzeichen nicht leer. |
| `turnier.status` | String | `vorbereitung` oder `spielplan_erstellt`. |
| `turnier.mannschaften` | Array | Vor Spielplanerstellung noch weniger als 4 möglich; bei Erstellung **4–8** Teams erforderlich. |
| `mannschaften[].id` | String | Innerhalb des Turniers eindeutig und stabil, auch nach Umbenennen. |
| `mannschaften[].name` | String | Nicht leer; äußere Leerzeichen entfernen; doppelte Namen unabhängig von Groß-/Kleinschreibung verhindern. |
| `turnier.spiele` | Array | In der Vorbereitung leer; nach Erzeugung genau `n × (n − 1) / 2` Spiele (maximal 28). |
| `spiele[].id` | String | Innerhalb des Turniers eindeutig. |
| `spiele[].runde` | Integer | Beginnt bei 1; bezeichnet eine organisatorische Spielrunde, **kein Datum**. |
| `spiele[].heimTeamId` / `gastTeamId` | String | Verweisen auf vorhandene, unterschiedliche Mannschaften. |
| `spiele[].heimTore` / `gastTore` | Integer oder `null` | **Beide `null`** (noch nicht gespielt) oder **beide nichtnegative ganze Zahlen** (gewertet). Kein gemischter Zustand. |

**Zusätzliche Konsistenzregeln nach Spielplanerstellung:** Eine Mannschaft hat in jeder Runde höchstens ein Spiel; jede ungeordnete Paarung kommt genau einmal vor. Bei fünf Teams entstehen fünf Runden mit je zwei Spielen; ein Team ist pro Runde spielfrei. Nach dem Erzeugen des Spielplans dürfen Mannschaften nicht mehr hinzugefügt, entfernt oder umbenannt werden (**REQ-15**).

**Berechnete Daten:** Tabellenplätze, Punkte, Siege, Unentschieden, Tore, Tordifferenz usw. werden vom `TabellenRechner` aus den aktuellen Spielergebnissen erzeugt (REQ-10 bis REQ-13), nicht als zweite möglicherweise veraltete Wahrheit gespeichert.

## 5. Speichern, Laden und Ersetzen

1. Die UI fordert eine Aktion an; `TurnierService` prüft sie über die Domänenvalidierung.
2. Bei einem neuen Turnier **mit bestehendem Turnier** wird die ausdrückliche Ersetzungsbestätigung eingeholt, **bevor** Daten überschrieben werden.
3. `TurnierService` erstellt einen neuen gültigen Zustand; `TurnierRepository` speichert ihn über den `LocalStorageAdapter` unter **einem Schlüssel**.
4. Erst **nach erfolgreicher Speicherung** darf die UI die Änderung als dauerhaft gespeichert darstellen.
5. Falls die Speicherung fehlschlägt, wird dies angezeigt; der bisherige gespeicherte Zustand bleibt maßgeblich. Eine abgebrochene Ersetzung darf die bisherigen Daten nicht löschen.
6. Beim erneuten Start wird derselbe Schlüssel am selben Browser-Ursprung (`Origin`, z. B. gleicher `localhost`-Port) gelesen. Fehlt der Schlüssel, ist noch kein Turnier vorhanden.
7. Bei unlesbarem JSON, falscher Struktur oder unbekannter `schemaVersion` wird **kein stillschweigendes Überschreiben** vorgenommen. Die App zeigt einen Fehler und behandelt die gespeicherten Daten vorsichtig; eine spätere Migrationsfunktion ist nicht Teil dieses MVP.

**Technische Abgrenzung:** `localStorage` ist an das Browserprofil und die Anwendungsadresse gebunden. Es ist **keine Cloud-Synchronisierung und kein garantierter Schutz gegen Löschen des Browser-Speichers**. Ein konsistentes Speicherformat ist ein Entwurf, noch kein Nachweis funktionierender Persistenz.

## 6. Konkrete Testideen für Phase 5 (noch nicht ausgeführt)

| Testidee | Erwartung |
|---|---|
| Frisches Browserprofil ohne gespeichertes Turnier | `laden()` liefert `null`; neue Anlage möglich. |
| Vorbereitung mit 3 Mannschaften | Speicherung der Vorbereitung möglich; Spielplanerstellung wird abgewiesen. |
| 4 Mannschaften | 3 Spielrunden, 6 eindeutige Spiele. |
| 5 Mannschaften | 5 Spielrunden, 10 Spiele, je Runde ein Team spielfrei. |
| Ein Spiel noch ungewertet | Beide Tore `null`; keine Punkte oder gespielte Partie für dieses Spiel. |
| Endstand `2:1` wird zu `1:1` korrigiert | Alte Werte werden ersetzt und die Tabelle vollständig neu berechnet. |
| `  Team Rot  `, anschließend `team rot` | Erster Name wird zu `Team Rot` bereinigt; zweiter wird als Duplikat abgewiesen. |
| Neues Turnier ohne Bestätigung | Alter gespeicherter Zustand bleibt vollständig erhalten. |
| Browser neu geladen, gleiche lokale Adresse | Turnier, Teams, Runden und Ergebnisse wiederhergestellt. |
| Ungültiges JSON oder unbekannte Schema-Version | Fehlermeldung statt stillschweigendem Datenverlust. |

## 7. Offene Abgleiche vor v0.2

- **Anforderungen:** REQ-01/02/03/06/07/12/14 an die bestätigten Detailentscheidungen anpassen; bestehende IDs und Interviewauswertung unverändert lassen.
- **Traceability:** dieses Datenmodell mit passenden REQ-IDs, ADR-02 und späteren Testfällen verknüpfen.
- **Implementierung:** endgültige Dateinamen, konkrete ID-Erzeugung und Fehlerbehandlung mit Claude festlegen; die vereinbarte JSON-Struktur dabei beibehalten oder eine begründete Änderung dokumentieren.
- **Änderungsanforderung vom 13.11.2026:** noch gesondert mit Prof. Petersen zu klären, nicht mit den heutigen Detailentscheidungen gleichsetzen.

**Fazit:** Dieses Dokument legt das fachliche Datenmodell und das geplante JSON-Speicherformat fest. Es beweist **nicht**, dass Speicherung, Spielplan oder Tests bereits funktionieren.
