# MatchDay – Aktivitätsdiagramm: Liga-Spielplan erzeugen (UC-03)

**Stand:** 01.12.2026 · **Status:** Phase 3 – Detailentwurf, nicht implementiert  
**Ablage:** `docs/design/ablauf-spielplan.md`  
**Bezug:** UC-03, REQ-05–07, REQ-15, ADR-01, `klassendiagramm.md`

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

**Noch kein Code und keine Tests ausgeführt.**
