# MatchDay – Klassendiagramm der zentralen Klassen und Module

**Projekt:** MatchDay · Software Engineering · Phase 3 (LZ3)  
**Stand:** 01.12.2026 · **Status:** Überarbeiteter Entwurf – vier Detailregeln vom Projektverfasser bestätigt  
**Ablage:** `docs/design/01_klassendiagramm.md`

> **Endstand (09.12.2026):** Implementiert und getestet; Nachträge zur Umsetzung stehen in den Umsetzungsabschnitten dieses Dokuments, die Zuordnung zu Code und Tests in der [Traceability-Matrix](../03_traceability.md) §3 und §4. Der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Grundlage und verbindliche Detailentscheidungen

Dieser Detailentwurf verfeinert die Schichtenarchitektur (ADR-01), die lokale Speicherung über eine Repository-Schnittstelle (ADR-02) und JavaScript ohne verpflichtendes Framework (ADR-03). **Noch kein Programmcode und keine ausgeführten Tests.**

Am **01.12.2026** hat der Projektverfasser ausdrücklich festgelegt:

| Nr. | Entscheidung | Konkrete Bedeutung |
|---|---|---|
| D-01 | Geteilte Plätze: **1, 1, 3** | Bei identischen Punkten, Tordifferenzen und Toren erhalten Teams denselben Rang. Der nächste Rang zählt die davor stehenden Teams mit (Wettbewerbsrang). Bei vollständigem Gleichstand werden die Teams innerhalb der Ranggruppe **alphabetisch angezeigt**, ohne den gemeinsamen Rang aufzulösen. |
| D-02 | **Genau ein gespeichertes Turnier** | Ein neues Turnier ersetzt das bisherige erst nach **ausdrücklicher Bestätigung**. Bei Abbruch bleibt das alte unverändert. Speicherung unter einem stabilen lokalen Schlüssel. |
| D-03 | Mannschaftsnamen bereinigen | Leerzeichen **am Anfang und Ende** entfernen; Groß-/Kleinschreibung für die **Eindeutigkeit ignorieren**. Die vom Nutzer gewünschte Schreibweise bleibt bei der Anzeige erhalten. Nur Leerzeichen und doppelte Namen werden abgewiesen. |
| D-04 | Spielplan in **Spielrunden** | Die einfache Jeder-gegen-jeden-Liga wird so organisiert, dass eine Mannschaft **innerhalb einer Runde höchstens einmal spielt**. Eine Runde ist **kein Kalendertag**: Alle Runden dürfen an einem Tag stattfinden. Bei ungerader Teamzahl ist in jeder Runde ein Team spielfrei. |
| D-05 | **Höchstens 8 Mannschaften** (festgelegt am 03.12.2026) | Eine **neunte Mannschaft wird bereits beim Hinzufügen abgelehnt** (Multiplizität `0..8`). Während der Vorbereitung dürfen **weniger als 4** Mannschaften vorhanden sein. Ein Spielplan wird erst mit **4 bis 8** Mannschaften erzeugt; diese Prüfung bleibt als zusätzliche Sicherung bestehen. |

**Die letzte Bestätigung gilt:** Anders als eine zuvor versehentlich gewählte Option wird **nicht** das Speichern mehrerer Turniere umgesetzt.

## 2. UML-Klassendiagramm (Mermaid)

```mermaid
classDiagram
    direction TB

    class Turnier {
        +String id
        +String name
        +String status
        +Mannschaft[] mannschaften
        +Spiel[] spiele
    }

    class Mannschaft {
        +String id
        +String name
    }

    class Spiel {
        +String id
        +Integer runde
        +String heimTeamId
        +String gastTeamId
        +Integer heimTore
        +Integer gastTore
    }

    class TabellenZeile {
        +String teamId
        +Integer rang
        +Integer spiele
        +Integer siege
        +Integer unentschieden
        +Integer niederlagen
        +Integer tore
        +Integer gegentore
        +Integer tordifferenz
        +Integer punkte
    }

    class TurnierService {
        +turnierAnlegen(name, ersatzBestaetigt)
        +teamHinzufuegen(name)
        +teamUmbenennen(teamId, name)
        +teamEntfernen(teamId)
        +spielplanErzeugen()
        +ergebnisSetzen(spielId, heimTore, gastTore)
        +zustandLesen()
    }

    class SpielplanGenerator {
        +generieren(mannschaften) Spiel[]
    }

    class TabellenRechner {
        +berechnen(mannschaften, spiele) TabellenZeile[]
    }

    class DomaenenValidierung {
        +pruefeTurniername(name)
        +bereinigeTeamname(name) String
        +pruefeTeamname(name, mannschaften, ausnahmeTeamId)
        +pruefePlatzFuerMannschaft(mannschaften)
        +pruefeTeamanzahl(mannschaften)
        +pruefeEndstand(heimTore, gastTore)
        +pruefeTeamAenderung(turnier)
    }

    class TurnierRepository {
        <<interface>>
        +laden() Turnier
        +speichern(turnier)
    }

    class LocalStorageAdapter {
        +laden() Turnier
        +speichern(turnier)
    }

    Turnier "1" *-- "0..8" Mannschaft : enthaelt
    Turnier "1" *-- "0..28" Spiel : enthaelt
    Spiel --> Mannschaft : Heimteam per ID
    Spiel --> Mannschaft : Gastteam per ID
    TabellenZeile --> Mannschaft : bezieht sich auf

    TurnierService ..> Turnier : verwaltet
    TurnierService ..> SpielplanGenerator : nutzt
    TurnierService ..> TabellenRechner : nutzt
    TurnierService ..> DomaenenValidierung : nutzt
    TurnierService ..> TurnierRepository : speichern und laden
    TurnierRepository <|.. LocalStorageAdapter
    TabellenRechner ..> TabellenZeile : erzeugt
```

**UML-Leseregeln:** `*--` Komposition, `-->` Assoziation / Referenz, `..>` Abhängigkeit und `<|..` Realisierung der Repository-Schnittstelle. `TurnierService` ist die **Anwendungssteuerung**, `DomaenenValidierung` ist die im Komponentendiagramm vorgesehene Validierung. Die Oberfläche (UI) wird dort gesondert dargestellt.

**Wichtig zum Modell:** `Spiel.runde` ist eine **Rundennummer**, kein Datum. Wir brauchen deshalb **keine eigene Spieltag- oder Kalenderklasse**. `heimTore` und `gastTore` sind bei ungewerteten Spielen fachlich `null`; sie werden erst mit einem gültigen Endstand als ganze Zahlen gespeichert. Die konkrete JSON-Darstellung wird in `02_datenmodell.md` beschrieben. `TabellenZeile` wird aus Ergebnissen berechnet und muss nicht dauerhaft gespeichert werden.

## 3. Verantwortlichkeiten und bestätigte Regeln

| Baustein | Verantwortung | Bezug |
|---|---|---|
| `Turnier` | Enthält Teams und Spiele eines Turniers; Status `vorbereitung` oder `spielplan_erstellt` | REQ-01–07, REQ-15 |
| `Mannschaft` / `DomaenenValidierung` | Anzeigename erhalten, Rand-Leerzeichen entfernen, Doppelname unabhängig von Groß-/Kleinschreibung verhindern; höchstens 8 Mannschaften (D-05) | REQ-02–04 (präzisieren) |
| `SpielplanGenerator` | 4–8 Teams; jede Paarung genau einmal; Runden nach Rotationsprinzip; bei ungerader Zahl eine Freirunde je Team | REQ-05–07 (Runden ergänzen) |
| `Spiel` | Eine Paarung, ihre Rundennummer und einen optionalen Endstand | REQ-07–09 |
| `TabellenRechner` | Nur gewertete Spiele zählen, 3/1/0, S/U/N/T/GT/TD/PKT, Rang nach Punkten/TD/Toren; gleichauf `1,1,3`; innerhalb Gleichstand alphabetisch anzeigen | REQ-10–13 (REQ-12 präzisieren) |
| `TurnierService` | Turnieraktionen koordinieren und vor Neuanlage **Bestätigung zum Ersetzen** verlangen; Teamänderungen nach Spielplan sperren | REQ-01, REQ-15; neue Detailentscheidung |
| `TurnierRepository` / `LocalStorageAdapter` | **Ein** lokales Turnier speichern bzw. laden; kein Multi-Turnier-Verzeichnis; bei fehlender Bestätigung nicht überschreiben | REQ-14, ADR-02 (präzisieren) |

**Ergebnis der Spielrundeneinteilung:**

| Teams | Runden | Spiele | Spiele pro Runde | Besonderheit |
|---:|---:|---:|---:|---|
| 4 | 3 | 6 | 2 | Keine Freirunde |
| 5 | 5 | 10 | 2 | Je Runde ein Team spielfrei |
| 8 | 7 | 28 | 4 | Keine Freirunde |

Der Generator darf die Paarungen nicht einfach nach erstem Team bündeln, weil ein Team sonst mehrfach direkt hintereinander auftreten würde. Die anfängliche Mannschaftsliste bestimmt die reproduzierbare Rundeneinteilung; Uhrzeiten und Daten werden im MVP **nicht automatisch geplant**. Die Runde allein garantiert keine Mindestpause zwischen zwei aufeinanderfolgenden Spielen.

## 4. Prüfbare Verhaltensbeispiele für Phase 5

1. **Ränge:** Bei drei Teams mit identischen Sortierwerten nach einem Tabellenführer entstehen z. B. Ränge `1, 2, 2, 2, 5`. Bei zwei gemeinsam Erstplatzierten entstehen `1, 1, 3`. Die Anzeige innerhalb des Gleichstands ist alphabetisch, ohne verschiedene Platznummern.
2. **Turnier ersetzen:** „Freitagscup“ ist gespeichert. Neues Turnier „Hallencup“ ohne Bestätigung ⇒ „Freitagscup“ bleibt. Nach Bestätigung und erfolgreichem Speichern ⇒ „Hallencup“ ist das einzige gespeicherte Turnier.
3. **Teamnamen:** `  Team Rot  ` wird als `Team Rot` gespeichert; `team rot` wird anschließend als Duplikat abgewiesen; `Team Blau` bleibt erlaubt.
4. **Runden:** Vier Teams ⇒ drei Runden und sechs verschiedene Spiele; fünf Teams ⇒ fünf Runden, zehn Spiele und pro Runde eine Freirunde; alle Teams begegnen einander genau einmal.
5. **Ergebnisse:** Eine Korrektur von 2:1 auf 1:1 berechnet die Tabelle vollständig neu; ungewertete Spiele bleiben unberücksichtigt.

Das sind **geplante Tests**, noch keine bestandenen Tests.

**Nachtrag 03.12.2026:** Die Beispiele 1, 3, 4 und 5 sind inzwischen als Unit-Tests der Domäne umgesetzt und bestanden (#24, #25, #26; siehe `03_traceability.md` §8 und `testing/02_testprotokoll.md`). Beispiel 2 (Turnier ersetzen) folgt mit #49.

## 5. Erforderliche Abgleiche mit bestehenden Dokumenten

Die vier neuen Detailentscheidungen sind vom Projektverfasser bestätigt, aber ihre Formulierungen stehen **noch nicht überall** in den älteren Dateien. Vor `v0.2` müssen wir konsistent nachziehen:

- `docs/requirements/05_anforderungen.md`: **REQ-12** von „darf alphabetisch“ auf **„muss innerhalb vollständig gleicher Ränge alphabetisch anzeigen“** konkretisieren; Rangfolge `1,1,3` aufnehmen. **REQ-02/03** um Namensbereinigung und case-insensitive Eindeutigkeit ergänzen; **REQ-06/07** Rundeneinteilung ergänzen (keine Kalendertage); **REQ-01/14** Bestätigung vor Ersetzen des einzigen gespeicherten Turniers festhalten.
- `docs/requirements/04_user-stories.md` und `docs/requirements/09_priorisierung.md`: Akzeptanzkriterien und Begründungen bei Bedarf synchronisieren, **ohne Interviewwerte zu verändern**.
- `docs/03_traceability.md`: Verweise auf dieses Klassendiagramm sowie die neuen Testfälle ergänzen, sobald die Entwurfsartefakte vollständig sind.
- `docs/02_change-request.md`: Neue Detailentscheidungen gegebenenfalls als dokumentierte Verfeinerung abgrenzen; die ungeklärte gesonderte Änderung vom 13.11.2026 bleibt offen.

## 6. Nächste Entwurfsartefakte

- `docs/design/04_ablauf-ergebnis-eintragen.md` – Sequenzdiagramm zu UC-04 (Eingabe, Validierung, Speichern, Tabellenberechnung)
- `docs/design/03_ablauf-spielplan.md` – Ablaufdiagramm zu UC-03 (4–8 Teams, Spielrunden, Freirunden)
- `docs/design/02_datenmodell.md` – JSON-Schema für **ein** lokal gespeichertes Turnier mit `runde` pro Spiel
- `docs/design/05_entwurfsprinzipien.md` – Verantwortlichkeiten, Entkopplung, KISS und Testbarkeit

**Stand:** Entwurf fachlich an die vier bestätigten Detailentscheidungen angepasst. Die praktische Umsetzung, konkrete Startanleitung und Tests erfolgen erst später.

## 7. Umsetzung im Code (Phase 4, Nachtrag 03.12.2026)

Gemäß ADR-03 und dem JavaScript-Hinweis in `05_entwurfsprinzipien.md` §4 werden die UML-Klassen als **ES-Module** umgesetzt. Der Entwurf oben bleibt unverändert; diese Tabelle zeigt nur, wo die Elemente im Code stehen.

| UML-Element | Umsetzung | Issue |
|---|---|---|
| `Turnier`, `Mannschaft`, `Spiel` | Einfache Datenobjekte im JSON-Format aus `02_datenmodell.md` §3, erzeugt über `erstelleTurnier`, `erstelleMannschaft` und `erstelleSpiel` in `src/domain/fachobjekte.js`. Dazu `setzeEndstand` (Endstand eintragen oder korrigieren) und `istGewertet`. | #24 |
| `DomaenenValidierung` | Modul `src/domain/domaenen-validierung.js` mit den sieben Funktionen aus dem Diagramm (`pruefePlatzFuerMannschaft` seit D-05). Ungültige Eingaben lösen einen `ValidierungsFehler` (Code und deutsche Meldung, `src/domain/validierungs-fehler.js`) aus. | #24 |
| Grenzwerte und Statuswerte | `MIN_TEAMS`, `MAX_TEAMS`, `TURNIER_STATUS` in `src/domain/konstanten.js` | #24 |
| `SpielplanGenerator` | Modul `src/domain/spielplan-generator.js`: `generieren(mannschaften)` nach dem Kreisverfahren mit Freilos bei ungerader Anzahl; dazu `pruefeSpielplan` als Selbstprüfung „Paarungen korrekt?“ aus `03_ablauf-spielplan.md`. | #25 |
| `TabellenRechner`, `TabellenZeile` | Modul `src/domain/tabellen-rechner.js`: `berechnen(mannschaften, spiele)` liefert `TabellenZeile`-Objekte mit genau den Feldern aus dem Diagramm, sortiert und mit Wettbewerbsrang. Punktwerte `PUNKTE_SIEG`, `PUNKTE_UNENTSCHIEDEN`, `PUNKTE_NIEDERLAGE` in `konstanten.js`. | #26 |
| `TurnierRepository`, `LocalStorageAdapter` | Vertrag in `src/storage/turnier-repository.js` (JSDoc und `pruefeRepositoryVertrag`); Klasse `LocalStorageAdapter` in `src/storage/local-storage-adapter.js` mit `laden()` und `speichern(turnier)`. Dazu `SpeicherFehler` und die Strukturprüfung `findeStrukturfehler` (siehe `02_datenmodell.md` §8). | #27 |
| `TurnierService` | Klasse `TurnierService` in `src/app/turnier-service.js` mit den sieben Methoden aus dem Diagramm. `zustandLesen()` liefert `{ turnier, tabelle, ladefehler, regeln }`. IDs `turnier-001`, `team-1`, `team-2`, … (Entscheidung 06.12.2026). | #49 |

**Warum Datenobjekte statt JavaScript-Klassen?** Sie lassen sich ohne Umwandlung als JSON speichern und laden. Die Funktionen verändern übergebene Objekte nicht, sondern liefern neue. So bleibt der alte Zustand erhalten, wenn ein Speichern fehlschlägt (`02_datenmodell.md` §5).
