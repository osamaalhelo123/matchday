# Traceability-Matrix – MatchDay

**Stand:** 28.11.2026  
**Status:** **Erste fachliche Nachverfolgbarkeit für Phase 1 / v0.1 – keine implementierten oder bestandenen Tests**  
**Ablage:** `docs/traceability.md`

## 1. Zweck und Leseregel

Diese Matrix verbindet **Ziele → User Stories → Anforderungen → Use Cases → später Code und Tests**. Sie erfüllt zunächst die *fachliche Vor-Traceability*. Architektur, Module, tatsächlich implementierter Code und ausgeführte Tests werden in den folgenden Phasen ergänzt. Die `TC-xx`-Kennungen unten sind **reservierte Vorschläge**, keine vorhandenen Testdateien oder Ergebnisse.

Die ursprünglichen Interviews `INT-01` bis `INT-03` bleiben unverändert; detaillierte Interview-/Quellenbezüge befinden sich in [`requirements/anforderungen.md`](requirements/anforderungen.md) und [`requirements/priorisierung.md`](requirements/priorisierung.md).

## 2. Funktionale Anforderungen

| Anforderung | Ziel | Story | Use Case(s) | Geplanter Test | Prüfgegenstand |
|---|---|---|---|---|---|
| REQ-01 | Z1 | US-01 | UC-01 | **TC-01 (geplant)** | Turniernamen gültig/leer |
| REQ-02 | Z1.1 | US-02 | UC-02 | **TC-02 (geplant)** | Team hinzufügen / Doppelname abweisen |
| REQ-03 | Z1.1 | US-02 | UC-02 | **TC-03 (geplant)** | Team vor Spielplan umbenennen |
| REQ-04 | Z1.1 | US-02 | UC-02 | **TC-04 (geplant)** | Team vor Spielplan entfernen |
| REQ-05 | Z1.1 | US-03 | UC-03 / UC-11 | **TC-05 (geplant)** | 4 und 8 zulässig; 3 und 9 unzulässig |
| REQ-06 | Z1 / Z2.1 | US-03 | UC-03 | **TC-06 (geplant)** | 4→6, 5→10, 8→28 Paarungen |
| REQ-07 | Z2.1 | US-08 | UC-06 | **TC-07 (geplant)** | Spielplan vollständig anzeigen |
| REQ-08 | Z2.2 | US-04 | UC-04 / UC-08 / UC-10 | **TC-08 (geplant)** | 0:0 gültig; -1 / 1,5 / leer ungültig |
| REQ-09 | Z2.2 | US-05 | UC-05 / UC-08 / UC-09 | **TC-09 (geplant)** | 2:1 zu 1:1 korrigieren |
| REQ-10 | Z3.1 | US-06 | UC-09 | **TC-10 (geplant)** | 3/1/0; nicht gewertete Spiele zählen nicht |
| REQ-11 | Z3.1 | US-06 | UC-09 | **TC-11 (geplant)** | SP/S/U/N/T/GT/TD/PKT berechnen |
| REQ-12 | Z3.2 | US-07 | UC-06 / UC-09 | **TC-12 (geplant)** | Sortierung, geteilter Platz bei Gleichheit |
| REQ-13 | Z3 | US-06 / US-08 | UC-06 / UC-09 | **TC-13 (geplant)** | Tabelle nach Ergebnis sofort aktualisieren |
| REQ-14 | Z4.1 | US-09 | UC-07 | **TC-14 (geplant)** | Neuladen und Neuöffnen im selben Browser |
| REQ-15 | Z1.2 | US-02 | UC-02 / UC-03 | **TC-15 (geplant)** | Nach Spielplan keine Teamänderung |
| REQ-16 | Z4 | US-08 | UC-06 | **TC-16 (geplant)** | Anzeige ohne Anmeldung |
| REQ-17 | Z4 | US-09 | UC-07 | **TC-17 (geplant)** | Lokaler Ablauf ohne Internet |

## 3. Qualitätsanforderungen

| Anforderung | Ziel | Berührte Use Cases | Geplanter Test | Prüfgegenstand |
|---|---|---|---|---|
| NFR-01 | Z4.2 | UC-01–UC-07 | **TC-18 (geplant)** | Chrome/Edge, 1366×768 px |
| NFR-02 | Z4 | UC-04/05/09 | **TC-19 (geplant)** | Tabelle ≤2s bei 8 Teams |
| NFR-03 | Z4.2 | UC-04 | **TC-20 (geplant)** | Ergebnis ≤60s, 3 Versuche |

## 4. Change Request und betroffene Anforderungen

| Änderungsdokument | Entscheidung | Betroffene REQ | Betroffene Use Cases | Geplante Tests | Stand |
|---|---|---|---|---|---|
| [`CR-01`](change-request.md) | 4–8 Teams, einfache Liga, Sperre nach Spielplan | REQ-05, REQ-06, REQ-15 | UC-02, UC-03, UC-11 | TC-05, TC-06, TC-15 | Fachlich spezifiziert; Code und Tests ausstehend |

Der mögliche **separate Änderungsauftrag vom 13.11.2026** ist noch nicht konkret nachgewiesen und kann zusätzliche Einträge erfordern.

## 5. Spätere Architektur, Implementierung und Testnachweise

| Baustein | Heute nachgewiesen? | Wann ergänzen? |
|---|---|---|
| Architekturstil, Komponentendiagramm, ADR | **Nein** | Phase 2: Verweis auf konkrete ADR-/Komponenten-IDs |
| Modulentwurf, Datenmodell, Diagramme | **Nein** | Phase 3: Zuordnung von REQ/UC zu Modulen und Abläufen |
| Pfade und Commit-IDs des implementierten Codes | **Nein** | Phase 4: echte `src/`-Pfade, nicht fiktive Dateien |
| Automatisierte und manuelle Tests | **Nein** | Phase 5: reale `tests/`-Dateien, Ergebnisse und Testbericht |
| Release-Tags und Changelog | **Noch nicht für v0.1 nachgewiesen** | Nach Review und zugehörigem tatsächlichem Git-Tag |

## 6. Prüfregeln und Status

- **Vollständigkeit:** Alle **17 aktiven REQ-IDs** und alle **3 aktiven NFR-IDs** sind in den Tabellen enthalten. Die früheren NFR-04 bis NFR-07 sind nach fachlicher Korrektur nicht mehr aktiv; RB-04 entfiel zugunsten von REQ-15.
- **Verlinkung:** Vor v0.1 die identischen IDs in `requirements/user-stories.md`, `requirements/priorisierung.md` und `requirements/use-cases.md` kontrollieren.
- **Tests:** Alle TC-IDs sind **Planungskennungen**. Keine Testdurchführung und kein Testbestehen werden behauptet.
- **Änderungen:** Neue Anforderungen erhalten eine neue ID und müssen über Ziel, Entwurf, Code und Test fortgeschrieben werden; IDs werden nicht stillschweigend umgedeutet.

**Freigabe:** Erst nach Abschluss von [`requirements/review-v0.1.md`](requirements/review-v0.1.md) und Kontrolle der tatsächlichen GitHub-Dateien.
