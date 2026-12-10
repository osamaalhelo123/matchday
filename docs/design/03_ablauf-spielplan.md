# MatchDay – Aktivitätsdiagramm: Liga-Spielplan erzeugen (UC-03)

**Stand:** 01.12.2026, Nachtrag 03.12.2026 · **Status:** Phase 3 – Detailentwurf; Generator-Teil in Phase 4 umgesetzt (#25, Abschnitt 5)  
**Ablage:** `docs/design/03_ablauf-spielplan.md`  
**Bezug:** UC-03, REQ-05–07, REQ-15, ADR-01, `01_klassendiagramm.md`

## 1. Ziel

Eine Turnierleitung erzeugt für ein Turnier mit **4–8 Mannschaften** einen Spielplan, in dem **jedes Team gegen jedes andere genau einmal** spielt. Die Paarungen sind auf **Spielrunden** verteilt, nicht auf Kalendertage. Innerhalb einer Runde spielt jede Mannschaft höchstens einmal. Für ungerade Teamzahlen ist in jeder Runde ein Team spielfrei.

## 2. UML-nahes Aktivitätsdiagramm (Mermaid)

```mermaid
flowchart TD
    A([Start: Spielplan erzeugen]) --> B[Turnierzustand lesen]
    B --> C{Bereits ein Spielplan vorhanden?}
    C -->|Ja| D[Vorhandenen Spielplan beibehalten und Hinweis anzeigen]
    D --> Z([Ende])
    C -->|Nein| E{4 bis 8 Mannschaften vorhanden?}
    E -->|Nein| F[Verständliche Fehlermeldung anzeigen]
    F --> Z
    E -->|Ja| G[Mannschaftsreihenfolge übernehmen]
    G --> H{Ungerade Teamzahl?}
    H -->|Ja| I[Virtuelles Freilos ergänzen]
    H -->|Nein| J[Runden nach Rotationsprinzip bilden]
    I --> J
    J --> K[Pro Runde gültige Paarungen ohne Freilos erzeugen]
    K --> L[Jedem Spiel eine Rundennummer zuweisen]
    L --> M[Prüfen: Jedes Paar genau einmal]
    M --> N{Paarungen korrekt?}
    N -->|Nein| O[Erzeugung abbrechen und Fehler melden]
    O --> Z
    N -->|Ja| P[Spielplan und Status lokal speichern]
    P --> Q{Speichern erfolgreich?}
    Q -->|Nein| R[Alten Zustand behalten und Speicherfehler melden]
    R --> Z
    Q -->|Ja| S[Teamänderungen sperren]
    S --> T[Spielplan nach Runden anzeigen]
    T --> Z
```

**Einordnung:** Das Rotationsprinzip (auch Kreisverfahren) verwendet für ungerade Teamzahlen ein virtuelles Freilos. Begegnungen mit dem Freilos werden nicht als Spiel gespeichert. Ein zusätzlicher K.-o.-Modus ist **nicht** Teil dieses Ablaufs.

## 3. Vor- und Nachbedingungen

**Vorbedingungen:** Ein Turnier ist in Vorbereitung, ein Spielplan existiert noch nicht und 4–8 unterschiedliche Teams sind erfasst.  
**Erfolg:** `n × (n − 1) / 2` Begegnungen liegen mit `runde`-Nummer gespeichert vor; Teamänderungen sind nachher gesperrt.  
**Fehler:** Mit 3 oder 9 Teams wird kein Spielplan erstellt. Bei Speicherfehler bleibt der vorherige gespeicherte Zustand bestehen.

| Mannschaften | Runden | Begegnungen gesamt | Spiele je Runde |
|---:|---:|---:|---:|
| 4 | 3 | 6 | 2 |
| 5 | 5 | 10 | 2 (ein Team pro Runde spielfrei) |
| 8 | 7 | 28 | 4 |

**Grenze:** Eine Runde ist eine organisatorische Gruppe, kein eigener Tag oder eine Uhrzeit. Alle Runden dürfen bei einem Hallenturnier an **einem einzigen Tag** stattfinden. Die Spielfolge zwischen zwei Runden enthält noch keine garantierten Ruhezeiten.

## 4. Geplante Tests

- 4 Teams: 3 Runden, 6 eindeutige Paarungen, kein Team doppelt innerhalb einer Runde.
- 5 Teams: 5 Runden, 10 eindeutige Paarungen, pro Runde genau ein Team spielfrei.
- 8 Teams: 7 Runden, 28 eindeutige Paarungen.
- 3 oder 9 Teams: verständliche Ablehnung, keine Speicherung.
- Nach erfolgreicher Generierung sind Hinzufügen, Entfernen und Umbenennen von Teams gesperrt.

**Stand 01.12.2026:** Noch kein Code und keine Tests ausgeführt. Umsetzung und Testläufe seit 03.12.2026 siehe Abschnitt 5.

## 5. Umsetzung im Code (Nachtrag 03.12.2026)

| Schritt im Diagramm | Umsetzung | Stand |
|---|---|---|
| 4 bis 8 Mannschaften vorhanden? | `pruefeTeamanzahl` in `src/domain/domaenen-validierung.js`, aufgerufen von `generieren` | Umgesetzt (#24, #25) |
| Mannschaftsreihenfolge übernehmen, Freilos ergänzen, Runden nach Rotationsprinzip bilden, Paarungen ohne Freilos erzeugen, Rundennummer zuweisen | `generieren(mannschaften)` in `src/domain/spielplan-generator.js` | Umgesetzt (#25) |
| Prüfen: Jedes Paar genau einmal / Paarungen korrekt? | `pruefeSpielplan(mannschaften, spiele)`; bei einem Fehler bricht `generieren` mit einer Fehlermeldung ab | Umgesetzt (#25) |
| Turnierzustand lesen, bereits Spielplan vorhanden?, speichern, Teamänderungen sperren | `TurnierService.spielplanErzeugen()` | Geplant (#49) |
| Spielplan nach Runden anzeigen | Oberfläche | Geplant (#29) |

**Verfahren:** Die 1. Mannschaft bleibt fest, alle anderen rücken nach jeder Runde im Kreis eine Position weiter. In jeder Runde spielt die 1. gegen die letzte, die 2. gegen die vorletzte usw. Spiel-IDs sind fortlaufend (`spiel-01`, `spiel-02`, …). Für 4 Mannschaften entsteht genau das Beispiel aus `02_datenmodell.md` §3. Gleiche Eingabe ergibt immer denselben Spielplan.

Die geplanten Tests aus Abschnitt 4 zu 4, 5 und 8 Mannschaften sowie zu 3 und 9 Mannschaften sind als Unit-Tests in `tests/unit/spielplan-generator.test.js` umgesetzt. Die Teamsperre nach der Spielplanerstellung ist als Domänenregel getestet (`pruefeTeamAenderung`); im Ablauf folgt sie mit #49. Testläufe: [Testprotokoll](../testing/02_testprotokoll.md).
